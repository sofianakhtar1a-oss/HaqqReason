"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import type { ResumeLogique } from "@/lib/logique-formelle/contenu";
import { FAMILLES } from "@/lib/logique-formelle/contenu/carte";
import type { Symbole } from "@/lib/logique-formelle/symboles";
import { useTextes } from "@/lib/modules/textes-client";
import { TexteSur } from "./Texte";

/** Pour chercher sans tenir compte des accents ni des majuscules. */
const plat = (x: string) => x.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/* ---------- La page « Les symboles » ---------- */

export function PageSymboles({ symboles, logiques }: { symboles: Symbole[]; logiques: ResumeLogique[] }) {
  const t = useTextes("logique");
  const champ = useId();
  const [cherche, setCherche] = useState("");
  const parId = useMemo(() => new Map(logiques.map((l) => [l.id, l])), [logiques]);
  const visibles = useMemo(() => {
    const q = plat(cherche.trim());
    if (!q) return symboles;
    return symboles.filter((s) => [s.s, s.nom, ...s.lectures, ...(s.variantes ?? []), ...(s.confusions ?? []).map((c) => c.avec)].some((x) => plat(x).includes(q)));
  }, [symboles, cherche]);
  return (
    <>
      <nav className="lf-fil" aria-label="Fil d'Ariane">
        <Link href="/logique">Logique</Link>
        <span aria-hidden="true">/</span>
        <span>{t("symboles.titre")}</span>
      </nav>
      <h1 className="lf-titre">{t("symboles.titre")}</h1>
      <p className="lf-chapo">{t("symboles.chapo")}</p>
      <div className="lf-symboles-recherche" role="search">
        <label htmlFor={champ} className="lf-legende">
          Chercher un symbole, un nom ou une lecture
        </label>
        <div className="lf-symboles-champ">
          <Search size={18} aria-hidden="true" />
          <input id={champ} type="search" value={cherche} onChange={(e) => setCherche(e.target.value)} placeholder="→, implication, « si… alors »…" autoComplete="off" spellCheck={false} />
        </div>
        <p className="lf-legende" aria-live="polite">
          {visibles.length} symbole{visibles.length > 1 ? "s" : ""}
          {cherche.trim() ? ` sur ${symboles.length}` : ""}
        </p>
      </div>
      {FAMILLES.map((fam) => {
        const ls = logiques.filter((l) => l.famille === fam.id && visibles.some((s) => s.logique === l.id));
        if (ls.length === 0) return null;
        return (
          <section key={fam.id} className="lf-famille" aria-labelledby={`sym-${fam.id}`}>
            <h2 className="lf-famille-titre" id={`sym-${fam.id}`}>
              {fam.titre}
            </h2>
            {ls.map((l) => (
              <div key={l.id}>
                <h3 className="lf-h3">{l.titre}</h3>
                <div className="lf-cartes">
                  {visibles
                    .filter((s) => s.logique === l.id)
                    .map((s, i) => (
                      <CarteSymbole key={`${s.s}-${i}`} s={s} l={parId.get(s.logique)} />
                    ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </>
  );
}

function CarteSymbole({ s, l }: { s: Symbole; l: ResumeLogique | undefined }) {
  const langage = s.l ?? l?.langage ?? "prop";
  const chapitre = l?.chapitres.find((c) => c.id === s.chapitre);
  return (
    <article className="lf-carte lf-symbole">
      <div className="lf-symbole-tete">
        <span className="lf-symbole-glyphe" aria-hidden="true">
          {s.s}
        </span>
        <span className="lf-carte-titre">{s.nom}</span>
      </div>
      {s.lectures.length > 0 && (
        <p className="lf-tuile-texte">
          <span className="lf-symbole-etiquette">Se lit :</span> {s.lectures.join(" ; ")}
        </p>
      )}
      <p className="lf-tuile-texte">
        <TexteSur t={s.sens} l={langage} />
      </p>
      {s.variantes && s.variantes.length > 0 && (
        <p className="lf-tuile-texte">
          <span className="lf-symbole-etiquette">Autres écritures :</span> {s.variantes.join("  ")}
        </p>
      )}
      {s.confusions && s.confusions.length > 0 && (
        <ul className="lf-symbole-confusions">
          {s.confusions.map((c, i) => (
            <li key={i}>
              <span className="lf-symbole-etiquette">À ne pas confondre avec {c.avec} :</span> <TexteSur t={c.difference} l={langage} />
            </li>
          ))}
        </ul>
      )}
      {l && chapitre?.redige && (
        <p className="lf-legende">
          Expliqué dans <Link href={`/logique/formelle/${l.id}/${chapitre.id}`}>{chapitre.titre}</Link>
          {s.section ? ` (« ${s.section} »)` : ""}
        </p>
      )}
    </article>
  );
}
