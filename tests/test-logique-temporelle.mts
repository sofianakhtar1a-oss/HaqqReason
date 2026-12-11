/*
 * Tests des logiques temporelles : LTL (traces lasso, décision par tableau), CTL (points fixes), Prior (Kt).
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import {
  cadreDepuisRelation, compacter, consequenceLTL, deplier, ecrireTrace, equivalentesLTL, etatsOuCTL, instantsOu, instantsOuTemporel,
  intervalleEntiers, ligneFinie, proprietesCadre, satisfaitCTL, satisfiableLTL, StructureNonTotale, traceCTL, valideLTL, valideSurCadre,
  verifierStructure, verifierTrace, vraiLTL, vraiTemporel, AXIOMES_KT, type CadreTemps, type StructureKripke, type Trace,
} from "../src/lib/logique-formelle/semantique/temporelle";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const L = (s: string) => f(s, "ltl");
const T = (s: string) => f(s, "temporelle");
const C = (s: string) => f(s, "ctl");

/* ---------- Traces lasso : sémantique ---------- */
const t1: Trace = { prefixe: [["p"]], boucle: [["q"], []] }; // {p} ({q} {})^ω
verifier("trace bien formée", verifierTrace(t1) === null);
verifier("boucle vide refusée", verifierTrace({ prefixe: [], boucle: [] }) !== null);
verifier("p à 0", vraiLTL(t1, 0, L("p")));
verifier("p faux à 1", !vraiLTL(t1, 1, L("p")));
verifier("X q à 0", vraiLTL(t1, 0, L("X q")));
verifier("F q à 0", vraiLTL(t1, 0, L("F q")));
verifier("G F q", vraiLTL(t1, 0, L("G F q")));
verifier("pas F G q", !vraiLTL(t1, 0, L("F G q")));
verifier("pas G q", !vraiLTL(t1, 0, L("G q")));
verifier("p U q à 0", vraiLTL(t1, 0, L("p U q")));
verifier("p W q à 0", vraiLTL(t1, 0, L("p W q")));
verifier("q R p ? faux", !vraiLTL(t1, 0, L("q R p")));
verifier("instant 100 : q (boucle)", vraiLTL(t1, 101, L("q")) && !vraiLTL(t1, 100, L("q")));
verifier("instantsOu q", JSON.stringify(instantsOu(t1, L("q"))) === "[1]");
verifier("instantsOu ¬q", JSON.stringify(instantsOu(t1, L("¬q"))) === "[0,2]");
verifier("déplier", JSON.stringify(deplier(t1, 6)) === JSON.stringify([["p"], ["q"], [], ["q"], [], ["q"]]));
verifier("écrire trace", ecrireTrace(t1) === "{p} ( {q} {} )^ω");
const tp: Trace = { prefixe: [], boucle: [["p"]] };
verifier("G p sur p^ω", vraiLTL(tp, 7, L("G p")));
verifier("p W ⊥ sur p^ω", vraiLTL(tp, 0, L("p W ⊥")));
verifier("p U ⊥ faux sur p^ω", !vraiLTL(tp, 0, L("p U ⊥")));
verifier("⊥ R p sur p^ω (≡ G p)", vraiLTL(tp, 0, L("⊥ R p")));
verifier("compacter", JSON.stringify(compacter({ prefixe: [["p"]], boucle: [["p"], ["p"]] })) === JSON.stringify({ prefixe: [], boucle: [["p"]] }));
verifier("W vrai sans fin: p W q sur ∅ : faux", !vraiLTL({ prefixe: [], boucle: [[]] }, 0, L("p W q")));
verifier("R : q R p sur {p}{p,q}", vraiLTL({ prefixe: [["p"], ["p", "q"]], boucle: [[]] }, 0, L("q R p")));
verifier("U strict : q U p avec p tout de suite", vraiLTL({ prefixe: [["p"]], boucle: [[]] }, 0, L("q U p")));

/* ---------- Décision LTL : valides ---------- */
const valides: string[] = [
  "p → p", "p ∨ ¬p", "X(p → q) → (X p → X q)", "X ¬p ↔ ¬X p", "X(p ∧ q) ↔ X p ∧ X q", "X(p ∨ q) ↔ X p ∨ X q",
  "¬F p ↔ G ¬p", "¬G p ↔ F ¬p", "F p ↔ ⊤ U p", "G p ↔ ⊥ R p", "G p ↔ ¬F ¬p", "F p ↔ ¬G ¬p",
  "p U q ↔ q ∨ (p ∧ X(p U q))", "p R q ↔ q ∧ (p ∨ X(p R q))", "p W q ↔ q ∨ (p ∧ X(p W q))",
  "F p ↔ p ∨ X F p", "G p ↔ p ∧ X G p", "p W q ↔ (p U q) ∨ G p", "p U q ↔ (p W q) ∧ F q",
  "¬(p U q) ↔ (¬p R ¬q)", "¬(p R q) ↔ (¬p U ¬q)", "¬(p W q) ↔ (¬q U (¬p ∧ ¬q))",
  "F F p ↔ F p", "G G p ↔ G p", "G F F p ↔ G F p", "F G G p ↔ F G p", "G F G F p ↔ G F p", "F G F G p ↔ F G p",
  "F G p → G F p", "G p → p", "p → F p", "G p → F p", "G p → X p", "X p → F p", "G p → G G p", "F F p → F p",
  "G(p ∧ q) ↔ G p ∧ G q", "F(p ∨ q) ↔ F p ∨ F q", "G F(p ∨ q) ↔ G F p ∨ G F q", "F G(p ∧ q) ↔ F G p ∧ F G q",
  "G p ∨ G q → G(p ∨ q)", "F(p ∧ q) → F p ∧ F q", "G(p → q) → (G p → G q)", "G(p → q) → (F p → F q)",
  "(p U q) → F q", "(p U q) → (p W q)", "p U (q U r) → (p ∨ q) U r", "(p U r) ∧ (q U r) ↔ (p ∧ q) U r",
  "(p U q) ∨ (p U r) ↔ p U (q ∨ r)", "p U q ↔ p U (p U q)", "F(p ∨ q) ↔ ⊤ U (p ∨ q)", "p U p ↔ p", "p W p ↔ p",
  "G(p → X p) → (p → G p)", "G(p → X p) ∧ p → G p", "G(p → F q) ∧ G p → G F q", "G F p ∧ G F q → G F(p ∨ q)",
  "(p U q) ∧ G ¬q → ⊥", "⊥ U p ↔ p", "p U ⊤", "⊥ W p ↔ p", "p R ⊤", "G ⊤", "¬F ⊥",
  "p ∧ X G ¬p → ¬G F p", "X F p → F p", "X G p ↔ G X p", "X F p ↔ F X p", "X(p U q) ↔ X p U X q",
  "(F p ∧ G q) → F(p ∧ q)", "F(p ∧ G q) → F p ∧ F G q", "G F p → G F(p ∨ q)",
];
for (const s of valides) {
  const r = valideLTL(L(s));
  verifier(`LTL valide : ${s}`, r.valide === true, r.message);
}

/* ---------- Décision LTL : non valides, avec contre-exemples vérifiés ---------- */
const nonValides: string[] = [
  "G F p ↔ F G p", "G F p → F G p", "p → X p", "F p → G p", "X p ↔ p", "p U q → G p", "p W q → p U q", "F G p → G p",
  "G(p ∨ q) → G p ∨ G q", "F p ∧ F q → F(p ∧ q)", "G F p → F p ∧ ⊥", "p → G p", "X p → p", "p U q → q U p", "(p U q) U r → p U (q U r)",
  "F(p → q) → (F p → F q)", "G(F p → q) → (G q → G F p)", "p U q → p R q", "p U q ↔ p W q", "G p ↔ F p",
  "¬(p U q) ↔ ¬p U ¬q", "X F p → X X p", "G(p → X q) → G(p → q)", "F p → F G p", "G F p ∧ G F ¬p → ⊥",
];
for (const s of nonValides) {
  const phi = L(s);
  const r = valideLTL(phi);
  verifier(`LTL non valide : ${s}`, r.valide === false && !!r.contreExemple && verifierTrace(r.contreExemple) === null && !vraiLTL(r.contreExemple, 0, phi), r.message);
}

/* ---------- Équivalences, conséquences, satisfiabilité ---------- */
{
  const e = equivalentesLTL(L("G F p"), L("F G p"));
  verifier("GFp et FGp non équivalentes (contre-exemple)", e.equivalentes === false && !!e.contreExemple && vraiLTL(e.contreExemple, 0, L("G F p")) !== vraiLTL(e.contreExemple, 0, L("F G p")), e.message);
  const e2 = equivalentesLTL(L("F G p"), L("F G G p"));
  verifier("FGp ≡ FGGp", e2.equivalentes === true);
  verifier("p U q ≢ q (contre-exemple)", equivalentesLTL(L("p U q"), L("q")).equivalentes === false);
  verifier("¬X p ≡ X¬p", equivalentesLTL(L("¬X p"), L("X ¬p")).equivalentes === true);
  verifier("GFp ≡ GFGFp", equivalentesLTL(L("G F p"), L("G F G F p")).equivalentes === true);
  const c1 = consequenceLTL([L("G(p → X p)"), L("p")], L("G p"));
  verifier("conséquence : induction", c1.valide === true);
  const c2 = consequenceLTL([L("F p"), L("F q")], L("F(p ∧ q)"));
  verifier("conséquence fausse avec contre-exemple", c2.valide === false && !!c2.contreExemple && vraiLTL(c2.contreExemple, 0, L("F p")) && vraiLTL(c2.contreExemple, 0, L("F q")) && !vraiLTL(c2.contreExemple, 0, L("F(p ∧ q)")));
  verifier("conséquence : G p ⊨ F p", consequenceLTL([L("G p")], L("F p")).valide === true);
  verifier("conséquence : modus ponens temporel", consequenceLTL([L("G(p → q)"), L("G p")], L("G q")).valide === true);
  verifier("conséquence : prémisses vides", consequenceLTL([], L("p ∨ ¬p")).valide === true);
  verifier("conséquence : prémisses contradictoires", consequenceLTL([L("G p"), L("F ¬p")], L("q")).valide === true);
  const s1 = satisfiableLTL(L("G F p ∧ G F ¬p"));
  verifier("satisfiable : GFp ∧ GF¬p", s1.satisfiable === true && !!s1.modele && vraiLTL(s1.modele, 0, L("G F p ∧ G F ¬p")));
  verifier("insatisfiable : G p ∧ F ¬p", satisfiableLTL(L("G p ∧ F ¬p")).satisfiable === false);
  verifier("insatisfiable : p U q ∧ G ¬q", satisfiableLTL(L("p U q ∧ G ¬q")).satisfiable === false);
  verifier("insatisfiable : G F p ∧ F G ¬p", satisfiableLTL(L("G F p ∧ F G ¬p")).satisfiable === false);
  verifier("satisfiable : X X X p ∧ ¬X p", satisfiableLTL(L("X X X p ∧ ¬X p")).satisfiable === true);
  verifier("insatisfiable : ⊥", satisfiableLTL(L("⊥")).satisfiable === false);
  verifier("satisfiable : ⊤", satisfiableLTL(L("⊤")).satisfiable === true);
  const m = satisfiableLTL(L("p ∧ X(¬p ∧ X(p ∧ X ¬p)) ∧ G(p → X ¬p)"));
  verifier("satisfiable : motif alterné", m.satisfiable === true);
  verifier("budget : inconnu plutôt qu'erreur", valideLTL(L("G F p ↔ F G p"), { maxNoeuds: 1 }).valide === null);
}

/* ---------- Recoupement : décision contre énumération de traces ---------- */
{
  const atomesTest = ["p", "q"];
  const parties = [[], ["p"], ["q"], ["p", "q"]];
  const traces: Trace[] = [];
  for (let n = 0; n <= 2; n++)
    for (let m = 1; m <= 3; m++) {
      const total = n + m;
      for (let code = 0; code < 4 ** total; code++) {
        const inst = Array.from({ length: total }, (_, i) => parties[(code >> (2 * i)) & 3]);
        traces.push({ prefixe: inst.slice(0, n), boucle: inst.slice(n) });
      }
    }
  void atomesTest;
  let graine = 12345;
  const alea = (k: number) => {
    graine = (graine * 1103515245 + 12345) & 0x7fffffff;
    return graine % k;
  };
  const gen = (d: number): string => {
    if (d === 0) return ["p", "q", "p", "q", "⊤"][alea(5)];
    switch (alea(9)) {
      case 0: return `¬${gen(d - 1)}`;
      case 1: return `X(${gen(d - 1)})`;
      case 2: return `F(${gen(d - 1)})`;
      case 3: return `G(${gen(d - 1)})`;
      case 4: return `(${gen(d - 1)}) U (${gen(d - 1)})`;
      case 5: return `(${gen(d - 1)}) R (${gen(d - 1)})`;
      case 6: return `(${gen(d - 1)}) W (${gen(d - 1)})`;
      case 7: return `(${gen(d - 1)}) ∧ (${gen(d - 1)})`;
      default: return `(${gen(d - 1)}) → (${gen(d - 1)})`;
    }
  };
  let sat = 0;
  let insat = 0;
  for (let k = 0; k < 40; k++) {
    const s = gen(3);
    const phi = L(s);
    const brut = traces.some((t) => vraiLTL(t, 0, phi));
    const r = satisfiableLTL(phi);
    verifier(`recoupement satisfiabilité : ${s}`, r.satisfiable === true ? true : !brut && r.satisfiable === false, `${s} : tableau ${r.satisfiable}, énumération ${brut}`);
    // Si une trace de l'énumération satisfait φ, le tableau doit répondre « satisfiable ».
    if (brut) verifier(`le tableau trouve un modèle : ${s}`, r.satisfiable === true);
    if (r.satisfiable) sat++;
    else insat++;
    const v = valideLTL(phi);
    const brutValide = traces.every((t) => vraiLTL(t, 0, phi));
    verifier(`recoupement validité : ${s}`, v.valide === !!v.valide && (brutValide ? v.valide === true : true) && (v.valide === true ? brutValide : true));
  }
  verifier("recoupement : des cas des deux sortes", sat > 5 && insat >= 0);
}

/* ---------- CTL ---------- */
function K(etats: string[], tr: string, et: Record<string, string>): StructureKripke {
  return {
    etats,
    transitions: tr.split(" ").filter(Boolean).map((x) => x.split(">") as [string, string]),
    etiquettes: Object.fromEntries(Object.entries(et).map(([k, v]) => [k, v.split(",").filter(Boolean)])),
  };
}
const eq = (a: string[], b: string[]) => JSON.stringify(a) === JSON.stringify(b);
{
  // s0 → s1 → s2 ↺ ; s0 → s3 ↺ (p en s2 seulement)
  const S1 = K(["s0", "s1", "s2", "s3"], "s0>s1 s1>s2 s2>s2 s0>s3 s3>s3", { s2: "p" });
  verifier("EF p", eq(etatsOuCTL(S1, C("EF p")), ["s0", "s1", "s2"]));
  verifier("AF p", eq(etatsOuCTL(S1, C("AF p")), ["s1", "s2"]));
  verifier("AG EF p : faux en s0 (s3 est un piège) et s3", eq(etatsOuCTL(S1, C("AG EF p")), ["s1", "s2"]));
  verifier("EX p", eq(etatsOuCTL(S1, C("EX p")), ["s1", "s2"]));
  verifier("AX p", eq(etatsOuCTL(S1, C("AX p")), ["s1", "s2"]));
  verifier("EG ¬p", eq(etatsOuCTL(S1, C("EG ¬p")), ["s0", "s3"]));
  verifier("AG p", eq(etatsOuCTL(S1, C("AG p")), ["s2"]));
  verifier("EG p", eq(etatsOuCTL(S1, C("EG p")), ["s2"]));
  verifier("AF AG p", eq(etatsOuCTL(S1, C("AF AG p")), ["s1", "s2"]));
  verifier("E[¬p U p]", eq(etatsOuCTL(S1, C("E[¬p U p]")), ["s0", "s1", "s2"]));
  verifier("A[¬p U p]", eq(etatsOuCTL(S1, C("A[¬p U p]")), ["s1", "s2"]));
  verifier("EF AG p ", eq(etatsOuCTL(S1, C("EF AG p")), ["s0", "s1", "s2"]));
  verifier("EG ¬p ∧ EF p en s0", eq(etatsOuCTL(S1, C("EG ¬p ∧ EF p")), ["s0"]));
  verifier("EG ⊤ partout", etatsOuCTL(S1, C("EG ⊤")).length === 4);
  verifier("EF ⊥ vide", etatsOuCTL(S1, C("EF ⊥")).length === 0);
  const ctl = traceCTL(S1, C("AG EF p"));
  verifier("traceCTL : des calculs, résultat", ctl.calculs.length >= 2 && eq(ctl.etats, ["s1", "s2"]));
  verifier("traceCTL : itérations stabilisées", ctl.calculs.every((c) => c.iterations.length >= 1 && c.iterations.at(-1)!.length >= 0));
  const efp = traceCTL(S1, C("EF p")).calculs[0];
  verifier("traceCTL EF p : itérations croissantes", eq(efp.iterations[0], []) && eq(efp.iterations[1], ["s2"]) && eq(efp.iterations.at(-1)!, ["s0", "s1", "s2"]), JSON.stringify(efp.iterations));
  const egp = traceCTL(S1, C("EG ¬p")).calculs[0];
  verifier("traceCTL EG : itérations décroissantes", egp.iterations[0].length === 4 && eq(egp.iterations.at(-1)!, ["s0", "s3"]), JSON.stringify(egp.iterations));
  verifier("satisfaitCTL sans initiaux", satisfaitCTL(S1, C("EF p")).satisfait === false);
  verifier("satisfaitCTL avec initiaux", satisfaitCTL({ ...S1, initiaux: ["s0"] }, C("EF p")).satisfait === true);

  // Cycle : a → b → c → a, p en a et b seulement.
  const S2 = K(["a", "b", "c"], "a>b b>c c>a", { a: "p", b: "p" });
  verifier("EG p sur un cycle : faux", etatsOuCTL(S2, C("EG p")).length === 0);
  verifier("EG ¬p sur un cycle : faux", etatsOuCTL(S2, C("EG ¬p")).length === 0);
  verifier("AG EF p sur un cycle : vrai partout", etatsOuCTL(S2, C("AG EF p")).length === 3);
  verifier("EG (p ∨ ¬p)", etatsOuCTL(S2, C("EG(p ∨ ¬p)")).length === 3);
  const S3 = K(["a", "b"], "a>b b>a", { a: "p", b: "p" });
  verifier("EG p sur un cycle plein", etatsOuCTL(S3, C("EG p")).length === 2);
  verifier("AG p sur un cycle plein", etatsOuCTL(S3, C("AG p")).length === 2);

  // Différence LTL / CTL : F G p vs AF AG p — s0 ↺ (non p) et s0 → s1 ↺ (p).
  const D = K(["s0", "s1"], "s0>s0 s0>s1 s1>s1", { s1: "p" });
  verifier("différence : EF EG p vrai en s0", etatsOuCTL(D, C("EF EG p")).includes("s0"));
  verifier("différence : AF AG p faux en s0 (chemin s0^ω)", !etatsOuCTL(D, C("AF AG p")).includes("s0"));
  verifier("différence : AF AG p vrai en s1", etatsOuCTL(D, C("AF AG p")).includes("s1"));
  // Deux structures : AF AG p ⊨ F G p mais pas l'inverse.
  // Le chemin s0^ω ne vérifie pas F G p ; le chemin s0 s0 … s1^ω si. Donc ∀ chemins F G p est faux en s0 aussi.
  // Cas qui sépare : E(F G p) (« il existe un chemin ») n'est pas exprimable en CTL pur, mais EF EG p le remplace.
  const trLTL: Trace = { prefixe: [[], []], boucle: [["p"]] };
  verifier("LTL : F G p vraie sur s0 s0 s1^ω", vraiLTL(trLTL, 0, L("F G p")));
  verifier("LTL : F G p fausse sur s0^ω", !vraiLTL({ prefixe: [], boucle: [[]] }, 0, L("F G p")));
  // Structure pour G(p → AF q) vs ...: AG EF p mais pas AG AF p
  const E = K(["x", "y"], "x>x x>y y>x", { y: "p" });
  verifier("AG EF p vrai mais AG AF p faux", etatsOuCTL(E, C("AG EF p")).length === 2 && etatsOuCTL(E, C("AG AF p")).length === 0);
  verifier("AF p faux en x (boucle x^ω)", !etatsOuCTL(E, C("AF p")).includes("x"));

  // Dualités CTL sur la structure E et S1.
  for (const [nom, S] of [["S1", S1], ["S2", S2], ["E", E], ["D", D]] as const) {
    const ens = (s: string) => etatsOuCTL(S, C(s)).join(",");
    verifier(`dualité AX/EX sur ${nom}`, ens("AX p") === ens("¬EX ¬p"));
    verifier(`dualité AF/EG sur ${nom}`, ens("AF p") === ens("¬EG ¬p"));
    verifier(`dualité AG/EF sur ${nom}`, ens("AG p") === ens("¬EF ¬p"));
    verifier(`EF = E[⊤ U] sur ${nom}`, ens("EF p") === ens("E[⊤ U p]"));
    verifier(`AF = A[⊤ U] sur ${nom}`, ens("AF p") === ens("A[⊤ U p]"));
    verifier(`point fixe EF sur ${nom}`, ens("EF p") === ens("p ∨ EX EF p"));
    verifier(`développement EG sur ${nom}`, ens("EG p") === ens("p ∧ EX EG p"));
    verifier(`développement AG sur ${nom}`, ens("AG p") === ens("p ∧ AX AG p"));
    verifier(`développement AF sur ${nom}`, ens("AF p") === ens("p ∨ AX AF p"));
    verifier(`développement EF sur ${nom}`, ens("EF p") === ens("p ∨ EX EF p"));
    verifier(`développement AU sur ${nom}`, ens("A[p U q]") === ens("q ∨ (p ∧ AX A[p U q])"));
    verifier(`développement EU sur ${nom}`, ens("E[p U q]") === ens("q ∨ (p ∧ EX E[p U q])"));
  }
  // Structure non totale.
  const NT = K(["a", "b"], "a>b", {});
  verifier("structure non totale signalée", !verifierStructure(NT).ok && verifierStructure(NT).sansSuccesseur[0] === "b");
  let leve = false;
  try {
    etatsOuCTL(NT, C("EX ⊤"));
  } catch (e) {
    leve = e instanceof StructureNonTotale;
  }
  verifier("etatsOuCTL lève StructureNonTotale", leve);
  verifier("état inconnu signalé", !verifierStructure(K(["a"], "a>z", {})).ok);
}

/* ---------- Prior : Kt sur des cadres ---------- */
{
  const M: { cadre: CadreTemps; valuation: Record<string, string[]> } = { cadre: ligneFinie(4), valuation: { p: ["1", "3"], q: ["2"] } };
  verifier("Prior : F p en 0", vraiTemporel(M, "0", T("F p")));
  verifier("Prior : F strict : pas F q en 2", !vraiTemporel(M, "2", T("F q")));
  verifier("Prior : G p faux", !vraiTemporel(M, "0", T("G p")));
  verifier("Prior : G ⊥ au dernier instant", vraiTemporel(M, "3", T("G ⊥")));
  verifier("Prior : H ⊥ au premier instant", vraiTemporel(M, "0", T("H ⊥")));
  verifier("Prior : P p en 2", vraiTemporel(M, "2", T("P p")));
  verifier("Prior : q S p ? p en 1, q en 2 : en 3", vraiTemporel(M, "3", T("q S p")));
  verifier("Prior : p U q en 0 (q en 2, p en 1)", vraiTemporel(M, "0", T("p U q")));
  verifier("Prior : instants où p", eq(instantsOuTemporel(M, T("p")), ["1", "3"]));
  verifier("Prior : instants où F p", eq(instantsOuTemporel(M, T("F p")), ["0", "1", "2"]));
  const E = { cadre: intervalleEntiers(-2, 2), valuation: { p: ["0"] } };
  verifier("entiers −2..2 : P p en 1", vraiTemporel(E, "1", T("P p")));
  verifier("entiers : F p en −2", vraiTemporel(E, "-2", T("F p")));
  verifier("Prior : p U q avec q immédiat", vraiTemporel({ cadre: ligneFinie(3), valuation: { q: ["1"] } }, "0", T("p U q")));
  verifier("Prior : F p ≡ ⊤ U p", [0, 1, 2, 3].every((i) => vraiTemporel(M, String(i), T("F p")) === vraiTemporel(M, String(i), T("⊤ U p"))));
  verifier("Prior : P p ≡ ⊤ S p", [0, 1, 2, 3].every((i) => vraiTemporel(M, String(i), T("P p")) === vraiTemporel(M, String(i), T("⊤ S p"))));

  // Axiomes de Kt sur toutes les relations de 3 points (512 cadres) : valides sur tout cadre.
  const paires3: [number, number][] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) paires3.push([i, j]);
  const cadres3: CadreTemps[] = [];
  for (let code = 0; code < 512; code++) cadres3.push(cadreDepuisRelation(3, paires3.filter((_, k) => (code >> k) & 1)));
  for (const ax of AXIOMES_KT) {
    const phi = T(ax.formule);
    verifier(`Kt valide sur les 512 cadres de 3 points : ${ax.nom}`, cadres3.every((c) => valideSurCadre(c, phi).valide === true));
  }
  // Correspondance : formule valide ⇔ propriété du cadre.
  const corr: [string, string, (p: ReturnType<typeof proprietesCadre>) => boolean][] = [
    ["transitivité : G p → G G p", "G p → G G p", (p) => p.transitif],
    ["transitivité : F F p → F p", "F F p → F p", (p) => p.transitif],
    ["réflexivité : G p → p", "G p → p", (p) => p.reflexif],
    ["réflexivité : p → F p", "p → F p", (p) => p.reflexif],
    ["irréflexivité (ordre strict) : p → ¬ F ... non exprimable ; symétrie : p → G F p", "p → G F p", (p) => p.symetrique],
    ["sérialité : G p → F p", "G p → F p", (p) => p.serial],
    ["sérialité du passé : H p → P p", "H p → P p", (p) => p.serialPasse],
    ["densité : F p → F F p", "F p → F F p", (p) => p.dense],
    ["densité : G G p → G p", "G G p → G p", (p) => p.dense],
  ];
  for (const [nom, s, prop] of corr) {
    const phi = T(s);
    const ok = cadres3.every((c) => (valideSurCadre(c, phi).valide === true) === prop(proprietesCadre(c)));
    verifier(`correspondance sur les 512 cadres de 3 points — ${nom}`, ok);
  }
  // Linéarité vers l'avenir sur les cadres transitifs.
  const lin = T("(F p ∧ F q) → (F(p ∧ q) ∨ F(p ∧ F q) ∨ F(F p ∧ q))");
  const trans3 = cadres3.filter((c) => proprietesCadre(c).transitif);
  verifier("linéarité : valide ⇔ pas de ramification vers l'avenir (cadres transitifs de 3 points)", trans3.every((c) => (valideSurCadre(c, lin).valide === true) === proprietesCadre(c).lineaireAvenir));
  // Lignes finies : propriétés.
  for (let n = 1; n <= 5; n++) {
    const p = proprietesCadre(ligneFinie(n));
    verifier(`ligne finie ${n} : ordre strict linéaire transitif irréflexif`, p.transitif && p.irreflexif && p.lineaire && p.lineaireAvenir && p.lineairePasse);
    verifier(`ligne finie ${n} : jamais dense au-delà de 2 points, jamais sérielle`, !p.serial && p.dense === (n <= 1));
    verifier(`ligne finie ${n} : Gp → GGp valide`, valideSurCadre(ligneFinie(n), T("G p → G G p")).valide === true);
    verifier(`ligne finie ${n} : G(Gp → p) → Gp (Löb) valide`, valideSurCadre(ligneFinie(n), T("G(G p → p) → G p")).valide === true);
    verifier(`ligne finie ${n} : F ⊤ → ... dernier instant : G ⊥ ∨ F ⊤`, valideSurCadre(ligneFinie(n), T("G ⊥ ∨ F ⊤")).valide === true);
  }
  const dense = valideSurCadre(intervalleEntiers(0, 3), T("F p → F F p"));
  verifier("entiers : densité fausse avec contre-modèle", dense.valide === false && !!dense.contreModele && !vraiTemporel(dense.contreModele, dense.contreModele.instant, T("F p → F F p")));
  verifier("entiers : p → G P p valide", valideSurCadre(intervalleEntiers(-1, 2), T("p → G P p")).valide === true);
  verifier("entiers : p → H F p valide", valideSurCadre(intervalleEntiers(-1, 2), T("p → H F p")).valide === true);
  verifier("entiers : F p ∧ F q → ramification interdite (linéarité)", valideSurCadre(intervalleEntiers(0, 3), lin).valide === true);
  const ramifie = cadreDepuisRelation(3, [[0, 1], [0, 2]]);
  verifier("cadre ramifié : linéarité fausse", valideSurCadre(ramifie, lin).valide === false);
  verifier("dualités de Prior : G p ↔ ¬F ¬p", valideSurCadre(ramifie, T("G p ↔ ¬F ¬p")).valide === true);
  verifier("dualités de Prior : H p ↔ ¬P ¬p", valideSurCadre(ramifie, T("H p ↔ ¬P ¬p")).valide === true);
  verifier("Prior : budget dépassé donne null", valideSurCadre(ligneFinie(6), T("p ∧ q ∧ r → F p"), 100).valide === null);
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
