/*
 * Les tests des exercices du premier ordre (évaluation dans une structure, contre-modèles, variables libres,
 * substitution, unification, formes prénexe et de Skolem) et des énoncés du métalangage.
 */
import { analyser } from "../src/lib/logique-formelle/syntaxe/analyseur";
import { ecrire } from "../src/lib/logique-formelle/syntaxe/ecrire";
import { occurrencesVariables } from "../src/lib/logique-formelle/syntaxe/liaisons";
import { analyserMeta } from "../src/lib/logique-formelle/syntaxe/meta";
import { equivalentesPO, satisfait } from "../src/lib/logique-formelle/semantique/premier-ordre";
import {
  corrigerEquivalencePO,
  corrigerLibres,
  corrigerModele,
  corrigerPrenexe,
  corrigerSkolem,
  corrigerSubstitution,
  corrigerUnifier,
  corrigerValiditePO,
  estPrenexe,
  expliquerSatisfaction,
  jugerStructure,
  mguTexte,
  skolemiser,
  versPrenexe,
  versStructure,
} from "../src/lib/logique-formelle/exercices/premier-ordre";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const f = (s: string) => {
  const r = analyser(s, "po");
  if (!r.ok) throw new Error(`${s} : ${r.erreur.message}`);
  return r.valeur;
};

/* ---------- Évaluer dans une structure ---------- */

const S1 = { domaine: ["1", "2", "3"], constantes: { a: "1", b: "3" }, predicats: { F: ["1", "2"], G: ["2"], R: [["1", "2"], ["2", "3"], ["3", "3"]] } };
const M1 = versStructure(S1);
const cas1: [string, boolean][] = [
  ["Fa", true],
  ["Fb", false],
  ["∀x(Gx → Fx)", true],
  ["∀x Fx", false],
  ["∃x(Fx ∧ Gx)", true],
  ["∃x(Gx ∧ ¬Fx)", false],
  ["∀x∃y Rxy", true],
  ["∃y∀x Rxy", false],
  ["∃x Rxx", true],
  ["∀x(Rxx → x = b)", true],
  ["∃!x Gx", true],
  ["∃!x Fx", false],
  ["R(a, b)", false],
  ["∃x(R(a, x) ∧ R(x, b))", true],
];
for (const [s, v] of cas1) {
  verifier(`structure : ${s}`, satisfait(f(s), M1) === v);
  const c = corrigerModele(s, S1, "po", v);
  verifier(`corriger modèle juste : ${s}`, c.juste && c.details.length > 0);
  verifier(`corriger modèle faux : ${s}`, !corrigerModele(s, S1, "po", !v).juste);
}
verifier("explication d'un ∀ faux : donne le contre-exemple", expliquerSatisfaction(f("∀x Fx"), M1).some((x) => x.includes("x = 3")));
verifier("explication d'un ∃ vrai : donne le témoin", expliquerSatisfaction(f("∃x(Fx ∧ Gx)"), M1).some((x) => x.includes("x = 2")));
verifier("explication d'un ∃! faux", expliquerSatisfaction(f("∃!x Fx"), M1)[0].includes("plusieurs"));
verifier("assignation d'une variable libre", corrigerModele("Fx", S1, "po", true, { x: "2" }).juste && !corrigerModele("Fx", S1, "po", true, { x: "3" }).juste);
// Fonctions.
const S2 = { domaine: ["0", "1", "2"], constantes: { c: "0" }, fonctions: { s: { "0": "1", "1": "2", "2": "2" } }, predicats: { P: ["2"] } };
verifier("fonction : P(s(s(c)))", corrigerModele("P(s(s(c)))", S2, "po", true).juste);
verifier("fonction : ∀x P(s(s(x)))", corrigerModele("∀x P(s(s(x)))", S2, "po", true).juste);
verifier("fonction : ∀x(s(x) = x → Px)", corrigerModele("∀x(s(x) = x → Px)", S2, "po", true).juste);

/* ---------- Validité et contre-modèles ---------- */

verifier("Barbara valide", corrigerValiditePO(["∀x(Fx → Gx)", "∀x(Gx → Hx)"], "∀x(Fx → Hx)", "po", { valide: true }).juste);
verifier("Barbara : dire non valide est faux", !corrigerValiditePO(["∀x(Fx → Gx)", "∀x(Gx → Hx)"], "∀x(Fx → Hx)", "po", { valide: false }).juste);
verifier("∃∀ ⊨ ∀∃", corrigerValiditePO(["∃y∀x Rxy"], "∀x∃y Rxy", "po", { valide: true }).juste);
verifier("∀∃ ⊭ ∃∀", corrigerValiditePO(["∀x∃y Rxy"], "∃y∀x Rxy", "po", { valide: false }).juste);
{
  // Un contre-modèle proposé : R = {(1, 2), (2, 1)} sur {1, 2}.
  const bon = versStructure({ domaine: ["1", "2"], predicats: { R: [["1", "2"], ["2", "1"]] } });
  verifier("contre-modèle juste accepté", corrigerValiditePO(["∀x∃y Rxy"], "∃y∀x Rxy", "po", { valide: false, structure: bon }).juste);
  const mauvais = versStructure({ domaine: ["1", "2"], predicats: { R: [["1", "1"], ["2", "1"]] } });
  const v = corrigerValiditePO(["∀x∃y Rxy"], "∃y∀x Rxy", "po", { valide: false, structure: mauvais });
  verifier("contre-modèle faux refusé, avec la raison", !v.juste && v.details.some((x) => x.includes("vraie")));
}
verifier("sophisme : affirmer le conséquent au premier ordre", corrigerValiditePO(["∀x(Fx → Gx)", "Ga"], "Fa", "po", { valide: false }).juste);
verifier("identité : a = b, Fa ⊨ Fb", corrigerValiditePO(["a = b", "Fa"], "Fb", "po", { valide: true }).juste);
verifier("structure incomplète signalée", !jugerStructure(versStructure({ domaine: ["1"], predicats: { F: [] } }), [f("Fa")], []).ok);

/* ---------- Équivalences ---------- */

verifier("¬∀ ≡ ∃¬", corrigerEquivalencePO("¬∀x Fx", "∃x ¬Fx", "po", { equivalentes: true }).juste);
verifier("∀ distribue sur ∧", corrigerEquivalencePO("∀x(Fx ∧ Gx)", "∀x Fx ∧ ∀x Gx", "po", { equivalentes: true }).juste);
verifier("∀ ne distribue pas sur ∨", corrigerEquivalencePO("∀x(Fx ∨ Gx)", "∀x Fx ∨ ∀x Gx", "po", { equivalentes: false }).juste);
verifier("∃ ne distribue pas sur ∧", corrigerEquivalencePO("∃x(Fx ∧ Gx)", "∃x Fx ∧ ∃x Gx", "po", { equivalentes: false }).juste);
{
  const sep = versStructure({ domaine: ["1", "2"], predicats: { F: ["1"], G: ["2"] } });
  verifier("structure qui sépare acceptée", corrigerEquivalencePO("∀x(Fx ∨ Gx)", "∀x Fx ∨ ∀x Gx", "po", { equivalentes: false, structure: sep }).juste);
  const pas = versStructure({ domaine: ["1", "2"], predicats: { F: ["1", "2"], G: [] } });
  verifier("structure qui ne sépare pas refusée", !corrigerEquivalencePO("∀x(Fx ∨ Gx)", "∀x Fx ∨ ∀x Gx", "po", { equivalentes: false, structure: pas }).juste);
}

/* ---------- Variables libres et liées ---------- */

{
  const occ = occurrencesVariables(f("∀x(Fx → ∃y Rxy) ∧ Gx"));
  verifier("occurrences : nombre", occ.length === 4, String(occ.length));
  verifier("occurrences : libres", occ.map((o) => o.libre).join() === "false,false,false,true");
  verifier("corriger libres juste", corrigerLibres("∀x(Fx → ∃y Rxy) ∧ Gx", "po", new Set([3])).juste);
  const faux = corrigerLibres("∀x(Fx → ∃y Rxy) ∧ Gx", "po", new Set([0]));
  verifier("corriger libres faux : deux erreurs", !faux.juste && faux.erreurs.join() === "0,3");
  verifier("formule close", corrigerLibres("∀x∃y(Rxy ∨ y = x)", "po", new Set()).juste);
  const occ2 = occurrencesVariables(f("∃x(Fx ∧ ∀x Gx) ∧ Hx"));
  verifier("masquage : la dernière est libre, celle de G est liée par ∀x intérieur", occ2.map((o) => o.libre).join() === "false,false,true" && occ2[1].lieur!.length > occ2[0].lieur!.length);
}

/* ---------- Substitution ---------- */

verifier("substitution simple", corrigerSubstitution("Fx ∧ ∀x Gx", "x", "a", "po", "Fa ∧ ∀x Gx").juste);
verifier("substitution : occurrence liée remplacée", corrigerSubstitution("Fx ∧ ∀x Gx", "x", "a", "po", "Fa ∧ ∀x Ga").message.includes("liées"));
{
  const c = corrigerSubstitution("∃y Rxy", "x", "y", "po", "∃y Ryy");
  verifier("capture détectée", !c.juste && c.message.includes("capture"));
  verifier("capture : renommer est accepté", corrigerSubstitution("∃y Rxy", "x", "y", "po", "∃z Ryz").juste);
}
verifier("substitution d'un terme fonctionnel", corrigerSubstitution("∀y(Rxy → Fx)", "x", "f(a)", "po", "∀y(R(f(a), y) → F(f(a)))").juste);

/* ---------- Unification ---------- */

verifier("mgu simple", mguTexte("P(x, a)", "P(b, y)").mgu === "{x ↦ b, y ↦ a}");
verifier("unificateur juste", corrigerUnifier("P(x, f(y))", "P(a, f(b))", "po", { unifiable: true, texte: "x ↦ a, y ↦ b" }).juste);
verifier("unificateur : autre notation", corrigerUnifier("P(x, f(y))", "P(a, f(b))", "po", { unifiable: true, texte: "{a/x, b/y}" }).juste);
verifier("pas le plus général", !corrigerUnifier("P(x, y)", "P(y, x)", "po", { unifiable: true, texte: "x ↦ a, y ↦ a" }).juste);
verifier("plus général (renommage)", corrigerUnifier("P(x, y)", "P(y, x)", "po", { unifiable: true, texte: "y ↦ x" }).juste && corrigerUnifier("P(x, y)", "P(y, x)", "po", { unifiable: true, texte: "x ↦ y" }).juste);
verifier("test d'occurrence", corrigerUnifier("P(x)", "P(f(x))", "po", { unifiable: false }).juste);
verifier("symboles différents", corrigerUnifier("f(x)", "g(y)", "po", { unifiable: false }).juste);
verifier("prédicats différents", corrigerUnifier("P(x)", "Q(x)", "po", { unifiable: false }).juste);
verifier("application simultanée", !corrigerUnifier("P(x, y)", "P(f(a), a)", "po", { unifiable: true, texte: "x ↦ f(y), y ↦ a" }).juste);
verifier("chaîne de variables", corrigerUnifier("P(x, y, z)", "P(y, z, a)", "po", { unifiable: true, texte: "x ↦ a, y ↦ a, z ↦ a" }).juste);

/* ---------- Formes prénexe et de Skolem ---------- */

const aMettre = ["∀x Fx → ∃y Gy", "∃x Fx → ∀y Gy", "¬∀x(Fx → ∃y Rxy)", "∀x Fx ∧ ∃x Gx", "(∀x Fx ∨ ∀x Gx) → ∃y Hy", "∀x(Fx → ∃y(Rxy ∧ ∀z(Rzy → z = x)))", "∃x Fx ↔ ∀y Gy", "¬(∃x Fx ∧ ¬∀y Gy)"];
for (const s of aMettre) {
  const p = versPrenexe(f(s));
  verifier(`prénexe : ${s}`, estPrenexe(p) && equivalentesPO(f(s), p).verdict === "oui", ecrire(p));
}
verifier("prénexe : réponse juste", corrigerPrenexe("∀x Fx → ∃y Gy", "po", "∃x∃y(Fx → Gy)").juste);
verifier("prénexe : quantificateur mal inversé", !corrigerPrenexe("∀x Fx → ∃y Gy", "po", "∀x∃y(Fx → Gy)").juste);
verifier("prénexe : pas prénexe", corrigerPrenexe("∀x Fx → ∃y Gy", "po", "∀x Fx → ∃y Gy").message.includes("prénexe"));
{
  const sk = skolemiser(f("∀x∃y Rxy"));
  verifier("Skolem : ∀x∃y Rxy", ecrire(sk) === "∀x R(x, f(x))", ecrire(sk));
  verifier("Skolem : réponse avec un autre nom", corrigerSkolem("∀x∃y Rxy", "po", "∀x R(x, g(x))").juste);
  verifier("Skolem : constante au lieu de fonction", !corrigerSkolem("∀x∃y Rxy", "po", "∀x R(x, c)").juste);
  verifier("Skolem : ∃ en tête donne une constante", corrigerSkolem("∃x∀y Rxy", "po", "∀y R(c, y)").juste);
  verifier("Skolem : deux existentiels", corrigerSkolem("∀x∃y∀z∃w(Rxy ∧ Rzw)", "po", "∀x∀z(R(x, f(x)) ∧ R(z, g(x, z)))").juste);
  verifier("Skolem : mauvaise dépendance", !corrigerSkolem("∀x∃y∀z∃w(Rxy ∧ Rzw)", "po", "∀x∀z(R(x, f(x)) ∧ R(z, g(z)))").juste);
  verifier("Skolem : il reste un ∃", corrigerSkolem("∀x∃y Rxy", "po", "∀x∃y Rxy").message.includes("existentiel"));
  // ∃x Fx ∧ ∀y Gy : prénexe ∃x∀y ou ∀y∃x, deux formes de Skolem légitimes.
  verifier("Skolem : prénexe ∃∀ (constante)", corrigerSkolem("∃x Fx ∧ ∀y Gy", "po", "∀y(Fc ∧ Gy)").juste);
  verifier("Skolem : prénexe ∀∃ (fonction)", corrigerSkolem("∃x Fx ∧ ∀y Gy", "po", "∀y(F(f(y)) ∧ Gy)").juste);
  verifier("Skolem : ∀∀ dans l'autre ordre", corrigerSkolem("∀x∀y∃z Rxyz", "po", "∀y∀x R(x, y, f(y, x))").juste);
  verifier("Skolem : dépendance inventée refusée", !corrigerSkolem("∀x∃y Rxy", "po", "∀x R(x, f(a))").juste);
}

/* ---------- Le métalangage dans les textes ---------- */

const metas: [string, boolean][] = [
  ["Γ ⊨ φ", true],
  ["φ ≡ ψ", true],
  ["{p, q} ⊨ r", true],
  ["Γ ∪ {¬φ}", true],
  ["Γ, Γ' ⊢ Δ, Δ'", true],
  ["Γ₀ ⊢ Δ₀", true],
  ["∧", true],
  ["{¬, ∧}", true],
  ["p ∧ ≡ q", false],
  ["p →", false],
  ["φ := p ∧ q", true],
  ["p₁, …, pₙ ⊨ q", true],
];
for (const [s, ok] of metas) verifier(`métalangage : ${s}`, Boolean(analyserMeta(s, "prop")) === ok);
for (const [s, ok] of [["∀x", true], ["∃!y", true], ["socrate", true], ["f(x)", true], ["x", true], ["{a, b}", true], ["∀x Fx ⊨ Fa", true], ["Fa ∧", false]] as [string, boolean][])
  verifier(`métalangage (po) : ${s}`, Boolean(analyserMeta(s, "po")) === ok);
verifier("terme seul en prop : refusé", !analyserMeta("socrate", "prop"));

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
