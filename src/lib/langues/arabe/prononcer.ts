/*
 * Bien prononcer chaque lettre : ce qu'on ajoute à sa fiche (alphabet.ts) pour un francophone.
 *   - le son seul : la lettre sans voyelle après une hamza (أَقْ), la façon des maîtres du tajwīd
 *     d'entendre d'où sort une lettre ;
 *   - la lettre avec chaque voyelle (قَ قِ قُ), et comment la voyelle sonne après elle (pleine
 *     après une lettre lourde, claire après une légère) ;
 *   - les erreurs que font les francophones, et une astuce pour trouver le son.
 * Sans dépendance : sert à l'interface et aux tests.
 */
import type { IdLettre } from "./alphabet";

/** Le poids d'une lettre : légère (voyelles claires), lourde (voyelles pleines), ou selon le cas. */
export type Poids = "legere" | "lourde" | "variable";

export type BienPrononcer = {
  /** La lettre sans voyelle, après une hamza (أَقْ) ; absent pour l'alif et la hamza. */
  sonSeul?: string;
  /** Ce qu'on entend dans le son seul. */
  sonSeulDit?: string;
  poids: Poids;
  /** Ce que deviennent la lettre et sa voyelle : avec fatha, kasra, damma (absent pour l'alif). */
  voyelles?: { a: string; i: string; u: string };
  /** Les erreurs fréquentes chez un francophone. */
  erreurs: string[];
  /** Une astuce pour trouver le son. */
  astuce: string;
};

export const POIDS: Record<Poids, { nom: string; sens: string }> = {
  legere: { nom: "Lettre légère", sens: "La langue reste basse : la voyelle qui suit sonne claire, un « a » franc comme dans « patte »." },
  lourde: { nom: "Lettre lourde", sens: "L'arrière de la langue se lève : la voyelle qui suit sonne pleine et sombre, comme le « a » de « pâte », sans jamais devenir « o »." },
  variable: { nom: "Lourde ou légère selon le cas", sens: "Son poids dépend de la voyelle ou du mot : voir ci-dessous." },
};

export const BIEN_PRONONCER: Record<IdLettre, BienPrononcer> = {
  alif: {
    poids: "variable",
    erreurs: [
      "Le prononcer comme une hamza au milieu d'un mot : بَاب se dit « bāb », sans coup de gorge avant le « ā ».",
      "Le raccourcir : بَابٌ (porte) n'est pas بَبٌ ; le « ā » dure deux temps.",
      "Le tirer vers « è » : en Ḥafṣ, un seul mot du Coran a ce son, مَجْرٰىهَا (Hūd, 11:41).",
    ],
    astuce: "L'alif n'est qu'un « a » qu'on tient : compte deux temps, le temps de plier deux doigts. Il prend le poids de la lettre d'avant : clair dans بَا, plein dans قَا ou طَا.",
  },
  ba: {
    sonSeul: "أَبْ",
    sonSeulDit: "« ab », et le bāʾ rebondit légèrement (qalqala).",
    poids: "legere",
    voyelles: { a: "« ba », clair.", i: "« bi ».", u: "« bou », lèvres arrondies." },
    erreurs: [
      "Le dire « p » : le « p » n'existe pas en arabe ; la gorge doit vibrer, même en fin de mot (حُبٌّ « ḥubb »).",
      "Avaler le bāʾ sans voyelle : أَبْ, حَبْلٌ, il rebondit d'un petit écho (qalqala).",
    ],
    astuce: "Lèvres fermées, puis ouvertes d'un coup, gorge qui vibre : pose la main sur ta gorge, tu dois sentir la vibration (sinon c'est un « p »).",
  },
  ta: {
    sonSeul: "أَتْ",
    sonSeulDit: "« at », avec un léger souffle à la fin.",
    poids: "legere",
    voyelles: { a: "« ta », clair.", i: "« ti », sans « ts ».", u: "« tou »." },
    erreurs: [
      "Le confondre avec le ṭāʾ lourd (ط) : تِينٌ (figue) n'est pas طِينٌ (argile).",
      "Le transformer en « ts » ou « tch » devant « i » : تِ se dit « ti ».",
    ],
    astuce: "Le « t » français, la pointe de la langue juste derrière les dents du haut ; un petit souffle l'accompagne (c'est une lettre soufflée).",
  },
  tha: {
    sonSeul: "أَثْ",
    sonSeulDit: "« ath », comme la fin de l'anglais « bath ».",
    poids: "legere",
    voyelles: { a: "« tha », comme l'anglais « thank ».", i: "« thi », comme « think ».", u: "« thou »." },
    erreurs: [
      "Le dire « s » : ثَلَاثَةٌ (trois) se dit « thalātha », pas « salāsa ».",
      "Le dire « t », comme dans certains dialectes.",
      "Le confondre avec ذ, qui vibre, ou avec ظ, qui est lourd.",
    ],
    astuce: "Le bout de la langue dépasse à peine entre les dents, et l'on souffle sans faire vibrer la gorge : le « th » de l'anglais « think ».",
  },
  jim: {
    sonSeul: "أَجْ",
    sonSeulDit: "« adj », d'un coup, avec un léger rebond (qalqala).",
    poids: "legere",
    voyelles: { a: "« dja ».", i: "« dji ».", u: "« djou »." },
    erreurs: [
      "Le dire comme le « j » de « jour », qui traîne : le jīm se ferme et s'ouvre d'un coup, « dj ».",
      "Le dire « g », comme en Égypte : جَمَلٌ (chameau) se dit « jamal », pas « gamal ».",
      "Oublier son rebond avec soukoun : أَجْ, يَجْعَلُ.",
    ],
    astuce: "Colle le milieu de la langue au palais, puis décolle-le d'un coup : « dj » comme dans « Djibouti », sans traîner.",
  },
  hha: {
    sonSeul: "أَحْ",
    sonSeulDit: "« aḥ », un souffle serré au milieu de la gorge.",
    poids: "legere",
    voyelles: { a: "« ḥa » : le souffle serré, puis un « a » clair.", i: "« ḥi ».", u: "« ḥou »." },
    erreurs: [
      "Le dire comme un « h » léger (ه) : حَرٌّ (chaleur) n'est pas هِرٌّ (chat).",
      "Le racler comme le khāʾ : حَالٌ (état) n'est pas خَالٌ (oncle maternel).",
      "L'oublier : حَمْدٌ se dit « ḥamd », avec ce souffle au début.",
    ],
    astuce: "Serre le milieu de la gorge et souffle fort, sans racler et sans voix, comme pour embuer très fort une vitre, ou après une bouchée trop pimentée.",
  },
  kha: {
    sonSeul: "أَخْ",
    sonSeulDit: "« akh », un raclement sourd.",
    poids: "lourde",
    voyelles: { a: "« kha » plein, la voyelle sombre.", i: "« khi », le raclement reste épais.", u: "« khou »." },
    erreurs: [
      "Le dire « k » : خَيْرٌ (bien) se dit « khayr ».",
      "Le faire léger : c'est une lettre lourde, خَ sonne plein.",
      "Le faire vibrer : vibré, ce serait le ghayn (غ).",
    ],
    astuce: "Le raclement de la « jota » espagnole ou de l'allemand « Bach », sans faire vibrer la gorge.",
  },
  dal: {
    sonSeul: "أَدْ",
    sonSeulDit: "« ad », avec un petit rebond (qalqala).",
    poids: "legere",
    voyelles: { a: "« da ».", i: "« di ».", u: "« dou »." },
    erreurs: [
      "Le durcir en « t » en fin de mot : قَدْ « qad », أَحَدٌ « aḥad », il reste voisé et rebondit.",
      "Le confondre avec le ḍād lourd (ض) : دَرَبَ (s'entraîner) n'est pas ضَرَبَ (frapper).",
    ],
    astuce: "Le « d » français, la pointe de la langue derrière les dents du haut ; sans voyelle, il rebondit d'un petit écho.",
  },
  dhal: {
    sonSeul: "أَذْ",
    sonSeulDit: "« adh », comme l'anglais « this » sans la voyelle.",
    poids: "legere",
    voyelles: { a: "« dha », comme l'anglais « that ».", i: "« dhi », comme « this ».", u: "« dhou »." },
    erreurs: [
      "Le dire « z » : ذَهَبَ (il est allé) se dit « dhahaba », pas « zahaba ».",
      "Le dire « d ».",
      "Le confondre avec le ẓāʾ lourd (ظ) : ذَلَّ (être humble) n'est pas ظَلَّ (demeurer).",
    ],
    astuce: "Comme pour le thāʾ, le bout de la langue entre les dents, mais la gorge vibre : le « th » de l'anglais « this ».",
  },
  ra: {
    sonSeul: "أَرْ",
    sonSeulDit: "« ar » : après une fatha, le rāʾ sans voyelle est plein (après une kasra, إِرْ, il serait clair).",
    poids: "variable",
    voyelles: {
      a: "« ra », plein : le « a » s'assombrit (رَبٌّ).",
      i: "« ri », clair : la kasra l'allège (رِزْقٌ).",
      u: "« rou », plein, lèvres arrondies (رُسُلٌ).",
    },
    erreurs: [
      "Le « r » français de la gorge : il ressemble au ghayn (غ). Le rāʾ se fait du bout de la langue, devant.",
      "Le rouler longtemps (« rrr ») : un seul battement, même avec une chadda (الرَّحْمٰنُ). Les maîtres du tajwīd demandent de cacher sa répétition.",
      "L'avaler en fin de mot : قَمَرٌ « qamar », le « r » doit s'entendre.",
    ],
    astuce: "Le « r » de l'espagnol « pero » ou de l'italien « caro » : un seul petit coup du bout de la langue derrière les dents du haut. Pour le trouver, touche la gencive du haut d'un coup très bref du bout de la langue, comme un « d » léger et rapide entre deux voyelles.",
  },
  zay: {
    sonSeul: "أَزْ",
    sonSeulDit: "« az », un « z » qui siffle.",
    poids: "legere",
    voyelles: { a: "« za ».", i: "« zi ».", u: "« zou »." },
    erreurs: [
      "L'assourdir en « s » : زَيْتٌ (huile) se dit « zayt ».",
      "Le confondre avec ذ ou ظ, qui se font la langue entre les dents.",
    ],
    astuce: "Le « z » de « zèbre », avec un sifflement net et la gorge qui vibre.",
  },
  sin: {
    sonSeul: "أَسْ",
    sonSeulDit: "« as », un sifflement léger.",
    poids: "legere",
    voyelles: { a: "« sa », clair.", i: "« si ».", u: "« sou »." },
    erreurs: [
      "Le dire « z » entre deux voyelles, réflexe du français (« rose ») : مَسَاءٌ (soir) se dit « masāʾ ».",
      "Le confondre avec le ṣād lourd (ص) : سَيْفٌ (épée) n'est pas صَيْفٌ (été).",
    ],
    astuce: "Le « s » de « soleil », toujours sourd, même entre deux voyelles, et toujours clair.",
  },
  shin: {
    sonSeul: "أَشْ",
    sonSeulDit: "« ash », l'air se répand dans la bouche.",
    poids: "legere",
    voyelles: { a: "« cha ».", i: "« chi ».", u: "« chou »." },
    erreurs: [
      "Le dire « s » : شَمْسٌ (soleil) se dit « shams ».",
      "Le confondre avec le sīn devant « i » : شِ « chi », سِ « si ».",
    ],
    astuce: "Le « ch » de « chat » ; l'air se répand dans toute la bouche, autour de la langue (c'est la diffusion, at-tafashshī).",
  },
  sad: {
    sonSeul: "أَصْ",
    sonSeulDit: "« aṣ », un « s » épais qui résonne.",
    poids: "lourde",
    voyelles: { a: "« ṣa » plein, le « a » sombre de « pâte ».", i: "« ṣi » : le « s » reste épais même devant « i ».", u: "« ṣou »." },
    erreurs: [
      "Le dire comme le sīn léger : صَبْرٌ (patience) n'est pas سَبْرٌ (sondage).",
      "Alléger la voyelle : صَ ne sonne jamais « sè ».",
    ],
    astuce: "Dis « s » en creusant la langue en cuillère et en reculant sa racine : la bouche résonne comme un tonneau, la voyelle devient pleine.",
  },
  dad: {
    sonSeul: "أَضْ",
    sonSeulDit: "« aḍ », un son épais qui s'étire le long de la langue.",
    poids: "lourde",
    voyelles: { a: "« ḍa » plein.", i: "« ḍi » : la lettre reste épaisse devant « i ».", u: "« ḍou »." },
    erreurs: [
      "Le dire comme un « d » simple (د) : ضَرَبَ (frapper) n'est pas دَرَبَ (s'entraîner).",
      "Le dire comme le ẓāʾ (ظ), à la façon du Golfe : ضَلَّ (s'égarer) n'est pas ظَلَّ (demeurer), et le Coran les distingue.",
    ],
    astuce: "C'est la lettre propre à l'arabe, « la langue du ḍād ». Appuie un bord de la langue (souvent le gauche) le long des molaires du haut, de l'arrière vers l'avant, langue en cuillère, gorge qui vibre : le son s'étire sur toute cette longueur.",
  },
  tta: {
    sonSeul: "أَطْ",
    sonSeulDit: "« aṭ », un « t » épais qui rebondit fort (qalqala).",
    poids: "lourde",
    voyelles: { a: "« ṭa » plein, le « a » sombre.", i: "« ṭi » : le « t » reste épais devant « i ».", u: "« ṭou »." },
    erreurs: [
      "Le confondre avec le tāʾ léger (ت) : طِينٌ (argile) n'est pas تِينٌ (figue), طَابَ (être bon) n'est pas تَابَ (se repentir).",
      "Laisser un souffle après lui : le ṭāʾ se ferme sans laisser passer d'air.",
    ],
    astuce: "Dis « t » la langue plaquée en cuillère contre le palais, sans souffle. C'est l'une des lettres les plus fortes de l'arabe : sans voyelle, elle rebondit nettement (أَطْ).",
  },
  dha: {
    sonSeul: "أَظْ",
    sonSeulDit: "« aẓ », un « th » de « this » rendu épais.",
    poids: "lourde",
    voyelles: { a: "« ẓa » plein.", i: "« ẓi ».", u: "« ẓou »." },
    erreurs: [
      "Le dire « z », comme dans certains pays : ظَلَامٌ (obscurité) se dit « ẓalām ».",
      "Le confondre avec le ḍād (ض) ou avec le dhāl léger (ذ).",
    ],
    astuce: "Comme le dhāl (la langue entre les dents, la gorge qui vibre), mais la langue en cuillère et la bouche pleine.",
  },
  ayn: {
    sonSeul: "أَعْ",
    sonSeulDit: "« aʿ », la gorge qui se serre et vibre.",
    poids: "legere",
    voyelles: { a: "« ʿa » : la gorge serrée, puis un « a » qui reste clair.", i: "« ʿi ».", u: "« ʿou »." },
    erreurs: [
      "Le remplacer par une hamza, un simple coup de glotte : عَلِمَ (savoir) n'est pas أَلِمَ (souffrir).",
      "L'oublier : عِلْمٌ se dit « ʿilm », pas « ilm ».",
      "Le faire lourd : c'est une lettre légère, la voyelle reste claire.",
    ],
    astuce: "Serre le milieu de la gorge et fais vibrer la voix, comme pour imiter le bêlement d'un mouton, ou comme quand on soulève une charge très lourde.",
  },
  ghayn: {
    sonSeul: "أَغْ",
    sonSeulDit: "« agh », un « r » de gorge qui vibre.",
    poids: "lourde",
    voyelles: { a: "« gha » plein.", i: "« ghi ».", u: "« ghou »." },
    erreurs: [
      "Le dire « g » : غَرْبٌ (ouest) se dit « gharb ».",
      "Le faire léger : c'est une lettre lourde, la voyelle s'assombrit.",
      "Le confondre avec le khāʾ, qui ne vibre pas.",
    ],
    astuce: "C'est le « r » français de « Paris », un peu plus appuyé, comme un gargarisme, la gorge qui vibre.",
  },
  fa: {
    sonSeul: "أَفْ",
    sonSeulDit: "« af », un souffle léger.",
    poids: "legere",
    voyelles: { a: "« fa ».", i: "« fi ».", u: "« fou »." },
    erreurs: [
      "Le dire « v » : le « v » n'existe pas en arabe.",
      "Le confondre avec le thāʾ (ث) en parlant vite.",
    ],
    astuce: "Le « f » français : les dents du haut posées sur l'intérieur de la lèvre du bas.",
  },
  qaf: {
    sonSeul: "أَقْ",
    sonSeulDit: "« aq », un éclat profond au fond de la bouche, qui rebondit (qalqala).",
    poids: "lourde",
    voyelles: {
      a: "« qa » plein, le « a » sombre de « pâte », jamais « qo ».",
      i: "« qi » : le « q » reste au fond, même devant « i ».",
      u: "« qou ».",
    },
    erreurs: [
      "Le dire comme le kāf (ك), au milieu du palais : قَلْبٌ (cœur) n'est pas كَلْبٌ (chien), قَالَ (il a dit) n'est pas كَالَ (il a mesuré).",
      "Le dire comme une hamza (Égypte, Levant : « ʾalb ») ou comme un « g » (Golfe : « galb ») : en arabe littéraire et dans le Coran, jamais.",
      "Le frotter comme le ghayn : le qāf ferme complètement le passage, puis éclate.",
    ],
    astuce: "C'est un « k » grave. Dis « k », puis recule le point de contact, encore et encore, jusqu'à toucher le voile du palais tout au fond, du côté de la luette : le son devient sourd et profond, comme un « croa » de corbeau dit du fond de la gorge. La voyelle qui suit sonne pleine.",
  },
  kaf: {
    sonSeul: "أَكْ",
    sonSeulDit: "« ak », avec un léger souffle.",
    poids: "legere",
    voyelles: { a: "« ka », clair.", i: "« ki ».", u: "« kou »." },
    erreurs: [
      "Le reculer jusqu'au qāf : كَلْبٌ (chien) n'est pas قَلْبٌ (cœur).",
      "Le dire « g ».",
    ],
    astuce: "Le « k » de « kilo », au milieu de la bouche, bien plus en avant que le qāf ; un léger souffle l'accompagne (lettre soufflée).",
  },
  lam: {
    sonSeul: "أَلْ",
    sonSeulDit: "« al », clair.",
    poids: "variable",
    voyelles: { a: "« la », clair (sauf dans le nom d'Allah après « a » ou « u » : plein).", i: "« li ».", u: "« lou »." },
    erreurs: [
      "L'épaissir partout, comme le « l » de l'anglais « ball » : seul le lām du nom d'Allah, après une fatha ou une damma, est plein (قَالَ اللّٰهُ) ; après une kasra, il est clair (بِسْمِ اللّٰهِ).",
      "Le prononcer dans l'article devant une lettre solaire : الشَّمْسُ « ash-shamsu ».",
    ],
    astuce: "Le « l » de « lune » : la pointe de la langue contre la gencive du haut, l'air passe par les côtés.",
  },
  mim: {
    sonSeul: "أَمْ",
    sonSeulDit: "« am », les lèvres fermées, le son par le nez.",
    poids: "legere",
    voyelles: { a: "« ma ».", i: "« mi ».", u: "« mou »." },
    erreurs: [
      "Oublier la ghunna du mīm doublé : ثُمَّ « thumma », la nasale tenue deux temps.",
      "Nasaliser la voyelle à la française (« an », « on ») : la voyelle reste « a ».",
    ],
    astuce: "Lèvres fermées, le son passe par le nez : pince ton nez pendant مّ, le son s'arrête. C'est la ghunna.",
  },
  nun: {
    sonSeul: "أَنْ",
    sonSeulDit: "« an » : la pointe de la langue touche la gencive, le son passe par le nez.",
    poids: "legere",
    voyelles: { a: "« na ».", i: "« ni ».", u: "« nou »." },
    erreurs: [
      "Oublier la ghunna du nūn doublé : إِنَّ « inna », la nasale tenue deux temps.",
      "Changer la voyelle comme le « an » français : la voyelle reste « a ».",
      "Le dire toujours de la même façon avec soukoun : devant certaines lettres, il se cache ou se fond (voir le tajwīd : iẓhār, idghām, iqlāb, ikhfāʾ).",
    ],
    astuce: "Le « n » de « nid », la pointe de la langue contre la gencive ; pince le nez pendant نّ : le son s'arrête, c'est la ghunna.",
  },
  ha: {
    sonSeul: "أَهْ",
    sonSeulDit: "« ah », un souffle léger qui part du fond de la gorge.",
    poids: "legere",
    voyelles: { a: "« ha ».", i: "« hi ».", u: "« hou »." },
    erreurs: [
      "Ne pas le prononcer, comme le « h » muet du français : هُوَ (il) se dit « huwa », pas « ouwa ».",
      "L'oublier en fin de mot : وَجْهٌ (visage), اللّٰهُ, il doit s'entendre.",
      "Le serrer comme le ḥāʾ (ح).",
    ],
    astuce: "Le « h » de l'anglais « house » : un souffle léger et détendu, comme pour embuer doucement une vitre.",
  },
  waw: {
    sonSeul: "أَوْ",
    sonSeulDit: "« aw », comme dans يَوْمٌ (jour).",
    poids: "legere",
    voyelles: { a: "« wa ».", i: "« wi ».", u: "« wou »." },
    erreurs: [
      "Le dire « v » : وَلَدٌ (enfant) se dit « walad ».",
      "Changer la diphtongue en « ô » : يَوْمٌ se dit « yawm », pas « yôm ».",
      "Lire وُو comme un seul « ou » : le premier و est la consonne « w », le second n'a pas de signe et allonge la voyelle : وُو « wū », وَا « wā », وِي « wī ».",
    ],
    astuce: "Le « ou » de « oui », lèvres arrondies en avant. Consonne avec une voyelle (وَ « wa ») ; voyelle longue après une damma (نُور « nūr »).",
  },
  ya: {
    sonSeul: "أَيْ",
    sonSeulDit: "« ay », comme dans بَيْتٌ (maison).",
    poids: "legere",
    voyelles: { a: "« ya ».", i: "« yi ».", u: "« you »." },
    erreurs: [
      "Changer la diphtongue en « é » : بَيْتٌ se dit « bayt », pas « bét ».",
      "Confondre la consonne (يَدٌ « yad ») et la voyelle longue (كَبِيرٌ « kabīr »).",
      "Lire يِي comme un simple « i » : le premier ي est la consonne « y », le second allonge la kasra : يِي « yī », يَا « yā », يُو « yū ».",
    ],
    astuce: "Le « y » de « yoga ». Consonne avec une voyelle (يَ « ya ») ; voyelle longue après une kasra (فِيلٌ « fīl »).",
  },
  hamza: {
    poids: "legere",
    voyelles: { a: "« ʾa » (أَ), un « a » attaqué d'un coup sec.", i: "« ʾi » (إِ).", u: "« ʾou » (أُ)." },
    erreurs: [
      "L'oublier au milieu d'un mot : سَأَلَ (il a demandé) se dit « saʾala », pas « saala ».",
      "La confondre avec le ʿayn (ع), qui serre et vibre.",
      "La laisser tomber en fin de mot : سَمَاءٌ « samāʾ », le petit arrêt doit s'entendre.",
      "Glisser une voyelle quand elle porte un soukoun : مُؤْمِنٌ « muʾ-minun », يَأْكُلُ « yaʾ-kulu » ; on coupe net, sans voyelle entre la hamza et la lettre suivante.",
    ],
    astuce: "C'est le petit arrêt de la gorge entre les deux « a » de « Ah ! Ah ! », ou au milieu de « uh-oh ».",
  },
};
