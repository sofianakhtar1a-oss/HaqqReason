/*
 * Les tests de la déduction naturelle modale : sous-preuves strictes (boîtes), □I, □E, □T, R□, ◇I, ◇E, et les
 * systèmes K, T, S4, S5. Les preuves justes sont acceptées (et leur conclusion est valide dans le système, selon
 * `valideModal`) ; les preuves fausses sont refusées avec le bon message.
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import { jugerPreuve, REGLES, type LigneDN, type Ref, type RegleDN, type Systeme } from "../src/lib/logique-formelle/preuves/deduction-naturelle";
import { valideModal } from "../src/lib/logique-formelle/semantique/kripke";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}

type Modal = "K" | "T" | "S4" | "S5";
type L = [string, number, RegleDN, ...Ref[]];
const lignes = (ls: L[]): LigneDN[] => ls.map(([formule, profondeur, regle, ...refs]) => ({ formule, profondeur, regle, refs }));
const sp = (de: number, a: number): Ref => ({ de, a });

/** Juge une preuve modale. Renvoie le verdict et le premier message d'erreur. */
function juge(premisses: string[], conclusion: string, ls: L[], modal: Modal = "K", langage: LangageId = "modale", derivees = false) {
  const sys: Systeme = { langage, derivees, intuitionniste: false, modal };
  const v = jugerPreuve(lignes(ls), premisses.map((p) => f(p, langage)), f(conclusion, langage), sys);
  const erreur = v.lignes.find((x) => !x.ok)?.message ?? v.message ?? "";
  return { v, erreur };
}
function juste(nom: string, premisses: string[], conclusion: string, ls: L[], modal: Modal = "K", derivees = false) {
  const { v, erreur } = juge(premisses, conclusion, ls, modal, "modale", derivees);
  verifier(`${nom} (${modal}) : preuve acceptée`, v.complete, erreur);
  if (premisses.length === 0) verifier(`${nom} (${modal}) : la conclusion est valide`, valideModal(f(conclusion, "modale"), modal).verdict === "valide");
}
function fausse(nom: string, premisses: string[], conclusion: string, ls: L[], morceau: string, modal: Modal = "K") {
  const { v, erreur } = juge(premisses, conclusion, ls, modal);
  verifier(`${nom} : preuve refusée`, !v.complete);
  verifier(`${nom} : message « ${morceau} »`, erreur.includes(morceau), `obtenu : ${erreur}`);
}

/* ---------- Preuves justes ---------- */

// 1. K : □(p → q), □p ⊢ □q
const K1: L[] = [
  ["□(p → q)", 0, "hyp"],
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p → q", 1, "necE", 1],
  ["p", 1, "necE", 2],
  ["q", 1, "impE", 4, 5],
  ["□q", 0, "necI", sp(3, 6)],
];
juste("K : □(p→q), □p ⊢ □q", ["□(p → q)", "□p"], "□q", K1);
for (const m of ["T", "S4", "S5"] as Modal[]) juste("K : □(p→q), □p ⊢ □q", ["□(p → q)", "□p"], "□q", K1, m);

// 2. Distribution : ⊢ □(p → q) → (□p → □q)
const DIST: L[] = [
  ["□(p → q)", 1, "hyp"],
  ["□p", 2, "hyp"],
  ["⊤", 3, "strict"],
  ["p → q", 3, "necE", 1],
  ["p", 3, "necE", 2],
  ["q", 3, "impE", 4, 5],
  ["□q", 2, "necI", sp(3, 6)],
  ["□p → □q", 1, "impI", sp(2, 7)],
  ["□(p → q) → (□p → □q)", 0, "impI", sp(1, 8)],
];
for (const m of ["K", "T", "S4", "S5"] as Modal[]) juste("axiome K", [], "□(p → q) → (□p → □q)", DIST, m);

// 3. Nécessitation : ⊢ □(p → p), ⊢ □⊤
juste("nécessitation □(p → p)", [], "□(p → p)", [
  ["⊤", 1, "strict"],
  ["p", 2, "hyp"],
  ["p", 2, "reit", 2],
  ["p → p", 1, "impI", sp(2, 3)],
  ["□(p → p)", 0, "necI", sp(1, 4)],
]);
juste("nécessitation □⊤", [], "□⊤", [
  ["⊤", 1, "strict"],
  ["□⊤", 0, "necI", sp(1, 1)],
]);

// 4. Nécessiter une prémisse : □p ⊢ □(q → p)
juste("□p ⊢ □(q → p)", ["□p"], "□(q → p)", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "necE", 1],
  ["q", 2, "hyp"],
  ["p", 2, "reit", 3],
  ["q → p", 1, "impI", sp(4, 5)],
  ["□(q → p)", 0, "necI", sp(2, 6)],
]);

// 5. Conjonction : □(p ∧ q) ⊢ □p, et □p, □q ⊢ □(p ∧ q)
juste("□(p ∧ q) ⊢ □p", ["□(p ∧ q)"], "□p", [
  ["□(p ∧ q)", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p ∧ q", 1, "necE", 1],
  ["p", 1, "etE", 3],
  ["□p", 0, "necI", sp(2, 4)],
]);
juste("□p, □q ⊢ □(p ∧ q)", ["□p", "□q"], "□(p ∧ q)", [
  ["□p", 0, "hyp"],
  ["□q", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "necE", 1],
  ["q", 1, "necE", 2],
  ["p ∧ q", 1, "etI", 4, 5],
  ["□(p ∧ q)", 0, "necI", sp(3, 6)],
]);

// 6. T : □p → p
const T1: L[] = [
  ["□p", 1, "hyp"],
  ["p", 1, "necT", 1],
  ["□p → p", 0, "impI", sp(1, 2)],
];
for (const m of ["T", "S4", "S5"] as Modal[]) juste("axiome T", [], "□p → p", T1, m);
juste("T : □p ⊢ p", ["□p"], "p", [
  ["□p", 0, "hyp"],
  ["p", 0, "necT", 1],
], "T");

// 7. p → ◇p dans T
const POS: L[] = [
  ["p", 1, "hyp"],
  ["□¬p", 2, "hyp"],
  ["¬p", 2, "necT", 2],
  ["p", 2, "reit", 1],
  ["⊥", 2, "nonE", 4, 3],
  ["¬□¬p", 1, "nonI", sp(2, 5)],
  ["◇p", 1, "posI", 6],
  ["p → ◇p", 0, "impI", sp(1, 7)],
];
for (const m of ["T", "S4", "S5"] as Modal[]) juste("p → ◇p", [], "p → ◇p", POS, m);

// 8. 4 : □p → □□p dans S4 et S5
const AX4: L[] = [
  ["□p", 1, "hyp"],
  ["⊤", 2, "strict"],
  ["□p", 2, "necR", 1],
  ["□□p", 1, "necI", sp(2, 3)],
  ["□p → □□p", 0, "impI", sp(1, 4)],
];
for (const m of ["S4", "S5"] as Modal[]) juste("axiome 4", [], "□p → □□p", AX4, m);

// 9. 5 : ◇p → □◇p dans S5
const AX5: L[] = [
  ["◇p", 1, "hyp"],
  ["⊤", 2, "strict"],
  ["◇p", 2, "necR", 1],
  ["□◇p", 1, "necI", sp(2, 3)],
  ["◇p → □◇p", 0, "impI", sp(1, 4)],
];
juste("axiome 5", [], "◇p → □◇p", AX5, "S5");

// 10. ¬□p → □¬□p dans S5
juste("¬□p → □¬□p", [], "¬□p → □¬□p", [
  ["¬□p", 1, "hyp"],
  ["⊤", 2, "strict"],
  ["¬□p", 2, "necR", 1],
  ["□¬□p", 1, "necI", sp(2, 3)],
  ["¬□p → □¬□p", 0, "impI", sp(1, 4)],
], "S5");

// 11. B : p → □◇p dans S5
juste("axiome B", [], "p → □◇p", [
  ["p", 1, "hyp"],
  ["□¬p", 2, "hyp"],
  ["¬p", 2, "necT", 2],
  ["p", 2, "reit", 1],
  ["⊥", 2, "nonE", 4, 3],
  ["¬□¬p", 1, "nonI", sp(2, 5)],
  ["◇p", 1, "posI", 6],
  ["⊤", 2, "strict"],
  ["◇p", 2, "necR", 7],
  ["□◇p", 1, "necI", sp(8, 9)],
  ["p → □◇p", 0, "impI", sp(1, 10)],
], "S5");

// 12. Dualité : □p ⊢ ¬◇¬p et ¬◇¬p ⊢ □p (par □¬¬ ... via posI)
juste("□p ⊢ ¬◇¬p", ["□p"], "¬◇¬p", [
  ["□p", 0, "hyp"],
  ["◇¬p", 1, "hyp"],
  ["¬□p", 1, "posE", 2],
  ["⊥", 1, "nonE", 1, 3],
  ["¬◇¬p", 0, "nonI", sp(2, 4)],
]);
juste("◇E : ◇p ⊢ ¬□¬p", ["◇p"], "¬□¬p", [["◇p", 0, "hyp"], ["¬□¬p", 0, "posE", 1]]);
juste("◇E : ¬◇p ⊢ □¬p", ["¬◇p"], "□¬p", [["¬◇p", 0, "hyp"], ["□¬p", 0, "posE", 1]]);
juste("◇I : ¬□¬p ⊢ ◇p", ["¬□¬p"], "◇p", [["¬□¬p", 0, "hyp"], ["◇p", 0, "posI", 1]]);
juste("◇I : □¬p ⊢ ¬◇p", ["□¬p"], "¬◇p", [["□¬p", 0, "hyp"], ["¬◇p", 0, "posI", 1]]);
juste("◇I : ¬□p ⊢ ◇¬p", ["¬□p"], "◇¬p", [["¬□p", 0, "hyp"], ["◇¬p", 0, "posI", 1]]);

// 13. Mélange : □(p → q) ⊢ ◇p → ◇q (K) — par dualité
juste("□(p → q) ⊢ ◇p → ◇q", ["□(p → q)"], "◇p → ◇q", [
  ["□(p → q)", 0, "hyp"],
  ["◇p", 1, "hyp"],
  ["□¬q", 2, "hyp"],
  ["⊤", 3, "strict"],
  ["p → q", 3, "necE", 1],
  ["¬q", 3, "necE", 3],
  ["¬p", 3, "mt", 5, 6],
  ["□¬p", 2, "necI", sp(4, 7)],
  ["¬□¬p", 2, "posE", 2],
  ["⊥", 2, "nonE", 8, 9],
  ["¬□¬q", 1, "nonI", sp(3, 10)],
  ["◇q", 1, "posI", 11],
  ["◇p → ◇q", 0, "impI", sp(2, 12)],
], "K", true);

// 14. Boîtes imbriquées : □□p ⊢ □□p… et □□p ⊢ □(q → □p) (K)
juste("□□p ⊢ □□p par deux boîtes", ["□□p"], "□□p", [
  ["□□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["□p", 1, "necE", 1],
  ["⊤", 2, "strict"],
  ["p", 2, "necE", 3],
  ["□p", 1, "necI", sp(4, 5)],
  ["□□p", 0, "necI", sp(2, 6)],
]);

// 15. Sous-preuve ordinaire dans une boîte, avec ∨E : □(p ∨ q), □(p → r), □(q → r) ⊢ □r
juste("□(p∨q), □(p→r), □(q→r) ⊢ □r", ["□(p ∨ q)", "□(p → r)", "□(q → r)"], "□r", [
  ["□(p ∨ q)", 0, "hyp"],
  ["□(p → r)", 0, "hyp"],
  ["□(q → r)", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p ∨ q", 1, "necE", 1],
  ["p → r", 1, "necE", 2],
  ["q → r", 1, "necE", 3],
  ["p", 2, "hyp"],
  ["r", 2, "impE", 6, 8],
  ["q", 2, "hyp"],
  ["r", 2, "impE", 7, 10],
  ["r", 1, "ouE", 5, sp(8, 9), sp(10, 11)],
  ["□r", 0, "necI", sp(4, 12)],
]);

// 16. Une règle ordinaire dans la boîte (sans import) : ⊢ □(p ∨ ¬p) par TE
juste("⊢ □(p ∨ ¬p) (tiers exclu dans la boîte)", [], "□(p ∨ ¬p)", [
  ["⊤", 1, "strict"],
  ["p ∨ ¬p", 1, "te"],
  ["□(p ∨ ¬p)", 0, "necI", sp(1, 2)],
]);

// 17. S4 : □p ⊢ □□□p
juste("S4 : □p ⊢ □□□p", ["□p"], "□□□p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["□p", 1, "necR", 1],
  ["⊤", 2, "strict"],
  ["□p", 2, "necR", 3],
  ["□□p", 1, "necI", sp(4, 5)],
  ["□□□p", 0, "necI", sp(2, 6)],
], "S4");

/* ---------- Preuves fausses ---------- */

fausse("réitération à travers une boîte", ["p"], "□p", [
  ["p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "reit", 1],
  ["□p", 0, "necI", sp(2, 3)],
], "à l'extérieur de la boîte stricte");

fausse("→E à travers une boîte", ["p", "p → q"], "□q", [
  ["p", 0, "hyp"],
  ["p → q", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["q", 1, "impE", 2, 1],
  ["□q", 0, "necI", sp(3, 4)],
], "à l'extérieur de la boîte stricte");

fausse("□E hors de toute boîte", ["□p"], "p", [
  ["□p", 0, "hyp"],
  ["p", 0, "necE", 1],
], "à l'intérieur d'une boîte stricte");

fausse("□E sur une formule qui n'est pas □φ", ["p"], "□p", [
  ["p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "necE", 1],
  ["□p", 0, "necI", sp(2, 3)],
], "n'est pas une nécessité");

fausse("□E : mauvaise conclusion", ["□p"], "□q", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["q", 1, "necE", 1],
  ["□q", 0, "necI", sp(2, 3)],
], "□E donne p");

fausse("□E qui garde le □ (demande R□)", ["□p"], "□□p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["□p", 1, "necE", 1],
  ["□□p", 0, "necI", sp(2, 3)],
], "R□");

fausse("□E sur une ligne déjà dans la boîte", ["□p"], "□p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "necE", 1],
  ["p", 1, "necE", 3],
  ["□p", 0, "necI", sp(2, 4)],
], "déjà dans la boîte");

fausse("□E à travers deux boîtes", ["□p"], "□□p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["⊤", 2, "strict"],
  ["p", 2, "necE", 1],
  ["□p", 1, "necI", sp(3, 4)],
  ["□□p", 0, "necI", sp(2, 5)],
], "deux boîtes");

fausse("□I sur une sous-preuve ordinaire", [], "□(p → p)", [
  ["p", 1, "hyp"],
  ["p", 1, "reit", 1],
  ["□p", 0, "necI", sp(1, 2)],
], "demande une boîte stricte");

fausse("□I qui oublie le □", [], "p → p", [
  ["⊤", 1, "strict"],
  ["p", 2, "hyp"],
  ["p → p", 1, "impI", sp(2, 2)],
  ["p → p", 0, "necI", sp(1, 3)],
], "avec le □");

fausse("□I : conclusion qui n'est pas □φ", [], "◇p", [
  ["⊤", 1, "strict"],
  ["◇p", 0, "necI", sp(1, 1)],
], "□I produit");

fausse("→I citant une boîte stricte", [], "⊤ → ⊤", [
  ["⊤", 1, "strict"],
  ["⊤ → ⊤", 0, "impI", sp(1, 1)],
], "boîte stricte, sans hypothèse");

fausse("boîte qui ne commence pas par ⊤", [], "□p", [
  ["p", 1, "strict"],
  ["□p", 0, "necI", sp(1, 1)],
], "marqueur ⊤");

fausse("boîte ouverte au niveau 0", [], "□⊤", [["⊤", 0, "strict"]], "s'ouvre en retrait");

fausse("boîte à deux crans", [], "□⊤", [
  ["⊤", 2, "strict"],
  ["□⊤", 0, "necI", sp(1, 1)],
], "un seul cran");

fausse("ligne d'une boîte fermée citée", ["□p"], "p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "necE", 1],
  ["□p", 0, "necI", sp(2, 3)],
  ["p", 0, "reit", 3],
], "n'est plus accessible");

fausse("□T en K", ["□p"], "p", [
  ["□p", 0, "hyp"],
  ["p", 0, "necT", 1],
], "pas valide en K");

fausse("□T sur une formule qui n'est pas □φ", ["p"], "p", [
  ["p", 0, "hyp"],
  ["p", 0, "necT", 1],
], "n'en est pas une", "T");

fausse("□T : mauvaise conclusion", ["□p"], "q", [
  ["□p", 0, "hyp"],
  ["q", 0, "necT", 1],
], "□T donne p", "S4");

fausse("R□ en K", ["□p"], "□□p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["□p", 1, "necR", 1],
  ["□□p", 0, "necI", sp(2, 3)],
], "transitive");

fausse("R□ en T", ["□p"], "□□p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["□p", 1, "necR", 1],
  ["□□p", 0, "necI", sp(2, 3)],
], "transitive", "T");

fausse("R□ sur ◇p en S4 (axiome 5)", ["◇p"], "□◇p", [
  ["◇p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["◇p", 1, "necR", 1],
  ["□◇p", 0, "necI", sp(2, 3)],
], "axiome 5", "S4");

fausse("R□ qui change la formule", ["□p"], "□□q", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["□q", 1, "necR", 1],
  ["□□q", 0, "necI", sp(2, 3)],
], "telle quelle", "S4");

fausse("R□ sur une formule non modale", ["p"], "□p", [
  ["p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "necR", 1],
  ["□p", 0, "necI", sp(2, 3)],
], "réitère une formule", "S5");

fausse("◇E sur une formule sans ◇", ["p"], "p", [["p", 0, "hyp"], ["p", 0, "posE", 1]], "◇E part de");
fausse("◇I : mauvaise conclusion", ["¬□¬p"], "◇q", [["¬□¬p", 0, "hyp"], ["◇q", 0, "posI", 1]], "◇I donne");
fausse("◇I : ◇p ne vient pas de p (il faut T)", ["p"], "◇p", [["p", 0, "hyp"], ["◇p", 0, "posI", 1]], "◇I part de", "T");

{
  const r = jugerPreuve(lignes([["p", 0, "hyp"], ["p", 0, "necT", 1]]), [f("p", "prop")], f("p", "prop"), { langage: "prop", derivees: false, intuitionniste: false, modal: "S5" });
  verifier("règle modale refusée en langage prop", !r.complete && (r.lignes[1].message ?? "").includes("logique modale"));
}

fausse("preuve non terminée dans une boîte", [], "□⊤", [["⊤", 1, "strict"]], "encore dans une sous-preuve");
fausse("mauvaise conclusion", ["□p"], "□q", [["□p", 0, "hyp"]], "doit être la conclusion");

/* ---------- Non-théorèmes : aucune preuve ne passe (les invalides ne sont pas prouvables) ---------- */

// p → □p : tentative naïve
fausse("tentative p ⊢ □p par réitération", ["p"], "□p", [
  ["p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["p", 1, "reit", 1],
  ["□p", 0, "necI", sp(2, 3)],
], "boîte stricte", "S5");
// □p ⊢ □□p en K : tentative par réitération
fausse("tentative □p ⊢ □□p par réitération (K)", ["□p"], "□□p", [
  ["□p", 0, "hyp"],
  ["⊤", 1, "strict"],
  ["□p", 1, "reit", 1],
  ["□□p", 0, "necI", sp(2, 3)],
], "à l'extérieur de la boîte stricte");

/* ---------- Le système par défaut est K, et les règles non modales restent intactes ---------- */

{
  const sansModal = jugerPreuve(lignes(K1), [f("□(p → q)", "modale"), f("□p", "modale")], f("□q", "modale"), { langage: "modale", derivees: false, intuitionniste: false });
  verifier("sans champ `modal` : K par défaut", sansModal.complete);
  const classique = jugerPreuve(
    lignes([["p → q", 0, "hyp"], ["p", 0, "hyp"], ["q", 0, "impE", 1, 2]]),
    [f("p → q", "modale"), f("p", "modale")],
    f("q", "modale"),
    { langage: "modale", derivees: false, intuitionniste: false, modal: "S5" },
  );
  verifier("une preuve classique reste acceptée en langage modal", classique.complete);
  verifier("chaque règle modale a nom, titre et aide", (["strict", "necI", "necE", "necT", "necR", "posI", "posE"] as RegleDN[]).every((r) => REGLES[r].nom && REGLES[r].titre && REGLES[r].aide && REGLES[r].famille === "modale"));
  verifier("refs de □I : une sous-preuve ; □E : une ligne ; boîte : aucune", REGLES.necI.refs.join() === "s" && REGLES.necE.refs.join() === "l" && REGLES.strict.refs.length === 0);
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
