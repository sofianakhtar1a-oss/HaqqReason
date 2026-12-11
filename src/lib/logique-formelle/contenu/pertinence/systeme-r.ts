import type { Chapitre, Exercice } from "../types";

const taut = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, formule: string, explication: string): Exercice => ({ id, niveau, notions, type: "tautologie-n", matrice, formule, explication });
const csq = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, premisses: string[], conclusion: string, explication: string): Exercice => ({ id, niveau, notions, type: "consequence-n", matrice, premisses, conclusion, explication });

/* Les exercices se présentent du niveau 1 au niveau 5 (le tri est stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

export const systemeR: Chapitre = {
  id: "systeme-r",
  titre: "Les systèmes R et E",
  resume: "Axiomes et déduction naturelle à indices : les systèmes T, E, R (et RM), leurs axiomes (identité, préfixage, suffixage, contraction, permutation), la fusion et la disjonction intensionnelle, la déduction qui suit l'usage des hypothèses.",
  notions: [
    { id: "structurel", nom: "Les principes de l'implication : identité, préfixage, suffixage, contraction, permutation, affaiblissement" },
    { id: "tee", nom: "Les systèmes *T*, *E*, $R$ pour l'implication seule" },
    { id: "derivation", nom: "Dérivations à la Hilbert : l'assertion, la transitivité" },
    { id: "connecteurs", nom: "Conjonction, disjonction et négation dans R" },
    { id: "ni-nc", nom: "Le tiers exclu et la non-contradiction, sans l'explosion" },
    { id: "fusion", nom: "La fusion ∘ (conjonction intensionnelle) et sa résiduation" },
    { id: "fission", nom: "La disjonction intensionnelle et l'implication matérielle" },
    { id: "indices", nom: "La déduction naturelle à indices (Anderson et Belnap)" },
    { id: "usage", nom: "L'usage des hypothèses et l'échec de $p → (q → p)$" },
    { id: "hierarchie", nom: "La hiérarchie *B*, *T*, *E*, $R$, *RM* et la logique classique" },
    { id: "rm", nom: "Le mélange et le système RM" },
    { id: "lambda", nom: "Le fragment implicatif de R et le λ-calcul sans effacement (λI)" },
    {
      "id": "signes-fusion",
      "nom": "∘, +, ⊗ et les constantes t, f, T, F : fusion, fission, constantes"
    },
  ],
  sections: [
    {
      id: "principes",
      titre: "Choisir les principes de l'implication",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents ont dit ce qu'on refuse. Il faut maintenant construire. L'idée de départ est simple : partir des principes les plus naturels du « si… alors », et ne garder que ceux qui n'ouvrent pas la porte aux paradoxes. Chaque principe porte un nom, souvent emprunté à la logique combinatoire (Curry). Ils s'écrivent comme des schémas d'axiomes, avec les lettres $φ$, $ψ$, $χ$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Identité (I)", t: "$φ → φ$. Toute phrase s'implique elle-même." },
            { titre: "Préfixage (B)", t: "$(φ → ψ) → ((χ → φ) → (χ → ψ))$. On peut ajouter la même prémisse devant les deux membres d'une implication." },
            { titre: "Suffixage (B')", t: "$(φ → ψ) → ((ψ → χ) → (φ → χ))$. Une chaîne d'implications se prolonge : c'est la transitivité, écrite comme une thèse." },
            { titre: "Contraction (W)", t: "$(φ → (φ → ψ)) → (φ → ψ)$. Une prémisse utilisée deux fois peut l'être une seule fois." },
            { titre: "Permutation (C)", t: "$(φ → (ψ → χ)) → (ψ → (φ → χ))$. L'ordre des prémisses n'importe pas." },
            { titre: "Affaiblissement (K)", t: "$φ → (ψ → φ)$. Une prémisse inutile peut être ajoutée. **C'est lui qu'on abandonne** : c'est le paradoxe « le vrai est impliqué par tout »." },
          ],
        },
        {
          b: "rem",
          titre: "des logiques sous-structurelles",
          t: "Les trois derniers principes (contraction, permutation, affaiblissement) sont des règles dites **structurelles** : elles ne parlent pas d'un connecteur, mais de la manière dont les prémisses se rassemblent. Les logiques de la pertinence les gardent ou les retirent une à une. Retirer K est le geste fondateur ; retirer W donne des logiques plus faibles encore (*logiques sans contraction*, comme TW, RW) ; retirer C donne T (voir plus bas). Ces choix relèvent de ce qu'on appelle les *logiques sous-structurelles* (Restall, *An Introduction to Substructural Logics*, 2000).",
        },
      ],
    },
    {
      id: "systemes-implicatifs",
      titre: "T, E et R pour l'implication seule",
      blocs: [
        {
          b: "p",
          t: "On commence par le fragment **purement implicatif**, qui ne contient que $→$ (et les lettres) ; il suffit à fixer le caractère de chaque système. Chaque système a pour règle le **modus ponens** : de $φ$ et $φ → ψ$, on tire $ψ$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T→ (ticket entailment)", t: "Identité, préfixage, suffixage, contraction. Pas de permutation. Nom donné par Anderson et Belnap : l'idée est qu'une implication $φ → ψ$ est comme un *ticket* qui permet de passer de $φ$ à $ψ$, mais qui se présente dans l'ordre." },
            { titre: "E→ (entailment)", t: "Identité, suffixage, contraction, et une permutation **restreinte** : $(φ → ((ψ → χ) → θ)) → ((ψ → χ) → (φ → θ))$. On ne permute que devant une implication (une prémisse de forme $ψ → χ$). Le préfixage est alors démontrable." },
            { titre: "R→ (relevant implication)", t: "Identité, préfixage, suffixage, contraction, permutation complète. C'est le système le plus riche des trois ; il n'a pas $φ → (ψ → φ)$." },
          ],
        },
        {
          b: "p",
          t: "Chaque système contient le précédent : tout théorème de T→ est un théorème de E→, tout théorème de E→ en est un de R→. La différence essentielle est la **permutation**. Dans R, on peut échanger les prémisses de façon illimitée ; dans E, seulement quand la prémisse déplacée est elle-même une implication (une « entailment »), ce qui exprime l'idée que l'implication d'E est *nécessaire* ; dans T, jamais. Le chapitre sur la sémantique donnera à chaque choix sa condition sur la relation ternaire.",
        },
        {
          b: "h",
          t: "Une dérivation à la Hilbert",
        },
        {
          b: "p",
          t: "Pour voir ces axiomes fonctionner, voici comment R→ démontre l'**assertion** : si $φ$ est vraie et si $φ → ψ$ l'est, alors $ψ$ l'est, mais écrit comme une thèse.",
        },
        {
          b: "thm",
          nom: "assertion",
          t: "$φ → ((φ → ψ) → ψ)$ est un théorème de R→.",
          preuve: [
            "(1) $(φ → ψ) → (φ → ψ)$ — identité, appliquée à la formule $φ → ψ$.",
            "(2) $((φ → ψ) → (φ → ψ)) → (φ → ((φ → ψ) → ψ))$ — permutation, avec $(φ → ψ)$, $φ$ et $ψ$ à la place de ses trois lettres.",
            "(3) $φ → ((φ → ψ) → ψ)$ — modus ponens sur (1) et (2).",
          ],
        },
        {
          b: "thm",
          nom: "transitivité sous forme de règle",
          t: "De $φ → ψ$ et $ψ → χ$, on tire $φ → χ$ dans T→, E→ et R→.",
          preuve: "Par le suffixage, $(φ → ψ) → ((ψ → χ) → (φ → χ))$. Deux modus ponens successifs donnent $φ → χ$.",
        },
        {
          b: "rem",
          titre: "l'assertion est un cas de permutation",
          t: "Dans E→, la permutation n'est permise que devant une implication, et l'assertion n'est pas un théorème : c'est ce qui sépare E de R. Si $φ → ((φ → ψ) → ψ)$ valait dans E, on aurait une permutation devant la lettre $φ$ elle-même, que E interdit. L'intuition d'Anderson et Belnap : de $φ$ et $φ → ψ$, on peut conclure $ψ$ (règle), mais « $φ → ((φ → ψ) → ψ)$ » dirait qu'un simple fait $φ$ *nécessite* qu'on puisse en tirer $ψ$ chaque fois qu'on a une implication.",
        },
        {
          b: "piege",
          titre: "ce que R→ ne démontre pas",
          t: "Ni $φ → (ψ → φ)$ (affaiblissement), ni la loi de Peirce $((φ → ψ) → φ) → φ$ : ces deux tautologies classiques ne sont pas des théorèmes de R. Pour s'en assurer, on les évalue dans la matrice RM3 du chapitre « Les paradoxes de l'implication » : toutes deux y prennent la valeur 0. (Avec la disjonction, R ne démontre pas non plus la linéarité $(φ → ψ) ∨ (ψ → φ)$, mais RM3 la valide : pour la rejeter, il faut un modèle plus riche.)",
        },
      ],
    },
    {
      id: "r-complet",
      titre: "Le système R avec ∧, ∨ et ¬",
      blocs: [
        {
          b: "p",
          t: "Pour passer au langage complet on ajoute des axiomes pour la conjonction, la disjonction et la négation, **sans toucher à l'implication**. Voici la présentation d'Anderson et Belnap, par schémas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Implication", t: "Les cinq axiomes de R→ : identité, préfixage, suffixage, contraction, permutation." },
            { titre: "Conjonction", t: "$(φ ∧ ψ) → φ$ ; $(φ ∧ ψ) → ψ$ ; $((φ → ψ) ∧ (φ → χ)) → (φ → (ψ ∧ χ))$." },
            { titre: "Disjonction", t: "$φ → (φ ∨ ψ)$ ; $ψ → (φ ∨ ψ)$ ; $((φ → χ) ∧ (ψ → χ)) → ((φ ∨ ψ) → χ)$." },
            { titre: "Distribution", t: "$(φ ∧ (ψ ∨ χ)) → ((φ ∧ ψ) ∨ χ)$ (qui entraîne la distribution complète de $∧$ sur $∨$)." },
            { titre: "Négation", t: "Contraposition : $(φ → ¬ψ) → (ψ → ¬φ)$ ; double négation : $¬¬φ → φ$ ; réduction : $(φ → ¬φ) → ¬φ$." },
            { titre: "Règles", t: "Le **modus ponens** (de $φ$ et $φ → ψ$, on tire $ψ$) et l'**adjonction** (de $φ$ et $ψ$, on tire $φ ∧ ψ$)." },
          ],
        },
        {
          b: "p",
          t: "Voici ce que cela donne. Les connecteurs $∧$ et $∨$ sont dits **extensionnels** : ils se comportent comme en logique classique du point de vue des valeurs (une conjonction est vraie quand les deux membres le sont). La négation est contraposante, involutive, et **non explosive** : de $φ ∧ ¬φ$ on ne tire pas $ψ$. L'implication $→$ est **intensionnelle** : sa vérité ne dépend pas seulement des valeurs de $φ$ et de $ψ$.",
        },
        {
          b: "thm",
          nom: "tiers exclu et non-contradiction dans R",
          t: "$φ ∨ ¬φ$ et $¬(φ ∧ ¬φ)$ sont des théorèmes de R. L'explosion $(φ ∧ ¬φ) → ψ$ et son dual $φ → (ψ ∨ ¬ψ)$ n'en sont pas.",
          preuve: "Le partage des variables écarte les deux dernières (chapitre précédent). Pour la non-contradiction, notons $χ$ la formule $φ ∧ ¬φ$. On a $χ → ¬φ$ (axiome de conjonction) et $χ → φ$, donc, par contraposition, $¬φ → ¬χ$ ; par suffixage, $χ → ¬χ$ ; la réduction $(χ → ¬χ) → ¬χ$ donne $¬χ$, c'est-à-dire $¬(φ ∧ ¬φ)$. Le tiers exclu s'en tire en appliquant la non-contradiction à $¬φ$, puis la loi de De Morgan et la double négation (deux lois démontrables dans R).",
        },
        {
          b: "p",
          t: "R n'est donc pas une logique qui affaiblit tout. Il garde la **non-contradiction** et le **tiers exclu** comme thèses ; il refuse seulement l'explosion et son dual « tout implique le tiers exclu », qui sont des implications sans lien de contenu. Une théorie peut y être contradictoire sans être triviale (voir le chapitre « L'explosion et son refus » de la logique paraconsistante).",
        },
        {
          b: "rem",
          titre: "la négation de R",
          t: "Comme R ne démontre pas l'explosion, on ne peut pas, dans R, passer de $φ$ et $¬φ$ à $ψ$. Mais R garde la réduction à l'absurde : $((φ → ψ) ∧ (φ → ¬ψ)) → ¬φ$ en est un théorème (axiome de conjonction, puis contraposition et non-contradiction de $ψ ∧ ¬ψ$). Ce qui manque à R n'est donc pas le raisonnement par l'absurde, mais l'inférence d'une phrase quelconque à partir d'une contradiction.",
        },
      ],
    },
    {
      id: "fusion",
      titre: "Fusion, fission et implication matérielle",
      blocs: [
        {
          b: "p",
          t: "L'implication de R est bien plus que $¬φ ∨ ψ$. Pour la mesurer, on définit deux connecteurs **intensionnels** qui lui correspondent, comme $∧$ et $∨$ correspondent à des extensions.",
        },
        {
          b: "def",
          titre: "fusion et fission",
          t: [
            "La **fusion** (ou *conjonction intensionnelle*, ou *cotenabilité*, notée $∘$ ici et chez Anderson, Belnap et Dunn ; on rencontre aussi ⊗, notamment en logique linéaire) se définit par $φ ∘ ψ ≝ ¬(φ → ¬ψ)$ : « il n'est pas vrai que $φ$ implique la négation de $ψ$ », c'est-à-dire « $φ$ et $ψ$ sont *compatibles*, en un sens fort ».",
            "La **fission** (ou *disjonction intensionnelle*, notée + dans la littérature) se définit par *φ + ψ* ≝ $¬φ → ψ$ : « si ce n'est pas $φ$, alors $ψ$ ». Elle est la duale de la fusion.",
            "Le connecteur de **l'implication matérielle** de R se note *φ ⊃ ψ* ≝ $¬φ ∨ ψ$. Ce n'est plus l'implication du système : c'est une disjonction.",
          ],
        },
        {
          b: "thm",
          nom: "résiduation",
          t: "Dans R, $(φ ∘ ψ) → χ$ et $φ → (ψ → χ)$ sont équivalentes (chacune implique l'autre).",
          preuve: [
            "En remplaçant $∘$ par sa définition : $(φ ∘ ψ) → χ$ s'écrit $¬(φ → ¬ψ) → χ$.",
            "Par contraposition et double négation, c'est équivalent à $¬χ → (φ → ¬ψ)$.",
            "Par permutation, c'est équivalent à $φ → (¬χ → ¬ψ)$.",
            "Par contraposition de nouveau, c'est équivalent à $φ → (ψ → χ)$.",
          ],
        },
        {
          b: "p",
          t: "La résiduation dit que la fusion est à l'implication ce que l'adjoint est à l'application : on peut « mettre les prémisses ensemble » avec $∘$ ou les « mettre en file » avec $→$. Une conséquence : $φ → (ψ → (φ ∘ ψ))$ est un théorème, et la fusion est commutative (par permutation). Mais la fusion n'est pas la conjonction extensionnelle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$φ ∘ ψ → φ$ n'est pas un théorème", t: "Par résiduation, elle équivaut à $φ → (ψ → φ)$, c'est-à-dire à l'affaiblissement. La fusion ne se détache donc pas comme la conjonction." },
            { titre: "$φ → (φ ∘ φ)$ est un théorème", t: "Par résiduation, l'identité $(φ ∘ φ) → (φ ∘ φ)$ équivaut à $φ → (φ → (φ ∘ φ))$, et la contraction donne alors $φ → (φ ∘ φ)$. Utiliser deux fois la même prémisse revient à l'utiliser une fois." },
            { titre: "$(φ ∘ φ) → φ$ n'est pas un théorème de R", t: "Par résiduation, elle équivaut à $φ → (φ → φ)$, le **mélange** : c'est précisément l'axiome qui sépare RM de R." },
            { titre: "*φ + ψ* entraîne $φ ∨ ψ$", t: "De $¬φ → ψ$ on tire $¬¬φ ∨ ψ$ puis $φ ∨ ψ$. La fission est donc plus forte que la disjonction extensionnelle ; la réciproque est le **syllogisme disjonctif** et échoue (voir « Le syllogisme disjonctif en question »)." },
          ],
        },
        {
          "b": "h",
          "t": "Les mêmes signes ailleurs, et les constantes"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "∘ n'est pas ∧ (même si elle y ressemble)",
              "t": "φ ∧ ψ est vraie quand les deux le sont : on peut en tirer φ. La fusion φ ∘ ψ dit seulement que φ et ψ sont **compatibles** : on n'en tire pas φ. Chaque fois qu'on remplace une fusion par une conjonction, on gagne à tort le droit de « détacher »."
            },
            {
              "titre": "+ n'est pas ∨",
              "t": "La fission φ + ψ ≝ ¬φ → ψ entraîne φ ∨ ψ, pas l'inverse : c'est la différence entre « si ce n'est pas φ, alors ψ » (un lien) et « φ ou ψ » (un fait). Le signe + n'a ici aucun rapport avec l'addition de nombres ni avec la somme de la méréologie."
            },
            {
              "titre": "∘ et ⊗ dans les autres logiques",
              "t": "Le ∘ de la fusion est un connecteur binaire. Le ∘ de la consistance des LFI ne prend qu'un argument (chapitre « Da Costa, Jaśkowski et les autres » de la logique paraconsistante) ; la conjonction forte ⊗ de Łukasiewicz vaut max(0, a + b − 1) (chapitre « La logique de Łukasiewicz ») ; ⊗ est aussi la t-norme de la logique floue et la conjonction « multiplicative » de la logique linéaire, très proche de la fusion de R."
            },
            {
              "titre": "t et ⊤ (et f, ⊥)",
              "t": "Les versions de R avec constantes ajoutent t, « la conjonction de toutes les vérités logiques » (c'est l'élément neutre de la fusion : t ∘ φ équivaut à φ), et f ≝ ¬t. Elles ajoutent aussi T (« le vrai ») et F (« le faux »), qui sont le sommet et la base du treillis : φ → T et F → φ valent pour toute φ. Dans R, t n'est pas T : t est le neutre de ∘, T celui de ∧. En logique classique, où il n'y a qu'une conjonction, les deux se confondent avec ⊤."
            }
          ]
        },
        {
          b: "p",
          t: "On touche là au cœur de la différence entre classique et pertinent. En classique, $φ ∨ ψ$, *φ + ψ* et *¬φ ⊃ ψ* sont équivalentes (« ou » et « si ce n'est pas… alors » disent la même chose). En pertinence, elles se séparent. Les deux implications $φ → ψ$ et *φ ⊃ ψ* sont distinctes : la première *entraîne* la seconde, mais non l'inverse, et le modus ponens vaut pour la première, non pour la seconde.",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["p → q", "¬p ∨ q"],
          legende: "Dans RM3, l'implication $p → q$ (première colonne) et la matérielle $¬p ∨ q$ (seconde) ne coïncident plus : pour *p = 1* et *q = ½*, l'implication vaut 0 mais $¬p ∨ q$ vaut ½.",
        },
        {
          b: "p",
          t: "Pour le modus ponens, la matérielle pose un problème qui occupe tout le dernier chapitre : du couple $φ$ et $¬φ ∨ ψ$, on ne tire pas $ψ$. C'est le syllogisme disjonctif, qui n'est autre que le modus ponens pour *⊃*.",
        },
      ],
    },
    {
      id: "indices",
      titre: "La déduction naturelle à indices",
      blocs: [
        {
          b: "p",
          t: "Les dérivations à la Hilbert sont pénibles. Anderson et Belnap ont construit, sur le modèle de la déduction naturelle de Fitch, une présentation qui **suit l'usage des hypothèses**. L'idée : chaque ligne porte un ensemble d'**indices**, qui note quelles hypothèses ont servi à l'obtenir. Une règle d'introduction de l'implication n'est permise que si l'hypothèse qu'on décharge figure parmi les indices de la ligne : sinon, elle n'a pas servi, et le lien manque.",
        },
        {
          b: "def",
          titre: "règles à indices pour R",
          t: [
            "**Hypothèse.** On peut poser une hypothèse $φ$ en ouvrant une sous-preuve. On lui donne un indice $k$ nouveau : la ligne s'écrit $φ$ {k} (« $φ$ d'indice {k} »).",
            "**Modus ponens ($→$E).** De $φ$ {a} et $(φ → ψ)$ {b}, on tire $ψ$ {a ∪ b} : l'ensemble des indices est la réunion des deux.",
            "**Introduction de l'implication ($→$I).** Si, dans la sous-preuve ouverte par l'hypothèse $φ$ {k}, on a obtenu $ψ$ {a} avec **$k$ dans $a$**, on conclut (φ → ψ)_{a ∖ {k}}. Si $k$ n'est pas dans $a$, la règle est **interdite**.",
            "**Réitération.** Dans R, toute ligne de la preuve extérieure peut être recopiée dans une sous-preuve, avec ses indices.",
            "**Conjonction et disjonction.** De $φ$ {a} et $ψ$ {a} (même ensemble), on tire $(φ ∧ ψ)$ {a} ; de $(φ ∧ ψ)$ {a} on tire $φ$ {a} et $ψ$ {a} ; de $φ$ {a} on tire $(φ ∨ ψ)$ {a}. L'élimination de $∨$ et la négation demandent des règles de plus (Anderson et Belnap, *Entailment*), qu'on ne détaille pas.",
          ],
        },
        {
          b: "p",
          t: "Les formules sans hypothèse libre ont un ensemble d'indices **vide** : ce sont les théorèmes. Les ensembles d'indices sont de vrais ensembles : l'hypothèse $k$ utilisée deux fois compte toujours pour un seul $k$ (c'est la contraction, qui est donc libre dans R).",
        },
        {
          b: "ex",
          titre: "identité : $φ → φ$",
          t: [
            "Profondeur 1 : $φ$ {1} — hypothèse.",
            "Profondeur 0 : $(φ → φ)$ ∅ — $→$I sur la ligne précédente (l'indice 1 est bien dans {1} ; on le retire).",
          ],
        },
        {
          b: "ex",
          titre: "assertion : $φ → ((φ → ψ) → ψ)$",
          t: [
            "1. (profondeur 1) $φ$ {1} — hypothèse.",
            "2. (profondeur 2) $(φ → ψ)$ {2} — hypothèse.",
            "3. (profondeur 2) $φ$ {1} — réitération de la ligne 1.",
            "4. (profondeur 2) $ψ$ {1,2} — $→$E sur 3 et 2.",
            "5. (profondeur 1) $((φ → ψ) → ψ)$ {1} — $→$I : l'indice 2 est dans {1,2} ; on le retire.",
            "6. (profondeur 0) $(φ → ((φ → ψ) → ψ))$ ∅ — $→$I : l'indice 1 est dans {1}.",
          ],
        },
        {
          b: "ex",
          titre: "contraction : $(φ → (φ → ψ)) → (φ → ψ)$",
          t: [
            "1. (profondeur 1) $(φ → (φ → ψ))$ {1} — hypothèse.",
            "2. (profondeur 2) $φ$ {2} — hypothèse.",
            "3. (profondeur 2) $(φ → (φ → ψ))$ {1} — réitération de 1.",
            "4. (profondeur 2) $(φ → ψ)$ {1,2} — $→$E sur 2 et 3.",
            "5. (profondeur 2) $ψ$ {1,2} — $→$E sur 2 et 4 : les indices s'unissent en *\\{1,2\\} ∪ \\{2\\} = \\{1,2\\}*.",
            "6. (profondeur 1) $(φ → ψ)$ {1} — $→$I (l'indice 2 est dans {1,2}).",
            "7. (profondeur 0) $((φ → (φ → ψ)) → (φ → ψ))$ ∅ — $→$I.",
          ],
        },
        {
          b: "h",
          t: "Pourquoi l'affaiblissement échoue",
        },
        {
          b: "ex",
          titre: "la tentative de $φ → (ψ → φ)$",
          t: [
            "1. (profondeur 1) $φ$ {1} — hypothèse.",
            "2. (profondeur 2) $ψ$ {2} — hypothèse.",
            "3. (profondeur 2) $φ$ {1} — réitération de la ligne 1.",
            "4. On voudrait conclure $(ψ → φ)$ par $→$I en déchargeant l'hypothèse $ψ$ {2}. Mais la ligne 3 porte l'indice {1}, qui ne contient pas 2 : l'hypothèse $ψ$ n'a pas servi à obtenir $φ$. **La règle est interdite.**",
          ],
        },
        {
          b: "p",
          t: "On lit sur cette dérivation le sens exact de « pertinence » : on a *supposé* $ψ$, mais on n'a **pas utilisé** $ψ$ pour obtenir $φ$. En logique classique la preuve passerait (l'hypothèse inutile se décharge toujours). Ici, non. C'est la condition d'usage qui remplace le partage des variables comme critère de ce qu'on peut déduire.",
        },
        {
          b: "thm",
          nom: "correspondance entre indices et théorèmes",
          t: "Pour les formules construites avec $→$ et $∧$, une formule est un théorème de R si et seulement si elle s'obtient dans une preuve à indices avec l'ensemble vide d'indices.",
          preuve: "Chaque axiome se déduit par des preuves à indices comme celles ci-dessus (identité, assertion, contraction, ...). Réciproquement, les règles à indices se traduisent en dérivations à la Hilbert par une induction classique sur la longueur de la preuve (Anderson et Belnap, *Entailment*, vol. I). Le détail n'est pas reproduit.",
        },
        {
          b: "rem",
          titre: "E, T et la réitération",
          t: "Dans E, on ne peut réitérer dans une sous-preuve que les lignes de la forme $φ → ψ$ (des implications) : une lettre seule ne passe pas. L'assertion ci-dessus utilise la réitération de $φ$ (ligne 3) : elle n'est donc plus dérivable. Pour T, on contrôle en plus l'*ordre* d'usage des hypothèses. C'est la même idée, avec des règles de plus en plus étroites.",
        },
      ],
    },
    {
      id: "hierarchie",
      titre: "La hiérarchie, le mélange et le λ-calcul",
      blocs: [
        {
          b: "p",
          t: "Les systèmes se rangent par inclusion : chacun démontre tout ce que démontre le précédent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "B, DW, TW (faibles)", t: "Systèmes de Routley et Meyer, sans contraction ni permutation : B (« logique de base »), DW, TW (T sans contraction). Ils sont utiles pour dissocier les principes." },
            { titre: "T", t: "Identité, préfixage, suffixage, contraction. Pas de permutation." },
            { titre: "E", t: "T plus une permutation restreinte, et une nécessité définie par *□φ ≝ (φ → φ) → φ*." },
            { titre: "R", t: "E plus la permutation complète, donc l'assertion. Le système « le plus pertinent » au sens naturel." },
            { titre: "RM (R-mingle)", t: "R plus le **mélange** $φ → (φ → φ)$, étudié par Meyer et Dunn ; ses matrices prolongent celle de Sobociński (1952). Il n'a plus la propriété de partage." },
            { titre: "La logique classique", t: "R plus l'affaiblissement $φ → (ψ → φ)$. Tout théorème de R, de RM, d'E et de T est un théorème classique." },
          ],
        },
        {
          b: "p",
          t: "Le système RM a un statut particulier. Ses matrices naturelles sont les chaînes de Sugihara, dont RM3 est la plus petite chaîne non classique : Dunn (1970) a démontré que RM est complet pour la classe de ces matrices. Il est donc plus *simple* à étudier que R, mais il viole le partage (chapitre précédent). On s'en sert, avec précaution, comme d'un laboratoire.",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["p → (p → p)", "(p → (p → q)) → (p → q)"],
          legende: "Le mélange et la contraction sont tous deux valides dans RM3. Le mélange n'est pas un théorème de R : la logique de RM3 est donc strictement plus forte que R.",
        },
        {
          b: "h",
          t: "Le λ-calcul sans effacement",
        },
        {
          b: "p",
          t: "Les principes I (identité), B, C et W sont des types de combinateurs : B = *λxyz.x(yz)*, C = *λxyz.xzy*, W = *λxy.xyy*, I = *λx.x*. Aucun n'efface une variable. Le combinateur K = *λxy.x* en efface une ; son type est justement $φ → (ψ → φ)$.",
        },
        {
          b: "thm",
          nom: "R→ et le λI-calcul",
          t: "Une formule est un théorème de R→ si et seulement s'il existe un terme clos du λ-calcul, de ce type, dans lequel chaque variable liée est **utilisée au moins une fois** (un λI-terme).",
          preuve: "Résultat classique de la logique combinatoire (Curry, Church ; voir Hindley et Seldin, *Introduction to Combinators and λ-Calculus*, 1986, et Anderson et Belnap, *Entailment*, vol. I). Il est la version « pertinente » de la correspondance de Curry-Howard (voir le chapitre « Preuves et programmes » de la logique intuitionniste).",
        },
        {
          b: "retenir",
          t: [
            "R→ a cinq principes : identité, préfixage, suffixage, contraction, permutation. Il n'a **pas** l'affaiblissement.",
            "T→ n'a pas la permutation ; E→ n'a que la permutation devant une implication ; la chaîne T ⊂ E ⊂ R ⊂ RM ⊂ classique est stricte.",
            "R garde le tiers exclu et la non-contradiction ; il rejette l'explosion et son dual.",
            "La fusion $φ ∘ ψ ≝ ¬(φ → ¬ψ)$ est la conjonction intensionnelle : $(φ ∘ ψ) → χ$ équivaut à $φ → (ψ → χ)$. La fission est $¬φ → ψ$.",
            "Dans la déduction à indices, une hypothèse ne se décharge que si elle a servi : c'est l'usage, plus fin que le partage des variables.",
            "Le mélange $φ → (φ → φ)$ sépare RM de R ; RM3 est la plus petite chaîne de Sugihara non classique.",
          ],
        },
      ],
    },
  ],
  exercices: parNiveau([
    {
      id: "e01",
      niveau: 1,
      notions: ["structurel"],
      type: "qcm",
      question: "Quel principe l'implication de R abandonne-t-elle, par rapport à la logique classique ?",
      options: [
        { t: "L'affaiblissement $φ → (ψ → φ)$", juste: true, pourquoi: "C'est le principe qui permet d'ajouter une hypothèse inutile ; c'est le paradoxe « le vrai est impliqué par tout »." },
        { t: "La permutation", pourquoi: "R la garde ; c'est T qui l'abandonne." },
        { t: "La contraction", pourquoi: "R la garde ; elle est abandonnée dans TW et RW." },
        { t: "L'identité", pourquoi: "Aucune logique de la pertinence usuelle ne la rejette." },
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["structurel"],
      type: "qcm",
      question: "Quel schéma est le **suffixage** ?",
      options: [
        { t: "$(φ → ψ) → ((ψ → χ) → (φ → χ))$", juste: true, pourquoi: "On suffixe $ψ → χ$ à $φ → ψ$ : c'est la transitivité sous forme de thèse." },
        { t: "$(φ → ψ) → ((χ → φ) → (χ → ψ))$", pourquoi: "C'est le préfixage : on préfixe *χ →* des deux côtés." },
        { t: "$(φ → (φ → ψ)) → (φ → ψ)$", pourquoi: "C'est la contraction." },
        { t: "$(φ → (ψ → χ)) → (ψ → (φ → χ))$", pourquoi: "C'est la permutation." },
      ],
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["structurel"],
      type: "qcm",
      question: "Quel schéma est la **contraction** ?",
      options: [
        { t: "$(φ → (φ → ψ)) → (φ → ψ)$", juste: true, pourquoi: "Une prémisse utilisée deux fois peut l'être une seule fois." },
        { t: "$φ → φ$", pourquoi: "C'est l'identité." },
        { t: "$φ → (ψ → φ)$", pourquoi: "C'est l'affaiblissement." },
        { t: "$(φ → (ψ → χ)) → (ψ → (φ → χ))$", pourquoi: "C'est la permutation." },
      ],
    },
    {
      id: "e04",
      niveau: 2,
      notions: ["tee"],
      type: "qcm",
      question: "Quelle est la différence entre R→ et T→ ?",
      options: [
        { t: "R→ a la permutation, T→ ne l'a pas", juste: true, pourquoi: "T→ est R→ privé de la permutation : on y trouve identité, préfixage, suffixage, contraction." },
        { t: "R→ a l'affaiblissement, T→ ne l'a pas", pourquoi: "Aucun des deux n'a l'affaiblissement." },
        { t: "T→ a la contraction, R→ ne l'a pas", pourquoi: "Les deux ont la contraction." },
        { t: "R→ n'a pas de modus ponens", pourquoi: "Le modus ponens est la règle commune des deux." },
      ],
    },
    {
      id: "e05",
      niveau: 2,
      notions: ["tee", "hierarchie"],
      type: "vraifaux",
      affirmation: "Tout théorème de E→ est un théorème de R→, mais non l'inverse.",
      juste: true,
      pourquoi: "E→ a une permutation restreinte, que R→ a en pleine force ; l'assertion $φ → ((φ → ψ) → ψ)$ est un théorème de R→ qui n'en est pas un de E→.",
    },
    {
      id: "e06",
      niveau: 2,
      notions: ["tee"],
      type: "qcm",
      question: "Que veut dire « permutation restreinte » en E ?",
      options: [
        { t: "On ne permute que devant une implication : $(φ → ((ψ → χ) → θ)) → ((ψ → χ) → (φ → θ))$", juste: true, pourquoi: "La prémisse déplacée est de la forme $ψ → χ$, une implication, ce qui exprime la nécessité de l'implication d'E." },
        { t: "On permute seulement deux lettres", pourquoi: "Le nombre de lettres n'a rien à voir." },
        { t: "On permute seulement en présence de la négation", pourquoi: "La restriction porte sur la forme de la prémisse, non sur la négation." },
        { t: "On n'a pas du tout de permutation", pourquoi: "C'est T, pas E." },
      ],
    },
    {
      id: "e07",
      niveau: 2,
      notions: ["derivation"],
      type: "qcm",
      question: "Pour dériver l'assertion dans R→, on utilise l'identité sur $φ → ψ$ et ... ?",
      options: [
        { t: "La permutation, puis le modus ponens", juste: true, pourquoi: "De $(φ → ψ) → (φ → ψ)$, la permutation donne $φ → ((φ → ψ) → ψ)$." },
        { t: "L'affaiblissement, puis le modus ponens", pourquoi: "L'affaiblissement n'est pas un axiome de R." },
        { t: "La contraction seule", pourquoi: "Elle ne permet pas de déplacer $φ$ avant $φ → ψ$." },
        { t: "Le suffixage seul", pourquoi: "Il donne la transitivité, pas l'échange de prémisses." },
      ],
    },
    taut("e08", 2, ["structurel", "derivation"], "RM3", "p → p", "L'identité est valide dans toute matrice de la pertinence : *0 → 0* vaut 1, *½ → ½* vaut ½, *1 → 1* vaut 1."),
    taut("e09", 2, ["structurel"], "RM3", "(p → q) → ((q → r) → (p → r))", "Le suffixage est un théorème de R, donc valide dans RM3. On le vérifie sur les 27 valuations."),
    taut("e10", 2, ["structurel"], "RM3", "(p → (p → q)) → (p → q)", "La contraction est un axiome de R : valide dans RM3."),
    taut("e11", 2, ["structurel"], "RM3", "(p → (q → r)) → (q → (p → r))", "La permutation est un axiome de R : valide dans RM3."),
    taut("e12", 2, ["structurel", "derivation"], "RM3", "(p → q) → ((p → (q → r)) → (p → r))", "C'est l'auto-distribution de l'implication, un théorème de R (par préfixage, contraction et permutation) : valide dans RM3, sur les 27 valuations."),
    taut("e13", 3, ["derivation"], "RM3", "p → ((p → q) → q)", "L'assertion est un théorème de R→ : valide dans RM3."),
    taut("e14", 3, ["tee", "derivation"], "RM3", "(p → q) → ((r → p) → (r → q))", "Le préfixage est un axiome de R : valide dans RM3."),
    taut("e15", 3, ["connecteurs"], "RM3", "(p ∧ q) → (p → q)", "Pas valide : avec *p = 1*, *q = ½*, la conjonction vaut ½ et $p → q$ vaut 0. Une conjonction ne permet pas de passer de $p$ à $q$ (c'est un piège de « l'affaiblissement caché »)."),
    taut("e16", 3, ["connecteurs"], "RM3", "((p → q) ∧ (p → r)) → (p → (q ∧ r))", "C'est l'axiome de conjonction : valide dans RM3."),
    taut("e17", 3, ["ni-nc"], "RM3", "¬(p ∧ ¬p)", "La non-contradiction est un théorème de R : valide dans RM3 ($p ∧ ¬p$ vaut 0 ou ½, donc sa négation vaut 1 ou ½)."),
    taut("e18", 3, ["ni-nc"], "RM3", "p ∨ ¬p", "Le tiers exclu est un théorème de R : valide dans RM3 ($p ∨ ¬p$ vaut ½ ou 1)."),
    taut("e19", 3, ["ni-nc", "connecteurs"], "RM3", "p → (q ∨ ¬q)", "Pas valide : avec *p = 1* et *q = ½*, $q ∨ ¬q$ vaut ½ et *1 → ½ = 0*. R garde le tiers exclu $q ∨ ¬q$, mais n'a pas son dual, « tout implique le tiers exclu »."),
    taut("e20", 3, ["connecteurs"], "RM3", "(p → ¬p) → ¬p", "La réduction est un axiome de la négation de R : valide dans RM3."),
    {
      id: "e21",
      niveau: 3,
      notions: ["fusion"],
      type: "qcm",
      question: "Comment définit-on la fusion $φ ∘ ψ$ dans R ?",
      options: [
        { t: "$¬(φ → ¬ψ)$", juste: true, pourquoi: "« Il n'est pas vrai que $φ$ implique la négation de $ψ$ » : $φ$ et $ψ$ sont compatibles en un sens fort." },
        { t: "$¬φ → ψ$", pourquoi: "C'est la fission (disjonction intensionnelle)." },
        { t: "$¬φ ∨ ψ$", pourquoi: "C'est l'implication matérielle." },
        { t: "$φ ∧ ψ$", pourquoi: "C'est la conjonction extensionnelle, un autre connecteur." },
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["fusion"],
      type: "vraifaux",
      affirmation: "Dans R, $(φ ∘ ψ) → χ$ et $φ → (ψ → χ)$ sont équivalentes.",
      juste: true,
      pourquoi: "C'est la résiduation : par définition de $∘$, contraposition, permutation et contraposition de nouveau, on passe de l'une à l'autre.",
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["fusion", "rm"],
      type: "qcm",
      question: "À quelle thèse équivaut $(φ ∘ φ) → φ$ par résiduation, et que sépare-t-elle ?",
      options: [
        { t: "Le mélange $φ → (φ → φ)$ ; elle sépare RM de R", juste: true, pourquoi: "Par résiduation, $(φ ∘ φ) → φ$ équivaut à $φ → (φ → φ)$ ; c'est l'axiome ajouté à R pour obtenir RM." },
        { t: "La contraction ; elle sépare R de T", pourquoi: "La contraction est $φ → (φ ∘ φ)$ (l'autre sens) ; T la contient déjà." },
        { t: "L'affaiblissement ; elle sépare R de la logique classique", pourquoi: "L'affaiblissement est $φ ∘ ψ → φ$ ; ce n'est pas le cas *ψ = φ* qui nous occupe." },
        { t: "L'identité ; elle ne sépare rien", pourquoi: "L'identité $φ → φ$ n'a pas de fusion." },
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["fusion"],
      type: "qcm",
      question: "Quelle thèse est un théorème de R, parmi ces quatre ?",
      options: [
        { t: "$φ → (φ ∘ φ)$", juste: true, pourquoi: "Par résiduation, $(φ ∘ φ) → (φ ∘ φ)$ équivaut à $φ → (φ → (φ ∘ φ))$ ; la contraction donne alors $φ → (φ ∘ φ)$." },
        { t: "$(φ ∘ ψ) → φ$", pourquoi: "Par résiduation, elle équivaut à $φ → (ψ → φ)$, c'est-à-dire à l'affaiblissement, que R rejette." },
        { t: "$(φ ∘ φ) → φ$", pourquoi: "Par résiduation, elle équivaut à $φ → (φ → φ)$, le mélange : ce n'est pas un théorème de R." },
        { t: "$φ → (ψ → φ)$", pourquoi: "C'est l'affaiblissement, rejeté par R." },
      ],
    },
    csq("e25", 3, ["fission"], "RM3", ["p → q"], "¬p ∨ q", "Valide : l'implication entraîne la matérielle ($p → q$ désignée donne $¬p ∨ q$ désignée)."),
    csq("e26", 3, ["fission"], "RM3", ["¬p ∨ q"], "p → q", "Non valide : avec *p = 1*, *q = ½*, la prémisse vaut ½ (désignée) et l'implication $p → q$ vaut 0. La matérielle n'entraîne pas l'implication."),
    csq("e27", 3, ["fission", "connecteurs"], "RM3", ["p", "p → q"], "q", "Valide : le modus ponens préserve la désignation dans RM3 : si $p$ est désignée et $p → q$ aussi, alors $q$ l'est."),
    csq("e28", 4, ["fission"], "RM3", ["p", "¬p ∨ q"], "q", "Non valide : avec *p = ½*, *q = 0*, les deux prémisses valent ½ et $q$ vaut 0. Le modus ponens pour la matérielle ne vaut pas : c'est le syllogisme disjonctif."),
    csq("e29", 3, ["connecteurs"], "RM3", ["p", "q"], "p ∧ q", "Valide : c'est l'adjonction, règle primitive de R. Si deux formules sont désignées, leur conjonction l'est (la valeur est le minimum, toujours désigné)."),
    {
      id: "e30",
      niveau: 2,
      notions: ["indices", "usage"],
      type: "qcm",
      question: "Dans la déduction à indices, quand peut-on conclure $(φ → ψ)$ en déchargeant l'hypothèse $φ$ {k} ?",
      options: [
        { t: "Quand la ligne de $ψ$ porte l'indice $k$ : l'hypothèse a servi", juste: true, pourquoi: "C'est la condition d'usage : on retire $k$ de l'ensemble d'indices." },
        { t: "Toujours", pourquoi: "C'est la règle classique ; la pertinence la limite." },
        { t: "Seulement quand $ψ$ est une lettre", pourquoi: "La forme de $ψ$ ne joue aucun rôle." },
        { t: "Seulement quand l'ensemble d'indices est vide", pourquoi: "Il peut contenir d'autres indices (hypothèses extérieures)." },
      ],
    },
    {
      id: "e31",
      niveau: 3,
      notions: ["indices"],
      type: "qcm",
      question: "Dans la règle $→$E, de $φ$ {a} et $(φ → ψ)$ {b}, quels indices a $ψ$ ?",
      options: [
        { t: "$a ∪ b$ (la réunion)", juste: true, pourquoi: "La conclusion dépend de toutes les hypothèses dont dépendaient les prémisses." },
        { t: "$a ∩ b$ (l'intersection)", pourquoi: "On perdrait des dépendances réelles." },
        { t: "$a$ seulement", pourquoi: "On oublierait celles de $φ → ψ$." },
        { t: "L'ensemble vide", pourquoi: "On perdrait toute trace de l'usage." },
      ],
    },
    {
      id: "e32",
      niveau: 3,
      notions: ["indices", "usage"],
      type: "vraifaux",
      affirmation: "Dans la tentative de preuve de $φ → (ψ → φ)$, la règle $→$I est interdite parce que l'indice de l'hypothèse $ψ$ n'est pas dans l'ensemble d'indices de la ligne de $φ$.",
      juste: true,
      pourquoi: "La ligne $φ$ {1} réitérée n'a pour indice que 1 ; l'hypothèse $ψ$ {2} n'y figure pas : elle n'a pas servi, on ne peut pas la décharger.",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["indices"],
      type: "nombre",
      question: "Dans la preuve à indices de la contraction $(φ → (φ → ψ)) → (φ → ψ)$ (voir le cours), quel est le nombre d'hypothèses ouvertes en profondeur 2 ?",
      reponse: 2,
      pourquoi: "Il y a l'hypothèse $(φ → (φ → ψ))$ {1} (profondeur 1) et l'hypothèse $φ$ {2} (profondeur 2) ; en profondeur 2, les deux sont actives : 2 hypothèses ouvertes.",
    },
    {
      id: "e34",
      niveau: 3,
      notions: ["hierarchie"],
      type: "qcm",
      question: "Quelle chaîne d'inclusions est correcte ?",
      options: [
        { t: "T ⊂ E ⊂ R ⊂ RM ⊂ logique classique", juste: true, pourquoi: "Chaque système démontre tout ce que démontre le précédent, et un peu plus." },
        { t: "R ⊂ E ⊂ T", pourquoi: "C'est l'inverse : T est le plus faible." },
        { t: "E ⊂ T ⊂ R", pourquoi: "T est contenu dans E, non l'inverse." },
        { t: "RM ⊂ R ⊂ E", pourquoi: "R est contenu dans RM." },
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["rm", "hierarchie"],
      type: "tautologie-n",
      matrice: "RM3",
      formule: "p → (p → p)",
      explication: "Le mélange est valide dans RM3 (c'est un théorème de RM) ; ce n'est pas un théorème de R.",
    },
    {
      id: "e36",
      niveau: 3,
      notions: ["rm"],
      type: "vraifaux",
      affirmation: "Le système RM a la propriété de partage des variables.",
      juste: false,
      pourquoi: "RM démontre $(p ∧ ¬p) → (q ∨ ¬q)$, où l'antécédent et le conséquent n'ont aucune variable commune.",
    },
    {
      id: "e37",
      niveau: 4,
      notions: ["lambda"],
      type: "qcm",
      question: "Quel combinateur est justement exclu de R, et pourquoi ?",
      options: [
        { t: "K, qui efface une variable : son type est $φ → (ψ → φ)$", juste: true, pourquoi: "K = *λxy.x* ne fait pas usage de $y$ : c'est l'affaiblissement, rejeté par R." },
        { t: "W, qui duplique une variable", pourquoi: "W est la contraction, que R accepte." },
        { t: "C, qui permute deux variables", pourquoi: "C est la permutation, que R accepte (et E restreint, T rejette)." },
        { t: "I, qui est l'identité", pourquoi: "I a pour type $φ → φ$, valide partout." },
      ],
    },
    {
      id: "e38",
      niveau: 4,
      notions: ["lambda", "usage"],
      type: "vraifaux",
      affirmation: "R→ est le fragment implicatif correspondant au λ-calcul où chaque variable liée est utilisée au moins une fois.",
      juste: true,
      pourquoi: "C'est la correspondance de Curry-Howard « pertinente » : l'interdiction d'effacer une variable est l'interdiction de l'affaiblissement.",
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["ni-nc", "connecteurs"],
      type: "qcm",
      question: "Laquelle de ces affirmations sur R est correcte ?",
      options: [
        { t: "R démontre $φ ∨ ¬φ$ et $¬(φ ∧ ¬φ)$, mais ni $(φ ∧ ¬φ) → ψ$ ni $φ → (ψ ∨ ¬ψ)$", juste: true, pourquoi: "Les deux premières sont des théorèmes de R ; les deux dernières ne partagent aucune variable." },
        { t: "R ne démontre ni le tiers exclu ni la non-contradiction", pourquoi: "Il les démontre : R n'est pas une logique paracomplète." },
        { t: "R démontre l'explosion mais pas le tiers exclu", pourquoi: "C'est le contraire de la vérité." },
        { t: "R démontre toutes les tautologies classiques", pourquoi: "R n'est pas la logique classique : l'affaiblissement est une tautologie classique que R rejette." },
      ],
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["fusion"],
      type: "qcm",
      question: "Pourquoi la fusion $φ ∘ ψ$ n'est-elle pas la conjonction extensionnelle $φ ∧ ψ$ ?",
      options: [
        { t: "Parce que $(φ ∧ ψ) → φ$ est un axiome de R, alors que $(φ ∘ ψ) → φ$ équivaut à l'affaiblissement et n'en est pas un théorème", juste: true, pourquoi: "La fusion « met les prémisses ensemble » sans les détacher : de $φ ∘ ψ$ on ne tire pas $φ$ seul." },
        { t: "Parce que la fusion n'a pas de négation", pourquoi: "Elle est définie par une négation et une implication : $¬(φ → ¬ψ)$." },
        { t: "Parce que la fusion est commutative et la conjonction non", pourquoi: "Les deux sont commutatives dans R." },
        { t: "Parce que la fusion se définit par la disjonction", pourquoi: "Elle se définit par $→$ et $¬$, non par $∨$." },
      ],
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-fusion"
      ],
      "type": "qcm",
      "question": "Quelle est la différence entre φ ∘ ψ et φ ∧ ψ dans R ?",
      "options": [
        {
          "t": "De φ ∧ ψ on tire φ ; de φ ∘ ψ on ne tire pas φ : la fusion dit seulement la compatibilité",
          "juste": true,
          "pourquoi": "(φ ∘ ψ) → φ n'est pas un théorème de R, alors que (φ ∧ ψ) → φ en est un."
        },
        {
          "t": "Aucune : ce sont deux écritures de la même conjonction",
          "pourquoi": "Ce sont deux connecteurs distincts."
        },
        {
          "t": "φ ∘ ψ est une disjonction",
          "pourquoi": "C'est la fission qui est la disjonction intensionnelle."
        },
        {
          "t": "φ ∘ ψ est vraie quand l'une des deux seulement l'est",
          "pourquoi": "C'est un ou exclusif, un tout autre connecteur."
        }
      ]
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-fusion"
      ],
      "type": "vraifaux",
      "affirmation": "La fission φ + ψ de R est l'addition de deux nombres, ou la somme méréologique de deux objets.",
      "juste": false,
      "pourquoi": "Le signe + désigne ici ¬φ → ψ, une disjonction intensionnelle ; ni arithmétique ni méréologie."
    },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes-fusion"
      ],
      "type": "qcm",
      "question": "Quelle est la différence entre t et T dans les versions de R avec constantes ?",
      "options": [
        {
          "t": "t est le neutre de la fusion ∘ ; T est le sommet du treillis, tel que φ → T pour toute φ",
          "juste": true,
          "pourquoi": "Deux « vrais » distincts, qui se confondent en logique classique."
        },
        {
          "t": "t est vrai et T est faux",
          "pourquoi": "T est le vrai additif, F le faux."
        },
        {
          "t": "Aucune : t et T sont synonymes",
          "pourquoi": "Ils ont des comportements différents dans R."
        },
        {
          "t": "t désigne le temps et T la vérité",
          "pourquoi": "Ce sont des constantes logiques, sans rapport avec le temps."
        }
      ]
    },
  ]),
};
