/*
 * Les tests des exercices d'argumentation abstraite (Dung) et de logique de description ALC : extensions d'une
 * sémantique, propriétés d'un ensemble, étiquetages, acceptation ; satisfiabilité avec modèle de l'élève, subsomption,
 * extension d'un concept. Réponses justes acceptées, fausses refusées avec la bonne explication.
 */
import {
  type Cadre,
  condenserTrace,
  corrigerAcceptation,
  corrigerAlcExtension,
  corrigerAlcSat,
  corrigerAlcSubsomption,
  corrigerDung,
  corrigerEnsemble,
  corrigerEtiquetage,
  ecrireEnsemble,
  etiquetageDeBase,
  expliquerAppartenance,
  proprietesDe,
  type Modele,
  type ProprieteEnsemble,
  reponseDung,
  SEMANTIQUES,
  conceptDe,
  tboxDe,
} from "../src/lib/logique-formelle/exercices/arguments";
import { extensions } from "../src/lib/logique-formelle/semantique/argumentation";
import { verifierBlocArguments, verifierExerciceArguments } from "./verifier-arguments.mts";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const dit = (d: string[], morceau: string) => d.some((x) => x.includes(morceau));

/* ---------- Les cadres ---------- */
const CHAINE: Cadre = { arguments: ["a", "b", "c", "d"], attaques: [["a", "b"], ["b", "c"], ["c", "d"]] };
const MUTUEL: Cadre = { arguments: ["a", "b"], attaques: [["a", "b"], ["b", "a"]] };
const TRIANGLE: Cadre = { arguments: ["a", "b", "c"], attaques: [["a", "b"], ["b", "c"], ["c", "a"]] };
const SOI: Cadre = { arguments: ["a", "b"], attaques: [["a", "a"], ["a", "b"]] };
// a et b s'attaquent ; b attaque c ; c et d s'attaquent mutuellement.
const MIXTE: Cadre = { arguments: ["a", "b", "c", "d"], attaques: [["a", "b"], ["b", "a"], ["b", "c"], ["c", "d"], ["d", "c"]] };

/* ---------- Dung : les extensions ---------- */
verifier("chaîne : base {a, c}", reponseDung(CHAINE, "base") === "{a, c}");
verifier("chaîne : une seule extension complète", extensions(CHAINE, "complete").length === 1);
verifier("mutuel : extensions complètes ∅, {a}, {b}", extensions(MUTUEL, "complete").map(ecrireEnsemble).join(" ") === "∅ {a} {b}");
verifier("triangle : pas d'extension stable", reponseDung(TRIANGLE, "stable").startsWith("aucune"));

for (const [nom, c] of [["chaîne", CHAINE], ["mutuel", MUTUEL], ["triangle", TRIANGLE], ["soi", SOI], ["mixte", MIXTE]] as [string, Cadre][]) {
  for (const s of SEMANTIQUES) {
    const ex = extensions(c, s);
    if (ex.length === 0) {
      const v = corrigerDung(c, s, null);
      verifier(`${nom}/${s} : « aucune » accepté`, v.juste && v.details.length > 0, v.message);
      verifier(`${nom}/${s} : ∅ refusé quand il n'y a aucune extension`, !corrigerDung(c, s, []).juste);
    } else {
      for (const e of ex) {
        const v = corrigerDung(c, s, e);
        verifier(`${nom}/${s} : ${ecrireEnsemble(e)} accepté`, v.juste && v.details.length > 0, v.message);
      }
      verifier(`${nom}/${s} : « aucune » refusé`, !corrigerDung(c, s, null).juste);
    }
  }
}

{
  // Complète : un oubli (c est défendu par a), un conflit, un argument non défendu.
  const oubli = corrigerDung(CHAINE, "complete", ["a"]);
  verifier("complète : le défendu oublié est nommé", !oubli.juste && dit(oubli.details, "défend c") && oubli.fautifs.includes("c"), oubli.details.join("|"));
  const conflit = corrigerDung(CHAINE, "complete", ["a", "b", "c"]);
  verifier("complète : le conflit est nommé", !conflit.juste && dit(conflit.details, "a attaque b"), conflit.details.join("|"));
  const nonDef = corrigerDung(CHAINE, "complete", ["b"]);
  verifier("complète : un argument non défendu est nommé", !nonDef.juste && dit(nonDef.details, "ne défend pas b") && nonDef.fautifs.includes("b"), nonDef.details.join("|"));
  const vide = corrigerDung(CHAINE, "complete", []);
  verifier("complète : ∅ n'est pas complet car a est sans attaquant", !vide.juste && dit(vide.details, "a"), vide.details.join("|"));
  verifier("complète : une extension est acceptée parmi plusieurs", corrigerDung(MUTUEL, "complete", ["b"]).juste && corrigerDung(MUTUEL, "complete", []).juste);
}
{
  // Base : l'unique extension, avec les étapes.
  const juste = corrigerDung(CHAINE, "base", ["a", "c"]);
  verifier("base : {a, c} accepté avec étapes", juste.juste && dit(juste.details, "Étape 1"), juste.details.join("|"));
  const trop = corrigerDung(MUTUEL, "base", ["a"]);
  verifier("base : {a} est complet mais pas de base", !trop.juste && dit(trop.details, "complet, mais ce n'est pas l'extension de base"), trop.details.join("|"));
  verifier("base : ∅ pour un cadre mutuel", corrigerDung(MUTUEL, "base", []).juste);
  verifier("base : pas d'extension de base vide ici", !corrigerDung(CHAINE, "base", []).juste);
  verifier("base : cadre avec auto-attaque, ∅", corrigerDung(SOI, "base", []).juste && !corrigerDung(SOI, "base", ["b"]).juste);
}
{
  // Préférée.
  const pas = corrigerDung(MUTUEL, "preferee", []);
  verifier("préférée : ∅ admissible mais pas maximal", !pas.juste && dit(pas.details, "admissible mais pas maximal"), pas.details.join("|"));
  verifier("préférée : {a} accepté, {b} aussi", corrigerDung(MUTUEL, "preferee", ["a"]).juste && corrigerDung(MUTUEL, "preferee", ["b"]).juste);
  const nonAdm = corrigerDung(CHAINE, "preferee", ["b"]);
  verifier("préférée : un ensemble non admissible", !nonAdm.juste && dit(nonAdm.details, "ne défend pas b"));
  verifier("préférée : triangle, ∅ est l'unique", corrigerDung(TRIANGLE, "preferee", []).juste && !corrigerDung(TRIANGLE, "preferee", ["a"]).juste);
}
{
  // Stable.
  const dehors = corrigerDung(MUTUEL, "stable", []);
  verifier("stable : un argument laissé dehors", !dehors.juste && dit(dehors.details, "a n'est pas dans l'ensemble et l'ensemble ne l'attaque pas"), dehors.details.join("|"));
  const absence = corrigerDung(TRIANGLE, "stable", null);
  verifier("stable : l'absence est expliquée", absence.juste && dit(absence.details, "préférée") && absence.attendu?.startsWith("aucune") === true, absence.details.join("|"));
  const faux = corrigerDung(TRIANGLE, "stable", ["a"]);
  verifier("stable : proposer un ensemble quand il n'y en a pas", !faux.juste && dit(faux.details, "Une extension stable est forcément"), faux.details.join("|"));
  verifier("stable : le cadre mixte a des stables, « aucune » est faux", !corrigerDung(MIXTE, "stable", null).juste);
  const conflit = corrigerDung(MUTUEL, "stable", ["a", "b"]);
  verifier("stable : un conflit", !conflit.juste && dit(conflit.details, "n'est pas sans conflit"), conflit.details.join("|"));
}
{
  // Semi-stable : sur le triangle, ∅ est semi-stable (étendue maximale) ; sur le cadre mutuel, ∅ ne l'est pas.
  verifier("semi-stable : triangle, ∅", corrigerDung(TRIANGLE, "semi-stable", []).juste);
  const e = corrigerDung(MUTUEL, "semi-stable", []);
  verifier("semi-stable : ∅ n'est pas maximal en étendue", !e.juste && dit(e.details, "étendue"), e.details.join("|"));
  verifier("semi-stable : stable implique semi-stable", extensions(MIXTE, "stable").every((x) => corrigerDung(MIXTE, "semi-stable", x).juste));
  verifier("semi-stable : toute stable est préférée", extensions(MIXTE, "stable").every((x) => corrigerDung(MIXTE, "preferee", x).juste));
}
verifier("argument inconnu levé", (() => { try { corrigerDung(CHAINE, "complete", ["z"]); return false; } catch { return true; } })());

/* ---------- Propriétés d'un ensemble ---------- */
const P = (c: Cadre, e: string[]) => proprietesDe(c, e).join(",");
verifier("ensemble : {a, c} dans la chaîne a les cinq", P(CHAINE, ["a", "c"]) === "sans-conflit,admissible,complet,prefere,stable", P(CHAINE, ["a", "c"]));
verifier("ensemble : {a} admissible sans être complet", P(CHAINE, ["a"]) === "sans-conflit,admissible");
verifier("ensemble : {b} seulement sans conflit", P(CHAINE, ["b"]) === "sans-conflit");
verifier("ensemble : {a, b} aucune", P(CHAINE, ["a", "b"]) === "");
verifier("ensemble : ∅ complet dans un cadre mutuel", P(MUTUEL, []) === "sans-conflit,admissible,complet");
verifier("ensemble : {a} stable dans un cadre mutuel", P(MUTUEL, ["a"]) === "sans-conflit,admissible,complet,prefere,stable");
verifier("ensemble : ∅ préféré dans le triangle", P(TRIANGLE, []) === "sans-conflit,admissible,complet,prefere");
verifier("ensemble : {a} dans le cadre à auto-attaque", P(SOI, ["a"]) === "");
{
  const tous = new Set<ProprieteEnsemble>(["sans-conflit", "admissible", "complet", "prefere", "stable"]);
  const v = corrigerEnsemble(CHAINE, ["a", "c"], tous);
  verifier("ensemble : les cinq acceptées", v.juste && v.details.length === 5, v.message);
  const w = corrigerEnsemble(CHAINE, ["b"], tous);
  verifier("ensemble : coché à tort, avec explication", !w.juste && w.erreurs.join() === "admissible,complet,prefere,stable" && dit(w.details, "ne défend pas b") && w.message.includes("coché à tort"), w.message + w.details.join("|"));
  const x = corrigerEnsemble(CHAINE, ["a"], new Set<ProprieteEnsemble>(["sans-conflit"]));
  verifier("ensemble : un oubli (admissible)", !x.juste && x.erreurs.join() === "admissible" && x.message.includes("oublié"), x.message);
  verifier("ensemble : aucune cochée, aucune vraie", corrigerEnsemble(CHAINE, ["a", "b"], new Set()).juste);
  const y = corrigerEnsemble(MUTUEL, [], new Set<ProprieteEnsemble>(["sans-conflit", "admissible", "complet", "prefere"]));
  verifier("ensemble : ∅ n'est pas préféré dans un cadre mutuel", !y.juste && y.erreurs.join() === "prefere" && dit(y.details, "pas maximal"), y.details.join("|"));
  const z = corrigerEnsemble(MUTUEL, ["a"], new Set<ProprieteEnsemble>(["sans-conflit", "admissible", "complet", "prefere"]));
  verifier("ensemble : stable oublié", !z.juste && z.erreurs.join() === "stable");
}

/* ---------- Étiquetages ---------- */
{
  const base = etiquetageDeBase(CHAINE);
  verifier("étiquetage de base de la chaîne", base.a === "in" && base.b === "out" && base.c === "in" && base.d === "out");
  verifier("étiquetage de base juste", corrigerEtiquetage(CHAINE, base, "base").juste);
  const faux = corrigerEtiquetage(CHAINE, { a: "in", b: "out", c: "undec", d: "out" }, "base");
  verifier("étiquetage de base : c mal étiqueté, expliqué", !faux.juste && faux.erreurs.join() === "c" && dit(faux.details, "c est in : tous ses attaquants (b) sont out"), faux.details.join("|"));
  const sans = corrigerEtiquetage(CHAINE, { a: "in" }, "base");
  verifier("étiquetage : il manque des étiquettes", !sans.juste && sans.erreurs.join() === "b,c,d");
  const mut = corrigerEtiquetage(MUTUEL, { a: "in", b: "out" }, "base");
  verifier("base : un étiquetage complet mais pas de base est signalé", !mut.juste && dit(mut.details, "cohérent (complet)"), mut.details.join("|"));
  verifier("base : tout undec dans un cadre mutuel", corrigerEtiquetage(MUTUEL, { a: "undec", b: "undec" }, "base").juste);
  // Complet.
  verifier("complet : a in, b out", corrigerEtiquetage(MUTUEL, { a: "in", b: "out" }).juste);
  verifier("complet : b in, a out", corrigerEtiquetage(MUTUEL, { a: "out", b: "in" }).juste);
  verifier("complet : tout undec", corrigerEtiquetage(MUTUEL, { a: "undec", b: "undec" }).juste);
  const deux = corrigerEtiquetage(MUTUEL, { a: "in", b: "in" });
  verifier("complet : deux in qui s'attaquent", !deux.juste && deux.erreurs.length > 0 && dit(deux.details, "ne peut pas être in"), deux.details.join("|"));
  const hors = corrigerEtiquetage(MUTUEL, { a: "out", b: "out" });
  verifier("complet : out sans attaquant in", !hors.juste && dit(hors.details, "ne peut pas être out"), hors.details.join("|"));
  verifier("complet : triangle, tout undec", corrigerEtiquetage(TRIANGLE, { a: "undec", b: "undec", c: "undec" }).juste);
  verifier("complet : triangle, a in refusé", !corrigerEtiquetage(TRIANGLE, { a: "in", b: "out", c: "undec" }).juste);
  verifier("complet : l'auto-attaque est undec", corrigerEtiquetage(SOI, { a: "undec", b: "undec" }).juste);
}

/* ---------- Acceptation ---------- */
{
  const v = corrigerAcceptation(MUTUEL, "a", "complete", "credule", true);
  verifier("acceptation crédule : a dans une complète", v.juste && dit(v.details, "une extension suffit"));
  const w = corrigerAcceptation(MUTUEL, "a", "complete", "sceptique", true);
  verifier("acceptation sceptique : a n'est pas dans ∅", !w.juste && dit(w.details, "manque à"), w.details.join("|"));
  verifier("acceptation sceptique refusée acceptée", corrigerAcceptation(MUTUEL, "a", "complete", "sceptique", false).juste);
  verifier("acceptation sceptique préférée : ni a ni b", corrigerAcceptation(MUTUEL, "a", "preferee", "sceptique", false).juste && corrigerAcceptation(MUTUEL, "a", "preferee", "credule", true).juste);
  const vac = corrigerAcceptation(TRIANGLE, "a", "stable", "sceptique", true);
  verifier("acceptation sceptique stable sans extension : vacuité", vac.juste && dit(vac.details, "vacuité"), vac.details.join("|"));
  const vac2 = corrigerAcceptation(TRIANGLE, "a", "stable", "credule", false);
  verifier("acceptation crédule stable sans extension : non", vac2.juste);
  verifier("acceptation base : c dans la chaîne (les deux modes)", corrigerAcceptation(CHAINE, "c", "base", "sceptique", true).juste && corrigerAcceptation(CHAINE, "c", "base", "credule", true).juste);
  verifier("acceptation base : d refusé", corrigerAcceptation(CHAINE, "d", "base", "credule", false).juste);
  verifier("acceptation : mixte, c sceptique stable ?", corrigerAcceptation(MIXTE, "c", "stable", "sceptique", extensions(MIXTE, "stable").every((e) => e.includes("c"))).juste);
}

/* ---------- ALC : satisfiabilité ---------- */
{
  const insat = corrigerAlcSat("A ⊓ ¬A", undefined, { satisfiable: false });
  verifier("sat : A ⊓ ¬A insatisfiable accepté, avec clash", insat.juste && dit(insat.details, "Clash"), insat.details.join("|"));
  const faux = corrigerAlcSat("A ⊓ ¬A", undefined, { satisfiable: true });
  verifier("sat : dire satisfiable à tort", !faux.juste && dit(faux.details, "Clash"));
  const oui = corrigerAlcSat("A ⊓ ∃r.B", undefined, { satisfiable: true });
  verifier("sat : satisfiable sans modèle accepté", oui.juste && dit(oui.details, "Un modèle"), oui.details.join("|"));
  const non = corrigerAlcSat("A ⊓ ∃r.B", undefined, { satisfiable: false });
  verifier("sat : dire insatisfiable à tort donne un témoin", !non.juste && dit(non.details, "Un modèle"));
  const bon: Modele = { domaine: ["d1", "d2"], concepts: { A: ["d1"], B: ["d2"] }, roles: { r: [["d1", "d2"]] } };
  verifier("sat : modèle de l'élève juste", corrigerAlcSat("A ⊓ ∃r.B", undefined, { satisfiable: true, modele: bon, individu: "d1" }).juste);
  const sansRole: Modele = { domaine: ["d1", "d2"], concepts: { A: ["d1"], B: ["d2"] }, roles: { r: [] } };
  const m1 = corrigerAlcSat("A ⊓ ∃r.B", undefined, { satisfiable: true, modele: sansRole, individu: "d1" });
  verifier("sat : modèle sans successeur refusé", !m1.juste && dit(m1.details, "aucun successeur par r"), m1.details.join("|"));
  const m2 = corrigerAlcSat("A ⊓ ∃r.B", undefined, { satisfiable: true, modele: bon, individu: "d2" });
  verifier("sat : mauvais individu visé refusé", !m2.juste && dit(m2.details, "d2 n'est pas dans"), m2.details.join("|"));
  const m3 = corrigerAlcSat("A ⊓ ∃r.B", undefined, { satisfiable: true, modele: { domaine: ["d1"], concepts: { A: ["d9"] }, roles: {} }, individu: "d1" });
  verifier("sat : modèle mal formé refusé", !m3.juste && dit(m3.details, "n'est pas dans le domaine"));
  verifier("sat : ∀r.A ⊓ ∃r.¬A insatisfiable", corrigerAlcSat("∀r.A ⊓ ∃r.¬A", undefined, { satisfiable: false }).juste);
  verifier("sat : ∃r.⊥ insatisfiable", corrigerAlcSat("∃r.⊥", undefined, { satisfiable: false }).juste);
  verifier("sat : ∀r.⊥ satisfiable", corrigerAlcSat("∀r.⊥", undefined, { satisfiable: true }).juste);
  verifier("sat : (A ⊔ B) ⊓ ¬A ⊓ ¬B insatisfiable", corrigerAlcSat("(A ⊔ B) ⊓ ¬A ⊓ ¬B", undefined, { satisfiable: false }).juste);
  // Avec TBox.
  const tbox = ["Mère ≡ Femme ⊓ ∃aEnfant.Personne"];
  verifier("sat TBox : Mère ⊓ ¬Femme insatisfiable", corrigerAlcSat("Mère ⊓ ¬Femme", tbox, { satisfiable: false }).juste);
  const dep = corrigerAlcSat("Mère ⊓ ¬Femme", tbox, { satisfiable: true });
  verifier("sat TBox : la définition dépliée est montrée", !dep.juste && dit(dep.details, "remplacés par leur définition"), dep.details.join("|"));
  const ignore: Modele = { domaine: ["d1"], concepts: { Mère: ["d1"], Femme: ["d1"] }, roles: {} };
  const t1 = corrigerAlcSat("Mère", tbox, { satisfiable: true, modele: ignore, individu: "d1" });
  verifier("sat TBox : un modèle qui viole la TBox refusé", !t1.juste && t1.message.includes("TBox"), t1.message + t1.details.join("|"));
  const ok: Modele = { domaine: ["d1", "d2"], concepts: { Mère: ["d1"], Femme: ["d1"], Personne: ["d2"] }, roles: { aEnfant: [["d1", "d2"]] } };
  verifier("sat TBox : un modèle qui la respecte accepté", corrigerAlcSat("Mère", tbox, { satisfiable: true, modele: ok, individu: "d1" }).juste);
}

/* ---------- ALC : subsomption ---------- */
{
  const cas: [string, string, boolean][] = [
    ["A ⊓ B", "A", true],
    ["A", "A ⊓ B", false],
    ["A", "A ⊔ B", true],
    ["A ⊔ B", "A", false],
    ["∃r.(A ⊓ B)", "∃r.A", true],
    ["∃r.A ⊓ ∃r.B", "∃r.(A ⊓ B)", false],
    ["∀r.A ⊓ ∀r.B", "∀r.(A ⊓ B)", true],
    ["∃r.A ⊔ ∃r.B", "∃r.(A ⊔ B)", true],
    ["∃r.(A ⊔ B)", "∃r.A", false],
    ["¬(A ⊓ B)", "¬A ⊔ ¬B", true],
    ["∀r.A", "∃r.A", false],
    ["⊥", "A", true],
    ["A", "⊤", true],
    ["⊤", "A", false],
    ["∃r.A ⊓ ∀r.¬A", "⊥", true],
  ];
  for (const [c, d, v] of cas) {
    const r = corrigerAlcSubsomption(c, d, undefined, v);
    verifier(`subsomption ${c} ⊑ ${d} : ${v}`, r.juste && r.details.length > 0, r.message);
    verifier(`subsomption ${c} ⊑ ${d} : réponse inverse refusée`, !corrigerAlcSubsomption(c, d, undefined, !v).juste);
  }
  const faux = corrigerAlcSubsomption("A", "A ⊓ B", undefined, true);
  verifier("subsomption fausse : le contre-modèle est donné", !faux.juste && dit(faux.details, "Contre-modèle") && dit(faux.details, "mais pas dans"), faux.details.join("|"));
  const vraie = corrigerAlcSubsomption("A ⊓ B", "A", undefined, false);
  verifier("subsomption vraie : l'insatisfiabilité de C ⊓ ¬D est expliquée", !vraie.juste && dit(vraie.details, "Clash") && dit(vraie.details, "insatisfiable"), vraie.details.join("|"));
  const tbox = ["Mère ≡ Femme ⊓ ∃aEnfant.Personne", "Femme ⊑ Personne"];
  verifier("subsomption avec TBox : Mère ⊑ Femme", corrigerAlcSubsomption("Mère", "Femme", tbox, true).juste);
  verifier("subsomption avec TBox : Mère ⊑ Personne", corrigerAlcSubsomption("Mère", "Personne", tbox, true).juste);
  verifier("subsomption avec TBox : Femme ⊑ Mère est fausse", corrigerAlcSubsomption("Femme", "Mère", tbox, false).juste);
  verifier("subsomption avec TBox : Personne ⊑ Femme est fausse", corrigerAlcSubsomption("Personne", "Femme", tbox, false).juste);
}

/* ---------- ALC : extension d'un concept dans un modèle ---------- */
{
  const M: Modele = { domaine: ["x", "y", "z"], concepts: { Humain: ["x", "y", "z"], Médecin: ["y"] }, roles: { aEnfant: [["x", "y"]] } };
  const ok = corrigerAlcExtension(M, "∃aEnfant.Médecin", new Set(["x"]));
  verifier("extension : ∃aEnfant.Médecin = {x}", ok.juste && ok.attendu === "{x}" && ok.details.length > 0, ok.message);
  verifier("extension : ∀aEnfant.Médecin = tous", corrigerAlcExtension(M, "∀aEnfant.Médecin", new Set(["x", "y", "z"])).juste);
  verifier("extension : ¬Médecin = {x, z}", corrigerAlcExtension(M, "¬Médecin", new Set(["x", "z"])).juste);
  verifier("extension : Humain ⊓ ¬∃aEnfant.⊤ = {y, z}", corrigerAlcExtension(M, "Humain ⊓ ¬∃aEnfant.⊤", new Set(["y", "z"])).juste);
  verifier("extension : ⊥ vide", corrigerAlcExtension(M, "⊥", new Set()).juste);
  const faux = corrigerAlcExtension(M, "∀aEnfant.Médecin", new Set(["x", "y"]));
  verifier("extension : un oubli signalé et expliqué", !faux.juste && faux.erreurs.join() === "z" && dit(faux.details, "z est dans"), faux.details.join("|"));
  const trop = corrigerAlcExtension(M, "∃aEnfant.Médecin", new Set(["x", "y"]));
  verifier("extension : un individu en trop expliqué", !trop.juste && trop.erreurs.join() === "y" && dit(trop.details, "aucun successeur par aEnfant"), trop.details.join("|"));
  verifier("extension : explication ∀ avec contre-exemple", dit(expliquerAppartenance(conceptDe("∀aEnfant.¬Médecin"), M, "x"), "n'est pas dans"), expliquerAppartenance(conceptDe("∀aEnfant.¬Médecin"), M, "x").join("|"));
  verifier("trace condensée sans doublons", new Set(condenserTrace(["a", "a", "b"])).size === 2 && condenserTrace(Array.from({ length: 30 }, (_, i) => `l${i}`), 6).length === 7);
  verifier("TBox acyclique lue", tboxDe(["A ≡ B ⊓ C"]).length === 1);
}

/* ---------- Les vérificateurs ---------- */
{
  const erreurs: string[] = [];
  const err = (ou: string, m: string) => erreurs.push(`${ou}: ${m}`);
  const bons = [
    { type: "dung", cadre: CHAINE, semantique: "base" },
    { type: "dung", cadre: TRIANGLE, semantique: "stable" },
    { type: "ensemble", cadre: CHAINE, ensemble: ["a", "c"] },
    { type: "etiquetage", cadre: CHAINE, semantique: "base" },
    { type: "etiquetage", cadre: MUTUEL },
    { type: "acceptation", cadre: MUTUEL, argument: "a", semantique: "complete", mode: "credule" },
    { type: "alc-sat", concept: "A ⊓ ∃r.B" },
    { type: "alc-sat", concept: "Mère", tbox: ["Mère ≡ Femme ⊓ ∃aEnfant.Personne"] },
    { type: "alc-subsomption", c: "A ⊓ B", d: "A" },
    { type: "alc-extension", modele: { domaine: ["x"], concepts: { A: ["x"] }, roles: {} }, concept: "A" },
  ];
  for (const b of bons) verifier(`vérificateur : ${b.type} correct`, verifierExerciceArguments("t", b, "prop", err) === true);
  verifier("vérificateur : aucun faux positif", erreurs.length === 0, erreurs.join(" ; "));
  const mauvais = [
    { type: "dung", cadre: { arguments: ["a"], attaques: [["a", "z"]] }, semantique: "base" },
    { type: "dung", cadre: CHAINE, semantique: "inconnue" },
    { type: "ensemble", cadre: CHAINE, ensemble: ["z"] },
    { type: "ensemble", cadre: CHAINE, ensemble: ["a", "a"] },
    { type: "etiquetage", cadre: CHAINE, semantique: "preferee" },
    { type: "acceptation", cadre: CHAINE, argument: "z", semantique: "base", mode: "credule" },
    { type: "acceptation", cadre: CHAINE, argument: "a", semantique: "base", mode: "autre" },
    { type: "alc-sat", concept: "A ⊓" },
    { type: "alc-sat", concept: "A", tbox: ["A ≡ B", "B ≡ A"] },
    { type: "alc-subsomption", c: "A", d: "(" },
    { type: "alc-extension", modele: { domaine: [], concepts: {}, roles: {} }, concept: "A" },
  ];
  for (const b of mauvais) {
    const n = erreurs.length;
    verifierExerciceArguments("t", b, "prop", err);
    verifier(`vérificateur : défaut repéré (${JSON.stringify(b).slice(0, 60)})`, erreurs.length > n);
  }
  verifier("vérificateur : un type étranger n'est pas le sien", verifierExerciceArguments("t", { type: "table" }, "prop", err) === false && verifierBlocArguments("t", { b: "p" }, "prop", err) === false);
  const n = erreurs.length;
  verifier("bloc dung correct", verifierBlocArguments("t", { b: "dung", cadre: MIXTE, semantiques: ["complete", "stable"] }, "prop", err) === true && erreurs.length === n);
  verifier("bloc alc correct", verifierBlocArguments("t", { b: "alc", modele: { domaine: ["x", "y"], concepts: { A: ["x"] }, roles: { r: [["x", "y"]] } }, concepts: ["∃r.⊤", "A ⊔ ¬A"] }, "prop", err) === true && erreurs.length === n);
  verifierBlocArguments("t", { b: "alc", modele: { domaine: ["x"], concepts: {}, roles: {} }, concepts: ["A ⊓"] }, "prop", err);
  verifierBlocArguments("t", { b: "dung", cadre: { arguments: [], attaques: [] } }, "prop", err);
  verifier("bloc : défauts repérés", erreurs.length === n + 2);
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
