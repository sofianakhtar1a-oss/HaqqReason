/*
 * Les tests des sémantiques « à valeurs » : matrices finies (Ł3, K3, B3, LP, FDE, G3), logiques floues, logique de la
 * pertinence, logique libre. Les résultats de référence viennent de la littérature : Priest (« Introduction to
 * Non-Classical Logic »), Gottwald, Hájek (« Metamathematics of Fuzzy Logic »), Anderson–Belnap, Lambert.
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import { statut } from "../src/lib/logique-formelle/semantique/classique";
import {
  consequenceMatrice,
  equivalentesMatrice,
  FormuleHorsMatrice,
  interdeductiblesMatrice,
  lukasiewicz,
  MATRICES,
  ordreFDE,
  satisfiableMatrice,
  tableConnecteur,
  tableMatrice,
  tautologieMatrice,
  valeurMatrice,
  valuationsMatrice,
  type Matrice,
} from "../src/lib/logique-formelle/semantique/matrices";
import {
  cardinalFlou,
  coupeAlpha,
  compareTNormes,
  compterOrdresFaibles,
  complementFlou,
  degreAppartenance,
  degreInclusion,
  differenceFloue,
  equivalenceFloue,
  estNormalise,
  fet,
  fou,
  FormuleNonFloue,
  hauteurFloue,
  implicationFloue,
  inclusionFloue,
  intersectionFloue,
  negationFloue,
  noyauFlou,
  supportFlou,
  tautologieFloue,
  toujoursNulle,
  unionFloue,
  valeurFloue,
  valeurFloueTexte,
  type TNorme,
} from "../src/lib/logique-formelle/semantique/floue";
import {
  AXIOMES_R,
  AXIOMES_R_FUSION,
  chercherContreModeleRM,
  EXERCICE_PREUVE_R,
  formulesAxiomesR,
  implicationPremierDegre,
  jugerPremierDegre,
  MATRICE_RM3,
  type ModeleRM,
  PARADOXES,
  partageVariables,
  partageVariablesPartout,
  refuterTheoremeDeR,
  sansFusion,
  valideRM,
  verifierModeleRM,
  verifierParadoxes,
  verifierPreuveR,
  veriteRM,
  type LignePreuveR,
} from "../src/lib/logique-formelle/semantique/pertinence";
import {
  chercherModeleLibre,
  consequenceLibre,
  decrireStructureLibre,
  equivalentesLibre,
  satisfaitLibre,
  valeurLibre,
  valideLibre,
  verifierStructureLibre,
  type StructureLibre,
  type VarianteLibre,
} from "../src/lib/logique-formelle/semantique/libre";

let echecs = 0;
let total = 0;
export function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}

const F = (s: string, l: LangageId = "prop") => f(s, l);
const lance = (fn: () => unknown): Error | null => {
  try {
    fn();
    return null;
  } catch (e) {
    return e as Error;
  }
};

/* =====================================================================
 * 1. Matrices finies
 * ===================================================================== */

const { classique: CL, L3, K3, B3, LP, FDE, G3 } = MATRICES;
const valide = (s: string, M: Matrice) => tautologieMatrice(F(s), M).valide;
const suit = (prem: string[], concl: string, M: Matrice) => consequenceMatrice(prem.map((p) => F(p)), F(concl), M).valide;

/* Tables des connecteurs (Priest, chap. 7 et 8) */
const egal = (a: string[][], b: string[][]) => JSON.stringify(a) === JSON.stringify(b);
verifier("Ł3 : valeurs de la plus haute à la plus basse", egal([L3.valeurs], [["1", "½", "0"]]));
verifier("Ł3 : table de →", egal(tableConnecteur(L3, "imp"), [["1", "½", "0"], ["1", "1", "½"], ["1", "1", "1"]]));
verifier("K3 : table de →", egal(tableConnecteur(K3, "imp"), [["1", "½", "0"], ["1", "½", "½"], ["1", "1", "1"]]));
verifier("G3 : table de →", egal(tableConnecteur(G3, "imp"), [["1", "½", "0"], ["1", "1", "0"], ["1", "1", "1"]]));
verifier("Ł3 : table de ↔", egal(tableConnecteur(L3, "eq"), [["1", "½", "0"], ["½", "1", "½"], ["0", "½", "1"]]));
verifier("¬½ = ½ en Ł3 et en K3, mais ¬½ = 0 en G3", L3.non("½") === "½" && K3.non("½") === "½" && G3.non("½") === "0" && G3.non("0") === "1");
verifier("K3 : ∧ = min, ∨ = max", K3.et("½", "0") === "0" && K3.ou("½", "0") === "½" && K3.et("1", "½") === "½");
verifier("classique : tables à deux valeurs", CL.valeurs.length === 2 && CL.imp("1", "0") === "0" && CL.imp("0", "0") === "1" && CL.non("1") === "0");

/* Ordre des lignes d'une table */
{
  const t = tableMatrice([F("p ∧ q")], K3, "finales");
  verifier("table K3 à 2 variables : 9 lignes", t.lignes.length === 9);
  verifier("première ligne : tout à la valeur la plus haute", t.lignes[0].valuation.p === "1" && t.lignes[0].valuation.q === "1");
  verifier("dernière ligne : tout à la valeur la plus basse", t.lignes[8].valuation.p === "0" && t.lignes[8].valuation.q === "0");
  verifier("la dernière variable change à chaque ligne", t.lignes[1].valuation.p === "1" && t.lignes[1].valuation.q === "½");
  verifier("colonnes finales : p, q, p ∧ q", t.colonnes.length === 3);
  const toutes = tableMatrice([F("¬(p ∧ q)")], L3, "toutes");
  verifier("colonnes « toutes » : variables puis sous-formules", toutes.colonnes.length === 4);
  verifier("valuationsMatrice : 3^3 = 27 lignes, sans doublon", new Set(valuationsMatrice(["p", "q", "r"], L3).map((v) => JSON.stringify(v))).size === 27);
}

/* Łukasiewicz Ł3 */
verifier("Ł3 ⊨ p → p", valide("p → p", L3));
verifier("Ł3 ⊨ p → (q → p)", valide("p → (q → p)", L3));
verifier("Ł3 ⊨ (p → q) → ((q → r) → (p → r))", valide("(p → q) → ((q → r) → (p → r))", L3));
verifier("Ł3 ⊨ (¬p → ¬q) → (q → p)", valide("(¬p → ¬q) → (q → p)", L3));
verifier("Ł3 ⊭ p ∨ ¬p, contre-exemple p = ½", (() => {
  const r = tautologieMatrice(F("p ∨ ¬p"), L3);
  return !r.valide && r.contreExemple?.p === "½" && r.valeur === "½";
})());
verifier("Ł3 ⊭ ¬(p ∧ ¬p)", !valide("¬(p ∧ ¬p)", L3));
verifier("Ł3 ⊨ p ∨ ¬p ∨ (p ↔ ¬p) (seulement à trois valeurs)", valide("p ∨ ¬p ∨ (p ↔ ¬p)", L3));
verifier("Ł3 ⊭ contraction (p → (p → q)) → (p → q)", !valide("(p → (p → q)) → (p → q)", L3));
verifier("Ł3 : p ↔ ¬p est satisfiable (p = ½)", satisfiableMatrice(F("p ↔ ¬p"), L3).valuation?.p === "½");
verifier("Ł3 : explosion p ∧ ¬p ⊨ q", suit(["p ∧ ¬p"], "q", L3));
verifier("Ł3 : modus ponens p, p → q ⊨ q", suit(["p", "p → q"], "q", L3));
verifier("Ł3 : syllogisme disjonctif p ∨ q, ¬p ⊨ q", suit(["p ∨ q", "¬p"], "q", L3));
verifier("Ł3 : p → q, q → r ⊨ p → r", suit(["p → q", "q → r"], "p → r", L3));
verifier("Ł3 : (p → q) → q ≡ (q → p) → p (le « ou » de Łukasiewicz)", equivalentesMatrice(F("(p → q) → q"), F("(q → p) → p"), L3).ok);
verifier("Ł3 : p → (p → q) ≢ p → q", !equivalentesMatrice(F("p → (p → q)"), F("p → q"), L3).ok);
verifier("Ł3 : contre-exemple de l'équivalence fournie", (() => {
  const r = equivalentesMatrice(F("p → (p → q)"), F("p → q"), L3);
  return r.contreExemple?.p === "½";
})());

/* Łn */
{
  const L5 = lukasiewicz(5);
  verifier("Ł5 : libellés 1, 3/4, ½, 1/4, 0", L5.valeurs.join(" ") === "1 3/4 ½ 1/4 0");
  verifier("Ł5 : ¬(1/4) = 3/4 et 3/4 → 1/4 = ½", L5.non("1/4") === "3/4" && L5.imp("3/4", "1/4") === "½");
  verifier("Ł2 est la logique classique", lukasiewicz(2).valeurs.join("") === "10" && tautologieMatrice(F("p ∨ ¬p"), lukasiewicz(2)).valide);
  verifier("Ł5 ⊭ p ∨ ¬p ∨ (p ↔ ¬p) (valide en Ł3, pas en Ł5 : 2 divise 4 mais pas l'inverse)", !tautologieMatrice(F("p ∨ ¬p ∨ (p ↔ ¬p)"), L5).valide);
  verifier("Ł5 ⊨ p → p et le raisonnement de transitivité", tautologieMatrice(F("(p → q) → ((q → r) → (p → r))"), L5).valide);
  verifier("Ł4 ⊭ (p → (p → q)) → (p → q) (la contraction échoue en Łn, n ≥ 3)", !tautologieMatrice(F("(p → (p → q)) → (p → q)"), lukasiewicz(4)).valide);
  verifier("Łn : n hors limites refusé", lance(() => lukasiewicz(1)) !== null);
}

/* Kleene fort K3 */
verifier("K3 n'a aucune tautologie : p ∨ ¬p", !valide("p ∨ ¬p", K3));
verifier("K3 : p → p n'est pas valide", !valide("p → p", K3));
verifier("K3 : toute formule est non désignée quand tout vaut ½", ["p → p", "p ∨ ¬p", "¬(p ∧ ¬p)", "(p ∧ q) → p"].every((s) => !valide(s, K3)));
verifier("K3 : explosion valide", suit(["p ∧ ¬p"], "q", K3));
verifier("K3 : modus ponens valide", suit(["p", "p → q"], "q", K3));
verifier("K3 : syllogisme disjonctif valide", suit(["p ∨ q", "¬p"], "q", K3));
verifier("K3 : p ⊨ p ∨ q", suit(["p"], "p ∨ q", K3));
verifier("K3 : ⊨ p ∨ ¬p échoue mais p ∨ ¬p ⊨ p ∨ ¬p tient", suit(["p ∨ ¬p"], "p ∨ ¬p", K3));
verifier("K3 : ¬(p ∧ q) ≡ ¬p ∨ ¬q (De Morgan)", equivalentesMatrice(F("¬(p ∧ q)"), F("¬p ∨ ¬q"), K3).ok);
verifier("K3 : sur 1 et 0, mêmes valeurs que la logique classique", (() => {
  for (const s of ["p → q", "p ↔ q", "¬(p ∧ q) ∨ r", "(p → q) ∧ (q → r)"]) {
    for (const v of valuationsMatrice(["p", "q", "r"], K3)) {
      if (Object.values(v).includes("½")) continue;
      const a = valeurMatrice(F(s), v, K3);
      const b = valeurMatrice(F(s), v, CL);
      if (a !== b) return false;
    }
  }
  return true;
})());
verifier("K3 est consistante : p ∧ ¬p n'est pas satisfiable", !satisfiableMatrice(F("p ∧ ¬p"), K3).satisfiable);

/* LP */
verifier("LP ⊨ p ∨ ¬p", valide("p ∨ ¬p", LP));
verifier("LP ⊨ p → p", valide("p → p", LP));
verifier("LP : explosion invalide, contre-exemple p = B, q = F", (() => {
  const r = consequenceMatrice([F("p ∧ ¬p")], F("q"), LP);
  return !r.valide && r.contreExemple?.p === "B" && r.contreExemple?.q === "F";
})());
verifier("LP : modus ponens p, p → q ⊨ q échoue", !suit(["p", "p → q"], "q", LP));
verifier("LP : syllogisme disjonctif échoue", !suit(["p ∨ q", "¬p"], "q", LP));
verifier("LP : p ∧ ¬p est satisfiable (dialétheia)", satisfiableMatrice(F("p ∧ ¬p"), LP).valuation?.p === "B");
verifier("LP : mêmes tautologies que la logique classique (échantillon)", ["p → p", "(p ∧ (p → q)) → q", "(p → q) → (¬q → ¬p)", "p ∨ ¬p", "¬¬p → p", "(p → (q → r)) → ((p → q) → (p → r))"].every((s) => valide(s, LP) === (statut(F(s)).statut === "tautologie")));
verifier("LP : mêmes tautologies que le classique, négatif (échantillon de non-tautologies)", ["p → q", "p ∧ q", "p ∨ q → p"].every((s) => !valide(s, LP)));
verifier("LP : p ⊨ p ∨ q et p ∧ q ⊨ p", suit(["p"], "p ∨ q", LP) && suit(["p ∧ q"], "p", LP));
verifier("LP : ¬¬p ⊨ p", suit(["¬¬p"], "p", LP));

/* Bochvar B3 */
verifier("B3 : l'absurde contamine (p ∧ q avec q = A)", valeurMatrice(F("p ∧ q"), { p: "F", q: "A" }, B3) === "A" && valeurMatrice(F("p ∨ q"), { p: "V", q: "A" }, B3) === "A");
verifier("K3 ne contamine pas : F ∧ ½ = F", valeurMatrice(F("p ∧ q"), { p: "0", q: "½" }, K3) === "0");
verifier("B3 : ¬A = A", B3.non("A") === "A");
verifier("B3 n'a aucune tautologie : p → p", !valide("p → p", B3));
verifier("B3 : tiers exclu invalide", !valide("p ∨ ¬p", B3));
verifier("B3 : p ⊨ p ∨ q échoue (contre-exemple q = A)", (() => {
  const r = consequenceMatrice([F("p")], F("p ∨ q"), B3);
  return !r.valide && r.contreExemple?.q === "A";
})());
verifier("B3 : explosion valide (prémisse jamais désignée)", suit(["p ∧ ¬p"], "q", B3));
verifier("B3 : modus ponens valide", suit(["p", "p → q"], "q", B3));
verifier("B3 : p ∨ q ⊨ q ∨ p", suit(["p ∨ q"], "q ∨ p", B3));
verifier("B3 : toute formule est A quand toutes les variables sont A", ["p → p", "p ∨ ¬p", "¬¬p"].every((s) => valeurMatrice(F(s), { p: "A" }, B3) === "A"));

/* FDE à quatre valeurs */
verifier("FDE : valeurs V, B, N, F ; désignées V et B", FDE.valeurs.join("") === "VBNF" && FDE.designees.join("") === "VB");
verifier("FDE : ¬B = B, ¬N = N, ¬V = F", FDE.non("B") === "B" && FDE.non("N") === "N" && FDE.non("V") === "F");
verifier("FDE : B ∧ N = F et B ∨ N = V (ordre de vérité)", FDE.et("B", "N") === "F" && FDE.ou("B", "N") === "V");
verifier("FDE : tiers exclu invalide (p = N)", (() => {
  const r = tautologieMatrice(F("p ∨ ¬p"), FDE);
  return !r.valide && r.contreExemple?.p === "N";
})());
verifier("FDE : p ∧ ¬p ∨ q ⊭ ... explosion invalide", !suit(["p ∧ ¬p"], "q", FDE));
verifier("FDE : syllogisme disjonctif invalide", !suit(["p ∨ q", "¬p"], "q", FDE));
verifier("FDE : p ∧ q ⊨ p", suit(["p ∧ q"], "p", FDE));
verifier("FDE : p ⊨ p ∨ q", suit(["p"], "p ∨ q", FDE));
verifier("FDE : p ⊨ q ∨ ¬q échoue (pas de pertinence : q = N)", !suit(["p"], "q ∨ ¬q", FDE));
verifier("FDE : p ∧ ¬p ⊨ q ∨ ¬q échoue", !suit(["p ∧ ¬p"], "q ∨ ¬q", FDE));
verifier("FDE : aucune tautologie", ["p → p", "p ∨ ¬p", "¬(p ∧ ¬p)"].every((s) => !valide(s, FDE)));
verifier("FDE : ¬¬p ≡ p, De Morgan, distribution, absorption", [
  ["¬¬p", "p"],
  ["¬(p ∧ q)", "¬p ∨ ¬q"],
  ["¬(p ∨ q)", "¬p ∧ ¬q"],
  ["p ∧ (q ∨ r)", "(p ∧ q) ∨ (p ∧ r)"],
  ["p ∨ (q ∧ r)", "(p ∨ q) ∧ (p ∨ r)"],
  ["p ∧ (p ∨ q)", "p"],
].every(([a, b]) => equivalentesMatrice(F(a), F(b), FDE).ok));
verifier("FDE : p ∧ (¬p ∨ q) et p ∧ q ne sont pas équivalentes", !equivalentesMatrice(F("p ∧ (¬p ∨ q)"), F("p ∧ q"), FDE).ok);
verifier("FDE : p ∧ (¬p ∨ q) ⊨ q échoue mais p ∧ q ⊨ q tient", !suit(["p ∧ (¬p ∨ q)"], "q", FDE) && suit(["p ∧ q"], "q", FDE));
verifier("FDE : interdéductibilité de p ∧ (q ∨ r) et (p ∧ q) ∨ (p ∧ r)", interdeductiblesMatrice(F("p ∧ (q ∨ r)"), F("(p ∧ q) ∨ (p ∧ r)"), FDE));
verifier("FDE : ordre de vérité F ≤ B, F ≤ N, B ≤ V, N ≤ V ; B et N incomparables", ordreFDE("F", "B", "verite") && ordreFDE("F", "N", "verite") && ordreFDE("B", "V", "verite") && ordreFDE("N", "V", "verite") && !ordreFDE("B", "N", "verite") && !ordreFDE("N", "B", "verite"));
verifier("FDE : ordre d'information N ≤ V, N ≤ F, V ≤ B, F ≤ B ; V et F incomparables", ordreFDE("N", "V", "information") && ordreFDE("N", "F", "information") && ordreFDE("V", "B", "information") && ordreFDE("F", "B", "information") && !ordreFDE("V", "F", "information") && !ordreFDE("F", "V", "information"));
verifier("FDE : ∧ est la borne inférieure et ∨ la borne supérieure de l'ordre de vérité", (() => {
  const vs = FDE.valeurs;
  for (const a of vs) {
    for (const b of vs) {
      const m = FDE.et(a, b);
      const j = FDE.ou(a, b);
      if (!ordreFDE(m, a, "verite") || !ordreFDE(m, b, "verite") || !ordreFDE(a, j, "verite") || !ordreFDE(b, j, "verite")) return false;
      for (const c of vs) {
        if (ordreFDE(c, a, "verite") && ordreFDE(c, b, "verite") && !ordreFDE(c, m, "verite")) return false;
        if (ordreFDE(a, c, "verite") && ordreFDE(b, c, "verite") && !ordreFDE(j, c, "verite")) return false;
      }
    }
  }
  return true;
})());
verifier("FDE : ¬ renverse l'ordre de vérité et conserve l'ordre d'information", FDE.valeurs.every((a) => FDE.valeurs.every((b) => ordreFDE(a, b, "verite") === ordreFDE(FDE.non(b), FDE.non(a), "verite") && ordreFDE(a, b, "information") === ordreFDE(FDE.non(a), FDE.non(b), "information"))));
verifier("FDE : une valeur inconnue est refusée", lance(() => ordreFDE("X", "V", "verite")) !== null);

/* Gödel G3 */
verifier("G3 ⊭ p ∨ ¬p", !valide("p ∨ ¬p", G3));
verifier("G3 ⊭ ¬¬p → p", !valide("¬¬p → p", G3));
verifier("G3 ⊨ (p → q) ∨ (q → p) (prélinéarité)", valide("(p → q) ∨ (q → p)", G3));
verifier("G3 ⊨ ¬p ∨ ¬¬p (tiers exclu faible)", valide("¬p ∨ ¬¬p", G3));
verifier("Ł3 ⊭ ¬p ∨ ¬¬p mais ⊨ (p → q) ∨ (q → p)", !valide("¬p ∨ ¬¬p", L3) && valide("(p → q) ∨ (q → p)", L3));
verifier("G3 ⊨ contraction (p → (p → q)) → (p → q)", valide("(p → (p → q)) → (p → q)", G3));
verifier("G3 ⊨ p → (p ∧ p) et (p → q) → ((q → r) → (p → r))", valide("p → (p ∧ p)", G3) && valide("(p → q) → ((q → r) → (p → r))", G3));
verifier("G3 : (p → q) → q n'est pas ≡ (q → p) → p", !equivalentesMatrice(F("(p → q) → q"), F("(q → p) → p"), G3).ok);

/* Classique */
verifier("classique : accord avec les tables de vérité (statut)", ["p → q", "p ∨ ¬p", "p ∧ ¬p", "(p → q) → (¬q → ¬p)", "(p ↔ q) ↔ (¬p ↔ ¬q)", "p ⊕ q"].every((s) => {
  const g = F(s);
  const attendu = statut(g).statut === "tautologie";
  return tautologieMatrice(g, CL).valide === attendu;
}));
verifier("classique : explosion et modus ponens valides", suit(["p ∧ ¬p"], "q", CL) && suit(["p", "p → q"], "q", CL));
verifier("Hiérarchie : classique, Ł3, G3 valident p → p ; K3, B3, FDE non", [CL, L3, G3, LP].every((M) => valide("p → p", M)) && [K3, B3, FDE].every((M) => !valide("p → p", M)));

/* Erreurs */
verifier("opérateur modal refusé par une matrice", lance(() => valeurMatrice(F("□p", "modale"), { p: "1" }, L3)) instanceof FormuleHorsMatrice);
verifier("valeur hors matrice refusée", lance(() => valeurMatrice(F("p"), { p: "V" }, L3)) !== null);
verifier("valuation incomplète refusée", lance(() => valeurMatrice(F("p ∧ q"), { p: "1" }, L3)) !== null);

/* =====================================================================
 * 2. Logiques floues
 * ===================================================================== */

const T3: TNorme[] = ["lukasiewicz", "godel", "produit"];
const Fl = (s: string) => F(s, "floue");
const verdict = (s: string, t: TNorme) => tautologieFloue(Fl(s), t).verdict;

/* Connecteurs : valeurs exactes */
verifier("⊗ : Łukasiewicz 0.7 ⊗ 0.6 = 3/10, Gödel 0.6, produit 21/50", valeurFloueTexte(Fl("p ⊗ q"), { p: 0.7, q: 0.6 }, "lukasiewicz") === "3/10" && valeurFloueTexte(Fl("p ⊗ q"), { p: 0.7, q: 0.6 }, "godel") === "3/5" && valeurFloueTexte(Fl("p ⊗ q"), { p: 0.7, q: 0.6 }, "produit") === "21/50");
verifier("⊕ : Łukasiewicz min(1, a + b) = 1, Gödel 0.7, produit 0.88", fou(0.7, 0.6, "lukasiewicz") === 1 && fou(0.7, 0.6, "godel") === 0.7 && fou(0.7, 0.6, "produit") === 0.88);
verifier("→ : Łukasiewicz 0.8 → 0.3 = 0.5, Gödel 0.3, produit 3/8", implicationFloue(0.8, 0.3, "lukasiewicz") === 0.5 && implicationFloue(0.8, 0.3, "godel") === 0.3 && implicationFloue(0.8, 0.3, "produit") === 0.375);
verifier("→ vaut 1 quand a ≤ b, pour les trois", T3.every((t) => implicationFloue(0.3, 0.8, t) === 1 && implicationFloue(0.4, 0.4, t) === 1));
verifier("¬ : Łukasiewicz 1 − a ; Gödel et produit : ¬0 = 1, ¬a = 0 sinon", negationFloue(0.3, "lukasiewicz") === 0.7 && negationFloue(0.3, "godel") === 0 && negationFloue(0, "produit") === 1 && negationFloue(1, "godel") === 0);
verifier("↔ : Łukasiewicz 1 − |a − b| = 9/10", equivalenceFloue(0.7, 0.6, "lukasiewicz") === 0.9);
verifier("exactitude : 0.1 ⊕ 0.2 = 3/10 exactement (pas 0.30000000000000004)", valeurFloueTexte(Fl("p ⊕ q"), { p: 0.1, q: 0.2 }, "lukasiewicz") === "3/10" && valeurFloue(Fl("p ⊕ q"), { p: 0.1, q: 0.2 }, "lukasiewicz") === 0.3);
verifier("∧ = min et ∨ = max pour les trois t-normes", T3.every((t) => valeurFloue(Fl("p ∧ q"), { p: 0.3, q: 0.9 }, t) === 0.3 && valeurFloue(Fl("p ∨ q"), { p: 0.3, q: 0.9 }, t) === 0.9));
verifier("valeur sous une valuation en fractions exactes (1/3)", valeurFloueTexte(Fl("p ⊗ q"), { p: "1/3", q: "1/3" }, "produit") === "1/9" && valeurFloueTexte(Fl("p → q"), { p: "2/3", q: "1/3" }, "produit") === "1/2");
verifier("constantes ⊤ et ⊥", valeurFloue(Fl("⊥ → p"), { p: 0.2 }, "godel") === 1 && valeurFloue(Fl("p ⊗ ⊥"), { p: 0.2 }, "lukasiewicz") === 0);
verifier("degré hors de [0, 1] refusé", lance(() => valeurFloue(Fl("p"), { p: 1.5 }, "godel")) !== null);
verifier("opérateur modal refusé en logique floue", lance(() => tautologieFloue(F("□p", "modale"), "godel")) instanceof FormuleNonFloue);
verifier("résidu : a ⊗ (a → b) ≤ b et maximalité (grille), pour les trois t-normes", T3.every((t) => {
  const pas = [0, 0.1, 0.25, 0.5, 0.7, 0.9, 1];
  for (const a of pas) for (const b of pas) {
    const r = implicationFloue(a, b, t);
    if (fet(a, r, t) > b + 1e-12) return false;
    for (const c of pas) if (fet(a, c, t) <= b + 1e-12 && c > r + 1e-12) return false;
  }
  return true;
}));

/* Tautologies de référence */
verifier("Łuk. : p → p", verdict("p → p", "lukasiewicz") === "oui");
verifier("Łuk. : p ∨ ¬p n'est pas une tautologie, contre-modèle p = 1/2 vérifié", (() => {
  const r = tautologieFloue(Fl("p ∨ ¬p"), "lukasiewicz");
  return r.verdict === "non" && r.contreModele?.p === "1/2" && r.valeur === "1/2" && valeurFloueTexte(Fl("p ∨ ¬p"), r.contreModele, "lukasiewicz") === "1/2";
})());
verifier("Łuk. ⊨ ¬¬p → p (involution), Gödel et produit non", verdict("¬¬p → p", "lukasiewicz") === "oui" && verdict("¬¬p → p", "godel") === "non" && verdict("¬¬p → p", "produit") === "non");
verifier("Łuk. ⊨ p ⊕ ¬p, Gödel non", verdict("p ⊕ ¬p", "lukasiewicz") === "oui" && verdict("p ⊕ ¬p", "godel") === "non");
verifier("prélinéarité (p → q) ∨ (q → p) valide dans les trois", T3.every((t) => verdict("(p → q) ∨ (q → p)", t) === "oui"));
verifier("transitivité (p → q) → ((q → r) → (p → r)) valide dans les trois", T3.every((t) => verdict("(p → q) → ((q → r) → (p → r))", t) === "oui"));
verifier("modus ponens interne p ⊗ (p → q) → q valide dans les trois", T3.every((t) => verdict("p ⊗ (p → q) → q", t) === "oui"));
verifier("divisibilité p ∧ q ↔ p ⊗ (p → q) valide dans les trois (axiome de BL)", T3.every((t) => verdict("p ∧ q ↔ p ⊗ (p → q)", t) === "oui"));
verifier("p ⊗ ¬p → q valide dans les trois", T3.every((t) => verdict("p ⊗ ¬p → q", t) === "oui"));
verifier("¬(p ⊗ ¬p) valide dans les trois", T3.every((t) => verdict("¬(p ⊗ ¬p)", t) === "oui"));
verifier("idempotence p → p ⊗ p : Gödel seulement", verdict("p → p ⊗ p", "godel") === "oui" && verdict("p → p ⊗ p", "lukasiewicz") === "non" && verdict("p → p ⊗ p", "produit") === "non");
verifier("p ∧ q → p ⊗ q : Gödel seulement", verdict("p ∧ q → p ⊗ q", "godel") === "oui" && verdict("p ∧ q → p ⊗ q", "lukasiewicz") === "non" && verdict("p ∧ q → p ⊗ q", "produit") === "non");
verifier("contraction (p → (p → q)) → (p → q) : Gödel seulement", verdict("(p → (p → q)) → (p → q)", "godel") === "oui" && verdict("(p → (p → q)) → (p → q)", "lukasiewicz") === "non" && verdict("(p → (p → q)) → (p → q)", "produit") === "non");
verifier("tiers exclu faible ¬p ∨ ¬¬p : Gödel et produit, pas Łukasiewicz", verdict("¬p ∨ ¬¬p", "godel") === "oui" && verdict("¬p ∨ ¬¬p", "produit") === "oui" && verdict("¬p ∨ ¬¬p", "lukasiewicz") === "non");
verifier("(¬p → ¬q) → (q → p) : Łukasiewicz seulement", verdict("(¬p → ¬q) → (q → p)", "lukasiewicz") === "oui" && verdict("(¬p → ¬q) → (q → p)", "godel") === "non");
verifier("Wajsberg (p → q) → q ≡ (q → p) → p : Łukasiewicz seulement", verdict("((p → q) → q) ↔ ((q → p) → p)", "lukasiewicz") === "oui" && verdict("((p → q) → q) ↔ ((q → p) → p)", "godel") === "non");
verifier("annulation ¬¬r → ((p ⊗ r → q ⊗ r) → (p → q)) : produit et Łukasiewicz, pas Gödel", verdict("¬¬r → ((p ⊗ r → q ⊗ r) → (p → q))", "produit") === "oui" && verdict("¬¬r → ((p ⊗ r → q ⊗ r) → (p → q))", "lukasiewicz") === "oui" && verdict("¬¬r → ((p ⊗ r → q ⊗ r) → (p → q))", "godel") === "non");
verifier("Łuk. : p ∨ ¬p ∨ (p ↔ ¬p) n'est pas valide sur [0, 1] (contre-modèle 2/3 ou 1/3, vérifié)", (() => {
  const r = tautologieFloue(Fl("p ∨ ¬p ∨ (p ↔ ¬p)"), "lukasiewicz");
  return r.verdict === "non" && valeurFloueTexte(Fl("p ∨ ¬p ∨ (p ↔ ¬p)"), r.contreModele ?? {}, "lukasiewicz") === r.valeur && r.valeur !== "1";
})());
verifier("Łuk. : la formule de Lukasiewicz de Ł3 mais pas de Ł∞ sépare Ł3 de Ł : tautologie de Ł3 non valide ici", valide("p ∨ ¬p ∨ (p ↔ ¬p)", L3) && verdict("p ∨ ¬p ∨ (p ↔ ¬p)", "lukasiewicz") === "non");
verifier("formule sans variable : ⊥ → ⊥ valide, ⊥ non", verdict("⊥ → ⊥", "godel") === "oui" && verdict("⊥", "produit") === "non" && verdict("⊥ → ⊥", "lukasiewicz") === "oui");
verifier("antitautologie : p ⊗ ¬p est toujours 0 pour Gödel et produit, pas pour Łukasiewicz", toujoursNulle(Fl("p ⊗ ¬p"), "godel").verdict === "oui" && toujoursNulle(Fl("p ⊗ ¬p"), "produit").verdict === "oui" && toujoursNulle(Fl("p ⊗ ¬p"), "lukasiewicz").verdict === "oui");
verifier("compareTNormes rend les trois verdicts", (() => {
  const r = compareTNormes(Fl("p → p ⊗ p"));
  return r.godel.verdict === "oui" && r.lukasiewicz.verdict === "non" && r.produit.verdict === "non";
})());
verifier("produit avec ⊕ : contre-modèle trouvé (p ⊕ ¬p, p = 1/2)", (() => {
  const r = tautologieFloue(Fl("p ⊕ ¬p"), "produit");
  return r.verdict === "non" && r.valeur !== "1";
})());
verifier("produit avec ⊕ valide : « inconnu » honnête, jamais « oui »", tautologieFloue(Fl("p → p ⊕ q"), "produit").verdict === "inconnu");
verifier("Gödel avec ⊕ = max : p → p ⊕ q valide", verdict("p → p ⊕ q", "godel") === "oui");
verifier("Łuk. : p → p ⊕ q valide", verdict("p → p ⊕ q", "lukasiewicz") === "oui");
verifier("Łuk. : p ⊗ q → p ∧ q valide dans les trois", T3.every((t) => verdict("p ⊗ q → p ∧ q", t) === "oui"));
verifier("Łuk. : formule à trois variables (p → q) ⊗ (q → r) → (p → r)", T3.every((t) => verdict("(p → q) ⊗ (q → r) → (p → r)", t) === "oui"));
verifier("Łuk. : (p ⊕ q) ⊗ (p ⊕ r) → p ⊕ (q ⊗ r) : McNaughton, contre-modèle exact ou valide, vérifié", (() => {
  const r = tautologieFloue(Fl("(p ⊕ q) ⊗ (p ⊕ r) → p ⊕ (q ⊗ r)"), "lukasiewicz");
  return r.verdict === "oui" || (r.verdict === "non" && r.valeur !== "1");
})());

/* Gödel : les ordres faibles */
verifier("ordres faibles : 1, 3, 11, 51 pour n = 0.. (entre 0 et 1)", compterOrdresFaibles(0) === 1 && compterOrdresFaibles(1) === 3 && compterOrdresFaibles(2) === 11 && compterOrdresFaibles(3) === 51);
verifier("Gödel : plus de 7 variables → inconnu", tautologieFloue(Fl("p ∨ q ∨ r ∨ s ∨ t ∨ u ∨ v ∨ w"), "godel").verdict === "inconnu");

/* Validation croisée : décision exacte contre grille, sur des formules aléatoires (graine fixe) */
{
  let graine = 20260101;
  const alea = (n: number) => {
    graine = (graine * 1103515245 + 12345) % 2147483648;
    return Math.floor((graine / 2147483648) * n);
  };
  const vars = ["p", "q", "r"];
  const ops = ["∧", "∨", "→", "↔", "⊗", "⊕"];
  const gen = (d: number): string => {
    if (d === 0 || alea(5) === 0) return vars[alea(vars.length)];
    if (alea(4) === 0) return `¬${gen(d - 1)}`;
    return `(${gen(d - 1)} ${ops[alea(ops.length)]} ${gen(d - 1)})`;
  };
  const formules: Formule[] = [];
  while (formules.length < 60) {
    const s = `${gen(3)} → ${gen(2)}`;
    try {
      formules.push(Fl(s));
    } catch {
      /* on tire une autre formule */
    }
  }
  const pas = ["0", "1", "1/2", "1/3", "2/3", "1/4", "3/4", "1/5", "2/5", "3/5", "4/5"];
  for (const t of T3) {
    let sain = true;
    let complet = true;
    let nbOui = 0;
    let nbNon = 0;
    let detail = "";
    for (const g of formules) {
      const r = tautologieFloue(g, t);
      const atomesDe = vars.filter((x) => JSON.stringify(g).includes(`"${x}"`));
      let echecGrille = false;
      const idx = atomesDe.map(() => 0);
      for (;;) {
        const v: Record<string, string> = {};
        atomesDe.forEach((x, i) => {
          v[x] = pas[idx[i]];
        });
        if (valeurFloueTexte(g, v, t) !== "1") {
          echecGrille = true;
          break;
        }
        let i = atomesDe.length - 1;
        while (i >= 0 && idx[i] === pas.length - 1) {
          idx[i] = 0;
          i--;
        }
        if (i < 0) break;
        idx[i]++;
      }
      if (r.verdict === "oui") nbOui++;
      if (r.verdict === "non") nbNon++;
      if (r.verdict === "oui" && echecGrille) {
        sain = false;
        detail = JSON.stringify(g);
      }
      if (echecGrille && r.verdict !== "non" && !(t === "produit" && r.verdict === "inconnu")) {
        complet = false;
        detail = JSON.stringify(g);
      }
      if (r.verdict === "non" && valeurFloueTexte(g, r.contreModele ?? {}, t) === "1") sain = false;
    }
    verifier(`validation croisée (${t}) : jamais de « oui » faux`, sain, detail);
    verifier(`validation croisée (${t}) : tout échec de grille est détecté`, complet, detail);
    verifier(`validation croisée (${t}) : l'échantillon contient des « oui » et des « non »`, nbOui > 0 && nbNon > 0, `${nbOui} oui, ${nbNon} non`);
  }
}

/* Ensembles flous discrets */
{
  const U = ["a", "b", "c", "d"];
  const A = { a: 1, b: 0.7, c: 0.2 };
  const B = { b: 0.4, c: 0.9, d: 1 };
  verifier("degré d'appartenance : élément absent = 0", degreAppartenance(A, "d") === 0 && degreAppartenance(A, "b") === 0.7);
  verifier("complément de Zadeh", JSON.stringify(complementFlou(A, U)) === JSON.stringify({ b: 0.3, c: 0.8, d: 1 }));
  verifier("intersection min (Gödel) et union max", JSON.stringify(intersectionFloue(A, B, U, "godel")) === JSON.stringify({ b: 0.4, c: 0.2 }) && JSON.stringify(unionFloue(A, B, U, "godel")) === JSON.stringify({ a: 1, b: 0.7, c: 0.9, d: 1 }));
  verifier("intersection produit et union a + b − ab", JSON.stringify(intersectionFloue(A, B, U, "produit")) === JSON.stringify({ b: 0.28, c: 0.18 }) && unionFloue(A, B, U, "produit").c === 0.92);
  verifier("intersection de Łukasiewicz max(0, a + b − 1) et union min(1, a + b)", JSON.stringify(intersectionFloue(A, B, U, "lukasiewicz")) === JSON.stringify({ b: 0.1, c: 0.1 }) && unionFloue(A, B, U, "lukasiewicz").b === 1);
  verifier("différence A \\ B = A ∩ ¬B", JSON.stringify(differenceFloue(A, B, U, "godel")) === JSON.stringify({ a: 1, b: 0.6, c: 0.1 }));
  verifier("support, noyau, hauteur, normalisation", supportFlou(A, U).join("") === "abc" && noyauFlou(A, U).join("") === "a" && hauteurFloue(B, U) === 1 && estNormalise(A, U) && !estNormalise({ a: 0.5 }, U));
  verifier("α-coupes forte et faible", coupeAlpha(A, 0.7, U).join("") === "ab" && coupeAlpha(A, 0.7, U, true).join("") === "a");
  verifier("cardinal scalaire exact : 1 + 0.7 + 0.2 = 1.9", cardinalFlou(A, U) === 1.9);
  verifier("inclusion de Zadeh et degré d'inclusion", inclusionFloue({ b: 0.3 }, A, U) && !inclusionFloue(A, B, U) && degreInclusion(A, B, U, "godel") === 0 && degreInclusion({ b: 0.3 }, A, U, "lukasiewicz") === 1);
  verifier("degré d'inclusion de Łukasiewicz : inf(1 − a + b)", degreInclusion(A, { a: 1, b: 0.5, c: 0.2 }, U, "lukasiewicz") === 0.8);
  verifier("lois de De Morgan sur les ensembles (Gödel, Łukasiewicz)", (["godel", "lukasiewicz"] as TNorme[]).every((t) => JSON.stringify(complementFlou(intersectionFloue(A, B, U, t), U)) === JSON.stringify(unionFloue(complementFlou(A, U), complementFlou(B, U), U, t))));
}

/* =====================================================================
 * 3. Logique de la pertinence
 * ===================================================================== */

const Pe = (s: string) => F(s, "pertinence");

/* Partage de variables */
verifier("partage : p → (q → p) partage p", partageVariables(Pe("p → (q → p)")).ok && partageVariables(Pe("p → (q → p)")).communes.join("") === "p");
verifier("partage : (p ∧ ¬p) → q n'en partage pas", !partageVariables(Pe("(p ∧ ¬p) → q")).ok);
verifier("partage : p → (q ∨ ¬q) n'en partage pas", !partageVariables(Pe("p → (q ∨ ¬q)")).ok);
verifier("partage : une formule qui n'est pas une implication n'est pas concernée", !partageVariables(Pe("p ∧ q")).applicable);
verifier("partage partout : p → (q → r) échoue (au sommet), q → r échoue aussi", (() => {
  const r = partageVariablesPartout(Pe("p → (q → r)"));
  return !r.toutes && r.implications.length === 2 && r.implications.every((i) => !i.ok);
})());
verifier("partage partout : (p → p) → (p → p) passe partout", partageVariablesPartout(Pe("(p → p) → (p → p)")).toutes);
verifier("partage : les métavariables comptent comme des variables", partageVariables(Pe("φ → (ψ → φ)")).communes.join("") === "φ");

/* Paradoxes */
{
  const resultats = verifierParadoxes();
  verifier("sept paradoxes + linéarité répertoriés", resultats.length === PARADOXES.length && PARADOXES.length >= 8);
  for (const r of resultats) {
    verifier(`paradoxe « ${r.nom} » : classiquement valide`, r.classiquementValide);
    const attendu = r.id !== "linearite";
    verifier(`paradoxe « ${r.nom} » : ${attendu ? "refuté dans R (partage ou RM3)" : "non réfuté par RM3 (valide dans RM : non-théorème de R par la littérature)"}`, r.refutation.refutee === attendu);
  }
  verifier("explosion : refutée par le partage de variables", resultats.find((r) => r.id === "explosion")?.refutation.par === "partage de variables");
  verifier("affirmation du conséquent : refutée par RM3 avec contre-exemple", (() => {
    const r = resultats.find((x) => x.id === "affirmation-consequent");
    return r?.refutation.par === "matrice RM3" && r.refutation.contreExemple !== undefined;
  })());
  verifier("(p → q) → ((p ∧ r) → q) n'est pas un paradoxe : non refutée, partage ok", !refuterTheoremeDeR(Pe("(p → q) → ((p ∧ r) → q)")).refutee);
}

/* RM3 */
verifier("RM3 : valeurs + 0 −, désignées + et 0", MATRICE_RM3.valeurs.join("") === "+0-" && MATRICE_RM3.designees.join("") === "+0");
verifier("RM3 : a → b = ¬a ∨ b si a ≤ b, ¬a ∧ b sinon", MATRICE_RM3.imp("0", "+") === "+" && MATRICE_RM3.imp("+", "0") === "-" && MATRICE_RM3.imp("0", "0") === "0" && MATRICE_RM3.imp("-", "-") === "+" && MATRICE_RM3.imp("0", "-") === "-");
verifier("RM3 ⊨ p → p et p ∨ ¬p", tautologieMatrice(Pe("p → p"), MATRICE_RM3).valide && tautologieMatrice(Pe("p ∨ ¬p"), MATRICE_RM3).valide);
verifier("RM3 ⊨ mingle p → (p → p) (théorème de RM, pas de R)", tautologieMatrice(Pe("p → (p → p)"), MATRICE_RM3).valide);
verifier("RM3 ⊭ p → (q → p) (contre-exemple fourni)", !tautologieMatrice(Pe("p → (q → p)"), MATRICE_RM3).valide);
verifier("RM3 ⊭ (p ∧ ¬p) → q", !tautologieMatrice(Pe("(p ∧ ¬p) → q"), MATRICE_RM3).valide);
verifier("RM3 ⊨ contraposition (p → q) → (¬q → ¬p)", tautologieMatrice(Pe("(p → q) → (¬q → ¬p)"), MATRICE_RM3).valide);
verifier("RM3 ⊨ réduction à l'absurde (p → ¬p) → ¬p", tautologieMatrice(Pe("(p → ¬p) → ¬p"), MATRICE_RM3).valide);
verifier("RM3 : modus ponens p, p → q ⊨ q valide (conséquence)", consequenceMatrice([Pe("p"), Pe("p → q")], Pe("q"), MATRICE_RM3).valide);
verifier("sansFusion : p ∘ q devient ¬(p → ¬q)", JSON.stringify(sansFusion(Pe("p ∘ q"))) === JSON.stringify(Pe("¬(p → ¬q)")));
verifier("refuter : constante ⊥ refusée", lance(() => refuterTheoremeDeR(F("p → ⊥", "pertinence"))) !== null);

/* Premier degré (FDE) */
{
  const cas: [string, string, boolean][] = [
    ["p ∧ q", "p", true],
    ["p", "p ∨ q", true],
    ["p ∧ ¬p", "q", false],
    ["p", "q ∨ ¬q", false],
    ["(p ∨ q) ∧ ¬p", "q", false],
    ["p ∧ (q ∨ r)", "(p ∧ q) ∨ (p ∧ r)", true],
    ["(p ∧ q) ∨ (p ∧ r)", "p ∧ (q ∨ r)", true],
    ["¬(p ∧ q)", "¬p ∨ ¬q", true],
    ["¬¬p", "p", true],
    ["p", "¬¬p", true],
    ["p ∧ ¬p", "p", true],
    ["p ∧ ¬p", "¬q ∨ q", false],
    ["p ∧ ¬p", "p ∧ ¬p", true],
    ["p ∨ q", "p", false],
    ["p", "p ∧ q", false],
    ["¬(p ∨ q)", "¬p", true],
    ["p ∧ (¬p ∨ q)", "q", false],
    ["p ∧ q", "q ∧ p", true],
  ];
  for (const [a, b, attendu] of cas) {
    const r = implicationPremierDegre(Pe(a), Pe(b));
    verifier(`premier degré : ${a} → ${b} ${attendu ? "valide" : "non valide"} dans FDE`, r.valide === attendu, r.explication);
    verifier(`premier degré : le critère d'Anderson–Belnap s'accorde (${a} → ${b})`, r.critere === r.valide);
  }
  verifier("premier degré : contre-exemple à quatre valeurs pour p ∧ ¬p → q", (() => {
    const r = implicationPremierDegre(Pe("p ∧ ¬p"), Pe("q"));
    return r.contreExemple?.p === "B" && ["N", "F"].includes(r.contreExemple?.q ?? "") && r.explication.includes("aucun littéral");
  })());
  verifier("premier degré : jugerPremierDegre lit la formule A → B entière", jugerPremierDegre(Pe("p ∧ q → p")).valide && !jugerPremierDegre(Pe("p → q")).valide);
  verifier("premier degré : une implication imbriquée est refusée", lance(() => implicationPremierDegre(Pe("p → q"), Pe("r"))) !== null);
  verifier("premier degré : l'accord critère/matrice sur toutes les paires d'un échantillon de 10 formules", (() => {
    const fs = ["p", "¬p", "p ∧ q", "p ∨ q", "¬(p ∧ q)", "p ∧ ¬p", "q ∨ ¬q", "(p ∨ q) ∧ ¬p", "¬¬q", "(p ∧ q) ∨ r"].map(Pe);
    for (const a of fs) for (const b of fs) {
      const r = implicationPremierDegre(a, b);
      if (r.valide !== r.critere) return false;
    }
    return true;
  })());
}

/* Hilbert de R */
{
  verifier("R : treize axiomes nommés, sans doublon", AXIOMES_R.length === 13 && new Set(AXIOMES_R.map((a) => a.nom)).size === 13);
  verifier("R : les schémas s'analysent (métavariables φ, ψ, χ)", formulesAxiomesR(true).length === 15);
  for (const a of [...formulesAxiomesR(true)]) {
    verifier(`axiome « ${a.nom} » valide dans RM3 (donc non refuté)`, !refuterTheoremeDeR(a.formule).refutee);
  }
  verifier("axiomes de fusion : deux", AXIOMES_R_FUSION.length === 2);
  verifier("exercice : la solution est acceptée", verifierPreuveR(EXERCICE_PREUVE_R.solution).ok);
  verifier("exercice : la dernière ligne est le but", EXERCICE_PREUVE_R.solution[EXERCICE_PREUVE_R.solution.length - 1].formule === EXERCICE_PREUVE_R.but);
  const mauvais: LignePreuveR[] = [...EXERCICE_PREUVE_R.solution];
  verifier("preuve : un modus ponens à l'envers est refusé", !verifierPreuveR([...mauvais.slice(0, 3), { formule: "(p → (p ∨ q)) → ((p ∧ q) → (p ∨ q))", justification: { type: "mp", de: [3, 1] } }]).ok);
  verifier("preuve : une fausse instance d'axiome est refusée", !verifierPreuveR([{ formule: "p → (q → p)", justification: { type: "axiome", nom: "identité" } }]).ok);
  verifier("preuve : K n'est instance d'aucun axiome (affirmation du conséquent)", AXIOMES_R.every((a) => !verifierPreuveR([{ formule: "p → (q → p)", justification: { type: "axiome", nom: a.nom } }]).ok));
  verifier("preuve : citer une ligne postérieure est refusé", !verifierPreuveR([{ formule: "p", justification: { type: "mp", de: [1, 2] } }]).ok);
  verifier("preuve : axiome inconnu refusé", !verifierPreuveR([{ formule: "p → p", justification: { type: "axiome", nom: "inexistant" } }]).ok);
  verifier("preuve : identité et adjonction", verifierPreuveR([
    { formule: "p → p", justification: { type: "axiome", nom: "identité" } },
    { formule: "(p → p) ∧ (p → p)", justification: { type: "adj", de: [1, 1] } },
  ]).ok);
  verifier("preuve : même instance d'une métavariable exigée (φ → φ ne s'apparie pas à p → q)", !verifierPreuveR([{ formule: "p → q", justification: { type: "axiome", nom: "identité" } }]).ok);
  verifier("preuve : formule mal écrite signalée", !verifierPreuveR([{ formule: "p →", justification: { type: "hypothese" } }]).ok);
}

/* Modèles de Routley–Meyer */
{
  // Un monde normal « 0 » et un monde « 1 » ; R000, R011, R101, R111, R110 ; * = identité ; p vrai en 0, q vrai en 1.
  const contreK: ModeleRM = { mondes: ["0", "1"], normaux: ["0"], R: [["0", "0", "0"], ["0", "1", "1"], ["1", "0", "1"], ["1", "1", "0"], ["1", "1", "1"]], etoile: { "0": "0", "1": "1" }, valuation: { p: ["0"], q: ["1"] } };
  verifier("RM : le modèle fourni respecte les conditions de cadre", verifierModeleRM(contreK).ok, JSON.stringify(verifierModeleRM(contreK).conditions.filter((c) => !c.ok)));
  verifier("RM : p → (q → p) fausse en 0 dans ce modèle", !veriteRM(Pe("p → (q → p)"), contreK, "0") && !valideRM(Pe("p → (q → p)"), contreK).valide);
  verifier("RM : p → p est valide dans ce modèle", valideRM(Pe("p → p"), contreK).valide);
  verifier("RM : la négation passe par l'étoile (¬p en 0 ssi p fausse en 0*)", veriteRM(Pe("¬p"), contreK, "1") && !veriteRM(Pe("¬p"), contreK, "0"));
  verifier("RM : ∧ et ∨ point par point", veriteRM(Pe("p ∨ q"), contreK, "1") && !veriteRM(Pe("p ∧ q"), contreK, "0"));
  verifier("RM : la fusion p ∘ q est vraie en c s'il y a a, b avec Rabc", veriteRM(Pe("p ∘ q"), contreK, "1") && !veriteRM(Pe("p ∘ q"), contreK, "0"));
  verifier("RM : un modèle sans commutativité est signalé", (() => {
    const M: ModeleRM = { ...contreK, R: [["0", "0", "0"], ["0", "1", "1"], ["1", "1", "1"]] };
    const v = verifierModeleRM(M);
    return !v.ok && v.conditions.some((c) => !c.ok && c.nom.startsWith("commutativité"));
  })());
  verifier("RM : une valuation non héréditaire est signalée", (() => {
    // 0 ≤ 1 (R001, avec 0 normal) mais p est vraie en 0 et pas en 1.
    const M: ModeleRM = { ...contreK, R: [["0", "0", "0"], ["0", "0", "1"], ["0", "1", "1"]], valuation: { p: ["0"], q: [] } };
    return verifierModeleRM(M).conditions.some((c) => c.nom === "hérédité des variables" && !c.ok);
  })());
  verifier("RM : mondes mal formés signalés", !verifierModeleRM({ ...contreK, normaux: ["x"] }).ok);
  verifier("RM : recherche d'un contre-modèle à p → (q → p) (≤ 2 mondes), vérifié", (() => {
    const M = chercherContreModeleRM(Pe("p → (q → p)"));
    return M !== null && verifierModeleRM(M).ok && !valideRM(Pe("p → (q → p)"), M).valide;
  })());
  verifier("RM : contre-modèle à (p ∧ ¬p) → q, vérifié", (() => {
    const M = chercherContreModeleRM(Pe("(p ∧ ¬p) → q"));
    return M !== null && verifierModeleRM(M).ok && !valideRM(Pe("(p ∧ ¬p) → q"), M).valide;
  })());
  verifier("RM : pas de contre-modèle à p → p", chercherContreModeleRM(Pe("p → p")) === null);
  for (const a of formulesAxiomesR(true)) {
    verifier(`RM : l'axiome « ${a.nom} » est valide dans tous les cadres de ≤ 2 mondes (cohérence des conditions)`, chercherContreModeleRM(a.formule) === null);
  }
  verifier("RM : la linéarité (p → q) ∨ (q → p) a un contre-modèle (elle n'est pas un théorème de R)", (() => {
    const M = chercherContreModeleRM(Pe("(p → q) ∨ (q → p)"));
    return M !== null && verifierModeleRM(M).ok && !valideRM(Pe("(p → q) ∨ (q → p)"), M).valide;
  })());
  verifier("RM : le syllogisme disjonctif (p ∨ q) ∧ ¬p → q a un contre-modèle", chercherContreModeleRM(Pe("((p ∨ q) ∧ ¬p) → q")) !== null);
}

/* =====================================================================
 * 4. Logique libre
 * ===================================================================== */

const Li = (s: string) => F(s, "libre");
const VARIANTES: VarianteLibre[] = ["positive", "negative", "neutre"];
const lv = (s: string, v: VarianteLibre) => valideLibre(Li(s), v).verdict;
const cons = (prem: string[], concl: string, v: VarianteLibre) => consequenceLibre(prem.map(Li), Li(concl), v).verdict;

/* Évaluation directe sur une structure : a dénote un objet qui n'existe pas */
const pegase: StructureLibre = { interieur: ["1"], exterieur: ["e1"], constantes: { a: "e1", b: "1" }, predicats: { F: new Set(["1", "e1"]), G: new Set<string>() } };
verifier("structure bien formée", verifierStructureLibre(pegase).length === 0);
verifier("structure mal formée : domaines qui se recouvrent", verifierStructureLibre({ ...pegase, exterieur: ["1"] }).length > 0);
verifier("structure mal formée : constante hors des domaines", verifierStructureLibre({ ...pegase, constantes: { a: "zzz" } }).length > 0);
verifier("E!a faux, E!b vrai (a dénote hors du domaine intérieur)", !satisfaitLibre(Li("E!a"), pegase, "positive") && satisfaitLibre(Li("E!b"), pegase, "positive"));
verifier("positive : Fa vraie bien que a n'existe pas", satisfaitLibre(Li("Fa"), pegase, "positive"));
verifier("négative : Fa fausse quand a n'existe pas", !satisfaitLibre(Li("Fa"), pegase, "negative") && valeurLibre(Li("Fa"), pegase, "negative") === "faux");
verifier("neutre : Fa indéterminée quand a n'existe pas", valeurLibre(Li("Fa"), pegase, "neutre") === "indetermine");
verifier("neutre : ¬Fa est aussi indéterminée", valeurLibre(Li("¬Fa"), pegase, "neutre") === "indetermine");
verifier("Fb vraie dans les trois variantes (b existe)", VARIANTES.every((v) => satisfaitLibre(Li("Fb"), pegase, v)));
verifier("les quantificateurs ne parcourent que le domaine intérieur : ∀xGx est vraie à vide de G sauf élément 1", !satisfaitLibre(Li("∀x Gx"), pegase, "positive") && satisfaitLibre(Li("∀x Fx"), pegase, "positive"));
verifier("∃x(x = a) fausse quand a n'existe pas, ∃x(x = b) vraie", !satisfaitLibre(Li("∃x(x = a)"), pegase, "positive") && satisfaitLibre(Li("∃x(x = b)"), pegase, "positive"));
verifier("identité : a = a vraie (positive, neutre), fausse (négative) quand a n'existe pas", satisfaitLibre(Li("a = a"), pegase, "positive") && satisfaitLibre(Li("a = a"), pegase, "neutre") && !satisfaitLibre(Li("a = a"), pegase, "negative"));
verifier("domaine intérieur vide : ∀xFx vraie, ∃xFx fausse", (() => {
  const vide: StructureLibre = { interieur: [], exterieur: ["e1"], constantes: {}, predicats: { F: new Set<string>() } };
  return satisfaitLibre(Li("∀x Fx"), vide, "positive") && !satisfaitLibre(Li("∃x Fx"), vide, "positive");
})());
verifier("∃!x Fx : exactement un élément", (() => {
  const M: StructureLibre = { interieur: ["1", "2"], exterieur: [], constantes: {}, predicats: { F: new Set(["1"]) } };
  const N: StructureLibre = { ...M, predicats: { F: new Set(["1", "2"]) } };
  return satisfaitLibre(Li("∃!x Fx"), M, "positive") && !satisfaitLibre(Li("∃!x Fx"), N, "positive");
})());
verifier("constante non interprétée signalée", lance(() => satisfaitLibre(Li("Fc"), pegase, "positive")) !== null);
verifier("décrire une structure", decrireStructureLibre(pegase).includes("intérieur {1}") && decrireStructureLibre(pegase).includes("a = e1"));

/* Validités de la littérature (Lambert, Nolt, Bencivenga) */
verifier("∀xFx → Fa n'est valide dans aucune variante (instanciation universelle)", VARIANTES.every((v) => lv("∀x Fx → Fa", v) === "non"));
verifier("(∀xFx ∧ E!a) → Fa valide dans les trois", VARIANTES.every((v) => lv("(∀x Fx ∧ E!a) → Fa", v) === "oui"));
verifier("∀xFx → (E!a → Fa) valide dans les trois", VARIANTES.every((v) => lv("∀x Fx → (E!a → Fa)", v) === "oui"));
verifier("Fa → ∃xFx : invalide en positive, valide en négative", lv("Fa → ∃x Fx", "positive") === "non" && lv("Fa → ∃x Fx", "negative") === "oui");
verifier("Fa → ∃xFx : invalide en neutre (Fa indéterminée, ∃xFx fausse)", lv("Fa → ∃x Fx", "neutre") === "non");
verifier("(Fa ∧ E!a) → ∃xFx valide dans les trois (généralisation existentielle)", VARIANTES.every((v) => lv("(Fa ∧ E!a) → ∃x Fx", v) === "oui"));
verifier("E!a → (Fa → ∃xFx) valide dans les trois", VARIANTES.every((v) => lv("E!a → (Fa → ∃x Fx)", v) === "oui"));
verifier("∃x(x = a) ↔ E!a valide dans les trois variantes", VARIANTES.every((v) => lv("∃x(x = a) ↔ E!a", v) === "oui"));
verifier("a = a : valide en positive et en neutre, pas en négative", lv("a = a", "positive") === "oui" && lv("a = a", "neutre") === "oui" && lv("a = a", "negative") === "non");
verifier("E!a → a = a valide dans les trois", VARIANTES.every((v) => lv("E!a → a = a", v) === "oui"));
verifier("∀x(x = x) valide dans les trois, même avec un domaine vide", VARIANTES.every((v) => lv("∀x x = x", v) === "oui"));
verifier("∃x(x = x) n'est pas valide (le domaine intérieur peut être vide)", VARIANTES.every((v) => lv("∃x x = x", v) === "non"));
verifier("∀xFx → ∃xFx n'est pas valide (domaine vide)", VARIANTES.every((v) => lv("∀x Fx → ∃x Fx", v) === "non"));
verifier("∀x E!x valide : les variables parcourent les existants", VARIANTES.every((v) => lv("∀x E!x", v) === "oui"));
verifier("E!a ∨ ¬E!a valide dans les trois (E! est toujours déterminé)", VARIANTES.every((v) => lv("E!a ∨ ¬E!a", v) === "oui"));
verifier("Fa ∨ ¬Fa : valide en positive et en négative, pas en neutre", lv("Fa ∨ ¬Fa", "positive") === "oui" && lv("Fa ∨ ¬Fa", "negative") === "oui" && lv("Fa ∨ ¬Fa", "neutre") === "non");
verifier("¬E!a → ¬Fa : valide en négative seulement", lv("¬E!a → ¬Fa", "negative") === "oui" && lv("¬E!a → ¬Fa", "positive") === "non" && lv("¬E!a → ¬Fa", "neutre") === "non");
verifier("Fa → E!a : valide en négative et neutre... (neutre : indéterminée n'est pas vrai)", lv("Fa → E!a", "negative") === "oui" && lv("Fa → E!a", "positive") === "non");
verifier("∀x(Fx → Gx) → (Fa → Ga) : valide en négative seulement", lv("∀x(Fx → Gx) → (Fa → Ga)", "negative") === "oui" && lv("∀x(Fx → Gx) → (Fa → Ga)", "positive") === "non");
verifier("∀xFx ↔ ∀x(E!x → Fx) valide dans les trois", VARIANTES.every((v) => lv("∀x Fx ↔ ∀x(E!x → Fx)", v) === "oui"));
verifier("∃xFx ↔ ∃x(E!x ∧ Fx) valide dans les trois", VARIANTES.every((v) => lv("∃x Fx ↔ ∃x(E!x ∧ Fx)", v) === "oui"));
verifier("∀x(Fx → Fx) valide dans les trois", VARIANTES.every((v) => lv("∀x(Fx → Fx)", v) === "oui"));
verifier("¬∃xFx → ∀x¬Fx valide (dualité des quantificateurs)", VARIANTES.every((v) => lv("¬∃x Fx → ∀x ¬Fx", v) === "oui"));
verifier("Fa → Fa : valide en positive et négative, pas en neutre (Kleene)", lv("Fa → Fa", "positive") === "oui" && lv("Fa → Fa", "negative") === "oui" && lv("Fa → Fa", "neutre") === "non");

/* Conséquences */
verifier("Fa ⊨ E!a : valide en négative et neutre, pas en positive", cons(["Fa"], "E!a", "negative") === "oui" && cons(["Fa"], "E!a", "neutre") === "oui" && cons(["Fa"], "E!a", "positive") === "non");
verifier("Fa ⊨ ∃xFx : positive non, négative oui, neutre oui", cons(["Fa"], "∃x Fx", "positive") === "non" && cons(["Fa"], "∃x Fx", "negative") === "oui" && cons(["Fa"], "∃x Fx", "neutre") === "oui");
verifier("∀x(Fx → Gx), Fa ⊨ Ga : négative oui, positive non", cons(["∀x(Fx → Gx)", "Fa"], "Ga", "negative") === "oui" && cons(["∀x(Fx → Gx)", "Fa"], "Ga", "positive") === "non");
verifier("E!a, ∀x(Fx → Gx), Fa ⊨ Ga valide dans les trois", VARIANTES.every((v) => cons(["E!a", "∀x(Fx → Gx)", "Fa"], "Ga", v) === "oui"));
verifier("a = b, Fa ⊨ Fb valide dans les trois", VARIANTES.every((v) => cons(["a = b", "Fa"], "Fb", v) === "oui"));
verifier("a = b ⊨ b = a valide dans les trois", VARIANTES.every((v) => cons(["a = b"], "b = a", v) === "oui"));
verifier("a = a ⊨ E!a : négative oui, positive et neutre non", cons(["a = a"], "E!a", "negative") === "oui" && cons(["a = a"], "E!a", "positive") === "non" && cons(["a = a"], "E!a", "neutre") === "non");
verifier("¬E!a ⊨ ¬∃x(x = a) valide dans les trois", VARIANTES.every((v) => cons(["¬E!a"], "¬∃x(x = a)", v) === "oui"));
verifier("∀xFx, E!a ⊨ ∃xFx valide dans les trois", VARIANTES.every((v) => cons(["∀x Fx", "E!a"], "∃x Fx", v) === "oui"));
verifier("∃xFx ⊭ Fa (aucune variante)", VARIANTES.every((v) => cons(["∃x Fx"], "Fa", v) === "non"));
verifier("Fa ∧ ¬E!a est satisfiable en positive seulement", chercherModeleLibre([Li("Fa ∧ ¬E!a")], "positive") !== null && chercherModeleLibre([Li("Fa ∧ ¬E!a")], "negative") === null && chercherModeleLibre([Li("Fa ∧ ¬E!a")], "neutre") === null);
verifier("Pégase : ¬E!a ∧ a = a satisfiable en positive et neutre, pas en négative", chercherModeleLibre([Li("¬E!a ∧ a = a")], "positive") !== null && chercherModeleLibre([Li("¬E!a ∧ a = a")], "neutre") !== null && chercherModeleLibre([Li("¬E!a ∧ a = a")], "negative") === null);
verifier("¬E!a ∧ ¬Fa ∧ ¬¬Fa est insatisfiable dans les trois", VARIANTES.every((v) => chercherModeleLibre([Li("¬E!a ∧ ¬Fa ∧ ¬¬Fa")], v) === null));

/* Contre-modèles toujours vérifiés */
{
  const cas: [string[], string, VarianteLibre][] = [
    [[], "∀x Fx → Fa", "positive"],
    [[], "∀x Fx → Fa", "negative"],
    [[], "∀x Fx → Fa", "neutre"],
    [[], "Fa → ∃x Fx", "positive"],
    [[], "∀x Fx → ∃x Fx", "negative"],
    [["∃x Fx"], "Fa", "positive"],
    [["Fa"], "E!a", "positive"],
    [[], "a = a", "negative"],
    [[], "Fa ∨ ¬Fa", "neutre"],
  ];
  for (const [prem, concl, v] of cas) {
    const r = consequenceLibre(prem.map(Li), Li(concl), v);
    const M = r.contreModele;
    const ok = r.verdict === "non" && M !== undefined && verifierStructureLibre(M).length === 0 && prem.every((p) => satisfaitLibre(Li(p), M, v)) && !satisfaitLibre(Li(concl), M, v);
    verifier(`contre-modèle vérifié (${v}) : ${prem.join(", ")} ⊭ ${concl}`, ok, M ? decrireStructureLibre(M) : "aucun");
  }
}
verifier("contre-modèle de ∀xFx → Fa : le domaine intérieur est vide ou a elle nulle sur a", (() => {
  const M = consequenceLibre([], Li("∀x Fx → Fa"), "positive").contreModele;
  return M !== undefined && !M.interieur.includes(M.constantes.a) && M.exterieur.includes(M.constantes.a);
})());
verifier("équivalences : ∃x(x = a) ↔ E!a (equivalentesLibre)", VARIANTES.every((v) => equivalentesLibre(Li("∃x(x = a)"), Li("E!a"), v).verdict === "oui"));
verifier("équivalences : ∀xFx et ∀x(E!x → Fx)", VARIANTES.every((v) => equivalentesLibre(Li("∀x Fx"), Li("∀x(E!x → Fx)"), v).verdict === "oui"));
verifier("formule avec variable libre refusée", lance(() => valideLibre(Li("Fx"), "positive")) !== null);
verifier("symbole de fonction refusé", lance(() => satisfaitLibre(F("F(f(a))", "libre"), { interieur: ["1"], exterieur: [], constantes: { a: "1" }, predicats: { F: new Set<string>() } }, "positive")) !== null);

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
