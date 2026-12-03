"use client";

import { ArrowLeft, ArrowRight, Ear, LayoutGrid, ListOrdered, PenLine, Puzzle, RotateCcw, Volume2 } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import {
  ALPHABET,
  estLaLettre,
  estLaSuivante,
  hasardDe,
  lettresDuMot,
  prefixeLie,
  tirerDictee,
  tirerGrille,
  tirerMotsAEcrire,
  tirerMotsLies,
  tirerOrdre,
} from "@/lib/langues/arabe/jeux-lettres";
import { translitMot } from "@/lib/langues/arabe/lecture";
import { parler, taire, voixDisponible } from "@/lib/langues/voix";
import { Ecouter, SansVoixArabe, useVoixArabe } from "./outils";

/*
 * « Jeux de lettres » : cinq exercices repris des livres pour débutants. Rien n'est sauvegardé et
 * rien ne compte au classement : on joue pour le plaisir de voir les lettres. Chaque série est tirée
 * d'une graine donnée au toucher (jamais pendant l'affichage).
 * Adresse : #alphabet/jeux.
 */

type Ouvrir = (id: string | null) => void;
type IdJeu = "ordre" | "grille" | "lies" | "ecrire" | "dictee";

const JEUX: { id: IdJeu; titre: string; idee: string; Icone: typeof Puzzle }[] = [
  { id: "ordre", titre: "L'ordre de l'alphabet", idee: "Sept lettres mélangées : touche-les dans l'ordre.", Icone: ListOrdered },
  { id: "grille", titre: "La grille de l'alphabet", idee: "Retrouve les lettres qui manquent dans la grille.", Icone: LayoutGrid },
  { id: "lies", titre: "Lettres détachées, mot lié", idee: "Retrouve le mot écrit lié à partir de ses lettres.", Icone: Puzzle },
  { id: "ecrire", titre: "Écrire lié", idee: "Remets les lettres en ordre : le mot se forme sous tes yeux.", Icone: PenLine },
  { id: "dictee", titre: "Dictée de lettres et de syllabes", idee: "Écoute une lettre avec sa voyelle, puis retrouve-la.", Icone: Ear },
];

const nouvelleGraine = () => 1 + Math.floor(Math.random() * 2_000_000_000);
const ecouter = (texte: string) => void parler(texte, 0.75, "ar", { lecture: "complet" });
const nomDe = (id: string) => ALPHABET.find((l) => l.id === id)!;

export function JeuxLettres({ onOuvrir }: { onOuvrir: Ouvrir }) {
  const [jeu, setJeu] = useState<{ id: IdJeu; graine: number } | null>(null);
  const titre = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (jeu) titre.current?.focus();
  }, [jeu]);
  const info = jeu ? JEUX.find((j) => j.id === jeu.id)! : null;
  const nouvelle = () => setJeu((j) => (j ? { id: j.id, graine: nouvelleGraine() } : j));

  return (
    <section className="ar-lec ar-jeux" data-couleur="azur" aria-labelledby="titre-jeux">
      <button type="button" className="hs-retour" onClick={() => (jeu ? setJeu(null) : onOuvrir(null))}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>{jeu ? "Tous les jeux" : "L'alphabet"}</span>
      </button>
      <h2 id="titre-jeux" className="lg-titre">
        Jeux de lettres
      </h2>
      {!jeu || !info ? (
        <>
          <p className="lg-chapo">Cinq jeux comme dans les livres pour débutants : classer, compléter, assembler, écrire, écouter. Ici, on joue sans note ni classement.</p>
          <div className="ar-raccourcis ar-jeux-menu">
            {JEUX.map(({ id, titre: t, idee, Icone }) => (
              <button key={id} type="button" className="ar-raccourci" onClick={() => setJeu({ id, graine: nouvelleGraine() })}>
                <Icone className="size-6" aria-hidden="true" />
                <span>
                  <strong>{t}</strong>
                  <span>{idee}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <h3 className="ar-jeux-titre" tabIndex={-1} ref={titre}>
            {info.titre}
          </h3>
          <p className="ar-texte ar-jeux-idee">{info.idee}</p>
          {jeu.id === "ordre" && <Ordre key={jeu.graine} graine={jeu.graine} onNouvelle={nouvelle} />}
          {jeu.id === "grille" && <Grille key={jeu.graine} graine={jeu.graine} onNouvelle={nouvelle} />}
          {jeu.id === "lies" && <MotsLies key={jeu.graine} graine={jeu.graine} onNouvelle={nouvelle} />}
          {jeu.id === "ecrire" && <EcrireLie key={jeu.graine} graine={jeu.graine} onNouvelle={nouvelle} />}
          {jeu.id === "dictee" && <Dictee key={jeu.graine} graine={jeu.graine} onNouvelle={nouvelle} />}
        </>
      )}
    </section>
  );
}

/* ---------- Pièces communes ---------- */

type Props = { graine: number; onNouvelle: () => void };

/** Après un changement de question, le focus revient sur la carte (le bouton qu'on vient de toucher a disparu). */
function useFocusSur<T extends HTMLElement>(cle: unknown) {
  const ref = useRef<T>(null);
  const premier = useRef(true);
  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    ref.current?.focus();
  }, [cle]);
  return ref;
}

function Progression({ k, n }: { k: number; n: number }) {
  return (
    <>
      <p className="ar-jeux-compte">
        Question {Math.min(k + 1, n)} sur {n}
      </p>
      <div className="ar-lec-barre" aria-hidden="true">
        <i style={{ width: `${(k / n) * 100}%` }} />
      </div>
    </>
  );
}

function Bilan({ juste, total, texte, onNouvelle }: { juste: number; total: number; texte?: ReactNode; onNouvelle: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const p = juste / total;
  return (
    <div className="ar-jeux-bilan" tabIndex={-1} ref={ref}>
      <p className="ar-lec-bilan-score">
        <strong>{juste}</strong> / {total}
      </p>
      <p className="ar-jeux-bilan-mot">{p === 1 ? "Parfait, sans une erreur !" : p >= 0.6 ? "Très bien !" : "C'est en jouant qu'on apprend : encore une série ?"}</p>
      {texte}
      <div className="rg-actions">
        <button type="button" className="bouton bouton-principal" onClick={onNouvelle}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Nouvelle série
        </button>
      </div>
    </div>
  );
}

/** La zone annoncée aux lecteurs d'écran : toujours présente, son texte change. */
function Etat({ children, etat }: { children?: ReactNode; etat?: "juste" | "faux" }) {
  return (
    <div className="ar-jeux-etat" data-etat={etat} role="status" aria-live="polite">
      {children}
    </div>
  );
}

/* ---------- 1. L'ordre de l'alphabet ---------- */

function Ordre({ graine, onNouvelle }: Props) {
  const serie = useMemo(() => tirerOrdre(hasardDe(graine)), [graine]);
  const [placees, setPlacees] = useState<string[]>([]);
  const [erreurs, setErreurs] = useState(0);
  const [faux, setFaux] = useState<string | null>(null);
  const [message, setMessage] = useState("Touche la lettre qui vient en premier dans l'alphabet.");
  const fini = placees.length === serie.ordre.length;
  const dernier = placees.length ? nomDe(placees[placees.length - 1]) : null;

  const toucher = (id: string) => {
    if (fini) return;
    if (estLaSuivante(serie, placees.length, id)) {
      const n = [...placees, id];
      setPlacees(n);
      setFaux(null);
      setMessage(n.length === serie.ordre.length ? "Bravo, tout est dans l'ordre !" : `Juste : ${nomDe(id).nomLatin}. Cherche celle qui vient ensuite.`);
    } else {
      setErreurs((e) => e + 1);
      setFaux(id);
      setMessage(`Pas encore : ${nomDe(id).nomLatin} ne vient pas maintenant. ${dernier ? `Cherche celle qui vient juste après ${dernier.nomLatin}.` : "Cherche la première de la liste."}`);
    }
  };

  return (
    <div className="ar-lec-carte ar-jeux-carte">
      <p className="ar-lec-consigne">Du début de l&apos;alphabet à la fin, de droite à gauche.</p>
      <ol className="ar-jeux-rang" dir="rtl" aria-label="Lettres déjà placées">
        {serie.ordre.map((id, i) => (
          <li key={id} className="ar-jeux-place" data-plein={i < placees.length || undefined}>
            {i < placees.length && (
              <span lang="ar" aria-label={nomDe(id).nomLatin}>
                {nomDe(id).lettre}
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="ar-jeux-tuiles" dir="rtl">
        {serie.lettres
          .filter((l) => !placees.includes(l.id))
          .map((l) => (
            <button key={l.id} type="button" className="ar-jeux-tuile" lang="ar" data-etat={faux === l.id ? "faux" : undefined} aria-label={l.nomLatin} onClick={() => toucher(l.id)}>
              {l.lettre}
            </button>
          ))}
      </div>
      <Etat etat={fini ? "juste" : faux ? "faux" : undefined}>{message}</Etat>
      {fini && <Bilan juste={Math.max(0, serie.ordre.length - erreurs)} total={serie.ordre.length} texte={<p className="ar-texte">{erreurs ? `${erreurs} faux pas sur le chemin.` : "Aucun faux pas."}</p>} onNouvelle={onNouvelle} />}
    </div>
  );
}

/* ---------- 2. La grille de l'alphabet ---------- */

function Grille({ graine, onNouvelle }: Props) {
  const cases = useMemo(() => tirerGrille(hasardDe(graine)), [graine]);
  const vides = useMemo(() => cases.filter((c) => c.vide), [cases]);
  const [reponses, setReponses] = useState<Record<string, string>>({});
  const [actif, setActif] = useState<string | null>(vides[0]?.id ?? null);
  const [message, setMessage] = useState("Touche une case vide, puis choisis la lettre qui manque.");
  const [etat, setEtat] = useState<"juste" | "faux" | undefined>();
  const faites = Object.keys(reponses).length;
  const fini = faites === vides.length;
  const caseActive = cases.find((c) => c.id === actif);

  const choisir = (id: string) => {
    if (!caseActive) return;
    const juste = id === caseActive.id;
    const n = { ...reponses, [caseActive.id]: id };
    setReponses(n);
    setEtat(juste ? "juste" : "faux");
    const lettre = nomDe(caseActive.id);
    setMessage(juste ? `Juste : c'était ${lettre.nomLatin}.` : `Pas tout à fait : la case n° ${caseActive.rang + 1} est ${lettre.nomLatin}, pas ${nomDe(id).nomLatin}.`);
    const reste = vides.filter((c) => !(c.id in n));
    setActif((reste.find((c) => c.rang > caseActive.rang) ?? reste[0])?.id ?? null);
  };
  const justes = vides.filter((c) => reponses[c.id] === c.id).length;

  return (
    <div className="ar-lec-carte ar-jeux-carte">
      <p className="ar-lec-consigne">L&apos;alphabet se lit de droite à gauche, ligne après ligne.</p>
      <ol className="ar-jeux-grille" dir="rtl" aria-label="Les 28 lettres de l'alphabet">
        {cases.map((c) => {
          const rep = reponses[c.id];
          return (
            <li key={c.id} className="ar-jeux-case" data-vide={(c.vide && !rep) || undefined} data-actif={actif === c.id || undefined} data-etat={rep ? (rep === c.id ? "juste" : "faux") : undefined}>
              {!c.vide || rep ? (
                <span lang="ar" aria-label={`Case ${c.rang + 1} : ${c.id === "alif" ? "alif" : nomDe(c.id).nomLatin}`}>
                  {c.lettre}
                </span>
              ) : (
                <button type="button" lang="fr" className="ar-jeux-vide" aria-pressed={actif === c.id} aria-label={`Case vide n° ${c.rang + 1}`} onClick={() => setActif(c.id)}>
                  ?
                </button>
              )}
            </li>
          );
        })}
      </ol>
      {caseActive && !fini && (
        <div role="group" aria-label={`Quelle lettre manque dans la case n° ${caseActive.rang + 1} ?`}>
          <p className="ar-lec-consigne">Quelle lettre manque dans la case n° {caseActive.rang + 1} ?</p>
          <div className="ar-lec-options ar-jeux-options" dir="rtl">
            {caseActive.options.map((id) => (
              <button key={id} type="button" className="ar-lec-option ar-lec-option-arabe" lang="ar" aria-label={nomDe(id).nomLatin} onClick={() => choisir(id)}>
                {nomDe(id).lettre}
              </button>
            ))}
          </div>
        </div>
      )}
      <Etat etat={etat}>{message}</Etat>
      {fini && <Bilan juste={justes} total={vides.length} onNouvelle={onNouvelle} />}
    </div>
  );
}

/* ---------- 3. Lettres détachées, mot lié ---------- */

function MotsLies({ graine, onNouvelle }: Props) {
  const qs = useMemo(() => tirerMotsLies(hasardDe(graine)), [graine]);
  const [k, setK] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [justes, setJustes] = useState(0);
  const carte = useFocusSur<HTMLDivElement>(k);
  const q = qs[k];
  const fini = k >= qs.length;

  if (fini) return <Bilan juste={justes} total={qs.length} onNouvelle={onNouvelle} />;
  const repondre = (i: number) => {
    if (choix !== null) return;
    setChoix(i);
    if (i === q.juste) setJustes((x) => x + 1);
  };
  const noms = q.detachees.map((g) => ALPHABET.find((l) => l.lettre === g)?.nomLatin ?? g).join(", ");

  return (
    <div className="ar-lec-carte ar-jeux-carte" key={k} tabIndex={-1} ref={carte}>
      <Progression k={k} n={qs.length} />
      <p className="ar-lec-consigne">Quel mot s&apos;écrit avec ces lettres, une fois liées ?</p>
      <div className="ar-jeux-detachees" dir="rtl" role="img" aria-label={`Lettres détachées, dans l'ordre : ${noms}`}>
        {q.detachees.map((g, i) => (
          <span key={i} lang="ar" aria-hidden="true">
            {g}
          </span>
        ))}
      </div>
      <div className="ar-lec-options ar-jeux-options ar-jeux-options-mots" dir="rtl">
        {q.options.map((o, i) => (
          <button
            key={o}
            type="button"
            className="ar-lec-option ar-lec-option-arabe"
            lang="ar"
            disabled={choix !== null}
            data-etat={choix === null ? undefined : i === q.juste ? "juste" : i === choix ? "faux" : undefined}
            onClick={() => repondre(i)}
          >
            {o}
          </button>
        ))}
      </div>
      <Etat etat={choix === null ? undefined : choix === q.juste ? "juste" : "faux"}>
        {choix !== null && (
          <>
            {choix === q.juste ? "Bravo !" : "Pas celui-là. C'était :"} <span lang="ar">{q.mot.ar}</span> ({translitMot(q.mot.ar, { pause: true })}) : « {q.mot.fr} ».
          </>
        )}
      </Etat>
      {choix !== null && (
        <button
          type="button"
          className="bouton bouton-principal"
          onClick={() => {
            setK((x) => x + 1);
            setChoix(null);
          }}
        >
          {k + 1 >= qs.length ? "Voir mon résultat" : "Question suivante"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/* ---------- 4. Écrire lié ---------- */

function EcrireLie({ graine, onNouvelle }: Props) {
  const qs = useMemo(() => tirerMotsAEcrire(hasardDe(graine)), [graine]);
  const [k, setK] = useState(0);
  const [prises, setPrises] = useState<number[]>([]);
  const [fautes, setFautes] = useState(0);
  const [faux, setFaux] = useState<number | null>(null);
  const [justes, setJustes] = useState(0);
  const [message, setMessage] = useState("Touche la première lettre du mot.");
  const carte = useFocusSur<HTMLDivElement>(k);
  const q = qs[k];
  const fini = k >= qs.length;

  if (fini) return <Bilan juste={justes} total={qs.length} texte={<p className="ar-texte">Un mot compte quand il est écrit sans faux pas.</p>} onNouvelle={onNouvelle} />;
  const total = lettresDuMot(q.mot.ar).length;
  const termine = prises.length === total;

  const toucher = (id: number, lettre: string) => {
    if (termine) return;
    if (estLaLettre(q.mot.ar, prises.length, lettre)) {
      const n = [...prises, id];
      setPrises(n);
      setFaux(null);
      if (n.length === total) {
        if (!fautes) setJustes((x) => x + 1);
        setMessage(`Bravo ! Le mot est écrit : ${q.mot.ar} (${translitMot(q.mot.ar, { pause: true })}) : « ${q.mot.fr} ».`);
      } else setMessage(`Juste. ${n.length} lettre${n.length > 1 ? "s" : ""} sur ${total}. Cherche la suivante.`);
    } else {
      setFautes((x) => x + 1);
      setFaux(id);
      setMessage("Ce n'est pas la bonne lettre : écoute le mot ou regarde ce qui est déjà écrit, et essaie une autre lettre.");
    }
  };
  const suivant = () => {
    setK((x) => x + 1);
    setPrises([]);
    setFautes(0);
    setFaux(null);
    setMessage("Touche la première lettre du mot.");
  };

  return (
    <div className="ar-lec-carte ar-jeux-carte" key={k} tabIndex={-1} ref={carte}>
      <Progression k={k} n={qs.length} />
      <p className="ar-lec-consigne">
        Écris le mot « {q.mot.fr} » : touche ses lettres dans l&apos;ordre, de droite à gauche.
      </p>
      <Ecouter texte={q.mot.ar} libelle="Écouter le mot" />
      <p className="ar-jeux-mot" lang="ar" dir="rtl" data-fini={termine || undefined} aria-label={prises.length ? `Mot en cours : ${prefixeLie(q.mot.ar, prises.length).replace("ـ", "")}` : "Le mot est encore vide"}>
        {prises.length ? prefixeLie(q.mot.ar, prises.length) : <span className="ar-jeux-mot-vide" aria-hidden="true">···</span>}
      </p>
      <div className="ar-jeux-tuiles" dir="rtl">
        {q.tuiles
          .filter((t) => !prises.includes(t.id))
          .map((t) => (
            <button key={t.id} type="button" className="ar-jeux-tuile" lang="ar" data-etat={faux === t.id ? "faux" : undefined} aria-label={ALPHABET.find((l) => l.lettre === t.lettre)?.nomLatin} onClick={() => toucher(t.id, t.lettre)}>
              {t.lettre}
            </button>
          ))}
      </div>
      <Etat etat={termine ? "juste" : faux !== null ? "faux" : undefined}>{message}</Etat>
      {termine && (
        <button type="button" className="bouton bouton-principal" onClick={suivant}>
          {k + 1 >= qs.length ? "Voir mon résultat" : "Mot suivant"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/* ---------- 5. Dictée de lettres et de syllabes ---------- */

function Dictee({ graine, onNouvelle }: Props) {
  const voixArabe = useVoixArabe();
  const voix = voixDisponible() && voixArabe;
  const qs = useMemo(() => tirerDictee(hasardDe(graine)), [graine]);
  const [k, setK] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [justes, setJustes] = useState(0);
  const carte = useFocusSur<HTMLDivElement>(k);
  const q = qs[k];

  useEffect(() => () => taire(), []);
  useEffect(() => {
    if (voix && q && choix === null) ecouter(q.ar);
  }, [voix, q, choix]);

  if (k >= qs.length) return <Bilan juste={justes} total={qs.length} onNouvelle={onNouvelle} />;
  const repondre = (ar: string) => {
    if (choix !== null) return;
    setChoix(ar);
    if (ar === q.ar) setJustes((x) => x + 1);
    ecouter(q.ar);
  };

  return (
    <div className="ar-lec-carte ar-jeux-carte" key={k} tabIndex={-1} ref={carte}>
      <SansVoixArabe />
      <Progression k={k} n={qs.length} />
      {voix ? (
        <>
          <p className="ar-lec-consigne">Écoute, puis touche la lettre ou la syllabe que tu entends.</p>
          <button type="button" className="bouton ar-jeux-reecouter" onClick={() => ecouter(q.ar)}>
            <Volume2 className="size-5" aria-hidden="true" />
            Réécouter
          </button>
        </>
      ) : (
        <p className="ar-lec-consigne">
          Sans voix arabe, on lit au lieu d&apos;écouter : touche ce qui se lit « <strong>{q.tr}</strong> ».
        </p>
      )}
      <div className="ar-lec-options ar-jeux-options" dir="rtl">
        {q.options.map((o) => (
          <button
            key={o.ar}
            type="button"
            className="ar-lec-option ar-lec-option-arabe"
            lang="ar"
            disabled={choix !== null}
            data-etat={choix === null ? undefined : o.ar === q.ar ? "juste" : o.ar === choix ? "faux" : undefined}
            onClick={() => repondre(o.ar)}
          >
            {o.ar}
          </button>
        ))}
      </div>
      <Etat etat={choix === null ? undefined : choix === q.ar ? "juste" : "faux"}>
        {choix !== null && (
          <>
            {choix === q.ar ? "Bravo !" : "C'était :"} <span lang="ar">{q.ar}</span> « {q.tr} ».
          </>
        )}
      </Etat>
      {choix !== null && (
        <button
          type="button"
          className="bouton bouton-principal"
          onClick={() => {
            setK((x) => x + 1);
            setChoix(null);
          }}
        >
          {k + 1 >= qs.length ? "Voir mon résultat" : "Question suivante"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
