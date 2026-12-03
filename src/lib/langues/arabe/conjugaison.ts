/*
 * Le conjugueur arabe : un verbe, toutes les personnes, entièrement vocalisé.
 * Les formes sont fabriquées par des règles (pas recopiées) : le verbe sain aux formes I à X et le
 * quadrilitère ; l'assimilé (و initial), le creux (lettre du milieu faible), le défectueux (dernière
 * lettre faible) et le sourd (deuxième et troisième lettres identiques), à la forme I comme aux formes
 * dérivées ; le hamzé (la hamza change de support selon les voyelles qui l'entourent) et les
 * doublement faibles (les deux règles ensemble). Le passif suit les mêmes règles (قِيلَ, دُعِيَ, مُدَّ).
 * Chaque forme sort en trois morceaux, pour les couleurs : le préfixe, le radical (avec la voyelle
 * de sa dernière lettre : on ne sépare jamais une lettre de sa haraka) et la terminaison.
 */

/* ---------- Les signes ---------- */

const A = "َ"; // fatha
const I = "ِ"; // kasra
const U = "ُ"; // damma
const S = "ْ"; // soukoun
const SH = "ّ"; // chadda

export type Voyelle = "a" | "i" | "u";
const V: Record<Voyelle, string> = { a: A, i: I, u: U };
const LONGUE: Record<Voyelle, string> = { a: "ا", i: "ي", u: "و" };

/* ---------- Les personnes ---------- */

export type Personne = "1s" | "2ms" | "2fs" | "3ms" | "3fs" | "1p" | "2mp" | "2fp" | "3mp" | "3fp" | "2d" | "3md" | "3fd";

/** Dans l'ordre d'un tableau français (je, tu, il, nous, vous, ils), puis les duels. */
export const PERSONNES: { id: Personne; ar: string; fr: string }[] = [
  { id: "1s", ar: "أَنَا", fr: "je" },
  { id: "2ms", ar: "أَنْتَ", fr: "tu (un homme)" },
  { id: "2fs", ar: "أَنْتِ", fr: "tu (une femme)" },
  { id: "3ms", ar: "هُوَ", fr: "il" },
  { id: "3fs", ar: "هِيَ", fr: "elle" },
  { id: "1p", ar: "نَحْنُ", fr: "nous" },
  { id: "2mp", ar: "أَنْتُمْ", fr: "vous (des hommes)" },
  { id: "2fp", ar: "أَنْتُنَّ", fr: "vous (des femmes)" },
  { id: "3mp", ar: "هُمْ", fr: "ils" },
  { id: "3fp", ar: "هُنَّ", fr: "elles" },
  { id: "2d", ar: "أَنْتُمَا", fr: "vous deux" },
  { id: "3md", ar: "هُمَا", fr: "eux deux" },
  { id: "3fd", ar: "هُمَا", fr: "elles deux" },
];
export const PERSONNES_IMPERATIF: Personne[] = ["2ms", "2fs", "2mp", "2fp", "2d"];

/** Les personnes de l'accompli dont la terminaison commence par une voyelle (la dernière lettre garde sa voyelle). */
const ACCOMPLI_VOYELLE: Personne[] = ["3ms", "3fs", "3md", "3fd", "3mp"];

/** La classe d'une personne pour les terminaisons de l'inaccompli. */
type Classe = "sing" | "2fs" | "duel" | "mp" | "fp";
function classe(p: Personne): Classe {
  if (p === "2fs") return "2fs";
  if (p === "2d" || p === "3md" || p === "3fd") return "duel";
  if (p === "2mp" || p === "3mp") return "mp";
  if (p === "2fp" || p === "3fp") return "fp";
  return "sing";
}
/** Le préfixe de l'inaccompli (sans sa voyelle). */
function prefixe(p: Personne): string {
  if (p === "1s") return "أ";
  if (p === "1p") return "ن";
  if (p === "3ms" || p === "3md" || p === "3mp" || p === "3fp") return "ي";
  return "ت";
}

/* ---------- Les verbes ---------- */

export type Famille = "sain" | "derive" | "quadri" | "hamze" | "assimile" | "creux" | "defectueux" | "sourd" | "doublement" | "derive-faible";
export type Forme = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type Verbe = {
  /** Les lettres de la racine : trois, ou quatre pour un quadrilitère. */
  racine: string[];
  forme: Forme;
  /** La famille, pour ranger les verbes (les règles, elles, se lisent dans la racine). */
  famille: Famille;
  /** Forme I : la voyelle de la 2e lettre à l'accompli et à l'inaccompli. */
  passe?: Voyelle;
  present?: Voyelle;
  /** Le sens, en français (infinitif). */
  sens: string;
  /** Le passif a un sens (verbe transitif). */
  transitif?: boolean;
  /** Défectueux à la forme I : l'accompli (دَعَا : « aw », رَمَى : « ay », نَسِيَ : « iy »). */
  finale?: "aw" | "ay" | "iy";
  /** L'impératif court de أَكَلَ, أَخَذَ et أَمَرَ : كُلْ, خُذْ, مُرْ. */
  imperatifCourt?: boolean;
  /** رَأَى : la hamza tombe à l'inaccompli et à l'impératif (يَرَى, يُرَى, رَ). */
  sansHamza?: boolean;
  /** Ce qu'il faut remarquer sur ce verbe. */
  note?: string;
};

export type Morceaux = { prefixe: string; radical: string; terminaison: string; particule?: string };
export type Temps = "accompli" | "inaccompli" | "subjonctif" | "apocope" | "imperatif" | "passif-accompli" | "passif-inaccompli";

export const NOMS_TEMPS: Record<Temps, { nom: string; ar: string; aide: string; particule?: string }> = {
  accompli: { nom: "Accompli", ar: "الْمَاضِي", aide: "L'action terminée : « il a écrit », « il écrivit ». Une terminaison dit qui a agi." },
  inaccompli: { nom: "Inaccompli", ar: "الْمُضَارِعُ", aide: "L'action en cours ou habituelle : « il écrit ». Un préfixe dit qui agit, la damma finale marque l'indicatif." },
  subjonctif: { nom: "Subjonctif", ar: "الْمَنْصُوبُ", aide: "Après أَنْ (que, de), لَنْ (ne… pas, au futur), لِـ et كَيْ (pour que) : la voyelle finale devient fatha, et le ن des terminaisons longues tombe.", particule: "لَنْ" },
  apocope: { nom: "Apocopé", ar: "الْمَجْزُومُ", aide: "Après لَمْ (ne… pas, au passé) et لَا de la défense : la dernière lettre prend un soukoun (ou la voyelle longue tombe).", particule: "لَمْ" },
  imperatif: { nom: "Impératif", ar: "الْأَمْرُ", aide: "L'ordre, à la deuxième personne : on part de l'apocopé, on ôte le préfixe, et on ajoute un alif d'appui si le mot commencerait par un soukoun." },
  "passif-accompli": { nom: "Passif accompli", ar: "الْمَاضِي الْمَجْهُولُ", aide: "« Il a été écrit » : la première voyelle devient damma, l'avant-dernière kasra (كُتِبَ). Les verbes faibles gardent leurs règles : قِيلَ, دُعِيَ, مُدَّ, وُجِدَ." },
  "passif-inaccompli": { nom: "Passif inaccompli", ar: "الْمُضَارِعُ الْمَجْهُولُ", aide: "« Il est écrit » : le préfixe prend une damma, l'avant-dernière voyelle devient fatha (يُكْتَبُ). Chez les faibles : يُقَالُ, يُدْعَى, يُمَدُّ, يُوجَدُ." },
};

/** Les formes dérivées : leur moule et l'idée qu'elles ajoutent. */
export const FORMES: Record<Forme, { moule: string; idee: string }> = {
  1: { moule: "فَعَلَ", idee: "La forme de base." },
  2: { moule: "فَعَّلَ", idee: "Faire faire, ou faire avec intensité (عَلِمَ savoir → عَلَّمَ enseigner)." },
  3: { moule: "فَاعَلَ", idee: "Faire avec quelqu'un, tenter de faire (سَاعَدَ aider, سَافَرَ voyager)." },
  4: { moule: "أَفْعَلَ", idee: "Faire faire, rendre (أَرْسَلَ envoyer, أَكْمَلَ achever)." },
  5: { moule: "تَفَعَّلَ", idee: "Le réfléchi de la forme II : se faire, apprendre pour soi (تَعَلَّمَ apprendre)." },
  6: { moule: "تَفَاعَلَ", idee: "Faire ensemble, l'un l'autre (تَعَاوَنَ coopérer)." },
  7: { moule: "اِنْفَعَلَ", idee: "Se faire, subir l'action (اِنْكَسَرَ se briser)." },
  8: { moule: "اِفْتَعَلَ", idee: "Faire pour soi, avec effort (اِجْتَمَعَ se réunir, اِنْتَظَرَ attendre)." },
  9: { moule: "اِفْعَلَّ", idee: "Prendre une couleur ou un défaut, devenir (اِحْمَرَّ rougir, اِسْوَدَّ noircir). Les deux dernières lettres se fondent comme celles d'un verbe sourd, et on ne l'emploie que pour les couleurs et les défauts du corps." },
  10: { moule: "اِسْتَفْعَلَ", idee: "Demander, chercher à obtenir, considérer comme (اِسْتَخْدَمَ utiliser, اِسْتَقْبَلَ accueillir)." },
};

export const FAMILLES: Record<Famille, { nom: string; singulier: string; idee: string }> = {
  sain: { nom: "Les verbes sains", singulier: "verbe sain", idee: "Trois consonnes solides : le modèle de toutes les conjugaisons." },
  derive: { nom: "Les formes dérivées", singulier: "forme dérivée", idee: "La même racine dans un moule (formes II à X) : un nouveau sens, une conjugaison régulière." },
  quadri: { nom: "Les quadrilitères", singulier: "verbe quadrilitère", idee: "Quatre lettres à la racine, un seul moule (فَعْلَلَ) : l'inaccompli prend une damma au préfixe, comme la forme II (تَرْجَمَ → يُتَرْجِمُ)." },
  hamze: { nom: "Les hamzés", singulier: "verbe hamzé", idee: "Une lettre de la racine est une hamza : elle change de support (أ, ؤ, ئ, ء) selon les voyelles qui l'entourent (سَأَلَ, سُئِلَ, يَقْرَؤُونَ)." },
  assimile: { nom: "Les assimilés", singulier: "verbe assimilé", idee: "La racine commence par و : il disparaît à l'inaccompli (وَصَلَ → يَصِلُ)." },
  creux: { nom: "Les creux", singulier: "verbe creux", idee: "La lettre du milieu est faible : voyelle longue devant une voyelle, brève devant un soukoun (قَالَ → قُلْتُ, يَقُولُ → لَمْ يَقُلْ)." },
  defectueux: { nom: "Les défectueux", singulier: "verbe défectueux", idee: "La dernière lettre est faible : elle change avec la terminaison (دَعَا → دَعَوْتُ, يَرْمِي → لَمْ يَرْمِ)." },
  sourd: { nom: "Les sourds", singulier: "verbe sourd", idee: "Les deux dernières lettres sont les mêmes : elles fusionnent (مَدَّ), et se séparent devant un soukoun (مَدَدْتُ)." },
  doublement: { nom: "Les doublement faibles", singulier: "verbe doublement faible", idee: "Deux lettres faibles, ou une hamza et une lettre faible : les deux règles jouent ensemble (وَقَى → يَقِي → قِ, رَأَى → يَرَى, جَاءَ → جِئْتُ)." },
  "derive-faible": { nom: "Les formes dérivées des verbes faibles", singulier: "forme dérivée d'un verbe faible", idee: "La lettre faible garde ses règles dans les formes dérivées : أَقَامَ → أَقَمْتُ, أَعْطَى → يُعْطِي, أَحَبَّ → أَحْبَبْتُ, وَصَلَ → اِتَّصَلَ." },
};

const v = (racine: string, forme: Forme, famille: Famille, sens: string, o: Partial<Verbe> = {}): Verbe => ({ racine: [...racine], forme, famille, sens, ...o });

const NOTE_COURT = "L'impératif est court : la hamza tombe, avec l'alif d'appui (كُلْ, خُذْ, مُرْ). Les trois verbes font de même.";

export const VERBES: Verbe[] = [
  // Sains, forme I
  v("كتب", 1, "sain", "écrire", { passe: "a", present: "u", transitif: true }),
  v("درس", 1, "sain", "étudier", { passe: "a", present: "u", transitif: true }),
  v("دخل", 1, "sain", "entrer", { passe: "a", present: "u" }),
  v("خرج", 1, "sain", "sortir", { passe: "a", present: "u" }),
  v("شكر", 1, "sain", "remercier", { passe: "a", present: "u", transitif: true }),
  v("نظر", 1, "sain", "regarder", { passe: "a", present: "u" }),
  v("جلس", 1, "sain", "s'asseoir", { passe: "a", present: "i" }),
  v("رجع", 1, "sain", "revenir", { passe: "a", present: "i" }),
  v("عرف", 1, "sain", "connaître, savoir", { passe: "a", present: "i", transitif: true }),
  v("نزل", 1, "sain", "descendre", { passe: "a", present: "i" }),
  v("فتح", 1, "sain", "ouvrir", { passe: "a", present: "a", transitif: true }),
  v("ذهب", 1, "sain", "aller, partir", { passe: "a", present: "a" }),
  v("لعب", 1, "sain", "jouer", { passe: "i", present: "a" }),
  v("شرب", 1, "sain", "boire", { passe: "i", present: "a", transitif: true }),
  v("فهم", 1, "sain", "comprendre", { passe: "i", present: "a", transitif: true }),
  v("عمل", 1, "sain", "travailler, faire", { passe: "i", present: "a", transitif: true }),
  v("سمع", 1, "sain", "entendre", { passe: "i", present: "a", transitif: true }),
  v("كبر", 1, "sain", "grandir", { passe: "u", present: "u" }),
  v("كرم", 1, "sain", "être généreux, noble", { passe: "u", present: "u" }),
  // Formes dérivées (racines saines)
  v("علم", 2, "derive", "enseigner", { transitif: true }),
  v("نظف", 2, "derive", "nettoyer", { transitif: true }),
  v("فكر", 2, "derive", "réfléchir"),
  v("سعد", 3, "derive", "aider", { transitif: true }),
  v("شهد", 3, "derive", "regarder (un spectacle)", { transitif: true }),
  v("سفر", 3, "derive", "voyager"),
  v("رسل", 4, "derive", "envoyer", { transitif: true }),
  v("كمل", 4, "derive", "achever, compléter", { transitif: true }),
  v("خبر", 4, "derive", "informer", { transitif: true }),
  v("علم", 5, "derive", "apprendre (pour soi)"),
  v("كلم", 5, "derive", "parler"),
  v("عون", 6, "derive", "coopérer, s'entraider"),
  v("بدل", 6, "derive", "échanger", { transitif: true }),
  v("كسر", 7, "derive", "se briser"),
  v("طلق", 7, "derive", "s'élancer, partir"),
  v("جمع", 8, "derive", "se réunir"),
  v("نظر", 8, "derive", "attendre", { transitif: true }),
  v("سمع", 8, "derive", "écouter (attentivement)"),
  v("خدم", 10, "derive", "utiliser", { transitif: true }),
  v("قبل", 10, "derive", "accueillir, recevoir", { transitif: true }),
  // Quadrilitères
  v("ترجم", 1, "quadri", "traduire", { transitif: true }),
  v("دحرج", 1, "quadri", "faire rouler", { transitif: true }),
  v("زلزل", 1, "quadri", "ébranler, faire trembler", { transitif: true }),
  v("طمأن", 1, "quadri", "rassurer", { transitif: true }),
  v("سيطر", 1, "quadri", "dominer, contrôler"),
  v("وسوس", 1, "quadri", "chuchoter, insinuer"),
  // Hamzés
  v("أكل", 1, "hamze", "manger", { passe: "a", present: "u", transitif: true, imperatifCourt: true, note: NOTE_COURT }),
  v("أخذ", 1, "hamze", "prendre", { passe: "a", present: "u", transitif: true, imperatifCourt: true, note: NOTE_COURT }),
  v("أمر", 1, "hamze", "ordonner", { passe: "a", present: "u", transitif: true, imperatifCourt: true, note: NOTE_COURT }),
  v("أذن", 1, "hamze", "permettre, autoriser", { passe: "i", present: "a", note: "Deux hamzas qui se suivent font une voyelle longue : أَأْذَنُ s'écrit آذَنُ. À l'impératif, la hamza se pose sur ئ après l'alif d'appui : اِئْذَنْ." }),
  v("سأل", 1, "hamze", "demander, interroger", { passe: "a", present: "a", transitif: true }),
  v("قرأ", 1, "hamze", "lire", { passe: "a", present: "a", transitif: true }),
  v("بدأ", 1, "hamze", "commencer", { passe: "a", present: "a", transitif: true }),
  v("أدي", 2, "hamze", "accomplir, s'acquitter de", { transitif: true, note: "Hamzé et défectueux : la hamza se pose sur و après la damma du préfixe (يُؤَدِّي), la fin suit celle de يُسَمِّي." }),
  v("أمن", 4, "hamze", "croire (en)", { note: "Deux hamzas qui se suivent font une voyelle longue : أَأْمَنَ s'écrit آمَنَ, et أُؤْمِنُ s'écrit أُومِنُ." }),
  v("أكد", 5, "hamze", "s'assurer, vérifier"),
  v("سأل", 6, "hamze", "se demander, s'interroger", { note: "Après la voyelle longue ā, la hamza qui porte une fatha se pose sur la ligne : تَسَاءَلَ." }),
  v("أنف", 10, "hamze", "reprendre, recommencer", { transitif: true }),
  // Assimilés (و initial)
  v("وصل", 1, "assimile", "arriver", { passe: "a", present: "i" }),
  v("وجد", 1, "assimile", "trouver", { passe: "a", present: "i", transitif: true }),
  v("وعد", 1, "assimile", "promettre", { passe: "a", present: "i", transitif: true }),
  v("وقف", 1, "assimile", "s'arrêter, se tenir debout", { passe: "a", present: "i" }),
  v("وضع", 1, "assimile", "poser, mettre", { passe: "a", present: "a", transitif: true }),
  // Creux : passe = voyelle brève de l'accompli devant soukoun ; present = voyelle de l'inaccompli
  v("قول", 1, "creux", "dire", { passe: "u", present: "u", transitif: true }),
  v("كون", 1, "creux", "être", { passe: "u", present: "u" }),
  v("زور", 1, "creux", "rendre visite", { passe: "u", present: "u", transitif: true }),
  v("عود", 1, "creux", "revenir", { passe: "u", present: "u" }),
  v("صوم", 1, "creux", "jeûner", { passe: "u", present: "u" }),
  v("بيع", 1, "creux", "vendre", { passe: "i", present: "i", transitif: true }),
  v("سير", 1, "creux", "marcher, avancer", { passe: "i", present: "i" }),
  v("طير", 1, "creux", "voler (dans l'air)", { passe: "i", present: "i" }),
  v("نوم", 1, "creux", "dormir", { passe: "i", present: "a" }),
  v("خوف", 1, "creux", "avoir peur", { passe: "i", present: "a", transitif: true }),
  // Défectueux
  v("دعو", 1, "defectueux", "appeler, invoquer", { finale: "aw", present: "u", transitif: true }),
  v("مشي", 1, "defectueux", "marcher", { finale: "ay", present: "i" }),
  v("بني", 1, "defectueux", "construire", { finale: "ay", present: "i", transitif: true }),
  v("رمي", 1, "defectueux", "jeter, lancer", { finale: "ay", present: "i", transitif: true }),
  v("سعي", 1, "defectueux", "s'efforcer", { finale: "ay", present: "a" }),
  v("نسي", 1, "defectueux", "oublier", { finale: "iy", present: "a", transitif: true }),
  v("بقي", 1, "defectueux", "rester", { finale: "iy", present: "a" }),
  v("لقي", 1, "defectueux", "rencontrer", { finale: "iy", present: "a", transitif: true }),
  // Sourds : passe = voyelle qui sépare les deux lettres devant soukoun
  v("مدد", 1, "sourd", "tendre, étendre", { passe: "a", present: "u", transitif: true }),
  v("ردد", 1, "sourd", "répondre, rendre", { passe: "a", present: "u", transitif: true }),
  v("دلل", 1, "sourd", "indiquer, guider", { passe: "a", present: "u", transitif: true }),
  v("ظنن", 1, "sourd", "penser, supposer", { passe: "a", present: "u", transitif: true }),
  v("فرر", 1, "sourd", "fuir", { passe: "a", present: "i" }),
  // Doublement faibles
  v("رأي", 1, "doublement", "voir", { finale: "ay", present: "a", transitif: true, sansHamza: true, note: "Hamzé et défectueux : la hamza tombe à l'inaccompli et à l'impératif (يَرَى, لَمْ يَرَ, رَ), et reste à l'accompli (رَأَيْتُ)." }),
  v("أتي", 1, "doublement", "venir, arriver", { finale: "ay", present: "i", note: "Hamzé et défectueux : أَأْتِي s'écrit آتِي, et l'impératif s'appuie sur un alif : اِئْتِ." }),
  v("جيء", 1, "doublement", "venir", { passe: "i", present: "i", note: "Creux et hamzé : après une voyelle longue, la hamza finale se pose sur la ligne (جَاءَ, يَجِيءُ) ; devant un soukoun, la voyelle raccourcit et la hamza change de support (جِئْتُ)." }),
  v("شيء", 1, "doublement", "vouloir", { passe: "i", present: "a" }),
  v("وقي", 1, "doublement", "protéger, préserver", { finale: "ay", present: "i", transitif: true, note: "Assimilé et défectueux : le و tombe à l'inaccompli, la fin suit يَرْمِي. L'impératif tient en une lettre : قِ." }),
  v("روي", 1, "doublement", "raconter, rapporter", { finale: "ay", present: "i", transitif: true }),
  // Formes dérivées des verbes faibles : creux
  v("قوم", 4, "derive-faible", "établir, organiser ; séjourner", { transitif: true }),
  v("رود", 4, "derive-faible", "vouloir", { transitif: true }),
  v("جوب", 4, "derive-faible", "répondre", { transitif: true }),
  v("خير", 8, "derive-faible", "choisir", { transitif: true }),
  v("حوج", 8, "derive-faible", "avoir besoin (de)"),
  v("زيد", 8, "derive-faible", "augmenter, s'accroître", { note: "Après ز, le ت de la forme VIII devient د : اِزْدَادَ." }),
  v("طوع", 10, "derive-faible", "pouvoir, être capable de", { transitif: true }),
  v("فيد", 10, "derive-faible", "profiter, tirer profit (de)"),
  v("قوم", 10, "derive-faible", "être droit, se redresser"),
  // … défectueux
  v("سمو", 2, "derive-faible", "nommer", { transitif: true }),
  v("ربو", 2, "derive-faible", "élever, éduquer", { transitif: true }),
  v("ندو", 3, "derive-faible", "appeler, interpeller", { transitif: true }),
  v("لقي", 3, "derive-faible", "rencontrer, affronter", { transitif: true }),
  v("عطو", 4, "derive-faible", "donner", { transitif: true }),
  v("لقي", 4, "derive-faible", "jeter ; prononcer (un discours)", { transitif: true }),
  v("مني", 5, "derive-faible", "souhaiter", { transitif: true }),
  v("لقي", 5, "derive-faible", "recevoir", { transitif: true }),
  v("نهي", 8, "derive-faible", "finir, se terminer"),
  v("شري", 8, "derive-faible", "acheter", { transitif: true }),
  v("دعو", 10, "derive-faible", "convoquer, faire venir", { transitif: true }),
  // … sourds
  v("حبب", 4, "derive-faible", "aimer", { transitif: true }),
  v("عدد", 4, "derive-faible", "préparer", { transitif: true }),
  v("ضمم", 7, "derive-faible", "se joindre (à), adhérer"),
  v("همم", 8, "derive-faible", "s'intéresser (à), se soucier (de)"),
  v("حلل", 8, "derive-faible", "occuper (un lieu)", { transitif: true }),
  v("مرر", 10, "derive-faible", "continuer, se poursuivre"),
  // … assimilés
  v("وصل", 4, "derive-faible", "faire parvenir, conduire", { transitif: true }),
  v("وصل", 8, "derive-faible", "contacter, se mettre en relation", { note: "Le و de la racine se fond dans le ت de la forme VIII : اِوْتَصَلَ devient اِتَّصَلَ." }),
  v("وفق", 8, "derive-faible", "se mettre d'accord"),
  v("أخذ", 8, "derive-faible", "prendre, adopter (une décision)", { transitif: true, note: "Le أ de أَخَذَ se fond dans le ت de la forme VIII, comme un و : اِتَّخَذَ." }),
  // Les verbes les plus fréquents du Coran
  v("كفر", 1, "sain", "ne pas croire, être ingrat", { passe: "a", present: "u" }),
  v("جعل", 1, "sain", "faire, établir, placer", { passe: "a", present: "a", transitif: true }),
  v("صبر", 1, "sain", "patienter, endurer", { passe: "a", present: "i" }),
  v("خلق", 1, "sain", "créer", { passe: "a", present: "u", transitif: true }),
  v("كذب", 2, "derive", "traiter de menteur, démentir", { transitif: true }),
  v("ذكر", 1, "sain", "mentionner, se rappeler", { passe: "a", present: "u", transitif: true }),
  v("رحم", 1, "sain", "faire miséricorde", { passe: "i", present: "a", transitif: true }),
  v("عبد", 1, "sain", "adorer, servir", { passe: "a", present: "u", transitif: true }),
  v("صلح", 1, "sain", "être bon, être vertueux", { passe: "a", present: "u" }),
  v("رزق", 1, "sain", "pourvoir, accorder en subsistance", { passe: "a", present: "u", transitif: true }),
  v("عقل", 1, "sain", "comprendre, user de sa raison", { passe: "a", present: "i", transitif: true }),
  v("حمل", 1, "sain", "porter, charger", { passe: "a", present: "i", transitif: true }),
  v("قتل", 1, "sain", "tuer", { passe: "a", present: "u", transitif: true }),
  v("نصر", 1, "sain", "secourir, donner la victoire", { passe: "a", present: "u", transitif: true }),
  v("صدق", 1, "sain", "dire vrai, être sincère", { passe: "a", present: "u" }),
  v("حكم", 1, "sain", "juger, décider", { passe: "a", present: "u", transitif: true }),
  v("قدر", 1, "sain", "pouvoir, avoir la capacité", { passe: "a", present: "i" }),
  v("نزل", 4, "derive", "faire descendre, révéler", { transitif: true, note: "Au passif, la révélation s'énonce أُنْزِلَ (« a été révélé »), très fréquent dans le Coran." }),
  v("خرج", 4, "derive", "faire sortir", { transitif: true }),
  v("شرك", 4, "derive", "associer (à Dieu)", { transitif: true, note: "Le sens coranique est d'associer d'autres êtres à اللّٰه : أَشْرَكَ بِاللّٰهِ." }),
  v("تبع", 8, "derive", "suivre", { transitif: true, note: "Le ت de la racine et celui de la forme VIII se fondent : اِتَّبَعَ." }),
  v("هدي", 1, "defectueux", "guider", { finale: "ay", present: "i", transitif: true }),
  v("جزي", 1, "defectueux", "rétribuer, récompenser", { finale: "ay", present: "i", transitif: true }),
  v("حيي", 1, "defectueux", "vivre", { finale: "iy", present: "a", note: "Deux yāʾ à la fin de la racine : l'accompli garde les deux (حَيِيَ, حَيِيتُ) ; l'inaccompli est يَحْيَا, l'apocopé لَمْ يَحْيَ, et le pluriel masculin de l'accompli حَيُوا." }),
  v("ضلل", 1, "sourd", "s'égarer", { passe: "a", present: "i", note: "L'apocopé a deux formes : لَمْ يَضِلَّ (fusion) et لَمْ يَضْلِلْ (lettres séparées). L'accompli ضَلَلْتُ est la forme du Coran." }),
  v("موت", 1, "creux", "mourir", { passe: "u", present: "u", note: "Dans la lecture de Ḥafṣ, le Coran dit le plus souvent مِتُّ, مِتَّ et مِتْنَا (avec une kasra), et garde مُتُّمْ à quelques endroits ; مُتُّ est la forme régulière que donne ce tableau." }),
  v("وقي", 8, "derive-faible", "craindre (Dieu), se prémunir", { finale: "ay", transitif: true, note: "Assimilé et défectueux : le و de وَقَى se fond dans le ت de la forme VIII (اِتَّقَى), et la fin suit يَرْمِي : يَتَّقِي, لَمْ يَتَّقِ, اِتَّقِ, اِتَّقُوا." }),
  v("ولي", 5, "derive-faible", "se détourner, tourner le dos ; prendre pour allié", { note: "Assimilé et défectueux, sur le moule de la forme V : تَوَلَّى, يَتَوَلَّى, تَوَلَّوْا, لَا تَتَوَلَّوْا." }),
  // La forme IX : les couleurs et les défauts du corps
  v("حمر", 9, "derive", "devenir rouge, rougir"),
  v("سود", 9, "derive", "devenir noir, noircir", { note: "Le و de la racine reste une vraie consonne : اِسْوَدَّ, يَسْوَدُّ." }),
  v("بيض", 9, "derive", "devenir blanc, blanchir", { note: "Le ي de la racine reste une vraie consonne : اِبْيَضَّ, يَبْيَضُّ." }),
];

/** L'identifiant d'un verbe (sa racine et sa forme). */
export const idVerbe = (x: Verbe) => `${x.racine.join("")}-${x.forme}`;

/* ---------- La racine et ses règles ---------- */

const HAMZAS = new Set([..."ءأإؤئ"]);
const estFaible = (l: string) => l === "و" || l === "ي";

/** La racine, chaque hamza écrite ء (son support se choisit à la fin, d'après les voyelles). */
const racineDe = (x: Verbe) => x.racine.map((l) => (HAMZAS.has(l) ? "ء" : l));

export type Genre = "sain" | "creux" | "defectueux" | "sourd";
const FORMES_FUSION: Forme[] = [1, 4, 7, 8, 10];

/**
 * La règle qui s'applique, lue dans la racine : la dernière lettre faible (défectueux), celle du milieu
 * (creux, aux formes où elle porte une voyelle seule), ou les deux dernières identiques (sourd).
 * Aux formes II, III, V et VI, la lettre du milieu est doublée ou suivie d'un alif : elle reste solide.
 */
export function genreDe(x: Verbe): Genre {
  const r = racineDe(x);
  if (r.length === 4) return "sain";
  // La forme IX (اِحْمَرَّ) double sa dernière lettre : elle se conjugue comme un sourd.
  if (x.forme === 9) return "sourd";
  const [, a, l] = r;
  if (estFaible(l)) return "defectueux";
  if (estFaible(a) && FORMES_FUSION.includes(x.forme)) return "creux";
  if (a === l && FORMES_FUSION.includes(x.forme)) return "sourd";
  return "sain";
}

/**
 * La forme VIII : la 1re lettre et le ت ajouté, sans la voyelle du ت. Le ت s'assimile à certaines
 * lettres : اِتَّصَلَ (و), اِتَّخَذَ (أ de أَخَذَ), اِصْطَبَرَ, اِطَّلَعَ, اِدَّعَى, اِدَّخَرَ, اِزْدَادَ.
 */
function huitieme(r: string[]): string {
  const [f] = r;
  if (estFaible(f) || f === "ت" || (f === "ء" && r.join("") === "ءخذ")) return "ت" + SH;
  if (f === "ط" || f === "ث") return f + SH;
  if (f === "ص" || f === "ض" || f === "ظ") return f + S + "ط";
  if (f === "د" || f === "ذ") return "د" + SH;
  if (f === "ز") return f + S + "د";
  return f + S + "ت";
}

/* ---------- La fabrique ---------- */

const nfc = (m: Morceaux): Morceaux => ({ prefixe: m.prefixe.normalize("NFC"), radical: m.radical.normalize("NFC"), terminaison: m.terminaison.normalize("NFC"), particule: m.particule });
const M = (prefixe: string, radical: string, terminaison: string): Morceaux => nfc({ prefixe, radical, terminaison });

type Mode = "indicatif" | "subjonctif" | "apocope";
const modeDe = (t: Temps): Mode => (t === "subjonctif" ? "subjonctif" : t === "apocope" || t === "imperatif" ? "apocope" : "indicatif");
const estPassif = (t: Temps) => t === "passif-accompli" || t === "passif-inaccompli";
const estAccompli = (t: Temps) => t === "accompli" || t === "passif-accompli";

/** Le radical de l'accompli dans le moule sain, sans la voyelle de sa dernière lettre. */
function radicalAccompli(x: Verbe, passif = false): string {
  const r = racineDe(x);
  if (r.length === 4) {
    const [f, a, l, q] = r;
    return passif ? f + U + a + S + l + I + q : f + A + a + S + l + A + q;
  }
  const [f, a, l] = r;
  switch (x.forme) {
    case 1:
      return passif ? f + U + a + I + l : f + A + a + V[x.passe ?? "a"] + l;
    case 2:
      return passif ? f + U + a + SH + I + l : f + A + a + SH + A + l;
    case 3:
      return passif ? f + U + "و" + a + I + l : f + A + "ا" + a + A + l;
    case 4:
      return passif ? "أ" + U + f + S + a + I + l : "أ" + A + f + S + a + A + l;
    case 5:
      return passif ? "ت" + U + f + U + a + SH + I + l : "ت" + A + f + A + a + SH + A + l;
    case 6:
      return passif ? "ت" + U + f + U + "و" + a + I + l : "ت" + A + f + A + "ا" + a + A + l;
    case 7:
      return "ا" + I + "ن" + S + f + A + a + A + l;
    case 8:
      return passif ? "ا" + U + huitieme(r) + U + a + I + l : "ا" + I + huitieme(r) + A + a + A + l;
    case 9:
      return "ا" + I + f + S + a + A + l + A + l;
    case 10:
      return passif ? "ا" + U + "س" + S + "ت" + U + f + S + a + I + l : "ا" + I + "س" + S + "ت" + A + f + S + a + A + l;
  }
}

/** Le radical de l'inaccompli dans le moule sain, sans la voyelle de sa dernière lettre, et la voyelle du préfixe. */
function radicalInaccompli(x: Verbe, passif = false): { radical: string; voyellePrefixe: string } {
  const r = racineDe(x);
  const pv = passif ? U : A;
  if (r.length === 4) {
    const [f, a, l, q] = r;
    return { radical: f + A + a + S + l + (passif ? A : I) + q, voyellePrefixe: U };
  }
  const [f, a, l] = r;
  switch (x.forme) {
    case 1:
      return { radical: f + S + a + (passif ? A : V[x.present ?? "u"]) + l, voyellePrefixe: pv };
    case 2:
      return { radical: f + A + a + SH + (passif ? A : I) + l, voyellePrefixe: U };
    case 3:
      return { radical: f + A + "ا" + a + (passif ? A : I) + l, voyellePrefixe: U };
    case 4:
      return { radical: f + S + a + (passif ? A : I) + l, voyellePrefixe: U };
    case 5:
      return { radical: "ت" + A + f + A + a + SH + A + l, voyellePrefixe: pv };
    case 6:
      return { radical: "ت" + A + f + A + "ا" + a + A + l, voyellePrefixe: pv };
    case 7:
      return { radical: "ن" + S + f + A + a + (passif ? A : I) + l, voyellePrefixe: pv };
    case 8:
      return { radical: huitieme(r) + A + a + (passif ? A : I) + l, voyellePrefixe: pv };
    case 9:
      return { radical: f + S + a + A + l + I + l, voyellePrefixe: pv };
    case 10:
      return { radical: "س" + S + "ت" + A + f + S + a + (passif ? A : I) + l, voyellePrefixe: pv };
  }
}

/** L'accompli régulier : un radical, puis la voyelle et la terminaison de chaque personne. */
function accompliRegulier(radical: string, p: Personne): Morceaux {
  switch (p) {
    case "3ms":
      return M("", radical + A, "");
    case "3fs":
      return M("", radical + A, "تْ");
    case "3md":
      return M("", radical + A, "ا");
    case "3fd":
      return M("", radical + A, "تَا");
    case "3mp":
      return M("", radical + U, "وا");
    case "3fp":
      return M("", radical + S, "نَ");
    case "2ms":
      return M("", radical + S, "تَ");
    case "2fs":
      return M("", radical + S, "تِ");
    case "2d":
      return M("", radical + S, "تُمَا");
    case "2mp":
      return M("", radical + S, "تُمْ");
    case "2fp":
      return M("", radical + S, "تُنَّ");
    case "1s":
      return M("", radical + S, "تُ");
    case "1p":
      return M("", radical + S, "نَا");
  }
}

/** L'inaccompli régulier aux trois modes. */
function inaccompliRegulier(radical: string, voyellePrefixe: string, p: Personne, mode: Mode): Morceaux {
  const pre = prefixe(p) + voyellePrefixe;
  switch (classe(p)) {
    case "sing":
      return M(pre, radical + (mode === "indicatif" ? U : mode === "subjonctif" ? A : S), "");
    case "2fs":
      return M(pre, radical + I, mode === "indicatif" ? "ينَ" : "ي");
    case "duel":
      return M(pre, radical + A, mode === "indicatif" ? "انِ" : "ا");
    case "mp":
      return M(pre, radical + U, mode === "indicatif" ? "ونَ" : "وا");
    case "fp":
      return M(pre, radical + S, "نَ");
  }
}

/** L'impératif : l'apocopé sans son préfixe, avec un alif d'appui quand le mot commencerait par un soukoun. */
function imperatifDe(apocope: Morceaux, appui: string): Morceaux {
  return M(appui, apocope.radical, apocope.terminaison);
}

/** L'alif d'appui de l'impératif (forme I : sa voyelle suit celle de l'inaccompli). */
function appuiImperatif(x: Verbe): string {
  if (x.racine.length === 4) return "";
  switch (x.forme) {
    case 1:
      return x.present === "u" ? "اُ" : "اِ";
    case 4:
      return "أَ";
    case 7:
    case 8:
    case 9:
    case 10:
      return "اِ";
    default:
      return "";
  }
}

/* ---------- Le sain (et l'assimilé, le quadrilitère, le hamzé) ---------- */

function sain(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const r = racineDe(x);
  if (estAccompli(temps)) return accompliRegulier(radicalAccompli(x, estPassif(temps)), p);
  const mode = modeDe(temps);
  // L'assimilé : le و tombe à l'inaccompli actif de la forme I (يَصِلُ, يَضَعُ) ; l'impératif n'a pas besoin d'appui (صِلْ, ضَعْ).
  if (x.forme === 1 && r.length === 3 && r[0] === "و" && temps !== "passif-inaccompli") {
    const f = inaccompliRegulier(r[1] + V[x.present ?? "i"] + r[2], A, p, mode);
    return temps === "imperatif" ? imperatifDe(f, "") : f;
  }
  const { radical, voyellePrefixe } = radicalInaccompli(x, temps === "passif-inaccompli");
  const f = inaccompliRegulier(radical, voyellePrefixe, p, mode);
  if (temps !== "imperatif") return f;
  // كُلْ, خُذْ, مُرْ : la hamza tombe avec l'alif d'appui.
  if (x.imperatifCourt) return imperatifDe(inaccompliRegulier(r[1] + V[x.present ?? "u"] + r[2], A, p, "apocope"), "");
  return imperatifDe(f, appuiImperatif(x));
}

/* ---------- Le creux ---------- */

/** Le creux : ce qui précède la voyelle longue (la consonne qui la porte comprise, sans sa voyelle). */
function avantCreux(x: Verbe, passif: boolean, accompli: boolean): string {
  const r = racineDe(x);
  const f = r[0];
  if (accompli)
    switch (x.forme) {
      case 4:
        return "أ" + (passif ? U : A) + f;
      case 7:
        return "ا" + I + "ن" + S + f;
      case 8:
        return "ا" + (passif ? U : I) + huitieme(r);
      case 10:
        return "ا" + (passif ? U : I) + "س" + S + "ت" + (passif ? U : A) + f;
      default:
        return f;
    }
  switch (x.forme) {
    case 7:
      return "ن" + S + f;
    case 8:
      return huitieme(r);
    case 10:
      return "س" + S + "ت" + A + f;
    default:
      return f;
  }
}

/**
 * La lettre du milieu s'efface : une voyelle longue quand la dernière lettre porte une voyelle (قَالَ,
 * يَقُولُ, أَقَامَ, يُقِيمُ, اِخْتَارَ, قِيلَ, يُقَالُ), une brève devant un soukoun (قُلْتُ, أَقَمْتُ, لَمْ يَخْتَرْ).
 */
function creux(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const l = racineDe(x)[2];
  const passif = estPassif(temps);
  if (estAccompli(temps)) {
    const avant = avantCreux(x, passif, true);
    const longue = avant + (passif ? I + "ي" : A + "ا") + l;
    // Forme I : la voyelle brève de la famille (قُلْتُ, بِعْتُ, نِمْتُ) ; ailleurs une fatha (أَقَمْتُ).
    const breve = avant + (passif ? I : x.forme === 1 ? V[x.passe ?? "u"] : A) + l;
    return accompliRegulier(ACCOMPLI_VOYELLE.includes(p) ? longue : breve, p);
  }
  // La voyelle longue de l'inaccompli : celle de la famille à la forme I, ī aux formes IV et X, ā ailleurs et au passif.
  const q: Voyelle = passif ? "a" : x.forme === 1 ? (x.present ?? "u") : x.forme === 4 || x.forme === 10 ? "i" : "a";
  const avant = avantCreux(x, passif, false);
  const mode = modeDe(temps);
  const c = classe(p);
  const sansVoyelle = c === "fp" || (c === "sing" && mode === "apocope");
  const r = inaccompliRegulier(avant + V[q] + (sansVoyelle ? "" : LONGUE[q]) + l, passif || x.forme === 4 ? U : A, p, mode);
  return temps === "imperatif" ? imperatifDe(r, x.forme === 1 ? "" : appuiImperatif(x)) : r;
}

/* ---------- Le défectueux ---------- */

/** La dernière lettre faible change avec la terminaison (رَمَى, رَمَيْتُ, رَمَوْا ; يَرْمِي, يَرْمُونَ, لَمْ يَرْمِ). */
function defectueux(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const r = racineDe(x);
  const passif = estPassif(temps);
  if (estAccompli(temps)) {
    // Le moule jusqu'à la 2e lettre, sans sa voyelle : رَمـ, سَمَّـ, أَعْطـ, اِنْتَهـ ; au passif رُمـ, سُمِّـ, أُعْطـ.
    const tige = radicalAccompli(x, passif).slice(0, -2);
    // Les formes dérivées font toutes comme رَمَى (سَمَّى, أَعْطَى) ; le passif, comme نَسِيَ (دُعِيَ, أُعْطِيَ).
    const fin = passif ? "iy" : x.forme === 1 ? (x.finale ?? "ay") : "ay";
    if (fin === "iy") {
      // نَسِيَ : la kasra et le yāʾ restent, sauf devant le wāw du pluriel (نَسُوا).
      const base = tige + I;
      const sorties: Record<Personne, [string, string]> = {
        "3ms": [base + "يَ", ""],
        "3fs": [base + "يَ", "تْ"],
        "3md": [base + "يَ", "ا"],
        "3fd": [base + "يَ", "تَا"],
        "3mp": [tige + U, "وا"],
        "3fp": [base + "ي", "نَ"],
        "2ms": [base + "ي", "تَ"],
        "2fs": [base + "ي", "تِ"],
        "2d": [base + "ي", "تُمَا"],
        "2mp": [base + "ي", "تُمْ"],
        "2fp": [base + "ي", "تُنَّ"],
        "1s": [base + "ي", "تُ"],
        "1p": [base + "ي", "نَا"],
      };
      return M("", sorties[p][0], sorties[p][1]);
    }
    // دَعَا / رَمَى : la dernière lettre devient alif (ou alif maqsûra) seule, s'efface devant ـتْ et ـوْا.
    const faible = fin === "aw" ? "و" : "ي";
    const base = tige + A;
    const sorties: Record<Personne, [string, string]> = {
      "3ms": [base + (fin === "aw" ? "ا" : "ى"), ""],
      "3fs": [base, "تْ"],
      "3md": [base + faible + A, "ا"],
      "3fd": [base, "تَا"],
      "3mp": [base, "وْا"],
      "3fp": [base + faible + S, "نَ"],
      "2ms": [base + faible + S, "تَ"],
      "2fs": [base + faible + S, "تِ"],
      "2d": [base + faible + S, "تُمَا"],
      "2mp": [base + faible + S, "تُمْ"],
      "2fp": [base + faible + S, "تُنَّ"],
      "1s": [base + faible + S, "تُ"],
      "1p": [base + faible + S, "نَا"],
    };
    return M("", sorties[p][0], sorties[p][1]);
  }
  const { radical, voyellePrefixe } = radicalInaccompli(x, passif);
  // La tige, sans la voyelle de la 2e lettre : دْعـ, رْمـ, سَمِّـ, عْطـ, تَمَنَّـ, نْتَهـ.
  let tige = radical.slice(0, -2);
  if (x.forme === 1 && !passif && r[0] === "و") tige = r[1]; // وَقَى → يَقِي : le و tombe aussi
  if (x.sansHamza) tige = r[0]; // رَأَى → يَرَى : la hamza tombe
  // يَدْعُو (u), يَرْمِي (i), يَنْسَى (a) ; les formes V et VI et tout le passif font comme يَنْسَى.
  const pv: Voyelle = passif ? "a" : x.forme === 1 ? (x.present ?? "i") : x.forme === 5 || x.forme === 6 ? "a" : "i";
  const pre = prefixe(p) + voyellePrefixe;
  const c = classe(p);
  const mode = modeDe(temps);
  let f: Morceaux;
  if (pv === "u") {
    // يَدْعُو
    if (c === "sing") f = mode === "indicatif" ? M(pre, tige + U, "و") : mode === "subjonctif" ? M(pre, tige + U, "وَ") : M(pre, tige + U, "");
    else if (c === "2fs") f = M(pre, tige + I, mode === "indicatif" ? "ينَ" : "ي");
    else if (c === "duel") f = M(pre, tige + U, mode === "indicatif" ? "وَانِ" : "وَا");
    else if (c === "mp") f = M(pre, tige + U, mode === "indicatif" ? "ونَ" : "وا");
    else f = M(pre, tige + U, "ونَ");
  } else if (pv === "i") {
    // يَرْمِي
    if (c === "sing") f = mode === "indicatif" ? M(pre, tige + I, "ي") : mode === "subjonctif" ? M(pre, tige + I, "يَ") : M(pre, tige + I, "");
    else if (c === "2fs") f = M(pre, tige + I, mode === "indicatif" ? "ينَ" : "ي");
    else if (c === "duel") f = M(pre, tige + I, mode === "indicatif" ? "يَانِ" : "يَا");
    else if (c === "mp") f = M(pre, tige + U, mode === "indicatif" ? "ونَ" : "وا");
    else f = M(pre, tige + I, "ينَ");
  } else {
    // يَنْسَى
    // حَيِيَ : deux yāʾ de suite, la fin s'écrit avec un alif (يَحْيَا), non يَحْيَى.
    const alif = x.forme === 1 && r[1] === "ي" && r[2] === "ي" ? "ا" : "ى";
    if (c === "sing") f = mode === "apocope" ? M(pre, tige + A, "") : M(pre, tige + A, alif);
    else if (c === "2fs") f = M(pre, tige + A, mode === "indicatif" ? "يْنَ" : "يْ");
    else if (c === "duel") f = M(pre, tige + A, mode === "indicatif" ? "يَانِ" : "يَا");
    else if (c === "mp") f = M(pre, tige + A, mode === "indicatif" ? "وْنَ" : "وْا");
    else f = M(pre, tige + A, "يْنَ");
  }
  if (temps !== "imperatif") return f;
  // L'alif d'appui seulement si la tige commence par un soukoun (اُدْعُ, اِرْمِ ; mais قِ, رَ).
  return imperatifDe(f, x.forme === 1 && tige[1] !== S ? "" : appuiImperatif(x));
}

/* ---------- Le sourd ---------- */

/** Les deux dernières lettres fusionnent : leur voyelle passe à la lettre d'avant si elle n'en a pas (أَحْبَبَ → أَحَبَّ). */
function fusion(separe: string): string {
  const c2 = separe.at(-3) as string;
  const voyelle = separe.at(-2) as string;
  let avant = separe.slice(0, -3);
  if (avant.endsWith(S)) avant = avant.slice(0, -1) + voyelle;
  return avant + c2 + SH;
}

/** Fusion devant une voyelle (مَدَّ, يُحِبُّ), lettres séparées devant un soukoun (مَدَدْتُ, يَمْدُدْنَ, أَحْبَبْتُ). */
function sourd(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const passif = estPassif(temps);
  if (estAccompli(temps)) {
    const separe = radicalAccompli(x, passif);
    return accompliRegulier(ACCOMPLI_VOYELLE.includes(p) ? fusion(separe) : separe, p);
  }
  const { radical: separe, voyellePrefixe } = radicalInaccompli(x, passif);
  const mode = modeDe(temps);
  if (classe(p) === "fp") {
    const r = inaccompliRegulier(separe, voyellePrefixe, p, mode);
    return temps === "imperatif" ? imperatifDe(r, appuiImperatif(x)) : r;
  }
  // L'apocopé usuel garde la fusion avec une fatha (لَمْ يَمُدَّ, لَمْ يُحِبَّ), comme le subjonctif.
  const r = inaccompliRegulier(fusion(separe), voyellePrefixe, p, mode === "apocope" ? "subjonctif" : mode);
  return temps === "imperatif" ? imperatifDe(r, x.forme === 1 ? "" : appuiImperatif(x)) : r;
}

/* ---------- L'écriture : les prolongations et le support de la hamza ---------- */

const MARQUE = /[ً-ْٰ]/;
type Jeton = { l: string; s: string; m: number };

/** Le mot, lettre par lettre (chaque lettre avec ses signes et le morceau d'où elle vient). */
function enJetons(f: Morceaux): Jeton[] {
  const j: Jeton[] = [];
  [f.prefixe, f.radical, f.terminaison].forEach((t, m) => {
    for (const c of t) {
      if (MARQUE.test(c) && j.length) j[j.length - 1].s += c;
      else j.push({ l: c, s: "", m });
    }
  });
  return j;
}

function deJetons(j: Jeton[]): Morceaux {
  const t = ["", "", ""];
  for (const x of j) t[x.m] += x.l + x.s;
  return M(t[0], t[1], t[2]);
}

const voyelleDe = (s: string): Voyelle | "0" => (s.includes(I) ? "i" : s.includes(U) ? "u" : s.includes(A) ? "a" : "0");

/** La lettre est-elle une voyelle longue (ا après fatha, و après damma, ي après kasra, sans signe) ? */
function prolongation(j: Jeton[], i: number): Voyelle | "" {
  const x = j[i];
  const avant = j[i - 1];
  if (!avant || x.s) return "";
  const va = voyelleDe(avant.s);
  if (x.l === "ا" && va === "a") return "a";
  if (x.l === "و" && va === "u") return "u";
  if (x.l === "ي" && va === "i") return "i";
  return "";
}

/** Le support de la hamza, d'après sa voyelle et celle de la lettre d'avant (la plus forte l'emporte : i, puis u, puis a). */
function support(j: Jeton[], i: number): string {
  const propre = voyelleDe(j[i].s);
  if (i === 0) return propre === "i" ? "إ" : "أ";
  const avant = j[i - 1];
  const longue = prolongation(j, i - 1);
  const va = longue ? "0" : voyelleDe(avant.s);
  // En fin de mot, seule compte la voyelle d'avant : قَرَأَ, قُرِئَ, جَاءَ, يَجِيءُ.
  if (i === j.length - 1) return longue || va === "0" ? "ء" : va === "i" ? "ئ" : va === "u" ? "ؤ" : "أ";
  // Après ā : sur la ligne avec une fatha (تَسَاءَلَ, يَشَاءَانِ), sinon selon sa voyelle (يَشَاؤُونَ, تَشَائِينَ).
  if (longue === "a") return propre === "i" ? "ئ" : propre === "u" ? "ؤ" : "ء";
  if (longue === "u") return propre === "i" ? "ئ" : "ء";
  if (longue === "i" || (avant.l === "ي" && va === "0")) return "ئ";
  const ordre = ["i", "u", "a", "0"];
  const forte = ordre.indexOf(va) < ordre.indexOf(propre) ? va : propre;
  return forte === "i" ? "ئ" : forte === "u" ? "ؤ" : "أ";
}

/**
 * Écrit le mot comme on l'écrit vraiment : la prolongation sans soukoun (يُوصِلُ, pas يُوْصِلُ), et pour
 * un hamzé, chaque hamza sur son support. Deux hamzas qui se suivent, la seconde sans voyelle, font une
 * voyelle longue (أَأْكُلُ → آكُلُ, أُؤْمِنُ → أُومِنُ) ; une hamza avec fatha devant un alif fait آ (قَرَآ).
 */
function ecrire(f: Morceaux, hamze: boolean): Morceaux {
  const j = enJetons(f);
  for (let i = 1; i < j.length; i++) {
    const va = voyelleDe(j[i - 1].s);
    if (j[i].s === S && ((j[i].l === "و" && va === "u") || (j[i].l === "ي" && va === "i"))) j[i].s = "";
  }
  // Deux lettres pareilles, la première sans voyelle, s'écrivent une fois avec une chadda (كُنْنَا → كُنَّا, آمَنْنَا → آمَنَّا).
  for (let i = 0; i + 1 < j.length; i++)
    if (j[i].l === j[i + 1].l && j[i].s === S && voyelleDe(j[i + 1].s) !== "0" && !HAMZAS.has(j[i].l)) {
      j[i] = { l: j[i].l, s: SH + j[i + 1].s, m: j[i].m };
      j.splice(i + 1, 1);
    }
  if (hamze) {
    for (let i = 0; i + 1 < j.length; i++) {
      if (!HAMZAS.has(j[i].l) || !HAMZAS.has(j[i + 1].l) || j[i + 1].s !== S) continue;
      const va = voyelleDe(j[i].s);
      if (va === "a") {
        j[i] = { l: "آ", s: "", m: j[i].m };
        j.splice(i + 1, 1);
      } else if (va !== "0") j[i + 1] = { l: va === "u" ? "و" : "ي", s: "", m: j[i + 1].m };
    }
    for (let i = 0; i < j.length; i++) if (HAMZAS.has(j[i].l)) j[i] = { ...j[i], l: support(j, i) };
    for (let i = 0; i + 1 < j.length; i++)
      if (j[i].l === "أ" && voyelleDe(j[i].s) === "a" && j[i + 1].l === "ا" && !j[i + 1].s) {
        j[i] = { l: "آ", s: "", m: j[i].m };
        j.splice(i + 1, 1);
      }
  }
  return deJetons(j);
}

/* ---------- Le conjugueur ---------- */

/** Les temps qu'un verbe propose (le passif : les verbes transitifs). */
export function tempsDe(x: Verbe): Temps[] {
  const base: Temps[] = ["accompli", "inaccompli", "subjonctif", "apocope", "imperatif"];
  return x.transitif ? [...base, "passif-accompli", "passif-inaccompli"] : base;
}

/** Les personnes d'un temps (l'impératif n'a que la deuxième personne). */
export const personnesDe = (temps: Temps) => (temps === "imperatif" ? PERSONNES.filter((p) => PERSONNES_IMPERATIF.includes(p.id)) : PERSONNES);

/** La forme d'un verbe, à un temps et une personne, en morceaux colorables. */
export function conjuguer(x: Verbe, temps: Temps, p: Personne): Morceaux {
  if (temps === "imperatif" && !PERSONNES_IMPERATIF.includes(p)) throw new Error("L'impératif n'existe qu'à la deuxième personne.");
  const g = genreDe(x);
  const brut = g === "creux" ? creux(x, temps, p) : g === "defectueux" ? defectueux(x, temps, p) : g === "sourd" ? sourd(x, temps, p) : sain(x, temps, p);
  const r = ecrire(brut, racineDe(x).includes("ء"));
  // Le subjonctif et l'apocopé se montrent avec leur particule (لَنْ يَكْتُبَ, لَمْ يَكْتُبْ).
  const particule = NOMS_TEMPS[temps].particule;
  return particule ? { ...r, particule } : r;
}

/** La forme écrite d'un seul tenant. */
export const ecrite = (m: Morceaux) => `${m.prefixe}${m.radical}${m.terminaison}`;

/** Le verbe tel qu'on le cite : l'accompli et l'inaccompli à la 3e personne (كَتَبَ يَكْتُبُ). */
export const citation = (x: Verbe) => ({ accompli: ecrite(conjuguer(x, "accompli", "3ms")), inaccompli: ecrite(conjuguer(x, "inaccompli", "3ms")) });

/** L'autre apocopé du verbe sourd, les deux lettres séparées (لَمْ يَمْدُدْ, لَمْ يُحْبِبْ), à la 3e personne. */
export function apocopeSepare(x: Verbe): string {
  const { radical, voyellePrefixe } = radicalInaccompli(x, false);
  return `ي${voyellePrefixe}${radical}${S}`.normalize("NFC");
}
