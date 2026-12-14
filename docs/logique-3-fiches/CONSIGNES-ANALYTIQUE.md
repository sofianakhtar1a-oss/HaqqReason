# Chantier LOGIQUE-3 : consignes des rédacteurs du domaine « Philosophie analytique »

Tu rédiges des chapitres d'un domaine neuf de l'espace Philosophie du site HaqqReason : **« Philosophie analytique »**
(`src/lib/logique-formelle/philosophie/analytique/`, famille « Les courants et les méthodes », langage `po`). Le créateur
veut un domaine **exhaustif** : l'histoire, les figures, les courants, les thèses, les débats et les méthodes de la
tradition analytique, compréhensibles par quelqu'un qui n'a jamais fait de philosophie ni de logique.

Ton message de lancement te donne **tes chapitres**. Leur plan est dans `src/lib/logique-formelle/philosophie/carte.ts`
(bloc `id: "analytique"`) : l'identifiant, le titre et le résumé de chaque chapitre. Le résumé est le **programme
minimal** : tout ce qu'il annonce doit être traité, et tu ajoutes ce qu'un bon cours universitaire y mettrait encore.

## Ce que tu lis d'abord

1. `docs/LOGIQUE-REDACTION.md`, en entier : la forme d'un chapitre, les blocs, les exercices, le langage `po`.
2. `src/lib/logique-formelle/contenu/types.ts` : n'emploie que des blocs et des exercices qui existent.
3. Un chapitre de philosophie déjà publié, pour le ton et la forme : `philosophie/langage/sens-reference-verite.ts`.
4. Les fiches de lecture `docs/logique-3-fiches/A-*.md` : reprends les lignes qui visent tes chapitres
   (`analytique/<id>`). D'autres fiches arriveront après ton lancement ; un balayage final les intégrera.

## Ne rien répéter

L'espace Philosophie a déjà huit domaines (`langage`, `esprit`, `connaissance`, `sciences`, `morale`, `metaphysique`,
`identite`, `nature`), et les modules de logique traitent déjà Frege, Russell, les descriptions, Kripke, les
vérifacteurs, la méréologie… Avant d'écrire une section, cherche (`grep -ril` dans `src/lib/logique-formelle/`) ce qui
existe :

- ce qui y est déjà expliqué en détail, tu le **rappelles en une ou deux phrases** sous l'angle propre à ton chapitre
  (qui, quand, pourquoi, quelle place dans l'histoire de la tradition), puis tu **renvoies** au chapitre existant
  (« voir le domaine « Philosophie du langage », chapitre « … » ») ;
- ce qui n'existe nulle part, tu l'écris en entier ;
- entre tes deux chapitres et ceux des autres rédacteurs (liste dans la carte), respecte le partage du plan : un sujet
  n'est développé qu'une fois.

## La forme d'un chapitre

- Fichier `src/lib/logique-formelle/philosophie/analytique/<id>.ts`, qui exporte
  `export const <idEnCamelCase>: Chapitre = { id, titre, resume, notions, sections, exercices };` avec
  `import type { Chapitre } from "../../contenu/types";`. Identifiant et titre de la carte (le titre peut être un peu
  amélioré, l'identifiant jamais).
- **6 à 9 sections.** Pour chaque notion difficile, dans cet ordre : l'intuition sans jargon ; un exemple de la vie
  courante ; la définition exacte (chaque symbole lu à voix haute s'il y en a) ; un exemple travaillé pas à pas ; un
  contre-exemple ou un piège (`piege`) ; à quoi elle sert et d'où elle vient (`histoire`) ; un « À retenir ».
- Les figures et les écoles : blocs `cartes` (une carte par figure : dates, œuvres principales avec leur titre français
  et l'année originale, thèse centrale). Les arguments : blocs `argument` (prémisses, conclusion), reconstruits et
  discutés. Quand une formalisation éclaire (descriptions de Russell, critère de vérification, engagement ontologique
  `$∃x$`…), écris-la en `po` dans `$…$`.
- **Au moins 40 exercices par chapitre**, des niveaux 1 à 5, chaque notion travaillée par au moins deux exercices.
  Varie les types : `qcm` (un `pourquoi` par option ; les options sont mélangées à l'affichage, donc une explication ne
  parle jamais de leur position), `vraifaux`, `formaliser` et `validite` en `po` quand un argument s'y prête, `nombre`
  rarement (pas de questions de dates sans intérêt). Les questions portent sur la compréhension : distinguer deux
  thèses, reconnaître un argument, trouver le contre-exemple, situer un auteur dans un débat.

## Justesse et sources

- Chaque fait est exact : dates, titres, attributions, énoncés des thèses. En cas de doute, vérifie par une recherche
  web (`WebSearch` seulement, pas `WebFetch`) ou adoucis la formulation. N'invente jamais une citation. Une citation
  courte (moins de 15 mots), exacte et attribuée, est permise ; sinon, reformule.
- Références de fond : Stanford Encyclopedia of Philosophy (« Analysis », « Logical Empiricism », « Vienna Circle »,
  « Wittgenstein », « Quine », « Ordinary Language Philosophy », « Metaphysics », « Metaontology »…), Glock *What is
  Analytic Philosophy?* (2008), Soames *Philosophical Analysis in the Twentieth Century*, Hacker, Dummett *Les origines
  de la philosophie analytique*, Engel, Tiercelin, Mulligan, Nef, Le Bihan pour la scène française.
- Neutralité : présente chaque position avec ses meilleurs arguments et ses critiques.

## Les règles d'écriture

- Français soigné, phrases courtes, tutoiement. Apostrophe droite `'`. Guillemets français. Peu de tableaux (blocs
  `cartes`).
- **Écriture arabe** : seulement pour un verset du Coran ou un hadith, suivi aussitôt de sa traduction et de sa
  référence, jamais un verset déjà écrit en arabe ailleurs sur le site (`grep` dans `src/`). Évite d'en ajouter.
  Ailleurs, translittération savante (kalām, falsafa, ḥudūth).

## Vérifier

```
npx tsx tests/test-logique-chapitre.mts analytique src/lib/logique-formelle/philosophie/analytique/<id>.ts
```

Zéro erreur, avertissements traités. Lance-le depuis `/home/claude/haqqreason`. Ne modifie ni `analytique/index.ts`
ni `carte.ts` : j'inscris les chapitres moi-même. Ne modifie aucun autre fichier du site.

Interdits : `git`, `npm install`, `npm ci`, `npx prettier`, `next build`, le lint, tout serveur ; `WebFetch` ; afficher un
secret. Si une action t'est refusée, ne la contourne pas : dis-le dans ta réponse finale.

## Ton rapport

Écris `docs/logique-3-fiches/RED-<tes chapitres>.md` : pour chaque chapitre, les sections, les notions, le nombre
d'exercices par niveau, les renvois posés vers les chapitres existants, les lignes des fiches `A-*` intégrées, les faits
vérifiés par recherche et ce qui reste incertain. Ta réponse finale tient en dix lignes au plus.
