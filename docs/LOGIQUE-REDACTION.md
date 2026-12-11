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
- `$…$` accepte aussi un **énoncé du métalangage** fait de formules et des symboles := ≝ ≡ ≢ ⊨ ⊭ ⊢ ⊬ ∴ ∪ ∩ ∅ … , ; { }
  Γ Δ Σ Θ Λ (avec indices et primes : Γ₀, Δ') : `$Γ ⊨ φ$`, `$φ ≡ ψ$`, `${p, q} ⊨ r$`, `$Γ ∪ {¬φ}$`. Et le **glyphe seul** d'un connecteur ou d'un
  opérateur, dans sa couleur : « le connecteur `$∧$` », « l'ensemble `${¬, ∧}$` ». Préfère ces formes au texte
  brut : la typographie et les couleurs restent les mêmes dans tout l'espace.
- Au premier ordre, `$…$` accepte encore : un **terme** seul (`$socrate$`, `$s(0)$`), un **quantificateur** et sa
  variable (`$∀x$`, `$∃!y$`), une **substitution** (`$σ = {x ↦ f(a), y ↦ b}$`), les ensembles de nombres
  (`$ℕ ⊨ ∀x(x + 0 = x)$`), une **chaîne** de termes (`$a < b < c$`, `$e = m(e, e') = e'$`) et les symboles de
  fonction ou de relation seuls (`${+, ×}$`, « le symbole `$<$` »).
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

Pour le premier ordre, trois blocs de plus : `structure` (une structure dessinée : `{ domaine: ["1", "2", "3"],
constantes: { a: "1" }, predicats: { F: ["1", "2"], R: [["1", "2"], ["2", "3"]] }, fonctions: { f: { "1": "2", "2": "3",
"3": "3" } } }` — un prédicat à une place se donne par la liste de ses éléments, à deux places par la liste de ses
couples ; une fonction par sa table, arguments joints par « , »), `evaluateur-po` (une structure et plusieurs formules :
on en choisit une, on voit sa valeur, élément par élément, et pourquoi) et `liaisons` (une formule : on touche un
quantificateur, les occurrences qu'il lie s'éclairent ; on touche une variable, on voit qui la lie).

Les règles de la déduction naturelle (pour `preuve` et les exercices `deduction`) : `hyp` (prémisse au niveau 0,
hypothèse en retrait), `reit`, `etI`, `etE`, `ouI`, `ouE` (une ligne puis deux sous-preuves `{ de, a }`), `impI`
(une sous-preuve), `impE`, `eqI` (deux sous-preuves), `eqE`, `nonI` (sous-preuve qui finit par ⊥), `nonE` (donne ⊥),
`botE`, `raa` (sous-preuve qui suppose ¬φ et finit par ⊥, donne φ), `nonnonE`, `te` ; dérivées (si `derivees: true`) :
`mt`, `sd`, `sh`, `nonnonI`, `dm`, `contrap`, `impdef`, `dilemme` ; premier ordre : `toutE`, `toutI`, `existeI`,
`existeE` (une ligne puis une sous-preuve), `egalI`, `egalE`. Les références sont des numéros de ligne (à partir de 1)
ou `{ de: 3, a: 5 }` pour une sous-preuve. Au premier ordre (`l: "po"`) : `toutE` (cite la ligne ∀x φ ; donne φ(t)),
`toutI` (cite la ligne φ(a) ; donne ∀x φ(x), à condition que a n'apparaisse ni dans la conclusion ∀x φ(x), ni dans une
prémisse ou une hypothèse encore ouverte), `existeI` (cite φ(t) ; donne ∃x φ(x), x pouvant ne remplacer qu'une partie
des occurrences de t), `existeE` (cite la ligne ∃x φ, puis la sous-preuve qui suppose φ(a) avec a nouveau et finit par
ψ ; donne ψ, si a n'apparaît ni dans ∃x φ, ni dans ψ, ni dans une prémisse ou hypothèse ouverte), `egalI` (t = t, sans
référence), `egalE` (cite s = t et φ(s), dans n'importe quel ordre ; donne φ(t), en remplaçant une partie ou toutes les
occurrences). Les noms quelconques et les témoins sont des **constantes** (a, b, c…).

### Les exercices

Chaque exercice : `id` unique dans le chapitre, `niveau` (1 à 5), `notions` (identifiants de la liste du chapitre),
`type`, et selon le type :

- `table` (`formules`, `colonnes` « finales » ou « toutes ») — le moteur calcule la table ;
- `evaluer` (`formule`, `valuation`) — la personne dit V ou F ;
- `statut` (`formule`) — tautologie, contradiction ou contingente : calculé ;
- `validite` (`premisses`, `conclusion`) — valide ou non, avec un contre-exemple à donner : calculé ;
- `equivalence` (`a`, `b`) — calculé ;
- en logique libre (`l: "libre"`), `validite` et `equivalence` se jugent dans la sémantique à double domaine
  (intérieur et extérieur) ; `variante` choisit « positive » (par défaut), « negative » ou « neutre » ;
- `formaliser` (`phrase`, `dictionnaire`, `attendue`) — la phrase française, le sens de chaque symbole, la formule
  attendue ; **toute formule équivalente est acceptée** et les erreurs typiques sont diagnostiquées. Le dictionnaire
  doit contenir tous les symboles de la réponse. Vérifie soigneusement ta formule attendue : c'est la seule clé
  écrite à la main. Hors de la logique classique, l'équivalence se juge dans la logique du chapitre (K pour
  `modale`, KD pour `deontique`, S5 pour `epistemique`, LTL, logique libre positive) ; le vérificateur refuse une
  formalisation dans un langage dont le moteur ne sait pas comparer deux traductions (pose alors un QCM) ;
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

Au premier ordre (`l: "po"` ou chapitre en `po`) :

- `validite` et `equivalence` marchent aussi : si l'argument n'est pas valide (ou si les formules ne sont pas
  équivalentes), l'élève construit un **contre-modèle** dans un éditeur de structures ; la clé est calculée par le
  moteur (recherche de contre-modèles et méthode des arbres) ;
- `modele` (`structure`, `formule`, `assignation` facultative pour les variables libres) — la formule est-elle vraie
  dans la structure ? Clé calculée, explication pas à pas ;
- `contremodele` (`vraies`, `fausses`, `tailleMax` facultatif, 4 par défaut) — construire une structure où les
  formules de `vraies` sont vraies et celles de `fausses` fausses (un modèle, un contre-modèle, une structure qui
  sépare) ; le test vérifie qu'une solution existe ;
- `libres` (`formule`) — toucher les occurrences libres ;
- `substitution` (`formule`, `variable`, `terme`) — écrire φ[t/x] ; la capture est diagnostiquée ;
- `unifier` (`a`, `b` : deux termes ou deux formules atomiques) — donner un unificateur le plus général
  (« x ↦ f(a), y ↦ b ») ou dire qu'il n'y en a pas ;
- `prenexe` et `skolem` (`formule`) — toute forme prénexe équivalente est acceptée ; pour Skolem (formule close),
  les noms des symboles neufs sont libres.
- `formaliser` : le dictionnaire donne les prédicats (« F » : « x est un fou », « R » : « x aime y ») et les
  constantes ; toute formule équivalente est acceptée et les erreurs typiques (∀ avec ∧, ∃ avec →, ordre des
  quantificateurs, portée) sont diagnostiquées.

Les types `table`, `evaluer`, `statut`, `reecrire`, `complet`, `polonaise` et `resolution` sont propositionnels.

Pour les logiques à mondes possibles (modale `modale`, temps de Prior `temporelle`, épistémique `epistemique`,
déontique `deontique`, dynamique `dynamique`, conditionnelle `conditionnelle`), un modèle s'écrit
`{ mondes: ["w1", "w2"], relations: { "": [["w1", "w2"]] }, valuation: { p: ["w2"] } }` — la relation `""` sert à □, ◇,
⥽, O, P, F (déontiques), G, F, H, P (Prior : H et P lisent la relation à l'envers) ; `"K:a"` et `"B:a"` au savoir et à
la croyance de l'agent a ; un nom de programme (`"a"`) à la logique dynamique. Nomme les mondes w1, w2… (ou t1, t2…).
Le bloc `kripke` dessine le modèle ; avec `formules`, on voit en quels mondes chacune est vraie, et pourquoi.
Exercices :

- `monde` (`modele`, `formule`, `monde`) — vraie ou fausse en ce monde ? ;
- `mondes` (`modele`, `formule`) — toucher les mondes où elle est vraie ;
- `valide-modal` (`formule`, `systeme` parmi K, D, T, B, K4, K5, KD, KD45, S4, S5, `premisses` facultatives) —
  valide dans le système ? sinon l'élève construit un contre-modèle (le cadre est contrôlé) ; pour l'épistémique, un
  seul agent (K_a, B_a) se décide exactement ; plusieurs agents seulement par la recherche de contre-modèles (le test
  refuse un exercice que le moteur ne tranche pas) ;
- `construire-kripke` (`vraies`, `fausses`, `systeme` et `tailleMax` facultatifs) — construire un modèle et choisir
  un monde où les formules ont ces valeurs ;
- `cadre` (`modele`, `cle` facultative, `proprietes` facultatives parmi reflexif, symetrique, transitif, seriel,
  euclidien, partiellement-fonctionnel, dense, convergent, equivalence) — quelles propriétés a la relation ?

Pour `deduction`, `interdites` (liste de règles) interdit des règles précises dans un exercice : « démontre le
tiers exclu sans TE » s'écrit avec `interdites: ["te"]`, et le moteur refuse alors la règle.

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

Le texte d'un chapitre se lit dans le langage de sa logique (`carte.ts`). Un chapitre qui parle surtout d'un autre
langage le déclare : `l: "ltl"` (ou `"ctl"`, `"modale-po"`…) dans l'objet `Chapitre` ; son texte et ses exercices se
lisent alors dans ce langage, et un bloc ou un exercice peut encore porter le sien. Quelques replis sont automatiques :
une formule modale quantifiée dans un chapitre `modale`, une formule de prouvabilité (□, ◇) dans un chapitre `po`, LTL
et CTL l'une dans l'autre et dans la logique de Prior.

Validité dans les logiques à mondes possibles (`valide-modal`) : le moteur tranche les formules mono-modales dans K, D,
T, B, K4, K5, KD, KD45, S4, S5 ; les formules à **plusieurs agents** (K_a, B_a, E_G) et les **annonces publiques**
(réduites par les axiomes de Plaza) ; la logique temporelle de Prior dans **Kt** et **Kt4**. Il ne tranche pas le savoir
commun C_G ni le savoir distribué D_G (sauf pour trouver un contre-modèle), ni U et S, ni la linéarité ou la densité du
temps : pose ces questions en QCM. Le bloc `tableau-modal` accepte `langage: "epistemique"` pour un arbre à plusieurs
agents.

## Vérifier

```
npx tsx tests/test-logique-chapitre.mts <logique> src/lib/logique-formelle/contenu/<logique>/<chapitre>.ts
```

Zéro erreur exigée ; traite aussi les avertissements. Pour calculer une table, une équivalence ou tester une
formalisation, tu peux écrire un petit script `npx tsx` qui importe le moteur (`src/lib/logique-formelle/...`).

### Les autres familles

Les exercices et blocs propres à chaque famille sont décrits (avec leurs champs) dans ces fichiers ; lis celui de ta
logique avant d'écrire :

- `src/lib/logique-formelle/contenu/types-termes.ts` — syllogistique : exercices `categorique`, `opposition`,
  `carre`, `inference`, `syllogisme`, `venn` ; blocs `venn` (diagramme tracé pas à pas), `carre` (le carré des
  oppositions), `syllogisme` (un syllogisme en colonne, termes signalés). Une proposition catégorique s'écrit
  `{ type: "A", sujet: "homme", predicat: "mortel" }` ; un syllogisme `{ majeure, mineure, conclusion }` ; le point de
  vue est `"booleen"` (moderne) ou `"traditionnel"` (avec portée existentielle).
- `src/lib/logique-formelle/contenu/types-valeurs.ts` — logiques à plusieurs valeurs (matrices `classique`, `L3`, `K3`,
  `B3`, `LP`, `FDE`, `G3`, `RM3`, et `Ln`, `Gn`, `Pn` pour Łukasiewicz, Gödel, Post à n valeurs ; `table-n`, `valeur-n`,
  `tautologie-n`, `consequence-n` ; blocs `table-n`, `matrice`), floue (`floue` ; bloc `floue`), intuitionniste
  (`force`, `prouvable-int` ; bloc `kripke-int`).
- `src/lib/logique-formelle/contenu/types-temps.ts` — LTL (`trace`, `instants`, `valide-ltl` ; blocs `trace`,
  `deplier`) et CTL (`ctl` ; bloc `ctl`).
- `src/lib/logique-formelle/contenu/types-arguments.ts` — argumentation de Dung (`dung`, `ensemble`, `etiquetage`,
  `acceptation` ; bloc `dung`) et logique de description ALC (`alc-sat`, `alc-subsomption`, `alc-extension` ; bloc
  `alc`).

Ces exercices ont aussi leur vérificateur : le test du chapitre contrôle leurs données et recalcule leurs clés.
