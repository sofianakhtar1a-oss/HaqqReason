/*
 * Le compte affiché sur un dossier. La base compte ce qui est rangé directement dans une catégorie ;
 * un dossier doit annoncer tout ce que l'on trouve en l'ouvrant, sous-dossiers compris.
 */

export type Compteur = { sous_categories: number; articles: number };

type Noeud = { id: string; parent_id: string | null };

/** Les catégories demandées, suivies de toutes celles qu'elles contiennent. */
export function avecDescendantes(ids: string[], arbre: Noeud[]): string[] {
  const enfants = enfantsParParent(arbre);
  const vues = new Set(ids);
  const file = [...ids];
  for (let i = 0; i < file.length; i++) {
    for (const enfant of enfants.get(file[i]) ?? []) {
      if (vues.has(enfant)) continue;
      vues.add(enfant);
      file.push(enfant);
    }
  }
  return file;
}

/** Pour chaque catégorie demandée : ses sous-catégories directes et le total des articles de toute la branche. */
export function cumulerContenus(ids: string[], arbre: Noeud[], directs: ReadonlyMap<string, Compteur>): Map<string, Compteur> {
  const resultat = new Map<string, Compteur>();
  for (const id of ids) {
    const direct = directs.get(id);
    if (!direct) continue;
    const articles = avecDescendantes([id], arbre).reduce((somme, c) => somme + (directs.get(c)?.articles ?? 0), 0);
    resultat.set(id, { sous_categories: direct.sous_categories, articles });
  }
  return resultat;
}

function enfantsParParent(arbre: Noeud[]): Map<string, string[]> {
  const enfants = new Map<string, string[]>();
  for (const { id, parent_id } of arbre) {
    if (!parent_id) continue;
    const liste = enfants.get(parent_id);
    if (liste) liste.push(id);
    else enfants.set(parent_id, [id]);
  }
  return enfants;
}

/** « 9 catégories, 97 articles », sous la porte d'un bloc. */
export function contenuDuBloc(categories: number, articles: number): string {
  if (categories === 0) return "Bientôt disponible";
  const dossiers = categories === 1 ? "1 catégorie" : `${categories} catégories`;
  if (articles === 0) return dossiers;
  return `${dossiers}, ${articles === 1 ? "1 article" : `${articles.toLocaleString("fr-FR")} articles`}`;
}
