/*
 * La logique intuitionniste propositionnelle : modèles de Kripke (préordre + valuation monotone), forcing, décision
 * par le calcul de séquents G4ip de Dyckhoff (sans contraction, donc terminant) avec arbre de preuve ou contre-modèle
 * de Kripke fini, toujours vérifié par `force`. Traductions de Gödel–Gentzen (double négation) et de
 * Gödel–McKinsey–Tarski (vers S4), pour l'affichage.
 *
 * Connecteurs lus : ∧, ∨, →, ¬ (= → ⊥), ↔ (= conjonction des deux →), ⊥, ⊤. Les autres (ou exclusif, barre de
 * Sheffer…) ne sont pas des connecteurs intuitionnistes de base : ils sont refusés avec un message.
 */
import type { Formule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import { atomes, comparerNoms } from "../syntaxe/outils";

/* ====================================================================================================
 * Modèles de Kripke
 * ==================================================================================================== */

export type ModeleIntuitionniste = {
  mondes: string[];
  /** Des paires [w, v] : v est accessible depuis w (w ≤ v). On en prend la clôture réflexive-transitive. */
  ordre: [string, string][];
  /** Pour chaque atome, les mondes où il est vrai (monotone : si w ≤ v et p vrai en w, p vrai en v). */
  valuation: Record<string, string[]>;
};

const fermetures = new WeakMap<ModeleIntuitionniste, Map<string, string[]>>();

/** Pour chaque monde, les mondes qui le prolongent (lui compris) : clôture réflexive-transitive de l'ordre. */
export function fermetureOrdre(M: ModeleIntuitionniste): Map<string, string[]> {
  const deja = fermetures.get(M);
  if (deja) return deja;
  const connus = new Set(M.mondes);
  for (const [a, b] of M.ordre) {
    if (!connus.has(a) || !connus.has(b)) throw new Error(`L'ordre mentionne un monde inconnu (${connus.has(a) ? b : a}).`);
  }
  const acc = new Map<string, Set<string>>(M.mondes.map((w) => [w, new Set([w])]));
  for (const [a, b] of M.ordre) acc.get(a)?.add(b);
  for (const k of M.mondes) for (const i of M.mondes) if (acc.get(i)?.has(k)) for (const j of acc.get(k) ?? []) acc.get(i)?.add(j);
  const res = new Map<string, string[]>();
  for (const w of M.mondes) res.set(w, M.mondes.filter((v) => acc.get(w)?.has(v)));
  fermetures.set(M, res);
  return res;
}

/** La valuation est-elle monotone ? Sinon, un témoin : un atome vrai en `de`, faux en `vers`, avec de ≤ vers. */
export function verifierMonotonie(M: ModeleIntuitionniste): { ok: boolean; temoin?: { atome: string; de: string; vers: string }; message: string } {
  const f = fermetureOrdre(M);
  for (const [p, mondes] of Object.entries(M.valuation)) {
    const vrais = new Set(mondes);
    for (const w of mondes) {
      if (!M.mondes.includes(w)) return { ok: false, message: `La valuation de ${p} mentionne un monde inconnu (${w}).` };
      for (const v of f.get(w) ?? []) {
        if (!vrais.has(v)) return { ok: false, temoin: { atome: p, de: w, vers: v }, message: `La valuation n'est pas monotone : ${p} est vrai en ${w} mais faux en ${v}, qui prolonge ${w}.` };
      }
    }
  }
  return { ok: true, message: "La valuation est monotone." };
}

/** w ⊩ φ : le monde w force la formule (sémantique de Kripke intuitionniste). */
export function force(M: ModeleIntuitionniste, w: string, f: Formule): boolean {
  const apres = fermetureOrdre(M);
  const val = new Map(Object.entries(M.valuation).map(([k, v]) => [k, new Set(v)]));
  const ev = (x: string, g: Formule): boolean => {
    switch (g.t) {
      case "atome":
      case "meta":
        return val.get(g.nom)?.has(x) ?? false;
      case "vrai":
        return true;
      case "faux":
        return false;
      case "un":
        if (g.op === "non") return (apres.get(x) ?? []).every((v) => !ev(v, g.f));
        throw new Error(`L'opérateur ${g.op} n'est pas intuitionniste.`);
      case "bin":
        switch (g.op) {
          case "et":
            return ev(x, g.g) && ev(x, g.d);
          case "ou":
            return ev(x, g.g) || ev(x, g.d);
          case "imp":
            return (apres.get(x) ?? []).every((v) => !ev(v, g.g) || ev(v, g.d));
          case "eq":
            return (apres.get(x) ?? []).every((v) => ev(v, g.g) === ev(v, g.d));
          default:
            throw new Error(`Le connecteur ${g.op} n'est pas un connecteur intuitionniste de base.`);
        }
      default:
        throw new Error("Cette formule n'appartient pas à la logique propositionnelle intuitionniste.");
    }
  };
  if (!M.mondes.includes(w)) throw new Error(`Monde inconnu : ${w}.`);
  return ev(w, f);
}

/** Les mondes du modèle qui forcent la formule. */
export function mondesOu(M: ModeleIntuitionniste, f: Formule): string[] {
  return M.mondes.filter((w) => force(M, w, f));
}

/* ====================================================================================================
 * G4ip de Dyckhoff
 * ==================================================================================================== */

/** Un nœud de l'arbre de preuve : la règle, le séquent conclu (écrit), les arbres des prémisses. */
export type ArbreG4 = { regle: string; sequent: string; premisses: ArbreG4[] };
export type ContreModele = { modele: ModeleIntuitionniste; monde: string };
export type ResultatIntuitionniste = {
  /** null : la recherche a dépassé son budget (ne devrait pas arriver sur des exercices). */
  prouvable: boolean | null;
  arbre?: ArbreG4;
  contreModele?: ContreModele;
  message: string;
};

const FAUX: Formule = { t: "faux" };
const imp = (g: Formule, d: Formule): Formule => ({ t: "bin", op: "imp", g, d });
const et = (g: Formule, d: Formule): Formule => ({ t: "bin", op: "et", g, d });

/** Ramène à ∧, ∨, →, ⊥, ⊤, atomes : ¬A = A → ⊥, A ↔ B = (A → B) ∧ (B → A). */
function noyau(f: Formule): Formule {
  switch (f.t) {
    case "atome":
    case "meta":
      return { t: "atome", nom: f.nom };
    case "vrai":
    case "faux":
      return f;
    case "un":
      if (f.op === "non") return imp(noyau(f.f), FAUX);
      throw new Error(`L'opérateur ${f.op} n'est pas intuitionniste.`);
    case "bin": {
      const a = noyau(f.g);
      const b = noyau(f.d);
      switch (f.op) {
        case "et":
        case "ou":
          return { t: "bin", op: f.op, g: a, d: b };
        case "imp":
          return imp(a, b);
        case "eq":
          return et(imp(a, b), imp(b, a));
        default:
          throw new Error(`Le connecteur ${f.op} n'est pas un connecteur intuitionniste de base.`);
      }
    }
    default:
      throw new Error("Cette formule n'appartient pas à la logique propositionnelle intuitionniste.");
  }
}

function cle(f: Formule): string {
  switch (f.t) {
    case "atome":
      return f.nom;
    case "vrai":
      return "⊤";
    case "faux":
      return "⊥";
    case "bin":
      return `(${cle(f.g)}${f.op}${cle(f.d)})`;
    default:
      return "?";
  }
}

type Monde = { atomes: string[]; enfants: Monde[] };
type Res = { ok: true; arbre: ArbreG4 } | { ok: false; modele: Monde };

class Budget extends Error {}

type Contexte = { memo: Map<string, Res>; pas: number; max: number };

const sans = (gamma: Formule[], i: number) => gamma.filter((_, k) => k !== i);
function ajouter(gamma: Formule[], ...fs: Formule[]): Formule[] {
  const sortie = [...gamma];
  for (const f of fs) if (!sortie.some((g) => cle(g) === cle(f))) sortie.push(f);
  return sortie;
}

function sequentTexte(gamma: Formule[], c: Formule): string {
  return `${gamma.map((g) => ecrire(g)).join(", ")} ⊢ ${ecrire(c)}`;
}

function resoudre(ctx: Contexte, gamma: Formule[], c: Formule): Res {
  const k = `${gamma.map(cle).sort().join(",")}⊢${cle(c)}`;
  const m = ctx.memo.get(k);
  if (m) return m;
  if (++ctx.pas > ctx.max) throw new Budget();
  const r = resoudreSansMemo(ctx, gamma, c);
  ctx.memo.set(k, r);
  return r;
}

function resoudreSansMemo(ctx: Contexte, gamma: Formule[], c: Formule): Res {
  const sequent = sequentTexte(gamma, c);
  const noeud = (regle: string, ...premisses: ArbreG4[]): Res => ({ ok: true, arbre: { regle, sequent, premisses } });
  /** Règle à une prémisse : le contre-modèle de la prémisse sert aussi pour la conclusion (règles inversibles). */
  const une = (regle: string, g: Formule[], conclusion: Formule): Res => {
    const r = resoudre(ctx, g, conclusion);
    return r.ok ? noeud(regle, r.arbre) : r;
  };
  const deux = (regle: string, g1: Formule[], c1: Formule, g2: Formule[], c2: Formule): Res => {
    const r1 = resoudre(ctx, g1, c1);
    if (!r1.ok) return r1;
    const r2 = resoudre(ctx, g2, c2);
    if (!r2.ok) return r2;
    return noeud(regle, r1.arbre, r2.arbre);
  };
  if (gamma.some((g) => g.t === "faux")) return noeud("L⊥ (une hypothèse est absurde)");
  if (c.t === "vrai") return noeud("R⊤");
  if (c.t === "atome" && gamma.some((g) => g.t === "atome" && g.nom === c.nom)) return noeud("Ax (axiome)");
  const atomesGamma = new Set(gamma.filter((g) => g.t === "atome").map((g) => (g as { nom: string }).nom));
  // Règles inversibles à gauche : on les applique sans retour en arrière.
  for (let i = 0; i < gamma.length; i++) {
    const g = gamma[i];
    const reste = sans(gamma, i);
    if (g.t === "vrai") return une("L⊤", reste, c);
    if (g.t !== "bin") continue;
    if (g.op === "et") return une("L∧", ajouter(reste, g.g, g.d), c);
    if (g.op === "ou") return deux("L∨", ajouter(reste, g.g), c, ajouter(reste, g.d), c);
    if (g.op === "imp") {
      const a = g.g;
      const d = g.d;
      if (a.t === "vrai") return une("L⊤→", ajouter(reste, d), c);
      if (a.t === "faux") return une("L⊥→ (⊥ → B est toujours vrai : on l'oublie)", reste, c);
      if (a.t === "atome" && atomesGamma.has(a.nom)) return une("L0→ (P et P → B donnent B)", ajouter(reste, d), c);
      if (a.t === "bin" && a.op === "et") return une("L∧→ (on curryfie)", ajouter(reste, imp(a.g, imp(a.d, d))), c);
      if (a.t === "bin" && a.op === "ou") return une("L∨→ (on sépare)", ajouter(reste, imp(a.g, d), imp(a.d, d)), c);
    }
  }
  // Règles inversibles à droite.
  if (c.t === "bin" && c.op === "et") return deux("R∧", gamma, c.g, gamma, c.d);
  if (c.t === "bin" && c.op === "imp") return une("R→", ajouter(gamma, c.g), c.d);
  // Règles non inversibles : L→→ (prémisse droite nécessaire : si elle échoue, le séquent n'est pas prouvable) et R∨.
  const cands = gamma.map((g, i) => ({ g, i })).filter((x) => x.g.t === "bin" && x.g.op === "imp" && x.g.g.t === "bin" && x.g.g.op === "imp");
  const droites = new Map<number, ArbreG4>();
  for (const { g, i } of cands) {
    const d = (g as { d: Formule }).d;
    const r2 = resoudre(ctx, ajouter(sans(gamma, i), d), c);
    if (!r2.ok) return r2;
    droites.set(i, r2.arbre);
  }
  const enfants: Monde[] = [];
  for (const { g, i } of cands) {
    const gg = g as { g: { g: Formule; d: Formule }; d: Formule };
    const a = gg.g.g;
    const b = gg.g.d;
    const r1 = resoudre(ctx, ajouter(sans(gamma, i), imp(b, gg.d), a), b);
    if (r1.ok) return noeud("L→→", r1.arbre, droites.get(i) as ArbreG4);
    enfants.push(r1.modele);
  }
  if (c.t === "bin" && c.op === "ou") {
    for (const [nom, cote] of [["R∨ (gauche)", c.g], ["R∨ (droite)", c.d]] as const) {
      const r = resoudre(ctx, gamma, cote);
      if (r.ok) return noeud(nom, r.arbre);
      enfants.push(r.modele);
    }
  }
  return { ok: false, modele: { atomes: [...atomesGamma].sort(comparerNoms), enfants } };
}

/** Un arbre de mondes → un modèle de Kripke (monde racine « w0 »). */
function versModele(racine: Monde, atomesTous: string[]): ContreModele {
  const mondes: string[] = [];
  const ordre: [string, string][] = [];
  const valuation: Record<string, string[]> = Object.fromEntries(atomesTous.map((a) => [a, [] as string[]]));
  const visiter = (m: Monde, parent: string | null): void => {
    const nom = `w${mondes.length}`;
    mondes.push(nom);
    if (parent) ordre.push([parent, nom]);
    for (const a of m.atomes) (valuation[a] ??= []).push(nom);
    for (const e of m.enfants) visiter(e, nom);
  };
  visiter(racine, null);
  return { modele: { mondes, ordre, valuation }, monde: "w0" };
}

const BUDGET = 20000;

function lancer(premisses: Formule[], conclusion: Formule): { res: Res } | null {
  const gamma = ajouter([], ...premisses.map(noyau));
  try {
    return { res: resoudre({ memo: new Map(), pas: 0, max: BUDGET }, gamma, noyau(conclusion)) };
  } catch (e) {
    if (e instanceof Budget) return null;
    throw e;
  }
}

/** Γ ⊢ φ en logique intuitionniste ? Preuve G4ip, ou contre-modèle de Kripke qui force Γ et ne force pas φ. */
export function consequenceIntuitionniste(premisses: Formule[], conclusion: Formule): ResultatIntuitionniste {
  const r = lancer(premisses, conclusion);
  if (!r) return { prouvable: null, message: "La recherche de preuve a dépassé son budget : je ne peux pas trancher." };
  if (r.res.ok) return { prouvable: true, arbre: r.res.arbre, message: "Prouvable en logique intuitionniste (preuve dans le calcul G4ip de Dyckhoff)." };
  const tous = atomes(...premisses, conclusion);
  const cm = versModele(r.res.modele, tous);
  const ok = verifierMonotonie(cm.modele).ok && premisses.every((p) => force(cm.modele, cm.monde, p)) && !force(cm.modele, cm.monde, conclusion);
  if (!ok) return { prouvable: null, message: "Erreur interne : le contre-modèle construit n'a pas pu être vérifié." };
  return {
    prouvable: false,
    contreModele: cm,
    message: `Non prouvable en logique intuitionniste : le modèle de Kripke à ${cm.modele.mondes.length} monde(s) ci-joint force ${premisses.length === 0 ? "rien" : "les prémisses"} au monde ${cm.monde} sans forcer la conclusion.`,
  };
}

/** ⊢ φ en logique intuitionniste ? */
export function prouvableIntuitionniste(f: Formule): ResultatIntuitionniste {
  return consequenceIntuitionniste([], f);
}

/** a et b sont-elles intuitionnistement équivalentes (a ⊢ b et b ⊢ a) ? Sinon, un contre-modèle pour le sens qui échoue. */
export function equivalentesIntuitionniste(a: Formule, b: Formule): { equivalentes: boolean | null; sensEchoue?: "a ⊢ b" | "b ⊢ a"; contreModele?: ContreModele; message: string } {
  const ab = consequenceIntuitionniste([a], b);
  if (ab.prouvable === null) return { equivalentes: null, message: ab.message };
  if (!ab.prouvable) return { equivalentes: false, sensEchoue: "a ⊢ b", contreModele: ab.contreModele, message: `Non équivalentes : ${ecrire(a)} ⊬ ${ecrire(b)}.` };
  const ba = consequenceIntuitionniste([b], a);
  if (ba.prouvable === null) return { equivalentes: null, message: ba.message };
  if (!ba.prouvable) return { equivalentes: false, sensEchoue: "b ⊢ a", contreModele: ba.contreModele, message: `Non équivalentes : ${ecrire(b)} ⊬ ${ecrire(a)}.` };
  return { equivalentes: true, message: "Équivalentes : chacune se déduit de l'autre." };
}

/** L'arbre de preuve, indenté (pour l'affichage). */
export function ecrireArbreG4(a: ArbreG4, profondeur = 0): string {
  return [`${"  ".repeat(profondeur)}${a.sequent}   [${a.regle}]`, ...a.premisses.map((p) => ecrireArbreG4(p, profondeur + 1))].join("\n");
}

/* ====================================================================================================
 * Traductions
 * ==================================================================================================== */

const non = (f: Formule): Formule => ({ t: "un", op: "non", f });

/** Gödel–Gentzen : φ est classiquement valide ssi sa traduction est intuitionnistement prouvable (p devient ¬¬p, A ∨ B devient ¬(¬A ∧ ¬B)). */
export function traductionGodelGentzen(f: Formule): Formule {
  switch (f.t) {
    case "atome":
    case "meta":
      return non(non({ t: "atome", nom: f.nom }));
    case "vrai":
    case "faux":
      return f;
    case "un":
      if (f.op === "non") return non(traductionGodelGentzen(f.f));
      throw new Error(`L'opérateur ${f.op} n'est pas intuitionniste.`);
    case "bin": {
      const a = traductionGodelGentzen(f.g);
      const b = traductionGodelGentzen(f.d);
      switch (f.op) {
        case "et":
        case "imp":
        case "eq":
          return { t: "bin", op: f.op, g: a, d: b };
        case "ou":
          return non(et(non(a), non(b)));
        default:
          throw new Error(`Le connecteur ${f.op} n'est pas un connecteur intuitionniste de base.`);
      }
    }
    default:
      throw new Error("Cette formule n'appartient pas à la logique propositionnelle.");
  }
}

/** Gödel–McKinsey–Tarski : φ est intuitionnistement prouvable ssi sa traduction est un théorème de S4 (p devient □p, A → B devient □(A → B)). */
export function traductionGodelMcKinseyTarski(f: Formule): Formule {
  const boite = (g: Formule): Formule => ({ t: "un", op: "nec", f: g });
  switch (f.t) {
    case "atome":
    case "meta":
      return boite({ t: "atome", nom: f.nom });
    case "vrai":
    case "faux":
      return f;
    case "un":
      if (f.op === "non") return boite(non(traductionGodelMcKinseyTarski(f.f)));
      throw new Error(`L'opérateur ${f.op} n'est pas intuitionniste.`);
    case "bin": {
      const a = traductionGodelMcKinseyTarski(f.g);
      const b = traductionGodelMcKinseyTarski(f.d);
      switch (f.op) {
        case "et":
        case "ou":
          return { t: "bin", op: f.op, g: a, d: b };
        case "imp":
          return boite(imp(a, b));
        case "eq":
          return et(boite(imp(a, b)), boite(imp(b, a)));
        default:
          throw new Error(`Le connecteur ${f.op} n'est pas un connecteur intuitionniste de base.`);
      }
    }
    default:
      throw new Error("Cette formule n'appartient pas à la logique propositionnelle.");
  }
}
