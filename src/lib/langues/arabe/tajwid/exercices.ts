/*
 * Les exercices du tajwīd : les questions d'une séance (tirées de la banque d'exemples et des leçons),
 * l'explication de chaque exemple, et la bonne réponse, que le serveur recalcule pour compter les points.
 * Identifiants (pour les points) : « ar:tajwid:<sorte>:<n° de l'exemple> », « ar:tajwid:q:<leçon>:<n° de la question> ».
 */
import type { LeconTajwid, QuestionTajwid, SorteExercice } from "./lecons";
import { grappes, type IdRegle, REGLES, TANWIN_A, TANWIN_I, TANWIN_U } from "./moteur";

export type ExempleTajwid = {
  r: IdRegle;
  s: number;
  v: number;
  t: string;
  m: number;
  d: number;
  a: number;
  f: 0 | 1;
  l?: string;
  n?: string;
  p: string;
  k: [number, number, number, number][];
};
export type BanqueTajwid = { source: string; regles: IdRegle[]; exemples: ExempleTajwid[]; recitation: [number, number, string][] };

/* ---------- Le nom des lettres ---------- */

const NOMS: Record<string, string> = {
  ء: "hamza", أ: "hamza", إ: "hamza", ؤ: "hamza", ئ: "hamza", ا: "alif", ب: "bāʾ", ت: "tāʾ", ث: "thāʾ", ج: "jīm", ح: "ḥāʾ", خ: "khāʾ", د: "dāl", ذ: "dhāl", ر: "rāʾ", ز: "zāy",
  س: "sīn", ش: "shīn", ص: "ṣād", ض: "ḍād", ط: "ṭāʾ", ظ: "ẓāʾ", ع: "ʿayn", غ: "ghayn", ف: "fāʾ", ق: "qāf", ك: "kāf", ل: "lām", م: "mīm", ن: "nūn", ه: "hāʾ", و: "wāw", ي: "yāʾ", ى: "yāʾ",
};
export const nomLettre = (l?: string) => (l ? (NOMS[l] ?? l) : "");
const lettre = (l?: string) => (l ? `« ${l} » (${nomLettre(l)})` : "la lettre suivante");
const LOURDES = new Set([..."خصضغطقظ"]);

/** Les grappes du mot marqué d'un exemple. */
export const motMarque = (ex: ExempleTajwid) => grappes(ex.t.split(" ")[ex.m] ?? "");

/* ---------- L'explication d'un exemple ---------- */

const RA: Record<string, string> = {
  imala: "Le rāʾ de l'imāla (« majrēhā ») est léger.",
  "voyelle-a": "Le rāʾ porte une fatha : il est lourd.",
  "voyelle-u": "Le rāʾ porte une damma : il est lourd.",
  "voyelle-i": "Le rāʾ porte une kasra : il est léger.",
  "arret-ya": "À l'arrêt, le rāʾ devient sākin ; un yāʾ sākin le précède : il est léger.",
  "arret-long-a": "À l'arrêt, le rāʾ devient sākin ; un « ā » le précède : il est lourd.",
  "arret-long-u": "À l'arrêt, le rāʾ devient sākin ; un « ū » le précède : il est lourd.",
  wasl: "Le rāʾ sākin suit la kasra de l'alif de liaison, qui n'est pas d'origine : il est lourd.",
  istila: "Le rāʾ sākin suit une kasra, mais une lettre lourde le suit dans le mot : il reste lourd.",
  "sakin-a": "Le rāʾ sākin suit une fatha : il est lourd.",
  "sakin-u": "Le rāʾ sākin suit une damma : il est lourd.",
  "sakin-i": "Le rāʾ sākin suit une kasra d'origine, dans le même mot : il est léger.",
  "arret-a": "À l'arrêt, le rāʾ devient sākin ; la lettre d'avant porte une fatha : il est lourd.",
  "arret-u": "À l'arrêt, le rāʾ devient sākin ; la lettre d'avant porte une damma : il est lourd.",
  "arret-i": "À l'arrêt, le rāʾ devient sākin ; la lettre d'avant porte une kasra : il est léger.",
  "arret-sakin-a": "À l'arrêt, le rāʾ devient sākin ; la lettre sākina d'avant est précédée d'une fatha : il est lourd.",
  "arret-sakin-u": "À l'arrêt, le rāʾ devient sākin ; la lettre sākina d'avant est précédée d'une damma : il est lourd.",
  "arret-sakin-i": "À l'arrêt, le rāʾ devient sākin ; la lettre sākina d'avant est précédée d'une kasra : il est léger.",
};
const ALLAH: Record<string, string> = {
  debut: "On commence par le nom d'Allah (l'alif de liaison se dit « a ») : le lām est lourd.",
  a: "Une fatha précède le nom d'Allah : son lām est lourd.",
  u: "Une damma précède le nom d'Allah : son lām est lourd.",
  i: "Une kasra précède le nom d'Allah : son lām est léger.",
  tanwin: "Le tanwīn d'avant prend une kasra pour enchaîner (« …ni llāh ») : le lām est léger.",
  "long-a": "Un « ā » précède le nom d'Allah : son lām est lourd.",
  "long-u": "Un « ū » précède le nom d'Allah : son lām est lourd.",
  "long-i": "Un « ī » précède le nom d'Allah (il s'écourte en « i ») : son lām est léger.",
};

/** Pourquoi la règle s'applique à cet exemple, en une ou deux phrases. */
export function expliquer(ex: ExempleTajwid): string {
  const g = motMarque(ex)[ex.d];
  const tanwin = !!g && [TANWIN_A, TANWIN_U, TANWIN_I].some((t) => g.m.includes(t));
  const sujet = tanwin ? "Le tanwīn" : "Le nūn sākin";
  const l = ex.l;
  switch (ex.r) {
    case "izhar-halqi":
      return `${sujet} est suivi de ${lettre(l)}, une lettre de la gorge : le nūn se prononce clairement, sans prolonger la ghunna.`;
    case "idgham-ghunna":
      return `${sujet} est suivi de ${lettre(l)} au début du mot suivant : il s'y fond, avec une ghunna de 2 temps.`;
    case "idgham-sans-ghunna":
      return `${sujet} est suivi de ${lettre(l)} au début du mot suivant : il s'y fond entièrement, sans ghunna.`;
    case "iqlab":
      return `${sujet} est suivi d'un bāʾ : il devient un mīm caché, lèvres à peine jointes, avec une ghunna de 2 temps.`;
    case "ikhfa":
      return `${sujet} est suivi de ${lettre(l)}, une des quinze lettres de l'ikhfāʾ : il se cache dans une ghunna de 2 temps${l && LOURDES.has(l) ? ", lourde devant cette lettre lourde" : ""}.`;
    case "izhar-mutlaq":
      return `Le nūn sākin et ${lettre(l)} sont dans le même mot : le nūn se prononce clairement (iẓhār muṭlaq).`;
    case "tanwin-liaison":
      return "Le mot suivant commence par un alif de liaison : le nūn du tanwīn prend une kasra pour enchaîner.";
    case "ikhfa-shafawi":
      return "Le mīm sākin est suivi d'un bāʾ : les lèvres se touchent à peine, avec une ghunna de 2 temps.";
    case "idgham-shafawi":
      return "Le mīm sākin est suivi d'un autre mīm : ils se fondent en un mīm doublé, avec une ghunna de 2 temps.";
    case "izhar-shafawi":
      return `Le mīm sākin est suivi de ${lettre(l)} : on le prononce clairement${l === "و" || l === "ف" ? ", en veillant à ne pas le cacher devant cette lettre des lèvres" : ""}.`;
    case "ghunna":
      return `Le ${g?.l === "م" ? "mīm" : "nūn"} porte la chadda : on tient la ghunna 2 temps.`;
    case "lam-qamariyya":
      return `${lettre(l)} est une lettre lunaire : le lām de l'article se prononce.`;
    case "lam-shamsiyya":
      return `${lettre(l)} est une lettre solaire : le lām de l'article se tait et la lettre se double.`;
    case "qalqala-sughra":
      return `${lettre(g?.l)} est une lettre de la qalqala (قُطْبُ جَدٍ) sans voyelle : un léger rebond.`;
    case "qalqala-kubra":
      return `On s'arrête sur ${lettre(g?.l)}, lettre de la qalqala : le rebond est plus net (qalqala kubrā).`;
    case "madd-tabii":
      return "Une voyelle longue, sans hamza ni soukoun après elle : madd naturel, 2 temps.";
    case "madd-badal":
      return "La hamza vient avant la voyelle longue : madd badal, 2 temps.";
    case "madd-iwad":
      return "On s'arrête sur un tanwīn fatha : il devient un « ā » de 2 temps (madd ʿiwaḍ).";
    case "madd-sila-sughra":
      return "Le pronom « hu / hi », entre deux lettres voyellées, s'allonge en « hū / hī » : 2 temps.";
    case "madd-sila-kubra":
      return "La ṣila du pronom est suivie d'une hamza au début du mot suivant : 4 ou 5 temps.";
    case "madd-muttasil":
      return "La hamza suit la voyelle longue dans le même mot : madd muttaṣil, 4 ou 5 temps (obligatoire).";
    case "madd-munfasil":
      return "La voyelle longue finit le mot et le suivant commence par une hamza : madd munfaṣil, 4 ou 5 temps.";
    case "madd-lazim-muthaqqal":
      return "La voyelle longue est suivie d'une lettre doublée dans le même mot : madd lāzim, 6 temps.";
    case "madd-lazim-mukhaffaf":
      return "La voyelle longue est suivie d'un soukoun d'origine : madd lāzim, 6 temps.";
    case "madd-arid":
      return "On s'arrête sur la lettre qui suit la voyelle longue : madd ʿāriḍ, 2, 4 ou 6 temps.";
    case "madd-lin":
      return "Un wāw ou un yāʾ sākin après une fatha, juste avant la lettre de l'arrêt : madd līn, 2, 4 ou 6 temps.";
    case "madd-lazim-harfi":
      return `Le nom de la lettre, « ${ex.n} », a trois lettres avec une voyelle longue au milieu : 6 temps.`;
    case "madd-lin-lazim":
      return "« ʿayn » se dit avec un yāʾ de līn : 4 ou 6 temps, 6 de préférence (la Shāṭibiyya : « وَالطُّولُ فُضِّلَا »), et la même durée dans les deux sourates.";
    case "madd-harfi-tabii":
      return `Le nom de la lettre, « ${ex.n} », n'a que deux lettres : 2 temps.`;
    case "voyelle-ecourtee":
      return "La voyelle longue finit le mot, et le suivant commence par un alif de liaison : elle redevient brève.";
    case "ra-lourd":
    case "ra-leger":
      return RA[ex.n ?? ""] ?? (ex.r === "ra-lourd" ? "Le rāʾ est lourd." : "Le rāʾ est léger.");
    case "allah-lourd":
    case "allah-leger":
      return ALLAH[ex.n ?? ""] ?? (ex.r === "allah-lourd" ? "Le lām d'Allah est lourd." : "Le lām d'Allah est léger.");
    case "idgham-mithlayn":
      return `Deux lettres identiques se suivent, la première sans voyelle : elles se fondent en une lettre doublée (idghām de deux lettres identiques).`;
    case "idgham-mutajanisayn":
      return `${lettre(g?.l)} et ${lettre(l)} sortent du même point : la première se fond dans la seconde${g?.l === "ط" && l === "ت" ? ", en gardant son poids (fusion incomplète)" : ""}.`;
    case "idgham-mutaqaribayn":
      return `${lettre(g?.l)} et ${lettre(l)} sortent de points voisins : la première se fond dans la seconde.`;
    case "lettre-muette":
      return "Cette lettre s'écrit mais ne se prononce pas (le petit zéro au-dessus le signale).";
    case "wasl-muet":
      return "Au milieu de la récitation, l'alif de liaison se tait : on enchaîne avec la voyelle d'avant.";
    case "wasl-debut":
      return ex.n === "a"
        ? "On commence par l'alif de liaison de l'article : il se dit « a »."
        : ex.n === "u"
          ? "On commence par un alif de liaison ; la troisième lettre du verbe a une damma d'origine : il se dit « u »."
          : "On commence par un alif de liaison : il se dit « i ».";
    case "sakta":
      return "Une des pauses brèves de Ḥafṣ : on s'arrête 2 temps sans reprendre son souffle, puis on continue.";
  }
}

/* ---------- Les questions d'une séance ---------- */

export type QuestionSeance =
  | { sorte: "regle"; id: string; ex: ExempleTajwid; options: string[]; bonne: string }
  | { sorte: "temps"; id: string; ex: ExempleTajwid; options: string[]; bonne: string }
  | { sorte: "lourd"; id: string; ex: ExempleTajwid; options: string[]; bonne: string }
  | { sorte: "lunaire"; id: string; ex: ExempleTajwid; options: string[]; bonne: string }
  | { sorte: "lis"; id: string; ex?: ExempleTajwid; verset?: [number, number, string] }
  | { sorte: "qcm"; id: string; question: QuestionTajwid; options: string[]; bonne: string };

export const DUREES = ["2", "4 ou 5", "6", "2, 4 ou 6"];
export const LOURD = "Lourd (tafkhīm)";
export const LEGER = "Léger (tarqīq)";
export const LUNAIRE = "Lunaire : le lām se prononce";
export const SOLAIRE = "Solaire : le lām se tait, la lettre se double";

/** La bonne réponse d'une question tirée d'un exemple (la même pour le navigateur et le serveur). */
export function bonneReponse(sorte: "regle" | "temps" | "lourd" | "lunaire", ex: ExempleTajwid): string {
  if (sorte === "regle") return REGLES[ex.r].nom;
  if (sorte === "temps") return REGLES[ex.r].temps ?? "2";
  if (sorte === "lourd") return ex.r.endsWith("lourd") ? LOURD : LEGER;
  return ex.r === "lam-qamariyya" ? LUNAIRE : SOLAIRE;
}

const melanger = <T>(t: T[], h: () => number) => {
  const x = [...t];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(h() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};

/** Les dix questions d'une séance : des exemples variés des règles de la leçon, et ses questions écrites. */
export function seance(lecon: LeconTajwid, banque: BanqueTajwid, h: () => number): QuestionSeance[] {
  const qs: QuestionSeance[] = [];
  const ecrites = melanger(
    lecon.questions.map((q, k) => ({ q, k })),
    h,
  ).slice(0, lecon.regles.length ? 3 : 10);
  for (const { q, k } of ecrites) qs.push({ sorte: "qcm", id: `ar:tajwid:q:${lecon.id}:${k}`, question: q, options: melanger(q.options, h), bonne: q.options[q.bonne] });

  if (lecon.id === "reciter") {
    const versets = melanger(banque.recitation, h).slice(0, 10 - qs.length);
    for (const v of versets) qs.push({ sorte: "lis", id: `ar:tajwid:v:${v[0]}:${v[1]}`, verset: v });
    return melanger(qs, h);
  }
  // Les exemples des règles de la leçon, chaque règle à son tour.
  const parRegle = lecon.regles.map((r) => melanger(banque.exemples.map((ex, i) => ({ ex, i })).filter((x) => x.ex.r === r), h));
  const pris: { ex: ExempleTajwid; i: number }[] = [];
  for (let tour = 0; qs.length + pris.length < 10 && parRegle.some((l) => l.length > tour); tour++)
    for (const l of melanger(parRegle, h)) if (l[tour] && qs.length + pris.length < 10) pris.push(l[tour]);

  const nomsLecon = [...new Set(lecon.regles.map((r) => REGLES[r].nom))];
  pris.forEach(({ ex, i }, n) => {
    // Les sortes d'exercices de la leçon, à tour de rôle ; « lis » une fois sur quatre.
    const sortes = lecon.sortes.filter((s) => s !== "lis");
    let sorte: SorteExercice = lecon.sortes.includes("lis") && (n % 4 === 3 || !sortes.length) ? "lis" : sortes[n % Math.max(1, sortes.length)];
    // Une règle sans durée (voyelle écourtée) ne se demande pas en temps.
    if (sorte === "temps" && !REGLES[ex.r].temps) sorte = lecon.sortes.includes("regle") ? "regle" : "lis";
    if (sorte === "lis") return void qs.push({ sorte: "lis", id: `ar:tajwid:lis:${i}`, ex });
    const bonne = bonneReponse(sorte, ex);
    let options: string[];
    if (sorte === "regle") options = [bonne, ...melanger(nomsLecon.filter((x) => x !== bonne), h).slice(0, 3)];
    else if (sorte === "temps") options = [...new Set([bonne, ...DUREES])];
    else if (sorte === "lourd") options = [LOURD, LEGER];
    else options = [LUNAIRE, SOLAIRE];
    qs.push({ sorte, id: `ar:tajwid:${sorte}:${i}`, ex, options: sorte === "regle" ? melanger(options, h) : options, bonne });
  });
  return melanger(qs, h);
}
