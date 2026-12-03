/*
 * Les leçons de tajwīd (lecture de Ḥafṣ ʿan ʿĀṣim, par la voie de la Shāṭibiyya, celle du muṣḥaf de Médine).
 * Chaque leçon : une idée, des blocs (explications, cartes, lettres, exemples tirés du Coran par le
 * moteur), puis un entraînement : des questions tirées de la banque d'exemples (« quelle règle ? »,
 * « combien de temps ? », « lourd ou léger ? », « lis puis vérifie ») et des questions écrites à la main.
 */
import type { IdRegle } from "./moteur";

export type CarteTajwid = { titre: string; ar?: string; texte: string; temps?: string; regle?: IdRegle };

export type BlocTajwid =
  | { sorte: "texte"; titre?: string; texte: string }
  | { sorte: "cartes"; titre?: string; texte?: string; cartes: CarteTajwid[] }
  | { sorte: "lettres"; titre?: string; lettres: string; texte: string; regle?: IdRegle }
  | { sorte: "exemples"; titre?: string; texte?: string; regle: IdRegle; nombre?: number }
  | { sorte: "temps"; titre?: string; texte: string }
  | { sorte: "verset"; titre?: string; ref: string; texte: string };

export type QuestionTajwid = { q: string; ar?: string; options: string[]; bonne: number; explication: string };

/** Les sortes d'exercices tirés de la banque. */
export type SorteExercice = "regle" | "temps" | "lourd" | "lunaire" | "lis";

export type LeconTajwid = {
  id: string;
  titre: string;
  ar: string;
  /** Une lettre ou un signe, en arabe, pour la pastille de la leçon. */
  signe: string;
  couleur: "ambre" | "emeraude" | "azur" | "pourpre" | "corail" | "ardoise";
  idee: string;
  blocs: BlocTajwid[];
  /** Les règles travaillées par l'entraînement (exemples de la banque). */
  regles: IdRegle[];
  sortes: SorteExercice[];
  questions: QuestionTajwid[];
};

export const LECONS_TAJWID: LeconTajwid[] = [
  /* ---------- 1. Le tajwīd et le temps ---------- */
  {
    id: "introduction",
    titre: "Le tajwīd, Ḥafṣ et le « temps »",
    ar: "التَّجْوِيدُ",
    signe: "تَ",
    couleur: "ambre",
    idee: "Le tajwīd, c'est rendre à chaque lettre son droit : son point de sortie, ses caractéristiques, et les règles que lui imposent ses voisines.",
    blocs: [
      {
        sorte: "texte",
        titre: "Ce que veut dire « tajwīd »",
        texte:
          "Tajwīd (تَجْوِيدٌ) vient de جَوَّدَ, « rendre excellent ». Réciter avec tajwīd, c'est prononcer chaque lettre depuis son point d'articulation, avec ses caractéristiques (lourde ou légère, soufflée ou sonore…), et appliquer les règles qui naissent de la rencontre des lettres : la fusion (idghām), le son nasal (ghunna), l'allongement (madd), le rebond (qalqala)… Le Prophète ﷺ récitait ainsi, et le Coran nous est parvenu récité de maître en élève.",
      },
      {
        sorte: "cartes",
        titre: "Deux sortes de fautes",
        cartes: [
          { titre: "La faute claire", ar: "اللَّحْنُ الْجَلِيُّ", texte: "Changer une lettre (ح pour ه, ق pour ك), une voyelle (أَنْعَمْتُ au lieu de أَنْعَمْتَ) ou oublier une lettre : le sens peut changer. Elle est interdite, que l'on sache ou non le tajwīd." },
          { titre: "La faute cachée", ar: "اللَّحْنُ الْخَفِيُّ", texte: "Négliger une règle du tajwīd sans changer le mot : écourter un allongement, oublier une ghunna, prononcer un rāʾ lourd comme léger. Les savants du Coran la font corriger avec soin." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Des fautes dans la Fātiḥa",
        texte: "On apprend à les reconnaître sur la sourate que l'on récite à chaque prière.",
        cartes: [
          { titre: "Claire : une voyelle changée", ar: "ٱلْحَمْدُ · نَعْبُدُ", texte: "Dire « al-ḥamda » (fatha) au lieu de « al-ḥamdu » (1:2), ou « niʿbudu » (kasra) au lieu de « naʿbudu » (1:5), change la forme du mot : c'est une faute claire." },
          { titre: "Claire : une lettre changée", ar: "ٱلصِّرَٰطَ · ٱلضَّآلِّينَ", texte: "Dire un sīn au lieu du ṣād de ٱلصِّرَٰطَ (1:6), ou un ẓāʾ ou un dāl au lieu du ḍād de ٱلضَّآلِّينَ (1:7) : on prononce une autre lettre, le mot n'est plus celui du Coran." },
          { titre: "Claire : la chadda oubliée", ar: "إِيَّاكَ", texte: "Sans la chadda du yāʾ (1:5), on ne dit plus « toi seul » : le mot change." },
          { titre: "Cachée : un allongement écourté", ar: "ٱلضَّآلِّينَ", texte: "Réduire à 2 ou 4 temps le madd lāzim de ٱلضَّآلِّينَ (6 temps, à toute allure) : le mot reste le même, mais la règle est négligée." },
          { titre: "Cachée : le lām d'Allah alourdi", ar: "بِسْمِ ٱللَّهِ", texte: "Après la kasra du mīm, le lām d'Allah doit rester léger (1:1) ; l'alourdir est une faute cachée." },
          { titre: "Cachée : une lettre lourde allégée", ar: "ٱلْمُسْتَقِيمَ", texte: "Le qāf (1:6), comme le ṭāʾ et le ṣād de ٱلصِّرَٰطَ, reste lourd même avec une kasra : l'alléger est une faute cachée." },
          { titre: "Cachée : le mīm caché", ar: "عَلَيْهِمْ وَلَا", texte: "Devant le wāw (1:7), on ferme les lèvres sur le mīm sans le cacher : le cacher est une faute cachée." },
          { titre: "Cachée : l'ikhfāʾ oublié", ar: "بِمَآ أُنزِلَ", texte: "Dans بِمَآ أُنزِلَ (2:4), le nūn de أُنزِلَ se cache devant le zāy, avec 2 temps de ghunna ; le dire net, comme devant une lettre de la gorge, est une faute cachée." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Le statut du tajwīd",
        cartes: [
          { titre: "Le savoir : un devoir de la communauté", ar: "فَرْضُ كِفَايَةٍ", texte: "Que des gens connaissent le détail des règles et les enseignent : s'il y en a assez, les autres n'en sont pas blâmés." },
          { titre: "La pratique : un devoir pour chacun", ar: "فَرْضُ عَيْنٍ", texte: "Réciter sans faute claire s'impose à tout lecteur, même sans avoir étudié le détail des règles. Ibn al-Jazarī (mort en 833 H) le dit sans détour dans son poème sur le tajwīd : celui qui ne corrige pas sa récitation est fautif. Deux appuis suffisent pour commencer : sortir chaque lettre de son point, et tenir le madd naturel 2 temps." },
          { titre: "La faute cachée", texte: "Les savants divergent : la plupart la jugent déconseillée (makrūh), d'autres l'interdisent, surtout quand on la fait en connaissance de cause. L'élève la corrige par l'entraînement, avec patience." },
          { titre: "Le verset de l'ordre", ar: "وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا", texte: "« Et psalmodie le Coran avec ordre et lenteur. » (al-Muzzammil, 73:4)" },
          { titre: "Réciter comme il convient", ar: "يَتْلُونَهُۥ حَقَّ تِلَاوَتِهِۦٓ", texte: "« Ceux à qui Nous avons donné le Livre et qui le récitent comme il doit l'être… » (al-Baqara, 121). De nombreux savants y voient le devoir de réciter le Coran comme il convient, et de le mettre en pratique." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les quatre piliers du tajwīd, et un Coran préservé",
        cartes: [
          { titre: "1. Les points de sortie", ar: "مَخَارِجُ الْحُرُوفِ", texte: "Savoir d'où sort chaque lettre (leçon « D'où sortent les lettres »)." },
          { titre: "2. Les caractéristiques", ar: "صِفَاتُ الْحُرُوفِ", texte: "Savoir comment la lettre se dit : soufflée ou non, lourde ou légère, avec rebond ou non…" },
          { titre: "3. Les règles", ar: "الْأَحْكَامُ", texte: "Savoir ce qui arrive aux lettres quand elles se rencontrent : fusion, nasalisation, allongement, arrêt…" },
          { titre: "4. Un maître qualifié", ar: "الْمُشَافَهَةُ", texte: "Les trois premiers se lisent ; le quatrième ne s'acquiert qu'en récitant devant quelqu'un qui récite bien et qui a reçu sa lecture de maître en maître." },
          { titre: "Pourquoi tant de soin ?", ar: "إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ وَإِنَّا لَهُۥ لَحَٰفِظُونَ", texte: "« C'est Nous qui avons fait descendre le Rappel, et c'est Nous qui en sommes les gardiens. » (al-Ḥijr, 15:9). Allah a préservé le Coran, à l'écrit et par la récitation transmise de bouche en bouche." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les allures de la récitation",
        texte: "On peut réciter à trois vitesses, du plus lent au plus rapide. Quelle que soit l'allure, on garde la même durée pour chaque allongement d'un bout à l'autre (voir la leçon sur l'ordre des allongements).",
        cartes: [
          { titre: "Le taḥqīq", ar: "التَّحْقِيقُ", texte: "L'allure la plus lente : on pose chaque lettre à son point et on donne à chaque allongement sa pleine durée permise. C'est l'allure de l'étude et de l'enseignement ; le débutant s'y entraîne." },
          { titre: "Le tadwīr", ar: "التَّدْوِيرُ", texte: "L'allure moyenne, entre la lenteur du taḥqīq et la vitesse du ḥadr." },
          { titre: "Le ḥadr", ar: "الْحَدْرُ", texte: "L'allure rapide, pour réviser ou prier longuement : on abrège les durées dans ce qui est permis, mais on ne supprime aucune règle et on n'avale aucune lettre. Par exemple, le madd ʿāriḍ se fait à 2 temps." },
          { titre: "Le tartīl", ar: "التَّرْتِيلُ", texte: "Ce n'est pas une quatrième vitesse : c'est l'idéal ordonné par Allah, réciter posément, lettre par lettre, en distinguant les mots et en réfléchissant à leur sens. Il se fait à chacune des trois allures tant que la récitation reste claire et posée ; l'élève commence par la plus lente." },
          { titre: "Le Coran lui-même est descendu avec ordre", ar: "وَرَتَّلْنَٰهُ تَرْتِيلًا", texte: "« … et Nous l'avons psalmodié avec ordre et mesure. » (al-Furqān, 25:32)" },
        ],
      },
      {
        sorte: "texte",
        titre: "La lecture de Ḥafṣ ʿan ʿĀṣim",
        texte:
          "Le Coran est récité selon plusieurs lectures authentiques (qirāʾāt), toutes transmises sans interruption depuis le Prophète ﷺ. La plus répandue aujourd'hui est celle de Ḥafṣ ibn Sulaymān (mort en 180 de l'hégire), d'après son maître ʿĀṣim, de Kūfa : c'est elle que portent la plupart des muṣḥafs imprimés. Ces leçons suivent Ḥafṣ par la voie de la Shāṭibiyya, celle du muṣḥaf de Médine. Les versets cités viennent du texte ʿuthmānī de Tanzil.",
      },
      {
        sorte: "temps",
        titre: "L'unité de durée : le « temps » (ḥaraka)",
        texte:
          "Le tajwīd mesure les sons en « temps » (حَرَكَةٌ, ḥaraka) : un temps est la durée d'une voyelle brève, le « a » de بَ. Une voyelle longue naturelle (بَا) dure 2 temps ; la ghunna d'un نّ ou d'un مّ dure 2 temps ; certains allongements durent 4 ou 5 temps, d'autres 6. On garde un rythme régulier, comme en repliant un doigt à chaque temps. Touche le bouton pour voir chaque durée se remplir.",
      },
      {
        sorte: "cartes",
        titre: "Les couleurs de ces leçons",
        texte: "Comme dans les muṣḥafs de tajwīd, chaque règle a sa couleur. Les couleurs ne sont qu'une aide : chaque passage est aussi expliqué en mots.",
        cartes: [
          { titre: "Ghunna, 2 temps", texte: "Le son du nez : nūn et mīm doublés, idghām avec ghunna, iqlāb, ikhfāʾ.", regle: "ghunna" },
          { titre: "Lettre qui ne se dit pas", texte: "Lettre fondue dans la suivante (lām solaire, idghām) ou écrite sans se prononcer.", regle: "lettre-muette" },
          { titre: "Allongement de 2 temps", texte: "La voyelle longue naturelle et ses sœurs.", regle: "madd-tabii" },
          { titre: "Allongement de 4 ou 5 temps", texte: "Une voyelle longue suivie d'une hamza.", regle: "madd-muttasil" },
          { titre: "Allongement de 6 temps", texte: "Une voyelle longue suivie d'un soukoun ou d'une lettre doublée.", regle: "madd-lazim-muthaqqal" },
          { titre: "2, 4 ou 6 temps", texte: "Les allongements qui naissent de l'arrêt.", regle: "madd-arid" },
          { titre: "Qalqala", texte: "Le rebond de ق ط ب ج د.", regle: "qalqala-sughra" },
          { titre: "Lourd", texte: "Rāʾ et lām d'Allah prononcés avec poids.", regle: "ra-lourd" },
          { titre: "Léger", texte: "Rāʾ et lām d'Allah prononcés légers.", regle: "ra-leger" },
          { titre: "Prononcé clairement", texte: "Iẓhār : le nūn ou le mīm se dit net, le lām lunaire se prononce.", regle: "izhar-halqi" },
        ],
      },
      {
        sorte: "texte",
        titre: "Comment apprendre",
        texte:
          "Le tajwīd se reçoit d'abord par l'oreille : écoute un récitant posé (par exemple al-Ḥuṣarī, récitation d'enseignement), lis lentement (tartīl), puis fais-toi écouter par quelqu'un qui récite bien. Commence par al-Fātiḥa, que tu récites dans chaque prière, puis par les sourates que tu récites en priant. Ces leçons t'expliquent chaque règle et t'entraînent à la repérer dans le texte ; la voix du maître fait le reste.",
      },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Que veut dire le mot « tajwīd » ?", options: ["Rendre excellent, parfaire", "Chanter", "Traduire", "Lire vite"], bonne: 0, explication: "Tajwīd vient de جَوَّدَ, « rendre excellent » : donner à chaque lettre son droit." },
      { q: "Combien de temps dure une voyelle longue naturelle, comme le « ā » de قَالَ ?", options: ["1 temps", "2 temps", "4 temps", "6 temps"], bonne: 1, explication: "Le madd naturel (ṭabīʿī) dure 2 temps, deux fois une voyelle brève." },
      { q: "Qu'appelle-t-on un « temps » (ḥaraka) ?", options: ["La durée d'une voyelle brève", "Une seconde exactement", "La durée d'un souffle", "Une ligne du muṣḥaf"], bonne: 0, explication: "Le temps est la durée d'une voyelle brève ; on garde un rythme régulier, pas une seconde d'horloge." },
      { q: "Qu'est-ce que la « faute claire » (al-laḥn al-jalī) ?", options: ["Changer une lettre ou une voyelle", "Une ghunna un peu courte", "S'arrêter à la fin d'un verset", "Lire trop lentement"], bonne: 0, explication: "La faute claire touche le mot lui-même (une lettre, une voyelle) ; elle peut changer le sens et elle est interdite." },
      { q: "De qui Ḥafṣ a-t-il reçu sa lecture ?", options: ["De ʿĀṣim, à Kūfa", "D'al-Bukhārī", "De Nāfiʿ, à Médine", "D'ash-Shāṭibī"], bonne: 0, explication: "Ḥafṣ (mort en 180 H) transmet la lecture de son maître ʿĀṣim de Kūfa ; ash-Shāṭibī a mis ces règles en vers bien plus tard." },
      { q: "Combien de temps dure la ghunna d'un nūn doublé (نّ) ?", options: ["1 temps", "2 temps", "4 temps", "6 temps"], bonne: 1, explication: "La ghunna d'un nūn ou d'un mīm doublé se tient 2 temps." },
      { q: "Quelle est l'allure la plus lente de la récitation ?", options: ["Le taḥqīq", "Le tadwīr", "Le ḥadr", "Aucune : elles vont à la même vitesse"], bonne: 0, explication: "Le taḥqīq est l'allure de l'étude : chaque lettre posée, chaque allongement à sa pleine durée permise. Le tadwīr est moyen, le ḥadr rapide." },
      { q: "Le tartīl est-il une quatrième vitesse, plus lente que le taḥqīq ?", options: ["Non : c'est l'idéal posé et réfléchi, qui se fait à chaque allure", "Oui, la plus lente de toutes", "Oui, la plus rapide", "C'est un autre nom du ḥadr"], bonne: 0, explication: "Le tartīl, ordonné en 73:4, n'est pas une vitesse : c'est réciter posément, clairement, en réfléchissant." },
      { q: "Quel verset ordonne de psalmoder le Coran avec ordre et lenteur ?", ar: "وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا", options: ["Al-Muzzammil, 73:4", "An-Naḥl, 16:98", "Al-Qamar, 54:17", "Al-Aʿrāf, 7:204"], bonne: 0, explication: "Al-Muzzammil, 4 : « Et psalmodie le Coran avec ordre et lenteur » (tartīl)." },
      { q: "Connaître en détail les règles du tajwīd et les enseigner est…", options: ["Un devoir de la communauté (farḍ kifāya)", "Un devoir pour chacun, sans exception", "Seulement permis aux enfants", "Interdit sans maître"], bonne: 0, explication: "Le savoir détaillé est un devoir de la communauté ; en revanche, éviter la faute claire en récitant s'impose à tout lecteur." },
      { q: "Dire un sīn au lieu du ṣād de ٱلصِّرَٰطَ est…", ar: "ٱلصِّرَٰطَ", options: ["Une faute claire", "Une faute cachée", "Permis", "Une façon de réciter de Ḥafṣ"], bonne: 0, explication: "On prononce une autre lettre : le mot change, c'est une faute claire." },
      { q: "Réduire à 2 temps le madd de ٱلضَّآلِّينَ est…", ar: "ٱلضَّآلِّينَ", options: ["Une faute cachée : le mot reste le même, la règle est négligée", "Une faute claire", "Permis en lecture rapide", "Permis à l'arrêt"], bonne: 0, explication: "Le madd lāzim dure 6 temps à toute allure et à l'arrêt ; l'écourter est une faute cachée." },
      { q: "En ḥadr, que peut-on faire d'un madd ʿāriḍ ?", options: ["Le réduire à 2 temps, sans supprimer la règle", "Le supprimer", "Le porter à 6 temps obligatoirement", "L'ignorer"], bonne: 0, explication: "Le ḥadr abrège dans ce qui est permis : le madd ʿāriḍ se fait à 2 temps ; aucune règle ne disparaît." },
      { q: "Lequel de ces éléments n'est PAS l'un des quatre piliers du tajwīd ?", options: ["Réciter le plus vite possible", "Les points de sortie des lettres", "Les caractéristiques des lettres", "L'étude auprès d'un maître qualifié"], bonne: 0, explication: "Les quatre piliers : les points de sortie, les caractéristiques, les règles, et l'étude auprès d'un maître. La vitesse n'en fait pas partie." },
      { q: "Dire net le nūn de أُنزِلَ (2:4), au lieu de le cacher, est…", ar: "بِمَآ أُنزِلَ", options: ["Une faute cachée", "Une faute claire", "Permis", "Une façon de réciter de Ḥafṣ"], bonne: 0, explication: "Le nūn sākin devant le zāy se cache dans une ghunna de 2 temps (ikhfāʾ) : le dire net néglige une règle sans changer le mot." },
      { q: "Quel verset dit qu'Allah garde lui-même le Rappel ?", ar: "إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ وَإِنَّا لَهُۥ لَحَٰفِظُونَ", options: ["Al-Ḥijr, 15:9", "Al-Qamar, 54:17", "Al-Muzzammil, 73:4", "An-Naḥl, 16:98"], bonne: 0, explication: "Al-Ḥijr, 9 : Allah a fait descendre le Rappel et Il le garde." },
    ],
  },

  /* ---------- 2. L'istiʿādha et la basmala ---------- */
  {
    id: "istiadha",
    titre: "L'istiʿādha et la basmala",
    ar: "الِاسْتِعَاذَةُ وَالْبَسْمَلَةُ",
    signe: "بِ",
    couleur: "emeraude",
    idee: "Avant de réciter, on demande la protection d'Allah contre Satan ; au début de chaque sourate, sauf at-Tawba, on dit la basmala.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Les deux formules",
        cartes: [
          { titre: "L'istiʿādha", ar: "أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", texte: "« Je cherche refuge auprès d'Allah contre Satan le lapidé. » On la dit avant de commencer à réciter, sur l'ordre du verset : « Quand tu lis le Coran, demande la protection d'Allah contre Satan le lapidé » (an-Naḥl, 98)." },
          { titre: "La basmala", ar: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ", texte: "« Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux. » Pour Ḥafṣ, on la dit au début de chaque sourate, sauf at-Tawba (la sourate 9). Au milieu d'une sourate, on peut la dire ou non." },
        ],
      },
      {
        sorte: "cartes",
        titre: "L'istiʿādha : le verset, le statut, la voix",
        cartes: [
          { titre: "L'ordre d'Allah", ar: "فَإِذَا قَرَأْتَ ٱلْقُرْءَانَ فَٱسْتَعِذْ بِٱللَّهِ مِنَ ٱلشَّيْطَٰنِ ٱلرَّجِيمِ", texte: "« Quand tu lis le Coran, demande la protection d'Allah contre Satan le lapidé. » (an-Naḥl, 16:98)" },
          { titre: "Son statut", texte: "La plupart des savants la jugent recommandée (mustaḥabb), certains obligatoire. La formule que l'on enseigne pour Ḥafṣ est celle de la carte plus haut." },
          { titre: "À voix haute", texte: "Quand on récite devant d'autres personnes, ou quand on ouvre la lecture d'un groupe d'étude : les autres entendent que la récitation commence." },
          { titre: "À voix basse", texte: "Dans la prière, en lecture silencieuse, quand on lit seul, ou quand on n'est pas le premier à lire dans un groupe." },
          { titre: "Au milieu d'une sourate", texte: "On dit l'istiʿādha ; la basmala est facultative." },
        ],
      },
      {
        sorte: "texte",
        titre: "Un piège : relier ٱلرَّجِيمِ à la suite",
        texte: "Quand on relie l'istiʿādha à un verset qui commence par le nom d'Allah, comme l'âyat al-kursī (ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ), on entend « … ar-rajīmi llāhu lā ilāha… » : on croirait que « le lapidé » est « Allah ». Dans ce cas, on s'arrête après ٱلرَّجِيمِ, ou l'on dit la basmala avant de commencer.",
      },
      {
        sorte: "cartes",
        titre: "Le statut de la basmala",
        cartes: [
          { titre: "Dans le décompte de Kūfa", texte: "C'est le décompte de Ḥafṣ et du muṣḥaf de Médine : la basmala est le premier verset d'al-Fātiḥa ; en tête des autres sourates, elle les ouvre sans être comptée dans leurs versets." },
          { titre: "Dans an-Naml", ar: "إِنَّهُۥ مِن سُلَيْمَٰنَ وَإِنَّهُۥ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", texte: "Dans la lettre de Sulaymān, la basmala fait partie du verset 30 de la sourate : on la lit comme le reste du verset." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Commencer une sourate : quatre façons permises",
        texte: "Entre l'istiʿādha, la basmala et le début de la sourate, on peut s'arrêter ou enchaîner :",
        cartes: [
          { titre: "Tout séparer", texte: "Istiʿādha ⏸ basmala ⏸ début de la sourate." },
          { titre: "Relier les deux premières", texte: "Istiʿādha et basmala d'un souffle ⏸ début de la sourate." },
          { titre: "Relier les deux dernières", texte: "Istiʿādha ⏸ basmala et début de la sourate d'un souffle." },
          { titre: "Tout relier", texte: "Les trois d'un seul souffle." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Passer d'une sourate à la suivante",
        cartes: [
          { titre: "Permis : tout séparer", texte: "Fin de la sourate ⏸ basmala ⏸ début de la suivante." },
          { titre: "Permis : relier la basmala à la suite", texte: "Fin de la sourate ⏸ basmala et début de la suivante d'un souffle." },
          { titre: "Permis : tout relier", texte: "Fin de la sourate, basmala et début de la suivante d'un souffle." },
          { titre: "Interdit", texte: "Relier la fin de la sourate à la basmala, puis s'arrêter : on croirait que la basmala termine la sourate d'avant." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Un exemple : de al-Falaq à an-Nās",
        texte: "Le signe ⏸ marque un arrêt avec reprise de souffle.",
        cartes: [
          { titre: "Tout séparer", ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ⏸ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ⏸ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", texte: "On s'arrête à la fin de la sourate, puis après la basmala, puis on commence la suivante." },
          { titre: "Basmala et début liés", ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ⏸ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", texte: "On s'arrête à la fin de la sourate ; la basmala et le début de la suivante s'enchaînent." },
          { titre: "Tout relier", ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", texte: "La fin de la sourate, la basmala et le début de la suivante, d'un seul souffle." },
          { titre: "Interdit", ar: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ⏸ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ", texte: "Fin de la sourate et basmala liées, puis arrêt : on croirait que la basmala termine la sourate d'avant." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Quand on relie tout : l'iqlāb sur la basmala",
        texte: "Si le dernier mot d'une sourate se termine par un tanwīn ou un nūn sākin et qu'on le relie à la basmala, la règle du nūn sākin joue devant le bāʾ de بِسْمِ : c'est un iqlāb. Le muṣḥaf l'annonce par un petit mīm sur le tanwīn.",
        cartes: [
          { titre: "D'al-Fīl à Quraysh", ar: "مَّأْكُولٍۭ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ لِإِيلَٰفِ قُرَيْشٍ", texte: "Le tanwīn de مَّأْكُولٍۭ devient un mīm caché, avec une ghunna de 2 temps : « maʾkūlim-bismi llāhi r-raḥmāni r-raḥīmi li-īlāfi Quraysh »." },
          { titre: "D'al-Ikhlāṣ à al-Falaq", ar: "أَحَدٌۢ بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ", texte: "Même chose avec أَحَدٌۢ : « aḥadum-bismi llāhi… ». Comme on ne s'arrête pas, il n'y a plus de qalqala." },
          { titre: "Si l'on s'arrête", texte: "Si l'on s'arrête à la fin de la sourate, on dit le dernier mot comme à l'arrêt (le tanwīn tombe) : pas d'iqlāb." },
        ],
      },
      {
        sorte: "texte",
        titre: "Entre al-Anfāl et at-Tawba",
        texte: "At-Tawba commence sans basmala. Entre la fin d'al-Anfāl (8) et le début d'at-Tawba (9), Ḥafṣ permet trois façons : s'arrêter (avec une respiration), faire une pause brève sans respirer (sakta), ou enchaîner directement.",
      },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Au début de quelle sourate ne dit-on pas la basmala ?", options: ["At-Tawba (9)", "Al-Fātiḥa (1)", "Al-Ikhlāṣ (112)", "Yā-Sīn (36)"], bonne: 0, explication: "At-Tawba est la seule sourate qui commence sans basmala." },
      { q: "Quelle façon de passer d'une sourate à la suivante est interdite ?", options: ["Relier la fin de la sourate à la basmala, puis s'arrêter", "Tout séparer", "Tout relier", "S'arrêter, puis relier la basmala au début de la suivante"], bonne: 0, explication: "S'arrêter juste après la basmala reliée à la fin de la sourate ferait croire que la basmala appartient à la sourate d'avant." },
      { q: "Quelle est la formule de l'istiʿādha ?", options: ["أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ", "سُبْحَانَ اللّٰهِ", "اللّٰهُ أَكْبَرُ"], bonne: 0, explication: "L'istiʿādha est la demande de protection : « Je cherche refuge auprès d'Allah contre Satan le lapidé »." },
      { q: "Combien de façons de commencer (istiʿādha, basmala, début de la sourate) sont permises ?", options: ["Quatre", "Une seule", "Deux", "Trois"], bonne: 0, explication: "Tout séparer, relier les deux premières, relier les deux dernières, ou tout relier : les quatre sont permises." },
      { q: "Entre al-Anfāl et at-Tawba, que peut-on faire ?", options: ["S'arrêter, faire une sakta, ou enchaîner", "Dire la basmala", "Seulement s'arrêter", "Seulement enchaîner"], bonne: 0, explication: "Pas de basmala avant at-Tawba ; Ḥafṣ permet l'arrêt, la pause brève (sakta) ou la liaison." },
      { q: "Quelle règle s'applique au dernier mot d'al-Fīl si l'on relie la sourate à la basmala ?", ar: "مَّأْكُولٍۭ", options: ["Iqlāb : le tanwīn devient un mīm caché devant le bāʾ de بِسْمِ", "Iẓhār : le nūn se dit net", "Idghām dans le lām", "Aucune règle"], bonne: 0, explication: "Un tanwīn devant un bāʾ : iqlāb, avec une ghunna de 2 temps (le petit mīm sur le tanwīn l'annonce)." },
      { q: "Pourquoi éviter de relier ٱلرَّجِيمِ à ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ?", options: ["On croirait que « le lapidé » est « Allah »", "Le madd deviendrait trop long", "Le lām d'Allah serait alourdi", "Ce n'est pas un problème : on relie toujours"], bonne: 0, explication: "Lié, ٱلرَّجِيمِ ٱللَّهُ se comprend comme « le lapidé, Allah » : on s'arrête après ٱلرَّجِيمِ ou l'on dit la basmala." },
      { q: "Quand dit-on l'istiʿādha à voix haute ?", options: ["Quand on récite devant d'autres, ou en ouvrant la lecture d'un groupe d'étude", "Dans la prière", "En lisant seul en silence", "Jamais"], bonne: 0, explication: "À voix haute pour que les autres entendent que la récitation commence ; à voix basse dans la prière ou quand on lit seul." },
      { q: "Où la basmala fait-elle partie d'un verset du Coran ?", options: ["An-Naml, 27:30", "At-Tawba, 9:1", "Al-Ikhlāṣ, 112:1", "Yā-Sīn, 36:1"], bonne: 0, explication: "Dans la lettre de Sulaymān : « … et elle commence par : Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux »." },
      { q: "Que commande ce verset ?", ar: "فَإِذَا قَرَأْتَ ٱلْقُرْءَانَ فَٱسْتَعِذْ بِٱللَّهِ مِنَ ٱلشَّيْطَٰنِ ٱلرَّجِيمِ", options: ["Chercher refuge auprès d'Allah avant de réciter", "Dire la basmala", "Réciter lentement", "S'arrêter à chaque verset"], bonne: 0, explication: "An-Naḥl, 98 : l'istiʿādha avant la récitation." },
    ],
  },

  /* ---------- Apprendre le Coran : méthode et bonnes manières ---------- */
  {
    id: "apprendre-coran",
    titre: "Apprendre le Coran : méthode et bonnes manières",
    ar: "آدَابُ تَعَلُّمِ الْقُرْآنِ",
    signe: "ٱقْرَأْ",
    couleur: "pourpre",
    idee: "Le tajwīd est un moyen : le but est de lire le Coran avec sincérité, en l'écoutant, en le comprenant et en le mettant en pratique, un peu chaque jour.",
    blocs: [
      {
        sorte: "texte",
        titre: "Pourquoi une leçon sur la manière d'apprendre ?",
        texte: "Les règles de ces leçons servent à bien réciter. Mais réciter le Coran est d'abord un acte d'adoration, avec ses bonnes manières. Voici l'essentiel, appuyé sur le Coran et sur des hadiths authentiques dont la source est indiquée.",
      },
      {
        sorte: "cartes",
        titre: "Un livre facilité",
        cartes: [
          { titre: "Il est à ta portée", ar: "وَلَقَدْ يَسَّرْنَا ٱلْقُرْءَانَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ", texte: "« Nous avons rendu le Coran facile à retenir et à méditer. Y a-t-il quelqu'un pour s'en souvenir ? » (al-Qamar, 54:17). On avance pas à pas." },
          { titre: "Même si tu bégaies", texte: "Le Prophète ﷺ a dit : « Celui qui est habile dans la récitation du Coran sera avec les nobles anges scribes ; et celui qui le récite en bafouillant, avec peine, aura une double récompense. » (Bukhārī et Muslim, d'après ʿĀʾisha)" },
          { titre: "Le meilleur d'entre vous", texte: "« Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne. » (Bukhārī, d'après ʿUthmān)" },
          { titre: "Un livre gardé", ar: "إِنَّا نَحْنُ نَزَّلْنَا ٱلذِّكْرَ وَإِنَّا لَهُۥ لَحَٰفِظُونَ", texte: "« C'est Nous qui avons fait descendre le Rappel, et c'est Nous qui en sommes les gardiens. » (al-Ḥijr, 15:9). Chaque récitant fidèle prend part à cette transmission." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Commencer dans de bonnes dispositions",
        cartes: [
          { titre: "L'intention (ikhlāṣ)", ar: "لِيَعْبُدُوا۟ ٱللَّهَ مُخْلِصِينَ لَهُ ٱلدِّينَ", texte: "On récite pour Allah seul, non pour être admiré (al-Bayyina, 5). Le Prophète ﷺ a dit : « Les actes ne valent que par les intentions. » (Bukhārī et Muslim, d'après ʿUmar)" },
          { titre: "La conformité à la Sunna", ar: "فَلْيَعْمَلْ عَمَلًا صَٰلِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِۦٓ أَحَدًۢا", texte: "Une adoration est acceptée si elle est sincère et conforme (al-Kahf, 110). « Celui qui introduit dans notre religion ce qui n'en fait pas partie, cela sera rejeté. » (Bukhārī et Muslim, d'après ʿĀʾisha). On apprend donc le tajwīd tel qu'il a été transmis." },
          { titre: "La protection puis la basmala", texte: "On se réfugie auprès d'Allah (an-Naḥl, 16:98) puis on dit la basmala : voir la leçon précédente." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Écouter et apprendre d'un maître",
        cartes: [
          { titre: "Écouter en silence", ar: "وَإِذَا قُرِئَ ٱلْقُرْءَانُ فَٱسْتَمِعُوا۟ لَهُۥ وَأَنصِتُوا۟ لَعَلَّكُمْ تُرْحَمُونَ", texte: "« Quand on récite le Coran, écoutez-le et gardez le silence, peut-être vous sera-t-il fait miséricorde. » (al-Aʿrāf, 204). Le Prophète ﷺ a un jour demandé à Ibn Masʿūd de lui réciter, en disant qu'il aimait l'entendre d'un autre que lui. (Bukhārī et Muslim)" },
          { titre: "Recevoir d'un maître", ar: "عَلَّمَهُۥ شَدِيدُ ٱلْقُوَىٰ", texte: "Le Prophète ﷺ a reçu le Coran de Jibrīl, qui le lui a enseigné (an-Najm, 5). On apprend de la même façon : écouter quelqu'un qui récite bien, répéter devant lui, être corrigé. Chaque nuit de Ramaḍān, Jibrīl révisait le Coran avec le Prophète ﷺ. (Bukhārī et Muslim, d'après Ibn ʿAbbās)" },
          { titre: "Réviser souvent", texte: "« Révisez ce Coran : par Celui qui tient l'âme de Muḥammad dans Sa main, il s'échappe plus vite que les chameaux de leurs entraves. » (Bukhārī et Muslim, d'après Abū Mūsā)" },
          { titre: "Étudier à plusieurs", texte: "Quand des gens se réunissent dans une maison d'Allah pour réciter le Livre d'Allah et l'étudier entre eux, la sérénité descend sur eux, la miséricorde les couvre, les anges les entourent et Allah les mentionne auprès de ceux qui sont près de Lui. (Muslim, d'après Abū Hurayra)" },
        ],
      },
      {
        sorte: "cartes",
        titre: "Sans se hâter",
        cartes: [
          { titre: "Une invocation d'élève", ar: "وَلَا تَعْجَلْ بِٱلْقُرْءَانِ مِن قَبْلِ أَن يُقْضَىٰٓ إِلَيْكَ وَحْيُهُۥ وَقُل رَّبِّ زِدْنِى عِلْمًا", texte: "« Ne te hâte pas avec le Coran avant que sa révélation ne te soit achevée, et dis : Seigneur, accrois ma science. » (Ṭā-Hā, 114)" },
          { titre: "Écouter d'abord, répéter ensuite", ar: "فَإِذَا قَرَأْنَٰهُ فَٱتَّبِعْ قُرْءَانَهُۥ", texte: "Quand Jibrīl récitait, le Prophète ﷺ se hâtait de répéter ; Allah lui a ordonné d'écouter d'abord, puis de suivre la récitation (al-Qiyāma, 16-19 ; Bukhārī, d'après Ibn ʿAbbās)." },
          { titre: "Par petites portions", ar: "لِتَقْرَأَهُۥ عَلَى ٱلنَّاسِ عَلَىٰ مُكْثٍ", texte: "Le Coran est descendu « avec lenteur », par morceaux (al-Isrāʾ, 106). De même on l'apprend par petites portions. Des Compagnons, dont ʿUthmān et Ibn Masʿūd, ont rapporté qu'on apprenait du Prophète ﷺ dix versets à la fois, sans passer aux suivants avant d'en avoir appris le sens et la pratique. (rapporté par Aḥmad et aṭ-Ṭabarī)" },
          { titre: "Commencer par le facile", texte: "Ibn ʿAbbās a dit qu'il avait appris le Mufaṣṣal, les sourates courtes de la fin du Coran, du vivant du Prophète ﷺ (Bukhārī). On débute de même par les petites sourates, que l'on connaît déjà en grande partie par la prière." },
          { titre: "Pas à toute vitesse", texte: "Le Prophète ﷺ a dit : « Ne comprend pas le Coran celui qui le récite en entier en moins de trois jours. » (Abū Dāwūd et at-Tirmidhī, d'après ʿAbd Allāh ibn ʿAmr)" },
        ],
      },
      {
        sorte: "cartes",
        titre: "Comprendre et mettre en pratique",
        cartes: [
          { titre: "Méditer", ar: "أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ أَمْ عَلَىٰ قُلُوبٍ أَقْفَالُهَآ", texte: "« Ne méditent-ils donc pas sur le Coran ? Ou y a-t-il des cadenas sur leurs cœurs ? » (Muḥammad, 24)" },
          { titre: "Le but de la révélation", ar: "كِتَٰبٌ أَنزَلْنَٰهُ إِلَيْكَ مُبَٰرَكٌ لِّيَدَّبَّرُوٓا۟ ءَايَٰتِهِۦ وَلِيَتَذَكَّرَ أُو۟لُوا۟ ٱلْأَلْبَٰبِ", texte: "« Un Livre béni que Nous t'avons révélé, pour qu'ils en méditent les versets et que les gens doués d'intelligence réfléchissent. » (Ṣād, 29)" },
          { titre: "Réagir au sens", texte: "Dans sa prière de nuit, le Prophète ﷺ récitait posément : devant un verset de glorification, il glorifiait Allah ; devant une demande, il demandait ; devant un verset de refuge, il cherchait refuge. (Muslim, d'après Ḥudhayfa)" },
          { titre: "Les gens du Coran", texte: "Le jour de la résurrection, le Coran viendra avec ceux qui le mettaient en pratique. (Muslim, d'après an-Nawwās ibn Samʿān)" },
          { titre: "Répondre au verset", ar: "سَبِّحِ ٱسْمَ رَبِّكَ ٱلْأَعْلَى", texte: "Ibn ʿAbbās rapporte qu'en récitant ce verset (al-Aʿlā, 87:1), le Prophète ﷺ disait : « Subḥāna rabbiya l-aʿlā » (« Gloire à mon Seigneur, le Très Haut »). (Abū Dāwūd)" },
          { titre: "Répéter un verset", ar: "إِن تُعَذِّبْهُمْ فَإِنَّهُمْ عِبَادُكَ وَإِن تَغْفِرْ لَهُمْ فَإِنَّكَ أَنتَ ٱلْعَزِيزُ ٱلْحَكِيمُ", texte: "Abū Dharr rapporte que le Prophète ﷺ a passé une nuit de prière à répéter ce seul verset (al-Māʾida, 5:118) jusqu'au matin. (Aḥmad et Ibn Māja) Mieux vaut un verset réfléchi qu'une longue récitation distraite." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Réciter comme le Prophète ﷺ",
        cartes: [
          { titre: "Verset par verset", ar: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ⏸ ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ ⏸", texte: "D'après Umm Salama, il coupait sa récitation verset par verset : il disait la basmala et s'arrêtait, puis ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ et s'arrêtait, et ainsi de suite. (Abū Dāwūd et at-Tirmidhī)" },
          { titre: "Avec une belle voix", ar: "وَٱلتِّينِ وَٱلزَّيْتُونِ", texte: "Al-Barāʾ l'a entendu réciter sourate at-Tīn à la prière du soir, et n'a jamais entendu plus belle voix. (Bukhārī et Muslim) Il a aussi dit : « Embellissez le Coran par vos voix. » (Abū Dāwūd)" },
          { titre: "Avec des allongements", texte: "Interrogé sur la récitation du Prophète ﷺ, Anas répondit qu'elle était allongée, puis il récita la basmala en allongeant bismi, ar-raḥmān et ar-raḥīm. (Bukhārī) Le hadith ne fixe aucune durée : pour Ḥafṣ, ce sont les durées du tajwīd que ces leçons enseignent." },
          { titre: "Lis, monte, psalmodie", texte: "« Il sera dit au compagnon du Coran : Lis, monte et psalmodie comme tu psalmodiais dans la vie ici-bas, car ta demeure sera au dernier verset que tu réciteras. » (Abū Dāwūd et at-Tirmidhī)" },
          { titre: "Le mérite de chaque lettre", texte: "« Celui qui lit une lettre du Livre d'Allah a une bonne action, et la bonne action vaut dix fois autant. Je ne dis pas qu'« Alif Lām Mīm » est une lettre, mais « alif » est une lettre, « lām » une lettre et « mīm » une lettre. » (at-Tirmidhī, d'après Ibn Masʿūd)" },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les idées qui découragent",
        cartes: [
          { titre: "« C'est trop difficile »", ar: "يُرِيدُ ٱللَّهُ بِكُمُ ٱلْيُسْرَ وَلَا يُرِيدُ بِكُمُ ٱلْعُسْرَ", texte: "« Allah veut pour vous la facilité, Il ne veut pas pour vous la difficulté. » (al-Baqara, 185). Avec le verset de la facilité (54:17), on avance pas à pas." },
          { titre: "« Plus vite, c'est mieux »", texte: "La vitesse ne remplace ni la justesse ni le sens : voir le hadith des trois jours plus haut." },
          { titre: "« Je dois d'abord tout mémoriser »", texte: "Comprendre et mettre en pratique ce que l'on connaît déjà fait partie de l'étude dès le début : on n'attend pas d'avoir tout retenu." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Un plan simple",
        texte: "Une façon de t'organiser, en suivant l'ordre de ce qui précède :",
        cartes: [
          { titre: "1. Écouter", texte: "Un récitant posé, plusieurs fois, avant de lire." },
          { titre: "2. Répéter", texte: "Un petit passage, lentement (taḥqīq), jusqu'à ce qu'il soit net." },
          { titre: "3. Te faire corriger", texte: "Par quelqu'un qui récite bien : c'est lui qui entend ce que tu n'entends pas." },
          { titre: "4. Comprendre", texte: "Lire le sens du passage avant d'en apprendre un autre." },
          { titre: "5. Mettre en pratique", texte: "Un verset appris est un verset à vivre." },
          { titre: "6. Réviser", texte: "Un peu chaque jour, à heure fixe, pour ne pas perdre ce qu'on a appris." },
        ],
      },
      { sorte: "verset", titre: "Le premier mot reçu : « Lis ! »", ref: "96:1", texte: "Le premier ordre de la révélation. Voici ce verset coloré comme les autres : cherche les règles qu'il contient." },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Quelles sont les deux conditions pour qu'une adoration soit acceptée ?", options: ["La sincérité et la conformité à la Sunna", "La rapidité et la mémoire", "La belle voix et la durée", "Le maître et le livre"], bonne: 0, explication: "Agir pour Allah seul (ikhlāṣ) et selon ce que le Prophète ﷺ a enseigné (ittibāʿ)." },
      { q: "Que veut dire ce passage ?", ar: "وَرَتِّلِ ٱلْقُرْءَانَ تَرْتِيلًا", options: ["Récite le Coran posément, avec ordre", "Récite le Coran très vite", "Traduis le Coran", "Récite-le en cachette"], bonne: 0, explication: "Al-Muzzammil, 73:4 : réciter avec ordre, lenteur et clarté." },
      { q: "Quelle invocation le verset 20:114 apprend-il à l'élève ?", ar: "وَقُل رَّبِّ زِدْنِى عِلْمًا", options: ["Seigneur, accrois ma science", "Seigneur, pardonne-moi", "Seigneur, donne-moi une belle voix", "Seigneur, facilite mon chemin"], bonne: 0, explication: "« Et dis : Seigneur, accrois ma science. »" },
      { q: "Qui a enseigné le Coran au Prophète ﷺ ?", options: ["Jibrīl", "Ibn Masʿūd", "Umm Salama", "Anas"], bonne: 0, explication: "Jibrīl, qui révisait le Coran avec lui chaque nuit de Ramaḍān (Bukhārī et Muslim)." },
      { q: "Où s'arrêtait le Prophète ﷺ en récitant, d'après Umm Salama ?", options: ["À la fin de chaque verset", "Seulement à la fin des sourates", "Jamais", "Tous les trois mots"], bonne: 0, explication: "Il coupait sa récitation verset par verset (Abū Dāwūd et at-Tirmidhī)." },
      { q: "Combien de versets apprenait-on à la fois, d'après Ibn Masʿūd et ʿUthmān, avant de passer aux suivants ?", options: ["Dix, avec leur sens et leur pratique", "Une sourate entière", "Un seul mot", "Cent"], bonne: 0, explication: "On n'avançait pas avant d'avoir appris le sens et mis en pratique les dix versets (rapporté par Aḥmad et aṭ-Ṭabarī)." },
      { q: "Que faisait le Prophète ﷺ devant un verset de glorification, dans sa prière de nuit ?", options: ["Il glorifiait Allah", "Il passait vite", "Il s'arrêtait de réciter", "Il le répétait dix fois"], bonne: 0, explication: "Devant une glorification, il glorifiait ; devant une demande, il demandait ; devant un refuge, il cherchait refuge (Muslim, d'après Ḥudhayfa)." },
      { q: "Que dit le Prophète ﷺ de celui qui récite avec peine, en bafouillant ?", options: ["Il a une double récompense", "Il ne doit pas réciter", "Il n'a aucune récompense", "Il doit attendre d'avoir un maître"], bonne: 0, explication: "Une récompense pour la récitation et une pour l'effort (Bukhārī et Muslim)." },
      { q: "Que dit ce verset ?", ar: "وَلَقَدْ يَسَّرْنَا ٱلْقُرْءَانَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ", options: ["Allah a rendu le Coran facile à retenir et à méditer", "Le Coran est réservé aux savants", "Le Coran est trop difficile pour un débutant", "Il faut réciter le plus vite possible"], bonne: 0, explication: "Al-Qamar, 17 : « Nous avons rendu le Coran facile à retenir et à méditer »." },
      { q: "Quel est le premier ordre de la révélation ?", ar: "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ", options: ["ٱقْرَأْ : lis", "قُمْ : lève-toi", "ٱسْجُدْ : prosterne-toi", "سَبِّحْ : glorifie"], bonne: 0, explication: "Al-ʿAlaq, 1 : « Lis, au nom de ton Seigneur qui a créé »." },
      { q: "Combien vaut une bonne action pour chaque lettre lue, d'après le hadith d'Ibn Masʿūd ?", options: ["Dix fois autant", "Une seule fois", "Cent fois", "Elle ne compte pas sans le sens"], bonne: 0, explication: "« La bonne action vaut dix fois autant » (at-Tirmidhī)." },
      { q: "Quel est l'ordre d'apprentissage résumé dans le plan de la leçon ?", options: ["Écouter, répéter, te faire corriger, comprendre, pratiquer, réviser", "Mémoriser, oublier, recommencer", "Lire vite, réciter vite, finir vite", "Lire seul, sans jamais écouter"], bonne: 0, explication: "On commence par l'oreille, puis la répétition corrigée, le sens, la pratique, et la révision régulière." },
      { q: "Que disait le Prophète ﷺ après ce verset, d'après Ibn ʿAbbās ?", ar: "سَبِّحِ ٱسْمَ رَبِّكَ ٱلْأَعْلَى", options: ["Subḥāna rabbiya l-aʿlā", "Allāhu akbar", "Al-ḥamdu li-llāh", "Astaghfiru llāh"], bonne: 0, explication: "Al-Aʿlā, 1 : « Glorifie le nom de ton Seigneur, le Très Haut » ; il répondait : « Gloire à mon Seigneur, le Très Haut » (Abū Dāwūd)." },
      { q: "Quel verset Abū Dharr a-t-il vu le Prophète ﷺ répéter toute une nuit ?", options: ["Al-Māʾida, 5:118 : إِن تُعَذِّبْهُمْ…", "Al-Ikhlāṣ, 112:1", "Āyat al-kursī, 2:255", "Al-Fātiḥa, 1:2"], bonne: 0, explication: "Il a répété jusqu'au matin ce verset (Aḥmad, Ibn Māja) : le sens se vit en répétant." },
      { q: "Quelle partie du Coran Ibn ʿAbbās dit-il avoir apprise du vivant du Prophète ﷺ ?", options: ["Le Mufaṣṣal, les sourates courtes de la fin", "Tout le Coran", "Seulement al-Baqara", "Seulement la sourate Yūsuf"], bonne: 0, explication: "Bukhārī rapporte qu'il avait appris le Mufaṣṣal : on commence par le plus court et le plus facile." },
    ],
  },

  /* ---------- 3. Les points de sortie ---------- */
  {
    id: "makharij",
    titre: "D'où sortent les lettres",
    ar: "مَخَارِجُ الْحُرُوفِ",
    signe: "خ",
    couleur: "azur",
    idee: "Chaque lettre sort d'un endroit précis : la cavité de la bouche, la gorge, la langue, les lèvres ou le nez. Bien placer la lettre, c'est déjà la moitié du tajwīd.",
    blocs: [
      { sorte: "texte", texte: "Les savants comptent cinq zones et, selon Ibn al-Jazarī, dix-sept points de sortie. La page « La bouche en coupe » de l'alphabet montre chaque lettre à sa place ; voici l'essentiel." },
      {
        sorte: "cartes",
        titre: "Deux définitions",
        cartes: [
          { titre: "La lettre (ḥarf)", ar: "الْحَرْفُ", texte: "Un son qui s'appuie sur un point précis de la bouche ou de la gorge (ou sur un point que l'on estime, comme pour les voyelles longues)." },
          { titre: "Le point de sortie (makhraj)", ar: "الْمَخْرَجُ", texte: "L'endroit d'où sort la lettre, là où le son s'appuie ou s'arrête quand on la prononce." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les cinq zones",
        cartes: [
          { titre: "La cavité (al-jawf)", ar: "ا و ي", texte: "Les trois voyelles longues : l'alif après une fatha, le wāw sākin après une damma, le yāʾ sākin après une kasra (نُوحِيهَا). Le son se prolonge dans l'air de la bouche et de la gorge, jusqu'à la fin du souffle. Le nez n'intervient pas : on les appelle aussi les lettres « de l'air » (hawāʾiyya)." },
          { titre: "La gorge (al-ḥalq)", ar: "ء ه · ع ح · غ خ", texte: "Trois étages : le fond de la gorge (ء, ه), le milieu (ع, ح), le haut, près de la bouche (غ, خ)." },
          { titre: "La langue (al-lisān)", ar: "ق ك ج ش ي ض ل ن ر ط د ت ظ ذ ث ص ز س", texte: "Dix-huit lettres : le fond de la langue (ق, puis ك un peu plus en avant), le milieu (ج ش ي), les bords contre les molaires (ض), la pointe (ل ن ر ; ط د ت ; ظ ذ ث ; ص ز س)." },
          { titre: "Les lèvres (ash-shafatān)", ar: "ف و ب م", texte: "ف : le bord des incisives du haut sur la lèvre du bas. و, ب, م : les deux lèvres (arrondies pour و, fermées pour ب et م)." },
          { titre: "Le nez (al-khayshūm)", ar: "نّ مّ", texte: "La ghunna : le son nasal du nūn et du mīm, qui résonne dans le nez." },
        ],
      },
      { sorte: "lettres", titre: "Les lettres de la gorge", lettres: "ء ه ع ح غ خ", texte: "Ce sont aussi les six lettres de l'iẓhār : devant elles, le nūn sākin se prononce clairement. Les trois étages de la gorge se retrouvent dans cette règle : le fond (ء ه), le milieu (ع ح), le haut (غ خ)." },
      {
        sorte: "cartes",
        titre: "Trouver le point de sortie d'une lettre",
        texte: "Dis la lettre sans voyelle, précédée d'une hamza voyellée, et remarque où le son s'arrête :",
        cartes: [
          { titre: "Une méthode simple", ar: "أَبْ · أَتْ · أَقْ · أَمْ", texte: "Pour أَبْ, le son s'arrête sur les lèvres ; pour أَتْ, au bout de la langue, derrière les dents du haut ; pour أَقْ, au fond de la langue ; pour أَمْ, sur les lèvres, avec le nez. L'endroit où le son s'arrête est le point de sortie." },
        ],
      },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "D'où sort la lettre ع ?", options: ["Du milieu de la gorge", "Du fond de la gorge", "De la pointe de la langue", "Des lèvres"], bonne: 0, explication: "ع et ح sortent du milieu de la gorge ; ء et ه du fond, غ et خ du haut." },
      { q: "Quelles lettres sortent des lèvres ?", options: ["ف و ب م", "ء ه ع ح", "ق ك ج ش", "ص ز س"], bonne: 0, explication: "ف (incisives et lèvre du bas), و, ب et م (les deux lèvres)." },
      { q: "D'où vient la ghunna ?", options: ["Du nez (al-khayshūm)", "Du fond de la gorge", "Des lèvres", "Du milieu de la langue"], bonne: 0, explication: "La ghunna résonne dans le nez : c'est le son du nūn et du mīm." },
      { q: "Quelles sont les lettres de la cavité (al-jawf) ?", options: ["Les trois voyelles longues", "Les lettres de la qalqala", "Les lettres solaires", "Les lettres lourdes"], bonne: 0, explication: "L'alif après fatha, le wāw sākin après damma et le yāʾ sākin après kasra : le son court dans l'air de la bouche." },
      { q: "D'où sort la lettre ض ?", options: ["D'un bord (ou des deux) de la langue contre les molaires", "De la pointe de la langue", "Des lèvres", "Du fond de la gorge"], bonne: 0, explication: "Le ḍād sort du bord de la langue, contre les molaires du haut : c'est la lettre qui donne son nom à l'arabe, « la langue du ḍād »." },
      { q: "Laquelle sort le plus au fond de la gorge ?", options: ["ء", "خ", "ع", "ق"], bonne: 0, explication: "La hamza (avec le hāʾ) sort du fond de la gorge ; خ du haut ; ق est déjà une lettre de la langue." },
      { q: "Pour trouver le point de sortie d'une lettre, on…", options: ["la dit sans voyelle après une hamza voyellée (أَبْ) et on note où le son s'arrête", "la dit le plus fort possible", "la dit en fermant le nez", "la répète sans voyelle ni hamza"], bonne: 0, explication: "Avec أَبْ, أَتْ, أَقْ, أَمْ, l'endroit où le son s'arrête est le point de sortie." },
      { q: "Qu'est-ce que le makhraj d'une lettre ?", options: ["L'endroit où le son de la lettre s'appuie ou s'arrête", "Sa durée en temps", "Sa voyelle", "Son nom dans l'alphabet"], bonne: 0, explication: "Le makhraj est le point de sortie de la lettre ; on le trouve en la disant sans voyelle après une hamza." },
      { q: "Le nez intervient-il dans les trois lettres de la cavité (ا و ي) ?", options: ["Non : le son court dans l'air de la bouche et de la gorge", "Oui, comme pour la ghunna", "Oui, pour le yāʾ seulement", "Elles sortent des lèvres"], bonne: 0, explication: "Ces lettres sont dites « de l'air » (hawāʾiyya) : seul le nūn et le mīm font résonner le nez." },
    ],
  },

  /* ---------- 4. Les caractéristiques ---------- */
  {
    id: "sifat",
    titre: "Les caractéristiques des lettres",
    ar: "صِفَاتُ الْحُرُوفِ",
    signe: "صِ",
    couleur: "pourpre",
    idee: "Deux lettres du même endroit se distinguent par leurs caractéristiques : souffle ou non, son bloqué ou qui coule, langue haute ou basse…",
    blocs: [
      {
        sorte: "cartes",
        titre: "Les caractéristiques qui vont par paires",
        cartes: [
          { titre: "Le souffle qui s'échappe (al-hams)", ar: "فَحَثَّهُ شَخْصٌ سَكَتْ", texte: "Dix lettres : ف ح ث ه ش خ ص س ك ت. Un léger souffle sort avec elles. Les autres ont al-jahr : le souffle est retenu." },
          { titre: "Le son bloqué (ash-shidda)", ar: "أَجِدْ قَطٍ بَكَتْ", texte: "Huit lettres : ء ج د ق ط ب ك ت. Le son s'arrête net. Entre les deux (at-tawassuṭ) : لِنْ عُمَرْ (ل ن ع م ر). Les autres coulent (ar-rakhāwa)." },
          { titre: "La langue qui s'élève (al-istiʿlāʾ)", ar: "خُصَّ ضَغْطٍ قِظْ", texte: "Sept lettres : خ ص ض غ ط ق ظ. Le fond de la langue monte vers le palais : elles sont toujours lourdes. Les autres (al-istifāl) laissent la langue basse." },
          { titre: "La langue qui se plaque (al-iṭbāq)", ar: "ص ض ط ظ", texte: "Quatre lettres : la langue se colle au palais comme un couvercle. Ce sont les plus lourdes. Les autres ont al-infitāḥ." },
          { titre: "Les lettres qui coulent (al-idhlāq)", ar: "فَرَّ مِنْ لُبٍّ", texte: "Six lettres faciles, du bout de la langue et des lèvres : ف ر م ن ل ب. Les autres ont al-iṣmāt." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les caractéristiques seules",
        cartes: [
          { titre: "Le sifflement (aṣ-ṣafīr)", ar: "ص ز س", texte: "Un sifflement aigu accompagne ces trois lettres." },
          { titre: "Le rebond (al-qalqala)", ar: "قُطْبُ جَدٍ", texte: "ق ط ب ج د : sans voyelle, elles rebondissent. Une leçon entière lui est consacrée." },
          { titre: "La douceur (al-līn)", ar: "خَوْفٌ · بَيْتٌ", texte: "Le wāw et le yāʾ sākin après une fatha : ils se disent sans effort." },
          { titre: "La déviation (al-inḥirāf)", ar: "ل ر", texte: "Le son dévie de son point : vers les bords de la langue pour ل, vers le dos de la langue pour ر." },
          { titre: "La répétition (at-takrīr)", ar: "ر", texte: "La langue est prête à vibrer pour le rāʾ : on le sait pour éviter de le rouler. Sur un rāʾ doublé, on ne donne qu'un seul contact de la langue." },
          { titre: "La diffusion (at-tafashshī)", ar: "ش", texte: "Le souffle se répand dans la bouche avec le shīn." },
          { titre: "L'allongement (al-istiṭāla)", ar: "ض", texte: "Le son du ḍād glisse le long du bord de la langue." },
        ],
      },
      {
        sorte: "cartes",
        titre: "À quoi servent les caractéristiques ?",
        cartes: [
          { titre: "Distinguer des lettres qui sortent du même endroit", ar: "ط د ت", texte: "Le ṭāʾ, le dāl et le tāʾ sortent du même point de la langue ; on les distingue par leurs caractéristiques (le ṭāʾ est lourd, plaqué ; le tāʾ est soufflé ; le dāl est sonore)." },
          { titre: "Savoir si une lettre est lourde ou légère", texte: "Cela décide de règles comme la ghunna de l'ikhfāʾ, l'alif lourd ou léger, le rāʾ." },
          { titre: "Perfectionner la prononciation", texte: "Un kāf dit avec trop de souffle se rapproche du tāʾ : la lettre change, c'est une faute claire." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Une règle sur l'idhlāq",
        cartes: [
          { titre: "Un mot long contient une lettre facile", ar: "كَمَثَلِ ٱلْعَنكَبُوتِ", texte: "Un mot arabe de quatre ou cinq lettres de base contient au moins une lettre d'idhlāq (ف ر م ن ل ب). Dans ٱلْعَنكَبُوتِ (al-ʿAnkabūt, 29:41), ce sont le nūn et le bāʾ ; dans قِرْطَاسٍ, le rāʾ. Les lettres d'iṣmāt, plus « lourdes » à articuler, ne suffisent pas à former un tel mot." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Le souffle du hams : deux précisions",
        cartes: [
          { titre: "Plus net sur une lettre sākina", ar: "بِسْمِ · ٱلرَّحْمَٰنِ", texte: "Le souffle se sent mieux quand la lettre n'a pas de voyelle (le sīn de بِسْمِ, le ḥāʾ de ٱلرَّحْمَٰنِ) que lorsqu'elle en porte une." },
          { titre: "Le tāʾ sākin : sans excès", ar: "كُوِّرَتْ · تَبَّتْ", texte: "Sur un tāʾ sākin, on n'exagère pas le souffle : il tournerait en sīn. On le dit net, avec un léger souffle seulement." },
        ],
      },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Quelles sont les sept lettres toujours lourdes ?", options: ["خُصَّ ضَغْطٍ قِظْ", "قُطْبُ جَدٍ", "فَحَثَّهُ شَخْصٌ سَكَتْ", "لِنْ عُمَرْ"], bonne: 0, explication: "Les lettres de l'istiʿlāʾ (خ ص ض غ ط ق ظ) élèvent la langue : elles sont toujours prononcées avec poids." },
      { q: "Quelles lettres ont la qalqala ?", options: ["قُطْبُ جَدٍ", "ص ز س", "ل ر", "ف ر م ن ل ب"], bonne: 0, explication: "ق ط ب ج د rebondissent quand elles n'ont pas de voyelle." },
      { q: "Quelles lettres sifflent (aṣ-ṣafīr) ?", options: ["ص ز س", "ش ض", "ق ك", "ف و ب م"], bonne: 0, explication: "Le ṣād, le zāy et le sīn s'accompagnent d'un sifflement." },
      { q: "Pour quelle lettre sait-on qu'il ne faut pas la faire vibrer longtemps ?", options: ["ر", "ل", "ن", "ق"], bonne: 0, explication: "Le rāʾ a la caractéristique de la répétition (takrīr) : on la connaît pour l'éviter." },
      { q: "Quelles sont les quatre lettres où la langue se plaque au palais (al-iṭbāq) ?", options: ["ص ض ط ظ", "خ غ ق ك", "ء ه ع ح", "ل ن ر م"], bonne: 0, explication: "Ce sont les plus lourdes de toutes : ṣād, ḍād, ṭāʾ, ẓāʾ." },
      { q: "Le souffle s'échappe avec quelle lettre ?", options: ["ه", "ب", "د", "ق"], bonne: 0, explication: "Le hāʾ fait partie des dix lettres soufflées (فَحَثَّهُ شَخْصٌ سَكَتْ)." },
      { q: "Le tāʾ de تَبَّتْ doit-il être soufflé fortement ?", ar: "تَبَّتْ", options: ["Non : trop de souffle le ferait tourner en sīn", "Oui, plus que toute autre lettre", "Oui, comme un hāʾ", "Il n'a pas de souffle du tout"], bonne: 0, explication: "Le tāʾ fait partie des lettres soufflées, mais avec mesure : il se dit net, avec un léger souffle." },
      { q: "Un mot de quatre ou cinq lettres de base contient forcément…", options: ["Au moins une lettre d'idhlāq (ف ر م ن ل ب)", "Une lettre de qalqala", "Une lettre lourde", "Une lettre soufflée"], bonne: 0, explication: "C'est la règle de l'idhlāq : les lettres d'iṣmāt seules ne forment pas un mot de quatre ou cinq lettres de base." },
      { q: "Quelle lettre d'idhlāq contient قِرْطَاسٍ ?", ar: "قِرْطَاسٍ", options: ["ر", "ق", "ط", "س"], bonne: 0, explication: "Le rāʾ fait partie de فَرَّ مِنْ لُبٍّ ; le qāf, le ṭāʾ et le sīn sont des lettres d'iṣmāt." },
      { q: "La lettre ن est…", options: ["Entre les deux : ni bloquée, ni coulante (tawassuṭ, لِنْ عُمَرْ)", "Une lettre de shidda", "Une lettre de qalqala", "Une lettre lourde"], bonne: 0, explication: "ل ن ع م ر ont la caractéristique intermédiaire (at-tawassuṭ)." },
    ],
  },

  /* ---------- 5. Lourd et léger ---------- */
  {
    id: "tafkhim",
    titre: "Lettres lourdes, lettres légères",
    ar: "التَّفْخِيمُ وَالتَّرْقِيقُ",
    signe: "ق",
    couleur: "ardoise",
    idee: "Sept lettres sont toujours lourdes, la plupart toujours légères, et trois changent selon leur entourage : le rāʾ, le lām d'Allah et l'alif.",
    blocs: [
      { sorte: "lettres", titre: "Toujours lourdes", lettres: "خ ص ض غ ط ق ظ", texte: "خُصَّ ضَغْطٍ قِظْ : le fond de la langue monte, la bouche s'emplit du son. Le poids est le plus fort avec une fatha suivie d'un alif (قَالَ), puis avec une fatha (قَ), une damma (قُ), un soukoun (قْ), et le plus faible avec une kasra (قِ) — mais la lettre reste lourde." },
      {
        sorte: "cartes",
        titre: "Lourdes ou légères selon l'entourage",
        cartes: [
          { titre: "Le rāʾ", ar: "ر", texte: "Lourd ou léger selon sa voyelle et celle qui le précède : la leçon suivante." },
          { titre: "Le lām du nom d'Allah", ar: "اللّٰه", texte: "Lourd après une fatha ou une damma, léger après une kasra." },
          { titre: "L'alif", ar: "قَالَ · كَانَ", texte: "Il suit la lettre d'avant : lourd après une lettre lourde (قَالَ, طَالَ), léger après une lettre légère (كَانَ, بَابٌ)." },
          { titre: "La ghunna de l'ikhfāʾ", ar: "مِن قَبْلِ · مِن تَحْتِهَا", texte: "Elle prend la couleur de la lettre qui suit : lourde devant ق ص ض ط ظ, légère devant les autres." },
        ],
      },
      { sorte: "texte", titre: "La voyelle avec une lettre lourde", texte: "Avec une lettre lourde, la bouche se creuse et la voyelle devient plus sombre : la fatha de قَ sonne plus pleine que celle de كَ, et la kasra de قِ reste un « i », un peu plus bas que celle de كِ. On ne change jamais la nature de la voyelle : une fatha ne devient pas une damma, ni une kasra une fatha." },
      { sorte: "texte", titre: "Toutes les autres lettres sont légères", texte: "Attention à ne pas alourdir une lettre légère sous l'influence d'une lettre lourde voisine : l'alif de كَانَ, le lām de لَا, la hamza, le tāʾ de تَابَ restent légers." },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Laquelle de ces lettres est toujours lourde ?", options: ["ط", "ت", "د", "ك"], bonne: 0, explication: "Le ṭāʾ fait partie de خُصَّ ضَغْطٍ قِظْ ; le tāʾ, le dāl et le kāf sont légers." },
      { q: "L'alif de قَالَ est-il lourd ou léger ?", ar: "قَالَ", options: ["Lourd, comme le qāf qui le précède", "Léger, comme tout alif", "Lourd seulement à l'arrêt", "Ni l'un ni l'autre"], bonne: 0, explication: "L'alif suit la lettre d'avant : après le qāf lourd, il est lourd." },
      { q: "L'alif de كَانَ est-il lourd ou léger ?", ar: "كَانَ", options: ["Léger, comme le kāf", "Lourd", "Lourd devant le nūn", "Il ne se prononce pas"], bonne: 0, explication: "Le kāf est léger, donc l'alif qui le suit aussi." },
      { q: "Quand une lettre lourde est-elle au plus haut degré de poids ?", options: ["Avec une fatha suivie d'un alif (قَا)", "Avec une kasra (قِ)", "Avec un soukoun (قْ)", "Avec une damma (قُ)"], bonne: 0, explication: "Les degrés vont de la fatha suivie d'un alif (le plus fort) à la kasra (le plus faible)." },
      { q: "La ghunna de « مِن قَبْلِ » est-elle lourde ou légère ?", ar: "مِن قَبْلِ", options: ["Lourde, car elle prépare le qāf", "Légère, comme toujours", "Il n'y a pas de ghunna", "Lourde seulement à l'arrêt"], bonne: 0, explication: "La ghunna de l'ikhfāʾ prend la couleur de la lettre suivante : devant ق, elle est lourde." },
      { q: "Avec le qāf de قِيلَ, la kasra…", ar: "قِيلَ", options: ["reste une kasra, mais le qāf reste lourd", "devient une fatha", "devient une damma", "disparaît"], bonne: 0, explication: "On ne change pas la voyelle ; le qāf garde son poids même avec une kasra (c'est le degré le plus faible du poids)." },
    ],
  },

  /* ---------- 6. Le rāʾ ---------- */
  {
    id: "ra",
    titre: "Le rāʾ, lourd ou léger",
    ar: "أَحْكَامُ الرَّاءِ",
    signe: "ر",
    couleur: "ardoise",
    idee: "Le rāʾ est lourd avec une fatha ou une damma, léger avec une kasra. Sans voyelle, c'est la lettre d'avant qui décide.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Le rāʾ est lourd…",
        cartes: [
          { titre: "avec une fatha ou une damma", ar: "رَبِّ · رُسُلٌ · رِزْقًا", texte: "رَ et رُ (et leurs tanwīns) sont lourds ; le rāʾ de رِزْقًا, avec une kasra, est léger." },
          { titre: "sākin après une fatha ou une damma", ar: "يَرْجِعُونَ · ٱلْقُرْءَانُ", texte: "La voyelle d'avant décide : fatha ou damma, il est lourd." },
          { titre: "sākin après une kasra qui n'est pas d'origine", ar: "ٱرْجِعُوٓا۟", texte: "La kasra de l'alif de liaison ne compte pas : il est lourd." },
          { titre: "sākin après une kasra, suivi d'une lettre lourde", ar: "قِرْطَاسٍ · فِرْقَةٍ · مِرْصَادًا", texte: "La lettre lourde qui suit dans le même mot, sans kasra, le garde lourd. Dans فِرْقٍ (ash-Shuʿarāʾ, 63), la lettre lourde porte une kasra : en enchaînant, les deux lectures, lourde et légère, sont permises ; à l'arrêt, le qāf devient sākin : beaucoup de maîtres ne lisent alors que le rāʾ lourd, d'autres gardent les deux lectures." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Le rāʾ est léger…",
        cartes: [
          { titre: "avec une kasra", ar: "رِجَالٌ · ٱلْغَٰرِمِينَ", texte: "Quelle que soit la lettre d'avant." },
          { titre: "sākin après une kasra d'origine, dans le même mot", ar: "فِرْعَوْنَ · مِرْيَةٍ", texte: "Et aucune lettre lourde ne le suit." },
          { titre: "à l'arrêt, après un yāʾ sākin", ar: "خَيْرٌ · بَصِيرٌ · قَدِيرٌ", texte: "« khayr », « baṣīr », « qadīr » : le yāʾ allège le rāʾ." },
          { titre: "le rāʾ de l'imāla", ar: "مَجْر۪ىٰهَا", texte: "Hūd, 41 : seul mot avec imāla chez Ḥafṣ, « majrēhā »." },
        ],
      },
      {
        sorte: "texte",
        titre: "À l'arrêt",
        texte: "Quand on s'arrête sur un rāʾ, il devient sākin : on regarde la lettre d'avant, et si elle est sākina (autre qu'un yāʾ), celle d'avant encore. ٱلْقَدْرِ se dit « al-qadr », lourd (fatha sur le qāf) ; ٱلذِّكْرِ « adh-dhikr », léger (kasra sur le dhāl). Pour مِصْرَ (Yūsuf, 99) et ٱلْقِطْرِ (Saba', 12), les deux sont permis : on préfère lourd pour مِصْرَ et léger pour ٱلْقِطْرِ, comme quand on enchaîne.",
      },
      {
        sorte: "cartes",
        titre: "Une kasra qui ne compte pas",
        texte: "Quand un alif de liaison tombe entre deux mots, le rāʾ sākin qui le suivait se retrouve juste après la voyelle du mot précédent. Si cette voyelle n'est qu'une kasra de rencontre (celle d'un soukoun qui saute pour éviter deux sākin), elle ne compte pas : le rāʾ reste lourd.",
        cartes: [
          { titre: "Après أَمْ", ar: "أَمِ ٱرْتَابُوٓا۟", texte: "« ami rtābū » : le mīm d'أَمْ prend une kasra de rencontre ; le rāʾ de ٱرْتَابُوٓا۟ reste lourd (an-Nūr, 50).", regle: "ra-lourd" },
          { titre: "Après إِنْ", ar: "إِنِ ٱرْتَبْتُمْ", texte: "« ini rtabtum » : même cas (aṭ-Ṭalāq, 4).", regle: "ra-lourd" },
          { titre: "Au début de la récitation", texte: "En commençant par ٱرْجِعُوٓا۟ ou ٱرْتَبْتُمْ, l'alif de départ prend une kasra qui n'est pas d'origine : le rāʾ est lourd aussi.", regle: "ra-lourd" },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les cinq mots : rāʾ lourd après une kasra",
        texte: "Le rāʾ sākin après une kasra d'origine est léger, sauf quand une lettre lourde le suit dans le même mot et ne porte pas de kasra. Cela n'arrive que dans cinq mots :",
        cartes: [
          { titre: "Al-Anʿām, 7", ar: "قِرْطَاسٍ", texte: "Le ṭāʾ lourd porte une fatha.", regle: "ra-lourd" },
          { titre: "At-Tawba, 107", ar: "وَإِرْصَادًا", texte: "Le ṣād lourd porte une fatha.", regle: "ra-lourd" },
          { titre: "At-Tawba, 122", ar: "فِرْقَةٍ", texte: "Le qāf lourd porte une fatha.", regle: "ra-lourd" },
          { titre: "An-Naba', 21", ar: "مِرْصَادًا", texte: "Le ṣād lourd porte une fatha.", regle: "ra-lourd" },
          { titre: "Al-Fajr, 14", ar: "لَبِٱلْمِرْصَادِ", texte: "Le ṣād lourd porte une fatha.", regle: "ra-lourd" },
          { titre: "Si la lettre lourde porte une kasra", ar: "فِرْقٍ", texte: "Dans فِرْقٍ (ash-Shuʿarāʾ, 63), le qāf porte une kasra : c'est pourquoi les deux lectures sont permises en enchaînant. À l'arrêt, le qāf n'a plus de kasra, il est sākin : la plupart des maîtres lisent alors le rāʾ lourd, comme dans فِرْقَةٍ, et certains gardent les deux lectures." },
        ],
      },
      {
        sorte: "cartes",
        titre: "À l'arrêt : trois cas de plus",
        cartes: [
          { titre: "Après une lettre légère sākina", ar: "حِجْرٍ", texte: "حِجْرٍ (al-Fajr, 5) : le rāʾ suit un jīm sākin, lettre légère, lui-même après une kasra : il est léger. On regarde la lettre d'avant, puis celle d'avant encore.", regle: "ra-leger" },
          { titre: "نُذُرِ", ar: "وَنُذُرِ", texte: "Al-Qamar, 18 (et plusieurs autres versets de la sourate). Le yāʾ final est tombé à l'écriture (نُذُرِي). En enchaînant, le rāʾ porte une kasra : léger. À l'arrêt, les deux façons sont permises : léger (on garde la kasra en tête) ou lourd (rāʾ sākin après une damma)." },
          { titre: "يَسْرِ", ar: "يَسْرِ", texte: "Al-Fajr, 4 : même cas, le yāʾ est tombé. À l'arrêt, le rāʾ se dit léger ou lourd (rāʾ sākin après un sīn sākin, lui-même après une fatha)." },
        ],
      },
      { sorte: "texte", titre: "Sentir la différence", texte: "Le rāʾ lourd se dit la bouche pleine, la langue creusée et la bouche plus haute que large, un peu comme un « o » ; le rāʾ léger se dit la bouche plus plate et plus large, comme un « i ». Une fois que tu sais si un rāʾ est lourd ou léger, garde le même choix chaque fois que la situation se reproduit : on ne lit pas le même mot tantôt lourd, tantôt léger, sauf là où les deux lectures sont permises." },
      { sorte: "exemples", titre: "Rāʾ lourds", regle: "ra-lourd", nombre: 6 },
      { sorte: "exemples", titre: "Rāʾ légers", regle: "ra-leger", nombre: 6 },
    ],
    regles: ["ra-lourd", "ra-leger"],
    sortes: ["lourd", "lis"],
    questions: [
      { q: "Pourquoi le rāʾ de ٱرْجِعُوٓا۟ est-il lourd ?", ar: "ٱرْجِعُوٓا۟", options: ["La kasra de l'alif de liaison ne compte pas", "Il a une fatha", "Il est suivi d'une lettre lourde", "Il est doublé"], bonne: 0, explication: "Avant lui, seule la kasra de l'alif de liaison (qui n'est pas d'origine) : le rāʾ sākin reste lourd." },
      { q: "À l'arrêt, comment se dit le rāʾ de بَصِيرٌ ?", ar: "بَصِيرٌ", options: ["Léger, à cause du yāʾ sākin avant lui", "Lourd, car il a une damma", "Lourd, car le ṣād est lourd", "On ne le prononce pas"], bonne: 0, explication: "À l'arrêt le rāʾ devient sākin ; précédé d'un yāʾ sākin, il est léger." },
      { q: "Le rāʾ de قِرْطَاسٍ est…", ar: "قِرْطَاسٍ", options: ["lourd : une lettre lourde (ṭāʾ) le suit dans le mot", "léger : il suit une kasra", "lourd : il a une fatha", "muet"], bonne: 0, explication: "Sākin après une kasra, mais suivi du ṭāʾ lourd dans le même mot : il reste lourd." },
      { q: "Pourquoi le rāʾ de ٱرْتَابُوٓا۟ reste-t-il lourd dans ce passage ?", ar: "أَمِ ٱرْتَابُوٓا۟", options: ["La kasra du mīm est une kasra de rencontre, qui ne compte pas", "Parce qu'il porte une fatha", "Parce qu'il est doublé", "Parce qu'il est muet"], bonne: 0, explication: "Le soukoun d'أَمْ saute devant l'alif de liaison pour éviter deux sākin : cette kasra n'est pas d'origine, le rāʾ reste lourd." },
      { q: "Combien de mots ont un rāʾ sākin lourd après une kasra devant une lettre lourde sans kasra ?", options: ["Cinq", "Un seul", "Dix", "Aucun"], bonne: 0, explication: "قِرْطَاسٍ, إِرْصَادًا, فِرْقَةٍ, مِرْصَادًا et لَبِٱلْمِرْصَادِ." },
      { q: "À l'arrêt sur حِجْرٍ, le rāʾ est…", ar: "حِجْرٍ", options: ["léger : jīm sākin léger après une kasra", "lourd : il est sākin", "lourd : il suit une fatha", "muet"], bonne: 0, explication: "On regarde la lettre d'avant (jīm sākin, légère) puis celle d'avant encore (kasra) : le rāʾ est léger." },
      { q: "À l'arrêt sur نُذُرِ (al-Qamar, 18), que permet-on ?", ar: "وَنُذُرِ", options: ["Le rāʾ léger ou lourd", "Seulement lourd", "Seulement léger", "Un rāʾ doublé"], bonne: 0, explication: "Le yāʾ final est tombé : léger si l'on garde la kasra en tête, lourd si l'on regarde la damma d'avant." },
      { q: "À l'arrêt sur فِرْقٍ (26:63), comment lit-on le plus souvent le rāʾ ?", ar: "فِرْقٍ", options: ["lourd : le qāf devient sākin", "léger : le rāʾ suit une kasra", "muet", "avec une voyelle"], bonne: 0, explication: "En enchaînant, les deux lectures sont permises (le qāf a une kasra). À l'arrêt, le qāf est sākin, lettre lourde : la plupart des maîtres lisent le rāʾ lourd, certains gardent encore les deux lectures." },
      { q: "Dans مِصْرَ (12:99) et ٱلْقِطْرِ (34:12), le rāʾ à l'arrêt…", ar: "مِصْرَ · ٱلْقِطْرِ", options: ["admet les deux lectures : on préfère lourd pour مِصْرَ et léger pour ٱلْقِطْرِ", "est toujours lourd", "est toujours léger", "ne se prononce pas"], bonne: 0, explication: "Le rāʾ suit une lettre lourde sākina, elle-même après une kasra : les deux sont permis ; ces préférences sont celles que donnent ces leçons." },
    ],
  },

  /* ---------- 7. Le lām d'Allah ---------- */
  {
    id: "allah",
    titre: "Le lām du nom d'Allah",
    ar: "لَامُ لَفْظِ الْجَلَالَةِ",
    signe: "ﷲ",
    couleur: "ardoise",
    idee: "Le lām du nom d'Allah est lourd après une fatha ou une damma (et quand on commence par lui), léger après une kasra.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "Lourd", ar: "قَالَ ٱللَّهُ · رُسُلُ ٱللَّهِ · ٱللَّهُ", texte: "Après une fatha, une damma, ou au début de la récitation : la bouche s'emplit, comme pour un lām lourd." },
          { titre: "Léger", ar: "بِسْمِ ٱللَّهِ · لِلَّهِ · قُلِ ٱللَّهُمَّ", texte: "Après une kasra, même ajoutée (قُلِ prend une kasra pour rejoindre l'alif de liaison) : le lām reste léger." },
          { titre: "Après un tanwīn", ar: "أَحَدٌ ٱللَّهُ", texte: "En enchaînant, le tanwīn prend une kasra (« aḥaduni llāhu ») : le lām est léger." },
        ],
      },
      { sorte: "exemples", titre: "Lām lourd", regle: "allah-lourd", nombre: 5 },
      { sorte: "exemples", titre: "Lām léger", regle: "allah-leger", nombre: 5 },
    ],
    regles: ["allah-lourd", "allah-leger"],
    sortes: ["lourd", "lis"],
    questions: [
      { q: "Dans بِسْمِ ٱللَّهِ, le lām d'Allah est…", ar: "بِسْمِ ٱللَّهِ", options: ["léger : il suit la kasra du mīm", "lourd : c'est le nom d'Allah", "lourd : il est doublé", "muet"], bonne: 0, explication: "Le mīm de بِسْمِ porte une kasra : le lām d'Allah qui suit est léger." },
      { q: "Quand on commence par ٱللَّهُ, le lām est…", ar: "ٱللَّهُ", options: ["lourd : on commence avec la fatha de l'alif", "léger", "muet", "lourd ou léger au choix"], bonne: 0, explication: "On commence l'alif de liaison avec une fatha : le lām est lourd." },
    ],
  },

  /* ---------- 8. Lunaires et solaires ---------- */
  {
    id: "article",
    titre: "Lettres lunaires et solaires",
    ar: "اللَّامُ الْقَمَرِيَّةُ وَالشَّمْسِيَّةُ",
    signe: "ٱلْ",
    couleur: "ambre",
    idee: "Le lām de l'article se prononce devant les quatorze lettres lunaires, et se fond dans les quatorze lettres solaires, qui se doublent.",
    blocs: [
      { sorte: "lettres", titre: "Les lettres lunaires : le lām se prononce", lettres: "ا ب غ ح ج ك و خ ف ع ق ي م ه", texte: "Elles forment la phrase ٱبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ. Le lām porte un soukoun : ٱلْقَمَرُ « al-qamaru », ٱلْكِتَٰبُ « al-kitābu ».", regle: "lam-qamariyya" },
      { sorte: "lettres", titre: "Les lettres solaires : le lām se fond", lettres: "ط ث ص ر ت ض ذ ن د س ظ ز ش ل", texte: "Ce sont les premières lettres des mots de ce vers : طِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ. Le lām n'a pas de signe et la lettre suivante porte la chadda : ٱلشَّمْسُ « ash-shamsu ».", regle: "lam-shamsiyya" },
      {
        sorte: "cartes",
        titre: "L'article dans la Fātiḥa, mot par mot",
        cartes: [
          { titre: "al-ḥamdu", ar: "ٱلْحَمْدُ", texte: "Lunaire (ح) : le lām se prononce.", regle: "lam-qamariyya" },
          { titre: "ar-raḥmān", ar: "ٱلرَّحْمَٰنِ", texte: "Solaire (ر) : le lām se fond, le rāʾ se double.", regle: "lam-shamsiyya" },
          { titre: "ar-raḥīm", ar: "ٱلرَّحِيمِ", texte: "Solaire (ر) : même chose.", regle: "lam-shamsiyya" },
          { titre: "al-ʿālamīn", ar: "ٱلْعَٰلَمِينَ", texte: "Lunaire (ع) : le lām se prononce.", regle: "lam-qamariyya" },
          { titre: "ad-dīn", ar: "ٱلدِّينِ", texte: "Solaire (د) : le lām se fond, le dāl se double.", regle: "lam-shamsiyya" },
          { titre: "alladhīna", ar: "ٱلَّذِينَ", texte: "Solaire (ل) : le lām de l'article se fond dans le lām du mot, qui se double.", regle: "lam-shamsiyya" },
          { titre: "aṣ-ṣirāṭ", ar: "ٱلصِّرَٰطَ", texte: "Solaire (ص) : le lām se fond, le ṣād se double.", regle: "lam-shamsiyya" },
          { titre: "al-mustaqīm", ar: "ٱلْمُسْتَقِيمَ", texte: "Lunaire (م) : le lām se prononce.", regle: "lam-qamariyya" },
          { titre: "al-maghḍūb", ar: "ٱلْمَغْضُوبِ", texte: "Lunaire (م) : le lām se prononce.", regle: "lam-qamariyya" },
          { titre: "aḍ-ḍāllīn", ar: "ٱلضَّآلِّينَ", texte: "Solaire (ض) : le lām se fond, le ḍād se double.", regle: "lam-shamsiyya" },
        ],
      },
      { sorte: "exemples", titre: "Lām lunaire", regle: "lam-qamariyya", nombre: 5 },
      { sorte: "exemples", titre: "Lām solaire", regle: "lam-shamsiyya", nombre: 5 },
      {
        sorte: "cartes",
        titre: "Les autres lām sākin",
        cartes: [
          { titre: "Le lām d'un verbe", ar: "قُلْنَا · ٱلْتَقَى · أَنزَلْنَا", texte: "Il se prononce toujours, sauf devant ل ou ر où il se fond : قُل لَّكُمْ, قُل رَّبِّ." },
          { titre: "Le lām de هَلْ et بَلْ", ar: "هَلْ أَتَىٰ · بَلْ هُوَ", texte: "Il se prononce, sauf devant ل ou ر : بَل لَّا, بَل رَّفَعَهُ. Exception : بَلْ ۜ رَانَ (al-Muṭaffifīn, 14), où une pause brève empêche la fusion." },
        ],
      },
    ],
    regles: ["lam-qamariyya", "lam-shamsiyya"],
    sortes: ["lunaire", "lis"],
    questions: [
      { q: "Devant quelle lettre le lām de l'article se prononce-t-il ?", options: ["ق (ٱلْقَمَرُ)", "ش (ٱلشَّمْسُ)", "ن (ٱلنَّاسُ)", "ر (ٱلرَّحْمَٰنُ)"], bonne: 0, explication: "ق est une lettre lunaire : « al-qamaru ». Les trois autres sont solaires." },
      { q: "Comment se dit ٱلنَّاسُ en commençant ?", ar: "ٱلنَّاسُ", options: ["an-nāsu", "al-nāsu", "anāsu", "al-l-nāsu"], bonne: 0, explication: "ن est solaire : le lām se fond et le nūn se double, « an-nāsu »." },
      { q: "Le lām de قُل لَّكُمْ…", ar: "قُل لَّكُمْ", options: ["se fond dans le lām suivant", "se prononce clairement", "devient un nūn", "s'allonge"], bonne: 0, explication: "Le lām d'un verbe se fond dans un ل ou un ر qui le suit : « qul-lakum »." },
      { q: "Le lām de l'article de ٱلْمَغْضُوبِ (1:7) se prononce-t-il ?", ar: "ٱلْمَغْضُوبِ", options: ["Oui : le mīm est une lettre lunaire", "Non : le mīm est une lettre solaire", "Seulement à l'arrêt", "Seulement au début"], bonne: 0, explication: "Le mīm fait partie des lettres lunaires (ٱبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ) : « al-maghḍūbi »." },
      { q: "Comment se dit ٱلدِّينِ (1:4) ?", ar: "ٱلدِّينِ", options: ["ad-dīn : le lām se fond, le dāl se double", "al-dīn", "adīn", "al-ddīn"], bonne: 0, explication: "Le dāl est une lettre solaire : le lām se tait et le dāl porte la chadda." },
    ],
  },

  /* ---------- 9. Le nūn sākin et le tanwīn ---------- */
  {
    id: "nun",
    titre: "Le nūn sākin et le tanwīn",
    ar: "أَحْكَامُ النُّونِ السَّاكِنَةِ وَالتَّنْوِينِ",
    signe: "نْ",
    couleur: "emeraude",
    idee: "Un nūn sans voyelle, écrit (مِنْ) ou caché dans le tanwīn (بًا, بٌ, بٍ), se prononce de quatre façons selon la lettre qui le suit.",
    blocs: [
      { sorte: "texte", texte: "Le tanwīn est un nūn sākin qu'on entend sans l'écrire : كِتَابٌ se dit « kitābun ». Les quatre règles valent donc pour les deux. Dans le muṣḥaf, le signe du nūn indique déjà la règle : soukoun pour l'iẓhār, aucun signe pour l'ikhfāʾ et l'idghām (la lettre suivante porte la chadda quand l'idghām est complet, devant ل ر م ن ; devant ي et و, elle n'en porte pas), petit mīm pour l'iqlāb (مِنۢ بَعْدِ)." },
      {
        sorte: "cartes",
        titre: "Le tanwīn, et trois façons de dire le nūn",
        cartes: [
          { titre: "Le tanwīn s'écrit par un signe doublé", ar: "نَارًا · طَعَامٌ · ضَرِيعٍ", texte: "Fatḥatān (ـً), ḍammatān (ـٌ), kasratān (ـٍ) : le doublement note le nūn qu'on entend sans l'écrire. Le tanwīn n'existe qu'à la fin d'un nom, jamais d'un verbe, et il disparaît à l'arrêt (sauf après fatḥatān : on dit « nāra » avec un alif)." },
          { titre: "Signes superposés ou décalés", texte: "Dans beaucoup de muṣḥafs, le tanwīn est écrit de deux manières : les deux signes superposés quand le nūn est net (iẓhār), décalés l'un après l'autre quand il est caché ou fondu (ikhfāʾ, idghām, iqlāb). Le texte affiché dans ce cours utilise toujours les signes superposés ; le sens est le même." },
          { titre: "Le nūn clair, caché ou fondu", texte: "Iẓhār : la pointe de la langue touche son point de sortie et le nūn s'entend net. Ikhfāʾ : la langue ne touche pas le palais, le nūn se tient dans le nez. Idghām : le nūn disparaît dans la lettre suivante. Quelle que soit la règle, c'est le nez qui porte la ghunna : on ne nasalise ni la voyelle précédente ni la lettre suivante." },
        ],
      },
      { sorte: "lettres", titre: "1. L'iẓhār (ḥalqī) : le nūn se prononce clairement", lettres: "ء ه ع ح غ خ", texte: "Devant les six lettres de la gorge (أَخِي هَاكَ عِلْمًا حَازَهُ غَيْرُ خَاسِرِ), on dit le nūn net, sans prolonger le son du nez : مَنْ ءَامَنَ, عَذَابٌ أَلِيمٌ. Les trois étages de la gorge sont concernés : le fond (ء ه), le milieu (ع ح), le haut (غ خ).", regle: "izhar-halqi" },
      { sorte: "exemples", regle: "izhar-halqi", nombre: 4 },
      { sorte: "lettres", titre: "2. L'idghām : le nūn se fond dans la lettre suivante", lettres: "ي ر م ل و ن", texte: "Les six lettres de يَرْمَلُونَ, au début du mot suivant. Avec ghunna (2 temps) devant ي ن م و (يَنْمُو) : مَن يَقُولُ « may-yaqūlu », مِن نِّعْمَةٍ. Sans ghunna devant ل et ر : مِن رَّبِّهِمْ « mir-rabbihim », هُدًى لِّلْمُتَّقِينَ « hudal-lil-muttaqīn ».", regle: "idgham-ghunna" },
      { sorte: "exemples", titre: "Idghām avec ghunna", regle: "idgham-ghunna", nombre: 4 },
      { sorte: "exemples", titre: "Idghām sans ghunna", regle: "idgham-sans-ghunna", nombre: 4 },
      {
        sorte: "cartes",
        titre: "Idghām complet ou incomplet",
        cartes: [
          { titre: "Complet (kāmil) : sans ghunna", ar: "وَمَن لَّمْ", texte: "Devant ل et ر, le nūn disparaît tout entier, avec sa ghunna : « wa-mal-lam »." },
          { titre: "Complet (kāmil) : avec ghunna", ar: "مِّن مَّآءٍ", texte: "Devant ن et م, le nūn devient la lettre suivante, qui est doublée avec 2 temps de ghunna." },
          { titre: "Incomplet (nāqiṣ) : devant ي et و", texte: "Le nūn passe dans la lettre suivante, mais la ghunna reste : مَن يَقُولُ, مِن وَالٍ. Le yāʾ ou le wāw se double sans qu'on y perde le son du nez." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Quand l'idghām ne se fait pas",
        cartes: [
          { titre: "Dans un même mot : iẓhār muṭlaq", ar: "ٱلدُّنْيَا · بُنْيَٰنٌ · صِنْوَانٌ · قِنْوَانٌ", texte: "Le nūn et le yāʾ ou le wāw sont dans le même mot : on prononce le nūn clairement, pour ne pas confondre avec un mot doublé.", regle: "izhar-mutlaq" },
          { titre: "Les lettres isolées", ar: "يسٓ وَٱلْقُرْءَانِ · نٓ وَٱلْقَلَمِ", texte: "Ḥafṣ prononce clairement le nūn de « sīn » et de « nūn » devant le wāw." },
          { titre: "La pause brève", ar: "مَنْ ۜ رَاقٍ", texte: "Al-Qiyāma, 27 : la sakta sépare le nūn du rāʾ : le nūn se prononce donc clairement, sans se fondre." },
        ],
      },
      { sorte: "lettres", titre: "3. L'iqlāb : le nūn devient mīm", lettres: "ب", texte: "Devant ب, le nūn se change en un mīm caché, lèvres à peine jointes, avec une ghunna de 2 temps : مِنۢ بَعْدِ « mim-baʿdi », سَمِيعٌۢ بَصِيرٌ « samīʿum-baṣīr ». On l'appelle al-qalb, « le retournement » : le nūn est retourné en mīm, lettre qui lui ressemble par la ghunna et qui rejoint le bāʾ sur les lèvres.", regle: "iqlab" },
      {
        sorte: "cartes",
        titre: "L'iqlāb dans un même mot",
        cartes: [
          { titre: "Le nūn et le bāʾ dans un seul mot", ar: "أَنۢبِئْهُم · لَيُنۢبَذَنَّ", texte: "Contrairement au yāʾ et au wāw, le bāʾ après un nūn change le nūn en mīm même dans un seul mot : « anbi'hum » se dit « ambi'hum »." },
        ],
      },
      { sorte: "exemples", regle: "iqlab", nombre: 4 },
      { sorte: "lettres", titre: "4. L'ikhfāʾ : le nūn se cache", lettres: "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك", texte: "Devant les quinze autres lettres (premières lettres de صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا), la langue ne touche pas le palais : le nūn reste dans le nez, une ghunna de 2 temps qui se prépare déjà vers la lettre suivante (lourde devant ق ص ض ط ظ).", regle: "ikhfa" },
      {
        sorte: "cartes",
        titre: "Ni trop près, ni trop loin",
        cartes: [
          { titre: "L'ikhfāʾ est entre l'iẓhār et l'idghām", texte: "Si la langue touche le palais, on a fait un iẓhār. Si le nūn disparaît, on a fait un idghām. Il faut un nūn caché qui garde sa ghunna de 2 temps, avec la bouche déjà en position de la lettre suivante." },
        ],
      },
      { sorte: "exemples", regle: "ikhfa", nombre: 4 },
      { sorte: "texte", titre: "Le tanwīn devant un alif de liaison", texte: "Quand le mot suivant commence par un alif de liaison, deux soukouns se rencontreraient : le nūn du tanwīn prend une kasra. نُوحٌ ٱبْنَهُۥ se dit « nūḥuni bnahū », خَيْرًا ٱلْوَصِيَّةُ « khayrani l-waṣiyyatu »." },
      { sorte: "exemples", regle: "tanwin-liaison", nombre: 3 },
    ],
    regles: ["izhar-halqi", "idgham-ghunna", "idgham-sans-ghunna", "iqlab", "ikhfa", "izhar-mutlaq", "tanwin-liaison"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Combien de lettres provoquent l'ikhfāʾ ?", options: ["15", "6", "4", "1"], bonne: 0, explication: "Les 28 lettres moins les 6 de la gorge, les 6 de يَرْمَلُونَ et le ب : il en reste 15." },
      { q: "Dans أَنۢبِئْهُم, le nūn devant le bāʾ…", ar: "أَنۢبِئْهُم", options: ["se change en mīm (iqlāb), même dans un seul mot", "reste net (iẓhār)", "se fond dans le bāʾ", "se cache sans changer"], bonne: 0, explication: "L'iqlāb concerne le nūn devant ب, que les deux lettres soient dans un ou deux mots." },
      { q: "Devant quelles lettres l'idghām du nūn garde-t-il sa ghunna ?", options: ["ي ن م و", "ل et ر", "ء ه ع ح غ خ", "ب seulement"], bonne: 0, explication: "Devant ي ن م و (يَنْمُو) on garde 2 temps de ghunna ; devant ل et ر, le nūn se fond sans ghunna." },
      { q: "Pourquoi n'y a-t-il pas d'idghām dans ٱلدُّنْيَا ?", ar: "ٱلدُّنْيَا", options: ["Le nūn et le yāʾ sont dans le même mot", "Le yāʾ n'est pas une lettre d'idghām", "Il y a une sakta", "C'est une lettre lunaire"], bonne: 0, explication: "L'idghām ne se fait qu'entre deux mots ; dans un même mot, c'est l'iẓhār muṭlaq." },
      { q: "Pourquoi appelle-t-on l'iqlāb « al-qalb » ?", options: ["Le nūn est retourné en mīm", "Le bāʾ est retourné en nūn", "Le tanwīn tombe", "La voyelle change"], bonne: 0, explication: "Devant le bāʾ, le nūn devient un mīm caché, avec une ghunna de 2 temps." },
      { q: "Combien de lettres provoquent l'iẓhār ḥalqī ?", options: ["6", "4", "15", "1"], bonne: 0, explication: "Les six lettres de la gorge : ء ه ع ح غ خ (أَخِي هَاكَ عِلْمًا حَازَهُ غَيْرُ خَاسِرِ)." },
      { q: "Dans le muṣḥaf, que signale un soukoun sur un nūn ?", ar: "مِنْ عِلْمٍ", options: ["L'iẓhār : le nūn se dit net", "L'ikhfāʾ", "L'iqlāb", "L'idghām"], bonne: 0, explication: "Le soukoun signale le nūn net ; pour l'ikhfāʾ et l'idghām, le nūn n'a aucun signe ; pour l'iqlāb, un petit mīm." },
      { q: "Pour مَنْ ءَامَنَ, la langue touche-t-elle le point du nūn ?", ar: "مَنْ ءَامَنَ", options: ["Oui : devant ء, le nūn est net (iẓhār)", "Non : c'est un ikhfāʾ", "Non : c'est un idghām", "Non : c'est un iqlāb"], bonne: 0, explication: "Le nūn sākin devant la hamza, lettre de la gorge, se dit clairement." },
    ],
  },

  /* ---------- 10. Le mīm sākin ---------- */
  {
    id: "mim",
    titre: "Le mīm sākin",
    ar: "أَحْكَامُ الْمِيمِ السَّاكِنَةِ",
    signe: "مْ",
    couleur: "emeraude",
    idee: "Le mīm sans voyelle se cache devant ب, se fond dans un autre م, et se prononce clairement devant toutes les autres lettres.",
    blocs: [
      { sorte: "lettres", titre: "1. L'ikhfāʾ shafawī, devant ب", lettres: "ب", texte: "Les lèvres se touchent à peine, la ghunna dure 2 temps : هُم بِمُؤْمِنِينَ, تَرْمِيهِم بِحِجَارَةٍ.", regle: "ikhfa-shafawi" },
      { sorte: "exemples", regle: "ikhfa-shafawi", nombre: 4 },
      {
        sorte: "cartes",
        titre: "Deux façons permises pour l'ikhfāʾ shafawī",
        cartes: [
          { titre: "Lèvres jointes sans appuyer", ar: "هُم بِمُؤْمِنِينَ", texte: "On pose les lèvres l'une contre l'autre, sans les serrer, et la ghunna dure 2 temps ; le bāʾ qui suit reste net." },
          { titre: "Un très léger écart", texte: "On laisse un écart minuscule entre les lèvres : la ghunna dure aussi 2 temps. Dans les deux cas, on ne serre pas les lèvres sur le mīm." },
        ],
      },
      { sorte: "lettres", titre: "2. L'idghām shafawī, devant م", lettres: "م", texte: "Les deux mīm se fondent en un mīm doublé, avec une ghunna de 2 temps : لَهُم مَّا, قُلُوبِهِم مَّرَضٌ.", regle: "idgham-shafawi" },
      { sorte: "exemples", regle: "idgham-shafawi", nombre: 4 },
      { sorte: "texte", titre: "Le signe de l'idghām shafawī", texte: "Le second mīm porte une chadda : c'est le signe de l'idghām, car aucun mot arabe ne commence par une lettre doublée. Dans لَهُم مَّا, le mīm sākin n'a pas de signe et le mīm suivant est doublé." },
      { sorte: "texte", titre: "3. L'iẓhār shafawī, devant les autres lettres", texte: "Les 26 autres lettres : on ferme les lèvres sur le mīm, sans prolonger la ghunna : عَلَيْهِمْ غَيْرِ, أَنْعَمْتَ. Attention devant و et ف, si proches des lèvres qu'on serait tenté de cacher le mīm : عَلَيْهِمْ وَلَا, هُمْ فِيهَا." },
      { sorte: "exemples", regle: "izhar-shafawi", nombre: 4 },
    ],
    regles: ["ikhfa-shafawi", "idgham-shafawi", "izhar-shafawi"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Devant quelles lettres faut-il veiller particulièrement à l'iẓhār du mīm ?", options: ["و et ف", "ب et م", "ء et ه", "ق et ك"], bonne: 0, explication: "Le wāw et le fāʾ sortent des lèvres, comme le mīm : le risque de le cacher y est le plus grand." },
      { q: "Que signale la chadda sur le second mīm de لَهُم مَّا ?", ar: "لَهُم مَّا", options: ["L'idghām shafawī : les deux mīm se fondent", "L'iqlāb", "Un madd de 6 temps", "Une qalqala"], bonne: 0, explication: "Le mīm sākin se fond dans le mīm qui suit : un mīm doublé avec 2 temps de ghunna." },
      { q: "Que fait-on du mīm sākin devant un bāʾ, dans هُم بِمُؤْمِنِينَ ?", ar: "هُم بِمُؤْمِنِينَ", options: ["On le cache : lèvres jointes sans appuyer, ghunna de 2 temps", "On le dit net, sans ghunna", "On le fond dans le bāʾ", "On l'allonge de 6 temps"], bonne: 0, explication: "C'est l'ikhfāʾ shafawī." },
      { q: "Devant quelle lettre le mīm sākin se dit-il net (iẓhār shafawī) ?", options: ["ك", "ب", "م", "Aucune"], bonne: 0, explication: "Devant ب, ikhfāʾ ; devant م, idghām ; devant toutes les autres lettres, dont ك, iẓhār." },
    ],
  },

  /* ---------- 11. La ghunna ---------- */
  {
    id: "ghunna",
    titre: "La ghunna et ses degrés",
    ar: "الْغُنَّةُ",
    signe: "نّ",
    couleur: "emeraude",
    idee: "Le nūn et le mīm doublés se tiennent toujours 2 temps dans le nez ; la ghunna est la plus pleine là, puis dans l'idghām, puis dans l'ikhfāʾ.",
    blocs: [
      { sorte: "lettres", titre: "Le nūn et le mīm doublés", lettres: "نّ مّ", texte: "إِنَّ, ثُمَّ, ٱلنَّاسِ, أَمَّا : on tient le son du nez 2 temps, la bouche immobile, avant de passer à la voyelle.", regle: "ghunna" },
      { sorte: "texte", titre: "Complète ou incomplète", texte: "La ghunna est complète (2 temps tenus) quand elle est l'essentiel du son : nūn et mīm doublés, idghām avec ghunna, ikhfāʾ, iqlāb. Elle est incomplète (naturelle, courte) quand le nūn ou le mīm se prononcent clairement. Elle vient toujours du nez : on ne nasalise pas les autres lettres, ni les voyelles qui précèdent." },
      { sorte: "texte", titre: "D'où vient le nūn doublé ?", texte: "Un nūn ou un mīm doublé vient de deux lettres : l'une sākina, l'autre voyellée ; la première est fondue dans la seconde. Le son du nez qui reste dure 2 temps." },
      { sorte: "exemples", regle: "ghunna", nombre: 5 },
      {
        sorte: "cartes",
        titre: "Les cinq degrés de la ghunna",
        cartes: [
          { titre: "1. Le nūn ou le mīm doublé", texte: "La ghunna la plus pleine (نّ, مّ), 2 temps." },
          { titre: "2. L'idghām avec ghunna", texte: "مَن يَقُولُ, مِن مَّالٍ, لَهُم مَّا : 2 temps." },
          { titre: "3. L'ikhfāʾ et l'iqlāb", texte: "مِن تَحْتِهَا, مِنۢ بَعْدِ, هُم بِمُؤْمِنِينَ : 2 temps." },
          { titre: "4. Le nūn ou le mīm sākin prononcé clairement", texte: "أَنْعَمْتَ : la ghunna existe, mais on ne la prolonge pas." },
          { titre: "5. Le nūn ou le mīm avec voyelle", texte: "نَ, مُ : un minimum de ghunna, naturel." },
        ],
      },
    ],
    regles: ["ghunna", "idgham-ghunna", "ikhfa", "iqlab", "ikhfa-shafawi", "idgham-shafawi"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Combien de temps dure la ghunna de إِنَّ ?", ar: "إِنَّ", options: ["2 temps", "1 temps", "4 temps", "6 temps"], bonne: 0, explication: "Le nūn doublé porte une ghunna complète de 2 temps." },
      { q: "Où la ghunna est-elle la plus pleine ?", options: ["Sur le nūn ou le mīm doublé", "Dans l'ikhfāʾ", "Sur un nūn avec voyelle", "Dans l'iẓhār"], bonne: 0, explication: "Le nūn et le mīm doublés ont la ghunna la plus complète ; puis l'idghām, puis l'ikhfāʾ." },
      { q: "Un nūn doublé (نّ) vient…", options: ["De deux nūn dont le premier est fondu dans le second", "D'un nūn et d'un alif", "D'un nūn et d'une hamza", "D'un seul nūn allongé"], bonne: 0, explication: "Le nūn doublé réunit un nūn sākin et un nūn voyellé : d'où ses 2 temps de ghunna." },
      { q: "La ghunna sort…", options: ["Du nez, jamais des autres lettres", "Du fond de la gorge", "Des lèvres", "De toutes les lettres"], bonne: 0, explication: "Elle vient du nez (khayshūm) et ne concerne que le nūn et le mīm : on ne nasalise pas les autres lettres." },
    ],
  },

  /* ---------- 12. Les idghām entre lettres ---------- */
  {
    id: "idgham",
    titre: "Quand deux lettres se fondent",
    ar: "الْإِدْغَامُ",
    signe: "دّ",
    couleur: "ardoise",
    idee: "Une lettre sans voyelle se fond dans la suivante quand elles sont identiques, sœurs (même point de sortie) ou voisines.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "Deux lettres identiques (mithlayn)", ar: "ٱضْرِب بِّعَصَاكَ · قُل لَّكُمْ · رَبِحَت تِّجَٰرَتُهُمْ", texte: "La première, sans voyelle, entre toujours dans la seconde, qui se double. Sauf si la première est une voyelle longue : قَالُوا۟ وَهُمْ.", regle: "idgham-mithlayn" },
          { titre: "Deux lettres sœurs (mutajānisayn)", ar: "قَد تَّبَيَّنَ · قَالَت طَّآئِفَةٌ · إِذ ظَّلَمُوٓا۟ · يَلْهَث ذَّٰلِكَ · ٱرْكَب مَّعَنَا", texte: "Même point de sortie, caractéristiques différentes : د/ت, ت/ط, ت/د (أَثْقَلَت دَّعَوَا), ذ/ظ, ث/ذ, ب/م. Dans بَسَطتَ, أَحَطتُ, فَرَّطتُمْ, la fusion est incomplète : le ṭāʾ garde son poids.", regle: "idgham-mutajanisayn" },
          { titre: "Deux lettres voisines (mutaqāribayn)", ar: "قُل رَّبِّ · بَل رَّفَعَهُ · أَلَمْ نَخْلُقكُّم", texte: "ل dans ر ; ق dans ك (al-Mursalāt, 20 : les maîtres divergent sur le degré de la fusion).", regle: "idgham-mutaqaribayn" },
        ],
      },
      {
        sorte: "cartes",
        titre: "Quand la fusion est interdite",
        cartes: [
          { titre: "Après une lettre de prolongation", ar: "قَالُوا۟ وَهُمْ · فِى يَوْمٍ", texte: "Le wāw de prolongation de قَالُوا۟ et le yāʾ de فِى ne se fondent pas dans le wāw et le yāʾ qui suivent : on les prononce chacun, sinon on perdrait la voyelle longue." },
          { titre: "Lām devant nūn", ar: "قُلْ نَعَمْ", texte: "Dans قُلْ نَعَمْ (aṣ-Ṣāffāt, 18), le lām sākin reste net devant le nūn : on ne dit pas « qun-naʿam »." },
          { titre: "Lām devant tāʾ", ar: "فَٱلْتَقَمَهُ", texte: "Dans فَٱلْتَقَمَهُ ٱلْحُوتُ (aṣ-Ṣāffāt, 142), le lām sākin du verbe reste net devant le tāʾ." },
          { titre: "Deux lettres de la gorge voisines", ar: "فَسَبِّحْهُ · لَا تُزِغْ قُلُوبَنَا · أَفْرِغْ عَلَيْنَا · لَا تُطِعْهُ", texte: "Le ḥāʾ ne se fond pas dans le hāʾ (50:40), le ghayn ne se fond ni dans le qāf (3:8) ni dans le ʿayn (2:250), le ʿayn ne se fond pas dans le hāʾ (96:19) : on dit chaque lettre." },
          { titre: "Devant une sakta", ar: "مَالِيَهْ هَلَكَ", texte: "Dans مَالِيَهْ ۜ هَلَكَ, le premier hāʾ (hāʾ de pause) se prononce sākin, et la pause brève le sépare du hāʾ suivant : il ne s'y fond pas (la fusion des deux hāʾ est l'autre façon permise, sans sakta)." },
        ],
      },
      { sorte: "exemples", regle: "idgham-mithlayn", nombre: 3 },
      { sorte: "exemples", regle: "idgham-mutajanisayn", nombre: 4 },
      { sorte: "exemples", regle: "idgham-mutaqaribayn", nombre: 3 },
    ],
    regles: ["idgham-mithlayn", "idgham-mutajanisayn", "idgham-mutaqaribayn"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Dans بَسَطتَ, la fusion du ṭāʾ dans le tāʾ est…", ar: "بَسَطتَ", options: ["incomplète : le ṭāʾ garde son poids", "complète", "absente", "avec ghunna"], bonne: 0, explication: "Le ṭāʾ entre dans le tāʾ mais garde sa lourdeur (iṭbāq) : idghām incomplet." },
      { q: "Dans قُلْ نَعَمْ (37:18), que fait le lām ?", ar: "قُلْ نَعَمْ", options: ["Il reste net : pas de fusion dans le nūn", "Il se fond dans le nūn, avec ghunna", "Il se fond dans le nūn, sans ghunna", "Il s'allonge"], bonne: 0, explication: "Seuls ل devant ر et ق devant ك se fondent obligatoirement ; le lām devant le nūn reste net." },
      { q: "Le ghayn de لَا تُزِغْ قُلُوبَنَا (3:8) se fond-il dans le qāf ?", ar: "لَا تُزِغْ قُلُوبَنَا", options: ["Non : les deux lettres se disent nettement", "Oui, avec ghunna", "Oui, sans ghunna", "Seulement à l'arrêt"], bonne: 0, explication: "Deux lettres de la gorge voisines ne se fondent pas." },
    ],
  },

  /* ---------- 13. La qalqala ---------- */
  {
    id: "qalqala",
    titre: "La qalqala, le rebond",
    ar: "الْقَلْقَلَةُ",
    signe: "دْ",
    couleur: "azur",
    idee: "Les cinq lettres قُطْبُ جَدٍ rebondissent quand elles n'ont pas de voyelle : un peu au milieu du mot, plus fort à l'arrêt.",
    blocs: [
      { sorte: "lettres", titre: "Les cinq lettres", lettres: "ق ط ب ج د", texte: "قُطْبُ جَدٍ : ces lettres bloquent le son et le souffle ; sans voyelle, elles ont besoin d'un petit rebond pour s'entendre. Le rebond n'est pas une voyelle : on ne dit pas « aḥada » pour أَحَدْ.", regle: "qalqala-sughra" },
      {
        sorte: "cartes",
        cartes: [
          { titre: "Petite (ṣughrā)", ar: "يَقْطَعُونَ · أَبْصَٰرُ", texte: "La lettre sākina au milieu du mot ou du verset : un léger rebond.", regle: "qalqala-sughra" },
          { titre: "Grande (kubrā)", ar: "ٱلْفَلَقِ · أَحَدٌ", texte: "On s'arrête sur la lettre, à la fin d'un mot (le plus souvent en fin de verset) : le rebond est plus net.", regle: "qalqala-kubra" },
          { titre: "La plus grande", ar: "وَتَبَّ · ٱلْحَقُّ", texte: "On s'arrête sur une lettre de qalqala doublée : rebond le plus fort." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Le poids des lettres au rebond",
        cartes: [
          { titre: "Lourdes : ق et ط", texte: "Elles gardent leur poids : le rebond sonne plein, bouche arrondie." },
          { titre: "Légères : ب ج د", texte: "Le rebond sonne fin, sans épaissir la lettre." },
          { titre: "Pas de voyelle", texte: "Le rebond ne devient jamais un « a », un « i » ou un « ou » : la lettre reste sākina." },
        ],
      },
      { sorte: "exemples", regle: "qalqala-sughra", nombre: 5 },
      { sorte: "exemples", regle: "qalqala-kubra", nombre: 5 },
    ],
    regles: ["qalqala-sughra", "qalqala-kubra"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Le rebond des lettres ق et ط est…", options: ["plein, car ces lettres sont lourdes", "plus léger que celui de ب", "remplacé par une voyelle", "supprimé à l'arrêt"], bonne: 0, explication: "Le qāf et le ṭāʾ restent lourds même en rebondissant ; ب ج د restent légères." },
      { q: "Quelles sont les lettres de la qalqala ?", options: ["ق ط ب ج د", "خ ص ض غ", "ي ر م ل و ن", "ء ه ع ح"], bonne: 0, explication: "قُطْبُ جَدٍ : qāf, ṭāʾ, bāʾ, jīm, dāl." },
      { q: "À l'arrêt sur أَحَدٌ, que fait-on ?", ar: "أَحَدٌ", options: ["On dit « aḥad » avec un rebond net sur le dāl", "On dit « aḥadun »", "On dit « aḥada »", "On ne prononce pas le dāl"], bonne: 0, explication: "À l'arrêt, le dāl devient sākin et rebondit fort : qalqala kubrā." },
    ],
  },

  /* ---------- 14. Les allongements de base ---------- */
  {
    id: "madd-bases",
    titre: "Les allongements : 2 temps",
    ar: "الْمَدُّ الطَّبِيعِيُّ",
    signe: "ا",
    couleur: "corail",
    idee: "Une voyelle longue sans hamza ni soukoun après elle dure 2 temps. Plusieurs cas proches ont la même durée.",
    blocs: [
      { sorte: "lettres", titre: "Les trois lettres de prolongation", lettres: "ا و ي", texte: "L'alif après une fatha (قَالَ), le wāw sākin après une damma (يَقُولُ), le yāʾ sākin après une kasra (قِيلَ) — réunis dans نُوحِيهَا. Le petit alif de ٱلرَّحْمَٰنِ, le petit wāw de إِنَّهُۥ et le petit yāʾ de بِهِۦ sont aussi des voyelles longues.", regle: "madd-tabii" },
      { sorte: "temps", texte: "Le madd naturel (ṭabīʿī) : 2 temps, ni plus ni moins. C'est la base de tous les autres." },
      { sorte: "exemples", regle: "madd-tabii", nombre: 4 },
      {
        sorte: "cartes",
        titre: "Les autres allongements de 2 temps",
        cartes: [
          { titre: "Le madd badal", ar: "ءَامَنُوا۟ · إِيمَٰنًا · أُوتُوا۟", texte: "La hamza vient avant la voyelle longue : 2 temps pour Ḥafṣ.", regle: "madd-badal" },
          { titre: "Le madd ʿiwaḍ", ar: "عَلِيمًا ← ʿalīmā", texte: "On s'arrête sur un tanwīn fatha : il devient un « ā » de 2 temps (sauf sur le tāʾ marbūṭa, qui devient « h »).", regle: "madd-iwad" },
          { titre: "La ṣila mineure", ar: "إِنَّهُۥ كَانَ · بِهِۦ مِنَ", texte: "Le pronom « hu / hi », entre deux lettres voyellées, s'allonge en « hū / hī » : 2 temps. À l'arrêt, la ṣila tombe (« innah »).", regle: "madd-sila-sughra" },
          { titre: "Le madd tamkīn", ar: "حُيِّيتُم", texte: "Un yāʾ doublé avec kasra suivi d'un yāʾ sākin : on marque bien les deux yāʾ, 2 temps." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Des mots écrits sans alif",
        cartes: [
          { titre: "Une voyelle longue notée par un petit signe, ou pas écrite", ar: "هَٰذَا · ذَٰلِكَ · كَذَٰلِكَ · إِلَٰهٌ · ٱلسَّمَٰوَٰتِ · دَاوُۥدُ · ٱللَّهُ", texte: "Dans ces mots, la voyelle longue est notée par un petit alif (un petit wāw pour le second « ū » de دَاوُۥدُ), ou n'est pas écrite du tout (ٱللَّهُ). On la dit pourtant 2 temps : « hādhā », « dhālika », « ilāh », « as-samāwāt », « Allāh »." },
        ],
      },
      { sorte: "exemples", regle: "madd-badal", nombre: 3 },
      { sorte: "exemples", regle: "madd-sila-sughra", nombre: 3 },
      { sorte: "texte", titre: "La voyelle longue qui s'écourte", texte: "Une voyelle longue en fin de mot, devant un alif de liaison, ne se prolonge pas : deux soukouns se rencontreraient. فِى ٱلْأَرْضِ se dit « fi l-arḍi », قَالُوا۟ ٱتَّخَذَ « qālu ttakhadha ». On ne la reprend que si l'on s'arrête sur le mot." },
      { sorte: "exemples", regle: "voyelle-ecourtee", nombre: 3 },
    ],
    regles: ["madd-tabii", "madd-badal", "madd-iwad", "madd-sila-sughra", "voyelle-ecourtee"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Quelles sont les trois lettres de prolongation ?", options: ["ا و ي", "ء ه ع", "ن م ل", "ق ط ب"], bonne: 0, explication: "L'alif, le wāw et le yāʾ, réunis dans نُوحِيهَا." },
      { q: "Comment se dit فِى ٱلْأَرْضِ ?", ar: "فِى ٱلْأَرْضِ", options: ["fi l-arḍi", "fī al-arḍi", "fīl-arḍi en allongeant le « ī »", "fi arḍi"], bonne: 0, explication: "Le « ī » de فِى s'écourte devant l'alif de liaison, qui se tait : « fi l-arḍi »." },
      { q: "Combien de temps dure le « ā » de ذَٰلِكَ, écrit avec un petit alif ?", ar: "ذَٰلِكَ", options: ["2 temps", "1 temps", "4 ou 5 temps", "6 temps"], bonne: 0, explication: "Le petit alif note une voyelle longue naturelle : « dhālika », 2 temps." },
    ],
  },

  /* ---------- 15. Les allongements dus à la hamza ---------- */
  {
    id: "madd-hamza",
    titre: "Les allongements de la hamza : 4 ou 5 temps",
    ar: "الْمَدُّ الْمُتَّصِلُ وَالْمُنْفَصِلُ",
    signe: "ءَ",
    couleur: "corail",
    idee: "Une voyelle longue suivie d'une hamza s'allonge à 4 ou 5 temps, que la hamza soit dans le même mot ou au début du suivant.",
    blocs: [
      { sorte: "texte", texte: "Dans le muṣḥaf, la madda posée sur la lettre de prolongation (جَآءَ, قَالُوٓا۟) annonce un allongement de plus de 2 temps." },
      { sorte: "lettres", titre: "Le muttaṣil (obligatoire)", lettres: "جَآءَ · ٱلسَّمَآءِ · سُوٓءَ", texte: "La voyelle longue et la hamza sont dans le même mot : 4 ou 5 temps, toujours. Si l'on s'arrête sur la hamza (يَشَآءُ à la fin d'un verset), on peut aller jusqu'à 6.", regle: "madd-muttasil" },
      { sorte: "exemples", regle: "madd-muttasil", nombre: 4 },
      { sorte: "lettres", titre: "Le munfaṣil (permis)", lettres: "بِمَآ أُنزِلَ · قُوٓا۟ أَنفُسَكُمْ · فِىٓ أَنفُسِكُمْ", texte: "La voyelle longue finit un mot, la hamza commence le suivant : 4 ou 5 temps. يَٰٓأَيُّهَا, هَٰٓؤُلَآءِ, هَٰٓأَنتُمْ comptent comme munfaṣil : le « yā » de l'appel et le « hā » d'attention sont des mots à part. Par la Shāṭibiyya, le munfaṣil ne se fait jamais à 2 temps.", regle: "madd-munfasil" },
      { sorte: "exemples", regle: "madd-munfasil", nombre: 4 },
      { sorte: "lettres", titre: "La ṣila majeure", lettres: "بِهِۦٓ أَحَدًا · مَالَهُۥٓ أَخْلَدَهُۥ", texte: "La ṣila du pronom (« hū / hī ») suivie d'une hamza : 4 ou 5 temps, comme le munfaṣil.", regle: "madd-sila-kubra" },
      { sorte: "exemples", regle: "madd-sila-kubra", nombre: 3 },
    ],
    regles: ["madd-muttasil", "madd-munfasil", "madd-sila-kubra"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Dans جَآءَ, l'allongement est…", ar: "جَآءَ", options: ["muttaṣil : 4 ou 5 temps", "munfaṣil : 4 ou 5 temps", "naturel : 2 temps", "lāzim : 6 temps"], bonne: 0, explication: "La hamza est dans le même mot que la voyelle longue : muttaṣil, obligatoire." },
      { q: "Pourquoi يَٰٓأَيُّهَا est-il un munfaṣil, alors qu'il s'écrit d'un seul tenant ?", ar: "يَٰٓأَيُّهَا", options: ["« yā » (ô) est un mot à part", "La hamza est sākina", "C'est une lettre isolée", "Il n'y a pas de hamza"], bonne: 0, explication: "La particule d'appel « yā » est un mot ; la hamza de أَيُّهَا commence le mot suivant." },
    ],
  },

  /* ---------- 16. Les allongements dus au soukoun ---------- */
  {
    id: "madd-sukun",
    titre: "Les allongements du soukoun : 6 temps, ou 2, 4 ou 6",
    ar: "الْمَدُّ اللَّازِمُ وَالْعَارِضُ",
    signe: "آ",
    couleur: "corail",
    idee: "Un soukoun permanent après la voyelle longue impose 6 temps ; un soukoun qui ne vient que de l'arrêt laisse le choix entre 2, 4 et 6.",
    blocs: [
      { sorte: "lettres", titre: "Le madd lāzim : 6 temps, toujours", lettres: "ٱلضَّآلِّينَ · ٱلْحَآقَّةُ · دَآبَّةٍ", texte: "La voyelle longue est suivie d'une lettre doublée (muthaqqal) ou d'un soukoun d'origine (mukhaffaf : ءَآلْـَٰٔنَ, Yūnus 51 et 91) dans le même mot : 6 temps.", regle: "madd-lazim-muthaqqal" },
      { sorte: "exemples", regle: "madd-lazim-muthaqqal", nombre: 4 },
      { sorte: "texte", titre: "Le madd al-farq", texte: "ءَآلذَّكَرَيْنِ (al-Anʿām 143 et 144), ءَآللَّهُ (Yūnus 59, an-Naml 59), ءَآلْـَٰٔنَ : la hamza de question devant l'article ; la hamza de l'article devient un alif long de 6 temps, qui distingue la question de l'affirmation (c'est un madd lāzim : avec chadda dans ءَآلذَّكَرَيْنِ et ءَآللَّهُ, avec soukoun dans ءَآلْـَٰٔنَ). La Shāṭibiyya permet aussi d'adoucir cette seconde hamza, entre hamza et alif (tas-hīl), sans l'allonger." },
      { sorte: "lettres", titre: "Le madd ʿāriḍ : 2, 4 ou 6 temps", lettres: "ٱلْعَٰلَمِينَ · نَسْتَعِينُ · ٱلرَّحِيمِ", texte: "On s'arrête sur la lettre qui suit la voyelle longue : elle devient sākina, et l'on choisit 2, 4 ou 6 temps. En enchaînant, ce n'est qu'un madd naturel de 2 temps.", regle: "madd-arid" },
      { sorte: "exemples", regle: "madd-arid", nombre: 4 },
      {
        sorte: "cartes",
        titre: "Le madd ʿāriḍ selon l'allure (un conseil, pas une obligation)",
        cartes: [
          { titre: "Ḥadr : 2 temps", texte: "En récitation rapide, on choisit volontiers la durée courte. Les trois durées restent permises à toute allure." },
          { titre: "Tadwīr : 4 temps", texte: "À l'allure moyenne, la durée moyenne s'accorde bien." },
          { titre: "Taḥqīq : 6 temps", texte: "En récitation lente, pour l'étude, on choisit volontiers la durée longue. Quelle que soit la durée choisie, on la garde à chaque arrêt." },
        ],
      },
      { sorte: "texte", titre: "ٱلْـَٰٔنَ sans question : un simple badal", texte: "Dans ءَآلْـَٰٔنَ (Yūnus, 51 et 91), l'alif long après la hamza de question est un madd lāzim de 6 temps : il porte aussi le nom de madd al-farq, car il distingue la question de l'affirmation. Mais dans ٱلْـَٰٔنَ de Yūsuf, 51 (ٱلْـَٰٔنَ حَصْحَصَ ٱلْحَقُّ), il n'y a pas de question : la hamza précède simplement l'alif, c'est un madd badal de 2 temps." },
      { sorte: "lettres", titre: "Le madd līn : 2, 4 ou 6 temps", lettres: "قُرَيْشٍ · خَوْفٍ · ٱلْبَيْتِ", texte: "Un wāw ou un yāʾ sākin après une fatha, juste avant la lettre où l'on s'arrête : 2, 4 ou 6 temps. En enchaînant, il ne s'allonge pas.", regle: "madd-lin" },
      { sorte: "exemples", regle: "madd-lin", nombre: 4 },
    ],
    regles: ["madd-lazim-muthaqqal", "madd-lazim-mukhaffaf", "madd-arid", "madd-lin"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Combien de temps dure le madd de ٱلضَّآلِّينَ ?", ar: "ٱلضَّآلِّينَ", options: ["6 temps", "2 temps", "4 ou 5 temps", "2, 4 ou 6 temps"], bonne: 0, explication: "Le lām doublé qui suit impose le madd lāzim : 6 temps." },
      { q: "En enchaînant ٱلرَّحِيمِ avec le verset suivant, combien de temps pour le « ī » ?", ar: "ٱلرَّحِيمِ", options: ["2 temps", "6 temps", "4 temps", "Il disparaît"], bonne: 0, explication: "Sans arrêt, il n'y a pas de soukoun après le « ī » : c'est un madd naturel de 2 temps." },
      { q: "Quelle durée du madd ʿāriḍ s'accorde le mieux au taḥqīq, la récitation lente ?", options: ["6 temps", "1 temps", "Aucune", "8 temps"], bonne: 0, explication: "On conseille 2 temps au ḥadr, 4 au tadwīr, 6 au taḥqīq ; les trois durées restent permises, et l'on garde celle qu'on a choisie à chaque arrêt." },
      { q: "Quelle durée pour le « ā » de ٱلْـَٰٔنَ dans Yūsuf, 51 ?", ar: "ٱلْـَٰٔنَ حَصْحَصَ", options: ["2 temps : un madd badal, sans question", "6 temps : un madd lāzim", "4 ou 5 temps", "Aucune"], bonne: 0, explication: "Sans hamza de question, ٱلْـَٰٔنَ n'a qu'une hamza avant la voyelle longue : badal, 2 temps." },
    ],
  },

  /* ---------- 17. L'ordre des allongements ---------- */
  {
    id: "madd-ordre",
    titre: "Quand deux allongements se rencontrent",
    ar: "أَقْوَى الْمُدُودِ",
    signe: "٦",
    couleur: "corail",
    idee: "Le plus fort l'emporte : lāzim, puis muttaṣil, puis ʿāriḍ, puis munfaṣil, puis badal. Et la durée choisie reste la même d'un bout à l'autre de la récitation.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Du plus fort au plus faible",
        cartes: [
          { titre: "1. Lāzim", temps: "6", texte: "Toujours 6 temps." },
          { titre: "2. Muttaṣil", temps: "4 ou 5", texte: "Jusqu'à 6 à l'arrêt sur la hamza." },
          { titre: "3. ʿĀriḍ li-s-sukūn", temps: "2, 4 ou 6", texte: "Seulement à l'arrêt." },
          { titre: "4. Munfaṣil", temps: "4 ou 5", texte: "Par la voie de la Shāṭibiyya : jamais 2 temps." },
          { titre: "5. Badal", temps: "2", texte: "La hamza avant la voyelle longue." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Deux familles",
        texte: "Selon le classement le plus courant, les allongements se rangent en deux familles.",
        cartes: [
          { titre: "L'allongement originel (aṣlī)", ar: "الْمَدُّ الْأَصْلِيُّ", texte: "La voyelle longue se suffit : ni hamza ni soukoun ne la prolonge. 2 temps : le naturel, le badal, le ʿiwaḍ, la ṣila mineure, le tamkīn." },
          { titre: "L'allongement dérivé (farʿī)", ar: "الْمَدُّ الْفَرْعِيُّ", texte: "Une cause, hamza ou soukoun, vient s'ajouter après la voyelle longue : le muttaṣil, le munfaṣil, la ṣila majeure (hamza) ; le lāzim, le ʿāriḍ, le līn (soukoun) ; le madd al-farq." },
        ],
      },
      { sorte: "texte", titre: "Le plus fort l'emporte", texte: "Si une même voyelle longue réunit deux causes, on lui donne la durée de la plus forte. يَشَآءُ à l'arrêt : muttaṣil et ʿāriḍ, on peut aller jusqu'à 6. مَـَٔابٍ à l'arrêt : badal et ʿāriḍ, c'est le ʿāriḍ qui décide (2, 4 ou 6)." },
      { sorte: "texte", titre: "La régularité (at-taswiya)", texte: "La durée choisie se garde partout : si le munfaṣil a 4 temps au premier verset, il a 4 temps jusqu'à la fin. Le muttaṣil n'est jamais plus court que le munfaṣil. Le ʿāriḍ aussi garde la même durée à chaque arrêt." },
    ],
    regles: ["madd-tabii", "madd-badal", "madd-muttasil", "madd-munfasil", "madd-lazim-muthaqqal", "madd-arid", "madd-lin", "madd-iwad", "madd-sila-kubra"],
    sortes: ["temps"],
    questions: [
      { q: "Quel allongement est le plus fort ?", options: ["Le lāzim", "Le munfaṣil", "Le badal", "Le ʿāriḍ"], bonne: 0, explication: "L'ordre : lāzim, muttaṣil, ʿāriḍ, munfaṣil, badal." },
      { q: "Tu as lu le munfaṣil à 4 temps. Pour le muttaṣil, tu peux choisir…", options: ["4 ou 5 temps, jamais moins de 4", "2 temps", "3 temps", "6 temps seulement"], bonne: 0, explication: "Le muttaṣil, plus fort, n'est jamais plus court que le munfaṣil." },
      { q: "À l'arrêt sur مَـَٔابٍ, quelle règle décide ?", ar: "مَـَٔابٍ", options: ["Le ʿāriḍ : 2, 4 ou 6 temps", "Le badal : 2 temps", "Le lāzim : 6 temps", "Le munfaṣil"], bonne: 0, explication: "Badal et ʿāriḍ se rencontrent : le ʿāriḍ, plus fort, l'emporte." },
      { q: "Le madd badal fait partie…", options: ["De la famille originelle (aṣlī) : 2 temps", "Du muttaṣil", "Du lāzim", "Du ʿāriḍ"], bonne: 0, explication: "La hamza vient avant la voyelle longue : rien ne la prolonge, elle reste de 2 temps." },
      { q: "Le madd muttaṣil fait partie…", options: ["De la famille dérivée (farʿī), à cause de la hamza", "De la famille originelle", "Du madd naturel", "Du madd badal"], bonne: 0, explication: "Une hamza suit la voyelle longue : cette cause supplémentaire l'allonge à 4 ou 5 temps." },
    ],
  },

  /* ---------- 17 bis. Le pronom hāʾ ---------- */
  {
    id: "pronom-ha",
    titre: "Le hāʾ du pronom : quand l'allonger",
    ar: "هَاءُ الضَّمِيرِ",
    signe: "هُۥ",
    couleur: "ambre",
    idee: "Le hāʾ de « lui » s'allonge de 2 temps entre deux lettres voyellées ; il reste bref après une lettre sākina, avant un sākin, ou s'il est lui-même sākin.",
    blocs: [
      { sorte: "texte", texte: "Le pronom de la 3ᵉ personne du masculin singulier (« lui, son ») est un hāʾ à damma ou à kasra. S'il est entre deux lettres voyellées, on l'allonge de 2 temps (ṣila ṣughrā) : damma, « hū » ; kasra, « hī ». Le muṣḥaf l'indique par un petit wāw ou yāʾ." },
      {
        sorte: "cartes",
        titre: "Avec ṣila",
        cartes: [
          { titre: "La lettre avant et la lettre après ont une voyelle", ar: "مَالُهُۥ · لَّهُۥ", texte: "« mālu-hū wa-mā », « la-hū kufuwan » : le hāʾ est entre deux lettres voyellées, 2 temps.", regle: "madd-sila-sughra" },
          { titre: "Devant une hamza : ṣila majeure", ar: "بِهِۦٓ أَحَدًا", texte: "4 ou 5 temps, comme le munfaṣil.", regle: "madd-sila-kubra" },
        ],
      },
      {
        sorte: "cartes",
        titre: "Sans ṣila : les cas où le hāʾ reste bref",
        cartes: [
          { titre: "Après une lettre sākina", ar: "عَنْهُ", texte: "« ʿanhu » : le nūn est sākin, donc pas de ṣila. Il en va de même après une lettre de madd ou de līn : فِيهِ, عَلَيْهِ." },
          { titre: "Devant une lettre sākina ou un alif de liaison", ar: "لَهُ ٱلْمُلْكُ", texte: "« lahu l-mulku » : le hāʾ reste bref, car l'alif de liaison tombe et deux sākin se rencontreraient." },
          { titre: "Quand le hāʾ lui-même est sākin", ar: "أَرْجِهْ · فَأَلْقِهْ", texte: "« arjih » et « fa-alqih » : Ḥafṣ lit un sukūn sur le hāʾ, donc rien à allonger." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Deux exceptions de Ḥafṣ",
        cartes: [
          { titre: "Ṣila malgré le yāʾ", ar: "فِيهِۦ مُهَانًا", texte: "Al-Furqān, 69 : après le yāʾ de « fī », on attendrait un hāʾ bref ; Ḥafṣ le lit avec ṣila, « fīhī muhānā »." },
          { titre: "Pas de ṣila malgré les deux voyelles", ar: "يَرْضَهُ لَكُمْ", texte: "Az-Zumar, 7 : le hāʾ de يَرْضَهُ est entre deux lettres voyellées, mais Ḥafṣ ne le prolonge pas : « yarḍahu lakum »." },
        ],
      },
      { sorte: "exemples", regle: "madd-sila-sughra", nombre: 4 },
    ],
    regles: ["madd-sila-sughra", "madd-sila-kubra", "voyelle-ecourtee"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Y a-t-il une ṣila sur أَرْجِهْ ?", ar: "أَرْجِهْ", options: ["Non : le hāʾ est sākin", "Oui, 2 temps", "Oui, 4 temps", "Seulement à l'arrêt"], bonne: 0, explication: "Ḥafṣ lit le hāʾ avec un sukūn : il n'y a donc rien à allonger." },
      { q: "Pourquoi le hāʾ de عَنْهُ n'a-t-il pas de ṣila ?", ar: "عَنْهُ", options: ["Il suit une lettre sākina", "Il précède une hamza", "Il a une kasra", "C'est un verbe"], bonne: 0, explication: "La ṣila exige une lettre voyellée avant le hāʾ ; ici le nūn est sākin." },
      { q: "Le hāʾ de مَالُهُۥ وَمَا (111:2) s'allonge-t-il ?", ar: "مَالُهُۥ", options: ["Oui, de 2 temps : « mālu-hū »", "Non", "De 6 temps", "Seulement à l'arrêt"], bonne: 0, explication: "Entre deux lettres voyellées (lām et wāw) : ṣila ṣughrā, 2 temps." },
      { q: "Le hāʾ de يَرْضَهُ لَكُمْ (39:7)…", ar: "يَرْضَهُ لَكُمْ", options: ["reste bref, par exception de Ḥafṣ", "s'allonge de 2 temps", "s'allonge de 4 temps", "devient un yāʾ"], bonne: 0, explication: "Entre deux lettres voyellées, on attendrait une ṣila ; Ḥafṣ la supprime ici." },
    ],
  },

  /* ---------- 18. Les lettres isolées ---------- */
  {
    id: "muqattaat",
    titre: "Les lettres isolées",
    ar: "الْحُرُوفُ الْمُقَطَّعَةُ",
    signe: "الٓمٓ",
    couleur: "pourpre",
    idee: "Vingt-neuf sourates commencent par des lettres qu'on lit par leur nom : 6 temps pour نَقَصَ عَسَلُكُمْ, 2 temps pour حَيْ طَهُرَ, rien pour l'alif.",
    blocs: [
      { sorte: "lettres", titre: "6 temps : le madd lāzim ḥarfī", lettres: "ن ق ص ع س ل ك م", texte: "نَقَصَ عَسَلُكُمْ : leur nom a trois lettres avec une voyelle longue au milieu (« mīm », « qāf », « ṣād ») : 6 temps. Le ʿayn, dont le milieu est un yāʾ de līn (« ʿayn »), se lit à 4 ou 6 temps, 6 de préférence (« وَالطُّولُ فُضِّلَا », dit la Shāṭibiyya) ; on garde la même durée dans كٓهيعٓصٓ et dans حمٓ عٓسٓقٓ.", regle: "madd-lazim-harfi" },
      { sorte: "lettres", titre: "2 temps : le madd ṭabīʿī ḥarfī", lettres: "ح ي ط ه ر", texte: "حَيْ طَهُرَ : leur nom a deux lettres (« ḥā », « yā », « ṭā », « hā », « rā ») : 2 temps.", regle: "madd-harfi-tabii" },
      { sorte: "texte", titre: "L'alif", texte: "Son nom, « alif », n'a pas de voyelle longue au milieu : pas d'allongement. الٓمٓ se lit « alif-lāaaam-mīiiim »." },
      {
        sorte: "cartes",
        titre: "Les règles entre les lettres",
        cartes: [
          { titre: "Idghām", ar: "الٓمٓ · طسٓمٓ", texte: "Le mīm de « lām » entre dans « mīm » (« lām-mīm ») ; le nūn de « sīn » aussi (« ṭā-sīm-mīm »)." },
          { titre: "Ikhfāʾ", ar: "عٓسٓقٓ · كٓهيعٓصٓ", texte: "Le nūn de « sīn » se cache devant le qāf, celui de « ʿayn » devant le ṣād." },
          { titre: "Iẓhār", ar: "يسٓ وَٱلْقُرْءَانِ · نٓ وَٱلْقَلَمِ", texte: "Ḥafṣ prononce clairement le nūn devant le wāw." },
          { titre: "Āl ʿImrān, 1-2 : trois façons", ar: "الٓمٓ ٱللَّهُ", texte: "Le mīm sākin de الٓمٓ rencontre l'alif de liaison d'« Allāh » : on lui donne une fatha, non une kasra, pour que le lām d'Allāh reste lourd. En enchaînant, le madd du mīm dure 2 ou 6 temps ; si l'on s'arrête sur الٓمٓ, 6 temps, puis on reprend par « Allāhu »." },
          { titre: "Mukhaffaf ou muthaqqal", ar: "نٓ · قٓ · يسٓ · الٓمٓ · طسٓمٓ", texte: "Le madd lāzim ḥarfī est mukhaffaf (allégé) quand la dernière lettre du nom n'est pas fondue : نٓ « nūn » (68:1), قٓ « qāf » (50:1), يسٓ « sīn » (36:1). Il est muthaqqal (alourdi) quand elle se fond dans la lettre suivante : الٓمٓ « lām-mīm » (2:1), طسٓمٓ « sīn-mīm » (26:1). La durée est la même, 6 temps.", regle: "madd-lazim-harfi" },
        ],
      },
      { sorte: "texte", titre: "Les quatorze combinaisons", texte: "الٓمٓ (2:1), الٓمٓصٓ (7:1), الٓر (10:1), الٓمٓر (13:1), كٓهيعٓصٓ (19:1), طه (20:1), طسٓمٓ (26:1), طسٓ (27:1), يسٓ (36:1), صٓ (38:1), حمٓ (40:1), عٓسٓقٓ (42:2), قٓ (50:1), نٓ (68:1). Elles forment quatorze lettres différentes en tout : ا ل م ص ر ك ه ي ع ط س ح ق ن." },
      { sorte: "exemples", regle: "madd-lazim-harfi", nombre: 6 },
      { sorte: "exemples", regle: "madd-harfi-tabii", nombre: 4 },
    ],
    regles: ["madd-lazim-harfi", "madd-harfi-tabii", "madd-lin-lazim"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Le madd ḥarfī de نٓ (68:1) est…", ar: "نٓ", options: ["mukhaffaf : la dernière lettre n'est pas fondue", "muthaqqal : la dernière lettre est fondue", "naturel : 2 temps", "de 4 temps"], bonne: 0, explication: "Le nūn de « nūn » reste prononcé : mukhaffaf, 6 temps. Dans الٓمٓ, le mīm de « lām » se fond dans « mīm » : muthaqqal, 6 temps aussi." },
      { q: "Quelle voyelle prend le mīm de الٓمٓ quand on enchaîne avec ٱللَّهُ (3:1-2) ?", ar: "الٓمٓ ٱللَّهُ", options: ["Une fatha, pour garder le lām d'Allāh lourd", "Une kasra", "Une damma", "Aucune : le mīm reste sākin"], bonne: 0, explication: "Une kasra aurait rendu le lām d'Allāh léger ; la fatha le garde lourd." },
      { q: "Combien de temps pour le « mīm » de الٓمٓ ?", ar: "الٓمٓ", options: ["6 temps", "2 temps", "4 temps", "Aucun"], bonne: 0, explication: "« Mīm » : trois lettres, une voyelle longue au milieu : madd lāzim ḥarfī, 6 temps." },
      { q: "Combien de temps pour le « hā » de طه ?", ar: "طه", options: ["2 temps", "6 temps", "4 ou 5 temps", "Aucun"], bonne: 0, explication: "« Hā » n'a que deux lettres : 2 temps (حَيْ طَهُرَ)." },
      { q: "Combien de sourates commencent par des lettres isolées ?", options: ["29", "14", "7", "114"], bonne: 0, explication: "Vingt-neuf sourates, avec quatorze lettres différentes." },
      { q: "Dans quelle sourate les lettres isolées sont-elles au verset 2, après حمٓ au verset 1 ?", ar: "عٓسٓقٓ", options: ["Ash-Shūrā (42)", "Maryam (19)", "Yā-Sīn (36)", "Al-Qalam (68)"], bonne: 0, explication: "Ash-Shūrā commence par حمٓ (verset 1) puis عٓسٓقٓ (verset 2)." },
      { q: "Le ʿayn des lettres isolées se lit…", ar: "كٓهيعٓصٓ", options: ["à 4 ou 6 temps, 6 de préférence, avec la même durée partout", "toujours 2 temps", "toujours 6 temps, sans autre choix", "sans allongement"], bonne: 0, explication: "Le milieu de « ʿayn » est un yāʾ de līn : 4 ou 6 temps sont permis, et la Shāṭibiyya préfère 6 (« وَالطُّولُ فُضِّلَا ») ; on garde la durée choisie." },
    ],
  },

  /* ---------- 19. L'alif de liaison et la hamza ---------- */
  {
    id: "wasl",
    titre: "L'alif de liaison et la hamza",
    ar: "هَمْزَةُ الْوَصْلِ وَالْقَطْعِ",
    signe: "ٱ",
    couleur: "ambre",
    idee: "La hamza (أ إ ء) se prononce toujours ; l'alif de liaison (ٱ) ne se prononce qu'au début de la récitation, avec la bonne voyelle.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "La hamza (hamzat al-qaṭʿ)", ar: "أَنْعَمْتَ · إِيَّاكَ · سَأَلَ", texte: "Elle se prononce toujours, au début, au milieu ou à la fin, d'un coup de gorge net." },
          { titre: "L'alif de liaison (hamzat al-waṣl)", ar: "ٱلْحَمْدُ · ٱهْدِنَا · ٱبْنَ", texte: "Elle ne se prononce qu'au début de la récitation ; au milieu, on enchaîne avec la voyelle d'avant et elle se tait (رَبِّ ٱلْعَٰلَمِينَ « rabbi l-ʿālamīn »)." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Commencer par un alif de liaison",
        cartes: [
          { titre: "Avec l'article : « a »", ar: "ٱلْحَمْدُ ← al-ḥamdu", texte: "Toujours une fatha.", regle: "wasl-debut" },
          { titre: "Un verbe dont la 3ᵉ lettre a une damma d'origine : « u »", ar: "ٱنظُرْ · ٱدْعُ · ٱخْرُجْ", texte: "« unẓur », « udʿu », « ukhruj ». Mais ٱمْشُوا۟, ٱبْنُوا۟, ٱقْضُوٓا۟, ٱئْتُوا۟ se disent avec « i » : leur damma n'est pas d'origine." },
          { titre: "Les autres verbes : « i »", ar: "ٱهْدِنَا · ٱذْهَبْ · ٱسْتَغْفِرُوا۟", texte: "« ihdinā », « idhhab », « istaghfirū »." },
          { titre: "Les noms : « i »", ar: "ٱبْنٌ · ٱمْرَأَةٌ · ٱسْمٌ · ٱثْنَانِ", texte: "Et ٱبْنَتٌ, ٱمْرُؤٌ, ٱثْنَتَانِ." },
        ],
      },
      { sorte: "exemples", regle: "wasl-debut", nombre: 5 },
      { sorte: "exemples", regle: "wasl-muet", nombre: 4 },
      {
        sorte: "cartes",
        titre: "La hamza d'interrogation devant un alif de liaison",
        cartes: [
          { titre: "Devant un verbe : la hamza seule, fatha, sans madd", ar: "أَتَّخَذْتُمْ · أَطَّلَعَ · أَفْتَرَىٰ · أَصْطَفَى · أَتَّخَذْنَٰهُمْ · أَسْتَكْبَرْتَ · أَسْتَغْفَرْتَ", texte: "Sept verbes : 2:80, 19:78, 34:8, 37:153, 38:63, 38:75, 63:6. L'alif de liaison tombe, la hamza d'interrogation reste avec sa fatha, brève et nette, sans l'allonger : « aṭṭalaʿa », « aṣṭafā », « astaghfarta »." },
          { titre: "Devant l'article : on allonge", ar: "ءَآلذَّكَرَيْنِ · ءَآللَّهُ · ءَآلْـَٰٔنَ", texte: "Avec l'article, l'alif de liaison est remplacé par un alif long : madd lāzim de 6 temps (ءَآلذَّكَرَيْنِ, ءَآللَّهُ, ءَآلْـَٰٔنَ). Ne pas confondre avec les sept verbes : là, rien ne s'allonge." },
        ],
      },
      { sorte: "texte", titre: "Deux hamzas de suite", texte: "Ḥafṣ prononce les deux : ءَأَنذَرْتَهُمْ « aʾandhartahum ». Une seule exception : ءَا۬عْجَمِىٌّ (Fuṣṣilat, 44), où la seconde s'adoucit entre hamza et alif (tas-hīl)." },
    ],
    regles: ["wasl-debut", "wasl-muet", "voyelle-ecourtee", "tanwin-liaison"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Comment commencer par ٱنظُرْ ?", ar: "ٱنظُرْ", options: ["unẓur", "inẓur", "anẓur", "nẓur"], bonne: 0, explication: "La troisième lettre (ẓ) porte une damma d'origine : on commence par « u »." },
      { q: "Comment commencer par ٱمْشُوا۟ ?", ar: "ٱمْشُوا۟", options: ["imshū", "umshū", "amshū", "mshū"], bonne: 0, explication: "La damma du shīn n'est pas d'origine (le verbe est مَشَى يَمْشِي) : on commence par « i »." },
      { q: "Comment dit-on أَطَّلَعَ ٱلْغَيْبَ (19:78) ?", ar: "أَطَّلَعَ ٱلْغَيْبَ", options: ["La hamza brève, sans madd : « aṭṭalaʿa l-ghayb »", "Avec un madd de 6 temps : « āṭṭalaʿa »", "Sans hamza : « ṭṭalaʿa »", "Avec une kasra : « iṭṭalaʿa »"], bonne: 0, explication: "Devant un verbe, la hamza d'interrogation prend une fatha et on ne l'allonge pas ; l'allongement est réservé à l'article (ءَآلذَّكَرَيْنِ)." },
      { q: "Pourquoi allonge-t-on ءَآللَّهُ (10:59) et pas أَصْطَفَى (37:153) ?", options: ["Le premier a l'article, le second est un verbe", "Le second a une hamza muette", "Le premier est un nom propre", "On allonge les deux"], bonne: 0, explication: "Devant l'article, l'alif de liaison devient un alif long ; devant un verbe, il tombe simplement." },
      { q: "Comment commencer par ٱبْنَ ?", ar: "ٱبْنَ", options: ["ibna", "abna", "ubna", "bna"], bonne: 0, explication: "Les noms à alif de liaison (ٱبْن, ٱمْرَأَة, ٱسْم…) commencent par « i »." },
    ],
  },

  /* ---------- 20. S'arrêter et reprendre ---------- */
  {
    id: "waqf",
    titre: "S'arrêter et reprendre",
    ar: "الْوَقْفُ وَالِابْتِدَاءُ",
    signe: "مـ",
    couleur: "azur",
    idee: "On s'arrête là où le sens le permet, de la bonne façon, et l'on reprend à un endroit qui a un sens.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Comment s'arrêter",
        cartes: [
          { titre: "La dernière lettre devient sākina", ar: "ٱلرَّحِيمِ ← ar-raḥīm", texte: "La voyelle et le tanwīn tombent ; s'il y a une voyelle longue juste avant, c'est un madd ʿāriḍ (2, 4 ou 6 temps).", regle: "madd-arid" },
          { titre: "Le tanwīn fatha devient « ā »", ar: "عَلِيمًا ← ʿalīmā", texte: "Madd ʿiwaḍ de 2 temps.", regle: "madd-iwad" },
          { titre: "Le tāʾ marbūṭa devient « h »", ar: "ٱلْجَنَّةَ ← al-jannah", texte: "Toujours, quelle que soit sa voyelle." },
          { titre: "La ṣila tombe", ar: "إِنَّهُۥ ← innah", texte: "Le petit wāw ou yāʾ du pronom ne se dit pas à l'arrêt." },
          { titre: "La qalqala devient forte", ar: "ٱلْفَلَقِ ← al-falaq", texte: "Qalqala kubrā sur la dernière lettre.", regle: "qalqala-kubra" },
          { titre: "L'alif qui ne se dit qu'à l'arrêt", ar: "أَنَا۠", texte: "Le petit zéro rectangulaire : « ana » en enchaînant, « anā » à l'arrêt." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les signes d'arrêt du muṣḥaf de Médine",
        cartes: [
          { titre: "مـ", texte: "Arrêt nécessaire : enchaîner changerait le sens." },
          { titre: "لا", texte: "Ne pas s'arrêter ici (sauf à la fin d'un verset)." },
          { titre: "ج", texte: "Arrêt permis, au choix." },
          { titre: "صلى", texte: "Arrêt permis, enchaîner est préférable." },
          { titre: "قلى", texte: "Arrêt permis, s'arrêter est préférable." },
          { titre: "∴ ∴", texte: "Arrêt sur l'un des deux endroits marqués, pas sur les deux." },
        ],
      },
      { sorte: "texte", titre: "Le bon et le mauvais arrêt", texte: "L'arrêt complet (tāmm) tombe là où le sens est fini ; l'arrêt suffisant (kāfī) là où la phrase est complète mais le sens se poursuit ; l'arrêt bon (ḥasan) laisse une phrase compréhensible ; l'arrêt laid (qabīḥ) coupe le sens ou le fausse — par exemple s'arrêter sur لَا تَقْرَبُوا۟ ٱلصَّلَوٰةَ. On ne s'y arrête que par nécessité (souffle, éternuement), puis on reprend un peu avant. Le texte de ces leçons ne porte pas les signes d'arrêt : ils figurent dans ton muṣḥaf." },
      {
        sorte: "cartes",
        titre: "Quatre arrêts, quatre exemples",
        cartes: [
          { titre: "Tāmm : le sens est fini", ar: "وَأُو۟لَٰٓئِكَ هُمُ ٱلْمُفْلِحُونَ ⏸ إِنَّ ٱلَّذِينَ كَفَرُوا۟", texte: "Fin d'al-Baqara 5 : la phrase est complète, et la suite (verset 6) ouvre un autre sujet. On peut s'arrêter, puis reprendre directement." },
          { titre: "Kāfī : la phrase est complète, le sens continue", ar: "لَا يُؤْمِنُونَ ⏸ خَتَمَ ٱللَّهُ عَلَىٰ قُلُوبِهِمْ", texte: "Fin d'al-Baqara 6 : la phrase est complète, mais la suite en est liée par le sens, non par la grammaire. On reprend directement." },
          { titre: "Ḥasan : compris, mais lié par la grammaire", ar: "ٱلْحَمْدُ لِلَّهِ ⏸ رَبِّ ٱلْعَٰلَمِينَ", texte: "Au milieu d'al-Fātiḥa 2, l'arrêt laisse un sens, mais « rabb al-ʿālamīn » dépend grammaticalement de ce qui précède : on peut s'arrêter, mais on ne reprend pas à رَبِّ ; on revient en arrière. À la fin du verset, on peut reprendre au verset suivant." },
          { titre: "Qabīḥ : le sens est faussé", ar: "لَا تَقْرَبُوا۟ ٱلصَّلَوٰةَ", texte: "Al-Nisāʾ 43 : s'arrêter ici donne l'inverse du sens voulu (la suite : « alors que vous êtes ivres »). On n'y est contraint que par nécessité." },
        ],
      },
      {
        sorte: "cartes",
        titre: "L'arrêt en trois temps : le sens, le lien, la reprise",
        cartes: [
          { titre: "Le sens d'abord", ar: "ٱلْحَمْدُ لِلَّهِ", texte: "Avant de s'arrêter, on regarde si la phrase est comprise. S'arrêter sur « louange à Allāh » laisse un sens, mais la phrase continue : c'est permis, non idéal." },
          { titre: "La fin du verset", ar: "ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", texte: "La tradition est de s'arrêter à chaque fin de verset, comme le faisait le Prophète ﷺ d'après Umm Salama (Abū Dāwūd, at-Tirmidhī). On peut aussi lier : l'arrêt à la fin du verset est le meilleur, jamais une faute." },
          { titre: "Le lien avant le mot suivant", texte: "Si l'on enchaîne, on lie avec les voyelles du mot, tanwīn et ṣila compris. Si l'on s'arrête, on ne garde que la forme d'arrêt." },
          { titre: "La reprise", ar: "لَا تَقْرَبُوا۟ ٱلصَّلَوٰةَ", texte: "On reprend là où le sens commence, jamais au milieu d'une expression. Si l'on a dû s'arrêter à un endroit déplacé (le souffle manque), on reprend quelques mots avant : après un arrêt sur « لَا تَقْرَبُوا۟ », on reprend au début de la phrase, pas à « ٱلصَّلَوٰةَ »." },
        ],
      },
      { sorte: "exemples", regle: "madd-iwad", nombre: 3 },
      { sorte: "exemples", regle: "qalqala-kubra", nombre: 3 },
    ],
    regles: ["madd-arid", "madd-iwad", "qalqala-kubra", "madd-lin"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "À l'arrêt, comment se dit ٱلْجَنَّةَ ?", ar: "ٱلْجَنَّةَ", options: ["al-jannah", "al-jannata", "al-jannatā", "al-janna"], bonne: 0, explication: "À l'arrêt, le tāʾ marbūṭa devient un « h » sākin." },
      { q: "Que signifie le signe لا au-dessus d'un mot ?", options: ["Ne pas s'arrêter ici", "Arrêt obligatoire", "Arrêt au choix", "Pause brève"], bonne: 0, explication: "« Lā » : ne pas s'arrêter ici, sauf à la fin d'un verset." },
      { q: "Que signifie le signe مـ ?", options: ["Arrêt nécessaire", "Ne pas s'arrêter", "Enchaîner est préférable", "Allongement de 6 temps"], bonne: 0, explication: "Le mīm marque l'arrêt nécessaire : enchaîner pourrait fausser le sens." },
      { q: "À l'arrêt sur عَلِيمًا, on dit…", ar: "عَلِيمًا", options: ["ʿalīmā", "ʿalīman", "ʿalīm", "ʿalīmah"], bonne: 0, explication: "Le tanwīn fatha devient un « ā » de 2 temps : madd ʿiwaḍ." },
      { q: "Après un arrêt ḥasan au milieu d'un verset, comme ٱلْحَمْدُ لِلَّهِ, où reprend-on ?", ar: "ٱلْحَمْدُ لِلَّهِ ⏸ رَبِّ ٱلْعَٰلَمِينَ", options: ["Un peu avant, à ٱلْحَمْدُ", "Directement à رَبِّ", "Au verset suivant, toujours", "On ne reprend jamais"], bonne: 0, explication: "Le lien grammatical impose de reprendre en arrière, sauf à la fin d'un verset." },
      { q: "S'arrêter après لَا يُؤْمِنُونَ (2:6) est un arrêt…", ar: "لَا يُؤْمِنُونَ", options: ["Suffisant (kāfī) : on reprend directement", "Laid (qabīḥ)", "Interdit", "Obligatoire"], bonne: 0, explication: "La phrase est complète ; la suite n'en dépend que par le sens." },
    ],
  },

  /* ---------- 21. Les pauses brèves ---------- */
  {
    id: "sakta",
    titre: "Les pauses brèves de Ḥafṣ",
    ar: "السَّكَتَاتُ",
    signe: "ـۜ",
    couleur: "azur",
    idee: "Quatre fois, Ḥafṣ s'arrête un instant sans reprendre son souffle (2 temps), pour que le sens reste clair.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Les quatre sakta",
        cartes: [
          { titre: "Al-Kahf, 1-2", ar: "عِوَجَا ۜ قَيِّمًا", texte: "« ʿiwajā – qayyiman » : on s'arrête sur le ʿiwaḍ (« ā »), sans souffle, pour qu'on ne croie pas que « qayyiman » qualifie « ʿiwajan »." },
          { titre: "Yā-Sīn, 52", ar: "مِن مَّرْقَدِنَا ۜ هَٰذَا", texte: "« mim-marqadinā – hādhā » : la parole des ressuscités s'arrête, la réponse commence." },
          { titre: "Al-Qiyāma, 27", ar: "وَقِيلَ مَنْ ۜ رَاقٍ", texte: "« man – rāq » : sans la sakta, le nūn se fondrait dans le rāʾ (« marrāq »)." },
          { titre: "Al-Muṭaffifīn, 14", ar: "كَلَّا ۖ بَلْ ۜ رَانَ", texte: "« bal – rāna » : sans la sakta, le lām se fondrait dans le rāʾ (« barrāna »)." },
        ],
      },
      { sorte: "texte", titre: "Deux sakta au choix", texte: "Al-Ḥāqqa, 28-29 : مَالِيَهْ ۜ هَلَكَ, sakta ou fusion des deux hāʾ. Et entre al-Anfāl et at-Tawba, la sakta est l'une des trois façons permises." },
      { sorte: "texte", titre: "Sakta, waqf, waṣl", texte: "La sakta n'est ni un arrêt, ni une liaison : on coupe le son, sans reprendre son souffle, environ 2 temps. Elle est transmise à ces endroits seulement, que le muṣḥaf marque d'un petit sīn ou d'un signe de pause : ne la fais jamais ailleurs." },
      { sorte: "texte", titre: "Respirer ou non ?", texte: "Pour عِوَجَا ۜ قَيِّمًا (18:1) et مِن مَّرْقَدِنَا ۜ هَٰذَا (36:52), on peut aussi s'arrêter franchement et reprendre son souffle, à la place de la sakta. Pour مَنْ ۜ رَاقٍ (75:27) et بَلْ ۜ رَانَ (83:14), on ne s'arrête pas pour respirer : on fait la sakta, sans respirer, pour empêcher la fusion." },
      { sorte: "exemples", regle: "sakta", nombre: 3 },
    ],
    regles: ["sakta"],
    sortes: ["lis"],
    questions: [
      { q: "Combien dure une sakta ?", options: ["2 temps, sans reprendre son souffle", "Le temps de respirer", "6 temps", "Elle ne s'entend pas"], bonne: 0, explication: "Une pause brève de 2 temps, sans respiration." },
      { q: "Dans quelle sourate trouve-t-on « مَنْ ۜ رَاقٍ » ?", options: ["Al-Qiyāma", "Al-Kahf", "Yā-Sīn", "Al-Muṭaffifīn"], bonne: 0, explication: "Al-Qiyāma, verset 27." },
      { q: "Sans la sakta, que deviendrait بَلْ رَانَ ?", ar: "بَلْ ۜ رَانَ", options: ["« barrāna » : le lām se fondrait dans le rāʾ", "« bal rāna », rien ne change", "« balrāna » avec un lām lourd", "« ba-rāna »"], bonne: 0, explication: "Le lām de بَلْ se fond normalement dans le rāʾ ; la sakta l'empêche." },
      { q: "La sakta est-elle un arrêt avec reprise du souffle ?", options: ["Non : on coupe le son sans respirer", "Oui, comme un waqf", "Oui, mais courte", "Elle remplace le madd"], bonne: 0, explication: "La sakta est une coupure de 2 temps environ, sans reprendre son souffle ; reprendre son souffle serait un waqf." },
      { q: "Combien de sakta obligatoires compte Ḥafṣ (par la Shāṭibiyya) ?", options: ["4", "2", "7", "1"], bonne: 0, explication: "Al-Kahf 1, Yā-Sīn 52, al-Qiyāma 27, al-Muṭaffifīn 14." },
      { q: "Peut-on s'arrêter et respirer sur مَنْ de مَنْ ۜ رَاقٍ (75:27) ?", ar: "مَنْ ۜ رَاقٍ", options: ["Non : on fait la sakta, sans respirer", "Oui, c'est obligatoire", "Oui, mais seulement à voix basse", "On allonge 6 temps"], bonne: 0, explication: "Pour 75:27 et 83:14, la pause brève empêche la fusion ; pour 18:1 et 36:52, on peut aussi s'arrêter et respirer." },
    ],
  },

  /* ---------- 22. Les mots particuliers ---------- */
  {
    id: "particuliers",
    titre: "Les mots particuliers de Ḥafṣ",
    ar: "الْكَلِمَاتُ الْخَاصَّةُ",
    signe: "۞",
    couleur: "pourpre",
    idee: "Quelques mots se lisent autrement que la règle générale : il faut les connaître un par un.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "L'imāla", ar: "مَجْر۪ىٰهَا", texte: "Hūd, 41 : « majrēhā », le « ā » penche vers le « ī ». Seule imāla chez Ḥafṣ." },
          { titre: "L'ishmām", ar: "تَأْمَ۫نَّا", texte: "Yūsuf, 11 : deux nūn fondus en un nūn doublé ; pendant ce nūn, on arrondit les lèvres comme pour une damma, sans la faire entendre (l'ishmām, la façon la plus répandue). La Shāṭibiyya permet aussi le rawm : on fait entendre une partie de la damma, et les deux nūn ne fusionnent pas." },
          { titre: "Le tas-hīl", ar: "ءَا۬عْجَمِىٌّ", texte: "Fuṣṣilat, 44 : la seconde hamza s'adoucit, entre hamza et alif." },
          { titre: "Le ṣād lu sīn", ar: "يَبْصُۜطُ · بَصْۜطَةً", texte: "Al-Baqara 245 et al-Aʿrāf 69 : on lit un sīn (petit sīn au-dessus). Dans ٱلْمُصَۣيْطِرُونَ (aṭ-Ṭūr, 37), le ṣād est préféré, le sīn permis ; dans بِمُصَيْطِرٍ (al-Ghāshiya, 22), seulement le ṣād." },
          { titre: "ضَعْف", ar: "ضَعْفٍ", texte: "Ar-Rūm, 54 (trois fois) : « ḍaʿf » avec fatha, ou « ḍuʿf » avec damma ; les deux lectures sont transmises de Ḥafṣ, et le muṣḥaf de Médine écrit la fatha." },
          { titre: "Le nūn caché", ar: "نُۨجِى ٱلْمُؤْمِنِينَ", texte: "Al-Anbiyāʾ, 88 : « nunjī », le second nūn s'écrit petit et se cache devant le jīm." },
          { titre: "L'alif qui ne se dit qu'à l'arrêt", ar: "أَنَا۠ · لَّٰكِنَّا۠ · ٱلظُّنُونَا۠ · ٱلرَّسُولَا۠ · ٱلسَّبِيلَا۠ · قَوَارِيرَا۠ · سَلَٰسِلَا۟", texte: "Sept mots (les sept alif). Les cinq premiers et قَوَارِيرَا (76:15) portent le petit zéro rectangulaire : en enchaînant, l'alif ne se dit pas ; à l'arrêt, il s'entend (« anā », « lākinnā », « ẓ-ẓunūnā », « r-rasūlā », « s-sabīlā », « qawārīrā »). Le septième, سَلَٰسِلَا (76:4), s'écrit avec un zéro rond : en enchaînant, on ne dit pas l'alif ; à l'arrêt, on le dit ou on s'arrête sur un lām sākin (« salāsilā » ou « salāsil »). Cas à part : قَوَارِيرَا۟ (76:16) : l'alif n'est jamais prononcé, même à l'arrêt." },
          { titre: "Les lettres jamais prononcées", ar: "أُو۟لَٰٓئِكَ · مِا۟ئَةَ · قَالُوا۟", texte: "Petit zéro rond : la lettre s'écrit, mais ne se dit jamais.", regle: "lettre-muette" },
          { titre: "Deux ṣila particulières", ar: "فِيهِۦ مُهَانًا · يَرْضَهُ لَكُمْ", texte: "Al-Furqān, 69 : ṣila malgré le yāʾ d'avant. Az-Zumar, 7 : pas de ṣila malgré les deux voyelles." },
        ],
      },
      { sorte: "texte", titre: "Des sons « entre deux »", texte: "Quatre cas de Ḥafṣ sont des sons intermédiaires, entre deux points d'articulation : l'imāla (entre « ā » et « ī », مَجْر۪ىٰهَا, Hūd 41), le tas-hīl (entre hamza et alif, ءَا۬عْجَمِىٌّ, Fuṣṣilat 44), l'ishmām (lèvres arrondies pendant le nūn, تَأْمَ۫نَّا, Yūsuf 11) et le lām lourd d'Allah (وَمَا ٱللَّهُ بِغَٰفِلٍ, al-Baqara 85). Dans le muṣḥaf de Médine, un petit signe les annonce : ۪ pour l'imāla, ۫ pour l'ishmām, ۬ pour le tas-hīl." },
      { sorte: "exemples", regle: "lettre-muette", nombre: 4 },
    ],
    regles: ["lettre-muette"],
    sortes: ["lis"],
    questions: [
      { q: "Où se trouve la seule imāla de Ḥafṣ ?", options: ["مَجْر۪ىٰهَا (Hūd, 41)", "ٱلضَّآلِّينَ (al-Fātiḥa)", "ٱلصَّلَوٰةَ", "مَالِكِ"], bonne: 0, explication: "Hūd, 41 : « bismi llāhi majrēhā wa mursāhā »." },
      { q: "À l'arrêt sur ٱلرَّسُولَا۠ (33:66), on dit…", ar: "ٱلرَّسُولَا۠", options: ["ar-rasūlā", "ar-rasūl", "ar-rasūla", "ar-rasūlan"], bonne: 0, explication: "L'alif au zéro rectangulaire se dit à l'arrêt ; en liaison on dit « ar-rasūla »." },
      { q: "L'alif de قَوَارِيرَا۟ (76:16) se prononce…", ar: "قَوَارِيرَا۟", options: ["jamais, même à l'arrêt", "à l'arrêt seulement", "toujours", "en liaison seulement"], bonne: 0, explication: "Le zéro rond marque une lettre qu'on ne dit jamais ; seul le premier قَوَارِيرَا (76:15) prend l'alif à l'arrêt." },
      { q: "Comment lire يَبْصُۜطُ (al-Baqara, 245) ?", ar: "يَبْصُۜطُ", options: ["Avec un sīn : yabsuṭu", "Avec un ṣād : yabṣuṭu", "Au choix", "Avec un shīn"], bonne: 0, explication: "Le petit sīn au-dessus du ṣād indique qu'on lit un sīn." },
      { q: "Comment se dit أَنَا۠ au milieu d'une phrase ?", ar: "أَنَا۠", options: ["ana, sans allonger", "anā, en allongeant", "an", "anan"], bonne: 0, explication: "L'alif au petit zéro rectangulaire ne se dit qu'à l'arrêt." },
      { q: "Que fait-on pendant la fusion des deux nūn de تَأْمَ۫نَّا ?", ar: "تَأْمَ۫نَّا", options: ["On arrondit les lèvres (ishmām)", "On allonge 6 temps", "On fait une qalqala", "On s'arrête"], bonne: 0, explication: "L'ishmām : arrondir les lèvres comme pour une damma, sans la prononcer." },
      { q: "Dans نُۨجِى, combien de nūn se lisent ?", ar: "نُۨجِى", options: ["Deux : « nunjī »", "Un seul : « nujī »", "Aucun", "Trois"], bonne: 0, explication: "Le second nūn, écrit petit, se cache devant le jīm : « nunjī »." },
      { q: "Que marque le petit signe sous le rāʾ de مَجْر۪ىٰهَا ?", ar: "مَجْر۪ىٰهَا", options: ["L'imāla", "Le tas-hīl", "L'ishmām", "La sakta"], bonne: 0, explication: "Ce signe annonce l'imāla : le « ā » penche vers le « ī », « majrēhā »." },
    ],
  },

  /* ---------- 23. Réciter ---------- */
  {
    id: "reciter",
    titre: "Réciter un verset entier",
    ar: "التِّلَاوَةُ",
    signe: "۝",
    couleur: "emeraude",
    idee: "Toutes les règles ensemble, sur les versets du Juz ʿAmma et d'al-Fātiḥa : lis à voix haute, puis vérifie chaque règle.",
    blocs: [
      { sorte: "texte", texte: "Lis le verset lentement, en pensant à chaque règle : les nūn et mīm sākin, les ghunna, les allongements et leurs temps, les rāʾ, l'arrêt à la fin. Puis touche « Vérifier » : chaque règle s'affiche, avec la prononciation du verset entier." },
      { sorte: "verset", titre: "Al-Fātiḥa, 7", ref: "1:7", texte: "Toutes les règles du dernier verset de la Fātiḥa." },
      { sorte: "verset", titre: "Al-Ikhlāṣ, 4", ref: "112:4", texte: "Idghām sans ghunna, ṣila, iẓhār du tanwīn, qalqala kubrā." },
      { sorte: "verset", titre: "Al-Falaq, 1", ref: "113:1", texte: "Rāʾ lourd de بِرَبِّ, lām lunaire, qalqala kubrā à l'arrêt sur le qāf." },
      { sorte: "verset", titre: "An-Nās, 4", ref: "114:4", texte: "Ikhfāʾ du nūn de مِن devant le shīn, rāʾ léger, ghunna de ٱلْخَنَّاسِ et madd ʿāriḍ à l'arrêt." },
      { sorte: "verset", titre: "An-Nās, 6", ref: "114:6", texte: "Ghunna du nūn doublé de ٱلْجِنَّةِ, lām solaire de وَٱلنَّاسِ, madd ʿāriḍ à l'arrêt." },
      { sorte: "verset", titre: "Al-Falaq, 5", ref: "113:5", texte: "Iẓhār, qalqala, madd, et l'arrêt sur un dāl." },
      { sorte: "verset", titre: "Al-Masad, 1", ref: "111:1", texte: "Qalqala, lettre doublée à l'arrêt, madd naturel." },
    ],
    regles: [],
    sortes: ["lis"],
    questions: [],
  },
];

export const leconTajwid = (id: string) => LECONS_TAJWID.find((l) => l.id === id);
/** La série de progrès d'une leçon (meilleur score, sur tous les appareils). */
export const serieTajwid = (id: string) => `tj:${id}`;
