"use client";

import { type ReactNode, useId, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { DemandeCategorique, ExercicesTermes } from "@/lib/logique-formelle/contenu/types-termes";
import type { Verdict } from "@/lib/logique-formelle/exercices/corriger";
import {
  ANCRES,
  autresTypes,
  carreAttendu,
  categoriqueAttendue,
  cerclesDe,
  corrigerCarre,
  corrigerCategorique,
  corrigerInference,
  corrigerOpposition,
  corrigerSyllogisme,
  corrigerVenn,
  decrireRegion,
  type EtapeVenn,
  etapesVenn,
  evaluationDe,
  lectureConclusion,
  memeTermes,
  NOMS_POINTS_DE_VUE,
  nomsProposes,
  oppositionAttendue,
  optionsInference,
  optionsOpposition,
  partiesProposition,
  placeDuMoyen,
  raisonCarre,
  resultatInference,
  type SaisieCarre,
  type SaisieCategorique,
  type SaisieOpposition,
  type SaisieSyllogisme,
  sophismesProposes,
  validiteInference,
  VENN,
  MOTS_VALEUR,
} from "@/lib/logique-formelle/exercices/termes";
import {
  type Categorique,
  carreDesOppositions,
  type EtatRegion,
  type Figure,
  lire,
  type NomRegion,
  type NomSophisme,
  type PointDeVue,
  REGIONS,
  type Syllogisme,
  type TypeCat,
  TYPES,
  type ValeurDeVerite,
} from "@/lib/logique-formelle/semantique/syllogistique";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { BoutonVerifier } from "./Commandes";
import { TexteSur } from "./Texte";

/*
 * La syllogistique à l'écran : les réponses aux exercices (proposition catégorique, carré, inférence, syllogisme,
 * diagramme de Venn) et les blocs de cours (diagramme de Venn pas à pas, carré des oppositions, syllogisme en
 * colonne). Tout est calculé par le moteur ; ce fichier ne fait que dessiner et recueillir les réponses.
 */

type Props<T extends ExercicesTermes["type"]> = { e: Extract<ExercicesTermes, { type: T }>; l?: LangageId; onVerdict: (v: Verdict) => void; verrouille: boolean };

type Etat = "juste" | "faux" | undefined;
const etatDe = (ok: boolean | undefined, verifie: boolean): Etat => (!verifie || ok === undefined ? undefined : ok ? "juste" : "faux");

/* ---------- Briques communes ---------- */

function Titre({ id, etat, children }: { id: string; etat: Etat; children: ReactNode }) {
  return (
    <p className="lf-p lf-ter-titre" id={id}>
      {children}
      {etat === "faux" && <span className="lf-ter-marque"> — à revoir</span>}
      {etat === "juste" && <span className="lf-ter-marque"> — juste</span>}
    </p>
  );
}

/** Une question à choix exclusif (des boutons radio). */
function QuestionChoix<T extends string | number | boolean>({ titre, options, valeur, onChange, desactive, etat, colonne }: { titre: ReactNode; options: { v: T; t: ReactNode }[]; valeur: T | undefined; onChange: (v: T) => void; desactive: boolean; etat?: Etat; colonne?: boolean }) {
  const id = useId();
  return (
    <div className="lf-ter-question" data-etat={etat}>
      <Titre id={id} etat={etat}>
        {titre}
      </Titre>
      <div role="radiogroup" aria-labelledby={id} className={`lf-choix-formules lf-ter-options ${colonne ? "est-colonne" : ""}`}>
        {options.map((o) => (
          <button key={String(o.v)} type="button" role="radio" aria-checked={valeur === o.v} className="lf-choix-formule lf-ter-option" disabled={desactive} onClick={() => onChange(o.v)}>
            {o.t}
          </button>
        ))}
      </div>
    </div>
  );
}

const Phrase = ({ c }: { c: Categorique }) => <p className="lf-phrase lf-ter-phrase">{lire(c)}</p>;

const Pdv = ({ p }: { p: PointDeVue }) => <p className="lf-legende">Tu raisonnes au {NOMS_POINTS_DE_VUE[p]}.</p>;

const Indication = ({ complet }: { complet: boolean }) => (complet ? null : <p className="lf-legende">Réponds à toutes les questions pour pouvoir vérifier.</p>);

const OUI_NON: { v: boolean; t: string }[] = [
  { v: true, t: "Oui, elle est valide" },
  { v: false, t: "Non, elle est invalide" },
];

/* ---------- Un syllogisme écrit en colonne ---------- */

type RoleTerme = "majeur" | "mineur" | "moyen";
const LETTRE_ROLE: Record<RoleTerme, string> = { majeur: "P", mineur: "S", moyen: "M" };

function Proposition({ c, roles }: { c: Categorique; roles?: Record<string, RoleTerme> }) {
  const p = partiesProposition(c);
  const terme = (t: string) => {
    const r = roles?.[t];
    if (!r) return <span className="lf-ter-terme">{t}</span>;
    return (
      <span className="lf-ter-terme" data-role={r}>
        {t}
        <span className="lf-ter-role" aria-hidden="true">
          {LETTRE_ROLE[r]}
        </span>
        <span className="lf-visuellement-cache"> (terme {r})</span>
      </span>
    );
  };
  return (
    <>
      {p.avant} {terme(p.sujet)} {p.copule} {terme(p.predicat)}
    </>
  );
}

/** Le syllogisme en colonne : majeure, mineure, trait, conclusion. `signaler` marque les termes majeur P, mineur S et moyen M. */
export function SyllogismeColonne({ syllogisme, signaler = false }: { syllogisme: Syllogisme; signaler?: boolean }) {
  const analyse = useMemo(() => {
    try {
      return evaluationDe(syllogisme, "booleen").analyse;
    } catch {
      return null;
    }
  }, [syllogisme]);
  const roles = signaler && analyse ? ({ [analyse.majeur]: "majeur", [analyse.mineur]: "mineur", [analyse.moyen]: "moyen" } as Record<string, RoleTerme>) : undefined;
  return (
    <div className="lf-ter-colonne" role="group" aria-label="Le syllogisme : la majeure, la mineure, puis la conclusion">
      <div className="lf-ter-ligne">
        <span className="lf-ter-rang">Majeure</span>
        <span className="lf-ter-prop">
          <Proposition c={syllogisme.majeure} roles={roles} />
        </span>
      </div>
      <div className="lf-ter-ligne">
        <span className="lf-ter-rang">Mineure</span>
        <span className="lf-ter-prop">
          <Proposition c={syllogisme.mineure} roles={roles} />
        </span>
      </div>
      <div className="lf-ter-ligne est-conclusion">
        <span className="lf-ter-rang">Donc</span>
        <span className="lf-ter-prop">
          <Proposition c={syllogisme.conclusion} roles={roles} />
        </span>
      </div>
    </div>
  );
}

/* ====================================================================== */
/* ---------- Le diagramme de Venn à trois cercles ---------- */
/* ====================================================================== */

const TEXTE_ETAT: Record<EtatRegion, string> = { inconnue: "rien", vide: "vide (hachurée)", habitee: "habitée (croix)" };
const SUIVANT: Record<EtatRegion, EtatRegion> = { inconnue: "vide", vide: "habitee", habitee: "inconnue" };

type Termes3 = { S: string; P: string; M: string };

function VennDessin({ termes, regions, croix = [], onToucher, fautives, choisies, cibles, titre, relier }: { termes: Termes3; regions: Partial<Record<NomRegion, EtatRegion>>; croix?: NomRegion[][]; onToucher?: (r: NomRegion) => void; fautives?: Set<NomRegion>; choisies?: Set<NomRegion>; cibles?: Set<NomRegion>; titre: string; relier?: boolean }) {
  const id = `v${useId().replace(/[^A-Za-z0-9]/g, "")}`;
  const interactif = Boolean(onToucher);
  const { largeur: W, hauteur: H, cercles } = VENN;
  const etat = (r: NomRegion): EtatRegion => regions[r] ?? "inconnue";
  const cle = ["S", "P", "M"] as const;
  return (
    <figure className="lf-ter-venn">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 440 }} role={interactif ? "group" : "img"} aria-label={titre}>
        <defs>
          {cle.map((k) => {
            const c = cercles[k];
            return (
              <g key={k}>
                <clipPath id={`${id}-in-${k}`}>
                  <circle cx={c.cx} cy={c.cy} r={c.r} />
                </clipPath>
                <clipPath id={`${id}-out-${k}`}>
                  <path clipRule="evenodd" d={`M0 0H${W}V${H}H0Z M${c.cx - c.r} ${c.cy} a${c.r} ${c.r} 0 1 0 ${2 * c.r} 0 a${c.r} ${c.r} 0 1 0 ${-2 * c.r} 0Z`} />
                </clipPath>
              </g>
            );
          })}
          <pattern id={`${id}-h`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" className="lf-ter-hachure" />
          </pattern>
        </defs>
        {REGIONS.map((r) => {
          const c = cerclesDe(r);
          const a = ANCRES[r];
          const e = etat(r);
          let zone: ReactNode = <rect x={0} y={0} width={W} height={H} className="lf-ter-zone" data-etat={e} style={e === "vide" ? { fill: `url(#${id}-h)` } : undefined} />;
          for (const k of cle) zone = <g clipPath={`url(#${id}-${c[k] ? "in" : "out"}-${k})`}>{zone}</g>;
          const classes = ["lf-ter-region", fautives?.has(r) ? "est-fautive" : "", choisies?.has(r) ? "est-choisie" : "", cibles?.has(r) ? "est-cible" : ""].join(" ");
          const aria = `Région ${r}, ${decrireRegion(r, termes)} : ${TEXTE_ETAT[e]}.${relier ? ` ${choisies?.has(r) ? "Choisie" : "Non choisie"} pour la croix sur la ligne.` : ""}`;
          const touche = () => onToucher?.(r);
          return (
            <g
              key={r}
              className={classes}
              {...(interactif
                ? {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": aria,
                    onClick: touche,
                    onKeyDown: (ev: React.KeyboardEvent) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        touche();
                      }
                    },
                  }
                : {})}
            >
              {zone}
              <text x={a.x} y={a.y + 12} textAnchor="middle" className="lf-ter-nom-region" pointerEvents="none" aria-hidden="true">
                {r}
              </text>
              {e === "habitee" && <path d={`M${a.x - 5} ${a.y - 9} l10 10 m0 -10 l-10 10`} className="lf-ter-croix" pointerEvents="none" aria-hidden="true" />}
            </g>
          );
        })}
        {cle.map((k) => (
          <circle key={k} cx={cercles[k].cx} cy={cercles[k].cy} r={cercles[k].r} className="lf-ter-cercle" data-terme={k} pointerEvents="none" />
        ))}
        {croix.map((rs, i) => {
          const pts = rs.map((r) => ({ x: ANCRES[r].x, y: ANCRES[r].y - 4 }));
          const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
          const cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
          return (
            <g key={i} className="lf-ter-croix-ligne" pointerEvents="none" aria-hidden="true">
              {pts.map((p, j) => (
                <line key={j} x1={cx} y1={cy} x2={p.x} y2={p.y} />
              ))}
              <path d={`M${cx - 5} ${cy - 5} l10 10 m0 -10 l-10 10`} className="lf-ter-croix" />
            </g>
          );
        })}
        <text x={8} y={22} className="lf-ter-terme-nom" data-terme="S">
          S · {termes.S}
        </text>
        <text x={W - 8} y={22} textAnchor="end" className="lf-ter-terme-nom" data-terme="P">
          P · {termes.P}
        </text>
        <text x={W / 2} y={H - 6} textAnchor="middle" className="lf-ter-terme-nom" data-terme="M">
          M · {termes.M}
        </text>
      </svg>
      {!interactif && (
        <ul className="lf-visuellement-cache">
          {REGIONS.map((r) => (
            <li key={r}>
              Région {r}, {decrireRegion(r, termes)} : {TEXTE_ETAT[etat(r)]}.
            </li>
          ))}
          {croix.map((rs, i) => (
            <li key={`c${i}`}>Une croix sur la ligne : un individu dans l&apos;une des régions {rs.join(", ")}.</li>
          ))}
        </ul>
      )}
    </figure>
  );
}

/* ====================================================================== */
/* ---------- Les réponses ---------- */
/* ====================================================================== */

const NOM_TYPE: Record<TypeCat, string> = { A: "A", E: "E", I: "I", O: "O" };
const FORMES = TYPES.map((t) => ({ v: t, t: NOM_TYPE[t] }));

/* ---------- Proposition catégorique ---------- */

export function ReponseCategorique({ e, onVerdict, verrouille }: Props<"categorique">) {
  const [r, setR] = useState<SaisieCategorique>({});
  const [parQuestion, setParQuestion] = useState<Partial<Record<DemandeCategorique, boolean>> | null>(null);
  const maj = (m: Partial<SaisieCategorique>) => setR((x) => ({ ...x, ...m }));
  const complet = e.demande.every((q) => (q === "type" ? r.type : q === "quantite" ? r.quantite : q === "qualite" ? r.qualite : r.distribues) !== undefined);
  const etat = (q: DemandeCategorique) => etatDe(parQuestion?.[q], parQuestion !== null);
  const bascule = (k: "sujet" | "predicat") => {
    const d = new Set(r.distribues ?? []);
    if (d.has(k)) d.delete(k);
    else d.add(k);
    maj({ distribues: [...d] });
  };
  const idDistrib = useId();
  const dist = r.distribues;
  return (
    <>
      <Phrase c={e.proposition} />
      {e.demande.includes("type") && <QuestionChoix titre="De quelle forme est cette proposition ?" options={FORMES} valeur={r.type} onChange={(v) => maj({ type: v })} desactive={verrouille} etat={etat("type")} />}
      {e.demande.includes("quantite") && (
        <QuestionChoix
          titre="Quelle est sa quantité ?"
          options={[
            { v: "universelle" as const, t: "Universelle" },
            { v: "particulière" as const, t: "Particulière" },
          ]}
          valeur={r.quantite}
          onChange={(v) => maj({ quantite: v })}
          desactive={verrouille}
          etat={etat("quantite")}
        />
      )}
      {e.demande.includes("qualite") && (
        <QuestionChoix
          titre="Quelle est sa qualité ?"
          options={[
            { v: "affirmative" as const, t: "Affirmative" },
            { v: "négative" as const, t: "Négative" },
          ]}
          valeur={r.qualite}
          onChange={(v) => maj({ qualite: v })}
          desactive={verrouille}
          etat={etat("qualite")}
        />
      )}
      {e.demande.includes("distribution") && (
        <div className="lf-ter-question" data-etat={etat("distribution")}>
          <Titre id={idDistrib} etat={etat("distribution")}>
            Quels termes sont distribués ?
          </Titre>
          <div role="group" aria-labelledby={idDistrib} className="lf-choix-formules lf-ter-options">
            <button type="button" className="lf-choix-formule lf-ter-option" aria-pressed={Boolean(dist?.includes("sujet"))} disabled={verrouille} onClick={() => bascule("sujet")}>
              Le sujet « {e.proposition.sujet} »
            </button>
            <button type="button" className="lf-choix-formule lf-ter-option" aria-pressed={Boolean(dist?.includes("predicat"))} disabled={verrouille} onClick={() => bascule("predicat")}>
              Le prédicat « {e.proposition.predicat} »
            </button>
            <button type="button" className="lf-choix-formule lf-ter-option" aria-pressed={dist !== undefined && dist.length === 0} disabled={verrouille} onClick={() => maj({ distribues: [] })}>
              Aucun des deux
            </button>
          </div>
        </div>
      )}
      {!verrouille && (
        <>
          <Indication complet={complet} />
          <BoutonVerifier
            desactive={!complet}
            onClick={() => {
              const v = corrigerCategorique(e, r);
              setParQuestion(v.parQuestion);
              onVerdict(v);
            }}
          />
        </>
      )}
    </>
  );
}

/* ---------- Opposition ---------- */

export function ReponseOpposition({ e, onVerdict, verrouille }: Props<"opposition">) {
  const [r, setR] = useState<SaisieOpposition>({});
  const complet = r.relation !== undefined && (r.relation !== "subalternes" || r.implique !== undefined);
  const exemple = (t: TypeCat) => lire({ type: t, sujet: "S", predicat: "P" });
  const options = optionsOpposition(e).map((v) => ({ v, t: v.charAt(0).toUpperCase() + v.slice(1) }));
  return (
    <>
      <p className="lf-p">
        Les deux formes portent sur les mêmes termes S et P : <strong>{e.de}</strong> (« {exemple(e.de)} ») et <strong>{e.vers}</strong> (« {exemple(e.vers)} »).
      </p>
      <Pdv p={e.pointDeVue} />
      <QuestionChoix titre={`Quelle relation y a-t-il entre ${e.de} et ${e.vers} ?`} options={options} valeur={r.relation} onChange={(v) => setR({ relation: v })} desactive={verrouille} />
      {r.relation === "subalternes" && (
        <QuestionChoix
          titre="Laquelle des deux implique l'autre ?"
          options={[e.de, e.vers].filter((t, i, l) => l.indexOf(t) === i).map((t) => ({ v: t, t: `${t} implique ${t === e.de ? e.vers : e.de}` }))}
          valeur={r.implique}
          onChange={(v) => setR({ ...r, implique: v })}
          desactive={verrouille}
        />
      )}
      {!verrouille && (
        <>
          <Indication complet={complet} />
          <BoutonVerifier desactive={!complet} onClick={() => onVerdict(corrigerOpposition(e, r))} />
        </>
      )}
    </>
  );
}

/* ---------- Le carré : vrai, faux, indéterminé ---------- */

const VALEURS: { v: ValeurDeVerite; t: string }[] = [
  { v: "vrai", t: "Vraie" },
  { v: "faux", t: "Fausse" },
  { v: "indéterminé", t: "Indéterminée" },
];

export function ReponseCarre({ e, onVerdict, verrouille }: Props<"carre">) {
  const [r, setR] = useState<SaisieCarre>({});
  const [fautives, setFautives] = useState<TypeCat[] | null>(null);
  const autres = autresTypes(e.proposition.type);
  const complet = autres.every((t) => r[t] !== undefined);
  return (
    <>
      <p className="lf-p">
        On sait que « {lire(e.proposition)} » est <strong>{e.vraie ? "vraie" : "fausse"}</strong>. Que vaut chacune des trois autres propositions de mêmes termes ?
      </p>
      <Pdv p={e.pointDeVue} />
      {autres.map((t) => (
        <QuestionChoix key={t} titre={<>{t} : « {lire(memeTermes(e.proposition, t))} »</>} options={VALEURS} valeur={r[t]} onChange={(v) => setR({ ...r, [t]: v })} desactive={verrouille} etat={etatDe(fautives ? !fautives.includes(t) : undefined, fautives !== null)} />
      ))}
      {!verrouille && (
        <>
          <Indication complet={complet} />
          <BoutonVerifier
            desactive={!complet}
            onClick={() => {
              const v = corrigerCarre(e, r);
              setFautives(v.fautives);
              onVerdict(v);
            }}
          />
        </>
      )}
    </>
  );
}

/* ---------- Inférence immédiate ---------- */

export function ReponseInference({ e, onVerdict, verrouille }: Props<"inference">) {
  const options = useMemo(() => {
    try {
      return optionsInference(e);
    } catch {
      return [];
    }
  }, [e]);
  const [choix, setChoix] = useState<number | undefined>(undefined);
  const [valide, setValide] = useState<boolean | undefined>(undefined);
  const [etats, setEtats] = useState<{ resultat: boolean; validite: boolean } | null>(null);
  const complet = choix !== undefined && valide !== undefined;
  return (
    <>
      <p className="lf-p">
        Applique la <strong>{e.nom}</strong> à la proposition suivante.
      </p>
      <Phrase c={e.proposition} />
      <Pdv p={e.pointDeVue} />
      <QuestionChoix
        titre="Quel est le résultat ?"
        options={options.map((c, i) => ({ v: i, t: lire(c) }))}
        valeur={choix}
        onChange={setChoix}
        desactive={verrouille}
        etat={etatDe(etats?.resultat, etats !== null)}
        colonne
      />
      <QuestionChoix titre={`Cette inférence est-elle valide (au point de vue ${e.pointDeVue === "booleen" ? "booléen" : "traditionnel"}) ?`} options={OUI_NON} valeur={valide} onChange={setValide} desactive={verrouille} etat={etatDe(etats?.validite, etats !== null)} />
      {!verrouille && (
        <>
          <Indication complet={complet} />
          <BoutonVerifier
            desactive={!complet}
            onClick={() => {
              const v = corrigerInference(e, { choix: choix === undefined ? undefined : options[choix], valide });
              setEtats(v.parQuestion);
              onVerdict(v);
            }}
          />
        </>
      )}
    </>
  );
}

/* ---------- Syllogisme ---------- */

export function ReponseSyllogisme({ e, onVerdict, verrouille }: Props<"syllogisme">) {
  const [r, setR] = useState<SaisieSyllogisme>({});
  const [mode, setMode] = useState<(TypeCat | undefined)[]>([undefined, undefined, undefined]);
  const [parQuestion, setParQuestion] = useState<Record<string, boolean | undefined> | null>(null);
  const ev = useMemo(() => evaluationDe(e.syllogisme, e.pointDeVue), [e.syllogisme, e.pointDeVue]);
  const aValidite = e.demande.includes("validite");
  const voirRegle = e.demande.includes("regle") && (aValidite ? r.valide === false : !ev.valide);
  const voirNom = e.demande.includes("nom") && (aValidite ? r.valide === true : ev.valide);
  const modeComplet = mode.every((x) => x !== undefined);
  const complet =
    (!e.demande.includes("figure") || r.figure !== undefined) &&
    (!e.demande.includes("mode") || modeComplet) &&
    (!aValidite || r.valide !== undefined) &&
    (!voirRegle || r.sophisme !== undefined) &&
    (!voirNom || (r.nom !== undefined && r.nom !== ""));
  const etat = (q: string) => etatDe(parQuestion?.[q], parQuestion !== null && parQuestion[q] !== undefined);
  const ordre = nomsProposes(e.pointDeVue);
  const idNom = useId();
  const idMode = useId();
  return (
    <>
      <SyllogismeColonne syllogisme={e.syllogisme} />
      <Pdv p={e.pointDeVue} />
      {e.demande.includes("figure") && (
        <QuestionChoix
          titre="Quelle est la figure ?"
          options={([1, 2, 3, 4] as Figure[]).map((f) => ({ v: f, t: `Figure ${f}` }))}
          valeur={r.figure}
          onChange={(v) => setR({ ...r, figure: v })}
          desactive={verrouille}
          etat={etat("figure")}
        />
      )}
      {e.demande.includes("mode") && (
        <div className="lf-ter-question" data-etat={etat("mode")}>
          <Titre id={idMode} etat={etat("mode")}>
            Quel est le mode ? Donne le type de la majeure, de la mineure, puis de la conclusion.
          </Titre>
          <div className="lf-ter-mode" role="group" aria-labelledby={idMode}>
            {["Majeure", "Mineure", "Conclusion"].map((nom, i) => (
              <div key={nom} role="radiogroup" aria-label={nom} className="lf-ter-mode-groupe">
                <span className="lf-ter-mode-nom" aria-hidden="true">
                  {nom}
                </span>
                <span className="lf-segments">
                  {TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={mode[i] === t}
                      aria-label={`${nom} : ${t}`}
                      className="lf-segment"
                      disabled={verrouille}
                      onClick={() => {
                        const m = [...mode];
                        m[i] = t;
                        setMode(m);
                        setR({ ...r, mode: m.every((x) => x !== undefined) ? m.join("") : undefined });
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {aValidite && <QuestionChoix titre="Ce syllogisme est-il valide ?" options={OUI_NON.map((o) => ({ ...o, t: o.v ? "Oui, il est valide" : "Non, il est invalide" }))} valeur={r.valide} onChange={(v) => setR({ ...r, valide: v })} desactive={verrouille} etat={etat("validite")} />}
      {voirRegle && (
        <QuestionChoix
          titre="Quelle règle est violée ? Désigne le sophisme."
          options={sophismesProposes(e.pointDeVue).map((s) => ({
            v: s.sophisme as NomSophisme,
            t: (
              <span className="lf-ter-regle">
                <strong>{s.sophisme.charAt(0).toUpperCase() + s.sophisme.slice(1)}</strong>
                <span>{s.regle}</span>
              </span>
            ),
          }))}
          valeur={r.sophisme}
          onChange={(v) => setR({ ...r, sophisme: v })}
          desactive={verrouille}
          etat={etat("regle")}
          colonne
        />
      )}
      {voirNom && (
        <div className="lf-ter-question" data-etat={etat("nom")}>
          <Titre id={idNom} etat={etat("nom")}>
            Quel est le nom mnémotechnique de ce mode ?
          </Titre>
          <select className="lf-ter-select" aria-labelledby={idNom} value={r.nom ?? ""} disabled={verrouille} onChange={(ev2) => setR({ ...r, nom: ev2.target.value })}>
            <option value="">Choisis un nom…</option>
            {([1, 2, 3, 4] as Figure[]).map((f) => (
              <optgroup key={f} label={`Figure ${f}`}>
                {ordre
                  .filter((n) => n.figure === f)
                  .map((n) => (
                    <option key={n.nom} value={n.nom}>
                      {n.nom}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
      )}
      {!verrouille && (
        <>
          <Indication complet={complet} />
          <BoutonVerifier
            desactive={!complet}
            onClick={() => {
              const v = corrigerSyllogisme(e, r);
              setParQuestion(v.parQuestion);
              onVerdict(v);
            }}
          />
        </>
      )}
    </>
  );
}

/* ---------- Diagramme de Venn à dessiner ---------- */

export function ReponseVenn({ e, onVerdict, verrouille }: Props<"venn">) {
  const ev = useMemo(() => evaluationDe(e.syllogisme, e.pointDeVue), [e.syllogisme, e.pointDeVue]);
  const termes: Termes3 = { S: ev.analyse.mineur, P: ev.analyse.majeur, M: ev.analyse.moyen };
  const [etats, setEtats] = useState<Partial<Record<NomRegion, EtatRegion>>>({});
  const [croix, setCroix] = useState<NomRegion[][]>([]);
  const [relier, setRelier] = useState(false);
  const [selection, setSelection] = useState<NomRegion[]>([]);
  const [lit, setLit] = useState<boolean | undefined>(undefined);
  const [fautives, setFautives] = useState<Set<NomRegion>>(new Set());
  const [verifie, setVerifie] = useState<{ diagramme: boolean; lecture: boolean } | null>(null);
  const toucher = (r: NomRegion) => {
    if (verrouille) return;
    if (relier) setSelection((s) => (s.includes(r) ? s.filter((x) => x !== r) : [...s, r]));
    else setEtats((x) => ({ ...x, [r]: SUIVANT[x[r] ?? "inconnue"] }));
  };
  const poser = () => {
    if (selection.length < 2) return;
    setCroix((c) => [...c, [...selection].sort((a, b) => REGIONS.indexOf(a) - REGIONS.indexOf(b))]);
    setSelection([]);
    setRelier(false);
  };
  const idLit = useId();
  return (
    <>
      <SyllogismeColonne syllogisme={e.syllogisme} />
      <Pdv p={e.pointDeVue} />
      <p className="lf-p">Dessine les deux prémisses sur le diagramme, puis dis si la conclusion s&apos;y lit.</p>
      <p className="lf-legende">
        Touche une région : une fois, elle est hachurée (vide) ; une deuxième fois, elle reçoit une croix (habitée) ; une troisième fois, elle redevient neutre. Quand une prémisse laisse le choix entre plusieurs régions, pose une croix sur la ligne qui les sépare.
      </p>
      <VennDessin
        termes={termes}
        regions={etats}
        croix={croix}
        onToucher={verrouille ? undefined : toucher}
        fautives={fautives}
        choisies={new Set(selection)}
        titre={`Diagramme de Venn à trois cercles : S « ${termes.S} », P « ${termes.P} », M « ${termes.M} »`}
        relier={relier}
      />
      {!verrouille && (
        <div className="lf-actions">
          <button type="button" className="lf-bouton" aria-pressed={relier} onClick={() => {
              setRelier(!relier);
              setSelection([]);
            }}>
            {relier ? "Annuler la croix sur la ligne" : "Croix sur une ligne"}
          </button>
          {relier && (
            <button type="button" className="lf-bouton est-principal" disabled={selection.length < 2} onClick={poser}>
              Poser la croix{selection.length >= 2 ? ` (${selection.join(", ")})` : ""}
            </button>
          )}
        </div>
      )}
      {relier && <p className="lf-legende">Touche au moins deux régions : la croix sera dans l&apos;une ou l&apos;autre, on ne sait pas laquelle.</p>}
      {croix.length > 0 && (
        <ul className="lf-ter-croix-liste" aria-label="Les croix posées sur une ligne">
          {croix.map((rs, i) => (
            <li key={i}>
              <span>Croix sur la ligne entre {rs.join(", ")}</span>
              {!verrouille && (
                <button type="button" className="lf-bouton" aria-label={`Retirer la croix sur la ligne entre ${rs.join(", ")}`} onClick={() => setCroix(croix.filter((_, j) => j !== i))}>
                  Retirer
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
      <QuestionChoix
        titre="La conclusion se lit-elle sur le diagramme ?"
        options={[
          { v: true, t: "Oui, elle s'y lit" },
          { v: false, t: "Non, elle ne s'y lit pas" },
        ]}
        valeur={lit}
        onChange={setLit}
        desactive={verrouille}
        etat={etatDe(verifie?.lecture, verifie !== null)}
      />
      <span id={idLit} className="lf-visuellement-cache">
        {verifie ? (verifie.diagramme ? "Le diagramme est exact." : "Le diagramme comporte des erreurs.") : ""}
      </span>
      {verifie && !verifie.diagramme && <p className="lf-ter-marque-bloc">Le diagramme comporte des erreurs : les régions à corriger sont entourées en pointillés.</p>}
      {!verrouille && (
        <>
          <Indication complet={lit !== undefined} />
          <BoutonVerifier
            desactive={lit === undefined}
            onClick={() => {
              const v = corrigerVenn(e, { regions: etats, croixSurLigne: croix }, lit ?? null);
              setFautives(new Set(v.fautives));
              setVerifie(v.parQuestion);
              onVerdict(v);
            }}
          />
        </>
      )}
    </>
  );
}

/* ====================================================================== */
/* ---------- Les solutions ---------- */
/* ====================================================================== */

const Lignes = ({ l }: { l: string[] }) => (
  <ul className="lf-pourquoi">
    {l.map((x, i) => (
      <li key={i}>{x}</li>
    ))}
  </ul>
);

/** Les solutions des exercices de syllogistique (null pour les autres types). */
export function SolutionTermes({ e }: { e: { type: string }; l?: LangageId }) {
  const x = e as ExercicesTermes;
  switch (x.type) {
    case "categorique": {
      const a = categoriqueAttendue(x.proposition);
      const v = corrigerCategorique(x, { type: a.type, quantite: a.quantite, qualite: a.qualite, distribues: a.distribues });
      return <Lignes l={v.details} />;
    }
    case "opposition": {
      const att = oppositionAttendue(x);
      return <Lignes l={corrigerOpposition(x, { relation: att.relation, implique: att.implique }).details} />;
    }
    case "carre": {
      const att = carreAttendu(x);
      return <Lignes l={corrigerCarre(x, Object.fromEntries(autresTypes(x.proposition.type).map((t) => [t, att[t]]))).details} />;
    }
    case "inference": {
      const bonne = resultatInference(x);
      return <Lignes l={corrigerInference(x, { choix: bonne ?? undefined, valide: validiteInference(x) }).details} />;
    }
    case "syllogisme": {
      const ev = evaluationDe(x.syllogisme, x.pointDeVue);
      const nom = ev.nom ?? undefined;
      const v = corrigerSyllogisme(x, { figure: ev.analyse.figure, mode: ev.analyse.mode, valide: ev.valide, sophisme: ev.principale?.sophisme, nom });
      return (
        <>
          <SyllogismeColonne syllogisme={x.syllogisme} signaler />
          <Lignes l={v.details} />
        </>
      );
    }
    case "venn":
      return <SolutionVenn s={x.syllogisme} pdv={x.pointDeVue} />;
    default:
      return null;
  }
}

function SolutionVenn({ s, pdv }: { s: Syllogisme; pdv: PointDeVue }) {
  const etapes = useMemo(() => etapesVenn(s, pdv), [s, pdv]);
  const ev = evaluationDe(s, pdv);
  const fin = etapes[etapes.length - 1];
  const lecture = lectureConclusion(s, pdv);
  const termes: Termes3 = { S: ev.analyse.mineur, P: ev.analyse.majeur, M: ev.analyse.moyen };
  return (
    <>
      <VennDessin termes={termes} regions={fin.regions} croix={fin.croix} cibles={new Set(lecture.cibles)} titre={`Le diagramme des prémisses : S « ${termes.S} », P « ${termes.P} », M « ${termes.M} »`} />
      <Lignes l={[...etapes.slice(1).map((t) => t.libelle), lecture.texte]} />
    </>
  );
}

/* ====================================================================== */
/* ---------- Les blocs de cours ---------- */
/* ====================================================================== */

/** Un diagramme de Venn à trois cercles pour un syllogisme, tracé prémisse après prémisse. */
export function VennVue({ syllogisme, pointDeVue = "booleen", titre, legende }: { syllogisme: Syllogisme; pointDeVue?: PointDeVue; titre?: string; legende?: string }) {
  const etapes = useMemo(() => etapesVenn(syllogisme, pointDeVue), [syllogisme, pointDeVue]);
  const ev = useMemo(() => evaluationDe(syllogisme, pointDeVue), [syllogisme, pointDeVue]);
  const lecture = useMemo(() => lectureConclusion(syllogisme, pointDeVue), [syllogisme, pointDeVue]);
  const [pas, setPas] = useState(0);
  const dernier = etapes.length; // l'étape de lecture
  const enLecture = pas === dernier;
  const etape: EtapeVenn = enLecture ? { ...etapes[etapes.length - 1], libelle: lecture.texte, touchees: lecture.cibles } : etapes[pas];
  const termes: Termes3 = { S: ev.analyse.mineur, P: ev.analyse.majeur, M: ev.analyse.moyen };
  return (
    <section className="lf-ter-bloc" aria-label={titre ?? "Un diagramme de Venn, tracé pas à pas"}>
      {titre && <p className="lf-structure-titre"><TexteSur t={titre} l="po" /></p>}
      <SyllogismeColonne syllogisme={syllogisme} />
      <VennDessin termes={termes} regions={etape.regions} croix={etape.croix} cibles={new Set(etape.touchees)} titre={`Diagramme de Venn : S « ${termes.S} », P « ${termes.P} », M « ${termes.M} ». Étape ${pas + 1} sur ${dernier + 1}.`} />
      <div className="lf-pas lf-ter-pas">
        <button type="button" className="lf-bouton-rond" aria-label="Étape précédente" disabled={pas === 0} onClick={() => setPas(pas - 1)}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <span className="lf-legende lf-ter-compteur">
          Étape {pas + 1} sur {dernier + 1}
        </span>
        <button type="button" className="lf-bouton-rond" aria-label="Étape suivante" disabled={enLecture} onClick={() => setPas(pas + 1)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <p className="lf-p lf-ter-etape" aria-live="polite">
        {enLecture && <strong>Lecture de la conclusion. </strong>}
        {etape.libelle}
      </p>
      <p className="lf-legende">Les hachures marquent une région vide, la croix une région habitée ; des pointillés relient les régions d&apos;une croix posée sur une ligne (l&apos;une ou l&apos;autre). {enLecture ? "Les régions de la conclusion sont entourées en pointillés." : "Les régions touchées par cette étape sont entourées en pointillés."}</p>
      {legende && <p className="lf-legende"><TexteSur t={legende} l="po" /></p>}
    </section>
  );
}

/** Découpe une phrase en lignes d'au plus `max` caractères. */
function enLignes(t: string, max = 19): string[] {
  const mots = t.split(" ");
  const l: string[] = [];
  let cour = "";
  for (const m of mots) {
    if (cour && `${cour} ${m}`.length > max) {
      l.push(cour);
      cour = m;
    } else cour = cour ? `${cour} ${m}` : m;
  }
  if (cour) l.push(cour);
  return l;
}

const NOEUDS: Record<TypeCat, { x: number; y: number }> = { A: { x: 70, y: 90 }, E: { x: 290, y: 90 }, I: { x: 70, y: 200 }, O: { x: 290, y: 200 } };

/** Le carré logique des oppositions, dessiné ; on touche une forme pour voir ce qu'elle entraîne. */
export function ExplorateurCarre({ sujet = "S", predicat = "P", pointDeVue = "traditionnel", titre, legende }: { sujet?: string; predicat?: string; pointDeVue?: PointDeVue; titre?: string; legende?: string }) {
  const [pdv, setPdv] = useState<PointDeVue>(pointDeVue);
  const [choisi, setChoisi] = useState<TypeCat | null>(null);
  const [vraie, setVraie] = useState(true);
  const id = `c${useId().replace(/[^A-Za-z0-9]/g, "")}`;
  const relations = useMemo(() => carreDesOppositions(pdv), [pdv]);
  const rel = (a: TypeCat, b: TypeCat) => relations.find((r) => r.de === a && r.vers === b)!;
  const prop = (t: TypeCat) => lire({ type: t, sujet, predicat });
  const valeurs = choisi ? carreAttendu({ proposition: { type: choisi, sujet, predicat }, vraie, pointDeVue: pdv }) : null;
  const L = 360;
  const H = 288;
  const traits: { a: TypeCat; b: TypeCat; milieu: { x: number; y: number }; ancre?: "start" | "end" | "middle" }[] = [
    { a: "A", b: "E", milieu: { x: 180, y: 80 } },
    { a: "I", b: "O", milieu: { x: 180, y: 190 } },
    { a: "A", b: "I", milieu: { x: 78, y: 138 }, ancre: "start" },
    { a: "E", b: "O", milieu: { x: 282, y: 138 }, ancre: "end" },
    { a: "A", b: "O", milieu: { x: 180, y: 176 } },
    { a: "E", b: "I", milieu: { x: 180, y: 145 } },
  ];
  const r = 24;
  const pointe = (a: { x: number; y: number }, b: { x: number; y: number }, dec: number) => {
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    return { x: a.x + ((b.x - a.x) * dec) / d, y: a.y + ((b.y - a.y) * dec) / d };
  };
  return (
    <section className="lf-ter-bloc" aria-label={titre ?? "Le carré logique des oppositions"}>
      {titre && <p className="lf-structure-titre"><TexteSur t={titre} l="po" /></p>}
      <div className="lf-ter-segments" role="radiogroup" aria-label="Point de vue">
        {(["traditionnel", "booleen"] as PointDeVue[]).map((p) => (
          <button key={p} type="button" role="radio" aria-checked={pdv === p} className="lf-choix-formule lf-ter-option" onClick={() => setPdv(p)}>
            Point de vue {p === "booleen" ? "booléen" : "traditionnel"}
          </button>
        ))}
      </div>
      <figure className="lf-ter-carre">
        <svg viewBox={`0 0 ${L} ${H}`} width="100%" style={{ maxWidth: 460 }} role="group" aria-label="Le carré des oppositions : les formes A, E, I, O et les relations qui les lient">
          <defs>
            <marker id={`${id}-fl`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="lf-ter-fleche" />
            </marker>
          </defs>
          {traits.map(({ a, b, milieu, ancre }) => {
            const o = rel(a, b);
            const p1 = pointe(NOEUDS[a], NOEUDS[b], r + 3);
            const p2 = pointe(NOEUDS[b], NOEUDS[a], r + 3);
            const sens = o.relation === "subalternes" ? (o.implique === a ? "fin" : "debut") : o.relation === "contradictoires" ? "deux" : null;
            return (
              <g key={`${a}${b}`} className="lf-ter-relation" data-relation={o.relation} aria-hidden="true">
                <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} markerEnd={sens === "fin" || sens === "deux" ? `url(#${id}-fl)` : undefined} markerStart={sens === "debut" || sens === "deux" ? `url(#${id}-fl)` : undefined} />
                {(o.relation !== "contradictoires" || a === "A") && (
                  <text x={milieu.x} y={milieu.y} textAnchor={ancre ?? "middle"} className="lf-ter-relation-nom">
                    {o.relation}
                  </text>
                )}
              </g>
            );
          })}
          {TYPES.map((t) => {
            const n = NOEUDS[t];
            const haut = t === "A" || t === "E";
            const lignes = enLignes(prop(t));
            const v = valeurs && choisi !== t ? valeurs[t] : null;
            return (
              <g
                key={t}
                className={`lf-ter-noeud ${choisi === t ? "est-choisi" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={choisi === t}
                aria-label={`Forme ${t} : ${prop(t)}.${choisi === t ? ` Choisie : elle est supposée ${vraie ? "vraie" : "fausse"}.` : v ? ` Si ${choisi} est ${vraie ? "vraie" : "fausse"}, elle est ${MOTS_VALEUR[v]}.` : " Touche pour voir ce qu'elle entraîne."}`}
                onClick={() => setChoisi(choisi === t ? null : t)}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setChoisi(choisi === t ? null : t);
                  }
                }}
              >
                <circle cx={n.x} cy={n.y} r={r} className="lf-ter-noeud-rond" />
                <text x={n.x} y={n.y + (v ? -2 : 6)} textAnchor="middle" className="lf-ter-noeud-lettre">
                  {t}
                </text>
                {v && (
                  <text x={n.x} y={n.y + 14} textAnchor="middle" className="lf-ter-noeud-valeur">
                    {v === "vrai" ? "vraie" : v === "faux" ? "fausse" : "?"}
                  </text>
                )}
                {lignes.map((ligne, i) => (
                  <text key={i} x={n.x} y={haut ? n.y - r - 8 - 15 * (lignes.length - 1 - i) : n.y + r + 18 + 15 * i} textAnchor="middle" className="lf-ter-noeud-phrase">
                    {ligne}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </figure>
      <div className="lf-ter-segments">
        <span className="lf-legende">On suppose que la forme choisie est :</span>
        <span className="lf-segments" role="radiogroup" aria-label="Valeur supposée de la forme choisie">
          {[true, false].map((b) => (
            <button key={String(b)} type="button" role="radio" aria-checked={vraie === b} className="lf-segment lf-ter-segment-large" onClick={() => setVraie(b)}>
              {b ? "vraie" : "fausse"}
            </button>
          ))}
        </span>
      </div>
      <div className="lf-ter-reponse" aria-live="polite">
        {choisi && valeurs ? (
          <>
            <p className="lf-p">
              Si « {prop(choisi)} » est <strong>{vraie ? "vraie" : "fausse"}</strong> :
            </p>
            <Lignes
              l={autresTypes(choisi).map((u) => `${u} « ${prop(u)} » est ${MOTS_VALEUR[valeurs[u]]}. ${raisonCarre(choisi, u, vraie, pdv)}`)}
            />
          </>
        ) : (
          <p className="lf-legende">Touche une des quatre formes pour voir ce que sa vérité ou sa fausseté entraîne sur les trois autres.</p>
        )}
      </div>
      <ul className="lf-ter-cartes" aria-label="Les six relations du carré">
        {relations.map((o) => (
          <li key={`${o.de}${o.vers}`} className="lf-ter-carte">
            <strong>
              {o.de} et {o.vers} : {o.relation}
            </strong>
            <span>{o.explication}</span>
          </li>
        ))}
      </ul>
      {legende && <p className="lf-legende"><TexteSur t={legende} l="po" /></p>}
    </section>
  );
}

/** Un syllogisme en colonne, avec les termes majeur, mineur et moyen signalés, la figure et le mode. */
export function SyllogismeVue({ syllogisme, pointDeVue = "booleen", titre, legende }: { syllogisme: Syllogisme; pointDeVue?: PointDeVue; titre?: string; legende?: string }) {
  const ev = useMemo(() => evaluationDe(syllogisme, pointDeVue), [syllogisme, pointDeVue]);
  const a = ev.analyse;
  return (
    <section className="lf-ter-bloc" aria-label={titre ?? "Un syllogisme analysé"}>
      {titre && <p className="lf-structure-titre"><TexteSur t={titre} l="po" /></p>}
      <SyllogismeColonne syllogisme={syllogisme} signaler />
      <ul className="lf-ter-cartes" aria-label="L'analyse du syllogisme">
        <li className="lf-ter-carte" data-role="majeur">
          <strong>Terme majeur · P</strong>
          <span>« {a.majeur} » est le prédicat de la conclusion ; on le retrouve dans la majeure.</span>
        </li>
        <li className="lf-ter-carte" data-role="mineur">
          <strong>Terme mineur · S</strong>
          <span>« {a.mineur} » est le sujet de la conclusion ; on le retrouve dans la mineure.</span>
        </li>
        <li className="lf-ter-carte" data-role="moyen">
          <strong>Moyen terme · M</strong>
          <span>« {a.moyen} » est dans les deux prémisses et disparaît de la conclusion : c&apos;est lui qui relie S et P.</span>
        </li>
        <li className="lf-ter-carte">
          <strong>Figure {a.figure}</strong>
          <span>Le moyen terme est {placeDuMoyen(a.figure)}.</span>
        </li>
        <li className="lf-ter-carte">
          <strong>Mode {a.mode}</strong>
          <span>
            La majeure est de type {syllogisme.majeure.type}, la mineure de type {syllogisme.mineure.type}, la conclusion de type {syllogisme.conclusion.type}.{ev.nom ? ` Ce mode s'appelle ${ev.nom}.` : ""}
          </span>
        </li>
      </ul>
      {legende && <p className="lf-legende"><TexteSur t={legende} l="po" /></p>}
    </section>
  );
}
