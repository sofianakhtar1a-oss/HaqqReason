"use client";

import { useId, useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Verdict } from "@/lib/logique-formelle/exercices/corriger";
import {
  aPropriete,
  type Cadre,
  condenserTrace,
  conceptDe,
  corrigerAcceptation,
  corrigerAlcExtension,
  corrigerAlcSat,
  corrigerAlcSubsomption,
  corrigerDung,
  corrigerEnsemble,
  corrigerEtiquetage,
  DEFINITION_SEMANTIQUE,
  ecrireEnsemble,
  ecrireEtiquettes,
  ETIQUETTES,
  etiquetageDeBase,
  etiquetagesAttendus,
  expliquerAbsenceStable,
  expliquerAppartenance,
  expliquerExtension,
  expliquerPropriete,
  type Etiquetage,
  type Etiquette,
  NOMS_PROPRIETE_ENSEMBLE,
  NOMS_SEMANTIQUE,
  type Modele,
  PROPRIETES_ENSEMBLE,
  type ProprieteEnsemble,
  SEMANTIQUES,
  type Semantique,
  tboxDe,
  TITRES_SEMANTIQUE,
  vocabulaire,
} from "@/lib/logique-formelle/exercices/arguments";
import type { ExercicesArguments } from "@/lib/logique-formelle/contenu/types-arguments";
import { bilanAcceptation, etiquetageDepuisExtension, extensions, extensionDeBase } from "@/lib/logique-formelle/semantique/argumentation";
import { decrireModele, ecrireConcept, ecrireDefinition, extensionConcept, satisfiable, subsume } from "@/lib/logique-formelle/semantique/description";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { BoutonVerifier, Boutons } from "./Commandes";
import { TexteSur } from "./Texte";

/*
 * L'argumentation abstraite (Dung) et la logique de description ALC à l'écran : un graphe orienté (arguments et
 * attaques, ou individus et rôles), les réponses aux exercices, les solutions, et les deux explorateurs du cours.
 */

type Props<T extends ExercicesArguments["type"]> = { e: Extract<ExercicesArguments, { type: T }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean };

/* ====================================================================== */
/* ==========================  Le graphe orienté  ======================== */
/* ====================================================================== */

type NoeudG = { id: string; classe: string; sous?: string; aria?: string };
type AreteG = { de: string; vers: string; k: number; etiquette?: string };

const COULEURS_ROLES = ["var(--lf-boite)", "var(--lf-et)", "var(--lf-ou)", "var(--lf-imp)", "var(--lf-xor)", "var(--lf-programme)"];

/** d1 → d₁ dans le dessin. */
function NomNoeud({ w }: { w: string }) {
  const m = /^([A-Za-zÀ-ÿ]+)([0-9]+)$/.exec(w);
  if (!m) return <>{w}</>;
  return (
    <>
      {m[1]}
      <tspan dy="3" fontSize="0.75em">
        {m[2]}
      </tspan>
    </>
  );
}

function dimensions(n: number) {
  const H = n <= 2 ? 170 : n <= 8 ? 300 : 300 + (n - 8) * 28;
  const L = n <= 8 ? 340 : H + 40;
  return { L, H };
}

function positions(n: number, L: number, H: number) {
  const cx = L / 2;
  const cy = H / 2;
  if (n === 1) return [{ x: cx, y: cy }];
  if (n === 2)
    return [
      { x: L * 0.27, y: cy },
      { x: L * 0.73, y: cy },
    ];
  const R = Math.min(L, H) * 0.34;
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });
}

const rayonDe = (id: string) => Math.max(21, 4.8 * id.length + 10);

function Graphe({ noeuds, aretes, couleurs, aria, resume, marqueAria, onToucher, pressable }: { noeuds: NoeudG[]; aretes: AreteG[]; couleurs: string[]; aria: string; resume: string; marqueAria?: (id: string) => string; onToucher?: (id: string) => void; pressable?: (id: string) => boolean | undefined }) {
  const n = noeuds.length;
  const { L, H } = dimensions(n);
  const pos = positions(n, L, H);
  const index = new Map(noeuds.map((x, i) => [x.id, i]));
  const identifiant = `g${useId().replace(/[^A-Za-z0-9]/g, "")}`;
  const presents = new Set(aretes.map((a) => `${a.k}|${a.de}|${a.vers}`));
  const nbCles = Math.max(1, ...aretes.map((a) => a.k + 1));
  return (
    <svg viewBox={`0 0 ${L} ${H}`} width="100%" style={{ maxWidth: L }} role="img" aria-label={aria}>
      <defs>
        {Array.from({ length: nbCles }, (_, k) => (
          <marker key={k} id={`${identifiant}-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={couleurs[k % couleurs.length]} />
          </marker>
        ))}
      </defs>
      {aretes.map((a, j) => {
        const i1 = index.get(a.de);
        const i2 = index.get(a.vers);
        if (i1 === undefined || i2 === undefined) return null;
        const p = pos[i1];
        const q = pos[i2];
        const rp = rayonDe(a.de);
        const rq = rayonDe(a.vers);
        const style = { stroke: couleurs[a.k % couleurs.length], strokeWidth: 1.7, fill: "none" };
        const decal = (a.k - (nbCles - 1) / 2) * 5;
        if (i1 === i2) {
          const dx = p.x - L / 2 || 0.001;
          const dy = p.y - H / 2 || -1;
          const l = Math.hypot(dx, dy) || 1;
          const ux = dx / l;
          const uy = dy / l;
          const ox = p.x + ux * (rp + 2);
          const oy = p.y + uy * (rp + 2);
          const bx = p.x + ux * (rp + 26 + a.k * 7);
          const by = p.y + uy * (rp + 26 + a.k * 7);
          return (
            <g key={j}>
              <path d={`M ${ox + uy * 8} ${oy - ux * 8} C ${bx + uy * 18} ${by - ux * 18}, ${bx - uy * 18} ${by + ux * 18}, ${ox - uy * 8} ${oy + ux * 8}`} {...style} markerEnd={`url(#${identifiant}-${a.k})`} />
              {a.etiquette && (
                <text x={bx + ux * 8} y={by + uy * 8 + 4} textAnchor="middle" className="lf-arg-role">
                  {a.etiquette}
                </text>
              )}
            </g>
          );
        }
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        const l = Math.hypot(dx, dy) || 1;
        const ux = dx / l;
        const uy = dy / l;
        const double = presents.has(`${a.k}|${a.vers}|${a.de}`);
        const courbe = (double ? 14 : 0) + decal;
        const mx = (p.x + q.x) / 2 - uy * courbe;
        const my = (p.y + q.y) / 2 + ux * courbe;
        return (
          <g key={j}>
            <path d={`M ${p.x + ux * (rp + 1)} ${p.y + uy * (rp + 1)} Q ${mx} ${my} ${q.x - ux * (rq + 4)} ${q.y - uy * (rq + 4)}`} {...style} markerEnd={`url(#${identifiant}-${a.k})`} />
            {a.etiquette && (
              <text x={0.25 * p.x + 0.5 * mx + 0.25 * q.x} y={0.25 * p.y + 0.5 * my + 0.25 * q.y - 3} textAnchor="middle" className="lf-arg-role">
                {a.etiquette}
              </text>
            )}
          </g>
        );
      })}
      {noeuds.map((x, i) => {
        const p = pos[i];
        const r = rayonDe(x.id);
        const contenu = (
          <>
            <circle cx={p.x} cy={p.y} r={r} className={`lf-arg-noeud ${x.classe}`} />
            <text x={p.x} y={p.y + 4} textAnchor="middle" className="lf-arg-nom">
              <NomNoeud w={x.id} />
            </text>
            {x.sous && (
              <text x={p.x} y={p.y + r + 14} textAnchor="middle" className="lf-arg-sous">
                {x.sous}
              </text>
            )}
          </>
        );
        return onToucher ? (
          <g
            key={x.id}
            role="button"
            tabIndex={0}
            aria-label={marqueAria ? marqueAria(x.id) : x.id}
            aria-pressed={pressable ? pressable(x.id) : undefined}
            className="lf-kripke-touche lf-arg-touche"
            onClick={() => onToucher(x.id)}
            onKeyDown={(ev) => {
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                onToucher(x.id);
              }
            }}
          >
            {contenu}
          </g>
        ) : (
          <g key={x.id}>{contenu}</g>
        );
      })}
      <desc>{resume}</desc>
    </svg>
  );
}

/* ====================================================================== */
/* ==========================  Un cadre de Dung  ========================= */
/* ====================================================================== */

const CLASSE_ETIQUETTE: Record<Etiquette, string> = { in: "est-in", out: "est-out", undec: "est-undec" };

function resumeCadre(c: Cadre, etiquettes?: Partial<Record<string, Etiquette>>): string {
  const att = c.attaques.length ? c.attaques.map(([a, b]) => (a === b ? `${a} s'attaque lui-même` : `${a} attaque ${b}`)).join(", ") : "aucune attaque";
  const sans = c.arguments.filter((a) => !c.attaques.some(([, y]) => y === a));
  const lab = etiquettes && c.arguments.some((a) => etiquettes[a]) ? ` Étiquettes : ${c.arguments.filter((a) => etiquettes[a]).map((a) => `${a} ${etiquettes[a]}`).join(", ")}.` : "";
  return `Arguments : ${c.arguments.join(", ")}. Attaques : ${att}.${sans.length ? ` Sans attaquant : ${sans.join(", ")}.` : ""}${lab}`;
}

/** Le dessin d'un cadre : les arguments en cercles, les attaques en flèches. `etiquettes` colore in / out / undec ; `marques` : les arguments choisis. */
export function CadreVue({ cadre, etiquettes, marques, fautifs, onToucher, titre, pressable }: { cadre: Cadre; etiquettes?: Partial<Record<string, Etiquette>>; marques?: Set<string>; fautifs?: Set<string>; onToucher?: (a: string) => void; titre?: string; pressable?: boolean }) {
  const noeuds: NoeudG[] = cadre.arguments.map((a) => {
    const t = etiquettes?.[a];
    return {
      id: a,
      classe: `${t ? CLASSE_ETIQUETTE[t] : ""}${marques?.has(a) ? " est-marque" : ""}${fautifs?.has(a) ? " est-fautif" : ""}`,
      sous: t,
    };
  });
  const aretes: AreteG[] = cadre.attaques.map(([de, vers]) => ({ de, vers, k: 0 }));
  const resume = resumeCadre(cadre, etiquettes);
  return (
    <figure className="lf-kripke lf-arg-figure">
      {titre && <figcaption className="lf-structure-titre"><TexteSur t={titre} /></figcaption>}
      <Graphe
        noeuds={noeuds}
        aretes={aretes}
        couleurs={["var(--lf-non)"]}
        aria={`Un cadre d'argumentation à ${cadre.arguments.length} argument${cadre.arguments.length > 1 ? "s" : ""} et ${cadre.attaques.length} attaque${cadre.attaques.length > 1 ? "s" : ""}`}
        resume={resume}
        onToucher={onToucher}
        pressable={pressable ? (a) => Boolean(marques?.has(a)) : undefined}
        marqueAria={(a) => `Argument ${a}${etiquettes?.[a] ? `, ${etiquettes[a]}` : ""}${marques?.has(a) ? ", choisi" : ""}`}
      />
      <div className="lf-kripke-legende">
        <span className="lf-kripke-cle">
          <span className="lf-kripke-trait" style={{ borderColor: "var(--lf-non)" }} aria-hidden="true" />
          une flèche de a vers b : a attaque b
        </span>
      </div>
      <p className="lf-visuellement-cache">{resume}</p>
    </figure>
  );
}

/* ====================================================================== */
/* =======================  Un modèle d'ALC  ============================= */
/* ====================================================================== */

const atomesDe = (m: Modele, x: string) =>
  Object.entries(m.concepts)
    .filter(([, l]) => l.includes(x))
    .map(([a]) => a)
    .sort();

function resumeModele(m: Modele): string {
  return `${m.domaine.map((x) => `${x} : ${atomesDe(m, x).join(", ") || "aucun concept atomique"}.`).join(" ")} ${Object.keys(m.roles)
    .sort()
    .map((r) => `Rôle ${r} : ${m.roles[r].map(([a, b]) => `${a} vers ${b}`).join(", ") || "aucune flèche"}.`)
    .join(" ")}`;
}

/** Le dessin d'un modèle : les individus, leurs concepts atomiques, les rôles en flèches nommées. `vraieEn` colore l'extension d'un concept. */
export function ModeleALCVue({ modele, vraieEn, choisi, marques, fautifs, onChoisir, titre }: { modele: Modele; vraieEn?: Set<string> | null; choisi?: string | null; marques?: Set<string>; fautifs?: Set<string>; onChoisir?: (x: string) => void; titre?: string }) {
  const roles = Object.keys(modele.roles).sort();
  const noeuds: NoeudG[] = modele.domaine.map((x) => ({
    id: x,
    classe: `${vraieEn ? (vraieEn.has(x) ? "est-vrai" : "est-faux") : ""}${choisi === x ? " est-choisi" : ""}${marques?.has(x) ? " est-marque" : ""}${fautifs?.has(x) ? " est-fautif" : ""}`,
    sous: atomesDe(modele, x).join(", ") || "—",
  }));
  const aretes: AreteG[] = roles.flatMap((r, k) => modele.roles[r].map(([de, vers]) => ({ de, vers, k, etiquette: r })));
  const resume = resumeModele(modele);
  return (
    <figure className="lf-kripke lf-arg-figure">
      {titre && <figcaption className="lf-structure-titre"><TexteSur t={titre} /></figcaption>}
      <Graphe
        noeuds={noeuds}
        aretes={aretes}
        couleurs={COULEURS_ROLES}
        aria={`Un modèle à ${modele.domaine.length} individu${modele.domaine.length > 1 ? "s" : ""}`}
        resume={resume}
        onToucher={onChoisir}
        pressable={marques ? (x) => marques.has(x) : undefined}
        marqueAria={(x) => `Individu ${x}${choisi === x ? ", choisi" : ""}${marques?.has(x) ? ", marqué" : ""}`}
      />
      <div className="lf-kripke-legende">
        {roles.map((r, k) => (
          <span key={r} className="lf-kripke-cle">
            <span className="lf-kripke-trait" style={{ borderColor: COULEURS_ROLES[k % COULEURS_ROLES.length] }} aria-hidden="true" />
            rôle {r}
          </span>
        ))}
      </div>
      <p className="lf-visuellement-cache">{resume}</p>
    </figure>
  );
}

/* ---------- L'éditeur de modèle ---------- */

const noms = (n: number) => Array.from({ length: n }, (_, i) => `d${i + 1}`);

export function modeleALCVide(atomes: string[], roles: string[], taille = 2): Modele {
  return { domaine: noms(taille), concepts: Object.fromEntries(atomes.map((a) => [a, []])), roles: Object.fromEntries(roles.map((r) => [r, []])) };
}

function redimensionner(M: Modele, taille: number): Modele {
  const domaine = noms(taille);
  const garde = new Set(domaine);
  return {
    domaine,
    concepts: Object.fromEntries(Object.entries(M.concepts).map(([a, l]) => [a, l.filter((x) => garde.has(x))])),
    roles: Object.fromEntries(Object.entries(M.roles).map(([r, l]) => [r, l.filter(([a, b]) => garde.has(a) && garde.has(b))])),
  };
}

function EditeurModeleALC({ valeur: M, onChange, individu, onIndividu, desactive, tailleMax = 5 }: { valeur: Modele; onChange: (M: Modele) => void; individu: string; onIndividu: (x: string) => void; desactive?: boolean; tailleMax?: number }) {
  const n = M.domaine.length;
  const atomes = Object.keys(M.concepts).sort();
  const roles = Object.keys(M.roles).sort();
  const basculerAtome = (a: string, x: string) => {
    const l = M.concepts[a] ?? [];
    onChange({ ...M, concepts: { ...M.concepts, [a]: l.includes(x) ? l.filter((y) => y !== x) : [...l, x] } });
  };
  const basculerRole = (r: string, a: string, b: string) => {
    const l = M.roles[r];
    const existe = l.some(([x, y]) => x === a && y === b);
    onChange({ ...M, roles: { ...M.roles, [r]: existe ? l.filter(([x, y]) => !(x === a && y === b)) : [...l, [a, b]] } });
  };
  return (
    <div className="lf-editeur-structure">
      <ModeleALCVue modele={M} choisi={individu} onChoisir={desactive ? undefined : onIndividu} />
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Individus</span>
        <span className="lf-pas">
          <button type="button" className="lf-bouton-rond" aria-label="Un individu de moins" disabled={desactive || n <= 1} onClick={() => onChange(redimensionner(M, n - 1))}>
            <Minus size={16} aria-hidden="true" />
          </button>
          <span aria-live="polite">{n}</span>
          <button type="button" className="lf-bouton-rond" aria-label="Un individu de plus" disabled={desactive || n >= tailleMax} onClick={() => onChange(redimensionner(M, n + 1))}>
            <Plus size={16} aria-hidden="true" />
          </button>
        </span>
      </div>
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">L&apos;individu visé</span>
        <span className="lf-segments" role="radiogroup" aria-label="L'individu qui doit être dans le concept">
          {M.domaine.map((x) => (
            <button key={x} type="button" role="radio" aria-checked={x === individu} className="lf-segment" disabled={desactive} onClick={() => onIndividu(x)}>
              {x}
            </button>
          ))}
        </span>
      </div>
      {atomes.map((a) => (
        <div key={a} className="lf-structure-ligne">
          <span className="lf-structure-nom lf-alc-concept">{a}</span>
          <span className="lf-elements" role="group" aria-label={`Les individus qui sont des ${a}`}>
            {M.domaine.map((x) => {
              const oui = (M.concepts[a] ?? []).includes(x);
              return (
                <button key={x} type="button" className={`lf-element ${oui ? "est-plein" : "est-vide"}`} aria-pressed={oui} aria-label={`${x} est dans ${a}`} disabled={desactive} onClick={() => basculerAtome(a, x)}>
                  {x}
                </button>
              );
            })}
          </span>
        </div>
      ))}
      {roles.map((r) => (
        <div key={r} className="lf-structure-ligne">
          <span className="lf-structure-nom lf-alc-concept">Rôle {r}</span>
          <table className="lf-grille" aria-label={`Rôle ${r} : la ligne est l'individu de départ, la colonne l'individu d'arrivée`}>
            <thead>
              <tr>
                <th scope="col">
                  <span aria-hidden="true">de\vers</span>
                </th>
                {M.domaine.map((x) => (
                  <th key={x} scope="col">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {M.domaine.map((a) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  {M.domaine.map((b) => {
                    const oui = M.roles[r].some(([x, y]) => x === a && y === b);
                    return (
                      <td key={b}>
                        <button type="button" className={`lf-grille-case ${oui ? "est-plein" : ""}`} aria-pressed={oui} aria-label={`${a} est en relation ${r} avec ${b}`} disabled={desactive} onClick={() => basculerRole(r, a, b)}>
                          {oui ? "→" : ""}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

/* ====================================================================== */
/* ===========================  Petits morceaux  ========================= */
/* ====================================================================== */

/** Un concept ALC, normalisé (⊓, ⊔, ∃, ∀, ¬), en police mathématique. */
function ConceptTexte({ c }: { c: string }) {
  let t = c;
  try {
    t = ecrireConcept(conceptDe(c));
  } catch {
    t = c;
  }
  return <span className="lf-alc-concept">{t}</span>;
}

function Axiomes({ tbox }: { tbox?: string[] }) {
  if (!tbox?.length) return null;
  const defs = tboxDe(tbox);
  return (
    <p className="lf-legende">
      TBox (les noms définis se remplacent par leur définition) :{" "}
      {defs.map((d, i) => (
        <span key={i}>
          {i > 0 && " ; "}
          <span className="lf-alc-concept">{ecrireDefinition(d)}</span>
        </span>
      ))}
      .
    </p>
  );
}

function Pourquoi({ lignes }: { lignes: string[] }) {
  return (
    <ul className="lf-pourquoi">
      {lignes.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

function basculer<T>(s: Set<T>, x: T): Set<T> {
  const r = new Set(s);
  if (r.has(x)) r.delete(x);
  else r.add(x);
  return r;
}

/** Les boutons-pastilles : un par argument ou individu (alternative au toucher sur le dessin). */
function Pastilles({ ids, choisis, onToucher, verrouille, nom, fautifs }: { ids: string[]; choisis: Set<string>; onToucher: (x: string) => void; verrouille: boolean; nom: string; fautifs?: Set<string> }) {
  return (
    <div className="lf-elements lf-arg-pastilles" role="group" aria-label={nom}>
      {ids.map((x) => (
        <button key={x} type="button" className={`lf-element ${choisis.has(x) ? "est-plein" : "est-vide"}${fautifs?.has(x) ? " est-fautif" : ""}`} aria-pressed={choisis.has(x)} disabled={verrouille} onClick={() => onToucher(x)}>
          {x}
        </button>
      ))}
    </div>
  );
}

/* ====================================================================== */
/* ===========================  Les réponses  ============================ */
/* ====================================================================== */

export function ReponseDung({ e, onVerdict, verrouille }: Props<"dung">) {
  const [choisis, setChoisis] = useState<Set<string>>(new Set());
  const [fautifs, setFautifs] = useState<Set<string>>(new Set());
  const nom = NOMS_SEMANTIQUE[e.semantique];
  const toucher = (a: string) => {
    if (verrouille) return;
    setChoisis(basculer(choisis, a));
    setFautifs(new Set());
  };
  const rappel = e.semantique === "base" ? "l'extension de base, c'est" : `une extension ${nom}, c'est`;
  return (
    <>
      <p className="lf-p">
        Touche les arguments {e.semantique === "base" ? "de l'extension " : "d'une extension "}
        <strong>{nom}</strong> de ce cadre{e.semantique === "base" ? " (il n'y en a qu'une)" : ""}.
      </p>
      <CadreVue cadre={e.cadre} marques={choisis} fautifs={fautifs} onToucher={verrouille ? undefined : toucher} pressable />
      <Pastilles ids={e.cadre.arguments} choisis={choisis} fautifs={fautifs} onToucher={toucher} verrouille={verrouille} nom="Les arguments du cadre" />
      <p className="lf-legende">
        Rappel : {rappel} {DEFINITION_SEMANTIQUE[e.semantique]}.
      </p>
      <p className="lf-legende" aria-live="polite">
        {choisis.size === 0 ? "Aucun argument choisi : si tu valides ainsi, tu proposes l'ensemble vide." : `Ton ensemble : ${ecrireEnsemble(e.cadre.arguments.filter((a) => choisis.has(a)))}.`}
      </p>
      {!verrouille && (
        <div className="lf-actions">
          <button type="button" className="lf-bouton est-principal" onClick={() => {
            const v = corrigerDung(e.cadre, e.semantique, e.cadre.arguments.filter((a) => choisis.has(a)));
            setFautifs(new Set(v.fautifs));
            onVerdict(v);
          }}>
            Vérifier
          </button>
          {e.semantique === "stable" && (
            <button type="button" className="lf-bouton" onClick={() => onVerdict(corrigerDung(e.cadre, e.semantique, null))}>
              Il n&apos;y a aucune extension stable
            </button>
          )}
        </div>
      )}
    </>
  );
}

export function ReponseEnsemble({ e, onVerdict, verrouille }: Props<"ensemble">) {
  const [choisies, setChoisies] = useState<Set<ProprieteEnsemble>>(new Set());
  const [erreurs, setErreurs] = useState<ProprieteEnsemble[]>([]);
  return (
    <>
      <CadreVue cadre={e.cadre} marques={new Set(e.ensemble)} />
      <p className="lf-p">
        Coche les propriétés de l&apos;ensemble <strong>{ecrireEnsemble(e.cadre.arguments.filter((a) => e.ensemble.includes(a)))}</strong> (les arguments en couleur).
      </p>
      <div className="lf-interrupteurs" role="group" aria-label="Les propriétés de l'ensemble">
        {PROPRIETES_ENSEMBLE.map((p) => (
          <button key={p} type="button" className={`lf-regle ${erreurs.includes(p) ? "est-fautive" : ""}`} aria-pressed={choisies.has(p)} disabled={verrouille} onClick={() => setChoisies(basculer(choisies, p))}>
            {NOMS_PROPRIETE_ENSEMBLE[p]}
          </button>
        ))}
      </div>
      <p className="lf-legende">Plusieurs réponses sont possibles ; si aucune ne convient, ne coche rien.</p>
      {!verrouille && (
        <BoutonVerifier
          onClick={() => {
            const v = corrigerEnsemble(e.cadre, e.ensemble, choisies);
            setErreurs(v.erreurs);
            onVerdict(v);
          }}
        />
      )}
    </>
  );
}

const SUIVANTE: Record<string, Etiquette | undefined> = { "": "in", in: "out", out: "undec", undec: undefined };

export function ReponseEtiquetage({ e, onVerdict, verrouille }: Props<"etiquetage">) {
  const [L, setL] = useState<Partial<Record<string, Etiquette>>>({});
  const [fautifs, setFautifs] = useState<Set<string>>(new Set());
  const manquants = e.cadre.arguments.filter((a) => !L[a]);
  const fixer = (a: string, t: Etiquette | undefined) => {
    setL({ ...L, [a]: t });
    setFautifs(new Set());
  };
  return (
    <>
      <p className="lf-p">
        {e.semantique === "base" ? "Étiquette chaque argument in, out ou undec pour obtenir l'étiquetage de base." : "Étiquette chaque argument in, out ou undec pour obtenir un étiquetage complet."}
      </p>
      <CadreVue cadre={e.cadre} etiquettes={L} fautifs={fautifs} onToucher={verrouille ? undefined : (a) => fixer(a, SUIVANTE[L[a] ?? ""])} />
      <div className="lf-editeur-structure">
        {e.cadre.arguments.map((a) => (
          <div key={a} className="lf-structure-ligne">
            <span className="lf-structure-nom lf-alc-concept">{a}</span>
            <span className="lf-segments" role="radiogroup" aria-label={`Étiquette de ${a}`}>
              {ETIQUETTES.map((t) => (
                <button key={t} type="button" role="radio" aria-checked={L[a] === t} className={`lf-segment${fautifs.has(a) ? " est-fautif" : ""}`} disabled={verrouille} onClick={() => fixer(a, t)}>
                  {t}
                </button>
              ))}
            </span>
          </div>
        ))}
      </div>
      <p className="lf-legende">
        Rappel : un argument est <strong>in</strong> quand tous ses attaquants sont out (ou qu&apos;il n&apos;en a pas) ; <strong>out</strong> quand l&apos;un d&apos;eux est in ; <strong>undec</strong> sinon.
        {e.semantique === "base" ? " Pour l'étiquetage de base, on met in le moins d'arguments possible." : ""} Toucher un argument sur le dessin change son étiquette.
      </p>
      {!verrouille && (
        <>
          {manquants.length > 0 && <p className="lf-legende">Il reste à étiqueter : {manquants.join(", ")}.</p>}
          <BoutonVerifier
            desactive={manquants.length > 0}
            onClick={() => {
              const v = corrigerEtiquetage(e.cadre, L, e.semantique);
              setFautifs(new Set(v.erreurs));
              onVerdict(v);
            }}
          />
        </>
      )}
    </>
  );
}

export function ReponseAcceptation({ e, onVerdict, verrouille }: Props<"acceptation">) {
  const nom = NOMS_SEMANTIQUE[e.semantique];
  const credule = e.mode === "credule";
  return (
    <>
      <CadreVue cadre={e.cadre} marques={new Set([e.argument])} />
      <p className="lf-p">
        Sémantique <strong>{nom}</strong>. L&apos;argument <strong>{e.argument}</strong> (en couleur) est-il accepté <strong>{credule ? "crédulement" : "sceptiquement"}</strong> ?
      </p>
      <p className="lf-legende">
        {credule ? "Accepté crédulement : il appartient à au moins une extension." : "Accepté sceptiquement : il appartient à toutes les extensions."} S&apos;il n&apos;y a aucune extension, « au moins une » est faux et « toutes » est vrai par vacuité.
      </p>
      <Boutons
        verrouille={verrouille}
        choix={[
          { t: "Oui, accepté", f: () => onVerdict(corrigerAcceptation(e.cadre, e.argument, e.semantique, e.mode, true)) },
          { t: "Non, pas accepté", f: () => onVerdict(corrigerAcceptation(e.cadre, e.argument, e.semantique, e.mode, false)) },
        ]}
      />
    </>
  );
}

export function ReponseAlcSat({ e, onVerdict, verrouille }: Props<"alc-sat">) {
  const c = useMemo(() => conceptDe(e.concept), [e.concept]);
  const t = useMemo(() => tboxDe(e.tbox), [e.tbox]);
  const voc = useMemo(() => vocabulaire(c, t), [c, t]);
  const [choix, setChoix] = useState<"oui" | "non" | null>(null);
  const [M, setM] = useState<Modele>(() => modeleALCVide(voc.atomes, voc.roles));
  const [individu, setIndividu] = useState("d1");
  const dedans = (() => {
    try {
      return M.domaine.includes(individu) ? extensionConcept(c, M).includes(individu) : null;
    } catch {
      return null;
    }
  })();
  return (
    <>
      <p className="lf-p">
        Ce concept est-il satisfiable : existe-t-il une interprétation où il a au moins un élément ? <ConceptTexte c={e.concept} />
      </p>
      <Axiomes tbox={e.tbox} />
      {choix === null && <Boutons verrouille={verrouille} choix={[{ t: "Satisfiable", f: () => setChoix("oui") }, { t: "Insatisfiable", f: () => onVerdict(corrigerAlcSat(e.concept, e.tbox, { satisfiable: false })) }]} />}
      {choix === "oui" && (
        <>
          <p className="lf-p">Construis un modèle : des individus, les concepts atomiques qu&apos;ils ont, les rôles qui les relient, et un individu qui est dans le concept{t.length ? " (le modèle doit aussi respecter la TBox)" : ""}.</p>
          <EditeurModeleALC valeur={M} onChange={setM} individu={individu} onIndividu={setIndividu} desactive={verrouille} />
          <p className="lf-legende" aria-live="polite">
            {individu} est dans le concept : {dedans === null ? "—" : dedans ? "oui" : "non"}.
          </p>
          {!verrouille && (
            <div className="lf-actions">
              <button type="button" className="lf-bouton est-principal" onClick={() => onVerdict(corrigerAlcSat(e.concept, e.tbox, { satisfiable: true, modele: M, individu }))}>
                Vérifier mon modèle
              </button>
              <button type="button" className="lf-bouton" onClick={() => onVerdict(corrigerAlcSat(e.concept, e.tbox, { satisfiable: true }))}>
                Valider sans modèle
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}

export function ReponseAlcSubsomption({ e, onVerdict, verrouille }: Props<"alc-subsomption">) {
  return (
    <>
      <p className="lf-p">
        A-t-on <ConceptTexte c={e.c} /> <span className="lf-alc-concept">⊑</span> <ConceptTexte c={e.d} /> ?
      </p>
      <Axiomes tbox={e.tbox} />
      <p className="lf-legende">C ⊑ D : dans toute interprétation, chaque élément de C est aussi un élément de D.</p>
      <Boutons
        verrouille={verrouille}
        choix={[
          { t: "Oui, C ⊑ D", f: () => onVerdict(corrigerAlcSubsomption(e.c, e.d, e.tbox, true)) },
          { t: "Non", f: () => onVerdict(corrigerAlcSubsomption(e.c, e.d, e.tbox, false)) },
        ]}
      />
    </>
  );
}

export function ReponseAlcExtension({ e, onVerdict, verrouille }: Props<"alc-extension">) {
  const [choisis, setChoisis] = useState<Set<string>>(new Set());
  const [fautifs, setFautifs] = useState<Set<string>>(new Set());
  const toucher = (x: string) => {
    if (verrouille) return;
    setChoisis(basculer(choisis, x));
    setFautifs(new Set());
  };
  return (
    <>
      <ModeleALCVue modele={e.modele} marques={choisis} fautifs={fautifs} onChoisir={verrouille ? undefined : toucher} />
      <p className="lf-p">
        Touche les individus qui sont dans l&apos;extension de <ConceptTexte c={e.concept} />.
      </p>
      <Pastilles ids={e.modele.domaine} choisis={choisis} fautifs={fautifs} onToucher={toucher} verrouille={verrouille} nom="Les individus du modèle" />
      <p className="lf-legende" aria-live="polite">
        {choisis.size === 0 ? "Aucun individu choisi : si tu valides ainsi, tu dis que l'extension est vide." : `Choisis : ${e.modele.domaine.filter((x) => choisis.has(x)).join(", ")}.`}
      </p>
      {!verrouille && (
        <BoutonVerifier
          onClick={() => {
            const v = corrigerAlcExtension(e.modele, e.concept, choisis);
            setFautifs(new Set(v.erreurs));
            onVerdict(v);
          }}
        />
      )}
    </>
  );
}

/* ====================================================================== */
/* ===========================  Les solutions  =========================== */
/* ====================================================================== */

/** Les solutions des exercices d'argumentation et d'ALC (null pour les autres). */
export function SolutionArguments({ e }: { e: { type: string }; l?: LangageId }) {
  const x = e as ExercicesArguments;
  switch (x.type) {
    case "dung": {
      const ex = extensions(x.cadre, x.semantique);
      if (ex.length === 0)
        return (
          <>
            <CadreVue cadre={x.cadre} />
            <p className="lf-p">Ce cadre n&apos;a aucune extension {NOMS_SEMANTIQUE[x.semantique]}.</p>
            <Pourquoi lignes={expliquerAbsenceStable(x.cadre)} />
          </>
        );
      return (
        <>
          <CadreVue cadre={x.cadre} etiquettes={etiquetageDepuisExtension(x.cadre, ex[0])} />
          <p className="lf-p">
            {ex.length > 1 ? "Les extensions" : "L'extension"} {NOMS_SEMANTIQUE[x.semantique]}
            {ex.length > 1 ? "s" : ""} : {ex.map(ecrireEnsemble).join(" ; ")}.
          </p>
          <Pourquoi lignes={expliquerExtension(x.cadre, ex[0], x.semantique)} />
        </>
      );
    }
    case "ensemble":
      return (
        <>
          <CadreVue cadre={x.cadre} marques={new Set(x.ensemble)} />
          <Pourquoi lignes={PROPRIETES_ENSEMBLE.map((p) => `${NOMS_PROPRIETE_ENSEMBLE[p]} : ${aPropriete(x.cadre, x.ensemble, p) ? "oui" : "non"}. ${expliquerPropriete(x.cadre, x.ensemble, p)}`)} />
        </>
      );
    case "etiquetage": {
      if (x.semantique === "base") {
        const L = etiquetageDeBase(x.cadre);
        return (
          <>
            <CadreVue cadre={x.cadre} etiquettes={L} />
            <p className="lf-p">Étiquetage de base : {ecrireEtiquettes(x.cadre, L)}.</p>
            <Pourquoi lignes={extensionDeBase(x.cadre).etapes} />
          </>
        );
      }
      const tous: Etiquetage[] = etiquetagesAttendus(x.cadre);
      return (
        <>
          <CadreVue cadre={x.cadre} etiquettes={tous[0]} />
          <p className="lf-p">Les étiquetages complets de ce cadre :</p>
          <Pourquoi lignes={tous.map((L) => ecrireEtiquettes(x.cadre, L))} />
        </>
      );
    }
    case "acceptation": {
      const ex = extensions(x.cadre, x.semantique);
      const v = corrigerAcceptation(x.cadre, x.argument, x.semantique, x.mode, true);
      const bilan = bilanAcceptation(x.cadre)[x.semantique];
      return (
        <>
          <CadreVue cadre={x.cadre} etiquettes={ex[0] ? etiquetageDepuisExtension(x.cadre, ex[0]) : undefined} marques={new Set([x.argument])} />
          <Pourquoi lignes={[...v.details, `Dans cette sémantique : acceptés crédulement ${ecrireEnsemble(bilan.credules)}, sceptiquement ${ecrireEnsemble(bilan.sceptiques)}.`]} />
        </>
      );
    }
    case "alc-sat": {
      const c = conceptDe(x.concept);
      const t = tboxDe(x.tbox);
      const r = satisfiable(c, t);
      if (r.verdict === "oui" && r.modele)
        return (
          <>
            <p className="lf-p">Satisfiable : voici un modèle (l&apos;individu {r.racine} est dans le concept, en couleur).</p>
            <ModeleALCVue modele={r.modele} choisi={r.racine} vraieEn={new Set(extensionConcept(c, r.modele))} />
            <Pourquoi lignes={[`${decrireModele(r.modele)}.`, ...expliquerAppartenance(c, r.modele, r.racine ?? r.modele.domaine[0]), ...condenserTrace(r.trace, 8)]} />
          </>
        );
      return (
        <>
          <p className="lf-p">Insatisfiable : toutes les branches du tableau se terminent par un clash.</p>
          <Pourquoi lignes={[...r.clashs.filter((y, i, l) => l.indexOf(y) === i), ...condenserTrace(r.trace, 8)]} />
        </>
      );
    }
    case "alc-subsomption": {
      const r = subsume(conceptDe(x.c), conceptDe(x.d), tboxDe(x.tbox));
      const v = corrigerAlcSubsomption(x.c, x.d, x.tbox, r.verdict === "oui");
      if (r.contreModele)
        return (
          <>
            <p className="lf-p">La subsomption est fausse : voici un contre-modèle (l&apos;individu {r.temoin} est un C sans être un D).</p>
            <ModeleALCVue modele={r.contreModele} choisi={r.temoin} vraieEn={new Set(extensionConcept(conceptDe(x.c), r.contreModele))} />
            <Pourquoi lignes={v.details} />
          </>
        );
      return (
        <>
          <p className="lf-p">La subsomption est vraie.</p>
          <Pourquoi lignes={v.details} />
        </>
      );
    }
    case "alc-extension": {
      const c = conceptDe(x.concept);
      const ext = extensionConcept(c, x.modele);
      return (
        <>
          <ModeleALCVue modele={x.modele} vraieEn={new Set(ext)} />
          <p className="lf-p">Extension : {ext.length ? `{${ext.join(", ")}}` : "∅"} (en couleur).</p>
          <Pourquoi lignes={x.modele.domaine.flatMap((y) => expliquerAppartenance(c, x.modele, y, 2))} />
        </>
      );
    }
    default:
      return null;
  }
}

/* ====================================================================== */
/* ===========================  Les blocs de cours  ====================== */
/* ====================================================================== */

/** Un cadre de Dung qu'on explore : on choisit une sémantique, ses extensions se colorent, avec l'étiquetage in / out / undec. */
export function ExplorateurDung({ cadre, semantiques, titre, legende }: { cadre: Cadre; semantiques?: Semantique[]; titre?: string; legende?: string }) {
  const liste = semantiques?.length ? semantiques : SEMANTIQUES;
  const [sem, setSem] = useState<Semantique | null>(liste[0]);
  const [rang, setRang] = useState(0);
  const [etiquettes, setEtiquettes] = useState(true);
  const ex = useMemo(() => (sem ? extensions(cadre, sem) : []), [cadre, sem]);
  const courante = ex[Math.min(rang, Math.max(0, ex.length - 1))];
  const L = courante ? etiquetageDepuisExtension(cadre, courante) : undefined;
  const affichage = L ? (etiquettes ? L : Object.fromEntries(Object.entries(L).filter(([, t]) => t === "in"))) : undefined;
  const bilan = useMemo(() => bilanAcceptation(cadre), [cadre]);
  return (
    <div className="lf-evaluateur-po lf-arg-explorateur">
      <CadreVue cadre={cadre} etiquettes={affichage} titre={titre} />
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Sémantique</span>
        <span className="lf-segments" role="radiogroup" aria-label="La sémantique">
          <button type="button" role="radio" aria-checked={sem === null} className="lf-segment" onClick={() => setSem(null)}>
            Cadre seul
          </button>
          {liste.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={sem === s}
              className="lf-segment"
              onClick={() => {
                setSem(s);
                setRang(0);
              }}
            >
              {TITRES_SEMANTIQUE[s]}
            </button>
          ))}
        </span>
      </div>
      {sem && ex.length > 1 && (
        <div className="lf-structure-ligne">
          <span className="lf-structure-nom">Extension</span>
          <span className="lf-segments" role="radiogroup" aria-label="L'extension à montrer">
            {ex.map((x, i) => (
              <button key={i} type="button" role="radio" aria-checked={i === Math.min(rang, ex.length - 1)} aria-label={`Extension ${i + 1} sur ${ex.length} : ${ecrireEnsemble(x)}`} className="lf-segment" onClick={() => setRang(i)}>
                {ecrireEnsemble(x)}
              </button>
            ))}
          </span>
        </div>
      )}
      {sem && (
        <div className="lf-interrupteurs">
          <button type="button" className="lf-regle" aria-pressed={etiquettes} onClick={() => setEtiquettes(!etiquettes)}>
            Étiquetage in / out / undec
          </button>
        </div>
      )}
      <div className="lf-evaluation" aria-live="polite">
        {sem ? (
          <>
            <p className="lf-p">
              {ex.length === 0 ? `Aucune extension ${NOMS_SEMANTIQUE[sem]}.` : ex.length === 1 ? `Une seule extension ${NOMS_SEMANTIQUE[sem]} : ${ecrireEnsemble(ex[0])}.` : `${ex.length} extensions ${NOMS_SEMANTIQUE[sem]}s : ${ex.map(ecrireEnsemble).join(" ; ")}.`}
            </p>
            <p className="lf-legende">
              {sem === "base" ? "L'extension de base, c'est" : `Une extension ${NOMS_SEMANTIQUE[sem]}, c'est`} {DEFINITION_SEMANTIQUE[sem]}.
            </p>
            <Pourquoi lignes={courante ? expliquerExtension(cadre, courante, sem) : expliquerAbsenceStable(cadre)} />
            <p className="lf-legende">
              Acceptés crédulement : {ecrireEnsemble(bilan[sem].credules)} ; sceptiquement : {ecrireEnsemble(bilan[sem].sceptiques)}.
            </p>
          </>
        ) : (
          <p className="lf-legende">Choisis une sémantique pour voir ses extensions se colorer.</p>
        )}
      </div>
      {legende && <p className="lf-legende"><TexteSur t={legende} /></p>}
    </div>
  );
}

/** Un modèle d'ALC qu'on explore : on choisit un concept, son extension se colore, on touche un individu pour savoir pourquoi. */
export function ExplorateurALC({ modele, concepts, titre, legende }: { modele: Modele; concepts?: string[]; titre?: string; legende?: string }) {
  const [choisi, setChoisi] = useState(0);
  const [individu, setIndividu] = useState<string | null>(null);
  const c = useMemo(() => {
    try {
      return concepts?.length ? conceptDe(concepts[Math.min(choisi, concepts.length - 1)]) : null;
    } catch {
      return null;
    }
  }, [concepts, choisi]);
  const ext = useMemo(() => (c ? extensionConcept(c, modele) : null), [c, modele]);
  return (
    <div className="lf-evaluateur-po lf-arg-explorateur">
      <ModeleALCVue modele={modele} choisi={individu} vraieEn={ext ? new Set(ext) : null} onChoisir={concepts?.length ? setIndividu : undefined} titre={titre} />
      {concepts && concepts.length > 0 && (
        <div className="lf-choix-formules" role="radiogroup" aria-label="Le concept à évaluer">
          {concepts.map((s, i) => (
            <button key={i} type="button" role="radio" aria-checked={i === choisi} className="lf-choix-formule" onClick={() => setChoisi(i)}>
              <ConceptTexte c={s} />
            </button>
          ))}
        </div>
      )}
      {c && ext && (
        <div className="lf-evaluation" aria-live="polite">
          <p className="lf-p">
            Extension de <span className="lf-alc-concept">{ecrireConcept(c)}</span> : {ext.length ? `{${ext.join(", ")}}` : "∅"}. Les individus en couleur y sont ; les autres, non.
          </p>
          {individu ? <Pourquoi lignes={expliquerAppartenance(c, modele, individu)} /> : <p className="lf-legende">Touche un individu pour savoir pourquoi il est, ou n&apos;est pas, dans le concept.</p>}
        </div>
      )}
      {legende && <p className="lf-legende"><TexteSur t={legende} /></p>}
    </div>
  );
}
