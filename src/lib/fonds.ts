/**
 * Un « fonds » : fichier privé de catégories et d'articles déjà mis en page, importé depuis l'espace créateur
 * (Outils › Importer). Partagé entre la page (lecture du fichier) et le serveur (enregistrement).
 */
export const FORMAT_FONDS = "haqqreason-fonds";

export type CategorieFonds = {
  /** Identifiant stable dans le fichier : il évite les doublons d'un import à l'autre. */
  cle: string;
  /** Adresse du bloc : veracite-de-l-islam, defense-de-l-islam, refutation-des-autres-croyances… */
  bloc: string;
  /** Clé de la catégorie parente, ou null à la racine du bloc. */
  parent: string | null;
  titre: string;
  description: string;
  icone: string;
  ordre: number;
};

export type ArticleFonds = {
  cle: string;
  categorie: string;
  titre: string;
  resume: string;
  etiquettes: string[];
  ordre: number;
  /** Document au format de l'éditeur (voir document-schema.ts). */
  contenu: unknown;
};

/** Deux articles du fonds n'en font plus qu'un : « de » repasse en brouillon, et son adresse mène à « vers ». */
export type FusionFonds = { de: string; vers: string };

export type Fonds = { format: typeof FORMAT_FONDS; version: 1; source: string; titre: string; categories: CategorieFonds[]; articles: ArticleFonds[]; fusions: FusionFonds[] };

export type BilanFonds = { crees: number; modifies: number; inchanges: number; laisses: string[]; erreurs: string[] };
export type RetourFonds = { ok: true; bilan: BilanFonds } | { ok: false; message: string };

/** Lit le fichier choisi ; rend un message clair s'il ne convient pas. */
export function lireFonds(texte: string): { ok: true; fonds: Fonds } | { ok: false; message: string } {
  let brut: unknown;
  try {
    brut = JSON.parse(texte.replace(/^\ufeff/, ""));
  } catch {
    return { ok: false, message: "Ce fichier est abîmé : il ne se lit pas." };
  }
  const f = brut as Partial<Fonds> | null;
  if (!f || f.format !== FORMAT_FONDS || f.version !== 1 || !Array.isArray(f.categories) || !Array.isArray(f.articles) || typeof f.source !== "string") {
    return { ok: false, message: "Ce fichier n'est pas un fonds préparé pour HaqqReason." };
  }
  return {
    ok: true,
    fonds: { format: FORMAT_FONDS, version: 1, source: f.source, titre: typeof f.titre === "string" ? f.titre : f.source, categories: ordonner(f.categories), articles: f.articles, fusions: lireFusions(f.fusions) },
  };
}

/** Ne garde que les fusions bien formées, et une seule par article réuni. */
export function lireFusions(brut: unknown): FusionFonds[] {
  if (!Array.isArray(brut)) return [];
  const sortie = new Map<string, FusionFonds>();
  for (const x of brut as Partial<FusionFonds>[]) {
    if (typeof x?.de === "string" && typeof x.vers === "string" && x.de && x.vers && x.de !== x.vers) sortie.set(x.de, { de: x.de, vers: x.vers });
  }
  return [...sortie.values()];
}

/** Parents avant enfants. */
export function ordonner(categories: CategorieFonds[]): CategorieFonds[] {
  const parCle = new Map(categories.map((c) => [c.cle, c]));
  const vues = new Set<string>();
  const sortie: CategorieFonds[] = [];
  const visiter = (c: CategorieFonds, profondeur: number) => {
    if (vues.has(c.cle) || profondeur > 50) return;
    const parent = c.parent ? parCle.get(c.parent) : undefined;
    if (parent) visiter(parent, profondeur + 1);
    if (vues.has(c.cle)) return;
    vues.add(c.cle);
    sortie.push(c);
  };
  for (const c of categories) visiter(c, 0);
  return sortie;
}

/** Images envoyées ensemble (un lien d'envoi par image). */
export const LOT_IMAGES = 12;

/*
 * L'identifiant d'une image de fonds est calculé d'avance : ses 16 premiers caractères sont l'empreinte que
 * porte le nom de son fichier (« image0-437a4c989e8ca6cf.jpg »), les 16 autres viennent de l'article. Le
 * navigateur retrouve donc chaque image dans un dossier sans qu'on lui donne de liste.
 */
export const cleImageFonds = (id: string): string => id.replaceAll("-", "").slice(0, 16).toLowerCase();
export const cleNomImage = (nom: string): string => /-([0-9a-f]{16})(?:\.\w+)?$/i.exec(nom)?.[1].toLowerCase() ?? "";

/** Lots d'articles envoyés l'un après l'autre : assez petits pour la limite du serveur (4 Mo). */
export function decouperEnLots(articles: ArticleFonds[], maxOctets = 1_500_000, maxArticles = 6): ArticleFonds[][] {
  const lots: ArticleFonds[][] = [];
  let lot: ArticleFonds[] = [];
  let poids = 0;
  for (const a of articles) {
    const p = JSON.stringify(a).length * 1.2;
    if (lot.length > 0 && (poids + p > maxOctets || lot.length >= maxArticles)) {
      lots.push(lot);
      lot = [];
      poids = 0;
    }
    lot.push(a);
    poids += p;
  }
  if (lot.length > 0) lots.push(lot);
  return lots;
}
