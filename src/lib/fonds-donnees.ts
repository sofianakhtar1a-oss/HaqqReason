import "server-only";
import { lireArticle } from "./content";
import { dbAdmin } from "./supabase";
import { estUuid } from "./validation";

/**
 * Un article réuni à un autre (voir l'import d'un fonds) n'est plus publié. Rend l'identifiant de celui qui le
 * contient désormais, pour que les anciennes adresses restent valables. Null si l'article n'a pas été réuni.
 */
export async function articleReuni(id: string): Promise<string | null> {
  try {
    const { data, error } = await dbAdmin().from("reglages").select("valeur").like("cle", "module_fonds_%");
    if (error || !data) return null;
    const fusions: Record<string, string> = Object.assign({}, ...data.map((r) => (r.valeur as { fusions?: Record<string, string> } | null)?.fusions ?? {}));
    const vus = new Set<string>([id]);
    let suivant = fusions[id];
    while (suivant && estUuid(suivant) && !vus.has(suivant)) {
      if (await lireArticle(suivant)) return suivant;
      vus.add(suivant);
      suivant = fusions[suivant];
    }
  } catch {
    // L'adresse est alors simplement introuvable, comme avant.
  }
  return null;
}
