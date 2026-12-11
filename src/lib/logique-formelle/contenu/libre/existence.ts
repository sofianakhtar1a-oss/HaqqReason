import type { Chapitre } from "../types";

export const existence: Chapitre = {
  id: "existence",
  titre: "Le prédicat d'existence",
  resume:
    "Le prédicat E! (E!a ≝ ∃x x = a), les règles libres de ∀ et de ∃ (∀x Fx ∧ E!a → Fa), la logique inclusive où le domaine peut être vide, un système de déduction naturelle libre, la traduction vers la logique classique.",
  notions: [
    { id: "e-def", nom: "Le prédicat E! : définition et lecture" },
    { id: "e-lois", nom: "Lois de E! : variables, identité, tiers exclu" },
    { id: "regle-univ", nom: "Les règles libres de ∀ : ∀E et ∀I" },
    { id: "regle-exist", nom: "Les règles libres de ∃ : ∃I et ∃E" },
    { id: "relativisation", nom: "Quantificateurs relativisés : ∀x φ ≡ ∀x(E!x → φ)" },
    { id: "inclusive", nom: "Le domaine vide et la logique inclusive" },
    { id: "perdues", nom: "Les lois classiques qui tombent" },
    { id: "dn-libre", nom: "Un système de déduction naturelle libre" },
    { id: "classique", nom: "Retrouver la logique classique" },
    { id: "formaliser", nom: "Formaliser les énoncés d'existence" },
    {
      "id": "signes-existence",
      "nom": "E!, ∃ et ∃! : trois façons de dire « il y a »"
    },
  ],
  sections: [
    {
      id: "e",
      titre: "Le prédicat E!",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent a montré que trois familles d'inférences reposent sur des présupposés d'existence. Pour les réviser, il faut d'abord pouvoir **dire** qu'un individu existe. On ajoute au langage du premier ordre un prédicat à une place, noté **E!** et prononcé « existe » : $E!a$ se lit « $a$ existe ». La notation vient des *Principia Mathematica* de Russell et Whitehead (*14.02), où le symbole **E!** s'applique à une description définie et dit qu'elle désigne exactement un objet ; Lambert et les logiciens libres l'ont étendue à tous les termes.",
        },
        {
          b: "def",
          titre: "le prédicat d'existence",
          t: [
            "$E!t$ est vraie quand le terme $t$ désigne un **existant**, c'est-à-dire un élément du domaine sur lequel portent les quantificateurs. Elle est fausse quand $t$ désigne un objet extérieur à ce domaine, ou ne désigne rien.",
            "On peut le prendre pour symbole primitif, ou le **définir** (Leonard 1956, Hintikka 1959) : $E!t ≝ ∃x x = t$. « $t$ existe » signifie alors « il y a quelque chose qui est identique à $t$ ». Les deux choix sont équivalents.",
          ],
        },
        {
          b: "argument",
          premisses: ["E!a"],
          conclusion: "∃x x = a",
          l: "libre",
          legende: "Dans un sens : si $a$ existe, quelque chose lui est identique (cet existant lui-même).",
        },
        {
          b: "argument",
          premisses: ["∃x x = a"],
          conclusion: "E!a",
          l: "libre",
          legende: "Dans l'autre : si quelque chose est identique à $a$, ce quelque chose est un existant, et $a$ est cet objet.",
        },
        {
          b: "p",
          t: "Ce prédicat n'est pas un prédicat comme les autres. Quand on construit une structure pour $F$ ou pour $R$, on choisit librement leur extension. Pour **E!**, on ne choisit rien : son extension est **fixée** et vaut exactement le domaine d'existants. C'est pourquoi on la compte parmi les symboles logiques, avec $=$.",
        },
        {
          b: "h",
          t: "Existence d'un individu, existence générale",
        },
        {
          b: "p",
          t: "Il faut distinguer deux emplois du verbe « exister ». « Pégase existe » prédique l'existence d'un individu nommé : $E!pégase$. « Les licornes existent » dit qu'un concept a des instances : $∃x Licorne(x)$. La logique classique n'avait que la seconde forme ; la logique libre ajoute la première, et c'est elle qui fait problème. Le lien entre les deux est celui du chapitre précédent : pour un existant $a$, « $a$ est $F$ » entraîne qu'il y a des $F$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Individuelle", t: "« Dieu existe », « Vulcain n'existe pas » : $E!dieu$, $¬E!vulcain$. Porte sur un terme singulier." },
            { titre: "Générale", t: "« Il existe des nombres premiers jumeaux », « les licornes n'existent pas » : un quantificateur $∃x$, éventuellement nié, sur un prédicat. Porte sur un concept." },
          ],
        },
        {
          "b": "h",
          "t": "E!, ∃ et ∃! : trois façons de dire « il y a »"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "E!a : l'individu existe",
              "t": "S'applique à un **terme** : « Pégase existe », *E!pégase*. Vrai ou faux, même si a ne désigne rien."
            },
            {
              "titre": "∃x Fx : il y a des F",
              "t": "S'applique à un **prédicat** : « il y a au moins un cheval ailé ». Les variables parcourent les existants, donc ∃x Fx n'est vraie que si un existant est F. Avec le prédicat « x = a », on retrouve *∃x x = a*, c'est-à-dire E!a."
            },
            {
              "titre": "∃!x Fx : il y a exactement un F",
              "t": "Abréviation de *∃x(Fx ∧ ∀y(Fy → y = x))* : existence **et unicité**. Le point d'exclamation n'est pas celui de E! : ∃!x Fx porte sur un prédicat et compte les F ; E!a porte sur un terme. Le lien est celui de Lambert : *E!(ιx Fx)* équivaut à ∃!x Fx."
            },
            {
              "titre": "Pourquoi ne pas tout confondre",
              "t": "Confondre E! et ∃ conduit à croire que « Pégase existe » est la même chose que « il y a des chevaux ailés ». Confondre ∃ et ∃! conduit à croire qu'« il y a un F » entraîne « il y a un seul F ». Dans les deux cas, le raisonnement fait disparaître une distinction que la logique libre a justement besoin de garder."
            }
          ]
        },
        {
          b: "h",
          t: "Les lois de E!",
        },
        {
          b: "thm",
          nom: "lois de E! en logique libre",
          t: [
            "$∀x E!x$ est valide : toute valeur d'une variable existe, puisque les variables parcourent les existants.",
            "$¬∃x ¬E!x$ est valide : on ne peut pas dire en quantifiant que quelque chose n'existe pas.",
            "$E!a ∨ ¬E!a$ est valide : $a$ existe ou n'existe pas, sans milieu.",
            "$a = b ⊨ E!a ↔ E!b$ : des termes identiques ont même statut d'existence.",
            "$E!a ⊨ a = a$ : un objet qui existe est identique à lui-même (dans la variante négative, $a = a$ et $E!a$ sont même équivalentes).",
          ],
          preuve: "Pour la première, une variable reçoit toujours pour valeur un élément du domaine d'existants, et **E!** est vraie exactement de ces éléments. La deuxième est la forme duale de la première. La troisième résulte de la bivalence de $E!a$, qui est un énoncé atomique à valeur déterminée dans toutes les variantes. La quatrième vient de ce que $a$ et $b$ désignent alors le même objet, qui appartient ou non au domaine d'existants.",
        },
        {
          b: "piege",
          titre: "« quelque chose n'existe pas » est une contradiction",
          t: "La formule $∃x ¬E!x$ est fausse dans toute structure : quand $x$ parcourt les existants, aucune valeur n'échappe à **E!**. On ne peut donc pas **quantifier** sur les objets inexistants avec $∃$ ou $∀$ ordinaires. Dire « il y a des choses qui n'existent pas » demande un autre quantificateur, qui parcourt aussi le domaine extérieur ; c'est la voie de Meinong, abordée au dernier chapitre.",
        },
        {
          b: "retenir",
          t: [
            "$E!a$ se lit « $a$ existe » ; on peut la définir par $∃x x = a$.",
            "Son extension est fixée : c'est le domaine d'existants.",
            "$∀x E!x$ est un théorème, $∃x ¬E!x$ est une contradiction ; $E!a$ peut être vraie ou fausse pour une constante.",
          ],
        },
      ],
    },
    {
      id: "regles",
      titre: "Les règles libres des quantificateurs",
      blocs: [
        {
          b: "p",
          t: "Pour retrouver les inférences en danger, on les assortit de la prémisse qui leur manquait. Les principes qui en résultent sont les **lois libres** des quantificateurs : elles disent ce qui reste de l'instanciation et de la généralisation quand on en fait dépendre l'application de l'existence du terme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Instanciation libre", t: "$∀x Fx ∧ E!a → Fa$. Ce qui est vrai de tout existant est vrai de $a$, si $a$ existe." },
            { titre: "Généralisation libre", t: "$Fa ∧ E!a → ∃x Fx$. Si $a$ existe et est $F$, quelque chose est $F$." },
          ],
        },
        {
          b: "argument",
          premisses: ["∀x Fx", "E!a"],
          conclusion: "Fa",
          l: "libre",
          legende: "Instanciation libre : valide dans les trois variantes.",
        },
        {
          b: "argument",
          premisses: ["Fa", "E!a"],
          conclusion: "∃x Fx",
          l: "libre",
          legende: "Généralisation libre : valide dans les trois variantes.",
        },
        {
          b: "h",
          t: "Quatre règles pour la déduction",
        },
        {
          b: "p",
          t: "Chaque règle du premier ordre classique reçoit une version libre, qui ne diffère de l'ancienne que par la prémisse d'existence. On écrit $t$ pour un terme (variable ou constante) et $a$ pour une constante dite **neuve**.",
        },
        {
          b: "def",
          titre: "les quatre règles libres",
          t: [
            "**∀E libre** : de $∀x φ(x)$ et de $E!t$, on tire $φ(t)$.",
            "**∃I libre** : de $φ(t)$ et de $E!t$, on tire $∃x φ(x)$.",
            "**∀I libre** : si l'on a obtenu $φ(a)$ en supposant $E!a$, où $a$ est neuve (absente de $∀x φ(x)$ et de toute hypothèse encore ouverte autre que $E!a$), on tire $∀x φ(x)$ et l'on décharge l'hypothèse $E!a$.",
            "**∃E libre** : de $∃x φ(x)$, et d'une sous-preuve qui suppose $E!a$ et $φ(a)$, avec $a$ neuve, et qui conclut $ψ$ (où $a$ n'apparaît pas), on tire $ψ$ et l'on décharge les deux hypothèses.",
          ],
        },
        {
          b: "p",
          t: "Ainsi, dans les deux règles d'**élimination** de ∀ et d'**introduction** de ∃, la prémisse d'existence est une ligne qu'il faut déjà avoir ; dans les deux autres, elle est une **hypothèse** qui accompagne le nom neuf. Un nom neuf, dans la preuve classique, représente « un objet quelconque » ; dans la preuve libre, il représente « un existant quelconque ».",
        },
        {
          b: "rem",
          t: "Les règles pour $=$ ne changent pas dans la variante positive : $t = t$ s'écrit sans condition, et de $s = t$ avec $φ(s)$ on tire $φ(t)$. Dans la variante négative, la réflexivité demande $E!t$ (voir le chapitre suivant).",
        },
        {
          b: "h",
          t: "Quantifier, c'est relativiser",
        },
        {
          b: "p",
          t: "Il y a une façon commode de retenir ces règles : un quantificateur libre ne parcourt que les existants, et l'on peut le dire dans le langage lui-même.",
        },
        {
          b: "thm",
          nom: "relativisation des quantificateurs",
          t: [
            "$∀x φ ≡ ∀x(E!x → φ)$",
            "$∃x φ ≡ ∃x(E!x ∧ φ)$",
          ],
          preuve: "Puisque $E!x$ est vraie de toute valeur de $x$ (c'est la loi $∀x E!x$), la prémisse $E!x$ de l'implication est toujours satisfaite et le conjoint $E!x$ aussi : on peut les ajouter ou les enlever sans changer la valeur.",
        },
        {
          b: "p",
          t: "C'est exactement la manière de rendre $∀x φ$ **dans la logique classique** quand on veut restreindre un quantificateur à un prédicat d'existence $E$. La logique libre s'identifie donc à la logique classique **à un prédicat près** : le prédicat qui dit « est un existant ». On y reviendra à la section « Retrouver la logique classique ».",
        },
      ],
    },
    {
      id: "inclusive",
      titre: "Le domaine peut être vide",
      blocs: [
        {
          b: "p",
          t: "Le système décrit admet le domaine vide (c'est son versant **inclusif**) : rien n'y exige qu'il existe un existant. Les règles précédentes ne contiennent aucune clause qui l'affirme. Il en résulte que la formule $∃x E!x$ (« il y a quelque chose ») est **contingente** : elle est vraie dans les structures à domaine non vide, fausse dans les autres.",
        },
        {
          b: "p",
          t: "Dans une structure à domaine d'existants vide, les quantificateurs se comportent ainsi. Un universel est toujours vrai (aucun existant n'y fait obstacle), un existentiel toujours faux. Un énoncé atomique sans variable, comme $Fa$, garde la valeur que la variante lui attribue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans un domaine vide, vraies", t: "$∀x Fx$, $∀x ¬Fx$, $¬∃x Fx$, $∀x(Fx → Gx)$, $¬∃x E!x$." },
            { titre: "Dans un domaine vide, fausses", t: "$∃x Fx$, $∃x ¬Fx$, $∃x(Fx ∨ ¬Fx)$, $∃x E!x$, $∃x x = x$." },
          ],
        },
        {
          b: "argument",
          premisses: ["¬∃x E!x"],
          conclusion: "∀x Fx",
          l: "libre",
          legende: "Valide : si rien n'existe, tout énoncé universel est vrai à vide. C'est un schéma de « monde vide ».",
        },
        {
          b: "h",
          t: "Les lois qui tombent",
        },
        {
          b: "p",
          t: "Plusieurs lois classiques supposaient le domaine non vide. Les voici, avec les formules qui les remplacent. Les deux dernières sont les lois des quantificateurs vides, vues dans le chapitre « Lois et équivalences du premier ordre » de la logique des prédicats.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$∀x φ → ∃x φ$", t: "Plus valide. Reste valide : $∃x E!x → (∀x φ → ∃x φ)$." },
            { titre: "$∃x(Fx → ∀y Fy)$", t: "Le « buveur » de Smullyan : plus valide. Un existentiel est faux à vide. Reste valide : $∃x E!x → ∃x(Fx → ∀y Fy)$." },
            { titre: "$P → ∃x P$", t: "Plus valide pour une phrase $P$ sans $x$ : dans un domaine vide, $∃x P$ est fausse. En revanche $P → ∀x P$ reste valide." },
            { titre: "$∀x P → P$", t: "Plus valide : un universel est vrai à vide, quelle que soit $P$. En revanche $∃x P → P$ reste valide." },
          ],
        },
        {
          b: "argument",
          premisses: ["∀x P"],
          conclusion: "P",
          l: "libre",
          legende: "Non valide. $P$ est une lettre propositionnelle : dans un domaine vide, $∀x P$ est vraie même si $P$ est fausse.",
        },
        {
          b: "argument",
          premisses: ["P"],
          conclusion: "∀x P",
          l: "libre",
          legende: "Valide : si $P$ est vraie, elle l'est pour chaque existant, donc pour tous les existants, quel qu'en soit le nombre, zéro compris.",
        },
        {
          b: "p",
          t: "Aucune de ces pertes n'est une régression : ce sont des principes dont l'évidence tenait à la convention du domaine non vide. Il reste en revanche tout ce que cette convention ne servait pas, par exemple $∀x(Fx → ∃y Fy)$, valide, parce que son $x$ est un existant qui fournit lui-même la réponse à l'existentiel.",
        },
        {
          b: "argument",
          premisses: [],
          conclusion: "∀x(Fx → ∃y Fy)",
          l: "libre",
          legende: "Valide en logique libre. À comparer avec $∃x(Fx → ∀y Fy)$, qui ne l'est plus.",
        },
      ],
    },
    {
      id: "dn",
      titre: "Un système de déduction naturelle libre",
      blocs: [
        {
          b: "p",
          t: "Le système suivant est le système de la déduction naturelle classique (voir le chapitre « La déduction naturelle du premier ordre » de la logique des prédicats) dont on a remplacé les quatre règles des quantificateurs par les règles libres de la section précédente. Les règles propositionnelles, celles de $=$ et le traitement des noms neufs sont inchangés. Les preuves sont données ici en listes numérotées.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Propositionnel", t: "Les règles de $∧$, $∨$, $→$, $¬$, $⊥$, $↔$ et la règle de réduction à l'absurde. Aucune modification." },
            { titre: "Quantificateurs", t: "∀E, ∀I, ∃I, ∃E dans leur version libre. Elles réclament $E!t$ ou le supposent en hypothèse." },
            { titre: "Identité", t: "$t = t$ sans condition (positive) ; $s = t$ et $φ(s)$ donnent $φ(t)$." },
            { titre: "Existence", t: "$E!t$ et $∃x x = t$ s'échangent : $E!t$ avec $t = t$ donne $∃x x = t$ par ∃I libre ; $∃x x = t$ donne $E!t$ par ∃E libre et la règle de l'identité." },
          ],
        },
        {
          b: "h",
          t: "Trois preuves",
        },
        {
          b: "p",
          t: "On commence par l'instanciation, qui n'est plus une règle libre mais un schéma démontrable en une ligne.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "$∀x Fx$ (prémisse)",
            "$E!a$ (prémisse)",
            "$Fa$ (∀E libre, lignes 1 et 2)",
          ],
        },
        {
          b: "p",
          t: "Le deuxième exemple démontre $∀x(Fx → ∃y Fy)$ sans prémisse. On suppose $E!a$ pour introduire le nom neuf, on suppose $Fa$, on généralise avec la prémisse d'existence, on referme les deux hypothèses.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "$E!a$ (hypothèse pour ∀I libre)",
            "$Fa$ (hypothèse pour →I)",
            "$∃y Fy$ (∃I libre, lignes 2 et 1)",
            "$Fa → ∃y Fy$ (→I, lignes 2 à 3)",
            "$∀x(Fx → ∃y Fy)$ (∀I libre, lignes 1 à 4 : $a$ n'est ni dans la conclusion ni dans une hypothèse ouverte)",
          ],
        },
        {
          b: "p",
          t: "Le troisième, « si rien n'existe, tout est $F$ », montre la mécanique du domaine vide : l'hypothèse $E!a$ suffit à produire une contradiction avec la prémisse.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "$¬∃x E!x$ (prémisse)",
            "$E!a$ (hypothèse pour ∀I libre)",
            "$∃x E!x$ (∃I libre, lignes 2 et 2)",
            "$⊥$ (¬E, lignes 3 et 1)",
            "$Fa$ (⊥E, ligne 4)",
            "$∀x Fx$ (∀I libre, lignes 2 à 5)",
          ],
        },
        {
          b: "piege",
          titre: "oublier de décharger E!a",
          t: "Dans ∀I libre et ∃E libre, l'hypothèse $E!a$ doit être **déchargée** à la fin de la sous-preuve, comme celle de $φ(a)$. Si on la laisse ouverte, la conclusion dépend de $E!a$ : elle n'est pas démontrée pour un existant quelconque mais pour $a$ seulement. Et c'est toujours le nom neuf qui rend la généralité légitime : si $a$ figure dans une prémisse, la règle est refusée.",
        },
        {
          b: "h",
          t: "Correction et complétude",
        },
        {
          b: "thm",
          nom: "correction et complétude de la déduction naturelle libre",
          t: "Pour les variantes positive et négative de la sémantique du chapitre suivant (avec les règles d'identité et d'atomes adaptées : pour la négative, $Fa$ entraîne $E!a$), un ensemble de formules closes $Γ$ entraîne $φ$ si, et seulement si, $φ$ se démontre à partir de $Γ$ dans le système libre correspondant. La variante neutre du cours (Kleene fort) se traite par la traduction décrite plus bas.",
          preuve: "La correction se vérifie règle par règle. Pour ∀E libre : si $∀x φ$ est vraie et $E!t$ aussi, alors $t$ désigne un existant, et la valeur de $φ$ pour cet existant est vraie. Les autres règles se traitent de même. Pour la complétude, on adapte la preuve de Henkin du chapitre « La complétude » de la métathéorie : on étend $Γ$ en ensemble maximal consistant avec témoins, et on prend comme domaine d'existants l'ensemble des constantes $a$ telles que $E!a$ est dans l'ensemble. Les résultats sont dus à Leblanc et Thomason (1968), à Meyer et Lambert (1968) et à Schock (1968) ; van Fraassen (1966) traite la sémantique neutre à supervaluations.",
        },
      ],
    },
    {
      id: "classique",
      titre: "Retrouver la logique classique",
      blocs: [
        {
          b: "p",
          t: "La logique libre généralise la logique classique : celle-ci en est le cas particulier où les deux présupposés sont rétablis. On peut le dire en une formule.",
        },
        {
          b: "thm",
          nom: "la logique classique comme cas particulier",
          t: "Soit $φ$ une formule close dont les constantes sont $c₁, …, cₙ$. Alors $φ$ est valide en logique classique si, et seulement si, $E!c₁, …, E!cₙ, ∃x E!x ⊨ φ$ en logique libre.",
          preuve: "Une structure classique est une structure libre dont le domaine extérieur est vide, dont le domaine d'existants n'est pas vide, et où toute constante désigne un existant. Ce sont exactement les structures où $∃x E!x$ et les $E!cᵢ$ sont vraies. La validité classique est la vérité dans toutes ces structures.",
        },
        {
          b: "argument",
          premisses: ["∃x E!x", "E!a"],
          conclusion: "∀x Fx → Fa",
          l: "libre",
          legende: "Une instance : sous les deux présupposés, l'instanciation redevient un théorème.",
        },
        {
          b: "p",
          t: "Dans l'autre sens, la logique libre se **traduit** dans la logique classique, par le procédé de relativisation de la section précédente. On remplace chaque quantificateur $∀x φ$ par $∀x(D(x) → φ)$ et chaque $∃x φ$ par $∃x(D(x) ∧ φ)$, où $D$ est un prédicat ordinaire (« est dans le domaine ») de la logique classique, et $E!t$ par $D(t)$. Dans la variante négative, on remplace en plus chaque énoncé atomique $Ft$ (identités comprises) par $D(t) ∧ Ft$.",
        },
        {
          b: "thm",
          nom: "traduction de la logique libre dans la logique classique",
          t: "Pour les variantes positive et négative : $Γ$ entraîne $φ$ en logique libre si, et seulement si, la traduction de $Γ$ entraîne la traduction de $φ$ en logique classique.",
          preuve: "Une structure libre se transforme en structure classique de domaine l'union des deux domaines, où $E$ a pour extension le domaine d'existants. Cette structure rend les traductions vraies exactement quand la structure libre rend les formules vraies. Dans l'autre sens, toute structure classique qui interprète $E$ se découpe en un domaine d'existants et un domaine extérieur. Reste le cas d'une structure libre sans aucun objet (la logique classique n'admet pas de domaine vide) : on la remplace par une structure à un seul élément extérieur, qui donne les mêmes valeurs aux phrases sans constante.",
        },
        {
          b: "p",
          t: "Ce résultat est rassurant : la logique libre n'est pas un territoire inconnu, c'est la logique classique avec une étiquette sur les objets. Il est aussi la méthode qu'emploie le moteur du cours pour décider les arguments qui ne se réfutent pas par un petit contre-modèle.",
        },
        {
          b: "rem",
          t: "La relativisation par un prédicat est une idée ancienne : elle apparaît dans le calcul des prédicats à plusieurs sortes, et dans la manière dont on formalise « tous les hommes » par $∀x(Homme(x) → Mortel(x))$. La logique libre en fait le traitement **officiel** de la quantification, pour que le prédicat de relativisation soit **E!**.",
        },
      ],
    },
    {
      id: "formaliser",
      titre: "Formaliser les énoncés d'existence",
      blocs: [
        {
          b: "p",
          t: "Quelques gabarits pour passer du français à la formule. Le prédicat **E!** s'emploie surtout dans les négations d'existence et dans les restrictions explicites.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« $a$ n'existe pas »", t: "$¬E!a$. Cohérent, et vrai si $a$ ne désigne aucun existant." },
            { titre: "« $a$ existe »", t: "$E!a$, ou $∃x x = a$." },
            { titre: "« $a$ est $F$ et $a$ existe »", t: "$Fa ∧ E!a$. En variante positive, la deuxième partie n'est pas redondante." },
            { titre: "« Tout ce qui existe est $F$ »", t: "$∀x Fx$. Le $∀$ libre porte déjà sur les existants : écrire $∀x(E!x → Fx)$ est équivalent." },
            { titre: "« Il y a des $F$ qui sont $G$ »", t: "$∃x(Fx ∧ Gx)$. Aucune mention de **E!** n'est nécessaire." },
            { titre: "« Si $a$ existe, alors il est $F$ »", t: "$E!a → Fa$. Une phrase sur $a$ conditionnée à son existence." },
          ],
        },
        {
          b: "piege",
          titre: "écrire E! là où il ne sert à rien",
          t: "Dans $∃x(E!x ∧ Fx)$ le $E!x$ est redondant : $x$ parcourt déjà les existants. Il ne devient utile que sur un **nom**, comme dans $∀x Fx ∧ E!a$. Autre erreur fréquente : traduire « Pégase n'existe pas » par $¬∃x Pégase(x)$ en prenant « Pégase » pour un prédicat. C'est une autre phrase (« il n'y a pas d'objet pégasien »), qui ne dit rien du nom.",
        },
        {
          b: "retenir",
          t: [
            "Règles libres : ∀E et ∃I demandent la prémisse $E!t$ ; ∀I et ∃E font l'hypothèse $E!a$ avec $a$ neuf.",
            "Les quantificateurs libres sont des quantificateurs relativisés à **E!** : $∀x φ ≡ ∀x(E!x → φ)$.",
            "Le domaine peut être vide : tombent $∀x φ → ∃x φ$, $∃x(Fx → ∀y Fy)$, $∀x P → P$ ; restent $∀x(Fx → ∃y Fy)$, $P → ∀x P$, $∃x P → P$.",
            "La logique classique est la logique libre avec les prémisses $∃x E!x$ et $E!c$ pour chaque constante $c$.",
            "La logique libre se traduit dans la logique classique par relativisation, avec un prédicat $D$.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01",
      niveau: 1,
      notions: ["e-def"],
      type: "qcm",
      question: "Que signifie $E!a$ ?",
      options: [
        { t: "$a$ existe : $a$ désigne un élément du domaine d'existants.", juste: true, pourquoi: "C'est la définition : $E!a$ est vraie quand le terme désigne un existant." },
        { t: "$a$ est identique à lui-même.", pourquoi: "C'est $a = a$, valide pour toute constante en variante positive, même si $a$ n'existe pas." },
        { t: "Il y a au moins un objet.", pourquoi: "C'est $∃x E!x$, qui ne parle d'aucun nom." },
        { t: "$a$ est un prédicat vrai de tout.", pourquoi: "$a$ est un terme et non un prédicat ; **E!** en est un, mais d'extension fixée." },
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["e-def", "e-lois"],
      type: "equivalence",
      a: "E!a",
      b: "∃x x = a",
      consigne: "La définition de Leonard et Hintikka est-elle correcte ?",
      explication: "Les deux formules sont vraies exactement quand $a$ désigne un existant.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["e-lois"],
      type: "vraifaux",
      affirmation: "La formule $∀x E!x$ est valide en logique libre.",
      juste: true,
      pourquoi: "Les variables parcourent les existants, donc toute valeur de $x$ vérifie $E!x$.",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["e-lois", "formaliser"],
      type: "vraifaux",
      affirmation: "La formule $∃x ¬E!x$ peut être vraie : elle dit qu'il y a des choses qui n'existent pas.",
      juste: false,
      pourquoi: "Elle est fausse dans toute structure : $x$ ne parcourt que des existants. Pour parler de ce qui n'existe pas, il faut un autre quantificateur.",
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["regle-univ"],
      type: "validite",
      premisses: ["∀x Fx", "E!a"],
      conclusion: "Fa",
      consigne: "Instanciation libre : cet argument est-il valide ?",
      explication: "Avec la prémisse d'existence, $a$ est l'un des objets que parcourt $∀x$.",
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["regle-exist"],
      type: "validite",
      premisses: ["Fa", "E!a"],
      conclusion: "∃x Fx",
      consigne: "Généralisation libre : cet argument est-il valide ?",
      explication: "Avec $E!a$, l'objet $a$ est un existant $F$ : il y a des $F$.",
    },
    {
      id: "e07",
      niveau: 2,
      notions: ["regle-univ", "e-lois"],
      type: "validite",
      premisses: ["∀x Rxx", "E!a"],
      conclusion: "Raa",
      consigne: "On instancie une variable répétée : est-ce valide ?",
      explication: "L'instanciation libre s'applique à chaque occurrence de $x$ : $Rxx$ devient $Raa$ avec $E!a$.",
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["regle-univ"],
      type: "validite",
      premisses: ["∀x ∀y Rxy", "E!a"],
      conclusion: "Rab",
      consigne: "Cet argument est-il valide ?",
      explication: "Il manque $E!b$ : la deuxième instanciation, sur $b$, est refusée. Avec $E!a$ seul, on ne peut pas conclure sur $b$.",
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["regle-univ", "regle-exist"],
      type: "validite",
      premisses: ["∀x ∀y Rxy", "E!a", "E!b"],
      conclusion: "Rab",
      consigne: "Et avec les deux prémisses d'existence ?",
      explication: "On instancie deux fois, chaque fois avec la prémisse d'existence correspondante.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["regle-exist"],
      type: "validite",
      premisses: ["∃x Rax"],
      conclusion: "∃y ∃x Rxy",
      consigne: "On généralise sur $a$ : est-ce valide en logique libre positive ?",
      explication: "Un objet hors du domaine d'existants peut être en relation $R$ avec un existant. Sans $E!a$, on ne peut pas faire de $a$ une valeur de $x$.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["relativisation"],
      type: "equivalence",
      a: "∀x Fx",
      b: "∀x(E!x → Fx)",
      consigne: "Ces formules sont-elles équivalentes en logique libre ?",
      explication: "La restriction à **E!** ne change rien : $x$ ne parcourt déjà que les existants.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["relativisation"],
      type: "equivalence",
      a: "∃x Fx",
      b: "∃x(E!x ∧ Fx)",
      consigne: "Même question pour $∃$.",
      explication: "Le conjoint $E!x$ est toujours vrai, il est redondant.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["inclusive", "e-lois"],
      type: "validite",
      premisses: [],
      conclusion: "∀x ∃y y = x",
      consigne: "« Tout existant est identique à quelque chose » : valide en logique libre universelle ?",
      explication: "Oui, même dans un domaine vide : chaque existant $x$ est lui-même le témoin de $∃y y = x$, et un universel sans existant est vrai à vide. À comparer avec $∃x x = a$, qui n'est pas valide.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["inclusive", "classique"],
      type: "validite",
      premisses: ["∃x E!x"],
      conclusion: "∀x Fx → ∃x Fx",
      consigne: "Et si l'on ajoute que le domaine n'est pas vide ?",
      explication: "Avec la prémisse $∃x E!x$, le contre-modèle à domaine vide est écarté : la loi classique redevient valide.",
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["formaliser"],
      type: "formaliser",
      phrase: "Ni Vulcain ni Pégase n'existent.",
      dictionnaire: { "E!": "x existe", vulcain: "Vulcain", pégase: "Pégase" },
      attendue: "¬E!vulcain ∧ ¬E!pégase",
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["formaliser"],
      type: "formaliser",
      phrase: "Si Vulcain existe, alors c'est une planète.",
      dictionnaire: { "E!": "x existe", Planète: "x est une planète", vulcain: "Vulcain" },
      attendue: "E!vulcain → Planète(vulcain)",
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-existence"
      ],
      "type": "qcm",
      "question": "Parmi ces formules, laquelle dit que le terme a désigne un existant ?",
      "options": [
        {
          "t": "E!a, ou de façon équivalente ∃x x = a",
          "juste": true,
          "pourquoi": "E! porte sur le terme a ; ∃x x = a dit qu'il y a quelque chose d'identique à a."
        },
        {
          "t": "∃x Fx",
          "pourquoi": "Elle dit qu'il y a des F ; elle ne parle pas du terme a."
        },
        {
          "t": "∃!x Fx",
          "pourquoi": "Elle compte les F."
        },
        {
          "t": "∀x E!x",
          "pourquoi": "Elle est valide : toute valeur d'une variable existe ; elle ne dit rien de a."
        }
      ]
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["perdues", "inclusive"],
      type: "validite",
      premisses: [],
      conclusion: "∃x(Fx → ∀y Fy)",
      consigne: "Le « buveur » reste-t-il un théorème en logique libre universelle ?",
      explication: "Dans un domaine vide, un existentiel est faux, donc le buveur aussi. Il faut la prémisse $∃x E!x$.",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["perdues", "inclusive"],
      type: "validite",
      premisses: ["∃x E!x"],
      conclusion: "∃x(Fx → ∀y Fy)",
      consigne: "Avec $∃x E!x$ ?",
      explication: "Si le domaine n'est pas vide, on reprend la preuve classique : si tout est $F$, n'importe quel existant convient ; sinon, un existant non $F$ rend l'implication vraie.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["perdues"],
      type: "validite",
      premisses: [],
      conclusion: "∀x(Fx → ∃y Fy)",
      consigne: "Cette autre formule est-elle un théorème ?",
      explication: "Oui : la variable $x$ est un existant, et c'est lui-même le témoin de $∃y Fy$ quand $Fx$ est vraie.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["perdues", "inclusive"],
      type: "validite",
      premisses: ["∀x P"],
      conclusion: "P",
      consigne: "$P$ est une phrase où $x$ n'apparaît pas. Cet argument est-il valide ?",
      explication: "Non : dans un domaine vide, $∀x P$ est vraie même si $P$ est fausse.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["perdues", "inclusive"],
      type: "validite",
      premisses: ["∃x P"],
      conclusion: "P",
      consigne: "Et cet argument ?",
      explication: "Oui : si $∃x P$ est vraie, il y a un existant, et $P$ est vraie pour lui, donc vraie tout court puisque $x$ n'y figure pas.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["inclusive", "dn-libre"],
      type: "validite",
      premisses: ["¬∃x E!x"],
      conclusion: "¬∃x Fx",
      consigne: "Si rien n'existe, rien n'est $F$ : valide ?",
      explication: "Oui : un existentiel est faux dans un domaine vide.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["e-lois"],
      type: "validite",
      premisses: ["a = b", "E!a"],
      conclusion: "E!b",
      consigne: "Cet argument est-il valide ?",
      explication: "Si $a$ et $b$ désignent le même objet, ils ont le même statut d'existence.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["dn-libre", "regle-univ"],
      type: "qcm",
      question: "Dans la règle ∀I libre, pour obtenir $∀x φ(x)$, que suppose-t-on pour le nom neuf $a$ ?",
      options: [
        { t: "L'hypothèse $E!a$, déchargée à la fin.", juste: true, pourquoi: "On prouve $φ(a)$ pour un existant quelconque, d'où la généralité." },
        { t: "Rien : il suffit que $a$ soit neuf.", pourquoi: "C'est la règle classique. Elle serait fautive en logique libre : un nom neuf peut désigner un objet hors du domaine d'existants." },
        { t: "L'hypothèse $∃x E!x$.", pourquoi: "Cela ne dit rien de $a$ lui-même." },
        { t: "La prémisse $¬E!a$.", pourquoi: "Ce serait supposer que $a$ n'existe pas, ce qui interdit la généralisation sur les existants." },
      ],
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-existence"
      ],
      "type": "vraifaux",
      "affirmation": "∃x Fx entraîne ∃!x Fx : s'il y a un F, il n'y en a qu'un.",
      "juste": false,
      "pourquoi": "∃x Fx dit qu'il y a au moins un F ; ∃!x Fx ajoute qu'il y en a au plus un. Il suffit de deux F distincts pour que la première soit vraie et la seconde fausse."
    },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes-existence"
      ],
      "type": "vraifaux",
      "affirmation": "Avec le principe de Lambert, E!(ιx φ) équivaut à ∃!x φ : la description existe quand un, et un seul, existant vérifie φ.",
      "juste": true,
      "pourquoi": "C'est l'énoncé du théorème du chapitre « Les descriptions définies » : la description désigne un existant exactement quand φ a une instance unique."
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["dn-libre", "regle-exist"],
      type: "qcm",
      question: "Dans ∃E libre, que suppose-t-on pour le témoin $a$ ?",
      options: [
        { t: "Les deux hypothèses $E!a$ et $φ(a)$, avec $a$ neuf et absent de la conclusion.", juste: true, pourquoi: "Le témoin est un existant (car les quantificateurs parcourent les existants) et il vérifie $φ$." },
        { t: "Seulement $φ(a)$, avec $a$ neuf.", pourquoi: "Il manque l'existence du témoin : la preuve classique n'en a pas besoin, la preuve libre oui, pour pouvoir réutiliser les règles libres sur $a$." },
        { t: "Seulement $E!a$.", pourquoi: "On perd la propriété $φ$ du témoin, seule information de $∃x φ(x)$." },
        { t: "$¬E!a$ et $φ(a)$.", pourquoi: "Un témoin d'un existentiel libre est un existant, pas un non-existant." },
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["classique"],
      type: "validite",
      premisses: ["∃x E!x", "E!a"],
      conclusion: "∀x Fx → Fa",
      consigne: "Les prémisses de rétablissement donnent-elles ce théorème classique ?",
      explication: "Sous $∃x E!x$ et $E!a$, la structure est classique pour cette formule.",
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["classique", "e-def"],
      type: "validite",
      premisses: ["E!a", "∃x E!x"],
      conclusion: "∃x x = a",
      consigne: "Retrouve-t-on le théorème classique $∃x x = a$ ?",
      explication: "Oui : avec $E!a$, $a$ est un existant identique à lui-même, donc $∃x x = a$.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["inclusive", "regle-exist"],
      type: "validite",
      premisses: ["∀x(x = a)", "E!a"],
      conclusion: "∃x ∀y y = x",
      consigne: "Si tout est identique à $a$ et que $a$ existe, y a-t-il un existant auquel tout existant est identique ?",
      explication: "Oui : $a$ est un existant et tout existant lui est identique ; $a$ est le témoin de l'existentiel. Sans $E!a$, le domaine pourrait être vide et la conclusion fausse.",
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["formaliser", "relativisation"],
      type: "formaliser",
      phrase: "Si le dragon existe, alors tout ce qui existe est effrayé.",
      dictionnaire: { "E!": "x existe", Effrayé: "x est effrayé", dragon: "le dragon" },
      attendue: "E!dragon → ∀x Effrayé(x)",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["formaliser", "e-lois"],
      type: "formaliser",
      phrase: "Le dragon n'existe pas, mais il est effrayant.",
      dictionnaire: { "E!": "x existe", Effrayant: "x est effrayant", dragon: "le dragon" },
      attendue: "¬E!dragon ∧ Effrayant(dragon)",
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["classique", "relativisation"],
      type: "qcm",
      question: "Dans la traduction de la logique libre vers la logique classique, que devient $∃x Fx ∧ ¬E!a$ ?",
      options: [
        { t: "$∃x(D(x) ∧ Fx) ∧ ¬D(a)$, avec $D$ un prédicat ordinaire.", juste: true, pourquoi: "On relativise le quantificateur et on remplace $E!a$ par $D(a)$." },
        { t: "$∃x Fx ∧ ¬D(a)$, sans relativiser.", pourquoi: "Le quantificateur doit être relativisé : en logique classique, $∃x$ parcourt le domaine entier, extérieur compris." },
        { t: "$∀x(D(x) → Fx) ∧ D(a)$.", pourquoi: "On a changé le quantificateur et la polarité de $E!a$." },
        { t: "$∃x Fx ∧ ¬∃x x = a$.", pourquoi: "Cette formule reste classique : $∃x x = a$ y est un théorème, donc $¬∃x x = a$ contredit tout." },
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["dn-libre", "inclusive"],
      type: "validite",
      premisses: ["¬∃x E!x"],
      conclusion: "∀x(Fx ∧ ¬Fx)",
      consigne: "Si rien n'existe, tout existant est contradictoire : valide ?",
      explication: "Oui : un universel est vrai à vide. La preuve libre introduit $E!a$, en tire une contradiction avec la prémisse, puis conclut par ∀I libre.",
    },
  ],
};
