import { LoaderCircle } from "lucide-react";

/** Pendant que le serveur compte : la question posée, et la place des résultats. */
export function RechercheEnCours({ q }: { q: string }) {
  const mots = q.trim();
  return (
    <div className="mt-6" aria-busy="true">
      <div className="flex items-center gap-3 rounded-2xl border border-trait bg-[var(--surface)] px-4">
        <LoaderCircle className="size-6 shrink-0 text-or motion-safe:animate-spin" aria-hidden="true" />
        <span className="flex min-h-16 min-w-0 flex-1 items-center text-xl [overflow-wrap:anywhere]">{mots}</span>
      </div>
      <p role="status" className="mt-6 text-lg">
        {mots ? `Je compte « ${mots} » dans tous les articles…` : "Je prépare la recherche…"}
      </p>
      <div className="mt-6 grid gap-4" aria-hidden="true">
        <span className="attente-resultat" />
        <span className="attente-resultat" />
        <span className="attente-resultat" />
      </div>
    </div>
  );
}
