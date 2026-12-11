/*
 * Les vérifications d'un chapitre de l'espace « Logique » : chaque formule se lit, chaque clé d'exercice est
 * cohérente (le moteur recalcule ce qui se calcule et vérifie chaque preuve modèle), chaque notion du cours a
 * ses exercices (la liste de couverture), chaque identifiant est unique.
 */
import type { Bloc, Chapitre, Exercice } from "../src/lib/logique-formelle/contenu/types";
import { analyser, analyserSequent } from "../src/lib/logique-formelle/syntaxe/analyseur";
import { analyserMeta, symboleSeul } from "../src/lib/logique-formelle/syntaxe/meta";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import { atomes, signature } from "../src/lib/logique-formelle/syntaxe/outils";
import { enPolonaise } from "../src/lib/logique-formelle/syntaxe/ecrire";
import { completFonctionnellement, FONCTIONS, variables } from "../src/lib/logique-formelle/semantique/classique";
import { jugerPreuve, type LigneDN } from "../src/lib/logique-formelle/preuves/deduction-naturelle";
import { jugerHilbert, SYSTEMES_HILBERT, type LigneHilbert } from "../src/lib/logique-formelle/preuves/hilbert";
import { estPrenexe, pairesAUnifier, skolemiser, type StructureSaisie, versPrenexe, versStructure } from "../src/lib/logique-formelle/exercices/premier-ordre";
import { chercherModele, consequencePO, equivalentesPO, HorsStructure, satisfait } from "../src/lib/logique-formelle/semantique/premier-ordre";
import { occurrencesVariables } from "../src/lib/logique-formelle/syntaxe/liaisons";
import { analyserTerme } from "../src/lib/logique-formelle/syntaxe/analyseur";
import { estClose } from "../src/lib/logique-formelle/syntaxe/outils";

import { clesDe, validiteDans } from "../src/lib/logique-formelle/exercices/kripke";
import { type ModeleKripke, problemesModele, rechercherContreModele, vraiEn } from "../src/lib/logique-formelle/semantique/kripke";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";

import { verifierBlocValeurs, verifierExerciceValeurs } from "./verifier-valeurs.mts";
import { verifierBlocTemps, verifierExerciceTemps } from "./verifier-temps.mts";
import { verifierBlocArguments, verifierExerciceArguments } from "./verifier-arguments.mts";
import { verifierBlocTermes, verifierExerciceTermes } from "./verifier-termes.mts";
import { verifierBlocModal } from "./verifier-modal.mts";

import { jugementValiditeLibre } from "../src/lib/logique-formelle/exercices/libre";
import { equivalentesLibre } from "../src/lib/logique-formelle/semantique/libre";
import { equivalenceNonClassique } from "../src/lib/logique-formelle/diagnostic/formalisation";

const PREMIER_ORDRE = new Set(["po", "so", "libre"]);

/** Un modèle de Kripke écrit à la main : bien formé, et chaque formule s'y évalue en chaque monde. */
function modeleCorrect(ou: string, M: ModeleKripke, formules: string[], l: LangageId) {
  for (const p of problemesModele(M)) erreur(ou, `modèle mal formé : ${p}`);
  for (const f of formules) {
    const phi = lit(ou, f, l);
    if (!phi) continue;
    try {
      for (const w of M.mondes) vraiEn(M, w, phi);
    } catch (x) {
      erreur(ou, `« ${f} » ne s'évalue pas dans ce modèle : ${x instanceof Error ? x.message : String(x)}`);
    }
  }
}

/** Une structure écrite à la main : chaque constante, chaque n-uplet et chaque valeur de fonction est dans le domaine. */
function structureCorrecte(ou: string, s: StructureSaisie) {
  const dom = new Set(s.domaine);
  if (dom.size === 0) erreur(ou, "domaine vide");
  if (dom.size !== s.domaine.length) erreur(ou, "élément du domaine en double");
  for (const [c, d] of Object.entries(s.constantes ?? {})) if (!dom.has(d)) erreur(ou, `la constante ${c} désigne ${d}, hors du domaine`);
  for (const [p, ext] of Object.entries(s.predicats ?? {}))
    for (const u of ext) for (const x of Array.isArray(u) ? u : [u]) if (!dom.has(x)) erreur(ou, `l'extension de ${p} contient ${x}, hors du domaine`);
  for (const [g, table] of Object.entries(s.fonctions ?? {}))
    for (const [args, v] of Object.entries(table)) if (!dom.has(v) || args.split(",").some((x) => !dom.has(x))) erreur(ou, `la fonction ${g} sort du domaine (${args} ↦ ${v})`);
}

function evaluable(ou: string, f: string, s: StructureSaisie, l: LangageId, g: Record<string, string> = {}) {
  const phi = lit(ou, f, l);
  if (!phi) return;
  try {
    satisfait(phi, versStructure(s), g);
  } catch (x) {
    if (x instanceof HorsStructure) erreur(ou, `la structure n'interprète pas tout « ${f} » : ${x.message}`);
    else throw x;
  }
}

export const bilan = { erreurs: 0, avertissements: 0, exercices: 0, chapitres: 0 };
const erreur = (ou: string, m: string) => {
  bilan.erreurs++;
  console.error(`✗ ${ou} : ${m}`);
};
const avertir = (ou: string, m: string) => {
  bilan.avertissements++;
  console.warn(`! ${ou} : ${m}`);
};

function lit(ou: string, source: string, l: LangageId) {
  const r = analyser(source, l);
  if (!r.ok) erreur(ou, `formule illisible « ${source} » (${l}) : ${r.erreur.message}`);
  return r.ok ? r.valeur : null;
}

/** Le découpage même du rendu (Texte.tsx) : formules, gras, italique ; un $ resté dans le texte simple s'afficherait tel quel. */
const MOTIF_RENDU = /(\$(?:\\\$|[^$])+\$|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g;
function analyseRendu(t: string, formules: string[], isoles: string[]) {
  for (const m of t.split(MOTIF_RENDU)) {
    if (!m) continue;
    if (m.startsWith("$") && m.endsWith("$") && m.length > 2) formules.push(m.slice(1, -1).replace(/\\\$/g, "$"));
    else if (m.startsWith("**") && m.endsWith("**")) analyseRendu(m.slice(2, -2), formules, isoles);
    else if (m.startsWith("*") && m.endsWith("*") && m.length > 2) analyseRendu(m.slice(1, -1), formules, isoles);
    else if (/(^|[^\\])\$/.test(m)) isoles.push(m);
  }
}

function texte(ou: string, t: string | string[] | undefined, l: LangageId) {
  if (t === undefined) return;
  for (const x of Array.isArray(t) ? t : [t]) {
    const formules: string[] = [];
    const isoles: string[] = [];
    analyseRendu(x, formules, isoles);
    for (const f of formules) if (!analyserMeta(f, l)) lit(ou, f, l);
    for (const m of isoles) erreur(ou, `un $ s'afficherait tel quel (formule mal fermée, ou une * prise pour de l'italique) : « ${m.trim().slice(0, 70)} »`);
    if ((x.match(/\*\*/g) ?? []).length % 2 !== 0) erreur(ou, `gras mal fermé dans « ${x.slice(0, 60)}… »`);
    if (/ :[^ ]|[^ ]: /.test(x.replace(/https?:\/\/\S+/g, "").replace(/\$[^$]*\$/g, "")) && /[a-zé]:[a-zé]/.test(x)) avertir(ou, `deux-points sans espace : « ${x.slice(0, 60)}… »`);
  }
}

/** Le contrôle d'un texte affiché (formules entre `$…$`, gras, italique), pour les données hors chapitres (page des symboles…). */
export const verifierTexte = texte;

function bloc(ou: string, b: Bloc, l: LangageId) {
  const lb = ("l" in b && b.l) || l;
  if ("legende" in b && typeof b.legende === "string") texte(ou, b.legende, lb);
  if (verifierBlocValeurs(ou, b, lb, erreur) || verifierBlocTemps(ou, b, lb, erreur) || verifierBlocArguments(ou, b as never, lb, erreur) || verifierBlocTermes(ou, b, lb, erreur) || verifierBlocModal(ou, b, lb, erreur)) return;
  switch (b.b) {
    case "p":
    case "h":
      texte(ou, b.t, lb);
      break;
    case "rem":
      texte(ou, b.t, lb);
      texte(ou, b.titre, lb);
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
      texte(ou, b.nom, lb);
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
      const v = jugerPreuve(lignes, premisses as never, conclusion, { langage: lb, derivees: Boolean(b.derivees), intuitionniste: false, modal: b.modal });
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
    case "structure":
      structureCorrecte(ou, b.structure);
      texte(ou, b.legende, lb);
      break;
    case "evaluateur-po":
      structureCorrecte(ou, b.structure);
      b.formules.forEach((f) => evaluable(ou, f, b.structure, lb));
      texte(ou, b.legende, lb);
      break;
    case "liaisons":
      lit(ou, b.f, lb);
      texte(ou, b.legende, lb);
      break;
    case "kripke":
      modeleCorrect(ou, b.modele, b.formules ?? [], lb);
      texte(ou, b.legende, lb);
      break;
    case "connecteur":
      if (!symboleSeul(b.op) && !analyser(b.op.trim(), lb).ok) erreur(ou, `glyphe de connecteur inconnu « ${b.op} »`);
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
  if (["table", "evaluer", "statut", "reecrire", "complet", "polonaise", "resolution", "sequent", "hilbert"].includes(e.type) && l !== "prop") erreur(ou, `le type ${e.type} n'existe qu'en logique propositionnelle (ajoute l: "prop")`);
  // Ces types se jugent en logique classique (ou libre) : hors de ces langages, le jugement serait faux.
  if ((e.type === "validite" || e.type === "equivalence") && !["prop", "po", "so", "libre"].includes(l))
    erreur(ou, `le type ${e.type} se juge en logique classique ou libre : en ${l}, emploie le type de la famille (valide-modal, etc.)`);
  if (e.type === "refutation" && !["prop", "po"].includes(l)) erreur(ou, `les arbres de réfutation de ce type sont classiques : en ${l}, emploie le type de la famille`);
  // Les structures du premier ordre n'ont qu'un domaine : la sémantique de la logique libre en a deux.
  if ((e.type === "modele" || e.type === "contremodele") && l === "libre") erreur(ou, `le type ${e.type} évalue dans une structure classique (un seul domaine) : en logique libre, emploie validite, equivalence ou un QCM`);
  if (l === "libre" && e.type === "validite") {
    try {
      if (jugementValiditeLibre(e.premisses, e.conclusion, e.variante).verdict === "inconnu") erreur(ou, "le moteur de la logique libre ne tranche pas cet argument");
    } catch (x) {
      erreur(ou, String(x));
    }
  }
  if (l === "libre" && e.type === "equivalence") {
    const a = lit(ou, e.a, l);
    const b = lit(ou, e.b, l);
    if (a && b && equivalentesLibre(a, b, e.variante ?? "positive").verdict === "inconnu") erreur(ou, "le moteur de la logique libre ne tranche pas cette équivalence");
  }
  if (verifierExerciceValeurs(ou, e, l, erreur) || verifierExerciceTemps(ou, e, l, erreur) || verifierExerciceArguments(ou, e as never, l, erreur) || verifierExerciceTermes(ou, e, l, erreur)) return;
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
    case "validite": {
      const ps = e.premisses.map((p) => lit(ou, p, l));
      const c = lit(ou, e.conclusion, l);
      if (PREMIER_ORDRE.has(l) && l !== "libre" && c && ps.every(Boolean) && consequencePO(ps as never, c).verdict === "inconnu") erreur(ou, "le moteur ne tranche pas cet argument");
      break;
    }
    case "equivalence": {
      const a = lit(ou, e.a, l);
      const b2 = lit(ou, e.b, l);
      if (PREMIER_ORDRE.has(l) && l !== "libre" && a && b2 && equivalentesPO(a, b2).verdict === "inconnu") erreur(ou, "le moteur ne tranche pas cette équivalence");
      break;
    }
    case "modele":
      structureCorrecte(ou, e.structure);
      evaluable(ou, e.formule, e.structure, l, e.assignation);
      break;
    case "contremodele": {
      const vraies = e.vraies.map((f) => lit(ou, f, l));
      const fausses = e.fausses.map((f) => lit(ou, f, l));
      if (vraies.some((x) => !x) || fausses.some((x) => !x)) break;
      if (!chercherModele([...(vraies as never[]), ...fausses.map((f) => ({ t: "un", op: "non", f }) as never)], e.tailleMax ?? 4)) erreur(ou, "aucune structure de cette taille ne convient : l'exercice n'a pas de solution");
      break;
    }
    case "libres": {
      const phi = lit(ou, e.formule, l);
      if (phi && occurrencesVariables(phi).length === 0) erreur(ou, "aucune occurrence de variable à classer");
      break;
    }
    case "substitution":
      lit(ou, e.formule, l);
      if (!/^[u-z]/.test(e.variable)) erreur(ou, `« ${e.variable} » n'est pas une variable`);
      if (!analyserTerme(e.terme, l).ok) erreur(ou, `terme illisible « ${e.terme} »`);
      break;
    case "unifier": {
      const r = pairesAUnifier(e.a, e.b, l);
      if (r === "Expressions illisibles.") erreur(ou, "expressions illisibles");
      break;
    }
    case "prenexe": {
      const phi = lit(ou, e.formule, l);
      if (!phi) break;
      const p = versPrenexe(phi);
      if (!estPrenexe(p) || equivalentesPO(phi, p).verdict !== "oui") erreur(ou, "le moteur ne confirme pas sa propre forme prénexe");
      break;
    }
    case "monde":
      modeleCorrect(ou, e.modele, [e.formule], l);
      if (!e.modele.mondes.includes(e.monde)) erreur(ou, `le monde ${e.monde} n'est pas dans le modèle`);
      break;
    case "mondes":
      modeleCorrect(ou, e.modele, [e.formule], l);
      break;
    case "valide-modal": {
      const ps = (e.premisses ?? []).map((p) => lit(ou, p, l));
      const c = lit(ou, e.formule, l);
      if (!c || ps.some((x) => !x)) break;
      const phi: Formule = ps.length ? { t: "bin", op: "imp", g: (ps as Formule[]).reduce((a, b) => ({ t: "bin", op: "et", g: a, d: b })), d: c } : c;
      if (validiteDans(phi, e.systeme).verdict === "inconnu") erreur(ou, `le moteur ne tranche pas la validité dans ${e.systeme}`);
      break;
    }
    case "construire-kripke": {
      const fs = [...e.vraies.map((f) => lit(ou, f, l)), ...e.fausses.map((f) => lit(ou, f, l))];
      if (fs.some((x) => !x)) break;
      const vraies = fs.slice(0, e.vraies.length) as Formule[];
      const fausses = fs.slice(e.vraies.length) as Formule[];
      const tout = [...vraies, ...fausses.map((f): Formule => ({ t: "un", op: "non", f }))].reduce((a, b) => ({ t: "bin", op: "et", g: a, d: b }));
      const { cles } = clesDe([tout]);
      const systemes = e.systeme ? Object.fromEntries((cles.length ? cles : [""]).map((k) => [k, e.systeme!])) : undefined;
      if (!rechercherContreModele({ t: "un", op: "non", f: tout }, { tailleMax: e.tailleMax ?? 4, systemes }).contreModele) erreur(ou, "aucun modèle de cette taille ne convient : l'exercice n'a pas de solution");
      break;
    }
    case "cadre":
      modeleCorrect(ou, e.modele, [], l);
      if (!Object.hasOwn(e.modele.relations, e.cle ?? "")) erreur(ou, `pas de relation « ${e.cle ?? ""} » dans le modèle`);
      break;
    case "skolem": {
      const phi = lit(ou, e.formule, l);
      if (!phi) break;
      if (!estClose(phi)) erreur(ou, "la skolémisation se fait sur une formule close");
      else if (!estPrenexe(skolemiser(phi))) erreur(ou, "forme de Skolem non prénexe");
      break;
    }
    case "formaliser": {
      const a = lit(ou, e.attendue, l);
      if (!e.phrase.trim()) erreur(ou, "phrase vide");
      texte(ou, e.phrase, l);
      if (a) {
        const dico = new Set(Object.keys(e.dictionnaire));
        if (l === "prop") {
          for (const x of atomes(a)) if (!dico.has(x)) erreur(ou, `la lettre ${x} de la réponse n'est pas dans le dictionnaire`);
        } else {
          const s = signature(a);
          for (const p of s.predicats.keys()) if (!dico.has(p) && !["<", ">", "≤", "≥", "∈", "⊆"].includes(p)) erreur(ou, `le prédicat ${p} n'est pas dans le dictionnaire`);
          for (const c of s.constantes) if (!dico.has(c) && !/^[0-9]+$/.test(c)) erreur(ou, `la constante ${c} n'est pas dans le dictionnaire`);
        }
        // Hors de la logique classique, une traduction juste écrite autrement doit être reconnue : le moteur doit savoir comparer.
        if (!["prop", "po", "so"].includes(l)) {
          const variante: Formule = { t: "un", op: "non", f: { t: "un", op: "non", f: a } };
          if (equivalenceNonClassique(variante, a, l as LangageId).verdict !== "oui")
            erreur(ou, `le moteur ne sait pas comparer deux traductions en ${l} : une réponse juste écrite autrement serait refusée (pose plutôt un QCM)`);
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
      const v = jugerPreuve(lignes, premisses as never, conclusion, { langage: l, derivees: Boolean(e.derivees), intuitionniste: Boolean(e.intuitionniste), interdites: e.interdites, modal: e.modal });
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
  // Un chapitre peut avoir son propre langage (LTL, CTL dans la logique temporelle…).
  if (c.l) l = c.l;
  bilan.chapitres++;
  if (!idsPrevus.has(c.id)) erreur(ou, "chapitre absent de la carte");
  texte(ou, c.resume, l);
  texte(ou, c.titre, l);
  const notions = new Set<string>();
  for (const n of c.notions) {
    texte(ou, n.nom, l);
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

