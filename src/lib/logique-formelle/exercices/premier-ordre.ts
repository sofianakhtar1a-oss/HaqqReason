/*
 * Les exercices propres au premier ordre : évaluer une formule dans une structure, construire un contre-modèle,
 * repérer les occurrences libres, substituer, unifier, mettre sous forme prénexe et sous forme de Skolem. Chaque
 * correction est calculée par le moteur et expliquée en français.
 */
import { analyser, analyserTerme } from "../syntaxe/analyseur";
import { type Formule, memeTerme, type Terme } from "../syntaxe/ast";
import { ecrire, ecrireTerme } from "../syntaxe/ecrire";
import type { LangageId } from "../syntaxe/langages";
import { occurrencesVariables } from "../syntaxe/liaisons";
import { alphaEquivalentes, comparerNoms, signature, substituer, variableFraiche, variablesLibres } from "../syntaxe/outils";
import { type Assignation, consequencePO, equivalentesPO, HorsStructure, satisfait, type Structure, valeurTerme } from "../semantique/premier-ordre";
import { unifier } from "../preuves/resolution";
import type { Verdict } from "./corriger";

/* ---------- Les structures écrites dans le contenu ---------- */

/** Une structure telle qu'on l'écrit dans un chapitre. */
export type StructureSaisie = {
  domaine: string[];
  constantes?: Record<string, string>;
  /** À une place : la liste des éléments ; à plusieurs places : la liste des n-uplets ; à zéro place : [[]] (vrai) ou [] (faux). */
  predicats?: Record<string, (string | string[])[]>;
  /** Pour chaque fonction : arguments joints par « , » → valeur. */
  fonctions?: Record<string, Record<string, string>>;
};

export function versStructure(s: StructureSaisie): Structure {
  const predicats: Record<string, Set<string>> = {};
  for (const [nom, ext] of Object.entries(s.predicats ?? {})) predicats[nom] = new Set(ext.map((u) => (Array.isArray(u) ? u.join(",") : u)));
  return { domaine: [...s.domaine], constantes: { ...(s.constantes ?? {}) }, fonctions: { ...(s.fonctions ?? {}) }, predicats };
}

export function versSaisie(M: Structure): StructureSaisie {
  const predicats: Record<string, (string | string[])[]> = {};
  for (const [nom, ext] of Object.entries(M.predicats)) {
    predicats[nom] = [...ext].sort().map((u) => (u.includes(",") ? u.split(",") : u === "" ? [] : u));
  }
  return { domaine: [...M.domaine], constantes: { ...M.constantes }, predicats, fonctions: { ...M.fonctions } };
}

/** Les symboles qu'une structure doit interpréter pour ces formules : constantes, prédicats et fonctions avec leur arité. */
export function signatureDe(fs: Formule[]): { constantes: string[]; predicats: [string, number][]; fonctions: [string, number][] } {
  const s = signature(...fs);
  const relationsUsuelles = new Set(["<", ">", "≤", "≥"]);
  return {
    constantes: [...s.constantes].filter((c) => !/^[0-9]+$/.test(c)).sort(comparerNoms),
    predicats: [...s.predicats.entries()].filter(([p]) => !relationsUsuelles.has(p) && p !== "E!").sort((a, b) => comparerNoms(a[0], b[0])),
    fonctions: [...s.fonctions.entries()].filter(([g]) => g !== "+" && g !== "×").sort((a, b) => comparerNoms(a[0], b[0])),
  };
}

/** Ce qui manque à une structure pour interpréter ces formules (null si rien ne manque). */
export function structureIncomplete(M: Structure, fs: Formule[]): string | null {
  const sig = signatureDe(fs);
  if (M.domaine.length === 0) return "Le domaine d'une structure n'est jamais vide.";
  for (const c of sig.constantes) if (!Object.hasOwn(M.constantes, c)) return `Dis quel élément nomme la constante ${c}.`;
  for (const [g, n] of sig.fonctions) {
    const table = M.fonctions[g] ?? {};
    const tous = n === 0 ? [[]] : produit(M.domaine, n);
    if (tous.some((u) => table[u.join(",")] === undefined)) return `Donne une valeur à la fonction ${g} pour chaque argument.`;
  }
  return null;
}

function produit(domaine: string[], n: number): string[][] {
  let sortie: string[][] = [[]];
  for (let i = 0; i < n; i++) sortie = sortie.flatMap((u) => domaine.map((d) => [...u, d]));
  return sortie;
}

/* ---------- Pourquoi une formule est vraie ou fausse dans une structure ---------- */

const vf = (b: boolean) => (b ? "vraie" : "fausse");

/** La formule, suivie des valeurs données à ses variables libres : « Rxy (avec x = 1, y = 2) ». */
function avec(f: Formule, g: Assignation): string {
  const libres = [...variablesLibres(f)].filter((x) => Object.hasOwn(g, x)).sort(comparerNoms);
  return libres.length ? `${F(f)} (avec ${libres.map((x) => `${x} = ${g[x]}`).join(", ")})` : F(f);
}

/** Une formule ou un terme dans le texte d'une explication : entre $…$, pour qu'il soit dessiné en couleurs. */
const F = (f: Formule) => `$${ecrire(f)}$`;
const T = (t: Terme) => `$${ecrireTerme(t)}$`;

/** L'explication, en quelques phrases, de la valeur d'une formule dans une structure. */
export function expliquerSatisfaction(f: Formule, M: Structure, g: Assignation = {}, profondeur = 3): string[] {
  const v = satisfait(f, M, g);
  const sortie: string[] = [];
  const descendre = (h: Formule, g2: Assignation) => {
    if (profondeur > 1) sortie.push(...expliquerSatisfaction(h, M, g2, profondeur - 1));
  };
  switch (f.t) {
    case "pred": {
      if (f.args.length === 0) {
        sortie.push(`$${f.nom}$ est ${vf(v)} dans la structure.`);
        break;
      }
      const vals = f.args.map((a) => valeurTerme(a, M, g));
      const quoi = vals.length === 1 ? `l'élément ${vals[0]}` : `le ${vals.length === 2 ? "couple" : "n-uplet"} (${vals.join(", ")})`;
      sortie.push(`${avec(f, g)} est ${vf(v)} : ${quoi} ${v ? "est" : "n'est pas"} dans l'extension de ${f.nom}.`);
      break;
    }
    case "egal": {
      const a = valeurTerme(f.g, M, g);
      const b = valeurTerme(f.d, M, g);
      sortie.push(`${avec(f, g)} est ${vf(v)} : ${T(f.g)} désigne ${a} et ${T(f.d)} désigne ${b}${v ? ", le même élément" : ", deux éléments différents"}.`);
      break;
    }
    case "vrai":
    case "faux":
      sortie.push(`${F(f)} est ${vf(v)} dans toute structure.`);
      break;
    case "un":
      if (f.op === "non") {
        sortie.push(`${avec(f, g)} est ${vf(v)}, car ${avec(f.f, g)} est ${vf(!v)}.`);
        descendre(f.f, g);
      }
      break;
    case "bin": {
      const a = satisfait(f.g, M, g);
      const b = satisfait(f.d, M, g);
      sortie.push(`${avec(f, g)} est ${vf(v)} : à gauche, ${F(f.g)} est ${vf(a)} ; à droite, ${F(f.d)} est ${vf(b)}.`);
      // On ne détaille que ce qui décide.
      if (f.op === "et") {
        if (!a) descendre(f.g, g);
        else if (!b) descendre(f.d, g);
      } else if (f.op === "ou") {
        if (a) descendre(f.g, g);
        else if (b) descendre(f.d, g);
      } else if (f.op === "imp") {
        if (!v) {
          descendre(f.g, g);
          descendre(f.d, g);
        }
      }
      break;
    }
    case "quant": {
      const x = f.v;
      const temoins = M.domaine.filter((d) => satisfait(f.f, M, { ...g, [x]: d }));
      const contre = M.domaine.filter((d) => !temoins.includes(d));
      const corps = F(f.f);
      if (f.q === "tout") {
        if (v) sortie.push(`${avec(f, g)} est vraie : ${corps} est vraie pour chaque valeur de ${x} (${M.domaine.join(", ")}).`);
        else {
          sortie.push(`${avec(f, g)} est fausse : pour ${x} = ${contre[0]}, ${corps} est fausse.`);
          descendre(f.f, { ...g, [x]: contre[0] });
        }
      } else if (f.q === "existe") {
        if (v) {
          sortie.push(`${avec(f, g)} est vraie : pour ${x} = ${temoins[0]}, ${corps} est vraie.`);
          descendre(f.f, { ...g, [x]: temoins[0] });
        } else sortie.push(`${avec(f, g)} est fausse : ${corps} est fausse pour chaque valeur de ${x} (${M.domaine.join(", ")}).`);
      } else {
        sortie.push(
          temoins.length === 1
            ? `${avec(f, g)} est vraie : seul ${x} = ${temoins[0]} rend ${corps} vraie.`
            : temoins.length === 0
              ? `${avec(f, g)} est fausse : aucune valeur de ${x} ne rend ${corps} vraie.`
              : `${avec(f, g)} est fausse : plusieurs valeurs de ${x} rendent ${corps} vraie (${temoins.join(", ")}).`,
        );
      }
      break;
    }
    default:
      sortie.push(`${F(f)} est ${vf(v)}.`);
  }
  return sortie;
}

/** Pour chaque élément du domaine, la valeur du corps d'une formule quantifiée (pour l'affichage). */
export function valeursDuCorps(f: Extract<Formule, { t: "quant" }>, M: Structure, g: Assignation = {}): { element: string; vraie: boolean }[] {
  return M.domaine.map((d) => ({ element: d, vraie: satisfait(f.f, M, { ...g, [f.v]: d }) }));
}

/* ---------- Les corrections ---------- */

function lire(source: string, l: LangageId): Formule {
  const r = analyser(source, l);
  if (!r.ok) throw new Error(`Formule illisible dans le contenu : « ${source} » (${r.erreur.message})`);
  return r.valeur;
}

/** Une structure décrite en une ligne (pour les explications). */
export function decrire(M: Structure): string {
  const morceaux = [`domaine {${M.domaine.join(", ")}}`];
  for (const [c, d] of Object.entries(M.constantes).sort((a, b) => comparerNoms(a[0], b[0]))) morceaux.push(`${c} = ${d}`);
  for (const [p, ext] of Object.entries(M.predicats).sort((a, b) => comparerNoms(a[0], b[0]))) {
    const liste = [...ext].sort().map((u) => (u.includes(",") ? `(${u.replace(/,/g, ", ")})` : u));
    morceaux.push(`${p} = {${liste.join(", ")}}`);
  }
  for (const [h, table] of Object.entries(M.fonctions).sort((a, b) => comparerNoms(a[0], b[0])))
    morceaux.push(
      Object.entries(table)
        .map(([args, val]) => `${h}(${args.replace(/,/g, ", ")}) = ${val}`)
        .join(", "),
    );
  return morceaux.join(" ; ");
}

export function corrigerModele(formule: string, structure: StructureSaisie, l: LangageId, valeur: boolean, assignation: Assignation = {}): Verdict {
  const phi = lire(formule, l);
  const M = versStructure(structure);
  const v = satisfait(phi, M, assignation);
  return {
    juste: v === valeur,
    message: v === valeur ? `Juste : la formule est ${vf(v)} dans cette structure.` : `Non : la formule est ${vf(v)} dans cette structure.`,
    details: expliquerSatisfaction(phi, M, assignation),
  };
}

/** Une structure proposée par l'élève : doit rendre vraies les formules de `vraies` et fausses celles de `fausses`. */
export function jugerStructure(M: Structure, vraies: Formule[], fausses: Formule[]): { ok: boolean; details: string[] } {
  const manque = structureIncomplete(M, [...vraies, ...fausses]);
  if (manque) return { ok: false, details: [manque] };
  try {
    for (const p of vraies)
      if (!satisfait(p, M)) return { ok: false, details: [`Dans ta structure, ${ecrire(p)} est fausse ; il la faut vraie.`, ...expliquerSatisfaction(p, M, {}, 2)] };
    for (const c of fausses)
      if (satisfait(c, M)) return { ok: false, details: [`Dans ta structure, ${ecrire(c)} est vraie ; il la faut fausse.`, ...expliquerSatisfaction(c, M, {}, 2)] };
  } catch (x) {
    if (x instanceof HorsStructure) return { ok: false, details: [x.message] };
    throw x;
  }
  return { ok: true, details: [] };
}

export function corrigerValiditePO(premissesTexte: string[], conclusionTexte: string, l: LangageId, reponse: { valide: boolean; structure?: Structure }): Verdict {
  const premisses = premissesTexte.map((p) => lire(p, l));
  const conclusion = lire(conclusionTexte, l);
  const j = consequencePO(premisses, conclusion);
  if (j.verdict === "inconnu") return { juste: false, message: "Je ne parviens pas à trancher cet argument : signale-le, c'est une erreur de l'exercice.", details: [] };
  if (j.verdict === "oui")
    return reponse.valide
      ? { juste: true, message: "Juste : l'argument est valide.", details: ["Dans toute structure où les prémisses sont vraies, la conclusion l'est aussi : aucun contre-modèle n'existe."] }
      : { juste: false, message: "Non : l'argument est valide.", details: ["Aucune structure ne rend les prémisses vraies et la conclusion fausse ; une preuve (par exemple un arbre fermé) le montre."] };
  const ce = j.contreModele!;
  if (reponse.valide)
    return { juste: false, message: "Non : l'argument n'est pas valide.", details: [`Contre-modèle : ${decrire(ce)}.`, ...premisses.map((p) => `${ecrire(p)} y est vraie.`), `${ecrire(conclusion)} y est fausse.`] };
  if (!reponse.structure) return { juste: true, message: "Juste : l'argument n'est pas valide.", details: [`Un contre-modèle : ${decrire(ce)}.`] };
  const r = jugerStructure(reponse.structure, premisses, [conclusion]);
  if (!r.ok) return { juste: false, message: "L'argument n'est pas valide, mais ta structure n'est pas un contre-modèle.", details: [...r.details, `Un contre-modèle qui marche : ${decrire(ce)}.`] };
  return { juste: true, message: "Juste : l'argument n'est pas valide, et ta structure le montre.", details: ["Les prémisses y sont vraies et la conclusion fausse."] };
}

export function corrigerEquivalencePO(aTexte: string, bTexte: string, l: LangageId, reponse: { equivalentes: boolean; structure?: Structure }): Verdict {
  const a = lire(aTexte, l);
  const b = lire(bTexte, l);
  const j = equivalentesPO(a, b);
  if (j.verdict === "inconnu") return { juste: false, message: "Je ne parviens pas à trancher : signale-le, c'est une erreur de l'exercice.", details: [] };
  if (j.verdict === "oui")
    return reponse.equivalentes
      ? { juste: true, message: "Juste : elles sont équivalentes.", details: ["Elles ont la même valeur dans toute structure."] }
      : { juste: false, message: "Non : elles sont équivalentes.", details: ["Aucune structure ne les sépare."] };
  const ce = j.contreModele!;
  const va = satisfait(a, ce);
  const separe = `Dans la structure ${decrire(ce)}, ${ecrire(a)} est ${vf(va)} et ${ecrire(b)} est ${vf(!va)}.`;
  if (reponse.equivalentes) return { juste: false, message: "Non : elles ne sont pas équivalentes.", details: [separe] };
  if (reponse.structure) {
    const manque = structureIncomplete(reponse.structure, [a, b]);
    if (manque) return { juste: false, message: "Elles ne sont pas équivalentes, mais ta structure est incomplète.", details: [manque, separe] };
    if (satisfait(a, reponse.structure) === satisfait(b, reponse.structure))
      return { juste: false, message: "Elles ne sont pas équivalentes, mais ta structure ne les sépare pas.", details: ["Dans ta structure, les deux formules ont la même valeur.", separe] };
  }
  return { juste: true, message: "Juste : elles ne sont pas équivalentes.", details: [separe] };
}

/** Les occurrences libres : `marques` contient les rangs (de gauche à droite) des occurrences que l'élève dit libres. */
export function corrigerLibres(formule: string, l: LangageId, marques: Set<number>): Verdict & { erreurs: number[] } {
  const phi = lire(formule, l);
  const occ = occurrencesVariables(phi);
  const erreurs = occ.map((o, i) => (o.libre !== marques.has(i) ? i : -1)).filter((i) => i >= 0);
  const libres = occ.filter((o) => o.libre).length;
  if (erreurs.length === 0)
    return { juste: true, message: libres === 0 ? "Juste : aucune occurrence n'est libre, la formule est close." : `Juste : ${libres === 1 ? "une occurrence est libre" : `${libres} occurrences sont libres`}.`, details: [], erreurs };
  const details = erreurs.slice(0, 4).map((i) => {
    const o = occ[i];
    const rang = occ.slice(0, i + 1).filter((x) => x.nom === o.nom).length;
    const nieme = rang === 1 ? "La première" : `La ${rang}e`;
    return o.libre
      ? `${nieme} occurrence de ${o.nom} est libre : aucun quantificateur sur ${o.nom} ne la contient dans sa portée.`
      : `${nieme} occurrence de ${o.nom} est liée : elle est dans la portée d'un quantificateur sur ${o.nom}.`;
  });
  return { juste: false, message: `Pas tout à fait : ${erreurs.length === 1 ? "une occurrence est mal classée" : `${erreurs.length} occurrences sont mal classées`}.`, details, erreurs };
}

/** Remplace toutes les occurrences libres de x par t, sans renommer : peut capturer (pour diagnostiquer l'erreur). */
function substitutionNaive(f: Formule, x: string, t: Terme, aussiLiees = false): Formule {
  const terme = (u: Terme): Terme => (u.t === "var" ? (u.nom === x ? t : u) : u.t === "fn" ? { ...u, args: u.args.map(terme) } : u);
  const rec = (g: Formule): Formule => {
    switch (g.t) {
      case "pred":
        return { ...g, args: g.args.map(terme) };
      case "egal":
        return { ...g, g: terme(g.g), d: terme(g.d) };
      case "un":
        return { ...g, f: rec(g.f) };
      case "bin":
        return { ...g, g: rec(g.g), d: rec(g.d) };
      case "quant":
        return g.v === x && !aussiLiees ? g : { ...g, f: rec(g.f) };
      default:
        return g;
    }
  };
  return rec(f);
}

export function corrigerSubstitution(formule: string, variable: string, termeTexte: string, l: LangageId, reponse: string): Verdict {
  const phi = lire(formule, l);
  const rt = analyserTerme(termeTexte, l);
  if (!rt.ok) throw new Error(`Terme illisible dans le contenu : « ${termeTexte} »`);
  const t = rt.valeur;
  const { resultat, capture } = substituer(phi, variable, t);
  const r = analyser(reponse, l);
  if (!r.ok) return { juste: false, message: "Ta réponse n'est pas une formule bien formée.", details: [r.erreur.message] };
  const attendu = ecrire(resultat);
  if (alphaEquivalentes(r.valeur, resultat))
    return {
      juste: true,
      message: "Juste.",
      details: capture ? [`Il fallait renommer une variable liée avant de remplacer, pour qu'aucune variable de ${ecrireTerme(t)} ne soit capturée.`] : [],
    };
  if (capture && alphaEquivalentes(r.valeur, substitutionNaive(phi, variable, t)))
    return {
      juste: false,
      message: "Attention à la capture.",
      details: [`En remplaçant tel quel, une variable de ${ecrireTerme(t)} tombe dans la portée d'un quantificateur et change de sens. On renomme d'abord la variable liée.`],
      attendu,
    };
  if (alphaEquivalentes(r.valeur, substitutionNaive(phi, variable, t, true)))
    return { juste: false, message: `Tu as aussi remplacé des occurrences liées de ${variable}.`, details: [`Seules les occurrences libres de ${variable} se remplacent ; celles qui sont dans la portée de ∀${variable} ou ∃${variable} restent.`], attendu };
  if (alphaEquivalentes(r.valeur, phi)) return { juste: false, message: "Ta réponse ne change rien à la formule.", details: [`Remplace chaque occurrence libre de ${variable} par ${ecrireTerme(t)}.`], attendu };
  return { juste: false, message: "Ce n'est pas le résultat de la substitution.", details: [`On remplace chaque occurrence libre de ${variable}, et elle seule, par ${ecrireTerme(t)}.`], attendu };
}

/* ---------- Unification ---------- */

export type SubstitutionTexte = { variable: string; terme: string }[];

/** Lit « x ↦ f(a), y ↦ b » (aussi « x := … », « x = … », « f(a)/x », avec ou sans accolades). */
export function lireSubstitution(texte: string, l: LangageId = "po"): { ok: true; s: Record<string, Terme> } | { ok: false; message: string } {
  const corps = texte.trim().replace(/^[{[]/, "").replace(/[}\]]$/, "").trim();
  if (!corps) return { ok: true, s: {} };
  // Découper aux virgules de niveau zéro.
  const parties: string[] = [];
  let p = 0;
  let courant = "";
  for (const c of corps) {
    if (c === "(") p++;
    if (c === ")") p--;
    if ((c === "," || c === ";") && p === 0) {
      parties.push(courant);
      courant = "";
    } else courant += c;
  }
  parties.push(courant);
  const s: Record<string, Terme> = {};
  for (const brute of parties) {
    const x = brute.trim();
    let v: string | undefined;
    let t: string | undefined;
    let m = /^([u-z][0-9₀-₉']*)\s*(?:↦|:=|=|->|→|\\mapsto)\s*(.+)$/.exec(x);
    if (m) [v, t] = [m[1], m[2]];
    else {
      m = /^(.+)\/\s*([u-z][0-9₀-₉']*)$/.exec(x);
      if (m) [t, v] = [m[1], m[2]];
    }
    if (!v || !t) return { ok: false, message: `Je ne lis pas « ${x} » : écris par exemple x ↦ f(a).` };
    const r = analyserTerme(t.trim(), l);
    if (!r.ok) return { ok: false, message: `« ${t.trim()} » n'est pas un terme : ${r.erreur.message}` };
    if (Object.hasOwn(s, v)) return { ok: false, message: `La variable ${v} reçoit deux valeurs.` };
    s[v] = r.valeur;
  }
  return { ok: true, s };
}

/** Application simultanée (la lecture usuelle d'une substitution écrite). */
export function appliquerSimultane(t: Terme, s: Record<string, Terme>): Terme {
  if (t.t === "var") return Object.hasOwn(s, t.nom) ? s[t.nom] : t;
  if (t.t === "fn") return { ...t, args: t.args.map((a) => appliquerSimultane(a, s)) };
  return t;
}

/** θ tel que θ(motif) = cible (filtrage à sens unique), en complétant θ. */
function filtrer(motif: Terme, cible: Terme, theta: Record<string, Terme>): boolean {
  if (motif.t === "var") {
    if (Object.hasOwn(theta, motif.nom)) return memeTerme(theta[motif.nom], cible);
    theta[motif.nom] = cible;
    return true;
  }
  if (motif.t === "cst") return cible.t === "cst" && cible.nom === motif.nom;
  return cible.t === "fn" && cible.nom === motif.nom && cible.args.length === motif.args.length && motif.args.every((a, i) => filtrer(a, cible.args[i], theta));
}

function variablesDe(t: Terme, sortie: Set<string>) {
  if (t.t === "var") sortie.add(t.nom);
  else if (t.t === "fn") t.args.forEach((a) => variablesDe(a, sortie));
}

/** Les deux expressions à unifier : deux termes, ou deux formules atomiques (même prédicat, même arité). */
export function pairesAUnifier(a: string, b: string, l: LangageId = "po"): [Terme, Terme][] | string {
  const ta = analyserTerme(a, l);
  const tb = analyserTerme(b, l);
  if (ta.ok && tb.ok) return [[ta.valeur, tb.valeur]];
  const fa = analyser(a, l);
  const fb = analyser(b, l);
  if (!fa.ok || !fb.ok) return "Expressions illisibles.";
  const A = fa.valeur;
  const B = fb.valeur;
  if (A.t === "pred" && B.t === "pred") {
    if (A.nom !== B.nom || A.args.length !== B.args.length) return `Les prédicats diffèrent (${A.nom} et ${B.nom}) : aucune substitution ne les unifie.`;
    return A.args.map((x, i) => [x, B.args[i]] as [Terme, Terme]);
  }
  if (A.t === "egal" && B.t === "egal") return [[A.g, B.g], [A.d, B.d]];
  return "On n'unifie que des termes ou des formules atomiques.";
}

export function mguTexte(a: string, b: string, l: LangageId = "po"): { mgu: string | null; raison?: string } {
  const paires = pairesAUnifier(a, b, l);
  if (typeof paires === "string") return { mgu: null, raison: paires };
  const r = unifier(paires);
  if (!r.mgu) return { mgu: null, raison: r.raison };
  // Forme idempotente, triée.
  const vars = new Set<string>();
  paires.forEach(([x, y]) => {
    variablesDe(x, vars);
    variablesDe(y, vars);
  });
  const resolu = (t: Terme): Terme => (t.t === "var" && Object.hasOwn(r.mgu!, t.nom) ? resolu(r.mgu![t.nom]) : t.t === "fn" ? { ...t, args: t.args.map(resolu) } : t);
  const lignes = [...vars]
    .sort(comparerNoms)
    .map((x) => [x, resolu({ t: "var", nom: x })] as const)
    .filter(([x, t]) => !(t.t === "var" && t.nom === x))
    .map(([x, t]) => `${x} ↦ ${ecrireTerme(t)}`);
  return { mgu: `{${lignes.join(", ")}}` };
}

export function corrigerUnifier(a: string, b: string, l: LangageId, reponse: { unifiable: boolean; texte?: string }): Verdict {
  const paires = pairesAUnifier(a, b, l);
  const attendu = mguTexte(a, b, l);
  if (typeof paires === "string" || !attendu.mgu) {
    const raison = typeof paires === "string" ? paires : (attendu.raison ?? "");
    return reponse.unifiable
      ? { juste: false, message: "Non : ces expressions ne s'unifient pas.", details: [raison] }
      : { juste: true, message: "Juste : elles ne s'unifient pas.", details: [raison] };
  }
  if (!reponse.unifiable) return { juste: false, message: "Non : elles s'unifient.", details: [`Un unificateur le plus général : ${attendu.mgu}.`], attendu: attendu.mgu };
  const lu = lireSubstitution(reponse.texte ?? "", l);
  if (!lu.ok) return { juste: false, message: "Je ne lis pas ta substitution.", details: [lu.message] };
  const s = lu.s;
  const nonUnifiees = paires.filter(([x, y]) => !memeTerme(appliquerSimultane(x, s), appliquerSimultane(y, s)));
  if (nonUnifiees.length > 0) {
    const [x, y] = nonUnifiees[0];
    return {
      juste: false,
      message: "Ta substitution n'unifie pas les deux expressions.",
      details: [`Après remplacement, ${ecrireTerme(appliquerSimultane(x, s))} et ${ecrireTerme(appliquerSimultane(y, s))} restent différents.`, "Les remplacements se font tous en même temps : une variable remplacée n'est pas remplacée une seconde fois."],
      attendu: attendu.mgu,
    };
  }
  // La plus générale : l'unificateur le plus général se retrouve à partir d'elle (θ ∘ σ = μ).
  const { mgu } = unifier(paires);
  const vars = new Set<string>();
  paires.forEach(([x, y]) => {
    variablesDe(x, vars);
    variablesDe(y, vars);
  });
  const resolu = (t: Terme): Terme => (t.t === "var" && Object.hasOwn(mgu!, t.nom) ? resolu(mgu![t.nom]) : t.t === "fn" ? { ...t, args: t.args.map(resolu) } : t);
  const theta: Record<string, Terme> = {};
  const generale = [...vars].every((x) => filtrer(appliquerSimultane({ t: "var", nom: x }, s), resolu({ t: "var", nom: x }), theta));
  if (!generale)
    return { juste: false, message: "Ta substitution unifie, mais ce n'est pas la plus générale.", details: ["Elle fixe plus que nécessaire : on peut unifier en laissant plus de variables libres."], attendu: attendu.mgu };
  return { juste: true, message: "Juste : c'est un unificateur le plus général.", details: [] };
}

/* ---------- Formes prénexe et de Skolem ---------- */

export function estPrenexe(f: Formule): boolean {
  let g = f;
  while (g.t === "quant") g = g.f;
  const sansQuantificateur = (h: Formule): boolean => (h.t === "quant" ? false : h.t === "un" ? sansQuantificateur(h.f) : h.t === "bin" ? sansQuantificateur(h.g) && sansQuantificateur(h.d) : true);
  return sansQuantificateur(g);
}

/** Une forme prénexe équivalente (renommage des variables liées, puis extraction des quantificateurs). */
export function versPrenexe(f: Formule): Formule {
  // 1. Plus de ↔, ⊕, ↑, ↓ : on les exprime avec ¬, ∧, ∨, →.
  const simple = (g: Formule): Formule => {
    switch (g.t) {
      case "un":
        return { ...g, f: simple(g.f) };
      case "quant":
        return { ...g, f: simple(g.f) };
      case "bin": {
        const a = simple(g.g);
        const b = simple(g.d);
        if (g.op === "eq") return { t: "bin", op: "et", g: { t: "bin", op: "imp", g: a, d: b }, d: { t: "bin", op: "imp", g: b, d: a } };
        if (g.op === "xor") return { t: "un", op: "non", f: { t: "bin", op: "et", g: { t: "bin", op: "imp", g: a, d: b }, d: { t: "bin", op: "imp", g: b, d: a } } };
        if (g.op === "nand") return { t: "un", op: "non", f: { t: "bin", op: "et", g: a, d: b } };
        if (g.op === "nor") return { t: "un", op: "non", f: { t: "bin", op: "ou", g: a, d: b } };
        return { ...g, g: a, d: b };
      }
      default:
        return g;
    }
  };
  // 2. Des variables liées toutes distinctes, et distinctes des variables libres.
  const prises = new Set<string>(variablesLibres(f));
  const renommer = (g: Formule): Formule => {
    switch (g.t) {
      case "un":
        return { ...g, f: renommer(g.f) };
      case "bin":
        return { ...g, g: renommer(g.g), d: renommer(g.d) };
      case "quant": {
        let v = g.v;
        if (prises.has(v)) {
          v = variableFraiche(prises, g.v);
        }
        prises.add(v);
        const corps = v === g.v ? g.f : substituer(g.f, g.v, { t: "var", nom: v }).resultat;
        return { ...g, v, f: renommer(corps) };
      }
      default:
        return g;
    }
  };
  type Prefixe = { q: "tout" | "existe"; v: string }[];
  const dual = (q: "tout" | "existe"): "tout" | "existe" => (q === "tout" ? "existe" : "tout");
  const extraire = (g: Formule): { prefixe: Prefixe; matrice: Formule } => {
    switch (g.t) {
      case "quant": {
        if (g.q === "unique") throw new Error("∃! : à développer avant la forme prénexe.");
        const r = extraire(g.f);
        return { prefixe: [{ q: g.q, v: g.v }, ...r.prefixe], matrice: r.matrice };
      }
      case "un": {
        if (g.op !== "non") return { prefixe: [], matrice: g };
        const r = extraire(g.f);
        return { prefixe: r.prefixe.map((x) => ({ q: dual(x.q), v: x.v }) as Prefixe[number]), matrice: { t: "un", op: "non", f: r.matrice } };
      }
      case "bin": {
        const a = extraire(g.g);
        const b = extraire(g.d);
        const gauche: Prefixe = g.op === "imp" ? a.prefixe.map((x) => ({ q: dual(x.q), v: x.v })) : a.prefixe;
        return { prefixe: [...gauche, ...b.prefixe], matrice: { ...g, g: a.matrice, d: b.matrice } };
      }
      default:
        return { prefixe: [], matrice: g };
    }
  };
  const { prefixe, matrice } = extraire(renommer(simple(f)));
  return prefixe.reduceRight<Formule>((corps, x) => ({ t: "quant", q: x.q, v: x.v, f: corps }), matrice);
}

/**
 * Toutes les formes prénexes qu'on obtient par les lois de passage (au plus `max`) : à chaque connecteur binaire,
 * les quantificateurs des deux côtés peuvent sortir dans n'importe quel ordre entrelacé ; dans le préfixe, deux
 * quantificateurs consécutifs de même sorte commutent. La première est celle de `versPrenexe`.
 */
export function prenexes(f: Formule, max = 240): Formule[] {
  const premiere = versPrenexe(f);
  let g = premiere;
  const prefixe: { q: "tout" | "existe" | "unique"; v: string }[] = [];
  while (g.t === "quant") {
    prefixe.push({ q: g.q, v: g.v });
    g = g.f;
  }
  const matrice = g;
  // Les ordres admissibles : une variable ne peut sortir avant une autre que si l'ordre d'origine les sépare par
  // des sortes différentes… on les engendre simplement : échanges de quantificateurs adjacents de même sorte, et
  // entrelacements donnés par la structure (reconstruits en essayant les permutations qui restent équivalentes).
  const vus = new Set<string>();
  const sortie: Formule[] = [];
  const construire = (pre: typeof prefixe): Formule => pre.reduceRight<Formule>((corps, x) => ({ t: "quant", q: x.q, v: x.v, f: corps }), matrice);
  const file: (typeof prefixe)[] = [prefixe];
  while (file.length && sortie.length < max) {
    const pre = file.shift()!;
    const cle = pre.map((x) => `${x.q}${x.v}`).join(" ");
    if (vus.has(cle)) continue;
    vus.add(cle);
    sortie.push(construire(pre));
    for (let i = 0; i + 1 < pre.length; i++) {
      const suivant = [...pre];
      [suivant[i], suivant[i + 1]] = [suivant[i + 1], suivant[i]];
      const k = suivant.map((x) => `${x.q}${x.v}`).join(" ");
      if (vus.has(k)) continue;
      // Deux quantificateurs de même sorte commutent toujours ; de sortes différentes, seulement si la
      // variable intérieure ne dépend pas de la place : on le vérifie par l'équivalence (petits cas seulement).
      if (pre[i].q === pre[i + 1].q || equivalentesPO(construire(pre), construire(suivant)).verdict === "oui") file.push(suivant);
    }
  }
  return sortie;
}

/** La forme de Skolem d'une formule close : prénexe, puis chaque ∃y remplacé par un symbole neuf des ∀ qui le précèdent. */
export function skolemiser(f: Formule, noms: { constantes: string[]; fonctions: string[] } = { constantes: ["c", "d", "e", "c₁", "c₂", "c₃"], fonctions: ["f", "g", "h", "f₁", "f₂", "f₃"] }): Formule {
  return skolemiserPrenexe(versPrenexe(f), f, noms);
}

/** La skolémisation d'une forme prénexe p de f (les symboles neufs évitent ceux de f). */
function skolemiserPrenexe(p: Formule, f: Formule, noms: { constantes: string[]; fonctions: string[] } = { constantes: ["c", "d", "e", "c₁", "c₂", "c₃"], fonctions: ["f", "g", "h", "f₁", "f₂", "f₃"] }): Formule {
  const sig = signature(f);
  const prisC = new Set(sig.constantes);
  const prisF = new Set(sig.fonctions.keys());
  const constantes = noms.constantes.filter((c) => !prisC.has(c));
  const fonctions = noms.fonctions.filter((g) => !prisF.has(g));
  const universels: string[] = [];
  let g: Formule = p;
  const remplacements: [string, Terme][] = [];
  const prefixe: string[] = [];
  while (g.t === "quant") {
    if (g.q === "tout") {
      universels.push(g.v);
      prefixe.push(g.v);
    } else {
      const t: Terme = universels.length === 0 ? { t: "cst", nom: constantes.shift()! } : { t: "fn", nom: fonctions.shift()!, args: universels.map((v) => ({ t: "var", nom: v })) };
      remplacements.push([g.v, t]);
    }
    g = g.f;
  }
  let matrice: Formule = g;
  for (const [v, t] of remplacements) matrice = substituer(matrice, v, t).resultat;
  return prefixe.reduceRight<Formule>((corps, v) => ({ t: "quant", q: "tout", v, f: corps }), matrice);
}

export function corrigerPrenexe(formule: string, l: LangageId, reponse: string): Verdict {
  const phi = lire(formule, l);
  const r = analyser(reponse, l);
  const attendu = ecrire(versPrenexe(phi));
  if (!r.ok) return { juste: false, message: "Ta réponse n'est pas une formule bien formée.", details: [r.erreur.message] };
  if (!estPrenexe(r.valeur)) return { juste: false, message: "Ta formule n'est pas sous forme prénexe.", details: ["Tous les quantificateurs doivent être en tête, devant une formule sans quantificateur."], attendu };
  const j = equivalentesPO(phi, r.valeur);
  if (j.verdict === "oui") return { juste: true, message: "Juste : c'est une forme prénexe équivalente.", details: [] };
  if (j.verdict === "non") {
    const M = j.contreModele!;
    const v = satisfait(phi, M);
    return {
      juste: false,
      message: "Ta formule est prénexe, mais elle n'est pas équivalente à celle de départ.",
      details: [`Dans la structure ${decrire(M)}, la formule de départ est ${vf(v)} et la tienne ${vf(!v)}.`, "Attention au sens des quantificateurs qui sortent de la gauche d'une implication ou d'une négation : ils s'inversent."],
      attendu,
    };
  }
  return { juste: false, message: "Je ne parviens pas à comparer ta formule à celle de départ.", details: ["Vérifie-la pas à pas avec les lois de passage des quantificateurs."], attendu };
}

/** Les symboles qui apparaissent dans b et pas dans a. */
function nouveauxSymboles(a: Formule, b: Formule) {
  const sa = signature(a);
  const sb = signature(b);
  return {
    constantes: [...sb.constantes].filter((c) => !sa.constantes.has(c)),
    fonctions: [...sb.fonctions.entries()].filter(([g]) => !sa.fonctions.has(g)),
  };
}

function renommerSymboles(f: Formule, table: Record<string, string>): Formule {
  const terme = (t: Terme): Terme => (t.t === "cst" ? { ...t, nom: table[t.nom] ?? t.nom } : t.t === "fn" ? { ...t, nom: table[t.nom] ?? t.nom, args: t.args.map(terme) } : t);
  const rec = (g: Formule): Formule => {
    switch (g.t) {
      case "pred":
        return { ...g, args: g.args.map(terme) };
      case "egal":
        return { ...g, g: terme(g.g), d: terme(g.d) };
      case "un":
        return { ...g, f: rec(g.f) };
      case "bin":
        return { ...g, g: rec(g.g), d: rec(g.d) };
      case "quant":
        return { ...g, f: rec(g.f) };
      default:
        return g;
    }
  };
  return rec(f);
}

function permutations<T>(xs: T[]): T[][] {
  if (xs.length <= 1) return [xs];
  return xs.flatMap((x, i) => permutations([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
}

export function corrigerSkolem(formule: string, l: LangageId, reponse: string): Verdict {
  const phi = lire(formule, l);
  const reference = skolemiser(phi);
  const attendu = ecrire(reference);
  // Toutes les formes de Skolem légitimes : une par forme prénexe possible.
  const candidates = prenexes(phi).map((p) => skolemiserPrenexe(p, phi));
  const r = analyser(reponse, l);
  if (!r.ok) return { juste: false, message: "Ta réponse n'est pas une formule bien formée.", details: [r.erreur.message] };
  const rep = r.valeur;
  if (!estPrenexe(rep)) return { juste: false, message: "Une forme de Skolem est prénexe : tous les quantificateurs en tête.", details: [], attendu };
  let g = rep;
  while (g.t === "quant") {
    if (g.q !== "tout") return { juste: false, message: "Il reste un quantificateur existentiel.", details: ["La skolémisation remplace chaque ∃y par une constante ou une fonction neuve des variables universelles qui le précèdent."], attendu };
    g = g.f;
  }
  // Mêmes symboles neufs (au renommage près, à arité égale).
  const nr = nouveauxSymboles(phi, rep);
  const ne = nouveauxSymboles(phi, reference);
  const ariteR = [...nr.constantes.map((c) => [c, 0] as [string, number]), ...nr.fonctions];
  const ariteE = [...ne.constantes.map((c) => [c, 0] as [string, number]), ...ne.fonctions];
  if (ariteR.length !== ariteE.length)
    return { juste: false, message: `Il faut ${ariteE.length} symbole${ariteE.length > 1 ? "s" : ""} neuf${ariteE.length > 1 ? "s" : ""}, un par quantificateur existentiel ; tu en as ${ariteR.length}.`, details: [], attendu };
  if (ariteR.length <= 6) {
    for (const candidate of candidates) {
      const nc = nouveauxSymboles(phi, candidate);
      const ariteC = [...nc.constantes.map((c) => [c, 0] as [string, number]), ...nc.fonctions];
      if (ariteC.length !== ariteR.length) continue;
      for (const perm of permutations(ariteC)) {
        if (perm.some(([, n], i) => n !== ariteR[i][1])) continue;
        const table: Record<string, string> = {};
        perm.forEach(([nom], i) => (table[nom] = ariteR[i][0]));
        if (alphaEquivalentes(renommerSymboles(candidate, table), rep)) return { juste: true, message: "Juste : c'est une forme de Skolem de la formule.", details: [] };
      }
    }
  }
  return {
    juste: false,
    message: "Ce n'est pas la forme de Skolem attendue.",
    details: ["Chaque ∃y devient un terme neuf qui dépend exactement des variables des ∀ placés avant lui : une constante s'il n'y en a aucun, sinon une fonction de ces variables."],
    attendu,
  };
}
