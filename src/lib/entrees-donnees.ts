import "server-only";
import type { Accent } from "./content";
import type { Espace } from "./espaces";
import { garder } from "./garde";
import { dbAdmin, dbPublic } from "./supabase";

/*
 * Ce qu'on montre à quelqu'un qui arrive pour la première fois : des questions auxquelles un article
 * répond, les sujets les plus traités, et l'index complet. Tout vient du contenu publié : c'est la clé publique
 * qui dit quels articles sont visibles. Ces listes sont gardées en mémoire (lib/garde.ts).
 */

export type Question = { id: string; titre: string };
export type EntreesBloc = { id: string; slug: string; titre: string; accent: Accent; questions: Question[]; articles: number };
export type SujetIndex = { cle: string; nom: string; articles: number };
export type ArticleIndex = { id: string; titre: string; bloc: string; accent: Accent; categorie: string };

type LigneArticle = { id: string; titre: string; bloc_id: string; categorie_id: string; ordre: number };
type LigneBloc = { id: string; slug: string; titre: string; accent: Accent };

const PAQUET = 1000;

/** Lit une table entière. Une erreur interrompt tout : une liste incomplète ne doit jamais être gardée en mémoire. */
async function lireTout<T>(lire: (debut: number, fin: number) => PromiseLike<{ data: unknown; error: unknown }>): Promise<T[]> {
  const lignes: T[] = [];
  for (let debut = 0; ; debut += PAQUET) {
    const { data, error } = await lire(debut, debut + PAQUET - 1);
    if (error) throw new Error("Lecture de la bibliothèque impossible.");
    const paquet = (data ?? []) as T[];
    lignes.push(...paquet);
    if (paquet.length < PAQUET) return lignes;
  }
}

export const blocsEtArticles = garder("blocs-et-articles", async (espace: Espace): Promise<{ blocs: LigneBloc[]; articles: LigneArticle[] }> => {
  const { data, error } = await dbPublic().from("blocs").select("id, slug, titre, accent").eq("espace", espace).order("ordre");
  if (error) throw new Error("Lecture des blocs impossible.");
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
});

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

const RIEN = { blocs: [] as LigneBloc[], articles: [] as LigneArticle[] };

/** Les blocs du module, chacun avec quelques questions auxquelles un article répond. */
export async function entreesModule(espace: Espace, max = 5): Promise<EntreesBloc[]> {
  const { blocs, articles } = await blocsEtArticles(espace).catch(() => RIEN);
  return blocs.map((b) => {
    const siens = articles.filter((a) => a.bloc_id === b.id);
    return { id: b.id, slug: b.slug, titre: b.titre, accent: b.accent, articles: siens.length, questions: varier(siens.filter((a) => estQuestion(a.titre)), max) };
  });
}

/** Questions d'un seul bloc. */
export const questionsDuBloc = garder("questions-du-bloc", async (blocId: string): Promise<Question[]> => {
  const articles = await lireTout<LigneArticle>((a, b) =>
    dbPublic().from("articles").select("id, titre, bloc_id, categorie_id, ordre").eq("bloc_id", blocId).order("ordre").order("id").range(a, b),
  );
  return varier(articles.filter((a) => estQuestion(a.titre)), 8);
});

type LigneEtiquette = { article_id: string; etiquettes: { nom: string; cle: string } | null };

/**
 * Les étiquettes des articles visibles, une ligne par article et par étiquette.
 * Par la clé publique, la base revérifie la visibilité de chaque ligne, une par une : dix secondes pour cinq mille
 * étiquettes. On demande donc à la clé publique quels ARTICLES sont visibles, puis on lit les étiquettes d'un trait, et
 * seules celles de ces articles-là sont retenues : rien de ce qui n'est pas publié ne sort d'ici.
 */
async function etiquettesVisibles(espace: Espace): Promise<{ article: string; nom: string; cle: string }[]> {
  const visibles = new Set((await blocsEtArticles(espace)).articles.map((a) => a.id));
  const { count, error } = await dbAdmin().from("articles_etiquettes").select("article_id", { count: "exact", head: true });
  if (error) throw new Error("Lecture des étiquettes impossible.");
  const pages = Array.from({ length: Math.max(1, Math.ceil((count ?? 0) / PAQUET)) }, (_, i) => i * PAQUET);
  const lots = await Promise.all(
    pages.map((debut) => dbAdmin().from("articles_etiquettes").select("article_id, etiquettes(nom, cle)").order("article_id").order("etiquette_id").range(debut, debut + PAQUET - 1)),
  );
  const lignes: { article: string; nom: string; cle: string }[] = [];
  for (const lot of lots) {
    if (lot.error) throw new Error("Lecture des étiquettes impossible.");
    for (const l of (lot.data ?? []) as unknown as LigneEtiquette[]) {
      if (l.etiquettes && visibles.has(l.article_id)) lignes.push({ article: l.article_id, nom: l.etiquettes.nom, cle: l.etiquettes.cle });
    }
  }
  return lignes;
}

/** Les étiquettes de chaque article visible, réunies en une ligne : elles permettent de chercher une source par son sujet. */
export async function etiquettesParArticle(espace: Espace): Promise<Record<string, string>> {
  const parArticle: Record<string, string> = {};
  for (const l of await etiquettesVisibles(espace)) parArticle[l.article] = parArticle[l.article] ? `${parArticle[l.article]}, ${l.nom}` : l.nom;
  return parArticle;
}

/** Les sujets, avec leur nombre d'articles. */
const sujetsDe = garder("sujets", async (espace: Espace): Promise<SujetIndex[]> => {
  const sujets = new Map<string, SujetIndex>();
  for (const l of await etiquettesVisibles(espace)) {
    const s = sujets.get(l.cle) ?? { cle: l.cle, nom: l.nom, articles: 0 };
    s.articles++;
    sujets.set(l.cle, s);
  }
  return [...sujets.values()].sort((a, b) => b.articles - a.articles || a.nom.localeCompare(b.nom, "fr"));
});

/** Sujets les plus traités : ils servent d'exemples sous le champ de recherche. */
export async function sujetsFrequents(espace: Espace, max = 6): Promise<string[]> {
  const sujets = await sujetsDe(espace).catch(() => []);
  return sujets.slice(0, max).map((s) => s.nom);
}

const titresDesCategories = garder("titres-des-categories", () =>
  lireTout<{ id: string; titre: string }>((a, b) => dbPublic().from("categories").select("id, titre").order("id").range(a, b)),
);

/** Tout l'index du module : sujets (étiquettes) et articles. */
export async function indexModule(espace: Espace): Promise<{ sujets: SujetIndex[]; articles: ArticleIndex[] }> {
  const [{ blocs, articles }, sujets, categories] = await Promise.all([blocsEtArticles(espace), sujetsDe(espace), titresDesCategories()]);
  const parBloc = new Map(blocs.map((b) => [b.id, b]));
  const titres = new Map(categories.map((c) => [c.id, c.titre]));
  return {
    sujets,
    articles: articles.flatMap((a) => {
      const b = parBloc.get(a.bloc_id);
      return b ? [{ id: a.id, titre: a.titre, bloc: b.titre, accent: b.accent, categorie: titres.get(a.categorie_id) ?? "" }] : [];
    }),
  };
}
