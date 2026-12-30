import "server-only";
import { cache } from "react";
import { avecDescendantes, cumulerContenus, type Compteur } from "./compteurs";
import type { Espace } from "./espaces";
import { garder } from "./garde";
import { dbPublic } from "./supabase";

/*
 * Lectures du mode utilisateur. Elles passent toutes par la clé publique :
 * la base applique ses règles et ne renvoie QUE le contenu publié, quoi qu'il arrive dans ce code.
 */

export type Accent = "or" | "emeraude" | "amethyste";

export type Bloc = { id: string; slug: string; titre: string; description: string; accent: Accent; espace: Espace };

export type Categorie = {
  id: string;
  bloc_id: string;
  parent_id: string | null;
  titre: string;
  description: string;
  icone: string;
};

export type ArticleCarte = { id: string; titre: string; resume: string; updated_at: string };

export type Article = ArticleCarte & {
  bloc_id: string;
  categorie_id: string;
  contenu: unknown;
  publie_le: string | null;
  etiquettes: string[];
};

export type Resultat<T> = { ok: true; donnees: T } | { ok: false };

export const ARTICLES_PAR_PAGE = 30;

const CHAMPS_CATEGORIE = "id, bloc_id, parent_id, titre, description, icone";

const CHAMPS_BLOC = "id, slug, titre, description, accent, espace";

/** Blocs publiés ; sans espace, ceux des deux modules. */
export async function listerBlocs(espace?: Espace): Promise<Resultat<Bloc[]>> {
  let requete = dbPublic().from("blocs").select(CHAMPS_BLOC);
  if (espace) requete = requete.eq("espace", espace);
  const { data, error } = await requete.order("ordre");
  if (error) return { ok: false };
  return { ok: true, donnees: data as Bloc[] };
}

const lireBlocParCle = cache(async (cle: "slug" | "id", valeur: string): Promise<Resultat<Bloc | null>> => {
  const { data, error } = await dbPublic().from("blocs").select(CHAMPS_BLOC).eq(cle, valeur).maybeSingle();
  if (error) return { ok: false };
  return { ok: true, donnees: data as Bloc | null };
});

/** Lu une seule fois par page, même si le titre de l'onglet et la page le demandent tous les deux. */
export async function lireBloc(critere: { slug: string } | { id: string }): Promise<Resultat<Bloc | null>> {
  return "slug" in critere ? lireBlocParCle("slug", critere.slug) : lireBlocParCle("id", critere.id);
}

/** Nombre de catégories de premier niveau publiées, par bloc. */
async function compterCategoriesParBloc(): Promise<Record<string, number>> {
  const { data, error } = await dbPublic().from("categories").select("bloc_id").is("parent_id", null);
  if (error) throw new Error("Lecture des catégories impossible.");
  const compte: Record<string, number> = {};
  for (const ligne of data ?? []) {
    compte[ligne.bloc_id as string] = (compte[ligne.bloc_id as string] ?? 0) + 1;
  }
  return compte;
}

export const lireCategorie = cache(async (id: string): Promise<Categorie | null> => {
  const { data } = await dbPublic().from("categories").select(CHAMPS_CATEGORIE).eq("id", id).maybeSingle();
  return (data as Categorie | null) ?? null;
});

/** Une catégorie, et ce qu'elle contient. */
export type DossierPublic = Categorie & Compteur;

/**
 * Les catégories publiées d'un niveau (racine d'un bloc si « parentId » est vide), avec leur contenu.
 * Gardées en mémoire (lib/garde.ts) ; lève une erreur si la base ne répond pas.
 */
export const dossiersDe = garder("dossiers", async (blocId: string, parentId: string): Promise<DossierPublic[]> => {
  let requete = dbPublic().from("categories").select(CHAMPS_CATEGORIE).eq("bloc_id", blocId);
  requete = parentId ? requete.eq("parent_id", parentId) : requete.is("parent_id", null);
  const { data, error } = await requete.order("ordre").order("created_at");
  if (error) throw new Error("Lecture des catégories impossible.");
  const categories = (data ?? []) as Categorie[];
  const compteurs = await compterContenus(categories.map((c) => c.id));
  return categories.map((c) => ({ ...c, ...(compteurs.get(c.id) ?? { sous_categories: 0, articles: 0 }) }));
});

/** Ce que contient chaque catégorie, en comptant aussi les articles de ses sous-catégories publiées. */
async function compterContenus(ids: string[]): Promise<Map<string, Compteur>> {
  if (ids.length === 0) return new Map();
  const { data: branches, error: erreurBranches } = await dbPublic().from("categories").select("id, parent_id").not("parent_id", "is", null);
  if (erreurBranches) throw new Error("Lecture des sous-catégories impossible.");
  const arbre = (branches ?? []) as { id: string; parent_id: string | null }[];
  const { data, error } = await dbPublic().rpc("compter_contenus", { p_categories: avecDescendantes(ids, arbre) });
  if (error) throw new Error("Comptage des articles impossible.");
  const directs = new Map<string, Compteur>();
  for (const l of (data ?? []) as { categorie_id: string; sous_categories: number; articles: number }[]) {
    directs.set(l.categorie_id, { sous_categories: Number(l.sous_categories), articles: Number(l.articles) });
  }
  return cumulerContenus(ids, arbre, directs);
}

/** Nombre d'articles publiés, par bloc. */
async function compterArticlesParBloc(blocIds: string[]): Promise<Record<string, number>> {
  const comptes = await Promise.all(
    blocIds.map(async (id) => {
      const { count, error } = await dbPublic().from("articles").select("id", { count: "exact", head: true }).eq("bloc_id", id);
      if (error) throw new Error("Comptage des articles impossible.");
      return [id, count ?? 0] as const;
    }),
  );
  return Object.fromEntries(comptes);
}

/** Les portes d'un espace : ses blocs, et ce que chacun contient. Gardées en mémoire (lib/garde.ts). */
export const portesDe = garder("portes", async (espace: Espace): Promise<(Bloc & { categories: number; articles: number })[]> => {
  const [blocs, categories] = await Promise.all([listerBlocs(espace), compterCategoriesParBloc()]);
  if (!blocs.ok) throw new Error("Lecture des blocs impossible.");
  const articles = await compterArticlesParBloc(blocs.donnees.map((b) => b.id));
  return blocs.donnees.map((b) => ({ ...b, categories: categories[b.id] ?? 0, articles: articles[b.id] ?? 0 }));
});

export async function ancetres(categorieId: string): Promise<{ id: string; titre: string }[]> {
  const { data } = await dbPublic().rpc("ancetres_categorie", { p_categorie: categorieId });
  return ((data ?? []) as { id: string; titre: string }[]).map(({ id, titre }) => ({ id, titre }));
}

export async function listerArticles(categorieId: string, page: number): Promise<{ articles: ArticleCarte[]; total: number }> {
  const debut = (page - 1) * ARTICLES_PAR_PAGE;
  const { data, count } = await dbPublic()
    .from("articles")
    .select("id, titre, resume, updated_at", { count: "exact" })
    .eq("categorie_id", categorieId)
    .order("ordre")
    .order("created_at")
    .range(debut, debut + ARTICLES_PAR_PAGE - 1);
  return { articles: (data ?? []) as ArticleCarte[], total: count ?? 0 };
}

/** Lu une seule fois par page : le titre de l'onglet et la page demandent tous deux l'article entier. */
export const lireArticle = cache(async (id: string): Promise<Article | null> => {
  const { data } = await dbPublic()
    .from("articles")
    .select("id, bloc_id, categorie_id, titre, resume, contenu, publie_le, updated_at")
    .eq("id", id)
    .maybeSingle();
  if (!data) return null;
  const { data: liens } = await dbPublic().from("articles_etiquettes").select("etiquettes(nom)").eq("article_id", id);
  const etiquettes = ((liens ?? []) as unknown as { etiquettes: { nom: string } | null }[])
    .map((l) => l.etiquettes?.nom)
    .filter((nom): nom is string => Boolean(nom))
    .sort((a, b) => a.localeCompare(b, "fr"));
  return { ...(data as Omit<Article, "etiquettes">), etiquettes };
});
