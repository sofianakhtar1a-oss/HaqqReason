/*
 * « Du mot à la page » : les paliers qui mènent de « Lis tout seul » (des mots de 2 à 5 lettres) à la
 * lecture d'une page entière du muṣḥaf. La banque (pont.json) est construite par
 * scripts/langues/arabe/coran/construire.mts à partir du texte ʿuthmānī (Tanzil) ; chaque élément porte
 * sa lecture, calculée par le moteur du tajwīd.
 */

export type IdPalier = "mots" | "eclairs" | "trains" | "liaisons" | "formules" | "courts" | "lettres" | "arrets" | "pieges" | "versets" | "sourates" | "longs" | "page";

/** Comment un palier se pratique. */
export type SortePalier = "mot" | "groupe" | "verset" | "qcm" | "sourate" | "page";

export type Palier = {
  id: IdPalier;
  titre: string;
  idee: string;
  icone: string;
  couleur: "corail" | "azur" | "emeraude" | "or" | "amethyste" | "rose";
  sorte: SortePalier;
  /** Combien d'éléments par séance. */
  parSeance: number;
  /** Ce qu'on y apprend, en une phrase, sur la page de la séance. */
  conseil: string;
};

export const PALIERS: Palier[] = [
  { id: "mots", titre: "Les mots du Coran", icone: "📖", couleur: "emeraude", sorte: "mot", parSeance: 10, idee: "De vrais mots, dans l'écriture du muṣḥaf, des plus fréquents aux plus rares.", conseil: "Le muṣḥaf écrit quelques sons à sa façon : ٱ (l'alif qui s'efface), le petit alif ـٰ (un « ā »), le petit wāw ـۥ (un « ū »). Lis chaque mot comme si tu t'arrêtais dessus." },
  { id: "eclairs", titre: "Les mots-éclairs", icone: "⚡", couleur: "or", sorte: "mot", parSeance: 12, idee: "Les quarante mots qui reviennent sans cesse : reconnais-les d'un coup d'œil.", conseil: "Le mot ne reste que quelques secondes : lis-le d'un regard, sans épeler. Ces petits mots font une bonne partie du texte : les connaître par cœur libère l'attention pour le reste." },
  { id: "trains", titre: "Les mots-trains", icone: "🚂", couleur: "corail", sorte: "mot", parSeance: 8, idee: "Des mots longs qui portent particules et pronoms : lis-les wagon par wagon.", conseil: "Un mot du Coran peut porter tout un train : une particule devant (wa-, fa-, la-, sa-), le mot, des pronoms derrière (-ka, -hum, -hā). Coupe-le en syllabes, puis lis-le d'un trait." },
  { id: "liaisons", titre: "Deux mots qui s'enchaînent", icone: "🔗", couleur: "azur", sorte: "groupe", parSeance: 8, idee: "L'alif qui s'efface, la lettre qui se fond : on ne lit plus mot par mot.", conseil: "En arabe, on ne s'arrête pas entre les mots : la fin de l'un touche le début de l'autre. Regarde la jonction avant de lire." },
  { id: "formules", titre: "Les formules du Coran", icone: "🔁", couleur: "amethyste", sorte: "groupe", parSeance: 8, idee: "Les phrases qui reviennent : lis-en une, tu la reconnaîtras partout.", conseil: "Ces formules reviennent des dizaines de fois : une fois bien lues, elles se lisent ensuite d'un seul élan." },
  { id: "courts", titre: "Les versets courts", icone: "🌱", couleur: "emeraude", sorte: "verset", parSeance: 6, idee: "Un verset entier, d'un à quatre mots, et l'arrêt de la fin.", conseil: "À la fin du verset, on s'arrête : la dernière voyelle tombe, le tanwīn « -an » devient « ā » (mais « -atan » devient « -ah »), le ة se dit « h »." },
  { id: "lettres", titre: "Les lettres détachées", icone: "✨", couleur: "or", sorte: "verset", parSeance: 7, idee: "الٓمٓ, كٓهيعٓصٓ : les lettres qu'on épelle au début de vingt-neuf sourates.", conseil: "Ces lettres se lisent par leur nom, comme dans l'alphabet. La vague ٓ au-dessus annonce un allongement de six temps (quatre ou six pour le ʿayn)." },
  { id: "arrets", titre: "Les signes d'arrêt", icone: "🚦", couleur: "rose", sorte: "qcm", parSeance: 8, idee: "Les petits signes au-dessus des lignes : où s'arrêter, où continuer.", conseil: "Le muṣḥaf indique où l'on peut reprendre son souffle sans abîmer le sens. Quand on reprend après un arrêt, un mot qui commence par ٱ prend sa voyelle." },
  { id: "pieges", titre: "Les pièges du muṣḥaf", icone: "🪤", couleur: "corail", sorte: "qcm", parSeance: 8, idee: "Les mots qui ne se lisent pas comme ils s'écrivent.", conseil: "Le muṣḥaf garde l'écriture des premiers copistes : une lettre muette, un signe rare, une lecture particulière. Une fois connus, ces pièges ne piègent plus." },
  { id: "versets", titre: "Les versets", icone: "🌿", couleur: "azur", sorte: "verset", parSeance: 5, idee: "Des versets de cinq à quinze mots, avec leurs signes d'arrêt.", conseil: "Lis d'un trait jusqu'à un signe ou à la fin. Tu bloques sur un mot ? Touche-le : seul celui-là se révèle." },
  { id: "sourates", titre: "Les sourates courtes", icone: "🕌", couleur: "amethyste", sorte: "sourate", parSeance: 1, idee: "Une sourate entière, de la plus courte à la plus longue du dernier juzʾ.", conseil: "Lis verset par verset, puis toute la sourate d'un trait. Le récitateur peut t'accompagner." },
  { id: "longs", titre: "Les grands versets", icone: "🏔️", couleur: "rose", sorte: "verset", parSeance: 2, idee: "Āyat al-Kursī, le verset de la dette : respirer aux signes, tenir la distance.", conseil: "Un grand verset se lit par souffles : d'un signe d'arrêt au suivant. Chronomètre-toi : la deuxième lecture est toujours plus fluide." },
  { id: "page", titre: "La page du muṣḥaf", icone: "📜", couleur: "or", sorte: "page", parSeance: 1, idee: "Une page entière, comme dans un muṣḥaf : les 604 pages, et la carte de tes lectures.", conseil: "Une page se lit comme un chemin : verset par verset, en t'arrêtant aux signes. Commence par la Fātiḥa et le dernier juzʾ." },
];

export const palierDe = (id: string) => PALIERS.find((p) => p.id === id);

/** Un élément de la banque. */
export type ElementPont = {
  /** Le texte à lire : un mot, un passage, ou un verset entier (tel qu'il est écrit dans le muṣḥaf). */
  t: string;
  /** Sa lecture, à la pause à la fin (pour un QCM d'arrêt : les deux morceaux, séparés par « ‖ »). */
  p: string;
  /** Pour un mot seul : sa lecture au fil du texte, avec sa dernière voyelle (« inna » ; à la pause « inn »). */
  f?: string;
  /** La référence : sourate, verset. */
  s: number;
  v: number;
  /** Les mots du passage dans le verset (bornes comprises), ou le mot visé dans un verset. */
  d?: number;
  a?: number;
  /** Le nombre de fois que le mot, le passage ou la formule revient dans le Coran. */
  n?: number;
  /** Une explication : la liaison, le piège, le signe, les lettres détachées… */
  x?: string;
  /** Les choix d'un QCM : le premier est le bon (mélangés à l'affichage). */
  q?: string[];
  /** Les signes d'arrêt du verset : [indice du mot qu'ils suivent, signe]. */
  w?: [number, string][];
  /** La famille (pour varier une séance) : la sorte de liaison, le signe d'arrêt… */
  c?: string;
};

/**
 * Un mot ou un passage du pont dit par al-Ḥuṣarī (récitation d'enseignement d'EveryAyah) : sourate,
 * verset, début et fin dans le fichier du verset (millisecondes), et la lecture qu'on y entend.
 * Construit par scripts/langues/arabe/coran/sons-pont.mts (minutage quran-align, CC BY 4.0).
 */
export type SonPont = [s: number, v: number, debut: number, fin: number, lu: string];

export type SonsPont = { source: string; recitation: string; sons: Record<string, SonPont> };

/** La clé d'un élément du pont dans sons-pont.json. */
export const cleSonPont = (palier: string, el: Pick<ElementPont, "t" | "s" | "v" | "d" | "a">) => `${palier}|${el.s}:${el.v}|${el.d ?? ""}-${el.a ?? ""}|${el.t}`;

export type BanquePont = {
  source: string;
  paliers: Record<Exclude<IdPalier, "sourates" | "page">, ElementPont[]>;
  /** Les sourates du palier « sourates » : numéro, versets, mots. */
  sourates: [number, number, number][];
  stats: {
    mots: number;
    formes: number;
    couvertureEclairs: number;
    plusLongMot: { t: string; p: string; s: number; v: number; lettres: number };
    plusLongVerset: { s: number; v: number; mots: number };
    signes: Record<string, number>;
  };
};

/** Les signes d'arrêt du muṣḥaf de Médine, et ce qu'ils demandent. */
export const SIGNES_ARRET: { signe: string; nom: string; ar: string; sens: string; court: string }[] = [
  { signe: "ۘ", nom: "mīm", ar: "الْوَقْفُ اللَّازِمُ", sens: "Arrêt obligatoire : enchaîner changerait le sens.", court: "S'arrêter, obligatoirement" },
  { signe: "ۗ", nom: "qilā (قلى)", ar: "الْوَقْفُ أَوْلَى", sens: "S'arrêter est préférable ; continuer reste permis.", court: "S'arrêter, de préférence" },
  { signe: "ۚ", nom: "jīm", ar: "الْوَقْفُ الْجَائِزُ", sens: "Arrêt permis : s'arrêter ou continuer se valent.", court: "Au choix : s'arrêter ou continuer" },
  { signe: "ۖ", nom: "ṣilā (صلى)", ar: "الْوَصْلُ أَوْلَى", sens: "Continuer est préférable ; s'arrêter reste permis.", court: "Continuer, de préférence" },
  { signe: "ۛ", nom: "les trois points (taʿānuq)", ar: "تَعَانُقُ الْوَقْفِ", sens: "Ils vont par deux : s'arrêter à l'un des deux, jamais aux deux.", court: "S'arrêter à l'un des deux, pas aux deux" },
  { signe: "ۙ", nom: "lā", ar: "الْوَقْفُ الْمَمْنُوعُ", sens: "Ne pas s'arrêter ici : on lit d'un trait (si l'on s'arrête quand même, on reprend un peu avant).", court: "Ne pas s'arrêter" },
];
export const SIGNE_SAKTA = "ۜ";

/** Les séries de « Lis tout seul » pour les paliers, les sourates et les pages. */
export const etapePont = (id: IdPalier) => `pont-${id}`;
export const estEtapePont = (id: string) => /^pont-(?:mots|eclairs|trains|liaisons|formules|courts|lettres|arrets|pieges|versets|longs)$/.test(id);
