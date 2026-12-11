import type { Chapitre } from "../types";

/* Les concepts, axiomes et assertions s'écrivent en italique (voir le chapitre « concepts »). */

/** Une TBox de parenté, acyclique, utilisée dans plusieurs exercices. */
const PARENTE = [
  "Femme ⊑ Personne",
  "Homme ⊑ Personne ⊓ ¬Femme",
  "Mère ≡ Femme ⊓ ∃aEnfant.Personne",
  "Père ≡ Homme ⊓ ∃aEnfant.Personne",
  "Parent ≡ Mère ⊔ Père",
  "GrandParent ≡ Parent ⊓ ∃aEnfant.Parent",
];

/** Une chaîne dont le dépliage double de taille à chaque étage. */
const CHAINE = ["A0 ≡ ∃R.A1 ⊓ ∃S.A1", "A1 ≡ ∃R.A2 ⊓ ∃S.A2", "A2 ≡ ∃R.A3 ⊓ ∃S.A3", "A3 ≡ ∃R.A4 ⊓ ∃S.A4", "A4 ≡ B ⊔ ¬B"];

export const tbox: Chapitre = {
  id: "tbox",
  titre: "TBox et ABox",
  resume:
    "Une base de connaissances = une terminologie (TBox) et des faits (ABox) : définitions, inclusions, dépliage, cycles ; assertions ; cohérence, instance, classification ; monde ouvert contre monde clos.",
  notions: [
    { id: "kb", nom: "Base de connaissances : TBox et ABox" },
    { id: "contingent", nom: "TBox non contingente, ABox contingente" },
    { id: "definition", nom: "Définitions (≡) et inclusions primitives (⊑)" },
    { id: "acyclique", nom: "TBox acyclique : conditions" },
    { id: "depliage", nom: "Dépliage (expansion) d'un concept" },
    { id: "explosion", nom: "L'explosion du dépliage" },
    { id: "gci", nom: "TBox générale : inclusions générales de concepts" },
    { id: "internalisation", nom: "Internalisation : tout axiome devient ⊤ ⊑ …" },
    { id: "cycles", nom: "Cycles et sémantiques des définitions cycliques" },
    { id: "abox", nom: "ABox : assertions C(a) et R(a, b)" },
    { id: "nom-unique", nom: "L'hypothèse du nom unique" },
    { id: "monde-ouvert", nom: "Monde ouvert contre monde clos" },
    { id: "coherence", nom: "Cohérence d'une base et satisfiabilité par rapport à une TBox" },
    { id: "non-vacuite", nom: "Non-vacuité et non-redondance d'un concept" },
    { id: "instance", nom: "Vérification d'instance et recherche d'instances" },
    { id: "classification", nom: "Classification, taxonomie, réalisation" },
    { id: "signes-tbox", nom: "≡ de TBox, ≡ de concepts, ≡ des formules ; ⊨ des bases" },
  ],
  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: "kb",
      titre: "Deux sortes de connaissances",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici, un concept se jugeait seul. Mais une application ne manipule pas des concepts isolés : elle a un **vocabulaire** dont les mots sont reliés (« une mère est une femme qui a un enfant ») et elle a des **faits** sur des individus (« Alice est la mère de Bob »). Les logiques de description distinguent nettement les deux, héritage de KL-ONE.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La TBox (terminological box)", t: "Les connaissances **générales** sur les concepts : définitions, inclusions, disjonctions. C'est l'ontologie, ce qui est vrai de tout individu et ne change pas d'une situation à l'autre." },
            { titre: "L'ABox (assertional box)", t: "Les connaissances **particulières** sur des individus nommés : *Médecin(bob)*, *aEnfant(alice, bob)*. Elles changent avec la situation." },
            { titre: "La base de connaissances", t: "Le couple **K = (T, A)** formé d'une TBox et d'une ABox. Les raisonnements portent sur K tout entière." },
          ],
        },
        {
          b: "histoire",
          titre: "les mots TBox et ABox",
          t: "Ils viennent du système KRYPTON (Brachman, Fikes et Levesque, 1983), qui sépare explicitement la partie terminologique (T-box) de la partie assertionnelle (A-box), alors que KL-ONE les mêlait. Cette séparation est restée la structure de toutes les logiques de description et d'OWL (où l'on parle d'axiomes de classes et d'assertions d'individus).",
        },
        {
          b: "rem",
          titre: "Non contingent contre contingent",
          t: "La TBox contient des connaissances tenues pour **non contingentes** : vraies à tout instant et dans toute situation (« une mère est un parent », « un père est une personne ») ; on la compare aux **contraintes d'intégrité** d'une base de données. L'ABox contient des connaissances **contingentes** : vraies de certains individus à un instant donné, qui reste implicite (« Anne est la mère de Charles »). C'est la distinction du nécessaire et du contingent de la logique modale : les axiomes de la TBox sont vrais en **tout** monde (conséquence globale), les assertions de l'ABox en **un** monde.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "terminologie",
      titre: "La terminologie : définitions et inclusions",
      blocs: [
        {
          b: "def",
          titre: "axiomes terminologiques",
          t: [
            "Un **axiome terminologique** est de l'une des formes",
            "- *C ⊑ D* (**inclusion**) : tout *C* est un *D* ;\n- *C ≡ D* (**équivalence**) : *C* et *D* ont les mêmes instances.",
            "Une interprétation *I* **satisfait** *C ⊑ D* si *Cᴵ ⊆ Dᴵ*, et *C ≡ D* si *Cᴵ = Dᴵ*. C'est un **modèle** d'une TBox si elle satisfait tous ses axiomes. La différence avec la subsomption du chapitre précédent : *C ⊑ D* comme **axiome** est une hypothèse qu'on **impose** aux modèles ; comme **question** (*C ⊑ D ?*), c'est une propriété qu'on **vérifie** dans tous les modèles de la TBox.",
          ],
        },
        {
          b: "def",
          titre: "définition et inclusion primitive",
          t: [
            "Une **définition** associe à un **nom** *A* un concept : *A ≡ C*. On dit que *A* est un nom **défini** : il est un synonyme de *C*, qui donne les conditions nécessaires **et suffisantes**. *Mère ≡ Femme ⊓ ∃aEnfant.Personne*.",
            "Une **inclusion primitive** (ou définition partielle) *A ⊑ C* ne donne que des conditions **nécessaires** : tout *A* est un *C*, mais un *C* n'est pas forcément un *A*. *Femme ⊑ Personne*. On dit alors que *A* est **primitif**. Un concept atomique qui n'est défini nulle part est aussi primitif (il n'a pas de définition du tout).",
          ],
        },
        {
          b: "piege",
          titre: "nécessaire ou suffisant ?",
          t: "Avec *Mère ≡ Femme ⊓ ∃aEnfant.Personne*, une femme qui a un enfant **est** une mère : on peut le conclure. Avec la seule inclusion *Mère ⊑ Femme ⊓ ∃aEnfant.Personne*, on conclut seulement que toute mère est une femme avec enfant ; une femme qui a un enfant n'est pas forcément « mère » dans le modèle. Confondre les deux revient à confondre une condition nécessaire et une condition suffisante, et c'est la faute de modélisation la plus répandue.",
        },
        {
          b: "rem",
          titre: "le signe ≡ et le signe ⊨ dans ce chapitre",
          t: "Le signe *≡* est l'**équivalence logique** de deux formules dans les chapitres sur la logique propositionnelle, l'équivalence de deux **concepts** dans la sémantique de la logique de description, et ici un **axiome de définition** *A ≡ C* d'une TBox ; dans ces trois cas, il dit « mêmes valeurs », mais il porte sur des objets différents (formules, concepts, noms). Le signe *⊨* se lit « a pour conséquence » : *K ⊨ C(a)* signifie que *C(a)* est vraie dans **tout** modèle de la base *K*, comme *Γ ⊨ φ* en logique propositionnelle."
        },
        {
          b: "def",
          titre: "TBox acyclique",
          t: [
            "Une TBox est **acyclique** (on dit aussi *terminologie*) quand\n- chaque axiome a pour membre gauche un **nom** de concept (pas un concept complexe) ;\n- chaque nom est défini **au plus une fois** ;\n- il n'y a **pas de cycle** : un nom ne dépend pas de lui-même, directement ou par une chaîne de définitions (*A* utilise *B*, qui utilise *C*, qui utilise *A*).",
            "Dans une telle TBox, les noms sont rangés du plus simple (ceux dont la définition n'emploie que des primitifs) au plus dépendant.",
          ],
        },
        {
          b: "ex",
          titre: "une terminologie de la parenté",
          t: [
            "- *Femme ⊑ Personne*\n- *Homme ⊑ Personne ⊓ ¬Femme*\n- *Mère ≡ Femme ⊓ ∃aEnfant.Personne*\n- *Père ≡ Homme ⊓ ∃aEnfant.Personne*\n- *Parent ≡ Mère ⊔ Père*\n- *GrandParent ≡ Parent ⊓ ∃aEnfant.Parent*",
            "Les noms primitifs sont *Femme*, *Homme* et *Personne* (ce dernier n'est défini nulle part) ; les noms définis sont *Mère*, *Père*, *Parent* et *GrandParent*. On voit sans effort que *Mère ⊑ Parent*, que *Mère* et *Père* sont disjoints (parce que *Homme* exclut *Femme*), et que tout *GrandParent* est un *Parent*. Mais on ne peut pas conclure que *Parent ⊑ Mère*.",
          ],
        },
        {
          b: "p",
          t: "Pour la plupart des inférences, la séparation des noms définis et primitifs est essentielle : la définition d'un nom fixe sa signification complète ; un nom primitif reste, comme un atome, inconnu à part ce qu'on en dit.",
        },
        {
          b: "rem",
          titre: "réduire ⊑ à ≡",
          t: "On peut toujours remplacer une inclusion primitive *A ⊑ C* par une définition *A ≡ A′ ⊓ C*, où *A′* est un **nouveau nom primitif** (le « reste » de *A*, ce qui rend *A* plus que *C*). Les deux TBox disent la même chose sur le vocabulaire d'origine (on dit que la seconde est une extension *conservative* de la première). C'est exactement ce que fait le dépliage d'une inclusion primitive.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "depliage",
      titre: "Déplier une TBox acyclique",
      blocs: [
        {
          b: "def",
          titre: "dépliage (expansion)",
          t: "Le **dépliage** d'un concept *C* par rapport à une TBox acyclique *T* est le concept *Cᵀ* obtenu en remplaçant chaque nom défini *A ≡ D* par *D* (puis récursivement, jusqu'à ce qu'il n'y ait plus que des noms primitifs) et chaque nom *A* défini par *A ⊑ D* par *A′ ⊓ D*, avec *A′* un nom frais. Le calcul termine précisément parce qu'il n'y a pas de cycle.",
        },
        {
          b: "thm",
          nom: "supprimer la TBox",
          t: "Si *T* est acyclique, alors *C* est satisfiable par rapport à *T* si et seulement si *Cᵀ* est satisfiable (sans TBox) ; *C ⊑ D* par rapport à *T* si et seulement si *Cᵀ ⊑ Dᵀ* (sans TBox).",
          preuve:
            "Tout modèle de *T* donne à chaque nom défini *A* l'extension de *D* (si *A ≡ D*), ou une partie de celle de *D* (si *A ⊑ D*, la partie étant l'extension de *A′*) : on a donc *Aᴵ = Dᴵ* et par récurrence, *Cᴵ = (Cᵀ)ᴵ*. Réciproquement, à tout modèle *I* de *Cᵀ* on associe un modèle de *T* en **définissant** les noms définis par leurs concepts (c'est possible, parce que la TBox est acyclique : on les fixe du plus simple au plus dépendant) ; *C* y a la même extension que *Cᵀ*. Pour la subsomption, on applique le premier résultat à *C ⊓ ¬D*.",
        },
        {
          b: "ex",
          titre: "déplier GrandParent",
          t: "Avec la TBox de parenté, *GrandParent* se déplie en un concept qui mêle tous les ingrédients : *Parent ⊓ ∃aEnfant.Parent*, puis *Parent* devient *Mère ⊔ Père*, puis *Mère* devient *Femme ⊓ ∃aEnfant.Personne*, et ainsi de suite. Le concept obtenu ne contient plus que les noms primitifs *Femme′*, *Homme′* et *Personne*, et il est déjà long. C'est la raison pour laquelle on ne le fait pas à la main.",
        },
        {
          b: "thm",
          nom: "le dépliage peut exploser",
          t: "Le dépliage d'un concept par rapport à une TBox acyclique peut avoir une taille **exponentielle** en celle de la TBox.",
          preuve:
            "Soit la TBox *A₀ ≡ ∃R.A₁ ⊓ ∃S.A₁*, *A₁ ≡ ∃R.A₂ ⊓ ∃S.A₂*, …, *Aₙ₋₁ ≡ ∃R.Aₙ ⊓ ∃S.Aₙ*. Chaque définition fait mention deux fois du nom suivant ; en déplient, *Aₙ* apparaît 2ⁿ fois dans le dépliage de *A₀*. La TBox a une taille linéaire en *n*, son dépliage une taille de l'ordre de 2ⁿ.",
        },
        {
          b: "p",
          t: "Heureusement, un raisonneur n'a pas besoin de **construire** le dépliage : il le déplie **paresseusement** (*lazy unfolding*) au cours de la recherche, en ne remplaçant un nom que quand il en a besoin. La satisfiabilité d'un concept par rapport à une TBox acyclique reste dans PSPACE (Lutz, 1999), comme sans TBox. Nebel (1990) avait montré que raisonner avec une TBox est déjà intrinsèquement difficile (co-NP-difficile, même pour des langages très pauvres), ce que l'explosion du dépliage laissait prévoir.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "generale",
      titre: "Les TBox générales et les cycles",
      blocs: [
        {
          b: "p",
          t: "Les TBox acycliques sont **trop pauvres** pour beaucoup d'usages. On voudrait écrire des inclusions dont le membre gauche est un concept complexe, des axiomes de domaine, de portée, de disjonction. Pour cela, on lâche les restrictions.",
        },
        {
          b: "def",
          titre: "inclusion générale de concepts (GCI) et TBox générale",
          t: "Une **inclusion générale** (*general concept inclusion*, GCI) est un axiome *C ⊑ D* où *C* et *D* sont des concepts **quelconques**. Une **TBox générale** est un ensemble fini de GCI (une équivalence *C ≡ D* en vaut deux : *C ⊑ D* et *D ⊑ C*). Rien n'interdit les cycles, ni la définition multiple d'un même nom.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Domaine d'un rôle", t: "*∃aEnfant.⊤ ⊑ Personne* : tout ce qui a un enfant est une personne (on dit que *Personne* est le **domaine** du rôle *aEnfant*)." },
            { titre: "Portée (codomaine)", t: "*⊤ ⊑ ∀aEnfant.Personne* : tout enfant de quelqu'un est une personne." },
            { titre: "Disjonction", t: "*Homme ⊓ Femme ⊑ ⊥* : on interdit à un individu d'être les deux." },
            { titre: "Recouvrement", t: "*Personne ⊑ Homme ⊔ Femme* : toute personne est de l'un ou de l'autre (avec la disjonction, la classe se **partitionne**)." },
            { titre: "Condition nécessaire complexe", t: "*Chat ⊑ ∃aMaître.Humain* : tout chat a un maître humain. Le membre gauche est un nom ici, mais il pourrait être *Chat ⊓ Domestique*." },
            { titre: "Existence infinie", t: "*Humain ⊑ ∃aParent.Humain* : tout humain a un parent humain. Cette phrase, sous sa forme générale, force des modèles infinis ou cycliques." },
          ],
        },
        {
          b: "thm",
          nom: "internalisation",
          t: "Une interprétation satisfait une TBox générale *T = { Cᵢ ⊑ Dᵢ }* si et seulement si elle satisfait l'unique axiome *⊤ ⊑ C_T*, où *C_T = ⊓ᵢ (¬Cᵢ ⊔ Dᵢ)*. Autrement dit, la TBox se comprime en **un** concept qui doit être vrai de **tous** les individus. En conséquence, *C* est satisfiable par rapport à *T* si et seulement s'il existe un modèle où *C ⊓ C_T* a un élément et où *C_T* est vrai de tous les éléments.",
          preuve:
            "*Cᵢᴵ ⊆ Dᵢᴵ* équivaut à *(¬Cᵢ ⊔ Dᵢ)ᴵ = Δ*, et un ensemble de conditions de ce type équivaut à ce que leur intersection soit égale à Δ.",
        },
        {
          b: "p",
          t: "Cette forme est exactement ce qu'on appelle, en logique modale, la **conséquence globale** : les axiomes de la TBox sont vrais **en tout monde** du modèle, pas seulement en un monde. D'où l'absence de théorème de déduction, signalée au chapitre précédent : *⊤ ⊑ C* peut avoir pour conséquence *⊤ ⊑ ∀R.C* sans que *C → ∀R.C* soit valide. Un raisonnement sur une TBox générale est donc un raisonnement modal avec une **hypothèse globale** (le chapitre « Le raisonnement par tableaux » en tire la règle de la TBox).",
        },
        {
          b: "ex",
          titre: "des modèles forcément cycliques",
          t: "Soit la TBox *{ Humain ⊑ ∃aParent.Humain }*. Un modèle où *Humain* a un élément doit contenir un parent humain de cet élément, puis un parent humain de ce parent, etc. Il n'y a que deux issues : un modèle **infini** (une chaîne d'ancêtres sans fin) ou un modèle **fini avec une boucle** (quelqu'un qui est son propre ancêtre). Rien dans la TBox n'interdit la boucle ; si on ajoute que *aParent* est irréflexif et transitif, il ne reste que les modèles infinis (ces propriétés sortent d'ALC). Le chapitre suivant montre comment un tableau cherche un modèle fini malgré ces boucles.",
        },
        {
          b: "def",
          titre: "définitions cycliques",
          t: "Une **définition cyclique** est un axiome *A ≡ C* où *C* mentionne *A*, directement ou par un détour : *Arbre ≡ Feuille ⊔ ∃aFils.Arbre*. Ces définitions sont utiles (pour les structures récursives) mais **ne se déplient plus** : le dépliage ne terminerait pas.",
        },
        {
          b: "piege",
          titre: "A ≡ A ⊔ C n'est pas une définition",
          t: "L'axiome *A ≡ A ⊔ C* est cyclique (*A* se définit en fonction de lui-même) et ne définit rien : il dit seulement *C ⊑ A*. Les modèles où *A* est plus grand que *C* le satisfont. C'est un des exemples qui montrent pourquoi une définition doit **donner une valeur** au nom qu'elle définit.",
        },
        {
          b: "p",
          t: "Dans une TBox cyclique, une même équation peut avoir plusieurs solutions. Pour *A ≡ ∃R.A*, les solutions sont les ensembles *A* égaux à l'ensemble de leurs *R*-prédécesseurs : par exemple l'ensemble vide, ou le domaine tout entier si chaque élément a un *R*-successeur. On a donc besoin de choisir une **sémantique** (Nebel, 1991 ; Baader, 1990) :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sémantique descriptive", t: "N'importe quel modèle de l'équation convient. C'est la sémantique de la logique du premier ordre, celle d'OWL : la plus simple, mais elle laisse *A* indéterminé." },
            { titre: "Plus petit point fixe", t: "On retient la plus petite extension de *A* qui satisfait l'équation : la définition est **inductive**. *Arbre* désigne alors les arbres **finis**." },
            { titre: "Plus grand point fixe", t: "On retient la plus grande extension : la définition est **coinductive**. *Arbre* désigne alors aussi les arbres infinis ; de même *Flux ≡ ∃aSuivant.Flux* désigne ceux qui ont une suite infinie de successeurs." },
          ],
        },
        {
          b: "rem",
          titre: "dans la pratique",
          t: "Pour ALC, on se place presque toujours dans la sémantique descriptive avec une TBox générale : un cycle est alors une GCI comme une autre. Le mot « acyclique » est important parce que la TBox acyclique se réduit au dépliage, et donc à un test de satisfiabilité **sans** TBox.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "abox",
      titre: "L'ABox : des faits sur des individus",
      blocs: [
        {
          b: "def",
          titre: "assertions",
          t: [
            "Soit *Ind* un ensemble de **noms d'individus** (*alice*, *bob*). Une **assertion** est de l'une des formes",
            "- *C(a)* : l'individu *a* est une instance du concept *C* (par exemple *Médecin(bob)*, ou *(∃aEnfant.Médecin)(alice)*) ;\n- *R(a, b)* : *a* et *b* sont liés par le rôle *R* (*aEnfant(alice, bob)*).",
            "Une **ABox** est un ensemble fini d'assertions. Pour interpréter les individus, on étend l'interprétation : *·ᴵ* envoie chaque nom *a* sur un élément *aᴵ ∈ Δ*. L'interprétation **satisfait** *C(a)* si *aᴵ ∈ Cᴵ*, et *R(a, b)* si *(aᴵ, bᴵ) ∈ Rᴵ*. Elle est un **modèle** d'une base *K = (T, A)* si elle satisfait tous les axiomes de *T* et toutes les assertions de *A*.",
          ],
        },
        {
          b: "ex",
          titre: "une petite base",
          t: [
            "TBox : *Chat ⊑ ∃aMaître.Humain*. ABox : *Chat(tom)*, *Chat(rex)*, *aMaître(rex, paul)*.",
            "On sait que *tom* a un maître humain, **sans savoir qui**. Les modèles diffèrent : dans l'un, le maître de *tom* est *paul* ; dans un autre, c'est un élément nouveau qui n'a pas de nom. L'ABox ne les départage pas. Et pour *rex*, on sait qu'il a pour maître *paul*, mais pas que *paul* est humain (la TBox demande seulement qu'il ait un maître humain, pas que ce soit *paul*).",
          ],
        },
        {
          b: "def",
          titre: "hypothèse du nom unique (UNA)",
          t: "L'**hypothèse du nom unique** dit que deux noms d'individus **différents** désignent des éléments **différents** : *a ≠ b* entraîne *aᴵ ≠ bᴵ*. Elle est adoptée par les bases de données ; **pas** par OWL ni par ALC en général. Sans elle, *Chat(tom)* et *Chat(rex)* sont compatibles avec un modèle où *tom* et *rex* sont le même animal.",
        },
        {
          b: "p",
          t: "Cette hypothèse change les conclusions. Si *aEnfant(alice, bob)* et *aEnfant(alice, carl)* sont affirmés, on ne peut pas dire qu'Alice a deux enfants, tant qu'on n'a pas dit que *bob ≠ carl* (OWL fournit pour cela les assertions *DifferentIndividuals* et *SameIndividual*, voir le chapitre sur la famille). La relation de **dénombrement** est donc un point où les logiques de description se séparent des bases de données.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "monde-ouvert",
      titre: "Monde ouvert, monde clos",
      blocs: [
        {
          b: "p",
          t: "Reprenons *aEnfant(alice, bob)* et *aEnfant(alice, carl)*. Une **base de données** raisonne ainsi : « les enfants d'Alice sont ceux qu'on a listés : Bob et Carl, **et nul autre** ». C'est l'**hypothèse du monde clos** (*closed world assumption*, CWA), formalisée par Raymond Reiter (« On closed world data bases », 1978) : ce qui n'est pas affirmé est considéré comme faux (c'est la **négation par l'échec**). Une base de connaissances en logique de description raisonne autrement : « on sait que Bob et Carl sont des enfants d'Alice ; on ne sait pas s'il y en a d'autres ». C'est l'**hypothèse du monde ouvert** (*open world assumption*, OWA).",
        },
        {
          b: "def",
          titre: "monde ouvert",
          t: "Une base *K* représente un ensemble de **modèles possibles**, tous ceux qui la satisfont. Ce qu'on n'a pas dit reste **libre** : un fait est une **conséquence** de *K* s'il est vrai dans **tous** ses modèles, et on ne peut le **réfuter** que si on peut montrer qu'il est faux dans tous. Entre les deux, la réponse est « on ne sait pas ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Question : Carl est-il le seul enfant ?", t: "Monde clos : oui, par défaut (on n'a pas listé d'autre enfant). Monde ouvert : on ne sait pas, un modèle peut contenir d'autres enfants." },
            { titre: "Question : tous les enfants d'Alice sont-ils médecins ?", t: "Avec *Médecin(bob)* et *Médecin(carl)*, le monde clos répond oui. Le monde ouvert répond « on ne peut pas conclure » : *(∀aEnfant.Médecin)(alice)* n'est pas une conséquence, un modèle peut contenir un autre enfant qui n'est pas médecin." },
            { titre: "Question : Alice a-t-elle exactement deux enfants ?", t: "Monde clos avec nom unique : oui. Monde ouvert, sans nom unique : on ne sait pas, ni qu'il n'y en a pas un troisième, ni même que *bob ≠ carl*." },
          ],
        },
        {
          b: "p",
          t: "Cette différence a des conséquences pratiques. Le monde ouvert convient aux **ontologies** (on n'a jamais décrit le monde en entier, il est naturel que l'information soit incomplète) et au web (où personne ne peut tout recenser). Le monde clos convient aux **bases de données** (la base est le monde) et aux contrôles d'intégrité. Pour dire en monde ouvert que la liste est complète, il faut le **dire** : par un axiome de fermeture, *∀aEnfant.{bob, carl}* (ce qu'ALC ne permet pas : il faut des nominaux, lettre O), ou par une cardinalité (*≤ 2 aEnfant*, lettre N).",
        },
        {
          b: "piege",
          titre: "« non prouvé » n'est pas « faux »",
          t: "En monde ouvert, ne pas pouvoir déduire *C(a)* ne veut **pas** dire que *¬C(a)* est vrai. La réponse à une question d'instance a trois issues : *oui* (vrai dans tous les modèles), *non* (faux dans tous), *on ne sait pas* (vrai dans certains, faux dans d'autres). Dans une base de données, il n'y en a que deux. Les logiques de description sont **monotones** : ajouter une assertion ne retire jamais une conséquence ; le monde clos, lui, ne l'est pas (ajouter un enfant fait disparaître la conclusion « Carl est le seul »).",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "raisonner",
      titre: "Les raisonnements sur une base",
      blocs: [
        {
          b: "p",
          t: "Quatre catégories de services, qui se ramènent toutes à un test de **cohérence** de base (ou de satisfiabilité de concept) grâce à la négation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Satisfiabilité d'un concept par rapport à T", t: "*C* est satisfiable par rapport à *T* s'il existe un modèle de *T* où *Cᴵ ≠ ∅*. Utile pour **déboguer** une ontologie : un concept insatisfiable (comme *Mère ⊓ Homme* ci-dessus) trahit presque toujours une erreur de modélisation." },
            { titre: "Subsomption, équivalence, disjonction par rapport à T", t: "*T ⊨ C ⊑ D* : dans tous les modèles de *T*, *Cᴵ ⊆ Dᴵ*. Se ramène à l'insatisfiabilité de *C ⊓ ¬D* par rapport à *T* (même démonstration qu'au chapitre précédent)." },
            { titre: "Cohérence de la base K = (T, A)", t: "*K* est **cohérente** (ou satisfiable) si elle a au moins un modèle. Une base incohérente a pour conséquence tout ce qu'on veut : on la corrige avant de l'interroger." },
            { titre: "Vérification d'instance", t: "*K ⊨ C(a)* si *aᴵ ∈ Cᴵ* dans tout modèle de *K*. Se ramène à : *K ∪ { ¬C(a) }* est **incohérente**." },
          ],
        },
        {
          b: "thm",
          nom: "l'instance par l'incohérence",
          t: "*K ⊨ C(a)* si et seulement si la base obtenue en ajoutant l'assertion *(¬C)(a)* à *K* est incohérente.",
          preuve:
            "Un modèle de *K ∪ {(¬C)(a)}* est un modèle de *K* où *aᴵ ∉ Cᴵ*, c'est-à-dire un contre-modèle de *K ⊨ C(a)*. Il y a donc un contre-modèle si et seulement si la base augmentée est cohérente.",
        },
        {
          b: "ex",
          titre: "des inférences en monde ouvert",
          t: [
            "1. *aEnfant(alice, bob)* et *(∀aEnfant.Médecin)(alice)* entraînent **Médecin(bob)** : le ∀ s'applique à tout enfant connu.",
            "2. Les assertions *aEnfant(alice, bob)*, *(∀aEnfant.Médecin)(alice)* et *(¬Médecin)(bob)* sont **incohérentes** : Bob est un enfant d'Alice et n'est pas médecin.",
            "3. *(A ⊔ B)(a)*, avec *A ⊑ C* et *B ⊑ C* en TBox, entraîne *C(a)* : **par cas**, quel que soit le disjoint vrai. Un raisonneur doit explorer les deux branches.",
            "4. *Chat(tom)* et *Chat ⊑ ∃aMaître.Humain* entraînent *(∃aMaître.Humain)(tom)* : on sait que Tom a un maître humain, sans savoir qui.",
            "5. *aEnfant(alice, bob)*, *aEnfant(alice, carl)*, *Médecin(bob)*, *Médecin(carl)* n'entraînent **pas** *(∀aEnfant.Médecin)(alice)* (monde ouvert).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Recherche d'instances (retrieval)", t: "Étant donné un concept *C*, trouver **tous** les individus *a* nommés tels que *K ⊨ C(a)*. C'est la requête de base d'un système d'information : « les médecins de la base »." },
            { titre: "Réalisation", t: "Étant donné un individu *a*, trouver les concepts **les plus spécifiques** parmi ceux du vocabulaire dont *a* est une instance. C'est l'opération inverse." },
            { titre: "Requêtes conjonctives", t: "Plus général : « les couples *(x, y)* tels que *aEnfant(x, y)* et *Médecin(y)* ». Le calcul est plus coûteux (avec l'inverse des rôles, la complexité combinée des requêtes conjonctives est 2EXPTIME-complète, Lutz, 2008) ; les profils OWL QL et EL du dernier chapitre sont choisis pour qu'il reste raisonnable." },
          ],
        },
        {
          b: "def",
          titre: "cinq services de raisonnement",
          t: [
            "Raisonner, c'est tirer de la base plus qu'elle ne dit : de *{Pere ⊑ Pers}* et *Pere(Bob)*, on tire *Pers(Bob)*, qui n'y est pas écrit. On distingue cinq services : (1) inférer les **propriétés d'un individu** ; (2) inférer les **relations entre individus** ; (3) tester la **subsomption** de concepts ; (4) tester la **satisfiabilité** ; (5) tester la **non-vacuité** et la **non-redondance** d'un concept.",
            "Un concept est **non vide** s'il est satisfiable : sinon sa définition est inutile. Par exemple, avec la TBox *Mere ≡ Femme ⊓ ∃parentDe.Pers*, le concept *Mere ⊓ ∀parentDe.⊥* (une mère sans enfant) est insatisfiable modulo la TBox : il a été mal défini. (Sans cette TBox, il serait satisfiable.) Un concept est **non redondant** s'il n'est pas équivalent à un concept déjà défini : sinon il est superflu.",
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "classification",
      titre: "Classer les concepts",
      blocs: [
        {
          b: "def",
          titre: "classification",
          t: "**Classifier** une TBox, c'est calculer, pour tous les noms de concepts, la relation de subsomption entre eux, et la présenter comme une **hiérarchie** (une *taxonomie*) : un graphe orienté où *A* est placé sous *B* quand *A ⊑ B*, sans arête superflue (le diagramme de Hasse de l'ordre). Deux noms équivalents sont fusionnés en un seul nœud. C'est le service que le classifieur de KL-ONE rendait déjà, et que tous les raisonneurs d'OWL fournissent.",
        },
        {
          b: "ex",
          titre: "la taxonomie de la parenté",
          t: "Pour la TBox de la parenté, la classification donne : *Personne* au sommet ; sous elle *Femme*, *Homme* et *Parent* ; sous *Parent*, *Mère* (qui est aussi sous *Femme*), *Père* (aussi sous *Homme*) et *GrandParent*. La hiérarchie n'est donc pas un arbre mais un graphe orienté acyclique, où un concept peut avoir plusieurs parents. *Parent* n'est sous aucun de *Femme* ou *Homme*, car un parent peut être l'un ou l'autre. Les relations ne sont pas déclarées dans la TBox : le raisonneur les **découvre**. C'est ce qui sépare un thésaurus (une hiérarchie écrite à la main) d'une ontologie (une hiérarchie calculée).",
        },
        {
          b: "histoire",
          titre: "l'arbre de Porphyre, calculé",
          t: "L'arbre de Porphyre (voir le chapitre « Concepts, rôles, individus ») est une taxonomie écrite à la main. Dans une logique de description, on écrit seulement les **définitions** (genre ⊓ différence) et la hiérarchie en résulte : le genre est un concept qui subsume, la différence la restriction qui sépare, l'espèce le concept défini. Un raisonneur sait en plus **tester** la cohérence de ce qu'on a écrit.",
        },
        {
          b: "p",
          t: "La classification permet aussi de **détecter les erreurs**. Si deux concepts qui devraient être séparés se retrouvent subsumés, ou si un concept devient insatisfiable (équivalent à ⊥), c'est que la TBox est contradictoire. C'est pourquoi les raisonneurs sont devenus les outils de relecture des grandes ontologies médicales.",
        },
        {
          b: "retenir",
          t: [
            "Une base de connaissances est un couple (TBox, ABox) : la terminologie, ce qui est vrai de tout individu ; les assertions, ce qu'on sait de quelques individus.",
            "Une définition (*A ≡ C*) donne une condition nécessaire et suffisante ; une inclusion primitive (*A ⊑ C*) une condition nécessaire seulement.",
            "Une TBox **acyclique** se déplie : la satisfiabilité par rapport à elle se ramène à celle du concept déplié (qui peut être exponentiel).",
            "Une TBox **générale** a des GCI quelconques ; elle s'internalise en *⊤ ⊑ C_T* (conséquence globale), et autorise des cycles et des modèles infinis ou cycliques.",
            "L'ABox est lue en **monde ouvert**, sans nom unique : ce qui n'est pas dit reste libre ; on ne conclut un fait que s'il est vrai dans tous les modèles.",
            "Tous les raisonnements (cohérence, instance, subsomption, classification) se ramènent au test de cohérence grâce à la négation.",
          ],
        },
      ],
    },
  ],
  exercices: [
    /* ---- niveau 1 ---- */
    {
      id: "t01",
      niveau: 1,
      notions: ["kb"],
      type: "qcm",
      question: "Dans une base de connaissances, où range-t-on « Tout chat est un animal » et « Tom est un chat » ?",
      options: [
        { t: "La première en TBox, la seconde en ABox.", juste: true, pourquoi: "Le premier est une connaissance générale sur les concepts ; le second une assertion sur un individu nommé." },
        { t: "Les deux en TBox.", pourquoi: "« Tom est un chat » parle d'un individu : c'est une assertion d'ABox." },
        { t: "Les deux en ABox.", pourquoi: "« Tout chat est un animal » est un axiome terminologique." },
        { t: "La première en ABox, la seconde en TBox.", pourquoi: "C'est l'inverse." },
      ],
    },
    {
      id: "t02",
      niveau: 1,
      notions: ["definition"],
      type: "vraifaux",
      affirmation: "Avec la définition *Mère ≡ Femme ⊓ ∃aEnfant.Personne*, une femme qui a un enfant est nécessairement une mère.",
      juste: true,
      pourquoi: "Une définition (≡) donne une condition nécessaire et suffisante : ce qui remplit les conditions appartient au nom défini.",
    },
    {
      id: "t03",
      niveau: 1,
      notions: ["definition"],
      type: "vraifaux",
      affirmation: "Avec la seule inclusion *Mère ⊑ Femme ⊓ ∃aEnfant.Personne*, on peut conclure qu'une femme qui a un enfant est une mère.",
      juste: false,
      pourquoi: "Une inclusion primitive ne donne qu'une condition nécessaire : toute mère est une femme avec enfant, mais la réciproque n'est pas imposée.",
    },
    {
      id: "t04",
      niveau: 1,
      notions: ["abox"],
      type: "qcm",
      question: "Quelle assertion dit que Bob est un enfant d'Alice ?",
      options: [
        { t: "*aEnfant(alice, bob)*", juste: true, pourquoi: "Une assertion de rôle relie deux individus : le rôle *aEnfant* va du parent à l'enfant." },
        { t: "*aEnfant(bob, alice)*", pourquoi: "Cette assertion dit qu'Alice est un enfant de Bob (si le rôle va du parent à l'enfant)." },
        { t: "*Enfant(alice, bob)*", pourquoi: "Une assertion de concept n'a qu'un individu." },
        { t: "*∃aEnfant.bob*", pourquoi: "Un concept ne contient pas de nom d'individu en ALC." },
      ],
    },
    {
      id: "t05",
      niveau: 1,
      notions: ["monde-ouvert"],
      type: "vraifaux",
      affirmation: "Dans une logique de description, ce qu'une base n'affirme pas est considéré comme faux.",
      juste: false,
      pourquoi: "C'est l'hypothèse du monde clos des bases de données. Les logiques de description sont en monde ouvert : ce qui n'est pas dit reste inconnu.",
    },
    {
      id: "t06",
      niveau: 1,
      notions: ["acyclique"],
      type: "qcm",
      question: "Laquelle de ces TBox est acyclique (au sens d'un nom défini une seule fois, sans cycle) ?",
      options: [
        { t: "*A ≡ B ⊓ C*, *B ≡ D*", juste: true, pourquoi: "A dépend de B, B de D, qui est primitif : pas de cycle." },
        { t: "*A ≡ B ⊓ C*, *B ≡ ∃R.A*", pourquoi: "A dépend de B qui dépend de A : cycle." },
        { t: "*A ≡ B*, *A ≡ C*", pourquoi: "Le nom A est défini deux fois." },
        { t: "*A ≡ A ⊔ B*", pourquoi: "A dépend de lui-même." },
      ],
    },
    {
      id: "t07",
      niveau: 1,
      notions: ["coherence"],
      type: "alc-sat",
      concept: "Mère ⊓ Père",
      tbox: PARENTE,
      consigne: "Avec la TBox de parenté du cours (Femme ⊑ Personne, Homme ⊑ Personne ⊓ ¬Femme, Mère ≡ Femme ⊓ ∃aEnfant.Personne, Père ≡ Homme ⊓ ∃aEnfant.Personne, …), ce concept est-il satisfiable ?",
    },
    {
      id: "t07b",
      niveau: 1,
      notions: ["kb", "abox"],
      type: "vraifaux",
      affirmation: "Une base de connaissances K = (T, A) est formée d'une TBox, qui contient les assertions sur les individus, et d'une ABox, qui contient les définitions de concepts.",
      juste: false,
      pourquoi: "C'est l'inverse : la TBox contient la terminologie (définitions, inclusions) ; l'ABox contient les assertions sur les individus.",
    },
    /* ---- niveau 2 ---- */
    {
      id: "t08",
      niveau: 2,
      notions: ["classification", "coherence"],
      type: "alc-subsomption",
      c: "Mère",
      d: "Parent",
      tbox: PARENTE,
    },
    {
      id: "t09",
      niveau: 2,
      notions: ["classification"],
      type: "alc-subsomption",
      c: "Parent",
      d: "Mère",
      tbox: PARENTE,
      consigne: "Tout parent est-il une mère ? Un contre-modèle est un père.",
    },
    {
      id: "t10",
      niveau: 2,
      notions: ["depliage", "coherence"],
      type: "alc-sat",
      concept: "Mère ⊓ ∀aEnfant.⊥",
      tbox: PARENTE,
      consigne: "Une mère sans aucun enfant : satisfiable ? Déplie mentalement Mère.",
    },
    {
      id: "t11",
      niveau: 2,
      notions: ["depliage"],
      type: "alc-subsomption",
      c: "GrandParent",
      d: "∃aEnfant.∃aEnfant.Personne",
      tbox: PARENTE,
    },
    {
      id: "t12",
      niveau: 2,
      notions: ["definition"],
      type: "alc-subsomption",
      c: "Femme ⊓ ∃aEnfant.Personne",
      d: "Mère",
      tbox: PARENTE,
      consigne: "Une femme qui a un enfant est-elle une mère ? La définition (≡) donne une condition suffisante.",
    },
    {
      id: "t13",
      niveau: 2,
      notions: ["gci"],
      type: "qcm",
      question: "Quelle inclusion générale dit que le rôle *aEnfant* a pour domaine *Personne* ?",
      options: [
        { t: "*∃aEnfant.⊤ ⊑ Personne*", juste: true, pourquoi: "Tout ce qui a un enfant est une personne : on contraint le point de départ de la flèche." },
        { t: "*⊤ ⊑ ∀aEnfant.Personne*", pourquoi: "C'est la **portée** : les enfants sont des personnes." },
        { t: "*Personne ⊑ ∃aEnfant.⊤*", pourquoi: "Elle dit que toute personne a un enfant." },
        { t: "*Personne ⊓ ∃aEnfant.⊤ ⊑ ⊥*", pourquoi: "Elle dit qu'aucune personne n'a d'enfant." },
      ],
    },
    {
      id: "t14",
      niveau: 2,
      notions: ["gci"],
      type: "qcm",
      question: "Quelle inclusion générale dit que *Homme* et *Femme* sont disjoints ?",
      options: [
        { t: "*Homme ⊓ Femme ⊑ ⊥*", juste: true, pourquoi: "Aucun individu n'est dans les deux classes." },
        { t: "*Homme ⊔ Femme ⊑ ⊥*", pourquoi: "Elle dit qu'il n'y a ni homme ni femme." },
        { t: "*⊤ ⊑ Homme ⊔ Femme*", pourquoi: "C'est le recouvrement : tout est homme ou femme." },
        { t: "*Homme ⊑ Femme*", pourquoi: "Elle dit que tout homme est une femme." },
      ],
    },
    {
      id: "t15",
      niveau: 2,
      notions: ["abox", "instance"],
      type: "qcm",
      question: "On sait *aEnfant(alice, bob)* et *(∀aEnfant.Médecin)(alice)*. Que peut-on en conclure ?",
      options: [
        { t: "*Médecin(bob)*", juste: true, pourquoi: "Le ∀ vaut pour tout enfant d'Alice, et Bob en est un." },
        { t: "*Médecin(alice)*", pourquoi: "Le ∀ parle des enfants, pas d'Alice." },
        { t: "Rien.", pourquoi: "La restriction universelle s'applique aux successeurs connus." },
        { t: "*¬Médecin(bob)*", pourquoi: "C'est le contraire de la conclusion." },
      ],
    },
    {
      id: "t16",
      niveau: 2,
      notions: ["nom-unique"],
      type: "vraifaux",
      affirmation: "Sans l'hypothèse du nom unique, *aEnfant(alice, bob)* et *aEnfant(alice, carl)* n'entraînent pas qu'Alice a deux enfants.",
      juste: true,
      pourquoi: "Rien n'interdit que *bob* et *carl* désignent le même individu. Il faut une assertion de différence (bob ≠ carl) ou l'hypothèse du nom unique.",
    },
    /* ---- niveau 3 ---- */
    {
      id: "c2-dl6",
      niveau: 2,
      notions: [
        "signes-tbox"
      ],
      type: "vraifaux",
      affirmation: "Dans une TBox, l'axiome *Mère ≡ Femme ⊓ ∃aEnfant.Personne* est une définition qu'on impose aux interprétations ; ce n'est pas une question à vérifier.",
      juste: true,
      pourquoi: "Comme axiome, *≡* est une hypothèse sur les modèles : on ne retient que les interprétations qui la satisfont. Comme question, *C ≡ D ?* demande si l'équivalence est une conséquence de la TBox."
    },
    {
      id: "dx1",
      niveau: 2,
      notions: ["contingent"],
      type: "qcm",
      question: "« Une mère est un parent » et « Anne est la mère de Charles » relèvent respectivement…",
      options: [
        { t: "De la TBox (non contingent) et de l'ABox (contingent).", juste: true, pourquoi: "La TBox est vraie en tout monde ; l'ABox, en un monde donné." },
        { t: "De l'ABox et de la TBox.", pourquoi: "C'est l'inverse." },
        { t: "Toutes deux de la TBox.", pourquoi: "Le second énoncé parle d'individus." },
        { t: "Toutes deux de l'ABox.", pourquoi: "Le premier est général." },
      ],
    },
    {
      id: "t17",
      niveau: 3,
      notions: ["monde-ouvert", "instance"],
      type: "qcm",
      question: "L'ABox contient *aEnfant(alice, bob)*, *aEnfant(alice, carl)*, *Médecin(bob)*, *Médecin(carl)*. En monde ouvert, quelle est la réponse à « tous les enfants d'Alice sont-ils médecins ? ».",
      options: [
        { t: "Oui : on les connaît tous.", pourquoi: "C'est la conclusion du monde clos. En monde ouvert, Alice peut avoir d'autres enfants." },
        { t: "Non : c'est faux.", pourquoi: "Ce n'est pas faux non plus : il existe des modèles où elle n'a que ces deux enfants." },
        { t: "On ne peut pas conclure : il y a des modèles où elle a un troisième enfant non médecin et d'autres où non.", juste: true, pourquoi: "Ni la conséquence, ni sa négation ne tiennent dans tous les modèles." },
        { t: "La base est incohérente.", pourquoi: "Elle est parfaitement cohérente." },
      ],
    },
    {
      id: "t18",
      niveau: 3,
      notions: ["instance"],
      type: "qcm",
      question: "Comment décide-t-on si *K ⊨ C(a)* ?",
      options: [
        { t: "On cherche un modèle de *K ∪ { C(a) }*.", pourquoi: "Ce test dit que C(a) est compatible avec K, pas qu'il en découle." },
        { t: "On teste si *K ∪ { (¬C)(a) }* est incohérente.", juste: true, pourquoi: "S'il n'y a aucun modèle où a n'est pas dans C, alors a est dans C dans tous les modèles de K." },
        { t: "On teste si *K ∪ { C(a) }* est incohérente.", pourquoi: "Ce test dirait que ¬C(a) est une conséquence." },
        { t: "On déplie C et on regarde l'ABox.", pourquoi: "Le dépliage seul ne suffit pas : il faut raisonner sur les assertions." },
      ],
    },
    {
      id: "t19",
      niveau: 3,
      notions: ["coherence"],
      type: "qcm",
      question: "Laquelle de ces ABox est incohérente (sans TBox) ?",
      options: [
        { t: "*aEnfant(alice, bob)*, *Médecin(bob)*", pourquoi: "Rien ne s'oppose." },
        { t: "*aEnfant(alice, bob)*, *(∀aEnfant.Médecin)(alice)*, *(¬Médecin)(bob)*", juste: true, pourquoi: "Le ∀ force *Médecin(bob)*, contredit par *¬Médecin(bob)*." },
        { t: "*(∃aEnfant.Médecin)(alice)*, *(¬Médecin)(alice)*", pourquoi: "Le ∃ parle des enfants, la négation d'Alice elle-même ; pas de contradiction." },
        { t: "*(∀aEnfant.Médecin)(alice)*", pourquoi: "Tout à fait cohérente : Alice peut n'avoir pas d'enfant." },
      ],
    },
    {
      id: "t20",
      niveau: 3,
      notions: ["instance", "coherence"],
      type: "vraifaux",
      affirmation: "Avec la TBox *{ A ⊑ C, B ⊑ C }* et l'ABox *{ (A ⊔ B)(a) }*, on a *K ⊨ C(a)*.",
      juste: true,
      pourquoi: "Dans tout modèle, *a* est dans *A* ou dans *B* ; dans les deux cas, il est dans *C*. C'est un raisonnement par cas.",
    },
    {
      id: "t21",
      niveau: 3,
      notions: ["explosion", "depliage"],
      type: "alc-sat",
      concept: "A0",
      tbox: CHAINE,
      consigne: "Le concept A0 se déplie en un concept de taille exponentielle (cinq niveaux, 2⁴ feuilles). Satisfiable ?",
    },
    {
      id: "t22",
      niveau: 3,
      notions: ["explosion"],
      type: "nombre",
      question: "Dans la TBox *A₀ ≡ ∃R.A₁ ⊓ ∃S.A₁*, *A₁ ≡ ∃R.A₂ ⊓ ∃S.A₂*, *A₂ ≡ ∃R.A₃ ⊓ ∃S.A₃*, *A₃ ≡ B*, combien de fois le nom *B* apparaît-il dans le dépliage de *A₀* ?",
      reponse: 8,
      pourquoi: "A₀ contient deux occurrences de A₁, chacune deux de A₂, chacune deux de A₃ : 2 × 2 × 2 = 8 occurrences de A₃, donc de B.",
    },
    {
      id: "t23",
      niveau: 3,
      notions: ["gci", "internalisation"],
      type: "qcm",
      question: "Quel concept *C_T* internalise la TBox *{ Chat ⊑ Animal, Chat ⊑ ∃aMaître.Humain }* (de sorte que la TBox équivaut à *⊤ ⊑ C_T*) ?",
      options: [
        { t: "*(¬Chat ⊔ Animal) ⊓ (¬Chat ⊔ ∃aMaître.Humain)*", juste: true, pourquoi: "Chaque inclusion C ⊑ D devient ¬C ⊔ D, et on fait la conjonction." },
        { t: "*(Chat ⊓ Animal) ⊔ (Chat ⊓ ∃aMaître.Humain)*", pourquoi: "Ce concept ne contraint que les chats ; il n'est pas vrai de tous les individus." },
        { t: "*Chat ⊓ Animal ⊓ ∃aMaître.Humain*", pourquoi: "Elle impose à tout individu d'être un chat." },
        { t: "*¬Animal ⊔ Chat*", pourquoi: "C'est l'inclusion inverse." },
      ],
    },
    {
      id: "t24",
      niveau: 3,
      notions: ["cycles"],
      type: "qcm",
      question: "Pourquoi *A ≡ A ⊔ C* n'est-il pas une définition de A ?",
      options: [
        { t: "Parce que ⊔ n'est pas permis dans une définition.", pourquoi: "⊔ est tout à fait permis." },
        { t: "Parce qu'il est cyclique et ne fixe pas A : il dit seulement C ⊑ A.", juste: true, pourquoi: "N'importe quelle extension de A qui contient celle de C satisfait l'équation." },
        { t: "Parce que A est primitif.", pourquoi: "Ce n'est pas la raison : le problème est que A figure dans son propre corps." },
        { t: "Parce que C doit être un nom.", pourquoi: "C peut être un concept complexe." },
      ],
    },
    /* ---- niveau 4 ---- */
    {
      id: "c2-dl7",
      niveau: 3,
      notions: [
        "signes-tbox"
      ],
      type: "qcm",
      question: "Que signifie *K ⊨ C(a)* ?",
      options: [
        {
          t: "Dans tous les modèles de la base *K*, l'individu *a* appartient à *C*.",
          juste: true,
          pourquoi: "*⊨* est la conséquence logique : vraie dans tous les modèles de *K*."
        },
        {
          t: "L'assertion *C(a)* est écrite dans la ABox de *K*.",
          pourquoi: "Elle peut être conséquence sans y être écrite (par la TBox)."
        },
        {
          t: "*C(a)* est vraie dans au moins un modèle de *K*.",
          pourquoi: "C'est la satisfiabilité de *K* plus *C(a)*, non la conséquence."
        },
        {
          t: "*a* n'est pas prouvé hors de *C*.",
          pourquoi: "En monde ouvert, ne pas pouvoir prouver *¬C(a)* n'est pas avoir *C(a)*."
        }
      ]
    },
    {
      id: "dx2",
      niveau: 3,
      notions: ["contingent"],
      type: "vraifaux",
      affirmation: "Les axiomes de la TBox se comparent aux contraintes d'intégrité d'une base de données.",
      juste: true,
      pourquoi: "Ils sont vrais dans toute situation admissible.",
    },
    {
      id: "dx3",
      niveau: 3,
      notions: ["non-vacuite"],
      type: "qcm",
      question: "Avec *Mere ≡ Femme ⊓ ∃parentDe.Pers*, le concept *Mere ⊓ ∀parentDe.⊥* est…",
      options: [
        { t: "Insatisfiable modulo la TBox : il est vide, donc mal défini.", juste: true, pourquoi: "Une mère a au moins un enfant, qui ne peut être dans ⊥." },
        { t: "Satisfiable : une mère sans enfant existe.", pourquoi: "La TBox exige un enfant." },
        { t: "Redondant avec *Femme*.", pourquoi: "Il n'est pas équivalent à *Femme*." },
        { t: "Une tautologie.", pourquoi: "Il est insatisfiable." },
      ],
    },
    {
      id: "dx4",
      niveau: 3,
      notions: ["non-vacuite"],
      type: "vraifaux",
      affirmation: "Un concept est redondant s'il est équivalent à un concept déjà défini.",
      juste: true,
      pourquoi: "Il est alors superflu ; l'autre défaut est la vacuité (concept insatisfiable).",
    },
    {
      id: "t25",
      niveau: 4,
      notions: ["cycles", "gci"],
      type: "vraifaux",
      affirmation: "La TBox *{ Humain ⊑ ∃aParent.Humain }* n'a que des modèles infinis.",
      juste: false,
      pourquoi: "Elle a aussi des modèles finis avec boucle (un humain qui est son propre parent). C'est en ajoutant des contraintes (irréflexivité, transitivité, qui sortent d'ALC) qu'on forcerait l'infini.",
    },
    {
      id: "t26",
      niveau: 4,
      notions: ["cycles"],
      type: "qcm",
      question: "Pour une définition cyclique comme *Arbre ≡ Feuille ⊔ ∃aFils.Arbre*, quelles sémantiques distingue-t-on ?",
      plusieurs: true,
      options: [
        { t: "Descriptive : tout modèle de l'équation.", juste: true, pourquoi: "C'est celle du premier ordre et d'OWL." },
        { t: "Plus petit point fixe : définition inductive.", juste: true, pourquoi: "On prend l'extension la plus petite qui satisfait l'équation." },
        { t: "Plus grand point fixe : définition coinductive.", juste: true, pourquoi: "On prend la plus grande, qui permet des suites infinies." },
        { t: "Sémantique de Kripke.", pourquoi: "Ce n'est pas une sémantique de cycles, mais la sémantique des mondes possibles." },
      ],
    },
    {
      id: "t27",
      niveau: 4,
      notions: ["coherence", "classification"],
      type: "alc-sat",
      concept: "∃aEnfant.Mère ⊓ ∀aEnfant.Homme",
      tbox: PARENTE,
      consigne: "Un parent dont un enfant est une mère et dont tous les enfants sont des hommes. Satisfiable ?",
    },
    {
      id: "t28",
      niveau: 4,
      notions: ["classification", "depliage"],
      type: "alc-subsomption",
      c: "GrandParent",
      d: "Parent",
      tbox: PARENTE,
    },
    {
      id: "t29",
      niveau: 4,
      notions: ["monde-ouvert", "nom-unique"],
      type: "qcm",
      question: "Qu'est-ce qui rend « Alice a exactement deux enfants » déductible de *aEnfant(alice, bob)* et *aEnfant(alice, carl)* ?",
      plusieurs: true,
      options: [
        { t: "*bob ≠ carl* (ou l'hypothèse du nom unique).", juste: true, pourquoi: "Il faut deux enfants distincts pour qu'il y en ait au moins deux." },
        { t: "Une cardinalité *≤ 2 aEnfant* (ALCN) ou une fermeture équivalente.", juste: true, pourquoi: "Elle interdit un troisième enfant : c'est l'« au plus deux »." },
        { t: "Rien : c'est déductible en monde ouvert.", pourquoi: "Justement non : le monde ouvert laisse ouverte la possibilité d'autres enfants." },
        { t: "L'hypothèse du monde clos pour le rôle *aEnfant*.", pourquoi: "Elle permettrait la conclusion, mais ce n'est plus du monde ouvert : ce n'est pas une déduction logique d'une base de connaissances." },
      ],
    },
    {
      id: "t30",
      niveau: 4,
      notions: ["internalisation", "gci"],
      type: "vraifaux",
      affirmation: "Si *⊤ ⊑ C* est un axiome de la TBox, alors *⊤ ⊑ ∀R.C* en est une conséquence, mais l'implication *C → ∀R.C* n'est pas valide.",
      juste: true,
      pourquoi: "L'axiome est vrai en tout individu, donc aussi en tout R-successeur ; mais sans l'axiome, un individu peut être *C* sans que ses successeurs le soient. C'est l'absence de théorème de déduction pour la conséquence globale.",
    },
    {
      id: "t31",
      niveau: 5,
      notions: ["monde-ouvert", "instance"],
      type: "vraifaux",
      affirmation: "Les logiques de description sont monotones : ajouter des assertions à l'ABox ne retire aucune des conséquences déjà obtenues.",
      juste: true,
      pourquoi: "Ajouter des axiomes réduit l'ensemble des modèles, donc agrandit l'ensemble des conséquences. Le monde clos, au contraire, est non monotone.",
    },
    {
      id: "t32",
      niveau: 5,
      notions: ["explosion", "acyclique"],
      type: "vraifaux",
      affirmation: "Une TBox acyclique de taille n a toujours un dépliage de taille polynomiale en n.",
      juste: false,
      pourquoi: "La chaîne *A₀ ≡ ∃R.A₁ ⊓ ∃S.A₁*, … a une taille linéaire et un dépliage exponentiel : chaque nom est répété deux fois par étage.",
    },
  ],
};
