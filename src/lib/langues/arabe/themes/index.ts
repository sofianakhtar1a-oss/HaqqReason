/*
 * Le vocabulaire arabe du Polyglotte (arabe → français) : un seul ensemble de mots, rangés en 42 thèmes,
 * du A1 au C2, chaque thème du plus simple au plus soutenu (scripts/langues/arabe/unifie/construire.mts).
 * Les anciens thèmes et la liste par fréquence, d'où viennent les mots déjà là, sont dans anciens.ts.
 */
import type { Entree, Theme } from "../../types";
import { THEMES_UNIFIES_AR } from "./unifie/index";

export const THEMES_AR: Theme[] = THEMES_UNIFIES_AR;

/** Plus de liste à part : tous les mots sont rangés dans les thèmes (le vocabulaire ne fait qu'une section). */
export const BANDES_AR: Theme[] = [];

/** Tous les mots arabes, chacun une seule fois. */
export const TOUTES_LES_ENTREES_AR: Entree[] = (() => {
  const vus = new Set<string>();
  return THEMES_AR.flatMap((t) => t.entrees).filter((e) => !vus.has(e.id) && !!vus.add(e.id));
})();
