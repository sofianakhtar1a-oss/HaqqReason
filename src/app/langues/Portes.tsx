"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { useAccesComplet } from "@/lib/client/acces";
import type { CodeLangue } from "@/lib/langues/langue";

/* Les petites pièces vivantes de l'entrée du Truchement. */

const CLE = "haqqreason-langue";

/** Retient la dernière langue ouverte (pour la signaler à l'entrée). */
export function retenirLangue(code: CodeLangue) {
  try {
    window.localStorage.setItem(CLE, code);
  } catch {
    /* stockage indisponible : sans importance */
  }
}

const lire = () => {
  try {
    return window.localStorage.getItem(CLE);
  } catch {
    return null;
  }
};

/** « Reprendre ici » sur la porte de la dernière langue ouverte. */
export function DerniereLangue({ code }: { code: CodeLangue }) {
  const derniere = useSyncExternalStore(
    () => () => undefined,
    lire,
    () => null,
  );
  if (derniere !== code) return null;
  return <span className="lp-reprendre">Reprendre ici</span>;
}

/**
 * Les anciens liens de l'anglais (/langues#vocabulaire/…, favoris, applications installées) :
 * ils menaient à l'anglais, ils y mènent toujours.
 */
export function AncienLien() {
  useEffect(() => {
    if (window.location.hash.length > 1) window.location.replace(`/langues/anglais${window.location.hash}`);
  }, []);
  return null;
}

export function Quitter() {
  const accesComplet = useAccesComplet();
  if (!accesComplet) return null;
  return (
    <Link href="/utilisateur" className="calame-sortie" data-portail="Les espaces" data-portail-sur="Mode utilisateur" data-portail-accent="or">
      Quitter
    </Link>
  );
}
