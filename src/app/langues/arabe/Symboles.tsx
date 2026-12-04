"use client";

import { AlertTriangle, ArrowLeft, ArrowRight, Lightbulb, RotateCcw, Sparkles, Star, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Entree } from "@/lib/langues/types";
import { CLES_SYMBOLES, decoder, FAMILLES_SYMBOLES, LETTRES_SYMBOLES, type Symbole } from "@/lib/langues/arabe/symboles";
import { eclat } from "@/lib/langues/feux";
import { taire } from "@/lib/langues/voix";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { useToutesLesEntrees } from "../Vocabulaire";
import { Ecouter } from "./outils";

/*
 * Les symboles de la translittération : les quatre clés, un décodeur où l'on colle n'importe quelle
 * translittération (même écrite à la française, à l'allemande ou en chiffres), chaque famille de
 * symboles en fiches (le symbole, la lettre arabe, le son, un exemple à écouter, le piège), toutes les
 * lettres avec leur symbole, et un quiz.
 */

type Ouvrir = (id: string | null) => void;

const SERIE = "l:ar:symboles";
const EXEMPLES_DECODEUR = ["bismi llāhi r-raḥmāni r-raḥīm", "ṣabāḥ al-khayr", "qul huwa llāhu aḥad", "Al-Fâtiha", "mar7aba", "is-hāl"];
const CLAVIER = ["ā", "ī", "ū", "ḥ", "ṣ", "ḍ", "ṭ", "ẓ", "ʿ", "ʾ"];

const etoiles = (r?: { meilleur: number; total: number }) => {
  if (!r?.total) return 0;
  const p = r.meilleur / r.total;
  return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0;
};

export function Symboles({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const [quiz, setQuiz] = useState<number | null>(null);
  const { series } = useSuivi();
  const e = etoiles(series[SERIE]);
  if (quiz !== null) return <QuizSymboles key={quiz} graine={quiz} onFin={() => setQuiz(null)} onRejouer={() => setQuiz(Date.now())} />;

  return (
    <section className="ar-symboles" aria-labelledby="titre-symboles">
      <button type="button" className="hs-retour" onClick={() => onOuvrir(null)}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>L&apos;alphabet</span>
      </button>
      <header className="lg-section-tete">
        <div>
          <h2 id="titre-symboles" className="lg-titre">
            Les symboles de la translittération
          </h2>
          <p className="lg-chapo">
            La translittération écrit l&apos;arabe en lettres latines, signe pour signe : chaque symbole a un seul son, toujours le même. Le français n&apos;a pas toutes les lettres de l&apos;arabe : on lui ajoute un trait, un point, une apostrophe. Voici ce que chacun veut dire.
          </p>
        </div>
      </header>

      <ol className="ar-sy-cles" aria-label="Les quatre clés">
        {CLES_SYMBOLES.map((c) => (
          <li key={c.titre}>
            <span className="ar-sy-cle-signe" data-apos={/^[ʿʾ\s]+$/.test(c.signe) || undefined} aria-hidden="true">
              {c.signe}
            </span>
            <span>
              <strong>{c.titre}</strong> : {c.texte}
            </span>
          </li>
        ))}
      </ol>

      <nav className="ar-sy-sommaire" aria-label="Les familles de symboles">
        {FAMILLES_SYMBOLES.map((f) => (
          <a key={f.id} href={`#sy-${f.id}`} className="ar-sy-puce">
            {f.court}
          </a>
        ))}
        <a href="#sy-lettres" className="ar-sy-puce">
          Toutes les lettres
        </a>
      </nav>

      <Decodeur />

      {FAMILLES_SYMBOLES.map((f) => (
        <section key={f.id} id={`sy-${f.id}`} className="ar-sy-famille" aria-labelledby={`titre-sy-${f.id}`}>
          <h3 id={`titre-sy-${f.id}`} className="lg-sous-titre">
            {f.titre}
          </h3>
          <p className="ar-texte ar-sy-idee">{f.idee}</p>
          <ul className="ar-sy-grille">
            {f.symboles.map((s) => (
              <FicheSymbole key={s.s} s={s} />
            ))}
          </ul>
        </section>
      ))}

      <section id="sy-lettres" className="ar-sy-famille" aria-labelledby="titre-sy-lettres">
        <h3 id="titre-sy-lettres" className="lg-sous-titre">
          Toutes les lettres et leur symbole
        </h3>
        <p className="ar-texte ar-sy-idee">Les vingt-huit lettres, la hamza, et les signes qui portent un son. Garde cette page sous la main au début : très vite, tu n&apos;en auras plus besoin.</p>
        <ul className="ar-sy-lettres">
          {LETTRES_SYMBOLES.map((l) => (
            <li key={l.ar} title={l.note}>
              <span className="ar-sy-lettre-ar" lang="ar" dir="rtl">
                {/[ً-ْٰ]/.test(l.ar) ? `ـ${l.ar}` : l.ar}
              </span>
              <span className="ar-sy-lettre-s">{l.s}</span>
              {l.note && <span className="ar-sy-lettre-note">{l.note}</span>}
            </li>
          ))}
        </ul>
      </section>

      <button type="button" className="ar-lec-banniere ar-sy-quiz" onClick={() => setQuiz(Date.now())}>
        <Sparkles className="size-6 shrink-0" aria-hidden="true" />
        <span>
          <strong>Le quiz des symboles</strong>
          <span>Dix questions : retrouver la lettre d&apos;un symbole, le symbole d&apos;une lettre, le mot d&apos;une translittération.</span>
        </span>
        <span className="ar-lec-etoiles" role="img" aria-label={`${e} étoile${e > 1 ? "s" : ""} sur 3`}>
          {[0, 1, 2].map((k) => (
            <Star key={k} className="size-3.5" data-pleine={k < e || undefined} aria-hidden="true" />
          ))}
        </span>
        <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
      </button>
    </section>
  );
}

function FicheSymbole({ s }: { s: Symbole }) {
  return (
    <li className="ar-sy-fiche">
      <div className="ar-sy-fiche-tete">
        <span className="ar-sy-symbole" lang="ar-Latn" data-apos={/^[ʿʾ]$/.test(s.s) || undefined}>
          {s.s}
        </span>
        {s.ar && (
          <span className="ar-sy-arabe" lang="ar" dir="rtl">
            {s.ar}
          </span>
        )}
        <span className="ar-sy-nom">{s.nom}</span>
      </div>
      <p className="ar-sy-son">{s.son}</p>
      {s.ex && (
        <p className="ar-sy-exemple">
          <Ecouter texte={s.ex.ar} libelle={`Écouter ${s.ex.tr}`} translit={s.ex.tr} petit />
          <span lang="ar" dir="rtl" className="ar-sy-exemple-ar">
            {s.ex.ar}
          </span>
          <span>
            « <span lang="ar-Latn">{s.ex.tr}</span> », {s.ex.fr}
          </span>
        </p>
      )}
      {s.piege && (
        <p className="ar-sy-piege">
          <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
          <span>{s.piege}</span>
        </p>
      )}
    </li>
  );
}

/* ---------- Le décodeur ---------- */

function Decodeur() {
  const [texte, setTexte] = useState(EXEMPLES_DECODEUR[0]);
  const champ = useRef<HTMLInputElement>(null);
  const id = useId();
  const jetons = useMemo(() => decoder(texte.slice(0, 120)), [texte]);
  const visibles = jetons.filter((j) => j.sorte !== "espace");
  // Chaque signe n'est expliqué qu'une fois (à sa première apparition), même s'il revient.
  const uniques = visibles.filter((j, k) => visibles.findIndex((x) => x.t.toLowerCase() === j.t.toLowerCase() && x.note === j.note) === k);

  const inserer = (c: string) => {
    const el = champ.current;
    const a = el?.selectionStart ?? texte.length;
    const b = el?.selectionEnd ?? texte.length;
    setTexte((t) => t.slice(0, a) + c + t.slice(b));
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(a + c.length, a + c.length);
    });
  };

  return (
    <section className="ar-sy-decodeur" aria-labelledby={`${id}-titre`}>
      <h3 id={`${id}-titre`} className="lg-sous-titre">
        Le décodeur
      </h3>
      <p className="ar-texte">Écris ou colle une translittération, d&apos;ici ou d&apos;ailleurs (un livre, un site, un message en chiffres) : chaque signe est expliqué.</p>
      <label className="ar-sy-champ">
        <span className="sr-only">Une translittération à décoder</span>
        <input ref={champ} type="text" value={texte} maxLength={120} spellCheck={false} autoCapitalize="off" autoComplete="off" onChange={(e) => setTexte(e.target.value)} />
      </label>
      <div className="ar-sy-clavier" role="group" aria-label="Insérer un symbole">
        {CLAVIER.map((c) => (
          <button key={c} type="button" onClick={() => inserer(c)} aria-label={`Insérer ${c}`} data-apos={/^[ʿʾ]$/.test(c) || undefined}>
            {c}
          </button>
        ))}
      </div>
      <div className="ar-sy-exemples" role="group" aria-label="Des exemples">
        {EXEMPLES_DECODEUR.map((x) => (
          <button key={x} type="button" className="ar-sy-puce" aria-pressed={texte === x} onClick={() => setTexte(x)}>
            {x}
          </button>
        ))}
      </div>
      {visibles.length > 0 ? (
        <>
          <p className="ar-sy-suite" aria-label="La translittération, signe par signe">
            {jetons.map((j, k) =>
              j.sorte === "espace" ? (
                <span key={k} className="ar-sy-blanc" aria-hidden="true" />
              ) : (
                <span key={k} className="ar-sy-puce-signe" data-sorte={j.sorte} data-apos={/^[ʿʾ]$/.test(j.t) || undefined} lang="ar-Latn">
                  {j.t}
                </span>
              ),
            )}
          </p>
          <ol className="ar-sy-jetons" aria-live="polite">
            {uniques.map((j, k) => (
              <li key={k} data-sorte={j.sorte}>
                <span className="ar-sy-jeton" lang="ar-Latn" data-apos={/^[ʿʾ]$/.test(j.t) || undefined}>
                  {j.t}
                </span>
                {j.ar ? (
                  <span className="ar-sy-jeton-ar" lang="ar" dir="rtl">
                    {j.ar}
                  </span>
                ) : (
                  <span className="ar-sy-jeton-ar" aria-hidden="true" />
                )}
                <span className="ar-sy-jeton-note">
                  {j.note}
                  {j.famille && (
                    <>
                      {" "}
                      <a href={`#sy-${j.famille}`} className="ar-sy-voir">
                        Voir la fiche
                      </a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <p className="ar-texte">Écris quelque chose à décoder.</p>
      )}
    </section>
  );
}

/* ---------- Le quiz ---------- */

type Question = { sorte: "lettre" | "symbole" | "mot"; consigne: string; montre: string; montreArabe: boolean; options: { v: string; arabe: boolean }[]; bonne: string; explication: string };

/** Les lettres qu'on confond, d'après leur symbole. */
const CONFUSIONS: Record<string, string> = { ص: "سضز", س: "صش", ض: "دظص", د: "ضذ", ط: "تظ", ت: "طث", ظ: "ذزض", ذ: "دزظ", ز: "ذظ", ث: "تس", ح: "هخ", ه: "ح", خ: "حك", ع: "أغ", غ: "عخ", ق: "كغ", ك: "قخ", ش: "سص", ج: "ش" };
const SYMBOLE_DE = new Map(LETTRES_SYMBOLES.filter((l) => !/[ً-ْٰ]/.test(l.ar) && l.ar.length === 1).map((l) => [l.ar, l.s]));
const SYMBOLES_CONFONDUS: Record<string, string[]> = { ḥ: ["h", "kh", "ʿ"], ṣ: ["s", "ḍ", "sh"], ḍ: ["d", "ẓ", "dh"], ṭ: ["t", "ẓ", "th"], ẓ: ["z", "dh", "ḍ"], th: ["t", "dh", "s"], dh: ["d", "z", "th"], kh: ["ḥ", "k", "gh"], sh: ["s", "ṣ", "kh"], gh: ["g", "ʿ", "kh"], ʿ: ["ʾ", "gh", "ḥ"], ʾ: ["ʿ", "a", "h"], q: ["k", "g", "gh"], j: ["g", "y", "sh"] };

function hasard(graine: number) {
  let n = graine % 2147483647 || 1;
  return () => {
    n = (n * 48271) % 2147483647;
    return n / 2147483647;
  };
}
const melanger = <T,>(t: T[], h: () => number) => t.map((x) => [h(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

function questionsSymboles(mots: Entree[], graine: number): Question[] {
  const h = hasard(graine);
  const qs: Question[] = [];
  const cibles = melanger(Object.keys(SYMBOLES_CONFONDUS), h);
  // Le symbole d'une lettre, et la lettre d'un symbole.
  for (const s of cibles.slice(0, 3)) {
    const ar = [...SYMBOLE_DE].find(([, x]) => x === s)?.[0];
    if (!ar) continue;
    qs.push({ sorte: "symbole", consigne: "Quel symbole écrit cette lettre ?", montre: ar, montreArabe: true, options: melanger([s, ...SYMBOLES_CONFONDUS[s]], h).map((v) => ({ v, arabe: false })), bonne: s, explication: `${ar} s'écrit « ${s} ».` });
  }
  for (const s of cibles.slice(3, 6)) {
    const ar = [...SYMBOLE_DE].find(([, x]) => x === s)?.[0];
    if (!ar) continue;
    const leurres = [...(CONFUSIONS[ar] ?? "")].slice(0, 3);
    qs.push({ sorte: "lettre", consigne: "Quelle lettre ce symbole écrit-il ?", montre: s, montreArabe: false, options: melanger([ar, ...leurres], h).map((v) => ({ v, arabe: true })), bonne: ar, explication: `« ${s} » est la lettre ${ar}.` });
  }
  // Le mot d'une translittération : le bon, et le même mot avec une lettre confondue.
  const candidats = melanger(
    mots.filter((e) => !/\s/.test(e.en) && e.api && ["A1", "A2"].includes(e.niveau) && /[ṣḍṭẓḥʿʾq]|th|dh|kh|sh|gh/.test(e.api) && !/-/.test(e.api)),
    h,
  );
  const vus = new Set<string>();
  for (const e of candidats) {
    if (qs.length >= 10) break;
    const mot = e.en.normalize("NFC");
    if (vus.has(mot)) continue;
    const i = [...mot].findIndex((c) => CONFUSIONS[c]);
    if (i < 0) continue;
    const c = [...mot][i];
    const leurres = [...CONFUSIONS[c]]
      .slice(0, 2)
      .map((x) => [...mot].map((y, k) => (k === i ? x : y)).join(""))
      .filter((x) => x !== mot);
    if (leurres.length < 2) continue;
    vus.add(mot);
    qs.push({ sorte: "mot", consigne: "Quel mot cette translittération écrit-elle ?", montre: e.api!, montreArabe: false, options: melanger([mot, ...leurres], h).map((v) => ({ v, arabe: true })), bonne: mot, explication: `« ${e.api} » : ${mot}, ${e.fr.split(/[;,]/)[0]}. « ${SYMBOLE_DE.get(c) ?? c} » est la lettre ${c}.` });
  }
  return melanger(qs, h).slice(0, 10);
}

function QuizSymboles({ graine, onFin, onRejouer }: { graine: number; onFin: () => void; onRejouer: () => void }) {
  const tous = useToutesLesEntrees();
  const qs = useMemo(() => questionsSymboles(tous, graine), [tous, graine]);
  const [k, setK] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [justes, setJustes] = useState(0);
  const [fini, setFini] = useState(false);
  const carte = useRef<HTMLDivElement>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  const q = qs[k];

  useEffect(() => () => taire(), []);
  useEffect(() => {
    titre.current?.focus();
  }, [k, fini]);

  if (!q && !fini)
    return (
      <section className="ar-lec ar-lec-seance" data-couleur="or">
        <p className="ar-texte">Les questions se préparent…</p>
      </section>
    );

  const repondre = (v: string) => {
    if (choix) return;
    setChoix(v);
    if (v === q.bonne) {
      setJustes((x) => x + 1);
      const r = carte.current?.getBoundingClientRect();
      if (r) eclat(r.left + r.width / 2, r.top + r.height / 3, "emeraude", 0.6);
    }
  };
  const suivante = () => {
    if (k + 1 >= qs.length) {
      enregistrerSerie(SERIE, { juste: justes, total: qs.length });
      setFini(true);
      return;
    }
    setK((x) => x + 1);
    setChoix(null);
  };

  if (fini) {
    const e = etoiles({ meilleur: justes, total: qs.length });
    return (
      <section className="ar-lec ar-lec-bilan" data-couleur="or" aria-labelledby="titre-bilan-symboles">
        <h2 id="titre-bilan-symboles" className="lg-titre" ref={titre} tabIndex={-1}>
          {e === 3 ? "Tu lis la translittération comme un livre !" : e === 2 ? "Très bien !" : e === 1 ? "C'est un bon début" : "Encore un essai"}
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
            Revoir les symboles
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="ar-lec ar-lec-seance" data-couleur="or" aria-labelledby="titre-quiz-symboles">
      <div className="ar-lec-seance-tete">
        <button type="button" className="hs-retour" onClick={onFin} aria-label="Quitter le quiz">
          <X className="size-4" aria-hidden="true" />
        </button>
        <h2 id="titre-quiz-symboles" className="ar-lec-seance-titre" ref={titre} tabIndex={-1}>
          Le quiz des symboles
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
          <p className="ar-lec-consigne">{q.consigne}</p>
          {q.montreArabe ? (
            <p className="ar-lec-a-lire" lang="ar" dir="rtl">
              {q.montre}
            </p>
          ) : (
            <p className="ar-sy-montre" lang="ar-Latn">
              {q.montre}
            </p>
          )}
          <div className={q.options[0]?.arabe ? "ar-lec-options" : "ar-lec-options ar-lec-options-latin"}>
            {q.options.map((o) => (
              <button
                key={o.v}
                type="button"
                className={o.arabe ? "ar-lec-option ar-lec-option-arabe" : "ar-lec-option"}
                lang={o.arabe ? "ar" : "ar-Latn"}
                dir={o.arabe ? "rtl" : undefined}
                disabled={!!choix}
                data-etat={choix ? (o.v === q.bonne ? "juste" : o.v === choix ? "faux" : undefined) : undefined}
                onClick={() => repondre(o.v)}
              >
                {o.v}
              </button>
            ))}
          </div>
        </div>
      </div>
      {choix && (
        <div className="ar-lec-correction" data-juste={choix === q.bonne || undefined} role="status">
          <p className="ar-lec-correction-titre">
            <Lightbulb className="size-4 shrink-0" aria-hidden="true" /> {choix === q.bonne ? "Bravo !" : "Pas tout à fait."} {q.explication}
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
