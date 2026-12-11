/*
 * Les exercices sur les logiques temporelles : LTL sur une trace « lasso » (la valeur à un instant, les instants où
 * une formule est vraie, la validité avec une trace-réfutation à construire) et CTL sur une structure de transitions
 * (les états où une formule est vraie, expliqués par le calcul des points fixes). Tout est calculé par le moteur
 * (`semantique/temporelle.ts`) et expliqué en français.
 *
 * Les « instants » d'une trace sont ses positions distinctes : 0 … n−1 pour le préfixe (n instants), puis n … n+m−1
 * pour la boucle (m instants), qui ramène de l'instant n+m−1 à l'instant n. Un instant plus grand se ramène à sa position.
 */
import { analyser } from "../syntaxe/analyseur";
import type { Formule } from "../syntaxe/ast";
import { ecrire } from "../syntaxe/ecrire";
import { comparerNoms } from "../syntaxe/outils";
import {
  type CalculPointFixe,
  consequenceLTL,
  ecrireTrace,
  etatsOuCTL,
  nombrePositions,
  position,
  type StructureKripke,
  traceCTL,
  type Trace,
  verifierStructure,
  verifierTrace,
  vraiLTL,
} from "../semantique/temporelle";
import type { Verdict } from "./corriger";

export type { CalculPointFixe, StructureKripke, Trace };
export { ecrireTrace, nombrePositions, position, verifierStructure, verifierTrace, vraiLTL };

function lire(source: string, l: "ltl" | "ctl"): Formule {
  const r = analyser(source, l);
  if (!r.ok) throw new Error(`Formule illisible dans le contenu : « ${source} » (${r.erreur.message})`);
  return r.valeur;
}
export const lireLTL = (s: string) => lire(s, "ltl");
export const lireCTL = (s: string) => lire(s, "ctl");

const vf = (b: boolean) => (b ? "vraie" : "fausse");
const non = (f: Formule): Formule => ({ t: "un", op: "non", f });
const liste = (xs: (string | number)[]) => xs.join(", ");
const ensemble = (xs: string[]) => (xs.length === 0 ? "∅" : `{${liste(xs)}}`);
const CHIFFRES = "₀₁₂₃₄₅₆₇₈₉";
const indice = (k: number) => String(k).replace(/\d/g, (d) => CHIFFRES[Number(d)]);

/* ====================================================================================================
 * LTL
 * ==================================================================================================== */

/** Les propositions vraies à chaque position distincte de la trace. */
export function propositionsDe(t: Trace, k: number): string[] {
  return [...[...t.prefixe, ...t.boucle][k]].sort(comparerNoms);
}

/** L'instant qui suit la position k (le dernier instant de la boucle revient au début de la boucle). */
export function suivantDe(t: Trace, k: number): number {
  return k + 1 < nombrePositions(t) ? k + 1 : t.prefixe.length;
}

/** Les positions que visite la trace à partir de la position p, dans l'ordre de première visite (sans répétition). */
export function cheminDe(t: Trace, p: number): number[] {
  const sortie: number[] = [];
  const vus = new Set<number>();
  for (let k = p; !vus.has(k); k = suivantDe(t, k)) {
    vus.add(k);
    sortie.push(k);
  }
  return sortie;
}

const instantTexte = (k: number) => `l'instant ${k}`;

/** Pourquoi φ a cette valeur à l'instant i (une position, ou un instant quelconque) : le témoin pour F et U, l'instant fautif pour G… */
export function expliquerTrace(t: Trace, i: number, phi: Formule, profondeur = 3): string[] {
  const p = position(t, i);
  const v = vraiLTL(t, p, phi);
  const f = ecrire(phi);
  const L = nombrePositions(t);
  const n = t.prefixe.length;
  const sortie: string[] = [];
  const val = (k: number, g: Formule) => vraiLTL(t, k, g);
  const descendre = (k: number, g: Formule) => {
    if (profondeur > 1 && g.t !== "atome") sortie.push(...expliquerTrace(t, k, g, profondeur - 1));
  };
  const chemin = cheminDe(t, p);
  const visites = `${liste(chemin)}, puis on repasse par ${instantTexte(suivantDe(t, chemin[chemin.length - 1]))} et tout se répète`;
  const retour = (k: number) => (k < p ? " (on y revient en repassant par la boucle)" : "");
  const dit = (s: string) => sortie.push(`${f} est ${vf(v)} à ${instantTexte(p)} : ${s}`);
  switch (phi.t) {
    case "atome":
    case "meta": {
      const props = propositionsDe(t, p);
      dit(v ? `${f} figure parmi les propositions vraies à cet instant (${ensemble(props)}).` : props.length ? `${f} ne figure pas parmi les propositions vraies à cet instant (${ensemble(props)}).` : `aucune proposition n'est vraie à cet instant.`);
      break;
    }
    case "vrai":
    case "faux":
      sortie.push(`${f} est ${vf(v)} à tout instant.`);
      break;
    case "un": {
      const g = phi.f;
      switch (phi.op) {
        case "non":
          dit(`${ecrire(g)} y est ${vf(!v)}.`);
          descendre(p, g);
          break;
        case "X": {
          const s = suivantDe(t, p);
          dit(`${ecrire(g)} est ${vf(v)} à l'instant suivant, ${instantTexte(s)}${p === L - 1 ? ` (la boucle ramène de ${instantTexte(p)} à ${instantTexte(n)})` : ""}.`);
          descendre(s, g);
          break;
        }
        case "F": {
          const k = chemin.find((x) => val(x, g));
          if (k === undefined) dit(`${ecrire(g)} est fausse à chacun des instants que la trace visite à partir de là (${visites}) : elle ne fait ensuite que les répéter, donc ${ecrire(g)} n'arrivera jamais.`);
          else if (k === p) dit(`${ecrire(g)} y est déjà vraie (F inclut le présent).`);
          else {
            dit(`${ecrire(g)} devient vraie à ${instantTexte(k)}${retour(k)} ; c'est le premier témoin, et ${ecrire(g)} est fausse aux instants visités avant (${liste(chemin.slice(0, chemin.indexOf(k)))}).`);
          }
          if (k !== undefined) descendre(k, g);
          break;
        }
        case "G": {
          const k = chemin.find((x) => !val(x, g));
          if (k === undefined) dit(`${ecrire(g)} est vraie à chacun des instants que la trace visite à partir de là (${visites}) ; la suite ne fait que les répéter, il n'y a rien d'autre à vérifier.`);
          else {
            dit(`${ecrire(g)} est fausse à ${instantTexte(k)}${retour(k)} : c'est l'instant fautif.`);
            descendre(k, g);
          }
          break;
        }
        default:
          dit(`(opérateur hors LTL)`);
      }
      break;
    }
    case "bin": {
      const g = phi.g;
      const h = phi.d;
      const a = val(p, g);
      const b = val(p, h);
      if (["et", "ou", "imp", "eq", "xor", "nand", "nor"].includes(phi.op)) {
        dit(`${ecrire(g)} y est ${vf(a)} et ${ecrire(h)} y est ${vf(b)}.`);
        if (phi.op === "et" && !v) descendre(p, a ? h : g);
        else if (phi.op === "ou" && v) descendre(p, a ? g : h);
        else if (phi.op === "imp" && !v) {
          descendre(p, g);
          descendre(p, h);
        }
        break;
      }
      const G = ecrire(g);
      const H = ecrire(h);
      switch (phi.op) {
        case "U": {
          const m = chemin.findIndex((x) => val(x, h));
          if (m < 0) {
            dit(`${H} est fausse à chacun des instants visités (${visites}) : la promesse n'est jamais tenue, même si ${G} reste vraie.`);
            break;
          }
          const k = chemin[m];
          const fautif = chemin.slice(0, m).find((x) => !val(x, g));
          if (fautif === undefined) {
            dit(m === 0 ? `${H} est vraie tout de suite : le but est atteint, ${G} n'a rien à garantir.` : `${H} devient vraie à ${instantTexte(k)}${retour(k)}, et ${G} est vraie à chaque instant d'avant (${liste(chemin.slice(0, m))}).`);
            descendre(k, h);
          } else {
            dit(`${G} cesse d'être vraie à ${instantTexte(fautif)}${retour(fautif)}, avant que ${H} ne l'ait été : la chaîne est rompue.`);
            descendre(fautif, g);
          }
          break;
        }
        case "R": {
          const m = chemin.findIndex((x) => !val(x, h) || val(x, g));
          if (m < 0) dit(`${H} est vraie à chacun des instants visités (${visites}) : ${G} n'a jamais eu besoin de la libérer.`);
          else {
            const k = chemin[m];
            if (!val(k, h)) {
              dit(`${H} est fausse à ${instantTexte(k)}${retour(k)} alors que ${G} n'a pas été vraie avant pour la libérer.`);
              descendre(k, h);
            } else {
              dit(`${G} est vraie à ${instantTexte(k)}${retour(k)}, et ${H} l'a été jusque-là inclus : ${H} est maintenue jusqu'à ce que ${G} la libère.`);
              descendre(k, g);
            }
          }
          break;
        }
        case "W": {
          const m = chemin.findIndex((x) => val(x, h) || !val(x, g));
          if (m < 0) dit(`${G} est vraie à chacun des instants visités (${visites}) : W n'exige pas que ${H} arrive jamais.`);
          else {
            const k = chemin[m];
            if (val(k, h)) {
              dit(`${H} devient vraie à ${instantTexte(k)}${retour(k)}, et ${G} est vraie à chaque instant d'avant.`);
              descendre(k, h);
            } else {
              dit(`${G} cesse d'être vraie à ${instantTexte(k)}${retour(k)} sans que ${H} ait été vraie jusque-là.`);
              descendre(k, g);
            }
          }
          break;
        }
        default:
          dit(`(connecteur hors LTL)`);
      }
      break;
    }
    default:
      dit("");
  }
  return sortie;
}

/** Les positions d'une trace où φ est vraie. */
export function instantsVrais(t: Trace, phi: Formule): number[] {
  return Array.from({ length: nombrePositions(t) }, (_, k) => k).filter((k) => vraiLTL(t, k, phi));
}

/** Une phrase pour lire une trace : « préfixe de 1 instant (0), boucle de 2 instants (1, 2) qui revient à l'instant 1 ». */
export function decrireTrace(t: Trace): string {
  const n = t.prefixe.length;
  const m = t.boucle.length;
  const L = n + m;
  const avant = n === 0 ? "pas de préfixe" : `préfixe de ${n} instant${n > 1 ? "s" : ""} (${n > 1 ? `0 à ${n - 1}` : "0"})`;
  const boucle = `boucle de ${m} instant${m > 1 ? "s" : ""} (${m > 1 ? `${n} à ${L - 1}` : n}) qui revient à l'instant ${n} après l'instant ${L - 1}`;
  return `${avant}, ${boucle}`;
}

export function corrigerTrace(trace: Trace, formule: string, instant: number, valeur: boolean): Verdict {
  const phi = lireLTL(formule);
  const v = vraiLTL(trace, instant, phi);
  const p = position(trace, instant);
  return {
    juste: v === valeur,
    message: v === valeur ? `Juste : la formule est ${vf(v)} à l'instant ${instant}.` : `Non : la formule est ${vf(v)} à l'instant ${instant}.`,
    details: [...(instant !== p ? [`L'instant ${instant} est le même que l'instant ${p} : la boucle se répète sans fin.`] : []), ...expliquerTrace(trace, p, phi)],
  };
}

export function corrigerInstants(trace: Trace, formule: string, choisis: Set<number>): Verdict & { erreurs: number[] } {
  const phi = lireLTL(formule);
  const vrais = new Set(instantsVrais(trace, phi));
  const L = nombrePositions(trace);
  const erreurs = Array.from({ length: L }, (_, k) => k).filter((k) => vrais.has(k) !== choisis.has(k));
  if (erreurs.length === 0)
    return {
      juste: true,
      message: vrais.size === 0 ? "Juste : la formule n'est vraie à aucun instant." : `Juste : la formule est vraie ${vrais.size > 1 ? "aux instants" : "à l'instant"} ${liste([...vrais])}.`,
      details: Array.from({ length: Math.min(L, 6) }, (_, k) => expliquerTrace(trace, k, phi, 1)[0]),
      erreurs,
    };
  return {
    juste: false,
    message: `Pas tout à fait : ${erreurs.length === 1 ? `l'instant ${erreurs[0]} est mal classé` : `les instants ${liste(erreurs)} sont mal classés`}.`,
    details: erreurs.slice(0, 3).flatMap((k) => expliquerTrace(trace, k, phi, 2)),
    erreurs,
  };
}

/** Une trace proposée : bien formée, qui rend vraies les formules `vraies` et fausses les formules `fausses` à l'instant 0. */
export function jugerTrace(trace: Trace, vraies: Formule[], fausses: Formule[]): { ok: boolean; details: string[] } {
  const probleme = verifierTrace(trace);
  if (probleme) return { ok: false, details: [probleme] };
  for (const p of vraies) if (!vraiLTL(trace, 0, p)) return { ok: false, details: [`À l'instant 0, ${ecrire(p)} est fausse ; il la faut vraie.`, ...expliquerTrace(trace, 0, p, 2)] };
  for (const c of fausses) if (vraiLTL(trace, 0, c)) return { ok: false, details: [`À l'instant 0, ${ecrire(c)} est vraie ; il la faut fausse.`, ...expliquerTrace(trace, 0, c, 2)] };
  return { ok: true, details: [] };
}

/** La décision complète du moteur : valide (ou conséquence), ou une trace-réfutation vérifiée. */
export function validiteLTL(formule: string, premisses: string[] = []) {
  return consequenceLTL(premisses.map(lireLTL), lireLTL(formule));
}

export function corrigerValideLTL(formule: string, reponse: { valide: boolean; trace?: Trace }, premisses: string[] = []): Verdict {
  const conclusion = lireLTL(formule);
  const ps = premisses.map(lireLTL);
  const r = consequenceLTL(ps, conclusion);
  const sujet = ps.length ? "cette conséquence" : "cette formule";
  if (r.valide === null) return { juste: false, message: "Je ne parviens pas à trancher : signale-le, c'est une erreur de l'exercice.", details: [] };
  if (r.valide) {
    const details = [
      ps.length ? "Toute trace dont l'instant 0 rend vraies les prémisses rend vraie la conclusion : les prémisses jointes à la négation de la conclusion n'ont aucun modèle." : "Elle est vraie à l'instant 0 de toute trace : sa négation n'a aucun modèle.",
      "Le tableau du moteur a exploré toutes les façons de la rendre fausse : aucune ne tient toutes ses échéances (les F et les U doivent finir par être tenus).",
    ];
    return reponse.valide ? { juste: true, message: `Juste : ${sujet} est valide.`, details } : { juste: false, message: `Non : ${sujet} est valide.`, details };
  }
  const ce = r.contreExemple as Trace;
  const detailsCe = [
    `Une trace qui la réfute : ${ecrireTrace(ce)} (${decrireTrace(ce)}).`,
    ...ps.map((p) => `À l'instant 0, la prémisse ${ecrire(p)} est vraie.`),
    ...expliquerTrace(ce, 0, conclusion, 2),
  ];
  if (reponse.valide) return { juste: false, message: `Non : ${sujet} n'est pas valide.`, details: detailsCe };
  if (!reponse.trace) return { juste: true, message: `Juste : ${sujet} n'est pas valide.`, details: detailsCe };
  const j = jugerTrace(reponse.trace, ps, [conclusion]);
  if (!j.ok) return { juste: false, message: "Ce n'est pas valide, mais ta trace n'est pas une réfutation.", details: [...j.details, `Une trace qui marche : ${ecrireTrace(ce)}.`] };
  return { juste: true, message: `Juste : ${sujet} n'est pas valide, et ta trace le montre.`, details: [`Ta trace ${ecrireTrace(reponse.trace)} rend ${ps.length ? "les prémisses vraies et la conclusion fausse" : "la formule fausse"} à l'instant 0.`, ...expliquerTrace(reponse.trace, 0, conclusion, 2)] };
}

/* ====================================================================================================
 * CTL
 * ==================================================================================================== */

const succDe = (S: StructureKripke, s: string) => S.transitions.filter(([a]) => a === s).map(([, b]) => b);

/** Les états atteignables depuis s (s compris), dans l'ordre de la structure. */
export function atteignables(S: StructureKripke, s: string): string[] {
  const vus = new Set<string>([s]);
  for (const file = [s]; file.length > 0; ) {
    const u = file.shift() as string;
    for (const v of succDe(S, u)) if (!vus.has(v)) {
        vus.add(v);
        file.push(v);
      }
  }
  return S.etats.filter((e) => vus.has(e));
}

/** Le plus court chemin de `de` à un état `but`, dont tous les états avant le but sont `permis` (le but peut ne pas l'être). */
function cheminVers(S: StructureKripke, de: string, but: (e: string) => boolean, permis: (e: string) => boolean): string[] | null {
  if (but(de)) return [de];
  if (!permis(de)) return null;
  const pere = new Map<string, string>();
  const vus = new Set<string>([de]);
  for (const file = [de]; file.length > 0; ) {
    const u = file.shift() as string;
    for (const v of succDe(S, u)) {
      if (vus.has(v)) continue;
      vus.add(v);
      pere.set(v, u);
      if (but(v)) {
        const chemin = [v];
        for (let x = v; x !== de; ) {
          x = pere.get(x) as string;
          chemin.unshift(x);
        }
        return chemin;
      }
      if (permis(v)) file.push(v);
    }
  }
  return null;
}

/** Depuis s, un chemin infini qui reste dans `ens` (dont chaque état a un successeur dans `ens`) : s → … → x → … → x. */
function lasso(S: StructureKripke, s: string, ens: Set<string>): string[] {
  const chemin = [s];
  const vus = new Set([s]);
  for (let u = s; ; ) {
    const v = succDe(S, u).find((x) => ens.has(x)) as string;
    chemin.push(v);
    if (vus.has(v)) return chemin;
    vus.add(v);
    u = v;
  }
}

const fleches = (xs: string[]) => xs.join(" → ");

/** Les lignes qui décrivent un calcul de point fixe : le départ, chaque itération, le résultat. */
export function decrirePointFixe(c: CalculPointFixe): string[] {
  const grand = c.sorte === "plus grand point fixe";
  const lignes = [`${c.formule} : ${c.methode} — ${c.sorte} (on part ${grand ? "de tous les états" : "de rien"}).`];
  c.iterations.forEach((it, k) => lignes.push(`Z${indice(k)} = ${ensemble(it)}`));
  lignes.push(`Z${indice(c.iterations.length)} = Z${indice(c.iterations.length - 1)} : plus rien ne change, le point fixe est atteint.`);
  lignes.push(`Résultat pour ${c.formule} : ${ensemble(c.resultat)}.`);
  return lignes;
}

/** Pourquoi φ a cette valeur en l'état s : un témoin (un chemin) ou un contre-chemin, en phrases. */
export function expliquerCTL(S: StructureKripke, s: string, phi: Formule, profondeur = 2): string[] {
  const ens = (g: Formule) => new Set(etatsOuCTL(S, g));
  const v = ens(phi).has(s);
  const f = ecrire(phi);
  const sortie: string[] = [];
  const dit = (x: string) => sortie.push(`${f} est ${vf(v)} en ${s} : ${x}`);
  const descendre = (e: string, g: Formule) => {
    if (profondeur > 1 && g.t !== "atome") sortie.push(...expliquerCTL(S, e, g, profondeur - 1));
  };
  const etiquette = (e: string) => ensemble([...(S.etiquettes[e] ?? [])].sort(comparerNoms));
  switch (phi.t) {
    case "atome":
    case "meta":
      dit(v ? `${f} figure dans l'étiquette de ${s} (${etiquette(s)}).` : `${f} ne figure pas dans l'étiquette de ${s} (${etiquette(s)}).`);
      break;
    case "vrai":
    case "faux":
      sortie.push(`${f} est ${vf(v)} en tout état.`);
      break;
    case "un": {
      const g = phi.f;
      const G = ecrire(g);
      const vg = ens(g);
      const succ = succDe(S, s);
      switch (phi.op) {
        case "non":
          dit(`${G} y est ${vf(!v)}.`);
          descendre(s, g);
          break;
        case "EX": {
          const t = succ.find((x) => vg.has(x));
          dit(t !== undefined ? `${s} a un successeur, ${t}, où ${G} est vraie.` : `${G} est fausse dans tous les successeurs de ${s} (${liste(succ)}).`);
          if (t !== undefined) descendre(t, g);
          break;
        }
        case "AX": {
          const t = succ.find((x) => !vg.has(x));
          dit(t === undefined ? `${G} est vraie dans tous les successeurs de ${s} (${liste(succ)}).` : `${s} a un successeur, ${t}, où ${G} est fausse.`);
          if (t !== undefined) descendre(t, g);
          break;
        }
        case "EF": {
          const ch = cheminVers(S, s, (e) => vg.has(e), () => true);
          if (ch) {
            dit(ch.length === 1 ? `${G} est déjà vraie en ${s}.` : `l'exécution ${fleches(ch)} atteint ${ch[ch.length - 1]}, où ${G} est vraie.`);
            descendre(ch[ch.length - 1], g);
          } else dit(`depuis ${s}, on n'atteint que ${ensemble(atteignables(S, s))} et ${G} est fausse dans chacun de ces états.`);
          break;
        }
        case "AG": {
          const ch = cheminVers(S, s, (e) => !vg.has(e), () => true);
          if (ch) {
            dit(ch.length === 1 ? `${G} est déjà fausse en ${s}.` : `l'exécution ${fleches(ch)} atteint ${ch[ch.length - 1]}, où ${G} est fausse.`);
            descendre(ch[ch.length - 1], g);
          } else dit(`${G} est vraie dans tous les états atteignables depuis ${s} (${liste(atteignables(S, s))}).`);
          break;
        }
        case "EG": {
          const eg = ens(phi);
          if (v) {
            const l = lasso(S, s, eg);
            dit(`l'exécution ${fleches(l)} (et ainsi de suite en boucle) reste dans ${G} pour toujours.`);
          } else if (!vg.has(s)) dit(`${G} est déjà fausse en ${s}.`);
          else dit(`toute exécution depuis ${s} finit par quitter les états où ${G} est vraie (${ensemble(S.etats.filter((e) => vg.has(e)))}) : aucun chemin n'y reste pour toujours.`);
          break;
        }
        case "AF": {
          if (v) {
            if (vg.has(s)) dit(`${G} est déjà vraie en ${s}.`);
            else dit(`${G} est fausse en ${s}, mais chaque successeur (${liste(succ)}) vérifie AF ${G} : toute exécution finit par rencontrer ${G}.`);
          } else {
            const egNon = new Set(etatsOuCTL(S, { t: "un", op: "EG", f: non(g) }));
            dit(`l'exécution ${fleches(lasso(S, s, egNon))} (et ainsi de suite en boucle) ne rencontre jamais ${G}.`);
          }
          break;
        }
        default:
          dit("(opérateur hors CTL)");
      }
      break;
    }
    case "bin": {
      const g = phi.g;
      const h = phi.d;
      const G = ecrire(g);
      const H = ecrire(h);
      const vg = ens(g);
      const vh = ens(h);
      if (phi.op === "EU") {
        const ch = cheminVers(S, s, (e) => vh.has(e), (e) => vg.has(e));
        if (ch) {
          dit(ch.length === 1 ? `${H} est déjà vraie en ${s}.` : `l'exécution ${fleches(ch)} atteint ${ch[ch.length - 1]}, où ${H} est vraie, en ne passant avant que par des états où ${G} est vraie.`);
          descendre(ch[ch.length - 1], h);
        } else dit(`aucune exécution depuis ${s} n'atteint un état où ${H} est vraie en ne traversant que des états où ${G} est vraie.`);
        break;
      }
      if (phi.op === "AU") {
        if (v) {
          if (vh.has(s)) dit(`${H} est déjà vraie en ${s}.`);
          else dit(`${G} est vraie en ${s} et chaque successeur (${liste(succDe(S, s))}) vérifie ${f} : toute exécution atteint ${H}, en passant par des états où ${G} est vraie.`);
        } else {
          const cassure = cheminVers(S, s, (e) => !vg.has(e) && !vh.has(e), (e) => !vh.has(e));
          if (cassure && cassure.length === 1) dit(`ni ${G} ni ${H} n'est vraie en ${s} : ${G} cesse avant que ${H} n'ait été atteinte.`);
          else if (cassure) dit(`l'exécution ${fleches(cassure)} arrive en ${cassure[cassure.length - 1]}, où ni ${G} ni ${H} n'est vraie : ${G} cesse avant que ${H} n'ait été atteinte.`);
          else {
            const egNon = new Set(etatsOuCTL(S, { t: "un", op: "EG", f: non(h) }));
            dit(`l'exécution ${fleches(lasso(S, s, egNon))} (et ainsi de suite en boucle) n'atteint jamais ${H}.`);
          }
        }
        break;
      }
      if (["et", "ou", "imp", "eq", "xor", "nand", "nor"].includes(phi.op)) {
        dit(`${G} y est ${vf(vg.has(s))} et ${H} y est ${vf(vh.has(s))}.`);
        if (phi.op === "et" && !v) descendre(s, vg.has(s) ? h : g);
        else if (phi.op === "ou" && v) descendre(s, vg.has(s) ? g : h);
        else if (phi.op === "imp" && !v) {
          descendre(s, g);
          descendre(s, h);
        }
      } else dit("");
      break;
    }
    default:
      dit("");
  }
  return sortie;
}

/** Les calculs de point fixe de la formule elle-même (pas de ses sous-formules), en lignes. */
export function lignesPointFixe(S: StructureKripke, phi: Formule): string[] {
  const cle = ecrire(phi);
  return traceCTL(S, phi)
    .calculs.filter((c) => c.formule === cle)
    .flatMap(decrirePointFixe);
}

export function corrigerCTL(S: StructureKripke, formule: string, choisis: Set<string>): Verdict & { erreurs: string[] } {
  const phi = lireCTL(formule);
  const vrais = new Set(etatsOuCTL(S, phi));
  const erreurs = S.etats.filter((e) => vrais.has(e) !== choisis.has(e));
  const point = lignesPointFixe(S, phi);
  if (erreurs.length === 0) {
    const vus = S.etats.filter((e) => vrais.has(e)).slice(0, 1).concat(S.etats.filter((e) => !vrais.has(e)).slice(0, 1));
    return {
      juste: true,
      message: vrais.size === 0 ? "Juste : la formule n'est vraie en aucun état." : `Juste : la formule est vraie en ${liste(S.etats.filter((e) => vrais.has(e)))}.`,
      details: point.length ? point : vus.flatMap((e) => expliquerCTL(S, e, phi, 2)),
      erreurs,
    };
  }
  return {
    juste: false,
    message: `Pas tout à fait : ${erreurs.length === 1 ? `l'état ${erreurs[0]} est mal classé` : `les états ${liste(erreurs)} sont mal classés`}.`,
    details: [...erreurs.slice(0, 3).flatMap((e) => expliquerCTL(S, e, phi, 2)), ...point],
    erreurs,
  };
}
