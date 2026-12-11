/*
 * Les tests des exercices sur les logiques temporelles : valeur à un instant d'une trace, instants où une formule est
 * vraie, validité en LTL avec trace-réfutation de l'élève, états où une formule CTL est vraie (points fixes).
 */
import { f as lireF } from "../src/lib/logique-formelle/syntaxe/analyseur";
import {
  atteignables, cheminDe, corrigerCTL, corrigerInstants, corrigerTrace, corrigerValideLTL, decrirePointFixe, decrireTrace, expliquerCTL,
  expliquerTrace, instantsVrais, jugerTrace, lignesPointFixe, validiteLTL, type StructureKripke, type Trace,
} from "../src/lib/logique-formelle/exercices/temps";
import { etatsOuCTL, traceCTL } from "../src/lib/logique-formelle/semantique/temporelle";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const L = (s: string) => lireF(s, "ltl");
const C = (s: string) => lireF(s, "ctl");
const dit = (xs: string[], morceau: string) => xs.some((x) => x.includes(morceau));

/* ---------- La trace : {p} ( {q} {} )^ω — instants 0 : {p}, 1 : {q}, 2 : {} (retour à 1) ---------- */
const T1: Trace = { prefixe: [["p"]], boucle: [["q"], []] };
const cas: [string, number, boolean][] = [
  ["p", 0, true], ["p", 1, false], ["q", 1, true], ["X q", 0, true], ["X X q", 0, false], ["X X X q", 0, true],
  ["F q", 0, true], ["F p", 1, false], ["F p", 0, true], ["G q", 0, false], ["G F q", 0, true], ["F G q", 0, false],
  ["G(p ∨ q ∨ ¬q)", 0, true], ["p U q", 0, true], ["q U p", 0, true], ["p U r", 0, false], ["p W r", 0, false], ["⊥ R ¬r", 0, true],
  ["q R p", 0, false], ["p R ¬r", 0, true], ["G(q → X ¬q)", 0, true], ["G(¬q → X q)", 1, true], ["F(q ∧ X ¬q)", 0, true],
  ["¬q U q", 2, true], ["¬q U q", 0, true], ["p ∧ q", 0, false], ["p ∨ q", 0, true], ["p → q", 0, false], ["q → p", 0, true],
  ["p ↔ ¬q", 0, true], ["⊤", 2, true], ["⊥", 0, false],
];
for (const [s, i, v] of cas) {
  const c = corrigerTrace(T1, s, i, v);
  verifier(`trace : ${s} à ${i}`, c.juste && c.details.length > 0, c.message);
  const m = corrigerTrace(T1, s, i, !v);
  verifier(`trace (faux) : ${s} à ${i}`, !m.juste && m.details.length > 0);
}
{
  const c = corrigerTrace(T1, "G q", 0, true);
  verifier("G q fausse : l'instant fautif est le 0", !c.juste && dit(c.details, "fausse à l'instant 0"), c.details.join("|"));
  const d = corrigerTrace({ prefixe: [], boucle: [["q"], ["q"], []] }, "G q", 0, true);
  verifier("G q fausse : instant fautif 2", dit(d.details, "l'instant 2"), d.details.join("|"));
  const e = corrigerTrace(T1, "F q", 0, false);
  verifier("F q : le témoin est l'instant 1", dit(e.details, "devient vraie à l'instant 1"), e.details.join("|"));
  const g = corrigerTrace(T1, "F r", 0, true);
  verifier("F r fausse : jamais", dit(g.details, "n'arrivera jamais"), g.details.join("|"));
  const u = corrigerTrace(T1, "p U q", 0, false);
  verifier("U : le but est atteint à l'instant 1", dit(u.details, "l'instant 1") && dit(u.details, "0"), u.details.join("|"));
  const u2 = corrigerTrace({ prefixe: [["p"], []], boucle: [["q"]] }, "p U q", 0, true);
  verifier("U rompue : p cesse à l'instant 1", dit(u2.details, "cesse d'être vraie à l'instant 1"), u2.details.join("|"));
  const u3 = corrigerTrace(T1, "p U r", 0, true);
  verifier("U jamais tenue", dit(u3.details, "la promesse n'est jamais tenue"), u3.details.join("|"));
  const x = corrigerTrace(T1, "X X X q", 0, false);
  verifier("X : la boucle ramène", dit(x.details, "la boucle ramène"), x.details.join("|"));
}
{
  // Un instant au-delà de la trace : ramené à sa position.
  const c = corrigerTrace(T1, "q", 101, true);
  verifier("instant 101 : q (101 → position 1)", c.juste && dit(c.details, "L'instant 101 est le même que l'instant 1"), c.details.join("|"));
  verifier("instant 100 : pas q", corrigerTrace(T1, "q", 100, false).juste);
  verifier("W vrai sur une trace sans h", corrigerTrace({ prefixe: [], boucle: [["p"]] }, "p W q", 0, true).juste);
  verifier("R libérée", corrigerTrace({ prefixe: [["r"], ["r", "s"]], boucle: [[]] }, "s R r", 0, true).juste);
  verifier("R fautive", dit(corrigerTrace({ prefixe: [["r"], []], boucle: [[]] }, "s R r", 0, true).details, "est fausse à l'instant 1"));
}
verifier("chemin depuis la boucle", JSON.stringify(cheminDe(T1, 2)) === "[2,1]" && JSON.stringify(cheminDe(T1, 0)) === "[0,1,2]");
verifier("décrire trace", decrireTrace(T1).includes("revient à l'instant 1 après l'instant 2"), decrireTrace(T1));
verifier("expliquer atome absent", dit(expliquerTrace(T1, 1, L("p")), "ne figure pas"));
verifier("expliquer ∅", dit(expliquerTrace(T1, 2, L("q")), "aucune proposition"));

/* ---------- Les instants où c'est vrai ---------- */
verifier("instants : q", corrigerInstants(T1, "q", new Set([1])).juste);
verifier("instants : ¬q", corrigerInstants(T1, "¬q", new Set([0, 2])).juste);
verifier("instants : F q (tous)", corrigerInstants(T1, "F q", new Set([0, 1, 2])).juste);
verifier("instants : G F q", corrigerInstants(T1, "G F q", new Set([0, 1, 2])).juste);
verifier("instants : X q", JSON.stringify(instantsVrais(T1, L("X q"))) === "[0,2]");
verifier("instants : aucun", corrigerInstants(T1, "G q", new Set()).juste);
{
  const c = corrigerInstants(T1, "X q", new Set([0]));
  verifier("instants : un oubli signalé", !c.juste && c.erreurs.join() === "2" && dit(c.details, "l'instant 2"), c.message + c.details.join("|"));
  const d = corrigerInstants(T1, "q", new Set([0, 1, 2]));
  verifier("instants : deux en trop", !d.juste && d.erreurs.join() === "0,2" && d.details.length >= 2);
  verifier("instants : correct → détails", corrigerInstants(T1, "p", new Set([0])).details.length === 3);
}

/* ---------- Valide / conséquence en LTL ---------- */
const valides: [string, string[], boolean][] = [
  ["G p → F p", [], true], ["F p → G p", [], false], ["G F p → F G p", [], false], ["F G p → G F p", [], true], ["X(p ∧ q) ↔ X p ∧ X q", [], true],
  ["p U q → F q", [], true], ["F q → p U q", [], false], ["G(p → X p) → (p → G p)", [], true], ["p W q ↔ (p U q) ∨ G p", [], true],
  ["F p", ["p"], true], ["G p", ["F p"], false], ["F q", ["p", "p → X q"], true], ["q", ["p U q", "G ¬q"], true], ["F r", ["F p", "F q"], false],
];
for (const [s, ps, v] of valides) {
  const r = validiteLTL(s, ps);
  verifier(`validiteLTL ${ps.join(",")} ⊨ ${s}`, r.valide === v, r.message);
  verifier(`corriger valide ${s}`, corrigerValideLTL(s, { valide: v }, ps).juste && corrigerValideLTL(s, { valide: v }, ps).details.length > 0);
  const faux = corrigerValideLTL(s, { valide: !v }, ps);
  verifier(`corriger valide (faux) ${s}`, !faux.juste && faux.details.length > 0);
}
{
  // Une trace-réfutation juste, une qui ne l'est pas.
  const bonne: Trace = { prefixe: [], boucle: [["p"], []] }; // F p vraie, G p fausse
  verifier("réfutation de F p → G p", corrigerValideLTL("F p → G p", { valide: false, trace: bonne }).juste);
  const mauvaise: Trace = { prefixe: [], boucle: [["p"]] };
  const c = corrigerValideLTL("F p → G p", { valide: false, trace: mauvaise });
  verifier("trace qui ne réfute pas", !c.juste && c.message.includes("n'est pas une réfutation") && dit(c.details, "est vraie"), c.details.join("|"));
  verifier("réfutation avec prémisses", corrigerValideLTL("G p", { valide: false, trace: { prefixe: [], boucle: [["p"], []] } }, ["F p"]).juste);
  const d = corrigerValideLTL("G p", { valide: false, trace: { prefixe: [], boucle: [[]] } }, ["F p"]);
  verifier("prémisse non satisfaite signalée", !d.juste && dit(d.details, "prémisse") === false && dit(d.details, "est fausse"), d.details.join("|"));
  verifier("sans trace : juste", corrigerValideLTL("F p → G p", { valide: false }).juste);
  const e = corrigerValideLTL("F p → G p", { valide: true });
  verifier("faux valide : contre-exemple montré", !e.juste && dit(e.details, "Une trace qui la réfute"), e.details.join("|"));
  verifier("trace mal formée", dit(jugerTrace({ prefixe: [], boucle: [] }, [], [L("p")]).details, "boucle"));
  verifier("jugerTrace ok", jugerTrace(bonne, [L("F p")], [L("G p")]).ok);
}

/* ---------- CTL ---------- */
const S1: StructureKripke = {
  etats: ["s0", "s1", "s2", "s3"],
  transitions: [["s0", "s1"], ["s0", "s3"], ["s1", "s2"], ["s2", "s2"], ["s3", "s3"]],
  etiquettes: { s0: [], s1: ["p"], s2: ["p", "q"], s3: [] },
  initiaux: ["s0"],
};
const ctl: [string, string[]][] = [
  ["p", ["s1", "s2"]], ["EX p", ["s0", "s1", "s2"]], ["AX p", ["s1", "s2"]], ["EF q", ["s0", "s1", "s2"]], ["AF q", ["s1", "s2"]],
  ["EG p", ["s1", "s2"]], ["AG p", ["s1", "s2"]], ["EG ¬p", ["s0", "s3"]], ["AG EF q", ["s1", "s2"]], ["E[¬q U q]", ["s0", "s1", "s2"]],
  ["A[¬q U q]", ["s1", "s2"]], ["E[p U q]", ["s1", "s2"]], ["A[p U q]", ["s1", "s2"]], ["AF AG q", ["s1", "s2"]], ["EF AG ¬q", ["s0", "s3"]],
];
for (const [s, vrais] of ctl) {
  const attendu = etatsOuCTL(S1, C(s));
  verifier(`moteur CTL ${s}`, attendu.join() === vrais.join(), `${attendu.join()} ≠ ${vrais.join()}`);
  const c = corrigerCTL(S1, s, new Set(attendu));
  verifier(`ctl : ${s}`, c.juste && c.details.length > 0, c.message);
  const faux = new Set(attendu);
  if (faux.has("s0")) faux.delete("s0");
  else faux.add("s0");
  const m = corrigerCTL(S1, s, faux);
  verifier(`ctl (faux) : ${s}`, !m.juste && m.erreurs.join() === "s0" && m.details.length > 0, m.message);
}
{
  const c = corrigerCTL(S1, "AF q", new Set(["s0", "s1", "s2"]));
  verifier("AF q en s0 : l'exécution qui évite q", !c.juste && dit(c.details, "s0 → s3 → s3") && dit(c.details, "ne rencontre jamais q"), c.details.join("|"));
  const d = corrigerCTL(S1, "EF q", new Set(["s1", "s2"]));
  verifier("EF q en s0 : le chemin témoin", dit(d.details, "s0 → s1 → s2") && dit(d.details, "où q est vraie"), d.details.join("|"));
  const e = corrigerCTL(S1, "AG q", new Set(["s1", "s2"]));
  verifier("AG q en s1 : q déjà fausse", !e.juste && e.erreurs.join() === "s1" && dit(e.details, "est déjà fausse en s1"), e.details.join("|"));
  const g = corrigerCTL(S1, "EG p", new Set(["s2"]));
  verifier("EG p en s1 oubliée : exécution qui reste dans p", !g.juste && g.erreurs.join() === "s1" && dit(g.details, "s1 → s2 → s2"), g.details.join("|"));
  verifier("EG p en s2 : boucle", dit(expliquerCTL(S1, "s2", C("EG p")), "s2 → s2"), expliquerCTL(S1, "s2", C("EG p")).join("|"));
  const S2: StructureKripke = { etats: ["a", "b", "c"], transitions: [["a", "b"], ["b", "c"], ["c", "c"]], etiquettes: { a: ["p"], b: ["p"], c: [] } };
  verifier("EG p en a : sort de p", dit(expliquerCTL(S2, "a", C("EG p")), "finit par quitter"), expliquerCTL(S2, "a", C("EG p")).join("|"));
  verifier("EG p en c : déjà fausse", dit(expliquerCTL(S2, "c", C("EG p")), "déjà fausse en c"));
  verifier("EX en impasse de q", dit(expliquerCTL(S1, "s3", C("EX q")), "fausse dans tous les successeurs"));
  verifier("AX contre-exemple", dit(expliquerCTL(S1, "s0", C("AX p")), "où p est fausse"));
  verifier("E[U] chemin", dit(expliquerCTL(S1, "s0", C("E[¬q U q]")), "s0 → s1 → s2"), expliquerCTL(S1, "s0", C("E[¬q U q]")).join("|"));
  verifier("E[U] sans chemin", dit(expliquerCTL(S1, "s3", C("E[¬q U q]")), "aucune exécution"));
  verifier("A[U] rompue", dit(expliquerCTL(S1, "s0", C("A[¬p U q]")), "cesse") || dit(expliquerCTL(S1, "s0", C("A[¬p U q]")), "n'atteint jamais"), expliquerCTL(S1, "s0", C("A[¬p U q]")).join("|"));
  verifier("A[U] boucle jamais h", dit(expliquerCTL(S1, "s3", C("A[¬p U q]")), "n'atteint jamais q"), expliquerCTL(S1, "s3", C("A[¬p U q]")).join("|"));
  verifier("AG p fausse : chemin", dit(expliquerCTL(S1, "s0", C("AG ¬q")), "s0 → s1 → s2") , expliquerCTL(S1, "s0", C("AG ¬q")).join("|"));
  verifier("atteignables", atteignables(S1, "s1").join() === "s1,s2" && atteignables(S1, "s0").length === 4);
  // Les lignes de points fixes.
  const lp = lignesPointFixe(S1, C("EF q"));
  verifier("EF q : itérations Z₀ Z₁", lp.some((x) => x.startsWith("Z₀ = ∅")) && lp.some((x) => x.startsWith("Z₁ = {s2}")) && lp.some((x) => x.includes("point fixe est atteint")), lp.join("|"));
  const lg = lignesPointFixe(S1, C("EG p"));
  verifier("EG p : on part de tout", lg[0].includes("de tous les états") && lg.some((x) => x.startsWith("Z₀ = {s0, s1, s2, s3}")), lg.join("|"));
  verifier("sans point fixe : aucune ligne", lignesPointFixe(S1, C("p ∧ EX q")).length === 0);
  verifier("decrirePointFixe : résultat", decrirePointFixe(traceCTL(S1, C("AF q")).calculs[0]).some((x) => x.startsWith("Résultat")));
  // AF q : dual
  verifier("AF q : méthode par dualité", lignesPointFixe(S1, C("AF q"))[0].includes("¬EG ¬φ"));
}

console.log(echecs === 0 ? `✓ ${total} vérifications de logique temporelle (exercices) réussies` : `✗ ${echecs} échec(s) sur ${total}`);
if (echecs > 0) process.exit(1);
