import type { Chapitre, StructureSaisie } from "../types";

/** Le groupe Z/3Z : domaine {0, 1, 2}, produit = addition modulo 3. */
const Z3: StructureSaisie = {
  domaine: ["0", "1", "2"],
  constantes: { e: "0" },
  fonctions: {
    m: { "0,0": "0", "0,1": "1", "0,2": "2", "1,0": "1", "1,1": "2", "1,2": "0", "2,0": "2", "2,1": "0", "2,2": "1" },
    inv: { "0": "0", "1": "2", "2": "1" },
  },
};

/** Le groupe symétrique S₃ (permutations de trois objets) : id, deux rotations r et r2, trois symétries s, sr, sr2. */
const S3: StructureSaisie = {
  domaine: ["id", "r", "r2", "s", "sr", "sr2"],
  constantes: { e: "id" },
  fonctions: {
    m: {
      "id,id": "id", "id,r": "r", "id,r2": "r2", "id,s": "s", "id,sr": "sr", "id,sr2": "sr2",
      "r,id": "r", "r,r": "r2", "r,r2": "id", "r,s": "sr2", "r,sr": "s", "r,sr2": "sr",
      "r2,id": "r2", "r2,r": "id", "r2,r2": "r", "r2,s": "sr", "r2,sr": "sr2", "r2,sr2": "s",
      "s,id": "s", "s,r": "sr", "s,r2": "sr2", "s,s": "id", "s,sr": "r", "s,sr2": "r2",
      "sr,id": "sr", "sr,r": "sr2", "sr,r2": "s", "sr,s": "r2", "sr,sr": "id", "sr,sr2": "r",
      "sr2,id": "sr2", "sr2,r": "s", "sr2,r2": "sr", "sr2,s": "r", "sr2,sr": "r2", "sr2,sr2": "id",
    },
    inv: { id: "id", r: "r2", r2: "r", s: "s", sr: "sr", sr2: "sr2" },
  },
};

/** Une chaîne de trois éléments. */
const CHAINE3: StructureSaisie = { domaine: ["a", "b", "c"], predicats: { "<": [["a", "b"], ["a", "c"], ["b", "c"]] } };

/** Un ordre partiel qui n'est pas total : un losange (un plus petit, deux incomparables, un plus grand). */
const LOSANGE: StructureSaisie = {
  domaine: ["bas", "g", "d", "haut"],
  predicats: { "<": [["bas", "g"], ["bas", "d"], ["bas", "haut"], ["g", "haut"], ["d", "haut"]] },
};

export const theories: Chapitre = {
  id: "theories",
  titre: "Théories et modèles",
  resume: "Axiomes, théories et modèles ; les théories des ordres, des groupes, de l'égalité et l'arithmétique de Peano ; cohérence, complétude, catégoricité, indépendance d'un axiome et définissabilité dans une structure.",
  notions: [
    { id: "theorie", nom: "Signature, énoncé, théorie, axiomes et schémas d'axiomes" },
    { id: "modele-theorie", nom: "Modèle d'une théorie, conséquence" },
    { id: "egalite", nom: "Théorie de l'égalité et dénombrement (au moins, au plus, exactement n)" },
    { id: "ordres", nom: "Théories des ordres : partiel, total, dense, sans extrémités" },
    { id: "groupes", nom: "Théorie des groupes et de ses extensions" },
    { id: "peano", nom: "Arithmétique de Peano : axiomes et schéma de récurrence" },
    { id: "non-standard", nom: "Modèles non standard de l'arithmétique" },
    { id: "coherence", nom: "Cohérence d'une théorie" },
    { id: "completude-th", nom: "Théorie complète" },
    { id: "categoricite", nom: "Catégoricité" },
    { id: "isomorphisme", nom: "Isomorphisme et équivalence élémentaire" },
    { id: "independance", nom: "Indépendance d'un axiome par un modèle" },
    { id: "definissabilite", nom: "Définissabilité dans une structure" },
    { id: "trois-equiv", nom: "Les trois ≡ : formules, α-équivalence, structures" },
    { id: "ensembles", nom: "La théorie des ensembles : ∈, extensionnalité, Z, ZF, ZFC" },
    { id: "arbre", nom: "Un exemple relationnel : l'arbre binaire" },
  ],
  sections: [
    {
      id: "theories",
      titre: "Axiomes, théories, modèles",
      blocs: [
        {
          b: "p",
          t: "Un groupe, un ordre, les entiers : les mathématiques ne parlent pas d'objets isolés, mais de **structures** qui vérifient certaines propriétés. La logique du premier ordre fournit le langage pour dire ces propriétés (les **axiomes**) et la sémantique pour parler de leurs réalisations (les **modèles**). Ce chapitre est consacré à ce va-et-vient entre ce qu'on écrit et ce qui le réalise.",
        },
        {
          b: "def",
          titre: "signature et énoncés",
          t: "Une **signature** est la donnée de symboles de constantes, de fonctions (avec leur arité) et de relations (avec leur arité). Les formules qu'on forme avec elles, le symbole d'identité $=$ et les connecteurs et quantificateurs forment le **langage**. Un **énoncé** est une formule **close**, sans variable libre : il est vrai ou faux dans chaque structure de la signature.",
        },
        {
          b: "def",
          titre: "théorie, axiomes, schéma d'axiomes",
          t: [
            "Un ensemble Σ d'énoncés est une **axiomatique** ; ses éléments sont des **axiomes**. Sa **théorie** est l'ensemble des énoncés qui en sont conséquence : T = {φ : Σ ⊨ φ}. Une théorie est donc un ensemble d'énoncés **fermé par conséquence** (tout énoncé qui en découle y est déjà), et Σ en est une **axiomatisation**. Beaucoup d'auteurs appellent déjà « théorie » l'ensemble Σ des axiomes ; la différence est sans conséquence, puisque deux axiomatiques ont la même théorie exactement quand elles ont les mêmes modèles.",
            "Un **schéma d'axiomes** est un énoncé « à trous », dans lequel une lettre de formule peut être remplacée par n'importe quelle formule : il représente **une infinité** d'axiomes, un par formule. Une théorie est **finiment axiomatisable** si elle a une axiomatisation finie.",
          ],
        },
        {
          b: "def",
          titre: "modèle d'une théorie",
          t: [
            "Un **modèle** de Σ est une structure dans laquelle tous les axiomes sont vrais ; on écrit M ⊨ Σ. La classe de ses modèles est notée Mod(Σ). Un énoncé φ est **conséquence** de Σ, Σ ⊨ φ, quand il est vrai dans **tous** les modèles de Σ.",
            "La théorie d'une structure M est l'ensemble Th(M) des énoncés vrais dans M.",
          ],
        },
        {
          b: "p",
          t: "Pour établir qu'un énoncé n'est **pas** conséquence d'axiomes, on exhibe un modèle des axiomes où il est faux : c'est le **contre-modèle**, déjà rencontré dans la sémantique du premier ordre. Pour établir qu'il l'est, on le démontre à partir des axiomes (déduction naturelle, tableaux, résolution) ; la **complétude** de Gödel garantit que ces deux voies se rejoignent (voir la métathéorie).",
        },
        {
          b: "h",
          t: "Cohérence",
        },
        {
          b: "def",
          titre: "théorie cohérente",
          t: [
            "Une théorie est **cohérente** (ou **consistante**) quand elle n'a pas de contradiction : on ne peut en dériver à la fois φ et ¬φ. Elle est **incohérente** sinon ; elle démontre alors **tout** énoncé (ex falso quodlibet).",
            "Sur le plan sémantique, elle est cohérente quand elle a **un modèle**. Les deux définitions coïncident : si elle a un modèle, rien de contradictoire n'y est démontrable (correction) ; réciproquement, si elle est cohérente, elle a un modèle (complétude de Gödel, 1929).",
          ],
        },
        {
          b: "thm",
          nom: "incohérent si et seulement si T ⊢ ⊥",
          t: "Une théorie $T$ est incohérente si et seulement si elle démontre l'absurde, $T ⊢ ⊥$.",
          preuve: "Si $T ⊢ Q$ et $T ⊢ ¬Q$ pour un énoncé $Q$, la règle ¬E (une formule et sa négation) donne $⊥$. Réciproquement, si $T ⊢ ⊥$, la règle ⊥E (explosion) donne $T ⊢ Q$ pour tout énoncé $Q$, donc à la fois pour $Q$ et pour $¬Q$ : c'est la contradiction. Une théorie incohérente démontre tout ; cohérente, elle n'en démontre jamais aucune.",
        },
        {
          b: "ex",
          t: "L'ensemble {$∀x Fx$, $∃x ¬Fx$} est incohérent : il n'a pas de modèle, et il démontre n'importe quel énoncé, par exemple $∃x(Fx ∧ ¬Fx)$. À l'inverse, la théorie des groupes est cohérente, parce que (ℤ, +) en est un modèle.",
        },
        {
          b: "rem",
          t: "Exhiber un modèle prouve une **cohérence relative** : on a montré que la théorie est cohérente **si** la théorie dans laquelle on construit le modèle l'est. Beltrami (1868) construit un modèle de la géométrie non euclidienne de Bolyai-Lobachevski à l'intérieur de la géométrie euclidienne : si l'une est contradictoire, l'autre l'est aussi. Gödel (1931) a montré qu'une théorie arithmétique cohérente, assez riche et récursivement axiomatisée ne démontre pas sa propre cohérence : voir le chapitre sur les théorèmes d'incomplétude.",
        },
        {
          b: "def",
          titre: "isomorphisme et équivalence élémentaire",
          t: [
            "Un **isomorphisme** entre deux structures M et N de même signature est une bijection h du domaine de M sur celui de N qui respecte les symboles : h(c) est la constante c de N, h(f(a₁, …, aₖ)) = f(h(a₁), …, h(aₖ)), et R(a₁, …, aₖ) est vrai dans M si et seulement si R(h(a₁), …, h(aₖ)) est vrai dans N. Deux structures isomorphes sont des copies l'une de l'autre.",
            "Deux structures sont **élémentairement équivalentes**, M ≡ N, quand elles satisfont les **mêmes énoncés** : Th(M) = Th(N).",
          ],
        },
        {
          b: "cartes",
          items: [
            {
              titre: "$φ ≡ ψ$ : deux formules",
              t: "Équivalence logique : $φ$ et $ψ$ ont la même valeur dans toute structure et sous toute assignation (chapitre « Structures et vérité »)."
            },
            {
              titre: "*φ ≡_α ψ* : deux formules",
              t: "α-équivalence : même formule aux noms des variables liées près. Relation syntaxique, plus étroite (chapitre « Variables libres et liées, substitution »)."
            },
            {
              titre: "M ≡ N : deux structures",
              t: "Équivalence élémentaire : *M* et *N* rendent vrais **les mêmes énoncés**. Ce n'est pas l'isomorphisme : les structures (ℚ, <) et (ℝ, <) sont élémentairement équivalentes sans être isomorphes, l'une étant dénombrable et l'autre non."
            }
          ]
        },
        {
          b: "thm",
          nom: "isomorphe entraîne élémentairement équivalent",
          t: "Si M et N sont isomorphes, elles sont élémentairement équivalentes. La réciproque est **fausse**.",
          preuve: [
            "Par un isomorphisme h, la valeur d'un terme dans N est l'image de sa valeur dans M ; par récurrence sur la formule, M satisfait φ[a₁, …, aₖ] si et seulement si N satisfait φ[h(a₁), …, h(aₖ)]. Les quantificateurs passent parce que h est bijective. En particulier, M et N satisfont les mêmes énoncés.",
            "Contre-exemple pour la réciproque : (ℚ, <) et (ℝ, <) satisfont les mêmes énoncés (voir plus bas), mais ne sont pas isomorphes, puisque ℚ est dénombrable et ℝ non.",
          ],
        },
      ],
    },
    {
      id: "ensembles",
      titre: "Une théorie, la théorie des ensembles",
      blocs: [
        {
          b: "p",
          t: "Le langage de la théorie des ensembles est le plus pauvre qui soit : l'égalité et **un seul** symbole de prédicat binaire, $∈$ (« est élément de »). Le sens de $∈$ n'est fixé que par les axiomes qu'on lui impose. Le premier d'entre eux est l'**extensionnalité**, et nous donnons ici les trois premiers.",
        },
        {
          b: "liste",
          items: [
            "**Extensionnalité** : $∀x∀y(∀z(z ∈ x ↔ z ∈ y) → x = y)$. Deux ensembles qui ont les mêmes éléments sont identiques ; l'implication inverse est une conséquence des lois de l'identité.",
            "**Ensemble vide** : $∃x∀y ¬(y ∈ x)$. Il y a un ensemble sans élément ; avec l'extensionnalité, il est unique.",
            "**Union** : $∀x∃u∀z(z ∈ u ↔ ∃y(y ∈ x ∧ z ∈ y))$. Si $x$ = {{1, 2}, {3}, {4, 5}}, l'ensemble $u$ est {1, 2, 3, 4, 5}.",
          ],
        },
        {
          b: "p",
          t: "L'**inclusion** n'est pas un nouveau symbole : $x ⊆ y$ abrège $∀z(z ∈ x → z ∈ y)$ (certains auteurs notent ⊂). Définie ainsi, elle s'élimine toujours : chaque formule qui l'emploie se récrit avec $∈$ seul.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Z : Zermelo", t: "La liste de Zermelo (1908) comporte l'extensionnalité, les ensembles élémentaires (vide, singleton, paire), la séparation, les parties, la réunion, l'infini, et le **choix**. La convention moderne appelle Z cette liste **sans** le choix (le nom ZC désigne la liste de 1908)." },
            { titre: "ZF : Zermelo-Fraenkel", t: "Fraenkel et Skolem (1922) y ajoutent le schéma de remplacement : l'image d'un ensemble par une fonction définissable est un ensemble. C'est un schéma d'axiomes, donc une infinité d'axiomes." },
            { titre: "ZFC : avec le choix", t: "En ajoutant l'axiome du choix, on obtient ZFC, la théorie usuelle des mathématiciens. Le choix est indépendant de ZF, et l'hypothèse du continu est indépendante de ZFC : ce sont des énoncés qu'elles ne tranchent pas." },
          ],
        },
        {
          b: "p",
          t: "Il n'y a donc pas une axiomatique unique des ensembles : une même théorie peut avoir plusieurs axiomatisations, et deux axiomatisations ne démontrent pas les mêmes énoncés. Dans ZF, nombres, fonctions et couples sont tous codés par des ensembles : on gagne l'unité (une seule sorte de variable, une seule relation, $∈$) mais on perd l'intuition (on ne pense pas « l'entier 2 est l'ensemble {∅, {∅}} » en calculant).",
        },
      ],
    },
    {
      id: "arbre",
      titre: "Un exemple relationnel : l'arbre binaire",
      blocs: [
        {
          b: "p",
          t: "Voici une théorie en langage relationnel. La signature a une constante $r$ (la **racine**) et deux prédicats binaires $G$ et $D$ : $G(x, y)$ signifie « $y$ est le fils gauche de $x$ », $D(x, y)$ « $y$ est le fils droit de $x$ ». Une structure est la donnée d'un ensemble de sommets (fini ou infini), d'un sommet distingué $r$ et de deux relations $G$ et $D$ sur cet ensemble.",
        },
        {
          b: "liste",
          items: [
            "**Au plus un fils de chaque côté** : $∀x∀y∀z(G(x, y) ∧ G(x, z) → y = z)$, et de même pour $D$.",
            "**Deux fils différents** : $∀x∀y∀z(G(x, y) ∧ D(x, z) → y ≠ z)$.",
            "**Un seul parent** : $∀x∀y∀z(G(x, z) ∧ G(y, z) → x = y)$, de même pour $D$, et $∀x∀y∀z(G(x, z) ∧ D(y, z) → x = y)$.",
            "**La racine n'est le fils de personne** : $∀x ¬G(x, r)$ et $∀x ¬D(x, r)$.",
            "**Zéro ou deux fils** : $∀x(∃y G(x, y) ↔ ∃z D(x, z))$.",
            "**Axiome optionnel de connexité** : $∀y(y ≠ r → ∃x(G(x, y) ∨ D(x, y)))$, c'est-à-dire que tout sommet autre que la racine a un parent.",
          ],
        },
        {
          b: "rem",
          t: "Le dernier axiome permet de remonter de n'importe quel sommet jusqu'à la racine, donc que l'arbre soit d'un seul morceau, **à condition que l'arbre soit fini et sans cycle**. Dans un arbre infini, rien n'interdit de remonter indéfiniment sans jamais atteindre la racine : l'axiome ne suffit plus.",
        },
        {
          b: "p",
          t: "On ne peut pas exprimer « il n'y a pas de cycle » par un énoncé, ni par un nombre fini d'énoncés. Si un énoncé $φ$ le disait, on prendrait $¬φ$ (« il y a un cycle ») avec, pour chaque $n$, l'énoncé « il n'y a pas de cycle de longueur au plus $n$ » : toute partie finie a un modèle (un cycle de longueur N + 1, où N est la plus grande longueur interdite), donc, par la compacité (voir le chapitre « La compacité »), l'ensemble tout entier en a un. Mais un modèle où il y a un cycle, de longueur finie, ne peut avoir aucun cycle de longueur au plus $n$ pour tout $n$ : contradiction. On impose donc, pour chaque entier $n ≥ 1$ et chaque choix de $G$ ou $D$ à chaque pas, l'interdiction d'un cycle de cette longueur : pour $n = 1$, $∀x ¬G(x, x)$ ; pour $n = 2$, $∀x∀y ¬(G(x, y) ∧ D(y, x))$, etc. C'est un **schéma d'axiomes**, avec une phrase par longueur et par suite de choix.",
        },
      ],
    },
    {
      id: "egalite",
      titre: "L'égalité et le dénombrement",
      blocs: [
        {
          b: "p",
          t: "Avec le symbole $=$, la logique du premier ordre parle d'**identité** : il se lit toujours comme « est le même objet que » (c'est ce qu'on appelle un modèle **normal**), et il obéit à des lois qui font partie de la logique elle-même.",
        },
        {
          b: "def",
          titre: "les lois de l'égalité",
          t: [
            "**Réflexivité** : $∀x x = x$. **Substitutivité** (principe de Leibniz) : pour toute formule φ, $∀x∀y(x = y → (φ(x) → φ(y)))$ ; c'est un **schéma**, un axiome par formule φ.",
            "Les autres propriétés s'en déduisent. **Symétrie** : prenons φ(z) = $z = x$ ; de $x = y$ et de $x = x$, on tire $y = x$. **Transitivité** : prenons φ(z) = $x = z$ ; de $y = z$ et de $x = y$, on tire $x = z$.",
          ],
        },
        {
          b: "p",
          t: "L'égalité permet de **compter** avec la seule logique. On écrit « il y a au moins n éléments » par un énoncé qui dit que n éléments sont deux à deux distincts, « au plus n » en disant que parmi n + 1 éléments, deux sont égaux, « exactement n » en les conjoignant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Au moins 2", t: "$∃x∃y x ≠ y$." },
            { titre: "Au plus 2", t: "$∀x∀y∀z(x = y ∨ x = z ∨ y = z)$ : parmi trois éléments, deux coïncident." },
            { titre: "Exactement 2", t: "$∃x∃y(x ≠ y ∧ ∀z(z = x ∨ z = y))$ : deux éléments distincts, et tout élément est l'un d'eux." },
            { titre: "Au moins 3", t: "$∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)$ : et ainsi de suite, avec n(n−1)/2 inégalités pour « au moins n »." },
          ],
        },
        {
          b: "structure",
          structure: { domaine: ["1", "2"] },
          titre: "une structure à deux éléments",
          legende: "Aucun symbole que l'identité : seul le **nombre** d'éléments compte.",
        },
        {
          b: "evaluateur-po",
          structure: { domaine: ["1", "2"] },
          formules: ["∃x∃y x ≠ y", "∀x∀y∀z(x = y ∨ x = z ∨ y = z)", "∃x∃y(x ≠ y ∧ ∀z(z = x ∨ z = y))", "∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z)"],
          legende: "Dans une structure à deux éléments, « au moins 2 », « au plus 2 » et « exactement 2 » sont vrais, « au moins 3 » est faux.",
        },
        {
          b: "p",
          t: "Soit λₙ l'énoncé « il y a au moins n éléments ». L'ensemble {λₙ : n ≥ 1} a pour modèles exactement les structures **infinies** : on peut donc axiomatiser l'infini, par une infinité d'axiomes. Peut-on le faire par un seul ?",
        },
        {
          b: "thm",
          nom: "l'infini n'est pas axiomatisable par un énoncé, le fini ne l'est pas du tout",
          t: "(1) Aucun ensemble d'énoncés n'a pour modèles exactement les structures **finies**. (2) Aucun énoncé n'a pour modèles exactement les structures **infinies**.",
          preuve: [
            "(1) Supposons qu'un ensemble Σ d'énoncés ait pour modèles exactement les structures finies ; il a donc des modèles de chaque taille n. Alors Σ ∪ {λₙ : n ≥ 1} est finiment satisfiable : une partie finie ne contient que des λₙ avec n ≤ N, et Σ a un modèle de taille N. Par compacité, tout l'ensemble a un modèle, qui est infini et qui est un modèle de Σ : contradiction avec l'hypothèse que Σ n'a que des modèles finis.",
            "(2) Si un énoncé φ avait pour modèles exactement les structures infinies, ¬φ aurait pour modèles exactement les structures finies, ce qui contredit (1).",
          ],
        },
        {
          b: "rem",
          t: "Ce phénomène est une conséquence du **théorème de compacité**, étudié en détail dans la métathéorie. Il explique pourquoi « être fini » ou « être dénombrable » ne sont pas des propriétés exprimables au premier ordre.",
        },
      ],
    },
    {
      id: "ordres",
      titre: "Les théories des ordres",
      blocs: [
        {
          b: "p",
          t: "La signature est ici une relation binaire notée <. On la lit « est strictement avant ». Le chapitre propose deux manières de décrire un ordre : strictement (avec <) ou largement (avec ≤) ; on passe de l'une à l'autre en posant $x ≤ y$ pour $x < y ∨ x = y$.",
        },
        {
          b: "def",
          titre: "ordre partiel strict",
          t: [
            "La théorie des **ordres partiels stricts** a deux axiomes. **Irréflexivité** : $∀x ¬(x < x)$. **Transitivité** : $∀x∀y∀z(x < y ∧ y < z → x < z)$.",
            "On en déduit l'**asymétrie** $∀x∀y(x < y → ¬(y < x))$ : si l'on avait $x < y$ et $y < x$, la transitivité donnerait $x < x$.",
          ],
        },
        {
          b: "def",
          titre: "les propriétés supplémentaires",
          t: [
            "**Total** : on ajoute la **trichotomie** $∀x∀y(x < y ∨ x = y ∨ y < x)$. Deux éléments quelconques sont comparables.",
            "**Dense** : $∀x∀y(x < y → ∃z(x < z ∧ z < y))$. Entre deux éléments, on en trouve toujours un troisième.",
            "**Sans extrémités** : $∀x∃y(x < y)$ (pas de plus grand élément) et $∀x∃y(y < x)$ (pas de plus petit).",
          ],
        },
        {
          b: "structure",
          structure: CHAINE3,
          titre: "une chaîne de trois éléments",
          legende: "Un ordre total : $a < b$, $b < c$ et donc $a < c$. Il n'est ni dense (rien entre $a$ et $b$) ni sans extrémités ($a$ est le plus petit, $c$ le plus grand).",
        },
        {
          b: "structure",
          structure: LOSANGE,
          titre: "un ordre partiel qui n'est pas total",
          legende: "Le losange : les éléments $g$ et $d$ sont incomparables.",
        },
        {
          b: "evaluateur-po",
          structure: LOSANGE,
          formules: ["∀x ¬(x < x)", "∀x∀y∀z(x < y ∧ y < z → x < z)", "∀x∀y(x < y ∨ x = y ∨ y < x)", "∃x∀y(x = y ∨ x < y)"],
          legende: "Les deux premiers axiomes sont vrais : c'est un ordre partiel strict. La trichotomie est fausse (le couple $g$, $d$). Il y a un plus petit élément, $bas$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(ℕ, <)", t: "Total, sans plus grand élément, avec un plus petit élément (0), **non dense** (rien entre 3 et 4)." },
            { titre: "(ℤ, <)", t: "Total, sans extrémités, **non dense**." },
            { titre: "(ℚ, <) et (ℝ, <)", t: "Totaux, denses, sans extrémités : des modèles de la théorie des **ordres totaux denses sans extrémités** (DLO)." },
            { titre: "(𝒫(E), ⊂)", t: "L'inclusion stricte sur les parties d'un ensemble E de deux éléments au moins : partiel, **non total** (les parties {1} et {2} sont incomparables)." },
            { titre: "(ℕ*, divise strictement)", t: "Partiel, non total : 2 et 3 ne se divisent pas." },
          ],
        },
        {
          b: "p",
          t: "Une chaîne **finie non vide** a toujours un plus grand élément. Un ordre total sans extrémités n'est donc jamais fini : il est **infini**, et la théorie DLO n'a que des modèles infinis.",
        },
        {
          b: "thm",
          nom: "théorème de Cantor (1895)",
          t: "Deux ordres totaux denses sans extrémités **dénombrables** sont isomorphes. En particulier, tout modèle dénombrable de DLO est isomorphe à (ℚ, <).",
          preuve: "Énumérons les deux ordres : A = {a₀, a₁, …} et B = {b₀, b₁, …}. On construit, par étapes, un isomorphisme entre des parties finies de plus en plus grandes. À l'étape pour a_i (aller) : si a_i n'est pas encore envoyé, on lui cherche une image dans B qui respecte la position de a_i par rapport aux éléments déjà envoyés ; c'est possible parce que B est dense (si a_i est entre deux éléments déjà envoyés) et sans extrémités (s'il est au-dessus du plus grand ou au-dessous du plus petit). À l'étape pour b_j (retour), on fait de même dans le sens inverse. Au bout du compte, chaque élément des deux ordres est traité : on a une bijection qui respecte <. C'est la méthode du « va-et-vient », dont la forme actuelle est due à Huntington (1904) et à Hausdorff (1914).",
        },
        {
          b: "rem",
          t: "Il en découle un fait étonnant : (ℚ, <) et (ℝ, <) **satisfont exactement les mêmes énoncés du premier ordre**, bien qu'ils ne soient pas isomorphes. Par le théorème de Löwenheim-Skolem, (ℝ, <) a un modèle dénombrable, qui est isomorphe à (ℚ, <) par le théorème de Cantor : les deux sont donc élémentairement équivalents. La propriété qui distingue ℝ de ℚ (toute partie non vide majorée a une borne supérieure) n'est pas exprimable au premier ordre dans la signature de l'ordre. (Langford, dès 1927, a montré par élimination des quantificateurs que DLO est même **décidable**.)",
        },
      ],
    },
    {
      id: "groupes",
      titre: "La théorie des groupes",
      blocs: [
        {
          b: "p",
          t: "La signature des groupes a un symbole de fonction binaire pour le produit (on le note $m(x, y)$, pour garder les formules sans ambiguïté), une constante $e$ pour l'élément neutre, et un symbole de fonction unaire $inv$ pour l'inverse.",
        },
        {
          b: "def",
          titre: "les axiomes des groupes",
          t: [
            "**Associativité** : $∀x∀y∀z m(m(x, y), z) = m(x, m(y, z))$.",
            "**Élément neutre** : $∀x(m(x, e) = x ∧ m(e, x) = x)$.",
            "**Inverse** : $∀x(m(x, inv(x)) = e ∧ m(inv(x), x) = e)$.",
          ],
        },
        {
          b: "structure",
          structure: Z3,
          titre: "Z/3Z",
          legende: "Le groupe des entiers modulo 3, avec l'addition ($m(x, y)$ est la somme de $x$ et $y$ modulo 3). L'élément neutre est 0.",
        },
        {
          b: "evaluateur-po",
          structure: Z3,
          formules: [
            "∀x∀y∀z m(m(x, y), z) = m(x, m(y, z))",
            "∀x(m(x, e) = x ∧ m(e, x) = x)",
            "∀x(m(x, inv(x)) = e ∧ m(inv(x), x) = e)",
            "∀x∀y m(x, y) = m(y, x)",
            "∃x(x ≠ e ∧ m(x, x) = e)",
          ],
          legende: "Z/3Z est un groupe (les trois premières formules sont vraies), commutatif (la quatrième), et il n'a aucun élément d'ordre 2 (la cinquième est fausse).",
        },
        {
          b: "p",
          t: "Quelques théorèmes de la théorie des groupes s'obtiennent par un calcul. **L'élément neutre est unique** : si $e$ et $e'$ sont neutres, on a $m(e, e') = e$ (car $e'$ est neutre) et $m(e, e') = e'$ (car $e$ est neutre), donc $e = e'$. **L'inverse est unique** : si $y$ et $z$ sont deux inverses de $x$, alors $y = m(y, e)$, puis $m(y, e) = m(y, m(x, z))$ (car $z$ inverse $x$), puis $m(y, m(x, z)) = m(m(y, x), z)$ (associativité), puis $m(m(y, x), z) = m(e, z)$ (car $y$ inverse $x$), enfin $m(e, z) = z$ : on obtient $y = z$. On a aussi la **simplification** : $m(x, y) = m(x, z)$ entraîne $y = z$, en multipliant à gauche par l'inverse de $x$.",
        },
        {
          b: "h",
          t: "Des extensions, par ajout d'axiomes",
        },
        {
          b: "cartes",
          items: [
            { titre: "Groupes abéliens", t: "On ajoute la **commutativité** $∀x∀y m(x, y) = m(y, x)$ : Z/3Z et (ℤ, +) en sont des modèles, S₃ n'en est pas un." },
            { titre: "Groupes d'ordre n", t: "On ajoute « exactement n éléments » (voir plus haut) : les modèles sont les groupes à n éléments." },
            { titre: "Groupes sans torsion", t: "Pour chaque n ≥ 1, l'axiome « aucun élément non neutre n'est d'ordre n », soit ∀x(x ≠ e → x^n ≠ e) : **une infinité** d'axiomes. (ℤ, +) en est un modèle ; Z/3Z non." },
            { titre: "Groupes finis", t: "Aucune axiomatisation : par compacité, comme pour « être fini » dans la section précédente. Le premier ordre ne reconnaît pas la finitude." },
            { titre: "Anneaux, corps, corps algébriquement clos", t: "Avec deux opérations, l'addition et la multiplication, et les constantes $0$ et $1$, on ajoute la distributivité pour obtenir les **anneaux** ; un **corps** exige en plus que tout élément non nul ait un inverse pour la multiplication. Un corps est **algébriquement clos** si tout polynôme non constant y a une racine : c'est, pour chaque degré $n ≥ 1$, un axiome de plus, donc une infinité d'axiomes (la clôture algébrique n'est pas exprimable par un seul énoncé)." },
          ],
        },
        {
          b: "structure",
          structure: S3,
          titre: "S₃, le plus petit groupe non commutatif",
          legende: "Les six permutations de trois objets : l'identité, deux rotations (r, r2) et trois symétries (s, sr, sr2). Le produit $m(x, y)$ est la composée « d'abord y, puis x ».",
        },
        {
          b: "evaluateur-po",
          structure: S3,
          formules: ["∀x∀y∀z m(m(x, y), z) = m(x, m(y, z))", "∀x∀y m(x, y) = m(y, x)", "∃x∃y m(x, y) ≠ m(y, x)", "∃x(x ≠ e ∧ m(x, x) = e)"],
          legende: "S₃ est un groupe, non commutatif (la deuxième formule est fausse, la troisième vraie), avec des éléments d'ordre 2 (les symétries).",
        },
        {
          b: "p",
          t: "Il y a donc des énoncés que la théorie des groupes ne tranche pas, comme la commutativité : Z/3Z la vérifie, S₃ la falsifie. On dit que la commutativité est **indépendante** des axiomes de groupe (voir plus loin). Le nombre de groupes d'un ordre donné, à isomorphisme près, vaut 1, 1, 1, 2, 1, 2, 1, 5 pour les ordres 1 à 8 ; en ordre 4, on a Z/4Z et le groupe de Klein ; en ordre 6, Z/6Z et S₃.",
        },
        {
          b: "rem",
          t: "Le choix de la signature a des conséquences. Si l'on présente les groupes dans la seule signature {$m$}, avec les axiomes « il existe un neutre » et « tout élément a un inverse » écrits par des ∃, les sous-structures de (ℤ, +) comprennent (ℕ, +), qui n'est pas un groupe. Avec la signature {$m$, $e$, $inv$}, les sous-structures sont exactement les sous-groupes : la théorie est alors **universelle** (ses axiomes n'ont que des $∀$) et ses sous-structures sont des modèles.",
        },
      ],
    },
    {
      id: "peano",
      titre: "L'arithmétique de Peano",
      blocs: [
        {
          b: "p",
          t: "Peano (1889), reprenant Dedekind (1888), a axiomatisé les entiers naturels ; leurs axiomes d'origine sont du **second ordre** (la récurrence y porte sur toutes les parties de ℕ). Sous sa forme du premier ordre, celle des logiciens du XXᵉ siècle, la signature compte la constante $0$, la fonction unaire $s$ (« successeur ») et les deux opérations binaires + et ×. L'idée est de ne retenir que des propriétés exprimées par des énoncés du premier ordre.",
        },
        {
          b: "histoire",
          titre: "l'arithmétique comme modèle de certitude",
          t: "Dedekind (*Continuité et nombres irrationnels*, 1872 ; *Que sont et que doivent être les nombres ?*, 1888), Frege (*Les fondements de l'arithmétique*, 1884) et Peano (*Arithmetices principia*, 1889) font de l'arithmétique le nouveau paradigme de la rigueur, à la place de la géométrie d'Euclide. Contrairement à la géométrie, qui a éclaté en plusieurs théories également cohérentes, l'arithmétique n'a vu surgir aucune concurrente qui supplante l'arithmétique ordinaire : les modèles non standard de PA ci-dessous sont des modèles d'une même théorie, non des arithmétiques rivales.",
        },
        {
          b: "def",
          titre: "les axiomes de base",
          t: [
            "Le successeur : $∀x s(x) ≠ 0$ (0 n'est le successeur de rien) et $∀x∀y(s(x) = s(y) → x = y)$ (le successeur est injectif).",
            "L'addition : $∀x x + 0 = x$ et $∀x∀y x + s(y) = s(x + y)$.",
            "La multiplication : $∀x x × 0 = 0$ et $∀x∀y x × s(y) = x × y + x$.",
          ],
        },
        {
          b: "def",
          titre: "le schéma de récurrence",
          t: [
            "Pour **chaque** formule φ(x, z₁, …, zₖ) du langage, on a l'axiome : $(φ(0) ∧ ∀x(φ(x) → φ(s(x)))) → ∀x φ(x)$, quantifié universellement sur les paramètres z. C'est un **schéma d'axiomes** : une infinité d'énoncés, un par formule.",
            "L'**arithmétique de Peano du premier ordre** (PA) est la théorie formée des six axiomes de base et du schéma de récurrence.",
          ],
        },
        {
          b: "piege",
          titre: "un schéma, pas un axiome",
          t: "La récurrence de PA n'est pas un **seul** énoncé. Au premier ordre, on ne peut pas dire « pour toute propriété P » : on ne peut dire que « pour toute propriété **exprimable** par une formule ». Cette différence est lourde de conséquences : la version « pour toute partie » est du second ordre. Elle rend PA **non finiment axiomatisable** (Ryll-Nardzewski, 1952).",
        },
        {
          b: "ex",
          titre: "2 + 2 = 4, par les axiomes de base",
          t: "Écrivons 2 comme $s(s(0))$ et 4 comme $s(s(s(s(0))))$. L'axiome $x + s(y) = s(x + y)$ donne, avec $x = s(s(0))$ et $y = s(0)$ : $s(s(0)) + s(s(0)) = s(s(s(0)) + s(0))$. Encore une fois, avec $y = 0$ : $s(s(0)) + s(0) = s(s(s(0)) + 0)$, et $s(s(0)) + 0 = s(s(0))$ par $x + 0 = x$, donc $s(s(0)) + s(0) = s(s(s(0)))$. En remontant : $s(s(0)) + s(s(0)) = s(s(s(s(0))))$. On n'a employé **aucune** récurrence.",
        },
        {
          b: "formule",
          f: "(0 + 0 = 0 ∧ ∀x(0 + x = x → 0 + s(x) = s(x))) → ∀x 0 + x = x",
          legende: "Une instance du schéma de récurrence, pour φ(x) = $0 + x = x$. Le premier terme se démontre par $x + 0 = x$, le second par $x + s(y) = s(x + y)$ : $0 + s(x) = s(0 + x)$, qui vaut $s(x)$ grâce à l'hypothèse $0 + x = x$. On conclut $∀x 0 + x = x$ : un énoncé que les axiomes de base seuls ne démontrent pas.",
        },
        {
          b: "rem",
          t: "Certains auteurs écrivent (∀x, y) pour ∀x∀y : un seul quantificateur porte alors sur plusieurs variables. Ni cette écriture ni la lettre choisie ne changent les axiomes. Autre signature possible : au lieu de définir $x ≤ y$ par $∃z x + z = y$, on prend $<$ comme symbole de base et on lui donne deux axiomes, $∀x ¬(x < 0)$ (aucun entier n'est plus petit que 0) et $∀x∀y(x < s(y) ↔ (x < y ∨ x = y))$ (les entiers plus petits que le successeur de $y$ sont ceux plus petits que $y$, plus $y$ lui-même). Ces deux axiomes décrivent complètement $<$ sur les entiers standard.",
        },
        {
          b: "rem",
          t: "L'arithmétique de **Robinson** (Q) garde les six axiomes de base et remplace le schéma par l'unique axiome $∀x(x ≠ 0 → ∃y x = s(y))$. Elle est finiment axiomatisable, assez forte pour que les théorèmes d'incomplétude s'y appliquent, mais trop faible pour démontrer, par exemple, que l'addition est commutative. L'**arithmétique de Presburger** (1929), qui ne garde que l'addition, est au contraire complète et décidable (la preuve passe par l'élimination des quantificateurs dans un langage enrichi de ≤ et des congruences).",
        },
        {
          b: "h",
          t: "Les modèles non standard",
        },
        {
          b: "p",
          t: "La **structure standard** est (ℕ, 0, s, +, ×). C'est un modèle de PA. Mais ce n'est pas le seul, même à isomorphisme près, et c'est une conséquence de la compacité.",
        },
        {
          b: "thm",
          nom: "existence de modèles non standard",
          t: "Il existe un modèle de PA qui n'est pas isomorphe à ℕ : il a un élément « infini », plus grand que tous les $0$, $s(0)$, $s(s(0))$, …",
          preuve: "Ajoutons à la signature une constante nouvelle c, et considérons PA ∪ {c ≠ 0, c ≠ s(0), c ≠ s(s(0)), …}, c'est-à-dire PA plus, pour chaque entier n, l'énoncé « c est différent du n-ième successeur de 0 ». Toute partie **finie** de cet ensemble a un modèle : ℕ, où l'on interprète c par un entier plus grand que tous les n cités. Par la compacité, l'ensemble tout entier a un modèle M. Dans M, l'élément c n'est le n-ième successeur de 0 pour aucun n. Or un isomorphisme avec ℕ respecterait 0 et s, et enverrait donc c sur un entier, qui est un n-ième successeur de 0 : M n'est pas isomorphe à ℕ.",
        },
        {
          b: "p",
          t: "Voici ce qu'on sait de ces modèles. Un modèle non standard dénombrable de PA a pour type d'ordre ℕ suivi d'un nombre de copies de ℤ rangées comme ℚ (le type ℕ + ℤ·ℚ). Il commence par une copie de ℕ (les « entiers standard »), puis vient une profusion d'éléments « infinis ». Ils satisfont tous les axiomes de PA, mais pas exactement les mêmes énoncés que ℕ : tout énoncé vrai dans ℕ n'y est pas forcément vrai (par exemple l'énoncé de Gödel de PA, ou « PA est cohérente »). Tennenbaum (1959) a montré qu'aucun modèle non standard dénombrable n'a une addition ou une multiplication **calculable**. Et par Löwenheim-Skolem, PA a des modèles de **toute cardinalité** infinie.",
        },
        {
          b: "rem",
          t: "L'ensemble des énoncés vrais dans ℕ, Th(ℕ), est une théorie **complète** ; mais elle n'est pas axiomatisable de façon récursive, et PA, qui l'est, n'est pas complète (Gödel, 1931). Le second ordre, avec la récurrence pour **toute** partie, caractérise ℕ à isomorphisme près (Dedekind), au prix de la complétude et de la compacité (voir la logique du second ordre).",
        },
        {
          b: "rem",
          t: "Lecture épistémologique du premier théorème d'incomplétude : un système assez riche et cohérent ne démontre pas sa propre cohérence (second théorème), de sorte que l'arithmétique ne peut se garantir elle-même contre l'apparition future d'une contradiction. On invoque cet argument dans la crise des fondements pour souligner la faillibilité des mathématiques. Les énoncés sont précis : le premier théorème vaut pour toute théorie **cohérente, récursivement axiomatisable, qui contient un fragment d'arithmétique** (par exemple Q) ; « vrai » y veut dire « vrai dans le modèle standard » ; l'arithmétique de Presburger, sans multiplication, est complète. Ce qui échoue n'est donc pas la complétude seule, ni la cohérence seule, mais la conjonction complétude, cohérence, axiomatisation effective et arithmétique : on ne peut les avoir toutes à la fois.",
        },
      ],
    },
    {
      id: "completude",
      titre: "Théories complètes et catégoriques",
      blocs: [
        {
          b: "def",
          titre: "théorie complète",
          t: [
            "Une théorie cohérente T est **complète** quand, pour **tout** énoncé φ du langage, T démontre φ ou T démontre ¬φ. Rien n'y est laissé indéterminé. De façon équivalente : tous ses modèles sont élémentairement équivalents.",
            "Les théories de structures sont complètes : Th(M) l'est toujours. Les théories à vocation « générale » ne le sont presque jamais : la théorie des groupes n'est pas complète (commutativité), ni celle des ordres (totalité).",
          ],
        },
        {
          b: "piege",
          titre: "complète, complétude : deux sens",
          t: "Quand on dit qu'une **théorie** est complète, c'est qu'elle tranche tous les énoncés. Quand on parle de la **complétude de Gödel**, on parle de la **logique** : tout énoncé valide est démontrable. Les deux ne se contredisent pas : le premier théorème d'incomplétude dit que PA (si elle est cohérente) est incomplète au premier sens, tandis que la logique du premier ordre est complète au second.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Théorie des ensembles infinis", t: "Signature : seulement $=$. Axiomes : λₙ pour tout n. Complète : tous ses modèles sont infinis, et aucun énoncé du langage de l'égalité ne distingue deux infinis." },
            { titre: "DLO sans extrémités", t: "Complète. C'est une conséquence du théorème de Cantor, par le test de Łoś-Vaught (plus bas)." },
            { titre: "Corps algébriquement clos de caractéristique fixée", t: "Complète (Tarski). Avec la caractéristique non fixée, elle ne l'est pas : « 1 + 1 = 0 » est indécidée." },
            { titre: "Peano, ZFC, groupes", t: "Incomplètes : Gödel pour les deux premières (si cohérentes), un contre-exemple direct pour les groupes." },
          ],
        },
        {
          b: "p",
          t: "Deux sortes d'incomplétude se mêlent souvent. Elle peut venir d'un **manque d'axiomes** : la théorie des groupes ne dit pas si le groupe est commutatif, celle des anneaux ou des corps ne fixe pas la caractéristique, celle des corps algébriquement clos, sans caractéristique fixée, laisse « 1 + 1 = 0 » indécidé ; en ajoutant des axiomes, on la complète. Ou bien elle est du type de **Gödel** : PA, ZF, ZFC et toute théorie cohérente, récursivement axiomatisable et assez riche restent incomplètes, quelque axiome qu'on y ajoute tant qu'elles demeurent effectives. Parmi les théories complètes : l'arithmétique de Presburger, les corps réels clos (Tarski), les corps algébriquement clos de caractéristique fixée (ACF₀, ACF_p) et les ordres denses sans extrémités.",
        },
        {
          b: "thm",
          nom: "complète et axiomatisée effectivement, donc décidable",
          t: "Si une théorie cohérente et complète a un ensemble d'axiomes qu'on peut énumérer par un algorithme, il existe un algorithme qui décide si un énoncé en est un théorème.",
          preuve: "On énumère les démonstrations à partir des axiomes. Pour tout énoncé φ, comme la théorie est complète, φ ou ¬φ finit par apparaître comme théorème ; on s'arrête, et l'on répond « oui » dans le premier cas, « non » dans le second.",
        },
        {
          b: "h",
          t: "La catégoricité",
        },
        {
          b: "def",
          titre: "théorie catégorique",
          t: "Une théorie est **catégorique** quand tous ses modèles sont isomorphes ; elle est **κ-catégorique** (κ un cardinal) quand tous ses modèles de cardinalité κ sont isomorphes. Une théorie catégorique caractérise donc sa structure à isomorphisme près.",
        },
        {
          b: "ex",
          t: "La théorie de l'ordre dense total sans extrémités est ℵ₀-catégorique (Cantor). Les théories des **structures finies** sont catégoriques : l'énoncé « il y a exactement n éléments, et voici la table de chacune des relations » n'a pour modèle que (à isomorphisme près) cette structure. La théorie des ensembles infinis est κ-catégorique pour tout cardinal infini κ.",
        },
        {
          b: "thm",
          nom: "pas de catégoricité absolue pour l'infini au premier ordre",
          t: "Si une théorie du premier ordre, dans un langage dénombrable, a un modèle infini, alors elle a des modèles de **toute cardinalité infinie** : elle ne peut donc pas être catégorique.",
          preuve: "C'est le théorème de **Löwenheim-Skolem** (voir le chapitre qui lui est consacré dans la métathéorie). La version descendante donne un modèle dénombrable, la version ascendante des modèles de toute cardinalité plus grande. Deux modèles de cardinalités différentes ne sont jamais isomorphes.",
        },
        {
          b: "p",
          t: "Cela explique l'échec de la catégoricité de PA : le premier ordre ne peut pas caractériser ℕ à isomorphisme près (modèles non standard), ni (ℝ, <, +, ×) (il y a des modèles dénombrables élémentairement équivalents). Ce que le premier ordre perd en expressivité, il le gagne en complétude et en compacité ; le second ordre fait l'inverse.",
        },
        {
          b: "thm",
          nom: "test de Łoś-Vaught",
          t: "Soit T une théorie cohérente, dans un langage dénombrable, sans modèle fini, et κ-catégorique pour un cardinal infini κ. Alors T est complète.",
          preuve: "Supposons T incomplète : il existe un énoncé φ tel que T ∪ {φ} et T ∪ {¬φ} sont cohérentes. Ni l'une ni l'autre n'a de modèle fini (T n'en a pas), donc elles ont des modèles infinis ; par Löwenheim-Skolem, elles ont chacune un modèle de cardinalité κ. Ces deux modèles de T ont la même cardinalité mais ne satisfont pas les mêmes énoncés (φ pour l'un, ¬φ pour l'autre) : ils ne sont pas isomorphes, ce qui contredit la κ-catégoricité.",
        },
        {
          b: "p",
          t: "Ce test donne la complétude de DLO sans extrémités (ℵ₀-catégorique), de la théorie des ensembles infinis (κ-catégorique pour tout κ), de la théorie des espaces vectoriels non triviaux sur ℚ (catégorique en toute cardinalité non dénombrable), et de la théorie des corps algébriquement clos de caractéristique donnée. Morley (1965) a montré qu'une théorie d'un langage dénombrable catégorique pour **un** cardinal non dénombrable l'est pour **tous**. DLO, elle, n'est catégorique en aucun cardinal non dénombrable.",
        },
      ],
    },
    {
      id: "independance",
      titre: "L'indépendance par un modèle",
      blocs: [
        {
          b: "def",
          titre: "énoncé indépendant",
          t: "Un énoncé φ est **indépendant** d'une théorie T quand T ne démontre ni φ ni ¬φ. Par complétude de Gödel, c'est équivalent à : T ∪ {φ} et T ∪ {¬φ} ont **chacune un modèle**.",
        },
        {
          b: "p",
          t: "La méthode est donc d'**exhiber deux modèles** de T, l'un où φ est vrai, l'autre où φ est faux. Le second est un contre-modèle de la conséquence « T ⊨ φ », le premier un contre-modèle de « T ⊨ ¬φ ». C'est la technique, très ancienne, que la sémantique rend rigoureuse : on prouve une **non-démontrabilité** (un fait négatif sur toutes les preuves possibles) en construisant des objets.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La totalité, parmi les ordres partiels stricts", t: "Modèle où elle est vraie : la chaîne $a < b$. Modèle où elle est fausse : deux éléments incomparables, sans aucune relation." },
            { titre: "La densité, parmi les ordres totaux stricts", t: "Vraie dans (ℚ, <) ; fausse dans la chaîne $a < b$, où il n'y a rien entre $a$ et $b$." },
            { titre: "La transitivité, parmi l'irréflexivité et l'asymétrie", t: "Fausse dans le cycle $a < b$, $b < c$, $c < a$ (irréflexif et asymétrique, mais pas transitif) ; vraie dans toute chaîne. La transitivité n'est donc pas une conséquence de l'irréflexivité et de l'asymétrie." },
            { titre: "La commutativité, parmi les groupes", t: "Vraie dans Z/3Z, fausse dans S₃." },
            { titre: "L'injectivité du successeur et $s(x) ≠ 0$", t: "L'injectivité n'entraîne pas $s(x) ≠ 0$ (le modèle à deux éléments où $s$ échange 0 et 1) ; $s(x) ≠ 0$ n'entraîne pas l'injectivité (le modèle à deux éléments avec $s(0) = 1$ et $s(1) = 1$)." },
          ],
        },
        {
          b: "histoire",
          titre: "le cinquième postulat",
          t: "Pendant plus de deux mille ans, on a cherché à démontrer le postulat des parallèles d'Euclide à partir des autres. Bolyai et Lobachevski (vers 1830) ont construit des géométries où il est faux ; Beltrami (1868), Klein et Poincaré en ont donné des **modèles** à l'intérieur de la géométrie euclidienne. Le postulat est donc **indépendant** des autres axiomes (Hilbert, 1899, en a donné un système d'axiomes complet, où cette indépendance se démontre précisément). Même méthode au XXᵉ siècle : l'axiome du choix est indépendant de ZF, et l'hypothèse du continu de ZFC. Gödel (1938) montre que l'un et l'autre sont cohérents avec la théorie des ensembles (par l'univers constructible) ; Cohen (1963) montre la cohérence de leur négation, par la méthode du « forcing ».",
        },
        {
          b: "p",
          t: "Le postulat dont il est question est la cinquième des **cinq demandes** d'Euclide : (1) mener une droite d'un point à un autre ; (2) prolonger continûment une droite finie ; (3) décrire un cercle de centre et de rayon quelconques ; (4) tous les angles droits sont égaux ; (5) si une droite qui en coupe deux autres fait des angles intérieurs du même côté dont la somme est inférieure à deux droits, ces deux droites, prolongées, se rencontrent de ce côté. Sous la forme que lui a donnée Playfair (1795), équivalente en présence des autres axiomes : par un point extérieur à une droite, il passe **une seule** parallèle à cette droite.",
        },
        {
          b: "p",
          t: "Renoncer à la cinquième demande sans toucher aux autres donne deux familles de géométries. En géométrie **hyperbolique**, il passe plusieurs parallèles par un point, et la somme des angles d'un triangle est inférieure à deux droits. En géométrie **elliptique**, il n'en passe aucune, et cette somme est supérieure à deux droits. Dans les deux cas l'espace est courbe, et la somme n'est plus égale à deux droits. Hobbes (*Léviathan*, 1651) tenait la géométrie pour la seule science que Dieu ait donnée aux hommes : la découverte des géométries non euclidiennes ruine l'idée d'une géométrie unique et nécessaire.",
        },
        {
          b: "rem",
          t: "Les attributions varient selon les historiens. Gauss, qui avait vu la possibilité d'une géométrie sans le cinquième postulat, n'a rien publié ; Bolyai a publié en 1832 et Lobatchevski en 1829-1830. Des exposés plus anciens citent d'autres dates (1816 pour Gauss, 1823 pour Bolyai, 1826 pour Lobatchevski), qui sont celles de leurs premières recherches ou communications, et non celles des publications.",
        },
        {
          b: "rem",
          t: "L'indépendance de l'**induction** par rapport aux six axiomes de base de PA se voit sur un modèle qui contient une copie de ℕ et un élément $a$ avec $s(a) = a$ : les axiomes de successeur, d'addition et de multiplication peuvent être complétés pour que ce soit un modèle ; $∀x s(x) ≠ x$ y est faux, alors qu'elle est démontrable dans PA (par une récurrence) : c'est une conséquence de l'induction, non des axiomes de base. Un tel exemple ne se construit pas dans les structures finies (un successeur injectif sur un ensemble fini est surjectif) : les modèles de l'arithmétique sont infinis.",
        },
      ],
    },
    {
      id: "definissabilite",
      titre: "Définir dans une structure",
      blocs: [
        {
          b: "def",
          titre: "relation définissable",
          t: "Soit M une structure et φ(x₁, …, xₙ) une formule dont les variables libres sont parmi x₁, …, xₙ. La relation **définie** par φ dans M est l'ensemble des n-uplets (a₁, …, aₙ) d'éléments de M tels que M satisfait φ[a₁, …, aₙ]. Une relation est **définissable** quand une formule la définit ; **sans paramètres** si φ n'emploie que les symboles de la signature, **avec paramètres** si elle peut aussi nommer certains éléments de M.",
        },
        {
          b: "ex",
          titre: "dans (ℕ, <)",
          t: "L'élément 0 est défini par $¬∃y y < x$ (rien en dessous). La relation « y est le successeur de x » est définie par $x < y ∧ ¬∃z(x < z ∧ z < y)$. Chaque entier n est alors définissable, en n + 1 étapes : 0, puis son successeur, etc. Quand tous les éléments d'une structure sont définissables sans paramètres, elle n'a d'autre automorphisme que l'identité (on dit qu'elle est **rigide**) : c'est le cas de (ℕ, <).",
        },
        {
          b: "ex",
          titre: "dans (ℕ, +)",
          t: "L'ordre est défini par $x ≤ y$ ⟺ $∃z x + z = y$ (le signe ⟺ est le « si et seulement si » du métalangage). L'élément 0 par $∀y x + y = y$. L'élément 1 par $x ≠ 0 ∧ ∀y(y ≠ 0 → ∃z y = x + z)$ : c'est le plus petit élément non nul. La multiplication, elle, n'est **pas** définissable dans (ℕ, +) (l'arithmétique de Presburger, complète et décidable, n'a pas la force de PA).",
        },
        {
          b: "ex",
          titre: "dans (ℝ, +, ×)",
          t: "L'ordre est défini sans paramètres : $x ≤ y$ ⟺ $∃z x + z × z = y$ (un réel est positif si et seulement si c'est un carré). Les constantes 0 et 1 le sont aussi. En revanche, ni ℚ ni ℤ ne sont des ensembles définissables dans (ℝ, +, ×) : d'après Tarski, les parties de ℝ définissables sont des réunions **finies** de points et d'intervalles. (Dans (ℚ, +, ×), au contraire, ℤ est définissable : Julia Robinson, 1949.)",
        },
        {
          b: "evaluateur-po",
          structure: { domaine: ["0", "1", "2", "3"] },
          formules: ["∀y(0 < y ∨ 0 = y)", "∃y y < 0", "∃y∀x(x < y ∨ x = y)"],
          legende: "L'ordre usuel sur {0, 1, 2, 3} (les signes < se lisent sur les nombres). 0 est le plus petit élément : la première formule est vraie ; aucun élément n'est en dessous de lui : la deuxième est fausse ; 3 est le plus grand : la troisième est vraie.",
        },
        {
          b: "h",
          t: "Montrer qu'une relation n'est pas définissable",
        },
        {
          b: "thm",
          nom: "invariance par automorphisme",
          t: "Soit M une structure et h un **automorphisme** de M (un isomorphisme de M sur M). Si une relation est définissable **sans paramètres**, alors elle est préservée par h : h envoie la relation sur elle-même.",
          preuve: "Si φ définit R sans paramètres, M satisfait φ[a₁, …, aₙ] si et seulement si M satisfait φ[h(a₁), …, h(aₙ)], d'après la préservation des énoncés par isomorphisme (voir plus haut). Donc (a₁, …, aₙ) est dans R si et seulement si (h(a₁), …, h(aₙ)) y est.",
        },
        {
          b: "cartes",
          items: [
            { titre: "0 dans (ℚ, <)", t: "Non définissable sans paramètres : la translation x ↦ x + 1 est un automorphisme qui envoie 0 sur 1. De même, les seules parties de ℚ définissables sans paramètres sont ∅ et ℚ." },
            { titre: "1 dans (ℤ, +, 0)", t: "Non définissable : l'application x ↦ −x est un automorphisme qui envoie 1 sur −1. Les entiers pairs, eux, le sont : $∃y x = y + y$." },
            { titre: "Les positifs dans (ℤ, +, 0)", t: "Non définissable pour la même raison (x ↦ −x échange positifs et négatifs). Dans (ℤ, +, ×) ou (ℤ, <), ils le sont." },
          ],
        },
        {
          b: "rem",
          t: "On dit aussi qu'une propriété **caractérise** un objet, ou une classe d'objets, quand elle appartient à lui seul, ou à elle seule. Être rouge ne caractérise pas les voitures. Dans le plan, être à distance $R$ d'un point fixe caractérise les cercles de rayon $R$ ; avoir un périmètre égal à 2πR ne les caractérise pas, puisqu'un carré de côté πR/2 a le même périmètre. Il faut donc préciser aussi le domaine d'objets dont on parle. Certains auteurs disent « propriété intrinsèque » ; mais ce mot a un autre sens en métaphysique contemporaine (propriété qu'un objet a indépendamment de ses relations aux autres) : on ne confondra pas les deux.",
        },
        {
          b: "rem",
          t: "Une formule $P(x)$ définit la collection de tous les objets qui la satisfont. Quand cette collection forme un ensemble (c'est ce que visent les axiomes de séparation ou de compréhension), on dit que $P$ est **collectivisante** (terme de Bourbaki). Cela n'est pas toujours possible : la formule $¬(x ∈ x)$ ne l'est pas (voir le chapitre « Les paradoxes des ensembles »). Certains manuels emploient le mot pour « collection non vide », usage plus étroit.",
        },
        {
          b: "p",
          t: "Il y a un pont naturel entre indépendance et définissabilité : la **méthode de Padoa** (1900). Pour montrer qu'un symbole R n'est pas définissable à partir des autres dans une théorie T, on exhibe deux modèles de T qui ont **la même structure pour tous les autres symboles** mais interprètent R différemment. Le théorème de Beth (1953) en donne la réciproque : si R est « implicitement » définie, au sens où ses interprétations dans les modèles de T sont déterminées par celles des autres symboles, elle est explicitement définissable.",
        },
        {
          b: "retenir",
          t: [
            "Une théorie est un ensemble d'énoncés fermé par conséquence ; un modèle en est une structure où les axiomes sont vrais. Cohérent = a un modèle.",
            "Pour montrer l'indépendance d'un énoncé, exhiber deux modèles qui se séparent dessus ; pour le montrer démontrable, le démontrer.",
            "Schéma de récurrence de PA : un axiome par formule, non un axiome unique ; il y a des modèles non standard (compacité).",
            "Complète (tranche tout) ≠ complétude de Gödel (la logique). Catégorique (un seul modèle à isomorphisme près) est impossible pour l'infini au premier ordre (Löwenheim-Skolem) ; ℵ₀-catégorique + sans modèle fini donne la complétude (Łoś-Vaught).",
            "Une relation définissable sans paramètres est invariante par automorphisme : c'est la méthode pour montrer qu'une relation n'est pas définissable.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "t1",
      niveau: 1,
      notions: ["modele-theorie", "theorie"],
      type: "qcm",
      question: "Qu'est-ce qu'un modèle d'un ensemble d'axiomes ?",
      options: [
        { t: "Une structure dans laquelle tous les axiomes sont vrais.", juste: true, pourquoi: "C'est la définition : on interprète les symboles et l'on vérifie que chaque axiome est vrai." },
        { t: "Une démonstration des axiomes.", pourquoi: "Un modèle est une structure (un objet sémantique), pas une preuve." },
        { t: "Un axiome particulièrement représentatif.", pourquoi: "Un modèle n'est pas un axiome : c'est ce qui les rend vrais." },
      ],
    },
    {
      id: "t2",
      niveau: 1,
      notions: ["modele-theorie"],
      type: "vraifaux",
      affirmation: "Une même théorie peut avoir des modèles de tailles différentes.",
      juste: true,
      pourquoi: "Les ordres totaux ont des modèles à 2, 3, 4… éléments, et des infinis. Seules des théories très particulières (celles qui fixent le nombre d'éléments) n'ont que des modèles de la même taille.",
    },
    {
      id: "t3",
      niveau: 1,
      notions: ["ordres", "modele-theorie"],
      type: "modele",
      structure: CHAINE3,
      formule: "∀x∀y∀z(x < y ∧ y < z → x < z)",
    },
    {
      id: "t4",
      niveau: 1,
      notions: ["egalite"],
      type: "formaliser",
      phrase: "Il y a au moins deux éléments.",
      dictionnaire: {},
      attendue: "∃x∃y x ≠ y",
    },
    {
      id: "t5",
      niveau: 1,
      notions: ["coherence"],
      type: "vraifaux",
      affirmation: "Une théorie qui a un modèle est cohérente.",
      juste: true,
      pourquoi: "Dans un modèle, tous les axiomes sont vrais, donc aucune contradiction n'en est démontrable (correction). La réciproque est la complétude de Gödel.",
    },
    {
      id: "t52",
      niveau: 1,
      notions: ["ensembles"],
      type: "qcm",
      question: "Quel est le seul symbole de prédicat (hors égalité) du langage de la théorie des ensembles ?",
      options: [
        { t: "$∈$, « est élément de ».", juste: true, pourquoi: "Tout le reste (inclusion, couple, entier) s'en déduit par abréviation ou par codage." },
        { t: "$⊆$, « est inclus dans ».", pourquoi: "L'inclusion n'est pas primitive : $x ⊆ y$ abrège $∀z(z ∈ x → z ∈ y)$." },
        { t: "$∅$, « l'ensemble vide ».", pourquoi: "L'ensemble vide n'est pas un symbole du langage : son existence est affirmée par un axiome, $∃x∀y ¬(y ∈ x)$." },
      ],
    },
    {
      id: "t6",
      niveau: 2,
      notions: ["groupes"],
      type: "nombre",
      question: "Combien y a-t-il de groupes d'ordre 4, à isomorphisme près ?",
      reponse: 2,
      pourquoi: "Z/4Z (cyclique) et le groupe de Klein Z/2Z × Z/2Z, où tout élément est son propre inverse.",
    },
    {
      id: "t7",
      niveau: 2,
      notions: ["groupes", "modele-theorie"],
      type: "modele",
      structure: Z3,
      formule: "∀x∀y m(x, y) = m(y, x)",
    },
    {
      id: "t8",
      niveau: 2,
      notions: ["groupes"],
      type: "modele",
      structure: Z3,
      formule: "∃x(x ≠ e ∧ m(x, x) = e)",
    },
    {
      id: "t9",
      niveau: 2,
      notions: ["ordres"],
      type: "qcm",
      question: "Lequel de ces ordres est total, dense et sans extrémités ?",
      options: [
        { t: "(ℚ, <)", juste: true, pourquoi: "Entre deux rationnels, il y a un rationnel (leur moyenne) ; il n'y a ni plus grand ni plus petit rationnel." },
        { t: "(ℤ, <)", pourquoi: "Total et sans extrémités, mais non dense : rien entre 3 et 4." },
        { t: "(ℚ ∩ [0, 1], <)", pourquoi: "Total et dense, mais il a un plus petit élément (0) et un plus grand (1)." },
      ],
    },
    {
      id: "t10",
      niveau: 2,
      notions: ["egalite"],
      type: "formaliser",
      phrase: "Il y a exactement deux éléments.",
      dictionnaire: {},
      attendue: "∃x∃y(x ≠ y ∧ ∀z(z = x ∨ z = y))",
    },
    {
      id: "t11",
      niveau: 2,
      notions: ["ordres"],
      type: "formaliser",
      phrase: "L'ordre est dense : entre deux éléments distincts x < y, il y en a un troisième.",
      dictionnaire: { "<": "x est strictement avant y" },
      attendue: "∀x∀y(x < y → ∃z(x < z ∧ z < y))",
    },
    {
      id: "t12",
      niveau: 2,
      notions: ["ordres"],
      type: "formaliser",
      phrase: "Il n'y a pas de plus petit élément.",
      dictionnaire: { "<": "x est strictement avant y" },
      attendue: "∀x∃y(y < x)",
    },
    {
      id: "t13",
      niveau: 2,
      notions: ["peano", "theorie"],
      type: "vraifaux",
      affirmation: "L'axiome de récurrence de l'arithmétique de Peano du premier ordre est un seul énoncé.",
      juste: false,
      pourquoi: "C'est un schéma d'axiomes : un énoncé pour chaque formule du langage. On ne peut pas dire « pour toute propriété » au premier ordre, seulement « pour toute propriété exprimée par une formule ».",
    },
    {
      id: "t14",
      niveau: 2,
      notions: ["peano"],
      type: "qcm",
      question: "Lequel de ces énoncés est un axiome de base de l'arithmétique de Peano ?",
      options: [
        { t: "∀x∀y(s(x) = s(y) → x = y)", juste: true, pourquoi: "Le successeur est injectif : c'est l'un des axiomes." },
        { t: "∀x∀y x + y = y + x", pourquoi: "La commutativité de l'addition n'est pas un axiome : elle se démontre par récurrence." },
        { t: "∃x s(x) = 0", pourquoi: "C'est le contraire d'un axiome : 0 n'est le successeur de rien, ∀x s(x) ≠ 0." },
      ],
    },
    {
      id: "t15",
      niveau: 2,
      notions: ["isomorphisme"],
      type: "vraifaux",
      affirmation: "Deux structures isomorphes satisfont exactement les mêmes énoncés du premier ordre.",
      juste: true,
      pourquoi: "Un isomorphisme est une bijection qui respecte toute la signature ; par récurrence sur les formules, il préserve la vérité de toute formule (donc de tout énoncé).",
    },
    {
      id: "t46",
      niveau: 2,
      notions: ["egalite"],
      type: "formaliser",
      phrase: "Il y a au plus deux éléments.",
      dictionnaire: {},
      attendue: "∀x∀y∀z(x = y ∨ x = z ∨ y = z)",
    },
    {
      id: "t53",
      niveau: 2,
      notions: ["ensembles"],
      type: "qcm",
      question: "Si $x$ = {{1, 2}, {3}, {4, 5}}, quel est l'ensemble $u$ que l'axiome d'union associe à $x$ ?",
      options: [
        { t: "{1, 2, 3, 4, 5}", juste: true, pourquoi: "$z ∈ u$ si et seulement s'il y a un élément $y$ de $x$ tel que $z ∈ y$ : on rassemble les éléments des éléments de $x$." },
        { t: "{{1, 2}, {3}, {4, 5}}", pourquoi: "C'est $x$ lui-même, non son union : l'union descend d'un cran." },
        { t: "{1, 2, 3}", pourquoi: "On ne garde pas seulement les premiers éléments : l'union rassemble tous les éléments de tous les éléments de $x$." },
      ],
    },
    {
      id: "t54",
      niveau: 2,
      notions: ["ensembles", "theorie"],
      type: "vraifaux",
      affirmation: "La liste d'axiomes de Zermelo de 1908 ne comprenait pas l'axiome du choix, ajouté plus tard pour obtenir ZFC.",
      juste: false,
      pourquoi: "La liste de 1908 comprenait le choix. C'est la convention moderne qui appelle Z cette liste sans le choix (ZC désigne la liste de 1908) ; le schéma de remplacement, lui, a été ajouté en 1922 par Fraenkel et Skolem pour obtenir ZF.",
    },
    {
      id: "t56",
      niveau: 2,
      notions: ["arbre"],
      type: "qcm",
      question: "Dans le langage de l'arbre binaire, quel axiome dit que la racine n'est le fils de personne ?",
      options: [
        { t: "$∀x ¬G(x, r)$ et $∀x ¬D(x, r)$", juste: true, pourquoi: "Aucun sommet $x$ n'a $r$ pour fils gauche ni pour fils droit." },
        { t: "$∀x∀y∀z(G(x, z) ∧ G(y, z) → x = y)$", pourquoi: "C'est l'axiome « un seul parent » : un sommet ne peut avoir deux pères distincts." },
        { t: "$∀y(y ≠ r → ∃x(G(x, y) ∨ D(x, y)))$", pourquoi: "C'est l'axiome optionnel de connexité : tout sommet autre que la racine a un parent." },
      ],
    },
    {
      id: "t60",
      niveau: 2,
      notions: ["independance"],
      type: "qcm",
      question: "En géométrie hyperbolique, que peut-on dire d'un triangle ?",
      options: [
        { t: "La somme de ses angles est inférieure à deux droits, et il passe plusieurs parallèles par un point extérieur à une droite.", juste: true, pourquoi: "C'est le cas où l'on remplace le cinquième postulat par « plusieurs parallèles »." },
        { t: "La somme de ses angles est supérieure à deux droits.", pourquoi: "C'est le cas elliptique, où il ne passe aucune parallèle." },
        { t: "La somme de ses angles vaut deux droits, comme en géométrie euclidienne.", pourquoi: "Cette égalité est équivalente au cinquième postulat : on la perd quand on le remplace." },
      ],
    },
    {
      id: "t64",
      niveau: 2,
      notions: ["groupes", "modele-theorie"],
      type: "qcm",
      question: "Dans la structure ⟨ℤ, ×, 1⟩, laquelle des trois axiomes de groupe échoue ?",
      options: [
        { t: "L'existence de l'inverse : 2 n'a pas d'inverse dans ℤ.", juste: true, pourquoi: "Il faudrait $b$ avec $2 × b = 1$, soit b = 1/2, qui n'est pas entier. L'associativité et le neutre 1 sont vrais." },
        { t: "L'associativité.", pourquoi: "La multiplication des entiers est associative." },
        { t: "L'élément neutre.", pourquoi: "1 est neutre : $1 × x = x × 1 = x$ pour tout entier $x$." },
      ],
    },
    {
      id: "t65",
      niveau: 2,
      notions: ["groupes", "modele-theorie"],
      type: "vraifaux",
      affirmation: "⟨ℚ, ×, 1⟩ est un groupe.",
      juste: false,
      pourquoi: "L'inverse échoue pour 0 : aucun $b$ ne vérifie $0 × b = 1$. En revanche, ⟨ℚ∖{0}, ×, 1⟩ est un groupe.",
    },
    {
      id: "t66",
      niveau: 2,
      notions: ["groupes", "modele-theorie"],
      type: "vraifaux",
      affirmation: "⟨ℕ, +, 0⟩ est un groupe.",
      juste: false,
      pourquoi: "L'associativité et le neutre 0 sont vrais, mais l'inverse échoue : 1 n'a pas d'opposé dans ℕ.",
    },
    {
      id: "t16",
      niveau: 3,
      notions: ["ordres", "modele-theorie"],
      type: "validite",
      premisses: ["∀x∀y(R(x, y) ∨ R(y, x))"],
      conclusion: "∀x R(x, x)",
      explication: "Une relation totale est réflexive : en prenant $y$ égal à $x$, la prémisse donne $R(x, x) ∨ R(x, x)$.",
    },
    {
      id: "t17",
      niveau: 3,
      notions: ["independance", "ordres"],
      type: "contremodele",
      vraies: ["∀x ¬(x < x)", "∀x∀y∀z(x < y ∧ y < z → x < z)"],
      fausses: ["∀x∀y(x < y ∨ x = y ∨ y < x)"],
      consigne: "Construis un ordre partiel strict qui n'est pas total : tu montres que la totalité est indépendante des axiomes d'ordre partiel.",
    },
    {
      id: "t18",
      niveau: 3,
      notions: ["independance", "ordres"],
      type: "contremodele",
      vraies: ["∀x ¬(x < x)", "∀x∀y∀z(x < y ∧ y < z → x < z)", "∀x∀y(x < y ∨ x = y ∨ y < x)"],
      fausses: ["∀x∀y(x < y → ∃z(x < z ∧ z < y))"],
      consigne: "Un ordre total qui n'est pas dense : la densité est indépendante des axiomes d'ordre total.",
    },
    {
      id: "t19",
      niveau: 3,
      notions: ["independance", "ordres"],
      type: "contremodele",
      vraies: ["∀x ¬(x < x)", "∀x∀y(x < y → ¬(y < x))"],
      fausses: ["∀x∀y∀z(x < y ∧ y < z → x < z)"],
      consigne: "Cherche une relation irréflexive et asymétrique qui n'est pas transitive (trois éléments suffisent).",
    },
    {
      id: "t20",
      niveau: 3,
      notions: ["independance", "peano"],
      type: "contremodele",
      vraies: ["∀x∀y(s(x) = s(y) → x = y)"],
      fausses: ["∀x s(x) ≠ a"],
      consigne: "La constante a joue le rôle de 0. Construis une structure où $s$ est injective mais où a est le successeur de quelqu'un.",
    },
    {
      id: "t21",
      niveau: 3,
      notions: ["independance", "peano"],
      type: "contremodele",
      vraies: ["∀x s(x) ≠ a"],
      fausses: ["∀x∀y(s(x) = s(y) → x = y)"],
      consigne: "La constante a joue le rôle de 0. Construis une structure où a n'est le successeur de personne, mais où $s$ n'est pas injective.",
    },
    {
      id: "t22",
      niveau: 3,
      notions: ["coherence", "modele-theorie"],
      type: "validite",
      premisses: ["∀x Fx", "∃x ¬Fx"],
      conclusion: "∃x(Fx ∧ ¬Fx)",
      explication: "Un ensemble sans modèle (incohérent) a pour conséquence tout énoncé : ici il a même une conséquence contradictoire.",
    },
    {
      id: "t23",
      niveau: 3,
      notions: ["ordres", "egalite"],
      type: "vraifaux",
      affirmation: "Un ordre total, dense et sans extrémités peut avoir un nombre fini d'éléments.",
      juste: false,
      pourquoi: "Un ordre total fini non vide a un plus grand élément, ce qui contredit « sans extrémités ». Et le vide n'est pas une structure. Les modèles de DLO sont donc tous infinis.",
    },
    {
      id: "t24",
      niveau: 3,
      notions: ["definissabilite"],
      type: "modele",
      structure: { domaine: ["0", "1", "2", "3"] },
      formule: "¬∃y y < x",
      assignation: { x: "0" },
      consigne: "Cette formule définit le plus petit élément dans l'ordre usuel sur {0, 1, 2, 3}. Est-elle vraie quand x vaut 0 ?",
    },
    {
      id: "t25",
      niveau: 3,
      notions: ["definissabilite"],
      type: "modele",
      structure: { domaine: ["0", "1", "2", "3"] },
      formule: "¬∃y y < x",
      assignation: { x: "2" },
      consigne: "Même formule, mais x vaut 2.",
    },
    {
      id: "t26",
      niveau: 3,
      notions: ["peano"],
      type: "formaliser",
      phrase: "Deux entiers qui ont le même successeur sont égaux.",
      dictionnaire: { s: "s(x) est le successeur de x" },
      attendue: "∀x∀y(s(x) = s(y) → x = y)",
    },
    {
      id: "t27",
      niveau: 3,
      notions: ["egalite", "modele-theorie"],
      type: "validite",
      premisses: ["∃x∃y(x ≠ y ∧ ∀z(z = x ∨ z = y))"],
      conclusion: "∀x∀y∀z(x = y ∨ x = z ∨ y = z)",
      explication: "« Exactement 2 » entraîne « au plus 2 » : dans une structure à deux éléments, parmi trois éléments deux coïncident.",
    },
    {
      id: "t28",
      niveau: 3,
      notions: ["egalite"],
      type: "validite",
      premisses: ["∀x∀y∀z∀w(x = y ∨ x = z ∨ x = w ∨ y = z ∨ y = w ∨ z = w)"],
      conclusion: "∀x∀y∀z(x = y ∨ x = z ∨ y = z)",
      explication: "« Au plus 3 » n'entraîne pas « au plus 2 » : une structure à trois éléments les sépare.",
    },
    {
      id: "t29",
      niveau: 3,
      notions: ["groupes"],
      type: "nombre",
      question: "Combien y a-t-il de groupes d'ordre 6, à isomorphisme près ?",
      reponse: 2,
      pourquoi: "Le groupe cyclique Z/6Z (commutatif) et le groupe symétrique S₃ (non commutatif).",
    },
    {
      id: "t47",
      niveau: 3,
      notions: ["groupes"],
      type: "formaliser",
      phrase: "Dans ce groupe, tout élément est son propre inverse.",
      dictionnaire: { m: "m(x, y) est le produit de x et y", e: "l'élément neutre" },
      attendue: "∀x m(x, x) = e",
    },
    {
      id: "t48",
      niveau: 3,
      notions: ["completude-th", "groupes"],
      type: "vraifaux",
      affirmation: "La théorie des groupes est complète.",
      juste: false,
      pourquoi: "Elle ne tranche pas la commutativité : Z/3Z la vérifie, S₃ la falsifie. Deux modèles qui ne sont pas élémentairement équivalents prouvent qu'une théorie est incomplète.",
    },
    {
      id: "t51",
      niveau: 3,
      notions: ["egalite", "theorie"],
      type: "deduction",
      premisses: ["a = b"],
      conclusion: "b = a",
      consigne: "Démontre la symétrie de l'égalité avec les règles de l'identité : réflexivité, puis substitutivité.",
      solution: [
        ["a = b", 0, "hyp"],
        ["a = a", 0, "egalI"],
        ["b = a", 0, "egalE", 1, 2],
      ],
    },
    {
      id: "sy34",
      niveau: 3,
      notions: [
        "trois-equiv"
      ],
      type: "qcm",
      question: "Que relie le signe ≡ dans « M ≡ N » (équivalence élémentaire) ?",
      options: [
        {
          t: "Deux structures qui rendent vrais les mêmes énoncés.",
          juste: true,
          pourquoi: "Th(M) = Th(N) : ce n'est pas l'isomorphisme, qui exige une bijection respectant les symboles."
        },
        {
          t: "Deux formules qui ont la même valeur dans toute structure.",
          pourquoi: "C'est l'équivalence logique $φ ≡ ψ$, entre formules et non entre structures."
        },
        {
          t: "Deux formules identiques aux noms des variables liées près.",
          pourquoi: "C'est l'α-équivalence, notée ≡_α."
        },
        {
          t: "Deux structures isomorphes, et seulement elles.",
          pourquoi: "Des structures isomorphes sont élémentairement équivalentes, mais l'inverse est faux : (ℚ, <) et (ℝ, <) ne sont pas isomorphes."
        }
      ]
    },
    {
      id: "t55",
      niveau: 3,
      notions: ["ensembles", "definissabilite"],
      type: "vraifaux",
      affirmation: "La formule $¬(x ∈ x)$ est collectivisante : elle définit un ensemble, celui de tous les ensembles qui ne sont pas éléments d'eux-mêmes.",
      juste: false,
      pourquoi: "Si $y$ était cet ensemble, on aurait $y ∈ y$ si et seulement si $¬(y ∈ y)$ : c'est le paradoxe de Russell. Les axiomes de séparation n'autorisent que les sous-collections d'un ensemble déjà donné.",
    },
    {
      id: "t57",
      niveau: 3,
      notions: ["arbre"],
      type: "vraifaux",
      affirmation: "Une structure où un sommet a un fils gauche mais pas de fils droit viole l'un des axiomes de l'arbre binaire.",
      juste: true,
      pourquoi: "L'axiome « zéro ou deux fils », $∀x(∃y G(x, y) ↔ ∃z D(x, z))$, est faux en ce sommet : l'un des deux membres du biconditionnel est vrai, l'autre faux.",
    },
    {
      id: "t59",
      niveau: 3,
      notions: ["coherence"],
      type: "vraifaux",
      affirmation: "Une théorie est incohérente si et seulement si elle démontre $⊥$.",
      juste: true,
      pourquoi: "Si elle démontre $Q$ et $¬Q$, la règle ¬E donne $⊥$ ; si elle démontre $⊥$, l'explosion (⊥E) donne n'importe quel énoncé, donc $Q$ et $¬Q$.",
    },
    {
      id: "t61",
      niveau: 3,
      notions: ["peano", "completude-th"],
      type: "vraifaux",
      affirmation: "Le premier théorème d'incomplétude de Gödel s'applique à l'arithmétique de Presburger, qui n'a que l'addition.",
      juste: false,
      pourquoi: "Il faut une théorie cohérente, récursivement axiomatisable et qui contient un fragment d'arithmétique (par exemple Q, avec la multiplication). L'arithmétique de Presburger est complète et décidable.",
    },
    {
      id: "t62",
      niveau: 3,
      notions: ["completude-th"],
      type: "qcm",
      question: "Pourquoi la théorie des corps algébriquement clos, sans caractéristique fixée, est-elle incomplète ?",
      options: [
        { t: "Elle laisse indécidé « 1 + 1 = 0 » : il y a des modèles de caractéristique 2 et d'autres de caractéristique 0.", juste: true, pourquoi: "C'est un manque d'axiomes : en fixant la caractéristique, on obtient une théorie complète (Tarski)." },
        { t: "Parce que le théorème d'incomplétude de Gödel s'y applique.", pourquoi: "Cette théorie n'exprime pas l'arithmétique des entiers : elle est complète une fois la caractéristique fixée." },
        { t: "Parce qu'elle n'a pas de modèle fini.", pourquoi: "Les corps algébriquement clos sont infinis, mais cela ne gêne pas la complétude : les théories ℵ₀-catégoriques sans modèle fini sont complètes." },
      ],
    },
    {
      id: "t67",
      niveau: 3,
      notions: ["groupes", "modele-theorie"],
      type: "vraifaux",
      affirmation: "⟨ℤ, −, 0⟩ (la soustraction comme opération) vérifie l'associativité.",
      juste: false,
      pourquoi: "(3 − 2) − 1 = 0 mais 3 − (2 − 1) = 2. De plus 0 n'est neutre qu'à droite (x − 0 = x, mais 0 − x = −x). Une même formule close est vraie dans une structure, fausse dans une autre.",
    },
    {
      id: "t68",
      niveau: 3,
      notions: ["definissabilite"],
      type: "vraifaux",
      affirmation: "Avoir un périmètre égal à 2πR caractérise les cercles de rayon R parmi les figures planes.",
      juste: false,
      pourquoi: "Un carré de côté πR/2 (ou une ellipse bien choisie) a le même périmètre. Ce qui caractérise le cercle, c'est d'être à distance R d'un point fixe.",
    },
    {
      id: "t30",
      niveau: 4,
      notions: ["groupes", "independance"],
      type: "modele",
      structure: S3,
      formule: "∃x∃y m(x, y) ≠ m(y, x)",
    },
    {
      id: "t31",
      niveau: 4,
      notions: ["independance", "groupes"],
      type: "qcm",
      question: "Pour montrer que la commutativité est indépendante des axiomes de la théorie des groupes, il suffit de...",
      options: [
        { t: "exhiber un groupe commutatif et un groupe non commutatif.", juste: true, pourquoi: "Le premier est un modèle de T plus la commutativité, le second un modèle de T plus sa négation : les deux sont cohérents, donc T ne tranche pas." },
        { t: "démontrer la commutativité dans le groupe Z/3Z.", pourquoi: "Cela montre qu'elle est vraie dans un modèle, pas qu'elle est indépendante." },
        { t: "exhiber une démonstration de la commutativité depuis les axiomes.", pourquoi: "Ce serait justement la preuve qu'elle n'est pas indépendante." },
      ],
    },
    {
      id: "t32",
      niveau: 4,
      notions: ["non-standard", "peano"],
      type: "qcm",
      question: "Pourquoi PA a-t-elle un modèle qui n'est pas isomorphe à ℕ ?",
      options: [
        { t: "Parce que PA ∪ {c ≠ 0, c ≠ s(0), c ≠ s(s(0)), …} est finiment satisfiable dans ℕ, donc, par compacité, a un modèle : on y trouve un élément infini.", juste: true, pourquoi: "Chaque partie finie est satisfaite dans ℕ en choisissant c assez grand ; la compacité donne un modèle de l'ensemble entier." },
        { t: "Parce que le schéma de récurrence est trop faible pour caractériser ℕ dans le second ordre.", pourquoi: "Le schéma est du premier ordre ; en second ordre, la récurrence pour toute partie caractérise ℕ (Dedekind). L'échec est celui du premier ordre." },
        { t: "Parce que PA est incohérente.", pourquoi: "PA est cohérente (elle a ℕ pour modèle) ; ce n'est pas la raison de l'existence de modèles non standard." },
      ],
    },
    {
      id: "t33",
      niveau: 4,
      notions: ["categoricite"],
      type: "qcm",
      question: "Pourquoi aucune théorie du premier ordre (dans un langage dénombrable) qui a un modèle infini n'est-elle catégorique ?",
      options: [
        { t: "Parce que, par le théorème de Löwenheim-Skolem, elle a des modèles de cardinalités différentes, qui ne sont pas isomorphes.", juste: true, pourquoi: "Des modèles de cardinalités différentes ne peuvent pas être mis en bijection : donc pas isomorphes." },
        { t: "Parce que le premier ordre n'a pas de modèles infinis.", pourquoi: "Le premier ordre a des modèles infinis (ℕ, ℚ…)." },
        { t: "Parce que les théories infinies sont toutes incohérentes.", pourquoi: "ℕ est un modèle de PA, qui est cohérente." },
      ],
    },
    {
      id: "t34",
      niveau: 4,
      notions: ["completude-th"],
      type: "vraifaux",
      affirmation: "L'arithmétique de Peano (cohérente) est une théorie complète.",
      juste: false,
      pourquoi: "Par le premier théorème d'incomplétude de Gödel, il existe un énoncé que PA ne démontre pas et dont elle ne démontre pas la négation. Ce sens de « complet » est distinct de la complétude de la logique.",
    },
    {
      id: "t35",
      niveau: 4,
      notions: ["completude-th", "categoricite"],
      type: "qcm",
      question: "Pourquoi la théorie DLO sans extrémités est-elle complète ?",
      options: [
        { t: "Parce qu'elle n'a pas de modèle fini et qu'elle est ℵ₀-catégorique (théorème de Cantor) : test de Łoś-Vaught.", juste: true, pourquoi: "Deux modèles dénombrables sont isomorphes : ils satisfont les mêmes énoncés ; par Löwenheim-Skolem, tout modèle est équivalent à un modèle dénombrable." },
        { t: "Parce qu'elle est catégorique pour toutes les cardinalités.", pourquoi: "Elle n'est pas catégorique en cardinalité non dénombrable : ℝ et ℝ × ℚ muni de l'ordre lexicographique sont deux modèles de cardinalité du continu, non isomorphes (le premier a une partie dénombrable dense, le second non)." },
        { t: "Parce qu'elle a un seul axiome.", pourquoi: "Elle en a plusieurs ; et le nombre d'axiomes n'a rien à voir avec la complétude." },
      ],
    },
    {
      id: "t36",
      niveau: 4,
      notions: ["isomorphisme", "completude-th"],
      type: "vraifaux",
      affirmation: "Deux structures élémentairement équivalentes sont toujours isomorphes.",
      juste: false,
      pourquoi: "(ℚ, <) et (ℝ, <) satisfont les mêmes énoncés du premier ordre sans être isomorphes (cardinalités différentes). C'est un cas de la même limite expressive qui interdit la catégoricité.",
    },
    {
      id: "t37",
      niveau: 4,
      notions: ["definissabilite"],
      type: "vraifaux",
      affirmation: "Dans (ℚ, <), le nombre 0 est définissable sans paramètre.",
      juste: false,
      pourquoi: "La translation x ↦ x + 1 est un automorphisme de (ℚ, <) qui envoie 0 sur 1 : une relation définissable sans paramètres est invariante par automorphisme, donc {0} ne l'est pas.",
    },
    {
      id: "t38",
      niveau: 4,
      notions: ["definissabilite"],
      type: "qcm",
      question: "Dans (ℤ, +, 0), quelle partie est définissable sans paramètres ?",
      options: [
        { t: "Les entiers pairs.", juste: true, pourquoi: "C'est la partie définie par ∃y x = y + y." },
        { t: "Le singleton {1}.", pourquoi: "L'automorphisme x ↦ −x envoie 1 sur −1 : {1} n'est pas invariant." },
        { t: "Les entiers strictement positifs.", pourquoi: "Le même automorphisme les envoie sur les entiers strictement négatifs." },
      ],
    },
    {
      id: "t39",
      niveau: 4,
      notions: ["egalite"],
      type: "equivalence",
      a: "∃x∃y x ≠ y",
      b: "¬∀x∀y x = y",
    },
    {
      id: "t40",
      niveau: 4,
      notions: ["non-standard"],
      type: "vraifaux",
      affirmation: "Tout modèle de l'arithmétique de Peano est isomorphe à (ℕ, 0, s, +, ×).",
      juste: false,
      pourquoi: "Faux au premier ordre : la compacité et Löwenheim-Skolem donnent des modèles non standard, dont certains non dénombrables. Seule la version du second ordre (récurrence pour toute partie) caractérise ℕ.",
    },
    {
      id: "t49",
      niveau: 4,
      notions: ["peano", "theorie"],
      type: "vraifaux",
      affirmation: "L'arithmétique de Peano du premier ordre est finiment axiomatisable : il suffit de l'écrire avec un nombre fini d'énoncés.",
      juste: false,
      pourquoi: "Le schéma de récurrence contient un axiome par formule, et l'on ne peut pas le remplacer par un nombre fini d'énoncés (Ryll-Nardzewski, 1952). L'arithmétique de Robinson, sans schéma, est finiment axiomatisable, mais bien plus faible.",
    },
    {
      id: "sy35",
      niveau: 4,
      notions: [
        "trois-equiv"
      ],
      type: "vraifaux",
      affirmation: "Deux structures élémentairement équivalentes sont toujours isomorphes.",
      juste: false,
      pourquoi: "Les structures (ℚ, <) et (ℝ, <) satisfont les mêmes énoncés du premier ordre (théorie des ordres denses sans extrémités), mais l'une est dénombrable et l'autre non : il n'y a pas de bijection entre elles."
    },
    {
      id: "t58",
      niveau: 4,
      notions: ["arbre", "coherence"],
      type: "vraifaux",
      affirmation: "En ajoutant à l'arbre binaire un nombre fini d'énoncés, on peut exprimer « il n'y a pas de cycle ».",
      juste: false,
      pourquoi: "Un cycle de longueur N + 1 satisfait toute interdiction de cycles de longueur au plus N : par compacité, aucun ensemble fini ne suffit. On impose une infinité d'axiomes, un par longueur et par suite de choix de $G$ ou $D$.",
    },
    {
      id: "t63",
      niveau: 4,
      notions: ["peano"],
      type: "qcm",
      question: "Si l'on prend $<$ comme symbole de base de l'arithmétique, quels sont les deux axiomes qui lui sont donnés ?",
      options: [
        { t: "$∀x ¬(x < 0)$ et $∀x∀y(x < s(y) ↔ (x < y ∨ x = y))$", juste: true, pourquoi: "0 n'a aucun entier plus petit ; les entiers plus petits que $s(y)$ sont ceux plus petits que $y$, plus $y$ lui-même." },
        { t: "$∀x(x < s(x))$ et $∀x∀y(x < y → y < x)$", pourquoi: "Le premier est vrai mais ne suffit pas à décrire $<$ ; le second dit le contraire d'un ordre, puisqu'il rend $<$ symétrique." },
        { t: "$∀x(0 < x)$ et $∀x∀y(x < y ↔ y < x)$", pourquoi: "$0 < 0$ serait alors vrai, contre l'idée qu'un entier n'est pas plus petit que lui-même, et la symétrie interdit tout ordre." },
      ],
    },
    {
      id: "t41",
      niveau: 5,
      notions: ["isomorphisme", "ordres"],
      type: "qcm",
      question: "Pourquoi (ℚ, <) et (ℝ, <) sont-ils élémentairement équivalents sans être isomorphes ?",
      options: [
        { t: "Ce sont deux modèles de DLO sans extrémités, théorie complète ; mais ℚ est dénombrable et ℝ ne l'est pas.", juste: true, pourquoi: "Complète : elle tranche tout, donc ses modèles satisfont les mêmes énoncés. Pas d'isomorphisme entre un ensemble dénombrable et un ensemble qui ne l'est pas." },
        { t: "Parce que ℝ a la propriété de la borne supérieure et ℚ non.", pourquoi: "Cela suffit à les distinguer, mais cette propriété n'est pas du premier ordre : elle ne sépare pas les structures du point de vue des énoncés de la signature {<}." },
        { t: "Parce que (ℚ, <) n'est pas dense.", pourquoi: "ℚ est dense, comme ℝ." },
      ],
    },
    {
      id: "t42",
      niveau: 5,
      notions: ["ordres"],
      type: "nombre",
      question: "Combien d'ordres partiels (stricts) existe-t-il sur un ensemble à 3 éléments, à isomorphisme près ?",
      reponse: 5,
      pourquoi: "L'antichaîne (aucune relation), un seul couple comparable, le « V » (un plus petit sous deux autres), le « Λ » (un plus grand au-dessus de deux autres), et la chaîne. Cela fait 5.",
    },
    {
      id: "t43",
      niveau: 5,
      notions: ["peano", "independance"],
      type: "vraifaux",
      affirmation: "L'énoncé ∀x s(x) ≠ x est indépendant des deux axiomes ∀x s(x) ≠ 0 et ∀x∀y(s(x) = s(y) → x = y).",
      juste: true,
      pourquoi: "Il est vrai dans ℕ (modèle), faux dans un modèle qui contient un élément a avec s(a) = a, lequel satisfait toujours les deux axiomes. L'indépendance se voit donc sur des structures infinies : il n'y a pas de modèle fini de ces deux axiomes.",
    },
    {
      id: "t44",
      niveau: 5,
      notions: ["completude-th", "theorie"],
      type: "qcm",
      question: "Que dit le théorème : « une théorie cohérente, complète et axiomatisable effectivement est décidable » ?",
      options: [
        { t: "Pour tout énoncé φ, en énumérant les démonstrations, on finit par trouver une démonstration de φ ou de ¬φ : on peut donc décider.", juste: true, pourquoi: "La complétude garantit qu'un des deux apparaît ; l'axiomatisation effective permet d'énumérer les démonstrations." },
        { t: "Toute théorie complète est décidable, sans hypothèse supplémentaire.", pourquoi: "Faux : Th(ℕ) est complète, mais pas décidable ; il manque l'axiomatisation effective." },
        { t: "Toute théorie décidable est complète.", pourquoi: "Faux : la théorie pure de l'identité (sans axiome) est décidable mais incomplète (« il y a au moins deux éléments » n'y est ni démontrable ni réfutable). Décidabilité et complétude sont deux notions distinctes." },
      ],
    },
    {
      id: "t45",
      niveau: 5,
      notions: ["categoricite", "egalite"],
      type: "vraifaux",
      affirmation: "Il existe un énoncé du premier ordre, dans la signature réduite à l'identité, dont les modèles sont exactement les ensembles infinis.",
      juste: false,
      pourquoi: "Par compacité : si un énoncé φ avait pour modèles les ensembles infinis, ¬φ aurait pour modèles les ensembles finis, ce qui est impossible (l'ensemble formé de ¬φ et de tous les « au moins n éléments » est finiment satisfiable, donc, par compacité, satisfiable : son modèle est un modèle de ¬φ, donc fini, et aussi infini, ce qui est absurde). On peut seulement axiomatiser l'infini par une infinité d'axiomes.",
    },
    {
      id: "t50",
      niveau: 5,
      notions: ["definissabilite", "peano"],
      type: "vraifaux",
      affirmation: "La multiplication est définissable dans (ℕ, +) par une formule du premier ordre.",
      juste: false,
      pourquoi: "Si elle l'était, la théorie de (ℕ, +, ×), qui est indécidable, se ramènerait à celle de (ℕ, +). Or celle-ci, l'arithmétique de Presburger, est complète et décidable.",
    },
  ],
};
