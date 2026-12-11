import type { Chapitre, ModeleSaisi } from "../types";
import type { Modele } from "../types-arguments";

/* Les concepts s'écrivent en italique (voir le chapitre « concepts ») ; les formules du premier ordre et modales
 * affichées passent par des blocs « formule » qui ont leur propre langage. */

const monde: Modele = {
  domaine: ["a", "b", "c", "d"],
  concepts: { A: ["b", "c"], B: ["c", "d"] },
  roles: { r: [["a", "b"], ["a", "c"], ["b", "d"]] },
};

/** Le même monde, vu comme un modèle de Kripke : les individus sont des mondes, le rôle r la relation. */
const kripkeMonde: ModeleSaisi = {
  mondes: ["a", "b", "c", "d"],
  relations: { "": [["a", "b"], ["a", "c"], ["b", "d"]] },
  valuation: { p: ["b", "c"], q: ["c", "d"] },
};

/** Un seul successeur dans A. */
const unSeul: Modele = { domaine: ["x", "y"], concepts: { A: ["y"] }, roles: { r: [["x", "y"]] } };
/** Deux successeurs dans A : bisimilaire à l'élément x du modèle précédent. */
const deux: Modele = { domaine: ["x2", "y1", "y2"], concepts: { A: ["y1", "y2"] }, roles: { r: [["x2", "y1"], ["x2", "y2"]] } };

const boucle: Modele = { domaine: ["u"], concepts: { A: ["u"] }, roles: { r: [["u", "u"]] } };
const vide: Modele = { domaine: ["u", "v"], concepts: { A: ["u"] }, roles: {} };

export const semantique: Chapitre = {
  id: "semantique",
  titre: "Sémantique et liens avec K et le premier ordre",
  resume:
    "Interprétations, extension des concepts, satisfiabilité, subsomption, équivalence et disjonction ; les lois des constructeurs ; la traduction dans le premier ordre à deux variables et la correspondance d'ALC avec la logique modale K.",
  notions: [
    { id: "interpretation", nom: "Interprétation : domaine, extension des concepts atomiques et des rôles" },
    { id: "extension", nom: "Extension d'un concept complexe, clause par clause" },
    { id: "satisfiabilite", nom: "Concept satisfiable ou insatisfiable" },
    { id: "subsomption", nom: "Subsomption C ⊑ D" },
    { id: "equivalence", nom: "Équivalence de concepts" },
    { id: "disjonction", nom: "Disjonction de concepts" },
    { id: "reduction", nom: "Tout se ramène à la satisfiabilité" },
    { id: "lois", nom: "Lois : De Morgan, dualité des quantificateurs, distributivités" },
    { id: "nnf", nom: "La forme normale négative" },
    { id: "nnf-card", nom: "Forme normale négative avec cardinalités" },
    { id: "alcn-alc", nom: "ALCN plus expressif qu'ALC (bisimulation)" },
    { id: "bisimulation", nom: "Bisimulation et limites d'expressivité" },
    { id: "fo", nom: "La traduction en logique du premier ordre" },
    { id: "trad-card", nom: "Traduire les cardinalités en premier ordre" },
    { id: "deux-variables", nom: "Le fragment à deux variables et la décidabilité" },
    { id: "modale", nom: "ALC est une logique modale (K multimodale)" },
    { id: "intuitions-modale", nom: "Description contre modale : intuitions et indices" },
    { id: "prop-roles", nom: "Propriétés modales et axiomes de rôles" },
    { id: "hybride", nom: "ABox en logique hybride (nominaux et @)" },
    { id: "monde-ouvert-concept", nom: "Pas de nom unique, pas de clôture : plusieurs modèles pour un concept" },
    { id: "signes-sub", nom: "⊑ face à ⊆ et →, ≡ face à ↔ et à l'équivalence des formules" },
  ],
  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: "interpretation",
      titre: "Interpréter un concept",
      blocs: [
        {
          b: "p",
          t: "Au chapitre précédent, un concept était une description. Il reste à dire **de quoi** elle est vraie. Comme au premier ordre (voir le chapitre « Structures et vérité » de la logique des prédicats), on interprète le vocabulaire dans une structure, ici appelée **interprétation**.",
        },
        {
          b: "def",
          titre: "interprétation",
          t: [
            "Une **interprétation** est un couple *I = (Δ, ·ᴵ)* où *Δ* (le **domaine**) est un ensemble **non vide**, et *·ᴵ* (la **fonction d'interprétation**) associe :",
            "- à chaque concept atomique *A* une partie *Aᴵ ⊆ Δ* ;\n- à chaque rôle *R* une relation binaire *Rᴵ ⊆ Δ × Δ*.",
            "(Dans les bases de connaissances, *·ᴵ* donne aussi à chaque individu *a* un élément *aᴵ* de *Δ*.)",
          ],
        },
        {
          b: "def",
          titre: "extension d'un concept complexe",
          t: [
            "La fonction *·ᴵ* se prolonge à tous les concepts par récurrence sur leur construction :",
            "- *⊤ᴵ = Δ* et *⊥ᴵ = ∅* ;\n- *(¬C)ᴵ = Δ ∖ Cᴵ* (le complémentaire dans le domaine) ;\n- *(C ⊓ D)ᴵ = Cᴵ ∩ Dᴵ* et *(C ⊔ D)ᴵ = Cᴵ ∪ Dᴵ* ;\n- *(∃R.C)ᴵ = { x ∈ Δ | il existe y tel que (x, y) ∈ Rᴵ et y ∈ Cᴵ }* ;\n- *(∀R.C)ᴵ = { x ∈ Δ | pour tout y, si (x, y) ∈ Rᴵ alors y ∈ Cᴵ }*.",
            "L'ensemble *Cᴵ* est l'**extension** de *C* dans *I* ; un individu *x* de *Cᴵ* **satisfait** *C* (on dit aussi que *x* est une **instance** de *C*, ou que *C* est vrai de *x*).",
          ],
        },
        {
          b: "p",
          t: "Cette définition est la seule dont on ait besoin : tout ce que ce chapitre démontre en découle. Remarque que **le domaine est quelconque** : fini ou infini, constitué de personnes, de nombres ou de ce qu'on voudra. Et que le complément est pris **dans le domaine** : c'est pour cela que le domaine doit être fixé avant de parler de ¬.",
        },
        {
          b: "p",
          t: "Voici une interprétation à quatre éléments. Fais afficher les extensions des concepts : tu peux vérifier, clause par clause, ce que dit la définition. Par exemple *∃r.A* est formé des éléments qui ont une flèche *r* vers un élément de *A* (*a*, qui voit *b* et *c*), tandis que *∀r.A* contient en plus ceux qui n'ont aucune flèche (*c* et *d*), et *b* n'y est pas, puisque son seul successeur *d* n'est pas dans *A*.",
        },
        {
          b: "alc",
          modele: monde,
          concepts: ["A ⊓ B", "∃r.A", "∀r.A", "¬∃r.⊤", "∃r.∃r.B", "∀r.∃r.⊤"],
          titre: "Une interprétation à quatre éléments",
          legende: "*Aᴵ = {b, c}*, *Bᴵ = {c, d}*, *rᴵ = {(a, b), (a, c), (b, d)}*. Touche un individu pour savoir pourquoi il est, ou n'est pas, dans l'extension du concept choisi.",
        },
        {
          b: "rem",
          titre: "le vide dans les clauses",
          t: "Dans la clause de ∀, il n'est pas dit que *x* a un successeur : la condition « pour tout *y*, si (x, y) ∈ Rᴵ alors… » est vérifiée si aucun *y* ne convient. C'est de là que vient la vérité vide de *∀R.C* sur un élément sans successeur. Et c'est pour cela que *∃R.⊤* est exactement le complémentaire de *∀R.⊥*.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "services",
      titre: "Satisfiabilité, subsomption, équivalence, disjonction",
      blocs: [
        {
          b: "p",
          t: "On pose quatre questions sur les concepts. Chacune quantifie sur **toutes** les interprétations.",
        },
        {
          b: "def",
          titre: "satisfiabilité",
          t: "Un concept *C* est **satisfiable** s'il existe une interprétation *I* avec *Cᴵ ≠ ∅* (on dit alors que *I* est un **modèle** de *C*). Il est **insatisfiable** (ou *incohérent*) sinon : son extension est vide dans toute interprétation. *Humain ⊓ ¬Humain* et *∃aEnfant.⊥* sont insatisfiables ; *∀aEnfant.⊥* et *Humain ⊓ ¬Médecin* sont satisfiables.",
        },
        {
          b: "def",
          titre: "subsomption",
          t: "Un concept *D* **subsume** *C*, ce qu'on écrit *C ⊑ D*, si *Cᴵ ⊆ Dᴵ* dans toute interprétation *I* : tout ce qui est *C* est aussi *D*. On dit que *C* est **plus spécifique** et *D* **plus général**. Par exemple *Femme ⊓ Médecin ⊑ Médecin*, ou *∃aEnfant.Médecin ⊑ ∃aEnfant.⊤*.",
        },
        {
          b: "def",
          titre: "équivalence",
          t: "*C* et *D* sont **équivalents**, *C ≡ D*, si *Cᴵ = Dᴵ* dans toute interprétation : c'est *C ⊑ D* et *D ⊑ C*. On dit aussi qu'ils sont **synonymes** : deux écritures du même concept.",
        },
        {
          b: "def",
          titre: "disjonction",
          t: "*C* et *D* sont **disjoints** si *Cᴵ ∩ Dᴵ = ∅* dans toute interprétation : aucun individu ne peut être à la fois l'un et l'autre. *Homme* et *Femme* ne sont pas disjoints en logique pure (rien ne l'impose) ; *∃r.A* et *∀r.¬A* le sont toujours.",
        },
        {
          b: "piege",
          titre: "le symbole ⊑ n'est pas ≤, et ≡ n'est pas =",
          t: "*C ⊑ D* est une propriété de deux concepts, pas un connecteur qui fabrique un concept ; on n'écrit pas *Médecin ⊓ (Femme ⊑ Personne)*. Le symbole ≡ (équivalence de concepts) n'est pas non plus le ↔ de la logique propositionnelle : il affirme une inclusion mutuelle des extensions, dans toutes les interprétations. Ces symboles servent aux **axiomes** du chapitre « TBox et ABox ».",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "C ⊑ D : au niveau des concepts",
              t: "Une **assertion de subsomption** entre deux concepts : tout *C* est un *D*. C'est un axiome (si on l'impose) ou une question (si on la vérifie)."
            },
            {
              titre: "Cᴵ ⊆ Dᴵ : au niveau des ensembles",
              t: "Une inclusion d'ensembles d'individus **dans une interprétation donnée** *I*. *C ⊑ D* veut dire que cette inclusion vaut dans **toutes** les interprétations (ou dans toutes celles d'une TBox)."
            },
            {
              titre: "∀x(C(x) → D(x)) : au niveau du premier ordre",
              t: "La traduction standard : le même énoncé comme formule. Le *→* est ici l'implication matérielle entre deux phrases, et il n'a pas de sens entre deux concepts : on n'écrit pas *C → D*."
            },
            {
              titre: "≡ : l'équivalence de concepts",
              t: "*C ≡ D* est *C ⊑ D* et *D ⊑ C* : mêmes extensions. Ce n'est ni le *≡* de l'équivalence logique des formules propositionnelles, ni le *↔* ; en TBox, *A ≡ C* sert aussi à **définir** un nom (voir « TBox et ABox »)."
            }
          ]
        },
        {
          b: "thm",
          nom: "tout se ramène à la satisfiabilité",
          t: [
            "Pour tous concepts *C*, *D* (sans TBox) :",
            "- *C ⊑ D* si et seulement si *C ⊓ ¬D* est insatisfiable ;\n- *C ≡ D* si et seulement si *C ⊑ D* et *D ⊑ C* ;\n- *C* et *D* sont disjoints si et seulement si *C ⊓ D* est insatisfiable ;\n- *C* est insatisfiable si et seulement si *C ⊑ ⊥* ; il est satisfiable si et seulement si *C ⋢ ⊥* ;\n- *C ⊑ D* si et seulement si *C ⊓ ¬D ⊑ ⊥*, et aussi si et seulement si *¬C ⊔ D ≡ ⊤*.",
          ],
          preuve:
            "*C ⊑ D* signifie que, dans toute interprétation, *Cᴵ ⊆ Dᴵ*, c'est-à-dire *Cᴵ ∩ (Δ ∖ Dᴵ) = ∅*, soit *(C ⊓ ¬D)ᴵ = ∅*. Cela vaut pour toute *I* si et seulement si *C ⊓ ¬D* n'a de modèle dans aucune. Les autres équivalences sont des réécritures du même genre : *(C ⊓ D)ᴵ = ∅* est la disjonction ; *Cᴵ ⊆ ∅* donne *Cᴵ = ∅* ; et *Cᴵ ⊆ Dᴵ* équivaut à *(¬C ⊔ D)ᴵ = Δ*.",
        },
        {
          b: "p",
          t: "Ce théorème est la clé algorithmique de toute la théorie : **une seule** procédure, un test de satisfiabilité, suffit à répondre aux quatre questions. C'est pourquoi le chapitre sur les tableaux ne décide que la satisfiabilité. Il explique aussi pourquoi la négation est précieuse : elle permet de transformer une question de **comparaison** (*C ⊑ D*) en une question d'**existence** (un individu qui est *C* sans être *D*).",
        },
        {
          b: "ex",
          titre: "subsomption par le contre-modèle",
          t: "Est-il vrai que *∃aEnfant.Médecin ⊓ ∃aEnfant.Musicien ⊑ ∃aEnfant.(Médecin ⊓ Musicien)* ? On cherche une interprétation où un individu a un enfant médecin et un enfant musicien, mais aucun enfant qui soit les deux : *x* avec deux enfants *y₁* (médecin) et *y₂* (musicien). Cette interprétation est un **contre-modèle** : la subsomption est fausse. Au contraire, la réciproque, *∃aEnfant.(Médecin ⊓ Musicien) ⊑ ∃aEnfant.Médecin ⊓ ∃aEnfant.Musicien*, est vraie : l'enfant qui est les deux sert de témoin aux deux restrictions.",
        },
        {
          b: "alc",
          modele: { domaine: ["x", "y1", "y2"], concepts: { Médecin: ["y1"], Musicien: ["y2"] }, roles: { aEnfant: [["x", "y1"], ["x", "y2"]] } },
          concepts: ["∃aEnfant.Médecin ⊓ ∃aEnfant.Musicien", "∃aEnfant.(Médecin ⊓ Musicien)"],
          titre: "Un contre-modèle de la subsomption",
          legende: "*x* est dans le premier concept mais pas dans le second : un contre-modèle suffit à réfuter une subsomption.",
        },
        {
          b: "p",
          t: "On a donc deux manières de **réfuter** : *C* satisfiable, par un modèle ; *C ⊑ D* fausse, par un contre-modèle. Pour **affirmer**, il faut une preuve qui parle de toutes les interprétations (ou, comme au chapitre « Le raisonnement par tableaux », une exploration exhaustive des modèles possibles).",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "lois",
      titre: "Les lois des constructeurs",
      blocs: [
        {
          b: "p",
          t: "Chaque loi se démontre en ouvrant la définition de l'extension. Voici celles qu'il faut savoir.",
        },
        {
          b: "thm",
          nom: "lois booléennes et dualité des quantificateurs",
          t: [
            "Quels que soient les concepts *C*, *D* et le rôle *R* :",
            "- double négation : *¬¬C ≡ C* ;\n- De Morgan : *¬(C ⊓ D) ≡ ¬C ⊔ ¬D* et *¬(C ⊔ D) ≡ ¬C ⊓ ¬D* ;\n- constantes : *¬⊤ ≡ ⊥*, *¬⊥ ≡ ⊤*, *C ⊓ ⊤ ≡ C*, *C ⊔ ⊥ ≡ C*, *C ⊓ ⊥ ≡ ⊥*, *C ⊔ ⊤ ≡ ⊤*, *C ⊓ ¬C ≡ ⊥*, *C ⊔ ¬C ≡ ⊤* ;\n- distributivité de ⊓ sur ⊔ et réciproquement ;\n- **dualité** : *¬∃R.C ≡ ∀R.¬C* et *¬∀R.C ≡ ∃R.¬C*.",
          ],
          preuve:
            "Les lois booléennes sont celles de l'algèbre des parties d'un ensemble *Δ*. Pour la dualité : *x ∈ (¬∃R.C)ᴵ* si et seulement si il n'existe pas de *y* avec *(x, y) ∈ Rᴵ* et *y ∈ Cᴵ*, c'est-à-dire si tout *y* tel que *(x, y) ∈ Rᴵ* n'est pas dans *Cᴵ*, soit *y ∈ (¬C)ᴵ* : on a *x ∈ (∀R.¬C)ᴵ*. La seconde dualité s'obtient en niant la première et en remplaçant *C* par *¬C*.",
        },
        {
          b: "thm",
          nom: "ce que ∃ et ∀ distribuent",
          t: [
            "- *∀R.(C ⊓ D) ≡ ∀R.C ⊓ ∀R.D* : le ∀ distribue sur ⊓ ;\n- *∃R.(C ⊔ D) ≡ ∃R.C ⊔ ∃R.D* : le ∃ distribue sur ⊔ ;\n- *∃R.(C ⊓ D) ⊑ ∃R.C ⊓ ∃R.D*, mais **pas** la réciproque ;\n- *∀R.C ⊔ ∀R.D ⊑ ∀R.(C ⊔ D)*, mais **pas** la réciproque ;\n- *∀R.⊤ ≡ ⊤* et *∃R.⊥ ≡ ⊥* ;\n- *∃R.C ⊓ ∀R.D ⊑ ∃R.(C ⊓ D)*.",
          ],
          preuve:
            "Les deux équivalences viennent de ce que « tous les successeurs sont dans C ∩ D » équivaut à « tous sont dans C et tous sont dans D », et de ce que « un successeur est dans C ∪ D » équivaut à « un est dans C ou un est dans D ». Les deux inclusions strictes sont réfutées par deux contre-modèles : un individu à deux successeurs dont l'un est *C* seulement et l'autre *D* seulement, pour *∃R.C ⊓ ∃R.D ⋢ ∃R.(C ⊓ D)* ; un individu à deux successeurs, l'un *C* seulement et l'autre *D* seulement, avec *C ⊔ D* vrai des deux, pour *∀R.(C ⊔ D) ⋢ ∀R.C ⊔ ∀R.D*. Enfin, si *x* a un successeur dans *C* et que tous ses successeurs sont dans *D*, ce successeur est dans *C ⊓ D*.",
        },
        {
          b: "piege",
          titre: "les mauvaises distributions",
          t: "On est tenté d'écrire *∃R.C ⊓ ∃R.D ≡ ∃R.(C ⊓ D)* et *∀R.(C ⊔ D) ≡ ∀R.C ⊔ ∀R.D* par analogie avec les règles du premier ordre. Les deux sont **fausses**. Pour la première, un individu peut avoir **deux** enfants, l'un médecin, l'autre musicien, sans que personne ne soit les deux. Pour la seconde, tous ses enfants peuvent être médecins ou musiciens sans que les enfants soient tous médecins ni tous musiciens. La règle qui retient la situation est celle-ci : *∃ distribue sur ⊔, ∀ distribue sur ⊓* ; dans les deux autres cas, une seule inclusion subsiste.",
        },
        {
          b: "thm",
          nom: "∀ et ∃ ne sont pas comparables",
          t: "*∀R.C ⋢ ∃R.C* : sur un individu sans successeur, *∀R.C* est vrai et *∃R.C* faux. En revanche *∀R.C ⊓ ∃R.⊤ ⊑ ∃R.C* : si l'individu a un successeur et qu'ils sont tous dans *C*, l'un d'eux sert de témoin. Et par contraposition, *∃R.C ⊑ ∃R.⊤*.",
        },
        {
          b: "p",
          t: "Ces lois ne sont pas des curiosités : elles servent à la **normalisation**. Pour tester un concept, on commence toujours par mettre les négations au plus près des concepts atomiques.",
        },
        {
          b: "def",
          titre: "forme normale négative (nnf)",
          t: [
            "Un concept est en **forme normale négative** si la négation n'y porte que sur des concepts atomiques. Tout concept est équivalent à un concept en nnf, obtenu en appliquant jusqu'à saturation les remplacements",
            "*¬¬C ⟶ C* ; *¬(C ⊓ D) ⟶ ¬C ⊔ ¬D* ; *¬(C ⊔ D) ⟶ ¬C ⊓ ¬D* ; *¬∃R.C ⟶ ∀R.¬C* ; *¬∀R.C ⟶ ∃R.¬C* ; *¬⊤ ⟶ ⊥* ; *¬⊥ ⟶ ⊤*.",
            "La nnf d'un concept a la **même profondeur de rôles** et une taille au plus **double** de celle du concept de départ ; on peut même la calculer en un seul passage, en portant avec soi un drapeau « on est sous un nombre impair de négations ».",
          ],
        },
        {
          b: "ex",
          titre: "calculer une nnf",
          t: "*¬(∀r.(A ⊔ ¬B) ⊓ ∃s.¬⊤)* : on pousse la négation sur le ⊓ (De Morgan) : *¬∀r.(A ⊔ ¬B) ⊔ ¬∃s.¬⊤*. Puis *¬∀r.(A ⊔ ¬B) ⟶ ∃r.¬(A ⊔ ¬B) ⟶ ∃r.(¬A ⊓ ¬¬B) ⟶ ∃r.(¬A ⊓ B)*, et *¬∃s.¬⊤ ⟶ ∀s.¬¬⊤ ⟶ ∀s.⊤*. La forme normale est *∃r.(¬A ⊓ B) ⊔ ∀s.⊤*, que l'on peut simplifier en *∃r.(¬A ⊓ B) ⊔ ⊤*, c'est-à-dire ⊤.",
        },
        {
          b: "rem",
          titre: "La forme normale négative avec les cardinalités",
          t: "Avec les restrictions de cardinalité, on pousse aussi la négation à l'intérieur : *¬(≤n R) ≡ ≥(n+1) R* (« pas au plus *n* » veut dire « au moins *n*+1 ») ; *¬(≥n R) ≡ ≤(n−1) R* pour *n ≥ 1* (« pas au moins *n* » veut dire « au plus *n*−1 ») ; et *¬(≥0 R) ≡ ⊥*, puisque tout individu a au moins zéro successeur. Exemple : *¬(≤2 parentDe) ≡ ≥3 parentDe*.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "bisimulation",
      titre: "Ce que les concepts ne distinguent pas : la bisimulation",
      blocs: [
        {
          b: "p",
          t: "Un concept d'ALC ne regarde un individu qu'à travers ses propriétés et ses successeurs : il ne **compte** pas ses successeurs, ne retient pas leur identité, ne voit pas ses prédécesseurs. Cette cécité se formule avec la **bisimulation**, déjà étudiée pour les formules modales (voir le chapitre « Correction, complétude, décidabilité » de la logique modale). Comme ALC est la logique K multimodale (section suivante), son invariance se lit mot pour mot : si deux individus sont reliés par une relation qui conserve les concepts atomiques et qui se propage dans les deux sens le long de chaque rôle (« aller » et « retour »), aucun concept d'ALC ne les distingue. La récurrence sur le concept est celle du cas modal, avec ∃R.C pour ◇ᵣ.",
        },
        {
          b: "p",
          t: "Voici la conséquence la plus utile. Dans le premier modèle, *x* a **un** successeur dans *A* ; dans le second, *x₂* en a **deux**. La relation qui associe *x* à *x₂*, *y* à *y₁* et à *y₂* est une bisimulation : on ne voit pas la différence. Donc aucun concept d'ALC n'est vrai de *x* sans l'être de *x₂*.",
        },
        { b: "alc", modele: unSeul, concepts: ["∃r.A", "∀r.A"], titre: "Un successeur dans A" },
        { b: "alc", modele: deux, concepts: ["∃r.A", "∀r.A"], titre: "Deux successeurs dans A", legende: "*x* (à gauche) et *x2* (ici) satisfont exactement les mêmes concepts d'ALC." },
        {
          b: "thm",
          nom: "ALC ne compte pas",
          t: "Il n'existe aucun concept d'ALC qui soit vrai exactement des individus qui ont **exactement un** *R*-successeur dans *A* (ni « au moins deux », ni « au plus un »).",
          preuve:
            "Si *C* était un tel concept, il serait vrai de *x* (un successeur) et faux de *x₂* (deux). Mais *x* et *x₂* sont bisimilaires, donc ils satisfont les mêmes concepts d'ALC : contradiction. On en déduit qu'il faut un constructeur nouveau (les cardinalités, lettre N ou Q) pour compter.",
        },
        {
          b: "thm",
          nom: "propriété du modèle arborescent et du modèle fini",
          t: "Tout concept satisfiable d'ALC a un modèle qui est un **arbre** (fini et dont la profondeur est au plus la profondeur de rôles du concept), et en particulier un modèle fini.",
          preuve:
            "On **déplie** un modèle à partir d'un individu qui satisfait *C* (le dépliage est bisimilaire à l'original, comme pour K). Un concept de profondeur de rôles *n* ne regarde que les *n* premiers étages : on coupe l'arbre à cette profondeur. À chaque nœud, un successeur par témoin de ∃ suffit, donc le nombre de successeurs utiles est fini. Cette propriété sera exploitée par les tableaux.",
        },
        {
          b: "rem",
          titre: "ALCN est strictement plus expressif qu'ALC",
          t: "Le théorème « ALC ne compte pas » en est la conséquence : la restriction *≥2 R* n'est équivalente à aucun concept d'ALC. Preuve par bisimulation : dans une première interprétation, un individu *a* a **exactement un** *R*-successeur *b* ; dans une seconde, *a'* a **deux** *R*-successeurs *b₁* et *b₂* qui satisfont les mêmes concepts atomiques que *b*. La relation qui associe *a* à *a'* et *b* à *b₁* et à *b₂* est une bisimulation ; or les concepts d'ALC ne distinguent pas deux individus bisimilaires, alors que *a'* satisfait *≥2 R* et *a* non. ALCN (donc ALCQ) contient strictement ALC.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "fo",
      titre: "ALC dans le premier ordre",
      blocs: [
        {
          b: "p",
          t: "Chaque concept se lit comme une formule du premier ordre à **une variable libre**. Les concepts atomiques deviennent des prédicats à une place, les rôles des prédicats à deux places, les quantificateurs de rôle des quantificateurs relativisés.",
        },
        {
          b: "def",
          titre: "la traduction standard",
          t: [
            "À un concept *C* et à une variable *x*, on associe une formule *Φ(C, x)* :",
            "- *Φ(A, x) = A(x)* ; *Φ(⊤, x) = ⊤* ; *Φ(⊥, x) = ⊥* ;\n- *Φ(¬C, x) = ¬Φ(C, x)* ;\n- *Φ(C ⊓ D, x) = Φ(C, x) ∧ Φ(D, x)* et *Φ(C ⊔ D, x) = Φ(C, x) ∨ Φ(D, x)* ;\n- *Φ(∃R.C, x) = ∃y (R(x, y) ∧ Φ(C, y))* ;\n- *Φ(∀R.C, x) = ∀y (R(x, y) → Φ(C, y))*, avec *y* une variable différente de *x*.",
          ],
        },
        {
          b: "formule",
          f: "∃y(R(x, y) ∧ Médecin(y))",
          l: "po",
          legende: "La traduction de *∃aEnfant.Médecin* (*R* pour *aEnfant*), qui a *x* libre. Les prédicats s'écrivent ici en majuscule.",
        },
        {
          b: "formule",
          f: "∀y(R(x, y) → Musicien(y))",
          l: "po",
          legende: "La traduction de *∀aEnfant.Musicien*. On retrouve la forme classique : ∃ avec ∧, ∀ avec →.",
        },
        {
          b: "thm",
          nom: "adéquation de la traduction",
          t: "Pour toute interprétation *I* (vue comme une structure du premier ordre de même domaine), tout concept *C* et tout *d ∈ Δ* : *d ∈ Cᴵ* si et seulement si *I ⊨ Φ(C, x)* quand *x* est assignée à *d*. En conséquence, *C* est satisfiable si et seulement si *∃x Φ(C, x)* l'est, et *C ⊑ D* si et seulement si *∀x (Φ(C, x) → Φ(D, x))* est valide.",
          preuve:
            "Récurrence sur *C* : pour *∃R.C*, *d ∈ (∃R.C)ᴵ* signifie qu'il existe *e* avec *(d, e) ∈ Rᴵ* et *e ∈ Cᴵ* ; par hypothèse de récurrence, *e* satisfait *Φ(C, y)* ; c'est exactement la satisfaction de *∃y (R(x, y) ∧ Φ(C, y))* en *d*. Les autres cas sont aussi directs.",
        },
        {
          b: "ex",
          titre: "traduire un concept imbriqué",
          t: "Pour *C = ∃r.(A ⊓ ∀r.B)*, on obtient *∃y (r(x, y) ∧ (A(y) ∧ ∀x (r(y, x) → B(x))))* : on **réutilise la variable *x*** dans la portée de *y*. On ne crée pas de nouvelle variable à chaque quantificateur. C'est ce qui rend la traduction à deux variables.",
        },
        {
          b: "formule",
          f: "∃y(R(x, y) ∧ (A(y) ∧ ∀x(R(y, x) → B(x))))",
          l: "po",
          legende: "Deux variables, *x* et *y*, suffisent, quelle que soit la profondeur du concept.",
        },
        {
          b: "thm",
          nom: "ALC est dans le fragment à deux variables et dans le fragment gardé",
          t: "La traduction de tout concept d'ALC n'utilise que **deux variables** (la logique du premier ordre FO², sans symboles de fonction), et chaque quantificateur y est **gardé** par un atome de rôle : *∃y (R(x, y) ∧ …)* ou *∀y (R(x, y) → …)*.",
          preuve:
            "Chaque quantificateur est de la forme ∃y(R(x, y) ∧ ψ) ou ∀y(R(x, y) → ψ), où ψ n'a que y comme variable libre (et x ou y sont réutilisées pour les quantificateurs suivants). Les deux variables x et y suffisent à tous les niveaux.",
        },
        {
          b: "p",
          t: "C'est la raison première de la **décidabilité** des logiques de description. La logique du premier ordre complète est indécidable (Church, Turing, 1936). Mais deux fragments restent décidables : le fragment à **deux variables** FO² (Mortimer, 1975 ; sa satisfiabilité est NEXPTIME-complète, Grädel, Kolaitis et Vardi, 1997) et le **fragment gardé** (Andréka, van Benthem et Németi, 1998). ALC est dans les deux. Mais c'est une explication, pas un argument fin : la complexité d'ALC (PSPACE) est bien meilleure que celle de FO², et le but des logiques de description est de tenir cette frontière aussi près que possible de ce que l'on veut exprimer.",
        },
        {
          b: "piege",
          titre: "ALC n'est pas tout FO²",
          t: "FO² dit plus qu'ALC : on y exprime *∀x∀y (R(x, y) → R(y, x))* (rôle symétrique) ou *∀x R(x, x)* (rôle réflexif), qui ne sont pas des concepts. ALC se limite aux formules à **une** variable libre dont les quantificateurs sont gardés par un rôle. Les extensions de la logique de description rattrapent peu à peu ces propriétés (inverse, hiérarchie de rôles, auto-restriction).",
        },
        {
          b: "def",
          titre: "traduire les cardinalités en premier ordre",
          t: [
            "Les restrictions de cardinalité utilisent l'**égalité** et obligent à employer plus de variables que le fragment à deux variables d'ALC :",
            "*Φ(≥n R, x) = ∃y₁…∃yₙ (R(x, y₁) ∧ … ∧ R(x, yₙ) ∧ ⋀ᵢ<ⱼ ¬(yᵢ = yⱼ))* : il existe *n* successeurs deux à deux distincts.",
            "*Φ(≤n R, x) = ∀y₁…∀yₙ₊₁ ((R(x, y₁) ∧ … ∧ R(x, yₙ₊₁)) → ⋁ᵢ<ⱼ yᵢ = yⱼ)* : parmi *n*+1 successeurs, deux au moins coïncident.",
          ],
        },
        {
          b: "ex",
          titre: "Traduire Pers ⊓ ≤2 parentDe",
          t: "Pour *n* = 2 : *Φ(≤2 R, x) = ∀y₁∀y₂∀y₃ ((R(x, y₁) ∧ R(x, y₂) ∧ R(x, y₃)) → (y₁ = y₂ ∨ y₁ = y₃ ∨ y₂ = y₃))*. Donc *Pers ⊓ ≤2 parentDe* devient *Pers(x) ∧ ∀y₁∀y₂∀y₃ ((parentDe(x, y₁) ∧ parentDe(x, y₂) ∧ parentDe(x, y₃)) → (y₁ = y₂ ∨ y₁ = y₃ ∨ y₂ = y₃))*. Ces formules utilisent *n*+1 variables : on sort du fragment à deux variables, ce qui explique que les logiques avec cardinalités ne soient pas des fragments modaux simples.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "modale",
      titre: "ALC est une logique modale",
      blocs: [
        {
          b: "p",
          t: "Regarde de nouveau l'interprétation de tout à l'heure : des éléments, des flèches entre eux, des propriétés qui se vérifient sur chaque élément. C'est **exactement** un modèle de Kripke (voir le chapitre « La sémantique de Kripke » de la logique modale), avec plusieurs relations d'accessibilité, une par rôle. Cette observation est due à Klaus Schild (« A correspondence theory for terminological logics », IJCAI, 1991).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le vocabulaire", t: "Le domaine *Δ* devient l'ensemble des **mondes** *W* ; un rôle *R* devient une **relation d'accessibilité** *R* ; un concept atomique *A* devient une **variable propositionnelle** *p_A*." },
            { titre: "Les constructeurs", t: "⊓, ⊔, ¬ deviennent ∧, ∨, ¬ ; *∃R.C* devient **◇ᵣ C** (« il existe un monde R-accessible où C ») ; *∀R.C* devient **□ᵣ C** (« dans tous les mondes R-accessibles, C »)." },
            { titre: "Les quantificateurs", t: "Les opérateurs □ᵣ et ◇ᵣ sont indicés par le rôle : on obtient la logique modale **multimodale** Kₘ. Avec un seul rôle, c'est la logique K." },
            { titre: "Les tâches", t: "La satisfiabilité de *C* devient la satisfiabilité de *μ(C)* en un monde de Kₘ ; *C ⊑ D* devient la validité de *μ(C) → μ(D)* ; l'équivalence, la validité du biconditionnel." },
          ],
        },
        {
          b: "def",
          titre: "la traduction μ",
          t: "*μ(A) = p_A* ; *μ(⊤) = ⊤* ; *μ(⊥) = ⊥* ; *μ(¬C) = ¬μ(C)* ; *μ(C ⊓ D) = μ(C) ∧ μ(D)* ; *μ(C ⊔ D) = μ(C) ∨ μ(D)* ; *μ(∃R.C) = ◇ᵣ μ(C)* ; *μ(∀R.C) = □ᵣ μ(C)*. On vérifie par récurrence que, pour une interprétation *I* et le modèle de Kripke *M_I* associé, *d ∈ Cᴵ* si et seulement si *M_I, d ⊩ μ(C)*.",
        },
        {
          b: "p",
          t: "Voici le même objet de deux façons. À gauche, le modèle d'ALC ; à droite, le modèle de Kripke où *p* est le concept *A* et *q* le concept *B*. En un monde, *◇p* est vraie si et seulement si *∃r.A* l'est dans le modèle de gauche ; *□p* si et seulement si *∀r.A* l'est.",
        },
        { b: "alc", modele: monde, concepts: ["∃r.A", "∀r.A"], titre: "Le point de vue de la logique de description" },
        {
          b: "kripke",
          modele: kripkeMonde,
          formules: ["◇p", "□p", "◇◇q"],
          l: "modale",
          titre: "Le point de vue de la logique modale",
          legende: "Mêmes éléments, mêmes flèches : *p* est *A*, *q* est *B*. *◇p* est la traduction de *∃r.A*, *□p* celle de *∀r.A*, *◇◇q* celle de *∃r.∃r.B*.",
        },
        {
          b: "thm",
          nom: "ALC = K multimodale",
          t: "Il existe une traduction μ des concepts d'ALC dans les formules de Kₘ, et une traduction κ en sens inverse, telles que : *C* est satisfiable si et seulement si *μ(C)* est Kₘ-satisfiable ; *C ⊑ D* si et seulement si *μ(C) → μ(D)* est Kₘ-valide ; et réciproquement pour κ. Les deux langages ont exactement la **même expressivité**.",
          preuve:
            "μ est définie ci-dessus et préserve la vérité, grâce à la correspondance entre interprétations et modèles de Kripke. La traduction κ en sens inverse est définie de la même façon : *κ(p) = A_p* ; *κ(φ ∧ ψ) = κ(φ) ⊓ κ(ψ)* ; *κ(¬φ) = ¬κ(φ)* ; *κ(□ᵣ φ) = ∀R.κ(φ)* ; *κ(◇ᵣ φ) = ∃R.κ(φ)*. Les deux composées sont l'identité à équivalence près.",
        },
        {
          b: "p",
          t: "Cette identification a des conséquences considérables. Les **méthodes de preuve** (tableaux modaux de Hintikka et de Kripke, voir le chapitre « Les arbres modaux » de la logique modale) servent aux logiques de description, et inversement. La **complexité** de la satisfiabilité de K (PSPACE-complète, Ladner, 1977) s'applique à ALC. Et, plus généralement, tout ce qu'on sait de la décidabilité modale (propriété du modèle fini, filtration) se transporte : voir le chapitre « Correction, complétude, décidabilité » de la logique modale.",
        },
        {
          b: "piege",
          titre: "mondes et individus : même mot, deux usages",
          t: "Dans un modèle de Kripke, ce qui varie d'un monde à l'autre est la **valeur de vérité** des phrases ; dans une interprétation d'ALC, tout individu a des propriétés stables et c'est l'**ensemble des individus** qui varie d'un concept à l'autre. Cela revient au même mathématiquement, mais l'intuition diffère : en logique de description, on raisonne sur « ce qu'il y a dans un monde », en logique modale sur « comment les mondes se voient ». Les deux lectures sont équivalentes et on passe de l'une à l'autre sans perte.",
        },
        {
          b: "h",
          t: "Même structure, intuitions différentes",
        },
        {
          b: "cartes",
          items: [{"titre": "Description : objets et propriétés", "t": "Les éléments de *Δ* sont des **objets du monde** ; *a ∈ Aᴵ* se lit « *a* a la propriété *A* » ; les rôles sont des relations entre objets. Les atomes sont des propriétés d'objets."}, {"titre": "Modale : mondes et faits", "t": "Les éléments de *W* sont des **mondes possibles**, chacun étant une description complète du monde ; *w ∈ V(p)* se lit « *p* est vrai en *w* » ; les relations *Rᵢ* sont des relations d'accessibilité, **une par indice** *i*. Les atomes sont des faits (« il pleut »)."}, {"titre": "Les indices", "t": "En modal, un ensemble d'indices permet la **multimodalité** : les indices peuvent être des agents, des actions ou des systèmes normatifs, là où la logique de description n'a que des rôles."}],
        },
        {
          b: "def",
          titre: "propriétés modales et axiomes de rôles",
          t: [
            "Pour traduire d'autres logiques modales en logique de description, on exprime les propriétés de l'accessibilité par des axiomes de rôles : **réflexivité** (axiome T) par *Reflexive(R)* ou *⊤ ⊑ ∃R.Self* ; **transitivité** (4) par *R ∘ R ⊑ R* ; **symétrie** (B) par *R ⊑ R⁻¹* ; **sérialité** (D) par *⊤ ⊑ ∃R.⊤* ; **euclidianité** (5) par *R⁻¹ ∘ R ⊑ R*.",
            "Ainsi S4 se traduit avec un rôle transitif et réflexif ; S5, avec un rôle universel ou une relation d'équivalence.",
          ],
        },
        {
          b: "h",
          t: "Traduire une ABox : la logique hybride",
        },
        {
          b: "def",
          titre: "nominaux et opérateur @",
          t: [
            "Une ABox parle d'individus **nommés** (Alice, Bob), alors que la logique modale n'a pas de noms de mondes. On ajoute des **nominaux** : des atomes vrais en **un seul** monde (*a* est vrai exactement au monde nommé *a*), et un opérateur **@ₐ φ** : « *φ* est vrai au monde nommé *a* » (vrai partout ou nulle part, selon que *φ* est vrai en ce monde). La logique obtenue s'appelle **logique hybride**.",
            "Traduction d'une ABox *A* : *C(a)* devient *@ₐ μ(C)* et *R(a, b)* devient *@ₐ ◇ᵣ b* ; *μ(A)* est la conjonction de ces formules. *A* est satisfiable si et seulement si *μ(A)* n'a pas ⊥ pour conséquence ; elle l'est modulo une TBox *T* si et seulement si *μ(A) ∧ μ(T)* ne mène pas à ⊥, avec la conséquence **globale** pour *T*. Cette extension ne coûte rien en complexité.",
          ],
        },
        {
          b: "ex",
          titre: "Une petite ABox en logique hybride",
          t: "L'ABox *{Feminine(Anne), mereDe(Anne, Charles)}* donne *@_Anne Feminine ∧ @_Anne ◇_mereDe Charles*.",
        },
        {
          b: "rem",
          titre: "les TBox, au prochain chapitre",
          t: "Pour que la correspondance soit complète, il faut aussi traduire les axiomes d'une TBox (*C ⊑ D* **vrai partout**). En modal, c'est la **conséquence globale** (une prémisse vraie en tous les mondes du modèle), distincte de la conséquence locale : elle ne vérifie pas le théorème de déduction. On y revient au chapitre « TBox et ABox ». Les individus nommés demandent des **nominaux** et l'opérateur @ de la logique hybride.",
        },
        {
          b: "retenir",
          t: [
            "Une interprétation est un domaine non vide, avec une extension pour chaque concept atomique et un ensemble de couples pour chaque rôle ; les constructeurs se calculent clause par clause.",
            "Satisfiabilité, subsomption, équivalence et disjonction se ramènent toutes à la **satisfiabilité** (*C ⊑ D ⇔ C ⊓ ¬D insatisfiable*).",
            "Lois à connaître : De Morgan, dualité (*¬∃R.C ≡ ∀R.¬C*), ∀ distribue sur ⊓, ∃ sur ⊔ ; ni *∃R.C ⊓ ∃R.D ≡ ∃R.(C ⊓ D)*, ni *∀R.(C ⊔ D) ≡ ∀R.C ⊔ ∀R.D*.",
            "ALC ne distingue pas des éléments bisimilaires : il ne compte pas, et il a la propriété du modèle arborescent.",
            "ALC se traduit en premier ordre à **deux variables** (gardé) ; c'est ce qui explique sa décidabilité.",
            "ALC est la logique modale **K multimodale** : *∃R.* est ◇ᵣ, *∀R.* est □ᵣ (Schild, 1991).",
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "plusieurs-modeles",
      titre: "Plusieurs modèles pour un même concept",
      blocs: [
        {
          b: "p",
          t: "Un concept satisfiable a, en général, de nombreux modèles, de taille et de forme variées. Aucun n'est privilégié : il n'y a pas d'« hypothèse de nom unique » pour les éléments du domaine (deux individus nommés différemment peuvent désigner le même élément), ni de « clôture » (rien n'interdit au modèle d'avoir **plus** d'éléments qu'on en a mentionné). On y reviendra au chapitre « TBox et ABox », à propos de l'hypothèse du monde ouvert.",
        },
        {
          b: "p",
          t: "Pour *∀r.A* par exemple, ces deux interprétations sont des modèles : l'une est réduite à un élément qui boucle sur lui-même, dans *A* ; l'autre a deux éléments et **aucune** flèche (*∀r.A* est alors vrai de tout le monde, vacuement).",
        },
        { b: "alc", modele: boucle, concepts: ["∀r.A", "∃r.A"], titre: "Un modèle avec une boucle" },
        { b: "alc", modele: vide, concepts: ["∀r.A", "∃r.A"], titre: "Un modèle sans flèche", legende: "Un seul concept, *∀r.A*, deux modèles très différents : ni la boucle ni l'absence de flèche ne sont imposées." },
      ],
    },
  ],
  exercices: [
    /* ---- niveau 1 ---- */
    {
      id: "s01",
      niveau: 1,
      notions: ["interpretation"],
      type: "qcm",
      question: "Que doit être le domaine Δ d'une interprétation ?",
      options: [
        { t: "Un ensemble fini.", pourquoi: "Il peut être infini ; on sait seulement que tout concept satisfiable a un modèle fini." },
        { t: "Un ensemble non vide.", juste: true, pourquoi: "Un domaine vide n'est pas admis : sinon *⊤* n'aurait pas d'instance, et la satisfiabilité de ⊤ n'aurait pas de sens." },
        { t: "L'ensemble des individus nommés.", pourquoi: "Le domaine peut contenir des éléments sans nom." },
        { t: "L'ensemble des concepts atomiques.", pourquoi: "Ce sont les extensions des concepts qui sont des parties du domaine, pas le domaine lui-même." },
      ],
    },
    {
      id: "s02",
      niveau: 1,
      notions: ["extension"],
      type: "alc-extension",
      modele: monde,
      concept: "∃r.A",
      consigne: "Touche les éléments qui ont un r-successeur dans A.",
    },
    {
      id: "s03",
      niveau: 1,
      notions: ["extension"],
      type: "alc-extension",
      modele: monde,
      concept: "A ⊔ B",
      consigne: "Touche les éléments de A ou de B.",
    },
    {
      id: "s04",
      niveau: 1,
      notions: ["extension", "interpretation"],
      type: "alc-extension",
      modele: monde,
      concept: "¬A",
      consigne: "Touche les éléments qui ne sont pas dans A. Le complément est pris dans le domaine tout entier.",
    },
    {
      id: "s05",
      niveau: 1,
      notions: ["satisfiabilite"],
      type: "alc-sat",
      concept: "Médecin ⊓ ¬Femme",
      consigne: "Satisfiable ? Si oui, bâtis un modèle.",
    },
    {
      id: "s06",
      niveau: 1,
      notions: ["satisfiabilite"],
      type: "alc-sat",
      concept: "Médecin ⊓ ¬Médecin",
    },
    {
      id: "s07",
      niveau: 1,
      notions: ["subsomption"],
      type: "alc-subsomption",
      c: "Femme ⊓ Médecin",
      d: "Médecin",
    },
    {
      id: "s08",
      niveau: 1,
      notions: ["equivalence"],
      type: "vraifaux",
      affirmation: "*C ≡ D* signifie que *C ⊑ D* et *D ⊑ C*.",
      juste: true,
      pourquoi: "Deux concepts sont équivalents quand leurs extensions sont égales dans toute interprétation, soit une inclusion dans chaque sens.",
    },
    /* ---- niveau 2 ---- */
    {
      id: "s09",
      niveau: 2,
      notions: ["satisfiabilite"],
      type: "alc-sat",
      concept: "∃aEnfant.Médecin ⊓ ∀aEnfant.¬Médecin",
      consigne: "Un individu peut-il avoir un enfant médecin et n'avoir que des enfants non médecins ?",
    },
    {
      id: "s10",
      niveau: 2,
      notions: ["satisfiabilite", "monde-ouvert-concept"],
      type: "alc-sat",
      concept: "∀aEnfant.Médecin ⊓ ∀aEnfant.¬Médecin",
      consigne: "Satisfiable ? Pense à un individu qui n'a pas d'enfant.",
    },
    {
      id: "s11",
      niveau: 2,
      notions: ["satisfiabilite"],
      type: "alc-sat",
      concept: "∃aEnfant.⊥",
    },
    {
      id: "s12",
      niveau: 2,
      notions: ["subsomption"],
      type: "alc-subsomption",
      c: "∃aEnfant.(Médecin ⊓ Femme)",
      d: "∃aEnfant.Médecin",
    },
    {
      id: "s13",
      niveau: 2,
      notions: ["subsomption", "lois"],
      type: "alc-subsomption",
      c: "∀aEnfant.Médecin",
      d: "∃aEnfant.Médecin",
      consigne: "Tous les enfants sont médecins : y en a-t-il un qui l'est ? Cherche un contre-modèle.",
    },
    {
      id: "s14",
      niveau: 2,
      notions: ["equivalence", "lois"],
      type: "qcm",
      question: "Quel concept est équivalent à *¬∃aEnfant.Médecin* ?",
      options: [
        { t: "*∃aEnfant.¬Médecin*", pourquoi: "Elle dit qu'**un** enfant n'est pas médecin. Un autre peut l'être." },
        { t: "*∀aEnfant.¬Médecin*", juste: true, pourquoi: "C'est la dualité des quantificateurs : *¬∃R.C ≡ ∀R.¬C*." },
        { t: "*¬∀aEnfant.Médecin*", pourquoi: "Elle équivaut à *∃aEnfant.¬Médecin* : au moins un enfant n'est pas médecin, ce qui n'exclut pas qu'un autre le soit." },
        { t: "*∀aEnfant.Médecin*", pourquoi: "C'est le contraire de l'intention : tous médecins, et non aucun." },
      ],
    },
    {
      id: "s15",
      niveau: 2,
      notions: ["disjonction"],
      type: "qcm",
      question: "Lesquels de ces couples de concepts sont toujours disjoints (sans aucune hypothèse sur le monde) ?",
      plusieurs: true,
      options: [
        { t: "*Homme* et *Femme*", pourquoi: "Rien dans la logique seule ne l'impose : un modèle peut les rendre égaux. Il faudrait un axiome de TBox." },
        { t: "*∃r.A* et *∀r.¬A*", juste: true, pourquoi: "Si *x* a un successeur dans *A*, ce successeur ne peut pas être dans *¬A* : les deux concepts s'excluent." },
        { t: "*A ⊓ B* et *¬A*", juste: true, pourquoi: "Un élément de *A ⊓ B* est dans *A*, donc pas dans *¬A*." },
        { t: "*∀r.A* et *∀r.¬A*", pourquoi: "Tout élément sans successeur satisfait les deux : ils ne sont pas disjoints." },
      ],
    },
    {
      id: "s16",
      niveau: 2,
      notions: ["nnf"],
      type: "qcm",
      question: "Quelle est la forme normale négative de *¬∀r.(A ⊔ ¬B)* ?",
      options: [
        { t: "*∃r.(¬A ⊓ B)*", juste: true, pourquoi: "*¬∀r.C ⟶ ∃r.¬C*, puis De Morgan : *¬(A ⊔ ¬B) = ¬A ⊓ ¬¬B = ¬A ⊓ B*." },
        { t: "*∃r.(¬A ⊓ ¬B)*", pourquoi: "On a oublié que *¬¬B* se simplifie en *B*." },
        { t: "*∀r.(¬A ⊓ B)*", pourquoi: "La dualité change le quantificateur : ∀ devient ∃." },
        { t: "*∃r.(¬A ⊔ B)*", pourquoi: "De Morgan transforme ⊔ en ⊓ sous la négation." },
      ],
    },
    {
      id: "s17",
      niveau: 2,
      notions: ["reduction"],
      type: "qcm",
      question: "Comment ramener la question « *C ⊑ D* ? » à un test de satisfiabilité ?",
      options: [
        { t: "Tester la satisfiabilité de *C ⊔ D*.", pourquoi: "Ce concept est presque toujours satisfiable : il ne dit rien de la subsomption." },
        { t: "Tester l'insatisfiabilité de *C ⊓ ¬D*.", juste: true, pourquoi: "Un contre-modèle de *C ⊑ D* est un élément qui est *C* sans être *D*." },
        { t: "Tester la satisfiabilité de *¬C ⊓ D*.", pourquoi: "C'est la question inverse (D n'est pas inclus dans C)." },
        { t: "Tester la satisfiabilité de *C ⊓ D*.", pourquoi: "Ce test donne la non-disjonction, pas la subsomption." },
      ],
    },
    {
      id: "s18",
      niveau: 2,
      notions: ["interpretation"],
      type: "vraifaux",
      affirmation: "Dans une interprétation, un rôle est interprété par une partie du domaine.",
      juste: false,
      pourquoi: "Un rôle est interprété par une relation binaire, une partie de *Δ × Δ* ; un concept atomique, lui, par une partie de *Δ*.",
    },
    /* ---- niveau 3 ---- */
    {
      id: "c2-dl4",
      niveau: 2,
      notions: [
        "signes-sub"
      ],
      type: "qcm",
      question: "Quelle différence y a-t-il entre *C ⊑ D* et *Cᴵ ⊆ Dᴵ* ?",
      options: [
        {
          t: "*Cᴵ ⊆ Dᴵ* vaut dans **une** interprétation *I* ; *C ⊑ D* veut dire que l'inclusion vaut dans toutes les interprétations.",
          juste: true,
          pourquoi: "La subsomption quantifie sur toutes les interprétations (ou sur les modèles de la TBox) ; l'inclusion d'ensembles est un fait dans une interprétation."
        },
        {
          t: "Aucune : ce sont deux écritures du même énoncé.",
          pourquoi: "Un concept peut être inclus dans un autre dans une interprétation sans l'être dans les autres : ce serait alors *Cᴵ ⊆ Dᴵ* sans *C ⊑ D*."
        },
        {
          t: "*C ⊑ D* est l'implication matérielle entre *C* et *D*.",
          pourquoi: "*C* et *D* sont des concepts, non des phrases : l'implication matérielle ne s'applique pas."
        },
        {
          t: "*C ⊑ D* n'est vraie que si *C* et *D* sont des concepts atomiques.",
          pourquoi: "*C* et *D* peuvent être complexes : *Femme ⊓ Médecin ⊑ Médecin*."
        }
      ]
    },
    {
      id: "c2-dl5",
      niveau: 2,
      notions: [
        "signes-sub"
      ],
      type: "vraifaux",
      affirmation: "On peut écrire *Médecin → Personne* pour dire que tout médecin est une personne.",
      juste: false,
      pourquoi: "Le connecteur *→* relie des phrases. Entre deux concepts, il faut *Médecin ⊑ Personne*, qui se traduit en logique du premier ordre par *∀x(Médecin(x) → Personne(x))*."
    },
    {
      id: "dm1",
      niveau: 2,
      notions: ["nnf-card"],
      type: "qcm",
      question: "Que vaut *¬(≤2 parentDe)* en forme normale négative ?",
      options: [
        { t: "*≥3 parentDe*.", juste: true, pourquoi: "« Pas au plus 2 » veut dire « au moins 3 »." },
        { t: "*≤3 parentDe*.", pourquoi: "Ce serait « au plus 3 »." },
        { t: "*≥1 parentDe*.", pourquoi: "Ce serait « au moins 1 »." },
        { t: "*≥2 parentDe*.", pourquoi: "« Pas au plus 2 » exclut exactement 2." },
      ],
    },
    {
      id: "dm7",
      niveau: 2,
      notions: ["intuitions-modale"],
      type: "qcm",
      question: "En logique de description, que représentent les éléments du domaine *Δ* ?",
      options: [
        { t: "Des objets du monde.", juste: true, pourquoi: "En modal, ce sont des mondes possibles." },
        { t: "Des mondes possibles.", pourquoi: "C'est la lecture modale." },
        { t: "Des agents.", pourquoi: "Les agents sont des indices en modal." },
        { t: "Des formules.", pourquoi: "Ce sont des éléments, non des formules." },
      ],
    },
    {
      id: "s19",
      niveau: 3,
      notions: ["subsomption", "lois"],
      type: "alc-subsomption",
      c: "∃aEnfant.Médecin ⊓ ∃aEnfant.Musicien",
      d: "∃aEnfant.(Médecin ⊓ Musicien)",
      consigne: "Cherche un contre-modèle : un parent à deux enfants.",
    },
    {
      id: "s20",
      niveau: 3,
      notions: ["subsomption", "lois"],
      type: "alc-subsomption",
      c: "∀aEnfant.(Médecin ⊓ Femme)",
      d: "∀aEnfant.Médecin ⊓ ∀aEnfant.Femme",
    },
    {
      id: "s21",
      niveau: 3,
      notions: ["subsomption", "lois"],
      type: "alc-subsomption",
      c: "∀aEnfant.(Médecin ⊔ Musicien)",
      d: "∀aEnfant.Médecin ⊔ ∀aEnfant.Musicien",
      consigne: "La distributivité de ∀ sur ⊔ est-elle vraie ?",
    },
    {
      id: "s22",
      niveau: 3,
      notions: ["subsomption", "lois"],
      type: "alc-subsomption",
      c: "∃aEnfant.Médecin ⊓ ∀aEnfant.Femme",
      d: "∃aEnfant.(Médecin ⊓ Femme)",
    },
    {
      id: "s23",
      niveau: 3,
      notions: ["satisfiabilite"],
      type: "alc-sat",
      concept: "∃r.(A ⊓ B) ⊓ ∀r.¬B",
    },
    {
      id: "s24",
      niveau: 3,
      notions: ["satisfiabilite", "disjonction"],
      type: "alc-sat",
      concept: "∃r.A ⊓ ∃r.¬A",
      consigne: "Deux successeurs différents peuvent-ils respecter chacun une exigence ?",
    },
    {
      id: "s25",
      niveau: 3,
      notions: ["fo"],
      type: "qcm",
      question: "Quelle est la traduction standard en logique du premier ordre de *∀r.(A ⊔ B)* à la variable *x* ?",
      options: [
        { t: "*∀y (r(x, y) ∧ (A(y) ∨ B(y)))*", pourquoi: "Un ∀ se traduit avec une implication, pas une conjonction : cette formule dit que tout y est un r-successeur de x." },
        { t: "*∃y (r(x, y) ∧ (A(y) ∨ B(y)))*", pourquoi: "C'est la traduction de *∃r.(A ⊔ B)*." },
        { t: "*∀y (r(x, y) → (A(y) ∨ B(y)))*", juste: true, pourquoi: "Le quantificateur universel relativisé : tous les r-successeurs de x satisfont A ou B." },
        { t: "*∀y (r(x, y) → A(y)) ∨ ∀y (r(x, y) → B(y))*", pourquoi: "Cette formule traduit *∀r.A ⊔ ∀r.B*, strictement plus forte." },
      ],
    },
    {
      id: "s26",
      niveau: 3,
      notions: ["modale"],
      type: "qcm",
      question: "Quelle formule de K multimodale correspond à *∃r.(A ⊓ ∀s.B)* ?",
      options: [
        { t: "*◇ᵣ (p_A ∧ □ₛ p_B)*", juste: true, pourquoi: "∃r devient ◇ᵣ, ∀s devient □ₛ, ⊓ devient ∧, et les concepts atomiques deviennent des variables." },
        { t: "*□ᵣ (p_A ∧ ◇ₛ p_B)*", pourquoi: "Les opérateurs sont intervertis." },
        { t: "*◇ᵣ p_A ∧ □ₛ p_B*", pourquoi: "Les parenthèses sont perdues : *□ₛ p_B* parlerait du point de départ, pas du témoin." },
        { t: "*◇ₛ (p_A ∧ □ᵣ p_B)*", pourquoi: "Les rôles sont échangés." },
      ],
    },
    {
      id: "s27",
      niveau: 3,
      notions: ["modale", "reduction"],
      type: "vraifaux",
      affirmation: "Un concept *C* est satisfiable si et seulement si sa traduction modale *μ(C)* est vraie en au moins un monde d'un modèle de Kripke.",
      juste: true,
      pourquoi: "C'est le sens de la correspondance : les interprétations sont les modèles, un élément qui satisfait *C* est un monde qui satisfait *μ(C)*.",
    },
    {
      id: "s28",
      niveau: 3,
      notions: ["deux-variables"],
      type: "vraifaux",
      affirmation: "La traduction en premier ordre d'un concept de profondeur de rôles 5 demande cinq variables.",
      juste: false,
      pourquoi: "On réutilise deux variables en alternance : la traduction de ALC reste dans le fragment à deux variables, quelle que soit la profondeur.",
    },
    /* ---- niveau 4 ---- */
    {
      id: "dm2",
      niveau: 3,
      notions: ["nnf-card"],
      type: "vraifaux",
      affirmation: "*¬(≥0 R)* est équivalent à ⊥.",
      juste: true,
      pourquoi: "Tout individu a au moins zéro successeur : *≥0 R* est ⊤.",
    },
    {
      id: "dm3",
      niveau: 3,
      notions: ["alcn-alc"],
      type: "qcm",
      question: "Pourquoi *≥2 R* n'est-il pas exprimable en ALC ?",
      options: [
        { t: "Un individu à un successeur et un individu à deux successeurs identiques sont bisimilaires.", juste: true, pourquoi: "ALC ne distingue pas des individus bisimilaires." },
        { t: "Parce qu'ALC n'a pas de rôles.", pourquoi: "ALC a des rôles." },
        { t: "Parce que *≥2 R* est insatisfiable.", pourquoi: "Il est satisfiable." },
        { t: "Parce qu'ALC est indécidable.", pourquoi: "ALC est décidable." },
      ],
    },
    {
      id: "dm4",
      niveau: 3,
      notions: ["alcn-alc"],
      type: "vraifaux",
      affirmation: "ALCN est strictement plus expressif qu'ALC.",
      juste: true,
      pourquoi: "Les cardinalités ne s'expriment pas en ALC.",
    },
    {
      id: "dm5",
      niveau: 3,
      notions: ["trad-card"],
      type: "qcm",
      question: "Combien de variables faut-il pour traduire *≤2 R* en premier ordre ?",
      options: [
        { t: "Quatre : *x* et trois successeurs *y₁, y₂, y₃*.", juste: true, pourquoi: "Pour *≤n*, on compare *n*+1 successeurs." },
        { t: "Deux seulement.", pourquoi: "On sortirait alors du fragment à deux variables." },
        { t: "Deux, par réutilisation.", pourquoi: "Il faut comparer trois successeurs entre eux." },
        { t: "Une.", pourquoi: "Il y a au moins *x* et un successeur." },
      ],
    },
    {
      id: "dm8",
      niveau: 3,
      notions: ["intuitions-modale"],
      type: "vraifaux",
      affirmation: "En logique modale multimodale, les indices peuvent être des agents, des actions ou des systèmes normatifs.",
      juste: true,
      pourquoi: "Une relation d'accessibilité par indice.",
    },
    {
      id: "dm9",
      niveau: 3,
      notions: ["prop-roles"],
      type: "qcm",
      question: "Quel axiome de rôle exprime la transitivité de l'accessibilité (axiome 4) ?",
      options: [
        { t: "*R ∘ R ⊑ R*.", juste: true, pourquoi: "Le chemin en deux pas est inclus dans *R*." },
        { t: "*R ⊑ R⁻¹*.", pourquoi: "C'est la symétrie." },
        { t: "*⊤ ⊑ ∃R.⊤*.", pourquoi: "C'est la sérialité." },
        { t: "*⊤ ⊑ ∃R.Self*.", pourquoi: "C'est la réflexivité." },
      ],
    },
    {
      id: "dm11",
      niveau: 3,
      notions: ["hybride"],
      type: "qcm",
      question: "À quoi servent les nominaux de la logique hybride ?",
      options: [
        { t: "À nommer des mondes pour traduire les individus d'une ABox.", juste: true, pourquoi: "*a* est vrai au seul monde nommé *a*." },
        { t: "À remplacer les rôles.", pourquoi: "Les rôles restent les accessibilités." },
        { t: "À compter les successeurs.", pourquoi: "C'est le rôle des cardinalités." },
        { t: "À exprimer le temps.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "s29",
      niveau: 4,
      notions: ["bisimulation"],
      type: "qcm",
      question: "Pourquoi aucun concept d'ALC ne désigne exactement les individus qui ont un seul r-successeur ?",
      options: [
        { t: "Parce que ALC n'a pas de négation.", pourquoi: "ALC a la négation complète." },
        { t: "Parce qu'un individu à un successeur dans A et un autre à deux successeurs dans A sont bisimilaires, donc indiscernables pour ALC.", juste: true, pourquoi: "L'invariance par bisimulation interdit à un concept de faire la différence entre un et deux successeurs identiques." },
        { t: "Parce qu'ALC est indécidable.", pourquoi: "ALC est décidable, et PSPACE-complet sans TBox." },
        { t: "Parce que les rôles sont toujours fonctionnels.", pourquoi: "Un rôle peut relier un élément à plusieurs autres." },
      ],
    },
    {
      id: "s30",
      niveau: 4,
      notions: ["bisimulation", "monde-ouvert-concept"],
      type: "alc-extension",
      modele: deux,
      concept: "∃r.A ⊓ ∀r.A",
      consigne: "Touche les éléments de cet ensemble. Compare mentalement avec le modèle à un seul successeur : le résultat est le même.",
    },
    {
      id: "s31",
      niveau: 4,
      notions: ["nnf"],
      type: "vraifaux",
      affirmation: "La mise en forme normale négative ne change ni la profondeur de rôles du concept, ni ses modèles.",
      juste: true,
      pourquoi: "Chaque règle remplace un concept par un équivalent, et les quantificateurs gardent leur imbrication ; la profondeur est conservée.",
    },
    {
      id: "s32",
      niveau: 4,
      notions: ["subsomption", "lois", "reduction"],
      type: "alc-subsomption",
      c: "∀r.A ⊓ ∃r.⊤",
      d: "∃r.A",
      consigne: "Une subsomption qui n'est vraie que parce que le ∃r.⊤ force l'existence d'un successeur.",
    },
    {
      id: "s33",
      niveau: 4,
      notions: ["equivalence", "lois"],
      type: "alc-subsomption",
      c: "¬∀r.(A ⊔ B)",
      d: "∃r.(¬A ⊓ ¬B)",
      consigne: "Dualité et De Morgan : est-ce une subsomption valable ?",
    },
    {
      id: "s34",
      niveau: 4,
      notions: ["fo", "deux-variables"],
      type: "vraifaux",
      affirmation: "Tout énoncé de FO² est équivalent à un concept d'ALC (à une traduction près).",
      juste: false,
      pourquoi: "FO² exprime par exemple la symétrie *∀x∀y (R(x, y) → R(y, x))* ou la réflexivité *∀x R(x, x)*, qui ne sont pas des concepts d'ALC : une relation symétrique ou réflexive ne se voit pas à travers les concepts, qui sont invariants par bisimulation.",
    },
    /* ---- niveau 5 ---- */
    {
      id: "dm6",
      niveau: 4,
      notions: ["trad-card"],
      type: "vraifaux",
      affirmation: "La traduction de *≥n R* utilise l'égalité (des successeurs deux à deux distincts).",
      juste: true,
      pourquoi: "*⋀ ¬(yᵢ = yⱼ)* pour *i < j*.",
    },
    {
      id: "dm10",
      niveau: 4,
      notions: ["prop-roles"],
      type: "vraifaux",
      affirmation: "La sérialité (axiome D) se traduit par *⊤ ⊑ ∃R.⊤* : tout individu a un *R*-successeur.",
      juste: true,
      pourquoi: "Aucun individu n'est une impasse.",
    },
    {
      id: "dm12",
      niveau: 4,
      notions: ["hybride"],
      type: "vraifaux",
      affirmation: "*R(a, b)* se traduit par *@ₐ ◇ᵣ b*.",
      juste: true,
      pourquoi: "Au monde *a*, il existe un *R*-successeur qui est le monde *b*.",
    },
    {
      id: "s35",
      niveau: 5,
      notions: ["modale", "bisimulation"],
      type: "qcm",
      question: "Quelle conséquence tire-t-on de l'identification ALC = K multimodale ?",
      options: [
        { t: "Les tableaux modaux et la complexité PSPACE de K s'appliquent à ALC.", juste: true, pourquoi: "Les traductions μ et κ sont calculables en temps polynomial et préservent la satisfiabilité : la complexité et les méthodes passent d'un langage à l'autre." },
        { t: "ALC est aussi expressif que le premier ordre.", pourquoi: "ALC se traduit dans FO², mais il y est strictement contenu." },
        { t: "Tous les rôles d'ALC sont réflexifs et transitifs.", pourquoi: "K ne suppose aucune propriété de la relation d'accessibilité." },
        { t: "Le théorème de déduction vaut pour toute TBox.", pourquoi: "Pour la conséquence globale (celle des TBox), il ne vaut pas." },
      ],
    },
    {
      id: "s36",
      niveau: 5,
      notions: ["satisfiabilite", "equivalence", "lois"],
      type: "alc-sat",
      concept: "¬(∀r.(A ⊓ B) ⊔ ∃r.¬A) ⊓ ∃s.⊤",
      consigne: "Mets d'abord en forme normale négative. Le concept est-il satisfiable ?",
    },
  ],
};
