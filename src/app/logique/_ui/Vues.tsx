"use client";

import { TexteSur } from "./Texte";
import { useMemo, useState } from "react";
import { f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { Formule as FormuleAST } from "@/lib/logique-formelle/syntaxe/ast";
import { enfants } from "@/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { ecrire } from "@/lib/logique-formelle/syntaxe/ecrire";
import { evaluer, tableDeVerite, variables } from "@/lib/logique-formelle/semantique/classique";
import { REGLES, jugerPreuve, type LigneDN, type Ref } from "@/lib/logique-formelle/preuves/deduction-naturelle";
import { decomposition, type NoeudTableau, tableauAutomatique } from "@/lib/logique-formelle/preuves/tableaux";
import { type NoeudSequent, prouverSequent } from "@/lib/logique-formelle/preuves/sequents";
import { analyserSequent } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { LignePreuve } from "@/lib/logique-formelle/contenu/types";
import { Formule } from "./Formule";

/* ---------- Valeurs de vérité ---------- */

export function Valeur({ v }: { v: boolean }) {
  return (
    <span className={v ? "lf-v" : "lf-faux-val"} aria-label={v ? "vrai" : "faux"}>
      {v ? "V" : "F"}
    </span>
  );
}

/* ---------- Table de vérité (à explorer) ---------- */

export function TableVue({ f, l = "prop", colonnes = "toutes", legende }: { f: string[]; l?: LangageId; colonnes?: "toutes" | "finales"; legende?: string }) {
  const table = useMemo(() => tableDeVerite(f.map((x) => lire(x, l)), colonnes), [f, l, colonnes]);
  const [active, setActive] = useState<number | null>(null);
  const nv = table.variables.length;
  const finales = new Set(f.map((x) => ecrire(lire(x, l))));
  return (
    <figure>
      <div className="lf-table-cadre">
        <table className="lf-table">
          <thead>
            <tr>
              {table.colonnes.map((c, j) => (
                <th key={j} scope="col" className={`${j === nv ? "lf-sep" : ""} ${finales.has(ecrire(c)) ? "est-finale" : ""}`}>
                  <Formule f={c} l={l} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.lignes.map((ligne, i) => (
              <tr key={i} className={active === i ? "est-active" : ""} onClick={() => setActive(active === i ? null : i)}>
                {ligne.valeurs.map((v, j) => (
                  <td key={j} className={`${j === nv ? "lf-sep" : ""} ${finales.has(ecrire(table.colonnes[j])) ? "est-finale" : ""}`}>
                    <Valeur v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {legende && <figcaption className="lf-legende"><TexteSur t={legende} l={l} /></figcaption>}
    </figure>
  );
}

/* ---------- L'évaluateur : changer les valeurs, voir le calcul ---------- */

export function Evaluateur({ f, l = "prop" }: { f: string; l?: LangageId }) {
  const phi = useMemo(() => lire(f, l), [f, l]);
  const vars = useMemo(() => variables(phi), [phi]);
  const [v, setV] = useState<Record<string, boolean>>(() => Object.fromEntries(vars.map((x) => [x, true])));
  // Les sous-formules, des plus simples à la plus complexe.
  const etapes = useMemo(() => {
    const sortie: FormuleAST[] = [];
    const vues = new Set<string>();
    const parcourir = (g: FormuleAST) => {
      enfants(g).forEach(parcourir);
      if (g.t !== "atome" && g.t !== "meta") {
        const k = ecrire(g);
        if (!vues.has(k)) {
          vues.add(k);
          sortie.push(g);
        }
      }
    };
    parcourir(phi);
    return sortie;
  }, [phi]);
  return (
    <div className="lf-evaluateur">
      <div className="lf-interrupteurs" role="group" aria-label="Les valeurs des variables">
        {vars.map((x) => (
          <button key={x} type="button" className="lf-interrupteur" aria-pressed={v[x]} onClick={() => setV({ ...v, [x]: !v[x] })}>
            <Formule f={x} l={l} />
            <span className="lf-pastille" data-val={v[x] ? "V" : "F"}>
              {v[x] ? "V" : "F"}
            </span>
          </button>
        ))}
      </div>
      <div className="lf-calcul" aria-live="polite">
        {etapes.map((g, i) => {
          const val = evaluer(g, v);
          return (
            <div key={i} className={`lf-calcul-ligne ${i === etapes.length - 1 ? "est-finale" : ""}`}>
              <Formule f={g} l={l} />
              <span className="lf-pastille" data-val={val ? "V" : "F"}>
                {val ? "V" : "F"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- L'arbre d'une formule ---------- */

type Place = { f: FormuleAST; x: number; y: number; etiquette: string; enfants: Place[] };

function etiquette(f: FormuleAST): string {
  switch (f.t) {
    case "un":
      return f.op === "non" ? "¬" : f.op === "nec" ? "□" : f.op === "pos" ? "◇" : f.op;
    case "bin":
      return { et: "∧", ou: "∨", imp: "→", eq: "↔", xor: "⊕", nand: "↑", nor: "↓" }[f.op as string] ?? f.op;
    case "quant":
      return `${f.q === "tout" ? "∀" : f.q === "existe" ? "∃" : "∃!"}${f.v}`;
    default:
      return ecrire(f);
  }
}

export function ArbreVue({ f, l = "prop", legende }: { f: string; l?: LangageId; legende?: string }) {
  const phi = useMemo(() => lire(f, l), [f, l]);
  const { racine, largeur, hauteur } = useMemo(() => {
    let feuille = 0;
    const PAS_X = 56;
    const PAS_Y = 64;
    const placer = (g: FormuleAST, profondeur: number): Place => {
      const es = enfants(g).map((e) => placer(e, profondeur + 1));
      const x = es.length ? (es[0].x + es[es.length - 1].x) / 2 : 30 + feuille++ * PAS_X;
      return { f: g, x, y: 30 + profondeur * PAS_Y, etiquette: etiquette(g), enfants: es };
    };
    const r = placer(phi, 0);
    let maxY = 0;
    const parcourir = (p: Place) => {
      maxY = Math.max(maxY, p.y);
      p.enfants.forEach(parcourir);
    };
    parcourir(r);
    return { racine: r, largeur: Math.max(60, feuille * PAS_X + 4), hauteur: maxY + 30 };
  }, [phi]);
  const traits: React.ReactNode[] = [];
  const noeuds: React.ReactNode[] = [];
  const dessiner = (p: Place, cle: string) => {
    p.enfants.forEach((e, i) => {
      traits.push(<line key={`${cle}-${i}`} className="lf-arbre-trait" x1={p.x} y1={p.y + 14} x2={e.x} y2={e.y - 14} />);
      dessiner(e, `${cle}-${i}`);
    });
    const largeurTexte = Math.max(26, p.etiquette.length * 10 + 14);
    noeuds.push(
      <g key={cle}>
        <rect className="lf-arbre-noeud" x={p.x - largeurTexte / 2} y={p.y - 14} width={largeurTexte} height={28} rx={14} />
        <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="16" style={{ fill: couleurDe(p.f) }}>
          {p.etiquette}
        </text>
      </g>,
    );
  };
  dessiner(racine, "r");
  return (
    <figure className="lf-arbre">
      <svg viewBox={`0 0 ${largeur} ${hauteur}`} width={largeur} height={hauteur} role="img" aria-label={`Arbre de la formule ${ecrire(phi)}`}>
        {traits}
        {noeuds}
      </svg>
      {legende && (
        <figcaption className="lf-legende">
          <TexteSur t={legende} l={l} />
        </figcaption>
      )}
    </figure>
  );
}

function couleurDe(f: FormuleAST): string {
  if (f.t === "un") return f.op === "non" ? "var(--lf-non)" : f.op === "pos" ? "var(--lf-diamant)" : "var(--lf-boite)";
  if (f.t === "bin") return `var(--lf-${{ et: "et", ou: "ou", imp: "imp", eq: "eq", xor: "xor", nand: "nand", nor: "nor" }[f.op as string] ?? "jusqua"})`;
  if (f.t === "quant") return f.q === "tout" ? "var(--lf-tout)" : "var(--lf-existe)";
  return "var(--encre)";
}

/* ---------- Une preuve de Fitch ---------- */

export function texteRefs(refs: Ref[]): string {
  return refs.map((r) => (typeof r === "number" ? String(r) : `${r.de}–${r.a}`)).join(", ");
}

export function PreuveVue({
  lignes,
  premisses,
  conclusion,
  l = "prop",
  derivees,
  modal,
  legende,
}: {
  lignes: LignePreuve[];
  premisses: string[];
  conclusion: string;
  l?: LangageId;
  derivees?: boolean;
  modal?: "K" | "T" | "S4" | "S5";
  legende?: string;
}) {
  const lds: LigneDN[] = lignes.map(([formule, profondeur, regle, ...refs]) => ({ formule, profondeur, regle, refs }));
  const verdict = useMemo(
    () => jugerPreuve(lds, premisses.map((p) => lire(p, l)), lire(conclusion, l), { langage: l, derivees: Boolean(derivees), intuitionniste: false, modal }),
    [lds, premisses, conclusion, l, derivees, modal],
  );
  return (
    <figure className="lf-preuve-fitch">
      <LignesFitch lignes={lds} l={l} verdicts={verdict.lignes.map((v) => v.ok)} />
      {legende && <figcaption className="lf-legende" style={{ paddingLeft: "0.5rem" }}><TexteSur t={legende} l={l} /></figcaption>}
    </figure>
  );
}

/**
 * Pour chaque ligne, les sous-preuves ouvertes (profondeurs 1 à n) qui sont des boîtes strictes de la logique modale :
 * leur barre est doublée, pour qu'on voie d'un coup d'œil où l'on ne peut importer que par □E.
 */
export function barresStrictes(lignes: LigneDN[]): boolean[][] {
  const pile: boolean[] = [];
  return lignes.map((ligne) => {
    pile.length = ligne.profondeur;
    if (ligne.profondeur > 0 && (ligne.regle === "hyp" || ligne.regle === "strict")) pile[ligne.profondeur - 1] = ligne.regle === "strict";
    return Array.from({ length: ligne.profondeur }, (_, k) => Boolean(pile[k]));
  });
}

export function LignesFitch({ lignes, l, verdicts }: { lignes: LigneDN[]; l: LangageId; verdicts?: boolean[] }) {
  const derniereProfondeur = (i: number) => lignes[i].profondeur;
  const strictes = barresStrictes(lignes);
  return (
    <div role="list">
      {lignes.map((ligne, i) => {
        const hyp = ligne.regle === "hyp";
        const finPremisses = hyp && ligne.profondeur === 0 && (i === lignes.length - 1 || lignes[i + 1].regle !== "hyp" || lignes[i + 1].profondeur > 0);
        const estHypOuverture = (hyp || ligne.regle === "strict") && ligne.profondeur > 0;
        return (
          <div key={i} role="listitem" className={`lf-ligne ${estHypOuverture || finPremisses ? "est-hypothese" : ""} ${verdicts ? (verdicts[i] ? "est-juste" : "est-fausse") : ""}`}>
            <span className="lf-ligne-num">{i + 1}</span>
            <span className="lf-ligne-corps">
              <span className="lf-barre" />
              {Array.from({ length: derniereProfondeur(i) }, (_, k) => (
                <span key={k} className={`lf-barre${strictes[i][k] ? " est-stricte" : ""}`} />
              ))}
              <span className="lf-ligne-formule">{typeof ligne.formule === "string" ? <Formule f={ligne.formule} l={l} /> : <Formule f={ligne.formule} l={l} />}</span>
            </span>
            <span className="lf-ligne-justif">
              {ligne.regle === "hyp" ? (ligne.profondeur === 0 ? "Prém." : "Hyp.") : `${REGLES[ligne.regle].nom}${ligne.refs.length ? ` ${texteRefs(ligne.refs)}` : ""}`}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Un arbre de réfutation construit par le moteur ---------- */

export function TableauVue({ formules, l = "prop", legende }: { formules: string[]; l?: LangageId; legende?: string }) {
  const r = useMemo(() => tableauAutomatique(formules.map((x) => lire(x, l))), [formules, l]);
  const racine = r.tableau.racine;
  return (
    <figure className="lf-tableau">
      {racine && <NoeudVue n={racine} l={l} developpes={r.tableau.developpes} instances={r.tableau.instances} />}
      {legende && <figcaption className="lf-legende"><TexteSur t={legende} l={l} /></figcaption>}
    </figure>
  );
}

function NoeudVue({ n, l, developpes, instances }: { n: NoeudTableau; l: LangageId; developpes: Set<number>; instances: Map<number, Set<string>> }) {
  const d = decomposition(n.f);
  const fait = developpes.has(n.id) || (d.type === "gamma" && (instances.get(n.id)?.size ?? 0) > 0);
  return (
    <div className="lf-tableau-noeud">
      <span className={`lf-tableau-formule ${fait && d.type !== "litteral" ? "est-developpee" : ""}`}>
        <Formule f={n.f} l={l} />
      </span>
      {n.enfants.length === 1 && (
        <>
          <span className="lf-tableau-lien" aria-hidden="true" />
          <NoeudVue n={n.enfants[0]} l={l} developpes={developpes} instances={instances} />
        </>
      )}
      {n.enfants.length > 1 && (
        <div className="lf-tableau-branches">
          {n.enfants.map((e) => (
            <NoeudVue key={e.id} n={e} l={l} developpes={developpes} instances={instances} />
          ))}
        </div>
      )}
      {n.enfants.length === 0 && (
        <span className={`lf-tableau-fin ${n.fermeture ? "est-fermee" : "est-ouverte"}`} aria-label={n.fermeture ? "branche fermée" : "branche ouverte"}>
          {n.fermeture ? "×" : "○"}
        </span>
      )}
    </div>
  );
}

/* ---------- Une preuve en calcul des séquents ---------- */

export function SequentVue({ s, legende }: { s: string; legende?: string }) {
  const r = useMemo(() => {
    const a = analyserSequent(s);
    if (!a.ok) return null;
    return prouverSequent({ g: a.valeur.hypotheses, d: a.valeur.conclusions });
  }, [s]);
  if (!r) return null;
  return (
    <figure className="lf-tableau" style={{ textAlign: "left" }}>
      <SequentNoeud n={r.preuve} />
      {legende && <figcaption className="lf-legende"><TexteSur t={legende} l="prop" /></figcaption>}
    </figure>
  );
}

function SequentNoeud({ n }: { n: NoeudSequent }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
        <span className="lf-f">
          {n.seq.g.map((x, i) => (
            <span key={i}>
              {i > 0 && ", "}
              <Formule f={x} />
            </span>
          ))}
          <span className="lf-op" data-f="meta">
            {" ⊢ "}
          </span>
          {n.seq.d.map((x, i) => (
            <span key={i}>
              {i > 0 && ", "}
              <Formule f={x} />
            </span>
          ))}
        </span>
        <span className="lf-signe">{n.regle === "axiome" ? "axiome" : n.regle ?? "ouvert : contre-exemple"}</span>
      </div>
      {n.enfants.length > 0 && (
        <div style={{ paddingLeft: "1.1rem", borderLeft: "1.5px solid var(--trait)", display: "grid", gap: "0.45rem" }}>
          {n.enfants.map((e, i) => (
            <SequentNoeud key={i} n={e} />
          ))}
        </div>
      )}
    </div>
  );
}
