import { NextResponse } from "next/server";
import { basePublique, lireIndexPublic } from "@/lib/langues/arabe/sons/serveur";

/*
 * L'index des vrais sons de l'arabe : où ils sont (l'espace public), la version du registre et les
 * tranches non vides. Le navigateur charge ensuite les tranches directement depuis l'espace public.
 * Rien de personnel : la réponse se garde une minute dans le cache partagé.
 */
export async function GET() {
  const index = await lireIndexPublic();
  return NextResponse.json(
    { b: basePublique(), ...index },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=60, stale-while-revalidate=600" } },
  );
}
