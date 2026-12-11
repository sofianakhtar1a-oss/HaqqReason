# Rédiger un chapitre de l'espace « Logique »

Ce guide sert à toute personne (ou tout agent) qui rédige un chapitre. Le modèle à imiter :
`src/lib/logique-formelle/contenu/propositionnelle/raisonner.ts`. Les types : `src/lib/logique-formelle/contenu/types.ts`.
La carte des logiques et des chapitres (identifiants, titres, résumés) : `src/lib/logique-formelle/contenu/carte.ts`.

## Ce qu'on attend d'un chapitre

- **Complet et exhaustif** sur son sujet, au niveau d'un bon cours universitaire (licence, et master pour les
  chapitres avancés) : rien d'important ne manque. Chaque connecteur ou opérateur est présenté avec son sens, sa
  lecture, sa table ou sa sémantique, ses nuances et ses pièges. On donne l'histoire et la motivation quand elles
  éclairent, des définitions précises, des propriétés (avec leur preuve quand elle est courte), des exemples ET des
  contre-exemples, et des résumés « À retenir ».
- **Juste** : chaque affirmation est vraie, d'après la littérature de référence (Enderton, van Dalen, Mendelson,
  Hughes & Cresswell, Blackburn–de Rijke–Venema, Priest, Sider, Smith, Open Logic Project, forall x…). Les fiches de
  lecture des sources du créateur (dans `/home/claude/logique-sources/notes/`) signalent leurs erreurs : ne les
  reprends jamais.
- **Reformulé** : on prend les idées, jamais les phrases des sources. Les exemples sont inventés ou transposés.
- **En français** soigné, phrases courtes, tutoiement du lecteur comme dans le modèle. Les termes arabes : en
  translittération savante (ḥadd, taṣawwur), avec la graphie arabe si elle aide.
- **Sans répétition** : une même chose n'est expliquée qu'une fois dans le chapitre ; ailleurs on y renvoie.
- **Peu de tableaux** : préfère les blocs `cartes` aux tableaux. Les tables de vérité sont des blocs `table`.

## La forme

Un fichier par chapitre, `src/lib/logique-formelle/contenu/<logique>/<chapitre>.ts`, qui exporte une constante :

```ts
import type { Chapitre } from "../types";
export const nomDuChapitre: Chapitre = { id, titre, resume, notions, sections, exercices };
```

- `id`, `titre`, `resume` : ceux de la carte (le titre peut être légèrement amélioré, l'identifiant jamais).
- `notions` : la liste de couverture — chaque notion enseignée dans le chapitre, avec un identifiant court. Chaque
  notion doit être travaillée par **au moins deux exercices**.
- `sections` : 4 à 8 sections (`{ id, titre, blocs }`), chacune avec ses blocs.
- `exercices` : **au moins 20 par chapitre** (davantage pour les chapitres riches), du plus facile (niveau 1) au plus
  difficile (niveau 5), de **types variés**.

### Dans les textes

- `$…$` est une formule, écrite dans le langage du chapitre (elle sera dessinée en couleurs). Elle doit se lire :
  une formule mal écrite fait échouer la vérification. Pour un schéma, emploie les lettres grecques $φ$, $ψ$, $χ$.
- `**…**` pour le gras (le terme défini, l'idée clé), `*…*` pour l'italique.
- Les guillemets français « … » avec espaces insécables implicites ; les deux-points précédés d'une espace.
- Ne mets pas de `$` dans un texte sauf pour une formule.

### Les blocs

`p` (paragraphe), `h` (intertitre dans une section), `def` (définition, avec `titre` = le terme défini), `ex`
(exemple), `piege`, `retenir` (liste de points), `thm` (théorème ou propriété, avec `nom` et `preuve`
facultative), `rem` (remarque), `histoire` (repère historique), `liste`, `formule` (une formule affichée, avec
`legende`), `argument` (prémisses et conclusion), `table` (table de vérité à explorer ; `colonnes: "toutes"` montre
chaque sous-formule), `evaluateur` (on change les valeurs et on voit le calcul), `arbre` (l'arbre d'une formule),
`preuve` (une preuve de Fitch : chaque ligne `[formule, profondeur, règle, ...références]`, vérifiée par le moteur),
`tableau` (un arbre de réfutation construit par le moteur), `sequent` (une preuve en calcul des séquents construite
par le moteur, écrite « p ∧ q ⊢ q ∧ p »), `cartes`, `connecteur` (la fiche d'un connecteur).

Les règles de la déduction naturelle (pour `preuve` et les exercices `deduction`) : `hyp` (prémisse au niveau 0,
hypothèse en retrait), `reit`, `etI`, `etE`, `ouI`, `ouE` (une ligne puis deux sous-preuves `{ de, a }`), `impI`
(une sous-preuve), `impE`, `eqI` (deux sous-preuves), `eqE`, `nonI` (sous-preuve qui finit par ⊥), `nonE` (donne ⊥),
`botE`, `raa` (sous-preuve qui suppose ¬φ et finit par ⊥, donne φ), `nonnonE`, `te` ; dérivées (si `derivees: true`) :
`mt`, `sd`, `sh`, `nonnonI`, `dm`, `contrap`, `impdef`, `dilemme` ; premier ordre : `toutE`, `toutI`, `existeI`,
`existeE` (une ligne puis une sous-preuve), `egalI`, `egalE`. Les références sont des numéros de ligne (à partir de 1)
ou `{ de: 3, a: 5 }` pour une sous-preuve.

### Les exercices

Chaque exercice : `id` unique dans le chapitre, `niveau` (1 à 5), `notions` (identifiants de la liste du chapitre),
`type`, et selon le type :

- `table` (`formules`, `colonnes` « finales » ou « toutes ») — le moteur calcule la table ;
- `evaluer` (`formule`, `valuation`) — la personne dit V ou F ;
- `statut` (`formule`) — tautologie, contradiction ou contingente : calculé ;
- `validite` (`premisses`, `conclusion`) — valide ou non, avec un contre-exemple à donner : calculé ;
- `equivalence` (`a`, `b`) — calculé ;
- `formaliser` (`phrase`, `dictionnaire`, `attendue`) — la phrase française, le sens de chaque symbole, la formule
  attendue ; **toute formule équivalente est acceptée** et les erreurs typiques sont diagnostiquées. Le dictionnaire
  doit contenir tous les symboles de la réponse. Vérifie soigneusement ta formule attendue : c'est la seule clé
  écrite à la main ;
- `reecrire` (`formule`, `connecteurs` permis, `forme` facultative « fnc », « fnd », « fnn ») ;
- `principal` (`formule`) — toucher le connecteur principal ;
- `deduction` (`premisses`, `conclusion`, `derivees`, `intuitionniste`, `solution`) — la solution est une preuve
  complète, vérifiée par le moteur ; la personne peut en donner une autre ;
- `refutation` (`formules` de départ) ; `sequent` (`s`) ; `resolution` (`formules`) ;
- `hilbert` (`systeme` : « lukasiewicz », « mendelson » ou « russell-whitehead », `but`, `solution` : lignes
  `{ formule, justif }` avec justif « A1 », « A2 », « A3 » ou « MP i, j ») ;
- `complet` (`connecteurs` parmi ¬ ∧ ∨ → ↔ ⊕ ↑ ↓ ⊤ ⊥) ; `polonaise` (`formule`, `sens` « vers » ou « depuis ») ;
- `qcm` (`question`, `options` avec `juste` et une explication `pourquoi` pour **chaque** option, `plusieurs`) ;
- `vraifaux` (`affirmation`, `juste`, `pourquoi`) ; `nombre` (`question`, `reponse`, `pourquoi`).

Facultatifs : `consigne`, `indice`, `explication`, `l` (un autre langage que celui du chapitre).

Préfère les exercices dont la clé se calcule (tables, statut, validité, équivalence, preuves, formalisations) ; les
QCM et vrai-faux servent aux notions conceptuelles. Chaque explication (`pourquoi`) dit pourquoi la bonne réponse
est bonne, et ce qui est faux dans la mauvaise.

### Les langages

Propositionnel (`prop`) : variables p, q, r, s, t (avec indices p₁) ; ¬ ∧ ∨ → ↔ ⊕ ↑ ↓ ⊤ ⊥. Priorités : ¬, puis ∧, puis
∨ et ⊕, puis →, puis ↔ ; → s'associe à droite ; on ne mélange pas ∧ et ↑, ni ∨ et ⊕, sans parenthèses, et on
n'enchaîne pas ↔. Premier ordre (`po`) : prédicats en majuscules (Fx, Rxy, ou R(x, y), ou Homme(x)), variables
u–z, constantes a–e (ou des noms : socrate), fonctions f(x), identité =, ≠, quantificateurs ∀x ∃x ∃!x (portée
minimale : ∀x Fx → Gx se lit (∀x Fx) → Gx ; écris ∀x(Fx → Gx)).

## Vérifier

```
npx tsx tests/test-logique-chapitre.mts <logique> src/lib/logique-formelle/contenu/<logique>/<chapitre>.ts
```

Zéro erreur exigée ; traite aussi les avertissements. Pour calculer une table, une équivalence ou tester une
formalisation, tu peux écrire un petit script `npx tsx` qui importe le moteur (`src/lib/logique-formelle/...`).
