"use server";

import { revalidatePath } from "next/cache";
import { journaliser } from "@/lib/audit";
import { sessionCreateur } from "@/lib/session";
import { dbAdmin } from "@/lib/supabase";
import { LOT_TRADUCTIONS, TRADUCTION_AU_PLUS, type BilanTraductions, type LigneTraduction } from "@/lib/traduction";
import { PAGE_TRADUCTION } from "@/lib/traductions-donnees";
import { estUuid } from "@/lib/validation";

/*
 * Traductions des images des articles. Chacune se range comme le texte de la page 1 du fichier : l'image elle-même n'est
 * jamais touchée. Envoyer deux fois le même fichier remplace le texte par le même texte : aucun doublon possible.
 */

const EXPIRE = { ok: false as const, message: "Ta session a expiré. Reconnecte-toi, puis choisis de nouveau le fichier : rien n'est perdu." };

export async function enregistrerTraductions(donnees: { lignes: LigneTraduction[] }): Promise<{ ok: true; bilan: BilanTraductions } | { ok: false; message: string }> {
  if (!(await sessionCreateur())) return EXPIRE;
  const recues = (Array.isArray(donnees?.lignes) ? donnees.lignes : []).slice(0, LOT_TRADUCTIONS);
  const lignes = new Map(recues.filter((l) => estUuid(l?.id) && typeof l.texte === "string" && l.texte.length <= TRADUCTION_AU_PLUS).map((l) => [l.id.toLowerCase(), l.texte.trim()]));
  const bilan: BilanTraductions = { enregistrees: 0, retirees: 0, inconnues: recues.length - lignes.size };
  if (lignes.size === 0) return { ok: true, bilan };

  const base = dbAdmin();
  const panne = { ok: false as const, message: "La base n'a pas répondu. Choisis de nouveau le fichier : ce qui est déjà enregistré sera simplement réécrit." };
  const { data, error } = await base.from("fichiers").select("id").in("id", [...lignes.keys()]).like("type_mime", "image/%");
  if (error) return panne;
  const connues = (data ?? []).map((x) => x.id as string);
  bilan.inconnues += lignes.size - connues.length;

  const ecrites = connues.filter((id) => lignes.get(id));
  if (ecrites.length > 0) {
    const { error: e1 } = await base.from("pages_fichiers").upsert(
      ecrites.map((id) => ({ fichier_id: id, numero: PAGE_TRADUCTION, texte: lignes.get(id), ocr: false })),
      { onConflict: "fichier_id,numero" },
    );
    if (e1) return panne;
    const { error: e2 } = await base.from("fichiers").update({ statut_texte: "extrait" }).in("id", ecrites).neq("statut_texte", "extrait");
    if (e2) return panne;
    bilan.enregistrees = ecrites.length;
  }
  // Un texte vide retire la traduction : l'image s'ouvre de nouveau en plein écran.
  const retirees = connues.filter((id) => !lignes.get(id));
  if (retirees.length > 0) {
    const { error: e3 } = await base.from("fichiers").update({ statut_texte: "non_applicable" }).in("id", retirees);
    const { error: e4 } = await base.from("pages_fichiers").delete().in("fichier_id", retirees).eq("numero", PAGE_TRADUCTION);
    if (e3 || e4) return panne;
    bilan.retirees = retirees.length;
  }
  return { ok: true, bilan };
}

/** Fin de l'envoi : les articles savent aussitôt quelles images s'ouvrent sur une traduction. */
export async function terminerTraductions(donnees: { enregistrees: number }): Promise<void> {
  if (!(await sessionCreateur())) return;
  await journaliser("fonds_traductions", { enregistrees: Number(donnees?.enregistrees) || 0 });
  revalidatePath("/", "layout");
}
