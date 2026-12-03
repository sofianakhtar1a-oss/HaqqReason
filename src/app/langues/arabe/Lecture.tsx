"use client";

import { ArrowLeft, ArrowRight, BookOpenCheck, Check, Eye, Lightbulb, Play, RotateCcw, Star, Volume2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { sansHarakat } from "@/lib/langues/arabe/ecriture";
import { ETAPES_LECTURE, type EtapeLecture, etapeLecture, serieLecture, syllabesPhrase, translitterer, variantes } from "@/lib/langues/arabe/lecture";
import { eclat, pluieDeLettres } from "@/lib/langues/feux";
import { parler, taire, voixDisponible } from "@/lib/langues/voix";
import { enregistrerSerie, useSuivi } from "@/lib/regles/suivi";
import { useToutesLesEntrees } from "../Vocabulaire";
import { SansVoixArabe, useVoixArabe } from "./outils";

/*
 * « Apprendre à lire » : vingt-quatre étapes, de la première syllabe (بَ « ba ») à la lecture sans
 * voyelles. Chaque étape : une notion expliquée avec des exemples qu'on écoute (les syllabes
 * s'allument au rythme de la voix, chacune de la couleur de sa voyelle), puis un entraînement de dix
 * questions (lire et choisir la prononciation, écouter et retrouver le mot, construire le mot syllabe
 * par syllabe, lire à voix haute). Le meilleur score de chaque étape suit l'élève sur ses appareils.
 */

type Ouvrir = (id: string | null) => void;

/** Le nombre d'étoiles d'un score (sur 3). */
const etoiles = (r?: { meilleur: number; total: number }) => {
  if (!r?.total) return 0;
  const p = r.meilleur / r.total;
  return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0;
};

/** Un petit générateur de hasard, rejouable (le même tirage pour une même séance). */
function hasardDe(graine: number) {
  let n = graine % 2147483647 || 1;
  return () => {
    n = (n * 48271) % 2147483647;
    return n / 2147483647;
  };
}

/** La voix lit chaque voyelle écrite, tanwīn compris (وَلَدٍ « waladin ») ; à l'étape de la pause, le dernier mot se dit à la pause. */
const lire = (texte: string, lent = false, auDebut?: () => void, pause = false) => (voixDisponible() ? parler(texte, lent ? 0.5 : 0.75, "ar", { auDebut, lecture: pause ? "phrase" : "complet" }) : Promise.resolve());

/* ---------- Un mot lu syllabe par syllabe ---------- */

/**
 * Le mot (ou la phrase) en grand, chaque syllabe de la couleur de sa voyelle (rouge « a », bleu « i »,
 * vert « u ») ; dessous, sa lecture syllabe par syllabe. Un toucher : la voix lit et les syllabes
 * s'allument l'une après l'autre.
 */
export function MotSyllabes({ texte, taille = "grand", lecture = true, lent = false }: { texte: string; taille?: "grand" | "moyen"; lecture?: boolean; lent?: boolean }) {
  const mots = useMemo(() => syllabesPhrase(texte), [texte]);
  const total = mots.reduce((n, m) => n + m.syllabes.length, 0);
  const [actif, setActif] = useState(-1);
  const minuterie = useRef<number[]>([]);
  useEffect(() => () => minuterie.current.forEach((t) => window.clearTimeout(t)), []);
  const jouer = () => {
    minuterie.current.forEach((t) => window.clearTimeout(t));
    minuterie.current = [];
    const pas = lent ? 520 : 330;
    const allumer = () => {
      for (let k = 0; k < total; k++) minuterie.current.push(window.setTimeout(() => setActif(k), k * pas));
      minuterie.current.push(window.setTimeout(() => setActif(-1), total * pas + 250));
    };
    let parti = false;
    void lire(texte, lent, () => {
      parti = true;
      allumer();
    });
    // Sans voix (ou si elle tarde), les syllabes s'allument quand même.
    minuterie.current.push(
      window.setTimeout(() => {
        if (!parti) allumer();
      }, 700),
    );
  };
  let k = -1;
  return (
    <button type="button" className="ar-lec-mot" data-taille={taille} onClick={jouer} aria-label={`Écouter : ${translitterer(texte)}`}>
      <span className="ar-lec-arabe" lang="ar" dir="rtl">
        {mots.map((m, i) => (
          <span key={i}>
            {i > 0 && " "}
            {m.syllabes.map((s, j) => {
              k++;
              return (
                <span key={j} className="ar-lec-syl" data-v={s.voyelle || undefined} data-actif={k === actif || undefined}>
                  {s.ar}
                </span>
              );
            })}
            {m.ponctuation}
          </span>
        ))}
      </span>
      {lecture && (
        <span className="ar-lec-latin" aria-hidden="true">
          {(() => {
            let n = -1;
            return mots.map((m, i) => (
              <span key={i} className="ar-lec-latin-mot">
                {m.syllabes.map((s, j) => {
                  n++;
                  return (
                    <span key={j} className="ar-lec-latin-syl" data-v={s.voyelle || undefined} data-actif={n === actif || undefined}>
                      {s.tr || "·"}
                    </span>
                  );
                })}
              </span>
            ));
          })()}
        </span>
      )}
      <span className="ar-lec-mot-ecouter" aria-hidden="true">
        <Volume2 className="size-4" />
      </span>
    </button>
  );
}

/* ---------- Le parcours ---------- */

export function ParcoursLecture({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const { series } = useSuivi();
  const scores = ETAPES_LECTURE.map((e) => etoiles(series[serieLecture(e.id)]));
  const faites = scores.filter((s) => s > 0).length;
  const ici = Math.max(0, scores.findIndex((s) => s < 2));
  const suivante = ETAPES_LECTURE[ici] ?? ETAPES_LECTURE[0];
  return (
    <section className="ar-lec" aria-labelledby="titre-lecture">
      <button type="button" className="hs-retour" onClick={() => onOuvrir(null)}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>L&apos;alphabet</span>
      </button>
      <header className="ar-lec-tete">
        <div>
          <h2 id="titre-lecture" className="lg-titre">
            Apprendre à lire
          </h2>
          <p className="lg-chapo">De la première syllabe à la lecture sans voyelles, en {ETAPES_LECTURE.length} étapes. Chaque syllabe a la couleur de sa voyelle : rouge pour « a », bleu pour « i », vert pour « u ». Touche un mot : il se lit, syllabe après syllabe.</p>
        </div>
        <div className="ar-compteur" role="img" aria-label={`${faites} étapes réussies sur ${ETAPES_LECTURE.length}`}>
          <span className="ar-compteur-nombre">{faites}</span>
          <span className="ar-compteur-sur">/ {ETAPES_LECTURE.length} étapes</span>
        </div>
      </header>
      <SansVoixArabe />
      <button type="button" className="ar-lec-continuer" data-couleur={suivante.couleur} onClick={() => onOuvrir(`lire/${suivante.id}`)}>
        <span className="ar-lec-continuer-icone" aria-hidden="true">
          {suivante.icone}
        </span>
        <span>
          <strong>
            {faites ? "Continuer" : "Commencer"} : étape {ici + 1}
          </strong>
          <span>{suivante.titre}</span>
        </span>
        <ArrowRight className="size-5" aria-hidden="true" />
      </button>
      <ol className="ar-lec-chemin">
        {ETAPES_LECTURE.map((e, i) => (
          <li key={e.id} data-couleur={e.couleur} data-ici={i === ici || undefined} data-faite={scores[i] > 0 || undefined}>
            <button type="button" className="ar-lec-pas" onClick={() => onOuvrir(`lire/${e.id}`)}>
              <span className="ar-lec-pas-rond" aria-hidden="true">
                <span className="ar-lec-pas-icone">{e.icone}</span>
                <span className="ar-lec-pas-n">{i + 1}</span>
              </span>
              <span className="ar-lec-pas-texte">
                <strong>{e.titre}</strong>
                <span lang="ar" dir="rtl" className="ar-lec-pas-notion">
                  {e.notion}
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
    </section>
  );
}

/* ---------- Une étape ---------- */

export function EtapeLectureVue({ id, onOuvrir }: { id: string; onOuvrir: Ouvrir }) {
  const etape = etapeLecture(id)!;
  const n = ETAPES_LECTURE.indexOf(etape);
  const avant = ETAPES_LECTURE[n - 1];
  const apres = ETAPES_LECTURE[n + 1];
  const [seance, setSeance] = useState(0);
  const [lent, setLent] = useState(false);
  const { series } = useSuivi();
  const score = series[serieLecture(id)];
  const haut = useRef<HTMLElement>(null);

  if (seance > 0) return <SeanceLecture key={seance} etape={etape} graine={seance * 7919 + n} onFin={() => setSeance(0)} onRejouer={() => setSeance((x) => x + 1)} onSuivante={apres ? () => onOuvrir(`lire/${apres.id}`) : undefined} />;

  return (
    <article className="ar-lec ar-lec-etape" data-couleur={etape.couleur} aria-labelledby="titre-etape-lecture" ref={haut}>
      <button type="button" className="hs-retour" onClick={() => onOuvrir("lire")}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>Les {ETAPES_LECTURE.length} étapes</span>
      </button>
      <header className="ar-lec-etape-tete">
        <span className="ar-lec-etape-icone" aria-hidden="true">
          {etape.icone}
        </span>
        <div>
          <p className="ar-lec-etape-n">
            Étape {n + 1} sur {ETAPES_LECTURE.length}
          </p>
          <h2 id="titre-etape-lecture" className="lg-titre">
            {etape.titre}
          </h2>
          <p className="ar-lec-notion" lang="ar" dir="rtl">
            {etape.notion}
          </p>
        </div>
      </header>
      <p className="ar-lec-idee">
        <Lightbulb className="size-5 shrink-0" aria-hidden="true" />
        {etape.idee}
      </p>
      <div className="ar-lec-outils">
        <button type="button" className="ar-bascule" aria-pressed={lent} onClick={() => setLent((x) => !x)}>
          Lentement
        </button>
      </div>
      {etape.blocs.map((b, i) => (
        <section key={i} className="ar-lec-bloc">
          {b.titre && <h3 className="lg-sous-titre">{b.titre}</h3>}
          <p className="ar-texte">{b.texte}</p>
          {b.exemples && (
            <div className="ar-lec-exemples">
              {b.exemples.map((x) => (
                <MotSyllabes key={x} texte={x} taille="moyen" lent={lent} />
              ))}
            </div>
          )}
        </section>
      ))}
      <div className="ar-lec-pied">
        <button type="button" className="bouton bouton-principal ar-lec-entrainer" onClick={() => setSeance(1)}>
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
        <nav className="ar-lec-voisines" aria-label="Étapes voisines">
          {avant && (
            <button type="button" className="bouton" onClick={() => onOuvrir(`lire/${avant.id}`)}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              {avant.titre}
            </button>
          )}
          {apres && (
            <button type="button" className="bouton" onClick={() => onOuvrir(`lire/${apres.id}`)}>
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

type Question =
  | { sorte: "lis-choisis"; ar: string; montre: string; bonne: string; options: string[]; indice?: string }
  | { sorte: "ecoute-choisis"; ar: string; options: string[] }
  | { sorte: "construis"; ar: string; morceaux: string[]; tuiles: string[] }
  | { sorte: "lis-haut"; ar: string };

/** Les dix questions d'une séance, fabriquées à partir des éléments de l'étape. */
function questions(etape: EtapeLecture, items: string[], voix: boolean, h: () => number, sens: Map<string, string>): Question[] {
  const liste = items.length ? items : ["بَ"];
  const pris = (k: number) => liste[k % liste.length];
  const pause = etape.id === "pause";
  const sansVoyelles = etape.id === "sans-voyelles";
  const lu = (x: string) => translitterer(x, pause);
  const qs: Question[] = [];
  const ordre = [...liste].sort(() => h() - 0.5);
  const sortes: Question["sorte"][] = voix ? ["lis-choisis", "ecoute-choisis", "construis", "lis-choisis", "ecoute-choisis", "lis-haut", "construis", "lis-choisis", "ecoute-choisis", "lis-haut"] : ["lis-choisis", "construis", "lis-choisis", "lis-haut", "lis-choisis", "construis", "lis-choisis", "lis-haut", "lis-choisis", "construis"];
  sortes.forEach((sorte, k) => {
    const ar = ordre[k % ordre.length] ?? pris(k);
    const leurres = variantes(ar, h, 3);
    if (sorte === "lis-choisis" || (sorte === "ecoute-choisis" && leurres.length < 2)) {
      const bonne = lu(ar);
      const options = [...new Set([bonne, ...leurres.map(lu)])].slice(0, 4);
      qs.push({ sorte: "lis-choisis", ar, montre: sansVoyelles ? sansHarakat(ar) : ar, bonne, options: options.sort(() => h() - 0.5), indice: sansVoyelles ? sens.get(ar) : undefined });
    } else if (sorte === "ecoute-choisis") {
      qs.push({ sorte: "ecoute-choisis", ar, options: [ar, ...leurres].slice(0, 4).sort(() => h() - 0.5) });
    } else if (sorte === "construis") {
      const morceaux = syllabesPhrase(ar).flatMap((m, i, t) => m.syllabes.map((s, j) => s.ar + (j === m.syllabes.length - 1 && i < t.length - 1 ? " " : "")));
      if (morceaux.length < 2) {
        qs.push({ sorte: "lis-haut", ar });
        return;
      }
      const intrus = leurres.flatMap((l) => syllabesPhrase(l).flatMap((m) => m.syllabes.map((s) => s.ar))).filter((s) => !morceaux.map((x) => x.trim()).includes(s));
      const tuiles = [...morceaux, ...intrus.slice(0, morceaux.length > 4 ? 1 : 2)].sort(() => h() - 0.5);
      qs.push({ sorte: "construis", ar, morceaux, tuiles });
    } else qs.push({ sorte: "lis-haut", ar });
  });
  return qs;
}

function SeanceLecture({ etape, graine, onFin, onRejouer, onSuivante }: { etape: EtapeLecture; graine: number; onFin: () => void; onRejouer: () => void; onSuivante?: () => void }) {
  const mots = useToutesLesEntrees();
  const voixArabe = useVoixArabe();
  const voix = voixDisponible() && voixArabe;
  const sens = useMemo(() => new Map(mots.map((e) => [e.en.normalize("NFC"), e.fr])), [mots]);
  const qs = useMemo(() => {
    const h = hasardDe(graine);
    return questions(etape, etape.items(mots, h), voix, h, sens);
    // Une séance tirée une fois pour toutes (la voix peut arriver après coup : on garde le tirage).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etape, graine]);
  const [k, setK] = useState(0);
  const [justes, setJustes] = useState(0);
  const [reponse, setReponse] = useState<"juste" | "faux" | null>(null);
  const [fini, setFini] = useState(false);
  const carte = useRef<HTMLDivElement>(null);
  const bilan = useRef<HTMLDivElement>(null);
  const q = qs[k];

  useEffect(() => () => taire(), []);
  useEffect(() => {
    if (fini && justes / qs.length >= 0.7) pluieDeLettres(bilan.current, "ambre", etape.notion);
  }, [fini, justes, qs.length, etape.notion]);

  const repondre = (juste: boolean) => {
    if (reponse) return;
    setReponse(juste ? "juste" : "faux");
    if (juste) {
      setJustes((x) => x + 1);
      const r = carte.current?.getBoundingClientRect();
      if (r) eclat(r.left + r.width / 2, r.top + r.height / 3, "emeraude", 0.6);
    }
    void lire(q.ar);
  };
  const suivante = () => {
    if (k + 1 >= qs.length) {
      enregistrerSerie(serieLecture(etape.id), { juste: justes, total: qs.length });
      setFini(true);
      return;
    }
    setK((x) => x + 1);
    setReponse(null);
  };

  if (fini) {
    const e = etoiles({ meilleur: justes, total: qs.length });
    return (
      <section className="ar-lec ar-lec-bilan" data-couleur={etape.couleur} ref={bilan} aria-labelledby="titre-bilan-lecture">
        <p className="ar-lec-bilan-icone" aria-hidden="true">
          {etape.icone}
        </p>
        <h2 id="titre-bilan-lecture" className="lg-titre">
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
        <p className="ar-texte">{e >= 2 ? "Tu lis cette notion sans hésiter. Passe à la suivante, ou refais l'entraînement pour décrocher toutes les étoiles." : "Relis les exemples de l'étape en les écoutant, puis réessaie : chaque essai tire de nouveaux mots."}</p>
        <div className="rg-actions">
          {onSuivante && e >= 1 && (
            <button type="button" className="bouton bouton-principal" onClick={onSuivante}>
              Étape suivante
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
          <button type="button" className={onSuivante && e >= 1 ? "bouton" : "bouton bouton-principal"} onClick={onRejouer}>
            <RotateCcw className="size-4" aria-hidden="true" />
            Recommencer
          </button>
          <button type="button" className="bouton" onClick={onFin}>
            <BookOpenCheck className="size-4" aria-hidden="true" />
            Revoir l&apos;étape
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="ar-lec ar-lec-seance" data-couleur={etape.couleur} aria-labelledby="titre-seance-lecture">
      <div className="ar-lec-seance-tete">
        <button type="button" className="hs-retour" onClick={onFin} aria-label="Quitter l'entraînement">
          <X className="size-4" aria-hidden="true" />
        </button>
        <h2 id="titre-seance-lecture" className="ar-lec-seance-titre">
          {etape.icone} {etape.titre}
        </h2>
        <span className="ar-lec-seance-n">
          {k + 1} / {qs.length}
        </span>
      </div>
      <div className="ar-lec-barre" aria-hidden="true">
        <i style={{ width: `${(k / qs.length) * 100}%` }} />
      </div>
      <div className="ar-lec-carte" ref={carte} key={k}>
        {q.sorte === "lis-choisis" && <LisChoisis q={q} reponse={reponse} onRepondre={repondre} />}
        {q.sorte === "ecoute-choisis" && <EcouteChoisis q={q} reponse={reponse} onRepondre={repondre} />}
        {q.sorte === "construis" && <Construis q={q} reponse={reponse} onRepondre={repondre} />}
        {q.sorte === "lis-haut" && <LisHaut q={q} reponse={reponse} onRepondre={repondre} />}
      </div>
      {reponse && (
        <div className="ar-lec-correction" data-juste={reponse === "juste" || undefined} role="status">
          <p className="ar-lec-correction-titre">{reponse === "juste" ? "Bravo !" : "Pas tout à fait : voici comment on le lit."}</p>
          <MotSyllabes texte={q.ar} taille="moyen" lent={reponse === "faux"} />
          <button type="button" className="bouton bouton-principal" onClick={suivante}>
            {k + 1 >= qs.length ? "Voir mon résultat" : "Question suivante"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

type PropsQ<T> = { q: T; reponse: "juste" | "faux" | null; onRepondre: (juste: boolean) => void };

function LisChoisis({ q, reponse, onRepondre }: PropsQ<Extract<Question, { sorte: "lis-choisis" }>>) {
  const [choix, setChoix] = useState<string | null>(null);
  return (
    <div className="ar-lec-q">
      <p className="ar-lec-consigne">{q.indice ? `Ce mot veut dire « ${q.indice} ». Comment se lit-il ?` : "Comment se lit ce mot ?"}</p>
      <p className="ar-lec-a-lire" lang="ar" dir="rtl">
        {q.montre}
      </p>
      <div className="ar-lec-options ar-lec-options-latin">
        {q.options.map((o) => (
          <button
            key={o}
            type="button"
            className="ar-lec-option"
            disabled={!!reponse}
            data-etat={reponse ? (o === q.bonne ? "juste" : o === choix ? "faux" : undefined) : undefined}
            onClick={() => {
              setChoix(o);
              onRepondre(o === q.bonne);
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function EcouteChoisis({ q, reponse, onRepondre }: PropsQ<Extract<Question, { sorte: "ecoute-choisis" }>>) {
  const [choix, setChoix] = useState<string | null>(null);
  return (
    <div className="ar-lec-q">
      <p className="ar-lec-consigne">Écoute, puis touche le mot que tu entends.</p>
      <button type="button" className="ar-lec-haut-parleur" onClick={() => void lire(q.ar)} aria-label="Écouter le mot">
        <Volume2 className="size-8" aria-hidden="true" />
      </button>
      <button type="button" className="ar-lien" onClick={() => void lire(q.ar, true)}>
        Plus lentement
      </button>
      <div className="ar-lec-options">
        {q.options.map((o) => (
          <button
            key={o}
            type="button"
            className="ar-lec-option ar-lec-option-arabe"
            lang="ar"
            dir="rtl"
            disabled={!!reponse}
            data-etat={reponse ? (o === q.ar ? "juste" : o === choix ? "faux" : undefined) : undefined}
            onClick={() => {
              setChoix(o);
              onRepondre(o === q.ar);
            }}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function Construis({ q, reponse, onRepondre }: PropsQ<Extract<Question, { sorte: "construis" }>>) {
  const [pris, setPris] = useState<number[]>([]);
  const forme = pris.map((i) => q.tuiles[i]).join("");
  const lecture = translitterer(q.ar);
  const prendre = (i: number) => {
    const suite = [...pris, i];
    setPris(suite);
    // La dernière syllabe posée : on corrige.
    if (suite.length === q.morceaux.length) onRepondre(suite.map((x) => q.tuiles[x]).join("").normalize("NFC") === q.morceaux.join("").normalize("NFC"));
  };
  return (
    <div className="ar-lec-q">
      <p className="ar-lec-consigne">Construis le mot, syllabe par syllabe (de droite à gauche) : on lit « {lecture} ».</p>
      <button type="button" className="ar-lien" onClick={() => void lire(q.ar)}>
        <Volume2 className="mr-1 inline size-4" aria-hidden="true" />
        Écouter
      </button>
      <p className="ar-lec-a-lire ar-lec-construit" lang="ar" dir="rtl" aria-live="polite">
        {forme || "…"}
      </p>
      <div className="ar-lec-tuiles" dir="rtl">
        {q.tuiles.map((t, i) => (
          <button key={i} type="button" className="ar-lec-tuile" lang="ar" disabled={!!reponse || pris.includes(i)} onClick={() => prendre(i)}>
            {t.trim()}
          </button>
        ))}
      </div>
      {!reponse && pris.length > 0 && (
        <button type="button" className="ar-lien" onClick={() => setPris((p) => p.slice(0, -1))}>
          Retirer la dernière syllabe
        </button>
      )}
    </div>
  );
}

function LisHaut({ q, reponse, onRepondre }: PropsQ<Extract<Question, { sorte: "lis-haut" }>>) {
  const [vu, setVu] = useState(false);
  return (
    <div className="ar-lec-q">
      <p className="ar-lec-consigne">Lis à voix haute, syllabe par syllabe, puis vérifie.</p>
      <p className="ar-lec-a-lire" lang="ar" dir="rtl">
        {q.ar}
      </p>
      {!vu ? (
        <button
          type="button"
          className="bouton bouton-principal"
          onClick={() => {
            setVu(true);
            void lire(q.ar);
          }}
        >
          <Eye className="size-4" aria-hidden="true" />
          Vérifier
        </button>
      ) : (
        !reponse && (
          <>
            <p className="ar-lec-reponse-latin">{translitterer(q.ar)}</p>
            <div className="rg-actions">
              <button type="button" className="bouton bouton-principal" onClick={() => onRepondre(true)}>
                <Check className="size-4" aria-hidden="true" />
                Je l&apos;ai bien lu
              </button>
              <button type="button" className="bouton" onClick={() => onRepondre(false)}>
                <X className="size-4" aria-hidden="true" />
                Je me suis trompé
              </button>
            </div>
          </>
        )
      )}
    </div>
  );
}
