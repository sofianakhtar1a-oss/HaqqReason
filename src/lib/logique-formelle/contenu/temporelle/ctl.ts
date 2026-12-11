import type { Chapitre, Exercice } from "../types";
import type { StructureCTL } from "../types-temps";

/** Un état où p tient peut boucler sur lui-même ou partir vers un état sans p, qui mène à un état puits où p tient. */
const structureX: StructureCTL = {
  etats: ["s0", "s1", "s2"],
  transitions: [["s0", "s0"], ["s0", "s1"], ["s1", "s2"], ["s2", "s2"]],
  etiquettes: { s0: ["p"], s1: [], s2: ["p"] },
  initiaux: ["s0"],
};
/** Une chaîne avec une impasse : pour E[p U q], A[p U q]. */
const structureU: StructureCTL = {
  etats: ["a", "b", "c", "d", "e"],
  transitions: [["a", "b"], ["b", "c"], ["b", "e"], ["c", "d"], ["d", "d"], ["e", "e"]],
  etiquettes: { a: ["p"], b: ["p"], c: ["p"], d: ["q"], e: [] },
  initiaux: ["a"],
};
/** Une boucle où p tient toujours, et une sortie qui la quitte : pour EG p. */
const structureG: StructureCTL = {
  etats: ["x0", "x1", "x2", "x3"],
  transitions: [["x0", "x1"], ["x1", "x0"], ["x1", "x2"], ["x2", "x3"], ["x3", "x3"]],
  etiquettes: { x0: ["p"], x1: ["p"], x2: ["p"], x3: [] },
  initiaux: ["x0"],
};
/** Un guichet : repos, requête, attente (qui peut durer toujours), service. */
const structureGuichet: StructureCTL = {
  etats: ["i", "r", "w", "s"],
  transitions: [["i", "i"], ["i", "r"], ["r", "w"], ["w", "w"], ["w", "s"], ["s", "i"]],
  etiquettes: { i: [], r: ["r"], w: ["r"], s: ["a"] },
  initiaux: ["i"],
};

/** Un état initial qui peut boucler sur lui-même ou aller vers un état b qui boucle : EF b est vraie, AF b est fausse. */
const structureBoucle: StructureCTL = {
  etats: ["s0", "s1"],
  transitions: [["s0", "s0"], ["s0", "s1"], ["s1", "s1"]],
  etiquettes: { s0: [], s1: ["b"] },
  initiaux: ["s0"],
};

const brut: Chapitre = {
  id: "ctl",
  titre: "CTL : le temps arborescent",
  resume: "Structures de Kripke, arbres de calcul, quantificateurs de chemins A et E combinés à X, F, G, U : sémantique, équivalences, comparaison avec la LTL, CTL*.",
  notions: [
    { id: "histoire", nom: "Clarke et Emerson (1981), Queille et Sifakis, Emerson et Halpern" },
    { id: "kripke", nom: "Structures de Kripke totales, chemins" },
    { id: "arbre", nom: "Arbre de calcul et temps ramifié" },
    { id: "syntaxe", nom: "Syntaxe de la CTL : un quantificateur de chemin devant chaque opérateur" },
    { id: "semantique", nom: "Sémantique : s ⊨ φ et quantification sur les chemins" },
    { id: "suivant", nom: "AX et EX" },
    { id: "futur", nom: "AF et EF : inévitable, possible" },
    { id: "global", nom: "AG et EG : invariant, chemin sûr" },
    { id: "until", nom: "A[φ U ψ] et E[φ U ψ]" },
    { id: "dualite", nom: "Dualités et base adéquate {EX, EG, EU}" },
    { id: "points-fixes", nom: "Développements de point fixe" },
    { id: "lois", nom: "Lois : distributivité et commutation des opérateurs" },
    { id: "proprietes", nom: "Propriétés usuelles : sûreté, vivacité, atteignabilité, réinitialisation" },
    { id: "accessibilite", nom: "« Accessibilité » : atteignable (EF b) ou inévitable (AF b)" },
    { id: "equite", nom: "Équité en CTL : ce qu'elle ne sait pas dire, CTL équitable" },
    { id: "ltl-ctl", nom: "LTL contre CTL : AF AG p et F G p" },
    { id: "ctl-etoile", nom: "CTL* : la logique qui contient LTL et CTL" },
    { id: "complexite", nom: "Complexité et expressivité : bisimulation, μ-calcul" },
    { id: "traduction", nom: "Traduire du français vers la CTL" },
    { id: "pieges", nom: "Erreurs fréquentes en CTL" },
    { id: "ae-homonymes", nom: "A et E de la CTL : quantificateurs de chemins, non propositions A, E ni ∀, ∃" },
  ],
  sections: [
    {
      id: "origines",
      titre: "Une ligne ou un arbre ?",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent regarde **une exécution à la fois** : la LTL parle de chaque suite d'états prise isolément. Mais un système a, à chaque instant, plusieurs avenirs possibles : un processus peut choisir de demander ou non la section critique, un réseau perd ou non un message. Le temps ainsi vu comme un **arbre**, dont chaque branche est un avenir possible, a été étudié par Prior (voir le chapitre « La logique des temps de Prior » et celui sur « Les propriétés du temps » pour le temps ramifié). La CTL (*Computation Tree Logic*) en est la version qui a servi à vérifier des programmes.",
        },
        {
          b: "histoire",
          titre: "Clarke, Emerson, Queille, Sifakis",
          t: [
            "**Edmund M. Clarke** et **E. Allen Emerson** introduisent la CTL en 1981, dans « Design and synthesis of synchronization skeletons using branching time temporal logic » (*Logics of Programs*, Yorktown Heights ; actes publiés en 1982, *Lecture Notes in Computer Science* 131). L'article n'invente pas seulement une logique : il propose de **décider automatiquement** si une structure finie la satisfait, c'est-à-dire la vérification de modèles (voir le chapitre « La vérification de modèles »), et de synthétiser un programme à partir d'une spécification. Ben-Ari, Manna et Pnueli proposent à la même époque la logique arborescente UB (1981).",
            "**Jean-Pierre Queille** et **Joseph Sifakis** conçoivent indépendamment, avec l'outil CESAR (1982), une vérification de propriétés de type arborescent par calcul de points fixes. Emerson et Halpern (« Sometimes and not never revisited : on branching versus linear time temporal logic », 1983, *Journal of the ACM* 1986) systématisent la comparaison entre les deux familles et définissent **CTL∗**, qui contient CTL et LTL.",
          ],
        },
        {
          b: "def",
          titre: "structure de Kripke (structure de transitions)",
          t: [
            "Une **structure de Kripke** est un triplet formé d'un ensemble fini d'**états** *S*, d'une relation de **transition** *R* ⊆ *S* × *S* et d'une fonction d'**étiquetage** *L* qui associe à chaque état l'ensemble des propositions atomiques vraies en lui. On y distingue souvent des **états initiaux**. C'est exactement un modèle de Kripke de la logique modale (voir le chapitre « La sémantique de Kripke » de cette logique), avec une seule relation d'accessibilité *R*, qu'on lit comme « peut suivre ».",
            "On exige que *R* soit **totale** : tout état a au moins un successeur. Un système qui s'arrête se représente en ajoutant une boucle sur l'état final (un état « puits »). Cette convention garantit que tout état est le début d'un chemin infini ; sans elle, un état bloqué rendrait $AX φ$ vraie pour tout φ (aucun successeur à contrôler) et $EX φ$ fausse.",
          ],
        },
        {
          b: "def",
          titre: "chemin et arbre de calcul",
          t: [
            "Un **chemin** issu d'un état *s* est une suite infinie d'états *s* = *s*₀, *s*₁, *s*₂, … avec (*s*ᵢ, *s*ᵢ₊₁) ∈ *R* pour tout *i*. Chaque chemin, vu comme la suite des étiquettes de ses états, est une trace au sens de la LTL.",
            "L'**arbre de calcul** de racine *s* est le **dépliage** de la structure à partir de *s* : la racine est *s*, les fils d'un nœud sont les successeurs de l'état qu'il représente, et ainsi de suite, à l'infini. Les chemins de la structure issus de $s$ sont exactement les branches infinies de cet arbre. La structure est finie, l'arbre est infini ; deux nœuds de l'arbre qui représentent le même état ont le même sous-arbre.",
          ],
        },
        {
          b: "ctl",
          structure: structureX,
          formules: ["p", "EX p", "AX p"],
          titre: "Une structure à trois états",
          legende: "L'état $s0$ boucle sur lui-même ($p$ y est vraie), ou part vers $s1$ ($p$ y est fausse), qui mène à $s2$, où $p$ est vraie pour toujours. Touche une formule pour voir en quels états elle est vraie.",
        },
        {
          b: "rem",
          titre: "temps linéaire et temps ramifié",
          t: "Une formule de CTL est évaluée en un **état**, non le long d'une trace, et elle compare les avenirs possibles : tous ou certains. La LTL, elle, est évaluée sur une trace, et pour un système elle porte implicitement sur **tous** les chemins (« toutes les exécutions satisfont φ »). C'est l'origine de la querelle entre les deux familles, éclairée par Lamport (1980) puis Emerson et Halpern (1986) : aucune n'est plus expressive que l'autre (voir plus bas).",
        },
      ],
    },
    {
      id: "langage",
      titre: "Le langage : A, E et X, F, G, U",
      blocs: [
        {
          b: "p",
          t: "Le principe de la CTL est une discipline de syntaxe : **chaque opérateur temporel est immédiatement précédé d'un quantificateur de chemin**, *A* (« pour tous les chemins issus de l'état ») ou *E* (« pour au moins un chemin »). On obtient huit opérateurs : $AX$, $EX$, $AF$, $EF$, $AG$, $EG$, $A[φ U ψ]$ et $E[φ U ψ]$.",
        },
        {
          b: "def",
          titre: "formule CTL",
          t: [
            "Les **formules CTL** sont : les propositions atomiques, $⊤$, $⊥$ ; $¬φ$, $φ ∧ ψ$, $φ ∨ ψ$, $φ → ψ$, $φ ↔ ψ$ ; et, pour $φ$ et $ψ$ des formules CTL, les huit formules $AX φ$, $EX φ$, $AF φ$, $EF φ$, $AG φ$, $EG φ$, $A[φ U ψ]$, $E[φ U ψ]$.",
            "Toutes les formules CTL sont des **formules d'état** : elles sont vraies ou fausses en un état. Un opérateur comme $F$ ou $G$ seul, sans quantificateur, n'est pas permis : *E F G p* n'est pas une formule CTL (elle relève de CTL∗). Cette restriction est ce qui rend l'algorithme d'étiquetage linéaire.",
          ],
        },
        {
          b: "piege",
          titre: "A et E : des chemins, pas des propositions ni des individus",
          t: "Dans $AF φ$ ou $E[φ U ψ]$, **A** veut dire « sur tous les chemins issus de l'état » et **E** « sur au moins un chemin ». Ce ne sont ni les propositions **A** et **E** de la syllogistique (« Tout $S$ est $P$ », « Aucun $S$ n'est $P$ », voir « Les propositions » du manṭiq et « La syllogistique »), ni les quantificateurs $∀$ et $∃$ sur des individus, ni l'opérateur $E_G$ (« tout le monde sait ») de la logique épistémique, ni le **E!** (« existe ») de la logique libre. Un quantificateur de chemin n'a de sens que collé à un opérateur temporel ($X$, $F$, $G$, $U$) : le *A* seul n'est pas une formule."
        },
        {
          b: "cartes",
          items: [
            { titre: "$AX φ$", t: "Dans **tous** les états suivants, φ. (Inévitablement au prochain pas.)" },
            { titre: "$EX φ$", t: "Dans **au moins un** état suivant, φ. (Possiblement au prochain pas.)" },
            { titre: "$AF φ$", t: "Sur **tout** chemin, φ finit par arriver (présent compris) : φ est **inévitable**." },
            { titre: "$EF φ$", t: "Il **existe** un chemin sur lequel φ arrive : φ est **atteignable**, possible." },
            { titre: "$AG φ$", t: "Sur tout chemin, φ est toujours vraie : φ est un **invariant**, vrai dans tous les états atteignables à partir d'ici." },
            { titre: "$EG φ$", t: "Il existe un chemin sur lequel φ est toujours vraie : φ peut être maintenue pour toujours." },
            { titre: "$A[φ U ψ]$", t: "Sur tout chemin, ψ arrive et φ tient avant." },
            { titre: "$E[φ U ψ]$", t: "Sur au moins un chemin, ψ arrive et φ tient avant." },
          ],
        },
        {
          b: "formule",
          f: "AG(r → AF a)",
          l: "ctl",
          legende: "« À tout moment, si une requête $r$ est faite, une réponse $a$ est **inévitable** » : la formule de réponse. Les deux opérateurs sont quantifiés par *A*.",
        },
        {
          b: "formule",
          f: "AG EF p",
          l: "ctl",
          legende: "« De tout état atteignable, on peut encore atteindre $p$ » : $p$ ne devient jamais impossible. C'est la propriété de **réinitialisation** (par exemple $p$ = « l'état initial »), propre à la CTL : aucune formule LTL ne la dit.",
        },
        {
          b: "piege",
          titre: "ce qui n'est pas une formule CTL",
          t: "*E F G p* n'en est pas une : le $G$ n'est pas immédiatement précédé de *A* ou de *E*. On écrira $EF EG p$ ou $EF AG p$ selon ce qu'on veut dire. De même *A(F p ∧ G q)* mélange deux opérateurs sous un seul quantificateur : elle n'est pas syntaxiquement de CTL, même si elle équivaut à $AF p ∧ AG q$ (le quantificateur *A* se distribue sur la conjonction). Enfin, une formule de LTL comme $G(p → F q)$, qui n'a pas de quantificateurs, n'est pas de CTL non plus : en CTL on précise sur quels chemins on parle, et l'on écrit $AG(p → AF q)$.",
        },
        {
          b: "rem",
          titre: "les priorités",
          t: "Les huit opérateurs lient comme la négation : plus fort que $∧$, $∨$, $→$, $↔$. Ainsi $AG p → AF q$ se lit $(AG p) → (AF q)$. Comme en LTL, on met des parenthèses dès qu'on doute.",
        },
      ],
    },
    {
      id: "semantique",
      titre: "La sémantique : états et chemins",
      blocs: [
        {
          b: "def",
          titre: "satisfaction d'une formule en un état",
          t: [
            "On définit $s ⊨ φ$ (« φ est vraie en l'état *s* ») par induction sur φ. Pour une proposition $p$ : *s* ⊨ $p$ ssi $p$ appartient à *L*(*s*). Les connecteurs sont ceux de la logique propositionnelle, état par état. Pour les opérateurs temporels, on regarde les chemins *π* = *s*₀ *s*₁ *s*₂ … issus de *s* :",
          ],
        },
        {
          b: "liste",
          items: [
            "$s ⊨ AX φ$ ssi *t* ⊨ φ pour **tout** successeur *t* de *s* ; $s ⊨ EX φ$ ssi *t* ⊨ φ pour **au moins un** successeur *t* de *s*.",
            "$s ⊨ AF φ$ ssi sur tout chemin *s*₀ *s*₁ … issu de *s* il existe un *k* ≥ 0 avec *s*ₖ ⊨ φ ; $s ⊨ EF φ$ ssi cela vaut sur au moins un chemin.",
            "$s ⊨ AG φ$ ssi sur tout chemin issu de *s* on a *s*ₖ ⊨ φ pour tout *k* ≥ 0 ; $s ⊨ EG φ$ ssi cela vaut sur au moins un chemin.",
            "$s ⊨ A[φ U ψ]$ ssi sur tout chemin issu de *s* il existe un *k* ≥ 0 tel que *s*ₖ ⊨ ψ et *s*ⱼ ⊨ φ pour tout *j* < *k* ; $s ⊨ E[φ U ψ]$ ssi cela vaut sur au moins un chemin.",
          ],
        },
        {
          b: "p",
          t: "La structure entière satisfait φ si tous ses états **initiaux** la satisfont ; sans états initiaux déclarés, on regarde tous les états. Comme en LTL, $F$, $G$ et $U$ comptent le présent : *k* = 0 est permis, de sorte que $φ → EF φ$ et $AG φ → φ$ sont valides.",
        },
        {
          b: "ctl",
          structure: structureX,
          formules: ["AX p", "AG p", "EG p", "AF p", "EF AG p", "AF AG p", "AG EF p"],
          titre: "Lire les opérateurs sur la structure à trois états",
          legende: "Compare $AG p$ (vraie seulement en $s2$) à $EG p$ (vraie en $s0$, qui peut boucler, et en $s2$) ; $AF p$ est vraie partout, mais $AF AG p$ ne l'est pas en $s0$ : le chemin qui boucle sur $s0$ ne rencontre jamais d'état où $p$ est maintenue sur tous les chemins.",
        },
        {
          b: "ex",
          titre: "A et E, tous et au moins un",
          t: [
            "Dans la structure $s0$, $s1$, $s2$ ci-dessus : $AX p$ est vraie en $s1$ (son seul successeur $s2$ vérifie $p$), fausse en $s0$ (le successeur $s1$ ne la vérifie pas). $EX p$ est vraie en $s0$ (le successeur $s0$ la vérifie) comme en $s1$ et $s2$. Un état avec un seul successeur ne distingue pas $AX$ de $EX$.",
          ],
        },
        {
          b: "p",
          t: "Pour calculer les états où une formule est vraie, on procède de la plus petite sous-formule à la plus grande, les opérateurs temporels se calculant par des **points fixes** (l'algorithme est détaillé dans « La vérification de modèles »). Voici deux calculs, sur une chaîne puis sur une boucle.",
        },
        {
          b: "ctl",
          structure: structureU,
          formules: ["E[p U q]", "A[p U q]", "AF q"],
          titre: "Un calcul de point fixe : E[p U q]",
          legende: "Le plus petit point fixe s'obtient en ajoutant les états de proche en proche, à partir de ceux où $q$ est vraie. L'état $e$ est une impasse (il boucle sans jamais rencontrer $q$) : $A[p U q]$ n'est donc vraie ni en $b$ ni en $a$.",
        },
        {
          b: "ctl",
          structure: structureG,
          formules: ["EG p", "AF ¬p"],
          titre: "Un plus grand point fixe : EG p",
          legende: "Le plus grand point fixe s'obtient en retirant des états à partir de l'ensemble de tous les états. Il reste la boucle $x0$ $x1$ : $EG p$ y est vraie. L'état $x2$, où $p$ est vraie, n'a pour successeur que $x3$ : il est retiré.",
        },
      ],
    },
    {
      id: "lois",
      titre: "Dualités, base adéquate, lois",
      blocs: [
        {
          b: "thm",
          nom: "dualités",
          t: [
            "$¬ AX φ ≡ EX ¬φ$ ; $¬ AF φ ≡ EG ¬φ$ ; $¬ AG φ ≡ EF ¬φ$ ; $¬ EX φ ≡ AX ¬φ$ ; $¬ EF φ ≡ AG ¬φ$ ; $¬ EG φ ≡ AF ¬φ$. Aussi $AF φ ≡ A[⊤ U φ]$ et $EF φ ≡ E[⊤ U φ]$.",
            "Pour $U$ : $A[φ U ψ] ≡ ¬E[¬ψ U (¬φ ∧ ¬ψ)] ∧ ¬EG ¬ψ$.",
          ],
          preuve: "Dire que « φ est inévitable » (sur tout chemin, φ arrive) revient à dire que la négation de φ ne peut pas être maintenue sur un chemin : c'est $¬ EG ¬φ$. La négation d'un « pour tout chemin » est un « il existe un chemin », ce qui échange *A* et *E* ; celle d'un « un jour » est un « toujours », ce qui échange $F$ et $G$. Pour $U$ : un chemin viole $φ U ψ$ s'il n'atteint jamais $ψ$ (il reste dans $¬ψ$ pour toujours, cas $EG ¬ψ$) ou s'il atteint, tout en restant dans $¬ψ$, un état où $φ$ est fausse avant que $ψ$ vienne (cas $E[¬ψ U (¬φ ∧ ¬ψ)]$). L'équivalence se démontre en niant ces deux cas.",
        },
        {
          b: "thm",
          nom: "base adéquate",
          t: "Les trois opérateurs $EX$, $EG$ et $E[φ U ψ]$, avec les connecteurs booléens, suffisent à définir tous les autres. Cette base est celle de l'algorithme d'étiquetage (voir le chapitre « La vérification de modèles »).",
          preuve: "Par les dualités : $AX φ ≡ ¬EX ¬φ$, $EF φ ≡ E[⊤ U φ]$, $AF φ ≡ ¬EG ¬φ$, $AG φ ≡ ¬EF ¬φ$, et $A[φ U ψ]$ par la formule ci-dessus.",
        },
        {
          b: "thm",
          nom: "développements de point fixe",
          t: "$AG φ ≡ φ ∧ AX AG φ$ ; $EG φ ≡ φ ∧ EX EG φ$ ; $AF φ ≡ φ ∨ AX AF φ$ ; $EF φ ≡ φ ∨ EX EF φ$ ; $A[φ U ψ] ≡ ψ ∨ (φ ∧ AX A[φ U ψ])$ ; $E[φ U ψ] ≡ ψ ∨ (φ ∧ EX E[φ U ψ])$. $AF$, $EF$, $A[φ U ψ]$ et $E[φ U ψ]$ sont les plus petits points fixes de ces équations ; $AG$ et $EG$ les plus grands.",
          preuve: "On déplie la définition au premier état du chemin, comme pour la LTL : ou bien l'état vérifie déjà ce qu'on attend (ψ, ou φ pour $G$), ou bien il faut un cran de plus, et il s'applique à tous les successeurs ($AX$) ou à un seul ($EX$).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Se distribue", t: "$AG(φ ∧ ψ) ≡ AG φ ∧ AG ψ$ ; $EF(φ ∨ ψ) ≡ EF φ ∨ EF ψ$ ; $EX(φ ∨ ψ) ≡ EX φ ∨ EX ψ$ ; $AX(φ ∧ ψ) ≡ AX φ ∧ AX ψ$." },
            { titre: "Ne se distribue pas", t: "$AF(φ ∨ ψ) ≢ AF φ ∨ AF ψ$ ; $AG(φ ∨ ψ) ≢ AG φ ∨ AG ψ$ ; $AX(φ ∨ ψ) ≢ AX φ ∨ AX ψ$ ; $EF(φ ∧ ψ) ≢ EF φ ∧ EF ψ$ ; $EG(φ ∧ ψ) ≢ EG φ ∧ EG ψ$ ; $EX(φ ∧ ψ) ≢ EX φ ∧ EX ψ$. Un seul sens est valide : par exemple $AF φ ∨ AF ψ → AF(φ ∨ ψ)$." },
            { titre: "Idempotence", t: "$AG AG φ ≡ AG φ$ ; $EG EG φ ≡ EG φ$ ; $AF AF φ ≡ AF φ$ ; $EF EF φ ≡ EF φ$." },
            { titre: "Ne se commute pas", t: "$AF AG φ$ implique $AG AF φ$, mais pas l'inverse ; $EF AG φ$ n'est pas $AG EF φ$ (la première dit qu'on peut atteindre un invariant, la seconde que le but reste atteignable). Mais $AG φ → EG φ → EF φ$ et $AF φ → EF φ$ sont valides." },
          ],
        },
        {
          b: "piege",
          titre: "AF p n'est pas la négation de EF p",
          t: "$¬EF p$ est $AG ¬p$ : « jamais p, sur aucun chemin ». $AF p$ dit « p arrive sur tous les chemins », ce qui est bien plus fort que $EF p$ (« p arrive sur au moins un »). Elles ne coïncident que depuis un état d'où un seul chemin est possible.",
        },
        {
          b: "retenir",
          t: [
            "La négation échange *A* et *E*, $F$ et $G$ : $¬AF φ ≡ EG ¬φ$.",
            "Trois opérateurs suffisent : $EX$, $EG$, $E[φ U ψ]$.",
            "$AG$ et $EF$ se distribuent sur $∧$ et $∨$ respectivement ; $AF$ et $EG$, non.",
          ],
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Dire des propriétés en CTL",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Sûreté", t: "$AG ¬(c1 ∧ c2)$ : exclusion mutuelle. $AG ¬m$ (où $m$ dit « l'état est mauvais ») : un mauvais état n'est pas atteignable." },
            { titre: "Atteignabilité", t: "$EF b$ (où $b$ dit « le but est atteint ») : le but est possible. Si $¬EF b$, il est inatteignable." },
            { titre: "Vivacité", t: "$AF b$ : le but est inévitable. $AG(r → AF a)$ : toute requête est servie, quel que soit le chemin." },
            { titre: "Réinitialisation", t: "$AG EF p$ : on peut toujours revenir à l'état initial." },
            { titre: "Absence d'interblocage", t: "On code un blocage par un état puits étiqueté $d$ (voir la définition d'une structure) ; l'absence d'interblocage s'écrit $AG ¬d$." },
            { titre: "Possibilité de rester", t: "$EG p$ : il existe une exécution où $p$ reste vraie ; $EG ¬f$ dit qu'une exécution sans panne existe." },
          ],
        },
        {
          b: "ctl",
          structure: structureGuichet,
          formules: ["AG(r → AF a)", "AG(r → EF a)", "AG EF a", "EG r", "E[r U a]"],
          titre: "Un guichet : repos, requête, attente, service",
          legende: "L'état $w$ boucle sur lui-même (l'attente peut durer toujours) : la réponse est **possible** ($AG(r → EF a)$ est vraie partout) mais pas **inévitable** ($AG(r → AF a)$ est fausse). On le répare par une hypothèse d'équité (voir plus bas).",
        },
        {
          b: "ex",
          titre: "inévitable et possible",
          t: "Dans le guichet : $EF a$ est vraie dans les quatre états (on peut toujours finir par arriver en $s$). $AF a$ n'est vraie qu'en $s$ : depuis $i$, le système peut rester au repos pour toujours, et depuis $w$ il peut attendre pour toujours. Un seul chemin qui évite $a$ pour toujours (repos éternel, attente éternelle) suffit à rendre « inévitable » faux.",
        },
        {
          b: "rem",
          titre: "le mot « accessibilité »",
          t: [
            "Les cours ne s'entendent pas sur ce que veut dire « un état intéressant sera toujours atteint dans le futur ». Chez certains, l'**accessibilité** (*reachability*) dit qu'un bon état est atteignable sur *au moins un* chemin : c'est $EF b$. Chez d'autres, elle dit qu'il est atteint sur *tous* les chemins, c'est-à-dire l'**inévitabilité** : $AF b$, ou $F b$ en LTL, qui quantifie sur tous les chemins. Les deux sont différentes.",
          ],
        },
        {
          b: "ctl",
          structure: structureBoucle,
          formules: ["EF b", "AF b"],
          titre: "Possible, mais pas inévitable",
          legende: "L'état initial s0 peut boucler sur lui-même pour toujours, ou aller en s1, où $b$ est vraie. $EF b$ est vraie partout (on peut atteindre $b$), $AF b$ ne l'est qu'en s1 : le chemin qui boucle en s0 n'atteint jamais $b$.",
        },
        {
          b: "h",
          t: "Ce que la CTL ne dit pas : l'équité",
        },
        {
          b: "p",
          t: "Dans le guichet, la propriété $AG(r → AF a)$ échoue à cause du chemin qui reste éternellement en attente : un chemin « injuste », qu'aucun ordonnanceur honnête ne produirait. On voudrait écarter ces chemins. En LTL, on ajoute une prémisse (voir le chapitre « LTL : le temps linéaire » pour les formules d'équité). En CTL, c'est impossible : une hypothèse comme $G F e → G F a$ n'est pas une formule de CTL, et la mettre en prémisse d'une implication de CTL n'a pas le même sens, car *A* et *E* quantifient sur tous les chemins, justes ou non. Emerson et Halpern (1986) montrent d'ailleurs que de telles propriétés d'équité n'ont pas d'équivalent en CTL.",
        },
        {
          b: "def",
          titre: "CTL équitable (fair CTL)",
          t: "Emerson et Lei (1985) restreignent les quantificateurs de chemins aux **chemins équitables** : on fixe des ensembles d'états *F*₁, …, *F*ₙ (contraintes d'équité) et un chemin est équitable si chacun de ces ensembles est visité infiniment souvent. *A* et *E* parlent alors des seuls chemins équitables, et la logique s'appelle **CTL équitable**. Le calcul reste polynomial : linéaire en la structure et en la formule, multiplié par le nombre de contraintes, car on cherche les composantes fortement connexes qui rencontrent chaque *F*ᵢ. (Cela couvre l'équité faible ; l'équité forte demande des conditions plus riches, de type Streett, et un calcul plus coûteux.)",
        },
        {
          b: "retenir",
          t: [
            "Sûreté : $AG ¬m$ ; vivacité : $AG(r → AF a)$ ; atteignabilité : $EF b$ ; réinitialisation : $AG EF p$.",
            "L'équité ne s'écrit pas en CTL : on change de sémantique (CTL équitable) ou on passe à la LTL / CTL∗.",
          ],
        },
      ],
    },
    {
      id: "comparaison",
      titre: "LTL, CTL et CTL*",
      blocs: [
        {
          b: "thm",
          nom: "LTL et CTL sont incomparables (Lamport 1980, Emerson et Halpern 1986)",
          t: [
            "(1) La formule CTL $AF AG p$ n'est équivalente à aucune formule LTL. (2) La propriété « tout chemin finit par rester dans $p$ », qu'on écrit *A(F G p)* en CTL∗, n'est équivalente à aucune formule CTL. Ainsi ni la LTL ni la CTL ne contient l'autre.",
          ],
          preuve: [
            "Pour (1) : une formule LTL ψ, lue sur une structure, dit ce que dit *A*ψ : « tout chemin satisfait ψ ». Le sens de *A*ψ ne dépend donc que de l'ensemble des traces des chemins issus de l'état. Supposons que $AF AG p$ soit équivalente à *A*ψ. Dans la structure à trois états de ce chapitre, $AF AG p$ est fausse en $s0$ : il existe donc un chemin de $s0$ dont la trace viole ψ. Cette trace est ou bien $p$ partout (le chemin qui reste en $s0$), ou bien $p$ pendant *n* ≥ 1 instants, puis $¬p$, puis $p$ pour toujours (le chemin qui quitte $s0$ après *n* tours). Or la structure à un seul état où $p$ est vraie et qui boucle, et la structure à *n* + 2 états qui suit exactement la seconde trace puis boucle sur un état $p$, n'ont chacune qu'un chemin : $AF AG p$ y est vraie, alors que ce chemin viole ψ. Contradiction.",
            "Pour (2), la preuve est plus longue : Emerson et Halpern (1986) montrent, par une famille de structures que les formules CTL de taille donnée ne distinguent pas, que *A(F G p)* n'a pas d'équivalent en CTL. Le fond de l'affaire est que $AF AG p$, la meilleure candidate, est strictement plus forte : sur la structure à trois états, tout chemin issu de $s0$ satisfait $F G p$ (ou bien il reste dans $s0$ pour toujours, ou bien il le quitte et finit dans $s2$), alors que $AF AG p$ est fausse en $s0$, parce que $AG p$ y est fausse et que le chemin qui boucle sur $s0$ ne rencontre jamais d'état où $AG p$ soit vraie.",
            "Pour la réinitialisation, $AG EF p$ n'est pas non plus de la LTL, et on le voit par le critère de Clarke et Draghicescu (1988) : une formule CTL est équivalente à une formule LTL exactement quand elle est équivalente à *A*ψ, où ψ est la formule de chemin obtenue en **effaçant ses quantificateurs de chemins**. Ici ψ = $G F p$, qui dit « $p$ revient infiniment souvent sur chaque chemin », bien plus fort que « $p$ reste atteignable » : $AG EF p$ ne l'exige pas.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans CTL, pas dans LTL", t: "$AG EF p$ (réinitialisation) ; $AF AG p$ ; $EF p$ (existence d'un chemin) ; $AG(p → EX q)$ : tout ce qui énonce l'**existence** d'un chemin, et quelques propriétés universelles comme $AF AG p$." },
            { titre: "Dans LTL, pas dans CTL", t: "*A(F G p)* (finalement toujours) ; *A(G F p → G F q)* (équité) ; plus généralement les propriétés de persistance et d'équité, qui parlent de ce qui se passe à partir d'un moment sur un même chemin." },
            { titre: "Dans les deux", t: "Sûreté simple $AG ¬p$ / $G ¬p$ ; réponse $AG(r → AF a)$ / $G(r → F a)$ ; $A[p U q]$ / $p U q$. Sur ces formules, les deux logiques disent la même chose." },
          ],
        },
        {
          b: "def",
          titre: "CTL*",
          t: [
            "**CTL∗** (Emerson et Halpern, 1986) lève la restriction de syntaxe. Elle a deux sortes de formules. Les **formules d'état** : les propositions, les connecteurs, et *A*φ, *E*φ pour φ formule de chemin. Les **formules de chemin** : toute formule d'état, les connecteurs, $X φ$, $F φ$, $G φ$, $φ U ψ$ appliqués à des formules de chemin. On peut donc écrire *A(F G p)*, *E(G F p)*, *A(F p ∧ G q)*.",
            "La LTL est le fragment *A*φ de CTL∗ où φ n'a aucun quantificateur ; la CTL est le fragment où chaque $X$, $F$, $G$, $U$ est immédiatement précédé d'un quantificateur. Les deux sont **strictement** contenues dans CTL∗ : $AG EF p$ est de CTL et pas de LTL, *A(F G p)* est de LTL et pas de CTL, et *E(G F p)* (« il existe un chemin où $p$ revient infiniment souvent ») n'est ni de l'une ni de l'autre.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Vérification de modèles", t: "CTL : en temps linéaire, *O*(|*M*| × |φ|) avec *M* la structure (problème P-complet). LTL et CTL∗ : PSPACE-complets en la formule (Sistla et Clarke, 1985 ; Clarke, Emerson et Sistla, 1986) et linéaires en la structure." },
            { titre: "Satisfiabilité", t: "LTL : PSPACE-complète (Sistla et Clarke, 1985) ; CTL : EXPTIME-complète (Emerson et Halpern, 1985) ; CTL∗ : 2EXPTIME-complète (borne supérieure d'Emerson et Jutla, 1988 ; borne inférieure de Vardi et Stockmeyer, 1985)." },
            { titre: "Bisimulation", t: "Deux états bisimilaires (voir la section sur la bisimulation du chapitre « Correction, complétude, décidabilité » de la logique modale) satisfont les mêmes formules CTL et CTL∗ ; sur les structures finies, la réciproque est vraie (Browne, Clarke et Grumberg, 1988)." },
            { titre: "μ-calcul", t: "Le μ-calcul propositionnel de Kozen (1983) contient CTL et CTL∗. Les opérateurs de point fixe y sont explicites : $EF φ$ s'écrit *μZ*. φ ∨ *EX Z*." },
            { titre: "CTL⁺", t: "On autorise sous *A* ou *E* des conjonctions et disjonctions de formules de chemin simples, comme *E(F p ∧ F q)*. Cela n'ajoute aucune expressivité (Emerson et Halpern, 1985 : *E(F p ∧ F q)* équivaut à $EF(p ∧ EF q) ∨ EF(q ∧ EF p)$), mais les formules deviennent exponentiellement plus concises (Wilke, 1999 ; Adler et Immerman, 2003)." },
          ],
        },
        {
          b: "rem",
          titre: "les fragments universel et existentiel",
          t: "**ACTL** est le fragment de la CTL qui n'emploie, en forme normale négative (les négations ne portent que sur les propositions atomiques), que les quantificateurs *A* ; **ECTL** celui qui n'emploie que *E*. Les formules d'ACTL parlent de **tous** les comportements : une formule d'ACTL vraie dans une structure *M*′ reste vraie dans toute structure *M* que *M*′ **simule** (Grumberg et Long, 1994). C'est le principe de l'abstraction en vérification : voir le chapitre « La vérification de modèles ».",
        },
        {
          b: "rem",
          titre: "quelle logique choisir ?",
          t: "Le choix est pratique. La CTL a un algorithme simple et rapide, un contre-exemple sous forme d'arbre ou de chemin, mais elle ne dit pas l'équité ni les propriétés de la forme « finalement toujours ». La LTL est plus proche de l'intuition des ingénieurs (« toutes les exécutions »), exprime l'équité, mais son algorithme est exponentiel en la formule. Les outils offrent souvent les deux : NuSMV accepte CTL et LTL.",
        },
      ],
    },
    {
      id: "traduction",
      titre: "Du français à la CTL",
      blocs: [
        {
          b: "p",
          t: "On traduit comme en LTL (propositions atomiques d'abord, puis structure temporelle), avec une question de plus : **sur quels chemins** ? « Toujours » devient $AG$ si la propriété doit valoir sur tous les chemins, $EG$ s'il suffit qu'il existe un chemin où elle vaut.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« il est toujours vrai que, quoi qu'il arrive »", t: "$AG φ$." },
            { titre: "« il est possible qu'un jour »", t: "$EF φ$." },
            { titre: "« inévitablement, un jour »", t: "$AF φ$." },
            { titre: "« on peut toujours encore »", t: "$AG EF φ$." },
            { titre: "« si… alors, inévitablement, ensuite »", t: "$AG(φ → AF ψ)$." },
            { titre: "« il y a une exécution où toujours »", t: "$EG φ$." },
            { titre: "« tant que… on peut »", t: "$E[φ U ψ]$." },
            { titre: "« jusqu'à ce que, quoi qu'il arrive »", t: "$A[φ U ψ]$." },
          ],
        },
        {
          b: "piege",
          titre: "A ou E, il faut choisir",
          t: "« On peut toujours obtenir une réponse » est $AG EF a$ (en tout état atteignable, une réponse $a$ reste possible), pas $EF AG a$ (on atteindra un jour un état d'où la réponse sera toujours donnée). Les deux quantificateurs ne commutent pas, et l'ordre exprime la différence entre « de tout état on peut atteindre » (un invariant d'atteignabilité) et « un état est atteignable d'où tout va bien » (une stabilisation).",
        },
        {
          b: "piege",
          titre: "$AX p ∨ AX q$ n'est pas $AX(p ∨ q)$",
          t: "$AX(p ∨ q)$ dit que chaque successeur vérifie $p$ ou $q$, mais pas le même ; $AX p ∨ AX q$ dit que tous les successeurs vérifient $p$, ou que tous vérifient $q$. Deux successeurs, l'un avec $p$, l'autre avec $q$, suffisent à les séparer. Le même piège vaut pour $AF$ et $AG$.",
        },
        {
          b: "retenir",
          t: [
            "CTL = A ou E devant chaque X, F, G, U ; les formules sont évaluées en un état.",
            "$AF AG p$ est de CTL et pas de LTL ; $F G p$ est de LTL et pas de CTL ; CTL∗ contient les deux.",
            "L'ordre de *A* et *E* compte : $AG EF p$ n'est pas $EF AG p$.",
          ],
        },
      ],
    },
  ],
  exercices: [] as Exercice[],
};

const exercices: Exercice[] = [
  {
    id: "ctl01",
    niveau: 1,
    notions: ["histoire"],
    type: "qcm",
    question: "Qui a introduit la logique CTL, et quand ?",
    options: [
      { t: "Clarke et Emerson, en 1981.", juste: true, pourquoi: "Leur article « Design and synthesis of synchronization skeletons using branching time temporal logic » (1981, publié en 1982) introduit la CTL et la vérification automatique de modèles." },
      { t: "Pnueli, en 1977.", pourquoi: "Pnueli a introduit la logique temporelle **linéaire** (LTL) en informatique, pas la CTL." },
      { t: "Kripke, en 1959.", pourquoi: "Kripke est l'auteur de la sémantique des mondes possibles, que la CTL emploie (ses structures), mais il n'a pas défini la CTL." },
      { t: "Prior, en 1957.", pourquoi: "Prior a fondé la logique temporelle, mais la CTL est une logique d'informaticiens, vingt-quatre ans plus tard." },
    ],
  },
  {
    id: "ctl02",
    niveau: 1,
    notions: ["histoire", "arbre"],
    type: "vraifaux",
    affirmation: "Queille et Sifakis ont, indépendamment de Clarke et Emerson, conçu une méthode de vérification de propriétés temporelles sur des structures finies (outil CESAR, 1982).",
    juste: true,
    pourquoi: "C'est exact : les deux équipes ont proposé, à peu près à la même époque, la vérification de modèles par calcul de points fixes.",
  },
  {
    id: "ctl03",
    niveau: 1,
    notions: ["kripke", "arbre"],
    type: "qcm",
    question: "Pourquoi exige-t-on que la relation de transition d'une structure CTL soit totale ?",
    options: [
      { t: "Pour que tout état soit le début d'au moins un chemin infini.", juste: true, pourquoi: "Les quantificateurs *A* et *E* portent sur des chemins **infinis** ; sans successeur, un état ne commence aucun chemin et $AX$ y serait vrai pour toute formule. On ajoute une boucle sur les états finaux." },
      { t: "Pour que la structure soit un arbre.", pourquoi: "Une structure peut avoir des cycles ; c'est son dépliage, l'arbre de calcul, qui est un arbre." },
      { t: "Pour qu'elle ait un seul état initial.", pourquoi: "Cela n'a aucun rapport : on peut avoir plusieurs états initiaux." },
      { t: "Pour que toutes les formules soient valides.", pourquoi: "La totalité ne rend rien valide ; elle garantit seulement que la sémantique est bien définie." },
    ],
  },
  {
    id: "ctl04",
    niveau: 1,
    notions: ["suivant", "semantique"],
    type: "ctl",
    structure: structureX,
    formule: "EX p",
  },
  {
    id: "ctl05",
    niveau: 1,
    notions: ["suivant", "semantique"],
    type: "ctl",
    structure: structureX,
    formule: "AX p",
  },
  {
    id: "c2-c01",
    niveau: 1,
    notions: [
      "ae-homonymes"
    ],
    type: "qcm",
    question: "Que veut dire le « A » de $AG p$ ?",
    options: [
      {
        t: "« Sur tous les chemins issus de l'état courant. »",
        juste: true,
        pourquoi: "A et E quantifient sur les chemins de la structure ; $AG p$ : sur tout chemin, $p$ est toujours vraie."
      },
      {
        t: "« Tous les $S$ sont $P$ », la proposition universelle affirmative d'Aristote.",
        pourquoi: "Même lettre, autre logique : A est ici un quantificateur de chemins, non une proposition catégorique."
      },
      {
        t: "« Pour tout individu $x$ » ($∀x$).",
        pourquoi: "La CTL parle de chemins, pas d'individus : elle n'a pas de variables."
      },
      {
        t: "« Après l'annonce », comme dans $[!φ]$.",
        pourquoi: "Rien à voir : A n'est pas un opérateur d'annonce."
      }
    ]
  },
  {
    id: "ctl06",
    niveau: 2,
    notions: ["global", "semantique"],
    type: "ctl",
    structure: structureX,
    formule: "AG p",
  },
  {
    id: "ctl07",
    niveau: 2,
    notions: ["global", "futur"],
    type: "ctl",
    structure: structureX,
    formule: "EG p",
  },
  {
    id: "ctl08",
    niveau: 2,
    notions: ["futur", "kripke"],
    type: "ctl",
    structure: structureX,
    formule: "EF ¬p",
  },
  {
    id: "c2-c02",
    niveau: 2,
    notions: [
      "ae-homonymes"
    ],
    type: "vraifaux",
    affirmation: "Écrire « *A p* » tout seul, sans $X$, $F$, $G$ ni $U$ derrière, est une formule CTL correcte.",
    juste: false,
    pourquoi: "En CTL, chaque quantificateur de chemin est immédiatement suivi d'un opérateur temporel ($AX$, $AF$, $AG$, $A[φ U ψ]$…). Le A seul n'est pas dans le langage."
  },
  {
    id: "ctl09",
    niveau: 3,
    notions: ["ltl-ctl", "futur"],
    type: "ctl",
    structure: structureX,
    formule: "AF AG p",
  },
  {
    id: "ctl10",
    niveau: 2,
    notions: ["until", "points-fixes"],
    type: "ctl",
    structure: structureU,
    formule: "E[p U q]",
  },
  {
    id: "ctl11",
    niveau: 3,
    notions: ["until", "semantique"],
    type: "ctl",
    structure: structureU,
    formule: "A[p U q]",
  },
  {
    id: "ctl12",
    niveau: 3,
    notions: ["futur", "dualite"],
    type: "ctl",
    structure: structureU,
    formule: "AF q",
  },
  {
    id: "ctl13",
    niveau: 3,
    notions: ["global", "points-fixes"],
    type: "ctl",
    structure: structureG,
    formule: "EG p",
  },
  {
    id: "ctl14",
    niveau: 3,
    notions: ["proprietes", "futur"],
    type: "ctl",
    structure: structureGuichet,
    formule: "AF a",
  },
  {
    id: "ctl15",
    niveau: 3,
    notions: ["proprietes", "equite"],
    type: "ctl",
    structure: structureGuichet,
    formule: "AG(r → AF a)",
  },
  {
    id: "ctl16",
    niveau: 3,
    notions: ["proprietes", "futur"],
    type: "ctl",
    structure: structureGuichet,
    formule: "AG(r → EF a)",
  },
  {
    id: "ctl17",
    niveau: 4,
    notions: ["proprietes", "until"],
    type: "ctl",
    structure: structureU,
    formule: "AG(p → AF q)",
  },
  {
    id: "ctl18",
    niveau: 4,
    notions: ["ltl-ctl", "global"],
    type: "ctl",
    structure: structureU,
    formule: "EF AG q",
  },
  {
    id: "ctl19",
    niveau: 4,
    notions: ["lois", "global"],
    type: "ctl",
    structure: structureG,
    formule: "AG EF ¬p",
  },
  {
    id: "ctl20",
    niveau: 2,
    notions: ["syntaxe"],
    type: "qcm",
    question: "Laquelle de ces suites de symboles est une formule CTL bien formée ?",
    options: [
      { t: "$AG(p → AF q)$", juste: true, pourquoi: "Chaque opérateur temporel ($G$, $F$) est immédiatement précédé d'un quantificateur de chemin (*A*) : c'est une formule CTL." },
      { t: "$G(p → F q)$", pourquoi: "Sans quantificateur, c'est une formule LTL, pas une formule CTL." },
      { t: "*E F G p*", pourquoi: "Le $G$ n'est pas précédé d'un quantificateur : c'est du CTL*, pas de la CTL ; on écrit $EF EG p$ ou $EF AG p$." },
      { t: "*A(p U q) → r*", pourquoi: "La notation *A(p U q)* n'est pas permise : l'opérateur $U$ s'écrit avec des crochets, $A[p U q]$." },
    ],
  },
  {
    id: "ctl21",
    niveau: 2,
    notions: ["dualite", "syntaxe"],
    type: "qcm",
    question: "À quelle formule est équivalent $¬AG(p → AF q)$ ?",
    options: [
      { t: "$EF(p ∧ EG ¬q)$", juste: true, pourquoi: "$¬AG φ ≡ EF ¬φ$ ; la négation d'une implication est $p ∧ ¬AF q$ ; et $¬AF q ≡ EG ¬q$. Un état atteignable où une requête est faite et d'où la réponse peut ne jamais venir." },
      { t: "$AG(p ∧ AF ¬q)$", pourquoi: "La négation échange *A* et *E* et $G$ et $F$ : elle ne laisse pas $AG$." },
      { t: "$EF(p → EG ¬q)$", pourquoi: "On a oublié que la négation d'une implication est une conjonction, pas une implication." },
      { t: "$EG(p ∧ AF ¬q)$", pourquoi: "Le $G$ extérieur doit devenir $F$, et $AF ¬q$ n'est pas $¬AF q$." },
    ],
  },
  {
    id: "ctl22",
    niveau: 2,
    notions: ["dualite", "futur"],
    type: "vraifaux",
    affirmation: "Les formules $AF p$ et $¬EG ¬p$ sont équivalentes.",
    juste: true,
    pourquoi: "Dire que $p$ est inévitable, c'est dire qu'aucun chemin ne peut maintenir $¬p$ pour toujours : $¬ EG ¬p$. C'est la dualité $AF φ ≡ ¬EG ¬φ$.",
  },
  {
    id: "ctl23",
    niveau: 3,
    notions: ["lois", "pieges"],
    type: "vraifaux",
    affirmation: "Les formules $AX(p ∨ q)$ et $AX p ∨ AX q$ sont équivalentes.",
    juste: false,
    pourquoi: "Seul un sens est valide : $AX p ∨ AX q → AX(p ∨ q)$. Une structure où l'état a deux successeurs, l'un vérifiant $p$ et pas $q$, l'autre $q$ et pas $p$, rend $AX(p ∨ q)$ vraie sans que $AX p$ ni $AX q$ le soit.",
  },
  {
    id: "ctl24",
    niveau: 3,
    notions: ["lois", "global"],
    type: "vraifaux",
    affirmation: "Les formules $AG(p ∧ q)$ et $AG p ∧ AG q$ sont équivalentes.",
    juste: true,
    pourquoi: "Dire que $p ∧ q$ tient dans tout état atteignable revient à dire que $p$ tient dans tout état atteignable et que $q$ tient dans tout état atteignable. $AG$ se distribue sur $∧$, comme $G$ en LTL ; ce n'est pas le cas de $EG$.",
  },
  {
    id: "ctl25",
    niveau: 3,
    notions: ["dualite", "points-fixes"],
    type: "nombre",
    question: "Combien d'opérateurs temporels suffisent pour définir tous les autres de la CTL (avec les connecteurs booléens) ?",
    reponse: 3,
    pourquoi: "Trois : $EX$, $EG$ et $E[φ U ψ]$. On définit les cinq autres par dualité ou par $EF φ ≡ E[⊤ U φ]$, et $A[φ U ψ]$ par $¬E[¬ψ U (¬φ ∧ ¬ψ)] ∧ ¬EG ¬ψ$.",
  },
  {
    id: "ctl26",
    niveau: 3,
    notions: ["points-fixes", "until"],
    type: "nombre",
    question: "Pour calculer $E[p U q]$ dans la chaîne $a, b, c, d$ du chapitre (avec l'impasse $e$), on part de l'ensemble vide et on itère. Combien d'étapes changent l'ensemble avant qu'il se stabilise ?",
    reponse: 4,
    pourquoi: "{} → {d} → {c, d} → {b, c, d} → {a, b, c, d}, puis plus rien ne change : quatre étapes ajoutent des états. L'impasse $e$ n'entre jamais, car $p$ y est fausse et $q$ aussi.",
  },
  {
    id: "ctl27",
    niveau: 3,
    notions: ["traduction", "proprietes"],
    type: "qcm",
    question: "Comment dire en CTL : « de tout état atteignable, on peut revenir à l'état initial » (réinitialisation) ?",
    options: [
      { t: "$AG EF p$", juste: true, pourquoi: "En tout état atteignable ($AG$), il existe un chemin qui arrive à $p$ ($EF$)." },
      { t: "$EF AG p$", pourquoi: "Cette formule dit qu'on peut atteindre un état d'où $p$ est toujours vraie, ce qui est tout autre chose." },
      { t: "$AG AF p$", pourquoi: "Elle exige de **tous** les chemins qu'ils reviennent à $p$, bien plus fort." },
      { t: "$AF AG p$", pourquoi: "Elle dit que tout chemin finit par rester dans $p$ pour toujours." },
    ],
  },
  {
    id: "ctl28",
    niveau: 3,
    notions: ["traduction", "proprietes"],
    type: "qcm",
    question: "Comment dire en CTL : « quel que soit le chemin suivi, toute requête finit par être servie » ?",
    options: [
      { t: "$AG(r → AF a)$", juste: true, pourquoi: "À tout instant sur tout chemin ($AG$), si $r$ alors sur tous les chemins un $a$ arrive ($AF$)." },
      { t: "$AG(r → EF a)$", pourquoi: "Elle dit seulement que la réponse est **possible**, pas qu'elle est inévitable." },
      { t: "$EG(r → AF a)$", pourquoi: "Le $EG$ n'exige la propriété que sur une exécution, pas sur toutes." },
      { t: "$AF(r → a)$", pourquoi: "Elle dit qu'un jour l'implication est vraie, ce qui est trivial dès qu'un état sans requête est atteint." },
    ],
  },
  {
    id: "ctl29",
    niveau: 3,
    notions: ["traduction", "global"],
    type: "qcm",
    question: "Comment dire en CTL : « il existe une exécution dans laquelle la panne $f$ n'arrive jamais » ?",
    options: [
      { t: "$EG ¬f$", juste: true, pourquoi: "Il existe un chemin sur lequel $¬f$ est vraie à tout instant." },
      { t: "$AG ¬f$", pourquoi: "Elle dit que la panne n'arrive jamais sur **aucune** exécution." },
      { t: "$¬EF f$", pourquoi: "C'est équivalent à $AG ¬f$ : aucune exécution ne subit la panne." },
      { t: "$EF ¬f$", pourquoi: "Elle dit seulement qu'un état sans panne est atteignable, pas qu'une exécution entière en soit exempte." },
    ],
  },
  {
    id: "ctl30",
    niveau: 4,
    notions: ["ltl-ctl", "equite"],
    type: "qcm",
    question: "Que montre la structure à trois états du chapitre (s0 boucle et mène à s1, qui mène à s2) à propos de $F G p$ et de $AF AG p$ ?",
    options: [
      { t: "Tout chemin satisfait $F G p$, mais $AF AG p$ est fausse en $s0$ : les deux formules diffèrent.", juste: true, pourquoi: "Les chemins qui bouclent sur $s0$ vérifient $G p$, et ceux qui le quittent finissent en $s2$ ; mais en $s0$ l'état $s1$ est accessible, donc $AG p$ y est fausse, et jamais un état où $AG p$ soit vraie n'apparaît sur le chemin qui boucle." },
      { t: "Les deux formules sont vraies en $s0$.", pourquoi: "$AF AG p$ est fausse en $s0$ : $s0$ n'est pas dans l'ensemble $AG p$ = {$s2$} et le chemin qui boucle n'y entre jamais." },
      { t: "Les deux sont fausses en $s0$.", pourquoi: "Faux : $F G p$ est vraie sur tous les chemins issus de $s0$." },
      { t: "$AF AG p$ est vraie et $F G p$ fausse.", pourquoi: "C'est l'inverse : $AF AG p$ implique *A F G p*, jamais la réciproque." },
    ],
  },
  {
    id: "ctl31",
    niveau: 4,
    notions: ["ltl-ctl", "ctl-etoile"],
    type: "qcm",
    question: "Laquelle de ces propriétés n'est pas exprimable en LTL ?",
    options: [
      { t: "« De tout état atteignable, un état $p$ reste atteignable. » ($AG EF p$)", juste: true, pourquoi: "Elle parle de l'**existence** d'un chemin, ce que la LTL (qui quantifie universellement sur les chemins) ne peut pas dire." },
      { t: "« Sur chaque chemin, $p$ est vraie infiniment souvent. »", pourquoi: "Elle s'écrit $G F p$ en LTL (et *A G F p* en CTL*)." },
      { t: "« Toute requête sera servie. »", pourquoi: "Elle s'écrit $G(r → F a)$." },
      { t: "« $p$ reste vraie jusqu'à ce que $q$ arrive. »", pourquoi: "Elle s'écrit $p U q$." },
    ],
  },
  {
    id: "ctl32",
    niveau: 4,
    notions: ["ltl-ctl", "ctl-etoile"],
    type: "vraifaux",
    affirmation: "La formule *A(F G p)* de CTL* a un équivalent dans la CTL.",
    juste: false,
    pourquoi: "C'est le résultat classique de Lamport (1980) et d'Emerson et Halpern (1986) : la propriété « tout chemin finit par rester dans $p$ » n'est pas exprimable en CTL. La formule voisine $AF AG p$ est strictement plus forte.",
  },
  {
    id: "ctl33",
    niveau: 4,
    notions: ["ctl-etoile", "complexite"],
    type: "qcm",
    question: "Quelle est la complexité du problème de satisfiabilité de la CTL ?",
    options: [
      { t: "EXPTIME-complète.", juste: true, pourquoi: "C'est le résultat d'Emerson et Halpern (1985) : la CTL a la propriété du modèle de taille exponentielle, et le problème est dur pour EXPTIME. C'est bien plus que la LTL, dont la satisfiabilité est PSPACE-complète." },
      { t: "PSPACE-complète.", pourquoi: "C'est la complexité de la satisfiabilité de la LTL, pas de la CTL." },
      { t: "2EXPTIME-complète.", pourquoi: "C'est le cas de CTL∗, qui est plus riche que la CTL." },
      { t: "Linéaire en la taille de la formule.", pourquoi: "C'est la complexité de la vérification de modèles en la formule (à structure fixée), pas de la satisfiabilité, qui doit chercher une structure." },
    ],
  },
  {
    id: "ctl34",
    niveau: 4,
    notions: ["complexite"],
    type: "vraifaux",
    affirmation: "Deux états bisimilaires d'une structure de Kripke satisfont les mêmes formules CTL.",
    juste: true,
    pourquoi: "La bisimulation préserve toute formule modale, et CTL, comme CTL*, ne distingue pas deux états bisimilaires. On vérifie donc une structure quotientée par la bisimulation, souvent bien plus petite.",
  },
  {
    id: "ctl35",
    niveau: 5,
    notions: ["lois", "global", "pieges"],
    type: "qcm",
    question: "Dans quel cas $EG(p ∧ q)$ et $EG p ∧ EG q$ ne sont-elles pas équivalentes ?",
    options: [
      { t: "Quand un chemin garde $p$ pour toujours et un autre garde $q$ pour toujours, sans qu'aucun garde les deux.", juste: true, pourquoi: "Les deux $EG$ de la conjonction sont vérifiées par deux chemins différents ; l'$EG$ de la conjonction exige le même chemin. Seul le sens $EG(p ∧ q) → EG p ∧ EG q$ est valide." },
      { t: "Jamais : $EG$ se distribue sur $∧$.", pourquoi: "C'est vrai de $AG$ ; mais *E* choisit un chemin à chaque fois, d'où l'échec." },
      { t: "Quand la structure est un arbre.", pourquoi: "La forme de la structure n'est pas en cause : c'est le choix du chemin." },
      { t: "Quand un seul chemin part de l'état.", pourquoi: "Avec un seul chemin, les deux $EG$ parlent du même chemin : les deux formules sont alors équivalentes." },
    ],
  },
  {
    id: "ctl38",
    niveau: 1,
    notions: ["syntaxe"],
    type: "nombre",
    question: "Combien de formules temporelles de base la syntaxe de la CTL compte-t-elle (un quantificateur de chemin suivi d'un opérateur de temps) ?",
    reponse: 8,
    pourquoi: "Deux quantificateurs (*A* et *E*) pour les quatre opérateurs $X$, $F$, $G$ et $U$ : 2 × 4 = 8 formules : $AX$, $EX$, $AF$, $EF$, $AG$, $EG$, $A[φ U ψ]$ et $E[φ U ψ]$.",
  },
  {
    id: "ctl39",
    niveau: 2,
    notions: ["lois", "futur"],
    type: "ctl",
    structure: structureX,
    formule: "AG EF p",
  },
  {
    id: "ctl40",
    niveau: 3,
    notions: ["global", "points-fixes"],
    type: "ctl",
    structure: structureU,
    formule: "EG p",
  },
  {
    id: "ctl41",
    niveau: 3,
    notions: ["ltl-ctl", "traduction"],
    type: "vraifaux",
    affirmation: "La formule LTL $G(p → F q)$ et la formule CTL $AG(p → AF q)$ disent la même chose sur toute structure : « sur tout chemin, toute occurrence de $p$ est suivie de $q$ ».",
    juste: true,
    pourquoi: "C'est l'un des cas où les deux logiques se recoupent : la formule CTL est celle qu'on obtient en préfixant chaque opérateur de la formule LTL d'un quantificateur *A*, et ici cela ne change pas le sens. Ce n'est pas vrai de toutes les formules (voir *A(F G p)*).",
  },
  {
    id: "ctl42",
    niveau: 4,
    notions: ["equite", "proprietes"],
    type: "qcm",
    question: "Que change la CTL équitable par rapport à la CTL ?",
    options: [
      { t: "Les quantificateurs de chemins ne portent plus que sur les chemins qui visitent infiniment souvent chaque ensemble d'états équitable.", juste: true, pourquoi: "C'est la définition d'Emerson et Lei (1985) : on garde la syntaxe de la CTL et on change la sémantique des quantificateurs, ce qui permet d'écarter les chemins injustes sans quitter la CTL." },
      { t: "Elle ajoute les opérateurs $F$ et $G$ sans quantificateur.", pourquoi: "C'est CTL∗ : la CTL équitable garde la syntaxe de la CTL." },
      { t: "Elle remplace les états par des chemins.", pourquoi: "Les formules restent évaluées en un état." },
      { t: "Elle rend la vérification indécidable.", pourquoi: "Elle reste décidable et polynomiale : on cherche les composantes fortement connexes qui rencontrent chaque contrainte." },
    ],
  },
  {
    id: "ctl43",
    niveau: 4,
    notions: ["ctl-etoile", "ltl-ctl"],
    type: "qcm",
    question: "Laquelle de ces formules de CTL∗ n'a d'équivalent ni en LTL ni en CTL ?",
    options: [
      { t: "*E(G F p)* : il existe un chemin où $p$ revient infiniment souvent.", juste: true, pourquoi: "Elle est existentielle, donc hors de la LTL ; et l'infinie récurrence sur un chemin choisi est hors de la CTL (c'est ce que sait dire la CTL équitable)." },
      { t: "*A(G F p)* : sur tout chemin, $p$ revient infiniment souvent.", pourquoi: "Elle est de la forme *A*ψ avec ψ de LTL : c'est une formule de LTL ($G F p$)." },
      { t: "$AG EF p$", pourquoi: "C'est une formule de CTL, par définition." },
      { t: "$EF p$", pourquoi: "C'est une formule de CTL, par définition." },
    ],
  },
  {
    id: "ctl44",
    niveau: 5,
    notions: ["ctl-etoile", "complexite"],
    type: "vraifaux",
    affirmation: "La logique CTL⁺, qui autorise des conjonctions de formules de chemin sous un quantificateur (comme *E(F p ∧ F q)*), est strictement plus expressive que la CTL.",
    juste: false,
    pourquoi: "Emerson et Halpern (1985) montrent que toute formule de CTL⁺ a un équivalent en CTL, par exemple *E(F p ∧ F q)* ≡ $EF(p ∧ EF q) ∨ EF(q ∧ EF p)$. La différence est de **concision** : la traduction peut faire exploser la taille de la formule (Wilke, 1999).",
  },
  {
    id: "ctl36",
    niveau: 5,
    notions: ["pieges", "kripke"],
    type: "ctl",
    structure: { etats: ["u", "v", "w"], transitions: [["u", "v"], ["u", "w"], ["v", "v"], ["w", "w"]], etiquettes: { u: [], v: ["p"], w: ["q"] }, initiaux: ["u"] },
    formule: "AX(p ∨ q) ∧ ¬(AX p ∨ AX q)",
  },
  {
    id: "ctl37",
    niveau: 5,
    notions: ["equite", "proprietes"],
    type: "ctl",
    structure: structureGuichet,
    formule: "AG(r → AF a) ∨ EF a",
  },
  {
    id: "ctl50",
    niveau: 2,
    notions: ["accessibilite", "proprietes"],
    type: "ctl",
    structure: structureBoucle,
    formule: "EF b",
  },
  {
    id: "ctl51",
    niveau: 3,
    notions: ["accessibilite", "proprietes"],
    type: "ctl",
    structure: structureBoucle,
    formule: "AF b",
  },
  {
    id: "ctl52",
    niveau: 2,
    notions: ["accessibilite"],
    type: "qcm",
    question: "Un cours dit : « l'état b est accessible depuis l'état initial ». Quelle lecture est une inévitabilité, et non une simple possibilité ?",
    options: [
      { t: "$AF b$ : sur tous les chemins, $b$ finit par arriver.", juste: true, pourquoi: "L'inévitabilité quantifie sur tous les chemins ; dans la structure à boucle, elle échoue en s0." },
      { t: "$EF b$ : sur au moins un chemin, $b$ arrive.", pourquoi: "C'est l'atteignabilité, ou possibilité." },
      { t: "$EG b$ : sur un chemin, $b$ reste vraie.", pourquoi: "Cette formule parle d'un invariant sur un chemin." },
      { t: "$AG b$ : $b$ est toujours vraie.", pourquoi: "Elle dit que $b$ est vraie dans tous les états atteignables, ce qui est bien plus fort." },
    ],
  },
  {
    id: "ctl53",
    niveau: 3,
    notions: ["accessibilite"],
    type: "vraifaux",
    affirmation: "Si $AF b$ est vraie en un état, alors $EF b$ l'est aussi.",
    juste: true,
    pourquoi: "Si $b$ finit par arriver sur tous les chemins, elle arrive en particulier sur un chemin (il en existe un, la relation étant totale). La réciproque est fausse, comme le montre l'état initial de la structure à boucle.",
  },
];

brut.exercices = [...exercices].sort((a, b) => a.niveau - b.niveau).map((e) => ({ ...e, l: "ctl" as const }));

export const ctl: Chapitre = { ...brut, l: "ctl" };
