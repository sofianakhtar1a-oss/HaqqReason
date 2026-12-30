"use client";

import { Images } from "lucide-react";
import { useRef, useState } from "react";
import { extraireTextePdf } from "@/lib/client/envoi";
import { cleImageFonds, cleNomImage, LOT_IMAGES } from "@/lib/fonds";
import { confirmerImages, imagesAttendues, preparerImages, terminerImages } from "./images-actions";

type Phase = "attente" | "lecture" | "envoi" | "fini";
type Tache = { id: string; fichier: File; document: boolean };

/** Lots envoyés en même temps. */
const FILES = 3;
const LARGEUR_MAX = 1280;
const HAUTEUR_MAX = 3400;

const n = (x: number, mot: string) => `${x.toLocaleString("fr-FR")} ${mot}${x > 1 ? "s" : ""}`;

/** Une image allégée, en WebP : assez grande pour lire une page de livre, assez légère pour un téléphone. */
async function alleger(fichier: File): Promise<Blob> {
  if (fichier.type === "image/webp" && fichier.size < 350_000) return fichier;
  const image = await createImageBitmap(fichier);
  const r = Math.min(1, LARGEUR_MAX / image.width, HAUTEUR_MAX / image.height);
  const l = Math.max(1, Math.round(image.width * r));
  const h = Math.max(1, Math.round(image.height * r));
  const toile = document.createElement("canvas");
  toile.width = l;
  toile.height = h;
  const dessin = toile.getContext("2d");
  if (!dessin) throw new Error("dessin");
  // Une capture transparente deviendrait noire.
  dessin.fillStyle = "#ffffff";
  dessin.fillRect(0, 0, l, h);
  dessin.imageSmoothingQuality = "high";
  dessin.drawImage(image, 0, 0, l, h);
  image.close();
  const sortie = await new Promise<Blob | null>((fin) => toile.toBlob(fin, "image/webp", 0.58));
  if (!sortie || sortie.type !== "image/webp") throw new Error("webp");
  return sortie;
}

/** Un paquet .zip d'images se lit comme un dossier : utile quand le dossier d'origine n'est pas sur cet ordinateur. */
async function ouvrirPaquets(fichiers: File[]): Promise<File[]> {
  const estPaquet = (f: File) => /\.zip$/i.test(f.name);
  if (!fichiers.some(estPaquet)) return fichiers;
  const { unzipSync } = await import("fflate");
  const types: Record<string, string> = { webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", pdf: "application/pdf" };
  const sortie: File[] = [];
  for (const f of fichiers) {
    if (!estPaquet(f)) {
      sortie.push(f);
      continue;
    }
    for (const [chemin, octets] of Object.entries(unzipSync(new Uint8Array(await f.arrayBuffer())))) {
      const nom = chemin.split("/").at(-1) ?? "";
      const type = types[nom.split(".").at(-1)?.toLowerCase() ?? ""];
      if (type && octets.length > 0) sortie.push(new File([octets as BlobPart], nom, { type }));
    }
  }
  return sortie;
}

async function envoyer(lien: string, contenu: Blob, type: string): Promise<boolean> {
  for (let essai = 0; essai < 3; essai++) {
    try {
      const r = await fetch(lien, { method: "PUT", headers: { "content-type": type, "cache-control": "max-age=31536000", "x-upsert": "true" }, body: contenu });
      if (r.ok) return true;
      if (r.status === 413 || r.status === 402) return false;
    } catch {
      // Coupure : on réessaie après une courte attente.
    }
    await new Promise((fin) => setTimeout(fin, 1500 * (essai + 1)));
  }
  return false;
}

/** Envoie les images et les documents PDF des articles d'un fonds : on choisit le dossier où elles se trouvent, la page fait le reste. */
export function ImporteurImages() {
  const [phase, setPhase] = useState<Phase>("attente");
  const [total, setTotal] = useState(0);
  const [fait, setFait] = useState(0);
  const [rate, setRate] = useState(0);
  const [absentes, setAbsentes] = useState(0);
  const [reste, setReste] = useState("");
  const [message, setMessage] = useState("");
  const arret = useRef(false);

  async function lancer(liste: FileList | null) {
    if (!liste || liste.length === 0) return;
    // La liste se vide si l'on touche au champ : on la recopie d'abord.
    const choisis = Array.from(liste);
    setPhase("lecture");
    setMessage("");
    setFait(0);
    setRate(0);
    setReste("");
    arret.current = false;
    const parCle = new Map<string, File>();
    try {
      for (const f of await ouvrirPaquets(choisis)) {
        const cle = cleNomImage(f.name);
        if (cle) parCle.set(cle, f);
      }
    } catch {
      setMessage("Ce paquet .zip est illisible. Télécharge-le de nouveau, puis recommence.");
      setPhase("attente");
      return;
    }
    const r = await imagesAttendues().catch(() => null);
    if (!r || !r.ok) {
      setMessage(r ? r.message : "Le site ne répond pas. Vérifie ta connexion, puis recommence.");
      setPhase("attente");
      return;
    }
    // Les documents d'abord : ils sont peu nombreux, et un lien les attend déjà dans les articles.
    const attendus = [...r.documents.map((id) => ({ id, document: true })), ...r.ids.map((id) => ({ id, document: false }))];
    const taches: Tache[] = attendus.flatMap(({ id, document }) => {
      const fichier = parCle.get(cleImageFonds(id));
      return fichier ? [{ id, fichier, document }] : [];
    });
    setAbsentes(attendus.length - taches.length);
    setTotal(taches.length);
    if (taches.length === 0) {
      setMessage(attendus.length === 0 ? "Toutes les images des articles importés sont déjà en ligne." : `Ce dossier ne contient aucune des images attendues (${attendus.length.toLocaleString("fr-FR")}). Vérifie que tu as choisi le bon.`);
      setPhase("attente");
      return;
    }
    setPhase("envoi");
    const debut = Date.now();
    let envoyees = 0;
    let ratees = 0;
    let position = 0;
    let arretServeur = "";
    const documentsRecus: string[] = [];
    const suivante = () => {
      const lot = taches.slice(position, position + LOT_IMAGES);
      position += lot.length;
      return lot;
    };
    const travailler = async () => {
      for (let lot = suivante(); lot.length > 0 && !arret.current && !arretServeur; lot = suivante()) {
        let pretes = 0;
        try {
          const p = await preparerImages({ ids: lot.map((t) => t.id) });
          if (!p.ok) {
            arretServeur = p.message;
            return;
          }
          const parties = await Promise.all(
            lot.map(async (t) => {
              const lien = p.liens[t.id];
              if (!lien) return null;
              try {
                const contenu = t.document ? t.fichier : await alleger(t.fichier);
                return (await envoyer(lien, contenu, t.document ? "application/pdf" : "image/webp")) ? { id: t.id, taille: contenu.size } : null;
              } catch {
                return null;
              }
            }),
          );
          const c = await confirmerImages({ images: parties.filter((x): x is { id: string; taille: number } => x !== null) });
          if (!c.ok) {
            arretServeur = c.message;
            return;
          }
          pretes = c.pretes.length;
          documentsRecus.push(...lot.filter((t) => t.document && c.pretes.includes(t.id)).map((t) => t.id));
        } catch {
          // Lot perdu (coupure) : il sera proposé de nouveau à la prochaine relance.
        }
        envoyees += pretes;
        ratees += lot.length - pretes;
        setFait(envoyees);
        setRate(ratees);
        const minutes = Math.ceil((((Date.now() - debut) / Math.max(1, envoyees + ratees)) * (taches.length - envoyees - ratees)) / 60_000);
        setReste(minutes > 0 ? `encore ${n(minutes, "minute")} environ` : "");
      }
    };
    await Promise.all(Array.from({ length: FILES }, travailler));
    // Le texte des documents, page par page, pour que la recherche les trouve aussi.
    for (const id of documentsRecus) {
      if (arret.current) break;
      await extraireTextePdf(id, (etape) => setReste(etape.toLowerCase())).catch(() => undefined);
    }
    await terminerImages({ envoyees }).catch(() => undefined);
    setMessage(arretServeur);
    setPhase("fini");
  }

  const occupe = phase === "lecture" || phase === "envoi";
  return (
    <section className="verre panneau space-y-5" aria-labelledby="titre-images">
      <div className="flex items-start gap-4">
        <Images className="mt-1 size-7 shrink-0 text-or" strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h2 id="titre-images" className="text-2xl font-bold">
            Images et documents des articles importés
          </h2>
          <p className="mt-1 text-encre-douce">
            Choisis le dossier où se trouvent les images et les PDF. La page reconnaît ceux qui manquent, allège les images et range tout dans les articles. Tu peux arrêter et reprendre : rien n&apos;est envoyé deux fois.
          </p>
        </div>
      </div>
      <label className="block">
        <span className="etiquette">Dossier des images</span>
        {/* « webkitdirectory » : le navigateur propose de choisir un dossier entier. */}
        <input id="dossier-images" type="file" multiple className="champ" disabled={occupe} {...{ webkitdirectory: "" }} onChange={(e) => void lancer(e.target.files)} />
      </label>
      <details>
        <summary className="cursor-pointer font-semibold">Ou choisir quelques images, ou un paquet .zip</summary>
        <label className="mt-3 block">
          <span className="etiquette">Images</span>
          <input id="fichiers-images" type="file" multiple accept="image/*,application/pdf,.zip" className="champ" disabled={occupe} onChange={(e) => void lancer(e.target.files)} />
        </label>
      </details>
      {phase === "lecture" && <p role="status">Recherche des images qui manquent…</p>}
      {(phase === "envoi" || phase === "fini") && (
        <div role="status" id="bilan-images">
          <p>
            {phase === "fini" ? "Terminé" : "Envoi en cours"} : {n(fait, "image")} sur {total.toLocaleString("fr-FR")}
            {phase === "envoi" && reste && `, ${reste}`}
          </p>
          <div className="barre-progression mt-3" role="progressbar" aria-valuenow={fait} aria-valuemin={0} aria-valuemax={total}>
            <span style={{ width: `${(fait / Math.max(1, total)) * 100}%` }} />
          </div>
          {phase === "envoi" && <p className="aide mt-3 text-sm">Laisse cet onglet ouvert. Tu peux faire autre chose pendant ce temps.</p>}
          {rate > 0 && <p className="mt-2 text-encre-douce">À reprendre : {n(rate, "image")}. Choisis de nouveau le dossier quand c&apos;est terminé.</p>}
          {absentes > 0 && <p className="mt-2 text-encre-douce">Absentes de ce dossier : {n(absentes, "image")}.</p>}
        </div>
      )}
      {phase === "envoi" && (
        <button type="button" className="bouton bouton-discret" onClick={() => (arret.current = true)}>
          Arrêter après les images en cours
        </button>
      )}
      {message && <p className="message">{message}</p>}
    </section>
  );
}
