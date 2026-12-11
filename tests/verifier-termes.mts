/*
 * La vérification du contenu de la syllogistique : les exercices et les blocs sont bien formés, la clé de chaque
 * exercice se calcule, et chaque diagramme ou carré se dessine.
 */
import type { BlocsTermes, ExercicesTermes } from "../src/lib/logique-formelle/contenu/types-termes";
import {
  analyserCategorique,
  analyserSyllogisme,
  diagrammeVenn,
  type Categorique,
  type Syllogisme,
  inferer,
  lire,
  NOMS_MNEMONIQUES,
  TYPES,
} from "../src/lib/logique-formelle/semantique/syllogistique";
import {
  carreAttendu,
  cleProposition,
  evaluationDe,
  lectureConclusion,
  oppositionAttendue,
  optionsInference,
  questionsApplicables,
  etapesVenn,
} from "../src/lib/logique-formelle/exercices/termes";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";

type Erreur = (ou: string, message: string) => void;

const TYPES_EXERCICES = new Set(["categorique", "opposition", "carre", "inference", "syllogisme", "venn"]);
const TYPES_BLOCS = new Set(["venn", "carre", "syllogisme"]);
const PDV = new Set(["booleen", "traditionnel"]);
const INFERENCES = new Set(["conversion simple", "conversion par accident", "obversion", "contraposition complète", "contraposition partielle"]);
const DEMANDES_CAT = new Set(["type", "quantite", "qualite", "distribution"]);
const DEMANDES_SYL = new Set(["figure", "mode", "validite", "regle", "nom"]);

const baseDe = (t: string) => {
  let b = t;
  while (b.startsWith("non-") && b.length > 4) b = b.slice(4);
  return b;
};

function propositionCorrecte(ou: string, c: Categorique, erreur: Erreur, quoi = "la proposition"): boolean {
  if (!c || !TYPES.includes(c.type)) {
    erreur(ou, `${quoi} : type « ${String(c?.type)} » inconnu (A, E, I ou O)`);
    return false;
  }
  let ok = true;
  for (const [nom, t] of [["sujet", c.sujet], ["prédicat", c.predicat]] as const) {
    if (typeof t !== "string" || t.trim() === "") {
      erreur(ou, `${quoi} : le ${nom} est vide`);
      ok = false;
    } else if (/[$*]/.test(t) || t !== t.trim()) {
      erreur(ou, `${quoi} : le ${nom} « ${t} » contient un caractère interdit ou des espaces en trop`);
      ok = false;
    }
  }
  if (!ok) return false;
  if (baseDe(c.sujet) === baseDe(c.predicat)) {
    erreur(ou, `${quoi} : le sujet et le prédicat sont le même terme (« ${c.sujet} », « ${c.predicat} »)`);
    return false;
  }
  const r = analyserCategorique(lire(c));
  if (!r.ok || cleProposition(r.valeur) !== cleProposition(c)) {
    erreur(ou, `${quoi} « ${lire(c)} » ne se relit pas comme écrite : un terme contient sans doute « est », « sont » ou « pas »`);
    return false;
  }
  return true;
}

function syllogismeCorrect(ou: string, s: Syllogisme, pdv: string, erreur: Erreur): boolean {
  if (!s || !s.majeure || !s.mineure || !s.conclusion) {
    erreur(ou, "syllogisme incomplet (majeure, mineure, conclusion)");
    return false;
  }
  let ok = true;
  for (const [nom, c] of [["la majeure", s.majeure], ["la mineure", s.mineure], ["la conclusion", s.conclusion]] as const) ok = propositionCorrecte(ou, c, erreur, nom) && ok;
  if (!ok) return false;
  const an = analyserSyllogisme(s);
  if (!an.ok) {
    erreur(ou, `syllogisme mal formé : ${an.erreur}`);
    return false;
  }
  if (!PDV.has(pdv)) {
    erreur(ou, `point de vue « ${pdv} » inconnu (booleen ou traditionnel)`);
    return false;
  }
  try {
    const d = diagrammeVenn(s, pdv as "booleen");
    if (d.incoherent) {
      erreur(ou, "les prémisses se contredisent à ce point de vue : le diagramme n'a pas de sens");
      return false;
    }
    evaluationDe(s, pdv as "booleen");
    lectureConclusion(s, pdv as "booleen");
    const etapes = etapesVenn(s, pdv as "booleen");
    if (etapes.length < 3) erreur(ou, "le diagramme se trace en moins de trois étapes : étrange");
  } catch (x) {
    erreur(ou, `le diagramme ne se calcule pas : ${x instanceof Error ? x.message : String(x)}`);
    return false;
  }
  return true;
}

/** Contrôle un exercice de syllogistique ; renvoie false si le type n'est pas le sien. */
export function verifierExerciceTermes(ou: string, e: { type: string }, _l: LangageId, erreur: Erreur): boolean {
  if (!TYPES_EXERCICES.has(e.type)) return false;
  const x = e as ExercicesTermes;
  switch (x.type) {
    case "categorique": {
      propositionCorrecte(ou, x.proposition, erreur);
      if (!Array.isArray(x.demande) || x.demande.length === 0) erreur(ou, "aucune question (demande vide)");
      else {
        for (const q of x.demande) if (!DEMANDES_CAT.has(q)) erreur(ou, `question « ${q} » inconnue`);
        if (new Set(x.demande).size !== x.demande.length) erreur(ou, "une question est répétée");
      }
      break;
    }
    case "opposition": {
      if (!TYPES.includes(x.de) || !TYPES.includes(x.vers)) erreur(ou, "formes inconnues (A, E, I ou O)");
      else if (!PDV.has(x.pointDeVue)) erreur(ou, `point de vue « ${x.pointDeVue} » inconnu`);
      else {
        try {
          oppositionAttendue(x);
        } catch (err) {
          erreur(ou, `la relation ne se calcule pas : ${String(err)}`);
        }
      }
      break;
    }
    case "carre": {
      if (propositionCorrecte(ou, x.proposition, erreur)) {
        if (typeof x.vraie !== "boolean") erreur(ou, "« vraie » doit être un booléen");
        else if (!PDV.has(x.pointDeVue)) erreur(ou, `point de vue « ${x.pointDeVue} » inconnu`);
        else {
          const att = carreAttendu(x);
          if (TYPES.some((t) => att[t] === undefined)) erreur(ou, "la clé du carré est incomplète");
        }
      }
      break;
    }
    case "inference": {
      if (!INFERENCES.has(x.nom)) erreur(ou, `inférence « ${x.nom} » inconnue`);
      else if (!PDV.has(x.pointDeVue)) erreur(ou, `point de vue « ${x.pointDeVue} » inconnu`);
      else if (propositionCorrecte(ou, x.proposition, erreur)) {
        const i = inferer(x.nom, x.proposition);
        if (!i.vers) erreur(ou, `la ${x.nom} ne s'applique pas à une proposition ${x.proposition.type} : il n'y a pas de résultat à choisir`);
        else {
          try {
            const o = optionsInference(x);
            if (o.length !== 4 || new Set(o.map(cleProposition)).size !== 4) erreur(ou, "les quatre propositions proposées ne sont pas distinctes");
          } catch (err) {
            erreur(ou, `les propositions proposées ne se calculent pas : ${String(err)}`);
          }
        }
      }
      break;
    }
    case "syllogisme": {
      if (!Array.isArray(x.demande) || x.demande.length === 0) {
        erreur(ou, "aucune question (demande vide)");
        break;
      }
      for (const q of x.demande) if (!DEMANDES_SYL.has(q)) erreur(ou, `question « ${q} » inconnue`);
      if (new Set(x.demande).size !== x.demande.length) erreur(ou, "une question est répétée");
      if (!syllogismeCorrect(ou, x.syllogisme, x.pointDeVue, erreur)) break;
      const ev = evaluationDe(x.syllogisme, x.pointDeVue);
      const sans = x.demande.includes("validite") ? null : ev.valide;
      if (x.demande.includes("regle") && sans === true) erreur(ou, "on demande la règle violée d'un syllogisme valide (ajoute « validite » ou choisis un syllogisme invalide)");
      if (x.demande.includes("nom") && sans === false) erreur(ou, "on demande le nom d'un syllogisme invalide (ajoute « validite » ou choisis un syllogisme valide)");
      if (x.demande.includes("validite") && x.demande.includes("regle") && ev.valide && !x.demande.includes("nom") && questionsApplicables(x.syllogisme, x.pointDeVue, x.demande).length === 0) erreur(ou, "aucune question applicable");
      if (x.demande.includes("nom") && ev.valide && !NOMS_MNEMONIQUES.some((n) => n.mode === ev.analyse.mode && n.figure === ev.analyse.figure)) erreur(ou, "ce mode valide n'a pas de nom mnémotechnique");
      break;
    }
    case "venn":
      syllogismeCorrect(ou, x.syllogisme, x.pointDeVue, erreur);
      break;
  }
  return true;
}

/** Contrôle un bloc de cours de syllogistique ; renvoie false si le bloc n'est pas le sien. */
export function verifierBlocTermes(ou: string, b: { b: string }, _l: LangageId, erreur: Erreur): boolean {
  if (!TYPES_BLOCS.has(b.b)) return false;
  const x = b as BlocsTermes;
  const pdv = (x as { pointDeVue?: string }).pointDeVue ?? "booleen";
  switch (x.b) {
    case "venn":
    case "syllogisme":
      syllogismeCorrect(ou, x.syllogisme, pdv, erreur);
      break;
    case "carre": {
      const s = x.sujet ?? "S";
      const p = x.predicat ?? "P";
      if (!PDV.has(x.pointDeVue ?? "traditionnel")) erreur(ou, `point de vue « ${x.pointDeVue} » inconnu`);
      for (const t of TYPES) propositionCorrecte(ou, { type: t, sujet: s, predicat: p }, erreur, `la forme ${t}`);
      break;
    }
  }
  for (const k of ["titre", "legende"] as const) {
    const t = (x as { titre?: string; legende?: string })[k];
    if (t !== undefined && (typeof t !== "string" || t.trim() === "")) erreur(ou, `${k} vide`);
    if (t && (t.match(/\*\*/g) ?? []).length % 2 !== 0) erreur(ou, `gras mal fermé dans « ${t.slice(0, 40)} »`);
  }
  return true;
}
