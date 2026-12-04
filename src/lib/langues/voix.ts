"use client";

import { arreterSon, jouerSon, sonVerifie } from "./arabe/sons/lecteur";
import type { SonJouable } from "./arabe/sons/registre";

/*
 * La voix du navigateur (synthèse vocale), pour entendre un mot ou une phrase en anglais ou en arabe.
 * Gratuite et hors ligne sur la plupart des appareils ; on choisit la meilleure voix disponible pour la langue.
 * Pour l'arabe, un vrai son vérifié (enregistrement, récitation) passe avant elle : voir parler().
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
 *   « complet » : chaque mot avec toutes ses voyelles, tanwīn compris (وَلَدٍ « waladin ») : la lecture
 *                 des syllabes et des exercices de lecture ;
 *   « pause »   : le mot cité seul, comme le donne sa translittération (كِتَابٌ « kitāb », الْآنَ « al-ān »,
 *                 مَدْرَسَةٌ « madrasa », شُكْرًا « shukran » ; la fatha d'un verbe ou d'une particule reste :
 *                 كَتَبَ « kataba ») ;
 *   « phrase »  : tout en entier, sauf le dernier mot avant un point, dit à la pause (sans sa voyelle) ;
 *   « coupe »   : le mot seul sans sa voyelle finale, même un verbe (quand sa translittération l'omet :
 *                 أَجْمَعُونَ « ajmaʿūn »).
 * Sans précision, un mot seul se lit à la pause et plusieurs mots comme une phrase ; quand on montre la
 * translittération, la voix suit ce qu'elle montre (selonTranslit).
 */
export type FaconDeLire = "complet" | "pause" | "phrase" | "coupe";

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

/** Le mot commence-t-il par l'article (après وَ, فَ, بِ, كَ, ou لِلْ) ? Le verbe الْتَفَتَ n'en a pas. */
function commenceParLArticle(g: Grappe[]): boolean {
  let i = 0;
  if ("وف".includes(g[0]?.l ?? "-") && g[0].m === "\u064E" && g.length > 3) i++;
  if ("بك".includes(g[i]?.l ?? "-") && /^[\u064E\u0650]$/.test(g[i].m) && g.length > i + 3) i++;
  if (g[i]?.l === "ل" && g[i].m === "\u0650" && g[i + 1]?.l === "ل") return true;
  const [a, l, n] = [g[i], g[i + 1], g[i + 2]];
  if (!a || !l || !n || (a.l !== "ا" && a.l !== "\u0671") || VOYELLE_BREVE.test(a.m) || l.l !== "ل") return false;
  if (l.m.includes(CHADDA)) return true;
  if (l.m && l.m !== SOUKOUN) return false;
  return n.m.includes(CHADDA) || !"تثدذرزسشصضطظلن".includes(n.l);
}

/**
 * Le mot à la pause, comme on le dit seul ou en fin de phrase : la voyelle brève de la fin tombe
 * (كِتَابٌ « kitāb », الْآنَ « al-ān »), la tāʾ marbūṭa se dit « a », sans « h » (مَدْرَسَةٌ « madrasa »), et la
 * nisba « ī » (عَرَبِيٌّ « ʿarabī »).
 * Cité seul (citer), le mot garde ce que garde sa translittération : la fatha d'un verbe ou d'une
 * particule (كَتَبَ « kataba », أَيْنَ « ayna »), et le tanwīn « an » (شُكْرًا « shukran », عَادَةً « ʿādatan ») ;
 * en fin de phrase, « an » devient « ā » (رَأَيْتُ كِتَابًا. « kitābā »).
 */
function motPause(mot: string, citer = false): string {
  const g = enGrappes(mot);
  let k = g.length - 1;
  while (k >= 0 && !estLettre(g[k].l)) k--;
  if (k < 0) return mot;
  const fin = g[k];
  const alifDuTanwin = (fin.l === "ا" || fin.l === "ى") && !fin.m && k > 0 && g[k - 1].m.includes("\u064B");
  // Cité seul, « an » s'entend (شُكْرًا « shukran »), sauf sur l'alif maqṣūra (هُدًى « hudā »).
  if (citer && ((alifDuTanwin && fin.l === "ا") || fin.m.includes("\u064B"))) return motComplet(mot);
  // كِتَابًا, هُدًى : l'alif (ou alif maqṣūra) de la fin, après un tanwīn fatha, s'entend « ā ».
  if (alifDuTanwin) {
    g[k - 1].m = g[k - 1].m.replace("\u064B", "\u064E");
    return texteDe(g);
  }
  if (fin.l === "ة") {
    g[k] = { l: "ة", m: "" };
    return texteDe(g);
  }
  // عَرَبِيٌّ, كُرْسِيٌّ : à la pause, le yāʾ doublé de la nisba se dit « ī » (« ʿarabī », « kursī »).
  if (fin.l === "ي" && fin.m.includes(CHADDA) && k > 0 && g[k - 1].m.includes("\u0650")) {
    g[k].m = "";
    return texteDe(g);
  }
  if (fin.m.includes("\u064B")) {
    // مَاءً : « māʾā ».
    g[k].m = fin.m.replace("\u064B", "\u064E");
    g.splice(k + 1, 0, { l: "ا", m: "" });
    return texteDe(g);
  }
  if (/[\u064C-\u0650]/.test(fin.m) && !(citer && fin.m.includes("\u064E") && !commenceParLArticle(g))) {
    const reste = fin.m.replace(/[\u064C-\u0650]/g, "");
    g[k].m = reste.includes(CHADDA) ? reste : reste + SOUKOUN;
  }
  return texteDe(g);
}

/**
 * Une lettre seule (une syllabe : قَ، رِ، بُ, ou une lettre sans voyelle : بْ). La syllabe se dit telle
 * quelle, avec sa voyelle (رَ « ra ») : sans hāʾ de pause, qui ferait entendre un « h » à la fin. La lettre
 * sans voyelle se dit après une hamza (بْ → أَبْ « ab »), comme l'enseignent les maîtres du tajwīd ; la
 * lettre doublée aussi (بَّ → أَبَّ « abba »).
 */
function lettreSeule(mot: string): string | null {
  const g = enGrappes(mot);
  if (g.length !== 1 || !estLettre(g[0].l) || !g[0].m) return null;
  const { l, m } = g[0];
  if (/[\u064E-\u0650]/.test(m)) return m.includes(CHADDA) ? `أَ${l}${m}` : `${l}${m}`;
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
  return chaddaDabord(vocalisationComplete(lireSelon(ecritureUsuelle(texte), facon)));
}

/**
 * La dernière main avant la voix : chaque lettre porte son signe, car une voix lit mal une consonne
 * sans voyelle ni soukoun. Le muṣḥaf en laisse devant une lettre qui l'absorbe (أَنتَ, لَكُم) et
 * les mots d'emprunt finissent souvent sans soukoun (بُولِينْغ) : la lettre reçoit un soukoun, ou une
 * fatha devant l'alif qui l'allonge (لا). Le yāʾ écrit sans points (فِى, ٱلَّذِى, رَبِّىَ) redevient
 * un yāʾ ; le ى qui porte un « ā » au milieu du mot (أَتَىٰكَ) redevient un alif. Restent sans signe,
 * comme il se doit : l'alif, le wāw et le yāʾ qui allongent, la tāʾ marbūṭa de la pause, le lām de
 * l'article devant une lettre solaire (الشَّمْسُ, لِلنَّاسِ).
 */
export function vocalisationComplete(texte: string): string {
  return texte
    .split(/(\s+)/)
    .map((mot) => {
      if (!/[\u0621-\u064A]/.test(mot)) return mot;
      const tete = (mot.match(/^[^\u0621-\u064A]+/) ?? [""])[0];
      const queue = (mot.slice(tete.length).match(/[^\u0621-\u0652\u0670]+$/) ?? [""])[0];
      const g = enGrappes(mot.slice(tete.length, mot.length - queue.length));
      const signe = (x: Grappe | undefined) => !!x && /[\u064B-\u0652]/.test(x.m);
      for (let i = 0; i < g.length; i++) {
        const x = g[i];
        const avant = g[i - 1];
        const apres = g[i + 1];
        if (!estLettre(x.l)) continue;
        if (x.l === "ى") {
          if (signe(x)) x.l = "ي";
          else if (avant?.m.includes("\u0650")) x.l = "ي";
          else if (i < g.length - 1 && avant?.m.includes("\u064E")) x.l = "ا";
          continue;
        }
        if (signe(x) || "اآٱ".includes(x.l)) continue;
        if (x.l === "ة" && i === g.length - 1) continue;
        if (x.l === "و" && avant?.m.includes("\u064F")) continue;
        if (x.l === "ي" && avant?.m.includes("\u0650")) continue;
        // Le lām de l'article devant une lettre solaire chaddée ne se dit pas.
        if (x.l === "ل" && apres?.m.includes(CHADDA) && avant && "اٱل".includes(avant.l)) continue;
        // Devant l'alif qui allonge, la lettre porte une fatha ; ailleurs, un soukoun.
        x.m += apres?.l === "ا" && !signe(apres) ? "\u064E" : SOUKOUN;
      }
      // Une lettre seule ne doit jamais rester nue : la voix dirait son nom. آ seul se dit « ʾā ».
      const corps = g.length === 1 && g[0].l === "آ" && !g[0].m ? "أَا" : texteDe(g);
      return tete + corps + queue;
    })
    .join("");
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
  // Le mot suivant commence par un alif de liaison, muet ici (اسْمُهُ, الْبَيْتِ) : il faut enchaîner.
  const liaisonApres = (i: number) => {
    const g = enGrappes(morceaux[i + 2] ?? "");
    return g[0]?.l === "ا" && !g[0].m && !!g[1] && (g[1].l === "ل" || g[1].m.includes(SOUKOUN) || g[1].m.includes(CHADDA));
  };
  return morceaux
    .map((m, i) => {
      if (!estMot(m)) return m;
      const ponct = (m.match(/[^\u0600-\u06FF\u0750-\u077F]+$/) ?? [""])[0];
      const coeur = m.slice(0, m.length - ponct.length);
      const seule = lettreSeule(coeur);
      if (seule) return seule + ponct;
      if (facon === "pause") return motPause(coeur, true) + ponct;
      if (facon === "coupe") return motPause(coeur) + ponct;
      // Le dernier mot : à la pause d'une phrase s'il est suivi d'un point, cité s'il finit une expression.
      if (facon === "phrase" && derniers.has(i)) return motPause(coeur, !/[.؟!؛:?]["»)]*$/.test(m)) + ponct;
      const lu = motComplet(coeur);
      // Le nūn du tanwīn prend une kasra devant l'alif de liaison : طَبَقَةٌ اجْتِمَاعِيَّةٌ « ṭabaqatuni jtimāʿiyya ».
      return (!ponct && /[\u064B-\u064D]/.test(coeur) && liaisonApres(i) ? lu.replace(/نْ$/, "نِ") : lu) + ponct;
    })
    .join("");
}

if (voixDisponible()) {
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    choisies.clear();
  });
}

/**
 * Pour un mot seul dont on montre la translittération, ce que la voix doit lire pour la faire entendre
 * telle quelle : « kitābun » (le tanwīn dit), « kitāb » (la pause), « kataba » (la voyelle finale
 * gardée), « al-ān » (la voyelle finale tombée), « ghālī » (غَالٍ, le yāʾ rendu). Plusieurs mots : la
 * phrase, lue d'un trait.
 */
export function selonTranslit(texte: string, translit: string): { texte: string; lecture?: FaconDeLire } {
  const mots = texte.trim().split(/\s+/).filter((m) => [...m].some(estLettre));
  const t = (translit.trim().split(/\s+/).pop() ?? "").toLowerCase().replace(/[^\p{L}]/gu, "");
  if (mots.length !== 1 || !t) return { texte };
  const g = enGrappes(mots[0].replace(/[^\u0621-\u0652\u0670\u0671]/g, ""));
  let k = g.length - 1;
  while (k >= 0 && !estLettre(g[k].l)) k--;
  if (k < 0) return { texte };
  const fin = g[k];
  const alifDuTanwin = (fin.l === "ا" || fin.l === "ى") && !fin.m && k > 0 && g[k - 1].m.includes("\u064B");
  if (alifDuTanwin || /[\u064B-\u064D]/.test(fin.m)) {
    // Le tanwīn s'entend si la translittération finit par lui (« kitābun », mais pas « zaman » pour زَمَنٌ).
    const derniere = alifDuTanwin ? g[k - 1].l : fin.l;
    if ((derniere === "ن" ? /n[aiu]n$/ : /[aiu]n$/).test(t)) return { texte, lecture: "complet" };
    // غَالٍ « ghālī », مُغَنٍّ « mughannī » : le yāʾ tombé revient, la chadda reste sur sa lettre.
    if (fin.m.includes("\u064D") && t.endsWith("ī")) {
      g[k] = { l: fin.l, m: fin.m.replace("\u064D", "\u0650") };
      g.splice(k + 1, 0, { l: "ي", m: "" });
      return { texte: texteDe(g), lecture: "complet" };
    }
    // Sans le tanwīn : خِلْسَةً « khilsa », هُدًى « hudā », صَبَاحٌ « ṣabāḥ ».
    return { texte, lecture: "coupe" };
  }
  const v = fin.m.includes("\u064E") ? "a" : fin.m.includes("\u0650") ? "i" : fin.m.includes("\u064F") ? "u" : "";
  if (!v) return { texte, lecture: "pause" };
  // Le « a » final de ثَمَّةَ « thamma » est la tāʾ marbūṭa à la pause, pas sa fatha : il faut « -ta ».
  return { texte, lecture: (fin.l === "ة" ? t.endsWith(`t${v}`) : t.endsWith(v)) ? "complet" : "coupe" };
}

/** Une voix pour cette langue existe-t-elle sur l'appareil ? (« en », « ar ») */
export function voixPour(langue: string): boolean {
  if (!voixDisponible()) return false;
  return window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith(langue));
}

/** Lettres arabes : le texte se lit avec une voix arabe. */
const ARABE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

/**
 * Une translitt\u00E9ration ou une note en lettres latines entre parenth\u00E8ses (\u0627\u0644\u0634\u064E\u0651\u0645\u0652\u0633\u064F (ash-shams)) ne se
 * lit pas avec la voix arabe, qui l'\u00E9pellerait de travers : elle reste \u00E0 l'\u00E9cran, la voix dit l'arabe.
 */
export const sansLatin = (texte: string) => texte.replace(/\s*\((?=[^()]*[A-Za-z\u00C0-\u00FF])[^()\u0600-\u06FF]*\)/g, "");

/**
 * Prononce un texte (anglais par défaut ; un texte écrit en lettres arabes se lit avec une voix arabe).
 * Renvoie une promesse résolue à la fin (ou tout de suite si impossible).
 */
/**
 * Ce que reçoit la voix pour un texte arabe. Un mot seul se dit comme le donne sa translittération quand
 * on la montre (selonTranslit), sinon à la pause (الْآنَ « al-ān ») ; plusieurs mots, comme une phrase lue
 * d'un trait ; les syllabes et les exercices de lecture demandent « complet ».
 */
export function texteArabeDit(brut: string, options?: { lecture?: FaconDeLire; translit?: string }): string {
  const texte = sansLatin(brut);
  const guide = !options?.lecture && options?.translit ? selonTranslit(texte, options.translit) : { texte, lecture: options?.lecture };
  const mots = texte.split(/\s+/).filter((m) => [...m].some(estLettre)).length;
  return versLaVoix(guide.texte, guide.lecture ?? (mots > 1 ? "phrase" : "pause"));
}

/** Comment lire : `auDebut` est appelé quand le son commence vraiment (la bouche en coupe s'y cale). */
export type OptionsParler = {
  auDebut?: () => void;
  lecture?: FaconDeLire;
  translit?: string;
  /** Un son d'autorité précis pour ce texte (un mot du Coran par son récitateur). */
  son?: SonJouable | null;
  /** Prévenu de ce qui a parlé : un vrai son vérifié, ou la voix de synthèse du téléphone. */
  surSource?: (source: "son" | "synthese") => void;
};

/**
 * Lit un texte à voix haute. Pour l'arabe, un vrai son vérifié passe toujours avant la voix du
 * téléphone : celui qu'on fournit (un mot du Coran par son récitateur), sinon celui du registre
 * (enregistré puis validé). Une suite de syllabes (« بَ بِ بُ ») se dit syllabe par syllabe quand
 * chacune a son vrai son. Sans vrai son, ou s'il ne se lit pas, la voix du téléphone prend le relais.
 */
export function parler(texte: string, vitesse = 0.95, langue?: string, options?: OptionsParler): Promise<void> {
  if (typeof window === "undefined" || !texte.trim()) return Promise.resolve();
  const code = langue ?? (ARABE.test(texte) ? "ar" : "en");
  if (code === "ar") {
    const son = options?.son ?? sonVerifie(texteArabeDit(texte, options));
    if (son) {
      if (voixDisponible()) window.speechSynthesis.cancel();
      options?.surSource?.("son");
      return jouerSon(son, { lent: vitesse < 0.7, auDebut: options?.auDebut }).then((ok) => (ok ? undefined : direAvecLaVoix(texte, vitesse, code, options)));
    }
    const suite = options?.lecture === "complet" ? sonsEnSuite(texte) : null;
    if (suite) {
      if (voixDisponible()) window.speechSynthesis.cancel();
      options?.surSource?.("son");
      return suite.reduce<Promise<boolean>>(
        (avant, s, i) => avant.then((ok) => (ok ? (i ? attendre(320) : Promise.resolve()).then(() => jouerSon(s, { lent: vitesse < 0.7, auDebut: i ? undefined : options?.auDebut })) : false)),
        Promise.resolve(true),
      ).then((ok) => (ok ? undefined : direAvecLaVoix(texte, vitesse, code, options)));
    }
  }
  return direAvecLaVoix(texte, vitesse, code, options);
}

const attendre = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Les syllabes d'une suite (« بَ بِ بُ »), chacune avec son vrai son ; null s'il en manque un. */
function sonsEnSuite(texte: string): SonJouable[] | null {
  const parts = texte.trim().split(/\s+/);
  if (parts.length < 2 || parts.some((p) => [...p].filter(estLettre).length > 3)) return null;
  const sons = parts.map((p) => sonVerifie(texteArabeDit(p, { lecture: "complet" })));
  return sons.every(Boolean) ? (sons as SonJouable[]) : null;
}

/** La voix de synthèse du téléphone (le secours quand aucun vrai son n'existe). */
function direAvecLaVoix(texte: string, vitesse: number, code: string, options?: OptionsParler): Promise<void> {
  if (!voixDisponible()) return Promise.resolve();
  options?.surSource?.("synthese");
  const s = window.speechSynthesis;
  s.cancel();
  const dit = code === "ar" ? texteArabeDit(texte, options) : texte;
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
  arreterSon();
  if (voixDisponible()) window.speechSynthesis.cancel();
}
