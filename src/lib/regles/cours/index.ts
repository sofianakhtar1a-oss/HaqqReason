import type { Cours, Lecon, Niveau, Section } from "../types";

/**
 * Les explications des leçons, rangées par section et par palier (A1-A2, B1-B2, C1-C2).
 * Chaque fichier n'est chargé que lorsqu'on ouvre une leçon de son palier : le parcours reste léger.
 */

export type Palier = "a" | "b" | "c";
export const palierDe = (niveau: Niveau): Palier => (niveau.startsWith("A") ? "a" : niveau.startsWith("B") ? "b" : "c");

type Fichier = { COURS: Record<string, Cours> };

/** Deux fichiers d'explications chargés ensemble, comme un seul. */
const reunir = async (a: Promise<Fichier>, b: Promise<Fichier>): Promise<Fichier> => {
  const [x, y] = await Promise.all([a, b]);
  return { COURS: { ...x.COURS, ...y.COURS } };
};

const FICHIERS: Record<Section["id"], Record<Palier, () => Promise<Fichier>>> = {
  conjugaison: {
    a: () => import("./conjugaison-a"),
    b: () => import("./conjugaison-b"),
    c: () => import("./conjugaison-c"),
  },
  grammaire: {
    a: () => import("./grammaire-a"),
    b: () => import("./grammaire-b"),
    c: () => import("./grammaire-c"),
  },
  // L'arabe : les leçons de départ et les leçons ajoutées (« -plus »), réunies.
  "ar-conjugaison": {
    a: () => reunir(import("./ar-conjugaison-a"), import("./ar-conjugaison-plus-a")),
    b: () => reunir(import("./ar-conjugaison-b"), import("./ar-conjugaison-plus-b")),
    c: () => reunir(import("./ar-conjugaison-c"), import("./ar-conjugaison-plus-c")),
  },
  "ar-grammaire": {
    a: () => reunir(import("./ar-grammaire-a"), import("./ar-grammaire-plus-a")),
    b: () => reunir(import("./ar-grammaire-b"), import("./ar-grammaire-plus-b")),
    c: () => reunir(import("./ar-grammaire-c"), import("./ar-grammaire-plus-c")),
  },
};

/** L'explication d'une leçon (null si elle n'en a pas encore). */
export async function chargerCours(section: Section["id"], lecon: Pick<Lecon, "id" | "niveau">): Promise<Cours | null> {
  const fichier = await FICHIERS[section][palierDe(lecon.niveau)]();
  return fichier.COURS[lecon.id] ?? null;
}

/** Tous les fichiers d'une section, pour les tests. */
export const fichiersDe = (section: Section["id"]) => FICHIERS[section];
