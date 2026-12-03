"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  CHEMIN_NEZ,
  cheminBouche,
  contourLangue,
  courbe,
  descente,
  doux,
  fractionPres,
  type Geste,
  GLOTTE,
  type Levres,
  melanger,
  PALAIS,
  PAROI,
  PLANCHER,
  type Pose,
  pointSur,
  type Pt,
  RELACHE,
  REPOS,
  VOILE_BAISSE,
  VOILE_LEVE,
} from "@/lib/langues/arabe/articulation";
import { mouvementReduit } from "@/lib/langues/feux";
import { parler, voixDisponible } from "@/lib/langues/voix";

/*
 * La bouche en coupe, vue de profil (visage à gauche), comme une planche d'anatomie : la langue et
 * ses fibres, le palais dur (os), le voile et la luette, les dents, les lèvres, les fosses nasales et
 * leurs cornets, la gorge, l'épiglotte, le larynx, les cordes vocales, la trachée, la colonne.
 * Pour chaque son, l'animation montre le geste : la bouche part du repos, prend la position du son
 * (le point de contact s'allume), l'air passe ou s'arrête, la gorge vibre ou non, puis la consonne se
 * relâche sur une voyelle et tout revient au repos.
 * Mouvement réduit : la position du son, immobile, avec le chemin de l'air.
 */

type Image = {
  pose: ReturnType<typeof melanger>;
  /** 0 → 1 : intensité du point de contact. */
  lueur: number;
  /** Les particules d'air : position et opacité. */
  air: { p: Pt; o: number }[];
  /** La gorge vibre-t-elle à cet instant (et de combien) ? */
  vibration: number;
  /** Décalage de la pointe de la langue (battement du rāʾ). */
  battement: number;
  /** Étape en cours (pour le texte qui accompagne). */
  phase: 0 | 1 | 2 | 3;
};

const N_AIR = 16;

/* ---------- Les lèvres ---------- */

type Forme = { hautBas: number; hautAvant: number; basHaut: number; basAvant: number };
const LEVRES: Record<Levres, Forme> = {
  ouvertes: { hautBas: 164, hautAvant: 50, basHaut: 190, basAvant: 50 },
  fermees: { hautBas: 176, hautAvant: 51, basHaut: 176, basAvant: 51 },
  arrondies: { hautBas: 170, hautAvant: 43, basHaut: 181, basAvant: 43 },
  dents: { hautBas: 161, hautAvant: 50, basHaut: 173, basAvant: 60 },
  etirees: { hautBas: 165, hautAvant: 53, basHaut: 187, basAvant: 53 },
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function formeLevres(de: Levres, vers: Levres, t: number, machoire: number): Forme {
  const a = LEVRES[de];
  const b = LEVRES[vers];
  const f: Forme = { hautBas: lerp(a.hautBas, b.hautBas, t), hautAvant: lerp(a.hautAvant, b.hautAvant, t), basHaut: lerp(a.basHaut, b.basHaut, t), basAvant: lerp(a.basAvant, b.basAvant, t) };
  // La lèvre du bas suit la mâchoire, sauf quand elle doit toucher (lèvres fermées, lèvre sur les dents).
  const d = descente(60, machoire);
  const colle = (x: Levres) => x === "fermees" || x === "dents";
  const compense = lerp(colle(de) ? 1 : 0, colle(vers) ? 1 : 0, t);
  f.basHaut += d * (1 - compense);
  return f;
}

/* ---------- Une image de l'animation ---------- */

function imageA(geste: Geste, relache: keyof typeof RELACHE | null, t: number, temps: number): Image {
  const cible = geste.pose;
  const voyelle = relache ? RELACHE[relache] : cible;
  // Les voyelles et glissées se tiennent plus longtemps ; les consonnes se relâchent sur une voyelle.
  const tenue = geste.mode === "voyelle" || geste.mode === "glisse";
  let pose: Image["pose"];
  let phase: Image["phase"];
  if (t < 0.26) {
    phase = 0;
    pose = melanger(REPOS, cible, doux(t / 0.26));
  } else if (t < 0.62) {
    phase = 1;
    pose = melanger(cible, cible, 1);
  } else if (t < 0.8) {
    phase = 2;
    pose = tenue ? melanger(cible, cible, 1) : melanger(cible, voyelle, doux((t - 0.62) / 0.18));
  } else {
    phase = 3;
    pose = melanger(tenue ? cible : voyelle, REPOS, doux((t - 0.8) / 0.2));
  }

  // Le point de contact s'allume pendant la tenue.
  const lueur = t < 0.2 ? 0 : t < 0.3 ? (t - 0.2) / 0.1 : t < 0.62 ? 1 : t < 0.72 ? 1 - (t - 0.62) / 0.1 : 0;

  // La gorge : elle vibre si le son est voisé (pendant la tenue et la voyelle), jamais au repos.
  const voise = cible.glotte === "vibre";
  const vibreTenue = phase === 1 && voise;
  const vibreVoyelle = phase === 2 && (voyelle.glotte === "vibre" || voise) && geste.mode !== "coup";
  const vibration = vibreTenue || vibreVoyelle ? 0.5 + 0.5 * Math.sin(temps / 22) : 0;

  // Le battement du rāʾ : la pointe de la langue frappe une ou deux fois la gencive.
  const battement = geste.mode === "battement" && phase === 1 ? Math.max(0, Math.sin(((t - 0.26) / 0.36) * Math.PI * 4)) * 9 : 0;

  // L'air.
  const nez = geste.mode === "nasal";
  const ligne = nez ? CHEMIN_NEZ : cheminBouche(pose.langue, pose.voile);
  const contactF = geste.contact && !nez ? fractionPres(ligne, geste.contact) : 1;
  const air: Image["air"] = [];
  const visible = phase === 1 || phase === 2;
  const fondu = phase === 1 ? Math.min(1, (t - 0.26) / 0.06) : phase === 2 ? 1 - Math.max(0, (t - 0.74) / 0.06) : 0;
  for (let i = 0; i < N_AIR; i++) {
    const base = (i / N_AIR + temps / 1600) % 1;
    let f = base;
    let o = visible ? fondu : 0;
    if (geste.mode === "arret" || geste.mode === "coup") {
      if (phase === 1) {
        // Fermé : l'air s'accumule derrière le contact (rien ne passe ; pour la hamza, rien ne monte).
        f = geste.mode === "coup" ? Math.min(base, 0.02) : Math.min(base, Math.max(0, contactF - 0.035 - (i % 4) * 0.012));
      } else if (phase === 2) {
        // Relâché : l'air jaillit d'un coup.
        f = Math.min(1, contactF - 0.05 + ((t - 0.62) / 0.18) * 1.4 + (i / N_AIR) * 0.25);
        o = fondu * (f >= 1 ? 0 : 1);
      }
    }
    if (geste.mode === "lateral" && phase === 1) o *= 0.45;
    air.push({ p: pointSur(ligne, f), o: Math.max(0, Math.min(1, o)) });
  }

  return { pose, lueur, air, vibration, battement, phase };
}

/* ---------- Le temps : le geste calé sur la voix ---------- */

/**
 * Le temps de l'animation (0 → 1) à l'instant `tau` (ms depuis le début du geste), quand la voix a
 * commencé à l'instant `son` (ms depuis le début du geste ; null tant qu'elle n'a pas commencé).
 * La bouche se met en place, tient la position jusqu'à ce que la voix parte, se relâche sur la
 * voyelle pendant que la voix sonne, puis revient au repos. Sans voix, elle n'attend pas plus d'une
 * seconde et demie.
 */
function tempsDuGeste(tau: number, son: number | null, arret: boolean, k: number): number {
  const A = 300 * k;
  const ATTENTE = 1400;
  const s = son ?? (tau >= ATTENTE ? ATTENTE : null);
  const H = (arret ? 70 : 220) * k;
  const R = 230 * k;
  const V = 260 * k;
  const F = 420 * k;
  if (tau < A) return 0.26 * (tau / A);
  if (s === null || tau < s + H) return Math.min(0.6, 0.26 + (0.34 * (tau - A)) / 500);
  if (tau < s + H + R) return 0.62 + (0.18 * (tau - s - H)) / R;
  if (tau < s + H + R + V) return 0.795;
  return Math.min(1, 0.8 + (0.2 * (tau - s - H - R - V)) / F);
}

/** Le début de la voix pour un geste donné (le numéro de `jouer` et l'instant, en performance.now()). */
export type DebutSon = { jouer: number; t: number } | null;

/**
 * Le son et le geste ensemble : un toucher lance la voix et la bouche en même temps, et la bouche
 * se relâche au moment où la voix commence vraiment.
 */
export function useSonEtGeste() {
  const [jouer, setJouer] = useState(0);
  const [son, setSon] = useState<DebutSon>(null);
  const compteur = useRef(0);
  const prononcer = useCallback((texte: string, lent = false) => {
    const n = ++compteur.current;
    setJouer(n);
    // La syllabe se dit telle qu'elle est écrite (قِ « qi » : la kasra ne tombe pas).
    if (voixDisponible()) void parler(texte, lent ? 0.45 : 0.8, "ar", { lecture: "complet", auDebut: () => setSon({ jouer: n, t: performance.now() }) });
  }, []);
  /** Le geste seul, sans la voix. */
  const montrer = useCallback(() => setJouer(++compteur.current), []);
  return { jouer, son, prononcer, montrer };
}

/* ---------- Le dessin ---------- */

const C = {
  peau: "#f4ccba",
  peauTrait: "#c98f7c",
  chair: "#eaa999",
  muqueuse: "#c4675f",
  air: "#fdf6f2",
  os: "#f6ead4",
  osTrait: "#b49d78",
  cartilage: "#e4eef3",
  cartilageTrait: "#93aab6",
  email: "#fdfdfb",
  dentTrait: "#9fa8b0",
  racine: "#f1e2c6",
  langueTrait: "#9c4640",
  corde: "#b6514a",
  souffle: "#2f74d0",
  lueur: "#ffb300",
  texte: "#3b2f2a",
};

function Lien({ de, vers, texte, ancre = "start" }: { de: Pt; vers: Pt; texte: string; ancre?: "start" | "end" | "middle" }) {
  return (
    <g className="bo-nom">
      <line x1={de[0]} y1={de[1]} x2={vers[0]} y2={vers[1]} stroke={C.texte} strokeWidth={0.6} strokeDasharray="2 2" opacity={0.6} />
      <circle cx={vers[0]} cy={vers[1]} r={1.6} fill={C.texte} opacity={0.7} />
      <text x={de[0] + (ancre === "end" ? -3 : ancre === "start" ? 3 : 0)} y={de[1] + 3} textAnchor={ancre} fontSize={10.5} fontWeight={600} fill={C.texte} stroke="#fffaf3" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke">
        {texte}
      </text>
    </g>
  );
}

/** Les couleurs, les dégradés et les textures du dessin (une seule fois par page). */
function Definitions() {
  return (
    <defs>
      <radialGradient id="bo-lueur">
        <stop offset="0%" stopColor={C.lueur} stopOpacity={0.95} />
        <stop offset="60%" stopColor={C.lueur} stopOpacity={0.35} />
        <stop offset="100%" stopColor={C.lueur} stopOpacity={0} />
      </radialGradient>
      <linearGradient id="bo-peau" x1="0" y1="0" x2="1" y2="0.3">
        <stop offset="0%" stopColor="#f8d8c8" />
        <stop offset="100%" stopColor="#e8b29c" />
      </linearGradient>
      <radialGradient id="bo-chair" cx="0.55" cy="0.5" r="0.75">
        <stop offset="0%" stopColor="#f1b8a8" />
        <stop offset="100%" stopColor="#de9482" />
      </radialGradient>
      <radialGradient id="bo-air" cx="0.45" cy="0.4" r="0.8">
        <stop offset="0%" stopColor="#fffcfa" />
        <stop offset="100%" stopColor="#f3e2da" />
      </radialGradient>
      <linearGradient id="bo-os" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fcf4e6" />
        <stop offset="100%" stopColor="#e9d5b3" />
      </linearGradient>
      <pattern id="bo-trabecules" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="0.9" fill="#d8c19a" opacity="0.55" />
        <circle cx="5.5" cy="5" r="0.7" fill="#d8c19a" opacity="0.45" />
      </pattern>
      <linearGradient id="bo-cartilage" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f3f8fa" />
        <stop offset="100%" stopColor="#d2e1e8" />
      </linearGradient>
      <linearGradient id="bo-email" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#e3e9ee" />
      </linearGradient>
      <radialGradient id="bo-langue" cx="0.4" cy="0.25" r="0.85">
        <stop offset="0%" stopColor="#f5a69b" />
        <stop offset="55%" stopColor="#da665d" />
        <stop offset="100%" stopColor="#b44d47" />
      </radialGradient>
      <linearGradient id="bo-levre" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#d97a6a" />
        <stop offset="100%" stopColor="#eea89b" />
      </linearGradient>
      <linearGradient id="bo-voile" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#efb0a3" />
        <stop offset="100%" stopColor="#d6857a" />
      </linearGradient>
      <radialGradient id="bo-lumiere" cx="0.2" cy="0.12" r="0.7">
        <stop offset="0%" stopColor="#ffffff" stopOpacity={0.45} />
        <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
      </radialGradient>
    </defs>
  );
}

const VERTEBRES = [0, 1, 2, 3, 4, 5].map((k) => ({ x: 306 + k * 1.5, y: 108 + k * 46 }));

/** Le fond immobile : le cerveau, la base du crâne, la colonne, la paroi de la gorge, le larynx. */
const DecorFond = memo(function DecorFond() {
  return (
    <g>
      {/* Le cerveau, au-dessus de la base du crâne. */}
      <path d="M 150 -12 C 124 -2 110 20 106 46 C 105 58 112 66 126 68 C 172 72 236 76 296 88 C 332 94 362 96 420 96 L 420 -12 Z" fill="#f4e6e9" />
      <g stroke="#e0cbd2" strokeWidth={1.2} fill="none" strokeLinecap="round">
        <path d="M 142 30 C 168 18 196 28 226 16 C 250 8 280 20 306 10" />
        <path d="M 130 52 C 168 44 214 54 262 40 C 290 32 320 42 352 30" />
        <path d="M 244 72 C 282 62 322 72 380 58" />
      </g>
      {/* L'os du front et la base du crâne. */}
      <path d="M 128 -6 C 112 6 100 26 96 52" stroke={C.osTrait} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M 128 -6 C 112 6 100 26 96 52" stroke="url(#bo-os)" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 98 60 C 122 70 170 74 230 80 C 262 84 286 90 302 106" stroke={C.osTrait} strokeWidth={7.5} fill="none" strokeLinecap="round" />
      <path d="M 98 60 C 122 70 170 74 230 80 C 262 84 286 90 302 106" stroke={C.os} strokeWidth={5.5} fill="none" strokeLinecap="round" />

      {/* Les muscles du fond de la gorge, entre la paroi et la colonne. */}
      <path d={`${courbe(PAROI)} L 306 380 L 304 96 Z`} fill="#e19a89" />
      {/* La colonne : les disques, les vertèbres, la moelle et les épines. */}
      <path d="M 347 90 L 361 90 L 363 400 L 349 400 Z" fill="#f6e9cf" stroke="#d6c096" strokeWidth={0.8} />
      {VERTEBRES.map(({ x, y }, k) => (
        <g key={k}>
          <rect x={x + 2} y={y + 37} width={34} height={9} rx={3} fill="#dce7ed" stroke="#aabdc8" strokeWidth={0.7} />
          <rect x={x} y={y} width={38} height={38} rx={7} fill="url(#bo-os)" stroke={C.osTrait} strokeWidth={0.9} />
          <rect x={x + 3} y={y + 3} width={32} height={32} rx={5} fill="url(#bo-trabecules)" />
          <path d={`M 362 ${y + 6} L 394 ${y + 17} C 400 ${y + 20} 399 ${y + 28} 392 ${y + 28} L 362 ${y + 31} Z`} fill="url(#bo-os)" stroke={C.osTrait} strokeWidth={0.9} />
        </g>
      ))}
      <path d="M 304 100 L 305 400" stroke="#e8c4b6" strokeWidth={2} />
      {/* La paroi de la gorge, tapissée de muqueuse. */}
      <path d={courbe(PAROI)} fill="none" stroke={C.muqueuse} strokeWidth={2.2} />

      {/* Le larynx : le cartilage thyroïde, le cricoïde, l'os hyoïde ; la trachée et l'œsophage. */}
      <path d="M 237 297 C 230 312 229 332 234 350 L 247 351 L 247 299 Z" fill="url(#bo-cartilage)" stroke={C.cartilageTrait} strokeWidth={0.9} />
      <path d="M 238 354 C 236 361 238 369 244 373 L 250 373 L 250 354 Z" fill="url(#bo-cartilage)" stroke={C.cartilageTrait} strokeWidth={0.9} />
      <ellipse cx={226} cy={291} rx={9} ry={4.5} transform="rotate(-14 226 291)" fill="url(#bo-os)" stroke={C.osTrait} strokeWidth={0.9} />
      <path d="M 248 338 L 246 400 L 282 400 L 280 338 Z" fill="url(#bo-air)" />
      <path d="M 248 338 L 246 400 M 280 338 L 282 400" stroke={C.muqueuse} strokeWidth={1.4} fill="none" />
      {[350, 361, 372].map((y) => (
        <ellipse key={y} cx={245} cy={y} rx={3} ry={4} fill="url(#bo-cartilage)" stroke={C.cartilageTrait} strokeWidth={0.7} />
      ))}
      <path d="M 286 346 C 284 360 286 372 288 400 L 301 400 C 302 372 302 358 298 346 Z" fill="#d98c7c" stroke={C.peauTrait} strokeWidth={0.8} />
      <path d="M 292 350 L 294 400" stroke={C.muqueuse} strokeWidth={1} opacity={0.7} />
    </g>
  );
});

/** Le devant immobile : les fosses nasales et leurs cornets, le palais dur, l'incisive du haut, les molaires, l'épiglotte. */
const DecorAvant = memo(function DecorAvant() {
  const palaisInverse = [...PALAIS].reverse();
  return (
    <g>
      {/* Les fosses nasales et les trois cornets. */}
      <path d="M 56 118 C 62 104 80 90 104 84 C 140 76 200 78 236 90 C 252 96 264 106 270 122 L 262 130 C 230 126 200 123 160 122 C 120 121 92 124 66 126 Z" fill="url(#bo-air)" stroke={C.muqueuse} strokeWidth={1.1} />
      <g fill="#eaa898" stroke={C.peauTrait} strokeWidth={0.8}>
        <path d="M 104 118 C 130 110 180 108 226 114 C 233 116 231 121 224 121 C 182 118 140 118 108 122 C 100 123 99 119 104 118 Z" />
        <path d="M 132 104 C 160 96 204 96 238 104 C 244 106 241 110 235 109 C 204 105 166 105 136 109 C 128 110 127 106 132 104 Z" />
        <path d="M 182 92 C 202 88 226 90 246 98 C 250 101 246 103 241 102 C 222 97 202 96 186 97 C 179 97 179 93 182 92 Z" />
      </g>
      {/* L'os du nez. */}
      <path d="M 96 54 C 91 66 82 80 70 91" stroke={C.osTrait} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M 96 54 C 91 66 82 80 70 91" stroke={C.os} strokeWidth={2.4} fill="none" strokeLinecap="round" />

      {/* Le palais dur (l'os du maxillaire), jusqu'à la gencive. */}
      <path
        d={`M 76 126 C 90 122 120 121 160 121 C 186 121 200 122 206 124 L 202 131 ${palaisInverse.map((p) => `L ${p[0]} ${p[1]}`).join(" ")} L 86 148 C 80 140 77 134 76 126 Z`}
        fill="url(#bo-os)"
        stroke={C.osTrait}
        strokeWidth={0.9}
      />
      <path d={`M 80 127 C 92 124 120 123 160 123 C 184 123 196 124 202 126 L 199 129 ${palaisInverse.map((p) => `L ${p[0]} ${p[1] - 2}`).join(" ")} L 88 145 Z`} fill="url(#bo-trabecules)" />
      {/* Les molaires du haut, en arrière-plan (elles ne sont pas sur la coupe). */}
      <g fill={C.email} stroke={C.dentTrait} strokeWidth={0.7} opacity={0.5}>
        <rect x={146} y={128} width={18} height={12} rx={4} />
        <rect x={168} y={127} width={18} height={12} rx={4} />
        <rect x={190} y={128} width={16} height={11} rx={4} />
      </g>
      {/* L'incisive du haut : la racine dans l'os, la couronne sous la gencive. */}
      <path d="M 80 147 C 80 136 81 127 85 123 C 89 125 91 134 91 147 Z" fill={C.racine} stroke={C.dentTrait} strokeWidth={0.8} />
      <path d="M 80 146 L 91 147 L 86 171 C 84 176 77 176 76 171 Z" fill="url(#bo-email)" stroke={C.dentTrait} strokeWidth={0.9} />
      <path d="M 82 150 L 86 166" stroke="#ffffff" strokeWidth={1.2} opacity={0.8} strokeLinecap="round" />

      {/* L'épiglotte, au-dessus du larynx. */}
      <path d="M 238 291 C 241 280 246 266 250 254 C 252 249 257 250 256 256 C 253 268 248 282 243 293 Z" fill="url(#bo-cartilage)" stroke={C.cartilageTrait} strokeWidth={0.9} />
    </g>
  );
});

/** Suit le réglage « réduire les animations » de l'appareil. */
function sAbonnerMouvement(rappel: () => void) {
  const m = window.matchMedia("(prefers-reduced-motion: reduce)");
  m.addEventListener("change", rappel);
  return () => m.removeEventListener("change", rappel);
}

export function Bouche({
  geste,
  relache = "a",
  jouer,
  son = null,
  lent = false,
  noms = false,
  titre,
  onFin,
}: {
  geste: Geste;
  relache?: keyof typeof RELACHE | null;
  /** Change cette valeur pour rejouer le geste. */
  jouer: number;
  /** Le début de la voix (useSonEtGeste) : la bouche se relâche quand la voix part. */
  son?: DebutSon;
  lent?: boolean;
  noms?: boolean;
  /** Description pour les lecteurs d'écran. */
  titre: string;
  onFin?: () => void;
}) {
  const fixe = useMemo(() => imageA(geste, relache, 0.45, 0), [geste, relache]);
  // Mouvement réduit : une image fixe, le geste tenu (langue en place, air qui passe).
  const reduit = useSyncExternalStore(sAbonnerMouvement, mouvementReduit, () => false);
  const tenue = useMemo(() => imageA(geste, relache, 0.45, 600), [geste, relache]);
  const [animee, setImage] = useState<Image>(fixe);
  const image = reduit ? tenue : animee;
  const finRef = useRef(onFin);
  const sonRef = useRef<DebutSon>(son);
  useEffect(() => {
    finRef.current = onFin;
    sonRef.current = son;
  });

  useEffect(() => {
    if (reduit) return;
    const k = lent ? 2.2 : 1;
    const arret = geste.mode === "arret" || geste.mode === "coup";
    let debut = 0;
    let rendu = 0;
    const pas = (maintenant: number) => {
      if (!debut) debut = maintenant;
      const tau = maintenant - debut;
      const s = sonRef.current;
      const t = tempsDuGeste(tau, s && s.jouer === jouer ? Math.max(0, s.t - debut) : null, arret, k);
      setImage(imageA(geste, relache, t, tau));
      if (t < 1) rendu = requestAnimationFrame(pas);
      else finRef.current?.();
    };
    rendu = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(rendu);
  }, [geste, relache, jouer, lent, reduit]);

  const { pose, lueur, air, vibration, battement } = image;
  const m = pose.machoire;
  const bas = (x: number, y: number): Pt => [x, y + descente(x, m)];
  const b = (x: number, y: number) => bas(x, y).map((v) => v.toFixed(1)).join(" ");

  // La langue (avec le battement éventuel de la pointe).
  const langue = pose.langue.map((p, i) => (i === 0 ? ([p[0], p[1] + battement] as Pt) : i === 1 ? ([p[0], p[1] + battement * 0.4] as Pt) : p)) as Pose["langue"];
  const contour = contourLangue(langue, m);
  const levres = formeLevres(pose.levresDe, pose.levresVers, pose.tLevres, m);
  const voile = VOILE_LEVE.map((p, i) => [lerp(p[0], VOILE_BAISSE[i][0], pose.voile), lerp(p[1], VOILE_BAISSE[i][1], pose.voile)] as Pt);
  const luette = voile[voile.length - 1];
  const glotteOuverte = pose.glotte === "ouverte" ? 7 : pose.glotte === "fermee" ? 0 : 1.2 + vibration * 2.2;

  // Le visage et le cou : le haut ne bouge pas, le menton suit la mâchoire.
  const menton: Pt[] = [bas(62, 216), bas(62, 238), bas(78, 258), bas(128, 268), bas(176, 280)];
  const tete = `M 140 -20 L 132 4 C 104 10 86 30 82 56 C 80 70 74 82 60 94 C 48 104 38 110 42 117 C 46 124 58 124 64 130 L 66 138 L 70 140 L 72 214 ${menton.map((p) => `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ")} C 196 290 210 320 214 400 L 420 400 L 420 -20 Z`;
  // L'air de la bouche et de la gorge (le plancher suit la mâchoire).
  const creux = `M 64 150 L 90 147 ${PALAIS.map((p) => `L ${p[0]} ${p[1] - 1}`).join(" ")} L 258 136 L 270 124 L 274 160 L 276 220 L 278 290 L 277 338 L 250 338 L 246 300 ${PLANCHER.map(([x, y]) => `L ${x} ${(y + descente(x, m) - 1).toFixed(1)}`).join(" ")} L ${b(86, 206)} L ${b(70, 198)} Z`;
  // Les fibres de la langue : un éventail qui part du menton (comme le muscle génioglosse).
  const origine = bas(104, 238);
  const fibres = [1, 2, 3, 4, 5].map((i) => {
    const q = langue[i];
    const mi: Pt = [(origine[0] + q[0]) / 2 + 6, (origine[1] + q[1]) / 2 + 6];
    return `M ${origine[0].toFixed(1)} ${origine[1].toFixed(1)} Q ${mi[0].toFixed(1)} ${mi[1].toFixed(1)} ${q[0].toFixed(1)} ${(q[1] + 5).toFixed(1)}`;
  });

  return (
    <svg className="bo-svg" viewBox="0 0 400 380" role="img" aria-label={titre}>
      <Definitions />
      <clipPath id="bo-clip-tete">
        <path d={tete} />
      </clipPath>
      <clipPath id="bo-clip-creux">
        <path d={creux} />
      </clipPath>
      <clipPath id="bo-clip-langue">
        <path d={contour} />
      </clipPath>

      {/* La tête en coupe : la chair, la peau en bordure, la lumière. */}
      <path d={tete} fill="url(#bo-chair)" />
      <g clipPath="url(#bo-clip-tete)">
        <path d={tete} fill="none" stroke="url(#bo-peau)" strokeWidth={14} />
        <rect x={0} y={0} width={400} height={380} fill="url(#bo-lumiere)" />
      </g>
      <path d={tete} fill="none" stroke={C.peauTrait} strokeWidth={1.2} />

      <DecorFond />

      {/* Le creux où passe l'air, ombré sur ses bords. */}
      <path d={creux} fill="url(#bo-air)" />
      <g clipPath="url(#bo-clip-creux)" fill="none">
        <path d={creux} stroke="#c98f7c" strokeWidth={9} opacity={0.12} />
        <path d={creux} stroke="#c98f7c" strokeWidth={4} opacity={0.16} />
      </g>
      <path d={creux} fill="none" stroke={C.muqueuse} strokeWidth={1} opacity={0.7} />

      <DecorAvant />

      {/* Le menton : l'os de la mâchoire et l'incisive du bas, qui suivent la mâchoire. */}
      <path d={`M ${b(76, 198)} L ${b(80, 196)} L ${b(94, 199)} C ${b(102, 218)} ${b(108, 238)} ${b(104, 254)} C ${b(98, 264)} ${b(80, 264)} ${b(74, 254)} C ${b(68, 240)} ${b(69, 214)} ${b(76, 198)} Z`} fill="url(#bo-os)" stroke={C.osTrait} strokeWidth={0.9} />
      <path d={`M ${b(78, 202)} L ${b(92, 203)} C ${b(98, 220)} ${b(102, 236)} ${b(99, 250)} C ${b(94, 258)} ${b(82, 258)} ${b(77, 250)} C ${b(73, 238)} ${b(74, 214)} ${b(78, 202)} Z`} fill="url(#bo-trabecules)" />
      <path d={`M ${b(82, 202)} L ${b(91, 200)} C ${b(93, 210)} ${b(91, 222)} ${b(87, 226)} C ${b(84, 220)} ${b(82, 210)} ${b(82, 202)} Z`} fill={C.racine} stroke={C.dentTrait} strokeWidth={0.8} />
      <path d={`M ${b(78, 186)} C ${b(78, 180)} ${b(84, 179)} ${b(85, 184)} L ${b(91, 200)} L ${b(82, 202)} Z`} fill="url(#bo-email)" stroke={C.dentTrait} strokeWidth={0.9} />

      {/* Le voile du palais et la luette. */}
      <path d={courbe(voile)} stroke={C.peauTrait} strokeWidth={12.5} strokeLinecap="round" fill="none" />
      <path d={courbe(voile)} stroke="url(#bo-voile)" strokeWidth={10.5} strokeLinecap="round" fill="none" />
      <circle cx={luette[0]} cy={luette[1]} r={5.6} fill="url(#bo-voile)" stroke={C.peauTrait} strokeWidth={0.9} />
      <path d={courbe(voile)} stroke="#f7cbc0" strokeWidth={1.6} fill="none" opacity={0.6} transform="translate(0 -2.5)" />

      {/* La langue : son ombre, sa chair, ses fibres et le reflet de son dos. */}
      <path d={contour} fill="#7a2f2a" opacity={0.18} transform="translate(1.5 3)" />
      <path d={contour} fill="url(#bo-langue)" stroke={C.langueTrait} strokeWidth={1.3} />
      <g clipPath="url(#bo-clip-langue)" stroke="#a9453f" strokeWidth={1} fill="none" opacity={0.28}>
        {fibres.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <path d={courbe(langue.slice(0, 6))} stroke="#fbc3b9" strokeWidth={2.2} fill="none" opacity={0.55} transform="translate(0 2.5)" strokeLinecap="round" />

      {/* Les lèvres. */}
      <path d={`M 66 136 C 58 138 ${levres.hautAvant} 144 ${levres.hautAvant} 152 C ${levres.hautAvant} ${levres.hautBas - 4} ${levres.hautAvant + 6} ${levres.hautBas} ${levres.hautAvant + 12} ${levres.hautBas} L 78 ${Math.min(levres.hautBas, 166)} L 82 146 Z`} fill="url(#bo-levre)" stroke={C.peauTrait} strokeWidth={1} />
      <path d={`M ${levres.basAvant + 12} ${levres.basHaut} C ${levres.basAvant + 4} ${levres.basHaut} ${levres.basAvant} ${levres.basHaut + 6} ${levres.basAvant} ${levres.basHaut + 12} C ${levres.basAvant} ${levres.basHaut + 22} ${levres.basAvant + 8} ${levres.basHaut + 28} ${bas(72, 214)[0]} ${bas(72, 214)[1]} L ${b(82, 202)} L ${b(80, 188)} Z`} fill="url(#bo-levre)" stroke={C.peauTrait} strokeWidth={1} />
      <path d={`M ${levres.hautAvant + 2} ${levres.hautBas - 9} C ${levres.hautAvant + 4} ${levres.hautBas - 4} ${levres.hautAvant + 7} ${levres.hautBas - 2} ${levres.hautAvant + 11} ${levres.hautBas - 2}`} stroke="#ffffff" strokeWidth={1.2} fill="none" opacity={0.45} strokeLinecap="round" />
      <path d={`M ${levres.basAvant + 2} ${levres.basHaut + 9} C ${levres.basAvant + 3} ${levres.basHaut + 5} ${levres.basAvant + 6} ${levres.basHaut + 3} ${levres.basAvant + 10} ${levres.basHaut + 3}`} stroke="#ffffff" strokeWidth={1.2} fill="none" opacity={0.45} strokeLinecap="round" />

      {/* Les cordes vocales : ouvertes, fermées, ou qui vibrent. */}
      <g>
        <path d={`M 247 ${GLOTTE[1] - 3.5} L ${GLOTTE[0] - glotteOuverte / 2} ${GLOTTE[1]} L 247 ${GLOTTE[1] + 3.5} Z`} fill={C.corde} stroke="#8e3b35" strokeWidth={0.7} />
        <path d={`M 279 ${GLOTTE[1] - 3.5} L ${GLOTTE[0] + glotteOuverte / 2} ${GLOTTE[1]} L 279 ${GLOTTE[1] + 3.5} Z`} fill={C.corde} stroke="#8e3b35" strokeWidth={0.7} />
        <path d={`M 247 ${GLOTTE[1] - 11} q 6 3 9 6 M 279 ${GLOTTE[1] - 11} q -6 3 -9 6`} stroke={C.muqueuse} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.7} />
        {vibration > 0 &&
          [0, 1, 2].map((k) => (
            <path key={k} d={`M ${244 - k * 6} ${GLOTTE[1] - 8 - k * 5} q 6 ${-4 - vibration * 3} 12 0`} stroke="#7c5cff" strokeWidth={1.4} fill="none" opacity={0.75 - k * 0.2} transform={`translate(${k * 3} 0)`} />
          ))}
      </g>

      {/* L'air. */}
      <g aria-hidden="true">
        {air.map((a, i) =>
          a.o > 0.01 ? (
            <g key={i} opacity={a.o}>
              <circle cx={a.p[0]} cy={a.p[1]} r={4.2} fill={C.souffle} opacity={0.18} />
              <circle cx={a.p[0]} cy={a.p[1]} r={2.2} fill={C.souffle} />
            </g>
          ) : null,
        )}
      </g>

      {/* Le point où se forme le son. */}
      {geste.contact && lueur > 0.01 && (
        <g opacity={lueur}>
          {geste.contactFin && <line x1={geste.contact[0]} y1={geste.contact[1]} x2={geste.contactFin[0]} y2={geste.contactFin[1]} stroke={C.lueur} strokeWidth={6} strokeLinecap="round" opacity={0.7} />}
          <circle cx={geste.contact[0]} cy={geste.contact[1]} r={13} fill="url(#bo-lueur)" />
          <circle cx={geste.contact[0]} cy={geste.contact[1]} r={3} fill="#ffffff" stroke={C.lueur} strokeWidth={1.5} />
        </g>
      )}

      {noms && (
        <g>
          <Lien de={[120, 60]} vers={[150, 92]} texte="Fosses nasales" />
          <Lien de={[150, 112]} vers={[150, 124]} texte="Palais dur" ancre="middle" />
          <Lien de={[300, 112]} vers={[236, 140]} texte="Voile du palais" />
          <Lien de={[300, 150]} vers={[luette[0], luette[1]]} texte="Luette" />
          <Lien de={[36, 64]} vers={[90, 146]} texte="Gencive" ancre="middle" />
          <Lien de={[14, 136]} vers={[54, 152]} texte="Lèvres" ancre="start" />
          <Lien de={[14, 228]} vers={[80, 178]} texte="Dents" ancre="start" />
          <Lien de={[300, 230]} vers={[274, 230]} texte="Gorge" />
          <Lien de={[300, 268]} vers={[252, 262]} texte="Épiglotte" />
          <Lien de={[196, 304]} vers={[222, 292]} texte="Os hyoïde" ancre="end" />
          <Lien de={[300, 330]} vers={[268, GLOTTE[1]]} texte="Cordes vocales" />
          <Lien de={[300, 368]} vers={[264, 366]} texte="Trachée" />
          <text x={168} y={232} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff" opacity={0.9} stroke="#9c4640" strokeWidth={2} paintOrder="stroke">
            Langue
          </text>
        </g>
      )}
    </svg>
  );
}

/** La vue de dessus : l'arc des dents et la langue (lām : l'air passe par les côtés ; ḍād : le bord de la langue). */
export function VueDessus({ type }: { type: "cotes" | "bord" }) {
  const dents = Array.from({ length: 14 }, (_, i) => {
    const a = Math.PI * (0.08 + (0.84 * i) / 13);
    return [60 - Math.cos(a) * 46, 20 + Math.sin(a) * 70] as Pt;
  });
  return (
    <svg className="bo-dessus" viewBox="0 0 120 110" role="img" aria-label={type === "cotes" ? "Vue de dessus : la pointe de la langue touche la gencive, l'air passe par les deux côtés." : "Vue de dessus : un bord de la langue s'appuie le long des molaires du haut."}>
      <path d="M 14 100 C 10 50 30 12 60 10 C 90 12 110 50 106 100" fill="#f2c7b6" stroke="#c98f7c" />
      {dents.map((p, i) => (
        <rect key={i} x={p[0] - 4} y={p[1] - 4} width={8} height={8} rx={2.5} fill="#fffdf8" stroke="#b5aa98" strokeWidth={0.8} />
      ))}
      <path d="M 60 22 C 82 24 92 54 90 100 L 30 100 C 28 54 38 24 60 22 Z" fill="#df7a70" stroke="#a94b45" />
      {type === "cotes" ? (
        <>
          <circle cx={60} cy={24} r={7} fill="url(#bo-lueur-dessus)" />
          <circle cx={60} cy={24} r={2.5} fill="#fff" stroke="#ffb300" />
          {[28, 92].map((x) => (
            <path key={x} d={`M ${x} 96 C ${x + (x < 60 ? -4 : 4)} 70 ${x + (x < 60 ? -2 : 2)} 46 ${x < 60 ? 40 : 80} 28`} stroke="#2f74d0" strokeWidth={1.8} fill="none" markerEnd="url(#bo-fleche)" />
          ))}
        </>
      ) : (
        <path d="M 30 92 C 28 70 30 52 36 40" stroke="#ffb300" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.85} />
      )}
      <defs>
        <radialGradient id="bo-lueur-dessus">
          <stop offset="0%" stopColor="#ffb300" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#ffb300" stopOpacity={0} />
        </radialGradient>
        <marker id="bo-fleche" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 0 L 6 3 L 0 6 Z" fill="#2f74d0" />
        </marker>
      </defs>
      <text x={60} y={8} textAnchor="middle" fontSize={8} fill="#3b2f2a">
        avant (dents)
      </text>
    </svg>
  );
}
