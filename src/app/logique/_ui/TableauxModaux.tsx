"use client";

import { useMemo } from "react";
import { f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import { arbreModal, type NoeudModal, type ResultatArbreModal } from "@/lib/logique-formelle/preuves/tableaux-modaux";
import { arbreMultiModal, nomRelation } from "@/lib/logique-formelle/preuves/tableaux-multi-modaux";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { decrireModele, SYSTEMES_MODAUX, type SystemeModal } from "@/lib/logique-formelle/semantique/kripke";
import { Formule } from "./Formule";
import { KripkeVue } from "./Kripke";
import { TexteSur } from "./Texte";

/*
 * L'arbre modal étiqueté à l'écran, dans le style de TableauVue : chaque ligne est une formule avec son monde
 * (« p, w₀ ») ou une ligne d'accessibilité (« w₀ R w₁ »), avec sa justification ; une branche fermée se termine par
 * une croix et dit quelles lignes se contredisent ; une branche ouverte se termine par un rond, et le contre-modèle
 * est dessiné dessous.
 */

const INDICES = "₀₁₂₃₄₅₆₇₈₉";
/** w12 → w₁₂ */
function monde(w: string): string {
  return w.replace(/([A-Za-z]+)([0-9]+)/g, (_, a: string, n: string) => a + [...n].map((c) => INDICES[Number(c)]).join(""));
}

function NoeudModalVue({ n, langage }: { n: NoeudModal; langage: LangageId }) {
  const feuille = n.enfants.length === 0;
  return (
    <div className="lf-tableau-noeud">
      <span className="lf-tableau-formule" style={{ display: "inline-flex", gap: "0.5rem", alignItems: "baseline" }}>
        {n.type === "formule" && n.formule ? (
          <span>
            <Formule f={n.formule} l={langage} />
            <span className="lf-signe">, {monde(n.monde ?? "")}</span>
          </span>
        ) : (
          <span className="lf-signe">
            {monde(n.de ?? "")} {nomRelation(n.relation ?? "")} {monde(n.vers ?? "")}
          </span>
        )}
        <small className="lf-legende" style={{ margin: 0 }}>
          <span className="lf-visuellement-cache">ligne {n.id}, </span>
          {n.id} · {n.justification}
        </small>
      </span>
      {n.enfants.length === 1 && (
        <>
          <span className="lf-tableau-lien" aria-hidden="true" />
          <NoeudModalVue n={n.enfants[0]} langage={langage} />
        </>
      )}
      {n.enfants.length > 1 && (
        <div className="lf-tableau-branches">
          {n.enfants.map((e) => (
            <NoeudModalVue key={e.id} n={e} langage={langage} />
          ))}
        </div>
      )}
      {feuille && (
        <span className={`lf-tableau-fin ${n.etat === "fermee" ? "est-fermee" : "est-ouverte"}`}>
          <span aria-hidden="true">{n.etat === "fermee" ? "×" : n.etat === "ouverte" ? "○" : "…"}</span>
          <span className="lf-visuellement-cache">
            {n.etat === "fermee"
              ? n.fermeture && n.fermeture.length > 1
                ? `branche fermée : les lignes ${n.fermeture.join(" et ")} se contredisent`
                : "branche fermée : contradiction"
              : n.etat === "ouverte"
                ? "branche ouverte et achevée"
                : "branche non développée"}
          </span>
          {n.etat === "fermee" && n.fermeture && n.fermeture.length > 1 && (
            <small className="lf-legende" style={{ display: "block", margin: 0 }}>
              {n.fermeture.join(" / ")}
            </small>
          )}
        </span>
      )}
    </div>
  );
}

function Verdict({ r }: { r: ResultatArbreModal }) {
  const nom = SYSTEMES_MODAUX[r.systeme].nom;
  if (r.statut === "ferme") return <p className="lf-legende">Toutes les branches se ferment : ces formules n&apos;ont aucun modèle dans le système {nom}.</p>;
  if (r.statut === "ouvert") return <p className="lf-legende">Une branche reste ouverte : elle donne un modèle du système {nom} où ces formules sont vraies en w₀.</p>;
  return <p className="lf-legende">L&apos;arbre n&apos;a pas pu être achevé{r.raison ? ` : ${r.raison}` : "."}</p>;
}

/** `langage` « epistemique » : arbre multi-modal, une relation par agent (les arêtes se lisent w R_a v) ; annonces réduites. */
export function TableauModalVue({ formules, systeme, legende, langage = "modale" }: { formules: string[]; systeme: SystemeModal; legende?: string; langage?: LangageId }) {
  const r = useMemo(() => {
    const fs = formules.map((x) => lire(x, langage));
    return langage === "modale" ? arbreModal(fs, systeme) : arbreMultiModal(fs, systeme);
  }, [formules, systeme, langage]);
  return (
    <figure className="lf-tableau" style={{ textAlign: "left" }}>
      <p className="lf-signe">Système {SYSTEMES_MODAUX[systeme].nom}</p>
      {r.racine && (
        <div role="group" aria-label="L'arbre modal">
          <NoeudModalVue n={r.racine} langage={langage} />
        </div>
      )}
      <Verdict r={r} />
      {r.statut === "ouvert" && r.modele && (
        <>
          <KripkeVue modele={r.modele.modele} marques={new Set([r.modele.monde])} titre="Le contre-modèle lu sur la branche ouverte" />
          <p className="lf-visuellement-cache">{decrireModele(r.modele.modele)}</p>
        </>
      )}
      {legende && (
        <figcaption className="lf-legende">
          <TexteSur t={legende} l={langage} />
        </figcaption>
      )}
    </figure>
  );
}
