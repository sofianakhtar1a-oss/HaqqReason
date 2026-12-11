import type { Chapitre } from "../types";
import type { Modele } from "../types-arguments";

/* Les concepts s'écrivent en italique (voir le chapitre « concepts »). */

/** Le modèle que construit le tableau de ∃r.A ⊓ ∃r.B ⊓ ∀r.(¬A ⊔ ¬B). */
const deuxTemoins: Modele = {
  domaine: ["x0", "x1", "x2"],
  concepts: { A: ["x1"], B: ["x2"] },
  roles: { r: [["x0", "x1"], ["x0", "x2"]] },
};

/** Un cycle : le modèle fini d'un tableau bloqué (⊤ ⊑ ∃r.A). */
const cycle: Modele = { domaine: ["x0", "x1"], concepts: { A: ["x0", "x1"] }, roles: { r: [["x0", "x1"], ["x1", "x1"]] } };

const BRANCHE_A = ["Parent ≡ Personne ⊓ ∃aEnfant.Personne", "Mère ≡ Femme ⊓ ∃aEnfant.Personne", "Femme ⊑ Personne"];

export const tableaux: Chapitre = {
  id: "tableaux",
  titre: "Le raisonnement par tableaux",
  resume:
    "L'algorithme des tableaux pour ALC : forme normale négative, règles ⊓, ⊔, ∃, ∀, clash, complétion ; terminaison, correction, complétude ; TBox générale et blocage ; complexité (PSPACE, EXPTIME).",
  notions: [
    { id: "principe", nom: "Le principe : chercher un modèle en le construisant" },
    { id: "config-abox", nom: "Tableau par configurations d'ABox" },
    { id: "regles", nom: "Les quatre règles : ⊓, ⊔, ∃, ∀" },
    { id: "clash", nom: "Clash, branche fermée, tableau complet" },
    { id: "nondet", nom: "Le non-déterminisme de la règle ⊔ et le retour arrière" },
    { id: "subsomption-tab", nom: "Décider une subsomption ou une instance par tableau" },
    { id: "modele-tab", nom: "Lire un modèle dans un tableau ouvert" },
    { id: "terminaison", nom: "Terminaison : profondeur bornée, largeur bornée" },
    { id: "correction", nom: "Correction et complétude" },
    { id: "tbox-tab", nom: "Tableaux avec TBox acyclique et avec TBox générale" },
    { id: "blocage", nom: "Le blocage" },
    { id: "complexite", nom: "Complexité : PSPACE, EXPTIME" },
    { id: "etendre-tableau", nom: "Étendre le tableau (rôles réflexifs, transitifs, nominaux)" },
    { id: "liens-modaux", nom: "Les tableaux d'ALC sont les arbres de la logique modale" },
  ],
  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: "principe",
      titre: "Chercher un modèle en le construisant",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Sémantique et liens avec K et le premier ordre » a ramené toutes les questions à une seule : ce concept *C* est-il **satisfiable** ? Il y a une infinité d'interprétations possibles : on ne peut pas toutes les essayer. L'**algorithme des tableaux** (Schmidt-Schauß et Smolka, 1991 ; parent des tableaux sémantiques de Beth et de Hintikka, 1955) s'y prend autrement : il essaie de **construire** un modèle de *C*, par morceaux, en ne gardant que ce que *C* exige. S'il y arrive, *C* est satisfiable (et le modèle en est un témoin). Si **tous** les chemins de la construction butent sur une contradiction, c'est qu'aucun modèle n'existe.",
        },
        {
          b: "p",
          t: "L'idée est celle des arbres de la logique propositionnelle (voir le chapitre « La méthode des arbres » de la logique propositionnelle) et des arbres modaux (voir le chapitre « Les arbres modaux » de la logique modale), appliquée aux concepts. On part d'un individu *x₀* qui doit satisfaire *C*. On énonce ce que cela entraîne ; chaque quantificateur ∃ oblige à **créer un nouvel individu** ; chaque ⊔ oblige à **choisir** ; chaque ∀ **transmet** une exigence aux successeurs.",
        },
        {
          b: "def",
          titre: "préparation : la forme normale négative",
          t: "On commence par mettre *C* en **forme normale négative** (voir le chapitre « Sémantique et liens avec K et le premier ordre »), en développant les noms définis si la TBox est acyclique. Les négations ne portent plus que sur des atomes, donc les seules « contradictions » possibles sont de la forme *A* et *¬A* sur un même individu, ou *⊥*. Seuls restent à traiter les constructeurs ⊓, ⊔, ∃, ∀.",
        },
        {
          b: "def",
          titre: "les objets du tableau",
          t: [
            "Un **tableau** est un arbre fini dont les nœuds sont des **individus** *x₀*, *x₁*, … (la racine est *x₀*). Chaque nœud *x* porte une **étiquette** *L(x)*, un ensemble de concepts en forme normale négative (ceux que *x* doit satisfaire). Chaque arête est étiquetée par un rôle : une arête *x →ᵣ y* veut dire que *y* est un *R*-successeur de *x*.",
            "On commence avec le seul nœud *x₀* et *L(x₀) = { C }*.",
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "regles",
      titre: "Les règles",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Règle ⊓", t: "Si *(C ⊓ D) ∈ L(x)* et que *C* ou *D* manque, on ajoute **à la fois** *C* et *D* à *L(x)*. Un individu qui est *C ⊓ D* est *C* et est *D*. Règle **déterministe**." },
            { titre: "Règle ⊔", t: "Si *(C ⊔ D) ∈ L(x)* et que ni *C* ni *D* n'y est, on **branche** : une branche où l'on ajoute *C*, une où l'on ajoute *D*. Il suffit qu'**une** branche réussisse. Règle **non déterministe**." },
            { titre: "Règle ∃", t: "Si *(∃R.C) ∈ L(x)* et que *x* n'a aucun *R*-successeur *y* tel que *C ∈ L(y)*, on crée un **nouveau** nœud *y*, avec *x →ᵣ y* et *L(y) = { C }*. Règle **génératrice**." },
            { titre: "Règle ∀", t: "Si *(∀R.C) ∈ L(x)* et que *x →ᵣ y*, avec *C ∉ L(y)*, on ajoute *C* à *L(y)*. Règle qui **transmet** une exigence aux successeurs, déjà créés ou à venir." },
          ],
        },
        {
          b: "def",
          titre: "clash et complétion",
          t: [
            "Une branche contient un **clash** (une contradiction) s'il existe un nœud *x* tel que *⊥ ∈ L(x)*, ou que *A ∈ L(x)* et *¬A ∈ L(x)* pour un atome *A*. Elle est alors **fermée** : on ne cherche pas à la poursuivre.",
            "Une branche est **complète** quand aucune règle ne s'applique plus. Un tableau est **ouvert** s'il a une branche complète sans clash ; il est **fermé** si toutes ses branches contiennent un clash.",
          ],
        },
        {
          b: "thm",
          nom: "le critère de décision",
          t: "Le concept *C* (en forme normale négative) est satisfiable si et seulement si son tableau a une branche **complète sans clash**.",
        },
        {
          b: "p",
          t: "L'ordre d'application n'a pas d'incidence sur la réponse, mais il en a sur l'efficacité : on applique en pratique d'abord les règles qui ne créent rien (⊓ et ∀), ensuite ⊔, enfin ∃, pour détecter les clashs avant de créer des nœuds. C'est ce que fait le moteur de ce cours.",
        },
        {
          b: "ex",
          titre: "un tableau qui se ferme : ∃r.A ⊓ ∀r.¬A",
          t: [
            "1. *x₀* : *∃r.A ⊓ ∀r.¬A* ; règle ⊓ : *x₀* reçoit *∃r.A* et *∀r.¬A*.",
            "2. Règle ∃ sur *∃r.A* : on crée *x₁*, avec *x₀ →ᵣ x₁* et *L(x₁) = { A }*.",
            "3. Règle ∀ sur *∀r.¬A* : puisque *x₀ →ᵣ x₁*, on ajoute *¬A* à *L(x₁)*.",
            "4. **Clash** en *x₁* : *A* et *¬A*. Il n'y a pas de ⊔, donc pas d'autre branche : le tableau est fermé. *∃r.A ⊓ ∀r.¬A* est **insatisfiable**.",
          ],
        },
        {
          b: "p",
          t: "La même chose, vue par les arbres de la logique modale : *∃r.A ⊓ ∀r.¬A* se traduit en *◇p ∧ □¬p*, et l'arbre modal de cette formule se ferme exactement de la même façon (l'étiquette *w1* est le nœud *x₁*).",
        },
        {
          b: "ex",
          titre: "un tableau qui reste ouvert : ∃r.A ⊓ ∃r.B ⊓ ∀r.(¬A ⊔ ¬B)",
          t: [
            "1. Règle ⊓ : *x₀* reçoit *∃r.A*, *∃r.B* et *∀r.(¬A ⊔ ¬B)*.",
            "2. Règle ∃ sur *∃r.A* : on crée *x₁* avec *L(x₁) = { A }*.",
            "3. Règle ∃ sur *∃r.B* : *x₁* n'a pas *B* ; on crée *x₂* avec *L(x₂) = { B }*.",
            "4. Règle ∀ sur *∀r.(¬A ⊔ ¬B)* : on ajoute *¬A ⊔ ¬B* à *x₁* et à *x₂*.",
            "5. Règle ⊔ en *x₁* : branche *¬A* (clash avec *A*), puis branche *¬B* : ouverte. Règle ⊔ en *x₂* : branche *¬A* ouverte. La branche est complète et sans clash.",
            "Le concept est **satisfiable**, et le modèle se lit sur le tableau : trois individus, *x₁* dans *A* sans être dans *B*, *x₂* dans *B* sans être dans *A*.",
          ],
        },
        { b: "alc", modele: deuxTemoins, concepts: ["∃r.A ⊓ ∃r.B ⊓ ∀r.(¬A ⊔ ¬B)"], titre: "Le modèle lu dans le tableau ouvert", legende: "La racine *x0* satisfait le concept : elle a un successeur dans *A*, un dans *B*, et tous ses successeurs évitent l'un des deux." },
        {
          b: "kripke",
          modele: { mondes: ["w1", "w2", "w3"], relations: { "": [["w1", "w2"], ["w1", "w3"]] }, valuation: { p: ["w2"], q: ["w3"] } },
          formules: ["◇p ∧ ◇q ∧ □(¬p ∨ ¬q)"],
          l: "modale",
          titre: "Le même modèle, en logique modale",
          legende: "La traduction du concept est ◇p ∧ ◇q ∧ □(¬p ∨ ¬q) ; le modèle de Kripke est celui que dessine l'arbre modal de cette formule : une racine et deux mondes accessibles.",
        },
        {
          b: "piege",
          titre: "un nœud par ∃, sauf s'il y a déjà un témoin",
          t: "La règle ∃ crée un nouveau nœud pour *∃R.C* **seulement** si aucun *R*-successeur n'a déjà *C*. Mais elle ne réutilise pas un successeur qui aurait été créé pour un *autre* ∃ : dans l'exemple ci-dessus, *∃r.A* et *∃r.B* produisent deux successeurs (*x₁* et *x₂*), parce que *x₁* n'a pas *B*. On ne **fusionne** jamais deux témoins (ce serait faire un choix, et risquer de manquer un modèle, ou d'en inventer une contrainte). C'est cela qui fait que *∃r.A ⊓ ∃r.B ⋢ ∃r.(A ⊓ B)*.",
        },
        {
          b: "p",
          t: "Voici encore le travail à faire sur une disjonction qui se résout par retour arrière : *(A ⊔ B) ⊓ (¬A ⊔ C) ⊓ (¬B ⊔ C) ⊓ ¬C*. L'individu est *A* ou *B* ; si *A*, alors par la deuxième disjonction *C* (puisque *¬A* contredirait *A*), qui contredit *¬C* ; si *B*, de même par la troisième. Les deux branches se ferment : *(A ⊔ B) ⊓ (¬A ⊔ C) ⊓ (¬B ⊔ C) ⊑ C*. C'est le raisonnement « par cas » de la logique propositionnelle, traité par l'arbre.",
        },
        {
          b: "def",
          titre: "version par configurations d'ABox",
          t: [
            "Le tableau se présente aussi sur des **ABox**. L'entrée est une ABox *A* en forme normale négative ; on maintient une **configuration** *S*, ensemble fini d'ABox (une par branche non encore explorée), initialement *{A}*. Une règle s'écrit *S, A[X] ⟶ S, A[Y₁] | … | A[Yₙ]* : si les assertions *X* figurent dans l'une des ABox *A* de *S*, on remplace *A* par *n* ABox, *A* étendue par *Y₁*, …, ou par *Yₙ*. La règle n'est applicable que si aucun *Yᵢ* n'est déjà inclus dans *A*.",
            "Une règle à **une** conclusion est déterministe ; celle de ⊔ a deux conclusions et ouvre des branches. C'est la même méthode que le tableau d'étiquettes *L(x)*, avec une autre façon de tenir les comptes.",
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "decider",
      titre: "Décider une subsomption, une instance",
      blocs: [
        {
          b: "p",
          t: "Pour *C ⊑ D*, on teste la satisfiabilité de *C ⊓ ¬D* (voir le chapitre « Sémantique et liens avec K et le premier ordre »). Si le tableau se ferme, la subsomption est vraie ; sinon, la branche ouverte **est** un contre-modèle.",
        },
        {
          b: "ex",
          titre: "∃r.(A ⊓ ∃s.B) ⊑ ∃r.∃s.B ?",
          t: [
            "On teste *∃r.(A ⊓ ∃s.B) ⊓ ¬∃r.∃s.B*, dont la forme normale est *∃r.(A ⊓ ∃s.B) ⊓ ∀r.∀s.¬B*.",
            "- Règle ∃ : *x₁* reçoit *A ⊓ ∃s.B*, donc *A* et *∃s.B* ; règle ∀ : *x₁* reçoit *∀s.¬B*.\n- Règle ∃ en *x₁* : on crée *x₂*, avec *x₁ →ₛ x₂* et *L(x₂) = { B }* ; règle ∀ : *x₂* reçoit *¬B*. **Clash** en *x₂*.",
            "Il n'y a aucun ⊔ : le tableau est fermé, la subsomption est **vraie**. À l'inverse, pour *∀r.A ⊔ ∀r.B ⊑ ∃r.A*, la négation *(∀r.A ⊔ ∀r.B) ⊓ ∀r.¬A* donne un tableau **ouvert** : la racine reste seule, sans successeur, et c'est un contre-modèle (la vérité vide du ∀).",
          ],
        },
        {
          b: "p",
          t: "Pour une **instance**, la méthode est la même sur une ABox : on part des individus nommés de l'ABox (avec leurs concepts et leurs rôles déjà posés), on ajoute *(¬C)(a)* et on applique les règles. Les règles ⊓, ⊔, ∃ et ∀ valent sur tous les individus, nommés ou créés. Si tout se ferme, *K ⊨ C(a)*. Les individus nommés ne sont jamais fusionnés (pas de règle d'identification, parce qu'on ne suppose ni l'égalité ni la différence).",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "preuve",
      titre: "Terminaison, correction, complétude",
      blocs: [
        {
          b: "thm",
          nom: "terminaison (sans TBox)",
          t: "Pour tout concept *C* en forme normale négative, l'application des règles termine. Plus précisément : (1) la profondeur de l'arbre est au plus la profondeur de rôles de *C* ; (2) l'étiquette de chaque nœud est formée de sous-concepts de *C* ; (3) chaque nœud a au plus autant de successeurs que *C* contient de sous-concepts de la forme *∃R.D*.",
          preuve:
            "Le nœud créé par la règle ∃ pour *∃R.D ∈ L(x)* reçoit *D*, un sous-concept de profondeur de rôles **strictement plus petite** que celle de *∃R.D* ; les règles ⊓, ⊔, ∀ n'ajoutent que des sous-concepts, sans augmenter la profondeur de rôles. Donc la profondeur de l'arbre est bornée par celle de *C*. Les étiquettes sont des ensembles de sous-concepts, en nombre fini ; chaque règle n'ajoute un concept que s'il manque ; chaque ∃ ne produit au plus qu'un nœud. Donc le travail à chaque nœud est fini et l'arbre est fini.",
        },
        {
          b: "thm",
          nom: "correction et complétude",
          t: "*C* est satisfiable si et seulement si le tableau de *C* a une branche complète sans clash. Plus précisément : (⇐ *adéquation*) une branche complète sans clash donne un modèle de *C* ; (⇒ *complétude*) si *C* a un modèle, on peut choisir à chaque ⊔ une branche qui reste sans clash.",
          preuve:
            "(⇐) Soit une branche complète sans clash. On définit *I* : domaine = les nœuds de la branche ; *Aᴵ = { x | A ∈ L(x) }* pour chaque atome *A* ; *Rᴵ = { (x, y) | x →ᵣ y }*. On montre par récurrence sur *D* que **si *D ∈ L(x)*, alors *x ∈ Dᴵ***. Atomes : par définition. Négations d'atomes : *¬A ∈ L(x)* entraîne *A ∉ L(x)* (pas de clash), donc *x ∉ Aᴵ*. ⊓ et ⊔ : la branche étant complète, *C* et *D* (ou l'un des deux) figurent dans *L(x)*. *∃R.D ∈ L(x)* : par la règle ∃, il existe un *R*-successeur *y* avec *D ∈ L(y)*, donc *y ∈ Dᴵ*. *∀R.D ∈ L(x)* : pour tout *R*-successeur *y*, la règle ∀ a mis *D* dans *L(y)*. Comme *C ∈ L(x₀)*, la racine est dans *Cᴵ*. (⇒) Soit *J* un modèle de *C*, avec *d₀ ∈ Cᴶ*. On construit le tableau en associant à chaque nœud *x* un élément *π(x)* de *Δᴶ*, de façon que *π(x) ∈ Dᴶ* pour tout *D ∈ L(x)*. Au départ *π(x₀) = d₀*. Pour la règle ⊔ : si *π(x) ∈ (C ⊔ D)ᴶ*, il est dans *Cᴶ* ou dans *Dᴶ* ; on prend la branche correspondante. Pour la règle ∃ : *π(x)* a un *R*-successeur *e ∈ Dᴶ* ; on pose *π(y) = e*. Les autres règles préservent l'invariant. Donc aucune branche suivie ne contient de clash (un élément n'est pas à la fois dans *Aᴶ* et dans son complémentaire).",
        },
        {
          b: "rem",
          titre: "ce que prouve le théorème",
          t: "Ce théorème fait trois choses à la fois. Il montre que l'algorithme est un **test de décision** (correct, complet, terminant). Il donne une **propriété du modèle arborescent** (le modèle construit est un arbre de profondeur bornée). Et il fait de la **recherche du témoin** un objet de preuve : dans le sens ⇐, le tableau ouvert n'est pas seulement un « oui » mais un modèle explicite.",
        },
        {
          b: "ex",
          titre: "taille d'un tableau",
          t: "Pour *∃r.A ⊓ ∃r.B ⊓ ∃s.C*, on obtient une racine et **trois** successeurs : quatre nœuds. Pour *∃r.∃r.∃r.A*, une chaîne de quatre nœuds, de profondeur 3 : égale à la profondeur de rôles du concept. En général, un tableau peut avoir un nombre de nœuds **exponentiel** en la taille du concept (chaque niveau a plusieurs successeurs), mais jamais une profondeur plus grande que celle-ci.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "tbox",
      titre: "Avec une TBox : le dépliage, puis le blocage",
      blocs: [
        {
          b: "def",
          titre: "TBox acyclique",
          t: "On **déplie** le concept (chapitre « TBox et ABox ») avant de lancer le tableau. En pratique, le raisonneur ne déplie un nom qu'au moment où le tableau l'atteint (dépliage paresseux), ce qui évite l'explosion dans de nombreux cas. La terminaison reste celle du cas sans TBox.",
        },
        {
          b: "ex",
          titre: "une classification par tableau",
          t: "Avec *Parent ≡ Personne ⊓ ∃aEnfant.Personne*, *Mère ≡ Femme ⊓ ∃aEnfant.Personne* et *Femme ⊑ Personne*, la question *Mère ⊑ Parent ?* devient *Mère ⊓ ¬Parent* après dépliage : *Femme′ ⊓ Personne ⊓ ∃aEnfant.Personne ⊓ (¬Personne ⊔ ∀aEnfant.¬Personne)*. La première branche contredit *Personne* ; la seconde contredit *∃aEnfant.Personne*. Le tableau est fermé : la subsomption est vraie. Si on retire l'inclusion *Femme ⊑ Personne*, *Mère* n'implique plus *Personne* et la subsomption **échoue** : le contre-modèle est une femme avec un enfant, qui n'est pas elle-même une personne.",
        },
        {
          b: "def",
          titre: "TBox générale",
          t: "Pour une TBox générale *T*, on **internalise** : on pose *C_T = ⊓ᵢ (¬Cᵢ ⊔ Dᵢ)*, en forme normale négative. On ajoute une **règle de la TBox** : *C_T* est ajouté à l'étiquette de **chaque** nœud (celui de la racine comme ceux qu'on crée ensuite). *C* est satisfiable par rapport à *T* si et seulement si le tableau de *C* avec cette règle est ouvert.",
        },
        {
          b: "piege",
          titre: "avec la TBox générale, la terminaison se perd",
          t: "Avec *⊤ ⊑ ∃r.A* (tout individu a un *r*-successeur dans *A*), la règle de la TBox donne à chaque nœud *∃r.A* ; la règle ∃ crée un successeur, qui reçoit à son tour *∃r.A*, qui crée un successeur, et ainsi de suite : **chaîne infinie**. La profondeur n'est plus bornée par celle de *C*, parce que *C_T* ajoute des quantificateurs à chaque niveau. L'algorithme ne termine plus : il faut le **bloquer**.",
        },
        {
          b: "def",
          titre: "le blocage",
          t: "Un nœud *y* est **bloqué** par un ancêtre *x* quand *L(y) ⊆ L(x)* : *x* contient déjà toutes les exigences de *y*. On cesse alors d'appliquer des règles génératrices (la règle ∃) au nœud *y*. Un tableau est **complet** quand toutes les règles non bloquées ont été appliquées. Le blocage apparaît dans les travaux de Baader et de Buchheit, Donini et Schaerf au début des années 1990.",
        },
        {
          b: "thm",
          nom: "terminaison et propriété du modèle fini avec TBox générale",
          t: "Avec le blocage, l'algorithme termine pour ALC et toute TBox générale. De plus, *C* est satisfiable par rapport à *T* si et seulement si il a un **modèle fini** de *T* : un tableau complet ouvert donne un modèle fini.",
          preuve:
            "Les étiquettes sont des sous-ensembles d'un ensemble fini *S* (les sous-concepts de *C* et de *C_T*, avec leurs négations), donc il n'y a que *2^|S|* étiquettes différentes. Une branche de longueur supérieure à *2^|S|* contiendrait deux nœuds d'étiquettes égales : le plus profond est bloqué. L'arbre est donc de profondeur au plus *2^|S|*. Modèle : on garde les nœuds non bloqués, et pour chaque nœud bloqué *y* par *x*, on redirige vers *x* l'arête qui menait à *y* (on **referme la boucle**). La vérification de *∃* et de *∀* se fait par récurrence : le nœud bloqué ne sert plus qu'à rappeler *x*, qui a toutes les exigences de *y*.",
        },
        {
          b: "p",
          t: "Regarde le résultat sur *⊤ ⊑ ∃r.A* : le tableau crée *x₁*, puis un successeur *x₂* de *x₁* qui reçoit les mêmes exigences et se trouve bloqué ; on referme la boucle sur *x₁*. Le modèle fini est un cycle.",
        },
        { b: "alc", modele: cycle, concepts: ["∃r.A"], titre: "Un modèle fini obtenu par blocage", legende: "Chaque individu a un *r*-successeur dans *A* : la chaîne infinie du tableau est repliée sur elle-même." },
        {
          b: "rem",
          titre: "le blocage selon la logique",
          t: "Pour ALC, il suffit de comparer les étiquettes de deux nœuds. Pour les extensions avec rôle inverse (*I*), il faut un blocage plus fin, **par paires** de nœuds (Horrocks et Sattler pour SHIQ, 1999-2001), parce qu'une exigence peut remonter vers le parent. Le moteur du cours traite les TBox acycliques (par dépliage) ; les TBox générales ne se testent qu'à la main.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "complexite",
      titre: "La complexité",
      blocs: [
        {
          b: "p",
          t: "Le tableau a une profondeur bornée par celle du concept, mais une largeur qui peut être exponentielle. Un parcours naïf stocke tout l'arbre, donc un espace exponentiel. L'idée de Schmidt-Schauß et Smolka est de ne **jamais garder plus d'une branche à la fois** : on explore l'arbre en profondeur, on teste chaque successeur séparément, et on le **jette** une fois traité (« technique des traces »). La mémoire est alors polynomiale.",
        },
        {
          b: "thm",
          nom: "complexité de la satisfiabilité d'un concept ALC",
          t: "- Sans TBox, et avec une TBox acyclique : **PSPACE-complet**.\n- Avec une TBox générale : **EXPTIME-complet**.\n- Pour l'ABox : la cohérence d'une base ALC (avec TBox générale) est EXPTIME-complète.",
          preuve:
            "PSPACE : l'exploration en profondeur d'abord ci-dessus utilise un espace polynomial, car la profondeur est bornée par la taille du concept et qu'on ne conserve, en chaque nœud, que l'étiquette courante et l'état de l'exploration de ses successeurs. La difficulté PSPACE vient de la correspondance avec K (Schild, 1991) et du résultat de Ladner (1977) pour K. EXPTIME : la borne inférieure vient de la logique dynamique propositionnelle PDL (Fischer et Ladner, 1979), grâce à une réduction de Schild ; la borne supérieure, d'un tableau à nombre exponentiel de nœuds avec blocage ou d'une élimination de types, par exemple De Giacomo et Lenzerini (1994) ou Pratt (1979) pour PDL. Voir aussi Baader, Calvanese, McGuinness, Nardi et Patel-Schneider, *The Description Logic Handbook*, chap. 2.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pourquoi la TBox coûte cher", t: "Chaque nœud doit vérifier *C_T*, qui lui-même contient des ∃ : même si la profondeur est bornée par *2^|S|*, il y a potentiellement un nombre **doublement** exponentiel de nœuds (largeur exponentielle sur profondeur exponentielle) ; le tableau naïf demande un temps doublement exponentiel. Un raisonneur EXPTIME demande une procédure plus subtile (un tableau où l'on réutilise les nœuds de même étiquette, ou l'élimination de types)." },
            { titre: "Dans la pratique", t: "Ces bornes sont des **pires cas**. Les raisonneurs (FaCT++, HermiT, Pellet, voir le chapitre suivant) classifient en quelques secondes des ontologies de centaines de milliers de concepts grâce à des optimisations : dépliage paresseux, **absorption** des GCI (on transforme *A ⊓ B ⊑ C* en une règle sur *A*, pour ne pas ajouter la disjonction à chaque nœud), retour en arrière intelligent (*backjumping*), mémorisation des étiquettes déjà testées (*caching*)." },
            { titre: "Un cas particulier", t: "En l'absence de ⊔, ¬ et ∀ (le langage EL, ⊤ ⊓ ∃R.C), la classification est **polynomiale** (Baader, Brandt et Lutz, 2005) : c'est pourquoi les très grandes ontologies médicales restent dans ce fragment (chapitre suivant)." },
          ],
        },
        {
          b: "piege",
          titre: "décidable ne veut pas dire facile",
          t: "Dire qu'ALC est « décidable » assure qu'il existe un programme qui s'arrête toujours ; il ne dit pas qu'il est rapide. PSPACE-complet veut dire que, sauf miracle de la théorie de la complexité, il n'y a pas d'algorithme polynomial. Mais la plupart des concepts rencontrés dans la pratique sont traités sans difficulté : le pire cas est atteint par des concepts conçus pour cela, comme les chaînes de disjonctions et de restrictions entrelacées.",
        },
        {
          b: "h",
          t: "Étendre l'algorithme",
        },
        {
          b: "liste",
          items: ["**Rôle réflexif** *R* : tout individu est son propre *R*-successeur ; on ajoute la règle « si *(∀R.C)(a)* est dans l'ABox, ajouter *C(a)* ».", "**Rôle transitif** *R* : la règle ∀ est étendue : si *(∀R.C)(a)* et *R(a, b)*, on ajoute *C(b)* et aussi *(∀R.C)(b)*, puisque les *R*-successeurs de *b* sont des *R*-successeurs de *a*.", "**Cardinalités qualifiées** : règles pour créer jusqu'à *n* successeurs distincts et pour **fusionner** (égalité) quand on dépasse la borne.", "**Indécidabilité** : combiner des cardinalités avec des rôles transitifs (non simples) rend la satisfiabilité indécidable ; c'est la raison de la restriction aux rôles simples dans SROIQ.", "**Nominaux** : le constructeur « un parmi » *{a₁, …, aₙ}* a pour extension *{a₁ᴵ, …, aₙᴵ}* ; par exemple *Pers ≡ {Alice, Bob, Charles}*.", "**Domaines concrets** : comparer à des entiers, par exemple *Adulte ≡ Pers ⊓ ∃ageDe.≥18*."],
        },
        {
          b: "retenir",
          t: [
            "Le **tableau** cherche un modèle en le construisant ; il part de *x₀* avec *C* en forme normale négative.",
            "Quatre règles : ⊓ (ajouter les deux), ⊔ (brancher), ∃ (créer un successeur, sauf s'il y a déjà un témoin), ∀ (transmettre aux successeurs).",
            "Un **clash** est *⊥* ou *A* et *¬A* sur un même nœud ; le tableau est fermé si toutes ses branches ont un clash. *C* est satisfiable si et seulement si une branche est complète sans clash.",
            "Terminaison sans TBox : profondeur ≤ profondeur de rôles de *C*. Correction et complétude : un tableau ouvert donne un modèle ; un modèle guide les choix.",
            "TBox acyclique : on déplie. TBox générale : on ajoute *C_T* à chaque nœud et on **bloque** un nœud dont l'étiquette est contenue dans celle d'un ancêtre ; le modèle fini replie les boucles.",
            "Complexité : PSPACE sans TBox ou avec TBox acyclique, EXPTIME avec TBox générale. Les tableaux d'ALC sont les arbres de la logique modale K.",
          ],
        },
      ],
    },
  ],
  exercices: [
    /* ---- niveau 1 ---- */
    {
      id: "r01",
      niveau: 1,
      notions: ["principe"],
      type: "qcm",
      question: "Que cherche l'algorithme des tableaux pour décider si un concept *C* est satisfiable ?",
      options: [
        { t: "Il essaie toutes les interprétations possibles.", pourquoi: "Il y en a une infinité : on ne peut pas toutes les essayer." },
        { t: "Il tente de construire un modèle de *C*, et conclut à l'insatisfiabilité si toutes les tentatives mènent à une contradiction.", juste: true, pourquoi: "C'est la recherche d'un témoin, guidée par ce que *C* exige." },
        { t: "Il calcule une table de vérité.", pourquoi: "Cette méthode n'existe qu'en logique propositionnelle." },
        { t: "Il cherche une preuve par déduction naturelle.", pourquoi: "Le tableau est une méthode de réfutation, pas une déduction naturelle." },
      ],
    },
    {
      id: "r02",
      niveau: 1,
      notions: ["clash"],
      type: "qcm",
      question: "Lequel de ces cas est un clash en un nœud *x* ?",
      options: [
        { t: "*A ∈ L(x)* et *B ∈ L(x)*", pourquoi: "Deux atomes distincts ne se contredisent pas." },
        { t: "*A ∈ L(x)* et *¬A ∈ L(x)*", juste: true, pourquoi: "Un individu ne peut pas être à la fois dans *A* et dans son complémentaire." },
        { t: "*A ∈ L(x)* et *¬A ∈ L(y)* pour deux nœuds *x ≠ y*", pourquoi: "Ce sont deux individus différents : aucune contradiction." },
        { t: "*⊤ ∈ L(x)*", pourquoi: "Tout individu est dans ⊤." },
      ],
    },
    {
      id: "r03",
      niveau: 1,
      notions: ["regles"],
      type: "vraifaux",
      affirmation: "La règle ⊓ est déterministe : elle n'ouvre aucune nouvelle branche.",
      juste: true,
      pourquoi: "Un individu qui est *C ⊓ D* est *C* et *D* : on ajoute les deux à son étiquette, sans choix à faire. C'est la règle ⊔ qui est non déterministe.",
    },
    {
      id: "r04",
      niveau: 1,
      notions: ["regles"],
      type: "qcm",
      question: "Que fait la règle ∃ sur *∃R.C ∈ L(x)* quand *x* n'a aucun *R*-successeur ?",
      options: [
        { t: "Elle ajoute *C* à *L(x)*.", pourquoi: "Le témoin est un autre individu que *x*." },
        { t: "Elle crée un nouveau nœud *y*, avec *x →ᵣ y* et *L(y) = { C }*.", juste: true, pourquoi: "La restriction existentielle exige un témoin : on le crée." },
        { t: "Elle ouvre deux branches.", pourquoi: "C'est la règle ⊔ qui branche." },
        { t: "Elle ferme la branche.", pourquoi: "Il n'y a pas de contradiction ici." },
      ],
    },
    {
      id: "r05",
      niveau: 1,
      notions: ["clash", "subsomption-tab"],
      type: "alc-sat",
      concept: "∃r.A ⊓ ∀r.¬A",
      consigne: "Déroule le tableau : y a-t-il un clash ?",
    },
    {
      id: "r06",
      niveau: 1,
      notions: ["modele-tab"],
      type: "alc-sat",
      concept: "∃r.(A ⊔ B) ⊓ ∀r.¬A",
      consigne: "Satisfiable ? Lis le modèle sur la branche ouverte : quelle branche du ⊔ reste ouverte ?",
    },
    {
      id: "r07",
      niveau: 1,
      notions: ["terminaison"],
      type: "nombre",
      question: "Combien d'individus (racine comprise) a le modèle construit par le tableau de *∃r.A ⊓ ∃r.B ⊓ ∃s.C* ?",
      reponse: 4,
      pourquoi: "La racine, plus un témoin pour chacun des trois ∃ : *∃r.A* donne un successeur, *∃r.B* un autre (le premier n'a pas *B*), *∃s.C* un troisième.",
    },
    /* ---- niveau 2 ---- */
    {
      id: "r08",
      niveau: 2,
      notions: ["nondet", "regles"],
      type: "alc-sat",
      concept: "(A ⊔ B) ⊓ ¬A",
      consigne: "Une branche se ferme, l'autre non. Satisfiable ?",
    },
    {
      id: "r09",
      niveau: 2,
      notions: ["nondet", "clash"],
      type: "alc-sat",
      concept: "(A ⊔ B) ⊓ (¬A ⊔ B) ⊓ (A ⊔ ¬B) ⊓ (¬A ⊔ ¬B)",
      consigne: "Toutes les branches se ferment-elles ?",
    },
    {
      id: "r10",
      niveau: 2,
      notions: ["regles", "clash"],
      type: "alc-sat",
      concept: "∃r.(∃s.A ⊓ ∀s.¬A)",
      consigne: "Le clash est à deux niveaux de la racine.",
    },
    {
      id: "r11",
      niveau: 2,
      notions: ["subsomption-tab"],
      type: "alc-subsomption",
      c: "∃r.(A ⊓ ∃r.B)",
      d: "∃r.A ⊓ ∃r.∃r.B",
    },
    {
      id: "r12",
      niveau: 2,
      notions: ["subsomption-tab", "modele-tab"],
      type: "alc-subsomption",
      c: "∃r.A ⊓ ∀r.(A ⊔ B)",
      d: "∃r.B",
      consigne: "Le tableau de la négation est ouvert : lis le contre-modèle.",
    },
    {
      id: "r13",
      niveau: 2,
      notions: ["terminaison"],
      type: "nombre",
      question: "Quelle est la profondeur (nombre d'arêtes du plus long chemin depuis la racine) du tableau de *∃r.∃r.∃r.A* ?",
      reponse: 3,
      pourquoi: "Chaque ∃ crée un successeur : trois niveaux sous la racine, soit la profondeur de rôles du concept.",
    },
    {
      id: "r14",
      niveau: 2,
      notions: ["regles"],
      type: "qcm",
      question: "Que fait la règle ∀ sur *∀R.C ∈ L(x)* et *x →ᵣ y* ?",
      options: [
        { t: "Elle ajoute *C* à *L(y)*.", juste: true, pourquoi: "Tous les *R*-successeurs de *x* doivent être *C* : l'exigence est transmise à *y*." },
        { t: "Elle crée un nouveau successeur de *x*.", pourquoi: "C'est la règle ∃. ∀ ne crée jamais de nœud." },
        { t: "Elle ajoute *C* à *L(x)*.", pourquoi: "*C* concerne les successeurs de *x*, pas *x* lui-même." },
        { t: "Elle ouvre une branche.", pourquoi: "∀ est déterministe." },
      ],
    },
    {
      id: "r15",
      niveau: 2,
      notions: ["principe"],
      type: "qcm",
      question: "Pourquoi met-on le concept en forme normale négative avant de lancer le tableau ?",
      options: [
        { t: "Pour que les négations ne portent que sur des atomes : les seuls clashs sont alors de la forme *A* et *¬A* (ou *⊥*).", juste: true, pourquoi: "Cela évite d'avoir des règles pour ¬(C ⊓ D), ¬∃R.C, etc." },
        { t: "Pour supprimer les quantificateurs.", pourquoi: "La forme normale négative les conserve (elle échange seulement ∃ et ∀ sous une négation)." },
        { t: "Pour que le tableau soit plus petit.", pourquoi: "L'effet sur la taille est sans importance." },
        { t: "Parce que le tableau ne marche que pour les concepts sans ⊔.", pourquoi: "Il traite ⊔ par branchement." },
      ],
    },
    /* ---- niveau 3 ---- */
    {
      id: "r16",
      niveau: 3,
      notions: ["subsomption-tab"],
      type: "alc-subsomption",
      c: "∃r.A ⊓ ∀r.∀r.B",
      d: "∃r.(A ⊓ ∀r.B)",
      consigne: "Les deux ∀ ne vont pas dans le même sens : lequel se transmet au successeur ?",
    },
    {
      id: "r17",
      niveau: 3,
      notions: ["subsomption-tab", "nondet"],
      type: "alc-sat",
      concept: "(∃r.A ⊔ ∃s.B) ⊓ ∀r.¬A ⊓ ∀s.¬B",
      consigne: "Une disjonction de deux ∃, chacun contredit par un ∀.",
    },
    {
      id: "r18",
      niveau: 3,
      notions: ["modele-tab", "regles"],
      type: "alc-sat",
      concept: "∀r.∃r.A ⊓ ∃r.⊤",
      consigne: "Le ∀ transmet un ∃ au témoin ; combien de niveaux le tableau aura-t-il ?",
    },
    {
      id: "r19",
      niveau: 3,
      notions: ["tbox-tab"],
      type: "alc-subsomption",
      c: "Mère",
      d: "Parent",
      tbox: BRANCHE_A,
    },
    {
      id: "r20",
      niveau: 3,
      notions: ["tbox-tab"],
      type: "alc-sat",
      concept: "Parent ⊓ ¬Mère",
      tbox: BRANCHE_A,
    },
    {
      id: "r21",
      niveau: 3,
      notions: ["correction"],
      type: "vraifaux",
      affirmation: "Si un modèle de *C* existe, on peut toujours suivre dans le tableau, à chaque ⊔, une branche qui évite le clash.",
      juste: true,
      pourquoi: "C'est la moitié « complétude » du théorème : on choisit à chaque disjonction la branche que le modèle satisfait, et on associe chaque nœud créé à un élément du modèle.",
    },
    {
      id: "r22",
      niveau: 3,
      notions: ["correction", "modele-tab"],
      type: "qcm",
      question: "Dans la preuve d'adéquation (une branche complète sans clash donne un modèle), que devient le domaine ?",
      options: [
        { t: "L'ensemble des nœuds de la branche.", juste: true, pourquoi: "*Aᴵ* est l'ensemble des nœuds qui ont *A* dans leur étiquette, et *Rᴵ* l'ensemble des arêtes étiquetées *R*." },
        { t: "L'ensemble des concepts de l'étiquette de la racine.", pourquoi: "Ce sont des concepts, pas des individus." },
        { t: "L'ensemble des clashs.", pourquoi: "La branche n'en contient aucun." },
        { t: "Toujours un domaine à un seul élément.", pourquoi: "Les ∃ créent plusieurs nœuds." },
      ],
    },
    {
      id: "r23",
      niveau: 3,
      notions: ["terminaison"],
      type: "qcm",
      question: "Pourquoi le tableau d'un concept sans TBox termine-t-il ?",
      options: [
        { t: "Parce que la profondeur de l'arbre est bornée par la profondeur de rôles du concept, et que chaque nœud a un nombre fini de successeurs.", juste: true, pourquoi: "Chaque nœud créé par ∃ reçoit un concept de profondeur de rôles strictement plus petite." },
        { t: "Parce qu'on s'arrête dès qu'on trouve un clash.", pourquoi: "Un tableau ouvert doit lui aussi terminer." },
        { t: "Parce que le domaine est fini.", pourquoi: "Le domaine est justement ce qu'on construit." },
        { t: "Parce que ⊔ est déterministe.", pourquoi: "⊔ est non déterministe." },
      ],
    },
    {
      id: "r24",
      niveau: 3,
      notions: ["liens-modaux"],
      type: "qcm",
      question: "Quelle formule modale (en K) a pour arbre l'analogue du tableau de *∃r.A ⊓ ∀r.¬A* ?",
      options: [
        { t: "*◇p ∧ □¬p*", juste: true, pourquoi: "∃r devient ◇, ∀r devient □, ¬A devient ¬p : on obtient un monde accessible qui doit satisfaire *p* et *¬p*." },
        { t: "*□p ∧ ◇¬p*", pourquoi: "Ce sont les quantificateurs inversés : c'est la traduction de *∀r.A ⊓ ∃r.¬A*, qui est aussi insatisfiable mais avec un autre arbre." },
        { t: "*◇p ∧ ◇¬p*", pourquoi: "Elle est satisfiable, avec deux mondes." },
        { t: "*□p ∧ □¬p*", pourquoi: "Elle est satisfiable : il suffit de n'avoir aucun monde accessible." },
      ],
    },
    /* ---- niveau 4 ---- */
    {
      id: "dt1",
      niveau: 3,
      notions: ["config-abox"],
      type: "qcm",
      question: "Dans la version « par configurations », que remplace une règle à deux conclusions (cas de ⊔) ?",
      options: [
        { t: "Une ABox de la configuration par deux ABox, chacune étendue d'une conclusion.", juste: true, pourquoi: "La règle ouvre deux branches." },
        { t: "Une ABox par une seule ABox.", pourquoi: "Ce serait une règle déterministe." },
        { t: "La configuration entière par une seule ABox.", pourquoi: "La configuration est un ensemble de branches." },
        { t: "Aucune ABox.", pourquoi: "Sinon la règle ne ferait rien." },
      ],
    },
    {
      id: "dt3",
      niveau: 3,
      notions: ["etendre-tableau"],
      type: "qcm",
      question: "Pour un rôle transitif *R*, que fait la règle ∀ étendue sur *(∀R.C)(a)* et *R(a, b)* ?",
      options: [
        { t: "Elle ajoute *C(b)* et aussi *(∀R.C)(b)*.", juste: true, pourquoi: "Les *R*-successeurs de *b* sont des *R*-successeurs de *a*." },
        { t: "Elle ajoute seulement *C(b)*.", pourquoi: "C'est la règle ordinaire, insuffisante pour un rôle transitif." },
        { t: "Elle supprime *R(a, b)*.", pourquoi: "Une règle de tableau ne supprime rien." },
        { t: "Elle crée un nouvel individu.", pourquoi: "C'est le rôle de la règle ∃." },
      ],
    },
    {
      id: "r25",
      niveau: 4,
      notions: ["blocage", "tbox-tab"],
      type: "qcm",
      question: "Pourquoi la TBox *{ ⊤ ⊑ ∃r.⊤ }* fait-elle perdre la terminaison du tableau sans blocage ?",
      options: [
        { t: "Parce que chaque nœud créé reçoit à son tour *∃r.⊤*, donc un successeur, et ainsi de suite sans fin.", juste: true, pourquoi: "La règle de la TBox ajoute *C_T* à tous les nœuds, y compris les nouveaux ; la profondeur n'est plus bornée." },
        { t: "Parce que ⊤ n'est pas un concept.", pourquoi: "⊤ est un concept de base." },
        { t: "Parce que la TBox est inconsistante.", pourquoi: "Elle est satisfiable (un cycle suffit)." },
        { t: "Parce que le rôle *r* est transitif.", pourquoi: "ALC ne connaît pas les rôles transitifs." },
      ],
    },
    {
      id: "r26",
      niveau: 4,
      notions: ["blocage"],
      type: "qcm",
      question: "Quand un nœud *y* est-il bloqué par un ancêtre *x* dans un tableau d'ALC avec TBox générale ?",
      options: [
        { t: "Quand *L(y) ⊆ L(x)* : *x* contient déjà toutes les exigences de *y*.", juste: true, pourquoi: "On n'a pas besoin de développer *y* : ce qu'on y trouverait est déjà dans *x*." },
        { t: "Quand *y* est une feuille.", pourquoi: "Être une feuille n'est pas une raison de blocage." },
        { t: "Quand *x* et *y* sont reliés par le rôle *r*.", pourquoi: "C'est le cas de tout successeur." },
        { t: "Quand *L(x) ⊆ L(y)*.", pourquoi: "C'est l'inverse : *y* doit être contenu dans l'ancêtre." },
      ],
    },
    {
      id: "r27",
      niveau: 4,
      notions: ["blocage", "modele-tab"],
      type: "vraifaux",
      affirmation: "Pour obtenir un modèle à partir d'un tableau où un nœud est bloqué par un ancêtre, on redirige vers l'ancêtre l'arête qui menait au nœud bloqué : le modèle contient alors une boucle.",
      juste: true,
      pourquoi: "C'est la construction de la preuve : le nœud bloqué ne se développe pas, il est identifié à son bloqueur.",
    },
    {
      id: "r28",
      niveau: 4,
      notions: ["complexite"],
      type: "qcm",
      question: "Quelle est la complexité de la satisfiabilité d'un concept d'ALC par rapport à une TBox générale ?",
      options: [
        { t: "PSPACE-complète", pourquoi: "C'est la complexité sans TBox ou avec TBox acyclique." },
        { t: "EXPTIME-complète", juste: true, pourquoi: "La borne inférieure vient de PDL (Schild, 1991) ; la borne supérieure, d'un tableau avec blocage ou d'une élimination de types." },
        { t: "NP-complète", pourquoi: "La seule partie booléenne est déjà NP-difficile, mais les quantificateurs font bien plus." },
        { t: "Indécidable", pourquoi: "ALC avec TBox générale est décidable." },
      ],
    },
    {
      id: "r29",
      niveau: 4,
      notions: ["complexite"],
      type: "vraifaux",
      affirmation: "La satisfiabilité d'un concept ALC sans TBox est PSPACE-complète, parce qu'on peut explorer l'arbre en profondeur sans jamais garder plus d'une branche.",
      juste: true,
      pourquoi: "La profondeur est polynomiale et on peut jeter chaque successeur une fois traité : l'espace est polynomial.",
    },
    {
      id: "r30",
      niveau: 4,
      notions: ["complexite", "blocage"],
      type: "vraifaux",
      affirmation: "Comme ALC est décidable, un raisonneur résout toujours la classification d'une grande ontologie en temps polynomial.",
      juste: false,
      pourquoi: "Décidable ne veut pas dire polynomial : le pire cas est PSPACE ou EXPTIME. Les raisonneurs réussissent en pratique grâce à des optimisations, et parce que les fragments plus simples (EL) sont polynomiaux.",
    },
    {
      id: "r31",
      niveau: 4,
      notions: ["subsomption-tab", "tbox-tab"],
      type: "alc-subsomption",
      c: "Père",
      d: "¬Mère",
      tbox: ["Femme ⊑ Personne", "Homme ⊑ Personne ⊓ ¬Femme", "Mère ≡ Femme ⊓ ∃aEnfant.Personne", "Père ≡ Homme ⊓ ∃aEnfant.Personne", "Parent ≡ Mère ⊔ Père", "GrandParent ≡ Parent ⊓ ∃aEnfant.Parent"],
    },
    {
      id: "dt2",
      niveau: 4,
      notions: ["config-abox"],
      type: "vraifaux",
      affirmation: "Une règle est applicable même si l'un de ses *Yᵢ* est déjà inclus dans l'ABox.",
      juste: false,
      pourquoi: "Elle n'est applicable que si aucun *Yᵢ* n'y est déjà inclus : sinon on ne ferait que redonner la même ABox.",
    },
    {
      id: "dt4",
      niveau: 4,
      notions: ["etendre-tableau"],
      type: "vraifaux",
      affirmation: "Combiner des cardinalités avec des rôles transitifs non simples rend la satisfiabilité indécidable.",
      juste: true,
      pourquoi: "D'où la restriction aux rôles simples dans SROIQ.",
    },
    {
      id: "r32",
      niveau: 5,
      notions: ["nondet", "correction"],
      type: "qcm",
      question: "Dans le tableau d'un concept qui contient plusieurs ⊔, pourquoi la réponse « insatisfiable » exige-t-elle d'explorer toutes les branches, alors que « satisfiable » s'établit avec une seule ?",
      options: [
        { t: "Parce qu'un modèle suffit à prouver la satisfiabilité (une branche ouverte), tandis que l'insatisfiabilité doit valoir quel que soit le choix à chaque ⊔.", juste: true, pourquoi: "C'est la dissymétrie d'un test d'existence : un témoin suffit, l'absence de témoin demande tout vérifier." },
        { t: "Parce que les branches ne sont pas indépendantes.", pourquoi: "Elles le sont : chaque branche est un choix distinct." },
        { t: "Parce que ⊔ est une règle générative.", pourquoi: "Elle ne crée aucun nœud : c'est ∃." },
        { t: "Parce qu'une branche fermée ferme toutes les autres.", pourquoi: "Chaque branche est indépendante des autres." },
      ],
    },
    {
      id: "r33",
      niveau: 5,
      notions: ["liens-modaux", "complexite"],
      type: "vraifaux",
      affirmation: "La satisfiabilité d'un concept ALC et celle de la formule modale correspondante en K ont la même complexité.",
      juste: true,
      pourquoi: "La traduction de Schild est calculable en temps polynomial dans les deux sens et préserve la satisfiabilité : les deux problèmes sont PSPACE-complets (Ladner, 1977).",
    },
  ],
};
