# La Logique — le grand chantier (plan et état)

Ce fichier est la mémoire du chantier. Il dit ce qui est fait, ce qui reste, et les décisions prises.
Le pourcentage annoncé à chaque point d'étape est la somme des poids des tâches faites (colonne « fait »).

## Le but

1. Un nouvel espace « Logique » dont l'entrée mène à « Logique formelle » : une section par logique, chacune avec
   un cours complet (histoire, syntaxe, sémantique, chaque connecteur et opérateur avec ses nuances et ses pièges,
   méthodes de preuve, métathéorie, traduction depuis le français, erreurs fréquentes) et une banque d'exercices
   qui couvre chaque point du cours, du plus facile au plus difficile.
2. Une correction certaine : un vrai moteur logique (analyse des formules, évaluation, tables de vérité, test
   d'équivalence, vérificateur de preuves règle par règle, vérification de modèles) qui accepte toute réponse
   juste, même écrite autrement, et qui explique précisément chaque erreur.
3. La plus belle présentation possible : une couleur fixe par connecteur et par opérateur dans tout l'espace,
   des encadrés distincts (définition, exemple, piège, à retenir), de l'interactivité partout où elle aide à
   comprendre, un clavier logique qui marche au doigt comme au clavier.

## Les sources

Le dossier Drive « Logique » (`1a-7LM1cI6F56E_kKinZb0wHPGGfaanl3`) : 79 fichiers. Les 44 qui traitent de logique sont
lus intégralement par des sous-agents (fiches de lecture hors dépôt, dans `~/logique-sources/notes/`) ; le détail,
fichier par fichier, est dans `docs/LOGIQUE-1-SOURCES.md`. Les sources ne sont jamais recopiées : on en reprend les
idées et les faits, reformulés, et on corrige leurs erreurs d'après la littérature de référence (Enderton, van Dalen,
Mendelson, Hughes & Cresswell, Blackburn–de Rijke–Venema, Priest, Sider, Smith, Open Logic Project…).

## Les décisions

- **Adresses** : `/logique` (l'entrée de l'espace), `/logique/formelle` (la carte des logiques),
  `/logique/formelle/<logique>` (le sommaire d'une logique), `/logique/formelle/<logique>/<chapitre>` (le cours et
  ses exercices). Le contenu reste sur le serveur : une page n'envoie au navigateur que son chapitre.
- **Moteur neuf** dans `src/lib/logique-formelle/` : l'atelier de logique des articles (`src/lib/logique/`) n'est pas
  touché.
- **Couleur de l'espace** : une huitième couleur, la pourpre (l'encre des diplômes et des décrets).
- **Couleurs des opérateurs** : une table unique (`syntaxe/symboles.ts`) donne à chaque connecteur et à chaque
  opérateur sa couleur, en thème clair comme en thème sombre ; le cours, les exercices, le clavier et les arbres
  la reprennent.
- **Clés d'exercices** : quand une réponse se calcule (table de vérité, statut, équivalence, contre-modèle,
  évaluation dans un modèle), c'est le moteur qui la calcule ; l'auteur ne donne que l'énoncé. Quand elle se
  rédige (formalisation), l'auteur donne la formule attendue et le moteur accepte toute formule équivalente.
- **Polices des formules** : celles de KaTeX (déjà dans le projet) — KaTeX_Main pour les opérateurs, KaTeX_Math
  italique pour les lettres ; □ ◇ ≠ ∉ ⥽ viennent d'une pile de polices système. L'installation d'une police
  mathématique supplémentaire a été refusée par le garde-fou : aucune dépendance nouvelle.
- **Vérification du contenu** : `tests/test-logique-contenu.mts` relit tout le contenu publié (chaque formule, chaque
  clé recalculée, chaque preuve modèle vérifiée par le moteur, chaque notion couverte par au moins deux exercices,
  identifiants uniques, ordre de la carte) ; `tests/test-logique-chapitre.mts` vérifie un chapitre isolé avant son
  inscription. Aucun chapitre n'est publié avec une erreur.
- **Rédaction** : guide pour les rédacteurs dans `docs/LOGIQUE-REDACTION.md` ; guide pour étendre le moteur dans
  `docs/LOGIQUE-MOTEUR.md`.
- **Publication** : logique par logique ; un chapitre non rédigé apparaît « En préparation », sans lien.

## La carte des logiques

Arrêtée le 11 décembre (sources croisées avec les programmes de licence et de master) ; le détail des chapitres est
dans `src/lib/logique-formelle/contenu/carte.ts`. 22 logiques en cinq familles :

- **Classiques** : logique propositionnelle (15 chapitres), logique des prédicats (15), métathéorie (11), second
  ordre et ordre supérieur (7).
- **Traditions** : syllogistique (12), logique arabe classique — manṭiq (11).
- **Modales** : modale aléthique (12), temporelle (7), épistémique et doxastique (7), déontique (5), dynamique (4),
  conditionnelle (4), logiques de description (5).
- **Non classiques** : intuitionniste (6), multivaluées (5), floue (5), paraconsistantes (5), pertinence (5),
  libre (5).
- **Fondements** : paradoxes et théories de la vérité (6), méréologie formelle (5), argumentation (5).

## Les tâches (poids sur 100)

| n° | Tâche | poids | fait |
|----|-------|------:|-----:|
| A1 | Sources : télécharger, extraire, lire en entier (fiches), signaler les fichiers illisibles ou incomplets | 5 | 5 |
| A2 | Carte exhaustive des logiques et des chapitres (sources croisées avec les programmes universitaires) | 2 | 2 |
| A3 | Moteur : symboles, lexeur (raccourcis ASCII), analyseur multi-logiques, écriture, outils syntaxiques | 3 | 3 |
| A4 | Moteur : sémantiques (propositionnelle, premier ordre fini, Kripke, LTL/CTL, intuitionniste, multivaluées, floue, LP/FDE, libre, PDL, conditionnelle, second ordre fini) | 4 | 4 |
| A5 | Moteur : preuves (déduction naturelle, Hilbert, séquents, tableaux, résolution) et diagnostics d'erreurs | 4 | 4 |
| A6 | Espace « Logique » branché partout (registre, accueil, accès, synchro, Premium, limites, créateur, plan du site) | 2 | 2 |
| B1 | Clavier logique (doigt et clavier, raccourcis) | 2 | 2 |
| B2 | Rendu coloré des formules, encadrés, pages de cours | 2 | 2 |
| B3 | Composants interactifs (table de vérité, évaluateur, arbre, Kripke, preuve, arbre de réfutation, Venn, trace) | 4 | 4 |
| B4 | Exercices : correction diagnostiquée, progression et points | 2 | 2 |
| C1 | Logique propositionnelle classique | 9 | 9 |
| C2 | Logique des prédicats (premier ordre, identité, fonctions) | 8 | 8 |
| C3 | Métathéorie (systèmes de preuve, correction, complétude, compacité, décidabilité, Gödel, Löwenheim-Skolem) | 5 | 5 |
| C4 | Syllogistique | 3 | 3 |
| C5 | Logique arabe classique (manṭiq) | 2 | 2 |
| C6 | Second ordre et ordre supérieur | 3 | 3 |
| C7 | Logiques modales aléthiques (K, T, B, S4, S5…) | 5 | 5 |
| C8 | Logiques temporelles (Prior, LTL, CTL) | 3 | 3 |
| C9 | Logiques épistémique et doxastique | 3 | 3 |
| C10 | Logique déontique | 2 | 2 |
| C11 | Logique intuitionniste | 3 | 3 |
| C12 | Logiques multivaluées (Łukasiewicz, Kleene, Bochvar, Gödel…) | 2 | 2 |
| C13 | Logique floue | 1,5 | 1,5 |
| C14 | Logiques paraconsistantes | 1,5 | 1,5 |
| C15 | Logiques de la pertinence | 1,5 | 1,5 |
| C16 | Logique libre | 1 | 1 |
| C17 | Logique dynamique | 1 | 1 |
| C18 | Logique conditionnelle | 1 | 1 |
| C19 | Méréologie formelle | 1 | 1 |
| C20 | Paradoxes et théories de la vérité | 1,5 | 1,5 |
| C21 | Logiques de description | 1 | 1 |
| C22 | Argumentation formelle | 1 | 1 |
| D1 | Tests automatisés (moteur et toutes les clés) | 3 | 3 |
| D2 | Revue indépendante (sous-agent) et corrections | 3 | 3 |
| D3 | Liste de couverture notion → exercices, sans trou | 2 | 2 |
| D4 | Captures de chaque page (téléphone, grand écran, clair, sombre) et mise en ligne | 2 | 2 |

## Journal

- **11 décembre, 09:14** — Lancement. Inventaire du dossier Drive : 79 fichiers, dont 44 de logique. 41 téléchargés et
  extraits ; trois trop lourds pour l'outil Drive (plus de 10 Mo) : « logique complet max.pdf » (18 Mo) et
  « logique_premier_ordre.pdf » (45 Mo) ne sont lisibles que sur leurs 80 premières pages, « Le Soullam » (11 Mo)
  semble complet (à confirmer). Seize sous-agents lisent tout et écrivent une fiche par fichier.
- **09:33** — Trois lectures finies : les quatre articles sur le Menteur (al-Ṭūsī, Taftāzānī, Abharī, Dawānī), le
  second ordre (fichier en double : « Théorie du scond ordre » = « Logique du second ordre »), la méréologie, la
  philosophie du langage (sans contenu technique), l'Īsāghūjī d'al-Abharī.
- **09:49** — Les seize lectures sont finies : 43 fiches (1,4 million de caractères de notes). Moteur : symboles et
  couleurs, lexeur, analyseur pour les quinze langages, écriture (avec notation polonaise), outils (variables libres,
  substitution sans capture, α-équivalence, filtrage de schémas) ; sémantique classique (tables, statut, équivalence,
  conséquence, formes normales, critère de Post) ; vérificateur de déduction naturelle (propositionnel, premier ordre,
  identité, mode intuitionniste). 234 tests passent.
- **10:19** — Moteur complet pour le propositionnel et le premier ordre (prouveur rapide avec clôture de congruence
  pour l'identité, séquents G3, Hilbert, résolution, DPLL, unification, diagnostic des formalisations) : 279 tests,
  publiés (commit cf3031e). Carte arrêtée : 22 logiques. Interface : formules colorées, clavier logique, encadrés,
  table de vérité, évaluateur, arbre, éditeur de preuves de Fitch, arbres de réfutation, séquents, résolution,
  preuves axiomatiques, exercices corrigés, progression et points.
- **10:36** — Espace branché partout et premier chapitre (« Raisonner », 18 exercices) ; vérificateur de contenu ;
  publié (commit fcc73a9). Cinq rédacteurs écrivent les quatorze autres chapitres du propositionnel ; quatre
  sous-agents écrivent les moteurs des autres logiques (Kripke pour toute la famille modale ; LTL, CTL et Prior ;
  intuitionniste ; matrices, floue, pertinence, libre ; syllogistique et Venn, Dung, ALC).
- **10:55** — Moteurs écrits pour toutes les familles : Kripke (K à S5, multi-agents, annonces), LTL, CTL et Prior,
  intuitionniste, matrices (Łukasiewicz, Kleene, Bochvar, LP, FDE), floue, pertinence, libre, syllogistique et Venn,
  argumentation de Dung, ALC. Exercices du premier ordre (structures, évaluation, portées, substitution,
  unification, forme prénexe, skolémisation) ; écriture du métalangage dans le texte (Γ ⊨ φ, {p, q}) ; règles
  interdites en déduction naturelle. Publié (commit a16551c).
- **11:15** — Les quatorze chapitres du propositionnel écrits ; trois relectures indépendantes et un dédoublonnage.
  Interfaces de toutes les familles d'exercices (valeurs, temps, arguments, termes). Corrections du moteur :
  congruence de l'identité, délais du prouveur, unification, parenthèses de + et ×.
- **11:36** — La logique propositionnelle est en ligne en entier : 15 chapitres, 674 exercices, 0 erreur au
  vérificateur (commit 6faff42). Les quinze chapitres des prédicats sont écrits et relus ; le second ordre (7) et la
  métathéorie (7 sur 11) sont écrits. Rédacteurs lancés : syllogistique, manṭiq, modale ; moteur des arbres et de la
  déduction naturelle modaux.
- **11:47** — La métathéorie est écrite (11 chapitres, 0 erreur) ; quatre relectures indépendantes (métathéorie et
  second ordre) et le dédoublonnage des prédicats en cours. Moteur : la logique libre est jugée dans sa propre
  sémantique (validité, équivalence, formalisation) ; les formalisations en logique modale, déontique, épistémique,
  LTL sont comparées par équivalence dans leur logique (sinon le vérificateur refuse l'exercice) ; le texte du cours
  accepte les substitutions {x ↦ a}, ℕ, les chaînes a < b < c et les symboles + et × seuls.
- **12:14** — La logique des prédicats est en ligne : 15 chapitres, 627 exercices, relus puis dédoublonnés (commit
  suivant 714ea0f, qui publiait les arbres et la déduction modaux). Liste de couverture engendrée
  (`docs/LOGIQUE-COUVERTURE.md`) : 2 logiques, 393 notions, 1301 exercices, aucun trou. Écrits : syllogistique (12),
  manṭiq (11), modale (12) ; relus : métathéorie, second ordre, syllogistique 1 à 6, modale 1 à 4. En cours :
  dédoublonnage de la métathéorie et du second ordre, relectures (syllogistique 7 à 12, manṭiq, modale 5 à 12),
  rédaction des logiques temporelles, épistémique, déontique, intuitionniste.
- **12:30** — Métathéorie (11 chapitres) et second ordre (7) relus puis dédoublonnés : publiés. En ligne : 4 logiques,
  48 chapitres, 1860 exercices, aucun trou. Moteur : validité à plusieurs agents et annonces publiques (arbres
  multi-modaux, axiomes de réduction de Plaza), logique temporelle de Prior (Kt, Kt4), matrices de Gödel, de Post,
  Ł4, Ł5 et RM3, langage propre à un chapitre (LTL, CTL). Écrits : temporelle (7), épistémique (7), déontique (5),
  intuitionniste (6) ; relus : syllogistique, manṭiq, modale. En cours : relectures (temporelle, déontique,
  intuitionniste), rédaction de multivaluées, paraconsistantes, libre, argumentation, description, floue, pertinence,
  dynamique, conditionnelle, paradoxes, méréologie.
- **12:56** — Toutes les logiques de la carte sont écrites (22 sur 22). Relus et contrôlés (clés écrites à la main
  refaites une à une) : modale, syllogistique, épistémique, paraconsistantes ; relus : temporelle, déontique,
  intuitionniste, manṭiq. Restent : le contrôle final des dix dernières logiques écrites et de quatre autres, puis la
  mise en ligne logique par logique avec captures.
- **13:22** — Les 22 logiques de la carte passent le vérificateur : 162 chapitres, 5848 exercices, 1904 notions, aucune
  erreur, aucune notion sans au moins deux exercices. Contrôle final fait partout (clés écrites à la main refaites une à
  une), dernières répétitions entre logiques voisines supprimées. Mise en ligne de tout ce qui restait.
- **14:04** — Balayage automatique des 186 pages (téléphone sombre avec tous les exercices ouverts, grand écran clair) :
  formules affichées avec leurs « $ » dans les légendes de plusieurs composants et dans la phrase des formalisations,
  débordements horizontaux (longues formules insécables, boutons de choix, cadre des tables) — corrigés ; le
  vérificateur découpe désormais le texte comme la page et refuse tout « $ » qui resterait affiché. Après correction :
  aucune page en défaut.
