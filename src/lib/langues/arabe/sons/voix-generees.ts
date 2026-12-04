/*
 * Les voix générées possibles pour ce qu'aucune voix humaine ne couvre (vocabulaire, phrases), par
 * l'AI Gateway de Vercel : aucun compte à part, la dépense est celle du compte Vercel du site. Rien ne
 * part sans un geste du créateur dans le studio, où le prix s'affiche avant ; chaque son généré reste
 * « à valider » et ne joue pour l'élève qu'après son ✓.
 * Prix relevés le 4 décembre 2026 dans la liste des modèles de l'AI Gateway (par caractère).
 */

export type IdVoixGeneree = "elevenlabs-v2" | "mai-voice-2" | "gemini-tts";

export type VoixGeneree = {
  id: IdVoixGeneree;
  nom: string;
  detail: string;
  /** Le modèle, tel que l'AI Gateway le nomme. */
  modele: string;
  /** La voix par défaut (sinon : celle de la langue). */
  voix?: string;
  langue?: string;
  /** Une consigne de diction (modèles qui en acceptent). */
  consignes?: string;
  format: "mp3" | "wav";
  /** Dollars par caractère ; null quand le prix dépend du son produit. */
  prixCaractere: number | null;
  /** La voix peut-elle être changée (identifiant d'une voix de la bibliothèque) ? */
  voixLibre: boolean;
};

export const VOIX_GENEREES: VoixGeneree[] = [
  {
    id: "elevenlabs-v2",
    nom: "ElevenLabs Multilingual v2",
    detail: "Bonne diction de l'arabe vocalisé. Pour un accent natif, colle l'identifiant d'une voix arabe de la bibliothèque ElevenLabs.",
    modele: "elevenlabs/eleven-multilingual-v2",
    voix: "hpp4J3VqNfWAUOO0d1Us",
    format: "mp3",
    prixCaractere: 0.00008,
    voixLibre: true,
  },
  {
    id: "mai-voice-2",
    nom: "Microsoft MAI-Voice-2",
    detail: "La voix arabe de Microsoft, choisie par la langue. Moins chère.",
    modele: "microsoft/mai-voice-2",
    langue: "ar",
    format: "mp3",
    prixCaractere: 0.000022,
    voixLibre: true,
  },
  {
    id: "gemini-tts",
    nom: "Google Gemini 3.8 Flash TTS",
    detail: "Suit une consigne de diction : arabe littéral, chaque voyelle écrite. Facturée au son produit.",
    modele: "google/gemini-3.8-flash-tts",
    voix: "Kore",
    consignes: "اقرأ النص بالعربية الفصحى قراءة واضحة متأنية، وانطق كل حركة مكتوبة كما هي تمامًا، دون زيادة ولا نقص.",
    format: "wav",
    prixCaractere: null,
    voixLibre: true,
  },
];

export const voixGeneree = (id: string) => VOIX_GENEREES.find((v) => v.id === id);

/**
 * Huit textes pour comparer les voix avant de dépenser : les lettres qui trompent (ق ع ح ض ظ ص ط ء ر),
 * le tanwīn, l'article, une phrase. Écrits comme la voix les reçoit (entièrement vocalisés).
 */
export const TEXTES_ESSAI: string[] = [
  "قَلْبٌ",
  "عِلْمٌ",
  "حَيَاةٌ",
  "ضَوْءٌ",
  "ظِلٌّ",
  "صَبْرٌ",
  "الطَّالِبُ فِي الْمَدْرَسَةِ.",
  "رَأَيْتُ رَجُلًا يَقْرَأُ كِتَابًا.",
];

/** Le prix estimé d'un nombre de caractères avec cette voix (null si inconnu d'avance). */
export const prixEstime = (v: VoixGeneree, caracteres: number) => (v.prixCaractere === null ? null : v.prixCaractere * caracteres);

/** Le corps de la demande à l'AI Gateway (POST /v4/ai/speech-model). */
export function corpsDemande(v: VoixGeneree, texte: string, voixPerso?: string): Record<string, string> {
  const corps: Record<string, string> = { text: texte, outputFormat: v.format };
  const voix = voixPerso?.trim() || v.voix;
  if (voix) corps.voice = voix;
  if (v.langue && !voixPerso?.trim()) corps.language = v.langue;
  if (v.consignes) corps.instructions = v.consignes;
  return corps;
}
