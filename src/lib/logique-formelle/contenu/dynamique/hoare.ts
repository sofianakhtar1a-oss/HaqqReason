import type { Chapitre, ModeleSaisi } from "../types";

/** a : w1→w2, w1→w3, w2→w4 ; p vraie en w1, w2 ; q en w2, w3, w4. Le triplet {p} a {q} y est correct. */
const triplet: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { a: [["w1", "w2"], ["w1", "w3"], ["w2", "w4"]] },
  valuation: { p: ["w1", "w2"], q: ["w2", "w3", "w4"] },
};

/** Même cadre, mais q fausse en w3 : {p} a {q} n'est plus correct. */
const faux: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { a: [["w1", "w2"], ["w1", "w3"], ["w2", "w4"]] },
  valuation: { p: ["w1", "w2"], q: ["w2", "w4"] },
};

export const hoare: Chapitre = {
  id: "hoare",
  titre: "La logique de Hoare",
  resume: "Les triplets {P} C {Q}, leurs règles, la correction partielle et totale, la traduction en PDL, la plus faible précondition de Dijkstra et un exemple prouvé en entier.",
  notions: [
    { id: "triplet", nom: "Le triplet {P} C {Q}" },
    { id: "partielle", nom: "Correction partielle" },
    { id: "totale", nom: "Correction totale et variant" },
    { id: "affectation", nom: "La règle d'affectation" },
    { id: "composition-h", nom: "La règle de composition" },
    { id: "consequence-h", nom: "La règle de conséquence" },
    { id: "conditionnelle", nom: "La règle de la conditionnelle" },
    { id: "boucle", nom: "La règle de la boucle et l'invariant" },
    { id: "traduction", nom: "Traduction en PDL" },
    { id: "derivation-pdl", nom: "Dériver les règles de Hoare dans PDL" },
    { id: "wp", nom: "Plus faible précondition (Dijkstra)" },
    { id: "exemple", nom: "Un exemple complet" },
    { id: "completude-cook", nom: "Complétude relative (Cook) et limites" },
    { id: "accolades", nom: "Les accolades d'un triplet de Hoare : ni ensemble, ni formule, mais P → [C]Q" },
  ],
  sections: [
    {
      id: "triplets",
      titre: "Spécifier avec des triplets",
      blocs: [
        {
          b: "p",
          t: "On veut dire qu'un programme est **correct** par rapport à ce qu'on en attend. **Hoare** (1969, *An axiomatic basis for computer programming*) prolonge l'idée d'annotation de Floyd (voir le chapitre « Actions et programmes » pour les origines) : à partir de la forme *P\\{C\\}Q* (aujourd'hui *\\{P\\}\\ C\\ \\{Q\\}*), il donne une règle pour chaque instruction.",
        },
        {
          b: "def",
          titre: "triplet de Hoare",
          t: "Un **triplet** *{P} C {Q}* se compose d'une **précondition** P, d'un programme C et d'une **postcondition** Q. P et Q sont des formules sur l'état (valeurs des variables). Dans ce chapitre les assertions arithmétiques s'écrivent en italique, par exemple *x ≥ 0*.",
        },
        {
          b: "rem",
          titre: "accolades, triplets et boîtes",
          t: "Les accolades de *\\{P\\}* ne forment pas un ensemble : ce sont de simples délimiteurs d'assertions (le même signe sert à écrire l'ensemble des prémisses *\\{p, q\\}* dans d'autres chapitres). Un triplet *\\{P\\} C \\{Q\\}* est un **énoncé** sur le programme $C$, vrai ou faux ; il se traduit en PDL par la formule *P → [C]Q* (correction partielle, voir plus bas) : la boîte *[C]* de la logique dynamique est ce que Hoare écrit avec ses accolades."
        },
        {
          b: "cartes",
          items: [
            { titre: "Correction partielle", t: "*{P} C {Q}* : si on lance C dans un état où P est vraie **et** si C se termine, alors l'état final vérifie Q. Rien n'est dit si C ne termine pas." },
            { titre: "Correction totale", t: "*[P] C [Q]* : si on lance C dans un état où P est vraie, alors C se termine et l'état final vérifie Q." },
          ],
        },
        {
          b: "ex",
          titre: "Quelques triplets",
          t: [
            "*{x > 0} x := x − 1 {x ≥ 0}* est correct (entiers).",
            "*{x ≥ 0} x := x − 1 {x ≥ 0}* ne l'est pas : si x vaut 0, il devient −1.",
            "*{faux} C {Q}* est correct pour tout C et tout Q ; *{P} C {vrai}* aussi : ce sont des triplets triviaux.",
            "*{vrai} tant que vrai faire skip {faux}* est correct au sens **partiel** (la boucle ne termine jamais, donc la postcondition n'est jamais testée) mais pas au sens total.",
          ],
        },
        {
          b: "piege",
          titre: "La postcondition n'est pas unique",
          t: "Plusieurs postconditions peuvent convenir : si *Q* convient et *Q → Q'*, *Q'* convient aussi. Une bonne spécification est la **plus forte** possible. On parle de plus forte postcondition pour une précondition donnée, et de plus faible précondition pour une postcondition donnée (voir plus bas).",
        },
        {
          b: "p",
          t: "Dans un modèle de la logique dynamique, le triplet *{p} a {q}* est correct si et seulement si $p → [a]q$ est vraie en tout état.",
        },
        {
          b: "kripke",
          modele: triplet,
          formules: ["p → [a]q", "p → ⟨a⟩q"],
          titre: "Un triplet correct",
          legende: "Dans ce modèle, $p → [a]q$ est vraie partout : le triplet {p} a {q} est correct. $p → ⟨a⟩q$ est vraie aussi : il y a même une issue qui vérifie $q$.",
        },
      ],
    },
    {
      id: "regles",
      titre: "Les règles de Hoare",
      blocs: [
        {
          b: "p",
          t: "Chaque construction du langage a sa règle. On note *Q[e/x]* la formule Q où x est remplacée par e.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Skip", t: "*{P} skip {P}*." },
            { titre: "Affectation", t: "*{Q[e/x]} x := e {Q}* : pour que Q soit vraie après, il suffit qu'elle soit vraie, avant, de la valeur de e." },
            { titre: "Composition", t: "De *{P} C₁ {R}* et *{R} C₂ {Q}*, on tire *{P} C₁ ; C₂ {Q}*." },
            { titre: "Conditionnelle", t: "De *{P ∧ B} C₁ {Q}* et *{P ∧ ¬B} C₂ {Q}*, on tire *{P} si B alors C₁ sinon C₂ {Q}*." },
            { titre: "Boucle", t: "De *{I ∧ B} C {I}* on tire *{I} tant que B faire C {I ∧ ¬B}*. L'assertion I est l'**invariant**." },
            { titre: "Conséquence", t: "De *P → P′*, *{P′} C {Q′}* et *Q′ → Q*, on tire *{P} C {Q}* : on renforce la précondition, on affaiblit la postcondition." },
          ],
        },
        {
          b: "ex",
          titre: "L'affectation à l'envers",
          t: "Pour établir *x > 5* après *x := x + 1*, il faut *x + 1 > 5* avant, c'est-à-dire *x > 4* : *{x + 1 > 5} x := x + 1 {x > 5}*. La règle se lit **de la postcondition vers la précondition** : on substitue dans Q, on ne calcule pas Q à partir de P.",
        },
        {
          b: "piege",
          titre: "La règle à l'endroit est fausse",
          t: [
            "Écrire *{P} x := e {P[e/x]}* est une erreur : avec *P* égale à *x = 0* et *x := 1*, on obtiendrait *{x = 0} x := 1 {1 = 0}*, absurde (l'état final vérifie *x = 1*, pas *1 = 0*).",
            "La règle progressive de Floyd existe mais elle exige un quantificateur : *{P} x := e {∃x₀ (P[x₀/x] ∧ x = e[x₀/x])}*.",
            "L'affectation à un élément de tableau *a[i] := e* n'est pas traitée par la substitution simple : il faut une mise à jour fonctionnelle du tableau (McCarthy). Les pointeurs sont l'objet de la logique de séparation (Reynolds, O'Hearn, 2000-2002).",
          ],
        },
        {
          b: "def",
          titre: "invariant de boucle",
          t: "Un **invariant** de *tant que B faire C* est une assertion I vraie avant la boucle et conservée par chaque tour : *{I ∧ B} C {I}*. À la sortie, on sait donc *I ∧ ¬B*. Trouver l'invariant est la partie créative d'une preuve : il doit être assez fort pour donner la postcondition en sortant, et assez faible pour être établi au départ.",
        },
        {
          b: "def",
          titre: "correction totale et variant",
          t: "Pour prouver aussi la **terminaison**, on exhibe un **variant** : une expression entière t qui décroît strictement à chaque tour et reste positive tant que la boucle tourne. La règle devient : de *{I ∧ B ∧ t = z} C {I ∧ t < z}* (z variable logique, non modifiée) et *I ∧ B → t ≥ 0*, on tire *[I] tant que B faire C [I ∧ ¬B]*. Cela revient à la récurrence sur les entiers positifs (ou sur tout ordre bien fondé).",
        },
        {
          b: "piege",
          titre: "L'invariant ne donne pas la terminaison",
          t: "Avec l'invariant *vrai*, la règle de la boucle donne *{vrai} tant que x ≠ 0 faire x := x − 1 {x = 0}*, correct au sens partiel. Mais depuis x = −1 la boucle ne termine jamais : pour la correction totale, il faut la précondition *x ≥ 0* et le variant *x*.",
        },
      ],
    },
    {
      id: "pdl",
      titre: "Hoare dans la logique dynamique",
      blocs: [
        {
          b: "p",
          t: "L'idée de Pratt : un triplet est une formule de PDL.",
        },
        {
          b: "retenir",
          titre: "Traduction",
          t: [
            "*{φ} α {ψ}* se traduit par $φ → [α]ψ$ (correction partielle).",
            "Pour un programme **déterministe**, la correction totale *[φ] α [ψ]* se traduit par $φ → ⟨α⟩ψ$ : on peut finir et l'unique issue vérifie ψ. Pour un programme non déterministe, $φ → (⟨α⟩⊤ ∧ [α]ψ)$ dit seulement qu'une exécution peut finir et que toute fin est bonne.",
            "La plus faible précondition libérale de ψ par α est $[α]ψ$ ; le triplet est correct si et seulement si φ implique cette précondition.",
          ],
        },
        {
          b: "thm",
          nom: "Les règles de Hoare sont dérivables dans PDL",
          t: [
            "Composition : de $φ → [α]χ$ et $χ → [β]ψ$ on tire $φ → [α ; β]ψ$.",
            "Conditionnelle : de $(φ ∧ b) → [α]ψ$ et $(φ ∧ ¬b) → [β]ψ$ on tire $φ → [(b? ; α) ∪ (¬b? ; β)]ψ$.",
            "Boucle : de $(φ ∧ b) → [α]φ$ on tire $φ → [(b? ; α)* ; ¬b?](φ ∧ ¬b)$.",
          ],
          preuve: [
            "Composition. Par généralisation et (K), $χ → [β]ψ$ donne $[α]χ → [α][β]ψ$ ; avec $φ → [α]χ$ on obtient $φ → [α][β]ψ$, puis (S).",
            "Conditionnelle. Les axiomes (C), (S), (T) donnent $[(b? ; α) ∪ (¬b? ; β)]ψ ↔ (b → [α]ψ) ∧ (¬b → [β]ψ)$. Or φ implique chacun des deux membres d'après les hypothèses.",
            "Boucle. D'après (S) et (T), l'hypothèse donne $φ → [b? ; α]φ$. La règle d'invariant (voir le chapitre « Axiomes et propriétés ») fournit $φ → [(b? ; α)*]φ$. Comme $φ → [¬b?](φ ∧ ¬b)$ est un théorème (par (T)), la généralisation, (K) et (S) donnent la conclusion.",
          ],
        },
        {
          b: "p",
          t: "La règle de **conséquence** vient de la généralisation et de (K). Reste l'affectation : c'est la seule règle qui n'est pas propositionnelle ; elle exige la logique dynamique du premier ordre, où l'axiome *[x := e]ψ ↔ ψ[e/x]* (substitution) joue le rôle de la règle de Hoare. Toute la logique de Hoare est donc contenue dans la logique dynamique.",
        },
        {
          b: "rem",
          t: "La logique dynamique est strictement plus expressive : elle permet d'imbriquer, de nier, de combiner les assertions sur les programmes (par exemple $[α]⟨β⟩ψ$, ou $¬[α]ψ$ pour dire qu'un programme *peut* échouer), ce qu'un triplet ne fait pas. C'est aussi pourquoi on y étudie la complétude et la décidabilité de façon générale.",
        },
      ],
    },
    {
      id: "wp",
      titre: "La plus faible précondition de Dijkstra",
      blocs: [
        {
          b: "def",
          titre: "wp et wlp",
          t: [
            "**Dijkstra** (1975, *Guarded commands, nondeterminacy and formal derivation of programs* ; 1976, *A Discipline of Programming*) renverse la démarche : on part de la postcondition Q et on calcule la **plus faible précondition** *wp(C, Q)* : l'ensemble des états d'où C se termine et termine dans Q. On en déduit que *[P] C [Q]* est correct si et seulement si *P → wp(C, Q)*.",
            "La **plus faible précondition libérale** *wlp(C, Q)* ne demande pas la terminaison : *{P} C {Q}* est correct si et seulement si *P → wlp(C, Q)*. En PDL, *wlp(α, ψ) = [α]ψ*.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Affectation", t: "*wp(x := e, Q) = Q[e/x]*." },
            { titre: "Composition", t: "*wp(C₁ ; C₂, Q) = wp(C₁, wp(C₂, Q))* : on remonte de la fin vers le début." },
            { titre: "Conditionnelle", t: "*wp(si B alors C₁ sinon C₂, Q) = (B → wp(C₁, Q)) ∧ (¬B → wp(C₂, Q))*." },
            { titre: "Boucle", t: "*wp(tant que B faire C, Q)* est la réunion des *H_k* avec *H₀ = ¬B ∧ Q* et *H_{k+1} = H₀ ∨ (B ∧ wp(C, H_k))* : états d'où la boucle sort en au plus k tours dans Q. Cette disjonction infinie n'est pas une assertion finie en général : en pratique, on la remplace par un invariant et un variant." },
          ],
        },
        {
          b: "retenir",
          titre: "Les conditions de bonne santé de wp (Dijkstra)",
          t: [
            "Exclusion du miracle : *wp(C, faux) = faux*.",
            "Monotonie : si *Q → R*, alors *wp(C, Q) → wp(C, R)*.",
            "Conjonction : *wp(C, Q ∧ R) = wp(C, Q) ∧ wp(C, R)*.",
            "Disjonction : *wp(C, Q) ∨ wp(C, R) → wp(C, Q ∨ R)*, avec égalité pour C déterministe.",
          ],
        },
        {
          b: "piege",
          titre: "wp libérale et wp",
          t: "Pour un programme qui boucle depuis certains états, $[α]ψ$ y est vraie à vide et pourtant *wp* est fausse. C'est pourquoi la formule $[α]ψ$ de PDL est la plus faible précondition **libérale**, pas la plus faible précondition : elle ne garantit pas la terminaison.",
        },
        {
          b: "kripke",
          modele: faux,
          formules: ["p → [a]q", "p → ⟨a⟩q"],
          titre: "Un triplet incorrect",
          legende: "Si $q$ est fausse en w3, issue possible de $a$ depuis w1, $p → [a]q$ est fausse en w1 : le triplet {p} a {q} n'est plus correct. En revanche $p → ⟨a⟩q$ reste vraie : une issue (w2) convient.",
        },
      ],
    },
    {
      id: "exemple",
      titre: "Un exemple complet",
      blocs: [
        {
          b: "p",
          t: "On veut prouver la somme des n premiers entiers :",
        },
        {
          b: "ex",
          titre: "Spécification",
          t: [
            "Programme : *i := 0 ; s := 0 ; tant que i < n faire (i := i + 1 ; s := s + i)*.",
            "Précondition : *n ≥ 0* (n n'est pas modifié). Postcondition : *s = n(n + 1)/2*. On prouve la correction totale.",
          ],
        },
        {
          b: "def",
          titre: "l'invariant",
          t: "*I : s = i(i + 1)/2 ∧ 0 ≤ i ≤ n*. Le variant est *t = n − i*.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Initialisation** : par l'affectation à l'envers, *wp(i := 0 ; s := 0, I) = (0 = 0 ∧ 0 ≤ 0 ≤ n)*, c'est-à-dire *n ≥ 0*, la précondition. D'où *{n ≥ 0} i := 0 ; s := 0 {I}*.",
            "**Corps de boucle** : on calcule *wp(s := s + i, I) = (s + i = i(i + 1)/2 ∧ 0 ≤ i ≤ n)*, puis *wp(i := i + 1, ·) = (s + i + 1 = (i + 1)(i + 2)/2 ∧ 0 ≤ i + 1 ≤ n)*.",
            "**Conservation** : si *I ∧ i < n*, alors *s + i + 1 = i(i + 1)/2 + i + 1 = (i + 1)(i + 2)/2* et *i + 1 ≤ n*. Donc *I ∧ i < n → wp(corps, I)* : par conséquence, *{I ∧ i < n} corps {I}*.",
            "**Boucle** : la règle donne *{I} tant que i < n faire corps {I ∧ ¬(i < n)}*.",
            "**Sortie** : *I ∧ i ≥ n* implique *i = n*, donc *s = n(n + 1)/2* (par la règle de conséquence). La règle de composition assemble l'initialisation et la boucle.",
            "**Terminaison** : *t = n − i ≥ 0* d'après *0 ≤ i ≤ n*, et le corps fait croître *i* de 1 : *t* décroît de 1 à chaque tour. La boucle s'arrête donc après exactement *n* tours.",
          ],
        },
        {
          b: "rem",
          t: "Les six étapes se retrouvent dans PDL : l'initialisation est un $φ → [α]χ$, la conservation un $(χ ∧ b) → [β]χ$, la sortie une conséquence propositionnelle. La preuve complète est donc une dérivation de PDL du premier ordre.",
        },
      ],
    },
    {
      id: "completude",
      titre: "Correction du système et au-delà",
      blocs: [
        {
          b: "thm",
          nom: "Correction et complétude relative (Cook, 1978)",
          t: "Le système de Hoare est correct. Il est **relativement complet** (Cook) : si le langage des assertions est assez expressif (arithmétique) et si l'on dispose d'un oracle pour les formules vraies de ce langage, tout triplet correct se prouve.",
          preuve: "Correction : on vérifie chaque règle par récurrence sur la structure du programme. Complétude relative : on construit, pour tout programme C et toute postcondition Q, une assertion qui exprime wlp(C, Q) (c'est là qu'il faut l'expressivité) et l'on prouve par récurrence sur C que *{wlp(C, Q)} C {Q}* se dérive.",
        },
        {
          b: "rem",
          titre: "Au-delà",
          t: [
            "Aucune complétude absolue n'est possible : l'ensemble des triplets corrects exprime des vérités arithmétiques qu'aucun système effectif ne démontre (Gödel). Cook sépare donc la logique de l'arithmétique.",
            "**Logique de séparation** (Reynolds, 2002, après les travaux d'O'Hearn, Pym, Ishtiaq et Yang) : pour les programmes à pointeurs, elle ajoute la conjonction séparante *P ∗ Q* (P et Q portent sur des morceaux disjoints de la mémoire) et la **règle de cadre** : de *{P} C {Q}* on tire *{P ∗ R} C {Q ∗ R}* si C ne touche pas à R.",
            "**Logique d'incorrection** (O'Hearn, 2019, publiée à POPL 2020) : elle remplace la sur-approximation par une sous-approximation : tout état de la postcondition est atteint depuis un état de la précondition, ce qui prouve que des erreurs existent réellement, sans faux positif.",
          ],
        },
        {
          b: "retenir",
          t: [
            "*{P} C {Q}* : correction partielle ; *[P] C [Q]* : avec terminaison (variant).",
            "Règles : skip, affectation (à l'envers), composition, conditionnelle, boucle (invariant), conséquence.",
            "Triplet = $φ → [α]ψ$ en PDL ; wlp(α, ψ) = $[α]ψ$ ; wp = wlp plus terminaison.",
            "Les règles de Hoare se dérivent dans PDL (sauf l'affectation, qui demande le premier ordre).",
            "Cook : complétude relative à l'expressivité de l'arithmétique.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "h01", niveau: 1, notions: ["triplet"], type: "qcm",
      question: "Dans *{P} C {Q}*, que désignent P et Q ?",
      options: [
        { t: "P est la précondition et Q la postcondition.", juste: true, pourquoi: "P est supposée vraie avant, Q est garantie après." },
        { t: "P est le programme et Q son résultat.", pourquoi: "Le programme est C." },
        { t: "P et Q sont deux programmes exécutés en séquence.", pourquoi: "Ce sont des assertions, pas des programmes." },
        { t: "P est la postcondition et Q la précondition.", pourquoi: "L'ordre est inversé." },
      ],
    },
    {
      id: "h02", niveau: 1, notions: ["partielle"], type: "vraifaux",
      affirmation: "Le triplet *{vrai} tant que vrai faire skip {faux}* est correct au sens de la correction partielle.",
      juste: true,
      pourquoi: "La boucle ne termine jamais : aucune exécution ne finit dans un état qui violerait *faux*. La correction partielle ne dit rien des programmes qui ne terminent pas.",
    },
    {
      id: "h03", niveau: 1, notions: ["totale"], type: "vraifaux",
      affirmation: "Le même triplet est correct au sens total.",
      juste: false,
      pourquoi: "La correction totale exige que le programme se termine, ce que la boucle infinie ne fait pas.",
    },
    {
      id: "h04", niveau: 1, notions: ["affectation"], type: "qcm",
      question: "Quelle est la plus faible précondition rendant correct le triplet *{?} x := x + 1 {x > 5}* ?",
      options: [
        { t: "*x + 1 > 5*, c'est-à-dire *x > 4*", juste: true, pourquoi: "On substitue x + 1 à x dans la postcondition." },
        { t: "*x > 6*", pourquoi: "Elle convient aussi, mais elle est plus forte que nécessaire : x = 5 donne bien 6 > 5." },
        { t: "*x − 1 > 5*", pourquoi: "On a substitué dans le mauvais sens." },
        { t: "*x > 5*", pourquoi: "Elle convient aussi, mais elle exclut x = 5, qui donne 6 > 5 : la plus faible est *x > 4*." },
      ],
    },
    {
      id: "h05", niveau: 1, notions: ["affectation"], type: "nombre",
      question: "Quelle est la plus petite valeur entière de x pour laquelle *wp(x := 2x + 1, x ≥ 7)* est vraie ?",
      reponse: 3,
      pourquoi: "*wp(x := 2x + 1, x ≥ 7) = (2x + 1 ≥ 7) = (x ≥ 3)*.",
    },
    {
      id: "h06", niveau: 1, notions: ["triplet", "traduction"], type: "monde", modele: triplet, formule: "p → [a]q", monde: "w1",
      consigne: "Dans ce modèle, le triplet {p} a {q} se traduit par $p → [a]q$. Cette formule est-elle vraie en w1 ?",
    },
    {
      id: "h07", niveau: 1, notions: ["traduction"], type: "mondes", modele: faux, formule: "p → [a]q",
      consigne: "Dans ce second modèle, en quels états $p → [a]q$ est-elle vraie ? Si l'un manque, le triplet est incorrect.",
    },
    {
      id: "h08", niveau: 2, notions: ["composition-h"], type: "qcm",
      question: "Pour prouver *{P} C₁ ; C₂ {Q}*, que faut-il trouver ?",
      options: [
        { t: "Une assertion intermédiaire R telle que *{P} C₁ {R}* et *{R} C₂ {Q}*.", juste: true, pourquoi: "C'est la règle de composition." },
        { t: "Une assertion R telle que *{P} C₂ {R}* et *{R} C₁ {Q}*.", pourquoi: "L'ordre d'exécution est inversé." },
        { t: "Une assertion qui est à la fois pré et postcondition.", pourquoi: "C'est le rôle d'un invariant, pas de la composition." },
        { t: "Rien : la composition est triviale.", pourquoi: "Il faut l'assertion intermédiaire." },
      ],
    },
    {
      id: "h09", niveau: 2, notions: ["composition-h", "wp"], type: "qcm",
      question: "Quelle est la plus faible précondition de *x := x + 1 ; x := 2x* pour *x ≥ 10* ?",
      options: [
        { t: "*x ≥ 4*", juste: true, pourquoi: "On remonte : *wp(x := 2x, x ≥ 10) = (2x ≥ 10) = (x ≥ 5)* ; puis *wp(x := x + 1, x ≥ 5) = (x + 1 ≥ 5) = (x ≥ 4)*." },
        { t: "*x ≥ 5*", pourquoi: "C'est la précondition intermédiaire, avant la seconde instruction." },
        { t: "*x ≥ 9*", pourquoi: "On a oublié le doublement." },
        { t: "*x ≥ 10*", pourquoi: "La postcondition ne se transporte pas inchangée à travers les affectations." },
      ],
    },
    {
      id: "h10", niveau: 2, notions: ["conditionnelle"], type: "qcm",
      question: "Pour prouver *{P} si B alors C₁ sinon C₂ {Q}*, que faut-il établir ?",
      options: [
        { t: "*{P ∧ B} C₁ {Q}* et *{P ∧ ¬B} C₂ {Q}*.", juste: true, pourquoi: "Dans chaque branche, on dispose de la condition de la branche." },
        { t: "*{P} C₁ {Q}* et *{P} C₂ {Q}* seulement.", pourquoi: "On perdrait l'information sur B, nécessaire dans la plupart des preuves." },
        { t: "*{P ∧ B} C₁ {Q}* seulement.", pourquoi: "La branche sinon manque." },
        { t: "*{B} C₁ {Q}* et *{¬B} C₂ {Q}*.", pourquoi: "On perd P." },
      ],
    },
    {
      id: "h11", niveau: 2, notions: ["boucle"], type: "qcm",
      question: "Que donne la règle de la boucle à partir de l'invariant I ?",
      options: [
        { t: "*{I} tant que B faire C {I ∧ ¬B}*", juste: true, pourquoi: "À la sortie, I est conservé et la condition est fausse." },
        { t: "*{I} tant que B faire C {I ∧ B}*", pourquoi: "On sort quand B est fausse." },
        { t: "*{I} tant que B faire C {¬I}*", pourquoi: "L'invariant est conservé." },
        { t: "*{I ∧ B} tant que B faire C {I}*", pourquoi: "La précondition d'une boucle est l'invariant seul." },
      ],
    },
    {
      id: "h12", niveau: 2, notions: ["boucle", "totale"], type: "nombre",
      question: "Combien de tours fait *tant que i < n faire i := i + 2* depuis *i = 0* et *n = 7* ?",
      reponse: 4,
      pourquoi: "i prend les valeurs 0, 2, 4, 6 (toutes inférieures à 7) puis 8 : quatre tours.",
    },
    {
      id: "h13", niveau: 2, notions: ["consequence-h", "composition-h"], type: "vraifaux",
      affirmation: "La règle de conséquence permet de remplacer la précondition par une assertion plus forte et la postcondition par une assertion plus faible.",
      juste: true,
      pourquoi: "Si P → P′, {P′} C {Q′} et Q′ → Q, alors {P} C {Q} : on peut toujours renforcer P et affaiblir Q.",
    },
    {
      id: "h13b", niveau: 2, notions: ["consequence-h"], type: "vraifaux",
      affirmation: "De *{x ≥ 1} x := x + 1 {x ≥ 2}* on peut tirer, par la règle de conséquence, *{x ≥ 5} x := x + 1 {x ≥ 0}*.",
      juste: true,
      pourquoi: "*x ≥ 5* implique *x ≥ 1* (précondition renforcée) et *x ≥ 2* implique *x ≥ 0* (postcondition affaiblie).",
    },
    {
      id: "h14", niveau: 3, notions: ["affectation"], type: "qcm",
      question: "Pourquoi la règle *{P} x := e {P[e/x]}* est-elle fausse ?",
      options: [
        { t: "Parce qu'elle substitue dans le mauvais sens : on obtient par exemple *{x = 0} x := 1 {1 = 0}*.", juste: true, pourquoi: "La règle correcte part de la postcondition." },
        { t: "Parce que l'affectation ne change rien.", pourquoi: "Elle change l'état." },
        { t: "Parce que e ne doit pas contenir x.", pourquoi: "e peut contenir x : *x := x + 1* est la règle usuelle." },
        { t: "Elle est juste.", pourquoi: "Le contre-exemple ci-dessus la réfute." },
      ],
    },
    {
      id: "h15", niveau: 3, notions: ["boucle", "exemple"], type: "qcm",
      question: "Pour *tant que i < n faire i := i + 1* depuis *i = 0* et *n ≥ 0*, quel invariant donne *i = n* à la sortie ?",
      options: [
        { t: "*i ≤ n*", juste: true, pourquoi: "Établi au départ (0 ≤ n), conservé (i < n donne i + 1 ≤ n), et *i ≤ n ∧ ¬(i < n)* donne *i = n*." },
        { t: "*i < n*", pourquoi: "Faux au départ si n = 0, et faux à la dernière itération." },
        { t: "*i = n*", pourquoi: "Il est faux au départ si n > 0." },
        { t: "*i ≥ 0*", pourquoi: "Il est vrai mais ne donne rien à la sortie sur n." },
      ],
    },
    {
      id: "h16", niveau: 3, notions: ["totale", "boucle"], type: "qcm",
      question: "Quel est un variant pour *tant que i < n faire i := i + 1* ?",
      options: [
        { t: "*n − i*", juste: true, pourquoi: "Il est positif tant que i < n et décroît de 1 à chaque tour." },
        { t: "*i*", pourquoi: "Il croît." },
        { t: "*n + i*", pourquoi: "Il croît." },
        { t: "*i · n*", pourquoi: "Il ne décroît pas." },
      ],
    },
    {
      id: "h17", niveau: 3, notions: ["traduction"], type: "qcm",
      question: "Comment traduit-on le triplet *{φ} α {ψ}* en PDL ?",
      options: [
        { t: "$φ → [α]ψ$", juste: true, pourquoi: "Si φ au départ, toute issue de α vérifie ψ." },
        { t: "$φ → ⟨α⟩ψ$", pourquoi: "Elle dit qu'il existe une issue : c'est plutôt la correction totale d'un programme déterministe." },
        { t: "$[α]φ → ψ$", pourquoi: "φ est avant α, pas après." },
        { t: "$φ ∧ [α]ψ$", pourquoi: "Cela affirme φ au lieu de l'impliquer." },
      ],
    },
    {
      id: "h18", niveau: 3, notions: ["traduction", "totale"], type: "vraifaux",
      affirmation: "Pour un programme non déterministe, $φ → ⟨α⟩ψ$ exprime la correction totale du triplet.",
      juste: false,
      pourquoi: "Elle dit qu'une exécution peut finir dans ψ, sans exclure d'autres exécutions finissant ailleurs ; il faut $φ → (⟨α⟩⊤ ∧ [α]ψ)$, et encore faut-il exclure les exécutions infinies, que PDL ne voit pas.",
    },
    {
      id: "h19", niveau: 3, notions: ["traduction"], type: "construire-kripke",
      vraies: ["p", "⟨a⟩¬q"], fausses: ["[a]q"],
      consigne: "Construis un modèle et un état qui réfute le triplet {p} a {q} : $p$ vraie, et une issue de $a$ où $q$ est fausse.",
    },
    {
      id: "h20", niveau: 3, notions: ["wp"], type: "qcm",
      question: "Que vaut *wp(C, faux)* (exclusion du miracle) ?",
      options: [
        { t: "*faux*", juste: true, pourquoi: "Aucun programme ne peut terminer dans un état où *faux* serait vrai." },
        { t: "*vrai*", pourquoi: "Ce serait un miracle." },
        { t: "Cela dépend du programme.", pourquoi: "C'est vrai pour tout programme de Dijkstra." },
        { t: "*C*", pourquoi: "Ce n'est pas une assertion." },
      ],
    },
    {
      id: "h21", niveau: 4, notions: ["derivation-pdl"], type: "qcm",
      question: "Quelle formule de PDL exprime la règle de la boucle de Hoare, conclusion de *(φ ∧ b) → [α]φ* ?",
      options: [
        { t: "$φ → [(b? ; α)* ; ¬b?](φ ∧ ¬b)$", juste: true, pourquoi: "On répète le test et le corps, puis on sort sur ¬b." },
        { t: "$φ → [α*](φ ∧ ¬b)$", pourquoi: "Cela oublie le test d'entrée de boucle et la sortie sur ¬b." },
        { t: "$φ → ⟨(b? ; α)*⟩¬b$", pourquoi: "Un diamant dit qu'on peut sortir, non que toute sortie convient." },
        { t: "$(φ ∧ b) → [α]φ$", pourquoi: "C'est l'hypothèse, non la conclusion." },
      ],
    },
    {
      id: "h22", niveau: 4, notions: ["derivation-pdl", "conditionnelle"], type: "qcm",
      question: "Pourquoi $[(b? ; α) ∪ (¬b? ; β)]ψ$ équivaut-elle à $(b → [α]ψ) ∧ (¬b → [β]ψ)$ ?",
      options: [
        { t: "Par (C) pour le choix, puis (S) et (T) dans chaque branche.", juste: true, pourquoi: "*[b? ; α]ψ ↔ [b?][α]ψ ↔ (b → [α]ψ)*, de même pour l'autre branche." },
        { t: "Par l'axiome d'induction.", pourquoi: "Il n'y a pas d'itération." },
        { t: "Par la règle de généralisation.", pourquoi: "Elle ne donne pas d'équivalence." },
        { t: "Ce n'est pas une équivalence valide.", pourquoi: "Elle l'est." },
      ],
    },
    {
      id: "h23", niveau: 4, notions: ["derivation-pdl", "composition-h"], type: "vraifaux",
      affirmation: "De $φ → [α]χ$ et $χ → [β]ψ$ on peut dériver $φ → [α ; β]ψ$ dans PDL.",
      juste: true,
      pourquoi: "Généralisation et (K) donnent $[α]χ → [α][β]ψ$ à partir de la seconde hypothèse ; avec la première, $φ → [α][β]ψ$ ; (S) conclut.",
    },
    {
      id: "h24", niveau: 4, notions: ["wp", "traduction"], type: "vraifaux",
      affirmation: "La plus faible précondition libérale de ψ par α se note $[α]ψ$ en PDL.",
      juste: true,
      pourquoi: "$[α]ψ$ est vraie exactement dans les états d'où toute exécution terminée de α vérifie ψ : c'est wlp.",
    },
    {
      id: "h25", niveau: 4, notions: ["wp", "totale"], type: "qcm",
      question: "Quelle est la différence entre wp et wlp ?",
      options: [
        { t: "wp exige la terminaison, wlp non.", juste: true, pourquoi: "wlp est la correction partielle, wp la correction totale." },
        { t: "wlp exige la terminaison, wp non.", pourquoi: "C'est l'inverse." },
        { t: "wp porte sur les affectations, wlp sur les boucles.", pourquoi: "Les deux portent sur tout programme." },
        { t: "Il n'y a aucune différence.", pourquoi: "Elle apparaît dès qu'une boucle ne termine pas." },
      ],
    },
    {
      id: "h26", niveau: 4, notions: ["exemple", "boucle"], type: "qcm",
      question: "Dans l'exemple de la somme, pourquoi l'invariant contient-il *0 ≤ i ≤ n* ?",
      options: [
        { t: "Pour donner *i = n* à la sortie et assurer que le variant *n − i* reste positif.", juste: true, pourquoi: "À la sortie, ¬(i < n) et i ≤ n donnent i = n ; et n − i ≥ 0." },
        { t: "Pour que la boucle ne se termine pas.", pourquoi: "On veut qu'elle termine." },
        { t: "Pour calculer la somme.", pourquoi: "La somme est donnée par l'égalité *s = i(i + 1)/2*." },
        { t: "Il est inutile.", pourquoi: "Sans lui, la sortie ne donnerait pas *i = n*." },
      ],
    },
    {
      id: "h27", niveau: 4, notions: ["exemple", "affectation"], type: "qcm",
      question: "Dans l'exemple de la somme, que vaut *wp(i := 0 ; s := 0, s = i(i + 1)/2 ∧ 0 ≤ i ≤ n)* ?",
      options: [
        { t: "*n ≥ 0*", juste: true, pourquoi: "On substitue 0 à s puis 0 à i : *0 = 0 ∧ 0 ≤ 0 ≤ n*, c'est-à-dire *n ≥ 0*." },
        { t: "*n = 0*", pourquoi: "La condition *0 ≤ n* suffit." },
        { t: "*vrai*", pourquoi: "Il faut *0 ≤ n*." },
        { t: "*faux*", pourquoi: "L'initialisation établit bien l'invariant dès que n ≥ 0." },
      ],
    },
    {
      id: "h28", niveau: 5, notions: ["completude-cook"], type: "qcm",
      question: "Que signifie que le système de Hoare est « relativement complet » (Cook, 1978) ?",
      options: [
        { t: "Il prouve tout triplet correct, pourvu que le langage des assertions soit assez expressif et qu'on dispose d'un oracle pour les formules vraies.", juste: true, pourquoi: "On isole la difficulté arithmétique de la difficulté propre aux programmes." },
        { t: "Il prouve tous les triplets sans condition.", pourquoi: "C'est impossible : les vérités de l'arithmétique ne sont pas toutes démontrables (Gödel)." },
        { t: "Il est complet seulement pour les programmes sans boucle.", pourquoi: "La boucle est traitée par l'invariant." },
        { t: "Il est incorrect.", pourquoi: "Il est correct : c'est la complétude qui est relative." },
      ],
    },
    {
      id: "h29", niveau: 5, notions: ["completude-cook", "wp"], type: "vraifaux",
      affirmation: "La preuve de complétude relative repose sur l'existence, pour tout programme C et toute postcondition Q, d'une assertion qui exprime wlp(C, Q).",
      juste: true,
      pourquoi: "C'est la condition d'expressivité : sans une telle assertion, on ne pourrait écrire la précondition qui rend le triplet prouvable.",
    },
    {
      id: "h30", niveau: 5, notions: ["partielle", "totale", "wp"], type: "vraifaux",
      affirmation: "Si wp(C, Q) est vraie en un état s, alors wlp(C, Q) y est vraie aussi.",
      juste: true,
      pourquoi: "wp demande la terminaison et la postcondition ; wlp demande seulement la postcondition quand il y a terminaison : wp implique wlp.",
    },
    {
      id: "c2-h01",
      niveau: 2,
      notions: [
        "accolades"
      ],
      type: "vraifaux",
      affirmation: "Le triplet *\\{P\\} C \\{Q\\}* de Hoare, en correction partielle, est équivalent à la formule PDL *P → [C]Q*.",
      juste: true,
      pourquoi: "Si l'on part d'un état vérifiant $P$, tout état atteint par $C$ vérifie *Q* : c'est *P → [C]Q*. La boîte se charge de « si $C$ termine »."
    },
    {
      id: "c2-h02",
      niveau: 2,
      notions: [
        "accolades"
      ],
      type: "vraifaux",
      affirmation: "Dans *\\{P\\} C \\{Q\\}*, les accolades notent l'ensemble des états où $P$ est vraie.",
      juste: false,
      pourquoi: "Ce sont des délimiteurs : *\\{P\\}* ne désigne pas un ensemble d'états mais une assertion. Le même signe sert à noter des ensembles ailleurs, d'où le risque de confusion."
    },
  ],
};
