"use client";

import { useEffect, useState } from "react";

/*
 * Lecture des traductions d'images, une par une et à la demande. Chaque traduction n'est demandée qu'une fois par
 * visite ; le survol ou le premier contact du doigt la demande déjà, et elle est là quand l'image s'ouvre.
 */
const lues = new Map<string, Promise<string>>();

export function demanderTraduction(fichier: string): Promise<string> {
  let lecture = lues.get(fichier);
  if (!lecture) {
    lecture = fetch(`/fichiers/${fichier}/traduction`).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      const { texte } = (await r.json()) as { texte?: unknown };
      if (typeof texte !== "string") throw new Error("vide");
      return texte;
    });
    // Une coupure ne doit pas rester en mémoire : le prochain essai repart de zéro.
    lecture.catch(() => lues.delete(fichier));
    lues.set(fichier, lecture);
  }
  return lecture;
}

export type EtatTraduction = { fichier: string; texte: string | null; erreur: boolean };

/** La traduction de l'image ouverte. `essai` : l'augmenter relance une lecture qui a échoué. */
export function useTraduction(fichier: string, essai = 0): EtatTraduction {
  const [etat, setEtat] = useState<EtatTraduction>({ fichier: "", texte: null, erreur: false });
  useEffect(() => {
    let actuel = true;
    demanderTraduction(fichier).then(
      (texte) => actuel && setEtat({ fichier, texte, erreur: false }),
      () => actuel && setEtat({ fichier, texte: null, erreur: true }),
    );
    return () => {
      actuel = false;
    };
  }, [fichier, essai]);
  // Le texte d'une autre image ne s'affiche jamais, même un instant.
  return etat.fichier === fichier ? etat : { fichier, texte: null, erreur: false };
}
