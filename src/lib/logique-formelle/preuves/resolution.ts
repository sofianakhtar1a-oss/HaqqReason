/*
 * La résolution (propositionnelle et du premier ordre), DPLL et l'unification.
 *
 * Une clause est un ensemble de littéraux (« p », « ¬p »). Deux clauses qui contiennent un littéral et son
 * opposé donnent leur résolvante. Dériver la clause vide □ prouve que l'ensemble de départ est insatisfiable.
 */
import { type Formule, memeTerme, type Terme } from "../syntaxe/ast";
import { ecrireTerme } from "../syntaxe/ecrire";
import { clauses as clausesDe } from "../semantique/classique";

export type Clause = string[];

export const oppose = (l: string) => (l.startsWith("¬") ? l.slice(1) : `¬${l}`);
export const ecrireClause = (c: Clause) => (c.length === 0 ? "□" : `{${c.join(", ")}}`);
export const normaliserClause = (c: Clause): Clause => [...new Set(c)].sort((a, b) => a.replace("¬", "").localeCompare(b.replace("¬", "")) || a.length - b.length);
export const memeClause = (a: Clause, b: Clause) => normaliserClause(a).join("|") === normaliserClause(b).join("|");
export const tautologique = (c: Clause) => c.some((l) => c.includes(oppose(l)));

/** Les clauses d'un ensemble de formules (après mise en forme normale conjonctive). */
export function clausesDeFormules(fs: Formule[]): Clause[] {
  const sortie: Clause[] = [];
  for (const f of fs) for (const c of clausesDe(f)) if (!sortie.some((d) => memeClause(c, d))) sortie.push(normaliserClause(c));
  return sortie;
}

/** La résolvante de deux clauses sur un littéral (présent dans a, son opposé dans b) ; null si impossible. */
export function resolvante(a: Clause, b: Clause, l: string): Clause | null {
  if (!a.includes(l) || !b.includes(oppose(l))) return null;
  return normaliserClause([...a.filter((x) => x !== l), ...b.filter((x) => x !== oppose(l))]);
}

/** Vérifie un pas de résolution proposé ; renvoie la résolvante ou un message. */
export function verifierPas(a: Clause, b: Clause, l: string, proposee: Clause): { ok: boolean; message?: string } {
  const r = resolvante(a, b, l) ?? resolvante(b, a, l);
  if (!r) return { ok: false, message: `Pour résoudre sur ${l}, une clause doit contenir ${l} et l'autre ${oppose(l)}.` };
  if (!memeClause(r, proposee)) return { ok: false, message: `La résolvante est ${ecrireClause(r)} : on réunit les deux clauses en retirant ${l} et ${oppose(l)}.` };
  return { ok: true };
}

/** La saturation : toutes les résolvantes, jusqu'à □ ou jusqu'à ce que rien de neuf n'apparaisse. */
export function refuter(depart: Clause[], limite = 5000): { insatisfiable: boolean; etapes: { a: Clause; b: Clause; l: string; r: Clause }[] } {
  const connues: Clause[] = depart.filter((c) => !tautologique(c)).map(normaliserClause);
  const etapes: { a: Clause; b: Clause; l: string; r: Clause }[] = [];
  const origine = new Map<string, { a: Clause; b: Clause; l: string }>();
  for (let i = 0; i < connues.length && connues.length < limite; i++) {
    for (let j = 0; j < i; j++) {
      for (const l of connues[i]) {
        const r = resolvante(connues[i], connues[j], l);
        if (!r || tautologique(r) || connues.some((c) => memeClause(c, r))) continue;
        connues.push(r);
        origine.set(r.join("|"), { a: connues[i], b: connues[j], l });
        if (r.length === 0) {
          // Remonter les étapes utiles.
          const utiles: { a: Clause; b: Clause; l: string; r: Clause }[] = [];
          const vu = new Set<string>();
          const remonter = (c: Clause) => {
            const k = c.join("|");
            const o = origine.get(k);
            if (!o || vu.has(k)) return;
            vu.add(k);
            remonter(o.a);
            remonter(o.b);
            utiles.push({ ...o, r: c });
          };
          remonter(r);
          etapes.push(...utiles);
          return { insatisfiable: true, etapes };
        }
      }
    }
  }
  return { insatisfiable: false, etapes };
}

/* ---------- DPLL ---------- */

export type PasDPLL =
  | { type: "unitaire"; litteral: string }
  | { type: "pur"; litteral: string }
  | { type: "choix"; litteral: string }
  | { type: "retour"; litteral: string }
  | { type: "conflit" }
  | { type: "modele"; valuation: Record<string, boolean> };

/** DPLL avec la trace de ses pas (propagation unitaire, littéral pur, choix, retour arrière). */
export function dpll(depart: Clause[]): { satisfiable: boolean; trace: PasDPLL[]; valuation?: Record<string, boolean> } {
  const trace: PasDPLL[] = [];
  const simplifier = (cs: Clause[], l: string): Clause[] => cs.filter((c) => !c.includes(l)).map((c) => c.filter((x) => x !== oppose(l)));
  const resoudre = (cs: Clause[], v: Record<string, boolean>): Record<string, boolean> | null => {
    for (;;) {
      if (cs.some((c) => c.length === 0)) {
        trace.push({ type: "conflit" });
        return null;
      }
      if (cs.length === 0) return v;
      const unitaire = cs.find((c) => c.length === 1);
      if (unitaire) {
        const l = unitaire[0];
        trace.push({ type: "unitaire", litteral: l });
        v = { ...v, [l.replace("¬", "")]: !l.startsWith("¬") };
        cs = simplifier(cs, l);
        continue;
      }
      const tous = new Set(cs.flat());
      const pur = [...tous].find((l) => !tous.has(oppose(l)));
      if (pur) {
        trace.push({ type: "pur", litteral: pur });
        v = { ...v, [pur.replace("¬", "")]: !pur.startsWith("¬") };
        cs = simplifier(cs, pur);
        continue;
      }
      break;
    }
    const l = cs[0][0];
    trace.push({ type: "choix", litteral: l });
    const r = resoudre(simplifier(cs, l), { ...v, [l.replace("¬", "")]: !l.startsWith("¬") });
    if (r) return r;
    trace.push({ type: "retour", litteral: oppose(l) });
    return resoudre(simplifier(cs, oppose(l)), { ...v, [l.replace("¬", "")]: l.startsWith("¬") });
  };
  const valuation = resoudre(depart.map(normaliserClause), {});
  if (valuation) trace.push({ type: "modele", valuation });
  return { satisfiable: Boolean(valuation), trace, valuation: valuation ?? undefined };
}

/* ---------- Unification (premier ordre) ---------- */

export type Substitution = Record<string, Terme>;

export function appliquer(t: Terme, s: Substitution): Terme {
  if (t.t === "var") return Object.hasOwn(s, t.nom) ? appliquer(s[t.nom], s) : t;
  if (t.t === "fn") return { ...t, args: t.args.map((a) => appliquer(a, s)) };
  return t;
}

function apparait(v: string, t: Terme, s: Substitution): boolean {
  const u = appliquer(t, s);
  if (u.t === "var") return u.nom === v;
  if (u.t === "fn") return u.args.some((a) => apparait(v, a, s));
  return false;
}

/**
 * L'unificateur le plus général de paires de termes (algorithme de Robinson, avec le test d'occurrence).
 * Renvoie null si les termes ne s'unifient pas, avec la raison.
 */
export function unifier(paires: [Terme, Terme][]): { mgu: Substitution | null; raison?: string } {
  const s: Substitution = {};
  const file = [...paires];
  while (file.length) {
    const [a0, b0] = file.shift()!;
    const a = appliquer(a0, s);
    const b = appliquer(b0, s);
    if (memeTerme(a, b)) continue;
    if (a.t === "var" || b.t === "var") {
      const [v, t] = a.t === "var" ? [a, b] : [b as Extract<Terme, { t: "var" }>, a];
      if (apparait(v.nom, t, s)) return { mgu: null, raison: `Test d'occurrence : ${v.nom} apparaît dans ${ecrireTerme(t)}, on ne peut pas poser ${v.nom} = ${ecrireTerme(t)}.` };
      s[v.nom] = t;
      continue;
    }
    if (a.t === "fn" && b.t === "fn" && a.nom === b.nom && a.args.length === b.args.length) {
      a.args.forEach((x, k) => file.push([x, b.args[k]]));
      continue;
    }
    return { mgu: null, raison: `${ecrireTerme(a)} et ${ecrireTerme(b)} commencent par des symboles différents : ils ne s'unifient pas.` };
  }
  // Résoudre complètement la substitution.
  const finale: Substitution = {};
  for (const k of Object.keys(s)) finale[k] = appliquer(s[k], s);
  return { mgu: finale };
}

/** Les variables d'un terme. */
function variablesDe(t: Terme, sortie = new Set<string>()): Set<string> {
  if (t.t === "var") sortie.add(t.nom);
  else if (t.t === "fn") t.args.forEach((a) => variablesDe(a, sortie));
  return sortie;
}

/** Filtrage à sens unique : trouve θ (prolongeant `theta`) tel que θ(motif) = cible. */
function filtrerTerme(motif: Terme, cible: Terme, theta: Substitution): boolean {
  if (motif.t === "var") {
    const deja = theta[motif.nom];
    if (deja) return memeTerme(deja, cible);
    theta[motif.nom] = cible;
    return true;
  }
  if (motif.t === "cst") return cible.t === "cst" && cible.nom === motif.nom;
  return cible.t === "fn" && cible.nom === motif.nom && cible.args.length === motif.args.length && motif.args.every((a, k) => filtrerTerme(a, cible.args[k], theta));
}

/**
 * Une substitution proposée est-elle un unificateur le plus général ? Elle doit unifier les termes, et
 * l'unificateur calculé doit en être une instance (elle est alors au moins aussi générale que lui).
 */
export function jugerUnificateur(paires: [Terme, Terme][], proposee: Substitution): { ok: boolean; message?: string } {
  const { mgu, raison } = unifier(paires);
  if (!mgu) return { ok: false, message: raison };
  const unifie = paires.every(([a, b]) => memeTerme(appliquer(a, proposee), appliquer(b, proposee)));
  if (!unifie) return { ok: false, message: "Cette substitution n'unifie pas les termes : après remplacement, ils restent différents." };
  const vars = new Set<string>();
  paires.forEach(([a, b]) => {
    variablesDe(a, vars);
    variablesDe(b, vars);
  });
  const theta: Substitution = {};
  const general = [...vars].every((x) => filtrerTerme(appliquer({ t: "var", nom: x }, proposee), appliquer({ t: "var", nom: x }, mgu), theta));
  if (!general) return { ok: false, message: "Cette substitution unifie les termes, mais elle n'est pas la plus générale : elle fixe plus de choses qu'il n'est nécessaire." };
  return { ok: true };
}
