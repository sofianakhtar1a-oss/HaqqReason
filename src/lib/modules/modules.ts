/*
 * Les modules modifiables depuis le mode créateur : la page « Par où veux-tu commencer ? »,
 * Le Calame, L'Alambic et Le Truchement (la bibliothèque a son propre éditeur).
 *
 * Chaque module décrit ici ses textes (avec leur valeur d'origine), ses listes (outils, onglets, cartes :
 * renommer, réordonner, masquer, supprimer) et, pour Le Truchement, son vocabulaire.
 * Le créateur enregistre un brouillon, puis le publie ; rien n'est perdu : une suppression va
 * dans la corbeille du module, et chaque publication garde la précédente dans l'historique.
 *
 * Ce fichier est partagé entre le serveur et le navigateur ; il ne touche pas à la base.
 */
import { THEMES } from "@/lib/langues/themes/index";
import type { Entree, Niveau, Theme } from "@/lib/langues/types";

export type ModuleId = "entree" | "accueil" | "calame" | "alambic" | "langues" | "monde" | "corps" | "logique";
export const IDS_MODULES: ModuleId[] = ["entree", "accueil", "calame", "alambic", "langues", "monde", "corps", "logique"];

export type Champ = { cle: string; libelle: string; defaut: string; long?: boolean; aide?: string; nombre?: { min: number; max: number } };
export type Section = { titre: string; champs: Champ[] };
export type DefListe = {
  id: string;
  titre: string;
  aide: string;
  /** Les champs modifiables de chaque élément. */
  champs: { cle: string; libelle: string; long?: boolean; aide?: string }[];
  /** Les éléments d'origine, avec leurs valeurs. */
  elements: { id: string; valeurs: Record<string, string> }[];
  /** Le champ qui nomme l'élément dans l'éditeur. */
  nom: string;
};
export type DefModule = {
  id: ModuleId;
  nom: string;
  description: string;
  adresse: string;
  accent: "or" | "emeraude" | "amethyste" | "azur" | "safran" | "carmin" | "pourpre";
  sections: Section[];
  listes: DefListe[];
  vocabulaire?: boolean;
};

/* ---------- Ce qui est enregistré ---------- */

export type ElementListe = { id: string; visible: boolean; valeurs: Record<string, string> };
export type ThemeEdite = { id: string; nom: string; description: string; icone: string; visible: boolean; entrees: Entree[] };
export type Supprime =
  | { id: string; type: "element"; liste: string; libelle: string; le: number; donnees: ElementListe; position: number }
  | { id: string; type: "theme"; libelle: string; le: number; donnees: ThemeEdite; position: number }
  | { id: string; type: "mot"; theme: string; libelle: string; le: number; donnees: Entree; position: number };

export type Contenu = {
  v: 1;
  /** Seuls les textes changés sont gardés ; les autres suivent la valeur d'origine. */
  textes: Record<string, string>;
  listes: Record<string, ElementListe[]>;
  /** Absent : le vocabulaire d'origine. Présent : les thèmes modifiés ; les mots ajoutés au code depuis s'y ajoutent à l'affichage. */
  themes?: ThemeEdite[];
  /** Thèmes (« id ») et mots (« theme:mot ») d'origine retirés exprès : ils ne reviennent pas, même corbeille vidée. */
  retires?: string[];
  corbeille: Supprime[];
};

export const contenuVide = (): Contenu => ({ v: 1, textes: {}, listes: {}, corbeille: [] });

/* ---------- Les définitions ---------- */

const ACCUEIL: DefModule = {
  id: "accueil",
  nom: "Page « Par où veux-tu commencer ? »",
  description: "La page qui présente les espaces aux visiteurs : son titre, son introduction, et une carte par espace.",
  adresse: "/utilisateur",
  accent: "or",
  sections: [
    {
      titre: "En-tête de la page",
      champs: [
        { cle: "titre", libelle: "Titre", defaut: "Par où veux-tu commencer ?" },
        { cle: "intro", libelle: "Introduction", defaut: "Huit espaces : écrire, transformer tes fichiers, apprendre une langue, parcourir le monde, découvrir le corps humain, apprendre à raisonner, lire, et comprendre l'islam en vidéo. Tu passes de l'un à l'autre quand tu veux.", long: true },
        { cle: "meta.description", libelle: "Description pour Google", defaut: "Huit espaces : Le Calame pour écrire, L'Alambic pour convertir ses fichiers, Le Polyglotte pour apprendre les langues (l'anglais et l'arabe), Le Portulan pour apprendre la géographie, L'Écorché pour apprendre l'anatomie, la Logique pour apprendre à raisonner, la bibliothèque des preuves de la véracité de l'islam, et L'Islam authentique en vidéos.", long: true },
      ],
    },
  ],
  listes: [
    {
      id: "cartes",
      titre: "Les cartes des espaces",
      aide: "Une carte par espace. Change l'ordre, les textes, ou masque une carte : l'espace reste accessible par son adresse.",
      nom: "titre",
      champs: [
        { cle: "marque", libelle: "Petit mot en haut à droite" },
        { cle: "soustitre", libelle: "Sur-titre" },
        { cle: "titre", libelle: "Titre" },
        { cle: "texte", libelle: "Texte", long: true, aide: "Dans la carte du Polyglotte, {mots} et {themes} sont remplacés par les nombres réels du vocabulaire ; dans celle du Portulan, {pays} par le nombre de pays et territoires." },
      ],
      elements: [
        {
          id: "calame",
          valeurs: {
            titre: "Le Calame",
            soustitre: "Atelier d'écriture",
            marque: "Écrire",
            texte: "Un traitement de texte complet, dans ton navigateur : pages A4 réelles, styles, tableaux, images, PDF, frises chronologiques et cartes mentales. Tes documents s'enregistrent tout seuls, te suivent sur tous tes appareils avec ton compte, et s'exportent en PDF, Word ou Markdown.",
          },
        },
        {
          id: "alambic",
          valeurs: {
            titre: "L'Alambic",
            soustitre: "Studio de fichiers",
            marque: "Transformer",
            texte: "Convertir d'un format à l'autre (documents, tableurs, images, sons, vidéos, archives), fusionner, découper, organiser, alléger, filigraner, signer, masquer, protéger et nettoyer tes fichiers, ou en reconnaître le texte. Tout se fait dans ton navigateur : aucun fichier n'est envoyé.",
          },
        },
        {
          id: "langues",
          valeurs: {
            titre: "Le Polyglotte",
            soustitre: "Apprendre les langues",
            marque: "Apprendre",
            texte: "L'anglais et l'arabe, du niveau A1 au C2 : {mots} mots d'anglais et plus de 17 000 mots d'arabe vocalisés, révisés au bon moment, des histoires et des dictées, la grammaire et la conjugaison, et pour l'arabe l'alphabet, une méthode pour apprendre à lire, le tajwīd, les racines et les schèmes. Ta progression te suit sur tous tes appareils avec ton compte.",
          },
        },
        {
          id: "monde",
          valeurs: {
            titre: "Le Portulan",
            soustitre: "Apprendre la géographie",
            marque: "Explorer",
            texte: "Les drapeaux, les capitales, les cartes, les continents et les monnaies des {pays} pays et territoires du monde, en quinze niveaux. Un globe à faire tourner, des fiches mémoire, des duels et un classement.",
          },
        },
        {
          id: "corps",
          valeurs: {
            titre: "L'Écorché",
            soustitre: "Apprendre l'anatomie",
            marque: "Disséquer",
            texte: "Le corps humain en 3D, sans peau, à faire tourner à 360° : les os, les muscles, les tendons et les artères, couche par couche. Des planches de plus en plus fines, des questions variées, des fiches mémoire et des jeux.",
          },
        },
        {
          id: "logique",
          valeurs: {
            titre: "Logique",
            soustitre: "Apprendre à raisonner",
            marque: "Raisonner",
            texte: "La logique formelle, une logique après l'autre : de la logique propositionnelle aux prédicats, aux syllogismes, aux logiques modales et non classiques. Des cours complets, des exercices corrigés pas à pas et un clavier fait pour écrire les formules.",
          },
        },
        {
          id: "bibliotheque",
          valeurs: {
            titre: "Les preuves de la véracité de l'islam",
            soustitre: "La bibliothèque",
            marque: "Lire",
            texte: "Les trois grands ensembles de la bibliothèque : la véracité de l'islam, la défense de l'islam et la réfutation des autres croyances. Articles, dossiers, sources et outils de lecture.",
          },
        },
        {
          id: "islam",
          valeurs: {
            titre: "L'Islam authentique",
            soustitre: "Vidéos",
            marque: "Regarder",
            texte: "Des vidéos qui expliquent chaque aspect de l'islam selon le Coran, la Sunna et la compréhension des pieux prédécesseurs : la croyance, les actes d'adoration et le comportement.",
          },
        },
      ],
    },
  ],
};

const CALAME: DefModule = {
  id: "calame",
  nom: "Le Calame",
  description: "L'atelier d'écriture : ses textes d'accueil, ses onglets, ses messages.",
  adresse: "/ecrire",
  accent: "or",
  sections: [
    {
      titre: "Présentation",
      champs: [
        { cle: "meta.titre", libelle: "Titre de l'onglet du navigateur", defaut: "Le Calame — atelier d'écriture" },
        { cle: "meta.description", libelle: "Description pour Google", defaut: "Un traitement de texte complet dans le navigateur : pages A4 réelles, styles, tableaux, images, frises et cartes mentales. Les documents te suivent sur tous tes appareils.", long: true },
        { cle: "premier", libelle: "Titre du tout premier document", defaut: "Mon premier document" },
      ],
    },
    {
      titre: "Colonne de gauche",
      champs: [
        { cle: "onglet.documents", libelle: "Onglet des documents", defaut: "Documents" },
        { cle: "onglet.plan", libelle: "Onglet du plan", defaut: "Plan" },
        { cle: "nouveau", libelle: "Bouton de création", defaut: "Nouveau" },
        { cle: "recherche", libelle: "Champ de recherche", defaut: "Chercher un document…" },
        { cle: "recherche.vide", libelle: "Recherche sans résultat", defaut: "Aucun document à ce nom." },
        { cle: "plan.vide", libelle: "Plan vide", defaut: "Le plan se remplit tout seul : donne des titres à tes parties (Grand titre, Titre moyen…) et elles apparaîtront ici.", long: true },
        { cle: "sansTitre", libelle: "Document sans titre", defaut: "Sans titre" },
      ],
    },
    {
      titre: "Messages",
      champs: [
        { cle: "attente", libelle: "Pendant l'ouverture", defaut: "Ouverture de l'atelier…" },
        {
          cle: "impossible",
          libelle: "Navigateur qui refuse le stockage",
          defaut: "Cet atelier garde tes documents dans la mémoire du navigateur, et ce navigateur ne le permet pas — souvent à cause d'une navigation privée ou d'un réglage de confidentialité. Rouvre la page dans une fenêtre ordinaire.",
          long: true,
        },
      ],
    },
  ],
  listes: [],
};

const ALAMBIC: DefModule = {
  id: "alambic",
  nom: "L'Alambic",
  description: "Le studio de fichiers : ses outils (nom, aide, ordre, présence), ses textes de présentation et ses questions fréquentes.",
  adresse: "/alambic",
  accent: "amethyste",
  sections: [
    {
      titre: "Présentation",
      champs: [
        { cle: "meta.titre", libelle: "Titre de l'onglet du navigateur", defaut: "L'Alambic, studio de fichiers" },
        { cle: "meta.description", libelle: "Description pour Google", defaut: "Convertir, fusionner, découper, organiser, alléger, filigraner, signer, masquer, protéger et nettoyer tes fichiers, dans ton navigateur : documents, tableurs, images, sons, vidéos et archives. Rien n'est envoyé.", long: true },
        { cle: "tete.titre", libelle: "Nom dans la barre du haut", defaut: "L'Alambic" },
        { cle: "badge.local", libelle: "Pastille « rien n'est envoyé »", defaut: "Rien ne quitte ton appareil" },
        { cle: "badge.nuage", libelle: "Pastille de l'outil Transcrire", defaut: "Le son passe par Groq" },
        { cle: "badge.mixte", libelle: "Pastille de l'outil Rassembler", defaut: "Lu ici, sauf les sons" },
      ],
    },
    {
      titre: "Colonne de droite",
      champs: [
        { cle: "formats", libelle: "Mot sous le nombre de formats", defaut: "formats" },
        { cle: "local.titre", libelle: "Carte « tout se fait ici » : titre", defaut: "Tout se fait ici" },
        { cle: "local.texte", libelle: "Carte « tout se fait ici » : texte", defaut: "Tes fichiers sont lus et transformés par ton propre appareil. Rien n'est envoyé, rien n'est gardé : ferme la page, il ne reste rien.", long: true },
        { cle: "nuage.titre", libelle: "Carte de Transcrire : titre", defaut: "Une exception, annoncée" },
        { cle: "nuage.texte", libelle: "Carte de Transcrire : texte", defaut: "Pour transcrire, le son est allégé ici puis envoyé à Groq, qui l'écoute avec Whisper. Les textes et leurs traductions sont rangés dans ta bibliothèque, qui te suit avec ton compte.", long: true },
        { cle: "mixte.titre", libelle: "Carte de Rassembler : titre", defaut: "Presque tout se fait ici" },
        { cle: "mixte.texte", libelle: "Carte de Rassembler : texte", defaut: "Les documents, les tableurs, les présentations, les photos et les scans sont lus par ton appareil. Seuls les sons et les vidéos partent à la transcription (Groq), comme dans « Transcrire ».", long: true },
      ],
    },
    {
      titre: "Questions fréquentes",
      champs: [
        { cle: "faq.titre", libelle: "Titre de la carte", defaut: "Questions fréquentes" },
        { cle: "faq.1.q", libelle: "Question 1", defaut: "Mes fichiers sont-ils envoyés sur Internet ?" },
        { cle: "faq.1.r", libelle: "Réponse 1", defaut: "Non. Ils sont lus et transformés par ton propre appareil : rien n'est envoyé, rien n'est gardé. Seul l'outil Transcrire envoie le son à Groq, et il l'annonce.", long: true },
        { cle: "faq.2.q", libelle: "Question 2", defaut: "Y a-t-il une limite de taille ?" },
        { cle: "faq.2.r", libelle: "Réponse 2", defaut: "Seulement celle de ton appareil : un ordinateur traite sans peine des vidéos de plusieurs gigaoctets ; un téléphone ancien peut manquer de mémoire pour les plus gros fichiers.", long: true },
        { cle: "faq.3.q", libelle: "Question 3", defaut: "Mon PDF demande un mot de passe" },
        { cle: "faq.3.r", libelle: "Réponse 3", defaut: "Si tu le connais, l'outil Déverrouiller retire la protection, et tous les outils l'acceptent ensuite. Sans le mot de passe, personne ne peut l'ouvrir : c'est le principe.", long: true },
        { cle: "faq.4.q", libelle: "Question 4", defaut: "Le ZIP protégé ne s'ouvre pas sous Windows" },
        { cle: "faq.4.r", libelle: "Réponse 4", defaut: "L'explorateur de Windows ne connaît pas le chiffrement AES-256. Ouvre-le avec 7-Zip ou WinRAR (gratuits), Keka ou The Unarchiver sur Mac, ou avec l'outil Déverrouiller, ici même.", long: true },
        { cle: "faq.5.q", libelle: "Question 5", defaut: "Pourquoi certains formats sont grisés ?" },
        { cle: "faq.5.r", libelle: "Réponse 5", defaut: "Parce que la conversion donnerait un fichier vide ou trompeur. Touche un format grisé : la raison s'affiche, souvent avec une autre façon d'y arriver.", long: true },
        { cle: "faq.6.q", libelle: "Question 6", defaut: "Et les photos d'iPhone (HEIC) ?" },
        { cle: "faq.6.r", libelle: "Réponse 6", defaut: "Elles se lisent avec Safari (iPhone, iPad, Mac) et se convertissent en JPEG. Avec un autre navigateur, règle l'iPhone sur « Le plus compatible » (Réglages › Appareil photo › Formats) : il enregistre alors directement en JPEG.", long: true },
        { cle: "faq.7.q", libelle: "Question 7", defaut: "Un rectangle noir suffit-il à cacher une information ?" },
        { cle: "faq.7.r", libelle: "Réponse 7", defaut: "Pas dans un PDF ordinaire : le texte reste sous le rectangle, et un simple copier-coller le révèle. L'outil Masquer redessine en images les pages concernées : ce qui est caché disparaît vraiment du fichier.", long: true },
      ],
    },
  ],
  listes: [
    {
      id: "outils",
      titre: "Les outils",
      aide: "Renomme un outil, change son texte d'aide ou sa place. Un outil masqué ou supprimé disparaît du menu (tu peux le remettre). Le menu range les outils en trois familles (Transformer, Pages et PDF, Sécurité) : l'ordre choisi ici vaut à l'intérieur de chacune.",
      nom: "nom",
      champs: [
        { cle: "nom", libelle: "Nom" },
        { cle: "aide", libelle: "Texte d'aide" },
      ],
      elements: [
        { id: "convertir", valeurs: { nom: "Convertir", aide: "D'un format à l'autre, dans les deux sens" } },
        { id: "fusionner", valeurs: { nom: "Fusionner", aide: "Plusieurs fichiers, un seul PDF" } },
        { id: "decouper", valeurs: { nom: "Découper", aide: "Des pages, ou un passage d'un son, d'une vidéo" } },
        { id: "proteger", valeurs: { nom: "Protéger", aide: "Un mot de passe, chiffré en AES-256" } },
        { id: "alleger", valeurs: { nom: "Alléger", aide: "Un PDF, une photo, une vidéo moins lourds" } },
        { id: "reconnaitre", valeurs: { nom: "Reconnaître", aide: "Le texte d'une photo ou d'un scan" } },
        { id: "transcrire", valeurs: { nom: "Transcrire", aide: "Un son ou une vidéo devient un livre à lire" } },
        { id: "rassembler", valeurs: { nom: "Rassembler", aide: "Le texte de tous tes documents, copié d'un coup" } },
        { id: "organiser", valeurs: { nom: "Organiser", aide: "Pivoter, déplacer, retirer des pages" } },
        { id: "filigraner", valeurs: { nom: "Filigraner", aide: "Un filigrane, des numéros de page" } },
        { id: "signer", valeurs: { nom: "Signer", aide: "Signer, dater, remplir un formulaire" } },
        { id: "deverrouiller", valeurs: { nom: "Déverrouiller", aide: "Retirer un mot de passe que tu connais" } },
        { id: "masquer", valeurs: { nom: "Masquer", aide: "Cacher un numéro, une adresse, un visage" } },
        { id: "nettoyer", valeurs: { nom: "Nettoyer", aide: "Effacer le lieu, l'auteur, l'appareil" } },
      ],
    },
  ],
};

const LANGUES: DefModule = {
  id: "langues",
  nom: "Le Polyglotte",
  description: "L'espace pour apprendre les langues (l'anglais et l'arabe) : ses textes, ses onglets, l'objectif du jour, et tout le vocabulaire anglais (thèmes et mots).",
  // L'anglais vit à /langues/anglais (/langues est le choix de la langue) : c'est là que s'affiche l'aperçu.
  adresse: "/langues/anglais",
  accent: "azur",
  vocabulaire: true,
  sections: [
    {
      titre: "Présentation",
      champs: [
        { cle: "meta.titre", libelle: "Titre de l'onglet du navigateur", defaut: "Le Polyglotte, apprendre l'anglais" },
        {
          cle: "meta.description",
          libelle: "Description pour Google",
          defaut: "Apprendre l'anglais depuis le français : {mots} mots en {themes} thèmes, du niveau A1 au C2, révisés au bon moment, des vidéos et des PDF où chaque mot se traduit d'un toucher, et ton dictionnaire personnel. Ta progression te suit sur tous tes appareils.",
          aide: "{mots} et {themes} sont remplacés par les nombres réels.",
          long: true,
        },
        { cle: "tete.titre", libelle: "Nom dans la barre du haut", defaut: "Le Polyglotte" },
        { cle: "tete.langues", libelle: "Pastille des langues", defaut: "Anglais › français" },
        { cle: "objectif", libelle: "Objectif de révisions par jour", defaut: "20", nombre: { min: 5, max: 200 } },
      ],
    },
    {
      titre: "Aujourd'hui",
      champs: [
        { cle: "accueil.motDuJour", libelle: "Titre du mot du jour", defaut: "Le mot du jour" },
        { cle: "accueil.journee", libelle: "Titre du suivi du jour", defaut: "Ta journée" },
        { cle: "accueil.reprendre", libelle: "Titre « reprendre »", defaut: "Reprendre" },
        { cle: "accueil.themes", libelle: "Titre des thèmes", defaut: "Tes thèmes" },
        { cle: "accueil.dico", libelle: "Carte du dictionnaire : titre", defaut: "Mon dictionnaire" },
        { cle: "accueil.dicoVide", libelle: "Carte du dictionnaire : texte (dictionnaire vide)", defaut: "Range ici les mots rencontrés dans les vidéos et les PDF." },
      ],
    },
    {
      titre: "Vocabulaire",
      champs: [
        { cle: "vocabulaire.titre", libelle: "Titre", defaut: "Vocabulaire" },
        {
          cle: "vocabulaire.chapo",
          libelle: "Introduction",
          defaut: "{mots} mots et expressions du quotidien, en {themes} thèmes, du niveau A1 au C2. Chaque mot revient au moment où ta mémoire allait le perdre.",
          long: true,
          aide: "{mots} et {themes} sont remplacés par les nombres réels.",
        },
      ],
    },
    {
      titre: "Écouter",
      champs: [
        { cle: "ecouter.titre", libelle: "Titre", defaut: "Écouter" },
        { cle: "ecouter.chapo", libelle: "Introduction", defaut: "Une vidéo ou un son en anglais ou en français devient une leçon : sous-titres synchronisés, chaque mot traduit d'un toucher dans l'autre langue, et les mots utiles rangés dans ton dictionnaire.", long: true },
        { cle: "ecouter.lien", libelle: "Champ du lien", defaut: "Colle un lien YouTube" },
        { cle: "ecouter.vide", libelle: "Aucune vidéo", defaut: "Rien pour l'instant. Commence par une vidéo courte (5 à 10 minutes) que tu aimerais comprendre : une conférence, un reportage, un entretien.", long: true },
      ],
    },
    {
      titre: "Lire",
      champs: [
        { cle: "lire.titre", libelle: "Titre", defaut: "Lire" },
        { cle: "histoires.titre", libelle: "Titre des histoires", defaut: "Les histoires" },
        {
          cle: "histoires.chapo",
          libelle: "Introduction des histoires",
          defaut: "{histoires} histoires en anglais, du tout premier niveau (A1) aux grands classiques (C2), soit {pages} pages. Touche un mot : sa traduction s'affiche aussitôt, avec celle de toute la phrase.",
          long: true,
          aide: "{histoires} et {pages} sont remplacés par les nombres réels.",
        },
        { cle: "lire.pdf", libelle: "Titre de la partie PDF", defaut: "Tes PDF" },
        { cle: "lire.chapo", libelle: "Introduction des PDF", defaut: "Un livre, un article ou un cours en PDF, mis en page pour la lecture. Touche un mot pour sa traduction, sélectionne un passage pour le traduire en entier.", long: true },
        { cle: "lire.depot", libelle: "Zone de dépôt", defaut: "Choisis ou dépose un PDF" },
        { cle: "lire.vide", libelle: "Aucune lecture", defaut: "Aucune lecture pour l'instant. Un texte un peu en dessous de ton niveau est idéal : tu comprends l'essentiel, et chaque mot nouveau se retient mieux.", long: true },
      ],
    },
    {
      titre: "Dictionnaire",
      champs: [
        { cle: "dico.titre", libelle: "Titre", defaut: "Mon dictionnaire" },
        { cle: "dico.vide", libelle: "Dictionnaire vide", defaut: "Ton dictionnaire est vide. Dans une vidéo ou un PDF, touche un mot puis « Ajouter au dictionnaire » ; dans un thème, utilise le signet à côté de chaque mot.", long: true },
      ],
    },
  ],
  listes: [
    {
      id: "onglets",
      titre: "Les onglets",
      aide: "Renomme un onglet, change sa place, ou masque-le. Il en faut au moins un.",
      nom: "nom",
      champs: [{ cle: "nom", libelle: "Nom" }],
      elements: [
        { id: "accueil", valeurs: { nom: "Aujourd'hui" } },
        { id: "vocabulaire", valeurs: { nom: "Vocabulaire" } },
        { id: "ecouter", valeurs: { nom: "Écouter" } },
        { id: "lire", valeurs: { nom: "Lire" } },
        { id: "dictionnaire", valeurs: { nom: "Dictionnaire" } },
        { id: "regles", valeurs: { nom: "Règles" } },
      ],
    },
  ],
};

const MONDE: DefModule = {
  id: "monde",
  nom: "Le Portulan",
  description: "L'espace pour apprendre la géographie : ses textes, ses onglets, et les titres de chaque partie.",
  adresse: "/monde",
  accent: "safran",
  sections: [
    {
      titre: "Présentation",
      champs: [
        { cle: "meta.titre", libelle: "Titre de l'onglet du navigateur", defaut: "Le Portulan, apprendre la géographie" },
        {
          cle: "meta.description",
          libelle: "Description pour Google",
          defaut: "Les drapeaux, les capitales, les cartes, les continents et les monnaies des {pays} pays et territoires du monde, en quinze niveaux, avec un globe à explorer, des fiches mémoire et des duels.",
          aide: "{pays} est remplacé par le nombre réel de pays et territoires.",
          long: true,
        },
        { cle: "tete.titre", libelle: "Nom dans la barre du haut", defaut: "Le Portulan" },
        { cle: "tete.sous", libelle: "Pastille de la barre du haut", defaut: "Géographie" },
      ],
    },
    {
      titre: "Jouer",
      champs: [
        { cle: "accueil.titre", libelle: "Titre", defaut: "Le monde, pays par pays" },
        {
          cle: "accueil.chapo",
          libelle: "Introduction",
          defaut: "Drapeaux, capitales, cartes, continents et monnaies : quinze niveaux par catégorie, du mousse à l'Atlas, pour connaître les {pays} pays et territoires du monde.",
          aide: "{pays} est remplacé par le nombre réel de pays et territoires.",
          long: true,
        },
        { cle: "accueil.categories", libelle: "Titre des catégories", defaut: "Choisis ta route" },
        { cle: "accueil.rapides", libelle: "Titre des modes rapides", defaut: "Pour quelques minutes" },
        { cle: "accueil.jour", libelle: "Titre du pays du jour", defaut: "Le pays du jour" },
      ],
    },
    {
      titre: "Carte",
      champs: [
        { cle: "carte.titre", libelle: "Titre", defaut: "La carte du monde" },
        { cle: "carte.chapo", libelle: "Introduction", defaut: "Fais tourner le globe, touche un pays : son drapeau, sa capitale, sa monnaie, sa population et ses voisins.", long: true },
      ],
    },
    {
      titre: "Fiches",
      champs: [
        { cle: "fiches.titre", libelle: "Titre", defaut: "Fiches mémoire" },
        { cle: "fiches.chapo", libelle: "Introduction", defaut: "Un drapeau d'un côté, tout ce qu'il faut savoir de l'autre. Ce que tu sais s'éloigne, ce qui t'échappe revient vite.", long: true },
      ],
    },
    {
      titre: "Atlas",
      champs: [
        { cle: "atlas.titre", libelle: "Titre", defaut: "L'atlas" },
        { cle: "atlas.chapo", libelle: "Introduction", defaut: "Les {pays} pays et territoires du monde, avec leur capitale, leur drapeau et leurs chiffres.", long: true, aide: "{pays} est remplacé par le nombre réel de pays et territoires." },
      ],
    },
    {
      titre: "Duels",
      champs: [
        { cle: "duels.titre", libelle: "Titre", defaut: "Duels" },
        { cle: "duels.chapo", libelle: "Introduction", defaut: "Dix questions, deux joueurs : la bonne réponse rapporte 100 points, la rapidité jusqu'à 50 de plus.", long: true },
        { cle: "classement.titre", libelle: "Titre du classement", defaut: "Le classement" },
      ],
    },
  ],
  listes: [
    {
      id: "onglets",
      titre: "Les onglets",
      aide: "Renomme un onglet, change sa place, ou masque-le. Il en faut au moins un.",
      nom: "nom",
      champs: [{ cle: "nom", libelle: "Nom" }],
      elements: [
        { id: "accueil", valeurs: { nom: "Jouer" } },
        { id: "carte", valeurs: { nom: "Carte" } },
        { id: "fiches", valeurs: { nom: "Fiches" } },
        { id: "atlas", valeurs: { nom: "Atlas" } },
        { id: "duels", valeurs: { nom: "Duels" } },
      ],
    },
  ],
};

const CORPS: DefModule = {
  id: "corps",
  nom: "L'Écorché",
  description: "L'espace pour apprendre l'anatomie en 3D : ses textes, et les titres de chaque partie.",
  adresse: "/corps",
  accent: "carmin",
  sections: [
    {
      titre: "Présentation",
      champs: [
        { cle: "meta.titre", libelle: "Titre de l'onglet du navigateur", defaut: "L'Écorché, apprendre l'anatomie en 3D" },
        {
          cle: "meta.description",
          libelle: "Description pour Google",
          defaut: "Un vrai corps humain en 3D, sans peau, à faire tourner à 360° : os, muscles, tendons, ligaments, artères, veines, nerfs, viscères et encéphale, avec des planches progressives, des quiz, des fiches mémoire et des jeux.",
          long: true,
        },
        { cle: "tete.titre", libelle: "Nom dans la barre du haut", defaut: "L'Écorché" },
        { cle: "tete.sous", libelle: "Pastille de la barre du haut", defaut: "Anatomie" },
      ],
    },
    {
      titre: "Apprendre",
      champs: [
        { cle: "accueil.titre", libelle: "Titre", defaut: "Le corps humain, couche par couche" },
        {
          cle: "accueil.chapo",
          libelle: "Introduction",
          defaut: "Un vrai corps en trois dimensions, des os aux nerfs : chaque structure à explorer, à reconnaître, à situer et à nommer, du crâne aux orteils.",
          long: true,
        },
        { cle: "accueil.categories", libelle: "Titre des couches", defaut: "Les couches du corps" },
        { cle: "accueil.rapides", libelle: "Titre des jeux rapides", defaut: "Pour quelques minutes" },
      ],
    },
  ],
  listes: [],
};

const LOGIQUE: DefModule = {
  id: "logique",
  nom: "Logique",
  description: "L'espace pour apprendre la logique formelle : ses textes de présentation.",
  adresse: "/logique",
  accent: "pourpre",
  sections: [
    {
      titre: "Présentation",
      champs: [
        { cle: "meta.titre", libelle: "Titre de l'onglet du navigateur", defaut: "Logique, apprendre à raisonner" },
        {
          cle: "meta.description",
          libelle: "Description pour Google",
          defaut: "La logique formelle en cours complets et en exercices corrigés pas à pas : logique propositionnelle, prédicats, syllogistique, logiques modales, temporelles, épistémiques, intuitionniste, floue et bien d'autres.",
          long: true,
        },
        { cle: "tete.titre", libelle: "Nom dans la barre du haut", defaut: "Logique" },
        { cle: "tete.sous", libelle: "Pastille de la barre du haut", defaut: "Raisonner juste" },
      ],
    },
    {
      titre: "Accueil de l'espace",
      champs: [
        { cle: "accueil.titre", libelle: "Titre", defaut: "Apprendre à raisonner juste" },
        {
          cle: "accueil.chapo",
          libelle: "Introduction",
          defaut: "La logique étudie ce qui fait qu'un raisonnement est valide : quand la conclusion découle vraiment des prémisses, quelles qu'elles soient. On l'apprend ici comme une langue, avec ses symboles, sa grammaire et beaucoup d'exercices.",
          long: true,
        },
        { cle: "formelle.titre", libelle: "Titre de la logique formelle", defaut: "Logique formelle" },
        {
          cle: "formelle.chapo",
          libelle: "Introduction de la logique formelle",
          defaut: "Chaque logique a son langage, ses règles et ses méthodes. Commence par la logique propositionnelle : toutes les autres s'appuient sur elle.",
          long: true,
        },
        { cle: "philosophie.titre", libelle: "Titre de l'espace Philosophie", defaut: "Philosophie" },
        {
          cle: "philosophie.chapo",
          libelle: "Introduction de l'espace Philosophie",
          defaut: "Le langage, l'esprit, la connaissance, les sciences, la morale et la métaphysique : les grandes questions de la philosophie, leurs thèses, leurs arguments et leurs objections, à examiner avec les outils de la logique.",
          long: true,
        },
        { cle: "symboles.titre", libelle: "Titre de la page des symboles", defaut: "Les symboles de la logique" },
        {
          cle: "symboles.chapo",
          libelle: "Introduction de la page des symboles",
          defaut: "Chaque symbole des cours : son nom, sa lecture, son sens, ses autres écritures, et ce qui le distingue des symboles qui lui ressemblent.",
          long: true,
        },
      ],
    },
  ],
  listes: [],
};

/** La toute première page du site (« / ») : la phrase sous « HaqqReason » et le texte sous le trait doré. */
const ENTREE: DefModule = {
  id: "entree",
  nom: "Page d'entrée du site",
  description: "La toute première page : la phrase sous « HaqqReason » et le texte sous le trait doré.",
  adresse: "/",
  accent: "or",
  sections: [
    {
      titre: "Pour les moteurs de recherche",
      champs: [
        {
          cle: "meta.description",
          libelle: "Description pour Google",
          defaut: "Bibliothèque d'apologétique islamique : la véracité de l'islam, la défense de l'islam et la réfutation des autres croyances.",
          long: true,
        },
      ],
    },
  ],
  listes: [
    {
      id: "textes",
      titre: "Les textes sous le titre",
      aide: "Change chaque texte, masque-le ou supprime-le : un texte supprimé va dans la corbeille du module, d'où tu peux le rétablir. Dans un texte, {mots} est remplacé par le nombre réel de mots du Polyglotte.",
      nom: "nom",
      champs: [{ cle: "texte", libelle: "Texte", long: true }],
      elements: [
        { id: "soustitre", valeurs: { nom: "Sous-titre (la grande phrase)", texte: "Pour toute personne qui cherche la vérité et veut se cultiver, musulmane ou non." } },
        { id: "presentation", valeurs: { nom: "Texte sous le trait doré", texte: "Une bibliothèque d'apologétique et trois ateliers : écrire, convertir ses fichiers, apprendre {mots} mots d'anglais du A1 au C2." } },
      ],
    },
  ],
};

export const MODULES: Record<ModuleId, DefModule> = { entree: ENTREE, accueil: ACCUEIL, calame: CALAME, alambic: ALAMBIC, langues: LANGUES, monde: MONDE, corps: CORPS, logique: LOGIQUE };
export const estModule = (id: string): id is ModuleId => (IDS_MODULES as string[]).includes(id);

export const ICONES_DISPONIBLES = ["Users", "Plane", "Briefcase", "Sun", "UtensilsCrossed", "HeartPulse", "House", "Smile", "CloudSun", "GraduationCap", "Building2", "Trees", "BookOpen", "Moon", "Star", "Globe", "Music", "Car", "ShoppingBag", "Dumbbell", "Landmark", "Laptop", "Leaf", "Heart", "Clapperboard", "Coffee", "Cpu", "Factory", "Hammer", "Lightbulb", "MapPin", "Newspaper", "Plug", "ShieldCheck", "Sparkles", "Sprout", "Tent", "Trophy", "UserRound", "Vote", "Wallet", "Zap", "PersonStanding", "Shirt", "PawPrint", "Scale", "TrendingUp", "Brain", "Clock", "Puzzle", "Quote", "Link2", "Activity", "Palette", "Feather", "Blocks", "Shapes", "Gauge", "Gem"];
export const NIVEAUX_MOTS: Niveau[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const NATURES_MOTS = ["nom", "verbe", "adjectif", "adverbe", "expression", "préposition", "pronom", "conjonction", "déterminant"] as const;

export const themesDOrigine = (): ThemeEdite[] => THEMES.map((t) => ({ id: t.id, nom: t.nom, description: t.description, icone: t.icone, visible: true, entrees: t.entrees }));

/**
 * Le vocabulaire tel qu'il s'affiche : les thèmes modifiés par le créateur, complétés des thèmes et des mots
 * ajoutés au code depuis leur publication. Ce qui a été retiré exprès (liste « retires », ou corbeille) ne revient pas.
 */
export function themesComplets(c: Contenu): ThemeEdite[] {
  const origine = themesDOrigine();
  if (!c.themes) return origine;
  const retires = new Set(c.retires ?? []);
  for (const s of c.corbeille) {
    if (s.type === "theme") retires.add(s.donnees.id);
    else if (s.type === "mot") retires.add(s.donnees.id);
  }
  const parId = new Map(origine.map((t) => [t.id, t]));
  const sortie = c.themes.map((t) => {
    const o = parId.get(t.id);
    if (!o) return t;
    const presents = new Set(t.entrees.map((e) => e.id));
    const ajouts = o.entrees.filter((e) => !presents.has(e.id) && !retires.has(e.id));
    return ajouts.length ? { ...t, entrees: [...t.entrees, ...ajouts] } : t;
  });
  const connus = new Set(c.themes.map((t) => t.id));
  for (const o of origine) if (!connus.has(o.id) && !retires.has(o.id)) sortie.push(o);
  return sortie;
}

/* ---------- Résolution : ce que voit le visiteur ---------- */

export type Resolu = {
  textes: Record<string, string>;
  listes: Record<string, { id: string; valeurs: Record<string, string> }[]>;
  themes?: Theme[];
};

/** La liste telle qu'enregistrée, complétée des éléments d'origine qu'elle ne connaît pas encore (ajoutés au code depuis). */
export function listeComplete(def: DefListe, c: Contenu): ElementListe[] {
  const gardee = c.listes[def.id];
  const enCorbeille = new Set(c.corbeille.filter((s) => s.type === "element" && s.liste === def.id).map((s) => (s.donnees as ElementListe).id));
  const base: ElementListe[] = gardee ? gardee.filter((e) => def.elements.some((d) => d.id === e.id)) : [];
  for (const d of def.elements) if (!base.some((e) => e.id === d.id) && !enCorbeille.has(d.id)) base.push({ id: d.id, visible: true, valeurs: {} });
  return base;
}

export function valeurElement(def: DefListe, e: ElementListe, cle: string): string {
  const v = e.valeurs[cle];
  return v !== undefined && v.trim() !== "" ? v : (def.elements.find((d) => d.id === e.id)?.valeurs[cle] ?? "");
}

export function resoudre(id: ModuleId, c: Contenu | null): Resolu {
  const def = MODULES[id];
  const contenu = c ?? contenuVide();
  const textes: Record<string, string> = {};
  for (const s of def.sections) for (const ch of s.champs) textes[ch.cle] = contenu.textes[ch.cle]?.trim() ? contenu.textes[ch.cle] : ch.defaut;
  const listes: Resolu["listes"] = {};
  for (const l of def.listes) {
    listes[l.id] = listeComplete(l, contenu)
      .filter((e) => e.visible)
      .map((e) => ({ id: e.id, valeurs: Object.fromEntries(l.champs.map((ch) => [ch.cle, valeurElement(l, e, ch.cle)])) }));
  }
  const r: Resolu = { textes, listes };
  if (def.vocabulaire) {
    r.themes = themesComplets(contenu).filter((t) => t.visible).map((t) => ({ id: t.id, nom: t.nom, description: t.description, icone: t.icone, entrees: t.entrees }));
  }
  return r;
}

/** Remplace {nom} par sa valeur. */
export const remplir = (texte: string, vars?: Record<string, string | number>) => (vars ? texte.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : texte);

/* ---------- Nettoyage : ce que le serveur accepte ---------- */

const chaine = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\u0000/g, "").slice(0, max) : "");
const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

function nettoyerEntree(brut: unknown, themeId: string): Entree | null {
  const o = (brut ?? {}) as Record<string, unknown>;
  const en = chaine(o.en, 200).trim();
  const fr = chaine(o.fr, 300).trim();
  if (!en || !fr) return null;
  const id = chaine(o.id, 140);
  const nature = (NATURES_MOTS as readonly string[]).includes(String(o.nature)) ? (o.nature as Entree["nature"]) : "nom";
  const niveau = NIVEAUX_MOTS.includes(o.niveau as Niveau) ? (o.niveau as Niveau) : "A1";
  return {
    id: /^[a-z0-9-]+:[a-z0-9-]+$/.test(id) ? id : `${themeId}:${slug(en) || "mot"}`,
    en,
    fr,
    nature,
    niveau,
    api: chaine(o.api, 120).trim(),
    exEn: chaine(o.exEn, 400).trim(),
    exFr: chaine(o.exFr, 400).trim(),
  };
}

function nettoyerTheme(brut: unknown): ThemeEdite | null {
  const o = (brut ?? {}) as Record<string, unknown>;
  const id = slug(chaine(o.id, 60));
  const nom = chaine(o.nom, 120).trim();
  if (!id || !nom) return null;
  const vus = new Set<string>();
  const entrees: Entree[] = [];
  for (const e of Array.isArray(o.entrees) ? o.entrees.slice(0, 3000) : []) {
    const n = nettoyerEntree(e, id);
    if (!n || vus.has(n.id)) continue;
    vus.add(n.id);
    entrees.push(n);
  }
  return {
    id,
    nom,
    description: chaine(o.description, 400).trim(),
    icone: ICONES_DISPONIBLES.includes(String(o.icone)) ? String(o.icone) : "BookOpen",
    visible: o.visible !== false,
    entrees,
  };
}

function nettoyerElement(def: DefListe, brut: unknown): ElementListe | null {
  const o = (brut ?? {}) as Record<string, unknown>;
  const id = String(o.id ?? "");
  if (!def.elements.some((d) => d.id === id)) return null;
  const v = (o.valeurs ?? {}) as Record<string, unknown>;
  const valeurs: Record<string, string> = {};
  for (const ch of def.champs) if (typeof v[ch.cle] === "string") valeurs[ch.cle] = chaine(v[ch.cle], ch.long ? 2000 : 300);
  return { id, visible: o.visible !== false, valeurs };
}

/** Ramène n'importe quel objet reçu à un contenu sûr pour ce module. */
export function nettoyerContenu(id: ModuleId, brut: unknown): Contenu {
  const def = MODULES[id];
  const o = (brut ?? {}) as Record<string, unknown>;
  const c = contenuVide();
  const t = (o.textes ?? {}) as Record<string, unknown>;
  for (const s of def.sections)
    for (const ch of s.champs) {
      if (typeof t[ch.cle] !== "string") continue;
      let v = chaine(t[ch.cle], ch.long ? 4000 : 400);
      if (ch.nombre) {
        const n = Math.round(Number(v));
        v = Number.isFinite(n) ? String(Math.min(ch.nombre.max, Math.max(ch.nombre.min, n))) : "";
      }
      if (v.trim() && v !== ch.defaut) c.textes[ch.cle] = v;
    }
  const listes = (o.listes ?? {}) as Record<string, unknown>;
  for (const l of def.listes) {
    if (!Array.isArray(listes[l.id])) continue;
    const vus = new Set<string>();
    c.listes[l.id] = (listes[l.id] as unknown[]).map((e) => nettoyerElement(l, e)).filter((e): e is ElementListe => e !== null && !vus.has(e.id) && Boolean(vus.add(e.id)));
  }
  if (def.vocabulaire && Array.isArray(o.themes)) {
    const vus = new Set<string>();
    c.themes = (o.themes as unknown[])
      .slice(0, 80)
      .map(nettoyerTheme)
      .filter((x): x is ThemeEdite => x !== null && !vus.has(x.id) && Boolean(vus.add(x.id)));
  }
  if (def.vocabulaire && Array.isArray(o.retires)) {
    const r = [...new Set((o.retires as unknown[]).filter((x): x is string => typeof x === "string" && /^[a-z0-9-]+(:[a-z0-9-]+)?$/.test(x)))].slice(0, 10000);
    if (r.length) c.retires = r;
  }
  for (const s of Array.isArray(o.corbeille) ? (o.corbeille as unknown[]).slice(-300) : []) {
    const x = (s ?? {}) as Record<string, unknown>;
    const base = { id: chaine(x.id, 60) || `${Date.now()}`, libelle: chaine(x.libelle, 200), le: Number(x.le) || Date.now(), position: Math.max(0, Number(x.position) || 0) };
    if (x.type === "element") {
      const l = def.listes.find((d) => d.id === x.liste);
      const e = l && nettoyerElement(l, x.donnees);
      if (l && e) c.corbeille.push({ ...base, type: "element", liste: l.id, donnees: e });
    } else if (x.type === "theme" && def.vocabulaire) {
      const th = nettoyerTheme(x.donnees);
      if (th) c.corbeille.push({ ...base, type: "theme", donnees: th });
    } else if (x.type === "mot" && def.vocabulaire) {
      const theme = slug(chaine(x.theme, 60));
      const e = nettoyerEntree(x.donnees, theme);
      if (theme && e) c.corbeille.push({ ...base, type: "mot", theme, donnees: e });
    }
  }
  return c;
}

/** Deux contenus disent-ils la même chose ? (pour savoir s'il reste des modifications à publier). */
export const memeContenu = (a: Contenu | null, b: Contenu | null) => JSON.stringify(a ?? contenuVide()) === JSON.stringify(b ?? contenuVide());
