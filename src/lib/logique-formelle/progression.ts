"use client";

import { useSyncExternalStore } from "react";
import { tiroir } from "@/lib/client/compte";
import { noter } from "@/lib/client/synchro/journal";

/*
 * La progression de l'espace « Logique » : écrite sur l'appareil, recopiée sur le compte quand on est connecté
 * (magasin « logique », clé par clé), et fusionnée en gardant le meilleur des deux appareils.
 *
 *   • Chaque exercice : réussi ou non, le nombre d'essais, le jour du dernier passage.
 *   • Chaque chapitre : le jour où il a été lu jusqu'au bout.
 *   • Le profil : les points, la série de jours, l'objectif du jour.
 *   • Le carnet d'erreurs : les exercices manqués, à refaire.
 *
 * Les points : 10 par niveau de difficulté pour la première réussite d'un exercice (sans aide), la moitié
 * si la solution a été regardée avant ; 2 points pour une réussite déjà acquise ; 5 points par chapitre lu.
 */

/** [réussi (0/1), essais, jour du dernier passage (jours depuis 1970), aide vue (0/1)] */
export type ResultatExercice = [number, number, number, number];

export type ProfilLogique = {
  points: number;
  jours: number;
  dernierJour: string;
  objectif: number;
  jourObjectif: string;
  faits: number;
  /** Heure de la dernière modification (pour la fusion). */
  q: number;
};

export type EtatLogique = {
  exercices: Record<string, ResultatExercice>;
  lus: Record<string, number>;
  profil: ProfilLogique;
  erreurs: { k: string; j: number }[];
};

const NOM = "haqqreason-logique";
const cle = () => tiroir(NOM);
const profilVide = (): ProfilLogique => ({ points: 0, jours: 0, dernierJour: "", objectif: 10, jourObjectif: "", faits: 0, q: 0 });
const vide = (): EtatLogique => ({ exercices: {}, lus: {}, profil: profilVide(), erreurs: [] });

let etat: EtatLogique | null = null;
const abonnes = new Set<() => void>();

function lire(): EtatLogique {
  if (etat) return etat;
  try {
    const brut = JSON.parse(localStorage.getItem(cle()) ?? "null") as Partial<EtatLogique> | null;
    etat =
      brut && typeof brut === "object"
        ? {
            exercices: brut.exercices && typeof brut.exercices === "object" ? brut.exercices : {},
            lus: brut.lus && typeof brut.lus === "object" ? brut.lus : {},
            profil: { ...profilVide(), ...(brut.profil ?? {}) },
            erreurs: Array.isArray(brut.erreurs) ? brut.erreurs : [],
          }
        : vide();
  } catch {
    etat = vide();
  }
  return etat;
}

let tempo: ReturnType<typeof setTimeout> | null = null;
function ecrire(e: EtatLogique) {
  etat = e;
  if (tempo) clearTimeout(tempo);
  tempo = setTimeout(() => {
    tempo = null;
    try {
      localStorage.setItem(cle(), JSON.stringify(etat));
    } catch {
      // Navigation privée ou disque plein : la progression vit le temps de la visite.
    }
  }, 200);
  abonnes.forEach((f) => f());
}

const SERVEUR = vide();
export function useLogique(): EtatLogique {
  return useSyncExternalStore(
    (f) => {
      abonnes.add(f);
      const surStockage = (ev: StorageEvent) => {
        if (ev.key === cle()) {
          etat = null;
          f();
        }
      };
      window.addEventListener("storage", surStockage);
      return () => {
        abonnes.delete(f);
        window.removeEventListener("storage", surStockage);
      };
    },
    lire,
    () => SERVEUR,
  );
}

/* ---------- Le temps ---------- */

export const aujourdhui = () => Math.floor(Date.now() / 86_400_000);
export function jourDeParis(d = new Date()): string {
  try {
    return new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  } catch {
    return d.toISOString().slice(0, 10);
  }
}
const veille = (jour: string) => jourDeParis(new Date(Date.parse(`${jour}T12:00:00Z`) - 86_400_000));

/* ---------- Clés ---------- */

export const cleExercice = (logique: string, chapitre: string, exercice: string) => `${logique}/${chapitre}/${exercice}`;
export const cleChapitre = (logique: string, chapitre: string) => `${logique}/${chapitre}`;

/* ---------- Lire ---------- */

export const reussi = (e: EtatLogique, k: string) => (e.exercices[k]?.[0] ?? 0) === 1;
export const lu = (e: EtatLogique, k: string) => Boolean(e.lus[k]);

/** Combien d'exercices réussis parmi ceux d'un chapitre. */
export function reussisDans(e: EtatLogique, logique: string, chapitre: string, ids: string[]): number {
  return ids.filter((id) => reussi(e, cleExercice(logique, chapitre, id))).length;
}

/** Combien d'exercices réussis dans une logique (toutes les clés qui commencent par son nom). */
export function reussisLogique(e: EtatLogique, logique: string): number {
  const prefixe = `${logique}/`;
  return Object.entries(e.exercices).filter(([k, r]) => k.startsWith(prefixe) && r[0] === 1).length;
}

/* ---------- Écrire ---------- */

function avancerSerie(p: ProfilLogique): ProfilLogique {
  const jour = jourDeParis();
  const faits = p.jourObjectif === jour ? p.faits + 1 : 1;
  const suite: ProfilLogique = { ...p, jourObjectif: jour, faits };
  if (faits === p.objectif && suite.dernierJour !== jour) {
    suite.jours = suite.dernierJour === veille(jour) ? suite.jours + 1 : 1;
    suite.dernierJour = jour;
  }
  return suite;
}

/**
 * Enregistre une réponse. Renvoie les points gagnés.
 * `aide` : la solution avait été regardée avant cette réponse.
 */
export function enregistrerReponse(k: string, juste: boolean, niveau: number, aide = false): number {
  const e = lire();
  const avant = e.exercices[k] ?? ([0, 0, 0, 0] as ResultatExercice);
  const jour = aujourdhui();
  const dejaReussi = avant[0] === 1;
  const vuAide = aide || avant[3] === 1;
  let points = 0;
  if (juste) points = dejaReussi ? 2 : vuAide ? 5 * niveau : 10 * niveau;
  const nouveau: ResultatExercice = [juste || dejaReussi ? 1 : 0, avant[1] + 1, jour, vuAide ? 1 : 0];
  const erreurs = juste ? e.erreurs.filter((x) => x.k !== k) : [{ k, j: jour }, ...e.erreurs.filter((x) => x.k !== k)].slice(0, 200);
  const profil = juste ? avancerSerie({ ...e.profil, points: e.profil.points + points, q: Date.now() }) : { ...e.profil, q: Date.now() };
  ecrire({ ...e, exercices: { ...e.exercices, [k]: nouveau }, erreurs, profil });
  void noter("logique", `ex:${k}`);
  void noter("logique", "profil");
  void noter("logique", "erreurs");
  return points;
}

/** La solution d'un exercice a été montrée (la réussite qui suit rapporte moins). */
export function noterAide(k: string) {
  const e = lire();
  const avant = e.exercices[k] ?? ([0, 0, 0, 0] as ResultatExercice);
  if (avant[3] === 1) return;
  ecrire({ ...e, exercices: { ...e.exercices, [k]: [avant[0], avant[1], avant[2], 1] } });
  void noter("logique", `ex:${k}`);
}

/** Un chapitre lu jusqu'au bout : 5 points, une seule fois. */
export function marquerLu(k: string) {
  const e = lire();
  if (e.lus[k]) return;
  ecrire({ ...e, lus: { ...e.lus, [k]: aujourdhui() }, profil: { ...e.profil, points: e.profil.points + 5, q: Date.now() } });
  void noter("logique", `lu:${k}`);
  void noter("logique", "profil");
}

export function reglerObjectif(objectif: number) {
  const e = lire();
  ecrire({ ...e, profil: { ...e.profil, objectif, q: Date.now() } });
  void noter("logique", "profil");
}

/* ---------- La synchronisation (adaptateur du magasin « logique ») ---------- */

export function clesLocales(): { c: string; q?: number }[] {
  const e = lire();
  return [
    { c: "profil", q: e.profil.q || undefined },
    ...Object.keys(e.exercices).map((k) => ({ c: `ex:${k}` })),
    ...Object.keys(e.lus).map((k) => ({ c: `lu:${k}` })),
    ...(e.erreurs.length ? [{ c: "erreurs" }] : []),
  ];
}

export function valeurLocale(c: string): unknown {
  const e = lire();
  if (c === "profil") return e.profil;
  if (c.startsWith("ex:")) return e.exercices[c.slice(3)];
  if (c.startsWith("lu:")) return e.lus[c.slice(3)];
  if (c === "erreurs") return e.erreurs;
  return undefined;
}

const nombre = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);

/** Range ce qui vient du compte en gardant le meilleur ; vrai si l'appareil avait mieux (à renvoyer). */
export function rangerValeur(c: string, v: unknown): boolean {
  const e = lire();
  if (c === "profil") {
    const p = (v ?? {}) as Partial<ProfilLogique>;
    const a = e.profil;
    const recent = nombre(p.q) > a.q;
    const profil: ProfilLogique = {
      points: Math.max(a.points, nombre(p.points)),
      jours: (p.dernierJour ?? "") > a.dernierJour ? nombre(p.jours) : a.jours,
      dernierJour: (p.dernierJour ?? "") > a.dernierJour ? String(p.dernierJour) : a.dernierJour,
      objectif: recent && [5, 10, 20].includes(nombre(p.objectif)) ? nombre(p.objectif) : a.objectif,
      jourObjectif: (p.jourObjectif ?? "") > a.jourObjectif ? String(p.jourObjectif) : a.jourObjectif,
      faits: (p.jourObjectif ?? "") > a.jourObjectif ? nombre(p.faits) : (p.jourObjectif ?? "") === a.jourObjectif ? Math.max(a.faits, nombre(p.faits)) : a.faits,
      q: Math.max(a.q, nombre(p.q)),
    };
    ecrire({ ...e, profil });
    return profil.points !== nombre(p.points) || profil.jours !== nombre(p.jours);
  }
  if (c.startsWith("ex:")) {
    const k = c.slice(3);
    const venu = Array.isArray(v) && v.length === 4 ? (v.map(nombre) as ResultatExercice) : null;
    if (!venu) return false;
    const ici = e.exercices[k];
    const fusion: ResultatExercice = ici ? [Math.max(ici[0], venu[0]), Math.max(ici[1], venu[1]), Math.max(ici[2], venu[2]), Math.max(ici[3], venu[3])] : venu;
    ecrire({ ...e, exercices: { ...e.exercices, [k]: fusion } });
    return Boolean(ici) && fusion.some((x, i) => x !== venu[i]);
  }
  if (c.startsWith("lu:")) {
    const k = c.slice(3);
    const j = nombre(v);
    if (!j) return false;
    if (!e.lus[k]) ecrire({ ...e, lus: { ...e.lus, [k]: j } });
    return false;
  }
  if (c === "erreurs") {
    const venues = Array.isArray(v) ? (v as { k: string; j: number }[]).filter((x) => x && typeof x.k === "string") : [];
    const union = [...e.erreurs];
    for (const x of venues) if (!union.some((y) => y.k === x.k) && !reussi(e, x.k)) union.push({ k: x.k, j: nombre(x.j) });
    ecrire({ ...e, erreurs: union.slice(0, 200) });
    return union.length > venues.length;
  }
  return false;
}

export function effacerValeur(c: string) {
  const e = lire();
  if (c.startsWith("ex:")) {
    const exercices = { ...e.exercices };
    delete exercices[c.slice(3)];
    ecrire({ ...e, exercices });
  } else if (c.startsWith("lu:")) {
    const lus = { ...e.lus };
    delete lus[c.slice(3)];
    ecrire({ ...e, lus });
  } else if (c === "erreurs") ecrire({ ...e, erreurs: [] });
}
