import type { Chapitre } from "../types";

export const applications: Chapitre = {
  id: "applications",
  titre: "Raisonnement approximatif et critiques",
  resume: "Le contrôle flou (Mamdani 1975, Takagi-Sugeno 1985) : fuzzification, règles, inférence, défuzzification ; la machine à laver et le métro de Sendai ; limites et critiques (Elkan 1993 et les réponses).",
  notions: [
    { id: "gmp", nom: "Raisonnement approximatif : modus ponens généralisé et règle compositionnelle (Zadeh 1973)" },
    { id: "architecture", nom: "Architecture d'un contrôleur flou" },
    { id: "fuzzification", nom: "Fuzzification et variables linguistiques d'entrée" },
    { id: "inference", nom: "Règles, degré d'activation, inférence de Mamdani et de Larsen" },
    { id: "defuzzification", nom: "Défuzzification : centre de gravité, moyenne des maxima" },
    { id: "takagi", nom: "Le modèle de Takagi-Sugeno" },
    { id: "exemples", nom: "Exemples : machine à laver, métro de Sendai (1987)" },
    { id: "implicatif", nom: "Règles conjonctives et règles implicatives" },
    { id: "elkan", nom: "La critique d'Elkan (1993) et les réponses" },
    { id: "critiques", nom: "Autres critiques : Haack, Lindley, fausse précision, arbitraire des choix" },
    { id: "approximation", nom: "Les systèmes flous comme approximateurs universels" },
  ],
  sections: [
    {
      id: "approximatif",
      titre: "Le raisonnement approximatif",
      blocs: [
        {
          b: "p",
          t: "On appelle **raisonnement approximatif** celui où prémisses et conclusion sont des propositions vagues : « si la température est élevée, alors la pression est forte ; la température est plutôt élevée ; donc la pression est… plutôt forte ». Zadeh (« Outline of a new approach to the analysis of complex systems and decision processes », 1973 ; puis « The concept of a linguistic variable and its application to approximate reasoning », 1975) en donne la règle.",
        },
        {
          b: "def",
          titre: "modus ponens généralisé et règle compositionnelle d'inférence",
          t: [
            "De la règle « si x est A alors y est B » et du fait « x est A' », où A' est proche de A sans lui être identique, on infère « y est B' ». Zadeh calcule B' par la **règle compositionnelle d'inférence** : le degré de y dans B' est le supremum, sur x, du minimum de μ_A'(x) et de μ_R(x, y), où R est la **relation floue** qui représente la règle.",
            "Le choix de R (la façon de lire « si… alors ») est le point délicat : Mamdani retient min(μ_A(x), μ_B(y)), Zadeh a envisagé plusieurs lectures (dont l'implication de Łukasiewicz), et l'on peut prendre un résidu du chapitre « Normes triangulaires et implications ».",
          ],
        },
        {
          b: "ex",
          titre: "Quand le fait est exactement un point",
          t: "Si le fait est une mesure précise x₀ (A' réduit au point x₀), alors B' a pour fonction d'appartenance μ_R(x₀, y). Avec la relation de Mamdani, c'est min(μ_A(x₀), μ_B(y)) : le but B est **écrêté** à la hauteur du degré μ_A(x₀) avec lequel la mesure vérifie la condition A. C'est le geste de base du contrôle flou.",
        },
      ],
    },
    {
      id: "controle",
      titre: "Le contrôle flou",
      blocs: [
        {
          b: "histoire",
          titre: "Mamdani, Sugeno et les premiers contrôleurs",
          t: [
            "**Ebrahim Mamdani** et **Sedrak Assilian** (« An experiment in linguistic synthesis with a fuzzy logic controller », *International Journal of Man-Machine Studies*, 1975) commandent une petite machine à vapeur avec quelques règles écrites en langage presque naturel, sur le modèle des consignes d'un opérateur humain. C'est le premier contrôleur flou publié. Le premier usage industriel connu est celui d'un four à ciment (Holmblad et Østergaard, F.L. Smidth, au Danemark, 1980-1982).",
            "**Tomohiro Takagi** et **Michio Sugeno** (« Fuzzy identification of systems and its applications to modeling and control », *IEEE Transactions on Systems, Man and Cybernetics*, 1985) proposent une variante où la conclusion d'une règle est une fonction, non un ensemble flou. À partir de la fin des années 1980, les entreprises japonaises en équipent des appareils domestiques et des transports.",
          ],
        },
        {
          b: "p",
          t: "L'idée est de commander un système (une chaudière, un train, un lave-linge) à partir de règles de savoir-faire, sans en avoir un modèle mathématique précis. Un contrôleur flou transforme des mesures numériques en une commande numérique en passant par quatre étapes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Fuzzification", t: "Chaque mesure précise (x₀ = 70 degrés de saleté) est traduite en degrés d'appartenance aux termes de la variable linguistique : « saleté moyenne » 0,4, « saleté grande » 0,6." },
            { titre: "2. Base de règles", t: "Un jeu de règles « si … et … alors … » écrit par l'expert : « si saleté grande ET graisse grande, alors durée longue »." },
            { titre: "3. Inférence", t: "On calcule, pour chaque règle, son degré d'activation (la conjonction des degrés de ses conditions, par un min ou un produit), puis on écrête ou on met à l'échelle sa conclusion, enfin on agrège les conclusions (max)." },
            { titre: "4. Défuzzification", t: "L'ensemble flou obtenu est converti en **un nombre**, la commande envoyée à l'actionneur, par exemple son centre de gravité." },
          ],
        },
        {
          b: "h",
          t: "Règles et inférence",
        },
        {
          b: "def",
          titre: "degré d'activation",
          t: "Pour une règle « si x est A et y est B alors z est C », le **degré d'activation** (ou *poids*, *force de déclenchement*) est $p ∧ q$, où $p$ et $q$ sont les degrés avec lesquels les mesures vérifient A et B : le **minimum** dans le contrôle classique de Mamdani ; certains contrôleurs (modèles de Takagi-Sugeno, réseaux neuro-flous) prennent le produit, la conjonction forte $p ⊗ q$ de la t-norme du produit.",
        },
        {
          b: "floue",
          formule: "p ∧ q",
          variables: { p: 0.6, q: 0.5 },
          legende: "Activation d'une règle à deux conditions de degrés 0,6 et 0,5 : 0,5 par le minimum (Mamdani) ; avec le produit, ce serait 0,3.",
        },
        {
          b: "def",
          titre: "inférence de Mamdani et de Larsen",
          t: [
            "Avec le degré d'activation α d'une règle, la **conclusion écrêtée** de **Mamdani** a pour fonction d'appartenance min(α, μ_C(z)) : on coupe l'ensemble de sortie à la hauteur α. La conclusion **mise à l'échelle** de **Larsen** (1980) est α × μ_C(z) : on réduit proportionnellement.",
            "On **agrège** ensuite les conclusions de toutes les règles par le **maximum** (c'est l'union floue), d'où un ensemble flou unique de la variable de sortie.",
          ],
        },
        {
          b: "h",
          t: "Défuzzification",
        },
        {
          b: "def",
          titre: "centre de gravité et moyenne des maxima",
          t: [
            "Le **centre de gravité** (ou centroïde) de l'ensemble flou de sortie est z^* = Σ z·μ(z) / Σ μ(z) pour un univers fini (le quotient des intégrales pour un univers continu). C'est la défuzzification la plus courante : elle tient compte de toute la forme, et varie continûment avec les entrées.",
            "La **moyenne des maxima** est la moyenne des valeurs où μ atteint son maximum ; plus simple, elle varie par sauts. On rencontre aussi la **bissectrice** (la valeur qui partage l'aire en deux moitiés égales) et le premier ou dernier maximum.",
          ],
        },
        {
          b: "ex",
          titre: "Un calcul de défuzzification",
          t: "Soit l'ensemble de sortie {20 : 1, 30 : 0,5, 40 : 0,5, 50 : 0,5}. Le centre de gravité est (20 + 15 + 20 + 25) / 2,5 = 32. La moyenne des maxima est 20, car le seul maximum est atteint en 20 : la méthode ignore tout le reste, d'où son instabilité.",
        },
        {
          b: "h",
          t: "Le modèle de Takagi-Sugeno",
        },
        {
          b: "def",
          titre: "règles de Takagi-Sugeno",
          t: "Dans un modèle de **Takagi-Sugeno**, la conclusion de la règle i n'est pas un ensemble flou, mais une fonction des entrées, constante (ordre 0) ou affine (ordre 1) : z_i = f_i(x). La sortie est la moyenne pondérée des conclusions par les degrés d'activation : Σ wᵢ zᵢ / Σ wᵢ. Aucune défuzzification n'est nécessaire, ce qui rend le calcul rapide, et le modèle se prête à l'optimisation numérique.",
        },
        {
          b: "ex",
          titre: "Takagi-Sugeno d'ordre 0",
          t: "Deux règles de poids 0,6 et 0,2, de conclusions 50 et 30 : la sortie est (0,6 × 50 + 0,2 × 30) / (0,6 + 0,2) = 36 / 0,8 = 45.",
        },
      ],
    },
    {
      id: "exemples",
      titre: "Exemples",
      blocs: [
        {
          b: "ex",
          titre: "Une machine à laver (calcul à la main)",
          t: [
            "Entrées : la saleté s (de 0 à 100) et la graisse g. Sortie : la durée de lavage, de 20 à 60 minutes. Deux règles : (R1) si la saleté est grande et la graisse est grande, la durée est longue ; (R2) si la saleté est moyenne, la durée est moyenne.",
            "Pour s = 70 et g = 40, la fuzzification donne : saleté grande 0,6, saleté moyenne 0,4, graisse grande 0,5. Activations : R1 = min(0,6 ; 0,5) = 0,5 ; R2 = 0,4. Sur les durées {30, 40, 50, 60}, « moyenne » = {30 : 0,5, 40 : 1, 50 : 0,5} et « longue » = {40 : 0,25, 50 : 0,75, 60 : 1}.",
            "Mamdani écrête : R1 donne {40 : 0,25, 50 : 0,5, 60 : 0,5} ; R2 donne {30 : 0,4, 40 : 0,4, 50 : 0,4}. Le maximum est {30 : 0,4, 40 : 0,4, 50 : 0,5, 60 : 0,5}. Le centre de gravité vaut (12 + 16 + 25 + 30) / 1,8, soit environ 46,1 minutes.",
          ],
        },
        {
          b: "histoire",
          titre: "Le métro de Sendai (1987)",
          t: "La ligne Namboku du métro de **Sendai**, ouverte en 1987, est conduite par un système d'**arrêt et de conduite automatique** de Hitachi conçu par **Seiji Yasunobu** et **Shoji Miyamoto** (1985) à partir de règles floues prédictives : « si le train est un peu trop rapide et près du but, freiner un peu ». La commande évalue à chaque instant plusieurs candidats de manœuvre et choisit celle qui rend le mieux la sécurité, la précision d'arrêt, le confort et l'économie d'énergie. Elle est devenue l'exemple emblématique du flou industriel ; le **confort** (moins de secousses) et la **précision d'arrêt** y sont les gains les plus cités. Le boom de l'appareillage domestique « flou » (machines à laver, autocuiseurs, caméscopes) date de la fin des années 1980 et du début des années 1990, surtout au Japon.",
        },
        {
          b: "h",
          t: "Règles conjonctives et règles implicatives",
        },
        {
          b: "p",
          t: "Dans le contrôle de Mamdani, « si A alors B » est lue comme « A et B » (min(a, b), qui n'est pas une implication : voir le chapitre « Normes triangulaires et implications ») et les règles sont **réunies** par le maximum : chaque règle ajoute une plage de commandes possibles. Si l'on lit les règles comme de vraies implications résiduées, les règles sont au contraire **intersectées** : chaque règle écarte des commandes. Dubois et Prade ont systématisé cette distinction entre règles **conjonctives** (le contrôle) et règles **implicatives** (la représentation de contraintes). Les premières donnent un ensemble de sortie qui **s'élargit** quand on ajoute des règles, les secondes un ensemble qui **se rétrécit**.",
        },
      ],
    },
    {
      id: "critiques",
      titre: "Limites et critiques",
      blocs: [
        {
          b: "h",
          t: "Elkan (1993)",
        },
        {
          b: "histoire",
          titre: "« The paradoxical success of fuzzy logic »",
          t: "**Charles Elkan** publie son article à la conférence AAAI de 1993 (puis dans *IEEE Expert* en 1994, avec des réponses de plusieurs auteurs). Il y mène deux attaques : l'une logique, l'autre sur la raison du succès industriel.",
        },
        {
          b: "thm",
          nom: "Le résultat d'Elkan (énoncé informel et simplifié)",
          t: "Si l'on exige d'une « logique floue » que (1) la valeur d'une formule composée avec ∧, ∨, ¬ soit une fonction monotone de la valeur de ses composantes, et que (2) deux formules **classiquement équivalentes** aient toujours la même valeur, alors le système s'effondre : sous ces hypothèses, des formules sans rapport entre elles sont contraintes de prendre la même valeur dès qu'elles ne sont pas de degré 0 ou 1, de sorte que la logique est en fait essentiellement bivalente. (Les hypothèses techniques exactes sont dans l'article de 1994 ; Dubois et Prade en ont discuté la portée.)",
        },
        {
          b: "ex",
          titre: "Une équivalence classique qui échoue",
          t: "Classiquement, $p ∧ (¬p ∨ q)$ équivaut à $p ∧ q$. Avec min, max et 1 − x, pour p = 0,5 et q = 0,2 : $p ∧ (¬p ∨ q)$ vaut min(0,5 ; max(0,5 ; 0,2)) = 0,5, alors que $p ∧ q$ vaut 0,2. La condition (2) d'Elkan n'est donc pas satisfaite ici : l'équivalence est classique, la valeur ne l'est pas.",
        },
        {
          b: "floue",
          formule: "p ∧ (¬p ∨ q)",
          variables: { p: 0.5, q: 0.2 },
          legende: "Pour p = 0,5 et q = 0,2, la formule vaut 0,5 en Łukasiewicz (¬p = 0,5), alors que p ∧ q vaut 0,2. En Gödel et en produit, ¬p vaut 0 et la formule tombe à 0,2 : l'équivalence classique s'y trouve préservée pour ces valeurs, mais pas dans la logique de la négation standard 1 − x.",
        },
        {
          b: "p",
          t: "**La réponse** (Dubois et Prade, notamment) : la logique floue ne prétend pas **conserver toutes** les équivalences booléennes. Elle remplace l'algèbre de Boole par une structure plus faible (treillis de De Morgan, algèbre MV, algèbre de Heyting) où seules certaines équivalences subsistent, et c'est précisément ce qui permet des degrés. Exiger (2) pour toutes les équivalences classiques, c'est demander la logique classique. Le théorème d'Elkan est donc correct, mais il **établit ce que les logiciens du flou admettent déjà** : les degrés intermédiaires coûtent des lois classiques (le chapitre « Les ensembles flous » le dit pour le tiers exclu).",
        },
        {
          b: "p",
          t: "Sa seconde thèse est plus empirique : le succès du contrôle flou ne tiendrait pas à la logique mais au fait qu'un contrôleur flou est un **interpolateur non linéaire** réglé à la main, remplaçable par d'autres (polynômes, tables, réseaux). Les défenseurs du flou répondent que cette lecture est réductrice (la valeur est dans l'**acquisition** du savoir-faire sous forme de règles lisibles) ; ils notent aussi le résultat positif suivant.",
        },
        {
          b: "thm",
          nom: "Approximation universelle (Wang 1992 ; Kosko 1994)",
          t: "Pour toute fonction continue f sur un compact de ℝⁿ et tout ε > 0, il existe un système flou (par exemple de type Takagi-Sugeno ou Mamdani à partitions gaussiennes) qui approche f à ε près, uniformément. Les systèmes flous sont donc des **approximateurs universels** : ils peuvent tout représenter, ce qui est vrai de bien d'autres méthodes (polynômes, réseaux de neurones). Ce résultat rassure sur la puissance du flou, sans trancher le débat avec Elkan sur l'origine de son succès.",
        },
        {
          b: "h",
          t: "Autres critiques",
        },
        {
          b: "liste",
          items: [
            "**Susan Haack** (« Do we need fuzzy logic? », 1979 ; *Deviant Logic, Fuzzy Logic*, 1996) : la logique floue est une logique **déviante** dont le besoin n'est pas établi ; les phénomènes de vague se traitent par des moyens classiques (ambiguïté, relativité au contexte, ou précisification).",
            "**Dennis Lindley** (« The probability approach to the treatment of uncertainty in artificial intelligence and expert systems », *Statistical Science*, 1987) et **Peter Cheeseman** (1985) : la probabilité bayésienne suffit à tout traitement rationnel de l'incertitude. La réponse : le flou n'est pas de l'incertitude (voir le chapitre « Le vague et les degrés » : la bouteille de poison).",
            "**La fausse précision** (Williamson 1994, Keefe 2000) : un degré de 0,7 exige une précision que rien ne justifie ; le vague d'ordre supérieur revient. Réponses : degrés flous de type 2 (Zadeh 1975), degrés par intervalles, ou lecture des degrés comme des conventions de modélisation et non comme des faits.",
            "**La vérifonctionnalité** (Fine 1975, Kamp 1975) : « Paul est grand et Paul n'est pas grand » devrait être faux, et non de degré 0,5 (si p = 0,5 et ∧ = min). La réponse est que cette phrase s'écrit $p ⊗ ¬p$ avec la conjonction forte, qui vaut 0 en Łukasiewicz ; l'autre lecture ($p ∧ ¬p$) dit seulement que Paul est à la fois à demi grand et à demi non grand.",
            "**L'arbitraire** : quelle t-norme, quelle fonction d'appartenance ? Il n'y a pas de réponse unique ; on règle les paramètres par apprentissage (ANFIS, Jang 1993, réseaux neuro-flous) ou on cherche une base sémantique (Dubois et Prade : ressemblance, préférence, possibilité).",
          ],
        },
        {
          b: "retenir",
          titre: "À retenir",
          t: [
            "Un contrôleur flou fuzzifie les mesures, calcule les degrés d'activation des règles, écrête (Mamdani) ou met à l'échelle (Larsen) les conclusions, les agrège par maximum, puis défuzzifie (centre de gravité).",
            "Takagi-Sugeno remplace les conclusions floues par des fonctions et sort une moyenne pondérée.",
            "Les règles de contrôle sont conjonctives (min, produit) : ce ne sont pas des implications logiques.",
            "Le résultat d'Elkan montre qu'on ne peut garder toutes les équivalences booléennes avec des degrés : les logiques floues les perdent (p ∧ (¬p ∨ q) ≠ p ∧ q).",
            "Les critiques majeures : fausse précision, vague d'ordre supérieur, arbitraire des choix, concurrence des probabilités, déviance logique.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "a1", niveau: 1, notions: ["architecture"], type: "qcm",
      question: "Quel est l'ordre des étapes d'un contrôleur flou ?",
      options: [
        { t: "Fuzzification, règles et inférence, défuzzification", juste: true, pourquoi: "On convertit la mesure en degrés, on applique les règles, puis on reconvertit en nombre." },
        { t: "Défuzzification, inférence, fuzzification", pourquoi: "L'ordre est inversé." },
        { t: "Inférence, fuzzification, défuzzification", pourquoi: "On ne peut inférer avant d'avoir fuzzifié." },
        { t: "Fuzzification, défuzzification, inférence", pourquoi: "La défuzzification est la dernière étape." },
      ],
    },
    {
      id: "a2", niveau: 1, notions: ["architecture"], type: "qcm",
      question: "Qui publie en 1975 le premier contrôleur flou (régulation d'une machine à vapeur) ?",
      options: [
        { t: "Mamdani et Assilian", juste: true, pourquoi: "« An experiment in linguistic synthesis with a fuzzy logic controller », 1975." },
        { t: "Takagi et Sugeno", pourquoi: "Leur modèle date de 1985." },
        { t: "Elkan", pourquoi: "Il est le critique de 1993." },
        { t: "Hájek", pourquoi: "Il est le logicien de 1998." },
      ],
    },
    {
      id: "a3", niveau: 1, notions: ["takagi"], type: "vraifaux",
      affirmation: "Dans un modèle de Takagi-Sugeno, la conclusion d'une règle est une fonction (constante ou affine) des entrées.",
      juste: true,
      pourquoi: "C'est leur différence avec Mamdani, où la conclusion est un ensemble flou.",
    },
    {
      id: "a4", niveau: 2, notions: ["gmp"], type: "vraifaux",
      affirmation: "Avec la relation de Mamdani, quand la mesure est un point x₀, la conclusion B' est l'ensemble B écrêté à la hauteur μ_A(x₀).",
      juste: true,
      pourquoi: "μ_B'(y) = min(μ_A(x₀), μ_B(y)).",
    },
    {
      id: "a5", niveau: 2, notions: ["gmp", "inference"], type: "qcm",
      question: "Qui a proposé la règle compositionnelle d'inférence ?",
      options: [
        { t: "Zadeh (1973)", juste: true, pourquoi: "Dans « Outline of a new approach… »." },
        { t: "Eubulide", pourquoi: "Il est l'auteur du sorite." },
        { t: "Dummett", pourquoi: "Il est l'auteur de LC." },
        { t: "Kleene", pourquoi: "Ses logiques à trois valeurs n'ont pas ce rôle." },
      ],
    },
    {
      id: "a6", niveau: 2, notions: ["fuzzification"], type: "qcm",
      question: "Que fait la fuzzification ?",
      options: [
        { t: "Elle traduit une mesure précise en degrés d'appartenance aux termes d'une variable linguistique", juste: true, pourquoi: "70 degrés de saleté donne « moyenne » 0,4 et « grande » 0,6, par exemple." },
        { t: "Elle convertit un ensemble flou en nombre", pourquoi: "C'est la défuzzification." },
        { t: "Elle choisit la t-norme", pourquoi: "C'est un choix de conception." },
        { t: "Elle supprime les règles inutiles", pourquoi: "Elle n'agit pas sur les règles." },
      ],
    },
    {
      id: "a7", niveau: 2, notions: ["fuzzification", "inference"], type: "floue",
      tnorme: "godel", formule: "p ∧ q", valuation: { p: 0.9, q: 0.6 },
      consigne: "Une règle a deux conditions satisfaites aux degrés 0,9 et 0,6 : quel est son degré d'activation (minimum) ?",
    },
    {
      id: "a8", niveau: 2, notions: ["inference"], type: "floue",
      tnorme: "produit", formule: "p ⊗ q", valuation: { p: 0.9, q: 0.6 },
      consigne: "Le même calcul avec le produit comme conjonction.",
    },
    {
      id: "a9", niveau: 3, notions: ["inference"], type: "nombre",
      question: "Une règle est activée au degré 0,5. Sa conclusion a le degré 0,8 en un point z. Quel est le degré écrêté de Mamdani en z ?",
      reponse: 0.5,
      pourquoi: "min(0,5 ; 0,8) = 0,5.",
    },
    {
      id: "a10", niveau: 3, notions: ["inference"], type: "nombre",
      question: "Avec la même activation 0,5 et le même degré 0,8, quel est le degré mis à l'échelle de Larsen en z ?",
      reponse: 0.4,
      pourquoi: "0,5 × 0,8 = 0,4.",
    },
    {
      id: "a11", niveau: 3, notions: ["inference"], type: "qcm",
      question: "Comment agrège-t-on, dans le contrôle de Mamdani, les conclusions de plusieurs règles ?",
      options: [
        { t: "Par le maximum (union floue)", juste: true, pourquoi: "Chaque règle ajoute des commandes possibles." },
        { t: "Par le minimum", pourquoi: "C'est l'agrégation des règles implicatives." },
        { t: "Par la moyenne", pourquoi: "Ce n'est pas l'agrégation de Mamdani (Takagi-Sugeno utilise une moyenne pondérée)." },
        { t: "On ne les agrège pas", pourquoi: "Il faut un seul ensemble de sortie." },
      ],
    },
    {
      id: "a12", niveau: 3, notions: ["defuzzification"], type: "nombre",
      question: "Quel est le centre de gravité de l'ensemble flou {10 : 0,2, 20 : 0,6, 30 : 0,6, 40 : 0,2} ?",
      reponse: 25,
      pourquoi: "Σ z·μ = 2 + 12 + 18 + 8 = 40 et Σ μ = 1,6 ; 40 / 1,6 = 25.",
    },
    {
      id: "a13", niveau: 3, notions: ["defuzzification"], type: "nombre",
      question: "Quel est le centre de gravité de {10 : 0,5, 20 : 1, 40 : 0,5} ?",
      reponse: 22.5,
      pourquoi: "Σ z·μ = 5 + 20 + 20 = 45 et Σ μ = 2 ; 45 / 2 = 22,5.",
    },
    {
      id: "a14", niveau: 3, notions: ["defuzzification"], type: "nombre",
      question: "Quelle est la moyenne des maxima de {10 : 0,3, 20 : 1, 30 : 0,7, 40 : 1} ?",
      reponse: 30,
      pourquoi: "Le maximum 1 est atteint en 20 et en 40 : leur moyenne est 30. (Le centre de gravité, lui, vaut 84 / 3 = 28.)",
    },
    {
      id: "a15", niveau: 4, notions: ["defuzzification"], type: "qcm",
      question: "Pourquoi préfère-t-on souvent le centre de gravité à la moyenne des maxima ?",
      options: [
        { t: "Il tient compte de toute la forme de l'ensemble et varie continûment avec les entrées", juste: true, pourquoi: "La moyenne des maxima ne regarde que les points de plus haut degré et varie par sauts." },
        { t: "Il est plus simple à calculer", pourquoi: "C'est l'inverse." },
        { t: "Il ne nécessite aucune fonction d'appartenance", pourquoi: "Il en a besoin." },
        { t: "Il donne toujours un résultat dans le noyau", pourquoi: "Pas nécessairement." },
      ],
    },
    {
      id: "a16", niveau: 3, notions: ["takagi"], type: "nombre",
      question: "Deux règles de Takagi-Sugeno d'ordre 0 ont les poids 0,5 et 0,3 et les conclusions 40 et 80. Quelle est la sortie ?",
      reponse: 55,
      pourquoi: "(0,5 × 40 + 0,3 × 80) / (0,5 + 0,3) = (20 + 24) / 0,8 = 55.",
    },
    {
      id: "a17", niveau: 4, notions: ["takagi"], type: "nombre",
      question: "Pour x = 5, deux règles de poids égaux ont pour conclusions z₁ = 2x + 10 et z₂ = x. Quelle est la sortie de Takagi-Sugeno ?",
      reponse: 12.5,
      pourquoi: "z₁ = 20, z₂ = 5 ; poids égaux : (20 + 5) / 2 = 12,5.",
    },
    {
      id: "a18", niveau: 2, notions: ["exemples"], type: "qcm",
      question: "En quelle année a été ouverte la ligne du métro de Sendai conduite par contrôle flou prédictif ?",
      options: [
        { t: "1987", juste: true, pourquoi: "La ligne Namboku, conduite par le système de Hitachi." },
        { t: "1965", pourquoi: "C'est l'année de l'article de Zadeh." },
        { t: "1975", pourquoi: "C'est l'année de Mamdani et Assilian." },
        { t: "1993", pourquoi: "C'est l'année de l'article d'Elkan." },
      ],
    },
    {
      id: "a19", niveau: 3, notions: ["exemples"], type: "vraifaux",
      affirmation: "Dans le métro de Sendai, le contrôleur flou choisit à chaque instant la manœuvre qui évalue le mieux plusieurs critères (sécurité, précision d'arrêt, confort, énergie).",
      juste: true,
      pourquoi: "C'est le principe de la commande prédictive de Yasunobu et Miyamoto : on prédit l'effet de plusieurs manœuvres avec des règles floues.",
    },
    {
      id: "a20", niveau: 3, notions: ["exemples", "defuzzification"], type: "nombre",
      question: "Dans la machine à laver, le maximum des conclusions est {30 : 0,4, 40 : 0,4, 50 : 0,5, 60 : 0,5}. Quelle est la moyenne des maxima de cet ensemble de sortie ?",
      reponse: 55,
      pourquoi: "Le maximum 0,5 est atteint en 50 et en 60 : leur moyenne est 55 minutes (le centre de gravité, lui, vaut environ 46,1 : les deux méthodes ne donnent pas la même commande).",
    },
    {
      id: "a21", niveau: 4, notions: ["implicatif"], type: "vraifaux",
      affirmation: "Dans le contrôle de Mamdani, « si A alors B » est lue comme min(μ_A, μ_B), qui n'est pas une implication logique.",
      juste: true,
      pourquoi: "min(a, a) = a ≠ 1 pour a = 0,5 : l'identité n'est pas vérifiée. C'est une conjonction, et c'est pourquoi les règles s'additionnent par le maximum.",
    },
    {
      id: "a22", niveau: 4, notions: ["implicatif", "inference"], type: "qcm",
      question: "Que se passe-t-il quand on ajoute une règle conjonctive (Mamdani) ?",
      options: [
        { t: "L'ensemble de sortie s'élargit (union)", juste: true, pourquoi: "La règle ajoute des commandes possibles." },
        { t: "L'ensemble de sortie se rétrécit (intersection)", pourquoi: "C'est le cas des règles implicatives." },
        { t: "L'ensemble de sortie ne change pas", pourquoi: "Il peut changer." },
        { t: "La défuzzification devient inutile", pourquoi: "Elle reste nécessaire." },
      ],
    },
    {
      id: "a23", niveau: 2, notions: ["elkan"], type: "qcm",
      question: "En quelle année Elkan publie-t-il « The paradoxical success of fuzzy logic » (conférence AAAI) ?",
      options: [
        { t: "1993", juste: true, pourquoi: "AAAI-93, puis IEEE Expert en 1994." },
        { t: "1965", pourquoi: "C'est l'année de Zadeh." },
        { t: "1987", pourquoi: "C'est l'année du métro de Sendai." },
        { t: "2001", pourquoi: "C'est l'année de MTL." },
      ],
    },
    {
      id: "a24", niveau: 3, notions: ["elkan"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ∧ (¬p ∨ q)", valuation: { p: 0.6, q: 0.1 },
      consigne: "Classiquement équivalente à p ∧ q. Calcule p ∧ (¬p ∨ q) avec p = 0,6 et q = 0,1.",
    },
    {
      id: "a25", niveau: 3, notions: ["elkan"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ∧ q", valuation: { p: 0.6, q: 0.1 },
      consigne: "Calcule maintenant p ∧ q pour les mêmes degrés : les deux valeurs diffèrent, bien que les formules soient classiquement équivalentes.",
    },
    {
      id: "a26", niveau: 4, notions: ["elkan"], type: "qcm",
      question: "Quelle est la réponse principale de Dubois et Prade à Elkan ?",
      options: [
        { t: "La logique floue ne doit pas conserver toutes les équivalences booléennes : elle repose sur une algèbre plus faible qui permet les degrés", juste: true, pourquoi: "Le théorème d'Elkan établit qu'on ne peut pas conserver toutes les équivalences classiques avec des degrés intermédiaires, ce que les logiques floues acceptent." },
        { t: "Le théorème d'Elkan est faux", pourquoi: "La démonstration est correcte." },
        { t: "La logique floue est la logique classique", pourquoi: "Les deux diffèrent par le tiers exclu, entre autres." },
        { t: "Elkan a raison : le flou est inutile", pourquoi: "C'est la thèse d'Elkan, pas la réponse." },
      ],
    },
    {
      id: "a27", niveau: 3, notions: ["approximation"], type: "vraifaux",
      affirmation: "Les systèmes flous (Takagi-Sugeno, Mamdani) sont des approximateurs universels des fonctions continues sur un compact.",
      juste: true,
      pourquoi: "Wang (1992) et Kosko (1994) l'ont démontré pour des classes de systèmes flous.",
    },
    {
      id: "a28", niveau: 4, notions: ["approximation", "elkan"], type: "qcm",
      question: "Que montre le résultat d'approximation universelle dans le débat avec Elkan ?",
      options: [
        { t: "Les systèmes flous peuvent représenter toute fonction continue, mais d'autres méthodes aussi, ce qui nourrit la thèse d'Elkan que le succès n'est pas dû à la logique", juste: true, pourquoi: "L'universalité ne distingue pas le flou d'autres approximateurs." },
        { t: "Les systèmes flous sont les seuls approximateurs universels", pourquoi: "Les polynômes ou les réseaux de neurones le sont aussi." },
        { t: "Les systèmes flous n'approchent que les fonctions affines", pourquoi: "Ils approchent toute fonction continue." },
        { t: "Cela prouve que la logique floue est complète", pourquoi: "Aucun rapport avec la complétude." },
      ],
    },
    {
      id: "a29", niveau: 3, notions: ["critiques"], type: "qcm",
      question: "Qui a écrit « Do we need fuzzy logic ? » (1979) ?",
      options: [
        { t: "Susan Haack", juste: true, pourquoi: "Elle soutient que la logique floue est une logique déviante dont le besoin n'est pas établi." },
        { t: "Lotfi Zadeh", pourquoi: "Il défend la logique floue." },
        { t: "Timothy Williamson", pourquoi: "Il a écrit Vagueness (1994)." },
        { t: "Petr Hájek", pourquoi: "Il a écrit Metamathematics of Fuzzy Logic (1998)." },
      ],
    },
    {
      id: "a30", niveau: 3, notions: ["critiques"], type: "vraifaux",
      affirmation: "Lindley soutient que la probabilité bayésienne suffit à traiter rationnellement toute incertitude, de sorte que le flou serait inutile.",
      juste: true,
      pourquoi: "C'est sa thèse de 1987. La réponse : le flou n'est pas de l'incertitude, mais de l'appartenance graduelle à un concept.",
    },
    {
      id: "a31", niveau: 4, notions: ["critiques"], type: "qcm",
      question: "Comment répond-on à l'objection que « Paul est grand et n'est pas grand » devrait être faux et non de degré 0,5 ?",
      options: [
        { t: "Avec la conjonction forte, p ⊗ ¬p vaut 0 en Łukasiewicz ; la conjonction faible p ∧ ¬p exprime autre chose", juste: true, pourquoi: "p ⊗ ¬p = max(0, p + (1 − p) − 1) = 0." },
        { t: "En niant que les degrés existent", pourquoi: "C'est abandonner la théorie." },
        { t: "En remplaçant le minimum par le maximum", pourquoi: "Cela donnerait une disjonction." },
        { t: "On ne répond pas", pourquoi: "Il y a une réponse." },
      ],
    },
    {
      id: "a32", niveau: 4, notions: ["critiques"], type: "floue",
      tnorme: "lukasiewicz", formule: "p ⊗ ¬p", valuation: { p: 0.5 },
      consigne: "Pour p = 0,5 dans Łukasiewicz, calcule p ⊗ ¬p : la contradiction forte.",
    },
    {
      id: "a33", niveau: 3, notions: ["gmp", "defuzzification"], type: "qcm",
      question: "Pourquoi a-t-on besoin d'une défuzzification dans un contrôleur de Mamdani ?",
      options: [
        { t: "Parce que l'actionneur attend une valeur numérique, non un ensemble flou", juste: true, pourquoi: "L'inférence produit un ensemble flou ; il faut en tirer une commande." },
        { t: "Parce que les règles sont fausses", pourquoi: "Elles ne le sont pas." },
        { t: "Parce que les mesures sont aléatoires", pourquoi: "Aucun rapport." },
        { t: "Parce que le modèle de Takagi-Sugeno l'exige", pourquoi: "Takagi-Sugeno n'en a pas besoin." },
      ],
    },
  ],
};
