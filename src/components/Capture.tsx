"use client";

import { MousePointerClick } from "lucide-react";
import type { MouseEvent } from "react";
import { demanderTraduction } from "@/lib/client/traductions";
import { TraductionImage } from "./lecture/TraductionImage";
import type { ImageMontree } from "./lecture/Visionneuse";

type Props = {
  image: ImageMontree;
  /** « image 3 sur 8 », dit aux lecteurs d'écran. */
  nom: string;
  /** Identifiant donné au panneau de la traduction. */
  panneau: string;
  depliee: boolean;
  onBasculer: () => void;
  onPlein: () => void;
  onAbsente: () => void;
  /** Sur la page des sources, la légende s'affiche déjà sous l'image. */
  sansLegende?: boolean;
};

/**
 * Une image d'article, entière et telle quelle. Si une traduction l'accompagne, on la touche pour l'ouvrir : l'image
 * s'agrandit et le texte français se lit juste en dessous. Sinon, elle s'ouvre en plein écran. Sans JavaScript, c'est
 * un simple lien vers l'image.
 */
export function Capture({ image: i, nom, panneau, depliee, onBasculer, onPlein, onAbsente, sansLegende = false }: Props) {
  const toucher = (e: MouseEvent<HTMLAnchorElement>) => {
    // Un clic avec une touche garde son sens habituel : ouvrir dans un nouvel onglet.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (i.traduite) onBasculer();
    else onPlein();
  };
  const legende = i.legende && !sansLegende ? i.legende : "";
  return (
    <>
      <a
        href={`/fichiers/${i.fichier}`}
        target="_blank"
        rel="noopener"
        className="capture"
        data-traduite={i.traduite ? "" : undefined}
        aria-label={i.traduite ? `${depliee ? "Refermer" : "Lire"} la traduction en français, ${nom}` : `Agrandir l'${nom}`}
        {...(i.traduite ? { role: "button", "aria-expanded": depliee, "aria-controls": depliee ? panneau : undefined } : {})}
        onClick={toucher}
        onKeyDown={(e) => {
          // Un bouton répond aussi à la barre d'espace ; Échap referme.
          if (!i.traduite || !(e.key === " " || (e.key === "Escape" && depliee))) return;
          e.preventDefault();
          onBasculer();
        }}
        onPointerEnter={() => {
          if (i.traduite) demanderTraduction(i.fichier).catch(() => undefined);
        }}
      >
        <span className="capture-cadre">
          {/* Fichier privé délivré par l'application : l'optimiseur d'images n'y a pas accès. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/fichiers/${i.fichier}`}
            alt={i.alt || i.legende}
            width={i.l || undefined}
            height={i.h || undefined}
            loading="lazy"
            decoding="async"
            onError={onAbsente}
            // L'image a pu échouer avant que la page ne soit interactive.
            ref={(el) => {
              if (el?.complete && el.naturalWidth === 0 && el.currentSrc) onAbsente();
            }}
          />
        </span>
        {i.invite && i.traduite && !depliee && (
          <span className="capture-invite" aria-hidden="true">
            <MousePointerClick className="size-5" />
            <span>
              <span className="invite-souris">Clique sur</span>
              <span className="invite-doigt">Touche</span> l&apos;image pour lire sa traduction en français
            </span>
          </span>
        )}
        {legende && !depliee && (
          <span className="capture-legende" aria-hidden="true">
            {legende}
          </span>
        )}
      </a>
      {depliee && <TraductionImage id={panneau} fichier={i.fichier} legende={i.legende} onPlein={onPlein} onFermer={onBasculer} />}
    </>
  );
}
