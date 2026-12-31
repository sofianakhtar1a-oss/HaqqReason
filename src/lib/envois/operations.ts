import "server-only";
import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import {
  changerStatutArticle,
  creerCategorie,
  deplacerArticle,
  deplacerCategorie,
  mettreArticleALaCorbeille,
  mettreCategorieALaCorbeille,
  modifierCategorie,
  publierCategorie,
  reordonner,
  restaurerArticle,
  restaurerCategorie,
  sauvegarderArticle,
} from "@/app/createur/contenu-actions";
import { confirmerEnvoi, preparerEnvoi, renommerFichier, type Cible } from "@/app/createur/fichiers-actions";
import { importerArticle } from "@/app/createur/outils/importer/actions";
import { fusionnerArticlesFonds, importerArticlesFonds, importerCategoriesFonds, terminerFonds } from "@/app/createur/outils/importer/fonds-actions";
import { confirmerImages, imagesAttendues, terminerImages } from "@/app/createur/outils/importer/images-actions";
import { enregistrerTraductions, terminerTraductions } from "@/app/createur/outils/importer/traductions-actions";
import { journaliser } from "../audit";
import { lireCompteCreateur } from "../auth-store";
import { arbreCategories, lireArticleAdmin, listerBlocsAdmin } from "../contenu-admin";
import { nettoyerDocument } from "../document-schema";
import { inscrireImages } from "../fonds-images";
import { ETAT_INITIAL } from "../form-state";
import { ESPACE, lienLecture, supprimerObjets } from "../stockage";
import { dbAdmin } from "../supabase";
import { PAGE_TRADUCTION } from "../traductions-donnees";
import { estUuid } from "../validation";
import { dansLEnvoi } from "./contexte";
import { estCleReponse, scellerReponse, type Contenu } from "./scelle";

/*
 * Ce qu'un envoi direct a le droit de faire : lire, ajouter, corriger, publier, mettre à la corbeille ou en sortir.
 *
 * Chaque opération passe par l'action du mode créateur qui existe déjà : mêmes contrôles, mêmes versions gardées, mêmes
 * lignes au journal. Ce qui n'est pas dans cette liste est impossible : aucune suppression définitive, rien sur les mots de
 * passe, la sécurité, les réglages, les comptes des lecteurs ni l'offre Premium.
 */

type Donnees = Record<string, unknown>;
type Retour = { resultat: unknown; fichiers?: Uint8Array[] };
type Operation = (donnees: Donnees, fichiers: Buffer[]) => Promise<Retour>;

/** Un paquet se lit dans la journée où il a été scellé, pas plus tard. */
const FRAICHEUR = 86_400;
/** Au-delà, la réponse dépasserait la limite du serveur : il faut demander moins à la fois. */
const REPONSE_AU_PLUS = 4_200_000;
const PAR_LECTURE = 1000;

const texte = (v: unknown): string => (typeof v === "string" ? v : "");
const uuids = (v: unknown, auPlus: number): string[] => [...new Set((Array.isArray(v) ? v : []).filter(estUuid))].slice(0, auPlus);
const refus = (message: string): Retour => ({ resultat: { ok: false, message } });

/** Une action qui reçoit un objet. Son type reste vérifié là où elle est écrite : elle contrôle elle-même tout ce qu'elle reçoit. */
const agir =
  <T,>(action: (donnees: T) => Promise<unknown>): Operation =>
  async (donnees) => ({ resultat: (await action(donnees as T)) ?? { ok: true } });

/** Une action de formulaire. Celle qui finit par changer de page a réussi : ici, il n'y a pas de page à changer. */
function remplir(action: (formData: FormData) => Promise<unknown>): Operation {
  return async (donnees) => {
    const formulaire = new FormData();
    for (const [nom, valeur] of Object.entries(donnees)) if (typeof valeur === "string") formulaire.set(nom, valeur);
    try {
      return { resultat: (await action(formulaire)) ?? { ok: true } };
    } catch (e) {
      if (String((e as { digest?: unknown } | null)?.digest ?? "").startsWith("NEXT_REDIRECT")) return { resultat: { ok: true } };
      throw e;
    }
  };
}

type Page = { data: unknown[] | null; error: { message: string } | null };
async function toutes(lire: (debut: number, fin: number) => PromiseLike<Page>): Promise<unknown[]> {
  const lignes: unknown[] = [];
  for (let debut = 0; debut < 200_000; debut += PAR_LECTURE) {
    const { data, error } = await lire(debut, debut + PAR_LECTURE - 1);
    if (error) throw new Error("Lecture impossible.");
    lignes.push(...(data ?? []));
    if ((data ?? []).length < PAR_LECTURE) break;
  }
  return lignes;
}

/** Le passage autour du mot trouvé. */
function extrait(contenu: string, mot: string): string {
  const place = contenu.toLowerCase().indexOf(mot.toLowerCase());
  return contenu.slice(Math.max(0, place - 160), Math.max(0, place) + mot.length + 160);
}

// ----------------------------------------------------------------------
// Lire
// ----------------------------------------------------------------------

/** Tout le plan de la bibliothèque : blocs, catégories, et la liste des articles (sans leur texte). */
async function plan(): Promise<Retour> {
  const [blocs, categories, articles] = await Promise.all([
    listerBlocsAdmin(),
    arbreCategories(),
    toutes((d, f) => dbAdmin().from("articles").select("id, titre, statut, ordre, categorie_id, updated_at").is("supprime_le", null).order("id").range(d, f)),
  ]);
  return { resultat: { ok: true, blocs, categories, articles } };
}

async function lireArticles(donnees: Donnees): Promise<Retour> {
  const articles = await Promise.all(uuids(donnees.ids, 30).map(lireArticleAdmin));
  return { resultat: { ok: true, articles: articles.filter(Boolean) } };
}

/** Cherche un mot ou une expression exacte dans le texte des articles et dans les traductions des images. */
async function chercher(donnees: Donnees): Promise<Retour> {
  const mot = texte(donnees.mot).trim().slice(0, 200);
  if (mot.length < 2) return refus("Mot trop court.");
  const motif = `%${mot.replace(/[\\%_]/g, "\\$&")}%`;
  const [a, i] = await Promise.all([
    dbAdmin().from("articles").select("id, titre, statut, contenu_texte").is("supprime_le", null).ilike("contenu_texte", motif).limit(60),
    dbAdmin().from("pages_fichiers").select("fichier_id, numero, texte, fichiers!inner(nom, type_mime, article_id)").ilike("texte", motif).limit(60),
  ]);
  if (a.error || i.error) return refus("La recherche n'a pas répondu.");
  return {
    resultat: {
      ok: true,
      articles: ((a.data ?? []) as Donnees[]).map(({ contenu_texte, ...x }) => ({ ...x, extrait: extrait(texte(contenu_texte), mot) })),
      fichiers: ((i.data ?? []) as Donnees[]).map(({ texte: t, ...x }) => ({ ...x, extrait: extrait(texte(t), mot) })),
    },
  };
}

async function lireTraductions(donnees: Donnees): Promise<Retour> {
  const { data, error } = await dbAdmin().from("pages_fichiers").select("fichier_id, texte").in("fichier_id", uuids(donnees.ids, 200)).eq("numero", PAGE_TRADUCTION);
  if (error) return refus("Lecture impossible.");
  return { resultat: { ok: true, traductions: Object.fromEntries(((data ?? []) as { fichier_id: string; texte: string }[]).map((x) => [x.fichier_id, x.texte])) } };
}

/** Les fichiers d'un article : images, documents, vidéos. */
async function lireFichiers(donnees: Donnees): Promise<Retour> {
  const lignes = await toutes((d, f) =>
    dbAdmin().from("fichiers").select("id, nom, type_mime, taille, etat, dans_liste, statut_texte, article_id").in("article_id", uuids(donnees.articles, 20)).order("id").range(d, f),
  );
  return { resultat: { ok: true, fichiers: lignes } };
}

/** Un fichier, ou un morceau d'un gros fichier. */
async function telecharger(donnees: Donnees): Promise<Retour> {
  if (!estUuid(donnees.id)) return refus("Fichier introuvable.");
  const { data: f } = await dbAdmin().from("fichiers").select("nom, chemin, type_mime, taille, etat").eq("id", donnees.id).maybeSingle();
  if (!f || f.etat !== "pret") return refus("Fichier introuvable.");
  const lien = await lienLecture(f.chemin as string);
  if (!lien) return refus("L'espace de stockage ne répond pas.");
  const debut = Math.max(0, Math.floor(Number(donnees.debut) || 0));
  const reponse = await fetch(lien, { headers: { Range: `bytes=${debut}-${debut + 3_800_000 - 1}` }, cache: "no-store", signal: AbortSignal.timeout(60_000) });
  if (!reponse.ok) return refus("Lecture du fichier impossible.");
  const octets = new Uint8Array(await reponse.arrayBuffer());
  return { resultat: { ok: true, nom: f.nom, type: f.type_mime, taille: f.taille, debut }, fichiers: [octets.subarray(0, 3_800_000)] };
}

// ----------------------------------------------------------------------
// Écrire
// ----------------------------------------------------------------------

/**
 * Corrige un article : seuls les champs envoyés changent. « base » (sa date de dernière modification) est exigée : une
 * correction faite entre-temps par le créateur n'est jamais écrasée. L'ancienne version reste dans l'historique.
 */
async function corrigerArticle(donnees: Donnees): Promise<Retour> {
  if (!estUuid(donnees.id) || !texte(donnees.base)) return refus("Il faut l'identifiant de l'article et sa date de dernière modification.");
  const actuel = await lireArticleAdmin(donnees.id);
  if (!actuel || actuel.supprime_le) return refus("Article introuvable, ou dans la corbeille.");
  const contenu = donnees.contenu ?? actuel.contenu;
  const resultat = await sauvegarderArticle({
    id: actuel.id,
    base: texte(donnees.base),
    titre: typeof donnees.titre === "string" ? donnees.titre : actuel.titre,
    resume: typeof donnees.resume === "string" ? donnees.resume : actuel.resume,
    contenu,
    etiquettes: typeof donnees.etiquettes === "string" ? donnees.etiquettes : actuel.etiquettes.join(", "),
    manuel: true,
  });
  if (resultat.ok && donnees.contenu) await inscrireImages(actuel.id, nettoyerDocument(contenu));
  return { resultat };
}

/** Un gros fichier (PDF, vidéo) arrive en plusieurs morceaux, rangés ici le temps de l'assembler. */
const cheminMorceau = (depot: string, rang: number) => `envois/${depot}/${String(rang).padStart(4, "0")}.pdf`;

async function deposer(donnees: Donnees, fichiers: Buffer[]): Promise<Retour> {
  const rang = Number(donnees.rang);
  if (!estUuid(donnees.depot) || !Number.isInteger(rang) || rang < 0 || rang > 400 || !fichiers[0]) return refus("Morceau non reconnu.");
  const { error } = await dbAdmin().storage.from(ESPACE).upload(cheminMorceau(donnees.depot, rang), fichiers[0], { upsert: true, contentType: "application/pdf" });
  return { resultat: { ok: !error } };
}

async function octetsDuDepot(donnees: Donnees): Promise<Buffer | null> {
  const total = Number(donnees.morceaux);
  if (!estUuid(donnees.depot) || !Number.isInteger(total) || total < 1 || total > 400) return null;
  const chemins = Array.from({ length: total }, (_, k) => cheminMorceau(donnees.depot as string, k));
  const morceaux: Buffer[] = [];
  for (const chemin of chemins) {
    const { data, error } = await dbAdmin().storage.from(ESPACE).download(chemin);
    if (error || !data) return null;
    morceaux.push(Buffer.from(await data.arrayBuffer()));
  }
  await supprimerObjets(chemins);
  const entier = Buffer.concat(morceaux);
  return createHash("sha256").update(entier).digest("hex") === donnees.sha256 ? entier : null;
}

async function ranger(chemin: string, octets: Uint8Array, type: string): Promise<boolean> {
  const { error } = await dbAdmin().storage.from(ESPACE).upload(chemin, octets, { upsert: true, contentType: type });
  return !error;
}

type Attendu = { id: string; chemin: string; type_mime: string };

/** Les images et les documents qu'un article attend déjà (ils portent leur identifiant). */
async function remplirImages(donnees: Donnees, fichiers: Buffer[]): Promise<Retour> {
  const ids = uuids(donnees.ids, 60);
  const depot = donnees.depot ? await octetsDuDepot(donnees) : null;
  if (donnees.depot && !depot) return refus("Les morceaux du fichier ne forment pas le fichier annoncé.");
  const recus = depot ? [depot] : fichiers;
  if (ids.length === 0 || recus.length !== ids.length) return refus("Il faut un fichier par identifiant.");
  const { data } = await dbAdmin().from("fichiers").select("id, chemin, type_mime").in("id", ids).eq("etat", "envoi");
  const attendus = new Map(((data ?? []) as Attendu[]).map((f) => [f.id, f] as const));
  const ranges = await Promise.all(
    ids.map(async (id, k) => {
      const f = attendus.get(id);
      return f && (await ranger(f.chemin, recus[k], f.type_mime)) ? { id, taille: recus[k].length } : null;
    }),
  );
  const images = ranges.filter((x): x is { id: string; taille: number } => x !== null);
  const confirmees = await confirmerImages({ images });
  return { resultat: { ...confirmees, demandees: ids.length, inconnues: ids.filter((id) => !attendus.has(id)) } };
}

/** Joint un nouveau fichier à un article ou à une catégorie (document, vidéo). */
async function joindre(donnees: Donnees, fichiers: Buffer[]): Promise<Retour> {
  const octets = donnees.depot ? await octetsDuDepot(donnees) : (fichiers[0] ?? null);
  if (!octets) return refus("Fichier incomplet.");
  const prepare = await preparerEnvoi({
    cible: donnees.cible as Cible,
    nom: texte(donnees.nom),
    typeDeclare: texte(donnees.type),
    taille: octets.length,
    dansListe: donnees.dansListe !== false,
    empreinte: createHash("sha256").update(octets).digest("hex"),
  });
  if (!prepare.ok) return { resultat: prepare };
  const { data: f } = await dbAdmin().from("fichiers").select("chemin").eq("id", prepare.id).single();
  if (!f || !(await ranger(f.chemin as string, octets, prepare.typeMime))) {
    await dbAdmin().from("fichiers").delete().eq("id", prepare.id).eq("etat", "envoi");
    return refus("L'espace de stockage n'a pas pris le fichier.");
  }
  return { resultat: { ...(await confirmerEnvoi({ id: prepare.id })), id: prepare.id } };
}

/** Fin d'un envoi : une ligne au journal, et le site montre aussitôt ce qui a changé. */
async function terminer(donnees: Donnees): Promise<Retour> {
  await journaliser("envoi_direct", { resume: texte(donnees.resume).slice(0, 300) });
  revalidatePath("/", "layout");
  return { resultat: { ok: true } };
}

const OPERATIONS: Record<string, Operation> = {
  plan,
  lire_articles: lireArticles,
  chercher,
  lire_traductions: lireTraductions,
  lire_fichiers: lireFichiers,
  telecharger,
  images_attendues: async () => ({ resultat: await imagesAttendues() }),

  creer_article: agir(importerArticle),
  corriger_article: corrigerArticle,
  statut_article: agir(changerStatutArticle),
  deplacer_article: remplir((f) => deplacerArticle(ETAT_INITIAL, f)),
  corbeille_article: remplir(mettreArticleALaCorbeille),
  restaurer_article: remplir(restaurerArticle),

  creer_categorie: remplir((f) => creerCategorie(ETAT_INITIAL, f)),
  modifier_categorie: remplir((f) => modifierCategorie(ETAT_INITIAL, f)),
  statut_categorie: remplir(publierCategorie),
  deplacer_categorie: remplir((f) => deplacerCategorie(ETAT_INITIAL, f)),
  corbeille_categorie: remplir(mettreCategorieALaCorbeille),
  restaurer_categorie: remplir(restaurerCategorie),
  reordonner: agir(reordonner),

  fonds_categories: agir(importerCategoriesFonds),
  fonds_articles: agir(importerArticlesFonds),
  fonds_fusions: agir(fusionnerArticlesFonds),
  fonds_fin: agir(terminerFonds),
  traductions: agir(enregistrerTraductions),
  traductions_fin: agir(terminerTraductions),
  deposer,
  images: remplirImages,
  images_fin: agir(terminerImages),
  joindre,
  renommer_fichier: agir(renommerFichier),

  terminer,
};

export const NOMS_OPERATIONS = Object.keys(OPERATIONS);

/** Exécute un paquet déjà ouvert. Rend la réponse scellée, ou null si la fiche n'est pas celle d'un envoi. */
export async function executerEnvoi({ fiche, fichiers }: Contenu): Promise<Buffer | null> {
  const { operation, donnees, reponse, cree } = fiche;
  if (typeof operation !== "string" || !estCleReponse(reponse) || typeof cree !== "number") return null;
  if (Math.abs(Date.now() / 1000 - cree) > FRAICHEUR) return null;
  const repondre = (r: Retour) => scellerReponse(reponse, { operation, resultat: r.resultat }, r.fichiers);

  if (!Object.hasOwn(OPERATIONS, operation)) return repondre(refus(`Opération inconnue : ${operation}.`));
  const compte = await lireCompteCreateur();
  if (!compte) return repondre(refus("Le site n'a pas encore de créateur."));
  try {
    const recues = donnees && typeof donnees === "object" && !Array.isArray(donnees) ? (donnees as Donnees) : {};
    const scellee = repondre(await dansLEnvoi(compte, () => OPERATIONS[operation](recues, fichiers)));
    return scellee.length <= REPONSE_AU_PLUS ? scellee : repondre(refus("Réponse trop lourde : demande moins d'éléments à la fois."));
  } catch (e) {
    return repondre(refus(e instanceof Error ? e.message.slice(0, 300) : "Erreur du serveur."));
  }
}
