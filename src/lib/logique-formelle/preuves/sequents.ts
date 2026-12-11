/*
 * Le calcul des séquents (présentation G3 : les règles structurelles sont intégrées, chaque règle est réversible).
 * Un séquent Γ ⊢ Δ dit : si toutes les formules de Γ sont vraies, l'une au moins de Δ l'est.
 *
 * Axiome : Γ, φ ⊢ φ, Δ (et Γ, ⊥ ⊢ Δ).
 * On construit la preuve de bas en haut : à chaque pas, on choisit une formule (à gauche ou à droite) et la règle
 * de son connecteur principal donne une ou deux prémisses. En logique propositionnelle, la recherche s'arrête
 * toujours : soit toutes les feuilles sont des axiomes (le séquent est valide), soit une feuille n'a plus que des
 * variables et aucune n'est des deux côtés (elle donne un contre-exemple).
 */
import { type Formule, memeFormule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import { atomes } from "../syntaxe/outils";

export type Seq = { g: Formule[]; d: Formule[] };

export type NoeudSequent = {
  seq: Seq;
  /** La règle appliquée pour obtenir ce séquent à partir des prémisses (enfants), ou « axiome ». */
  regle?: string;
  /** Côté et position de la formule principale. */
  principale?: { cote: "g" | "d"; i: number };
  enfants: NoeudSequent[];
};

const non = (f: Formule): Formule => ({ t: "un", op: "non", f });

export const ecrireSeq = (s: Seq) => `${s.g.map((x) => ecrire(x)).join(", ")}${s.g.length ? " " : ""}⊢${s.d.length ? " " : ""}${s.d.map((x) => ecrire(x)).join(", ")}`;

/** Le séquent est-il un axiome ? */
export function estAxiome(s: Seq): boolean {
  if (s.g.some((x) => x.t === "faux")) return true;
  if (s.d.some((x) => x.t === "vrai")) return true;
  return s.g.some((x) => s.d.some((y) => memeFormule(x, y)));
}

/** Les prémisses qu'on obtient en décomposant une formule d'un séquent (propositionnel). */
export function premisses(s: Seq, cote: "g" | "d", i: number): { regle: string; premisses: Seq[] } | null {
  const liste = cote === "g" ? s.g : s.d;
  const phi = liste[i];
  if (!phi) return null;
  const reste = liste.filter((_, k) => k !== i);
  const G = cote === "g" ? reste : s.g;
  const D = cote === "d" ? reste : s.d;
  const seq = (g: Formule[], d: Formule[]): Seq => ({ g, d });
  if (phi.t === "un" && phi.op === "non") return cote === "g" ? { regle: "¬G", premisses: [seq(G, [...D, phi.f])] } : { regle: "¬D", premisses: [seq([...G, phi.f], D)] };
  if (phi.t !== "bin") return null;
  const { g: A, d: B } = phi;
  switch (phi.op) {
    case "et":
      return cote === "g" ? { regle: "∧G", premisses: [seq([...G, A, B], D)] } : { regle: "∧D", premisses: [seq(G, [...D, A]), seq(G, [...D, B])] };
    case "ou":
      return cote === "g" ? { regle: "∨G", premisses: [seq([...G, A], D), seq([...G, B], D)] } : { regle: "∨D", premisses: [seq(G, [...D, A, B])] };
    case "imp":
      return cote === "g" ? { regle: "→G", premisses: [seq(G, [...D, A]), seq([...G, B], D)] } : { regle: "→D", premisses: [seq([...G, A], [...D, B])] };
    case "eq":
      return cote === "g"
        ? { regle: "↔G", premisses: [seq([...G, A, B], D), seq(G, [...D, A, B])] }
        : { regle: "↔D", premisses: [seq([...G, A], [...D, B]), seq([...G, B], [...D, A])] };
    case "xor":
      return premisses({ g: cote === "g" ? [...G, non({ t: "bin", op: "eq", g: A, d: B })] : G, d: cote === "d" ? [...D, non({ t: "bin", op: "eq", g: A, d: B })] : D }, cote, (cote === "g" ? G : D).length);
    case "nand":
      return premisses({ g: cote === "g" ? [...G, non({ t: "bin", op: "et", g: A, d: B })] : G, d: cote === "d" ? [...D, non({ t: "bin", op: "et", g: A, d: B })] : D }, cote, (cote === "g" ? G : D).length);
    case "nor":
      return premisses({ g: cote === "g" ? [...G, non({ t: "bin", op: "ou", g: A, d: B })] : G, d: cote === "d" ? [...D, non({ t: "bin", op: "ou", g: A, d: B })] : D }, cote, (cote === "g" ? G : D).length);
  }
  return null;
}

/** La preuve automatique (propositionnelle) : toujours une réponse. */
export function prouverSequent(s: Seq): { valide: boolean; preuve: NoeudSequent; contreExemple?: Record<string, boolean> } {
  let contre: Record<string, boolean> | undefined;
  const construire = (q: Seq): NoeudSequent => {
    if (estAxiome(q)) return { seq: q, regle: "axiome", enfants: [] };
    // Règles à une prémisse d'abord (elles n'élargissent pas l'arbre).
    const candidats: { cote: "g" | "d"; i: number }[] = [];
    q.g.forEach((x, i) => x.t !== "atome" && x.t !== "meta" && x.t !== "vrai" && x.t !== "faux" && candidats.push({ cote: "g", i }));
    q.d.forEach((x, i) => x.t !== "atome" && x.t !== "meta" && x.t !== "vrai" && x.t !== "faux" && candidats.push({ cote: "d", i }));
    if (candidats.length === 0) {
      if (!contre) {
        contre = {};
        for (const x of atomes(...q.g, ...q.d)) contre[x] = q.g.some((y) => y.t === "atome" && y.nom === x);
      }
      return { seq: q, enfants: [] };
    }
    let choix = candidats[0];
    let r = premisses(q, choix.cote, choix.i)!;
    for (const c of candidats) {
      const essai = premisses(q, c.cote, c.i);
      if (essai && essai.premisses.length === 1) {
        choix = c;
        r = essai;
        break;
      }
    }
    return { seq: q, regle: r.regle, principale: choix, enfants: r.premisses.map(construire) };
  };
  const preuve = construire(s);
  return { valide: !contre, preuve, contreExemple: contre };
}

/** Le séquent de la question est-il bien prouvé par cet arbre ? Chaque pas est vérifié. */
export function verifierArbre(n: NoeudSequent): { ok: boolean; message?: string } {
  if (n.regle === "axiome") return estAxiome(n.seq) ? { ok: true } : { ok: false, message: `${ecrireSeq(n.seq)} n'est pas un axiome : aucune formule n'est des deux côtés.` };
  if (!n.principale) return { ok: false, message: `${ecrireSeq(n.seq)} n'est ni un axiome ni développé.` };
  const r = premisses(n.seq, n.principale.cote, n.principale.i);
  if (!r) return { ok: false, message: "Cette formule ne se décompose pas." };
  const memes = (a: Seq, b: Seq) => multisetEgal(a.g, b.g) && multisetEgal(a.d, b.d);
  if (r.premisses.length !== n.enfants.length || !r.premisses.every((p, k) => memes(p, n.enfants[k].seq)))
    return { ok: false, message: `La règle ${r.regle} donne ${r.premisses.map(ecrireSeq).join(" et ")}.` };
  for (const e of n.enfants) {
    const v = verifierArbre(e);
    if (!v.ok) return v;
  }
  return { ok: true };
}

function multisetEgal(a: Formule[], b: Formule[]): boolean {
  if (a.length !== b.length) return false;
  const reste = [...b];
  for (const x of a) {
    const k = reste.findIndex((y) => memeFormule(x, y));
    if (k < 0) return false;
    reste.splice(k, 1);
  }
  return true;
}
