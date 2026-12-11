"use client";

import { useId, useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { BlocsValeurs, ExerciceValeurs, ExercicesValeurs, ModeleIntSaisi } from "@/lib/logique-formelle/contenu/types-valeurs";
import type { Exercice } from "@/lib/logique-formelle/contenu/types";
import type { Verdict } from "@/lib/logique-formelle/exercices/corriger";
import {
  corrigerConsequenceN,
  corrigerFloue,
  corrigerForce,
  corrigerProuvableInt,
  corrigerTableN,
  corrigerTautologieN,
  corrigerValeurN,
  etapesFloue,
  etapesN,
  expliquerForce,
  expliquerValeurN,
  lireFormule,
  matriceDe,
  nombreEnTexte,
  NOMS_TNORMES,
  regleConnecteur,
  solutionProuvableInt,
  tableAttendueN,
  texteDegre,
  versModeleInt,
} from "@/lib/logique-formelle/exercices/valeurs";
import type { ModeleKripke } from "@/lib/logique-formelle/exercices/kripke";
import { variables } from "@/lib/logique-formelle/semantique/classique";
import { TNORMES, type TNorme, valeurFloueTexte } from "@/lib/logique-formelle/semantique/floue";
import { fermetureOrdre, force, type ModeleIntuitionniste, verifierMonotonie } from "@/lib/logique-formelle/semantique/intuitionniste";
import { type Matrice, tableConnecteur, tableMatrice, valeurMatrice, type ValuationMatrice, valuationsMatrice } from "@/lib/logique-formelle/semantique/matrices";
import { f as lire } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { Formule as FormuleAST } from "@/lib/logique-formelle/syntaxe/ast";
import { ecrire } from "@/lib/logique-formelle/syntaxe/ecrire";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { atomes, comparerNoms } from "@/lib/logique-formelle/syntaxe/outils";
import { BoutonVerifier, Boutons } from "./Commandes";
import { Formule } from "./Formule";
import { KripkeVue } from "./Kripke";
import { TexteSur } from "./Texte";

/*
 * Les réponses aux exercices des logiques à plusieurs valeurs, floue et intuitionniste, et les blocs de cours de la
 * famille : TableNVue, MatriceVue, FloueVue, KripkeIntVue. Les styles sont dans valeurs.css.
 */

type Props<T extends ExercicesValeurs["type"]> = { e: Extract<ExerciceValeurs, { type: T }>; l: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean };

/* ====================================================================================================
 * Petites pièces
 * ==================================================================================================== */

/** Une valeur d'une matrice : désignée (pleine, trait continu) ou non (creuse, trait pointillé). */
function ValeurN({ v, M }: { v: string; M: Matrice }) {
  const des = M.designees.includes(v);
  return (
    <span className="lf-vn" data-des={des ? "oui" : "non"}>
      {v}
      {des && <span className="lf-visuellement-cache"> (désignée)</span>}
    </span>
  );
}

function LegendeMatrice({ M }: { M: Matrice }) {
  return (
    <p className="lf-legende">
      {M.nom}. Valeurs, de la plus haute à la plus basse : {M.valeurs.join(", ")}. {M.designees.length === 1 ? "Valeur désignée" : "Valeurs désignées"} (cadre plein) : {M.designees.join(", ")}.
    </p>
  );
}

/** Choisit une valeur par variable en touchant : chaque touche passe à la valeur suivante. */
function ChoixValuation({ vars, M, v, onChange, desactive, l }: { vars: string[]; M: Matrice; v: ValuationMatrice; onChange: (v: ValuationMatrice) => void; desactive?: boolean; l: LangageId }) {
  return (
    <div className="lf-interrupteurs" role="group" aria-label="La valeur de chaque variable">
      {vars.map((x) => (
        <button
          key={x}
          type="button"
          className="lf-interrupteur lf-interrupteur-n"
          disabled={desactive}
          aria-label={`${x} vaut ${v[x]}. Touche pour passer à la valeur suivante.`}
          onClick={() => onChange({ ...v, [x]: M.valeurs[(M.valeurs.indexOf(v[x]) + 1) % M.valeurs.length] })}
        >
          <Formule f={x} l={l} />
          <ValeurN v={v[x]} M={M} />
        </button>
      ))}
    </div>
  );
}

const valuationInitiale = (vars: string[], M: Matrice): ValuationMatrice => Object.fromEntries(vars.map((x) => [x, M.valeurs[0]]));

function Lignes({ lignes }: { lignes: string[] }) {
  return (
    <ul className="lf-pourquoi">
      {lignes.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

/* ====================================================================================================
 * Blocs de cours
 * ==================================================================================================== */

/** Une table de vérité à plusieurs valeurs, qu'on explore une ligne à la fois. */
export function TableNVue({ matrice, f, l = "prop", colonnes = "toutes", legende }: Omit<Extract<BlocsValeurs, { b: "table-n" }>, "b">) {
  const M = useMemo(() => matriceDe(matrice), [matrice]);
  const table = useMemo(
    () =>
      tableMatrice(
        f.map((x) => lire(x, l)),
        M,
        colonnes,
      ),
    [f, l, M, colonnes],
  );
  const [active, setActive] = useState<number | null>(null);
  const nv = table.variables.length;
  const finales = new Set(f.map((x) => ecrire(lire(x, l))));
  return (
    <figure>
      <div className="lf-table-cadre">
        <table className="lf-table">
          <caption className="lf-visuellement-cache">Table de vérité dans {M.nom}</caption>
          <thead>
            <tr>
              {table.colonnes.map((c, j) => (
                <th key={j} scope="col" className={`${j === nv ? "lf-sep" : ""} ${finales.has(ecrire(c)) ? "est-finale" : ""}`}>
                  <Formule f={c} l={l} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.lignes.map((ligne, i) => (
              <tr key={i} className={active === i ? "est-active" : ""} onClick={() => setActive(active === i ? null : i)}>
                {ligne.valeurs.map((v, j) => (
                  <td key={j} className={`${j === nv ? "lf-sep" : ""} ${finales.has(ecrire(table.colonnes[j])) ? "est-finale" : ""}`}>
                    <ValeurN v={v} M={M} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <LegendeMatrice M={M} />
      {legende && <figcaption className="lf-legende"><TexteSur t={legende} l={l} /></figcaption>}
    </figure>
  );
}

const SYMBOLES_OP = { et: "∧", ou: "∨", imp: "→", eq: "↔" } as const;
const NOMS_OP = { et: "la conjonction", ou: "la disjonction", imp: "l'implication", eq: "le biconditionnel" } as const;

/** La table d'un connecteur d'une matrice, en grille : la ligne est le premier argument, la colonne le second. */
export function MatriceVue({ matrice, operateurs = ["et", "ou", "imp", "eq"], legende }: Omit<Extract<BlocsValeurs, { b: "matrice" }>, "b">) {
  const M = useMemo(() => matriceDe(matrice), [matrice]);
  const [op, setOp] = useState(operateurs[0]);
  const [choix, setChoix] = useState<[string, string] | null>(null);
  const grille = useMemo(() => tableConnecteur(M, op), [M, op]);
  return (
    <figure className="lf-matrice">
      {operateurs.length > 1 && (
        <div className="lf-segments" role="radiogroup" aria-label="Le connecteur">
          {operateurs.map((o) => (
            <button key={o} type="button" role="radio" aria-checked={o === op} className="lf-segment" onClick={() => setOp(o)}>
              {SYMBOLES_OP[o]}
            </button>
          ))}
        </div>
      )}
      <div className="lf-table-cadre">
        <table className="lf-table lf-grille-matrice" aria-label={`Table de ${NOMS_OP[op]} dans ${M.nom} : la ligne est le premier argument, la colonne le second`}>
          <thead>
            <tr>
              <th scope="col">
                <span aria-hidden="true">a {SYMBOLES_OP[op]} b</span>
              </th>
              {M.valeurs.map((b) => (
                <th key={b} scope="col">
                  <span className="lf-visuellement-cache">b = </span>
                  <ValeurN v={b} M={M} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {M.valeurs.map((a, i) => (
              <tr key={a} style={{ cursor: "default" }}>
                <th scope="row">
                  <span className="lf-visuellement-cache">a = </span>
                  <ValeurN v={a} M={M} />
                </th>
                {M.valeurs.map((b, j) => (
                  <td key={b}>
                    <button
                      type="button"
                      className={`lf-case lf-case-n ${choix && choix[0] === a && choix[1] === b ? "est-choisie" : ""}`}
                      data-des={M.designees.includes(grille[i][j]) ? "oui" : "non"}
                      aria-label={`${a} ${SYMBOLES_OP[op]} ${b} vaut ${grille[i][j]}`}
                      onClick={() => setChoix([a, b])}
                    >
                      {grille[i][j]}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="lf-legende" aria-live="polite">
        {choix
          ? `${choix[0]} ${SYMBOLES_OP[op]} ${choix[1]} = ${grille[M.valeurs.indexOf(choix[0])][M.valeurs.indexOf(choix[1])]}. ${regleConnecteur(M, op).replace(/^./, (c) => c.toUpperCase())}.`
          : "Touche une case pour lire le calcul. La ligne donne le premier argument, la colonne le second."}
      </p>
      <p className="lf-legende">
        Négation : {M.valeurs.map((a) => `¬${a} = ${M.non(a)}`).join(" ; ")}.
      </p>
      <LegendeMatrice M={M} />
      {legende && <figcaption className="lf-legende"><TexteSur t={legende} l="prop" /></figcaption>}
    </figure>
  );
}

const arrondi = (x: number) => Math.round(x * 100) / 100;

/** Des curseurs pour les variables ; la valeur de la formule pour chaque t-norme, en direct. */
export function FloueVue({ formule, variables: depart, l = "floue", legende }: Omit<Extract<BlocsValeurs, { b: "floue" }>, "b">) {
  const phi = useMemo(() => lire(formule, l), [formule, l]);
  const vars = useMemo(() => variables(phi), [phi]);
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(vars.map((x) => [x, depart?.[x] ?? 0.5])));
  const [t, setT] = useState<TNorme>("lukasiewicz");
  const identifiant = useId();
  const valeur = (n: TNorme) => {
    try {
      return texteDegre(valeurFloueTexte(phi, v, n));
    } catch {
      return "—";
    }
  };
  let etapes: string[] = [];
  try {
    etapes = etapesFloue(phi, v, t);
  } catch {
    etapes = [];
  }
  return (
    <div className="lf-evaluateur lf-floue">
      <p className="lf-formule-bloc">
        <Formule f={phi} l={l} />
      </p>
      <div className="lf-curseurs">
        {vars.map((x) => (
          <label key={x} className="lf-curseur" htmlFor={`${identifiant}-${x}`}>
            <span className="lf-curseur-nom">
              <Formule f={x} l={l} /> = <strong>{nombreEnTexte(v[x])}</strong>
            </span>
            <input
              id={`${identifiant}-${x}`}
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={v[x]}
              aria-valuetext={`${nombreEnTexte(v[x])}`}
              onChange={(ev) => setV({ ...v, [x]: arrondi(Number(ev.target.value)) })}
            />
          </label>
        ))}
      </div>
      <div className="lf-segments lf-tnormes" role="radiogroup" aria-label="La t-norme">
        {TNORMES.map((n) => (
          <button key={n} type="button" role="radio" aria-checked={n === t} className="lf-segment lf-segment-large" onClick={() => setT(n)}>
            <span>{NOMS_TNORMES[n]}</span>
            <strong>{valeur(n)}</strong>
          </button>
        ))}
      </div>
      <div className="lf-evaluation" aria-live="polite">
        <p className="lf-legende">Le calcul dans la logique de {NOMS_TNORMES[t]} :</p>
        <Lignes lignes={etapes} />
      </div>
      {legende && <p className="lf-legende"><TexteSur t={legende} l={l} /></p>}
    </div>
  );
}

/** Un modèle de Kripke intuitionniste, dessiné avec l'ordre sans ses boucles réflexives. */
export function versKripke(m: ModeleIntSaisi | ModeleIntuitionniste): ModeleKripke {
  return { mondes: m.mondes, relations: { "": m.ordre.filter(([a, b]) => a !== b) }, valuation: m.valuation };
}

function mondesForcant(M: ModeleIntuitionniste, phi: FormuleAST): Set<string> | null {
  try {
    return new Set(M.mondes.filter((w) => force(M, w, phi)));
  } catch {
    return null;
  }
}

/** Un modèle intuitionniste et des formules : on en choisit une, on touche un monde, on voit pourquoi elle y est forcée ou non. */
export function KripkeIntVue({ modele, formules, l = "prop", titre, legende }: Omit<Extract<BlocsValeurs, { b: "kripke-int" }>, "b">) {
  const M = useMemo(() => versModeleInt(modele), [modele]);
  const dessin = useMemo(() => versKripke(modele), [modele]);
  const [choisie, setChoisie] = useState(0);
  const [monde, setMonde] = useState<string | null>(null);
  const phi = useMemo(() => lire(formules[choisie] ?? "⊤", l), [formules, choisie, l]);
  const forcent = useMemo(() => mondesForcant(M, phi), [M, phi]);
  const pourquoi = useMemo(() => (monde ? expliquerForce(M, monde, phi) : []), [M, monde, phi]);
  return (
    <div className="lf-evaluateur-po">
      <KripkeVue modele={dessin} choisi={monde} vraieEn={forcent} onChoisir={setMonde} titre={titre} />
      <p className="lf-legende">Une flèche va d&apos;un monde à un monde qui le prolonge ; les boucles et les flèches déduites par transitivité ne sont pas dessinées.</p>
      {formules.length > 0 && (
        <div className="lf-choix-formules" role="radiogroup" aria-label="La formule à évaluer">
          {formules.map((f, i) => (
            <button key={i} type="button" role="radio" aria-checked={i === choisie} className="lf-choix-formule" onClick={() => setChoisie(i)}>
              <Formule f={f} l={l} />
            </button>
          ))}
        </div>
      )}
      {forcent && (
        <div className="lf-evaluation" aria-live="polite">
          <ul className="lf-corps-valeurs" aria-label="Les mondes qui forcent la formule">
            {M.mondes.map((w) => (
              <li key={w}>
                <span>{w}</span>
                <span className="lf-vn" data-des={forcent.has(w) ? "oui" : "non"}>
                  {forcent.has(w) ? "forcée" : "non forcée"}
                </span>
              </li>
            ))}
          </ul>
          {monde ? <Lignes lignes={pourquoi} /> : <p className="lf-legende">Touche un monde pour savoir pourquoi la formule y est forcée ou non.</p>}
        </div>
      )}
      {legende && <p className="lf-legende"><TexteSur t={legende} l={l} /></p>}
    </div>
  );
}

/* ====================================================================================================
 * Réponses aux exercices
 * ==================================================================================================== */

/** table-n — « Compléter la table à plusieurs valeurs » */
export function ReponseTableN({ e, l, onVerdict, verrouille }: Props<"table-n">) {
  const M = useMemo(() => matriceDe(e.matrice), [e.matrice]);
  const t = useMemo(() => tableAttendueN({ ...e, l }), [e, l]);
  const nv = t.variables.length;
  const [cases, setCases] = useState<(string | null)[][]>(() => t.lignes.map(() => t.colonnes.slice(nv).map(() => null)));
  const [erreurs, setErreurs] = useState<boolean[][] | null>(null);
  const suivante = (x: string | null) => (x === null ? M.valeurs[0] : M.valeurs[(M.valeurs.indexOf(x) + 1) % M.valeurs.length]);
  const avancer = (i: number, j: number) => {
    if (verrouille) return;
    setErreurs(null);
    setCases(cases.map((ligne, a) => ligne.map((x, b) => (a === i && b === j ? suivante(x) : x))));
  };
  const complete = cases.every((ligne) => ligne.every((x) => x !== null));
  return (
    <>
      <p className="lf-legende">Touche une case : elle prend la première valeur ({M.valeurs[0]}), puis à chaque touche la suivante ({M.valeurs.join(" → ")}, puis on recommence).</p>
      <div className="lf-table-cadre">
        <table className="lf-table">
          <caption className="lf-visuellement-cache">Table à compléter dans {M.nom}</caption>
          <thead>
            <tr>
              {t.colonnes.map((c, j) => (
                <th key={j} scope="col" className={j === nv ? "lf-sep" : ""}>
                  <Formule f={c} l={l} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.lignes.map((ligne, i) => (
              <tr key={i} style={{ cursor: "default" }}>
                {ligne.valeurs.slice(0, nv).map((v, j) => (
                  <td key={j}>
                    <ValeurN v={v} M={M} />
                  </td>
                ))}
                {cases[i].map((x, j) => (
                  <td key={j} className={j === 0 ? "lf-sep" : ""}>
                    <button
                      type="button"
                      className={`lf-case lf-case-n ${erreurs?.[i]?.[j] ? "est-fausse" : ""}`}
                      data-des={x === null ? undefined : M.designees.includes(x) ? "oui" : "non"}
                      disabled={verrouille && !erreurs}
                      onClick={() => avancer(i, j)}
                      aria-label={`Ligne ${i + 1}, ${ecrire(t.colonnes[nv + j])} : ${x === null ? "vide" : x}${erreurs?.[i]?.[j] ? ", faux" : ""}. Touche pour passer à la valeur suivante.`}
                    >
                      {x ?? ""}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <LegendeMatrice M={M} />
      {!verrouille && (
        <BoutonVerifier
          desactive={!complete}
          onClick={() => {
            const r = corrigerTableN({ ...e, l }, cases);
            setErreurs(r.erreurs);
            onVerdict(r.verdict);
          }}
        />
      )}
    </>
  );
}

/** valeur-n — « Quelle valeur prend la formule ? » */
export function ReponseValeurN({ e, l, onVerdict, verrouille }: Props<"valeur-n">) {
  const M = useMemo(() => matriceDe(e.matrice), [e.matrice]);
  const vars = Object.keys(e.valuation).sort(comparerNoms);
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={e.formule} l={l} />
      </p>
      <p className="lf-p">
        Dans {M.nom}, avec{" "}
        {vars.map((x, i) => (
          <span key={x}>
            {i > 0 && ", "}
            <Formule f={x} l={l} /> = {e.valuation[x]}
          </span>
        ))}
        , quelle valeur prend la formule ?
      </p>
      <Boutons verrouille={verrouille} choix={M.valeurs.map((v) => ({ t: v, f: () => onVerdict(corrigerValeurN({ ...e, l }, v)) }))} />
      <LegendeMatrice M={M} />
    </>
  );
}

/** Les valeurs en direct de quelques formules sous une valuation. */
function ValeursDirect({ formules, v, M, l, titre }: { formules: string[]; v: ValuationMatrice; M: Matrice; l: LangageId; titre: string }) {
  return (
    <ul className="lf-valeurs-direct" aria-live="polite" aria-label={titre}>
      {formules.map((f, i) => {
        let val: string | null = null;
        try {
          val = valeurMatrice(lire(f, l), v, M);
        } catch {
          val = null;
        }
        return (
          <li key={i}>
            <Formule f={f} l={l} /> : {val === null ? "—" : <ValeurN v={val} M={M} />}
          </li>
        );
      })}
    </ul>
  );
}

/** tautologie-n — « Tautologie de la matrice ? » */
export function ReponseTautologieN({ e, l, onVerdict, verrouille }: Props<"tautologie-n">) {
  const M = useMemo(() => matriceDe(e.matrice), [e.matrice]);
  const vars = useMemo(() => variables(lire(e.formule, l)), [e.formule, l]);
  const [non, setNon] = useState(false);
  const [v, setV] = useState<ValuationMatrice>(() => valuationInitiale(vars, M));
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={e.formule} l={l} />
      </p>
      <p className="lf-legende">
        Une tautologie de {M.nom} reçoit une valeur désignée sous toute valuation ({M.designees.length === 1 ? `ici, seule ${M.designees[0]} est désignée` : `ici, ${M.designees.join(" et ")} sont désignées`}).
      </p>
      {!non ? (
        <Boutons
          verrouille={verrouille}
          choix={[
            { t: "Une tautologie", f: () => onVerdict(corrigerTautologieN({ ...e, l }, { tautologie: true })) },
            { t: "Pas une tautologie", f: () => setNon(true) },
          ]}
        />
      ) : (
        <>
          <p className="lf-p">Choisis une valeur pour chaque variable, de façon que la formule prenne une valeur non désignée.</p>
          <ChoixValuation vars={vars} M={M} v={v} onChange={setV} desactive={verrouille} l={l} />
          <ValeursDirect formules={[e.formule]} v={v} M={M} l={l} titre="La valeur de la formule sous cette valuation" />
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerTautologieN({ ...e, l }, { tautologie: false, valuation: v }))} />}
        </>
      )}
      <LegendeMatrice M={M} />
    </>
  );
}

/** consequence-n — « Conséquence : la désignation est-elle préservée ? » */
export function ReponseConsequenceN({ e, l, onVerdict, verrouille }: Props<"consequence-n">) {
  const M = useMemo(() => matriceDe(e.matrice), [e.matrice]);
  const vars = useMemo(() => variables(...e.premisses.map((p) => lire(p, l)), lire(e.conclusion, l)), [e.premisses, e.conclusion, l]);
  const [non, setNon] = useState(false);
  const [v, setV] = useState<ValuationMatrice>(() => valuationInitiale(vars, M));
  return (
    <>
      <p className="lf-formule-bloc">
        {e.premisses.map((p, i) => (
          <span key={i}>
            {i > 0 && ", "}
            <Formule f={p} l={l} />
          </span>
        ))}{" "}
        <span className="lf-meta">⊨ </span>
        <Formule f={e.conclusion} l={l} />
      </p>
      <p className="lf-legende">L&apos;argument est valide si toute valuation qui désigne toutes les prémisses désigne aussi la conclusion.</p>
      {!non ? (
        <Boutons
          verrouille={verrouille}
          choix={[
            { t: "Valide", f: () => onVerdict(corrigerConsequenceN({ ...e, l }, { valide: true })) },
            { t: "Pas valide", f: () => setNon(true) },
          ]}
        />
      ) : (
        <>
          <p className="lf-p">Donne un contre-exemple : une valeur pour chaque variable, qui désigne toutes les prémisses sans désigner la conclusion.</p>
          <ChoixValuation vars={vars} M={M} v={v} onChange={setV} desactive={verrouille} l={l} />
          <ValeursDirect formules={[...e.premisses, e.conclusion]} v={v} M={M} l={l} titre="La valeur de chaque formule sous cette valuation" />
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerConsequenceN({ ...e, l }, { valide: false, contreExemple: v }))} />}
        </>
      )}
      <LegendeMatrice M={M} />
    </>
  );
}

/** floue — « Calculer un degré flou » */
export function ReponseFloue({ e, l, onVerdict, verrouille }: Props<"floue">) {
  const [texte, setTexte] = useState("");
  const vars = Object.keys(e.valuation).sort(comparerNoms);
  const identifiant = useId();
  const verifier = () => onVerdict(corrigerFloue({ ...e, l }, texte));
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={e.formule} l={l} />
      </p>
      <p className="lf-p">
        Dans la logique de <strong>{NOMS_TNORMES[e.tnorme]}</strong>, avec{" "}
        {vars.map((x, i) => (
          <span key={x}>
            {i > 0 && ", "}
            <Formule f={x} l={l} /> = {nombreEnTexte(e.valuation[x])}
          </span>
        ))}
        , quelle est la valeur de la formule ?
      </p>
      <label htmlFor={identifiant} className="lf-legende">
        Écris un nombre (0,25) ou une fraction (1/4). Une réponse à 0,005 près est acceptée.
      </label>
      <input
        id={identifiant}
        className="lf-champ-saisie lf-champ-degre"
        inputMode="decimal"
        autoComplete="off"
        value={texte}
        onChange={(x) => setTexte(x.target.value.replace(/[^0-9.,/% ]/g, ""))}
        onKeyDown={(x) => {
          if (x.key === "Enter" && texte && !verrouille) verifier();
        }}
        disabled={verrouille}
        aria-label="Ta réponse"
      />
      {!verrouille && <BoutonVerifier desactive={!texte.trim()} onClick={verifier} />}
    </>
  );
}

/** force — « Un monde force-t-il la formule ? » */
export function ReponseForce({ e, l, onVerdict, verrouille }: Props<"force">) {
  const dessin = useMemo(() => versKripke(e.modele), [e.modele]);
  return (
    <>
      <KripkeVue modele={dessin} choisi={e.monde} />
      <p className="lf-legende">Une flèche va d&apos;un monde à un monde qui le prolonge (la réflexivité et la transitivité sont sous-entendues).</p>
      <p className="lf-p">
        Le monde <strong>{e.monde}</strong> force-t-il <Formule f={e.formule} l={l} /> ?
      </p>
      <Boutons
        verrouille={verrouille}
        choix={[
          { t: "Oui, il la force", f: () => onVerdict(corrigerForce({ ...e, l }, true)) },
          { t: "Non, il ne la force pas", f: () => onVerdict(corrigerForce({ ...e, l }, false)) },
        ]}
      />
    </>
  );
}

/* ---------- L'éditeur de contre-modèle intuitionniste ---------- */

function modeleInitial(atomesDe: string[], taille = 2): ModeleIntuitionniste {
  return { mondes: Array.from({ length: taille }, (_, i) => `w${i + 1}`), ordre: [], valuation: Object.fromEntries(atomesDe.map((a) => [a, []])) };
}

function redimensionner(M: ModeleIntuitionniste, taille: number): ModeleIntuitionniste {
  const mondes = Array.from({ length: taille }, (_, i) => `w${i + 1}`);
  const garde = new Set(mondes);
  return { mondes, ordre: M.ordre.filter(([a, b]) => garde.has(a) && garde.has(b)), valuation: Object.fromEntries(Object.entries(M.valuation).map(([p, ws]) => [p, ws.filter((w) => garde.has(w))])) };
}

function EditeurIntuitionniste({ M, onChange, monde, onMonde, phi, tailleMax, desactive, l }: { M: ModeleIntuitionniste; onChange: (M: ModeleIntuitionniste) => void; monde: string; onMonde: (w: string) => void; phi: FormuleAST; tailleMax: number; desactive: boolean; l: LangageId }) {
  const n = M.mondes.length;
  const apres = useMemo(() => fermetureOrdre(M), [M]);
  const mono = useMemo(() => verifierMonotonie(M), [M]);
  const forcent = useMemo(() => mondesForcant(M, phi), [M, phi]);
  const dessin = useMemo(() => versKripke(M), [M]);
  const atomesDe = Object.keys(M.valuation).sort(comparerNoms);
  const basculerFleche = (a: string, b: string) => {
    const existe = M.ordre.some(([x, y]) => x === a && y === b);
    onChange({ ...M, ordre: existe ? M.ordre.filter(([x, y]) => !(x === a && y === b)) : [...M.ordre, [a, b]] });
  };
  const basculerAtome = (p: string, w: string) => {
    const ws = M.valuation[p] ?? [];
    onChange({ ...M, valuation: { ...M.valuation, [p]: ws.includes(w) ? ws.filter((x) => x !== w) : [...ws, w].sort(comparerNoms) } });
  };
  return (
    <div className="lf-editeur-structure">
      <KripkeVue modele={dessin} choisi={monde} vraieEn={forcent} onChoisir={desactive ? undefined : onMonde} />
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Mondes</span>
        <span className="lf-pas">
          <button type="button" className="lf-bouton-rond" aria-label="Un monde de moins" disabled={desactive || n <= 1} onClick={() => onChange(redimensionner(M, n - 1))}>
            <Minus size={16} aria-hidden="true" />
          </button>
          <span aria-live="polite">{n}</span>
          <button type="button" className="lf-bouton-rond" aria-label="Un monde de plus" disabled={desactive || n >= tailleMax} onClick={() => onChange(redimensionner(M, n + 1))}>
            <Plus size={16} aria-hidden="true" />
          </button>
        </span>
      </div>
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Le monde où elle n&apos;est pas forcée</span>
        <span className="lf-segments" role="radiogroup" aria-label="Le monde où la formule ne doit pas être forcée">
          {M.mondes.map((w) => (
            <button key={w} type="button" role="radio" aria-checked={w === monde} className="lf-segment" disabled={desactive} onClick={() => onMonde(w)}>
              {w}
            </button>
          ))}
        </span>
      </div>
      <div className="lf-structure-ligne">
        <span className="lf-structure-nom">Ordre (≤)</span>
        <table className="lf-grille" aria-label="L'ordre : la ligne est le monde de départ, la colonne un monde qui le prolonge. La réflexivité et la transitivité sont ajoutées automatiquement.">
          <thead>
            <tr>
              <th scope="col">
                <span aria-hidden="true">de\vers</span>
              </th>
              {M.mondes.map((w) => (
                <th key={w} scope="col">
                  {w}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {M.mondes.map((a) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                {M.mondes.map((b) => {
                  if (a === b)
                    return (
                      <td key={b}>
                        <span className="lf-grille-case lf-grille-fixe" role="img" aria-label={`${a} ≤ ${a} : toujours vrai`}>
                          ≤
                        </span>
                      </td>
                    );
                  const pose = M.ordre.some(([x, y]) => x === a && y === b);
                  const deduite = !pose && (apres.get(a) ?? []).includes(b);
                  return (
                    <td key={b}>
                      <button
                        type="button"
                        className={`lf-grille-case ${pose ? "est-plein" : ""} ${deduite ? "est-deduite" : ""}`}
                        aria-pressed={pose}
                        aria-label={`${a} ≤ ${b} : ${pose ? "flèche posée" : deduite ? "déduite par transitivité" : "aucune flèche"}`}
                        disabled={desactive}
                        onClick={() => basculerFleche(a, b)}
                      >
                        {pose ? "→" : deduite ? "⇢" : ""}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {atomesDe.map((p) => (
        <div key={p} className="lf-structure-ligne">
          <span className="lf-structure-nom">
            <Formule f={p} l={l} /> vrai en
          </span>
          <span className="lf-elements" role="group" aria-label={`Les mondes où ${p} est vrai`}>
            {M.mondes.map((w) => {
              const oui = (M.valuation[p] ?? []).includes(w);
              return (
                <button key={w} type="button" className={`lf-element ${oui ? "est-plein" : "est-vide"}`} aria-pressed={oui} aria-label={`${p} vrai en ${w}`} disabled={desactive} onClick={() => basculerAtome(p, w)}>
                  {w}
                </button>
              );
            })}
          </span>
        </div>
      ))}
      <p className={`lf-controle-mono ${mono.ok ? "est-vraie" : "est-fausse"}`} role="status">
        {mono.ok ? "✓ " : "✗ "}
        {mono.message}
        {!mono.ok && mono.temoin ? ` Ajoute ${mono.temoin.atome} en ${mono.temoin.vers}, ou retire-le de ${mono.temoin.de}.` : ""}
      </p>
      <ul className="lf-valeurs-direct" aria-live="polite" aria-label="Les mondes qui forcent la formule">
        {M.mondes.map((w) => (
          <li key={w}>
            {w} : {forcent ? <span className="lf-vn" data-des={forcent.has(w) ? "oui" : "non"}>{forcent.has(w) ? "force" : "ne force pas"}</span> : "—"}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** prouvable-int — « Prouvable en logique intuitionniste ? » */
export function ReponseProuvableInt({ e, l, onVerdict, verrouille }: Props<"prouvable-int">) {
  const phi = useMemo(() => lire(e.formule, l), [e.formule, l]);
  const [non, setNon] = useState(false);
  const [M, setM] = useState<ModeleIntuitionniste>(() => modeleInitial(atomes(phi)));
  const [monde, setMonde] = useState("w1");
  const choisi = M.mondes.includes(monde) ? monde : M.mondes[0];
  return (
    <>
      <p className="lf-formule-bloc">
        <Formule f={e.formule} l={l} />
      </p>
      {!non ? (
        <Boutons
          verrouille={verrouille}
          choix={[
            { t: "Prouvable", f: () => onVerdict(corrigerProuvableInt({ ...e, l }, { prouvable: true })) },
            { t: "Pas prouvable", f: () => setNon(true) },
          ]}
        />
      ) : (
        <>
          <p className="lf-p">
            Construis un contre-modèle de Kripke : un ordre sur les mondes (la clôture réflexive et transitive est faite pour toi), les mondes où chaque variable est vraie (ce qui est vrai le reste), et un monde qui ne force pas la formule.
          </p>
          <EditeurIntuitionniste M={M} onChange={setM} monde={choisi} onMonde={setMonde} phi={phi} tailleMax={e.tailleMax ?? 5} desactive={verrouille} l={l} />
          {!verrouille && <BoutonVerifier onClick={() => onVerdict(corrigerProuvableInt({ ...e, l }, { prouvable: false, modele: M, monde: choisi }))} />}
        </>
      )}
    </>
  );
}

/* ====================================================================================================
 * La solution
 * ==================================================================================================== */

/** Les solutions des exercices de la famille (null pour les autres types). */
export function SolutionValeurs({ e, l }: { e: Exercice | ExerciceValeurs; l: LangageId }) {
  switch (e.type) {
    case "table-n": {
      return <TableNVue matrice={e.matrice} f={e.formules} l={l} colonnes={e.colonnes ?? "finales"} />;
    }
    case "valeur-n": {
      const M = matriceDe(e.matrice);
      return <Lignes lignes={expliquerValeurN(lireFormule(e.formule, l), e.valuation, M)} />;
    }
    case "tautologie-n": {
      const M = matriceDe(e.matrice);
      const phi = lireFormule(e.formule, l);
      const vars = variables(phi);
      const faux = valuationsMatrice(vars, M).find((v) => !M.designees.includes(valeurMatrice(phi, v, M)));
      return faux ? (
        <>
          <p className="lf-p">Ce n&apos;est pas une tautologie de {M.nom}. Une valuation qui la rend non désignée :</p>
          <Lignes lignes={expliquerValeurN(phi, faux, M)} />
        </>
      ) : (
        <>
          <p className="lf-p">C&apos;est une tautologie de {M.nom} : sa valeur est désignée sur chaque ligne.</p>
          {Math.pow(M.valeurs.length, vars.length) <= 81 && <TableNVue matrice={e.matrice} f={[e.formule]} l={l} colonnes="toutes" />}
        </>
      );
    }
    case "consequence-n": {
      const M = matriceDe(e.matrice);
      const ps = e.premisses.map((p) => lireFormule(p, l));
      const c = lireFormule(e.conclusion, l);
      const ce = valuationsMatrice(variables(...ps, c), M).find((v) => ps.every((p) => M.designees.includes(valeurMatrice(p, v, M))) && !M.designees.includes(valeurMatrice(c, v, M)));
      if (!ce) return <p className="lf-p">L&apos;argument est valide dans {M.nom} : toute valuation qui désigne les prémisses désigne la conclusion.</p>;
      return (
        <>
          <p className="lf-p">L&apos;argument n&apos;est pas valide. Un contre-exemple :</p>
          <Lignes lignes={[...ps, c].flatMap((g, i) => [`${i < ps.length ? "Prémisse" : "Conclusion"} : ${ecrire(g)}`, ...etapesN(g, ce, M).slice(-1).map((x) => x.texte)])} />
        </>
      );
    }
    case "floue": {
      const phi = lireFormule(e.formule, l);
      return <Lignes lignes={etapesFloue(phi, e.valuation, e.tnorme)} />;
    }
    case "force": {
      const M = versModeleInt(e.modele);
      const phi = lireFormule(e.formule, l);
      const forcent = mondesForcant(M, phi);
      return (
        <>
          {forcent && <KripkeVue modele={versKripke(e.modele)} choisi={e.monde} vraieEn={forcent} />}
          <Lignes lignes={expliquerForce(M, e.monde, phi)} />
        </>
      );
    }
    case "prouvable-int": {
      const s = solutionProuvableInt({ ...e, l });
      if (s.prouvable)
        return (
          <>
            <p className="lf-p">C&apos;est prouvable : voici une preuve dans le calcul de séquents G4ip (de la conclusion vers les axiomes).</p>
            <pre className="lf-preuve-texte">{s.preuve}</pre>
          </>
        );
      const phi = lireFormule(e.formule, l);
      return (
        <>
          <p className="lf-p">Ce n&apos;est pas prouvable. Un contre-modèle : {s.monde} ne force pas la formule.</p>
          <KripkeVue modele={versKripke(s.modele)} choisi={s.monde} vraieEn={mondesForcant(s.modele, phi)} />
          <Lignes lignes={expliquerForce(s.modele, s.monde, phi, 2)} />
        </>
      );
    }
    default:
      return null;
  }
}
