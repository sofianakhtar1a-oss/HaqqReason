"use client";

import { CheckCircle2, CircleStop, Film, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { envoyerFichier, type EnvoiReussi } from "@/lib/client/envoi";
import { preparerVideo } from "@/lib/client/video";
import { formatTaille } from "@/lib/fichiers";
import { Modale } from "../ateliers/Modale";

/** Ce que reçoit l'éditeur pour insérer le bloc « Vidéo ». */
export type VideoEnvoyee = {
  fichier: string;
  affiche: string;
  legende: string;
  largeur: string;
  hauteur: string;
  duree: string;
  taille: "normale";
};

type Etape = { texte: string; pourcentage: number | null };

/** Poids maximal d'une vidéo, en octets (réglage « Paramètres », plafonné à 50 Mo, la limite de l'espace de stockage). */
export function limiteVideo(tailleMaxMo: number | undefined): number {
  const mo = Math.min(50, Math.max(5, Number(tailleMaxMo) || 50));
  return mo * 1024 * 1024;
}

/**
 * Fenêtre d'envoi d'une vidéo de la galerie : préparation dans le navigateur, envoi avec progression,
 * légende à écrire pendant ce temps. Le bloc n'est inséré qu'une fois la vidéo vérifiée par le serveur.
 */
export function EnvoiVideo({
  fichier,
  articleId,
  tailleMaxMo,
  onInserer,
  onFermer,
}: {
  fichier: File;
  articleId: string;
  tailleMaxMo?: number;
  onInserer: (v: VideoEnvoyee) => void;
  onFermer: () => void;
}) {
  const [etape, setEtape] = useState<Etape>({ texte: "Ouverture de la vidéo", pourcentage: 0 });
  const [erreur, setErreur] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [legende, setLegende] = useState(() => fichier.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim().slice(0, 300));
  const [fini, setFini] = useState(false);
  const [essai, setEssai] = useState(0);
  const [sansRetour, setSansRetour] = useState(false);
  const envoyee = useRef(false);
  const arret = useRef<AbortController | null>(null);
  const legendeRef = useRef(legende);
  const insererRef = useRef(onInserer);
  useEffect(() => {
    legendeRef.current = legende;
    insererRef.current = onInserer;
  });

  useEffect(() => {
    const controle = new AbortController();
    arret.current = controle;
    let actif = true;
    const suivre = (texte: string, pourcentage?: number) => {
      if (actif) setEtape({ texte, pourcentage: pourcentage ?? null });
    };
    (async () => {
      try {
        const limite = limiteVideo(tailleMaxMo);
        const prete = await preparerVideo(fichier, limite, suivre, controle.signal);
        if (!actif) return;
        setNotes(prete.avertissements);
        const cible = { type: "article" as const, id: articleId };
        const envoi = await envoyerFichier(prete.fichier, cible, {
          dansListe: false,
          signal: controle.signal,
          suivi: (_m, p) => suivre(`Envoi de la vidéo (${formatTaille(prete.fichier.size)})`, p),
        });
        if (!envoi.ok) throw new Error(envoi.message);
        // La vidéo est envoyée et vérifiée : à partir d'ici, plus d'arrêt possible ; même si la fenêtre
        // se ferme, elle est placée dans l'article (sinon elle resterait dans le stockage, invisible).
        envoyee.current = true;
        if (actif) setSansRetour(true);
        // L'affiche est un bonus : son échec n'empêche pas d'insérer la vidéo.
        let affiche: EnvoiReussi | null = null;
        if (prete.affiche) {
          suivre("Envoi de l'image d'aperçu", 0);
          const r = await envoyerFichier(prete.affiche, cible, { dansListe: false, suivi: (_m, p) => suivre("Envoi de l'image d'aperçu", p) });
          if (r.ok) affiche = r;
        }
        if (actif) setFini(true);
        suivre("Vidéo ajoutée", 100);
        insererRef.current({
          fichier: envoi.id,
          affiche: affiche?.id ?? "",
          legende: legendeRef.current.trim().slice(0, 300),
          largeur: String(Math.round(prete.largeur) || 0),
          hauteur: String(Math.round(prete.hauteur) || 0),
          duree: String(Math.round(prete.duree) || 0),
          taille: "normale",
        });
      } catch (e) {
        if (!actif) return;
        if (e instanceof DOMException && e.name === "AbortError") setErreur("Envoi arrêté. Rien n'a été ajouté à l'article.");
        else setErreur(e instanceof Error && e.message ? e.message : "La vidéo n'a pas pu être ajoutée. Réessaie.");
      }
    })();
    return () => {
      actif = false;
      if (!envoyee.current) controle.abort();
    };
  }, [fichier, articleId, tailleMaxMo, essai]);

  const enCours = !erreur && !fini;
  const fermer = () => {
    if (enCours && !sansRetour && !window.confirm("Arrêter l'envoi de la vidéo ?")) return;
    if (!envoyee.current) arret.current?.abort();
    onFermer();
  };

  return (
    <Modale titre="Vidéo de mon téléphone" onFermer={fermer} large={false}>
      <div className="envoi-video space-y-4">
        <p className="flex items-center gap-3">
          <Film className="size-6 shrink-0 text-accent" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{fichier.name}</span>
            <span className="block text-sm text-encre-douce">{formatTaille(fichier.size)}</span>
          </span>
        </p>

        <div>
          <label htmlFor="video-legende" className="etiquette text-sm">
            Légende (facultatif)
          </label>
          <input
            id="video-legende"
            className="champ"
            value={legende}
            maxLength={300}
            onChange={(e) => setLegende(e.target.value)}
            placeholder="Ce que montre la vidéo, sa source…"
            disabled={fini}
          />
          <p className="aide mt-1 text-sm">Tu peux l&apos;écrire pendant l&apos;envoi, et la changer plus tard.</p>
        </div>

        {!erreur && (
          <div role="status" aria-live="polite">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="flex items-center gap-2">
                {fini && <CheckCircle2 className="size-4 text-succes" aria-hidden="true" />}
                {etape.texte}
              </span>
              {etape.pourcentage !== null && !fini && <span className="tabular-nums text-encre-douce">{etape.pourcentage} %</span>}
            </div>
            <progress className="envoi-video-barre mt-2" max={100} value={etape.pourcentage ?? undefined} aria-label={etape.texte} />
          </div>
        )}

        {notes.length > 0 && (
          <ul className="space-y-1 text-sm text-encre-douce">
            {notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        )}

        {erreur && (
          <p className="message message-erreur text-sm" role="alert">
            {erreur}
          </p>
        )}

        {enCours && <p className="aide text-sm">Garde cette page ouverte jusqu&apos;à la fin de l&apos;envoi.</p>}

        <div className="flex flex-wrap gap-2">
          {enCours && !sansRetour && (
            <button type="button" className="bouton bouton-discret" onClick={() => arret.current?.abort()}>
              <CircleStop className="size-5" aria-hidden="true" />
              Arrêter
            </button>
          )}
          {erreur && (
            <>
              <button
                type="button"
                className="bouton bouton-principal"
                onClick={() => {
                  setErreur("");
                  setNotes([]);
                  setEtape({ texte: "Ouverture de la vidéo", pourcentage: 0 });
                  setEssai((n) => n + 1);
                }}
              >
                <RotateCcw className="size-5" aria-hidden="true" />
                Réessayer
              </button>
              <button type="button" className="bouton bouton-discret" onClick={onFermer}>
                Fermer
              </button>
            </>
          )}
        </div>
      </div>
    </Modale>
  );
}
