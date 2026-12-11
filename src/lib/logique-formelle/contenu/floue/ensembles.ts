import type { Chapitre } from "../types";

export const ensembles: Chapitre = {
  id: "ensembles",
  titre: "Les ensembles flous",
  resume: "Appartenance graduelle (Zadeh 1965) : fonctions d'appartenance, support, noyau, hauteur, α-coupes, complément, union, intersection, inclusion, cardinal, et ce qui tombe des lois booléennes.",
  notions: [
    { id: "zadeh", nom: "Zadeh 1965 : l'ensemble flou comme fonction d'appartenance" },
    { id: "formes", nom: "Fonctions d'appartenance : triangulaire, trapézoïdale, gaussienne, singleton" },
    { id: "discret", nom: "Ensemble flou sur un univers fini" },
    { id: "caracteristiques", nom: "Support, noyau, hauteur, normalisation, point de croisement" },
    { id: "coupes", nom: "α-coupes et théorème de décomposition" },
    { id: "operations", nom: "Complément, union, intersection de Zadeh (1 − μ, max, min)" },
    { id: "lois", nom: "Lois qui subsistent : commutativité, associativité, distributivité, De Morgan, involution" },
    { id: "tiers", nom: "Ce qui tombe : tiers exclu et non-contradiction" },
    { id: "inclusion", nom: "Inclusion, égalité et degré d'inclusion" },
    { id: "cardinal", nom: "Cardinal scalaire" },
    { id: "linguistique", nom: "Variables linguistiques et modificateurs (très, plutôt)" },
    {
      "id": "signes-ensembles",
      "nom": "∪, ∩, ⊆, ∈ contre ∨, ∧, →, μ : opérations sur les ensembles et connecteurs"
    },
  ],
  sections: [
    {
      id: "zadeh",
      titre: "De la fonction caractéristique à l'appartenance graduelle",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent a montré que des prédicats comme « grand » ou « jeune » n'ont pas de frontière nette. La théorie des ensembles classique ne sait pas les modéliser : un élément appartient à un ensemble ou n'y appartient pas. Ici, on remplace ce « ou » par une échelle.",
        },
        {
          b: "def",
          titre: "fonction caractéristique",
          t: "Dans la théorie classique, un sous-ensemble A d'un univers $X$ est décrit par sa **fonction caractéristique** 1_A : X → {0, 1}, qui vaut 1 sur les éléments de A et 0 ailleurs.",
        },
        {
          b: "def",
          titre: "ensemble flou",
          t: [
            "Un **ensemble flou** A de l'univers X est une application μ_A : X → [0, 1], la **fonction d'appartenance** de A. Le nombre μ_A(x) est le **degré d'appartenance** de x à A : 0 signifie « n'appartient pas du tout », 1 « appartient complètement ».",
            "Les ensembles classiques (dits **nets**, en anglais *crisp*) sont les ensembles flous dont la fonction d'appartenance ne prend que les valeurs 0 et 1.",
          ],
        },
        {
          b: "histoire",
          titre: "Zadeh, et ceux qui l'ont précédé",
          t: [
            "**Lotfi A. Zadeh** (né à Bakou en 1921, professeur à Berkeley, mort en 2017) publie « Fuzzy sets » dans *Information and Control* (vol. 8, 1965). La même année, **Dieter Klaua** présente une théorie des ensembles à plusieurs valeurs (*Über einen Ansatz zur mehrwertigen Mengenlehre*) très proche. **Karl Menger** avait parlé d'« ensembles flous » (*ensembles flous*, 1951) dans un contexte de probabilités.",
            "**Joseph Goguen** (« L-fuzzy sets », 1967) généralise l'échelle [0, 1] à un treillis quelconque. Le livre de **Dubois et Prade**, *Fuzzy Sets and Systems* (1980), et celui de **Kaufmann**, *Introduction à la théorie des sous-ensembles flous* (1973, en français), diffusent la théorie.",
          ],
        },
        {
          b: "ex",
          titre: "« Jeune »",
          t: "Soit « jeune » sur les âges de 0 à 100 ans. On peut poser : degré 1 de 0 à 25 ans, puis une décroissance linéaire jusqu'à 0 à 40 ans. Un homme de 30 ans a le degré (40 − 30) / (40 − 25) = 2/3. Ce n'est pas la probabilité qu'il soit jeune (il a 30 ans, sans incertitude) : c'est la mesure de la façon dont son âge tombe sous le concept.",
        },
        {
          b: "rem",
          titre: "D'où viennent les degrés ?",
          t: "Plusieurs interprétations coexistent : le degré est une **ressemblance** à un prototype (« grand » ressemble à 2 m) ; une **préférence** ou un degré de satisfaction (« température idéale ») ; une **possibilité** (Zadeh, 1978 : si l'on sait que « Paul est grand », les tailles de Paul ont une distribution de possibilité) ; une proportion de personnes d'accord (profil de cohérence de Black, 1937). Le calcul qui suit est le même dans tous les cas.",
        },
      ],
    },
    {
      id: "formes",
      titre: "Les fonctions d'appartenance usuelles",
      blocs: [
        {
          b: "p",
          t: "Sur ℝ, on choisit en pratique des fonctions simples, peu coûteuses à calculer et faciles à interpréter. Voici les quatre familles de base.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Triangulaire (a, b, c)", t: "Valeur 0 en dehors de ]a, c[, 1 en b, affine entre. μ(x) = (x − a) / (b − a) pour a ≤ x ≤ b ; μ(x) = (c − x) / (c − b) pour b ≤ x ≤ c. Exemple : « environ 30 » = (20, 30, 40)." },
            { titre: "Trapézoïdale (a, b, c, d)", t: "Vaut 0 hors de ]a, d[, 1 sur [b, c], affine entre a et b puis entre c et d. Le triangle est le cas b = c. Exemple : « adulte » = (15, 25, 55, 65)." },
            { titre: "Gaussienne (m, σ)", t: "μ(x) = exp(−(x − m)² / (2σ²)). Lisse et dérivable partout, de support ℝ tout entier, de noyau {m}. On l'emploie en réseaux neuro-flous." },
            { titre: "Singleton", t: "Vaut 1 en un seul point x₀ et 0 ailleurs. Il représente un nombre exact comme cas particulier d'ensemble flou ; on l'emploie comme sortie dans les systèmes de Sugeno." },
          ],
        },
        {
          b: "p",
          t: "On rencontre aussi les fonctions en S (sigmoïdes) pour les termes ouverts (« grand » : monotone croissante jusqu'à 1 et y restant), les fonctions en Z (leur symétrique) et les fonctions en cloche généralisée de Cauchy. Ce qui compte est la **forme qualitative** : la monotonie, la symétrie, la largeur de la zone de transition. Le choix précis des paramètres est affaire d'expertise, de statistique ou d'apprentissage (réseaux neuro-flous, Jang 1993).",
        },
        {
          b: "ex",
          titre: "Un calcul à la main",
          t: "Soit « environ 30 » le triangle (20, 30, 40). En x = 25 : (25 − 20) / (30 − 20) = 0,5. En x = 36 : (40 − 36) / (40 − 30) = 0,4. En x = 45 : 0, hors du triangle.",
        },
        {
          b: "p",
          t: "Pour un univers fini, on écrit l'ensemble par la liste de ses éléments et de leurs degrés, en omettant ceux de degré 0 : A = {a : 1, b : 0,8, c : 0,5, d : 0,2} s'écrit aussi A = 1/a + 0,8/b + 0,5/c + 0,2/d (la barre, héritée de Zadeh, sépare le degré de l'élément ; le « + » n'est pas une addition mais l'union). Dans la suite, on prend l'univers {a, b, c, d, e}.",
        },
      ],
    },
    {
      id: "caracteristiques",
      titre: "Support, noyau, hauteur, coupes",
      blocs: [
        {
          b: "def",
          titre: "support, noyau, hauteur",
          t: [
            "Le **support** de A est l'ensemble net des éléments de degré strictement positif : supp(A) = {x | μ_A(x) > 0}. Le **noyau** est l'ensemble net des éléments de degré 1 : noy(A) = {x | μ_A(x) = 1}. La **hauteur** est le plus grand degré : h(A) = sup μ_A(x).",
            "Un ensemble est **normalisé** (ou normal) si sa hauteur vaut 1, c'est-à-dire si son noyau n'est pas vide (sur un univers fini). Un élément de degré 0,5 est un **point de croisement** ; la **frontière** est l'ensemble des éléments de degré strictement entre 0 et 1.",
          ],
        },
        {
          b: "ex",
          titre: "Un exemple fini",
          t: "Sur l'univers {a, b, c, d, e}, A = {a : 1, b : 0,8, c : 0,5, d : 0,2}. Son support est {a, b, c, d}, son noyau {a}, sa hauteur 1 : il est normalisé. Sa frontière est {b, c, d}, son point de croisement est c. Pour B = {b : 0,6, c : 0,9, d : 0,2, e : 1}, le support est {b, c, d, e}, le noyau {e} et la hauteur 1.",
        },
        {
          b: "def",
          titre: "α-coupe",
          t: [
            "Pour α ∈ ]0, 1], l'**α-coupe** de A est l'ensemble net A_α = {x | μ_A(x) ≥ α}. L'**α-coupe forte** est A_α> = {x | μ_A(x) > α}.",
            "Le noyau est la 1-coupe, le support est la 0-coupe forte. Si α ≤ β, alors A_β ⊆ A_α : les coupes décroissent quand α croît.",
          ],
        },
        {
          b: "ex",
          titre: "Coupes de A",
          t: "Pour l'ensemble A ci-dessus : la 0,5-coupe est {a, b, c} ; la 0,8-coupe est {a, b} ; la 1-coupe est {a} ; la 0,2-coupe forte est {a, b, c}. Le seuil compte : 0,5 appartient à la coupe de niveau 0,5 mais pas à la coupe forte de niveau 0,5.",
        },
        {
          b: "thm",
          nom: "Théorème de décomposition (représentation par les coupes)",
          t: "Pour tout ensemble flou A et tout x : μ_A(x) = sup { min(α, 1_{A_α}(x)) | α ∈ ]0, 1] } (le supremum de α pour les α tels que x ∈ A_α). Un ensemble flou est donc **entièrement déterminé** par la famille de ses α-coupes.",
          preuve: "Soit m = μ_A(x). Pour α ≤ m, x ∈ A_α et min(α, 1) = α ; pour α > m, x ∉ A_α et min(α, 0) = 0. Le supremum de ces valeurs est m (atteint pour α = m si m > 0 ; il vaut 0 si m = 0).",
        },
        {
          b: "rem",
          titre: "À quoi servent les coupes",
          t: "Les coupes permettent de **transférer** des résultats classiques aux ensembles flous : on démontre une propriété pour chaque coupe (des ensembles nets) puis on l'étend à A. Elles servent aussi à définir un **ensemble flou convexe** (toutes ses coupes sont des intervalles, sur ℝ), un **nombre flou** (un ensemble flou normalisé, convexe, à support borné), et le **principe d'extension** de Zadeh (une fonction f appliquée à un ensemble flou A donne l'ensemble flou f(A) de fonction d'appartenance μ(y) = sup{μ_A(x) | f(x) = y}). L'arithmétique des nombres flous se calcule coupe par coupe, avec l'arithmétique des intervalles.",
        },
      ],
    },
    {
      id: "operations",
      titre: "Complément, union, intersection",
      blocs: [
        {
          b: "def",
          titre: "les opérations de Zadeh",
          t: [
            "Pour A et B de même univers X, Zadeh (1965) pose, pour tout x : μ_(non A)(x) = 1 − μ_A(x) ; μ_(A ∪ B)(x) = max(μ_A(x), μ_B(x)) ; μ_(A ∩ B)(x) = min(μ_A(x), μ_B(x)).",
            "Sur des degrés de vérité, ce sont exactement les valeurs de $¬p$ en logique de Łukasiewicz, de $p ∨ q$ et de $p ∧ q$ (dans les trois logiques floues du chapitre « Les logiques floues »). Les liens sont les mêmes qu'en théorie classique : l'union correspond à la disjonction, l'intersection à la conjonction, le complément à la négation.",
          ],
        },
        {
          "b": "h",
          "t": "∪, ∩, non et ⊆ ne sont pas ∨, ∧, ¬ et →"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "Sur quoi ça porte",
              "t": "$∪$, $∩$ et le complément **fabriquent un ensemble flou** à partir de deux autres : le résultat est une fonction d'appartenance. $∨$, $∧$ et $¬$ **combinent des degrés de vérité** et rendent un nombre. Le lien : μ_(A ∪ B)(x) est le degré de « x ∈ A ∨ x ∈ B »."
            },
            {
              "titre": "∪ n'est pas toujours ∨",
              "t": "Avec les opérations de Zadeh, ∪ et ∨ rendent le même nombre (le maximum). Mais l'union peut être définie par n'importe quelle t-conorme : alors l'union floue est un ⊕, non un ∨. Même chose pour ∩ et ∧ (ou ⊗)."
            },
            {
              "titre": "x ∈ A est graduel",
              "t": "En théorie classique, « x ∈ A » est vrai ou faux. En flou, c'est un **degré** μ_A(x), qui peut valoir 0,7 : le signe ∈ ne rend plus un oui ou un non (et c'est pour cela qu'on écrit μ_A(x), et non plus 1_A(x))."
            }
          ]
        },
        {
          b: "ex",
          titre: "Les opérations sur un exemple",
          t: "Avec A = {a : 1, b : 0,8, c : 0,5, d : 0,2} et B = {b : 0,6, c : 0,9, d : 0,2, e : 1} sur {a, b, c, d, e} : le complément de A est {b : 0,2, c : 0,5, d : 0,8, e : 1} ; A ∩ B = {b : 0,6, c : 0,5, d : 0,2} ; A ∪ B = {a : 1, b : 0,8, c : 0,9, d : 0,2, e : 1}.",
        },
        {
          b: "floue",
          formule: "p ∧ q",
          variables: { p: 0.8, q: 0.6 },
          legende: "Le degré d'appartenance à l'intersection est le minimum des deux degrés : ici min(0,8 ; 0,6) = 0,6. Les t-normes de Łukasiewicz et du produit donneraient d'autres intersections (⊗) : voir le chapitre suivant.",
        },
        {
          b: "p",
          t: "Min et max ne sont pas les seuls choix possibles. Toute t-norme (resp. t-conorme) peut servir d'intersection (resp. d'union) ; Zadeh lui-même a proposé le produit algébrique et la somme probabiliste comme variantes. Min et max sont les seuls choix idempotents, et les plus simples à calculer ; les autres sont étudiés au chapitre « Normes triangulaires et implications ». Le complément 1 − μ n'est pas non plus le seul : toute fonction décroissante involutive n de [0, 1] en [0, 1], avec n(0) = 1 et n(1) = 0, est une négation (Sugeno, Yager).",
        },
        {
          b: "h",
          t: "Les lois qui subsistent",
        },
        {
          b: "liste",
          items: [
            "Commutativité et associativité de l'union et de l'intersection ; idempotence (A ∪ A = A, A ∩ A = A).",
            "Distributivité de chacune sur l'autre : A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C), et symétriquement ; absorption : A ∪ (A ∩ B) = A.",
            "Involution : le complément du complément de A est A ; lois de De Morgan : le complément de A ∩ B est (non A) ∪ (non B), et réciproquement. Ces égalités viennent de ce que min et max sont **duaux** pour la négation 1 − x : 1 − min(a, b) = max(1 − a, 1 − b).",
            "Éléments neutres : A ∪ ∅ = A, A ∩ X = A ; éléments absorbants : A ∪ X = X, A ∩ ∅ = ∅.",
          ],
        },
        {
          b: "rem",
          titre: "La structure algébrique",
          t: "Ces lois font des ensembles flous un **treillis distributif à involution de De Morgan** (ou algèbre de Kleene, quand on y ajoute l'inégalité de Kleene : min(a, 1 − a) ≤ max(b, 1 − b) pour tous a, b, vraie parce que le premier membre est au plus 1/2 et le second au moins 1/2). Ce n'est pas une algèbre de Boole.",
        },
        {
          b: "h",
          t: "Ce qui tombe : tiers exclu et non-contradiction",
        },
        {
          b: "thm",
          nom: "Tiers exclu et non-contradiction flous",
          t: "Pour un ensemble flou A d'univers X : A ∪ (non A) = X si et seulement si A est net ; A ∩ (non A) = ∅ si et seulement si A est net. Pour tout A, la hauteur de A ∩ (non A) est au plus 1/2, et le plus petit degré de A ∪ (non A) est au moins 1/2.",
          preuve: "Pour tout x, max(μ, 1 − μ) = 1 si et seulement si μ ∈ {0, 1} ; de même min(μ, 1 − μ) = 0 si et seulement si μ ∈ {0, 1}. Pour tout a, min(a, 1 − a) ≤ 1/2 ≤ max(a, 1 − a) (si a ≤ 1/2, min = a ≤ 1/2 et max = 1 − a ≥ 1/2 ; l'autre cas est symétrique).",
        },
        {
          b: "ex",
          titre: "Le cas limite",
          t: "Si μ_A(x) = 0,5, alors x appartient au complément au degré 0,5 aussi : x est à la fois, au même degré, dans A, dans le complément, dans l'union et dans l'intersection de A et de son complément. Pour A = {a : 1, b : 0,8, c : 0,5, d : 0,2}, A ∩ (non A) = {b : 0,2, c : 0,5, d : 0,2} et A ∪ (non A) = {a : 1, b : 0,8, c : 0,5, d : 0,8, e : 1}.",
        },
        {
          b: "floue",
          formule: "p ∧ ¬p",
          variables: { p: 0.3 },
          legende: "Dans les trois logiques floues, la conjonction ∧ de p et de sa négation est au plus 1/2 en Łukasiewicz (le minimum de 0,3 et 0,7), mais nulle en Gödel et en produit, où ¬p vaut 0 dès que p > 0 : la non-contradiction y tient pour ∧, et c'est le tiers exclu qui échoue.",
        },
        {
          b: "piege",
          titre: "Ce n'est pas un défaut de calcul",
          t: "Que A ∩ (non A) ne soit pas vide n'est pas une incohérence : c'est exactement ce qu'on veut dire en affirmant qu'un homme de taille moyenne est, à demi, grand et, à demi, non grand. Mais cela signifie qu'on n'a plus le droit de transposer à l'aveugle les lois booléennes. Les conséquences de cette perte, pour la logique, sont étudiées dans les chapitres suivants (et critiquées par Elkan, dernier chapitre).",
        },
      ],
    },
    {
      id: "inclusion",
      titre: "Inclusion, égalité, cardinal",
      blocs: [
        {
          b: "def",
          titre: "inclusion et égalité (Zadeh)",
          t: "A est **inclus** dans B (A ⊆ B) si μ_A(x) ≤ μ_B(x) pour tout x. A et B sont **égaux** si chacun est inclus dans l'autre, c'est-à-dire si μ_A = μ_B. Cette inclusion est une relation d'ordre (réflexive, antisymétrique, transitive).",
        },
        {
          b: "piege",
          titre: "Une inclusion qui échoue pour un seul élément",
          t: "Avec la définition de Zadeh, il suffit d'un seul élément x tel que μ_A(x) > μ_B(x), même de très peu, pour que A ⊄ B. Le verdict est tout ou rien, alors que l'on voudrait dire « presque inclus ».",
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "A ⊆ B (Zadeh) : tout ou rien",
              "t": "Relation entre deux ensembles flous : μ_A(x) ≤ μ_B(x) pour **tout** x. Réponse : oui ou non, comme en théorie classique."
            },
            {
              "titre": "≤ : sur les nombres",
              "t": "C'est la comparaison de deux degrés pour un x donné. A ⊆ B dit « ≤ pour tous les x »."
            },
            {
              "titre": "→ : un degré",
              "t": "*μ_A(x) → μ_B(x)* (le résidu d'une t-norme) rend un **degré** de vérité entre 0 et 1 : « si x est dans A, alors x est dans B ». Le **degré d'inclusion** est l'infimum de ces degrés sur tous les x ; il vaut 1 exactement quand A ⊆ B."
            },
            {
              "titre": "Un exemple où ils se séparent",
              "t": "Avec μ_A(x) = 0,5 en un seul point x₀ et μ_B(x₀) = 0,4 (et A = B partout ailleurs), A n'est pas inclus dans B (réponse « non »), mais le degré d'inclusion de A dans B est élevé (0,9 en Łukasiewicz). Le premier jugement est tranché, le second est nuancé."
            }
          ]
        },
        {
          b: "def",
          titre: "degré d'inclusion",
          t: "Pour une t-norme dont l'implication résiduée est →, le **degré d'inclusion** de A dans B est inf { μ_A(x) → μ_B(x) | x ∈ X } (Bandler et Kohout, 1980 ; c'est le degré de la phrase « tout élément de A est élément de B » en logique floue). Sur un univers fini, il vaut 1 si et seulement si A ⊆ B au sens de Zadeh.",
        },
        {
          b: "ex",
          titre: "« Presque inclus »",
          t: "Prenons A' = {b : 0,8, c : 0,5} et B = {b : 0,6, c : 0,9, d : 0,2, e : 1}. Le seul obstacle est l'élément b (0,8 > 0,6). Le degré d'inclusion de A' dans B vaut 0,8 avec l'implication de Łukasiewicz (min(1, 1 − 0,8 + 0,6)), 0,6 avec celle de Gödel, 0,75 avec celle du produit (0,6 / 0,8). Le chapitre suivant définit ces implications.",
        },
        {
          b: "def",
          titre: "cardinal scalaire",
          t: "Le **cardinal scalaire** (ou sigma-compte, nom donné par Zadeh, 1983 ; De Luca et Termini l'avaient employé comme « puissance » d'un ensemble flou en 1972) d'un ensemble flou fini A est la somme de ses degrés : |A| = Σ μ_A(x). Il vaut le cardinal ordinaire pour un ensemble net. Le **cardinal relatif** est |A| / |X|.",
        },
        {
          b: "ex",
          titre: "Calculer des cardinaux",
          t: "|A| = 1 + 0,8 + 0,5 + 0,2 = 2,5 ; |B| = 0,6 + 0,9 + 0,2 + 1 = 2,7 ; |A ∩ B| = 0,6 + 0,5 + 0,2 = 1,3 ; |A ∪ B| = 1 + 0,8 + 0,9 + 0,2 + 1 = 3,9. On vérifie que |A| + |B| = |A ∩ B| + |A ∪ B| = 5,2 : la formule du crible reste vraie, car min(a, b) + max(a, b) = a + b.",
        },
        {
          b: "piege",
          titre: "Un cardinal n'est pas un nombre d'objets",
          t: "Un ensemble flou de dix éléments de degré 0,1 a le même cardinal scalaire (1) qu'un ensemble net d'un élément. Le sigma-compte est une mesure de masse, pas un compte d'individus ; on lui préfère parfois le cardinal flou (lui-même un ensemble flou d'entiers, Zadeh 1983) quand on veut parler de « beaucoup de » ou de « environ 3 ».",
        },
      ],
    },
    {
      id: "linguistique",
      titre: "Variables linguistiques et modificateurs",
      blocs: [
        {
          b: "def",
          titre: "variable linguistique",
          t: "Une **variable linguistique** (Zadeh, 1975) est une variable dont les valeurs sont des mots (des **termes**) plutôt que des nombres : la variable « âge » prend les valeurs « jeune », « d'âge moyen », « vieux », chacun représenté par un ensemble flou sur l'univers des âges (0 à 120). On la caractérise par son nom, son univers, l'ensemble de ses termes et une règle sémantique qui associe à chaque terme son ensemble flou.",
        },
        {
          b: "def",
          titre: "modificateur (hedge)",
          t: "Un **modificateur** transforme le terme de base : « très A » se prend souvent comme le **carré** μ_A², qui **concentre** (les degrés intermédiaires baissent, ceux de 0 et de 1 sont inchangés) ; « plutôt A » ou « assez A » comme la **racine** √μ_A, qui **dilate** ; « pas A » comme 1 − μ_A. Zadeh a proposé ces formules pour **représenter**, non pour **prouver**, l'effet des adverbes.",
        },
        {
          b: "ex",
          titre: "Très jeune",
          t: "Si un homme de 30 ans est jeune au degré 2/3, il est « très jeune » au degré 4/9 (environ 0,44) et « assez jeune » au degré √(2/3) (environ 0,82). Et si l'on dit « très très jeune », on élève à la puissance 4.",
        },
        {
          b: "retenir",
          titre: "À retenir",
          t: [
            "Un ensemble flou est une fonction d'appartenance de l'univers dans [0, 1] ; les ensembles nets sont ses cas particuliers.",
            "Support (degré > 0), noyau (degré = 1), hauteur (maximum), α-coupes (degré ≥ α) : un ensemble flou se reconstruit à partir de ses coupes.",
            "Les opérations de Zadeh sont 1 − μ, max et min ; elles donnent un treillis distributif à involution de De Morgan, pas une algèbre de Boole.",
            "A ∪ non A = X et A ∩ non A = ∅ si et seulement si A est net.",
            "L'inclusion de Zadeh est tout ou rien ; le degré d'inclusion la rend graduelle, selon la t-norme choisie.",
            "Le cardinal scalaire est la somme des degrés.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["zadeh"], type: "vraifaux",
      affirmation: "Un ensemble classique est un cas particulier d'ensemble flou, dont la fonction d'appartenance ne prend que les valeurs 0 et 1.",
      juste: true,
      pourquoi: "C'est la définition de l'ensemble net : sa fonction caractéristique est une fonction d'appartenance à valeurs dans {0, 1}.",
    },
    {
      id: "e2", niveau: 1, notions: ["zadeh"], type: "qcm",
      question: "Quel article fonde la théorie des ensembles flous ?",
      options: [
        { t: "« Fuzzy sets », Zadeh, 1965", juste: true, pourquoi: "Il est publié dans Information and Control." },
        { t: "« Vagueness », Russell, 1923", pourquoi: "C'est un texte philosophique sur le vague, qui ne définit pas de fonction d'appartenance." },
        { t: "« Vagueness, Truth and Logic », Fine, 1975", pourquoi: "C'est le supervaluationnisme." },
        { t: "« Basic fuzzy logic is the logic of continuous t-norms », 2000", pourquoi: "Cet article est postérieur et concerne la logique, pas les ensembles." },
      ],
    },
    {
      id: "e3", niveau: 1, notions: ["formes"], type: "nombre",
      question: "Soit « environ 30 » le triangle (20, 30, 40). Quel est le degré d'appartenance de 25 ?",
      reponse: 0.5,
      pourquoi: "(25 − 20) / (30 − 20) = 0,5.",
    },
    {
      id: "e4", niveau: 1, notions: ["formes"], type: "nombre",
      question: "Même triangle (20, 30, 40) : degré d'appartenance de 36 ?",
      reponse: 0.4,
      pourquoi: "Du côté droit : (40 − 36) / (40 − 30) = 0,4.",
    },
    {
      id: "e5", niveau: 2, notions: ["formes"], type: "nombre",
      question: "Trapèze (10, 20, 30, 50) : quel est le degré de 40 ?",
      reponse: 0.5,
      pourquoi: "40 est entre c = 30 et d = 50, donc μ = (50 − 40) / (50 − 30) = 0,5.",
    },
    {
      id: "e6", niveau: 2, notions: ["formes"], type: "nombre",
      question: "Trapèze (10, 20, 30, 50) : quel est le degré de 25 ?",
      reponse: 1,
      pourquoi: "25 est dans [b, c] = [20, 30], le plateau, où la fonction vaut 1.",
    },
    {
      id: "e7", niveau: 2, notions: ["formes"], type: "qcm",
      question: "Quelle est la différence entre un triangle (a, b, c) et un trapèze (a, b, c, d) ?",
      options: [
        { t: "Le trapèze a un plateau de degré 1 sur [b, c] ; le triangle n'a qu'un sommet", juste: true, pourquoi: "Le triangle est le cas particulier b = c du trapèze." },
        { t: "Le triangle est dérivable partout", pourquoi: "Il est affine par morceaux, donc non dérivable en ses sommets." },
        { t: "Le trapèze n'est pas normalisé", pourquoi: "Il est normalisé : il atteint 1 sur son plateau." },
        { t: "Le triangle a un support infini", pourquoi: "Son support est l'intervalle ouvert ]a, c[." },
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["discret", "caracteristiques"], type: "nombre",
      question: "Soit A = {a : 1, b : 0,8, c : 0,5, d : 0,2} sur {a, b, c, d, e}. Combien d'éléments le support a-t-il ?",
      reponse: 4,
      pourquoi: "Le support est l'ensemble des éléments de degré strictement positif : a, b, c, d. e a le degré 0.",
    },
    {
      id: "e9", niveau: 2, notions: ["caracteristiques"], type: "nombre",
      question: "Soit B = {b : 0,6, c : 0,9, d : 0,2, e : 1}. Quelle est sa hauteur ?",
      reponse: 1,
      pourquoi: "La hauteur est le plus grand degré : celui de e, qui vaut 1. B est donc normalisé et son noyau est {e}.",
    },
    {
      id: "e10", niveau: 2, notions: ["caracteristiques", "coupes"], type: "nombre",
      question: "Pour A = {a : 1, b : 0,8, c : 0,5, d : 0,2}, combien d'éléments la 0,5-coupe contient-elle ?",
      reponse: 3,
      pourquoi: "A_0,5 = {x | μ ≥ 0,5} = {a, b, c} : l'élément c, de degré exactement 0,5, y est inclus (la coupe est large).",
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-ensembles"
      ],
      "type": "qcm",
      "question": "Que fait A ∪ B, en théorie des ensembles flous ?",
      "options": [
        {
          "t": "Elle construit un ensemble flou, de fonction d'appartenance max(μ_A, μ_B) avec les opérations de Zadeh",
          "juste": true,
          "pourquoi": "C'est une opération sur des ensembles ; le maximum est le degré de la disjonction de « x ∈ A » et de « x ∈ B »."
        },
        {
          "t": "Elle rend un degré de vérité, comme ∨",
          "pourquoi": "Ce serait ∨ : l'union rend un ensemble (une fonction), pas un nombre."
        },
        {
          "t": "Elle rend « oui » ou « non »",
          "pourquoi": "C'est la nature de A ⊆ B, pas celle de A ∪ B."
        },
        {
          "t": "Elle ne dépend jamais des degrés",
          "pourquoi": "Elle les utilise point par point."
        }
      ]
    },
    {
      id: "e11", niveau: 3, notions: ["coupes"], type: "nombre",
      question: "Pour A = {a : 1, b : 0,8, c : 0,5, d : 0,2}, combien d'éléments la 0,5-coupe forte (degré > 0,5) contient-elle ?",
      reponse: 2,
      pourquoi: "On ne retient que a et b : c, de degré exactement 0,5, est exclu par l'inégalité stricte.",
    },
    {
      id: "e12", niveau: 3, notions: ["coupes"], type: "qcm",
      question: "Si α ≤ β, quel est le lien entre les coupes A_α et A_β ?",
      options: [
        { t: "A_α ⊆ A_β", pourquoi: "C'est l'inverse : on exige plus pour entrer dans A_β." },
        { t: "A_β ⊆ A_α", juste: true, pourquoi: "Tout élément de degré ≥ β est de degré ≥ α." },
        { t: "A_α et A_β sont disjointes", pourquoi: "Elles sont emboîtées." },
        { t: "Il n'y a aucun lien", pourquoi: "Il y a toujours cette inclusion." },
      ],
    },
    {
      id: "e13", niveau: 3, notions: ["coupes"], type: "vraifaux",
      affirmation: "Le noyau d'un ensemble flou est sa 1-coupe, et son support est sa 0-coupe forte.",
      juste: true,
      pourquoi: "Noyau = degré ≥ 1, c'est-à-dire = 1 ; support = degré > 0.",
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-ensembles"
      ],
      "type": "vraifaux",
      "affirmation": "Si μ_A(x) ≤ μ_B(x) sauf pour un seul point x₀ où μ_A(x₀) = 0,5 > 0,4 = μ_B(x₀), on a quand même A ⊆ B au sens de Zadeh.",
      "juste": false,
      "pourquoi": "Au sens de Zadeh, l'inclusion est tout ou rien : un seul point en défaut suffit pour A ⊄ B. Le degré d'inclusion (par le résidu →), lui, reste proche de 1."
    },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes-ensembles"
      ],
      "type": "qcm",
      "question": "Parmi ces écritures, laquelle rend un degré de vérité, et non un oui/non ?",
      "options": [
        {
          "t": "μ_A(x) → μ_B(x), le degré de « si x est dans A alors x est dans B »",
          "juste": true,
          "pourquoi": "→ combine deux degrés en un degré, tandis que ⊆ est une relation tranchée entre ensembles."
        },
        {
          "t": "A ⊆ B",
          "pourquoi": "C'est une relation ; elle est vraie ou fausse."
        },
        {
          "t": "A ∪ B",
          "pourquoi": "C'est un ensemble flou, une fonction."
        },
        {
          "t": "x ∈ A pour A non flou",
          "pourquoi": "Pour un ensemble classique, l'appartenance est oui/non."
        }
      ]
    },
    {
      id: "e14", niveau: 4, notions: ["coupes"], type: "qcm",
      question: "Que dit le théorème de décomposition ?",
      options: [
        { t: "Un ensemble flou est entièrement déterminé par la famille de ses α-coupes", juste: true, pourquoi: "μ(x) est le plus grand α tel que x appartienne à A_α." },
        { t: "Toute α-coupe est un ensemble flou de hauteur α", pourquoi: "Une α-coupe est un ensemble net." },
        { t: "Un ensemble flou est l'union de son support et de son noyau", pourquoi: "Cela ne suffit pas à retrouver les degrés intermédiaires." },
        { t: "Les α-coupes sont toujours des intervalles", pourquoi: "Seulement pour un ensemble flou convexe sur ℝ." },
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["operations"], type: "floue",
      tnorme: "godel", formule: "p ∧ q", valuation: { p: 0.8, q: 0.6 },
      consigne: "Les degrés d'appartenance d'un élément à A et à B sont 0,8 et 0,6. Quel est son degré dans A ∩ B (minimum) ?",
    },
    {
      id: "e16", niveau: 2, notions: ["operations"], type: "floue",
      tnorme: "godel", formule: "p ∨ q", valuation: { p: 0.8, q: 0.6 },
      consigne: "Les mêmes degrés 0,8 et 0,6 : quel est le degré dans A ∪ B (maximum) ?",
    },
    {
      id: "e17", niveau: 2, notions: ["operations"], type: "floue",
      tnorme: "lukasiewicz", formule: "¬p", valuation: { p: 0.35 },
      consigne: "Un élément appartient à A au degré 0,35. Quel est son degré dans le complément (1 − μ) ?",
    },
    {
      id: "e18", niveau: 3, notions: ["operations"], type: "nombre",
      question: "Avec A = {a : 1, b : 0,8, c : 0,5, d : 0,2} et B = {b : 0,6, c : 0,9, d : 0,2, e : 1}, quel est le degré de c dans A ∪ B ?",
      reponse: 0.9,
      pourquoi: "max(0,5 ; 0,9) = 0,9.",
    },
    {
      id: "e19", niveau: 3, notions: ["operations"], type: "nombre",
      question: "Avec les mêmes A et B, quel est le degré de b dans le complément de A ∩ B ?",
      reponse: 0.4,
      pourquoi: "A ∩ B donne min(0,8 ; 0,6) = 0,6 pour b ; le complément donne 1 − 0,6 = 0,4. Par De Morgan, c'est aussi max(1 − 0,8 ; 1 − 0,6) = max(0,2 ; 0,4) = 0,4.",
    },
    {
      id: "e20", niveau: 3, notions: ["lois"], type: "qcm",
      question: "Laquelle de ces lois reste vraie pour les ensembles flous de Zadeh ?",
      options: [
        { t: "A ∪ (non A) = X", pourquoi: "Faux dès qu'un élément a un degré intermédiaire." },
        { t: "A ∩ (non A) = ∅", pourquoi: "Faux dès qu'un élément a un degré intermédiaire." },
        { t: "Le complément de A ∩ B est (non A) ∪ (non B)", juste: true, pourquoi: "C'est De Morgan : 1 − min(a, b) = max(1 − a, 1 − b)." },
        { t: "A ∩ B = A × B (produit des degrés)", pourquoi: "L'intersection de Zadeh est le minimum." },
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["lois"], type: "vraifaux",
      affirmation: "Pour les opérations de Zadeh, l'intersection est distributive sur l'union.",
      juste: true,
      pourquoi: "min(a, max(b, c)) = max(min(a, b), min(a, c)) : les deux termes valent la même chose, on le vérifie en ordonnant a, b, c.",
    },
    {
      id: "e22", niveau: 3, notions: ["tiers"], type: "nombre",
      question: "Quel est le plus grand degré possible pour un élément de A ∩ (non A) ?",
      reponse: 0.5,
      pourquoi: "min(a, 1 − a) est maximal pour a = 1/2 et vaut alors 1/2.",
    },
    {
      id: "e23", niveau: 3, notions: ["tiers"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ∨ ¬p", valuation: { p: 0.7 },
      consigne: "Quel est le degré de A ∪ (non A) pour un élément de degré 0,7 ?",
    },
    {
      id: "e24", niveau: 4, notions: ["tiers"], type: "vraifaux",
      affirmation: "A ∪ (non A) = X pour un ensemble flou A si et seulement si A est net.",
      juste: true,
      pourquoi: "max(μ, 1 − μ) = 1 si et seulement si μ = 0 ou μ = 1.",
    },
    {
      id: "e25", niveau: 2, notions: ["inclusion"], type: "vraifaux",
      affirmation: "Avec la définition de Zadeh, A ⊆ B exige que μ_A(x) ≤ μ_B(x) pour tout x.",
      juste: true,
      pourquoi: "C'est la définition : inclusion point à point des degrés.",
    },
    {
      id: "e26", niveau: 3, notions: ["inclusion"], type: "qcm",
      question: "Soit A' = {b : 0,8, c : 0,5} et B = {b : 0,6, c : 0,9, d : 0,2, e : 1}. A' est-il inclus dans B au sens de Zadeh ?",
      options: [
        { t: "Oui", pourquoi: "Il y a un élément, b, tel que 0,8 > 0,6." },
        { t: "Non, à cause de b", juste: true, pourquoi: "0,8 > 0,6 : l'inclusion échoue en b, même si elle est vraie en c." },
        { t: "Non, à cause de c", pourquoi: "0,5 ≤ 0,9 : c ne gêne pas." },
        { t: "On ne peut pas conclure", pourquoi: "La définition est point à point, le verdict est immédiat." },
      ],
    },
    {
      id: "e27", niveau: 4, notions: ["inclusion"], type: "nombre",
      question: "Dans les mêmes conditions, quel est le degré d'inclusion de A' dans B avec l'implication de Łukasiewicz ?",
      reponse: 0.8,
      pourquoi: "On prend le minimum des implications : en b, min(1, 1 − 0,8 + 0,6) = 0,8 ; en c, 0,5 ≤ 0,9 donne 1. Minimum : 0,8.",
    },
    {
      id: "e28", niveau: 3, notions: ["cardinal"], type: "nombre",
      question: "Quel est le cardinal scalaire de A = {a : 1, b : 0,8, c : 0,5, d : 0,2} ?",
      reponse: 2.5,
      pourquoi: "1 + 0,8 + 0,5 + 0,2 = 2,5.",
    },
    {
      id: "e29", niveau: 4, notions: ["cardinal", "operations"], type: "nombre",
      question: "Avec A = {a : 1, b : 0,8, c : 0,5, d : 0,2} et B = {b : 0,6, c : 0,9, d : 0,2, e : 1}, quel est le cardinal scalaire de A ∪ B ?",
      reponse: 3.9,
      pourquoi: "A ∪ B = {a : 1, b : 0,8, c : 0,9, d : 0,2, e : 1}, de somme 3,9. On a bien |A| + |B| = 5,2 = |A ∩ B| + |A ∪ B| = 1,3 + 3,9.",
    },
    {
      id: "e30", niveau: 2, notions: ["linguistique"], type: "nombre",
      question: "Un élément est « grand » au degré 0,6. Avec le modificateur « très » = carré, quel est son degré dans « très grand » ?",
      reponse: 0.36,
      pourquoi: "0,6² = 0,36 : « très » concentre, les degrés intermédiaires diminuent.",
    },
    {
      id: "e31", niveau: 3, notions: ["linguistique"], type: "nombre",
      question: "Un élément est « grand » au degré 0,64. Avec « assez » = racine carrée, quel est son degré dans « assez grand » ?",
      reponse: 0.8,
      pourquoi: "√0,64 = 0,8 : « assez » dilate, les degrés intermédiaires augmentent.",
    },
    {
      id: "e32", niveau: 4, notions: ["linguistique", "zadeh"], type: "qcm",
      question: "Qu'est-ce qu'une variable linguistique ?",
      options: [
        { t: "Une variable dont les valeurs sont des mots, représentés par des ensembles flous (« âge » : jeune, vieux…)", juste: true, pourquoi: "Zadeh 1975." },
        { t: "Une variable propositionnelle de la logique floue", pourquoi: "Ce sont les lettres p, q, r…" },
        { t: "Une variable aléatoire qui prend des valeurs dans [0, 1]", pourquoi: "Ce sont des degrés d'appartenance, non des probabilités." },
        { t: "Un symbole de fonction", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["discret", "caracteristiques"], type: "vraifaux",
      affirmation: "Sur un univers fini, un ensemble flou dont tous les degrés sont inférieurs à 1 a un noyau vide, donc n'est pas normalisé.",
      juste: true,
      pourquoi: "Le noyau est l'ensemble des éléments de degré 1 ; il est vide, et la hauteur est strictement inférieure à 1.",
    },
  ],
};
