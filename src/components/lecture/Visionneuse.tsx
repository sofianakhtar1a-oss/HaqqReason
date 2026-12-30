"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Languages, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { ImageGalerie } from "@/lib/document-schema";
import { TraductionImage } from "./TraductionImage";

/** `traduite` : l'image a une traduction. `invite` : la première de l'article, celle qui explique le geste. */
export type ImageMontree = ImageGalerie & { traduite?: boolean; invite?: boolean };

/** La traduction prend place à côté de l'image à partir de cette largeur ; en dessous, un bouton la demande. */
const ECRAN_LARGE = "(min-width: 900px)";

/**
 * Les images en plein écran : on passe de l'une à l'autre (flèches, glissement du doigt), on agrandit pour lire une
 * page de livre, et la traduction se lit à côté.
 */
export function Visionneuse({ images, ouverte, titre, onChange }: { images: ImageMontree[]; ouverte: string | null; titre: string; onChange: (fichier: string | null) => void }) {
  const [zoom, setZoom] = useState(false);
  /** Le choix du lecteur ; tant qu'il n'a rien touché, la largeur de l'écran décide. */
  const [choix, setChoix] = useState<boolean | null>(null);
  const boite = useRef<HTMLDialogElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const depart = useRef<{ x: number; y: number } | null>(null);
  const rang = ouverte ? images.findIndex((i) => i.fichier === ouverte) : -1;
  const vue = rang >= 0 ? images[rang] : null;
  const avecTraduction = vue?.traduite === true && (choix ?? (typeof window !== "undefined" && matchMedia(ECRAN_LARGE).matches));

  useEffect(() => {
    const d = boite.current;
    if (!d) return;
    if (ouverte && !d.open) d.showModal();
    if (!ouverte && d.open) d.close();
    if (!ouverte) return;
    // La page ne défile pas derrière l'image.
    const avant = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = avant;
    };
  }, [ouverte]);

  const montrer = (r: number) => {
    const i = images[(r + images.length) % images.length];
    if (!i) return;
    setZoom(false);
    onChange(i.fichier);
    scene.current?.scrollTo(0, 0);
  };

  const clavier = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") montrer(rang + 1);
    else if (e.key === "ArrowLeft") montrer(rang - 1);
    else return;
    e.preventDefault();
  };

  const lacher = (e: PointerEvent) => {
    const d = depart.current;
    depart.current = null;
    if (!d || zoom || e.pointerType !== "touch" || images.length < 2) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - d.y) * 1.5) montrer(rang + (dx < 0 ? 1 : -1));
  };

  return (
    <dialog
      ref={boite}
      className="visionneuse"
      aria-label={titre || "Images à l'appui"}
      onClose={() => {
        setZoom(false);
        onChange(null);
      }}
      onKeyDown={clavier}
    >
      {vue && (
        <div className="visionneuse-corps" data-traduction={avecTraduction ? "" : undefined}>
          <div className="visionneuse-barre">
            <span className="visionneuse-rang" aria-live="polite">
              {rang + 1} / {images.length}
            </span>
            <span className="visionneuse-outils">
              {vue.traduite && (
                <button type="button" className="visionneuse-langue" onClick={() => setChoix(!avecTraduction)} aria-pressed={avecTraduction}>
                  <Languages className="size-5" aria-hidden="true" />
                  Traduction
                </button>
              )}
              <button type="button" onClick={() => setZoom((z) => !z)} aria-pressed={zoom} aria-label={zoom ? "Voir l'image entière" : "Agrandir pour lire"}>
                {zoom ? <ZoomOut className="size-5" aria-hidden="true" /> : <ZoomIn className="size-5" aria-hidden="true" />}
              </button>
              <a href={`/fichiers/${vue.fichier}`} target="_blank" rel="noopener" aria-label="Ouvrir l'image dans un nouvel onglet">
                <ExternalLink className="size-5" aria-hidden="true" />
              </a>
              <button type="button" onClick={() => boite.current?.close()} aria-label="Fermer">
                <X className="size-5" aria-hidden="true" />
              </button>
            </span>
          </div>
          <div
            ref={scene}
            className="visionneuse-scene"
            data-zoom={zoom || undefined}
            onPointerDown={(e) => {
              depart.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={lacher}
            onPointerCancel={() => {
              depart.current = null;
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget) boite.current?.close();
            }}
          >
            {/* Fichier privé délivré par l'application : l'optimiseur d'images n'y a pas accès. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={vue.fichier} src={`/fichiers/${vue.fichier}`} alt={vue.alt || vue.legende || `Image ${rang + 1}`} width={vue.l || undefined} height={vue.h || undefined} draggable={false} onDoubleClick={() => setZoom((z) => !z)} />
          </div>
          {avecTraduction && (
            <div className="visionneuse-traduction" key={`t-${vue.fichier}`}>
              <TraductionImage fichier={vue.fichier} legende={vue.legende} />
            </div>
          )}
          {images.length > 1 && (
            <>
              <button type="button" className="visionneuse-fleche" data-sens="avant" onClick={() => montrer(rang - 1)} aria-label="Image précédente">
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button type="button" className="visionneuse-fleche" data-sens="apres" onClick={() => montrer(rang + 1)} aria-label="Image suivante">
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </>
          )}
          {vue.legende && !avecTraduction && <p className="visionneuse-legende">{vue.legende}</p>}
        </div>
      )}
    </dialog>
  );
}
