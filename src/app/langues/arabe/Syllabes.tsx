"use client";

import { ArrowLeft, ArrowRight, Play, RotateCcw, Star, Volume2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { PAIRES } from "@/lib/langues/arabe/alphabet";
import { grille, type SorteSyllabe, SORTES_SYLLABES } from "@/lib/langues/arabe/syllabes";
import { eclat } from "@/lib/langues/feux";
import { envoyerReponse } from "@/lib/langues/points-client";
import { parler, taire, voixDisponible } from "@/lib/langues/voix";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { SansVoixArabe, useVoixArabe } from "./outils";

/*
 * « Toutes les syllabes » : pour chaque lettre, les voyelles brèves (بَ بِ بُ), les longues (بَا بِي بُو),
 * le tanwīn (بًا بٍ بٌ) et le son seul (أَبْ). Chaque case se lit d'un toucher ; une ligne se lit en
 * entier. Puis un entraînement de dix questions : écouter et retrouver la syllabe (ou, sans voix,
 * lire et choisir sa lecture). Chaque bonne réponse compte au classement.
 */

type Ouvrir = (id: string | null) => void;
const ecouter = (texte: string, lent = false) => void parler(texte, lent ? 0.5 : 0.75, "ar", { lecture: "complet" });
const COLONNES = [
  { v: "a", nom: "a" },
  { v: "i", nom: "i" },
  { v: "u", nom: "u" },
] as const;
const serie = (s: SorteSyllabe) => `l:ar:syllabes-${s}`;

function hasardDe(graine: number) {
  let n = graine % 2147483647 || 1;
  return () => {
    n = (n * 48271) % 2147483647;
    return n / 2147483647;
  };
}
const nouvelleGraine = () => 1 + Math.floor(Math.random() * 2_000_000_000);

export function Syllabes({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const [sorte, setSorte] = useState<SorteSyllabe>("breves");
  const [lent, setLent] = useState(false);
  const [seance, setSeance] = useState<number | null>(null);
  const { series } = useSuivi();
  const lignes = useMemo(() => grille(sorte), [sorte]);
  const info = SORTES_SYLLABES.find((s) => s.id === sorte)!;

  if (seance) return <SeanceSyllabes key={seance} sorte={sorte} graine={seance} onFin={() => setSeance(null)} onRejouer={() => setSeance(nouvelleGraine())} />;

  const score = series[serie(sorte)];
  return (
    <section className="ar-lec ar-syl" data-couleur="azur" aria-labelledby="titre-syllabes">
      <button type="button" className="hs-retour" onClick={() => onOuvrir(null)}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>L&apos;alphabet</span>
      </button>
      <h2 id="titre-syllabes" className="lg-titre">
        Toutes les syllabes
      </h2>
      <p className="lg-chapo">Chaque lettre avec chaque voyelle, comme dans les cahiers de lecture. Touche une case pour l&apos;entendre, une lettre pour entendre toute sa ligne. Rouge pour « a », bleu pour « i », vert pour « u » (dit « ou », comme dans « loup »).</p>
      <SansVoixArabe />
      <div className="ar-syl-sortes" role="tablist" aria-label="Les sortes de syllabes">
        {SORTES_SYLLABES.map((s) => (
          <button key={s.id} type="button" role="tab" aria-selected={s.id === sorte} className="ar-syl-sorte" onClick={() => setSorte(s.id)}>
            {s.nom}
          </button>
        ))}
      </div>
      <p className="ar-texte ar-syl-idee">{info.idee}</p>
      <div className="ar-syl-outils">
        <button type="button" className="ar-bascule" aria-pressed={lent} onClick={() => setLent((x) => !x)}>
          Lentement
        </button>
        <button type="button" className="bouton bouton-principal" onClick={() => setSeance(nouvelleGraine())}>
          <Play className="size-4" fill="currentColor" aria-hidden="true" />
          S&apos;entraîner
          {score && (
            <span className="ar-lec-etoiles" aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <Star key={k} className="size-3.5" data-pleine={k < etoiles(score) || undefined} />
              ))}
            </span>
          )}
        </button>
      </div>
      <div className="ar-syl-grille" data-sorte={sorte} role="table" aria-label={info.nom}>
        {sorte !== "seul" && (
          <div className="ar-syl-ligne ar-syl-entete" role="row">
            <span role="columnheader">Lettre</span>
            {COLONNES.map((c) => (
              <span key={c.v} role="columnheader" data-v={c.v}>
                {c.nom}
              </span>
            ))}
          </div>
        )}
        {lignes.map((l) => (
          <div key={l.id} className="ar-syl-ligne" role="row">
            <button type="button" className="ar-syl-lettre" role="rowheader" onClick={() => ecouter(l.cellules.map((c) => c.ar).join(" "), lent)} aria-label={`Écouter la ligne de ${l.nom}`}>
              <span lang="ar">{l.lettre}</span>
              <small>{l.nom}</small>
            </button>
            {l.cellules.map((c) => (
              <button key={c.ar} type="button" role="cell" className="ar-syl-case" data-v={c.voyelle || undefined} onClick={() => ecouter(c.ar, lent)} aria-label={`Écouter ${c.tr}`}>
                <span lang="ar" dir="rtl">
                  {c.ar}
                </span>
                <small>{c.tr}</small>
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const etoiles = (r?: { meilleur: number; total: number }) => {
  if (!r?.total) return 0;
  const p = r.meilleur / r.total;
  return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0;
};

type Question = { ar: string; tr: string; options: { ar: string; tr: string }[] };

/** Dix questions : une syllabe, et pour leurres la même lettre avec une autre voyelle et la lettre qu'on confond avec elle. */
function questions(sorte: SorteSyllabe, graine: number): Question[] {
  const h = hasardDe(graine);
  const lignes = grille(sorte);
  const toutes = lignes.flatMap((l) => l.cellules.map((c, k) => ({ ...c, id: l.id, k })));
  const voisine = (id: string) => PAIRES.find((p) => p.lettres.includes(id as never))?.lettres.find((x) => x !== id);
  const qs: Question[] = [];
  const pris = new Set<string>();
  while (qs.length < 10 && pris.size < toutes.length) {
    const c = toutes[Math.floor(h() * toutes.length)];
    if (pris.has(c.ar)) continue;
    pris.add(c.ar);
    const memeLettre = toutes.filter((x) => x.id === c.id && x.ar !== c.ar);
    const v = voisine(c.id);
    const confondue = toutes.filter((x) => x.id === v && x.k === c.k);
    const autres = toutes.filter((x) => x.k === c.k && x.id !== c.id);
    const leurres = [...confondue, ...memeLettre, ...autres.sort(() => h() - 0.5)].filter((x, i, t) => t.findIndex((y) => y.ar === x.ar) === i).slice(0, 3);
    qs.push({ ar: c.ar, tr: c.tr, options: [c, ...leurres].map((x) => ({ ar: x.ar, tr: x.tr })).sort(() => h() - 0.5) });
  }
  return qs;
}

function SeanceSyllabes({ sorte, graine, onFin, onRejouer }: { sorte: SorteSyllabe; graine: number; onFin: () => void; onRejouer: () => void }) {
  const voixArabe = useVoixArabe();
  const voix = voixDisponible() && voixArabe;
  const qs = useMemo(() => questions(sorte, graine), [sorte, graine]);
  const [k, setK] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [justes, setJustes] = useState(0);
  const [fini, setFini] = useState(false);
  const carte = useRef<HTMLDivElement>(null);
  const q = qs[k];
  const nom = SORTES_SYLLABES.find((s) => s.id === sorte)!.nom;

  useEffect(() => () => taire(), []);
  useEffect(() => {
    if (voix && q && !choix) ecouter(q.ar);
  }, [voix, q, choix]);

  const repondre = (o: { ar: string; tr: string }) => {
    if (choix) return;
    const juste = o.ar === q.ar;
    setChoix(o.ar);
    envoyerReponse({ mot: `ar:lecture:syllabes:${q.ar}`, exercice: "lecture", reponse: voix ? o.ar : o.tr }, juste ? "juste" : "faux");
    if (juste) {
      setJustes((x) => x + 1);
      const r = carte.current?.getBoundingClientRect();
      if (r) eclat(r.left + r.width / 2, r.top + r.height / 3, "emeraude", 0.6);
    }
    ecouter(q.ar);
  };
  const suivante = () => {
    if (k + 1 >= qs.length) {
      enregistrerSerie(serie(sorte), { juste: justes, total: qs.length });
      setFini(true);
      return;
    }
    setK((x) => x + 1);
    setChoix(null);
  };

  if (fini) {
    const e = etoiles({ meilleur: justes, total: qs.length });
    return (
      <section className="ar-lec ar-lec-bilan" data-couleur="azur" aria-labelledby="titre-bilan-syllabes">
        <h2 id="titre-bilan-syllabes" className="lg-titre">
          {e === 3 ? "Parfait !" : e === 2 ? "Très bien !" : e === 1 ? "C'est un bon début" : "Encore un essai"}
        </h2>
        <p className="ar-lec-bilan-score">
          <strong>{justes}</strong> / {qs.length}
        </p>
        <span className="ar-lec-etoiles ar-lec-etoiles-grandes" role="img" aria-label={`${e} étoile${e > 1 ? "s" : ""} sur 3`}>
          {[0, 1, 2].map((x) => (
            <Star key={x} className="size-8" data-pleine={x < e || undefined} aria-hidden="true" />
          ))}
        </span>
        <div className="rg-actions">
          <button type="button" className="bouton bouton-principal" onClick={onRejouer}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Recommencer
          </button>
          <button type="button" className="bouton" onClick={onFin}>
            Revoir la grille
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="ar-lec ar-lec-seance" data-couleur="azur" aria-labelledby="titre-seance-syllabes">
      <div className="ar-lec-seance-tete">
        <button type="button" className="hs-retour" onClick={onFin} aria-label="Quitter l'entraînement">
          <X className="size-4" aria-hidden="true" />
        </button>
        <h2 id="titre-seance-syllabes" className="ar-lec-seance-titre">
          {nom}
        </h2>
        <span className="ar-lec-seance-n">
          {k + 1} / {qs.length}
        </span>
      </div>
      <div className="ar-lec-barre" aria-hidden="true">
        <i style={{ width: `${(k / qs.length) * 100}%` }} />
      </div>
      <div className="ar-lec-carte" ref={carte} key={k}>
        <div className="ar-lec-q">
          {voix ? (
            <>
              <p className="ar-lec-consigne">Écoute, puis touche la syllabe que tu entends.</p>
              <button type="button" className="ar-lec-haut-parleur" onClick={() => ecouter(q.ar)} aria-label="Écouter la syllabe">
                <Volume2 className="size-8" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <p className="ar-lec-consigne">Comment se lit cette syllabe ?</p>
              <p className="ar-lec-a-lire" lang="ar" dir="rtl">
                {q.ar}
              </p>
            </>
          )}
          <div className={voix ? "ar-lec-options" : "ar-lec-options ar-lec-options-latin"}>
            {q.options.map((o) => (
              <button
                key={o.ar}
                type="button"
                className={voix ? "ar-lec-option ar-lec-option-arabe" : "ar-lec-option"}
                lang={voix ? "ar" : undefined}
                dir={voix ? "rtl" : undefined}
                disabled={!!choix}
                data-etat={choix ? (o.ar === q.ar ? "juste" : o.ar === choix ? "faux" : undefined) : undefined}
                onClick={() => repondre(o)}
              >
                {voix ? o.ar : o.tr}
              </button>
            ))}
          </div>
        </div>
      </div>
      {choix && (
        <div className="ar-lec-correction" data-juste={choix === q.ar || undefined} role="status">
          <p className="ar-lec-correction-titre">
            {choix === q.ar ? "Bravo !" : "C'était :"} <span lang="ar">{q.ar}</span> « {q.tr} »
          </p>
          <button type="button" className="bouton bouton-principal" onClick={suivante}>
            {k + 1 >= qs.length ? "Voir mon résultat" : "Question suivante"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
