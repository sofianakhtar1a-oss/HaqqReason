import type { IdLettre } from "../alphabet";

/*
 * Pour chaque lettre, une leçon vidéo par un professeur : la série « Lettres et sons arabes »
 * (الحروف والأصوات العربية) d'Al Jazeera Learning Arabic, expliquée en français. On renvoie vers leur
 * page (droits réservés : rien n'est copié). Elle sert de référence humaine à l'élève, et à qui
 * enregistre l'alphabet dans le studio. Liste relevée le 4 décembre 2026 sur
 * https://learning.aljazeera.net/fr/lessons/level/introductory
 */

const BASE = "https://learning.aljazeera.net/fr/";
const SERIE = "%D8%A7%D9%84%D8%AD%D8%B1%D9%88%D9%81-%D9%88%D8%A7%D9%84%D8%A3%D8%B5%D9%88%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9";

export const SOURCE_LECONS = {
  nom: "Al Jazeera Learning Arabic, série « Lettres et sons arabes »",
  lien: `${BASE}lessons/level/introductory`,
  droits: "Droits réservés : leçons consultées sur leur site, rien n'est copié.",
};

/** Le numéro de la leçon dans la série, et l'adresse de sa page. */
export const LECONS_VIDEO: Record<IdLettre, { n: number; url: string }> = {
  alif: { n: 1, url: `${BASE}generallanguage/%D8%A7%D9%84%D8%A3%D9%84%D9%81-%D9%88%D8%A7%D9%84%D9%87%D9%85%D8%B2%D8%A9` },
  hamza: { n: 1, url: `${BASE}generallanguage/%D8%A7%D9%84%D8%A3%D9%84%D9%81-%D9%88%D8%A7%D9%84%D9%87%D9%85%D8%B2%D8%A9` },
  ba: { n: 2, url: `${BASE}languageofmedia/%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%A8%D8%A7%D8%A1` },
  ta: { n: 3, url: `${BASE}generallanguage/%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%AA%D8%A7%D8%A1` },
  tha: { n: 4, url: `${BASE}generallanguage/%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%AB%D8%A7%D8%A1` },
  jim: { n: 5, url: `${BASE}generallanguage/${SERIE}-5-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%AC%D9%8A%D9%85` },
  hha: { n: 6, url: `${BASE}generallanguage/${SERIE}-7-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%AD%D8%A7%D8%A1` },
  kha: { n: 7, url: `${BASE}generallanguage/${SERIE}-7-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%AE%D8%A7%D8%A1` },
  dal: { n: 8, url: `${BASE}generallanguage/%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%AF%D8%A7%D9%84` },
  dhal: { n: 9, url: `${BASE}generallanguage/%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B0%D8%A7%D9%84` },
  ra: { n: 10, url: `${BASE}generallanguage/${SERIE}-11-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B1%D8%A7%D8%A1` },
  zay: { n: 11, url: `${BASE}generallanguage/${SERIE}-12-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B2%D8%A7%D9%8A` },
  sin: { n: 12, url: `${BASE}generallanguage/${SERIE}-13-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B3%D9%8A%D9%86` },
  shin: { n: 13, url: `${BASE}generallanguage/${SERIE}-14-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B4%D9%8A%D9%86` },
  sad: { n: 14, url: `${BASE}generallanguage/${SERIE}-14-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B5%D8%A7%D8%AF` },
  dad: { n: 15, url: `${BASE}generallanguage/${SERIE}-15-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B6%D8%A7%D8%AF` },
  tta: { n: 16, url: `${BASE}generallanguage/${SERIE}-16-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B7%D8%A7%D8%A1` },
  dha: { n: 17, url: `${BASE}generallanguage/${SERIE}-17-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B8%D8%A7%D8%A1` },
  ayn: { n: 18, url: `${BASE}generallanguage/${SERIE}-16-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%B9%D9%8A%D9%86` },
  ghayn: { n: 19, url: `${BASE}generallanguage/%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D8%BA%D9%8A%D9%86` },
  fa: { n: 20, url: `${BASE}generallanguage/${SERIE}-20-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%81%D8%A7%D8%A1` },
  qaf: { n: 21, url: `${BASE}generallanguage/%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%82%D8%A7%D9%81` },
  kaf: { n: 22, url: `${BASE}generallanguage/${SERIE}-21-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%83%D8%A7%D9%81` },
  lam: { n: 23, url: `${BASE}generallanguage/${SERIE}-23-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%84%D8%A7%D9%85` },
  mim: { n: 24, url: `${BASE}generallanguage/${SERIE}-24-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%85%D9%8A%D9%85` },
  nun: { n: 25, url: `${BASE}generallanguage/${SERIE}-25-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%86%D9%88%D9%86` },
  ha: { n: 26, url: `${BASE}generallanguage/${SERIE}-26-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%87%D8%A7%D8%A1` },
  waw: { n: 27, url: `${BASE}generallanguage/${SERIE}-27-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%88%D8%A7%D9%88` },
  ya: { n: 28, url: `${BASE}generallanguage/${SERIE}-28-%D8%AD%D8%B1%D9%81-%D8%A7%D9%84%D9%8A%D8%A7%D8%A1` },
};
