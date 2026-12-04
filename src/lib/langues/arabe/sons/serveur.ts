import "server-only";
import { dbAdmin } from "@/lib/supabase";
import { ESPACE } from "@/lib/stockage";
import { CHEMINS, ESPACE_SONS, empreinteSon, texteCanonique, trancheDe, tranchesPubliques, TYPES_SONS, type EntreeSon, type IndexPublic, type Registre, type StatutSon, type Tranche } from "./registre";

/*
 * Côté serveur : l'espace public des sons, le registre complet (privé, avec les commentaires de
 * validation) et sa version publiée (seulement les sons validés, en seize tranches).
 *
 * L'espace « sons-arabe » est public en lecture (les sons s'écoutent sans compte) ; seul le serveur
 * y écrit, pour le créateur, par des jetons d'envoi à usage unique. Il se crée tout seul la première
 * fois qu'il sert : rien à lancer à la main dans Supabase.
 */

const CHEMIN_REGISTRE = "sons-arabe/registre.json";

let espacePret = false;

/** Crée l'espace public des sons s'il n'existe pas encore (rien n'est jamais retiré). */
export async function assurerEspaceSons(): Promise<boolean> {
  if (espacePret) return true;
  const admin = dbAdmin();
  const { data } = await admin.storage.getBucket(ESPACE_SONS);
  if (data) {
    espacePret = true;
    return true;
  }
  const { error } = await admin.storage.createBucket(ESPACE_SONS, {
    public: true,
    fileSizeLimit: 10 * 1024 * 1024,
    allowedMimeTypes: [...TYPES_SONS, "application/json"],
  });
  if (error && !/exist/i.test(error.message)) return false;
  espacePret = true;
  return true;
}

/** L'adresse publique de l'espace des sons (terminée par « / »). */
export function basePublique(): string {
  const url = process.env.SUPABASE_URL;
  if (!url) return "";
  return `${new URL(url).origin}/storage/v1/object/public/${ESPACE_SONS}/`;
}

/** Le registre complet (privé). Vide s'il n'existe pas encore. */
export async function lireRegistre(): Promise<Registre> {
  const { data, error } = await dbAdmin().storage.from(ESPACE).download(CHEMIN_REGISTRE);
  if (error || !data) return { v: 0, sons: {} };
  try {
    const r = JSON.parse(await data.text()) as Registre;
    return r && typeof r === "object" && r.sons ? r : { v: 0, sons: {} };
  } catch {
    return { v: 0, sons: {} };
  }
}

async function envoyerJson(espace: string, chemin: string, valeur: unknown, cache: string): Promise<boolean> {
  const corps = new Blob([JSON.stringify(valeur)], { type: "application/json" });
  const { error } = await dbAdmin().storage.from(espace).upload(chemin, corps, { upsert: true, contentType: "application/json", cacheControl: cache });
  return !error;
}

/**
 * Enregistre le registre complet, puis republie les tranches touchées et l'index public. Une tranche
 * vidée est republiée vide (rien n'est effacé).
 */
export async function ecrireRegistre(registre: Registre, tranchesTouchees: Iterable<string>): Promise<boolean> {
  registre.v = Date.now();
  if (!(await envoyerJson(ESPACE, CHEMIN_REGISTRE, registre, "0"))) return false;
  if (!(await assurerEspaceSons())) return false;
  const publiques = tranchesPubliques(registre);
  for (const t of new Set(tranchesTouchees)) {
    const tranche: Tranche = publiques.get(t) ?? {};
    if (!(await envoyerJson(ESPACE_SONS, CHEMINS.tranche(t), tranche, "60"))) return false;
  }
  const index: IndexPublic = {
    v: registre.v,
    t: [...publiques.keys()].sort(),
    n: [...publiques.values()].reduce((s, x) => s + Object.keys(x).length, 0),
  };
  if (!(await envoyerJson(ESPACE_SONS, CHEMINS.index, index, "60"))) return false;
  indexEnMemoire = { valeur: index, quand: Date.now() };
  return true;
}

let indexEnMemoire: { valeur: IndexPublic; quand: number } | null = null;

/** L'index public (gardé 30 secondes en mémoire). */
export async function lireIndexPublic(): Promise<IndexPublic> {
  if (indexEnMemoire && Date.now() - indexEnMemoire.quand < 30_000) return indexEnMemoire.valeur;
  const vide: IndexPublic = { v: 0, t: [], n: 0 };
  try {
    const { data, error } = await dbAdmin().storage.from(ESPACE_SONS).download(CHEMINS.index);
    const valeur = error || !data ? vide : ((JSON.parse(await data.text()) as IndexPublic) ?? vide);
    indexEnMemoire = { valeur, quand: Date.now() };
    return valeur;
  } catch {
    return vide;
  }
}

/** Jeton d'envoi à usage unique pour un fichier de l'espace public (remplace l'ancien s'il existe). */
export async function lienEnvoiSon(chemin: string): Promise<{ url: string } | null> {
  if (!(await assurerEspaceSons())) return null;
  const { data, error } = await dbAdmin().storage.from(ESPACE_SONS).createSignedUploadUrl(chemin, { upsert: true });
  if (error || !data) return null;
  return { url: data.signedUrl };
}

/** Envoie un son produit par le serveur (voix générée) dans l'espace public. */
export async function envoyerSon(chemin: string, octets: Uint8Array, type: string): Promise<boolean> {
  if (!(await assurerEspaceSons())) return false;
  const { error } = await dbAdmin().storage.from(ESPACE_SONS).upload(chemin, new Blob([new Uint8Array(octets)], { type }), { contentType: type, cacheControl: "31536000", upsert: true });
  return !error;
}

/** Le fichier existe-t-il bien, et pèse-t-il quelque chose ? */
export async function fichierPresent(chemin: string): Promise<boolean> {
  const dossier = chemin.slice(0, chemin.lastIndexOf("/"));
  const nom = chemin.slice(chemin.lastIndexOf("/") + 1);
  const { data, error } = await dbAdmin().storage.from(ESPACE_SONS).list(dossier, { search: nom, limit: 5 });
  if (error || !data) return false;
  const f = data.find((x) => x.name === nom);
  const taille = (f?.metadata as { size?: number } | undefined)?.size ?? 0;
  return !!f && taille > 200;
}

/** Ajoute ou remplace une entrée, puis publie. */
export async function poserSon(dit: string, entree: Omit<EntreeSon, "t" | "m">): Promise<{ ok: boolean; cle: string }> {
  const t = texteCanonique(dit);
  const cle = empreinteSon(t);
  const registre = await lireRegistre();
  registre.sons[cle] = { ...entree, t, m: new Date().toISOString() };
  return { ok: await ecrireRegistre(registre, [trancheDe(cle)]), cle };
}

/** Change le statut d'un son (✓ validé, ✗ refusé), avec un commentaire facultatif. */
export async function statuerSon(cle: string, statut: StatutSon, commentaire?: string): Promise<boolean> {
  const registre = await lireRegistre();
  const x = registre.sons[cle];
  if (!x) return false;
  registre.sons[cle] = { ...x, s: statut, n: commentaire?.trim() ? commentaire.trim().slice(0, 500) : undefined, m: new Date().toISOString() };
  return ecrireRegistre(registre, [trancheDe(cle)]);
}
