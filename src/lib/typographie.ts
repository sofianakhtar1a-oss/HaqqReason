/**
 * Espaces insécables du français, pour l'affichage seulement.
 * Une ligne ne doit jamais commencer par « : », « ; », « ? », « ! » ou un guillemet fermant,
 * ni finir par un guillemet ouvrant. Le texte enregistré, lui, n'est pas modifié.
 */
export function insecables(texte: string): string {
  return texte.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
}
