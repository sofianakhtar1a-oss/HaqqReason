/*
 * Outils sur les formules : variables, sous-formules, connecteur principal, variables libres et liées,
 * substitution (sans capture), renommage, signature, mesures.
 */
import { type Chemin, enfants, type Formule, memeFormule, memeTerme, type Programme, type Terme } from "./ast";

/* ---------- Variables propositionnelles ---------- */

/** L'ordre naturel des variables : p, q, r, s, t…, puis les indices (p₁ < p₂ < p₁₀). */
export function comparerNoms(a: string, b: string): number {
  const clef = (s: string) => {
    const lettre = s[0];
    const indice = Number(s.slice(1).replace(/[₀-₉]/g, (c) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(c))).replace(/[^0-9]/g, "") || -1);
    const primes = (s.match(/'/g) ?? []).length;
    // p, q, r, s… viennent avant a, b, c… (habitude des manuels de logique propositionnelle).
    const rang = lettre >= "p" && lettre <= "z" ? lettre.charCodeAt(0) - 200 : lettre.charCodeAt(0);
    return [rang, indice, primes] as const;
  };
  const x = clef(a);
  const y = clef(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return a.localeCompare(b);
}

/** Les variables propositionnelles d'une ou plusieurs formules, dans l'ordre naturel. */
export function atomes(...fs: Formule[]): string[] {
  const vus = new Set<string>();
  const parcourir = (f: Formule) => {
    if (f.t === "atome") vus.add(f.nom);
    enfantsTous(f).forEach(parcourir);
  };
  fs.forEach(parcourir);
  return [...vus].sort(comparerNoms);
}

/** Les métavariables (φ, ψ…) d'une formule. */
export function metavariables(f: Formule): string[] {
  const vus = new Set<string>();
  const parcourir = (g: Formule) => {
    if (g.t === "meta") vus.add(g.nom);
    enfantsTous(g).forEach(parcourir);
  };
  parcourir(f);
  return [...vus];
}

/** Les enfants, y compris les tests des programmes de la logique dynamique. */
export function enfantsTous(f: Formule): Formule[] {
  if (f.t === "prog") return [...testsDe(f.p), f.f];
  return enfants(f);
}
function testsDe(p: Programme): Formule[] {
  switch (p.t) {
    case "pa":
      return [];
    case "test":
      return [p.f];
    case "etoile":
      return testsDe(p.p);
    default:
      return [...testsDe(p.g), ...testsDe(p.d)];
  }
}

/* ---------- Sous-formules ---------- */

export type SousFormule = { f: Formule; chemin: Chemin };

/** Toutes les occurrences de sous-formules, des feuilles vers la racine (l'ordre des colonnes d'une table). */
export function occurrences(f: Formule): SousFormule[] {
  const sortie: SousFormule[] = [];
  const parcourir = (g: Formule, chemin: Chemin) => {
    enfants(g).forEach((e, i) => parcourir(e, [...chemin, i]));
    sortie.push({ f: g, chemin });
  };
  parcourir(f, []);
  return sortie;
}

/** Les sous-formules distinctes (une seule fois chacune), des plus simples aux plus complexes. */
export function sousFormules(f: Formule): Formule[] {
  const sortie: Formule[] = [];
  for (const { f: g } of occurrences(f)) if (!sortie.some((h) => memeFormule(h, g))) sortie.push(g);
  return sortie;
}

/** Les sous-formules propres (toutes sauf la formule elle-même). */
export const sousFormulesPropres = (f: Formule) => sousFormules(f).filter((g) => !memeFormule(g, f));

/** Le nombre de connecteurs et d'opérateurs (le « degré » logique). */
export function degre(f: Formule): number {
  switch (f.t) {
    case "un":
      return 1 + degre(f.f);
    case "bin":
      return 1 + degre(f.g) + degre(f.d);
    case "quant":
      return 1 + degre(f.f);
    case "prog":
    case "annonce":
      return 1 + enfantsTous(f).reduce((s, e) => s + degre(e), 0);
    default:
      return 0;
  }
}

/** La hauteur de l'arbre (un atome a la hauteur 0). */
export function hauteur(f: Formule): number {
  const e = enfants(f);
  return e.length === 0 ? 0 : 1 + Math.max(...e.map(hauteur));
}

/** La profondeur modale : le plus grand nombre d'opérateurs modaux imbriqués. */
export function profondeurModale(f: Formule): number {
  const modal = (g: Formule) => g.t === "un" && g.op !== "non";
  const e = enfants(f);
  const sous = e.length === 0 ? 0 : Math.max(...e.map(profondeurModale));
  return sous + (modal(f) || f.t === "prog" || f.t === "annonce" ? 1 : 0);
}

/** Le nom du connecteur principal, ou null pour une formule atomique. */
export function connecteurPrincipal(f: Formule): string | null {
  switch (f.t) {
    case "un":
      return f.op;
    case "bin":
      return f.op;
    case "quant":
      return f.q;
    case "prog":
      return f.boite ? "boite" : "diamant";
    case "annonce":
      return "annonce";
    default:
      return null;
  }
}

/* ---------- Premier ordre : variables libres, substitution ---------- */

export function variablesTerme(t: Terme, sortie = new Set<string>()): Set<string> {
  if (t.t === "var") sortie.add(t.nom);
  else if (t.t === "fn") t.args.forEach((a) => variablesTerme(a, sortie));
  return sortie;
}

export function constantesTerme(t: Terme, sortie = new Set<string>()): Set<string> {
  if (t.t === "cst") sortie.add(t.nom);
  else if (t.t === "fn") t.args.forEach((a) => constantesTerme(a, sortie));
  return sortie;
}

/** Les variables d'individus libres d'une formule. */
export function variablesLibres(f: Formule): Set<string> {
  const sortie = new Set<string>();
  const parcourir = (g: Formule, liees: Set<string>) => {
    switch (g.t) {
      case "pred":
        g.args.forEach((a) => variablesTerme(a).forEach((v) => !liees.has(v) && sortie.add(v)));
        return;
      case "meta":
        (g.args ?? []).forEach((a) => variablesTerme(a).forEach((v) => !liees.has(v) && sortie.add(v)));
        return;
      case "egal":
        [g.g, g.d].forEach((a) => variablesTerme(a).forEach((v) => !liees.has(v) && sortie.add(v)));
        return;
      case "quant":
        parcourir(g.f, new Set([...liees, g.v]));
        return;
      default:
        enfantsTous(g).forEach((e) => parcourir(e, liees));
    }
  };
  parcourir(f, new Set());
  return sortie;
}

/** Les variables de prédicats libres (second ordre) : les prédicats en majuscules liés nulle part ne comptent pas. */
export function variablesPredicatsLiees(f: Formule): Set<string> {
  const sortie = new Set<string>();
  const parcourir = (g: Formule) => {
    if (g.t === "quant" && /^[A-Z]/.test(g.v)) sortie.add(g.v);
    enfantsTous(g).forEach(parcourir);
  };
  parcourir(f);
  return sortie;
}

/** Une formule close (un énoncé) : aucune variable libre. */
export const estClose = (f: Formule) => variablesLibres(f).size === 0;

/** Les constantes d'individus d'une formule. */
export function constantes(f: Formule): Set<string> {
  const sortie = new Set<string>();
  const parcourir = (g: Formule) => {
    if (g.t === "pred" || g.t === "meta") (g.args ?? []).forEach((a) => constantesTerme(a, sortie));
    else if (g.t === "egal") [g.g, g.d].forEach((a) => constantesTerme(a, sortie));
    enfantsTous(g).forEach(parcourir);
  };
  parcourir(f);
  return sortie;
}

export type Signature = {
  predicats: Map<string, number>;
  fonctions: Map<string, number>;
  constantes: Set<string>;
  identite: boolean;
};

/** La signature d'un ensemble de formules : ses prédicats (avec leur arité), ses fonctions, ses constantes. */
export function signature(...fs: Formule[]): Signature {
  const s: Signature = { predicats: new Map(), fonctions: new Map(), constantes: new Set(), identite: false };
  const liees = new Set<string>();
  fs.forEach((f) => variablesPredicatsLiees(f).forEach((v) => liees.add(v)));
  const terme = (t: Terme) => {
    if (t.t === "cst") s.constantes.add(t.nom);
    else if (t.t === "fn") {
      s.fonctions.set(t.nom, t.args.length);
      t.args.forEach(terme);
    }
  };
  const parcourir = (g: Formule) => {
    if (g.t === "pred") {
      if (!liees.has(g.nom)) s.predicats.set(g.nom, g.args.length);
      g.args.forEach(terme);
    } else if (g.t === "egal") {
      s.identite = true;
      terme(g.g);
      terme(g.d);
    }
    enfantsTous(g).forEach(parcourir);
  };
  fs.forEach(parcourir);
  return s;
}

/** Remplace, dans un terme, la variable x par le terme t. */
export function substituerTerme(u: Terme, x: string, t: Terme): Terme {
  if (u.t === "var") return u.nom === x ? t : u;
  if (u.t === "cst") return u;
  return { ...u, args: u.args.map((a) => substituerTerme(a, x, t)) };
}

/** Remplace, dans un terme, une constante par un terme (pour l'élimination de ∃ et l'introduction de ∀). */
export function remplacerConstanteTerme(u: Terme, c: string, t: Terme): Terme {
  if (u.t === "cst") return u.nom === c ? t : u;
  if (u.t === "var") return u;
  return { ...u, args: u.args.map((a) => remplacerConstanteTerme(a, c, t)) };
}

/** Un nom de variable qui n'apparaît pas dans la formule ni dans les noms évités. */
export function variableFraiche(evites: Set<string>, base = "z"): string {
  const essais = ["x", "y", "z", "u", "v", "w"];
  for (const e of [base, ...essais]) if (!evites.has(e)) return e;
  for (let i = 1; ; i++) {
    const nom = `${base}${String(i).replace(/[0-9]/g, (c) => "₀₁₂₃₄₅₆₇₈₉"[Number(c)])}`;
    if (!evites.has(nom)) return nom;
  }
}

function toutesVariables(f: Formule, sortie = new Set<string>()): Set<string> {
  switch (f.t) {
    case "pred":
    case "meta":
      (f.args ?? []).forEach((a) => variablesTerme(a, sortie));
      break;
    case "egal":
      variablesTerme(f.g, sortie);
      variablesTerme(f.d, sortie);
      break;
    case "quant":
      sortie.add(f.v);
      break;
  }
  enfantsTous(f).forEach((e) => toutesVariables(e, sortie));
  return sortie;
}

/**
 * φ[t/x] : remplace les occurrences libres de x par t, en renommant au besoin une variable liée pour éviter
 * qu'une variable de t ne soit capturée. `capture` dit si un renommage a été nécessaire (t n'était pas libre pour x).
 */
export function substituer(f: Formule, x: string, t: Terme): { resultat: Formule; capture: boolean } {
  let capture = false;
  const varsT = variablesTerme(t);
  const sub = (g: Formule): Formule => {
    switch (g.t) {
      case "pred":
        return { ...g, args: g.args.map((a) => substituerTerme(a, x, t)) };
      case "meta":
        return g.args ? { ...g, args: g.args.map((a) => substituerTerme(a, x, t)) } : g;
      case "egal":
        return { ...g, g: substituerTerme(g.g, x, t), d: substituerTerme(g.d, x, t) };
      case "un":
        return { ...g, f: sub(g.f) };
      case "bin":
        return { ...g, g: sub(g.g), d: sub(g.d) };
      case "annonce":
        return { ...g, a: sub(g.a), f: sub(g.f) };
      case "prog":
        return { ...g, f: sub(g.f) };
      case "quant": {
        if (g.v === x) return g;
        if (!variablesLibres(g.f).has(x)) return g;
        if (varsT.has(g.v)) {
          capture = true;
          const evites = new Set([...toutesVariables(g.f), ...varsT, x]);
          const nouveau = variableFraiche(evites, g.v);
          const renomme = substituer(g.f, g.v, { t: "var", nom: nouveau }).resultat;
          return { ...g, v: nouveau, f: sub(renomme) };
        }
        return { ...g, f: sub(g.f) };
      }
      default:
        return g;
    }
  };
  return { resultat: sub(f), capture };
}

/** t est-il libre pour x dans φ (aucune variable de t ne serait capturée) ? */
export function librePour(f: Formule, x: string, t: Terme): boolean {
  const varsT = variablesTerme(t);
  const verif = (g: Formule, liees: Set<string>): boolean => {
    switch (g.t) {
      case "pred":
      case "meta":
      case "egal": {
        const termes = g.t === "egal" ? [g.g, g.d] : (g.args ?? []);
        const contientX = termes.some((a) => variablesTerme(a).has(x));
        return !(contientX && [...varsT].some((v) => liees.has(v)));
      }
      case "quant":
        if (g.v === x) return true;
        return verif(g.f, new Set([...liees, g.v]));
      default:
        return enfantsTous(g).every((e) => verif(e, liees));
    }
  };
  return verif(f, new Set());
}

/** Remplace une constante par un terme dans toute la formule (pour les règles de quantificateurs). */
export function remplacerConstante(f: Formule, c: string, t: Terme): Formule {
  const rt = (u: Terme) => remplacerConstanteTerme(u, c, t);
  const r = (g: Formule): Formule => {
    switch (g.t) {
      case "pred":
        return { ...g, args: g.args.map(rt) };
      case "meta":
        return g.args ? { ...g, args: g.args.map(rt) } : g;
      case "egal":
        return { ...g, g: rt(g.g), d: rt(g.d) };
      case "un":
        return { ...g, f: r(g.f) };
      case "bin":
        return { ...g, g: r(g.g), d: r(g.d) };
      case "quant":
        return { ...g, f: r(g.f) };
      case "annonce":
        return { ...g, a: r(g.a), f: r(g.f) };
      case "prog":
        return { ...g, f: r(g.f) };
      default:
        return g;
    }
  };
  return r(f);
}

/** Égalité à un renommage près des variables liées (α-équivalence). */
export function alphaEquivalentes(a: Formule, b: Formule): boolean {
  let compteur = 0;
  const canon = (f: Formule, noms: Map<string, string>): Formule => {
    const rt = (t: Terme): Terme => (t.t === "var" ? { t: "var", nom: noms.get(t.nom) ?? t.nom } : t.t === "fn" ? { ...t, args: t.args.map(rt) } : t);
    switch (f.t) {
      case "pred":
        return { ...f, args: f.args.map(rt) };
      case "meta":
        return f.args ? { ...f, args: f.args.map(rt) } : f;
      case "egal":
        return { ...f, g: rt(f.g), d: rt(f.d) };
      case "un":
        return { ...f, f: canon(f.f, noms) };
      case "bin":
        return { ...f, g: canon(f.g, noms), d: canon(f.d, noms) };
      case "quant": {
        const nouveau = `#${compteur++}`;
        const n = new Map(noms);
        n.set(f.v, nouveau);
        return { ...f, v: nouveau, f: canon(f.f, n) };
      }
      case "annonce":
        return { ...f, a: canon(f.a, noms), f: canon(f.f, noms) };
      case "prog":
        return { ...f, f: canon(f.f, noms) };
      default:
        return f;
    }
  };
  compteur = 0;
  const ca = canon(a, new Map());
  compteur = 0;
  const cb = canon(b, new Map());
  return memeFormule(ca, cb);
}

/* ---------- Substitution propositionnelle (uniforme) ---------- */

/** Remplace chaque variable propositionnelle (ou métavariable) par une formule, partout à la fois. */
export function substitutionUniforme(f: Formule, table: Record<string, Formule>): Formule {
  const s = (g: Formule): Formule => {
    switch (g.t) {
      case "atome":
      case "meta":
        return Object.hasOwn(table, g.nom) ? table[g.nom] : g;
      case "un":
        return { ...g, f: s(g.f) };
      case "bin":
        return { ...g, g: s(g.g), d: s(g.d) };
      case "quant":
        return { ...g, f: s(g.f) };
      case "annonce":
        return { ...g, a: s(g.a), f: s(g.f) };
      case "prog":
        return { ...g, f: s(g.f) };
      default:
        return g;
    }
  };
  return s(f);
}

/**
 * Filtrage par un schéma : trouve, si elle existe, la substitution des métavariables du schéma (φ, ψ…) qui
 * le rend égal à la formule. Sert à reconnaître une instance d'axiome ou de règle.
 */
export function filtrer(schema: Formule, f: Formule, table: Record<string, Formule> = {}): Record<string, Formule> | null {
  if (schema.t === "meta" && !schema.args) {
    const deja = table[schema.nom];
    if (deja) return memeFormule(deja, f) ? table : null;
    return { ...table, [schema.nom]: f };
  }
  if (schema.t !== f.t) return null;
  switch (schema.t) {
    case "atome":
      return schema.nom === (f as typeof schema).nom ? table : null;
    case "vrai":
    case "faux":
      return table;
    case "un": {
      const o = f as typeof schema;
      if (schema.op !== o.op || (schema.ag ?? "") !== (o.ag ?? "")) return null;
      return filtrer(schema.f, o.f, table);
    }
    case "bin": {
      const o = f as typeof schema;
      if (schema.op !== o.op) return null;
      const t1 = filtrer(schema.g, o.g, table);
      return t1 ? filtrer(schema.d, o.d, t1) : null;
    }
    default:
      return memeFormule(schema, f) ? table : null;
  }
}

/** Les termes clos qui apparaissent dans une formule (pour instancier les quantificateurs). */
export function termesClos(f: Formule): Terme[] {
  const sortie: Terme[] = [];
  const ajouter = (t: Terme) => {
    if (variablesTerme(t).size === 0 && !sortie.some((u) => memeTerme(u, t))) sortie.push(t);
    if (t.t === "fn") t.args.forEach(ajouter);
  };
  const parcourir = (g: Formule) => {
    if (g.t === "pred" || g.t === "meta") (g.args ?? []).forEach(ajouter);
    else if (g.t === "egal") [g.g, g.d].forEach(ajouter);
    enfantsTous(g).forEach(parcourir);
  };
  parcourir(f);
  return sortie;
}
