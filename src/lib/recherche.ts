import "server-only";
import { rechercherOccurrences, type BilanOccurrences } from "./occurrences";
import type { Passage } from "./occurrences-texte";
import { sessionCreateurVisible } from "./session";
import { dbAdmin, dbPublic } from "./supabase";
import { estUuid } from "./validation";

/*
 * Recherche côté serveur. Un lecteur passe par la clé publique (la base ne lui montre que le contenu publié) ;
 * le créateur connecté peut inclure ses brouillons.
 */

export const TYPES_RECHERCHE = ["article", "document", "dossier", "verset", "hadith", "objection"] as const;
/** « occurrences » (par défaut) : les articles où les mots cherchés reviennent le plus souvent d'abord. */
export const TRIS = ["occurrences", "pertinence", "date", "titre"] as const;

export type Criteres = {
  q: string;
  blocs: string[];
  categories: string[];
  types: string[];
  etiquettes: string[];
  depuis: string | null;
  jusqua: string | null;
  statut: "tous" | "publie" | "brouillon";
  tri: (typeof TRIS)[number];
  page: number;
};

export type Resultat = {
  type: "article" | "verset" | "hadith" | "objection" | "document" | "page" | "dossier";
  id: string;
  page: number | null;
  titre: string;
  fenetre: string;
  bloc_id: string | null;
  categorie_id: string | null;
  chemin: string;
  statut: "publie" | "brouillon";
  date: string;
  approchant: boolean;
  /** Classement par occurrences : nombre total, nombre par mot cherché, premiers passages. */
  occurrences?: number;
  parMot?: { libelle: string; nombre: number }[];
  passages?: Passage[];
};

export type ReponseRecherche = { resultats: Resultat[]; total: number; createur: boolean; erreur: boolean; bilan?: BilanOccurrences };

export const PAR_PAGE = 20;

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function liste(valeur: string | null, filtre: (v: string) => boolean, max = 500): string[] {
  if (!valeur) return [];
  return [...new Set(valeur.split(",").map((v) => v.trim()).filter(filtre))].slice(0, max);
}

/** Lit les critères depuis l'adresse de la page (?q=…&types=…). Toute valeur inattendue est ignorée. */
export function lireCriteres(p: URLSearchParams): Criteres {
  const tri = p.get("tri");
  const statut = p.get("statut");
  const page = Number.parseInt(p.get("page") ?? "1", 10);
  return {
    q: (p.get("q") ?? "").slice(0, 200),
    blocs: liste(p.get("blocs"), estUuid, 3),
    categories: liste(p.get("categories"), estUuid),
    types: liste(p.get("types"), (t) => (TYPES_RECHERCHE as readonly string[]).includes(t), 6),
    etiquettes: liste(p.get("etiquettes"), (e) => e.length > 0 && e.length <= 60, 30),
    depuis: DATE.test(p.get("depuis") ?? "") ? p.get("depuis") : null,
    jusqua: DATE.test(p.get("jusqua") ?? "") ? p.get("jusqua") : null,
    statut: statut === "publie" || statut === "brouillon" ? statut : "tous",
    tri: (TRIS as readonly string[]).includes(tri ?? "") ? (tri as Criteres["tri"]) : "occurrences",
    page: Number.isFinite(page) && page >= 1 && page <= 500 ? page : 1,
  };
}

export async function rechercher(c: Criteres, limite = PAR_PAGE): Promise<ReponseRecherche> {
  const createur = (await sessionCreateurVisible()) !== null;
  const vide = !c.q.trim() && c.blocs.length + c.categories.length + c.etiquettes.length === 0 && !c.depuis && !c.jusqua && c.types.length === 0;
  if (vide) return { resultats: [], total: 0, createur, erreur: false };

  if (c.tri === "occurrences" && c.q.trim()) {
    try {
      const reponse = await parOccurrences(c, limite, createur);
      if (reponse) return reponse;
    } catch {
      // Lecture des textes impossible : la recherche classique prend le relais.
    }
  }

  const base = createur ? dbAdmin() : dbPublic();
  const { data, error } = await base.rpc("rechercher", {
    p_requete: c.q,
    p_blocs: c.blocs.length ? c.blocs : null,
    p_categories: c.categories.length ? c.categories : null,
    p_types: c.types.length ? c.types : null,
    p_etiquettes: c.etiquettes.length ? c.etiquettes : null,
    p_depuis: c.depuis,
    p_jusqua: c.jusqua,
    p_brouillons: createur && c.statut !== "publie",
    p_tri: c.tri === "occurrences" ? "pertinence" : c.tri,
    p_limite: limite,
    p_decalage: (c.page - 1) * limite,
  });
  if (error) return { resultats: [], total: 0, createur, erreur: true };

  let lignes = (data ?? []) as (Omit<Resultat, "chemin"> & { total: number })[];

  // Statistique anonyme : les sujets cherchés sans résultat exact indiquent quels articles écrire ensuite.
  const chercheDesArticles = c.types.length === 0 || c.types.includes("article");
  if (!createur && chercheDesArticles && c.page === 1 && c.q.trim().length >= 3 && (lignes.length === 0 || lignes.every((l) => l.approchant))) {
    const { after } = await import("next/server");
    after(async () => {
      await dbAdmin().rpc("noter_recherche_vide", { p_terme: c.q });
    });
  }
  if (createur && c.statut === "brouillon") lignes = lignes.filter((l) => l.statut === "brouillon");

  // Fil d'Ariane de chaque résultat, en une seule requête.
  const categories = [...new Set(lignes.map((l) => l.categorie_id).filter((x): x is string => Boolean(x)))];
  const chemins = new Map<string, string>();
  if (categories.length > 0) {
    const { data: ch } = await base.rpc("chemins_categories", { p_categories: categories });
    for (const l of (ch ?? []) as { categorie_id: string; chemin: string | null }[]) chemins.set(l.categorie_id, l.chemin ?? "");
  }
  return {
    resultats: lignes.map((ligne) => {
      const { total, ...l } = ligne;
      void total;
      return { ...l, chemin: l.categorie_id ? (chemins.get(l.categorie_id) ?? "") : "" };
    }),
    total: Number(lignes[0]?.total ?? 0),
    createur,
    erreur: false,
  };
}

/**
 * Articles classés par nombre d'occurrences, suivis des dossiers et des documents qui parlent du sujet.
 * Rend null quand il n'y a rien à compter (aucun article ne contient le mot) : la recherche classique,
 * qui tolère les fautes et connaît les synonymes, prend alors le relais.
 */
async function parOccurrences(c: Criteres, limite: number, createur: boolean): Promise<ReponseRecherche | null> {
  const sansArticles = c.types.length > 0 && c.types.every((t) => t === "document" || t === "dossier");
  if (sansArticles) return null;
  const autresTypes = c.types.length === 0 ? ["dossier", "document"] : c.types.filter((t) => t === "document" || t === "dossier");
  // Les dossiers et les documents se cherchent pendant que l'on compte dans les articles : les deux attentes ne s'ajoutent pas.
  const enAvance = autresTypes.length > 0 && c.page === 1 ? rechercher({ ...c, tri: "pertinence", types: autresTypes, page: 1 }, limite) : null;
  enAvance?.catch(() => {});
  const trouve = await rechercherOccurrences(c, createur);
  // Rien ici mais des articles dans un autre bloc : on le dit, au lieu de répondre « aucun résultat ».
  if (!trouve || (trouve.articles.length === 0 && trouve.bilan.repartition.length === 0)) return null;
  const { bilan, articles, preparer } = trouve;

  const debut = (c.page - 1) * limite;
  const resultats: Resultat[] = preparer(articles.slice(debut, debut + limite));
  let autres = 0;
  if (autresTypes.length > 0) {
    // Les dossiers et les documents viennent après le dernier article.
    const voulus = limite - resultats.length;
    const decalage = Math.max(0, debut - articles.length);
    const suite =
      enAvance && !bilan.correction
        ? await enAvance
        : await rechercher({ ...c, q: bilan.correction?.apres ?? c.q, tri: "pertinence", types: autresTypes, page: 1 }, Math.min(100, decalage + Math.max(1, voulus)));
    autres = suite.total;
    if (voulus > 0) resultats.push(...suite.resultats.slice(decalage, decalage + voulus));
  }
  return { resultats, total: articles.length + autres, createur, erreur: false, bilan };
}

export type ArbreFiltres = {
  blocs: { id: string; titre: string; accent: string }[];
  categories: { id: string; titre: string; parent_id: string | null; bloc_id: string }[];
  etiquettes: { nom: string; cle: string }[];
};

/** Arborescence et étiquettes proposées comme filtres (le lecteur ne voit que ce qui est publié). */
export async function donneesFiltres(createur: boolean): Promise<ArbreFiltres> {
  const base = createur ? dbAdmin() : dbPublic();
  const [blocs, etiquettes] = await Promise.all([
    base.from("blocs").select("id, titre, accent").order("ordre"),
    base.from("etiquettes").select("nom, cle").order("nom").limit(500),
  ]);
  let categories: ArbreFiltres["categories"] = [];
  if (createur) {
    const { arbreCategories } = await import("./contenu-admin");
    categories = (await arbreCategories()).map(({ id, titre, parent_id, bloc_id }) => ({ id, titre, parent_id, bloc_id }));
  } else {
    const { data } = await dbPublic().from("categories").select("id, titre, parent_id, bloc_id").order("ordre").order("created_at").limit(5000);
    categories = (data ?? []) as ArbreFiltres["categories"];
  }
  return { blocs: (blocs.data ?? []) as ArbreFiltres["blocs"], categories, etiquettes: (etiquettes.data ?? []) as ArbreFiltres["etiquettes"] };
}
