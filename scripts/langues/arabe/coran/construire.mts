/*
 * Le Coran de « Lis tout seul », du mot à la page :
 *   npx tsx scripts/langues/arabe/coran/construire.mts
 * 1. Le texte ʿuthmānī (Tanzil, lecture de Ḥafṣ), copié tel quel, par juzʾ : public/coran/v1/juz-NN.json.
 *    Chaque verset porte à part les signes d'arrêt du muṣḥaf, repris du texte « Simple » de Tanzil (celui
 *    du Calame, public/calame/) et placés après le bon mot du texte ʿuthmānī : le texte reste intact.
 * 2. La banque des paliers : src/lib/langues/arabe/coran/pont.json (chaque élément avec sa lecture,
 *    calculée par le moteur du tajwīd).
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { DEBUTS_JUZ, juzDe, refVerset, VERSETS_SOURATE } from "../../../../src/lib/langues/arabe/coran/mushaf";
import type { BanquePont, ElementPont } from "../../../../src/lib/langues/arabe/coran/pont";
import { analyser, estMuqattaa, LETTRES_ISOLEES, lireVerset, prononcer, type Verset } from "../../../../src/lib/langues/arabe/tajwid/moteur";
import { SOURATES } from "../../../../src/lib/langues/arabe/tajwid/sourates";

const RACINE = new URL("../../../../", import.meta.url);
const NOTICE_TANZIL =
  "Tanzil Quran Text (Uthmani). Copyright (C) 2007-2025 Tanzil Project. License: Creative Commons Attribution 3.0. " +
  "This copy of the Quran text is carefully produced, highly verified and continuously monitored by a group of specialists at Tanzil Project. " +
  "TERMS OF USE: Permission is granted to copy and distribute verbatim copies of this text, but CHANGING IT IS NOT ALLOWED. " +
  "This Quran text can be used in any website or application, provided that its source (Tanzil Project) is clearly indicated, and a link is made to tanzil.net to enable users to keep track of changes. " +
  "This copyright notice shall be included in all verbatim copies of the text, and shall be reproduced appropriately in all files derived from or containing substantial portion of this text. " +
  "Please check updates at: http://tanzil.net/updates/";
const NOTE =
  "Texte copié sans modification (rasm ʿuthmānī, lecture de Ḥafṣ ʿan ʿĀṣim). Les signes d'arrêt sont donnés à part (« w » : après quel mot), repris du texte « Quran Simple » de Tanzil. " +
  "Pages, juzʾ et ḥizb : quran-meta (MIT).";

/* ---------- Le texte ---------- */

const versets: Verset[] = [];
const texteDe = new Map<string, string>();
for (const l of readFileSync(new URL("scripts/langues/arabe/tajwid/coran.txt", RACINE), "utf8").split("\n")) {
  if (!l || l.startsWith("#")) continue;
  const [s, v, t] = l.split("|");
  versets.push(lireVerset(Number(s), Number(v), t));
  texteDe.set(`${s}:${v}`, t.normalize("NFC"));
}
if (versets.length !== 6236) throw new Error(`${versets.length} versets`);
const verset = (s: number, v: number) => versets.find((x) => x.sourate === s && x.verset === v)!;
const cle = (s: number, v: number) => `${s}:${v}`;

/* ---------- Les signes d'arrêt, placés sur les mots du texte ʿuthmānī ---------- */

const calame = readdirSync(new URL("public/calame/", RACINE)).find((f) => f.startsWith("coran-"))!;
const simple = JSON.parse(readFileSync(new URL(`public/calame/${calame}`, RACINE), "utf8")) as { sourates: string[][] };
const ARRETS = new Set([..."ۖۗۘۙۚۛۜ"]);
/** Les consonnes « fortes » d'un mot : sans voyelles, ni alif, ni wāw, ni yāʾ, ni hamza (les deux écritures s'y rejoignent). */
const squelette = (w: string) =>
  w
    .normalize("NFC")
    .replace(/[^ء-غف-يٱ]/g, "")
    .replace(/ة/g, "ه")
    .replace(/[ٱأإآاىيوؤئء]/g, "")
    // ٱلَّيْلِ et اللَّيْلِ : une lettre doublée peut s'écrire une ou deux fois.
    .replace(/(.)\1+/gu, "$1");
const signesDe = new Map<string, [number, string][]>();
let horsPlace = 0;
for (const v of versets) {
  const brut = simple.sourates[v.sourate - 1][v.verset - 1].normalize("NFC").split(/\s+/).filter(Boolean);
  const motsS: string[] = [];
  const marques: [number, string][] = [];
  for (const x of brut) {
    if ([...x].every((c) => ARRETS.has(c))) marques.push([motsS.length - 1, x]);
    else if (![...x].every((c) => c === "۞" || c === "۩")) motsS.push(x);
  }
  if (!marques.length) continue;
  let place: (i: number) => number;
  if (motsS.length === v.textes.length) place = (i) => i;
  else {
    const cumS: number[] = [];
    const cumU: number[] = [];
    motsS.reduce((t, w) => (cumS.push(t + squelette(w).length), t + squelette(w).length), 0);
    v.textes.reduce((t, w) => (cumU.push(t + squelette(w).length), t + squelette(w).length), 0);
    if (cumS.at(-1) !== cumU.at(-1)) {
      horsPlace++;
      continue;
    }
    place = (i) => cumU.findIndex((c) => c >= cumS[i]);
  }
  const w: [number, string][] = [];
  for (const [i, signe] of marques) {
    const j = place(i);
    if (j < 0 || j >= v.textes.length) {
      horsPlace++;
      continue;
    }
    w.push([j, signe]);
  }
  if (w.length) signesDe.set(cle(v.sourate, v.verset), w);
}

/* ---------- Le texte par juzʾ ---------- */

mkdirSync(new URL("public/coran/v1/", RACINE), { recursive: true });
for (let j = 1; j <= 30; j++) {
  const liste: (string | number | [number, string][])[][] = [];
  for (let n = DEBUTS_JUZ[j]; n < DEBUTS_JUZ[j + 1]; n++) {
    const { s, v } = refVerset(n);
    const w = signesDe.get(cle(s, v));
    liste.push(w ? [s, v, texteDe.get(cle(s, v))!, w] : [s, v, texteDe.get(cle(s, v))!]);
  }
  writeFileSync(new URL(`public/coran/v1/juz-${String(j).padStart(2, "0")}.json`, RACINE), JSON.stringify({ source: NOTICE_TANZIL, note: NOTE, juz: j, versets: liste }) + "\n");
}

/* ---------- Outils ---------- */

/** Le nombre de lettres d'un mot (les petits signes et les lettres muettes ne comptent pas). */
const lettres = (w: string) => w.normalize("NFC").replace(/۟./gu, "").replace(/[^ء-غف-يٱ]/g, "").length;
const RARES = /[۪-ۣ۬ۜۨ]/;
const lecture = (v: Verset, de: number, a: number) => prononcer(v, de, a, "arret");
/** Un tirage stable : le même ordre à chaque construction. */
const hache = (t: string) => [...t].reduce((h, c) => (h * 31 + c.codePointAt(0)!) >>> 0, 7);
const nomSourate = (s: number) => SOURATES[s - 1];

/* ---------- Les mots ---------- */

type Occurrence = { s: number; v: number; w: number };
const formes = new Map<string, Occurrence[]>();
let totalMots = 0;
for (const v of versets)
  v.textes.forEach((t, w) => {
    if (estMuqattaa(v, w)) return;
    totalMots++;
    const o = formes.get(t) ?? [];
    o.push({ s: v.sourate, v: v.verset, w });
    formes.set(t, o);
  });
const parFrequence = [...formes].sort((a, b) => b[1].length - a[1].length || hache(a[0]) - hache(b[0]));
const elementMot = (t: string, occ: Occurrence[]): ElementPont => {
  const o = occ[0];
  const v = verset(o.s, o.v);
  return { t, f: prononcer(v, o.w, o.w, "coupe"), p: lecture(v, o.w, o.w), s: o.s, v: o.v, n: occ.length };
};

const eclairs = parFrequence.slice(0, 40).map(([t, o]) => elementMot(t, o));
const couvertureEclairs = parFrequence.slice(0, 40).reduce((t, [, o]) => t + o.length, 0) / totalMots;
const mots = parFrequence
  .filter(([t, o]) => o.length >= 4 && lettres(t) >= 3 && lettres(t) <= 7 && !RARES.test(t))
  .slice(40, 340)
  .map(([t, o]) => elementMot(t, o));
const trainsTous = [...formes].filter(([t]) => lettres(t) >= 9 && !RARES.test(t)).sort((a, b) => lettres(b[0]) - lettres(a[0]) || b[1].length - a[1].length);
const trains = trainsTous.slice(0, 140).map(([t, o]) => elementMot(t, o));
const plusLong = trainsTous[0];

/* ---------- Deux mots qui s'enchaînent ---------- */

const EXPLIQUE: Partial<Record<string, string>> = {
  "wasl-muet": "L'alif de liaison (ٱ) ne se prononce pas : on passe directement de la fin du premier mot au début du second.",
  "voyelle-ecourtee": "La voyelle longue de la fin se raccourcit : elle bute sur la lettre sans voyelle qui suit (« fī » devient « fi »).",
  "lam-shamsiyya": "Le lām de l'article se tait devant une lettre solaire, qui se double.",
  "idgham-ghunna": "Le « n » (ou le tanwīn) se fond dans la lettre qui suit, en gardant le son du nez deux temps.",
  "idgham-sans-ghunna": "Le « n » (ou le tanwīn) disparaît dans le l ou le r qui suit, sans son du nez.",
  iqlab: "Devant un b, le « n » (ou le tanwīn) se change en « m » (le petit mīm ۢ), gardé dans le nez deux temps.",
  ikhfa: "Le « n » (ou le tanwīn) se cache : la langue ne touche pas, le son passe par le nez, deux temps.",
  "idgham-shafawi": "Le « m » se fond dans le « m » qui suit, avec le son du nez.",
  "ikhfa-shafawi": "Devant un b, le « m » se dit lèvres à peine fermées, avec le son du nez.",
  "tanwin-liaison": "Devant l'alif de liaison, le tanwīn prend une kasra pour s'enchaîner : « -un » devient « -uni ».",
  "idgham-mithlayn": "La lettre sans voyelle se fond dans la même lettre au début du mot suivant.",
  "idgham-mutajanisayn": "La lettre sans voyelle se fond dans sa sœur (même point de sortie) au début du mot suivant.",
  "idgham-mutaqaribayn": "La lettre sans voyelle se fond dans sa voisine au début du mot suivant.",
  "madd-munfasil": "La voyelle longue de la fin s'allonge (quatre ou cinq temps) devant la hamza du mot suivant.",
};
const JONCTIONS = new Set(Object.keys(EXPLIQUE));
const paires = new Map<string, { s: number; v: number; d: number; regles: string[]; n: number }>();
for (const v of versets) {
  const ms = analyser(v);
  for (let i = 0; i + 1 < v.textes.length; i++) {
    if (estMuqattaa(v, i)) continue;
    const regles = [
      ...new Set(
        ms
          .filter((m) => (m.mot === i && (m.suite || m.regle === "voyelle-ecourtee")) || (m.mot === i + 1 && (m.regle === "wasl-muet" || (m.regle === "lam-shamsiyya" && v.mots[i + 1][0]?.l === "ٱ"))))
          .map((m) => m.regle)
          .filter((r) => JONCTIONS.has(r)),
      ),
    ];
    if (!regles.length) continue;
    const t = `${v.textes[i]} ${v.textes[i + 1]}`;
    const deja = paires.get(t);
    if (deja) deja.n++;
    else paires.set(t, { s: v.sourate, v: v.verset, d: i, regles, n: 1 });
  }
}
const familleLiaison = (r: string[]) => (r.includes("wasl-muet") ? (r.includes("lam-shamsiyya") ? "solaire" : r.includes("voyelle-ecourtee") ? "ecourtee" : "wasl") : r.find((x) => x !== "voyelle-ecourtee") ?? r[0]);
const parFamille = new Map<string, ElementPont[]>();
for (const [t, x] of [...paires].sort((a, b) => b[1].n - a[1].n || hache(a[0]) - hache(b[0]))) {
  const c = familleLiaison(x.regles);
  const liste = parFamille.get(c) ?? [];
  if (liste.length >= 30) continue;
  const ordre = ["voyelle-ecourtee", "wasl-muet", "lam-shamsiyya", ...Object.keys(EXPLIQUE)];
  const x2 = [...new Set(ordre.filter((r) => x.regles.includes(r)))].map((r) => EXPLIQUE[r]).join(" ");
  liste.push({ t, p: lecture(verset(x.s, x.v), x.d, x.d + 1), s: x.s, v: x.v, d: x.d, a: x.d + 1, n: x.n, x: x2, c });
  parFamille.set(c, liste);
}
const liaisons = [...parFamille.values()].flat();

/* ---------- Les formules ---------- */

const ngrammes = new Map<string, { s: number; v: number; d: number; a: number; n: number }>();
for (const v of versets)
  for (let n = 3; n <= 7; n++)
    for (let i = 0; i + n <= v.textes.length; i++) {
      if (estMuqattaa(v, i)) continue;
      const t = v.textes.slice(i, i + n).join(" ");
      const x = ngrammes.get(t);
      if (x) x.n++;
      else ngrammes.set(t, { s: v.sourate, v: v.verset, d: i, a: i + n - 1, n: 1 });
    }
const frequentes = [...ngrammes].filter(([, x]) => x.n >= 4);
// Une formule qui n'est qu'un morceau d'une plus longue, aussi fréquente, s'efface devant elle.
const maximales = frequentes.filter(([t, x]) => !frequentes.some(([u, y]) => u !== t && y.n >= x.n && ` ${u} `.includes(` ${t} `)));
const formules = maximales
  .sort((a, b) => b[1].n * (b[1].a - b[1].d + 1) - a[1].n * (a[1].a - a[1].d + 1) || hache(a[0]) - hache(b[0]))
  .slice(0, 150)
  .map(([t, x]) => ({ t, p: lecture(verset(x.s, x.v), x.d, x.a), s: x.s, v: x.v, d: x.d, a: x.a, n: x.n }));

/* ---------- Les versets ---------- */

const elementVerset = (v: Verset): ElementPont => {
  const w = signesDe.get(cle(v.sourate, v.verset));
  return { t: v.textes.join(" "), p: lecture(v, 0, v.textes.length - 1), s: v.sourate, v: v.verset, ...(w ? { w } : {}) };
};
const amma = (v: Verset) => v.sourate === 1 || v.sourate >= 78;
const sansLettresIsolees = (v: Verset) => !(v.textes.length === 1 && estMuqattaa(v, 0)) && !estMuqattaa(v, 0);
const courts = versets
  .filter((v) => v.textes.length <= 4 && sansLettresIsolees(v))
  .sort((a, b) => Number(amma(b)) - Number(amma(a)) || a.textes.length - b.textes.length || hache(cle(a.sourate, a.verset)) - hache(cle(b.sourate, b.verset)))
  .slice(0, 220)
  .map(elementVerset);
const moyens = versets
  .filter((v) => v.textes.length >= 5 && v.textes.length <= 15 && sansLettresIsolees(v))
  .sort((a, b) => Number(amma(b)) - Number(amma(a)) || hache(cle(a.sourate, a.verset)) - hache(cle(b.sourate, b.verset)))
  .slice(0, 320)
  .map(elementVerset);
const CELEBRES = ["2:255", "2:282", "2:285", "2:286", "24:35", "59:22", "59:23", "59:24", "3:190", "2:177"];
const longs = [
  ...CELEBRES.map((c) => verset(...(c.split(":").map(Number) as [number, number]))),
  ...versets.filter((v) => v.textes.length >= 30 && !CELEBRES.includes(cle(v.sourate, v.verset))).sort((a, b) => b.textes.length - a.textes.length).slice(0, 40),
].map(elementVerset);
const plusLongVerset = [...versets].sort((a, b) => b.textes.length - a.textes.length)[0];

/* ---------- Les lettres détachées ---------- */

const lettresIsolees = new Map<string, { s: number[]; v: Verset }>();
for (const v of versets)
  if (estMuqattaa(v, 0)) {
    const t = v.textes[0];
    const x = lettresIsolees.get(t);
    if (x) x.s.push(v.sourate);
    else lettresIsolees.set(t, { s: [v.sourate], v });
  }
const tempsEnMots = (t: string) => (t === "0" ? "sans allongement" : t === "2" ? "2 temps" : t === "6" ? "6 temps" : "4 ou 6 temps");
const lettresDetachees: ElementPont[] = [...lettresIsolees].map(([t, x]) => {
  const detail = x.v.mots[0]
    .map((g) => LETTRES_ISOLEES[g.l])
    .filter(Boolean)
    .map((l) => `${l.nom} (${tempsEnMots(l.temps)})`)
    .join(", ");
  const ou = x.s.length === 1 ? `en tête de la sourate ${nomSourate(x.s[0])} (${x.s[0]})` : `en tête de ${x.s.length} sourates : ${x.s.map((s) => `${nomSourate(s)} (${s})`).join(", ")}`;
  return { t, p: lecture(x.v, 0, 0), s: x.v.sourate, v: x.v.verset, d: 0, a: 0, n: x.s.length, x: `${detail.charAt(0).toUpperCase()}${detail.slice(1)}. On les trouve ${ou}.` };
});

/* ---------- Les signes d'arrêt ---------- */

const SENS: Record<string, string> = {
  "ۘ": "S'arrêter, obligatoirement",
  "ۗ": "S'arrêter, de préférence",
  "ۚ": "Au choix : s'arrêter ou continuer",
  "ۖ": "Continuer, de préférence",
  "ۛ": "S'arrêter à l'un des deux, pas aux deux",
  "ۙ": "Ne pas s'arrêter",
};
const POURQUOI: Record<string, string> = {
  "ۘ": "Le petit mīm (م) : arrêt obligatoire. Enchaîner donnerait un sens faux : en 6:36, on croirait que les morts aussi « écoutent » ; en 4:118, que les paroles de Satan sont dites par Dieu.",
  "ۗ": "Le signe قلى : s'arrêter est préférable, continuer reste permis.",
  "ۚ": "Le petit jīm (ج) : arrêt permis ; s'arrêter ou continuer se valent.",
  "ۖ": "Le signe صلى : continuer est préférable, s'arrêter reste permis.",
  "ۛ": "Les trois points vont par paire : on s'arrête à l'un des deux, jamais aux deux (le taʿānuq).",
  "ۙ": "Le petit lā (لا) : ne pas s'arrêter ici, le sens n'est pas complet. Si l'on s'arrête quand même, on reprend un peu avant.",
};
const arrets: ElementPont[] = [];
for (const signe of Object.keys(SENS)) {
  const pris = versets
    .filter((v) => (signesDe.get(cle(v.sourate, v.verset)) ?? []).some(([, x]) => x === signe) && v.textes.length <= 24)
    .sort((a, b) => Number(amma(b)) - Number(amma(a)) || a.textes.length - b.textes.length || hache(cle(a.sourate, a.verset)) - hache(cle(b.sourate, b.verset)))
    .slice(0, signe === "ۚ" || signe === "ۖ" ? 14 : 10);
  for (const v of pris) {
    const w = signesDe.get(cle(v.sourate, v.verset))!;
    const [d] = w.find(([, x]) => x === signe)!;
    const leurres = Object.values(SENS).filter((x) => x !== SENS[signe]);
    const choisis = [leurres[hache(cle(v.sourate, v.verset)) % leurres.length], leurres[(hache(cle(v.sourate, v.verset)) + 2) % leurres.length]];
    const p = signe === "ۙ" ? lecture(v, 0, v.textes.length - 1) : `${lecture(v, 0, d)} ‖ ${lecture(v, d + 1, v.textes.length - 1)}`;
    arrets.push({ t: v.textes.join(" "), p, s: v.sourate, v: v.verset, d, a: d, w, q: [SENS[signe], ...new Set(choisis)], x: POURQUOI[signe], c: signe });
  }
}

/* ---------- Les pièges du muṣḥaf ---------- */

type Piege = { s: number; v: number; mot: string; q: string[]; x: string; c: string };
const PIEGES: Piege[] = [
  { s: 2, v: 3, mot: "ٱلصَّلَوٰةَ", c: "wāw lu ā", q: ["aṣ-ṣalāta", "aṣ-ṣalawata", "aṣ-ṣalūta"], x: "Le wāw qui porte le petit alif ne se dit pas : le muṣḥaf garde l'écriture ancienne. On lit « aṣ-ṣalāta », comme ٱلزَّكَوٰةَ « az-zakāta » et ٱلْحَيَوٰةِ « al-ḥayāti »." },
  { s: 2, v: 5, mot: "أُو۟لَٰٓئِكَ", c: "lettre muette", q: ["ulāʾika", "ūlāʾika", "uwlāʾika"], x: "Le petit rond (۟) sur le wāw : il ne se prononce pas. On lit « ulāʾika », « ceux-là »." },
  { s: 2, v: 269, mot: "أُو۟لُوا۟", c: "lettre muette", q: ["ulū", "ūlūā", "uwlūwā"], x: "Deux petits ronds : le wāw du début et l'alif de la fin sont muets. On lit « ulū » (« ceux qui ont »), ici « ulu l-albāb »." },
  { s: 2, v: 259, mot: "مِا۟ئَةَ", c: "lettre muette", q: ["miʾata", "māʾata", "miʾāta"], x: "L'alif porte le petit rond : il est muet. « Cent » se lit « miʾa », jamais « māʾa »." },
  { s: 27, v: 21, mot: "لَأَا۟ذْبَحَنَّهُۥٓ", c: "lettre muette", q: ["la-adhbaḥannahū", "lā adhbaḥannahū", "laʾā-dhbaḥannahū"], x: "Le second alif porte le petit rond : il ne se dit pas. On lit « la-adhbaḥannahū » (« je l'égorgerai certes ») ; lire « lā » dirait le contraire (« je ne l'égorgerai pas »)." },
  { s: 51, v: 47, mot: "بِأَيْي۟دٍ", c: "lettre muette", q: ["bi-aydin", "bi-ayyidin", "bi-aydiyin"], x: "Le second yāʾ porte le petit rond : il est muet. On lit « bi-aydin », « avec force »." },
  { s: 7, v: 103, mot: "وَمَلَإِي۟هِۦ", c: "lettre muette", q: ["wa-malaʾihī", "wa-malaʾīhī", "wa-malāʾihi"], x: "Le yāʾ porte le petit rond : il ne se dit pas, la hamza garde sa kasra brève. Le petit yāʾ de la fin (ۦ) allonge le « hi » : « wa-malaʾihī »." },
  { s: 3, v: 144, mot: "أَفَإِي۟ن", c: "lettre muette", q: ["a-fa-in", "a-fa-īn", "a-fa-yin"], x: "Le yāʾ porte le petit rond : il est muet. On lit « a-fa-in », « et si », puis le nūn se fond dans le mīm : « afaʾim māta »." },
  { s: 6, v: 34, mot: "نَّبَإِى۟", c: "lettre muette", q: ["nabaʾi", "nabaʾī", "nabāʾi"], x: "Le yāʾ final porte le petit rond : il est muet. On lit « nabaʾi l-mursalīn », « le récit des envoyés »." },
  { s: 12, v: 85, mot: "تَفْتَؤُا۟", c: "lettre muette", q: ["taftaʾu", "taftaʾū", "taftaʾuā"], x: "L'alif final porte le petit rond : il ne se dit pas. On lit « taftaʾu », « tu ne cesseras »." },
  { s: 89, v: 23, mot: "وَجِا۟ىٓءَ", c: "lettre muette", q: ["wa-jīʾa", "wa-jāʾa", "wa-jiyāʾa"], x: "L'alif porte le petit rond : il est muet. Le yāʾ prolonge la kasra du jīm, et la vague ٓ l'allonge devant la hamza : « wa-jīʾa », « et on amènera »." },
  { s: 18, v: 23, mot: "لِشَا۟ىْءٍ", c: "lettre muette", q: ["li-shayʾin", "li-shāyʾin", "li-shāʾin"], x: "L'alif porte le petit rond : il ne se dit pas. On lit « li-shayʾin », « à propos d'une chose »." },
  { s: 33, v: 10, mot: "ٱلظُّنُونَا۠", c: "alif de pause", q: ["aẓ-ẓunūnā", "aẓ-ẓunūna", "aẓ-ẓunūn"], x: "Le petit rectangle (۠) sur l'alif : il ne se dit qu'à la pause. Ici, fin du verset, on s'arrête : « aẓ-ẓunūnā ». Si l'on enchaînait, ce serait « aẓ-ẓunūna »." },
  { s: 2, v: 258, mot: "أَنَا۠", c: "alif de pause", q: ["ana", "anā", "āna"], x: "Le petit rectangle (۠) : l'alif de أَنَا ne se dit qu'à la pause. Au fil du texte, on lit « ana » (« moi »), bref : « ana uḥyī »." },
  { s: 18, v: 38, mot: "لَّٰكِنَّا۠", c: "alif de pause", q: ["lākinna", "lākinnā", "lākin anā"], x: "Le petit rectangle (۠) : l'alif ne se dit qu'à la pause. لَّٰكِنَّا۠ réunit « lākin » (mais) et « anā » (moi) ; on enchaîne « lākinna huwa llāhu rabbī » (« quant à moi, c'est Dieu, mon Seigneur »)." },
  { s: 76, v: 4, mot: "سَلَٰسِلَا۟", c: "alif de pause", q: ["salāsila", "salāsilā", "salāsilan"], x: "L'alif final porte le petit rond : au fil du texte, il ne se dit pas. On lit « salāsila wa-aghlālan » ; à la pause, Ḥafṣ permet « salāsilā » ou « salāsil »." },
  { s: 11, v: 41, mot: "مَجْر۪ىٰهَا", c: "lecture particulière", q: ["majrēhā", "majrāhā", "mujrāhā"], x: "Le petit losange sous le rāʾ (۪) : l'imāla, le « ā » penché vers « è ». « majrēhā » est le seul mot du Coran lu ainsi dans la lecture de Ḥafṣ." },
  { s: 12, v: 11, mot: "تَأْمَ۫نَّا", c: "lecture particulière", q: ["taʾmannā, les lèvres arrondies sur le nūn", "taʾmanunā, avec un « u » entendu", "taʾminnā, avec un « i »"], x: "Le petit losange au-dessus (۫) : l'ishmām. On lit « taʾmannā » en arrondissant les lèvres, sans son, pendant le nūn doublé : un souvenir de la damma effacée (تَأْمَنُنَا)." },
  { s: 41, v: 44, mot: "ءَا۬عْجَمِىٌّ", c: "lecture particulière", q: ["a-aʿjamiyyun, la seconde hamza adoucie", "āʿjamiyyun, avec un « ā » long", "aʿjamiyyun, une seule hamza"], x: "Le point plein (۬) : le tas-hīl. La seconde hamza se dit adoucie, entre une hamza et un alif. C'est le seul tas-hīl de la lecture de Ḥafṣ." },
  { s: 2, v: 245, mot: "وَيَبْصُۜطُ", c: "ṣād lu sīn", q: ["wa-yabsuṭu, avec un sīn", "wa-yabṣuṭu, avec un ṣād", "wa-yabsiṭu, avec un « i »"], x: "Le petit sīn (ۜ) au-dessus du ṣād : dans la lecture de Ḥafṣ, on dit un sīn : « wa-yabsuṭu », « et Il étend ». De même بَصْۜطَةً « basṭatan » (7:69)." },
  { s: 52, v: 37, mot: "ٱلْمُصَۣيْطِرُونَ", c: "ṣād lu sīn", q: ["al-muṣayṭirūn, ou al-musayṭirūn : les deux sont permis", "al-musayṭirūn seulement, avec un sīn", "al-muṣayṭirūn seulement, avec un ṣād"], x: "Le petit sīn sous le ṣād (ۣ) : Ḥafṣ permet les deux lectures, avec ṣād (la plus suivie) ou avec sīn. Ailleurs, بِمُصَيْطِرٍ (88:22) se lit seulement avec ṣād." },
  { s: 49, v: 11, mot: "ٱلِٱسْمُ", c: "double liaison", q: ["biʾsa l-ismu", "biʾsa al-ismu", "biʾsa lsmu"], x: "Deux alifs de liaison de suite (celui de l'article et celui de اسم) : aucun ne se dit. Le lām de l'article prend une kasra pour enchaîner : « biʾsa l-ismu »." },
  { s: 18, v: 49, mot: "مَالِ", c: "écriture séparée", q: ["māli hādhā", "mā li hādhā, avec une pause", "māl hādhā"], x: "Le lām est écrit à part, détaché de هَٰذَا, mais on les lit ensemble : « māli hādhā l-kitābi », « qu'a donc ce livre »." },
  { s: 2, v: 48, mot: "شَيْـًٔا", c: "hamza sur un trait", q: ["shayʾan", "shayyan", "shāʾan"], x: "La hamza est posée sur un petit trait (ـٔ) qui relie les lettres : c'est une hamza ordinaire. On lit « shayʾan », « quelque chose »." },
  { s: 2, v: 255, mot: "عِندَهُۥٓ", c: "petit wāw", q: ["ʿindahū, avec un « ū » long", "ʿindahu, bref", "ʿindahuw, avec un « w »"], x: "Le petit wāw (ۥ) après le pronom ـهُ : la voyelle s'allonge (la ṣila). Avec la vague ٓ, devant la hamza, elle s'allonge encore : « ʿindahū illā »." },
  { s: 20, v: 94, mot: "يَبْنَؤُمَّ", c: "écriture liée", q: ["yabnaʾumma", "yā bnā umma", "yabnūm"], x: "Trois mots en un : يَا (ô), ابْنَ (fils de) et أُمَّ (ma mère), écrits liés. On lit d'un trait « yabnaʾumma », « ô fils de ma mère »." },
];
const pieges: ElementPont[] = PIEGES.map((x) => {
  const v = verset(x.s, x.v);
  const d = v.textes.indexOf(x.mot.normalize("NFC"));
  if (d < 0) throw new Error(`Piège introuvable : ${x.s}:${x.v} ${x.mot}`);
  const w = signesDe.get(cle(x.s, x.v));
  return { t: v.textes.join(" "), p: lecture(v, 0, v.textes.length - 1), s: x.s, v: x.v, d, a: d, q: x.q, x: x.x, c: x.c, ...(w ? { w } : {}) };
});

/* ---------- Les sourates courtes ---------- */

const sourates: [number, number, number][] = [1, ...Array.from({ length: 37 }, (_, k) => 78 + k)]
  .map((s) => [s, VERSETS_SOURATE[s - 1], versets.filter((v) => v.sourate === s).reduce((t, v) => t + v.textes.length, 0)] as [number, number, number])
  .sort((a, b) => a[2] - b[2]);

/* ---------- Les signes, comptés ---------- */

const signes: Record<string, number> = {};
for (const w of signesDe.values()) for (const [, x] of w) signes[x] = (signes[x] ?? 0) + 1;

const banque: BanquePont = {
  source: `${NOTICE_TANZIL} — ${NOTE}`,
  paliers: { mots, eclairs, trains, liaisons, formules, courts, lettres: lettresDetachees, arrets, pieges, versets: moyens, longs },
  sourates,
  stats: {
    mots: totalMots,
    formes: formes.size,
    couvertureEclairs: Math.round(couvertureEclairs * 1000) / 10,
    plusLongMot: { t: plusLong[0], p: lecture(verset(plusLong[1][0].s, plusLong[1][0].v), plusLong[1][0].w, plusLong[1][0].w), s: plusLong[1][0].s, v: plusLong[1][0].v, lettres: lettres(plusLong[0]) },
    plusLongVerset: { s: plusLongVerset.sourate, v: plusLongVerset.verset, mots: plusLongVerset.textes.length },
    signes,
  },
};
writeFileSync(new URL("src/lib/langues/arabe/coran/pont.json", RACINE), JSON.stringify(banque) + "\n");

console.log(`Texte : 30 juzʾ ; signes d'arrêt placés sur ${signesDe.size} versets (${horsPlace} hors place).`);
console.log(`Mots : ${totalMots}, formes : ${formes.size}, 40 mots-éclairs = ${banque.stats.couvertureEclairs} % du texte.`);
console.log(`Paliers : ${Object.entries(banque.paliers).map(([k, l]) => `${k} ${l.length}`).join(", ")} ; sourates ${sourates.length}.`);
console.log(`Plus long mot : ${plusLong[0]} (${banque.stats.plusLongMot.p}, ${plusLong[1][0].s}:${plusLong[1][0].v}, ${lettres(plusLong[0])} lettres) ; plus long verset : ${plusLongVerset.sourate}:${plusLongVerset.verset} (${plusLongVerset.textes.length} mots).`);
console.log(`Signes : ${JSON.stringify(signes)} ; juzʾ du 78:1 : ${juzDe(78, 1)}.`);
