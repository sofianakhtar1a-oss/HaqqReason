"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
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

/*
 * La bouche en coupe, vue de profil (visage à gauche), comme une planche de manuel :
 * la langue, le palais, le voile, les dents, les lèvres, la gorge, les cordes vocales et le nez.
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

const DUREE = 3000;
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

/* ---------- Le dessin ---------- */

const COULEURS = {
  tissu: "#f2c7b6",
  tissuTrait: "#c98f7c",
  air: "#dde8f3",
  os: "#efe2cd",
  osTrait: "#b9a98e",
  dent: "#fffdf8",
  dentTrait: "#b5aa98",
  langue: "#df7a70",
  langueTrait: "#a94b45",
  levre: "#e49a8c",
  voile: "#e8a99a",
  corde: "#c0584f",
  souffle: "#2f74d0",
  lueur: "#ffb300",
  texte: "#3b2f2a",
};

function Lien({ de, vers, texte, ancre = "start" }: { de: Pt; vers: Pt; texte: string; ancre?: "start" | "end" | "middle" }) {
  return (
    <g className="bo-nom">
      <line x1={de[0]} y1={de[1]} x2={vers[0]} y2={vers[1]} stroke={COULEURS.texte} strokeWidth={0.6} strokeDasharray="2 2" opacity={0.6} />
      <text x={de[0] + (ancre === "end" ? -3 : ancre === "start" ? 3 : 0)} y={de[1] + 3} textAnchor={ancre} fontSize={10.5} fontWeight={600} fill={COULEURS.texte} stroke="#fffaf3" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke">
        {texte}
      </text>
    </g>
  );
}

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
  lent = false,
  noms = false,
  titre,
  onFin,
}: {
  geste: Geste;
  relache?: keyof typeof RELACHE | null;
  /** Change cette valeur pour rejouer le geste. */
  jouer: number;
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
  useEffect(() => {
    finRef.current = onFin;
  });

  useEffect(() => {
    if (reduit) return;
    const duree = DUREE * (lent ? 2.2 : 1);
    let debut = 0;
    let rendu = 0;
    const pas = (maintenant: number) => {
      if (!debut) debut = maintenant;
      const t = Math.min(1, (maintenant - debut) / duree);
      setImage(imageA(geste, relache, t, maintenant - debut));
      if (t < 1) rendu = requestAnimationFrame(pas);
      else finRef.current?.();
    };
    rendu = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(rendu);
  }, [geste, relache, jouer, lent, reduit]);

  const { pose, lueur, air, vibration, battement } = image;
  const m = pose.machoire;
  const bas = (x: number, y: number): Pt => [x, y + descente(x, m)];

  // La langue (avec le battement éventuel de la pointe).
  const langue = pose.langue.map((p, i) => (i === 0 ? ([p[0], p[1] + battement] as Pt) : i === 1 ? ([p[0], p[1] + battement * 0.4] as Pt) : p)) as Pose["langue"];
  const levres = formeLevres(pose.levresDe, pose.levresVers, pose.tLevres, m);
  const voile = VOILE_LEVE.map((p, i) => [lerp(p[0], VOILE_BAISSE[i][0], pose.voile), lerp(p[1], VOILE_BAISSE[i][1], pose.voile)] as Pt);
  const glotteOuverte = pose.glotte === "ouverte" ? 7 : pose.glotte === "fermee" ? 0 : 1.2 + vibration * 2.2;

  // Contour du visage et du cou (immobile au-dessus de la bouche ; le menton suit la mâchoire).
  const menton: Pt[] = [bas(62, 216), bas(62, 238), bas(78, 258), bas(128, 268), bas(176, 280)];
  const silhouette = `M 132 4 C 104 10 86 30 82 56 C 80 70 74 82 60 94 C 48 104 38 110 42 117 C 46 124 58 124 64 130 L 66 138 L 70 140 L 72 214 ${menton.map((p) => `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ")} C 196 290 210 320 214 380 L 400 380 L 400 0 L 132 0 Z`;

  // La dent du bas suit la mâchoire.
  const dentBas = { pointe: bas(80, 182), racine: bas(84, 206) };

  return (
    <svg className="bo-svg" viewBox="0 0 400 380" role="img" aria-label={titre}>
      <defs>
        <radialGradient id="bo-lueur">
          <stop offset="0%" stopColor={COULEURS.lueur} stopOpacity={0.95} />
          <stop offset="60%" stopColor={COULEURS.lueur} stopOpacity={0.35} />
          <stop offset="100%" stopColor={COULEURS.lueur} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="bo-langue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ea8d83" />
          <stop offset="100%" stopColor={COULEURS.langue} />
        </linearGradient>
      </defs>

      {/* Les chairs, puis les creux où passe l'air. */}
      <path d={silhouette} fill={COULEURS.tissu} stroke={COULEURS.tissuTrait} strokeWidth={1.2} />
      <path d="M 56 118 C 62 104 80 90 104 84 C 140 76 200 78 236 90 C 252 96 264 106 270 122 L 262 130 C 230 126 200 123 160 122 C 120 121 92 124 66 126 Z" fill={COULEURS.air} stroke={COULEURS.tissuTrait} strokeWidth={0.8} />
      <path
        d={`M 64 150 L 90 147 ${PALAIS.map((p) => `L ${p[0]} ${p[1] - 1}`).join(" ")} L 258 136 L 270 124 L 274 160 L 276 220 L 278 290 L 277 338 L 250 338 L 246 300 ${PLANCHER.map(([x, y]) => `L ${x} ${(y + descente(x, m) - 1).toFixed(1)}`).join(" ")} L ${bas(86, 206).join(" ")} L ${bas(70, 198).join(" ")} Z`}
        fill={COULEURS.air}
      />
      {/* Le palais dur (os) entre le nez et la bouche. */}
      <path d={`M 84 146 ${PALAIS.map((p) => `L ${p[0]} ${p[1]}`).join(" ")} L 204 124 C 170 121 120 121 88 126 Z`} fill={COULEURS.os} stroke={COULEURS.osTrait} strokeWidth={0.9} />
      {/* La paroi du fond de la gorge, et la colonne vertébrale derrière elle. */}
      <path d={`${courbe(PAROI)} L 400 380 L 400 96 Z`} fill={COULEURS.tissu} />
      <path d={courbe(PAROI)} fill="none" stroke={COULEURS.tissuTrait} strokeWidth={1.2} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <rect key={k} x={306 + k * 1.5} y={108 + k * 46} width={38} height={38} rx={9} fill={COULEURS.os} stroke={COULEURS.osTrait} strokeWidth={0.9} opacity={0.85} />
      ))}
      {/* La trachée et l'œsophage, sous les cordes vocales. */}
      <path d="M 248 338 L 246 380 M 280 338 L 282 380" stroke={COULEURS.tissuTrait} strokeWidth={1.2} fill="none" />

      {/* Le voile du palais et la luette. */}
      <path d={courbe(voile)} stroke={COULEURS.voile} strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d={courbe(voile)} stroke={COULEURS.tissuTrait} strokeWidth={0.8} fill="none" opacity={0.6} />

      {/* La langue. */}
      <path d={contourLangue(langue, m)} fill="url(#bo-langue)" stroke={COULEURS.langueTrait} strokeWidth={1.3} />
      {/* L'épiglotte. */}
      <path d="M 238 288 C 244 276 250 262 252 252" stroke={COULEURS.tissuTrait} strokeWidth={3} strokeLinecap="round" fill="none" />

      {/* Les dents de devant. */}
      <path d="M 82 144 L 91 147 L 86 170 C 84 176 77 176 76 171 Z" fill={COULEURS.dent} stroke={COULEURS.dentTrait} strokeWidth={0.9} />
      <path d={`M ${dentBas.racine[0]} ${dentBas.racine[1]} L ${dentBas.racine[0] + 8} ${dentBas.racine[1] - 2} L ${dentBas.pointe[0] + 5} ${dentBas.pointe[1] + 2} C ${dentBas.pointe[0] + 3} ${dentBas.pointe[1] - 3} ${dentBas.pointe[0] - 3} ${dentBas.pointe[1] - 3} ${dentBas.pointe[0] - 2} ${dentBas.pointe[1] + 2} Z`} fill={COULEURS.dent} stroke={COULEURS.dentTrait} strokeWidth={0.9} />

      {/* Les lèvres. */}
      <path d={`M 66 136 C 58 138 ${levres.hautAvant} 144 ${levres.hautAvant} 152 C ${levres.hautAvant} ${levres.hautBas - 4} ${levres.hautAvant + 6} ${levres.hautBas} ${levres.hautAvant + 12} ${levres.hautBas} L 78 ${Math.min(levres.hautBas, 166)} L 82 146 Z`} fill={COULEURS.levre} stroke={COULEURS.tissuTrait} strokeWidth={1} />
      <path d={`M ${levres.basAvant + 12} ${levres.basHaut} C ${levres.basAvant + 4} ${levres.basHaut} ${levres.basAvant} ${levres.basHaut + 6} ${levres.basAvant} ${levres.basHaut + 12} C ${levres.basAvant} ${levres.basHaut + 22} ${levres.basAvant + 8} ${levres.basHaut + 28} ${bas(72, 214)[0]} ${bas(72, 214)[1]} L ${dentBas.racine[0]} ${dentBas.racine[1]} L ${dentBas.pointe[0]} ${dentBas.pointe[1] + 6} Z`} fill={COULEURS.levre} stroke={COULEURS.tissuTrait} strokeWidth={1} />

      {/* Les cordes vocales : ouvertes, fermées, ou qui vibrent. */}
      <g>
        <path d={`M 247 ${GLOTTE[1]} L ${GLOTTE[0] - glotteOuverte / 2} ${GLOTTE[1]}`} stroke={COULEURS.corde} strokeWidth={4} strokeLinecap="round" />
        <path d={`M 279 ${GLOTTE[1]} L ${GLOTTE[0] + glotteOuverte / 2} ${GLOTTE[1]}`} stroke={COULEURS.corde} strokeWidth={4} strokeLinecap="round" />
        {vibration > 0 &&
          [0, 1, 2].map((k) => (
            <path key={k} d={`M ${244 - k * 6} ${GLOTTE[1] - 8 - k * 5} q 6 ${-4 - vibration * 3} 12 0`} stroke="#7c5cff" strokeWidth={1.4} fill="none" opacity={0.75 - k * 0.2} transform={`translate(${k * 3} 0)`} />
          ))}
      </g>

      {/* L'air. */}
      <g aria-hidden="true">
        {air.map((a, i) => (a.o > 0.01 ? <circle key={i} cx={a.p[0]} cy={a.p[1]} r={2.3} fill={COULEURS.souffle} opacity={a.o} /> : null))}
      </g>

      {/* Le point où se forme le son. */}
      {geste.contact && lueur > 0.01 && (
        <g opacity={lueur}>
          {geste.contactFin && <line x1={geste.contact[0]} y1={geste.contact[1]} x2={geste.contactFin[0]} y2={geste.contactFin[1]} stroke={COULEURS.lueur} strokeWidth={6} strokeLinecap="round" opacity={0.7} />}
          <circle cx={geste.contact[0]} cy={geste.contact[1]} r={13} fill="url(#bo-lueur)" />
          <circle cx={geste.contact[0]} cy={geste.contact[1]} r={3} fill="#ffffff" stroke={COULEURS.lueur} strokeWidth={1.5} />
        </g>
      )}

      {noms && (
        <g>
          <Lien de={[120, 60]} vers={[150, 92]} texte="Fosses nasales" />
          <Lien de={[150, 112]} vers={[150, 124]} texte="Palais dur" ancre="middle" />
          <Lien de={[300, 112]} vers={[236, 140]} texte="Voile du palais" />
          <Lien de={[300, 150]} vers={[254, 150]} texte="Luette" />
          <Lien de={[36, 64]} vers={[90, 146]} texte="Gencive" ancre="middle" />
          <Lien de={[14, 136]} vers={[54, 152]} texte="Lèvres" ancre="start" />
          <Lien de={[14, 228]} vers={[80, 178]} texte="Dents" ancre="start" />
          <Lien de={[300, 230]} vers={[274, 230]} texte="Gorge" />
          <Lien de={[300, 300]} vers={[252, 262]} texte="Épiglotte" />
          <Lien de={[300, 344]} vers={[272, GLOTTE[1]]} texte="Cordes vocales" />
          <text x={168} y={238} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff" opacity={0.9}>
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
