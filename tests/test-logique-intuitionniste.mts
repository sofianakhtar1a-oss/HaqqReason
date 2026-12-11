/*
 * Tests de la logique intuitionniste : modèles de Kripke, G4ip, contre-modèles vérifiés, traductions.
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import { atomes } from "../src/lib/logique-formelle/syntaxe/outils";
import { statut } from "../src/lib/logique-formelle/semantique/classique";
import {
  consequenceIntuitionniste, ecrireArbreG4, equivalentesIntuitionniste, fermetureOrdre, force, mondesOu, prouvableIntuitionniste,
  traductionGodelGentzen, traductionGodelMcKinseyTarski, verifierMonotonie, type ModeleIntuitionniste,
} from "../src/lib/logique-formelle/semantique/intuitionniste";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const P = (s: string) => f(s, "prop");

/** Vérifie en bloc un contre-modèle. */
function contreModeleOk(premisses: Formule[], conclusion: Formule, r: ReturnType<typeof consequenceIntuitionniste>): boolean {
  const cm = r.contreModele;
  if (!cm) return false;
  return verifierMonotonie(cm.modele).ok && premisses.every((p) => force(cm.modele, cm.monde, p)) && !force(cm.modele, cm.monde, conclusion);
}

/* ---------- Modèles de Kripke ---------- */
const M1: ModeleIntuitionniste = { mondes: ["a", "b", "c"], ordre: [["a", "b"], ["b", "c"]], valuation: { p: ["c"], q: ["b", "c"] } };
verifier("clôture réflexive-transitive", JSON.stringify(fermetureOrdre(M1).get("a")) === JSON.stringify(["a", "b", "c"]));
verifier("clôture : un monde se prolonge lui-même", JSON.stringify(fermetureOrdre(M1).get("c")) === JSON.stringify(["c"]));
verifier("monotonie ok", verifierMonotonie(M1).ok);
{
  const mauvais: ModeleIntuitionniste = { ...M1, valuation: { p: ["b"] } };
  const v = verifierMonotonie(mauvais);
  verifier("monotonie violée avec témoin", !v.ok && v.temoin?.atome === "p" && v.temoin.de === "b" && v.temoin.vers === "c", v.message);
}
verifier("force : p en c", force(M1, "c", P("p")));
verifier("force : ¬p en a (p sera vrai plus tard)", !force(M1, "a", P("¬p")));
verifier("force : ¬¬p en a", force(M1, "a", P("¬¬p")));
verifier("force : p → q en a", force(M1, "a", P("p → q")));
verifier("force : q → p en a faux", !force(M1, "a", P("q → p")));
verifier("force : p ∨ ¬p en a faux (tiers exclu)", !force(M1, "a", P("p ∨ ¬p")));
verifier("force : p ∨ ¬p en c", force(M1, "c", P("p ∨ ¬p")));
verifier("force : ⊥ jamais", !force(M1, "c", P("⊥")));
verifier("force : ⊤ toujours", force(M1, "a", P("⊤")));
verifier("force : p ↔ q en b faux", !force(M1, "b", P("p ↔ q")));
verifier("force : p ↔ q en c", force(M1, "c", P("p ↔ q")));
verifier("force : persistance", ["a", "b", "c"].every((w) => !force(M1, w, P("q → p")) || fermetureOrdre(M1).get(w)!.every((v) => force(M1, v, P("q → p")))));
verifier("mondesOu", JSON.stringify(mondesOu(M1, P("q"))) === JSON.stringify(["b", "c"]));
{
  // Un modèle avec préordre non antisymétrique : deux mondes équivalents.
  const Mc: ModeleIntuitionniste = { mondes: ["x", "y"], ordre: [["x", "y"], ["y", "x"]], valuation: { p: ["x", "y"] } };
  verifier("préordre avec cycle", force(Mc, "x", P("p ∨ ¬p")) && verifierMonotonie(Mc).ok);
  const Mc2: ModeleIntuitionniste = { mondes: ["x", "y"], ordre: [["x", "y"], ["y", "x"]], valuation: { p: ["x"] } };
  verifier("monotonie violée dans un cycle", !verifierMonotonie(Mc2).ok);
}
{
  let leve = false;
  try {
    force({ mondes: ["a"], ordre: [["a", "z"]], valuation: {} }, "a", P("p"));
  } catch {
    leve = true;
  }
  verifier("monde inconnu refusé", leve);
}

/* ---------- Prouvables ---------- */
const prouvables: string[] = [
  "p → p", "p → (q → p)", "(p → (q → r)) → ((p → q) → (p → r))", "p ∧ q → p", "p ∧ q → q", "p → p ∨ q", "q → p ∨ q",
  "(p → r) → ((q → r) → (p ∨ q → r))", "p → (q → p ∧ q)", "⊥ → p", "¬p → (p → q)", "p → ¬¬p", "¬¬¬p ↔ ¬p", "¬¬¬p → ¬p", "¬p → ¬¬¬p",
  "¬¬(p ∨ ¬p)", "¬(p ∧ ¬p)", "¬¬(¬¬p → p)", "¬¬((p → q) ∨ (q → p))", "¬¬(((p → q) → p) → p)",
  "(p → q) → (¬q → ¬p)", "(p → ¬q) → (q → ¬p)", "(p → ¬q) ↔ (q → ¬p)", "(p → ¬q) ↔ ¬(p ∧ q)", "¬(p ∨ q) ↔ (¬p ∧ ¬q)", "(¬p ∨ ¬q) → ¬(p ∧ q)",
  "¬p ∧ ¬q → ¬(p ∨ q)", "¬(p ∨ q) → ¬p", "¬(p ∨ q) → ¬q",
  "p ∧ (q ∨ r) ↔ (p ∧ q) ∨ (p ∧ r)", "p ∨ (q ∧ r) ↔ (p ∨ q) ∧ (p ∨ r)", "(p ∧ q) ∨ (p ∧ r) → p ∧ (q ∨ r)",
  "(p ∨ q) ∧ ¬p → q ∨ ⊥", "p ∧ ¬p → q", "(p → q) ∧ (p → r) ↔ (p → q ∧ r)", "(p → r) ∧ (q → r) ↔ (p ∨ q → r)",
  "(p ∧ q → r) ↔ (p → (q → r))", "(p → q) → ((q → r) → (p → r))", "p → ¬¬p ∧ p", "¬¬p ∧ ¬¬q ↔ ¬¬(p ∧ q)", "¬¬(p → q) → (¬¬p → ¬¬q)",
  "(¬¬p → ¬¬q) → ¬¬(p → q)", "¬(p → q) → ¬¬p", "¬(p → q) → ¬q", "¬¬p ∧ ¬q → ¬(p → q)", "(p ∨ q) → (¬p → q) ∨ ⊥", "¬p ∨ q → (p → q)",
  "p ∨ p ↔ p", "p ∧ p ↔ p", "p ∨ q ↔ q ∨ p", "p ∧ q ↔ q ∧ p", "(p ∧ q) ∧ r ↔ p ∧ (q ∧ r)", "(p ∨ q) ∨ r ↔ p ∨ (q ∨ r)",
  "p ∧ ⊤ ↔ p", "p ∨ ⊥ ↔ p", "p ∨ ⊤ ↔ ⊤", "p ∧ ⊥ ↔ ⊥", "⊤", "¬⊥", "¬¬⊤", "p → ⊤", "⊥ → ⊥", "¬⊤ ↔ ⊥",
  "(p → q) → (¬¬p → ¬¬q)", "¬¬(p ∧ q) → ¬¬p", "((p → q) → q) → ((q → p) → p) ∨ ⊤", "(((p → q) → q) → q) → (p → q)",
  "(p ↔ q) → (q ↔ p)", "(p ↔ q) ∧ (q ↔ r) → (p ↔ r)", "p ↔ p", "(p ↔ q) ↔ (q ↔ p)", "¬(p ↔ ¬p)",
  "(p → q) ∧ p → q", "((p → q) → p) → ((p → q) → q)", "p → (¬p → q)", "¬¬(p ∨ q ∨ ¬p)", "¬¬p → (¬q → ¬(p → q))",
  "((p ∧ q) → r) → (p → (q → r))", "(p → (q → r)) → ((p ∧ q) → r)", "(p ∨ q → r) → (p → r)", "(p ∨ q → r) → (q → r)",
  "(p → q ∨ r) ∧ (q → s) ∧ (r → s) → (p → s)", "¬¬¬¬p ↔ ¬¬p", "¬(¬p ∧ ¬¬p)", "¬¬(p ∨ ¬p) ∧ ¬¬(q ∨ ¬q)",
  "(p → (q → r)) → (q → (p → r))", "((p → q) → r) → (q → r)", "((p → q) → r) → (¬p → r) ∨ ⊤",
];
for (const s of prouvables) {
  const r = prouvableIntuitionniste(P(s));
  verifier(`prouvable : ${s}`, r.prouvable === true && !!r.arbre && r.arbre.premisses.length >= 0, r.message);
}

/* ---------- Non prouvables : contre-modèle vérifié ---------- */
const nonProuvables: string[] = [
  "p ∨ ¬p", "¬¬p → p", "((p → q) → p) → p", "(p → q) ∨ (q → p)", "¬(p ∧ q) → ¬p ∨ ¬q", "(¬p → ¬q) → (q → p)", "(¬q → ¬p) → (p → q)",
  "(p → q) → (¬p ∨ q)", "(¬p → q) → (¬q → p)", "p ∨ (p → q)", "(p → q ∨ r) → (p → q) ∨ (p → r)",
  "¬¬p ∧ ¬¬q → p", "(¬¬p → p) → (p ∨ ¬p)", "¬p ∨ ¬¬p", "(p → q) → (q ∨ ¬p)",
  "¬(p ∧ q) ↔ (¬p ∨ ¬q)", "(¬p ∨ q) ↔ (p → q)", "¬(p → q) → p ∧ ¬q", "¬¬(p → q) → (p → q)", "((p → q) → q) → (p ∨ q)",
  "(p ∨ q) ↔ ((p → q) → q)", "(¬¬p → ¬¬q) → (p → q)", "(¬p → p) → p", "(p ↔ q) ∨ ¬(p ↔ q)",
  "¬¬(p ∨ q) → (¬¬p ∨ ¬¬q)", 
  "(p → q) ∨ (q → r) ∨ (r → p)", "p", "⊥", "p ∧ ¬p", "p → q", "¬p", "p ∨ q", "p ∧ q", "(p → q) → p",
  "¬(p ∧ q ∧ r) → ¬p ∨ ¬q ∨ ¬r", 
];
for (const s of nonProuvables) {
  const phi = P(s);
  const r = prouvableIntuitionniste(phi);
  verifier(`non prouvable : ${s}`, r.prouvable === false && contreModeleOk([], phi, r), r.message);
}

/* ---------- Cas nommés ---------- */
const nonP = (s: string) => prouvableIntuitionniste(P(s)).prouvable === false;
const oui = (s: string) => prouvableIntuitionniste(P(s)).prouvable === true;
verifier("tiers exclu non prouvable", nonP("p ∨ ¬p"));
verifier("¬¬(p ∨ ¬p) prouvable", oui("¬¬(p ∨ ¬p)"));
verifier("¬¬p → p non prouvable", nonP("¬¬p → p"));
verifier("p → ¬¬p prouvable", oui("p → ¬¬p"));
verifier("¬¬¬p ↔ ¬p prouvable", oui("¬¬¬p ↔ ¬p"));
verifier("loi de Peirce non prouvable", nonP("((p → q) → p) → p"));
verifier("Dummett non prouvable", nonP("(p → q) ∨ (q → p)"));
verifier("De Morgan 1 prouvable", oui("¬(p ∨ q) ↔ ¬p ∧ ¬q"));
verifier("De Morgan 2 (sens facile) prouvable", oui("¬p ∨ ¬q → ¬(p ∧ q)"));
verifier("De Morgan 2 (sens difficile) non prouvable", nonP("¬(p ∧ q) → ¬p ∨ ¬q"));
verifier("De Morgan faible : ¬¬ ... ¬(p ∧ q) → ¬¬(¬p ∨ ¬q)", oui("¬(p ∧ q) → ¬¬(¬p ∨ ¬q)"));
verifier("contraposition p → q ⊢ ¬q → ¬p", oui("(p → q) → (¬q → ¬p)"));
verifier("contraposition inverse non prouvable", nonP("(¬q → ¬p) → (p → q)"));
verifier("(¬p → ¬q) → (q → p) non prouvable", nonP("(¬p → ¬q) → (q → p)"));
verifier("(¬p → ¬q) → (¬¬q → ¬¬p) prouvable", oui("(¬p → ¬q) → (¬¬q → ¬¬p)"));
verifier("ex falso", oui("⊥ → p"));
verifier("élimination de la double négation sur ¬: ¬¬¬p → ¬p", oui("¬¬¬p → ¬p"));
verifier("implication matérielle: p → q ⊢ ¬p ∨ q non", nonP("(p → q) → ¬p ∨ q"));
verifier("¬p ∨ q ⊢ p → q", oui("¬p ∨ q → (p → q)"));
verifier("distributivité ∧/∨", oui("p ∧ (q ∨ r) ↔ (p ∧ q) ∨ (p ∧ r)"));
verifier("distributivité ∨/∧", oui("p ∨ (q ∧ r) ↔ (p ∨ q) ∧ (p ∨ r)"));
verifier("distributivité → sur ∧", oui("(p → q ∧ r) ↔ (p → q) ∧ (p → r)"));
verifier("distributivité → sur ∨ (droite) non prouvable", nonP("(p → q ∨ r) → (p → q) ∨ (p → r)"));
verifier("distributivité ∨ → (gauche) prouvable", oui("(p ∨ q → r) ↔ (p → r) ∧ (q → r)"));
verifier("Kreisel–Putnam non prouvable", nonP("(¬p → q ∨ r) → (¬p → q) ∨ (¬p → r)"));
verifier("Scott non prouvable", nonP("((¬¬p → p) → p ∨ ¬p) → ¬¬p ∨ ¬p"));
verifier("Gödel–Dummett : ¬¬ de Dummett prouvable", oui("¬¬((p → q) ∨ (q → p))"));
verifier("Weak excluded middle ¬p ∨ ¬¬p non prouvable (Jankov)", nonP("¬p ∨ ¬¬p"));

/* ---------- Conséquence et équivalence ---------- */
{
  const r1 = consequenceIntuitionniste([P("p → q"), P("p")], P("q"));
  verifier("conséquence : modus ponens", r1.prouvable === true);
  const r2 = consequenceIntuitionniste([P("¬¬p")], P("p"));
  verifier("conséquence : ¬¬p ⊬ p, contre-modèle", r2.prouvable === false && contreModeleOk([P("¬¬p")], P("p"), r2));
  const r3 = consequenceIntuitionniste([P("p ∨ q"), P("¬p")], P("q"));
  verifier("syllogisme disjonctif intuitionniste", r3.prouvable === true);
  const r4 = consequenceIntuitionniste([P("¬(p ∧ q)"), P("p")], P("¬q"));
  verifier("¬(p ∧ q), p ⊢ ¬q", r4.prouvable === true);
  const r5 = consequenceIntuitionniste([P("¬(p ∧ q)")], P("¬p ∨ ¬q"));
  verifier("¬(p ∧ q) ⊬ ¬p ∨ ¬q", r5.prouvable === false && contreModeleOk([P("¬(p ∧ q)")], P("¬p ∨ ¬q"), r5));
  const r6 = consequenceIntuitionniste([P("⊥")], P("q"));
  verifier("⊥ ⊢ q", r6.prouvable === true);
  const r7 = consequenceIntuitionniste([], P("p"));
  verifier("⊬ p, contre-modèle", r7.prouvable === false && contreModeleOk([], P("p"), r7));
  const r8 = consequenceIntuitionniste([P("p → q"), P("q → r")], P("p → r"));
  verifier("syllogisme hypothétique", r8.prouvable === true);
  const r9 = consequenceIntuitionniste([P("(p → q) → q")], P("p ∨ q"));
  verifier("(p → q) → q ⊬ p ∨ q", r9.prouvable === false && contreModeleOk([P("(p → q) → q")], P("p ∨ q"), r9));
  verifier("équivalence : ¬¬¬p ≡ ¬p", equivalentesIntuitionniste(P("¬¬¬p"), P("¬p")).equivalentes === true);
  verifier("équivalence : p ∧ q ≡ q ∧ p", equivalentesIntuitionniste(P("p ∧ q"), P("q ∧ p")).equivalentes === true);
  const eq1 = equivalentesIntuitionniste(P("¬¬p"), P("p"));
  verifier("non équivalence : ¬¬p, p (sens p ← ¬¬p)", eq1.equivalentes === false && eq1.sensEchoue === "a ⊢ b" && !!eq1.contreModele);
  const eq2 = equivalentesIntuitionniste(P("p → q"), P("¬p ∨ q"));
  verifier("non équivalence : p → q, ¬p ∨ q", eq2.equivalentes === false && eq2.sensEchoue === "a ⊢ b");
  verifier("équivalence : p → (q → r) ≡ p ∧ q → r", equivalentesIntuitionniste(P("p → (q → r)"), P("p ∧ q → r")).equivalentes === true);
  verifier("équivalence : ¬(p ∨ q) ≡ ¬p ∧ ¬q", equivalentesIntuitionniste(P("¬(p ∨ q)"), P("¬p ∧ ¬q")).equivalentes === true);
  verifier("non équivalence : ¬(p ∧ q), ¬p ∨ ¬q", equivalentesIntuitionniste(P("¬(p ∧ q)"), P("¬p ∨ ¬q")).equivalentes === false);
  verifier("équivalence : ¬p ≡ p → ⊥", equivalentesIntuitionniste(P("¬p"), P("p → ⊥")).equivalentes === true);
  verifier("connecteur refusé : ou exclusif", (() => {
    try {
      prouvableIntuitionniste(P("p ⊕ q"));
      return false;
    } catch {
      return true;
    }
  })());
  const arbre = prouvableIntuitionniste(P("p → p")).arbre;
  verifier("arbre de preuve affichable", !!arbre && ecrireArbreG4(arbre).includes("p"), arbre ? ecrireArbreG4(arbre) : "");
  const arbre2 = prouvableIntuitionniste(P("(p → q) → (¬q → ¬p)")).arbre;
  verifier("arbre de preuve : données simples sérialisables", !!arbre2 && JSON.stringify(arbre2).length > 20 && JSON.parse(JSON.stringify(arbre2)).regle === arbre2.regle);
}

/* ---------- Générateur et recoupements ---------- */
let graine = 987654;
const alea = (k: number) => {
  graine = (graine * 1103515245 + 12345) & 0x7fffffff;
  return (graine >> 8) % k;
};
function gen(d: number): string {
  if (d === 0) return ["p", "q", "r", "p", "q", "⊥"][alea(6)];
  switch (alea(6)) {
    case 0: return `¬${gen(d - 1)}`;
    case 1: return `(${gen(d - 1)} ∧ ${gen(d - 1)})`;
    case 2: return `(${gen(d - 1)} ∨ ${gen(d - 1)})`;
    case 3: return `(${gen(d - 1)} → ${gen(d - 1)})`;
    case 4: return `(${gen(d - 1)} → ${gen(d - 1)})`;
    default: return `(${gen(d - 1)} ↔ ${gen(d - 1)})`;
  }
}

// Petits modèles : tous les arbres/chaînes de 3 mondes, toutes les valuations monotones sur p, q, r.
function petitsModeles(atomesVoulus: string[]): ModeleIntuitionniste[] {
  const cadres: [string, string][][] = [[], [["0", "1"]], [["0", "1"], ["1", "2"]], [["0", "1"], ["0", "2"]], [["0", "1"], ["0", "2"], ["1", "2"]]];
  const sortie: ModeleIntuitionniste[] = [];
  const mondes = ["0", "1", "2"];
  for (const ordre of cadres) {
    const base: ModeleIntuitionniste = { mondes, ordre, valuation: {} };
    const succ = fermetureOrdre(base);
    const bits = atomesVoulus.length * 3;
    for (let code = 0; code < 2 ** bits; code++) {
      const valuation: Record<string, string[]> = {};
      atomesVoulus.forEach((a, i) => (valuation[a] = mondes.filter((_, j) => (code >> (i * 3 + j)) & 1)));
      const M = { mondes, ordre, valuation };
      void succ;
      if (verifierMonotonie(M).ok) sortie.push(M);
    }
  }
  return sortie;
}
const modelesPQ = petitsModeles(["p", "q"]);
const modelesPQR = petitsModeles(["p", "q", "r"]);
verifier("des petits modèles à énumérer", modelesPQ.length > 100, String(modelesPQ.length));
{
  let nbProuvables = 0;
  let nbNon = 0;
  for (let i = 0; i < 80; i++) {
    const s = gen(3);
    const phi = P(s);
    const at = atomes(phi);
    const r = prouvableIntuitionniste(phi);
    if (r.prouvable === true) {
      nbProuvables++;
      // Correction : forcé partout dans tous les petits modèles, et classiquement valide.
      const ms = at.every((a) => ["p", "q"].includes(a)) ? modelesPQ : modelesPQR;
      verifier(`prouvable ⇒ forcé partout : ${s}`, ms.every((M) => M.mondes.every((w) => force(M, w, phi))));
      verifier(`prouvable ⇒ tautologie classique : ${s}`, statut(phi).statut === "tautologie");
    } else {
      nbNon++;
      verifier(`non prouvable ⇒ contre-modèle vérifié : ${s}`, r.prouvable === false && contreModeleOk([], phi, r), r.message);
    }
  }
  verifier("recoupement : des cas des deux sortes", nbProuvables > 5 && nbNon > 5, `${nbProuvables}/${nbNon}`);
}

/* ---------- Gödel–Gentzen, Glivenko ---------- */
{
  let tauto = 0;
  let nonTauto = 0;
  for (let i = 0; i < 80; i++) {
    let s = gen(3);
    while (s.length > 26) s = gen(3);
    const phi = P(s);
    const classique = statut(phi).statut === "tautologie";
    const gg = prouvableIntuitionniste(traductionGodelGentzen(phi)).prouvable;
    verifier(`Gödel–Gentzen : classiquement valide ⇔ traduction prouvable : ${s}`, gg === classique);
    if (classique) {
      tauto++;
      verifier(`Glivenko : ¬¬φ prouvable : ${s}`, prouvableIntuitionniste(P(`¬¬(${s})`)).prouvable === true);
    } else {
      nonTauto++;
      verifier(`non tautologie : ¬¬φ non prouvable : ${s}`, prouvableIntuitionniste(P(`¬¬(${s})`)).prouvable === false);
    }
  }
  verifier("Glivenko : assez de tautologies testées", tauto >= 8 && nonTauto >= 8, `${tauto}/${nonTauto}`);
  const tautologies = [
    "p ∨ ¬p", "¬¬p → p", "((p → q) → p) → p", "(p → q) ∨ (q → p)", "¬(p ∧ q) → ¬p ∨ ¬q", "(¬p → ¬q) → (q → p)", "(p → q) → (¬p ∨ q)",
    "p ∨ (p → q)", "¬¬p ∨ ¬p", "(p → q ∨ r) → (p → q) ∨ (p → r)", "((p → q) → q) → (p ∨ q)", "(p ∨ q) ↔ ((p → q) → q)",
  ];
  for (const s of tautologies) {
    verifier(`Glivenko sur un classique célèbre : ${s}`, statut(P(s)).statut === "tautologie" && prouvableIntuitionniste(P(`¬¬(${s})`)).prouvable === true);
    verifier(`Gödel–Gentzen sur un classique célèbre : ${s}`, prouvableIntuitionniste(traductionGodelGentzen(P(s))).prouvable === true);
  }
  verifier("GG de p : ¬¬p", JSON.stringify(traductionGodelGentzen(P("p"))) === JSON.stringify(P("¬¬p")));
  verifier("GG de p ∨ q : ¬(¬¬¬p ∧ ¬¬¬q)", JSON.stringify(traductionGodelGentzen(P("p ∨ q"))) === JSON.stringify(P("¬(¬¬¬p ∧ ¬¬¬q)")));
}

/* ---------- Gödel–McKinsey–Tarski ---------- */
{
  const S4 = f("p → p", "modale");
  void S4;
  const T = traductionGodelMcKinseyTarski;
  const M = (s: string) => f(s, "modale");
  verifier("GMT : p ↦ □p", JSON.stringify(T(P("p"))) === JSON.stringify(M("□p")));
  verifier("GMT : p → q ↦ □(□p → □q)", JSON.stringify(T(P("p → q"))) === JSON.stringify(M("□(□p → □q)")));
  verifier("GMT : ¬p ↦ □¬□p", JSON.stringify(T(P("¬p"))) === JSON.stringify(M("□¬□p")));
  verifier("GMT : p ∨ q ↦ □p ∨ □q", JSON.stringify(T(P("p ∨ q"))) === JSON.stringify(M("□p ∨ □q")));
  verifier("GMT : ∧", JSON.stringify(T(P("p ∧ q"))) === JSON.stringify(M("□p ∧ □q")));
  verifier("GMT : ⊥ ↦ ⊥", JSON.stringify(T(P("⊥"))) === JSON.stringify(M("⊥")));
  // Fidélité sémantique : sur un modèle de Kripke (préordre = cadre S4), w ⊩ φ ⇔ w ⊨ T(φ) au sens modal.
  const evS4 = (Mo: ModeleIntuitionniste, w: string, g: Formule): boolean => {
    const apres = fermetureOrdre(Mo);
    switch (g.t) {
      case "atome": return Mo.valuation[g.nom]?.includes(w) ?? false;
      case "vrai": return true;
      case "faux": return false;
      case "un": return g.op === "non" ? !evS4(Mo, w, g.f) : (apres.get(w) ?? []).every((v) => evS4(Mo, v, g.f));
      case "bin":
        if (g.op === "et") return evS4(Mo, w, g.g) && evS4(Mo, w, g.d);
        if (g.op === "ou") return evS4(Mo, w, g.g) || evS4(Mo, w, g.d);
        if (g.op === "imp") return !evS4(Mo, w, g.g) || evS4(Mo, w, g.d);
        throw new Error("connecteur inattendu");
      default: throw new Error("formule inattendue");
    }
  };
  let ok = 0;
  for (let i = 0; i < 60; i++) {
    const s = gen(3);
    const phi = P(s);
    const tr = T(phi);
    const modeles = modelesPQ.filter((_, k) => k % 7 === i % 7);
    const accord = atomes(phi).every((a) => a === "p" || a === "q") && modeles.every((Mo) => Mo.mondes.every((w) => force(Mo, w, phi) === evS4(Mo, w, tr)));
    if (atomes(phi).every((a) => a === "p" || a === "q")) {
      ok++;
      verifier(`GMT : forcing = vérité S4 de la traduction : ${s}`, accord);
    }
  }
  verifier("GMT : assez de formules comparées", ok >= 15, String(ok));
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
