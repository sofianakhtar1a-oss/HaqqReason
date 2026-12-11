/*
 * La correction des exercices : le moteur calcule la bonne réponse (jamais recopiée à la main quand elle se
 * calcule), compare, et explique — pourquoi la bonne réponse est bonne, et ce qui cloche dans la réponse donnée.
 */
import type { Exercice } from "../contenu/types";
import { analyser, f as lire } from "../syntaxe/analyseur";
import { type Formule } from "../syntaxe/ast";
import { ecrire, enPolonaise, depuisPolonaise } from "../syntaxe/ecrire";
import type { LangageId } from "../syntaxe/langages";
import { connecteurPrincipal } from "../syntaxe/outils";
import {
  completFonctionnellement,
  consequence,
  dire,
  equivalentes,
  estFNC,
  estFND,
  estFNN,
  evaluer,
  statut as statutDe,
  tableDeVerite,
  type Valuation,
} from "../semantique/classique";
import { corrigerFormalisation } from "../diagnostic/formalisation";
import { jugerPreuve, type LigneDN } from "../preuves/deduction-naturelle";

export type Verdict = {
  juste: boolean;
  /** Une seule phrase : le verdict. */
  message: string;
  /** Pourquoi : la bonne réponse expliquée, et l'erreur diagnostiquée. */
  details: string[];
  /** La bonne réponse, quand on peut l'écrire. */
  attendu?: string;
};

export const langageDe = (e: Exercice): LangageId => e.l ?? "prop";

/* ---------- Les bonnes réponses, calculées ---------- */

export function tableAttendue(e: Extract<Exercice, { type: "table" }>) {
  return tableDeVerite(
    e.formules.map((x) => lire(x, langageDe(e))),
    e.colonnes ?? "finales",
  );
}

export function statutAttendu(e: Extract<Exercice, { type: "statut" }>) {
  return statutDe(lire(e.formule, langageDe(e)));
}

export function validiteAttendue(e: Extract<Exercice, { type: "validite" }>) {
  const l = langageDe(e);
  return consequence(
    e.premisses.map((p) => lire(p, l)),
    lire(e.conclusion, l),
  );
}

export function equivalenceAttendue(e: Extract<Exercice, { type: "equivalence" }>) {
  const l = langageDe(e);
  return equivalentes(lire(e.a, l), lire(e.b, l));
}

const NOMS_STATUT = { tautologie: "une tautologie", contradiction: "une contradiction", contingente: "contingente" } as const;

/* ---------- Corrections par type ---------- */

export function corrigerEvaluer(e: Extract<Exercice, { type: "evaluer" }>, valeur: boolean): Verdict {
  const phi = lire(e.formule, langageDe(e));
  const bonne = evaluer(phi, e.valuation);
  return {
    juste: valeur === bonne,
    message: valeur === bonne ? "Juste." : `Non : avec ces valeurs, la formule est ${bonne ? "vraie" : "fausse"}.`,
    details: [`Avec ${dire(e.valuation)}, ${ecrire(phi)} est ${bonne ? "vraie" : "fausse"}.`],
    attendu: bonne ? "V" : "F",
  };
}

export function corrigerStatut(e: Extract<Exercice, { type: "statut" }>, reponse: "tautologie" | "contradiction" | "contingente"): Verdict {
  const s = statutAttendu(e);
  const phi = lire(e.formule, langageDe(e));
  const details: string[] = [];
  if (s.statut === "tautologie") details.push(`${ecrire(phi)} est vraie sur toutes les lignes de sa table : c'est une tautologie.`);
  if (s.statut === "contradiction") details.push(`${ecrire(phi)} est fausse sur toutes les lignes de sa table : c'est une contradiction.`);
  if (s.statut === "contingente") details.push(`${ecrire(phi)} est vraie quand ${dire(s.vraie!)}, et fausse quand ${dire(s.fausse!)} : elle est contingente.`);
  if (reponse !== s.statut) {
    if (reponse === "tautologie" && s.fausse) details.push(`Ce n'est pas une tautologie : elle est fausse quand ${dire(s.fausse)}.`);
    if (reponse === "contradiction" && s.vraie) details.push(`Ce n'est pas une contradiction : elle est vraie quand ${dire(s.vraie)}.`);
    if (reponse === "contingente") details.push(s.statut === "tautologie" ? "Elle n'est jamais fausse : il n'y a pas de ligne qui la rende fausse." : "Elle n'est jamais vraie : aucune ligne ne la rend vraie.");
  }
  return { juste: reponse === s.statut, message: reponse === s.statut ? "Juste." : `Non : c'est ${NOMS_STATUT[s.statut]}.`, details, attendu: NOMS_STATUT[s.statut] };
}

export function corrigerValidite(e: Extract<Exercice, { type: "validite" }>, reponse: { valide: boolean; contreExemple?: Valuation }): Verdict {
  const l = langageDe(e);
  const premisses = e.premisses.map((p) => lire(p, l));
  const conclusion = lire(e.conclusion, l);
  const r = consequence(premisses, conclusion);
  if (r.valide) {
    return reponse.valide
      ? { juste: true, message: "Juste : l'argument est valide.", details: ["Il n'existe aucune ligne de la table où toutes les prémisses sont vraies et la conclusion fausse."] }
      : { juste: false, message: "Non : l'argument est valide.", details: ["Cherche une ligne où les prémisses sont vraies et la conclusion fausse : il n'y en a aucune. Dès que les prémisses sont vraies, la conclusion l'est aussi."] };
  }
  const ce = r.contreExemple!;
  if (reponse.valide)
    return {
      juste: false,
      message: "Non : l'argument n'est pas valide.",
      details: [`Contre-exemple : avec ${dire(ce)}, les prémisses sont toutes vraies et la conclusion ${ecrire(conclusion)} est fausse.`],
    };
  if (!reponse.contreExemple) return { juste: true, message: "Juste : l'argument n'est pas valide.", details: [`Un contre-exemple : ${dire(ce)}.`] };
  const v = reponse.contreExemple;
  const fausses = premisses.filter((p) => !evaluer(p, v));
  if (fausses.length > 0)
    return { juste: false, message: "L'argument n'est pas valide, mais ton contre-exemple ne convient pas.", details: [`Avec ${dire(v)}, la prémisse ${ecrire(fausses[0])} est fausse. Un contre-exemple rend toutes les prémisses vraies.`, `Un contre-exemple qui marche : ${dire(ce)}.`] };
  if (evaluer(conclusion, v))
    return { juste: false, message: "L'argument n'est pas valide, mais ton contre-exemple ne convient pas.", details: [`Avec ${dire(v)}, la conclusion est vraie. Un contre-exemple rend la conclusion fausse.`, `Un contre-exemple qui marche : ${dire(ce)}.`] };
  return { juste: true, message: "Juste : l'argument n'est pas valide, et ton contre-exemple le montre.", details: [`Avec ${dire(v)}, les prémisses sont vraies et la conclusion fausse.`] };
}

export function corrigerEquivalence(e: Extract<Exercice, { type: "equivalence" }>, reponse: { equivalentes: boolean; separation?: Valuation }): Verdict {
  const l = langageDe(e);
  const a = lire(e.a, l);
  const b = lire(e.b, l);
  const r = equivalentes(a, b);
  if (r.ok)
    return reponse.equivalentes
      ? { juste: true, message: "Juste : elles sont équivalentes.", details: [`${ecrire(a)} et ${ecrire(b)} ont la même valeur sur chaque ligne de la table.`] }
      : { juste: false, message: "Non : elles sont équivalentes.", details: [`${ecrire(a)} et ${ecrire(b)} ont la même valeur sur chaque ligne : aucune valuation ne les sépare.`] };
  const ce = r.contreExemple!;
  const va = evaluer(a, ce);
  if (reponse.equivalentes)
    return { juste: false, message: "Non : elles ne sont pas équivalentes.", details: [`Avec ${dire(ce)}, ${ecrire(a)} est ${va ? "vraie" : "fausse"} mais ${ecrire(b)} est ${va ? "fausse" : "vraie"}.`] };
  if (reponse.separation) {
    const s = reponse.separation;
    if (evaluer(a, s) === evaluer(b, s))
      return { juste: false, message: "Elles ne sont pas équivalentes, mais ta valuation ne les sépare pas.", details: [`Avec ${dire(s)}, les deux formules ont la même valeur. Essaie ${dire(ce)}.`] };
  }
  return { juste: true, message: "Juste : elles ne sont pas équivalentes.", details: [`Avec ${dire(ce)}, ${ecrire(a)} est ${va ? "vraie" : "fausse"} mais ${ecrire(b)} est ${va ? "fausse" : "vraie"}.`] };
}

export function corrigerFormaliser(e: Extract<Exercice, { type: "formaliser" }>, texte: string): Verdict {
  const c = corrigerFormalisation({ reponse: texte, attendue: e.attendue, langage: langageDe(e), dictionnaire: e.dictionnaire });
  return { juste: c.juste, message: c.message, details: c.details, attendu: c.attendue };
}

/** Les connecteurs employés dans une formule (glyphes). */
function connecteursDe(phi: Formule, sortie = new Set<string>()): Set<string> {
  if (phi.t === "un" && phi.op === "non") {
    sortie.add("¬");
    connecteursDe(phi.f, sortie);
  } else if (phi.t === "bin") {
    sortie.add({ et: "∧", ou: "∨", imp: "→", eq: "↔", xor: "⊕", nand: "↑", nor: "↓" }[phi.op as string] ?? phi.op);
    connecteursDe(phi.g, sortie);
    connecteursDe(phi.d, sortie);
  } else if (phi.t === "vrai") sortie.add("⊤");
  else if (phi.t === "faux") sortie.add("⊥");
  return sortie;
}

export function corrigerReecrire(e: Extract<Exercice, { type: "reecrire" }>, texte: string): Verdict {
  const l = langageDe(e);
  const depart = lire(e.formule, l);
  const r = analyser(texte, l);
  if (!r.ok) return { juste: false, message: "La formule est mal écrite.", details: [r.erreur.message] };
  const phi = r.valeur;
  const interdits = [...connecteursDe(phi)].filter((c) => !e.connecteurs.includes(c));
  const eq = equivalentes(phi, depart);
  const details: string[] = [];
  if (!eq.ok) details.push(`Ta formule n'est pas équivalente à ${ecrire(depart)} : avec ${dire(eq.contreExemple!)}, l'une est vraie et l'autre fausse.`);
  if (interdits.length) details.push(`Tu emploies ${interdits.join(", ")}, qui n'est pas permis ici (seulement ${e.connecteurs.join(", ")}).`);
  if (e.forme === "fnc" && !estFNC(phi)) details.push("Ce n'est pas une forme normale conjonctive : il faut une conjonction de clauses (des disjonctions de littéraux), sans ∧ sous un ∨.");
  if (e.forme === "fnd" && !estFND(phi)) details.push("Ce n'est pas une forme normale disjonctive : il faut une disjonction de conjonctions de littéraux, sans ∨ sous un ∧.");
  if (e.forme === "fnn" && !estFNN(phi)) details.push("Ce n'est pas une forme normale négative : seulement ∧, ∨, et des négations posées directement sur les variables.");
  const juste = details.length === 0;
  return { juste, message: juste ? "Juste." : "Pas encore.", details: juste ? [`${ecrire(phi)} est bien équivalente à ${ecrire(depart)}.`] : details };
}

export function corrigerPrincipal(e: Extract<Exercice, { type: "principal" }>, chemin: number[]): Verdict {
  const phi = lire(e.formule, langageDe(e));
  const juste = chemin.length === 0;
  const c = connecteurPrincipal(phi);
  return {
    juste,
    message: juste ? "Juste." : "Non : ce n'est pas le connecteur principal.",
    details: [
      c
        ? `Le connecteur principal est celui qu'on applique en dernier quand on construit la formule : c'est la racine de son arbre. Ici, toute la formule est ${describerRacine(phi)}.`
        : "Cette formule est atomique : elle n'a pas de connecteur.",
    ],
  };
}

function describerRacine(phi: Formule): string {
  if (phi.t === "un" && phi.op === "non") return `la négation de ${ecrire(phi.f)}`;
  if (phi.t === "bin") {
    const noms: Record<string, string> = { et: "la conjonction", ou: "la disjonction", imp: "l'implication", eq: "le biconditionnel", xor: "la disjonction exclusive", nand: "la barre de Sheffer", nor: "la flèche de Peirce" };
    return `${noms[phi.op] ?? "l'opération"} de ${ecrire(phi.g)} et de ${ecrire(phi.d)}`;
  }
  return ecrire(phi);
}

export function corrigerDeduction(e: Extract<Exercice, { type: "deduction" }>, lignes: LigneDN[]) {
  const l = langageDe(e);
  return jugerPreuve(
    lignes,
    e.premisses.map((p) => lire(p, l)),
    lire(e.conclusion, l),
    { langage: l, derivees: Boolean(e.derivees), intuitionniste: Boolean(e.intuitionniste), interdites: e.interdites, modal: e.modal },
  );
}

export function corrigerComplet(e: Extract<Exercice, { type: "complet" }>, complet: boolean): Verdict {
  const r = completFonctionnellement(e.connecteurs);
  const ens = `{${e.connecteurs.join(", ")}}`;
  const classes: Record<string, string> = {
    garde0: "chacun de ces connecteurs donne F quand tous ses arguments sont F : avec eux seuls, on ne pourra jamais écrire ⊤ ni ¬p",
    garde1: "chacun de ces connecteurs donne V quand tous ses arguments sont V : avec eux seuls, on ne pourra jamais écrire ⊥ ni ¬p",
    autoduale: "chacun de ces connecteurs est autodual (inverser tous ses arguments inverse son résultat) : on ne pourra pas écrire p ∧ q",
    monotone: "chacun de ces connecteurs est monotone (faire passer un argument de F à V ne fait jamais passer le résultat de V à F) : on ne pourra pas écrire ¬p",
    affine: "chacun de ces connecteurs est affine (une somme de variables, à la manière de ⊕ et ↔) : on ne pourra pas écrire p ∧ q",
  };
  const pourquoi = r.complet ? `${ens} est complet : on peut exprimer avec lui toutes les fonctions de vérité (critère de Post : il sort de chacune des cinq classes qui enferment).` : `${ens} n'est pas complet : ${classes[r.classe!]}.`;
  return { juste: complet === r.complet, message: complet === r.complet ? "Juste." : r.complet ? "Non : cet ensemble est complet." : "Non : cet ensemble n'est pas complet.", details: [pourquoi] };
}

export function corrigerPolonaise(e: Extract<Exercice, { type: "polonaise" }>, texte: string): Verdict {
  const phi = lire(e.formule, langageDe(e));
  if (e.sens === "vers") {
    const attendu = enPolonaise(phi);
    const donne = texte.replace(/\s+/g, "");
    if (donne === attendu) return { juste: true, message: "Juste.", details: [] };
    let detail = `En notation polonaise, chaque connecteur s'écrit avant ses arguments : ${ecrire(phi)} donne ${attendu}.`;
    try {
      const relu = depuisPolonaise(donne);
      detail = `Ton écriture se relit ${ecrire(relu)} : ce n'est pas ${ecrire(phi)}. ${detail}`;
    } catch (err) {
      detail = `${err instanceof Error ? err.message : ""} ${detail}`;
    }
    return { juste: false, message: "Non.", details: [detail], attendu };
  }
  const r = analyser(texte, langageDe(e));
  if (!r.ok) return { juste: false, message: "La formule est mal écrite.", details: [r.erreur.message] };
  const juste = ecrire(r.valeur) === ecrire(phi);
  return { juste, message: juste ? "Juste." : "Non.", details: juste ? [] : [`${enPolonaise(phi)} se lit ${ecrire(phi)}.`], attendu: ecrire(phi) };
}

export function corrigerQcm(e: Extract<Exercice, { type: "qcm" }>, choix: number[]): Verdict {
  const bons = e.options.map((o, i) => (o.juste ? i : -1)).filter((i) => i >= 0);
  const juste = bons.length === choix.length && bons.every((b) => choix.includes(b));
  const details = choix.filter((c) => !bons.includes(c)).map((c) => `« ${e.options[c].t} » : ${e.options[c].pourquoi}`);
  for (const b of bons) details.push(`« ${e.options[b].t} » : ${e.options[b].pourquoi}`);
  return { juste, message: juste ? "Juste." : "Non.", details, attendu: bons.map((b) => e.options[b].t).join(" ; ") };
}

export function corrigerVraiFaux(e: Extract<Exercice, { type: "vraifaux" }>, valeur: boolean): Verdict {
  const juste = valeur === e.juste;
  return { juste, message: juste ? "Juste." : `Non : c'est ${e.juste ? "vrai" : "faux"}.`, details: [e.pourquoi], attendu: e.juste ? "Vrai" : "Faux" };
}

export function corrigerNombre(e: Extract<Exercice, { type: "nombre" }>, valeur: number): Verdict {
  const juste = valeur === e.reponse;
  return { juste, message: juste ? "Juste." : `Non : la réponse est ${e.reponse}.`, details: [e.pourquoi], attendu: String(e.reponse) };
}

/** Pour une table : chaque case juste ou fausse, et l'explication d'une case fausse. */
export function corrigerTable(e: Extract<Exercice, { type: "table" }>, cases: (boolean | null)[][]): { verdict: Verdict; erreurs: boolean[][] } {
  const t = tableAttendue(e);
  const nv = t.variables.length;
  const erreurs = t.lignes.map((ligne, i) => ligne.valeurs.slice(nv).map((v, j) => cases[i]?.[j] !== v));
  const nbFausses = erreurs.flat().filter(Boolean).length;
  const details: string[] = [];
  outer: for (let i = 0; i < erreurs.length; i++)
    for (let j = 0; j < erreurs[i].length; j++)
      if (erreurs[i][j]) {
        const col = t.colonnes[nv + j];
        const v = t.lignes[i].valuation;
        details.push(`Ligne ${i + 1} (${dire(v)}) : ${ecrire(col)} vaut ${t.lignes[i].valeurs[nv + j] ? "V" : "F"}. ${raisonCase(col, v)}`);
        break outer;
      }
  return {
    verdict: { juste: nbFausses === 0, message: nbFausses === 0 ? "Juste : toute la table est bonne." : `${nbFausses} case${nbFausses > 1 ? "s" : ""} fausse${nbFausses > 1 ? "s" : ""}.`, details },
    erreurs,
  };
}

/** Pourquoi une case vaut ce qu'elle vaut : la règle du connecteur principal. */
export function raisonCase(col: Formule, v: Valuation): string {
  const val = (x: Formule) => (evaluer(x, v) ? "V" : "F");
  if (col.t === "un" && col.op === "non") return `La négation inverse la valeur : ${ecrire(col.f)} vaut ${val(col.f)}.`;
  if (col.t !== "bin") return "";
  const g = `${ecrire(col.g)} = ${val(col.g)}`;
  const d = `${ecrire(col.d)} = ${val(col.d)}`;
  switch (col.op) {
    case "et":
      return `Avec ${g} et ${d} : une conjonction n'est vraie que si ses deux membres sont vrais.`;
    case "ou":
      return `Avec ${g} et ${d} : une disjonction n'est fausse que si ses deux membres sont faux.`;
    case "imp":
      return `Avec ${g} et ${d} : une implication n'est fausse que si l'antécédent est vrai et le conséquent faux.`;
    case "eq":
      return `Avec ${g} et ${d} : un biconditionnel est vrai quand les deux côtés ont la même valeur.`;
    case "xor":
      return `Avec ${g} et ${d} : ⊕ est vrai quand les deux côtés ont des valeurs différentes.`;
    case "nand":
      return `Avec ${g} et ${d} : ↑ n'est faux que si les deux membres sont vrais.`;
    case "nor":
      return `Avec ${g} et ${d} : ↓ n'est vrai que si les deux membres sont faux.`;
  }
  return "";
}
