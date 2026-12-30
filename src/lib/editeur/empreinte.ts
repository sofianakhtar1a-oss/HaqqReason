type Bloc = { type?: string; content?: unknown[] };

/**
 * Le texte d'un article tel qu'il compte : sans les lignes vides de la fin.
 * L'éditeur en ajoute une tout seul quand l'article se termine par un bloc (source, lien, encadré) ;
 * ce n'est pas une modification de l'auteur, et ouvrir un article ne doit rien enregistrer.
 */
export function empreinteTexte(document: unknown): string {
  const blocs = [...((document as { content?: Bloc[] } | null)?.content ?? [])];
  while (blocs.length > 0) {
    const dernier = blocs[blocs.length - 1];
    if (dernier.type !== "paragraph" || (dernier.content?.length ?? 0) > 0) break;
    blocs.pop();
  }
  return JSON.stringify(blocs);
}
