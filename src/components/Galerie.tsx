"use client";

import { Images } from "lucide-react";
import { useCallback, useEffect, useId, useState } from "react";
import { Capture } from "./Capture";
import { useDepliage } from "./lecture/useDepliage";
import { Visionneuse, type ImageMontree } from "./lecture/Visionneuse";

/*
 * Galerie d'un article : les captures et les scans qui appuient un passage, sous ce passage. Chaque image
 * est montrée entière et telle quelle ; sa légende se lit dessous, jamais par-dessus.
 *
 * On touche une image dont le texte n'est pas en français : elle s'agrandit sur place, et sa traduction s'ouvre
 * juste en dessous. On la touche encore : elle reprend sa taille. Une image sans traduction s'ouvre en plein écran.
 *
 * Une image qui n'est pas encore arrivée dans l'espace de stockage ne laisse aucun trou : sa vignette se
 * retire, et la galerie entière avec elle s'il n'en reste aucune.
 */

/** Vignettes montrées d'emblée ; les suivantes attendent un geste. */
const DEBUT = 12;

export function Galerie({ titre, images }: { titre: string; images: ImageMontree[] }) {
  const base = useId();
  const [absentes, setAbsentes] = useState<ReadonlySet<string>>(new Set());
  const [toutes, setToutes] = useState(false);
  const [ouverte, setOuverte] = useState<string | null>(null);
  const { liste, depliee, basculer } = useDepliage<HTMLDivElement>();
  const retirer = useCallback((fichier: string) => setAbsentes((s) => (s.has(fichier) ? s : new Set(s).add(fichier))), []);

  // « …#image-<fichier> » : on arrive d'une recherche, tout droit sur cette image, sa traduction ouverte.
  useEffect(() => {
    const visee = /^#image-([0-9a-f-]{36})$/.exec(window.location.hash)?.[1];
    const rang = visee ? images.findIndex((i) => i.fichier === visee) : -1;
    if (rang < 0) return;
    const montrer = setTimeout(() => {
      if (rang >= DEBUT) setToutes(true);
      requestAnimationFrame(() => {
        const e = liste.current?.querySelector<HTMLElement>(`[data-image="${visee}"]`);
        for (let d = e?.closest("details:not([open])"); d; d = d.parentElement?.closest("details:not([open])") ?? null) (d as HTMLDetailsElement).open = true;
        e?.scrollIntoView({ block: "center" });
        if (images[rang].traduite) basculer(images[rang].fichier);
      });
    }, 350);
    return () => clearTimeout(montrer);
    // Une seule fois, à l'arrivée sur la page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const presentes = images.filter((i) => !absentes.has(i.fichier));
  if (presentes.length === 0) return null;
  const montrees = toutes ? presentes : presentes.slice(0, presentes.length > DEBUT + 1 ? DEBUT : presentes.length);
  const nombre = `${presentes.length} image${presentes.length > 1 ? "s" : ""}`;
  return (
    <figure className="captures" data-nombre={Math.min(4, montrees.length)} data-depliee={depliee ? "" : undefined}>
      <figcaption className="captures-titre">
        <Images className="size-4" aria-hidden="true" />
        <span>
          {titre || "À l'appui"}
          <span className="captures-nombre"> : {nombre}</span>
        </span>
      </figcaption>
      <div ref={liste} className="captures-liste" role="list">
        {montrees.map((i, k) => (
          <div role="listitem" key={i.fichier} className="capture-cellule" data-image={i.fichier} data-depliee={depliee === i.fichier ? "" : undefined}>
            <Capture
              image={i}
              nom={`image ${k + 1} sur ${presentes.length}${i.legende ? ` : ${i.legende}` : ""}`}
              panneau={`${base}-${k}`}
              depliee={depliee === i.fichier}
              onBasculer={() => basculer(i.fichier)}
              onPlein={() => setOuverte(i.fichier)}
              onAbsente={() => retirer(i.fichier)}
            />
          </div>
        ))}
      </div>
      {montrees.length < presentes.length && (
        <button type="button" className="bouton bouton-discret captures-suite" onClick={() => setToutes(true)}>
          Voir les {presentes.length - montrees.length} autres images
        </button>
      )}
      <Visionneuse images={presentes} ouverte={ouverte} titre={titre} onChange={setOuverte} />
    </figure>
  );
}
