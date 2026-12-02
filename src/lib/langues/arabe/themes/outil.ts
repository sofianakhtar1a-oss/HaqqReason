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
