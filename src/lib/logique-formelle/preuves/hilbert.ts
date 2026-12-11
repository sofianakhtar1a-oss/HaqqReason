/*
 * Les systèmes axiomatiques « à la Hilbert » : des schémas d'axiomes et une seule règle, le modus ponens.
 * Le vérificateur reconnaît une instance d'axiome (par filtrage des métavariables φ, ψ, χ) et contrôle chaque
 * application du modus ponens.
 */
import { type Formule, memeFormule } from "../syntaxe/ast";
import { analyser, f } from "../syntaxe/analyseur";
import { ecrire } from "../syntaxe/ecrire";
import { filtrer } from "../syntaxe/outils";

export type SystemeHilbert = { id: string; nom: string; axiomes: { nom: string; schema: Formule }[] };

export const SYSTEMES_HILBERT: Record<string, SystemeHilbert> = {
  lukasiewicz: {
    id: "lukasiewicz",
    nom: "Łukasiewicz (trois axiomes)",
    axiomes: [
      { nom: "A1", schema: f("φ → (ψ → φ)") },
      { nom: "A2", schema: f("(φ → (ψ → χ)) → ((φ → ψ) → (φ → χ))") },
      { nom: "A3", schema: f("(¬φ → ¬ψ) → (ψ → φ)") },
    ],
  },
  mendelson: {
    id: "mendelson",
    nom: "Mendelson",
    axiomes: [
      { nom: "A1", schema: f("φ → (ψ → φ)") },
      { nom: "A2", schema: f("(φ → (ψ → χ)) → ((φ → ψ) → (φ → χ))") },
      { nom: "A3", schema: f("(¬ψ → ¬φ) → ((¬ψ → φ) → ψ)") },
    ],
  },
  "russell-whitehead": {
    id: "russell-whitehead",
    nom: "Russell et Whitehead (Principia)",
    axiomes: [
      { nom: "Taut", schema: f("φ ∨ φ → φ") },
      { nom: "Add", schema: f("ψ → φ ∨ ψ") },
      { nom: "Perm", schema: f("φ ∨ ψ → ψ ∨ φ") },
      { nom: "Assoc", schema: f("φ ∨ (ψ ∨ χ) → ψ ∨ (φ ∨ χ)") },
      { nom: "Sum", schema: f("(ψ → χ) → (φ ∨ ψ → φ ∨ χ)") },
    ],
  },
};

export type JustifHilbert = { type: "premisse" } | { type: "axiome"; nom: string } | { type: "mp"; refs: [number, number] } | { type: "theoreme"; nom: string; schema: string };

export type LigneHilbert = { formule: string | Formule; justif: JustifHilbert };

export type VerdictHilbert = { lignes: { ok: boolean; message?: string }[]; complete: boolean; message?: string };

export function jugerHilbert(systeme: SystemeHilbert, lignes: LigneHilbert[], premisses: Formule[], but: Formule): VerdictHilbert {
  const formules: (Formule | null)[] = [];
  const verdicts = lignes.map((l, i): { ok: boolean; message?: string } => {
    let phi: Formule | null = null;
    if (typeof l.formule === "string") {
      const r = analyser(l.formule);
      if (!r.ok) {
        formules.push(null);
        return { ok: false, message: r.erreur.message };
      }
      phi = r.valeur;
    } else phi = l.formule;
    formules.push(phi);
    const j = l.justif;
    switch (j.type) {
      case "premisse":
        return premisses.some((p) => memeFormule(p, phi!)) ? { ok: true } : { ok: false, message: `${ecrire(phi)} n'est pas une prémisse.` };
      case "axiome": {
        const ax = systeme.axiomes.find((a) => a.nom === j.nom);
        if (!ax) return { ok: false, message: `Le système ${systeme.nom} n'a pas d'axiome ${j.nom}.` };
        if (filtrer(ax.schema, phi)) return { ok: true };
        const autre = systeme.axiomes.find((a) => filtrer(a.schema, phi!));
        return { ok: false, message: autre ? `C'est une instance de ${autre.nom}, pas de ${j.nom}.` : `${ecrire(phi)} n'est pas une instance de ${j.nom}, ${ecrire(ax.schema)} : il faut remplacer chaque lettre grecque par une même formule partout.` };
      }
      case "theoreme": {
        const r = analyser(j.schema);
        if (!r.ok) return { ok: false, message: "Schéma de théorème mal écrit." };
        return filtrer(r.valeur, phi) ? { ok: true } : { ok: false, message: `${ecrire(phi)} n'est pas une instance de ${j.nom}.` };
      }
      case "mp": {
        const fautive = j.refs.find((n) => !Number.isInteger(n) || n < 1 || n > i);
        if (fautive !== undefined) return { ok: false, message: `MP cite deux lignes qui précèdent (la ligne ${fautive} ne convient pas).` };
        const [a, b] = j.refs.map((n) => formules[n - 1]);
        if (!a || !b) return { ok: false, message: "Une ligne citée est mal écrite." };
        for (const [x, y] of [
          [a, b],
          [b, a],
        ] as [Formule, Formule][]) {
          if (y.t === "bin" && y.op === "imp" && memeFormule(y.g, x)) return memeFormule(y.d, phi) ? { ok: true } : { ok: false, message: `De ${ecrire(x)} et ${ecrire(y)}, MP donne ${ecrire(y.d)}.` };
        }
        return { ok: false, message: "MP demande une formule φ et une implication φ → ψ dont elle est l'antécédent." };
      }
    }
  });
  const n = lignes.length;
  const derniere = n ? formules[n - 1] : null;
  const toutes = verdicts.every((v) => v.ok);
  const message = n === 0 ? "La preuve est vide." : !derniere || !memeFormule(derniere, but) ? `La dernière ligne doit être ${ecrire(but)}.` : !toutes ? "Certaines lignes ne sont pas justifiées." : undefined;
  return { lignes: verdicts, complete: !message && toutes, message };
}
