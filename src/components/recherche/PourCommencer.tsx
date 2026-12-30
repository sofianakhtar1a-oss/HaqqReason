import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { entreesModule } from "@/lib/entrees-donnees";
import type { Espace } from "@/lib/espaces";
import { insecables } from "@/lib/typographie";

/** Pour une première visite : des questions concrètes dans chaque bloc, puis l'index complet. */
export async function PourCommencer({ espace }: { espace: Espace }) {
  const blocs = await entreesModule(espace);
  const avecQuestions = blocs.filter((b) => b.questions.length > 0);
  const articles = blocs.reduce((s, b) => s + b.articles, 0);
  if (articles === 0) return null;
  return (
    <>
      {avecQuestions.length > 0 && (
        <section className="mt-16" aria-labelledby="titre-commencer">
          <h2 id="titre-commencer" className="text-2xl font-bold md:text-3xl">
            Commence par une question
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {avecQuestions.map((b) => (
              <li key={b.id} data-accent={b.accent} className="questions-bloc">
                <h3 className="text-lg font-bold">{b.titre}</h3>
                <ul>
                  {b.questions.map((q) => (
                    <li key={q.id}>
                      <Link href={`/explorer/article/${q.id}`}>{insecables(q.titre)}</Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/explorer/${b.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-accent underline-offset-4 hover:underline">
                  Tout ce bloc
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="mt-10 flex flex-wrap gap-3">
        <Link href="/explorer/sujets" className="bouton bouton-discret">
          Tous les sujets de A à Z
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link href="/explorer/sources" className="bouton bouton-discret">
          Sources académiques de A à Z
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </p>
    </>
  );
}
