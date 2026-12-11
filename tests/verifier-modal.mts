/*
 * La vérification des blocs de cours des arbres modaux : `tableau-modal` (formules lisibles en logique modale,
 * système connu, l'arbre se termine : fermé, ou branche ouverte avec modèle vérifié).
 */
import type { BlocsModal } from "../src/lib/logique-formelle/contenu/types-modal";
import { arbreModal } from "../src/lib/logique-formelle/preuves/tableaux-modaux";
import { arbreMultiModal } from "../src/lib/logique-formelle/preuves/tableaux-multi-modaux";
import { SYSTEMES_MODAUX } from "../src/lib/logique-formelle/semantique/kripke";
import { analyser } from "../src/lib/logique-formelle/syntaxe/analyseur";
import type { Formule } from "../src/lib/logique-formelle/syntaxe/ast";
import type { LangageId } from "../src/lib/logique-formelle/syntaxe/langages";

type Erreur = (ou: string, message: string) => void;

/** Renvoie false si le bloc n'est pas un bloc modal ; sinon le contrôle et signale chaque défaut. */
export function verifierBlocModal(ou: string, b: BlocsModal | { b: string }, l: LangageId, erreur: Erreur): boolean {
  if (b.b !== "tableau-modal") return false;
  const bloc = b as BlocsModal;
  if (!Object.hasOwn(SYSTEMES_MODAUX, bloc.systeme)) {
    erreur(ou, `système modal inconnu : « ${String(bloc.systeme)} »`);
    return true;
  }
  if (!Array.isArray(bloc.formules) || bloc.formules.length === 0) {
    erreur(ou, "tableau-modal : au moins une formule est attendue");
    return true;
  }
  const langage = bloc.langage ?? "modale";
  if (langage === "modale" && l !== "modale" && l !== "modale-po") erreur(ou, `tableau-modal : le chapitre est en langage « ${l} », précise le langage du bloc (langage: "epistemique" ou "temporelle")`);
  const lues: Formule[] = [];
  for (const s of bloc.formules) {
    const r = analyser(typeof s === "string" ? s : "", langage);
    if (!r.ok) erreur(ou, `tableau-modal : formule « ${String(s)} » illisible : ${r.erreur.message}`);
    else lues.push(r.valeur);
  }
  if (lues.length !== bloc.formules.length) return true;
  const arbre = langage === "modale" ? arbreModal(lues, bloc.systeme) : arbreMultiModal(lues, bloc.systeme);
  if (arbre.statut === "inconnu") erreur(ou, `tableau-modal : l'arbre ne se termine pas${arbre.raison ? ` (${arbre.raison})` : ""}`);
  else if (arbre.statut === "ouvert" && !arbre.modele) erreur(ou, "tableau-modal : branche ouverte sans modèle vérifié");
  return true;
}
