/*
 * Les logiques à matrices finies : Łukasiewicz (Ł3, Łn), Kleene fort (K3), Bochvar faible (B3), Priest (LP),
 * Belnap–Dunn (FDE, quatre valeurs), Gödel (G3) et la logique classique pour comparer.
 *
 * Une matrice = un ensemble fini de valeurs (de la plus haute à la plus basse), des valeurs désignées, et une
 * fonction pour chaque connecteur. Une formule est une tautologie de la matrice quand sa valeur est désignée sous
 * toute valuation ; Γ ⊨ φ quand toute valuation qui désigne toutes les prémisses désigne la conclusion.
 *
 * Références : G. Priest, « An Introduction to Non-Classical Logic » (2e éd., 2008), chap. 7 (Ł3, K3, LP, FDE),
 * chap. 8 (Ł, G3) ; N. Belnap, « A Useful Four-Valued Logic » (1977) ; D. A. Bochvar (1938).
 *
 * L'ordre des lignes d'une table : la première ligne met toutes les variables à la valeur la plus haute, la dernière
 * à la plus basse, et la dernière variable change à chaque ligne (comme dans classique.ts).
 */
import { type Formule, memeFormule } from "../syntaxe/ast";
import { metavariables, sousFormules } from "../syntaxe/outils";
import { variables } from "./classique";

export type Matrice = {
  id: string;
  nom: string;
  /** Les valeurs, de la plus haute à la plus basse, par un libellé court (« 1 », « ½ », « 0 » ou « V », « B », « N », « F »). */
  valeurs: string[];
  designees: string[];
  non: (a: string) => string;
  et: (a: string, b: string) => string;
  ou: (a: string, b: string) => string;
  imp: (a: string, b: string) => string;
  /** Le biconditionnel ; à défaut, (a → b) ∧ (b → a). */
  eq?: (a: string, b: string) => string;
};

/** Une valuation : à chaque variable, une valeur de la matrice. */
export type ValuationMatrice = Record<string, string>;

export class FormuleHorsMatrice extends Error {}

const LIMITE_LIGNES = 2_000_000;

/* ---------- Fabrication ---------- */

function pgcd(a: number, b: number): number {
  return b === 0 ? a : pgcd(b, a % b);
}

/** Le libellé d'une valeur k/N : « 0 », « 1 », « ½ », sinon la fraction réduite « 1/3 ». */
function libelle(k: number, N: number): string {
  if (k === 0) return "0";
  if (k === N) return "1";
  const g = pgcd(k, N);
  const a = k / g;
  const b = N / g;
  return a === 1 && b === 2 ? "½" : `${a}/${b}`;
}

type OpsNumeriques = {
  non: (a: number) => number;
  et: (a: number, b: number) => number;
  ou: (a: number, b: number) => number;
  imp: (a: number, b: number) => number;
};

/** Une matrice linéaire : les valeurs sont les numérateurs 0..N (N le plus haut) ; l'indice 0 de `valeurs` est N. */
function numerique(id: string, nom: string, valeurs: string[], designeesMin: number, ops: OpsNumeriques): Matrice {
  const N = valeurs.length - 1;
  const num = (s: string) => {
    const i = valeurs.indexOf(s);
    if (i < 0) throw new Error(`La valeur « ${s} » n'appartient pas à la matrice ${nom}.`);
    return N - i;
  };
  const val = (k: number) => valeurs[N - k];
  const imp = (a: string, b: string) => val(ops.imp(num(a), num(b)));
  return {
    id,
    nom,
    valeurs,
    designees: valeurs.filter((_, i) => N - i >= designeesMin),
    non: (a) => val(ops.non(num(a))),
    et: (a, b) => val(ops.et(num(a), num(b))),
    ou: (a, b) => val(ops.ou(num(a), num(b))),
    imp,
    eq: (a, b) => val(Math.min(ops.imp(num(a), num(b)), ops.imp(num(b), num(a)))),
  };
}

/** Łukasiewicz à n valeurs (n ≥ 2) : valeurs k/(n−1), seule la valeur 1 est désignée ; a → b = min(1, 1 − a + b). */
export function lukasiewicz(n: number): Matrice {
  if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error("Łn : n doit être un entier entre 2 et 12.");
  const N = n - 1;
  const valeurs = Array.from({ length: n }, (_, i) => libelle(N - i, N));
  return numerique(n === 2 ? "L2" : `L${n}`, n === 3 ? "Łukasiewicz Ł3" : `Łukasiewicz Ł${n}`, valeurs, N, {
    non: (a) => N - a,
    et: Math.min,
    ou: Math.max,
    imp: (a, b) => Math.min(N, N - a + b),
  });
}

/** Kleene fort : 1, ½ (indéterminé), 0 ; seule la valeur 1 est désignée ; a → b = ¬a ∨ b. */
const K3 = numerique("K3", "Kleene fort K3", ["1", "½", "0"], 2, {
  non: (a) => 2 - a,
  et: Math.min,
  ou: Math.max,
  imp: (a, b) => Math.max(2 - a, b),
});

/** Priest : V, B (« les deux »), F ; V et B sont désignées ; mêmes tables que K3 (B joue le rôle de ½). */
const LP = numerique("LP", "Logique du paradoxe LP (Priest)", ["V", "B", "F"], 1, {
  non: (a) => 2 - a,
  et: Math.min,
  ou: Math.max,
  imp: (a, b) => Math.max(2 - a, b),
});

/** Gödel à trois valeurs : ¬a = 1 si a = 0, sinon 0 ; a → b = 1 si a ≤ b, sinon b. */
const G3 = numerique("G3", "Gödel G3", ["1", "½", "0"], 2, {
  non: (a) => (a === 0 ? 2 : 0),
  et: Math.min,
  ou: Math.max,
  imp: (a, b) => (a <= b ? 2 : b),
});

/** Gödel à n valeurs (n ≥ 2) : valeurs k/(n−1), seule 1 désignée ; ¬a = 1 si a = 0, sinon 0 ; a → b = 1 si a ≤ b, sinon b. */
export function godel(n: number): Matrice {
  if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error("Gn : n doit être un entier entre 2 et 12.");
  const N = n - 1;
  const valeurs = Array.from({ length: n }, (_, i) => libelle(N - i, N));
  return numerique(`G${n}`, `Gödel G${n}`, valeurs, N, {
    non: (a) => (a === 0 ? N : 0),
    et: Math.min,
    ou: Math.max,
    imp: (a, b) => (a <= b ? N : b),
  });
}

/**
 * Post à n valeurs (1921) : valeurs k/(n−1), seule 1 désignée ; la négation est **cyclique** (elle monte d'un cran, et
 * la valeur la plus haute redescend à 0) ; ∧ et ∨ sont min et max ; a → b se définit par ¬a ∨ b, comme chez Post.
 */
export function post(n: number): Matrice {
  if (!Number.isInteger(n) || n < 2 || n > 12) throw new Error("Pn : n doit être un entier entre 2 et 12.");
  const N = n - 1;
  const valeurs = Array.from({ length: n }, (_, i) => libelle(N - i, N));
  const non = (a: number) => (a === N ? 0 : a + 1);
  return numerique(`P${n}`, `Post P${n}`, valeurs, N, { non, et: Math.min, ou: Math.max, imp: (a, b) => Math.max(non(a), b) });
}

/**
 * RM3 (Sobociński 1952 ; la logique « R-mingle » à trois valeurs) : 1, ½, 0 ; 1 et ½ désignées ; ¬ échange 1 et 0 ;
 * a → b vaut ¬a ∨ b si a ≤ b, et ¬a ∧ b sinon. Elle invalide les paradoxes de l'implication matérielle (p → (q → p)).
 */
const RM3 = numerique("RM3", "RM3 (Sobociński)", ["1", "½", "0"], 1, {
  non: (a) => 2 - a,
  et: Math.min,
  ou: Math.max,
  imp: (a, b) => (a <= b ? Math.max(2 - a, b) : Math.min(2 - a, b)),
});

const CLASSIQUE = numerique("classique", "Logique classique", ["1", "0"], 1, {
  non: (a) => 1 - a,
  et: Math.min,
  ou: Math.max,
  imp: (a, b) => Math.max(1 - a, b),
});

/**
 * Bochvar faible (interne) : V, A (« absurde », dépourvu de sens), F. Toute opération qui reçoit A rend A
 * (la valeur contamine) ; sinon la table classique. Seule V est désignée : B3 n'a aucune tautologie.
 */
const B3: Matrice = (() => {
  const classique = (op: (a: boolean, b: boolean) => boolean) => (a: string, b: string) => (a === "A" || b === "A" ? "A" : op(a === "V", b === "V") ? "V" : "F");
  return {
    id: "B3",
    nom: "Bochvar faible B3",
    valeurs: ["V", "A", "F"],
    designees: ["V"],
    non: (a) => (a === "A" ? "A" : a === "V" ? "F" : "V"),
    et: classique((a, b) => a && b),
    ou: classique((a, b) => a || b),
    imp: classique((a, b) => !a || b),
    eq: classique((a, b) => a === b),
  };
})();

/** Une valeur de FDE comme couple (dit vrai, dit faux) : V = (oui, non), F = (non, oui), B = (oui, oui), N = (non, non). */
export const VALEURS_FDE: Record<string, { vrai: boolean; faux: boolean }> = {
  V: { vrai: true, faux: false },
  B: { vrai: true, faux: true },
  N: { vrai: false, faux: false },
  F: { vrai: false, faux: true },
};
const depuisCouple = (vrai: boolean, faux: boolean) => (vrai ? (faux ? "B" : "V") : faux ? "F" : "N");

/**
 * Belnap–Dunn : V (seulement vrai), B (vrai et faux), N (ni vrai ni faux), F (seulement faux). V et B sont désignées.
 * « a ∧ b » est vrai ssi les deux le sont, faux ssi l'un l'est ; « ¬ » échange « dit vrai » et « dit faux ».
 * a → b = ¬a ∨ b (FDE n'a pas d'implication propre : voir pertinence.ts pour les implications du premier degré).
 */
const FDE: Matrice = (() => {
  const c = (s: string) => VALEURS_FDE[s];
  const non = (a: string) => depuisCouple(c(a).faux, c(a).vrai);
  const et = (a: string, b: string) => depuisCouple(c(a).vrai && c(b).vrai, c(a).faux || c(b).faux);
  const ou = (a: string, b: string) => depuisCouple(c(a).vrai || c(b).vrai, c(a).faux && c(b).faux);
  return {
    id: "FDE",
    nom: "Belnap–Dunn FDE (quatre valeurs)",
    valeurs: ["V", "B", "N", "F"],
    designees: ["V", "B"],
    non,
    et,
    ou,
    imp: (a, b) => ou(non(a), b),
  };
})();

/** a ≤ b dans l'ordre de vérité (F < B, N < V ; B et N incomparables) ou dans l'ordre d'information (N < V, F < B ; V et F incomparables). */
export function ordreFDE(a: string, b: string, ordre: "verite" | "information"): boolean {
  const x = VALEURS_FDE[a];
  const y = VALEURS_FDE[b];
  if (!x || !y) throw new Error("Valeur inconnue de FDE (V, B, N, F attendues).");
  if (ordre === "verite") return (!x.vrai || y.vrai) && (!y.faux || x.faux);
  return (!x.vrai || y.vrai) && (!x.faux || y.faux);
}

export const MATRICES: Record<string, Matrice> = {
  classique: CLASSIQUE,
  L3: lukasiewicz(3),
  L4: lukasiewicz(4),
  L5: lukasiewicz(5),
  K3,
  B3,
  LP,
  FDE,
  G3,
  G4: godel(4),
  P3: post(3),
  P4: post(4),
  RM3,
};

/* ---------- Évaluation ---------- */

/** La valeur d'une formule sous une valuation. Les connecteurs absents de la matrice (modaux, ⊗…) lèvent FormuleHorsMatrice. */
export function valeurMatrice(f: Formule, v: ValuationMatrice, M: Matrice): string {
  const eq = (a: string, b: string) => (M.eq ? M.eq(a, b) : M.et(M.imp(a, b), M.imp(b, a)));
  switch (f.t) {
    case "atome":
    case "meta": {
      if (!Object.hasOwn(v, f.nom)) throw new Error(`La valuation ne donne pas de valeur à ${f.nom}.`);
      if (!M.valeurs.includes(v[f.nom])) throw new Error(`La valeur « ${v[f.nom]} » de ${f.nom} n'appartient pas à ${M.nom}.`);
      return v[f.nom];
    }
    case "vrai":
      return M.valeurs[0];
    case "faux":
      return M.valeurs[M.valeurs.length - 1];
    case "un":
      if (f.op !== "non") throw new FormuleHorsMatrice(`L'opérateur ${f.op} n'est pas un connecteur de ${M.nom}.`);
      return M.non(valeurMatrice(f.f, v, M));
    case "bin": {
      const a = valeurMatrice(f.g, v, M);
      const b = valeurMatrice(f.d, v, M);
      switch (f.op) {
        case "et":
          return M.et(a, b);
        case "ou":
          return M.ou(a, b);
        case "imp":
          return M.imp(a, b);
        case "eq":
          return eq(a, b);
        case "xor":
          return M.non(eq(a, b));
        case "nand":
          return M.non(M.et(a, b));
        case "nor":
          return M.non(M.ou(a, b));
        default:
          throw new FormuleHorsMatrice(`Le connecteur ${f.op} n'est pas un connecteur de ${M.nom}.`);
      }
    }
    default:
      throw new FormuleHorsMatrice("Cette formule n'appartient pas à la logique propositionnelle.");
  }
}

/** Toutes les valuations de ces variables (la première ligne : tout à la valeur la plus haute). */
export function valuationsMatrice(vars: string[], M: Matrice): ValuationMatrice[] {
  const k = M.valeurs.length;
  if (Math.pow(k, vars.length) > LIMITE_LIGNES) throw new Error(`Trop de lignes (${k}^${vars.length}) pour la matrice ${M.nom}.`);
  const sortie: ValuationMatrice[] = [];
  const indices = vars.map(() => 0);
  for (;;) {
    const v: ValuationMatrice = {};
    vars.forEach((x, i) => {
      v[x] = M.valeurs[indices[i]];
    });
    sortie.push(v);
    let i = vars.length - 1;
    while (i >= 0 && indices[i] === k - 1) {
      indices[i] = 0;
      i--;
    }
    if (i < 0) break;
    indices[i]++;
  }
  return sortie;
}

export type TableMatrice = {
  matrice: string;
  variables: string[];
  colonnes: Formule[];
  lignes: { valuation: ValuationMatrice; valeurs: string[] }[];
};

/** La table d'une ou plusieurs formules : « toutes » = une colonne par sous-formule ; « finales » = les variables puis les formules. */
export function tableMatrice(fs: Formule[], M: Matrice, colonnes: "toutes" | "finales" = "toutes", vars = variables(...fs)): TableMatrice {
  const cols: Formule[] = vars.map((x) => (fs.some((f) => metavariables(f).includes(x)) ? { t: "meta", nom: x } : { t: "atome", nom: x }));
  const ajouter = (g: Formule) => {
    if (!cols.some((c) => memeFormule(c, g))) cols.push(g);
  };
  if (colonnes === "toutes") for (const f of fs) for (const g of sousFormules(f)) if (g.t !== "atome" && g.t !== "meta") ajouter(g);
  for (const f of fs) ajouter(f);
  const lignes = valuationsMatrice(vars, M).map((valuation) => ({ valuation, valeurs: cols.map((c) => valeurMatrice(c, valuation, M)) }));
  return { matrice: M.id, variables: vars, colonnes: cols, lignes };
}

/** φ est-elle vraie (désignée) sous toute valuation ? Sinon, la première valuation qui la rend non désignée. */
export function tautologieMatrice(f: Formule, M: Matrice): { valide: boolean; contreExemple?: ValuationMatrice; valeur?: string } {
  for (const v of valuationsMatrice(variables(f), M)) {
    const val = valeurMatrice(f, v, M);
    if (!M.designees.includes(val)) return { valide: false, contreExemple: v, valeur: val };
  }
  return { valide: true };
}

/** φ est-elle désignée sous au moins une valuation ? (Satisfiabilité dans la matrice.) */
export function satisfiableMatrice(f: Formule, M: Matrice): { satisfiable: boolean; valuation?: ValuationMatrice } {
  for (const v of valuationsMatrice(variables(f), M)) if (M.designees.includes(valeurMatrice(f, v, M))) return { satisfiable: true, valuation: v };
  return { satisfiable: false };
}

/** Γ ⊨ φ : la préservation des valeurs désignées. Sinon, une valuation qui désigne toutes les prémisses et pas la conclusion. */
export function consequenceMatrice(
  premisses: Formule[],
  conclusion: Formule,
  M: Matrice,
): { valide: boolean; contreExemple?: ValuationMatrice; valeurs?: { premisses: string[]; conclusion: string } } {
  for (const v of valuationsMatrice(variables(...premisses, conclusion), M)) {
    const vp = premisses.map((p) => valeurMatrice(p, v, M));
    if (!vp.every((x) => M.designees.includes(x))) continue;
    const vc = valeurMatrice(conclusion, v, M);
    if (!M.designees.includes(vc)) return { valide: false, contreExemple: v, valeurs: { premisses: vp, conclusion: vc } };
  }
  return { valide: true };
}

/** φ et ψ ont-elles la même valeur sous toute valuation ? (Équivalence forte.) */
export function equivalentesMatrice(a: Formule, b: Formule, M: Matrice): { ok: boolean; contreExemple?: ValuationMatrice } {
  for (const v of valuationsMatrice(variables(a, b), M)) if (valeurMatrice(a, v, M) !== valeurMatrice(b, v, M)) return { ok: false, contreExemple: v };
  return { ok: true };
}

/** φ ⊨ ψ et ψ ⊨ φ (interdéductibilité : plus faible que l'équivalence forte quand il y a plusieurs valeurs désignées ou non désignées). */
export function interdeductiblesMatrice(a: Formule, b: Formule, M: Matrice): boolean {
  return consequenceMatrice([a], b, M).valide && consequenceMatrice([b], a, M).valide;
}

/** La table d'un connecteur binaire de la matrice (lignes dans l'ordre des valeurs, de la plus haute à la plus basse). */
export function tableConnecteur(M: Matrice, op: "et" | "ou" | "imp" | "eq"): string[][] {
  const f = op === "eq" ? (a: string, b: string) => (M.eq ? M.eq(a, b) : M.et(M.imp(a, b), M.imp(b, a))) : M[op];
  return M.valeurs.map((a) => M.valeurs.map((b) => f(a, b)));
}
