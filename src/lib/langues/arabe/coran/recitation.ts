/*
 * Les récitateurs : chaque verset est un fichier son d'EveryAyah (everyayah.com), écouté directement
 * par le navigateur (rien n'est copié dans l'application). Le nom du fichier : sourate et verset sur
 * trois chiffres (002255.mp3 pour al-Baqara 2:255). La basmala d'ouverture est celle de 1:1.
 */

export type IdRecitateur = "husary-muallim" | "husary" | "minshawi" | "afasy";

export const RECITATEURS: { id: IdRecitateur; nom: string; detail: string; dossier: string }[] = [
  { id: "husary-muallim", nom: "al-Ḥuṣarī, pour apprendre", detail: "La récitation d'enseignement (al-muṣḥaf al-muʿallim) : lente, chaque lettre détachée.", dossier: "Husary_Muallim_128kbps" },
  { id: "husary", nom: "al-Ḥuṣarī", detail: "Une récitation posée (murattal), au rythme ordinaire.", dossier: "Husary_128kbps" },
  { id: "minshawi", nom: "al-Minshāwī", detail: "Une récitation posée (murattal), très claire.", dossier: "Minshawy_Murattal_128kbps" },
  { id: "afasy", nom: "Mishary al-ʿAfāsī", detail: "Une récitation fluide et mélodieuse.", dossier: "Alafasy_128kbps" },
];

export const HOTE_RECITATIONS = "https://everyayah.com";

const trois = (n: number) => String(n).padStart(3, "0");

/** L'adresse du son d'un verset. */
export function urlVerset(r: IdRecitateur, s: number, v: number): string {
  const rec = RECITATEURS.find((x) => x.id === r) ?? RECITATEURS[0];
  return `${HOTE_RECITATIONS}/data/${rec.dossier}/${trois(s)}${trois(v)}.mp3`;
}

/** La basmala se récite avant le premier verset de chaque sourate, sauf al-Fātiḥa (où elle est le verset 1) et at-Tawba. */
export const basmalaAvant = (s: number, v: number) => v === 1 && s !== 1 && s !== 9;
