import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { DicteeNumerotee } from "./dictees";
import { ficheHistoire, type Histoire } from "./histoires/catalogue";
import { NIVEAUX, type Niveau } from "./types";

/*
 * Le texte des histoires et des dictées, rangé hors du dossier public (donnees/langues/) : il ne
 * quitte le serveur qu'après vérification des droits (certaines parties sont réservées à Premium).
 * Les fichiers ne changent qu'à chaque mise en ligne : ils sont gardés en mémoire une fois lus.
 */

const DOSSIER = path.join(process.cwd(), "donnees", "langues");
const ID = /^[a-z0-9-]{1,80}$/;
const memoire = new Map<string, Promise<unknown>>();

function lire<T>(fichier: string): Promise<T> {
  let p = memoire.get(fichier) as Promise<T> | undefined;
  if (!p) {
    p = readFile(fichier, "utf8").then((t) => JSON.parse(t) as T);
    p.catch(() => memoire.delete(fichier));
    memoire.set(fichier, p);
  }
  return p;
}

export function estNiveau(n: unknown): n is Niveau {
  return typeof n === "string" && (NIVEAUX as readonly string[]).includes(n);
}

/** La partie Premium dont relève une histoire, selon son niveau. */
export function fonctionHistoire(niveau: Niveau): string {
  return niveau.startsWith("A") ? "truchement.histoires-a" : niveau.startsWith("B") ? "truchement.histoires-b" : "truchement.histoires-c";
}

/** Une histoire du catalogue, anglais ou arabe (jamais un autre fichier : l'identifiant doit y figurer). */
export async function lireHistoire(id: string): Promise<{ histoire: Histoire; niveau: Niveau } | null> {
  if (!ID.test(id)) return null;
  const fiche = ficheHistoire(id);
  if (!fiche) return null;
  try {
    // Les histoires de l'arabe (« ar-… ») ont leur dossier.
    const dossier = fiche.id.startsWith("ar-") ? path.join(DOSSIER, "arabe", "histoires") : path.join(DOSSIER, "histoires");
    return { histoire: await lire<Histoire>(path.join(dossier, `${fiche.id}.json`)), niveau: fiche.niveau };
  } catch {
    return null;
  }
}

/**
 * Les dictées numérotées d'un niveau, dans une langue (l'anglais par défaut ; l'arabe a son dossier),
 * courtes (20 par niveau) ou longues (10 par niveau, un texte suivi de 15 phrases, dans « longues/ »).
 */
export async function lireDictees(niveau: Niveau, langue: "en" | "ar" = "en", longues = false): Promise<DicteeNumerotee[]> {
  if (!estNiveau(niveau)) return [];
  try {
    const l = await lire<unknown>(path.join(DOSSIER, ...(langue === "ar" ? ["arabe", "dictees"] : ["dictees"]), ...(longues ? ["longues"] : []), `${niveau}.json`));
    return Array.isArray(l) ? (l as DicteeNumerotee[]) : [];
  } catch {
    return [];
  }
}

/** La langue demandée par une adresse (?langue=ar), l'anglais sinon. */
export const langueDemandee = (url: string): "en" | "ar" => (new URL(url).searchParams.get("langue") === "ar" ? "ar" : "en");
/** La série demandée par une adresse : les dictées longues (?serie=longues), les courtes sinon. */
export const longuesDemandees = (url: string): boolean => new URL(url).searchParams.get("serie") === "longues";
