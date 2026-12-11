"use client";

import { useMemo, useState } from "react";
import type { Exercice } from "@/lib/logique-formelle/contenu/types";
import type { Verdict } from "@/lib/logique-formelle/exercices/corriger";
import {
  corrigerEquivalencePO,
  corrigerLibres,
  corrigerModele,
  corrigerPrenexe,
  corrigerSkolem,
  corrigerSubstitution,
  corrigerUnifier,
  decrire,
  jugerStructure,
  mguTexte,
  signatureDe,
  skolemiser,
  versPrenexe,
  versSaisie,
} from "@/lib/logique-formelle/exercices/premier-ordre";
import { corrigerValiditePO } from "@/lib/logique-formelle/exercices/premier-ordre";
import { corrigerEquivalenceLibre, corrigerValiditeLibre } from "@/lib/logique-formelle/exercices/libre";
import { f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import { ecrire } from "@/lib/logique-formelle/syntaxe/ecrire";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { occurrencesVariables } from "@/lib/logique-formelle/syntaxe/liaisons";
import { chercherModele, consequencePO, equivalentesPO, satisfait, type Structure } from "@/lib/logique-formelle/semantique/premier-ordre";
import { ChampFormule } from "./ChampFormule";
import { BoutonVerifier, Boutons } from "./Commandes";
import { Formule } from "./Formule";
import { TexteSur } from "./Texte";
import { EditeurStructure, StructureVue, structureVide } from "./Structures";
import { Valeur } from "./Vues";

/* Les réponses aux exercices du premier ordre : structures, contre-modèles, variables, substitutions, unification. */

type Props<T extends Exercice["type"]> = { e: Extract<Exercice, { type: T }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean };

export const estPremierOrdre = (l: LangageId) => l === "po" || l === "so" || l === "libre";

/** L'argument écrit en colonne : les prémisses, un trait, la conclusion. */
function Argument({ premisses, conclusion, l }: { premisses: string[]; conclusion: string; l: LangageId }) {
  return (
    <div className="lf-formule-bloc" style={{ textAlign: "left" }}>
      {premisses.map((p, i) => (
        <div key={i}>
          <Formule f={p} l={l} />
        </div>
      ))}
      <div style={{ borderTop: "1.5px solid var(--trait)", marginTop: "0.35rem", paddingTop: "0.35rem" }}>
        <span className="lf-f">
          <span className="lf-op" data-f="meta">
            ∴{" "}
          </span>
        </span>
        <Formule f={conclusion} l={l} />
      </div>
    </div>
  );
}

/** Un éditeur de structure, avec la valeur de chaque formule en direct. */
function Construire({ formules, l, M, setM, verrouille, tailleMax }: { formules: string[]; l: LangageId; M: Structure; setM: (M: Structure) => void; verrouille: boolean; tailleMax?: number }) {
  const asts = useMemo(() => formules.map((f) => lire(f, l)), [formules, l]);
  const sig = useMemo(() => signatureDe(asts), [asts]);
  return (
    <>
      <EditeurStructure signature={sig} valeur={M} onChange={setM} desactive={verrouille} tailleMax={tailleMax} />
      <ul className="lf-valeurs-direct" aria-live="polite" aria-label="La valeur de chaque formule dans ta structure">
        {asts.map((a, i) => {
          let v: boolean | null = null;
          try {
            v = satisfait(a, M);
          } catch {
            v = null;
          }
          return (
            <li key={i}>
              <Formule f={a} l={l} /> {v === null ? <span className="lf-legende">(structure incomplète)</span> : <Valeur v={v} />}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function useStructureDe(formules: string[], l: LangageId) {
  return useState<Structure>(() => structureVide(signatureDe(formules.map((f) => lire(f, l)))));
}

export function ReponseValiditePO({ e, l, onVerdict, verrouille }: Props<"validite">) {
  const [invalide, setInvalide] = useState(false);
  const [M, setM] = useStructureDe([...e.premisses, e.conclusion], l);
  return (
    <>
      <Argument premisses={e.premisses} conclusion={e.conclusion} l={l} />
      {!invalide ? (
        <Boutons verrouille={verrouille} choix={[{ t: "Valide", f: () => onVerdict(corrigerValiditePO(e.premisses, e.conclusion, l, { valide: true })) }, { t: "Non valide", f: () => setInvalide(true) }]} />
      ) : (
        <>
          <p className="lf-p">Construis un contre-modèle : une structure où toutes les prémisses sont vraies et la conclusion fausse.</p>
          <Construire formules={[...e.premisses, e.conclusion]} l={l} M={M} setM={setM} verrouille={verrouille} />
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerValiditePO(e.premisses, e.conclusion, l, { valide: false, structure: M }))} />}
        </>
      )}
    </>
  );
}

export function ReponseEquivalencePO({ e, l, onVerdict, verrouille }: Props<"equivalence">) {
  const [non, setNon] = useState(false);
  const [M, setM] = useStructureDe([e.a, e.b], l);
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={e.a} l={l} />
        <span className="lf-f">
          <span className="lf-op" data-f="meta">
            {"  ?  "}
          </span>
        </span>
        <Formule f={e.b} l={l} />
      </p>
      {!non ? (
        <Boutons verrouille={verrouille} choix={[{ t: "Équivalentes", f: () => onVerdict(corrigerEquivalencePO(e.a, e.b, l, { equivalentes: true })) }, { t: "Pas équivalentes", f: () => setNon(true) }]} />
      ) : (
        <>
          <p className="lf-p">Construis une structure qui les sépare : l&apos;une vraie, l&apos;autre fausse.</p>
          <Construire formules={[e.a, e.b]} l={l} M={M} setM={setM} verrouille={verrouille} />
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerEquivalencePO(e.a, e.b, l, { equivalentes: false, structure: M }))} />}
        </>
      )}
    </>
  );
}

export function ReponseModele({ e, l, onVerdict, verrouille }: Props<"modele">) {
  const assignation = e.assignation ?? {};
  const libres = Object.entries(assignation);
  return (
    <>
      <StructureVue structure={e.structure} />
      <p className="lf-formule-bloc">
        <Formule f={e.formule} l={l} />
      </p>
      {libres.length > 0 && <p className="lf-legende">Avec {libres.map(([x, d]) => `${x} = ${d}`).join(", ")}.</p>}
      <Boutons
        verrouille={verrouille}
        choix={[
          { t: "Vraie", f: () => onVerdict(corrigerModele(e.formule, e.structure, l, true, assignation)) },
          { t: "Fausse", f: () => onVerdict(corrigerModele(e.formule, e.structure, l, false, assignation)) },
        ]}
      />
    </>
  );
}

export function ReponseContremodele({ e, l, onVerdict, verrouille }: Props<"contremodele">) {
  const [M, setM] = useStructureDe([...e.vraies, ...e.fausses], l);
  const verifier = () => {
    const r = jugerStructure(
      M,
      e.vraies.map((f) => lire(f, l)),
      e.fausses.map((f) => lire(f, l)),
    );
    onVerdict(r.ok ? { juste: true, message: "Juste : ta structure convient.", details: [] } : { juste: false, message: "Ta structure ne convient pas encore.", details: r.details });
  };
  return (
    <>
      <div className="lf-cibles">
        {e.vraies.length > 0 && (
          <p className="lf-p">
            À rendre <strong>vraie{e.vraies.length > 1 ? "s" : ""}</strong> :{" "}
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
      </div>
      <Construire formules={[...e.vraies, ...e.fausses]} l={l} M={M} setM={setM} verrouille={verrouille} tailleMax={e.tailleMax} />
      {!verrouille && <BoutonVerifier onClick={verifier} />}
    </>
  );
}

export function ReponseLibres({ e, l, onVerdict, verrouille }: Props<"libres">) {
  const phi = useMemo(() => lire(e.formule, l), [e.formule, l]);
  const occ = useMemo(() => occurrencesVariables(phi), [phi]);
  const [marques, setMarques] = useState<Set<number>>(new Set());
  const [erreurs, setErreurs] = useState<number[]>([]);
  return (
    <>
      <p className="lf-p">Touche chaque occurrence <strong>libre</strong> d&apos;une variable (il peut n&apos;y en avoir aucune).</p>
      <p className="lf-formule-bloc">
        <Formule
          f={phi}
          l={l}
          onVariable={
            verrouille
              ? undefined
              : (k) => {
                  const s = new Set(marques);
                  if (s.has(k)) s.delete(k);
                  else s.add(k);
                  setMarques(s);
                }
          }
          classeVariable={(k) => `${marques.has(k) ? "est-marquee" : ""} ${erreurs.includes(k) ? "est-fautive" : ""}`}
          nomVariable={(k) => `Occurrence ${k + 1}, ${occ[k].nom}${marques.has(k) ? ", marquée libre" : ""}`}
        />
      </p>
      <p className="lf-legende">
        {marques.size === 0 ? "Aucune occurrence marquée : si tu valides ainsi, tu dis que la formule est close." : `${marques.size} occurrence${marques.size > 1 ? "s" : ""} marquée${marques.size > 1 ? "s" : ""} comme libre${marques.size > 1 ? "s" : ""}.`}
      </p>
      {!verrouille && (
        <BoutonVerifier
          onClick={() => {
            const v = corrigerLibres(e.formule, l, marques);
            setErreurs(v.erreurs);
            onVerdict(v);
          }}
        />
      )}
    </>
  );
}

function ReponseTexte({ consigne, l, verrouille, onValider, lettres }: { consigne: React.ReactNode; l: LangageId; verrouille: boolean; onValider: (t: string) => void; lettres?: string[] }) {
  const [texte, setTexte] = useState("");
  const valider = () => texte.trim() && onValider(texte);
  return (
    <>
      {consigne}
      <ChampFormule valeur={texte} onChange={setTexte} l={l} lettres={lettres} etiquette="Ta formule" onValider={valider} desactive={verrouille} />
      {!verrouille && <BoutonVerifier onClick={valider} desactive={!texte.trim()} />}
    </>
  );
}

export function ReponseSubstitution({ e, l, onVerdict, verrouille }: Props<"substitution">) {
  return (
    <ReponseTexte
      l={l}
      verrouille={verrouille}
      onValider={(t) => onVerdict(corrigerSubstitution(e.formule, e.variable, e.terme, l, t))}
      consigne={
        <p className="lf-p">
          Écris le résultat de la substitution de <Formule f={e.terme} l={l} /> à <Formule f={e.variable} l={l} /> dans <Formule f={e.formule} l={l} />.
        </p>
      }
    />
  );
}

export function ReponseFormeNormalePO({ e, l, onVerdict, verrouille }: Props<"prenexe" | "skolem">) {
  const skolem = e.type === "skolem";
  return (
    <ReponseTexte
      l={l}
      verrouille={verrouille}
      onValider={(t) => onVerdict(skolem ? corrigerSkolem(e.formule, l, t) : corrigerPrenexe(e.formule, l, t))}
      consigne={
        <>
          <p className="lf-formule-bloc">
            <Formule f={e.formule} l={l} />
          </p>
          <p className="lf-legende">{skolem ? "Écris une forme de Skolem : universelle et prénexe, avec des constantes ou des fonctions neuves (c, d, f, g…) à la place des ∃." : "Écris une forme prénexe équivalente : tous les quantificateurs en tête."}</p>
        </>
      }
    />
  );
}

export function ReponseUnifier({ e, l, onVerdict, verrouille }: Props<"unifier">) {
  const [texte, setTexte] = useState("");
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={e.a} l={l} />
        <span className="lf-f">
          <span className="lf-op" data-f="meta">
            {"  et  "}
          </span>
        </span>
        <Formule f={e.b} l={l} />
      </p>
      <label className="lf-legende" htmlFor={`unif-${e.id}`}>
        Un unificateur le plus général, par exemple « x ↦ f(a), y ↦ b » (laisse vide si aucune substitution n&apos;est nécessaire) :
      </label>
      <input id={`unif-${e.id}`} className="lf-champ-texte" value={texte} onChange={(x) => setTexte(x.target.value.replace(/->/g, "↦"))} disabled={verrouille} spellCheck={false} autoComplete="off" />
      <Boutons
        verrouille={verrouille}
        choix={[
          { t: "Vérifier cet unificateur", f: () => onVerdict(corrigerUnifier(e.a, e.b, l, { unifiable: true, texte })) },
          { t: "Elles ne s'unifient pas", f: () => onVerdict(corrigerUnifier(e.a, e.b, l, { unifiable: false })) },
        ]}
      />
    </>
  );
}

/** En logique libre : le verdict et sa raison, tirés du correcteur (la réponse « non » sert de sonde). */
function SolutionLibre({ v }: { v: { juste: boolean; message: string; details: string[] } }) {
  // Le correcteur a jugé la réponse « non valide » (ou « pas équivalentes ») : on en tire le vrai verdict.
  const verdict = v.message.replace(/^(Juste|Non) : /, "");
  return (
    <>
      <p className="lf-p">{verdict.charAt(0).toUpperCase() + verdict.slice(1)}</p>
      {v.details.length > 0 && (
        <ul className="lf-pourquoi">
          {v.details.map((x, i) => (
            <li key={i}>
              <TexteSur t={x} l="libre" />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** La solution des exercices du premier ordre (null si l'exercice n'en est pas un). */
export function SolutionPO({ e, l }: { e: Exercice; l: LangageId }) {
  switch (e.type) {
    case "validite": {
      if (!estPremierOrdre(l)) return null;
      if (l === "libre") return <SolutionLibre v={corrigerValiditeLibre(e.premisses, e.conclusion, false, e.variante)} />;
      const j = consequencePO(
        e.premisses.map((p) => lire(p, l)),
        lire(e.conclusion, l),
      );
      return j.verdict === "oui" ? (
        <p className="lf-p">L&apos;argument est valide : aucune structure ne rend les prémisses vraies et la conclusion fausse.</p>
      ) : j.contreModele ? (
        <>
          <p className="lf-p">L&apos;argument n&apos;est pas valide. Un contre-modèle :</p>
          <StructureVue structure={versSaisie(j.contreModele)} />
        </>
      ) : null;
    }
    case "equivalence": {
      if (!estPremierOrdre(l)) return null;
      if (l === "libre") return <SolutionLibre v={corrigerEquivalenceLibre(e.a, e.b, false, e.variante)} />;
      const j = equivalentesPO(lire(e.a, l), lire(e.b, l));
      return j.verdict === "oui" ? (
        <p className="lf-p">Elles sont équivalentes : elles ont la même valeur dans toute structure.</p>
      ) : j.contreModele ? (
        <>
          <p className="lf-p">Elles ne sont pas équivalentes. Une structure qui les sépare :</p>
          <StructureVue structure={versSaisie(j.contreModele)} />
        </>
      ) : null;
    }
    case "modele": {
      const v = corrigerModele(e.formule, e.structure, l, true, e.assignation ?? {});
      return (
        <ul className="lf-pourquoi">
          {v.details.map((x, i) => (
            <li key={i}>
              <TexteSur t={x} l={l} />
            </li>
          ))}
        </ul>
      );
    }
    case "contremodele": {
      const M = chercherModele([...e.vraies.map((f) => lire(f, l)), ...e.fausses.map((f) => ({ t: "un", op: "non", f: lire(f, l) }) as const)], e.tailleMax ?? 4);
      return M ? (
        <>
          <p className="lf-p">Une structure qui convient :</p>
          <StructureVue structure={versSaisie(M)} />
        </>
      ) : null;
    }
    case "libres": {
      const occ = occurrencesVariables(lire(e.formule, l));
      return (
        <p className="lf-formule-bloc">
          <Formule f={e.formule} l={l} classeVariable={(k) => (occ[k].libre ? "est-marquee" : "")} />
          <span className="lf-legende" style={{ display: "block" }}>
            {occ.some((o) => o.libre) ? "Les occurrences libres sont marquées." : "Aucune occurrence n'est libre : la formule est close."}
          </span>
        </p>
      );
    }
    case "substitution": {
      const v = corrigerSubstitution(e.formule, e.variable, e.terme, l, e.formule);
      return v.attendu ? (
        <p className="lf-formule-bloc">
          <Formule f={v.attendu} l={l} />
        </p>
      ) : null;
    }
    case "unifier": {
      const m = mguTexte(e.a, e.b, l);
      return <p className="lf-p">{m.mgu ? `Un unificateur le plus général : ${m.mgu}.` : `Elles ne s'unifient pas. ${m.raison ?? ""}`}</p>;
    }
    case "prenexe":
      return (
        <p className="lf-formule-bloc">
          <Formule f={versPrenexe(lire(e.formule, l))} l={l} />
        </p>
      );
    case "skolem":
      return (
        <p className="lf-formule-bloc">
          <Formule f={skolemiser(lire(e.formule, l))} l={l} />
        </p>
      );
    default:
      return null;
  }
}

/** Pour les explications : une structure en une ligne. */
export const structureEnTexte = (M: Structure) => decrire(M);
export const ecrireFormule = ecrire;
