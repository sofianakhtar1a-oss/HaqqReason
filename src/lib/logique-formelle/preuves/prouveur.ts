/*
 * Le prouveur automatique du premier ordre (avec identité) : une méthode des arbres menée en profondeur, branche
 * par branche, avec des structures rapides (littéraux indexés, clôture par congruence pour l'identité).
 *
 * Il répond « insatisfiable » (toutes les branches se ferment : c'est une preuve), « satisfiable » (une branche
 * s'achève ouverte : elle décrit un modèle) ou « inconnu » (le budget est épuisé, ce qui arrive quand le seul
 * modèle est infini). Il sert à juger les réponses ; l'arbre interactif des exercices est dans tableaux.ts.
 */
import { type Formule, memeTerme, type Terme } from "../syntaxe/ast";
import { ecrire, ecrireTerme } from "../syntaxe/ecrire";
import { constantes, termesClos } from "../syntaxe/outils";
import { Congruence, decomposition, instancier } from "./tableaux";

class BudgetEpuise extends Error {}

type Gamma = { f: Formule; faits: Set<string> };

type Branche = {
  /** Les littéraux, par leur texte. */
  positifs: Map<string, Formule>;
  negatifs: Map<string, Formule>;
  /** Formules à développer (α, β, δ, ou littéraux à ranger). */
  file: Formule[];
  gammas: Gamma[];
  termes: Terme[];
  /** Constantes déjà employées (pour les noms nouveaux). */
  noms: Set<string>;
  egalites: Formule[];
};

const NOMS = ["a", "b", "c", "d", "e", "k", "m", "n", "s", "t"];

export type VerdictProuveur = "insatisfiable" | "satisfiable" | "inconnu";

export function prouveur(depart: Formule[], budget = 20000, delaiMs = 4000): VerdictProuveur {
  let pas = 0;
  // Une limite de temps en plus du nombre de pas : avec l'identité et des fonctions, un pas peut coûter cher.
  const echeance = Date.now() + delaiMs;
  const noms = new Set<string>();
  depart.forEach((f) => constantes(f).forEach((c) => noms.add(c)));
  const termes: Terme[] = [];
  for (const f of depart) for (const t of termesClos(f)) if (!termes.some((u) => memeTerme(u, t))) termes.push(t);
  const initiale: Branche = { positifs: new Map(), negatifs: new Map(), file: [...depart], gammas: [], termes, noms, egalites: [] };
  try {
    return fermer(initiale) ? "insatisfiable" : "satisfiable";
  } catch (e) {
    if (e instanceof BudgetEpuise) return "inconnu";
    throw e;
  }

  function cloner(b: Branche): Branche {
    return {
      positifs: new Map(b.positifs),
      negatifs: new Map(b.negatifs),
      file: [...b.file],
      gammas: b.gammas.map((g) => ({ f: g.f, faits: new Set(g.faits) })),
      termes: [...b.termes],
      noms: new Set(b.noms),
      egalites: [...b.egalites],
    };
  }

  function nouveauNom(b: Branche): Terme {
    for (const n of NOMS) if (!b.noms.has(n)) {
      b.noms.add(n);
      return { t: "cst", nom: n };
    }
    for (let i = 1; ; i++) {
      const n = `c${i}`;
      if (!b.noms.has(n)) {
        b.noms.add(n);
        return { t: "cst", nom: n };
      }
    }
  }

  function ajouterTermes(b: Branche, f: Formule) {
    for (const t of termesClos(f)) if (!b.termes.some((u) => memeTerme(u, t))) b.termes.push(t);
  }

  /** La clé d'un littéral : les deux côtés d'une identité sont rangés dans un ordre fixe (a = c et c = a se confondent). */
  function cleDe(f: Formule): string {
    if (f.t === "egal") {
      const g = ecrireTerme(f.g);
      const d = ecrireTerme(f.d);
      return g <= d ? `${g} = ${d}` : `${d} = ${g}`;
    }
    return ecrire(f);
  }

  /** Enlève les doubles négations en tête. */
  function sansDoubleNegation(f: Formule): Formule {
    let g = f;
    while (g.t === "un" && g.op === "non" && g.f.t === "un" && g.f.op === "non") g = g.f.f;
    return g;
  }

  /** Range un littéral ; vrai si la branche se ferme. */
  function ranger(b: Branche, f: Formule): boolean {
    if (f.t === "faux") return true;
    if (f.t === "vrai") return false;
    if (f.t === "un" && f.op === "non" && f.f.t === "vrai") return true;
    if (f.t === "un" && f.op === "non" && f.f.t === "faux") return false;
    const nie = f.t === "un" && f.op === "non";
    const coeur = nie ? (f as { f: Formule }).f : f;
    const cle = cleDe(coeur);
    if (nie) {
      if (b.positifs.has(cle)) return true;
      if (coeur.t === "egal" && memeTerme(coeur.g, coeur.d)) return true;
      b.negatifs.set(cle, coeur);
    } else {
      if (b.negatifs.has(cle)) return true;
      b.positifs.set(cle, coeur);
      if (coeur.t === "egal") b.egalites.push(coeur);
    }
    ajouterTermes(b, coeur);
    if (b.egalites.length > 0 && (coeur.t === "egal" || coeur.t === "pred")) return contradictionParIdentite(b);
    return false;
  }

  function contradictionParIdentite(b: Branche): boolean {
    const c = new Congruence();
    for (const e of b.egalites) if (e.t === "egal") c.unir(e.g, e.d);
    for (const n of b.negatifs.values()) {
      if (n.t === "egal" && c.meme(n.g, n.d)) return true;
      if (n.t === "pred") {
        for (const p of b.positifs.values()) {
          if (p.t === "pred" && p.nom === n.nom && p.args.length === n.args.length && p.args.every((a, k) => c.meme(a, n.args[k]))) return true;
        }
      }
    }
    return false;
  }

  /** Une formule toujours vraie, qui n'apprend rien : t = t, ⊤, ¬⊥. */
  function evidente(f0: Formule): boolean {
    const f = sansDoubleNegation(f0);
    if (f.t === "vrai") return true;
    if (f.t === "egal" && memeTerme(f.g, f.d)) return true;
    if (f.t === "un" && f.op === "non" && f.f.t === "faux") return true;
    return false;
  }

  /** Ajouter cette formule fermerait-il la branche tout de suite (sa négation y est déjà) ? */
  function fermeAussitot(b: Branche, f0: Formule): boolean {
    const f = sansDoubleNegation(f0);
    if (f.t === "faux") return true;
    if (f.t === "un" && f.op === "non") {
      const c = f.f;
      if (c.t === "vrai") return true;
      if (c.t === "egal" && memeTerme(c.g, c.d)) return true;
      if (c.t === "pred" || c.t === "egal" || c.t === "atome") return b.positifs.has(cleDe(c));
      return false;
    }
    if (f.t === "pred" || f.t === "egal" || f.t === "atome") return b.negatifs.has(cleDe(f));
    return false;
  }

  function fermer(b: Branche): boolean {
    for (;;) {
      if (++pas > budget || (pas % 16 === 0 && Date.now() > echeance)) throw new BudgetEpuise();
      // α, δ et littéraux d'abord.
      const k = b.file.findIndex((f) => {
        const d = decomposition(f);
        return d.type !== "beta";
      });
      if (k >= 0) {
        const f = b.file.splice(k, 1)[0];
        const d = decomposition(f);
        if (d.type === "litteral") {
          if (ranger(b, f)) return true;
        } else if (d.type === "alpha") b.file.push(...d.branches[0]);
        else if (d.type === "delta") {
          const t = nouveauNom(b);
          b.termes.push(t);
          b.file.push(instancier(d, t));
        } else if (d.type === "gamma") b.gammas.push({ f, faits: new Set() });
        continue;
      }
      // β : d'abord celles dont presque tous les cas se ferment aussitôt ; on écarte celles qui n'apprennent rien.
      let meilleure = -1;
      let restants: Formule[][] = [];
      for (let i = 0; i < b.file.length; i++) {
        const d = decomposition(b.file[i]);
        if (d.type !== "beta") continue;
        if (d.branches.some((br) => br.every(evidente))) {
          // Un cas toujours vrai : la disjonction est valide et n'apporte rien.
          b.file.splice(i, 1);
          i--;
          continue;
        }
        const ouverts = d.branches.filter((br) => !br.some((x) => fermeAussitot(b, x)));
        if (meilleure < 0 || ouverts.length < restants.length) {
          meilleure = i;
          restants = ouverts;
          if (ouverts.length <= 1) break;
        }
      }
      if (meilleure >= 0) {
        b.file.splice(meilleure, 1);
        if (restants.length === 0) return true;
        if (restants.length === 1) {
          b.file.push(...restants[0]);
          continue;
        }
        for (const branche of restants) {
          const c = cloner(b);
          c.file.push(...branche);
          if (!fermer(c)) return false;
        }
        return true;
      }
      // γ : instancier avec les termes pas encore employés.
      if (b.termes.length === 0) b.termes.push(nouveauNom(b));
      let nouveau = false;
      for (const g of b.gammas) {
        const d = decomposition(g.f);
        if (d.type !== "gamma") continue;
        for (const t of [...b.termes]) {
          const cle = ecrireTerme(t);
          if (g.faits.has(cle)) continue;
          g.faits.add(cle);
          b.file.push(instancier(d, t));
          nouveau = true;
        }
      }
      if (!nouveau) return false;
    }
  }
}
