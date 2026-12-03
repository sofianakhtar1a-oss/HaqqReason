"use client";

import { createContext, useContext } from "react";
import { type ConfigLangue, contientArabe, LANGUES } from "@/lib/langues/langue";
import type { Theme } from "@/lib/langues/types";

/*
 * La langue de l'écran : chaque partie du Truchement (vocabulaire, séances, dictionnaire, règles…)
 * la lit pour choisir ses données, sa voix et son sens d'écriture. Sans fournisseur : l'anglais.
 */
export type Langue = ConfigLangue & {
  /** Les thèmes de vocabulaire de cette langue (l'anglais lit les siens dans les textes du module). */
  themes?: Theme[];
  /** Les mots par fréquence, cent par cent (l'arabe) : des « thèmes » de plus, rangés à part. */
  bandes?: Theme[];
  /** Les classes à poser sur chaque racine de l'écran (les polices de la langue), fenêtres comprises. */
  classes?: string;
};

const Contexte = createContext<Langue>(LANGUES.en);

export function FournisseurLangue({ langue, children }: { langue: Langue; children: React.ReactNode }) {
  return <Contexte.Provider value={langue}>{children}</Contexte.Provider>;
}

export const useLangue = () => useContext(Contexte);

/** Les attributs d'un texte de la langue apprise. */
export type AttributsCible = { lang: string; dir?: "auto" };
export type Cible = (texte?: string) => AttributsCible;

/**
 * Les attributs (lang, dir) d'un texte dans la langue apprise. L'anglais garde lang="en" partout,
 * comme avant. En arabe, le texte qui contient des lettres arabes reçoit lang="ar", le reste lang="fr",
 * et dir="auto" : chaque bloc prend le sens de son contenu (de droite à gauche pour l'arabe).
 */
export function useCible(): Cible {
  const { code } = useLangue();
  if (code !== "ar") return () => ({ lang: code });
  return (texte) => ({ lang: texte === undefined || contientArabe(texte) ? "ar" : "fr", dir: "auto" });
}
