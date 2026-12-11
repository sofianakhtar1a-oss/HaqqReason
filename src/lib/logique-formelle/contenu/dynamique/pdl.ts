import type { Chapitre, ModeleSaisi } from "../types";

/** Quatre états. a : w1→w2, w2→w3, w1→w4 ; b : w3→w1, w4→w4. p vraie en w2, w3 ; q en w3, w4. */
const m2: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { a: [["w1", "w2"], ["w2", "w3"], ["w1", "w4"]], b: [["w3", "w1"], ["w4", "w4"]] },
  valuation: { p: ["w2", "w3"], q: ["w3", "w4"] },
};

/** Une chaîne w1 → w2 → w3 → w4 par a, p vraie en w4 seulement. */
const chaine: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { a: [["w1", "w2"], ["w2", "w3"], ["w3", "w4"]] },
  valuation: { p: ["w4"] },
};

/** a déterministe et total : w1→w2, w2→w3, w3→w3. */
const fonction: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { a: [["w1", "w2"], ["w2", "w3"], ["w3", "w3"]] },
  valuation: { p: ["w3"] },
};

export const pdl: Chapitre = {
  id: "pdl",
  titre: "La logique dynamique propositionnelle",
  resume: "La syntaxe de PDL ([α]φ et ⟨α⟩φ), sa sémantique sur les modèles de Kripke étiquetés, la vérité, la validité et des exemples calculés pas à pas.",
  notions: [
    { id: "syntaxe", nom: "Syntaxe : formules et programmes" },
    { id: "dualite", nom: "Dualité de [α] et ⟨α⟩" },
    { id: "modele", nom: "Modèles de Kripke étiquetés" },
    { id: "relation-composee", nom: "Relations des programmes composés" },
    { id: "verite", nom: "Vérité des formules dynamiques" },
    { id: "test-sem", nom: "Sémantique du test" },
    { id: "etoile-sem", nom: "Sémantique de l'étoile" },
    { id: "calcul", nom: "Calculer pas à pas dans un modèle" },
    { id: "validite", nom: "Validité et satisfiabilité" },
    { id: "consequence", nom: "Conséquence locale et globale" },
    { id: "determinisme", nom: "Déterminisme et exécutabilité en PDL" },
    { id: "expressivite", nom: "Ce que PDL exprime et n'exprime pas" },
    { id: "boite-prog", nom: "[α] et ⟨α⟩ face à □ et ◇ : une relation par programme" },
  ],
  sections: [
    {
      id: "syntaxe",
      titre: "Le langage",
      blocs: [
        {
          b: "p",
          t: "La **PDL** (propositional dynamic logic) est le fragment propositionnel de la logique dynamique : ses formules ont des variables et des connecteurs, plus deux modalités par programme. Pour la définition des programmes (composition, choix, itération, test), voir le chapitre « Actions et programmes ».",
        },
        {
          b: "def",
          titre: "formules de PDL",
          t: [
            "On se donne des variables propositionnelles $p$, $q$, $r$… et des programmes atomiques $a$, $b$, $c$…",
            "Les **formules** : variables, $⊤$, $⊥$, $¬φ$, $φ ∧ ψ$, $φ ∨ ψ$, $φ → ψ$, $φ ↔ ψ$, et, pour tout programme α, la **boîte** $[α]φ$ et le **diamant** $⟨α⟩φ$.",
            "Les **programmes** sont ceux du chapitre « Actions et programmes » : atomiques, *α ; β*, *α ∪ β*, *α∗*, et *ψ?* pour toute formule ψ.",
          ],
        },
        {
          b: "p",
          t: "Les deux définitions sont **mutuellement récursives** : un test contient une formule, qui peut contenir un programme, qui peut contenir un test. La taille et la profondeur se calculent donc par récurrence simultanée. Dans les textes, $[α]φ$ se lit « après α, toujours φ » et $⟨α⟩φ$ « après α, peut-être φ ».",
        },
        {
          b: "def",
          titre: "dualité",
          t: "Comme en logique modale (voir le chapitre « Le langage modal » de la logique modale), $⟨α⟩φ$ abrège $¬[α]¬φ$. On peut donc ne garder que la boîte. Le diamant est vrai quand il existe un déroulement de α qui mène à φ.",
        },
        {
          b: "piege",
          titre: "[α] et ⟨α⟩ ne sont pas □ et ◇ : le programme est un paramètre",
          t: [
            "Un modèle de Kripke ordinaire n'a qu'**une** relation, et $□$ la parcourt. Un modèle de PDL en a **une par programme** : *[α]* et *⟨α⟩* parcourent la relation *R(α)* du programme *α* (voir « Actions et programmes »). Les boîtes *[a]*, *[b]* et *[a ; b]* sont des opérateurs différents, qui peuvent prendre des valeurs différentes au même état : $[a]p$ vraie, $[b]p$ fausse. Quand il n'y a qu'un seul programme atomique, *[a]* et *⟨a⟩* se comportent comme $□$ et $◇$ ; la logique modale générale est un cas particulier de PDL.",
            "Ne lis pas non plus $[α]φ$ comme « il est nécessaire que $φ$ » : c'est « **après toute exécution de α**, $φ$ ». Si *α* est bloqué, aucune exécution n'a lieu et $[α]φ$ est vraie à vide, comme un $□$ sans successeur (voir « Le langage modal »)."
          ]
        },
        {
          b: "formule",
          f: "⟨α⟩φ ↔ ¬[α]¬φ",
          legende: "La dualité : la boîte et le diamant se définissent l'un par l'autre. Elle est valide, quel que soit le programme α.",
        },
        {
          b: "ex",
          titre: "Traduire en PDL",
          t: [
            "« Après avoir inséré la pièce, le café peut sortir » : $[i]⟨c⟩s$ ou $⟨i⟩⟨c⟩s$ selon qu'on parle de toutes les insertions ou de l'une d'elles.",
            "« Si le compteur est positif, faire a puis b le rend négatif » : $p → [a ; b]¬p$.",
            "« On peut atteindre q en répétant a » : $⟨a*⟩q$.",
            "« b ne peut pas s'exécuter » : $[b]⊥$.",
          ],
        },
        {
          b: "piege",
          titre: "Boîte et diamant ne distribuent pas sur tous les connecteurs",
          t: "$[α]φ ∨ [α]ψ$ n'est pas équivalente à $[α](φ ∨ ψ)$ : la première dit que toutes les issues ont la même propriété, la seconde que chaque issue a l'une des deux. Seule l'implication de la première vers la seconde est valide. De même $⟨α⟩(φ ∧ ψ)$ implique $⟨α⟩φ ∧ ⟨α⟩ψ$ mais pas l'inverse.",
        },
      ],
    },
    {
      id: "semantique",
      titre: "La sémantique",
      blocs: [
        {
          b: "def",
          titre: "modèle de Kripke étiqueté",
          t: "Un **modèle** est un triplet *M = (S, R, V)* où S est un ensemble non vide d'états, V dit en quels états chaque variable est vraie, et R associe à chaque programme atomique a une relation *R(a) ⊆ S × S*. Il généralise le modèle de Kripke (voir le chapitre « La sémantique de Kripke » de la logique modale) : au lieu d'une seule relation d'accessibilité, une par programme.",
        },
        {
          b: "def",
          titre: "relation d'un programme composé",
          t: [
            "La relation s'étend à tous les programmes par récurrence, avec les clauses du chapitre « Actions et programmes » :",
            "*R(α ; β) = R(α) ∘ R(β)* ; *R(α ∪ β) = R(α) ∪ R(β)* ; *R(α∗)* est la fermeture réflexive et transitive de *R(α)* ; *R(ψ?) = \\{(s, s) : M, s ⊨ ψ\\}*.",
          ],
        },
        {
          b: "def",
          titre: "vérité en un état",
          t: [
            "Les variables et connecteurs se lisent comme d'habitude. Pour les modalités :",
            "*M, s ⊨ [α]φ* si et seulement si, pour tout t tel que *(s, t) ∈ R(α)*, *M, t ⊨ φ* ;",
            "*M, s ⊨ ⟨α⟩φ* si et seulement s'il existe t tel que *(s, t) ∈ R(α)* et *M, t ⊨ φ*.",
          ],
        },
        {
          b: "rem",
          titre: "Une récurrence simultanée",
          t: "La relation d'un test dépend de la vérité de sa formule, qui dépend elle-même de relations de programmes plus petits. On définit donc tout par récurrence sur la taille des expressions : la clause du test n'a besoin que de formules plus petites que le programme qui la contient.",
        },
        {
          b: "p",
          t: "Calculons sur un modèle. Les programmes $a$ et $b$ ont les relations ci-dessous ; $p$ est vraie en w2 et w3, $q$ en w3 et w4.",
        },
        {
          b: "kripke",
          modele: m2,
          formules: ["[a]p", "⟨a⟩p", "⟨a ; a⟩p", "[a*]q", "⟨a*⟩q", "[p?]q", "⟨p?⟩q", "[b]⊥"],
          titre: "Un modèle à deux programmes",
          legende: "Pour chaque formule, les états où elle est vraie sont éclairés ; le détail dit pourquoi.",
        },
        {
          b: "liste",
          items: [
            "$⟨a ; a⟩p$ : R(a ; a) = {(w1, w3)} (via w2). En w1, w3 est un successeur où $p$ est vraie : vraie en w1 seulement.",
            "$[a]p$ : en w1, les successeurs sont w2 ($p$ vraie) et w4 ($p$ fausse) : fausse ; en w2, w3 ($p$) : vraie ; en w3 et w4, aucun successeur par $a$ : vraie à vide.",
            "$⟨a*⟩q$ : de chaque état on atteint un état où $q$ est vraie (soi-même en w3 et w4 ; w3 depuis w2 ; w3 ou w4 depuis w1). Vraie partout.",
            "$[a*]q$ : en w1, *a∗* atteint w1 où $q$ est fausse : fausse ; en w2, atteint w2 : fausse ; en w3 et w4 les seuls atteints sont eux-mêmes : vraie.",
            "$[p?]q$ équivaut à $p → q$ : vraie en w1 (p fausse), w3 et w4 ; fausse en w2 (p vraie, q fausse). $⟨p?⟩q$ équivaut à $p ∧ q$ : vraie seulement en w3.",
          ],
        },
        {
          b: "retenir",
          titre: "Les deux cas particuliers à connaître",
          t: [
            "$[α]⊥$ est vraie exactement là où α **ne peut pas s'exécuter** (aucune issue) ; $⟨α⟩⊤$ est vraie là où α **peut s'exécuter**.",
            "Un test se réduit à un connecteur : en particulier $[φ?]⊥ ≡ ¬φ$ (un test échoue exactement là où φ est fausse).",
          ],
        },
      ],
    },
    {
      id: "validite",
      titre: "Validité et conséquence",
      blocs: [
        {
          b: "def",
          titre: "validité, satisfiabilité",
          t: "Une formule est **valide dans un modèle** si elle est vraie en tous ses états ; **valide** si elle l'est dans tous les modèles ; **satisfiable** si elle est vraie en un état d'un modèle. Elle est valide si et seulement si sa négation n'est pas satisfiable.",
        },
        {
          b: "thm",
          nom: "Lois de PDL",
          t: [
            "Pour tous programmes α, β et toutes formules φ, ψ, les formules suivantes sont valides :",
            "$[α](φ → ψ) → ([α]φ → [α]ψ)$ (axiome de distribution).",
            "$[α ; β]φ ↔ [α][β]φ$.",
            "$[α ∪ β]φ ↔ [α]φ ∧ [β]φ$.",
            "$[ψ?]φ ↔ (ψ → φ)$.",
            "$[α*]φ ↔ φ ∧ [α][α*]φ$.",
          ],
          preuve: [
            "Composition. $s ⊨ [α ; β]φ$ si et seulement si tout $u$ tel que *(s, u) ∈ R(α) ∘ R(β)* vérifie φ, c'est-à-dire tout u atteint par β depuis un t atteint par α depuis s. C'est dire que tout t atteint par α vérifie $[β]φ$ : $s ⊨ [α][β]φ$.",
            "Choix. *R(α ∪ β) = R(α) ∪ R(β)* : les issues sont celles de α et celles de β.",
            "Test. Les issues de ψ? depuis s sont {s} si ψ est vraie en s, aucune sinon.",
            "Étoile. *R(α∗) = Id ∪ R(α) ∘ R(α∗)*, car une suite de *n+1* pas est un pas suivi de n pas. Les issues de α* sont donc s lui-même (d'où φ en s) et les issues de α* depuis les issues de α.",
          ],
        },
        {
          b: "p",
          t: "Ces cinq formules seront les axiomes de Segerberg (voir le chapitre « Axiomes et propriétés ») avec le schéma d'induction. Voici maintenant ce qui n'est pas valide, avec le contre-modèle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$⟨a⟩p → [a]p$", t: "Non valide : en w1 du modèle ci-dessus, $a$ a deux issues (w2 où $p$ est vraie, w4 où elle est fausse). Valide si $a$ est déterministe." },
            { titre: "$[a]p → [a*]p$", t: "Non valide : dans la chaîne w1 → w2 → w3 → w4 avec $p$ en w2 seulement, $[a]p$ est vraie en w1 mais $[a*]p$ non (w1 s'atteint lui-même, où $p$ est fausse)." },
            { titre: "$[a*]p → [a]p$", t: "Valide : R(a) ⊆ R(a*). La boîte sur un programme plus gros dit plus." },
            { titre: "$[a]p → p$", t: "Non valide : aucun lien entre un état et ses issues. Seule $[a*]p → p$ est valide, grâce à l'itération nulle." },
          ],
        },
        {
          b: "def",
          titre: "conséquence",
          t: [
            "La **conséquence locale** $Γ ⊨ φ$ : en tout état de tout modèle où les formules de Γ sont vraies, φ l'est.",
            "La **conséquence globale** : dans tout modèle où les formules de Γ sont valides, φ est valide. Elle autorise la règle de **généralisation** : de φ on passe à $[α]φ$.",
          ],
        },
        {
          b: "piege",
          titre: "Local et global ne coïncident pas",
          t: "φ a pour conséquence globale $[α]φ$, mais $φ ⊨ [α]φ$ n'est pas une conséquence locale : φ peut être vraie ici et fausse ailleurs. C'est la même différence qu'en logique modale (voir le chapitre « La sémantique de Kripke »). Grâce à l'étoile, la conséquence globale se ramène à une conséquence locale : si *a₁, …, a_k* sont les programmes atomiques en jeu, Γ a pour conséquence globale φ si et seulement si les formules *[(a₁ ∪ … ∪ a_k)∗]γ*, pour γ dans Γ, ont pour conséquence locale φ (on restreint le modèle aux états atteignables).",
        },
      ],
    },
    {
      id: "expressivite",
      titre: "Déterminisme, exécutabilité, expressivité",
      blocs: [
        {
          b: "p",
          t: "Plusieurs propriétés des programmes sont des formules de PDL.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déterminisme", t: "$⟨a⟩φ → [a]φ$ est valide sur un cadre si et seulement si *R(a)* est partiellement fonctionnelle (au plus une issue). Pour *R(a)* une fonction totale, on a $⟨a⟩φ ↔ [a]φ$." },
            { titre: "Exécutabilité", t: "$⟨a⟩⊤$ dit que $a$ peut se dérouler, $[a]⊥$ qu'il est bloqué. La sérialité de R(a) se lit $⟨a⟩⊤$ valide." },
            { titre: "Correction des programmes", t: "« Si φ au départ, alors ψ à l'arrivée » s'écrit $φ → [α]ψ$ : c'est le triplet de Hoare, avec ses variantes pour la terminaison (voir le chapitre « La logique de Hoare »)." },
          ],
        },
        {
          b: "kripke",
          modele: fonction,
          formules: ["⟨a⟩p", "[a]p", "⟨a*⟩p", "[a*]p"],
          titre: "Un programme déterministe et total",
          legende: "Ici $⟨a⟩φ$ et $[a]φ$ ont la même valeur, parce que $a$ a exactement une issue en chaque état.",
        },
        {
          b: "rem",
          titre: "Ce que PDL ne dit pas",
          t: [
            "PDL ne peut pas dire qu'un programme **boucle** ou qu'il **termine toujours** : la sémantique ne garde que les exécutions finies. Il faut lui ajouter un opérateur de boucle (*loop α*, *Δα* : Streett) ou passer au μ-calcul (voir le chapitre « Axiomes et propriétés »).",
            "PDL ne parle pas non plus de l'inverse d'un programme, ni d'une intersection de relations : on obtient d'autres logiques en ajoutant le **converse** α⁻ (Streett) ou l'intersection α ∩ β, qui changent l'expressivité (et, pour l'intersection, la complexité).",
          ],
        },
        {
          b: "piege",
          titre: "Les confusions habituelles",
          t: [
            "Vérité à vide et itération nulle (voir le chapitre « Actions et programmes ») : $[a]p$ n'implique pas que $a$ peut se dérouler, et *a∗* répète zéro fois ou plus.",
            "Écrire $[a ; b]p$ pour « a et b » : c'est « a puis b ». « a ou b, au choix » est $[a ∪ b]p$.",
          ],
        },
        {
          b: "retenir",
          t: [
            "PDL = logique modale avec une boîte par programme ; $⟨α⟩φ ≡ ¬[α]¬φ$.",
            "Les relations des programmes composés se calculent par composition, réunion, fermeture réflexive et transitive, identité restreinte.",
            "$[α]φ$ : toutes les issues ; $⟨α⟩φ$ : au moins une ; $[α]⊥$ : α bloqué.",
            "Cinq lois valides : distribution, séquence, choix, test, point fixe de l'étoile.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "d01", niveau: 1, notions: ["syntaxe"], type: "vraifaux",
      affirmation: "$⟨a⟩p ∧ [b]q$ est une formule bien formée de PDL.",
      juste: true,
      pourquoi: "$a$ et $b$ sont des programmes atomiques, $p$ et $q$ des variables : chaque modalité porte sur une formule.",
    },
    {
      id: "d02", niveau: 1, notions: ["dualite"], type: "qcm",
      question: "Quelle formule abrège $⟨α⟩φ$ ?",
      options: [
        { t: "$¬[α]¬φ$", juste: true, pourquoi: "Dualité : il existe une issue vérifiant φ si et seulement s'il est faux que toutes les issues vérifient ¬φ." },
        { t: "$[α]¬φ$", pourquoi: "Cela dit que toutes les issues vérifient ¬φ." },
        { t: "$¬[α]φ$", pourquoi: "Cela dit qu'une issue au moins ne vérifie pas φ." },
        { t: "$[α]φ$", pourquoi: "Elle n'est équivalente au diamant que si α est déterministe et total : sinon, elle est vraie à vide dans un état bloqué et exige toutes les issues dans un état non déterministe." },
      ],
    },
    {
      id: "d03", niveau: 1, notions: ["verite"], type: "monde", modele: m2, formule: "[a]p", monde: "w2",
      consigne: "La formule $[a]p$ est-elle vraie en w2 ?",
    },
    {
      id: "d04", niveau: 1, notions: ["verite"], type: "monde", modele: m2, formule: "[a]p", monde: "w1",
      consigne: "Et en w1, qui a deux issues par $a$ ?",
    },
    {
      id: "d05", niveau: 1, notions: ["verite", "determinisme"], type: "monde", modele: m2, formule: "[b]⊥", monde: "w2",
      consigne: "$[b]⊥$ est-elle vraie en w2 ?",
    },
    {
      id: "d06", niveau: 1, notions: ["modele"], type: "vraifaux",
      affirmation: "Dans un modèle de PDL, chaque programme atomique a sa propre relation entre états.",
      juste: true,
      pourquoi: "Un modèle de Kripke étiqueté associe à chaque programme atomique une relation ; les programmes composés s'en déduisent.",
    },
    {
      id: "d07", niveau: 2, notions: ["relation-composee"], type: "nombre",
      question: "Combien de couples la relation de $a ; a$ contient-elle dans le modèle m2 (a : w1→w2, w2→w3, w1→w4) ?",
      reponse: 1,
      pourquoi: "Seul (w1, w3) convient, via w2 : de w3 et de w4, $a$ ne repart pas.",
    },
    {
      id: "d08", niveau: 2, notions: ["relation-composee", "etoile-sem"], type: "nombre",
      question: "Combien de couples la relation de *a∗* contient-elle dans le modèle m2 ?",
      reponse: 8,
      pourquoi: "Quatre couples d'identité, les trois couples de $a$, plus (w1, w3) en deux pas : huit.",
    },
    {
      id: "d09", niveau: 2, notions: ["calcul"], type: "mondes", modele: m2, formule: "⟨a ; a⟩p",
      consigne: "En quels états $⟨a ; a⟩p$ est-elle vraie ?",
    },
    {
      id: "d10", niveau: 2, notions: ["calcul", "etoile-sem"], type: "mondes", modele: m2, formule: "[a*]q",
      consigne: "En quels états $[a*]q$ est-elle vraie ?",
    },
    {
      id: "d11", niveau: 2, notions: ["test-sem"], type: "mondes", modele: m2, formule: "[p?]q",
      consigne: "En quels états $[p?]q$ est-elle vraie ? (Rappel : elle équivaut à $p → q$.)",
    },
    {
      id: "d12", niveau: 2, notions: ["test-sem"], type: "mondes", modele: m2, formule: "⟨p?⟩q",
      consigne: "Et $⟨p?⟩q$ ? (Elle équivaut à $p ∧ q$.)",
    },
    {
      id: "d13", niveau: 2, notions: ["verite", "calcul"], type: "mondes", modele: chaine, formule: "⟨a*⟩p",
      consigne: "Dans la chaîne w1 → w2 → w3 → w4 ($p$ en w4), en quels états $⟨a*⟩p$ est-elle vraie ?",
    },
    {
      id: "d14", niveau: 2, notions: ["verite", "calcul"], type: "mondes", modele: chaine, formule: "[a*]p",
      consigne: "Dans la même chaîne, en quels états $[a*]p$ est-elle vraie ?",
    },
    {
      id: "d15", niveau: 3, notions: ["validite"], type: "qcm",
      question: "Laquelle de ces formules est valide ?",
      options: [
        { t: "$[α*]φ → [α]φ$", juste: true, pourquoi: "*R(α) ⊆ R(α∗)* : toute issue de α est une issue de α*." },
        { t: "$[α]φ → [α*]φ$", pourquoi: "α* a plus d'issues que α (en particulier l'état de départ) : contre-modèle sur la chaîne." },
        { t: "$⟨α⟩φ → [α]φ$", pourquoi: "Elle suppose α déterministe." },
        { t: "$[α]φ → φ$", pourquoi: "Rien ne relie un état à ses issues : seule $[α*]φ → φ$ est valide." },
      ],
    },
    {
      id: "d16", niveau: 3, notions: ["validite", "relation-composee"], type: "qcm",
      question: "Laquelle de ces équivalences est valide ?",
      options: [
        { t: "$⟨α ; β⟩φ ↔ ⟨α⟩⟨β⟩φ$", juste: true, pourquoi: "Une issue de α ; β est une issue de β depuis une issue de α." },
        { t: "$⟨α ∪ β⟩φ ↔ ⟨α⟩φ ∧ ⟨β⟩φ$", pourquoi: "Il suffit d'une issue par l'un des deux : c'est une disjonction." },
        { t: "$[α ∪ β]φ ↔ [α]φ ∨ [β]φ$", pourquoi: "Toutes les issues des deux : c'est une conjonction." },
        { t: "$⟨φ?⟩ψ ↔ φ → ψ$", pourquoi: "Elle équivaut à $φ ∧ ψ$ : l'implication appartient à la boîte." },
      ],
    },
    {
      id: "d17", niveau: 3, notions: ["validite", "etoile-sem"], type: "vraifaux",
      affirmation: "La formule $⟨a*⟩φ ↔ φ ∨ ⟨a⟩⟨a*⟩φ$ est valide.",
      juste: true,
      pourquoi: "C'est la duale du point fixe $[a*]φ ↔ φ ∧ [a][a*]φ$ : zéro pas, ou un pas puis une itération.",
    },
    {
      id: "d18", niveau: 3, notions: ["determinisme"], type: "vraifaux",
      affirmation: "Dans un modèle où le programme $a$ est une fonction totale (exactement une issue en chaque état), $⟨a⟩φ ↔ [a]φ$ est vraie en tout état.",
      juste: true,
      pourquoi: "Avec une seule issue, « il existe une issue vérifiant φ » et « toutes les issues vérifient φ » coïncident.",
    },
    {
      id: "d19", niveau: 3, notions: ["determinisme"], type: "mondes", modele: fonction, formule: "⟨a⟩p ↔ [a]p",
      consigne: "Dans ce modèle où $a$ est déterministe et total, en quels états $⟨a⟩p ↔ [a]p$ est-elle vraie ?",
    },
    {
      id: "d20", niveau: 3, notions: ["determinisme", "modele"], type: "cadre", modele: m2, cle: "a",
      consigne: "Quelles propriétés a la relation de $a$ dans le modèle m2 ? (Elle n'est pas déterministe, donc $⟨a⟩φ → [a]φ$ n'y est pas valide.)",
    },
    {
      id: "d21", niveau: 3, notions: ["syntaxe", "dualite"], type: "qcm",
      question: "Comment écrit-on « il est possible de faire a puis b et d'arriver en q » ?",
      options: [
        { t: "$⟨a ; b⟩q$", juste: true, pourquoi: "Diamant : existence d'une exécution de a ; b menant à q." },
        { t: "$[a ; b]q$", pourquoi: "Boîte : toutes les exécutions mènent à q (et cela est vrai à vide si a ; b est bloqué)." },
        { t: "$⟨a⟩q ∧ ⟨b⟩q$", pourquoi: "Cela parle de a et de b séparément, pas de leur séquence." },
        { t: "$⟨a ∪ b⟩q$", pourquoi: "Cela dit : a ou b, pas a puis b." },
      ],
    },
    {
      id: "d22", niveau: 4, notions: ["consequence"], type: "qcm",
      question: "Que peut-on dire de $p ⊨ [a]p$ (conséquence locale) et de la généralisation *p / [a]p* ?",
      options: [
        { t: "La conséquence locale est fausse ; la règle de généralisation est correcte : si $p$ est valide, $[a]p$ l'est.", juste: true, pourquoi: "Si p est valide, p est vraie dans toutes les issues ; mais p peut être vraie ici et fausse ailleurs." },
        { t: "Les deux sont correctes.", pourquoi: "La conséquence locale a un contre-modèle à deux états." },
        { t: "Les deux sont fausses.", pourquoi: "La généralisation (nécessitation) est correcte." },
        { t: "La conséquence locale est correcte, la règle est fausse.", pourquoi: "C'est l'inverse." },
      ],
    },
    {
      id: "d23", niveau: 4, notions: ["validite", "consequence"], type: "construire-kripke",
      vraies: ["⟨a⟩p", "⟨a⟩¬p"], fausses: ["[a]p", "[a]¬p"],
      consigne: "Construis un modèle et un état où $⟨a⟩p ∧ ⟨a⟩¬p$ est vraie et où ni $[a]p$ ni $[a]¬p$ ne l'est (contre-modèle à $⟨a⟩φ → [a]φ$).",
    },
    {
      id: "d24", niveau: 4, notions: ["expressivite", "validite"], type: "construire-kripke",
      vraies: ["[a]p", "¬p"], fausses: ["[a*]p"],
      consigne: "Construis un modèle et un état où $[a]p$ est vraie sans que $[a*]p$ le soit.",
    },
    {
      id: "d25", niveau: 4, notions: ["expressivite", "etoile-sem"], type: "construire-kripke",
      vraies: ["⟨a*⟩p", "¬p", "[a]¬p"], fausses: ["⟨a⟩p"],
      consigne: "Construis un modèle et un état où $p$ est atteignable par *a∗* mais pas en un pas : il te faut au moins deux pas.",
    },
    {
      id: "d26", niveau: 4, notions: ["expressivite"], type: "vraifaux",
      affirmation: "PDL permet d'exprimer qu'un programme α se termine toujours, par exemple avec la formule $⟨α⟩⊤$.",
      juste: false,
      pourquoi: "$⟨α⟩⊤$ dit seulement qu'une exécution peut se terminer. Dire que toutes se terminent demande d'exclure les exécutions infinies, que la sémantique relationnelle ne voit pas (il faut un opérateur de boucle, ou le μ-calcul).",
    },
    {
      id: "d27", niveau: 4, notions: ["test-sem", "validite"], type: "vraifaux",
      affirmation: "$[φ?]ψ ↔ (φ → ψ)$ est valide.",
      juste: true,
      pourquoi: "Si φ est fausse, le test échoue (pas d'issue, vrai à vide) et $φ → ψ$ est vraie ; si φ est vraie, la seule issue est l'état lui-même.",
    },
    {
      id: "d28", niveau: 4, notions: ["syntaxe"], type: "qcm",
      question: "Que veut dire $[(a ∪ b)*]p$ ?",
      options: [
        { t: "$p$ est vraie dans tout état atteint par un nombre fini (éventuellement nul) de pas, chacun étant $a$ ou $b$.", juste: true, pourquoi: "R((a ∪ b)*) est la fermeture réflexive et transitive de la réunion." },
        { t: "$p$ est vraie après tous les $a$ puis tous les $b$.", pourquoi: "Cela serait *a∗ ; b∗* : les pas ne peuvent pas alterner." },
        { t: "$p$ est vraie après au moins un pas.", pourquoi: "Le pas nul est permis." },
        { t: "$p$ est vraie après exactement un pas.", pourquoi: "C'est $[a ∪ b]p$." },
      ],
    },
    {
      id: "d29", niveau: 5, notions: ["consequence"], type: "vraifaux",
      affirmation: "Si $φ$ est vraie dans tous les états d'un modèle, alors $[α*]φ$ l'est aussi dans ce modèle.",
      juste: true,
      pourquoi: "Toute issue de α* est un état du modèle, où φ est vraie par hypothèse. C'est la généralisation au niveau du modèle.",
    },
    {
      id: "d30", niveau: 5, notions: ["expressivite", "validite"], type: "qcm",
      question: "Que dit la validité de $⟨a⟩φ → [a]φ$ sur un cadre ?",
      options: [
        { t: "Que *R(a)* est partiellement fonctionnelle : chaque état a au plus une issue.", juste: true, pourquoi: "S'il y avait deux issues w, w', on prendrait φ vraie en w seulement : $⟨a⟩φ$ vraie, $[a]φ$ fausse. Réciproquement, avec au plus une issue, le diamant implique la boîte." },
        { t: "Que *R(a)* est réflexive.", pourquoi: "La réflexivité correspond à $[a]φ → φ$." },
        { t: "Que *R(a)* est transitive.", pourquoi: "La transitivité correspond à $[a]φ → [a][a]φ$." },
        { t: "Que *R(a)* est vide.", pourquoi: "Elle est alors valide (le diamant est faux) mais ce n'est pas la seule condition." },
      ],
    },
    {
      id: "d31", niveau: 5, notions: ["consequence", "etoile-sem"], type: "vraifaux",
      affirmation: "Si $φ$ et $[α]φ$ et $[α][α]φ$ et ainsi de suite (une infinité de prémisses locales) sont vraies en un état, alors $[α*]φ$ y est vraie.",
      juste: true,
      pourquoi: "Toute issue de α* s'atteint par un nombre fini n de pas de α : elle vérifie φ puisque la formule à n boîtes *[α]…[α]φ* est vraie en l'état de départ.",
    },
    {
      id: "c2-y01",
      niveau: 1,
      notions: [
        "boite-prog"
      ],
      type: "vraifaux",
      affirmation: "Au même état, $[a]p$ et $[b]p$ ont toujours la même valeur de vérité.",
      juste: false,
      pourquoi: "Chaque programme a sa propre relation : $[a]p$ parle des états atteints par $a$, $[b]p$ de ceux atteints par $b$. Ils peuvent différer, ce que *□p* ne permet pas faute d'indice."
    },
    {
      id: "c2-y02",
      niveau: 2,
      notions: [
        "boite-prog"
      ],
      type: "qcm",
      question: "Que dit $[α]φ$ dans un état où le programme *α* est bloqué (aucune exécution possible) ?",
      options: [
        {
          t: "Il est vrai, comme *□φ* dans un monde sans successeur : aucun état d'arrivée ne peut contredire $φ$.",
          juste: true,
          pourquoi: "La boîte parle de tous les états d'arrivée ; s'il n'y en a aucun, la condition est vide."
        },
        {
          t: "Il est faux : le programme ne s'exécute pas, donc $φ$ n'est pas assurée.",
          pourquoi: "C'est la lecture du diamant $⟨α⟩φ$, faux si *α* est bloqué."
        },
        {
          t: "Il est indéfini : le programme ne termine pas.",
          pourquoi: "Un programme bloqué n'est pas un programme qui boucle ; PDL n'a pas de valeur « indéfini »."
        },
        {
          t: "Sa valeur dépend de $φ$ seulement dans l'état courant.",
          pourquoi: "Elle ne dépend pas de $φ$ : aucun état d'arrivée n'existe."
        }
      ]
    },
  ],
};
