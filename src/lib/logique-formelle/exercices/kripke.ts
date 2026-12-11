/*
 * Les exercices des logiques à mondes possibles (modale, temporelle de Prior, épistémique, déontique, dynamique,
 * conditionnelle) : la valeur d'une formule en un monde, les mondes où elle est vraie, la validité dans un système
 * avec contre-modèle à construire, un modèle à construire, les propriétés d'un cadre. Tout est calculé par le moteur
 * de Kripke et expliqué en français.
 */
import { analyser } from "../syntaxe/analyseur";
import type { Formule, Programme } from "../syntaxe/ast";
import { ecrire, ecrireProgramme } from "../syntaxe/ecrire";
import type { LangageId } from "../syntaxe/langages";
import { comparerNoms } from "../syntaxe/outils";
import {
  cleAgent,
  diagnosticCadre,
  indicesDe,
  type ModeleKripke,
  mondesOu,
  NOMS_PROPRIETES,
  problemesModele,
  type ProprieteCadre,
  PROPRIETES_CADRE,
  rechercherContreModele,
  verifierPropriete,
  type SystemeModal,
  SYSTEMES_MODAUX,
  valideModal,
  vraiEn,
} from "../semantique/kripke";
import type { Verdict } from "./corriger";
import { contientAnnonce } from "../preuves/annonces";
import { cadresConviennent, systemeDeRelation, type SystemesAgents, validiteMultiModale } from "../preuves/tableaux-multi-modaux";

export type { ModeleKripke, SystemeModal, ProprieteCadre };

function lire(source: string, l: LangageId): Formule {
  const r = analyser(source, l);
  if (!r.ok) throw new Error(`Formule illisible dans le contenu : « ${source} » (${r.erreur.message})`);
  return r.valeur;
}

const vf = (b: boolean) => (b ? "vraie" : "fausse");

/** Les mondes que voit w par la relation de clé donnée. */
function successeurs(M: ModeleKripke, cle: string, w: string): string[] {
  return (M.relations[cle] ?? [])
    .filter(([a]) => a === w)
    .map(([, b]) => b)
    .sort(comparerNoms);
}
function predecesseurs(M: ModeleKripke, cle: string, w: string): string[] {
  return (M.relations[cle] ?? [])
    .filter(([, b]) => b === w)
    .map(([a]) => a)
    .sort(comparerNoms);
}

const liste = (xs: string[]) => (xs.length === 0 ? "aucun monde" : xs.join(", "));

/** Pourquoi φ a cette valeur au monde w : une ou quelques phrases, en descendant dans ce qui décide. */
export function expliquerMonde(M: ModeleKripke, w: string, phi: Formule, profondeur = 3): string[] {
  const v = vraiEn(M, w, phi);
  const sortie: string[] = [];
  const descendre = (u: string, psi: Formule) => {
    if (profondeur > 1) sortie.push(...expliquerMonde(M, u, psi, profondeur - 1));
  };
  const f = ecrire(phi);
  const boite = (cle: string, corps: Formule, nomRelation: string, necessite: boolean, negatif = false) => {
    const vus = successeurs(M, cle, w);
    const ok = vus.filter((u) => vraiEn(M, u, corps) !== negatif);
    const ko = vus.filter((u) => !ok.includes(u));
    const quoi = negatif ? `¬${ecrire(corps)}` : ecrire(corps);
    if (necessite) {
      if (vus.length === 0) sortie.push(`${f} est vraie en ${w} : ${w} ne voit aucun monde (${nomRelation}), donc rien ne la contredit.`);
      else if (v) sortie.push(`${f} est vraie en ${w} : ${quoi} est vraie dans chaque monde que voit ${w} (${liste(vus)}).`);
      else {
        sortie.push(`${f} est fausse en ${w} : ${w} voit ${ko[0]}, où ${quoi} est fausse.`);
        descendre(ko[0], negatif ? { t: "un", op: "non", f: corps } : corps);
      }
    } else if (v) {
      sortie.push(`${f} est vraie en ${w} : ${w} voit ${ok[0]}, où ${ecrire(corps)} est vraie.`);
      descendre(ok[0], corps);
    } else sortie.push(vus.length === 0 ? `${f} est fausse en ${w} : ${w} ne voit aucun monde (${nomRelation}).` : `${f} est fausse en ${w} : ${ecrire(corps)} est fausse dans chaque monde que voit ${w} (${liste(vus)}).`);
  };
  switch (phi.t) {
    case "atome": {
      const ou = (M.valuation[phi.nom] ?? []).slice().sort(comparerNoms);
      sortie.push(`${f} est ${vf(v)} en ${w} : la valuation rend ${f} vraie en ${liste(ou)}.`);
      break;
    }
    case "vrai":
    case "faux":
      sortie.push(`${f} est ${vf(v)} en tout monde.`);
      break;
    case "un":
      switch (phi.op) {
        case "non":
          sortie.push(`${f} est ${vf(v)} en ${w}, car ${ecrire(phi.f)} y est ${vf(!v)}.`);
          descendre(w, phi.f);
          break;
        case "nec":
        case "O":
          boite("", phi.f, "accessibilité", true);
          break;
        case "pos":
        case "Pe":
          boite("", phi.f, "accessibilité", false);
          break;
        case "I":
          boite("", phi.f, "accessibilité", true, true);
          break;
        case "G":
          boite("", phi.f, "aucun instant futur", true);
          break;
        case "F":
          boite("", phi.f, "aucun instant futur", false);
          break;
        case "H":
        case "P": {
          const avant = predecesseurs(M, "", w);
          const ok = avant.filter((u) => vraiEn(M, u, phi.f));
          if (phi.op === "H")
            sortie.push(v ? `${f} est vraie en ${w} : ${ecrire(phi.f)} est vraie à chaque instant passé (${liste(avant)}).` : `${f} est fausse en ${w} : à l'instant passé ${avant.find((u) => !ok.includes(u))}, ${ecrire(phi.f)} est fausse.`);
          else sortie.push(v ? `${f} est vraie en ${w} : à l'instant passé ${ok[0]}, ${ecrire(phi.f)} est vraie.` : `${f} est fausse en ${w} : ${ecrire(phi.f)} n'est vraie à aucun instant passé (${liste(avant)}).`);
          break;
        }
        case "K":
        case "B": {
          const cle = cleAgent(M, phi.op, phi.ag ?? "");
          boite(cle, phi.f, `les mondes que ${phi.ag} ne distingue pas`, true);
          break;
        }
        default:
          sortie.push(`${f} est ${vf(v)} en ${w}.`);
      }
      break;
    case "bin": {
      const a = vraiEn(M, w, phi.g);
      const b = vraiEn(M, w, phi.d);
      if (["et", "ou", "imp", "eq", "xor", "nand", "nor"].includes(phi.op)) {
        sortie.push(`${f} est ${vf(v)} en ${w} : ${ecrire(phi.g)} y est ${vf(a)} et ${ecrire(phi.d)} ${vf(b)}.`);
        if (phi.op === "et" && !v) descendre(w, a ? phi.d : phi.g);
        else if (phi.op === "ou" && v) descendre(w, a ? phi.g : phi.d);
        else if (phi.op === "imp" && !v) {
          descendre(w, phi.g);
          descendre(w, phi.d);
        }
      } else if (phi.op === "strict") {
        const vus = successeurs(M, "", w);
        const ko = vus.filter((u) => vraiEn(M, u, phi.g) && !vraiEn(M, u, phi.d));
        sortie.push(v ? `${f} est vraie en ${w} : dans chaque monde que voit ${w}, ${ecrire(phi.g)} → ${ecrire(phi.d)} est vraie.` : `${f} est fausse en ${w} : ${w} voit ${ko[0]}, où ${ecrire(phi.g)} est vraie et ${ecrire(phi.d)} fausse.`);
      } else sortie.push(`${f} est ${vf(v)} en ${w}.`);
      break;
    }
    case "prog": {
      const pr = ecrireProgramme(phi.p as Programme);
      sortie.push(
        phi.boite
          ? `${f} est ${vf(v)} en ${w} : ${v ? `${ecrire(phi.f)} est vraie dans chaque état où peut finir ${pr} lancé depuis ${w}` : `une exécution de ${pr} depuis ${w} finit dans un état où ${ecrire(phi.f)} est fausse`}.`
          : `${f} est ${vf(v)} en ${w} : ${v ? `une exécution de ${pr} depuis ${w} finit dans un état où ${ecrire(phi.f)} est vraie` : `aucune exécution de ${pr} depuis ${w} ne finit dans un état où ${ecrire(phi.f)} est vraie`}.`,
      );
      break;
    }
    case "annonce":
      sortie.push(
        phi.boite
          ? `${f} est ${vf(v)} en ${w} : ${vraiEn(M, w, phi.a) ? `après l'annonce de ${ecrire(phi.a)}, qui ne garde que les mondes où elle est vraie, ${ecrire(phi.f)} est ${vf(v)}` : `l'annonce de ${ecrire(phi.a)} est impossible en ${w} (elle y est fausse) : la boîte est vraie par vacuité`}.`
          : `${f} est ${vf(v)} en ${w} : ${vraiEn(M, w, phi.a) ? `l'annonce de ${ecrire(phi.a)} est possible, et après elle ${ecrire(phi.f)} est ${vf(v)}` : `l'annonce de ${ecrire(phi.a)} est impossible en ${w}`}.`,
      );
      break;
    default:
      sortie.push(`${f} est ${vf(v)} en ${w}.`);
  }
  return sortie;
}

/* ---------- Les corrections ---------- */

export function corrigerMonde(modele: ModeleKripke, formule: string, monde: string, l: LangageId, valeur: boolean): Verdict {
  const phi = lire(formule, l);
  const v = vraiEn(modele, monde, phi);
  return {
    juste: v === valeur,
    message: v === valeur ? `Juste : la formule est ${vf(v)} en ${monde}.` : `Non : la formule est ${vf(v)} en ${monde}.`,
    details: expliquerMonde(modele, monde, phi),
  };
}

export function corrigerMondes(modele: ModeleKripke, formule: string, l: LangageId, choisis: Set<string>): Verdict & { erreurs: string[] } {
  const phi = lire(formule, l);
  const vrais = new Set(mondesOu(modele, phi));
  const erreurs = modele.mondes.filter((w) => vrais.has(w) !== choisis.has(w)).sort(comparerNoms);
  if (erreurs.length === 0)
    return { juste: true, message: vrais.size === 0 ? "Juste : la formule n'est vraie en aucun monde." : `Juste : la formule est vraie en ${[...vrais].sort(comparerNoms).join(", ")}.`, details: [], erreurs };
  return {
    juste: false,
    message: `Pas tout à fait : ${erreurs.length === 1 ? `le monde ${erreurs[0]} est mal classé` : `les mondes ${erreurs.join(", ")} sont mal classés`}.`,
    details: erreurs.slice(0, 3).flatMap((w) => expliquerMonde(modele, w, phi, 2)),
    erreurs,
  };
}

/** Les clés de relation qu'emploient des formules (pour l'éditeur et pour vérifier les cadres). */
export function clesDe(fs: Formule[]): { atomes: string[]; cles: string[] } {
  const atomes = new Set<string>();
  const cles = new Set<string>();
  for (const f of fs) {
    const i = indicesDe(f);
    i.atomes.forEach((a) => atomes.add(a));
    i.cles.forEach((c) => cles.add(c));
  }
  return { atomes: [...atomes].sort(comparerNoms), cles: [...cles].sort() };
}

/** Une proposition de l'élève : un modèle et un monde, à vérifier contre des formules à rendre vraies et fausses. */
export function jugerModele(modele: ModeleKripke, monde: string, vraies: Formule[], fausses: Formule[], systeme?: SystemeModal): { ok: boolean; details: string[] } {
  const problemes = problemesModele(modele);
  if (problemes.length) return { ok: false, details: problemes };
  if (!modele.mondes.includes(monde)) return { ok: false, details: ["Choisis le monde où les formules doivent avoir leur valeur."] };
  if (systeme) {
    const { cles } = clesDe([...vraies, ...fausses]);
    for (const cle of cles.length ? cles : [""]) {
      const d = diagnosticCadre(modele, systeme, cle);
      if (!d.convient) return { ok: false, details: [`Ton cadre n'est pas un cadre de ${systeme} (${SYSTEMES_MODAUX[systeme].description})`, ...d.violations.map((x) => x.explication)] };
    }
  }
  for (const p of vraies) if (!vraiEn(modele, monde, p)) return { ok: false, details: [`En ${monde}, ${ecrire(p)} est fausse ; il la faut vraie.`, ...expliquerMonde(modele, monde, p, 2)] };
  for (const c of fausses) if (vraiEn(modele, monde, c)) return { ok: false, details: [`En ${monde}, ${ecrire(c)} est vraie ; il la faut fausse.`, ...expliquerMonde(modele, monde, c, 2)] };
  return { ok: true, details: [] };
}

/**
 * La validité dans un système : la décision complète pour une seule modalité ; pour plusieurs agents, des groupes E_G
 * ou des annonces publiques, l'arbre multi-modal (une relation par agent, chacune du système demandé — ou de celui que
 * donne la table `systemes`), avec les axiomes de réduction pour les annonces. « valide » seulement si l'arbre se ferme ;
 * « non-valide » avec un contre-modèle vérifié (`vraiEn`, `cadreConvient` pour chaque relation) ; sinon une recherche
 * bornée de contre-modèle, puis « inconnu » (savoir commun C_G, savoir distribué D_G, limites atteintes).
 */
export function validiteDans(phi: Formule, systeme: SystemeModal, systemes?: Record<string, SystemeModal>): { verdict: "valide" | "non-valide" | "inconnu"; contreModele?: { modele: ModeleKripke; monde: string }; raison?: string } {
  const { cles } = clesDe([phi]);
  const table: SystemesAgents = systemes ? { "*": systeme, ...systemes } : systeme;
  const monoRelation = cles.length <= 1;
  const simple = !contientAnnonce(phi);
  // Les temps de Prior (G F H P) : l'arbre multi-modal, H et P lisant la relation à rebours.
  const temporel = contientTemps(phi);
  if (simple && monoRelation && !temporel && (cles[0] ?? "") === "") return valideModal(phi, systeme);
  // Un seul agent (K_a ou B_a, sans opérateur de groupe ni annonce) : c'est la logique mono-modale, sur sa relation.
  const seul = simple && cles.length === 1 ? versMonoModal(phi) : null;
  if (seul) {
    const r = valideModal(seul, systemeDeRelation(table, cles[0]));
    if (r.verdict !== "non-valide" || !r.contreModele) return { verdict: r.verdict };
    const cm = r.contreModele;
    const modele: ModeleKripke = { ...cm.modele, relations: { [cles[0]]: cm.modele.relations[""] ?? [] } };
    return vraiEn(modele, cm.monde, phi) ? { verdict: "inconnu" } : { verdict: "non-valide", contreModele: { modele, monde: cm.monde } };
  }
  const v = validiteMultiModale(phi, table);
  if (v.verdict === "valide") return { verdict: "valide" };
  if (v.verdict === "non-valide" && v.contreModele) return { verdict: "non-valide", contreModele: v.contreModele };
  // Hors de portée de l'arbre (C_G, D_G…) : une recherche bornée de contre-modèle, vérifiée.
  const rels: Record<string, SystemeModal> = {};
  for (const c of cles) rels[c] = systemeDeRelation(table, c);
  const r = rechercherContreModele(phi, { tailleMax: 3, systemes: rels });
  if (r.contreModele) {
    try {
      if (!vraiEn(r.contreModele.modele, r.contreModele.monde, phi) || !cadresConviennent(r.contreModele.modele, table)) return { verdict: "inconnu", raison: v.raison };
    } catch {
      return { verdict: "inconnu", raison: v.raison };
    }
    return { verdict: "non-valide", contreModele: r.contreModele };
  }
  return { verdict: "inconnu", raison: v.raison };
}

/** La formule emploie-t-elle G, F, H ou P ? */
function contientTemps(phi: Formule): boolean {
  switch (phi.t) {
    case "un":
      return ["G", "F", "H", "P"].includes(phi.op) || contientTemps(phi.f);
    case "bin":
      return contientTemps(phi.g) || contientTemps(phi.d);
    case "annonce":
      return contientTemps(phi.a) || contientTemps(phi.f);
    default:
      return false;
  }
}

/** K_a φ et B_a φ (d'un seul agent) deviennent □φ ; null si la formule a autre chose (groupes, annonces…). */
function versMonoModal(phi: Formule): Formule | null {
  switch (phi.t) {
    case "atome":
    case "vrai":
    case "faux":
      return phi;
    case "un": {
      const f = versMonoModal(phi.f);
      if (!f) return null;
      if (phi.op === "K" || phi.op === "B") return { t: "un", op: "nec", f };
      if (["non", "nec", "pos"].includes(phi.op)) return { ...phi, f };
      return null;
    }
    case "bin": {
      const g = versMonoModal(phi.g);
      const d = versMonoModal(phi.d);
      return g && d && ["et", "ou", "imp", "eq", "xor", "nand", "nor"].includes(phi.op) ? { ...phi, g, d } : null;
    }
    default:
      return null;
  }
}

export function corrigerValideModal(formule: string, systeme: SystemeModal, l: LangageId, reponse: { valide: boolean; modele?: ModeleKripke; monde?: string }, premisses: string[] = []): Verdict {
  const conclusion = lire(formule, l);
  const ps = premisses.map((p) => lire(p, l));
  const phi: Formule = ps.length ? { t: "bin", op: "imp", g: ps.reduce((a, b) => ({ t: "bin", op: "et", g: a, d: b })), d: conclusion } : conclusion;
  const j = validiteDans(phi, systeme);
  const dans = `dans ${systeme}`;
  if (j.verdict === "inconnu") return { juste: false, message: "Je ne parviens pas à trancher : signale-le, c'est une erreur de l'exercice.", details: [] };
  if (j.verdict === "valide")
    return reponse.valide
      ? { juste: true, message: `Juste : c'est valide ${dans}.`, details: [`Aucun modèle dont le cadre est ${SYSTEMES_MODAUX[systeme].proprietes.length ? SYSTEMES_MODAUX[systeme].proprietes.map((p) => NOMS_PROPRIETES[p]).join(", ") : "quelconque"} ne la rend fausse en un monde.`] }
      : { juste: false, message: `Non : c'est valide ${dans}.`, details: ["Tout essai de contre-modèle échoue : dans les cadres de ce système, la formule est vraie partout."] };
  const ce = j.contreModele!;
  const detailsCe = [`Un contre-modèle : ${resumerModele(ce.modele)} ; la formule est fausse en ${ce.monde}.`, ...expliquerMonde(ce.modele, ce.monde, phi, 2)];
  if (reponse.valide) return { juste: false, message: `Non : ce n'est pas valide ${dans}.`, details: detailsCe };
  if (!reponse.modele) return { juste: true, message: `Juste : ce n'est pas valide ${dans}.`, details: detailsCe };
  const r = jugerModele(reponse.modele, reponse.monde ?? "", ps, [conclusion], systeme);
  if (!r.ok) return { juste: false, message: "Ce n'est pas valide, mais ton modèle n'est pas un contre-modèle.", details: [...r.details, `Un contre-modèle qui marche : ${resumerModele(ce.modele)}, au monde ${ce.monde}.`] };
  return { juste: true, message: `Juste : ce n'est pas valide ${dans}, et ton modèle le montre.`, details: [] };
}

export function corrigerConstruireKripke(vraies: string[], fausses: string[], l: LangageId, modele: ModeleKripke, monde: string, systeme?: SystemeModal): Verdict {
  const r = jugerModele(
    modele,
    monde,
    vraies.map((f) => lire(f, l)),
    fausses.map((f) => lire(f, l)),
    systeme,
  );
  return r.ok ? { juste: true, message: "Juste : ton modèle convient.", details: [] } : { juste: false, message: "Ton modèle ne convient pas encore.", details: r.details };
}

export function corrigerCadre(modele: ModeleKripke, cle: string, choisies: Set<ProprieteCadre>, demandees: ProprieteCadre[] = PROPRIETES_CADRE): Verdict & { erreurs: ProprieteCadre[] } {
  const resultats = demandees.map((p) => verifierPropriete(modele, p, cle));
  const erreurs = resultats.filter((r) => r.tient !== choisies.has(r.propriete)).map((r) => r.propriete);
  if (erreurs.length === 0) return { juste: true, message: "Juste.", details: [], erreurs };
  return {
    juste: false,
    message: `Pas tout à fait : ${erreurs.length === 1 ? "une propriété est mal classée" : `${erreurs.length} propriétés sont mal classées`}.`,
    details: resultats.filter((r) => erreurs.includes(r.propriete)).map((r) => `${NOMS_PROPRIETES[r.propriete][0].toUpperCase()}${NOMS_PROPRIETES[r.propriete].slice(1)} : ${r.tient ? "oui. " : "non. "}${r.explication}`),
    erreurs,
  };
}

/** Un modèle en une ligne. */
export function resumerModele(M: ModeleKripke): string {
  const rel = Object.entries(M.relations)
    .filter(([, l]) => l.length)
    .map(([cle, l]) => `${cle ? `${cle} : ` : ""}${l.map(([a, b]) => `${a}→${b}`).join(", ")}`)
    .join(" ; ");
  const val = Object.entries(M.valuation)
    .sort((a, b) => comparerNoms(a[0], b[0]))
    .map(([p, ws]) => `${p} en ${ws.length ? ws.join(", ") : "aucun monde"}`)
    .join(" ; ");
  return `mondes ${M.mondes.join(", ")}${rel ? ` ; flèches ${rel}` : " ; aucune flèche"}${val ? ` ; ${val}` : ""}`;
}

export { PROPRIETES_CADRE, NOMS_PROPRIETES, SYSTEMES_MODAUX, mondesOu, vraiEn };
