/*
 * Format compact des thèmes arabes : une ligne par mot, champs séparés par « | » :
 *   arabe (avec ses harakat) | français | nature | niveau | translittération | formes | exemple arabe | exemple français
 * Natures : n (nom), v (verbe), adj, adv, expr, prep, pron, conj, det.
 * Formes : nom → son pluriel ; verbe → son inaccompli (présent) et son nom d'action (masdar), séparés par « · » ;
 * adjectif → féminin · pluriel ; « - » s'il n'y a rien à dire.
 *
 * Le mot arabe va dans le champ « en » des entrées : partout dans le Truchement, « en » veut dire
 * « le mot dans la langue apprise ». Les identifiants commencent par « ar: » (progrès rangé à part).
 */
import { type Entree, type Nature, type Niveau, NIVEAUX, type Theme } from "../../types";
import { formeArabe } from "../ecriture";

const NATURES: Record<string, Nature> = { n: "nom", v: "verbe", adj: "adjectif", adv: "adverbe", expr: "expression", prep: "préposition", pron: "pronom", conj: "conjonction", det: "déterminant" };

/** L'identifiant d'un mot arabe : sa translittération simplifiée (stable, lisible dans une adresse). */
export function slugArabe(translit: string, ar: string): string {
  const s = translit
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[ʿʾ'’‘`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return s || formeArabe(ar);
}

export function themeAr(id: string, nom: string, description: string, icone: string, lignes: string): Theme {
  const entrees: Entree[] = lignes
    .trim()
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l, i) => {
      const [ar, fr, nature, niveau, translit, formes, exAr, exFr] = l.split("|").map((x) => x.trim());
      if (!exFr || !NATURES[nature] || !NIVEAUX.includes(niveau as Niveau)) throw new Error(`Thème arabe ${id}, ligne ${i + 1} mal formée : ${l}`);
      return {
        id: `ar:${id}:${slugArabe(translit, ar)}`,
        en: ar,
        fr,
        nature: NATURES[nature],
        niveau: niveau as Niveau,
        api: translit,
        exEn: exAr,
        exFr,
        ...(formes && formes !== "-" ? { formes } : {}),
      };
    });
  // Garde-fou : un mot ne figure qu'une fois dans un même thème.
  const vus = new Set<string>();
  for (const e of entrees) {
    if (vus.has(e.id)) throw new Error(`Thème arabe ${id} : « ${e.en} » (${e.api}) figure deux fois.`);
    vus.add(e.id);
  }
  return { id, nom, description, icone, entrees };
}

/** Ce que dit chaque tranche de la liste de fréquence, selon sa place. */
function descriptionBande(debut: number): string {
  if (debut < 700) return "Les mots les plus courants de l'arabe : on les rencontre dans presque chaque texte.";
  if (debut < 1500) return "Des mots très fréquents, de la vie de tous les jours comme de la presse.";
  if (debut < 2500) return "Les mots courants des livres, des journaux et des discours.";
  if (debut < 3400) return "Le vocabulaire d'un lecteur cultivé.";
  if (debut < 4100) return "Des mots moins fréquents, mais précieux pour bien comprendre.";
  return "Des mots plus rares, soutenus ou littéraires.";
}

/**
 * Les mots par fréquence, du plus courant au plus rare, en tranches de cent (« Les mots 1 à 100 »…).
 * Une ligne « =identifiant » reprend le mot d'un thème tel quel (l'élève garde ses progrès) ; les
 * autres lignes ont le format des thèmes. Un mot nouveau a l'identifiant « ar:frequence:<translittération> »
 * (un homographe y ajoute le premier mot de son sens français).
 */
export function bandesFrequence(lignes: string, existants: Map<string, Entree>, taille = 100): Theme[] {
  const entrees: Entree[] = [];
  const pris = new Set<string>();
  for (const brut of lignes.trim().split("\n")) {
    const l = brut.trim();
    if (!l) continue;
    if (l.startsWith("=")) {
      const e = existants.get(l.slice(1));
      if (e && !pris.has(e.id)) {
        entrees.push(e);
        pris.add(e.id);
      }
      continue;
    }
    const [ar, fr, nature, niveau, translit, formes, exAr, exFr] = l.split("|").map((x) => x.trim());
    if (!exFr || !NATURES[nature] || !NIVEAUX.includes(niveau as Niveau)) throw new Error(`Liste de fréquence : ligne mal formée : ${l}`);
    const base = `ar:frequence:${slugArabe(translit, ar)}`;
    let id = base;
    if (pris.has(id)) id = `${base}-${slugArabe(fr.split(/[ ,;(]/)[0] ?? "", "")}`;
    for (let k = 2; pris.has(id); k++) id = `${base}-${k}`;
    pris.add(id);
    entrees.push({ id, en: ar, fr, nature: NATURES[nature], niveau: niveau as Niveau, api: translit, exEn: exAr, exFr, ...(formes && formes !== "-" ? { formes } : {}) });
  }
  const bandes: Theme[] = [];
  for (let i = 0; i < entrees.length; i += taille) {
    const morceau = entrees.slice(i, i + taille);
    bandes.push({ id: `frequence-${bandes.length + 1}`, nom: `Les mots ${i + 1} à ${i + morceau.length}`, description: descriptionBande(i), icone: "Gauge", entrees: morceau });
  }
  return bandes;
}

/**
 * Un thème du vocabulaire unifié : chaque ligne commence par l'identifiant du mot (celui qu'il avait
 * déjà, pour garder les progrès des élèves), puis le format des thèmes :
 *   identifiant | arabe | français | nature | niveau | translittération | formes | exemple arabe | exemple français
 */
export function themeArUnifie(id: string, nom: string, description: string, icone: string, lignes: string): Theme {
  const entrees: Entree[] = lignes
    .trim()
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l, i) => {
      const [ident, ar, fr, nature, niveau, translit, formes, exAr, exFr] = l.split("|").map((x) => x.trim());
      if (!ident?.startsWith("ar:") || !exFr || !NATURES[nature] || !NIVEAUX.includes(niveau as Niveau)) throw new Error(`Thème arabe ${id}, ligne ${i + 1} mal formée : ${l}`);
      return { id: ident, en: ar, fr, nature: NATURES[nature], niveau: niveau as Niveau, api: translit, exEn: exAr, exFr, ...(formes && formes !== "-" ? { formes } : {}) };
    });
  const vus = new Set<string>();
  for (const e of entrees) {
    if (vus.has(e.id)) throw new Error(`Thème arabe ${id} : l'identifiant ${e.id} figure deux fois.`);
    vus.add(e.id);
  }
  return { id, nom, description, icone, entrees };
}
