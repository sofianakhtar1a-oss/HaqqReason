import "server-only";
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose";
import { DESTINATAIRE, EMETTEUR, origineAttendue } from "./origine";

let cles: JWTVerifyGetKey | null = null;

/** Vérifie la signature de GitHub, la durée du jeton, son destinataire, puis le dépôt et la branche. Au moindre doute : refus. */
export async function origineReconnue(autorisation: string | null): Promise<boolean> {
  const jeton = /^Bearer ([\w-]+\.[\w-]+\.[\w-]+)$/.exec(autorisation ?? "")?.[1];
  if (!jeton) return false;
  try {
    cles ??= createRemoteJWKSet(new URL(`${EMETTEUR}/.well-known/jwks`));
    const { payload } = await jwtVerify(jeton, cles, { issuer: EMETTEUR, audience: DESTINATAIRE, algorithms: ["RS256"], maxTokenAge: "15m" });
    return origineAttendue(payload);
  } catch {
    return false;
  }
}
