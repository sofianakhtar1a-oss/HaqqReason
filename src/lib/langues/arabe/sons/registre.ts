/*
 * Les vrais sons de l'arabe : ce que la voix du téléphone ne garantit pas, un enregistrement le garantit.
 *
 * Un son se retrouve par le texte EXACT que la voix aurait reçu (texteArabeDit : texte vocalisé, façon
 * de lire comprise) : « كِتَابٌ » lu à la pause et « كِتَابٌ » lu en entier sont deux sons différents.
 * Son empreinte (14 chiffres hexadécimaux) nomme le fichier et range le son dans l'une des 16 tranches
 * du registre public, chargées d'avance pour que le choix entre le vrai son et la voix de secours se
 * fasse sans attendre, dans le geste même (iOS refuse de jouer un son demandé après une attente).
 *
 * Règle d'or : un son ne joue pour l'élève que s'il est « validé » : il vient d'une source d'autorité
 * qui dit exactement ce texte, ou une oreille qualifiée (le créateur) l'a écouté et gardé.
 */

/** Ce qu'il advient d'un son : seul « valide » joue pour l'élève. */
export type StatutSon = "valide" | "a-valider" | "refuse";

/** D'où vient le son. */
export type OrigineSon = "enregistrement" | "generation" | "source";

export type EntreeSon = {
  /** Le texte exact que la voix aurait reçu. */
  t: string;
  /** Chemin du fichier dans l'espace public des sons. */
  c: string;
  s: StatutSon;
  o: OrigineSon;
  /** Qui parle, ou quelle voix (pour les crédits). */
  q?: string;
  /** Commentaire de validation (« la fin est coupée »…). */
  n?: string;
  /** Dernière modification (ISO). */
  m: string;
  /** Rang de priorité pour la validation (1 : parcours de lecture… 7 : histoires). */
  p?: number;
};

export type Registre = { v: number; sons: Record<string, EntreeSon> };

/** Ce qu'on joue : un fichier entier, ou un passage (en secondes) d'un fichier plus long. */
export type SonJouable = { src: string; debut?: number; fin?: number };

/** L'espace public (Supabase Storage) qui garde les sons et le registre publié. */
export const ESPACE_SONS = "sons-arabe";

/** Types de fichiers sonores acceptés (enregistrements du navigateur, fichiers générés). */
export const TYPES_SONS = ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg", "audio/aac", "audio/wav", "audio/x-m4a"] as const;

/** Le texte tel qu'on le compare : forme Unicode normalisée, espaces simples. */
export function texteCanonique(dit: string): string {
  return dit.normalize("NFC").replace(/\s+/g, " ").trim();
}

/**
 * Empreinte d'un texte dit : 53 bits (cyrb53) en 14 chiffres hexadécimaux. Stable d'une version à
 * l'autre : elle nomme les fichiers déjà enregistrés.
 */
export function empreinteSon(dit: string): string {
  const s = texteCanonique(dit);
  let h1 = 0xdeadbeef ^ 0x5eed;
  let h2 = 0x41c6ce57 ^ 0x5eed;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const n = 4294967296 * (2097151 & h2) + (h1 >>> 0);
  return n.toString(16).padStart(14, "0");
}

/** La tranche du registre public où se range une empreinte (« 0 » à « f » : seize tranches). */
export const trancheDe = (empreinte: string) => empreinte.slice(0, 1);

/** Chemins dans l'espace public. */
export const CHEMINS = {
  index: "registre/index.json",
  tranche: (t: string) => `registre/t-${t}.json`,
  /** Chaque prise a son propre nom (une nouvelle prise ne remplace jamais un fichier déjà en cache). */
  fichier: (empreinte: string, prise: string, extension: string) => `sons/${empreinte.slice(0, 1)}/${empreinte}-${prise}.${extension}`,
};

/** Une tranche publiée : empreinte → [chemin du fichier, version]. Seuls les sons validés y figurent. */
export type Tranche = Record<string, [string, number]>;

/** L'index publié : version du registre, tranches non vides, nombre de sons validés. */
export type IndexPublic = { v: number; t: string[]; n: number };

/** Extension de fichier pour un type sonore. */
export function extensionSon(type: string): string {
  const t = type.split(";")[0].trim();
  if (t === "audio/webm") return "webm";
  if (t === "audio/ogg") return "ogg";
  if (t === "audio/mpeg") return "mp3";
  if (t === "audio/wav") return "wav";
  return "m4a";
}

/** Les tranches publiques tirées du registre complet : les sons validés seulement. */
export function tranchesPubliques(registre: Registre): Map<string, Tranche> {
  const tranches = new Map<string, Tranche>();
  for (const [e, x] of Object.entries(registre.sons)) {
    if (x.s !== "valide") continue;
    const t = trancheDe(e);
    const tr = tranches.get(t) ?? {};
    tr[e] = [x.c, Date.parse(x.m) || 0];
    tranches.set(t, tr);
  }
  return tranches;
}
