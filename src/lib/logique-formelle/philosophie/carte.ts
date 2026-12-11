/*
 * La carte de l'espace « Philosophie » du module Logique : ses domaines, groupés par famille, avec leurs chapitres.
 * Elle exploite les documents de philosophie du dossier « Logique » du créateur (philosophie du langage et de
 * l'esprit, épistémologie, philosophie des sciences, morale et métaéthique, métaphysique, philosophie de la nature
 * chez Fakhr al-Dīn al-Rāzī et les théologiens), complétés par les programmes universitaires de référence.
 * Un domaine se range et s'affiche comme une logique ; il n'apparaît ouvert que quand un de ses chapitres est publié.
 */
import type { ChapitrePrevu, LogiquePrevue } from "../contenu/carte";
import type { FamillePhilosophie } from "../contenu/types";

export const FAMILLES_PHILO: { id: FamillePhilosophie; titre: string; texte: string }[] = [
  { id: "langage-esprit", titre: "Le langage et l'esprit", texte: "Comment les mots se rapportent au monde, et ce qu'est un esprit qui pense, perçoit et veut." },
  { id: "connaissance", titre: "La connaissance et les sciences", texte: "Ce que veut dire savoir, et comment les sciences établissent ce qu'elles avancent." },
  { id: "morale", titre: "Le bien et le devoir", texte: "Les grandes théories morales, et la question de savoir ce qui fonde le bien et le mal." },
  { id: "etre", titre: "L'être et la nature", texte: "Les notions premières de la métaphysique, le lieu, le temps, la création et la liberté." },
];

const c = (id: string, titre: string, resume: string): ChapitrePrevu => ({ id, titre, resume });
void c;

export const CARTE_PHILO: LogiquePrevue[] = [
  {
    id: "langage",
    titre: "Philosophie du langage",
    accroche: "Sens, référence, vérité : comment une phrase peut-elle parler du monde ?",
    glyphe: "λ",
    famille: "langage-esprit",
    langage: "po",
    chapitres: [],
  },
  {
    id: "esprit",
    titre: "Philosophie de l'esprit",
    accroche: "L'esprit et le corps, la conscience, la pensée : ce que disent les philosophes et les sciences cognitives.",
    glyphe: "ψ",
    famille: "langage-esprit",
    langage: "prop",
    chapitres: [],
  },
  {
    id: "connaissance",
    titre: "Théorie de la connaissance",
    accroche: "Croire, justifier, savoir : à quelles conditions connaît-on vraiment ?",
    glyphe: "ε",
    famille: "connaissance",
    langage: "prop",
    chapitres: [],
  },
  {
    id: "sciences",
    titre: "Philosophie des sciences",
    accroche: "Hypothèses, preuves et théories : comment la science avance, et jusqu'où elle peut aller.",
    glyphe: "θ",
    famille: "connaissance",
    langage: "prop",
    chapitres: [],
  },
  {
    id: "morale",
    titre: "Morale et métaéthique",
    accroche: "Les théories du bien et du devoir, et le débat sur ce qui rend une action bonne ou mauvaise.",
    glyphe: "η",
    famille: "morale",
    langage: "prop",
    chapitres: [],
  },
  {
    id: "metaphysique",
    titre: "Métaphysique",
    accroche: "Être, essence, existence, cause, nécessité : le vocabulaire et les grandes questions de la philosophie première.",
    glyphe: "ὄν",
    famille: "etre",
    langage: "po",
    chapitres: [],
  },
  {
    id: "nature",
    titre: "Philosophie de la nature",
    accroche: "Le lieu, le temps, la création du monde, la liberté : les grands débats des philosophes et des théologiens.",
    glyphe: "φ",
    famille: "etre",
    langage: "prop",
    chapitres: [],
  },
];

export const PAR_ID_PHILO = new Map(CARTE_PHILO.map((d) => [d.id, d]));
