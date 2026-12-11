"use client";

import { memo, useMemo } from "react";
import { analyser } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { Chemin, Formule as FormuleAST } from "@/lib/logique-formelle/syntaxe/ast";
import { type Morceau, morceaux } from "@/lib/logique-formelle/syntaxe/ecrire";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { analyserMeta, symboleSeul } from "@/lib/logique-formelle/syntaxe/meta";

/*
 * Une formule à l'écran : chaque connecteur dans sa couleur, les variables en italique, les indices en indice.
 * Interactive, on touche un connecteur et sa portée s'éclaire (pour trouver le connecteur principal, lire un arbre).
 */

/** Les glyphes absents des polices de KaTeX, pris dans une même police système. */
const FORMES = new Set(["□", "◇", " ≠ ", " ∉ ", "⥽", "□→", "◇→"]);

const commencePar = (a: Chemin, b: Chemin) => b.length <= a.length && b.every((x, i) => a[i] === x);

/** Sépare un nom en lettres, indices et primes : p₁ → p + ₁. */
function Nom({ texte }: { texte: string }) {
  const m = /^([^₀-₉_]*)(?:_?\{?([0-9₀-₉a-z,]+)\}?)?('*)$/.exec(texte);
  if (!m || (!m[2] && !m[3])) return <>{texte}</>;
  const indice = (m[2] ?? "").replace(/[₀-₉]/g, (c) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(c)));
  return (
    <>
      {m[1]}
      {indice && <sub>{indice}</sub>}
      {m[3]}
    </>
  );
}

function Piece({ m, cle, classe, onClick }: { m: Morceau; cle: number; classe: string; onClick?: () => void }) {
  if (m.role === "indice")
    return (
      <sub key={cle} data-f="agent">
        {m.texte}
      </sub>
    );
  if (m.role === "paren" || m.role === "sep" || m.role === "espace")
    return (
      <span key={cle} className={`lf-paren ${classe}`}>
        {m.texte}
      </span>
    );
  if (m.role === "op" || m.role === "quant") {
    const forme = FORMES.has(m.texte) ? " lf-forme" : "";
    const lettre = m.role === "quant" && /^[A-Za-z]/.test(m.texte) ? " lf-lettre" : "";
    const props = onClick
      ? {
          role: "button" as const,
          tabIndex: 0,
          onClick,
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClick();
            }
          },
        }
      : {};
    return (
      <span key={cle} className={`lf-op${forme}${lettre} ${classe}`} data-f={m.famille} {...props}>
        {m.role === "quant" && lettre ? <Nom texte={m.texte} /> : m.texte}
      </span>
    );
  }
  // Atomes, prédicats, termes.
  const long = m.texte.length > 1 && /^[A-Za-zà-ÿ]{2,}/.test(m.texte);
  return (
    <span key={cle} className={`${long ? "lf-mot" : "lf-lettre"} ${classe}`} data-f={m.famille === "atome" || m.famille === "predicat" || m.famille === "variable" || m.famille === "constante" || m.famille === "fonction" || m.famille === "metavar" ? undefined : m.famille}>
      <Nom texte={m.texte} />
    </span>
  );
}

export type ProprietesFormule = {
  f: string | FormuleAST;
  l?: LangageId;
  className?: string;
  /** Les connecteurs se touchent : chacun renvoie le chemin de sa sous-formule. */
  onChoisir?: (chemin: Chemin) => void;
  /** La sous-formule mise en évidence. */
  choisi?: Chemin | null;
  parentheses?: "minimales" | "toutes";
  /** Les occurrences de variables (de gauche à droite) se touchent : chacune renvoie son rang. */
  onVariable?: (rang: number) => void;
  /** La classe CSS d'une occurrence de variable (marquée, liée, fautive…). */
  classeVariable?: (rang: number) => string;
  /** Le nom accessible d'une occurrence de variable. */
  nomVariable?: (rang: number) => string;
};

export const Formule = memo(function Formule({ f, l = "prop", className = "", onChoisir, choisi, parentheses, onVariable, classeVariable, nomVariable }: ProprietesFormule) {
  const ast = useMemo(() => {
    if (typeof f !== "string") return { ok: true as const, valeur: f };
    return analyser(f, l);
  }, [f, l]);
  const liste = useMemo(() => (ast.ok ? morceaux(ast.valeur, { parentheses }) : null), [ast, parentheses]);
  /** Le rang de chaque occurrence de variable dans un terme (-1 pour les autres morceaux). */
  const rangs = useMemo(() => {
    let k = 0;
    return (liste ?? []).map((m) => (m.role === "terme" && m.famille === "variable" ? k++ : -1));
  }, [liste]);
  if (!liste) return <span className={`lf-f ${className}`}>{typeof f === "string" ? f : ""}</span>;
  // Une longue formule peut aller à la ligne à ses espaces (autour des connecteurs) plutôt que déborder sur un téléphone.
  const longue = liste.reduce((n, m) => n + m.texte.length, 0) > LONGUE;
  return (
    <span className={`lf-f ${longue ? "lf-f-longue" : ""} ${onChoisir || onVariable ? "est-interactive" : ""} ${className}`}>
      {liste.map((m, i) => {
        const rang = rangs[i];
        if (rang >= 0 && (onVariable || classeVariable)) {
          const classe = classeVariable?.(rang) ?? "";
          return onVariable ? (
            <button key={i} type="button" className={`lf-lettre lf-var-touche ${classe}`} aria-label={nomVariable?.(rang) ?? `variable ${m.texte}`} onClick={() => onVariable(rang)}>
              <Nom texte={m.texte} />
            </button>
          ) : (
            <span key={i} className={`lf-lettre ${classe}`}>
              <Nom texte={m.texte} />
            </span>
          );
        }
        const dans = choisi && commencePar(m.chemin, choisi);
        const estChoisi = choisi && m.role === "op" && m.chemin.length === choisi.length && commencePar(m.chemin, choisi);
        const classe = `${dans ? "est-dans-portee" : ""} ${estChoisi ? "est-choisi" : ""}`;
        return <Piece key={i} cle={i} m={m} classe={classe} onClick={onChoisir && (m.role === "op" || m.role === "quant") ? () => onChoisir(m.chemin) : undefined} />;
      })}
    </span>
  );
});

/** Au-delà de ce nombre de caractères, une formule peut se couper à ses espaces. */
const LONGUE = 26;

/** Les symboles du métalangage qu'on entoure d'espaces. */
const META_ESPACES = new Set([":=", "≝", "≡", "≢", "⊨", "⊭", "⊢", "⊬", "∴", "⊩", "⊆", "⊂", "∈", "∉", "∪", "∩"]);

/**
 * Une formule, ou un énoncé du métalangage (« Γ ⊨ φ », « φ ≡ ψ », « {p, q} ⊨ r ») : les formules en couleurs, les
 * symboles du métalangage dans la police des formules, en encre neutre.
 */
export const FormuleOuEnonce = memo(function FormuleOuEnonce({ f, l = "prop" }: { f: string; l?: LangageId }) {
  const pieces = useMemo(() => analyserMeta(f, l), [f, l]);
  if (!pieces) return <span className="lf-f">{f}</span>;
  if (pieces.length === 1 && pieces[0].t === "formule") return <Formule f={pieces[0].f} l={l} />;
  if (pieces.length === 1 && pieces[0].t === "symbole") return <Symbole texte={pieces[0].texte} />;
  if (pieces.length === 1 && pieces[0].t === "terme") return <Terme texte={pieces[0].texte} />;
  return (
    <span className={`lf-f lf-enonce ${f.length > LONGUE ? "lf-f-longue" : ""}`}>
      {pieces.map((m, i) =>
        m.t === "formule" ? (
          <Formule key={i} f={m.f} l={l} />
        ) : m.t === "symbole" ? (
          <Symbole key={i} texte={m.texte} nu />
        ) : m.t === "terme" ? (
          <Terme key={i} texte={m.texte} nu />
        ) : (
          <span key={i} className="lf-meta">
            {META_ESPACES.has(m.texte) ? `\u00a0${m.texte} ` : m.texte === "," || m.texte === ";" ? `${m.texte} ` : m.texte}
          </span>
        ),
      )}
    </span>
  );
});

/** Le glyphe seul d'un connecteur ou d'un opérateur, dans sa couleur : « le connecteur ∧ ». */
export function Symbole({ texte, nu }: { texte: string; nu?: boolean }) {
  const s = symboleSeul(texte);
  if (!s) return <span className="lf-f">{texte}</span>;
  const forme = FORMES.has(s.texte) ? " lf-forme" : "";
  const q = /^(∀|∃!?)(.+)$/.exec(s.texte);
  const glyphe = q ? (
    <>
      <span className="lf-op" data-f={s.famille}>
        {q[1]}
      </span>
      <span className="lf-lettre">
        <Nom texte={q[2]} />
      </span>
    </>
  ) : (
    <span className={`lf-op${forme}`} data-f={s.famille}>
      {s.texte}
    </span>
  );
  return nu ? glyphe : <span className="lf-f">{glyphe}</span>;
}

/** Un terme seul du premier ordre : « la constante socrate », « le terme f(x) ». */
export function Terme({ texte, nu }: { texte: string; nu?: boolean }) {
  const long = /^[a-zà-ÿ]{2,}/.test(texte) && !texte.includes("(");
  const corps = <span className={long ? "lf-mot" : "lf-lettre"}>{/^[a-z][0-9₀-₉']*$/.test(texte) ? <Nom texte={texte} /> : texte}</span>;
  return nu ? corps : <span className="lf-f">{corps}</span>;
}
