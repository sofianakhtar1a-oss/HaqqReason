/*
 * « Apprendre à lire » : la méthode de lecture de l'arabe, pas à pas, de la première syllabe à la
 * lecture sans voyelles. Chaque étape apporte une seule notion (une voyelle, le soukoun, la chadda,
 * l'article…), avec ses explications, ses exemples et un entraînement fabriqué à la demande :
 * des syllabes et des mots inventés au début (ils n'ont pas besoin d'avoir un sens : on apprend à
 * déchiffrer), puis de vrais mots du vocabulaire, choisis pour ne contenir que ce que l'élève sait lire.
 *
 * Les outils de lecture : découper un mot vocalisé en lettres (grappes), en syllabes, et le
 * translittérer (avec ou sans la voyelle de la fin, à la pause).
 */
import type { Entree } from "../types";
import { sansHarakat } from "./ecriture";

/* ---------- Les grappes : une lettre et ses signes ---------- */

const MARQUE = /[ً-ٰٟ]/;
export const FATHA = "َ";
export const DAMMA = "ُ";
export const KASRA = "ِ";
export const SOUKOUN = "ْ";
export const CHADDA = "ّ";
export const TANWIN_A = "ً";
export const TANWIN_U = "ٌ";
export const TANWIN_I = "ٍ";
export const ALIF_SUSCRIT = "ٰ";

export type Grappe = { lettre: string; signes: string };

/** Les lettres d'un mot, chacune avec ses signes (harakat, chadda, soukoun, tanwīn). */
export function grappes(mot: string): Grappe[] {
  const sortie: Grappe[] = [];
  for (const c of mot.normalize("NFC")) {
    if (MARQUE.test(c) && sortie.length) sortie[sortie.length - 1].signes += c;
    else sortie.push({ lettre: c, signes: "" });
  }
  return sortie;
}

const LATIN: Record<string, string> = {
  ب: "b", ت: "t", ث: "th", ج: "j", ح: "ḥ", خ: "kh", د: "d", ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh", ص: "ṣ", ض: "ḍ", ط: "ṭ", ظ: "ẓ",
  ع: "ʿ", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", و: "w", ي: "y", ء: "ʾ", أ: "ʾ", إ: "ʾ", ؤ: "ʾ", ئ: "ʾ", ة: "t",
};
/** Les lettres solaires : après l'article, le lām s'efface et la lettre se double. */
const SOLAIRES = new Set([..."تثدذرزسشصضطظلن"]);

function voyelleDe(signes: string): "a" | "i" | "u" | "an" | "in" | "un" | "ā" | "" {
  if (signes.includes(TANWIN_A)) return "an";
  if (signes.includes(TANWIN_I)) return "in";
  if (signes.includes(TANWIN_U)) return "un";
  if (signes.includes(FATHA)) return "a";
  if (signes.includes(KASRA)) return "i";
  if (signes.includes(DAMMA)) return "u";
  if (signes.includes(ALIF_SUSCRIT)) return "ā";
  return "";
}

/**
 * L'article collé à une particule : وَالْ, فَالْ (et, alors), بِالْ (avec), كَالْ (comme), وَبِالْ…, et لِلْ
 * (pour), qui perd même son alif à l'écrit. Renvoie l'indice du lām de l'article, sinon -1. L'alif se
 * tait (on enchaîne avec la voyelle de la particule) et le lām s'efface devant une lettre solaire.
 */
function lamInterne(g: Grappe[]): number {
  const breve = (i: number, lettres: string, v: string) => !!g[i] && lettres.includes(g[i].lettre) && voyelleDe(g[i].signes) === v && !g[i].signes.includes(CHADDA);
  const lam = (i: number) => {
    const l = g[i];
    const suite = g[i + 1];
    if (!l || l.lettre !== "ل" || !suite || voyelleDe(l.signes) || l.signes.includes(CHADDA)) return false;
    // Un vrai article : lām au soukoun devant une lunaire, ou lām nu devant une solaire doublée (pas كَالْسِيُومٌ « kālsiyūm »).
    return l.signes.includes(SOUKOUN) ? !SOLAIRES.has(suite.lettre) : SOLAIRES.has(suite.lettre) && suite.signes.includes(CHADDA);
  };
  const alif = (i: number) => g[i]?.lettre === "ا" && !voyelleDe(g[i].signes);
  const k = breve(0, "وف", "a") ? 1 : 0;
  if (breve(k, "ب", "i") || breve(k, "ك", "a")) return alif(k + 1) && lam(k + 2) ? k + 2 : -1;
  if (breve(k, "ل", "i")) return lam(k + 1) ? k + 1 : -1;
  return k === 1 && alif(1) && lam(2) ? 2 : -1;
}

/** Le rôle de chaque grappe d'un mot : une consonne qui se prononce, une voyelle longue, une lettre muette. */
type Role = { sorte: "consonne" | "longue" | "muette"; latin: string; voyelle: string; double: boolean };

function roles(g: Grappe[], debutDePhrase: boolean): Role[] {
  const r: Role[] = [];
  const article = g.length > 2 && g[0].lettre === "ا" && g[1].lettre === "ل" && !voyelleDe(g[0].signes);
  const interne = article ? -1 : lamInterne(g);
  for (let i = 0; i < g.length; i++) {
    const { lettre, signes } = g[i];
    const v = voyelleDe(signes);
    const avant = r[i - 1];
    const voyelleAvant = i > 0 ? voyelleDe(g[i - 1].signes) : "";
    const double = signes.includes(CHADDA);
    // L'article : l'alif de liaison (prononcé « a » en début de phrase), puis le lām (muet devant une solaire).
    if (article && i === 0) {
      r.push({ sorte: debutDePhrase ? "consonne" : "muette", latin: "", voyelle: debutDePhrase ? "a" : "", double: false });
      continue;
    }
    if (article && i === 1) {
      const solaire = g[2] && SOLAIRES.has(g[2].lettre) && g[2].signes.includes(CHADDA);
      r.push({ sorte: solaire ? "muette" : "consonne", latin: solaire ? "" : "l", voyelle: "", double: false });
      continue;
    }
    // L'article après une particule : l'alif se tait, le lām s'efface devant une solaire (وَالشَّمْسُ « wash-shamsu »).
    if (interne > 0 && i === interne - 1 && lettre === "ا") {
      r.push({ sorte: "muette", latin: "", voyelle: "", double: false });
      continue;
    }
    if (interne > 0 && i === interne) {
      const solaire = SOLAIRES.has(g[i + 1].lettre) && g[i + 1].signes.includes(CHADDA);
      r.push({ sorte: solaire ? "muette" : "consonne", latin: solaire ? "" : "l", voyelle: "", double: false });
      continue;
    }
    if (lettre === "ا") {
      if (i === 0 && v) r.push({ sorte: "consonne", latin: "", voyelle: debutDePhrase ? v : "", double: false });
      else if (i === 0 || (avant && avant.voyelle === "an") || voyelleAvant === "an") r.push({ sorte: "muette", latin: "", voyelle: "", double: false });
      else if (i === g.length - 1 && g[i - 1]?.lettre === "و" && avant?.sorte === "longue") r.push({ sorte: "muette", latin: "", voyelle: "", double: false });
      else r.push({ sorte: "longue", latin: "ā", voyelle: "", double: false });
      continue;
    }
    if (lettre === "آ") {
      r.push({ sorte: "consonne", latin: i === 0 ? "" : "ʾ", voyelle: "ā", double: false });
      continue;
    }
    if (lettre === "ى") {
      r.push(voyelleAvant === "an" ? { sorte: "muette", latin: "", voyelle: "", double: false } : { sorte: "longue", latin: "ā", voyelle: "", double: false });
      continue;
    }
    if ((lettre === "و" && voyelleAvant === "u") || (lettre === "ي" && voyelleAvant === "i")) {
      if (!signes) {
        r.push({ sorte: "longue", latin: lettre === "و" ? "ū" : "ī", voyelle: "", double: false });
        continue;
      }
    }
    if (lettre === "ة" && !v) {
      r.push({ sorte: "consonne", latin: "h", voyelle: "", double: false });
      continue;
    }
    const latin = LATIN[lettre];
    if (latin === undefined) {
      r.push({ sorte: "muette", latin: "", voyelle: "", double: false });
      continue;
    }
    // Pas de hamza écrite au tout début du mot (akala, islām).
    r.push({ sorte: "consonne", latin: i === 0 && "أإء".includes(lettre) ? "" : latin, voyelle: v, double });
  }
  return r;
}

/** La voyelle longue remplace la brève qui la précède (ba + ā → bā). */
const allonger = (s: string, longue: string) => s.replace(/[aiu]$/, "") + longue;

/** La translittération d'un mot (pause : sans la voyelle de la fin, la tāʾ marbūṭa en « a », le tanwīn « an » en « ā »). */
export function translitMot(mot: string, options: { debutDePhrase?: boolean; pause?: boolean } = {}): string {
  const g = grappes(mot.replace(/[^\u0621-\u064A\u064B-\u065F\u0670\u0671\u0622\u0623\u0625]/g, ""));
  const r = roles(g, options.debutDePhrase ?? true);
  const article = g.length > 2 && g[0].lettre === "ا" && g[1].lettre === "ل" && !voyelleDe(g[0].signes);
  const interne = article ? -1 : lamInterne(g);
  let s = "";
  r.forEach((x, i) => {
    if (x.sorte === "muette") return;
    if (interne > 0 && i === interne + 1) {
      // « wal-qamaru », « bil-qalami », « lil-bayti » ; devant une solaire : « wash-shamsu », « lin-nāsi ».
      if (r[interne].sorte === "muette") {
        s += `${x.latin}-${x.latin}${x.voyelle}`;
        return;
      }
      s += "-";
    }
    if (x.sorte === "longue") {
      s = allonger(s, x.latin);
      return;
    }
    if (article && i === 2) {
      // Devant une solaire, le lām s'efface et la lettre se double : « ash-shamsu » ; sinon « al-qamaru ».
      if (r[1].sorte === "muette") {
        s += `${x.latin}-${x.latin}${x.voyelle}`;
        return;
      }
      s += "-";
    }
    s += (x.double ? x.latin : "") + x.latin + x.voyelle;
  });
  if (options.pause) {
    // La dernière lettre prononcée décide : tanwīn « an » → « ā », tāʾ marbūṭa → « a », sinon la voyelle brève tombe.
    let k = r.length - 1;
    while (k > 0 && r[k].sorte === "muette") k--;
    const derniere = r[k];
    if (derniere?.sorte === "consonne") {
      if (g[k].lettre === "ة") s = s.replace(/t(un|in|an|u|i|a)$/, "");
      else if (derniere.voyelle === "an") s = s.replace(/an$/, "ā");
      else if (["un", "in", "u", "i", "a"].includes(derniere.voyelle)) s = s.slice(0, s.length - derniere.voyelle.length);
    }
  }
  return s;
}

/** La translittération d'une phrase vocalisée, mot à mot (l'article perd son « a » au milieu de la phrase). */
export function translitterer(texte: string, pause = false): string {
  const mots = texte.split(/\s+/).filter(Boolean);
  return mots.map((m, k) => translitMot(m, { debutDePhrase: k === 0, pause: pause && k === mots.length - 1 })).join(" ");
}

/** Une syllabe d'un mot : ses grappes et sa translittération. */
export type Syllabe = { ar: string; tr: string; voyelle: "a" | "i" | "u" | "" };

/**
 * Les syllabes d'un mot vocalisé : chaque consonne qui porte une voyelle ouvre une syllabe ; une
 * lettre sans voyelle (soukoun), une voyelle longue ou une lettre muette la ferme. Une lettre doublée
 * (chadda) ferme la syllabe d'avant et ouvre la suivante (mu-ḥam-ma-dun).
 */
export function syllabes(mot: string, debutDePhrase = true): Syllabe[] {
  const g = grappes(mot);
  const r = roles(g, debutDePhrase);
  const sortie: Syllabe[] = [];
  g.forEach((x, i) => {
    const role = r[i];
    const ouvre = role.sorte === "consonne" && !!role.voyelle;
    const courante = sortie[sortie.length - 1];
    if (ouvre || !courante) {
      if (role.double && courante) courante.tr += role.latin;
      const v = role.voyelle.startsWith("a") || role.voyelle === "ā" ? "a" : role.voyelle.startsWith("i") ? "i" : role.voyelle.startsWith("u") ? "u" : "";
      sortie.push({ ar: x.lettre + x.signes, tr: role.sorte === "muette" ? "" : role.latin + role.voyelle, voyelle: v });
    } else {
      courante.ar += x.lettre + x.signes;
      if (role.sorte === "longue") courante.tr = allonger(courante.tr, role.latin);
      else if (role.sorte === "consonne") courante.tr += (role.double ? role.latin : "") + role.latin + role.voyelle;
    }
  });
  return sortie;
}

/** Les syllabes d'une phrase, mot par mot (l'article perd son « a » au milieu de la phrase). */
export function syllabesPhrase(texte: string): { mot: string; syllabes: Syllabe[]; ponctuation: string }[] {
  return texte
    .split(/\s+/)
    .filter(Boolean)
    .map((brut, k) => {
      const ponctuation = (brut.match(/[.،؟!:؛«»]+$/) ?? [""])[0];
      const mot = brut.slice(0, brut.length - ponctuation.length).replace(/^[«]/, "");
      return { mot, syllabes: syllabes(mot, k === 0), ponctuation };
    });
}

/* ---------- Les étapes ---------- */

export type Couleur = "corail" | "azur" | "emeraude" | "or" | "amethyste" | "rose";
export type Bloc = { titre?: string; texte: string; exemples?: string[] };
export type EtapeLecture = {
  id: string;
  titre: string;
  /** La notion, telle qu'on la nomme en arabe. */
  notion: string;
  icone: string;
  couleur: Couleur;
  idee: string;
  blocs: Bloc[];
  /** Les éléments à lire pendant l'entraînement (mots inventés ou vrais mots). */
  items: (mots: Entree[], hasard: () => number) => string[];
};

const B = ["ب", "ت", "ث", "ن"];
const PREMIERES = [...B, "م", "ل", "ك", "ر", "د", "س"];
export const CONSONNES = [..."بتثجحخدذرزسشصضطظعغفقكلمنهوي"];
const BREVES = [FATHA, KASRA, DAMMA];

const pioche = <T>(l: readonly T[], h: () => number): T => l[Math.floor(h() * l.length)];
const melanger = <T>(l: T[], h: () => number): T[] => {
  const t = [...l];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(h() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
};

/** Des mots inventés : chaque « C » devient une consonne de la liste, chaque « V » une voyelle brève. */
function inventes(lettres: string[], motif: string, n: number, h: () => number, voyelles = BREVES): string[] {
  const vus = new Set<string>();
  for (let essai = 0; essai < n * 12 && vus.size < n; essai++) {
    let m = "";
    for (const c of motif) {
      if (c === "C") m += pioche(lettres, h);
      else if (c === "V") m += pioche(voyelles, h);
      else if (c === "0") m += SOUKOUN;
      else m += c;
    }
    vus.add(m.normalize("NFC"));
  }
  return [...vus];
}

/** Les caractéristiques d'un mot vocalisé (pour choisir les vrais mots qu'une étape sait lire). */
export const traits = {
  chadda: (m: string) => m.includes(CHADDA),
  soukoun: (m: string) => m.includes(SOUKOUN),
  tanwin: (m: string) => /[ً-ٍ]/.test(m),
  longue: (m: string) => /َا|ُو(?![ً-ْ])|ِي(?![ً-ْ])|َى/.test(m.normalize("NFC")),
  diphtongue: (m: string) => /َ[وي]ْ/.test(m.normalize("NFC")),
  article: (m: string) => m.startsWith("ال"),
  hamza: (m: string) => /[أإؤئء]/.test(m),
  madda: (m: string) => m.includes("آ"),
  suscrit: (m: string) => m.includes(ALIF_SUSCRIT),
  lamAlif: (m: string) => /ل[ً-ْ]*[اأإآ]/.test(m),
  marbouta: (m: string) => m.includes("ة"),
  maqsoura: (m: string) => m.includes("ى"),
  espace: (m: string) => /\s/.test(m),
} as const;
type Trait = keyof typeof traits;

/** Les vrais mots du vocabulaire qui n'ont que les traits permis, et au moins un des traits voulus. */
function vraisMots(mots: Entree[], permis: Trait[], voulus: Trait[], h: () => number, n = 10, max = 7): string[] {
  const interdits = (Object.keys(traits) as Trait[]).filter((t) => !permis.includes(t) && !voulus.includes(t));
  const choisis = mots
    .filter((e) => (e.niveau === "A1" || e.niveau === "A2") && e.nature !== "expression")
    .map((e) => e.en.normalize("NFC"))
    .filter((m) => sansHarakat(m).length >= 2 && sansHarakat(m).length <= max)
    .filter((m) => !interdits.some((t) => traits[t](m)) && (!voulus.length || voulus.some((t) => traits[t](m))));
  return melanger([...new Set(choisis)], h).slice(0, n);
}

/** L'article devant un nom indéfini : كِتَابٌ → الْكِتَابُ, شَمْسٌ → الشَّمْسُ. */
export function avecArticle(nom: string): string | null {
  const g = grappes(nom.normalize("NFC"));
  if (g.length < 2 || !/[ٌ]/.test(g[g.length - 1].signes)) return null;
  const fin = g[g.length - 1];
  fin.signes = fin.signes.replace(TANWIN_U, DAMMA);
  const premiere = g[0];
  if (!LATIN[premiere.lettre] || "أإآ".includes(premiere.lettre)) return null;
  if (SOLAIRES.has(premiere.lettre)) {
    if (premiere.signes.includes(CHADDA)) return null;
    premiere.signes = (premiere.signes + CHADDA).normalize("NFC");
    return `ال${g.map((x) => x.lettre + x.signes).join("")}`.normalize("NFC");
  }
  return `ال${SOUKOUN}${g.map((x) => x.lettre + x.signes).join("")}`.replace(`ال${SOUKOUN}`, "الْ").normalize("NFC");
}

const v = (lettre: string, ...signes: string[]) => signes.map((s) => lettre + s);

export const ETAPES_LECTURE: EtapeLecture[] = [
  {
    id: "fatha",
    titre: "La fatha : le son « a »",
    notion: "الْفَتْحَةُ",
    icone: "🌱",
    couleur: "corail",
    idee: "Un petit trait au-dessus de la lettre : on la prononce avec « a ».",
    blocs: [
      { texte: "En arabe, on écrit surtout les consonnes. Les voyelles brèves sont de petits signes posés au-dessus ou au-dessous de la lettre : les harakat. Le premier est la fatha, un petit trait oblique au-dessus : بَ se lit « ba ».", exemples: v("ب", FATHA).concat(v("ت", FATHA), v("ن", FATHA)) },
      { titre: "On lit de droite à gauche", texte: "Les syllabes s'enchaînent de droite à gauche : بَتَ se lit « ba-ta ». Chaque lettre qui porte une voyelle est une syllabe.", exemples: ["بَتَ", "نَبَتَ", "ثَبَتَ"] },
      { titre: "Des mots inventés", texte: "Pour apprendre à déchiffrer, on lit d'abord des mots qui n'ont pas de sens : seuls comptent les lettres et les signes. Écoute, puis lis à voix haute.", exemples: ["بَنَ", "تَبَ", "نَثَ"] },
    ],
    items: (_m, h) => [...v("ب", FATHA), ...v("ت", FATHA), ...v("ث", FATHA), ...v("ن", FATHA), ...v("م", FATHA), ...v("ل", FATHA), ...inventes(PREMIERES, "CَCَ", 6, h), ...inventes(PREMIERES, "CَCَCَ", 4, h)],
  },
  {
    id: "kasra",
    titre: "La kasra : le son « i »",
    notion: "الْكَسْرَةُ",
    icone: "💧",
    couleur: "azur",
    idee: "Un petit trait au-dessous de la lettre : on la prononce avec « i ».",
    blocs: [
      { texte: "La kasra est le même petit trait, mais sous la lettre : بِ se lit « bi ». Attention à sa place : au-dessus, « a » ; au-dessous, « i ».", exemples: ["بِ", "تِ", "نِ", "بَ", "بِ"] },
      { titre: "La fatha et la kasra ensemble", texte: "Dans un mot, chaque lettre a sa voyelle : بِتَ se lit « bi-ta », نَبِ « na-bi ».", exemples: ["بِتَ", "نَبِ", "تِنَ", "مِلَ"] },
    ],
    items: (_m, h) => [...v("ب", KASRA, FATHA), ...v("ت", KASRA), ...v("ن", KASRA), ...v("م", KASRA), ...inventes(PREMIERES, "CVCV", 8, h, [FATHA, KASRA]), ...inventes(PREMIERES, "CVCVCV", 4, h, [FATHA, KASRA])],
  },
  {
    id: "damma",
    titre: "La damma : le son « ou »",
    notion: "الضَّمَّةُ",
    icone: "🌀",
    couleur: "emeraude",
    idee: "Un petit wāw au-dessus de la lettre : on la prononce avec « ou » (u).",
    blocs: [
      { texte: "La damma ressemble à un tout petit و posé au-dessus de la lettre : بُ se lit « bou » (on écrit « bu »). Voici les trois voyelles brèves : بَ « ba », بِ « bi », بُ « bu ».", exemples: ["بَ", "بِ", "بُ", "نُ", "تُ"] },
      { titre: "Trois voyelles, des milliers de syllabes", texte: "Avec trois signes et vingt-huit lettres, on peut déjà lire n'importe quelle syllabe. Lis lentement, une syllabe après l'autre.", exemples: ["بُتِ", "نُبَ", "تِبُ", "مُلَ"] },
    ],
    items: (_m, h) => [...v("ب", DAMMA, KASRA, FATHA), ...v("ن", DAMMA), ...v("ت", DAMMA), ...inventes(PREMIERES, "CVCV", 8, h), ...inventes(PREMIERES, "CVCVCV", 4, h)],
  },
  {
    id: "toutes-lettres",
    titre: "Les trois voyelles sur toutes les lettres",
    notion: "الْحَرَكَاتُ الثَّلَاثُ",
    icone: "🔤",
    couleur: "or",
    idee: "Chaque lettre de l'alphabet avec « a », « i » et « u ».",
    blocs: [
      { texte: "Les harakat se posent sur toutes les lettres. Les lettres lourdes (خ ص ض غ ط ق ظ) rendent le « a » plein et sombre, comme dans « pâte », sans en faire un « o » : قَ, صَ, طَ.", exemples: ["قَ", "صَ", "طَ", "خَ", "غَ"] },
      { texte: "Les lettres de la gorge (ع ح ه) gardent leur voyelle bien nette : عَ, حِ, هُ.", exemples: ["عَ", "حِ", "هُ", "عِ", "حُ"] },
    ],
    items: (_m, h) => melanger(CONSONNES.flatMap((c) => v(c, FATHA, KASRA, DAMMA)), h).slice(0, 18).concat(inventes(CONSONNES, "CVCV", 8, h)),
  },
  {
    id: "lettres-soeurs",
    titre: "Les lettres sœurs : un point fait la différence",
    notion: "الْحُرُوفُ الْمُتَشَابِهَةُ",
    icone: "🔍",
    couleur: "azur",
    idee: "ب, ت, ث, ن et ي ont le même corps : ce sont les points qui disent quelle lettre lire. Regarde toujours les points d'abord.",
    blocs: [
      { titre: "Le même corps, des points différents", texte: "Au début ou au milieu d'un mot, ب (un point dessous), ت (deux points dessus), ث (trois dessus), ن (un dessus) et ي (deux dessous) ont exactement le même dessin. Seuls les points changent.", exemples: ["بَ", "تَ", "ثَ", "نَ", "يَ"] },
      { titre: "Les autres familles", texte: "ج, ح, خ (un point dessous, aucun, un dessus) ; د, ذ ; ر, ز ; س, ش ; ص, ض ; ط, ظ ; ع, غ ; ف, ق (un point dessus ou deux ; en fin de mot, le qāf descend plus bas). Les lettres d'une même famille ont le même corps.", exemples: ["جَ", "حَ", "خَ", "سَ", "شَ", "صَ", "ضَ", "عَ", "غَ"] },
      { titre: "Un point change le mot", texte: "جَمَلٌ (un chameau) et حَمَلٌ (un agneau) ; حُبٌّ (l'amour) et جُبٌّ (un puits) ; خَالٌ (un oncle maternel) et حَالٌ (un état). Seul un point change : lis lettre par lettre, en regardant les points.", exemples: ["جَمَلٌ", "حَمَلٌ", "حُبٌّ", "جُبٌّ", "خَالٌ", "حَالٌ"] },
    ],
    items: (_m, h) => [...v("ب", FATHA), ...v("ت", FATHA), ...v("ث", FATHA), ...v("ن", FATHA), ...v("ي", FATHA), ...v("ج", KASRA), ...v("ح", KASRA), ...v("خ", KASRA), ...v("س", DAMMA), ...v("ش", DAMMA), ...v("ص", FATHA), ...v("ض", FATHA), ...v("ع", FATHA), ...v("غ", FATHA), ...inventes([..."بتثنيجحخسشصضعغفق"], "CVCV", 8, h)],
  },
  {
    id: "deux-syllabes",
    titre: "Les lettres qui se tiennent la main",
    notion: "الْحُرُوفُ الْمُتَّصِلَةُ",
    icone: "🤝",
    couleur: "rose",
    idee: "Dans un mot, les lettres se lient : leur forme change au début, au milieu, à la fin.",
    blocs: [
      { texte: "Les lettres d'un mot se tiennent : la plupart changent un peu de forme selon leur place. ب au début devient بـ, au milieu ـبـ, à la fin ـب. Le point, lui, ne bouge pas : c'est lui qui fait la lettre.", exemples: ["بَبَ", "تَتَ", "نَنَ", "يَيَ"] },
      { titre: "Lis-les à la suite", texte: "Deux ou trois syllabes liées forment déjà de petits mots, comme مَعَ « avec », لَكَ « pour toi », هُوَ « il ».", exemples: ["مَعَ", "لَكَ", "هُوَ", "هِيَ", "بِكَ"] },
    ],
    items: (_m, h) => ["مَعَ", "لَكَ", "هُوَ", "هِيَ", "بِكَ", "لَهُ", ...inventes(CONSONNES.filter((c) => !"وردذز".includes(c)), "CVCV", 10, h)],
  },
  {
    id: "trois-lettres",
    titre: "Trois lettres : les premiers vrais mots",
    notion: "الْفِعْلُ الثُّلَاثِيُّ",
    icone: "🏗️",
    couleur: "corail",
    idee: "Trois consonnes et trois voyelles : كَتَبَ « il a écrit ».",
    blocs: [
      { texte: "La plupart des mots arabes viennent d'une racine de trois lettres. Avec trois fatha, on lit le verbe au passé : كَتَبَ « ka-ta-ba », il a écrit ; ذَهَبَ « dha-ha-ba », il est allé.", exemples: ["كَتَبَ", "ذَهَبَ", "جَلَسَ", "فَتَحَ"] },
      { titre: "La voyelle du milieu change", texte: "Certains verbes ont une kasra ou une damma au milieu : شَرِبَ « sha-ri-ba », il a bu ; كَبُرَ « ka-bu-ra », il a grandi.", exemples: ["شَرِبَ", "فَهِمَ", "كَبُرَ", "حَسُنَ"] },
    ],
    items: (_m, h) => melanger(["كَتَبَ", "ذَهَبَ", "جَلَسَ", "فَتَحَ", "دَرَسَ", "خَرَجَ", "شَرِبَ", "فَهِمَ", "عَمِلَ", "سَمِعَ", "كَبُرَ", "حَسُنَ", "رَجَعَ", "نَزَلَ", "صَبَرَ", "طَلَبَ"], h).concat(inventes(CONSONNES, "CVCVCV", 6, h)),
  },
  {
    id: "tanwin",
    titre: "Le tanwīn : la voyelle double et le « n »",
    notion: "التَّنْوِينُ",
    icone: "✨",
    couleur: "or",
    idee: "Une voyelle doublée à la fin du mot ajoute un « n » : كِتَابٌ « kitābun ».",
    blocs: [
      { texte: "À la fin d'un nom, la voyelle est parfois écrite deux fois : on la prononce suivie d'un « n ». C'est le tanwīn, la marque de l'indéfini (« un livre ») : ـٌ « un », ـٍ « in », ـً « an ».", exemples: ["بٌ", "بٍ", "بًا", "وَلَدٌ", "وَلَدٍ", "وَلَدًا"] },
      { titre: "Le tanwīn « an » et son alif", texte: "Le tanwīn « an » s'écrit avec un alif après la lettre (وَلَدًا), sauf après la tāʾ marbūṭa (ـةً) et après une hamza précédée d'alif (مَاءً). Cet alif ne se prononce pas.", exemples: ["قَلَمًا", "بَابًا", "شَجَرَةً"] },
    ],
    items: (m, h) => [...v("ب", TANWIN_U, TANWIN_I), "بًا", "وَلَدٌ", "وَلَدٍ", "وَلَدًا", ...vraisMots(m, ["tanwin"], ["tanwin"], h, 10, 5), ...inventes(PREMIERES, "CVCٌ", 4, h)],
  },
  {
    id: "longues",
    titre: "Les voyelles longues : ا و ي",
    notion: "حُرُوفُ الْمَدِّ",
    icone: "🎶",
    couleur: "azur",
    idee: "Trois lettres allongent la voyelle : بَا « bā », بُو « bū », بِي « bī ».",
    blocs: [
      { texte: "Après une fatha, l'alif (ا) allonge le « a » : بَا « bā ». Après une damma, le wāw sans signe allonge le « u » : بُو « bū ». Après une kasra, le yāʾ sans signe allonge le « i » : بِي « bī ». On tient la voyelle deux fois plus longtemps.", exemples: ["بَا", "بُو", "بِي", "نَا", "نُو", "نِي"] },
      { titre: "Court ou long : le sens change", texte: "كَتَبَ « il a écrit », كَاتَبَ « il a correspondu » ; قَلَمٌ « un stylo », كِتَابٌ « un livre ». Écoute bien la longueur.", exemples: ["كِتَابٌ", "نُورٌ", "كَبِيرٌ", "بَابٌ", "قَالَ"] },
    ],
    items: (m, h) => [...v("ب", "َا", "ُو", "ِي"), ...vraisMots(m, ["tanwin"], ["longue"], h, 12, 6), ...inventes(PREMIERES, "CَاCِي", 3, h), ...inventes(PREMIERES, "CُوCَا", 3, h)],
  },
  {
    id: "courte-longue",
    titre: "Courte ou longue ?",
    notion: "الْقَصِيرُ وَالطَّوِيلُ",
    icone: "⏱️",
    couleur: "corail",
    idee: "بَ « ba » dure un temps, بَا « bā » en dure deux. Confondre les deux peut changer le mot.",
    blocs: [
      { texte: "Une voyelle brève (fatha, kasra, damma) se dit vite ; une voyelle longue (ا, ي, و) se tient deux fois plus longtemps. Écoute la différence.", exemples: ["بَ", "بَا", "بِ", "بِي", "بُ", "بُو"] },
      { titre: "Un mot change", texte: "كَتَبَ « kataba » (il a écrit) et كَاتَبَ « kātaba » (il a écrit à quelqu'un) ; جَمَلٌ « jamalun » (un chameau) et جَمَالٌ « jamālun » (la beauté) ; عَلِمَ « ʿalima » (il a su) et عَالِمٌ « ʿālimun » (un savant).", exemples: ["كَتَبَ", "كَاتَبَ", "جَمَلٌ", "جَمَالٌ", "عَلِمَ", "عَالِمٌ"] },
    ],
    items: (m, h) => ["بَا", "بِي", "بُو", "كَتَبَ", "كَاتَبَ", "جَمَلٌ", "جَمَالٌ", "عَلِمَ", "عَالِمٌ", "سَمِعَ", "سَامِعٌ", "حَمَلَ", "حَامِلٌ", ...vraisMots(m, ["tanwin"], ["longue"], h, 8, 5)],
  },
  {
    id: "soukoun",
    titre: "Le soukoun : la lettre sans voyelle",
    notion: "السُّكُونُ",
    icone: "⭕",
    couleur: "amethyste",
    idee: "Un petit rond au-dessus : la lettre se prononce sans voyelle et ferme la syllabe.",
    blocs: [
      { texte: "Le soukoun (ـْ), un petit rond, dit qu'il n'y a pas de voyelle : la lettre s'accroche à la syllabe d'avant. مِنْ se lit « min » (une seule syllabe), قُلْ « qul », لَمْ « lam ».", exemples: ["مِنْ", "عَنْ", "قُلْ", "لَمْ", "هَلْ"] },
      { titre: "Des syllabes fermées", texte: "يَكْتُبُ se lit « yak-tu-bu » : le kāf sans voyelle ferme la première syllabe. Découpe le mot en syllabes, puis enchaîne-les.", exemples: ["يَكْتُبُ", "تَشْرَبُ", "نَذْهَبُ", "بَحْرٌ"] },
    ],
    items: (m, h) => ["مِنْ", "عَنْ", "قُلْ", "لَمْ", "هَلْ", "بَلْ", "يَكْتُبُ", "تَشْرَبُ", ...vraisMots(m, ["tanwin", "longue"], ["soukoun"], h, 10, 6), ...inventes(PREMIERES, "CَC0CُCُ", 4, h)],
  },
  {
    id: "diphtongues",
    titre: "Les diphtongues : « aw » et « ay »",
    notion: "حَرْفَا اللِّينِ",
    icone: "🌊",
    couleur: "emeraude",
    idee: "Fatha + wāw ou yāʾ avec soukoun : لَوْ « law », بَيْتٌ « baytun ».",
    blocs: [
      { texte: "Quand le wāw ou le yāʾ portent un soukoun après une fatha, ils ne font pas une voyelle longue : on glisse vers « aw » ou « ay ». لَوْ « law » (si), بَيْتٌ « baytun » (une maison), يَوْمٌ « yawmun » (un jour).", exemples: ["لَوْ", "بَيْتٌ", "يَوْمٌ", "لَوْنٌ", "عَيْنٌ"] },
      { titre: "Long ou diphtongue ?", texte: "نُورٌ « nūr » (voyelle longue : damma puis wāw sans signe) ; يَوْمٌ « yawm » (diphtongue : fatha puis wāw avec soukoun). Regarde le signe sur la lettre d'avant.", exemples: ["نُورٌ", "يَوْمٌ", "كَبِيرٌ", "بَيْتٌ"] },
    ],
    items: (m, h) => ["لَوْ", "بَيْتٌ", "يَوْمٌ", "لَوْنٌ", "عَيْنٌ", "خَيْرٌ", "قَوْلٌ", ...vraisMots(m, ["tanwin", "longue", "soukoun"], ["diphtongue"], h, 10, 6)],
  },
  {
    id: "chadda",
    titre: "La chadda : la lettre doublée",
    notion: "الشَّدَّةُ",
    icone: "💪",
    couleur: "amethyste",
    idee: "Un petit « w » au-dessus : la lettre se prononce deux fois, appuyée.",
    blocs: [
      { texte: "La chadda (ـّ) double la lettre : la première fois sans voyelle (elle ferme la syllabe d'avant), la seconde avec sa voyelle. رَبَّ se lit « rab-ba », أُمٌّ « um-mun », مُحَمَّدٌ « mu-ḥam-ma-dun ». Appuie sur la lettre.", exemples: ["رَبَّ", "أُمٌّ", "جَدَّ", "مُحَمَّدٌ"] },
      { titre: "Chadda et voyelle", texte: "La voyelle se lit avec la chadda : la fatha et la damma au-dessus d'elle, la kasra au-dessous de la lettre (ou sous la chadda, selon l'imprimerie) : مَرَّ « marra », سُكَّرٌ « sukkarun », بِرٌّ « birrun ».", exemples: ["مَرَّ", "سُكَّرٌ", "بِرٌّ", "سَيَّارَةٌ"] },
      { titre: "Sans chadda, un autre mot", texte: "دَرَسَ « il a étudié », دَرَّسَ « il a enseigné » : une seule chadda change le sens.", exemples: ["دَرَسَ", "دَرَّسَ", "عَلِمَ", "عَلَّمَ"] },
    ],
    items: (m, h) => ["رَبَّ", "جَدَّ", "مَرَّ", "دَرَّسَ", "عَلَّمَ", ...vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "marbouta"], ["chadda"], h, 12, 7)],
  },
  {
    id: "article-lunaire",
    titre: "L'article الْـ devant les lettres lunaires",
    notion: "اللَّامُ الْقَمَرِيَّةُ",
    icone: "🌙",
    couleur: "azur",
    idee: "« al- » se prononce en entier : الْقَمَرُ « al-qamaru ».",
    blocs: [
      { texte: "L'article « le, la, les » s'écrit الْـ et se colle au nom : قَمَرٌ « une lune » → الْقَمَرُ « la lune ». Le nom perd son tanwīn : on n'a jamais l'article et le tanwīn ensemble.", exemples: ["الْقَمَرُ", "الْبَيْتُ", "الْكِتَابُ", "الْوَلَدُ"] },
      { titre: "Les quatorze lettres lunaires", texte: "Devant ces lettres, le lām porte un soukoun et se prononce : ا ب ج ح خ ع غ ف ق ك م ه و ي. On les appelle « lunaires » à cause de الْقَمَرُ, la lune.", exemples: ["الْحَمْدُ", "الْعِلْمُ", "الْيَوْمُ", "الْجَبَلُ"] },
    ],
    items: (m, h) => {
      const noms = vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta"], ["tanwin"], h, 60, 6)
        .map(avecArticle)
        .filter((x): x is string => !!x && x.startsWith("الْ"));
      return ["الْقَمَرُ", "الْبَيْتُ", "الْكِتَابُ", ...noms.slice(0, 12)];
    },
  },
  {
    id: "article-solaire",
    titre: "Devant les lettres solaires, le lām s'efface",
    notion: "اللَّامُ الشَّمْسِيَّةُ",
    icone: "☀️",
    couleur: "or",
    idee: "Le lām ne se prononce pas, la lettre se double : الشَّمْسُ « ash-shamsu ».",
    blocs: [
      { texte: "Devant quatorze lettres, le lām de l'article s'écrit mais ne se prononce pas : la lettre suivante prend une chadda. الشَّمْسُ (le soleil) se lit « ash-shamsu », pas « al-shamsu ».", exemples: ["الشَّمْسُ", "النُّورُ", "الدَّرْسُ", "الرَّجُلُ"] },
      { titre: "Les quatorze lettres solaires", texte: "ت ث د ذ ر ز س ش ص ض ط ظ ل ن : ce sont celles qu'on prononce avec le bout de la langue, juste là où était le lām. Le lām n'a rien à faire : il s'efface.", exemples: ["التَّاجِرُ", "السَّمَاءُ", "الظُّهْرُ", "اللَّيْلُ"] },
    ],
    items: (m, h) => {
      const noms = vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta"], ["tanwin"], h, 80, 6)
        .map(avecArticle)
        .filter((x): x is string => !!x && !x.startsWith("الْ"));
      return ["الشَّمْسُ", "النُّورُ", "الدَّرْسُ", ...noms.slice(0, 12)];
    },
  },
  {
    id: "article-regles",
    titre: "Lunaires et solaires : toutes les règles",
    notion: "أَحْكَامُ لَامِ التَّعْرِيفِ",
    icone: "🌗",
    couleur: "amethyste",
    idee: "Deux familles de quatorze lettres, et quelques cas à connaître : l'article après une voyelle, après بِ et لِ, devant ل, et dans le nom d'Allah.",
    blocs: [
      { titre: "Retenir les deux familles", texte: "Les quatorze lunaires (le lām se prononce) tiennent dans la phrase اِبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ : ا, ب, غ, ح, ج, ك, و, خ, ف, ع, ق, ي, م, ه. Les quatorze solaires (le lām se tait, la lettre se double) sont les premières lettres des mots de طِبْ ثُمَّ صِلْ رُحْمًا تَفُزْ ضِفْ ذَا نِعَمْ دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ : ط, ث, ص, ر, ت, ض, ذ, ن, د, س, ظ, ز, ش, ل.", exemples: ["الْقَمَرُ", "الشَّمْسُ"] },
      { titre: "Pourquoi le lām s'efface", texte: "La plupart des lettres solaires se prononcent avec le bout ou le devant de la langue, tout près de l'endroit où se dit le lām : il se fond en elles. ش, qui naît au milieu de la langue, s'étale jusque-là : son souffle se répand dans la bouche. Les lunaires sortent plus loin (la gorge, les lèvres, le milieu ou le fond de la langue, comme ج, ي, ك, ق) : le lām reste net." },
      { titre: "Après une voyelle, l'alif se tait", texte: "Au milieu d'une phrase, l'alif de l'article ne se prononce pas : on enchaîne avec la voyelle d'avant. فِي الْبَيْتِ se translittère « fī l-bayti », mais le « ī » se raccourcit devant le lām : on dit « fi l-bayti ». وَالشَّمْسُ se lit « wash-shamsu ».", exemples: ["فِي الْبَيْتِ", "وَالشَّمْسُ", "وَالْقَمَرُ"] },
      { titre: "Avec بِ et لِ", texte: "La particule بِ (avec) suivie de l'article s'écrit بِالْ : بِالْقَلَمِ « bil-qalami », avec le stylo. La particule لِ (pour) suivie de l'article perd l'alif, même à l'écrit : لِلْبَيْتِ « lil-bayti », pour la maison ; لِلنَّاسِ « lin-nāsi », pour les gens.", exemples: ["بِالْقَلَمِ", "لِلْبَيْتِ", "لِلنَّاسِ"] },
      { titre: "Devant un ل", texte: "Le lām est lui-même solaire : اللَّيْلُ « al-laylu » s'écrit avec deux lām, la chadda sur le second.", exemples: ["اللَّيْلُ", "اللُّغَةُ"] },
      { titre: "Le nom d'Allah", texte: "اللّٰهُ s'écrit avec deux lām, la chadda et un petit alif : « Allāh ». Son lām est lourd après « a » ou « u » (قَالَ اللّٰهُ), léger après « i » (بِسْمِ اللّٰهِ).", exemples: ["اللّٰهُ", "بِسْمِ اللّٰهِ"] },
    ],
    items: (m, h) => {
      const noms = vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta"], ["tanwin"], h, 60, 6)
        .map(avecArticle)
        .filter((x): x is string => !!x);
      return ["فِي الْبَيْتِ", "وَالشَّمْسُ", "بِالْقَلَمِ", "لِلْبَيْتِ", "لِلنَّاسِ", "اللَّيْلُ", ...noms.slice(0, 10)];
    },
  },
  {
    id: "marbouta",
    titre: "La tāʾ marbūṭa (ة) : le féminin",
    notion: "التَّاءُ الْمَرْبُوطَةُ",
    icone: "🎀",
    couleur: "rose",
    idee: "Un hāʾ coiffé de deux points : « t » quand on enchaîne, « a » quand on s'arrête.",
    blocs: [
      { texte: "La tāʾ marbūṭa (ة, ـة) termine la plupart des noms féminins : مَدْرَسَةٌ « une école ». Avec sa voyelle, elle se lit « t » : « madrasatun ». Quand on s'arrête sur le mot, elle devient un simple « a » (ou un léger « h ») : « madrasa ».", exemples: ["مَدْرَسَةٌ", "شَجَرَةٌ", "سَيَّارَةٌ", "مَدِينَةٌ"] },
      { titre: "Ne pas la confondre", texte: "La tāʾ ouverte (ت) se prononce toujours « t » ; le hāʾ (ه) toujours « h ». La tāʾ marbūṭa ne vient qu'à la fin d'un mot.", exemples: ["بِنْتٌ", "وَجْهٌ", "غُرْفَةٌ", "الْمَدْرَسَةُ"] },
    ],
    items: (m, h) => ["مَدْرَسَةٌ", "شَجَرَةٌ", ...vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "article"], ["marbouta"], h, 14, 7)],
  },
  {
    id: "maqsoura",
    titre: "L'alif maqṣūra (ى) : le « ā » de la fin",
    notion: "الْأَلِفُ الْمَقْصُورَةُ",
    icone: "🪝",
    couleur: "emeraude",
    idee: "Un yāʾ sans points à la fin du mot : il se lit comme un alif, « ā ».",
    blocs: [
      { texte: "À la fin de certains mots, le « ā » long s'écrit avec un yāʾ sans points : ى. عَلَى « ʿalā » (sur), إِلَى « ilā » (vers), مُوسَى « Mūsā », هُدًى « hudan » (une guidée).", exemples: ["عَلَى", "إِلَى", "مَتَى", "هُدًى"] },
      { titre: "ى ou ي ?", texte: "Avec ses deux points, ي est un yāʾ (« y » ou « ī ») : فِي « fī ». Sans points, en fin de mot, ى est un alif : عَلَى « ʿalā ».", exemples: ["فِي", "عَلَى", "بَنَى", "مَشَى"] },
    ],
    items: (m, h) => ["عَلَى", "إِلَى", "مَتَى", "بَنَى", "مَشَى", "فِي", ...vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta", "hamza", "article"], ["maqsoura"], h, 10, 6)],
  },
  {
    id: "hamza",
    titre: "La hamza et ses supports (أ إ ؤ ئ ء)",
    notion: "الْهَمْزَةُ",
    icone: "⚡",
    couleur: "corail",
    idee: "Un petit « ء » : un coup de glotte, comme entre les deux « a » de « Ah ! Ah ! ».",
    blocs: [
      { texte: "La hamza (ء) est une vraie consonne : un petit arrêt de la gorge. Elle se pose sur un support qui dépend des voyelles : sur un alif (أَ, أُ, إِ), sur un wāw (ؤ), sur un yāʾ sans points (ئ), ou seule sur la ligne (ء).", exemples: ["أَكَلَ", "سَأَلَ", "سُؤَالٌ", "بِئْرٌ", "شَيْءٌ"] },
      { titre: "Au début du mot", texte: "Au début, elle est toujours sur un alif : أَ et أُ au-dessus, إِ au-dessous (avec la kasra). أَبٌ « abun » (un père), أُمٌّ « ummun » (une mère), إِسْلَامٌ « islāmun ».", exemples: ["أَبٌ", "أُمٌّ", "إِسْلَامٌ", "أَنَا"] },
    ],
    items: (m, h) => ["أَكَلَ", "سَأَلَ", "أَبٌ", "أَنَا", ...vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta", "maqsoura", "article"], ["hamza"], h, 14, 6)],
  },
  {
    id: "madda",
    titre: "La madda (آ) : hamza et « ā » long",
    notion: "الْمَدَّةُ",
    icone: "🌈",
    couleur: "or",
    idee: "Une vague sur l'alif : « ʾā », un coup de glotte suivi d'un « a » long.",
    blocs: [
      { texte: "La madda (آ) réunit deux alifs : une hamza et un « ā » long. آمَنَ se lit « āmana » (il a cru), قُرْآنٌ « qurʾānun » (le Coran), آخَرُ « ākharu » (un autre).", exemples: ["آمَنَ", "قُرْآنٌ", "آخَرُ", "آلَةٌ"] },
    ],
    items: (m, h) => ["آمَنَ", "قُرْآنٌ", "آخَرُ", "آلَةٌ", ...vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta", "maqsoura", "hamza", "article"], ["madda"], h, 10, 7)],
  },
  {
    id: "alif-suscrit",
    titre: "Le petit alif suscrit (ـٰ)",
    notion: "الْأَلِفُ الْخَنْجَرِيَّةُ",
    icone: "🗡️",
    couleur: "amethyste",
    idee: "Un petit alif dressé au-dessus de la lettre : on lit un « ā » long qu'on n'écrit pas en entier.",
    blocs: [
      { texte: "Dans quelques mots très fréquents, le « ā » long s'écrit par un petit alif vertical au-dessus de la lettre : هٰذَا « hādhā » (ceci), ذٰلِكَ « dhālika » (cela), اللّٰهُ « Allāhu », الرَّحْمٰنُ « ar-raḥmānu ».", exemples: ["هٰذَا", "هٰذِهِ", "ذٰلِكَ", "لٰكِنْ", "الرَّحْمٰنُ"] },
    ],
    items: () => ["هٰذَا", "هٰذِهِ", "ذٰلِكَ", "لٰكِنْ", "الرَّحْمٰنُ", "هٰؤُلَاءِ", "اللّٰهُ", "إِلٰهٌ"],
  },
  {
    id: "lam-alif",
    titre: "Le lām-alif (لا) : deux lettres enlacées",
    notion: "لَامُ الْأَلِفِ",
    icone: "🔗",
    couleur: "rose",
    idee: "Quand le lām rencontre l'alif, ils s'écrivent ensemble : لا, « lā ».",
    blocs: [
      { texte: "Le lām suivi d'un alif ne s'écrit pas ل puis ا : les deux lettres s'enlacent en لا. لَا « lā » (non), سَلَامٌ « salāmun » (la paix), أَهْلًا « ahlan ».", exemples: ["لَا", "سَلَامٌ", "أَهْلًا", "لَأَ", "لِإِ"] },
      { titre: "Avec la hamza", texte: "La ligature garde la hamza de l'alif : لأ, لإ, لآ.", exemples: ["لِأَنَّ", "سُؤَالٌ", "لِإِخْوَتِهِ"] },
    ],
    items: (m, h) => ["لَا", "سَلَامٌ", "أَهْلًا", "لِأَنَّ", ...vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta", "maqsoura", "hamza", "article", "madda"], ["lamAlif"], h, 12, 7)],
  },
  {
    id: "non-liantes",
    titre: "Les six lettres qui ne donnent pas la main",
    notion: "الْحُرُوفُ الْمُنْفَصِلَةُ",
    icone: "✋",
    couleur: "azur",
    idee: "ا د ذ ر ز و se lient à la lettre d'avant, jamais à celle d'après.",
    blocs: [
      { texte: "Six lettres se collent à la lettre qui les précède mais jamais à la suivante : ا د ذ ر ز و. Après elles, le mot continue avec une lettre de début : دَرَسَ s'écrit en trois morceaux (د ر سَ), et c'est pourtant un seul mot.", exemples: ["دَرَسَ", "وَرْدٌ", "زَارَ", "دَارٌ", "رِزْقٌ"] },
      { titre: "Un mot ou deux ?", texte: "Un espace plus grand sépare les mots ; à l'intérieur d'un mot, les coupures après ces lettres sont plus petites. Lis le mot d'un seul souffle.", exemples: ["وُزَرَاءُ", "أَدْوَارٌ", "زُوَّارٌ"] },
    ],
    items: (m, h) => ["دَرَسَ", "وَرْدٌ", "زَارَ", "دَارٌ", ...vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta", "maqsoura", "hamza", "article", "madda", "lamAlif"], [], h, 40, 6).filter((x) => /[ادذرزو][ً-ْ]*[^\sً-ْ]/.test(x)).slice(0, 12)],
  },
  {
    id: "wasl",
    titre: "La hamza de liaison : l'alif qui s'efface",
    notion: "هَمْزَةُ الْوَصْلِ",
    icone: "🌉",
    couleur: "emeraude",
    idee: "Au milieu de la phrase, l'alif de الْـ et de quelques mots ne se prononce pas.",
    blocs: [
      { texte: "L'alif de l'article (et de quelques mots comme اِبْنٌ, اِسْمٌ) est un alif de liaison : on le prononce seulement en début de phrase. Au milieu, on passe directement de la voyelle d'avant au lām : فِي الْبَيْتِ « fi l-bayti », et non « fī al-bayti ».", exemples: ["فِي الْبَيْتِ", "مِنَ الْمَدْرَسَةِ", "عَلَى الطَّاوِلَةِ"] },
      { titre: "Deux soukouns ne se suivent pas", texte: "Si le mot d'avant finit par un soukoun, il prend une voyelle pour enchaîner : مِنْ + الْبَيْتِ → مِنَ الْبَيْتِ « mina l-bayti » ; لَمْ + الْ… → لَمِ الْ…", exemples: ["مِنَ الْبَيْتِ", "عَنِ الدَّرْسِ", "كَتَبَتِ الْبِنْتُ"] },
    ],
    items: () => ["فِي الْبَيْتِ", "مِنَ الْمَدْرَسَةِ", "عَلَى الطَّاوِلَةِ", "مِنَ الْبَيْتِ", "عَنِ الدَّرْسِ", "كَتَبَتِ الْبِنْتُ", "إِلَى السُّوقِ", "مَعَ الْأَوْلَادِ", "فِي الصَّبَاحِ", "ذَهَبَ الْوَلَدُ"],
  },
  {
    id: "pause",
    titre: "La pause : on ne prononce pas la fin",
    notion: "الْوَقْفُ",
    icone: "⏸️",
    couleur: "or",
    idee: "Quand on s'arrête sur un mot, sa dernière voyelle tombe : كِتَابٌ → « kitāb ».",
    blocs: [
      { texte: "On écrit toutes les voyelles, mais quand on s'arrête (à la fin d'une phrase, ou en lisant un mot seul), on ne prononce pas la dernière voyelle brève ni le tanwīn : كِتَابٌ « kitāb », الْبَيْتِ « al-bayt ».", exemples: ["كِتَابٌ", "الْبَيْتُ", "قَلَمٌ"] },
      { titre: "Deux cas particuliers", texte: "Le tanwīn « an » devient un « ā » long : كِتَابًا → « kitābā ». La tāʾ marbūṭa devient un « a » (ou un léger « h ») : مَدْرَسَةٌ → « madrasa ».", exemples: ["كِتَابًا", "مَدْرَسَةٌ", "شُكْرًا"] },
    ],
    items: (m, h) => ["كِتَابٌ", "كِتَابًا", "مَدْرَسَةٌ", "شُكْرًا", ...vraisMots(m, ["longue", "soukoun", "diphtongue", "chadda", "marbouta", "hamza"], ["tanwin"], h, 12, 6)],
  },
  {
    id: "fins-de-mots",
    titre: "La dernière voyelle bouge",
    notion: "الْإِعْرَابُ",
    icone: "🔄",
    couleur: "rose",
    idee: "La voyelle de la dernière lettre change selon le rôle du mot : الْكِتَابُ, الْكِتَابَ, الْكِتَابِ. Pour lire juste, lis la voyelle écrite.",
    blocs: [
      { texte: "En arabe littéraire, la fin du mot porte une voyelle qui dépend de sa place dans la phrase : « u » pour le sujet (الْكِتَابُ), « a » pour l'objet (الْكِتَابَ), « i » après une préposition (فِي الْكِتَابِ).", exemples: ["الْكِتَابُ", "الْكِتَابَ", "الْكِتَابِ"] },
      { titre: "Avec le tanwīn", texte: "Sans l'article, c'est le tanwīn qui change : كِتَابٌ « kitābun », كِتَابًا « kitāban », كِتَابٍ « kitābin ».", exemples: ["كِتَابٌ", "كِتَابًا", "كِتَابٍ"] },
      { titre: "Dans une phrase", texte: "قَرَأَ الْوَلَدُ الْكِتَابَ « qaraʾa l-waladu l-kitāba » : le garçon (sujet, « u ») a lu le livre (objet, « a »).", exemples: ["قَرَأَ الْوَلَدُ الْكِتَابَ", "جَلَسَ الْوَلَدُ فِي الْبَيْتِ"] },
    ],
    items: (m, h) => {
      const noms = vraisMots(m, ["longue", "soukoun", "diphtongue", "chadda", "marbouta"], ["tanwin"], h, 6, 5).filter((x) => x.endsWith("ٌ"));
      const fins = noms.flatMap((x) => [x, x.replace(/ٌ$/, "ٍ")]);
      return ["الْكِتَابُ", "الْكِتَابَ", "الْكِتَابِ", "كِتَابٌ", "كِتَابًا", "كِتَابٍ", "الْبَيْتُ", "الْبَيْتِ", ...fins];
    },
  },
  {
    id: "mots-longs",
    titre: "Les mots longs, syllabe par syllabe",
    notion: "الْكَلِمَاتُ الطَّوِيلَةُ",
    icone: "🐛",
    couleur: "emeraude",
    idee: "Un long mot n'est qu'une suite de syllabes : coupe-le à chaque voyelle, lis chaque morceau, puis tout d'un trait.",
    blocs: [
      { texte: "يَتَعَلَّمُونَ « ya-ta-ʿal-la-mū-na » (ils apprennent) : chaque consonne avec sa voyelle ouvre une syllabe ; une lettre sans voyelle ou une voyelle longue la ferme ; la chadda ferme une syllabe et ouvre la suivante.", exemples: ["يَتَعَلَّمُونَ", "مُسْتَشْفًى", "اِسْتَقْبَلَ"] },
      { titre: "Ce qui s'ajoute devant et derrière", texte: "Beaucoup de longs mots sont un mot court avec des ajouts : وَ (et), فَ (alors), بِ (avec), لِ (pour), سَـ (bientôt), الْ (le) devant ; ـهُ (son, sa, ses : à lui), ـهَا (son, sa, ses : à elle), ـهُمْ (leur, leurs), ـنَا (notre, nos), ـكُمْ (votre, vos) derrière. Repère d'abord le cœur du mot.", exemples: ["وَبِالْقَلَمِ", "كِتَابُهُمْ", "وَسَيَكْتُبُونَهَا"] },
    ],
    items: (m, h) => {
      const longs = melanger(
        m
          .filter((e) => (e.niveau === "A2" || e.niveau === "B1") && e.nature !== "expression" && !/\s/.test(e.en) && sansHarakat(e.en).length >= 7)
          .map((e) => e.en.normalize("NFC")),
        h,
      ).slice(0, 12);
      return ["يَتَعَلَّمُونَ", "مُسْتَشْفًى", "اِسْتَقْبَلَ", "كِتَابُهُمْ", ...longs];
    },
  },
  {
    id: "phrases",
    titre: "Lire des phrases entières",
    notion: "قِرَاءَةُ الْجُمَلِ",
    icone: "📖",
    couleur: "corail",
    idee: "Tout ensemble : les mots s'enchaînent, l'article se lie, la fin se tait à la pause.",
    blocs: [
      { texte: "Tu sais maintenant tout lire. Lis chaque phrase mot à mot, puis d'un trait : laisse tomber l'alif de liaison au milieu, et la dernière voyelle quand tu t'arrêtes.", exemples: ["هٰذَا كِتَابٌ جَمِيلٌ.", "ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ.", "الشَّمْسُ كَبِيرَةٌ."] },
    ],
    items: (m, h) =>
      melanger(
        m
          .filter((e) => e.niveau === "A1" && e.exEn && e.exEn.split(/\s+/).length <= 5 && e.exEn.split(/\s+/).length >= 3)
          .map((e) => e.exEn!.normalize("NFC")),
        h,
      ).slice(0, 12),
  },
  {
    id: "sans-voyelles",
    titre: "Lire sans les voyelles",
    notion: "الْقِرَاءَةُ بِلَا تَشْكِيلٍ",
    icone: "🦅",
    couleur: "amethyste",
    idee: "Les journaux et les livres n'écrivent pas les harakat : on lit les mots qu'on connaît.",
    blocs: [
      { texte: "Dans la presse et la plupart des livres, les voyelles brèves ne sont pas écrites : كتاب se lit « kitāb » parce qu'on connaît le mot. C'est le vocabulaire qui te permet de lire sans voyelles : plus tu connais de mots, plus tu lis vite.", exemples: ["كِتَابٌ", "مَدْرَسَةٌ", "بَيْتٌ"] },
      { titre: "Le contexte aide", texte: "علم peut se lire عِلْمٌ (la science), عَلَمٌ (un drapeau) ou عَلِمَ (il a su) : c'est la phrase qui tranche. Lis d'abord les mots que tu connais, et devine les autres.", exemples: ["عِلْمٌ", "عَلَمٌ", "عَلِمَ"] },
    ],
    items: (m, h) => vraisMots(m, ["tanwin", "longue", "soukoun", "diphtongue", "chadda", "marbouta", "maqsoura", "hamza"], [], h, 14, 6).filter((x) => x.length > 3),
  },
];

export const etapeLecture = (id: string) => ETAPES_LECTURE.find((e) => e.id === id);
/** La série où se garde le meilleur score d'une étape (synchronisée avec les autres progrès). */
export const serieLecture = (id: string) => `l:ar:${id}`;

/**
 * Les autres fins d'un mot (l'iʿrāb) : الْكِتَابُ → الْكِتَابَ, الْكِتَابِ ; كِتَابٌ → كِتَابٍ, كِتَابًا.
 * L'accusatif indéfini prend un alif d'appui (كِتَابًا), sauf après ة, ى, une hamza sur alif (مَبْدَأً)
 * et un ء précédé d'un alif (سَمَاءً). Après un ء précédé d'une autre lettre, l'alif s'écrit : la hamza
 * reste sur la ligne après une lettre qui ne se lie pas (جُزْءًا), elle monte sur une dent sinon (شَيْئًا).
 */
export function autresFins(mot: string): string[] {
  const fin = mot.normalize("NFC").match(/^(.*?)([\u064B-\u0652]+)(ا?)$/u);
  if (!fin) return [];
  const [, corps, signes] = fin;
  const TANWINS = [TANWIN_U, TANWIN_I, TANWIN_A];
  const BREVES_FIN = [DAMMA, KASRA, FATHA];
  const famille = [TANWINS, BREVES_FIN].find((f) => f.some((x) => signes.includes(x)));
  if (!famille || !corps) return [];
  const actuelle = famille.find((x) => signes.includes(x))!;
  const nu = sansHarakat(corps);
  const derniere = nu.slice(-1);
  const avant = nu.slice(-2, -1);
  return famille
    .filter((x) => x !== actuelle)
    .map((x) => {
      if (x !== TANWIN_A || "ةىأ".includes(derniere) || (derniere === "ء" && "اآ".includes(avant))) return (corps + signes.replace(actuelle, x)).normalize("NFC");
      // Une hamza sur la ligne après une lettre qui se lie monte sur une dent : شَيْءٌ → شَيْئًا.
      const base = derniere === "ء" && avant && !NON_LIANTES.has(avant) ? corps.replace(/ء$/u, "ئ") : corps;
      return (base + signes.replace(actuelle, x) + "ا").normalize("NFC");
    });
}

/** Les lettres qui ne se lient pas à la suivante. */
const NON_LIANTES = new Set([..."اأإآٱدذرزوؤةء"]);

/* ---------- « Lis tout seul » : des mots de 2, 3, 4, 5 lettres et plus ---------- */

/** Le nombre de lettres d'un mot (sans les signes). */
export const nombreDeLettres = (mot: string) => sansHarakat(mot.normalize("NFC")).replace(/[^\u0621-\u064A\u0671]/g, "").length;

/** Les niveaux de « Lis tout seul » : le nombre de lettres (5 : cinq et plus). */
export const NIVEAUX_SEUL = [2, 3, 4, 5] as const;

/** Un mot seul, fait de lettres et de signes ordinaires (sans tiret ni chiffre). */
const MOT_SIMPLE = /^[\u0621-\u063A\u0641-\u0652\u0670\u0671]+$/;

/** L'« étape » d'un niveau de « Lis tout seul » (« seul-2 » … « seul-5 »), pour les points et le suivi. */
export const etapeSeul = (n: number) => `seul-${n}`;
export const estEtapeSeul = (id: string) => /^seul-[2-5]$/.test(id);

/** Des vrais mots du vocabulaire, de n lettres (n = 5 : cinq et plus), du plus courant au moins courant. */
export function motsParLongueur(mots: Entree[], n: number, h: () => number, combien = 10): Entree[] {
  const bons = mots.filter((e) => {
    if (/\s/.test(e.en) || e.nature === "expression" || !["A1", "A2", "B1"].includes(e.niveau) || !MOT_SIMPLE.test(e.en.normalize("NFC"))) return false;
    const l = nombreDeLettres(e.en);
    return n >= 5 ? l >= 5 && l <= 9 : l === n;
  });
  const vus = new Set<string>();
  const uniques = melanger(bons, h).filter((e) => !vus.has(e.en) && !!vus.add(e.en));
  // Les mots les plus simples d'abord : A1, puis A2, puis B1.
  return ["A1", "A2", "B1"].flatMap((niv) => uniques.filter((e) => e.niveau === niv)).slice(0, combien);
}

/** Ce qu'il faut voir dans un mot pour bien le lire : un conseil par signe présent. */
export function expliquerMot(mot: string): string[] {
  const m = mot.normalize("NFC");
  const notes: string[] = [];
  const g = grappes(m);
  const art = traits.article(m) ? 1 : -1;
  const uniques = (l: string[]) => [...new Set(l)].map((x) => `« ${x} »`).join(", ");
  if (art === 1) {
    const apres = g[2]?.lettre ?? "";
    notes.push(SOLAIRES.has(apres) ? `L'article الْـ devant « ${apres} », lettre solaire : le lām ne se dit pas, la lettre se double.` : `L'article الْـ devant « ${apres} », lettre lunaire : on dit « al- ».`);
  }
  const doubles = g.filter((x, i) => x.signes.includes(CHADDA) && !(art === 1 && i === 2)).map((x) => x.lettre);
  if (doubles.length) notes.push(`La chadda sur ${uniques(doubles)} : la lettre se dit deux fois, la première sans voyelle.`);
  const diphtongue = (i: number) => "وي".includes(g[i].lettre) && i > 0 && g[i - 1].signes.includes(FATHA);
  const sakines = g.filter((x, i) => x.signes.includes(SOUKOUN) && i !== art && !diphtongue(i)).map((x) => x.lettre);
  if (sakines.length) notes.push(`Le soukoun sur ${uniques(sakines)} : la lettre se dit sans voyelle et ferme la syllabe.`);
  if (traits.longue(m)) notes.push("Une voyelle longue (ا après « a », ي après « i », و après « u ») : on tient le son deux temps.");
  if (traits.diphtongue(m)) notes.push("و ou ي sans voyelle après une fatha : « aw » ou « ay », d'une seule émission.");
  if (traits.tanwin(m)) notes.push("Le tanwīn (le signe doublé) à la fin : on ajoute un « n » à la voyelle : « -un », « -in », « -an ».");
  if (traits.marbouta(m)) notes.push("La tāʾ marbūṭa ة : « t » avec sa voyelle, « a » quand on s'arrête.");
  if (traits.maqsoura(m)) notes.push(/\u064B[\u0651\u0652]*\u0649$/u.test(m) ? "Le ى final, sans points, ne se prononce pas ici : on lit le tanwīn « -an » (هُدًى « hudan »)." : "Le ى final, sans points : il se lit « ā ».");
  if (traits.madda(m)) notes.push("La madda آ : une hamza suivie d'un « ā » long.");
  if (traits.suscrit(m)) notes.push("Le petit alif ـٰ : un « ā » long, écrit en petit au-dessus de la lettre.");
  if (traits.hamza(m)) notes.push("La hamza ء : un coup de glotte, comme entre les deux « a » de « Ah ! Ah ! ».");
  if (traits.lamAlif(m)) notes.push("Le lām-alif لا : un lām suivi d'un alif, enlacés.");
  if (/^ا[ِ]?[^لا]/.test(m) && !traits.article(m) && !/^[أإآ]/.test(m)) notes.push("L'alif de liaison au début : il se dit seulement quand on commence par ce mot.");
  if (!notes.length) notes.push("Chaque lettre porte sa voyelle : lis-les une par une, puis d'un trait.");
  // Des espaces insécables dans les guillemets : « ش » ne se coupe pas en fin de ligne.
  return notes.map((x) => x.replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»"));
}

/* ---------- L'entraînement ---------- */

/** Les leurres d'un mot : une voyelle changée, une lettre voisine, une longueur ou un signe oublié. */
export function variantes(mot: string, hasard: () => number, n = 3): string[] {
  const g = grappes(mot.normalize("NFC"));
  const sortie = new Set<string>();
  const ecrire = (x: Grappe[]) => x.map((c) => c.lettre + c.signes).join("").normalize("NFC");
  const VOISINES: Record<string, string> = { ب: "تن", ت: "بث", ث: "تب", ن: "بت", ج: "حخ", ح: "جخ", خ: "حج", د: "ذ", ذ: "د", ر: "ز", ز: "ر", س: "ش", ش: "س", ص: "ض", ض: "ص", ط: "ظ", ظ: "ط", ع: "غ", غ: "ع", ف: "ق", ق: "فك", ك: "ق", ه: "ة", ة: "ه", ي: "ى", ى: "ي", م: "ن", ل: "ن" };
  // L'alif et le lām de l'article restent intacts (un leurre « انشَّمْسُ » ne tromperait personne).
  const debut = g.length > 2 && g[0].lettre === "ا" && g[1].lettre === "ل" ? 2 : 0;
  for (let essai = 0; essai < 40 && sortie.size < n; essai++) {
    const x = g.map((c) => ({ ...c }));
    const i = debut + Math.floor(hasard() * (x.length - debut));
    const c = x[i];
    const choix = hasard();
    if (choix < 0.5 && /[َ-ِ]/.test(c.signes)) {
      const actuelle = c.signes.match(/[َ-ِ]/)![0];
      const autres = BREVES.filter((b) => b !== actuelle);
      c.signes = c.signes.replace(actuelle, pioche(autres, hasard));
    } else if (choix < 0.8 && VOISINES[c.lettre]) {
      c.lettre = pioche([...VOISINES[c.lettre]], hasard);
    } else if (c.signes.includes(CHADDA)) {
      c.signes = c.signes.replace(CHADDA, "");
    } else if (/[ً-ٍ]/.test(c.signes)) {
      const actuel = c.signes.match(/[ً-ٍ]/)![0];
      c.signes = c.signes.replace(actuel, pioche([TANWIN_A, TANWIN_I, TANWIN_U].filter((t) => t !== actuel), hasard));
    } else continue;
    const w = ecrire(x);
    if (w !== ecrire(g)) sortie.add(w);
  }
  return [...sortie];
}
