"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Images, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import type { ImageGalerie } from "@/lib/document-schema";

/*
 * Galerie d'un article : les captures et les scans qui appuient un passage, sous ce passage. Chaque image
 * est montrée entière et telle quelle ; sa légende se lit dessous, jamais par-dessus.
 * On touche une vignette, l'image s'ouvre en grand : on passe de l'une à l'autre (flèches, glissement du
 * doigt), et l'on agrandit pour lire une page de livre. Sans JavaScript, la vignette est un simple lien.
 *
 * Une image qui n'est pas encore arrivée dans l'espace de stockage ne laisse aucun trou : sa vignette se
 * retire, et la galerie entière avec elle s'il n'en reste aucune.
 */

/** Vignettes montrées d'emblée ; les suivantes attendent un geste. */
const DEBUT = 12;

export function Galerie({ titre, images }: { titre: string; images: ImageGalerie[] }) {
  const [absentes, setAbsentes] = useState<ReadonlySet<string>>(new Set());
  const [toutes, setToutes] = useState(false);
  const [ouverte, setOuverte] = useState<string | null>(null);
  const [zoom, setZoom] = useState(false);
  const boite = useRef<HTMLDialogElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const depart = useRef<{ x: number; y: number } | null>(null);

  const presentes = images.filter((i) => !absentes.has(i.fichier));
  const rang = ouverte ? presentes.findIndex((i) => i.fichier === ouverte) : -1;
  const vue = rang >= 0 ? presentes[rang] : null;

  const retirer = useCallback((fichier: string) => setAbsentes((s) => (s.has(fichier) ? s : new Set(s).add(fichier))), []);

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
    const i = presentes[(r + presentes.length) % presentes.length];
    if (!i) return;
    setZoom(false);
    setOuverte(i.fichier);
    scene.current?.scrollTo(0, 0);
  };

  const ouvrir = (e: MouseEvent<HTMLAnchorElement>, fichier: string) => {
    // Un clic avec une touche garde son sens habituel : ouvrir dans un nouvel onglet.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setZoom(false);
    setOuverte(fichier);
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
    if (!d || zoom || e.pointerType !== "touch" || presentes.length < 2) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - d.y) * 1.5) montrer(rang + (dx < 0 ? 1 : -1));
  };

  if (presentes.length === 0) return null;
  const montrees = toutes ? presentes : presentes.slice(0, presentes.length > DEBUT + 1 ? DEBUT : presentes.length);
  const nombre = `${presentes.length} image${presentes.length > 1 ? "s" : ""}`;
  return (
    <figure className="captures" data-nombre={Math.min(4, montrees.length)}>
      <figcaption className="captures-titre">
        <Images className="size-4" aria-hidden="true" />
        <span>
          {titre || "À l'appui"}
          <span className="captures-nombre"> : {nombre}</span>
        </span>
      </figcaption>
      <div className="captures-liste" role="list">
        {montrees.map((i, k) => (
          <div role="listitem" key={i.fichier}>
            <a href={`/fichiers/${i.fichier}`} target="_blank" rel="noopener" className="capture" aria-label={`Agrandir l'image ${k + 1} sur ${presentes.length}${i.legende ? ` : ${i.legende}` : ""}`} onClick={(e) => ouvrir(e, i.fichier)}>
              <span className="capture-cadre">
                {/* Fichier privé délivré par l'application : l'optimiseur d'images n'y a pas accès. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/fichiers/${i.fichier}`}
                  alt={i.alt || i.legende}
                  width={i.l || undefined}
                  height={i.h || undefined}
                  loading="lazy"
                  decoding="async"
                  onError={() => retirer(i.fichier)}
                  // L'image a pu échouer avant que la page ne soit interactive.
                  ref={(el) => {
                    if (el?.complete && el.naturalWidth === 0 && el.currentSrc) retirer(i.fichier);
                  }}
                />
              </span>
              {i.legende && (
                <span className="capture-legende" aria-hidden="true">
                  {i.legende}
                </span>
              )}
            </a>
          </div>
        ))}
      </div>
      {montrees.length < presentes.length && (
        <button type="button" className="bouton bouton-discret captures-suite" onClick={() => setToutes(true)}>
          Voir les {presentes.length - montrees.length} autres images
        </button>
      )}
      <dialog
        ref={boite}
        className="visionneuse"
        aria-label={titre || "Images à l'appui"}
        onClose={() => {
          setOuverte(null);
          setZoom(false);
        }}
        onKeyDown={clavier}
      >
        {vue && (
          <div className="visionneuse-corps">
            <div className="visionneuse-barre">
              <span className="visionneuse-rang" aria-live="polite">
                {rang + 1} / {presentes.length}
              </span>
              <span className="visionneuse-outils">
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={vue.fichier} src={`/fichiers/${vue.fichier}`} alt={vue.alt || vue.legende || `Image ${rang + 1}`} width={vue.l || undefined} height={vue.h || undefined} draggable={false} onDoubleClick={() => setZoom((z) => !z)} />
            </div>
            {presentes.length > 1 && (
              <>
                <button type="button" className="visionneuse-fleche" data-sens="avant" onClick={() => montrer(rang - 1)} aria-label="Image précédente">
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button type="button" className="visionneuse-fleche" data-sens="apres" onClick={() => montrer(rang + 1)} aria-label="Image suivante">
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            )}
            {vue.legende && <p className="visionneuse-legende">{vue.legende}</p>}
          </div>
        )}
      </dialog>
    </figure>
  );
}
