"use client";

import { useEffect, useState } from "react";
import type { EntreeSommaire } from "@/lib/sommaire";

/** Sommaire flottant : suit la lecture et met en avant la section en cours. */
export function Sommaire({ entrees }: { entrees: EntreeSommaire[] }) {
  const [actif, setActif] = useState<string | null>(entrees[0]?.id ?? null);

  useEffect(() => {
    const titres = entrees.map((e) => document.getElementById(e.id)).filter((x): x is HTMLElement => x !== null);
    if (titres.length === 0) return;
    // Un titre compte dès qu'il a franchi le premier tiers de l'écran, même s'il est déjà loin au-dessus :
    // la section en cours est le dernier titre franchi, y compris après un saut ou un défilement rapide.
    const franchis = new Set<string>();
    const observateur = new IntersectionObserver(
      (vus) => {
        for (const v of vus) {
          if (v.isIntersecting) franchis.add(v.target.id);
          else franchis.delete(v.target.id);
        }
        const dernier = titres.filter((x) => franchis.has(x.id)).at(-1);
        setActif((dernier ?? titres[0]).id);
      },
      { rootMargin: "1000000px 0px -70% 0px" },
    );
    titres.forEach((t) => observateur.observe(t));
    return () => observateur.disconnect();
  }, [entrees]);

  if (entrees.length < 2) return null;
  const liste = (
    <ol className="sommaire-liste">
      {entrees.map((e) => (
        <li key={e.id} data-niveau={e.niveau}>
          <a href={`#${e.id}`} aria-current={actif === e.id ? "location" : undefined}>
            {e.texte}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <>
      <details className="sommaire-mobile verre masque-immersif xl:hidden">
        <summary>Sommaire</summary>
        {liste}
      </details>
      <nav className="sommaire-flottant masque-immersif hidden xl:block" aria-label="Sommaire de l'article">
        <p className="sommaire-titre">Sommaire</p>
        {liste}
      </nav>
    </>
  );
}
