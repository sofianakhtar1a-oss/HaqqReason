"use client";

import { symboleSeul } from "@/lib/logique-formelle/syntaxe/meta";
import { Delete, Keyboard, MoveLeft, MoveRight } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { analyser } from "@/lib/logique-formelle/syntaxe/analyseur";
import type { LangageId } from "@/lib/logique-formelle/syntaxe/langages";
import { RACCOURCIS } from "@/lib/logique-formelle/syntaxe/symboles";
import { Formule } from "./Formule";

/*
 * Le champ où l'on tape une formule, avec le clavier logique. Au doigt : les touches du clavier à l'écran
 * (le clavier du téléphone reste caché, sauf si on le demande). Au clavier : on tape directement, et les
 * raccourcis se convertissent pendant la frappe (-> devient →, [] devient □…). Sous le champ, la formule
 * se dessine en couleurs, ou l'erreur s'affiche.
 */

/** Les raccourcis convertis pendant la frappe : pas ceux qui sont le début d'un autre (<= avant <=>). */
const EN_DIRECT = RACCOURCIS.filter(([r]) => !["<=", "&&", "||"].includes(r));

export function convertir(texte: string, curseur: number): { texte: string; curseur: number } {
  let t = texte;
  let c = curseur;
  for (let i = 0; i < t.length; i++) {
    const trouve = EN_DIRECT.find(([r]) => t.startsWith(r, i));
    if (!trouve) continue;
    const [r, s] = trouve;
    t = t.slice(0, i) + s + t.slice(i + r.length);
    if (c > i) c = Math.max(i + s.length, c - (r.length - s.length));
    i += s.length - 1;
  }
  return { texte: t, curseur: c };
}

type Touche = { t: string; insere?: string; nom: string };

const CONNECTEURS: Touche[] = [
  { t: "¬", nom: "non" },
  { t: "∧", nom: "et" },
  { t: "∨", nom: "ou" },
  { t: "→", nom: "implique" },
  { t: "↔", nom: "si et seulement si" },
  { t: "⊕", nom: "ou exclusif" },
  { t: "↑", nom: "barre de Sheffer" },
  { t: "↓", nom: "flèche de Peirce" },
  { t: "⊤", nom: "vrai" },
  { t: "⊥", nom: "faux" },
  { t: "(", nom: "parenthèse ouvrante" },
  { t: ")", nom: "parenthèse fermante" },
];
const QUANTIFICATEURS: Touche[] = [
  { t: "∀", nom: "pour tout" },
  { t: "∃", nom: "il existe" },
  { t: "∃!", nom: "il existe un unique" },
  { t: "=", nom: "égal" },
  { t: "≠", nom: "différent" },
  { t: "x", nom: "x" },
  { t: "y", nom: "y" },
  { t: "z", nom: "z" },
  { t: ",", nom: "virgule" },
];
const MODAUX: Record<string, Touche[]> = {
  modale: [
    { t: "□", nom: "nécessaire" },
    { t: "◇", nom: "possible" },
    { t: "⥽", nom: "implique strictement" },
  ],
  "modale-po": [
    { t: "□", nom: "nécessaire" },
    { t: "◇", nom: "possible" },
  ],
  temporelle: [
    { t: "G", insere: "G", nom: "toujours à l'avenir" },
    { t: "F", insere: "F", nom: "un jour à l'avenir" },
    { t: "H", insere: "H", nom: "toujours dans le passé" },
    { t: "P", insere: "P", nom: "un jour dans le passé" },
    { t: "U", insere: " U ", nom: "jusqu'à ce que" },
    { t: "S", insere: " S ", nom: "depuis" },
  ],
  ltl: [
    { t: "X", insere: "X", nom: "à l'instant suivant" },
    { t: "F", insere: "F", nom: "un jour" },
    { t: "G", insere: "G", nom: "toujours" },
    { t: "U", insere: " U ", nom: "jusqu'à ce que" },
    { t: "R", insere: " R ", nom: "relâche" },
    { t: "W", insere: " W ", nom: "jusqu'à (faible)" },
  ],
  ctl: [
    { t: "AX", nom: "sur tout chemin, au suivant" },
    { t: "EX", nom: "sur un chemin, au suivant" },
    { t: "AF", nom: "inévitablement" },
    { t: "EF", nom: "possiblement un jour" },
    { t: "AG", nom: "toujours, quoi qu'il arrive" },
    { t: "EG", nom: "possiblement toujours" },
    { t: "A[", insere: "A[ U ]", nom: "sur tout chemin, jusqu'à" },
    { t: "E[", insere: "E[ U ]", nom: "sur un chemin, jusqu'à" },
  ],
  epistemique: [
    { t: "Kₐ", insere: "K_a ", nom: "a sait que" },
    { t: "K_b", insere: "K_b ", nom: "b sait que" },
    { t: "Bₐ", insere: "B_a ", nom: "a croit que" },
    { t: "E", insere: "E ", nom: "tous savent" },
    { t: "C", insere: "C ", nom: "connaissance commune" },
    { t: "D", insere: "D ", nom: "connaissance distribuée" },
    { t: "[!", insere: "[!]", nom: "annonce publique" },
  ],
  deontique: [
    { t: "O", insere: "O", nom: "obligatoire" },
    { t: "P", insere: "P", nom: "permis" },
    { t: "F", insere: "F", nom: "interdit" },
  ],
  dynamique: [
    { t: "[", nom: "boîte d'un programme" },
    { t: "]", nom: "fin de boîte" },
    { t: "⟨", nom: "diamant d'un programme" },
    { t: "⟩", nom: "fin de diamant" },
    { t: ";", nom: "puis" },
    { t: "∪", nom: "ou bien (choix)" },
    { t: "*", nom: "répéter" },
    { t: "?", nom: "test" },
  ],
  conditionnelle: [
    { t: "□→", nom: "si c'était…, ce serait…" },
    { t: "◇→", nom: "si c'était…, ce pourrait être…" },
    { t: "□", nom: "nécessaire" },
    { t: "◇", nom: "possible" },
  ],
  floue: [
    { t: "⊗", nom: "et (fort)" },
    { t: "⊕", nom: "ou (fort)" },
  ],
  pertinence: [{ t: "∘", nom: "fusion" }],
  libre: [{ t: "E!", nom: "existe" }],
};

const PREMIER_ORDRE = new Set<LangageId>(["po", "so", "modale-po", "libre"]);

export type ProprietesChamp = {
  valeur: string;
  onChange: (v: string) => void;
  l?: LangageId;
  /** Les lettres proposées en premier (celles du dictionnaire de l'exercice). */
  lettres?: string[];
  etiquette: string;
  onValider?: () => void;
  desactive?: boolean;
  /** Une erreur affichée par la correction (en plus de l'analyse en direct). */
  enErreur?: boolean;
};

export function ChampFormule({ valeur, onChange, l = "prop", lettres, etiquette, onValider, desactive, enErreur }: ProprietesChamp) {
  const id = useId();
  const champ = useRef<HTMLInputElement>(null);
  const [onglet, setOnglet] = useState(0);
  const [telephone, setTelephone] = useState(false);
  const [tactile, setTactile] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(pointer: coarse)");
    const maj = () => setTactile(m.matches);
    maj();
    m.addEventListener("change", maj);
    return () => m.removeEventListener("change", maj);
  }, []);

  const analyse = useMemo(() => (valeur.trim() ? analyser(valeur, l) : null), [valeur, l]);

  const groupes = useMemo(() => {
    const g: { nom: string; touches: Touche[] }[] = [{ nom: "Connecteurs", touches: CONNECTEURS }];
    if (PREMIER_ORDRE.has(l)) g.push({ nom: "Quantificateurs", touches: QUANTIFICATEURS });
    if (MODAUX[l]) g.push({ nom: "Opérateurs", touches: MODAUX[l] });
    const lettresTouches = (lettres && lettres.length ? lettres : PREMIER_ORDRE.has(l) ? ["F", "G", "H", "R", "a", "b", "c"] : ["p", "q", "r", "s", "t"]).map((x) => ({ t: x, nom: x }));
    g.push({ nom: "Lettres", touches: [...lettresTouches, { t: "₁", insere: "₁", nom: "indice 1" }, { t: "₂", insere: "₂", nom: "indice 2" }, { t: "'", nom: "prime" }] });
    return g;
  }, [l, lettres]);

  const inserer = (texte: string) => {
    const el = champ.current;
    const debut = el?.selectionStart ?? valeur.length;
    const fin = el?.selectionEnd ?? valeur.length;
    // « [!] » ou « A[ U ] » : le curseur se place au bon endroit.
    let place = texte.length;
    if (texte === "[!]") place = 2;
    if (texte === "A[ U ]" || texte === "E[ U ]") place = 2;
    const suivant = valeur.slice(0, debut) + texte + valeur.slice(fin);
    onChange(suivant);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus({ preventScroll: true });
      const c = debut + place;
      el.setSelectionRange(c, c);
    });
  };

  const action = (a: "effacer" | "gauche" | "droite" | "vider") => {
    const el = champ.current;
    const debut = el?.selectionStart ?? valeur.length;
    const fin = el?.selectionEnd ?? valeur.length;
    let c = debut;
    if (a === "effacer") {
      if (debut !== fin) {
        onChange(valeur.slice(0, debut) + valeur.slice(fin));
      } else if (debut > 0) {
        // Un caractère composé (∃!, □→) s'efface d'un coup.
        const deux = valeur.slice(debut - 2, debut);
        const n = deux === "∃!" || deux === "□→" || deux === "◇→" ? 2 : 1;
        onChange(valeur.slice(0, debut - n) + valeur.slice(debut));
        c = debut - n;
      }
    } else if (a === "gauche") c = Math.max(0, debut - 1);
    else if (a === "droite") c = Math.min(valeur.length, fin + 1);
    else {
      onChange("");
      c = 0;
    }
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus({ preventScroll: true });
      el.setSelectionRange(c, c);
    });
  };

  return (
    <div className={`lf-champ ${analyse && !analyse.ok ? "est-fausse" : ""} ${enErreur ? "est-fausse" : ""}`}>
      <label htmlFor={id} className="lf-visuellement-cache">
        {etiquette}
      </label>
      <input
        id={id}
        ref={champ}
        className="lf-champ-saisie"
        value={valeur}
        disabled={desactive}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        inputMode={tactile && !telephone ? "none" : "text"}
        placeholder="Écris la formule…"
        aria-describedby={`${id}-apercu`}
        aria-invalid={Boolean(analyse && !analyse.ok)}
        onChange={(e) => {
          const { texte, curseur } = convertir(e.target.value, e.target.selectionStart ?? e.target.value.length);
          onChange(texte);
          if (texte !== e.target.value)
            requestAnimationFrame(() => {
              champ.current?.setSelectionRange(curseur, curseur);
            });
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && onValider) {
            e.preventDefault();
            onValider();
          }
        }}
      />
      <div id={`${id}-apercu`} className="lf-champ-apercu" aria-live="polite">
        {analyse && analyse.ok && <Formule f={analyse.valeur} l={l} />}
        {analyse && !analyse.ok && (
          <span className="lf-champ-erreur">
            {analyse.erreur.message}
            {valeur.length > 1 && analyse.erreur.debut < valeur.length && (
              <>
                {" "}
                (à la position {analyse.erreur.debut + 1} : « {valeur.slice(analyse.erreur.debut, analyse.erreur.fin) || " "} »)
              </>
            )}
          </span>
        )}
      </div>
      {!desactive && (
        <div className="lf-clavier" role="group" aria-label="Clavier logique">
          <div className="lf-clavier-onglets" role="tablist" aria-label="Groupes de symboles">
            {groupes.map((g, i) => (
              <button key={g.nom} type="button" role="tab" aria-selected={onglet === i} className="lf-clavier-onglet" onClick={() => setOnglet(i)}>
                {g.nom}
              </button>
            ))}
            {tactile && (
              <button type="button" className="lf-clavier-onglet" aria-pressed={telephone} onClick={() => setTelephone(!telephone)} style={{ marginLeft: "auto" }}>
                <Keyboard size={15} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }} />
                {telephone ? "Clavier logique seul" : "Clavier du téléphone"}
              </button>
            )}
          </div>
          <div className="lf-touches" role="tabpanel">
            {(groupes[onglet] ?? groupes[0]).touches.map((t) => (
              <button
                key={t.t}
                type="button"
                className="lf-touche"
                data-f={symboleSeul(t.t)?.famille}
                aria-label={t.nom}
                title={t.nom}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => inserer(t.insere ?? t.t)}
              >
                {t.t}
              </button>
            ))}
            <button type="button" className="lf-touche est-action" aria-label="Déplacer le curseur à gauche" onPointerDown={(e) => e.preventDefault()} onClick={() => action("gauche")}>
              <MoveLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="lf-touche est-action" aria-label="Déplacer le curseur à droite" onPointerDown={(e) => e.preventDefault()} onClick={() => action("droite")}>
              <MoveRight size={18} aria-hidden="true" />
            </button>
            <button type="button" className="lf-touche est-action" aria-label="Espace" onPointerDown={(e) => e.preventDefault()} onClick={() => inserer(" ")}>
              espace
            </button>
            <button type="button" className="lf-touche est-action" aria-label="Effacer le caractère avant le curseur" onPointerDown={(e) => e.preventDefault()} onClick={() => action("effacer")}>
              <Delete size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
