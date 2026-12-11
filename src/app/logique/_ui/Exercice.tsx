"use client";

import { Check, ChevronDown, Eye, RotateCcw, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Exercice } from "@/lib/logique-formelle/contenu/types";
import { f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import { ecrire, enPolonaise } from "@/lib/logique-formelle/syntaxe/ecrire";
import { atomes, signature } from "@/lib/logique-formelle/syntaxe/outils";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { consequence, dire, equivalentes, evaluer, type Valuation, variables } from "@/lib/logique-formelle/semantique/classique";
import { type LigneDN, REGLES } from "@/lib/logique-formelle/preuves/deduction-naturelle";
import { prouverSequent } from "@/lib/logique-formelle/preuves/sequents";
import { clausesDeFormules, refuter } from "@/lib/logique-formelle/preuves/resolution";
import { prouveur } from "@/lib/logique-formelle/preuves/prouveur";
import {
  corrigerComplet,
  corrigerDeduction,
  corrigerEquivalence,
  corrigerEvaluer,
  corrigerFormaliser,
  corrigerNombre,
  corrigerPolonaise,
  corrigerPrincipal,
  corrigerQcm,
  corrigerReecrire,
  corrigerStatut,
  corrigerTable,
  corrigerValidite,
  corrigerVraiFaux,
  tableAttendue,
  type Verdict,
} from "@/lib/logique-formelle/exercices/corriger";
import { enregistrerReponse, noterAide, reussi, useLogique } from "@/lib/logique-formelle/progression";
import { utiliser } from "@/lib/client/premium";
import { ChampFormule } from "./ChampFormule";
import { BoutonVerifier, Boutons } from "./Commandes";
import { corrigerEquivalenceLibre, corrigerValiditeLibre } from "@/lib/logique-formelle/exercices/libre";
import {
  estPremierOrdre,
  ReponseContremodele,
  ReponseEquivalencePO,
  ReponseFormeNormalePO,
  ReponseLibres,
  ReponseModele,
  ReponseSubstitution,
  ReponseUnifier,
  ReponseValiditePO,
  SolutionPO,
} from "./ExercicesPO";
import { ReponseCadre, ReponseConstruireKripke, ReponseMonde, ReponseMondes, ReponseValideModal, SolutionKripke } from "./ExercicesKripke";
import { ReponseConsequenceN, ReponseFloue, ReponseForce, ReponseProuvableInt, ReponseTableN, ReponseTautologieN, ReponseValeurN, SolutionValeurs } from "./ExercicesValeurs";
import { ReponseCtl, ReponseInstants, ReponseTrace, ReponseValideLtl, SolutionTemps } from "./ExercicesTemps";
import { ReponseAcceptation, ReponseAlcExtension, ReponseAlcSat, ReponseAlcSubsomption, ReponseDung, ReponseEnsemble, ReponseEtiquetage, SolutionArguments } from "./ExercicesArguments";
import { ReponseCarre, ReponseCategorique, ReponseInference, ReponseOpposition, ReponseSyllogisme, ReponseVenn, SolutionTermes } from "./ExercicesTermes";
import { ArbreRefutationInteractif, EditeurHilbert, ResolutionInteractive, SequentInteractif } from "./Constructions";
import { EditeurPreuve } from "./EditeurPreuve";
import { Formule } from "./Formule";
import { Texte, TexteSur } from "./Texte";
import { LignesFitch, PreuveVue, SequentVue, TableauVue, TableVue, Valeur } from "./Vues";

/* Un exercice : sa consigne, de quoi répondre, la correction expliquée, les points. */

const INTITULES: Record<Exercice["type"], string> = {
  table: "Compléter la table de vérité",
  evaluer: "Calculer la valeur",
  statut: "Tautologie, contradiction ou contingente ?",
  validite: "L'argument est-il valide ?",
  equivalence: "Sont-elles équivalentes ?",
  formaliser: "Traduire en formule",
  reecrire: "Réécrire la formule",
  principal: "Trouver le connecteur principal",
  deduction: "Démontrer (déduction naturelle)",
  refutation: "Arbre de réfutation",
  sequent: "Calcul des séquents",
  resolution: "Résolution",
  hilbert: "Preuve axiomatique",
  complet: "Système complet de connecteurs ?",
  polonaise: "Notation polonaise",
  qcm: "Question à choix",
  vraifaux: "Vrai ou faux ?",
  nombre: "Calculer",
  modele: "Vraie ou fausse dans cette structure ?",
  contremodele: "Construire une structure",
  libres: "Occurrences libres et liées",
  substitution: "Substituer un terme",
  unifier: "Unifier",
  prenexe: "Forme prénexe",
  skolem: "Forme de Skolem",
  monde: "Vraie ou fausse en ce monde ?",
  mondes: "En quels mondes est-elle vraie ?",
  "valide-modal": "Valide dans ce système ?",
  "construire-kripke": "Construire un modèle",
  cadre: "Les propriétés d'un cadre",
  "table-n": "Compléter la table à plusieurs valeurs",
  "valeur-n": "Quelle valeur prend la formule ?",
  "tautologie-n": "Tautologie de la matrice ?",
  "consequence-n": "La conséquence est-elle valide ?",
  floue: "Calculer un degré de vérité",
  force: "Forcée en ce monde ?",
  "prouvable-int": "Prouvable en logique intuitionniste ?",
  trace: "Vraie ou fausse à cet instant ?",
  instants: "À quels instants est-elle vraie ?",
  "valide-ltl": "Valide en LTL ?",
  ctl: "En quels états est-elle vraie ?",
  dung: "Trouver une extension",
  ensemble: "Les propriétés d'un ensemble d'arguments",
  etiquetage: "Étiqueter les arguments",
  acceptation: "Accepté ou non ?",
  "alc-sat": "Ce concept est-il satisfiable ?",
  "alc-subsomption": "Subsomption",
  "alc-extension": "L'extension d'un concept",
  categorique: "Reconnaître la forme d'une proposition",
  opposition: "La relation sur le carré",
  carre: "Vraie, fausse ou indéterminée ?",
  inference: "Une inférence immédiate",
  syllogisme: "Analyser un syllogisme",
  venn: "Dessiner un diagramme de Venn",
};

function Retour({ v, points, l }: { v: Verdict; points: number | null; l: LangageId }) {
  return (
    <div className={`lf-retour ${v.juste ? "est-juste" : "est-faux"}`} role="status" aria-live="polite">
      <div className="lf-retour-titre">
        {v.juste ? <Check size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}
        <span>
          <TexteSur t={v.message} l={l} />
        </span>
        {points !== null && points > 0 && <span className="lf-points">+{points} points</span>}
      </div>
      {v.details.length > 0 && (
        <ul>
          {v.details.map((d, i) => (
            <li key={i}>
              <TexteSur t={d} l={l} />
            </li>
          ))}
        </ul>
      )}
      {v.attendu && !v.juste && (
        <p className="lf-retour-attendu">
          Réponse attendue : <strong>{/\$/.test(v.attendu) ? <Texte t={v.attendu} l={l} /> : /[∧∨→↔¬∀∃□◇]/.test(v.attendu) ? <Formule f={v.attendu} l={l} /> : v.attendu}</strong>
        </p>
      )}
    </div>
  );
}

/** Choisir une valuation (pour un contre-exemple). */
function ChoixValuation({ vars, v, onChange, l }: { vars: string[]; v: Valuation; onChange: (v: Valuation) => void; l: LangageId }) {
  return (
    <div className="lf-valuation" role="group" aria-label="Les valeurs des variables">
      {vars.map((x) => (
        <button key={x} type="button" className="lf-interrupteur" aria-pressed={v[x]} onClick={() => onChange({ ...v, [x]: !v[x] })}>
          <Formule f={x} l={l} />
          <span className="lf-pastille" data-val={v[x] ? "V" : "F"}>
            {v[x] ? "V" : "F"}
          </span>
        </button>
      ))}
    </div>
  );
}

export function CarteExercice({ e, cle, numero, l: lChapitre, ouvertAuDepart, notions }: { e: Exercice; cle: string; numero: number; l: LangageId; ouvertAuDepart?: boolean; notions?: string }) {
  const etat = useLogique();
  const fait = reussi(etat, cle);
  const [ouvert, setOuvert] = useState(Boolean(ouvertAuDepart));
  const l = e.l ?? lChapitre;
  const ex = { ...e, l } as Exercice;
  return (
    <article className={`lf-exo ${fait ? "est-reussi" : ""}`} aria-labelledby={`exo-${e.id}`}>
      <button
        type="button"
        className="lf-exo-tete"
        aria-expanded={ouvert}
        onClick={() => {
          if (ouvert) {
            setOuvert(false);
            return;
          }
          // Ouvrir un exercice : une utilisation de « logique.exercices » (gratuite par défaut).
          void utiliser("logique.exercices", cle).then((ok) => ok && setOuvert(true));
        }}
      >
        <span className="lf-exo-num" aria-hidden="true">
          {fait ? <Check size={15} /> : numero}
        </span>
        <span className="lf-exo-intitule" id={`exo-${e.id}`}>
          <span className="lf-visuellement-cache">Exercice {numero}{fait ? ", réussi" : ""} : </span>
          {INTITULES[e.type]}
          {notions && (
            <span className="lf-exo-notions">
              <TexteSur t={notions} l={l} />
            </span>
          )}
        </span>
        <span className="lf-exo-niveau" aria-label={`Difficulté ${e.niveau} sur 5`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={n <= e.niveau ? "est-plein" : ""} />
          ))}
        </span>
        <ChevronDown size={18} aria-hidden="true" style={{ transform: ouvert ? "rotate(180deg)" : undefined }} />
      </button>
      {ouvert && (
        <div className="lf-exo-corps">
          <CorpsExercice e={ex} cle={cle} l={l} />
        </div>
      )}
    </article>
  );
}

function CorpsExercice({ e, cle, l }: { e: Exercice; cle: string; l: LangageId }) {
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [points, setPoints] = useState<number | null>(null);
  const [solution, setSolution] = useState(false);
  const [essai, setEssai] = useState(0);
  const repondre = (v: Verdict) => {
    setVerdict(v);
    setPoints(enregistrerReponse(cle, v.juste, e.niveau, solution));
  };
  const reessayer = () => {
    setVerdict(null);
    setPoints(null);
    setEssai((x) => x + 1);
  };
  const montrerSolution = () => {
    noterAide(cle);
    setSolution(true);
  };
  return (
    <>
      {e.consigne && (
        <p className="lf-exo-consigne">
          <Texte t={e.consigne} l={l} />
        </p>
      )}
      <Reponse key={essai} e={e} l={l} onVerdict={repondre} verrouille={Boolean(verdict)} />
      {verdict && <Retour v={verdict} points={points} l={l} />}
      {verdict && e.explication && (
        <p className="lf-rem" style={{ marginTop: "0.8rem" }}>
          <Texte t={e.explication} l={l} />
        </p>
      )}
      {solution && <Solution e={e} l={l} />}
      <div className="lf-actions">
        {verdict && !verdict.juste && (
          <button type="button" className="lf-bouton" onClick={reessayer}>
            <RotateCcw size={16} aria-hidden="true" />
            Réessayer
          </button>
        )}
        {verdict?.juste && (
          <button type="button" className="lf-bouton" onClick={reessayer}>
            <RotateCcw size={16} aria-hidden="true" />
            Refaire
          </button>
        )}
        {!solution && (
          <button type="button" className="lf-bouton" onClick={montrerSolution}>
            <Eye size={16} aria-hidden="true" />
            Voir la solution
          </button>
        )}
      </div>
      {e.indice && !verdict && (
        <details style={{ marginTop: "0.6rem" }}>
          <summary className="lf-legende" style={{ cursor: "pointer" }}>
            Un indice
          </summary>
          <p className="lf-rem">
            <Texte t={e.indice} l={l} />
          </p>
        </details>
      )}
    </>
  );
}

/* ---------- Les réponses, type par type ---------- */

function Reponse({ e, l, onVerdict, verrouille }: { e: Exercice; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  switch (e.type) {
    case "table":
      return <ReponseTable e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "evaluer": {
      const phi = lire(e.formule, l);
      return (
        <>
          <p className="lf-p">
            Avec {dire(e.valuation)}, que vaut <Formule f={phi} l={l} /> ?
          </p>
          <Boutons verrouille={verrouille} choix={[{ t: "Vraie (V)", f: () => onVerdict(corrigerEvaluer(e, true)) }, { t: "Fausse (F)", f: () => onVerdict(corrigerEvaluer(e, false)) }]} />
        </>
      );
    }
    case "statut":
      return (
        <>
          <p className="lf-formule-bloc">
            <Formule f={e.formule} l={l} />
          </p>
          <Boutons
            verrouille={verrouille}
            choix={[
              { t: "Une tautologie", f: () => onVerdict(corrigerStatut(e, "tautologie")) },
              { t: "Une contradiction", f: () => onVerdict(corrigerStatut(e, "contradiction")) },
              { t: "Contingente", f: () => onVerdict(corrigerStatut(e, "contingente")) },
            ]}
          />
        </>
      );
    case "validite":
      if (l === "libre")
        return (
          <>
            <Boutons
              verrouille={verrouille}
              choix={[
                { t: "Valide", f: () => onVerdict(corrigerValiditeLibre(e.premisses, e.conclusion, true, e.variante)) },
                { t: "Non valide", f: () => onVerdict(corrigerValiditeLibre(e.premisses, e.conclusion, false, e.variante)) },
              ]}
            />
          </>
        );
      return estPremierOrdre(l) ? <ReponseValiditePO e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} /> : <ReponseValidite e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "equivalence":
      if (l === "libre")
        return (
          <Boutons
            verrouille={verrouille}
            choix={[
              { t: "Équivalentes", f: () => onVerdict(corrigerEquivalenceLibre(e.a, e.b, true, e.variante)) },
              { t: "Pas équivalentes", f: () => onVerdict(corrigerEquivalenceLibre(e.a, e.b, false, e.variante)) },
            ]}
          />
        );
      return estPremierOrdre(l) ? <ReponseEquivalencePO e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} /> : <ReponseEquivalence e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "formaliser":
      return <ReponseFormaliser e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "reecrire":
      return <ReponseReecrire e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "principal":
      return <ReponsePrincipal e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "deduction":
      return <ReponseDeduction e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "refutation":
      return <ReponseRefutation e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "sequent":
      return <ReponseSequent e={e} onVerdict={onVerdict} verrouille={verrouille} />;
    case "resolution":
      return <ReponseResolution e={e} onVerdict={onVerdict} verrouille={verrouille} />;
    case "hilbert":
      return (
        <>
          <p className="lf-p">
            Démontre <Formule f={e.but} l={l} /> dans le système de {e.systeme === "lukasiewicz" ? "Łukasiewicz" : e.systeme}.
          </p>
          <EditeurHilbert
            systeme={e.systeme}
            but={e.but}
            desactive={verrouille}
            onVerdict={(complete, message) => onVerdict({ juste: complete, message: complete ? "Juste : la preuve est complète." : "La preuve n'est pas terminée.", details: message ? [message] : [] })}
          />
        </>
      );
    case "complet":
      return (
        <>
          <p className="lf-p">
            L&apos;ensemble de connecteurs <Formule f={e.connecteurs.length ? e.connecteurs.join(" , ") : "∅"} l={l} /> est-il fonctionnellement complet ?
          </p>
          <Boutons verrouille={verrouille} choix={[{ t: "Oui, complet", f: () => onVerdict(corrigerComplet(e, true)) }, { t: "Non", f: () => onVerdict(corrigerComplet(e, false)) }]} />
        </>
      );
    case "polonaise":
      return <ReponsePolonaise e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "qcm":
      return <ReponseQcm e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "vraifaux":
      return (
        <>
          <p className="lf-p">
            <Texte t={e.affirmation} l={l} />
          </p>
          <Boutons verrouille={verrouille} choix={[{ t: "Vrai", f: () => onVerdict(corrigerVraiFaux(e, true)) }, { t: "Faux", f: () => onVerdict(corrigerVraiFaux(e, false)) }]} />
        </>
      );
    case "nombre":
      return <ReponseNombre e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "modele":
      return <ReponseModele e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "contremodele":
      return <ReponseContremodele e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "libres":
      return <ReponseLibres e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "substitution":
      return <ReponseSubstitution e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "unifier":
      return <ReponseUnifier e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "prenexe":
    case "skolem":
      return <ReponseFormeNormalePO e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "monde":
      return <ReponseMonde e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "mondes":
      return <ReponseMondes e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "valide-modal":
      return <ReponseValideModal e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "construire-kripke":
      return <ReponseConstruireKripke e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "cadre":
      return <ReponseCadre e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "table-n":
      return <ReponseTableN e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "valeur-n":
      return <ReponseValeurN e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "tautologie-n":
      return <ReponseTautologieN e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "consequence-n":
      return <ReponseConsequenceN e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "floue":
      return <ReponseFloue e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "force":
      return <ReponseForce e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "prouvable-int":
      return <ReponseProuvableInt e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "trace":
      return <ReponseTrace e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "instants":
      return <ReponseInstants e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "valide-ltl":
      return <ReponseValideLtl e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "ctl":
      return <ReponseCtl e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "dung":
      return <ReponseDung e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "ensemble":
      return <ReponseEnsemble e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "etiquetage":
      return <ReponseEtiquetage e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "acceptation":
      return <ReponseAcceptation e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "alc-sat":
      return <ReponseAlcSat e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "alc-subsomption":
      return <ReponseAlcSubsomption e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "alc-extension":
      return <ReponseAlcExtension e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "categorique":
      return <ReponseCategorique e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "opposition":
      return <ReponseOpposition e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "carre":
      return <ReponseCarre e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "inference":
      return <ReponseInference e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "syllogisme":
      return <ReponseSyllogisme e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
    case "venn":
      return <ReponseVenn e={e} l={l} onVerdict={onVerdict} verrouille={verrouille} />;
  }
}

function ReponseTable({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "table" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const t = useMemo(() => tableAttendue(e), [e]);
  const nv = t.variables.length;
  const [cases, setCases] = useState<(boolean | null)[][]>(() => t.lignes.map(() => t.colonnes.slice(nv).map(() => null)));
  const [erreurs, setErreurs] = useState<boolean[][] | null>(null);
  const basculer = (i: number, j: number) => {
    if (verrouille) return;
    setErreurs(null);
    setCases(cases.map((ligne, a) => ligne.map((x, b) => (a === i && b === j ? (x === null ? true : !x) : x))));
  };
  const complete = cases.every((ligne) => ligne.every((x) => x !== null));
  return (
    <>
      <p className="lf-legende">Touche une case pour écrire V, touche encore pour F.</p>
      <div className="lf-table-cadre">
        <table className="lf-table">
          <thead>
            <tr>
              {t.colonnes.map((c, j) => (
                <th key={j} scope="col" className={j === nv ? "lf-sep" : ""}>
                  <Formule f={c} l={l} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.lignes.map((ligne, i) => (
              <tr key={i} style={{ cursor: "default" }}>
                {ligne.valeurs.slice(0, nv).map((v, j) => (
                  <td key={j}>
                    <Valeur v={v} />
                  </td>
                ))}
                {cases[i].map((x, j) => (
                  <td key={j} className={j === 0 ? "lf-sep" : ""}>
                    <button
                      type="button"
                      className={`lf-case ${erreurs?.[i]?.[j] ? "est-fausse" : ""}`}
                      data-val={x === null ? undefined : x ? "V" : "F"}
                      onClick={() => basculer(i, j)}
                      aria-label={`Ligne ${i + 1}, ${ecrire(t.colonnes[nv + j])} : ${x === null ? "vide" : x ? "V" : "F"}`}
                    >
                      {x === null ? "" : x ? "V" : "F"}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!verrouille && (
        <BoutonVerifier
          desactive={!complete}
          onClick={() => {
            const r = corrigerTable(e, cases);
            setErreurs(r.erreurs);
            onVerdict(r.verdict);
          }}
        />
      )}
    </>
  );
}

function ReponseValidite({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "validite" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const premisses = e.premisses.map((p) => lire(p, l));
  const conclusion = lire(e.conclusion, l);
  const vars = variables(...premisses, conclusion);
  const [invalide, setInvalide] = useState(false);
  const [v, setV] = useState<Valuation>(() => Object.fromEntries(vars.map((x) => [x, true])));
  return (
    <>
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
      {!invalide ? (
        <Boutons verrouille={verrouille} choix={[{ t: "Valide", f: () => onVerdict(corrigerValidite(e, { valide: true })) }, { t: "Non valide", f: () => setInvalide(true) }]} />
      ) : (
        <>
          <p className="lf-p">Donne un contre-exemple : des valeurs qui rendent toutes les prémisses vraies et la conclusion fausse.</p>
          <ChoixValuation vars={vars} v={v} onChange={setV} l={l} />
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerValidite(e, { valide: false, contreExemple: v }))} />}
        </>
      )}
    </>
  );
}

function ReponseEquivalence({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "equivalence" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const a = lire(e.a, l);
  const b = lire(e.b, l);
  const vars = variables(a, b);
  const [non, setNon] = useState(false);
  const [v, setV] = useState<Valuation>(() => Object.fromEntries(vars.map((x) => [x, true])));
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={a} l={l} />
        <span className="lf-f">
          <span className="lf-op" data-f="meta">
            {"  ?  "}
          </span>
        </span>
        <Formule f={b} l={l} />
      </p>
      {!non ? (
        <Boutons verrouille={verrouille} choix={[{ t: "Équivalentes", f: () => onVerdict(corrigerEquivalence(e, { equivalentes: true })) }, { t: "Pas équivalentes", f: () => setNon(true) }]} />
      ) : (
        <>
          <p className="lf-p">Donne des valeurs qui les séparent (l&apos;une vraie, l&apos;autre fausse).</p>
          <ChoixValuation vars={vars} v={v} onChange={setV} l={l} />
          <p className="lf-legende">
            Avec ces valeurs : <Formule f={a} l={l} /> est <Valeur v={evaluer(a, v)} />, <Formule f={b} l={l} /> est <Valeur v={evaluer(b, v)} />.
          </p>
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerEquivalence(e, { equivalentes: false, separation: v }))} />}
        </>
      )}
    </>
  );
}

function Dictionnaire({ d }: { d: Record<string, string> }) {
  return (
    <div className="lf-dictionnaire">
      {Object.entries(d).map(([k, v]) => (
        <div key={k}>
          <Formule f={k} l="prop" /> : {v}
        </div>
      ))}
    </div>
  );
}

function ReponseFormaliser({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "formaliser" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const [texte, setTexte] = useState("");
  const lettres = Object.keys(e.dictionnaire);
  const verifier = () => texte.trim() && onVerdict(corrigerFormaliser(e, texte));
  return (
    <>
      <p className="lf-phrase">« <TexteSur t={e.phrase} l={l} /> »</p>
      <Dictionnaire d={e.dictionnaire} />
      <ChampFormule valeur={texte} onChange={setTexte} l={l} lettres={lettres} etiquette="Ta formule" onValider={verifier} desactive={verrouille} />
      {!verrouille && <BoutonVerifier onClick={verifier} desactive={!texte.trim()} />}
    </>
  );
}

function ReponseReecrire({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "reecrire" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const [texte, setTexte] = useState("");
  const phi = lire(e.formule, l);
  const verifier = () => texte.trim() && onVerdict(corrigerReecrire(e, texte));
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={phi} l={l} />
      </p>
      <p className="lf-p">
        {e.forme === "fnc" ? "Donne une forme normale conjonctive équivalente" : e.forme === "fnd" ? "Donne une forme normale disjonctive équivalente" : e.forme === "fnn" ? "Donne une forme normale négative équivalente" : "Écris une formule équivalente"}
        {e.connecteurs.length ? <> avec seulement {e.connecteurs.join(" ")}</> : null}.
      </p>
      <ChampFormule valeur={texte} onChange={setTexte} l={l} lettres={atomes(phi)} etiquette="Ta formule" onValider={verifier} desactive={verrouille} />
      {!verrouille && <BoutonVerifier onClick={verifier} desactive={!texte.trim()} />}
    </>
  );
}

function ReponsePrincipal({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "principal" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const [choisi, setChoisi] = useState<number[] | null>(null);
  return (
    <>
      <p className="lf-legende">Touche le connecteur principal : sa portée s&apos;éclaire.</p>
      <p className="lf-formule-bloc" style={{ fontSize: "1.45rem" }}>
        <Formule f={e.formule} l={l} choisi={choisi} onChoisir={verrouille ? undefined : (c) => setChoisi(c)} />
      </p>
      {!verrouille && <BoutonVerifier desactive={!choisi} onClick={() => choisi && onVerdict(corrigerPrincipal(e, choisi))} />}
    </>
  );
}

function ReponseDeduction({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "deduction" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const [lignes, setLignes] = useState<LigneDN[] | null>(null);
  return (
    <>
      <p className="lf-p">
        Démontre :{" "}
        {e.premisses.map((p, i) => (
          <span key={i}>
            {i > 0 && ", "}
            <Formule f={p} l={l} />
          </span>
        ))}{" "}
        <span className="lf-f">
          <span className="lf-op" data-f="meta">
            ⊢
          </span>
        </span>{" "}
        <Formule f={e.conclusion} l={l} />
        {e.intuitionniste ? " (sans règle classique)" : e.derivees ? " (règles dérivées permises)" : " (règles de base)"}
        {e.interdites?.length ? `, sans ${e.interdites.map((r) => REGLES[r].nom).join(" ni ")}` : ""}
      </p>
      <EditeurPreuve
        premisses={e.premisses}
        conclusion={e.conclusion}
        reglages={{ l, derivees: Boolean(e.derivees), intuitionniste: Boolean(e.intuitionniste), interdites: e.interdites, modal: e.modal }}
        desactive={verrouille}
        onVerdict={(_v, ls) => setLignes(ls)}
      />
      {!verrouille && (
        <BoutonVerifier
          desactive={!lignes}
          onClick={() => {
            if (!lignes) return;
            const v = corrigerDeduction(e, lignes);
            const fausses = v.lignes.map((x, i) => (!x.ok ? `Ligne ${i + 1} : ${x.message}` : null)).filter(Boolean) as string[];
            onVerdict({ juste: v.complete, message: v.complete ? "Juste : la preuve est complète et chaque ligne est justifiée." : (v.message ?? "La preuve n'est pas terminée."), details: fausses });
          }}
        />
      )}
    </>
  );
}

function ReponseRefutation({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "refutation" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const insatisfiable = useMemo(() => {
    const fs = e.formules.map((x) => lire(x, l));
    return l === "prop" ? consequence(fs, { t: "faux" }).valide : prouveur(fs) === "insatisfiable";
  }, [e.formules, l]);
  return (
    <ArbreRefutationInteractif
      formules={e.formules}
      l={l}
      desactive={verrouille}
      onFin={(r, message) => {
        if (message) {
          onVerdict({ juste: false, message: "Pas encore.", details: [message] });
          return;
        }
        if (r.fermes === insatisfiable) {
          onVerdict({
            juste: true,
            message: insatisfiable ? "Juste : toutes les branches se ferment, ces formules ne peuvent pas être vraies ensemble." : "Juste : une branche reste ouverte, ces formules peuvent être vraies ensemble.",
            details: r.valuation ? [`La branche ouverte donne un modèle : ${dire(r.valuation)}.`] : [],
          });
        } else
          onVerdict({
            juste: false,
            message: insatisfiable ? "Non : en développant tout, chaque branche finit par se fermer." : "Non : ces formules peuvent être vraies ensemble, une branche reste ouverte.",
            details: [],
          });
      }}
    />
  );
}

function ReponseSequent({ e, onVerdict, verrouille }: { e: Extract<Exercice, { type: "sequent" }>; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  return (
    <SequentInteractif
      s={e.s}
      desactive={verrouille}
      onFin={(r, message) => {
        if (message) {
          onVerdict({ juste: false, message: "Pas encore.", details: [message] });
          return;
        }
        const vrai = prouverSequentTexte(e.s);
        if (r.valide === vrai.valide)
          onVerdict({ juste: true, message: vrai.valide ? "Juste : le séquent est valide." : "Juste : le séquent n'est pas valide.", details: r.contreExemple ? [`Contre-exemple : ${dire(r.contreExemple)}.`] : [] });
        else onVerdict({ juste: false, message: vrai.valide ? "Non : le séquent est valide." : "Non : le séquent n'est pas valide.", details: [] });
      }}
    />
  );
}

function prouverSequentTexte(s: string) {
  const [g, d] = s.split("⊢");
  const gauche = g.trim() ? g.split(",").map((x) => lire(x.trim())) : [];
  const droite = d.trim() ? d.split(",").map((x) => lire(x.trim())) : [];
  return prouverSequent({ g: gauche, d: droite });
}

function ReponseResolution({ e, onVerdict, verrouille }: { e: Extract<Exercice, { type: "resolution" }>; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const vrai = useMemo(() => refuter(clausesDeFormules(e.formules.map((x) => lire(x)))).insatisfiable, [e.formules]);
  return (
    <ResolutionInteractive
      formules={e.formules}
      desactive={verrouille}
      onFin={(r) => {
        if (r.vide) onVerdict({ juste: true, message: "Juste : tu as obtenu la clause vide, l'ensemble est insatisfiable.", details: [] });
        else if (!vrai) onVerdict({ juste: true, message: "Juste : on ne peut pas obtenir □, l'ensemble est satisfiable.", details: [] });
        else onVerdict({ juste: false, message: "Non : on peut obtenir la clause vide. Cherche encore.", details: [] });
      }}
    />
  );
}

function ReponsePolonaise({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "polonaise" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const [texte, setTexte] = useState("");
  const phi = lire(e.formule, l);
  const verifier = () => texte.trim() && onVerdict(corrigerPolonaise(e, texte));
  return e.sens === "vers" ? (
    <>
      <p className="lf-formule-bloc">
        <Formule f={phi} l={l} />
      </p>
      <label className="lf-legende" htmlFor={`pol-${e.id}`}>
        Écris-la en notation polonaise (N, K, A, C, E et les variables).
      </label>
      <input id={`pol-${e.id}`} className="lf-champ-saisie" value={texte} onChange={(x) => setTexte(x.target.value.toUpperCase().replace(/[PQRST]/g, (c) => c.toLowerCase()))} disabled={verrouille} autoCapitalize="characters" autoComplete="off" spellCheck={false} />
      {!verrouille && <BoutonVerifier onClick={verifier} desactive={!texte.trim()} />}
    </>
  ) : (
    <>
      <p className="lf-formule-bloc">{enPolonaise(phi)}</p>
      <ChampFormule valeur={texte} onChange={setTexte} l={l} etiquette="La formule en notation usuelle" onValider={verifier} desactive={verrouille} />
      {!verrouille && <BoutonVerifier onClick={verifier} desactive={!texte.trim()} />}
    </>
  );
}

/**
 * Ordre d'affichage des options d'une question à choix. Les options sont écrites avec la bonne réponse le plus souvent
 * en premier ; on les mélange donc, mais toujours de la même façon pour une même question (même ordre au serveur et
 * dans le navigateur, et d'une visite à l'autre). Les indices restent ceux de l'exercice : la correction ne change pas.
 */
function ordreDesOptions(n: number, graine: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < graine.length; i++) h = Math.imul(h ^ graine.charCodeAt(i), 16777619);
  let s = h >>> 0;
  const alea = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ordre = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    [ordre[i], ordre[j]] = [ordre[j], ordre[i]];
  }
  return ordre;
}

function ReponseQcm({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "qcm" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const [choix, setChoix] = useState<number[]>([]);
  const plusieurs = Boolean(e.plusieurs);
  const ordre = useMemo(() => ordreDesOptions(e.options.length, `${e.id}|${e.question}`), [e.id, e.question, e.options.length]);
  return (
    <>
      <p className="lf-p">
        <Texte t={e.question} l={l} />
        {plusieurs && <span className="lf-legende"> (plusieurs réponses possibles)</span>}
      </p>
      <div className="lf-choix" role={plusieurs ? "group" : "radiogroup"}>
        {ordre.map((i) => {
          const o = e.options[i];
          return (
            <button
              key={i}
              type="button"
              className={`lf-option ${verrouille && o.juste ? "est-juste" : ""} ${verrouille && choix.includes(i) && !o.juste ? "est-faux" : ""}`}
              role={plusieurs ? "checkbox" : "radio"}
              aria-checked={choix.includes(i)}
              disabled={verrouille}
              onClick={() => setChoix(plusieurs ? (choix.includes(i) ? choix.filter((x) => x !== i) : [...choix, i]) : [i])}
            >
              <Texte t={o.t} l={l} />
            </button>
          );
        })}
      </div>
      {!verrouille && <BoutonVerifier desactive={choix.length === 0} onClick={() => onVerdict(corrigerQcm(e, choix))} />}
    </>
  );
}

function ReponseNombre({ e, l, onVerdict, verrouille }: { e: Extract<Exercice, { type: "nombre" }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean }) {
  const [texte, setTexte] = useState("");
  return (
    <>
      <p className="lf-p">
        <Texte t={e.question} l={l} />
      </p>
      <input className="lf-champ-saisie" style={{ maxWidth: "10rem" }} inputMode="numeric" value={texte} onChange={(x) => setTexte(x.target.value.replace(/[^0-9-]/g, ""))} disabled={verrouille} aria-label="Ta réponse" />
      {!verrouille && <BoutonVerifier desactive={!texte} onClick={() => onVerdict(corrigerNombre(e, Number(texte)))} />}
    </>
  );
}

/* ---------- La solution ---------- */

function Solution({ e, l }: { e: Exercice; l: LangageId }) {
  const titre = <p className="lf-h3" style={{ marginTop: "1rem" }}>La solution</p>;
  const po = SolutionPO({ e, l }) ?? SolutionKripke({ e, l }) ?? SolutionValeurs({ e, l }) ?? SolutionTemps({ e, l }) ?? SolutionArguments({ e, l }) ?? SolutionTermes({ e, l });
  if (po)
    return (
      <>
        {titre}
        {po}
      </>
    );
  switch (e.type) {
    case "table":
      return (
        <>
          {titre}
          <TableVue f={e.formules} l={l} colonnes={e.colonnes ?? "finales"} />
        </>
      );
    case "deduction":
      return (
        <>
          {titre}
          <PreuveVue lignes={e.solution} premisses={e.premisses} conclusion={e.conclusion} l={l} derivees={e.derivees} />
        </>
      );
    case "refutation":
      return (
        <>
          {titre}
          <TableauVue formules={e.formules} l={l} />
        </>
      );
    case "sequent":
      return (
        <>
          {titre}
          <SequentVue s={e.s} />
        </>
      );
    case "formaliser":
      return (
        <>
          {titre}
          <p className="lf-formule-bloc">
            <Formule f={e.attendue} l={l} />
          </p>
        </>
      );
    case "statut":
    case "evaluer":
      return (
        <>
          {titre}
          <TableVue f={[e.formule]} l={l} colonnes="toutes" />
        </>
      );
    case "validite": {
      const r = consequence(
        e.premisses.map((p) => lire(p, l)),
        lire(e.conclusion, l),
      );
      return (
        <>
          {titre}
          <p className="lf-p">{r.valide ? "L'argument est valide : aucune ligne ne rend les prémisses vraies et la conclusion fausse." : `L'argument n'est pas valide. Contre-exemple : ${dire(r.contreExemple!)}.`}</p>
          <TableVue f={[...e.premisses, e.conclusion]} l={l} colonnes="finales" />
        </>
      );
    }
    case "equivalence": {
      const r = equivalentes(lire(e.a, l), lire(e.b, l));
      return (
        <>
          {titre}
          <p className="lf-p">{r.ok ? "Elles sont équivalentes : même colonne finale." : `Elles ne sont pas équivalentes : ${dire(r.contreExemple!)} les sépare.`}</p>
          <TableVue f={[e.a, e.b]} l={l} colonnes="finales" />
        </>
      );
    }
    case "hilbert":
      return (
        <>
          {titre}
          <div className="lf-preuve-fitch">
            {e.solution.map((x, i) => (
              <div key={i} className="lf-ligne">
                <span className="lf-ligne-num">{i + 1}</span>
                <span className="lf-ligne-formule">
                  <Formule f={x.formule} l={l} />
                </span>
                <span className="lf-ligne-justif">{x.justif}</span>
              </div>
            ))}
          </div>
        </>
      );
    case "resolution":
      return (
        <>
          {titre}
          <SolutionResolution formules={e.formules} />
        </>
      );
    default:
      return null;
  }
}

function SolutionResolution({ formules }: { formules: string[] }) {
  const r = useMemo(() => refuter(clausesDeFormules(formules.map((x) => lire(x)))), [formules]);
  if (!r.insatisfiable) return <p className="lf-p">Aucune suite de résolutions ne donne □ : l&apos;ensemble est satisfiable.</p>;
  return (
    <ol className="lf-liste">
      {r.etapes.map((s, i) => (
        <li key={i}>
          De {`{${s.a.join(", ")}}`} et {`{${s.b.join(", ")}}`}, en résolvant sur {s.l.replace("¬", "")} : {s.r.length ? `{${s.r.join(", ")}}` : "□"}
        </li>
      ))}
    </ol>
  );
}

export const _pourLesTests = { signature, LignesFitch };
