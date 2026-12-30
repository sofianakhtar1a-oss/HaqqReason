import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookOpen, Images, Layers, Search } from "lucide-react";
import { EnTete } from "@/components/EnTete";
import { FilAriane } from "@/components/FilAriane";
import { ImagesSources } from "@/components/recherche/ImagesSources";
import { filtreMots, indexSources, type ImageCitee, type OuvrageCite } from "@/lib/index-sources";
import { normaliserVite } from "@/lib/occurrences-texte";
import { chercherDansTraductions, traduitesParmi } from "@/lib/traductions-donnees";
import { insecables } from "@/lib/typographie";

export const metadata: Metadata = { title: "Sources académiques de A à Z" };

type Vue = "livres" | "images";
type Demande = { vue: Vue; q: string; lettre: string; page: number };

const LETTRES = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "#"];
const LIVRES_AU_PLUS = 150;
const IMAGES_PAR_PAGE = 48;
/** Les carrousels du compte SB9 : leurs groupes d'images portent ce nom dans les articles. */
const SB9 = "SB9";

function lire(sp: Record<string, string | string[] | undefined>): Demande {
  const un = (cle: string) => (typeof sp[cle] === "string" ? (sp[cle] as string) : "").trim();
  const lettre = un("lettre").toUpperCase();
  return {
    vue: un("vue") === "images" ? "images" : "livres",
    q: un("q").slice(0, 80),
    lettre: LETTRES.includes(lettre) ? lettre : "",
    page: Math.min(500, Math.max(1, Math.trunc(Number(un("page"))) || 1)),
  };
}

function adresse(d: Partial<Demande>): string {
  const p = new URLSearchParams();
  if (d.vue === "images") p.set("vue", "images");
  if (d.q) p.set("q", d.q);
  if (d.lettre) p.set("lettre", d.lettre);
  if (d.page && d.page > 1) p.set("page", String(d.page));
  const s = p.toString();
  return `/explorer/sources${s ? `?${s}` : ""}`;
}

const pluriel = (n: number, mot: string) => `${n.toLocaleString("fr-FR")} ${mot}${n > 1 ? "s" : ""}`;

/*
 * Tout ce que la bibliothèque cite : les livres et les études, classés par auteur, puis les pages montrées en
 * image. On cherche un nom, un titre ou un mot de la légende ; chaque réponse mène à l'article.
 */
export default async function PageSources({ searchParams }: PageProps<"/explorer/sources">) {
  const d = lire(await searchParams);
  return (
    <>
      <EnTete />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-4 sm:px-8">
        <FilAriane
          etapes={[
            { href: "/explorer", libelle: "La bibliothèque" },
            { href: "/explorer/sources", libelle: "Sources académiques" },
          ]}
        />
        <h1 className="mt-6 text-4xl font-extrabold md:text-5xl">Sources académiques de A à Z</h1>
        <p className="mt-3 max-w-[62ch] text-lg text-encre-douce">
          Chaque livre, étude ou manuscrit cité dans la bibliothèque, et chaque page montrée en image. Cherche un auteur, un titre ou un sujet : tu arrives à l&apos;article qui s&apos;en sert.
        </p>

        <form action="/explorer/sources" role="search" className="mt-7 flex flex-wrap gap-3">
          {d.vue === "images" && <input type="hidden" name="vue" value="images" />}
          <label className="min-w-0 flex-1 basis-64">
            <span className="sr-only">Chercher dans les sources</span>
            <input key={d.q} type="search" name="q" defaultValue={d.q} maxLength={80} className="champ" placeholder={d.vue === "images" ? "Kaldellis, Harran, Jérôme, niqab" : "Hoyland, Ibn Taymiyya, Anatolian Studies"} />
          </label>
          <button type="submit" className="bouton bouton-principal">
            <Search className="size-4" aria-hidden="true" />
            Chercher
          </button>
        </form>

        <Suspense key={adresse(d)} fallback={<Attente />}>
          <Resultats demande={d} />
        </Suspense>
      </main>
    </>
  );
}

function Attente() {
  return (
    <div className="mt-8" aria-busy="true">
      <p role="status" className="text-lg">
        Je rassemble les sources de tous les articles…
      </p>
      <div className="mt-6 grid gap-4" aria-hidden="true">
        <span className="attente-resultat" />
        <span className="attente-resultat" />
        <span className="attente-resultat" />
      </div>
    </div>
  );
}

async function Resultats({ demande: d }: { demande: Demande }) {
  const { ouvrages, images, sujets } = await indexSources("preuves");
  const convient = filtreMots(d.q);
  // Les articles dont les étiquettes portent ces mots : on y trouve les sources d'un sujet (« niqab », « Trinité »).
  const duSujet = new Set(d.q ? Object.keys(sujets).filter((id) => convient(sujets[id])) : []);
  const nommes = d.q ? ouvrages.filter((o) => convient(`${o.auteur} ${o.ouvrage} ${o.edition}`)) : ouvrages;
  const parSujet = d.q !== "" && nommes.length === 0;
  const livres = parSujet ? ouvrages.filter((o) => o.citations.some((c) => duSujet.has(c.id) || convient(c.titre))) : nommes;
  // Les images dont la légende porte ces mots d'abord, puis celles des articles sur ce sujet.
  const estNommee = (i: ImageCitee) => convient(`${i.legende} ${i.titre} ${i.galerie}`);
  const vues = d.q ? [...images.filter(estNommee), ...images.filter((i) => duSujet.has(i.id) && !estNommee(i))] : images;
  const carrousels = images.filter((i) => i.galerie.includes(SB9)).length;
  const surSb9 = d.vue === "images" && normaliserVite(d.q) === normaliserVite(SB9);
  return (
    <>
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Que chercher">
        <Link href={adresse({ vue: "livres", q: surSb9 ? "" : d.q })} prefetch={false} className={`bouton ${d.vue === "livres" ? "bouton-principal" : "bouton-discret"}`} aria-current={d.vue === "livres" ? "page" : undefined}>
          <BookOpen className="size-4" aria-hidden="true" />
          Livres et études ({(surSb9 ? ouvrages : livres).length.toLocaleString("fr-FR")})
        </Link>
        <Link href={adresse({ vue: "images", q: surSb9 ? "" : d.q })} prefetch={false} className={`bouton ${d.vue === "images" && !surSb9 ? "bouton-principal" : "bouton-discret"}`} aria-current={d.vue === "images" && !surSb9 ? "page" : undefined}>
          <Images className="size-4" aria-hidden="true" />
          Pages en images ({(surSb9 ? images : vues).length.toLocaleString("fr-FR")})
        </Link>
        {carrousels > 0 && (
          <Link href={adresse({ vue: "images", q: SB9 })} prefetch={false} className={`bouton ${surSb9 ? "bouton-principal" : "bouton-discret"}`} aria-current={surSb9 ? "page" : undefined}>
            <Layers className="size-4" aria-hidden="true" />
            Carrousels SB9 ({carrousels.toLocaleString("fr-FR")})
          </Link>
        )}
      </nav>

      {d.vue === "livres" ? <Livres tous={ouvrages} trouves={livres} parSujet={parSujet} demande={d} /> : <Pages vues={vues} demande={d} />}
      {d.vue === "images" && d.q && !surSb9 && d.page === 1 && <DansLeTexte q={d.q} dejaVues={new Set(vues.map((i) => i.fichier))} />}

      {d.q && (
        <p className="mt-10">
          <Link href={`/recherche?q=${encodeURIComponent(d.q)}`} className="bouton bouton-discret">
            <Search className="size-4" aria-hidden="true" />
            Chercher « {d.q} » dans le texte des articles
          </Link>
        </p>
      )}
    </>
  );
}

function Livres({ tous, trouves, parSujet, demande: d }: { tous: OuvrageCite[]; trouves: OuvrageCite[]; parSujet: boolean; demande: Demande }) {
  const presentes = new Set(tous.map((o) => o.lettre));
  const accueil = !d.q && !d.lettre;
  const choisis = accueil ? [...tous].sort((a, b) => b.citations.length - a.citations.length).slice(0, 30) : d.q ? trouves : tous.filter((o) => o.lettre === d.lettre);
  const montres = choisis.slice(0, d.q ? LIVRES_AU_PLUS : choisis.length);
  // Un même auteur peut être écrit « al-Bukhārī » ou « Al-Bukhārī » : une seule rubrique. Les livres sans auteur ferment la marche.
  const auteurs = new Map<string, { nom: string; siens: OuvrageCite[] }>();
  if (!accueil) {
    for (const o of [...montres.filter((x) => x.auteur), ...montres.filter((x) => !x.auteur)]) {
      const cle = normaliserVite(o.auteur);
      const groupe = auteurs.get(cle) ?? { nom: o.auteur || "Sans nom d'auteur", siens: [] };
      groupe.siens.push(o);
      auteurs.set(cle, groupe);
    }
  }
  return (
    <>
      {!d.q && (
        <nav className="alphabet mt-6" aria-label="Première lettre du nom de l'auteur">
          {LETTRES.filter((l) => l !== "#" || presentes.has("#")).map((l) =>
            presentes.has(l) ? (
              <Link key={l} href={adresse({ lettre: l })} prefetch={false} aria-current={l === d.lettre ? "page" : undefined}>
                {l}
              </Link>
            ) : (
              <span key={l} aria-hidden="true">
                {l}
              </span>
            ),
          )}
        </nav>
      )}
      <p className="mt-6 text-encre-douce" role="status">
        {accueil
          ? "Les plus cités. Choisis une lettre, ou cherche un nom."
          : choisis.length === 0
            ? "Aucune source ne correspond. Essaie un seul mot, ou le nom de l'auteur sans le prénom."
            : `${pluriel(choisis.length, "source")}${parSujet ? ` dans les articles sur « ${d.q} »` : ""}${choisis.length > montres.length ? `, les ${LIVRES_AU_PLUS} premières ici : ajoute un mot pour préciser` : ""}`}
      </p>
      {accueil ? (
        <ul className="mt-3">
          {montres.map((o) => (
            <Ouvrage key={o.cle} o={o} avecAuteur />
          ))}
        </ul>
      ) : (
        <div className="mt-3">
          {[...auteurs].map(([cle, { nom, siens }]) => (
            <section key={cle} className="source-auteur">
              <h2>{insecables(nom)}</h2>
              <ul>
                {siens.map((o) => (
                  <Ouvrage key={o.cle} o={o} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

function Ouvrage({ o, avecAuteur = false }: { o: OuvrageCite; avecAuteur?: boolean }) {
  const articles = new Map<string, { titre: string; pages: string[] }>();
  for (const c of o.citations) {
    const a = articles.get(c.id) ?? { titre: c.titre, pages: [] };
    if (c.page && !a.pages.includes(c.page)) a.pages.push(c.page);
    articles.set(c.id, a);
  }
  return (
    <li>
      <details className="source-ouvrage">
        <summary>
          <span className="min-w-0">
            {avecAuteur && o.auteur && <span className="font-bold">{insecables(o.auteur)}, </span>}
            <cite>{insecables(o.ouvrage || "Sans titre")}</cite>
            {o.edition && <span className="text-encre-douce"> ({insecables(o.edition)})</span>}
          </span>
          <span className="source-compte">{pluriel(articles.size, "article")}</span>
        </summary>
        <ul>
          {[...articles].map(([id, a]) => (
            <li key={id}>
              <Link href={`/explorer/article/${id}`}>{insecables(a.titre)}</Link>
              {a.pages.length > 0 && <span className="text-encre-douce"> : {/^\d/.test(a.pages[0]) ? `p. ${a.pages.join(" ; ")}` : a.pages.join(" ; ")}</span>}
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}

/** Les images dont le texte français contient les mots cherchés : on retrouve une page de livre par ce qu'elle dit. */
async function DansLeTexte({ q, dejaVues }: { q: string; dejaVues: ReadonlySet<string> }) {
  const trouvees = (await chercherDansTraductions(q, IMAGES_PAR_PAGE * 2)).filter((t) => !dejaVues.has(t.fichier)).slice(0, IMAGES_PAR_PAGE);
  if (trouvees.length === 0) return null;
  return (
    <section className="mt-12" aria-labelledby="titre-dans-le-texte">
      <h2 id="titre-dans-le-texte" className="text-2xl font-bold">
        Dans le texte des images
      </h2>
      <p className="mt-2 text-encre-douce">La traduction de ces pages parle de « {q} ». Touche une image pour la lire en français.</p>
      <ImagesSources images={trouvees.map((t) => ({ fichier: t.fichier, legende: "", l: 0, h: 0, id: t.id, titre: t.titre, galerie: "", extrait: t.extrait }))} traduites={trouvees.map((t) => t.fichier)} />
    </section>
  );
}

async function Pages({ vues, demande: d }: { vues: ImageCitee[]; demande: Demande }) {
  const pages = Math.max(1, Math.ceil(vues.length / IMAGES_PAR_PAGE));
  const page = Math.min(d.page, pages);
  const montrees = vues.slice((page - 1) * IMAGES_PAR_PAGE, page * IMAGES_PAR_PAGE);
  const traduites = await traduitesParmi(montrees.map((i) => i.fichier));
  const articles = new Map<string, { titre: string; nombre: number }>();
  for (const i of vues) articles.set(i.id, { titre: i.titre, nombre: (articles.get(i.id)?.nombre ?? 0) + 1 });
  return (
    <>
      <p className="mt-6 text-encre-douce" role="status">
        {vues.length === 0 ? "Aucune légende ne porte ces mots." : `${pluriel(vues.length, "image")}${pages > 1 ? `, page ${page} sur ${pages}` : ""}`}
      </p>
      {d.q && articles.size > 1 && (
        <details className="source-ouvrage mt-3">
          <summary>
            <span className="min-w-0">Voir la liste des articles qui montrent ces images</span>
            <span className="source-compte">{pluriel(articles.size, "article")}</span>
          </summary>
          <ul>
            {[...articles].sort((a, b) => a[1].titre.localeCompare(b[1].titre, "fr")).map(([id, a]) => (
              <li key={id}>
                <Link href={`/explorer/article/${id}`}>{insecables(a.titre)}</Link>
                <span className="text-encre-douce"> : {pluriel(a.nombre, "image")}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
      <ImagesSources images={montrees} traduites={traduites} />
      {pages > 1 && (
        <nav className="mt-8 flex flex-wrap justify-between gap-3" aria-label="Pages d'images">
          {page > 1 ? (
            <Link href={adresse({ vue: "images", q: d.q, page: page - 1 })} prefetch={false} className="bouton bouton-discret">
              Images précédentes
            </Link>
          ) : (
            <span />
          )}
          {page < pages && (
            <Link href={adresse({ vue: "images", q: d.q, page: page + 1 })} prefetch={false} className="bouton bouton-discret">
              Images suivantes
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
