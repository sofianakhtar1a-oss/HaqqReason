"use client";

import { useId, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, RotateCcw } from "lucide-react";
import type { ExercicesTemps, StructureCTL, TraceSaisie } from "@/lib/logique-formelle/contenu/types-temps";
import type { Verdict } from "@/lib/logique-formelle/exercices/corriger";
import {
  corrigerCTL,
  corrigerInstants,
  corrigerTrace,
  corrigerValideLTL,
  decrireTrace,
  ecrireTrace,
  expliquerCTL,
  expliquerTrace,
  instantsVrais,
  lignesPointFixe,
  lireCTL,
  lireLTL,
  nombrePositions,
  position,
  propositionsDe,
  validiteLTL,
  vraiLTL,
} from "@/lib/logique-formelle/exercices/temps";
import { atomes as atomesDe, comparerNoms } from "@/lib/logique-formelle/syntaxe/outils";
import { deplier, etatsOuCTL, traceCTL } from "@/lib/logique-formelle/semantique/temporelle";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { BoutonVerifier, Boutons } from "./Commandes";
import { Formule } from "./Formule";
import { Texte } from "./Texte";
import { Valeur } from "./Vues";

/*
 * Les logiques temporelles à l'écran : une trace « lasso » dessinée (les instants en ligne, ce qui y est vrai, la flèche
 * de retour de la boucle), une structure de transitions dessinée en graphe, un éditeur de trace, et les composants des
 * exercices (`trace`, `instants`, `valide-ltl`, `ctl`) et des blocs de cours (`trace`, `ctl`, `deplier`).
 */

const ensemble = (xs: string[]) => (xs.length === 0 ? "∅" : `{${xs.join(", ")}}`);
const CHIFFRES = "₀₁₂₃₄₅₆₇₈₉";
const indice = (k: number) => String(k).replace(/\d/g, (d) => CHIFFRES[Number(d)]);
const sansSymboles = (s: string) => s.replace(/[^A-Za-z0-9]/g, "");

/* ====================================================================================================
 * Le dessin d'une trace
 * ==================================================================================================== */

const LC = 62; // largeur d'une case
const EC = 20; // espace entre deux cases
const HC = 66; // hauteur d'une case
const X0 = 14;
const Y0 = 32;
const YR = Y0 + HC + 26; // la ligne horizontale de la flèche de retour
const HAUT = YR + 28;

export function TraceVue({
  trace,
  vraiEn,
  marques,
  choisi,
  onChoisir,
  titre,
  nomFormule,
}: {
  trace: TraceSaisie;
  /** Les instants où la formule choisie est vraie (pour les cocher et les colorer). */
  vraiEn?: Set<number> | null;
  /** Les instants touchés par l'élève. */
  marques?: Set<number>;
  choisi?: number | null;
  onChoisir?: (k: number) => void;
  titre?: string;
  nomFormule?: string;
}) {
  const id = `tr${sansSymboles(useId())}`;
  const n = trace.prefixe.length;
  const L = nombrePositions(trace);
  const largeur = X0 * 2 + L * LC + (L - 1) * EC;
  const x = (k: number) => X0 + k * (LC + EC);
  const xs = x(L - 1) + LC * (L - 1 === n ? 0.75 : 0.7);
  const xe = x(n) + LC * (L - 1 === n ? 0.25 : 0.3);
  const milieuBoucle = (x(n) + x(L - 1) + LC) / 2;
  const cases = Array.from({ length: L }, (_, k) => k);
  return (
    <figure className="lf-trace">
      {titre && <figcaption className="lf-structure-titre">{titre}</figcaption>}
      <div className="lf-trace-defil">
        <svg viewBox={`0 0 ${largeur} ${HAUT}`} width="100%" style={{ maxWidth: largeur, minWidth: Math.min(largeur, 440) }} role="img" aria-label={`Une trace de ${L} instants : ${decrireTrace(trace)}`}>
          <defs>
            <marker id={`${id}-f`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="lf-trace-pointe" />
            </marker>
          </defs>
          <rect className="lf-trace-boucle" x={x(n) - 8} y={Y0 - 26} width={x(L - 1) + LC - x(n) + 16} height={HC + 38} rx={14} />
          {cases.slice(0, -1).map((k) => (
            <line key={`a${k}`} className="lf-trace-lien" x1={x(k) + LC + 2} y1={Y0 + HC / 2} x2={x(k + 1) - 3} y2={Y0 + HC / 2} markerEnd={`url(#${id}-f)`} />
          ))}
          <path className="lf-trace-lien" d={`M ${xs} ${Y0 + HC} L ${xs} ${YR} L ${xe} ${YR} L ${xe} ${Y0 + HC + 3}`} fill="none" strokeLinejoin="round" markerEnd={`url(#${id}-f)`} />
          <text className="lf-trace-etiquette" x={milieuBoucle} y={HAUT - 7} textAnchor="middle">
            la boucle se répète sans fin
          </text>
          {n > 0 && (
            <text className="lf-trace-etiquette" x={(x(0) + x(n - 1) + LC) / 2} y={HAUT - 7} textAnchor="middle">
              préfixe
            </text>
          )}
          {cases.map((k) => {
            const ats = propositionsDe(trace, k);
            const vrai = vraiEn ? vraiEn.has(k) : null;
            const classe = `lf-trace-case${choisi === k ? " est-choisi" : ""}${marques?.has(k) ? " est-marque" : ""}${vrai === true ? " est-vrai" : vrai === false ? " est-faux" : ""}`;
            const lignes: string[] = [];
            for (let i = 0; i < ats.length; i += 2) lignes.push(ats.slice(i, i + 2).join(", "));
            if (lignes.length === 0) lignes.push("∅");
            const y0 = Y0 + HC / 2 - ((lignes.length - 1) * 8) + 5;
            const etat = `${vraiEn ? `, ${nomFormule ? `${nomFormule} ` : ""}${vrai ? "vraie" : "fausse"}` : ""}${marques?.has(k) ? ", choisi" : ""}`;
            const contenu = (
              <>
                <text className="lf-trace-index" x={x(k) + LC / 2} y={Y0 - 9} textAnchor="middle">
                  {k}
                </text>
                <rect className={classe} x={x(k)} y={Y0} width={LC} height={HC} rx={12} />
                {lignes.map((t, i) => (
                  <text key={i} className="lf-trace-atomes" x={x(k) + LC / 2} y={y0 + i * 16} textAnchor="middle">
                    {t}
                  </text>
                ))}
                {(vrai !== null || marques?.has(k)) && (
                  <g aria-hidden="true">
                    <circle className={`lf-trace-badge${vrai === false && !marques?.has(k) ? " est-faux" : ""}`} cx={x(k) + LC - 3} cy={Y0 + 3} r={9} />
                    <text className="lf-trace-badge-texte" x={x(k) + LC - 3} y={Y0 + 7.5} textAnchor="middle">
                      {marques?.has(k) || vrai ? "✓" : "✗"}
                    </text>
                  </g>
                )}
              </>
            );
            return onChoisir ? (
              <g
                key={k}
                role="button"
                tabIndex={0}
                className="lf-kripke-touche"
                aria-label={`Instant ${k} : ${ensemble(ats)} ${ats.length > 1 ? "vraies" : "vraie"}${etat}`}
                aria-pressed={marques ? marques.has(k) : undefined}
                onClick={() => onChoisir(k)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onChoisir(k);
                  }
                }}
              >
                {contenu}
              </g>
            ) : (
              <g key={k}>{contenu}</g>
            );
          })}
        </svg>
      </div>
      <p className="lf-visuellement-cache">
        {ecrireTrace(trace)}. {decrireTrace(trace)}.{" "}
        {cases.map((k) => `Instant ${k} : ${ensemble(propositionsDe(trace, k))}${vraiEn ? (vraiEn.has(k) ? `, ${nomFormule ?? "la formule"} vraie` : `, ${nomFormule ?? "la formule"} fausse`) : ""}.`).join(" ")}
      </p>
    </figure>
  );
}

/* ====================================================================================================
 * Le dessin d'une structure CTL
 * ==================================================================================================== */

function NomEtat({ s }: { s: string }) {
  const m = /^([A-Za-z]+)([0-9]+)$/.exec(s);
  if (!m) return <>{s}</>;
  return (
    <>
      {m[1]}
      <tspan dy="3" fontSize="0.75em">
        {m[2]}
      </tspan>
    </>
  );
}

function placer(n: number, larg: number, haut: number) {
  const cx = larg / 2;
  const cy = haut / 2;
  if (n === 1) return [{ x: cx, y: cy }];
  if (n === 2) return [{ x: larg * 0.27, y: cy }, { x: larg * 0.73, y: cy }];
  const R = Math.min(larg, haut) * 0.34;
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });
}

export function GrapheCTL({
  structure,
  vrais,
  marques,
  choisi,
  nouveaux,
  onChoisir,
  titre,
  nomFormule,
}: {
  structure: StructureCTL;
  /** Les états où la formule (ou l'ensemble Z courant) est vraie : cochés ✓ ou ✗. */
  vrais?: Set<string> | null;
  /** Les états touchés par l'élève. */
  marques?: Set<string>;
  choisi?: string | null;
  /** Les états qui viennent d'entrer dans l'ensemble (ou d'en sortir) à cette étape. */
  nouveaux?: Set<string>;
  onChoisir?: (s: string) => void;
  titre?: string;
  nomFormule?: string;
}) {
  const id = `g${sansSymboles(useId())}`;
  const etats = structure.etats;
  const L = 360;
  const H = etats.length <= 2 ? 180 : 300;
  const pos = placer(etats.length, L, H);
  const r = 22;
  const index = new Map(etats.map((e, i) => [e, i]));
  const presents = new Set(structure.transitions.map(([a, b]) => `${a}|${b}`));
  const etiquette = (e: string) => [...(structure.etiquettes[e] ?? [])].sort(comparerNoms);
  const initiaux = new Set(structure.initiaux ?? []);
  return (
    <figure className="lf-kripke lf-graphe">
      {titre && <figcaption className="lf-structure-titre">{titre}</figcaption>}
      <svg viewBox={`0 0 ${L} ${H}`} width="100%" style={{ maxWidth: L }} role="img" aria-label={`Une structure de ${etats.length} état${etats.length > 1 ? "s" : ""} et ${structure.transitions.length} transition${structure.transitions.length > 1 ? "s" : ""}`}>
        <defs>
          <marker id={`${id}-f`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" className="lf-trace-pointe" />
          </marker>
        </defs>
        {structure.transitions.map(([a, b], j) => {
          const i1 = index.get(a);
          const i2 = index.get(b);
          if (i1 === undefined || i2 === undefined) return null;
          const p = pos[i1];
          const q = pos[i2];
          if (i1 === i2) {
            const dx = p.x - L / 2 || 0.001;
            const dy = p.y - H / 2 || -1;
            const l = Math.hypot(dx, dy) || 1;
            const ux = dx / l;
            const uy = dy / l;
            const ox = p.x + ux * (r + 2);
            const oy = p.y + uy * (r + 2);
            const bx = p.x + ux * (r + 28);
            const by = p.y + uy * (r + 28);
            return <path key={j} className="lf-graphe-fleche" d={`M ${ox + uy * 8} ${oy - ux * 8} C ${bx + uy * 18} ${by - ux * 18}, ${bx - uy * 18} ${by + ux * 18}, ${ox - uy * 8} ${oy + ux * 8}`} markerEnd={`url(#${id}-f)`} />;
          }
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const l = Math.hypot(dx, dy);
          const ux = dx / l;
          const uy = dy / l;
          const courbe = presents.has(`${b}|${a}`) ? 14 : 0;
          const mx = (p.x + q.x) / 2 - uy * courbe;
          const my = (p.y + q.y) / 2 + ux * courbe;
          return <path key={j} className="lf-graphe-fleche" d={`M ${p.x + ux * (r + 1)} ${p.y + uy * (r + 1)} Q ${mx} ${my} ${q.x - ux * (r + 4)} ${q.y - uy * (r + 4)}`} markerEnd={`url(#${id}-f)`} />;
        })}
        {etats.map((e, i) => {
          const p = pos[i];
          const vrai = vrais ? vrais.has(e) : null;
          const classe = `lf-kripke-monde${choisi === e ? " est-choisi" : ""}${marques?.has(e) ? " est-marque" : ""}${vrai === true ? " est-vrai" : vrai === false ? " est-faux" : ""}${nouveaux?.has(e) ? " est-nouveau" : ""}`;
          const ats = etiquette(e);
          // L'entrée d'un état initial vient du côté opposé à la boucle éventuelle : on tourne la direction de 55°.
          const dx = p.x - L / 2 || -0.001;
          const dy = p.y - H / 2 || 0;
          const l = Math.hypot(dx, dy) || 1;
          const a = (55 * Math.PI) / 180;
          const ux = (dx / l) * Math.cos(a) - (dy / l) * Math.sin(a);
          const uy = (dx / l) * Math.sin(a) + (dy / l) * Math.cos(a);
          const afficheBadge = vrai !== null || marques?.has(e);
          const etat = `${initiaux.has(e) ? ", initial" : ""}${vrais ? `, ${nomFormule ? `${nomFormule} ` : ""}${vrai ? "vraie" : "fausse"}` : ""}${marques?.has(e) ? ", choisi" : ""}`;
          const contenu = (
            <>
              {initiaux.has(e) && <line className="lf-graphe-fleche est-initiale" x1={p.x + ux * (r + 26)} y1={p.y + uy * (r + 26)} x2={p.x + ux * (r + 3)} y2={p.y + uy * (r + 3)} markerEnd={`url(#${id}-f)`} />}
              <circle cx={p.x} cy={p.y} r={r} className={classe} />
              <text x={p.x} y={p.y + 4} textAnchor="middle" className="lf-kripke-nom">
                <NomEtat s={e} />
              </text>
              <text x={p.x} y={p.y + r + 16} textAnchor="middle" className="lf-kripke-atomes">
                {ats.length ? ats.join(", ") : "—"}
              </text>
              {afficheBadge && (
                <g aria-hidden="true">
                  <circle className={`lf-trace-badge${vrai === false && !marques?.has(e) ? " est-faux" : ""}`} cx={p.x + r - 2} cy={p.y - r + 2} r={9} />
                  <text className="lf-trace-badge-texte" x={p.x + r - 2} y={p.y - r + 6.5} textAnchor="middle">
                    {marques?.has(e) || vrai ? "✓" : "✗"}
                  </text>
                </g>
              )}
            </>
          );
          return onChoisir ? (
            <g
              key={e}
              role="button"
              tabIndex={0}
              className="lf-kripke-touche"
              aria-label={`État ${e}${etat}`}
              aria-pressed={marques ? marques.has(e) : undefined}
              onClick={() => onChoisir(e)}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  onChoisir(e);
                }
              }}
            >
              {contenu}
            </g>
          ) : (
            <g key={e}>{contenu}</g>
          );
        })}
      </svg>
      {initiaux.size > 0 && (
        <p className="lf-kripke-legende">
          <span className="lf-kripke-cle">
            <span className="lf-kripke-trait" style={{ borderColor: "var(--encre-douce)" }} aria-hidden="true" />
            flèche entrante : état initial
          </span>
        </p>
      )}
      <p className="lf-visuellement-cache">
        {structure.transitions.map(([a, b]) => `${a} vers ${b}`).join(", ") || "aucune transition"}. {etats.map((e) => `En ${e}, vrai : ${etiquette(e).join(", ") || "rien"}${initiaux.has(e) ? " (état initial)" : ""}${vrais ? (vrais.has(e) ? `, ${nomFormule ?? "formule"} vraie` : `, ${nomFormule ?? "formule"} fausse`) : ""}.`).join(" ")}
      </p>
    </figure>
  );
}

/* ====================================================================================================
 * L'éditeur de trace
 * ==================================================================================================== */

export function traceVide(): TraceSaisie {
  return { prefixe: [], boucle: [[]] };
}

function Pas({ nom, valeur, min, max, onChange, desactive }: { nom: string; valeur: number; min: number; max: number; onChange: (v: number) => void; desactive?: boolean }) {
  return (
    <div className="lf-structure-ligne">
      <span className="lf-structure-nom">{nom}</span>
      <span className="lf-pas">
        <button type="button" className="lf-bouton-rond" aria-label={`${nom} : un de moins`} disabled={desactive || valeur <= min} onClick={() => onChange(valeur - 1)}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <span aria-live="polite">{valeur}</span>
        <button type="button" className="lf-bouton-rond" aria-label={`${nom} : un de plus`} disabled={desactive || valeur >= max} onClick={() => onChange(valeur + 1)}>
          <Plus size={16} aria-hidden="true" />
        </button>
      </span>
    </div>
  );
}

export function EditeurTrace({ valeur, onChange, atomes, desactive, maxPrefixe = 4, maxBoucle = 4 }: { valeur: TraceSaisie; onChange: (t: TraceSaisie) => void; atomes: string[]; desactive?: boolean; maxPrefixe?: number; maxBoucle?: number }) {
  const n = valeur.prefixe.length;
  const m = valeur.boucle.length;
  const redimensionner = (liste: string[][], taille: number) => (taille <= liste.length ? liste.slice(0, taille) : [...liste, ...Array.from({ length: taille - liste.length }, () => [] as string[])]);
  const basculer = (k: number, p: string) => {
    const bascule = (s: string[]) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p].sort(comparerNoms));
    if (k < n) onChange({ ...valeur, prefixe: valeur.prefixe.map((s, i) => (i === k ? bascule(s) : s)) });
    else onChange({ ...valeur, boucle: valeur.boucle.map((s, i) => (i === k - n ? bascule(s) : s)) });
  };
  const L = n + m;
  return (
    <div className="lf-editeur-structure">
      <TraceVue trace={valeur} />
      <Pas nom="Instants avant la boucle" valeur={n} min={0} max={maxPrefixe} desactive={desactive} onChange={(v) => onChange({ ...valeur, prefixe: redimensionner(valeur.prefixe, v) })} />
      <Pas nom="Instants de la boucle" valeur={m} min={1} max={maxBoucle} desactive={desactive} onChange={(v) => onChange({ ...valeur, boucle: redimensionner(valeur.boucle, v) })} />
      {atomes.map((p) => (
        <div key={p} className="lf-structure-ligne">
          <span className="lf-structure-nom">
            <Formule f={p} l="ltl" /> vraie aux instants
          </span>
          <span className="lf-elements" role="group" aria-label={`Les instants où ${p} est vraie`}>
            {Array.from({ length: L }, (_, k) => {
              const oui = (k < n ? valeur.prefixe[k] : valeur.boucle[k - n]).includes(p);
              return (
                <button key={k} type="button" className={`lf-element ${oui ? "est-plein" : "est-vide"}`} aria-pressed={oui} aria-label={`${p} vraie à l'instant ${k}`} disabled={desactive} onClick={() => basculer(k, p)}>
                  {k}
                </button>
              );
            })}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ====================================================================================================
 * Les réponses aux exercices
 * ==================================================================================================== */

type Props<T extends ExercicesTemps["type"]> = { e: Extract<ExercicesTemps, { type: T }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean };

const LegendeTrace = () => <p className="lf-legende">Les instants sont numérotés 0, 1, 2… Après le dernier instant, la flèche ramène au début de la boucle (cadre en pointillés) : la trace ne s&apos;arrête jamais.</p>;

export function ReponseTrace({ e, onVerdict, verrouille }: Props<"trace">) {
  const instant = e.instant ?? 0;
  const p = position(e.trace, instant);
  return (
    <>
      <TraceVue trace={e.trace} choisi={p} />
      <LegendeTrace />
      <p className="lf-p">
        À l&apos;instant <strong>{instant}</strong>
        {instant === 0 ? " (le début de la trace)" : instant !== p ? ` (le même que l'instant ${p}, puisque la boucle se répète)` : ""}, que vaut <Formule f={e.formule} l="ltl" /> ?
      </p>
      <Boutons
        verrouille={verrouille}
        choix={[
          { t: "Vraie", f: () => onVerdict(corrigerTrace(e.trace, e.formule, instant, true)) },
          { t: "Fausse", f: () => onVerdict(corrigerTrace(e.trace, e.formule, instant, false)) },
        ]}
      />
    </>
  );
}

export function ReponseInstants({ e, onVerdict, verrouille }: Props<"instants">) {
  const [choisis, setChoisis] = useState<Set<number>>(new Set());
  const basculer = (k: number) => {
    const s = new Set(choisis);
    if (s.has(k)) s.delete(k);
    else s.add(k);
    setChoisis(s);
  };
  return (
    <>
      <p className="lf-p">
        Touche les instants où <Formule f={e.formule} l="ltl" /> est vraie.
      </p>
      <TraceVue trace={e.trace} marques={choisis} onChoisir={verrouille ? undefined : basculer} />
      <LegendeTrace />
      <p className="lf-legende">{choisis.size === 0 ? "Aucun instant choisi : si tu valides ainsi, tu dis qu'elle n'est vraie à aucun instant." : `Choisis : ${[...choisis].sort((a, b) => a - b).join(", ")}.`}</p>
      {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerInstants(e.trace, e.formule, choisis))} />}
    </>
  );
}

export function ReponseValideLtl({ e, onVerdict, verrouille }: Props<"valide-ltl">) {
  const asts = useMemo(() => [...(e.premisses ?? []), e.formule].map(lireLTL), [e.premisses, e.formule]);
  const lesAtomes = useMemo(() => atomesDe(...asts), [asts]);
  const [trace, setTrace] = useState<TraceSaisie>(traceVide);
  const [non, setNon] = useState(false);
  return (
    <>
      <p className="lf-formule-bloc">
        {e.premisses?.length ? (
          <>
            {e.premisses.map((p, i) => (
              <span key={i}>
                {i > 0 && ", "}
                <Formule f={p} l="ltl" />
              </span>
            ))}{" "}
            <span className="lf-meta">⊨ </span>
          </>
        ) : null}
        <Formule f={e.formule} l="ltl" />
      </p>
      <p className="lf-legende">{e.premisses?.length ? "Chaque trace qui rend vraies les prémisses à l'instant 0 rend-elle vraie la conclusion à l'instant 0 ?" : "Cette formule est-elle vraie à l'instant 0 de toute trace ?"}</p>
      {!non ? (
        <Boutons verrouille={verrouille} choix={[{ t: "Valide", f: () => onVerdict(corrigerValideLTL(e.formule, { valide: true }, e.premisses)) }, { t: "Pas valide", f: () => setNon(true) }]} />
      ) : (
        <>
          <p className="lf-p">Construis une trace qui la réfute : {e.premisses?.length ? "les prémisses sont vraies et la conclusion fausse à l'instant 0" : "la formule est fausse à l'instant 0"}.</p>
          <EditeurTrace valeur={trace} onChange={setTrace} atomes={lesAtomes} desactive={verrouille} />
          <ul className="lf-valeurs-direct" aria-live="polite" aria-label="La valeur de chaque formule à l'instant 0">
            {asts.map((f, i) => {
              let v: boolean | null = null;
              try {
                v = vraiLTL(trace, 0, f);
              } catch {
                v = null;
              }
              return (
                <li key={i}>
                  <Formule f={f} l="ltl" /> à l&apos;instant 0 : {v === null ? "—" : <Valeur v={v} />}
                </li>
              );
            })}
          </ul>
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerValideLTL(e.formule, { valide: false, trace }, e.premisses))} />}
        </>
      )}
    </>
  );
}

export function ReponseCtl({ e, onVerdict, verrouille }: Props<"ctl">) {
  const [choisis, setChoisis] = useState<Set<string>>(new Set());
  const basculer = (s: string) => {
    const x = new Set(choisis);
    if (x.has(s)) x.delete(s);
    else x.add(s);
    setChoisis(x);
  };
  return (
    <>
      <p className="lf-p">
        Touche les états où <Formule f={e.formule} l="ctl" /> est vraie.
      </p>
      <GrapheCTL structure={e.structure} marques={choisis} onChoisir={verrouille ? undefined : basculer} />
      <p className="lf-legende">{choisis.size === 0 ? "Aucun état choisi : si tu valides ainsi, tu dis qu'elle n'est vraie en aucun état." : `Choisis : ${e.structure.etats.filter((s) => choisis.has(s)).join(", ")}.`}</p>
      {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerCTL(e.structure, e.formule, choisis))} />}
    </>
  );
}

/* ====================================================================================================
 * Les solutions
 * ==================================================================================================== */

const TYPES = new Set(["trace", "instants", "valide-ltl", "ctl"]);
const estTemps = (e: { type: string }): e is ExercicesTemps => TYPES.has(e.type);

/** Les solutions des exercices sur les logiques temporelles (null pour les autres). */
export function SolutionTemps({ e }: { e: { type: string }; l?: LangageId }) {
  if (!estTemps(e)) return null;
  switch (e.type) {
    case "trace": {
      const phi = lireLTL(e.formule);
      return (
        <>
          <TraceVue trace={e.trace} choisi={position(e.trace, e.instant ?? 0)} vraiEn={new Set(instantsVrais(e.trace, phi))} nomFormule={e.formule} />
          <ul className="lf-pourquoi">
            {expliquerTrace(e.trace, position(e.trace, e.instant ?? 0), phi).map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </>
      );
    }
    case "instants": {
      const phi = lireLTL(e.formule);
      const vrais = instantsVrais(e.trace, phi);
      return (
        <>
          <TraceVue trace={e.trace} vraiEn={new Set(vrais)} nomFormule={e.formule} />
          <p className="lf-p">{vrais.length ? `Vraie ${vrais.length > 1 ? "aux instants" : "à l'instant"} ${vrais.join(", ")}.` : "Vraie à aucun instant."}</p>
        </>
      );
    }
    case "valide-ltl": {
      const r = validiteLTL(e.formule, e.premisses);
      if (r.valide === null) return null;
      if (r.valide) return <p className="lf-p">C&apos;est valide : la négation de la conclusion, jointe aux prémisses, n&apos;a aucun modèle. Aucune trace ne la réfute.</p>;
      const ce = r.contreExemple!;
      return (
        <>
          <p className="lf-p">Ce n&apos;est pas valide. Une trace qui la réfute :</p>
          <TraceVue trace={ce} />
          <ul className="lf-pourquoi">
            {expliquerTrace(ce, 0, lireLTL(e.formule), 2).map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </>
      );
    }
    case "ctl": {
      const phi = lireCTL(e.formule);
      const vrais = new Set(etatsOuCTL(e.structure, phi));
      const point = lignesPointFixe(e.structure, phi);
      const lignes = point.length ? point : e.structure.etats.slice(0, 3).flatMap((s) => expliquerCTL(e.structure, s, phi, 2));
      return (
        <>
          <GrapheCTL structure={e.structure} vrais={vrais} nomFormule={e.formule} />
          <p className="lf-p">{vrais.size ? `Vraie en ${e.structure.etats.filter((s) => vrais.has(s)).join(", ")}.` : "Vraie en aucun état."}</p>
          <ul className="lf-pourquoi">
            {lignes.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </>
      );
    }
  }
}

/* ====================================================================================================
 * Les blocs de cours
 * ==================================================================================================== */

function useFormule(sources: string[], choisie: number, lire: (s: string) => ReturnType<typeof lireLTL>) {
  return useMemo(() => {
    try {
      return lire(sources[choisie] ?? "");
    } catch {
      return null;
    }
  }, [sources, choisie, lire]);
}

function ChoixFormule({ formules, choisie, onChoisir, l }: { formules: string[]; choisie: number; onChoisir: (i: number) => void; l: LangageId }) {
  return (
    <div className="lf-choix-formules" role="radiogroup" aria-label="La formule à évaluer">
      {formules.map((f, i) => (
        <button key={i} type="button" role="radio" aria-checked={i === choisie} className="lf-choix-formule" onClick={() => onChoisir(i)}>
          <Formule f={f} l={l} />
        </button>
      ))}
    </div>
  );
}

/** Le bloc `trace` : une trace dessinée ; avec des formules, les instants où chacune est vraie, et pourquoi. */
export function ExplorateurTrace({ trace, formules = [], titre, legende, l }: { trace: TraceSaisie; formules?: string[]; titre?: string; legende?: string; l?: LangageId }) {
  const [choisie, setChoisie] = useState(0);
  const [instant, setInstant] = useState(0);
  const phi = useFormule(formules, choisie, lireLTL);
  const vrais = useMemo(() => (phi ? new Set(instantsVrais(trace, phi)) : null), [phi, trace]);
  const pourquoi = useMemo(() => (phi ? expliquerTrace(trace, instant, phi) : []), [phi, trace, instant]);
  const L = nombrePositions(trace);
  return (
    <div className="lf-evaluateur-po">
      <TraceVue trace={trace} titre={titre} choisi={phi ? instant : null} vraiEn={vrais} onChoisir={phi ? setInstant : undefined} nomFormule={formules[choisie]} />
      {formules.length > 0 && <ChoixFormule formules={formules} choisie={choisie} onChoisir={setChoisie} l="ltl" />}
      {phi && vrais && (
        <div className="lf-evaluation" aria-live="polite">
          <ul className="lf-corps-valeurs" aria-label="La valeur de la formule à chaque instant">
            {Array.from({ length: L }, (_, k) => (
              <li key={k}>
                <span>instant {k}</span>
                <Valeur v={vrais.has(k)} />
              </li>
            ))}
          </ul>
          <ul className="lf-pourquoi">
            {pourquoi.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          <p className="lf-legende">Touche un instant pour savoir pourquoi la formule y est vraie ou fausse.</p>
        </div>
      )}
      {!phi && <LegendeTrace />}
      {legende && (
        <p className="lf-legende">
          <Texte t={legende} l={l ?? "ltl"} />
        </p>
      )}
    </div>
  );
}

type Etape = { calcul: number; k: number };

/** Le bloc `ctl` : une structure dessinée ; avec des formules, les états où chacune est vraie et le calcul de point fixe, pas à pas. */
export function ExplorateurCTL({ structure, formules = [], titre, legende, l }: { structure: StructureCTL; formules?: string[]; titre?: string; legende?: string; l?: LangageId }) {
  const [choisie, setChoisie] = useState(0);
  return (
    <div className="lf-evaluateur-po">
      <ExplorateurCTLFormule key={choisie} structure={structure} formules={formules} choisie={choisie} onFormule={setChoisie} titre={titre} />
      {legende && (
        <p className="lf-legende">
          <Texte t={legende} l={l ?? "ctl"} />
        </p>
      )}
    </div>
  );
}

function ExplorateurCTLFormule({ structure, formules, choisie, onFormule, titre }: { structure: StructureCTL; formules: string[]; choisie: number; onFormule: (i: number) => void; titre?: string }) {
  const phi = useFormule(formules, choisie, lireCTL);
  const calcul = useMemo(() => (phi ? traceCTL(structure, phi) : null), [phi, structure]);
  const etapes = useMemo(() => {
    const s: Etape[] = [];
    calcul?.calculs.forEach((c, i) => c.iterations.forEach((_, k) => s.push({ calcul: i, k })));
    return s;
  }, [calcul]);
  const [pas, setPas] = useState(0);
  const [etat, setEtat] = useState<string | null>(null);
  const vrais = useMemo(() => new Set(calcul?.etats ?? []), [calcul]);
  const fini = pas >= etapes.length;
  const etape = fini ? null : etapes[pas];
  const c = etape ? calcul!.calculs[etape.calcul] : null;
  const Z = c && etape ? new Set(c.iterations[etape.k]) : null;
  const Zavant = c && etape && etape.k > 0 ? new Set(c.iterations[etape.k - 1]) : null;
  const nouveaux = Z && Zavant ? new Set(structure.etats.filter((s) => Z.has(s) !== Zavant.has(s))) : undefined;
  const dernier = c && etape ? etape.k === c.iterations.length - 1 : false;
  const grand = c?.sorte === "plus grand point fixe";
  const explication = useMemo(() => (phi && etat && fini ? expliquerCTL(structure, etat, phi) : []), [phi, etat, fini, structure]);
  return (
    <>
      <GrapheCTL
        structure={structure}
        titre={titre}
        vrais={fini ? (phi ? vrais : null) : Z}
        choisi={fini ? etat : null}
        nouveaux={nouveaux}
        onChoisir={fini && phi ? setEtat : undefined}
        nomFormule={fini ? formules[choisie] : c ? `${c.formule} (Z${indice(etape!.k)})` : undefined}
      />
      {formules.length > 0 && <ChoixFormule formules={formules} choisie={choisie} onChoisir={onFormule} l="ctl" />}
      {phi && calcul && (
        <div className="lf-evaluation" aria-live="polite">
          {c && etape ? (
            <div className="lf-temps-etape">
              <p className="lf-temps-etape-titre">
                Étape {pas + 1} sur {etapes.length} — <Formule f={c.formule} l="ctl" />
              </p>
              <p className="lf-legende">
                {c.methode} : {c.sorte}, on part {grand ? "de tous les états" : "de rien"}.
              </p>
              <p className="lf-p">
                <strong>
                  Z{indice(etape.k)} = {ensemble(c.iterations[etape.k])}
                </strong>
                {etape.k === 0
                  ? grand
                    ? " : au départ, tous les états sont candidats ; on retire ceux qui ne tiennent pas."
                    : " : au départ, aucun état n'est encore acquis ; on en ajoute à chaque tour."
                  : ` : ${grand ? "sortis" : "entrés"} à ce tour : ${ensemble(structure.etats.filter((s) => nouveaux?.has(s)))}.`}
                {dernier ? ` Au tour suivant, plus rien ne change : le point fixe est atteint.` : ""}
                {dernier && c.formule !== formules[choisie] ? ` Le résultat de cette sous-formule est ${ensemble(c.resultat)}.` : ""}
              </p>
              <div className="lf-actions">
                <button type="button" className="lf-bouton" onClick={() => setPas(pas - 1)} disabled={pas === 0}>
                  <ChevronLeft size={16} aria-hidden="true" /> Étape précédente
                </button>
                <button type="button" className="lf-bouton est-principal" onClick={() => setPas(pas + 1)}>
                  {pas === etapes.length - 1 ? "Voir le résultat" : "Étape suivante"} <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <ul className="lf-corps-valeurs" aria-label="La valeur de la formule dans chaque état">
                {structure.etats.map((s) => (
                  <li key={s}>
                    <span>{s}</span>
                    <Valeur v={vrais.has(s)} />
                  </li>
                ))}
              </ul>
              {etapes.length === 0 && <p className="lf-legende">Cette formule se calcule directement, sans point fixe : on lit l&apos;étiquette, ou on regarde les successeurs.</p>}
              {etat ? (
                <ul className="lf-pourquoi">
                  {explication.map((x, i) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              ) : (
                <p className="lf-legende">Touche un état pour savoir pourquoi la formule y est vraie ou fausse.</p>
              )}
              {etapes.length > 0 && (
                <div className="lf-actions">
                  <button type="button" className="lf-bouton" onClick={() => setPas(0)}>
                    <RotateCcw size={16} aria-hidden="true" /> Revoir le calcul depuis le début
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}

/** Le bloc `deplier` : la trace lasso dépliée sur n instants, pour voir qu'elle est infinie. */
export function DeplierVue({ trace, n, titre, legende, l }: { trace: TraceSaisie; n?: number; titre?: string; legende?: string; l?: LangageId }) {
  const n0 = trace.prefixe.length;
  const m = trace.boucle.length;
  const [nb, setNb] = useState(Math.max(1, Math.min(40, n ?? n0 + 3 * m)));
  const instants = useMemo(() => deplier(trace, nb), [trace, nb]);
  const lointain = 100;
  return (
    <figure className="lf-depli">
      {titre && <figcaption className="lf-structure-titre">{titre}</figcaption>}
      <TraceVue trace={trace} />
      <Pas nom="Instants dépliés" valeur={nb} min={1} max={40} onChange={setNb} />
      <ol className="lf-depli-liste" aria-label={`La trace dépliée sur ${nb} instants`}>
        {instants.map((s, i) => {
          const p = position(trace, i);
          const tour = i < n0 ? 0 : Math.floor((i - n0) / m) + 1;
          return (
            <li key={i} className={`lf-depli-case ${tour === 0 ? "est-prefixe" : tour % 2 === 1 ? "est-tour-impair" : "est-tour-pair"}`}>
              <span className="lf-depli-index">{i}</span>
              <span className="lf-depli-atomes">{s.length ? s.join(", ") : "∅"}</span>
              <span className="lf-depli-source">{tour === 0 ? "préfixe" : `tour ${tour}${p !== i ? ` · = ${p}` : ""}`}</span>
            </li>
          );
        })}
        <li className="lf-depli-suite" aria-label="et ainsi de suite, sans fin">
          <span aria-hidden="true">…</span>
          <span className="lf-depli-source">sans fin</span>
        </li>
      </ol>
      <p className="lf-legende">
        Chaque tour de boucle recopie les mêmes {m} instant{m > 1 ? "s" : ""}. L&apos;instant {lointain}, par exemple, est le même que l&apos;instant {position(trace, lointain)}{lointain >= n0 ? ` (${lointain} − ${n0} = ${lointain - n0}, et ${lointain - n0} modulo ${m} donne ${(lointain - n0) % m}, d'où l'instant ${n0} + ${(lointain - n0) % m})` : ""}.
      </p>
      {legende && (
        <p className="lf-legende">
          <Texte t={legende} l={l ?? "ltl"} />
        </p>
      )}
    </figure>
  );
}
