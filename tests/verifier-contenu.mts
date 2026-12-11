/*
 * Les vérifications d'un chapitre de l'espace « Logique » : chaque formule se lit, chaque clé d'exercice est
 * cohérente (le moteur recalcule ce qui se calcule et vérifie chaque preuve modèle), chaque notion du cours a
 * ses exercices (la liste de couverture), chaque identifiant est unique.
 */
import type { Bloc, Chapitre, Exercice } from "../src/lib/logique-formelle/contenu/types";
import { analyser, analyserSequent } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import { atomes, signature } from "../src/lib/logique-formelle/syntaxe/outils";
import { enPolonaise } from "../src/lib/logique-formelle/syntaxe/ecrire";
import { completFonctionnellement, FONCTIONS, variables } from "../src/lib/logique-formelle/semantique/classique";
import { jugerPreuve, type LigneDN } from "../src/lib/logique-formelle/preuves/deduction-naturelle";
import { jugerHilbert, SYSTEMES_HILBERT, type LigneHilbert } from "../src/lib/logique-formelle/preuves/hilbert";

export const bilan = { erreurs: 0, avertissements: 0, exercices: 0, chapitres: 0 };
const erreur = (ou: string, m: string) => {
  bilan.erreurs++;
  console.error(`✗ ${ou} : ${m}`);
};
const avertir = (ou: string, m: string) => {
  bilan.avertissements++;
  console.warn(`! ${ou} : ${m}`);
};

const MOTIF = /\$((?:\\\$|[^$])+)\$/g;

function formulesDuTexte(t: string): string[] {
  return [...t.matchAll(MOTIF)].map((m) => m[1].replace(/\\\$/g, "$"));
}

function lit(ou: string, source: string, l: LangageId) {
  const r = analyser(source, l);
  if (!r.ok) erreur(ou, `formule illisible « ${source} » (${l}) : ${r.erreur.message}`);
  return r.ok ? r.valeur : null;
}

function texte(ou: string, t: string | string[] | undefined, l: LangageId) {
  if (t === undefined) return;
  for (const x of Array.isArray(t) ? t : [t]) {
    for (const f of formulesDuTexte(x)) lit(ou, f, l);
    if ((x.match(/\*\*/g) ?? []).length % 2 !== 0) erreur(ou, `gras mal fermé dans « ${x.slice(0, 60)}… »`);
    if (/ :[^ ]|[^ ]: /.test(x.replace(/https?:\/\/\S+/g, "").replace(/\$[^$]*\$/g, "")) && /[a-zé]:[a-zé]/.test(x)) avertir(ou, `deux-points sans espace : « ${x.slice(0, 60)}… »`);
  }
}

function bloc(ou: string, b: Bloc, l: LangageId) {
  const lb = ("l" in b && b.l) || l;
  switch (b.b) {
    case "p":
    case "h":
    case "rem":
      texte(ou, b.t, lb);
      break;
    case "def":
    case "ex":
    case "piege":
    case "retenir":
    case "histoire":
      texte(ou, b.t, lb);
      if ("titre" in b) texte(ou, b.titre, lb);
      break;
    case "thm":
      texte(ou, b.t, lb);
      texte(ou, b.preuve, lb);
      break;
    case "liste":
      texte(ou, b.items, lb);
      break;
    case "formule":
      lit(ou, b.f, lb);
      texte(ou, b.legende, lb);
      break;
    case "argument":
      b.premisses.forEach((p) => lit(ou, p, lb));
      lit(ou, b.conclusion, lb);
      texte(ou, b.legende, lb);
      break;
    case "table":
    case "evaluateur":
    case "arbre": {
      const fs = Array.isArray(b.f) ? b.f : [b.f];
      for (const f of fs) {
        const phi = lit(ou, f, lb);
        if (phi && b.b !== "arbre") variables(phi);
      }
      break;
    }
    case "preuve": {
      const premisses = b.premisses.map((p) => lit(ou, p, lb));
      const conclusion = lit(ou, b.conclusion, lb);
      if (premisses.some((p) => !p) || !conclusion) break;
      const lignes: LigneDN[] = b.lignes.map(([formule, profondeur, regle, ...refs]) => ({ formule, profondeur, regle, refs }));
      const v = jugerPreuve(lignes, premisses as never, conclusion, { langage: lb, derivees: Boolean(b.derivees), intuitionniste: false });
      if (!v.complete) erreur(ou, `preuve montrée fausse : ${v.message ?? ""} ${v.lignes.map((x, i) => (x.ok ? "" : `[ligne ${i + 1} : ${x.message}]`)).join(" ")}`);
      break;
    }
    case "tableau":
      b.formules.forEach((f) => lit(ou, f, lb));
      break;
    case "sequent": {
      const r = analyserSequent(b.s);
      if (!r.ok) erreur(ou, `séquent illisible « ${b.s} » : ${r.erreur.message}`);
      break;
    }
    case "cartes":
      for (const c of b.items) {
        texte(ou, c.titre, lb);
        texte(ou, c.t, lb);
      }
      break;
    case "connecteur":
      lit(ou, b.op.length > 2 ? b.op : `p ${b.op} q`.replace("p ¬ q", "¬p"), lb);
      lit(ou, b.f, lb);
      texte(ou, b.expressions, lb);
      texte(ou, b.note, lb);
      break;
  }
}

function exercice(ou: string, e: Exercice, l0: LangageId, notions: Set<string>) {
  const l = e.l ?? l0;
  if (![1, 2, 3, 4, 5].includes(e.niveau)) erreur(ou, "niveau hors de 1 à 5");
  if (e.notions.length === 0) erreur(ou, "aucune notion");
  for (const n of e.notions) if (!notions.has(n)) erreur(ou, `notion inconnue « ${n} »`);
  texte(ou, e.consigne, l);
  texte(ou, e.indice, l);
  texte(ou, e.explication, l);
  switch (e.type) {
    case "table":
      e.formules.forEach((f) => lit(ou, f, l));
      break;
    case "evaluer": {
      const phi = lit(ou, e.formule, l);
      if (phi) for (const x of variables(phi)) if (!(x in e.valuation)) erreur(ou, `la valuation ne donne pas de valeur à ${x}`);
      break;
    }
    case "statut":
      lit(ou, e.formule, l);
      break;
    case "validite":
      e.premisses.forEach((p) => lit(ou, p, l));
      lit(ou, e.conclusion, l);
      break;
    case "equivalence":
      lit(ou, e.a, l);
      lit(ou, e.b, l);
      break;
    case "formaliser": {
      const a = lit(ou, e.attendue, l);
      if (!e.phrase.trim()) erreur(ou, "phrase vide");
      if (a) {
        const dico = new Set(Object.keys(e.dictionnaire));
        if (l === "prop") {
          for (const x of atomes(a)) if (!dico.has(x)) erreur(ou, `la lettre ${x} de la réponse n'est pas dans le dictionnaire`);
        } else {
          const s = signature(a);
          for (const p of s.predicats.keys()) if (!dico.has(p) && !["<", ">", "≤", "≥", "∈", "⊆"].includes(p)) erreur(ou, `le prédicat ${p} n'est pas dans le dictionnaire`);
          for (const c of s.constantes) if (!dico.has(c) && !/^[0-9]+$/.test(c)) erreur(ou, `la constante ${c} n'est pas dans le dictionnaire`);
        }
      }
      break;
    }
    case "reecrire": {
      lit(ou, e.formule, l);
      for (const c of e.connecteurs) if (!FONCTIONS[c]) erreur(ou, `connecteur inconnu ${c}`);
      if (!completFonctionnellement(e.connecteurs).complet && !e.forme) avertir(ou, `l'ensemble {${e.connecteurs.join(", ")}} n'est pas complet : vérifie qu'une réponse existe`);
      break;
    }
    case "principal": {
      const phi = lit(ou, e.formule, l);
      if (phi && (phi.t === "atome" || phi.t === "vrai" || phi.t === "faux")) erreur(ou, "formule atomique : pas de connecteur principal");
      break;
    }
    case "deduction": {
      const premisses = e.premisses.map((p) => lit(ou, p, l));
      const conclusion = lit(ou, e.conclusion, l);
      if (premisses.some((p) => !p) || !conclusion) break;
      const lignes: LigneDN[] = e.solution.map(([formule, profondeur, regle, ...refs]) => ({ formule, profondeur, regle, refs }));
      const v = jugerPreuve(lignes, premisses as never, conclusion, { langage: l, derivees: Boolean(e.derivees), intuitionniste: Boolean(e.intuitionniste) });
      if (!v.complete) erreur(ou, `solution fausse : ${v.message ?? ""} ${v.lignes.map((x, i) => (x.ok ? "" : `[ligne ${i + 1} : ${x.message}]`)).join(" ")}`);
      break;
    }
    case "refutation":
      e.formules.forEach((f) => lit(ou, f, l));
      break;
    case "sequent": {
      const r = analyserSequent(e.s);
      if (!r.ok) erreur(ou, `séquent illisible : ${r.erreur.message}`);
      break;
    }
    case "resolution":
      e.formules.forEach((f) => lit(ou, f, l));
      break;
    case "hilbert": {
      const sys = SYSTEMES_HILBERT[e.systeme];
      if (!sys) {
        erreur(ou, `système inconnu ${e.systeme}`);
        break;
      }
      const but = lit(ou, e.but, l);
      if (!but) break;
      const lignes: LigneHilbert[] = e.solution.map((x) => {
        const mp = /^MP\s*(\d+)\s*,\s*(\d+)$/.exec(x.justif.trim());
        return { formule: x.formule, justif: mp ? { type: "mp", refs: [Number(mp[1]), Number(mp[2])] } : { type: "axiome", nom: x.justif.trim() } };
      });
      const v = jugerHilbert(sys, lignes, [], but);
      if (!v.complete) erreur(ou, `solution axiomatique fausse : ${v.message ?? ""} ${v.lignes.map((x, i) => (x.ok ? "" : `[ligne ${i + 1} : ${x.message}]`)).join(" ")}`);
      break;
    }
    case "complet":
      for (const c of e.connecteurs) if (!FONCTIONS[c]) erreur(ou, `connecteur inconnu ${c}`);
      break;
    case "polonaise": {
      const phi = lit(ou, e.formule, l);
      if (phi)
        try {
          enPolonaise(phi);
        } catch (x) {
          erreur(ou, String(x));
        }
      break;
    }
    case "qcm": {
      texte(ou, e.question, l);
      if (e.options.length < 2) erreur(ou, "moins de deux options");
      const justes = e.options.filter((o) => o.juste).length;
      if (justes === 0) erreur(ou, "aucune option juste");
      if (!e.plusieurs && justes !== 1) erreur(ou, `${justes} options justes alors qu'une seule réponse est attendue`);
      for (const o of e.options) {
        texte(ou, o.t, l);
        texte(ou, o.pourquoi, l);
        if (!o.pourquoi.trim()) erreur(ou, `option sans explication : ${o.t}`);
      }
      break;
    }
    case "vraifaux":
      texte(ou, e.affirmation, l);
      texte(ou, e.pourquoi, l);
      if (typeof e.juste !== "boolean") erreur(ou, "clé non booléenne");
      break;
    case "nombre":
      texte(ou, e.question, l);
      texte(ou, e.pourquoi, l);
      if (!Number.isFinite(e.reponse)) erreur(ou, "réponse non numérique");
      break;
  }
}

export function verifierChapitre(logique: string, l: LangageId, c: Chapitre, idsPrevus: Set<string>) {
  const ou = `${logique}/${c.id}`;
  bilan.chapitres++;
  if (!idsPrevus.has(c.id)) erreur(ou, "chapitre absent de la carte");
  const notions = new Set<string>();
  for (const n of c.notions) {
    if (notions.has(n.id)) erreur(ou, `notion en double ${n.id}`);
    notions.add(n.id);
  }
  const ids = new Set<string>();
  for (const s of c.sections) {
    if (ids.has(`s:${s.id}`)) erreur(ou, `section en double ${s.id}`);
    ids.add(`s:${s.id}`);
    s.blocs.forEach((b, i) => bloc(`${ou}#${s.id}[${i}]`, b, l));
  }
  const couverture = new Map<string, number>();
  for (const e of c.exercices) {
    bilan.exercices++;
    if (ids.has(e.id)) erreur(ou, `exercice en double ${e.id}`);
    ids.add(e.id);
    exercice(`${ou}/${e.id}`, e, l, notions);
    for (const n of e.notions) couverture.set(n, (couverture.get(n) ?? 0) + 1);
  }
  for (const n of c.notions) {
    const k = couverture.get(n.id) ?? 0;
    if (k === 0) erreur(ou, `la notion « ${n.nom} » n'a aucun exercice`);
    else if (k === 1) avertir(ou, `la notion « ${n.nom} » n'a qu'un exercice`);
  }
  // Les niveaux : une progression du plus facile au plus difficile.
  const niveaux = new Set(c.exercices.map((e) => e.niveau));
  if (c.exercices.length >= 8 && niveaux.size < 3) avertir(ou, "peu de variété de niveaux");
}

