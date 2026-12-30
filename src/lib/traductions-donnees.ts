import "server-only";
import { garder } from "./garde";
import { dbPublic } from "./supabase";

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
