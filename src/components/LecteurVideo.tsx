"use client";

import { Download, RotateCcw } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Proportions affichées : celles de la vidéo (verticale pour TikTok), 16/9 si on ne les connaît pas. */
export function proportions(largeur: number, hauteur: number): { ratio: number; verticale: boolean } {
  const l = Number(largeur) || 0;
  const h = Number(hauteur) || 0;
  if (l > 0 && h > 0) return { ratio: l / h, verticale: h > l };
  return { ratio: 16 / 9, verticale: false };
}

/**
 * Lecteur d'une vidéo rangée dans l'espace de stockage privé (/fichiers/…).
 * Le lien temporaire peut expirer pendant qu'on regarde : le lecteur en demande alors un neuf
 * et reprend au même instant, sans que le lecteur ait à recharger la page.
 */
export function LecteurVideo({
  fichier,
  affiche,
  largeur,
  hauteur,
  titre,
  precharger = "none",
}: {
  fichier: string;
  affiche?: string;
  largeur?: number;
  hauteur?: number;
  titre?: string;
  precharger?: "none" | "metadata";
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState(`/fichiers/${fichier}`);
  const [echec, setEchec] = useState(false);
  const reprises = useRef(0);
  const reprise = useRef<{ instant: number; lecture: boolean } | null>(null);
  const { ratio, verticale } = proportions(largeur ?? 0, hauteur ?? 0);
  const posterOk = affiche && UUID.test(affiche) ? `/fichiers/${affiche}` : undefined;

  async function reprendre() {
    const v = video.current;
    if (!v) return;
    if (reprises.current >= 2) {
      setEchec(true);
      return;
    }
    reprises.current++;
    reprise.current = { instant: v.currentTime || 0, lecture: !v.paused };
    try {
      const r = await fetch(`/fichiers/${fichier}?lien`, { cache: "no-store" });
      if (!r.ok) throw new Error("lien");
      const { url } = (await r.json()) as { url?: string };
      if (!url) throw new Error("lien");
      setSrc(url);
    } catch {
      setEchec(true);
    }
  }

  const style = { "--ratio": String(ratio) } as CSSProperties;

  return (
    <div className="lecteur-video" data-verticale={verticale || undefined} style={style}>
      <video
        ref={video}
        src={src}
        poster={posterOk}
        controls
        playsInline
        preload={precharger}
        aria-label={titre || "Vidéo"}
        onError={() => void reprendre()}
        onLoadedMetadata={(e) => {
          const r = reprise.current;
          if (!r) return;
          reprise.current = null;
          const v = e.currentTarget;
          if (r.instant > 0) v.currentTime = r.instant;
          if (r.lecture) void v.play().catch(() => {});
        }}
        onPlaying={() => {
          reprises.current = 0;
          setEchec(false);
        }}
      >
        <a href={`/fichiers/${fichier}?telecharger`}>Télécharger la vidéo</a>
      </video>
      {echec && (
        <div className="lecteur-video-echec" role="alert">
          <p>La vidéo ne se lit pas pour le moment.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              className="bouton bouton-discret !min-h-10"
              onClick={() => {
                reprises.current = 0;
                setEchec(false);
                void reprendre();
              }}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Réessayer
            </button>
            <a href={`/fichiers/${fichier}?telecharger`} className="bouton bouton-discret !min-h-10">
              <Download className="size-4" aria-hidden="true" />
              Télécharger
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
