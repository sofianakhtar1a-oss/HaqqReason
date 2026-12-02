/*
 * Préparation d'une vidéo de la galerie du téléphone, dans le navigateur, avant son envoi :
 * 1. analyse (durée, dimensions, codecs) ;
 * 2. si besoin, transformation en une vidéo lisible partout (MP4 H.264) : vidéo HEVC ou MOV de l'iPhone,
 *    ou vidéo trop lourde pour l'espace de stockage (elle est alors allégée juste ce qu'il faut) ;
 * 3. image d'affiche (une image de la vidéo, montrée avant la lecture).
 * Rien n'est envoyé ici : envoyerFichier() s'en charge ensuite.
 */
import { typeDepuisNom } from "@/lib/fichiers";
import type { Suivi } from "./envoi";

export type VideoPreparee = {
  /** Le fichier à envoyer (l'original quand il convient déjà). */
  fichier: File;
  largeur: number;
  hauteur: number;
  /** Durée en secondes (0 si inconnue). */
  duree: number;
  /** Image d'affiche en JPEG, ou null si le navigateur n'a pas su la tirer de la vidéo. */
  affiche: File | null;
  /** Ce qui a été fait, en clair (« convertie en MP4 », « allégée en 720p »…). */
  avertissements: string[];
};

/** Marge sous la limite : l'en-tête du conteneur et l'imprécision des encodeurs. */
const MARGE = 0.9;
const DEBIT_SON = 96_000;
const DEBIT_SON_BAS = 64_000;
const DEBIT_VIDEO_MIN = 150_000;
const DEBIT_VIDEO_MAX = 6_000_000;

const sansExtension = (nom: string) => nom.replace(/\.[^.]+$/, "") || "Vidéo";

function annule(signal?: AbortSignal) {
  if (signal?.aborted) throw new DOMException("Arrêté", "AbortError");
}

/** Le petit côté visé pour un débit donné (une vidéo ne sera jamais agrandie). */
export function petitCotePour(debitVideo: number): number {
  if (debitVideo >= 3_500_000) return 1080;
  if (debitVideo >= 1_500_000) return 720;
  if (debitVideo >= 700_000) return 540;
  if (debitVideo >= 350_000) return 480;
  return 360;
}

/** Dimensions ramenées (petit côté ≤ cote), paires comme l'exigent les encodeurs ; null si rien à réduire. */
export function dimensionsReduites(largeur: number, hauteur: number, cote: number): { largeur: number; hauteur: number } | null {
  const petit = Math.min(largeur, hauteur);
  if (!petit || petit <= cote) return null;
  const e = cote / petit;
  const pair = (x: number) => Math.max(2, Math.round((x * e) / 2) * 2);
  return { largeur: pair(largeur), hauteur: pair(hauteur) };
}

/**
 * Débits pour qu'une vidéo de `duree` secondes tienne dans `limite` octets.
 * null : même au plus bas, elle ne tiendrait pas (il faut la découper).
 */
export function debitsPour(duree: number, limite: number): { video: number; son: number } | null {
  if (!(duree > 0)) return { video: 2_500_000, son: DEBIT_SON };
  const total = (limite * MARGE * 8) / duree;
  const son = total < 800_000 ? DEBIT_SON_BAS : DEBIT_SON;
  const video = Math.min(DEBIT_VIDEO_MAX, Math.floor(total - son));
  if (video < DEBIT_VIDEO_MIN) return null;
  return { video, son };
}

type Analyse = {
  conteneur: "mp4" | "mov" | "webm" | "mkv" | "autre";
  codecVideo: string | null;
  codecSon: string | null;
  largeur: number;
  hauteur: number;
  duree: number;
};

/** Lisible tel quel par Safari, Chrome, Firefox et Edge, sur téléphone comme sur ordinateur. */
export function lisiblePartout(a: Pick<Analyse, "conteneur" | "codecVideo" | "codecSon">): boolean {
  if (a.conteneur === "mp4") return a.codecVideo === "avc" && (!a.codecSon || a.codecSon === "aac" || a.codecSon === "mp3");
  if (a.conteneur === "webm") return (a.codecVideo === "vp8" || a.codecVideo === "vp9") && (!a.codecSon || a.codecSon === "opus" || a.codecSon === "vorbis");
  return false;
}

/** Seul l'emballage change (MOV ou MKV en H.264 → MP4) : rapide, sans perte. */
export function simplementReemballable(a: Pick<Analyse, "conteneur" | "codecVideo" | "codecSon">): boolean {
  return (a.conteneur === "mov" || a.conteneur === "mkv") && a.codecVideo === "avc" && (!a.codecSon || a.codecSon === "aac" || a.codecSon === "mp3");
}

type Mediabunny = typeof import("mediabunny");

/** Le navigateur ne sait pas décoder la vidéo (HEVC sur un ordinateur sans décodeur, par exemple). */
class IllisibleIci extends Error {
  constructor() {
    super("Ton navigateur ne sait pas lire le format de cette vidéo. Essaie depuis ton téléphone, ou avec Safari, Chrome ou Edge à jour.");
  }
}

async function analyser(m: Mediabunny, fichier: Blob): Promise<Analyse> {
  const entree = new m.Input({ source: new m.BlobSource(fichier), formats: m.ALL_FORMATS });
  const format = await entree.getFormat();
  const piste = await entree.getPrimaryVideoTrack();
  if (!piste) throw new Error("Ce fichier ne contient pas d'images : choisis une vidéo.");
  const son = await entree.getPrimaryAudioTrack();
  const duree = await entree.computeDuration().catch(() => 0);
  const conteneur = format === m.MP4 ? "mp4" : format === m.QTFF ? "mov" : format === m.WEBM ? "webm" : format === m.MATROSKA ? "mkv" : "autre";
  return { conteneur, codecVideo: piste.codec, codecSon: son?.codec ?? null, largeur: piste.displayWidth, hauteur: piste.displayHeight, duree: Number.isFinite(duree) ? duree : 0 };
}

/** Réencode (ou réemballe) la vidéo en MP4 H.264, ou en WebM VP9 si le navigateur ne sait pas produire de H.264. */
async function transformer(
  m: Mediabunny,
  fichier: Blob,
  a: Analyse,
  reglage: { reencoder: boolean; debitVideo?: number; debitSon?: number; petitCote?: number },
  suivi: Suivi,
  signal?: AbortSignal,
): Promise<{ blob: Blob; extension: "mp4" | "webm"; largeur: number; hauteur: number }> {
  let codec: "avc" | "vp9" = "avc";
  if (reglage.reencoder && !(await m.canEncodeVideo("avc"))) {
    if (await m.canEncodeVideo("vp9")) codec = "vp9";
    else throw new Error("Ton navigateur ne sait pas transformer cette vidéo. Essaie avec Safari, Chrome ou Edge à jour.");
  }
  const extension = codec === "avc" ? "mp4" : "webm";
  const entree = new m.Input({ source: new m.BlobSource(fichier), formats: m.ALL_FORMATS });
  const sortie = new m.Output({
    format: extension === "mp4" ? new m.Mp4OutputFormat({ fastStart: "in-memory" }) : new m.WebMOutputFormat(),
    target: new m.BufferTarget(),
  });
  const taille = reglage.reencoder && reglage.petitCote ? dimensionsReduites(a.largeur, a.hauteur, reglage.petitCote) : null;
  const conversion = await m.Conversion.init({
    input: entree,
    output: sortie,
    video: reglage.reencoder
      ? { codec, forceTranscode: true, ...(reglage.debitVideo ? { bitrate: reglage.debitVideo } : { bitrate: m.QUALITY_HIGH }), ...(taille ? { width: taille.largeur, height: taille.hauteur, fit: "contain" as const } : {}) }
      : {},
    audio: reglage.reencoder && reglage.debitSon ? { bitrate: reglage.debitSon } : {},
  });
  // Une piste d'images écartée donnerait un fichier sans image (le son seul) : jamais.
  const imagesPerdues = conversion.discardedTracks.some((d) => d.track.isVideoTrack());
  if (!conversion.isValid || imagesPerdues) {
    const raisons = conversion.discardedTracks.map((d) => d.reason);
    if (raisons.includes("undecodable_source_codec") || raisons.includes("unknown_source_codec")) throw new IllisibleIci();
    throw new Error("Ton navigateur ne sait pas transformer cette vidéo. Essaie avec Safari, Chrome ou Edge à jour.");
  }
  const etape = reglage.reencoder ? "Préparation de la vidéo" : "Mise au format MP4";
  conversion.onProgress = (f) => suivi(etape, Math.min(99, Math.round(f * 100)));
  const arreter = () => void conversion.cancel();
  signal?.addEventListener("abort", arreter, { once: true });
  try {
    await conversion.execute();
  } catch (e) {
    annule(signal);
    throw e;
  } finally {
    signal?.removeEventListener("abort", arreter);
  }
  annule(signal);
  const tampon = (sortie.target as InstanceType<typeof m.BufferTarget>).buffer;
  if (!tampon) throw new Error("La préparation de la vidéo n'a rien produit.");
  return {
    blob: new Blob([tampon], { type: extension === "mp4" ? "video/mp4" : "video/webm" }),
    extension,
    largeur: taille?.largeur ?? a.largeur,
    hauteur: taille?.hauteur ?? a.hauteur,
  };
}

/** Une image de la vidéo (vers le quart de la première seconde… ou de la vidéo si elle est très courte). */
async function tirerAffiche(m: Mediabunny | null, fichier: Blob, duree: number): Promise<Blob | null> {
  const instant = duree > 0 ? Math.min(1, duree / 4) : 0.5;
  if (m) {
    try {
      const entree = new m.Input({ source: new m.BlobSource(fichier), formats: m.ALL_FORMATS });
      const piste = await entree.getPrimaryVideoTrack();
      if (piste && (await piste.canDecode())) {
        const grand = Math.max(piste.displayWidth, piste.displayHeight);
        const echelle = Math.min(1, 960 / Math.max(1, grand));
        const sink = new m.CanvasSink(piste, { width: Math.max(2, Math.round(piste.displayWidth * echelle)), height: Math.max(2, Math.round(piste.displayHeight * echelle)), fit: "fill" });
        const image = (await sink.getCanvas(instant)) ?? (await sink.getCanvas(0));
        if (image) return await enJpeg(image.canvas);
      }
    } catch {
      /* on essaie avec le lecteur du navigateur */
    }
  }
  return afficheParLecteur(fichier, instant);
}

async function enJpeg(toile: HTMLCanvasElement | OffscreenCanvas): Promise<Blob | null> {
  if ("convertToBlob" in toile) return toile.convertToBlob({ type: "image/jpeg", quality: 0.82 });
  return new Promise((resolve) => toile.toBlob((b) => resolve(b), "image/jpeg", 0.82));
}

/** Repli : le lecteur vidéo du navigateur, avancé à l'instant voulu, dessiné sur une toile. */
function afficheParLecteur(fichier: Blob, instant: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    const adresse = URL.createObjectURL(fichier);
    const video = document.createElement("video");
    let fini = false;
    const finir = (b: Blob | null) => {
      if (fini) return;
      fini = true;
      clearTimeout(minuteur);
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(adresse);
      resolve(b);
    };
    const minuteur = setTimeout(() => finir(null), 10_000);
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.onloadedmetadata = () => {
      video.currentTime = Math.min(instant, Math.max(0, (video.duration || 1) - 0.1));
    };
    video.onseeked = () => {
      const l = video.videoWidth;
      const h = video.videoHeight;
      if (!l || !h) return finir(null);
      const echelle = Math.min(1, 960 / Math.max(l, h));
      const toile = document.createElement("canvas");
      toile.width = Math.round(l * echelle);
      toile.height = Math.round(h * echelle);
      try {
        toile.getContext("2d")?.drawImage(video, 0, 0, toile.width, toile.height);
        toile.toBlob((b) => finir(b), "image/jpeg", 0.82);
      } catch {
        finir(null);
      }
    };
    video.onerror = () => finir(null);
    video.src = adresse;
  });
}

/** Dimensions et durée lues par le lecteur du navigateur (quand l'analyse détaillée n'a pas abouti). */
function mesuresParLecteur(fichier: Blob): Promise<{ largeur: number; hauteur: number; duree: number }> {
  return new Promise((resolve) => {
    const adresse = URL.createObjectURL(fichier);
    const video = document.createElement("video");
    const finir = (r: { largeur: number; hauteur: number; duree: number }) => {
      clearTimeout(minuteur);
      URL.revokeObjectURL(adresse);
      resolve(r);
    };
    const minuteur = setTimeout(() => finir({ largeur: 0, hauteur: 0, duree: 0 }), 8000);
    video.preload = "metadata";
    video.muted = true;
    video.onloadedmetadata = () => finir({ largeur: video.videoWidth, hauteur: video.videoHeight, duree: Number.isFinite(video.duration) ? video.duration : 0 });
    video.onerror = () => finir({ largeur: 0, hauteur: 0, duree: 0 });
    video.src = adresse;
  });
}

const enFichier = (blob: Blob, nom: string, type: string) => new File([blob], nom, { type, lastModified: Date.now() });

/**
 * Prépare une vidéo pour l'envoi. `limite` : poids maximal accepté par l'espace de stockage, en octets.
 * Lance une erreur lisible (en français) si la vidéo ne peut pas être préparée.
 */
export async function preparerVideo(source: File, limite: number, suivi: Suivi, signal?: AbortSignal): Promise<VideoPreparee> {
  suivi("Analyse de la vidéo", 0);
  const typeConnu = typeDepuisNom(source.name, source.type);
  let m: Mediabunny | null = null;
  let a: Analyse | null = null;
  try {
    m = await import("mediabunny");
    a = await analyser(m, source);
  } catch (e) {
    if (e instanceof Error && /ne contient pas d'images/.test(e.message)) throw e;
    a = null;
  }
  annule(signal);

  // Analyse impossible (format rare) : envoi tel quel si c'est bien une vidéo acceptée et assez légère.
  if (!a) {
    if (!typeConnu?.startsWith("video/")) throw new Error(`« ${source.name} » n'est pas une vidéo que le site sait lire. Formats possibles : MP4, MOV, WebM.`);
    if (source.size > limite) throw new Error(`« ${source.name} » dépasse ${Math.round(limite / 1048576)} Mo et ton navigateur ne sait pas l'alléger. Passe-la d'abord dans L'Alambic (Alléger), puis recommence.`);
    const mesures = await mesuresParLecteur(source);
    suivi("Image d'affiche", 100);
    const affiche = await afficheParLecteur(source, 0.5);
    return { fichier: source, ...mesures, affiche: affiche ? enFichier(affiche, `${sansExtension(source.name)} (affiche).jpg`, "image/jpeg") : null, avertissements: [] };
  }

  const avertissements: string[] = [];
  let finale: Blob = source;
  let nom = source.name;
  let type = typeConnu ?? source.type;
  let { largeur, hauteur } = a;
  const tropLourde = source.size > limite;

  if (lisiblePartout(a) && !tropLourde) {
    // Déjà parfaite (cas d'une vidéo TikTok téléchargée) : rien à faire.
    type = a.conteneur === "mp4" ? "video/mp4" : "video/webm";
    nom = `${sansExtension(source.name)}.${a.conteneur}`;
  } else if (simplementReemballable(a) && !tropLourde) {
    const r = await transformer(m!, source, a, { reencoder: false }, suivi, signal);
    finale = r.blob;
    nom = `${sansExtension(source.name)}.${r.extension}`;
    type = r.extension === "mp4" ? "video/mp4" : "video/webm";
    avertissements.push("Mise au format MP4, lisible sur tous les appareils (sans perte de qualité).");
  } else {
    // Réencodage : format illisible ailleurs (HEVC de l'iPhone…) et/ou trop lourde.
    // Sans souci de poids, la qualité reste haute ; sinon le débit est calculé pour tenir dans la limite.
    const trop = () => new Error(`Cette vidéo est trop longue pour tenir dans ${Math.round(limite / 1048576)} Mo, même allégée. Découpe-la d'abord en plusieurs parties (L'Alambic → Découper), puis ajoute chaque partie.`);
    let debits = tropLourde ? debitsPour(a.duree, limite) : null;
    if (tropLourde && !debits) throw trop();
    for (let essai = 0; ; essai++) {
      let r: Awaited<ReturnType<typeof transformer>>;
      try {
        r = await transformer(m!, source, a, { reencoder: true, debitVideo: debits?.video, debitSon: debits?.son, petitCote: debits ? petitCotePour(debits.video) : 1080 }, suivi, signal);
      } catch (e) {
        // Conversion impossible ici, mais la vidéo n'est pas trop lourde : elle part telle quelle.
        // (Une vidéo HEVC de l'iPhone se lit sur iPhone, Mac et la plupart des téléphones récents.)
        if (e instanceof IllisibleIci && !tropLourde && typeConnu?.startsWith("video/")) {
          suivi("Image d'affiche", 100);
          const affiche = await afficheParLecteur(source, Math.min(1, a.duree / 4 || 0.5));
          return {
            fichier: source,
            largeur: a.largeur,
            hauteur: a.hauteur,
            duree: a.duree,
            affiche: affiche ? enFichier(affiche, `${sansExtension(source.name)} (affiche).jpg`, "image/jpeg") : null,
            avertissements: ["Ce navigateur n'a pas su la convertir : elle est envoyée telle quelle. Elle se lira sur iPhone, Mac et la plupart des téléphones récents ; pour qu'elle se lise partout, ajoute-la plutôt depuis ton téléphone."],
          };
        }
        throw e;
      }
      if (r.blob.size <= limite) {
        finale = r.blob;
        largeur = r.largeur;
        hauteur = r.hauteur;
        nom = `${sansExtension(source.name)}.${r.extension}`;
        type = r.extension === "mp4" ? "video/mp4" : "video/webm";
        break;
      }
      if (essai >= 2) throw trop();
      // Trop lourde : on recommence un cran plus bas, en proportion du dépassement.
      if (!debits) {
        debits = debitsPour(a.duree, limite);
        if (!debits) throw trop();
      } else {
        const video = Math.floor(debits.video * ((limite * MARGE) / r.blob.size) * 0.95);
        if (video < DEBIT_VIDEO_MIN) throw trop();
        debits = { video, son: debits.son };
      }
      suivi("Encore un peu lourde : nouvel essai, un cran plus léger", 0);
    }
    const petit = Math.min(largeur, hauteur);
    const conversion = lisiblePartout(a) || simplementReemballable(a) ? "" : "Convertie en MP4, lisible sur tous les appareils";
    if (debits) avertissements.push(`${conversion ? `${conversion}, et allégée` : "Allégée"} pour tenir dans ${Math.round(limite / 1048576)} Mo${petit ? ` (${petit}p)` : ""}.`);
    else avertissements.push(`${conversion}.`);
  }

  suivi("Image d'affiche", 100);
  const affiche = await tirerAffiche(m, finale, a.duree);
  annule(signal);
  return {
    fichier: finale === source && nom === source.name ? source : enFichier(finale, nom, type),
    largeur,
    hauteur,
    duree: a.duree,
    affiche: affiche ? enFichier(affiche, `${sansExtension(source.name)} (affiche).jpg`, "image/jpeg") : null,
    avertissements,
  };
}
