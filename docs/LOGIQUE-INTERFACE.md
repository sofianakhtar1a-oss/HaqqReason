# Ajouter une famille d'exercices à l'espace « Logique »

Ce guide sert à qui ajoute les exercices et les blocs de cours d'une famille de logiques (à plusieurs valeurs,
temporelles, syllogistique, argumentation…). Le moteur de la famille existe déjà dans
`src/lib/logique-formelle/semantique/` : on ne le modifie pas, on s'en sert.

## Les modèles à imiter

Lis-les en entier avant d'écrire : ils fixent le style, la structure et la qualité attendus.

- La correction : `src/lib/logique-formelle/exercices/kripke.ts` (et `premier-ordre.ts`) — des fonctions pures
  `corrigerX(…) → Verdict` (`{ juste, message, details, attendu? }`, type exporté par `exercices/corriger.ts`) ;
  la clé est **toujours calculée par le moteur** ; chaque verdict **explique** en français : pourquoi la bonne réponse
  est bonne et ce qui cloche dans celle de l'élève (le monde, la valuation, la région, l'argument qui posent
  problème). Les formules dans les messages s'écrivent avec `ecrire(f)` (texte brut ; pas de `$`).
- L'interface : `src/app/logique/_ui/ExercicesKripke.tsx` (les réponses) et `src/app/logique/_ui/Kripke.tsx` (le dessin
  d'un modèle, un éditeur, un explorateur pour le cours), `Structures.tsx`, `Commandes.tsx` (`Boutons`,
  `BoutonVerifier`), `Formule.tsx` (`Formule` : une formule en couleurs), `Vues.tsx` (`Valeur` : V ou F),
  `Texte.tsx`. Les classes CSS existantes sont dans `src/app/logique/logique.css` : réutilise-les (`lf-p`,
  `lf-legende`, `lf-formule-bloc`, `lf-structure`, `lf-structure-ligne`, `lf-structure-nom`, `lf-elements`,
  `lf-element est-plein / est-vide`, `lf-segments`, `lf-segment`, `lf-grille`, `lf-grille-case`, `lf-regle`,
  `lf-interrupteur`, `lf-pastille`, `lf-choix-formules`, `lf-choix-formule`, `lf-evaluation`, `lf-pourquoi`,
  `lf-corps-valeurs`, `lf-valeurs-direct`, `lf-kripke…`, `lf-bouton-rond`, `lf-pas`…).
- Les types : `src/lib/logique-formelle/contenu/types.ts` (`Bloc`, `Exercice`).

## Ce que tu écris (fichiers neufs seulement)

1. `src/lib/logique-formelle/exercices/<famille>.ts` : les corrections et les solutions calculées.
2. `src/app/logique/_ui/Exercices<Famille>.tsx` : un composant `Reponse<Type>` par type d'exercice (props
   `{ e, l, onVerdict, verrouille }`), un `Solution<Famille>({ e, l })` qui rend la solution (ou `null` pour un type
   qui n'est pas le sien), et un composant par bloc de cours (`<Nom>Vue` ou `Explorateur<Nom>`).
3. `src/lib/logique-formelle/contenu/types-<famille>.ts` : les types de tes exercices et de tes blocs, exportés sous
   la forme `export type Exercices<Famille> = | { type: "…"; … } | …` et `export type Blocs<Famille> = | { b: "…"; … }`
   (sans le champ commun `id`, `niveau`, `notions`… : il sera ajouté). Les noms de types et de blocs commencent par
   ton préfixe pour éviter les collisions (par exemple `table-n`, `valeur-n` ; `trace`, `instants` ; `venn`,
   `syllogisme` ; `dung`, `etiquetage`).
4. `tests/verifier-<famille>.mts` : `export function verifierExercice<Famille>(ou, e, l, erreur): boolean` (renvoie
   `false` si le type n'est pas le sien ; sinon contrôle l'exercice : données bien formées, clé calculable, et appelle
   `erreur(ou, message)` pour chaque défaut) et `export function verifierBloc<Famille>(ou, b, l, erreur): boolean`.
5. `tests/test-logique-exercices-<famille>.mts` : des tests nombreux de tes corrections (réponse juste acceptée,
   réponses fausses refusées avec la bonne explication), dans le style de `tests/test-logique-exercices-modaux.mts`.
6. Tes styles dans le fichier CSS qui t'est donné (`src/app/logique/<fichier>.css`, déjà importé) : classes préfixées
   `lf-`, les variables de couleur existantes (`--lf-*`, `--accent`, `--trait`, `--surface`, `--surface-forte`,
   `--encre`, `--encre-douce`, `--lf-juste`, `--lf-faux`), thèmes clair et sombre, cibles tactiles d'au moins
   2,5 rem, focus visible, animations seulement sous `@media (prefers-reduced-motion: no-preference)`.

Ne modifie **aucun fichier existant** : l'intégration (unions de types, aiguillage dans `Exercice.tsx` et
`Blocs.tsx`, appel des vérificateurs) est faite ensuite. Dis dans ta réponse finale, pour chaque type et chaque bloc,
le composant à brancher et son intitulé court (« Compléter la table à trois valeurs »…).

## Qualité

- Français impeccable, tutoiement, typographie française.
- Accessibilité : chaque contrôle a un nom accessible ; un dessin SVG a un `role="img"` et un `aria-label`, et son
  contenu est aussi dit en texte (`lf-visuellement-cache`) ; pas d'information portée par la seule couleur.
- Du téléphone (360 px) au grand écran : rien ne déborde ; les dessins se réduisent (`viewBox`, `width="100%"`).
- Pas de `Math.random` au rendu (identifiants : `useId`), pas de dépendance nouvelle, pas de `npm install`.
- Vérifie : `cd /home/claude/haqqreason && npx tsc --noEmit -p .` (zéro erreur dans tes fichiers), `npx eslint <tes
  fichiers>`, et tes tests. Pas de commit, pas de réseau.
