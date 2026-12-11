"use client";

import { useMemo, useState } from "react";
import type { Exercice } from "@/lib/logique-formelle/contenu/types";
import type { Verdict } from "@/lib/logique-formelle/exercices/corriger";
import {
  clesDe,
  corrigerCadre,
  corrigerConstruireKripke,
  corrigerMonde,
  corrigerMondes,
  corrigerValideModal,
  expliquerMonde,
  type ModeleKripke,
  mondesOu,
  NOMS_PROPRIETES,
  type ProprieteCadre,
  PROPRIETES_CADRE,
  SYSTEMES_MODAUX,
  validiteDans,
} from "@/lib/logique-formelle/exercices/kripke";
import { rechercherContreModele, verifierPropriete } from "@/lib/logique-formelle/semantique/kripke";
import { f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { Formule as FormuleAST } from "@/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { BoutonVerifier, Boutons } from "./Commandes";
import { Formule } from "./Formule";
import { EditeurKripke, KripkeVue, modeleVide } from "./Kripke";

/* Les réponses aux exercices sur les mondes possibles. */

type Props<T extends Exercice["type"]> = { e: Extract<Exercice, { type: T }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean };

function Systeme({ s }: { s: keyof typeof SYSTEMES_MODAUX }) {
  return (
    <span className="lf-systeme" title={SYSTEMES_MODAUX[s].description}>
      {SYSTEMES_MODAUX[s].nom}
    </span>
  );
}

export function ReponseMonde({ e, l, onVerdict, verrouille }: Props<"monde">) {
  return (
    <>
      <KripkeVue modele={e.modele} choisi={e.monde} />
      <p className="lf-p">
        En <strong>{e.monde}</strong>, que vaut <Formule f={e.formule} l={l} /> ?
      </p>
      <Boutons
        verrouille={verrouille}
        choix={[
          { t: "Vraie", f: () => onVerdict(corrigerMonde(e.modele, e.formule, e.monde, l, true)) },
          { t: "Fausse", f: () => onVerdict(corrigerMonde(e.modele, e.formule, e.monde, l, false)) },
        ]}
      />
    </>
  );
}

export function ReponseMondes({ e, l, onVerdict, verrouille }: Props<"mondes">) {
  const [choisis, setChoisis] = useState<Set<string>>(new Set());
  const basculer = (w: string) => {
    const s = new Set(choisis);
    if (s.has(w)) s.delete(w);
    else s.add(w);
    setChoisis(s);
  };
  return (
    <>
      <p className="lf-p">
        Touche les mondes où <Formule f={e.formule} l={l} /> est vraie.
      </p>
      <KripkeVue modele={e.modele} marques={choisis} onChoisir={verrouille ? undefined : basculer} />
      <p className="lf-legende">{choisis.size === 0 ? "Aucun monde choisi : si tu valides ainsi, tu dis qu'elle n'est vraie nulle part." : `Choisis : ${[...choisis].sort().join(", ")}.`}</p>
      {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerMondes(e.modele, e.formule, l, choisis))} />}
    </>
  );
}

/** Un éditeur de modèle pour des formules données, avec la valeur de chacune au monde visé. */
function Construire({ formules, l, M, setM, monde, setMonde, verrouille, tailleMax, proprietes }: { formules: FormuleAST[]; l: LangageId; M: ModeleKripke; setM: (M: ModeleKripke) => void; monde: string; setMonde: (w: string) => void; verrouille: boolean; tailleMax?: number; proprietes?: boolean }) {
  return (
    <>
      <EditeurKripke valeur={M} onChange={setM} monde={monde} onMonde={setMonde} desactive={verrouille} tailleMax={tailleMax} proprietes={proprietes} />
      <ul className="lf-valeurs-direct" aria-live="polite" aria-label={`La valeur de chaque formule en ${monde}`}>
        {formules.map((f, i) => {
          let v: boolean | null = null;
          try {
            v = M.mondes.includes(monde) ? mondesOu(M, f).includes(monde) : null;
          } catch {
            v = null;
          }
          return (
            <li key={i}>
              <Formule f={f} l={l} /> en {monde} : {v === null ? "—" : <span className={v ? "lf-v" : "lf-faux-val"}>{v ? "V" : "F"}</span>}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function useModele(formules: FormuleAST[]) {
  const { atomes, cles } = useMemo(() => clesDe(formules), [formules]);
  const [M, setM] = useState<ModeleKripke>(() => modeleVide(atomes, cles));
  const [monde, setMonde] = useState("w1");
  return { M, setM, monde, setMonde };
}

export function ReponseValideModal({ e, l, onVerdict, verrouille }: Props<"valide-modal">) {
  const asts = useMemo(() => [...(e.premisses ?? []), e.formule].map((f) => lire(f, l)), [e.premisses, e.formule, l]);
  const { M, setM, monde, setMonde } = useModele(asts);
  const [non, setNon] = useState(false);
  return (
    <>
      <p className="lf-formule-bloc">
        {e.premisses?.length ? (
          <>
            {e.premisses.map((p, i) => (
              <span key={i}>
                {i > 0 && ", "}
                <Formule f={p} l={l} />
              </span>
            ))}{" "}
            <span className="lf-meta">⊨ </span>
          </>
        ) : null}
        <Formule f={e.formule} l={l} />
      </p>
      <p className="lf-legende">
        Dans le système <Systeme s={e.systeme} /> : {SYSTEMES_MODAUX[e.systeme].description}
      </p>
      {!non ? (
        <Boutons verrouille={verrouille} choix={[{ t: "Valide", f: () => onVerdict(corrigerValideModal(e.formule, e.systeme, l, { valide: true }, e.premisses)) }, { t: "Pas valide", f: () => setNon(true) }]} />
      ) : (
        <>
          <p className="lf-p">Construis un contre-modèle : un cadre de ce système et un monde où {e.premisses?.length ? "les prémisses sont vraies et la conclusion fausse" : "la formule est fausse"}.</p>
          <Construire formules={asts} l={l} M={M} setM={setM} monde={monde} setMonde={setMonde} verrouille={verrouille} proprietes />
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerValideModal(e.formule, e.systeme, l, { valide: false, modele: M, monde }, e.premisses))} />}
        </>
      )}
    </>
  );
}

export function ReponseConstruireKripke({ e, l, onVerdict, verrouille }: Props<"construire-kripke">) {
  const asts = useMemo(() => [...e.vraies, ...e.fausses].map((f) => lire(f, l)), [e.vraies, e.fausses, l]);
  const { M, setM, monde, setMonde } = useModele(asts);
  return (
    <>
      {e.vraies.length > 0 && (
        <p className="lf-p">
          À rendre <strong>vraie{e.vraies.length > 1 ? "s" : ""}</strong> au monde visé :{" "}
          {e.vraies.map((f, i) => (
            <span key={i}>
              {i > 0 && ", "}
              <Formule f={f} l={l} />
            </span>
          ))}
        </p>
      )}
      {e.fausses.length > 0 && (
        <p className="lf-p">
          À rendre <strong>fausse{e.fausses.length > 1 ? "s" : ""}</strong> :{" "}
          {e.fausses.map((f, i) => (
            <span key={i}>
              {i > 0 && ", "}
              <Formule f={f} l={l} />
            </span>
          ))}
        </p>
      )}
      {e.systeme && (
        <p className="lf-legende">
          Le cadre doit être un cadre de <Systeme s={e.systeme} /> : {SYSTEMES_MODAUX[e.systeme].description}
        </p>
      )}
      <Construire formules={asts} l={l} M={M} setM={setM} monde={monde} setMonde={setMonde} verrouille={verrouille} tailleMax={e.tailleMax} proprietes={Boolean(e.systeme)} />
      {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerConstruireKripke(e.vraies, e.fausses, l, M, monde, e.systeme))} />}
    </>
  );
}

export function ReponseCadre({ e, onVerdict, verrouille }: Props<"cadre">) {
  const demandees = e.proprietes ?? PROPRIETES_CADRE;
  const [choisies, setChoisies] = useState<Set<ProprieteCadre>>(new Set());
  const [erreurs, setErreurs] = useState<ProprieteCadre[]>([]);
  return (
    <>
      <KripkeVue modele={e.modele} />
      <p className="lf-p">Coche les propriétés qu&apos;a la relation.</p>
      <div className="lf-interrupteurs" role="group" aria-label="Les propriétés de la relation">
        {demandees.map((p) => (
          <button
            key={p}
            type="button"
            className={`lf-regle ${erreurs.includes(p) ? "est-fautive" : ""}`}
            aria-pressed={choisies.has(p)}
            disabled={verrouille}
            onClick={() => {
              const s = new Set(choisies);
              if (s.has(p)) s.delete(p);
              else s.add(p);
              setChoisies(s);
            }}
          >
            {NOMS_PROPRIETES[p]}
          </button>
        ))}
      </div>
      {!verrouille && (
        <BoutonVerifier
          onClick={() => {
            const v = corrigerCadre(e.modele, e.cle ?? "", choisies, demandees);
            setErreurs(v.erreurs);
            onVerdict(v);
          }}
        />
      )}
    </>
  );
}

/** Les solutions des exercices sur les mondes possibles (null pour les autres). */
export function SolutionKripke({ e, l }: { e: Exercice; l: LangageId }) {
  switch (e.type) {
    case "monde":
      return (
        <ul className="lf-pourquoi">
          {expliquerMonde(e.modele, e.monde, lire(e.formule, l)).map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      );
    case "mondes": {
      const vraies = new Set(mondesOu(e.modele, lire(e.formule, l)));
      return (
        <>
          <KripkeVue modele={e.modele} vraieEn={vraies} />
          <p className="lf-p">{vraies.size ? `Vraie en ${[...vraies].join(", ")}.` : "Vraie en aucun monde."}</p>
        </>
      );
    }
    case "valide-modal": {
      const ps = (e.premisses ?? []).map((p) => lire(p, l));
      const c = lire(e.formule, l);
      const phi: FormuleAST = ps.length ? { t: "bin", op: "imp", g: ps.reduce((a, b) => ({ t: "bin", op: "et", g: a, d: b })), d: c } : c;
      const j = validiteDans(phi, e.systeme);
      if (j.verdict === "valide") return <p className="lf-p">C&apos;est valide dans {e.systeme} : aucun modèle de ce système ne la rend fausse en un monde.</p>;
      if (!j.contreModele) return null;
      return (
        <>
          <p className="lf-p">Ce n&apos;est pas valide dans {e.systeme}. Un contre-modèle, au monde {j.contreModele.monde} :</p>
          <KripkeVue modele={j.contreModele.modele} choisi={j.contreModele.monde} />
        </>
      );
    }
    case "construire-kripke": {
      const vraies = e.vraies.map((f) => lire(f, l));
      const fausses = e.fausses.map((f) => lire(f, l));
      const tout: FormuleAST = [...vraies, ...fausses.map((f): FormuleAST => ({ t: "un", op: "non", f }))].reduce((a, b) => ({ t: "bin", op: "et", g: a, d: b }));
      const { cles } = clesDe([tout]);
      const systemes = e.systeme ? Object.fromEntries((cles.length ? cles : [""]).map((k) => [k, e.systeme!])) : undefined;
      const r = rechercherContreModele({ t: "un", op: "non", f: tout }, { tailleMax: e.tailleMax ?? 4, systemes });
      return r.contreModele ? (
        <>
          <p className="lf-p">Un modèle qui convient, au monde {r.contreModele.monde} :</p>
          <KripkeVue modele={r.contreModele.modele} choisi={r.contreModele.monde} />
        </>
      ) : null;
    }
    case "cadre":
      return (
        <ul className="lf-pourquoi">
          {(e.proprietes ?? PROPRIETES_CADRE).map((p) => {
            const r = verifierPropriete(e.modele, p, e.cle ?? "");
            return (
              <li key={p}>
                {NOMS_PROPRIETES[p]} : {r.tient ? "oui" : "non"}. {r.explication}
              </li>
            );
          })}
        </ul>
      );
    default:
      return null;
  }
}
