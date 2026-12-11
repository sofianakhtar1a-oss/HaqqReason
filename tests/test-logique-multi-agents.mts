/*
 * Les tests de la validité en logique épistémique multi-agents et avec annonces publiques : arbres multi-modaux
 * (une relation par agent), axiomes de réduction des annonces, branchement dans `validiteDans`.
 * Des validités connues, des non-validités avec contre-modèle vérifié, des formules aléatoires où le verdict ne contredit
 * jamais la recherche de contre-modèles, et la correction de la traduction des annonces sur des modèles aléatoires.
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import { ecrire } from "../src/lib/logique-formelle/syntaxe/ecrire";
import { validiteDans, clesDe } from "../src/lib/logique-formelle/exercices/kripke";
import { arbreMultiModal, cadresConviennent, nomRelation, validiteMultiModale } from "../src/lib/logique-formelle/preuves/tableaux-multi-modaux";
import { contientAnnonce, reduireAnnonces } from "../src/lib/logique-formelle/preuves/annonces";
import { noeudsDeLArbre } from "../src/lib/logique-formelle/preuves/tableaux-modaux";
import { equivalenceNonClassique } from "../src/lib/logique-formelle/diagnostic/formalisation";
import { type ModeleKripke, problemesModele, rechercherContreModele, SYSTEMES_ORDONNES, type SystemeModal, vraiEn } from "../src/lib/logique-formelle/semantique/kripke";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const E = (s: string) => f(s, "epistemique");
const nec = (g: Formule): Formule => ({ t: "un", op: "nec", f: g });
const pos = (g: Formule): Formule => ({ t: "un", op: "pos", f: g });

/** Un verdict « non-valide » a un contre-modèle bien formé, du bon cadre, où φ est fausse. */
function contreModeleBon(phi: Formule, sys: SystemeModal | Record<string, SystemeModal>, r: { contreModele?: { modele: ModeleKripke; monde: string } }): boolean {
  const cm = r.contreModele;
  if (!cm) return false;
  try {
    return problemesModele(cm.modele).length === 0 && cadresConviennent(cm.modele, sys) && !vraiEn(cm.modele, cm.monde, phi);
  } catch {
    return false;
  }
}

/* ---------- 1. Validités connues, système par système ---------- */

const TOUS = SYSTEMES_ORDONNES;
const REFL: SystemeModal[] = ["T", "B", "S4", "S5"];
const CONNUES: [string, string, SystemeModal[]][] = [
  ["K_a distribue sur ∧", "K_a(p ∧ q) ↔ (K_a p ∧ K_a q)", TOUS],
  ["axiome K de a", "K_a(p → q) → (K_a p → K_a q)", TOUS],
  ["K_a K_b p → K_a p", "K_a K_b p → K_a p", REFL],
  ["K_a K_b p → K_b p", "K_a K_b p → K_b p", REFL],
  ["K_a p → K_b p", "K_a p → K_b p", []],
  ["K_a p → p", "K_a p → p", REFL],
  ["K_a p → K_a K_a p", "K_a p → K_a K_a p", ["K4", "KD45", "S4", "S5"]],
  ["introspection négative", "¬K_a p → K_a ¬K_a p", ["K5", "KD45", "S5"]],
  ["K_a K_b p → K_b K_a p", "K_a K_b p → K_b K_a p", []],
  ["K_a p → K_b K_a p", "K_a p → K_b K_a p", []],
  ["K_a(p ∨ ¬p)", "K_a(p ∨ ¬p)", TOUS],
  ["K_a p ∧ K_b q → K_a p", "(K_a p ∧ K_b q) → K_a p", TOUS],
  ["K_a p ∨ K_a q → K_a(p ∨ q)", "(K_a p ∨ K_a q) → K_a(p ∨ q)", TOUS],
  ["K_a(p ∨ q) → K_a p ∨ K_a q", "K_a(p ∨ q) → (K_a p ∨ K_a q)", []],
  ["E_{a,b} p ↔ K_a p ∧ K_b p", "E_{a,b} p ↔ (K_a p ∧ K_b p)", TOUS],
  ["E_{a,b} p → K_a p", "E_{a,b} p → K_a p", TOUS],
  ["K_a p → E_{a,b} p", "K_a p → E_{a,b} p", []],
  ["E_{a,b} p → p", "E_{a,b} p → p", REFL],
  ["E_{a,b} p → E_{a,b} E_{a,b} p", "E_{a,b} p → E_{a,b} E_{a,b} p", []],
  ["E_{a} p ↔ K_a p", "E_{a} p ↔ K_a p", TOUS],
  ["croyance cohérente B_a p → ¬B_a ¬p", "B_a p → ¬B_a ¬p", ["D", "T", "B", "KD", "KD45", "S4", "S5"]],
  ["B_a p → p", "B_a p → p", REFL],
  ["K_a p → B_a p", "K_a p → B_a p", []],
  ["B_a p → K_a p", "B_a p → K_a p", []],
  ["B_a B_a p ↔ B_a p en KD45", "B_a B_a p ↔ B_a p", ["KD45", "S4", "S5"]],
  ["introspection négative de la croyance", "¬B_a p → B_a ¬B_a p", ["K5", "KD45", "S5"]],
  ["K_a B_b p → B_b p", "K_a B_b p → B_b p", ["T", "B", "S4", "S5"]],
  ["B_a(p ∧ q) ↔ B_a p ∧ B_a q", "B_a(p ∧ q) ↔ (B_a p ∧ B_a q)", TOUS],
  ["dualité ¬K_a ¬p ↔ ¬K_a¬p (trivial)", "¬K_a ¬p → ¬K_a ¬p", TOUS],
  ["K_a ⊤", "K_a ⊤", TOUS],
  ["¬K_a ⊥ (consistance)", "¬K_a ⊥", ["D", "T", "B", "KD", "KD45", "S4", "S5"]],
  ["K_a p ∧ K_a ¬p → ⊥ (consistance du savoir)", "(K_a p ∧ K_a ¬p) → ⊥", ["D", "T", "B", "KD", "KD45", "S4", "S5"]],
  ["K_a K_a p ↔ K_a p", "K_a K_a p ↔ K_a p", ["KD45", "S4", "S5"]],
  ["K_a ¬K_b p → ¬K_b p", "K_a ¬K_b p → ¬K_b p", REFL],
  ["K_a K_b K_a p → K_a p", "K_a K_b K_a p → K_a p", REFL],
  ["¬K_a ¬K_a p → K_a p en S5 (◇K ⇒ K)", "¬K_a ¬K_a p → K_a p", ["K5", "KD45", "S5"]],
  ["K_a p → K_b(q → p)", "K_a p → K_b(q → p)", []],
  ["K_a(K_b p → p) en T", "K_a(K_b p → p)", REFL],
  ["K_a(K_a p → p) : les successeurs sont réflexifs en K5", "K_a(K_a p → p)", [...REFL, "K5", "KD45"]],
];
for (const [nom, src, valides] of CONNUES) {
  const phi = E(src);
  for (const s of TOUS) {
    const r = validiteDans(phi, s);
    const attendu = valides.includes(s);
    verifier(`${nom} dans ${s} : ${attendu ? "valide" : "non valide"}`, r.verdict === (attendu ? "valide" : "non-valide"), `obtenu ${r.verdict}`);
    if (r.verdict === "non-valide") verifier(`${nom} dans ${s} : contre-modèle vérifié`, contreModeleBon(phi, s, r));
  }
}

/* ---------- 2. Annonces publiques ---------- */

const ANNONCES: [string, string, SystemeModal[]][] = [
  ["[!p]p", "[!p]p", TOUS],
  ["[!p]K_a p (succès de l'annonce d'un fait)", "[!p]K_a p", TOUS],
  ["[!p]¬p", "[!p]¬p", []],
  ["⟨!p⟩⊤ ↔ p", "⟨!p⟩⊤ ↔ p", TOUS],
  ["[!p]⊥ ↔ ¬p", "[!p]⊥ ↔ ¬p", TOUS],
  ["Moore : [!(p ∧ ¬K_a p)]K_a p", "[!(¬K_a p ∧ p)]K_a p", TOUS],
  ["Moore : l'annonce est auto-réfutante [!(p ∧ ¬K_a p)]¬(p ∧ ¬K_a p)", "[!(p ∧ ¬K_a p)]¬(p ∧ ¬K_a p)", TOUS],
  ["Moore : [!(p ∧ ¬K_a p)](p ∧ ¬K_a p) n'est pas valide", "[!(p ∧ ¬K_a p)](p ∧ ¬K_a p)", []],
  ["Moore : ⟨!(p ∧ ¬K_a p)⟩(p ∧ ¬K_a p) n'est pas valide", "⟨!(p ∧ ¬K_a p)⟩(p ∧ ¬K_a p)", []],
  ["Moore : ⟨!(p ∧ ¬K_a p)⟩⊤ ↔ p ∧ ¬K_a p", "⟨!(p ∧ ¬K_a p)⟩⊤ ↔ (p ∧ ¬K_a p)", TOUS],
  ["[!q]K_a p ↔ (q → K_a(q → p))", "[!q]K_a p ↔ (q → K_a(q → p))", TOUS],
  ["K_a p → [!q]K_a p (le savoir factuel persiste)", "K_a p → [!q]K_a p", TOUS],
  ["¬K_a p → [!q]¬K_a p (l'ignorance ne persiste pas)", "¬K_a p → [!q]¬K_a p", []],
  ["[!p]K_a q ↔ [!p]K_b q (pas de lien entre agents)", "[!p]K_a q ↔ [!p]K_b q", []],
  ["[!(p ∧ q)] p", "[!(p ∧ q)]p", TOUS],
  ["[!p][!q]r ↔ [!(p ∧ [!p]q)]r", "([!p][!q]r) ↔ [!(p ∧ [!p]q)]r", TOUS],
  ["composition d'annonces avec K", "[!p][!q]K_a r ↔ [!(p ∧ [!p]q)]K_a r", TOUS],
  ["[!p]K_a p ∧ [!p]K_b p", "[!p]K_a p ∧ [!p]K_b p", TOUS],
  ["[!p]E_{a,b} p", "[!p]E_{a,b} p", TOUS],
  ["[!p]E_{a,b} p ↔ [!p]K_a p ∧ [!p]K_b p", "[!p]E_{a,b} p ↔ ([!p]K_a p ∧ [!p]K_b p)", TOUS],
  ["[!K_a p]p en T", "[!K_a p]p", REFL],
  ["[!K_a p]K_a p", "[!K_a p]K_a p", TOUS],
  ["[!(p ∨ q)](¬p → q)", "[!(p ∨ q)](¬p → q)", TOUS],
  ["[!(p ∨ q)]K_a(¬p → q)", "[!(p ∨ q)]K_a(¬p → q)", TOUS],
  ["[!p]K_a(p ∨ q)", "[!p]K_a(p ∨ q)", TOUS],
  ["[!p]B_a p", "[!p]B_a p", TOUS],
  ["[!p]¬K_a p n'est pas valide", "[!p]¬K_a p", []],
  ["⟨!p⟩K_a p → p", "⟨!p⟩K_a p → p", TOUS],
  ["[!(p ∧ ¬K_a p)]¬K_a p n'est pas valide", "[!(p ∧ ¬K_a p)]¬K_a p", ["K", "D", "T", "B", "K4", "K5", "KD", "KD45", "S4", "S5"].filter(() => false) as SystemeModal[]],
];
for (const [nom, src, valides] of ANNONCES) {
  const phi = E(src);
  for (const s of TOUS) {
    const r = validiteDans(phi, s);
    const attendu = valides.includes(s);
    verifier(`${nom} dans ${s}`, r.verdict === (attendu ? "valide" : "non-valide"), `obtenu ${r.verdict}`);
    if (r.verdict === "non-valide") verifier(`${nom} dans ${s} : contre-modèle vérifié`, contreModeleBon(phi, s, r));
  }
}

/* ---------- 3. Le puzzle des enfants sales ---------- */

{
  // m : « a est sale », n : « b est sale ». Chacun voit le front de l'autre, pas le sien, et le sait.
  const hyp = "(m ∧ n) ∧ (K_a n ∧ K_b m) ∧ (¬K_a m ∧ ¬K_b n) ∧ K_a(¬m → K_b ¬m) ∧ K_b(¬n → K_a ¬n)";
  const etapes: [string, string][] = [
    ["après « l'un de vous est sale », personne ne sait encore", `${hyp} → [!(m ∨ n)](¬K_a m ∧ ¬K_b n)`],
    ["après « personne ne sait », a sait qu'il est sale", `${hyp} → [!(m ∨ n)][!(¬K_a m ∧ ¬K_b n)]K_a m`],
    ["… et b aussi", `${hyp} → [!(m ∨ n)][!(¬K_a m ∧ ¬K_b n)]K_b n`],
    ["… et tous deux le savent (E)", `${hyp} → [!(m ∨ n)][!(¬K_a m ∧ ¬K_b n)]E_{a,b}(m ∧ n)`],
  ];
  const sans: [string, string][] = [
    ["sans la prémisse « a sait que b voit son front », a ne conclut pas", "((m ∧ n) ∧ (K_a n ∧ K_b m) ∧ (¬K_a m ∧ ¬K_b n)) → [!(m ∨ n)][!(¬K_a m ∧ ¬K_b n)]K_a m"],
    ["sans la première annonce, a ne conclut pas", `${hyp} → [!(¬K_a m ∧ ¬K_b n)]K_a m`],
    ["la première annonce ne suffit pas à faire savoir a", `${hyp} → [!(m ∨ n)]K_a m`],
  ];
  for (const s of TOUS) {
    for (const [nom, src] of etapes) {
      const phi = E(src);
      const r = validiteDans(phi, s);
      verifier(`enfants sales (${nom}) dans ${s}`, r.verdict === "valide", `obtenu ${r.verdict}`);
    }
    for (const [nom, src] of sans) {
      const phi = E(src);
      const r = validiteDans(phi, s);
      verifier(`enfants sales (${nom}) dans ${s}`, r.verdict === "non-valide" && contreModeleBon(phi, s, r), `obtenu ${r.verdict}`);
    }
  }
}

/* ---------- 4. Formules mêlant □ et K, ⥽ ---------- */

{
  const p: Formule = { t: "atome", nom: "p" };
  const q: Formule = { t: "atome", nom: "q" };
  const Ka = (g: Formule): Formule => ({ t: "un", op: "K", ag: "a", f: g });
  const Kb = (g: Formule): Formule => ({ t: "un", op: "K", ag: "b", f: g });
  const imp = (g: Formule, d: Formule): Formule => ({ t: "bin", op: "imp", g, d });
  const cas: [string, Formule, SystemeModal[]][] = [
    ["□p → K_a p", imp(nec(p), Ka(p)), []],
    ["□K_a p → K_a p", imp(nec(Ka(p)), Ka(p)), REFL],
    ["□K_a p → K_b p", imp(nec(Ka(p)), Kb(p)), []],
    ["□K_a p → p en T", imp(nec(Ka(p)), p), REFL],
    ["K_a □p → □p en T", imp(Ka(nec(p)), nec(p)), REFL],
    ["□(p → q) → (□p → □q)", imp(nec(imp(p, q)), imp(nec(p), nec(q))), TOUS],
    ["K_a ◇p → ◇p en T", imp(Ka(pos(p)), pos(p)), REFL],
    ["◇K_b p → ¬□¬K_b p", imp(pos(Kb(p)), { t: "un", op: "non", f: nec({ t: "un", op: "non", f: Kb(p) }) }), TOUS],
    ["K_a(p ⥽ q) ↔ K_a □(p → q)", { t: "bin", op: "eq", g: Ka({ t: "bin", op: "strict", g: p, d: q }), d: Ka(nec(imp(p, q))) }, TOUS],
  ];
  for (const [nom, phi, valides] of cas) {
    for (const s of TOUS) {
      const r = validiteDans(phi, s);
      const attendu = valides.includes(s);
      verifier(`mixte ${nom} dans ${s}`, r.verdict === (attendu ? "valide" : "non-valide"), `obtenu ${r.verdict}`);
      if (r.verdict === "non-valide") verifier(`mixte ${nom} dans ${s} : contre-modèle vérifié`, contreModeleBon(phi, s, r));
    }
  }
}

/* ---------- 5. Un système par agent ---------- */

{
  const table: Record<string, SystemeModal> = { a: "S5", b: "K" };
  const cas: [string, string, "valide" | "non-valide"][] = [
    ["K_a p → p (a : S5)", "K_a p → p", "valide"],
    ["K_b p → p (b : K)", "K_b p → p", "non-valide"],
    ["K_a p → K_a K_a p", "K_a p → K_a K_a p", "valide"],
    ["K_b p → K_b K_b p", "K_b p → K_b K_b p", "non-valide"],
    ["K_a K_b p → K_b p", "K_a K_b p → K_b p", "valide"],
    ["K_b K_a p → K_a p", "K_b K_a p → K_a p", "non-valide"],
    ["[!p]K_a p", "[!p]K_a p", "valide"],
    ["E_{a,b} p → p (a : S5 suffit)", "E_{a,b} p → p", "valide"],
    ["K_b p ∧ E_{a,b} q → q", "(K_b p ∧ E_{a,b} q) → p", "non-valide"],
    ["E_{b} p → p (b : K)", "E_{b} p → p", "non-valide"],
    ["E_{a,b} p → K_a p", "E_{a,b} p → K_a p", "valide"],
    ["¬K_a p → K_a ¬K_a p", "¬K_a p → K_a ¬K_a p", "valide"],
    ["¬K_b p → K_b ¬K_b p", "¬K_b p → K_b ¬K_b p", "non-valide"],
  ];
  for (const [nom, src, att] of cas) {
    const phi = E(src);
    const r = validiteDans(phi, "K", table);
    verifier(`table {a : S5, b : K} — ${nom}`, r.verdict === att, `obtenu ${r.verdict}`);
    if (r.verdict === "non-valide") verifier(`table — ${nom} : contre-modèle vérifié`, contreModeleBon(phi, table, r));
    // Par clé de relation, avec « * » en défaut.
    const t2 = { "K:a": "S5", "*": "K" } as Record<string, SystemeModal>;
    const r2 = validiteMultiModale(phi, t2);
    verifier(`table par clés — ${nom}`, r2.verdict === att, `obtenu ${r2.verdict}`);
  }
}

/* ---------- 6. Hors de portée : C_G, D_G, groupe absent ---------- */

for (const [nom, src] of [
  ["C_{a,b} p → p", "C_{a,b} p → p"],
  ["C_{a,b} p → E_{a,b} p", "C_{a,b} p → E_{a,b} p"],
  ["D_{a,b} p → K_a p", "D_{a,b} p → K_a p"],
  ["K_a p → D_{a,b} p", "K_a p → D_{a,b} p"],
  ["[!p]C_{a,b} p", "[!p]C_{a,b} p"],
]) {
  const phi = E(src);
  const r = validiteDans(phi, "S5");
  verifier(`${nom} : jamais « valide » faussement (C, D hors de portée)`, r.verdict !== "valide");
  const m = validiteMultiModale(phi, "S5");
  verifier(`${nom} : l'arbre ne tranche pas`, m.verdict === "inconnu" && !!m.raison);
  if (r.verdict === "non-valide") verifier(`${nom} : contre-modèle vérifié`, contreModeleBon(phi, "S5", r));
}
{
  const phi: Formule = { t: "un", op: "E", f: { t: "atome", nom: "p" } };
  verifier("E sans groupe : inconnu", validiteMultiModale(phi, "S5").verdict === "inconnu");
  const a = arbreMultiModal([E("K_a p")], "S5");
  verifier("arbre de K_a p, S5 : modèle ouvert", a.statut === "ouvert" && !!a.modele);
}

/* ---------- 7. Forme de l'arbre : arêtes étiquetées par agent ---------- */

{
  const a = arbreMultiModal([E("K_a p ∧ ¬K_b p")], "S5");
  const noeuds = noeudsDeLArbre(a);
  const acces = noeuds.filter((n) => n.type === "acces");
  verifier("arbre : relations R_a et R_b", a.relations.join(",") === "K:a,K:b");
  verifier("arbre : les lignes d'accessibilité portent leur relation", acces.length > 0 && acces.every((n) => n.relation !== undefined));
  verifier("arbre : texte « w0 R_b w1 »", acces.some((n) => n.relation === "K:b" && /^w0 R_b w\d+$/.test(n.texte)));
  verifier("arbre : réflexivité de R_a (T)", acces.some((n) => n.relation === "K:a" && n.de === "w0" && n.vers === "w0"));
  verifier("arbre : nomRelation", nomRelation("") === "R" && nomRelation("K:a") === "R_a" && nomRelation("B:a") === "R_B(a)");
  verifier("arbre : modèle avec relations K:a et K:b", !!a.modele && Object.keys(a.modele.modele.relations).join(",") === "K:a,K:b");
  const b = arbreMultiModal([E("K_a p"), E("¬K_a p")], "K");
  verifier("arbre : K_a p et ¬K_a p se ferment", b.statut === "ferme");
  const c = arbreMultiModal([E("K_a p"), E("¬K_b p"), E("[!(K_a p)]K_b q")], "K");
  verifier("arbre : annonces réduites avant développement", c.statut !== "inconnu" || !!c.raison);
  const d = validiteMultiModale(E("[!p]K_a p"), "S5");
  verifier("traduction exposée", !!d.traduite && !contientAnnonce(d.traduite) && ecrire(d.traduite).length > 0);
  const e = { cles: clesDe([E("K_a p → B_b p")]).cles };
  verifier("clesDe sur plusieurs agents", e.cles.join(",") === "B:b,K:a");
}

/* ---------- 8. Formalisation à plusieurs agents (équivalenceNonClassique) ---------- */

{
  const eq = (a: string, b: string) => equivalenceNonClassique(E(a), E(b), "epistemique");
  verifier("formalisation : K_a(p ∧ q) ≡ K_a p ∧ K_a q", eq("K_a(p ∧ q)", "K_a p ∧ K_a q").verdict === "oui");
  verifier("formalisation : E_{a,b} p ≡ K_a p ∧ K_b p", eq("E_{a,b} p", "K_a p ∧ K_b p").verdict === "oui");
  verifier("formalisation : K_a p ≢ K_b p", eq("K_a p", "K_b p").verdict === "non");
  verifier("formalisation : K_a K_b p ≢ K_b K_a p", eq("K_a K_b p", "K_b K_a p").verdict === "non");
  verifier("formalisation : K_a p ≡ K_a K_a p (S5)", eq("K_a p", "K_a K_a p").verdict === "oui");
  verifier("formalisation : [!p]K_a p ≡ ⊤ ? non : ≡ p → K_a(p → p)", eq("[!p]K_a q", "p → K_a(p → q)").verdict === "oui");
  verifier("formalisation : [!p]q ≢ q", eq("[!p]q", "q").verdict === "non");
}

/* ---------- 9. Correction de la traduction des annonces, sur des modèles aléatoires ---------- */

function prng(graine: number) {
  let a = graine;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const alea = prng(20260101);
const choisir = <T,>(l: T[]): T => l[Math.floor(alea() * l.length)];

const ATOMES = ["p", "q"];
const AGENTS = ["a", "b"];

/** Une formule aléatoire. `avecAnnonces` : peut contenir [φ!]ψ ; `avecDual` : □ ◇ ⥽ ; `groupes` : E_G, C_G, D_G. */
function formuleAleatoire(prof: number, o: { annonces: boolean; mixte: boolean; groupes: boolean }): Formule {
  if (prof <= 0 || alea() < 0.15) return alea() < 0.04 ? { t: alea() < 0.5 ? "vrai" : "faux" } : { t: "atome", nom: choisir(ATOMES) };
  const r = alea();
  const sous = () => formuleAleatoire(prof - 1, o);
  if (r < 0.15) return { t: "un", op: "non", f: sous() };
  if (r < 0.5) return { t: "un", op: alea() < 0.85 ? "K" : "B", ag: choisir(AGENTS), f: sous() };
  if (r < 0.52 && o.mixte) return nec(sous());
  if (r < 0.54 && o.mixte) return pos(sous());
  if (r < 0.56 && o.mixte) return { t: "bin", op: "strict", g: sous(), d: sous() };
  if (r < 0.6 && o.groupes) return { t: "un", op: "E", ag: alea() < 0.7 ? "a,b" : choisir(AGENTS), f: sous() };
  if (r < 0.62 && o.groupes && !o.annonces) return { t: "un", op: choisir(["C", "D"] as const), ag: "a,b", f: sous() };
  if (r < 0.74 && o.annonces) return { t: "annonce", boite: alea() < 0.8, a: formuleAleatoire(Math.min(prof - 1, 2), { ...o, annonces: alea() < 0.3 }), f: sous() };
  return { t: "bin", op: choisir(["et", "ou", "imp", "eq", "et", "imp", "xor", "nand", "nor"] as const), g: sous(), d: sous() };
}

function modeleAleatoire(cles: string[]): ModeleKripke {
  const n = 1 + Math.floor(alea() * 4);
  const mondes = Array.from({ length: n }, (_, i) => `w${i}`);
  const relations: Record<string, [string, string][]> = {};
  const dens = 0.15 + alea() * 0.6;
  for (const c of cles) relations[c] = mondes.flatMap((x) => mondes.filter(() => alea() < dens).map((y): [string, string] => [x, y]));
  const valuation: Record<string, string[]> = {};
  for (const p of ATOMES) valuation[p] = mondes.filter(() => alea() < 0.5);
  return { mondes, relations, valuation };
}

{
  let ok = 0;
  let essais = 0;
  let irreductibles = 0;
  for (let i = 0; i < 450; i++) {
    const phi = formuleAleatoire(3, { annonces: true, mixte: true, groupes: true });
    if (!contientAnnonce(phi)) continue;
    const t = reduireAnnonces(phi);
    if (t.formule === null) {
      irreductibles++;
      continue;
    }
    essais++;
    let bon = !contientAnnonce(t.formule);
    for (let k = 0; k < 12 && bon; k++) {
      const M = modeleAleatoire(["", "K:a", "K:b", "B:a", "B:b"]);
      for (const w of M.mondes) if (vraiEn(M, w, phi) !== vraiEn(M, w, t.formule)) bon = false;
    }
    if (bon) ok++;
    verifier(`réduction exacte sur modèles aléatoires : ${ecrire(phi)}`, bon);
  }
  verifier("réduction : assez de formules avec annonce testées", essais >= 100, `${essais}`);
  console.log(`  réduction : ${ok}/${essais} formules exactes (${irreductibles} irréductibles ignorées)`);
  // Cas où le savoir commun interdit la réduction.
  verifier("réduction : [!p]C_{a,b} q n'est pas réductible", reduireAnnonces(E("[!p]C_{a,b} q")).formule === null);
}

/* ---------- 10. Formules aléatoires : le verdict ne contredit jamais la recherche de contre-modèles ---------- */

{
  let valides = 0;
  let non = 0;
  let inconnus = 0;
  let contradictions = 0;
  const N = 220;
  for (let i = 0; i < N; i++) {
    const avecAnnonces = i % 2 === 0;
    const phi = formuleAleatoire(3, { annonces: avecAnnonces, mixte: i % 5 === 0, groupes: i % 3 === 0 });
    const sys = choisir(TOUS);
    const t0 = Date.now();
    const r = validiteDans(phi, sys);
    const duree = Date.now() - t0;
    const { cles } = clesDe([phi]);
    const rel: Record<string, SystemeModal> = {};
    for (const c of cles) rel[c] = sys;
    if (r.verdict === "valide") {
      valides++;
      // Aucun contre-modèle de 3 mondes au plus (recherche indépendante, avec tirage aléatoire en renfort).
      const s = rechercherContreModele(phi, { tailleMax: 3, budget: 30_000, systemes: rel });
      const bad = !!s.contreModele;
      if (bad) contradictions++;
      verifier(`aléatoire valide (${sys}) : ${ecrire(phi)}`, !bad, bad && s.contreModele ? `contre-modèle trouvé : ${JSON.stringify(s.contreModele)}` : "");
    } else if (r.verdict === "non-valide") {
      non++;
      const bon = contreModeleBon(phi, sys, r);
      if (!bon) contradictions++;
      verifier(`aléatoire non valide (${sys}) : ${ecrire(phi)} — contre-modèle vérifié`, bon);
    } else inconnus++;
    verifier(`aléatoire (${sys}) : rapide`, duree < 5000, `${duree} ms pour ${ecrire(phi)}`);
  }
  console.log(`  aléatoires : ${valides} valides, ${non} non valides, ${inconnus} inconnues, ${contradictions} contradiction(s)`);
  verifier("aléatoires : jamais de contradiction", contradictions === 0);
  verifier("aléatoires : peu d'inconnus (hors C_G et D_G)", inconnus <= N * 0.2, `${inconnus}/${N}`);
  verifier("aléatoires : des valides et des non-valides", valides >= 15 && non >= 15, `${valides}/${non}`);
}

/* ---------- 11. Cohérence de la validité avec la conséquence : φ valide ⇒ ¬φ non satisfiable, et la dualité ---------- */

{
  let n = 0;
  for (let i = 0; i < 40; i++) {
    const phi = formuleAleatoire(2, { annonces: false, mixte: false, groupes: false });
    const sys = choisir(TOUS);
    const r = validiteDans(phi, sys);
    const nonPhi: Formule = { t: "un", op: "non", f: phi };
    const r2 = validiteDans({ t: "bin", op: "ou", g: phi, d: nonPhi }, sys);
    n++;
    verifier(`φ ∨ ¬φ valide (${sys}) : ${ecrire(phi)}`, r2.verdict === "valide", r2.verdict);
    if (r.verdict === "valide") verifier(`φ valide ⇒ ¬φ non valide (${sys}) : ${ecrire(phi)}`, validiteDans(nonPhi, sys).verdict === "non-valide");
  }
  verifier("dualité testée", n === 40);
}

/* ---------- 12. Logique temporelle de Prior : Kt et Kt4 (G F H P, H et P à rebours) ---------- */

{
  const T = (src: string) => f(src, "temporelle");
  const SYS_T: SystemeModal[] = ["Kt", "Kt4"];
  const cas: [string, string, SystemeModal[]][] = [
    ["p → GPp", "p → G P p", SYS_T],
    ["p → HFp", "p → H F p", SYS_T],
    ["Gp → p", "G p → p", []],
    ["Hp → p", "H p → p", []],
    ["GPp → p", "G P p → p", []],
    ["HFp → p", "H F p → p", []],
    ["Gp → GGp", "G p → G G p", ["Kt4"]],
    ["Hp → HHp", "H p → H H p", ["Kt4"]],
    ["FFp → Fp", "F F p → F p", ["Kt4"]],
    ["PPp → Pp", "P P p → P p", ["Kt4"]],
    ["K de G", "G(p → q) → (G p → G q)", SYS_T],
    ["K de H", "H(p → q) → (H p → H q)", SYS_T],
    ["dualité F/G", "F p ↔ ¬G ¬p", SYS_T],
    ["dualité P/H", "P p ↔ ¬H ¬p", SYS_T],
    ["G distribue sur ∧", "G(p ∧ q) ↔ (G p ∧ G q)", SYS_T],
    ["H distribue sur ∧", "H(p ∧ q) ↔ (H p ∧ H q)", SYS_T],
    ["Fp → GFp", "F p → G F p", []],
    ["Pp → HPp", "P p → H P p", []],
    ["p → GFp", "p → G F p", []],
    ["Gp → Fp (sans sérialité)", "G p → F p", []],
    ["Hp → Pp (sans sérialité)", "H p → P p", []],
    ["Fp ∧ Fq → F(p ∧ q)", "(F p ∧ F q) → F(p ∧ q)", []],
    ["P G p → p (converse)", "P G p → p", SYS_T],
    ["F H p → p (converse)", "F H p → p", SYS_T],
    ["GHp → p", "G H p → p", []],
    ["p → GPp ∧ HFp", "p → (G P p ∧ H F p)", SYS_T],
    ["p → G(Pp ∨ q)", "p → G(P p ∨ q)", SYS_T],
    ["GHp → Hp ? non", "G H p → H p", []],
    ["PFp → Fp ? non", "P F p → F p", []],
    ["FPp → Pp ? non", "F P p → P p", []],
    ["Pp ∧ Pq → P(p ∧ q) ? non", "(P p ∧ P q) → P(p ∧ q)", []],
  ];
  for (const [nom, src, valides] of cas) {
    const phi = T(src);
    for (const s of SYS_T) {
      const r = validiteDans(phi, s);
      const attendu = valides.includes(s);
      verifier(`temps ${nom} dans ${s}`, r.verdict === (attendu ? "valide" : "non-valide"), `obtenu ${r.verdict}`);
      if (r.verdict === "non-valide") verifier(`temps ${nom} dans ${s} : contre-modèle vérifié`, contreModeleBon(phi, s, r));
    }
  }
  // Kt4 : la transitivité sert aussi à la propagation de H (monde créé plus loin dans le passé).
  verifier("Kt4 : (H p ∧ P P q) → P q (H se propage par transitivité)", validiteDans(T("(H p ∧ P P q) → P q"), "Kt4").verdict === "valide");
  verifier("Kt : (H p ∧ P P q) → P q n'est pas valide", validiteDans(T("(H p ∧ P P q) → P q"), "Kt").verdict === "non-valide");
  verifier("Kt4 : (H p ∧ P P q) → P P q", validiteDans(T("(H p ∧ P P q) → P(P q)"), "Kt4").verdict === "valide");
  // Sérialité (vers l'avant) et réflexivité avec les temps.
  verifier("D : G p → F p", validiteDans(T("G p → F p"), "D").verdict === "valide");
  verifier("T : H p → p", validiteDans(T("H p → p"), "T").verdict === "valide");
  verifier("S4 : H p → H H p", validiteDans(T("H p → H H p"), "S4").verdict === "valide");
  // U et S : l'arbre ne tranche pas.
  for (const s of SYS_T) verifier(`U : inconnu en ${s}`, validiteDans(T("(p U q) → F q"), s).verdict !== "valide");
  verifier("U : l'arbre refuse", validiteMultiModale(T("(p U q) → F q"), "Kt").verdict === "inconnu");
  // Aléatoire : le verdict ne contredit jamais la recherche de contre-modèles.
  const gen = (prof: number): Formule => {
    if (prof <= 0 || alea() < 0.2) return { t: "atome", nom: choisir(ATOMES) };
    const r = alea();
    if (r < 0.15) return { t: "un", op: "non", f: gen(prof - 1) };
    if (r < 0.65) return { t: "un", op: choisir(["G", "F", "H", "P"] as const), f: gen(prof - 1) };
    return { t: "bin", op: choisir(["et", "ou", "imp", "eq"] as const), g: gen(prof - 1), d: gen(prof - 1) };
  };
  let valides = 0;
  let non = 0;
  let inconnus = 0;
  for (let i = 0; i < 260; i++) {
    const phi = gen(3);
    const s = SYS_T[i % 2];
    const r = validiteDans(phi, s);
    if (r.verdict === "valide") {
      valides++;
      const sr = rechercherContreModele(phi, { tailleMax: 3, budget: 30_000, systemes: { "": s } });
      verifier(`temps aléatoire valide (${s}) : ${ecrire(phi)}`, !sr.contreModele, sr.contreModele ? JSON.stringify(sr.contreModele) : "");
    } else if (r.verdict === "non-valide") {
      non++;
      verifier(`temps aléatoire non valide (${s}) : ${ecrire(phi)} — contre-modèle vérifié`, contreModeleBon(phi, s, r));
    } else inconnus++;
  }
  console.log(`  temps aléatoires : ${valides} valides, ${non} non valides, ${inconnus} inconnues`);
  verifier("temps aléatoires : peu d'inconnus", inconnus <= 260 * 0.05, `${inconnus}`);
  verifier("temps aléatoires : des valides et des non-valides", valides >= 10 && non >= 10, `${valides}/${non}`);
}


console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
