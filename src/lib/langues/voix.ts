"use client";

/*
 * La voix du navigateur (synthèse vocale), pour entendre un mot ou une phrase en anglais ou en arabe.
 * Gratuite et hors ligne sur la plupart des appareils ; on choisit la meilleure voix disponible pour la langue.
 */

const choisies = new Map<string, SpeechSynthesisVoice | null>();

export const voixDisponible = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";

/** Les voix qu'on préfère, par langue : naturelles d'abord, puis les grandes voix connues. */
const PREFEREES: Record<string, RegExp> = {
  en: /google|microsoft|samantha|daniel|serena|karen/i,
  ar: /google|microsoft|maged|majed|laila|tarik|hamed|zariyah|naayf|hoda|salma|shakir/i,
};

/**
 * L'arabe littéraire d'abord : les voix d'Arabie et du Golfe (et la voix « arabe » générale) lisent la
 * fuṣḥā ; celles d'Égypte et du Maghreb y mêlent leur accent (une kasra qui sonne « é », « waladen »).
 */
const REGIONS_FUSHA = ["ar-sa", "ar-xa", "ar", "ar-001", "ar-ae", "ar-kw", "ar-qa", "ar-bh", "ar-om", "ar-jo"];
const REGIONS_ACCENT = ["ar-eg", "ar-ma", "ar-dz", "ar-tn", "ar-ly", "ar-sd", "ar-lb", "ar-sy", "ar-iq", "ar-ye"];
const normeLangue = (l: string) => l.toLowerCase().replace("_", "-");

/** La voix arabe choisie par l'élève (gardée sur l'appareil). */
const CLE_VOIX_ARABE = "haqqreason-voix-arabe";
function voixRetenue(): string | null {
  try {
    return window.localStorage.getItem(CLE_VOIX_ARABE);
  } catch {
    return null;
  }
}

/** Les voix arabes de l'appareil, la meilleure pour la fuṣḥā d'abord. */
export function voixArabes(): SpeechSynthesisVoice[] {
  if (!voixDisponible()) return [];
  return trier(
    "ar",
    window.speechSynthesis.getVoices().filter((v) => normeLangue(v.lang).startsWith("ar")),
  );
}

function trier(langue: string, voix: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const regionPreferee = langue === "en" ? ["en-gb", "en-us"] : REGIONS_FUSHA;
  const score = (v: SpeechSynthesisVoice) => {
    const l = normeLangue(v.lang);
    return (
      (/natural|neural|premium|enhanced|online/i.test(v.name) ? 8 : 0) +
      ((PREFEREES[langue] ?? /./).test(v.name) ? 4 : 0) +
      (l === regionPreferee[0] ? 3 : regionPreferee.includes(l) ? 2 : 0) +
      (langue === "ar" && REGIONS_ACCENT.includes(l) ? -6 : 0) +
      (v.localService ? 0 : 1)
    );
  };
  return [...voix].sort((a, b) => score(b) - score(a));
}

/** Retenir une voix arabe (null : revenir au choix automatique). */
export function retenirVoixArabe(uri: string | null) {
  try {
    if (uri) window.localStorage.setItem(CLE_VOIX_ARABE, uri);
    else window.localStorage.removeItem(CLE_VOIX_ARABE);
  } catch {
    // Stockage indisponible : le choix vaut pour cette visite.
  }
  choisies.delete("ar");
  if (uri) {
    const v = voixDisponible() ? window.speechSynthesis.getVoices().find((x) => x.voiceURI === uri) : undefined;
    if (v) choisies.set("ar", v);
  }
}

/** La voix qui lira l'arabe (celle de l'élève, sinon la meilleure pour la fuṣḥā). */
export function voixArabeActuelle(): SpeechSynthesisVoice | null {
  return voixDisponible() ? choisir("ar") : null;
}

function choisir(langue: string): SpeechSynthesisVoice | null {
  const deja = choisies.get(langue);
  if (deja) return deja;
  const toutes = window.speechSynthesis.getVoices().filter((v) => normeLangue(v.lang).startsWith(langue));
  if (!toutes.length) return null;
  const retenue = langue === "ar" ? voixRetenue() : null;
  const choisie = (retenue && toutes.find((v) => v.voiceURI === retenue)) || trier(langue, toutes)[0];
  choisies.set(langue, choisie);
  return choisie;
}

/* ---------- Ce que la voix doit lire : l'arabe littéraire, lettre pour lettre ---------- */

/**
 * Comment lire un texte arabe :
 *   « complet » : chaque mot avec toutes ses voyelles, tanwīn compris (وَلَدٍ « waladin ») ;
 *   « pause »   : le mot cité seul, comme dans un dictionnaire (وَلَدٌ « walad », كِتَابًا « kitābā »,
 *                 مَدْرَسَةٌ « madrasah » ; la fatha d'un verbe ou d'une particule reste : كَتَبَ « kataba ») ;
 *   « phrase »  : tout en entier, sauf le dernier mot avant un point, dit à la pause (sans sa voyelle).
 */
export type FaconDeLire = "complet" | "pause" | "phrase";

const MARQUES = /[\u064B-\u065F\u0670]/;
const TANWIN_VERS_VOYELLE: Record<string, string> = { "\u064B": "\u064E", "\u064C": "\u064F", "\u064D": "\u0650" };
const SOUKOUN = "\u0652";
const CHADDA = "\u0651";
type Grappe = { l: string; m: string };

function enGrappes(mot: string): Grappe[] {
  const g: Grappe[] = [];
  for (const c of mot.normalize("NFC")) {
    if (MARQUES.test(c) && g.length) g[g.length - 1].m += c;
    else g.push({ l: c, m: "" });
  }
  // L'ancienne graphie كتاباً (tanwīn sur l'alif) : le tanwīn revient sur la lettre d'avant.
  for (let i = 1; i < g.length; i++)
    if ((g[i].l === "ا" || g[i].l === "ى") && g[i].m.includes("\u064B")) {
      g[i].m = g[i].m.replace("\u064B", "");
      g[i - 1].m += "\u064B";
    }
  return g;
}
const texteDe = (g: Grappe[]) => g.map((x) => x.l + x.m).join("");
const estLettre = (c: string) => /[\u0621-\u064A\u0671]/.test(c);

/** Le tanwīn dit en toutes lettres : la voyelle, puis un nūn sans voyelle (وَلَدٍ → وَلَدِنْ). */
function motComplet(mot: string): string {
  const g = enGrappes(mot);
  const sortie: Grappe[] = [];
  for (let i = 0; i < g.length; i++) {
    const x = g[i];
    const t = [...x.m].find((c) => c in TANWIN_VERS_VOYELLE);
    if (!t) {
      sortie.push(x);
      continue;
    }
    sortie.push({ l: x.l, m: x.m.replace(t, TANWIN_VERS_VOYELLE[t]) }, { l: "ن", m: SOUKOUN });
    // L'alif (ou l'alif maqṣūra) qui suit le tanwīn fatha ne se prononce pas.
    if (t === "\u064B" && (g[i + 1]?.l === "ا" || g[i + 1]?.l === "ى") && !g[i + 1].m) i++;
  }
  return texteDe(sortie);
}

/**
 * Le mot à la pause : la voyelle brève de la fin tombe, « an » devient « ā », la tāʾ marbūṭa se dit
 * « h ». Un mot cité seul garde sa fatha finale (le verbe كَتَبَ se cite « kataba », أَيْنَ « ayna »).
 */
function motPause(mot: string, garderFatha = false): string {
  const g = enGrappes(mot);
  let k = g.length - 1;
  while (k >= 0 && !estLettre(g[k].l)) k--;
  if (k < 0) return mot;
  const fin = g[k];
  // كِتَابًا, هُدًى : l'alif (ou alif maqṣūra) de la fin, après un tanwīn fatha, s'entend « ā ».
  if ((fin.l === "ا" || fin.l === "ى") && !fin.m && k > 0 && g[k - 1].m.includes("\u064B")) {
    g[k - 1].m = g[k - 1].m.replace("\u064B", "\u064E");
    return texteDe(g);
  }
  if (fin.l === "ة") {
    g[k] = { l: "ه", m: SOUKOUN };
    return texteDe(g);
  }
  if (fin.m.includes("\u064B")) {
    // مَاءً : « māʾā ».
    g[k].m = fin.m.replace("\u064B", "\u064E");
    g.splice(k + 1, 0, { l: "ا", m: "" });
    return texteDe(g);
  }
  if (/[\u064C-\u0650]/.test(fin.m) && !(garderFatha && fin.m.includes("\u064E"))) {
    const reste = fin.m.replace(/[\u064C-\u0650]/g, "");
    g[k].m = reste.includes(CHADDA) ? reste : reste + SOUKOUN;
  }
  return texteDe(g);
}

/**
 * Une lettre seule (une syllabe : قَ، رِ، بُ, ou une lettre sans voyelle : بْ). Les voix lisent une lettre
 * isolée comme un sigle, par son nom (« qāf », « rāʾ »), ou laissent tomber sa voyelle à la fin de la
 * phrase. On la dit donc comme les maîtres de la récitation : la voyelle tenue par un hāʾ de pause
 * (هَاءُ السَّكْتِ : قَ → قَهْ « qa(h) »), et la lettre sans voyelle après une hamza (بْ → أَبْ « ab »),
 * la façon traditionnelle d'entendre une lettre seule, d'où elle sort.
 */
function lettreSeule(mot: string): string | null {
  const g = enGrappes(mot);
  if (g.length !== 1 || !estLettre(g[0].l) || !g[0].m) return null;
  const { l, m } = g[0];
  if (/[\u064E-\u0650]/.test(m)) return m.includes(CHADDA) ? `أَ${l}${m}هْ` : `${l}${m}هْ`;
  if (m.includes(SOUKOUN) || m.includes(CHADDA)) return `أَ${l}${m.includes(SOUKOUN) ? m : m + SOUKOUN}`;
  return null;
}

/** Le texte tel que la voix doit le lire, pour qu'elle dise l'arabe littéraire écrit, et rien d'autre. */
export function versLaVoix(texte: string, facon: FaconDeLire): string {
  const morceaux = texte.split(/(\s+)/);
  const estMot = (m: string) => [...m].some(estLettre);
  // Les mots qui finissent une phrase (devant . ؟ ! ؛ : ou à la toute fin).
  const derniers = new Set<number>();
  let attendu = true;
  for (let i = morceaux.length - 1; i >= 0; i--) {
    const m = morceaux[i];
    if (!estMot(m)) continue;
    if (attendu || /[.؟!؛:?]["»)]*$/.test(m)) derniers.add(i);
    attendu = false;
  }
  return morceaux
    .map((m, i) => {
      if (!estMot(m)) return m;
      const ponct = (m.match(/[^\u0600-\u06FF\u0750-\u077F]+$/) ?? [""])[0];
      const coeur = m.slice(0, m.length - ponct.length);
      const seule = lettreSeule(coeur);
      if (seule) return seule + ponct;
      if (facon === "pause") return motPause(coeur, true) + ponct;
      return (facon === "phrase" && derniers.has(i) ? motPause(coeur) : motComplet(coeur)) + ponct;
    })
    .join("");
}

if (voixDisponible()) {
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    choisies.clear();
  });
}

/** Une voix pour cette langue existe-t-elle sur l'appareil ? (« en », « ar ») */
export function voixPour(langue: string): boolean {
  if (!voixDisponible()) return false;
  return window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith(langue));
}

/** Lettres arabes : le texte se lit avec une voix arabe. */
const ARABE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

/**
 * Prononce un texte (anglais par défaut ; un texte écrit en lettres arabes se lit avec une voix arabe).
 * Renvoie une promesse résolue à la fin (ou tout de suite si impossible).
 */
/**
 * Lit un texte à voix haute. `auDebut` est appelé quand la voix commence vraiment (la bouche en coupe
 * s'y cale pour que le geste et le son aillent ensemble).
 */
export function parler(texte: string, vitesse = 0.95, langue?: string, options?: { auDebut?: () => void; lecture?: FaconDeLire }): Promise<void> {
  if (!voixDisponible() || !texte.trim()) return Promise.resolve();
  const code = langue ?? (ARABE.test(texte) ? "ar" : "en");
  const s = window.speechSynthesis;
  s.cancel();
  // L'arabe : un mot seul se dit à la pause (comme on le cite), une phrase en entier jusqu'à sa fin.
  const dit = code === "ar" ? versLaVoix(texte, options?.lecture ?? (texte.trim().split(/\s+/).length > 1 ? "phrase" : "pause")) : texte;
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(dit);
    const v = choisir(code);
    if (v) u.voice = v;
    u.lang = v?.lang ?? (code === "ar" ? "ar-SA" : "en-GB");
    // L'arabe vocalisé se suit mieux un peu plus lentement.
    u.rate = code === "ar" ? Math.min(vitesse, 0.85) : vitesse;
    if (options?.auDebut) u.onstart = () => options.auDebut?.();
    u.onend = () => resolve();
    u.onerror = () => resolve();
    s.speak(u);
    // Certains navigateurs ne préviennent jamais de la fin.
    setTimeout(resolve, 1200 + texte.length * 140);
  });
}

export function taire() {
  if (voixDisponible()) window.speechSynthesis.cancel();
}
