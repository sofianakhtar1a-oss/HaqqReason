"use client";

import { Check, ChevronLeft, ChevronRight, Mic, Play, RotateCcw, Square, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { aEnregistrer, GROUPES_STUDIO, type AEnregistrer, type GroupeStudio } from "@/lib/langues/arabe/sons/a-enregistrer";
import { LECONS_VIDEO } from "@/lib/langues/arabe/sons/lecons-video";
import { prixEstime, VOIX_GENEREES, type IdVoixGeneree } from "@/lib/langues/arabe/sons/voix-generees";
import type { OrigineSon, StatutSon } from "@/lib/langues/arabe/sons/registre";
import { parler } from "@/lib/langues/voix";
import { garderPrise, preparerPrise, statuer } from "./actions";

export type SonStudio = { t: string; c: string; s: StatutSon; o: OrigineSon; n?: string; m: string; q?: string };

type Onglet = "enregistrer" | "generer" | "valider" | "registre";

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

export type Comptes = { valide: number; "a-valider": number; refuse: number };

export function Studio({ sonsInitiaux, base, comptesInitiaux }: { sonsInitiaux: Record<string, SonStudio>; base: string; comptesInitiaux: Comptes }) {
  const [sons, setSons] = useState(sonsInitiaux);
  const [comptes, setComptes] = useState(comptesInitiaux);
  const [onglet, setOnglet] = useState<Onglet>("enregistrer");
  const liste = useMemo(() => aEnregistrer(), []);
  const faits = liste.filter((x) => sons[x.cle]?.s === "valide").length;
  // Un statut change : on ajuste les compteurs sans tout recharger.
  const surStatut = (cle: string, avant: StatutSon | undefined, x: SonStudio) => {
    setSons((s) => (s[cle] || x.o !== "generation" ? { ...s, [cle]: x } : s));
    setComptes((c) => ({ ...c, ...(avant ? { [avant]: c[avant] - 1 } : {}), [x.s]: c[x.s] + 1 - (avant === x.s ? 1 : 0) }));
  };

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
          <dd className="mt-1 font-display text-3xl font-bold">{comptes["a-valider"]}</dd>
        </div>
        <div className="verre rounded-3xl p-5">
          <dt className="text-sm text-encre-douce">Sons validés (tous)</dt>
          <dd className="mt-1 font-display text-3xl font-bold">{comptes.valide}</dd>
        </div>
      </dl>

      <div role="tablist" aria-label="Le studio" className="mt-8 flex flex-wrap gap-2">
        {(
          [
            ["enregistrer", "Enregistrer l'alphabet"],
            ["generer", "Voix générée"],
            ["valider", `File de validation (${comptes["a-valider"]})`],
            ["registre", "Tous les sons"],
          ] as const
        ).map(([id, nom]) => (
          <button key={id} type="button" role="tab" aria-selected={onglet === id} className={`bouton ${onglet === id ? "bouton-principal" : ""}`} onClick={() => setOnglet(id)}>
            {nom}
          </button>
        ))}
      </div>

      {onglet === "enregistrer" && (
        <Enregistrer
          liste={liste}
          sons={sons}
          base={base}
          surGarde={(cle, x) => {
            const avant = sons[cle]?.s;
            setSons((s) => ({ ...s, [cle]: x }));
            setComptes((c) => ({ ...c, ...(avant ? { [avant]: c[avant] - 1 } : {}), valide: c.valide + 1 - (avant === "valide" ? 1 : 0) }));
          }}
        />
      )}
      {onglet === "generer" && <Generer surLot={(n) => setComptes((c) => ({ ...c, "a-valider": c["a-valider"] + n }))} />}
      {onglet === "valider" && <ListeSons statutFixe="a-valider" base={base} surStatut={surStatut} />}
      {onglet === "registre" && <ListeSons base={base} surStatut={surStatut} />}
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
          {element.lettre && (
            <p className="mt-2 text-center text-sm">
              <a className="underline" href={LECONS_VIDEO[element.lettre].url} target="_blank" rel="noopener noreferrer">
                Écouter d&apos;abord le professeur (leçon vidéo n° {LECONS_VIDEO[element.lettre].n}, Al Jazeera Learning)
              </a>
            </p>
          )}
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

function LigneSon({ cle, x, base, surStatut }: { cle: string; x: SonStudio; base: string; surStatut: (cle: string, avant: StatutSon | undefined, x: SonStudio) => void }) {
  const [commentaire, setCommentaire] = useState(x.n ?? "");
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState("");
  async function decider(statut: StatutSon) {
    setOccupe(true);
    setErreur("");
    const r = await statuer({ cle, statut, commentaire });
    setOccupe(false);
    if (!r.ok) return setErreur(r.message);
    surStatut(cle, x.s, { ...x, s: statut, n: commentaire.trim() || undefined, m: new Date().toISOString() });
  }
  return (
    <li className="verre flex flex-wrap items-center gap-3 rounded-2xl p-4" data-statut={x.s}>
      <button type="button" className="bouton" onClick={() => void new Audio(`${base}${x.c}`).play()} aria-label={`Écouter ${x.t}`}>
        <Play className="size-5" aria-hidden="true" />
      </button>
      <span lang="ar" dir="rtl" className="font-arabe min-w-24 flex-1 text-2xl">
        {x.t}
      </span>
      <span className="text-sm text-encre-douce">
        {x.o === "enregistrement" ? "Enregistré" : x.o === "generation" ? (x.q ?? "Voix générée") : "Source"}
        {x.s === "valide" ? " · validé" : x.s === "refuse" ? " · refusé" : ""}
      </span>
      <input className="champ min-w-40 flex-1" placeholder="Commentaire (facultatif)" value={commentaire} onChange={(e) => setCommentaire(e.target.value)} aria-label="Commentaire" />
      <button type="button" className="bouton" data-actif={x.s === "valide" || undefined} disabled={occupe} onClick={() => void decider("valide")} aria-label="Valider : la prononciation est parfaitement juste">
        <Check className="size-5 text-emeraude" aria-hidden="true" />
      </button>
      <button type="button" className="bouton" data-actif={x.s === "refuse" || undefined} disabled={occupe} onClick={() => void decider("refuse")} aria-label="Refuser : il y a une faute">
        <X className="size-5 text-danger" aria-hidden="true" />
      </button>
      {erreur && <span className="w-full text-sm">{erreur}</span>}
    </li>
  );
}

type PageSons = { total: number; page: number; parPage: number; sons: (SonStudio & { cle: string })[] };

/** Une liste de sons lue par pages de 50 : la file de validation, ou tous les sons (filtrables). */
function ListeSons({ statutFixe, base, surStatut }: { statutFixe?: StatutSon; base: string; surStatut: (cle: string, avant: StatutSon | undefined, x: SonStudio) => void }) {
  const [filtre, setFiltre] = useState<StatutSon | "tout">(statutFixe ?? "tout");
  const [page, setPage] = useState(0);
  const [donnees, setDonnees] = useState<PageSons | null>(null);
  const [erreur, setErreur] = useState("");
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let vivant = true;
    fetch(`/api/createur/sons-arabe/file?statut=${filtre}&page=${page}`, { cache: "no-store" })
      .then(async (r) => {
        const x = (await r.json()) as PageSons & { message?: string };
        if (!vivant) return;
        if (!r.ok) setErreur(x.message ?? "La liste n'a pas pu se charger.");
        else {
          setErreur("");
          setDonnees(x);
        }
      })
      .catch(() => vivant && setErreur("La liste n'a pas pu se charger."));
    return () => {
      vivant = false;
    };
  }, [filtre, page, version]);
  const pages = donnees ? Math.max(1, Math.ceil(donnees.total / donnees.parPage)) : 1;
  return (
    <section className="mt-6" aria-label={statutFixe === "a-valider" ? "File de validation" : "Tous les sons"}>
      {statutFixe === "a-valider" ? (
        <p className="text-encre-douce">
          Écoute chaque son : ✓ s&apos;il est parfaitement juste, ✗ à la moindre faute (dis laquelle en commentaire). Dans l&apos;ordre : parcours de lecture, A1, A2, puis le reste.
        </p>
      ) : (
        <label className="flex items-center gap-2 text-sm">
          Montrer
          <select className="champ" value={filtre} onChange={(e) => { setFiltre(e.target.value as StatutSon | "tout"); setPage(0); }}>
            <option value="tout">Tout</option>
            <option value="valide">Validés</option>
            <option value="a-valider">À valider</option>
            <option value="refuse">Refusés</option>
          </select>
        </label>
      )}
      {erreur && <p className="verre mt-4 rounded-3xl p-5">{erreur}</p>}
      {donnees && !donnees.sons.length && !erreur && (
        <p className="verre mt-6 rounded-3xl p-6">{statutFixe === "a-valider" ? "Rien à valider pour l'instant. Les sons de la voix générée arriveront ici." : "Aucun son ici pour l'instant."}</p>
      )}
      {donnees && donnees.sons.length > 0 && (
        <>
          <p className="mt-4 text-sm text-encre-douce">
            {donnees.total.toLocaleString("fr-FR")} son{donnees.total > 1 ? "s" : ""} · série {page + 1} sur {pages}
          </p>
          <ul className="mt-2 grid gap-2">
            {donnees.sons.map((x) => (
              <LigneSon key={`${x.cle}-${x.m}`} cle={x.cle} x={x} base={base} surStatut={surStatut} />
            ))}
          </ul>
        </>
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="bouton" disabled={page === 0} onClick={() => setPage((s) => s - 1)}>
          Série précédente
        </button>
        <button type="button" className="bouton" disabled={page + 1 >= pages} onClick={() => setPage((s) => s + 1)}>
          Série suivante
        </button>
        <button type="button" className="bouton" onClick={() => setVersion((v) => v + 1)}>
          <RotateCcw className="size-5" aria-hidden="true" />
          Recharger
        </button>
      </div>
    </section>
  );
}

type EtatGeneration = { acces: boolean; total: number; restants: number; caracteres: number; parRang: { p: number; nom: string; n: number; c: number }[]; generes: number };
const dollars = (n: number | null) => (n === null ? "selon le son produit" : n < 0.01 ? "moins d'un centime" : `${n.toLocaleString("fr-FR", { maximumFractionDigits: 2, minimumFractionDigits: n < 10 ? 2 : 0 })} $`);

/** La voix générée : essayer les voix sur huit textes difficiles, puis générer par lots, prix affiché avant. */
function Generer({ surLot }: { surLot: (n: number) => void }) {
  const [etat, setEtat] = useState<EtatGeneration | null>(null);
  const [voix, setVoix] = useState<IdVoixGeneree>("elevenlabs-v2");
  const [voixPerso, setVoixPerso] = useState("");
  const [essais, setEssais] = useState<{ texte: string; url?: string; message?: string }[] | null>(null);
  const [occupe, setOccupe] = useState<"" | "essai" | "lot" | "suite">("");
  const [message, setMessage] = useState("");
  const continuer = useRef(false);
  const choisie = VOIX_GENEREES.find((v) => v.id === voix)!;

  const charger = () =>
    fetch("/api/createur/sons-arabe/generer", { cache: "no-store" })
      .then(async (r) => {
        const x = (await r.json()) as EtatGeneration & { message?: string };
        if (r.ok) setEtat(x);
        else setMessage(x.message ?? "L'état de la génération n'a pas pu se charger.");
      })
      .catch(() => setMessage("L'état de la génération n'a pas pu se charger."));
  useEffect(() => {
    void charger();
  }, []);

  async function demander(corps: Record<string, unknown>) {
    const r = await fetch("/api/createur/sons-arabe/generer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ voix, voixPerso: voixPerso.trim() || undefined, ...corps }) });
    const x = (await r.json().catch(() => ({}))) as { message?: string; essais?: { texte: string; url?: string; message?: string }[]; faits?: number; restants?: number; erreurs?: string[]; arret?: string | null };
    return { ok: r.ok, ...x };
  }

  async function essayer() {
    setOccupe("essai");
    setMessage("Essai en cours (huit textes)…");
    const x = await demander({ essai: true });
    setOccupe("");
    if (!x.ok) return setMessage(x.message ?? "L'essai a échoué.");
    setEssais(x.essais ?? []);
    setMessage("Écoute les huit essais ; si la voix est juste, lance la génération.");
  }

  async function lot(enContinu: boolean) {
    continuer.current = enContinu;
    setOccupe(enContinu ? "suite" : "lot");
    let total = 0;
    do {
      setMessage(`Génération… ${total ? `${total} sons faits.` : ""}`);
      const x = await demander({ combien: 40 });
      if (!x.ok) {
        setMessage(x.message ?? "La génération a échoué.");
        break;
      }
      total += x.faits ?? 0;
      surLot(x.faits ?? 0);
      if (x.arret) {
        setMessage(x.arret);
        break;
      }
      if (x.erreurs?.length) setMessage(`${total} sons faits. Certains ont échoué : ${x.erreurs[0]}`);
      if (!x.restants || !x.faits) {
        setMessage(x.restants ? `${total} sons faits ; la suite a échoué.` : `Terminé : ${total} sons faits, tous dans la file de validation.`);
        break;
      }
    } while (continuer.current);
    if (!continuer.current) setMessage((m) => (m.startsWith("Génération") ? `${total} sons faits, en attente de validation.` : m));
    continuer.current = false;
    setOccupe("");
    void charger();
  }

  const premiers = etat ? etat.parRang.filter((x) => x.p <= 3).reduce((s, x) => s + x.c, 0) : 0;
  return (
    <section className="mt-6" aria-label="Voix générée">
      <p className="max-w-3xl text-encre-douce">
        Pour ce qu&apos;aucune voix humaine ne couvre (vocabulaire, phrases), une voix générée par l&apos;AI Gateway de Vercel. Chaque son généré entre dans la file de validation et ne joue
        pour l&apos;élève qu&apos;après ton ✓. La dépense passe par le compte Vercel du site, au caractère.
      </p>
      <fieldset className="mt-5 grid gap-3">
        <legend className="font-semibold">La voix</legend>
        {VOIX_GENEREES.map((v) => (
          <label key={v.id} className="verre flex gap-3 rounded-2xl p-4">
            <input type="radio" name="voix" checked={voix === v.id} onChange={() => { setVoix(v.id); setEssais(null); }} />
            <span>
              <strong>{v.nom}</strong>
              <span className="block text-sm text-encre-douce">
                {v.detail} {v.prixCaractere !== null ? `${(v.prixCaractere * 1000).toLocaleString("fr-FR")} $ les mille caractères.` : ""}
              </span>
            </span>
          </label>
        ))}
      </fieldset>
      {choisie.voixLibre && (
        <label className="mt-3 flex max-w-xl flex-col gap-1 text-sm">
          Identifiant d&apos;une autre voix (facultatif)
          <input className="champ" value={voixPerso} onChange={(e) => setVoixPerso(e.target.value)} placeholder={choisie.voix ?? "voix par défaut de la langue"} />
        </label>
      )}
      {etat && (
        <div className="verre mt-5 rounded-3xl p-5">
          <p>
            <strong>{etat.restants.toLocaleString("fr-FR")}</strong> textes sans son sur {etat.total.toLocaleString("fr-FR")} ({etat.caracteres.toLocaleString("fr-FR")} caractères). Prix estimé :
            parcours de lecture, A1 et A2 : <strong>{dollars(prixEstime(choisie, premiers))}</strong> ; tout : <strong>{dollars(prixEstime(choisie, etat.caracteres))}</strong>.
          </p>
          <ul className="mt-3 grid gap-1 text-sm text-encre-douce">
            {etat.parRang.map((x) => (
              <li key={x.p}>
                {x.p}. {x.nom} : {x.n.toLocaleString("fr-FR")} textes, {dollars(prixEstime(choisie, x.c))}
              </li>
            ))}
          </ul>
          {!etat.acces && (
            <p className="mt-3">
              Ce serveur n&apos;a pas d&apos;accès à l&apos;AI Gateway de Vercel : il lui faut le jeton OIDC que Vercel donne au projet, ou une clé AI_GATEWAY_API_KEY. Sur une copie locale du
              site, c&apos;est normal.
            </p>
          )}
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className="bouton" disabled={!!occupe} onClick={() => void essayer()}>
          <Play className="size-5" aria-hidden="true" />
          Essayer sur huit textes (quelques centimes)
        </button>
        <button type="button" className="bouton bouton-principal" disabled={!!occupe} onClick={() => void lot(false)}>
          Générer les 40 suivants
        </button>
        {occupe !== "suite" ? (
          <button type="button" className="bouton" disabled={!!occupe} onClick={() => void lot(true)}>
            Générer en continu
          </button>
        ) : (
          <button type="button" className="bouton" onClick={() => (continuer.current = false)}>
            <Square className="size-5" aria-hidden="true" />
            Arrêter après ce lot
          </button>
        )}
      </div>
      <p role="status" aria-live="polite" className="mt-4 min-h-6">
        {message}
      </p>
      {essais && (
        <ul className="mt-3 grid gap-2">
          {essais.map((e) => (
            <li key={e.texte} className="verre flex flex-wrap items-center gap-3 rounded-2xl p-3">
              {e.url ? (
                <button type="button" className="bouton" onClick={() => void new Audio(e.url).play()} aria-label={`Écouter ${e.texte}`}>
                  <Play className="size-5" aria-hidden="true" />
                </button>
              ) : null}
              <span lang="ar" dir="rtl" className="font-arabe text-2xl">
                {e.texte}
              </span>
              {e.message && <span className="text-sm">{e.message}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
