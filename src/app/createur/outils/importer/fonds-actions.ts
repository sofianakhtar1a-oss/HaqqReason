"use server";

import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { journaliser } from "@/lib/audit";
import { imagesDeGalerie, nettoyerDocument, type ImageGalerie, type NoeudJSON } from "@/lib/document-schema";
import { champsRecherche, creerVersion, enregistrerEtiquettes, majLiens, majSens } from "@/lib/ecriture-articles";
import { validerDocument } from "@/lib/editeur/validation-serveur";
import { lireFusions, type ArticleFonds, type BilanFonds, type CategorieFonds, type FusionFonds, type RetourFonds } from "@/lib/fonds";
import { estIcone } from "@/lib/icones";
import { sessionCreateur } from "@/lib/session";
import { dbAdmin } from "@/lib/supabase";
import { cleEtiquette, estUuid, LIMITES, ligne, slugifier } from "@/lib/validation";

/*
 * Import d'un « fonds » : un fichier privé, préparé hors du site, qui contient des catégories et des
 * articles déjà mis en page avec les blocs de HaqqReason.
 *
 * Quatre règles :
 *  - rien de ce que le créateur a écrit n'est touché : un article qui porte déjà ce titre à cet endroit
 *    est laissé tel quel, et un article importé puis corrigé à la main n'est plus jamais remplacé ;
 *  - importer deux fois le même fichier ne crée aucun doublon : un registre garde le lien entre la clé
 *    de chaque élément du fichier et son identifiant dans la base ;
 *  - deux articles du fonds réunis en un seul : l'ancien repasse en brouillon (il n'est jamais effacé) et son
 *    adresse conduit au nouveau ;
 *  - tout est revérifié ici, comme pour un article venu de l'éditeur.
 */

type Entree = { id: string; e: string };
/** « fusions » : identifiant de l'article réuni vers identifiant de celui qui le contient désormais. */
type Registre = { categories: Record<string, Entree>; articles: Record<string, Entree>; fusions: Record<string, string> };

const RE_SOURCE = /^[a-z][a-z0-9_]{1,30}$/;
const RE_CLE = /^[a-z0-9][a-z0-9/_-]{0,119}$/;
const EXPIRE = { ok: false as const, message: "Ta session a expiré. Reconnecte-toi, puis relance l'import : ce qui est déjà importé ne sera pas refait." };

const cleRegistre = (source: string) => `module_fonds_${source}`.slice(0, 48);

function empreinte(...morceaux: unknown[]): string {
  return createHash("sha256").update(JSON.stringify(morceaux)).digest("hex").slice(0, 24);
}

/** Forme stable d'un contenu (l'ordre des clés d'un JSON relu en base peut changer). */
function stable(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(stable);
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    return Object.fromEntries(
      Object.keys(o)
        .sort()
        .map((k) => [k, stable(o[k])]),
    );
  }
  return v;
}
const empreinteArticle = (titre: string, resume: string, contenu: unknown) => empreinte(titre, resume, stable(nettoyerDocument(contenu)));
const empreinteCategorie = (titre: string, description: string, icone: string) => empreinte(titre, description, icone);

async function lireRegistre(source: string): Promise<Registre> {
  const { data, error } = await dbAdmin().from("reglages").select("valeur").eq("cle", cleRegistre(source)).maybeSingle();
  if (error) throw new Error("Lecture du registre impossible.");
  const v = (data?.valeur ?? {}) as Partial<Registre>;
  return { categories: { ...(v.categories ?? {}) }, articles: { ...(v.articles ?? {}) }, fusions: { ...(v.fusions ?? {}) } };
}

async function ecrireRegistre(source: string, registre: Registre): Promise<void> {
  const { error } = await dbAdmin().from("reglages").upsert({ cle: cleRegistre(source), valeur: registre as never }, { onConflict: "cle" });
  if (error) throw new Error("Écriture du registre impossible.");
}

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
async function inscrireImages(articleId: string, document: NoeudJSON): Promise<void> {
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

const texte = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const entier = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 2_000_000_000 ? v : 0);
const nouveauBilan = (): BilanFonds => ({ crees: 0, modifies: 0, inchanges: 0, laisses: [], erreurs: [] });

/** Crée ou complète les catégories du fonds, parents d'abord. */
export async function importerCategoriesFonds(donnees: { source: string; categories: CategorieFonds[] }): Promise<RetourFonds> {
  if (!(await sessionCreateur())) return EXPIRE;
  const source = String(donnees.source ?? "");
  if (!RE_SOURCE.test(source) || !Array.isArray(donnees.categories) || donnees.categories.length > 1000) return { ok: false, message: "Fichier non reconnu." };
  const base = dbAdmin();
  const { data: blocs } = await base.from("blocs").select("id, slug");
  const parSlug = new Map((blocs ?? []).map((b) => [b.slug as string, b.id as string]));
  const bilan = nouveauBilan();
  let registre: Registre;
  try {
    registre = await lireRegistre(source);
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }

  for (const c of donnees.categories) {
    const cle = String(c?.cle ?? "");
    const titre = ligne(texte(c?.titre, LIMITES.titreCategorie));
    const description = texte(c?.description, LIMITES.descriptionCategorie);
    const icone = estIcone(String(c?.icone ?? "")) ? String(c.icone) : "dossier";
    const blocId = parSlug.get(String(c?.bloc ?? ""));
    const parent = c?.parent ? registre.categories[c.parent]?.id : null;
    if (!RE_CLE.test(cle) || !titre || !blocId || parent === undefined) {
      bilan.erreurs.push(`Catégorie « ${titre || cle} » : emplacement ou titre invalide.`);
      continue;
    }
    const e = empreinteCategorie(titre, description, icone);
    const connue = registre.categories[cle];
    if (connue) {
      const { data: actuelle } = await base.from("categories").select("id, titre, description, icone, supprime_le").eq("id", connue.id).maybeSingle();
      if (actuelle?.supprime_le) {
        bilan.laisses.push(`Catégorie « ${titre} » : dans la corbeille, elle y reste.`);
        continue;
      }
      if (actuelle) {
        const enBase = empreinteCategorie(actuelle.titre as string, actuelle.description as string, actuelle.icone as string);
        if (enBase === e || connue.e === "existante") bilan.inchanges++;
        else if (enBase !== connue.e) bilan.laisses.push(`Catégorie « ${actuelle.titre} » : modifiée à la main.`);
        else {
          const { error } = await base.from("categories").update({ titre, slug: slugifier(titre), description, icone, ordre: entier(c.ordre) }).eq("id", connue.id);
          if (error) bilan.erreurs.push(`Catégorie « ${titre} » : mise à jour impossible.`);
          else {
            bilan.modifies++;
            registre.categories[cle] = { id: connue.id, e };
          }
        }
        continue;
      }
    }
    // Une catégorie du même nom au même endroit existe déjà : on s'y range, sans la modifier.
    let recherche = base.from("categories").select("id").eq("bloc_id", blocId).eq("titre", titre).is("supprime_le", null);
    recherche = parent ? recherche.eq("parent_id", parent) : recherche.is("parent_id", null);
    const { data: jumelles } = await recherche.limit(1);
    if (jumelles?.[0]) {
      registre.categories[cle] = { id: jumelles[0].id as string, e: "existante" };
      bilan.inchanges++;
      continue;
    }
    const { data: creee, error } = await base
      .from("categories")
      .insert({ bloc_id: blocId, parent_id: parent, titre, slug: slugifier(titre), description, icone, ordre: entier(c.ordre), statut: "publie" })
      .select("id")
      .single();
    if (error || !creee) bilan.erreurs.push(`Catégorie « ${titre} » : création impossible.`);
    else {
      registre.categories[cle] = { id: creee.id as string, e };
      bilan.crees++;
    }
  }
  try {
    await ecrireRegistre(source, registre);
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
  return { ok: true, bilan };
}

/** Importe un lot d'articles (les catégories doivent déjà l'être). */
export async function importerArticlesFonds(donnees: { source: string; articles: ArticleFonds[]; publier: boolean }): Promise<RetourFonds> {
  if (!(await sessionCreateur())) return EXPIRE;
  const source = String(donnees.source ?? "");
  if (!RE_SOURCE.test(source) || !Array.isArray(donnees.articles) || donnees.articles.length > 50) return { ok: false, message: "Lot non reconnu." };
  const base = dbAdmin();
  const statut = donnees.publier === true ? "publie" : "brouillon";
  const bilan = nouveauBilan();
  let registre: Registre;
  try {
    registre = await lireRegistre(source);
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }

  for (const a of donnees.articles) {
    const cle = String(a?.cle ?? "");
    const titre = ligne(texte(a?.titre, LIMITES.titreArticle));
    const resume = texte(a?.resume, LIMITES.resume);
    const categorieId = registre.categories[String(a?.categorie ?? "")]?.id;
    if (!RE_CLE.test(cle) || !titre || !estUuid(categorieId)) {
      bilan.erreurs.push(`« ${titre || cle} » : clé, titre ou catégorie invalide.`);
      continue;
    }
    const valide = validerDocument(a.contenu);
    if (!valide.ok) {
      bilan.erreurs.push(`« ${titre} » : mise en page non reconnue.`);
      continue;
    }
    const vues = new Set<string>();
    const etiquettes: string[] = [];
    for (const brut of Array.isArray(a.etiquettes) ? a.etiquettes : []) {
      const nom = ligne(texte(brut, LIMITES.etiquette));
      if (!nom || vues.has(cleEtiquette(nom)) || etiquettes.length >= LIMITES.etiquettesParArticle) continue;
      vues.add(cleEtiquette(nom));
      etiquettes.push(nom);
    }
    const recherche = champsRecherche(valide.document, etiquettes);
    if (recherche.contenu_texte.length > LIMITES.texte) {
      bilan.erreurs.push(`« ${titre} » : article trop long.`);
      continue;
    }
    const e = empreinteArticle(titre, resume, valide.document);
    const { data: categorie } = await base.from("categories").select("bloc_id, supprime_le").eq("id", categorieId).maybeSingle();
    if (!categorie || categorie.supprime_le) {
      bilan.erreurs.push(`« ${titre} » : sa catégorie n'existe plus.`);
      continue;
    }
    const champs = { bloc_id: categorie.bloc_id as string, categorie_id: categorieId, titre, slug: slugifier(titre), resume, contenu: valide.document, ordre: entier(a.ordre), ...recherche };

    const connu = registre.articles[cle];
    let id = "";
    if (connu) {
      const { data: actuel } = await base.from("articles").select("id, titre, resume, contenu, categorie_id, supprime_le").eq("id", connu.id).maybeSingle();
      if (actuel?.supprime_le) {
        bilan.laisses.push(`« ${titre} » : dans la corbeille, il y reste.`);
        continue;
      }
      if (actuel) {
        const enBase = empreinteArticle(actuel.titre as string, actuel.resume as string, actuel.contenu);
        if (enBase !== connu.e && enBase !== e) {
          bilan.laisses.push(`« ${actuel.titre} » : corrigé à la main, laissé tel quel.`);
          continue;
        }
        const { error } = await base.from("articles").update(champs).eq("id", connu.id);
        if (error) {
          bilan.erreurs.push(`« ${titre} » : mise à jour impossible.`);
          continue;
        }
        id = connu.id;
        if (enBase === e) bilan.inchanges++;
        else {
          await creerVersion(id, "enregistrement");
          bilan.modifies++;
        }
      }
    }
    if (!id) {
      // Le créateur a déjà un article de ce titre à cet endroit : on n'y touche pas et on n'en crée pas un second.
      const { data: jumeau } = await base.from("articles").select("id").eq("categorie_id", categorieId).eq("titre", titre).is("supprime_le", null).limit(1);
      if (jumeau?.[0]) {
        bilan.laisses.push(`« ${titre} » : un article porte déjà ce titre dans cette catégorie.`);
        continue;
      }
      const { data: cree, error } = await base.from("articles").insert({ ...champs, statut }).select("id").single();
      if (error || !cree) {
        bilan.erreurs.push(`« ${titre} » : création impossible.`);
        continue;
      }
      id = cree.id as string;
      bilan.crees++;
    }
    registre.articles[cle] = { id, e };
    await enregistrerEtiquettes(id, etiquettes, false);
    await inscrireImages(id, valide.document);
    await majLiens(id, valide.document);
    majSens(id, titre, resume, recherche.contenu_texte);
  }
  await base.rpc("nettoyer_etiquettes");
  try {
    await ecrireRegistre(source, registre);
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
  return { ok: true, bilan };
}

/**
 * Réunit des articles : celui qui est devenu inutile repasse en brouillon, et son adresse mène à celui qui le contient.
 * Rien n'est effacé, et un article corrigé à la main n'est pas touché.
 */
export async function fusionnerArticlesFonds(donnees: { source: string; fusions: FusionFonds[] }): Promise<RetourFonds> {
  if (!(await sessionCreateur())) return EXPIRE;
  const source = String(donnees.source ?? "");
  const fusions = lireFusions(donnees.fusions);
  if (!RE_SOURCE.test(source) || fusions.length > 500) return { ok: false, message: "Liste non reconnue." };
  const base = dbAdmin();
  const bilan = nouveauBilan();
  let registre: Registre;
  try {
    registre = await lireRegistre(source);
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }

  for (const { de, vers } of fusions) {
    const ancien = registre.articles[de];
    const nouveau = registre.articles[vers];
    // Jamais importé : il n'y a rien à ranger.
    if (!ancien) continue;
    if (!nouveau) {
      bilan.erreurs.push(`« ${de} » : l'article qui doit le contenir n'est pas encore importé.`);
      continue;
    }
    const [{ data: a }, { data: b }] = await Promise.all([
      base.from("articles").select("id, titre, resume, contenu, statut, supprime_le").eq("id", ancien.id).maybeSingle(),
      base.from("articles").select("id, statut, supprime_le").eq("id", nouveau.id).maybeSingle(),
    ]);
    if (!a || a.supprime_le) continue;
    if (!b || b.supprime_le || b.statut !== "publie") {
      bilan.laisses.push(`« ${a.titre} » : l'article qui doit le contenir n'est pas publié.`);
      continue;
    }
    if (empreinteArticle(a.titre as string, a.resume as string, a.contenu) !== ancien.e) {
      bilan.laisses.push(`« ${a.titre} » : corrigé à la main, laissé tel quel.`);
      continue;
    }
    if (a.statut === "brouillon" && registre.fusions[ancien.id] === nouveau.id) {
      bilan.inchanges++;
      continue;
    }
    const { error } = await base.from("articles").update({ statut: "brouillon" }).eq("id", ancien.id);
    if (error) {
      bilan.erreurs.push(`« ${a.titre} » : réunion impossible.`);
      continue;
    }
    registre.fusions[ancien.id] = nouveau.id;
    bilan.modifies++;
    await journaliser("article_reuni", { id: ancien.id, titre: a.titre, vers: nouveau.id });
  }
  try {
    await ecrireRegistre(source, registre);
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
  return { ok: true, bilan };
}

/** Fin d'import : le site entier est rafraîchi. Rend l'adresse de chaque article, pour contrôle. */
export async function terminerFonds(donnees: { source: string; crees: number; modifies: number; cles: string[] }): Promise<{ ok: true; adresses: Record<string, string> } | { ok: false; message: string }> {
  if (!(await sessionCreateur())) return EXPIRE;
  const source = String(donnees.source ?? "");
  if (!RE_SOURCE.test(source)) return { ok: false, message: "Fichier non reconnu." };
  await journaliser("fonds_importe", { source, crees: Number(donnees.crees) || 0, modifies: Number(donnees.modifies) || 0 });
  revalidatePath("/", "layout");
  try {
    const registre = await lireRegistre(source);
    const cles = new Set((Array.isArray(donnees.cles) ? donnees.cles : []).map(String));
    return {
      ok: true,
      adresses: Object.fromEntries(
        Object.entries(registre.articles)
          .filter(([k]) => cles.has(k))
          .map(([k, v]) => [k, v.id]),
      ),
    };
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
}
