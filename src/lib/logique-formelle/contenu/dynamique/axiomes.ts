import type { Chapitre, ModeleSaisi } from "../types";

/** a : w1→w2, w2→w3, w1→w4 ; p vraie en w2, w3 ; q en w3, w4. */
const m: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { a: [["w1", "w2"], ["w2", "w3"], ["w1", "w4"]] },
  valuation: { p: ["w2", "w3"], q: ["w3", "w4"] },
};

/** Une chaîne w1 → w2 → w3 ; p vraie en w1 et w2 seulement. */
const chaine3: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { a: [["w1", "w2"], ["w2", "w3"]] },
  valuation: { p: ["w1", "w2"] },
};

export const axiomes: Chapitre = {
  id: "axiomes",
  titre: "Axiomes et propriétés",
  resume: "L'axiomatisation de Segerberg, l'induction, la complétude, la propriété du modèle fini par filtration, la décidabilité (EXPTIME), le μ-calcul.",
  notions: [
    { id: "systeme", nom: "Le système de Segerberg" },
    { id: "regles", nom: "Modus ponens et généralisation" },
    { id: "point-fixe", nom: "L'axiome de point fixe de l'étoile" },
    { id: "induction", nom: "L'axiome d'induction" },
    { id: "derivees", nom: "Théorèmes et règles dérivées" },
    { id: "correction", nom: "Correction" },
    { id: "completude", nom: "Complétude (Segerberg, Parikh, Kozen)" },
    { id: "compacite", nom: "Non-compacité" },
    { id: "fischer-ladner", nom: "La fermeture de Fischer-Ladner" },
    { id: "filtration", nom: "Filtration et modèle fini" },
    { id: "decidabilite", nom: "Décidabilité et complexité" },
    { id: "mu", nom: "Le μ-calcul et les extensions" },
  ],
  sections: [
    {
      id: "systeme",
      titre: "Le système de Segerberg",
      blocs: [
        {
          b: "p",
          t: "On axiomatise PDL à la Hilbert, comme la logique modale K (voir le chapitre « Le système K » de la logique modale) mais avec une boîte par programme et des axiomes qui disent comment chaque construction de programme se décompose. Le système est dû à **Krister Segerberg** (1977) ; sa complétude a été démontrée ensuite (voir plus bas).",
        },
        {
          b: "def",
          titre: "le système PDL",
          t: [
            "**Axiomes.** Toutes les instances de tautologies propositionnelles, et, pour tous α, β, φ, ψ :",
            "(K) $[α](φ → ψ) → ([α]φ → [α]ψ)$",
            "(S) $[α ; β]φ ↔ [α][β]φ$",
            "(C) $[α ∪ β]φ ↔ [α]φ ∧ [β]φ$",
            "(T) $[ψ?]φ ↔ (ψ → φ)$",
            "(F) $[α*]φ ↔ φ ∧ [α][α*]φ$ (point fixe)",
            "(I) $φ ∧ [α*](φ → [α]φ) → [α*]φ$ (induction)",
            "**Règles.** Modus ponens (de φ et $φ → ψ$, ψ) ; généralisation (de φ, $[α]φ$).",
          ],
        },
        {
          b: "p",
          t: "Chaque axiome a déjà été vu comme formule valide (voir le chapitre « La logique dynamique propositionnelle »), sauf l'induction. L'induction joue le rôle du schéma d'induction de l'arithmétique : si φ est vraie au départ et si φ se conserve à chaque pas de α à l'intérieur de tout ce qu'on atteint, alors φ est vraie dans tout ce qu'on atteint par α*.",
        },
        {
          b: "kripke",
          modele: m,
          formules: ["p ∧ [a*](p → [a]p)", "[a*]p"],
          titre: "L'induction sur un exemple",
          legende: "Aux états où la prémisse de l'induction est vraie (w2, w3), la conclusion $[a*]p$ l'est aussi. En w1, $p$ est fausse : l'axiome est vrai à vide.",
        },
        {
          b: "thm",
          nom: "Quelques dérivations",
          t: [
            "$[α*]φ → φ$ et $[α*]φ → [α]φ$ sont des théorèmes.",
            "**Règle d'invariant** : si $⊢ φ → [α]φ$ (le signe $⊢$ se lit « est démontrable » dans PDL), alors $⊢ φ → [α*]φ$.",
            "$[α*]φ → [α*][α*]φ$ est un théorème (l'itération est transitive).",
          ],
          preuve: [
            "Premier théorème : de (F) on tire $[α*]φ → φ$ par logique propositionnelle. Deuxième : (F) donne aussi $[α*]φ → [α][α*]φ$ ; or $[α*]φ → φ$ est un théorème, donc par généralisation $[α]([α*]φ → φ)$, d'où par (K) $[α][α*]φ → [α]φ$ ; en enchaînant, $[α*]φ → [α]φ$.",
            "Règle d'invariant. Supposons $⊢ φ → [α]φ$. Par généralisation avec *α∗*, $⊢ [α*](φ → [α]φ)$. L'axiome (I) donne alors $φ ∧ [α*](φ → [α]φ) → [α*]φ$, d'où $φ → [α*]φ$ par logique propositionnelle.",
            "Transitivité : on applique (I) avec la formule $[α*]φ$ à la place de φ, après avoir établi $[α*]φ → [α][α*]φ$ (qui vient de (F)) : c'est la règle d'invariant, avec $[α*]φ$ comme invariant.",
          ],
        },
        {
          b: "rem",
          titre: "Sans induction : les modèles non standard",
          t: "Si l'on retire (I), les autres axiomes restent valides dans des modèles **non standard**, où *R(α∗)* est une relation réflexive et transitive contenant *R(α)* et vérifiant le point fixe (F), mais pas forcément la plus petite. L'induction est exactement ce qui force *R(α∗)* à être la **plus petite** : sans elle, rien n'interdit à *α∗* d'avoir des issues qui ne s'atteignent par aucun nombre de pas.",
        },
      ],
    },
    {
      id: "correction",
      titre: "Correction et complétude",
      blocs: [
        {
          b: "thm",
          nom: "Correction",
          t: "Tout théorème de PDL est valide.",
          preuve: [
            "Les tautologies, (K), (S), (C), (T), (F) ont été vérifiées sémantiquement. Modus ponens et généralisation conservent la validité (pour la seconde : si φ est valide, elle est vraie aux issues de α).",
            "Reste (I). Soit s tel que $s ⊨ φ$ et $s ⊨ [α*](φ → [α]φ)$. On montre par récurrence sur n que tout t tel que *(s, t) ∈ R(α)^n* vérifie φ. Pour n = 0, *t = s*. Pour n + 1, il y a u avec *(s, u) ∈ R(α)^n* et *(u, t) ∈ R(α)* ; par hypothèse de récurrence $u ⊨ φ$, et comme u est atteint par α∗, $u ⊨ φ → [α]φ$, donc $u ⊨ [α]φ$, donc $t ⊨ φ$. Ainsi $s ⊨ [α*]φ$.",
          ],
        },
        {
          b: "thm",
          nom: "Complétude (Segerberg, Parikh, Kozen)",
          t: "Toute formule valide de PDL est un théorème.",
          preuve: [
            "Annoncée par Segerberg (1977, *A completeness theorem in the modal logic of programs*), la première démonstration est de **Parikh** (1978) ; **Kozen et Parikh** (1981, *An elementary proof of the completeness of PDL*) en donnent une démonstration élémentaire.",
            "Esquisse (version moderne avec modèle canonique fini). Soit φ non démontrable : $¬φ$ est cohérente. On prend les **atomes** : ensembles maximaux cohérents de formules de la fermeture de Fischer-Ladner de φ (voir plus bas), avec leurs négations. On pose *A\\ R(a)\\ B* quand la conjonction de A est compatible avec *⟨a⟩* de la conjonction de B. On étend aux programmes composés comme dans la sémantique. Le lemme de vérité se montre par récurrence sur la fermeture ; les cas $[a]ψ$ utilisent la maximalité, les cas $⟨α*⟩ψ$ utilisent l'axiome (I) pour garantir qu'un état où $⟨α*⟩ψ$ appartient à l'atome atteint un atome contenant ψ. L'atome contenant ¬φ donne un contre-modèle fini.",
          ],
        },
        {
          b: "piege",
          titre: "Complétude faible seulement",
          t: "PDL n'est pas **compacte**. Soit *Γ = \\{⟨a∗⟩p\\} ∪ \\{[a ; … ; a]¬p : n \\text{ occurrences de } a, n ≥ 0\\}*. Chaque partie finie de Γ est satisfiable : une chaîne de longueur supérieure aux n en jeu avec $p$ seulement au bout. Mais Γ n'est pas satisfiable : $⟨a*⟩p$ donne un nombre k de pas menant à $p$, que la formule à k occurrences de $a$ interdit. Donc la complétude forte (« tout ensemble cohérent a un modèle ») est fausse ; seule la complétude faible, pour une formule, est vraie.",
        },
        {
          b: "p",
          t: "Voici quelques formules de Γ sur la chaîne w1 → w2 → w3, où $p$ est vraie en w1 et w2. $⟨a*⟩p$ et $[a ; a]¬p$ sont vraies en w1 (le seul état à deux pas est w3), mais $¬p$, la formule de Γ pour n = 0, y est fausse : ce modèle ne satisfait pas tout Γ. Pour satisfaire d'un coup un nombre fini de formules de Γ, il suffit d'allonger la chaîne et de ne mettre $p$ qu'à son extrémité ; aucune chaîne finie ou infinie ne les satisfait toutes.",
        },
        {
          b: "kripke",
          modele: chaine3,
          formules: ["⟨a*⟩p", "[a ; a]¬p", "[a*]p"],
          titre: "Un échantillon des formules de Γ",
          legende: "Un modèle qui satisfait quelques formules de Γ mais pas toutes (voir l'encadré).",
        },
      ],
    },
    {
      id: "fl",
      titre: "Fischer-Ladner : fermeture, filtration, modèle fini",
      blocs: [
        {
          b: "def",
          titre: "fermeture de Fischer-Ladner",
          t: [
            "La **fermeture de Fischer-Ladner** *FL(φ)* est le plus petit ensemble de formules qui contient φ et vérifie :",
            "si *¬ψ ∈ FL* ou *ψ ∧ χ ∈ FL* ($ψ → χ$ de même), les sous-formules immédiates y sont ;",
            "si *[α]ψ ∈ FL*, alors *ψ ∈ FL* ; ($⟨α⟩ψ$ se traite comme $¬[α]¬ψ$) ;",
            "si *[α ; β]ψ ∈ FL*, alors *[α][β]ψ ∈ FL* ;",
            "si *[α ∪ β]ψ ∈ FL*, alors $[α]ψ$ et *[β]ψ ∈ FL* ;",
            "si *[α∗]ψ ∈ FL*, alors *[α][α∗]ψ ∈ FL* ;",
            "si *[χ?]ψ ∈ FL*, alors *χ ∈ FL*.",
          ],
        },
        {
          b: "thm",
          nom: "Taille de la fermeture",
          t: "*FL(φ)* a au plus autant d'éléments que φ a de symboles. C'est le point technique qui rend la suite exponentielle et non pire.",
        },
        {
          b: "ex",
          titre: "Quelques fermetures",
          t: [
            "*FL([a∗]p) = \\{[a∗]p, [a][a∗]p, p\\}* : trois formules.",
            "*FL([a ; b]p) = \\{[a ; b]p, [a][b]p, [b]p, p\\}* : quatre formules.",
            "*FL([a ∪ b]p) = \\{[a ∪ b]p, [a]p, [b]p, p\\}* : quatre formules.",
          ],
        },
        {
          b: "def",
          titre: "filtration",
          t: "C'est la construction de la logique modale (voir le chapitre « Correction, complétude, décidabilité » de la logique modale), avec *FL(φ)* à la place de l'ensemble des sous-formules. Soit M un modèle et φ une formule. On pose *s ≈ t* quand s et t vérifient les mêmes formules de *FL(φ)*. Le **modèle filtré** a pour états les classes *[s]* ; une variable de *FL(φ)* y est vraie dans *[s]* si elle l'est en s ; et *[s]\\ R'(a)\\ [t]* quand il existe s' ≈ s et t' ≈ t avec *s'\\ R(a)\\ t'*. Les relations des programmes composés s'en déduisent par les clauses habituelles.",
        },
        {
          b: "thm",
          nom: "Lemme de filtration",
          t: "Pour toute *ψ ∈ FL(φ)* et tout état s : *M, s ⊨ ψ* si et seulement si *M', [s] ⊨ ψ*.",
          preuve: [
            "Récurrence sur la formule, avec un lemme sur les programmes : (i) si *(s, t) ∈ R(α)*, alors *([s], [t]) ∈ R'(α)* ; (ii) si *([s], [t]) ∈ R'(α)*, si *[α]ψ ∈ FL(φ)* et $s ⊨ [α]ψ$, alors $t ⊨ ψ$. On le prouve par récurrence sur α.",
            "Cas atomique : (i) est la définition, (ii) vient de la définition de *R'(a)* et de *[a]ψ ∈ FL*. Séquence : (ii) utilise *[α][β]ψ ∈ FL*. Choix : *[α]ψ, [β]ψ ∈ FL*.",
            "Test : *([s], [s]) ∈ R'(χ?)* exige $s ⊨ χ$ ; comme *χ ∈ FL*, on le transporte. Étoile : un chemin *[s_0], …, [s_n]* se parcourt pas à pas : de $s_0 ⊨ [α*]ψ$ on tire $s_0 ⊨ [α][α*]ψ$ ; par (ii) pour α, les représentants suivants vérifient $[α*]ψ$, et ainsi de suite jusqu'à *[s_n]*, qui vérifie ψ (par la propriété $[α*]ψ → ψ$).",
          ],
        },
        {
          b: "thm",
          nom: "Propriété du modèle fini (Fischer et Ladner, 1979)",
          t: "Toute formule satisfiable φ a un modèle qui a au plus *2^{|φ|}* états.",
          preuve: "On filtre un modèle de φ : le nombre de classes est au plus le nombre de sous-ensembles de *FL(φ)*, soit au plus *2^{|φ|}*. Par le lemme de filtration, φ reste vraie dans le modèle filtré.",
        },
        {
          b: "rem",
          t: "Cette propriété donne une première procédure de décision (essayer tous les modèles de cette taille) mais en temps doublement exponentiel. L'algorithme de Pratt ci-dessous fait mieux.",
        },
      ],
    },
    {
      id: "decidabilite",
      titre: "Décidabilité, complexité, extensions",
      blocs: [
        {
          b: "thm",
          nom: "Décidabilité (Fischer et Ladner, Pratt)",
          t: "La satisfiabilité de PDL est décidable en temps exponentiel déterministe, et elle est EXPTIME-complète.",
          preuve: [
            "Borne supérieure (**Pratt**, 1979-1980) : on part de tous les ensembles maximaux cohérents d'éléments de *FL(φ)* (au plus exponentiellement nombreux), et on élimine ceux qui ne se réalisent pas : un ensemble qui contient $⟨a⟩ψ$ sans qu'aucun ensemble restant, lié à lui, ne contienne ψ ; ou dont l'obligation $⟨α*⟩ψ$ n'est jamais accomplie. On répète jusqu'à stabilité ; φ est satisfiable si et seulement si un ensemble contenant φ survit.",
            "Borne inférieure (**Fischer et Ladner**, 1979) : on simule le calcul d'une machine de Turing alternée en espace linéaire, qui décrit exactement EXPTIME, par une formule de taille polynomiale.",
          ],
        },
        {
          b: "rem",
          t: "C'est l'étoile qui coûte cher : sans *α∗*, la satisfiabilité est dans PSPACE, comme pour la logique modale K ; avec elle, la décision exige un temps exponentiel. Pour le **model checking** (une formule dans un modèle fini donné), en revanche, l'algorithme est polynomial en la taille du modèle et de la formule.",
        },
        {
          b: "cartes",
          items: [
            { titre: "μ-calcul de Kozen (1983)", t: "Le μ-calcul propositionnel ajoute des points fixes explicites : $⟨α*⟩φ$ est le plus petit point fixe de *X ↦ φ ∨ ⟨α⟩X*, et $[α*]φ$ le plus grand de *X ↦ φ ∧ [α]X*. Il contient PDL, CTL et CTL* (voir le chapitre « CTL : le temps arborescent » de la logique temporelle). Sa satisfiabilité est aussi EXPTIME-complète (Emerson et Jutla, 1988), et l'axiomatisation proposée par Kozen est complète (Walukiewicz, 1995-2000)." },
            { titre: "Converse, boucle (Streett)", t: "PDL avec converse reste décidable en temps exponentiel ; avec l'opérateur de boucle *Δα* (existence d'une exécution infinie de α), on exprime par négation que tous les déroulements de α se terminent." },
            { titre: "Intersection, parallélisme", t: "Ajouter l'intersection α ∩ β fait monter la complexité (doublement exponentielle) ; d'autres opérateurs (parallélisme, complémentation) ont été étudiés." },
            { titre: "Logique dynamique du premier ordre", t: "Avec quantificateurs et affectation *x := t*, on interprète l'arithmétique et la validité n'est plus récursivement énumérable (elle est Π¹₁-complète). Pour la complétude relative à l'arithmétique, voir Harel (1979)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Axiomes : K, séquence, choix, test, point fixe et induction ; règles : modus ponens et généralisation.",
            "L'induction rend R(α*) minimale ; elle donne la règle d'invariant.",
            "Correction et complétude faible : un théorème est valide et inversement ; pas de complétude forte (non-compacité).",
            "Fermeture de Fischer-Ladner : taille linéaire ; filtration : modèle de taille au plus *2^{|φ|}*.",
            "Satisfiabilité : EXPTIME-complète (Pratt pour le haut, Fischer et Ladner pour le bas).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "x01", niveau: 1, notions: ["regles"], type: "qcm",
      question: "Quelle règle fait passer de φ à $[α]φ$ ?",
      options: [
        { t: "La généralisation (nécessitation).", juste: true, pourquoi: "Si φ est un théorème, elle est vraie partout, donc après tout programme." },
        { t: "Le modus ponens.", pourquoi: "Il combine φ et φ → ψ pour donner ψ." },
        { t: "La substitution uniforme.", pourquoi: "Elle remplace des variables par des formules." },
        { t: "La coupure.", pourquoi: "Elle appartient aux calculs de séquents." },
      ],
    },
    {
      id: "x02", niveau: 1, notions: ["systeme"], type: "qcm",
      question: "Quelle formule est l'axiome de composition ?",
      options: [
        { t: "$[α ; β]φ ↔ [α][β]φ$", juste: true, pourquoi: "Faire α puis β : toutes les issues de β depuis toutes celles de α." },
        { t: "$[α ; β]φ ↔ [α]φ ∧ [β]φ$", pourquoi: "C'est l'axiome du choix avec une séquence à la place." },
        { t: "$[α ; β]φ ↔ [β][α]φ$", pourquoi: "L'ordre est inversé." },
        { t: "$[α ; β]φ ↔ [α]φ ∨ [β]φ$", pourquoi: "Ni conjonction ni disjonction n'interviennent dans la séquence." },
      ],
    },
    {
      id: "x03", niveau: 1, notions: ["systeme", "point-fixe"], type: "qcm",
      question: "Quelle formule exprime le point fixe de l'étoile ?",
      options: [
        { t: "$[α*]φ ↔ φ ∧ [α][α*]φ$", juste: true, pourquoi: "Zéro pas (φ ici), ou un pas de α suivi d'une itération." },
        { t: "$[α*]φ ↔ [α]φ$", pourquoi: "Elle oublie les itérations multiples et l'itération nulle." },
        { t: "$[α*]φ ↔ φ ∨ [α][α*]φ$", pourquoi: "Une disjonction ne suffit pas : $[α*]φ$ exige φ ici et partout après." },
        { t: "$[α*]φ ↔ [α*][α]φ$", pourquoi: "Elle n'est pas valide : de droite à gauche, φ n'est pas assurée à l'état de départ (un état sans successeur où φ est fausse la réfute)." },
      ],
    },
    {
      id: "x00", niveau: 1, notions: ["regles", "systeme"], type: "vraifaux",
      affirmation: "Le modus ponens et la généralisation sont les deux seules règles d'inférence du système de Segerberg.",
      juste: true,
      pourquoi: "Tout le reste (point fixe, induction, séquence…) est donné par des axiomes.",
    },
    {
      id: "x00b", niveau: 2, notions: ["point-fixe"], type: "mondes", modele: m, formule: "[a*]p ↔ (p ∧ [a][a*]p)",
      consigne: "En quels états l'axiome de point fixe $[a*]p ↔ p ∧ [a][a*]p$ est-il vrai ? (Il est valide : tous.)",
    },
    {
      id: "x04", niveau: 2, notions: ["induction"], type: "qcm",
      question: "Que dit l'axiome d'induction $φ ∧ [α*](φ → [α]φ) → [α*]φ$ ?",
      options: [
        { t: "Si φ est vraie au départ et se conserve à chaque pas de α dans tout ce qu'on atteint, alors φ est vraie dans tout ce qu'on atteint.", juste: true, pourquoi: "C'est l'analogue de la récurrence : cas de base plus pas d'hérédité." },
        { t: "φ est vraie après un pas de α.", pourquoi: "Il s'agit de α*, pas de α." },
        { t: "α* est la clôture transitive de α sans réflexivité.", pourquoi: "L'étoile est réflexive ; l'axiome parle d'invariance." },
        { t: "Tout programme se termine.", pourquoi: "L'induction ne dit rien de la terminaison." },
      ],
    },
    {
      id: "x05", niveau: 2, notions: ["induction"], type: "mondes", modele: m, formule: "p ∧ [a*](p → [a]p)",
      consigne: "En quels états la prémisse de l'induction pour l'invariant $p$ est-elle vraie ?",
    },
    {
      id: "x06", niveau: 2, notions: ["induction", "correction"], type: "mondes", modele: m, formule: "[a*]p",
      consigne: "En quels états la conclusion $[a*]p$ est-elle vraie ? Compare avec l'exercice précédent.",
    },
    {
      id: "x07", niveau: 2, notions: ["derivees"], type: "qcm",
      question: "Que dit la règle d'invariant ?",
      options: [
        { t: "Si φ → [α]φ est un théorème, alors φ → [α*]φ en est un.", juste: true, pourquoi: "On généralise $φ → [α]φ$ avec α*, puis on applique l'induction." },
        { t: "Si φ → [α]φ est valide dans un modèle, φ y est valide.", pourquoi: "Rien ne garantit que φ soit vraie au départ." },
        { t: "Si φ est vraie après chaque pas de α, alors elle l'est au départ.", pourquoi: "Rien ne relie l'état de départ à ses issues." },
        { t: "Si φ → [α*]φ est un théorème, alors φ est un théorème.", pourquoi: "Faux : pour φ = ⊥, φ → [α*]φ est un théorème (⊥ implique tout) et ⊥ n'en est pas un." },
      ],
    },
    {
      id: "x08", niveau: 2, notions: ["correction"], type: "vraifaux",
      affirmation: "Si l'on retire l'axiome d'induction du système PDL, le système reste correct pour la sémantique standard.",
      juste: true,
      pourquoi: "Chaque axiome restant est valide ; retirer un axiome ne détruit pas la correction. C'est la complétude qu'on perd (elle ne vaut que pour des modèles non standard).",
    },
    {
      id: "x09", niveau: 2, notions: ["fischer-ladner"], type: "nombre",
      question: "Combien de formules contient *FL([a∗]p)* ?",
      reponse: 3,
      pourquoi: "$[a*]p$, $[a][a*]p$ et $p$.",
    },
    {
      id: "x10", niveau: 2, notions: ["fischer-ladner"], type: "nombre",
      question: "Combien de formules contient *FL([a ∪ b]p)* ?",
      reponse: 4,
      pourquoi: "$[a ∪ b]p$, $[a]p$, $[b]p$ et $p$.",
    },
    {
      id: "x11", niveau: 3, notions: ["fischer-ladner"], type: "nombre",
      question: "Combien de formules contient *FL([a ; b]p)* ?",
      reponse: 4,
      pourquoi: "$[a ; b]p$, $[a][b]p$, $[b]p$ et $p$.",
    },
    {
      id: "x12", niveau: 3, notions: ["completude"], type: "qcm",
      question: "Qui donne la première démonstration complète de la complétude de PDL ?",
      options: [
        { t: "Parikh (1978), après l'annonce de Segerberg (1977).", juste: true, pourquoi: "Kozen et Parikh (1981) en donnent ensuite une preuve élémentaire." },
        { t: "Pratt, en 1976.", pourquoi: "Pratt introduit la logique dynamique et plus tard l'algorithme de décision." },
        { t: "Hoare, en 1969.", pourquoi: "Hoare fonde la logique des triplets, antérieure." },
        { t: "Fischer et Ladner, en 1979.", pourquoi: "Ils traitent la décidabilité et le modèle fini, non la complétude." },
      ],
    },
    {
      id: "x13", niveau: 3, notions: ["completude", "compacite"], type: "vraifaux",
      affirmation: "PDL est fortement complète : tout ensemble cohérent de formules a un modèle.",
      juste: false,
      pourquoi: "PDL n'est pas compacte : l'ensemble *\\{⟨a∗⟩p\\} ∪ \\{* « après exactement n pas de a, ¬p » *\\}* est finiment satisfiable sans être satisfiable. Seule la complétude faible vaut.",
    },
    {
      id: "x14", niveau: 3, notions: ["compacite"], type: "construire-kripke",
      vraies: ["⟨a*⟩p", "[a ; a]¬p", "¬p"], fausses: [],
      consigne: "Construis un modèle et un état où $⟨a*⟩p$, $[a ; a]¬p$ et $¬p$ sont vraies ($p$ est donc atteinte en un pas, ou en trois pas ou plus).",
    },
    {
      id: "x15", niveau: 3, notions: ["compacite"], type: "construire-kripke",
      vraies: ["⟨a*⟩p", "[a]¬p", "[a ; a]¬p", "[a ; a ; a]¬p", "[a ; a ; a ; a]¬p", "¬p"], fausses: [], tailleMax: 6,
      consigne: "Construis un modèle où $p$ est atteignable par *a∗* alors que $[a]¬p$, $[a ; a]¬p$, $[a ; a ; a]¬p$ et $[a ; a ; a ; a]¬p$ sont vraies : il faut une chaîne d'au moins six états (p à cinq pas ou plus). Pourquoi aucun modèle ne rend-il vraies toutes les formules *[a ; … ; a]¬p* avec $⟨a*⟩p$ ?",
    },
    {
      id: "x16", niveau: 3, notions: ["filtration"], type: "qcm",
      question: "Dans un modèle filtré par *FL(φ)*, deux états sont identifiés quand…",
      options: [
        { t: "ils vérifient les mêmes formules de *FL(φ)*.", juste: true, pourquoi: "On ne garde que l'information pertinente pour φ." },
        { t: "ils ont les mêmes successeurs.", pourquoi: "Cette identification est bien plus fine : elle ne donne pas la borne en *2^{|φ|}* états." },
        { t: "ils vérifient les mêmes variables.", pourquoi: "Cela ne tient pas compte des formules dynamiques." },
        { t: "ils sont à la même distance du point de départ.", pourquoi: "La distance n'intervient pas." },
      ],
    },
    {
      id: "x17", niveau: 4, notions: ["filtration", "fischer-ladner"], type: "qcm",
      question: "Pourquoi la fermeture de Fischer-Ladner contient-elle $[a][a*]ψ$ quand elle contient $[a*]ψ$ ?",
      options: [
        { t: "Pour que le lemme de filtration puisse parcourir un chemin de l'étoile pas à pas, en utilisant le point fixe.", juste: true, pourquoi: "Le cas de l'étoile déplie $[α*]ψ$ en $[α][α*]ψ$ à chaque pas." },
        { t: "Pour que la fermeture contienne toutes les sous-formules de φ.", pourquoi: "Ce rôle est tenu par les autres clauses ; celle-ci sert à déplier l'étoile." },
        { t: "Pour que l'axiome d'induction soit valide.", pourquoi: "L'induction n'est pas concernée par la fermeture." },
        { t: "Elle ne la contient pas.", pourquoi: "Elle la contient." },
      ],
    },
    {
      id: "x18", niveau: 4, notions: ["filtration", "decidabilite"], type: "nombre",
      question: "Une formule satisfiable de longueur 4 a un modèle à au plus combien d'états (borne de Fischer et Ladner *2^{|φ|}*) ?",
      reponse: 16,
      pourquoi: "*2^4 = 16*.",
    },
    {
      id: "x19", niveau: 4, notions: ["decidabilite"], type: "qcm",
      question: "Quelle est la complexité de la satisfiabilité de PDL ?",
      options: [
        { t: "EXPTIME-complète.", juste: true, pourquoi: "Borne supérieure de Pratt, borne inférieure de Fischer et Ladner." },
        { t: "NP-complète.", pourquoi: "C'est la complexité de SAT propositionnel." },
        { t: "PSPACE-complète.", pourquoi: "C'est celle de la logique modale K." },
        { t: "Indécidable.", pourquoi: "Seule la version du premier ordre est indécidable." },
      ],
    },
    {
      id: "x20", niveau: 4, notions: ["decidabilite", "filtration"], type: "vraifaux",
      affirmation: "Grâce à la propriété du modèle fini, PDL est décidable : il suffit de chercher un modèle parmi ceux qui ont au plus *2^{|φ|}* états.",
      juste: true,
      pourquoi: "Cette recherche termine ; elle est plus lente que la méthode de Pratt mais elle fournit déjà la décidabilité.",
    },
    {
      id: "x21", niveau: 4, notions: ["mu"], type: "qcm",
      question: "Comment le μ-calcul exprime-t-il $⟨α*⟩φ$ ?",
      options: [
        { t: "Comme le plus petit point fixe de *X ↦ φ ∨ ⟨α⟩X*.", juste: true, pourquoi: "On atteint φ en zéro ou plusieurs pas : plus petite solution de *X ↔ φ ∨ ⟨α⟩X*." },
        { t: "Comme le plus grand point fixe de *X ↦ φ ∨ ⟨α⟩X*.", pourquoi: "Le plus grand point fixe inclurait des états qui bouclent sans jamais atteindre φ." },
        { t: "Comme le plus petit point fixe de *X ↦ φ ∧ [α]X*.", pourquoi: "C'est la forme de $[α*]φ$, avec le plus grand point fixe." },
        { t: "Il ne l'exprime pas.", pourquoi: "Le μ-calcul contient PDL." },
      ],
    },
    {
      id: "x22", niveau: 5, notions: ["mu"], type: "vraifaux",
      affirmation: "Le μ-calcul propositionnel de Kozen (1983) contient PDL et CTL, mais sa satisfiabilité reste dans EXPTIME.",
      juste: true,
      pourquoi: "Sa satisfiabilité est EXPTIME-complète (Emerson et Jutla), donc de même ordre que PDL.",
    },
    {
      id: "x23", niveau: 5, notions: ["derivees", "induction"], type: "qcm",
      question: "On sait que $⊢ p → [a]p$. Que peut-on en déduire dans PDL ?",
      options: [
        { t: "$⊢ p → [a*]p$.", juste: true, pourquoi: "C'est la règle d'invariant : généralisation, puis induction." },
        { t: "$⊢ [a*]p$.", pourquoi: "Il faudrait d'abord $⊢ p$." },
        { t: "$⊢ ⟨a⟩p$.", pourquoi: "Rien ne dit que a peut s'exécuter." },
        { t: "$⊢ p$.", pourquoi: "La prémisse ne dit rien sur la vérité de p au départ." },
      ],
    },
    {
      id: "x24", niveau: 5, notions: ["completude", "induction"], type: "vraifaux",
      affirmation: "Sans l'axiome d'induction, le système est complet pour la classe des modèles non standard, où *R(α∗)* est seulement réflexive, transitive, contenant *R(α)* et vérifiant le point fixe (F).",
      juste: true,
      pourquoi: "C'est la méthode de Kozen et Parikh : on construit d'abord un modèle non standard à partir des atomes, puis l'induction sert à obtenir un modèle standard. Sans (I), on ne peut pas imposer que *R(α∗)* soit la plus petite relation.",
    },
    {
      id: "x25", niveau: 5, notions: ["compacite", "decidabilite"], type: "vraifaux",
      affirmation: "La non-compacité de PDL contredit sa décidabilité.",
      juste: false,
      pourquoi: "Les deux propriétés sont indépendantes : PDL est décidable et faiblement complète, bien que non compacte. La non-compacité vient de l'étoile, qui exprime une atteignabilité en un nombre non borné de pas, qu'aucune conjonction finie ne remplace.",
    },
  ],
};
