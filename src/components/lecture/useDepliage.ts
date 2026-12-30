"use client";

import { useLayoutEffect, useRef, useState } from "react";

/*
 * Déplier une image d'une liste : elle prend toute la largeur, et sa traduction s'ouvre dessous. L'image touchée reste
 * sous le doigt, chacune des autres glisse de son ancienne place à la nouvelle, et le début de la traduction se voit
 * sans que le haut de l'image sorte de l'écran.
 *
 * Dans la liste, chaque élément porte « data-image » (son fichier) et contient un « .capture-cadre » (l'image).
 */

const CALME = "(prefers-reduced-motion: reduce)";
/** Place gardée sous l'image ouverte pour que le début de la traduction se voie. */
const DEBUT_TRADUCTION = 220;
const MARGE_HAUT = 76;

type Releve = { touchee: string; haut: number; cadres: Map<string, DOMRect> };

export function useDepliage<T extends HTMLElement>() {
  const liste = useRef<T>(null);
  const releve = useRef<Releve | null>(null);
  const [depliee, setDepliee] = useState<string | null>(null);

  const elements = () => Array.from(liste.current?.querySelectorAll<HTMLElement>("[data-image]") ?? []);
  const cadreDe = (e: HTMLElement) => e.querySelector<HTMLElement>(".capture-cadre");

  const basculer = (fichier: string) => {
    const cadres = new Map<string, DOMRect>();
    for (const e of elements()) {
      const cadre = cadreDe(e);
      if (cadre) cadres.set(e.dataset.image ?? "", cadre.getBoundingClientRect());
    }
    releve.current = { touchee: fichier, haut: cadres.get(fichier)?.top ?? 0, cadres };
    setDepliee((d) => (d === fichier ? null : fichier));
  };

  useLayoutEffect(() => {
    const r = releve.current;
    releve.current = null;
    const touchee = r && elements().find((e) => e.dataset.image === r.touchee);
    const cadre = touchee && cadreDe(touchee);
    if (!r || !touchee || !cadre || !liste.current) return;
    // Une autre image a pu se replier au-dessus : on rattrape l'écart avant que l'œil ne le voie. Et quand on referme
    // depuis le bas d'une longue traduction, l'image revient en haut de l'écran au lieu de rester loin au-dessus.
    const ecart = cadre.getBoundingClientRect().top - (depliee === r.touchee ? r.haut : Math.max(r.haut, MARGE_HAUT));
    if (Math.abs(ecart) > 1) window.scrollBy({ top: ecart, behavior: "instant" });
    // Sur un téléphone, la bande d'images glisse jusqu'à celle qu'on vient d'ouvrir.
    if (liste.current.scrollWidth > liste.current.clientWidth + 1) liste.current.scrollTo({ left: touchee.offsetLeft - liste.current.offsetLeft, behavior: "instant" });
    // Mesuré avant le mouvement : pendant qu'il glisse, le cadre annonce encore son ancienne taille.
    const { top, bottom } = cadre.getBoundingClientRect();
    const calme = matchMedia(CALME).matches;
    if (!calme) {
      for (const e of elements()) {
        const avant = r.cadres.get(e.dataset.image ?? "");
        const c = cadreDe(e);
        if (!avant || !c) continue;
        const apres = c.getBoundingClientRect();
        const dx = avant.left - apres.left;
        const dy = avant.top - apres.top;
        const taille = e === touchee && apres.width > 0 ? avant.width / apres.width : 1;
        if ((Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(taille - 1) < 0.01) || Math.abs(dy) > window.innerHeight) continue;
        c.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${taille})` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(0.22, 0.8, 0.24, 1)" });
      }
    }
    if (depliee !== r.touchee) return;
    const manque = bottom + DEBUT_TRADUCTION - window.innerHeight;
    const defiler = top < MARGE_HAUT ? top - MARGE_HAUT : Math.min(Math.max(0, manque), top - MARGE_HAUT);
    if (Math.abs(defiler) > 1) window.scrollBy({ top: defiler, behavior: calme ? "instant" : "smooth" });
  }, [depliee]);

  return { liste, depliee, basculer };
}
