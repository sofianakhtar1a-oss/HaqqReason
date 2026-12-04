"use client";

import { ArrowLeft, ArrowRight, Check, Eye, Lightbulb, Play, RotateCcw, Scissors, Star, X } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { type BanquePont, type ElementPont, etapePont, type IdPalier, type Palier, PALIERS, palierDe, SIGNE_SAKTA, SIGNES_ARRET } from "@/lib/langues/arabe/coran/pont";
import { serieLecture } from "@/lib/langues/arabe/lecture";
import { lireVerset, prononcer } from "@/lib/langues/arabe/tajwid/moteur";
import { referenceVerset } from "@/lib/langues/arabe/tajwid/sourates";
import { eclat, pluieDeLettres } from "@/lib/langues/feux";
import { envoyerReponse } from "@/lib/langues/points-client";
import { taire } from "@/lib/langues/voix";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { sonDuPont, syllabesLatines, useBanquePont, useRecitation, useSonsPont } from "./coran-client";
import { BoutonRecitateur, ChoixRecitateur, Chrono, finDeVerset, Miroir } from "./OutilsCoran";
import { AccueilPages, ChoixSourate } from "./LecteurCoran";
import { Ecouter } from "./outils";
import { TexteMixte } from "./Tajwid";

/*
 * « Du mot à la page » : treize paliers après « Lis tout seul », jusqu'à la page entière du muṣḥaf.
 * Mots du Coran, mots-éclairs, mots-trains, liaisons, formules, versets courts, lettres détachées,
 * signes d'arrêt, pièges, versets, sourates, grands versets, pages. Chaque séance : on lit seul, puis on
 * vérifie (la lecture, le récitateur, un mot à la fois si l'on bloque), et l'on se note honnêtement.
 */

type Ouvrir = (id: string | null) => void;

const etoiles = (r?: { meilleur: number; total: number }) => {
  if (!r?.total) return 0;
  const p = r.meilleur / r.total;
  return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0;
};

function hasardDe(graine: number) {
  let n = graine % 2147483647 || 1;
  return () => {
    n = (n * 48271) % 2147483647;
    return n / 2147483647;
  };
}

function Etoiles({ n, grande = false }: { n: number; grande?: boolean }) {
  return (
    <span className={grande ? "ar-lec-etoiles ar-lec-etoiles-grandes" : "ar-lec-etoiles"} role="img" aria-label={`${n} étoile${n > 1 ? "s" : ""} sur 3`}>
      {[0, 1, 2].map((k) => (
        <Star key={k} className={grande ? "size-8" : "size-3.5"} data-pleine={k < n || undefined} aria-hidden="true" />
      ))}
    </span>
  );
}

/* ---------- L'échelle, dans « Lis tout seul » ---------- */

/** La page de l'échelle seule (« lire/pont »), où mènent l'accueil de l'alphabet et le parcours de lecture. */
export function PageEchelle({ onOuvrir }: { onOuvrir: Ouvrir }) {
  return (
    <section className="ar-lec ar-pont-page" data-couleur="or" aria-label="Du mot à la page du Coran">
      <button type="button" className="hs-retour" onClick={() => onOuvrir("lire/seul")}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>Lis tout seul</span>
      </button>
      <EchelleCoran onOuvrir={onOuvrir} page />
    </section>
  );
}

export function EchelleCoran({ onOuvrir, page = false }: { onOuvrir: Ouvrir; page?: boolean }) {
  const { series } = useSuivi();
  const pagesLues = Object.keys(series).filter((k) => k.startsWith("l:ar:page-")).length;
  const souratesLues = Object.keys(series).filter((k) => k.startsWith("l:ar:sourate-")).length;
  return (
    <section className="ar-pont" aria-labelledby="titre-pont">
      <div className="ar-pont-tete">
        <p className="ar-pont-calligraphie" lang="ar" dir="rtl" aria-hidden="true">
          مِنَ الْكَلِمَةِ إِلَى الصَّفْحَةِ
        </p>
        {page ? (
          <h2 id="titre-pont" className="lg-titre">
            Du mot à la page du Coran
          </h2>
        ) : (
          <h3 id="titre-pont" className="lg-sous-titre">
            Du mot à la page du Coran
          </h3>
        )}
        <p className="ar-texte">
          Après les mots de cinq lettres, treize paliers mènent jusqu&apos;à une page entière du muṣḥaf : les mots tels qu&apos;ils y sont écrits, les liaisons, les versets, les signes d&apos;arrêt, les sourates. Fais-les dans l&apos;ordre, ou commence là où tu en es.
        </p>
        <p className="ar-texte ar-pont-symboles">
          Un symbole de la translittération t&apos;échappe (ṭ, ḥ, ʿ, ā…) ?{" "}
          <button type="button" className="ar-lien" onClick={() => onOuvrir("symboles")}>
            Le guide des symboles
          </button>
        </p>
      </div>
      <ol className="ar-pont-echelle">
        {PALIERS.map((p, k) => {
          const e = etoiles(series[serieLecture(etapePont(p.id))]);
          const suivi = p.id === "page" ? (pagesLues ? `${pagesLues} page${pagesLues > 1 ? "s" : ""} lue${pagesLues > 1 ? "s" : ""}` : null) : p.id === "sourates" ? (souratesLues ? `${souratesLues} sourate${souratesLues > 1 ? "s" : ""} lue${souratesLues > 1 ? "s" : ""}` : null) : null;
          return (
            <li key={p.id} data-couleur={p.couleur}>
              <button type="button" className="ar-pont-palier" onClick={() => onOuvrir(`lire/pont/${p.id}`)}>
                <span className="ar-pont-num" aria-hidden="true">
                  {k + 1}
                </span>
                <span className="ar-pont-icone" aria-hidden="true">
                  {p.icone}
                </span>
                <span className="ar-pont-texte">
                  <strong>{p.titre}</strong>
                  <span>{p.idee}</span>
                </span>
                {suivi ? <span className="ar-pont-suivi">{suivi}</span> : p.sorte === "sourate" || p.sorte === "page" ? null : <Etoiles n={e} />}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------- Un palier : la présentation, puis la séance ---------- */

/** Un fait tiré du texte, pour chaque palier. */
function leSavaisTu(id: IdPalier, b: BanquePont): ReactNode {
  const n = (x: number) => x.toLocaleString("fr-FR");
  const st = b.stats;
  const top = (l: ElementPont[]) => [...l].sort((x, y) => (y.n ?? 0) - (x.n ?? 0))[0];
  switch (id) {
    case "mots":
      return `Le texte du muṣḥaf compte ${n(st.mots)} mots écrits, sous ${n(st.formes)} formes différentes : la même racine y prend mille visages.`;
    case "eclairs":
      return `Ces quarante mots, à eux seuls, font ${String(st.couvertureEclairs).replace(".", ",")} % du texte : un mot sur cinq que tu liras dans le Coran.`;
    case "trains": {
      const m = st.plusLongMot;
      return <TexteMixte texte={`Parmi les mots les plus longs : ${m.t} « ${m.p} » (${referenceVerset(m.s, m.v)}), ${m.lettres} lettres en comptant l'alif de liaison.`} />;
    }
    case "liaisons": {
      const m = top(b.paliers.liaisons);
      return <TexteMixte texte={`La liaison la plus fréquente : ${m.t} « ${m.p} », ${m.n} fois dans le Coran, écrite ainsi.`} />;
    }
    case "formules": {
      const m = top(b.paliers.formules);
      return <TexteMixte texte={`${m.t} « ${m.p} » revient ${m.n} fois écrite ainsi, et plus encore avec ses variantes d'écriture (ءَامَنُوٓا۟ devant une hamza).`} />;
    }
    case "courts":
      return "Certains versets ne font qu'un mot : وَٱلْعَصْرِ « wal-ʿaṣr » (103:1), مُدْهَآمَّتَانِ « mud-hāmmatān » (55:64).";
    case "lettres":
      return "Vingt-neuf sourates s'ouvrent sur des lettres détachées. Elles n'en emploient que quatorze : la moitié de l'alphabet.";
    case "arrets":
      return `Dans le muṣḥaf : ${SIGNES_ARRET.map((s) => `${n(st.signes[s.signe] ?? 0)} ${s.signe}`).join(", ")}. Le petit mīm, l'arrêt obligatoire, n'apparaît que ${st.signes["ۘ"] ?? 0} fois.`;
    case "pieges":
      return "Un seul mot du Coran se lit avec l'imāla dans la lecture de Ḥafṣ : مَجْر۪ىٰهَا « majrēhā » (Hūd 11:41).";
    case "versets":
      return "Le muṣḥaf de Médine compte 6 236 versets, selon le décompte de Kūfa, celui de la lecture de Ḥafṣ.";
    case "sourates": {
      const [s, v, m] = b.sourates[0];
      return `La plus courte sourate : ${referenceVerset(s, 1).replace(/ \d+:1$/, "")}, ${v} versets, ${m} mots.`;
    }
    case "longs":
      return `Le plus long verset : ${referenceVerset(st.plusLongVerset.s, st.plusLongVerset.v)}, ${st.plusLongVerset.mots} mots, presque une page entière.`;
    case "page":
      return "Le muṣḥaf de Médine compte 604 pages de quinze lignes ; chaque juzʾ en fait une vingtaine.";
  }
}

export function PalierVue({ id, onOuvrir }: { id: string; onOuvrir: Ouvrir }) {
  const palier = palierDe(id);
  const banque = useBanquePont();
  const [seance, setSeance] = useState<number | null>(null);
  const { series } = useSuivi();
  if (!palier) return null;
  const rang = PALIERS.indexOf(palier);
  const suivant = PALIERS[rang + 1];

  if (seance !== null && banque && (palier.sorte === "qcm" || palier.sorte === "mot" || palier.sorte === "groupe" || palier.sorte === "verset"))
    return palier.sorte === "qcm" ? (
      <SeanceQcm key={seance} palier={palier} banque={banque} graine={seance} onFin={() => setSeance(null)} onRejouer={() => setSeance(Date.now())} onSuivant={suivant ? () => onOuvrir(`lire/pont/${suivant.id}`) : undefined} />
    ) : (
      <SeancePont key={seance} palier={palier} banque={banque} graine={seance} onFin={() => setSeance(null)} onRejouer={() => setSeance(Date.now())} onSuivant={suivant ? () => onOuvrir(`lire/pont/${suivant.id}`) : undefined} />
    );

  const e = etoiles(series[serieLecture(etapePont(palier.id))]);
  return (
    <section className="ar-lec ar-pont-vue" data-couleur={palier.couleur} aria-labelledby="titre-palier">
      <button type="button" className="hs-retour" onClick={() => onOuvrir("lire/seul")}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>Lis tout seul</span>
      </button>
      <header className="ar-lec-etape-tete">
        <span className="ar-lec-etape-icone" aria-hidden="true">
          {palier.icone}
        </span>
        <div>
          <p className="ar-pont-rang">
            Palier {rang + 1} sur {PALIERS.length}
          </p>
          <h2 id="titre-palier" className="lg-titre">
            {palier.titre}
          </h2>
        </div>
      </header>
      <p className="ar-lec-idee">
        <Lightbulb className="size-5 shrink-0" aria-hidden="true" />
        <span>
          <TexteMixte texte={palier.conseil} />
        </span>
      </p>
      {banque && (
        <p className="ar-pont-savais">
          <strong>Le savais-tu ?</strong> {leSavaisTu(palier.id, banque)}
        </p>
      )}
      {palier.id === "arrets" && <LegendeArrets />}
      {palier.sorte === "sourate" ? (
        <ChoixSourate onOuvrir={onOuvrir} />
      ) : palier.sorte === "page" ? (
        <AccueilPages onOuvrir={onOuvrir} />
      ) : (
        <div className="ar-pont-depart">
          {e > 0 && (
            <p className="ar-texte">
              Ton meilleur score : <Etoiles n={e} />
            </p>
          )}
          <button type="button" className="bouton bouton-principal" disabled={!banque} onClick={() => setSeance(Date.now())}>
            <Play className="size-4" aria-hidden="true" />
            {banque ? `Commencer : ${palier.parSeance} ${palier.sorte === "verset" ? (palier.parSeance > 1 ? "versets" : "verset") : palier.sorte === "mot" ? "mots" : palier.sorte === "groupe" ? "passages" : "questions"}` : "Chargement…"}
          </button>
        </div>
      )}
      {suivant && (
        <button type="button" className="ar-lec-continuer" data-couleur={suivant.couleur} onClick={() => onOuvrir(`lire/pont/${suivant.id}`)}>
          <span aria-hidden="true">{suivant.icone}</span>
          <span>
            <strong>Palier suivant</strong>
            <span>{suivant.titre}</span>
          </span>
          <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </button>
      )}
    </section>
  );
}

/** Les signes d'arrêt, en légende. */
export function LegendeArrets() {
  return (
    <ul className="ar-arrets-legende" aria-label="Les signes d'arrêt du muṣḥaf">
      {SIGNES_ARRET.map((s) => (
        <li key={s.signe}>
          <span className="ar-arret-signe" lang="ar" aria-hidden="true">
            {s.signe}
          </span>
          <span>
            <strong>{s.court}</strong>
            <span>
              {s.sens} <span lang="ar">{s.ar}</span>
            </span>
          </span>
        </li>
      ))}
      <li>
        <span className="ar-arret-signe" lang="ar" aria-hidden="true">
          ﴿١﴾
        </span>
        <span>
          <strong>La fin du verset</strong>
          <span>Son numéro, dans un ornement : on s&apos;y arrête d&apos;ordinaire, en reprenant son souffle.</span>
        </span>
      </li>
    </ul>
  );
}

/* ---------- Un passage du Coran, mot à mot ---------- */

/**
 * Un passage tel qu'il est écrit, mot à mot : les signes d'arrêt après leur mot, le mot (ou le signe)
 * visé en couleur. Avec `lectures`, toucher un mot révèle sa lecture sous lui.
 */
export function PassageCoran({ el, taille = "grand", lectures, revele, onMot, signeVise, fin }: { el: ElementPont; taille?: "grand" | "moyen"; lectures?: string[] | null; revele?: Set<number>; onMot?: (i: number) => void; signeVise?: number; fin?: boolean }) {
  const mots = el.t.split(" ");
  return (
    <p className="ar-coran-passage" data-taille={taille} lang="ar" dir="rtl">
      {mots.map((m, i) => {
        const signes = (el.w ?? []).filter(([j]) => j === i).map(([, s]) => s);
        const vise = el.d !== undefined && el.a === el.d && el.q && i === el.d && signeVise === undefined;
        const lecture = lectures?.[i];
        const ouvert = revele?.has(i);
        return (
          <span key={i} className="ar-coran-mot-bloc">
            {onMot && lecture ? (
              <button type="button" className="ar-coran-mot" data-vise={vise || undefined} aria-expanded={ouvert} aria-label={ouvert ? `${m}, se lit ${lecture}` : `${m} : toucher pour voir sa lecture`} onClick={() => onMot(i)}>
                <span>{m}</span>
                {ouvert && (
                  <span className="ar-coran-lecture" lang="ar-Latn" dir="ltr">
                    {lecture}
                  </span>
                )}
              </button>
            ) : (
              <span className="ar-coran-mot" data-vise={vise || undefined}>
                {m}
              </span>
            )}
            {signes.map((s) => (
              // Le signe est une marque : il se pose sur un espace insécable, comme dans le texte de Tanzil.
              <span key={s} className="ar-arret" data-vise={signeVise === i || undefined} title={SIGNES_ARRET.find((x) => x.signe === s)?.court ?? (s === SIGNE_SAKTA ? "Sakta : une courte pause sans reprendre son souffle" : undefined)}>
                {`\u00a0${s}`}
              </span>
            ))}
            {i < mots.length - 1 ? " " : ""}
          </span>
        );
      })}
      {fin && <span className="ar-fin-verset">{finDeVerset(el.v)}</span>}
    </p>
  );
}

/* ---------- Le tirage d'une séance ---------- */

/** Les éléments d'une séance : variés (une famille après l'autre), sans deux fois le même mot. */
function tirer(liste: ElementPont[], combien: number, graine: number, varier: boolean): number[] {
  const h = hasardDe(graine);
  const ordre = liste.map((_, i) => i).sort(() => h() - 0.5);
  if (!varier) {
    const vus = new Set<string>();
    return ordre.filter((i) => !vus.has(liste[i].t.replace(/[^ء-ي]/g, "")) && !!vus.add(liste[i].t.replace(/[^ء-ي]/g, ""))).slice(0, combien);
  }
  const familles = new Map<string, number[]>();
  for (const i of ordre) familles.set(liste[i].c ?? "", [...(familles.get(liste[i].c ?? "") ?? []), i]);
  const files = [...familles.values()].sort(() => h() - 0.5);
  const pris: number[] = [];
  for (let tour = 0; pris.length < combien && files.some((f) => f.length > tour); tour++) for (const f of files) if (f[tour] !== undefined && pris.length < combien) pris.push(f[tour]);
  return pris;
}

/* ---------- Une séance de lecture : mots, passages, versets ---------- */

function SeancePont({ palier, banque, graine, onFin, onRejouer, onSuivant }: { palier: Palier; banque: BanquePont; graine: number; onFin: () => void; onRejouer: () => void; onSuivant?: () => void }) {
  const id = palier.id as Exclude<IdPalier, "sourates" | "page">;
  const liste = banque.paliers[id];
  const indices = useMemo(() => tirer(liste, palier.parSeance, graine, id === "liaisons"), [liste, palier.parSeance, graine, id]);
  const [k, setK] = useState(0);
  const [vu, setVu] = useState(false);
  const [coupe, setCoupe] = useState(false);
  const [revele, setRevele] = useState<Set<number>>(new Set());
  const [cache, setCache] = useState(false);
  const [justes, setJustes] = useState(0);
  const [rates, setRates] = useState<number[]>([]);
  const [fini, setFini] = useState(false);
  const recitation = useRecitation();
  const sonsPont = useSonsPont();
  const carte = useRef<HTMLDivElement>(null);
  const bilan = useRef<HTMLElement>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  const i = indices[k];
  const el = liste[i];
  const sorte = palier.sorte;
  // Le mot ou le passage dit par al-Ḥuṣarī, quand le Coran en offre un passage propre (sinon : la voix du téléphone).
  const parLeRecitateur = el && (sorte === "mot" || sorte === "groupe") ? sonDuPont(sonsPont, id, el) : null;
  const lectures = useMemo(() => (el && sorte === "verset" ? lectureParMot(el) : null), [el, sorte]);
  const parSouffles = useMemo(() => (el && (id === "versets" || id === "longs") ? souffles(el) : null), [el, id]);
  const eclair = id === "eclairs";

  useEffect(() => () => taire(), []);
  useEffect(() => {
    titre.current?.focus();
  }, [k]);
  // Les mots-éclairs : le mot disparaît après quelques secondes.
  useEffect(() => {
    if (!eclair || vu) return;
    const t = window.setTimeout(() => setCache(true), 2500);
    return () => window.clearTimeout(t);
  }, [eclair, k, vu]);
  useEffect(() => {
    if (fini && justes / Math.max(1, indices.length) >= 0.7) pluieDeLettres(bilan.current, "ambre", "اِقْرَأْ");
  }, [fini, justes, indices.length]);

  const noter = (juste: boolean) => {
    const resultat = juste ? "juste" : "faux";
    envoyerReponse({ mot: `ar:lecture:${etapePont(id)}:${i}`, exercice: "lecture", resultat }, resultat);
    const total = justes + (juste ? 1 : 0);
    if (juste) {
      setJustes(total);
      const r = carte.current?.getBoundingClientRect();
      if (r) eclat(r.left + r.width / 2, r.top + r.height / 3, "emeraude", 0.6);
    } else setRates((l) => [...l, i]);
    taire();
    recitation.arreter();
    if (k + 1 >= indices.length) {
      enregistrerSerie(serieLecture(etapePont(id)), { juste: total, total: indices.length });
      setFini(true);
      return;
    }
    setK((x) => x + 1);
    setVu(false);
    setCoupe(false);
    setCache(false);
    setRevele(new Set());
  };

  if (!el)
    return (
      <section className="ar-lec ar-seul" data-couleur={palier.couleur}>
        <p className="ar-texte">La séance se prépare…</p>
      </section>
    );

  if (fini) {
    const e = etoiles({ meilleur: justes, total: indices.length });
    return (
      <section className="ar-lec ar-lec-bilan" data-couleur={palier.couleur} ref={bilan} aria-labelledby="titre-bilan-pont">
        <p className="ar-lec-bilan-icone" aria-hidden="true">
          {palier.icone}
        </p>
        <h2 id="titre-bilan-pont" className="lg-titre">
          {e === 3 ? "Tu lis comme dans le muṣḥaf !" : e === 2 ? "Très bien !" : e === 1 ? "C'est un bon début" : "Encore un essai"}
        </h2>
        <p className="ar-lec-bilan-score">
          <strong>{justes}</strong> / {indices.length}
        </p>
        <Etoiles n={e} grande />
        {rates.length > 0 && (
          <div className="ar-seul-revoir">
            <p className="ar-texte">À relire :</p>
            <ul>
              {rates.map((r) => (
                <li key={r} className="ar-pont-revoir">
                  <span lang="ar" dir="rtl">
                    {sorte === "verset" && liste[r].t.split(" ").length > 6 ? `${liste[r].t.split(" ").slice(0, 6).join(" ")}…` : liste[r].t}
                  </span>{" "}
                  <span className="ar-pont-revoir-latin">« {liste[r].f ?? liste[r].p} »</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="rg-actions">
          <button type="button" className="bouton bouton-principal" onClick={onRejouer}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Une autre séance
          </button>
          {onSuivant && (
            <button type="button" className="bouton" onClick={onSuivant}>
              Palier suivant
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
          <button type="button" className="bouton" onClick={onFin}>
            Retour au palier
          </button>
        </div>
      </section>
    );
  }

  const refVerset = { s: el.s, v: el.v };
  const nbMots = el.t.split(" ").length;
  return (
    <section className="ar-lec ar-lec-seance" data-couleur={palier.couleur} aria-labelledby="titre-seance-pont">
      <div className="ar-lec-seance-tete">
        <button type="button" className="hs-retour" onClick={onFin} aria-label="Quitter la séance">
          <X className="size-4" aria-hidden="true" />
        </button>
        <h2 id="titre-seance-pont" className="ar-lec-seance-titre" ref={titre} tabIndex={-1}>
          {palier.titre}
        </h2>
        <span className="ar-lec-seance-n">
          {k + 1} / {indices.length}
        </span>
      </div>
      <div className="ar-lec-barre" aria-hidden="true">
        <i style={{ width: `${(k / indices.length) * 100}%` }} />
      </div>
      <div className="ar-lec-carte ar-pont-carte" ref={carte} key={k}>
        <p className="ar-lec-consigne">
          {sorte === "mot" ? (eclair ? "Lis ce mot d'un regard, avant qu'il disparaisse." : "Lis ce mot à voix haute, tout seul.") : sorte === "groupe" ? "Lis d'un trait, sans t'arrêter entre les mots." : el.d === 0 && id === "lettres" ? "Lis ces lettres par leur nom." : "Lis ce verset à voix haute, puis vérifie."}
        </p>
        {sorte === "mot" ? (
          <p className="ar-pont-mot" lang="ar" dir="rtl" data-cache={eclair && cache && !vu ? "" : undefined}>
            {el.t}
          </p>
        ) : id === "lettres" ? (
          <p className="ar-pont-mot ar-pont-lettres" lang="ar" dir="rtl">
            {el.t}
          </p>
        ) : (
          <PassageCoran
            el={el}
            taille={nbMots > 12 ? "moyen" : "grand"}
            lectures={lectures}
            revele={revele}
            onMot={sorte === "verset" ? (j) => setRevele((r) => new Set(r).add(j)) : undefined}
            fin={sorte === "verset"}
          />
        )}
        {sorte !== "mot" && <p className="ar-pont-ref">{referenceVerset(el.s, el.v)}</p>}
        {sorte === "verset" && !vu && lectures && <p className="ar-pont-astuce">Tu bloques sur un mot ? Touche-le : seul celui-là se révèle.</p>}
        {eclair && cache && !vu && (
          <button type="button" className="ar-lien" onClick={() => setCache(false)}>
            Revoir le mot
          </button>
        )}

        {coupe && el.f && (
          <p className="ar-pont-syllabes" lang="ar-Latn">
            {syllabesLatines(el.f)}
          </p>
        )}

        {!vu ? (
          <div className="ar-seul-boutons">
            {id === "trains" && !coupe && (
              <button type="button" className="bouton" onClick={() => setCoupe(true)}>
                <Scissors className="size-4" aria-hidden="true" />
                Couper en syllabes
              </button>
            )}
            <button type="button" className="bouton bouton-principal" onClick={() => setVu(true)}>
              <Eye className="size-4" aria-hidden="true" />
              Voir comment ça se lit
            </button>
          </div>
        ) : (
          <div className="ar-pont-correction">
            {!parSouffles && (
              <p className="ar-pont-lecture" lang="ar-Latn">
                « {el.f ?? el.p} »
              </p>
            )}
            {el.f && el.f !== el.p && <p className="ar-pont-pause">Si tu t&apos;arrêtes dessus : « {el.p} »</p>}
            {parSouffles && (
              <div className="ar-pont-souffles">
                <p className="ar-texte">
                  <strong>Souffle par souffle</strong>, en t&apos;arrêtant aux signes (et en reprenant au mot suivant) :
                </p>
                <ol>
                  {parSouffles.map((m, j) => (
                    <li key={j} lang="ar-Latn">
                      « {m} »
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {el.x && (
              <p className="ar-pont-explication">
                <TexteMixte texte={el.x} />
              </p>
            )}
            {el.n && sorte !== "verset" && <p className="ar-pont-compte">{el.n > 1 ? `Écrit ainsi, on le trouve ${el.n.toLocaleString("fr-FR")} fois dans le Coran.` : "Écrit ainsi, on ne le trouve qu'une fois dans le Coran."}</p>}
            <div className="ar-pont-outils">
              {sorte === "mot" &&
                (parLeRecitateur ? (
                  <Ecouter texte={el.t} translit={parLeRecitateur.lu} son={parLeRecitateur.son} libelle={`Écouter « ${parLeRecitateur.lu} » (al-Ḥuṣarī)`} />
                ) : (
                  <Ecouter texte={el.t} translit={el.f} libelle={`Écouter ${el.f ?? el.p}`} />
                ))}
              {sorte === "groupe" &&
                (parLeRecitateur ? (
                  <Ecouter texte={el.t} translit={parLeRecitateur.lu} son={parLeRecitateur.son} libelle={`Écouter « ${parLeRecitateur.lu} » (al-Ḥuṣarī)`} />
                ) : (
                  <Ecouter texte={el.t} translit={el.p} libelle="Écouter (voix du téléphone)" />
                ))}
              {sorte !== "mot" && <BoutonRecitateur refs={[refVerset]} libelle={sorte === "groupe" ? "Le verset entier, récité" : "Écouter le récitateur"} recitation={recitation} />}
            </div>
            {recitation.erreur && <p className="ar-pont-erreur">{recitation.erreur}</p>}
            {sorte === "verset" && (
              <div className="ar-pont-outils">
                <Chrono mots={nbMots} cle={`pont-${id}`} />
                <Miroir />
              </div>
            )}
            <div className="ar-seul-noter">
              <p className="ar-texte">Tu l&apos;avais bien lu ?</p>
              <div className="rg-actions">
                <button type="button" className="bouton bouton-principal" onClick={() => noter(true)}>
                  <Check className="size-4" aria-hidden="true" />
                  Oui
                </button>
                <button type="button" className="bouton" onClick={() => noter(false)}>
                  Pas encore
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {sorte !== "mot" && <ChoixRecitateur recitation={recitation} />}
    </section>
  );
}

/**
 * Les souffles d'un verset : on s'arrête aux signes qui le permettent (pas au ۙ, et à un seul ۛ de la
 * paire), chaque morceau lu jusqu'à son arrêt, et repris au mot suivant (avec la voyelle de l'alif de
 * liaison s'il commence par ٱ).
 */
function souffles(el: ElementPont): string[] | null {
  const arrets = (el.w ?? []).filter(([, x]) => x !== "ۙ" && x !== SIGNE_SAKTA);
  const premierTaanuq = arrets.find(([, x]) => x === "ۛ")?.[0];
  const coupes = [...new Set(arrets.filter(([j, x]) => x !== "ۛ" || j === premierTaanuq).map(([j]) => j))].sort((a, b) => a - b);
  if (!coupes.length) return null;
  const v = lireVerset(el.s, el.v, el.t);
  const morceaux: string[] = [];
  let debut = 0;
  for (const c of [...coupes, v.mots.length - 1]) {
    if (c < debut) continue;
    morceaux.push(prononcer(v, debut, c, "arret"));
    debut = c + 1;
  }
  return morceaux;
}

/** La lecture de chaque mot d'un verset de la banque (sa lecture entière, coupée aux espaces). */
function lectureParMot(el: ElementPont): string[] | null {
  const jetons = el.p.split(" ");
  const mots: string[] = [];
  for (const j of jetons) {
    if (j === "–" && mots.length) mots[mots.length - 1] += " –";
    else mots.push(j);
  }
  return mots.length === el.t.split(" ").length ? mots : null;
}

/* ---------- Un QCM : les signes d'arrêt, les pièges ---------- */

function SeanceQcm({ palier, banque, graine, onFin, onRejouer, onSuivant }: { palier: Palier; banque: BanquePont; graine: number; onFin: () => void; onRejouer: () => void; onSuivant?: () => void }) {
  const id = palier.id as "arrets" | "pieges";
  const liste = banque.paliers[id];
  const indices = useMemo(() => tirer(liste, palier.parSeance, graine, id === "arrets"), [liste, palier.parSeance, graine, id]);
  const options = useMemo(() => {
    const h = hasardDe(graine + 7);
    return indices.map((i) => [...(liste[i].q ?? [])].sort(() => h() - 0.5));
  }, [indices, liste, graine]);
  const [k, setK] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [justes, setJustes] = useState(0);
  const [fini, setFini] = useState(false);
  const recitation = useRecitation();
  const carte = useRef<HTMLDivElement>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  const i = indices[k];
  const el = liste[i];

  useEffect(() => {
    titre.current?.focus();
  }, [k, fini]);

  if (!el) return null;
  const bonne = el.q?.[0] ?? "";
  const repondre = (o: string) => {
    if (choix) return;
    setChoix(o);
    envoyerReponse({ mot: `ar:lecture:${etapePont(id)}:${i}`, exercice: "lecture", reponse: o }, o === bonne ? "juste" : "faux");
    if (o === bonne) {
      setJustes((x) => x + 1);
      const r = carte.current?.getBoundingClientRect();
      if (r) eclat(r.left + r.width / 2, r.top + r.height / 3, "emeraude", 0.6);
    }
  };
  const suivante = () => {
    recitation.arreter();
    if (k + 1 >= indices.length) {
      enregistrerSerie(serieLecture(etapePont(id)), { juste: justes, total: indices.length });
      setFini(true);
      return;
    }
    setK((x) => x + 1);
    setChoix(null);
  };

  if (fini) {
    const e = etoiles({ meilleur: justes, total: indices.length });
    return (
      <section className="ar-lec ar-lec-bilan" data-couleur={palier.couleur} aria-labelledby="titre-bilan-qcm">
        <p className="ar-lec-bilan-icone" aria-hidden="true">
          {palier.icone}
        </p>
        <h2 id="titre-bilan-qcm" className="lg-titre" ref={titre} tabIndex={-1}>
          {e === 3 ? "Rien ne t'échappe !" : e === 2 ? "Très bien !" : e === 1 ? "C'est un bon début" : "Encore un essai"}
        </h2>
        <p className="ar-lec-bilan-score">
          <strong>{justes}</strong> / {indices.length}
        </p>
        <Etoiles n={e} grande />
        <div className="rg-actions">
          <button type="button" className="bouton bouton-principal" onClick={onRejouer}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Une autre séance
          </button>
          {onSuivant && (
            <button type="button" className="bouton" onClick={onSuivant}>
              Palier suivant
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
          <button type="button" className="bouton" onClick={onFin}>
            Retour au palier
          </button>
        </div>
      </section>
    );
  }

  const [avant, apres] = el.p.split(" ‖ ");
  return (
    <section className="ar-lec ar-lec-seance" data-couleur={palier.couleur} aria-labelledby="titre-seance-qcm">
      <div className="ar-lec-seance-tete">
        <button type="button" className="hs-retour" onClick={onFin} aria-label="Quitter la séance">
          <X className="size-4" aria-hidden="true" />
        </button>
        <h2 id="titre-seance-qcm" className="ar-lec-seance-titre" ref={titre} tabIndex={-1}>
          {palier.titre}
        </h2>
        <span className="ar-lec-seance-n">
          {k + 1} / {indices.length}
        </span>
      </div>
      <div className="ar-lec-barre" aria-hidden="true">
        <i style={{ width: `${(k / indices.length) * 100}%` }} />
      </div>
      <div className="ar-lec-carte ar-pont-carte" ref={carte} key={k}>
        <p className="ar-lec-consigne">{id === "arrets" ? "Que te demande le signe en couleur ?" : "Comment se lit le mot en couleur ?"}</p>
        <PassageCoran el={el} taille={el.t.split(" ").length > 12 ? "moyen" : "grand"} signeVise={id === "arrets" ? el.d : undefined} fin />
        <p className="ar-pont-ref">{referenceVerset(el.s, el.v)}</p>
        <div className="ar-lec-options ar-lec-options-latin ar-pont-options">
          {options[k].map((o) => (
            <button key={o} type="button" className="ar-lec-option" lang="fr" disabled={!!choix} data-etat={choix ? (o === bonne ? "juste" : o === choix ? "faux" : undefined) : undefined} onClick={() => repondre(o)}>
              {o}
            </button>
          ))}
        </div>
      </div>
      {choix && (
        <div className="ar-lec-correction" data-juste={choix === bonne || undefined} role="status">
          <p className="ar-lec-correction-titre">{choix === bonne ? "Bravo !" : `C'était : ${bonne}.`}</p>
          {el.x && (
            <p className="ar-texte">
              <TexteMixte texte={el.x} />
            </p>
          )}
          {id === "arrets" && apres ? (
            <p className="ar-pont-lecture" lang="ar-Latn">
              « {avant} » <span className="ar-pont-souffle">(on s&apos;arrête, on reprend)</span> « {apres} »
            </p>
          ) : (
            <p className="ar-pont-lecture" lang="ar-Latn">
              « {el.p} »
            </p>
          )}
          <div className="ar-pont-outils">
            <BoutonRecitateur refs={[{ s: el.s, v: el.v }]} recitation={recitation} />
            <button type="button" className="bouton bouton-principal" onClick={suivante}>
              {k + 1 >= indices.length ? "Voir mon résultat" : "Question suivante"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          {recitation.erreur && <p className="ar-pont-erreur">{recitation.erreur}</p>}
        </div>
      )}
    </section>
  );
}
