"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { tiroir } from "@/lib/client/compte";
import { cleSonPont, type BanquePont, type ElementPont, type SonsPont } from "@/lib/langues/arabe/coran/pont";
import type { SonJouable } from "@/lib/langues/arabe/sons/registre";
import { basmalaAvant, type IdRecitateur, RECITATEURS, urlVerset } from "@/lib/langues/arabe/coran/recitation";
import { lireVerset, prononcer } from "@/lib/langues/arabe/tajwid/moteur";

/*
 * Ce dont le pont vers le Coran a besoin dans le navigateur : la banque des paliers et le texte (chargés
 * à la demande, une fois), la lecture de chaque mot d'un verset, le récitateur, le chronomètre de
 * fluidité et le miroir (s'enregistrer pour se réécouter ; rien ne quitte l'appareil).
 */

/* ---------- La banque des paliers ---------- */

let banqueEnCache: BanquePont | null = null;
let banqueEnRoute: Promise<BanquePont> | null = null;
export function chargerBanquePont(): Promise<BanquePont> {
  banqueEnRoute ??= import("@/lib/langues/arabe/coran/pont.json").then((m) => (banqueEnCache = m.default as unknown as BanquePont));
  return banqueEnRoute;
}
export function useBanquePont(): BanquePont | null {
  const [b, setB] = useState<BanquePont | null>(banqueEnCache);
  useEffect(() => {
    if (banqueEnCache) return;
    let vivant = true;
    void chargerBanquePont().then((x) => {
      if (vivant) setB(x);
    });
    return () => {
      vivant = false;
    };
  }, []);
  return b;
}

/* ---------- Les mots et les passages dits par al-Ḥuṣarī ---------- */

let sonsEnCache: SonsPont | null = null;
let sonsEnRoute: Promise<SonsPont> | null = null;
/** Les passages du récitateur pour les éléments du pont (chargés une fois, à la demande). */
export function useSonsPont(): SonsPont | null {
  const [s, setS] = useState<SonsPont | null>(sonsEnCache);
  useEffect(() => {
    if (sonsEnCache) return;
    let vivant = true;
    sonsEnRoute ??= import("@/lib/langues/arabe/coran/sons-pont.json").then((m) => (sonsEnCache = m.default as unknown as SonsPont));
    void sonsEnRoute.then((x) => {
      if (vivant) setS(x);
    });
    return () => {
      vivant = false;
    };
  }, []);
  return s;
}

/** Le son d'un élément du pont, s'il a un passage propre chez le récitateur : le fichier du verset, découpé. */
export function sonDuPont(sons: SonsPont | null, palier: string, el: Pick<ElementPont, "t" | "s" | "v" | "d" | "a">): { son: SonJouable; lu: string } | null {
  const x = sons?.sons[cleSonPont(palier, el)];
  if (!x) return null;
  return { son: { src: urlVerset("husary-muallim", x[0], x[1]), debut: x[2] / 1000, fin: x[3] / 1000 }, lu: x[4] };
}

/* ---------- Le texte, par juzʾ ---------- */

/** Un verset : sourate, verset, texte (tel qu'il est écrit), signes d'arrêt [après le mot n, signe]. */
export type VersetTexte = { s: number; v: number; t: string; w: [number, string][] };
type FichierJuz = { juz: number; versets: [number, number, string, [number, string][]?][] };

const juzEnCache = new Map<number, Promise<Map<string, VersetTexte>>>();
function chargerJuz(j: number): Promise<Map<string, VersetTexte>> {
  let p = juzEnCache.get(j);
  if (!p) {
    p = fetch(`/coran/v1/juz-${String(j).padStart(2, "0")}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<FichierJuz>;
      })
      .then((f) => new Map(f.versets.map(([s, v, t, w]) => [`${s}:${v}`, { s, v, t, w: w ?? [] }])));
    // Un échec (hors ligne) ne reste pas en cache : on pourra réessayer.
    p.catch(() => juzEnCache.delete(j));
    juzEnCache.set(j, p);
  }
  return p;
}

/** Les versets demandés (dans l'ordre), quand les juzʾ qui les contiennent sont arrivés. */
export function useVersets(refs: { s: number; v: number }[], juzs: number[]): { versets: VersetTexte[] | null; erreur: boolean; reessayer: () => void } {
  // Les versets et les juzʾ, résumés en une clé : « 30|78:1,78:2 ».
  const cle = juzs.join(",") + "|" + refs.map((r) => `${r.s}:${r.v}`).join(",");
  const [etat, setEtat] = useState<{ cle: string; versets: VersetTexte[] | null; erreur: boolean }>({ cle, versets: null, erreur: false });
  const [essai, setEssai] = useState(0);
  useEffect(() => {
    let vivant = true;
    const [j, r] = cle.split("|");
    const listeJuz = j ? j.split(",").map(Number) : [];
    const listeRefs = r ? r.split(",") : [];
    Promise.all(listeJuz.map(chargerJuz))
      .then((cartes) => {
        const tout = new Map<string, VersetTexte>();
        for (const c of cartes) for (const [k, x] of c) tout.set(k, x);
        const liste = listeRefs.map((k) => tout.get(k)).filter((x): x is VersetTexte => !!x);
        if (vivant) setEtat({ cle, versets: liste, erreur: false });
      })
      .catch(() => {
        if (vivant) setEtat({ cle, versets: null, erreur: true });
      });
    return () => {
      vivant = false;
    };
  }, [cle, essai]);
  const reessayer = useCallback(() => setEssai((x) => x + 1), []);
  return etat.cle === cle ? { versets: etat.versets, erreur: etat.erreur, reessayer } : { versets: null, erreur: false, reessayer };
}

/* ---------- La lecture de chaque mot ---------- */

/** La lecture de chaque mot d'un verset, lu d'une traite et arrêté à sa fin (alignée sur les mots). */
export function lecturesDesMots(s: number, v: number, texte: string): string[] | null {
  const vs = lireVerset(s, v, texte);
  const jetons = prononcer(vs, 0, vs.mots.length - 1, "arret").split(" ");
  // La sakta (« – ») se rattache au mot d'avant.
  const mots: string[] = [];
  for (const j of jetons) {
    if (j === "–" && mots.length) mots[mots.length - 1] += " –";
    else mots.push(j);
  }
  return mots.length === vs.mots.length ? mots : null;
}

/** Une translittération coupée en syllabes : « wal·mus·taḍ·ʿa·fī·na ». */
export function syllabesLatines(t: string): string {
  const VOYELLE = /^(?:[aiuāīūē])$/;
  const unites = t.replace(/-/g, "").match(/th|dh|kh|sh|gh|[aiuāīūē]|[^\saiuāīūē]/g) ?? [];
  const syllabes: string[] = [];
  let courante = "";
  for (let k = 0; k < unites.length; k++) {
    const u = unites[k];
    const voyelle = VOYELLE.test(u);
    // Une consonne suivie d'une voyelle ouvre une syllabe.
    if (!voyelle && VOYELLE.test(unites[k + 1] ?? "") && courante && /[aiuāīūē]/.test(courante)) {
      syllabes.push(courante);
      courante = "";
    }
    courante += u;
  }
  if (courante) syllabes.push(courante);
  return syllabes.join("·");
}

/* ---------- Les réglages de l'appareil (par compte) ---------- */

function magasin<T>(nom: string, vide: T) {
  let valeur: T | null = null;
  const abonnes = new Set<() => void>();
  const lire = (): T => {
    if (valeur !== null) return valeur;
    try {
      valeur = (JSON.parse(localStorage.getItem(tiroir(nom)) ?? "null") as T | null) ?? vide;
    } catch {
      valeur = vide;
    }
    return valeur;
  };
  const ecrire = (v: T) => {
    valeur = v;
    try {
      localStorage.setItem(tiroir(nom), JSON.stringify(v));
    } catch {
      // Navigation privée : le réglage vit le temps de la visite.
    }
    abonnes.forEach((f) => f());
  };
  const abonner = (f: () => void) => {
    abonnes.add(f);
    return () => abonnes.delete(f);
  };
  return { lire, ecrire, abonner, vide };
}

const RECITATEUR = magasin<IdRecitateur>("haqqreason-coran-recitateur", "husary-muallim");
export function useRecitateur(): [IdRecitateur, (r: IdRecitateur) => void] {
  const r = useSyncExternalStore(RECITATEUR.abonner, RECITATEUR.lire, () => RECITATEUR.vide);
  return [RECITATEURS.some((x) => x.id === r) ? r : "husary-muallim", RECITATEUR.ecrire];
}

/** Les records de fluidité : mots lus par minute, par palier ou par page. */
type Records = Record<string, { meilleur: number; dernier: number; essais: number }>;
const FLUIDITE = magasin<Records>("haqqreason-coran-fluidite", {});
export function useFluidite() {
  const records = useSyncExternalStore(FLUIDITE.abonner, FLUIDITE.lire, () => FLUIDITE.vide);
  const noter = useCallback((cle: string, mots: number, secondes: number) => {
    const parMinute = Math.round((mots / Math.max(1, secondes)) * 60);
    const avant = FLUIDITE.lire()[cle];
    FLUIDITE.ecrire({ ...FLUIDITE.lire(), [cle]: { meilleur: Math.max(avant?.meilleur ?? 0, parMinute), dernier: parMinute, essais: (avant?.essais ?? 0) + 1 } });
    return { parMinute, record: !avant || parMinute > avant.meilleur };
  }, []);
  return { records, noter };
}

/* ---------- Le récitateur ---------- */

type Piste = { s: number; v: number; basmala?: boolean };

/**
 * Le récitateur : il lit une suite de versets, l'un après l'autre (la basmala d'abord, au début d'une
 * sourate). `joue` dit quel verset s'entend (v = 0 pendant la basmala).
 */
export function useRecitation() {
  const [recitateur, choisirRecitateur] = useRecitateur();
  const audio = useRef<HTMLAudioElement | null>(null);
  const file = useRef<Piste[]>([]);
  const [joue, setJoue] = useState<{ s: number; v: number } | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const rec = useRef(recitateur);
  useEffect(() => {
    rec.current = recitateur;
  }, [recitateur]);

  const arreter = useCallback(() => {
    file.current = [];
    audio.current?.pause();
    setJoue(null);
  }, []);

  const lancer = useCallback(() => {
    const a = audio.current;
    const p = file.current[0];
    if (!a || !p) {
      setJoue(null);
      return;
    }
    a.src = p.basmala ? urlVerset(rec.current, 1, 1) : urlVerset(rec.current, p.s, p.v);
    setJoue({ s: p.s, v: p.basmala ? 0 : p.v });
    a.play().catch(() => {
      setErreur("Le récitateur ne démarre pas : vérifie ta connexion, ou touche à nouveau « Écouter ».");
      setJoue(null);
    });
  }, []);

  const jouer = useCallback(
    (refs: { s: number; v: number }[]) => {
      if (!audio.current) {
        audio.current = new Audio();
        audio.current.preload = "auto";
        audio.current.addEventListener("ended", () => {
          file.current = file.current.slice(1);
          lancer();
        });
        audio.current.addEventListener("error", () => {
          if (!file.current.length) return;
          setErreur("Ce verset ne se charge pas : vérifie ta connexion, ou choisis un autre récitateur.");
          file.current = [];
          setJoue(null);
        });
      }
      setErreur(null);
      file.current = refs.flatMap((r) => (basmalaAvant(r.s, r.v) ? [{ ...r, basmala: true }, r] : [r]));
      lancer();
    },
    [lancer],
  );

  useEffect(
    () => () => {
      file.current = [];
      audio.current?.pause();
      audio.current = null;
    },
    [],
  );
  return { joue, erreur, jouer, arreter, recitateur, choisirRecitateur };
}

/* ---------- Le miroir ---------- */

export type EtatMiroir = "pret" | "enregistre" | "fini" | "refuse" | "indisponible";

/** S'enregistrer en lisant, puis se réécouter. Le son reste dans le navigateur. */
export function useMiroir() {
  const [etat, setEtat] = useState<EtatMiroir>("pret");
  const [url, setUrl] = useState<string | null>(null);
  const enregistreur = useRef<MediaRecorder | null>(null);
  const flux = useRef<MediaStream | null>(null);

  const liberer = useCallback(() => {
    flux.current?.getTracks().forEach((t) => t.stop());
    flux.current = null;
  }, []);

  const commencer = useCallback(async () => {
    if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setEtat("indisponible");
      return;
    }
    try {
      const f = await navigator.mediaDevices.getUserMedia({ audio: true });
      flux.current = f;
      const morceaux: Blob[] = [];
      const r = new MediaRecorder(f);
      r.ondataavailable = (e) => {
        if (e.data.size) morceaux.push(e.data);
      };
      r.onstop = () => {
        liberer();
        const blob = new Blob(morceaux, { type: r.mimeType || "audio/webm" });
        setUrl(URL.createObjectURL(blob));
        setEtat("fini");
      };
      enregistreur.current = r;
      r.start();
      setEtat("enregistre");
    } catch {
      liberer();
      setEtat("refuse");
    }
  }, [liberer]);

  const finir = useCallback(() => {
    if (enregistreur.current?.state === "recording") enregistreur.current.stop();
  }, []);

  const effacer = useCallback(() => {
    setUrl(null);
    setEtat("pret");
  }, []);

  useEffect(
    () => () => {
      if (enregistreur.current?.state === "recording") enregistreur.current.stop();
      liberer();
    },
    [liberer],
  );
  // L'ancien enregistrement s'efface de la mémoire quand un nouveau le remplace (ou quand on part).
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );

  return { etat, url, commencer, finir, effacer };
}
