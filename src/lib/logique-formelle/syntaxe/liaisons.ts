/*
 * Les occurrences de variables d'une formule du premier ordre, dans l'ordre où elles s'écrivent : pour chacune, si
 * elle est libre ou liée, et par quel quantificateur. Sert aux exercices « libre ou liée ? » et au schéma des
 * liaisons du cours (on touche un quantificateur, ses variables s'éclairent).
 */
import type { Chemin, Formule, Terme } from "./ast";

export type OccurrenceVariable = {
  nom: string;
  libre: boolean;
  /** Le chemin du quantificateur qui lie cette occurrence (null si elle est libre). */
  lieur: Chemin | null;
};

/** Les occurrences des variables d'individus dans les termes, de gauche à droite (pas celles qui suivent ∀ ou ∃). */
export function occurrencesVariables(f: Formule): OccurrenceVariable[] {
  const sortie: OccurrenceVariable[] = [];
  const terme = (t: Terme, env: Map<string, Chemin>) => {
    if (t.t === "var") {
      const lieur = env.get(t.nom) ?? null;
      sortie.push({ nom: t.nom, libre: lieur === null, lieur });
    } else if (t.t === "fn") t.args.forEach((a) => terme(a, env));
  };
  const formule = (g: Formule, chemin: Chemin, env: Map<string, Chemin>) => {
    switch (g.t) {
      case "pred":
        g.args.forEach((a) => terme(a, env));
        return;
      case "egal":
        terme(g.g, env);
        terme(g.d, env);
        return;
      case "meta":
        g.args?.forEach((a) => terme(a, env));
        return;
      case "un":
        formule(g.f, [...chemin, 0], env);
        return;
      case "bin":
        formule(g.g, [...chemin, 0], env);
        formule(g.d, [...chemin, 1], env);
        return;
      case "quant": {
        const suite = new Map(env);
        suite.set(g.v, chemin);
        formule(g.f, [...chemin, 0], suite);
        return;
      }
      case "prog":
        formule(g.f, [...chemin, 0], env);
        return;
      case "annonce":
        formule(g.a, [...chemin, 0], env);
        formule(g.f, [...chemin, 1], env);
        return;
      default:
        return;
    }
  };
  formule(f, [], new Map());
  return sortie;
}

/** Le quantificateur qui se trouve au chemin donné. */
export function quantificateurAu(f: Formule, chemin: Chemin): Extract<Formule, { t: "quant" }> | null {
  let g: Formule = f;
  for (const i of chemin) {
    if (g.t === "un" || g.t === "quant" || g.t === "prog") g = g.f;
    else if (g.t === "bin") g = i === 0 ? g.g : g.d;
    else if (g.t === "annonce") g = i === 0 ? g.a : g.f;
    else return null;
  }
  return g.t === "quant" ? g : null;
}
