"use client";

import { Fragment } from "react";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { FormuleOuEnonce } from "./Formule";

/*
 * Le texte du cours : $…$ est une formule (dans le langage du chapitre) ou un énoncé du métalangage (Γ ⊨ φ, φ ≡ ψ),
 * **…** du gras, *…* de l'italique.
 * Un $ qu'on veut garder s'écrit \$.
 */

const MOTIF = /(\$(?:\\\$|[^$])+\$|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g;

export function Texte({ t, l = "prop" }: { t: string; l?: LangageId }) {
  const morceaux = t.split(MOTIF);
  return (
    <>
      {morceaux.map((m, i) => {
        if (!m) return null;
        if (m.startsWith("$") && m.endsWith("$") && m.length > 2) return <FormuleOuEnonce key={i} f={m.slice(1, -1).replace(/\\\$/g, "$")} l={l} />;
        if (m.startsWith("**") && m.endsWith("**")) return <strong key={i}>{<Texte t={m.slice(2, -2)} l={l} />}</strong>;
        if (m.startsWith("*") && m.endsWith("*") && m.length > 2) return <em key={i}>{<Texte t={m.slice(1, -1)} l={l} />}</em>;
        return <Fragment key={i}>{m.replace(/\\\$/g, "$")}</Fragment>;
      })}
    </>
  );
}

/** Un texte qui peut venir du contenu (avec $…$ et **…**) ou du moteur (texte brut, où « a* » n'est pas de l'italique). */
export function TexteSur({ t, l = "prop" }: { t: string; l?: LangageId }) {
  return /\$|\*\*/.test(t) ? <Texte t={t} l={l} /> : <>{t}</>;
}

/** Le texte nu, pour un nom accessible : sans $ ni **. */
export const texteNu = (t: string) => t.replace(/\\\$/g, "\u0000").replace(/\$/g, "").replace(/\u0000/g, "$").replace(/\*\*/g, "");

/** Un ou plusieurs paragraphes. */
export function Paragraphes({ t, l }: { t: string | string[]; l?: LangageId }) {
  const liste = Array.isArray(t) ? t : [t];
  return (
    <>
      {liste.map((p, i) =>
        p.startsWith("- ") ? (
          <ul key={i}>
            {p
              .split(/\n- /)
              .map((x) => x.replace(/^- /, ""))
              .map((x, k) => (
                <li key={k}>
                  <Texte t={x} l={l} />
                </li>
              ))}
          </ul>
        ) : (
          <p key={i}>
            <Texte t={p} l={l} />
          </p>
        ),
      )}
    </>
  );
}
