/*
 * Côté navigateur : retrouver le vrai son d'un texte et le jouer.
 *
 * Tout se décide sans attendre : l'index et les tranches du registre sont chargés d'avance, et le son
 * part dans le geste même (iOS refuse un son lancé après une attente). Si le registre n'est pas encore
 * là, ou si le fichier ne se lit pas, la voix du téléphone prend le relais, et on le signale.
 */
import { CHEMINS, empreinteSon, trancheDe, type SonJouable, type Tranche } from "./registre";

type Etat = { base: string; v: number; tranches: Set<string>; n: number };

let etat: Etat | null = null;
let chargementIndex: Promise<Etat | null> | null = null;
const tranches = new Map<string, Tranche>();
const enCours = new Map<string, Promise<void>>();

/** Au-delà, on ne charge plus tout d'avance : chaque tranche vient quand un bouton qui en a besoin s'affiche. */
const TOUT_D_AVANCE = 4000;

function chargerTranche(e: Etat, t: string): Promise<void> {
  if (tranches.has(t) || !e.tranches.has(t)) return Promise.resolve();
  const deja = enCours.get(t);
  if (deja) return deja;
  const p = fetch(`${e.base}${CHEMINS.tranche(t)}?v=${e.v}`)
    .then((r) => (r.ok ? (r.json() as Promise<Tranche>) : null))
    .then((x) => {
      if (x) tranches.set(t, x);
    })
    .catch(() => undefined)
    .finally(() => enCours.delete(t));
  enCours.set(t, p);
  return p;
}

/** Charge l'index (une fois) et, tant que le registre est petit, toutes ses tranches. */
export function prechargerSons(): Promise<Etat | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (chargementIndex) return chargementIndex;
  chargementIndex = fetch("/api/langues/sons-arabe")
    .then((r) => (r.ok ? (r.json() as Promise<{ b: string; v: number; t: string[]; n: number }>) : null))
    .then(async (x) => {
      if (!x || !x.b) return null;
      etat = { base: x.b, v: x.v, tranches: new Set(x.t), n: x.n };
      if (x.n <= TOUT_D_AVANCE) await Promise.all(x.t.map((t) => chargerTranche(etat!, t)));
      return etat;
    })
    .catch(() => null);
  return chargementIndex;
}

/** Prépare le son d'un texte précis (un bouton « écouter » qui s'affiche). */
export function prechargerPour(dit: string): void {
  if (typeof window === "undefined") return;
  void prechargerSons().then((e) => {
    if (e) void chargerTranche(e, trancheDe(empreinteSon(dit)));
  });
}

/** Le son vérifié de ce texte, s'il est déjà connu ; sinon null (et on le prépare pour la prochaine fois). */
export function sonVerifie(dit: string): SonJouable | null {
  if (typeof window === "undefined") return null;
  if (!etat) {
    void prechargerSons();
    return null;
  }
  const e = empreinteSon(dit);
  const t = trancheDe(e);
  const tr = tranches.get(t);
  if (!tr) {
    void chargerTranche(etat, t);
    return null;
  }
  const x = tr[e];
  return x ? { src: `${etat.base}${x[0]}?v=${x[1]}` } : null;
}

/* ---------- Le lecteur ---------- */

let audio: HTMLAudioElement | null = null;
let arret: (() => void) | null = null;

function element(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio();
    audio.preload = "auto";
  }
  return audio;
}

/** Arrête le son en cours (et sa promesse se termine). */
export function arreterSon(): void {
  const a = audio;
  if (a && !a.paused) a.pause();
  arret?.();
}

/**
 * Joue un son (ou un passage d'un fichier plus long, au centième près). Résout vrai à la fin, faux si
 * le fichier n'a pas pu se lire : l'appelant passe alors à la voix du téléphone.
 */
export function jouerSon(son: SonJouable, options: { lent?: boolean; auDebut?: () => void } = {}): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  arreterSon();
  const a = element();
  return new Promise<boolean>((resolve) => {
    let fini = false;
    let image = 0;
    let garde = 0;
    const terminer = (ok: boolean) => {
      if (fini) return;
      fini = true;
      cancelAnimationFrame(image);
      clearTimeout(garde);
      a.removeEventListener("ended", surFin);
      a.removeEventListener("error", surErreur);
      a.removeEventListener("playing", surDebut);
      if (arret === stop) arret = null;
      resolve(ok);
    };
    const stop = () => terminer(true);
    const surFin = () => terminer(true);
    const surErreur = () => terminer(false);
    const surDebut = () => {
      options.auDebut?.();
      a.removeEventListener("playing", surDebut);
      if (son.fin !== undefined) {
        const fin = son.fin;
        const suivre = () => {
          if (fini) return;
          if (a.currentTime >= fin) {
            a.pause();
            terminer(true);
          } else image = requestAnimationFrame(suivre);
        };
        image = requestAnimationFrame(suivre);
      }
    };
    arret = stop;
    a.addEventListener("ended", surFin);
    a.addEventListener("error", surErreur);
    a.addEventListener("playing", surDebut);
    const adresse = new URL(son.src, window.location.href).href;
    if (a.src !== adresse) a.src = adresse;
    a.playbackRate = options.lent ? 0.75 : 1;
    try {
      a.currentTime = son.debut ?? 0;
    } catch {
      // Les métadonnées ne sont pas encore là : on repositionne dès qu'elles arrivent.
      a.addEventListener("loadedmetadata", () => {
        try {
          a.currentTime = son.debut ?? 0;
        } catch {
          /* le passage commencera au début */
        }
      }, { once: true });
    }
    // Garde-fou : un navigateur qui ne prévient jamais de la fin ne bloque pas la page.
    garde = window.setTimeout(() => terminer(true), 20_000);
    a.play().catch(() => terminer(false));
  });
}
