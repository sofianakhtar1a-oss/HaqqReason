/*
 * Les exercices d'argumentation abstraite (Dung) et de logique de description ALC : extensions d'une sémantique,
 * propriétés d'un ensemble d'arguments, étiquetages in / out / undec, acceptation crédule et sceptique ; satisfiabilité
 * d'un concept (avec modèle de l'élève), subsomption, extension d'un concept dans un modèle. Tout est calculé par les
 * moteurs `semantique/argumentation` et `semantique/description`, et chaque verdict est expliqué en français.
 */
import {
  accepteCredule,
  accepteSceptique,
  admissible,
  attaquants,
  attaquesParEnsemble,
  complet,
  type Cadre,
  defend,
  type Etiquetage,
  type Etiquette,
  etiquetageDepuisExtension,
  etiquetagesComplets,
  expliquerDefense,
  expliquerEchec,
  extensionDeBase,
  extensions,
  extensionsAdmissibles,
  extensionsPreferees,
  extensionsStables,
  fonctionCaracteristique,
  premierConflit,
  sansConflit,
  type Semantique,
  verifierCadre,
  verifierEtiquetageComplet,
} from "../semantique/argumentation";
import {
  type Concept,
  decrireModele,
  definitionViolee,
  deplier,
  ecrireConcept,
  ecrireDefinition,
  extensionConcept,
  lireConcept,
  lireDefinition,
  type Modele,
  satisfaitConcept,
  satisfiable,
  subsume,
  type TBox,
  verifierModele,
  verifierTBox,
} from "../semantique/description";
import type { Verdict } from "./corriger";

export type { Cadre, Etiquetage, Etiquette, Modele, Semantique };

/* ====================================================================== */
/* ===========================  Dung  =================================== */
/* ====================================================================== */

export const SEMANTIQUES: Semantique[] = ["complete", "base", "preferee", "stable", "semi-stable"];

/** L'adjectif de la sémantique : « une extension complète », « l'extension de base »… */
export const NOMS_SEMANTIQUE: Record<Semantique, string> = { complete: "complète", base: "de base", preferee: "préférée", stable: "stable", "semi-stable": "semi-stable" };

/** Le nom court d'une sémantique, pour un bouton. */
export const TITRES_SEMANTIQUE: Record<Semantique, string> = { complete: "Complète", base: "De base", preferee: "Préférée", stable: "Stable", "semi-stable": "Semi-stable" };

/** Ce qui définit une extension de la sémantique, en une phrase. */
export const DEFINITION_SEMANTIQUE: Record<Semantique, string> = {
  complete: "un ensemble sans conflit qui contient exactement les arguments qu'il défend",
  base: "la plus petite extension complète : on part de l'ensemble vide et on ajoute ce qui est défendu, jusqu'au point fixe",
  preferee: "un ensemble admissible maximal pour l'inclusion",
  stable: "un ensemble sans conflit qui attaque tous les arguments qui ne sont pas dedans",
  "semi-stable": "un ensemble admissible dont l'ensemble « dedans ou attaqué » est maximal",
};

export const ecrireEnsemble = (e: string[]) => (e.length ? `{${e.join(", ")}}` : "∅");
const ordonner = (c: Cadre, e: string[]) => c.arguments.filter((a) => e.includes(a));
const meme = (c: Cadre, a: string[], b: string[]) => ordonner(c, a).join("\u0000") === ordonner(c, b).join("\u0000");
const contient = (grand: string[], petit: string[]) => petit.every((a) => grand.includes(a));
const et = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} et ${xs[xs.length - 1]}`);

/** Un cadre bien formé (lève une erreur claire sinon). */
export function cadreSur(c: Cadre): Cadre {
  const err = verifierCadre(c);
  if (err) throw new Error(err);
  return c;
}

function verifierEnsemble(c: Cadre, e: string[]) {
  for (const a of e) if (!c.arguments.includes(a)) throw new Error(`L'argument ${a} n'est pas dans le cadre.`);
}

const etendue = (c: Cadre, e: string[]) => ordonner(c, [...e, ...attaquesParEnsemble(c, e)]);

/** Un argument hors de E que E n'attaque pas (il empêche E d'être stable), s'il y en a un. */
const laisseDehors = (c: Cadre, e: string[]) => {
  const atq = attaquesParEnsemble(c, e);
  return c.arguments.find((a) => !e.includes(a) && !atq.includes(a)) ?? null;
};

/** Pourquoi cet argument est défendu par E (une phrase). */
function phraseDefense(c: Cadre, e: string[], a: string): string {
  const d = expliquerDefense(c, e, a);
  if (d.length === 0) return `${a} n'a pas d'attaquant`;
  return `${a} est défendu (${d.map((x) => `${x.attaquant} est attaqué par ${x.defenseur}`).join(", ")})`;
}

/* ---------- Extensions d'une sémantique ---------- */

/** Pourquoi un ensemble n'est pas une extension de la sémantique (une phrase), ou null s'il en est une. */
export function expliquerNonExtension(c: Cadre, e: string[], s: Semantique): string | null {
  const E = ecrireEnsemble(ordonner(c, e));
  const conflit = premierConflit(c, e);
  if (s === "stable") {
    if (conflit) return `${E} n'est pas sans conflit : ${conflit[0]} attaque ${conflit[1]}${conflit[0] === conflit[1] ? " (il s'attaque lui-même)" : ""}, et les deux sont dans l'ensemble.`;
    const x = laisseDehors(c, e);
    return x === null ? null : `${E} n'est pas stable : ${x} n'est pas dans l'ensemble et l'ensemble ne l'attaque pas.`;
  }
  const echec = expliquerEchec(c, e, s !== "preferee" && s !== "semi-stable");
  if (echec) return echec;
  switch (s) {
    case "complete":
      return null;
    case "base": {
      const b = extensionDeBase(c).extension;
      return meme(c, b, e) ? null : `${E} est complet, mais ce n'est pas l'extension de base : celle-ci est la plus petite extension complète, ${ecrireEnsemble(b)}.`;
    }
    case "preferee": {
      const plus = extensionsAdmissibles(c).find((x) => x.length > e.length && contient(x, e));
      return plus ? `${E} est admissible mais pas maximal : ${ecrireEnsemble(plus)} est admissible et le contient strictement.` : null;
    }
    case "semi-stable": {
      const r = etendue(c, e);
      const mieux = extensionsAdmissibles(c).find((x) => {
        const rx = etendue(c, x);
        return rx.length > r.length && contient(rx, r);
      });
      return mieux ? `${E} est admissible mais son étendue (les arguments dedans ou attaqués : ${ecrireEnsemble(r)}) n'est pas maximale : ${ecrireEnsemble(mieux)} est admissible et couvre ${ecrireEnsemble(etendue(c, mieux))}.` : null;
    }
  }
}

/** Pourquoi il n'y a aucune extension stable : chaque extension préférée laisse un argument de côté. */
export function expliquerAbsenceStable(c: Cadre): string[] {
  const phrases = extensionsPreferees(c).map((e) => {
    const x = laisseDehors(c, e);
    return `${ecrireEnsemble(e)} (préférée) laisse ${x} dehors sans l'attaquer.`;
  });
  return ["Une extension stable est forcément une extension préférée qui attaque tout ce qui est dehors. Or :", ...phrases];
}

/** Pourquoi cet ensemble EST une extension de la sémantique (phrases). */
export function expliquerExtension(c: Cadre, e: string[], s: Semantique): string[] {
  const E = ecrireEnsemble(ordonner(c, e));
  const defenses = e.length ? e.map((a) => phraseDefense(c, e, a)).join(" ; ") : "";
  switch (s) {
    case "complete": {
      const ext = e.length ? `${E} est sans conflit` : `${E} est sans conflit (il est vide)`;
      return [`${ext} et il contient exactement ce qu'il défend, F(${E}) = ${ecrireEnsemble(fonctionCaracteristique(c, e))}${defenses ? ` : ${defenses}` : ""}.`];
    }
    case "base":
      return extensionDeBase(c).etapes;
    case "preferee":
      return [`${E} est admissible${defenses ? ` (${defenses})` : ""}, et aucun ensemble admissible plus grand ne le contient.`];
    case "stable":
      return [`${E} est sans conflit, et chaque argument qui n'y est pas est attaqué par l'ensemble${c.arguments.some((a) => !e.includes(a)) ? ` : ${c.arguments.filter((a) => !e.includes(a)).map((a) => `${attaquants(c, a).find((b) => e.includes(b))} attaque ${a}`).join(", ")}` : ""}.`];
    case "semi-stable":
      return [`${E} est admissible, et son étendue ${ecrireEnsemble(etendue(c, e))} (les arguments dedans ou attaqués) est maximale parmi les ensembles admissibles.`];
  }
}

/** La bonne réponse en une ligne : « {a, c} », « {a} ou {b} », « aucune extension ». */
export function reponseDung(c: Cadre, s: Semantique): string {
  const ex = extensions(c, s);
  return ex.length ? ex.map(ecrireEnsemble).join(" ou ") : `aucune extension ${NOMS_SEMANTIQUE[s]}`;
}

/**
 * Toucher les arguments d'une extension. `choisi` : l'ensemble de l'élève, ou null s'il dit qu'il n'y en a aucune.
 * Pour la sémantique de base, c'est l'unique extension ; pour les autres, n'importe laquelle est acceptée.
 */
export function corrigerDung(c: Cadre, s: Semantique, choisi: string[] | null): Verdict & { fautifs: string[] } {
  cadreSur(c);
  const ex = extensions(c, s);
  const attendu = reponseDung(c, s);
  const nom = NOMS_SEMANTIQUE[s];
  if (choisi === null) {
    if (ex.length === 0) return { juste: true, message: `Juste : ce cadre n'a aucune extension ${nom}.`, details: expliquerAbsenceStable(c), attendu, fautifs: [] };
    return { juste: false, message: `Non : ce cadre a ${ex.length > 1 ? "des extensions" : "une extension"} ${nom}${ex.length > 1 ? "s" : ""}.`, details: [`Par exemple ${ecrireEnsemble(ex[0])}.`, ...expliquerExtension(c, ex[0], s)], attendu, fautifs: [] };
  }
  verifierEnsemble(c, choisi);
  const E = ordonner(c, choisi);
  if (ex.some((x) => meme(c, x, E))) {
    const autres = ex.filter((x) => !meme(c, x, E));
    return {
      juste: true,
      message: `Juste : ${ecrireEnsemble(E)} est ${s === "base" ? "l'extension de base" : `une extension ${nom}`}.`,
      details: [...expliquerExtension(c, E, s), ...(autres.length ? [`Les autres extensions ${nom}s : ${autres.map(ecrireEnsemble).join(", ")}.`] : [])],
      attendu,
      fautifs: [],
    };
  }
  const pourquoi = expliquerNonExtension(c, E, s);
  const details: string[] = [];
  if (pourquoi) details.push(pourquoi);
  if (ex.length === 0) details.push(...expliquerAbsenceStable(c));
  else {
    details.push(`${ex.length > 1 ? "Une bonne réponse" : "La bonne réponse"} : ${attendu}.`);
    if (s === "base") details.push(...extensionDeBase(c).etapes);
  }
  // Les arguments mis en cause : ceux qui forment le conflit, ou l'argument non défendu / oublié.
  const fautifs: string[] = [];
  const conflit = premierConflit(c, E);
  if (conflit) fautifs.push(conflit[0], conflit[1]);
  else {
    const nonDefendu = E.find((a) => !defend(c, E, a));
    if (nonDefendu) fautifs.push(nonDefendu);
    const oubli = fonctionCaracteristique(c, E).find((a) => !E.includes(a));
    if (oubli && s !== "stable" && s !== "preferee" && s !== "semi-stable") fautifs.push(oubli);
  }
  return { juste: false, message: ex.length === 0 ? `Non : ${ecrireEnsemble(E)} n'est pas une extension ${nom}, et il n'y en a aucune.` : `Non : ${ecrireEnsemble(E)} n'est pas ${s === "base" ? "l'extension de base" : `une extension ${nom}`}.`, details, attendu, fautifs };
}

/* ---------- Les propriétés d'un ensemble ---------- */

export type ProprieteEnsemble = "sans-conflit" | "admissible" | "complet" | "prefere" | "stable";
export const PROPRIETES_ENSEMBLE: ProprieteEnsemble[] = ["sans-conflit", "admissible", "complet", "prefere", "stable"];
export const NOMS_PROPRIETE_ENSEMBLE: Record<ProprieteEnsemble, string> = { "sans-conflit": "Sans conflit", admissible: "Admissible", complet: "Complet", prefere: "Préféré", stable: "Stable" };

export function aPropriete(c: Cadre, e: string[], p: ProprieteEnsemble): boolean {
  switch (p) {
    case "sans-conflit":
      return sansConflit(c, e);
    case "admissible":
      return admissible(c, e);
    case "complet":
      return complet(c, e);
    case "prefere":
      return extensionsPreferees(c).some((x) => meme(c, x, e));
    case "stable":
      return extensionsStables(c).some((x) => meme(c, x, e));
  }
}

/** Pourquoi l'ensemble a ou n'a pas la propriété (une phrase). */
export function expliquerPropriete(c: Cadre, e: string[], p: ProprieteEnsemble): string {
  const E = ecrireEnsemble(ordonner(c, e));
  const conflit = premierConflit(c, e);
  const vrai = aPropriete(c, e, p);
  const manque = (nom: string) => `${E} n'est pas ${nom} : il n'est pas sans conflit (${conflit![0]} attaque ${conflit![1]}).`;
  switch (p) {
    case "sans-conflit":
      return vrai ? (e.length ? `Aucune attaque n'a ses deux extrémités dans ${E}.` : "L'ensemble vide est toujours sans conflit.") : `${conflit![0]} attaque ${conflit![1]}${conflit![0] === conflit![1] ? " (il s'attaque lui-même)" : ""}, et les deux sont dans ${E}.`;
    case "admissible":
      if (conflit) return manque("admissible");
      return vrai ? (e.length ? `${E} est sans conflit et il défend chacun de ses membres : ${e.map((a) => phraseDefense(c, e, a)).join(" ; ")}.` : "L'ensemble vide est admissible : il est sans conflit et n'a aucun membre à défendre.") : (expliquerEchec(c, e) ?? "");
    case "complet": {
      if (conflit) return manque("complet");
      const echec = expliquerEchec(c, e, true);
      return vrai ? `${E} est admissible et contient tout ce qu'il défend : F(${E}) = ${ecrireEnsemble(fonctionCaracteristique(c, e))} = ${E}.` : (echec ?? "");
    }
    case "prefere": {
      if (!admissible(c, e)) return `${E} n'est pas préféré : il n'est même pas admissible. ${expliquerEchec(c, e) ?? ""}`.trim();
      const plus = extensionsAdmissibles(c).find((x) => x.length > e.length && contient(x, e));
      return vrai ? `${E} est admissible, et aucun ensemble admissible plus grand ne le contient.` : `${E} est admissible mais pas maximal : ${ecrireEnsemble(plus ?? [])} est admissible et le contient strictement.`;
    }
    case "stable": {
      if (conflit) return manque("stable");
      const x = laisseDehors(c, e);
      return vrai ? `${E} est sans conflit, et chaque argument hors de l'ensemble est attaqué par lui.` : `${E} n'est pas stable : ${x} n'est pas dans l'ensemble et l'ensemble ne l'attaque pas.`;
    }
  }
}

export function proprietesDe(c: Cadre, e: string[]): ProprieteEnsemble[] {
  verifierEnsemble(c, e);
  return PROPRIETES_ENSEMBLE.filter((p) => aPropriete(c, e, p));
}

export function corrigerEnsemble(c: Cadre, e: string[], choisies: Set<ProprieteEnsemble>): Verdict & { erreurs: ProprieteEnsemble[] } {
  cadreSur(c);
  verifierEnsemble(c, e);
  const E = ecrireEnsemble(ordonner(c, e));
  const vraies = proprietesDe(c, e);
  const erreurs = PROPRIETES_ENSEMBLE.filter((p) => vraies.includes(p) !== choisies.has(p));
  const dit = vraies.length ? vraies.map((p) => NOMS_PROPRIETE_ENSEMBLE[p].toLowerCase()).join(", ") : "aucune de ces propriétés";
  const ligne = (p: ProprieteEnsemble) => `${NOMS_PROPRIETE_ENSEMBLE[p]} : ${aPropriete(c, e, p) ? "oui" : "non"}. ${expliquerPropriete(c, e, p)}`;
  if (erreurs.length === 0) return { juste: true, message: vraies.length ? `Juste : ${E} est ${dit}.` : `Juste : ${E} n'a aucune de ces propriétés.`, details: PROPRIETES_ENSEMBLE.map(ligne), attendu: vraies.length ? dit : "aucune", erreurs };
  const oublies = erreurs.filter((p) => vraies.includes(p));
  const trop = erreurs.filter((p) => !vraies.includes(p));
  const morceaux = [
    ...(oublies.length ? [`tu as oublié ${et(oublies.map((p) => NOMS_PROPRIETE_ENSEMBLE[p].toLowerCase()))}`] : []),
    ...(trop.length ? [`tu as coché à tort ${et(trop.map((p) => NOMS_PROPRIETE_ENSEMBLE[p].toLowerCase()))}`] : []),
  ];
  return { juste: false, message: `Pas tout à fait : ${morceaux.join(" ; ")}.`, details: erreurs.map(ligne), attendu: vraies.length ? dit : "aucune", erreurs };
}

/* ---------- Étiquetages ---------- */

export const NOMS_ETIQUETTE: Record<Etiquette, string> = { in: "in", out: "out", undec: "undec" };
export const ETIQUETTES: Etiquette[] = ["in", "out", "undec"];

/** Pourquoi, dans l'étiquetage L (supposé complet), l'argument a porte son étiquette. */
export function expliquerEtiquette(c: Cadre, L: Etiquetage, a: string): string {
  const atts = attaquants(c, a);
  switch (L[a]) {
    case "in":
      return atts.length === 0 ? `${a} est in : personne ne l'attaque.` : `${a} est in : tous ses attaquants (${atts.join(", ")}) sont out.`;
    case "out": {
      const b = atts.find((x) => L[x] === "in");
      return `${a} est out : ${b} l'attaque et ${b} est in.`;
    }
    default: {
      const flous = atts.filter((x) => L[x] === "undec");
      return `${a} est undec : aucun de ses attaquants n'est in, mais ${flous.length ? `${et(flous)} ne ${flous.length > 1 ? "sont" : "est"} pas out` : "certains ne sont pas out"} (on ne peut ni l'accepter ni le rejeter).`;
    }
  }
}

/** L'étiquetage de base : in = extension de base, out = attaqués par elle, undec = le reste. */
export function etiquetageDeBase(c: Cadre): Etiquetage {
  return etiquetageDepuisExtension(c, extensionDeBase(c).extension);
}

/** Les étiquetages complets du cadre (un par extension complète). */
export const etiquetagesAttendus = (c: Cadre): Etiquetage[] => etiquetagesComplets(c);

/** Les arguments dont l'étiquette ne respecte pas la règle de Caminada, compte tenu des autres (étiquetage total). */
function incoherents(c: Cadre, L: Etiquetage): string[] {
  return c.arguments.filter((a) => {
    const atts = attaquants(c, a);
    const attendu: Etiquette = atts.every((b) => L[b] === "out") ? "in" : atts.some((b) => L[b] === "in") ? "out" : "undec";
    return L[a] !== attendu;
  });
}

export const ecrireEtiquettes = (c: Cadre, L: Etiquetage) => c.arguments.map((a) => `${a} : ${L[a]}`).join(", ");

export function corrigerEtiquetage(c: Cadre, L: Partial<Record<string, Etiquette>>, semantique?: "base"): Verdict & { erreurs: string[] } {
  cadreSur(c);
  const sans = c.arguments.filter((a) => !L[a]);
  if (sans.length)
    return { juste: false, message: `Il reste ${sans.length} argument${sans.length > 1 ? "s" : ""} sans étiquette : ${sans.join(", ")}.`, details: [], erreurs: sans };
  const total = L as Etiquetage;
  if (semantique === "base") {
    const attendu = etiquetageDeBase(c);
    const erreurs = c.arguments.filter((a) => total[a] !== attendu[a]);
    const etapes = extensionDeBase(c).etapes;
    if (erreurs.length === 0) return { juste: true, message: "Juste : c'est l'étiquetage de base.", details: [...c.arguments.map((a) => expliquerEtiquette(c, attendu, a)), ...etapes], attendu: ecrireEtiquettes(c, attendu), erreurs };
    const details = erreurs.slice(0, 3).map((a) => `${a} : tu as mis ${total[a]}, il faut ${attendu[a]}. ${expliquerEtiquette(c, attendu, a)}`);
    if (verifierEtiquetageComplet(c, total).ok) details.push("Ton étiquetage est cohérent (complet), mais ce n'est pas celui de base : celui de base met in le moins d'arguments possible, en ne gardant que ce qui est défendu à partir de rien.");
    else details.push(...verifierEtiquetageComplet(c, total).erreurs.slice(0, 2));
    details.push(...etapes);
    return { juste: false, message: `Pas tout à fait : ${erreurs.length === 1 ? `${erreurs[0]} est mal étiqueté` : `${et(erreurs)} sont mal étiquetés`}.`, details, attendu: ecrireEtiquettes(c, attendu), erreurs };
  }
  const v = verifierEtiquetageComplet(c, total);
  const tous = etiquetagesComplets(c);
  if (v.ok) {
    const e = c.arguments.filter((a) => total[a] === "in");
    return {
      juste: true,
      message: "Juste : c'est un étiquetage complet.",
      details: [...c.arguments.map((a) => expliquerEtiquette(c, total, a)), `Il correspond à l'extension complète ${ecrireEnsemble(e)}. Ce cadre a ${tous.length} étiquetage${tous.length > 1 ? "s" : ""} complet${tous.length > 1 ? "s" : ""}.`],
      attendu: ecrireEtiquettes(c, total),
      erreurs: [],
    };
  }
  const fautifs = incoherents(c, total);
  return { juste: false, message: `Pas tout à fait : l'étiquetage n'est pas complet (${fautifs.length === 1 ? `${fautifs[0]} est mal étiqueté` : `${et(fautifs)} sont mal étiquetés`}).`, details: [...v.erreurs.slice(0, 4), "Règle : un argument est in quand tous ses attaquants sont out ; out quand un attaquant est in ; undec sinon."], attendu: tous.length ? ecrireEtiquettes(c, tous[0]) : undefined, erreurs: fautifs };
}

/* ---------- Acceptation ---------- */

export function corrigerAcceptation(c: Cadre, a: string, s: Semantique, mode: "credule" | "sceptique", reponse: boolean): Verdict {
  cadreSur(c);
  if (!c.arguments.includes(a)) throw new Error(`L'argument ${a} n'est pas dans le cadre.`);
  const ex = extensions(c, s);
  const bonne = mode === "credule" ? accepteCredule(c, a, s) : accepteSceptique(c, a, s);
  const dedans = ex.filter((x) => x.includes(a));
  const dehors = ex.filter((x) => !x.includes(a));
  const nom = NOMS_SEMANTIQUE[s];
  const details: string[] = [ex.length ? `Sémantique ${nom} : ${ex.map(ecrireEnsemble).join(", ")}.` : `Sémantique ${nom} : aucune extension.`];
  if (ex.length === 0) details.push(mode === "credule" ? `« Dans au moins une extension » est faux : il n'y en a aucune.` : `« Dans toutes les extensions » est vrai par vacuité : il n'y a aucune extension, donc aucune qui n'ait pas ${a}.`);
  else if (mode === "credule") details.push(bonne ? `${a} est dans ${ecrireEnsemble(dedans[0])} : une extension suffit pour l'accepter crédulement.` : `${a} n'est dans aucune extension : il n'est pas accepté crédulement.`);
  else details.push(bonne ? `${a} est dans chaque extension : il est accepté sceptiquement.` : `${a} manque à ${ecrireEnsemble(dehors[0])} : il n'est pas accepté sceptiquement (il faudrait qu'il soit dans toutes).`);
  const dit = mode === "credule" ? "crédulement" : "sceptiquement";
  return { juste: reponse === bonne, message: reponse === bonne ? `Juste : ${a} ${bonne ? "est" : "n'est pas"} accepté ${dit}.` : `Non : ${a} ${bonne ? "est" : "n'est pas"} accepté ${dit}.`, details, attendu: bonne ? "accepté" : "non accepté" };
}

/* ====================================================================== */
/* ===========================  ALC  ==================================== */
/* ====================================================================== */

/** Lit un concept écrit dans le contenu ; lève une erreur claire sinon. */
export function conceptDe(source: string): Concept {
  const r = lireConcept(source);
  if (!r.ok) throw new Error(`Concept illisible dans le contenu : « ${source} » (${r.erreur})`);
  return r.valeur;
}

/** Lit une TBox écrite dans le contenu (acyclique) ; lève une erreur claire sinon. */
export function tboxDe(sources: string[] = []): TBox {
  const t: TBox = sources.map((s) => {
    const r = lireDefinition(s);
    if (!r.ok) throw new Error(`Axiome illisible dans le contenu : « ${s} » (${r.erreur})`);
    return r.valeur;
  });
  const v = verifierTBox(t);
  if (!v.ok) throw new Error(v.erreur);
  return t;
}

/** Le journal du tableau sans les lignes en double, borné. */
export function condenserTrace(trace: string[], max = 10): string[] {
  const uniques = trace.filter((l, i) => trace.indexOf(l) === i);
  return uniques.length > max ? [...uniques.slice(0, max - 1), `… (${uniques.length - max + 1} autres étapes)`, uniques[uniques.length - 1]] : uniques;
}

const liste = (xs: string[]) => (xs.length ? `{${xs.join(", ")}}` : "∅");

/** Pourquoi x est (ou n'est pas) dans l'extension du concept c dans le modèle m (phrases, en descendant dans ce qui décide). */
export function expliquerAppartenance(c: Concept, m: Modele, x: string, profondeur = 3): string[] {
  const dedans = satisfaitConcept(c, m, x);
  const f = `« ${ecrireConcept(c)} »`;
  const tete = `${x} ${dedans ? "est" : "n'est pas"} dans ${f}`;
  const sortie: string[] = [];
  const descendre = (sous: Concept, y: string) => {
    if (profondeur > 1) sortie.push(...expliquerAppartenance(sous, m, y, profondeur - 1));
  };
  switch (c.t) {
    case "atome": {
      const ext = (m.concepts[c.nom] ?? []).filter((y) => m.domaine.includes(y));
      sortie.push(`${tete} : ${c.nom} = ${liste(ext)}.`);
      break;
    }
    case "top":
      sortie.push(`${tete} : ⊤ contient tout le domaine.`);
      break;
    case "bottom":
      sortie.push(`${tete} : ⊥ ne contient rien.`);
      break;
    case "non":
      sortie.push(`${tete}, car ${x} ${dedans ? "n'est pas" : "est"} dans « ${ecrireConcept(c.c)} ».`);
      descendre(c.c, x);
      break;
    case "et": {
      if (dedans) sortie.push(`${tete} : il est dans « ${ecrireConcept(c.g)} » et dans « ${ecrireConcept(c.d)} ».`);
      else {
        const rate = satisfaitConcept(c.g, m, x) ? c.d : c.g;
        sortie.push(`${tete} : il n'est pas dans « ${ecrireConcept(rate)} ».`);
        descendre(rate, x);
      }
      break;
    }
    case "ou": {
      if (dedans) {
        const bon = satisfaitConcept(c.g, m, x) ? c.g : c.d;
        sortie.push(`${tete} : il est dans « ${ecrireConcept(bon)} ».`);
        descendre(bon, x);
      } else sortie.push(`${tete} : il n'est ni dans « ${ecrireConcept(c.g)} » ni dans « ${ecrireConcept(c.d)} ».`);
      break;
    }
    case "existe": {
      const succ = (m.roles[c.role] ?? []).filter(([a]) => a === x).map(([, b]) => b);
      const bon = succ.find((y) => satisfaitConcept(c.c, m, y));
      if (dedans) {
        sortie.push(`${tete} : ${x} a un successeur par ${c.role}, ${bon}, qui est dans « ${ecrireConcept(c.c)} ».`);
        descendre(c.c, bon!);
      } else if (succ.length === 0) sortie.push(`${tete} : ${x} n'a aucun successeur par ${c.role}.`);
      else {
        sortie.push(`${tete} : ses successeurs par ${c.role} (${succ.join(", ")}) ne sont pas dans « ${ecrireConcept(c.c)} ».`);
        descendre(c.c, succ[0]);
      }
      break;
    }
    case "tout": {
      const succ = (m.roles[c.role] ?? []).filter(([a]) => a === x).map(([, b]) => b);
      const mauvais = succ.find((y) => !satisfaitConcept(c.c, m, y));
      if (dedans) sortie.push(succ.length ? `${tete} : ses successeurs par ${c.role} (${succ.join(", ")}) sont tous dans « ${ecrireConcept(c.c)} ».` : `${tete} : ${x} n'a aucun successeur par ${c.role}, donc rien ne contredit « ${ecrireConcept(c.c)} ».`);
      else {
        sortie.push(`${tete} : son successeur ${mauvais} par ${c.role} n'est pas dans « ${ecrireConcept(c.c)} ».`);
        descendre(c.c, mauvais!);
      }
      break;
    }
  }
  return sortie;
}

/** Ce que dit la TBox du concept, s'il y a lieu (le concept déplié). */
function phraseTBox(c: Concept, t: TBox): string[] {
  if (t.length === 0) return [];
  const d = deplier(c, t);
  const base = [`TBox : ${t.map(ecrireDefinition).join(" ; ")}.`];
  const depl = ecrireConcept(d);
  return depl !== ecrireConcept(c) ? [...base, `Une fois les noms définis remplacés par leur définition, le concept devient « ${depl} ».`] : base;
}

export type ReponseSat = { satisfiable: boolean; modele?: Modele; individu?: string };

/** Les éléments (concepts atomiques, rôles) dont un modèle de l'élève peut avoir besoin pour le concept et la TBox. */
export function vocabulaire(c: Concept, t: TBox): { atomes: string[]; roles: string[] } {
  const as = new Set<string>();
  const rs = new Set<string>();
  const voir = (x: Concept) => {
    switch (x.t) {
      case "atome":
        as.add(x.nom);
        break;
      case "non":
        voir(x.c);
        break;
      case "et":
      case "ou":
        voir(x.g);
        voir(x.d);
        break;
      case "existe":
      case "tout":
        rs.add(x.role);
        voir(x.c);
        break;
    }
  };
  voir(c);
  for (const d of t) {
    as.add(d.nom);
    voir(d.concept);
  }
  return { atomes: [...as], roles: [...rs] };
}

export function corrigerAlcSat(source: string, tboxSources: string[] | undefined, rep: ReponseSat): Verdict {
  const c = conceptDe(source);
  const t = tboxDe(tboxSources);
  const r = satisfiable(c, t);
  const C = `« ${ecrireConcept(c)} »`;
  if (r.verdict === "inconnu") return { juste: false, message: "Je ne parviens pas à trancher : signale-le, c'est une erreur de l'exercice.", details: [] };
  const tab = phraseTBox(c, t);
  if (r.verdict === "non") {
    const details = [...tab, `Le tableau échoue sur toutes les branches : ${r.clashs.filter((x, i, l) => l.indexOf(x) === i).join(" ")}`, ...condenserTrace(r.trace)];
    return rep.satisfiable ? { juste: false, message: `Non : ${C} est insatisfiable.`, details, attendu: "insatisfiable" } : { juste: true, message: `Juste : ${C} est insatisfiable.`, details, attendu: "insatisfiable" };
  }
  const m = r.modele!;
  const temoin = `Un modèle : ${decrireModele(m)} ; ${r.racine} est dans ${C}.`;
  if (!rep.satisfiable) return { juste: false, message: `Non : ${C} est satisfiable.`, details: [...tab, temoin, ...r.racine ? expliquerAppartenance(c, m, r.racine) : []], attendu: "satisfiable" };
  if (!rep.modele) return { juste: true, message: `Juste : ${C} est satisfiable.`, details: [...tab, temoin, ...r.racine ? expliquerAppartenance(c, m, r.racine) : []], attendu: "satisfiable" };
  // L'élève a construit un modèle : on le juge.
  const mod = rep.modele;
  const err = verifierModele(mod);
  if (err) return { juste: false, message: "Ton modèle n'est pas une interprétation valide.", details: [err], attendu: "satisfiable" };
  const viol = definitionViolee(mod, t);
  if (viol) return { juste: false, message: "Ton modèle ne respecte pas la TBox.", details: [`L'axiome « ${ecrireDefinition(viol)} » est faux dans ton modèle : ${viol.genre === "equiv" ? "les deux côtés n'ont pas la même extension" : "l'extension de la partie gauche n'est pas incluse dans celle de la partie droite"}.`, `Ton modèle : ${decrireModele(mod)}.`], attendu: "satisfiable" };
  const x = rep.individu ?? "";
  if (!mod.domaine.includes(x)) return { juste: false, message: "Choisis l'individu qui doit être dans le concept.", details: [], attendu: "satisfiable" };
  if (!satisfaitConcept(c, mod, x)) return { juste: false, message: `Ton modèle ne convient pas : ${x} n'est pas dans ${C}.`, details: [...expliquerAppartenance(c, mod, x), temoin], attendu: "satisfiable" };
  return { juste: true, message: `Juste : ton modèle prouve que ${C} est satisfiable.`, details: [...expliquerAppartenance(c, mod, x), ...tab], attendu: "satisfiable" };
}

export function corrigerAlcSubsomption(cSource: string, dSource: string, tboxSources: string[] | undefined, reponse: boolean): Verdict {
  const c = conceptDe(cSource);
  const d = conceptDe(dSource);
  const t = tboxDe(tboxSources);
  const r = subsume(c, d, t);
  const phrase = `« ${ecrireConcept(c)} ⊑ ${ecrireConcept(d)} »`;
  if (r.verdict === "inconnu") return { juste: false, message: "Je ne parviens pas à trancher : signale-le, c'est une erreur de l'exercice.", details: [] };
  const tab = t.length ? [`TBox : ${t.map(ecrireDefinition).join(" ; ")}.`] : [];
  const regle = `C ⊑ D revient à dire que C ⊓ ¬D est insatisfiable.`;
  if (r.verdict === "oui") {
    const details = [regle, `Ici « ${ecrireConcept(c)} ⊓ ¬(${ecrireConcept(d)}) » échoue sur toutes les branches du tableau : ${r.clashs.filter((x, i, l) => l.indexOf(x) === i).join(" ")}`, ...tab, ...condenserTrace(r.trace, 8)];
    return { juste: reponse, message: reponse ? `Juste : ${phrase} est vraie.` : `Non : ${phrase} est vraie.`, details, attendu: "oui" };
  }
  const m = r.contreModele!;
  const x = r.temoin ?? m.domaine[0];
  const details = [regle, `Contre-modèle : ${decrireModele(m)}. Là, ${x} est dans « ${ecrireConcept(c)} » mais pas dans « ${ecrireConcept(d)} ».`, ...expliquerAppartenance(c, m, x, 2), ...expliquerAppartenance(d, m, x, 2), ...tab];
  return { juste: !reponse, message: !reponse ? `Juste : ${phrase} est fausse.` : `Non : ${phrase} est fausse.`, details, attendu: "non" };
}

export function corrigerAlcExtension(modele: Modele, source: string, choisis: Set<string>): Verdict & { erreurs: string[] } {
  const c = conceptDe(source);
  const err = verifierModele(modele);
  if (err) throw new Error(err);
  const ext = extensionConcept(c, modele);
  const erreurs = modele.domaine.filter((x) => ext.includes(x) !== choisis.has(x));
  const C = `« ${ecrireConcept(c)} »`;
  if (erreurs.length === 0) return { juste: true, message: ext.length ? `Juste : l'extension de ${C} est ${liste(ext)}.` : `Juste : ${C} n'a aucun élément dans ce modèle.`, details: modele.domaine.flatMap((x) => expliquerAppartenance(c, modele, x, 2)).slice(0, 6), attendu: liste(ext), erreurs };
  return {
    juste: false,
    message: `Pas tout à fait : ${erreurs.length === 1 ? `${erreurs[0]} est mal classé` : `${et(erreurs)} sont mal classés`}.`,
    details: erreurs.slice(0, 3).flatMap((x) => expliquerAppartenance(c, modele, x)),
    attendu: liste(ext),
    erreurs,
  };
}
