import { NextResponse, type NextRequest } from "next/server";
import { sessionCreateurVisible } from "@/lib/session";
import { dbAdmin, dbPublic } from "@/lib/supabase";
import { PAGE_TRADUCTION } from "@/lib/traductions-donnees";
import { estUuid } from "@/lib/validation";

/** La traduction française d'une image : demandée quand le lecteur touche l'image, jamais avant. */
export async function GET(_requete: NextRequest, { params }: RouteContext<"/fichiers/[id]/traduction">) {
  const { id } = await params;
  if (!estUuid(id)) return NextResponse.json({ message: "Image introuvable." }, { status: 404 });

  // La clé publique ne voit que le texte des fichiers rattachés à un contenu publié (règles de la base).
  const lire = (base: ReturnType<typeof dbPublic>) => base.from("pages_fichiers").select("texte").eq("fichier_id", id).eq("numero", PAGE_TRADUCTION).maybeSingle();
  let { data } = await lire(dbPublic());
  if (!data && (await sessionCreateurVisible())) ({ data } = await lire(dbAdmin()));
  if (!data?.texte) return NextResponse.json({ message: "Cette image n'a pas encore de traduction." }, { status: 404 });
  return NextResponse.json({ texte: data.texte as string }, { headers: { "Cache-Control": "private, max-age=900" } });
}
