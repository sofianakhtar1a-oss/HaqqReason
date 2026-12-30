"use client";

import "@fontsource-variable/literata/opsz.css";
import "@fontsource-variable/literata/opsz-italic.css";
import { Check, ChevronUp, Copy, Languages, Maximize2, RotateCw, X } from "lucide-react";
import { Fragment, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useTraduction } from "@/lib/client/traductions";
import { lireTexteTraduit, origineTraduction, traductionEnClair, type BlocTraduit, type Morceau } from "@/lib/traduction";
import { insecables } from "@/lib/typographie";

/*
 * La traduction d'une image, sous cette image. Ce qui est surligné, souligné ou encadré sur la page l'est aussi
 * dans le texte français, de la même couleur ; à l'ouverture, le feutre repasse sur ces mots l'un après l'autre.
 */

/** Au-delà, les derniers passages attendraient trop longtemps leur coup de feutre. */
const RANG_MAX = 8;

function morceaux(liste: Morceau[], cle: string): ReactNode {
  return liste.map((m, i) => {
    const k = `${cle}.${i}`;
    if (m.t === "texte") return <Fragment key={k}>{insecables(m.v)}</Fragment>;
    const dedans = morceaux(m.e, k);
    switch (m.t) {
      case "gras":
        return <strong key={k}>{dedans}</strong>;
      case "italique":
        return <em key={k}>{dedans}</em>;
      case "precision":
        return (
          <span key={k} className="trad-precision">
            [{dedans}]
          </span>
        );
      default: {
        const style = { "--rang": Math.min(m.rang, RANG_MAX) } as CSSProperties;
        const marque = { className: `trad-${m.t}`, "data-c": m.c, style };
        if (m.t === "fluo") return <mark key={k} {...marque}>{dedans}</mark>;
        if (m.t === "trait") return <u key={k} {...marque}>{dedans}</u>;
        return <span key={k} {...marque}>{dedans}</span>;
      }
    }
  });
}

const enLignes = (lignes: Morceau[][], cle: string): ReactNode =>
  lignes.map((l, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {morceaux(l, `${cle}.${i}`)}
    </Fragment>
  ));

function bloc(b: BlocTraduit, k: string): ReactNode {
  switch (b.t) {
    case "separation":
      return <hr key={k} />;
    case "titre":
      return (
        <p key={k} className="trad-titre">
          {enLignes(b.lignes, k)}
        </p>
      );
    case "citation":
      return <blockquote key={k}>{enLignes(b.lignes, k)}</blockquote>;
    case "note":
      return b.lignes.map((l, i) => (
        <p key={`${k}.${i}`} className="trad-note">
          {morceaux(l, `${k}.${i}`)}
        </p>
      ));
    case "puces":
      return (
        <ul key={k}>
          {b.lignes.map((l, i) => (
            <li key={i}>{morceaux(l, `${k}.${i}`)}</li>
          ))}
        </ul>
      );
    case "numeros":
      return (
        <ol key={k} start={b.debut}>
          {b.lignes.map((l, i) => (
            <li key={i}>{morceaux(l, `${k}.${i}`)}</li>
          ))}
        </ol>
      );
    case "tableau":
      return (
        <div key={k} className="trad-tableau" tabIndex={0} role="group" aria-label="Tableau">
          <table>
            <tbody>
              {b.rangees.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{morceaux(c, `${k}.${i}.${j}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p key={k}>{enLignes(b.lignes, k)}</p>;
  }
}

type Props = {
  fichier: string;
  id?: string;
  /** La légende de l'image : auteur, livre, page, correction. */
  legende?: string;
  onPlein?: () => void;
  onFermer?: () => void;
};

export function TraductionImage({ fichier, id, legende, onPlein, onFermer }: Props) {
  const [essai, setEssai] = useState(0);
  const [copie, setCopie] = useState(false);
  const minuteur = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { texte, erreur } = useTraduction(fichier, essai);
  const lue = useMemo(() => (texte === null ? null : lireTexteTraduit(texte)), [texte]);

  const copier = async () => {
    if (texte === null) return;
    try {
      await navigator.clipboard.writeText(traductionEnClair(texte));
      setCopie(true);
      clearTimeout(minuteur.current);
      minuteur.current = setTimeout(() => setCopie(false), 2000);
    } catch {
      // Copie refusée par le navigateur : le texte reste sélectionnable à la main.
    }
  };

  return (
    <section className="traduction" data-theme="light" id={id} aria-label="Traduction en français" aria-busy={!lue && !erreur}>
      <div className="traduction-tete">
        <p className="traduction-origine">
          <Languages className="size-4" aria-hidden="true" />
          {lue ? origineTraduction(lue.langues) : "Traduction en français"}
        </p>
        <div className="traduction-outils">
          {lue && (
            <button type="button" className="traduction-copier" onClick={() => void copier()} aria-label={copie ? "Traduction copiée" : "Copier la traduction"} title="Copier la traduction">
              {copie ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            </button>
          )}
          {onPlein && (
            <button type="button" onClick={onPlein} aria-label="Voir l'image en plein écran" title="Plein écran">
              <Maximize2 className="size-4" aria-hidden="true" />
            </button>
          )}
          {onFermer && (
            <button type="button" onClick={onFermer} aria-label="Refermer la traduction" title="Refermer">
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      {lue ? (
        <div className="trad-texte">{lue.blocs.map((b, i) => bloc(b, String(i)))}</div>
      ) : erreur ? (
        <p className="traduction-erreur">
          La traduction ne s&apos;est pas chargée.{" "}
          <button type="button" onClick={() => setEssai((x) => x + 1)}>
            <RotateCw className="size-4" aria-hidden="true" />
            Réessayer
          </button>
        </p>
      ) : (
        <div className="traduction-attente" role="status">
          <span className="sr-only">La traduction arrive…</span>
          <span />
          <span />
          <span />
        </div>
      )}
      {(legende || (lue && onFermer)) && (
        <div className="traduction-pied">
          {legende && <p className="traduction-source">{insecables(legende)}</p>}
          {lue && onFermer && (
            <button type="button" className="traduction-refermer" onClick={onFermer}>
              <ChevronUp className="size-4" aria-hidden="true" />
              Refermer
            </button>
          )}
        </div>
      )}
    </section>
  );
}
