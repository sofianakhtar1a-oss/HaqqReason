/*
 * Les vérifications des exercices et des blocs de la famille « valeurs » (matrices, floue, intuitionniste) : données
 * bien formées, clé calculable par le moteur, la bonne réponse acceptée et une mauvaise refusée.
 */
import type { Bloc, Exercice } from "../src/lib/logique-formelle/contenu/types";
import type { BlocValeurs, ExerciceValeurs, ModeleIntSaisi } from "../src/lib/logique-formelle/contenu/types-valeurs";
import {
  corrigerConsequenceN,
  corrigerFloue,
  corrigerForce,
  corrigerProuvableInt,
  corrigerTableN,
  corrigerTautologieN,
  corrigerValeurN,
  lireFormule,
  matriceDe,
  tableAttendueN,
  versModeleInt,
} from "../src/lib/logique-formelle/exercices/valeurs";
import { variables } from "../src/lib/logique-formelle/semantique/classique";
import { TNORMES, valeurFloue } from "../src/lib/logique-formelle/semantique/floue";
import { force, prouvableIntuitionniste, verifierMonotonie } from "../src/lib/logique-formelle/semantique/intuitionniste";
import { consequenceMatrice, tautologieMatrice, valeurMatrice, valuationsMatrice } from "../src/lib/logique-formelle/semantique/matrices";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";

type Erreur = (ou: string, message: string) => void;

const LIGNES_MAX = 81;
const OPERATEURS = ["et", "ou", "imp", "eq"];

function lit(ou: string, source: string, l: LangageId, erreur: Erreur): Formule | null {
  try {
    return lireFormule(source, l);
  } catch (x) {
    erreur(ou, x instanceof Error ? x.message : String(x));
    return null;
  }
}

function matrice(ou: string, id: string, erreur: Erreur) {
  try {
    return matriceDe(id);
  } catch (x) {
    erreur(ou, x instanceof Error ? x.message : String(x));
    return null;
  }
}

/** Un modèle intuitionniste écrit à la main : mondes distincts, ordre et valuation sur des mondes connus, valuation monotone. */
function modeleBienForme(ou: string, m: ModeleIntSaisi, formules: string[], l: LangageId, erreur: Erreur) {
  if (m.mondes.length === 0) erreur(ou, "modèle sans monde");
  if (new Set(m.mondes).size !== m.mondes.length) erreur(ou, "monde en double");
  for (const [a, b] of m.ordre) if (!m.mondes.includes(a) || !m.mondes.includes(b)) erreur(ou, `l'ordre mentionne un monde inconnu (${a} ≤ ${b})`);
  for (const [p, ws] of Object.entries(m.valuation)) for (const w of ws) if (!m.mondes.includes(w)) erreur(ou, `${p} est vrai en ${w}, monde inconnu`);
  try {
    const M = versModeleInt(m);
    const mono = verifierMonotonie(M);
    if (!mono.ok) erreur(ou, mono.message);
    for (const f of formules) {
      const phi = lit(ou, f, l, erreur);
      if (phi) for (const w of m.mondes) force(M, w, phi);
    }
  } catch (x) {
    erreur(ou, `modèle illisible : ${x instanceof Error ? x.message : String(x)}`);
  }
}

function valuationComplete(ou: string, vars: string[], v: Record<string, unknown>, erreur: Erreur) {
  for (const x of vars) if (!Object.hasOwn(v, x)) erreur(ou, `la valuation ne donne pas de valeur à ${x}`);
  for (const x of Object.keys(v)) if (!vars.includes(x)) erreur(ou, `la valuation donne une valeur à ${x}, absente de la formule`);
}

export function verifierExerciceValeurs(ou: string, e: Exercice | ExerciceValeurs, l: LangageId, erreur: Erreur): boolean {
  try {
    switch (e.type) {
      case "table-n": {
        const M = matrice(ou, e.matrice, erreur);
        const fs = e.formules.map((f) => lit(ou, f, l, erreur));
        if (!M || fs.some((f) => !f)) return true;
        const vars = variables(...(fs as Formule[]));
        if (Math.pow(M.valeurs.length, vars.length) > LIGNES_MAX) erreur(ou, `trop de lignes (${M.valeurs.length}^${vars.length}) pour une table à compléter`);
        const t = tableAttendueN({ ...e, l });
        const nv = t.variables.length;
        if (t.colonnes.length === nv) erreur(ou, "aucune case à remplir : les formules ne sont que des variables");
        const juste = t.lignes.map((ligne) => ligne.valeurs.slice(nv));
        if (!corrigerTableN({ ...e, l }, juste).verdict.juste) erreur(ou, "la table calculée n'est pas acceptée par la correction");
        const fausse = juste.map((ligne) => ligne.map(() => null as string | null));
        if (corrigerTableN({ ...e, l }, fausse).verdict.juste) erreur(ou, "une table vide est acceptée");
        return true;
      }
      case "valeur-n": {
        const M = matrice(ou, e.matrice, erreur);
        const phi = lit(ou, e.formule, l, erreur);
        if (!M || !phi) return true;
        valuationComplete(ou, variables(phi), e.valuation, erreur);
        for (const [x, v] of Object.entries(e.valuation)) if (!M.valeurs.includes(v)) erreur(ou, `la valeur « ${v} » de ${x} n'est pas une valeur de ${M.nom}`);
        const bonne = valeurMatrice(phi, e.valuation, M);
        if (!corrigerValeurN({ ...e, l }, bonne).juste) erreur(ou, "la valeur calculée n'est pas acceptée");
        const autre = M.valeurs.find((v) => v !== bonne) as string;
        if (corrigerValeurN({ ...e, l }, autre).juste) erreur(ou, "une valeur fausse est acceptée");
        return true;
      }
      case "tautologie-n": {
        const M = matrice(ou, e.matrice, erreur);
        const phi = lit(ou, e.formule, l, erreur);
        if (!M || !phi) return true;
        const vars = variables(phi);
        if (vars.length > 4) erreur(ou, "plus de quatre variables : trop pour un exercice à la main");
        const r = tautologieMatrice(phi, M);
        if (r.valide) {
          if (!corrigerTautologieN({ ...e, l }, { tautologie: true }).juste) erreur(ou, "« tautologie » refusé alors que c'en est une");
          if (corrigerTautologieN({ ...e, l }, { tautologie: false, valuation: valuationsMatrice(vars, M)[0] }).juste) erreur(ou, "« pas une tautologie » accepté alors que c'en est une");
        } else {
          if (!corrigerTautologieN({ ...e, l }, { tautologie: false, valuation: r.contreExemple }).juste) erreur(ou, "le contre-exemple du moteur est refusé");
          if (corrigerTautologieN({ ...e, l }, { tautologie: true }).juste) erreur(ou, "« tautologie » accepté alors que ce n'en est pas une");
        }
        return true;
      }
      case "consequence-n": {
        const M = matrice(ou, e.matrice, erreur);
        const ps = e.premisses.map((p) => lit(ou, p, l, erreur));
        const c = lit(ou, e.conclusion, l, erreur);
        if (!M || !c || ps.some((p) => !p)) return true;
        const r = consequenceMatrice(ps as Formule[], c, M);
        if (variables(...(ps as Formule[]), c).length > 4) erreur(ou, "plus de quatre variables : trop pour un exercice à la main");
        if (r.valide) {
          if (!corrigerConsequenceN({ ...e, l }, { valide: true }).juste) erreur(ou, "« valide » refusé alors que c'est valide");
          if (corrigerConsequenceN({ ...e, l }, { valide: false }).juste) erreur(ou, "« pas valide » accepté alors que c'est valide");
        } else {
          if (!corrigerConsequenceN({ ...e, l }, { valide: false, contreExemple: r.contreExemple }).juste) erreur(ou, "le contre-exemple du moteur est refusé");
          if (corrigerConsequenceN({ ...e, l }, { valide: true }).juste) erreur(ou, "« valide » accepté alors que ce ne l'est pas");
        }
        return true;
      }
      case "floue": {
        if (!TNORMES.includes(e.tnorme)) erreur(ou, `t-norme inconnue : ${e.tnorme}`);
        const phi = lit(ou, e.formule, l, erreur);
        if (!phi) return true;
        valuationComplete(ou, variables(phi), e.valuation, erreur);
        for (const [x, v] of Object.entries(e.valuation)) if (!(v >= 0 && v <= 1)) erreur(ou, `le degré de ${x} (${v}) n'est pas dans [0, 1]`);
        const vrai = valeurFloue(phi, e.valuation, e.tnorme);
        if (!corrigerFloue({ ...e, l }, String(vrai).replace(".", ",")).juste) erreur(ou, "la valeur calculée n'est pas acceptée");
        if (corrigerFloue({ ...e, l }, String(vrai > 0.5 ? vrai - 0.1 : vrai + 0.1)).juste) erreur(ou, "une valeur fausse est acceptée");
        return true;
      }
      case "force": {
        modeleBienForme(ou, e.modele, [e.formule], l, erreur);
        if (!e.modele.mondes.includes(e.monde)) erreur(ou, `le monde ${e.monde} n'est pas dans le modèle`);
        else {
          const v = force(versModeleInt(e.modele), e.monde, lireFormule(e.formule, l));
          if (!corrigerForce({ ...e, l }, v).juste) erreur(ou, "la clé calculée n'est pas acceptée");
          if (corrigerForce({ ...e, l }, !v).juste) erreur(ou, "la réponse contraire est acceptée");
        }
        return true;
      }
      case "prouvable-int": {
        const phi = lit(ou, e.formule, l, erreur);
        if (!phi) return true;
        const r = prouvableIntuitionniste(phi);
        if (r.prouvable === null) {
          erreur(ou, "la recherche de preuve dépasse son budget : impossible de trancher");
          return true;
        }
        if (r.prouvable) {
          if (!corrigerProuvableInt({ ...e, l }, { prouvable: true }).juste) erreur(ou, "« prouvable » refusé");
          if (corrigerProuvableInt({ ...e, l }, { prouvable: false }).juste) erreur(ou, "« pas prouvable » accepté alors que c'est prouvable");
        } else {
          const cm = r.contreModele!;
          const max = e.tailleMax ?? 5;
          if (cm.modele.mondes.length > max) erreur(ou, `le contre-modèle du moteur a ${cm.modele.mondes.length} mondes, plus que tailleMax (${max}) : augmente tailleMax ou change de formule`);
          if (!corrigerProuvableInt({ ...e, l }, { prouvable: false, modele: cm.modele, monde: cm.monde }).juste) erreur(ou, "le contre-modèle du moteur est refusé");
          if (corrigerProuvableInt({ ...e, l }, { prouvable: true }).juste) erreur(ou, "« prouvable » accepté alors que ce ne l'est pas");
        }
        return true;
      }
      default:
        return false;
    }
  } catch (x) {
    erreur(ou, `exercice inutilisable : ${x instanceof Error ? x.message : String(x)}`);
    return true;
  }
}

export function verifierBlocValeurs(ou: string, b: Bloc | BlocValeurs, l: LangageId, erreur: Erreur): boolean {
  try {
    switch (b.b) {
      case "table-n": {
        const M = matrice(ou, b.matrice, erreur);
        const fs = b.f.map((f) => lit(ou, f, b.l ?? l, erreur));
        if (!M || fs.some((f) => !f)) return true;
        const vars = variables(...(fs as Formule[]));
        if (Math.pow(M.valeurs.length, vars.length) > 243) erreur(ou, `trop de lignes (${M.valeurs.length}^${vars.length})`);
        return true;
      }
      case "matrice": {
        matrice(ou, b.matrice, erreur);
        for (const o of b.operateurs ?? []) if (!OPERATEURS.includes(o)) erreur(ou, `opérateur inconnu : ${o}`);
        if (b.operateurs && b.operateurs.length === 0) erreur(ou, "liste d'opérateurs vide");
        return true;
      }
      case "floue": {
        const phi = lit(ou, b.formule, b.l ?? "floue", erreur);
        if (!phi) return true;
        const vars = variables(phi);
        if (vars.length === 0) erreur(ou, "la formule n'a pas de variable : rien à faire varier");
        if (vars.length > 4) erreur(ou, "plus de quatre curseurs");
        for (const [x, v] of Object.entries(b.variables ?? {})) {
          if (!vars.includes(x)) erreur(ou, `${x} n'est pas une variable de la formule`);
          if (!(v >= 0 && v <= 1)) erreur(ou, `le degré de ${x} n'est pas dans [0, 1]`);
        }
        for (const t of TNORMES) valeurFloue(phi, Object.fromEntries(vars.map((x) => [x, b.variables?.[x] ?? 0.5])), t);
        return true;
      }
      case "kripke-int": {
        modeleBienForme(ou, b.modele, b.formules, b.l ?? l, erreur);
        if (b.formules.length === 0) erreur(ou, "aucune formule à explorer");
        return true;
      }
      default:
        return false;
    }
  } catch (x) {
    erreur(ou, `bloc inutilisable : ${x instanceof Error ? x.message : String(x)}`);
    return true;
  }
}
