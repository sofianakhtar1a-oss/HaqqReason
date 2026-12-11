import type { Chapitre } from "../types";

export const kripke: Chapitre = {
  id: "kripke",
  titre: "Kripke et la vérité partielle",
  resume: "La théorie de Kripke (1975) : prédicat de vérité partiel, schéma de Kleene fort, points fixes, phrases fondées et non fondées, vengeance ; les révisions de Gupta et Belnap et la logique LP en regard.",
  notions: [
    { id: "motivation", nom: "Pourquoi une vérité partielle : les limites de la hiérarchie" },
    { id: "partiel", nom: "Prédicat de vérité partiel : extension et anti-extension" },
    { id: "kleene", nom: "Le schéma de Kleene fort" },
    { id: "saut", nom: "L'opération de saut et la construction par stades" },
    { id: "pointfixe", nom: "Les points fixes et leur existence" },
    { id: "fonde", nom: "Phrases fondées et non fondées" },
    { id: "paradoxal", nom: "Paradoxal, non fondé, Véridique : trois statuts" },
    { id: "schemaT", nom: "Ce que devient le schéma de vérité" },
    { id: "vengeance", nom: "La vengeance et le fantôme de Tarski" },
    { id: "variantes", nom: "Variantes : supervaluations, Kleene faible, points fixes intrinsèques" },
    { id: "revision", nom: "La théorie de la révision (Gupta et Belnap, 1993)" },
    { id: "lp", nom: "La version duale : LP et le dialethéisme" },
    {
      "id": "signes-kripke",
      "nom": "T, ½ et les extensions : le prédicat de vérité de Kripke et les mêmes lettres ailleurs"
    },
  ],
  sections: [
    {
      id: "motivation",
      titre: "Un langage qui parle de sa propre vérité",
      blocs: [
        {
          b: "histoire",
          titre: "Kripke, 1975",
          t: "Saul Kripke publie « Outline of a Theory of Truth » dans le *Journal of Philosophy* en 1975. Il part d'une critique de la hiérarchie de Tarski et propose une théorie où **un seul prédicat « vrai »** s'applique à toutes les phrases du langage, y compris celles qui l'emploient, au prix de laisser certaines phrases **sans valeur de vérité**. L'outil technique est celui de la théorie de la récursion : des points fixes d'opérateurs monotones.",
        },
        {
          b: "p",
          t: "Le chapitre précédent a montré les limites de la hiérarchie : le niveau d'une phrase ordinaire n'est pas connu d'avance, des phrases innocentes se voient interdites. Kripke garde l'idée qu'il existe un **noyau** de phrases dont la vérité s'établit « de proche en proche » à partir des faits, et il en tire la notion centrale de phrase **fondée** : la vérité d'une phrase sur la vérité est fondée sur celle de phrases qui ne parlent pas de vérité, ou dont la vérité elle-même est fondée.",
        },
        {
          "b": "rem",
          "titre": "T chez Kripke, V chez Tarski : même mot, deux théories",
          "t": "Le prédicat $T$ de ce chapitre est le prédicat de vérité (le V du chapitre sur Tarski). La différence n'est pas dans la lettre mais dans la théorie : chez Tarski, il y a **une infinité** de prédicats V₀, V₁, … **bivalents**, chacun pour un niveau ; chez Kripke, il y a **un seul** T, **partiel** (trois valeurs : vrai, faux, indéterminé). Ce $T$ ne doit pas être confondu avec les constantes t et ⊤ (« le vrai ») ni avec T et t de la logique de la pertinence, dont c'est le rôle d'être des « vérités logiques »."
        },
        {
          b: "ex",
          titre: "ce qui est fondé, ce qui ne l'est pas",
          t: [
            "« La neige est blanche » ne parle pas de vérité : elle est vraie ou fausse par les faits. « « La neige est blanche » est vraie » est fondée : sa valeur se lit sur celle de la phrase citée.",
            "« Cette phrase est vraie » et « cette phrase est fausse » ne peuvent pas être fondées : pour savoir ce qu'elles valent, il faut déjà savoir ce qu'elles valent. Mais le Véridique n'est pas paradoxal comme le Menteur, voir plus loin.",
          ],
        },
      ],
    },
    {
      id: "kleene",
      titre: "Valeur partielle et schéma de Kleene fort",
      blocs: [
        {
          b: "def",
          titre: "prédicat de vérité partiel",
          t: "Soit $L$ un langage du premier ordre assez riche pour parler de sa propre syntaxe (arithmétique, par exemple), auquel on ajoute un prédicat $T$. On interprète $T$ de façon **partielle** par une paire d'ensembles de phrases *(S₁, S₂)* : l'**extension** $S₁$ (les phrases dont on dit qu'elles tombent sous $T$, c'est-à-dire les phrases vraies) et l'**anti-extension** $S₂$ (celles dont on dit qu'elles n'y tombent pas : les phrases fausses, et ce qui n'est pas une phrase). Les phrases hors de $S₁ ∪ S₂$ sont **indéterminées**.",
        },
        {
          b: "p",
          t: "Avec un prédicat partiel, une phrase peut avoir trois statuts : vraie, fausse, indéterminée. Pour calculer la valeur d'une phrase composée, Kripke retient le **schéma de Kleene fort** : on donne une valeur à une phrase composée **dès que les valeurs connues suffisent** à la fixer. Les trois valeurs sont notées 1 (vrai), 0 (faux), ½ (indéterminé) ; voir le chapitre « Les logiques de Kleene et de Bochvar » de la logique « Logiques à plusieurs valeurs » pour le détail.",
        },
        {
          b: "matrice",
          matrice: "K3",
          operateurs: ["et", "ou", "imp"],
          legende: "Les tables de Kleene fort. Une conjonction est fausse dès qu'un conjoint est faux (même si l'autre est indéterminé) ; une disjonction est vraie dès qu'un disjoint est vrai.",
        },
        {
          b: "ex",
          titre: "pourquoi « fort »",
          t: "Dans le schéma fort, « (cette phrase est vraie) ou (2 + 2 = 4) » est vraie : le second disjoint est vrai, l'indétermination du premier ne compte pas. De même « (cette phrase est vraie) et (2 + 2 = 5) » est fausse. Dans la variante « faible » (Bochvar), toute indétermination d'une composante rend le tout indéterminé.",
        },
        {
          b: "piege",
          titre: "le tiers exclu devient indéterminé, non faux",
          t: "Dans ce schéma, si $p$ vaut ½, alors $p ∨ ¬p$ vaut ½ : le tiers exclu n'est plus une tautologie. Mais il ne devient pas faux. La théorie n'affirme pas non plus la négation du tiers exclu : elle s'abstient. Ne confonds jamais « n'est pas vrai » avec « est faux ».",
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["p ∨ ¬p", "p ↔ ¬p", "p → p"],
          colonnes: "finales",
          legende: "Trois formules sur une phrase indéterminée ($p$ vaut ½). Aucune ne prend la valeur 1 : ni le tiers exclu, ni le Menteur $p ↔ ¬p$, ni même $p → p$ n'est vérifié. Mais aucune ne prend 0.",
        },
      ],
    },
    {
      id: "construction",
      titre: "La construction : saut, stades, points fixes",
      blocs: [
        {
          b: "p",
          t: "On construit l'interprétation de $T$ **par stades**. On part de l'interprétation la plus ignorante, où $T$ est vide de tous côtés : $T$ n'est vrai de rien, faux de rien. On calcule alors la valeur de chaque phrase selon Kleene. Les phrases qui ont maintenant une valeur nous donnent une meilleure interprétation de $T$ : on la met à jour, et on recommence.",
        },
        {
          b: "def",
          titre: "l'opération de saut",
          t: [
            "À toute interprétation partielle *(S₁, S₂)* de $T$, on associe une nouvelle interprétation, son **saut** *Φ(S₁, S₂) = (S₁′, S₂′)* :",
            "– $S₁′$ est l'ensemble des phrases **vraies** dans le modèle muni de *(S₁, S₂)* ;",
            "– $S₂′$ est l'ensemble des phrases **fausses** dans ce modèle, avec tout ce qui n'est pas une phrase.",
          ],
        },
        {
          b: "thm",
          nom: "Monotonie",
          t: "Si *(S₁, S₂)* est contenue dans *(R₁, R₂)* (c'est-à-dire $S₁ ⊆ R₁$ et $S₂ ⊆ R₂$ : la seconde sait au moins tout ce que sait la première), alors le saut de la première est contenu dans celui de la seconde.",
          preuve: "Avec plus d'information sur $T$, une phrase qui avait une valeur dans le schéma de Kleene fort la garde : les valeurs données par le schéma ne changent jamais en passant de ½ à une valeur classique, elles ne font que se préciser. Voilà le sens de « fort ». Avec le schéma faible aussi la monotonie vaut ; avec le schéma classique (avec négation externe), non.",
        },
        {
          b: "thm",
          nom: "Existence de points fixes (Kripke, 1975)",
          t: "Il existe des interprétations *(S₁, S₂)* qui sont leur propre saut : *Φ(S₁, S₂) = (S₁, S₂)*. Ce sont les **points fixes**. Il existe un plus petit point fixe, le **point fixe minimal**.",
          preuve: "On itère le saut à partir de l'interprétation vide : on obtient une suite croissante, qu'on prolonge aux ordinaux limites en prenant les unions. La monotonie assure que la suite croît ; comme il n'y a qu'un ensemble de phrases (un nombre dénombrable), elle s'arrête à un ordinal dénombrable. Le résultat est le plus petit point fixe. D'autres points fixes existent aussi (ils sont étudiés par Kripke comme extensions du minimal).",
        },
        {
          b: "p",
          t: "Un point fixe a la propriété remarquable que $T$ se comporte **exactement comme la vérité de ce langage**. Dans un point fixe, une phrase $φ$ et la phrase « $φ$ est vraie » ont **la même valeur**. Le prédicat « vrai » est donc *transparent* : on peut remplacer l'un par l'autre dans tous les contextes (non intensionnels). La théorie réalise l'idée naïve de la vérité sans rien rejeter des principes de substitution.",
        },
        {
          b: "ex",
          titre: "les stades du point fixe minimal",
          t: [
            "Stade 0 : $T$ est indéterminé de tout ; seules sont évaluées les phrases qui ne contiennent pas $T$. Ainsi « la neige est blanche » est vraie dès le stade 0.",
            "Stade 1 : « « la neige est blanche » est vraie » devient vraie.",
            "Stade 2 : « « « la neige est blanche » est vraie » est vraie » devient vraie. Le numéro du stade est la **profondeur** de la chaîne de citations.",
          ],
        },
        {
          b: "p",
          t: "On voit ici le lien avec Tarski : au point fixe minimal, le stade 0 joue le rôle de $L₀$, le stade 1 celui de $L₁$, etc., mais avec **un seul prédicat** qui s'applique à toutes les phrases. La hiérarchie n'est plus dans le langage : elle est dans la construction.",
        },
      ],
    },
    {
      id: "fonde",
      titre: "Fondées, non fondées, paradoxales",
      blocs: [
        {
          b: "def",
          titre: "phrase fondée",
          t: "Une phrase est **fondée** (*grounded*) si elle a une valeur de vérité (vraie ou fausse) dans le **point fixe minimal**. Elle est **non fondée** dans le cas contraire : sa valeur n'est jamais déterminée à partir des faits.",
        },
        {
          b: "def",
          titre: "phrase paradoxale",
          t: "Une phrase est **paradoxale** si elle n'a de valeur dans **aucun** point fixe : on ne peut la rendre vraie ni fausse de façon cohérente. Une phrase non fondée n'est pas pour autant paradoxale.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le Menteur", t: "« Cette phrase n'est pas vraie » (ou « fausse »). Il n'a de valeur dans aucun point fixe : il est **paradoxal**, donc non fondé. Dans le point fixe minimal, il est indéterminé." },
            { titre: "Le Véridique", t: "« Cette phrase est vraie. » Il est indéterminé dans le point fixe minimal (non fondé), mais il existe des points fixes où il est vrai et d'autres où il est faux : il n'est **pas paradoxal**." },
            { titre: "Les cycles", t: "Le cycle de Jourdain est paradoxal ; le double Véridique (« l'autre est vraie », « l'autre est vraie ») est non fondé mais cohérent." },
            { titre: "Une phrase fondée sur la vérité", t: "« Si la neige est blanche, alors « la neige est blanche » est vraie » est fondée et vraie. Une phrase comme « toutes les phrases de cette page sont vraies » peut être fondée selon ce que dit le reste de la page." },
          ],
        },
        {
          b: "table-n",
          matrice: "K3",
          f: ["p ↔ ¬p", "p ↔ p"],
          colonnes: "finales",
          legende: "Le Menteur ($p ↔ ¬p$) et le Véridique ($p ↔ p$) avec $p$ indéterminé : tous deux valent ½ au point fixe minimal. Ce qui les distingue n'est pas leur valeur au minimum, mais l'existence ou non d'un point fixe qui leur donne une valeur.",
        },
        {
          b: "p",
          t: "Pour distinguer plus finement, Kripke considère les **points fixes intrinsèques** : ceux qui ne contredisent aucun autre point fixe (si un point fixe dit qu'une phrase est vraie, aucun point fixe ne la dit fausse). Le plus grand point fixe intrinsèque est une extension utile du minimal : le Véridique y reste indéterminé, car on pourrait le dire vrai ou faux. Le Menteur reste hors de tous.",
        },
        {
          b: "rem",
          t: "L'ensemble des phrases fondées vraies est très complexe : sa définition fait appel à des quantifications sur des ensembles (il est « Π¹₁-complet », résultat de Burgess). Ce n'est pas calculable, et cela rend compte de la difficulté de la vérité : savoir qu'une phrase est fondée peut nécessiter de parcourir une infinité d'étapes.",
        },
        {
          b: "rem",
          titre: "il n'y a pas de point fixe total",
          t: "Aucun point fixe ne donne une valeur à toutes les phrases : le Menteur n'en a dans aucun. On ne peut donc pas retrouver, par cette construction, une vérité classique pour tout le langage : c'est le théorème de Tarski, vu de l'intérieur, et la raison pour laquelle la théorie accepte des phrases sans valeur.",
        },
        {
          b: "retenir",
          t: [
            "Un seul prédicat de vérité, interprété partiellement ; schéma de Kleene fort ; le saut est monotone.",
            "Il y a un plus petit point fixe ; ses phrases décidées sont les phrases fondées.",
            "Menteur : paradoxal. Véridique : non fondé mais non paradoxal. Phrases de la neige et leurs citations : fondées.",
          ],
        },
      ],
    },
    {
      id: "schema-vengeance",
      titre: "Ce qu'on perd, ce qui revient",
      blocs: [
        {
          b: "h",
          t: "Le schéma de vérité",
        },
        {
          b: "p",
          t: "Dans le point fixe minimal, $φ$ et « $φ$ est vraie » ont toujours la même valeur : le schéma de vérité est **vrai comme règle d'intersubstitution**. Mais le biconditionnel « « $φ$ » est vraie si et seulement si $φ$ » n'est **pas valide** : pour le Menteur $λ$, les deux côtés valent ½, et le biconditionnel de Kleene vaut ½, non 1. La théorie peut donc dire de n'importe quelle phrase ce que dit la vérité, mais n'a pas, pour elle, le biconditionnel comme thèse.",
        },
        {
          b: "p",
          t: "Il y a une autre perte : le **tiers exclu** n'est plus valide, ni les autres tautologies classiques qui exigent que chaque formule soit vraie ou fausse. Les raisonnements de la logique ordinaire restent valides dans les cas non paradoxaux, mais la logique de la théorie est celle de Kleene fort, qui n'a **aucune tautologie** (toute formule vaut ½ sous la valuation constante ½).",
        },
        {
          b: "h",
          t: "La vengeance : le fantôme de Tarski",
        },
        {
          b: "p",
          t: "Dans le métalangage de la théorie, on dit : « le Menteur n'est pas vrai ». Mais cette phrase n'est pas dans le langage-objet : si on pouvait l'y écrire avec un connecteur « n'est pas vrai » qui se lit comme **non vrai** (c'est-à-dire faux ou indéterminé), on obtiendrait un **Menteur renforcé** : « cette phrase n'est pas vraie (au sens exclusif) ». Le langage de Kripke a une négation seulement **interne** : *¬T(φ)* est vrai si $φ$ est fausse, indéterminé si $φ$ l'est. Il ne peut pas dire « $φ$ n'est ni vraie ni fausse ».",
        },
        {
          b: "histoire",
          titre: "« Le fantôme de la hiérarchie de Tarski »",
          t: "Kripke l'a écrit lui-même dans l'article : la théorie ne résout pas tout. Le métalangage, où l'on dit que le Menteur est « non fondé » ou « indéterminé », est une sorte de niveau supérieur ; « le fantôme de la hiérarchie de Tarski nous hante toujours » (traduction libre). Il propose de voir les niveaux comme **ceux du métalangage de la théorie**, non ceux du langage ordinaire : le langage ordinaire n'a pas à dire sa propre théorie.",
        },
        {
          b: "p",
          t: "Cette vengeance est le même problème que celui qu'a rencontré Dawānī dans la tradition arabe : un trou de vérité qu'on veut dire dans le langage même. Elle a une réponse en deux temps. Elle est sans effet si on ne dit pas « cette phrase est indéterminée » dans le langage. Si on le veut, on peut ajouter à la théorie un conditionnel plus fort (Field, 2008) qui valide le schéma-T, au prix de renoncer à d'autres principes. Cette ligne d'étude est le terrain actuel de la recherche sur la vérité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Supervaluations", t: "Une phrase est vraie si elle est vraie dans toutes les **complétions classiques** de l'interprétation partielle. Avec cette méthode (van Fraassen, 1966 ; appliquée à la vérité en 1970 ; Kripke la mentionne comme variante), les lois classiques restent valides (le tiers exclu est vrai : $p ∨ ¬p$ est vraie même si $p$ n'a pas de valeur) mais la compositionnalité s'altère." },
            { titre: "Kleene faible", t: "Toute composante indéterminée rend le tout indéterminé (Bochvar). La monotonie reste, mais « (indéterminé) ∨ (vrai) » perd sa valeur : moins de phrases ont une valeur." },
            { titre: "Points fixes intrinsèques", t: "Définis plus haut. Le plus grand d'entre eux est, pour Kripke, un bon candidat pour représenter la vérité du langage ordinaire." },
          ],
        },
      ],
    },
    {
      id: "revision",
      titre: "Les révisions de Gupta et Belnap",
      blocs: [
        {
          b: "histoire",
          titre: "Gupta et Belnap, 1993",
          t: "Anil Gupta et, indépendamment, Hans Herzberger (1982), puis Gupta et Nuel Belnap dans *The Revision Theory of Truth* (1993), proposent une théorie rivale : on **garde la logique classique** et la bivalence, et l'on analyse la vérité comme une notion **circulaire**, définie par le schéma lui-même.",
        },
        {
          b: "p",
          t: "Idée : on part d'une **hypothèse arbitraire** sur l'extension de « vrai » (un ensemble de phrases). Cette hypothèse est classique : chaque phrase est dans l'extension ou n'y est pas. On la **révise** : la nouvelle hypothèse est l'ensemble des phrases qui sont vraies *sous* l'ancienne. On recommence, sans fin. Une phrase est **stablement vraie** si, à partir d'un certain rang, elle appartient à toutes les hypothèses successives, quelle que soit l'hypothèse de départ.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Phrases de la neige", t: "Les phrases qui ne parlent pas de vérité sont stables à tous les rangs ; leurs citations le deviennent après quelques révisions : stablement vraies." },
            { titre: "Le Menteur", t: "Il **oscille** : s'il est dans l'hypothèse, la révision l'en retire ; s'il n'y est pas, la révision l'y remet. Il n'est jamais stable : il n'est ni stablement vrai ni stablement faux." },
            { titre: "Le Véridique", t: "Il est **stable dans les deux sens** selon l'hypothèse de départ : si on le met dans l'hypothèse, il y reste ; si on l'en exclut, il en reste exclu." },
          ],
        },
        {
          b: "p",
          t: "La théorie de la révision se distingue de celle de Kripke. Elle garde la bivalence à chaque étape, et la logique classique (aucun trou). En contrepartie, elle renonce à une extension fixe pour « vrai » : la vérité est une notion **instable** pour les phrases paradoxales. Comme celle de Kripke, elle ne valide pas sans restriction le biconditionnel « « $φ$ » est vraie si et seulement si $φ$ ».",
        },
      ],
    },
    {
      id: "lp",
      titre: "L'autre solution : la vérité inconsistante",
      blocs: [
        {
          b: "p",
          t: "La construction de Kripke ne dépend pas de ce que ½ veut dire. On peut lire ½ non comme « indéterminé » (ni vrai ni faux), mais comme « vrai **et** faux » : c'est la logique **LP** de Priest, où les valeurs désignées sont « vrai » et « les deux ». Les tables sont les mêmes que K3 ; la différence est dans les valeurs qu'on conserve dans une inférence.",
        },
        {
          b: "table-n",
          matrice: "LP",
          f: ["p ∨ ¬p", "p ↔ ¬p"],
          colonnes: "finales",
          legende: "Dans LP, avec $p$ valant B (« les deux »), le Menteur vaut B, valeur désignée : il est vrai, et aussi faux. Le tiers exclu est vrai (valeur B ou V).",
        },
        {
          b: "p",
          t: "Le Menteur de Priest est **vrai et faux** : c'est le dialethéisme, déjà esquissé dans la tradition arabe par al-Baghdādī. LP garde donc le tiers exclu, et le schéma de vérité comme biconditionnel (sous une lecture adaptée du conditionnel), mais perd l'**explosion** : de $p$ et $¬p$ on ne tire pas $q$. Voir les chapitres « La logique LP de Priest » et « Le dialethéisme » de la logique « Logiques paraconsistantes ». Le Menteur renforcé et la vengeance contre le dialethéisme y sont aussi discutés.",
        },
        {
          b: "rem",
          t: "K3 et LP sont **duales** : elles ont les mêmes tables mais pas les mêmes valeurs désignées. Les tautologies de LP sont celles de la logique classique ; K3 n'en a aucune. À l'inverse, K3 valide l'explosion et le modus ponens ; LP valide le tiers exclu mais pas le modus ponens pour le conditionnel matériel.",
        },
        {
          b: "retenir",
          t: [
            "Kripke : un seul prédicat de vérité, partiel ; logique de Kleene fort ; points fixes ; phrases fondées ; le Menteur est paradoxal, le Véridique non fondé.",
            "Prix à payer : plus de tiers exclu, plus de biconditionnel T valide ; la vengeance subsiste dans le métalangage.",
            "Gupta-Belnap : logique classique, vérité par révisions ; le Menteur oscille. LP : le Menteur est vrai et faux.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "r01", niveau: 1, notions: ["motivation"], type: "qcm",
      question: "Quelle différence essentielle entre Kripke (1975) et Tarski (1933) ?",
      options: [
        { t: "Kripke garde un seul prédicat de vérité pour tout le langage, au prix de laisser certaines phrases sans valeur.", juste: true, pourquoi: "Tarski stratifie en niveaux ; Kripke n'a pas de niveaux dans le langage." },
        { t: "Kripke prouve que le Menteur est vrai.", pourquoi: "Non : il est indéterminé au point fixe minimal." },
        { t: "Kripke rejette la logique classique pour le premier ordre.", pourquoi: "Il utilise un langage classique, avec un prédicat partiel." },
        { t: "Kripke n'emploie pas de point fixe.", pourquoi: "C'est son outil central." },
      ],
    },
    {
      id: "r02", niveau: 1, notions: ["partiel"], type: "qcm",
      question: "Dans une interprétation partielle du prédicat $T$ par *(S₁, S₂)*, que sont $S₁$ et $S₂$ ?",
      options: [
        { t: "L'extension (les phrases dont on dit qu'elles sont vraies) et l'anti-extension (celles dont on dit qu'elles ne le sont pas).", juste: true, pourquoi: "Les phrases hors de leur union sont indéterminées." },
        { t: "Deux copies de la même liste.", pourquoi: "Elles sont disjointes." },
        { t: "Les phrases démontrables et réfutables.", pourquoi: "C'est de la syntaxe, non de la sémantique partielle." },
        { t: "Les phrases du métalangage et du langage-objet.", pourquoi: "Ce n'est pas le sens." },
      ],
    },
    {
      id: "r03", niveau: 1, notions: ["kleene"], type: "valeur-n",
      matrice: "K3", formule: "p ∨ q", valuation: { p: "0", q: "½" },
      consigne: "Dans le schéma de Kleene fort, quelle est la valeur de $p ∨ q$ quand $p$ est faux et $q$ indéterminé ?",
    },
    {
      id: "r05", niveau: 2, notions: ["kleene"], type: "valeur-n",
      matrice: "K3", formule: "¬(p ∧ q) → r", valuation: { p: "½", q: "1", r: "0" },
      consigne: "Calcule la valeur de $¬(p ∧ q) → r$ dans K3.",
    },
    {
      id: "r07", niveau: 2, notions: ["kleene", "schemaT"], type: "tautologie-n",
      matrice: "K3", formule: "p ∨ ¬p",
      consigne: "Le tiers exclu est-il une tautologie de K3 (toujours de valeur 1) ?",
      explication: "Non : avec $p$ valant ½, $p ∨ ¬p$ vaut ½.",
    },
    {
      id: "r08", niveau: 2, notions: ["kleene", "schemaT"], type: "tautologie-n",
      matrice: "K3", formule: "¬(p ∧ ¬p)",
      consigne: "Le principe de non-contradiction $¬(p ∧ ¬p)$ est-il une tautologie de K3 ?",
      explication: "Non : avec $p$ valant ½, $p ∧ ¬p$ vaut ½, donc sa négation aussi. K3 n'a aucune tautologie.",
    },
    {
      id: "r09", niveau: 2, notions: ["saut"], type: "nombre",
      question: "Au point fixe minimal, à quel stade la phrase « « « la neige est blanche » est vraie » est vraie » (deux niveaux de citation de la vérité) devient-elle vraie ? (Le stade 0 évalue les phrases sans $T$.)",
      reponse: 2,
      pourquoi: "Stade 0 : « la neige est blanche ». Stade 1 : « « la neige est blanche » est vraie ». Stade 2 : « « « la neige est blanche » est vraie » est vraie ».",
    },
    {
      id: "r10", niveau: 2, notions: ["saut", "pointfixe"], type: "qcm",
      question: "Que veut dire « point fixe » pour le saut *Φ* ?",
      options: [
        { t: "Une interprétation *(S₁, S₂)* telle que *Φ(S₁, S₂) = (S₁, S₂)* : le prédicat se comporte comme la vérité du langage.", juste: true, pourquoi: "Elle est stable par recalcul." },
        { t: "Une phrase qui reste vraie quel que soit le modèle.", pourquoi: "C'est une tautologie, non un point fixe." },
        { t: "Un monde de Kripke qui ne change pas.", pourquoi: "Confusion avec la sémantique modale de Kripke." },
        { t: "Une phrase qui parle d'elle-même.", pourquoi: "C'est l'auto-référence, un autre sujet." },
      ],
    },
    {
      id: "r11", niveau: 2, notions: ["pointfixe"], type: "vraifaux",
      affirmation: "Le saut est monotone : plus l'interprétation de départ est informée, plus le saut l'est.",
      juste: true,
      pourquoi: "Vrai, grâce au schéma de Kleene fort : passer de ½ à une valeur classique ne change jamais une valeur déjà fixée.",
    },
    {
      id: "r12", niveau: 2, notions: ["fonde"], type: "qcm",
      question: "Qu'est-ce qu'une phrase fondée ?",
      options: [
        { t: "Une phrase qui a une valeur (vraie ou fausse) dans le point fixe minimal.", juste: true, pourquoi: "C'est la définition de Kripke." },
        { t: "Une phrase qui parle d'elle-même.", pourquoi: "Certaines phrases auto-référentes sont fondées (« cette phrase contient cinq mots »)." },
        { t: "Une phrase démontrable.", pourquoi: "La démontrabilité est syntaxique." },
        { t: "Une phrase écrite sur des bases solides.", pourquoi: "Jeu de mots, sans valeur." },
      ],
    },
    {
      id: "r31", niveau: 2, notions: ["partiel"], type: "vraifaux",
      affirmation: "Dans une interprétation partielle de $T$, une phrase qui n'est ni dans l'extension ni dans l'anti-extension est fausse.",
      juste: false,
      pourquoi: "Faux. Elle est **indéterminée** : c'est ce qui distingue l'interprétation partielle d'une interprétation classique, où l'anti-extension est le complément de l'extension.",
    },
    {
      "id": "sk2",
      "niveau": 2,
      "notions": [
        "signes-kripke"
      ],
      "type": "vraifaux",
      "affirmation": "Chez Kripke, le prédicat T est bivalent : toute phrase est vraie ou fausse, comme dans la hiérarchie de Tarski.",
      "juste": false,
      "pourquoi": "Le T de Kripke est partiel : certaines phrases (le Menteur, par exemple) restent indéterminées. C'est précisément ce qui évite le paradoxe sans hiérarchie."
    },
    {
      "id": "sk1",
      "niveau": 2,
      "notions": [
        "signes-kripke"
      ],
      "type": "qcm",
      "question": "Quelle différence entre le V de Tarski et le T de Kripke ?",
      "options": [
        {
          "t": "Une hiérarchie de prédicats bivalents contre un unique prédicat partiel, qui laisse certaines phrases indéterminées",
          "juste": true,
          "pourquoi": "Ce sont deux théories du même mot « vrai » : l'une stratifie, l'autre accepte des lacunes."
        },
        {
          "t": "V est un prédicat, T un connecteur",
          "pourquoi": "T est un prédicat, comme V."
        },
        {
          "t": "V s'applique aux nombres et T aux phrases",
          "pourquoi": "Les deux s'appliquent à des noms de phrases."
        },
        {
          "t": "Aucune : ce sont deux noms d'une même théorie",
          "pourquoi": "Les théories diffèrent (hiérarchie contre point fixe)."
        }
      ]
    },
    {
      id: "r13", niveau: 3, notions: ["fonde", "paradoxal"], type: "qcm",
      question: "Quelle phrase est paradoxale au sens de Kripke (sans valeur dans aucun point fixe) ?",
      options: [
        { t: "Le Menteur : « cette phrase n'est pas vraie ».", juste: true, pourquoi: "Aucun point fixe ne peut lui donner une valeur." },
        { t: "Le Véridique : « cette phrase est vraie ».", pourquoi: "Il a une valeur dans certains points fixes : non fondé mais non paradoxal." },
        { t: "« La neige est blanche ».", pourquoi: "Fondée." },
        { t: "« 2 + 2 = 4 ».", pourquoi: "Fondée." },
      ],
    },
    {
      id: "r14", niveau: 3, notions: ["paradoxal"], type: "vraifaux",
      affirmation: "Toute phrase non fondée est paradoxale.",
      juste: false,
      pourquoi: "Faux. Le Véridique est non fondé (sans valeur au point fixe minimal) mais il a une valeur dans d'autres points fixes : il n'est pas paradoxal.",
    },
    {
      id: "r15", niveau: 3, notions: ["paradoxal", "kleene"], type: "valeur-n",
      matrice: "K3", formule: "p ↔ p", valuation: { p: "½" },
      consigne: "Le Véridique, au point fixe minimal : quelle valeur prend le biconditionnel $p ↔ p$ quand $p$ est indéterminé ?",
    },
    {
      id: "r16", niveau: 3, notions: ["schemaT"], type: "vraifaux",
      affirmation: "Dans le point fixe minimal, le biconditionnel « « $φ$ » est vraie ssi $φ$ » est vrai pour toute phrase $φ$.",
      juste: false,
      pourquoi: "Faux. Pour le Menteur, les deux membres valent ½ et le biconditionnel de Kleene vaut ½. En revanche, $φ$ et « $φ$ est vraie » ont toujours la même valeur : l'intersubstitutivité tient.",
    },
    {
      id: "r17", niveau: 3, notions: ["schemaT", "kleene"], type: "consequence-n",
      matrice: "K3", premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "Dans K3 (valeur désignée : 1 seul), le modus tollens est-il valide ?",
      explication: "Oui : si $¬q$ vaut 1, alors $q$ vaut 0 ; comme $p → q$ vaut $¬p ∨ q$ et vaut 1, $¬p$ vaut 1.",
    },
    {
      id: "r18", niveau: 3, notions: ["kleene", "lp"], type: "consequence-n",
      matrice: "K3", premisses: ["p", "¬p"], conclusion: "q",
      consigne: "Dans K3 (valeur désignée : 1 seul), de $p$ et $¬p$ peut-on conclure $q$ ?",
      explication: "Oui : $p$ et $¬p$ ne valent jamais 1 ensemble, l'inférence est trivialement valide. K3 garde l'explosion ; LP, qui désigne aussi B, la perd (voir le chapitre « La logique LP de Priest »).",
    },
    {
      id: "r21", niveau: 3, notions: ["lp"], type: "valeur-n",
      matrice: "LP", formule: "p ↔ ¬p", valuation: { p: "B" },
      consigne: "Dans LP, quelle valeur prend le Menteur $p ↔ ¬p$ quand $p$ est « les deux » ?",
    },
    {
      id: "r22", niveau: 3, notions: ["lp", "kleene"], type: "vraifaux",
      affirmation: "K3 et LP ont les mêmes tables de vérité, mais pas les mêmes valeurs désignées.",
      juste: true,
      pourquoi: "Vrai : dans K3 seule la valeur 1 est désignée ; dans LP, V et B le sont. C'est ce qui les rend duales.",
    },
    {
      id: "r33", niveau: 3, notions: ["pointfixe", "paradoxal"], type: "vraifaux",
      affirmation: "Il existe un point fixe où toute phrase du langage, Menteur compris, est vraie ou fausse.",
      juste: false,
      pourquoi: "Faux. Dans un tel point fixe, le Menteur serait vrai ou faux, ce qui ramènerait la contradiction. Aucun point fixe ne donne de valeur au Menteur.",
    },
    {
      id: "r34", niveau: 3, notions: ["saut", "paradoxal"], type: "qcm",
      question: "Pourquoi le Véridique (« cette phrase est vraie ») reste-t-il indéterminé à tous les stades de la construction du point fixe minimal ?",
      options: [
        { t: "Parce que sa valeur ne dépend que de sa propre valeur : rien, dans les faits, n'amorce la construction.", juste: true, pourquoi: "À chaque stade, il demande ce qu'il vaut déjà ; il n'entre dans l'extension ou l'anti-extension de $T$ que s'il y est déjà." },
        { t: "Parce qu'il est faux dès le stade 0.", pourquoi: "S'il était faux, il serait dans l'anti-extension, ce qui ne se produit jamais." },
        { t: "Parce qu'il contient une négation.", pourquoi: "Il n'en contient pas : c'est le Menteur qui nie." },
        { t: "Parce que le saut n'est pas monotone.", pourquoi: "Le saut est monotone : c'est ce qui garantit l'existence du point fixe." },
      ],
    },
    {
      id: "r23", niveau: 4, notions: ["vengeance"], type: "qcm",
      question: "Pourquoi la théorie de Kripke est-elle exposée à la « vengeance » ?",
      options: [
        { t: "Parce que son métalangage dit « le Menteur n'est pas vrai », et que cette notion, si elle était dans le langage, redonnerait un Menteur renforcé.", juste: true, pourquoi: "C'est le « fantôme de la hiérarchie de Tarski » : on parle de la théorie dans un langage plus riche." },
        { t: "Parce qu'elle est incohérente.", pourquoi: "Elle est cohérente." },
        { t: "Parce qu'elle n'a pas de point fixe.", pourquoi: "Elle en a." },
        { t: "Parce qu'elle refuse la négation.", pourquoi: "Elle a une négation, mais une seule : interne." },
      ],
    },
    {
      id: "r24", niveau: 4, notions: ["vengeance", "schemaT"], type: "qcm",
      question: "Que peut-on dire du Menteur dans le langage de Kripke lui-même ?",
      options: [
        { t: "Rien qui l'exprime comme « ni vrai ni faux » : la négation y est interne, et « indéterminé » n'est pas exprimable.", juste: true, pourquoi: "Dès qu'on le pourrait, on construirait un Menteur renforcé." },
        { t: "Qu'il est vrai.", pourquoi: "Ce serait faux au point fixe minimal." },
        { t: "Qu'il est faux.", pourquoi: "De même." },
        { t: "Tout, sans restriction.", pourquoi: "C'est la limite même de la théorie." },
      ],
    },
    {
      id: "r25", niveau: 4, notions: ["variantes"], type: "qcm",
      question: "Dans quelle variante le tiers exclu reste-t-il vrai même si $p$ n'a pas de valeur ?",
      options: [
        { t: "La supervaluation : $p ∨ ¬p$ est vraie dans toutes les complétions classiques.", juste: true, pourquoi: "On retrouve les lois classiques au prix de la compositionnalité." },
        { t: "Kleene fort.", pourquoi: "Il vaut ½." },
        { t: "Kleene faible.", pourquoi: "Il vaut ½ aussi." },
        { t: "Aucune.", pourquoi: "La supervaluation le fait." },
      ],
    },
    {
      id: "r26", niveau: 4, notions: ["revision"], type: "qcm",
      question: "Dans la théorie de la révision, que fait le Menteur ?",
      options: [
        { t: "Il oscille : mis dans l'hypothèse, la révision l'en retire ; hors de l'hypothèse, elle l'y remet.", juste: true, pourquoi: "Il n'est jamais stable." },
        { t: "Il est stablement vrai.", pourquoi: "Non." },
        { t: "Il est stablement faux.", pourquoi: "Non." },
        { t: "Il n'est pas évalué.", pourquoi: "Il est évalué à chaque stade, mais sa valeur change." },
      ],
    },
    {
      id: "r27", niveau: 4, notions: ["revision", "paradoxal"], type: "vraifaux",
      affirmation: "Dans la théorie de la révision, le Véridique oscille comme le Menteur.",
      juste: false,
      pourquoi: "Faux. Le Véridique est stable : si on le met dans l'hypothèse il y reste, sinon il en reste exclu. Il n'est donc pas stablement vrai ni faux de façon catégorique, mais il n'oscille pas.",
    },
    {
      id: "r28", niveau: 4, notions: ["revision", "motivation"], type: "vraifaux",
      affirmation: "La théorie de la révision abandonne la logique classique.",
      juste: false,
      pourquoi: "Faux. C'est l'un de ses traits : elle garde la logique classique et la bivalence à chaque stade, et fait de la vérité une notion instable pour les phrases paradoxales.",
    },
    {
      id: "r32", niveau: 4, notions: ["variantes", "kleene"], type: "qcm",
      question: "Pourquoi le schéma de Kleene faible (Bochvar) donne-t-il moins de phrases décidées que le schéma fort ?",
      options: [
        { t: "Parce qu'une composante indéterminée rend tout le composé indéterminé, même une disjonction avec un disjoint vrai.", juste: true, pourquoi: "Dans le schéma fort, « vrai ou indéterminé » vaut vrai." },
        { t: "Parce qu'il refuse la négation.", pourquoi: "Il a la même négation." },
        { t: "Parce qu'il n'a pas de point fixe.", pourquoi: "Il en a (la monotonie est conservée)." },
        { t: "Parce qu'il est classique.", pourquoi: "Il est à trois valeurs." },
      ],
    },
    {
      id: "r29", niveau: 5, notions: ["pointfixe", "fonde"], type: "qcm",
      question: "Pourquoi le point fixe minimal est-il un bon candidat pour définir les phrases fondées ?",
      options: [
        { t: "Parce qu'il ne retient que ce qui est établi à partir des faits, sans choisir arbitrairement une valeur pour les phrases circulaires.", juste: true, pourquoi: "Il est contenu dans tous les autres points fixes." },
        { t: "Parce qu'il est le plus grand point fixe.", pourquoi: "C'est le plus petit." },
        { t: "Parce qu'il est décidable.", pourquoi: "Il est au contraire d'une grande complexité (Π¹₁-complet)." },
        { t: "Parce qu'il valide le tiers exclu.", pourquoi: "Non." },
      ],
    },
    {
      id: "r30", niveau: 5, notions: ["lp", "vengeance"], type: "qcm",
      question: "Que dit le dialethéiste (LP) du Menteur renforcé « cette phrase n'est pas vraie » ?",
      options: [
        { t: "Il est à la fois vrai et faux ; l'inconsistance est acceptée dans le langage, et le « n'est pas vrai » exclusif n'est pas un problème nouveau.", juste: true, pourquoi: "Priest accepte la vengeance comme une instance de plus de la même contradiction." },
        { t: "Il est ni vrai ni faux.", pourquoi: "C'est la solution de Kripke." },
        { t: "Il est mal formé.", pourquoi: "C'est Tarski." },
        { t: "Il est simplement faux.", pourquoi: "C'est Buridan." },
      ],
    },
  ],
};
