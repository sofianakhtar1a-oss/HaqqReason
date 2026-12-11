/*
 * Les tests des exercices sur les mondes possibles : valeur en un monde (avec explication), mondes où une formule
 * est vraie, validité dans un système avec contre-modèle de l'élève, modèle à construire, propriétés d'un cadre.
 */
import { analyser } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import {
  corrigerCadre,
  corrigerConstruireKripke,
  corrigerMonde,
  corrigerMondes,
  corrigerValideModal,
  expliquerMonde,
  type ModeleKripke,
  validiteDans,
} from "../src/lib/logique-formelle/exercices/kripke";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const f = (s: string, l: LangageId = "modale") => {
  const r = analyser(s, l);
  if (!r.ok) throw new Error(`${s} : ${r.erreur.message}`);
  return r.valeur;
};

const M1: ModeleKripke = { mondes: ["w1", "w2", "w3"], relations: { "": [["w1", "w2"], ["w1", "w3"], ["w2", "w3"]] }, valuation: { p: ["w2", "w3"], q: ["w3"] } };

/* ---------- Valeur en un monde ---------- */
const cas: [string, string, boolean][] = [
  ["□p", "w1", true],
  ["□q", "w1", false],
  ["◇q", "w1", true],
  ["□⊥", "w3", true],
  ["◇⊤", "w3", false],
  ["□□q", "w1", true],
  ["◇◇q", "w1", true],
  ["□(p → q)", "w2", true],
  ["p → □p", "w2", true],
  ["□p → p", "w1", false],
];
for (const [s, w, v] of cas) {
  const c = corrigerMonde(M1, s, w, "modale", v);
  verifier(`monde : ${s} en ${w}`, c.juste && c.details.length > 0, c.message);
  verifier(`monde (faux) : ${s} en ${w}`, !corrigerMonde(M1, s, w, "modale", !v).juste);
}
verifier("explication : □q fausse en w1 donne le monde témoin", expliquerMonde(M1, "w1", f("□q")).some((x) => x.includes("w2")));
verifier("explication : □⊥ vraie dans une impasse", expliquerMonde(M1, "w3", f("□⊥"))[0].includes("aucun monde"));

/* ---------- Les mondes où c'est vrai ---------- */
verifier("mondes : □p partout", corrigerMondes(M1, "□p", "modale", new Set(["w1", "w2", "w3"])).juste);
{
  const c = corrigerMondes(M1, "◇q", "modale", new Set(["w1"]));
  verifier("mondes : un oubli signalé", !c.juste && c.erreurs.join() === "w2");
}
verifier("mondes : aucun", corrigerMondes(M1, "◇⊤ ∧ □⊥", "modale", new Set()).juste);

/* ---------- Validité dans un système ---------- */
const valides: [string, string, boolean][] = [
  ["□(p → q) → (□p → □q)", "K", true],
  ["□p → p", "K", false],
  ["□p → p", "T", true],
  ["□p → □□p", "T", false],
  ["□p → □□p", "S4", true],
  ["◇p → □◇p", "S4", false],
  ["◇p → □◇p", "S5", true],
  ["□p → ◇p", "K", false],
  ["□p → ◇p", "D", true],
  ["p → □◇p", "B", true],
];
for (const [s, sys, v] of valides) {
  verifier(`validiteDans ${s} dans ${sys}`, validiteDans(f(s), sys as never).verdict === (v ? "valide" : "non-valide"));
  verifier(`corriger valide ${s} ${sys}`, corrigerValideModal(s, sys as never, "modale", { valide: v }).juste);
  verifier(`corriger valide (faux) ${s} ${sys}`, !corrigerValideModal(s, sys as never, "modale", { valide: !v }).juste);
}
{
  // Contre-modèle de l'élève pour □p → p dans K : un monde sans flèche où p est fausse.
  const bon: ModeleKripke = { mondes: ["w1"], relations: { "": [] }, valuation: { p: [] } };
  verifier("contre-modèle juste accepté", corrigerValideModal("□p → p", "K", "modale", { valide: false, modele: bon, monde: "w1" }).juste);
  // Le même dans T : le cadre n'est pas réflexif.
  const pasT = corrigerValideModal("□p → □□p", "T", "modale", { valide: false, modele: bon, monde: "w1" });
  verifier("cadre hors du système refusé", !pasT.juste && pasT.details.some((x) => x.includes("réflexi")));
  const mauvais: ModeleKripke = { mondes: ["w1"], relations: { "": [["w1", "w1"]] }, valuation: { p: [] } };
  verifier("faux contre-modèle refusé", !corrigerValideModal("□p → p", "K", "modale", { valide: false, modele: mauvais, monde: "w1" }).juste);
}
verifier("conséquence locale : □p ⊨ p dans T", corrigerValideModal("p", "T", "modale", { valide: true }, ["□p"]).juste);
verifier("conséquence locale : p ⊭ □p dans S5", corrigerValideModal("□p", "S5", "modale", { valide: false }, ["p"]).juste);

/* ---------- Épistémique et déontique ---------- */
{
  const E: ModeleKripke = { mondes: ["w1", "w2"], relations: { "K:a": [["w1", "w1"], ["w1", "w2"], ["w2", "w1"], ["w2", "w2"]], "K:b": [["w1", "w1"], ["w2", "w2"]] }, valuation: { p: ["w1"] } };
  verifier("épistémique : b sait p en w1", corrigerMonde(E, "K_b p", "w1", "epistemique", true).juste);
  verifier("épistémique : a ne sait pas p en w1", corrigerMonde(E, "K_a p", "w1", "epistemique", false).juste);
  verifier("épistémique : a sait que b sait si p", corrigerMonde(E, "K_a (K_b p ∨ K_b ¬p)", "w1", "epistemique", true).juste);
  verifier("épistémique : savoir implique la vérité (S5)", corrigerValideModal("K_a p → p", "S5", "epistemique", { valide: true }).juste);
  verifier("épistémique : introspection négative (S5)", validiteDans(f("¬K_a p → K_a ¬K_a p", "epistemique"), "S5").verdict === "valide");
  verifier("doxastique : la croyance n'implique pas la vérité (KD45)", validiteDans(f("B_a p → p", "epistemique"), "KD45").verdict === "non-valide");
  verifier("doxastique : B_a p → ¬B_a ¬p (KD45)", validiteDans(f("B_a p → ¬B_a ¬p", "epistemique"), "KD45").verdict === "valide");
  const D: ModeleKripke = { mondes: ["w", "i"], relations: { "": [["w", "i"], ["i", "i"]] }, valuation: { p: ["i"] } };
  verifier("déontique : O p en w", corrigerMonde(D, "O p", "w", "deontique", true).juste);
  verifier("déontique : p n'est pas vrai en w", corrigerMonde(D, "p", "w", "deontique", false).juste);
  verifier("déontique : O p → p non valide dans KD", corrigerValideModal("O p → p", "KD", "deontique", { valide: false }).juste);
  verifier("déontique : O p → Pe p valide dans KD", corrigerValideModal("O p → P p", "KD", "deontique", { valide: true }).juste);
}

/* ---------- Construire un modèle ---------- */
{
  const M: ModeleKripke = { mondes: ["w1", "w2"], relations: { "": [["w1", "w2"]] }, valuation: { p: ["w2"], q: [] } };
  verifier("construire : ◇p ∧ ¬p en w1", corrigerConstruireKripke(["◇p", "¬p"], [], "modale", M, "w1").juste);
  verifier("construire : mauvais monde", !corrigerConstruireKripke(["◇p", "¬p"], [], "modale", M, "w2").juste);
  verifier("construire : système S4 exigé, cadre non réflexif refusé", !corrigerConstruireKripke(["◇p"], ["p"], "modale", M, "w1", "S4").juste);
  const S4: ModeleKripke = { mondes: ["w1", "w2"], relations: { "": [["w1", "w1"], ["w2", "w2"], ["w1", "w2"]] }, valuation: { p: ["w2"] } };
  verifier("construire : système S4 respecté", corrigerConstruireKripke(["◇p"], ["p"], "modale", S4, "w1", "S4").juste);
}

/* ---------- Propriétés d'un cadre ---------- */
{
  const C: ModeleKripke = { mondes: ["a", "b"], relations: { "": [["a", "a"], ["b", "b"], ["a", "b"], ["b", "a"]] }, valuation: {} };
  verifier("cadre : équivalence", corrigerCadre(C, "", new Set(["reflexif", "symetrique", "transitif", "seriel", "euclidien", "dense", "convergent", "equivalence"] as never[])).juste);
  const c2 = corrigerCadre(C, "", new Set(["reflexif"] as never[]));
  verifier("cadre : oublis signalés", !c2.juste && c2.erreurs.includes("symetrique"));
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
