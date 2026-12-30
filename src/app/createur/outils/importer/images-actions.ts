"use server";

import { revalidatePath } from "next/cache";
import { journaliser } from "@/lib/audit";
import { signatureValide } from "@/lib/fichiers";
import { LOT_IMAGES } from "@/lib/fonds";
import { sessionCreateur } from "@/lib/session";
import { creerLienRestauration, lireDebut, supprimerObjets } from "@/lib/stockage";
import { dbAdmin } from "@/lib/supabase";
import { estUuid } from "@/lib/validation";

/*
 * Images et documents PDF d'un fonds. L'import des articles inscrit d'avance chaque fichier qu'ils montrent (état « envoi »,
 * poids nul) ; rien ne s'affiche tant que le fichier n'est pas arrivé. Ici, le navigateur du créateur envoie
 * les fichiers, par petits lots, directement dans l'espace de stockage privé, avec des liens à usage unique.
 * On peut arrêter et reprendre quand on veut : seules les images qui manquent encore sont demandées.
 */

const TYPE_IMAGE = "image/webp";
const TYPE_PDF = "application/pdf";
const TYPES = [TYPE_IMAGE, TYPE_PDF];
const EXPIRE = { ok: false as const, message: "Ta session a expiré. Reconnecte-toi, puis relance : les images déjà envoyées ne le seront pas une seconde fois." };

function identifiants(brut: unknown): string[] {
  return [...new Set((Array.isArray(brut) ? brut : []).filter(estUuid))].slice(0, LOT_IMAGES);
}

/** Les images et les documents inscrits par un import d'articles et pas encore envoyés. */
export async function imagesAttendues(): Promise<{ ok: true; ids: string[]; documents: string[] } | { ok: false; message: string }> {
  if (!(await sessionCreateur())) return EXPIRE;
  const ids: string[] = [];
  const documents: string[] = [];
  for (let debut = 0; debut < 60_000; debut += 1000) {
    const { data, error } = await dbAdmin()
      .from("fichiers")
      .select("id, type_mime")
      .eq("etat", "envoi")
      .in("type_mime", TYPES)
      .eq("taille", 0)
      .eq("dans_liste", false)
      .order("id")
      .range(debut, debut + 999);
    if (error) return { ok: false, message: "La liste des images attendues ne répond pas. Réessaie dans un instant." };
    for (const x of data ?? []) (x.type_mime === TYPE_PDF ? documents : ids).push(x.id as string);
    if ((data ?? []).length < 1000) break;
  }
  return { ok: true, ids, documents };
}

/** Un lien d'envoi à usage unique pour chaque fichier du lot. */
export async function preparerImages(donnees: { ids: string[] }): Promise<{ ok: true; liens: Record<string, string> } | { ok: false; message: string }> {
  if (!(await sessionCreateur())) return EXPIRE;
  const ids = identifiants(donnees?.ids);
  if (ids.length === 0) return { ok: true, liens: {} };
  const { data } = await dbAdmin().from("fichiers").select("id, chemin").in("id", ids).eq("etat", "envoi").in("type_mime", TYPES);
  const liens = await Promise.all(((data ?? []) as { id: string; chemin: string }[]).map(async (f) => [f.id, await creerLienRestauration(f.chemin)] as const));
  return { ok: true, liens: Object.fromEntries(liens.filter((l): l is readonly [string, string] => l[1] !== null)) };
}

/** Vérifie que chaque fichier reçu est vraiment une image ou un PDF, puis le rend visible. */
export async function confirmerImages(donnees: { images: { id: string; taille: number }[] }): Promise<{ ok: true; pretes: string[] } | { ok: false; message: string }> {
  if (!(await sessionCreateur())) return EXPIRE;
  const tailles = new Map((Array.isArray(donnees?.images) ? donnees.images : []).map((i) => [String(i?.id), Number(i?.taille)]));
  const ids = identifiants([...tailles.keys()]);
  if (ids.length === 0) return { ok: true, pretes: [] };
  const { data } = await dbAdmin().from("fichiers").select("id, chemin, type_mime").in("id", ids).eq("etat", "envoi").in("type_mime", TYPES);
  const pretes = await Promise.all(
    ((data ?? []) as { id: string; chemin: string; type_mime: string }[]).map(async (f) => {
      const octets = await lireDebut(f.chemin, 16);
      if (!octets) return null;
      if (!signatureValide(octets, f.type_mime)) {
        await supprimerObjets([f.chemin]);
        return null;
      }
      const taille = Math.floor(tailles.get(f.id) ?? 0);
      const { error } = await dbAdmin()
        .from("fichiers")
        .update({ etat: "pret", taille: Number.isFinite(taille) && taille > 0 && taille < 50_000_000 ? taille : 1 })
        .eq("id", f.id);
      return error ? null : f.id;
    }),
  );
  return { ok: true, pretes: pretes.filter((x): x is string => x !== null) };
}

export async function terminerImages(donnees: { envoyees: number }): Promise<void> {
  if (!(await sessionCreateur())) return;
  await journaliser("fonds_images", { envoyees: Number(donnees?.envoyees) || 0 });
  revalidatePath("/", "layout");
}
