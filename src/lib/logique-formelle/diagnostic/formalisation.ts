/*
 * La correction d'une formalisation : la personne traduit une phrase en formule. On accepte toute formule
 * logiquement équivalente à la réponse attendue. Sinon, on cherche l'erreur précise (réciproque, ↔ pour →,
 * ou inclusif ou exclusif, portée d'une négation ou d'un quantificateur, ∀ avec ∧, ∃ avec →, ordre des
 * quantificateurs…) et on montre une situation concrète où la phrase et la formule ne disent pas la même chose.
 */
import { type Formule, memeFormule, type Terme } from "../syntaxe/ast";
import { analyser, type ErreurAnalyse } from "../syntaxe/analyseur";
import { ecrire } from "../syntaxe/ecrire";
import type { LangageId } from "../syntaxe/langages";
import { atomes, signature, variablesLibres } from "../syntaxe/outils";
import { equivalentes, evaluer, type Valuation } from "../semantique/classique";
import { equivalentesPO, satisfait, type Structure } from "../semantique/premier-ordre";
import { equivalentesLibre } from "../semantique/libre";
import { equivalentesLTL } from "../semantique/temporelle";
import { resumerModele, validiteDans } from "../exercices/kripke";
import { alphaEquivalentes } from "../syntaxe/outils";

/** Les langages non classiques et le système dans lequel on compare deux traductions (le plus faible qui convienne). */
const SYSTEME_DE: Partial<Record<LangageId, "K" | "KD" | "S5" | "S4">> = { modale: "K", deontique: "KD", epistemique: "S5" };

/** L'équivalence de deux formules hors de la logique classique : oui, non (avec une situation qui les sépare), ou inconnu. */
export function equivalenceNonClassique(R: Formule, A: Formule, langage: LangageId): { verdict: "oui" | "non" | "inconnu"; situation?: string } {
  if (memeFormule(R, A) || alphaEquivalentes(R, A)) return { verdict: "oui" };
  const bi: Formule = { t: "bin", op: "eq", g: R, d: A };
  const systeme = SYSTEME_DE[langage];
  if (systeme) {
    const j = validiteDans(bi, systeme);
    if (j.verdict === "valide") return { verdict: "oui" };
    if (j.verdict === "non-valide" && j.contreModele) return { verdict: "non", situation: `dans le modèle ${resumerModele(j.contreModele.modele)}, au monde ${j.contreModele.monde}` };
    return { verdict: "inconnu" };
  }
  if (langage === "ltl") {
    const j = equivalentesLTL(R, A);
    return j.equivalentes === true ? { verdict: "oui" } : j.equivalentes === false ? { verdict: "non" } : { verdict: "inconnu" };
  }
  if (langage === "libre") {
    const j = equivalentesLibre(R, A, "positive");
    return j.verdict === "oui" ? { verdict: "oui" } : j.verdict === "non" ? { verdict: "non" } : { verdict: "inconnu" };
  }
  return { verdict: "inconnu" };
}

export type Correction = {
  juste: boolean;
  /** Le verdict en une phrase. */
  message: string;
  /** Les explications : pourquoi c'est juste, ou ce qui ne va pas et pourquoi. */
  details: string[];
  /** La réponse attendue, écrite. */
  attendue: string;
  /** Une situation où la phrase et la formule donnée diffèrent. */
  situation?: string;
  erreurSyntaxe?: ErreurAnalyse;
};

export type DemandeFormalisation = {
  reponse: string;
  attendue: string;
  langage: LangageId;
  /** Le dictionnaire : symbole → sens (p : « il pleut », F : « … est un fruit », a : « Alice »). */
  dictionnaire?: Record<string, string>;
};

const non = (f: Formule): Formule => ({ t: "un", op: "non", f });

/* ---------- Les erreurs typiques ---------- */

type Mutation = { f: Formule; message: string };

/** Toutes les façons de faire une seule erreur typique sur la formule attendue. */
export function mutations(a: Formule): Mutation[] {
  const sortie: Mutation[] = [];
  const tx = ecrire;
  const visiter = (g: Formule, remplacer: (h: Formule) => Formule) => {
    const ajouter = (h: Formule, message: string) => sortie.push({ f: remplacer(h), message });
    if (g.t === "bin") {
      const { g: A, d: B } = g;
      switch (g.op) {
        case "imp":
          ajouter(
            { t: "bin", op: "imp", g: B, d: A },
            `Tu as écrit la réciproque : la phrase dit ${tx(g)}, et toi ${tx({ t: "bin", op: "imp", g: B, d: A })}. Une condition suffisante n'est pas une condition nécessaire : « si A alors B » et « A seulement si B » donnent A → B, tandis que « A si B » et « A pourvu que B » donnent B → A.`,
          );
          ajouter(
            { t: "bin", op: "eq", g: A, d: B },
            `Tu as mis un biconditionnel (↔) là où la phrase ne dit qu'une implication : ${tx(g)}. « Si » n'est pas « si et seulement si » : la phrase ne dit rien du cas où ${tx(A)} est faux.`,
          );
          ajouter({ t: "bin", op: "imp", g: non(A), d: non(B) }, `Tu as écrit l'inverse, ${tx({ t: "bin", op: "imp", g: non(A), d: non(B) })}, qui n'équivaut pas à ${tx(g)} (c'est le sophisme de la négation de l'antécédent). La forme équivalente est la contraposée : ${tx({ t: "bin", op: "imp", g: non(B), d: non(A) })}.`);
          ajouter({ t: "bin", op: "et", g: A, d: B }, `Tu as mis une conjonction (∧) là où la phrase pose une condition : il faut ${tx(g)}. « Si A, B » n'affirme ni A ni B.`);
          break;
        case "eq":
          ajouter({ t: "bin", op: "imp", g: A, d: B }, `Il manque un sens : la phrase dit « si et seulement si », donc les deux implications, ${tx(g)}. Tu n'as écrit que ${tx({ t: "bin", op: "imp", g: A, d: B })}.`);
          ajouter({ t: "bin", op: "imp", g: B, d: A }, `Il manque un sens : la phrase dit « si et seulement si », donc ${tx(g)}. Tu n'as écrit que ${tx({ t: "bin", op: "imp", g: B, d: A })}.`);
          break;
        case "ou":
          ajouter({ t: "bin", op: "xor", g: A, d: B }, `Le « ou » de la phrase est inclusif (l'un, l'autre ou les deux) : il faut ∨. Ton ⊕ exclut le cas où ${tx(A)} et ${tx(B)} sont vrais tous les deux.`);
          ajouter({ t: "bin", op: "et", g: A, d: B }, `Tu as confondu « ou » et « et » : la phrase demande seulement l'un des deux, ${tx(g)}.`);
          break;
        case "xor":
          ajouter({ t: "bin", op: "ou", g: A, d: B }, `La phrase dit « ou bien… ou bien » : l'un ou l'autre, mais pas les deux. Ton ∨ laisse passer le cas où les deux sont vrais ; il faut ${tx(g)}, ou (A ∨ B) ∧ ¬(A ∧ B).`);
          break;
        case "et":
          ajouter({ t: "bin", op: "ou", g: A, d: B }, `Tu as confondu « et » et « ou » : la phrase affirme les deux, ${tx(g)}.`);
          ajouter({ t: "bin", op: "imp", g: A, d: B }, `La phrase affirme les deux (${tx(g)}) ; ton implication ne pose qu'une condition.`);
          break;
      }
      visiter(A, (h) => remplacer({ ...g, g: h }));
      visiter(B, (h) => remplacer({ ...g, d: h }));
      return;
    }
    if (g.t === "un" && g.op === "non") {
      const n = g.f;
      sortie.push({ f: remplacer(n), message: `Il manque une négation : la phrase nie ${tx(n)}.` });
      if (n.t === "bin" && (n.op === "et" || n.op === "ou")) {
        const autre = n.op === "et" ? "ou" : "et";
        const mal: Formule = { t: "bin", op: n.op, g: non(n.g), d: non(n.d) };
        sortie.push({
          f: remplacer(mal),
          message: `Erreur de De Morgan : la négation de ${tx(n)} est ${tx({ t: "bin", op: autre, g: non(n.g), d: non(n.d) })} (on change ${n.op === "et" ? "∧ en ∨" : "∨ en ∧"}), pas ${tx(mal)}.`,
        });
        const portee: Formule = { t: "bin", op: n.op, g: non(n.g), d: n.d };
        sortie.push({ f: remplacer(portee), message: `La négation ne porte pas sur la bonne partie : la phrase nie ${tx(n)} en entier, ta négation ne porte que sur ${tx(n.g)}.` });
      }
      if (n.t === "quant") {
        const aucun: Formule = { t: "quant", q: n.q, v: n.v, f: non(n.f) };
        if (n.q === "tout")
          sortie.push({ f: remplacer(aucun), message: `« Pas tous » n'est pas « aucun » : ${tx(g)} dit qu'au moins un ne l'est pas ; ${tx(aucun)} dirait qu'aucun ne l'est.` });
        else sortie.push({ f: remplacer(aucun), message: `« Il n'y en a aucun » (${tx(g)}) n'est pas « il y en a un qui ne l'est pas » (${tx(aucun)}).` });
      }
      visiter(n, (h) => remplacer(non(h)));
      return;
    }
    if (g.t === "un") {
      sortie.push({ f: remplacer(g.f), message: `Il manque l'opérateur ${tx({ ...g, f: { t: "atome", nom: "…" } }).replace("…", "")} devant ${tx(g.f)}.` });
      visiter(g.f, (h) => remplacer({ ...g, f: h }));
      return;
    }
    if (g.t === "quant") {
      const corps = g.f;
      const autreQ = g.q === "tout" ? "existe" : "tout";
      sortie.push({
        f: remplacer({ ...g, q: autreQ }),
        message: g.q === "tout" ? `Il faut ∀ (tous) et non ∃ (au moins un) devant ${g.v}.` : `Il faut ∃ (au moins un) et non ∀ (tous) devant ${g.v}.`,
      });
      sortie.push({ f: remplacer({ t: "un", op: "non", f: { ...g } }), message: "Il y a une négation de trop devant le quantificateur." });
      if (corps.t === "bin" && corps.op === "imp" && g.q === "tout")
        sortie.push({
          f: remplacer({ ...g, f: { ...corps, op: "et" } }),
          message: `Avec ∀, on relie les deux propriétés par → : « tous les F sont G » donne ∀x(Fx → Gx). Ta formule ${tx({ ...g, f: { ...corps, op: "et" } })} dit que tout individu, sans exception, a les deux propriétés.`,
        });
      if (corps.t === "bin" && corps.op === "et" && g.q === "existe")
        sortie.push({
          f: remplacer({ ...g, f: { ...corps, op: "imp" } }),
          message: `Avec ∃, on relie les deux propriétés par ∧ : « un F est G » donne ∃x(Fx ∧ Gx). Ta formule ${tx({ ...g, f: { ...corps, op: "imp" } })} est vraie dès qu'il existe un seul individu qui n'est pas F — elle ne dit presque rien.`,
        });
      // L'ordre de deux quantificateurs qui se suivent.
      if (corps.t === "quant" && corps.q !== g.q) {
        const inverse: Formule = { ...corps, f: { ...g, f: corps.f } };
        sortie.push({
          f: remplacer(inverse),
          message: `L'ordre des quantificateurs est inversé. ${g.q === "tout" ? `∀${g.v}∃${corps.v} : chacun a le sien (il peut être différent pour chacun)` : `∃${g.v}∀${corps.v} : un seul et même pour tous`} — ce n'est pas ${corps.q === "tout" ? `∀${corps.v}∃${g.v}` : `∃${corps.v}∀${g.v}`}.`,
        });
      }
      visiter(corps, (h) => remplacer({ ...g, f: h }));
      return;
    }
  };
  visiter(a, (h) => h);
  return sortie;
}

/* ---------- Situations concrètes ---------- */

function sens(dictionnaire: Record<string, string> | undefined, symbole: string): string {
  const s = dictionnaire?.[symbole];
  return s ? ` (« ${s} »)` : "";
}

function situationPropositionnelle(v: Valuation, dictionnaire?: Record<string, string>): string {
  return Object.keys(v)
    .map((x) => `${x} est ${v[x] ? "vrai" : "faux"}${sens(dictionnaire, x)}`)
    .join(", ");
}

function situationStructure(M: Structure, dictionnaire?: Record<string, string>): string {
  const morceaux: string[] = [];
  morceaux.push(M.domaine.length === 1 ? "un seul individu, 1" : `${M.domaine.length} individus : ${M.domaine.join(", ")}`);
  for (const [c, v] of Object.entries(M.constantes)) morceaux.push(`${c}${sens(dictionnaire, c)} est ${v}`);
  for (const [p, ext] of Object.entries(M.predicats)) {
    const elems = [...ext];
    const nom = `${p}${sens(dictionnaire, p)}`;
    if (elems.length === 1 && elems[0] === "") morceaux.push(`${nom} est vrai`);
    else if (elems.length === 0) morceaux.push(`${nom} ne s'applique à personne`);
    else morceaux.push(`${nom} s'applique à ${elems.map((e) => (e.includes(",") ? `(${e})` : e)).join(", ")}`);
  }
  return morceaux.join(" ; ");
}

/* ---------- La correction ---------- */

function verifierVocabulaire(reponse: Formule, attendue: Formule, langage: LangageId, dictionnaire?: Record<string, string>): string | null {
  const permis = new Set(Object.keys(dictionnaire ?? {}));
  if (langage === "po" || langage === "so" || langage === "libre" || langage === "modale-po") {
    const sr = signature(reponse);
    const sa = signature(attendue);
    for (const [p, n] of sr.predicats) {
      if (!sa.predicats.has(p) && !permis.has(p)) return `Le prédicat ${p} n'est pas dans le dictionnaire de l'exercice.`;
      const attendueN = sa.predicats.get(p);
      if (attendueN !== undefined && attendueN !== n) return `${p} prend ${attendueN} argument${attendueN > 1 ? "s" : ""} (tu lui en as donné ${n}).`;
    }
    for (const c of sr.constantes) if (!sa.constantes.has(c) && !permis.has(c)) return `La constante ${c} n'est pas dans le dictionnaire de l'exercice.`;
    return null;
  }
  const lettresAttendues = new Set(atomes(attendue));
  for (const x of atomes(reponse)) if (!lettresAttendues.has(x) && !permis.has(x)) return `La lettre ${x} n'est pas dans le dictionnaire de l'exercice${permis.size ? ` (${[...permis].join(", ")})` : ""}.`;
  return null;
}

/** Une variable libre vient-elle d'une portée trop courte (∀x Fx → Gx) ? */
function diagnosticPortee(f: Formule): string | null {
  const libres = variablesLibres(f);
  if (libres.size === 0) return null;
  let trouve: string | null = null;
  const parcourir = (g: Formule) => {
    if (trouve) return;
    if (g.t === "bin" && g.g.t === "quant") {
      const q = g.g;
      if (variablesLibres(g.d).has(q.v)) {
        const corrige: Formule = { t: "quant", q: q.q, v: q.v, f: { t: "bin", op: g.op, g: q.f, d: g.d } };
        trouve = `La portée de ${q.q === "tout" ? "∀" : "∃"}${q.v} s'arrête trop tôt : sans parenthèses, elle ne couvre que ${ecrire(q.f)}, et le ${q.v} de ${ecrire(g.d)} reste libre. Écris ${ecrire(corrige)}.`;
      }
    }
    if (g.t === "bin") {
      parcourir(g.g);
      parcourir(g.d);
    } else if (g.t === "un" || g.t === "quant") parcourir(g.f);
  };
  parcourir(f);
  if (trouve) return trouve;
  const v = [...libres][0];
  return `La variable ${v} est libre : aucun quantificateur ne la lie. Une phrase complète ne laisse aucune variable libre (ajoute ∀${v} ou ∃${v}, ou une constante).`;
}

export function corrigerFormalisation(d: DemandeFormalisation): Correction {
  const attendue = analyser(d.attendue, d.langage);
  if (!attendue.ok) throw new Error(`Réponse attendue mal écrite : ${d.attendue} (${attendue.erreur.message})`);
  const A = attendue.valeur;
  const texteAttendu = ecrire(A);
  const r = analyser(d.reponse, d.langage);
  if (!r.ok) return { juste: false, message: "La formule est mal écrite.", details: [r.erreur.message], attendue: texteAttendu, erreurSyntaxe: r.erreur };
  const R = r.valeur;
  const vocab = verifierVocabulaire(R, A, d.langage, d.dictionnaire);
  if (vocab) return { juste: false, message: "Un symbole ne vient pas du dictionnaire.", details: [vocab], attendue: texteAttendu };
  const premierOrdre = d.langage === "po" || d.langage === "so" || d.langage === "libre" || d.langage === "modale-po";
  if (premierOrdre && variablesLibres(R).size > 0 && variablesLibres(A).size === 0) {
    return { juste: false, message: "Ta formule n'est pas une phrase complète.", details: [diagnosticPortee(R)!], attendue: texteAttendu };
  }
  // Équivalence hors de la logique classique (modale, déontique, épistémique, LTL, libre…).
  const nonClassique = !["prop", "po", "so"].includes(d.langage);
  if (nonClassique) {
    const j = equivalenceNonClassique(R, A, d.langage);
    if (j.verdict === "oui") return reussite(R, A, texteAttendu);
    return {
      juste: false,
      message: "Ta formule ne dit pas la même chose que la phrase.",
      details: j.situation ? [`Elles diffèrent ${j.situation}.`] : ["Compare-la, morceau par morceau, à la réponse attendue."],
      attendue: texteAttendu,
    };
  }
  // Équivalence.
  if (!premierOrdre) {
    const eq = equivalentes(R, A);
    if (eq.ok) return reussite(R, A, texteAttendu);
    const v = eq.contreExemple!;
    const mut = mutations(A).find((m) => equivalentes(R, m.f).ok);
    const valeurPhrase = evaluer(A, v);
    return {
      juste: false,
      message: mut ? "Ce n'est pas tout à fait ça." : "Ta formule ne dit pas la même chose que la phrase.",
      details: [
        ...(mut ? [mut.message] : []),
        `Par exemple, si ${situationPropositionnelle(v, d.dictionnaire)}, la phrase est ${valeurPhrase ? "vraie" : "fausse"} mais ta formule est ${valeurPhrase ? "fausse" : "vraie"}.`,
      ],
      attendue: texteAttendu,
      situation: situationPropositionnelle(v, d.dictionnaire),
    };
  }
  const j = equivalentesPO(R, A);
  if (j.verdict === "oui") return reussite(R, A, texteAttendu);
  const mut = mutations(A).find((m) => equivalentesPO(R, m.f).verdict === "oui");
  const details: string[] = [];
  if (mut) details.push(mut.message);
  let situation: string | undefined;
  if (j.contreModele) {
    situation = situationStructure(j.contreModele, d.dictionnaire);
    let vp: boolean | null = null;
    try {
      vp = satisfait(A, j.contreModele);
    } catch {
      vp = null;
    }
    if (vp !== null) details.push(`Par exemple, avec ${situation}, la phrase est ${vp ? "vraie" : "fausse"} mais ta formule est ${vp ? "fausse" : "vraie"}.`);
  }
  if (j.verdict === "inconnu" && !mut)
    return {
      juste: false,
      message: "Je n'arrive pas à établir que ta formule équivaut à la réponse attendue.",
      details: ["Compare-la avec la réponse attendue ci-dessous : si tu penses qu'elles disent la même chose, réécris-la plus simplement."],
      attendue: texteAttendu,
    };
  return { juste: false, message: mut ? "Ce n'est pas tout à fait ça." : "Ta formule ne dit pas la même chose que la phrase.", details, attendue: texteAttendu, situation };
}

function reussite(R: Formule, A: Formule, texteAttendu: string): Correction {
  const meme = memeFormule(R, A);
  return {
    juste: true,
    message: "Juste.",
    details: meme ? [] : [`Ta formule est écrite autrement que la réponse attendue (${texteAttendu}), mais elle lui est logiquement équivalente : elle dit exactement la même chose.`],
    attendue: texteAttendu,
  };
}

/** Pour les tests : la formule d'une mutation, en texte. */
export const ecrireMutation = (m: Mutation) => ecrire(m.f);
export type { Terme };
