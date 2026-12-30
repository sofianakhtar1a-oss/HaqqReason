/**
 * Liens entre articles : on écrit [[Titre d'un article]] ou [[Titre|texte affiché]] dans le texte.
 * Partagé entre le serveur (enregistrement) et l'affichage.
 */
export const RE_LIEN_INTERNE = /\[\[([^[\]\n]{1,300})\]\]/g;

/** Sépare « Titre|texte affiché ». */
export function partiesLien(brut: string): { cible: string; texte: string } {
  const i = brut.indexOf("|");
  const cible = (i >= 0 ? brut.slice(0, i) : brut).trim();
  const texte = (i >= 0 ? brut.slice(i + 1) : brut).trim() || cible;
  return { cible, texte };
}

/** Titres visés par les liens d'un texte (sans doublon, 200 au plus). */
export function extraireLiens(texte: string): string[] {
  const vus = new Map<string, string>();
  for (const m of texte.matchAll(RE_LIEN_INTERNE)) {
    const { cible } = partiesLien(m[1]);
    if (cible && !vus.has(cible.toLowerCase())) vus.set(cible.toLowerCase(), cible);
    if (vus.size >= 200) break;
  }
  return [...vus.values()];
}

/** Lien résolu : l'article visé, ou null si aucun article ne porte (encore) ce titre. */
export type LiensResolus = Record<string, { id: string; titre: string } | null>;

// ----------------------------------------------------------------------
// Liens dans un texte nu (case d'un tableau, élément d'un schéma)
// ----------------------------------------------------------------------

const RE_LIEN_POSE = /\[\[@([0-9a-f-]{36})\|([^[\]\n]+)\]\]/g;

/** Remplace chaque titre par l'article trouvé : [[@identifiant|texte]]. Un titre sans article ne garde que son texte. */
export function poserLiens(t: string, liens: LiensResolus): string {
  if (!t.includes("[[")) return t;
  return t.replace(RE_LIEN_INTERNE, (_, brut: string) => {
    const { cible, texte } = partiesLien(brut);
    const article = liens[cible];
    return article ? `[[@${article.id}|${texte}]]` : texte;
  });
}

/** Découpe un texte dont les liens sont posés : du texte, et des liens. */
export function morceauxAvecLiens(t: string): (string | { id: string; texte: string })[] {
  if (!t.includes("[[")) return [t];
  const sortie: (string | { id: string; texte: string })[] = [];
  let position = 0;
  for (const m of t.matchAll(RE_LIEN_POSE)) {
    if (m.index > position) sortie.push(t.slice(position, m.index));
    sortie.push({ id: m[1], texte: m[2] });
    position = m.index + m[0].length;
  }
  if (position < t.length) sortie.push(t.slice(position));
  return sortie;
}

/** Les liens réduits à leur texte, posés ou non : pour un dessin ou une étiquette d'accessibilité. */
export const sansLiens = (t: string): string => (t.includes("[[") ? t.replace(RE_LIEN_INTERNE, (_, brut: string) => partiesLien(brut).texte) : t);
