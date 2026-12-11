/*
 * La sémantique du premier ordre (et du second ordre, sur des domaines finis) : structures, assignations,
 * satisfaction à la Tarski, recherche de modèles finis, et le juge d'équivalence qui combine la recherche de
 * contre-modèles et la méthode des arbres.
 */
import { type Formule, memeFormule, type Terme } from "../syntaxe/ast";
import { ecrireTerme } from "../syntaxe/ecrire";
import { alphaEquivalentes, signature, type Signature, variablesLibres } from "../syntaxe/outils";
import { prouveur } from "../preuves/prouveur";

/** Une structure (une interprétation) finie. Les éléments du domaine sont nommés par des chaînes (« 1 », « 2 »…). */
export type Structure = {
  domaine: string[];
  constantes: Record<string, string>;
  /** Pour chaque fonction : arguments joints par « , » → valeur. */
  fonctions: Record<string, Record<string, string>>;
  /** Pour chaque prédicat : l'ensemble des n-uplets (joints par « , ») qui le vérifient ; « » pour un prédicat sans argument vrai. */
  predicats: Record<string, Set<string>>;
};

export type Assignation = Record<string, string>;

export class HorsStructure extends Error {}

export function valeurTerme(t: Terme, M: Structure, g: Assignation): string {
  switch (t.t) {
    case "var":
      if (!Object.hasOwn(g, t.nom)) throw new HorsStructure(`La variable ${t.nom} est libre : l'assignation ne lui donne pas de valeur.`);
      return g[t.nom];
    case "cst": {
      if (Object.hasOwn(M.constantes, t.nom)) return M.constantes[t.nom];
      // Les chiffres se nomment eux-mêmes quand le domaine les contient.
      if (M.domaine.includes(t.nom)) return t.nom;
      throw new HorsStructure(`La structure ne dit pas quel élément nomme la constante ${t.nom}.`);
    }
    case "fn": {
      const args = t.args.map((a) => valeurTerme(a, M, g));
      const table = M.fonctions[t.nom];
      if (!table) {
        // + et × sur des nombres, quand la structure ne les définit pas autrement.
        if ((t.nom === "+" || t.nom === "×") && args.every((a) => /^-?[0-9]+$/.test(a))) {
          const v = String(t.nom === "+" ? Number(args[0]) + Number(args[1]) : Number(args[0]) * Number(args[1]));
          if (M.domaine.includes(v)) return v;
        }
        throw new HorsStructure(`La structure n'interprète pas la fonction ${t.nom}.`);
      }
      const v = table[args.join(",")];
      if (v === undefined) throw new HorsStructure(`La fonction ${t.nom} n'est pas définie pour (${args.join(", ")}).`);
      return v;
    }
  }
}

/** Les relations infixes usuelles, quand la structure ne les définit pas : sur des nombres. */
function relationNumerique(nom: string, a: string, b: string): boolean | undefined {
  if (!/^-?[0-9]+$/.test(a) || !/^-?[0-9]+$/.test(b)) return undefined;
  const x = Number(a);
  const y = Number(b);
  switch (nom) {
    case "<":
      return x < y;
    case ">":
      return x > y;
    case "≤":
      return x <= y;
    case "≥":
      return x >= y;
  }
  return undefined;
}

/** Les n-uplets d'un domaine. */
export function nUplets(domaine: string[], n: number): string[][] {
  let sortie: string[][] = [[]];
  for (let i = 0; i < n; i++) sortie = sortie.flatMap((u) => domaine.map((d) => [...u, d]));
  return sortie;
}

/** L'arité avec laquelle une variable de prédicat X est employée dans φ. */
function ariteDe(f: Formule, X: string): number {
  let n = -1;
  const parcourir = (g: Formule) => {
    if (g.t === "pred" && g.nom === X) n = g.args.length;
    if (g.t === "un") parcourir(g.f);
    else if (g.t === "bin") {
      parcourir(g.g);
      parcourir(g.d);
    } else if (g.t === "quant" && g.v !== X) parcourir(g.f);
  };
  parcourir(f);
  // Une variable propositionnelle quantifiée (∀X X) est d'arité 0 : elle vaut le vrai ou le faux.
  return n >= 0 ? n : 1;
}

/** M, g ⊨ φ : la satisfaction de Tarski (premier ordre ; second ordre plein sur un domaine fini). */
export function satisfait(f: Formule, M: Structure, g: Assignation = {}): boolean {
  switch (f.t) {
    case "vrai":
      return true;
    case "faux":
      return false;
    case "atome":
      return M.predicats[f.nom]?.has("") ?? false;
    case "pred": {
      const args = f.args.map((a) => valeurTerme(a, M, g));
      const ext = M.predicats[f.nom];
      if (ext) return ext.has(args.join(","));
      if (f.nom === "E!") return args.every((a) => M.domaine.includes(a));
      if (args.length === 2) {
        const r = relationNumerique(f.nom, args[0], args[1]);
        if (r !== undefined) return r;
      }
      throw new HorsStructure(`La structure n'interprète pas le prédicat ${f.nom}.`);
    }
    case "egal":
      return valeurTerme(f.g, M, g) === valeurTerme(f.d, M, g);
    case "un":
      if (f.op !== "non") throw new HorsStructure("Opérateur modal dans une structure du premier ordre.");
      return !satisfait(f.f, M, g);
    case "bin": {
      const a = () => satisfait(f.g, M, g);
      const b = () => satisfait(f.d, M, g);
      switch (f.op) {
        case "et":
          return a() && b();
        case "ou":
          return a() || b();
        case "imp":
          return !a() || b();
        case "eq":
          return a() === b();
        case "xor":
          return a() !== b();
        case "nand":
          return !(a() && b());
        case "nor":
          return !(a() || b());
        default:
          throw new HorsStructure("Connecteur non classique.");
      }
    }
    case "quant": {
      if (/^[A-Z]/.test(f.v)) {
        // Second ordre : on parcourt toutes les parties de Dⁿ.
        const n = ariteDe(f.f, f.v);
        const tuples = nUplets(M.domaine, n).map((u) => u.join(","));
        const total = 1 << tuples.length;
        if (tuples.length > 16) throw new HorsStructure("Domaine trop grand pour parcourir toutes les propriétés.");
        let vus = 0;
        for (let masque = 0; masque < total; masque++) {
          const ext = new Set(tuples.filter((_, i) => (masque >> i) & 1));
          const M2: Structure = { ...M, predicats: { ...M.predicats, [f.v]: ext } };
          const v = satisfait(f.f, M2, g);
          if (f.q === "tout" && !v) return false;
          if (f.q === "existe" && v) return true;
          if (v) vus++;
        }
        return f.q === "tout" ? true : f.q === "existe" ? false : vus === 1;
      }
      let vrais = 0;
      for (const d of M.domaine) {
        const v = satisfait(f.f, M, { ...g, [f.v]: d });
        if (f.q === "tout" && !v) return false;
        if (f.q === "existe" && v) return true;
        if (v) vrais++;
      }
      return f.q === "tout" ? true : f.q === "existe" ? false : vrais === 1;
    }
    default:
      throw new HorsStructure("Cette formule n'appartient pas à la logique du premier ordre.");
  }
}

/** Les éléments qui vérifient φ(x) dans M (l'extension d'une formule à une variable libre). */
export function extension(f: Formule, x: string, M: Structure, g: Assignation = {}): string[] {
  return M.domaine.filter((d) => satisfait(f, M, { ...g, [x]: d }));
}

/* ---------- Recherche de modèles finis ---------- */

function* produit<T>(listes: T[][]): Generator<T[]> {
  if (listes.length === 0) {
    yield [];
    return;
  }
  const [tete, ...reste] = listes;
  for (const x of tete) for (const r of produit(reste)) yield [x, ...r];
}

/** Toutes les manières d'interpréter une signature sur un domaine (avec un budget ; null si trop). */
function* interpretations(sig: Signature, n: number, aleatoire: boolean, budget: number): Generator<Structure> {
  const domaine = Array.from({ length: n }, (_, i) => String(i + 1));
  const consts = [...sig.constantes].filter((c) => !/^[0-9]+$/.test(c));
  const preds = [...sig.predicats.entries()].filter(([p]) => !["<", ">", "≤", "≥", "E!"].includes(p) || true);
  const fns = [...sig.fonctions.entries()];
  const tuplesPred = preds.map(([, ar]) => nUplets(domaine, ar).map((u) => u.join(",")));
  const tuplesFn = fns.map(([, ar]) => nUplets(domaine, ar).map((u) => u.join(",")));
  const bitsPred = tuplesPred.reduce((s, t) => s + t.length, 0);
  const choixFn = tuplesFn.reduce((s, t) => s * Math.pow(n, t.length), 1);
  const choixCst = Math.pow(n, consts.length);
  const total = Math.pow(2, bitsPred) * choixFn * choixCst;
  const construire = (bits: (i: number) => boolean, fnVal: (k: number, i: number) => number, cst: number[]): Structure => {
    const predicats: Record<string, Set<string>> = {};
    let b = 0;
    preds.forEach(([p], k) => {
      const ext = new Set<string>();
      for (const u of tuplesPred[k]) if (bits(b++)) ext.add(u);
      predicats[p] = ext;
    });
    const fonctions: Record<string, Record<string, string>> = {};
    fns.forEach(([nom], k) => {
      fonctions[nom] = {};
      tuplesFn[k].forEach((u, i) => {
        fonctions[nom][u] = domaine[fnVal(k, i)];
      });
    });
    const constantes: Record<string, string> = {};
    consts.forEach((c, i) => {
      constantes[c] = domaine[cst[i]];
    });
    return { domaine, constantes, fonctions, predicats };
  };
  if (!aleatoire && total <= budget) {
    // Exhaustif. Les constantes : on brise la symétrie (la i-ème constante prend un des i+1 premiers éléments).
    const choixC = consts.map((_, i) => Array.from({ length: Math.min(i + 1, n) }, (_, k) => k));
    const choixF = tuplesFn.flatMap((t) => t.map(() => Array.from({ length: n }, (_, k) => k)));
    for (const cst of produit(choixC)) {
      for (const fv of produit(choixF.length ? choixF : [])) {
        for (let masque = 0; masque < Math.pow(2, bitsPred); masque++) {
          let base = 0;
          const offsets = tuplesFn.map((t) => {
            const o = base;
            base += t.length;
            return o;
          });
          yield construire(
            (i) => Math.floor(masque / Math.pow(2, i)) % 2 === 1,
            (k, i) => fv[offsets[k] + i],
            cst,
          );
        }
      }
    }
    return;
  }
  // Au hasard (avec une graine fixe : le même jugement à chaque fois).
  let graine = 1234567 + n;
  const hasard = () => {
    graine = (graine * 1103515245 + 12345) % 2147483648;
    return graine / 2147483648;
  };
  for (let k = 0; k < budget; k++) {
    const bits = Array.from({ length: bitsPred }, () => hasard() < 0.5);
    const fv = tuplesFn.map((t) => t.map(() => Math.floor(hasard() * n)));
    const cst = consts.map(() => Math.floor(hasard() * n));
    yield construire(
      (i) => bits[i],
      (kk, i) => fv[kk][i],
      cst,
    );
  }
}

/** Un modèle fini de toutes ces formules closes (domaines de 1 à tailleMax), ou null s'il n'y en a pas dans ces limites. */
export function chercherModele(fs: Formule[], tailleMax = 4, budget = 60000, delaiMs = 3000): Structure | null {
  const sig = signature(...fs);
  const echeance = Date.now() + delaiMs;
  for (let n = 1; n <= tailleMax; n++) {
    let essais = 0;
    for (const M of interpretations(sig, n, false, budget)) {
      essais++;
      if (essais % 256 === 0 && Date.now() > echeance) return null;
      try {
        if (fs.every((f) => satisfait(f, M))) return M;
      } catch {
        /* structure incomplète : on passe */
      }
      if (essais > budget) break;
    }
  }
  return null;
}

/** Un contre-modèle de l'argument : les prémisses vraies, la conclusion fausse. */
export function contreModele(premisses: Formule[], conclusion: Formule, tailleMax = 4): Structure | null {
  return chercherModele([...premisses, { t: "un", op: "non", f: conclusion }], tailleMax);
}

export type JugementPO = { verdict: "oui" | "non" | "inconnu"; contreModele?: Structure };

/** La conséquence Γ ⊨ φ, par l'arbre (preuve) et la recherche d'un contre-modèle fini (réfutation). */
export function consequencePO(premisses: Formule[], conclusion: Formule): JugementPO {
  const M = contreModele(premisses, conclusion, 3);
  if (M) return { verdict: "non", contreModele: M };
  // Le prouveur ne connaît pas le second ordre : sans contre-modèle fini, on ne tranche pas.
  if ([...premisses, conclusion].some(secondOrdre)) {
    const M4 = contreModele(premisses, conclusion, 4);
    return M4 ? { verdict: "non", contreModele: M4 } : { verdict: "inconnu" };
  }
  const v = prouveur([...premisses, { t: "un", op: "non", f: conclusion }]);
  if (v === "insatisfiable") return { verdict: "oui" };
  const M4 = contreModele(premisses, conclusion, 4);
  if (M4) return { verdict: "non", contreModele: M4 };
  // Une branche achevée et ouverte décrit un modèle (parfois infini) : l'argument n'est pas valide.
  if (v === "satisfiable") return { verdict: "non" };
  return { verdict: "inconnu" };
}

/** La formule quantifie-t-elle sur des propriétés (variable en majuscule) ? */
function secondOrdre(f: Formule): boolean {
  switch (f.t) {
    case "quant":
      return /^[A-Z]/.test(f.v) || secondOrdre(f.f);
    case "un":
      return secondOrdre(f.f);
    case "bin":
      return secondOrdre(f.g) || secondOrdre(f.d);
    default:
      return false;
  }
}

/**
 * L'équivalence au second ordre (plein) : un contre-modèle fini la réfute ; sinon, si aucune structure de 1 à 4
 * éléments ne les sépare, on les tient pour équivalentes (`fini` le signale). Le second ordre plein n'a pas de
 * procédure complète : c'est la meilleure garantie possible, et elle suffit aux formules d'exercices.
 */
export function equivalentesSO(a: Formule, b: Formule): JugementPO & { fini?: boolean } {
  if (memeFormule(a, b) || alphaEquivalentes(a, b)) return { verdict: "oui" };
  const [ca, cb] = clore(a, b);
  const M = chercherModele([{ t: "un", op: "non", f: { t: "bin", op: "eq", g: ca, d: cb } }], 4, 60000, 6000);
  return M ? { verdict: "non", contreModele: M } : { verdict: "oui", fini: true };
}

/** Deux formules sont-elles logiquement équivalentes ? (Les variables libres sont traitées comme des constantes.) */
export function equivalentesPO(a: Formule, b: Formule): JugementPO {
  if (memeFormule(a, b) || alphaEquivalentes(a, b)) return { verdict: "oui" };
  if (secondOrdre(a) || secondOrdre(b)) return equivalentesSO(a, b);
  const [ca, cb] = clore(a, b);
  const bi: Formule = { t: "bin", op: "eq", g: ca, d: cb };
  return consequencePO([], bi);
}

/** Remplace les variables libres par des constantes neuves (pour comparer des formules ouvertes). */
function clore(...fs: Formule[]): Formule[] {
  const libres = new Set<string>();
  fs.forEach((f) => variablesLibres(f).forEach((v) => libres.add(v)));
  if (libres.size === 0) return fs;
  return fs.map((f) => {
    let g = f;
    for (const v of libres) {
      const nom = `${v}°`;
      g = substituerLibre(g, v, nom);
    }
    return g;
  });
}

function substituerLibre(f: Formule, v: string, c: string): Formule {
  const t = (u: Terme): Terme => (u.t === "var" && u.nom === v ? { t: "cst", nom: c } : u.t === "fn" ? { ...u, args: u.args.map(t) } : u);
  switch (f.t) {
    case "pred":
      return { ...f, args: f.args.map(t) };
    case "egal":
      return { ...f, g: t(f.g), d: t(f.d) };
    case "un":
      return { ...f, f: substituerLibre(f.f, v, c) };
    case "bin":
      return { ...f, g: substituerLibre(f.g, v, c), d: substituerLibre(f.d, v, c) };
    case "quant":
      return f.v === v ? f : { ...f, f: substituerLibre(f.f, v, c) };
    default:
      return f;
  }
}

/** Une structure décrite en texte, pour les explications : « D = {1, 2} ; F = {1} ; R = {(1,2)} ; a = 1 ». */
export function decrireStructure(M: Structure): string {
  const parts = [`domaine {${M.domaine.join(", ")}}`];
  for (const [c, v] of Object.entries(M.constantes)) parts.push(`${c} = ${v}`);
  for (const [p, ext] of Object.entries(M.predicats)) {
    const elems = [...ext];
    if (elems.length === 1 && elems[0] === "") parts.push(`${p} vrai`);
    else parts.push(`${p} = {${elems.map((e) => (e.includes(",") ? `(${e})` : e)).join(", ")}}`);
  }
  for (const [fn, table] of Object.entries(M.fonctions)) parts.push(`${fn} : ${Object.entries(table).map(([k, v]) => `${fn}(${k}) = ${v}`).join(", ")}`);
  return parts.join(" ; ");
}

export const termeEnTexte = ecrireTerme;
