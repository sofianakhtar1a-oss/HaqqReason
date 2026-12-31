import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { executerEnvoi } from "@/lib/envois/operations";
import { lirePorte } from "@/lib/envois/porte";
import { clePublique, ouvrir } from "@/lib/envois/scelle";
import { origineReconnue } from "@/lib/envois/verifier-origine";

/*
 * Envois directs : ajouter ou corriger du contenu sans passer par le mode créateur (voir docs/ENVOIS-DIRECTS.md).
 *
 * GET  : la porte est-elle ouverte, et la clé publique pour sceller un paquet. Rien de secret.
 * POST : un paquet scellé, remis par l'automatisme GitHub du dépôt. Trois verrous, dans cet ordre : le jeton signé par
 *        GitHub, l'interrupteur du créateur, puis le sceau du paquet.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/** Un peu moins que la limite du serveur (4,5 Mo par demande). */
const PAQUET_AU_PLUS = 4_400_000;
const SANS_GARDER = { "Cache-Control": "no-store" };

const refus = (etat: number, raison: string) => NextResponse.json({ ok: false, raison }, { status: etat, headers: SANS_GARDER });

export async function GET() {
  return NextResponse.json({ ok: true, ouverte: (await lirePorte()).ouverte, cle: clePublique(env("SESSION_SECRET")) }, { headers: SANS_GARDER });
}

export async function POST(requete: Request) {
  if (!(await origineReconnue(requete.headers.get("authorization")))) return refus(401, "origine");
  if (!(await lirePorte()).ouverte) return refus(403, "fermee");
  const octets = new Uint8Array(await requete.arrayBuffer());
  if (octets.length > PAQUET_AU_PLUS) return refus(413, "poids");
  const contenu = ouvrir(env("SESSION_SECRET"), octets);
  const reponse = contenu && (await executerEnvoi(contenu));
  if (!reponse) return refus(422, "paquet");
  return new Response(new Uint8Array(reponse), { headers: { ...SANS_GARDER, "Content-Type": "application/octet-stream" } });
}
