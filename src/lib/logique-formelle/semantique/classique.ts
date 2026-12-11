/*
 * La sémantique de la logique propositionnelle classique : valuations, tables de vérité, statut d'une formule,
 * équivalence, conséquence, formes normales, systèmes complets de connecteurs.
 *
 * Les métavariables (φ, ψ…) sont traitées comme des variables : la table d'un schéma est celle de sa forme.
 */
import { type Formule, memeFormule, type OpBinaire, VRAI, FAUX } from "../syntaxe/ast";
import { atomes, comparerNoms, metavariables, sousFormules } from "../syntaxe/outils";

export type Valuation = Record<string, boolean>;

/** Les fonctions de vérité des connecteurs binaires. */
export const TABLES_BINAIRES: Partial<Record<OpBinaire, (a: boolean, b: boolean) => boolean>> = {
  et: (a, b) => a && b,
  ou: (a, b) => a || b,
  imp: (a, b) => !a || b,
  eq: (a, b) => a === b,
  xor: (a, b) => a !== b,
  nand: (a, b) => !(a && b),
  nor: (a, b) => !(a || b),
};

export class FormuleNonClassique extends Error {}

export function evaluer(f: Formule, v: Valuation): boolean {
  switch (f.t) {
    case "atome":
    case "meta":
      if (!Object.hasOwn(v, f.nom)) throw new Error(`La valuation ne donne pas de valeur à ${f.nom}.`);
      return v[f.nom];
    case "vrai":
      return true;
    case "faux":
      return false;
    case "un":
      if (f.op !== "non") throw new FormuleNonClassique(`L'opérateur ${f.op} n'est pas vérifonctionnel.`);
      return !evaluer(f.f, v);
    case "bin": {
      const t = TABLES_BINAIRES[f.op];
      if (!t) throw new FormuleNonClassique(`Le connecteur ${f.op} n'est pas un connecteur classique.`);
      return t(evaluer(f.g, v), evaluer(f.d, v));
    }
    default:
      throw new FormuleNonClassique("Cette formule n'appartient pas à la logique propositionnelle.");
  }
}

/** Les variables d'une ou plusieurs formules (variables propositionnelles puis métavariables). */
export function variables(...fs: Formule[]): string[] {
  const meta = new Set<string>();
  fs.forEach((f) => metavariables(f).forEach((m) => meta.add(m)));
  return [...atomes(...fs), ...[...meta].sort(comparerNoms)];
}

/**
 * Toutes les valuations de ces variables, dans l'ordre des manuels : la première ligne met tout à V, la
 * dernière tout à F, et la dernière variable change à chaque ligne.
 */
export function valuations(vars: string[]): Valuation[] {
  const n = vars.length;
  const sortie: Valuation[] = [];
  for (let ligne = 0; ligne < 1 << n; ligne++) {
    const v: Valuation = {};
    vars.forEach((x, i) => {
      v[x] = ((ligne >> (n - 1 - i)) & 1) === 0;
    });
    sortie.push(v);
  }
  return sortie;
}

export type TableDeVerite = {
  variables: string[];
  /** Les colonnes : les variables, puis les sous-formules (ou seulement les formules demandées). */
  colonnes: Formule[];
  /** Une ligne par valuation ; une valeur par colonne. */
  lignes: { valuation: Valuation; valeurs: boolean[] }[];
};

/**
 * La table de vérité d'une ou plusieurs formules. « toutes » : une colonne par sous-formule (des plus simples
 * aux plus complexes) ; « finales » : les variables puis les formules demandées.
 */
export function tableDeVerite(fs: Formule[], colonnes: "toutes" | "finales" = "toutes", vars = variables(...fs)): TableDeVerite {
  const cols: Formule[] = vars.map((x) => (fs.some((f) => metavariables(f).includes(x)) ? { t: "meta", nom: x } : { t: "atome", nom: x }));
  const ajouter = (g: Formule) => {
    if (!cols.some((c) => memeFormule(c, g))) cols.push(g);
  };
  if (colonnes === "toutes") for (const f of fs) for (const g of sousFormules(f)) if (g.t !== "atome" && g.t !== "meta") ajouter(g);
  for (const f of fs) ajouter(f);
  const lignes = valuations(vars).map((valuation) => ({ valuation, valeurs: cols.map((c) => evaluer(c, valuation)) }));
  return { variables: vars, colonnes: cols, lignes };
}

export type Statut = "tautologie" | "contradiction" | "contingente";

/** Tautologie (vraie partout), contradiction (fausse partout) ou contingente — avec des témoins. */
export function statut(f: Formule): { statut: Statut; vraie?: Valuation; fausse?: Valuation } {
  let vraie: Valuation | undefined;
  let fausse: Valuation | undefined;
  for (const v of valuations(variables(f))) {
    if (evaluer(f, v)) vraie ??= v;
    else fausse ??= v;
    if (vraie && fausse) break;
  }
  return { statut: !fausse ? "tautologie" : !vraie ? "contradiction" : "contingente", vraie, fausse };
}

/** Une valuation qui rend vraies toutes les formules, ou null (ensemble insatisfiable). */
export function modele(fs: Formule[]): Valuation | null {
  for (const v of valuations(variables(...fs))) if (fs.every((f) => evaluer(f, v))) return v;
  return null;
}

/** Γ ⊨ φ ? Sinon, une valuation qui rend vraies les prémisses et fausse la conclusion. */
export function consequence(premisses: Formule[], conclusion: Formule): { valide: boolean; contreExemple?: Valuation } {
  for (const v of valuations(variables(...premisses, conclusion))) {
    if (premisses.every((p) => evaluer(p, v)) && !evaluer(conclusion, v)) return { valide: false, contreExemple: v };
  }
  return { valide: true };
}

/** φ ≡ ψ ? Sinon, une valuation qui les sépare. */
export function equivalentes(a: Formule, b: Formule): { ok: boolean; contreExemple?: Valuation } {
  for (const v of valuations(variables(a, b))) if (evaluer(a, v) !== evaluer(b, v)) return { ok: false, contreExemple: v };
  return { ok: true };
}

/** La colonne finale d'une formule, en V et F (dans l'ordre des lignes des manuels). */
export function colonne(f: Formule, vars = variables(f)): string {
  return valuations(vars)
    .map((v) => (evaluer(f, v) ? "V" : "F"))
    .join("");
}

/* ---------- Formes normales ---------- */

const estLitteral = (f: Formule) => f.t === "atome" || f.t === "meta" || (f.t === "un" && f.op === "non" && (f.f.t === "atome" || f.f.t === "meta"));

/** Forme normale négative : seulement ∧, ∨ et des négations posées sur des variables (⊤ et ⊥ admis). */
export function estFNN(f: Formule): boolean {
  if (estLitteral(f) || f.t === "vrai" || f.t === "faux") return true;
  return f.t === "bin" && (f.op === "et" || f.op === "ou") && estFNN(f.g) && estFNN(f.d);
}

const termesDe = (f: Formule, op: "et" | "ou"): Formule[] => (f.t === "bin" && f.op === op ? [...termesDe(f.g, op), ...termesDe(f.d, op)] : [f]);

/** Une clause : un littéral ou une disjonction de littéraux. */
export const estClause = (f: Formule) => termesDe(f, "ou").every(estLitteral);
/** Un monôme (conjonction de littéraux). */
export const estMonome = (f: Formule) => termesDe(f, "et").every(estLitteral);
/** Forme normale conjonctive : une conjonction de clauses. */
export const estFNC = (f: Formule) => termesDe(f, "et").every(estClause);
/** Forme normale disjonctive : une disjonction de monômes. */
export const estFND = (f: Formule) => termesDe(f, "ou").every(estMonome);

/** Supprime →, ↔, ⊕, ↑, ↓ en les traduisant avec ¬, ∧, ∨. */
export function sansImplications(f: Formule): Formule {
  switch (f.t) {
    case "un":
      return { ...f, f: sansImplications(f.f) };
    case "bin": {
      const g = sansImplications(f.g);
      const d = sansImplications(f.d);
      const n = (x: Formule): Formule => ({ t: "un", op: "non", f: x });
      switch (f.op) {
        case "imp":
          return { t: "bin", op: "ou", g: n(g), d };
        case "eq":
          return { t: "bin", op: "et", g: { t: "bin", op: "ou", g: n(g), d }, d: { t: "bin", op: "ou", g: n(d), d: g } };
        case "xor":
          return { t: "bin", op: "et", g: { t: "bin", op: "ou", g, d }, d: { t: "bin", op: "ou", g: n(g), d: n(d) } };
        case "nand":
          return n({ t: "bin", op: "et", g, d });
        case "nor":
          return n({ t: "bin", op: "ou", g, d });
        default:
          return { ...f, g, d };
      }
    }
    default:
      return f;
  }
}

/** La forme normale négative (lois de De Morgan, double négation). */
export function versFNN(f: Formule): Formule {
  const pousser = (g: Formule, nie: boolean): Formule => {
    switch (g.t) {
      case "vrai":
        return nie ? FAUX : VRAI;
      case "faux":
        return nie ? VRAI : FAUX;
      case "atome":
      case "meta":
        return nie ? { t: "un", op: "non", f: g } : g;
      case "un":
        return pousser(g.f, !nie);
      case "bin": {
        const op = g.op === "et" ? (nie ? "ou" : "et") : nie ? "et" : "ou";
        return { t: "bin", op, g: pousser(g.g, nie), d: pousser(g.d, nie) };
      }
      default:
        return g;
    }
  };
  return pousser(sansImplications(f), false);
}

const joindre = (fs: Formule[], op: "et" | "ou"): Formule =>
  fs.length === 0 ? (op === "et" ? VRAI : FAUX) : fs.reduce((g, d) => ({ t: "bin", op, g, d }));

/** Un littéral comme clé : « p » ou « ¬p ». */
const cleLitteral = (f: Formule) => (f.t === "un" ? `¬${(f.f as { nom: string }).nom}` : (f as { nom: string }).nom);

/** Les clauses d'une formule (après mise en FNC) : ensembles de littéraux, sans tautologies ni doublons. */
export function clauses(f: Formule): string[][] {
  const fnc = versFNC(f);
  const sortie: string[][] = [];
  for (const c of termesDe(fnc, "et")) {
    if (c.t === "vrai") continue;
    const lits = c.t === "faux" ? [] : [...new Set(termesDe(c, "ou").filter((l) => l.t !== "faux").map(cleLitteral))];
    if (lits.some((l) => lits.includes(l.startsWith("¬") ? l.slice(1) : `¬${l}`))) continue;
    if (termesDe(c, "ou").some((l) => l.t === "vrai")) continue;
    lits.sort();
    if (!sortie.some((s) => s.join("|") === lits.join("|"))) sortie.push(lits);
  }
  return sortie;
}

/** Une forme normale conjonctive équivalente (par distribution de ∨ sur ∧). */
export function versFNC(f: Formule): Formule {
  const dist = (g: Formule): Formule[][] => {
    // Une liste de clauses, chaque clause une liste de littéraux.
    if (g.t === "bin" && g.op === "et") return [...dist(g.g), ...dist(g.d)];
    if (g.t === "bin" && g.op === "ou") {
      const a = dist(g.g);
      const b = dist(g.d);
      const sortie: Formule[][] = [];
      for (const x of a) for (const y of b) sortie.push([...x, ...y]);
      return sortie;
    }
    if (g.t === "vrai") return [];
    if (g.t === "faux") return [[]];
    return [[g]];
  };
  const cl = dist(versFNN(f));
  if (cl.length === 0) return VRAI;
  return joindre(
    cl.map((c) => (c.length === 0 ? FAUX : joindre(c, "ou"))),
    "et",
  );
}

/** Une forme normale disjonctive équivalente (par distribution de ∧ sur ∨). */
export function versFND(f: Formule): Formule {
  const dist = (g: Formule): Formule[][] => {
    if (g.t === "bin" && g.op === "ou") return [...dist(g.g), ...dist(g.d)];
    if (g.t === "bin" && g.op === "et") {
      const a = dist(g.g);
      const b = dist(g.d);
      const sortie: Formule[][] = [];
      for (const x of a) for (const y of b) sortie.push([...x, ...y]);
      return sortie;
    }
    if (g.t === "faux") return [];
    if (g.t === "vrai") return [[]];
    return [[g]];
  };
  const mo = dist(versFNN(f));
  if (mo.length === 0) return FAUX;
  return joindre(
    mo.map((m) => (m.length === 0 ? VRAI : joindre(m, "et"))),
    "ou",
  );
}

/** La FND canonique (une conjonction complète par ligne où la formule est vraie). */
export function fndCanonique(f: Formule, vars = variables(f)): Formule {
  const lignes = valuations(vars).filter((v) => evaluer(f, v));
  if (lignes.length === 0) return FAUX;
  return joindre(
    lignes.map((v) => joindre(vars.map((x) => (v[x] ? ({ t: "atome", nom: x } as Formule) : ({ t: "un", op: "non", f: { t: "atome", nom: x } } as Formule))), "et")),
    "ou",
  );
}

/** La FNC canonique (une disjonction complète par ligne où la formule est fausse). */
export function fncCanonique(f: Formule, vars = variables(f)): Formule {
  const lignes = valuations(vars).filter((v) => !evaluer(f, v));
  if (lignes.length === 0) return VRAI;
  return joindre(
    lignes.map((v) => joindre(vars.map((x) => (v[x] ? ({ t: "un", op: "non", f: { t: "atome", nom: x } } as Formule) : ({ t: "atome", nom: x } as Formule))), "ou")),
    "et",
  );
}

/** Une clause de Horn : au plus un littéral positif. */
export const estClauseDeHorn = (f: Formule) => estClause(f) && termesDe(f, "ou").filter((l) => l.t !== "un").length <= 1;
export const estFormuleDeHorn = (f: Formule) => estFNC(f) && termesDe(f, "et").every(estClauseDeHorn);

/* ---------- Systèmes complets de connecteurs (critère de Post) ---------- */

/** Une fonction de vérité à n arguments : sa table, une valeur par ligne (ligne k = arguments en binaire, 0 = faux). */
export type FonctionVerite = { n: number; table: boolean[]; nom: string };

export const FONCTIONS: Record<string, FonctionVerite> = {
  "¬": { n: 1, table: [true, false], nom: "¬" },
  "∧": { n: 2, table: [false, false, false, true], nom: "∧" },
  "∨": { n: 2, table: [false, true, true, true], nom: "∨" },
  "→": { n: 2, table: [true, true, false, true], nom: "→" },
  "↔": { n: 2, table: [true, false, false, true], nom: "↔" },
  "⊕": { n: 2, table: [false, true, true, false], nom: "⊕" },
  "↑": { n: 2, table: [true, true, true, false], nom: "↑" },
  "↓": { n: 2, table: [true, false, false, false], nom: "↓" },
  "⊤": { n: 0, table: [true], nom: "⊤" },
  "⊥": { n: 0, table: [false], nom: "⊥" },
};

/** Les cinq classes de Post : une fonction qui garde 0, qui garde 1, autoduale, monotone, affine. */
export function classesDePost(g: FonctionVerite): { garde0: boolean; garde1: boolean; autoduale: boolean; monotone: boolean; affine: boolean } {
  const n = g.n;
  const lignes = 1 << n;
  const val = (k: number) => g.table[k];
  const garde0 = !val(0);
  const garde1 = val(lignes - 1);
  let autoduale = true;
  for (let k = 0; k < lignes; k++) if (val(k) === val(lignes - 1 - k)) autoduale = false;
  let monotone = true;
  for (let a = 0; a < lignes; a++) for (let b = 0; b < lignes; b++) if ((a & b) === a && val(a) && !val(b)) monotone = false;
  // Affine : f = c ⊕ (somme de certaines variables). On cherche c et les coefficients.
  let affine = false;
  const c = val(0);
  const coef: boolean[] = [];
  for (let i = 0; i < n; i++) coef.push(val(1 << (n - 1 - i)) !== c);
  affine = true;
  for (let k = 0; k < lignes; k++) {
    let x = c;
    for (let i = 0; i < n; i++) if (coef[i] && (k >> (n - 1 - i)) & 1) x = !x;
    if (x !== val(k)) affine = false;
  }
  return { garde0, garde1, autoduale, monotone, affine };
}

/** Un ensemble de connecteurs est-il fonctionnellement complet ? Sinon, la classe de Post qui l'enferme. */
export function completFonctionnellement(noms: string[]): { complet: boolean; classe?: "garde0" | "garde1" | "autoduale" | "monotone" | "affine" } {
  const fs = noms.map((n) => FONCTIONS[n]).filter(Boolean);
  for (const classe of ["garde0", "garde1", "autoduale", "monotone", "affine"] as const) {
    if (fs.every((g) => classesDePost(g)[classe])) return { complet: false, classe };
  }
  return { complet: true };
}

/** La valuation écrite simplement : « p = V, q = F ». */
export function dire(v: Valuation, vars = Object.keys(v).sort(comparerNoms)): string {
  return vars.map((x) => `${x} = ${v[x] ? "V" : "F"}`).join(", ");
}
