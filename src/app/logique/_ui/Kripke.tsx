"use client";

import { TexteSur } from "./Texte";
import { useId, useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { ModeleKripke } from "@/lib/logique-formelle/exercices/kripke";
import { mondesOu, NOMS_PROPRIETES, PROPRIETES_CADRE, expliquerMonde } from "@/lib/logique-formelle/exercices/kripke";
import { verifierPropriete } from "@/lib/logique-formelle/semantique/kripke";
import { analyser } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { comparerNoms } from "@/lib/logique-formelle/syntaxe/outils";
import { Formule } from "./Formule";
import { Valeur } from "./Vues";

/*
 * Les mondes possibles à l'écran : un modèle de Kripke dessiné (les mondes, leurs flèches, ce qui y est vrai), un
 * éditeur pour construire un modèle au doigt, et un explorateur qui montre où une formule est vraie et pourquoi.
 */

/** Le nom lisible d'une relation : « » pour □, « K:a » pour le savoir de a, un programme en logique dynamique. */
export function nomRelation(cle: string): string {
  if (cle === "") return "accessibilité";
  if (cle.startsWith("K:")) return `savoir de ${cle.slice(2)}`;
  if (cle.startsWith("B:")) return `croyance de ${cle.slice(2)}`;
  return `programme ${cle}`;
}

const COULEURS = ["var(--lf-boite)", "var(--lf-et)", "var(--lf-ou)", "var(--lf-imp)", "var(--lf-xor)", "var(--lf-programme)"];
const couleur = (cles: string[], cle: string) => COULEURS[Math.max(0, cles.indexOf(cle)) % COULEURS.length];

/** w1 → w₁ dans le dessin. */
function NomMonde({ w }: { w: string }) {
  const m = /^([A-Za-z]+)([0-9]+)$/.exec(w);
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

function positions(n: number, larg: number, haut: number) {
  const cx = larg / 2;
  const cy = haut / 2;
  if (n === 1) return [{ x: cx, y: cy }];
  if (n === 2)
    return [
      { x: larg * 0.27, y: cy },
      { x: larg * 0.73, y: cy },
    ];
  const R = Math.min(larg, haut) * 0.34;
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });
}

/** Le dessin d'un modèle. `vraieEn` : les mondes où la formule choisie est vraie (pour les colorer). */
export function KripkeVue({ modele, choisi, vraieEn, marques, onChoisir, titre }: { modele: ModeleKripke; choisi?: string | null; vraieEn?: Set<string> | null; marques?: Set<string>; onChoisir?: (w: string) => void; titre?: string }) {
  const mondes = modele.mondes;
  const cles = Object.keys(modele.relations).sort();
  const L = 340;
  const H = mondes.length <= 2 ? 170 : 290;
  const pos = positions(mondes.length, L, H);
  const r = 21;
  const index = new Map(mondes.map((w, i) => [w, i]));
  const atomes = (w: string) =>
    Object.entries(modele.valuation)
      .filter(([, ws]) => ws.includes(w))
      .map(([p]) => p)
      .sort(comparerNoms);
  const identifiant = `k${useId().replace(/[^A-Za-z0-9]/g, "")}`;
  // Les couples présents dans les deux sens se courbent pour ne pas se superposer.
  const presents = new Set(cles.flatMap((c) => modele.relations[c].map(([a, b]) => `${c}|${a}|${b}`)));
  return (
    <figure className="lf-kripke">
      {titre && <figcaption className="lf-structure-titre"><TexteSur t={titre} l="modale" /></figcaption>}
      <svg viewBox={`0 0 ${L} ${H}`} width="100%" style={{ maxWidth: L }} role="img" aria-label={`Un modèle à ${mondes.length} monde${mondes.length > 1 ? "s" : ""}`}>
        <defs>
          {cles.map((c, k) => (
            <marker key={c} id={`${identifiant}-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={couleur(cles, c)} />
            </marker>
          ))}
        </defs>
        {cles.map((c, k) =>
          modele.relations[c].map(([a, b], j) => {
            const i1 = index.get(a);
            const i2 = index.get(b);
            if (i1 === undefined || i2 === undefined) return null;
            const p = pos[i1];
            const q = pos[i2];
            const style = { stroke: couleur(cles, c), strokeWidth: 1.6, fill: "none", strokeDasharray: c.startsWith("B:") ? "5 3" : undefined };
            const decal = (k - (cles.length - 1) / 2) * 5;
            if (i1 === i2) {
              const dx = p.x - L / 2 || 0.001;
              const dy = p.y - H / 2 || -1;
              const l = Math.hypot(dx, dy) || 1;
              const ux = dx / l;
              const uy = dy / l;
              const ox = p.x + ux * (r + 2);
              const oy = p.y + uy * (r + 2);
              const bx = p.x + ux * (r + 26 + k * 7);
              const by = p.y + uy * (r + 26 + k * 7);
              return <path key={`${c}-${j}`} d={`M ${ox + uy * 8} ${oy - ux * 8} C ${bx + uy * 18} ${by - ux * 18}, ${bx - uy * 18} ${by + ux * 18}, ${ox - uy * 8} ${oy + ux * 8}`} {...style} markerEnd={`url(#${identifiant}-${k})`} />;
            }
            const dx = q.x - p.x;
            const dy = q.y - p.y;
            const l = Math.hypot(dx, dy);
            const ux = dx / l;
            const uy = dy / l;
            const double = presents.has(`${c}|${b}|${a}`);
            const courbe = (double ? 14 : 0) + decal;
            const mx = (p.x + q.x) / 2 - uy * courbe;
            const my = (p.y + q.y) / 2 + ux * courbe;
            return <path key={`${c}-${j}`} d={`M ${p.x + ux * (r + 1)} ${p.y + uy * (r + 1)} Q ${mx} ${my} ${q.x - ux * (r + 4)} ${q.y - uy * (r + 4)}`} {...style} markerEnd={`url(#${identifiant}-${k})`} />;
          }),
        )}
        {mondes.map((w, i) => {
          const p = pos[i];
          const vraie = vraieEn ? vraieEn.has(w) : null;
          const classe = `lf-kripke-monde${choisi === w ? " est-choisi" : ""}${marques?.has(w) ? " est-marque" : ""}${vraie === true ? " est-vrai" : vraie === false ? " est-faux" : ""}`;
          const vrais = atomes(w);
          const contenu = (
            <>
              <circle cx={p.x} cy={p.y} r={r} className={classe} />
              <text x={p.x} y={p.y + 4} textAnchor="middle" className="lf-kripke-nom">
                <NomMonde w={w} />
              </text>
              <text x={p.x} y={p.y + r + 15} textAnchor="middle" className="lf-kripke-atomes">
                {vrais.length ? vrais.join(", ") : "—"}
              </text>
            </>
          );
          return onChoisir ? (
            <g
              key={w}
              role="button"
              tabIndex={0}
              aria-label={`Monde ${w}${choisi === w ? ", choisi" : ""}${marques?.has(w) ? ", marqué" : ""}`}
              aria-pressed={marques ? marques.has(w) : undefined}
              className="lf-kripke-touche"
              onClick={() => onChoisir(w)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onChoisir(w);
                }
              }}
            >
              {contenu}
            </g>
          ) : (
            <g key={w}>{contenu}</g>
          );
        })}
      </svg>
      <div className="lf-kripke-legende">
        {cles.length > 1 &&
          cles.map((c) => (
            <span key={c} className="lf-kripke-cle">
              <span className="lf-kripke-trait" style={{ borderColor: couleur(cles, c), borderStyle: c.startsWith("B:") ? "dashed" : "solid" }} aria-hidden="true" />
              {nomRelation(c)}
            </span>
          ))}
      </div>
      <p className="lf-visuellement-cache">
        {cles.map((c) => `${nomRelation(c)} : ${modele.relations[c].map(([a, b]) => `${a} vers ${b}`).join(", ") || "aucune flèche"}.`).join(" ")}{" "}
        {mondes.map((w) => `En ${w}, vrai : ${atomes(w).join(", ") || "rien"}.`).join(" ")}
      </p>
    </figure>
  );
}

/* ---------- L'éditeur ---------- */

export function modeleVide(atomes: string[], cles: string[], taille = 2): ModeleKripke {
  const mondes = Array.from({ length: taille }, (_, i) => `w${i + 1}`);
  return { mondes, relations: Object.fromEntries((cles.length ? cles : [""]).map((c) => [c, []])), valuation: Object.fromEntries(atomes.map((a) => [a, []])) };
}

function redimensionner(M: ModeleKripke, taille: number): ModeleKripke {
  const mondes = Array.from({ length: taille }, (_, i) => `w${i + 1}`);
  const garde = new Set(mondes);
  return {
    mondes,
    relations: Object.fromEntries(Object.entries(M.relations).map(([c, l]) => [c, l.filter(([a, b]) => garde.has(a) && garde.has(b))])),
    valuation: Object.fromEntries(Object.entries(M.valuation).map(([p, ws]) => [p, ws.filter((w) => garde.has(w))])),
  };
}

export function EditeurKripke({ valeur: M, onChange, tailleMax = 4, desactive, monde, onMonde, proprietes }: { valeur: ModeleKripke; onChange: (M: ModeleKripke) => void; tailleMax?: number; desactive?: boolean; monde?: string | null; onMonde?: (w: string) => void; proprietes?: boolean }) {
  const n = M.mondes.length;
  const cles = Object.keys(M.relations).sort();
  const basculerFleche = (c: string, a: string, b: string) => {
    const l = M.relations[c];
    const existe = l.some(([x, y]) => x === a && y === b);
    onChange({ ...M, relations: { ...M.relations, [c]: existe ? l.filter(([x, y]) => !(x === a && y === b)) : [...l, [a, b]] } });
  };
  const basculerAtome = (p: string, w: string) => {
    const ws = M.valuation[p] ?? [];
    onChange({ ...M, valuation: { ...M.valuation, [p]: ws.includes(w) ? ws.filter((x) => x !== w) : [...ws, w].sort(comparerNoms) } });
  };
  return (
    <div className="lf-editeur-structure">
      <KripkeVue modele={M} choisi={monde} onChoisir={desactive ? undefined : onMonde} />
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Mondes</span>
        <span className="lf-pas">
          <button type="button" className="lf-bouton-rond" aria-label="Un monde de moins" disabled={desactive || n <= 1} onClick={() => onChange(redimensionner(M, n - 1))}>
            <Minus size={16} aria-hidden="true" />
          </button>
          <span aria-live="polite">{n}</span>
          <button type="button" className="lf-bouton-rond" aria-label="Un monde de plus" disabled={desactive || n >= tailleMax} onClick={() => onChange(redimensionner(M, n + 1))}>
            <Plus size={16} aria-hidden="true" />
          </button>
        </span>
      </div>
      {onMonde && (
        <div className="lf-structure-ligne">
          <span className="lf-structure-nom">Le monde visé</span>
          <span className="lf-segments" role="radiogroup" aria-label="Le monde où les formules doivent avoir leur valeur">
            {M.mondes.map((w) => (
              <button key={w} type="button" role="radio" aria-checked={w === monde} className="lf-segment" disabled={desactive} onClick={() => onMonde(w)}>
                {w}
              </button>
            ))}
          </span>
        </div>
      )}
      {cles.map((c) => (
        <div key={c} className="lf-structure-ligne">
          <span className="lf-structure-nom">Flèches{cles.length > 1 ? ` (${nomRelation(c)})` : ""}</span>
          <table className="lf-grille" aria-label={`${nomRelation(c)} : la ligne est le monde de départ, la colonne le monde d'arrivée`}>
            <thead>
              <tr>
                <th scope="col">
                  <span aria-hidden="true">de\vers</span>
                </th>
                {M.mondes.map((w) => (
                  <th key={w} scope="col">
                    {w}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {M.mondes.map((a) => (
                <tr key={a}>
                  <th scope="row">{a}</th>
                  {M.mondes.map((b) => {
                    const oui = M.relations[c].some(([x, y]) => x === a && y === b);
                    return (
                      <td key={b}>
                        <button type="button" className={`lf-grille-case ${oui ? "est-plein" : ""}`} aria-pressed={oui} aria-label={`${a} voit ${b}`} disabled={desactive} onClick={() => basculerFleche(c, a, b)}>
                          {oui ? "→" : ""}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {proprietes && (
            <span className="lf-proprietes" aria-live="polite">
              {PROPRIETES_CADRE.filter((p) => p !== "equivalence").map((p) => {
                const tient = verifierPropriete(M, p, c).tient;
                return (
                  <span key={p} className={`lf-propriete ${tient ? "est-vraie" : ""}`}>
                    {tient ? "✓" : "✗"} {NOMS_PROPRIETES[p]}
                  </span>
                );
              })}
            </span>
          )}
        </div>
      ))}
      {Object.keys(M.valuation)
        .sort(comparerNoms)
        .map((p) => (
          <div key={p} className="lf-structure-ligne">
            <span className="lf-structure-nom">
              <Formule f={p} l="prop" /> vraie en
            </span>
            <span className="lf-elements" role="group" aria-label={`Les mondes où ${p} est vraie`}>
              {M.mondes.map((w) => {
                const oui = (M.valuation[p] ?? []).includes(w);
                return (
                  <button key={w} type="button" className={`lf-element ${oui ? "est-plein" : "est-vide"}`} aria-pressed={oui} aria-label={`${p} vraie en ${w}`} disabled={desactive} onClick={() => basculerAtome(p, w)}>
                    {w}
                  </button>
                );
              })}
            </span>
          </div>
        ))}
    </div>
  );
}

/* ---------- L'explorateur ---------- */

export function ExplorateurKripke({ modele, formules, l, legende }: { modele: ModeleKripke; formules: string[]; l: LangageId; legende?: string }) {
  const [choisie, setChoisie] = useState(0);
  const [monde, setMonde] = useState<string | null>(null);
  const phi = useMemo(() => {
    const r = analyser(formules[choisie] ?? "", l);
    return r.ok ? r.valeur : null;
  }, [formules, choisie, l]);
  const vraies = useMemo(() => (phi ? new Set(mondesOu(modele, phi)) : null), [phi, modele]);
  const pourquoi = useMemo(() => (phi && monde ? expliquerMonde(modele, monde, phi) : []), [phi, monde, modele]);
  return (
    <div className="lf-evaluateur-po">
      <KripkeVue modele={modele} choisi={monde} vraieEn={vraies} onChoisir={setMonde} />
      {formules.length > 0 && (
        <div className="lf-choix-formules" role="radiogroup" aria-label="La formule à évaluer">
          {formules.map((f, i) => (
            <button key={i} type="button" role="radio" aria-checked={i === choisie} className="lf-choix-formule" onClick={() => setChoisie(i)}>
              <Formule f={f} l={l} />
            </button>
          ))}
        </div>
      )}
      {phi && vraies && (
        <div className="lf-evaluation" aria-live="polite">
          <ul className="lf-corps-valeurs" aria-label="La valeur de la formule dans chaque monde">
            {modele.mondes.map((w) => (
              <li key={w}>
                <span>{w}</span>
                <Valeur v={vraies.has(w)} />
              </li>
            ))}
          </ul>
          {monde ? (
            <ul className="lf-pourquoi">
              {pourquoi.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          ) : (
            <p className="lf-legende">Touche un monde pour savoir pourquoi la formule y est vraie ou fausse.</p>
          )}
        </div>
      )}
      {legende && <p className="lf-legende"><TexteSur t={legende} l={l} /></p>}
    </div>
  );
}
