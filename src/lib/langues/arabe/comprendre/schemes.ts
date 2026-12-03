/*
 * Les schèmes (أَوْزَانٌ) : les moules où l'on coule les lettres d'une racine. فـ عـ لـ tiennent la place
 * des trois lettres de la racine : فَاعِلٌ sur ك ت ب donne كَاتِبٌ, « celui qui écrit ». Les exemples
 * de chaque schème sont pris dans les racines (racines.json).
 */

export type Groupe = "verbe" | "personne" | "action" | "lieu" | "qualite" | "pluriel";
export type Scheme = { s: string; nom: string; sens: string; groupe: Groupe; autres?: string[] };

export const GROUPES: { id: Groupe; nom: string; idee: string }[] = [
  { id: "verbe", nom: "Les formes du verbe", idee: "Le verbe de base (forme I) et ses neuf formes dérivées, chacune avec sa nuance." },
  { id: "personne", nom: "Celui qui fait, ce qui est fait", idee: "Les participes : l'agent (فَاعِلٌ) et le patient (مَفْعُولٌ), pour chaque forme." },
  { id: "action", nom: "Le nom de l'action (maṣdar)", idee: "Le fait d'agir : « l'écriture », « l'enseignement », « l'utilisation »." },
  { id: "lieu", nom: "Le lieu, le temps, l'instrument", idee: "Où et avec quoi l'action se fait : مَكْتَبٌ le bureau, مِفْتَاحٌ la clé." },
  { id: "qualite", nom: "Les qualités et les métiers", idee: "Les adjectifs, l'intensité, la comparaison, les métiers." },
  { id: "pluriel", nom: "Les pluriels brisés", idee: "Le pluriel qui change l'intérieur du mot : كِتَابٌ → كُتُبٌ." },
];

export const SCHEMES: Scheme[] = [
  { s: "فَعَلَ", nom: "Forme I", sens: "Le verbe de base, à l'accompli : « il a fait ». La voyelle du milieu varie (فَعِلَ, فَعُلَ).", groupe: "verbe", autres: ["فَعِلَ", "فَعُلَ"] },
  { s: "فَعَّلَ", nom: "Forme II", sens: "Intensité ou cause : faire faire, faire beaucoup. عَلِمَ « savoir » → عَلَّمَ « enseigner » (faire savoir).", groupe: "verbe" },
  { s: "فَاعَلَ", nom: "Forme III", sens: "Agir avec quelqu'un ou envers lui : كَاتَبَ « correspondre avec », سَاعَدَ « aider ».", groupe: "verbe" },
  { s: "أَفْعَلَ", nom: "Forme IV", sens: "Faire faire (cause) : خَرَجَ « sortir » → أَخْرَجَ « faire sortir ».", groupe: "verbe" },
  { s: "تَفَعَّلَ", nom: "Forme V", sens: "Le réfléchi de la forme II : on se fait à soi-même. تَعَلَّمَ « apprendre » (s'enseigner).", groupe: "verbe" },
  { s: "تَفَاعَلَ", nom: "Forme VI", sens: "L'un l'autre, ensemble : تَعَاوَنَ « coopérer », تَبَادَلَ « échanger ».", groupe: "verbe" },
  { s: "اِنْفَعَلَ", nom: "Forme VII", sens: "Subir, se laisser faire : كَسَرَ « briser » → اِنْكَسَرَ « se briser ».", groupe: "verbe" },
  { s: "اِفْتَعَلَ", nom: "Forme VIII", sens: "Agir pour soi, se faire : جَمَعَ « réunir » → اِجْتَمَعَ « se réunir ».", groupe: "verbe" },
  { s: "اِفْعَلَّ", nom: "Forme IX", sens: "Devenir de telle couleur ou avoir tel défaut (forme rare) : اِحْمَرَّ « devenir rouge », اِخْضَرَّ « verdir ».", groupe: "verbe" },
  { s: "اِسْتَفْعَلَ", nom: "Forme X", sens: "Demander, chercher à, estimer : غَفَرَ « pardonner » → اِسْتَغْفَرَ « demander pardon ».", groupe: "verbe" },
  { s: "فَاعِلٌ", nom: "Le participe actif", sens: "Celui qui fait l'action : كَاتِبٌ « celui qui écrit, écrivain ».", groupe: "personne", autres: ["فَاعِلَةٌ"] },
  { s: "مَفْعُولٌ", nom: "Le participe passif", sens: "Ce qui subit l'action : مَكْتُوبٌ « écrit », مَعْرُوفٌ « connu ».", groupe: "personne" },
  { s: "مُفَعِّلٌ", nom: "Participe actif de la forme II", sens: "Celui qui fait faire : مُعَلِّمٌ « enseignant ».", groupe: "personne" },
  { s: "مُفَعَّلٌ", nom: "Participe passif de la forme II", sens: "Ce qu'on a fait faire : مُنَظَّمٌ « organisé ».", groupe: "personne" },
  { s: "مُفَاعِلٌ", nom: "Participe actif de la forme III", sens: "Celui qui agit avec, envers : مُسَاعِدٌ « assistant ».", groupe: "personne" },
  { s: "مُفْعِلٌ", nom: "Participe actif de la forme IV", sens: "Celui qui accomplit l'action de la forme IV : مُسْلِمٌ « musulman » (celui qui se soumet à Dieu), مُخْرِجٌ « réalisateur » (celui qui fait sortir).", groupe: "personne" },
  { s: "مُتَفَعِّلٌ", nom: "Participe actif de la forme V", sens: "Celui qui se fait à lui-même : مُتَعَلِّمٌ « apprenant ».", groupe: "personne" },
  { s: "مُفْتَعِلٌ", nom: "Participe actif de la forme VIII", sens: "Celui qui agit pour soi : مُجْتَهِدٌ « appliqué ».", groupe: "personne" },
  { s: "مُسْتَفْعِلٌ", nom: "Participe actif de la forme X", sens: "Celui qui demande, utilise : مُسْتَخْدِمٌ « utilisateur ».", groupe: "personne" },
  { s: "فَعْلٌ", nom: "Maṣdar de la forme I", sens: "Le nom de l'action la plus simple : فَهْمٌ « la compréhension ».", groupe: "action", autres: ["فِعْلٌ", "فُعْلٌ"] },
  { s: "فُعُولٌ", nom: "Maṣdar (ou pluriel)", sens: "Souvent l'action d'un verbe de mouvement : دُخُولٌ « l'entrée », خُرُوجٌ « la sortie ».", groupe: "action" },
  { s: "فِعَالَةٌ", nom: "Maṣdar d'un métier", sens: "Une activité, un métier : كِتَابَةٌ « l'écriture », تِجَارَةٌ « le commerce ».", groupe: "action" },
  { s: "تَفْعِيلٌ", nom: "Maṣdar de la forme II", sens: "تَعْلِيمٌ « l'enseignement », تَنْظِيمٌ « l'organisation ».", groupe: "action" },
  { s: "مُفَاعَلَةٌ", nom: "Maṣdar de la forme III", sens: "مُسَاعَدَةٌ « l'aide », مُشَارَكَةٌ « la participation ».", groupe: "action" },
  { s: "إِفْعَالٌ", nom: "Maṣdar de la forme IV", sens: "إِسْلَامٌ « la soumission (à Dieu) », إِرْسَالٌ « l'envoi ».", groupe: "action" },
  { s: "تَفَعُّلٌ", nom: "Maṣdar de la forme V", sens: "تَعَلُّمٌ « l'apprentissage ».", groupe: "action" },
  { s: "تَفَاعُلٌ", nom: "Maṣdar de la forme VI", sens: "تَعَاوُنٌ « la coopération ».", groupe: "action" },
  { s: "اِنْفِعَالٌ", nom: "Maṣdar de la forme VII", sens: "اِنْكِسَارٌ « la cassure », اِنْطِلَاقٌ « le départ ».", groupe: "action" },
  { s: "اِفْتِعَالٌ", nom: "Maṣdar de la forme VIII", sens: "اِجْتِمَاعٌ « la réunion », اِحْتِرَامٌ « le respect ».", groupe: "action" },
  { s: "اِسْتِفْعَالٌ", nom: "Maṣdar de la forme X", sens: "اِسْتِخْدَامٌ « l'utilisation », اِسْتِقْبَالٌ « l'accueil ».", groupe: "action" },
  { s: "مَفْعَلٌ", nom: "Le lieu ou le moment", sens: "Là où, quand l'action se fait : مَكْتَبٌ « le bureau », مَلْعَبٌ « le terrain de jeu ».", groupe: "lieu", autres: ["مَفْعِلٌ"] },
  { s: "مَفْعَلَةٌ", nom: "Le lieu de beaucoup de choses", sens: "مَكْتَبَةٌ « la bibliothèque » (le lieu des livres), مَدْرَسَةٌ « l'école ».", groupe: "lieu", autres: ["مَفْعِلَةٌ"] },
  { s: "مِفْعَالٌ", nom: "L'instrument", sens: "Ce avec quoi on fait : مِفْتَاحٌ « la clé » (ce qui ouvre), مِيزَانٌ « la balance ».", groupe: "lieu", autres: ["مِفْعَلٌ", "مِفْعَلَةٌ"] },
  { s: "فَعِيلٌ", nom: "La qualité durable", sens: "Un adjectif qui dit ce qu'on est : كَبِيرٌ « grand », جَمِيلٌ « beau ».", groupe: "qualite", autres: ["فَعِيلَةٌ"] },
  { s: "فَعَّالٌ", nom: "Le métier, l'intensité", sens: "Celui qui fait beaucoup, ou dont c'est le métier : خَبَّازٌ « boulanger », نَجَّارٌ « menuisier ».", groupe: "qualite", autres: ["فَعَّالَةٌ"] },
  { s: "أَفْعَلُ", nom: "Le comparatif, les couleurs", sens: "Plus… que, le plus : أَكْبَرُ « plus grand » ; et les couleurs : أَحْمَرُ « rouge ».", groupe: "qualite" },
  { s: "فَعْلِيٌّ", nom: "L'adjectif de relation", sens: "Qui se rapporte à : شَمْسِيٌّ « solaire » ; avec la voyelle ـِ : عِلْمِيٌّ « scientifique ».", groupe: "qualite", autres: ["فِعْلِيٌّ", "فَعَلِيٌّ"] },
  { s: "فُعْلَانٌ", nom: "Le nom en -ān", sens: "Souvent un état ou un nom d'action : غُفْرَانٌ « le pardon ».", groupe: "qualite" },
  { s: "أَفْعَالٌ", nom: "Pluriel brisé", sens: "Un pluriel très courant : أَوْلَادٌ « enfants », أَقْلَامٌ « stylos ».", groupe: "pluriel" },
  { s: "فُعُلٌ", nom: "Pluriel brisé", sens: "كُتُبٌ « livres », مُدُنٌ « villes ».", groupe: "pluriel" },
  { s: "فِعَالٌ", nom: "Pluriel brisé (ou nom)", sens: "رِجَالٌ « hommes », كِبَارٌ « grands » ; aussi des noms : كِتَابٌ.", groupe: "pluriel" },
  { s: "مَفَاعِلُ", nom: "Pluriel brisé", sens: "Le pluriel des noms en مَـ : مَكَاتِبُ « bureaux », مَدَارِسُ « écoles ».", groupe: "pluriel" },
  { s: "فُعَلَاءُ", nom: "Pluriel brisé", sens: "Pour des personnes : عُلَمَاءُ « savants », وُزَرَاءُ « ministres ».", groupe: "pluriel" },
];
