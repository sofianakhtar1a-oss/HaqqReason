/*
 * Le serveur juge les réponses de la lecture et du tajwīd de l'arabe, avec ses propres données (jamais
 * celles du navigateur) : la banque d'exemples du tajwīd, les leçons, et la lecture des mots arabes.
 *   « ar:tajwid:<regle|temps|lourd|lunaire>:<n° de l'exemple> » : la réponse cliquée, comparée à la bonne ;
 *   « ar:tajwid:q:<leçon>:<n° de la question> » : une question écrite d'une leçon ;
 *   « ar:tajwid:lis:<n° de l'exemple> », « ar:tajwid:v:<sourate>:<verset> » : lu puis vérifié par l'élève ;
 *   « ar:lecture:<étape>:<mot arabe> » : la lecture choisie (ou le mot entendu, ou le mot construit),
 *   ou, pour « lis à voix haute », le résultat noté par l'élève ;
 *   « ar:lecture:seul-<2…5>:<mot arabe> » : « Lis tout seul », le résultat noté par l'élève ;
 *   « ar:lecture:syllabes:<syllabe> » : « Toutes les syllabes », la syllabe entendue (ou sa lecture) ;
 *   « ar:lecture:pont-<palier>:<n° de l'élément> » : « Du mot à la page », lu et noté par l'élève, ou
 *   la réponse choisie (signes d'arrêt, pièges du muṣḥaf), comparée à la bonne ;
 *   « ar:lecture:sourate:<n> », « ar:lecture:page:<n> » : une sourate, une page du muṣḥaf, lue et notée.
 * Ce que l'élève note lui-même rapporte peu (la base d'une carte mémoire).
 */
import { BASES, type ReponseEnvoyee } from "../points";
import type { Resultat } from "../verification";
import { ETAPES_LECTURE, estEtapeSeul, translitterer } from "./lecture";
import { TOUTES_LES_SYLLABES } from "./syllabes";
import { NOMBRE_PAGES, VERSETS_SOURATE } from "./coran/mushaf";
import { type BanquePont, estEtapePont } from "./coran/pont";
import banquePont from "./coran/pont.json";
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

const PONT = banquePont as unknown as BanquePont;

/** « Du mot à la page » : un élément de la banque, une sourate ou une page du muṣḥaf. */
function pont(r: ReponseEnvoyee, etape: string, reste: string[]): Jugee | null {
  const n = reste.length === 1 ? entier(reste[0]) : null;
  if (n === null) return null;
  if (etape === "page") return n >= 1 && n <= NOMBRE_PAGES ? auto(r) : null;
  if (etape === "sourate") return n >= 1 && n <= VERSETS_SOURATE.length ? auto(r) : null;
  const el = PONT.paliers[etape.slice("pont-".length) as keyof BanquePont["paliers"]]?.[n];
  if (!el) return null;
  if (el.q) return r.reponse === undefined ? null : { mot: r.mot, resultat: meme(r.reponse, el.q[0]) ? "juste" : "faux", base: BASES.lecture };
  return auto(r);
}

function lecture(r: ReponseEnvoyee): Jugee | null {
  const [ar, quoi, etape, ...reste] = r.mot.split(":");
  if (ar === "ar" && quoi === "lecture" && (estEtapePont(etape ?? "") || etape === "page" || etape === "sourate")) return pont(r, etape, reste);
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
