import "server-only";
import { gunzipSync, gzipSync } from "node:zlib";
import { cache } from "react";
import { imagesDeGalerie, sourceVide } from "./document-schema";
import { blocsEtArticles, etiquettesParArticle } from "./entrees-donnees";
import type { Espace } from "./espaces";
import { garder } from "./garde";
import { normaliserVite } from "./occurrences-texte";
import { dbPublic } from "./supabase";

/*
 * L'index des sources : chaque livre, étude ou manuscrit cité au bas d'un article, avec la liste des articles qui
 * s'en servent, et chaque capture légendée (une page de livre, une diapositive), avec l'article où elle se trouve.
 * Tout est relevé dans les articles publiés : rien n'est à tenir à jour à la main.
 */

export type Citation = { id: string; titre: string; page: string };
export type OuvrageCite = { cle: string; auteur: string; ouvrage: string; edition: string; lettre: string; rang: string; citations: Citation[] };
/** `galerie` : le titre donné au groupe d'images dans l'article (« Carrousel SB9 »), vide le plus souvent. */
export type ImageCitee = { fichier: string; legende: string; l: number; h: number; id: string; titre: string; galerie: string };
/** `sujets` : les étiquettes de chaque article, pour chercher une source par son sujet (« niqab », « Trinité »). */
export type IndexSources = { ouvrages: OuvrageCite[]; images: ImageCitee[]; sujets: Record<string, string> };

type Noeud = { type?: string; attrs?: Record<string, unknown>; content?: Noeud[] };

const PAR_LOT = 40;
const EN_MEME_TEMPS = 5;
const UN_JOUR = 86_400;

/** Article arabe en tête d'un nom, ignoré pour le classement : « al-Bukhārī » se range à B. */
const ARTICLE = /^(?:al|ar|an|as|ash|at|ath|ad|adh|az|el)[\s-]+/u;
/** Un nom arabe garde son ordre (« Ibn Kathīr » à I) ; un nom d'Occident se range au nom de famille (« Robert G. Hoyland » à H). */
const NOM_ARABE = /(?:^|\s)(?:ibn|bin|bint|abu|abi|umm|abd|imam|al|ar|an|as|ash|at|ath|ad|adh|az)(?:[\s-]|$)/u;
/** Une institution, une revue, un livre sans auteur : on garde le premier mot. */
const PAS_UNE_PERSONNE = /^(?:l['’]|(?:le|la|les|the|eglise|concile|conference|universite|university|bibliotheque|encyclopedie|encyclopaedia|institut|academie|collectif|anonyme|islamic|talmud|midrash|bible|nova|codex|chronique|genese|livre|oxford|cambridge)\s)/u;

export function rangSource(auteur: string, ouvrage: string): string {
  const nom = normaliserVite(auteur || ouvrage).replace(/^[^\p{L}\p{N}]+/u, "");
  const premier = nom.split(/,|;|\(|\set\s|\s&\s|\sdans\s/u)[0].trim();
  if (!auteur || PAS_UNE_PERSONNE.test(nom)) return nom.replace(/^(?:l['’]|(?:le|la|les|the)\s)/u, "");
  if (NOM_ARABE.test(premier)) return premier.replace(ARTICLE, "");
  const mots = premier.split(/\s+/);
  // « Irénée de Lyon », « Thomas d'Aquin » : un nom ancien et un lieu, rangés au prénom.
  if (mots.length < 2 || mots.length > 5 || /\s(?:de|du|des|le|la|of|d['’]\S*)(?:\s|$)/u.test(premier)) return premier;
  return `${mots[mots.length - 1]} ${mots.slice(0, -1).join(" ")}`;
}

function lettreDe(rang: string): string {
  const l = (rang[0] ?? "").toUpperCase();
  return /[A-Z]/.test(l) ? l : "#";
}

const texte = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

async function lireContenus(ids: string[]): Promise<{ id: string; contenu: Noeud }[]> {
  const lots: string[][] = [];
  for (let i = 0; i < ids.length; i += PAR_LOT) lots.push(ids.slice(i, i + PAR_LOT));
  const lus: { id: string; contenu: Noeud }[] = [];
  for (let i = 0; i < lots.length; i += EN_MEME_TEMPS) {
    const reponses = await Promise.all(lots.slice(i, i + EN_MEME_TEMPS).map((lot) => dbPublic().from("articles").select("id, contenu").in("id", lot)));
    for (const { data, error } of reponses) {
      if (error) throw new Error("Lecture des sources impossible.");
      lus.push(...((data ?? []) as { id: string; contenu: Noeud }[]));
    }
  }
  return lus;
}

/** Gardé compressé : la liste entière tient ainsi loin sous la taille permise par le cache. */
const relever = garder(
  "index-sources-3",
  async (espace: Espace): Promise<string> => {
    const { articles } = await blocsEtArticles(espace);
    const titres = new Map(articles.map((a) => [a.id, a.titre]));
    const sujets = await etiquettesParArticle(espace);
    const contenus = new Map((await lireContenus(articles.map((a) => a.id))).map((c) => [c.id, c.contenu]));
    const ouvrages = new Map<string, OuvrageCite>();
    const images: ImageCitee[] = [];
    const vues = new Set<string>();

    const parcourir = (n: Noeud | undefined, id: string, titre: string): void => {
      if (!n || typeof n !== "object") return;
      if (n.type === "source" && !sourceVide(n.attrs)) {
        const auteur = texte(n.attrs?.auteur);
        const ouvrage = texte(n.attrs?.ouvrage);
        const edition = texte(n.attrs?.edition);
        const cle = normaliserVite(`${auteur} | ${ouvrage}`).replace(/[^\p{L}\p{N}|]+/gu, " ").trim();
        let o = ouvrages.get(cle);
        if (!o) {
          const rang = rangSource(auteur, ouvrage);
          o = { cle, auteur, ouvrage, edition, lettre: lettreDe(rang), rang, citations: [] };
          ouvrages.set(cle, o);
        }
        if (edition.length > o.edition.length) o.edition = edition;
        o.citations.push({ id, titre, page: texte(n.attrs?.page) });
      }
      if (n.type === "galerie") {
        const galerie = texte(n.attrs?.titre);
        for (const i of imagesDeGalerie(n.attrs)) {
          const repere = `${i.fichier} ${id}`;
          if (!i.legende || vues.has(repere)) continue;
          vues.add(repere);
          images.push({ fichier: i.fichier, legende: i.legende, l: i.l, h: i.h, id, titre, galerie });
        }
      }
      for (const enfant of n.content ?? []) parcourir(enfant, id, titre);
    };
    for (const a of articles) parcourir(contenus.get(a.id), a.id, titres.get(a.id) ?? "");

    const index: IndexSources = {
      ouvrages: [...ouvrages.values()].sort((a, b) => a.rang.localeCompare(b.rang, "fr") || a.ouvrage.localeCompare(b.ouvrage, "fr")),
      images,
      sujets,
    };
    return gzipSync(JSON.stringify(index)).toString("base64");
  },
  UN_JOUR,
);

export const indexSources = cache(async (espace: Espace): Promise<IndexSources> => JSON.parse(gunzipSync(Buffer.from(await relever(espace), "base64")).toString("utf8")) as IndexSources);

/** Tous les mots cherchés doivent s'y trouver, dans n'importe quel ordre, sans tenir compte des accents ni des points. */
export function filtreMots(q: string): (texte: string) => boolean {
  const mots = normaliserVite(q)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  return (t) => {
    const n = normaliserVite(t);
    return mots.every((m) => n.includes(m));
  };
}
