import { Maximize2 } from "lucide-react";
import type { CSSProperties } from "react";
import { ordreDeLecture, type Etape } from "@/lib/schemas/lecture";
import { hexTeinte, ROLES, type DonneesSchema } from "@/lib/schemas/modele";

/*
 * Carte ou diagramme, lu comme un texte : des cartes reliées, étape par étape, avec des branches en retrait.
 * Le dessin reste à un geste, en plein écran. Les commentaires des éléments, que le dessin ne montre qu'au
 * survol de la souris, sont écrits ici en toutes lettres.
 */
const libelleRole = (role: string) => (role ? (ROLES.find((r) => r.cle === role)?.libelle ?? "") : "");

function Carte({ e, fleche }: { e: Etape; fleche: boolean }) {
  const n = e.noeud;
  const role = libelleRole(n.role);
  const cible = n.article ? `/explorer/article/${n.article}` : n.lien;
  const lien = role ? "" : e.lien;
  return (
    <>
      {(fleche || lien) && (
        <span className="graphe-lien" data-fleche={fleche || undefined}>
          {lien}
        </span>
      )}
      <div className="graphe-carte" data-renvoi={e.renvoi || undefined}>
        {role && <span className="graphe-role">{role}</span>}
        <span className="graphe-texte">
          {e.renvoi && "Retour à : "}
          {cible && !e.renvoi ? (
            <a href={cible} target={n.lien && !n.article ? "_blank" : undefined} rel={n.lien && !n.article ? "noopener noreferrer" : undefined}>
              {n.texte}
            </a>
          ) : (
            n.texte
          )}
        </span>
        {n.commentaire && !e.renvoi && <span className="graphe-note">{n.commentaire}</span>}
      </div>
    </>
  );
}

function Suite({ etapes, precedee = false }: { etapes: Etape[]; precedee?: boolean }) {
  return (
    <ol className="graphe-suite">
      {etapes.map((e, i) => (
        <li key={i} className="graphe-etape" style={{ "--teinte": hexTeinte(e.noeud.teinte) } as CSSProperties}>
          <Carte e={e} fleche={i > 0 || precedee} />
          {e.branches.length > 0 && <Branches branches={e.branches} />}
        </li>
      ))}
    </ol>
  );
}

function Branches({ branches }: { branches: Etape[][] }) {
  const simples = branches.every((b) => b.length === 1 && b[0].branches.length === 0);
  return (
    <ul className="graphe-branches" data-simples={simples || undefined}>
      {branches.map((b, i) => (
        <li key={i}>
          <Suite etapes={b} />
        </li>
      ))}
    </ul>
  );
}

export function GrapheLecture({ d, surDessin }: { d: DonneesSchema; surDessin: () => void }) {
  const { departs, suites } = ordreDeLecture(d);
  return (
    <div className="graphe-lecture">
      {departs.length === 1 ? <Suite etapes={departs[0]} /> : departs.length > 1 && <Branches branches={departs} />}
      {suites.map((s, i) => (
        <Suite key={i} etapes={s} precedee={departs.length > 0 || i > 0} />
      ))}
      <button type="button" className="bouton bouton-discret graphe-dessin sans-impression" onClick={surDessin}>
        <Maximize2 className="size-4" aria-hidden="true" />
        Voir le dessin
      </button>
    </div>
  );
}
