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

/* ---------- L'écriture que toutes les voix savent lire ---------- */

const MARQUE_LARGE = /[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/;
const VOYELLE_BREVE = /[\u064E-\u0650]/;
/** Une fin de phrase ou une virgule : la voix s'y arrête, le mot suivant repart comme au début. */
const ARRET = /[.؟!؛:?…،,]["»)]*$/;

function grappesLarges(mot: string): Grappe[] {
  const g: Grappe[] = [];
  for (const c of mot) {
    if (MARQUE_LARGE.test(c) && g.length) g[g.length - 1].m += c;
    else g.push({ l: c, m: "" });
  }
  return g;
}

/**
 * Un mot ramené à l'écriture usuelle, sans rien changer à ce qui se prononce. Les voix ne connaissent
 * ni le petit alif suscrit (هٰذَا lu « hadhā », الرَّحْمٰنُ lu « raḥmanu »), ni les signes du muṣḥaf :
 * on les écrit comme ils se disent (هَاذَا, الرَّحْمَانُ), et le nom d'Allah dans sa graphie courante (اللَّهُ).
 * `debut` : le mot ouvre ce qui est dit (ou suit un arrêt) ; l'alif de liaison y garde sa voyelle, et la
 * perd au milieu d'une phrase (« fī smi » et non « fī ismi »).
 */
function motUsuel(mot: string, debut: boolean): string {
  const tete = (mot.match(/^[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/) ?? [""])[0];
  const queue = (mot.slice(tete.length).match(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+$/) ?? [""])[0];
  let g = grappesLarges(mot.slice(tete.length, mot.length - queue.length));
  // Le petit zéro rond (۟) : la lettre ne se prononce pas. L'alif muet reste écrit, comme dans l'écriture
  // courante (قَالُوا, مِائَةٌ) ; un wāw ou un yāʾ muet s'efface (أُو۟لَٰٓئِكَ « ulāʾika »). Le zéro allongé (۠) :
  // la lettre ne se dit qu'à la pause.
  g = g
    .filter((x) => !x.m.includes("\u06DF") || x.l === "ا")
    .map((x) => ({ l: x.l, m: x.m.replace(/[\u06DF\u06E0]/g, "") }));
  // Le trait d'allongement (ـ) n'est qu'un trait ; il porte parfois la hamza (ٱلْـَٰٔنَ) ou le petit alif.
  g = g.flatMap((x) => {
    if (x.l !== "\u0640") return [x];
    if (x.m.includes("\u0654")) return [{ l: "أ", m: x.m.replace("\u0654", "") }];
    return x.m.includes("\u0670") ? [{ l: "ا", m: "" }] : [];
  });
  // Le petit mīm du muṣḥaf (ۢ ۭ) : l'iqlāb, le nūn ou le tanwīn se dit « m » devant le bā'.
  for (let i = 0; i < g.length; i++) {
    const x = g[i];
    if (!/[\u06E2\u06ED]/.test(x.m)) continue;
    const m = x.m.replace(/[\u06E2\u06ED]/g, "");
    const t = [...m].find((c) => c in TANWIN_VERS_VOYELLE);
    if (x.l === "ن") g[i] = { l: "م", m: m.includes(SOUKOUN) ? m : m + SOUKOUN };
    else if (t) {
      g[i] = { l: x.l, m: m.replace(t, TANWIN_VERS_VOYELLE[t]) };
      g.splice(i + 1, 0, { l: "م", m: SOUKOUN });
      i++;
    } else g[i] = { l: x.l, m };
  }
  // Le nom d'Allah (اللّٰهُ, لِلّٰهِ, بِاللّٰهِ, تَاللّٰهِ, اللّٰهُمَّ) : le lām d'avant le hā' porte chadda et fatha.
  const squelette = g.map((x) => x.l).join("");
  if (/^[وف]?[بتل]?[اٱ]?لله(?:م)?$/.test(squelette)) {
    const h = squelette.lastIndexOf("ه");
    if (h > 0 && g[h - 1].l === "ل") g[h - 1] = { l: "ل", m: CHADDA + "\u064E" };
  }
  // Le petit alif suscrit : un « ā » écrit en toutes lettres (sur ى ou ا il est déjà là ; الصَّلَوٰةَ : le wāw ne se dit pas).
  for (let i = 0; i < g.length; i++) {
    const x = g[i];
    if (!x.m.includes("\u0670")) continue;
    const m = x.m.replace(/\u0670/g, "");
    if (x.l === "ا" || x.l === "ى") g[i] = { l: x.l, m };
    else if (x.l === "و" && !VOYELLE_BREVE.test(m)) g[i] = { l: "ا", m: "" };
    else {
      g[i] = { l: x.l, m: VOYELLE_BREVE.test(m) ? m : m + "\u064E" };
      g.splice(i + 1, 0, { l: "ا", m: "" });
      i++;
    }
  }
  // L'alif de liaison : muet dans le mot (وَٱلْعَصْرِ, بِاسْمِ) ; au début, il se dit seulement si l'on commence là.
  // Écrit sans voyelle au début (اسْتَمَعَ, الْتَفَتَ), il reçoit la sienne : « i », ou « u » si la troisième
  // lettre porte une damma (اُكْتُبْ) ; sans quoi une voix lirait الْتَفَتَ comme l'article (« al-tafata »).
  // L'article reste tel quel : son lām est sans voyelle devant une lettre lunaire, la solaire suivante est chaddée.
  // Les noms اِسْمٌ, اِبْنٌ, اِمْرَأَةٌ (اِمْرُؤٌ), اِثْنَانِ prennent toujours « i » : la damma de اسْمُكَ est celle du cas.
  const nomEnI = /^[اٱ](?:سم|بن|مر|ثن)/.test(g.map((x) => x.l).join(""));
  const voyelleDeLiaison = () => (g[2]?.m.includes("\u064F") && !nomEnI ? "\u064F" : "\u0650");
  const troisieme = g[2];
  const article = g[1]?.l === "ل" && (g[1].m === "" || g[1].m === SOUKOUN) && !(g[1].m === SOUKOUN && troisieme !== undefined && "تثدذرزسشصضطظلن".includes(troisieme.l) && !troisieme.m.includes(CHADDA));
  // Les proclitiques (وَ فَ بِ لِ كَ) devant l'alif : il est dans le mot, donc muet, même écrit avec sa voyelle (بِاِرْتِيَاحٍ).
  let proclitiques = 0;
  while (proclitiques < 2 && "وفبلك".includes(g[proclitiques]?.l ?? "-") && VOYELLE_BREVE.test(g[proclitiques].m) && !g[proclitiques].m.includes(CHADDA)) proclitiques++;
  g = g.map((x, i) => {
    if (i > 0 && x.l === "\u0671") return { l: "ا", m: "" };
    if (i > 0 && i === proclitiques && x.l === "ا" && VOYELLE_BREVE.test(x.m) && !x.m.includes(CHADDA) && (g[i + 1]?.m.includes(SOUKOUN) || g[i + 1]?.m.includes(CHADDA) || (g[i + 1]?.l === "ل" && !g[i + 1].m))) return { l: "ا", m: "" };
    if (i !== 0 || (x.l !== "\u0671" && x.l !== "ا")) return x;
    if (!debut) return VOYELLE_BREVE.test(x.m) && !x.m.includes(CHADDA) ? { l: "ا", m: "" } : { l: "ا", m: x.m };
    if (x.m || article || !g[1] || !g[1].m.includes(SOUKOUN)) return { l: "ا", m: x.m };
    return { l: "ا", m: voyelleDeLiaison() };
  });
  // Le lām de l'article devant une lettre solaire chaddée ne se prononce pas (الْشَّمْسُ → الشَّمْسُ).
  for (let i = 0; i + 1 < g.length; i++)
    if (g[i].l === "ل" && g[i].m === SOUKOUN && g[i + 1].m.includes(CHADDA) && "تثدذرزسشصضطظلن".includes(g[i + 1].l) && /[اٱل]/.test(g[i - 1]?.l ?? ""))
      g[i] = { l: "ل", m: "" };
  return tete + texteDe(g) + queue;
}

/** Tout un texte ramené à l'écriture usuelle (voir motUsuel). */
export function ecritureUsuelle(texte: string): string {
  const t = texte
    .normalize("NFC")
    .replace(/[\u200C-\u200F\uFEFF]/g, "")
    .replace(/\u08F0/g, "\u064B")
    .replace(/\u08F1/g, "\u064C")
    .replace(/\u08F2/g, "\u064D")
    .replace(/[\u06D6-\u06DE\u06E3\u06E4\u06E8-\u06EC\u0653\u0656-\u065F]/g, "")
    .replace(/\u06E1/g, SOUKOUN)
    .replace(/[\u06E5]/g, "و")
    .replace(/[\u06E6\u06E7]/g, "ي");
  let debut = true;
  return t
    .split(/(\s+)/)
    .map((m) => {
      if (!/[\u0621-\u064A\u0671]/.test(m)) {
        if (/\S/.test(m) && ARRET.test(m)) debut = true;
        return m;
      }
      const r = motUsuel(m, debut);
      debut = ARRET.test(m);
      return r;
    })
    .join("");
}

/** La chadda avant la voyelle, dans l'ordre où l'on tape l'arabe (et où les voix l'attendent). */
const chaddaDabord = (s: string) => s.replace(/([\u064B-\u0650\u0652]+)\u0651/g, "\u0651$1");

/** Le texte tel que la voix doit le lire, pour qu'elle dise l'arabe littéraire écrit, et rien d'autre. */
export function versLaVoix(texte: string, facon: FaconDeLire): string {
  return chaddaDabord(lireSelon(ecritureUsuelle(texte), facon));
}

function lireSelon(texte: string, facon: FaconDeLire): string {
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
  // Le mot suivant commence par un alif de liaison, muet ici (\u0627\u0633\u0652\u0645\u064F\u0647\u064F, \u0627\u0644\u0652\u0628\u064E\u064A\u0652\u062A\u0650) : il faut encha\u00EEner.
  const liaisonApres = (i: number) => {
    const g = enGrappes(morceaux[i + 2] ?? "");
    return g[0]?.l === "\u0627" && !g[0].m && !!g[1] && (g[1].l === "\u0644" || g[1].m.includes(SOUKOUN) || g[1].m.includes(CHADDA));
  };
  return morceaux
    .map((m, i) => {
      if (!estMot(m)) return m;
      const ponct = (m.match(/[^\u0600-\u06FF\u0750-\u077F]+$/) ?? [""])[0];
      const coeur = m.slice(0, m.length - ponct.length);
      const seule = lettreSeule(coeur);
      if (seule) return seule + ponct;
      if (facon === "pause") return motPause(coeur, true) + ponct;
      if (facon === "phrase" && derniers.has(i)) return motPause(coeur) + ponct;
      const lu = motComplet(coeur);
      // Le n\u016Bn du tanw\u012Bn prend une kasra devant l'alif de liaison : \u0637\u064E\u0628\u064E\u0642\u064E\u0629\u064C \u0627\u062C\u0652\u062A\u0650\u0645\u064E\u0627\u0639\u0650\u064A\u064E\u0651\u0629\u064C \u00AB \u1E6Dabaqatuni jtim\u0101\u02BFiyya \u00BB.
      return (!ponct && /[\u064B-\u064D]/.test(coeur) && liaisonApres(i) ? lu.replace(/\u0646\u0652$/, "\u0646\u0650") : lu) + ponct;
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
  // L'arabe : dit tel qu'il est écrit, chaque voyelle et chaque tanwīn compris (كِتَابٌ « kitābun »), pour
  // que l'oreille entende exactement ce que l'œil lit ; la pause seulement quand on la demande.
  const dit = code === "ar" ? versLaVoix(texte, options?.lecture ?? "complet") : texte;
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
