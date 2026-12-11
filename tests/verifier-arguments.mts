/*
 * Les vérifications des exercices et des blocs d'argumentation abstraite (Dung) et de logique de description ALC :
 * données bien formées, clé calculable par le moteur, concepts et axiomes lisibles, modèles bien formés.
 */
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import { accepteCredule, etiquetagesComplets, extensions, verifierCadre } from "../src/lib/logique-formelle/semantique/argumentation";
import { extensionConcept, lireConcept, lireDefinition, satisfiable, subsume, verifierModele, verifierTBox, type Concept, type TBox } from "../src/lib/logique-formelle/semantique/description";
import { corrigerDung, etiquetageDeBase, SEMANTIQUES } from "../src/lib/logique-formelle/exercices/arguments";

type Erreur = (ou: string, message: string) => void;

const SEMS = new Set<string>(SEMANTIQUES);

function cadreCorrect(ou: string, c: unknown, erreur: Erreur): boolean {
  const k = c as { arguments?: unknown; attaques?: unknown };
  if (!k || !Array.isArray(k.arguments) || !Array.isArray(k.attaques)) {
    erreur(ou, "cadre mal formé (arguments et attaques attendus)");
    return false;
  }
  const cadre = c as { arguments: string[]; attaques: [string, string][] };
  if (cadre.arguments.length === 0) {
    erreur(ou, "cadre sans argument");
    return false;
  }
  if (cadre.attaques.some((a) => !Array.isArray(a) || a.length !== 2)) {
    erreur(ou, "une attaque n'est pas un couple");
    return false;
  }
  const err = verifierCadre(cadre);
  if (err) {
    erreur(ou, err);
    return false;
  }
  return true;
}

function conceptLisible(ou: string, source: unknown, erreur: Erreur): Concept | null {
  if (typeof source !== "string") {
    erreur(ou, "concept absent");
    return null;
  }
  const r = lireConcept(source);
  if (!r.ok) {
    erreur(ou, `concept illisible « ${source} » : ${r.erreur}`);
    return null;
  }
  return r.valeur;
}

function tboxLisible(ou: string, sources: string[] | undefined, erreur: Erreur): TBox | null {
  const t: TBox = [];
  for (const s of sources ?? []) {
    const r = lireDefinition(s);
    if (!r.ok) {
      erreur(ou, `axiome illisible « ${s} » : ${r.erreur}`);
      return null;
    }
    t.push(r.valeur);
  }
  const v = verifierTBox(t);
  if (!v.ok) {
    erreur(ou, `TBox : ${v.erreur}`);
    return null;
  }
  return t;
}

/** Contrôle un exercice d'argumentation ou d'ALC ; renvoie false si le type n'est pas le sien. */
export function verifierExerciceArguments(ou: string, e: { type: string; [cle: string]: unknown }, _l: LangageId, erreur: Erreur): boolean {
  const x = e as unknown as Record<string, unknown> & { type: string };
  switch (x.type) {
    case "dung": {
      if (!cadreCorrect(ou, x.cadre, erreur)) return true;
      if (!SEMS.has(x.semantique as string)) return (erreur(ou, `sémantique inconnue « ${String(x.semantique)} »`), true);
      const cadre = x.cadre as { arguments: string[]; attaques: [string, string][] };
      const s = x.semantique as (typeof SEMANTIQUES)[number];
      try {
        const ex = extensions(cadre, s);
        if (s === "base" && ex.length !== 1) erreur(ou, "la sémantique de base doit avoir une extension");
        if (s !== "stable" && ex.length === 0) erreur(ou, `aucune extension ${s} : impossible hors sémantique stable`);
        if (!corrigerDung(cadre, s, ex[0] ?? null).juste) erreur(ou, "la correction refuse la bonne réponse calculée");
      } catch (err) {
        erreur(ou, `clé incalculable : ${err instanceof Error ? err.message : String(err)}`);
      }
      return true;
    }
    case "ensemble": {
      if (!cadreCorrect(ou, x.cadre, erreur)) return true;
      const cadre = x.cadre as { arguments: string[]; attaques: [string, string][] };
      const ens = x.ensemble;
      if (!Array.isArray(ens)) return (erreur(ou, "ensemble absent"), true);
      if (new Set(ens).size !== ens.length) erreur(ou, "l'ensemble contient un argument en double");
      for (const a of ens as string[]) if (!cadre.arguments.includes(a)) erreur(ou, `l'argument ${a} de l'ensemble n'est pas dans le cadre`);
      return true;
    }
    case "etiquetage": {
      if (!cadreCorrect(ou, x.cadre, erreur)) return true;
      const cadre = x.cadre as { arguments: string[]; attaques: [string, string][] };
      if (x.semantique !== undefined && x.semantique !== "base") erreur(ou, `semantique d'étiquetage inconnue « ${String(x.semantique)} »`);
      if (cadre.arguments.length > 10) erreur(ou, "plus de 10 arguments : trop pour un étiquetage à la main");
      try {
        if (x.semantique === "base") etiquetageDeBase(cadre);
        else if (etiquetagesComplets(cadre).length === 0) erreur(ou, "aucun étiquetage complet");
      } catch (err) {
        erreur(ou, `clé incalculable : ${err instanceof Error ? err.message : String(err)}`);
      }
      return true;
    }
    case "acceptation": {
      if (!cadreCorrect(ou, x.cadre, erreur)) return true;
      const cadre = x.cadre as { arguments: string[]; attaques: [string, string][] };
      if (!cadre.arguments.includes(x.argument as string)) erreur(ou, `l'argument ${String(x.argument)} n'est pas dans le cadre`);
      if (!SEMS.has(x.semantique as string)) erreur(ou, `sémantique inconnue « ${String(x.semantique)} »`);
      else if (x.mode !== "credule" && x.mode !== "sceptique") erreur(ou, `mode inconnu « ${String(x.mode)} »`);
      else if (cadre.arguments.includes(x.argument as string)) {
        try {
          accepteCredule(cadre, x.argument as string, x.semantique as (typeof SEMANTIQUES)[number]);
        } catch (err) {
          erreur(ou, `clé incalculable : ${err instanceof Error ? err.message : String(err)}`);
        }
      }
      return true;
    }
    case "alc-sat": {
      const c = conceptLisible(ou, x.concept, erreur);
      const t = tboxLisible(ou, x.tbox as string[] | undefined, erreur);
      if (!c || !t) return true;
      const r = satisfiable(c, t);
      if (r.verdict === "inconnu") erreur(ou, "satisfiabilité indécidée (budget épuisé)");
      return true;
    }
    case "alc-subsomption": {
      const c = conceptLisible(ou, x.c, erreur);
      const d = conceptLisible(ou, x.d, erreur);
      const t = tboxLisible(ou, x.tbox as string[] | undefined, erreur);
      if (!c || !d || !t) return true;
      if (subsume(c, d, t).verdict === "inconnu") erreur(ou, "subsomption indécidée (budget épuisé)");
      return true;
    }
    case "alc-extension": {
      const m = x.modele as Parameters<typeof verifierModele>[0] | undefined;
      const c = conceptLisible(ou, x.concept, erreur);
      if (!m) return (erreur(ou, "modèle absent"), true);
      const err = verifierModele(m);
      if (err) erreur(ou, `modèle mal formé : ${err}`);
      else if (c) extensionConcept(c, m);
      return true;
    }
    default:
      return false;
  }
}

/** Contrôle un bloc de cours d'argumentation ou d'ALC ; renvoie false si le bloc n'est pas le sien. */
export function verifierBlocArguments(ou: string, b: { b: string; [cle: string]: unknown }, _l: LangageId, erreur: Erreur): boolean {
  const x = b as unknown as Record<string, unknown> & { b: string };
  switch (x.b) {
    case "dung": {
      if (!cadreCorrect(ou, x.cadre, erreur)) return true;
      const cadre = x.cadre as { arguments: string[]; attaques: [string, string][] };
      if (cadre.arguments.length > 10) erreur(ou, "plus de 10 arguments : le dessin serait illisible");
      for (const s of (x.semantiques as string[] | undefined) ?? []) if (!SEMS.has(s)) erreur(ou, `sémantique inconnue « ${s} »`);
      return true;
    }
    case "alc": {
      const m = x.modele as Parameters<typeof verifierModele>[0] | undefined;
      if (!m) return (erreur(ou, "modèle absent"), true);
      const err = verifierModele(m);
      if (err) erreur(ou, `modèle mal formé : ${err}`);
      else if (m.domaine.length > 8) erreur(ou, "plus de 8 individus : le dessin serait illisible");
      for (const s of (x.concepts as string[] | undefined) ?? []) {
        const c = conceptLisible(ou, s, erreur);
        if (c && !err) extensionConcept(c, m);
      }
      return true;
    }
    default:
      return false;
  }
}
