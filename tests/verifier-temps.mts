/*
 * Les vérifications du contenu sur les logiques temporelles : chaque exercice `trace`, `instants`, `valide-ltl` et
 * `ctl`, et chaque bloc `trace`, `ctl`, `deplier`, a des données bien formées, des formules qui se lisent dans le bon
 * langage, et une clé que le moteur sait calculer.
 */
import type { BlocsTemps, ExercicesTemps, StructureCTL, TraceSaisie } from "../src/lib/logique-formelle/contenu/types-temps";
import { corrigerCTL, corrigerInstants, corrigerTrace, corrigerValideLTL, validiteLTL } from "../src/lib/logique-formelle/exercices/temps";
import { analyser } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import { etatsOuCTL, nombrePositions, traceCTL, verifierStructure, verifierTrace, vraiLTL } from "../src/lib/logique-formelle/semantique/temporelle";

type Erreur = (ou: string, message: string) => void;

const TYPES = new Set(["trace", "instants", "valide-ltl", "ctl"]);
const BLOCS = new Set(["trace", "ctl", "deplier"]);

function lit(ou: string, source: unknown, langage: "ltl" | "ctl", erreur: Erreur): Formule | null {
  if (typeof source !== "string" || source.trim() === "") {
    erreur(ou, "une formule est attendue (texte non vide)");
    return null;
  }
  const r = analyser(source, langage);
  if (!r.ok) {
    erreur(ou, `formule « ${source} » illisible en ${langage} : ${r.erreur.message}`);
    return null;
  }
  return r.valeur;
}

function traceCorrecte(ou: string, t: TraceSaisie, erreur: Erreur): boolean {
  if (!t || typeof t !== "object") {
    erreur(ou, "trace absente");
    return false;
  }
  const probleme = verifierTrace(t);
  if (probleme) {
    erreur(ou, probleme);
    return false;
  }
  let ok = true;
  for (const [nom, liste] of [["préfixe", t.prefixe], ["boucle", t.boucle]] as const)
    liste.forEach((inst, i) => {
      if (!Array.isArray(inst) || inst.some((p) => typeof p !== "string" || !/^[A-Za-z][0-9₀-₉]*'*$/.test(p))) {
        erreur(ou, `instant ${i} du ${nom} : une liste de propositions (lettres) est attendue`);
        ok = false;
      } else if (new Set(inst).size !== inst.length) {
        erreur(ou, `instant ${i} du ${nom} : une proposition est écrite deux fois`);
        ok = false;
      }
    });
  if (ok && nombrePositions(t) > 10) erreur(ou, "trace trop longue pour être dessinée lisiblement (10 instants au plus)");
  return ok;
}

function structureCorrecte(ou: string, S: StructureCTL, erreur: Erreur): boolean {
  if (!S || !Array.isArray(S.etats) || !Array.isArray(S.transitions) || typeof S.etiquettes !== "object") {
    erreur(ou, "structure mal formée (etats, transitions, etiquettes)");
    return false;
  }
  if (S.etats.length === 0 || S.etats.length > 8) erreur(ou, "une structure a de 1 à 8 états pour être dessinée lisiblement");
  const v = verifierStructure(S);
  for (const p of v.problemes) erreur(ou, p);
  return v.ok;
}

/** Lit un exercice : `false` si le type n'est pas de cette famille ; sinon contrôle les données, la clé, et signale chaque défaut. */
export function verifierExerciceTemps(ou: string, e: { type: string }, _l: LangageId, erreur: Erreur): boolean {
  if (!TYPES.has(e.type)) return false;
  const x = e as ExercicesTemps;
  try {
    switch (x.type) {
      case "trace": {
        const phi = lit(ou, x.formule, "ltl", erreur);
        if (!traceCorrecte(ou, x.trace, erreur) || !phi) break;
        if (x.instant !== undefined && (!Number.isInteger(x.instant) || x.instant < 0 || x.instant > 50)) erreur(ou, "instant : un entier de 0 à 50");
        vraiLTL(x.trace, x.instant ?? 0, phi);
        if (!corrigerTrace(x.trace, x.formule, x.instant ?? 0, vraiLTL(x.trace, x.instant ?? 0, phi)).juste) erreur(ou, "la clé calculée ne se reconnaît pas");
        break;
      }
      case "instants": {
        const phi = lit(ou, x.formule, "ltl", erreur);
        if (!traceCorrecte(ou, x.trace, erreur) || !phi) break;
        const vrais = new Set(Array.from({ length: nombrePositions(x.trace) }, (_, k) => k).filter((k) => vraiLTL(x.trace, k, phi)));
        if (!corrigerInstants(x.trace, x.formule, vrais).juste) erreur(ou, "la clé calculée ne se reconnaît pas");
        break;
      }
      case "valide-ltl": {
        const ps = (x.premisses ?? []).map((p) => lit(ou, p, "ltl", erreur));
        const c = lit(ou, x.formule, "ltl", erreur);
        if (!c || ps.some((p) => !p)) break;
        const r = validiteLTL(x.formule, x.premisses);
        if (r.valide === null) erreur(ou, "le moteur ne tranche pas (tableau trop gros) : simplifie la formule");
        else if (!corrigerValideLTL(x.formule, { valide: r.valide, trace: r.contreExemple }, x.premisses).juste) erreur(ou, "la clé calculée ne se reconnaît pas");
        break;
      }
      case "ctl": {
        const phi = lit(ou, x.formule, "ctl", erreur);
        if (!structureCorrecte(ou, x.structure, erreur) || !phi) break;
        if (!corrigerCTL(x.structure, x.formule, new Set(etatsOuCTL(x.structure, phi))).juste) erreur(ou, "la clé calculée ne se reconnaît pas");
        break;
      }
    }
  } catch (err) {
    erreur(ou, `le moteur échoue : ${err instanceof Error ? err.message : String(err)}`);
  }
  return true;
}

/** Idem pour un bloc de cours : `false` si le bloc n'est pas de cette famille. */
export function verifierBlocTemps(ou: string, b: { b: string }, _l: LangageId, erreur: Erreur): boolean {
  if (!BLOCS.has(b.b)) return false;
  const x = b as BlocsTemps;
  try {
    switch (x.b) {
      case "trace": {
        if (!traceCorrecte(ou, x.trace, erreur)) break;
        for (const f of x.formules ?? []) {
          const phi = lit(ou, f, "ltl", erreur);
          if (phi) Array.from({ length: nombrePositions(x.trace) }, (_, k) => vraiLTL(x.trace, k, phi));
        }
        break;
      }
      case "ctl": {
        if (!structureCorrecte(ou, x.structure, erreur)) break;
        for (const f of x.formules ?? []) {
          const phi = lit(ou, f, "ctl", erreur);
          if (phi) traceCTL(x.structure, phi);
        }
        break;
      }
      case "deplier": {
        traceCorrecte(ou, x.trace, erreur);
        if (x.n !== undefined && (!Number.isInteger(x.n) || x.n < 1 || x.n > 40)) erreur(ou, "n : un entier de 1 à 40");
        break;
      }
    }
  } catch (err) {
    erreur(ou, `le moteur échoue : ${err instanceof Error ? err.message : String(err)}`);
  }
  return true;
}

/* ---------- Autocontrôle (tsx tests/verifier-temps.mts) ---------- */
if (process.argv[1]?.endsWith("verifier-temps.mts")) {
  let n = 0;
  const err: Erreur = (ou, m) => {
    n++;
    console.error(`✗ ${ou} : ${m}`);
  };
  const T: TraceSaisie = { prefixe: [["p"]], boucle: [["q"], []] };
  const S: StructureCTL = { etats: ["s0", "s1"], transitions: [["s0", "s1"], ["s1", "s1"]], etiquettes: { s0: [], s1: ["p"] }, initiaux: ["s0"] };
  verifierExerciceTemps("a", { type: "trace", trace: T, formule: "F q" } as never, "ltl", err);
  verifierExerciceTemps("b", { type: "instants", trace: T, formule: "G F q" } as never, "ltl", err);
  verifierExerciceTemps("c", { type: "valide-ltl", formule: "G p → F p" } as never, "ltl", err);
  verifierExerciceTemps("d", { type: "ctl", structure: S, formule: "AF p" } as never, "ctl", err);
  verifierBlocTemps("e", { b: "trace", trace: T, formules: ["G F q"] } as never, "ltl", err);
  verifierBlocTemps("f", { b: "ctl", structure: S, formules: ["EF p"] } as never, "ctl", err);
  verifierBlocTemps("g", { b: "deplier", trace: T, n: 7 } as never, "ltl", err);
  const attendu = n;
  verifierExerciceTemps("x1", { type: "trace", trace: { prefixe: [], boucle: [] }, formule: "p" } as never, "ltl", err);
  verifierExerciceTemps("x2", { type: "ctl", structure: { etats: ["a"], transitions: [], etiquettes: {} }, formule: "EF p" } as never, "ctl", err);
  verifierExerciceTemps("x3", { type: "trace", trace: T, formule: "AG p" } as never, "ltl", err);
  verifierBlocTemps("x4", { b: "deplier", trace: T, n: 99 } as never, "ltl", err);
  console.log(attendu === 0 && n === attendu + 4 ? "✓ verifier-temps : 7 contenus corrects acceptés, 4 défauts détectés" : `✗ verifier-temps : ${attendu} faux positifs, ${n - attendu} défauts détectés sur 4`);
  if (attendu !== 0 || n !== attendu + 4) process.exit(1);
}
