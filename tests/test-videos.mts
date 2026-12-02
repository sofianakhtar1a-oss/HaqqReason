// Vidéos de la galerie du téléphone (mode créateur) : types acceptés, vérification du contenu réel,
// bloc « Vidéo » dans les articles, calculs de préparation (allègement, dimensions, compatibilité).
// Lancer : npm run test:videos
import { getSchema } from "@tiptap/core";
import { nettoyerDocument, texteDuDocument, NOEUDS } from "../src/lib/document-schema.ts";
import { extensionsDocument } from "../src/lib/editeur/extensions.ts";
import { ACCEPT_VIDEO, signatureValide, TYPES_FICHIERS, typeDepuisNom } from "../src/lib/fichiers.ts";
import { debitsPour, dimensionsReduites, lisiblePartout, petitCotePour, simplementReemballable } from "../src/lib/client/video.ts";
import { proportions } from "../src/components/LecteurVideo.tsx";

let echecs = 0;
const ok = (nom: string, cond: boolean, extra: unknown = "") => {
  console.log(`${cond ? "OK   " : "ECHEC"} ${nom} ${cond ? "" : JSON.stringify(extra)}`);
  if (!cond) echecs++;
};
const octets = (...parts: (string | number[])[]) => new Uint8Array(parts.flatMap((p) => (typeof p === "string" ? [...p].map((c) => c.charCodeAt(0)) : p)));

// --- Types acceptés ---------------------------------------------------------------------------
ok("MP4, MOV et WebM sont acceptés", ["video/mp4", "video/quicktime", "video/webm"].every((t) => TYPES_FICHIERS[t]?.famille === "video"));
ok("les anciens types restent", ["application/pdf", "image/jpeg", "text/plain"].every((t) => TYPES_FICHIERS[t]));
ok("type déduit de l'extension .mp4", typeDepuisNom("tiktok_123.mp4", "") === "video/mp4");
ok("type déduit de l'extension .MOV (iPhone)", typeDepuisNom("IMG_0042.MOV", "") === "video/quicktime");
ok("type déduit de .m4v", typeDepuisNom("film.m4v", "") === "video/mp4");
ok("type déclaré par le téléphone", typeDepuisNom("video", "video/quicktime") === "video/quicktime");
ok("type inconnu refusé (.avi)", typeDepuisNom("film.avi", "video/x-msvideo") === null);
ok("la galerie s'ouvre sur les vidéos", ACCEPT_VIDEO.startsWith("video/*"));

// --- Contenu réel (signature) -----------------------------------------------------------------
const mp4 = octets([0, 0, 0, 0x20], "ftypisom", [0, 0, 2, 0]);
const mov = octets([0, 0, 0, 0x14], "ftypqt  ", [0, 0, 0, 0]);
const movAncien = octets([0, 0, 0, 8], "wide", [0, 0, 0, 0, 0, 0, 0, 0]);
const webm = octets([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81]);
const zip = octets([0x50, 0x4b, 0x03, 0x04, 0, 0, 0, 0, 0, 0, 0, 0]);
const html = octets("<html><script>alert(1)</script>");
ok("un vrai MP4 passe", signatureValide(mp4, "video/mp4"));
ok("un vrai MOV passe", signatureValide(mov, "video/quicktime"));
ok("un ancien MOV passe", signatureValide(movAncien, "video/quicktime"));
ok("un vrai WebM passe", signatureValide(webm, "video/webm"));
ok("une page web déguisée en MP4 est refusée", !signatureValide(html, "video/mp4"));
ok("une archive déguisée en MP4 est refusée", !signatureValide(zip, "video/mp4"));
ok("un MP4 déguisé en WebM est refusé", !signatureValide(mp4, "video/webm"));
ok("une vidéo ne passe pas pour un document Word", !signatureValide(mp4, "application/vnd.openxmlformats-officedocument.wordprocessingml.document"));

// --- Bloc « Vidéo » dans un article -----------------------------------------------------------
const id = "0f8fad5b-d9cb-469f-a165-70867728950e";
const affiche = "7c9e6679-7425-40de-944b-e07fc1f90ae7";
const doc = nettoyerDocument({
  type: "doc",
  content: [
    { type: "video", attrs: { fichier: id, affiche, legende: "La prière du voyageur", largeur: "1080", hauteur: "1920", duree: "47", taille: "large", onclick: "alert(1)" } },
    { type: "video", attrs: { fichier: "javascript:alert(1)", affiche: "../../etc", legende: "x".repeat(500), largeur: "-5", duree: "abc", taille: "<script>" } },
  ],
}) as { content: { type: string; attrs: Record<string, unknown> }[] };
const v = doc.content[0];
ok("le bloc vidéo est gardé", v?.type === "video" && v.attrs.fichier === id && v.attrs.affiche === affiche);
ok("ses dimensions et sa durée sont gardées", v.attrs.largeur === 1080 && v.attrs.hauteur === 1920 && v.attrs.duree === 47 && v.attrs.taille === "large");
ok("un attribut inconnu est retiré", !("onclick" in v.attrs));
const piege = doc.content[1];
ok("un fichier piégé est vidé", piege.attrs.fichier === "" && piege.attrs.affiche === "");
ok("une légende trop longue est coupée", String(piege.attrs.legende).length <= 300);
ok("des valeurs absurdes reviennent par défaut", piege.attrs.largeur === 0 && piege.attrs.duree === 0 && piege.attrs.taille === "normale");
ok("la légende est lue par la recherche", texteDuDocument(doc).includes("La prière du voyageur"));
ok("le schéma accepte la vidéo", NOEUDS.video !== undefined);

// L'éditeur (TipTap) connaît le bloc et le relit tel quel.
const schema = getSchema(extensionsDocument());
const noeud = schema.nodeFromJSON({ type: "doc", content: [{ type: "video", attrs: { fichier: id, affiche, legende: "L", largeur: "720", hauteur: "1280", duree: "12", taille: "normale" } }] });
ok("l'éditeur connaît le bloc vidéo", schema.nodes.video !== undefined && noeud.firstChild?.type.name === "video");
ok("le bloc vidéo est un bloc entier (non éditable au clavier)", schema.nodes.video.isAtom && schema.nodes.video.isBlock);


// --- Calculs de préparation -------------------------------------------------------------------
const Mo = 1024 * 1024;
const court = debitsPour(60, 50 * Mo);
ok("1 min dans 50 Mo : bonne qualité", court !== null && court.video > 5_000_000 && court.video <= 6_000_000, court);
const dix = debitsPour(600, 50 * Mo)!;
const taille10 = ((dix.video + dix.son) * 600) / 8;
ok("10 min tiennent dans 50 Mo (avec marge)", taille10 <= 50 * Mo * 0.9 + 1, { dix, taille10 });
ok("10 min : 480p environ", petitCotePour(dix.video) <= 540, dix);
ok("2 h ne tiennent pas : il faut découper", debitsPour(7200, 50 * Mo) === null);
ok("durée inconnue : débit raisonnable", debitsPour(0, 50 * Mo)?.video === 2_500_000);
ok("une vidéo n'est jamais agrandie", dimensionsReduites(720, 1280, 1080) === null);
ok("4K verticale ramenée en 1080 × 1920", JSON.stringify(dimensionsReduites(2160, 3840, 1080)) === JSON.stringify({ largeur: 1080, hauteur: 1920 }));
const impaire = dimensionsReduites(1081, 1923, 720)!;
ok("dimensions toujours paires", impaire.largeur % 2 === 0 && impaire.hauteur % 2 === 0, impaire);
ok("TikTok (MP4 H.264 + AAC) : envoyée telle quelle", lisiblePartout({ conteneur: "mp4", codecVideo: "avc", codecSon: "aac" }));
ok("iPhone HEVC : à convertir", !lisiblePartout({ conteneur: "mov", codecVideo: "hevc", codecSon: "aac" }) && !simplementReemballable({ conteneur: "mov", codecVideo: "hevc", codecSon: "aac" }));
ok("MP4 en HEVC : à convertir", !lisiblePartout({ conteneur: "mp4", codecVideo: "hevc", codecSon: "aac" }));
ok("MOV en H.264 : simple changement d'emballage", simplementReemballable({ conteneur: "mov", codecVideo: "avc", codecSon: "aac" }));
ok("WebM VP9 + Opus : tel quel", lisiblePartout({ conteneur: "webm", codecVideo: "vp9", codecSon: "opus" }));
ok("vidéo sans son : acceptée", lisiblePartout({ conteneur: "mp4", codecVideo: "avc", codecSon: null }));

// --- Affichage ---------------------------------------------------------------------------------
ok("TikTok : verticale", proportions(1080, 1920).verticale && Math.abs(proportions(1080, 1920).ratio - 0.5625) < 1e-9);
ok("paysage : horizontale", !proportions(1920, 1080).verticale);
ok("dimensions inconnues : 16/9", proportions(0, 0).ratio === 16 / 9);

console.log(echecs === 0 ? "\nTout est bon." : `\n${echecs} échec(s).`);
process.exit(echecs === 0 ? 0 : 1);
