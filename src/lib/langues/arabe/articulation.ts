/*
 * La bouche en coupe : la position de chaque organe pour chaque son (vue de profil, visage à gauche).
 * Coordonnées dans le repère du dessin (viewBox 0 0 400 380). La langue est décrite par sept points de
 * son contour supérieur, de la pointe à la racine : pointe, lame, avant, milieu, dos, racine haute,
 * racine basse. Le reste de son contour (le plancher de la bouche) suit la mâchoire.
 */
import type { IdLettre, IdSigne } from "./alphabet";

export type Pt = [number, number];
export type Langue7 = [Pt, Pt, Pt, Pt, Pt, Pt, Pt];

export type Levres = "ouvertes" | "fermees" | "arrondies" | "dents" | "etirees";
export type Glotte = "vibre" | "ouverte" | "fermee";
/** Comment l'air passe : arrêt puis explosion, frottement, par le nez, par les côtés, battement, ou librement. */
export type Mode = "arret" | "friction" | "nasal" | "lateral" | "battement" | "glisse" | "voyelle" | "coup";

export type Pose = {
  langue: Langue7;
  /** Ouverture de la mâchoire, de 0 (fermée) à 1 (grande ouverte). */
  machoire: number;
  levres: Levres;
  /** Voile du palais : 0 levé (l'air ne passe pas par le nez), 1 baissé (résonance du nez). */
  voile: number;
  glotte: Glotte;
};

export type Geste = {
  pose: Pose;
  mode: Mode;
  /** L'endroit où se forme le son (point lumineux). */
  contact?: Pt;
  /** Le contact s'étire (ḍād) : un second point, et la lueur suit la ligne. */
  contactFin?: Pt;
  /** Une vue de dessus en plus : l'air passe par les côtés (lām), ou le bord de la langue (ḍād). */
  dessus?: "cotes" | "bord";
};

/* ---------- Les repères fixes du dessin ---------- */

/** Le toit de la bouche, de l'avant vers l'arrière (gencive, palais dur), puis le voile levé. */
export const PALAIS: Pt[] = [
  [92, 148],
  [104, 140],
  [126, 133],
  [152, 129],
  [178, 128],
  [202, 131],
];
/** Le voile du palais : sa face inférieure et sa pointe (la luette), levé ou baissé. */
export const VOILE_LEVE: Pt[] = [
  [202, 131],
  [226, 135],
  [248, 135],
  [266, 133],
];
export const VOILE_BAISSE: Pt[] = [
  [202, 131],
  [224, 142],
  [240, 158],
  [246, 178],
];
/** La paroi du fond de la gorge (pharynx). */
export const PAROI: Pt[] = [
  [262, 100],
  [270, 124],
  [274, 160],
  [276, 220],
  [278, 290],
  [280, 380],
];
export const GLOTTE: Pt = [263, 332];

/* ---------- Les poses de base ---------- */

const L = (...p: Pt[]) => p as Langue7;

export const REPOS: Pose = {
  langue: L([86, 204], [104, 192], [132, 182], [166, 178], [204, 184], [232, 208], [240, 250]),
  machoire: 0.25,
  levres: "ouvertes",
  voile: 0,
  glotte: "ouverte",
};

/** La voyelle « a » (fatha) : on y relâche les consonnes. */
export const POSE_A: Pose = {
  langue: L([88, 210], [106, 200], [134, 192], [168, 190], [206, 192], [236, 214], [244, 254]),
  machoire: 0.75,
  levres: "ouvertes",
  voile: 0,
  glotte: "vibre",
};
export const POSE_I: Pose = {
  langue: L([84, 198], [100, 172], [126, 150], [160, 146], [200, 166], [230, 204], [238, 248]),
  machoire: 0.35,
  levres: "etirees",
  voile: 0,
  glotte: "vibre",
};
export const POSE_U: Pose = {
  langue: L([90, 210], [108, 202], [136, 190], [168, 168], [204, 150], [236, 198], [242, 248]),
  machoire: 0.4,
  levres: "arrondies",
  voile: 0,
  glotte: "vibre",
};

/* ---------- Les gestes de chaque lettre ---------- */

/** Le dos de la langue en couvercle sous le palais : les lettres couvertes (ص ض ط ظ). */
const couvercle = (l: Langue7): Langue7 => L(l[0], l[1], [l[2][0], Math.min(l[2][1], 146)], [166, 140], [204, 142], [240, 214], [246, 254]);

const POINTE_DENTS = L([75, 176], [92, 170], [122, 174], [160, 178], [200, 184], [232, 208], [240, 250]);
const POINTE_RACINE = L([86, 150], [102, 152], [128, 168], [164, 176], [202, 184], [232, 208], [240, 250]);
const POINTE_BAS = L([82, 188], [98, 156], [126, 168], [162, 176], [202, 184], [232, 208], [240, 250]);
const POINTE_GENCIVE = L([93, 149], [108, 152], [132, 170], [166, 178], [204, 184], [232, 208], [240, 250]);
const MILIEU_CONTACT = L([90, 196], [104, 172], [126, 136], [154, 132], [196, 160], [230, 206], [240, 250]);
const MILIEU_PRES = L([88, 198], [104, 176], [126, 142], [154, 138], [196, 162], [230, 206], [240, 250]);
const MILIEU_LIBRE = L([88, 200], [104, 178], [126, 146], [156, 144], [198, 164], [230, 206], [240, 250]);
const DOS_VOILE = L([88, 206], [106, 196], [134, 180], [170, 160], [214, 138], [236, 196], [242, 248]);
const FOND_LUETTE = L([88, 208], [106, 198], [134, 186], [170, 172], [220, 150], [250, 158], [248, 240]);
const DOS_PRES = L([88, 208], [106, 198], [134, 186], [170, 170], [216, 148], [246, 166], [246, 244]);
const RACINE_RECULEE = L([88, 208], [106, 200], [136, 192], [170, 194], [208, 200], [254, 220], [264, 256]);
const RACINE_SERREE = L([88, 208], [106, 200], [136, 192], [170, 194], [208, 200], [256, 220], [267, 256]);

const g = (langue: Langue7, autres: Partial<Pose> = {}): Pose => ({ ...REPOS, langue, machoire: 0.25, ...autres });

export const GESTES: Record<IdLettre, Geste> = {
  alif: { pose: { ...POSE_A, machoire: 0.85 }, mode: "voyelle" },
  ba: { pose: g(REPOS.langue, { levres: "fermees", machoire: 0.1, glotte: "vibre" }), mode: "arret", contact: [58, 176] },
  ta: { pose: g(POINTE_RACINE, { glotte: "ouverte", machoire: 0.15 }), mode: "arret", contact: [87, 149] },
  tha: { pose: g(POINTE_DENTS, { glotte: "ouverte", machoire: 0.2 }), mode: "friction", contact: [76, 174] },
  jim: { pose: g(MILIEU_CONTACT, { glotte: "vibre", machoire: 0.2 }), mode: "arret", contact: [140, 132] },
  hha: { pose: g(RACINE_RECULEE, { glotte: "ouverte", machoire: 0.55 }), mode: "friction", contact: [266, 232] },
  kha: { pose: g(DOS_PRES, { glotte: "ouverte", machoire: 0.4 }), mode: "friction", contact: [236, 150] },
  dal: { pose: g(POINTE_RACINE, { glotte: "vibre", machoire: 0.15 }), mode: "arret", contact: [87, 149] },
  dhal: { pose: g(POINTE_DENTS, { glotte: "vibre", machoire: 0.2 }), mode: "friction", contact: [76, 174] },
  ra: { pose: g(POINTE_GENCIVE, { glotte: "vibre", machoire: 0.2 }), mode: "battement", contact: [95, 147] },
  zay: { pose: g(POINTE_BAS, { glotte: "vibre", machoire: 0.12 }), mode: "friction", contact: [96, 150] },
  sin: { pose: g(POINTE_BAS, { glotte: "ouverte", machoire: 0.12 }), mode: "friction", contact: [96, 150] },
  shin: { pose: g(MILIEU_PRES, { glotte: "ouverte", machoire: 0.15, levres: "arrondies" }), mode: "friction", contact: [140, 136] },
  sad: { pose: g(couvercle(POINTE_BAS), { glotte: "ouverte", machoire: 0.15 }), mode: "friction", contact: [96, 150] },
  dad: { pose: g(couvercle(POINTE_RACINE), { glotte: "vibre", machoire: 0.2 }), mode: "friction", contact: [150, 136], contactFin: [96, 150], dessus: "bord" },
  tta: { pose: g(couvercle(POINTE_RACINE), { glotte: "vibre", machoire: 0.15 }), mode: "arret", contact: [87, 149] },
  dha: { pose: g(couvercle(POINTE_DENTS), { glotte: "vibre", machoire: 0.2 }), mode: "friction", contact: [76, 174] },
  ayn: { pose: g(RACINE_SERREE, { glotte: "vibre", machoire: 0.55 }), mode: "friction", contact: [268, 232] },
  ghayn: { pose: g(DOS_PRES, { glotte: "vibre", machoire: 0.4 }), mode: "friction", contact: [236, 150] },
  fa: { pose: g(REPOS.langue, { levres: "dents", glotte: "ouverte", machoire: 0.2 }), mode: "friction", contact: [74, 174] },
  qaf: { pose: g(FOND_LUETTE, { glotte: "vibre", machoire: 0.35 }), mode: "arret", contact: [250, 152] },
  kaf: { pose: g(DOS_VOILE, { glotte: "ouverte", machoire: 0.3 }), mode: "arret", contact: [216, 136] },
  lam: { pose: g(POINTE_GENCIVE, { glotte: "vibre", machoire: 0.25 }), mode: "lateral", contact: [94, 148], dessus: "cotes" },
  mim: { pose: g(REPOS.langue, { levres: "fermees", machoire: 0.1, voile: 1, glotte: "vibre" }), mode: "nasal", contact: [58, 176] },
  nun: { pose: g(POINTE_GENCIVE, { voile: 1, glotte: "vibre", machoire: 0.2 }), mode: "nasal", contact: [94, 148] },
  ha: { pose: g(REPOS.langue, { glotte: "ouverte", machoire: 0.6 }), mode: "glisse", contact: GLOTTE },
  waw: { pose: { ...POSE_U, levres: "arrondies" }, mode: "glisse", contact: [52, 178] },
  ya: { pose: g(MILIEU_LIBRE, { glotte: "vibre", machoire: 0.25, levres: "etirees" }), mode: "glisse", contact: [150, 140] },
  hamza: { pose: g(REPOS.langue, { glotte: "fermee", machoire: 0.55 }), mode: "coup", contact: GLOTTE },
};

/** Les voyelles et signes qu'on peut montrer dans la bouche. */
export const GESTES_SIGNES: Partial<Record<IdSigne, Geste>> = {
  fatha: { pose: POSE_A, mode: "voyelle" },
  kasra: { pose: POSE_I, mode: "voyelle" },
  damma: { pose: POSE_U, mode: "voyelle" },
  madd: { pose: { ...POSE_A, machoire: 0.85 }, mode: "voyelle" },
};

/** La voyelle sur laquelle on relâche une consonne pour la faire entendre. */
export const RELACHE: Record<"a" | "i" | "u", Pose> = { a: POSE_A, i: POSE_I, u: POSE_U };

/* ---------- Le calcul des images de l'animation ---------- */

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

/** Une pose entre deux autres (t de 0 à 1). Les lèvres et la glotte changent à mi-chemin. */
export function melanger(a: Pose, b: Pose, t: number): Pose & { levresDe: Levres; levresVers: Levres; tLevres: number } {
  return {
    langue: a.langue.map((p, i) => lerpPt(p, b.langue[i], t)) as Langue7,
    machoire: lerp(a.machoire, b.machoire, t),
    levres: t < 0.5 ? a.levres : b.levres,
    voile: lerp(a.voile, b.voile, t),
    glotte: t < 0.5 ? a.glotte : b.glotte,
    levresDe: a.levres,
    levresVers: b.levres,
    tLevres: t,
  };
}

/** Adoucit un mouvement : lent au départ, lent à l'arrivée. */
export const doux = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** Une courbe lisse qui passe par tous les points (Catmull-Rom → Bézier). Ouverte ou fermée. */
export function courbe(points: Pt[], fermee = false): string {
  if (points.length < 2) return "";
  const n = points.length;
  const p = (i: number) => (fermee ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  const fin = fermee ? n : n - 1;
  for (let i = 0; i < fin; i++) {
    const p0 = p(i - 1);
    const p1 = p(i);
    const p2 = p(i + 1);
    const p3 = p(i + 2);
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return fermee ? `${d} Z` : d;
}

/** Ce que la mâchoire fait descendre : beaucoup à l'avant (menton), presque rien au fond. */
export const descente = (x: number, machoire: number) => machoire * 18 * Math.max(0.15, Math.min(1, (250 - x) / 170));

/** Le dessous de la langue, attaché au plancher de la bouche et à l'os hyoïde (de l'arrière vers l'avant). */
export const PLANCHER: Pt[] = [
  [238, 270],
  [218, 280],
  [180, 278],
  [140, 266],
  [110, 246],
  [95, 224],
];

/** Le contour complet de la langue : le dessus (sept points) et le plancher, qui suit la mâchoire. */
export function contourLangue(l: Langue7, machoire: number): string {
  const plancher: Pt[] = PLANCHER.map(([x, y]) => [x, y + descente(x, machoire)] as Pt);
  // La pointe et l'avant suivent aussi la mâchoire quand la langue est au repos en bas.
  return courbe([...l, ...plancher], true);
}

/** Le chemin de l'air dans la bouche : de la glotte aux lèvres, à mi-chemin entre la langue et le palais. */
export function cheminBouche(l: Langue7, voile: number): Pt[] {
  const v = VOILE_LEVE.map((p, i) => lerpPt(p, VOILE_BAISSE[i], voile));
  const haut: Pt[] = [PALAIS[1], PALAIS[2], PALAIS[3], PALAIS[5], v[1]];
  const milieu = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return [
    [GLOTTE[0], GLOTTE[1] - 4],
    [266, 300],
    milieu(l[6], [276, 252]),
    milieu(l[5], [274, 210]),
    milieu(l[4], haut[4]),
    milieu(l[3], haut[3]),
    milieu(l[2], haut[2]),
    milieu(l[1], haut[1]),
    milieu(l[0], [80, 170]),
    [60, 178],
    [22, 178],
  ];
}

/** Le chemin de l'air par le nez. */
export const CHEMIN_NEZ: Pt[] = [
  [GLOTTE[0], GLOTTE[1] - 4],
  [266, 300],
  [270, 240],
  [266, 170],
  [258, 124],
  [230, 102],
  [180, 98],
  [120, 100],
  [74, 110],
  [52, 120],
  [24, 126],
];

/** Un point à la fraction f (0 à 1) d'une ligne brisée. */
export function pointSur(ligne: Pt[], f: number): Pt {
  const longueurs = ligne.slice(1).map((p, i) => Math.hypot(p[0] - ligne[i][0], p[1] - ligne[i][1]));
  const total = longueurs.reduce((s, x) => s + x, 0);
  let reste = Math.max(0, Math.min(1, f)) * total;
  for (let i = 0; i < longueurs.length; i++) {
    if (reste <= longueurs[i]) return lerpPt(ligne[i], ligne[i + 1], longueurs[i] ? reste / longueurs[i] : 0);
    reste -= longueurs[i];
  }
  return ligne[ligne.length - 1];
}

/** La fraction d'une ligne brisée la plus proche d'un point (pour savoir où l'air s'arrête). */
export function fractionPres(ligne: Pt[], cible: Pt): number {
  let meilleure = 0;
  let distance = Infinity;
  for (let k = 0; k <= 200; k++) {
    const p = pointSur(ligne, k / 200);
    const d = Math.hypot(p[0] - cible[0], p[1] - cible[1]);
    if (d < distance) {
      distance = d;
      meilleure = k / 200;
    }
  }
  return meilleure;
}
