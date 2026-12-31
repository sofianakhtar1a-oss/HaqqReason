/**
 * D'où vient un envoi direct ? GitHub signe, pour chaque passage d'un automatisme, un jeton de quelques minutes qui dit de
 * quel dépôt, de quelle branche et de quel fichier il vient. Le site n'accepte que le sien : aucun mot de passe à ranger
 * nulle part, donc aucun mot de passe à voler. Seul quelqu'un qui peut écrire dans le dépôt peut faire un envoi, et celui-là
 * peut déjà changer tout le code du site.
 */
export const EMETTEUR = "https://token.actions.githubusercontent.com";
export const DESTINATAIRE = "haqqreason-envois";

/** Le numéro du dépôt du site. Il ne change jamais, même si le dépôt est renommé ; une copie en a toujours un autre. */
const DEPOT = "1456742569";
const BRANCHE = "refs/heads/envois";
const AUTOMATISME = `/.github/workflows/envois.yml@${BRANCHE}`;

/** Vrai si le jeton (dont la signature est déjà vérifiée) décrit bien l'automatisme des envois. */
export function origineAttendue(jeton: Record<string, unknown>): boolean {
  return (
    String(jeton.repository_id ?? "") === DEPOT &&
    jeton.ref === BRANCHE &&
    jeton.event_name === "push" &&
    jeton.runner_environment === "github-hosted" &&
    typeof jeton.workflow_ref === "string" &&
    jeton.workflow_ref.endsWith(AUTOMATISME)
  );
}
