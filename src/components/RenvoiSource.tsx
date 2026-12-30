import { Fragment } from "react";
import { morceauxAvecLiens } from "@/lib/liens";
import { morceauxAvecRenvois } from "@/lib/renvois";

/*
 * Le petit numéro qui, dans le texte, mène à une source.
 * C'est un vrai lien vers la liste « Sources » ; BulleSource le rend plus commode en montrant la source sur place.
 */
export function RenvoiSource({ numero, rang, ancre = "" }: { numero: number; rang: number; ancre?: string }) {
  return (
    <sup className="renvoi-source" id={`${ancre}renvoi-${numero}-${rang}`}>
      <a href={`#${ancre}source-${numero}`} data-renvoi="" aria-label={`Source ${numero}`}>
        {numero}
      </a>
    </sup>
  );
}

/** Texte nu d'un tableau ou d'un schéma, dont les renvois sont déjà numérotés et les liens déjà posés. */
export function TexteRenvois({ texte, ancre = "" }: { texte: string; ancre?: string }) {
  if (!texte.includes("[^") && !texte.includes("[[")) return texte;
  return morceauxAvecRenvois(texte).map((m, i) =>
    typeof m === "string" ? (
      <Fragment key={i}>
        {morceauxAvecLiens(m).map((l, j) =>
          typeof l === "string" ? (
            l
          ) : (
            <a key={j} href={`/explorer/article/${l.id}`} className="lien-interne">
              {l.texte}
            </a>
          ),
        )}
      </Fragment>
    ) : (
      <RenvoiSource key={i} numero={m.numero} rang={m.rang} ancre={ancre} />
    ),
  );
}
