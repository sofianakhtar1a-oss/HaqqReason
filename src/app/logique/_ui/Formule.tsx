"use client";

import { memo, useMemo } from "react";
import { analyser } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { Chemin, Formule as FormuleAST } from "@/lib/logique-formelle/syntaxe/ast";
import { type Morceau, morceaux } from "@/lib/logique-formelle/syntaxe/ecrire";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";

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
};

export const Formule = memo(function Formule({ f, l = "prop", className = "", onChoisir, choisi, parentheses }: ProprietesFormule) {
  const ast = useMemo(() => {
    if (typeof f !== "string") return { ok: true as const, valeur: f };
    return analyser(f, l);
  }, [f, l]);
  const liste = useMemo(() => (ast.ok ? morceaux(ast.valeur, { parentheses }) : null), [ast, parentheses]);
  if (!liste) return <span className={`lf-f ${className}`}>{typeof f === "string" ? f : ""}</span>;
  return (
    <span className={`lf-f ${onChoisir ? "est-interactive" : ""} ${className}`}>
      {liste.map((m, i) => {
        const dans = choisi && commencePar(m.chemin, choisi);
        const estChoisi = choisi && m.role === "op" && m.chemin.length === choisi.length && commencePar(m.chemin, choisi);
        const classe = `${dans ? "est-dans-portee" : ""} ${estChoisi ? "est-choisi" : ""}`;
        return <Piece key={i} cle={i} m={m} classe={classe} onClick={onChoisir && (m.role === "op" || m.role === "quant") ? () => onChoisir(m.chemin) : undefined} />;
      })}
    </span>
  );
});
