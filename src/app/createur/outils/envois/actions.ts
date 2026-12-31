"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { journaliser } from "@/lib/audit";
import { reglerPorte } from "@/lib/envois/porte";
import { sessionCreateur } from "@/lib/session";

/** Autorise ou coupe les envois directs. L'effet est immédiat : le prochain envoi est accepté, ou refusé. */
export async function changerPorte(formData: FormData): Promise<void> {
  if (!(await sessionCreateur())) redirect("/createur/connexion");
  const ouverte = formData.get("ouverte") === "oui";
  if (await reglerPorte(ouverte)) await journaliser(ouverte ? "envois_autorises" : "envois_coupes");
  revalidatePath("/createur/outils/envois");
}
