import type { Chapitre } from "../types";

export const lukasiewicz: Chapitre = {
  id: "lukasiewicz",
  titre: "La logique de Łukasiewicz",
  resume: "Ł3 et son implication, ce qui tombe (tiers exclu, non-contradiction) et ce qui reste, Łn et Ł∞, axiomatisation de Wajsberg, théorème de McNaughton.",
  notions: [
    { id: "histoire", nom: "Łukasiewicz (1920, 1930) et Tarski : origine de Ł3" },
    { id: "tables", nom: "Les tables de Ł3 : ¬, ∧, ∨" },
    { id: "imp", nom: "L'implication de Łukasiewicz : min(1, 1 − a + b)" },
    { id: "defin", nom: "Définir ∨, ∧ et ↔ à partir de ¬ et →" },
    { id: "forts", nom: "Conjonction et disjonction fortes" },
    { id: "modal", nom: "Les opérateurs M (possible) et L (nécessaire) définis dans Ł3" },
    { id: "pertes", nom: "Tiers exclu et non-contradiction ne sont plus des tautologies" },
    { id: "restes", nom: "Ce qui reste : double négation, contraposition, linéarité" },
    { id: "contraction", nom: "La contraction et le modus ponens sous forme de formule échouent" },
    { id: "ln", nom: "Łn : les logiques à n valeurs" },
    { id: "inclusion", nom: "Comparer les Łn : sous-matrices et divisibilité" },
    { id: "linfini", nom: "Ł∞ : une infinité de valeurs" },
    { id: "mcnaughton", nom: "Les fonctions définissables : McNaughton" },
    { id: "wajsberg", nom: "Axiomatisation : Wajsberg, Łukasiewicz, Rose-Rosser, Chang" },
    { id: "limites", nom: "Limites philosophiques : vérifonctionnalité et vengeance du menteur" },
    {
      "id": "fortes",
      "nom": "Conjonction et disjonction fortes (⊗, ⊕) contre ∧ et ∨ (min, max)"
    },
  ],
  sections: [
    {
      id: "origine",
      titre: "La logique de 1920",
      blocs: [
        {
          b: "histoire",
          titre: "Łukasiewicz et l'école de Varsovie",
          t: [
            "En 1920, Jan Łukasiewicz publie la note qui introduit Ł3, motivée par les futurs contingents (voir le chapitre « Pourquoi plus de deux valeurs ? »). Dix ans plus tard, avec Alfred Tarski, il présente la famille complète des systèmes à n valeurs et à une infinité de valeurs (*Untersuchungen über den Aussagenkalkül*, 1930), et la même année, ses *Philosophische Bemerkungen zu mehrwertigen Systemen des Aussagenkalküls*. C'est dans ce travail que le mot « matrice » prend son sens technique.",
            "Łukasiewicz prenait pour connecteurs primitifs la négation et l'implication, qu'il écrivait en notation préfixée (N et C : « Cpq » pour $p → q$) ; sa notation sans parenthèses est l'ancêtre de ce qu'on appelle la notation polonaise.",
          ],
        },
        {
          b: "p",
          t: "Ł3 a trois valeurs, 1 (vrai), ½ (indéterminé, possible) et 0 (faux), et seule 1 est désignée. Les tables de $¬$, $∧$ et $∨$ sont celles du noyau vu au chapitre précédent : la négation envoie a sur 1 − a, la conjonction prend le minimum, la disjonction le maximum. Ce qui est propre à Ł3, c'est l'implication.",
        },
        {
          b: "def",
          titre: "l'implication de Łukasiewicz",
          t: "Dans Ł3, $p → q$ vaut min(1, 1 − a + b), où a et b sont les valeurs de $p$ et de $q$. Autrement dit, $p → q$ vaut 1 quand a ≤ b : l'implication est vraie dès que la vérité ne *baisse* pas de l'antécédent au conséquent. Sinon elle vaut 1 − (a − b), c'est-à-dire 1 moins la perte de vérité.",
        },
        {
          b: "matrice",
          matrice: "L3",
          operateurs: ["imp", "eq"],
          legende: "Les tables de l'implication et du biconditionnel de Ł3. Le biconditionnel vaut min(a → b, b → a), c'est-à-dire 1 − |a − b|.",
        },
        {
          b: "p",
          t: "Une différence décisive avec Kleene (chapitre suivant), qui a les mêmes $¬$, $∧$, $∨$ mais définit $p → q$ comme $¬p ∨ q$. Chez Kleene, ½ → ½ vaut ½ : il n'y a aucune tautologie, pas même $p → p$. Chez Łukasiewicz, ½ → ½ vaut 1, et $p → p$ est une tautologie. L'implication de Łukasiewicz est donc faite pour qu'il y ait des théorèmes.",
        },
        {
          b: "table-n",
          matrice: "L3",
          f: ["p → q", "p ↔ q"],
          legende: "Neuf lignes : l'implication ne vaut ½ que lorsque l'antécédent est supérieur au conséquent d'un demi-cran (1 → ½, ½ → 0).",
        },
        {
          b: "ex",
          titre: "lire ½ → 0",
          t: "Si p est « demain, il y aura une bataille » (indéterminée) et q une phrase fausse, « si p alors q » n'est ni vraie ni fausse : elle perd un demi-degré. En revanche, de la fausse à l'indéterminée, ou de l'indéterminée à l'indéterminée, la perte est nulle et l'implication est vraie.",
        },
      ],
    },
    {
      id: "definissabilite",
      titre: "Ce que ¬ et → définissent",
      blocs: [
        {
          b: "thm",
          nom: "Définition de ∨, ∧ et ↔",
          t: [
            "Dans Ł3, comme dans toute logique de Łukasiewicz, on peut définir les autres connecteurs à partir de $¬$ et de $→$ : $p ∨ q$ s'écrit $(p → q) → q$ ; $p ∧ q$ s'écrit $¬(¬p ∨ ¬q)$ ; $p ↔ q$ s'écrit $(p → q) ∧ (q → p)$.",
          ],
          preuve: "Si a ≤ b, a → b vaut 1 et (a → b) → b vaut 1 → b = b = max(a, b). Si a > b, a → b = 1 − a + b, et (1 − a + b) → b = min(1, 1 − (1 − a + b) + b) = min(1, a) = a = max(a, b). La conjonction se déduit par De Morgan, puisque 1 − max(1 − a, 1 − b) = min(a, b).",
        },
        {
          b: "formule",
          f: "(p → q) → q",
          legende: "Une définition de la disjonction : elle vaut le maximum des valeurs de p et de q.",
        },
        {
          b: "table-n",
          matrice: "L3",
          f: ["(p → q) → q", "p ∨ q"],
          legende: "Les deux colonnes sont identiques, ligne par ligne.",
        },
        {
          b: "h",
          t: "Deux conjonctions, deux disjonctions",
        },
        {
          b: "p",
          t: "Łukasiewicz a de plus deux autres connecteurs. La **conjonction forte** (notée ⊗ dans la littérature) s'écrit $¬(p → ¬q)$ et vaut max(0, a + b − 1) ; la **disjonction forte** s'écrit $¬p → q$ et vaut min(1, a + b). On les dit « fortes » parce que ½ ⊗ ½ vaut 0 et que ½ ⊕ ½ vaut 1, alors que min et max rendent ½. On peut lire la conjonction forte comme un « et » cumulatif : deux demi-vérités ne font pas une demi-vérité.",
        },
        {
          b: "piege",
          titre: "le ⊕ de Łukasiewicz n'est pas notre ⊕",
          t: "Dans ce cours, le symbole ⊕ du langage désigne l'ou exclusif. Il ne faut pas le confondre avec la disjonction forte de Łukasiewicz, qu'on écrit ici $¬p → q$.",
        },
        {
          b: "table-n",
          matrice: "L3",
          f: ["¬(p → ¬q)", "¬p → q"],
          legende: "La conjonction forte (avec p = q = ½ : 0) et la disjonction forte (avec p = q = ½ : 1).",
        },
        {
          "b": "h",
          "t": "∧ et ⊗, ∨ et ⊕ : ne pas confondre le faible et le fort"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "∧ : la conjonction « faible »",
              "t": "$p ∧ q$ vaut min(a, b). Elle est **idempotente** : $p ∧ p$ a la valeur de $p$, et ½ ∧ ½ = ½."
            },
            {
              "titre": "⊗ : la conjonction « forte »",
              "t": "$¬(p → ¬q)$ vaut max(0, a + b − 1). Elle n'est **pas** idempotente : ½ ⊗ ½ = 0. Les deux copies de ½ se cumulent et ne font plus rien."
            },
            {
              "titre": "∨ : la disjonction « faible »",
              "t": "$p ∨ q$ vaut max(a, b) : ½ ∨ ½ = ½."
            },
            {
              "titre": "⊕ : la disjonction « forte »",
              "t": "$¬p → q$ vaut min(1, a + b) : ½ ⊕ ½ = 1. Avec q = p, on obtient $¬p → p$ : c'est le « possible » de Tarski, qui est vrai dès que $p$ l'est un peu."
            },
            {
              "titre": "Où ça se joue",
              "t": "Sur 0 et 1, le faible et le fort coïncident, et la logique classique n'a qu'une conjonction. Il faut ½ pour les séparer : c'est pourquoi on écrit « et » en deux façons seulement dans les logiques à plus de deux valeurs."
            },
            {
              "titre": "Même signe, autre contexte",
              "t": "En logique linéaire, ⊗ est aussi une conjonction forte (multiplicative), distincte de & (additive) ; en logique de la pertinence, la fusion se note ∘ ou ⊗ (voir la logique de la pertinence) ; en logique floue, ⊗ désigne une t-norme quelconque, et ⊕ une t-conorme (chapitre « Normes triangulaires et implications » de la logique floue). Et le ⊕ de la logique propositionnelle est le ou exclusif."
            }
          ]
        },
        {
          b: "h",
          t: "Possible et nécessaire",
        },
        {
          b: "p",
          t: "Łukasiewicz voulait des modalités : une phrase est *possible* si elle n'est pas fausse, et *nécessaire* si elle est vraie. Les deux se définissent dans Ł3. Tarski remarque que $¬p → p$ suffit à exprimer le possible : elle vaut min(1, 2a), donc 1 pour a = 1 et a = ½, et 0 pour a = 0. Le nécessaire s'obtient par dualité : $¬(p → ¬p)$ ne vaut 1 que pour a = 1.",
        },
        {
          b: "table-n",
          matrice: "L3",
          f: ["¬p → p", "¬(p → ¬p)"],
          legende: "Mp = $¬p → p$ (possible) et Lp = $¬(p → ¬p)$ (nécessaire).",
        },
        {
          b: "rem",
          t: "Ces modalités sont des fonctions de la valeur de $p$, non des quantificateurs sur des mondes : elles ne coïncident pas avec la logique modale usuelle (voir la logique « Logique modale »). Dans Ł3, $p$ et $¬p$ peuvent être toutes deux possibles (pour p = ½), et leur conjonction $p ∧ ¬p$ a la valeur ½, donc aussi possible : ce défaut a été souvent critiqué.",
        },
      ],
    },
    {
      id: "pertes",
      titre: "Ce qui tombe, ce qui reste",
      blocs: [
        {
          b: "p",
          t: "Avec p = ½, la table donne $p ∨ ¬p$ = max(½, ½) = ½ et $¬(p ∧ ¬p)$ = ¬½ = ½. Le tiers exclu et la non-contradiction ne sont plus des tautologies de Ł3 : elles ne sont pas fausses, mais elles ne sont pas non plus toujours vraies.",
        },
        {
          b: "table-n",
          matrice: "L3",
          f: ["p ∨ ¬p", "¬(p ∧ ¬p)"],
          legende: "Avec p = ½, ces deux formules valent ½, valeur non désignée.",
        },
        {
          b: "ex",
          titre: "une trichotomie à la place du tiers exclu",
          t: "Ł3 conserve un substitut : $p ∨ ¬p ∨ (p ↔ ¬p)$ est une tautologie. Pour p = ½, c'est le troisième membre, $p ↔ ¬p$ (½ ↔ ½ = 1), qui prend le relais. La phrase indéterminée est la seule qui soit équivalente à sa propre négation.",
        },
        {
          b: "p",
          t: "Beaucoup de lois restent valides. Le double renversement $¬¬p ↔ p$ est valide, parce que 1 − (1 − a) = a. La contraposition $(p → q) ↔ (¬q → ¬p)$ aussi (la valeur 1 − a + b se lit de la même façon des deux côtés). L'implication est *linéaire* : $(p → q) ∨ (q → p)$ est une tautologie, car l'un des deux, a ≤ b ou b ≤ a, est vrai. Enfin $p → (q → p)$ (la « loi d'affaiblissement ») est valide : la valeur de q → p est au moins a.",
        },
        {
          b: "table-n",
          matrice: "L3",
          f: ["(p → q) ∨ (q → p)", "p → (q → p)"],
          legende: "Deux lois qui restent : la linéarité et l'affaiblissement.",
        },
        {
          b: "piege",
          titre: "la contraction et le modus ponens en formule",
          t: [
            "Deux lois classiques tombent sans que le modus ponens en tant que *règle* soit atteint. La **contraction** $(p → (p → q)) → (p → q)$ échoue : avec p = ½ et q = 0, $p → q$ vaut ½, donc $p → (p → q)$ vaut 1 et la formule vaut 1 → ½ = ½. De même $(p ∧ (p → q)) → q$ n'est pas une tautologie : avec p = ½ et q = 0, l'antécédent vaut min(½, ½) = ½ et le conséquent 0.",
            "En revanche, la règle « de $p$ et de $p → q$, conclure $q$ » préserve la valeur 1 : si $p$ vaut 1 et $p → q$ vaut 1, alors $q$ vaut 1. On a donc la règle sans la loi. Le dernier chapitre en tire un théorème de déduction modifié.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Ł3 : valeurs 1, ½, 0 ; seule 1 est désignée ; ¬a = 1 − a ; min, max ; a → b = min(1, 1 − a + b).",
            "Tombent : tiers exclu, non-contradiction, contraction, $(p ∧ (p → q)) → q$. Restent : $p → p$, $¬¬p ↔ p$, contraposition, linéarité, $p → (q → p)$.",
            "¬ et → suffisent à définir ∨, ∧, ↔ et les modalités M et L.",
          ],
        },
      ],
    },
    {
      id: "famille",
      titre: "Łn et Ł∞",
      blocs: [
        {
          b: "p",
          t: "On généralise : pour n ≥ 2, **Łn** a pour valeurs 0, 1/(n − 1), 2/(n − 1), …, 1, seule 1 étant désignée, avec les mêmes formules : ¬a = 1 − a, min, max, a → b = min(1, 1 − a + b). Ł2 est la logique classique, Ł3 celle de 1920. **Ł∞** a pour valeurs tous les rationnels de [0, 1] (ou tous les réels de [0, 1], ce qui donne les mêmes tautologies).",
        },
        {
          b: "table-n",
          matrice: "L4",
          f: ["p → q"],
          legende: "Ł4 : les valeurs sont 1, 2/3, 1/3 et 0.",
        },
        {
          b: "thm",
          nom: "Comparer les Łn (Łukasiewicz-Tarski)",
          t: [
            "Les tautologies de Łn sont incluses dans celles de Łm si et seulement si m − 1 divise n − 1. Les tautologies de Ł∞ sont exactement celles qui sont communes à tous les Łn.",
            "Par exemple Ł5 ⊆ Ł3 (2 divise 4), mais Ł3 et Ł4 sont incomparables, car 2 ne divise pas 3 et 3 ne divise pas 2. Ł∞ est strictement plus faible que chaque Łn.",
          ],
          preuve: "Le sens « si » : si m − 1 divise n − 1, les valeurs k/(m − 1) de Łm sont aussi des valeurs de Łn, et les tables de Łn restreintes à ces valeurs sont celles de Łm : Łm est une *sous-matrice* de Łn. Une tautologie de Łn l'est alors sous toute valuation à valeurs dans cette sous-matrice. Le sens « seulement si » demande de construire une formule ; nous l'admettons. Pour Ł∞ (valeurs rationnelles) : chaque Łn en est une sous-matrice, donc les tautologies de Ł∞ sont communes à tous les Łn ; inversement, si une valuation de Ł∞ réfute une formule, les rationnels qu'elle emploie ont un dénominateur commun d, et la formule est réfutée dans la logique à d + 1 valeurs.",
        },
        {
          b: "p",
          t: "La logique de Łukasiewicz à une infinité de valeurs est le cadre de la logique floue (voir la logique « Logique floue », chapitres sur les normes triangulaires et les logiques floues), où les valeurs sont lues comme des degrés de vérité.",
        },
        {
          "b": "rem",
          "titre": "Lire ↦",
          "t": "La flèche ↦ se lit « est envoyé sur » : *a ↦ min(1, 2a)* est la fonction qui, à chaque valeur a, associe min(1, 2a). Elle sert à décrire une fonction de [0, 1] dans [0, 1] sans lui donner de nom ; elle n'a rien d'une implication."
        },
      ],
    },
    {
      id: "axiomes",
      titre: "Axiomatisation et expressivité",
      blocs: [
        {
          b: "histoire",
          titre: "de Wajsberg à Chang",
          t: [
            "Mordchaj Wajsberg annonce en 1931 une axiomatisation de Ł3 et en prouve la complétude. Pour Ł∞, Łukasiewicz propose dans les années 1930 un système d'axiomes dont il conjecture la complétude ; Meredith et Chang montrent en 1958 que l'un de ses axiomes est redondant, ce qui laisse les quatre axiomes ci-dessous. La complétude est établie par Rose et Rosser (1958), puis par Chang (1958-1959), qui introduit à cette occasion les MV-algèbres, l'équivalent algébrique de la logique de Łukasiewicz. Grigolia (1977) traite les Łn finis.",
          ],
        },
        {
          b: "def",
          titre: "le système de Wajsberg pour Ł3",
          t: [
            "Axiomes (avec modus ponens comme seule règle) : $p → (q → p)$ ; $(p → q) → ((q → r) → (p → r))$ ; $(¬p → ¬q) → (q → p)$ ; $((p → ¬p) → p) → p$.",
            "Pour Ł∞, le système de Łukasiewicz garde le deuxième axiome, le premier et le troisième, et remplace le quatrième par $((p → q) → q) → ((q → p) → p)$ ; l'axiome $((p → ¬p) → p) → p$ n'y est plus valide.",
          ],
        },
        {
          b: "p",
          t: "Le quatrième axiome distingue Ł3 des autres : il est valide dans Ł3, mais non dans Ł4 (p = 2/3) ni dans Ł5 (p = 3/4). Cela s'accorde avec le théorème de comparaison : les tautologies de Ł3 ne sont incluses ni dans celles de Ł4 (3 ne divise pas 2) ni dans celles de Ł5 (4 ne divise pas 2).",
        },
        {
          b: "table-n",
          matrice: "L4",
          f: ["((p → ¬p) → p) → p"],
          legende: "Dans Ł4, avec p = 2/3, cette formule vaut 2/3 : le quatrième axiome de Wajsberg n'y est plus valide (dans Ł3, elle vaut 1 sous toute valuation).",
        },
        {
          b: "p",
          t: "Les fonctions que définissent les formules de Ł∞ sont décrites par le **théorème de McNaughton** (1951) : ce sont les fonctions continues et affines par morceaux à coefficients entiers. L'énoncé précis, sa démonstration (esquissée) et ses suites (décidabilité, complexité) se trouvent au chapitre « Les logiques floues » de la logique « Logique floue » ; on n'en retient ici que ce qui éclaire Ł3 et Łn."
        },
        {
          b: "p",
          t: "L'implication elle-même en est un exemple, min(1, 1 − a + b), de même que $¬p → p$ : min(1, 2a). En revanche aucune formule de Ł∞ ne définit une fonction discontinue, comme « 1 si a = 1, et 0 sinon » : ce qui oppose Ł∞ à la logique classique. En Ł3, toute fonction définissable envoie les valeurs classiques 1 et 0 sur des valeurs classiques : la fonction constante ½ n'y est pas définissable. Le chapitre « Gödel, Post et les logiques à n valeurs » en tire le résultat de Słupecki.",
        },
      ],
    },
    {
      id: "limites",
      titre: "Ce qu'on reproche à Ł3",
      blocs: [
        {
          b: "p",
          t: "La **vérifonctionnalité** est le premier reproche. Les phrases « demain, il y aura une bataille » ($p$) et « demain, il n'y aura pas de bataille » ($¬p$) ont toutes deux la valeur ½, donc leur conjonction a la valeur ½, alors qu'elle est certainement fausse ; leur disjonction a la valeur ½ alors qu'elle est certainement vraie. Le calcul ne voit pas que les deux phrases sont corrélées. C'est le prix de tables qui ne regardent que les valeurs, et l'argument qui pousse vers la supervaluation.",
        },
        {
          b: "piege",
          titre: "la vengeance du menteur",
          t: [
            "Dans Ł3, $p ↔ ¬p$ vaut 1 pour p = ½ : une phrase qui dit d'elle-même qu'elle est fausse peut recevoir la valeur ½ sans contradiction. Le menteur est ainsi « résolu ».",
            "Mais Ł3 définit « p est tout à fait vraie », par $¬(p → ¬p)$. Considérons la phrase $p ↔ (p → ¬p)$ : elle dit « je ne suis pas tout à fait vraie ». Elle vaut 0 pour p = 1 et pour p = 0, et ½ pour p = ½ : jamais 1. Il n'y a donc aucun point fixe, et le paradoxe renaît avec les nouveaux mots (c'est le problème de la **vengeance**, dont le chapitre « Kripke et la vérité partielle » de la logique « Paradoxes et vérité » donne la forme générale).",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "l01", niveau: 1, notions: ["tables", "imp"], type: "table-n", matrice: "L3", formules: ["p → q"], consigne: "Complète la table de l'implication de Łukasiewicz." },
    { id: "l02", niveau: 1, notions: ["imp"], type: "valeur-n", matrice: "L3", formule: "p → q", valuation: { p: "½", q: "½" } },
    { id: "l03", niveau: 1, notions: ["imp"], type: "valeur-n", matrice: "L3", formule: "p → q", valuation: { p: "1", q: "½" } },
    { id: "l04", niveau: 1, notions: ["tables"], type: "valeur-n", matrice: "L3", formule: "¬p ∨ q", valuation: { p: "½", q: "0" } },
    { id: "l05", niveau: 1, notions: ["histoire"], type: "vraifaux", affirmation: "Dans la notation sans parenthèses de Łukasiewicz, « Cpq » se lit « p → q ».", juste: true, pourquoi: "Łukasiewicz notait C l'implication et N la négation, en préfixe : c'est l'ancêtre de la notation polonaise." },
    { id: "l06", niveau: 1, notions: ["pertes"], type: "tautologie-n", matrice: "L3", formule: "p ∨ ¬p" },
    { id: "l07", niveau: 1, notions: ["pertes"], type: "tautologie-n", matrice: "L3", formule: "¬(p ∧ ¬p)" },
    { id: "l08", niveau: 2, notions: ["imp", "restes"], type: "tautologie-n", matrice: "L3", formule: "p → p" },
    { id: "l09", niveau: 2, notions: ["restes"], type: "tautologie-n", matrice: "L3", formule: "¬¬p → p" },
    { id: "l10", niveau: 2, notions: ["restes"], type: "tautologie-n", matrice: "L3", formule: "(p → q) ↔ (¬q → ¬p)" },
    { id: "l11", niveau: 2, notions: ["restes"], type: "tautologie-n", matrice: "L3", formule: "(p → q) ∨ (q → p)" },
    { id: "l12", niveau: 2, notions: ["pertes", "restes"], type: "tautologie-n", matrice: "L3", formule: "p ∨ ¬p ∨ (p ↔ ¬p)" },
    { id: "l13", niveau: 2, notions: ["defin"], type: "table-n", matrice: "L3", formules: ["(p → q) → q"], consigne: "Compare avec la table de $p ∨ q$ : que remarques-tu ?" },
    { id: "l14", niveau: 2, notions: ["defin"], type: "valeur-n", matrice: "L3", formule: "(p → q) → q", valuation: { p: "½", q: "0" } },
    { id: "l15", niveau: 2, notions: ["defin"], type: "valeur-n", matrice: "L3", formule: "p ↔ q", valuation: { p: "1", q: "½" } },
    { id: "l16", niveau: 2, notions: ["forts"], type: "valeur-n", matrice: "L3", formule: "¬(p → ¬q)", valuation: { p: "½", q: "½" } },
    { id: "l17", niveau: 2, notions: ["forts"], type: "valeur-n", matrice: "L3", formule: "¬p → q", valuation: { p: "½", q: "½" } },
    { id: "l36", niveau: 2, notions: ["histoire"], type: "qcm", question: "Quelle notion technique prend son sens dans le travail de Łukasiewicz et Tarski de 1930 ?", options: [
      { t: "La matrice logique", juste: true, pourquoi: "Valeurs, valeurs désignées et tables : le cadre de toutes les logiques de ce cours." },
      { t: "Le modèle de Kripke", pourquoi: "Il date de 1959-1963." },
      { t: "La déduction naturelle", pourquoi: "Elle date de Gentzen et Jaśkowski, 1934." },
      { t: "Le tableau sémantique", pourquoi: "Il est dû à Beth et Hintikka dans les années 1950." },
    ] },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "fortes"
      ],
      "type": "valeur-n",
      "matrice": "L3",
      "formule": "¬(p → ¬q)",
      "valuation": {
        "p": "½",
        "q": "½"
      },
      "consigne": "Cette formule est la conjonction forte de p et de q. Quelle valeur prend-elle pour p = q = ½ ?"
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "fortes"
      ],
      "type": "valeur-n",
      "matrice": "L3",
      "formule": "¬p → q",
      "valuation": {
        "p": "½",
        "q": "½"
      },
      "consigne": "Cette formule est la disjonction forte. Que vaut-elle pour p = q = ½ ?"
    },
    { id: "l18", niveau: 3, notions: ["modal"], type: "table-n", matrice: "L3", formules: ["¬p → p", "¬(p → ¬p)"], consigne: "Ces deux colonnes sont le possible Mp et le nécessaire Lp." },
    { id: "l19", niveau: 3, notions: ["modal"], type: "valeur-n", matrice: "L3", formule: "¬p → p", valuation: { p: "½" } },
    { id: "l20", niveau: 3, notions: ["contraction"], type: "tautologie-n", matrice: "L3", formule: "(p → (p → q)) → (p → q)" },
    { id: "l21", niveau: 3, notions: ["contraction"], type: "tautologie-n", matrice: "L3", formule: "(p ∧ (p → q)) → q" },
    { id: "l22", niveau: 3, notions: ["contraction", "imp"], type: "consequence-n", matrice: "L3", premisses: ["p", "p → q"], conclusion: "q" },
    { id: "l23", niveau: 3, notions: ["ln"], type: "table-n", matrice: "L4", formules: ["p → q"], consigne: "Complète la table de l'implication dans Ł4." },
    { id: "l24", niveau: 3, notions: ["ln", "pertes"], type: "tautologie-n", matrice: "L4", formule: "p ∨ ¬p" },
    { id: "l25", niveau: 3, notions: ["wajsberg"], type: "tautologie-n", matrice: "L3", formule: "((p → ¬p) → p) → p" },
    { id: "l26", niveau: 3, notions: ["wajsberg", "inclusion"], type: "tautologie-n", matrice: "L4", formule: "((p → ¬p) → p) → p" },
    { id: "l27", niveau: 3, notions: ["wajsberg"], type: "tautologie-n", matrice: "L3", formule: "(¬p → ¬q) → (q → p)" },
    { id: "l28", niveau: 3, notions: ["inclusion"], type: "qcm", question: "Quelle relation entre les tautologies de Ł5 et de Ł3 ?", options: [
      { t: "Toute tautologie de Ł5 est une tautologie de Ł3", juste: true, pourquoi: "2 divise 4 : Ł3 est une sous-matrice de Ł5 (valeurs 0, ½, 1)." },
      { t: "Toute tautologie de Ł3 est une tautologie de Ł5", pourquoi: "C'est l'inclusion inverse, fausse en général (le quatrième axiome de Wajsberg est valide dans Ł3 mais non dans Ł5)." },
      { t: "Elles sont les mêmes", pourquoi: "Les axiomes de Wajsberg séparent Ł3 de Ł5." },
      { t: "Elles sont incomparables", pourquoi: "L'inclusion de Ł5 dans Ł3 vaut parce que 2 divise 4." },
    ] },
    { id: "l37", niveau: 3, notions: ["linfini"], type: "vraifaux", affirmation: "Une formule peut être valide dans Ł3, dans Ł4 et dans Ł5 sans être valide dans Ł∞.", juste: true, pourquoi: "Ł∞ a pour tautologies celles qui sont communes à tous les Łn : une formule peut échouer en un Łm plus grand, par exemple Ł7." },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "fortes"
      ],
      "type": "qcm",
      "question": "Dans Ł3, que valent ½ ∧ ½ (faible) et ½ ⊗ ½ (forte) ?",
      "options": [
        {
          "t": "½ pour la première, 0 pour la seconde",
          "juste": true,
          "pourquoi": "Le minimum de ½ et ½ est ½ ; la conjonction forte vaut max(0, ½ + ½ − 1) = 0."
        },
        {
          "t": "0 pour la première, ½ pour la seconde",
          "pourquoi": "C'est l'inverse."
        },
        {
          "t": "Les deux valent ½",
          "pourquoi": "Alors le fort et le faible ne se distingueraient pas ; ils se séparent justement sur ½."
        },
        {
          "t": "Les deux valent 0",
          "pourquoi": "La conjonction faible est le minimum : ½."
        }
      ]
    },
    {
      "id": "sg4",
      "niveau": 3,
      "notions": [
        "fortes"
      ],
      "type": "vraifaux",
      "affirmation": "Le symbole ⊕ de la disjonction forte de Łukasiewicz est le « ou exclusif » de la logique propositionnelle.",
      "juste": false,
      "pourquoi": "Le ou exclusif ⊕ vaut 0 quand ses deux arguments sont vrais ; la disjonction forte de Łukasiewicz vaut min(1, a + b), donc 1 pour 1 et 1. Même signe, sens opposé sur cette ligne."
    },
    { id: "l29", niveau: 4, notions: ["inclusion"], type: "vraifaux", affirmation: "Toute tautologie de Ł4 est une tautologie de Ł3.", juste: false, pourquoi: "L'inclusion exigerait que 2 divise 3, ce qui est faux : Ł3 n'est pas une sous-matrice de Ł4 (les valeurs 0, ½, 1 n'y sont pas toutes)." },
    { id: "l30", niveau: 4, notions: ["linfini"], type: "qcm", question: "Quel est le lien entre Ł∞ et les Łn ?", options: [
      { t: "Ses tautologies sont celles qui sont communes à tous les Łn", juste: true, pourquoi: "C'est le théorème de Łukasiewicz et Tarski." },
      { t: "Ses tautologies sont celles de Ł3", pourquoi: "Ł∞ est strictement plus faible que Ł3 : le quatrième axiome n'y est pas valide." },
      { t: "Ses tautologies sont l'union de celles des Łn", pourquoi: "Ce serait la logique classique, puisque toute Łn a moins de tautologies que Ł2 ; c'est l'intersection qu'il faut prendre." },
      { t: "Ł∞ n'a aucune tautologie", pourquoi: "$p → p$ en est une." },
    ] },
    { id: "l31", niveau: 4, notions: ["mcnaughton"], type: "qcm", question: "Laquelle de ces fonctions de [0, 1] dans [0, 1] est définissable dans Ł∞ ?", options: [
      { t: "a ↦ min(1, 2a)", juste: true, pourquoi: "C'est la valeur de $¬p → p$ : continue, affine par morceaux, à coefficients entiers." },
      { t: "a ↦ 1 si a = 1, 0 sinon", pourquoi: "Elle n'est pas continue." },
      { t: "a ↦ a/2", pourquoi: "Le coefficient 1/2 n'est pas entier." },
      { t: "a ↦ a²", pourquoi: "Elle n'est pas affine par morceaux." },
    ] },
    { id: "l32", niveau: 4, notions: ["wajsberg"], type: "vraifaux", affirmation: "Les axiomes de Wajsberg pour Ł3 sont tous valides dans Ł4.", juste: false, pourquoi: "Le quatrième, $((p → ¬p) → p) → p$, vaut 2/3 pour p = 2/3 dans Ł4." },
    { id: "l33", niveau: 4, notions: ["limites"], type: "valeur-n", matrice: "L3", formule: "p ↔ (p → ¬p)", valuation: { p: "½" }, consigne: "La phrase dit « je ne suis pas tout à fait vraie ». Sa valeur peut-elle être 1 ?" },
    { id: "l34", niveau: 4, notions: ["limites", "pertes"], type: "qcm", question: "Quel est le reproche de vérifonctionnalité fait à Ł3 ?", options: [
      { t: "Une phrase indéterminée p et sa négation ont la même valeur ½, donc $p ∧ ¬p$ n'est pas évaluée fausse", juste: true, pourquoi: "Le calcul ne voit pas la corrélation entre p et ¬p." },
      { t: "Ł3 n'a pas de négation", pourquoi: "Elle a une négation : 1 − a." },
      { t: "L'implication de Ł3 n'est pas définie pour ½", pourquoi: "Elle l'est : ½ → ½ = 1." },
      { t: "Ł3 est incohérente", pourquoi: "Elle ne démontre pas de contradiction." },
    ] },
    { id: "l38", niveau: 4, notions: ["mcnaughton"], type: "vraifaux", affirmation: "Toute fonction continue de [0, 1] dans [0, 1] est définissable dans Ł∞.", juste: false, pourquoi: "Les fonctions définissables sont celles qui sont continues et affines par morceaux à coefficients entiers : a ↦ a² est continue mais ne l'est pas." },
    {
      "id": "sg5",
      "niveau": 4,
      "notions": [
        "fortes"
      ],
      "type": "tautologie-n",
      "matrice": "L3",
      "formule": "p → ¬(p → ¬p)",
      "consigne": "La formule dit « p implique p ⊗ p ». Est-ce une tautologie de Ł3 ? (Avec ∧ à la place de ⊗, ce serait une tautologie.)"
    },
    { id: "l35", niveau: 5, notions: ["restes", "defin"], type: "tautologie-n", matrice: "L3", formule: "¬p → (p → q)", consigne: "Une loi de type « ex falso » sous forme de formule : est-elle valide dans Ł3 ?" },
  ],
};
