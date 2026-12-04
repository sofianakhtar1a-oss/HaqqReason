/*
 * Les symboles de la translittération : chaque signe latin qu'emploie l'application pour écrire
 * l'arabe, ce qu'il note, comment le dire, un exemple et le piège à éviter ; toutes les lettres avec
 * leur symbole ; et un décodeur qui explique une translittération signe par signe. Le décodeur
 * comprend aussi les autres notations qu'on rencontre ailleurs : â, š, ḫ, ǧ (livres français et
 * allemands), et les chiffres des messages (3, 7, 2…).
 * Un test vérifie que chaque caractère des translittérations de l'application est expliqué ici.
 */

export type Symbole = {
  /** Le signe tel qu'il s'écrit (« ṭ », « th », « -at »). */
  s: string;
  /** Son nom, dit en français. */
  nom: string;
  /** La lettre ou le signe arabe noté, s'il y en a un. */
  ar?: string;
  /** Comment le dire. */
  son: string;
  /** Un exemple : le mot arabe vocalisé, sa translittération, son sens. */
  ex?: { ar: string; tr: string; fr: string };
  /** L'erreur à éviter. */
  piege?: string;
};

export type FamilleSymboles = { id: string; titre: string; court: string; idee: string; symboles: Symbole[] };

/** Les quatre clés, à retenir avant tout. */
export const CLES_SYMBOLES = [
  { signe: "ā", titre: "Un trait dessus", texte: "la voyelle est longue : on la tient deux temps." },
  { signe: "ṭ", titre: "Un point dessous", texte: "la lettre se dit plus profond ou plus épais que la lettre française." },
  { signe: "sh", titre: "Deux lettres", texte: "un seul son : th, dh, kh, sh, gh." },
  { signe: "ʿ ʾ", titre: "Deux apostrophes", texte: "deux sons de gorge différents : le ʿayn et la hamza." },
] as const;

export const FAMILLES_SYMBOLES: FamilleSymboles[] = [
  {
    id: "breves",
    titre: "Les voyelles brèves",
    court: "Voyelles",
    idee: "Trois voyelles seulement, écrites en arabe par un petit signe sur ou sous la lettre. Chacune se dit brève, d'un seul temps.",
    symboles: [
      { s: "a", nom: "a", ar: "َ", son: "Le « a » de « papa ». À côté des lettres épaisses (ṣ, ḍ, ṭ, ẓ, q, kh, gh, le r plein), il s'assombrit et tire vers « â ».", ex: { ar: "كَتَبَ", tr: "kataba", fr: "il a écrit" } },
      { s: "i", nom: "i", ar: "ِ", son: "Le « i » de « midi ».", ex: { ar: "مِنْ", tr: "min", fr: "de, depuis" } },
      { s: "u", nom: "u", ar: "ُ", son: "Toujours « ou », comme dans « bijou ».", ex: { ar: "هُوَ", tr: "huwa", fr: "il, lui" }, piege: "Jamais le « u » français de « lune » : هُوَ se dit « houwa »." },
    ],
  },
  {
    id: "longues",
    titre: "Le trait au-dessus : la voyelle longue",
    court: "Longues",
    idee: "Le petit trait sur la voyelle (le macron) dit une seule chose : elle dure deux temps au lieu d'un. En arabe, c'est la lettre de prolongation qui suit : ا, ي ou و.",
    symboles: [
      { s: "ā", nom: "a long", ar: "ـَا", son: "Un « a » tenu deux fois plus longtemps : « bāb » se dit « baab ».", ex: { ar: "بَابٌ", tr: "bāb", fr: "une porte" }, piege: "Raccourcir une voyelle longue change le mot : جَمَلٌ « jamal » (un chameau), جَمَالٌ « jamāl » (la beauté)." },
      { s: "ī", nom: "i long", ar: "ـِي", son: "Un « i » tenu deux temps : « kabīr » se dit « kabiir ».", ex: { ar: "كَبِيرٌ", tr: "kabīr", fr: "grand" } },
      { s: "ū", nom: "u long", ar: "ـُو", son: "Un « ou » tenu deux temps : « nūr » se dit « nouur ».", ex: { ar: "نُورٌ", tr: "nūr", fr: "la lumière" } },
      { s: "ē", nom: "e long (l'imāla)", ar: "۪", son: "Un « è » long : le « ā » penché vers « è », qu'on appelle l'imāla. Dans la lecture de Ḥafṣ, une seule fois, dans tout le Coran : مَجْر۪ىٰهَا « majrēhā » (Hūd 11:41), signalé par un losange sous la lettre." },
    ],
  },
  {
    id: "diphtongues",
    titre: "Les diphtongues",
    court: "aw, ay",
    idee: "Un « a » suivi d'un و ou d'un ي sans voyelle : deux sons fondus en une seule émission.",
    symboles: [
      { s: "aw", nom: "a-w", ar: "ـَوْ", son: "« a » glissé vers « ou », d'un seul souffle, comme l'anglais « now ».", ex: { ar: "يَوْمٌ", tr: "yawm", fr: "un jour" }, piege: "« aw » n'est pas « ū » : يَوْمٌ « yawm » (un jour), mais نُورٌ « nūr » (la lumière)." },
      { s: "ay", nom: "a-y", ar: "ـَيْ", son: "Comme le français « ail ».", ex: { ar: "بَيْتٌ", tr: "bayt", fr: "une maison" } },
    ],
  },
  {
    id: "point",
    titre: "Le point dessous : une lettre plus profonde",
    court: "ḥ ṣ ḍ ṭ ẓ",
    idee: "Le point sous une lettre dit : ce n'est pas la lettre française, mais sa sœur plus profonde ou plus épaisse. ṣ, ḍ, ṭ, ẓ sont les « emphatiques » : la langue se relève vers l'arrière, le son devient plein et la voyelle voisine s'assombrit. ḥ, lui, se dit dans la gorge.",
    symboles: [
      { s: "ḥ", nom: "h point dessous", ar: "ح", son: "Un souffle chaud et serré au milieu de la gorge, sans raclement, comme pour embuer une vitre en serrant la gorge.", ex: { ar: "حُبٌّ", tr: "ḥubb", fr: "l'amour" }, piege: "Ni le « h » léger (ه, « h »), ni le raclement (خ, « kh »)." },
      { s: "ṣ", nom: "s point dessous", ar: "ص", son: "Un « s » épais : la langue se relève vers l'arrière, les lèvres s'arrondissent un peu ; « ṣa » tire vers « so ».", ex: { ar: "صَبْرٌ", tr: "ṣabr", fr: "la patience" }, piege: "« s » (س) est fin, « ṣ » (ص) est épais : deux lettres, deux mots." },
      { s: "ḍ", nom: "d point dessous", ar: "ض", son: "Un « d » épais : les bords de la langue s'appuient contre les molaires et le son s'étire. C'est la lettre propre à l'arabe, qu'on surnomme « la langue du ḍād ».", ex: { ar: "ضَيْفٌ", tr: "ḍayf", fr: "un invité" }, piege: "Pas un « d » ordinaire (د, « d »)." },
      { s: "ṭ", nom: "t point dessous", ar: "ط", son: "Un « t » épais et sans souffle, la langue relevée ; sans voyelle, il rebondit fort (la qalqala).", ex: { ar: "طَالِبٌ", tr: "ṭālib", fr: "un étudiant" }, piege: "« t » (ت) est léger, « ṭ » (ط) est plein." },
      { s: "ẓ", nom: "z point dessous", ar: "ظ", son: "Le « th » de l'anglais « this », rendu épais : la pointe de la langue entre les dents, la langue relevée.", ex: { ar: "ظُهْرٌ", tr: "ẓuhr", fr: "midi" }, piege: "Malgré le « z », ce n'est pas un « z » : dans le Coran, la langue passe entre les dents (beaucoup d'Arabes disent un « z » épais en parlant)." },
    ],
  },
  {
    id: "deux-lettres",
    titre: "Deux lettres pour un seul son",
    court: "th dh kh sh gh",
    idee: "Le français n'a pas ces cinq sons : on les écrit avec deux lettres, qui n'en font qu'une en arabe. Quand un « s » et un « h » (ou un « d » et un « h »…) sont deux lettres qui se suivent, un trait d'union les sépare : « hud-hud ».",
    symboles: [
      { s: "th", nom: "t-h", ar: "ث", son: "Le « th » de l'anglais « think » : la pointe de la langue entre les dents, sans voix.", ex: { ar: "ثَلَاثَةٌ", tr: "thalātha", fr: "trois" }, piege: "Ni « t », ni « t » suivi de « h »." },
      { s: "dh", nom: "d-h", ar: "ذ", son: "Le « th » de l'anglais « this » : comme « th », mais avec la voix.", ex: { ar: "ذَهَبٌ", tr: "dhahab", fr: "l'or" }, piege: "Ni « d », ni « z »." },
      { s: "kh", nom: "k-h", ar: "خ", son: "Un raclement sourd au fond de la gorge : la « jota » espagnole, le « ch » allemand de « Bach ».", ex: { ar: "خُبْزٌ", tr: "khubz", fr: "le pain" } },
      { s: "sh", nom: "s-h", ar: "ش", son: "Le « ch » français de « chat ».", ex: { ar: "شَمْسٌ", tr: "shams", fr: "le soleil" } },
      { s: "gh", nom: "g-h", ar: "غ", son: "Un « r » grasseyé du fond de la gorge, comme un « r » parisien bien appuyé.", ex: { ar: "غُرْفَةٌ", tr: "ghurfa", fr: "une chambre" }, piege: "Jamais un « g » : le « g » seul n'existe pas dans la translittération." },
    ],
  },
  {
    id: "apostrophes",
    titre: "Les deux apostrophes : deux sons de gorge",
    court: "ʿ ʾ",
    idee: "Deux petits signes en demi-cercle, ouverts dans deux sens contraires. Ils notent deux vraies consonnes, qu'on entend.",
    symboles: [
      { s: "ʿ", nom: "le ʿayn", ar: "ع", son: "La gorge se serre et vibre, comme un « a » étranglé. Le signe ressemble à un petit « c », la tête du ʿayn (ع).", ex: { ar: "عَيْنٌ", tr: "ʿayn", fr: "un œil" }, piege: "Ne pas l'avaler : sans lui, عَيْنٌ « ʿayn » deviendrait « ayn »." },
      { s: "ʾ", nom: "la hamza", ar: "ء", son: "Un coup de glotte : la petite coupure au milieu de « Ah ! Ah ! ». Au début d'un mot, on ne l'écrit pas (umm, islām, anta) : tout mot qui commence par une voyelle commence en fait par elle.", ex: { ar: "سَأَلَ", tr: "saʾala", fr: "il a demandé" }, piege: "Une vraie consonne, pas une simple séparation : « saʾala » se dit « sa », coupure, « ala »." },
    ],
  },
  {
    id: "presque",
    titre: "Presque comme en français",
    court: "j q r h w y s",
    idee: "Des lettres latines ordinaires, mais avec une valeur fixe qu'il faut connaître.",
    symboles: [
      { s: "j", nom: "j", ar: "ج", son: "« dj », comme dans « djinn ».", ex: { ar: "جَمِيلٌ", tr: "jamīl", fr: "beau" }, piege: "En Égypte, on entend « g » dur ; dans le Coran, c'est « dj »." },
      { s: "q", nom: "q", ar: "ق", son: "Un « k » du fond de la gorge, contre le voile du palais : il sonne creux, et rebondit sans voyelle.", ex: { ar: "قَلْبٌ", tr: "qalb", fr: "le cœur" }, piege: "« q » n'est pas « k » : قَلْبٌ « qalb » (le cœur), كَلْبٌ « kalb » (un chien)." },
      { s: "r", nom: "r", ar: "ر", son: "Un « r » roulé du bout de la langue, d'un seul battement, comme l'espagnol « pero ».", ex: { ar: "رَجُلٌ", tr: "rajul", fr: "un homme" }, piege: "Jamais le « r » français du fond de la gorge : celui-là serait « gh » (غ)." },
      { s: "h", nom: "h", ar: "ه", son: "Un « h » soufflé qu'on entend toujours, même à la fin d'un mot, comme l'anglais « hello ».", ex: { ar: "هُنَا", tr: "hunā", fr: "ici" }, piege: "Jamais muet comme en français." },
      { s: "w", nom: "w", ar: "و", son: "Le « ou » de « oui » : une consonne.", ex: { ar: "وَلَدٌ", tr: "walad", fr: "un garçon" } },
      { s: "y", nom: "y", ar: "ي", son: "Le « y » de « yeux » : une consonne.", ex: { ar: "يَدٌ", tr: "yad", fr: "une main" } },
      { s: "s", nom: "s", ar: "س", son: "Toujours « ss », même entre deux voyelles.", ex: { ar: "سَمَاءٌ", tr: "samāʾ", fr: "le ciel" }, piege: "Jamais « z » : « masāʾ » (le soir) ne se dit pas « mazā »." },
    ],
  },
  {
    id: "simples",
    titre: "Comme en français",
    court: "b t d z f k l m n",
    idee: "Ces lettres se disent comme en français, à un détail près pour certaines.",
    symboles: [
      { s: "b", nom: "b", ar: "ب", son: "Comme en français ; sans voyelle, il rebondit (la qalqala).", ex: { ar: "بَحْرٌ", tr: "baḥr", fr: "la mer" } },
      { s: "t", nom: "t", ar: "ت", son: "Comme en français, avec un léger souffle.", ex: { ar: "تُفَّاحٌ", tr: "tuffāḥ", fr: "des pommes" } },
      { s: "d", nom: "d", ar: "د", son: "Comme en français ; sans voyelle, il rebondit.", ex: { ar: "دَرْسٌ", tr: "dars", fr: "une leçon" } },
      { s: "z", nom: "z", ar: "ز", son: "Le « z » de « zéro ».", ex: { ar: "زَيْتٌ", tr: "zayt", fr: "l'huile" } },
      { s: "f", nom: "f", ar: "ف", son: "Comme en français.", ex: { ar: "فِيلٌ", tr: "fīl", fr: "un éléphant" } },
      { s: "k", nom: "k", ar: "ك", son: "Comme en français, avec un léger souffle.", ex: { ar: "كَلْبٌ", tr: "kalb", fr: "un chien" } },
      { s: "l", nom: "l", ar: "ل", son: "Un « l » clair. Seul celui d'« Allāh » s'épaissit, après « a » ou « u ».", ex: { ar: "لَيْلٌ", tr: "layl", fr: "la nuit" } },
      { s: "m", nom: "m", ar: "م", son: "Comme en français.", ex: { ar: "مَاءٌ", tr: "māʾ", fr: "l'eau" } },
      { s: "n", nom: "n", ar: "ن", son: "Comme en français ; doublé, il résonne dans le nez (la ghunna).", ex: { ar: "نَهْرٌ", tr: "nahr", fr: "une rivière" } },
    ],
  },
  {
    id: "doubles",
    titre: "La lettre écrite deux fois : la chadda",
    court: "bb, ll…",
    idee: "Deux consonnes identiques qui se suivent notent la chadda (ّ) : la lettre se dit deux fois, la première sans voyelle. On la tient un peu plus longtemps, sans crier.",
    symboles: [
      { s: "bb", nom: "consonne doublée", ar: "ّ", son: "La consonne tenue deux temps : « rab-b ». Pour un son à deux lettres, on double les deux : « thth », « shsh » (al-Muddaththir).", ex: { ar: "مُعَلِّمٌ", tr: "muʿallim", fr: "un enseignant" }, piege: "Ne pas l'oublier : دَرَسَ « darasa » (il a étudié), دَرَّسَ « darrasa » (il a enseigné)." },
    ],
  },
  {
    id: "traits",
    titre: "Le trait d'union et le tiret",
    court: "al- wa- l-",
    idee: "En arabe, l'article et les petites particules sont collés au mot. En latin, un trait d'union les montre.",
    symboles: [
      { s: "al-", nom: "l'article", ar: "الْـ", son: "« le, la, les », collé au nom.", ex: { ar: "الْقَمَرُ", tr: "al-qamar", fr: "la lune" } },
      { s: "ash-sh", nom: "l'article devant une lettre solaire", ar: "الشَّـ", son: "Devant les quatorze lettres solaires (t, th, d, dh, r, z, s, sh, ṣ, ḍ, ṭ, ẓ, l, n), le « l » de l'article se change en la lettre qui suit : as-, ash-, ar-, an-…", ex: { ar: "الشَّمْسُ", tr: "ash-shams", fr: "le soleil" } },
      { s: "l-", nom: "l'article sans son « a »", ar: "ـ الْـ", son: "Au milieu d'une phrase, l'alif de l'article ne se dit pas : on enchaîne avec le mot d'avant (« fil-bayt »).", ex: { ar: "فِي الْبَيْتِ", tr: "fī l-bayt", fr: "à la maison" } },
      { s: "wa-", nom: "une particule collée", ar: "وَ", son: "Une particule d'une seule lettre, collée au mot : wa- (et), fa- (alors), bi- (avec, par), li- (pour), ka- (comme), la- (certes), sa- (bientôt).", ex: { ar: "وَأَنْتَ", tr: "wa-anta", fr: "et toi" } },
      { s: "d-h", nom: "deux lettres séparées", son: "Un « d » puis un « h », deux lettres qui se suivent : le trait d'union empêche de lire « dh ». De même « s-h », « t-h », « k-h ».", ex: { ar: "هُدْهُدٌ", tr: "hud-hud", fr: "la huppe" } },
      { s: "–", nom: "le tiret long (la sakta)", son: "Dans le Coran, une très courte pause sans reprendre son souffle, aux quatre endroits de la lecture de Ḥafṣ : « bal – rāna » (al-Muṭaffifīn 83:14), et en 18:1, 36:52, 75:27. Le muṣḥaf porte aussi ce signe en 69:28-29 (« māliyah – halaka »), où la sakta est préférée et la fusion des deux « h » permise." },
    ],
  },
  {
    id: "fins",
    titre: "Les fins de mots",
    court: "-un -a -at",
    idee: "La fin d'un mot arabe bouge : elle change avec la grammaire, et elle se simplifie quand on s'arrête. L'application cite chaque mot comme on le dit seul, à la pause.",
    symboles: [
      { s: "-un", nom: "le tanwīn", ar: "ٌ ٍ ً", son: "« -un », « -in », « -an » : un « n » ajouté à la voyelle finale (le signe doublé). Il s'entend au fil du texte ; un mot cité seul s'arrête avant.", ex: { ar: "كِتَابٌ", tr: "kitābun", fr: "un livre (cité seul : « kitāb »)" } },
      { s: "-u", nom: "la voyelle de cas", ar: "ُ ِ َ", son: "Une voyelle brève à la fin d'un nom, qui change avec sa fonction dans la phrase ; on la dit au fil du texte, on la tait à la pause.", ex: { ar: "الْحَمْدُ لِلّٰهِ", tr: "al-ḥamdu lillāh", fr: "la louange est à Dieu" } },
      { s: "-a", nom: "la tāʾ marbūṭa à la pause", ar: "ة", son: "Le féminin ة se dit « a » quand on s'arrête dessus. Dans le Coran, à la pause, il devient un « h » léger : les lectures du tajwīd l'écrivent « -ah » (ٱلْقَارِعَةُ « al-qāriʿah »).", ex: { ar: "مَدْرَسَةٌ", tr: "madrasa", fr: "une école" } },
      { s: "-at", nom: "la tāʾ marbūṭa devant un mot", ar: "ة", son: "Quand un mot suit (ou au fil du texte), la tāʾ marbūṭa se dit « t ».", ex: { ar: "سَاحَةُ الْمَدْرَسَةِ", tr: "sāḥat al-madrasa", fr: "la cour de l'école" } },
      { s: "-āh", nom: "ـاة à la pause", ar: "ـاة", son: "Après un « ā », la tāʾ marbūṭa fait entendre un « h » léger quand on s'arrête.", ex: { ar: "صَلَاةٌ", tr: "ṣalāh", fr: "la prière" } },
      { s: "-ī", nom: "le yāʾ de la fin", ar: "ـِيّ ـٍ", son: "Le « -ī » des adjectifs de relation (ʿarabī, « arabe »), et celui des noms en ـٍ qui ont perdu leur yāʾ, qu'on cite avec lui (قَاضٍ « qāḍī », un juge).", ex: { ar: "عَرَبِيٌّ", tr: "ʿarabī", fr: "arabe" } },
      { s: "-ā", nom: "le « ā » de la fin", ar: "ى ًا", son: "L'alif maqṣūra (ى) se dit « ā » ; dans le Coran, le tanwīn « an » devient aussi « ā » quand on s'arrête (عِوَجَا « ʿiwajā »).", ex: { ar: "هُدًى", tr: "hudā", fr: "une guidance" } },
    ],
  },
  {
    id: "autres",
    titre: "Les autres signes",
    court: "A, /",
    idee: "Deux signes qui ne notent aucun son.",
    symboles: [
      { s: "A", nom: "la majuscule", son: "Aucun son : elle marque seulement un nom propre (Allāh, al-Madīna).", ex: { ar: "اللّٰهُ", tr: "Allāh", fr: "Dieu" } },
      { s: "/", nom: "la barre oblique", son: "Deux lectures d'une même lettre, sur les fiches de l'alphabet : « w / ū » (le wāw est la consonne « w » ou la voyelle longue « ū »)." },
    ],
  },
  {
    id: "francais",
    titre: "La notation à la française",
    court: "ou ch dj",
    idee: "Dans « Prononcer juste », sous chaque lettre, les syllabes sont écrites comme un francophone les lit, pour qu'on les dise sans hésiter. Trois équivalences suffisent.",
    symboles: [
      { s: "ou", nom: "ou", son: "« ou » = « u » : « bou » s'écrit « bu » dans la translittération.", ex: { ar: "بُ", tr: "bu", fr: "la syllabe bou" } },
      { s: "ch", nom: "ch", son: "« ch » = « sh » : « cha » s'écrit « sha ».", ex: { ar: "شَ", tr: "sha", fr: "la syllabe cha" } },
      { s: "dj", nom: "dj", son: "« dj » = « j » : « dja » s'écrit « ja ».", ex: { ar: "جَ", tr: "ja", fr: "la syllabe dja" } },
    ],
  },
  {
    id: "ailleurs",
    titre: "Ailleurs, d'autres écritures",
    court: "â š 3",
    idee: "Les livres et les sites n'écrivent pas tous l'arabe de la même façon. Voici ce que tu rencontreras, et son équivalent ici. Le décodeur, plus haut, les comprend tous.",
    symboles: [
      { s: "â î û", nom: "l'accent circonflexe", son: "La notation française des voyelles longues : â = ā, î = ī, û = ū. Elle oublie souvent les points : « Al-Fâtiha » = « al-Fātiḥa » (le « h » y cache un ḥ). Le Calame l'emploie pour les noms des sourates." },
      { s: "š ǧ ḫ", nom: "les lettres à crochet", son: "La notation allemande, savante : š = sh, ǧ = j, ḫ = kh, ṯ = th, ḏ = dh, ġ = gh." },
      { s: "' `", nom: "les apostrophes simples", son: "Sur un clavier ordinaire : ' pour la hamza (ʾ) et ` ou ‘ pour le ʿayn (ʿ)." },
      { s: "3 7 2", nom: "les chiffres des messages (l'arabizi)", son: "Dans les messages, des chiffres qui ressemblent aux lettres : 2 = ʾ (ء), 3 = ʿ (ع), 5 = kh (خ), 6 = ṭ (ط), 7 = ḥ (ح), 9 = ṣ (ص), et avec une apostrophe : 3' = gh (غ), 7' = kh, 6' = ẓ, 9' = ḍ. Attention : au Maghreb, 9 note plutôt le qāf (ق, q) : « 9albi » = qalbī ; ailleurs, 9 note ṣ (ص). Le 8 note gh ou q selon les pays." },
    ],
  },
];

/** Toutes les lettres, avec leur symbole (et les signes qui ont une valeur de son). */
export const LETTRES_SYMBOLES: { ar: string; s: string; note?: string }[] = [
  { ar: "ا", s: "ā", note: "prolonge le « a », ou porte la hamza" },
  { ar: "ب", s: "b" },
  { ar: "ت", s: "t" },
  { ar: "ث", s: "th" },
  { ar: "ج", s: "j" },
  { ar: "ح", s: "ḥ" },
  { ar: "خ", s: "kh" },
  { ar: "د", s: "d" },
  { ar: "ذ", s: "dh" },
  { ar: "ر", s: "r" },
  { ar: "ز", s: "z" },
  { ar: "س", s: "s" },
  { ar: "ش", s: "sh" },
  { ar: "ص", s: "ṣ" },
  { ar: "ض", s: "ḍ" },
  { ar: "ط", s: "ṭ" },
  { ar: "ظ", s: "ẓ" },
  { ar: "ع", s: "ʿ" },
  { ar: "غ", s: "gh" },
  { ar: "ف", s: "f" },
  { ar: "ق", s: "q" },
  { ar: "ك", s: "k" },
  { ar: "ل", s: "l" },
  { ar: "م", s: "m" },
  { ar: "ن", s: "n" },
  { ar: "ه", s: "h" },
  { ar: "و", s: "w / ū" },
  { ar: "ي", s: "y / ī" },
  { ar: "ء", s: "ʾ" },
  { ar: "ة", s: "a / at", note: "« a » à la pause, « t » devant un mot" },
  { ar: "ى", s: "ā" },
  { ar: "َ", s: "a" },
  { ar: "ِ", s: "i" },
  { ar: "ُ", s: "u" },
  { ar: "ً", s: "an" },
  { ar: "ٍ", s: "in" },
  { ar: "ٌ", s: "un" },
  { ar: "ّ", s: "×2", note: "la lettre doublée" },
  { ar: "ْ", s: "—", note: "pas de voyelle" },
  { ar: "ٰ", s: "ā", note: "le petit alif" },
];

/* ---------- Le décodeur ---------- */

/** Un morceau d'une translittération décodée. */
export type Jeton = { t: string; note: string; ar?: string; famille?: string; sorte: "consonne" | "voyelle" | "signe" | "espace" | "inconnu" };

/** Les autres notations, ramenées à celle de l'application (les plus longues d'abord). */
const AUTRES: [string, string, string][] = [
  ["3'", "gh", "arabizi"],
  ["7'", "kh", "arabizi"],
  ["6'", "ẓ", "arabizi"],
  ["9'", "ḍ", "arabizi"],
  ["â", "ā", "notation française"],
  ["î", "ī", "notation française"],
  ["û", "ū", "notation française"],
  ["š", "sh", "notation allemande"],
  ["ǧ", "j", "notation allemande"],
  ["ḫ", "kh", "notation allemande"],
  ["ṯ", "th", "notation allemande"],
  ["ḏ", "dh", "notation allemande"],
  ["ġ", "gh", "notation allemande"],
  ["2", "ʾ", "arabizi"],
  ["3", "ʿ", "arabizi"],
  ["5", "kh", "arabizi"],
  ["6", "ṭ", "arabizi"],
  ["7", "ḥ", "arabizi"],
  ["9", "ṣ", "arabizi"],
  ["'", "ʾ", "apostrophe simple"],
  ["’", "ʾ", "apostrophe simple"],
  ["ʼ", "ʾ", "apostrophe simple"],
  ["`", "ʿ", "apostrophe simple"],
  ["‘", "ʿ", "apostrophe simple"],
  ["ʻ", "ʿ", "apostrophe simple"],
];

const VOYELLES = new Set(["a", "i", "u", "ā", "ī", "ū", "ē"]);
const DIGRAMMES = ["th", "dh", "kh", "sh", "gh"];
const SIMPLES = new Set([..."btjḥdrzsṣḍṭẓʿfqklmnhwyʾ"]);
const SOLAIRES = new Set(["t", "th", "d", "dh", "r", "z", "s", "sh", "ṣ", "ḍ", "ṭ", "ẓ", "l", "n"]);
const PARTICULES: Record<string, string> = { wa: "« et »", fa: "« alors, et »", bi: "« avec, par »", li: "« pour »", ka: "« comme »", la: "« certes »", sa: "« bientôt »" };

const INDEX = new Map<string, { sy: Symbole; famille: string }>();
for (const f of FAMILLES_SYMBOLES) for (const sy of f.symboles) if (!INDEX.has(sy.s)) INDEX.set(sy.s, { sy, famille: f.id });
const fiche = (s: string) => INDEX.get(s);

/** La lettre arabe d'un symbole de consonne (« ṭ » → « ط »). */
const ARABE_DE = new Map(LETTRES_SYMBOLES.filter((l) => !/[ً-ْٰ]/.test(l.ar)).flatMap((l) => l.s.split(" / ").map((x) => [x, l.ar] as const)));

/** Une translittération, expliquée signe par signe. */
export function decoder(texte: string): Jeton[] {
  const brut = texte.normalize("NFC");
  const jetons: Jeton[] = [];
  // Les autres notations d'abord : on garde ce qui est écrit, on explique avec l'équivalent.
  const unites: { t: string; v: string; autre?: string }[] = [];
  for (let i = 0; i < brut.length; ) {
    const alt = AUTRES.find(([a]) => brut.startsWith(a, i));
    if (alt) {
      unites.push({ t: alt[0], v: alt[1], autre: alt[2] });
      i += alt[0].length;
      continue;
    }
    const c = brut[i];
    const bas = c.toLowerCase();
    unites.push({ t: c, v: bas === c ? c : bas, autre: bas === c ? undefined : "majuscule" });
    i++;
  }
  const v = (k: number) => unites[k]?.v ?? "";
  // Les morceaux : un digramme, une consonne (doublée ou non), une voyelle, une diphtongue, un signe.
  let k = 0;
  let debutMot = 0;
  while (k < unites.length) {
    const u = unites[k];
    const precis = (t: string) => (u.autre && u.autre !== "majuscule" ? ` (${u.autre} : ${t})` : "");
    const maj = u.autre === "majuscule" ? " La majuscule n'a pas de son : elle marque un nom propre." : "";
    if (/\s/.test(u.v)) {
      jetons.push({ t: u.t, note: "", sorte: "espace" });
      k++;
      debutMot = k;
      continue;
    }
    // Un digramme (deux unités qui n'en font qu'une), écrit une ou deux fois.
    const deux = v(k) + v(k + 1);
    const digr = DIGRAMMES.includes(deux) && unites[k].v.length === 1 ? deux : DIGRAMMES.includes(v(k)) ? v(k) : null;
    if (digr) {
      const long = digr === v(k) ? 1 : 2;
      const double = unites.slice(k + long, k + 2 * long).map((x) => x.v).join("") === digr;
      const t = unites.slice(k, k + (double ? 2 : 1) * long).map((x) => x.t).join("");
      const f = fiche(digr)!;
      jetons.push({ t, ar: ARABE_DE.get(digr), famille: f.famille, sorte: "consonne", note: `${double ? `« ${digr} » doublé (la chadda) : la lettre se tient deux temps. ` : ""}${f.sy.son}${precis(digr)}${maj}` });
      k += (double ? 2 : 1) * long;
      continue;
    }
    if (SIMPLES.has(u.v)) {
      const double = v(k + 1) === u.v;
      const t = double ? u.t + unites[k + 1].t : u.t;
      const f = fiche(u.v);
      const base = (f?.sy.son ?? "") + (u.t === "9" ? " Au Maghreb, 9 note plutôt le qāf (ق, q) : « 9albi » = qalbī." : "");
      jetons.push({ t, ar: ARABE_DE.get(u.v), famille: f?.famille, sorte: "consonne", note: `${double ? `« ${u.v} » doublé (la chadda) : la lettre se tient deux temps. ` : ""}${base}${precis(u.v)}${maj}` });
      k += double ? 2 : 1;
      continue;
    }
    if (VOYELLES.has(u.v)) {
      // Une diphtongue : « a » puis w ou y sans voyelle après (ni doublé).
      const suivant = v(k + 1);
      const apres = v(k + 2);
      if (u.v === "a" && (suivant === "w" || suivant === "y") && suivant !== apres && !VOYELLES.has(apres)) {
        const d = `a${suivant}`;
        const f = fiche(d)!;
        jetons.push({ t: u.t + unites[k + 1].t, famille: f.famille, sorte: "voyelle", note: f.sy.son + maj });
        k += 2;
        continue;
      }
      const f = fiche(u.v)!;
      jetons.push({ t: u.t, famille: f.famille, sorte: "voyelle", note: `${f.sy.son}${precis(u.v)}${maj}` });
      k++;
      continue;
    }
    if (u.v === "-") {
      const avant = unites.slice(debutMot, k).map((x) => x.v).join("");
      const apres = unites.slice(k + 1).map((x) => x.v).join("");
      const premiere = DIGRAMMES.find((d) => apres.startsWith(d)) ?? apres[0] ?? "";
      let note = "Un trait d'union : il relie deux parties d'un même groupe.";
      if (avant === "al" || /(?:^|-)al$/.test(avant)) note = "Le trait d'union de l'article al- (« le, la, les »).";
      else if (avant === "l" || /-l$/.test(avant)) note = "L'article sans son alif : au milieu d'une phrase, on dit seulement « l- », enchaîné avec le mot d'avant.";
      else if (/^a(?:th|dh|sh|[tdrzsṣḍṭẓln])$/.test(avant) && SOLAIRES.has(premiere) && avant.slice(1) === premiere) note = `L'article devant une lettre solaire : le « l » de al- devient « ${premiere} » (« ${avant}- »).`;
      else if (SOLAIRES.has(avant.replace(/.*-/, "")) && premiere === avant.replace(/.*-/, "")) note = `L'article devant une lettre solaire, au milieu de la phrase : ni « a » ni « l », la lettre se double (« ${avant.replace(/.*-/, "")}-${premiere}… », comme « r-raḥmān »).`;
      else if (PARTICULES[avant.replace(/.*-/, "")]) note = `La particule « ${avant.replace(/.*-/, "")}- » ${PARTICULES[avant.replace(/.*-/, "")]}, collée au mot en arabe.`;
      else if (/[stdk]$/.test(avant) && apres.startsWith("h")) note = `Deux lettres qui se suivent, « ${avant.slice(-1)} » puis « h » : le trait d'union empêche de lire « ${avant.slice(-1)}h » comme un seul son.`;
      jetons.push({ t: u.t, famille: "traits", sorte: "signe", note });
      k++;
      continue;
    }
    if (u.v === "–" || u.v === "—") {
      jetons.push({ t: u.t, famille: "traits", sorte: "signe", note: fiche("–")!.sy.son });
      k++;
      continue;
    }
    if (u.v === "/") {
      jetons.push({ t: u.t, famille: "autres", sorte: "signe", note: fiche("/")!.sy.son });
      k++;
      continue;
    }
    if (/[.,;:!?«»()"]/.test(u.v)) {
      jetons.push({ t: u.t, sorte: "signe", note: "Une ponctuation, sans son." });
      k++;
      continue;
    }
    const devine: Record<string, string> = { e: "a ou i", o: "u", é: "a ou i", è: "a", p: "b", v: "f", g: "gh ou j", c: "k, q ou s", x: "ks", ç: "s" };
    jetons.push({ t: u.t, sorte: "inconnu", note: `Ce signe n'existe pas dans la translittération de l'arabe${devine[u.v] ? ` : ailleurs, on l'écrit parfois pour « ${devine[u.v]} »` : ""}.` });
    k++;
  }
  return jetons;
}
