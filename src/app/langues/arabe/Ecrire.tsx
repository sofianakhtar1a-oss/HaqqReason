"use client";

import { ArrowLeft, ArrowRight, Check, Eraser, Eye, Volume2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { formes, lettreDe, LETTRES, type Lettre } from "@/lib/langues/arabe/alphabet";
import { parler } from "@/lib/langues/voix";
import { syllabe } from "./Prononciation";

/*
 * « Écrire les lettres » : comme dans un cahier d'écriture, on trace chaque lettre du doigt (ou à la
 * souris), sur son modèle en transparence, sous ses quatre formes : seule, à la fin, au milieu, au
 * début. On écrit de droite à gauche. « Vérifier » mesure la part du modèle que le tracé recouvre
 * (et ce qui déborde) : un repère pour s'améliorer, pas une note.
 */

type Ouvrir = (id: string | null) => void;
const FORMES = [
  { cle: "isolee", nom: "Seule" },
  { cle: "fin", nom: "À la fin" },
  { cle: "milieu", nom: "Au milieu" },
  { cle: "debut", nom: "Au début" },
] as const;
const TAILLE = 300;

export function EcrireLettres({ id, onOuvrir }: { id?: string; onOuvrir: Ouvrir }) {
  const lettre = id ? lettreDe(id) : undefined;
  if (lettre) return <Planche key={lettre.id} lettre={lettre} onOuvrir={onOuvrir} />;
  return (
    <section className="ar-ecrire" aria-labelledby="titre-ecrire">
      <button type="button" className="hs-retour" onClick={() => onOuvrir(null)}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>L&apos;alphabet</span>
      </button>
      <h2 id="titre-ecrire" className="lg-titre">
        Écrire les lettres
      </h2>
      <p className="lg-chapo">Trace chaque lettre du doigt sur son modèle, sous ses quatre formes. En arabe, on écrit de droite à gauche : commence chaque trait par la droite, et écris le corps de la lettre avant ses points.</p>
      <ul className="ar-lettres" dir="rtl">
        {LETTRES.map((l) => (
          <li key={l.id}>
            <button type="button" className="ar-tuile" onClick={() => onOuvrir(`ecrire/${l.id}`)} aria-label={`Écrire ${l.nomLatin}`}>
              <span className="ar-tuile-glyphe" lang="ar">
                {l.lettre}
              </span>
              <span className="ar-tuile-nom" dir="ltr">
                {l.nomLatin}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** La police arabe de la page, pour dessiner le modèle comme le reste du texte. */
function policeArabe(el: HTMLElement | null): string {
  const f = el ? getComputedStyle(el).getPropertyValue("--ar-titre").trim() : "";
  return f || "Amiri, serif";
}

function Planche({ lettre, onOuvrir }: { lettre: Lettre; onOuvrir: Ouvrir }) {
  const f = formes(lettre);
  const [k, setK] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const [voir, setVoir] = useState(false);
  const modele = useRef<HTMLCanvasElement>(null);
  const trace = useRef<HTMLCanvasElement>(null);
  const boite = useRef<HTMLDivElement>(null);
  const enCours = useRef(false);
  const texte = f[FORMES[k].cle];
  const rang = LETTRES.findIndex((l) => l.id === lettre.id);
  const suivante = LETTRES[rang + 1];

  /** Le modèle : la forme de la lettre, centrée, très claire. */
  const dessinerModele = useCallback(
    (ctx: CanvasRenderingContext2D, couleur: string) => {
      ctx.clearRect(0, 0, TAILLE, TAILLE);
      ctx.fillStyle = couleur;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.direction = "rtl";
      ctx.font = `${Math.round(TAILLE * 0.55)}px ${policeArabe(boite.current)}`;
      ctx.fillText(texte, TAILLE / 2, TAILLE * 0.46);
    },
    [texte],
  );

  const preparer = useCallback(
    (c: HTMLCanvasElement | null) => {
      if (!c) return null;
      const r = window.devicePixelRatio || 1;
      if (c.width !== TAILLE * r) {
        c.width = TAILLE * r;
        c.height = TAILLE * r;
      }
      const ctx = c.getContext("2d");
      ctx?.setTransform(r, 0, 0, r, 0, 0);
      return ctx;
    },
    [],
  );

  useEffect(() => {
    let annule = false;
    const peindre = () => {
      if (annule) return;
      const ctx = preparer(modele.current);
      const couleur = getComputedStyle(boite.current ?? document.body).getPropertyValue("--ecrire-modele").trim() || "rgba(120,140,180,0.28)";
      if (ctx) dessinerModele(ctx, couleur);
      preparer(trace.current)?.clearRect(0, 0, TAILLE, TAILLE);
    };
    // La police arabe doit être chargée avant de dessiner le modèle.
    if (document.fonts?.ready) void document.fonts.ready.then(peindre);
    else peindre();
    return () => {
      annule = true;
    };
  }, [preparer, dessinerModele]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * TAILLE, y: ((e.clientY - r.top) / r.height) * TAILLE };
  };
  const commencer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = trace.current?.getContext("2d");
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    enCours.current = true;
    const { x, y } = point(e);
    ctx.strokeStyle = getComputedStyle(boite.current ?? document.body).getPropertyValue("--ecrire-trait").trim() || "#4fd69c";
    ctx.lineWidth = TAILLE * 0.045;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    setScore(null);
  };
  const tracer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!enCours.current) return;
    const ctx = trace.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = point(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };
  const finir = () => {
    enCours.current = false;
  };
  const effacer = () => {
    preparer(trace.current)?.clearRect(0, 0, TAILLE, TAILLE);
    setScore(null);
  };

  /** La part du modèle recouverte par le tracé, moins ce qui déborde loin du modèle. */
  const verifier = () => {
    const t = trace.current;
    if (!t) return;
    const n = 120;
    const lire = (dessin: (ctx: CanvasRenderingContext2D) => void) => {
      const c = document.createElement("canvas");
      c.width = n;
      c.height = n;
      const ctx = c.getContext("2d")!;
      ctx.scale(n / TAILLE, n / TAILLE);
      dessin(ctx);
      return ctx.getImageData(0, 0, n, n).data;
    };
    const glyphe = lire((ctx) => dessinerModele(ctx, "#000"));
    const marge = lire((ctx) => {
      dessinerModele(ctx, "#000");
      ctx.strokeStyle = "#000";
      ctx.lineWidth = TAILLE * 0.06;
      ctx.lineJoin = "round";
      ctx.font = `${Math.round(TAILLE * 0.55)}px ${policeArabe(boite.current)}`;
      ctx.strokeText(texte, TAILLE / 2, TAILLE * 0.46);
    });
    const traits = lire((ctx) => ctx.drawImage(t, 0, 0, TAILLE, TAILLE));
    const traitsLarges = lire((ctx) => {
      ctx.filter = "blur(6px)";
      ctx.drawImage(t, 0, 0, TAILLE, TAILLE);
    });
    let dansGlyphe = 0;
    let couvert = 0;
    let dessine = 0;
    let deborde = 0;
    for (let i = 3; i < glyphe.length; i += 4) {
      if (glyphe[i] > 100) {
        dansGlyphe++;
        if (traitsLarges[i] > 20) couvert++;
      }
      if (traits[i] > 100) {
        dessine++;
        if (marge[i] < 40) deborde++;
      }
    }
    if (!dessine || !dansGlyphe) {
      setScore(0);
      return;
    }
    const couverture = couvert / dansGlyphe;
    const precision = 1 - deborde / dessine;
    setScore(Math.round(Math.max(0, Math.min(1, couverture * 0.7 + precision * 0.3)) * 100));
  };

  const etoiles = score === null ? 0 : score >= 85 ? 3 : score >= 65 ? 2 : score >= 45 ? 1 : 0;

  return (
    <section className="ar-ecrire" aria-labelledby="titre-planche" ref={boite}>
      <button type="button" className="hs-retour" onClick={() => onOuvrir("ecrire")}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>Toutes les lettres</span>
      </button>
      <header className="ar-ecrire-tete">
        <h2 id="titre-planche" className="lg-titre">
          {lettre.nomLatin}{" "}
          <span lang="ar" dir="rtl">
            {lettre.lettre}
          </span>
        </h2>
        <button type="button" className="ar-juste-bouton" onClick={() => void parler(syllabe(lettre, "a"), 0.75, "ar", { lecture: "complet" })} aria-label={`Écouter ${lettre.nomLatin}`}>
          <Volume2 className="size-4" aria-hidden="true" />
        </button>
      </header>
      <div className="ar-ecrire-formes" role="tablist" aria-label="Les formes de la lettre">
        {FORMES.map((x, i) => (
          <button key={x.cle} type="button" role="tab" aria-selected={i === k} className="ar-syl-sorte" onClick={() => setK(i)}>
            <span lang="ar">{f[x.cle]}</span> {x.nom}
          </button>
        ))}
      </div>
      <p className="ar-texte ar-ecrire-consigne">
        Trace la forme « {FORMES[k].nom.toLowerCase()} » en suivant le modèle, de droite à gauche. {lettre.lieeApres ? "" : "Cette lettre ne se lie jamais à la suivante : sa forme du début est sa forme seule."}
      </p>
      <div className="ar-ecrire-planche" data-voir={voir || undefined}>
        <canvas ref={modele} className="ar-ecrire-modele" width={TAILLE} height={TAILLE} aria-hidden="true" />
        <canvas
          ref={trace}
          className="ar-ecrire-trace"
          width={TAILLE}
          height={TAILLE}
          role="img"
          aria-label={`Zone d'écriture : trace ${lettre.nomLatin}, forme ${FORMES[k].nom.toLowerCase()}`}
          onPointerDown={commencer}
          onPointerMove={tracer}
          onPointerUp={finir}
          onPointerCancel={finir}
          onPointerLeave={finir}
        />
        {voir && (
          <span className="ar-ecrire-net" lang="ar" dir="rtl" aria-hidden="true">
            {texte}
          </span>
        )}
      </div>
      <div className="ar-ecrire-actions">
        <button type="button" className="bouton" onClick={effacer}>
          <Eraser className="size-4" aria-hidden="true" />
          Effacer
        </button>
        <button type="button" className="ar-bascule" aria-pressed={voir} onClick={() => setVoir((x) => !x)}>
          <Eye className="size-4" aria-hidden="true" />
          Le modèle net
        </button>
        <button type="button" className="bouton bouton-principal" onClick={verifier}>
          <Check className="size-4" aria-hidden="true" />
          Vérifier
        </button>
      </div>
      {score !== null && (
        <p className="ar-ecrire-score" role="status" data-etoiles={etoiles}>
          {score >= 85 ? "Très beau tracé" : score >= 65 ? "Bien" : score >= 45 ? "C'est la bonne forme, encore un peu de précision" : "Suis bien le modèle, sans en sortir"} : modèle recouvert à {score} %.
        </p>
      )}
      <nav className="ar-lec-voisines" aria-label="Formes et lettres suivantes">
        {k < FORMES.length - 1 ? (
          <button type="button" className="bouton" onClick={() => setK(k + 1)}>
            Forme suivante : {FORMES[k + 1].nom.toLowerCase()}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        ) : suivante ? (
          <button type="button" className="bouton" onClick={() => onOuvrir(`ecrire/${suivante.id}`)}>
            Lettre suivante : {suivante.nomLatin} <span lang="ar">{suivante.lettre}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </nav>
    </section>
  );
}
