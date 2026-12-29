import "server-only";
import { after } from "next/server";
import { documentVersTexteBrut } from "./document";
import { textesParType } from "./document-schema";
import { extraireLiens } from "./liens";
import { indexerArticle } from "./sens/indexation";
import { enregistrerReferences } from "./sources-donnees";
import { dbAdmin } from "./supabase";
import { cleEtiquette } from "./validation";

/*
 * Tout ce qui accompagne l'écriture d'un article : textes de recherche, étiquettes, liens, versions.
 * Partagé par l'éditeur (createur/contenu-actions.ts) et par l'import d'un fonds préparé.
 * Aucune de ces fonctions ne vérifie la session : l'action qui les appelle l'a déjà fait.
 */

/** Colonnes utilisées par la recherche, recalculées à chaque enregistrement d'un article. */
export function champsRecherche(contenu: unknown, etiquettes?: string[]) {
  const types = textesParType(contenu);
  return {
    contenu_texte: documentVersTexteBrut(contenu),
    texte_versets: types.versets,
    texte_hadiths: types.hadiths,
    texte_objections: types.objections,
    ...(etiquettes ? { etiquettes_texte: etiquettes.join(" ") } : {}),
  };
}

/** Met à jour la liste des liens [[…]] d'un article (pour les rétroliens et le graphe). */
export async function majLiens(articleId: string, contenu: unknown): Promise<void> {
  await dbAdmin().rpc("enregistrer_liens", { p_source: articleId, p_cibles: extraireLiens(documentVersTexteBrut(contenu)) });
  await enregistrerReferences(articleId, contenu);
}

/**
 * Met à jour la recherche par le sens, APRÈS la réponse : l'enregistrement de l'article
 * ne doit jamais attendre un service extérieur, ni échouer à cause de lui.
 */
export function majSens(articleId: string, titre: string, resume: string, texte: string): void {
  after(async () => {
    try {
      await indexerArticle(articleId, titre, resume, texte);
    } catch {
      // Rattrapé au prochain enregistrement ou depuis la page Outils.
    }
  });
}

/** Remplace les étiquettes d'un article. « nettoyer » retire ensuite celles qui ne servent plus à personne. */
export async function enregistrerEtiquettes(articleId: string, noms: string[], nettoyer = true): Promise<void> {
  const base = dbAdmin();
  await base.from("articles_etiquettes").delete().eq("article_id", articleId);
  if (noms.length > 0) {
    const lignes = noms.map((nom) => ({ nom, cle: cleEtiquette(nom) }));
    await base.from("etiquettes").upsert(lignes, { onConflict: "cle", ignoreDuplicates: true });
    const { data } = await base.from("etiquettes").select("id").in("cle", lignes.map((l) => l.cle));
    if (data && data.length > 0) {
      await base.from("articles_etiquettes").insert(data.map((e) => ({ article_id: articleId, etiquette_id: e.id })));
    }
  }
  if (nettoyer) await base.rpc("nettoyer_etiquettes");
}

/** Nombre de versions conservées par article. */
const VERSIONS_GARDEES = 200;

export async function creerVersion(articleId: string, motif: "automatique" | "enregistrement" | "publication" | "avant-restauration" | "creation"): Promise<void> {
  const { data: article } = await dbAdmin().from("articles").select("titre, resume, contenu, contenu_texte").eq("id", articleId).single();
  if (!article) return;
  await dbAdmin().from("versions_articles").insert({ article_id: articleId, motif, ...article });
  await dbAdmin().rpc("elaguer_versions", { p_article: articleId, p_garder: VERSIONS_GARDEES });
}
