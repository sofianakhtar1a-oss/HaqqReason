"use server";

import { journaliser } from "@/lib/audit";
import { CHEMINS, empreinteSon, extensionSon, texteCanonique, TYPES_SONS, type StatutSon } from "@/lib/langues/arabe/sons/registre";
import { fichierPresent, lienEnvoiSon, poserSon, statuerSon } from "@/lib/langues/arabe/sons/serveur";
import { sessionCreateur } from "@/lib/session";

/*
 * Le studio des vrais sons. Chaque action revérifie la session du créateur.
 *
 * Parcours d'une prise :
 * 1. preparerPrise : contrôle du texte et du format, puis jeton d'envoi à usage unique ;
 * 2. le navigateur envoie le fichier dans l'espace public des sons ;
 * 3. garderPrise : le serveur vérifie que le fichier est bien là, puis le son devient « validé »
 *    (le créateur l'a réécouté avant de le garder) et part dans le registre publié.
 */

type Resultat<T = object> = ({ ok: true } & T) | { ok: false; message: string };

const nonConnecte = { ok: false as const, message: "Ta session a expiré. Reconnecte-toi, puis recommence." };

function texteValide(dit: unknown): string | null {
  const t = texteCanonique(String(dit ?? ""));
  return t && t.length <= 400 && /[ء-ي]/.test(t) ? t : null;
}

export async function preparerPrise(donnees: { dit: string; type: string }): Promise<Resultat<{ url: string; chemin: string; type: string }>> {
  if (!(await sessionCreateur())) return nonConnecte;
  const dit = texteValide(donnees.dit);
  if (!dit) return { ok: false, message: "Ce texte ne peut pas recevoir de son." };
  const type = String(donnees.type ?? "").split(";")[0].trim();
  if (!(TYPES_SONS as readonly string[]).includes(type)) return { ok: false, message: "Ce format de son n'est pas accepté." };
  const cle = empreinteSon(dit);
  const chemin = CHEMINS.fichier(cle, Date.now().toString(36), extensionSon(type));
  const lien = await lienEnvoiSon(chemin);
  if (!lien) return { ok: false, message: "L'espace des sons ne répond pas. Réessaie dans un instant." };
  return { ok: true, url: lien.url, chemin, type };
}

export async function garderPrise(donnees: { dit: string; chemin: string }): Promise<Resultat<{ cle: string }>> {
  if (!(await sessionCreateur())) return nonConnecte;
  const dit = texteValide(donnees.dit);
  if (!dit) return { ok: false, message: "Ce texte ne peut pas recevoir de son." };
  const cle = empreinteSon(dit);
  const chemin = String(donnees.chemin ?? "");
  // Le fichier doit être celui de ce texte, dans le dossier prévu.
  if (!new RegExp(`^sons/${cle.slice(0, 1)}/${cle}-[0-9a-z]+\\.(webm|ogg|mp3|m4a|wav)$`).test(chemin)) return { ok: false, message: "Ce fichier ne correspond pas à ce texte." };
  if (!(await fichierPresent(chemin))) return { ok: false, message: "Le son n'est pas arrivé. Réessaie." };
  const r = await poserSon(dit, { c: chemin, s: "valide", o: "enregistrement", q: "Enregistré et validé par le créateur" });
  if (!r.ok) return { ok: false, message: "Le registre n'a pas pu être mis à jour. Réessaie." };
  await journaliser("son_arabe_garde", { cle });
  return { ok: true, cle };
}

export async function statuer(donnees: { cle: string; statut: StatutSon; commentaire?: string }): Promise<Resultat> {
  if (!(await sessionCreateur())) return nonConnecte;
  const cle = String(donnees.cle ?? "");
  if (!/^[0-9a-f]{14}$/.test(cle)) return { ok: false, message: "Son inconnu." };
  if (!["valide", "a-valider", "refuse"].includes(donnees.statut)) return { ok: false, message: "Statut inconnu." };
  const ok = await statuerSon(cle, donnees.statut, donnees.commentaire);
  if (!ok) return { ok: false, message: "Le registre n'a pas pu être mis à jour. Réessaie." };
  await journaliser("son_arabe_statut", { cle, statut: donnees.statut });
  return { ok: true };
}
