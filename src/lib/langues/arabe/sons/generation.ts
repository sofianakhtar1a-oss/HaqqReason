import "server-only";
import { corpsDemande, type VoixGeneree } from "./voix-generees";

/*
 * Faire dire un texte par une voix générée, à travers l'AI Gateway de Vercel (API REST documentée :
 * POST /v4/ai/speech-model, le son revient en base64). Sur Vercel, l'accès se prouve par le jeton
 * OIDC que la plateforme donne à chaque fonction ; ailleurs, par une clé AI_GATEWAY_API_KEY si elle
 * existe. Aucune autre dépendance.
 */

const PASSERELLE = "https://ai-gateway.vercel.sh/v4/ai/speech-model";

export type Jeton = { jeton: string; methode: "api-key" | "oidc" };

/** Comment cette fonction peut parler à l'AI Gateway (null : aucun moyen). */
export function jetonPasserelle(entetes: Headers): Jeton | null {
  const cle = process.env.AI_GATEWAY_API_KEY;
  if (cle) return { jeton: cle, methode: "api-key" };
  const oidc = entetes.get("x-vercel-oidc-token") ?? process.env.VERCEL_OIDC_TOKEN;
  return oidc ? { jeton: oidc, methode: "oidc" } : null;
}

export type Synthese = { ok: true; octets: Uint8Array; type: string } | { ok: false; message: string; statut: number };

function messageErreur(statut: number, detail: string): string {
  if (statut === 401 || statut === 403) return "L'AI Gateway refuse l'accès : vérifie que l'AI Gateway est activée pour ce projet Vercel.";
  if (statut === 402) return "Plus de crédits sur l'AI Gateway de Vercel : ajoute des crédits, puis relance.";
  if (statut === 429) return "Trop de demandes d'un coup : la génération reprendra au prochain lot.";
  return `La voix générée a échoué (${statut})${detail ? ` : ${detail.slice(0, 160)}` : ""}.`;
}

export async function synthetiser(v: VoixGeneree, texte: string, acces: Jeton, voixPerso?: string): Promise<Synthese> {
  let reponse: Response;
  try {
    reponse = await fetch(PASSERELLE, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${acces.jeton}`,
        "ai-gateway-auth-method": acces.methode,
        "ai-gateway-protocol-version": "0.0.1",
        "ai-speech-model-specification-version": "4",
        "ai-model-id": v.modele,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(corpsDemande(v, texte, voixPerso)),
      signal: AbortSignal.timeout(60_000),
    });
  } catch {
    return { ok: false, message: "L'AI Gateway ne répond pas. Réessaie dans un instant.", statut: 504 };
  }
  if (!reponse.ok) {
    let detail = "";
    try {
      const x = (await reponse.json()) as { error?: { message?: string } | string; message?: string };
      detail = typeof x.error === "string" ? x.error : (x.error?.message ?? x.message ?? "");
    } catch {
      detail = "";
    }
    return { ok: false, message: messageErreur(reponse.status, detail), statut: reponse.status };
  }
  try {
    const x = (await reponse.json()) as { audio?: string };
    if (!x.audio) return { ok: false, message: "La voix générée n'a rien renvoyé.", statut: 502 };
    const octets = Uint8Array.from(Buffer.from(x.audio, "base64"));
    if (octets.length < 400) return { ok: false, message: "Le son généré est vide.", statut: 502 };
    return { ok: true, octets, type: v.format === "wav" ? "audio/wav" : "audio/mpeg" };
  } catch {
    return { ok: false, message: "Réponse illisible de l'AI Gateway.", statut: 502 };
  }
}
