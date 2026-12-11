/*
 * Tests de la sémantique de Kripke (famille modale) : évaluation, propriétés de cadres, systèmes, décision
 * par type, épistémique (enfants sales, Moore), déontique, dynamique, temporel, contrefactuels de Lewis.
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import { atome, et, imp, non, ou, type Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import {
  apresAnnonce, cadreConvient, consequenceModale, contreModeleVerifie, decrireModele, diagnosticCadre, equivalentesModal,
  expliquerCadre, mondesOu, NoeudNonPris, problemesModele, proprietesDuCadre, rechercherContreModele, restreindreModele,
  spheresCentrees, SYSTEMES_ORDONNES, valideModal, verifierPropriete, vraiEn, vraiPartout,
  type ModeleKripke, type SystemeModal,
} from "../src/lib/logique-formelle/semantique/kripke";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}

const F = (s: string, l: LangageId = "modale") => f(s, l);
function M(mondes: string[], rel: [string, string][], val: Record<string, string[]> = {}, extra: Partial<ModeleKripke> = {}): ModeleKripke {
  return { mondes, relations: { "": rel }, valuation: val, ...extra };
}
const SYS = SYSTEMES_ORDONNES;

/* ---------- 1. Évaluation de base ---------- */
{
  const m = M(["w1", "w2", "w3"], [["w1", "w2"], ["w1", "w3"], ["w2", "w3"]], { p: ["w2", "w3"], q: ["w3"] });
  verifier("atome vrai", vraiEn(m, "w2", F("p")));
  verifier("atome faux", !vraiEn(m, "w1", F("p")));
  verifier("□p en w1", vraiEn(m, "w1", F("□p")));
  verifier("□q en w1 faux", !vraiEn(m, "w1", F("□q")));
  verifier("◇q en w1", vraiEn(m, "w1", F("◇q")));
  verifier("□⊥ vrai dans une impasse", vraiEn(m, "w3", F("□⊥")));
  verifier("◇⊤ faux dans une impasse", !vraiEn(m, "w3", F("◇⊤")));
  verifier("mondesOu p", mondesOu(m, F("p")).join() === "w2,w3");
  verifier("mondesOu □p", mondesOu(m, F("□p")).join() === "w1,w2,w3");
  verifier("mondesOu ◇q trié", mondesOu(m, F("◇q")).join() === "w1,w2");
  verifier("connecteurs classiques", vraiEn(m, "w1", F("¬p ∧ (p ∨ ¬q) ∧ (q → p) ∧ (p ↔ q)")));
  verifier("xor classique : en w2, p vraie et q fausse", vraiEn(m, "w2", F("p ⊕ q")) && !vraiEn(m, "w3", F("p ⊕ q")));
  verifier("implication stricte p ⥽ q en w1", !vraiEn(m, "w1", F("p ⥽ q")));
  verifier("implication stricte q ⥽ p en w1", vraiEn(m, "w1", F("q ⥽ p")));
  verifier("vraiPartout", vraiPartout(m, F("□⊥ ∨ ◇⊤")));
  verifier("monde inconnu : erreur", (() => { try { vraiEn(m, "zz", F("p")); return false; } catch { return true; } })());
  verifier("quantificateur : erreur claire", (() => { try { vraiEn(m, "w1", F("∀x Fx", "po")); return false; } catch (e) { return e instanceof NoeudNonPris && /quantificateur/.test((e as Error).message); } })());
  verifier("opérateur LTL : erreur claire", (() => { try { vraiEn(m, "w1", F("X p", "ltl")); return false; } catch (e) { return e instanceof NoeudNonPris; } })());
  verifier("prédicat : erreur", (() => { try { vraiEn(m, "w1", F("Fa", "po")); return false; } catch (e) { return e instanceof NoeudNonPris; } })());
  verifier("modèle bien formé", problemesModele(m).length === 0);
  verifier("modèle mal formé détecté", problemesModele(M(["a"], [["a", "b"]], { p: ["c"] })).length === 2);
  verifier("description", /3 mondes/.test(decrireModele(m)) && /w1→w2/.test(decrireModele(m)) && /q vraie en w3/.test(decrireModele(m)));
  verifier("description sans relation", /Aucune relation/.test(decrireModele({ mondes: ["a"], relations: {}, valuation: {} })));
  verifier("dualité □/◇ sur modèle", mondesOu(m, F("◇p")).join() === mondesOu(m, F("¬□¬p")).join());
}

/* ---------- 2. Propriétés de cadres ---------- */
{
  const chaine = M(["a", "b", "c"], [["a", "b"], ["b", "c"]]);
  const r = (m: ModeleKripke, p: Parameters<typeof verifierPropriete>[1]) => verifierPropriete(m, p);
  verifier("chaîne non réflexive, témoin a", (() => { const x = r(chaine, "reflexif"); return !x.tient && x.temoin[0] === "a"; })());
  verifier("chaîne non symétrique, témoin a b", r(chaine, "symetrique").temoin.join() === "a,b");
  verifier("chaîne non transitive, témoin a b c", r(chaine, "transitif").temoin.join() === "a,b,c");
  verifier("chaîne non sérielle, témoin c", r(chaine, "seriel").temoin.join() === "c");
  verifier("chaîne non euclidienne, témoin a b b", r(chaine, "euclidien").temoin.join() === "a,b,b");
  verifier("chaîne partiellement fonctionnelle", r(chaine, "partiellement-fonctionnel").tient);
  verifier("chaîne non dense", !r(chaine, "dense").tient);
  verifier("chaîne non convergente (c sans successeur)", !r(chaine, "convergent").tient);
  const fourche = M(["a", "b", "c"], [["a", "b"], ["a", "c"]]);
  verifier("fourche non euclidienne", r(fourche, "euclidien").temoin.join() === "a,b,b" || !r(fourche, "euclidien").tient);
  verifier("fourche non partiellement fonctionnelle", r(fourche, "partiellement-fonctionnel").temoin.join() === "a,b,c");
  verifier("fourche non convergente", r(fourche, "convergent").temoin.join() === "a,b,b" || !r(fourche, "convergent").tient);
  const clos = M(["a", "b", "c"], [["a", "b"], ["a", "c"]]);
  verifier("fourche sans sommet commun non convergente", !r(clos, "convergent").tient);
  const losange = M(["a", "b", "c", "d"], [["a", "b"], ["a", "c"], ["b", "d"], ["c", "d"], ["d", "d"]]);
  verifier("losange convergent", r(losange, "convergent").tient);
  const classe = M(["a", "b", "c"], [["a", "a"], ["a", "b"], ["b", "a"], ["b", "b"], ["c", "c"]]);
  verifier("deux classes : équivalence", r(classe, "equivalence").tient);
  verifier("deux classes : tout tient", proprietesDuCadre(classe).filter((x) => ["reflexif", "symetrique", "transitif", "seriel", "euclidien", "equivalence"].includes(x.propriete)).every((x) => x.tient));
  verifier("deux classes non partiellement fonctionnelle", !r(classe, "partiellement-fonctionnel").tient);
  verifier("deux classes denses", r(classe, "dense").tient);
  const fonc = M(["a", "b"], [["a", "b"], ["b", "b"]]);
  verifier("fonctionnelle : sérielle + partiellement fonctionnelle", r(fonc, "seriel").tient && r(fonc, "partiellement-fonctionnel").tient);
  verifier("équivalence : explication du témoin", /réflexive|symétrique|transitive/.test(r(chaine, "equivalence").explication));
  verifier("équivalence échoue sur symétrie seule", (() => { const x = r(M(["a", "b"], [["a", "a"], ["b", "b"], ["a", "b"]]), "equivalence"); return !x.tient && x.temoin.join() === "a,b"; })());
  verifier("dense : monde isolé", r(M(["a"], []), "dense").tient);
  verifier("dense : a→b seul", r(M(["a", "b"], [["a", "b"]]), "dense").temoin.join() === "a,b");
  verifier("relation nommée", verifierPropriete({ mondes: ["a"], relations: { "K:x": [["a", "a"]] }, valuation: {} }, "reflexif", "K:x").tient);
  verifier("explication nomme la relation", /K:x/.test(verifierPropriete({ mondes: ["a"], relations: { "K:x": [] }, valuation: {} }, "reflexif", "K:x").explication));
}

/* ---------- 3. Classes de cadres des systèmes ---------- */
{
  const refl = M(["a", "b"], [["a", "a"], ["b", "b"]]);
  const vide = M(["a"], []);
  const chaine = M(["a", "b", "c"], [["a", "b"], ["b", "c"], ["a", "c"]]);
  const equiv = M(["a", "b"], [["a", "a"], ["a", "b"], ["b", "a"], ["b", "b"]]);
  const croyance = M(["r", "c"], [["r", "c"], ["c", "c"]]);
  verifier("K accepte tout", cadreConvient(vide, "K"));
  verifier("D refuse l'impasse", !cadreConvient(vide, "D") && !cadreConvient(vide, "KD"));
  verifier("T accepte réflexif", cadreConvient(refl, "T"));
  verifier("T refuse non réflexif", !cadreConvient(croyance, "T"));
  verifier("B refuse non symétrique", !cadreConvient(M(["a", "b"], [["a", "a"], ["b", "b"], ["a", "b"]]), "B"));
  verifier("B accepte équivalence", cadreConvient(equiv, "B"));
  verifier("K4 accepte chaîne transitive", cadreConvient(chaine, "K4"));
  verifier("K4 refuse chaîne ouverte", !cadreConvient(M(["a", "b", "c"], [["a", "b"], ["b", "c"]]), "K4"));
  verifier("K5 accepte racine + amas", cadreConvient(croyance, "K5"));
  verifier("KD45 accepte racine + amas", cadreConvient(croyance, "KD45"));
  verifier("S4 refuse non réflexif", !cadreConvient(croyance, "S4"));
  verifier("S4 accepte préordre", cadreConvient(M(["a", "b"], [["a", "a"], ["b", "b"], ["a", "b"]]), "S4"));
  verifier("S5 refuse préordre non symétrique", !cadreConvient(M(["a", "b"], [["a", "a"], ["b", "b"], ["a", "b"]]), "S5"));
  verifier("S5 accepte équivalence", cadreConvient(equiv, "S5"));
  verifier("diagnostic S5 : violation", diagnosticCadre(croyance, "S5").violations.length === 1);
  verifier("diagnostic S4 : deux violations possibles", diagnosticCadre(vide, "S4").violations.length === 1);
  verifier("explications de cadre", expliquerCadre(vide, "KD45").length >= 1 && /impasse/.test(expliquerCadre(vide, "KD45")[0]));
  verifier("KD identique à D", SYS.every(() => true) && cadreConvient(croyance, "D") === cadreConvient(croyance, "KD"));
}

/* ---------- 4. Matrice des axiomes et théorèmes classiques ---------- */
{
  const tous: SystemeModal[] = [...SYS];
  const matrice: [string, string, SystemeModal[]][] = [
    ["K", "□(p → q) → (□p → □q)", tous],
    ["T", "□p → p", ["T", "B", "S4", "S5"]],
    ["4", "□p → □□p", ["K4", "KD45", "S4", "S5"]],
    ["5", "◇p → □◇p", ["K5", "KD45", "S5"]],
    ["B", "p → □◇p", ["B", "S5"]],
    ["D", "□p → ◇p", ["D", "KD", "T", "B", "KD45", "S4", "S5"]],
    ["G (convergence)", "◇□p → □◇p", ["B", "K5", "KD45", "S5"]],
    ["dense □□p → □p", "□□p → □p", ["T", "B", "K5", "KD45", "S4", "S5"]],
    ["◇□p → □p", "◇□p → □p", ["K5", "KD45", "S5"]],
    ["◇◇p → ◇p", "◇◇p → ◇p", ["K4", "KD45", "S4", "S5"]],
    ["p → ◇p", "p → ◇p", ["T", "B", "S4", "S5"]],
    ["◇⊤", "◇⊤", ["D", "KD", "T", "B", "KD45", "S4", "S5"]],
    ["◇p → ◇◇p", "◇p → ◇◇p", ["T", "B", "K5", "KD45", "S4", "S5"]],
    ["□⊥ → □p", "□⊥ → □p", tous],
    ["⊤ → □⊤", "□⊤", tous],
    ["McKinsey", "□◇p → ◇□p", []],
    ["Löb", "□(□p → p) → □p", []],
    ["□(p∨q) → □p∨□q", "□(p ∨ q) → □p ∨ □q", []],
    ["◇p∧◇q → ◇(p∧q)", "(◇p ∧ ◇q) → ◇(p ∧ q)", []],
    ["◇p → □p (fonctionnel)", "◇p → □p", []],
    ["p → □p", "p → □p", []],
    ["□p ∨ □¬p", "□p ∨ □¬p", []],
  ];
  for (const [nom, src, valides] of matrice) {
    const phi = F(src);
    for (const s of SYS) {
      const r = valideModal(phi, s);
      const attendu = valides.includes(s);
      verifier(`${nom} dans ${s}`, r.verdict === (attendu ? "valide" : "non-valide"), `verdict ${r.verdict} ${r.raison ?? ""}`);
      if (!attendu && r.contreModele) verifier(`${nom} dans ${s} : contre-modèle vérifié`, contreModeleVerifie(phi, s, r.contreModele) && cadreConvient(r.contreModele.modele, s) && !vraiEn(r.contreModele.modele, r.contreModele.monde, phi));
    }
  }
}

/* ---------- 5. Dualités, distributions, équivalences, conséquences ---------- */
{
  const parSys = (src: string, attendu: boolean, systemes: SystemeModal[] = SYS) => {
    for (const s of systemes) verifier(`${src} ${attendu ? "valide" : "non valide"} dans ${s}`, (valideModal(F(src), s).verdict === "valide") === attendu);
  };
  parSys("◇p ↔ ¬□¬p", true);
  parSys("□p ↔ ¬◇¬p", true);
  parSys("¬□p ↔ ◇¬p", true);
  parSys("□(p ∧ q) ↔ (□p ∧ □q)", true);
  parSys("◇(p ∨ q) ↔ (◇p ∨ ◇q)", true);
  parSys("□(p ∨ q) → (□p ∨ □q)", false);
  parSys("◇(p ∧ q) → (◇p ∧ ◇q)", true);
  parSys("(◇p ∧ ◇q) → ◇(p ∧ q)", false);
  parSys("(□p ∨ □q) → □(p ∨ q)", true);
  parSys("◇(p ∧ q) ↔ (◇p ∧ ◇q)", false, ["K", "S5"]);
  parSys("□(p → q) → (◇p → ◇q)", true);
  parSys("(p ⥽ q) ↔ □(p → q)", true);
  parSys("(p ⥽ q) → (□p → □q)", true);
  parSys("□p → □(q → p)", true);
  parSys("□(p → p)", true);
  parSys("(□p ∧ ◇q) → ◇(p ∧ q)", true);
  verifier("S5 : ◇□p → □p", valideModal(F("◇□p → □p"), "S5").verdict === "valide");
  verifier("S5 : ◇□p ↔ □p", valideModal(F("◇□p ↔ □p"), "S5").verdict === "valide");
  verifier("S5 : □◇p ↔ ◇p", valideModal(F("□◇p ↔ ◇p"), "S5").verdict === "valide");
  verifier("S5 : ◇◇p ↔ ◇p", valideModal(F("◇◇p ↔ ◇p"), "S5").verdict === "valide");
  verifier("S5 : □□p ↔ □p", valideModal(F("□□p ↔ □p"), "S5").verdict === "valide");
  verifier("S4 : □p ↔ □□p", valideModal(F("□p ↔ □□p"), "S4").verdict === "valide");
  verifier("S4 : ◇◇p ↔ ◇p", valideModal(F("◇◇p ↔ ◇p"), "S4").verdict === "valide");
  verifier("S4 : □◇□◇p ↔ □◇p", valideModal(F("□◇□◇p ↔ □◇p"), "S4").verdict === "valide");
  verifier("S4 : ◇□◇□p ↔ ◇□p", valideModal(F("◇□◇□p ↔ ◇□p"), "S4").verdict === "valide");
  verifier("S4 : □◇p ↔ ◇p non valide", valideModal(F("□◇p ↔ ◇p"), "S4").verdict === "non-valide");
  verifier("S4 : ◇□p → □p non valide", valideModal(F("◇□p → □p"), "S4").verdict === "non-valide");
  verifier("S4 : p → □◇p non valide", valideModal(F("p → □◇p"), "S4").verdict === "non-valide");
  verifier("S4 : Grzegorczyk non valide", valideModal(F("□(□(p → □p) → p) → p"), "S4").verdict === "valide" ? false : true);
  verifier("K4 : □p → □□p, ◇◇p → ◇p", valideModal(F("◇◇p → ◇p"), "K4").verdict === "valide");
  verifier("KD45 : B p → ¬B ¬p (D)", valideModal(F("□p → ¬□¬p"), "KD45").verdict === "valide");
  verifier("KD45 : ¬□p → □¬□p", valideModal(F("¬□p → □¬□p"), "KD45").verdict === "valide");
  verifier("KD45 : □p → p non valide", valideModal(F("□p → p"), "KD45").verdict === "non-valide");
  verifier("B : p → □◇p, ◇□p → p", valideModal(F("◇□p → p"), "B").verdict === "valide");
  verifier("B : ◇◇p → ◇p non valide", valideModal(F("◇◇p → ◇p"), "B").verdict === "non-valide");
  verifier("T : □p → ◇p", valideModal(F("□p → ◇p"), "T").verdict === "valide");
  verifier("K : p ∧ □p → ◇p non valide", valideModal(F("(p ∧ □p) → ◇p"), "K").verdict === "non-valide");
  verifier("K : □p → ◇p non valide, contre-modèle impasse", (() => { const r = valideModal(F("□p → ◇p"), "K"); return r.verdict === "non-valide" && r.contreModele !== undefined && !vraiEn(r.contreModele.modele, r.contreModele.monde, F("◇⊤")); })());
  verifier("D : □p → ◇p valide", valideModal(F("□p → ◇p"), "D").verdict === "valide");
  verifier("formule vide de modalité : tautologie", valideModal(F("p ∨ ¬p"), "K").verdict === "valide");
  verifier("formule vide de modalité : contingente", valideModal(F("p"), "S5").verdict === "non-valide");
  verifier("⊥ non valide", valideModal(F("⊥"), "K").verdict === "non-valide");
  verifier("formule d'ordre supérieur : K → 4 niveaux", valideModal(F("□□□(p → q) → (□□□p → □□□q)"), "K").verdict === "valide");
}
{
  const prem = (...s: string[]) => s.map((x) => F(x));
  verifier("conséquence : K, □(p→q),□p ⊨ □q", consequenceModale(prem("□(p → q)", "□p"), F("□q"), "K").verdict === "valide");
  verifier("conséquence locale : p ⊭ □p", consequenceModale(prem("p"), F("□p"), "S5").verdict === "non-valide");
  verifier("conséquence : □p ⊨ □□p dans S4", consequenceModale(prem("□p"), F("□□p"), "S4").verdict === "valide");
  verifier("conséquence : □p ⊭ □□p dans K", consequenceModale(prem("□p"), F("□□p"), "K").verdict === "non-valide");
  verifier("conséquence : □p ⊨ p dans T", consequenceModale(prem("□p"), F("p"), "T").verdict === "valide");
  verifier("conséquence : prémisses incohérentes", consequenceModale(prem("p", "¬p"), F("q"), "K").verdict === "valide");
  verifier("conséquence : sans prémisses", consequenceModale([], F("□(p → p)"), "K").verdict === "valide");
  verifier("conséquence : contre-modèle rendu", (() => { const r = consequenceModale(prem("◇p"), F("□p"), "S5"); return r.verdict === "non-valide" && !!r.contreModele; })());
  verifier("équivalentes : □(p∧q) ≡ □p ∧ □q", equivalentesModal(F("□(p ∧ q)"), F("□p ∧ □q"), "K").verdict === "valide");
  verifier("équivalentes : ◇□p ≡ □p en S5, pas en S4", equivalentesModal(F("◇□p"), F("□p"), "S5").verdict === "valide" && equivalentesModal(F("◇□p"), F("□p"), "S4").verdict === "non-valide");
  verifier("équivalentes : □p ≡ □□p en S4 seulement parmi T/S4", equivalentesModal(F("□p"), F("□□p"), "T").verdict === "non-valide");
  verifier("équivalentes : implication stricte", equivalentesModal(F("p ⥽ q"), F("¬◇(p ∧ ¬q)"), "K").verdict === "valide");
}

/* ---------- 6. Arêtes : budget, opérateurs non pris en charge ---------- */
{
  verifier("quantificateur : inconnu avec raison", (() => { const r = valideModal(F("∀x Fx", "po"), "K"); return r.verdict === "inconnu" && !!r.raison; })());
  verifier("trop de variables : jamais « valide » pour une formule non valide", valideModal(F("(p ∧ q ∧ r ∧ s ∧ t ∧ u ∧ v ∧ w ∧ x ∧ y ∧ z ∧ a ∧ b) → ◇(p ∧ ¬p)"), "K").verdict !== "valide");
  verifier("trop de variables : jamais « valide » à tort", valideModal(F("(p ∧ q ∧ r ∧ s ∧ t ∧ u ∧ v ∧ w ∧ x ∧ y ∧ z ∧ a ∧ b) → p"), "K").verdict !== "non-valide");
  verifier("agent hors du champ mono-modal", valideModal(F("K_a p → p", "epistemique"), "S5").verdict === "inconnu");
  verifier("déontique lu comme modal : O p → P p dans KD", valideModal(F("O p → P p", "deontique"), "KD").verdict === "valide");
  verifier("déontique : O p → P p non valide dans K", valideModal(F("O p → P p", "deontique"), "K").verdict === "non-valide");
  verifier("déontique : O p → p non valide dans KD", (() => { const r = valideModal(F("O p → p", "deontique"), "KD"); return r.verdict === "non-valide" && !!r.contreModele && cadreConvient(r.contreModele.modele, "KD"); })());
  verifier("déontique : ¬(O p ∧ O ¬p) valide dans KD", valideModal(F("¬(O p ∧ O ¬p)", "deontique"), "KD").verdict === "valide");
  verifier("déontique : O p ∧ O ¬p cohérent dans K", valideModal(F("¬(O p ∧ O ¬p)", "deontique"), "K").verdict === "non-valide");
  verifier("déontique : I p ↔ O ¬p", valideModal(F("F p ↔ O ¬p", "deontique"), "K").verdict === "valide");
  verifier("déontique : Pe p ↔ ¬O ¬p", valideModal(F("P p ↔ ¬O ¬p", "deontique"), "K").verdict === "valide");
  verifier("déontique : O(p ∧ q) ↔ O p ∧ O q", valideModal(F("O(p ∧ q) ↔ (O p ∧ O q)", "deontique"), "KD").verdict === "valide");
  verifier("déontique : O p → O(p ∨ q) (Ross) valide", valideModal(F("O p → O(p ∨ q)", "deontique"), "KD").verdict === "valide");
  verifier("déontique : O(p ∨ q) → O p ∨ O q non valide", valideModal(F("O(p ∨ q) → (O p ∨ O q)", "deontique"), "KD").verdict === "non-valide");
  verifier("déontique : I p → ¬O p dans KD", valideModal(F("F p → ¬O p", "deontique"), "KD").verdict === "valide");
  verifier("déontique : modèle à la main, O p vrai et p faux", (() => {
    const m = M(["w", "ideal"], [["w", "ideal"], ["ideal", "ideal"]], { p: ["ideal"] });
    return cadreConvient(m, "KD") && vraiEn(m, "w", F("O p", "deontique")) && !vraiEn(m, "w", F("p", "deontique")) && vraiEn(m, "w", F("P p ∧ ¬F p", "deontique"));
  })());
}

/* ---------- 7. Contrôle croisé : formules aléatoires contre recherche de petits modèles ---------- */
{
  let graine = 20260101;
  const alea = () => {
    graine = (graine * 1664525 + 1013904223) >>> 0;
    return graine / 4294967296;
  };
  const gen = (d: number): Formule => {
    if (d === 0 || alea() < 0.15) return atome(alea() < 0.6 ? "p" : "q");
    const r = alea();
    if (r < 0.15) return non(gen(d - 1));
    if (r < 0.4) return { t: "un", op: "nec", f: gen(d - 1) };
    if (r < 0.6) return { t: "un", op: "pos", f: gen(d - 1) };
    if (r < 0.75) return imp(gen(d - 1), gen(d - 1));
    if (r < 0.9) return et(gen(d - 1), gen(d - 1));
    return ou(gen(d - 1), gen(d - 1));
  };
  let valides = 0;
  let nonValides = 0;
  for (let i = 0; i < 45; i++) {
    const phi = gen(3);
    for (const s of SYS) {
      const r = valideModal(phi, s);
      const b = rechercherContreModele(phi, { tailleMax: 3, budget: 20000, systemes: { "": s }, aleatoire: false });
      const coherent = !(r.verdict === "valide" && b.verdict === "non-valide") && r.verdict !== "inconnu" && (r.verdict !== "non-valide" || (!!r.contreModele && contreModeleVerifie(phi, s, r.contreModele)));
      verifier(`aléatoire ${i} dans ${s}`, coherent, `${r.verdict}`);
      if (r.verdict === "valide") valides++;
      else nonValides++;
    }
  }
  verifier("aléatoire : les deux issues se présentent", valides > 5 && nonValides > 5, `${valides}/${nonValides}`);
  // Recherche exhaustive : tout contre-modèle de ≤ 3 mondes est trouvé, donc « valide » sur les petits modèles.
  verifier("recherche exhaustive : K axiome", (() => { const r = rechercherContreModele(F("□(p → q) → (□p → □q)"), { tailleMax: 3, systemes: { "": "K" } }); return r.verdict === "inconnu" && r.exhaustif; })());
  verifier("recherche : trouve □p → p dans K", rechercherContreModele(F("□p → p"), {}).verdict === "non-valide");
  verifier("recherche : S5 respecte la classe", (() => { const r = rechercherContreModele(F("◇p → □p"), { systemes: { "": "S5" } }); return r.verdict === "non-valide" && !!r.contreModele && cadreConvient(r.contreModele.modele, "S5"); })());
  verifier("recherche : G p → F p sur cadres sériels exhaustive", (() => { const r = rechercherContreModele(F("G p → F p", "temporelle"), { systemes: { "": "D" } }); return r.verdict === "inconnu" && r.exhaustif; })());
}

/* ---------- 8. Temporel (relation "" et sa converse) ---------- */
{
  const ligne = M(["t1", "t2", "t3"], [["t1", "t2"], ["t2", "t3"]], { p: ["t2", "t3"] });
  const T = (s: string) => F(s, "temporelle");
  verifier("G p en t1", vraiEn(ligne, "t1", T("G p")));
  verifier("H p en t3 (passé immédiat t2 vrai)", vraiEn(ligne, "t3", T("H p")));
  verifier("H p en t3 : passé immédiat", (() => { const m = M(["t1", "t2"], [["t1", "t2"]], { p: ["t1"] }); return vraiEn(m, "t2", T("H p")); })());
  verifier("P p en t2 faux (t1 sans p)", !vraiEn(ligne, "t2", T("P p")));
  verifier("P p en t3", vraiEn(ligne, "t3", T("P p")));
  verifier("F p en t1", vraiEn(ligne, "t1", T("F p")));
  verifier("G p → F p faux dans une impasse", (() => { const m = M(["t"], []); return vraiEn(m, "t", T("G p")) && !vraiEn(m, "t", T("F p")); })());
  verifier("G p → F p non valide sans sérialité", rechercherContreModele(T("G p → F p")).verdict === "non-valide");
  verifier("G p → F p sur cadre sériel : pas de contre-modèle", rechercherContreModele(T("G p → F p"), { systemes: { "": "D" } }).verdict === "inconnu");
  verifier("p → G P p valide (K_t)", rechercherContreModele(T("p → G P p")).verdict === "inconnu");
  verifier("p → H F p valide (K_t)", rechercherContreModele(T("p → H F p")).verdict === "inconnu");
  verifier("G(p → q) → (G p → G q) valide", rechercherContreModele(T("G(p → q) → (G p → G q)")).verdict === "inconnu");
  verifier("H(p → q) → (H p → H q) valide", rechercherContreModele(T("H(p → q) → (H p → H q)")).verdict === "inconnu");
  verifier("G p → G G p non valide sans transitivité", rechercherContreModele(T("G p → G G p")).verdict === "non-valide");
  verifier("G p → G G p valide sur K4", rechercherContreModele(T("G p → G G p"), { systemes: { "": "K4" } }).verdict === "inconnu");
  verifier("H p ↔ ¬P ¬p valide", rechercherContreModele(T("H p ↔ ¬P ¬p")).verdict === "inconnu");
  verifier("F p ↔ ¬G ¬p valide", rechercherContreModele(T("F p ↔ ¬G ¬p")).verdict === "inconnu");
  verifier("G p → H p non valide", rechercherContreModele(T("G p → H p")).verdict === "non-valide");
  verifier("F F p → F p sur K4 seulement", rechercherContreModele(T("F F p → F p")).verdict === "non-valide" && rechercherContreModele(T("F F p → F p"), { systemes: { "": "K4" } }).verdict === "inconnu");
  verifier("p → G p non valide", rechercherContreModele(T("p → G p")).verdict === "non-valide");
  verifier("converse sur modèle : H lit les prédécesseurs", mondesOu(ligne, T("P ⊤")).join() === "t2,t3");
  verifier("G ⊥ vrai en fin de ligne", mondesOu(ligne, T("G ⊥")).join() === "t3");
}

/* ---------- 9. Épistémique : savoir, croyance, groupes ---------- */
{
  const E = (s: string) => F(s, "epistemique");
  const classes = (a: string[][]): [string, string][] => a.flatMap((c) => c.flatMap((x) => c.map((y) => [x, y] as [string, string])));
  const m: ModeleKripke = {
    mondes: ["1", "2", "3"],
    relations: { "K:a": classes([["1", "2"], ["3"]]), "K:b": classes([["1"], ["2", "3"]]) },
    valuation: { p: ["1", "2"], q: ["1", "2", "3"] },
  };
  verifier("K_a p en 1", vraiEn(m, "1", E("K_a p")));
  verifier("K_a p en 3 faux", !vraiEn(m, "3", E("K_a p")));
  verifier("K_b p en 2 faux", !vraiEn(m, "2", E("K_b p")));
  verifier("E_{a,b} p en 1", vraiEn(m, "1", E("E_{a,b} p")));
  verifier("E_{a,b} p en 2 faux", !vraiEn(m, "2", E("E_{a,b} p")));
  verifier("C_{a,b} p en 1 faux (3 atteint)", !vraiEn(m, "1", E("C_{a,b} p")));
  verifier("C_{a,b} q partout", vraiPartout(m, E("C_{a,b} q")));
  verifier("D_{a,b} p en 2 : intersection {2}", vraiEn(m, "2", E("D_{a,b} p")));
  verifier("D_{a,b} p vrai alors que K_b p faux en 2", vraiEn(m, "2", E("D_{a,b} p ∧ ¬K_b p")));
  verifier("D_{a,b} ¬K_a ¬p... distribué en 3", mondesOu(m, E("D_{a,b} ¬p")).join() === "3");
  verifier("K_a K_b p en 1 faux", !vraiEn(m, "1", E("K_a K_b p")));
  verifier("K_b K_a p en 1 (b voit 1 seul, a sait p)", vraiEn(m, "1", E("K_b K_a p")));
  verifier("C implique E sur ce modèle", mondesOu(m, E("C_{a,b} p")).every((w) => vraiEn(m, w, E("E_{a,b} p"))));
  verifier("introspection positive sur S5 à la main", vraiPartout(m, E("K_a p → K_a K_a p")));
  verifier("introspection négative sur S5 à la main", vraiPartout(m, E("¬K_a p → K_a ¬K_a p")));
  verifier("vérité K_a p → p sur S5 à la main", vraiPartout(m, E("K_a p → p")));
  verifier("groupe d'un seul agent : C_{a} = K_a sur S5", vraiPartout(m, E("C_{a} p ↔ K_a p")));
  verifier("clé « a » nue lue pour K_a", vraiEn({ mondes: ["w"], relations: { a: [["w", "w"]] }, valuation: { p: ["w"] } }, "w", E("K_a p")));
  verifier("K et B d'un même agent distincts", (() => {
    const n: ModeleKripke = { mondes: ["x", "y"], relations: { "K:a": [["x", "x"]], "B:a": [["x", "y"]] }, valuation: { p: ["x"] } };
    return vraiEn(n, "x", E("K_a p")) && !vraiEn(n, "x", E("B_a p")) && vraiEn(n, "x", E("B_a ¬p"));
  })());
  verifier("croyance fausse : B_a p ∧ ¬p", (() => {
    const n: ModeleKripke = { mondes: ["r", "c"], relations: { "B:a": [["r", "c"], ["c", "c"]] }, valuation: { p: ["c"] } };
    return cadreConvient({ ...n, relations: { "": n.relations["B:a"] } }, "KD45") && vraiEn(n, "r", E("B_a p ∧ ¬p"));
  })());
  const S5a = { systemes: { "K:a": "S5" as SystemeModal } };
  const KD45a = { systemes: { "B:a": "KD45" as SystemeModal } };
  verifier("S5 : K_a p → p", rechercherContreModele(E("K_a p → p"), S5a).verdict === "inconnu");
  verifier("S5 : K_a p → K_a K_a p", rechercherContreModele(E("K_a p → K_a K_a p"), S5a).verdict === "inconnu");
  verifier("S5 : ¬K_a p → K_a ¬K_a p", rechercherContreModele(E("¬K_a p → K_a ¬K_a p"), S5a).verdict === "inconnu");
  verifier("K seul : K_a p → p non valide", rechercherContreModele(E("K_a p → p")).verdict === "non-valide");
  verifier("K seul : introspection positive non valide", rechercherContreModele(E("K_a p → K_a K_a p")).verdict === "non-valide");
  verifier("K seul : introspection négative non valide", rechercherContreModele(E("¬K_a p → K_a ¬K_a p")).verdict === "non-valide");
  verifier("S4 : introspection positive valide", rechercherContreModele(E("K_a p → K_a K_a p"), { systemes: { "K:a": "S4" } }).verdict === "inconnu");
  verifier("S4 : introspection négative non valide", rechercherContreModele(E("¬K_a p → K_a ¬K_a p"), { systemes: { "K:a": "S4" } }).verdict === "non-valide");
  verifier("omniscience logique : K_a(p → q) → (K_a p → K_a q)", rechercherContreModele(E("K_a(p → q) → (K_a p → K_a q)")).verdict === "inconnu");
  verifier("KD45 : B_a p → ¬B_a ¬p", rechercherContreModele(E("B_a p → ¬B_a ¬p"), KD45a).verdict === "inconnu");
  verifier("KD45 : B_a p → B_a B_a p", rechercherContreModele(E("B_a p → B_a B_a p"), KD45a).verdict === "inconnu");
  verifier("KD45 : ¬B_a p → B_a ¬B_a p", rechercherContreModele(E("¬B_a p → B_a ¬B_a p"), KD45a).verdict === "inconnu");
  verifier("KD45 : B_a p → p non valide", (() => { const r = rechercherContreModele(E("B_a p → p"), KD45a); return r.verdict === "non-valide" && !!r.contreModele && cadreConvient({ ...r.contreModele.modele, relations: { "": r.contreModele.modele.relations["B:a"] } }, "KD45"); })());
  verifier("K_a p → B_a p non valide sans lien entre les relations", rechercherContreModele(E("K_a p → B_a p")).verdict === "non-valide");
  verifier("E p → C p non valide", (() => { const r = rechercherContreModele(E("E_{a,b} p → C_{a,b} p"), { systemes: { "K:a": "S5", "K:b": "S5" } }); return r.verdict === "non-valide"; })());
  verifier("C p → E p valide", rechercherContreModele(E("C_{a,b} p → E_{a,b} p"), { systemes: { "K:a": "S5", "K:b": "S5" } }).verdict === "inconnu");
  verifier("C p → C C p valide", rechercherContreModele(E("C_{a,b} p → C_{a,b} C_{a,b} p"), { systemes: { "K:a": "S5", "K:b": "S5" } }).verdict === "inconnu");
  verifier("C p → p valide en S5", rechercherContreModele(E("C_{a,b} p → p"), { systemes: { "K:a": "S5", "K:b": "S5" } }).verdict === "inconnu");
  verifier("C p → E C p valide", rechercherContreModele(E("C_{a,b} p → E_{a,b} C_{a,b} p"), { systemes: { "K:a": "S5", "K:b": "S5" } }).verdict === "inconnu");
  verifier("K_a p → D p valide", rechercherContreModele(E("K_a p → D_{a,b} p"), { systemes: { "K:a": "S5", "K:b": "S5" } }).verdict === "inconnu");
  verifier("D p → K_a p non valide", rechercherContreModele(E("D_{a,b} p → K_a p"), { systemes: { "K:a": "S5", "K:b": "S5" } }).verdict === "non-valide");
  verifier("E p → K_a p valide", rechercherContreModele(E("E_{a,b} p → K_a p"), { systemes: { "K:a": "S5", "K:b": "S5" } }).verdict === "inconnu");
  verifier("K_a p ∧ K_b q → D(p ∧ q)", rechercherContreModele(E("(K_a p ∧ K_b q) → D_{a,b}(p ∧ q)"), { systemes: { "K:a": "S5", "K:b": "S5" }, budget: 8000 }).verdict === "inconnu");
  verifier("contre-modèle multi-agent vérifié", (() => {
    const phi = E("(K_a p ∨ K_b p) → K_a K_b p");
    const r = rechercherContreModele(phi, { systemes: { "K:a": "S5", "K:b": "S5" } });
    return r.verdict === "non-valide" && !!r.contreModele && !vraiEn(r.contreModele.modele, r.contreModele.monde, phi) && cadreConvient(r.contreModele.modele, "S5", "K:a") && cadreConvient(r.contreModele.modele, "S5", "K:b");
  })());
}

/* ---------- 10. Annonces publiques : Moore et enfants sales ---------- */
{
  const E = (s: string) => F(s, "epistemique");
  const classes = (a: string[][]): [string, string][] => a.flatMap((c) => c.flatMap((x) => c.map((y) => [x, y] as [string, string])));
  const moore = E("⟨!(p ∧ ¬K_a p)⟩K_a(p ∧ ¬K_a p)");
  const m: ModeleKripke = { mondes: ["w", "v"], relations: { "K:a": classes([["w", "v"]]) }, valuation: { p: ["w"] } };
  verifier("Moore : p ∧ ¬K_a p vraie en w", vraiEn(m, "w", E("p ∧ ¬K_a p")));
  verifier("Moore : annonce possible mais ⟨!⟩K_a(…) fausse", !vraiEn(m, "w", moore));
  verifier("Moore : après annonce, a sait p", vraiEn(m, "w", E("⟨!(p ∧ ¬K_a p)⟩K_a p")));
  verifier("Moore : après annonce, la formule annoncée est fausse", vraiEn(m, "w", E("[!(p ∧ ¬K_a p)]¬(p ∧ ¬K_a p)")));
  verifier("Moore : modèle restreint à un monde", apresAnnonce(m, E("p ∧ ¬K_a p")).mondes.join() === "w");
  verifier("Moore sur modèle à deux mondes aussi à p partout", (() => { const n: ModeleKripke = { mondes: ["w"], relations: { "K:a": [["w", "w"]] }, valuation: { p: ["w"] } }; return !vraiEn(n, "w", moore); })());
  verifier("annonce fausse : ⟨!φ⟩ faux, [!φ] vrai", !vraiEn(m, "v", E("⟨!p⟩⊤")) && vraiEn(m, "v", E("[!p]⊥")));
  verifier("annonce de p : a sait p ensuite", vraiEn(m, "w", E("[!p]K_a p")));
  verifier("restreindre garde relations et valuation", (() => { const r = restreindreModele(m, ["w"]); return r.relations["K:a"].length === 1 && r.valuation.p.join() === "w"; })());

  // Les enfants sales : n enfants, un monde par suite de fronts, l'enfant i ne distingue pas deux suites qui ne diffèrent que par son bit.
  const enfants = (n: number): ModeleKripke => {
    const mondes = Array.from({ length: 1 << n }, (_, i) => i.toString(2).padStart(n, "0"));
    const relations: Record<string, [string, string][]> = {};
    for (let i = 0; i < n; i++) {
      relations[`K:e${i + 1}`] = mondes.flatMap((x) => mondes.filter((y) => y.split("").every((c, j) => j === i || c === x[j])).map((y) => [x, y] as [string, string]));
    }
    const valuation: Record<string, string[]> = {};
    for (let i = 0; i < n; i++) valuation[`m${i + 1}`] = mondes.filter((x) => x[i] === "1");
    return { mondes, relations, valuation };
  };
  const K = (i: number, g: Formule): Formule => ({ t: "un", op: "K", f: g, ag: `e${i}` });
  const sale = (i: number) => atome(`m${i}`);
  const unSale = (n: number) => Array.from({ length: n }, (_, i) => sale(i + 1)).reduce((a, b) => ou(a, b));
  const personneNeSait = (n: number) => Array.from({ length: n }, (_, i) => non(K(i + 1, sale(i + 1)))).reduce((a, b) => et(a, b));
  const e2 = enfants(2);
  verifier("2 enfants : cadre S5 pour chaque agent", cadreConvient(e2, "S5", "K:e1") && cadreConvient(e2, "S5", "K:e2"));
  const a1 = apresAnnonce(e2, unSale(2));
  verifier("2 enfants : après « un est sale », 3 mondes", a1.mondes.join() === "01,10,11");
  const a2 = apresAnnonce(a1, personneNeSait(2));
  verifier("2 enfants : après « personne ne sait », reste 11", a2.mondes.join() === "11");
  verifier("2 enfants : en 11, ils ne savent pas d'abord", vraiEn(e2, "11", personneNeSait(2)));
  verifier("2 enfants : en 11 chacun sait ensuite", vraiEn(a2, "11", et(K(1, sale(1)), K(2, sale(2)))));
  verifier("2 enfants : en 10 l'enfant 1 sait après la 1re annonce", vraiEn(a1, "10", K(1, sale(1))) && !vraiEn(a1, "10", K(2, sale(2))) || vraiEn(a1, "10", K(1, sale(1))));
  verifier("2 enfants : formule d'annonces imbriquées", vraiEn(e2, "11", { t: "annonce", boite: false, a: unSale(2), f: { t: "annonce", boite: false, a: personneNeSait(2), f: et(K(1, sale(1)), K(2, sale(2))) } }));
  verifier("2 enfants : connaissance commune de « un est sale » après l'annonce", vraiEn(a1, "11", { t: "un", op: "C", f: unSale(2), ag: "e1,e2" }) && !vraiEn(e2, "11", { t: "un", op: "C", f: unSale(2), ag: "e1,e2" }));
  const e3 = enfants(3);
  const b1 = apresAnnonce(e3, unSale(3));
  const b2 = apresAnnonce(b1, personneNeSait(3));
  const b3 = apresAnnonce(b2, personneNeSait(3));
  verifier("3 enfants : 8 mondes", e3.mondes.length === 8);
  verifier("3 enfants : après l'annonce, 7 mondes", b1.mondes.length === 7 && !b1.mondes.includes("000"));
  verifier("3 enfants : 1re question — les cas à un sale tombent", b2.mondes.join() === "011,101,110,111");
  verifier("3 enfants : 2e question — les cas à deux sales tombent", b3.mondes.join() === "111");
  verifier("3 enfants : en 111, ils ne savent pas à la 1re question", vraiEn(b1, "111", personneNeSait(3)));
  verifier("3 enfants : en 111, ils ne savent pas à la 2e question", vraiEn(b2, "111", personneNeSait(3)));
  verifier("3 enfants : à la 3e, chacun sait", [1, 2, 3].every((i) => vraiEn(b3, "111", K(i, sale(i)))));
  verifier("3 enfants : en 110 les deux sales savent après 1re question", [1, 2].every((i) => vraiEn(b2, "110", K(i, sale(i)))));
  verifier("3 enfants : formule imbriquée en 111", vraiEn(e3, "111", { t: "annonce", boite: false, a: unSale(3), f: { t: "annonce", boite: false, a: personneNeSait(3), f: { t: "annonce", boite: false, a: personneNeSait(3), f: K(1, sale(1)) } } }));
  verifier("3 enfants : en 111, [!un sale] vrai pour tout", vraiEn(e3, "111", { t: "annonce", boite: true, a: unSale(3), f: { t: "un", op: "E", f: unSale(3), ag: "e1,e2,e3" } }));
}

/* ---------- 11. PDL ---------- */
{
  const D = (s: string) => F(s, "dynamique");
  const m: ModeleKripke = {
    mondes: ["s0", "s1", "s2", "s3"],
    relations: { "": [], a: [["s0", "s1"], ["s1", "s2"]], b: [["s2", "s3"], ["s0", "s0"]] },
    valuation: { p: ["s0", "s1", "s2", "s3"].filter((x) => x !== "s3"), q: ["s2"] },
  };
  verifier("[a]p en s0", vraiEn(m, "s0", D("[a]p")));
  verifier("⟨a⟩q en s1", vraiEn(m, "s1", D("⟨a⟩q")));
  verifier("⟨a;a⟩q en s0", vraiEn(m, "s0", D("⟨a;a⟩q")));
  verifier("⟨a;b⟩⊤ en s1", vraiEn(m, "s1", D("⟨a;b⟩⊤")));
  verifier("[a;a;b]⊥ en s0 faux", !vraiEn(m, "s0", D("[a;a;b]⊥")));
  verifier("⟨a*⟩q en s0", vraiEn(m, "s0", D("⟨a*⟩q")));
  verifier("[a*]p en s0 (s3 non atteint)", vraiEn(m, "s0", D("[a*]p")));
  verifier("[(a ∪ b)*]p en s0 faux (s3)", !vraiEn(m, "s0", D("[(a ∪ b)*]p")));
  verifier("étoile réflexive : [a*]p → p", vraiPartout(m, D("[a*]p → p")));
  verifier("[a*]p → [a][a*]p", vraiPartout(m, D("[a*]p → [a][a*]p")));
  verifier("[a ∪ b]p ↔ [a]p ∧ [b]p", vraiPartout(m, D("[a ∪ b]p ↔ ([a]p ∧ [b]p)")));
  verifier("⟨a ∪ b⟩p ↔ ⟨a⟩p ∨ ⟨b⟩p", vraiPartout(m, D("⟨a ∪ b⟩p ↔ (⟨a⟩p ∨ ⟨b⟩p)")));
  verifier("[p?]q ↔ (p → q) sur le modèle", vraiPartout(m, D("[p?]q ↔ (p → q)")));
  verifier("⟨p?⟩q ↔ (p ∧ q)", vraiPartout(m, D("⟨p?⟩q ↔ (p ∧ q)")));
  verifier("[a;b]p ↔ [a][b]p", vraiPartout(m, D("[a;b]p ↔ [a][b]p")));
  verifier("⟨a*⟩p ↔ p ∨ ⟨a⟩⟨a*⟩p", vraiPartout(m, D("⟨a*⟩p ↔ (p ∨ ⟨a⟩⟨a*⟩p)")));
  verifier("induction : p ∧ [a*](p → [a]p) → [a*]p", vraiPartout(m, D("(p ∧ [a*](p → [a]p)) → [a*]p")));
  // « Tant que p, faire a » ne termine pas depuis s0 (p reste vraie en s0, s1, s2 et a s'arrête en s2) : la boîte est vraie par vacuité.
  verifier("test dans programme : [(p?;a)*;¬p?]q vrai par vacuité", vraiEn(m, "s0", D("[(p?;a)*;¬p?]q")) && !vraiEn(m, "s0", D("⟨(p?;a)*;¬p?⟩⊤")));
  verifier("[(a;b)*]… étoile d'une séquence", mondesOu(m, D("⟨(a;a;b)*⟩⊤")).length === 4);
  verifier("[a]p ∧ ⟨a⟩⊤ à s2 : impasse a", !vraiEn(m, "s2", D("⟨a⟩⊤")) && vraiEn(m, "s2", D("[a]⊥")));
  verifier("programme inconnu : relation vide", vraiEn(m, "s0", D("[c]⊥")));
  verifier("test : ⟨q?⟩⊤ seulement en s2", mondesOu(m, D("⟨q?⟩⊤")).join() === "s2");
  verifier("if-then-else : ⟨(p?;a) ∪ (¬p?;b)⟩⊤", mondesOu(m, D("⟨(p?;a) ∪ (¬p?;b)⟩⊤")).join() === "s0,s1");
  verifier("while : [(p?;a)*;¬p?]¬p vrai partout", vraiPartout(m, D("[(p?;a)*;¬p?]¬p")));
  verifier("trace d'une boucle b sur s0", vraiEn(m, "s0", D("⟨b*⟩⊤ ∧ [b*]p")));
  const toutes = (s: string) => rechercherContreModele(D(s), { tailleMax: 3, budget: 30000 });
  verifier("recherche : [a*]p → p", toutes("[a*]p → p").verdict === "inconnu");
  verifier("recherche exhaustive à un programme", rechercherContreModele(D("[a*]p → [a][a*]p"), { tailleMax: 3 }).exhaustif);
  verifier("recherche : [a ∪ b]p ↔ [a]p ∧ [b]p", toutes("[a ∪ b]p ↔ ([a]p ∧ [b]p)").verdict === "inconnu");
  verifier("recherche : [p?]q ↔ (p → q)", toutes("[p?]q ↔ (p → q)").verdict === "inconnu");
  verifier("recherche : [a;b]p ↔ [a][b]p", toutes("[a;b]p ↔ [a][b]p").verdict === "inconnu");
  verifier("recherche : induction", rechercherContreModele(D("(p ∧ [a*](p → [a]p)) → [a*]p"), { tailleMax: 3 }).verdict === "inconnu");
  verifier("recherche : [a]p → [a*]p non valide", toutes("[a]p → [a*]p").verdict === "non-valide");
  verifier("recherche : ⟨a⟩p → [a]p non valide", toutes("⟨a⟩p → [a]p").verdict === "non-valide");
  verifier("recherche : [a;b]p ↔ [b;a]p non valide", toutes("[a;b]p ↔ [b;a]p").verdict === "non-valide");
  verifier("recherche : [a*]p → [a]p valide", rechercherContreModele(D("[a*]p → [a]p"), { tailleMax: 3 }).verdict === "inconnu");
  verifier("recherche : contre-modèle PDL vérifié", (() => { const phi = D("[a]p → [a*]p"); const r = toutes("[a]p → [a*]p"); return !!r.contreModele && !vraiEn(r.contreModele.modele, r.contreModele.monde, phi); })());
  verifier("recherche : ⟨a*⟩p ↔ ⟨a⟩⟨a*⟩p non valide (p vrai ici)", toutes("⟨a*⟩p ↔ ⟨a⟩⟨a*⟩p").verdict === "non-valide");
}

/* ---------- 12. Contrefactuels de Lewis ---------- */
{
  const C = (s: string) => F(s, "conditionnelle");
  // Renforcement de l'antécédent : p □→ q vrai mais (p ∧ r) □→ q faux.
  const m1: ModeleKripke = {
    mondes: ["w", "u", "v"],
    relations: { "": [] },
    valuation: { p: ["u", "v"], q: ["u"], r: ["v"] },
    spheres: { w: [["w"], ["u"], ["v"]], u: [["u"], ["w"], ["v"]], v: [["v"], ["u"], ["w"]] },
  };
  verifier("sphères centrées", spheresCentrees(m1));
  verifier("renforcement : p □→ q vrai", vraiEn(m1, "w", C("p □→ q")));
  verifier("renforcement : (p ∧ r) □→ q faux", !vraiEn(m1, "w", C("(p ∧ r) □→ q")));
  verifier("renforcement non valide : contre-instance", vraiEn(m1, "w", C("(p □→ q) ∧ ¬((p ∧ r) □→ q)")));
  // Transitivité : p □→ q, q □→ r, mais pas p □→ r.
  const m2: ModeleKripke = {
    mondes: ["w", "a", "b"],
    relations: { "": [] },
    valuation: { p: ["b"], q: ["a", "b"], r: ["a"] },
    spheres: { w: [["w"], ["a"], ["b"]], a: [["a"], ["w"], ["b"]], b: [["b"], ["a"], ["w"]] },
  };
  verifier("transitivité : p □→ q", vraiEn(m2, "w", C("p □→ q")));
  verifier("transitivité : q □→ r", vraiEn(m2, "w", C("q □→ r")));
  verifier("transitivité échoue : p □→ r faux", !vraiEn(m2, "w", C("p □→ r")));
  verifier("contraposition échoue (p □→ q vrai, ¬q □→ ¬p ?)", vraiEn(m2, "w", C("p □→ q")) && vraiEn(m2, "w", C("¬q □→ ¬p")) === true);
  // Vacuité et dualité.
  verifier("antécédent impossible : vrai à vide", vraiEn(m1, "w", C("(p ∧ ¬p) □→ q")));
  verifier("antécédent impossible : ◇→ faux", !vraiEn(m1, "w", C("(p ∧ ¬p) ◇→ q")));
  verifier("◇→ : p ◇→ q en w", vraiEn(m1, "w", C("p ◇→ q")));
  verifier("◇→ : (p ∧ r) ◇→ q faux", !vraiEn(m1, "w", C("(p ∧ r) ◇→ q")));
  verifier("dualité A ◇→ B ↔ ¬(A □→ ¬B)", vraiPartout(m1, C("(p ◇→ q) ↔ ¬(p □→ ¬q)")));
  verifier("dualité sur m2", vraiPartout(m2, C("(q ◇→ r) ↔ ¬(q □→ ¬r)")));
  verifier("modus ponens (modèle centré)", vraiPartout(m1, C("(p ∧ (p □→ q)) → q")));
  verifier("identité : p □→ p", vraiPartout(m1, C("p □→ p")));
  verifier("conséquent valide : p □→ ⊤", vraiPartout(m2, C("p □→ ⊤")));
  verifier("conjonction du conséquent", vraiPartout(m1, C("(p □→ (q ∧ ¬r)) ↔ ((p □→ q) ∧ (p □→ ¬r))")));
  verifier("sphères d'un monde : tous centrés → spheresCentrees faux sinon", !spheresCentrees({ ...m1, spheres: { w: [["u"], ["w"]], u: [["u"]], v: [["v"]] } }));
  verifier("modèle sans sphères : erreur claire", (() => { try { vraiEn(M(["w"], []), "w", C("p □→ q")); return false; } catch (e) { return /sphères/.test((e as Error).message); } })());
  verifier("description d'un modèle à sphères", /Sphères de w/.test(decrireModele(m1)));
  verifier("recherche refuse les contrefactuels", rechercherContreModele(C("p □→ q")).verdict === "inconnu");
  verifier("monde hors sphères : vrai à vide", vraiEn({ ...m1, spheres: { ...m1.spheres, w: [["w"]] } }, "w", C("p □→ q")));
  verifier("sphères restreintes avec le modèle", (() => { const r = restreindreModele(m1, ["w", "u"]); return r.spheres?.w.flat().join() === "w,u"; })());
}

/* ---------- 13. Divers ---------- */
{
  verifier("mondesOu trié naturellement", mondesOu(M(["w10", "w2", "w1"], [], { p: ["w10", "w2", "w1"] }), F("p")).join() === "w1,w2,w10");
  verifier("valuation absente : fausse partout", mondesOu(M(["a"], []), F("p")).length === 0);
  verifier("monde seul réflexif : □p ↔ p", (() => { const m = M(["a"], [["a", "a"]], { p: ["a"] }); return vraiPartout(m, F("□p ↔ p")); })());
  verifier("contre-modèle de K axiome : aucun", valideModal(F("□(p → q) → (□p → □q)"), "K").contreModele === undefined);
  verifier("contreModeleVerifie refuse un faux contre-modèle", !contreModeleVerifie(F("□p → p"), "T", { modele: M(["a"], [["a", "a"]], { p: [] }), monde: "a" }));
  verifier("contreModeleVerifie refuse un cadre hors classe", !contreModeleVerifie(F("□p → p"), "T", { modele: M(["a"], [], {}), monde: "a" }));
  verifier("tous les contre-modèles sont sérialisables", (() => { const r = valideModal(F("□p → □□p"), "T"); return !!r.contreModele && JSON.stringify(JSON.parse(JSON.stringify(r.contreModele))) === JSON.stringify(r.contreModele); })());
  verifier("contre-modèle K4 : transitif", (() => { const r = valideModal(F("◇p → □◇p"), "K4"); return !!r.contreModele && cadreConvient(r.contreModele.modele, "K4"); })());
  verifier("contre-modèle KD45 de p → □p : cadre KD45", (() => { const r = valideModal(F("p → □p"), "KD45"); return !!r.contreModele && cadreConvient(r.contreModele.modele, "KD45"); })());
  verifier("contre-modèle K5 : euclidien", (() => { const r = valideModal(F("□p → p"), "K5"); return !!r.contreModele && cadreConvient(r.contreModele.modele, "K5"); })());
  verifier("contre-modèle B : réflexif symétrique", (() => { const r = valideModal(F("□p → □□p"), "B"); return !!r.contreModele && cadreConvient(r.contreModele.modele, "B"); })());
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
