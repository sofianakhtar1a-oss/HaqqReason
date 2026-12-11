/*
 * Les exercices de logique libre : la validité et l'équivalence se jugent dans la sémantique à double domaine
 * (intérieur : ce qui existe ; extérieur : ce que des noms peuvent désigner sans exister), dans la variante voulue
 * (positive par défaut, comme chez Lambert).
 */
import { analyser } from "../syntaxe/analyseur";
import type { Formule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import { consequenceLibre, decrireStructureLibre, equivalentesLibre, satisfaitLibre, type VarianteLibre } from "../semantique/libre";
import type { Verdict } from "./corriger";

const NOMS: Record<VarianteLibre, string> = { positive: "positive", negative: "négative", neutre: "neutre" };

function lire(source: string): Formule {
  const r = analyser(source, "libre");
  if (!r.ok) throw new Error(`Formule illisible dans le contenu : « ${source} » (${r.erreur.message})`);
  return r.valeur;
}

export function jugementValiditeLibre(premisses: string[], conclusion: string, variante: VarianteLibre = "positive") {
  return consequenceLibre(premisses.map(lire), lire(conclusion), variante);
}

export function corrigerValiditeLibre(premisses: string[], conclusion: string, valide: boolean, variante: VarianteLibre = "positive"): Verdict {
  const j = jugementValiditeLibre(premisses, conclusion, variante);
  const dans = `en logique libre ${NOMS[variante]}`;
  if (j.verdict === "inconnu") return { juste: false, message: "Je ne parviens pas à trancher : signale-le, c'est une erreur de l'exercice.", details: [] };
  if (j.verdict === "oui")
    return valide
      ? { juste: true, message: `Juste : l'argument est valide ${dans}.`, details: ["Dans toute structure à double domaine où les prémisses sont vraies, la conclusion l'est aussi."] }
      : { juste: false, message: `Non : l'argument est valide ${dans}.`, details: ["Aucune structure, même avec des noms qui ne désignent rien d'existant, ne rend les prémisses vraies et la conclusion fausse."] };
  const M = j.contreModele!;
  const ps = premisses.map(lire);
  const c = lire(conclusion);
  const details = [
    `Contre-modèle : ${decrireStructureLibre(M)}.`,
    ...ps.filter((p) => satisfaitLibre(p, M, variante)).map((p) => `$${ecrire(p)}$ y est vraie.`),
    `$${ecrire(c)}$ y est fausse.`,
  ];
  if (M.exterieur.length || Object.values(M.constantes).some((v) => !M.interieur.includes(v))) details.push("Un nom y désigne un objet du domaine extérieur : il n'existe pas, et les quantificateurs ne le parcourent pas.");
  return valide ? { juste: false, message: `Non : l'argument n'est pas valide ${dans}.`, details } : { juste: true, message: `Juste : l'argument n'est pas valide ${dans}.`, details };
}

export function corrigerEquivalenceLibre(a: string, b: string, equivalentes: boolean, variante: VarianteLibre = "positive"): Verdict {
  const j = equivalentesLibre(lire(a), lire(b), variante);
  const dans = `en logique libre ${NOMS[variante]}`;
  if (j.verdict === "inconnu") return { juste: false, message: "Je ne parviens pas à trancher : signale-le, c'est une erreur de l'exercice.", details: [] };
  if (j.verdict === "oui")
    return equivalentes ? { juste: true, message: `Juste : elles sont équivalentes ${dans}.`, details: [] } : { juste: false, message: `Non : elles sont équivalentes ${dans}.`, details: [] };
  const details = j.contreModele ? [`Une structure qui les sépare : ${decrireStructureLibre(j.contreModele)}.`] : [];
  return equivalentes ? { juste: false, message: `Non : elles ne sont pas équivalentes ${dans}.`, details } : { juste: true, message: `Juste : elles ne sont pas équivalentes ${dans}.`, details };
}
