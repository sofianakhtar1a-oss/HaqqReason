"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { ImageCitee } from "@/lib/index-sources";
import type { Passage } from "@/lib/occurrences-texte";
import { insecables } from "@/lib/typographie";
import { Capture } from "../Capture";
import { useDepliage } from "../lecture/useDepliage";
import { Visionneuse, type ImageMontree } from "../lecture/Visionneuse";

/** `extrait` : le passage de la traduction où se trouvent les mots cherchés. */
export type ImageDeListe = ImageCitee & { extrait?: Passage };

/**
 * Les captures légendées, chacune entière, avec sa légende dessous et l'article où elle se trouve. On touche une image
 * pour lire sa traduction, comme dans les articles. Une image qui n'est pas encore arrivée dans l'espace de stockage se
 * retire d'elle-même.
 */
export function ImagesSources({ images, traduites }: { images: ImageDeListe[]; traduites: string[] }) {
  const base = useId();
  const [absentes, setAbsentes] = useState<ReadonlySet<string>>(new Set());
  const [ouverte, setOuverte] = useState<string | null>(null);
  const { liste, depliee, basculer } = useDepliage<HTMLUListElement>();
  const retirer = (fichier: string) => setAbsentes((s) => (s.has(fichier) ? s : new Set(s).add(fichier)));

  const presentes = images.filter((i) => !absentes.has(i.fichier));
  if (presentes.length === 0) return null;
  const pretes = new Set(traduites);
  const premiere = presentes.find((i) => pretes.has(i.fichier))?.fichier;
  const montrees: ImageMontree[] = presentes.map((i) => ({ fichier: i.fichier, legende: i.legende, alt: "", l: i.l, h: i.h, traduite: pretes.has(i.fichier), invite: i.fichier === premiere }));
  return (
    <>
      <ul ref={liste} className="images-sources">
        {presentes.map((i, k) => (
          <li key={`${i.fichier} ${i.id}`} data-image={i.fichier} data-depliee={depliee === i.fichier ? "" : undefined} className="capture-cellule">
            <Capture
              image={montrees[k]}
              nom={`image${i.legende ? ` : ${i.legende}` : ` de l'article ${i.titre}`}`}
              panneau={`${base}-${k}`}
              depliee={depliee === i.fichier}
              onBasculer={() => basculer(i.fichier)}
              onPlein={() => setOuverte(i.fichier)}
              onAbsente={() => retirer(i.fichier)}
              sansLegende
            />
            {depliee !== i.fichier && i.legende && <p className="images-sources-legende">{insecables(i.legende)}</p>}
            {depliee !== i.fichier && i.extrait && (
              <p className="images-sources-legende">
                {i.extrait.segments.map((x, j) => (x.marque ? <mark key={j}>{x.texte}</mark> : <span key={j}>{insecables(x.texte)}</span>))}
              </p>
            )}
            <Link href={`/explorer/article/${i.id}#image-${i.fichier}`}>{insecables(i.titre)}</Link>
          </li>
        ))}
      </ul>
      <Visionneuse images={montrees} ouverte={ouverte} titre="Pages en images" onChange={setOuverte} />
    </>
  );
}
