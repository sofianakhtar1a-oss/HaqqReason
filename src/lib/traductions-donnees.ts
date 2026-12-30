import "server-only";
import { garder } from "./garde";
import { analyserRequete, normaliserVite, passages, termesDe, type Passage } from "./occurrences-texte";
import { dbPublic } from "./supabase";
import { traductionEnClair } from "./traduction";

/*
 * Traductions des images. Le texte d'une image est rangé comme celui d'une page de PDF (table « pages_fichiers »,
 * page 1) : mêmes règles de visibilité, même sauvegarde. Une image traduite porte l'état « extrait » ; la page d'un
 * article sait ainsi quelles images s'ouvrent sur une traduction, sans en charger une seule.
 */
export const PAGE_TRADUCTION = 1;

const PAR_LECTURE = 1000;
const UNE_HEURE = 3600;

/** Les images d'un article publié qui ont une traduction. */
export const imagesTraduites = garder(
  "images-traduites",
  async (articleId: string): Promise<string[]> => {
    const ids: string[] = [];
    for (let debut = 0; ; debut += PAR_LECTURE) {
      const { data, error } = await dbPublic()
        .from("fichiers")
        .select("id")
        .eq("article_id", articleId)
        .eq("statut_texte", "extrait")
        .like("type_mime", "image/%")
        .order("id")
        .range(debut, debut + PAR_LECTURE - 1);
      if (error) throw new Error("Lecture des traductions impossible.");
      ids.push(...(data ?? []).map((x) => x.id as string));
      if ((data ?? []).length < PAR_LECTURE) return ids;
    }
  },
  UNE_HEURE,
);

/** Parmi ces images (une page de résultats), celles qui ont une traduction. */
export async function traduitesParmi(ids: string[]): Promise<string[]> {
  if (ids.length === 0) return [];
  const { data } = await dbPublic().from("fichiers").select("id").in("id", ids.slice(0, 100)).eq("statut_texte", "extrait");
  return (data ?? []).map((x) => x.id as string);
}

/** Une image dont le texte traduit contient les mots cherchés, avec le passage où ils se trouvent. */
export type ImageTrouvee = { fichier: string; id: string; titre: string; extrait: Passage };

type LigneTrouvee = { fichier_id: string; texte: string; fichiers: { articles: { id: string; titre: string } | null } | null };

/**
 * Cherche des mots dans le texte français des images : une page de livre se retrouve par ce qu'elle dit, et plus seulement
 * par sa légende. La base trie grâce à son index, et ne montre que les images d'un contenu publié.
 */
export async function chercherDansTraductions(q: string, auPlus: number): Promise<ImageTrouvee[]> {
  const mots = normaliserVite(q)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((m) => m.length > 1)
    .slice(0, 8);
  if (mots.length === 0) return [];
  const { data } = await dbPublic()
    .from("pages_fichiers")
    .select("fichier_id, texte, fichiers!inner(type_mime, dans_liste, articles!inner(id, titre))")
    .eq("numero", PAGE_TRADUCTION)
    .eq("fichiers.dans_liste", false)
    .like("fichiers.type_mime", "image/%")
    .textSearch("recherche", mots.join(" & "), { config: "french" })
    .limit(auPlus);
  const termes = termesDe(analyserRequete(q));
  return ((data ?? []) as unknown as LigneTrouvee[]).flatMap((l) => {
    const article = l.fichiers?.articles;
    if (!article) return [];
    const clair = traductionEnClair(l.texte);
    const [extrait] = passages(clair, termes, 1, 90, 170);
    // Trouvé sous une autre forme du mot (« prière », « prières ») : le début du texte suffit à reconnaître la page.
    return [{ fichier: l.fichier_id, id: article.id, titre: article.titre, extrait: extrait ?? { segments: [{ texte: `${clair.slice(0, 180).trimEnd()}…`, marque: false }], signature: "" } }];
  });
}
