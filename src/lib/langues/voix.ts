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

function choisir(langue: string): SpeechSynthesisVoice | null {
  const deja = choisies.get(langue);
  if (deja) return deja;
  const toutes = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(langue));
  if (!toutes.length) return null;
  const regionPreferee = langue === "en" ? ["en-GB", "en-US"] : ["ar-SA", "ar-EG", "ar-AE"];
  const score = (v: SpeechSynthesisVoice) =>
    (/natural|neural|premium|enhanced|online/i.test(v.name) ? 8 : 0) +
    ((PREFEREES[langue] ?? /./).test(v.name) ? 4 : 0) +
    (v.lang === regionPreferee[0] ? 2 : regionPreferee.includes(v.lang) ? 1 : 0) +
    (v.localService ? 0 : 1);
  const choisie = [...toutes].sort((a, b) => score(b) - score(a))[0];
  choisies.set(langue, choisie);
  return choisie;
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
export function parler(texte: string, vitesse = 0.95, langue?: string, options?: { auDebut?: () => void }): Promise<void> {
  if (!voixDisponible() || !texte.trim()) return Promise.resolve();
  const code = langue ?? (ARABE.test(texte) ? "ar" : "en");
  const s = window.speechSynthesis;
  s.cancel();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(texte);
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
