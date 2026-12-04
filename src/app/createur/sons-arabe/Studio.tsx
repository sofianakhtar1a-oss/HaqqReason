"use client";

import { Check, ChevronLeft, ChevronRight, Mic, Play, RotateCcw, Square, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { aEnregistrer, GROUPES_STUDIO, type AEnregistrer, type GroupeStudio } from "@/lib/langues/arabe/sons/a-enregistrer";
import type { OrigineSon, StatutSon } from "@/lib/langues/arabe/sons/registre";
import { parler } from "@/lib/langues/voix";
import { garderPrise, preparerPrise, statuer } from "./actions";

export type SonStudio = { t: string; c: string; s: StatutSon; o: OrigineSon; n?: string; m: string; q?: string };

type Onglet = "enregistrer" | "valider" | "registre";

/* ---------- Le son : nettoyer la prise (silences, volume) et l'écrire en WAV ---------- */

/** Coupe les silences du début et de la fin, met le volume à niveau, passe en mono 24 kHz. */
async function nettoyer(brut: Blob): Promise<{ blob: Blob; type: string; duree: number } | null> {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  let tampon: AudioBuffer;
  try {
    tampon = await ctx.decodeAudioData(await brut.arrayBuffer());
  } finally {
    void ctx.close();
  }
  const n = tampon.length;
  const sr = tampon.sampleRate;
  const mono = new Float32Array(n);
  for (let c = 0; c < tampon.numberOfChannels; c++) {
    const d = tampon.getChannelData(c);
    for (let i = 0; i < n; i++) mono[i] += d[i] / tampon.numberOfChannels;
  }
  // L'enveloppe par fenêtres de 10 ms.
  const w = Math.max(1, Math.round(sr * 0.01));
  const enveloppe: number[] = [];
  let pic = 0;
  for (let i = 0; i < n; i += w) {
    const f = Math.min(n, i + w);
    let s = 0;
    for (let j = i; j < f; j++) s += mono[j] * mono[j];
    const r = Math.sqrt(s / (f - i));
    enveloppe.push(r);
    pic = Math.max(pic, r);
  }
  if (pic < 0.008) return null;
  const seuil = Math.max(pic * 0.06, 0.004);
  const a = enveloppe.findIndex((r) => r > seuil);
  let b = enveloppe.length - 1;
  while (b > a && enveloppe[b] <= seuil) b--;
  const debut = Math.max(0, a * w - Math.round(sr * 0.12));
  const fin = Math.min(n, (b + 1) * w + Math.round(sr * 0.2));
  const extrait = mono.slice(debut, fin);
  let max = 0;
  for (const x of extrait) max = Math.max(max, Math.abs(x));
  const gain = max > 0 ? Math.min(0.89 / max, 10) : 1;
  const cible = 24000;
  const hors = new OfflineAudioContext(1, Math.max(1, Math.ceil((extrait.length * cible) / sr)), cible);
  const source = hors.createBuffer(1, extrait.length, sr);
  source.getChannelData(0).set(extrait);
  const noeud = hors.createBufferSource();
  noeud.buffer = source;
  const g = hors.createGain();
  g.gain.value = gain;
  noeud.connect(g).connect(hors.destination);
  noeud.start();
  const rendu = (await hors.startRendering()).getChannelData(0);
  // Un fondu de 8 ms aux deux bouts : pas de clic.
  const fondu = Math.round(cible * 0.008);
  for (let i = 0; i < fondu && i < rendu.length; i++) {
    rendu[i] *= i / fondu;
    rendu[rendu.length - 1 - i] *= i / fondu;
  }
  return { blob: enWav(rendu, cible), type: "audio/wav", duree: rendu.length / cible };
}

function enWav(d: Float32Array, sr: number): Blob {
  const octets = new DataView(new ArrayBuffer(44 + d.length * 2));
  const ecrire = (o: number, s: string) => [...s].forEach((c, i) => octets.setUint8(o + i, c.charCodeAt(0)));
  ecrire(0, "RIFF");
  octets.setUint32(4, 36 + d.length * 2, true);
  ecrire(8, "WAVE");
  ecrire(12, "fmt ");
  octets.setUint32(16, 16, true);
  octets.setUint16(20, 1, true);
  octets.setUint16(22, 1, true);
  octets.setUint32(24, sr, true);
  octets.setUint32(28, sr * 2, true);
  octets.setUint16(32, 2, true);
  octets.setUint16(34, 16, true);
  ecrire(36, "data");
  octets.setUint32(40, d.length * 2, true);
  for (let i = 0; i < d.length; i++) octets.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 0x7fff, true);
  return new Blob([octets.buffer], { type: "audio/wav" });
}

function formatEnregistreur(): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  return ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"].find((t) => MediaRecorder.isTypeSupported(t));
}

/* ---------- Le studio ---------- */

export function Studio({ sonsInitiaux, base }: { sonsInitiaux: Record<string, SonStudio>; base: string }) {
  const [sons, setSons] = useState(sonsInitiaux);
  const [onglet, setOnglet] = useState<Onglet>("enregistrer");
  const liste = useMemo(() => aEnregistrer(), []);
  const faits = liste.filter((x) => sons[x.cle]?.s === "valide").length;
  const aValider = Object.entries(sons).filter(([, x]) => x.s === "a-valider");
  const valides = Object.values(sons).filter((x) => x.s === "valide").length;

  return (
    <div className="mt-8">
      <dl className="grid gap-3 sm:grid-cols-3">
        <div className="verre rounded-3xl p-5">
          <dt className="text-sm text-encre-douce">Alphabet enregistré</dt>
          <dd className="mt-1 font-display text-3xl font-bold">
            {faits} <span className="text-lg font-normal text-encre-douce">/ {liste.length}</span>
          </dd>
        </div>
        <div className="verre rounded-3xl p-5">
          <dt className="text-sm text-encre-douce">À valider</dt>
          <dd className="mt-1 font-display text-3xl font-bold">{aValider.length}</dd>
        </div>
        <div className="verre rounded-3xl p-5">
          <dt className="text-sm text-encre-douce">Sons validés (tous)</dt>
          <dd className="mt-1 font-display text-3xl font-bold">{valides}</dd>
        </div>
      </dl>

      <div role="tablist" aria-label="Le studio" className="mt-8 flex flex-wrap gap-2">
        {(
          [
            ["enregistrer", "Enregistrer l'alphabet"],
            ["valider", `File de validation (${aValider.length})`],
            ["registre", "Tous les sons"],
          ] as const
        ).map(([id, nom]) => (
          <button key={id} type="button" role="tab" aria-selected={onglet === id} className={`bouton ${onglet === id ? "bouton-principal" : ""}`} onClick={() => setOnglet(id)}>
            {nom}
          </button>
        ))}
      </div>

      {onglet === "enregistrer" && <Enregistrer liste={liste} sons={sons} base={base} surGarde={(cle, x) => setSons((s) => ({ ...s, [cle]: x }))} />}
      {onglet === "valider" && <FileValidation sons={sons} base={base} surStatut={(cle, x) => setSons((s) => ({ ...s, [cle]: x }))} />}
      {onglet === "registre" && <Registre sons={sons} base={base} surStatut={(cle, x) => setSons((s) => ({ ...s, [cle]: x }))} />}
    </div>
  );
}

function Enregistrer({ liste, sons, base, surGarde }: { liste: AEnregistrer[]; sons: Record<string, SonStudio>; base: string; surGarde: (cle: string, x: SonStudio) => void }) {
  const [groupe, setGroupe] = useState<GroupeStudio | "tout">("tout");
  const [manquants, setManquants] = useState(true);
  const visibles = useMemo(() => liste.filter((x) => (groupe === "tout" || x.groupe === groupe) && (!manquants || sons[x.cle]?.s !== "valide")), [liste, groupe, manquants, sons]);
  const [index, setIndex] = useState(0);
  const element = visibles[Math.min(index, Math.max(0, visibles.length - 1))];
  const [etat, setEtat] = useState<"pret" | "enregistre" | "prise" | "envoi">("pret");
  const [prise, setPrise] = useState<{ blob: Blob; type: string; url: string; duree: number } | null>(null);
  const [message, setMessage] = useState("");
  const enregistreur = useRef<MediaRecorder | null>(null);
  const flux = useRef<MediaStream | null>(null);
  const morceaux = useRef<Blob[]>([]);
  const lecteur = useRef<HTMLAudioElement | null>(null);

  // On libère le micro en quittant la page.
  useEffect(() => () => flux.current?.getTracks().forEach((p) => p.stop()), []);

  const oublierPrise = () => {
    if (prise) URL.revokeObjectURL(prise.url);
    setPrise(null);
    setEtat("pret");
  };

  const aller = (pas: number) => {
    oublierPrise();
    setMessage("");
    setIndex((i) => Math.max(0, Math.min(visibles.length - 1, i + pas)));
  };

  async function commencer() {
    setMessage("");
    try {
      flux.current ??= await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
    } catch {
      setMessage("Le micro est refusé. Autorise-le pour ce site dans les réglages du navigateur, puis recommence.");
      return;
    }
    const type = formatEnregistreur();
    const r = new MediaRecorder(flux.current, type ? { mimeType: type } : undefined);
    morceaux.current = [];
    r.ondataavailable = (e) => {
      if (e.data.size) morceaux.current.push(e.data);
    };
    r.onstop = async () => {
      const brut = new Blob(morceaux.current, { type: r.mimeType || type || "audio/webm" });
      let propre: { blob: Blob; type: string; duree: number } | null = null;
      try {
        propre = await nettoyer(brut);
      } catch {
        propre = null;
      }
      if (!propre) {
        setMessage("Je n'ai presque rien entendu. Rapproche-toi du micro et recommence.");
        setEtat("pret");
        return;
      }
      setPrise({ ...propre, url: URL.createObjectURL(propre.blob) });
      setEtat("prise");
    };
    enregistreur.current = r;
    r.start();
    setEtat("enregistre");
  }

  function arreter() {
    enregistreur.current?.stop();
  }

  function reecouter() {
    if (!prise) return;
    lecteur.current?.pause();
    lecteur.current = new Audio(prise.url);
    void lecteur.current.play();
  }

  async function garder() {
    if (!prise || !element) return;
    setEtat("envoi");
    setMessage("Envoi du son…");
    const p = await preparerPrise({ dit: element.dit, type: prise.type });
    if (!p.ok) {
      setMessage(p.message);
      setEtat("prise");
      return;
    }
    const envoi = await fetch(p.url, { method: "PUT", headers: { "content-type": p.type, "cache-control": "max-age=31536000", "x-upsert": "true" }, body: prise.blob }).catch(() => null);
    if (!envoi?.ok) {
      setMessage("L'envoi a échoué. Vérifie la connexion, puis réessaie.");
      setEtat("prise");
      return;
    }
    const g = await garderPrise({ dit: element.dit, chemin: p.chemin });
    if (!g.ok) {
      setMessage(g.message);
      setEtat("prise");
      return;
    }
    surGarde(g.cle, { t: element.dit, c: p.chemin, s: "valide", o: "enregistrement", m: new Date().toISOString() });
    URL.revokeObjectURL(prise.url);
    setPrise(null);
    setEtat("pret");
    setMessage(`Gardé : ${element.texte}`);
    // La liste « ce qui manque » vient de perdre cet élément : l'index montre déjà le suivant.
    if (!manquants) setIndex((i) => Math.min(visibles.length - 1, i + 1));
  }

  // Espace : enregistrer / arrêter ; Entrée : garder ; flèches : passer.
  const raccourcis = useRef({ commencer, arreter, garder, aller, etat });
  useEffect(() => {
    raccourcis.current = { commencer, arreter, garder, aller, etat };
  });
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable]")) return;
      const r = raccourcis.current;
      if (e.key === " ") {
        e.preventDefault();
        if (r.etat === "enregistre") r.arreter();
        else if (r.etat === "pret" || r.etat === "prise") void r.commencer();
      } else if (e.key === "Enter" && r.etat === "prise") {
        e.preventDefault();
        void r.garder();
      } else if (e.key === "ArrowRight" && r.etat !== "enregistre") r.aller(1);
      else if (e.key === "ArrowLeft" && r.etat !== "enregistre") r.aller(-1);
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, []);

  const existant = element ? sons[element.cle] : undefined;

  return (
    <section className="mt-6" aria-label="Enregistrer l'alphabet">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm">
          Partie
          <select className="champ" value={groupe} onChange={(e) => { setGroupe(e.target.value as GroupeStudio | "tout"); setIndex(0); oublierPrise(); }}>
            <option value="tout">Tout ({liste.length})</option>
            {GROUPES_STUDIO.map((g) => (
              <option key={g} value={g}>
                {g} ({liste.filter((x) => x.groupe === g).length})
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={manquants} onChange={(e) => { setManquants(e.target.checked); setIndex(0); oublierPrise(); }} />
          Seulement ce qui manque
        </label>
      </div>

      {!element ? (
        <p className="verre mt-6 rounded-3xl p-6">Tout est enregistré dans cette partie. Qu&apos;Allah te récompense.</p>
      ) : (
        <div className="verre mt-6 rounded-3xl p-6">
          <p className="text-sm text-encre-douce">
            {element.groupe} · {Math.min(index, visibles.length - 1) + 1} sur {visibles.length}
          </p>
          <p lang="ar" dir="rtl" className="font-arabe mt-4 text-center text-6xl leading-relaxed">
            {element.texte}
          </p>
          <p className="mt-3 text-center text-lg">{element.aide}</p>
          {element.dit !== element.texte && (
            <p className="mt-1 text-center text-sm text-encre-douce">
              À dire exactement : <span lang="ar" dir="rtl" className="font-arabe text-xl">{element.dit}</span>
            </p>
          )}
          {existant && (
            <p className="mt-3 text-center text-sm">
              Déjà un son ({existant.s === "valide" ? "validé" : existant.s === "refuse" ? "refusé" : "à valider"}).{" "}
              <button type="button" className="underline" onClick={() => void new Audio(`${base}${existant.c}`).play()}>
                L&apos;écouter
              </button>
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {etat !== "enregistre" ? (
              <button type="button" className="bouton bouton-principal" onClick={() => void commencer()} disabled={etat === "envoi"}>
                <Mic className="size-5" aria-hidden="true" />
                {prise ? "Refaire la prise" : "Enregistrer"}
              </button>
            ) : (
              <button type="button" className="bouton bouton-principal" onClick={arreter}>
                <Square className="size-5 motion-safe:animate-pulse" aria-hidden="true" />
                Arrêter
              </button>
            )}
            {prise && etat !== "enregistre" && (
              <>
                <button type="button" className="bouton" onClick={reecouter}>
                  <Play className="size-5" aria-hidden="true" />
                  Réécouter ({prise.duree.toFixed(1)} s)
                </button>
                <button type="button" className="bouton bouton-principal" onClick={() => void garder()} disabled={etat === "envoi"}>
                  <Check className="size-5" aria-hidden="true" />
                  Garder
                </button>
                <button type="button" className="bouton" onClick={oublierPrise} disabled={etat === "envoi"}>
                  <RotateCcw className="size-5" aria-hidden="true" />
                  Jeter
                </button>
              </>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button type="button" className="bouton" onClick={() => aller(-1)} disabled={index === 0 || etat === "enregistre"}>
              <ChevronLeft className="size-5" aria-hidden="true" />
              Précédent
            </button>
            <button type="button" className="bouton" onClick={() => aller(1)} disabled={index >= visibles.length - 1 || etat === "enregistre"}>
              Suivant
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-4 text-center">
            <button type="button" className="text-sm underline" onClick={() => void parler(element.texte, 0.8, "ar", element.options)}>
              Entendre ce que l&apos;élève entend aujourd&apos;hui
            </button>
          </p>
          <p className="mt-4 text-center text-sm text-encre-douce">Clavier : Espace pour enregistrer ou arrêter, Entrée pour garder, flèches pour passer.</p>
        </div>
      )}
      <p role="status" aria-live="polite" className="mt-4 min-h-6 text-center">
        {message}
      </p>
    </section>
  );
}

function LigneSon({ cle, x, base, surStatut }: { cle: string; x: SonStudio; base: string; surStatut: (cle: string, x: SonStudio) => void }) {
  const [commentaire, setCommentaire] = useState(x.n ?? "");
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState("");
  async function decider(statut: StatutSon) {
    setOccupe(true);
    setErreur("");
    const r = await statuer({ cle, statut, commentaire });
    setOccupe(false);
    if (!r.ok) return setErreur(r.message);
    surStatut(cle, { ...x, s: statut, n: commentaire.trim() || undefined, m: new Date().toISOString() });
  }
  return (
    <li className="verre flex flex-wrap items-center gap-3 rounded-2xl p-4">
      <button type="button" className="bouton" onClick={() => void new Audio(`${base}${x.c}`).play()} aria-label={`Écouter ${x.t}`}>
        <Play className="size-5" aria-hidden="true" />
      </button>
      <span lang="ar" dir="rtl" className="font-arabe min-w-24 flex-1 text-2xl">
        {x.t}
      </span>
      <span className="text-sm text-encre-douce">{x.o === "enregistrement" ? "Enregistré" : x.o === "generation" ? "Voix générée" : "Source"}</span>
      <input className="champ min-w-40 flex-1" placeholder="Commentaire (facultatif)" value={commentaire} onChange={(e) => setCommentaire(e.target.value)} aria-label="Commentaire" />
      <button type="button" className="bouton" data-actif={x.s === "valide" || undefined} disabled={occupe} onClick={() => void decider("valide")} aria-label="Valider : la prononciation est juste">
        <Check className="size-5 text-emeraude" aria-hidden="true" />
      </button>
      <button type="button" className="bouton" data-actif={x.s === "refuse" || undefined} disabled={occupe} onClick={() => void decider("refuse")} aria-label="Refuser : la prononciation est fausse">
        <X className="size-5 text-danger" aria-hidden="true" />
      </button>
      {erreur && <span className="w-full text-sm">{erreur}</span>}
    </li>
  );
}

function FileValidation({ sons, base, surStatut }: { sons: Record<string, SonStudio>; base: string; surStatut: (cle: string, x: SonStudio) => void }) {
  const [serie, setSerie] = useState(0);
  const file = Object.entries(sons).filter(([, x]) => x.s === "a-valider");
  const morceau = file.slice(serie * 50, serie * 50 + 50);
  if (!file.length)
    return <p className="verre mt-6 rounded-3xl p-6">Rien à valider pour l&apos;instant. Les sons générés par une voix de synthèse arriveront ici : ✓ s&apos;ils sont justes, ✗ sinon.</p>;
  return (
    <section className="mt-6" aria-label="File de validation">
      <p className="text-encre-douce">
        Série {serie + 1} sur {Math.ceil(file.length / 50)} : écoute chaque son ; ✓ s&apos;il est parfaitement juste, ✗ s&apos;il y a la moindre faute (dis laquelle en commentaire).
      </p>
      <ul className="mt-4 grid gap-2">
        {morceau.map(([cle, x]) => (
          <LigneSon key={cle} cle={cle} x={x} base={base} surStatut={surStatut} />
        ))}
      </ul>
      <div className="mt-4 flex gap-3">
        <button type="button" className="bouton" disabled={serie === 0} onClick={() => setSerie((s) => s - 1)}>
          Série précédente
        </button>
        <button type="button" className="bouton" disabled={(serie + 1) * 50 >= file.length} onClick={() => setSerie((s) => s + 1)}>
          Série suivante
        </button>
      </div>
    </section>
  );
}

function Registre({ sons, base, surStatut }: { sons: Record<string, SonStudio>; base: string; surStatut: (cle: string, x: SonStudio) => void }) {
  const [filtre, setFiltre] = useState<StatutSon | "tout">("tout");
  const [page, setPage] = useState(0);
  const tous = Object.entries(sons)
    .filter(([, x]) => filtre === "tout" || x.s === filtre)
    .sort((a, b) => b[1].m.localeCompare(a[1].m));
  const morceau = tous.slice(page * 50, page * 50 + 50);
  return (
    <section className="mt-6" aria-label="Tous les sons">
      <label className="flex items-center gap-2 text-sm">
        Montrer
        <select className="champ" value={filtre} onChange={(e) => { setFiltre(e.target.value as StatutSon | "tout"); setPage(0); }}>
          <option value="tout">Tout ({Object.keys(sons).length})</option>
          <option value="valide">Validés</option>
          <option value="a-valider">À valider</option>
          <option value="refuse">Refusés</option>
        </select>
      </label>
      {!tous.length ? (
        <p className="verre mt-6 rounded-3xl p-6">Aucun son ici pour l&apos;instant.</p>
      ) : (
        <ul className="mt-4 grid gap-2">
          {morceau.map(([cle, x]) => (
            <LigneSon key={cle} cle={cle} x={x} base={base} surStatut={surStatut} />
          ))}
        </ul>
      )}
      {tous.length > 50 && (
        <div className="mt-4 flex gap-3">
          <button type="button" className="bouton" disabled={page === 0} onClick={() => setPage((s) => s - 1)}>
            Précédents
          </button>
          <button type="button" className="bouton" disabled={(page + 1) * 50 >= tous.length} onClick={() => setPage((s) => s + 1)}>
            Suivants
          </button>
        </div>
      )}
    </section>
  );
}
