import { Maximize2 } from "lucide-react";
import type { CSSProperties } from "react";
import { TexteRenvois } from "@/components/RenvoiSource";
import { sansLiens } from "@/lib/liens";
import { sansRenvois } from "@/lib/renvois";
import { ordreDeLecture, type Etape } from "@/lib/schemas/lecture";
import { hexTeinte, ROLES, type DonneesSchema } from "@/lib/schemas/modele";

/*
 * Carte ou diagramme, lu comme un texte : des cartes reliées, étape par étape, avec des branches en retrait.
 * Le dessin reste à un geste, en plein écran. Les commentaires des éléments, que le dessin ne montre qu'au
 * survol de la souris, sont écrits ici en toutes lettres.
 */
const libelleRole = (role: string) => (role ? (ROLES.find((r) => r.cle === role)?.libelle ?? "") : "");

function Carte({ e, fleche, ancre }: { e: Etape; fleche: boolean; ancre?: string }) {
  const n = e.noeud;
  const role = libelleRole(n.role);
  const cible = n.article ? `/explorer/article/${n.article}` : n.lien;
  const lien = role ? "" : e.lien;
  return (
    <>
      {(fleche || lien) && (
        <span className="graphe-lien" data-fleche={fleche || undefined}>
          <TexteRenvois texte={lien} ancre={ancre} />
        </span>
      )}
      <div className="graphe-carte" data-renvoi={e.renvoi || undefined}>
        {role && <span className="graphe-role">{role}</span>}
        <span className="graphe-texte">
          {e.renvoi && "Retour à : "}
          {cible && !e.renvoi ? (
            <a href={cible} target={n.lien && !n.article ? "_blank" : undefined} rel={n.lien && !n.article ? "noopener noreferrer" : undefined}>
              {sansLiens(sansRenvois(n.texte))}
            </a>
          ) : e.renvoi ? (
            sansLiens(sansRenvois(n.texte))
          ) : (
            <TexteRenvois texte={n.texte} ancre={ancre} />
          )}
        </span>
        {n.commentaire && !e.renvoi && (
          <span className="graphe-note">
            <TexteRenvois texte={n.commentaire} ancre={ancre} />
          </span>
        )}
      </div>
    </>
  );
}

function Suite({ etapes, precedee = false, ancre }: { etapes: Etape[]; precedee?: boolean; ancre?: string }) {
  return (
    <ol className="graphe-suite">
      {etapes.map((e, i) => (
        <li key={i} className="graphe-etape" style={{ "--teinte": hexTeinte(e.noeud.teinte) } as CSSProperties}>
          <Carte e={e} fleche={i > 0 || precedee} ancre={ancre} />
          {e.branches.length > 0 && <Branches branches={e.branches} ancre={ancre} />}
        </li>
      ))}
    </ol>
  );
}

function Branches({ branches, ancre }: { branches: Etape[][]; ancre?: string }) {
  const simples = branches.every((b) => b.length === 1 && b[0].branches.length === 0);
  return (
    <ul className="graphe-branches" data-simples={simples || undefined}>
      {branches.map((b, i) => (
        <li key={i}>
          <Suite etapes={b} ancre={ancre} />
        </li>
      ))}
    </ul>
  );
}

export function GrapheLecture({ d, ancre, surDessin }: { d: DonneesSchema; ancre?: string; surDessin: () => void }) {
  const { departs, suites } = ordreDeLecture(d);
  return (
    <div className="graphe-lecture">
      {departs.length === 1 ? <Suite etapes={departs[0]} ancre={ancre} /> : departs.length > 1 && <Branches branches={departs} ancre={ancre} />}
      {suites.map((s, i) => (
        <Suite key={i} etapes={s} precedee={departs.length > 0 || i > 0} ancre={ancre} />
      ))}
      <button type="button" className="bouton bouton-discret graphe-dessin sans-impression" onClick={surDessin}>
        <Maximize2 className="size-4" aria-hidden="true" />
        Voir le dessin
      </button>
    </div>
  );
}
