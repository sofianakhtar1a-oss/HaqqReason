"use client";

import { ArrowLeft, ArrowRight, BookOpen, ChevronLeft, ChevronRight, Eye, Focus, Palette, Shuffle } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DEBUTS_PAGES, estMecquoise, estSajda, juzDe, juzDePage, NOMBRE_PAGES, NOMS_ARABES_SOURATES, ouvreUnQuart, premierePageDeSourate, quartDe, refVerset, versetsDePage, VERSETS_SOURATE } from "@/lib/langues/arabe/coran/mushaf";
import { SIGNE_SAKTA, SIGNES_ARRET } from "@/lib/langues/arabe/coran/pont";
import { serieLecture } from "@/lib/langues/arabe/lecture";
import { analyser, grappes, lireVerset, REGLES, type Couleur } from "@/lib/langues/arabe/tajwid/moteur";
import { SOURATES } from "@/lib/langues/arabe/tajwid/sourates";
import { eclat } from "@/lib/langues/feux";
import { envoyerReponse } from "@/lib/langues/points-client";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { lecturesDesMots, useBanquePont, useRecitation, useVersets, type VersetTexte } from "./coran-client";
import { BoutonRecitateur, Chrono, chiffresArabes, ChoixRecitateur, finDeVerset, Miroir } from "./OutilsCoran";

/*
 * La lecture du muṣḥaf : une sourate entière, ou une page du muṣḥaf de Médine (1 à 604), avec ses
 * ornements (le titre et la basmala d'une sourate, ۞ au début d'un quart de ḥizb, ۩ à une prosternation,
 * les signes d'arrêt, le numéro de chaque verset). Les outils : le récitateur (qui suit le texte), les
 * couleurs du tajwīd, verset par verset (la règle de lecture), la lecture sous les mots ou d'un seul mot
 * touché, le chronomètre de fluidité, le miroir, et la note qu'on se donne. La carte des 604 pages
 * garde la trace de ce qu'on a lu.
 */

type Ouvrir = (id: string | null) => void;
type Ref = { s: number; v: number };

const nomSourate = (s: number) => SOURATES[s - 1] ?? `Sourate ${s}`;
const BASMALA = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ";
const NOTES = [
  { n: 3, nom: "Fluide", sens: "lue d'un trait, sans faute" },
  { n: 2, nom: "Avec des hésitations", sens: "quelques arrêts ou corrections" },
  { n: 1, nom: "Difficile", sens: "à relire bientôt" },
] as const;

/* ---------- Les sourates courtes ---------- */

export function ChoixSourate({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const banque = useBanquePont();
  const { series } = useSuivi();
  if (!banque) return <p className="ar-texte">Chargement…</p>;
  return (
    <ul className="ar-sourates">
      {banque.sourates.map(([s, versets, mots]) => {
        const r = series[serieLecture(`sourate-${s}`)];
        const note = r ? Math.round((r.meilleur / Math.max(1, r.total)) * 3) : 0;
        return (
          <li key={s}>
            <button type="button" className="ar-sourate" data-lue={note || undefined} onClick={() => onOuvrir(`lire/sourate/${s}`)}>
              <span className="ar-sourate-num" aria-hidden="true">
                {s}
              </span>
              <span className="ar-sourate-noms">
                <strong>{nomSourate(s)}</strong>
                <span>
                  {versets} versets · {mots} mots{note ? ` · ${NOTES.find((x) => x.n === note)?.nom.toLowerCase()}` : ""}
                </span>
              </span>
              <span className="ar-sourate-ar" lang="ar" dir="rtl">
                {NOMS_ARABES_SOURATES[s - 1]}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function LecteurSourate({ s, onOuvrir }: { s: number; onOuvrir: Ouvrir }) {
  const refs = useMemo(() => Array.from({ length: VERSETS_SOURATE[s - 1] ?? 0 }, (_, k) => ({ s, v: k + 1 })), [s]);
  const juzs = useMemo(() => [...new Set(refs.map((r) => juzDe(r.s, r.v)))], [refs]);
  if (!refs.length) return null;
  return (
    <Lecteur
      key={`s${s}`}
      refs={refs}
      juzs={juzs}
      cle={`sourate-${s}`}
      point={`sourate:${s}`}
      titre={`Sourate ${nomSourate(s)}`}
      sousTitre={`${s} · ${refs.length} versets · ${estMecquoise(s) ? "mecquoise" : "médinoise"}`}
      retour={{ id: "lire/pont/sourates", nom: "Les sourates courtes" }}
      onOuvrir={onOuvrir}
    />
  );
}

/* ---------- Les pages ---------- */

export function LecteurPage({ page, onOuvrir }: { page: number; onOuvrir: Ouvrir }) {
  const p = Math.min(Math.max(1, Math.round(page) || 1), NOMBRE_PAGES);
  const refs = useMemo(() => versetsDePage(p), [p]);
  const juzs = useMemo(() => juzDePage(p), [p]);
  const premier = refs[0];
  const quart = quartDe(premier.s, premier.v);
  const sourates = [...new Set(refs.map((r) => r.s))];
  return (
    <Lecteur
      key={`p${p}`}
      refs={refs}
      juzs={juzs}
      cle={`page-${p}`}
      point={`page:${p}`}
      titre={`Page ${p}`}
      sousTitre={`${sourates.map(nomSourate).join(", ")} · juzʾ ${juzDe(premier.s, premier.v)} · ḥizb ${Math.ceil(quart / 4)}`}
      page={p}
      retour={{ id: "lire/pont/page", nom: "La page du muṣḥaf" }}
      onOuvrir={onOuvrir}
    />
  );
}

/** L'accueil des pages : par où commencer, aller à une page ou une sourate, et la carte des 604 pages. */
export function AccueilPages({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const { series } = useSuivi();
  const [numero, setNumero] = useState("");
  const lues = useMemo(() => {
    const m = new Map<number, { note: number; dernier: number }>();
    for (const [k, r] of Object.entries(series)) {
      const x = /^l:ar:page-(\d+)$/.exec(k);
      if (x) m.set(Number(x[1]), { note: Math.round((r.meilleur / Math.max(1, r.total)) * 3), dernier: r.dernier });
    }
    return m;
  }, [series]);
  const derniere = [...lues].sort((a, b) => b[1].dernier - a[1].dernier)[0]?.[0];
  const ouvrir = (p: number) => onOuvrir(`lire/page/${p}`);
  const hasard = () => ouvrir(1 + Math.floor(Math.random() * NOMBRE_PAGES));
  const juzComplets = Array.from({ length: 30 }, (_, j) => j + 1).filter((j) => pagesDuJuz(j).every((p) => lues.has(p))).length;

  return (
    <div className="ar-pages">
      <div className="ar-pages-depart">
        {derniere && derniere < NOMBRE_PAGES && (
          <button type="button" className="ar-pages-choix ar-pages-choix-principal" onClick={() => ouvrir(derniere + 1)}>
            <BookOpen className="size-5" aria-hidden="true" />
            <span>
              <strong>Continuer : page {derniere + 1}</strong>
              <span>Tu as lu la page {derniere} en dernier.</span>
            </span>
          </button>
        )}
        <button type="button" className="ar-pages-choix" onClick={() => ouvrir(1)}>
          <span className="ar-pages-choix-ar" lang="ar" aria-hidden="true">
            ١
          </span>
          <span>
            <strong>La Fātiḥa</strong>
            <span>La première page, sept versets.</span>
          </span>
        </button>
        <button type="button" className="ar-pages-choix" onClick={() => ouvrir(2)}>
          <span className="ar-pages-choix-ar" lang="ar" aria-hidden="true">
            ٢
          </span>
          <span>
            <strong>Le début d&apos;al-Baqara</strong>
            <span>La page 2 : الٓمٓ, et les cinq premiers versets.</span>
          </span>
        </button>
        <button type="button" className="ar-pages-choix" onClick={() => ouvrir(582)}>
          <span className="ar-pages-choix-ar" lang="ar" aria-hidden="true">
            ٣٠
          </span>
          <span>
            <strong>Le dernier juzʾ</strong>
            <span>Pages 582 à 604 : les sourates courtes, les plus récitées.</span>
          </span>
        </button>
        <button type="button" className="ar-pages-choix" onClick={hasard}>
          <Shuffle className="size-5" aria-hidden="true" />
          <span>
            <strong>Une page au hasard</strong>
            <span>Le vrai test : une page que tu n&apos;as jamais lue.</span>
          </span>
        </button>
      </div>

      <form
        className="ar-pages-aller"
        onSubmit={(e) => {
          e.preventDefault();
          const n = Number(numero);
          if (n >= 1 && n <= NOMBRE_PAGES) ouvrir(n);
        }}
      >
        <label>
          <span>Aller à la page</span>
          <input type="number" inputMode="numeric" min={1} max={NOMBRE_PAGES} value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="1 à 604" />
        </label>
        <button type="submit" className="bouton" disabled={!(Number(numero) >= 1 && Number(numero) <= NOMBRE_PAGES)}>
          Ouvrir
        </button>
        <label>
          <span>ou à une sourate</span>
          <select defaultValue="" onChange={(e) => e.target.value && ouvrir(premierePageDeSourate(Number(e.target.value)))}>
            <option value="" disabled>
              Choisir…
            </option>
            {SOURATES.map((n, k) => (
              <option key={n} value={k + 1}>
                {k + 1}. {n}
              </option>
            ))}
          </select>
        </label>
      </form>

      <section className="ar-carte-mushaf" aria-labelledby="titre-carte-mushaf">
        <h3 id="titre-carte-mushaf" className="lg-sous-titre">
          La carte du muṣḥaf
        </h3>
        <p className="ar-texte">
          {lues.size ? `${lues.size} page${lues.size > 1 ? "s" : ""} lue${lues.size > 1 ? "s" : ""} sur 604${juzComplets ? `, ${juzComplets} juzʾ entier${juzComplets > 1 ? "s" : ""}` : ""}.` : "Chaque page lue s'y allume, de la couleur de ta note."} Touche une case pour ouvrir sa page.
        </p>
        <ul className="ar-carte-legende" aria-hidden="true">
          {NOTES.map((n) => (
            <li key={n.n}>
              <i data-note={n.n} /> {n.nom}
            </li>
          ))}
          <li>
            <i /> Pas encore lue
          </li>
        </ul>
        <ol className="ar-carte-juz">
          {Array.from({ length: 30 }, (_, j) => j + 1).map((j) => {
            const pages = pagesDuJuz(j);
            const faites = pages.filter((p) => lues.has(p)).length;
            return (
              <li key={j}>
                <span className="ar-carte-juz-nom">
                  Juzʾ {j}
                  <span>
                    {faites}/{pages.length}
                  </span>
                </span>
                <span className="ar-carte-cases">
                  {pages.map((p) => {
                    const l = lues.get(p);
                    return <button key={p} type="button" className="ar-carte-case" data-note={l?.note || undefined} onClick={() => ouvrir(p)} aria-label={`Page ${p}${l ? `, lue (${NOTES.find((x) => x.n === l.note)?.nom.toLowerCase() ?? "lue"})` : ""}`} title={`Page ${p}`} />;
                  })}
                </span>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/** Les pages de chaque juzʾ, calculées une fois. */
let pagesParJuz: number[][] | null = null;
function pagesDuJuz(j: number): number[] {
  if (!pagesParJuz) {
    pagesParJuz = Array.from({ length: 31 }, () => []);
    // Une page va au juzʾ de son dernier verset : la page où commence un juzʾ lui revient (page 62, juzʾ 4).
    for (let p = 1; p <= NOMBRE_PAGES; p++) {
      const r = refVerset(DEBUTS_PAGES[p + 1] - 1);
      pagesParJuz[juzDe(r.s, r.v)].push(p);
    }
  }
  return pagesParJuz[j] ?? [];
}

/* ---------- Le lecteur ---------- */

const PRIORITE: Couleur[] = ["madd6", "madd45", "madd246", "madd2", "ghunna", "qalqala", "lourd", "leger", "muet", "izhar"];

/** La couleur de chaque lettre d'un verset (« mot:lettre »), selon les règles du tajwīd. */
function couleursDe(v: VersetTexte): Map<string, Couleur> {
  const carte = new Map<string, Couleur>();
  for (const m of analyser(lireVerset(v.s, v.v, v.t)))
    for (let i = m.de; i <= m.a; i++) {
      const c = REGLES[m.regle].couleur;
      const avant = carte.get(`${m.mot}:${i}`);
      if (!avant || PRIORITE.indexOf(c) < PRIORITE.indexOf(avant)) carte.set(`${m.mot}:${i}`, c);
    }
  return carte;
}

function Lecteur({ refs, juzs, cle, point, titre, sousTitre, page, retour, onOuvrir }: { refs: Ref[]; juzs: number[]; cle: string; point: string; titre: string; sousTitre: string; page?: number; retour: { id: string; nom: string }; onOuvrir: Ouvrir }) {
  const { versets, erreur, reessayer } = useVersets(refs, juzs);
  const { series } = useSuivi();
  const recitation = useRecitation();
  const [tajwid, setTajwid] = useState(false);
  const [sousLesMots, setSousLesMots] = useState(false);
  const [focus, setFocus] = useState<number | null>(null);
  const [revele, setRevele] = useState<Set<string>>(new Set());
  const [note, setNote] = useState<number | null>(null);
  const zone = useRef<HTMLDivElement>(null);
  const titreRef = useRef<HTMLHeadingElement>(null);

  const lectures = useMemo(() => (versets && (sousLesMots || revele.size) ? new Map(versets.map((v) => [`${v.s}:${v.v}`, lecturesDesMots(v.s, v.v, v.t)])) : null), [versets, sousLesMots, revele.size]);
  const couleurs = useMemo(() => (versets && tajwid ? new Map(versets.map((v) => [`${v.s}:${v.v}`, couleursDe(v)])) : null), [versets, tajwid]);
  const mots = versets?.reduce((t, v) => t + v.t.split(" ").length, 0) ?? 0;
  const dejaLue = series[serieLecture(cle)];

  useEffect(() => {
    titreRef.current?.focus();
  }, [cle]);
  // Le verset qu'on récite, ou celui de la règle de lecture, vient sous les yeux.
  const actif = recitation.joue && recitation.joue.v > 0 ? `${recitation.joue.s}:${recitation.joue.v}` : focus !== null && versets?.[focus] ? `${versets[focus].s}:${versets[focus].v}` : null;
  useEffect(() => {
    if (!actif) return;
    const el = zone.current?.querySelector(`[data-ref="${actif}"]`);
    const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ block: "center", behavior: doux ? "smooth" : "auto" });
  }, [actif]);

  const noter = (n: number) => {
    setNote(n);
    enregistrerSerie(serieLecture(cle), { juste: n, total: 3 });
    envoyerReponse({ mot: `ar:lecture:${point}`, exercice: "lecture", resultat: n >= 2 ? "juste" : "faux" }, n >= 2 ? "juste" : "faux");
    if (n === 3) {
      const r = zone.current?.getBoundingClientRect();
      if (r) eclat(r.left + r.width / 2, r.top + Math.min(r.height, 400) / 2, "emeraude", 0.8);
    }
  };

  const basculerMot = (k: string) =>
    setRevele((r) => {
      const n = new Set(r);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });

  return (
    <section className="ar-lec ar-lecteur" data-couleur="or" aria-labelledby="titre-lecteur">
      <button type="button" className="hs-retour" onClick={() => onOuvrir(retour.id)}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>{retour.nom}</span>
      </button>
      <header className="ar-lecteur-tete">
        <h2 id="titre-lecteur" className="lg-titre" ref={titreRef} tabIndex={-1}>
          {titre}
        </h2>
        <p className="ar-lecteur-sous">{sousTitre}</p>
        {dejaLue && <p className="ar-lecteur-deja">Déjà lue {dejaLue.series > 1 ? `${dejaLue.series} fois` : "une fois"} · meilleure note : {NOTES.find((x) => x.n === Math.round((dejaLue.meilleur / Math.max(1, dejaLue.total)) * 3))?.nom.toLowerCase()}</p>}
      </header>

      <div className="ar-lecteur-outils" role="toolbar" aria-label="Les outils de lecture">
        <BoutonRecitateur refs={focus !== null && versets ? versets.slice(focus).map((v) => ({ s: v.s, v: v.v })) : refs} libelle={focus !== null ? "Écouter à partir d'ici" : "Écouter"} recitation={recitation} />
        <button type="button" className="bouton" aria-pressed={tajwid} onClick={() => setTajwid((x) => !x)}>
          <Palette className="size-4" aria-hidden="true" />
          Couleurs du tajwīd
        </button>
        <button type="button" className="bouton" aria-pressed={focus !== null} onClick={() => setFocus((f) => (f === null ? 0 : null))}>
          <Focus className="size-4" aria-hidden="true" />
          Verset par verset
        </button>
        <button type="button" className="bouton" aria-pressed={sousLesMots} onClick={() => setSousLesMots((x) => !x)}>
          <Eye className="size-4" aria-hidden="true" />
          La lecture sous les mots
        </button>
        <ChoixRecitateur recitation={recitation} />
      </div>
      {recitation.erreur && <p className="ar-pont-erreur">{recitation.erreur}</p>}
      {tajwid && (
        <p className="ar-lecteur-aide">
          Chaque couleur est une règle du tajwīd : les allongements en rouge et orange, la ghunna en vert, la qalqala en bleu, les lettres qui ne se disent pas en gris. Les leçons du tajwīd les expliquent une à une.
        </p>
      )}
      {!sousLesMots && <p className="ar-lecteur-aide">Tu bloques sur un mot ? Touche-le : sa lecture apparaît dessous.</p>}

      <div className="ar-mushaf" ref={zone} data-focus={focus !== null || undefined}>
        {erreur ? (
          <div className="ar-mushaf-erreur">
            <p className="ar-texte">Le texte ne se charge pas : vérifie ta connexion.</p>
            <button type="button" className="bouton" onClick={reessayer}>
              Réessayer
            </button>
          </div>
        ) : !versets ? (
          <p className="ar-texte">Le texte se charge…</p>
        ) : (
          <Texte versets={versets} lectures={lectures} sousLesMots={sousLesMots} revele={revele} onMot={basculerMot} couleurs={couleurs} actif={actif} focus={focus} />
        )}
        {page && <p className="ar-mushaf-page">{chiffresArabes(page)}</p>}
      </div>

      {focus !== null && versets && (
        <div className="ar-lecteur-focus" role="group" aria-label="Verset par verset">
          <button type="button" className="bouton" disabled={focus === 0} onClick={() => setFocus((f) => Math.max(0, (f ?? 0) - 1))}>
            <ChevronRight className="size-4" aria-hidden="true" />
            Verset précédent
          </button>
          <span>
            {focus + 1} / {versets.length}
          </span>
          <button type="button" className="bouton bouton-principal" disabled={focus >= versets.length - 1} onClick={() => setFocus((f) => Math.min(versets.length - 1, (f ?? 0) + 1))}>
            Verset suivant
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="ar-lecteur-fin">
        <div className="ar-pont-outils">
          <Chrono mots={mots} cle={cle} />
          <Miroir />
        </div>
        <div className="ar-lecteur-note">
          <p className="ar-texte">
            <strong>Comment s&apos;est passée ta lecture ?</strong>
          </p>
          <div className="ar-lecteur-notes" role="group" aria-label="Ta note">
            {NOTES.map((n) => (
              <button key={n.n} type="button" className="ar-lecteur-noter" data-note={n.n} aria-pressed={note === n.n} onClick={() => noter(n.n)}>
                <strong>{n.nom}</strong>
                <span>{n.sens}</span>
              </button>
            ))}
          </div>
          {note !== null && <p className="ar-texte" role="status">{note === 3 ? "Bravo ! Cette lecture s'allume sur ta carte." : note === 2 ? "C'est noté : relis-la une fois de plus, elle deviendra fluide." : "C'est noté : reprends-la verset par verset, avec le récitateur."}</p>}
        </div>
        {page && (
          <nav className="ar-lecteur-pages" aria-label="Pages">
            <button type="button" className="bouton" disabled={page <= 1} onClick={() => onOuvrir(`lire/page/${page - 1}`)}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              Page {page - 1}
            </button>
            <button type="button" className="bouton bouton-principal" disabled={page >= NOMBRE_PAGES} onClick={() => onOuvrir(`lire/page/${page + 1}`)}>
              Page {page + 1}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
      <p className="ar-lecteur-credits">
        Texte du Coran : <a href="https://tanzil.net" target="_blank" rel="noreferrer">Tanzil</a> (écriture ʿuthmānī, lecture de Ḥafṣ ʿan ʿĀṣim), copié sans modification. Récitations : <a href="https://everyayah.com" target="_blank" rel="noreferrer">EveryAyah</a>. Pages : muṣḥaf de Médine.
      </p>
    </section>
  );
}

/** Le texte : les versets à la suite, avec le titre et la basmala de chaque sourate qui commence. */
function Texte({ versets, lectures, sousLesMots, revele, onMot, couleurs, actif, focus }: { versets: VersetTexte[]; lectures: Map<string, string[] | null> | null; sousLesMots: boolean; revele: Set<string>; onMot: (k: string) => void; couleurs: Map<string, Map<string, Couleur>> | null; actif: string | null; focus: number | null }) {
  // Les versets en blocs : un bloc par sourate (un titre et une basmala devant chaque sourate qui commence).
  const blocs: { s: number; debut: boolean; versets: { v: VersetTexte; k: number }[] }[] = [];
  versets.forEach((v, k) => {
    const dernier = blocs.at(-1);
    if (!dernier || dernier.s !== v.s) blocs.push({ s: v.s, debut: v.v === 1, versets: [] });
    blocs.at(-1)!.versets.push({ v, k });
  });
  return (
    <>
      {blocs.map((b) => (
        <div key={`${b.s}-${b.versets[0].v.v}`}>
          {b.debut && (
            <div className="ar-mushaf-sourate">
              <p className="ar-mushaf-titre" lang="ar" dir="rtl">
                سورة {NOMS_ARABES_SOURATES[b.s - 1]}
              </p>
              {b.s !== 1 && b.s !== 9 && (
                <p className="ar-mushaf-basmala" lang="ar" dir="rtl">
                  {BASMALA}
                </p>
              )}
            </div>
          )}
          <p className="ar-mushaf-texte" lang="ar" dir="rtl" data-sous={sousLesMots || undefined}>
            {b.versets.map(({ v, k }) => {
              const ref = `${v.s}:${v.v}`;
              const mots = v.t.split(" ");
              const lu = lectures?.get(ref) ?? null;
              const coul = couleurs?.get(ref);
              return (
                <span key={ref} className="ar-mushaf-verset" data-ref={ref} data-actif={actif === ref || undefined} data-terne={focus !== null && focus !== k ? "" : undefined}>
                  {ouvreUnQuart(v.s, v.v) && (
                    <span className="ar-mushaf-quart" role="img" aria-label="Début d'un quart de ḥizb">
                      ۞{" "}
                    </span>
                  )}
                  {mots.map((m, i) => {
                    const cleMot = `${ref}:${i}`;
                    const ouvert = sousLesMots || revele.has(cleMot);
                    const signes = v.w.filter(([j]) => j === i).map(([, s]) => s);
                    return (
                      <span key={i} className="ar-mushaf-mot-bloc">
                        <button type="button" className="ar-mushaf-mot" aria-expanded={ouvert} onClick={() => onMot(cleMot)} aria-label={ouvert && lu?.[i] ? `${m}, se lit ${lu[i]}` : undefined}>
                          {coul ? (
                            <span>
                              {grappes(m).map((g, gi) => (
                                <span key={gi} data-tj={coul.get(`${i}:${gi}`)}>
                                  {g.o}
                                </span>
                              ))}
                            </span>
                          ) : (
                            <span>{m}</span>
                          )}
                          {ouvert && lu?.[i] && (
                            <span className="ar-coran-lecture" lang="ar-Latn" dir="ltr">
                              {lu[i]}
                            </span>
                          )}
                        </button>
                        {signes.map((s) => (
                          <span key={s} className="ar-arret" title={SIGNES_ARRET.find((x) => x.signe === s)?.court ?? (s === SIGNE_SAKTA ? "Sakta : une courte pause sans reprendre son souffle" : undefined)}>
                            {`\u00a0${s}`}
                          </span>
                        ))}{" "}
                      </span>
                    );
                  })}
                  <span className="ar-fin-verset" aria-label={`fin du verset ${v.v}`}>
                    {finDeVerset(v.v).trim()}
                  </span>
                  {estSajda(v.s, v.v) && (
                    <span className="ar-mushaf-sajda" role="img" aria-label="Verset de prosternation">
                      {" "}
                      ۩
                    </span>
                  )}{" "}
                </span>
              );
            })}
          </p>
        </div>
      ))}
    </>
  );
}
