/*
 * Les tests du moteur de l'espace « Logique » : analyse, écriture, sémantiques, preuves, diagnostics, et la
 * vérification de toutes les clés des exercices.
 */
import { analyser, analyserSequent } from "../src/lib/logique-formelle/syntaxe/analyseur";
import { ecrire, enPolonaise, depuisPolonaise } from "../src/lib/logique-formelle/syntaxe/ecrire";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";
import { atomes, sousFormules, substituer, variablesLibres, alphaEquivalentes } from "../src/lib/logique-formelle/syntaxe/outils";
import { memeFormule } from "../src/lib/logique-formelle/syntaxe/ast";
import { colonne, completFonctionnellement, consequence, equivalentes, estFNC, estFND, estFNN, fncCanonique, fndCanonique, statut, tableDeVerite, versFNC, versFND, versFNN } from "../src/lib/logique-formelle/semantique/classique";
import { chercherModele, consequencePO, decrireStructure, equivalentesPO, satisfait } from "../src/lib/logique-formelle/semantique/premier-ordre";
import { tableauAutomatique } from "../src/lib/logique-formelle/preuves/tableaux";
import { corrigerFormalisation } from "../src/lib/logique-formelle/diagnostic/formalisation";
import { jugerHilbert, SYSTEMES_HILBERT } from "../src/lib/logique-formelle/preuves/hilbert";
import { prouverSequent, verifierArbre } from "../src/lib/logique-formelle/preuves/sequents";
import { clausesDeFormules, dpll, jugerUnificateur, refuter, unifier, verifierPas } from "../src/lib/logique-formelle/preuves/resolution";
import { jugerPreuve, type LigneDN, type Ref, type RegleDN, type Systeme } from "../src/lib/logique-formelle/preuves/deduction-naturelle";

let echecs = 0;
let total = 0;
export function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}

/* ---------- Analyse et écriture ---------- */

function lit(source: string, attendu: string, langage: LangageId = "prop") {
  const r = analyser(source, langage);
  if (!r.ok) {
    verifier(`analyse « ${source} »`, false, r.erreur.message);
    return;
  }
  const ecrit = ecrire(r.valeur);
  verifier(`écriture « ${source} »`, ecrit === attendu, `obtenu « ${ecrit} », attendu « ${attendu} »`);
  // L'écriture se relit en le même arbre.
  const relu = analyser(ecrit, langage);
  verifier(`relecture « ${ecrit} »`, relu.ok && memeFormule(relu.valeur, r.valeur), relu.ok ? ecrire(relu.valeur) : relu.erreur.message);
}

function refuse(source: string, langage: LangageId = "prop", morceau?: string) {
  const r = analyser(source, langage);
  verifier(`refus « ${source} »`, !r.ok && (!morceau || r.erreur.message.includes(morceau)), r.ok ? `accepté : ${ecrire(r.valeur)}` : r.erreur.message);
}

// Propositionnel : symboles, raccourcis, mots, priorités.
lit("p", "p");
lit("¬p ∧ q", "¬p ∧ q");
lit("~p & q", "¬p ∧ q");
lit("!p /\\ q", "¬p ∧ q");
lit("p -> q", "p → q");
lit("p => q", "p → q");
lit("p ⊃ q", "p → q");
lit("p <-> q", "p ↔ q");
lit("p <=> q", "p ↔ q");
lit("p | q", "p ∨ q");
lit("p v q", "p ∨ q");
lit("p et q", "p ∧ q");
lit("non p ou q", "¬p ∨ q");
lit("p implique q", "p → q");
lit("p ssi q", "p ↔ q");
lit("p xor q", "p ⊕ q");
lit("p ∧ q ∨ r", "p ∧ q ∨ r");
lit("p ∧ (q ∨ r)", "p ∧ (q ∨ r)");
lit("(p ∧ q) ∧ r", "p ∧ q ∧ r");
lit("p ∧ (q ∧ r)", "p ∧ (q ∧ r)");
lit("p → q → r", "p → (q → r)");
lit("(p → q) → r", "(p → q) → r");
lit("p ∨ q → r", "p ∨ q → r");
lit("p → q ↔ ¬q → ¬p", "(p → q) ↔ (¬q → ¬p)");
lit("¬(p ∧ q)", "¬(p ∧ q)");
lit("¬¬p", "¬¬p");
lit("p1 ∧ p_2 ∧ p₃", "p₁ ∧ p₂ ∧ p₃");
lit("P → Q", "P → Q");
lit("⊤ ∨ ⊥", "⊤ ∨ ⊥");
lit("p ↑ q", "p ↑ q");
lit("(p ↓ q) ↓ r", "(p ↓ q) ↓ r");
lit("[p ∧ q] → r", "p ∧ q → r");
lit("φ → (ψ → φ)", "φ → (ψ → φ)");
refuse("p ↔ q ↔ r", "prop", "parenthèses");
refuse("p ∧ q ↑ r", "prop", "parenthèses");
refuse("p ∨ q ⊕ r", "prop", "parenthèses");
refuse("p ∧", "prop", "Il manque une formule après");
refuse("(p ∧ q", "prop", "jamais fermée");
refuse("p ∧ q)", "prop", "en trop");
refuse("p q", "prop", "connecteur");
refuse("pq", "prop", "une seule lettre");
refuse("p ≡ q", "prop", "métalangage");
refuse("∀x Fx", "prop", "quantificateurs");
refuse("", "prop");

// Premier ordre.
lit("∀x(Fx → Gx)", "∀x(Fx → Gx)", "po");
lit("∀x Fx → Gx", "(∀x Fx) → Gx", "po");
lit("∀xFx", "∀x Fx", "po");
lit("∃x(Fx ∧ Gx)", "∃x(Fx ∧ Gx)", "po");
lit("∀x∃y Rxy", "∀x∃y Rxy", "po");
lit("∀x ∃y R(x, y)", "∀x∃y Rxy", "po");
lit("Rab", "Rab", "po");
lit("R(a,b)", "Rab", "po");
lit("Homme(socrate)", "Homme(socrate)", "po");
lit("∀x(Homme(x) → Mortel(x))", "∀x(Homme(x) → Mortel(x))", "po");
lit("a = b", "a = b", "po");
lit("a ≠ b", "a ≠ b", "po");
lit("¬a = b", "a ≠ b", "po");
lit("f(x) = g(a, b)", "f(x) = g(a, b)", "po");
lit("x + y = y + x", "x + y = y + x", "po");
lit("(x + y) × z = x × z + y × z", "(x + y) × z = x × z + y × z", "po");
lit("∃!x Fx", "∃!x Fx", "po");
lit("(x)Fx", "∀x Fx", "po");
lit("(∀x)(Fx → Gx)", "∀x(Fx → Gx)", "po");
lit("(∃x)Fx", "∃x Fx", "po");
lit("∀x, Fx → Gx", "∀x(Fx → Gx)", "po");
lit("∀x ∈ e, Fx", "∀x(x ∈ e → Fx)", "po");
lit("∃x > 0, Fx", "∃x(x > 0 ∧ Fx)", "po");
lit("Fv", "Fv", "po");
lit("Fa v Gb", "Fa ∨ Gb", "po");
lit("P", "P", "po");
lit("x ∉ y", "x ∉ y", "po");
lit("φ(x) → ∃y φ(y)", "φ(x) → ∃y φ(y)", "po");
refuse("∀a Fa", "po", "constante");
refuse("∀X Xa", "po", "second ordre");
refuse("a", "po", "terme");
lit("∀X(Xa → Xb)", "∀X(Xa → Xb)", "so");
lit("E!a → ∃x x = a", "E!a → ∃x(x = a)", "libre");

// Modales et autres langages.
lit("□p → p", "□p → p", "modale");
lit("[]p -> <>p", "□p → ◇p", "modale");
lit("◇□p → □p", "◇□p → □p", "modale");
lit("□(p → q) → (□p → □q)", "□(p → q) → (□p → □q)", "modale");
refuse("Gp", "modale");
lit("Gp → Fp", "G p → F p", "temporelle");
lit("p → GPp", "p → G P p", "temporelle");
lit("p U q", "p U q", "ltl");
lit("G(p → F q)", "G(p → F q)", "ltl");
lit("X p ∧ p U q", "X p ∧ p U q", "ltl");
lit("AG(p → AF q)", "AG(p → AF q)", "ctl");
lit("E[p U q]", "E[p U q]", "ctl");
lit("K_a p → p", "Kₐ p → p", "epistemique");
lit("K_b p → K_b K_b p", "K_b p → K_b K_b p", "epistemique");
lit("C_{a,b} p", "C_{a,b} p", "epistemique");
lit("[!p]K_a p", "[!p]Kₐ p", "epistemique");
lit("O p → P p", "O p → P p", "deontique");
lit("F p ↔ O ¬p", "F p ↔ O¬p", "deontique");
lit("[a;b]p ↔ [a][b]p", "[a ; b]p ↔ [a][b]p", "dynamique");
lit("<a*>p", "⟨a*⟩p", "dynamique");
lit("[p?]q ↔ (p → q)", "[p?]q ↔ (p → q)", "dynamique");
lit("[a ∪ b]p", "[a ∪ b]p", "dynamique");
lit("p □→ q", "p □→ q", "conditionnelle");
lit("p []-> q", "p □→ q", "conditionnelle");
lit("p ⊗ q → p ⊕ q", "p ⊗ q → p ⊕ q", "floue");

// Séquents.
{
  const s = analyserSequent("p, p → q ⊢ q");
  verifier("séquent", s.ok && s.valeur.hypotheses.length === 2 && s.valeur.conclusions.length === 1);
  const s2 = analyserSequent("⊨ p ∨ ¬p");
  verifier("séquent sans hypothèse", s2.ok && s2.valeur.hypotheses.length === 0);
  const s3 = analyserSequent("∀x Fx, Fa → Gb ⊢ Gb", "po");
  verifier("séquent du premier ordre", s3.ok && s3.valeur.hypotheses.length === 2);
}

// Notation polonaise.
{
  const r = analyser("(p → q) ∧ ¬r");
  verifier("polonaise", r.ok && enPolonaise(r.valeur) === "KCpqNr", r.ok ? enPolonaise(r.valeur) : "");
  verifier("depuis la polonaise", ecrire(depuisPolonaise("CKpqANrs")) === "p ∧ q → ¬r ∨ s", ecrire(depuisPolonaise("CKpqANrs")));
}

// Outils.
{
  const r = analyser("(p → q) ∧ (r ∨ p)");
  verifier("atomes", r.ok && atomes(r.valeur).join(",") === "p,q,r");
  verifier("sous-formules", r.ok && sousFormules(r.valeur).length === 6, r.ok ? String(sousFormules(r.valeur).length) : "");
  const g = analyser("∀y Rxy ∧ Fy", "po");
  verifier("variables libres", g.ok && [...variablesLibres(g.valeur)].sort().join(",") === "x,y");
  const h = analyser("∀y Rxy", "po");
  if (h.ok) {
    const s = substituer(h.valeur, "x", { t: "var", nom: "y" });
    verifier("substitution sans capture", s.capture && ecrire(s.resultat) !== "∀y Ryy", ecrire(s.resultat));
  }
  const a1 = analyser("∀x Fx", "po");
  const a2 = analyser("∀y Fy", "po");
  verifier("α-équivalence", a1.ok && a2.ok && alphaEquivalentes(a1.valeur, a2.valeur));
}

/* ---------- Sémantique classique ---------- */
{
  const F = (s: string) => {
    const r = analyser(s);
    if (!r.ok) throw new Error(s + " : " + r.erreur.message);
    return r.valeur;
  };
  verifier("tautologie", statut(F("p ∨ ¬p")).statut === "tautologie");
  verifier("contradiction", statut(F("p ∧ ¬p")).statut === "contradiction");
  verifier("contingente", statut(F("p → q")).statut === "contingente");
  verifier("Peirce", statut(F("((p → q) → p) → p")).statut === "tautologie");
  verifier("colonne de →", colonne(F("p → q")) === "VFVV", colonne(F("p → q")));
  verifier("colonne de ↑", colonne(F("p ↑ q")) === "FVVV");
  verifier("équivalence De Morgan", equivalentes(F("¬(p ∧ q)"), F("¬p ∨ ¬q")).ok);
  verifier("non-équivalence réciproque", !equivalentes(F("p → q"), F("q → p")).ok);
  verifier("modus ponens valide", consequence([F("p → q"), F("p")], F("q")).valide);
  verifier("affirmation du conséquent invalide", !consequence([F("p → q"), F("q")], F("p")).valide);
  verifier("FNC", estFNC(versFNC(F("(p → q) ↔ r"))) && equivalentes(versFNC(F("(p → q) ↔ r")), F("(p → q) ↔ r")).ok);
  verifier("FND", estFND(versFND(F("(p ∨ q) ∧ (¬p ∨ r)"))) && equivalentes(versFND(F("(p ∨ q) ∧ (¬p ∨ r)")), F("(p ∨ q) ∧ (¬p ∨ r)")).ok);
  verifier("FND canonique", equivalentes(fndCanonique(F("p ⊕ q")), F("p ⊕ q")).ok && estFND(fndCanonique(F("p ⊕ q"))));
  verifier("FNC canonique", equivalentes(fncCanonique(F("p ⊕ q")), F("p ⊕ q")).ok && estFNC(fncCanonique(F("p ⊕ q"))));
  verifier("FNN", estFNN(versFNN(F("¬(p → (q ∨ ¬r))"))));
  verifier("Sheffer complet", completFonctionnellement(["↑"]).complet);
  verifier("Peirce complet", completFonctionnellement(["↓"]).complet);
  verifier("{¬, ∧} complet", completFonctionnellement(["¬", "∧"]).complet);
  verifier("{→, ⊥} complet", completFonctionnellement(["→", "⊥"]).complet);
  verifier("{∧, ∨} incomplet (monotone ou garde 0)", !completFonctionnellement(["∧", "∨"]).complet);
  verifier("{→} incomplet", !completFonctionnellement(["→"]).complet);
  verifier("{¬, ↔} incomplet (affine)", completFonctionnellement(["¬", "↔"]).classe === "affine");
  verifier("{¬} incomplet", !completFonctionnellement(["¬"]).complet);
  const t = tableDeVerite([F("(p → q) ∧ p")]);
  verifier("table : 4 lignes, 5 colonnes", t.lignes.length === 4 && t.colonnes.length === 4, `${t.lignes.length} × ${t.colonnes.length}`);
}

/* ---------- Déduction naturelle ---------- */
{
  const F = (s: string, l: LangageId = "prop") => {
    const r = analyser(s, l);
    if (!r.ok) throw new Error(s + " : " + r.erreur.message);
    return r.valeur;
  };
  const L = (formule: string, profondeur: number, regle: RegleDN, ...refs: Ref[]): LigneDN => ({ formule, profondeur, regle, refs });
  const sh = jugerPreuve(
    [L("p → q", 0, "hyp"), L("q → r", 0, "hyp"), L("p", 1, "hyp"), L("q", 1, "impE", 1, 3), L("r", 1, "impE", 2, 4), L("p → r", 0, "impI", { de: 3, a: 5 })],
    [F("p → q"), F("q → r")],
    F("p → r"),
  );
  verifier("preuve du syllogisme hypothétique", sh.complete, JSON.stringify(sh.lignes.map((x) => x.message ?? "ok")));
  const faux = jugerPreuve([L("p → q", 0, "hyp"), L("q", 0, "hyp"), L("p", 0, "impE", 1, 2)], [F("p → q"), F("q")], F("p"));
  verifier("affirmation du conséquent refusée", !faux.complete && (faux.lignes[2].message ?? "").includes("conséquent"), faux.lignes[2].message);
  const acces = jugerPreuve(
    [L("p", 0, "hyp"), L("q", 1, "hyp"), L("p ∧ q", 1, "etI", 1, 2), L("q → p ∧ q", 0, "impI", { de: 2, a: 3 }), L("p ∧ q", 0, "reit", 3)],
    [F("p")],
    F("p ∧ q"),
  );
  verifier("ligne d'une sous-preuve fermée inaccessible", !acces.lignes[4].ok && (acces.lignes[4].message ?? "").includes("accessible"), acces.lignes[4].message);
  const raa = jugerPreuve(
    [L("¬¬p", 0, "hyp"), L("¬p", 1, "hyp"), L("⊥", 1, "nonE", 2, 1), L("p", 0, "raa", { de: 2, a: 3 })],
    [F("¬¬p")],
    F("p"),
  );
  verifier("RAA classique", raa.complete, JSON.stringify(raa.lignes.map((x) => x.message ?? "ok")));
  const intu = jugerPreuve(
    [L("¬¬p", 0, "hyp"), L("¬p", 1, "hyp"), L("⊥", 1, "nonE", 2, 1), L("p", 0, "raa", { de: 2, a: 3 })],
    [F("¬¬p")],
    F("p"),
    { langage: "prop", derivees: false, intuitionniste: true },
  );
  verifier("RAA refusée en intuitionniste", !intu.complete && !intu.lignes[3].ok);
  const ouE = jugerPreuve(
    [L("p ∨ q", 0, "hyp"), L("p", 1, "hyp"), L("q ∨ p", 1, "ouI", 2), L("q", 1, "hyp"), L("q ∨ p", 1, "ouI", 4), L("q ∨ p", 0, "ouE", 1, { de: 2, a: 3 }, { de: 4, a: 5 })],
    [F("p ∨ q")],
    F("q ∨ p"),
  );
  verifier("∨E avec deux sous-preuves consécutives", ouE.complete, JSON.stringify(ouE.lignes.map((x) => x.message ?? "ok")));
  const po: Systeme = { langage: "po", derivees: false, intuitionniste: false };
  const q1 = jugerPreuve(
    [L("∀x(Fx → Gx)", 0, "hyp"), L("∀x Fx", 0, "hyp"), L("Fa → Ga", 0, "toutE", 1), L("Fa", 0, "toutE", 2), L("Ga", 0, "impE", 3, 4), L("∀x Gx", 0, "toutI", 5)],
    [F("∀x(Fx → Gx)", "po"), F("∀x Fx", "po")],
    F("∀x Gx", "po"),
    po,
  );
  verifier("preuve ∀E ∀I", q1.complete, JSON.stringify(q1.lignes.map((x) => x.message ?? "ok")));
  const q2 = jugerPreuve([L("Fa", 0, "hyp"), L("∀x Fx", 0, "toutI", 1)], [F("Fa", "po")], F("∀x Fx", "po"), po);
  verifier("∀I interdite sur une constante de prémisse", !q2.complete && (q2.lignes[1].message ?? "").includes("quelconque"), q2.lignes[1].message);
  const q3 = jugerPreuve(
    [
      L("∃x Fx", 0, "hyp"),
      L("∀x(Fx → Gx)", 0, "hyp"),
      L("Fa", 1, "hyp"),
      L("Fa → Ga", 1, "toutE", 2),
      L("Ga", 1, "impE", 4, 3),
      L("∃x Gx", 1, "existeI", 5),
      L("∃x Gx", 0, "existeE", 1, { de: 3, a: 6 }),
    ],
    [F("∃x Fx", "po"), F("∀x(Fx → Gx)", "po")],
    F("∃x Gx", "po"),
    po,
  );
  verifier("preuve ∃E", q3.complete, JSON.stringify(q3.lignes.map((x) => x.message ?? "ok")));
  const q4 = jugerPreuve(
    [L("∃x Fx", 0, "hyp"), L("Fa", 1, "hyp"), L("Fa", 1, "reit", 2), L("Fa", 0, "existeE", 1, { de: 2, a: 3 })],
    [F("∃x Fx", "po")],
    F("Fa", "po"),
    po,
  );
  verifier("∃E : le témoin ne sort pas", !q4.complete && (q4.lignes[3].message ?? "").includes("conclusion"), q4.lignes[3].message);
  const q5 = jugerPreuve(
    [L("a = b", 0, "hyp"), L("Fa", 0, "hyp"), L("Fb", 0, "egalE", 1, 2)],
    [F("a = b", "po"), F("Fa", "po")],
    F("Fb", "po"),
    po,
  );
  verifier("=E", q5.complete, JSON.stringify(q5.lignes.map((x) => x.message ?? "ok")));
}

/* ---------- Premier ordre : modèles, arbres, équivalences ---------- */
{
  const F = (s: string, l: LangageId = "po") => {
    const r = analyser(s, l);
    if (!r.ok) throw new Error(s + " : " + r.erreur.message);
    return r.valeur;
  };
  verifier("conséquence : Barbara", consequencePO([F("∀x(Fx → Gx)"), F("Fa")], F("Ga")).verdict === "oui");
  const r1 = consequencePO([F("∀x∃y Rxy")], F("∃y∀x Rxy"));
  verifier("∀∃ n'entraîne pas ∃∀", r1.verdict === "non" && Boolean(r1.contreModele));
  verifier("∃∀ entraîne ∀∃", consequencePO([F("∃y∀x Rxy")], F("∀x∃y Rxy")).verdict === "oui");
  verifier("dualité ¬∀ / ∃¬", equivalentesPO(F("¬∀x Fx"), F("∃x¬Fx")).verdict === "oui");
  verifier("∀ distribue sur ∧", equivalentesPO(F("∀x(Fx ∧ Gx)"), F("∀x Fx ∧ ∀x Gx")).verdict === "oui");
  verifier("∀ ne distribue pas sur ∨", equivalentesPO(F("∀x(Fx ∨ Gx)"), F("∀x Fx ∨ ∀x Gx")).verdict === "non");
  verifier("∃ ne distribue pas sur ∧", equivalentesPO(F("∃x(Fx ∧ Gx)"), F("∃x Fx ∧ ∃x Gx")).verdict === "non");
  verifier("piège ∃→", equivalentesPO(F("∃x(Fx → Gx)"), F("∃x(Fx ∧ Gx)")).verdict === "non");
  verifier("α-équivalence", equivalentesPO(F("∀x Fx"), F("∀y Fy")).verdict === "oui");
  verifier(
    "« exactement deux » sous deux formes",
    equivalentesPO(F("∃x∃y(x ≠ y ∧ Fx ∧ Fy ∧ ∀z(Fz → z = x ∨ z = y))"), F("∃x∃y(Fx ∧ Fy ∧ ¬x = y) ∧ ¬∃x∃y∃z(Fx ∧ Fy ∧ Fz ∧ x ≠ y ∧ x ≠ z ∧ y ≠ z)")).verdict === "oui",
  );
  verifier("au moins deux ≠ exactement deux", equivalentesPO(F("∃x∃y(x ≠ y ∧ Fx ∧ Fy)"), F("∃x∃y(x ≠ y ∧ Fx ∧ Fy ∧ ∀z(Fz → z = x ∨ z = y))")).verdict === "non");
  verifier("∃! et sa définition", equivalentesPO(F("∃!x Fx"), F("∃x(Fx ∧ ∀y(Fy → y = x))")).verdict === "oui");
  verifier("arbre propositionnel : Peirce", tableauAutomatique([F("¬(((p → q) → p) → p)", "prop")]).verdict === "ferme");
  verifier("arbre propositionnel ouvert", tableauAutomatique([F("¬(p → q)", "prop")]).verdict === "ouvert");
  const M = chercherModele([F("∀x∃y Rxy"), F("¬∃x Rxx")]);
  verifier("modèle sans boucle", M !== null && M.domaine.length === 2, M ? decrireStructure(M) : "aucun");
  verifier("second ordre : Leibniz", satisfait(F("∀x∀y(x = y ↔ ∀X(Xx ↔ Xy))", "so"), { domaine: ["1", "2", "3"], constantes: {}, fonctions: {}, predicats: {} }));
}

/* ---------- Correction des formalisations ---------- */
{
  const c = (reponse: string, attendue: string, langage: LangageId = "prop") => corrigerFormalisation({ reponse, attendue, langage, dictionnaire: { p: "il pleut", q: "le sol est mouillé", F: "… est un fruit", G: "… est sucré", a: "Alice" } });
  verifier("formalisation juste", c("p → q", "p → q").juste);
  verifier("formalisation équivalente acceptée", c("¬q → ¬p", "p → q").juste && c("¬p ∨ q", "p → q").juste);
  const rec = c("q → p", "p → q");
  verifier("réciproque diagnostiquée", !rec.juste && rec.details[0].includes("réciproque"), rec.details.join(" | "));
  const bic = c("p ↔ q", "p → q");
  verifier("↔ pour → diagnostiqué", !bic.juste && bic.details[0].includes("biconditionnel"), bic.details.join(" | "));
  const xo = c("p ⊕ q", "p ∨ q");
  verifier("ou exclusif diagnostiqué", !xo.juste && xo.details[0].includes("inclusif"), xo.details.join(" | "));
  const dm = c("¬p ∧ ¬q", "¬(p ∧ q)");
  verifier("De Morgan diagnostiqué", !dm.juste && dm.details[0].includes("De Morgan"), dm.details.join(" | "));
  verifier("situation concrète", (rec.details[1] ?? "").includes("il pleut"), rec.details.join(" | "));
  const syn = c("p ∧", "p → q");
  verifier("erreur de syntaxe signalée", !syn.juste && Boolean(syn.erreurSyntaxe));
  const voc = c("p → r", "p → q");
  verifier("lettre hors dictionnaire", !voc.juste && voc.details[0].includes("dictionnaire"), voc.details.join(" | "));
  const te = c("∀x(Fx ∧ Gx)", "∀x(Fx → Gx)", "po");
  verifier("∀ avec ∧ diagnostiqué", !te.juste && te.details[0].includes("→"), te.details.join(" | "));
  const ei = c("∃x(Fx → Gx)", "∃x(Fx ∧ Gx)", "po");
  verifier("∃ avec → diagnostiqué", !ei.juste && ei.details[0].includes("∧"), ei.details.join(" | "));
  const po = c("∀x Fx → Gx", "∀x(Fx → Gx)", "po");
  verifier("portée trop courte diagnostiquée", !po.juste && po.details[0].includes("portée"), po.details.join(" | "));
  const ok = c("¬∃x(Fx ∧ ¬Gx)", "∀x(Fx → Gx)", "po");
  verifier("formulation équivalente au premier ordre acceptée", ok.juste, ok.details.join(" | "));
  const ordre = corrigerFormalisation({ reponse: "∃y∀x Rxy", attendue: "∀x∃y Rxy", langage: "po" });
  verifier("ordre des quantificateurs diagnostiqué", !ordre.juste && ordre.details[0].includes("ordre"), ordre.details.join(" | "));
  const pastous = corrigerFormalisation({ reponse: "∀x¬Fx", attendue: "¬∀x Fx", langage: "po" });
  verifier("« pas tous » / « aucun » diagnostiqué", !pastous.juste && pastous.details[0].includes("Pas tous"), pastous.details.join(" | "));
}

/* ---------- Hilbert, séquents, résolution, unification ---------- */
{
  const F = (s: string, l: LangageId = "prop") => {
    const r = analyser(s, l);
    if (!r.ok) throw new Error(s + " : " + r.erreur.message);
    return r.valeur;
  };
  // La preuve classique de p → p dans le système de Łukasiewicz.
  const luk = SYSTEMES_HILBERT.lukasiewicz;
  const pp = jugerHilbert(
    luk,
    [
      { formule: "(p → ((p → p) → p)) → ((p → (p → p)) → (p → p))", justif: { type: "axiome", nom: "A2" } },
      { formule: "p → ((p → p) → p)", justif: { type: "axiome", nom: "A1" } },
      { formule: "(p → (p → p)) → (p → p)", justif: { type: "mp", refs: [2, 1] } },
      { formule: "p → (p → p)", justif: { type: "axiome", nom: "A1" } },
      { formule: "p → p", justif: { type: "mp", refs: [4, 3] } },
    ],
    [],
    F("p → p"),
  );
  verifier("Hilbert : p → p", pp.complete, JSON.stringify(pp.lignes));
  const mauvais = jugerHilbert(luk, [{ formule: "p → (q → q)", justif: { type: "axiome", nom: "A1" } }], [], F("p → (q → q)"));
  verifier("Hilbert : fausse instance de A1", !mauvais.complete);
  // Séquents.
  const s1 = prouverSequent({ g: [], d: [F("((p → q) → p) → p")] });
  verifier("séquent : loi de Peirce", s1.valide && verifierArbre(s1.preuve).ok);
  const s2 = prouverSequent({ g: [F("p → q")], d: [F("q → p")] });
  verifier("séquent non valide avec contre-exemple", !s2.valide && s2.contreExemple?.q === true && s2.contreExemple?.p === false, JSON.stringify(s2.contreExemple));
  // Résolution.
  const cl = clausesDeFormules([F("p ∨ q"), F("¬p ∨ r"), F("¬q ∨ r"), F("¬r")]);
  verifier("résolution : réfutation", refuter(cl).insatisfiable);
  verifier("résolution : satisfiable", !refuter(clausesDeFormules([F("p ∨ q"), F("¬p")])).insatisfiable);
  verifier("pas de résolution juste", verifierPas(["p", "q"], ["¬p", "r"], "p", ["q", "r"]).ok);
  verifier("pas de résolution faux", !verifierPas(["p", "q"], ["¬p", "r"], "p", ["q"]).ok);
  const d = dpll(clausesDeFormules([F("(p ∨ q) ∧ (¬p ∨ q) ∧ (p ∨ ¬q)")]));
  verifier("DPLL satisfiable", d.satisfiable && d.valuation?.p === true && d.valuation?.q === true, JSON.stringify(d.valuation));
  verifier("DPLL insatisfiable", !dpll(clausesDeFormules([F("(p ∨ q) ∧ (¬p ∨ q) ∧ (p ∨ ¬q) ∧ (¬p ∨ ¬q)")])).satisfiable);
  // Unification.
  const x = { t: "var" as const, nom: "x" };
  const y = { t: "var" as const, nom: "y" };
  const a = { t: "cst" as const, nom: "a" };
  const fx = { t: "fn" as const, nom: "f", args: [x] };
  const fa = { t: "fn" as const, nom: "f", args: [a] };
  const u1 = unifier([[fx, fa]]);
  verifier("unification f(x) = f(a)", u1.mgu !== null && u1.mgu.x?.t === "cst");
  verifier("test d'occurrence", unifier([[x, fx]]).mgu === null);
  verifier("unificateur le plus général accepté", jugerUnificateur([[x, y]], { x: y }).ok);
  verifier("unificateur trop particulier refusé", !jugerUnificateur([[x, y]], { x: a, y: a }).ok);
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
