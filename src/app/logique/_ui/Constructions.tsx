"use client";

import { Plus, RotateCcw, Undo2 } from "lucide-react";
import { useMemo, useReducer, useState } from "react";
import { analyser, f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { Formule as FormuleAST } from "@/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { analyserSequent } from "@/lib/logique-formelle/syntaxe/analyseur";
import { decomposition, type NoeudTableau, Tableau, valuationDeBranche } from "@/lib/logique-formelle/preuves/tableaux";
import { estAxiome, type NoeudSequent, premisses as premissesSequent, type Seq } from "@/lib/logique-formelle/preuves/sequents";
import { type Clause, clausesDeFormules, ecrireClause, memeClause, oppose, resolvante } from "@/lib/logique-formelle/preuves/resolution";
import { jugerHilbert, type JustifHilbert, type LigneHilbert, SYSTEMES_HILBERT } from "@/lib/logique-formelle/preuves/hilbert";
import { dire } from "@/lib/logique-formelle/semantique/classique";
import { ChampFormule } from "./ChampFormule";
import { Formule } from "./Formule";

/* ---------- L'arbre de réfutation, construit à la main ---------- */

export type FinRefutation = { fermes: boolean; valuation?: Record<string, boolean> };

export function ArbreRefutationInteractif({ formules, l = "prop", onFin, desactive }: { formules: string[]; l?: LangageId; onFin: (r: FinRefutation, message: string | null) => void; desactive?: boolean }) {
  const depart = useMemo(() => formules.map((x) => lire(x, l)), [formules, l]);
  const [tableau, setTableau] = useState(() => new Tableau(depart));
  const [, rafraichir] = useReducer((x: number) => x + 1, 0);
  const [message, setMessage] = useState<string | null>(null);
  const [terme, setTerme] = useState<{ id: number; nom: string } | null>(null);

  const developper = (n: NoeudTableau) => {
    if (desactive) return;
    const d = decomposition(n.f);
    if (d.type === "gamma" || d.type === "delta") {
      setTerme({ id: n.id, nom: "" });
      return;
    }
    const m = tableau.developper(n.id);
    setMessage(m);
    rafraichir();
  };
  const instancier = () => {
    if (!terme) return;
    const nom = terme.nom.trim();
    if (!/^[a-z][0-9₀-₉']*$/.test(nom)) {
      setMessage("Écris un nom : une lettre minuscule (a, b, c…).");
      return;
    }
    const m = tableau.instancier(terme.id, { t: /^[u-z]/.test(nom) ? "var" : "cst", nom });
    setMessage(m);
    if (!m) setTerme(null);
    rafraichir();
  };
  const fermer = (feuille: NoeudTableau) => {
    if (desactive) return;
    const c = tableau.brancheContradictoire(feuille.id);
    if (!c) {
      setMessage("Cette branche ne contient pas (encore) de contradiction : il faut une formule et sa négation, ou ⊥.");
      return;
    }
    feuille.fermeture = c;
    setMessage(null);
    rafraichir();
  };
  const conclure = (fermes: boolean) => {
    if (fermes) {
      const ouvertes = tableau.feuilles().filter((f) => !f.fermeture);
      if (ouvertes.length) {
        onFin({ fermes: true }, `Il reste ${ouvertes.length} branche${ouvertes.length > 1 ? "s" : ""} ouverte${ouvertes.length > 1 ? "s" : ""} : ferme-les (ou développe encore) avant de conclure.`);
        return;
      }
      onFin({ fermes: true }, null);
      return;
    }
    // Une branche ouverte et achevée : toutes ses formules développées.
    const achevee = tableau.feuilles().find((f) => !f.fermeture && tableau.chemin(f.id).every((n) => decomposition(n.f).type === "litteral" || tableau.developpes.has(n.id) || (decomposition(n.f).type === "gamma" && (tableau.instances.get(n.id)?.size ?? 0) > 0)));
    if (!achevee) {
      onFin({ fermes: false }, "Aucune branche n'est achevée : sur chaque branche ouverte, une formule reste à développer.");
      return;
    }
    const branche = tableau.chemin(achevee.id).map((n) => n.f);
    onFin({ fermes: false, valuation: valuationDeBranche(branche) }, null);
  };

  const Noeud = ({ n }: { n: NoeudTableau }) => {
    const d = decomposition(n.f);
    const fait = tableau.developpes.has(n.id) || (d.type === "gamma" && (tableau.instances.get(n.id)?.size ?? 0) > 0);
    return (
      <div className="lf-tableau-noeud">
        {d.type === "litteral" ? (
          <span className="lf-tableau-formule">
            <Formule f={n.f} l={l} />
          </span>
        ) : (
          <button type="button" className={`lf-tableau-formule ${fait ? "est-developpee" : ""}`} onClick={() => developper(n)} disabled={desactive} aria-label={`Développer ${n.f.t}`}>
            <Formule f={n.f} l={l} />
          </button>
        )}
        {n.enfants.length === 1 && (
          <>
            <span className="lf-tableau-lien" aria-hidden="true" />
            <Noeud n={n.enfants[0]} />
          </>
        )}
        {n.enfants.length > 1 && (
          <div className="lf-tableau-branches">
            {n.enfants.map((e) => (
              <Noeud key={e.id} n={e} />
            ))}
          </div>
        )}
        {n.enfants.length === 0 &&
          (n.fermeture ? (
            <span className="lf-tableau-fin est-fermee" aria-label="branche fermée">
              ×
            </span>
          ) : (
            <button type="button" className="lf-bouton" style={{ minHeight: "2rem", padding: "0.1rem 0.6rem", marginTop: "0.3rem", fontSize: "0.85rem" }} onClick={() => fermer(n)} disabled={desactive}>
              Fermer
            </button>
          ))}
      </div>
    );
  };

  return (
    <div>
      <p className="lf-legende">Touche une formule pour la développer sur toutes les branches qui passent par elle. Ferme une branche quand elle contient une formule et sa négation.</p>
      <div className="lf-tableau">{tableau.racine && <Noeud n={tableau.racine} />}</div>
      {terme && (
        <div className="lf-nouvelle-ligne">
          <label className="lf-legende" htmlFor={`terme-${terme.id}`}>
            Avec quel nom instancier ? (pour ∃ ou ¬∀ : un nom nouveau ; pour ∀ ou ¬∃ : n&apos;importe quel nom déjà présent, ou un nouveau)
          </label>
          <div className="lf-actions">
            <input id={`terme-${terme.id}`} className="lf-champ-saisie" style={{ maxWidth: "8rem" }} value={terme.nom} onChange={(e) => setTerme({ ...terme, nom: e.target.value })} />
            <button type="button" className="lf-bouton est-principal" onClick={instancier}>
              Instancier
            </button>
            <button type="button" className="lf-bouton" onClick={() => setTerme(null)}>
              Annuler
            </button>
          </div>
        </div>
      )}
      {message && (
        <p className="lf-ligne-message" role="status" style={{ marginLeft: 0 }}>
          {message}
        </p>
      )}
      {!desactive && (
        <div className="lf-actions">
          <button type="button" className="lf-bouton" onClick={() => conclure(true)}>
            Toutes les branches sont fermées
          </button>
          <button type="button" className="lf-bouton" onClick={() => conclure(false)}>
            Une branche reste ouverte
          </button>
          <button
            type="button"
            className="lf-bouton"
            onClick={() => {
              setTableau(new Tableau(depart));
              setMessage(null);
              setTerme(null);
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- La preuve en calcul des séquents, construite à la main ---------- */

type NoeudInteractif = { seq: Seq; regle?: string; enfants: NoeudInteractif[] };

export function SequentInteractif({ s, onFin, desactive }: { s: string; onFin: (r: { valide: boolean; contreExemple?: Record<string, boolean> }, message: string | null) => void; desactive?: boolean }) {
  const depart = useMemo((): NoeudInteractif => {
    const a = analyserSequent(s);
    if (!a.ok) throw new Error(a.erreur.message);
    return { seq: { g: a.valeur.hypotheses, d: a.valeur.conclusions }, enfants: [] };
  }, [s]);
  const [racine, setRacine] = useState<NoeudInteractif>(depart);
  const [, rafraichir] = useReducer((x: number) => x + 1, 0);

  const decomposer = (n: NoeudInteractif, cote: "g" | "d", i: number) => {
    if (desactive || n.regle) return;
    const r = premissesSequent(n.seq, cote, i);
    if (!r) return;
    n.regle = r.regle;
    n.enfants = r.premisses.map((p) => ({ seq: p, enfants: [] }));
    rafraichir();
  };
  const feuilles = (n: NoeudInteractif): NoeudInteractif[] => (n.enfants.length ? n.enfants.flatMap(feuilles) : [n]);
  const conclure = (valide: boolean) => {
    const fs = feuilles(racine);
    if (valide) {
      const pasAxiome = fs.find((f) => !estAxiome(f.seq));
      onFin({ valide: true }, pasAxiome ? "Toutes les feuilles doivent être des axiomes (une même formule des deux côtés)." : null);
      return;
    }
    const morte = fs.find((f) => !estAxiome(f.seq) && [...f.seq.g, ...f.seq.d].every((x) => x.t === "atome" || x.t === "meta"));
    if (!morte) {
      onFin({ valide: false }, "Pour conclure qu'il n'est pas valide, il faut une feuille où il ne reste que des variables, et aucune des deux côtés.");
      return;
    }
    const v: Record<string, boolean> = {};
    for (const x of [...morte.seq.g, ...morte.seq.d]) if (x.t === "atome") v[x.nom] = morte.seq.g.some((y) => y.t === "atome" && y.nom === x.nom);
    onFin({ valide: false, contreExemple: v }, null);
  };
  const Noeud = ({ n }: { n: NoeudInteractif }) => {
    const axiome = estAxiome(n.seq);
    const touchable = (x: FormuleAST) => !n.regle && !axiome && x.t !== "atome" && x.t !== "meta" && x.t !== "vrai" && x.t !== "faux";
    return (
      <div style={{ display: "grid", gap: "0.35rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.35rem" }}>
          {n.seq.g.map((x, i) =>
            touchable(x) ? (
              <button key={`g${i}`} type="button" className="lf-tableau-formule" onClick={() => decomposer(n, "g", i)} disabled={desactive}>
                <Formule f={x} />
              </button>
            ) : (
              <span key={`g${i}`} className="lf-tableau-formule">
                <Formule f={x} />
              </span>
            ),
          )}
          <span className="lf-f">
            <span className="lf-op" data-f="meta">
              ⊢
            </span>
          </span>
          {n.seq.d.map((x, i) =>
            touchable(x) ? (
              <button key={`d${i}`} type="button" className="lf-tableau-formule" onClick={() => decomposer(n, "d", i)} disabled={desactive}>
                <Formule f={x} />
              </button>
            ) : (
              <span key={`d${i}`} className="lf-tableau-formule">
                <Formule f={x} />
              </span>
            ),
          )}
          <span className="lf-signe">{axiome ? "axiome ✓" : n.regle ?? "à décomposer"}</span>
        </div>
        {n.enfants.length > 0 && (
          <div style={{ paddingLeft: "1rem", borderLeft: "1.5px solid var(--trait)", display: "grid", gap: "0.5rem" }}>
            {n.enfants.map((e, i) => (
              <Noeud key={i} n={e} />
            ))}
          </div>
        )}
      </div>
    );
  };
  return (
    <div>
      <p className="lf-legende">On remonte la preuve : touche une formule (à gauche ou à droite de ⊢) pour appliquer sa règle. Une feuille est un axiome quand une même formule est des deux côtés.</p>
      <div className="lf-tableau" style={{ textAlign: "left" }}>
        <Noeud n={racine} />
      </div>
      {!desactive && (
        <div className="lf-actions">
          <button type="button" className="lf-bouton" onClick={() => conclure(true)}>
            Toutes les feuilles sont des axiomes
          </button>
          <button type="button" className="lf-bouton" onClick={() => conclure(false)}>
            Une feuille ne se ferme pas
          </button>
          <button type="button" className="lf-bouton" onClick={() => setRacine({ seq: depart.seq, enfants: [] })}>
            <RotateCcw size={16} aria-hidden="true" />
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}

export type NoeudSequentExport = NoeudSequent;

/* ---------- La résolution ---------- */

export function ResolutionInteractive({ formules, onFin, desactive }: { formules: string[]; onFin: (r: { vide: boolean }, message: string | null) => void; desactive?: boolean }) {
  const depart = useMemo(() => clausesDeFormules(formules.map((x) => lire(x))), [formules]);
  const [clauses, setClauses] = useState<{ c: Clause; origine?: string }[]>(() => depart.map((c) => ({ c })));
  const [choix, setChoix] = useState<number[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const toucher = (i: number) => {
    if (desactive) return;
    setMessage(null);
    setChoix((c) => (c.includes(i) ? c.filter((x) => x !== i) : c.length >= 2 ? [c[1], i] : [...c, i]));
  };
  const possibles = useMemo(() => {
    if (choix.length !== 2) return [];
    const [a, b] = choix.map((i) => clauses[i].c);
    return a.filter((x) => b.includes(oppose(x)));
  }, [choix, clauses]);
  const resoudre = (lit: string) => {
    const [i, j] = choix;
    const a = clauses[i].c;
    const b = clauses[j].c;
    const r = resolvante(a, b, lit) ?? resolvante(b, a, lit);
    if (!r) return;
    if (clauses.some((x) => memeClause(x.c, r))) {
      setMessage(`La résolvante ${ecrireClause(r)} est déjà dans la liste.`);
      return;
    }
    const suivantes = [...clauses, { c: r, origine: `${i + 1}, ${j + 1}` }];
    setClauses(suivantes);
    setChoix([]);
    if (r.length === 0) onFin({ vide: true }, null);
  };
  return (
    <div>
      <p className="lf-legende">Touche deux clauses qui contiennent un littéral et son opposé, puis choisis le littéral sur lequel résoudre. Le but : la clause vide □.</p>
      <div className="lf-clauses" role="group" aria-label="Les clauses">
        {clauses.map((x, i) => (
          <button key={i} type="button" className={`lf-clause ${x.c.length === 0 ? "est-vide" : ""}`} aria-pressed={choix.includes(i)} onClick={() => toucher(i)} disabled={desactive}>
            <span className="lf-legende" style={{ display: "inline", marginRight: 6 }}>
              {i + 1}.
            </span>
            {ecrireClause(x.c)}
            {x.origine && (
              <span className="lf-legende" style={{ display: "inline", marginLeft: 6 }}>
                ({x.origine})
              </span>
            )}
          </button>
        ))}
      </div>
      {choix.length === 2 && (
        <div className="lf-actions">
          {possibles.length === 0 && <span className="lf-legende">Ces deux clauses n&apos;ont pas de littéral opposé : on ne peut pas les résoudre.</span>}
          {possibles.map((lit) => (
            <button key={lit} type="button" className="lf-bouton est-principal" onClick={() => resoudre(lit)}>
              Résoudre sur {lit.replace("¬", "")}
            </button>
          ))}
        </div>
      )}
      {message && (
        <p className="lf-ligne-message" role="status" style={{ marginLeft: 0 }}>
          {message}
        </p>
      )}
      {!desactive && (
        <div className="lf-actions">
          <button type="button" className="lf-bouton" onClick={() => onFin({ vide: false }, null)}>
            On ne peut pas obtenir □ (l&apos;ensemble est satisfiable)
          </button>
          <button
            type="button"
            className="lf-bouton"
            onClick={() => {
              setClauses(depart.map((c) => ({ c })));
              setChoix([]);
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Une preuve dans un système de Hilbert ---------- */

export function EditeurHilbert({ systeme, but, onVerdict, desactive }: { systeme: string; but: string; onVerdict: (complete: boolean, message?: string) => void; desactive?: boolean }) {
  const sys = SYSTEMES_HILBERT[systeme];
  const [lignes, setLignes] = useState<LigneHilbert[]>([]);
  const [formule, setFormule] = useState("");
  const [justif, setJustif] = useState<string>(sys.axiomes[0].nom);
  const [refs, setRefs] = useState<[string, string]>(["", ""]);
  const verdict = useMemo(() => jugerHilbert(sys, lignes, [], lire(but)), [sys, lignes, but]);
  const ajouter = () => {
    const r = analyser(formule);
    if (!r.ok) return;
    const j: JustifHilbert = justif === "MP" ? { type: "mp", refs: [Number(refs[0]), Number(refs[1])] } : { type: "axiome", nom: justif };
    const suivantes = [...lignes, { formule, justif: j }];
    setLignes(suivantes);
    setFormule("");
    setRefs(["", ""]);
    const v = jugerHilbert(sys, suivantes, [], lire(but));
    if (v.complete) onVerdict(true);
  };
  return (
    <div>
      <p className="lf-legende">
        Axiomes de {sys.nom} :{" "}
        {sys.axiomes.map((a, i) => (
          <span key={a.nom}>
            {i > 0 && " ; "}
            {a.nom} <Formule f={a.schema} />
          </span>
        ))}
        . Une seule règle : le modus ponens (MP).
      </p>
      <div className="lf-preuve-fitch" role="list">
        {lignes.map((ligne, i) => (
          <div key={i} role="listitem">
            <div className={`lf-ligne ${verdict.lignes[i]?.ok ? "est-juste" : "est-fausse"}`}>
              <span className="lf-ligne-num">{i + 1}</span>
              <span className="lf-ligne-formule">
                <Formule f={typeof ligne.formule === "string" ? ligne.formule : ligne.formule} />
              </span>
              <span className="lf-ligne-justif">{ligne.justif.type === "mp" ? `MP ${ligne.justif.refs.join(", ")}` : ligne.justif.type === "axiome" ? ligne.justif.nom : ""}</span>
            </div>
            {!verdict.lignes[i]?.ok && verdict.lignes[i]?.message && <p className="lf-ligne-message">{verdict.lignes[i].message}</p>}
          </div>
        ))}
      </div>
      {!desactive && (
        <div className="lf-nouvelle-ligne">
          <ChampFormule valeur={formule} onChange={setFormule} etiquette={`Formule de la ligne ${lignes.length + 1}`} />
          <div className="lf-regles" role="group" aria-label="La justification">
            {[...sys.axiomes.map((a) => a.nom), "MP"].map((n) => (
              <button key={n} type="button" className="lf-regle" aria-pressed={justif === n} onClick={() => setJustif(n)}>
                {n}
              </button>
            ))}
          </div>
          {justif === "MP" && (
            <div className="lf-actions">
              <label>
                Ligne de φ{" "}
                <input className="lf-champ-saisie" style={{ width: "5rem", minHeight: "2.4rem" }} inputMode="numeric" value={refs[0]} onChange={(e) => setRefs([e.target.value, refs[1]])} />
              </label>
              <label>
                Ligne de φ → ψ{" "}
                <input className="lf-champ-saisie" style={{ width: "5rem", minHeight: "2.4rem" }} inputMode="numeric" value={refs[1]} onChange={(e) => setRefs([refs[0], e.target.value])} />
              </label>
            </div>
          )}
          <div className="lf-actions">
            <button type="button" className="lf-bouton est-principal" disabled={!analyser(formule).ok} onClick={ajouter}>
              <Plus size={16} aria-hidden="true" />
              Ajouter la ligne
            </button>
            <button type="button" className="lf-bouton" disabled={!lignes.length} onClick={() => setLignes(lignes.slice(0, -1))}>
              <Undo2 size={16} aria-hidden="true" />
              Retirer la dernière ligne
            </button>
            <button type="button" className="lf-bouton" onClick={() => onVerdict(verdict.complete, verdict.message)}>
              Vérifier la preuve
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export const direValuation = dire;
