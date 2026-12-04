import { NextResponse } from "next/server";
import { memeOrigine } from "@/lib/compte/session";
import type { StatutSon } from "@/lib/langues/arabe/sons/registre";
import { lireRegistre } from "@/lib/langues/arabe/sons/serveur";
import { sessionCreateur } from "@/lib/session";

/*
 * Le registre des sons, par pages de 50, pour le créateur : la file de validation (« à valider »,
 * dans l'ordre des priorités : parcours de lecture, A1, A2…) et la liste de tous les sons.
 */

const SANS_CACHE = { "Cache-Control": "private, no-store" };
const PAGE = 50;

export async function GET(requete: Request) {
  if (!memeOrigine(requete)) return NextResponse.json({ message: "Refusé." }, { status: 403, headers: SANS_CACHE });
  if (!(await sessionCreateur())) return NextResponse.json({ message: "Ta session a expiré. Reconnecte-toi." }, { status: 401, headers: SANS_CACHE });
  const url = new URL(requete.url);
  const statut = url.searchParams.get("statut") ?? "tout";
  const page = Math.max(0, Number(url.searchParams.get("page")) || 0);
  const registre = await lireRegistre();
  const comptes: Record<StatutSon, number> = { valide: 0, "a-valider": 0, refuse: 0 };
  for (const x of Object.values(registre.sons)) comptes[x.s]++;
  const tous = Object.entries(registre.sons)
    .filter(([, x]) => statut === "tout" || x.s === statut)
    .sort((a, b) => (statut === "a-valider" ? (a[1].p ?? 9) - (b[1].p ?? 9) || a[1].m.localeCompare(b[1].m) : b[1].m.localeCompare(a[1].m)));
  const morceau = tous.slice(page * PAGE, page * PAGE + PAGE).map(([cle, x]) => ({ cle, t: x.t, c: x.c, s: x.s, o: x.o, n: x.n, m: x.m, q: x.q, p: x.p }));
  return NextResponse.json({ total: tous.length, page, parPage: PAGE, comptes, sons: morceau }, { headers: SANS_CACHE });
}
