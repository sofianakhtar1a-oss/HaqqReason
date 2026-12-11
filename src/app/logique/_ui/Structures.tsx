"use client";

import { TexteSur } from "./Texte";
import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { expliquerSatisfaction, signatureDe, type StructureSaisie, valeursDuCorps, versStructure } from "@/lib/logique-formelle/exercices/premier-ordre";
import { analyser } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { Chemin, Formule as FormuleAST } from "@/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { occurrencesVariables, quantificateurAu } from "@/lib/logique-formelle/syntaxe/liaisons";
import { HorsStructure, satisfait, type Structure } from "@/lib/logique-formelle/semantique/premier-ordre";
import { Formule } from "./Formule";
import { Valeur } from "./Vues";

/*
 * Le premier ordre à l'écran : une structure dessinée (domaine, constantes, extensions, fonctions), un éditeur de
 * structures pour construire un contre-modèle au doigt, un évaluateur qui explique la valeur d'une formule, et le
 * schéma des liaisons (quel quantificateur lie quelle variable).
 */

const n2 = (u: string) => u.split(",");

/** Une relation binaire en petit graphe : les éléments en cercle, une flèche par couple. */
function Graphe({ domaine, couples, nom }: { domaine: string[]; couples: string[][]; nom: string }) {
  const n = domaine.length;
  const R = n <= 2 ? 34 : 44;
  const taille = 2 * R + 44;
  const c = taille / 2;
  const pos = (i: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return n === 1 ? { x: c, y: c } : { x: c + R * Math.cos(a), y: c + R * Math.sin(a) };
  };
  const id = `fl-${nom.replace(/[^A-Za-z0-9]/g, "")}-${n}`;
  return (
    <svg className="lf-graphe" viewBox={`0 0 ${taille} ${taille}`} width={taille} height={taille} role="img" aria-label={`La relation ${nom} en graphe`}>
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
        </marker>
      </defs>
      {couples.map(([a, b], k) => {
        const i = domaine.indexOf(a);
        const j = domaine.indexOf(b);
        if (i < 0 || j < 0) return null;
        const p = pos(i);
        const q = pos(j);
        if (i === j) {
          // Une boucle au-dessus de l'élément, tournée vers l'extérieur.
          const dx = p.x - c || 0;
          const dy = p.y - c || -1;
          const l = Math.hypot(dx, dy) || 1;
          const ux = dx / l;
          const uy = dy / l;
          const bx = p.x + ux * 24;
          const by = p.y + uy * 24;
          return <path key={k} d={`M ${p.x + uy * 7 + ux * 9} ${p.y - ux * 7 + uy * 9} C ${bx + uy * 14} ${by - ux * 14}, ${bx - uy * 14} ${by + ux * 14}, ${p.x - uy * 7 + ux * 9} ${p.y + ux * 7 + uy * 9}`} fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd={`url(#${id})`} />;
        }
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        const l = Math.hypot(dx, dy);
        const ux = dx / l;
        const uy = dy / l;
        // Une légère courbe, pour que R(a, b) et R(b, a) ne se superposent pas.
        const mx = (p.x + q.x) / 2 - uy * 8;
        const my = (p.y + q.y) / 2 + ux * 8;
        return <path key={k} d={`M ${p.x + ux * 11} ${p.y + uy * 11} Q ${mx} ${my} ${q.x - ux * 12} ${q.y - uy * 12}`} fill="none" stroke="currentColor" strokeWidth="1.4" markerEnd={`url(#${id})`} />;
      })}
      {domaine.map((d, i) => {
        const p = pos(i);
        return (
          <g key={d}>
            <circle cx={p.x} cy={p.y} r="10" className="lf-graphe-noeud" />
            <text x={p.x} y={p.y + 4} textAnchor="middle" className="lf-graphe-texte">
              {d}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Une structure dessinée. */
export function StructureVue({ structure, titre, legende }: { structure: StructureSaisie; titre?: string; legende?: string }) {
  const M = useMemo(() => versStructure(structure), [structure]);
  const constantes = Object.entries(M.constantes);
  const predicats = Object.entries(structure.predicats ?? {});
  const fonctions = Object.entries(M.fonctions);
  return (
    <figure className="lf-structure">
      {titre && <figcaption className="lf-structure-titre"><TexteSur t={titre} l="po" /></figcaption>}
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Domaine</span>
        <span className="lf-elements">
          {M.domaine.map((d) => (
            <span key={d} className="lf-element est-plein">
              {d}
            </span>
          ))}
        </span>
      </div>
      {constantes.length > 0 && (
        <div className="lf-structure-ligne">
          <span className="lf-structure-nom">Constantes</span>
          <span className="lf-constantes">
            {constantes.map(([c, d]) => (
              <span key={c}>
                <Formule f={c} l="po" /> désigne <strong>{d}</strong>
              </span>
            ))}
          </span>
        </div>
      )}
      {predicats.map(([p, ext]) => {
        const arite = ext.length === 0 ? (M.predicats[p]?.size ?? 0) : Array.isArray(ext[0]) ? ext[0].length : 1;
        const membres = new Set(ext.map((u) => (Array.isArray(u) ? u.join(",") : u)));
        if (arite === 1 || (arite === 0 && ext.length === 0))
          return (
            <div key={p} className="lf-structure-ligne">
              <span className="lf-structure-nom">
                <Formule f={p} l="po" />
              </span>
              <span className="lf-elements" aria-label={`${p} = {${[...membres].join(", ")}}`}>
                {M.domaine.map((d) => (
                  <span key={d} className={`lf-element ${membres.has(d) ? "est-plein" : "est-vide"}`} aria-hidden="true">
                    {d}
                  </span>
                ))}
              </span>
            </div>
          );
        const couples = [...membres].map(n2);
        return (
          <div key={p} className="lf-structure-ligne">
            <span className="lf-structure-nom">
              <Formule f={p} l="po" />
            </span>
            <span className="lf-relation">
              {arite === 2 && <Graphe domaine={M.domaine} couples={couples} nom={p} />}
              <span className="lf-relation-liste">{couples.length ? `{${couples.map((u) => `(${u.join(", ")})`).join(", ")}}` : "∅ (vide)"}</span>
            </span>
          </div>
        );
      })}
      {fonctions.map(([g, table]) => (
        <div key={g} className="lf-structure-ligne">
          <span className="lf-structure-nom">
            <Formule f={g} l="po" />
          </span>
          <span className="lf-constantes">
            {Object.entries(table).map(([args, v]) => (
              <span key={args}>
                {g}({args.replace(/,/g, ", ")}) = <strong>{v}</strong>
              </span>
            ))}
          </span>
        </div>
      ))}
      {legende && <p className="lf-legende"><TexteSur t={legende} l="po" /></p>}
    </figure>
  );
}

/* ---------- L'éditeur de structures ---------- */

export type SignatureStructure = ReturnType<typeof signatureDe>;

export function structureVide(sig: SignatureStructure, taille = 2): Structure {
  const domaine = Array.from({ length: taille }, (_, i) => String(i + 1));
  const constantes: Record<string, string> = {};
  for (const c of sig.constantes) constantes[c] = "1";
  const predicats: Record<string, Set<string>> = {};
  for (const [p] of sig.predicats) predicats[p] = new Set();
  const fonctions: Record<string, Record<string, string>> = {};
  for (const [g, n] of sig.fonctions) {
    fonctions[g] = {};
    for (const u of tuples(domaine, n)) fonctions[g][u.join(",")] = "1";
  }
  return { domaine, constantes, predicats, fonctions };
}

function tuples(domaine: string[], n: number): string[][] {
  let sortie: string[][] = [[]];
  for (let i = 0; i < n; i++) sortie = sortie.flatMap((u) => domaine.map((d) => [...u, d]));
  return sortie;
}

/** Changer la taille du domaine en gardant ce qui reste valable. */
function redimensionner(M: Structure, sig: SignatureStructure, taille: number): Structure {
  const domaine = Array.from({ length: taille }, (_, i) => String(i + 1));
  const dedans = (u: string) => u === "" || u.split(",").every((x) => domaine.includes(x));
  const constantes: Record<string, string> = {};
  for (const c of sig.constantes) constantes[c] = domaine.includes(M.constantes[c]) ? M.constantes[c] : "1";
  const predicats: Record<string, Set<string>> = {};
  for (const [p] of sig.predicats) predicats[p] = new Set([...(M.predicats[p] ?? [])].filter(dedans));
  const fonctions: Record<string, Record<string, string>> = {};
  for (const [g, n] of sig.fonctions) {
    fonctions[g] = {};
    for (const u of tuples(domaine, n)) {
      const v = M.fonctions[g]?.[u.join(",")];
      fonctions[g][u.join(",")] = v && domaine.includes(v) ? v : "1";
    }
  }
  return { domaine, constantes, predicats, fonctions };
}

function Segments({ valeurs, valeur, onChange, desactive, etiquette }: { valeurs: string[]; valeur: string; onChange: (v: string) => void; desactive?: boolean; etiquette: string }) {
  return (
    <span className="lf-segments" role="radiogroup" aria-label={etiquette}>
      {valeurs.map((v) => (
        <button key={v} type="button" role="radio" aria-checked={v === valeur} className="lf-segment" disabled={desactive} onClick={() => onChange(v)}>
          {v}
        </button>
      ))}
    </span>
  );
}

export function EditeurStructure({ signature: sig, valeur: M, onChange, tailleMax = 4, desactive }: { signature: SignatureStructure; valeur: Structure; onChange: (M: Structure) => void; tailleMax?: number; desactive?: boolean }) {
  const n = M.domaine.length;
  const basculer = (p: string, u: string) => {
    const ext = new Set(M.predicats[p] ?? []);
    if (ext.has(u)) ext.delete(u);
    else ext.add(u);
    onChange({ ...M, predicats: { ...M.predicats, [p]: ext } });
  };
  return (
    <div className="lf-editeur-structure">
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Domaine</span>
        <span className="lf-pas">
          <button type="button" className="lf-bouton-rond" aria-label="Un élément de moins" disabled={desactive || n <= 1} onClick={() => onChange(redimensionner(M, sig, n - 1))}>
            <Minus size={16} aria-hidden="true" />
          </button>
          <span className="lf-elements" aria-live="polite" aria-label={`Domaine : ${M.domaine.join(", ")}`}>
            {M.domaine.map((d) => (
              <span key={d} className="lf-element est-plein">
                {d}
              </span>
            ))}
          </span>
          <button type="button" className="lf-bouton-rond" aria-label="Un élément de plus" disabled={desactive || n >= tailleMax} onClick={() => onChange(redimensionner(M, sig, n + 1))}>
            <Plus size={16} aria-hidden="true" />
          </button>
        </span>
      </div>
      {sig.constantes.map((c) => (
        <div key={c} className="lf-structure-ligne">
          <span className="lf-structure-nom">
            <Formule f={c} l="po" /> désigne
          </span>
          <Segments etiquette={`L'élément que désigne ${c}`} valeurs={M.domaine} valeur={M.constantes[c]} desactive={desactive} onChange={(v) => onChange({ ...M, constantes: { ...M.constantes, [c]: v } })} />
        </div>
      ))}
      {sig.predicats.map(([p, arite]) => (
        <div key={p} className="lf-structure-ligne">
          <span className="lf-structure-nom">
            <Formule f={p} l="po" />
          </span>
          {arite === 0 ? (
            <button type="button" className="lf-interrupteur" aria-pressed={M.predicats[p]?.has("")} disabled={desactive} onClick={() => basculer(p, "")}>
              <span className="lf-pastille" data-val={M.predicats[p]?.has("") ? "V" : "F"}>
                {M.predicats[p]?.has("") ? "V" : "F"}
              </span>
            </button>
          ) : arite === 1 ? (
            <span className="lf-elements" role="group" aria-label={`Les éléments qui ont la propriété ${p}`}>
              {M.domaine.map((d) => (
                <button key={d} type="button" className={`lf-element ${M.predicats[p]?.has(d) ? "est-plein" : "est-vide"}`} aria-pressed={M.predicats[p]?.has(d)} aria-label={`${d} dans ${p}`} disabled={desactive} onClick={() => basculer(p, d)}>
                  {d}
                </button>
              ))}
            </span>
          ) : arite === 2 ? (
            <span className="lf-relation">
              <table className="lf-grille" aria-label={`La relation ${p} : la ligne x et la colonne y sont reliées si ${p}(x, y)`}>
                <thead>
                  <tr>
                    <th scope="col" aria-label="x \\ y">
                      <span aria-hidden="true">x\y</span>
                    </th>
                    {M.domaine.map((d) => (
                      <th key={d} scope="col">
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {M.domaine.map((a) => (
                    <tr key={a}>
                      <th scope="row">{a}</th>
                      {M.domaine.map((b) => {
                        const u = `${a},${b}`;
                        const oui = M.predicats[p]?.has(u);
                        return (
                          <td key={b}>
                            <button type="button" className={`lf-grille-case ${oui ? "est-plein" : ""}`} aria-pressed={oui} aria-label={`${p}(${a}, ${b})`} disabled={desactive} onClick={() => basculer(p, u)}>
                              {oui ? "●" : ""}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              <Graphe domaine={M.domaine} couples={[...(M.predicats[p] ?? [])].map(n2)} nom={p} />
            </span>
          ) : (
            <span className="lf-elements">
              {tuples(M.domaine, arite).map((u) => {
                const k = u.join(",");
                const oui = M.predicats[p]?.has(k);
                return (
                  <button key={k} type="button" className={`lf-element ${oui ? "est-plein" : "est-vide"}`} aria-pressed={oui} disabled={desactive} onClick={() => basculer(p, k)}>
                    ({u.join(", ")})
                  </button>
                );
              })}
            </span>
          )}
        </div>
      ))}
      {sig.fonctions.map(([g, arite]) => (
        <div key={g} className="lf-structure-ligne">
          <span className="lf-structure-nom">
            <Formule f={g} l="po" />
          </span>
          <span className="lf-constantes">
            {tuples(M.domaine, arite).map((u) => {
              const k = u.join(",");
              return (
                <span key={k} className="lf-fonction-ligne">
                  {g}({u.join(", ")}) ={" "}
                  <Segments etiquette={`La valeur de ${g}(${u.join(", ")})`} valeurs={M.domaine} valeur={M.fonctions[g]?.[k] ?? "1"} desactive={desactive} onChange={(v) => onChange({ ...M, fonctions: { ...M.fonctions, [g]: { ...M.fonctions[g], [k]: v } } })} />
                </span>
              );
            })}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- L'évaluateur du premier ordre ---------- */

export function EvaluateurPO({ structure, formules, l = "po", legende }: { structure: StructureSaisie; formules: string[]; l?: LangageId; legende?: string }) {
  const [choisie, setChoisie] = useState(0);
  const M = useMemo(() => versStructure(structure), [structure]);
  const phi = useMemo(() => {
    const r = analyser(formules[choisie], l);
    return r.ok ? r.valeur : null;
  }, [formules, choisie, l]);
  const resultat = useMemo(() => {
    if (!phi) return null;
    try {
      return { v: satisfait(phi, M), pourquoi: expliquerSatisfaction(phi, M), corps: phi.t === "quant" ? valeursDuCorps(phi, M) : null };
    } catch (x) {
      if (x instanceof HorsStructure) return { erreur: x.message };
      throw x;
    }
  }, [phi, M]);
  return (
    <div className="lf-evaluateur-po">
      <StructureVue structure={structure} />
      <div className="lf-choix-formules" role="radiogroup" aria-label="La formule à évaluer">
        {formules.map((f, i) => (
          <button key={i} type="button" role="radio" aria-checked={i === choisie} className="lf-choix-formule" onClick={() => setChoisie(i)}>
            <Formule f={f} l={l} />
          </button>
        ))}
      </div>
      {resultat && "erreur" in resultat && <p className="lf-rem">{resultat.erreur}</p>}
      {resultat && !("erreur" in resultat) && phi && (
        <div className="lf-evaluation" aria-live="polite">
          <p className="lf-evaluation-tete">
            <Formule f={phi} l={l} /> <span aria-hidden="true">:</span> <Valeur v={resultat.v} />
          </p>
          {resultat.corps && phi.t === "quant" && (
            <ul className="lf-corps-valeurs" aria-label={`La valeur de ${formules[choisie]} élément par élément`}>
              {resultat.corps.map(({ element, vraie }) => (
                <li key={element}>
                  <span>
                    {phi.v} = {element}
                  </span>
                  <Valeur v={vraie} />
                </li>
              ))}
            </ul>
          )}
          <ul className="lf-pourquoi">
            {resultat.pourquoi.map((x, i) => (
              <li key={i}>
                <TexteSur t={x} l={l} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {legende && <p className="lf-legende"><TexteSur t={legende} l={l} /></p>}
    </div>
  );
}

/* ---------- Les liaisons ---------- */

const memeChemin = (a: Chemin | null, b: Chemin | null) => a !== null && b !== null && a.length === b.length && a.every((x, i) => x === b[i]);

export function LiaisonsVue({ f, l = "po", legende }: { f: string; l?: LangageId; legende?: string }) {
  const phi = useMemo<FormuleAST | null>(() => {
    const r = analyser(f, l);
    return r.ok ? r.valeur : null;
  }, [f, l]);
  const occ = useMemo(() => (phi ? occurrencesVariables(phi) : []), [phi]);
  const [quant, setQuant] = useState<Chemin | null>(null);
  const [variable, setVariable] = useState<number | null>(null);
  if (!phi) return null;
  const message =
    variable !== null
      ? occ[variable].libre
        ? `Cette occurrence de ${occ[variable].nom} est libre : aucun quantificateur sur ${occ[variable].nom} ne la contient dans sa portée.`
        : `Cette occurrence de ${occ[variable].nom} est liée par le quantificateur éclairé.`
      : quant
        ? `Le quantificateur éclairé lie ${occ.filter((o) => memeChemin(o.lieur, quant)).length} occurrence${occ.filter((o) => memeChemin(o.lieur, quant)).length > 1 ? "s" : ""} ; sa portée est soulignée.`
        : "Touche un quantificateur pour voir ce qu'il lie, ou une variable pour savoir qui la lie.";
  const lieurChoisi = variable !== null ? occ[variable].lieur : quant;
  return (
    <figure className="lf-liaisons">
      <p className="lf-formule-bloc">
        <Formule
          f={phi}
          l={l}
          choisi={lieurChoisi}
          onChoisir={(c) => {
            if (!quantificateurAu(phi, c)) return;
            setVariable(null);
            setQuant(c);
          }}
          onVariable={(k) => {
            setQuant(null);
            setVariable(k);
          }}
          classeVariable={(k) => {
            const o = occ[k];
            if (variable === k) return o.libre ? "est-libre est-touchee" : "est-liee est-touchee";
            if (lieurChoisi && memeChemin(o.lieur, lieurChoisi)) return "est-liee";
            return "";
          }}
          nomVariable={(k) => `Occurrence ${k + 1} : ${occ[k].nom}`}
        />
      </p>
      <p className="lf-legende" aria-live="polite">
        {message}
      </p>
      {legende && <p className="lf-legende"><TexteSur t={legende} l={l} /></p>}
    </figure>
  );
}
