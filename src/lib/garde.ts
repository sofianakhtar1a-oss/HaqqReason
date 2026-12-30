import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";

/*
 * Listes publiques gardées en mémoire (cache de données de Next), partagées entre tous les visiteurs.
 *
 * La bibliothèque compte des centaines d'articles et des milliers d'étiquettes : relire tout cela dans la base à chaque
 * visite prenait plus de dix secondes. Le contenu public change rarement ; il est donc lu une fois, puis resservi.
 *  - Un article publié, corrigé ou importé efface ces listes : chaque action du créateur appelle déjà revalidatePath.
 *  - Au bout de « secondes », la liste est relue derrière le visiteur, qui n'attend pas.
 *  - Une lecture qui échoue doit lever une erreur : elle n'est alors jamais gardée (« base injoignable » ne devient pas
 *    « bibliothèque vide » pour un quart d'heure).
 * À n'employer que pour du contenu publié, identique pour tout le monde.
 */
export function garder<A extends (string | number)[], R>(nom: string, lire: (...args: A) => Promise<R>, secondes = 900): (...args: A) => Promise<R> {
  return cache(unstable_cache(lire, ["bibliotheque", nom], { revalidate: secondes }));
}
