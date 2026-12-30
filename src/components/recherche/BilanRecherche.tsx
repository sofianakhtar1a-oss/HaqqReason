import Link from "next/link";
import type { BilanOccurrences } from "@/lib/occurrences";
import { insecables } from "@/lib/typographie";

type Props = {
  q: string;
  bilan: BilanOccurrences;
  /** Blocs actuellement choisis comme filtre. */
  blocs: string[];
  surMot: (mot: string) => void;
  surBloc: (id: string) => void;
};

const nb = (n: number) => n.toLocaleString("fr-FR");
const pluriel = (n: number, mot: string) => `${nb(n)} ${mot}${n > 1 ? "s" : ""}`;

/** La phrase de tête des résultats : « Trinité » revient 142 fois dans 18 articles. */
export function phraseBilan(bilan: BilanOccurrences): string {
  const ou = `dans ${pluriel(bilan.articles, "article")}`;
  if (bilan.articles === 0) return "Rien dans cette partie";
  if (bilan.mots.length === 1) return `« ${bilan.mots[0].libelle} » revient ${nb(bilan.total)} fois ${ou}`;
  return `${pluriel(bilan.total, "occurrence")} ${ou}`;
}

/** Sous la phrase de tête : détail par mot, réponse directe, répartition dans les trois blocs, mots proches. */
export function BilanRecherche({ q, bilan, blocs, surMot, surBloc }: Props) {
  const tout = bilan.repartition.reduce((s, r) => s + r.occurrences, 0);
  return (
    <div className="mt-3 space-y-4">
      {bilan.correction && (
        <p className="message">
          Rien pour « {bilan.correction.avant} ». Voici les résultats pour{" "}
          <button type="button" className="font-semibold underline underline-offset-4" onClick={() => surMot(bilan.correction!.apres)}>
            {bilan.correction.apres}
          </button>
          .
        </p>
      )}
      {bilan.partiel && <p className="text-encre-douce">Aucun article ne contient tous ces mots. Voici ceux qui en contiennent le plus.</p>}
      {bilan.mots.length > 1 && bilan.articles > 0 && (
        <p>
          {bilan.mots.map((m, i) => (
            <span key={`${m.libelle}-${i}`}>
              {i > 0 && ", "}
              {m.libelle} <strong className="tabular-nums">{nb(m.nombre)}</strong>
            </span>
          ))}
        </p>
      )}
      {bilan.direct.length > 0 && (
        <p className="leading-relaxed">
          <span className="font-semibold">Droit au but : </span>
          {bilan.direct.map((d, i) => (
            <span key={d.id}>
              {i > 0 && " ; "}
              <Link href={d.statut === "brouillon" ? `/createur/article/${d.id}` : `/explorer/article/${d.id}?mots=${encodeURIComponent(q)}`} className="text-accent underline underline-offset-4">
                {insecables(d.titre)}
              </Link>
            </span>
          ))}
        </p>
      )}
      {bilan.repartition.length > 0 && tout > 0 && (
        <ul className="repartition" aria-label="Répartition dans les blocs">
          {bilan.repartition.map((r) => {
            const actif = blocs.includes(r.id);
            return (
              <li key={r.id} data-accent={r.accent}>
                <button type="button" aria-pressed={actif} onClick={() => surBloc(r.id)} title={actif ? "Chercher partout" : `Ne garder que « ${r.titre} »`}>
                  <span className="repartition-tete">
                    <span className="font-semibold">{r.titre}</span>
                    <strong className="tabular-nums">{nb(r.occurrences)}</strong>
                  </span>
                  <span className="repartition-jauge" aria-hidden="true">
                    <span style={{ width: `${Math.max(3, (r.occurrences / tout) * 100)}%` }} />
                  </span>
                  <span className="repartition-detail">
                    {r.categories
                      .slice(0, 3)
                      .map((c) => `${c.titre} ${nb(c.occurrences)}`)
                      .join(", ")}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {bilan.famille.length > 0 && (
        <p className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-encre-douce">Mots de la même famille :</span>
          {bilan.famille.map((f) => (
            <button key={f.mot} type="button" className="etiquette-puce !text-sm" onClick={() => surMot(f.mot)}>
              {f.mot} <span className="tabular-nums text-encre-douce">{nb(f.nombre)}</span>
            </button>
          ))}
        </p>
      )}
    </div>
  );
}
