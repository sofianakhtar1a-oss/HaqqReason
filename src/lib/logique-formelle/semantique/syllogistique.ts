/*
 * La syllogistique aristotélicienne et traditionnelle : propositions catégoriques A, E, I, O, carré des
 * oppositions, inférences immédiates, syllogismes (figures, modes, noms mnémotechniques, réduction à la première
 * figure), validité par les diagrammes de Venn à trois cercles, règles traditionnelles et sophismes, traduction
 * vers la logique des prédicats.
 *
 * Deux points de vue :
 *  - « booleen » : la logique moderne de Boole. Une classe peut être vide ; « Tout S est P » n'implique pas
 *    qu'il existe des S. 15 modes sont valides.
 *  - « traditionnel » : on suppose que les termes ne sont pas vides (portée existentielle). 24 modes sont valides :
 *    les 15 précédents et 9 modes « affaiblis », valides seulement sous une présupposition.
 *
 * Tout le raisonnement sémantique repose sur un seul moteur : les régions du diagramme de Venn. Avec k termes, il y
 * a 2^k régions ; un modèle dit quelles régions sont habitées. Les propositions A et E vident des régions, les
 * propositions I et O exigent qu'une des régions concernées soit habitée.
 */
import { analyser } from "../syntaxe/analyseur";
import { consequencePO } from "./premier-ordre";

/* ---------- Propositions catégoriques ---------- */

export type TypeCat = "A" | "E" | "I" | "O";
export type Categorique = { type: TypeCat; sujet: string; predicat: string };
export type Syllogisme = { majeure: Categorique; mineure: Categorique; conclusion: Categorique };
export type PointDeVue = "booleen" | "traditionnel";
export type Resultat<T> = { ok: true; valeur: T } | { ok: false; erreur: string };

export const TYPES: TypeCat[] = ["A", "E", "I", "O"];

export const A = (sujet: string, predicat: string): Categorique => ({ type: "A", sujet, predicat });
export const E = (sujet: string, predicat: string): Categorique => ({ type: "E", sujet, predicat });
export const I = (sujet: string, predicat: string): Categorique => ({ type: "I", sujet, predicat });
export const O = (sujet: string, predicat: string): Categorique => ({ type: "O", sujet, predicat });

/** La lecture française : « Tout S est P », « Aucun S n'est P », « Quelque S est P », « Quelque S n'est pas P ». */
export function lire(c: Categorique): string {
  switch (c.type) {
    case "A":
      return `Tout ${c.sujet} est ${c.predicat}`;
    case "E":
      return `Aucun ${c.sujet} n'est ${c.predicat}`;
    case "I":
      return `Quelque ${c.sujet} est ${c.predicat}`;
    case "O":
      return `Quelque ${c.sujet} n'est pas ${c.predicat}`;
  }
}

/** Lit une proposition écrite en français (« Tout homme est mortel », « Certains S ne sont pas P »…). */
export function analyserCategorique(texte: string): Resultat<Categorique> {
  const t = texte.trim().replace(/\.$/, "").replace(/’/g, "'");
  const essais: [RegExp, TypeCat][] = [
    [/^(?:aucun|aucune|nul|nulle)\s+(.+?)\s+(?:n'est|ne\s+sont)\s+(?:pas\s+)?(.+)$/i, "E"],
    [/^(?:quelque|quelques|certain|certains|certaine|certaines|un|une)\s+(.+?)\s+(?:n'est|ne\s+sont|ne\s+est)\s+pas\s+(.+)$/i, "O"],
    [/^(?:quelque|quelques|certain|certains|certaine|certaines|un|une)\s+(.+?)\s+(?:est|sont)\s+(.+)$/i, "I"],
    [/^(?:tout|toute|tous\s+les|toutes\s+les|tous|toutes|chaque)\s+(.+?)\s+(?:est|sont)\s+(.+)$/i, "A"],
  ];
  for (const [re, type] of essais) {
    const m = re.exec(t);
    if (m) return { ok: true, valeur: { type, sujet: m[1].trim(), predicat: m[2].trim() } };
  }
  return { ok: false, erreur: `« ${texte} » n'est pas une proposition catégorique : on attend « Tout S est P », « Aucun S n'est P », « Quelque S est P » ou « Quelque S n'est pas P ».` };
}

export const estUniverselle = (c: Categorique) => c.type === "A" || c.type === "E";
export const estAffirmative = (c: Categorique) => c.type === "A" || c.type === "I";
export const quantite = (c: Categorique): "universelle" | "particulière" => (estUniverselle(c) ? "universelle" : "particulière");
export const qualite = (c: Categorique): "affirmative" | "négative" => (estAffirmative(c) ? "affirmative" : "négative");

/** Les termes distribués : A, le sujet ; E, les deux ; I, aucun ; O, le prédicat. */
export function termesDistribues(c: Categorique): { sujet: boolean; predicat: boolean } {
  return { sujet: c.type === "A" || c.type === "E", predicat: c.type === "E" || c.type === "O" };
}

/** Le complément d'un terme : « P » donne « non-P », et « non-P » redonne « P ». */
export const complement = (t: string) => (t.startsWith("non-") ? t.slice(4) : `non-${t}`);

function decomposer(t: string): { base: string; pos: boolean } {
  let base = t;
  let pos = true;
  while (base.startsWith("non-") && base.length > 4) {
    base = base.slice(4);
    pos = !pos;
  }
  return { base, pos };
}

export const contradictoire = (c: Categorique): Categorique => ({ ...c, type: c.type === "A" ? "O" : c.type === "O" ? "A" : c.type === "E" ? "I" : "E" });
const echanger = (c: Categorique): Categorique => ({ ...c, sujet: c.predicat, predicat: c.sujet });

/* ---------- Le moteur : régions de Venn et modèles ---------- */

type Contrainte = { genre: "vide" | "habite"; masque: number };

/** Les régions d'un diagramme à k termes sont les nombres 0 … 2^k − 1 : le bit i dit que la région est dans le terme i. */
function contrainte(c: Categorique, base: string[]): Contrainte {
  const k = base.length;
  const ls = decomposer(c.sujet);
  const lp = decomposer(c.predicat);
  const iS = base.indexOf(ls.base);
  const iP = base.indexOf(lp.base);
  let masque = 0;
  for (let r = 0; r < 1 << k; r++) {
    const x = (((r >> iS) & 1) === 1) === ls.pos;
    const y = (((r >> iP) & 1) === 1) === lp.pos;
    const dedans = c.type === "A" || c.type === "O" ? x && !y : x && y;
    if (dedans) masque |= 1 << r;
  }
  return { genre: c.type === "A" || c.type === "E" ? "vide" : "habite", masque };
}

const satisfaitContrainte = (m: number, c: Contrainte) => (c.genre === "vide" ? (m & c.masque) === 0 : (m & c.masque) !== 0);

function masqueTerme(i: number, k: number): number {
  let masque = 0;
  for (let r = 0; r < 1 << k; r++) if ((r >> i) & 1) masque |= 1 << r;
  return masque;
}

/** Tous les modèles (ensembles de régions habitées) par nombre croissant de régions habitées, puis par valeur. */
function modelesTries(k: number): number[] {
  const n = 1 << (1 << k);
  const tous = Array.from({ length: n }, (_, i) => i);
  const poids = (x: number) => {
    let p = 0;
    for (let y = x; y; y &= y - 1) p++;
    return p;
  };
  return tous.sort((a, b) => poids(a) - poids(b) || a - b);
}

/** Le nom stable d'une région : « SPM », « SP¬M »… (« · » entre les noms si l'un d'eux a plusieurs lettres). */
export function nomRegion(r: number, noms: string[]): string {
  const sep = noms.every((n) => n.length === 1) ? "" : "·";
  return noms.map((n, i) => (((r >> i) & 1) === 1 ? n : `¬${n}`)).join(sep);
}

/** Les 8 régions du diagramme à trois cercles, dans un ordre stable. */
export type NomRegion = string;
export const REGIONS: NomRegion[] = (() => {
  const l: NomRegion[] = [];
  for (const s of [1, 0]) for (const p of [1, 0]) for (const m of [1, 0]) l.push(nomRegion(s | (p << 1) | (m << 2), ["S", "P", "M"]));
  return l;
})();
const ordreRegions = (rs: NomRegion[]) => [...rs].sort((a, b) => REGIONS.indexOf(a) - REGIONS.indexOf(b));

function nomsDesRegions(masque: number, k: number, noms: string[]): string[] {
  const l: string[] = [];
  for (let r = 0; r < 1 << k; r++) if ((masque >> r) & 1) l.push(nomRegion(r, noms));
  return l;
}

function basesDe(cs: Categorique[], termes?: string[]): string[] {
  if (termes) return termes;
  const base: string[] = [];
  for (const c of cs) for (const t of [c.sujet, c.predicat]) if (!base.includes(decomposer(t).base)) base.push(decomposer(t).base);
  if (base.length > 3) throw new Error("Au plus trois termes de base sont permis.");
  return base;
}

export type Consequence = {
  valide: boolean;
  /** Les régions habitées d'un contre-modèle (prémisses vraies, conclusion fausse). */
  contreModele?: string[];
  /** Les termes dont il faut supposer qu'ils ne sont pas vides pour que l'inférence soit valide (point de vue traditionnel seulement). */
  presupposition?: string[];
  /** Vrai si les prémisses sont contradictoires (tout s'en déduit). */
  premissesImpossibles?: boolean;
};

function valideAvecImport(base: string[], premisses: Contrainte[], conclusion: Contrainte, termesNonVides: number[]): number | null {
  const k = base.length;
  const masques = termesNonVides.map((i) => masqueTerme(i, k));
  for (const m of modelesTries(k)) {
    if (!masques.every((mk) => (m & mk) !== 0)) continue;
    if (premisses.every((p) => satisfaitContrainte(m, p)) && !satisfaitContrainte(m, conclusion)) return m;
  }
  return null;
}

/**
 * Γ ⊨ φ pour des propositions catégoriques, par énumération des modèles de Venn. Au point de vue traditionnel,
 * les termes de base (pas leurs compléments) sont supposés non vides.
 */
export function consequenceCategorique(premisses: Categorique[], conclusion: Categorique, pdv: PointDeVue, termes?: string[], noms?: string[]): Consequence {
  const base = basesDe([...premisses, conclusion], termes);
  const k = base.length;
  const affichage = noms ?? base;
  const ps = premisses.map((p) => contrainte(p, base));
  const cc = contrainte(conclusion, base);
  const tous = base.map((_, i) => i);
  const impossibles = !modelesTries(k).some((m) => ps.every((p) => satisfaitContrainte(m, p)) && (pdv === "booleen" || tous.every((i) => (m & masqueTerme(i, k)) !== 0)));
  if (pdv === "booleen") {
    const m = valideAvecImport(base, ps, cc, []);
    if (m === null) return { valide: true, ...(impossibles ? { premissesImpossibles: true } : {}) };
    return { valide: false, contreModele: nomsDesRegions(m, k, affichage) };
  }
  const m = valideAvecImport(base, ps, cc, tous);
  if (m !== null) {
    return { valide: false, contreModele: nomsDesRegions(m, k, affichage) };
  }
  if (valideAvecImport(base, ps, cc, []) === null) return { valide: true, ...(impossibles ? { premissesImpossibles: true } : {}) };
  // Valide seulement grâce à la portée existentielle : on cherche la présupposition minimale.
  for (let taille = 1; taille <= k; taille++) {
    const choix = sousEnsembles(tous, taille);
    for (const sel of choix) if (valideAvecImport(base, ps, cc, sel) === null) return { valide: true, presupposition: sel.map((i) => affichage[i]) };
  }
  return { valide: true, presupposition: affichage };
}

function sousEnsembles(l: number[], n: number): number[][] {
  if (n === 0) return [[]];
  if (l.length < n) return [];
  const [x, ...reste] = l;
  return [...sousEnsembles(reste, n - 1).map((s) => [x, ...s]), ...sousEnsembles(reste, n)];
}

/* ---------- Le carré des oppositions ---------- */

export type RelationOpposition = "contradictoires" | "contraires" | "subcontraires" | "subalternes" | "équivalentes" | "indépendantes";
export type Opposition = { de: TypeCat; vers: TypeCat; relation: RelationOpposition; /** Pour « subalternes » : la proposition qui implique l'autre. */ implique?: TypeCat; explication: string };

/** La relation entre deux types de propositions de mêmes sujet et prédicat, calculée sur les modèles. */
export function relationEntre(t1: TypeCat, t2: TypeCat, pdv: PointDeVue): Opposition {
  const a = A("S", "P");
  const c1 = { ...a, type: t1 };
  const c2 = { ...a, type: t2 };
  const base = ["S", "P"];
  const k = 2;
  const x1 = contrainte(c1, base);
  const x2 = contrainte(c2, base);
  const ms = modelesTries(k).filter((m) => pdv === "booleen" || base.every((_, i) => (m & masqueTerme(i, k)) !== 0));
  const vrai1 = (m: number) => satisfaitContrainte(m, x1);
  const vrai2 = (m: number) => satisfaitContrainte(m, x2);
  const deuxVraies = ms.some((m) => vrai1(m) && vrai2(m));
  const deuxFausses = ms.some((m) => !vrai1(m) && !vrai2(m));
  const un2 = ms.every((m) => !vrai1(m) || vrai2(m));
  const deux1 = ms.every((m) => !vrai2(m) || vrai1(m));
  let relation: RelationOpposition;
  let explication: string;
  let implique: TypeCat | undefined;
  if (t1 === t2 || (un2 && deux1)) {
    relation = "équivalentes";
    explication = "Elles ont la même valeur de vérité dans tous les cas.";
  } else if (!deuxVraies && !deuxFausses) {
    relation = "contradictoires";
    explication = "Elles ne peuvent être ni vraies ni fausses ensemble : l'une est la négation de l'autre.";
  } else if (!deuxVraies) {
    relation = "contraires";
    explication = "Elles ne peuvent pas être vraies ensemble, mais elles peuvent être fausses ensemble.";
  } else if (!deuxFausses) {
    relation = "subcontraires";
    explication = "Elles ne peuvent pas être fausses ensemble, mais elles peuvent être vraies ensemble.";
  } else if (un2 || deux1) {
    relation = "subalternes";
    implique = un2 ? t1 : t2;
    explication = `${implique} implique ${un2 ? t2 : t1} : si la universelle est vraie, la particulière l'est aussi.`;
  } else {
    relation = "indépendantes";
    explication = "Aucune relation du carré ne les lie : chacune peut être vraie ou fausse quelle que soit l'autre.";
  }
  const res: Opposition = { de: t1, vers: t2, relation, explication };
  if (implique) res.implique = implique;
  return res;
}

/** Les six relations du carré : A–E, I–O, A–I, E–O, A–O, E–I. */
export function carreDesOppositions(pdv: PointDeVue): Opposition[] {
  const paires: [TypeCat, TypeCat][] = [
    ["A", "E"],
    ["I", "O"],
    ["A", "I"],
    ["E", "O"],
    ["A", "O"],
    ["E", "I"],
  ];
  return paires.map(([x, y]) => relationEntre(x, y, pdv));
}

export type ValeurDeVerite = "vrai" | "faux" | "indéterminé";

/** Sachant qu'une proposition est vraie (ou fausse), que valent les trois autres de mêmes termes ? */
export function inferencesDuCarre(type: TypeCat, vraie: boolean, pdv: PointDeVue): Record<TypeCat, ValeurDeVerite> {
  const base = ["S", "P"];
  const ms = modelesTries(2).filter((m) => pdv === "booleen" || base.every((_, i) => (m & masqueTerme(i, 2)) !== 0));
  const cx: Record<TypeCat, Contrainte> = { A: contrainte(A("S", "P"), base), E: contrainte(E("S", "P"), base), I: contrainte(I("S", "P"), base), O: contrainte(O("S", "P"), base) };
  const retenus = ms.filter((m) => satisfaitContrainte(m, cx[type]) === vraie);
  const res = {} as Record<TypeCat, ValeurDeVerite>;
  for (const t of TYPES) {
    const v = retenus.map((m) => satisfaitContrainte(m, cx[t]));
    res[t] = v.every((x) => x) ? "vrai" : v.every((x) => !x) ? "faux" : "indéterminé";
  }
  return res;
}

/* ---------- Inférences immédiates ---------- */

export type NomInference = "conversion simple" | "conversion par accident" | "obversion" | "contraposition complète" | "contraposition partielle";

export type Inference = {
  nom: NomInference;
  de: Categorique;
  vers: Categorique | null;
  valideBooleen: boolean;
  valideTraditionnel: boolean;
  /** Pour une inférence valide seulement au point de vue traditionnel : le terme qui ne doit pas être vide. */
  presupposition?: string[];
  remarque: string;
};

export function convertir(c: Categorique, mode: "simple" | "accident"): Categorique | null {
  if (mode === "simple") return echanger(c);
  if (c.type === "A") return { type: "I", sujet: c.predicat, predicat: c.sujet };
  if (c.type === "E") return { type: "O", sujet: c.predicat, predicat: c.sujet };
  return null;
}

/** L'obverse : on change la qualité et on remplace le prédicat par son complément. */
export function obverser(c: Categorique): Categorique {
  const type: TypeCat = c.type === "A" ? "E" : c.type === "E" ? "A" : c.type === "I" ? "O" : "I";
  return { type, sujet: c.sujet, predicat: complement(c.predicat) };
}

export function contraposer(c: Categorique, mode: "complete" | "partielle"): Categorique | null {
  if (mode === "complete") return { type: c.type, sujet: complement(c.predicat), predicat: complement(c.sujet) };
  // Partielle : obversion, puis conversion (simple pour A et O, par accident pour E).
  const o = obverser(c);
  if (c.type === "A" || c.type === "O") return convertir(o, "simple");
  if (c.type === "E") return convertir(o, "accident");
  return null;
}

/** Applique une inférence immédiate et dit, par le moteur de Venn, si elle est valide à chaque point de vue. */
export function inferer(nom: NomInference, c: Categorique): Inference {
  let vers: Categorique | null;
  switch (nom) {
    case "conversion simple":
      vers = convertir(c, "simple");
      break;
    case "conversion par accident":
      vers = convertir(c, "accident");
      break;
    case "obversion":
      vers = obverser(c);
      break;
    case "contraposition complète":
      vers = contraposer(c, "complete");
      break;
    case "contraposition partielle":
      vers = contraposer(c, "partielle");
      break;
  }
  if (!vers) return { nom, de: c, vers, valideBooleen: false, valideTraditionnel: false, remarque: `Une proposition ${c.type} n'admet pas de ${nom}.` };
  const b = consequenceCategorique([c], vers, "booleen");
  const t = consequenceCategorique([c], vers, "traditionnel");
  const res: Inference = { nom, de: c, vers, valideBooleen: b.valide, valideTraditionnel: t.valide, remarque: "" };
  if (b.valide) res.remarque = `Valide aux deux points de vue : « ${lire(c)} » donne « ${lire(vers)} ».`;
  else if (t.valide) {
    res.presupposition = t.presupposition;
    res.remarque = `Valide seulement au point de vue traditionnel, en supposant que ${(t.presupposition ?? []).join(" et ")} n'est pas vide.`;
  } else res.remarque = `Invalide : « ${lire(vers)} » peut être faux alors que « ${lire(c)} » est vrai.`;
  return res;
}

/* ---------- Syllogismes : analyse, figures et modes ---------- */

export type Figure = 1 | 2 | 3 | 4;
export type Mode = string;

export type AnalyseSyllogisme = {
  /** Le terme majeur P (prédicat de la conclusion), le terme mineur S (sujet de la conclusion) et le moyen terme M. */
  majeur: string;
  mineur: string;
  moyen: string;
  figure: Figure;
  /** Les trois types dans l'ordre majeure, mineure, conclusion : « AAA », « EIO »… */
  mode: Mode;
};

export function analyserSyllogisme(s: Syllogisme): Resultat<AnalyseSyllogisme> {
  const S = s.conclusion.sujet;
  const P = s.conclusion.predicat;
  if (S === P) return { ok: false, erreur: "Le sujet et le prédicat de la conclusion doivent être deux termes différents." };
  const termes = (c: Categorique) => [c.sujet, c.predicat];
  for (const [nom, c] of [["majeure", s.majeure], ["mineure", s.mineure]] as const) {
    if (c.sujet === c.predicat) return { ok: false, erreur: `La ${nom} « ${lire(c)} » répète le même terme.` };
  }
  const tous = new Set([...termes(s.majeure), ...termes(s.mineure), S, P]);
  if (tous.size > 3) return { ok: false, erreur: `Sophisme des quatre termes : il y a ${tous.size} termes (${[...tous].join(", ")}) au lieu de trois.` };
  if (tous.size < 3) return { ok: false, erreur: "Il faut trois termes distincts : le majeur, le mineur et le moyen." };
  if (!termes(s.majeure).includes(P)) return { ok: false, erreur: `La majeure doit contenir le terme majeur « ${P} » (le prédicat de la conclusion).` };
  if (!termes(s.mineure).includes(S)) return { ok: false, erreur: `La mineure doit contenir le terme mineur « ${S} » (le sujet de la conclusion).` };
  const moyenMaj = termes(s.majeure).find((t) => t !== P);
  const moyenMin = termes(s.mineure).find((t) => t !== S);
  if (moyenMaj === undefined || moyenMin === undefined || moyenMaj !== moyenMin || moyenMaj === S || moyenMaj === P) {
    return { ok: false, erreur: "Les deux prémisses doivent partager un moyen terme qui n'apparaît pas dans la conclusion." };
  }
  const M = moyenMaj;
  const mSujetMaj = s.majeure.sujet === M;
  const mSujetMin = s.mineure.sujet === M;
  const figure: Figure = mSujetMaj ? (mSujetMin ? 3 : 1) : mSujetMin ? 4 : 2;
  return { ok: true, valeur: { majeur: P, mineur: S, moyen: M, figure, mode: `${s.majeure.type}${s.mineure.type}${s.conclusion.type}` } };
}

/** Construit le syllogisme d'un mode et d'une figure (les termes par défaut sont les rôles S, P, M). */
export function construireSyllogisme(mode: Mode, figure: Figure, termes: { S: string; P: string; M: string } = { S: "S", P: "P", M: "M" }): Syllogisme {
  if (!/^[AEIO]{3}$/.test(mode)) throw new Error(`Mode invalide : ${mode}`);
  const [tm, tn, tc] = mode.split("") as TypeCat[];
  const { S, P, M } = termes;
  const majeure: Categorique = figure === 1 || figure === 3 ? { type: tm, sujet: M, predicat: P } : { type: tm, sujet: P, predicat: M };
  const mineure: Categorique = figure === 1 || figure === 2 ? { type: tn, sujet: S, predicat: M } : { type: tn, sujet: M, predicat: S };
  return { majeure, mineure, conclusion: { type: tc, sujet: S, predicat: P } };
}

export function ecrireSyllogisme(s: Syllogisme): string {
  return `${lire(s.majeure)}. ${lire(s.mineure)}. Donc ${lire(s.conclusion).replace(/^./, (x) => x.toLowerCase())}.`;
}

/* ---------- Noms mnémotechniques ---------- */

export type NomMnemonique = { nom: string; mode: Mode; figure: Figure; affaibli: boolean };

const LISTE_NOMS: [string, Mode, Figure, boolean][] = [
  ["Barbara", "AAA", 1, false],
  ["Celarent", "EAE", 1, false],
  ["Darii", "AII", 1, false],
  ["Ferio", "EIO", 1, false],
  ["Barbari", "AAI", 1, true],
  ["Celaront", "EAO", 1, true],
  ["Cesare", "EAE", 2, false],
  ["Camestres", "AEE", 2, false],
  ["Festino", "EIO", 2, false],
  ["Baroco", "AOO", 2, false],
  ["Cesaro", "EAO", 2, true],
  ["Camestros", "AEO", 2, true],
  ["Darapti", "AAI", 3, true],
  ["Disamis", "IAI", 3, false],
  ["Datisi", "AII", 3, false],
  ["Felapton", "EAO", 3, true],
  ["Bocardo", "OAO", 3, false],
  ["Ferison", "EIO", 3, false],
  ["Bramantip", "AAI", 4, true],
  ["Camenes", "AEE", 4, false],
  ["Dimaris", "IAI", 4, false],
  ["Fesapo", "EAO", 4, true],
  ["Fresison", "EIO", 4, false],
  ["Calemos", "AEO", 4, true],
];

/** Les 24 modes nommés par la tradition (les 15 valides, puis les 9 affaiblis). */
export const NOMS_MNEMONIQUES: NomMnemonique[] = LISTE_NOMS.map(([nom, mode, figure, affaibli]) => ({ nom, mode, figure, affaibli }));

export const nomDuMode = (mode: Mode, figure: Figure): string | null => NOMS_MNEMONIQUES.find((n) => n.mode === mode && n.figure === figure)?.nom ?? null;
export const modeDuNom = (nom: string): NomMnemonique | null => NOMS_MNEMONIQUES.find((n) => n.nom.toLowerCase() === nom.toLowerCase()) ?? null;

/** Les vers traditionnels (en latin) qui résument les noms, figure après figure. */
export const VERS_MNEMONIQUES = [
  "Barbara, Celarent, Darii, Ferioque prioris ;",
  "Cesare, Camestres, Festino, Baroco secundae ;",
  "Tertia Darapti, Disamis, Datisi, Felapton, Bocardo, Ferison habet ;",
  "Quarta insuper addit Bramantip, Camenes, Dimaris, Fesapo, Fresison.",
];

export type LettreMnemonique = { lettre: "s" | "p" | "m" | "c"; /** 0 : majeure, 1 : mineure, 2 : conclusion. */ proposition: 0 | 1 | 2; sens: string };

const SENS_LETTRE: Record<string, string> = {
  s: "conversion simple de la proposition précédente (on échange sujet et prédicat)",
  p: "conversion par accident de la proposition précédente (A donne I, E donne O, avec échange des termes)",
  m: "mutation : on transpose les deux prémisses (la majeure devient la mineure et inversement)",
  c: "réduction à l'absurde : on remplace la proposition précédente par la contradictoire de la conclusion ; la nouvelle conclusion contredit la proposition retirée",
};

/** Ce que disent les lettres du nom : l'initiale (B, C, D, F) désigne le mode de la première figure visé ; s, p, m, c les opérations. */
export function lireNom(nom: string): { initiale: string; modeVise: string; lettres: LettreMnemonique[] } | null {
  const n = modeDuNom(nom);
  if (!n) return null;
  const minuscule = n.nom.toLowerCase();
  const lettres: LettreMnemonique[] = [];
  let voyelles = 0;
  for (const ch of minuscule) {
    if ("aeiou".includes(ch)) voyelles++;
    else if (voyelles > 0 && "spmc".includes(ch)) lettres.push({ lettre: ch as "s" | "p" | "m" | "c", proposition: Math.min(voyelles - 1, 2) as 0 | 1 | 2, sens: SENS_LETTRE[ch] });
  }
  const initiale = n.nom[0];
  const modeVise = { B: "Barbara", C: "Celarent", D: "Darii", F: "Ferio" }[initiale] ?? "";
  return { initiale, modeVise, lettres };
}

export type Reduction = {
  nom: string;
  /** Le nom du mode de la première figure atteint (Barbara, Celaront…). */
  cible: string | null;
  etapes: string[];
  reduit: Syllogisme | null;
  /** Vrai si le syllogisme obtenu est bien de la première figure et du mode visé par l'initiale. */
  ok: boolean;
};

/** Effectue concrètement la réduction à la première figure décrite par les lettres du nom. */
export function reduireALaPremiereFigure(nom: string): Reduction {
  const n = modeDuNom(nom);
  const info = lireNom(nom);
  if (!n || !info) return { nom, cible: null, etapes: [`« ${nom} » n'est pas un nom de mode connu.`], reduit: null, ok: false };
  const s = construireSyllogisme(n.mode, n.figure);
  if (n.figure === 1) return { nom: n.nom, cible: n.nom, etapes: ["Le mode est déjà de la première figure."], reduit: s, ok: true };
  const etapes: string[] = [`${n.nom} (figure ${n.figure}) : ${lire(s.majeure)} ; ${lire(s.mineure)} ; donc ${lire(s.conclusion).toLowerCase()}.`];
  let maj = s.majeure;
  let min = s.mineure;
  let concl = s.conclusion;
  let muter = false;
  const premisses = [maj, min];
  const absurde = info.lettres.find((l) => l.lettre === "c");
  if (absurde) {
    const retiree = premisses[absurde.proposition];
    const gardee = premisses[1 - absurde.proposition];
    const nouvelle = contradictoire(concl);
    const nouvelleConclusion = contradictoire(retiree);
    etapes.push(`Absurde (c) : on retire « ${lire(retiree)} » et on pose « ${lire(nouvelle)} » (la contradictoire de la conclusion) ; la nouvelle conclusion est « ${lire(nouvelleConclusion)} », qui contredit la proposition retirée.`);
    const nm = [gardee, nouvelle].find((c) => c.sujet === nouvelleConclusion.predicat || c.predicat === nouvelleConclusion.predicat);
    const autre = nm === gardee ? nouvelle : gardee;
    const reduit: Syllogisme = { majeure: nm ?? gardee, mineure: autre, conclusion: nouvelleConclusion };
    return conclureReduction(n, info, reduit, etapes);
  }
  for (const l of info.lettres) {
    if (l.lettre === "m") {
      muter = true;
      etapes.push("Mutation (m) : on transpose les prémisses.");
    } else if (l.proposition < 2) {
      const mode = l.lettre === "s" ? "simple" : "accident";
      const cible = l.proposition === 0 ? maj : min;
      const conv = convertir(cible, mode);
      if (!conv) return { nom: n.nom, cible: null, etapes: [...etapes, `La conversion ${mode === "simple" ? "simple" : "par accident"} de « ${lire(cible)} » est impossible.`], reduit: null, ok: false };
      etapes.push(`${l.lettre === "s" ? "Conversion simple (s)" : "Conversion par accident (p)"} de la ${l.proposition === 0 ? "majeure" : "mineure"} : « ${lire(cible)} » devient « ${lire(conv)} ».`);
      if (l.proposition === 0) maj = conv;
      else min = conv;
    } else {
      // La conclusion de la première figure, une fois convertie, redonne la conclusion visée.
      const avant = concl;
      if (l.lettre === "s") concl = avant.type === "O" ? { type: "E", sujet: avant.predicat, predicat: avant.sujet } : echanger(avant);
      else concl = { type: avant.type === "I" ? "A" : "E", sujet: avant.predicat, predicat: avant.sujet };
      etapes.push(`${l.lettre === "s" ? "Conversion simple (s)" : "Conversion par accident (p)"} de la conclusion : la première figure conclut « ${lire(concl)} », d'où « ${lire(avant)} ».`);
    }
  }
  let majF = maj;
  let minF = min;
  if (muter) [majF, minF] = [min, maj];
  return conclureReduction(n, info, { majeure: majF, mineure: minF, conclusion: concl }, etapes);
}

function conclureReduction(n: NomMnemonique, info: NonNullable<ReturnType<typeof lireNom>>, reduit: Syllogisme, etapes: string[]): Reduction {
  const an = analyserSyllogisme(reduit);
  if (!an.ok || an.valeur.figure !== 1) return { nom: n.nom, cible: null, etapes: [...etapes, "Le résultat n'est pas un syllogisme de la première figure."], reduit, ok: false };
  const cible = nomDuMode(an.valeur.mode, 1);
  const ok = cible !== null && cible[0] === info.initiale;
  etapes.push(`On obtient ${cible ?? an.valeur.mode} : « ${lire(reduit.majeure)} ; ${lire(reduit.mineure)} ; donc ${lire(reduit.conclusion).toLowerCase()} ».`);
  return { nom: n.nom, cible, etapes, reduit, ok };
}

/* ---------- Diagrammes de Venn ---------- */

export type EtatRegion = "vide" | "habitee" | "inconnue";

export type Diagramme = {
  /** Qui joue S, P et M. */
  termes: { S: string; P: string; M: string };
  /** L'état de chacune des 8 régions (« vide » : hachurée ; « habitee » : une croix ; « inconnue » : rien). */
  regions: Record<NomRegion, EtatRegion>;
  /** Les croix « sur une ligne » : au moins une de ces régions est habitée, on ne sait pas laquelle. */
  disjonctions: NomRegion[][];
  /** Vrai si les prémisses se contredisent. */
  incoherent: boolean;
  /** Ce qu'on a dessiné, prémisse après prémisse (universelles d'abord). */
  etapes: string[];
};

type RolesSyllogisme = { S: string; P: string; M: string };

function rolesDe(s: Syllogisme): RolesSyllogisme {
  const a = analyserSyllogisme(s);
  if (!a.ok) throw new Error(a.erreur);
  return { S: a.valeur.mineur, P: a.valeur.majeur, M: a.valeur.moyen };
}

const NOMS_ROLES = ["S", "P", "M"];

function listeRegions(masque: number): NomRegion[] {
  return ordreRegions(nomsDesRegions(masque, 3, NOMS_ROLES));
}

/**
 * L'état des 8 régions après la lecture des prémisses (les universelles d'abord, puis les particulières). Au point
 * de vue traditionnel, on ajoute que S, P et M ne sont pas vides.
 */
export function diagrammeVenn(s: Syllogisme, pdv: PointDeVue = "booleen"): Diagramme {
  const roles = rolesDe(s);
  const base = [roles.S, roles.P, roles.M];
  const prem = [s.majeure, s.mineure].map((c) => ({ c, k: contrainte(c, base) }));
  const ordonnees = [...prem.filter((p) => p.k.genre === "vide"), ...prem.filter((p) => p.k.genre === "habite")];
  const etapes: string[] = [];
  let vides = 0;
  const brutes: number[] = [];
  for (const { c, k } of ordonnees) {
    const l = listeRegions(k.masque);
    if (k.genre === "vide") {
      vides |= k.masque;
      etapes.push(`« ${lire(c)} » : on hachure ${l.join(", ")}.`);
    } else {
      brutes.push(k.masque);
      etapes.push(`« ${lire(c)} » : une croix dans ${l.join(" ou ")}${l.length > 1 ? " (sur la ligne qui les sépare)" : ""}.`);
    }
  }
  if (pdv === "traditionnel") {
    for (let i = 0; i < 3; i++) {
      brutes.push(masqueTerme(i, 3));
      etapes.push(`Portée existentielle : le terme ${NOMS_ROLES[i]} (« ${base[i]} ») n'est pas vide, d'où une croix dans l'un de ses régions.`);
    }
  }
  let incoherent = false;
  const restes = brutes.map((b) => b & ~vides & 0xff);
  if (restes.some((r) => r === 0)) incoherent = true;
  const uniques = restes.filter((r) => r !== 0 && (r & (r - 1)) === 0);
  const habitees = uniques.reduce((a, b) => a | b, 0);
  const disj = restes.filter((r) => (r & (r - 1)) !== 0 && (r & habitees) === 0);
  const regions = {} as Record<NomRegion, EtatRegion>;
  for (let r = 0; r < 8; r++) regions[nomRegion(r, NOMS_ROLES)] = (vides >> r) & 1 ? "vide" : (habitees >> r) & 1 ? "habitee" : "inconnue";
  const vus = new Set<string>();
  const disjonctions = disj
    .map((d) => listeRegions(d))
    .filter((d) => (vus.has(d.join("|")) ? false : (vus.add(d.join("|")), true)))
    .sort((a, b) => a.join("|").localeCompare(b.join("|")));
  return { termes: roles, regions: Object.fromEntries(REGIONS.map((r) => [r, regions[r]])), disjonctions, incoherent, etapes };
}

/** Ce que dit le diagramme sur une proposition (de mêmes termes) : « vraie », « fausse » (contredite) ou « indéterminée ». */
export function lireSurDiagramme(d: Diagramme, c: Categorique): "vraie" | "indéterminée" {
  const base = [d.termes.S, d.termes.P, d.termes.M];
  const k = contrainte(c, base);
  const cible = new Set(listeRegions(k.masque));
  if (d.incoherent) return "vraie";
  if (k.genre === "vide") return [...cible].every((r) => d.regions[r] === "vide") ? "vraie" : "indéterminée";
  if ([...cible].some((r) => d.regions[r] === "habitee")) return "vraie";
  return d.disjonctions.some((dj) => dj.every((r) => cible.has(r))) ? "vraie" : "indéterminée";
}

/** La validité lue sur le diagramme : la conclusion est-elle déjà dessinée ? */
export function valideParVenn(s: Syllogisme, pdv: PointDeVue): boolean {
  return lireSurDiagramme(diagrammeVenn(s, pdv), s.conclusion) === "vraie";
}

export type SaisieDiagramme = {
  /** L'état dessiné de chaque région ; une région absente est lue comme « inconnue » (rien dessiné). */
  regions: Partial<Record<NomRegion, EtatRegion>>;
  /** Les croix posées sur une ligne : chaque élément liste les régions que la croix relie. */
  croixSurLigne?: NomRegion[][];
};

export type ErreurDiagramme = { region: NomRegion | null; attendu: EtatRegion | "croix sur la ligne"; saisi: EtatRegion | "croix sur la ligne"; message: string };

/** Corrige un diagramme dessiné par l'élève : dit quelle région est fautive et pourquoi. */
export function verifierDiagramme(saisie: SaisieDiagramme, s: Syllogisme, pdv: PointDeVue = "booleen"): { correct: boolean; erreurs: ErreurDiagramme[] } {
  const d = diagrammeVenn(s, pdv);
  const erreurs: ErreurDiagramme[] = [];
  for (const r of REGIONS) {
    const attendu = d.regions[r];
    const saisi: EtatRegion = saisie.regions[r] ?? "inconnue";
    if (attendu === saisi) continue;
    let message: string;
    if (attendu === "vide" && saisi === "inconnue") message = `La région ${r} aurait dû être hachurée : une prémisse universelle la vide.`;
    else if (attendu === "vide" && saisi === "habitee") message = `La région ${r} est vide d'après les prémisses : on ne peut pas y mettre de croix.`;
    else if (attendu === "habitee" && saisi === "vide") message = `La région ${r} ne doit pas être hachurée : une croix s'y trouve, car l'autre région de la prémisse particulière est vide.`;
    else if (attendu === "habitee") message = `Il manque une croix dans la région ${r} : la prémisse particulière n'a plus que cette région où se placer.`;
    else if (saisi === "vide") message = `La région ${r} est hachurée à tort : aucune prémisse universelle ne la vide.`;
    else message = `La croix dans la région ${r} est posée à tort : les prémisses ne forcent pas cette région à être habitée (une croix sur la ligne entre deux régions exprime « l'une ou l'autre »).`;
    erreurs.push({ region: r, attendu, saisi, message });
  }
  const norm = (l: NomRegion[][]) => l.map((x) => ordreRegions(x).join("|")).sort();
  const attenduDisj = norm(d.disjonctions);
  const saisiDisj = norm((saisie.croixSurLigne ?? []).map((x) => x));
  for (const x of attenduDisj) {
    if (!saisiDisj.includes(x)) erreurs.push({ region: null, attendu: "croix sur la ligne", saisi: "inconnue", message: `Il manque une croix sur la ligne entre ${x.split("|").join(" et ")} : la prémisse particulière peut se placer dans l'une ou l'autre.` });
  }
  for (const x of saisiDisj) {
    if (!attenduDisj.includes(x)) {
      const regs = x.split("|");
      erreurs.push({ region: null, attendu: "inconnue", saisi: "croix sur la ligne", message: `La croix sur la ligne entre ${regs.join(" et ")} n'est pas justifiée par les prémisses (ou elle devrait être dans une région précise).` });
    }
  }
  return { correct: erreurs.length === 0, erreurs };
}

/* ---------- Règles traditionnelles et sophismes ---------- */

export type NomSophisme =
  | "moyen non distribué"
  | "illicite majeur"
  | "illicite mineur"
  | "prémisses exclusives"
  | "conclusion affirmative tirée d'une prémisse négative"
  | "conclusion négative tirée de prémisses affirmatives"
  | "sophisme existentiel"
  | "conclusion universelle tirée d'une prémisse particulière";

export type Violation = {
  sophisme: NomSophisme;
  /** L'énoncé de la règle violée. */
  regle: string;
  explication: string;
  /** Une conséquence des autres règles, donnée pour l'explication (pas une règle indépendante). */
  derivee: boolean;
};

export const REGLES: { sophisme: NomSophisme; regle: string; pdv: PointDeVue | "les deux" }[] = [
  { sophisme: "prémisses exclusives", regle: "De deux prémisses négatives, rien ne se conclut.", pdv: "les deux" },
  { sophisme: "moyen non distribué", regle: "Le moyen terme doit être distribué au moins une fois dans les prémisses.", pdv: "les deux" },
  { sophisme: "illicite majeur", regle: "Un terme distribué dans la conclusion doit l'être dans la prémisse : le majeur ne doit pas être distribué dans la conclusion sans l'être dans la majeure.", pdv: "les deux" },
  { sophisme: "illicite mineur", regle: "Un terme distribué dans la conclusion doit l'être dans la prémisse : le mineur ne doit pas être distribué dans la conclusion sans l'être dans la mineure.", pdv: "les deux" },
  { sophisme: "conclusion affirmative tirée d'une prémisse négative", regle: "Si une prémisse est négative, la conclusion est négative.", pdv: "les deux" },
  { sophisme: "conclusion négative tirée de prémisses affirmatives", regle: "Si la conclusion est négative, une prémisse l'est aussi.", pdv: "les deux" },
  { sophisme: "sophisme existentiel", regle: "De deux prémisses universelles, on ne peut tirer une conclusion particulière (sauf si on suppose que le terme concerné n'est pas vide).", pdv: "booleen" },
  { sophisme: "conclusion universelle tirée d'une prémisse particulière", regle: "Une conclusion universelle exige deux prémisses universelles.", pdv: "les deux" },
];

/** Les violations des règles, dans l'ordre didactique (les violations dérivées en dernier). */
export function violationsDesRegles(s: Syllogisme, pdv: PointDeVue): Violation[] {
  const an = analyserSyllogisme(s);
  if (!an.ok) throw new Error(an.erreur);
  const { majeur, mineur, moyen } = an.valeur;
  const v: Violation[] = [];
  const r = (nom: NomSophisme) => REGLES.find((x) => x.sophisme === nom)!.regle;
  const distribue = (c: Categorique, t: string) => {
    const d = termesDistribues(c);
    return (c.sujet === t && d.sujet) || (c.predicat === t && d.predicat);
  };
  const negMaj = !estAffirmative(s.majeure);
  const negMin = !estAffirmative(s.mineure);
  if (negMaj && negMin) v.push({ sophisme: "prémisses exclusives", regle: r("prémisses exclusives"), explication: `Les deux prémisses (« ${lire(s.majeure)} » et « ${lire(s.mineure)} ») sont négatives : elles disent seulement que des classes sont séparées, sans relier S et P.`, derivee: false });
  if (!distribue(s.majeure, moyen) && !distribue(s.mineure, moyen)) v.push({ sophisme: "moyen non distribué", regle: r("moyen non distribué"), explication: `Le moyen terme « ${moyen} » n'est distribué dans aucune prémisse : S et P peuvent se rapporter à des parties différentes de « ${moyen} », donc rien ne les relie.`, derivee: false });
  const dc = termesDistribues(s.conclusion);
  if (dc.predicat && !distribue(s.majeure, majeur)) v.push({ sophisme: "illicite majeur", regle: r("illicite majeur"), explication: `Le terme majeur « ${majeur} » est distribué dans la conclusion (« ${lire(s.conclusion)} ») mais pas dans la majeure : la conclusion en dit plus que la prémisse.`, derivee: false });
  if (dc.sujet && !distribue(s.mineure, mineur)) v.push({ sophisme: "illicite mineur", regle: r("illicite mineur"), explication: `Le terme mineur « ${mineur} » est distribué dans la conclusion (« ${lire(s.conclusion)} ») mais pas dans la mineure : la conclusion en dit plus que la prémisse.`, derivee: false });
  if ((negMaj || negMin) && estAffirmative(s.conclusion)) v.push({ sophisme: "conclusion affirmative tirée d'une prémisse négative", regle: r("conclusion affirmative tirée d'une prémisse négative"), explication: "Une prémisse négative sépare deux classes ; on ne peut en tirer que de la séparation, jamais une inclusion ou un recoupement.", derivee: false });
  if (!negMaj && !negMin && !estAffirmative(s.conclusion)) v.push({ sophisme: "conclusion négative tirée de prémisses affirmatives", regle: r("conclusion négative tirée de prémisses affirmatives"), explication: "Deux prémisses affirmatives n'excluent rien : on n'en tire aucune séparation entre S et P.", derivee: false });
  if (pdv === "booleen" && estUniverselle(s.majeure) && estUniverselle(s.mineure) && !estUniverselle(s.conclusion)) v.push({ sophisme: "sophisme existentiel", regle: r("sophisme existentiel"), explication: "Les prémisses universelles ne supposent l'existence d'aucun individu ; la conclusion particulière en affirme un. Elle ne serait valide qu'en supposant qu'un terme n'est pas vide.", derivee: false });
  if (!estUniverselle(s.majeure) || !estUniverselle(s.mineure)) {
    if (estUniverselle(s.conclusion)) v.push({ sophisme: "conclusion universelle tirée d'une prémisse particulière", regle: r("conclusion universelle tirée d'une prémisse particulière"), explication: "Une prémisse particulière ne parle que de certains individus, la conclusion universelle parle de tous.", derivee: true });
  }
  return v;
}

export const valideParRegles = (s: Syllogisme, pdv: PointDeVue) => violationsDesRegles(s, pdv).filter((x) => !x.derivee).length === 0;

export type EvaluationSyllogisme = {
  syllogisme: Syllogisme;
  analyse: AnalyseSyllogisme;
  pointDeVue: PointDeVue;
  valide: boolean;
  /** Le verdict des diagrammes de Venn et celui des règles : toujours égaux (vérifié par les tests). */
  parVenn: boolean;
  parRegles: boolean;
  nom: string | null;
  violations: Violation[];
  /** La violation principale (la première règle indépendante violée) d'un mode invalide. */
  principale?: Violation;
  /** Les termes à supposer non vides pour qu'un mode « affaibli » soit valide. */
  presupposition?: string[];
  /** Un contre-modèle : les régions habitées alors que les prémisses sont vraies et la conclusion fausse. */
  contreModele?: string[];
  explication: string;
};

export function evaluerSyllogisme(s: Syllogisme, pdv: PointDeVue = "booleen"): Resultat<EvaluationSyllogisme> {
  const an = analyserSyllogisme(s);
  if (!an.ok) return an;
  const roles = { S: an.valeur.mineur, P: an.valeur.majeur, M: an.valeur.moyen };
  const base = [roles.S, roles.P, roles.M];
  const cons = consequenceCategorique([s.majeure, s.mineure], s.conclusion, pdv, base, NOMS_ROLES);
  const violations = violationsDesRegles(s, pdv);
  const nom = nomDuMode(an.valeur.mode, an.valeur.figure);
  const parVenn = valideParVenn(s, pdv);
  const parRegles = violations.filter((x) => !x.derivee).length === 0;
  const ev: EvaluationSyllogisme = { syllogisme: s, analyse: an.valeur, pointDeVue: pdv, valide: cons.valide, parVenn, parRegles, nom, violations, explication: "" };
  const lecture = `mode ${an.valeur.mode}, figure ${an.valeur.figure}${nom ? ` (${nom})` : ""}`;
  if (cons.valide) {
    const termePres = pdv === "traditionnel" ? presuppositionDe(s, base) : undefined;
    if (termePres && termePres.length > 0) {
      ev.presupposition = termePres.map((t) => roles[t as "S" | "P" | "M"]);
      ev.explication = `Valide (${lecture}), mais seulement parce qu'on suppose que ${ev.presupposition.map((t) => `« ${t} »`).join(" et ")} n'est pas vide : en logique moderne, ce serait un sophisme existentiel.`;
    } else ev.explication = `Valide (${lecture}) : le diagramme dessiné à partir des prémisses contient déjà la conclusion.`;
  } else {
    ev.contreModele = cons.contreModele;
    ev.principale = violations.find((x) => !x.derivee);
    ev.explication = `Invalide (${lecture}) : ${ev.principale ? `${ev.principale.sophisme}. ${ev.principale.explication}` : "le diagramme ne contient pas la conclusion."}`;
  }
  return { ok: true, valeur: ev };
}

/** La présupposition minimale (parmi S, P, M) d'un mode valide au point de vue traditionnel mais pas au booléen. */
function presuppositionDe(s: Syllogisme, base: string[]): string[] | undefined {
  const b = consequenceCategorique([s.majeure, s.mineure], s.conclusion, "booleen", base, NOMS_ROLES);
  if (b.valide) return undefined;
  return consequenceCategorique([s.majeure, s.mineure], s.conclusion, "traditionnel", base, NOMS_ROLES).presupposition;
}

/* ---------- Les 256 combinaisons ---------- */

export type EntreeMode = { mode: Mode; figure: Figure; nom: string | null; syllogisme: Syllogisme; valideBooleen: boolean; valideTraditionnel: boolean; presupposition?: string[] };

let cacheModes: EntreeMode[] | null = null;

/** Les 64 modes × 4 figures, avec leur validité aux deux points de vue (par les diagrammes de Venn). */
export function tousLesModes(): EntreeMode[] {
  if (cacheModes) return cacheModes;
  const l: EntreeMode[] = [];
  for (const figure of [1, 2, 3, 4] as Figure[]) {
    for (const a of TYPES) for (const b of TYPES) for (const c of TYPES) {
      const mode = `${a}${b}${c}`;
      const syllogisme = construireSyllogisme(mode, figure);
      const valideBooleen = valideParVenn(syllogisme, "booleen");
      const valideTraditionnel = valideParVenn(syllogisme, "traditionnel");
      const e: EntreeMode = { mode, figure, nom: nomDuMode(mode, figure), syllogisme, valideBooleen, valideTraditionnel };
      if (valideTraditionnel && !valideBooleen) e.presupposition = presuppositionDe(syllogisme, ["S", "P", "M"]);
      l.push(e);
    }
  }
  cacheModes = l;
  return l;
}

/* ---------- Logique des prédicats ---------- */

/** La formule d'une proposition : « ∀x(Sx → Px) », « ∀x(Sx → ¬Px) », « ∃x(Sx ∧ Px) », « ∃x(Sx ∧ ¬Px) ». */
export function traduirePO(c: Categorique, symboles?: Record<string, string>): string {
  const sym = (t: string) => {
    const { base, pos } = decomposer(t);
    const nom = symboles?.[base] ?? base;
    const atome = nom.length === 1 ? `${nom}x` : `${nom}(x)`;
    return pos ? atome : `¬${atome}`;
  };
  switch (c.type) {
    case "A":
      return `∀x(${sym(c.sujet)} → ${sym(c.predicat)})`;
    case "E":
      return `∀x(${sym(c.sujet)} → ¬${sym(c.predicat)})`;
    case "I":
      return `∃x(${sym(c.sujet)} ∧ ${sym(c.predicat)})`;
    case "O":
      return `∃x(${sym(c.sujet)} ∧ ¬${sym(c.predicat)})`;
  }
}

/**
 * Les formules d'un syllogisme, avec les prédicats S, P, M (les rôles). Au point de vue traditionnel, on ajoute
 * les présuppositions d'existence ∃xSx, ∃xPx, ∃xMx.
 */
export function traduireSyllogismePO(s: Syllogisme, pdv: PointDeVue = "booleen"): { premisses: string[]; presuppositions: string[]; conclusion: string } {
  const r = rolesDe(s);
  const sym = { [r.S]: "S", [r.P]: "P", [r.M]: "M" };
  return {
    premisses: [traduirePO(s.majeure, sym), traduirePO(s.mineure, sym)],
    presuppositions: pdv === "traditionnel" ? ["∃xSx", "∃xPx", "∃xMx"] : [],
    conclusion: traduirePO(s.conclusion, sym),
  };
}

export type CoherencePO = { coherent: boolean | null; notre: boolean; verdictPO: "oui" | "non" | "inconnu" };

/** Compare notre verdict avec celui du moteur du premier ordre sur la traduction. « null » : le moteur n'a pas tranché. */
export function coherenceAvecPO(s: Syllogisme, pdv: PointDeVue = "booleen"): CoherencePO {
  const t = traduireSyllogismePO(s, pdv);
  const lire1 = (x: string) => {
    const r = analyser(x, "po");
    if (!r.ok) throw new Error(`Traduction illisible : ${x}`);
    return r.valeur;
  };
  const j = consequencePO([...t.premisses, ...t.presuppositions].map(lire1), lire1(t.conclusion));
  const notre = valideParVenn(s, pdv);
  return { coherent: j.verdict === "inconnu" ? null : (j.verdict === "oui") === notre, notre, verdictPO: j.verdict };
}
