/*
 * Le conjugueur arabe : un verbe, toutes les personnes, entièrement vocalisé.
 * Les formes sont fabriquées par des règles (pas recopiées) : le verbe sain aux formes I à X,
 * l'assimilé (و initial), le creux (lettre du milieu faible), le défectueux (dernière lettre faible)
 * et le sourd (deuxième et troisième lettres identiques), à la forme I.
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

export type Famille = "sain" | "derive" | "assimile" | "creux" | "defectueux" | "sourd";
export type Forme = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10;

export type Verbe = {
  /** Les trois lettres de la racine. */
  racine: [string, string, string];
  forme: Forme;
  famille: Famille;
  /** Forme I : la voyelle de la 2e lettre à l'accompli et à l'inaccompli. */
  passe?: Voyelle;
  present?: Voyelle;
  /** Le sens, en français (infinitif). */
  sens: string;
  /** Le passif a un sens (verbe transitif). */
  transitif?: boolean;
  /** Défectueux : l'accompli (دَعَا : « aw », رَمَى : « ay », نَسِيَ : « iy »). */
  finale?: "aw" | "ay" | "iy";
};

export type Morceaux = { prefixe: string; radical: string; terminaison: string; particule?: string };
export type Temps = "accompli" | "inaccompli" | "subjonctif" | "apocope" | "imperatif" | "passif-accompli" | "passif-inaccompli";

export const NOMS_TEMPS: Record<Temps, { nom: string; ar: string; aide: string; particule?: string }> = {
  accompli: { nom: "Accompli", ar: "الْمَاضِي", aide: "L'action terminée : « il a écrit », « il écrivit ». Une terminaison dit qui a agi." },
  inaccompli: { nom: "Inaccompli", ar: "الْمُضَارِعُ", aide: "L'action en cours ou habituelle : « il écrit ». Un préfixe dit qui agit, la damma finale marque l'indicatif." },
  subjonctif: { nom: "Subjonctif", ar: "الْمَنْصُوبُ", aide: "Après أَنْ (que, de), لَنْ (ne… pas, au futur), لِـ et كَيْ (pour que) : la voyelle finale devient fatha, et le ن des terminaisons longues tombe.", particule: "لَنْ" },
  apocope: { nom: "Apocopé", ar: "الْمَجْزُومُ", aide: "Après لَمْ (ne… pas, au passé) et لَا de la défense : la dernière lettre prend un soukoun (ou la voyelle longue tombe).", particule: "لَمْ" },
  imperatif: { nom: "Impératif", ar: "الْأَمْرُ", aide: "L'ordre, à la deuxième personne : on part de l'apocopé, on ôte le préfixe, et on ajoute un alif d'appui si le mot commencerait par un soukoun." },
  "passif-accompli": { nom: "Passif accompli", ar: "الْمَاضِي الْمَجْهُولُ", aide: "« Il a été écrit » : la première voyelle devient damma, l'avant-dernière kasra." },
  "passif-inaccompli": { nom: "Passif inaccompli", ar: "الْمُضَارِعُ الْمَجْهُولُ", aide: "« Il est écrit » : le préfixe prend une damma, l'avant-dernière voyelle devient fatha." },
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
  10: { moule: "اِسْتَفْعَلَ", idee: "Demander, chercher à obtenir, considérer comme (اِسْتَخْدَمَ utiliser, اِسْتَقْبَلَ accueillir)." },
};

export const FAMILLES: Record<Famille, { nom: string; singulier: string; idee: string }> = {
  sain: { nom: "Les verbes sains", singulier: "verbe sain", idee: "Trois consonnes solides : le modèle de toutes les conjugaisons." },
  derive: { nom: "Les formes dérivées", singulier: "forme dérivée", idee: "La même racine dans un moule (formes II à X) : un nouveau sens, une conjugaison régulière." },
  assimile: { nom: "Les assimilés", singulier: "verbe assimilé", idee: "La racine commence par و : il disparaît à l'inaccompli (وَصَلَ → يَصِلُ)." },
  creux: { nom: "Les creux", singulier: "verbe creux", idee: "La lettre du milieu est faible : voyelle longue devant une voyelle, brève devant un soukoun (قَالَ → قُلْتُ, يَقُولُ → لَمْ يَقُلْ)." },
  defectueux: { nom: "Les défectueux", singulier: "verbe défectueux", idee: "La dernière lettre est faible : elle change avec la terminaison (دَعَا → دَعَوْتُ, يَرْمِي → لَمْ يَرْمِ)." },
  sourd: { nom: "Les sourds", singulier: "verbe sourd", idee: "Les deux dernières lettres sont les mêmes : elles fusionnent (مَدَّ), et se séparent devant un soukoun (مَدَدْتُ)." },
};

const v = (racine: string, forme: Forme, famille: Famille, sens: string, o: Partial<Verbe> = {}): Verbe => ({ racine: [...racine] as [string, string, string], forme, famille, sens, ...o });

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
  // Assimilés (و initial)
  v("وصل", 1, "assimile", "arriver", { passe: "a", present: "i" }),
  v("وجد", 1, "assimile", "trouver", { passe: "a", present: "i", transitif: true }),
  v("وعد", 1, "assimile", "promettre", { passe: "a", present: "i", transitif: true }),
  v("وقف", 1, "assimile", "s'arrêter, se tenir debout", { passe: "a", present: "i" }),
  v("وضع", 1, "assimile", "poser, mettre", { passe: "a", present: "a", transitif: true }),
  // Creux : passe = voyelle brève de l'accompli devant soukoun ; present = voyelle de l'inaccompli
  v("قول", 1, "creux", "dire", { passe: "u", present: "u" }),
  v("كون", 1, "creux", "être", { passe: "u", present: "u" }),
  v("زور", 1, "creux", "rendre visite", { passe: "u", present: "u" }),
  v("عود", 1, "creux", "revenir", { passe: "u", present: "u" }),
  v("صوم", 1, "creux", "jeûner", { passe: "u", present: "u" }),
  v("بيع", 1, "creux", "vendre", { passe: "i", present: "i" }),
  v("سير", 1, "creux", "marcher, avancer", { passe: "i", present: "i" }),
  v("طير", 1, "creux", "voler (dans l'air)", { passe: "i", present: "i" }),
  v("نوم", 1, "creux", "dormir", { passe: "i", present: "a" }),
  v("خوف", 1, "creux", "avoir peur", { passe: "i", present: "a" }),
  // Défectueux
  v("دعو", 1, "defectueux", "appeler, invoquer", { finale: "aw", present: "u" }),
  v("مشي", 1, "defectueux", "marcher", { finale: "ay", present: "i" }),
  v("بني", 1, "defectueux", "construire", { finale: "ay", present: "i" }),
  v("رمي", 1, "defectueux", "jeter, lancer", { finale: "ay", present: "i" }),
  v("سعي", 1, "defectueux", "s'efforcer", { finale: "ay", present: "a" }),
  v("نسي", 1, "defectueux", "oublier", { finale: "iy", present: "a" }),
  v("بقي", 1, "defectueux", "rester", { finale: "iy", present: "a" }),
  v("لقي", 1, "defectueux", "rencontrer", { finale: "iy", present: "a" }),
  // Sourds : passe = voyelle qui sépare les deux lettres devant soukoun
  v("مدد", 1, "sourd", "tendre, étendre", { passe: "a", present: "u" }),
  v("ردد", 1, "sourd", "répondre, rendre", { passe: "a", present: "u" }),
  v("دلل", 1, "sourd", "indiquer, guider", { passe: "a", present: "u" }),
  v("ظنن", 1, "sourd", "penser, supposer", { passe: "a", present: "u" }),
  v("فرر", 1, "sourd", "fuir", { passe: "a", present: "i" }),
];

/** L'identifiant d'un verbe (sa racine et sa forme). */
export const idVerbe = (x: Verbe) => `${x.racine.join("")}-${x.forme}`;

/* ---------- La fabrique ---------- */

const nfc = (m: Morceaux): Morceaux => ({ prefixe: m.prefixe.normalize("NFC"), radical: m.radical.normalize("NFC"), terminaison: m.terminaison.normalize("NFC"), particule: m.particule });
const M = (prefixe: string, radical: string, terminaison: string): Morceaux => nfc({ prefixe, radical, terminaison });

/** Le radical de l'accompli sans la voyelle de sa dernière lettre (le verbe sain et dérivé). */
function radicalAccompli(x: Verbe, passif = false): string {
  const [f, a, l] = x.racine;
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
      return passif ? "ا" + U + f + S + "ت" + U + a + I + l : "ا" + I + f + S + "ت" + A + a + A + l;
    case 10:
      return passif ? "ا" + U + "س" + S + "ت" + U + f + S + a + I + l : "ا" + I + "س" + S + "ت" + A + f + S + a + A + l;
  }
}

/** Le radical de l'inaccompli sans la voyelle de sa dernière lettre, et la voyelle du préfixe. */
function radicalInaccompli(x: Verbe, passif = false): { radical: string; voyellePrefixe: string } {
  const [f, a, l] = x.racine;
  const pv = passif ? U : A;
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
      return { radical: f + S + "ت" + A + a + (passif ? A : I) + l, voyellePrefixe: pv };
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
function inaccompliRegulier(radical: string, voyellePrefixe: string, p: Personne, mode: "indicatif" | "subjonctif" | "apocope"): Morceaux {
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

/** L'alif d'appui de l'impératif (forme I saine : sa voyelle suit celle de l'inaccompli). */
function appuiImperatif(x: Verbe): string {
  switch (x.forme) {
    case 1:
      return x.present === "u" ? "اُ" : "اِ";
    case 4:
      return "أَ";
    case 7:
    case 8:
    case 10:
      return "اِ";
    default:
      return "";
  }
}

/* ---------- Les familles faibles ---------- */

function assimile(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const [, a, l] = x.racine;
  if (temps === "accompli") return accompliRegulier(radicalAccompli(x), p);
  // Le و tombe : يَصِلُ, يَضَعُ ; l'impératif n'a pas besoin d'appui (صِلْ, ضَعْ).
  const radical = a + V[x.present ?? "i"] + l;
  const mode = temps === "inaccompli" ? "indicatif" : temps === "subjonctif" ? "subjonctif" : "apocope";
  const f = inaccompliRegulier(radical, A, p, mode);
  return temps === "imperatif" ? imperatifDe(f, "") : f;
}

function creux(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const [f, , l] = x.racine;
  const pv = x.present ?? "u";
  if (temps === "accompli") {
    // Devant une voyelle : قَالَ ; devant un soukoun : قُلْتُ (la voyelle brève de la famille).
    const long = f + A + "ا" + l;
    const bref = f + V[x.passe ?? "u"] + l;
    const r = accompliRegulier(long, p);
    return ["3ms", "3fs", "3md", "3fd", "3mp"].includes(p) ? r : accompliRegulier(bref, p);
  }
  const long = f + V[pv] + LONGUE[pv] + l;
  const bref = f + V[pv] + l;
  const mode = temps === "inaccompli" ? "indicatif" : temps === "subjonctif" ? "subjonctif" : "apocope";
  // La voyelle longue reste tant que la dernière lettre porte une voyelle ; elle tombe devant un soukoun.
  const sansVoyelle = classe(p) === "fp" || (classe(p) === "sing" && mode === "apocope");
  const r = inaccompliRegulier(sansVoyelle ? bref : long, A, p, mode);
  return temps === "imperatif" ? imperatifDe(r, "") : r;
}

function defectueux(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const [f, a] = x.racine;
  const fin = x.finale ?? "ay";
  if (temps === "accompli") {
    if (fin === "iy") {
      // نَسِيَ : la kasra et le yāʾ restent, sauf devant le wāw du pluriel (نَسُوا).
      const base = f + A + a + I;
      const sorties: Record<Personne, [string, string]> = {
        "3ms": [base + "يَ", ""],
        "3fs": [base + "يَ", "تْ"],
        "3md": [base + "يَ", "ا"],
        "3fd": [base + "يَ", "تَا"],
        "3mp": [f + A + a + U, "وا"],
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
    const base = f + A + a + A;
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
  const pv = x.present ?? "i";
  const tige = f + S + a; // دْعـ, رْمـ, نْسـ
  const pre = prefixe(p) + A;
  const c = classe(p);
  const mode = temps === "inaccompli" ? "indicatif" : temps === "subjonctif" ? "subjonctif" : "apocope";
  let r: Morceaux;
  if (pv === "u") {
    // يَدْعُو
    if (c === "sing") r = mode === "indicatif" ? M(pre, tige + U, "و") : mode === "subjonctif" ? M(pre, tige + U, "وَ") : M(pre, tige + U, "");
    else if (c === "2fs") r = M(pre, tige + I, mode === "indicatif" ? "ينَ" : "ي");
    else if (c === "duel") r = M(pre, tige + U, mode === "indicatif" ? "وَانِ" : "وَا");
    else if (c === "mp") r = M(pre, tige + U, mode === "indicatif" ? "ونَ" : "وا");
    else r = M(pre, tige + U, "ونَ");
  } else if (pv === "i") {
    // يَرْمِي
    if (c === "sing") r = mode === "indicatif" ? M(pre, tige + I, "ي") : mode === "subjonctif" ? M(pre, tige + I, "يَ") : M(pre, tige + I, "");
    else if (c === "2fs") r = M(pre, tige + I, mode === "indicatif" ? "ينَ" : "ي");
    else if (c === "duel") r = M(pre, tige + I, mode === "indicatif" ? "يَانِ" : "يَا");
    else if (c === "mp") r = M(pre, tige + U, mode === "indicatif" ? "ونَ" : "وا");
    else r = M(pre, tige + I, "ينَ");
  } else {
    // يَنْسَى
    if (c === "sing") r = mode === "apocope" ? M(pre, tige + A, "") : M(pre, tige + A, "ى");
    else if (c === "2fs") r = M(pre, tige + A, mode === "indicatif" ? "يْنَ" : "يْ");
    else if (c === "duel") r = M(pre, tige + A, mode === "indicatif" ? "يَانِ" : "يَا");
    else if (c === "mp") r = M(pre, tige + A, mode === "indicatif" ? "وْنَ" : "وْا");
    else r = M(pre, tige + A, "يْنَ");
  }
  return temps === "imperatif" ? imperatifDe(r, pv === "u" ? "اُ" : "اِ") : r;
}

function sourd(x: Verbe, temps: Temps, p: Personne): Morceaux {
  const [f, a] = x.racine;
  const pv = x.present ?? "u";
  if (temps === "accompli") {
    // مَدَّ (fusion) devant une voyelle ; مَدَدْتُ (séparées) devant un soukoun.
    const fusion = f + A + a + SH;
    const separe = f + A + a + V[x.passe ?? "a"] + a;
    return ["3ms", "3fs", "3md", "3fd", "3mp"].includes(p) ? accompliRegulier(fusion, p) : accompliRegulier(separe, p);
  }
  const fusion = f + V[pv] + a + SH; // مُدّ
  const separe = f + S + a + V[pv] + a; // مْدُد
  const mode = temps === "inaccompli" ? "indicatif" : temps === "subjonctif" ? "subjonctif" : "apocope";
  const c = classe(p);
  if (c === "fp") {
    const r = inaccompliRegulier(separe, A, p, mode);
    return temps === "imperatif" ? imperatifDe(r, pv === "u" ? "اُ" : "اِ") : r;
  }
  // L'apocopé usuel garde la fusion avec une fatha (لَمْ يَمُدَّ), comme le subjonctif.
  const r = inaccompliRegulier(fusion, A, p, mode === "apocope" ? "subjonctif" : mode);
  return temps === "imperatif" ? imperatifDe(r, "") : r;
}

/* ---------- Le conjugueur ---------- */

/** Les temps qu'un verbe propose (le passif : verbes sains et dérivés transitifs). */
export function tempsDe(x: Verbe): Temps[] {
  const base: Temps[] = ["accompli", "inaccompli", "subjonctif", "apocope", "imperatif"];
  return x.transitif && (x.famille === "sain" || x.famille === "derive") ? [...base, "passif-accompli", "passif-inaccompli"] : base;
}

/** Les personnes d'un temps (l'impératif n'a que la deuxième personne). */
export const personnesDe = (temps: Temps) => (temps === "imperatif" ? PERSONNES.filter((p) => PERSONNES_IMPERATIF.includes(p.id)) : PERSONNES);

/** La forme d'un verbe, à un temps et une personne, en morceaux colorables. */
export function conjuguer(x: Verbe, temps: Temps, p: Personne): Morceaux {
  if (temps === "imperatif" && !PERSONNES_IMPERATIF.includes(p)) throw new Error("L'impératif n'existe qu'à la deuxième personne.");
  let r: Morceaux;
  if (x.famille === "assimile") r = assimile(x, temps, p);
  else if (x.famille === "creux") r = creux(x, temps, p);
  else if (x.famille === "defectueux") r = defectueux(x, temps, p);
  else if (x.famille === "sourd") r = sourd(x, temps, p);
  else if (temps === "accompli" || temps === "passif-accompli") r = accompliRegulier(radicalAccompli(x, temps === "passif-accompli"), p);
  else {
    const { radical, voyellePrefixe } = radicalInaccompli(x, temps === "passif-inaccompli");
    const mode = temps === "subjonctif" ? "subjonctif" : temps === "apocope" || temps === "imperatif" ? "apocope" : "indicatif";
    r = inaccompliRegulier(radical, voyellePrefixe, p, mode);
    if (temps === "imperatif") r = imperatifDe(r, appuiImperatif(x));
  }
  // Le subjonctif et l'apocopé se montrent avec leur particule (لَنْ يَكْتُبَ, لَمْ يَكْتُبْ).
  const particule = NOMS_TEMPS[temps].particule;
  return particule ? { ...r, particule } : r;
}

/** La forme écrite d'un seul tenant. */
export const ecrite = (m: Morceaux) => `${m.prefixe}${m.radical}${m.terminaison}`;

/** Le verbe tel qu'on le cite : l'accompli et l'inaccompli à la 3e personne (كَتَبَ يَكْتُبُ). */
export const citation = (x: Verbe) => ({ accompli: ecrite(conjuguer(x, "accompli", "3ms")), inaccompli: ecrite(conjuguer(x, "inaccompli", "3ms")) });

/** L'autre apocopé du verbe sourd, les deux lettres séparées (لَمْ يَمْدُدْ), à la 3e personne. */
export function apocopeSepare(x: Verbe): string {
  const [f, a] = x.racine;
  return `يَ${f}${S}${a}${V[x.present ?? "u"]}${a}${S}`.normalize("NFC");
}
