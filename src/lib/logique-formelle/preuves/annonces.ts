/*
 * Les annonces publiques sans savoir commun, ramenées à la logique épistémique ordinaire par les AXIOMES DE RÉDUCTION
 * de la logique des annonces publiques (Plaza 1989 ; Baltag, Moss et Solecki 1998) :
 *
 *   [φ!]p      ↔ (φ → p)                  pour un atome p
 *   [φ!]⊤      ↔ ⊤        [φ!]⊥ ↔ ¬φ
 *   [φ!]¬ψ     ↔ (φ → ¬[φ!]ψ)
 *   [φ!](ψ∧χ)  ↔ ([φ!]ψ ∧ [φ!]χ)
 *   [φ!]K_a ψ  ↔ (φ → K_a [φ!]ψ)         de même pour B_a, □, E_G, D_G (relations restreintes aux mondes φ)
 *   les autres connecteurs (∨, →, ↔, ⊕, ↑, ↓) : par leur définition à partir de ¬ et ∧, ou, ce qui revient au même
 *   ici, en distribuant la boîte (∨ → ↔ le font directement) ; ⟨φ!⟩ψ se lit φ ∧ [φ!]ψ ; ◇ se lit ¬□¬ ; ⥽ se lit □(… → …).
 *
 * On traduit de l'intérieur vers l'extérieur : les annonces imbriquées disparaissent une à une.
 *
 * VALIDITÉ DE LA RÉDUCTION. L'équivalence « [φ!]ψ ↔ sa traduction » est vraie dans TOUT modèle de Kripke (sans condition de
 * cadre) : la restriction d'un modèle aux mondes φ est évaluée telle quelle, qu'elle soit encore du cadre du système ou
 * non. La traduction est donc valable pour K comme pour S5 (et pour D, KD45 où la restriction peut perdre la sérialité :
 * c'est la lecture de `vraiEn`). Le savoir commun C_G ne se réduit pas (il faudrait le savoir commun relativisé) : il
 * reste hors de portée et la traduction renvoie null.
 */
import { type Formule, imp as impl } from "../syntaxe/ast";

export type TraductionAnnonces = { formule: Formule; raison?: undefined } | { formule: null; raison: string };

const non = (f: Formule): Formule => ({ t: "un", op: "non", f });

/** Les opérateurs dont la boîte « traverse » l'annonce : [φ!]O ψ ↔ (φ → O [φ!]ψ). */
const TRAVERSANTS = new Set(["nec", "K", "B", "E", "D"]);

class NonReductible extends Error {}

/** [φ!]χ pour χ sans annonce (φ aussi). */
function sous(phi: Formule, chi: Formule): Formule {
  switch (chi.t) {
    case "atome":
      return impl(phi, chi);
    case "vrai":
      return chi;
    case "faux":
      return non(phi);
    case "un":
      if (chi.op === "non") return impl(phi, non(sous(phi, chi.f)));
      if (TRAVERSANTS.has(chi.op)) return impl(phi, { ...chi, f: sous(phi, chi.f) });
      if (chi.op === "pos") return sous(phi, non({ t: "un", op: "nec", f: non(chi.f) }));
      if (chi.op === "C") throw new NonReductible("Le savoir commun C_G ne se réduit pas par les axiomes de réduction simples : il faudrait le savoir commun relativisé.");
      throw new NonReductible(`L'opérateur ${chi.op} n'a pas d'axiome de réduction dans ce moteur.`);
    case "bin":
      if (chi.op === "et" || chi.op === "ou" || chi.op === "imp" || chi.op === "eq") return { t: "bin", op: chi.op, g: sous(phi, chi.g), d: sous(phi, chi.d) };
      if (chi.op === "xor") return sous(phi, non({ t: "bin", op: "eq", g: chi.g, d: chi.d }));
      if (chi.op === "nand") return sous(phi, non({ t: "bin", op: "et", g: chi.g, d: chi.d }));
      if (chi.op === "nor") return sous(phi, non({ t: "bin", op: "ou", g: chi.g, d: chi.d }));
      if (chi.op === "strict") return sous(phi, { t: "un", op: "nec", f: { t: "bin", op: "imp", g: chi.g, d: chi.d } });
      throw new NonReductible(`Le connecteur ${chi.op} n'a pas d'axiome de réduction dans ce moteur.`);
    default:
      throw new NonReductible("Cette formule sort de la logique épistémique propositionnelle : pas d'axiome de réduction.");
  }
}

function traduire(f: Formule): Formule {
  switch (f.t) {
    case "un":
      return { ...f, f: traduire(f.f) };
    case "bin":
      return { ...f, g: traduire(f.g), d: traduire(f.d) };
    case "annonce": {
      const a = traduire(f.a);
      const r = sous(a, traduire(f.f));
      return f.boite ? r : { t: "bin", op: "et", g: a, d: r };
    }
    default:
      return f;
  }
}

/** La formule sans annonce publique équivalente (dans tout modèle de Kripke), ou la raison pour laquelle on ne sait pas. */
export function reduireAnnonces(f: Formule): TraductionAnnonces {
  try {
    return { formule: traduire(f) };
  } catch (e) {
    if (e instanceof NonReductible) return { formule: null, raison: e.message };
    throw e;
  }
}

/** La formule contient-elle une annonce publique ? */
export function contientAnnonce(f: Formule): boolean {
  switch (f.t) {
    case "annonce":
      return true;
    case "un":
      return contientAnnonce(f.f);
    case "bin":
      return contientAnnonce(f.g) || contientAnnonce(f.d);
    default:
      return false;
  }
}
