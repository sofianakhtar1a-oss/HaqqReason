/*
 * Les exercices des logiques à plusieurs valeurs (Łukasiewicz, Kleene, Priest, Bochvar, Belnap–Dunn, Gödel), de la
 * logique floue et de la logique intuitionniste : table dans une matrice, valeur d'une formule, tautologie,
 * conséquence, degré flou, forcing dans un modèle de Kripke, prouvabilité avec contre-modèle. La clé est toujours
 * calculée par le moteur (semantique/matrices, floue, intuitionniste) et chaque verdict explique en français.
 */
import type { ExercicesValeurs, ModeleIntSaisi } from "../contenu/types-valeurs";
import { analyser } from "../syntaxe/analyseur";
import { enfants, type Formule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import type { LangageId } from "../syntaxe/langages";
import { comparerNoms } from "../syntaxe/outils";
import { variables } from "../semantique/classique";
import { valeurFloue, valeurFloueTexte, type TNorme } from "../semantique/floue";
import {
  ecrireArbreG4,
  fermetureOrdre,
  force,
  type ModeleIntuitionniste,
  prouvableIntuitionniste,
  verifierMonotonie,
} from "../semantique/intuitionniste";
import {
  consequenceMatrice,
  godel,
  lukasiewicz,
  type Matrice,
  MATRICES,
  post,
  tableMatrice,
  type TableMatrice,
  tautologieMatrice,
  valeurMatrice,
  type ValuationMatrice,
  valuationsMatrice,
} from "../semantique/matrices";
import type { Verdict } from "./corriger";

export type { ModeleIntuitionniste, TNorme, ValuationMatrice };

type E<T extends ExercicesValeurs["type"]> = Extract<ExercicesValeurs, { type: T }> & { l?: LangageId };

/* ====================================================================================================
 * Outils communs
 * ==================================================================================================== */

/** La matrice désignée par son identifiant : une de `MATRICES`, ou « Ln », « Gn », « Pn » (Łukasiewicz, Gödel, Post à n valeurs). */
export function matriceDe(id: string): Matrice {
  if (Object.hasOwn(MATRICES, id)) return MATRICES[id];
  const m = /^([LGP])(\d+)$/.exec(id);
  if (m) return (m[1] === "L" ? lukasiewicz : m[1] === "G" ? godel : post)(Number(m[2]));
  throw new Error(`Matrice inconnue dans le contenu : « ${id} ».`);
}

export function lireFormule(source: string, l: LangageId): Formule {
  const r = analyser(source, l);
  if (!r.ok) throw new Error(`Formule illisible dans le contenu : « ${source} » (${r.erreur.message})`);
  return r.valeur;
}

const direN = (v: ValuationMatrice) =>
  Object.keys(v)
    .sort(comparerNoms)
    .map((x) => `${x} = ${v[x]}`)
    .join(", ");

const designees = (M: Matrice) => (M.designees.length === 1 ? `la seule valeur désignée est ${M.designees[0]}` : `les valeurs désignées sont ${M.designees.join(", ")}`);

type OpN = "non" | "et" | "ou" | "imp" | "eq" | "xor" | "nand" | "nor";

/** La règle du connecteur dans la matrice, en une phrase (pour expliquer un calcul). */
export function regleConnecteur(M: Matrice, op: OpN): string {
  const id = M.id;
  const luk = /^L\d+$/.test(id);
  const kleene = id === "K3" || id === "LP";
  const pareil = (nom: string) => `${nom} se calcule comme ci-dessus`;
  switch (op) {
    case "non":
      if (luk) return "dans Łukasiewicz, ¬a = 1 − a";
      if (id === "K3") return "dans Kleene, ¬ échange 1 et 0 et laisse ½ inchangé";
      if (id === "LP") return "dans LP, ¬ échange V et F et laisse B inchangé";
      if (id === "G3") return "dans Gödel, ¬a vaut 1 si a = 0, et 0 dans tous les autres cas";
      if (id === "B3") return "dans Bochvar, ¬ échange V et F ; A reste A";
      if (id === "FDE") return "dans FDE, ¬ échange « dit vrai » et « dit faux » (V et F s'échangent, B et N restent)";
      return "¬ échange 1 et 0";
    case "et":
      if (id === "B3") return "dans Bochvar, si l'un des deux est A le résultat est A ; sinon c'est la table classique";
      if (id === "FDE") return "dans FDE, a ∧ b dit vrai si les deux disent vrai, et dit faux si l'un des deux dit faux";
      return "∧ prend la plus petite des deux valeurs";
    case "ou":
      if (id === "B3") return "dans Bochvar, si l'un des deux est A le résultat est A ; sinon c'est la table classique";
      if (id === "FDE") return "dans FDE, a ∨ b dit vrai si l'un des deux dit vrai, et dit faux si les deux disent faux";
      return "∨ prend la plus grande des deux valeurs";
    case "imp":
      if (luk) return "dans Łukasiewicz, a → b = min(1, 1 − a + b)";
      if (kleene || id === "FDE") return "dans cette logique, a → b = ¬a ∨ b";
      if (id === "G3") return "dans Gödel, a → b vaut 1 si a ≤ b, et b sinon";
      if (id === "B3") return "dans Bochvar, si l'un des deux est A le résultat est A ; sinon c'est la table classique";
      return "a → b vaut 0 seulement si a = 1 et b = 0";
    case "eq":
      if (luk) return "dans Łukasiewicz, a ↔ b = min(a → b, b → a), soit 1 − |a − b|";
      if (id === "B3") return "dans Bochvar, si l'un des deux est A le résultat est A ; sinon V quand les deux valeurs sont égales, F sinon";
      return "a ↔ b = (a → b) ∧ (b → a)";
    case "xor":
      return "a ⊕ b = ¬(a ↔ b)";
    case "nand":
      return "a ↑ b = ¬(a ∧ b)";
    case "nor":
      return "a ↓ b = ¬(a ∨ b)";
  }
  return pareil("ce connecteur");
}

/** Pourquoi la sous-formule `g` prend cette valeur : ses arguments, puis la règle. */
export function raisonCaseN(g: Formule, v: ValuationMatrice, M: Matrice): string {
  const val = (x: Formule) => valeurMatrice(x, v, M);
  if (g.t === "un" && g.op === "non") return `${ecrire(g.f)} vaut ${val(g.f)} ; ${regleConnecteur(M, "non")}.`;
  if (g.t === "bin" && ["et", "ou", "imp", "eq", "xor", "nand", "nor"].includes(g.op))
    return `${ecrire(g.g)} vaut ${val(g.g)} et ${ecrire(g.d)} vaut ${val(g.d)} ; ${regleConnecteur(M, g.op as OpN)}.`;
  if (g.t === "vrai") return `⊤ vaut toujours ${M.valeurs[0]}, la valeur la plus haute.`;
  if (g.t === "faux") return `⊥ vaut toujours ${M.valeurs[M.valeurs.length - 1]}, la valeur la plus basse.`;
  return "";
}

/** Le calcul pas à pas : chaque sous-formule non atomique, des plus petites à la formule entière. */
export function etapesN(phi: Formule, v: ValuationMatrice, M: Matrice): { formule: Formule; valeur: string; texte: string }[] {
  const sortie: { formule: Formule; valeur: string; texte: string }[] = [];
  const vues = new Set<string>();
  const parcourir = (g: Formule) => {
    enfants(g).forEach(parcourir);
    if (g.t === "atome" || g.t === "meta") return;
    const k = ecrire(g);
    if (vues.has(k)) return;
    vues.add(k);
    const valeur = valeurMatrice(g, v, M);
    sortie.push({ formule: g, valeur, texte: `${k} vaut ${valeur} : ${raisonCaseN(g, v, M)}` });
  };
  parcourir(phi);
  return sortie;
}

/** Le calcul en lignes de texte, précédé de la valuation. */
export function expliquerValeurN(phi: Formule, v: ValuationMatrice, M: Matrice): string[] {
  const vars = Object.keys(v).sort(comparerNoms);
  const debut = vars.length ? [`Avec ${direN(v)} :`] : [];
  const etapes = etapesN(phi, v, M).map((x) => x.texte);
  return [...debut, ...(etapes.length ? etapes : [`${ecrire(phi)} vaut ${valeurMatrice(phi, v, M)}.`])];
}

/* ====================================================================================================
 * Table dans une matrice
 * ==================================================================================================== */

export function tableAttendueN(e: E<"table-n">): TableMatrice {
  const l = e.l ?? "prop";
  return tableMatrice(
    e.formules.map((x) => lireFormule(x, l)),
    matriceDe(e.matrice),
    e.colonnes ?? "finales",
  );
}

/** Chaque case juste ou fausse ; l'explication des premières cases fausses. `cases[i][j]` : valeur de la j-ième colonne de formule, ligne i (null : vide). */
export function corrigerTableN(e: E<"table-n">, cases: (string | null)[][]): { verdict: Verdict; erreurs: boolean[][] } {
  const M = matriceDe(e.matrice);
  const t = tableAttendueN(e);
  const nv = t.variables.length;
  const erreurs = t.lignes.map((ligne, i) => ligne.valeurs.slice(nv).map((v, j) => cases[i]?.[j] !== v));
  const nb = erreurs.flat().filter(Boolean).length;
  const details: string[] = [];
  for (let i = 0; i < erreurs.length && details.length < 3; i++)
    for (let j = 0; j < erreurs[i].length && details.length < 3; j++)
      if (erreurs[i][j]) {
        const col = t.colonnes[nv + j];
        const donnee = cases[i]?.[j];
        details.push(`Ligne ${i + 1} (${direN(t.lignes[i].valuation)}) : ${ecrire(col)} vaut ${t.lignes[i].valeurs[nv + j]}${donnee ? `, pas ${donnee}` : ", et la case est vide"}. ${raisonCaseN(col, t.lignes[i].valuation, M)}`);
      }
  if (nb > details.length) details.push(`Il y a ${nb - details.length} autre${nb - details.length > 1 ? "s" : ""} case${nb - details.length > 1 ? "s" : ""} fausse${nb - details.length > 1 ? "s" : ""} : elles sont marquées dans la table.`);
  return {
    verdict: {
      juste: nb === 0,
      message: nb === 0 ? "Juste : toute la table est bonne." : `${nb} case${nb > 1 ? "s" : ""} fausse${nb > 1 ? "s" : ""}.`,
      details: nb === 0 ? [`Les valeurs sont celles de ${M.nom} ; ${designees(M)}.`] : details,
    },
    erreurs,
  };
}

/* ====================================================================================================
 * Valeur, tautologie, conséquence
 * ==================================================================================================== */

export function valeurAttendueN(e: E<"valeur-n">): string {
  const l = e.l ?? "prop";
  return valeurMatrice(lireFormule(e.formule, l), e.valuation, matriceDe(e.matrice));
}

export function corrigerValeurN(e: E<"valeur-n">, reponse: string): Verdict {
  const M = matriceDe(e.matrice);
  const phi = lireFormule(e.formule, e.l ?? "prop");
  const bonne = valeurMatrice(phi, e.valuation, M);
  const juste = reponse === bonne;
  const des = M.designees.includes(bonne) ? "désignée" : "non désignée";
  return {
    juste,
    message: juste ? `Juste : ${ecrire(phi)} vaut ${bonne}.` : `Non : ${ecrire(phi)} vaut ${bonne}, pas ${reponse}.`,
    details: [...expliquerValeurN(phi, e.valuation, M), `La valeur ${bonne} est ${des} dans ${M.nom}.`],
    attendu: bonne,
  };
}

export function corrigerTautologieN(e: E<"tautologie-n">, reponse: { tautologie: boolean; valuation?: ValuationMatrice }): Verdict {
  const M = matriceDe(e.matrice);
  const phi = lireFormule(e.formule, e.l ?? "prop");
  const r = tautologieMatrice(phi, M);
  const vars = variables(phi);
  const nbLignes = Math.pow(M.valeurs.length, vars.length);
  if (r.valide) {
    const bas = M.valeurs.slice().reverse().find((x) => valuationsMatrice(vars, M).some((v) => valeurMatrice(phi, v, M) === x)) ?? M.designees[0];
    const pourquoi = `${ecrire(phi)} est désignée sous chacune des ${nbLignes} valuations (${designees(M)}) ; sa valeur la plus basse est ${bas}. C'est une tautologie de ${M.nom}.`;
    return reponse.tautologie
      ? { juste: true, message: "Juste : c'est une tautologie.", details: [pourquoi] }
      : { juste: false, message: "Non : c'est une tautologie.", details: [pourquoi, "Aucune valuation ne la rend non désignée : il n'y a pas de contre-valuation à trouver."] };
  }
  const ce = r.contreExemple!;
  const direCe = `Avec ${direN(ce)}, ${ecrire(phi)} vaut ${r.valeur}, valeur non désignée (${designees(M)}).`;
  if (reponse.tautologie) return { juste: false, message: "Non : ce n'est pas une tautologie.", details: [direCe, ...etapesN(phi, ce, M).map((x) => x.texte)] };
  if (!reponse.valuation) return { juste: true, message: "Juste : ce n'est pas une tautologie.", details: [direCe] };
  const v = reponse.valuation;
  const val = valeurMatrice(phi, v, M);
  if (M.designees.includes(val))
    return {
      juste: false,
      message: "Ce n'est pas une tautologie, mais ta valuation ne le montre pas.",
      details: [`Avec ${direN(v)}, ${ecrire(phi)} vaut ${val}, qui est désignée : il faut une valuation qui donne une valeur non désignée.`, ...expliquerValeurN(phi, v, M).slice(1), `Une valuation qui marche : ${direN(ce)} (valeur ${r.valeur}).`],
    };
  return { juste: true, message: "Juste : ce n'est pas une tautologie, et ta valuation le montre.", details: [`Avec ${direN(v)}, ${ecrire(phi)} vaut ${val}, qui n'est pas désignée.`, ...expliquerValeurN(phi, v, M).slice(1)] };
}

export function corrigerConsequenceN(e: E<"consequence-n">, reponse: { valide: boolean; contreExemple?: ValuationMatrice }): Verdict {
  const l = e.l ?? "prop";
  const M = matriceDe(e.matrice);
  const ps = e.premisses.map((p) => lireFormule(p, l));
  const c = lireFormule(e.conclusion, l);
  const r = consequenceMatrice(ps, c, M);
  const des = (x: string) => (M.designees.includes(x) ? "désignée" : "non désignée");
  if (r.valide) {
    const pourquoi = `Sous toute valuation qui rend toutes les prémisses désignées (${designees(M)}), la conclusion ${ecrire(c)} est désignée aussi : la désignation est préservée.`;
    return reponse.valide ? { juste: true, message: "Juste : l'argument est valide.", details: [pourquoi] } : { juste: false, message: "Non : l'argument est valide.", details: [pourquoi, "Il n'existe aucune valuation qui désigne les prémisses sans désigner la conclusion."] };
  }
  const ce = r.contreExemple!;
  const vp = r.valeurs!.premisses;
  const direCe = `Avec ${direN(ce)}, ${ps.map((p, i) => `${ecrire(p)} vaut ${vp[i]}`).join(", ")} (toutes désignées), mais ${ecrire(c)} vaut ${r.valeurs!.conclusion}, non désignée.`;
  if (reponse.valide) return { juste: false, message: "Non : l'argument n'est pas valide.", details: [direCe] };
  if (!reponse.contreExemple) return { juste: true, message: "Juste : l'argument n'est pas valide.", details: [direCe] };
  const v = reponse.contreExemple;
  const valP = ps.map((p) => valeurMatrice(p, v, M));
  const k = valP.findIndex((x) => !M.designees.includes(x));
  if (k >= 0)
    return { juste: false, message: "L'argument n'est pas valide, mais ton contre-exemple ne convient pas.", details: [`Avec ${direN(v)}, la prémisse ${ecrire(ps[k])} vaut ${valP[k]}, valeur ${des(valP[k])} : un contre-exemple désigne toutes les prémisses.`, ...expliquerValeurN(ps[k], v, M).slice(1), `Un contre-exemple qui marche : ${direN(ce)}.`] };
  const vc = valeurMatrice(c, v, M);
  if (M.designees.includes(vc))
    return { juste: false, message: "L'argument n'est pas valide, mais ton contre-exemple ne convient pas.", details: [`Avec ${direN(v)}, la conclusion ${ecrire(c)} vaut ${vc}, qui est désignée : un contre-exemple ne la désigne pas.`, ...expliquerValeurN(c, v, M).slice(1), `Un contre-exemple qui marche : ${direN(ce)}.`] };
  return { juste: true, message: "Juste : l'argument n'est pas valide, et ton contre-exemple le montre.", details: [`Avec ${direN(v)}, toutes les prémisses sont désignées et la conclusion vaut ${vc}, non désignée.`] };
}

/* ====================================================================================================
 * Logique floue
 * ==================================================================================================== */

export const NOMS_TNORMES: Record<TNorme, string> = { lukasiewicz: "Łukasiewicz", godel: "Gödel", produit: "produit" };

/** Un degré lu dans la saisie de l'élève : « 0,25 », « 0.25 », « 1/4 », « 25 % ». null si illisible. */
export function lireDegre(texte: string): number | null {
  const s = texte.trim().replace(/\s+/g, "").replace(/,/g, ".");
  let m = /^(\d*\.?\d+|\d+\.)\/(\d*\.?\d+|\d+\.)$/.exec(s);
  if (m) {
    const d = Number(m[2]);
    return d === 0 ? null : Number(m[1]) / d;
  }
  m = /^(\d*\.?\d+|\d+\.)(%?)$/.exec(s);
  if (m) return m[2] ? Number(m[1]) / 100 : Number(m[1]);
  return null;
}

/** Un degré en français : 0,25 ; une fraction qui ne s'écrit pas en décimal devient « 1/3 ≈ 0,333 ». */
export function texteDegre(fraction: string): string {
  const m = /^(\d+)(?:\/(\d+))?$/.exec(fraction);
  if (!m) return fraction;
  const n = Number(m[1]);
  const d = Number(m[2] ?? "1");
  let r = d;
  while (r % 2 === 0) r /= 2;
  while (r % 5 === 0) r /= 5;
  const virgule = (x: number) => String(x).replace(".", ",");
  return r === 1 ? virgule(n / d) : `${fraction} ≈ ${virgule(Math.round((n / d) * 1000) / 1000)}`;
}

export const nombreEnTexte = (x: number) => String(x).replace(".", ",");

/** La règle d'un connecteur flou pour une t-norme. */
export function regleFloue(t: TNorme, op: string): string {
  const L = t === "lukasiewicz";
  switch (op) {
    case "non":
      return L ? "¬a = 1 − a" : "¬a vaut 1 si a = 0, et 0 sinon";
    case "et":
      return "a ∧ b = min(a, b)";
    case "ou":
      return "a ∨ b = max(a, b)";
    case "fet":
      return L ? "a ⊗ b = max(0, a + b − 1)" : t === "godel" ? "a ⊗ b = min(a, b)" : "a ⊗ b = a × b";
    case "fou":
      return L ? "a ⊕ b = min(1, a + b)" : t === "godel" ? "a ⊕ b = max(a, b)" : "a ⊕ b = a + b − a × b";
    case "imp":
      return L ? "a → b = min(1, 1 − a + b)" : t === "godel" ? "a → b = 1 si a ≤ b, sinon b" : "a → b = 1 si a ≤ b, sinon b / a";
    case "eq":
      return "a ↔ b = min(a → b, b → a)";
  }
  return "";
}

/** Le calcul pas à pas d'une formule floue. */
export function etapesFloue(phi: Formule, v: Record<string, number>, t: TNorme): string[] {
  const sortie: string[] = [];
  const vues = new Set<string>();
  const val = (g: Formule) => texteDegre(valeurFloueTexte(g, v, t));
  const parcourir = (g: Formule) => {
    enfants(g).forEach(parcourir);
    if (g.t === "atome" || g.t === "meta") return;
    const k = ecrire(g);
    if (vues.has(k)) return;
    vues.add(k);
    if (g.t === "un") sortie.push(`${k} = ${val(g)} : ${ecrire(g.f)} = ${val(g.f)} ; ${regleFloue(t, "non")}.`);
    else if (g.t === "bin") sortie.push(`${k} = ${val(g)} : ${ecrire(g.g)} = ${val(g.g)} et ${ecrire(g.d)} = ${val(g.d)} ; ${regleFloue(t, g.op as string)}.`);
    else sortie.push(`${k} = ${val(g)}.`);
  };
  parcourir(phi);
  return sortie;
}

export function corrigerFloue(e: E<"floue">, texte: string): Verdict {
  const phi = lireFormule(e.formule, e.l ?? "floue");
  const vrai = valeurFloue(phi, e.valuation, e.tnorme);
  const exact = texteDegre(valeurFloueTexte(phi, e.valuation, e.tnorme));
  const donnees = Object.keys(e.valuation)
    .sort(comparerNoms)
    .map((x) => `${x} = ${nombreEnTexte(e.valuation[x])}`)
    .join(", ");
  const details = [`Avec ${donnees}, dans la logique de ${NOMS_TNORMES[e.tnorme]} :`, ...etapesFloue(phi, e.valuation, e.tnorme)];
  const x = lireDegre(texte);
  if (x === null) return { juste: false, message: "Je ne comprends pas ta réponse : écris un nombre comme 0,25 ou une fraction comme 1/4.", details, attendu: exact };
  if (x > 1 + 1e-12) return { juste: false, message: "Un degré est un nombre entre 0 et 1.", details, attendu: exact };
  const juste = Math.abs(x - vrai) <= 0.005 + 1e-12;
  return { juste, message: juste ? `Juste : ${ecrire(phi)} vaut ${exact}.` : `Non : ${ecrire(phi)} vaut ${exact}.`, details, attendu: exact };
}

/* ====================================================================================================
 * Logique intuitionniste
 * ==================================================================================================== */

export const versModeleInt = (m: ModeleIntSaisi): ModeleIntuitionniste => ({ mondes: [...m.mondes], ordre: m.ordre.map(([a, b]) => [a, b]), valuation: Object.fromEntries(Object.entries(m.valuation).map(([p, ws]) => [p, [...ws]])) });

const liste = (xs: string[]) => (xs.length === 0 ? "aucun monde" : xs.join(", "));

/** Pourquoi le monde w force (ou ne force pas) φ : on descend dans ce qui décide. */
export function expliquerForce(M: ModeleIntuitionniste, w: string, phi: Formule, profondeur = 3): string[] {
  const apres = fermetureOrdre(M).get(w) ?? [w];
  const v = force(M, w, phi);
  const f = ecrire(phi);
  const verbe = v ? "force" : "ne force pas";
  const sortie: string[] = [];
  const descendre = (u: string, psi: Formule) => {
    if (profondeur > 1) sortie.push(...expliquerForce(M, u, psi, profondeur - 1));
  };
  const prolongent = `les mondes qui prolongent ${w} (${w} compris : ${liste(apres)})`;
  switch (phi.t) {
    case "atome":
    case "meta": {
      const ou = (M.valuation[phi.nom] ?? []).slice().sort(comparerNoms);
      sortie.push(`${w} ${verbe} ${f} : la valuation rend ${f} vrai en ${liste(ou)}${v ? "" : `, mais pas en ${w}`}.`);
      break;
    }
    case "vrai":
      sortie.push(`${w} force ⊤ : tout monde le force.`);
      break;
    case "faux":
      sortie.push(`${w} ne force pas ⊥ : aucun monde ne le force.`);
      break;
    case "un":
      if (phi.op === "non") {
        if (v) sortie.push(`${w} force ${f} : aucun des ${prolongent} ne force ${ecrire(phi.f)}. ¬ ne dit pas « ${ecrire(phi.f)} est faux ici » mais « ${ecrire(phi.f)} ne sera jamais vrai ».`);
        else {
          const u = apres.find((x) => force(M, x, phi.f)) as string;
          sortie.push(`${w} ne force pas ${f} : ${u === w ? `${w} force déjà ${ecrire(phi.f)}` : `le monde ${u}, qui prolonge ${w}, force ${ecrire(phi.f)}`}.`);
          descendre(u, phi.f);
        }
      }
      break;
    case "bin": {
      const a = force(M, w, phi.g);
      if (phi.op === "et") {
        sortie.push(v ? `${w} force ${f} : il force ${ecrire(phi.g)} et il force ${ecrire(phi.d)}.` : `${w} ne force pas ${f} : il ne force pas ${ecrire(a ? phi.d : phi.g)}.`);
        if (!v) descendre(w, a ? phi.d : phi.g);
      } else if (phi.op === "ou") {
        sortie.push(v ? `${w} force ${f} : il force ${ecrire(a ? phi.g : phi.d)} (une disjonction forcée demande que l'un des deux membres le soit, ici même).` : `${w} ne force pas ${f} : il ne force ni ${ecrire(phi.g)} ni ${ecrire(phi.d)}. Même si l'un des deux sera forcé plus tard, cela ne suffit pas.`);
        if (!v) {
          descendre(w, phi.g);
          descendre(w, phi.d);
        }
      } else if (phi.op === "imp") {
        if (v) {
          const forcent = apres.filter((x) => force(M, x, phi.g));
          sortie.push(`${w} force ${f} : parmi ${prolongent}, ceux qui forcent ${ecrire(phi.g)} sont ${liste(forcent)}${forcent.length ? ` ; chacun force aussi ${ecrire(phi.d)}` : ""}.`);
        } else {
          const u = apres.find((x) => force(M, x, phi.g) && !force(M, x, phi.d)) as string;
          sortie.push(`${w} ne force pas ${f} : le monde ${u}${u === w ? "" : `, qui prolonge ${w},`} force ${ecrire(phi.g)} sans forcer ${ecrire(phi.d)}.`);
          descendre(u, phi.d);
        }
      } else if (phi.op === "eq") {
        if (v) sortie.push(`${w} force ${f} : dans ${prolongent}, ${ecrire(phi.g)} et ${ecrire(phi.d)} sont forcées ensemble ou pas du tout.`);
        else {
          const u = apres.find((x) => force(M, x, phi.g) !== force(M, x, phi.d)) as string;
          const gu = force(M, u, phi.g);
          sortie.push(`${w} ne force pas ${f} : en ${u}, ${ecrire(gu ? phi.g : phi.d)} est forcée mais pas ${ecrire(gu ? phi.d : phi.g)}.`);
        }
      }
      break;
    }
    default:
      sortie.push(`${w} ${verbe} ${f}.`);
  }
  return sortie;
}

/** Le modèle écrit en une phrase (pour dire un contre-modèle). */
export function decrireModeleInt(M: ModeleIntuitionniste, monde?: string): string {
  const fleches = M.ordre.filter(([a, b]) => a !== b).map(([a, b]) => `${a} ≤ ${b}`);
  const vals = Object.keys(M.valuation)
    .sort(comparerNoms)
    .map((p) => `${p} est vrai en ${liste(M.valuation[p])}`);
  return `Mondes ${M.mondes.join(", ")}${fleches.length ? ` ; ordre : ${fleches.join(", ")}` : ""}${vals.length ? ` ; ${vals.join(" ; ")}` : ""}${monde ? ` ; monde visé : ${monde}` : ""}.`;
}

export function corrigerForce(e: E<"force">, reponse: boolean): Verdict {
  const M = versModeleInt(e.modele);
  const phi = lireFormule(e.formule, e.l ?? "prop");
  const v = force(M, e.monde, phi);
  return {
    juste: v === reponse,
    message: v === reponse ? `Juste : ${e.monde} ${v ? "force" : "ne force pas"} la formule.` : `Non : ${e.monde} ${v ? "force" : "ne force pas"} la formule.`,
    details: expliquerForce(M, e.monde, phi),
    attendu: v ? "Forcée" : "Pas forcée",
  };
}

export type ReponseProuvable = { prouvable: boolean; modele?: ModeleIntuitionniste; monde?: string };

/** Un contre-modèle de l'élève : bien formé, monotone, et le monde ne force pas φ. */
export function jugerContreModeleInt(M: ModeleIntuitionniste, monde: string, phi: Formule): { ok: boolean; details: string[] } {
  if (!M.mondes.includes(monde)) return { ok: false, details: ["Choisis le monde où la formule ne doit pas être forcée."] };
  const mono = verifierMonotonie(M);
  if (!mono.ok)
    return {
      ok: false,
      details: [
        mono.message,
        mono.temoin ? `Dans un modèle intuitionniste, ce qui est vrai le reste : si ${mono.temoin.atome} est vrai en ${mono.temoin.de}, il l'est en tout monde qui prolonge ${mono.temoin.de}. Ajoute ${mono.temoin.atome} en ${mono.temoin.vers}, ou retire-le de ${mono.temoin.de}.` : "",
      ].filter(Boolean),
    };
  if (force(M, monde, phi)) return { ok: false, details: [`Dans ton modèle, ${monde} force ${ecrire(phi)} : il faut un monde qui ne la force pas.`, ...expliquerForce(M, monde, phi, 2)] };
  return { ok: true, details: [`Dans ton modèle (monotone), ${monde} ne force pas ${ecrire(phi)}.`, ...expliquerForce(M, monde, phi, 2)] };
}

export function corrigerProuvableInt(e: E<"prouvable-int">, reponse: ReponseProuvable): Verdict {
  const phi = lireFormule(e.formule, e.l ?? "prop");
  const r = prouvableIntuitionniste(phi);
  if (r.prouvable === null) throw new Error(`Prouvabilité indécidée dans le contenu : « ${e.formule} ».`);
  if (r.prouvable) {
    const regle = r.arbre ? `Le calcul de séquents G4ip de Dyckhoff en trouve une preuve : le séquent ${r.arbre.sequent} se démontre, dernière règle appliquée : ${r.arbre.regle}.` : r.message;
    return reponse.prouvable
      ? { juste: true, message: "Juste : c'est prouvable en logique intuitionniste.", details: [regle] }
      : { juste: false, message: "Non : c'est prouvable en logique intuitionniste.", details: [regle, "Aucun modèle de Kripke ne peut la réfuter : en tout monde de tout modèle, elle est forcée. Un contre-modèle n'existe donc pas."] };
  }
  const cm = r.contreModele!;
  const dit = `Un contre-modèle : ${decrireModeleInt(cm.modele, cm.monde)}`;
  const pourquoi = expliquerForce(cm.modele, cm.monde, phi, 2);
  if (reponse.prouvable) return { juste: false, message: "Non : ce n'est pas prouvable en logique intuitionniste.", details: [dit, ...pourquoi] };
  if (!reponse.modele || !reponse.monde) return { juste: true, message: "Juste : ce n'est pas prouvable en logique intuitionniste.", details: [dit, ...pourquoi] };
  const j = jugerContreModeleInt(reponse.modele, reponse.monde, phi);
  if (!j.ok) return { juste: false, message: "Ce n'est pas prouvable, mais ton contre-modèle ne convient pas.", details: [...j.details, dit] };
  return { juste: true, message: "Juste : ce n'est pas prouvable, et ton contre-modèle le montre.", details: j.details };
}

/** La solution d'un exercice de prouvabilité : la preuve (texte) ou le contre-modèle. */
export function solutionProuvableInt(e: E<"prouvable-int">): { prouvable: true; preuve: string } | { prouvable: false; modele: ModeleIntuitionniste; monde: string } {
  const r = prouvableIntuitionniste(lireFormule(e.formule, e.l ?? "prop"));
  if (r.prouvable && r.arbre) return { prouvable: true, preuve: ecrireArbreG4(r.arbre) };
  if (r.contreModele) return { prouvable: false, modele: r.contreModele.modele, monde: r.contreModele.monde };
  throw new Error(`Prouvabilité indécidée dans le contenu : « ${e.formule} ».`);
}
