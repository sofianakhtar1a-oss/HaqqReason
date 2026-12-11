import type { Chapitre } from "../types";
import type { ModeleIntSaisi } from "../types-valeurs";

/** Un arbre à trois feuilles : p, q et r sont vraies chacune dans une seule feuille. */
const troisFeuilles: ModeleIntSaisi = {
  mondes: ["w0", "w1", "w2", "w3"],
  ordre: [["w0", "w1"], ["w0", "w2"], ["w0", "w3"]],
  valuation: { p: ["w1"], q: ["w2"], r: ["w3"] },
};

export const godelPost: Chapitre = {
  id: "godel-post",
  titre: "Gödel, Post et les logiques à n valeurs",
  resume: "Post et la négation cyclique, la complétude fonctionnelle (Słupecki), les fonctions de Sheffer à n valeurs, Gödel et l'impossibilité d'une matrice finie pour l'intuitionnisme.",
  notions: [
    { id: "post", nom: "Post (1921) : les systèmes à m valeurs et la négation cyclique" },
    { id: "post-lois", nom: "Lois de Post : tiers exclu généralisé et perte de p → p" },
    { id: "completude", nom: "Complétude fonctionnelle" },
    { id: "post-thm", nom: "Le théorème de Post : ¬ cyclique et ∨ suffisent" },
    { id: "slupecki", nom: "Słupecki (1936, 1939) : Ł3 n'est pas fonctionnellement complète" },
    { id: "sheffer", nom: "Fonctions de Sheffer à n valeurs : Webb" },
    { id: "godel-n", nom: "Les matrices Gn de Gödel (1932)" },
    { id: "godel-taut", nom: "Les tautologies de Gn : une chaîne strictement décroissante" },
    { id: "pigeons", nom: "Le principe des tiroirs et l'impossibilité d'une matrice finie" },
    { id: "jaskowski", nom: "Jaśkowski (1936) et la logique de Gödel-Dummett LC" },
    {
      "id": "trois-fleches",
      "nom": "Trois implications (Kleene, Łukasiewicz, Gödel) et leurs négations"
    },
  ],
  sections: [
    {
      id: "post",
      titre: "Post et la négation cyclique",
      blocs: [
        {
          b: "histoire",
          titre: "Emil Post, 1921",
          t: "Dans *Introduction to a general theory of elementary propositions* (*American Journal of Mathematics* 43), Emil Post étudie, en même temps qu'il établit la complétude de la logique propositionnelle classique, des systèmes de tables à m valeurs. Son but est mathématique : il généralise les tables sans y chercher de motif philosophique. Rosenbloom (1942) en tirera les *algèbres de Post*.",
        },
        {
          b: "def",
          titre: "les systèmes de Post",
          t: [
            "Le système de Post à n valeurs a pour valeurs 0, 1/(n − 1), …, 1 (seule 1 est désignée). La disjonction est le maximum, la conjonction le minimum, et la négation est **cyclique** : elle fait passer chaque valeur à la suivante, la plus haute retombant sur 0.",
            "Dans la convention du moteur de ce cours, ¬a monte d'un cran, et ¬1 = 0. Post écrivait la négation dans l'autre sens (elle fait descendre d'un cran) ; chacune se déduit de l'autre en la répétant n − 1 fois, donc cela ne change pas ce qu'on sait définir. L'implication est définie par $p → q ≝ ¬p ∨ q$.",
          ],
        },
        {
          b: "table-n",
          matrice: "P3",
          f: ["¬p", "¬¬p", "p → q"],
          legende: "Post à trois valeurs : ¬ envoie 0 sur ½, ½ sur 1, 1 sur 0.",
        },
        {
          b: "p",
          t: "Avec deux valeurs, c'est la logique classique. Avec trois ou plus, la matrice n'est plus normale (voir le chapitre « Pourquoi plus de deux valeurs ? ») : la négation de 0 n'est pas 1. Les lois classiques tombent, parfois de façon inattendue.",
        },
        {
          b: "thm",
          nom: "Le tiers exclu généralisé",
          t: "Dans le système de Post à n valeurs, la formule *p ∨ ¬p ∨ ¬¬p ∨ … ∨ ¬ⁿ⁻¹p* (n termes) est une tautologie. En revanche $p ∨ ¬p$ n'en est pas une dès que n ≥ 3, et $p → p$, qui vaut $¬p ∨ p$, non plus.",
          preuve: "En répétant la négation, les n termes parcourent les n valeurs du cycle, dont la plus haute, 1 : le maximum vaut 1. Pour $p ∨ ¬p$, et donc pour $p → p$, on prend p = 0 : ¬0 = 1/(n − 1) et le maximum de 1/(n − 1) et 0 n'est pas 1 si n ≥ 3.",
        },
        {
          b: "table-n",
          matrice: "P3",
          f: ["p ∨ ¬p ∨ ¬¬p", "p → p"],
          legende: "Pour n = 3 : la formule à trois termes est une tautologie, $p → p$ ne l'est pas.",
        },
        {
          b: "rem",
          t: "Pour n = 2 on retrouve exactement le tiers exclu : $p ∨ ¬p$. Le tiers exclu apparaît ainsi comme le premier cas d'une famille, et la « loi à n termes » exprime que toute phrase a l'une des n valeurs.",
        },
      ],
    },
    {
      id: "completude",
      titre: "Complétude fonctionnelle",
      blocs: [
        {
          b: "def",
          titre: "complétude fonctionnelle",
          t: "Un ensemble de connecteurs est **fonctionnellement complet** (pour une matrice à n valeurs) quand toute fonction de nᵏ vers n, pour tout k, est la table d'une formule construite avec eux. En logique classique, {¬, ∧} l'est (voir le chapitre « Fonctions de vérité, connecteurs et circuits » de la logique « Logique propositionnelle »). Avec n valeurs, il y a n^(n^k) fonctions d'arité k : la complétude est un fait fort.",
        },
        {
          b: "thm",
          nom: "Post (1921)",
          t: "Dans le système de Post à n valeurs, $¬$ (cyclique) et $∨$ forment un ensemble fonctionnellement complet.",
          preuve: "Esquisse. Les itérés de ¬ parcourent le cycle des n valeurs, donc *p ∨ ¬p ∨ … ∨ ¬ⁿ⁻¹p* vaut toujours 1 : on obtient la constante 1, puis toutes les autres par ¬. Ensuite, *p ∨ ¬p ∨ … ∨ ¬ᵏp* vaut min(1, a + k/(n − 1)) ; pour k = n − 2, sa négation vaut 1 si a = 0 et 0 sinon : c'est la fonction J₀, et J_i(x) s'obtient en l'appliquant à ¬ⁿ⁻ⁱx (J_i vaut 1 si x vaut i/(n − 1), et 0 sinon). On définit alors le minimum à partir de ¬, ∨ et des J_i (point technique, que nous admettons). Toute fonction f de k arguments est enfin la disjonction, sur les k-uplets (a₁, …, a_k), des conjonctions J_{a₁}(x₁) ∧ … ∧ J_{a_k}(x_k) ∧ c, où c est la constante f(a₁, …, a_k) : c'est la forme normale disjonctive généralisée.",
        },
        {
          b: "p",
          t: "Les logiques de Łukasiewicz, Kleene, Bochvar et Gödel ne sont pas fonctionnellement complètes à trois valeurs. La raison est la même pour toutes : leurs tables envoient les valeurs classiques sur des valeurs classiques. Si on donne 1 et 0 aux variables, toute formule prend 1 ou 0, ce qui interdit de définir une fonction comme la constante ½.",
        },
        {
          b: "thm",
          nom: "Słupecki (1936)",
          t: "Ł3 n'est pas fonctionnellement complète : parmi les 27 fonctions unaires à trois valeurs, 12 seulement y sont définissables, celles qui envoient 0 et 1 sur 0 ou 1. Si on ajoute à Ł3 l'opérateur T de valeur constante ½ (ou une constante), on obtient un système complet.",
          preuve: "Les tables de ¬ et de → envoient {0, 1} dans {0, 1} : par récurrence, toute formule le fait. Une fonction unaire f définissable a donc f(0), f(1) ∈ {0, 1} et f(½) quelconque : 2 × 2 × 3 = 12 fonctions. La constante ½ ne l'est pas. La complétude de Ł3 + T résulte du critère de Słupecki ci-dessous.",
        },
        {
          b: "thm",
          nom: "Critère de Słupecki (1939)",
          t: "Un ensemble de fonctions sur k ≥ 3 valeurs est fonctionnellement complet si et seulement s'il définit toutes les fonctions unaires et au moins une fonction d'arité 2 ou plus qui dépend de deux arguments au moins et prend les k valeurs.",
        },
        {
          b: "rem",
          t: "Rosser et Turquette (1952, *Many-valued logics*) donnent un autre moyen de rendre complète une logique à n valeurs : y ajouter des opérateurs J_i. Le critère de Słupecki ramène le problème aux fonctions unaires : on vérifie qu'on les définit toutes, puis qu'on dispose d'une fonction binaire essentielle et surjective. Pour Post à trois valeurs, ¬ et ∨ définissent bien les 27 fonctions unaires (un calcul de clôture le confirme).",
        },
        {
          b: "h",
          t: "Les fonctions de Sheffer à n valeurs",
        },
        {
          b: "p",
          t: "En logique classique, une seule fonction binaire suffit : la barre ↑ ou la flèche de Peirce ↓ (voir le chapitre « Les connecteurs, un par un » de la logique « Logique propositionnelle »). On parle de fonction de Sheffer à n valeurs. En 1935, Webb a donné une famille pour tout n : la fonction w(a, b) = max(a, b) + 1 modulo n. Dans le système de Post, c'est exactement $¬(p ∨ q)$, donc la flèche de Peirce $p ↓ q$ de la matrice Pn. Pour n = 2, c'est la flèche de Peirce classique.",
        },
        {
          b: "table-n",
          matrice: "P3",
          f: ["p ↓ q"],
          legende: "La fonction de Webb à trois valeurs : $¬(p ∨ q)$ dans le système de Post.",
        },
        {
          b: "thm",
          nom: "Fonctions de Sheffer à trois valeurs",
          t: "Sur 19 683 fonctions binaires à trois valeurs, 3 774 sont des fonctions de Sheffer. Il n'y en a que deux avec deux valeurs, ↑ et ↓.",
          preuve: "Par le critère de Słupecki, une fonction binaire f est de Sheffer si elle prend les trois valeurs, dépend de ses deux arguments et engendre, par composition, les 27 fonctions unaires. On le vérifie par calcul des clôtures pour chacune des 19 683 fonctions : 3 774 y satisfont. Pour la fonction de Webb, w(x, x) = x + 1 est la négation cyclique, et en la répétant n − 1 fois sur w(x, y) on obtient max(x, y) : on définit ¬ et ∨, donc tout, par le théorème de Post.",
        },
      ],
    },
    {
      id: "godel",
      titre: "Gödel et les matrices finies",
      blocs: [
        {
          b: "histoire",
          titre: "Gödel, 1932",
          t: "Dans une note de deux pages, *Zum intuitionistischen Aussagenkalkül* (*Anzeiger der Akademie der Wissenschaften in Wien* 69), Kurt Gödel montre que la logique intuitionniste propositionnelle n'a pas de matrice finie caractéristique : aucune matrice finie n'a pour tautologies exactement les théorèmes intuitionnistes. Pour cela il introduit les matrices Gn. Les conséquences philosophiques sont fortes : l'intuitionnisme de Brouwer ne se laisse pas décrire comme une logique à n valeurs.",
        },
        {
          b: "def",
          titre: "les matrices Gn",
          t: "**Gn** a pour valeurs 0, 1/(n − 1), …, 1, seule 1 est désignée ; $p ∧ q$ est le minimum, $p ∨ q$ le maximum ; $p → q$ vaut 1 si a ≤ b, et b sinon ; $¬p$ s'obtient comme $p → ⊥$ : il vaut 1 si a = 0, et 0 sinon. G2 est la logique classique.",
        },
        {
          b: "matrice",
          matrice: "G3",
          operateurs: ["imp"],
          legende: "L'implication de Gödel à trois valeurs : contrairement à celle de Łukasiewicz, quand a > b elle vaut b, non 1 − a + b.",
        },
        {
          b: "table-n",
          matrice: "G3",
          f: ["¬p", "p ∨ ¬p", "¬¬p → p"],
          legende: "Dans G3, ¬½ = 0, donc ¬¬½ = 1 : le tiers exclu et l'élimination de la double négation tombent.",
        },
        {
          "b": "h",
          "t": "Trois implications, trois négations : même signe, trois tables"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "→ de Kleene : ¬p ∨ q",
              "t": "Elle se définit avec ¬ et ∨ : ½ → ½ = ½ et ½ → 0 = ½. Aucune tautologie."
            },
            {
              "titre": "→ de Łukasiewicz : min(1, 1 − a + b)",
              "t": "Elle mesure la perte de vérité : ½ → ½ = 1, ½ → 0 = ½. Elle a des tautologies, dont p → p."
            },
            {
              "titre": "→ de Gödel : 1 si a ≤ b, sinon b",
              "t": "Elle est le **résidu** du minimum : ½ → ½ = 1, mais ½ → 0 = 0. Elle ne mesure aucune perte : dès que la vérité baisse, elle prend la valeur du conséquent."
            },
            {
              "titre": "Leurs négations",
              "t": "Kleene et Łukasiewicz : ¬a = 1 − a, donc ¬½ = ½. Gödel : ¬p abrège p → ⊥, donc ¬½ = 0 et ¬¬½ = 1 (« tout ou rien »). Post : négation cyclique, qui fait monter d'un cran."
            },
            {
              "titre": "Une formule pour les séparer",
              "t": "Prends p = ½ et la formule $p → ¬p$ : K3 rend ½, Ł3 rend 1, G3 rend 0. Trois logiques, un même signe →, trois valeurs."
            },
            {
              "titre": "Et l'implication classique ?",
              "t": "Sur {0, 1}, les trois tables coïncident avec l'implication classique ($¬p ∨ q$) : elles ne se séparent qu'avec des valeurs intermédiaires."
            }
          ]
        },
        {
          b: "p",
          t: "Chaque Gn est une chaîne finie qui forme une algèbre de Heyting : tout théorème intuitionniste y est une tautologie. Mais Gn en valide davantage, et les logiques Gn forment une chaîne **strictement décroissante** : les tautologies de G3 contiennent celles de G4, qui contiennent celles de G5… Leur intersection est la logique de Gödel-Dummett.",
        },
        {
          b: "def",
          titre: "les formules à tiroirs",
          t: "Pour n ≥ 2, on note $F_n$ la disjonction, pour 1 ≤ i < j ≤ n + 1, des biconditionnels $p_i ↔ p_j$ entre n + 1 variables. Pour n = 2 : $(p ↔ q) ∨ (p ↔ r) ∨ (q ↔ r)$.",
        },
        {
          b: "thm",
          nom: "Principe des tiroirs",
          t: "Pour toute matrice M à n valeurs dont les tautologies contiennent $(p ↔ p) ∨ q$, la formule $F_n$ est une tautologie de M.",
          preuve: "Sous une valuation v, deux des n + 1 variables p_i et p_j ont la même valeur (principe des tiroirs). Substituons p_i à p_j dans $F_n$ : le résultat contient le disjoint $p_i ↔ p_i$, donc est une tautologie de M par hypothèse, et sa valeur sous v est la valeur de $F_n$ sous v (la valeur ne dépend que de celle des variables). Donc $F_n$ est désignée sous v.",
        },
        {
          b: "table-n",
          matrice: "G3",
          f: ["(p ↔ q) ∨ (p ↔ r) ∨ (p ↔ s) ∨ (q ↔ r) ∨ (q ↔ s) ∨ (r ↔ s)"],
          legende: "F₃ avec quatre variables : valide dans G3 (qui n'a que trois valeurs), car deux variables partagent forcément leur valeur.",
        },
        {
          b: "thm",
          nom: "Gödel (1932) : pas de matrice finie pour l'intuitionnisme",
          t: "Il n'existe aucune matrice finie dont les tautologies soient exactement les théorèmes de la logique intuitionniste propositionnelle. Les tautologies de Gn+1 sont strictement incluses dans celles de Gn, et la chaîne ne se stabilise pas.",
          preuve: "Supposons une matrice à n valeurs caractéristique de la logique intuitionniste. Comme $(p ↔ p) ∨ q$ est démontrable intuitionnistement, elle est une tautologie de cette matrice, donc $F_n$ aussi, par le principe des tiroirs. Or $F_n$ n'est pas démontrable intuitionnistement : prenons un modèle de Kripke dont la racine voit n + 1 feuilles w₁, …, w_{n+1}, avec p_i vraie seulement dans w_i. À la racine, aucun $p_i ↔ p_j$ n'est forcé, puisque w_i force p_i mais non p_j. Donc la disjonction n'est pas forcée. D'où la contradiction. Pour la chaîne : $F_n$ est valide dans Gn, mais invalide dans Gn+1, où l'on donne aux n + 1 variables n + 1 valeurs distinctes ; chaque $p_i ↔ p_j$ vaut alors la plus petite des deux valeurs, qui est < 1.",
        },
        {
          b: "kripke-int",
          modele: troisFeuilles,
          formules: ["(p ↔ q) ∨ (p ↔ r) ∨ (q ↔ r)", "p ↔ q", "p → q"],
          titre: "Un modèle de Kripke qui réfute F₂",
          legende: "À la racine w0, la disjonction n'est pas forcée : aucun des biconditionnels ne l'est. Voir la logique « Logique intuitionniste ».",
        },
        {
          b: "rem",
          titre: "Jaśkowski et Dummett",
          t: "Si aucune matrice finie ne suffit, une *suite* de matrices finies y arrive : Jaśkowski (1936) construit une suite de matrices finies dont les tautologies communes sont exactement les théorèmes de la logique intuitionniste. La logique propositionnelle intuitionniste a d'ailleurs la propriété du modèle fini (des modèles de Kripke finis), donc est décidable. Dummett (1959) montre que l'intersection des tautologies des Gn est la logique **LC**, qu'on obtient en ajoutant aux axiomes intuitionnistes la formule de prélinéarité $(p → q) ∨ (q → p)$ ; c'est aussi la logique de la matrice de Gödel sur [0, 1]. La logique de Gödel est aussi l'une des trois grandes logiques floues (voir la logique « Logique floue »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Łukasiewicz", t: "Négation 1 − a, implication min(1, 1 − a + b) : continue. Ses tautologies deviennent plus faibles quand les valeurs se multiplient, mais selon la divisibilité." },
            { titre: "Kleene, Bochvar", t: "Tables du calcul partiel ; aucune tautologie. Pas de complétude fonctionnelle." },
            { titre: "Gödel", t: "Implication résiduée de l'ordre ; négation « tout ou rien » ; chaîne de logiques strictement décroissante ; liée à l'intuitionnisme." },
            { titre: "Post", t: "Négation cyclique ; complétude fonctionnelle ; origine des algèbres de Post et de la fonction de Webb." },
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "g01", niveau: 1, notions: ["godel-n"], type: "table-n", matrice: "G3", formules: ["p → q"], consigne: "Complète la table de l'implication de Gödel à trois valeurs." },
    { id: "g02", niveau: 1, notions: ["godel-n"], type: "valeur-n", matrice: "G3", formule: "¬p", valuation: { p: "½" } },
    { id: "g03", niveau: 1, notions: ["godel-n"], type: "valeur-n", matrice: "G3", formule: "p → q", valuation: { p: "1", q: "½" } },
    { id: "g04", niveau: 1, notions: ["post"], type: "valeur-n", matrice: "P3", formule: "¬p", valuation: { p: "0" } },
    { id: "g05", niveau: 1, notions: ["post"], type: "valeur-n", matrice: "P3", formule: "¬¬p", valuation: { p: "½" } },
    { id: "g06", niveau: 2, notions: ["post"], type: "table-n", matrice: "P3", formules: ["¬p", "¬¬p"], consigne: "Complète la table des deux premières puissances de la négation cyclique." },
    { id: "g07", niveau: 2, notions: ["post-lois"], type: "tautologie-n", matrice: "P3", formule: "p ∨ ¬p ∨ ¬¬p" },
    { id: "g08", niveau: 2, notions: ["post-lois"], type: "tautologie-n", matrice: "P3", formule: "p ∨ ¬p" },
    { id: "g09", niveau: 2, notions: ["post-lois"], type: "tautologie-n", matrice: "P3", formule: "p → p" },
    { id: "g10", niveau: 2, notions: ["godel-taut"], type: "tautologie-n", matrice: "G3", formule: "¬(p ∧ ¬p)" },
    { id: "g11", niveau: 2, notions: ["godel-taut"], type: "tautologie-n", matrice: "G3", formule: "¬¬p → p" },
    { id: "g12", niveau: 2, notions: ["godel-taut"], type: "tautologie-n", matrice: "G3", formule: "(p → q) ∨ (q → p)" },
    { id: "g22", niveau: 2, notions: ["sheffer", "completude"], type: "nombre", question: "Combien de fonctions de Sheffer y a-t-il en logique classique à deux valeurs ?", reponse: 2, pourquoi: "Seules la barre de Sheffer ↑ et la flèche de Peirce ↓ engendrent tous les connecteurs." },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "trois-fleches"
      ],
      "type": "valeur-n",
      "matrice": "K3",
      "formule": "p → ¬p",
      "valuation": {
        "p": "½"
      },
      "consigne": "Dans K3, p → ¬p pour p = ½."
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "trois-fleches"
      ],
      "type": "valeur-n",
      "matrice": "L3",
      "formule": "p → ¬p",
      "valuation": {
        "p": "½"
      },
      "consigne": "Même formule, dans Ł3 : valeur pour p = ½."
    },
    { id: "g13", niveau: 3, notions: ["godel-n", "godel-taut"], type: "tautologie-n", matrice: "G3", formule: "p ∨ ¬p" },
    { id: "g14", niveau: 3, notions: ["pigeons"], type: "tautologie-n", matrice: "classique", formule: "(p ↔ q) ∨ (p ↔ r) ∨ (q ↔ r)" },
    { id: "g15", niveau: 3, notions: ["pigeons"], type: "tautologie-n", matrice: "G3", formule: "(p ↔ q) ∨ (p ↔ r) ∨ (q ↔ r)" },
    { id: "g19", niveau: 3, notions: ["sheffer"], type: "valeur-n", matrice: "P3", formule: "p ↓ q", valuation: { p: "0", q: "½" } },
    { id: "g20", niveau: 3, notions: ["sheffer"], type: "table-n", matrice: "P3", formules: ["p ↓ q"], consigne: "Complète la table de la fonction de Webb à trois valeurs." },
    { id: "g21", niveau: 3, notions: ["sheffer"], type: "nombre", question: "Combien de fonctions de Sheffer y a-t-il parmi les 19 683 fonctions binaires à trois valeurs ?", reponse: 3774, pourquoi: "On les compte avec le critère de Słupecki : surjective, dépendant de ses deux arguments, et engendrant les 27 fonctions unaires. Il y en a 3 774." },
    { id: "g23", niveau: 3, notions: ["completude"], type: "qcm", question: "Pourquoi K3, Ł3, B3 et G3 ne sont-elles pas fonctionnellement complètes ?", options: [
      { t: "Leurs connecteurs envoient les valeurs classiques sur des valeurs classiques : on ne peut pas définir la constante ½", juste: true, pourquoi: "Avec 1 et 0 pour toute variable, toute formule vaut 1 ou 0." },
      { t: "Elles n'ont pas de négation", pourquoi: "Chacune a une négation." },
      { t: "Elles ont trop de valeurs désignées", pourquoi: "Elles n'en ont qu'une." },
      { t: "Leurs tables ne sont pas vérifonctionnelles", pourquoi: "Ce sont des tables, donc vérifonctionnelles." },
    ] },
    { id: "g24", niveau: 3, notions: ["slupecki"], type: "nombre", question: "Combien de fonctions unaires à trois valeurs sont définissables dans Ł3 ?", reponse: 12, pourquoi: "Il faut f(0), f(1) ∈ {0, 1} (2 × 2 choix) et f(½) quelconque (3 choix) : 12." },
    { id: "g25", niveau: 3, notions: ["slupecki"], type: "vraifaux", affirmation: "La fonction constante ½ est définissable dans Ł3.", juste: false, pourquoi: "Toute formule de Ł3 envoie {0, 1} dans {0, 1}. Une formule constante de valeur ½ devrait valoir ½ aussi pour p = 1." },
    { id: "g28", niveau: 3, notions: ["post"], type: "qcm", question: "Que fait la négation cyclique de Post (convention du cours) sur trois valeurs ?", options: [
      { t: "0 → ½, ½ → 1, 1 → 0", juste: true, pourquoi: "Elle monte d'un cran, la valeur la plus haute retombant à 0." },
      { t: "0 → 1, ½ → ½, 1 → 0", pourquoi: "C'est la négation de Łukasiewicz et de Kleene." },
      { t: "0 → 1, ½ → 0, 1 → 0", pourquoi: "C'est la négation de Gödel." },
      { t: "Elle laisse tout inchangé", pourquoi: "Ce serait l'identité." },
    ] },
    { id: "g29", niveau: 3, notions: ["godel-n", "godel-taut"], type: "vraifaux", affirmation: "Toute formule démontrable en logique intuitionniste est une tautologie de G3.", juste: true, pourquoi: "G3 est une chaîne, donc une algèbre de Heyting : elle valide les théorèmes intuitionnistes. Elle en valide davantage, comme $(p → q) ∨ (q → p)$." },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "trois-fleches"
      ],
      "type": "valeur-n",
      "matrice": "G3",
      "formule": "p → ¬p",
      "valuation": {
        "p": "½"
      },
      "consigne": "Même formule, dans G3 : valeur pour p = ½."
    },
    {
      "id": "sg4",
      "niveau": 3,
      "notions": [
        "trois-fleches"
      ],
      "type": "qcm",
      "question": "Quelle négation donne ¬½ = 0 ?",
      "options": [
        {
          "t": "Celle de Gödel, qui abrège p → ⊥",
          "juste": true,
          "pourquoi": "Dans Gn, ¬a vaut 1 si a = 0 et 0 sinon : ¬½ = 0."
        },
        {
          "t": "Celle de Łukasiewicz",
          "pourquoi": "Elle vaut 1 − a : ¬½ = ½."
        },
        {
          "t": "Celle de Kleene",
          "pourquoi": "Elle vaut aussi 1 − a : ¬½ = ½."
        },
        {
          "t": "Celle de Post à trois valeurs",
          "pourquoi": "La négation cyclique de Post envoie ½ sur 1."
        }
      ]
    },
    { id: "g16", niveau: 4, notions: ["pigeons", "godel-taut"], type: "tautologie-n", matrice: "G3", formule: "(p ↔ q) ∨ (p ↔ r) ∨ (p ↔ s) ∨ (q ↔ r) ∨ (q ↔ s) ∨ (r ↔ s)" },
    { id: "g17", niveau: 4, notions: ["pigeons", "godel-taut"], type: "tautologie-n", matrice: "G4", formule: "(p ↔ q) ∨ (p ↔ r) ∨ (p ↔ s) ∨ (q ↔ r) ∨ (q ↔ s) ∨ (r ↔ s)" },
    { id: "g18", niveau: 4, notions: ["pigeons"], type: "force", modele: troisFeuilles, formule: "(p ↔ q) ∨ (p ↔ r) ∨ (q ↔ r)", monde: "w0", consigne: "La disjonction est-elle forcée à la racine de cet arbre ?" },
    { id: "g26", niveau: 4, notions: ["slupecki", "completude"], type: "qcm", question: "Que dit le critère de Słupecki (k ≥ 3 valeurs) ?", options: [
      { t: "Un ensemble est complet s'il définit toutes les fonctions unaires et une fonction à deux arguments ou plus, essentielle et surjective", juste: true, pourquoi: "C'est l'énoncé du critère : il ramène la complétude aux fonctions unaires." },
      { t: "Un ensemble est complet s'il contient une négation et une implication", pourquoi: "Ł3 les contient et n'est pas complète." },
      { t: "Un ensemble est complet s'il a au moins trois valeurs désignées", pourquoi: "La complétude fonctionnelle ne dépend pas des valeurs désignées." },
      { t: "Un ensemble est complet s'il définit ½", pourquoi: "Il faut bien plus que cela." },
    ] },
    { id: "g27", niveau: 4, notions: ["post-thm"], type: "vraifaux", affirmation: "Dans le système de Post à n valeurs, la négation cyclique et la disjonction suffisent à définir toute fonction à n valeurs.", juste: true, pourquoi: "C'est le théorème de Post (1921) : constantes, fonctions J_i, puis forme normale disjonctive généralisée." },
    { id: "g30", niveau: 4, notions: ["godel-taut"], type: "qcm", question: "Quel est le lien entre les tautologies de G3 et de G4 ?", options: [
      { t: "Celles de G4 sont toutes dans G3, et l'inclusion est stricte", juste: true, pourquoi: "G3 est (à isomorphisme près) une sous-matrice de G4 ; et la formule à tiroirs à 4 variables est valide dans G3 mais non dans G4." },
      { t: "Elles sont les mêmes", pourquoi: "La formule à tiroirs les sépare." },
      { t: "Celles de G3 sont toutes dans G4", pourquoi: "C'est l'inclusion dans le mauvais sens." },
      { t: "Elles sont incomparables", pourquoi: "Pour Gödel, toute chaîne plus courte est une sous-matrice d'une plus longue." },
    ] },
    { id: "g31", niveau: 4, notions: ["pigeons", "godel-n"], type: "qcm", question: "Pourquoi la formule F_n n'est-elle pas démontrable en logique intuitionniste ?", options: [
      { t: "Un modèle de Kripke à n + 1 feuilles, où chaque variable est vraie dans une feuille seulement, ne la force pas à la racine", juste: true, pourquoi: "Aucun biconditionnel n'y est forcé à la racine : aucun disjoint non plus." },
      { t: "Parce qu'elle est fausse en logique classique", pourquoi: "Elle est classiquement valide : parmi n + 1 ≥ 3 variables, deux ont la même valeur de vérité." },
      { t: "Parce qu'elle contient ↔", pourquoi: "↔ est un connecteur intuitionniste usuel." },
      { t: "Parce qu'elle n'a pas de variable", pourquoi: "Elle en a n + 1." },
    ] },
    { id: "g34", niveau: 4, notions: ["post-thm", "sheffer"], type: "vraifaux", affirmation: "La fonction de Webb w(a, b) = max(a, b) + 1 modulo n suffit à définir la négation cyclique de Post.", juste: true, pourquoi: "w(x, x) = max(x, x) + 1 = x + 1 modulo n : c'est la négation cyclique." },
    { id: "g32", niveau: 5, notions: ["jaskowski", "pigeons"], type: "qcm", question: "Quel est le bon énoncé sur la logique intuitionniste et les matrices finies ?", options: [
      { t: "Aucune matrice finie ne la caractérise (Gödel), mais une suite de matrices finies y suffit (Jaśkowski)", juste: true, pourquoi: "Les tautologies communes de la suite de Jaśkowski sont exactement les théorèmes intuitionnistes." },
      { t: "Elle est caractérisée par G3", pourquoi: "G3 valide plus de formules, comme la prélinéarité." },
      { t: "Elle est caractérisée par Ł3", pourquoi: "Ł3 valide $¬¬p → p$, qui n'est pas intuitionniste." },
      { t: "Elle est classique", pourquoi: "Elle rejette le tiers exclu." },
    ] },
    { id: "g33", niveau: 5, notions: ["jaskowski"], type: "tautologie-n", matrice: "G3", formule: "(p → q) ∨ (q → r)", consigne: "Cette formule ressemble à la prélinéarité, mais elle compare p et q, puis q et r. Est-elle une tautologie de G3 ?" },
  ],
};
