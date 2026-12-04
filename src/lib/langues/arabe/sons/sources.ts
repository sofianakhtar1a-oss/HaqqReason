/*
 * D'où viennent les sons de la partie arabe : chaque source avec son auteur, sa licence et son lien.
 * La page « Les vrais sons » les affiche ; un test vérifie que chacune a sa licence et son adresse.
 */

export type SourceAudio = {
  id: string;
  nom: string;
  /** Ce qu'elle fait entendre dans l'application. */
  sert: string;
  auteur: string;
  licence: string;
  lienLicence?: string;
  lien: string;
  /** Comment l'application s'en sert (copie, lecture directe…). */
  usage: string;
};

export const SOURCES_AUDIO: SourceAudio[] = [
  {
    id: "everyayah",
    nom: "Les récitations d'EveryAyah",
    sert: "Les versets récités, et les mots et liaisons du pont « du mot à la page », dits par al-Ḥuṣarī (récitation d'enseignement, al-muṣḥaf al-muʿallim).",
    auteur: "Shaykh Maḥmūd Khalīl al-Ḥuṣarī ; aussi al-Minshāwī et Mishary al-ʿAfāsī, au choix",
    licence: "Fichiers mis à disposition par EveryAyah pour l'écoute",
    lien: "https://everyayah.com",
    usage: "Écoutés directement depuis everyayah.com : rien n'est copié. Pour un mot ou une liaison, on joue le passage exact du verset.",
  },
  {
    id: "quran-align",
    nom: "quran-align (minutage mot à mot)",
    sert: "Le début et la fin de chaque mot dans la récitation d'al-Ḥuṣarī : c'est ce qui permet de faire entendre un mot ou une liaison seuls.",
    auteur: "Collin Fair",
    licence: "Creative Commons Attribution 4.0 International (CC BY 4.0)",
    lienLicence: "https://creativecommons.org/licenses/by/4.0/",
    lien: "https://github.com/cpfair/quran-align",
    usage: "Données du 24 novembre 2016, réduites aux seuls segments, sans autre changement. Un mot n'est gardé que là où le récitateur le dit sans liaison avec ses voisins.",
  },
  {
    id: "tanzil",
    nom: "Tanzil (texte du Coran)",
    sert: "Le texte ʿuthmānī sur lequel les mots du minutage sont comptés.",
    auteur: "Tanzil Project",
    licence: "Creative Commons Attribution 3.0 (texte copié sans modification)",
    lienLicence: "https://creativecommons.org/licenses/by/3.0/",
    lien: "https://tanzil.net",
    usage: "Texte copié tel quel, avec sa notice.",
  },
  {
    id: "studio",
    nom: "Le studio de HaqqReason",
    sert: "Les lettres, leurs voyelles, les signes, les syllabes et les mots d'exemple de l'alphabet.",
    auteur: "Enregistrés, réécoutés et validés un par un par le créateur de HaqqReason",
    licence: "Tous droits réservés",
    lien: "/langues/arabe",
    usage: "Chaque prise est réécoutée avant d'être gardée ; une prise refusée ne joue plus.",
  },
  {
    id: "synthese",
    nom: "La voix de synthèse de ton appareil",
    sert: "Le secours, pour ce qui n'a pas encore de son vérifié. Le bouton « écouter » prend alors un contour pointillé.",
    auteur: "Le système de ton téléphone ou de ton ordinateur",
    licence: "Voix du système, sans enregistrement",
    lien: "/langues/arabe",
    usage: "Le texte lui est donné entièrement vocalisé ; elle peut pourtant se tromper : ce n'est jamais une référence.",
  },
];
