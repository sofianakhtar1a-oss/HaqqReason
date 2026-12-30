"use client";

import Link from "next/link";
import { useState } from "react";
import type { ImageCitee } from "@/lib/index-sources";
import { insecables } from "@/lib/typographie";

/**
 * Les captures légendées, chacune entière, avec sa légende dessous et l'article où elle se trouve.
 * Une image qui n'est pas encore arrivée dans l'espace de stockage se retire d'elle-même.
 */
export function ImagesSources({ images }: { images: ImageCitee[] }) {
  const [absentes, setAbsentes] = useState<ReadonlySet<string>>(new Set());
  const retirer = (fichier: string) => setAbsentes((s) => (s.has(fichier) ? s : new Set(s).add(fichier)));
  const presentes = images.filter((i) => !absentes.has(i.fichier));
  if (presentes.length === 0) return null;
  return (
    <ul className="images-sources">
      {presentes.map((i) => (
        <li key={`${i.fichier} ${i.id}`}>
          <a href={`/fichiers/${i.fichier}`} target="_blank" rel="noopener" className="capture" aria-label={`Ouvrir l'image : ${i.legende}`}>
            <span className="capture-cadre">
              {/* Fichier privé délivré par l'application : l'optimiseur d'images n'y a pas accès. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/fichiers/${i.fichier}`}
                alt=""
                width={i.l || undefined}
                height={i.h || undefined}
                loading="lazy"
                decoding="async"
                onError={() => retirer(i.fichier)}
                ref={(el) => {
                  if (el?.complete && el.naturalWidth === 0 && el.currentSrc) retirer(i.fichier);
                }}
              />
            </span>
          </a>
          <p className="images-sources-legende">{insecables(i.legende)}</p>
          <Link href={`/explorer/article/${i.id}`}>{insecables(i.titre)}</Link>
        </li>
      ))}
    </ul>
  );
}
