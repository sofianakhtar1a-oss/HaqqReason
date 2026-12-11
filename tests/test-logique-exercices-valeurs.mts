/*
 * Les tests des exercices « valeurs » : table dans une matrice, valeur, tautologie, conséquence, degré flou, forcing,
 * prouvabilité intuitionniste avec contre-modèle de l'élève ; et les vérificateurs de contenu.
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import {
  corrigerConsequenceN,
  corrigerFloue,
  corrigerForce,
  corrigerProuvableInt,
  corrigerTableN,
  corrigerTautologieN,
  corrigerValeurN,
  expliquerForce,
  lireDegre,
  matriceDe,
  solutionProuvableInt,
  tableAttendueN,
  texteDegre,
  versModeleInt,
} from "../src/lib/logique-formelle/exercices/valeurs";
import { verifierBlocValeurs, verifierExerciceValeurs } from "./verifier-valeurs.mts";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const texte = (v: { message: string; details: string[] }) => [v.message, ...v.details].join(" ");

/* ---------- Matrices ---------- */
verifier("matriceDe : L3 et L5", matriceDe("L3").valeurs.length === 3 && matriceDe("L5").valeurs.join() === "1,3/4,½,1/4,0");
verifier("matriceDe : inconnue refusée", (() => { try { matriceDe("Z9"); return false; } catch { return true; } })());
verifier("matriceDe : L4 a quatre valeurs", matriceDe("L4").valeurs.length === 4);

/* ---------- table-n ---------- */
{
  const e = { type: "table-n" as const, matrice: "L3", formules: ["p → q"] };
  const t = tableAttendueN(e);
  const juste = t.lignes.map((l) => l.valeurs.slice(2));
  verifier("table-n : 9 lignes", t.lignes.length === 9);
  verifier("table-n : table juste acceptée", corrigerTableN(e, juste).verdict.juste);
  const mauvaise = juste.map((l) => [...l]);
  mauvaise[1][0] = "0"; // p = 1, q = ½ : ½, pas 0
  const r = corrigerTableN(e, mauvaise);
  verifier("table-n : une case fausse refusée", !r.verdict.juste && r.erreurs[1][0] && r.erreurs.flat().filter(Boolean).length === 1);
  verifier("table-n : la raison cite la règle de Łukasiewicz", texte(r.verdict).includes("min(1, 1 − a + b)") && texte(r.verdict).includes("Ligne 2"));
  verifier("table-n : la case vide est signalée", texte(corrigerTableN(e, juste.map((l) => l.map(() => null))).verdict).includes("vide"));
  const e2 = { type: "table-n" as const, matrice: "K3", formules: ["¬p ∨ q"], colonnes: "toutes" as const };
  const t2 = tableAttendueN(e2);
  verifier("table-n : colonnes « toutes » ajoutent ¬p", t2.colonnes.length === 4);
  verifier("table-n : K3 juste", corrigerTableN(e2, t2.lignes.map((l) => l.valeurs.slice(2))).verdict.juste);
  const e3 = { type: "table-n" as const, matrice: "FDE", formules: ["p ∧ q"] };
  verifier("table-n : FDE à 16 lignes", tableAttendueN(e3).lignes.length === 16);
  const e4 = { type: "table-n" as const, matrice: "L4", formules: ["¬p"] };
  verifier("table-n : L4 ¬p", corrigerTableN(e4, tableAttendueN(e4).lignes.map((l) => l.valeurs.slice(1))).verdict.juste);
}

/* ---------- valeur-n ---------- */
{
  const e = { type: "valeur-n" as const, matrice: "L3", formule: "p → q", valuation: { p: "1", q: "½" } };
  verifier("valeur-n : ½ juste", corrigerValeurN(e, "½").juste);
  const m = corrigerValeurN(e, "1");
  verifier("valeur-n : 1 refusée avec explication pas à pas", !m.juste && m.message.includes("½") && m.details.some((x) => x.includes("p → q vaut ½")));
  verifier("valeur-n : dit si la valeur est désignée", m.details.some((x) => x.includes("non désignée")));
  const lp = { type: "valeur-n" as const, matrice: "LP", formule: "p ∧ ¬p", valuation: { p: "B" } };
  verifier("valeur-n : LP, p ∧ ¬p = B", corrigerValeurN(lp, "B").juste && !corrigerValeurN(lp, "F").juste);
  const b3 = { type: "valeur-n" as const, matrice: "B3", formule: "p ∨ q", valuation: { p: "V", q: "A" } };
  verifier("valeur-n : B3, A contamine", corrigerValeurN(b3, "A").juste && texte(corrigerValeurN(b3, "V")).includes("A"));
  const fde = { type: "valeur-n" as const, matrice: "FDE", formule: "p ∨ q", valuation: { p: "B", q: "N" } };
  verifier("valeur-n : FDE B ∨ N = V", corrigerValeurN(fde, "V").juste);
  const g3 = { type: "valeur-n" as const, matrice: "G3", formule: "¬p", valuation: { p: "½" } };
  verifier("valeur-n : G3 ¬½ = 0", corrigerValeurN(g3, "0").juste && texte(corrigerValeurN(g3, "½")).includes("Gödel"));
}

/* ---------- tautologie-n ---------- */
{
  const tiers = { type: "tautologie-n" as const, matrice: "L3", formule: "p ∨ ¬p" };
  verifier("tautologie-n : tiers exclu pas tautologie de L3 (non)", corrigerTautologieN(tiers, { tautologie: false, valuation: { p: "½" } }).juste);
  verifier("tautologie-n : « tautologie » refusé avec contre-valuation", (() => { const v = corrigerTautologieN(tiers, { tautologie: true }); return !v.juste && texte(v).includes("p = ½"); })());
  verifier("tautologie-n : « non » sans valuation accepté", corrigerTautologieN(tiers, { tautologie: false }).juste);
  const mauvaise = corrigerTautologieN(tiers, { tautologie: false, valuation: { p: "1" } });
  verifier("tautologie-n : mauvaise valuation expliquée", !mauvaise.juste && texte(mauvaise).includes("désignée") && texte(mauvaise).includes("p = ½"));
  const id = { type: "tautologie-n" as const, matrice: "L3", formule: "p → p" };
  verifier("tautologie-n : p → p tautologie de L3", corrigerTautologieN(id, { tautologie: true }).juste && !corrigerTautologieN(id, { tautologie: false, valuation: { p: "½" } }).juste);
  verifier("tautologie-n : la mention du nombre de valuations", texte(corrigerTautologieN(id, { tautologie: true })).includes("3 valuations"));
  const lp = { type: "tautologie-n" as const, matrice: "LP", formule: "p ∨ ¬p" };
  verifier("tautologie-n : LP valide le tiers exclu", corrigerTautologieN(lp, { tautologie: true }).juste);
  const k3 = { type: "tautologie-n" as const, matrice: "K3", formule: "p → p" };
  verifier("tautologie-n : K3 n'a pas p → p", corrigerTautologieN(k3, { tautologie: false, valuation: { p: "½" } }).juste);
  const b3 = { type: "tautologie-n" as const, matrice: "B3", formule: "p → p" };
  verifier("tautologie-n : B3 n'a aucune tautologie", corrigerTautologieN(b3, { tautologie: false, valuation: { p: "A" } }).juste);
  const l5 = { type: "tautologie-n" as const, matrice: "L5", formule: "p → (q → p)" };
  verifier("tautologie-n : L5 valide p → (q → p)", corrigerTautologieN(l5, { tautologie: true }).juste);
}

/* ---------- consequence-n ---------- */
{
  const mp = { type: "consequence-n" as const, matrice: "L3", premisses: ["p", "p → q"], conclusion: "q" };
  verifier("consequence-n : modus ponens valide dans Ł3", corrigerConsequenceN(mp, { valide: true }).juste && !corrigerConsequenceN(mp, { valide: false }).juste);
  const mp2 = { type: "consequence-n" as const, matrice: "K3", premisses: ["p", "¬p ∨ q"], conclusion: "q" };
  verifier("consequence-n : modus ponens valide dans K3", corrigerConsequenceN(mp2, { valide: true }).juste);
  const mpLP = { type: "consequence-n" as const, matrice: "LP", premisses: ["p", "¬p ∨ q"], conclusion: "q" };
  const lp = corrigerConsequenceN(mpLP, { valide: true });
  verifier("consequence-n : le modus ponens échoue dans LP", !lp.juste && texte(lp).includes("p = B"));
  verifier("consequence-n : contre-exemple correct accepté", corrigerConsequenceN(mpLP, { valide: false, contreExemple: { p: "B", q: "F" } }).juste);
  const mauv1 = corrigerConsequenceN(mpLP, { valide: false, contreExemple: { p: "F", q: "F" } });
  verifier("consequence-n : prémisse non désignée signalée", !mauv1.juste && texte(mauv1).includes("prémisse"));
  const mauv2 = corrigerConsequenceN(mpLP, { valide: false, contreExemple: { p: "V", q: "V" } });
  verifier("consequence-n : conclusion désignée signalée", !mauv2.juste && texte(mauv2).includes("conclusion") && texte(mauv2).includes("désignée"));
  const expl = { type: "consequence-n" as const, matrice: "LP", premisses: ["p ∧ ¬p"], conclusion: "q" };
  verifier("consequence-n : explosion échoue dans LP", !corrigerConsequenceN(expl, { valide: true }).juste);
  const expl2 = { ...expl, matrice: "K3" };
  verifier("consequence-n : explosion valide dans K3 (p ∧ ¬p jamais désignée)", corrigerConsequenceN(expl2, { valide: true }).juste);
  const fde = { type: "consequence-n" as const, matrice: "FDE", premisses: ["p ∧ q"], conclusion: "p" };
  verifier("consequence-n : FDE valide ∧-élimination", corrigerConsequenceN(fde, { valide: true }).juste);
}

/* ---------- floue ---------- */
{
  verifier("lireDegre : formats", lireDegre("0,25") === 0.25 && lireDegre("0.25") === 0.25 && lireDegre("1/4") === 0.25 && lireDegre(" 25 % ") === 0.25 && lireDegre("1") === 1 && lireDegre(".5") === 0.5);
  verifier("lireDegre : illisible", lireDegre("abc") === null && lireDegre("1/0") === null && lireDegre("") === null && lireDegre("-0,3") === null);
  verifier("texteDegre", texteDegre("1/4") === "0,25" && texteDegre("1") === "1" && texteDegre("1/3") === "1/3 ≈ 0,333" && texteDegre("3/10") === "0,3");
  const e = { type: "floue" as const, tnorme: "lukasiewicz" as const, formule: "p → q", valuation: { p: 0.8, q: 0.3 }, l: "floue" as const };
  verifier("floue : 0,5 juste", corrigerFloue(e, "0,5").juste && corrigerFloue(e, "1/2").juste && corrigerFloue(e, "0.5").juste);
  verifier("floue : tolérance 0,005", corrigerFloue(e, "0,504").juste && !corrigerFloue(e, "0,51").juste);
  const m = corrigerFloue(e, "0,3");
  verifier("floue : fausse expliquée", !m.juste && m.details.some((x) => x.includes("min(1, 1 − a + b)")) && m.attendu === "0,5");
  verifier("floue : illisible expliqué", corrigerFloue(e, "beaucoup").message.includes("0,25"));
  verifier("floue : hors de [0, 1]", !corrigerFloue(e, "3/2").juste && corrigerFloue(e, "3/2").message.includes("entre 0 et 1"));
  const g = { ...e, tnorme: "godel" as const };
  verifier("floue : Gödel 0,8 → 0,3 = 0,3", corrigerFloue(g, "0,3").juste && corrigerFloue(g, "3/10").juste);
  const p = { ...e, tnorme: "produit" as const };
  verifier("floue : produit 0,8 → 0,3 = 3/8 = 0,375", corrigerFloue(p, "0,375").juste && corrigerFloue(p, "3/8").juste && texte(corrigerFloue(p, "0")).includes("b / a"));
  const t = { type: "floue" as const, tnorme: "produit" as const, formule: "p ⊗ q", valuation: { p: 0.5, q: 0.4 }, l: "floue" as const };
  verifier("floue : ⊗ produit", corrigerFloue(t, "0,2").juste);
  const fr = { type: "floue" as const, tnorme: "produit" as const, formule: "p → q", valuation: { p: 0.6, q: 0.2 }, l: "floue" as const };
  verifier("floue : 1/3 accepté pour 0,3333", corrigerFloue(fr, "1/3").juste && corrigerFloue(fr, "0,33").juste && texte(corrigerFloue(fr, "0")).includes("1/3 ≈ 0,333"));
  const n = { type: "floue" as const, tnorme: "godel" as const, formule: "¬p", valuation: { p: 0.1 }, l: "floue" as const };
  verifier("floue : ¬ de Gödel", corrigerFloue(n, "0").juste);
}

/* ---------- force ---------- */
const M1 = { mondes: ["a", "b", "c"], ordre: [["a", "b"], ["b", "c"]] as [string, string][], valuation: { p: ["c"], q: ["b", "c"] } };
{
  const cas: [string, string, boolean][] = [
    ["p", "a", false], ["p", "c", true], ["¬p", "a", false], ["¬p", "c", false], ["¬¬p", "a", true], ["p ∨ ¬p", "a", false], ["p ∨ ¬p", "c", true],
    ["p → q", "a", true], ["q → p", "a", false], ["q → p", "b", false], ["p ↔ q", "b", false], ["p ∧ q", "b", false], ["p ∧ q", "c", true], ["⊥", "c", false], ["⊤", "a", true],
  ];
  for (const [s, w, v] of cas) {
    const e = { type: "force" as const, modele: M1, formule: s, monde: w };
    const c = corrigerForce(e, v);
    verifier(`force : ${s} en ${w}`, c.juste && c.details.length > 0, c.message);
    verifier(`force (contraire) : ${s} en ${w}`, !corrigerForce(e, !v).juste);
  }
  const e = { type: "force" as const, modele: M1, formule: "p ∨ ¬p", monde: "a" };
  const x = texte(corrigerForce(e, true));
  verifier("force : le tiers exclu expliqué (ni p ni ¬p)", x.includes("ne force ni p ni ¬p") && x.includes("c"));
  verifier("force : la négation donne son témoin", texte(corrigerForce({ ...e, formule: "¬p" }, true)).includes("le monde c, qui prolonge a, force p"));
  verifier("force : l'implication donne son témoin", texte(corrigerForce({ ...e, formule: "q → p" }, true)).includes("b"));
  verifier("force : l'implication vraie liste les mondes", expliquerForce(versModeleInt(M1), "a", f("p → q"), 1)[0].includes("a, b, c"));
  verifier("force : verdict « attendu »", corrigerForce(e, true).attendu === "Pas forcée");
}

/* ---------- prouvable-int ---------- */
{
  const p = { type: "prouvable-int" as const, formule: "p → (q → p)" };
  verifier("prouvable-int : prouvable accepté", corrigerProuvableInt(p, { prouvable: true }).juste);
  const faux = corrigerProuvableInt(p, { prouvable: false });
  verifier("prouvable-int : « pas prouvable » refusé", !faux.juste && texte(faux).includes("G4ip"));
  const tiers = { type: "prouvable-int" as const, formule: "p ∨ ¬p" };
  const a = corrigerProuvableInt(tiers, { prouvable: true });
  verifier("prouvable-int : tiers exclu, « prouvable » refusé avec contre-modèle", !a.juste && texte(a).includes("contre-modèle"));
  const bon = { mondes: ["w1", "w2"], ordre: [["w1", "w2"]] as [string, string][], valuation: { p: ["w2"] } };
  verifier("prouvable-int : contre-modèle de l'élève accepté", corrigerProuvableInt(tiers, { prouvable: false, modele: versModeleInt(bon), monde: "w1" }).juste);
  const mauvais = corrigerProuvableInt(tiers, { prouvable: false, modele: versModeleInt(bon), monde: "w2" });
  verifier("prouvable-int : mauvais monde expliqué", !mauvais.juste && texte(mauvais).includes("w2 force"));
  const nonMono = { mondes: ["w1", "w2"], ordre: [["w1", "w2"]] as [string, string][], valuation: { p: ["w1"] } };
  const nm = corrigerProuvableInt(tiers, { prouvable: false, modele: versModeleInt(nonMono), monde: "w1" });
  verifier("prouvable-int : monotonie violée expliquée", !nm.juste && texte(nm).includes("monotone") && texte(nm).includes("Ajoute p en w2"));
  const sansFleche = { mondes: ["w1", "w2"], ordre: [] as [string, string][], valuation: { p: ["w2"] } };
  verifier("prouvable-int : sans flèche, w1 force p ∨ ¬p ? non : ¬p vrai en w1", !corrigerProuvableInt(tiers, { prouvable: false, modele: versModeleInt(sansFleche), monde: "w1" }).juste);
  verifier("prouvable-int : transitivité automatique", (() => {
    const dn = { type: "prouvable-int" as const, formule: "¬¬p → p" };
    const m = { mondes: ["w1", "w2", "w3"], ordre: [["w1", "w2"], ["w2", "w3"]] as [string, string][], valuation: { p: ["w3"] } };
    return corrigerProuvableInt(dn, { prouvable: false, modele: versModeleInt(m), monde: "w1" }).juste;
  })());
  const peirce = { type: "prouvable-int" as const, formule: "((p → q) → p) → p" };
  const s = solutionProuvableInt(peirce);
  verifier("prouvable-int : la loi de Peirce a un contre-modèle", !s.prouvable);
  const dn = solutionProuvableInt({ type: "prouvable-int", formule: "p → ¬¬p" });
  verifier("prouvable-int : la solution d'un prouvable est une preuve", dn.prouvable && dn.preuve.includes("⊢"));
  verifier("prouvable-int : la réponse sans modèle est acceptée (non prouvable)", corrigerProuvableInt(tiers, { prouvable: false }).juste);
}

/* ---------- Les vérificateurs ---------- */
function erreursDe(e: unknown, l: "prop" | "floue" = "prop") {
  const sortie: string[] = [];
  const r = verifierExerciceValeurs("test", e as never, l, (_, m) => sortie.push(m));
  return { r, sortie };
}
{
  const bons: unknown[] = [
    { id: "a", niveau: 1, notions: [], type: "table-n", matrice: "L3", formules: ["p → q"] },
    { id: "b", niveau: 1, notions: [], type: "valeur-n", matrice: "K3", formule: "p ∨ q", valuation: { p: "½", q: "0" } },
    { id: "c", niveau: 1, notions: [], type: "tautologie-n", matrice: "L3", formule: "p ∨ ¬p" },
    { id: "d", niveau: 1, notions: [], type: "consequence-n", matrice: "LP", premisses: ["p", "¬p ∨ q"], conclusion: "q" },
    { id: "e", niveau: 1, notions: [], type: "force", modele: M1, formule: "p ∨ ¬p", monde: "a" },
    { id: "g", niveau: 1, notions: [], type: "prouvable-int", formule: "((p → q) → p) → p" },
  ];
  for (const e of bons) {
    const { r, sortie } = erreursDe(e);
    verifier(`vérificateur : ${(e as { type: string }).type} correct`, r && sortie.length === 0, sortie.join(" / "));
  }
  const fl = erreursDe({ id: "f", niveau: 1, notions: [], type: "floue", tnorme: "godel", formule: "p ⊗ q → p", valuation: { p: 0.5, q: 0.25 } }, "floue");
  verifier("vérificateur : floue correct", fl.r && fl.sortie.length === 0, fl.sortie.join(" / "));
  verifier("vérificateur : type étranger → false", erreursDe({ type: "table", formules: ["p"] }).r === false);
  verifier("vérificateur : matrice inconnue", erreursDe({ type: "table-n", matrice: "Z", formules: ["p → q"] }).sortie.length > 0);
  verifier("vérificateur : valeur hors matrice", erreursDe({ type: "valeur-n", matrice: "L3", formule: "p", valuation: { p: "V" } }).sortie.length > 0);
  verifier("vérificateur : valuation incomplète", erreursDe({ type: "valeur-n", matrice: "L3", formule: "p → q", valuation: { p: "1" } }).sortie.length > 0);
  verifier("vérificateur : formule illisible", erreursDe({ type: "tautologie-n", matrice: "L3", formule: "p →" }).sortie.length > 0);
  verifier("vérificateur : trop de lignes", erreursDe({ type: "table-n", matrice: "L4", formules: ["p ∧ q ∧ r ∧ s"] }).sortie.length > 0);
  verifier("vérificateur : ¬ et ∨ acceptés en prop", erreursDe({ type: "tautologie-n", matrice: "L3", formule: "p ∨ ¬p" }, "prop").sortie.length === 0);
  verifier("vérificateur : modèle non monotone", erreursDe({ type: "force", modele: { mondes: ["a", "b"], ordre: [["a", "b"]], valuation: { p: ["a"] } }, formule: "p", monde: "a" }).sortie.some((m) => m.includes("monotone")));
  verifier("vérificateur : monde inconnu", erreursDe({ type: "force", modele: M1, formule: "p", monde: "z" }).sortie.length > 0);
  verifier("vérificateur : contre-modèle trop grand", erreursDe({ type: "prouvable-int", formule: "((p → q) → p) → p", tailleMax: 1 }).sortie.length > 0);
  verifier("vérificateur : degré hors [0, 1]", erreursDe({ type: "floue", tnorme: "godel", formule: "p", valuation: { p: 2 } }, "floue").sortie.length > 0);
  verifier("vérificateur : t-norme inconnue", erreursDe({ type: "floue", tnorme: "x", formule: "p", valuation: { p: 1 } }, "floue").sortie.length > 0);
  verifier("vérificateur : table sans case", erreursDe({ type: "table-n", matrice: "L3", formules: ["p"] }).sortie.some((m) => m.includes("aucune case")));
}
function blocs(b: unknown, l: "prop" | "floue" = "prop") {
  const sortie: string[] = [];
  const r = verifierBlocValeurs("test", b as never, l, (_, m) => sortie.push(m));
  return { r, sortie };
}
{
  const bons: unknown[] = [
    { b: "table-n", matrice: "K3", f: ["p ∧ q"] },
    { b: "matrice", matrice: "L3" },
    { b: "matrice", matrice: "FDE", operateurs: ["et", "imp"] },
    { b: "floue", formule: "p → q", variables: { p: 0.8 } },
    { b: "kripke-int", modele: M1, formules: ["p ∨ ¬p", "¬¬p → p"] },
  ];
  for (const b of bons) {
    const { r, sortie } = blocs(b, "floue");
    verifier(`vérificateur de bloc : ${(b as { b: string }).b} correct`, r && sortie.length === 0, sortie.join(" / "));
  }
  verifier("bloc : type étranger → false", blocs({ b: "p", t: "x" }).r === false);
  verifier("bloc : matrice inconnue", blocs({ b: "matrice", matrice: "Z" }).sortie.length > 0);
  verifier("bloc : opérateur inconnu", blocs({ b: "matrice", matrice: "L3", operateurs: ["xor"] }).sortie.length > 0);
  verifier("bloc : variable inconnue", blocs({ b: "floue", formule: "p", variables: { z: 0.2 } }, "floue").sortie.length > 0);
  verifier("bloc : formule sans variable", blocs({ b: "floue", formule: "⊤" }, "floue").sortie.length > 0);
  verifier("bloc : modèle non monotone", blocs({ b: "kripke-int", modele: { mondes: ["a", "b"], ordre: [["a", "b"]], valuation: { p: ["a"] } }, formules: ["p"] }).sortie.length > 0);
  verifier("bloc : formule illisible", blocs({ b: "table-n", matrice: "L3", f: ["p ∧"] }).sortie.length > 0);
}

console.log(echecs === 0 ? `✓ ${total} vérifications passées` : `✗ ${echecs} échec(s) sur ${total}`);
if (echecs > 0) process.exit(1);
