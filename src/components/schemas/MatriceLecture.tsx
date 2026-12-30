import { TexteRenvois } from "@/components/RenvoiSource";
import { sansLiens } from "@/lib/liens";
import { sansRenvois } from "@/lib/renvois";
import type { DonneesSchema } from "@/lib/schemas/modele";

/*
 * Matrice de comparaison, côté lecture : du vrai texte, qui passe à la ligne au lieu d'être coupé.
 * Sur un écran étroit, chaque critère devient une carte et chaque position y répond à son tour.
 * L'image (export PNG, SVG, PDF) reste dessinée par SvgSchema.
 */
const SIGNES: Record<string, { s: string; t: string }> = {
  oui: { s: "✓", t: "Oui" },
  non: { s: "✗", t: "Non" },
  partiel: { s: "◐", t: "En partie" },
  inconnu: { s: "?", t: "Incertain" },
};

export function MatriceLecture({ d, ancre }: { d: DonneesSchema; ancre?: string }) {
  const seule = d.positions.length === 1;
  return (
    <div className="matrice">
      <div className="matrice-corps" role="table" aria-label={sansLiens(sansRenvois(d.titre)) || "Comparaison"} data-colonnes={Math.min(4, d.positions.length)} style={{ "--colonnes": d.positions.length } as React.CSSProperties}>
        <div className="matrice-ligne matrice-tete" role="row" data-seule={seule || undefined}>
          <span role="columnheader">
            <span className="sr-only">Critère</span>
          </span>
          {d.positions.map((p, j) => (
            <span key={j} role="columnheader">
              <TexteRenvois texte={p} ancre={ancre} />
            </span>
          ))}
        </div>
        {d.criteres.map((c, i) => (
          <div key={i} className="matrice-ligne" role="row">
            <span className="matrice-critere" role="rowheader">
              <TexteRenvois texte={c} ancre={ancre} />
            </span>
            {d.positions.map((p, j) => {
              const cellule = d.cellules[i]?.[j];
              const signe = cellule ? SIGNES[cellule.valeur] : undefined;
              return (
                <span key={j} className="matrice-cellule" role="cell" data-valeur={cellule?.valeur || undefined} data-vide={signe || cellule?.note ? undefined : ""}>
                  {!seule && (
                    <span className="matrice-position" aria-hidden="true">
                      {sansLiens(sansRenvois(p))}
                    </span>
                  )}
                  <span className="matrice-reponse">
                    {signe && (
                      <span className="matrice-signe">
                        <span aria-hidden="true">{signe.s}</span>
                        <span className={cellule?.note ? "sr-only" : "matrice-mot"}>{signe.t}</span>
                      </span>
                    )}
                    {cellule?.note && (
                      <span className="matrice-note">
                        <TexteRenvois texte={cellule.note} ancre={ancre} />
                      </span>
                    )}
                  </span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
