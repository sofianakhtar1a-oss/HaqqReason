/*
 * Les thèmes du vocabulaire arabe unifié : un seul ensemble de mots, rangés par sujet, du A1 au C2.
 * L'ordre est celui de l'affichage. « anglais » : les thèmes du parcours anglais dont les sens
 * viennent d'abord ici (un indice pour les rédacteurs : chaque mot va dans le thème de son sens).
 */
export type ThemeUnifie = { id: string; nom: string; description: string; icone: string; anglais: string[] };

export const THEMES_UNIFIES: ThemeUnifie[] = [
  { id: "essentiels", nom: "Les essentiels", description: "Salutations, politesse, oui et non, mots pour interroger et premiers mots-outils pour bâtir ses phrases.", icone: "Sparkles", anglais: ["mots-outils"] },
  { id: "presentation", nom: "Se présenter", description: "Les pronoms, le nom, l'âge, l'origine, les nationalités, les langues et la situation de famille.", icone: "UserRound", anglais: ["presentation"] },
  { id: "famille", nom: "Famille et relations", description: "Parents, fratrie, mariage, enfants, amitié, vie de couple et jeunesse : les liens entre les gens.", icone: "Users", anglais: ["famille", "couple", "jeunesse"] },
  { id: "nombres", nom: "Nombres et mesures", description: "Compter, calculer, mesurer : nombres, fractions, poids, longueurs et quantités.", icone: "Hash", anglais: ["temps-mesures"] },
  { id: "temps", nom: "Le temps et le calendrier", description: "Jours, mois hégiriens et grégoriens, saisons, heures, durées et mots pour situer dans le temps.", icone: "Clock", anglais: ["temps-mesures"] },
  { id: "couleurs", nom: "Couleurs, formes et matières", description: "Les couleurs, les formes, les tailles et les matières pour décrire ce que l'on voit et ce que l'on touche.", icone: "Palette", anglais: [] },
  { id: "corps", nom: "Le corps", description: "Les parties du corps, les cinq sens, les gestes et les mouvements.", icone: "PersonStanding", anglais: ["corps"] },
  { id: "sante", nom: "Santé et bien-être", description: "Maladies, douleurs, soins, médecin, hôpital, pharmacie et bien-être.", icone: "HeartPulse", anglais: ["sante"] },
  { id: "maison", nom: "La maison et le quotidien", description: "Pièces, meubles, objets, appareils, ménage, propreté et gestes de tous les jours.", icone: "House", anglais: ["quotidien", "maison", "proprete"] },
  { id: "vetements", nom: "Vêtements et apparence", description: "Vêtements, chaussures, accessoires, tissus, coiffure et apparence.", icone: "Shirt", anglais: ["vetements"] },
  { id: "manger-boire", nom: "Manger, boire et cuisiner", description: "Aliments, fruits, légumes, boissons, repas, cuisine, ustensiles et goûts.", icone: "UtensilsCrossed", anglais: ["nourriture", "manger-boire"] },
  { id: "achats", nom: "Achats, argent et consommation", description: "Le magasin, le marché, les prix, le paiement, la monnaie et la consommation.", icone: "ShoppingBag", anglais: ["achats", "consommation"] },
  { id: "ville", nom: "La ville", description: "Les lieux de la ville, les rues, les bâtiments, les services, les gens qu'on y croise et le chemin.", icone: "Building2", anglais: ["ville", "gens-lieux"] },
  { id: "voyage", nom: "Transports, voyages et vacances", description: "Les transports, l'aéroport, les papiers, l'hôtel, les bagages, le tourisme et les vacances.", icone: "Plane", anglais: ["voyage", "vacances"] },
  { id: "ecole", nom: "L'école et le savoir", description: "L'école, l'université, les matières, les fournitures, les examens et les verbes de l'étude.", icone: "GraduationCap", anglais: ["ecole"] },
  { id: "travail", nom: "Le travail", description: "Le bureau, l'emploi, le salaire, la carrière, les réunions et les verbes du travail.", icone: "Briefcase", anglais: ["travail"] },
  { id: "metiers", nom: "Les métiers", description: "Les professions, ceux qui les exercent et leurs outils.", icone: "Hammer", anglais: ["metiers"] },
  { id: "loisirs", nom: "Loisirs et jeux", description: "Passe-temps, jeux, lecture, promenades, sorties et détente.", icone: "Puzzle", anglais: ["loisirs"] },
  { id: "sport", nom: "Le sport", description: "Les sports, les compétitions, les équipes, l'entraînement, la victoire et la défaite.", icone: "Trophy", anglais: ["sport"] },
  { id: "nature", nom: "Nature, campagne et météo", description: "Paysages, plantes, ciel, saisons, temps qu'il fait, agriculture et vie à la campagne.", icone: "CloudSun", anglais: ["meteo", "nature", "campagne"] },
  { id: "animaux", nom: "Les animaux", description: "Animaux domestiques et sauvages, oiseaux, insectes, animaux de la mer et leurs petits.", icone: "PawPrint", anglais: ["animaux"] },
  { id: "emotions", nom: "Émotions et sentiments", description: "Joie, peur, colère, amour, tristesse, espoir et les verbes du cœur.", icone: "Smile", anglais: ["emotions"] },
  { id: "caractere", nom: "Caractère et personnalité", description: "Qualités et défauts, tempérament, manières d'être et de se conduire.", icone: "Gem", anglais: ["caractere"] },
  { id: "verbes", nom: "Les verbes de tous les jours", description: "Les verbes de forme I (sains, creux, défectueux, assimilés, sourds, hamzés), avec leur inaccompli et leur nom d'action.", icone: "Zap", anglais: ["verbes", "verbes-particule"] },
  { id: "verbes-plus", nom: "Les verbes, plus loin", description: "Les verbes des formes dérivées II à X, avec leur inaccompli et leur nom d'action.", icone: "Activity", anglais: ["verbes", "verbes-particule"] },
  { id: "adjectifs", nom: "Décrire le monde", description: "Les adjectifs, des plus courants aux plus soutenus, avec leur féminin et leur pluriel.", icone: "Star", anglais: ["adjectifs"] },
  { id: "liaison", nom: "Les petits mots qui relient", description: "Prépositions, conjonctions, adverbes et négations : les mots qui construisent les phrases.", icone: "Link2", anglais: ["liaison", "adverbes", "mots-outils"] },
  { id: "expressions", nom: "Expressions et formules", description: "Formules de politesse, de salutation et de vœux, et tournures figées de l'arabe.", icone: "Quote", anglais: [] },
  { id: "religion", nom: "La foi et l'adoration", description: "Les piliers de l'islam et de la foi, la prière, le jeûne, l'aumône, le pèlerinage, la mosquée.", icone: "Moon", anglais: [] },
  { id: "coran", nom: "Les mots du Coran", description: "Des mots parmi les plus fréquents du Coran, expliqués par de courtes phrases simples.", icone: "BookOpen", anglais: [] },
  { id: "fetes", nom: "Fêtes et vie sociale", description: "Les fêtes, le mois de Ramadan, les invités, le voisinage, le mariage, la naissance et les condoléances.", icone: "Sun", anglais: [] },
  { id: "arts", nom: "Arts et culture", description: "Musique, peinture, cinéma, théâtre, littérature, poésie, artisanat et patrimoine vivant.", icone: "Music", anglais: ["arts"] },
  { id: "medias", nom: "Médias et communication", description: "Presse, télévision, internet, téléphone, réseaux, courrier et outils numériques.", icone: "Laptop", anglais: ["medias"] },
  { id: "sciences", nom: "Sciences et numérique", description: "Recherche, mathématiques, physique, chimie, biologie, médecine savante, astronomie et informatique.", icone: "Lightbulb", anglais: ["sciences"] },
  { id: "environnement", nom: "Environnement et énergie", description: "Pollution, climat, déchets, ressources naturelles, énergie et protection de la planète.", icone: "Leaf", anglais: ["pollution", "energie"] },
  { id: "economie", nom: "Économie et entreprise", description: "Commerce, marchés, entreprise, banque, finance, industrie, richesse et pauvreté.", icone: "TrendingUp", anglais: ["economie"] },
  { id: "societe", nom: "Société et politique", description: "L'État, le gouvernement, les citoyens, les élections, les institutions, la guerre et la paix.", icone: "Vote", anglais: ["societe"] },
  { id: "droit", nom: "Droit, justice et sécurité", description: "Lois, tribunaux, procès, délits, police, sécurité et défense.", icone: "Scale", anglais: ["droit", "securite"] },
  { id: "histoire", nom: "Histoire et civilisation", description: "Époques, empires et califats, savants, manuscrits, patrimoine et traditions.", icone: "Landmark", anglais: ["histoire"] },
  { id: "geographie", nom: "Pays et géographie", description: "Continents, pays, capitales, frontières, reliefs, mers et points cardinaux.", icone: "Globe", anglais: ["geographie"] },
  { id: "pensee", nom: "Pensée et philosophie", description: "Raison, preuve, vérité, doute, certitude, morale, valeurs et idées.", icone: "Brain", anglais: ["philosophie"] },
  { id: "langue", nom: "Langue et grammaire", description: "Les mots de la grammaire arabe, de l'écriture et du style.", icone: "Feather", anglais: [] },
];

export const IDS_THEMES = new Set(THEMES_UNIFIES.map((t) => t.id));
