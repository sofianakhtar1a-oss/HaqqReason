/*
 * L'écriture arabe : harakat, lettres, comparaison des réponses.
 * Sans dépendance : sert au serveur (points), au navigateur (exercices, dictées) et aux scripts de contrôle.
 */

/** Les signes posés sur les lettres : tanwîn, fatha, damma, kasra, chadda, soukoun, madda, hamza suscrite et souscrite, alif suscrit (pas les chiffres arabes, qui les suivent). */
export const HARAKAT = /[\u064B-\u065F\u0670]/g;
const UNE_HARAKA = /^[\u064B-\u065F\u0670]$/;
/** Le trait d'allongement (tatwîl), purement décoratif. */
export const TATWIL = /ـ/g;
/** Une lettre arabe de base (sans les signes). */
export const LETTRE = /[ء-غف-يٱپچڤگکی]/;

export const estHaraka = (c: string) => UNE_HARAKA.test(c);
export const sansHarakat = (s: string) => s.normalize("NFC").replace(HARAKAT, "").replace(TATWIL, "");

/**
 * Forme comparable d'une réponse : sans harakat ni tatwîl ni ponctuation, espaces resserrés,
 * et les lettres des claviers persans ramenées à l'arabe (ی → ي, ک → ك) : un téléphone réglé en persan
 * ou en ourdou les tape à la place.
 */
export function formeArabe(s: string): string {
  return sansHarakat(s)
    .replace(/[یے]/g, "ي")
    .replace(/ک/g, "ك")
    .replace(/[،؛؟۔.,;:!?«»"'()[\]{}\-–—…]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Forme indulgente : en plus, les hamzas portées (أ إ آ ٱ ؤ ئ) se ramènent à leur support, la tâ marbûta
 * à hâ, l'alif maqsûra à yâ. Une réponse juste à ces détails près est « presque » juste.
 */
export function formeIndulgente(s: string): string {
  return formeArabe(s)
    .replace(/[آأإٱ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ء/g, "");
}

export type ResultatArabe = "juste" | "presque" | "faux";

/** Compare une réponse écrite en arabe à celle attendue (les harakat ne comptent pas). */
export function verifierArabe(attendu: string, donne: string): ResultatArabe {
  const a = formeArabe(attendu);
  const d = formeArabe(donne);
  if (!d) return "faux";
  if (a === d) return "juste";
  if (formeIndulgente(attendu) === formeIndulgente(donne)) return "presque";
  return "faux";
}

/* ---------- Contrôle des harakat (scripts de vérification des contenus) ---------- */

const ALIF = "ا";
const LAM = "ل";
const SOUKOUN = "ْ";
const CHADDA = "ّ";
/** Lettres qui ne portent pas forcément de voyelle : alif (et alif wasla), alif maqsûra. */
const SANS_VOYELLE_PERMISE = new Set(["\u0627", "\u0649", "\u0671", "\u0622"]);
/** Les lettres solaires : après « al », le lâm ne se prononce pas et la lettre suivante porte la chadda. */
export const SOLAIRES = new Set([..."تثدذرزسشصضطظلن"]);

/** Découpe un mot en lettres, chacune avec ses signes. */
export function lettresEtSignes(mot: string): { lettre: string; signes: string }[] {
  const sortie: { lettre: string; signes: string }[] = [];
  for (const c of mot.normalize("NFC").replace(TATWIL, "")) {
    if (estHaraka(c)) {
      if (sortie.length) sortie[sortie.length - 1].signes += c;
    } else sortie.push({ lettre: c, signes: "" });
  }
  return sortie;
}

/**
 * Les lettres d'un mot qui devraient porter une haraka et n'en portent pas.
 * Exceptions admises : alif et alif maqsûra ; wâw et yâ de prolongation (après damma ou kasra) ;
 * le lâm de l'article devant une lettre solaire chaddée ; l'alif de l'article ; la dernière lettre
 * (forme de pause, quand le mot est cité sans désinence).
 */
export function lettresSansHaraka(mot: string): string[] {
  const l = lettresEtSignes(mot).filter((x) => LETTRE.test(x.lettre) || x.lettre === "ٱ");
  const manquantes: string[] = [];
  l.forEach((x, i) => {
    if (x.signes) return;
    if (SANS_VOYELLE_PERMISE.has(x.lettre)) return;
    const prec = l[i - 1];
    // Prolongation : وُ après damma, يِ après kasra.
    if (x.lettre === "و" && prec?.signes.includes("ُ")) return;
    if (x.lettre === "ي" && prec?.signes.includes("ِ")) return;
    // Wâw du pluriel suivi de l'alif muet (كَتَبُوا).
    if (x.lettre === "و" && l[i + 1]?.lettre === ALIF && i + 1 === l.length - 1) return;
    // Lâm de l'article devant une lettre solaire chaddée (الشَّمْسُ, وَالشَّمْسُ, لِلرَّجُلِ : l'alif tombe après لِـ).
    if (x.lettre === LAM && l[i + 1]?.signes.includes(CHADDA) && SOLAIRES.has(l[i + 1].lettre) && (prec?.lettre === ALIF || prec?.lettre === "\u0671" || prec?.lettre === LAM)) return;
    // Dernière lettre sans désinence (forme de pause).
    if (i === l.length - 1) return;
    manquantes.push(x.lettre);
  });
  return manquantes;
}

/** Vrai si un texte arabe est entièrement vocalisé (aux exceptions près, voir lettresSansHaraka). */
export function bienVocalise(texte: string): boolean {
  return texte
    .split(/[\s،؛؟.,!?:;«»()\-–—]+/)
    .filter((m) => LETTRE.test(m))
    .every((m) => lettresSansHaraka(m).length === 0);
}

/** Les mots d'un texte arabe mal vocalisés, pour les signaler. */
export function motsMalVocalises(texte: string): string[] {
  return texte
    .split(/[\s،؛؟.,!?:;«»()\-–—]+/)
    .filter((m) => LETTRE.test(m))
    .filter((m) => lettresSansHaraka(m).length > 0);
}

/** Un soukoun mal placé : sur la première lettre d'un mot (impossible en arabe, sauf l'alif wasla absent). */
export const soukounInitial = (mot: string) => lettresEtSignes(mot)[0]?.signes.includes(SOUKOUN) ?? false;

/**
 * Deux soukouns ne se suivent pas : un mot fini par un soukoun, devant un mot qui commence par l'alif
 * de liaison (الْـ, اِسْمٌ, اِبْنٌ…), prend une voyelle (كَتَبَتِ الْبِنْتُ, مِنَ الْبَيْتِ, عَنِ الْأَمْرِ).
 * Renvoie les paires fautives (« كَتَبَتْ الْبِنْتُ »).
 */
export function soukounsQuiSeSuivent(texte: string): string[] {
  const mots = texte.normalize("NFC").split(/\s+/).filter(Boolean);
  const fautes: string[] = [];
  for (let i = 0; i + 1 < mots.length; i++) {
    const lettres = lettresEtSignes(mots[i].replace(/[،؛؟.,!?:;«»()\-–—]+$/g, "")).filter((x) => LETTRE.test(x.lettre));
    const derniere = lettres[lettres.length - 1];
    const suivant = mots[i + 1].replace(/^[«(\-–—]+/, "");
    if (derniere?.signes.includes(SOUKOUN) && /^[اٱ]/.test(suivant)) fautes.push(`${mots[i]} ${mots[i + 1]}`);
  }
  return fautes;
}
