"use client";

import { ArrowLeft, ArrowRight, BookOpenCheck, Check, Eye, Lightbulb, Play, RotateCcw, Star, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type BanqueTajwid, expliquer, type ExempleTajwid, type QuestionSeance, seance } from "@/lib/langues/arabe/tajwid/exercices";
import { type BlocTajwid, type CarteTajwid, leconTajwid, LECONS_TAJWID, type LeconTajwid, serieTajwid } from "@/lib/langues/arabe/tajwid/lecons";
import { analyser, type Couleur, grappes, type IdRegle, lireVerset, prononcer, REGLES } from "@/lib/langues/arabe/tajwid/moteur";
import { referenceVerset } from "@/lib/langues/arabe/tajwid/sourates";
import { eclat, pluieDeLettres } from "@/lib/langues/feux";
import { envoyerReponse } from "@/lib/langues/points-client";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { Classement } from "../Classement";

/*
 * Le tajwīd (lecture de Ḥafṣ) : un parcours de leçons (LECONS_TAJWID), à part de « Apprendre à lire ».
 * Chaque leçon explique ses règles avec des passages du Coran colorés comme dans un muṣḥaf de tajwīd,
 * leur prononciation écrite et la durée de chaque allongement en « temps » ; puis un entraînement de
 * dix questions (quelle règle ? combien de temps ? lourd ou léger ? lis puis vérifie), corrigées et
 * expliquées. Les bonnes réponses rapportent des points au classement (le serveur les vérifie).
 * La voix de l'appareil ne lit pas le Coran : la prononciation est écrite, et la page conseille un récitant.
 * Adresses : #alphabet/tajwid, #alphabet/tajwid/<leçon>.
 */

type Ouvrir = (id: string | null) => void;

/* ---------- La banque d'exemples, chargée à la demande ---------- */

let banqueEnCache: BanqueTajwid | null = null;
function useBanque(): BanqueTajwid | null {
  const [b, setB] = useState<BanqueTajwid | null>(banqueEnCache);
  useEffect(() => {
    if (banqueEnCache) return;
    let vivant = true;
    void import("@/lib/langues/arabe/tajwid/banque.json").then((m) => {
      banqueEnCache = m.default as unknown as BanqueTajwid;
      if (vivant) setB(banqueEnCache);
    });
    return () => {
      vivant = false;
    };
  }, []);
  return b;
}

/** Le nombre d'étoiles d'un score (sur 3). */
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

/* ---------- Le texte mêlé de français et d'arabe ---------- */

const ARABE = /([؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿][؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿\s·،؛]*[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]|[؀-ۿﭐ-﷿ﹰ-﻿])/g;

/** Un texte français où les passages arabes sont isolés (sens d'écriture, police). */
export function TexteMixte({ texte }: { texte: string }) {
  const morceaux = texte.split(ARABE);
  return (
    <>
      {morceaux.map((m, i) =>
        i % 2 === 1 ? (
          <span key={i} className={m.length <= 24 ? "tj-ar tj-ar-court" : "tj-ar"} lang="ar" dir="rtl">
            {m}
          </span>
        ) : (
          m
        ),
      )}
    </>
  );
}

/* ---------- Un passage coloré ---------- */

const PRIORITE: Couleur[] = ["madd6", "madd45", "madd246", "madd2", "ghunna", "qalqala", "lourd", "leger", "muet", "izhar"];
type MarqueK = [number, number, number, IdRegle];

/** Le passage, chaque lettre de la couleur de sa règle ; la lettre de la question est entourée. */
function Passage({ texte, marques, cible, taille = "moyen", couleurs = true }: { texte: string; marques: MarqueK[]; cible?: { m: number; d: number; a: number }; taille?: "grand" | "moyen"; couleurs?: boolean }) {
  const mots = texte.split(" ");
  const carte = new Map<string, Couleur>();
  for (const [w, de, a, r] of marques)
    for (let i = de; i <= a; i++) {
      const c = REGLES[r].couleur;
      const avant = carte.get(`${w}:${i}`);
      if (!avant || PRIORITE.indexOf(c) < PRIORITE.indexOf(avant)) carte.set(`${w}:${i}`, c);
    }
  return (
    <p className="tj-passage" data-taille={taille} lang="ar" dir="rtl">
      {mots.map((mot, w) => (
        <span key={w}>
          {grappes(mot).map((g, i) => (
            <span key={i} data-tj={couleurs ? carte.get(`${w}:${i}`) : undefined} data-cible={cible && cible.m === w && i >= cible.d && i <= cible.a ? "" : undefined}>
              {g.o}
            </span>
          ))}
          {w < mots.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

const marquesDe = (ex: ExempleTajwid, regles: IdRegle[]): MarqueK[] => ex.k.map(([w, d, a, r]) => [w, d, a, regles[r]]);

/** Les règles d'un passage, une fois chacune, avec leur couleur et leur durée. */
function ListeRegles({ marques }: { marques: MarqueK[] }) {
  const ids = [...new Set(marques.map((m) => m[3]))].filter((r) => r !== "wasl-muet");
  return (
    <ul className="tj-regles">
      {ids.map((r) => (
        <li key={r} data-tj={REGLES[r].couleur}>
          <span className="tj-pastille" aria-hidden="true" />
          {REGLES[r].nom}
          {REGLES[r].temps && <span className="tj-temps-texte"> · {REGLES[r].temps} temps</span>}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Les temps ---------- */

/** Une barre de temps : chaque case est un temps ; on la remplit au rythme de la récitation. */
function BarreTemps({ temps, joue = 0 }: { temps: number; joue?: number }) {
  return (
    <span className="tj-barre" role="img" aria-label={`${temps} temps`}>
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} data-dedans={i < temps || undefined} data-plein={i < joue || undefined} />
      ))}
    </span>
  );
}

function DemoTemps() {
  const [n, setN] = useState(2);
  const [joue, setJoue] = useState(2);
  const minuterie = useRef<number[]>([]);
  useEffect(() => () => minuterie.current.forEach((t) => window.clearTimeout(t)), []);
  const jouer = (x: number) => {
    minuterie.current.forEach((t) => window.clearTimeout(t));
    setN(x);
    const calme = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (calme) return setJoue(x);
    setJoue(0);
    minuterie.current = Array.from({ length: x }, (_, i) => window.setTimeout(() => setJoue(i + 1), (i + 1) * 420));
  };
  const DUREES: [number, string][] = [
    [1, "une voyelle brève"],
    [2, "madd naturel, ghunna"],
    [4, "muttaṣil, munfaṣil (au moins)"],
    [5, "muttaṣil, munfaṣil (au plus)"],
    [6, "madd lāzim"],
  ];
  return (
    <div className="tj-demo-temps">
      <BarreTemps temps={n} joue={joue} />
      <div className="tj-demo-boutons" role="group" aria-label="Choisir une durée">
        {DUREES.map(([x, quoi]) => (
          <button key={x} type="button" className="ar-bascule" aria-pressed={n === x} onClick={() => jouer(x)}>
            <strong>{x}</strong> {x > 1 ? "temps" : "temps"} <span>{quoi}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** La durée d'une règle, en cases (« 4 ou 5 » : 5 cases, dont la dernière au choix). */
function DureeRegle({ regle }: { regle: IdRegle }) {
  const t = REGLES[regle].temps;
  if (!t) return null;
  const nombres = t.match(/\d/g)!.map(Number);
  return (
    <p className="tj-duree">
      <BarreTemps temps={Math.max(...nombres)} joue={Math.min(...nombres)} />
      <span>{t} temps</span>
    </p>
  );
}

/* ---------- Un exemple expliqué ---------- */

function ExempleVue({ ex, regles }: { ex: ExempleTajwid; regles: IdRegle[] }) {
  const marques = marquesDe(ex, regles);
  return (
    <figure className="tj-exemple">
      <Passage texte={ex.t} marques={marques} cible={{ m: ex.m, d: ex.d, a: ex.a }} />
      <figcaption>
        <span className="tj-prononce">« {ex.p} »</span>
        <span className="tj-ref">{referenceVerset(ex.s, ex.v)}</span>
        <span className="tj-pourquoi">
          <TexteMixte texte={expliquer(ex)} />
        </span>
      </figcaption>
    </figure>
  );
}

/* ---------- Le parcours ---------- */

export function ParcoursTajwid({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const { series } = useSuivi();
  const scores = LECONS_TAJWID.map((l) => etoiles(series[serieTajwid(l.id)]));
  const faites = scores.filter((s) => s > 0).length;
  const ici = Math.max(0, scores.findIndex((s) => s < 2));
  const suivante = LECONS_TAJWID[ici] ?? LECONS_TAJWID[0];
  return (
    <section className="ar-lec tj" aria-labelledby="titre-tajwid">
      <button type="button" className="hs-retour" onClick={() => onOuvrir(null)}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>L&apos;alphabet</span>
      </button>
      <header className="ar-lec-tete">
        <div>
          <h2 id="titre-tajwid" className="lg-titre">
            Le tajwīd
          </h2>
          <p className="lg-chapo">
            Toutes les règles de la récitation du Coran dans la lecture de Ḥafṣ ʿan ʿĀṣim, en {LECONS_TAJWID.length} leçons : chaque règle expliquée, montrée en couleur sur des versets, avec la prononciation et la durée en « temps », puis des exercices corrigés.
          </p>
        </div>
        <div className="ar-compteur" role="img" aria-label={`${faites} leçons réussies sur ${LECONS_TAJWID.length}`}>
          <span className="ar-compteur-nombre">{faites}</span>
          <span className="ar-compteur-sur">/ {LECONS_TAJWID.length} leçons</span>
        </div>
      </header>
      <p className="tj-conseil">
        <Lightbulb className="size-5 shrink-0" aria-hidden="true" />
        <span>La voix de ton appareil ne récite pas le Coran : chaque passage est écrit tel qu&apos;on le prononce. Pour former ton oreille, écoute en parallèle un récitant posé (par exemple al-Ḥuṣarī, récitation d&apos;enseignement).</span>
      </p>
      <button type="button" className="ar-lec-continuer" data-couleur={suivante.couleur} onClick={() => onOuvrir(`tajwid/${suivante.id}`)}>
        <span className="ar-lec-continuer-icone tj-signe" lang="ar" aria-hidden="true">
          {suivante.signe}
        </span>
        <span>
          <strong>
            {faites ? "Continuer" : "Commencer"} : leçon {ici + 1}
          </strong>
          <span>{suivante.titre}</span>
        </span>
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
      <ol className="ar-lec-chemin">
        {LECONS_TAJWID.map((l, i) => (
          <li key={l.id} data-couleur={l.couleur} data-ici={i === ici || undefined} data-faite={scores[i] > 0 || undefined}>
            <button type="button" className="ar-lec-pas" onClick={() => onOuvrir(`tajwid/${l.id}`)}>
              <span className="ar-lec-pas-rond" aria-hidden="true">
                <span className="ar-lec-pas-icone tj-signe" lang="ar">
                  {l.signe}
                </span>
                <span className="ar-lec-pas-n">{i + 1}</span>
              </span>
              <span className="ar-lec-pas-texte">
                <strong>{l.titre}</strong>
                <span lang="ar" dir="rtl" className="ar-lec-pas-notion">
                  {l.ar}
                </span>
                <span className="ar-lec-etoiles" role="img" aria-label={`${scores[i]} étoile${scores[i] > 1 ? "s" : ""} sur 3`}>
                  {[0, 1, 2].map((k) => (
                    <Star key={k} className="size-3.5" data-pleine={k < scores[i] || undefined} aria-hidden="true" />
                  ))}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="tj-source">Texte du Coran : Tanzil (rasm ʿuthmānī), sous licence CC BY 3.0, tanzil.net. Règles selon Ḥafṣ ʿan ʿĀṣim, par la voie de la Shāṭibiyya.</p>
      <Classement />
    </section>
  );
}

/* ---------- Une leçon ---------- */

function Carte({ c }: { c: CarteTajwid }) {
  return (
    <li className="tj-carte" data-tj={c.regle ? REGLES[c.regle].couleur : undefined}>
      <strong>{c.titre}</strong>
      {c.ar && (
        <span className="tj-carte-ar" lang="ar" dir="rtl">
          {c.ar}
        </span>
      )}
      {c.temps && <span className="tj-carte-temps">{c.temps} temps</span>}
      <span className="tj-carte-texte">
        <TexteMixte texte={c.texte} />
      </span>
    </li>
  );
}

function Bloc({ b, banque }: { b: BlocTajwid; banque: BanqueTajwid | null }) {
  if (b.sorte === "texte")
    return (
      <section className="ar-lec-bloc">
        {b.titre && <h3 className="lg-sous-titre">{b.titre}</h3>}
        <p className="ar-texte">
          <TexteMixte texte={b.texte} />
        </p>
      </section>
    );
  if (b.sorte === "cartes")
    return (
      <section className="ar-lec-bloc">
        {b.titre && <h3 className="lg-sous-titre">{b.titre}</h3>}
        {b.texte && (
          <p className="ar-texte">
            <TexteMixte texte={b.texte} />
          </p>
        )}
        <ul className="tj-cartes">
          {b.cartes.map((c) => (
            <Carte key={c.titre} c={c} />
          ))}
        </ul>
      </section>
    );
  if (b.sorte === "lettres")
    return (
      <section className="ar-lec-bloc tj-lettres-bloc" data-tj={b.regle ? REGLES[b.regle].couleur : undefined}>
        {b.titre && <h3 className="lg-sous-titre">{b.titre}</h3>}
        <p className="tj-lettres" lang="ar" dir="rtl">
          {b.lettres}
        </p>
        <p className="ar-texte">
          <TexteMixte texte={b.texte} />
        </p>
        {b.regle && <DureeRegle regle={b.regle} />}
      </section>
    );
  if (b.sorte === "temps")
    return (
      <section className="ar-lec-bloc">
        {b.titre && <h3 className="lg-sous-titre">{b.titre}</h3>}
        <p className="ar-texte">
          <TexteMixte texte={b.texte} />
        </p>
        <DemoTemps />
      </section>
    );
  if (b.sorte === "exemples") {
    const exemples = banque?.exemples.filter((e) => e.r === b.regle).slice(0, b.nombre ?? 4) ?? [];
    return (
      <section className="ar-lec-bloc">
        <h3 className="lg-sous-titre">
          {b.titre ?? REGLES[b.regle].nom} <span className="tj-titre-ar" lang="ar" dir="rtl">{REGLES[b.regle].ar}</span>
        </h3>
        {b.texte && <p className="ar-texte">{b.texte}</p>}
        {!banque ? (
          <p className="tj-attente">Chargement des versets…</p>
        ) : (
          <div className="tj-exemples">
            {exemples.map((ex) => (
              <ExempleVue key={`${ex.s}:${ex.v}:${ex.t}`} ex={ex} regles={banque.regles} />
            ))}
          </div>
        )}
      </section>
    );
  }
  // Un verset entier, analysé ici.
  const [s, v] = b.ref.split(":").map(Number);
  const texte = banque?.recitation.find((x) => x[0] === s && x[1] === v)?.[2];
  return (
    <section className="ar-lec-bloc">
      {b.titre && <h3 className="lg-sous-titre">{b.titre}</h3>}
      <p className="ar-texte">{b.texte}</p>
      {texte ? <VersetAnalyse s={s} v={v} texte={texte} /> : <p className="tj-attente">Chargement du verset…</p>}
    </section>
  );
}

/** Un verset entier : colorié, avec sa prononciation et la liste de ses règles. */
function VersetAnalyse({ s, v, texte, couleurs = true }: { s: number; v: number; texte: string; couleurs?: boolean }) {
  const { marques, p } = useMemo(() => {
    const vs = lireVerset(s, v, texte);
    return { marques: analyser(vs).map((m) => [m.mot, m.de, m.a, m.regle] as MarqueK), p: prononcer(vs, 0, vs.mots.length - 1) };
  }, [s, v, texte]);
  return (
    <figure className="tj-exemple tj-verset">
      <Passage texte={texte} marques={marques} taille="grand" couleurs={couleurs} />
      {couleurs && (
        <figcaption>
          <span className="tj-prononce">« {p} »</span>
          <span className="tj-ref">{referenceVerset(s, v)}</span>
          <ListeRegles marques={marques} />
        </figcaption>
      )}
    </figure>
  );
}

export function LeconTajwidVue({ id, onOuvrir }: { id: string; onOuvrir: Ouvrir }) {
  const lecon = leconTajwid(id)!;
  const n = LECONS_TAJWID.indexOf(lecon);
  const avant = LECONS_TAJWID[n - 1];
  const apres = LECONS_TAJWID[n + 1];
  const banque = useBanque();
  const [seanceN, setSeance] = useState(0);
  // Un tirage différent à chaque visite, fixe pendant la séance.
  const [depart] = useState(() => Math.floor(Math.random() * 100000));
  const { series } = useSuivi();
  const score = series[serieTajwid(id)];

  if (seanceN > 0 && banque)
    return <SeanceTajwid key={seanceN} lecon={lecon} banque={banque} graine={seanceN * 7919 + n * 31 + depart} onFin={() => setSeance(0)} onRejouer={() => setSeance((x) => x + 1)} onSuivante={apres ? () => onOuvrir(`tajwid/${apres.id}`) : undefined} />;

  return (
    <article className="ar-lec ar-lec-etape tj" data-couleur={lecon.couleur} aria-labelledby="titre-lecon-tajwid">
      <button type="button" className="hs-retour" onClick={() => onOuvrir("tajwid")}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>Les {LECONS_TAJWID.length} leçons de tajwīd</span>
      </button>
      <header className="ar-lec-etape-tete">
        <span className="ar-lec-etape-icone tj-signe" lang="ar" aria-hidden="true">
          {lecon.signe}
        </span>
        <div>
          <p className="ar-lec-etape-n">
            Leçon {n + 1} sur {LECONS_TAJWID.length}
          </p>
          <h2 id="titre-lecon-tajwid" className="lg-titre">
            {lecon.titre}
          </h2>
          <p className="ar-lec-notion" lang="ar" dir="rtl">
            {lecon.ar}
          </p>
        </div>
      </header>
      <p className="ar-lec-idee">
        <Lightbulb className="size-5 shrink-0" aria-hidden="true" />
        <span>
          <TexteMixte texte={lecon.idee} />
        </span>
      </p>
      {lecon.blocs.map((b, i) => (
        <Bloc key={i} b={b} banque={banque} />
      ))}
      <div className="ar-lec-pied">
        <button type="button" className="bouton bouton-principal ar-lec-entrainer" disabled={!banque} onClick={() => setSeance(1)}>
          <Play className="size-5" fill="currentColor" aria-hidden="true" />
          {score ? "Refaire l'entraînement" : "S'entraîner"}
          {score && (
            <span className="ar-lec-etoiles" aria-hidden="true">
              {[0, 1, 2].map((k) => (
                <Star key={k} className="size-3.5" data-pleine={k < etoiles(score) || undefined} />
              ))}
            </span>
          )}
        </button>
        <nav className="ar-lec-voisines" aria-label="Leçons voisines">
          {avant && (
            <button type="button" className="bouton" onClick={() => onOuvrir(`tajwid/${avant.id}`)}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              {avant.titre}
            </button>
          )}
          {apres && (
            <button type="button" className="bouton" onClick={() => onOuvrir(`tajwid/${apres.id}`)}>
              {apres.titre}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </nav>
      </div>
    </article>
  );
}

/* ---------- L'entraînement ---------- */

const CONSIGNES: Record<QuestionSeance["sorte"], string> = {
  regle: "Quelle règle s'applique aux lettres entourées ?",
  temps: "Combien de temps dure l'allongement entouré ?",
  lourd: "Le rāʾ ou le lām entouré est-il lourd ou léger ?",
  lunaire: "Ce lām de l'article se prononce-t-il ?",
  lis: "Lis ce passage à voix haute en appliquant les règles, puis vérifie.",
  qcm: "",
};

function SeanceTajwid({ lecon, banque, graine, onFin, onRejouer, onSuivante }: { lecon: LeconTajwid; banque: BanqueTajwid; graine: number; onFin: () => void; onRejouer: () => void; onSuivante?: () => void }) {
  const qs = useMemo(() => seance(lecon, banque, hasardDe(graine)), [lecon, banque, graine]);
  const [k, setK] = useState(0);
  const [justes, setJustes] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [reponse, setReponse] = useState<"juste" | "faux" | null>(null);
  const [vu, setVu] = useState(false);
  const [fini, setFini] = useState(false);
  const carte = useRef<HTMLDivElement>(null);
  const bilan = useRef<HTMLElement>(null);
  const q = qs[k];

  useEffect(() => {
    if (fini && justes / Math.max(1, qs.length) >= 0.7) pluieDeLettres(bilan.current, "ambre", lecon.ar);
  }, [fini, justes, qs.length, lecon.ar]);

  const repondre = (juste: boolean, donnee?: string) => {
    if (reponse) return;
    setReponse(juste ? "juste" : "faux");
    if (juste) {
      setJustes((x) => x + 1);
      const r = carte.current?.getBoundingClientRect();
      if (r) eclat(r.left + r.width / 2, r.top + r.height / 3, "emeraude", 0.6);
    }
    // Les points : le serveur vérifie la réponse (ou, pour « lis puis vérifie », prend ta parole).
    envoyerReponse(donnee !== undefined ? { mot: q.id, exercice: "tajwid", reponse: donnee } : { mot: q.id, exercice: "tajwid", resultat: juste ? "juste" : "faux" }, juste ? "juste" : "faux");
  };
  const suivante = () => {
    if (k + 1 >= qs.length) {
      enregistrerSerie(serieTajwid(lecon.id), { juste: justes, total: qs.length });
      setFini(true);
      return;
    }
    setK((x) => x + 1);
    setReponse(null);
    setChoix(null);
    setVu(false);
  };

  if (!qs.length) return null;

  if (fini) {
    const e = etoiles({ meilleur: justes, total: qs.length });
    return (
      <section className="ar-lec ar-lec-bilan tj" data-couleur={lecon.couleur} ref={bilan} aria-labelledby="titre-bilan-tajwid">
        <p className="ar-lec-bilan-icone tj-signe" lang="ar" aria-hidden="true">
          {lecon.signe}
        </p>
        <h2 id="titre-bilan-tajwid" className="lg-titre">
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
        <p className="ar-texte">{e >= 2 ? "Tu reconnais ces règles. Passe à la leçon suivante, ou refais l'entraînement : chaque essai tire d'autres versets." : "Relis la leçon et ses exemples, puis réessaie : chaque essai tire d'autres versets."}</p>
        <div className="rg-actions">
          {onSuivante && e >= 1 && (
            <button type="button" className="bouton bouton-principal" onClick={onSuivante}>
              Leçon suivante
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
          <button type="button" className={onSuivante && e >= 1 ? "bouton" : "bouton bouton-principal"} onClick={onRejouer}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Recommencer
          </button>
          <button type="button" className="bouton" onClick={onFin}>
            <BookOpenCheck className="size-4" aria-hidden="true" />
            Revoir la leçon
          </button>
        </div>
      </section>
    );
  }

  const ex = "ex" in q ? q.ex : undefined;
  const marques = ex ? marquesDe(ex, banque.regles) : [];
  const avecOptions = q.sorte !== "lis";
  const options = avecOptions ? q.options : [];
  const bonne = avecOptions ? q.bonne : "";

  return (
    <section className="ar-lec ar-lec-seance tj" data-couleur={lecon.couleur} aria-labelledby="titre-seance-tajwid">
      <div className="ar-lec-seance-tete">
        <button type="button" className="hs-retour" onClick={onFin} aria-label="Quitter l'entraînement">
          <X className="size-4" aria-hidden="true" />
        </button>
        <h2 id="titre-seance-tajwid" className="ar-lec-seance-titre">
          {lecon.titre}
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
          <p className="ar-lec-consigne">
            <TexteMixte texte={q.sorte === "qcm" ? q.question.q : CONSIGNES[q.sorte]} />
          </p>
          {q.sorte === "qcm" && q.question.ar && (
            <p className="tj-passage" data-taille="grand" lang="ar" dir="rtl">
              {q.question.ar}
            </p>
          )}
          {ex && <Passage texte={ex.t} marques={marques} cible={q.sorte === "lis" ? undefined : { m: ex.m, d: ex.d, a: ex.a }} taille="grand" couleurs={q.sorte === "lis" ? vu : !!reponse} />}
          {ex && <p className="tj-ref tj-ref-q">{referenceVerset(ex.s, ex.v)}</p>}
          {q.sorte === "lis" && q.verset && <VersetAnalyse s={q.verset[0]} v={q.verset[1]} texte={q.verset[2]} couleurs={vu} />}
          {avecOptions && (
            <div className="ar-lec-options tj-options">
              {options.map((o) => (
                <button
                  key={o}
                  type="button"
                  className="ar-lec-option"
                  disabled={!!reponse}
                  data-etat={reponse ? (o === bonne ? "juste" : o === choix ? "faux" : undefined) : undefined}
                  onClick={() => {
                    setChoix(o);
                    repondre(o === bonne, o);
                  }}
                >
                  <TexteMixte texte={q.sorte === "temps" ? `${o} temps` : o} />
                </button>
              ))}
            </div>
          )}
          {q.sorte === "lis" && !vu && (
            <button type="button" className="bouton bouton-principal" onClick={() => setVu(true)}>
              <Eye className="size-4" aria-hidden="true" />
              Vérifier
            </button>
          )}
          {q.sorte === "lis" && vu && !reponse && (
            <>
              {ex && (
                <>
                  <p className="tj-prononce tj-prononce-grand">« {ex.p} »</p>
                  <ListeRegles marques={marques} />
                </>
              )}
              <div className="rg-actions">
                <button type="button" className="bouton bouton-principal" onClick={() => repondre(true)}>
                  <Check className="size-4" aria-hidden="true" />
                  J&apos;ai bien lu
                </button>
                <button type="button" className="bouton" onClick={() => repondre(false)}>
                  <X className="size-4" aria-hidden="true" />
                  Je me suis trompé
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      {reponse && (
        <div className="ar-lec-correction tj-correction" data-juste={reponse === "juste" || undefined} role="status">
          <p className="ar-lec-correction-titre">{reponse === "juste" ? "Bravo !" : q.sorte === "lis" ? "Relis-le en suivant les couleurs." : `Pas tout à fait : ${q.sorte === "temps" ? `${bonne} temps` : bonne}.`}</p>
          {q.sorte === "qcm" && (
            <p className="ar-texte">
              <TexteMixte texte={q.question.explication} />
            </p>
          )}
          {ex && (
            <>
              <p className="ar-texte">
                <TexteMixte texte={expliquer(ex)} />
              </p>
              <p className="tj-prononce">On dit : « {ex.p} »</p>
              <DureeRegle regle={ex.r} />
            </>
          )}
          <button type="button" className="bouton bouton-principal" onClick={suivante}>
            {k + 1 >= qs.length ? "Voir mon résultat" : "Question suivante"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
