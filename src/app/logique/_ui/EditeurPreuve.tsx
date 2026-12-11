"use client";

import { Box, CornerDownRight, CornerLeftUp, Plus, Trash2, Undo2 } from "lucide-react";
import { useMemo, useState } from "react";
import { f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { jugerPreuve, type LigneDN, type Ref, REGLES, type RegleDN, type VerdictPreuve } from "@/lib/logique-formelle/preuves/deduction-naturelle";
import { ChampFormule } from "./ChampFormule";
import { Formule } from "./Formule";
import { barresStrictes, texteRefs } from "./Vues";

/*
 * L'éditeur de preuve en déduction naturelle (présentation de Fitch). Les prémisses sont déjà posées. Pour chaque
 * nouvelle ligne : la formule, la règle, puis les lignes citées (on les touche dans la preuve : toucher
 * l'hypothèse d'une sous-preuve fermée la cite tout entière). Chaque ligne est jugée aussitôt.
 */

const BASE: RegleDN[] = ["reit", "etI", "etE", "ouI", "ouE", "impI", "impE", "eqI", "eqE", "nonI", "nonE", "botE"];
const CLASSIQUES: RegleDN[] = ["raa", "nonnonE", "te"];
const DERIVEES: RegleDN[] = ["mt", "sd", "sh", "nonnonI", "dm", "contrap", "impdef", "dilemme"];
const QUANTIF: RegleDN[] = ["toutE", "toutI", "existeI", "existeE", "egalI", "egalE"];
const MODALES: RegleDN[] = ["necI", "necE", "posI", "posE"];

/** Une ligne qui ouvre une sous-preuve : une hypothèse, ou une boîte stricte (logique modale). */
const ouvre = (l: LigneDN) => l.profondeur > 0 && (l.regle === "hyp" || l.regle === "strict");

export type ReglagesPreuve = { l: LangageId; derivees: boolean; intuitionniste: boolean; interdites?: RegleDN[]; /** Logique modale : le système (K par défaut). */ modal?: "K" | "T" | "S4" | "S5" };

export function EditeurPreuve({
  premisses,
  conclusion,
  reglages,
  onVerdict,
  lignesInitiales,
  desactive,
}: {
  premisses: string[];
  conclusion: string;
  reglages: ReglagesPreuve;
  onVerdict?: (v: VerdictPreuve, lignes: LigneDN[]) => void;
  lignesInitiales?: LigneDN[];
  desactive?: boolean;
}) {
  const { l } = reglages;
  const depart: LigneDN[] = useMemo(() => premisses.map((p) => ({ formule: p, profondeur: 0, regle: "hyp" as const, refs: [] })), [premisses]);
  const [lignes, setLignes] = useState<LigneDN[]>(lignesInitiales ?? depart);
  const [brouillon, setBrouillon] = useState<{ formule: string; regle: RegleDN | null; refs: (Ref | null)[]; profondeur: number }>(() => ({
    formule: "",
    regle: null,
    refs: [],
    profondeur: 0,
  }));
  const [ouverte, setOuverte] = useState<number | null>(null);

  const verdict = useMemo(
    () => jugerPreuve(lignes, premisses.map((p) => lire(p, l)), lire(conclusion, l), { langage: l, derivees: reglages.derivees, intuitionniste: reglages.intuitionniste, interdites: reglages.interdites, modal: reglages.modal }),
    [lignes, premisses, conclusion, l, reglages.derivees, reglages.intuitionniste, reglages.interdites, reglages.modal],
  );

  const regles = useMemo(() => {
    const r = [...BASE];
    if (!reglages.intuitionniste) r.push(...CLASSIQUES);
    if (reglages.derivees) r.push(...DERIVEES);
    if (["po", "so", "libre", "modale-po"].includes(l)) r.push(...QUANTIF);
    if (l === "modale") {
      r.push(...MODALES);
      if (reglages.modal && reglages.modal !== "K") r.push("necT");
      if (reglages.modal === "S4" || reglages.modal === "S5") r.push("necR");
    }
    return r.filter((x) => !reglages.interdites?.includes(x));
  }, [reglages, l]);

  // Les sous-preuves fermées (pour citer une sous-preuve en touchant son hypothèse).
  const sousPreuves = useMemo(() => {
    const sortie: { de: number; a: number }[] = [];
    lignes.forEach((ligne, i) => {
      if (!ouvre(ligne)) return;
      let fin = i;
      for (let k = i + 1; k < lignes.length; k++) {
        if (lignes[k].profondeur < ligne.profondeur || (lignes[k].profondeur === ligne.profondeur && ouvre(lignes[k]))) break;
        fin = k;
      }
      sortie.push({ de: i + 1, a: fin + 1 });
    });
    return sortie;
  }, [lignes]);

  const profondeurCourante = lignes.length ? lignes[lignes.length - 1].profondeur : 0;
  const attendues = brouillon.regle ? REGLES[brouillon.regle].refs : [];

  const toucherLigne = (n: number) => {
    if (desactive || !brouillon.regle) {
      setOuverte(ouverte === n ? null : n);
      return;
    }
    const k = brouillon.refs.findIndex((r) => r === null);
    if (k < 0) return;
    const type = attendues[k];
    let ref: Ref = n;
    if (type === "s") {
      const sp = sousPreuves.find((s) => s.de === n) ?? sousPreuves.find((s) => s.a === n);
      if (!sp) return;
      ref = sp;
    }
    const refs = [...brouillon.refs];
    refs[k] = ref;
    setBrouillon({ ...brouillon, refs });
  };

  const choisirRegle = (r: RegleDN) => {
    setBrouillon({ ...brouillon, regle: r, refs: REGLES[r].refs.map(() => null) });
  };

  const ajouter = () => {
    if (!brouillon.regle || !brouillon.formule.trim() || brouillon.refs.some((r) => r === null)) return;
    const nouvelle: LigneDN = { formule: brouillon.formule, profondeur: brouillon.regle === "hyp" || brouillon.regle === "strict" ? Math.max(1, brouillon.profondeur) : brouillon.profondeur, regle: brouillon.regle, refs: brouillon.refs as Ref[] };
    const suivantes = [...lignes, nouvelle];
    setLignes(suivantes);
    setBrouillon({ formule: "", regle: null, refs: [], profondeur: nouvelle.profondeur });
    const v = jugerPreuve(suivantes, premisses.map((p) => lire(p, l)), lire(conclusion, l), { langage: l, derivees: reglages.derivees, intuitionniste: reglages.intuitionniste, interdites: reglages.interdites, modal: reglages.modal });
    onVerdict?.(v, suivantes);
  };

  const retirerDerniere = () => {
    if (lignes.length <= depart.length) return;
    const suivantes = lignes.slice(0, -1);
    setLignes(suivantes);
    setBrouillon({ ...brouillon, profondeur: suivantes.length ? suivantes[suivantes.length - 1].profondeur : 0 });
  };

  const recommencer = () => {
    setLignes(depart);
    setBrouillon({ formule: "", regle: null, refs: [], profondeur: 0 });
  };

  const brouillonPret = Boolean(brouillon.regle && brouillon.formule.trim() && !brouillon.refs.some((r) => r === null));

  return (
    <div className="lf-editeur-preuve">
      <div className="lf-preuve-fitch" role="list" aria-label="La preuve">
        {lignes.map((ligne, i) => {
          const v = verdict.lignes[i];
          const strictes = barresStrictes(lignes)[i];
          const hyp = ligne.regle === "hyp";
          const boite = ligne.regle === "strict";
          const finPremisses = hyp && ligne.profondeur === 0 && (i === lignes.length - 1 || lignes[i + 1].regle !== "hyp" || lignes[i + 1].profondeur > 0);
          return (
            <div key={i} role="listitem">
              <div className={`lf-ligne ${(hyp && ligne.profondeur > 0) || boite || finPremisses ? "est-hypothese" : ""} ${v?.ok ? "est-juste" : "est-fausse"}`}>
                <button type="button" className="lf-ligne-num lf-bouton-num" onClick={() => toucherLigne(i + 1)} aria-label={`Ligne ${i + 1}${brouillon.regle ? " : la citer" : " : voir le jugement"}`}>
                  {i + 1}
                </button>
                <span className="lf-ligne-corps">
                  <span className="lf-barre" />
                  {Array.from({ length: ligne.profondeur }, (_, k) => (
                    <span key={k} className={`lf-barre${strictes[k] ? " est-stricte" : ""}`} />
                  ))}
                  <span className="lf-ligne-formule">
                    <Formule f={typeof ligne.formule === "string" ? ligne.formule : ligne.formule} l={l} />
                  </span>
                </span>
                <span className="lf-ligne-justif">
                  {hyp ? (ligne.profondeur === 0 ? "Prém." : "Hyp.") : `${REGLES[ligne.regle].nom}${ligne.refs.length ? ` ${texteRefs(ligne.refs)}` : ""}`}
                </span>
              </div>
              {(ouverte === i + 1 || (!v?.ok && i === lignes.length - 1)) && v?.message && (
                <p className="lf-ligne-message" role="status">
                  Ligne {i + 1} : {v.message}
                </p>
              )}
            </div>
          );
        })}
        {lignes.length === 0 && <p className="lf-legende">Aucune prémisse : commence par une hypothèse ou une règle sans référence.</p>}
      </div>

      {!desactive && (
        <div className="lf-nouvelle-ligne">
          <div className="lf-nouvelle-tete">
            <span>
              Ligne {lignes.length + 1}
              {brouillon.profondeur > 0 && <>, en retrait (niveau {brouillon.profondeur})</>}
            </span>
            <div className="lf-actions" style={{ marginTop: 0 }}>
              <button type="button" className="lf-bouton" onClick={() => setBrouillon({ ...brouillon, regle: "hyp", refs: [], profondeur: profondeurCourante + 1 })}>
                <CornerDownRight size={16} aria-hidden="true" />
                Ouvrir une hypothèse
              </button>
              {l === "modale" && (
                <button type="button" className="lf-bouton" onClick={() => setBrouillon({ formule: "⊤", regle: "strict", refs: [], profondeur: profondeurCourante + 1 })}>
                  <Box size={16} aria-hidden="true" />
                  Ouvrir une sous-preuve stricte
                </button>
              )}
              <button
                type="button"
                className="lf-bouton"
                disabled={brouillon.profondeur === 0}
                onClick={() => setBrouillon({ ...brouillon, regle: brouillon.regle === "hyp" || brouillon.regle === "strict" ? null : brouillon.regle, profondeur: Math.max(0, brouillon.profondeur - 1) })}
              >
                <CornerLeftUp size={16} aria-hidden="true" />
                Fermer la sous-preuve
              </button>
            </div>
          </div>
          <ChampFormule valeur={brouillon.formule} onChange={(x) => setBrouillon({ ...brouillon, formule: x })} l={l} etiquette={`Formule de la ligne ${lignes.length + 1}`} onValider={brouillonPret ? ajouter : undefined} />
          <div className="lf-regles" role="group" aria-label="La règle">
            {brouillon.regle === "hyp" ? (
              <span className="lf-signe">Hypothèse (elle ouvre une sous-preuve)</span>
            ) : brouillon.regle === "strict" ? (
              <span className="lf-signe">Sous-preuve stricte : une boîte sans hypothèse, qui commence par ⊤ ; on n&apos;y importe que par □E</span>
            ) : (
              regles.map((r) => (
                <button key={r} type="button" className="lf-regle" aria-pressed={brouillon.regle === r} title={REGLES[r].titre} onClick={() => choisirRegle(r)}>
                  {REGLES[r].nom}
                </button>
              ))
            )}
          </div>
          {brouillon.regle && brouillon.regle !== "hyp" && brouillon.regle !== "strict" && (
            <div className="lf-refs">
              <p className="lf-legende" style={{ margin: 0 }}>
                {REGLES[brouillon.regle].aide}
              </p>
              {attendues.length > 0 && (
                <div className="lf-refs-cases" aria-live="polite">
                  {attendues.map((t, k) => {
                    const r = brouillon.refs[k];
                    return (
                      <button
                        key={k}
                        type="button"
                        className={`lf-ref ${r === null ? "est-vide" : ""}`}
                        onClick={() => {
                          const refs = [...brouillon.refs];
                          refs[k] = null;
                          setBrouillon({ ...brouillon, refs });
                        }}
                        aria-label={r === null ? `${t === "l" ? "Ligne" : "Sous-preuve"} à citer : touche-la dans la preuve` : `Retirer ${texteRefs([r])}`}
                      >
                        {r === null ? (t === "l" ? "ligne ?" : "sous-preuve ?") : texteRefs([r])}
                      </button>
                    );
                  })}
                  <span className="lf-legende" style={{ margin: 0 }}>
                    Touche les numéros dans la preuve.
                  </span>
                </div>
              )}
            </div>
          )}
          <div className="lf-actions">
            <button type="button" className="lf-bouton est-principal" disabled={!brouillonPret} onClick={ajouter}>
              <Plus size={16} aria-hidden="true" />
              Ajouter la ligne
            </button>
            <button type="button" className="lf-bouton" disabled={lignes.length <= depart.length} onClick={retirerDerniere}>
              <Undo2 size={16} aria-hidden="true" />
              Retirer la dernière ligne
            </button>
            <button type="button" className="lf-bouton" disabled={lignes.length <= depart.length} onClick={recommencer}>
              <Trash2 size={16} aria-hidden="true" />
              Recommencer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
