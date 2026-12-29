import "server-only";
import { dbPublic } from "./supabase";
import type { Accent } from "./content";
import type { Espace } from "./espaces";

/*
 * Ce qu'on montre à quelqu'un qui arrive pour la première fois : des questions auxquelles un article
 * répond, les sujets les plus traités, et l'index complet. Tout vient du contenu publié (clé publique).
 */

export type Question = { id: string; titre: string };
export type EntreesBloc = { id: string; slug: string; titre: string; accent: Accent; questions: Question[]; articles: number };
export type SujetIndex = { cle: string; nom: string; articles: number };
export type ArticleIndex = { id: string; titre: string; bloc: string; accent: Accent; categorie: string };

type LigneArticle = { id: string; titre: string; bloc_id: string; categorie_id: string; ordre: number };
type LigneBloc = { id: string; slug: string; titre: string; accent: Accent };

const PAQUET = 1000;

async function lireTout<T>(lire: (debut: number, fin: number) => PromiseLike<{ data: unknown; error: unknown }>): Promise<T[]> {
  const lignes: T[] = [];
  for (let debut = 0; ; debut += PAQUET) {
    const { data, error } = await lire(debut, debut + PAQUET - 1);
    if (error) return lignes;
    const paquet = (data ?? []) as T[];
    lignes.push(...paquet);
    if (paquet.length < PAQUET) return lignes;
  }
}

async function blocsEtArticles(espace: Espace): Promise<{ blocs: LigneBloc[]; articles: LigneArticle[] }> {
  const { data } = await dbPublic().from("blocs").select("id, slug, titre, accent").eq("espace", espace).order("ordre");
  const blocs = (data ?? []) as LigneBloc[];
  if (blocs.length === 0) return { blocs, articles: [] };
  const articles = await lireTout<LigneArticle>((a, b) =>
    dbPublic()
      .from("articles")
      .select("id, titre, bloc_id, categorie_id, ordre")
      .in("bloc_id", blocs.map((x) => x.id))
      .order("ordre")
      .order("id")
      .range(a, b),
  );
  return { blocs, articles };
}

const estQuestion = (titre: string) => /\?\s*$/.test(titre);

/** Répartit le choix entre les catégories : une question par sujet avant d'en montrer une deuxième. */
function varier(articles: LigneArticle[], max: number): Question[] {
  const parCategorie = new Map<string, LigneArticle[]>();
  for (const a of articles) parCategorie.set(a.categorie_id, [...(parCategorie.get(a.categorie_id) ?? []), a]);
  const files = [...parCategorie.values()];
  const choisies: Question[] = [];
  for (let tour = 0; choisies.length < max && files.some((f) => f.length > tour); tour++) {
    for (const f of files) if (f[tour] && choisies.length < max) choisies.push({ id: f[tour].id, titre: f[tour].titre });
  }
  return choisies;
}

/** Les blocs du module, chacun avec quelques questions auxquelles un article répond. */
export async function entreesModule(espace: Espace, max = 5): Promise<EntreesBloc[]> {
  const { blocs, articles } = await blocsEtArticles(espace);
  return blocs.map((b) => {
    const siens = articles.filter((a) => a.bloc_id === b.id);
    return { id: b.id, slug: b.slug, titre: b.titre, accent: b.accent, articles: siens.length, questions: varier(siens.filter((a) => estQuestion(a.titre)), max) };
  });
}

/** Questions d'un seul bloc. */
export async function questionsDuBloc(blocId: string, max = 8): Promise<Question[]> {
  const articles = await lireTout<LigneArticle>((a, b) =>
    dbPublic().from("articles").select("id, titre, bloc_id, categorie_id, ordre").eq("bloc_id", blocId).order("ordre").order("id").range(a, b),
  );
  return varier(articles.filter((a) => estQuestion(a.titre)), max);
}

type LigneEtiquette = { article_id: string; etiquettes: { nom: string; cle: string } | null };

async function sujetsDe(ids: Set<string>): Promise<SujetIndex[]> {
  const liens = await lireTout<LigneEtiquette>((a, b) =>
    dbPublic().from("articles_etiquettes").select("article_id, etiquettes(nom, cle)").order("article_id").order("etiquette_id").range(a, b),
  );
  const sujets = new Map<string, SujetIndex>();
  for (const l of liens) {
    if (!l.etiquettes || !ids.has(l.article_id)) continue;
    const s = sujets.get(l.etiquettes.cle) ?? { cle: l.etiquettes.cle, nom: l.etiquettes.nom, articles: 0 };
    s.articles++;
    sujets.set(l.etiquettes.cle, s);
  }
  return [...sujets.values()];
}

/** Sujets les plus traités : ils servent d'exemples sous le champ de recherche. */
export async function sujetsFrequents(espace: Espace, max = 6): Promise<string[]> {
  const { articles } = await blocsEtArticles(espace);
  const sujets = await sujetsDe(new Set(articles.map((a) => a.id)));
  return sujets
    .sort((a, b) => b.articles - a.articles || a.nom.localeCompare(b.nom, "fr"))
    .slice(0, max)
    .map((s) => s.nom);
}

/** Tout l'index du module : sujets (étiquettes) et articles. */
export async function indexModule(espace: Espace): Promise<{ sujets: SujetIndex[]; articles: ArticleIndex[] }> {
  const { blocs, articles } = await blocsEtArticles(espace);
  const parBloc = new Map(blocs.map((b) => [b.id, b]));
  const [sujets, categories] = await Promise.all([
    sujetsDe(new Set(articles.map((a) => a.id))),
    lireTout<{ id: string; titre: string }>((a, b) => dbPublic().from("categories").select("id, titre").order("id").range(a, b)),
  ]);
  const titres = new Map(categories.map((c) => [c.id, c.titre]));
  return {
    sujets,
    articles: articles.flatMap((a) => {
      const b = parBloc.get(a.bloc_id);
      return b ? [{ id: a.id, titre: a.titre, bloc: b.titre, accent: b.accent, categorie: titres.get(a.categorie_id) ?? "" }] : [];
    }),
  };
}
