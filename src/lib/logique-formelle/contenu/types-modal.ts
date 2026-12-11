import type { SystemeModal } from "../semantique/kripke";

/**
 * Les blocs de cours des arbres modaux étiquetés (logique modale propositionnelle).
 *  - `tableau-modal` : l'arbre à mondes étiquetés de ces formules (supposées vraies ensemble au monde w0) dans le
 *    système donné, construit par le moteur ; fermé : aucun modèle ; branche ouverte : le contre-modèle est dessiné.
 *    Pour prouver φ, on écrit ¬φ.
 * Composant : `TableauModalVue` (src/app/logique/_ui/TableauxModaux.tsx). Vérificateur : `verifierBlocModal`.
 */
export type BlocsModal = {
  b: "tableau-modal";
  formules: string[];
  systeme: SystemeModal;
  /** Le langage des formules : `modale` (par défaut, une seule relation), `epistemique` (une relation par agent, annonces) ou `temporelle` (G, F, H, P ; systèmes Kt, Kt4). */
  langage?: "modale" | "epistemique" | "temporelle";
  legende?: string;
};
