/*
 * Le moteur du tajwīd. Il lit un verset du Coran et y trouve les règles qui s'appliquent : nūn sākina et
 * tanwīn, mīm sākina, ghunna, lām de l'article, qalqala, allongements (madd), lām du nom d'Allah, rāʾ lourd
 * ou léger, idghām entre lettres, lettres muettes, alif de liaison.
 *
 * Le texte est le rasm ʿuthmānī de Tanzil, dans la lecture de Ḥafṣ ʿan ʿĀṣim.
 *
 * Ce texte porte déjà le tajwīd :
 * - un nūn qui se cache n'a pas de soukoun ;
 * - la lettre où il se fond porte la chadda ;
 * - un petit mīm (ۢ) annonce l'iqlāb ;
 * - la madda (ٓ) annonce un allongement de plus de deux temps.
 *
 * Le moteur s'en sert, et il le contrôle : quand sa règle ne s'accorde pas avec les signes du texte, il le
 * dit (`desaccord`), et le script de construction refuse alors l'exemple.
 *
 * Chaque règle trouvée est une « marque » : le mot, les lettres concernées (de la première à la
 * dernière, en grappes : une lettre et ses signes), la règle, et parfois une précision.
 * Le verset est lu d'une traite, avec un arrêt à sa fin : rien ne passe d'un verset à l'autre.
 */

/* ---------- Les signes ---------- */

export const FATHA = "َ";
export const DAMMA = "ُ";
export const KASRA = "ِ";
export const TANWIN_A = "ً";
export const TANWIN_U = "ٌ";
export const TANWIN_I = "ٍ";
export const CHADDA = "ّ";
export const SOUKOUN = "ْ";
export const MADDA = "ٓ";
export const HAMZA_HAUTE = "ٔ";
export const ALIF_SUSCRIT = "ٰ";
export const ALIF_WASL = "ٱ";
/** Petit zéro rond : la lettre ne se prononce jamais (قَالُوا۟, أُو۟لَٰٓئِكَ). */
export const MUETTE = "۟";
/** Petit zéro rectangulaire : la lettre ne se prononce qu'à l'arrêt (أَنَا۠). */
export const MUETTE_LIAISON = "۠";
/** Petit mīm : iqlāb (مِنۢ بَعْدِ, أَلِيمٌۢ بِمَا). */
export const PETIT_MIM = "ۢ";
export const PETIT_MIM_BAS = "ۭ";
/** Petit wāw et petit yāʾ : une voyelle longue que le rasm n'écrit pas (la ṣila de إِنَّهُۥ, بِهِۦ). */
export const PETIT_WAW = "ۥ";
export const PETIT_YA = "ۦ";
export const IMALA = "۪";
export const ISHMAM = "۫";
export const TASHIL = "۬";

const MARQUES = /[ً-ٰٟۖ-ۜ۟-۪ۤۧۨ-ۭ]/;
const HARAKAT = /[ً-ْ]/;
const HAMZAS = new Set([..."ءأإؤئ"]);

export const LETTRES_HALQ = new Set([..."ءأإؤئهعحغخ"]);
export const LETTRES_IKHFA = new Set([..."تثجدذزسشصضطظفقك"]);
export const LETTRES_QALQALA = new Set([..."قطبجد"]);
export const LETTRES_ISTILA = new Set([..."خصضغطقظ"]);
export const LETTRES_SOLAIRES = new Set([..."تثدذرزسشصضطظلن"]);
const IDGHAM_GHUNNA = new Set([..."ينمو"]);
const IDGHAM_SANS = new Set([..."لر"]);

/* ---------- Les règles ---------- */

export type IdRegle =
  | "izhar-halqi"
  | "idgham-ghunna"
  | "idgham-sans-ghunna"
  | "iqlab"
  | "ikhfa"
  | "izhar-mutlaq"
  | "tanwin-liaison"
  | "ikhfa-shafawi"
  | "idgham-shafawi"
  | "izhar-shafawi"
  | "ghunna"
  | "lam-qamariyya"
  | "lam-shamsiyya"
  | "qalqala-sughra"
  | "qalqala-kubra"
  | "madd-tabii"
  | "madd-badal"
  | "madd-iwad"
  | "madd-sila-sughra"
  | "madd-sila-kubra"
  | "madd-muttasil"
  | "madd-munfasil"
  | "madd-lazim-muthaqqal"
  | "madd-lazim-mukhaffaf"
  | "madd-arid"
  | "madd-lin"
  | "madd-lazim-harfi"
  | "madd-lin-lazim"
  | "madd-harfi-tabii"
  | "voyelle-ecourtee"
  | "ra-lourd"
  | "ra-leger"
  | "allah-lourd"
  | "allah-leger"
  | "idgham-mithlayn"
  | "idgham-mutajanisayn"
  | "idgham-mutaqaribayn"
  | "lettre-muette"
  | "wasl-muet"
  | "wasl-debut"
  | "sakta";

/** Une règle trouvée dans un verset. */
export type Marque = {
  regle: IdRegle;
  /** L'indice du mot dans le verset. */
  mot: number;
  /** Les lettres concernées dans ce mot (indices de grappes, bornes comprises). */
  de: number;
  a: number;
  /** La règle passe au mot suivant (nūn sākin et première lettre du mot suivant). */
  suite?: boolean;
  /** Le mot d'avant décide (la voyelle avant le lām d'Allah, avant l'alif de liaison). */
  avant?: boolean;
  /** La lettre qui décide (celle qui suit le nūn, le mīm, la voyelle longue…). */
  lettre?: string;
  /** Une précision : la voyelle de l'alif de liaison au début (« a », « i », « u »), le nom de la lettre isolée… */
  note?: string;
};

/** Une lettre et ses signes ; `o` garde l'écriture d'origine (pour l'affichage). */
export type Grappe = { l: string; m: string; o: string };

/**
 * Les grappes d'un mot. Deux écritures sont ramenées à leur sens :
 * - `آ` est un alif de prolongation qui porte la madda ;
 * - `ـٔ` est une hamza posée sur un trait.
 */
export function grappes(mot: string): Grappe[] {
  const g: Grappe[] = [];
  for (const c of mot.normalize("NFC")) {
    if (MARQUES.test(c) && g.length) {
      g[g.length - 1].m += c;
      g[g.length - 1].o += c;
    } else g.push({ l: c, m: "", o: c });
  }
  for (const x of g) {
    if (x.l === "آ") {
      x.l = "ا";
      x.m = MADDA + x.m;
    } else if (x.l === "ـ" && x.m.includes(HAMZA_HAUTE)) {
      x.l = "ء";
      x.m = x.m.replace(HAMZA_HAUTE, "");
    }
  }
  return g;
}

type Voyelle = "a" | "u" | "i" | "an" | "un" | "in" | "";
export const voyelle = (g: Grappe | undefined): Voyelle => {
  if (!g) return "";
  if (g.m.includes(TANWIN_A)) return "an";
  if (g.m.includes(TANWIN_U)) return "un";
  if (g.m.includes(TANWIN_I)) return "in";
  if (g.m.includes(FATHA)) return "a";
  if (g.m.includes(DAMMA)) return "u";
  if (g.m.includes(KASRA)) return "i";
  return "";
};
/** Muette en lisant d'une traite (le zéro rond toujours, le zéro rectangulaire hors de l'arrêt). */
const muette = (g: Grappe | undefined) => !!g && (g.m.includes(MUETTE) || g.m.includes(MUETTE_LIAISON));
const tanwin = (g: Grappe | undefined) => !!g && /[ً-ٍ]/.test(g.m);
const nue = (g: Grappe | undefined) => !!g && !HARAKAT.test(g.m);
export const estHamza = (l: string | undefined) => !!l && HAMZAS.has(l);
const sila = (g: Grappe | undefined) => !!g && (g.l === PETIT_WAW || g.l === PETIT_YA);

/** Un verset : ses mots tels qu'écrits, et en grappes. */
export type Verset = { sourate: number; verset: number; textes: string[]; mots: Grappe[][] };

export function lireVerset(sourate: number, verset: number, texte: string): Verset {
  const textes = texte.normalize("NFC").split(/\s+/).filter(Boolean);
  return { sourate, verset, textes, mots: textes.map(grappes) };
}

/**
 * La grappe est-elle une lettre de prolongation (voyelle longue) ? Laquelle : « a », « u » ou « i ».
 * - un alif ou un alif maqṣūra sans signe après une fatha ;
 * - un wāw ou un alif maqṣūra qui ne portent que l'alif suscrit (ٱلصَّلَوٰةَ, عَلَىٰ), après une fatha ;
 * - un wāw sans signe après une damma ;
 * - un yāʾ (ou ى) sans signe après une kasra ;
 * - le petit wāw après une damma et le petit yāʾ après une kasra.
 */
export function prolongation(mot: Grappe[], i: number): "a" | "u" | "i" | null {
  const g = mot[i];
  // Une lettre muette entre les deux ne compte pas : وَجِا۟ىٓءَ « wa-jīʾa » (al-Fajr 89:23).
  let j = i - 1;
  while (j > 0 && mot[j].m.includes(MUETTE)) j--;
  const avant = mot[j];
  if (!g || !avant || g.m.includes(MUETTE) || !nue(g)) return null;
  const va = voyelle(avant);
  if (g.l === PETIT_WAW) return va === "u" ? "u" : null;
  if (g.l === PETIT_YA) return va === "i" ? "i" : null;
  if (g.l === "ا") return va === "a" ? "a" : null;
  if (g.l === "ى") return va === "a" || (g.m.includes(ALIF_SUSCRIT) && !va) ? "a" : va === "i" ? "i" : null;
  if (g.l === "و") return g.m.includes(ALIF_SUSCRIT) && va === "a" ? "a" : va === "u" ? "u" : null;
  if (g.l === "ي") return va === "i" ? "i" : null;
  return null;
}

/** La lettre porte une fatha et l'alif suscrit : elle se dit avec un « ā » (ٱلرَّحْمَٰنِ, هَٰذَا). */
const alifSuscrit = (g: Grappe | undefined) => !!g && g.m.includes(ALIF_SUSCRIT) && g.m.includes(FATHA) && g.l !== "ى";

/** Support muet d'un tanwīn fatha (عَلِيمًا, هُدًى) ou siège muet de l'alif suscrit (ٱلصَّلَوٰةَ : le wāw). */
function support(mot: Grappe[], i: number): boolean {
  const g = mot[i];
  if (!g || !nue(g)) return false;
  if ((g.l === "ا" || g.l === "ى") && tanwin(mot[i - 1])) return true;
  return false;
}

/** La grappe se prononce-t-elle en lisant d'une traite ? */
function prononcee(v: Verset, w: number, i: number): boolean {
  const mot = v.mots[w];
  const g = mot[i];
  if (g.l === ALIF_WASL || muette(g) || g.l === "ـ" || support(mot, i)) return false;
  // Une consonne sans aucun signe devant une lettre doublée s'y fond (le lām solaire, قَد تَّبَيَّنَ, قُل رَّبِّ).
  if (!g.m && !"اويى".includes(g.l) && !sila(g)) {
    if (lettreApres(v, w, i)?.m.includes(CHADDA)) return false;
  }
  return true;
}
const premiere = (mot: Grappe[]) => mot.find((g) => g.l !== ALIF_WASL);
/** La grappe écrite juste après (dans le mot, en sautant les lettres muettes ; sinon au début du mot suivant). */
function lettreApres(v: Verset, w: number, i: number): Grappe | undefined {
  const mot = v.mots[w];
  for (let k = i + 1; k < mot.length; k++) if (!mot[k].m.includes(MUETTE) && !support(mot, k)) return mot[k];
  return v.mots[w + 1] ? premiere(v.mots[w + 1]) : undefined;
}

/** La prochaine lettre prononcée après (w, i), dans le verset ; les lettres de la ṣila sont des voyelles. */
function suivante(v: Verset, w: number, i: number): { w: number; i: number; g: Grappe } | null {
  let mw = w;
  let mi = i + 1;
  while (mw < v.mots.length) {
    const mot = v.mots[mw];
    while (mi < mot.length) {
      if (prononcee(v, mw, mi) && !sila(mot[mi]) && !prolongation(mot, mi)) return { w: mw, i: mi, g: mot[mi] };
      mi++;
    }
    mw++;
    mi = 0;
  }
  return null;
}

/** La dernière lettre prononcée d'un mot à l'arrêt (la ṣila tombe, l'alif du tanwīn fatha aussi). */
export function derniere(mot: Grappe[]): number {
  let k = mot.length - 1;
  while (k > 0 && (mot[k].m.includes(MUETTE) || sila(mot[k]) || support(mot, k))) k--;
  return k;
}

/** La dernière lettre prononcée d'un mot en lisant d'une traite. */
function derniereEnLiaison(mot: Grappe[]): number {
  let k = mot.length - 1;
  while (k > 0 && (muette(mot[k]) || support(mot, k))) k--;
  return k;
}

/* ---------- Les mots à part ---------- */

/** Les lettres isolées du début des sourates (الٓمٓ, كٓهيعٓصٓ…) : un mot sans aucune voyelle. */
export function estMuqattaa(v: Verset, w: number): boolean {
  const premier = v.verset === 1 || (v.sourate === 42 && v.verset === 2);
  return premier && w === 0 && v.mots[w].every((g) => !HARAKAT.test(g.m));
}

/** Le nom de chaque lettre isolée, et sa durée. */
export const LETTRES_ISOLEES: Record<string, { nom: string; ar: string; temps: "0" | "2" | "6" | "4 ou 6" }> = {
  ا: { nom: "alif", ar: "أَلِفْ", temps: "0" },
  ل: { nom: "lām", ar: "لَامْ", temps: "6" },
  م: { nom: "mīm", ar: "مِيمْ", temps: "6" },
  ص: { nom: "ṣād", ar: "صَادْ", temps: "6" },
  ر: { nom: "rā", ar: "رَا", temps: "2" },
  ك: { nom: "kāf", ar: "كَافْ", temps: "6" },
  ه: { nom: "hā", ar: "هَا", temps: "2" },
  ي: { nom: "yā", ar: "يَا", temps: "2" },
  ع: { nom: "ʿayn", ar: "عَيْنْ", temps: "4 ou 6" },
  ط: { nom: "ṭā", ar: "طَا", temps: "2" },
  س: { nom: "sīn", ar: "سِينْ", temps: "6" },
  ح: { nom: "ḥā", ar: "حَا", temps: "2" },
  ق: { nom: "qāf", ar: "قَافْ", temps: "6" },
  ن: { nom: "nūn", ar: "نُونْ", temps: "6" },
};

/** Les pauses brèves (sakta) de Ḥafṣ par la voie de la Shāṭibiyya qui tombent à l'intérieur d'un verset : sourate:verset:mot (la quatrième, après عِوَجًا en 18:1, est à la fin du verset). */
const SAKTAS = new Set(["36:52:5", "75:27:1", "83:14:1"]);

/** Les verbes dont l'alif de liaison se dit « i » malgré la damma de leur troisième lettre (voyelle non d'origine). */
const WASL_I_MALGRE_DAMMA = /^ٱ(?:مْشُوا|بْنُوا|قْضُوٓا|قْضُوا|ئْتُوا|ئْتُونِى)/;
/** Les noms dont l'alif de liaison se dit « i » (ٱبْنٌ, ٱمْرَأَةٌ, ٱسْمٌ, ٱثْنَانِ…). */
const WASL_NOMS = /^ٱ(?:بْن|بْنَت|مْرَأَ|مْرُؤ|مْرِئ|سْم|ثْن)/;

/* ---------- L'analyse ---------- */

/** Les règles d'un verset, lu d'une traite et arrêté à sa fin. */
export function analyser(v: Verset): Marque[] {
  const marques: Marque[] = [];
  const dernierMot = v.mots.length - 1;
  const cle = (w: number) => `${v.sourate}:${v.verset}:${w}`;

  v.mots.forEach((mot, w) => {
    if (estMuqattaa(v, w)) {
      mot.forEach((g, i) => {
        const nom = LETTRES_ISOLEES[g.l];
        if (!nom || nom.temps === "0") return;
        const regle: IdRegle = nom.temps === "6" ? "madd-lazim-harfi" : nom.temps === "4 ou 6" ? "madd-lin-lazim" : "madd-harfi-tabii";
        marques.push({ regle, mot: w, de: i, a: i, note: nom.nom });
      });
      return;
    }
    const fin = derniere(mot);
    const finLiaison = derniereEnLiaison(mot);
    const motFinal = w === dernierMot;

    mot.forEach((g, i) => {
      const s = suivante(v, w, i);
      const memeMot = s?.w === w;
      // La lettre sur laquelle on s'arrête, à la fin du verset ; elle devient sākina, sauf le tanwīn fatha (« ʿalīmā »).
      const arret = motFinal && i === fin;
      const arretSakin = arret && !(g.m.includes(TANWIN_A) && g.l !== "ة");

      // Les lettres muettes, et l'alif de liaison.
      if (g.m.includes(MUETTE) || (g.m.includes(MUETTE_LIAISON) && !arret)) marques.push({ regle: "lettre-muette", mot: w, de: i, a: i });
      if (g.l === ALIF_WASL) {
        if (w === 0 && i === 0) marques.push({ regle: "wasl-debut", mot: w, de: 0, a: 0, note: voyelleDuWasl(v.textes[0], mot) });
        else marques.push({ regle: "wasl-muet", mot: w, de: i, a: i, avant: i === 0 });
      }

      // Les pauses brèves de Ḥafṣ (مَنْ ۜ رَاقٍ, بَلْ ۜ رَانَ, مَرْقَدِنَا ۜ هَٰذَا).
      if (SAKTAS.has(cle(w)) && i === finLiaison) marques.push({ regle: "sakta", mot: w, de: i, a: i, suite: w < dernierMot });

      // Le nūn sākin et le tanwīn.
      const nunSakin = g.l === "ن" && !voyelle(g) && !g.m.includes(CHADDA) && !muette(g);
      if ((nunSakin || tanwin(g)) && s && !arret && !SAKTAS.has(cle(w))) {
        const versWasl = !memeMot && v.mots[w + 1]?.[0]?.l === ALIF_WASL;
        if (tanwin(g) && versWasl) {
          marques.push({ regle: "tanwin-liaison", mot: w, de: i, a: i, suite: true });
        } else if (!versWasl) {
          const l = s.g.l;
          let regle: IdRegle | null = null;
          if (LETTRES_HALQ.has(l)) regle = "izhar-halqi";
          else if (l === "ب") regle = "iqlab";
          else if (IDGHAM_GHUNNA.has(l)) regle = memeMot ? "izhar-mutlaq" : "idgham-ghunna";
          else if (IDGHAM_SANS.has(l)) regle = "idgham-sans-ghunna";
          else if (LETTRES_IKHFA.has(l)) regle = "ikhfa";
          if (regle) marques.push({ regle, mot: w, de: i, a: i, suite: !memeMot, lettre: l });
        }
      }

      // Le mīm sākin.
      if (g.l === "م" && !voyelle(g) && !g.m.includes(CHADDA) && !muette(g) && s && !arret) {
        const l = s.g.l;
        const regle: IdRegle = l === "ب" ? "ikhfa-shafawi" : l === "م" ? "idgham-shafawi" : "izhar-shafawi";
        marques.push({ regle, mot: w, de: i, a: i, suite: !memeMot, lettre: l });
      }

      // Le nūn et le mīm doublés : une ghunna de deux temps.
      if ((g.l === "ن" || g.l === "م") && g.m.includes(CHADDA)) marques.push({ regle: "ghunna", mot: w, de: i, a: i });

      // Le lām de l'article.
      if (estLamArticle(mot, i) && !estAllah(mot)) {
        const apres = mot[i + 1];
        if (g.m.includes(SOUKOUN) && !LETTRES_SOLAIRES.has(apres.l)) marques.push({ regle: "lam-qamariyya", mot: w, de: i, a: i + 1, lettre: apres.l });
        else if (!g.m && apres.m.includes(CHADDA)) marques.push({ regle: "lam-shamsiyya", mot: w, de: i, a: i + 1, lettre: apres.l });
        // Le lām de l'article se fond dans le lām du mot : une seule lettre écrite, doublée (ٱلَّذِينَ, ٱلَّيْلِ, لِلَّذِينَ).
        else if (g.m.includes(CHADDA)) marques.push({ regle: "lam-shamsiyya", mot: w, de: i, a: i, lettre: g.l });
      }

      // La qalqala.
      if (LETTRES_QALQALA.has(g.l)) {
        if (arretSakin) marques.push({ regle: "qalqala-kubra", mot: w, de: i, a: i });
        else if (g.m.includes(SOUKOUN)) marques.push({ regle: "qalqala-sughra", mot: w, de: i, a: i });
      }

      // Les idghām entre lettres : la première ne porte aucun signe, la suivante porte la chadda.
      if (s && !g.m && !"نمويىا".includes(g.l) && g.l !== ALIF_WASL && !sila(g) && !arret) {
        const paire = g.l + s.g.l;
        const doublee = s.g.m.includes(CHADDA);
        let type: IdRegle | null = null;
        if (doublee && g.l === s.g.l) type = "idgham-mithlayn";
        else if (doublee && /^(تط|دت|تد|ذظ|ثذ|بم)$/.test(paire)) type = "idgham-mutajanisayn";
        else if (paire === "طت" && memeMot) type = "idgham-mutajanisayn"; // بَسَطتَ : idghām incomplet, le ṭāʾ garde son poids
        else if (doublee && (paire === "قك" || (paire === "لر" && !memeMot))) type = "idgham-mutaqaribayn";
        if (type && !(g.l === "ل" && estLamArticle(mot, i))) marques.push({ regle: type, mot: w, de: i, a: i, suite: !memeMot, lettre: s.g.l });
      }
      // Le wāw et le yāʾ de līn qui se fondent dans la même lettre (عَصَوا۟ وَّكَانُوا۟).
      if ((g.l === "و" || g.l === "ي" || g.l === "ى") && !g.m && voyelle(mot[i - 1]) === "a" && !prolongation(mot, i) && s && !memeMot && s.g.l === (g.l === "ى" ? "ي" : g.l) && s.g.m.includes(CHADDA)) {
        marques.push({ regle: "idgham-mithlayn", mot: w, de: i, a: i, suite: true, lettre: s.g.l });
      }

      // Les allongements.
      const madd = allongement(v, w, i);
      if (madd) marques.push(madd);
      // Le līn à l'arrêt : wāw ou yāʾ sākin après une fatha, juste avant la dernière lettre (قُرَيْشٍ, خَوْفٍ).
      if ((g.l === "و" || g.l === "ي" || g.l === "ى") && g.m.includes(SOUKOUN) && voyelle(mot[i - 1]) === "a" && motFinal && i === fin - 1) {
        const derniereLettre = mot[fin];
        if (!(derniereLettre.m.includes(TANWIN_A) && derniereLettre.l !== "ة")) marques.push({ regle: "madd-lin", mot: w, de: i - 1, a: i });
      }
      // Le tanwīn fatha sur lequel on s'arrête devient un « ā » de deux temps (madd ʿiwaḍ).
      if (arret && g.m.includes(TANWIN_A) && g.l !== "ة") marques.push({ regle: "madd-iwad", mot: w, de: i, a: Math.min(mot.length - 1, i + 1) });

      // Le rāʾ.
      if (g.l === "ر" && prononcee(v, w, i)) {
        const [r, raison] = raLourd(v, w, i, arretSakin);
        if (r !== null) marques.push({ regle: r ? "ra-lourd" : "ra-leger", mot: w, de: i, a: i, note: raison });
      }
    });

    // Le lām du nom d'Allah.
    if (estAllah(mot)) {
      const iLam = mot.findIndex((x, j) => x.l === "ل" && x.m.includes(CHADDA) && mot[j + 1]?.l === "ه");
      if (iLam > 0) {
        const [lourd, raison] = lamAllah(v, w, iLam);
        marques.push({ regle: lourd ? "allah-lourd" : "allah-leger", mot: w, de: iLam, a: iLam, avant: w > 0 && mot[0].l === ALIF_WASL, note: raison });
      }
    }
  });
  return marques;
}

/** Le squelette d'un mot : ses lettres seules (l'alif de liaison compte pour un alif). */
const squelette = (mot: Grappe[]) =>
  mot
    .filter((g) => !sila(g) && g.l !== "ـ")
    .map((g) => (g.l === ALIF_WASL ? "ا" : g.l))
    .join("");

/** Le mot est-il le nom d'Allah (ٱللَّهُ, بِٱللَّهِ, لِلَّهِ, وَتَٱللَّهِ, ٱللَّهُمَّ, ءَآللَّهُ…) ? */
export const estAllah = (mot: Grappe[]) => /^(?:[وف]?(?:ت|ب|أب|أ|ء)?)?(?:ال|ا|ل)?لله(?:م)?$/.test(squelette(mot)) && squelette(mot).includes("لله");

/** Le lām de l'article : après ٱ (ٱلْ, وَٱلْ, بِٱلْ), après le لِ de لِلْ, ou après ءَآ (ءَآلذَّكَرَيْنِ). */
function estLamArticle(mot: Grappe[], i: number): boolean {
  const g = mot[i];
  const avant = mot[i - 1];
  if (g?.l !== "ل" || !avant || !mot[i + 1]) return false;
  if (g.m.includes(SOUKOUN) && LETTRES_SOLAIRES.has(mot[i + 1].l)) return false;
  if (avant.l === ALIF_WASL) return i === 1 || (i <= 4 && mot.slice(0, i - 1).every((x) => "وفبكتأل".includes(x.l) && voyelle(x)));
  if (avant.l === "ل" && voyelle(avant) === "i") return i === 1 || (i === 2 && "وف".includes(mot[0].l));
  if (avant.l === "ا" && avant.m.includes(MADDA) && estHamza(mot[i - 2]?.l)) return true;
  return false;
}

/** La voyelle de l'alif de liaison quand on commence par lui. */
function voyelleDuWasl(texte: string, mot: Grappe[]): "a" | "i" | "u" {
  if (estLamArticle(mot, 1)) return "a";
  if (WASL_NOMS.test(texte)) return "i";
  if (WASL_I_MALGRE_DAMMA.test(texte)) return "i";
  const troisieme = mot[1]?.m.includes(CHADDA) ? mot[1] : mot[2];
  return voyelle(troisieme) === "u" ? "u" : "i";
}

/** Les allongements : la voyelle longue en (w, i), s'il y en a une. */
function allongement(v: Verset, w: number, i: number): Marque | null {
  const mot = v.mots[w];
  const g = mot[i];
  const p = prolongation(mot, i);
  const suscrit = alifSuscrit(g);
  const pauseALif = g.m.includes(MUETTE_LIAISON) && w === v.mots.length - 1 && i === mot.length - 1 && voyelle(mot[i - 1]) === "a";
  if (!p && !suscrit && !pauseALif) return null;
  // L'alif au zéro rectangulaire (أَنَا۠, ٱلظُّنُونَا۠) ne se dit qu'à l'arrêt : en lisant d'une traite, il n'y a pas de madd.
  if (g.m.includes(MUETTE_LIAISON) && !pauseALif) return null;
  const de = p || pauseALif ? i - 1 : i;
  const s = suivante(v, w, i);
  const memeMot = s?.w === w;
  const motFinal = w === v.mots.length - 1;
  const fin = derniere(mot);
  const marque = (regle: IdRegle): Marque => ({
    regle,
    mot: w,
    de,
    a: i,
    lettre: s?.g.l,
    suite: ["madd-munfasil", "madd-sila-kubra", "madd-sila-sughra", "voyelle-ecourtee"].includes(regle) ? !memeMot && !!s : undefined,
  });

  if (pauseALif) return marque("madd-tabii");
  // À l'arrêt, la ṣila tombe (إِنَّهُۥ → « innah »).
  if (sila(g) && motFinal && i > fin) return null;

  if (g.m.includes(MADDA)) {
    if (memeMot && estHamza(s.g.l)) {
      // يَٰٓأَيُّهَا, هَٰٓؤُلَآءِ, هَٰٓأَنتُمْ : le « yā » de l'appel et le « hā » d'attention sont des mots à part.
      const prefixe = i <= 1 && /^[يه]$/.test(g.l) && suscrit;
      return marque(prefixe ? "madd-munfasil" : "madd-muttasil");
    }
    if (memeMot && s.g.m.includes(CHADDA)) return marque("madd-lazim-muthaqqal");
    if (memeMot && s.g.m.includes(SOUKOUN)) return marque("madd-lazim-mukhaffaf");
    if (s && !memeMot && estHamza(s.g.l)) return marque(sila(g) && mot[i - 1]?.l === "ه" ? "madd-sila-kubra" : "madd-munfasil");
    // Un mot sans lettre après (le verset s'arrête sur la hamza : يَشَآءُ, ٱلسَّمَآءِ) : muttaṣil quand même.
    if (memeMot || (s === null && estHamza(mot[fin]?.l))) return marque("madd-muttasil");
    return marque("madd-tabii");
  }
  // La voyelle longue juste avant la dernière lettre du verset, qui devient sākina à l'arrêt.
  if (motFinal && i === fin - 1) {
    const derniereLettre = mot[fin];
    const iwad = derniereLettre.m.includes(TANWIN_A) && derniereLettre.l !== "ة";
    if (!iwad) return marque("madd-arid");
  }
  // La voyelle longue en fin de mot, devant un alif de liaison : elle ne se prolonge pas (فِى ٱلْأَرْضِ).
  if (!memeMot && i === derniereEnLiaison(mot) && v.mots[w + 1]?.[0]?.l === ALIF_WASL && !sila(g)) return marque("voyelle-ecourtee");
  if (sila(g) && i === mot.length - 1 && mot[i - 1]?.l === "ه") return marque("madd-sila-sughra");
  if ((p && estHamza(mot[i - 1]?.l)) || (suscrit && estHamza(g.l))) return marque("madd-badal");
  return marque("madd-tabii");
}

/**
 * Le rāʾ est-il lourd ? (null : cas laissé aux leçons, deux lectures permises.)
 * - Voyelle fatha ou damma : lourd ; kasra : léger.
 * - Sākin : la voyelle d'avant décide. Une kasra qui n'est pas d'origine (alif de liaison) ne compte pas,
 *   et une lettre lourde juste après dans le mot laisse le rāʾ lourd (قِرْطَاسٍ, مِرْصَادًا).
 * - À l'arrêt : un yāʾ sākin avant le rend léger (خَيْرٌ, قَدِيرٌ) ; sinon, comme un rāʾ sākin, en passant
 *   par-dessus une lettre sākina.
 */
function raLourd(v: Verset, w: number, i: number, arret: boolean): [boolean | null, RaisonRa] {
  const mot = v.mots[w];
  const g = mot[i];
  if (g.m.includes(IMALA)) return [false, "imala"];
  const vv = voyelle(g);
  if (!arret) {
    if (vv === "a" || vv === "an") return [true, "voyelle-a"];
    if (vv === "u" || vv === "un") return [true, "voyelle-u"];
    if (vv === "i" || vv === "in") return [false, "voyelle-i"];
  }
  let k = i - 1;
  let pardessus = false;
  if (arret) {
    if (k >= 0 && (mot[k].l === "ي" || mot[k].l === "ى") && (mot[k].m.includes(SOUKOUN) || prolongation(mot, k) === "i")) return [false, "arret-ya"];
    const p = prolongation(mot, k);
    if (p === "a" || alifSuscrit(mot[k])) return [true, "arret-long-a"];
    if (p === "u") return [true, "arret-long-u"];
    if (mot[k]?.m.includes(SOUKOUN)) {
      // مِصْرَ, ٱلْقِطْرِ : une lettre lourde sākina entre la kasra et le rāʾ ; les deux lectures sont permises.
      if (LETTRES_ISTILA.has(mot[k].l) && voyelle(mot[k - 1]) === "i") return [null, "deux"];
      k--;
      pardessus = true;
    }
  }
  const avant = mot[k];
  if (!avant) return [null, "deux"];
  if (avant.l === ALIF_WASL) return [true, "wasl"];
  const va = voyelle(avant);
  const sakin = arret ? (pardessus ? "arret-sakin" : "arret") : "sakin";
  if (va === "a") return [true, `${sakin}-a` as RaisonRa];
  if (va === "u") return [true, `${sakin}-u` as RaisonRa];
  if (va === "i") {
    const apres = mot[i + 1];
    if (!arret && apres && LETTRES_ISTILA.has(apres.l)) return voyelle(apres) === "i" || voyelle(apres) === "in" ? [null, "deux"] : [true, "istila"];
    return [false, `${sakin}-i` as RaisonRa];
  }
  return [null, "deux"];
}

/** Pourquoi le rāʾ est lourd ou léger (pour l'expliquer à l'élève). */
export type RaisonRa =
  | "imala"
  | "voyelle-a"
  | "voyelle-u"
  | "voyelle-i"
  | "arret-ya"
  | "arret-long-a"
  | "arret-long-u"
  | "wasl"
  | "istila"
  | "deux"
  | `${"sakin" | "arret" | "arret-sakin"}-${"a" | "u" | "i"}`;

/** Le lām d'Allah est lourd après une fatha ou une damma (et au début), léger après une kasra ; et ce qui décide. */
function lamAllah(v: Verset, w: number, iLam: number): [boolean, string] {
  const mot = v.mots[w];
  for (let k = iLam - 1; k >= 0; k--) {
    const g = mot[k];
    if (g.l === ALIF_WASL || (g.l === "ل" && !g.m)) continue;
    const p = prolongation(mot, k);
    if (p) return [p !== "i", `long-${p}`];
    const vv = voyelle(g);
    if (vv) return [vv !== "i", vv];
  }
  if (w === 0) return [true, "debut"];
  const prec = v.mots[w - 1];
  const k = derniereEnLiaison(prec);
  const d = prec[k];
  // Le tanwīn devant l'alif de liaison se dit avec une kasra : le lām est alors léger.
  if (tanwin(d)) return [false, "tanwin"];
  const p = prolongation(prec, k);
  if (p) return [p !== "i", `long-${p}`];
  const vv = voyelle(d);
  return [vv !== "i", vv || "a"];
}

/* ---------- Ce que dit chaque règle ---------- */

export type Couleur = "ghunna" | "muet" | "madd2" | "madd45" | "madd6" | "madd246" | "qalqala" | "lourd" | "leger" | "izhar";
export type InfoRegle = { nom: string; ar: string; temps?: string; couleur: Couleur };

export const REGLES: Record<IdRegle, InfoRegle> = {
  "izhar-halqi": { nom: "Iẓhār ḥalqī", ar: "إِظْهَارٌ حَلْقِيٌّ", couleur: "izhar" },
  "idgham-ghunna": { nom: "Idghām avec ghunna", ar: "إِدْغَامٌ بِغُنَّةٍ", temps: "2", couleur: "ghunna" },
  "idgham-sans-ghunna": { nom: "Idghām sans ghunna", ar: "إِدْغَامٌ بِلَا غُنَّةٍ", couleur: "muet" },
  iqlab: { nom: "Iqlāb", ar: "إِقْلَابٌ", temps: "2", couleur: "ghunna" },
  ikhfa: { nom: "Ikhfāʾ", ar: "إِخْفَاءٌ", temps: "2", couleur: "ghunna" },
  "izhar-mutlaq": { nom: "Iẓhār muṭlaq", ar: "إِظْهَارٌ مُطْلَقٌ", couleur: "izhar" },
  "tanwin-liaison": { nom: "Tanwīn devant l'alif de liaison", ar: "كَسْرُ التَّنْوِينِ", couleur: "izhar" },
  "ikhfa-shafawi": { nom: "Ikhfāʾ shafawī", ar: "إِخْفَاءٌ شَفَوِيٌّ", temps: "2", couleur: "ghunna" },
  "idgham-shafawi": { nom: "Idghām shafawī", ar: "إِدْغَامٌ شَفَوِيٌّ", temps: "2", couleur: "ghunna" },
  "izhar-shafawi": { nom: "Iẓhār shafawī", ar: "إِظْهَارٌ شَفَوِيٌّ", couleur: "izhar" },
  ghunna: { nom: "Ghunna de la lettre doublée", ar: "غُنَّةٌ", temps: "2", couleur: "ghunna" },
  "lam-qamariyya": { nom: "Lām lunaire", ar: "اللَّامُ الْقَمَرِيَّةُ", couleur: "izhar" },
  "lam-shamsiyya": { nom: "Lām solaire", ar: "اللَّامُ الشَّمْسِيَّةُ", couleur: "muet" },
  "qalqala-sughra": { nom: "Qalqala ṣughrā", ar: "قَلْقَلَةٌ صُغْرَى", couleur: "qalqala" },
  "qalqala-kubra": { nom: "Qalqala kubrā", ar: "قَلْقَلَةٌ كُبْرَى", couleur: "qalqala" },
  "madd-tabii": { nom: "Madd ṭabīʿī", ar: "مَدٌّ طَبِيعِيٌّ", temps: "2", couleur: "madd2" },
  "madd-badal": { nom: "Madd badal", ar: "مَدُّ الْبَدَلِ", temps: "2", couleur: "madd2" },
  "madd-iwad": { nom: "Madd ʿiwaḍ", ar: "مَدُّ الْعِوَضِ", temps: "2", couleur: "madd2" },
  "madd-sila-sughra": { nom: "Madd ṣila ṣughrā", ar: "مَدُّ الصِّلَةِ الصُّغْرَى", temps: "2", couleur: "madd2" },
  "madd-sila-kubra": { nom: "Madd ṣila kubrā", ar: "مَدُّ الصِّلَةِ الْكُبْرَى", temps: "4 ou 5", couleur: "madd45" },
  "madd-muttasil": { nom: "Madd muttaṣil", ar: "مَدٌّ وَاجِبٌ مُتَّصِلٌ", temps: "4 ou 5", couleur: "madd45" },
  "madd-munfasil": { nom: "Madd munfaṣil", ar: "مَدٌّ جَائِزٌ مُنْفَصِلٌ", temps: "4 ou 5", couleur: "madd45" },
  "madd-lazim-muthaqqal": { nom: "Madd lāzim kalimī muthaqqal", ar: "مَدٌّ لَازِمٌ كَلِمِيٌّ مُثَقَّلٌ", temps: "6", couleur: "madd6" },
  "madd-lazim-mukhaffaf": { nom: "Madd lāzim kalimī mukhaffaf", ar: "مَدٌّ لَازِمٌ كَلِمِيٌّ مُخَفَّفٌ", temps: "6", couleur: "madd6" },
  "madd-arid": { nom: "Madd ʿāriḍ li-s-sukūn", ar: "مَدٌّ عَارِضٌ لِلسُّكُونِ", temps: "2, 4 ou 6", couleur: "madd246" },
  "madd-lin": { nom: "Madd līn", ar: "مَدُّ اللِّينِ", temps: "2, 4 ou 6", couleur: "madd246" },
  "madd-lazim-harfi": { nom: "Madd lāzim ḥarfī", ar: "مَدٌّ لَازِمٌ حَرْفِيٌّ", temps: "6", couleur: "madd6" },
  "madd-lin-lazim": { nom: "Madd līn lāzim (ʿayn)", ar: "مَدُّ اللِّينِ اللَّازِمُ", temps: "4 ou 6", couleur: "madd6" },
  "madd-harfi-tabii": { nom: "Madd ḥarfī ṭabīʿī", ar: "مَدٌّ حَرْفِيٌّ طَبِيعِيٌّ", temps: "2", couleur: "madd2" },
  "voyelle-ecourtee": { nom: "Voyelle longue écourtée", ar: "حَذْفُ الْمَدِّ لِالْتِقَاءِ السَّاكِنَيْنِ", couleur: "muet" },
  "ra-lourd": { nom: "Rāʾ lourd (tafkhīm)", ar: "تَفْخِيمُ الرَّاءِ", couleur: "lourd" },
  "ra-leger": { nom: "Rāʾ léger (tarqīq)", ar: "تَرْقِيقُ الرَّاءِ", couleur: "leger" },
  "allah-lourd": { nom: "Lām d'Allah lourd", ar: "تَفْخِيمُ لَامِ لَفْظِ الْجَلَالَةِ", couleur: "lourd" },
  "allah-leger": { nom: "Lām d'Allah léger", ar: "تَرْقِيقُ لَامِ لَفْظِ الْجَلَالَةِ", couleur: "leger" },
  "idgham-mithlayn": { nom: "Idghām de deux lettres identiques", ar: "إِدْغَامُ الْمِثْلَيْنِ", couleur: "muet" },
  "idgham-mutajanisayn": { nom: "Idghām de deux lettres sœurs", ar: "إِدْغَامُ الْمُتَجَانِسَيْنِ", couleur: "muet" },
  "idgham-mutaqaribayn": { nom: "Idghām de deux lettres voisines", ar: "إِدْغَامُ الْمُتَقَارِبَيْنِ", couleur: "muet" },
  "lettre-muette": { nom: "Lettre muette", ar: "حَرْفٌ لَا يُنْطَقُ", couleur: "muet" },
  "wasl-muet": { nom: "Alif de liaison muet", ar: "هَمْزَةُ الْوَصْلِ فِي الدَّرْجِ", couleur: "muet" },
  "wasl-debut": { nom: "Alif de liaison au début", ar: "الْبَدْءُ بِهَمْزَةِ الْوَصْلِ", couleur: "izhar" },
  sakta: { nom: "Sakta (pause brève)", ar: "سَكْتَةٌ", couleur: "izhar" },
};

/**
 * Le contrôle : la règle du moteur s'accorde-t-elle avec les signes du texte ʿuthmānī ?
 * - iẓhār : soukoun écrit ;
 * - idghām : chadda sur la lettre suivante, sauf wāw et yāʾ après un nūn ;
 * - iqlāb : petit mīm ;
 * - ikhfāʾ : ni soukoun ni chadda.
 * Renvoie la raison d'un désaccord, ou null.
 */
export function desaccord(v: Verset, m: Marque): string | null {
  const g = v.mots[m.mot][m.de];
  const s = suivante(v, m.mot, m.de);
  const sukun = g.m.includes(SOUKOUN);
  const chaddaSuite = !!s?.g.m.includes(CHADDA);
  const petitMim = g.m.includes(PETIT_MIM) || g.m.includes(PETIT_MIM_BAS);
  const nun = g.l === "ن";
  switch (m.regle) {
    case "izhar-halqi":
    case "izhar-mutlaq":
      return tanwin(g) || !nun || sukun ? null : "iẓhār sans soukoun écrit";
    case "izhar-shafawi":
      return sukun ? null : "iẓhār shafawī sans soukoun écrit";
    case "idgham-ghunna":
      return !sukun && !petitMim && (chaddaSuite || s?.g.l === "و" || s?.g.l === "ي") ? null : "idghām sans les signes de l'idghām";
    case "idgham-sans-ghunna":
    case "idgham-shafawi":
      return !sukun && chaddaSuite ? null : "idghām sans chadda sur la lettre suivante";
    case "iqlab":
      return petitMim ? null : "iqlāb sans petit mīm";
    case "ikhfa":
    case "ikhfa-shafawi":
      return !sukun && !chaddaSuite && !petitMim ? null : "ikhfāʾ avec soukoun, chadda ou petit mīm";
    default:
      return null;
  }
}

/* ---------- La prononciation en lettres latines ---------- */

const LATIN: Record<string, string> = {
  ب: "b", ت: "t", ث: "th", ج: "j", ح: "ḥ", خ: "kh", د: "d", ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh", ص: "ṣ", ض: "ḍ", ط: "ṭ", ظ: "ẓ",
  ع: "ʿ", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", و: "w", ي: "y", ى: "y", ء: "ʾ", أ: "ʾ", إ: "ʾ", ؤ: "ʾ", ئ: "ʾ", ة: "t",
};
const LONGUE = { a: "ā", u: "ū", i: "ī" } as const;

/**
 * Comment se dit un passage (les mots `de` à `a` d'un verset), tel qu'on le récite : d'une traite, avec
 * l'arrêt à la fin si `arret`.
 * - Les assimilations sont écrites (« mir rabbihim », « ar-raḥmān », « qat tabayyana »).
 * - L'alif de liaison se tait au milieu et se dit au début.
 * - La voyelle longue devant lui s'écourte (« fi l-arḍ »), et la ṣila s'entend (« innahū »).
 */
export function prononcer(v: Verset, de: number, a: number, fin: "arret" | "suite" | "coupe" = "arret"): string {
  // « coupe » : le passage s'arrête sans pause, comme si le verset finissait là (rien du mot suivant).
  if (fin === "coupe") return prononcer({ ...v, mots: v.mots.slice(0, a + 1), textes: v.textes.slice(0, a + 1) }, de, a, "suite");
  // S'arrêter sur un mot : ce qui le suit ne compte plus (مِّن se dit « min », pas « mir » devant رَّبِّهِمْ).
  if (fin === "arret" && a < v.mots.length - 1) return prononcer({ ...v, mots: v.mots.slice(0, a + 1), textes: v.textes.slice(0, a + 1) }, de, a, "arret");
  const arret = fin === "arret";
  const sortie: string[] = [];
  // La première consonne doublée du mot suivant est déjà écrite par l'assimilation : elle s'écrit une fois.
  let simple = false;
  for (let w = de; w <= a; w++) {
    const mot = v.mots[w];
    if (estMuqattaa(v, w)) {
      sortie.push(mot.map((g) => LETTRES_ISOLEES[g.l]?.nom ?? "").filter(Boolean).join("-"));
      simple = false;
      continue;
    }
    const auBout = arret && w === a;
    const finMot = auBout ? derniere(mot) : mot.length - 1;
    const allah = estAllah(mot);
    const versWasl = !auBout && v.mots[w + 1]?.[0]?.l === ALIF_WASL;
    let sansDouble = simple;
    simple = false;
    let s = "";
    for (let i = 0; i < mot.length; i++) {
      const g = mot[i];
      if (auBout && i > finMot) break;
      if (g.l === ALIF_WASL) {
        if (w === de && i === 0) s += voyelleDuWasl(v.textes[w], mot);
        continue;
      }
      if (g.m.includes(MUETTE)) continue;
      if (g.m.includes(MUETTE_LIAISON)) {
        if (auBout && i === finMot) s = s.replace(/a$/, "") + "ā";
        continue;
      }
      if (g.l === "ـ" || support(mot, i)) continue;
      if (g.m.includes(TASHIL)) {
        s += "-a";
        continue;
      }
      const p = prolongation(mot, i);
      if (p) {
        const ecourtee = versWasl && i === derniereEnLiaison(mot);
        const imala = mot[i - 1]?.m.includes(IMALA);
        s = s.replace(/[aiu]$/, "") + (ecourtee ? p : imala ? "ē" : LONGUE[p]);
        continue;
      }
      if (sila(g)) continue;
      // Une consonne sans signe se fond dans la lettre doublée qui suit.
      if (!g.m && !prononcee(v, w, i)) {
        if (allah && g.l === "ل") continue;
        const apres = lettreApres(v, w, i);
        const lat = apres ? (LATIN[apres.l] ?? "") : "";
        if (estLamArticle(mot, i)) {
          s += `${lat}-`;
          sansDouble = true;
        } else if (i === derniereEnLiaison(mot)) {
          s += lat;
          simple = true;
        } else {
          s += lat;
          sansDouble = true;
        }
        continue;
      }
      const lat = LATIN[g.l];
      if (lat === undefined) continue;
      let vv: string = voyelle(g);
      // Au début du passage, une lettre doublée par le mot d'avant (non lu) se dit une fois.
      const debut = w === de && !s;
      const double = g.m.includes(CHADDA) && !sansDouble && !debut;
      sansDouble = false;
      if (auBout && i === finMot) {
        if (g.l === "ة") {
          s += "h";
          continue;
        }
        vv = vv === "an" ? "ā" : "";
      } else if (vv === "an" || vv === "un" || vv === "in") {
        const t = assimilerTanwin(v, w, i, vv);
        vv = t.texte;
        if (t.simple) simple = true;
      }
      if (alifSuscrit(g) || (allah && g.l === "ل" && g.m.includes(CHADDA))) vv = "ā";
      let consonne = g.l === "ص" && g.m.includes("\u06DC") ? "s" : lat;
      if (g.l === "ن" && !voyelle(g) && !g.m.includes(CHADDA) && !(auBout && i === finMot)) {
        const n = nunAssimile(v, w, i);
        if (n) {
          consonne = n.texte;
          if (n.simple) simple = true;
        }
      }
      if (estLamArticle(mot, i) && g.m.includes(SOUKOUN)) {
        s += "l-";
        continue;
      }
      s += (double ? consonne : "") + consonne + vv + (g.m.includes("\u06E8") ? "n" : "");
    }
    if (SAKTAS.has(`${v.sourate}:${v.verset}:${w}`) && w < a) s += " –";
    // Le wāw ou le yāʾ sans signe qui se fond dans la même lettre doublée au début du mot suivant.
    const k = derniereEnLiaison(mot);
    const ensuite = v.mots[w + 1] ? premiere(v.mots[w + 1]) : undefined;
    if (!auBout && "وىي".includes(mot[k].l) && !mot[k].m && !prolongation(mot, k) && ensuite?.m.includes(CHADDA)) simple = true;
    sortie.push(s.replace(/^ʾ/, "").replace(/l-ʾ/g, "l-"));
  }
  return sortie.join(" ").replace(/\s+/g, " ").trim();
}

/** Le tanwīn en lettres : « an », « un », « in », sauf assimilation au mot suivant. */
function assimilerTanwin(v: Verset, w: number, i: number, vv: string): { texte: string; simple?: boolean } {
  const voy = vv[0];
  const s = suivante(v, w, i);
  if (!s || s.w === w) return { texte: vv };
  if (v.mots[w + 1]?.[0]?.l === ALIF_WASL) return { texte: `${voy}ni` };
  const l = s.g.l;
  if (l === "ب") return { texte: `${voy}m` };
  if (IDGHAM_GHUNNA.has(l) || IDGHAM_SANS.has(l)) return { texte: voy + (LATIN[l] ?? "n"), simple: s.g.m.includes(CHADDA) };
  return { texte: vv };
}

/** Le nūn sākin qui se fond dans la lettre suivante (« may yaqūl », « mir rabbihim ») ou devient mīm. */
function nunAssimile(v: Verset, w: number, i: number): { texte: string; simple?: boolean } | null {
  const s = suivante(v, w, i);
  if (!s) return null;
  if (s.g.l === "ب") return { texte: "m" };
  if (s.w === w || SAKTAS.has(`${v.sourate}:${v.verset}:${w}`)) return null;
  if (IDGHAM_GHUNNA.has(s.g.l) || IDGHAM_SANS.has(s.g.l)) return { texte: LATIN[s.g.l] ?? "n", simple: s.g.m.includes(CHADDA) };
  return null;
}
