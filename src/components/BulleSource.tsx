"use client";

import { ArrowDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/*
 * Les sources, sous le doigt du lecteur.
 * Toucher un petit numéro montre la source sur place, sans perdre sa ligne ; « Voir dans la liste » descend à la liste
 * complète. Depuis la liste, une flèche remonte au passage, en ouvrant la section repliée où il se trouve.
 * Sans JavaScript, ou sur un navigateur trop ancien, le numéro reste un simple lien vers la liste.
 */

const MARGE = 12;

/** Ouvre les sections repliées autour d'un passage : le navigateur peut alors y descendre. */
function ouvrirParents(cible: Element) {
  for (let d = cible.closest("details"); d; d = d.parentElement?.closest("details") ?? null) d.open = true;
}

export function BulleSource() {
  const boite = useRef<HTMLDivElement>(null);
  const texte = useRef<HTMLParagraphElement>(null);
  const [source, setSource] = useState<{ numero: string; cible: string } | null>(null);

  useEffect(() => {
    const bulle = boite.current;
    const article = bulle?.parentElement;
    if (!bulle || !article) return;

    const surClic = (e: MouseEvent) => {
      // Un clic avec une touche garde son sens habituel : ouvrir dans un nouvel onglet.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const lien = (e.target as Element).closest<HTMLAnchorElement>("a[data-renvoi], a[data-retour]");
      const cible = lien && document.getElementById(decodeURIComponent(lien.hash.slice(1)));
      if (!lien || !cible) return;

      if (lien.dataset.retour !== undefined) {
        ouvrirParents(cible);
        // Un numéro rangé dans la version « dessin » d'un schéma n'est pas à l'écran : on montre le schéma.
        if (cible.getClientRects().length === 0) {
          e.preventDefault();
          cible.closest("figure")?.scrollIntoView({ block: "center" });
        }
        return;
      }

      const reference = cible.querySelector("[data-reference]");
      if (!reference || !texte.current || typeof bulle.showPopover !== "function") return;
      e.preventDefault();
      texte.current.replaceChildren(...[...reference.childNodes].map((n) => n.cloneNode(true)));
      setSource({ numero: lien.textContent ?? "", cible: lien.hash });

      // Sous le numéro, ou au-dessus s'il n'y a pas la place. Sur un téléphone, la feuille de style la colle en bas de l'écran.
      const r = lien.getBoundingClientRect();
      bulle.style.left = "0px";
      bulle.style.top = "0px";
      if (!bulle.matches(":popover-open")) bulle.showPopover();
      const { width, height } = bulle.getBoundingClientRect();
      const gauche = Math.min(Math.max(MARGE, r.left + r.width / 2 - width / 2), document.documentElement.clientWidth - width - MARGE);
      const dessous = r.bottom + MARGE;
      const haut = dessous + height > window.innerHeight && r.top - MARGE - height > 0 ? r.top - MARGE - height : dessous;
      bulle.style.left = `${gauche + window.scrollX}px`;
      bulle.style.top = `${haut + window.scrollY}px`;
      bulle.focus({ preventScroll: true });
    };

    article.addEventListener("click", surClic);
    return () => article.removeEventListener("click", surClic);
  }, []);

  const fermer = () => boite.current?.hidePopover();

  return (
    <div ref={boite} popover="auto" tabIndex={-1} className="bulle-source" role="dialog" aria-label={source ? `Source ${source.numero}` : "Source"}>
      <div className="bulle-source-tete">
        <span className="source-libelle">Source {source?.numero}</span>
        <button type="button" className="bulle-source-fermer" aria-label="Fermer" onClick={fermer}>
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <p ref={texte} className="bulle-source-texte" />
      {source && (
        <a href={source.cible} className="bulle-source-liste" onClick={fermer}>
          <ArrowDown className="size-4" aria-hidden="true" />
          Voir dans la liste des sources
        </a>
      )}
    </div>
  );
}
