"use client";

import { Check, RotateCcw, Volume2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { carteLettre, type Exemple, formes, type IdLettre, type Lettre, lettreDe, LETTRES, PAIRES, type Paire } from "@/lib/langues/arabe/alphabet";
import { parler } from "@/lib/langues/voix";
import { noter } from "../donnees";
import { useVoixArabe } from "./outils";

/*
 * Le quiz de l'alphabet : reconnaître une lettre à son nom, à son dessin au début, au milieu ou à la fin
 * d'un mot, lire une syllabe vocalisée, trouver la première lettre d'un mot, distinguer à l'oreille les
 * lettres qui se ressemblent. Chaque réponse fait avancer la mémoire de la lettre (révisions espacées).
 */

type Question =
  | { type: "nom"; lettre: Lettre; choix: string[]; bonne: string }
  | { type: "son"; lettre: Lettre; choix: IdLettre[] }
  | { type: "forme"; lettre: Lettre; position: "debut" | "milieu" | "fin"; choix: IdLettre[] }
  | { type: "lecture"; lettre: Lettre; syllabe: string; choix: string[]; bonne: string }
  | { type: "initiale"; lettre: Lettre; mot: Exemple; choix: IdLettre[] }
  | { type: "paire"; paire: Paire; dit: 0 | 1 };

const melanger = <T,>(t: T[]) => {
  const c = [...t];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
};

/** Trois autres lettres, de préférence celles qu'on confond avec elle. */
function voisines(l: Lettre, n = 3): IdLettre[] {
  const proches = (l.confusions ?? []).filter((id) => id !== l.id);
  const autres = melanger(LETTRES.filter((x) => x.id !== l.id && !proches.includes(x.id)).map((x) => x.id));
  return [...proches, ...autres].slice(0, n);
}

const consonne = (l: Lettre) => l.translit.split(" ")[0];
const POSITIONS = ["debut", "milieu", "fin"] as const;
const NOMS_POSITIONS = { debut: "au début d'un mot", milieu: "au milieu d'un mot", fin: "à la fin d'un mot" };

function composer(ids: IdLettre[], longueur: number, avecSon: boolean, pairesSeules: boolean): Question[] {
  const lettres = ids.map((id) => lettreDe(id)!).filter(Boolean);
  if (pairesSeules) {
    return melanger(PAIRES)
      .slice(0, longueur)
      .map((paire) => ({ type: "paire" as const, paire, dit: (Math.random() < 0.5 ? 0 : 1) as 0 | 1 }));
  }
  const types: Question["type"][] = avecSon ? ["nom", "son", "forme", "lecture", "initiale"] : ["nom", "forme", "lecture", "initiale"];
  const sortie: Question[] = [];
  let k = 0;
  while (sortie.length < longueur && lettres.length) {
    const l = lettres[k % lettres.length];
    const type = types[(k + Math.floor(k / lettres.length)) % types.length];
    k++;
    if (type === "nom") {
      const bonne = `${l.nomLatin} (${l.translit})`;
      const choix = melanger([bonne, ...voisines(l).map((id) => `${lettreDe(id)!.nomLatin} (${lettreDe(id)!.translit})`)]);
      sortie.push({ type, lettre: l, choix, bonne });
    } else if (type === "son") {
      sortie.push({ type, lettre: l, choix: melanger([l.id, ...voisines(l)]) });
    } else if (type === "forme") {
      // Les lettres qui ne se lient pas à la suivante (et la hamza) n'ont pas de forme « début » distincte.
      const possibles = l.id === "hamza" ? ["fin" as const] : l.lieeApres ? POSITIONS : (["milieu", "fin"] as const);
      const position = possibles[Math.floor(Math.random() * possibles.length)];
      sortie.push({ type, lettre: l, position, choix: melanger([l.id, ...voisines(l)]) });
    } else if (type === "lecture") {
      if (l.id === "alif" || l.id === "hamza") {
        k++;
        continue;
      }
      const c = consonne(l);
      const lectures: [string, string][] = [
        [`${l.lettre}َ`, `${c}a`],
        [`${l.lettre}ِ`, `${c}i`],
        [`${l.lettre}ُ`, `${c}u`],
        [`${l.lettre}َا`, `${c}ā`],
      ];
      const [syllabe, bonne] = lectures[Math.floor(Math.random() * lectures.length)];
      const choix = melanger([...new Set([bonne, ...lectures.map((x) => x[1])])]);
      sortie.push({ type, lettre: l, syllabe, choix, bonne });
    } else {
      sortie.push({ type: "initiale", lettre: l, mot: l.exemples[0], choix: melanger([l.id, ...voisines(l)]) });
    }
  }
  return melanger(sortie);
}

/** La lettre dont la question fait avancer la mémoire. */
function lettreDeQuestion(q: Question): IdLettre {
  if (q.type === "paire") return q.paire.lettres[q.dit];
  return q.lettre.id;
}

export function QuizAlphabet({ lettres, longueur = 12, paires = false, onFin }: { lettres: IdLettre[]; longueur?: number; paires?: boolean; onFin?: (score: number, total: number) => void }) {
  const voix = useVoixArabe();
  const [essai, setEssai] = useState(0);
  // « essai » change à chaque partie recommencée : un nouveau tirage.
  const questions = useMemo(() => {
    void essai;
    return composer(lettres, longueur, voix, paires && voix);
  }, [lettres, longueur, voix, paires, essai]);
  const [i, setI] = useState(0);
  const [reponse, setReponse] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = questions[i];

  const ecouter = useCallback(() => {
    if (!q) return;
    if (q.type === "son") void parler(q.lettre.nom, 0.8, "ar");
    if (q.type === "paire") void parler(q.paire.mots[q.dit].ar, 0.75, "ar", { translit: q.paire.mots[q.dit].translit });
  }, [q]);
  // Une question d'écoute se fait entendre d'elle-même.
  useEffect(() => {
    if (q && (q.type === "son" || q.type === "paire") && reponse === null) {
      const t = setTimeout(ecouter, 350);
      return () => clearTimeout(t);
    }
  }, [q, reponse, ecouter]);

  if (!questions.length) return <p className="lg-vide">Pas de question possible avec ces lettres.</p>;

  if (!q) {
    return (
      <div className="ar-quiz-fin">
        <p className="ar-quiz-score">
          {score} / {questions.length}
        </p>
        <p>{score === questions.length ? "Parfait : tes yeux et tes oreilles ne se trompent plus." : score >= questions.length * 0.7 ? "Très bien ! Les lettres manquées reviendront bientôt dans tes révisions." : "Continue : chaque erreur fait revenir la lettre plus tôt."}</p>
        <button
          type="button"
          className="bouton bouton-principal"
          onClick={() => {
            setEssai((n) => n + 1);
            setI(0);
            setScore(0);
            setReponse(null);
          }}
        >
          <RotateCcw className="size-5" aria-hidden="true" />
          Encore une série
        </button>
      </div>
    );
  }

  const bonneReponse = q.type === "nom" || q.type === "lecture" ? q.bonne : q.type === "paire" ? String(q.dit) : q.lettre.id;
  const repondre = (r: string) => {
    if (reponse !== null) return;
    const juste = r === bonneReponse;
    setReponse(r);
    if (juste) setScore((s) => s + 1);
    noter(carteLettre(lettreDeQuestion(q)), juste ? 3 : 1);
  };
  const suivante = () => {
    setReponse(null);
    setI((n) => n + 1);
    if (i + 1 >= questions.length) onFin?.(score, questions.length);
  };

  const etat = (r: string) => (reponse === null ? undefined : r === bonneReponse ? "juste" : r === reponse ? "faux" : undefined);

  return (
    <div className="ar-quiz">
      <div className="ar-quiz-avance" aria-hidden="true">
        <span style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      <p className="ar-quiz-compteur">
        Question {i + 1} sur {questions.length}
      </p>

      {q.type === "nom" && (
        <>
          <p className="ar-quiz-consigne">Comment s&apos;appelle cette lettre ?</p>
          <p className="ar-quiz-glyphe" lang="ar">
            {q.lettre.lettre}
          </p>
        </>
      )}
      {q.type === "son" && (
        <>
          <p className="ar-quiz-consigne">Quelle lettre entends-tu ?</p>
          <button type="button" className="ar-quiz-ecoute" onClick={ecouter}>
            <Volume2 className="size-8" aria-hidden="true" />
            <span>Réécouter</span>
          </button>
        </>
      )}
      {q.type === "forme" && (
        <>
          <p className="ar-quiz-consigne">Cette forme, {NOMS_POSITIONS[q.position]}, est celle de quelle lettre ?</p>
          <p className="ar-quiz-glyphe" lang="ar">
            {formes(q.lettre)[q.position]}
          </p>
        </>
      )}
      {q.type === "lecture" && (
        <>
          <p className="ar-quiz-consigne">Comment se lit cette syllabe ?</p>
          <p className="ar-quiz-glyphe" lang="ar">
            {q.syllabe}
          </p>
        </>
      )}
      {q.type === "initiale" && (
        <>
          <p className="ar-quiz-consigne">
            Par quelle lettre commence « {q.mot.fr} » ? (Le mot se lit de droite à gauche.)
          </p>
          <p className="ar-quiz-mot" lang="ar" dir="rtl">
            {q.mot.ar}
          </p>
        </>
      )}
      {q.type === "paire" && (
        <>
          <p className="ar-quiz-consigne">Lequel de ces deux mots entends-tu ?</p>
          <button type="button" className="ar-quiz-ecoute" onClick={ecouter}>
            <Volume2 className="size-8" aria-hidden="true" />
            <span>Réécouter</span>
          </button>
        </>
      )}

      <div className="ar-quiz-choix" data-glyphes={q.type === "son" || q.type === "forme" || q.type === "initiale" || undefined}>
        {q.type === "nom" || q.type === "lecture"
          ? q.choix.map((c) => (
              <button key={c} type="button" className="ar-choix" data-etat={etat(c)} disabled={reponse !== null} onClick={() => repondre(c)}>
                {c}
              </button>
            ))
          : q.type === "paire"
            ? q.paire.mots.map((m, k) => (
                <button key={m.ar} type="button" className="ar-choix ar-choix-mot" data-etat={etat(String(k))} disabled={reponse !== null} onClick={() => repondre(String(k))}>
                  <span lang="ar" dir="rtl" className="ar-glyphe-moyen">
                    {m.ar}
                  </span>
                  <span>
                    {m.translit}, {m.fr}
                  </span>
                </button>
              ))
            : q.choix.map((id) => (
                <button key={id} type="button" className="ar-choix ar-choix-lettre" data-etat={etat(id)} disabled={reponse !== null} onClick={() => repondre(id)} aria-label={lettreDe(id)!.nomLatin}>
                  <span lang="ar">{lettreDe(id)!.lettre}</span>
                </button>
              ))}
      </div>

      {reponse !== null && (
        <div className="ar-quiz-retour" role="status" data-juste={reponse === bonneReponse || undefined}>
          <p className="flex items-center gap-2 font-semibold">
            {reponse === bonneReponse ? <Check className="size-5" aria-hidden="true" /> : <X className="size-5" aria-hidden="true" />}
            {reponse === bonneReponse ? "Juste !" : "Pas tout à fait."}
          </p>
          <p>
            {q.type === "paire" ? (
              q.paire.astuce
            ) : (
              <>
                <span lang="ar" className="ar-glyphe-petit">
                  {q.lettre.lettre}
                </span>{" "}
                {q.lettre.nomLatin} ({q.lettre.translit}) : {q.lettre.commeEn}
              </>
            )}
          </p>
          <button type="button" className="bouton bouton-principal" onClick={suivante} autoFocus>
            Continuer
          </button>
        </div>
      )}
    </div>
  );
}
