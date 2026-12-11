/*
 * Les logiques floues : t-normes de Łukasiewicz, de Gödel (minimum) et du produit, leurs résidus (implications),
 * négations, conjonction forte ⊗, disjonction forte ⊕, ∧ = min, ∨ = max, ↔ = min des deux implications ; décision
 * de la tautologie ; ensembles flous discrets.
 *
 * ARITHMÉTIQUE. Les degrés sont des nombres de [0, 1]. Un nombre est lu par sa représentation décimale la plus
 * courte (0.3 est lu 3/10, pas 0.299999…) et tous les calculs se font en fractions exactes (entiers de taille
 * arbitraire). Le résultat numérique est le quotient converti en nombre à virgule flottante (arrondi au plus proche) ;
 * `valeurFloueTexte` donne la fraction exacte. Un nombre en notation scientifique est d'abord arrondi à 15 décimales.
 *
 * CONVENTIONS. ¬a est le résidu de 0 : 1 − a pour Łukasiewicz ; 1 si a = 0 sinon 0 pour Gödel et le produit.
 * ⊗ est la t-norme ; ⊕ est la t-conorme duale pour la négation standard 1 − x : min(1, a + b) (Ł), max (G),
 * a + b − ab (produit). ∧ = min et ∨ = max dans les trois logiques.
 *
 * DÉCISION DE LA TAUTOLOGIE (valeur 1 sous toute valuation de [0, 1]ⁿ).
 *  - Gödel : toutes les opérations ne dépendent que de l'ordre des valeurs (elles commutent avec toute bijection
 *    strictement croissante de [0, 1] fixant 0 et 1) ; il suffit donc d'examiner un représentant de chaque ordre
 *    faible des variables entre 0 et 1 (Hájek, « Metamathematics of Fuzzy Logic », 1998, chap. 4 ; Gottwald,
 *    « A Treatise on Many-Valued Logics », 2001, chap. 5). Méthode exacte.
 *  - Łukasiewicz : la fonction d'une formule est continue, affine par morceaux, à coefficients entiers
 *    (McNaughton 1951 ; Hájek, chap. 3). On développe symboliquement la formule en « cellules » (un système
 *    d'inégalités linéaires et une expression affine) et on teste chaque cellule par élimination de Fourier–Motzkin
 *    en fractions exactes : la cellule contient-elle un point où l'expression est < 1 ? Méthode exacte, sans grille.
 *  - Produit : sur les réels > 0, x = e^(−y) transforme ⊗ en somme, ∧ en max et → en max(0, y_b − y_a) ; avec
 *    la valeur 0 traitée à part (y = ∞) tout devient affine par morceaux et homogène : même procédé qu'en Ł
 *    (Hájek, chap. 4 ; Hájek–Godo–Esteva 1996 pour la complexité). Le contre-modèle est pris sous la forme
 *    xᵢ = 2^(−mᵢ), exacte en fractions. Les formules avec ⊕ ne s'y expriment pas : « inconnu » sauf contre-modèle trouvé.
 *  Quand le budget de calcul est dépassé, le verdict est « inconnu » ; jamais un verdict faux.
 */
import type { Formule } from "../syntaxe/ast";
import { atomes, comparerNoms, metavariables, sousFormules } from "../syntaxe/outils";

export type TNorme = "lukasiewicz" | "godel" | "produit";
export const TNORMES: TNorme[] = ["lukasiewicz", "godel", "produit"];

export class FormuleNonFloue extends Error {}
class Budget extends Error {}

/* ---------- Fractions exactes ---------- */

type Frac = { n: bigint; d: bigint };
const Z = BigInt(0);
const U = BigInt(1);
const abs = (a: bigint) => (a < Z ? -a : a);
function pgcd(a: bigint, b: bigint): bigint {
  a = abs(a);
  b = abs(b);
  while (b !== Z) [a, b] = [b, a % b];
  return a;
}
function fr(n: bigint | number, d: bigint | number = U): Frac {
  let N = BigInt(n);
  let D = BigInt(d);
  if (D === Z) throw new Error("Division par zéro.");
  if (D < Z) {
    N = -N;
    D = -D;
  }
  const g = pgcd(N, D) || U;
  return { n: N / g, d: D / g };
}
const F0 = fr(0);
const F1 = fr(1);
const add = (a: Frac, b: Frac) => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: Frac, b: Frac) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a: Frac, b: Frac) => fr(a.n * b.n, a.d * b.d);
const div = (a: Frac, b: Frac) => fr(a.n * b.d, a.d * b.n);
const cmp = (a: Frac, b: Frac) => {
  const x = a.n * b.d;
  const y = b.n * a.d;
  return x < y ? -1 : x > y ? 1 : 0;
};
const fmin = (a: Frac, b: Frac) => (cmp(a, b) <= 0 ? a : b);
const fmax = (a: Frac, b: Frac) => (cmp(a, b) >= 0 ? a : b);
const neg = (a: Frac) => fr(-a.n, a.d);
const estZero = (a: Frac) => a.n === Z;
const texteFrac = (a: Frac) => (a.d === U ? String(a.n) : `${a.n}/${a.d}`);

/** Le quotient en nombre à virgule flottante, arrondi au plus proche (y compris pour de très grandes fractions). */
function versNombre(a: Frac): number {
  const limite = BigInt(Number.MAX_SAFE_INTEGER);
  if (abs(a.n) <= limite && a.d <= limite) return Number(a.n) / Number(a.d);
  const echelle = BigInt(10) ** BigInt(30);
  return Number((a.n * echelle) / a.d) / 1e30;
}

/** Un nombre de [0, 1] lu par sa représentation décimale la plus courte. */
function depuisNombre(x: number): Frac {
  if (!Number.isFinite(x) || x < 0 || x > 1) throw new Error(`Le degré ${x} n'est pas dans [0, 1].`);
  let s = String(x);
  if (/e/i.test(s)) s = x.toFixed(15);
  const [entier, decimales = ""] = s.split(".");
  return fr(BigInt(entier + decimales), BigInt(10) ** BigInt(decimales.length));
}

/** Les quatre opérations de base d'une t-norme, sur des fractions. */
function negF(t: TNorme, a: Frac): Frac {
  return t === "lukasiewicz" ? sub(F1, a) : estZero(a) ? F1 : F0;
}
function fetF(t: TNorme, a: Frac, b: Frac): Frac {
  if (t === "lukasiewicz") return fmax(F0, sub(add(a, b), F1));
  return t === "godel" ? fmin(a, b) : mul(a, b);
}
function fouF(t: TNorme, a: Frac, b: Frac): Frac {
  if (t === "lukasiewicz") return fmin(F1, add(a, b));
  return t === "godel" ? fmax(a, b) : sub(add(a, b), mul(a, b));
}
function impF(t: TNorme, a: Frac, b: Frac): Frac {
  if (t === "lukasiewicz") return fmin(F1, add(sub(F1, a), b));
  if (cmp(a, b) <= 0) return F1;
  return t === "godel" ? b : div(b, a);
}
const eqF = (t: TNorme, a: Frac, b: Frac) => fmin(impF(t, a, b), impF(t, b, a));

/* ---------- Opérations sur des nombres ---------- */

export const negationFloue = (a: number, t: TNorme): number => versNombre(negF(t, depuisNombre(a)));
/** La conjonction forte ⊗ (la t-norme). */
export const fet = (a: number, b: number, t: TNorme): number => versNombre(fetF(t, depuisNombre(a), depuisNombre(b)));
/** La disjonction forte ⊕ (la t-conorme duale). */
export const fou = (a: number, b: number, t: TNorme): number => versNombre(fouF(t, depuisNombre(a), depuisNombre(b)));
/** L'implication : le résidu de la t-norme, le plus grand c tel que a ⊗ c ≤ b. */
export const implicationFloue = (a: number, b: number, t: TNorme): number => versNombre(impF(t, depuisNombre(a), depuisNombre(b)));
export const equivalenceFloue = (a: number, b: number, t: TNorme): number => versNombre(eqF(t, depuisNombre(a), depuisNombre(b)));
export const conjonctionFloue = (a: number, b: number): number => Math.min(a, b);
export const disjonctionFloue = (a: number, b: number): number => Math.max(a, b);

/* ---------- Évaluation d'une formule ---------- */

type ValuationF = Record<string, Frac>;

function evalF(f: Formule, v: ValuationF, t: TNorme): Frac {
  switch (f.t) {
    case "atome":
    case "meta":
      if (!Object.hasOwn(v, f.nom)) throw new Error(`La valuation ne donne pas de degré à ${f.nom}.`);
      return v[f.nom];
    case "vrai":
      return F1;
    case "faux":
      return F0;
    case "un":
      if (f.op !== "non") throw new FormuleNonFloue(`L'opérateur ${f.op} n'appartient pas à la logique floue.`);
      return negF(t, evalF(f.f, v, t));
    case "bin": {
      const a = evalF(f.g, v, t);
      const b = evalF(f.d, v, t);
      switch (f.op) {
        case "et":
          return fmin(a, b);
        case "ou":
          return fmax(a, b);
        case "imp":
          return impF(t, a, b);
        case "eq":
          return eqF(t, a, b);
        case "fet":
          return fetF(t, a, b);
        case "fou":
          return fouF(t, a, b);
        default:
          throw new FormuleNonFloue(`Le connecteur ${f.op} n'appartient pas à la logique floue.`);
      }
    }
    default:
      throw new FormuleNonFloue("Cette formule n'appartient pas à la logique floue propositionnelle.");
  }
}

/** Un degré écrit en nombre (0.3) ou en fraction exacte (« 1/3 », « 3/10 », « 1 »). */
function lireDegre(x: number | string): Frac {
  if (typeof x === "number") return depuisNombre(x);
  const m = /^\s*(\d+)\s*(?:\/\s*(\d+))?\s*$/.exec(x);
  if (!m) return depuisNombre(Number(x));
  const r = fr(BigInt(m[1]), BigInt(m[2] ?? "1"));
  if (cmp(r, F0) < 0 || cmp(r, F1) > 0) throw new Error(`Le degré ${x} n'est pas dans [0, 1].`);
  return r;
}

const lireValuation = (v: Record<string, number | string>): ValuationF => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, lireDegre(x)]));

/** La valeur de φ (un nombre de [0, 1]) sous la valuation v pour la t-norme donnée. */
export function valeurFloue(f: Formule, v: Record<string, number | string>, t: TNorme): number {
  return versNombre(evalF(f, lireValuation(v), t));
}
/** La même valeur en fraction exacte : « 3/10 », « 1 », « 0 ». */
export function valeurFloueTexte(f: Formule, v: Record<string, number | string>, t: TNorme): string {
  return texteFrac(evalF(f, lireValuation(v), t));
}

/** Les variables (atomes puis métavariables) d'une formule. */
function variablesDe(f: Formule): string[] {
  return [...atomes(f), ...metavariables(f).sort(comparerNoms)];
}

function verifierConnecteurs(f: Formule): void {
  for (const g of sousFormules(f)) evalStructure(g);
}
function evalStructure(g: Formule): void {
  if (g.t === "un" && g.op !== "non") throw new FormuleNonFloue(`L'opérateur ${g.op} n'appartient pas à la logique floue.`);
  if (g.t === "bin" && !["et", "ou", "imp", "eq", "fet", "fou"].includes(g.op)) throw new FormuleNonFloue(`Le connecteur ${g.op} n'appartient pas à la logique floue.`);
  if (!["atome", "meta", "vrai", "faux", "un", "bin"].includes(g.t)) throw new FormuleNonFloue("Cette formule n'appartient pas à la logique floue propositionnelle.");
}

/* ---------- Verdict ---------- */

export type VerdictFloue = {
  verdict: "oui" | "non" | "inconnu";
  methode: string;
  /** Un contre-modèle vérifié par le calcul exact : variable → fraction (« 1/2 »). */
  contreModele?: Record<string, string>;
  /** La valeur de φ au contre-modèle, en fraction exacte. */
  valeur?: string;
  raison?: string;
};

function contreModeleVerifie(f: Formule, t: TNorme, vals: ValuationF, methode: string): VerdictFloue {
  const val = evalF(f, vals, t);
  if (cmp(val, F1) >= 0) return { verdict: "inconnu", methode, raison: "Le contre-modèle trouvé n'a pas été confirmé par le calcul exact." };
  return { verdict: "non", methode, contreModele: Object.fromEntries(Object.entries(vals).map(([k, x]) => [k, texteFrac(x)])), valeur: texteFrac(val) };
}

/* ---------- Gödel : les ordres faibles ---------- */

function* ordresFaibles(vars: string[]): Generator<ValuationF> {
  const n = vars.length;
  // niv[i] : -1 = 0, -2 = 1, ≥ 0 = rang de la classe intermédiaire (de la plus basse à la plus haute).
  function* rec(i: number, niv: number[], k: number): Generator<ValuationF> {
    if (i === n) {
      const v: ValuationF = {};
      vars.forEach((x, j) => {
        v[x] = niv[j] === -1 ? F0 : niv[j] === -2 ? F1 : fr(niv[j] + 1, k + 1);
      });
      yield v;
      return;
    }
    yield* rec(i + 1, [...niv, -1], k);
    yield* rec(i + 1, [...niv, -2], k);
    for (let c = 0; c < k; c++) yield* rec(i + 1, [...niv, c], k);
    for (let p = 0; p <= k; p++) yield* rec(i + 1, [...niv.map((x) => (x >= p ? x + 1 : x)), p], k + 1);
  }
  yield* rec(0, [], 0);
}

/** Le nombre d'ordres faibles de n variables entre 0 et 1 : 1, 3, 11, 51, 299… */
export function compterOrdresFaibles(n: number): number {
  return [...ordresFaibles(Array.from({ length: n }, (_, i) => `x${i}`))].length;
}

function tautologieGodel(f: Formule, vars: string[]): VerdictFloue {
  if (vars.length > 7) return { verdict: "inconnu", methode: "ordres faibles", raison: "Trop de variables (plus de 7) pour énumérer les ordres." };
  for (const v of ordresFaibles(vars)) {
    if (cmp(evalF(f, v, "godel"), F1) < 0) return contreModeleVerifie(f, "godel", v, "ordres faibles");
  }
  return { verdict: "oui", methode: "ordres faibles" };
}

/* ---------- Programmation linéaire exacte : Fourier–Motzkin ---------- */

/** Σ cᵢ xᵢ + k ≥ 0 (> 0 si s), à coefficients entiers premiers entre eux. */
type Ineq = { c: bigint[]; k: bigint; s: boolean };
type Aff = { c: Frac[]; k: Frac };

const affConst = (k: Frac, n: number): Aff => ({ c: Array.from({ length: n }, () => F0), k });
const affVar = (i: number, n: number): Aff => ({ c: Array.from({ length: n }, (_, j) => (i === j ? F1 : F0)), k: F0 });
const affAdd = (a: Aff, b: Aff): Aff => ({ c: a.c.map((x, i) => add(x, b.c[i])), k: add(a.k, b.k) });
const affNeg = (a: Aff): Aff => ({ c: a.c.map(neg), k: neg(a.k) });
const affSub = (a: Aff, b: Aff) => affAdd(a, affNeg(b));
const affEstConstante = (a: Aff) => a.c.every(estZero);

function ineqDe(a: Aff, strict: boolean): Ineq {
  let ppcm = U;
  for (const x of [...a.c, a.k]) ppcm = (ppcm / pgcd(ppcm, x.d)) * x.d;
  const entiers = [...a.c, a.k].map((x) => (x.n * ppcm) / x.d);
  const g = entiers.reduce((acc, x) => pgcd(acc, x), Z);
  const e = g > U ? entiers.map((x) => x / g) : entiers;
  return { c: e.slice(0, -1), k: e[e.length - 1], s: strict };
}

function normaliserIneq(i: Ineq): Ineq {
  const g = [...i.c, i.k].reduce((acc, x) => pgcd(acc, x), Z);
  return g > U ? { c: i.c.map((x) => x / g), k: i.k / g, s: i.s } : i;
}

/** Supprime les inégalités constantes (null si l'une est fausse) et garde la plus forte pour chaque direction. */
function simplifier(sys: Ineq[]): Ineq[] | null {
  const par = new Map<string, Ineq>();
  for (const brut of sys) {
    if (brut.c.every((x) => x === Z)) {
      if (brut.k < Z || (brut.k === Z && brut.s)) return null;
      continue;
    }
    const i = normaliserIneq(brut);
    const cle = i.c.join(",");
    const autre = par.get(cle);
    if (!autre || i.k < autre.k || (i.k === autre.k && i.s && !autre.s)) par.set(cle, i);
  }
  return [...par.values()];
}

const LIMITE_INEQ = 4000;

function eliminer(sys: Ineq[], j: number): Ineq[] | null {
  const pos: Ineq[] = [];
  const nega: Ineq[] = [];
  const reste: Ineq[] = [];
  for (const i of sys) (i.c[j] > Z ? pos : i.c[j] < Z ? nega : reste).push(i);
  if (pos.length * nega.length + reste.length > LIMITE_INEQ) throw new Budget("trop d'inégalités");
  const sortie = [...reste];
  for (const p of pos) {
    for (const q of nega) {
      const a = -q.c[j];
      const b = p.c[j];
      sortie.push({ c: p.c.map((x, t) => a * x + b * q.c[t]), k: a * p.k + b * q.k, s: p.s || q.s });
    }
  }
  return simplifier(sortie);
}

const CANDIDATS: Frac[] = (() => {
  const vus = new Set<string>();
  const sortie: Frac[] = [];
  for (let d = 1; d <= 6; d++) {
    for (let m = 0; m <= 8 * d; m++) {
      const x = fr(m, d);
      if (!vus.has(texteFrac(x))) {
        vus.add(texteFrac(x));
        sortie.push(x);
      }
    }
  }
  return sortie;
})();

/** Un point rationnel qui vérifie le système, ou null s'il n'y en a pas. Exact. */
function faisable(sys: Ineq[], n: number): Frac[] | null {
  let cur = simplifier(sys);
  if (cur === null) return null;
  const etages: Ineq[][] = new Array(n);
  for (let j = n - 1; j >= 0; j--) {
    etages[j] = cur;
    const suivant = eliminer(cur, j);
    if (suivant === null) return null;
    cur = suivant;
  }
  const x: Frac[] = [];
  for (let j = 0; j < n; j++) {
    let bas: { v: Frac; s: boolean } | null = null;
    let haut: { v: Frac; s: boolean } | null = null;
    for (const i of etages[j]) {
      let reste = fr(i.k);
      for (let t = 0; t < j; t++) reste = add(reste, mul(fr(i.c[t]), x[t]));
      if (i.c[j] === Z) continue;
      const borne = div(neg(reste), fr(i.c[j]));
      if (i.c[j] > Z) {
        if (!bas || cmp(borne, bas.v) > 0 || (cmp(borne, bas.v) === 0 && i.s)) bas = { v: borne, s: i.s };
      } else if (!haut || cmp(borne, haut.v) < 0 || (cmp(borne, haut.v) === 0 && i.s)) haut = { v: borne, s: i.s };
    }
    const ok = (c: Frac) => (!bas || cmp(c, bas.v) > 0 || (cmp(c, bas.v) === 0 && !bas.s)) && (!haut || cmp(c, haut.v) < 0 || (cmp(c, haut.v) === 0 && !haut.s));
    let choix = CANDIDATS.find(ok);
    if (!choix) {
      if (bas && haut) choix = cmp(bas.v, haut.v) === 0 ? bas.v : div(add(bas.v, haut.v), fr(2));
      else if (bas) choix = add(bas.v, F1);
      else if (haut) choix = sub(haut.v, F1);
      else choix = F0;
    }
    x.push(choix);
  }
  return x;
}

/* Cellules : un système d'inégalités et une valeur (affine) sur ce système. */
type Cellule<V> = { cs: Ineq[]; v: V };
type Contexte = { n: number; essais: number };
const MAX_ESSAIS = 30000;

function ajouterCellule<V>(ctx: Contexte, sortie: Cellule<V>[], cs: Ineq[], conditions: Aff[], v: V): void {
  const tous = [...cs];
  for (const cond of conditions) {
    if (affEstConstante(cond)) {
      if (cmp(cond.k, F0) < 0) return;
      continue;
    }
    tous.push(ineqDe(cond, false));
  }
  const simple = simplifier(tous);
  if (simple === null) return;
  if (++ctx.essais > MAX_ESSAIS) throw new Budget("trop de cellules");
  if (faisable(simple, ctx.n) === null) return;
  sortie.push({ cs: simple, v });
}

/* ---------- Łukasiewicz ---------- */

type CelluleL = Cellule<Aff>;

function cellulesL(f: Formule, vars: string[], ctx: Contexte, base: Ineq[]): CelluleL[] {
  const n = ctx.n;
  const un = affConst(F1, n);
  const zero = affConst(F0, n);
  const rec = (g: Formule): CelluleL[] => {
    switch (g.t) {
      case "atome":
      case "meta":
        return [{ cs: base, v: affVar(vars.indexOf(g.nom), n) }];
      case "vrai":
        return [{ cs: base, v: un }];
      case "faux":
        return [{ cs: base, v: zero }];
      case "un":
        return rec(g.f).map((c) => ({ cs: c.cs, v: affSub(un, c.v) }));
      case "bin": {
        const A = rec(g.g);
        const B = rec(g.d);
        const combiner = (X: CelluleL[], Y: CelluleL[], cas: (a: Aff, b: Aff) => { cond: Aff[]; v: Aff }[]): CelluleL[] => {
          const sortie: CelluleL[] = [];
          for (const a of X) for (const b of Y) for (const c of cas(a.v, b.v)) ajouterCellule(ctx, sortie, [...a.cs, ...b.cs], c.cond, c.v);
          return sortie;
        };
        const casMin = (a: Aff, b: Aff) => [
          { cond: [affSub(b, a)], v: a },
          { cond: [affSub(a, b)], v: b },
        ];
        const casMax = (a: Aff, b: Aff) => [
          { cond: [affSub(a, b)], v: a },
          { cond: [affSub(b, a)], v: b },
        ];
        const casImp = (a: Aff, b: Aff) => {
          const d = affAdd(affSub(un, a), b);
          return [
            { cond: [affSub(un, d)], v: d },
            { cond: [affSub(d, un)], v: un },
          ];
        };
        switch (g.op) {
          case "et":
            return combiner(A, B, casMin);
          case "ou":
            return combiner(A, B, casMax);
          case "imp":
            return combiner(A, B, casImp);
          case "fet":
            return combiner(A, B, (a, b) => {
              const s = affSub(affAdd(a, b), un);
              return [
                { cond: [s], v: s },
                { cond: [affNeg(s)], v: zero },
              ];
            });
          case "fou":
            return combiner(A, B, (a, b) => {
              const s = affAdd(a, b);
              return [
                { cond: [affSub(un, s)], v: s },
                { cond: [affSub(s, un)], v: un },
              ];
            });
          case "eq":
            // min(a → b, b → a) = 1 − |a − b|.
            return combiner(A, B, (a, b) => [
              { cond: [affSub(a, b)], v: affAdd(affSub(un, a), b) },
              { cond: [affSub(b, a)], v: affAdd(affSub(un, b), a) },
            ]);
          default:
            throw new FormuleNonFloue(`Le connecteur ${g.op} n'appartient pas à la logique floue.`);
        }
      }
      default:
        throw new FormuleNonFloue("Cette formule n'appartient pas à la logique floue propositionnelle.");
    }
  };
  return rec(f);
}

function tautologieLukasiewicz(f: Formule, vars: string[]): VerdictFloue {
  const n = vars.length;
  const ctx: Contexte = { n, essais: 0 };
  const base: Ineq[] = [];
  for (let i = 0; i < n; i++) {
    base.push(ineqDe(affVar(i, n), false));
    base.push(ineqDe(affSub(affConst(F1, n), affVar(i, n)), false));
  }
  try {
    for (const cel of cellulesL(f, vars, ctx, base)) {
      const x = faisable([...cel.cs, ineqDe(affSub(affConst(F1, n), cel.v), true)], n);
      if (x) {
        const vals: ValuationF = {};
        vars.forEach((nom, i) => {
          vals[nom] = x[i];
        });
        return contreModeleVerifie(f, "lukasiewicz", vals, "cellules affines et Fourier–Motzkin");
      }
    }
    return { verdict: "oui", methode: "cellules affines et Fourier–Motzkin" };
  } catch (e) {
    if (e instanceof Budget) return { verdict: "inconnu", methode: "cellules affines et Fourier–Motzkin", raison: `Budget de calcul dépassé (${e.message}).` };
    throw e;
  }
}

/* ---------- Produit ---------- */

/** Valeur y (valeur de vérité = e^(−y)) : null pour la valeur 0 (y = ∞), sinon une forme affine homogène. */
type CelluleP = Cellule<Aff | null>;

function cellulesP(f: Formule, vars: string[], zeros: Set<string>, ctx: Contexte, base: Ineq[]): CelluleP[] {
  const n = ctx.n;
  const zeroY = affConst(F0, n);
  const rec = (g: Formule): CelluleP[] => {
    switch (g.t) {
      case "atome":
      case "meta":
        return [{ cs: base, v: zeros.has(g.nom) ? null : affVar(vars.indexOf(g.nom), n) }];
      case "vrai":
        return [{ cs: base, v: zeroY }];
      case "faux":
        return [{ cs: base, v: null }];
      case "un":
        // ¬a vaut 1 si a = 0, sinon 0.
        return rec(g.f).map((c) => ({ cs: c.cs, v: c.v === null ? zeroY : null }));
      case "bin": {
        const A = rec(g.g);
        const B = rec(g.d);
        const combiner = (X: CelluleP[], Y: CelluleP[], cas: (a: Aff | null, b: Aff | null) => { cond: Aff[]; v: Aff | null }[]): CelluleP[] => {
          const sortie: CelluleP[] = [];
          for (const a of X) for (const b of Y) for (const c of cas(a.v, b.v)) ajouterCellule(ctx, sortie, [...a.cs, ...b.cs], c.cond, c.v);
          return sortie;
        };
        // a ∧ b = min des valeurs = max des y.
        const casEt = (a: Aff | null, b: Aff | null) => {
          if (a === null || b === null) return [{ cond: [], v: null }];
          return [
            { cond: [affSub(a, b)], v: a },
            { cond: [affSub(b, a)], v: b },
          ];
        };
        // a ∨ b = max des valeurs = min des y.
        const casOu = (a: Aff | null, b: Aff | null) => {
          if (a === null) return [{ cond: [], v: b }];
          if (b === null) return [{ cond: [], v: a }];
          return [
            { cond: [affSub(b, a)], v: a },
            { cond: [affSub(a, b)], v: b },
          ];
        };
        const casImp = (a: Aff | null, b: Aff | null) => {
          if (a === null) return [{ cond: [], v: zeroY }];
          if (b === null) return [{ cond: [], v: null }];
          const d = affSub(b, a);
          return [
            { cond: [d], v: d },
            { cond: [affNeg(d)], v: zeroY },
          ];
        };
        switch (g.op) {
          case "et":
            return combiner(A, B, casEt);
          case "ou":
            return combiner(A, B, casOu);
          case "imp":
            return combiner(A, B, casImp);
          case "fet":
            return combiner(A, B, (a, b) => [{ cond: [], v: a === null || b === null ? null : affAdd(a, b) }]);
          case "eq":
            // min(a → b, b → a) : y = |y_a − y_b| (∞ si un seul des deux est nul, 0 si les deux le sont).
            return combiner(A, B, (a, b) => {
              if (a === null && b === null) return [{ cond: [], v: zeroY }];
              if (a === null || b === null) return [{ cond: [], v: null }];
              return [
                { cond: [affSub(a, b)], v: affSub(a, b) },
                { cond: [affSub(b, a)], v: affSub(b, a) },
              ];
            });
          default:
            throw new FormuleNonFloue(`Le connecteur ${g.op} n'est pas traité par la méthode du produit.`);
        }
      }
      default:
        throw new FormuleNonFloue("Cette formule n'appartient pas à la logique floue propositionnelle.");
    }
  };
  return rec(f);
}

const aFou = (f: Formule) => sousFormules(f).some((g) => g.t === "bin" && g.op === "fou");

/** Quelques valuations simples (multiples de 1/k, k ≤ 4) pour chercher un contre-modèle quand la méthode exacte ne s'applique pas. */
function chercherParGrille(f: Formule, vars: string[], t: TNorme): VerdictFloue | null {
  const valeurs = [F0, F1, fr(1, 2), fr(1, 3), fr(2, 3), fr(1, 4), fr(3, 4)];
  if (Math.pow(valeurs.length, vars.length) > 200_000) return null;
  const idx = vars.map(() => 0);
  for (;;) {
    const v: ValuationF = {};
    vars.forEach((x, i) => {
      v[x] = valeurs[idx[i]];
    });
    if (cmp(evalF(f, v, t), F1) < 0) return contreModeleVerifie(f, t, v, "recherche sur une grille");
    let i = vars.length - 1;
    while (i >= 0 && idx[i] === valeurs.length - 1) {
      idx[i] = 0;
      i--;
    }
    if (i < 0) return null;
    idx[i]++;
  }
}

function tautologieProduit(f: Formule, vars: string[]): VerdictFloue {
  const n = vars.length;
  if (aFou(f)) {
    const g = chercherParGrille(f, vars, "produit");
    return g ?? { verdict: "inconnu", methode: "produit", raison: "Le connecteur ⊕ du produit (a + b − ab) n'est pas affine en logarithme : pas de décision exacte ici." };
  }
  if (n > 5) return { verdict: "inconnu", methode: "produit", raison: "Trop de variables (plus de 5) pour la méthode exacte." };
  const ctx: Contexte = { n, essais: 0 };
  const base: Ineq[] = [];
  for (let i = 0; i < n; i++) base.push(ineqDe(affVar(i, n), false));
  try {
    for (let masque = 0; masque < 1 << n; masque++) {
      const zeros = new Set(vars.filter((_, i) => (masque >> i) & 1));
      for (const cel of cellulesP(f, vars, zeros, ctx, base)) {
        let y: Frac[] | null;
        if (cel.v === null) y = faisable(cel.cs, n);
        else y = faisable([...cel.cs, ineqDe(cel.v, true)], n);
        if (!y) continue;
        // Les contraintes sont homogènes : on met y à l'échelle pour qu'elle soit entière, puis x = 2^(−m).
        let ppcm = U;
        for (const c of y) ppcm = (ppcm / pgcd(ppcm, c.d)) * c.d;
        const vals: ValuationF = {};
        vars.forEach((nom, i) => {
          if (zeros.has(nom)) vals[nom] = F0;
          else {
            const m = (y![i].n * ppcm) / y![i].d;
            if (m > BigInt(200)) throw new Budget("contre-modèle trop grand");
            vals[nom] = fr(U, BigInt(2) ** m);
          }
        });
        return contreModeleVerifie(f, "produit", vals, "cellules affines en logarithme et Fourier–Motzkin");
      }
    }
    return { verdict: "oui", methode: "cellules affines en logarithme et Fourier–Motzkin" };
  } catch (e) {
    if (e instanceof Budget) return { verdict: "inconnu", methode: "produit", raison: `Budget de calcul dépassé (${e.message}).` };
    throw e;
  }
}

/**
 * φ prend-elle la valeur 1 sous toute valuation de [0, 1]ⁿ pour cette t-norme ? Exact pour Gödel et Łukasiewicz,
 * et pour le produit sans ⊕ ; « inconnu » quand le budget est dépassé. Un « non » porte toujours un contre-modèle
 * vérifié par le calcul exact en fractions.
 */
export function tautologieFloue(f: Formule, t: TNorme): VerdictFloue {
  verifierConnecteurs(f);
  const vars = variablesDe(f);
  if (vars.length === 0) {
    const val = evalF(f, {}, t);
    return cmp(val, F1) === 0 ? { verdict: "oui", methode: "calcul direct" } : { verdict: "non", methode: "calcul direct", valeur: texteFrac(val), contreModele: {} };
  }
  if (t === "godel") return tautologieGodel(f, vars);
  if (t === "lukasiewicz") return tautologieLukasiewicz(f, vars);
  return tautologieProduit(f, vars);
}

/** φ vaut-elle toujours 0 ? (Pour les trois t-normes, ¬φ = 1 exactement quand φ = 0 : on décide la tautologie de ¬φ.) */
export function toujoursNulle(f: Formule, t: TNorme): VerdictFloue {
  return tautologieFloue({ t: "un", op: "non", f }, t);
}

/** Les verdicts pour les trois t-normes d'un coup (pour comparer dans un cours). */
export function compareTNormes(f: Formule): Record<TNorme, VerdictFloue> {
  return { lukasiewicz: tautologieFloue(f, "lukasiewicz"), godel: tautologieFloue(f, "godel"), produit: tautologieFloue(f, "produit") };
}

/* ---------- Ensembles flous discrets ---------- */

/** Un ensemble flou sur un univers fini : élément → degré d'appartenance (un élément absent a le degré 0). */
export type EnsembleFlou = Record<string, number>;

export function degreAppartenance(A: EnsembleFlou, x: string): number {
  return Object.hasOwn(A, x) ? A[x] : 0;
}

function construire(univers: string[], degre: (x: string) => Frac): EnsembleFlou {
  const sortie: EnsembleFlou = {};
  for (const x of univers) {
    const d = degre(x);
    if (!estZero(d)) sortie[x] = versNombre(d);
  }
  return sortie;
}
const mu = (A: EnsembleFlou, x: string) => depuisNombre(degreAppartenance(A, x));

/** Le complément (négation standard de Zadeh : 1 − μ). Les éléments de degré 0 ne figurent pas dans le résultat. */
export function complementFlou(A: EnsembleFlou, univers: string[]): EnsembleFlou {
  return construire(univers, (x) => sub(F1, mu(A, x)));
}
/** L'intersection : la t-norme (min pour Gödel, produit, max(0, a + b − 1)). */
export function intersectionFloue(A: EnsembleFlou, B: EnsembleFlou, univers: string[], t: TNorme = "godel"): EnsembleFlou {
  return construire(univers, (x) => fetF(t, mu(A, x), mu(B, x)));
}
/** La réunion : la t-conorme duale (max pour Gödel, a + b − ab, min(1, a + b)). */
export function unionFloue(A: EnsembleFlou, B: EnsembleFlou, univers: string[], t: TNorme = "godel"): EnsembleFlou {
  return construire(univers, (x) => fouF(t, mu(A, x), mu(B, x)));
}
/** A \ B = A ∩ ¬B. */
export function differenceFloue(A: EnsembleFlou, B: EnsembleFlou, univers: string[], t: TNorme = "godel"): EnsembleFlou {
  return intersectionFloue(A, complementFlou(B, univers), univers, t);
}
/** Le support : les éléments de degré > 0. */
export const supportFlou = (A: EnsembleFlou, univers: string[]): string[] => univers.filter((x) => degreAppartenance(A, x) > 0);
/** Le noyau : les éléments de degré 1. */
export const noyauFlou = (A: EnsembleFlou, univers: string[]): string[] => univers.filter((x) => degreAppartenance(A, x) === 1);
/** La hauteur : le plus grand degré (0 pour l'ensemble vide). */
export const hauteurFloue = (A: EnsembleFlou, univers: string[]): number => univers.reduce((m, x) => Math.max(m, degreAppartenance(A, x)), 0);
export const estNormalise = (A: EnsembleFlou, univers: string[]): boolean => hauteurFloue(A, univers) === 1;
/** La α-coupe : les éléments de degré ≥ α (> α si `forte`). */
export const coupeAlpha = (A: EnsembleFlou, alpha: number, univers: string[], forte = false): string[] => univers.filter((x) => (forte ? degreAppartenance(A, x) > alpha : degreAppartenance(A, x) >= alpha));
/** Le cardinal scalaire : la somme des degrés (calculée en fractions exactes). */
export const cardinalFlou = (A: EnsembleFlou, univers: string[]): number => versNombre(univers.reduce((s, x) => add(s, mu(A, x)), F0));
/** A ⊆ B au sens de Zadeh : μ_A(x) ≤ μ_B(x) pour tout x. */
export const inclusionFloue = (A: EnsembleFlou, B: EnsembleFlou, univers: string[]): boolean => univers.every((x) => cmp(mu(A, x), mu(B, x)) <= 0);
/** Le degré d'inclusion de Hájek : inf des implications μ_A(x) → μ_B(x) pour la t-norme donnée. */
export function degreInclusion(A: EnsembleFlou, B: EnsembleFlou, univers: string[], t: TNorme): number {
  return versNombre(univers.reduce((m, x) => fmin(m, impF(t, mu(A, x), mu(B, x))), F1));
}
export const egauxFlous = (A: EnsembleFlou, B: EnsembleFlou, univers: string[]): boolean => inclusionFloue(A, B, univers) && inclusionFloue(B, A, univers);
