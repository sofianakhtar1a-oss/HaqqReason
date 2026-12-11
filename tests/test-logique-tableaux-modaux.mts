/*
 * Les tests des arbres modaux étiquetés : axiomes K, T, D, B, 4, 5 dans chaque système, non-théorèmes avec leur
 * contre-modèle vérifié, structure de l'arbre, et accord avec `valideModal` sur des formules aléatoires.
 */
import { f } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import { ecrire } from "../src/lib/logique-formelle/syntaxe/ecrire";
import { arbreModal, feuillesDeLArbre, noeudsDeLArbre, validiteParArbre } from "../src/lib/logique-formelle/preuves/tableaux-modaux";
import { verifierBlocModal } from "./verifier-modal.mts";
import { cadreConvient, contreModeleVerifie, SYSTEMES_ORDONNES, type SystemeModal, valideModal, vraiEn } from "../src/lib/logique-formelle/semantique/kripke";

let echecs = 0;
let total = 0;
function verifier(nom: string, ok: boolean, detail = "") {
  total++;
  if (!ok) {
    echecs++;
    console.error(`✗ ${nom}${detail ? ` — ${detail}` : ""}`);
  }
}
const F = (s: string) => f(s, "modale");

/* ---------- Axiomes et théorèmes : valides exactement dans les systèmes attendus ---------- */

const AXIOMES: [string, string, SystemeModal[]][] = [
  ["K", "□(p → q) → (□p → □q)", SYSTEMES_ORDONNES],
  ["T", "□p → p", ["T", "B", "S4", "S5"]],
  ["D", "□p → ◇p", ["D", "T", "B", "KD", "KD45", "S4", "S5"]],
  ["B", "p → □◇p", ["B", "S5"]],
  ["4", "□p → □□p", ["K4", "KD45", "S4", "S5"]],
  ["5", "◇p → □◇p", ["K5", "KD45", "S5"]],
  ["dual □◇", "□p ↔ ¬◇¬p", SYSTEMES_ORDONNES],
  ["◇ distribue sur ∨", "◇(p ∨ q) ↔ (◇p ∨ ◇q)", SYSTEMES_ORDONNES],
  ["□ distribue sur ∧", "□(p ∧ q) ↔ (□p ∧ □q)", SYSTEMES_ORDONNES],
  ["p → ◇p", "p → ◇p", ["T", "B", "S4", "S5"]],
  ["◇□p → □p en S5", "◇□p → □p", ["K5", "KD45", "S5"]],
  ["◇□p → p en B", "◇□p → p", ["B", "S5"]],
  ["□◇□p ↔ ◇□p", "□◇□p ↔ ◇□p", ["KD45", "S5"]],
  ["□□p ↔ □p", "□□p ↔ □p", ["KD45", "S4", "S5"]],
  ["◇◇p → ◇p", "◇◇p → ◇p", ["K4", "KD45", "S4", "S5"]],
  ["□⊤", "□⊤", SYSTEMES_ORDONNES],
  ["¬◇⊥", "¬◇⊥", SYSTEMES_ORDONNES],
  ["⥽ : (p ⥽ q) ↔ □(p → q)", "(p ⥽ q) ↔ □(p → q)", SYSTEMES_ORDONNES],
  ["transitivité de ⥽", "((p ⥽ q) ∧ (q ⥽ r)) → (p ⥽ r)", SYSTEMES_ORDONNES],
  ["□p → □(q → p)", "□p → □(q → p)", SYSTEMES_ORDONNES],
];
for (const [nom, src, valides] of AXIOMES) {
  const phi = F(src);
  for (const s of SYSTEMES_ORDONNES) {
    const r = validiteParArbre(phi, s);
    const attendu = valides.includes(s);
    verifier(`${nom} dans ${s} : ${attendu ? "valide" : "non valide"}`, r.verdict === (attendu ? "valide" : "non-valide"), `obtenu ${r.verdict} ${r.raison ?? ""}`);
    if (r.verdict === "non-valide" && r.contreModele) {
      verifier(`${nom} dans ${s} : contre-modèle vérifié`, contreModeleVerifie(phi, s, r.contreModele) && cadreConvient(r.contreModele.modele, s) && !vraiEn(r.contreModele.modele, r.contreModele.monde, phi));
    }
  }
}

/* ---------- Non-théorèmes classiques, avec contre-modèle ---------- */

const NON_THEOREMES: [string, SystemeModal][] = [
  ["p → □p", "S5"],
  ["◇p → □p", "S5"],
  ["□(p ∨ q) → (□p ∨ □q)", "S5"],
  ["(◇p ∧ ◇q) → ◇(p ∧ q)", "S5"],
  ["□p → □q", "K"],
  ["◇p", "S5"],
  ["□◇p → ◇□p", "K"],
  ["p ∧ ¬p", "T"],
  ["□p → p", "D"],
  ["p → □◇p", "S4"],
  ["◇p → □◇p", "S4"],
  ["□p → □□p", "T"],
  ["□p → □□p", "B"],
];
for (const [src, s] of NON_THEOREMES) {
  const phi = F(src);
  const r = validiteParArbre(phi, s);
  verifier(`non-théorème ${src} (${s})`, r.verdict === "non-valide" && !!r.contreModele && contreModeleVerifie(phi, s, r.contreModele), `obtenu ${r.verdict}`);
  verifier(`${src} (${s}) : l'arbre a une branche ouverte et un modèle`, r.arbre.statut === "ouvert" && r.arbre.modele !== undefined);
}

/* ---------- Structure de l'arbre ---------- */

{
  const a = arbreModal([F("¬(□(p → q) → (□p → □q))")], "K");
  verifier("arbre K : fermé", a.statut === "ferme");
  const ns = noeudsDeLArbre(a);
  verifier("numéros uniques et dans l'ordre", new Set(ns.map((n) => n.id)).size === ns.length && ns.every((n, i) => n.id === ns[i].id));
  verifier("la racine est la formule de départ au monde w0", a.racine?.texte === "¬(□(p → q) → (□p → □q)), w0" && a.racine.justification === "hypothèse");
  verifier("toutes les feuilles sont fermées avec leurs nœuds contradictoires", feuillesDeLArbre(a).every((n) => n.etat === "fermee" && (n.fermeture?.length ?? 0) >= 1 && n.fermeture!.every((id) => ns.some((m) => m.id === id))));
  verifier("il y a une ligne d'accessibilité w0 R w1", ns.some((n) => n.type === "acces" && n.texte === "w0 R w1"));
  verifier("chaque nœud non racine a une justification et des sources existantes", ns.every((n) => n.justification !== "" && n.sources.every((s) => ns.some((m) => m.id === s))));
  verifier("sérialisable (aller-retour JSON)", JSON.stringify(JSON.parse(JSON.stringify(a))) === JSON.stringify(a));
  verifier("règle □ utilisée", ns.some((n) => n.justification.startsWith("□")));
  verifier("règle ¬□ utilisée", ns.some((n) => n.justification.startsWith("¬□")));
}
{
  const a = arbreModal([F("¬(□p → p)")], "T");
  const ns = noeudsDeLArbre(a);
  verifier("T : la réflexivité apparaît", ns.some((n) => n.justification === "T : réflexivité"));
  verifier("T : fermé", a.statut === "ferme");
}
{
  const a = arbreModal([F("¬(□p → □□p)")], "S4");
  verifier("S4 : la transitivité apparaît", noeudsDeLArbre(a).some((n) => n.justification.startsWith("4 : transitivité")));
  const b = arbreModal([F("¬(p → □◇p)")], "B");
  verifier("B : la symétrie apparaît", noeudsDeLArbre(b).some((n) => n.justification.startsWith("B : symétrie")));
  const c = arbreModal([F("¬(◇p → □◇p)")], "K5");
  verifier("K5 : l'euclidianité apparaît", noeudsDeLArbre(c).some((n) => n.justification.startsWith("5 : euclidianité")));
  const d = arbreModal([F("□p"), F("¬◇p")], "D");
  verifier("D : □p, ¬◇p est fermé grâce à la sérialité", d.statut === "ferme" && noeudsDeLArbre(d).some((n) => n.justification === "D : sérialité"));
  const e = arbreModal([F("□p"), F("¬◇p")], "K");
  verifier("K : □p, ¬◇p est satisfiable (monde sans successeur)", e.statut === "ouvert" && e.modele !== undefined);
}
{
  // Un ensemble de formules à satisfaire : modèle lu sur la branche ouverte.
  const forms = [F("◇p"), F("◇¬p"), F("□(p → q)")];
  const a = arbreModal(forms, "S5");
  verifier("ensemble satisfiable en S5 : modèle", a.statut === "ouvert" && !!a.modele && forms.every((g) => vraiEn(a.modele!.modele, a.modele!.monde, g)) && cadreConvient(a.modele!.modele, "S5"));
  verifier("la feuille ouverte est marquée", feuillesDeLArbre(a).some((n) => n.etat === "ouverte"));
  const b = arbreModal([F("p"), F("¬p")], "K");
  verifier("p, ¬p : fermé tout de suite", b.statut === "ferme" && b.nombreNoeuds === 2);
  const c = arbreModal([F("⊥")], "K");
  verifier("⊥ : fermé par un seul nœud", c.statut === "ferme" && c.racine?.fermeture?.length === 1);
  const d = arbreModal([F("¬⊤")], "K");
  verifier("¬⊤ : fermé", d.statut === "ferme");
  const e = arbreModal([F("□⊥"), F("◇⊤")], "K");
  verifier("□⊥, ◇⊤ : fermé", e.statut === "ferme");
  const g = arbreModal([F("□⊥"), F("◇⊤")], "KD");
  verifier("□⊥ seul en KD : fermé (sérialité)", arbreModal([F("□⊥")], "KD").statut === "ferme" && g.statut === "ferme");
}

/* ---------- Terminaison : des formules qui bouclent sans blocage ---------- */

for (const [src, s] of [
  ["□◇p → ◇□p", "S4"],
  ["□◇p → ◇□p", "KD45"],
  ["□(□p → p)", "K4"],
  ["◇□◇p → □◇p", "S5"],
  ["□(◇p ∧ ◇¬p)", "S4"],
  ["□(◇p ∧ ◇¬p)", "D"],
  ["□(◇p ∧ ◇¬p)", "K4"],
  ["□◇p ∧ □◇¬p", "K5"],
] as [string, SystemeModal][]) {
  const r = validiteParArbre(F(src), s);
  verifier(`termine : ${src} (${s})`, r.verdict !== "inconnu", r.raison ?? "");
  const v = valideModal(F(src), s);
  verifier(`accord avec valideModal : ${src} (${s})`, r.verdict === v.verdict, `arbre ${r.verdict}, valideModal ${v.verdict}`);
}
{
  const a = arbreModal([F("□◇p"), F("□◇¬p"), F("□(◇p ∧ ◇¬p)")], "S4", { maxMondes: 1 });
  verifier("la limite de mondes donne « inconnu » avec une raison", a.statut === "inconnu" && /mondes/.test(a.raison ?? ""));
  const b = arbreModal([F("(p ∨ q) ∧ (r ∨ s) ∧ (t ∨ u)")], "K", { maxBranches: 1 });
  verifier("la limite de branches donne « inconnu »", b.statut === "inconnu" && /branches/.test(b.raison ?? ""));
  verifier("opérateur hors langage : inconnu", arbreModal([f("G p", "temporelle")], "K").statut === "inconnu");
  verifier("aucune formule : inconnu", arbreModal([], "K").statut === "inconnu");
}

/* ---------- Accord avec valideModal sur des formules aléatoires ---------- */

let graine = 20260101;
const alea = () => {
  graine = (graine * 1664525 + 1013904223) % 4294967296;
  return graine / 4294967296;
};
const choisir = <T,>(l: T[]): T => l[Math.floor(alea() * l.length)];
function formuleAlea(prof: number): string {
  if (prof === 0 || alea() < 0.15) return choisir(["p", "q", "r", "p", "q"]);
  const r = alea();
  if (r < 0.2) return `¬${enParen(formuleAlea(prof - 1))}`;
  if (r < 0.4) return `□${enParen(formuleAlea(prof - 1))}`;
  if (r < 0.6) return `◇${enParen(formuleAlea(prof - 1))}`;
  return `(${formuleAlea(prof - 1)} ${choisir(["∧", "∨", "→", "↔"])} ${formuleAlea(prof - 1)})`;
}
const enParen = (s: string) => (/^[pqr]$/.test(s) || /^[¬□◇]/.test(s) || s.startsWith("(") ? s : `(${s})`);

const SYS_ALEA: SystemeModal[] = ["K", "T", "D", "B", "K4", "S4", "S5", "KD45", "K5"];
let decides = 0;
let desaccords = 0;
let inconnus = 0;
for (let i = 0; i < 200; i++) {
  const src = formuleAlea(3);
  const s = SYS_ALEA[i % SYS_ALEA.length];
  let phi: Formule;
  try {
    phi = F(src);
  } catch {
    continue;
  }
  const a = validiteParArbre(phi, s);
  const b = valideModal(phi, s);
  if (a.verdict === "inconnu") {
    inconnus++;
    continue;
  }
  decides++;
  if (b.verdict !== "inconnu" && a.verdict !== b.verdict) {
    desaccords++;
    verifier(`accord ${ecrire(phi)} (${s})`, false, `arbre ${a.verdict}, valideModal ${b.verdict}`);
  }
  if (a.verdict === "non-valide") verifier(`contre-modèle aléatoire vérifié ${ecrire(phi)} (${s})`, contreModeleVerifie(phi, s, a.contreModele!));
}
verifier("aucun désaccord sur 200 formules aléatoires", desaccords === 0);
verifier("au moins 95 % des formules aléatoires sont tranchées", decides >= 190, `${decides} tranchées, ${inconnus} inconnues`);
verifier("200 formules aléatoires essayées", decides + inconnus >= 195);

/* ---------- Le vérificateur de blocs ---------- */
{
  const msgs: string[] = [];
  const err = (_: string, m: string) => msgs.push(m);
  verifier("verifierBlocModal : autre bloc ignoré", verifierBlocModal("x", { b: "p" }, "modale", err) === false);
  verifier("verifierBlocModal : bloc juste (fermé)", verifierBlocModal("x", { b: "tableau-modal", formules: ["¬(□p → p)"], systeme: "T" }, "modale", err) && msgs.length === 0);
  verifier("verifierBlocModal : bloc juste (ouvert)", verifierBlocModal("x", { b: "tableau-modal", formules: ["¬(□p → p)"], systeme: "K" }, "modale", err) && msgs.length === 0);
  verifierBlocModal("x", { b: "tableau-modal", formules: ["□("], systeme: "K" }, "modale", err);
  verifier("verifierBlocModal : formule illisible signalée", msgs.length === 1);
  verifierBlocModal("x", { b: "tableau-modal", formules: ["□p"], systeme: "K" }, "prop", err);
  verifier("verifierBlocModal : mauvais langage signalé", msgs.length === 2);
  verifierBlocModal("x", { b: "tableau-modal", formules: ["□p"], systeme: "Z" as never }, "modale", err);
  verifier("verifierBlocModal : système inconnu signalé", msgs.length === 3);
  verifierBlocModal("x", { b: "tableau-modal", formules: [], systeme: "K" }, "modale", err);
  verifier("verifierBlocModal : liste vide signalée", msgs.length === 4);
}

console.log(`${total - echecs} / ${total} tests réussis.`);
if (echecs > 0) process.exit(1);
