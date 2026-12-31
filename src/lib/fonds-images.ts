import "server-only";
import { imagesDeGalerie, type ImageGalerie, type NoeudJSON } from "./document-schema";
import { dbAdmin } from "./supabase";
import { estUuid } from "./validation";

/** Toutes les images rangées dans les galeries d'un document. */
function imagesDuDocument(document: NoeudJSON): ImageGalerie[] {
  const sortie = new Map<string, ImageGalerie>();
  const parcourir = (n: NoeudJSON) => {
    if (n.type === "galerie") for (const i of imagesDeGalerie(n.attrs)) sortie.set(i.fichier, i);
    for (const e of n.content ?? []) parcourir(e);
  };
  parcourir(document);
  return [...sortie.values()];
}

/** Les documents PDF rangés dans un article. */
function documentsDuDocument(document: NoeudJSON): { fichier: string; nom: string }[] {
  const sortie = new Map<string, string>();
  const parcourir = (n: NoeudJSON) => {
    if (n.type === "documentPdf" && estUuid(n.attrs?.fichier)) sortie.set(String(n.attrs?.fichier), String(n.attrs?.nom ?? ""));
    for (const e of n.content ?? []) parcourir(e);
  };
  parcourir(document);
  return [...sortie].map(([fichier, nom]) => ({ fichier, nom }));
}

/**
 * Inscrit d'avance les images et les documents PDF de l'article (état « envoi ») : elles seront envoyées ensuite, dans « Images des
 * articles importés ». Une image déjà arrivée n'est pas touchée ; une image inscrite que l'article ne montre plus
 * et qui n'a jamais été envoyée est oubliée.
 */
export async function inscrireImages(articleId: string, document: NoeudJSON): Promise<void> {
  const images = imagesDuDocument(document);
  const documents = documentsDuDocument(document);
  const base = dbAdmin();
  const { data } = await base.from("fichiers").select("id").eq("article_id", articleId).eq("etat", "envoi").eq("taille", 0).eq("dans_liste", false);
  const voulues = new Set([...images, ...documents].map((i) => i.fichier));
  const oubliees = (data ?? []).map((x) => x.id as string).filter((id) => !voulues.has(id));
  if (oubliees.length > 0) await base.from("fichiers").delete().in("id", oubliees.slice(0, 500));
  for (let k = 0; k < images.length; k += 200) {
    await base.from("fichiers").upsert(
      images.slice(k, k + 200).map((i) => ({
        id: i.fichier,
        article_id: articleId,
        nom: (i.legende || i.alt || "Image").slice(0, 200),
        chemin: `article/${articleId}/${i.fichier}.webp`,
        type_mime: "image/webp",
        taille: 0,
        etat: "envoi",
        dans_liste: false,
        statut_texte: "non_applicable",
      })),
      { onConflict: "id", ignoreDuplicates: true },
    );
  }
  if (documents.length > 0) {
    await base.from("fichiers").upsert(
      documents.slice(0, 50).map((d) => ({
        id: d.fichier,
        article_id: articleId,
        nom: (d.nom || "Document").slice(0, 200),
        chemin: `article/${articleId}/${d.fichier}.pdf`,
        type_mime: "application/pdf",
        taille: 0,
        etat: "envoi",
        dans_liste: false,
        statut_texte: "en_attente",
      })),
      { onConflict: "id", ignoreDuplicates: true },
    );
  }
}
