/*
 * Le serveur juge les réponses de la lecture et du tajwīd de l'arabe, avec ses propres données (jamais
 * celles du navigateur) : la banque d'exemples du tajwīd, les leçons, et la lecture des mots arabes.
 *   « ar:tajwid:<regle|temps|lourd|lunaire>:<n° de l'exemple> » : la réponse cliquée, comparée à la bonne ;
 *   « ar:tajwid:q:<leçon>:<n° de la question> » : une question écrite d'une leçon ;
 *   « ar:tajwid:lis:<n° de l'exemple> », « ar:tajwid:v:<sourate>:<verset> » : lu puis vérifié par l'élève ;
 *   « ar:lecture:<étape>:<mot arabe> » : la lecture choisie (ou le mot entendu, ou le mot construit),
 *   ou, pour « lis à voix haute », le résultat noté par l'élève ;
 *   « ar:lecture:seul-<2…5>:<mot arabe> » : « Lis tout seul », le résultat noté par l'élève ;
 *   « ar:lecture:syllabes:<syllabe> » : « Toutes les syllabes », la syllabe entendue (ou sa lecture).
 * Ce que l'élève note lui-même rapporte peu (la base d'une carte mémoire).
 */
import { BASES, type ReponseEnvoyee } from "../points";
import type { Resultat } from "../verification";
import { ETAPES_LECTURE, estEtapeSeul, translitterer } from "./lecture";
import { TOUTES_LES_SYLLABES } from "./syllabes";
import banque from "./tajwid/banque.json";
import { bonneReponse, type BanqueTajwid } from "./tajwid/exercices";
import { leconTajwid } from "./tajwid/lecons";

type Jugee = { mot: string; resultat: Resultat; base: number };
const BANQUE = banque as unknown as BanqueTajwid;
const meme = (a: string | undefined, b: string) => a !== undefined && a.normalize("NFC").trim().toLowerCase() === b.normalize("NFC").trim().toLowerCase();
const entier = (x: string | undefined) => (x !== undefined && /^\d{1,5}$/.test(x) ? Number(x) : null);
const auto = (r: ReponseEnvoyee): Jugee | null => (r.resultat ? { mot: r.mot, resultat: r.resultat, base: BASES.carte } : null);

function tajwid(r: ReponseEnvoyee): Jugee | null {
  const [ar, quoi, sorte, a, b] = r.mot.split(":");
  if (ar !== "ar" || quoi !== "tajwid") return null;
  if (sorte === "q") {
    const q = leconTajwid(a ?? "")?.questions[entier(b) ?? -1];
    return q ? { mot: r.mot, resultat: meme(r.reponse, q.options[q.bonne]) ? "juste" : "faux", base: BASES.tajwid } : null;
  }
  if (sorte === "v") {
    const s = entier(a);
    const v = entier(b);
    return BANQUE.recitation.some((x) => x[0] === s && x[1] === v) ? auto(r) : null;
  }
  const n = entier(a);
  const ex = n === null ? undefined : BANQUE.exemples[n];
  if (!ex) return null;
  if (sorte === "lis") return auto(r);
  if (sorte === "regle" || sorte === "temps" || sorte === "lourd" || sorte === "lunaire") return { mot: r.mot, resultat: meme(r.reponse, bonneReponse(sorte, ex)) ? "juste" : "faux", base: BASES.tajwid };
  return null;
}

/** Un mot ou une courte phrase arabe vocalisée (les éléments à lire des étapes). */
const LISIBLE = /^[ء-غف-ْٰٱ .،؟!]{1,120}$/;

function lecture(r: ReponseEnvoyee): Jugee | null {
  const [ar, quoi, etape, ...reste] = r.mot.split(":");
  const texte = reste.join(":").normalize("NFC");
  if (ar !== "ar" || quoi !== "lecture" || !LISIBLE.test(texte)) return null;
  if (etape === "syllabes" && !TOUTES_LES_SYLLABES.has(texte)) return null;
  if (etape !== "syllabes" && !(ETAPES_LECTURE.some((e) => e.id === etape) || estEtapeSeul(etape ?? ""))) return null;
  if (r.reponse === undefined) return auto(r);
  const justes = [translitterer(texte), translitterer(texte, true), texte];
  return { mot: r.mot, resultat: justes.some((x) => meme(r.reponse, x)) ? "juste" : "faux", base: BASES.lecture };
}

export function evaluerArabe(r: ReponseEnvoyee): Jugee | null {
  if (r.exercice === "tajwid") return tajwid(r);
  if (r.exercice === "lecture") return lecture(r);
  return null;
}
