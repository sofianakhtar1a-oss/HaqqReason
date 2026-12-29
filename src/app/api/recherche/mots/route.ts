import { NextResponse, type NextRequest } from "next/server";
import { suggestionsRecherche } from "@/lib/occurrences";
import { sessionCreateurVisible } from "@/lib/session";
import { estUuid } from "@/lib/validation";

/** Pendant la frappe : mots présents dans les articles, avec leur nombre, et titres correspondants. */
export async function GET(requete: NextRequest) {
  const q = (requete.nextUrl.searchParams.get("q") ?? "").slice(0, 120);
  const bloc = requete.nextUrl.searchParams.get("bloc");
  const createur = (await sessionCreateurVisible()) !== null;
  try {
    const suggestions = await suggestionsRecherche(q, createur, estUuid(bloc) ? bloc : null);
    return NextResponse.json(suggestions, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    // Les suggestions sont un confort : leur absence n'empêche jamais de chercher.
    return NextResponse.json({ mots: [], articles: [] }, { headers: { "Cache-Control": "private, no-store" } });
  }
}
