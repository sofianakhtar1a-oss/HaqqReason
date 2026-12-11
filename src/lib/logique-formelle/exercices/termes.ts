/*
 * Les exercices de syllogistique (Aristote et la tradition) : reconnaître une proposition catégorique, les relations
 * du carré des oppositions, les inférences immédiates, les syllogismes (figure, mode, validité, règle, nom) et le
 * diagramme de Venn à trois cercles. Toutes les clés sont calculées par le moteur (`semantique/syllogistique.ts`) ;
 * chaque verdict explique en français pourquoi la bonne réponse est bonne et ce qui cloche dans celle de l'élève.
 */
import type { DemandeCategorique, DemandeSyllogisme } from "../contenu/types-termes";
import {
  type Categorique,
  complement,
  consequenceCategorique,
  contradictoire,
  convertir,
  diagrammeVenn,
  type EtatRegion,
  evaluerSyllogisme,
  type Figure,
  inferencesDuCarre,
  inferer,
  lire,
  lireSurDiagramme,
  type NomInference,
  nomDuMode,
  type NomRegion,
  nomRegion,
  NOMS_MNEMONIQUES,
  type NomSophisme,
  obverser,
  contraposer,
  type PointDeVue,
  qualite,
  quantite,
  REGIONS,
  REGLES,
  type RelationOpposition,
  relationEntre,
  type SaisieDiagramme,
  type Syllogisme,
  termesDistribues,
  type TypeCat,
  TYPES,
  type ValeurDeVerite,
  verifierDiagramme,
} from "../semantique/syllogistique";
import type { Verdict } from "./corriger";

export type { Categorique, EtatRegion, Figure, NomInference, NomRegion, NomSophisme, PointDeVue, RelationOpposition, SaisieDiagramme, Syllogisme, TypeCat, ValeurDeVerite };

/* ---------- Petits outils ---------- */

export const NOMS_POINTS_DE_VUE: Record<PointDeVue, string> = {
  booleen: "point de vue booléen (logique moderne : une classe peut être vide)",
  traditionnel: "point de vue traditionnel (les termes désignent des classes non vides)",
};
export const NOM_PDV_COURT: Record<PointDeVue, string> = { booleen: "booléen", traditionnel: "traditionnel" };
const AUTRE_PDV = (p: PointDeVue): PointDeVue => (p === "booleen" ? "traditionnel" : "booleen");

export const NOM_FORME: Record<TypeCat, string> = {
  A: "A (universelle affirmative)",
  E: "E (universelle négative)",
  I: "I (particulière affirmative)",
  O: "O (particulière négative)",
};

/** La clé d'une proposition (pour comparer). */
export const cleProposition = (c: Categorique) => `${c.type}|${c.sujet}|${c.predicat}`;
const dit = (c: Categorique) => `« ${lire(c)} »`;
const liste = (xs: string[], et = "et") => (xs.length <= 1 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} ${et} ${xs[xs.length - 1]}`);
const guil = (t: string) => `« ${t} »`;
const maj1 = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const forme = (t: TypeCat) => lire({ type: t, sujet: "S", predicat: "P" });

/** La partie du terme sans « non- » (le terme de base). */
function baseDe(t: string): string {
  let b = t;
  while (b.startsWith("non-") && b.length > 4) b = b.slice(4);
  return b;
}

/** Les parties d'une proposition écrite : de quoi mettre les termes en évidence (« Tout », « homme », « est », « mortel »). */
export function partiesProposition(c: Categorique): { avant: string; sujet: string; copule: string; predicat: string } {
  const avant = c.type === "A" ? "Tout" : c.type === "E" ? "Aucun" : "Quelque";
  const copule = c.type === "E" ? "n'est" : c.type === "O" ? "n'est pas" : "est";
  return { avant, sujet: c.sujet, copule, predicat: c.predicat };
}

export const MOTS_VALEUR: Record<ValeurDeVerite, string> = { vrai: "vraie", faux: "fausse", "indéterminé": "indéterminée" };

type Questions<K extends string> = Partial<Record<K, boolean>>;

/* ====================================================================== */
/* ---------- 1. Reconnaître une proposition catégorique ---------- */
/* ====================================================================== */

export type SaisieCategorique = {
  type?: TypeCat;
  quantite?: "universelle" | "particulière";
  qualite?: "affirmative" | "négative";
  distribues?: ("sujet" | "predicat")[];
};

export function categoriqueAttendue(c: Categorique) {
  const d = termesDistribues(c);
  return {
    type: c.type,
    quantite: quantite(c),
    qualite: qualite(c),
    distribues: (["sujet", "predicat"] as const).filter((x) => d[x]),
  };
}

const NOM_QUESTION_CAT: Record<DemandeCategorique, string> = { type: "la forme", quantite: "la quantité", qualite: "la qualité", distribution: "les termes distribués" };

export function expliquerCategorique(c: Categorique, quoi: DemandeCategorique): string {
  const { avant, copule } = partiesProposition(c);
  const S = guil(c.sujet);
  const P = guil(c.predicat);
  switch (quoi) {
    case "type":
      return {
        A: `Forme : « ${avant} » annonce une universelle et « ${copule} » une affirmation : c'est une proposition A. Pour retenir : A et I affirment (AffIrmo), E et O nient (nEgO).`,
        E: `Forme : « ${avant} … ${copule} » est une universelle négative : c'est une proposition E. Pour retenir : A et I affirment (AffIrmo), E et O nient (nEgO).`,
        I: `Forme : « ${avant} … ${copule} » est une particulière affirmative : c'est une proposition I. Pour retenir : A et I affirment (AffIrmo), E et O nient (nEgO).`,
        O: `Forme : « ${avant} … ${copule} » est une particulière négative : c'est une proposition O. Pour retenir : A et I affirment (AffIrmo), E et O nient (nEgO).`,
      }[c.type];
    case "quantite":
      return estUniverselleType(c.type)
        ? `Quantité : la proposition parle de chaque ${c.sujet}, sans exception (« ${avant} ») : elle est universelle.`
        : `Quantité : « Quelque » ne parle que d'au moins un ${c.sujet}, pas de tous : elle est particulière.`;
    case "qualite":
      return c.type === "A" || c.type === "I"
        ? `Qualité : elle affirme que ${S} se trouve dans ${P} : elle est affirmative.`
        : c.type === "E"
          ? `Qualité : elle nie que ${S} soit ${P} (« n'est ») : elle est négative.`
          : `Qualité : le « n'est pas » nie ${P} de certains ${c.sujet} : elle est négative, bien que le sujet soit particulier.`;
    case "distribution":
      switch (c.type) {
        case "A":
          return `Distribution : le sujet ${S} est distribué (on parle de tous les ${c.sujet}) ; le prédicat ${P} ne l'est pas : on ne dit pas que tout ${c.predicat} est ${c.sujet}, seulement que les ${c.sujet} y sont compris.`;
        case "E":
          return `Distribution : le sujet ${S} et le prédicat ${P} sont tous deux distribués : aucun ${c.sujet} n'est ${c.predicat} revient à dire que tous les ${c.sujet} sont hors de tout ${c.predicat}, et inversement.`;
        case "I":
          return `Distribution : aucun terme n'est distribué : on parle de certains ${c.sujet}, qui sont certains ${c.predicat}.`;
        case "O":
          return `Distribution : le prédicat ${P} est distribué (certains ${c.sujet} sont exclus de tout ${c.predicat}) ; le sujet ${S} ne l'est pas (on ne parle que de certains).`;
      }
  }
}

const estUniverselleType = (t: TypeCat) => t === "A" || t === "E";

const motsDistribution = (d: ("sujet" | "predicat")[]) => (d.length === 0 ? "aucun terme" : d.length === 2 ? "le sujet et le prédicat" : d[0] === "sujet" ? "le sujet seulement" : "le prédicat seulement");

export function corrigerCategorique(e: { proposition: Categorique; demande: DemandeCategorique[] }, r: SaisieCategorique): Verdict & { parQuestion: Questions<DemandeCategorique> } {
  const c = e.proposition;
  const att = categoriqueAttendue(c);
  const parQuestion: Questions<DemandeCategorique> = {};
  for (const q of e.demande) {
    if (q === "type") parQuestion.type = r.type === att.type;
    if (q === "quantite") parQuestion.quantite = r.quantite === att.quantite;
    if (q === "qualite") parQuestion.qualite = r.qualite === att.qualite;
    if (q === "distribution") parQuestion.distribution = r.distribues !== undefined && [...r.distribues].sort().join() === [...att.distribues].sort().join();
  }
  const faux = e.demande.filter((q) => !parQuestion[q]);
  const details = e.demande.map((q) => {
    const bonne = parQuestion[q];
    const reponse =
      q === "type" ? (r.type ? `forme ${r.type}` : "") : q === "quantite" ? (r.quantite ?? "") : q === "qualite" ? (r.qualite ?? "") : r.distribues ? motsDistribution(r.distribues) : "";
    const prefixe = bonne ? "" : reponse ? `Tu as répondu « ${reponse} ». ` : `Tu n'as pas répondu à la question sur ${NOM_QUESTION_CAT[q]}. `;
    return `${prefixe}${expliquerCategorique(c, q)}`;
  });
  const attendu = e.demande
    .map((q) => (q === "type" ? att.type : q === "quantite" ? att.quantite : q === "qualite" ? att.qualite : `distribués : ${motsDistribution([...att.distribues])}`))
    .join(" ; ");
  return {
    juste: faux.length === 0,
    message: faux.length === 0 ? `Juste : ${dit(c)} est une proposition ${c.type}.` : `Pas tout à fait : revois ${liste(faux.map((q) => NOM_QUESTION_CAT[q]))}.`,
    details,
    attendu,
    parQuestion,
  };
}

/* ====================================================================== */
/* ---------- 2. L'opposition entre deux formes ---------- */
/* ====================================================================== */

export const RELATIONS_PROPOSEES: RelationOpposition[] = ["contradictoires", "contraires", "subcontraires", "subalternes", "indépendantes"];

export function optionsOpposition(e: { de: TypeCat; vers: TypeCat }): RelationOpposition[] {
  return e.de === e.vers ? [...RELATIONS_PROPOSEES, "équivalentes"] : RELATIONS_PROPOSEES;
}

export function oppositionAttendue(e: { de: TypeCat; vers: TypeCat; pointDeVue: PointDeVue }) {
  return relationEntre(e.de, e.vers, e.pointDeVue);
}

export type SaisieOpposition = { relation?: RelationOpposition; implique?: TypeCat };

/** Pourquoi une relation proposée ne convient pas, à partir de ce que deux formes peuvent faire ensemble. */
function pourquoiPas(rel: RelationOpposition, deuxVraies: boolean, deuxFausses: boolean, reelle: RelationOpposition): string {
  switch (rel) {
    case "contradictoires":
      return deuxVraies ? "Des contradictoires ne sont jamais vraies ensemble, or celles-ci peuvent l'être." : "Des contradictoires ne sont jamais fausses ensemble, or celles-ci peuvent l'être.";
    case "contraires":
      return !deuxFausses ? "Des contraires peuvent être fausses ensemble, or celles-ci ne le peuvent pas." : "Des contraires ne sont jamais vraies ensemble, or celles-ci peuvent l'être.";
    case "subcontraires":
      return !deuxVraies ? "Des subcontraires peuvent être vraies ensemble, or celles-ci ne le peuvent pas." : "Des subcontraires ne sont jamais fausses ensemble, or celles-ci peuvent l'être.";
    case "subalternes":
      return "Ni l'une ni l'autre n'implique l'autre : ce ne sont pas des subalternes.";
    case "indépendantes":
      return `Une relation du carré les lie : elles sont ${reelle}.`;
    case "équivalentes":
      return "Ce sont deux formes différentes : elles n'ont pas toujours la même valeur de vérité.";
  }
}

const NOTE_CLASSE_VIDE = "En logique moderne, un sujet peut désigner une classe vide : « Tout S est P » est alors vraie sans que « Quelque S est P » le soit, ce qui défait les contraires, les subcontraires et les subalternes.";

export function corrigerOpposition(e: { de: TypeCat; vers: TypeCat; pointDeVue: PointDeVue }, r: SaisieOpposition): Verdict {
  const att = oppositionAttendue(e);
  const paire = `${e.de} (${forme(e.de)}) et ${e.vers} (${forme(e.vers)})`;
  const details: string[] = [`${paire} sont ${att.relation} au ${NOM_PDV_COURT[e.pointDeVue]}. ${att.explication}`];
  const autre = relationEntre(e.de, e.vers, AUTRE_PDV(e.pointDeVue));
  if (autre.relation !== att.relation) {
    details.push(
      e.pointDeVue === "booleen" ? `Au point de vue traditionnel, elles seraient ${autre.relation}. ${NOTE_CLASSE_VIDE}` : `Au point de vue booléen, elles seraient ${autre.relation}, car une classe peut y être vide.`,
    );
  }
  const attendu = att.relation === "subalternes" ? `subalternes (${att.implique} implique ${att.implique === e.de ? e.vers : e.de})` : att.relation;
  const bonneRelation = r.relation === att.relation;
  const bonneDirection = att.relation !== "subalternes" || r.implique === att.implique;
  if (!bonneRelation && r.relation) {
    const inf1 = inferencesDuCarre(e.de, true, e.pointDeVue)[e.vers];
    const inf2 = inferencesDuCarre(e.de, false, e.pointDeVue)[e.vers];
    details.push(`Tu as répondu « ${r.relation} ». ${pourquoiPas(r.relation, inf1 !== "faux", inf2 !== "vrai", att.relation)}`);
  } else if (bonneRelation && !bonneDirection) {
    details.push(r.implique ? `Tu as dit que ${r.implique} implique l'autre : c'est l'inverse. La universelle implique la particulière (${att.implique} implique ${att.implique === e.de ? e.vers : e.de}), jamais l'inverse.` : "Il fallait aussi dire laquelle des deux implique l'autre : la universelle implique la particulière.");
  }
  const juste = bonneRelation && bonneDirection;
  return {
    juste,
    message: juste ? `Juste : ${e.de} et ${e.vers} sont ${att.relation}.` : bonneRelation ? "La relation est bonne, mais pas le sens de l'implication." : `Non : ${e.de} et ${e.vers} sont ${att.relation}.`,
    details,
    attendu,
  };
}

/* ====================================================================== */
/* ---------- 3. Le carré : que valent les trois autres ? ---------- */
/* ====================================================================== */

export const autresTypes = (t: TypeCat): TypeCat[] => TYPES.filter((x) => x !== t);

export function carreAttendu(e: { proposition: Categorique; vraie: boolean; pointDeVue: PointDeVue }): Record<TypeCat, ValeurDeVerite> {
  return inferencesDuCarre(e.proposition.type, e.vraie, e.pointDeVue);
}

export type SaisieCarre = Partial<Record<TypeCat, ValeurDeVerite>>;

/** La proposition de type `t` sur les mêmes termes que `c`. */
export const memeTermes = (c: Categorique, t: TypeCat): Categorique => ({ type: t, sujet: c.sujet, predicat: c.predicat });

/** Pourquoi `u` a cette valeur quand `t` est vraie (ou fausse), d'après la relation du carré entre les deux. */
export function raisonCarre(t: TypeCat, u: TypeCat, vraie: boolean, pdv: PointDeVue): string {
  const rel = relationEntre(t, u, pdv);
  const val = inferencesDuCarre(t, vraie, pdv)[u];
  const mot = vraie ? "vraie" : "fausse";
  switch (rel.relation) {
    case "contradictoires":
      return `${t} et ${u} sont contradictoires : l'une est toujours la négation de l'autre ; ${t} étant ${mot}, ${u} est ${MOTS_VALEUR[val]}.`;
    case "contraires":
      return vraie
        ? `${t} et ${u} sont contraires : elles ne sont jamais vraies ensemble ; ${t} étant vraie, ${u} est fausse.`
        : `${t} et ${u} sont contraires : elles peuvent être fausses ensemble ; la fausseté de ${t} ne dit donc rien de ${u}.`;
    case "subcontraires":
      return vraie
        ? `${t} et ${u} sont subcontraires : elles peuvent être vraies ensemble ; la vérité de ${t} ne dit donc rien de ${u}.`
        : `${t} et ${u} sont subcontraires : elles ne sont jamais fausses ensemble ; ${t} étant fausse, ${u} est vraie.`;
    case "subalternes":
      if (rel.implique === t)
        return vraie ? `${t} implique ${u} (la universelle entraîne la particulière) : ${u} est vraie.` : `${t} implique ${u}, mais pas l'inverse : la fausseté de ${t} ne dit rien de ${u}, qui peut être vraie.`;
      return vraie
        ? `${u} implique ${t}, mais pas l'inverse : la vérité de ${t} ne dit rien de ${u}.`
        : `${u} implique ${t} : si ${u} était vraie, ${t} le serait aussi ; ${t} étant fausse, ${u} est fausse.`;
    case "indépendantes": {
      const trad = relationEntre(t, u, "traditionnel");
      const suite = pdv === "booleen" && trad.relation !== "indépendantes" ? ` (Au point de vue traditionnel, elles seraient ${trad.relation} ; ici le sujet peut désigner une classe vide.)` : "";
      return `Au point de vue ${NOM_PDV_COURT[pdv]}, aucune relation du carré ne lie ${t} et ${u} : rien ne se déduit, ${u} est indéterminée.${suite}`;
    }
    case "équivalentes":
      return `${t} et ${u} sont la même proposition.`;
  }
}

export function corrigerCarre(e: { proposition: Categorique; vraie: boolean; pointDeVue: PointDeVue }, r: SaisieCarre): Verdict & { fautives: TypeCat[] } {
  const t = e.proposition.type;
  const att = carreAttendu(e);
  const fautives = autresTypes(t).filter((u) => r[u] !== att[u]);
  const details = autresTypes(t).map((u) => {
    const phrase = `${u} ${dit(memeTermes(e.proposition, u))} est ${MOTS_VALEUR[att[u]]}. ${raisonCarre(t, u, e.vraie, e.pointDeVue)}`;
    if (r[u] === att[u]) return phrase;
    return r[u] ? `Tu as répondu « ${MOTS_VALEUR[r[u]!]} » pour ${u}. ${phrase}` : `Tu n'as pas répondu pour ${u}. ${phrase}`;
  });
  const hyp = `${dit(e.proposition)} étant ${e.vraie ? "vraie" : "fausse"}`;
  return {
    juste: fautives.length === 0,
    message: fautives.length === 0 ? `Juste : ${hyp}, les trois autres sont déterminées comme tu l'as dit.` : `Pas tout à fait : ${fautives.length === 1 ? `la forme ${fautives[0]} est mal classée` : `les formes ${liste(fautives)} sont mal classées`}.`,
    details,
    attendu: autresTypes(t)
      .map((u) => `${u} : ${MOTS_VALEUR[att[u]]}`)
      .join(" ; "),
    fautives,
  };
}

/* ====================================================================== */
/* ---------- 4. Les inférences immédiates ---------- */
/* ====================================================================== */

export const NOMS_INFERENCES: NomInference[] = ["conversion simple", "conversion par accident", "obversion", "contraposition complète", "contraposition partielle"];

const PROCEDE: Record<NomInference, string> = {
  "conversion simple": "Conversion simple : on échange le sujet et le prédicat, sans changer la forme.",
  "conversion par accident": "Conversion par accident : on échange le sujet et le prédicat et on affaiblit la universelle en particulière (A donne I, E donne O).",
  obversion: "Obversion : on change la qualité (A donne E, I donne O, et inversement) et on remplace le prédicat par son complément.",
  "contraposition complète": "Contraposition complète : on échange les termes en les remplaçant chacun par son complément, sans changer la forme.",
  "contraposition partielle": "Contraposition partielle : on obverse, puis on convertit (simplement pour A et O, par accident pour E).",
};
export const procedeInference = (nom: NomInference) => PROCEDE[nom];

/** Le résultat de l'inférence (null si elle ne s'applique pas à cette forme). */
export const resultatInference = (e: { nom: NomInference; proposition: Categorique }): Categorique | null => inferer(e.nom, e.proposition).vers;

const bascule: Record<TypeCat, TypeCat> = { A: "E", E: "A", I: "O", O: "I" };

function equivalentes(a: Categorique, b: Categorique, pdv: PointDeVue): boolean {
  return consequenceCategorique([a], b, pdv).valide && consequenceCategorique([b], a, pdv).valide;
}

/** Les fautes classiques : des propositions plausibles, calculées, qui ne sont pas le résultat. */
function candidatsFaux(c: Categorique): Categorique[] {
  const l: Categorique[] = [];
  const echange = { type: c.type, sujet: c.predicat, predicat: c.sujet };
  l.push(echange);
  const acc = convertir(c, "accident");
  if (acc) l.push(acc);
  l.push(obverser(c));
  l.push({ type: bascule[c.type], sujet: c.sujet, predicat: c.predicat });
  l.push({ type: c.type, sujet: complement(c.sujet), predicat: complement(c.predicat) });
  l.push({ type: c.type, sujet: complement(c.predicat), predicat: complement(c.sujet) });
  const cp = contraposer(c, "partielle");
  if (cp) l.push(cp);
  l.push(contradictoire(c));
  l.push({ type: bascule[c.type], sujet: c.predicat, predicat: c.sujet });
  l.push({ type: c.type, sujet: c.sujet, predicat: complement(c.predicat) });
  for (const t of TYPES) {
    l.push({ type: t, sujet: c.predicat, predicat: c.sujet });
    l.push({ type: t, sujet: c.sujet, predicat: complement(c.predicat) });
    l.push({ type: t, sujet: complement(c.predicat), predicat: complement(c.sujet) });
    l.push({ type: t, sujet: complement(c.sujet), predicat: c.predicat });
  }
  return l;
}

const empreinte = (t: string) => [...t].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);

/** Les quatre propositions proposées : la bonne et trois fautes plausibles, dans un ordre fixé par l'énoncé. */
export function optionsInference(e: { nom: NomInference; proposition: Categorique; pointDeVue: PointDeVue }): Categorique[] {
  const bonne = resultatInference(e);
  if (!bonne) throw new Error(`« ${e.nom} » ne s'applique pas à ${lire(e.proposition)}.`);
  const vus = new Set<string>([cleProposition(bonne)]);
  const fausses: Categorique[] = [];
  for (const x of candidatsFaux(e.proposition)) {
    if (fausses.length === 3) break;
    if (vus.has(cleProposition(x))) continue;
    if (baseDe(x.sujet) === baseDe(x.predicat)) continue;
    if (equivalentes(x, bonne, e.pointDeVue)) continue;
    vus.add(cleProposition(x));
    fausses.push(x);
  }
  const place = empreinte(`${e.nom}|${lire(e.proposition)}|${e.pointDeVue}`) % 4;
  const l = [...fausses];
  l.splice(place, 0, bonne);
  return l;
}

export type SaisieInference = { choix?: Categorique; valide?: boolean };

export function validiteInference(e: { nom: NomInference; proposition: Categorique; pointDeVue: PointDeVue }): boolean {
  const i = inferer(e.nom, e.proposition);
  return e.pointDeVue === "booleen" ? i.valideBooleen : i.valideTraditionnel;
}

/** Un monde où la prémisse est vraie et le résultat faux, dit en mots (deux termes). */
function contreExemple(c: Categorique, vers: Categorique, pdv: PointDeVue): string | null {
  const r = consequenceCategorique([c], vers, pdv, undefined, ["S", "P"]);
  if (r.valide || !r.contreModele) return null;
  const s = baseDe(c.sujet);
  const p = baseDe(c.predicat);
  const dire = (reg: string) => {
    const dansS = !reg.startsWith("¬");
    const dansP = !reg.includes("¬P");
    return `${dansS ? s : `non-${s}`} et ${dansP ? p : `non-${p}`}`;
  };
  if (r.contreModele.length === 0) return `Contre-exemple : un monde sans aucun individu rend ${dit(c)} vraie (rien ne la contredit) et ${dit(vers)} fausse.`;
  return `Contre-exemple : dans un monde où les seuls individus sont du genre ${liste(r.contreModele.map((x) => guil(dire(x))), "ou")}, ${dit(c)} est vraie et ${dit(vers)} est fausse.`;
}

export function expliquerValiditeInference(e: { nom: NomInference; proposition: Categorique; pointDeVue: PointDeVue }): string[] {
  const i = inferer(e.nom, e.proposition);
  if (!i.vers) return [i.remarque];
  const lignes: string[] = [];
  const valide = validiteInference(e);
  if (valide) {
    lignes.push(i.valideBooleen ? `L'inférence est valide : ${dit(e.proposition)} donne ${dit(i.vers)}, dans tous les cas.` : i.remarque);
  } else if (e.pointDeVue === "booleen" && i.valideTraditionnel) {
    lignes.push(`Au point de vue booléen, l'inférence est invalide : elle suppose que ${liste((i.presupposition ?? []).map(guil))} n'est pas vide, ce qu'on n'admet pas ici. Au point de vue traditionnel, on l'admet : elle y est valide.`);
  } else lignes.push(i.remarque);
  if (!valide) {
    const ce = contreExemple(e.proposition, i.vers, e.pointDeVue);
    if (ce) lignes.push(ce);
  }
  return lignes;
}

export function corrigerInference(e: { nom: NomInference; proposition: Categorique; pointDeVue: PointDeVue }, r: SaisieInference): Verdict & { parQuestion: { resultat: boolean; validite: boolean } } {
  const bonne = resultatInference(e);
  if (!bonne) throw new Error(`« ${e.nom} » ne s'applique pas à ${lire(e.proposition)}.`);
  const valide = validiteInference(e);
  const resultatJuste = r.choix !== undefined && cleProposition(r.choix) === cleProposition(bonne);
  const validiteJuste = r.valide === valide;
  const details: string[] = [PROCEDE[e.nom], `Ici, ${dit(e.proposition)} donne ${dit(bonne)}.`];
  if (!resultatJuste) {
    if (!r.choix) details.push("Tu n'as pas choisi de résultat.");
    else details.push(`${dit(r.choix)} n'est pas le résultat : ${diagnosticFauteInference(e, r.choix)}`);
  }
  if (!validiteJuste) details.push(r.valide === undefined ? "Tu n'as pas dit si l'inférence est valide." : `Tu as jugé l'inférence ${r.valide ? "valide" : "invalide"} : ce n'est pas le cas.`);
  details.push(...expliquerValiditeInference(e));
  const juste = resultatJuste && validiteJuste;
  return {
    juste,
    message: juste ? "Juste : le résultat et la validité sont bons." : !resultatJuste && !validiteJuste ? "Non : le résultat et la validité sont à revoir." : !resultatJuste ? "Le résultat n'est pas le bon." : "Le résultat est bon, mais pas la validité.",
    details,
    attendu: `${lire(bonne)} ; ${valide ? "valide" : "invalide"}`,
    parQuestion: { resultat: resultatJuste, validite: validiteJuste },
  };
}

/** Quelle confusion a produit cette mauvaise réponse ? */
function diagnosticFauteInference(e: { nom: NomInference; proposition: Categorique }, x: Categorique): string {
  const c = e.proposition;
  const cle = cleProposition(x);
  const est = (y: Categorique | null) => y !== null && cleProposition(y) === cle;
  if (est(contradictoire(c))) return "c'est la contradictoire de la proposition de départ, pas une conséquence.";
  if (est({ type: c.type, sujet: c.predicat, predicat: c.sujet })) return "tu as seulement échangé le sujet et le prédicat, sans faire ce que l'inférence demande.";
  if (est(convertir(c, "accident"))) return "c'est une conversion par accident, pas ce que l'inférence demande.";
  if (est(obverser(c))) return "c'est l'obverse, pas ce que l'inférence demande.";
  if (est({ type: bascule[c.type], sujet: c.sujet, predicat: c.predicat })) return "tu as changé la qualité sans remplacer le prédicat par son complément.";
  if (est({ type: c.type, sujet: complement(c.predicat), predicat: complement(c.sujet) })) return "c'est la contraposée complète, pas ce que l'inférence demande.";
  if (est({ type: c.type, sujet: complement(c.sujet), predicat: complement(c.predicat) })) return "tu as pris les compléments sans échanger les termes.";
  if (x.type !== inferer(e.nom, c).vers!.type) return `la forme obtenue (${x.type}) n'est pas celle que donne cette inférence.`;
  return "les termes ne sont pas ceux que donne cette inférence.";
}

/* ====================================================================== */
/* ---------- 5. Le syllogisme : figure, mode, validité, règle, nom ---------- */
/* ====================================================================== */

export type SaisieSyllogisme = { figure?: Figure; mode?: string; valide?: boolean; sophisme?: NomSophisme; nom?: string };

export function evaluationDe(s: Syllogisme, pdv: PointDeVue) {
  const r = evaluerSyllogisme(s, pdv);
  if (!r.ok) throw new Error(`Syllogisme mal formé : ${r.erreur}`);
  return r.valeur;
}

const PLACE_MOYEN: Record<Figure, string> = {
  1: "sujet de la majeure et prédicat de la mineure",
  2: "prédicat des deux prémisses",
  3: "sujet des deux prémisses",
  4: "prédicat de la majeure et sujet de la mineure",
};
export const placeDuMoyen = (f: Figure) => PLACE_MOYEN[f];

export function sophismesProposes(pdv: PointDeVue): { sophisme: NomSophisme; regle: string }[] {
  return REGLES.filter((r) => r.pdv === "les deux" || r.pdv === pdv).map((r) => ({ sophisme: r.sophisme, regle: r.regle }));
}

/** Les noms proposés : les 15 modes valides en logique moderne, plus les 9 modes affaiblis au point de vue traditionnel. */
export function nomsProposes(pdv: PointDeVue) {
  return NOMS_MNEMONIQUES.filter((n) => !n.affaibli || pdv === "traditionnel");
}

const NOM_QUESTION_SYL: Record<DemandeSyllogisme, string> = { figure: "la figure", mode: "le mode", validite: "la validité", regle: "la règle violée", nom: "le nom du mode" };

/** Les questions qui ont un sens pour ce syllogisme : « règle » seulement s'il est invalide, « nom » seulement s'il est valide. */
export function questionsApplicables(s: Syllogisme, pdv: PointDeVue, demande: DemandeSyllogisme[]): DemandeSyllogisme[] {
  const valide = evaluationDe(s, pdv).valide;
  return demande.filter((q) => (q === "regle" ? !valide : q === "nom" ? valide : true));
}

export function corrigerSyllogisme(e: { syllogisme: Syllogisme; pointDeVue: PointDeVue; demande: DemandeSyllogisme[] }, r: SaisieSyllogisme): Verdict & { parQuestion: Questions<DemandeSyllogisme> } {
  const ev = evaluationDe(e.syllogisme, e.pointDeVue);
  const a = ev.analyse;
  const pdv = e.pointDeVue;
  const parQuestion: Questions<DemandeSyllogisme> = {};
  const details: string[] = [];
  const questions = questionsApplicables(e.syllogisme, pdv, e.demande);
  const s = e.syllogisme;
  const termes = `Le terme majeur P est ${guil(a.majeur)} (prédicat de la conclusion), le terme mineur S est ${guil(a.mineur)} (sujet de la conclusion), le moyen terme M est ${guil(a.moyen)} (il est dans les deux prémisses, jamais dans la conclusion).`;
  const attendus: string[] = [];
  for (const q of questions) {
    switch (q) {
      case "figure":
        parQuestion.figure = r.figure === a.figure;
        attendus.push(`figure ${a.figure}`);
        details.push(`${r.figure !== undefined && r.figure !== a.figure ? `Tu as répondu « figure ${r.figure} ». ` : ""}${termes} Le moyen terme est ${PLACE_MOYEN[a.figure]} : c'est la figure ${a.figure}.`);
        break;
      case "mode":
        parQuestion.mode = (r.mode ?? "").toUpperCase() === a.mode;
        attendus.push(`mode ${a.mode}`);
        details.push(`${r.mode && r.mode.toUpperCase() !== a.mode ? `Tu as répondu « ${r.mode.toUpperCase()} ». ` : ""}La majeure ${dit(s.majeure)} est de type ${s.majeure.type}, la mineure ${dit(s.mineure)} de type ${s.mineure.type}, la conclusion ${dit(s.conclusion)} de type ${s.conclusion.type} : le mode est ${a.mode}.`);
        break;
      case "validite":
        parQuestion.validite = r.valide === ev.valide;
        attendus.push(ev.valide ? "valide" : "invalide");
        details.push(`${r.valide !== undefined && r.valide !== ev.valide ? `Tu as jugé le syllogisme ${r.valide ? "valide" : "invalide"}. ` : ""}${maj1(ev.explication)}`);
        break;
      case "regle": {
        const violees = ev.violations;
        const choisie = r.sophisme ? violees.find((v) => v.sophisme === r.sophisme) : undefined;
        parQuestion.regle = Boolean(choisie);
        attendus.push(ev.principale?.sophisme ?? "");
        const lignes = violees.filter((v) => !v.derivee).map((v) => `${maj1(v.sophisme)} : ${v.regle} ${v.explication}`);
        const derivees = violees.filter((v) => v.derivee);
        if (!choisie && r.sophisme) {
          const regle = REGLES.find((x) => x.sophisme === r.sophisme);
          details.push(`Tu as désigné « ${r.sophisme} », mais ce syllogisme ne viole pas cette règle${regle ? ` (${regle.regle})` : ""}.`);
        } else if (!choisie) details.push("Tu n'as pas désigné de règle violée.");
        details.push(...lignes);
        if (derivees.length) details.push(`${maj1(derivees.map((v) => v.sophisme).join(" ; "))} : cette règle est aussi violée, mais elle découle des autres.`);
        break;
      }
      case "nom": {
        const nom = nomDuMode(a.mode, a.figure);
        parQuestion.nom = nom !== null && (r.nom ?? "").toLowerCase() === nom.toLowerCase();
        attendus.push(nom ?? "");
        if (nom) {
          const voyelles = [...nom.toLowerCase()].filter((ch) => "aeio".includes(ch)).join("-");
          const affaibli = NOMS_MNEMONIQUES.find((n) => n.nom === nom)?.affaibli;
          details.push(`${r.nom && r.nom.toLowerCase() !== nom.toLowerCase() ? `Tu as répondu « ${r.nom} ». ` : ""}Le mode ${a.mode} de la figure ${a.figure} s'appelle ${nom} : les voyelles ${voyelles} donnent les types des trois propositions.${affaibli ? " C'est un mode affaibli : il n'est valide qu'en supposant qu'un terme n'est pas vide." : ""}`);
        }
        break;
      }
    }
  }
  const faux = questions.filter((q) => !parQuestion[q]);
  return {
    juste: faux.length === 0,
    message: faux.length === 0 ? "Juste." : `Pas tout à fait : revois ${liste(faux.map((q) => NOM_QUESTION_SYL[q]))}.`,
    details,
    attendu: attendus.join(" ; "),
    parQuestion,
  };
}

/* ====================================================================== */
/* ---------- 6. Le diagramme de Venn à trois cercles ---------- */
/* ====================================================================== */

/** Le dessin : trois cercles de même rayon (S en haut à gauche, P en haut à droite, M en bas), dans une boîte de 328 × 292. */
export const VENN = {
  largeur: 328,
  hauteur: 292,
  cercles: { S: { cx: 125, cy: 112, r: 78 }, P: { cx: 203, cy: 112, r: 78 }, M: { cx: 164, cy: 179.5, r: 78 } },
} as const;

/** Où écrire le nom d'une région et poser la croix (le centre d'un petit groupe croix + nom). */
export const ANCRES: Record<NomRegion, { x: number; y: number }> = {
  SPM: { x: 164, y: 134 },
  "SP¬M": { x: 164, y: 82 },
  "S¬PM": { x: 127, y: 156 },
  "S¬P¬M": { x: 90, y: 92 },
  "¬SPM": { x: 201, y: 156 },
  "¬SP¬M": { x: 238, y: 92 },
  "¬S¬PM": { x: 164, y: 222 },
  "¬S¬P¬M": { x: 290, y: 258 },
};

/** Dans quels cercles est une région ? */
export function cerclesDe(r: NomRegion): { S: boolean; P: boolean; M: boolean } {
  const n = REGIONS.indexOf(r);
  if (n < 0) throw new Error(`Région inconnue : ${r}`);
  // REGIONS est construite par s (1 puis 0), p (1 puis 0), m (1 puis 0).
  return { S: ((n >> 2) & 1) === 0, P: ((n >> 1) & 1) === 0, M: (n & 1) === 0 };
}

/** Le point (x, y) du plan tombe-t-il dans cette région ? */
export function regionDuPoint(x: number, y: number): NomRegion {
  const dans = (c: { cx: number; cy: number; r: number }) => Math.hypot(x - c.cx, y - c.cy) < c.r;
  const s = dans(VENN.cercles.S);
  const p = dans(VENN.cercles.P);
  const m = dans(VENN.cercles.M);
  const nom = REGIONS.find((r) => {
    const c = cerclesDe(r);
    return c.S === s && c.P === p && c.M === m;
  });
  return nom!;
}

/** Une région dite en mots : « dans « Grec » et « mortel », hors de « homme » ». */
export function decrireRegion(r: NomRegion, termes: { S: string; P: string; M: string }): string {
  const c = cerclesDe(r);
  const dedans = (["S", "P", "M"] as const).filter((k) => c[k]).map((k) => guil(termes[k]));
  const dehors = (["S", "P", "M"] as const).filter((k) => !c[k]).map((k) => guil(termes[k]));
  if (dedans.length === 0) return "en dehors des trois cercles";
  return `dans ${liste(dedans)}${dehors.length ? `, hors de ${liste(dehors)}` : ""}`;
}

type Roles = { S: string; P: string; M: string };

/** Les régions qu'une proposition vide (A, E) ou parmi lesquelles elle exige une croix (I, O). */
export function regionsDeLaProposition(c: Categorique, roles: Roles): { genre: "vide" | "habite"; regions: NomRegion[] } {
  const base = [roles.S, roles.P, roles.M];
  const lit = (t: string) => {
    let b = t;
    let pos = true;
    while (b.startsWith("non-") && b.length > 4) {
      b = b.slice(4);
      pos = !pos;
    }
    return { i: base.indexOf(b), pos };
  };
  const ls = lit(c.sujet);
  const lp = lit(c.predicat);
  const regions: NomRegion[] = [];
  for (let r = 0; r < 8; r++) {
    const x = (((r >> ls.i) & 1) === 1) === ls.pos;
    const y = (((r >> lp.i) & 1) === 1) === lp.pos;
    const dedans = c.type === "A" || c.type === "O" ? x && !y : x && y;
    if (dedans) regions.push(nomRegion(r, ["S", "P", "M"]));
  }
  return { genre: c.type === "A" || c.type === "E" ? "vide" : "habite", regions: regions.sort((a, b) => REGIONS.indexOf(a) - REGIONS.indexOf(b)) };
}

export type EtatVenn = { regions: Record<NomRegion, EtatRegion>; croix: NomRegion[][]; incoherent: boolean };
export type EtapeVenn = EtatVenn & { libelle: string; /** Les régions que l'étape vient de toucher. */ touchees: NomRegion[] };

const ordre = (rs: NomRegion[]) => [...rs].sort((a, b) => REGIONS.indexOf(a) - REGIONS.indexOf(b));

/** L'état d'un diagramme : des régions hachurées, et des croix (chacune : au moins une de ces régions est habitée). */
export function etatVenn(vides: Set<NomRegion>, croix: NomRegion[][]): EtatVenn {
  const restes = croix.map((c) => ordre(c.filter((r) => !vides.has(r))));
  const incoherent = restes.some((x) => x.length === 0);
  const habitees = new Set(restes.filter((x) => x.length === 1).map((x) => x[0]));
  const vus = new Set<string>();
  const disj = restes
    .filter((x) => x.length > 1 && !x.some((r) => habitees.has(r)))
    .filter((x) => (vus.has(x.join("|")) ? false : (vus.add(x.join("|")), true)))
    .sort((a, b) => a.join("|").localeCompare(b.join("|")));
  const regions = {} as Record<NomRegion, EtatRegion>;
  for (const r of REGIONS) regions[r] = vides.has(r) ? "vide" : habitees.has(r) ? "habitee" : "inconnue";
  return { regions, croix: disj, incoherent };
}

export const diagrammeVide = (): EtatVenn => etatVenn(new Set(), []);

/** Les prémisses tracées l'une après l'autre (les universelles d'abord), comme le fait le moteur. */
export function etapesVenn(s: Syllogisme, pdv: PointDeVue): EtapeVenn[] {
  const ev = evaluationDe(s, pdv);
  const roles: Roles = { S: ev.analyse.mineur, P: ev.analyse.majeur, M: ev.analyse.moyen };
  const prem = [
    { nom: "majeure", c: s.majeure },
    { nom: "mineure", c: s.mineure },
  ].map((p) => ({ ...p, ...regionsDeLaProposition(p.c, roles) }));
  const ordonnees = [...prem.filter((p) => p.genre === "vide"), ...prem.filter((p) => p.genre === "habite")];
  const permute = ordonnees[0].nom !== "majeure";
  const etapes: EtapeVenn[] = [{ ...diagrammeVide(), libelle: "On part d'un diagramme vide : les trois cercles se recoupent en huit régions, et rien n'est encore dit sur aucune.", touchees: [] }];
  const vides = new Set<NomRegion>();
  const croix: NomRegion[][] = [];
  const rang = ["D'abord", "Ensuite"];
  ordonnees.forEach((p, i) => {
    let libelle: string;
    if (p.genre === "vide") {
      p.regions.forEach((r) => vides.add(r));
      libelle = `${rang[i]}, la ${p.nom} ${dit(p.c)} : elle vide ${liste(p.regions)}, qu'on hachure.`;
    } else {
      croix.push(p.regions);
      const restantes = p.regions.filter((r) => !vides.has(r));
      libelle =
        restantes.length === 1
          ? `${rang[i]}, la ${p.nom} ${dit(p.c)} : elle exige un individu dans ${liste(p.regions, "ou")} ; une de ces régions étant déjà hachurée, la croix se place dans ${restantes[0]}.`
          : `${rang[i]}, la ${p.nom} ${dit(p.c)} : elle exige un individu dans ${liste(p.regions, "ou")}. On pose une croix sur la ligne qui les sépare : elle est dans l'une ou l'autre, on ne sait pas laquelle.`;
    }
    if (i === 0 && permute) libelle += " (On trace toujours la universelle en premier : les croix se placent ensuite en tenant compte des régions hachurées.)";
    etapes.push({ ...etatVenn(vides, croix), libelle, touchees: p.regions });
  });
  if (pdv === "traditionnel") {
    const tous: NomRegion[][] = (["S", "P", "M"] as const).map((k) => REGIONS.filter((r) => cerclesDe(r)[k]));
    croix.push(...tous);
    etapes.push({ ...etatVenn(vides, croix), libelle: `Portée existentielle (point de vue traditionnel) : les trois termes ${liste([roles.S, roles.P, roles.M].map(guil))} ne sont pas vides ; il y a donc au moins un individu dans chaque cercle, hors des régions hachurées.`, touchees: [] });
  }
  return etapes;
}

/** Ce que dit le diagramme (celui du moteur) sur la conclusion : se lit-elle dessus ? */
export function lectureConclusion(s: Syllogisme, pdv: PointDeVue): { lit: boolean; cibles: NomRegion[]; texte: string } {
  const d = diagrammeVenn(s, pdv);
  const lit = lireSurDiagramme(d, s.conclusion) === "vraie";
  const { genre, regions: cibles } = regionsDeLaProposition(s.conclusion, d.termes);
  const c = dit(s.conclusion);
  if (d.incoherent) return { lit, cibles, texte: "Les prémisses se contredisent : on peut tout en conclure." };
  let texte: string;
  if (genre === "vide") {
    const pasHachurees = cibles.filter((r) => d.regions[r] !== "vide");
    texte = lit
      ? `${maj1(c)} dit que ${liste(cibles)} sont vides : elles sont toutes hachurées. La conclusion se lit sur le diagramme.`
      : `${maj1(c)} dit que ${liste(cibles)} sont vides, mais ${liste(pasHachurees)} ${pasHachurees.length > 1 ? "ne sont pas hachurées" : "n'est pas hachurée"} : le diagramme n'impose pas la conclusion.`;
  } else {
    const croixLa = cibles.filter((r) => d.regions[r] === "habitee");
    const ligne = d.disjonctions.find((dj) => dj.every((r) => cibles.includes(r)));
    texte = lit
      ? croixLa.length
        ? `${maj1(c)} exige un individu dans ${liste(cibles, "ou")} : il y a une croix dans ${croixLa[0]}. La conclusion se lit sur le diagramme.`
        : `${maj1(c)} exige un individu dans ${liste(cibles, "ou")} : la croix posée sur la ligne entre ${liste(ligne ?? [])} est dans cette zone, quel que soit son côté. La conclusion se lit sur le diagramme.`
      : `${maj1(c)} exige un individu dans ${liste(cibles, "ou")}, mais aucune croix n'y est assurément : ${d.disjonctions.length || REGIONS.some((r) => d.regions[r] === "habitee") ? "les croix du diagramme peuvent tomber hors de cette zone" : "le diagramme n'a aucune croix"}.`;
  }
  return { lit, cibles, texte };
}

export function corrigerVenn(e: { syllogisme: Syllogisme; pointDeVue: PointDeVue }, saisie: SaisieDiagramme, lit: boolean | null): Verdict & { fautives: NomRegion[]; parQuestion: { diagramme: boolean; lecture: boolean } } {
  const ev = evaluationDe(e.syllogisme, e.pointDeVue);
  const roles: Roles = { S: ev.analyse.mineur, P: ev.analyse.majeur, M: ev.analyse.moyen };
  const v = verifierDiagramme(saisie, e.syllogisme, e.pointDeVue);
  const lecture = lectureConclusion(e.syllogisme, e.pointDeVue);
  const fautives = v.erreurs.flatMap((x) => (x.region ? [x.region] : []));
  const diagramme = v.correct;
  const lectureJuste = lit === lecture.lit;
  const details: string[] = [];
  for (const x of v.erreurs) details.push(x.region ? `${x.message} Cette région est ${decrireRegion(x.region, roles)}.` : x.message);
  if (!diagramme) details.push(...diagrammeVenn(e.syllogisme, e.pointDeVue).etapes.map((t, i) => (i === 0 ? `Le diagramme attendu : ${t}` : t)));
  if (lit === null) details.push("Tu n'as pas dit si la conclusion se lit sur le diagramme.");
  else if (!lectureJuste) details.push(`Tu as dit que la conclusion ${lit ? "se lit" : "ne se lit pas"} sur le diagramme : c'est l'inverse.`);
  details.push(lecture.texte);
  if (lecture.lit && !ev.valide) details.push("Attention : le diagramme contient la conclusion, donc le syllogisme est valide.");
  details.push(lecture.lit ? `Le syllogisme est donc valide (${NOM_PDV_COURT[e.pointDeVue]}).` : `Le syllogisme est donc invalide (${NOM_PDV_COURT[e.pointDeVue]}) : la conclusion ne découle pas des seules prémisses.`);
  const juste = diagramme && lectureJuste;
  return {
    juste,
    message: juste
      ? `Juste : le diagramme est exact et la conclusion ${lecture.lit ? "s'y lit" : "ne s'y lit pas"}.`
      : !diagramme
        ? `Le diagramme n'est pas exact : ${v.erreurs.length === 1 ? "une erreur" : `${v.erreurs.length} erreurs`}.`
        : "Le diagramme est exact, mais la lecture de la conclusion ne l'est pas.",
    details,
    attendu: lecture.lit ? "la conclusion se lit sur le diagramme" : "la conclusion ne se lit pas sur le diagramme",
    fautives,
    parQuestion: { diagramme, lecture: lectureJuste },
  };
}
