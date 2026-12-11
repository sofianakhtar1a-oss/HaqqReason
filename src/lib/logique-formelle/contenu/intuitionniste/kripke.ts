import type { Chapitre } from "../types";
import type { ModeleIntSaisi } from "../types-valeurs";

/** Deux mondes : w0 ≤ w1 ; p vraie en w1 seulement. Le contre-modèle du tiers exclu et de ¬¬p → p. */
const deux: ModeleIntSaisi = { mondes: ["w0", "w1"], ordre: [["w0", "w1"]], valuation: { p: ["w1"] } };

/** Un monde racine w0 et deux extensions : p vraie en w1, q vraie en w2. Contre-modèle de De Morgan. */
const fourche: ModeleIntSaisi = { mondes: ["w0", "w1", "w2"], ordre: [["w0", "w1"], ["w0", "w2"]], valuation: { p: ["w1"], q: ["w2"] } };

/** Une chaîne w0 ≤ w1 ≤ w2 ; p vraie en w1 et w2, q en w2 seulement. */
const chaine: ModeleIntSaisi = { mondes: ["w0", "w1", "w2"], ordre: [["w0", "w1"], ["w1", "w2"]], valuation: { p: ["w1", "w2"], q: ["w2"] } };

/** Quatre mondes : w0 voit w1 et w2, w1 voit w3 ; p vraie en w1 et w3, q en w3. */
const arbre: ModeleIntSaisi = { mondes: ["w0", "w1", "w2", "w3"], ordre: [["w0", "w1"], ["w0", "w2"], ["w1", "w3"]], valuation: { p: ["w1", "w3"], q: ["w3"] } };

/** Fourche où p est vraie dans les deux extensions, q seulement en w2. */
const fourcheP: ModeleIntSaisi = { mondes: ["w0", "w1", "w2"], ordre: [["w0", "w1"], ["w0", "w2"]], valuation: { p: ["w1", "w2"], q: ["w2"] } };

/** Un seul monde : un modèle classique. */
const seul: ModeleIntSaisi = { mondes: ["w"], ordre: [], valuation: { p: ["w"] } };

export const kripke: Chapitre = {
  id: "kripke",
  titre: "Les modèles de Kripke intuitionnistes",
  resume: "La sémantique de Kripke (1965) : ordres partiels d'états de connaissance, persistance, forcement, contre-modèles, complétude et propriété de la disjonction.",
  notions: [
    { id: "histoire", nom: "Kripke 1965 et les sémantiques de l'intuitionnisme" },
    { id: "modele", nom: "Modèle de Kripke : ordre, valuation monotone" },
    { id: "persistance", nom: "Persistance (monotonie)" },
    { id: "forcement", nom: "Forcement des connecteurs ∧, ∨" },
    { id: "implication", nom: "Forcement de → et de ¬" },
    { id: "contre-modeles", nom: "Contre-modèles : tiers exclu, ¬¬p → p, De Morgan, Peirce" },
    { id: "connaissance", nom: "Les mondes comme états de connaissance" },
    { id: "completude", nom: "Correction et complétude" },
    { id: "fmp", nom: "Propriété du modèle fini et décidabilité" },
    { id: "disjonction", nom: "La propriété de la disjonction par les modèles" },
    { id: "cadres", nom: "Cadres : classique, KC, LC" },
    {
      "id": "signes",
      "nom": "Les signes ⊩, ⊮, ⊨, ⊢ et ≤ : trois relations, un ordre"
    },
  ],
  sections: [
    {
      id: "histoire",
      titre: "Pourquoi une sémantique, et laquelle",
      blocs: [
        {
          b: "p",
          t: "Heyting (1930) avait donné des règles, et l'interprétation BHK un sens aux connecteurs, mais ni l'un ni l'autre ne fournissait ce que la logique classique possède : une sémantique extensionnelle, avec des modèles et une notion de conséquence, pour laquelle on peut démontrer correction et complétude. Cette sémantique est venue en plusieurs temps.",
        },
        {
          b: "histoire",
          titre: "De Tarski à Kripke",
          t: [
            "**Tarski** (1938) et **McKinsey et Tarski** (1944-1946) interprètent la logique intuitionniste dans les ouverts d'un espace topologique, ou plus généralement dans les algèbres de Heyting : c'est la sémantique algébrique et topologique, dont il a été question au chapitre précédent. **Beth** (1956) propose une sémantique à base d'arbres et de « chemins », où une disjonction est vraie en un point quand tout chemin qui part de ce point y rencontre un point vérifiant un des membres.",
            "**Saul Kripke** (né en 1940), qui venait de publier en 1959-1963 sa sémantique des mondes possibles pour la logique modale, donne en 1965, dans « Semantical Analysis of Intuitionistic Logic I » (actes d'un colloque, Formal Systems and Recursive Functions, North-Holland), une sémantique plus simple que celle de Beth et plus intuitive que l'algébrique. Elle reprend le cadre modal (voir la logique modale) en lui ajoutant la **monotonie** : ce qui est vrai à un stade le reste aux stades suivants.",
          ],
        },
        {
          b: "p",
          t: "La parenté avec la logique modale est étroite, et le chapitre suivant la rend précise : la logique intuitionniste se plonge dans S4, dont les cadres sont exactement des préordres, et le forcement intuitionniste est la vérité de la traduction modale de Gödel dans le même modèle. On peut aussi voir dans le forcement de Kripke une parente du **forcing** de Cohen (1963) : la clause de la négation est la même idée.",
        },
      ],
    },
    {
      id: "modeles",
      titre: "Les modèles",
      blocs: [
        {
          b: "def",
          titre: "modèle de Kripke intuitionniste",
          t: [
            "Un **modèle de Kripke** est un triplet formé d'un ensemble non vide W de **mondes** (ou nœuds, ou états), d'une relation d'**ordre** ≤ sur W (réflexive et transitive ; on peut supposer qu'elle est aussi antisymétrique, sans perte de généralité), et d'une **valuation** qui associe à chaque variable propositionnelle l'ensemble des mondes où elle est vraie.",
            "La valuation doit être **monotone** : si $p$ est vraie en w et si w ≤ v, alors $p$ est vraie en v.",
          ],
        },
        {
          b: "p",
          t: "On lit « w ≤ v » comme « v prolonge w » ou « v est un état de connaissance futur de w ». Un monde sans extension propre est dit **maximal**. L'ordre est le seul ingrédient qui distingue ces modèles des modèles de Kripke modaux de S4 ; la monotonie est la seule contrainte supplémentaire.",
        },
        {
          "b": "piege",
          "titre": "≤ ne s'oriente pas comme dans l'algèbre de Heyting",
          "t": "Ici w ≤ v veut dire que **v est plus avancé** que w : plus on monte, plus on sait, et l'ensemble des formules forcées **grandit**. Dans l'algèbre de Heyting (chapitre « La déduction naturelle intuitionniste »), a ≤ b veut dire que **a entraîne b** : plus on monte, plus on est faible. Quant au ≤ des réels (chapitre « Prouver, c'est construire »), il compare des nombres et n'a rien à voir avec une information. Même signe, trois sens : c'est le contexte qui dit lequel."
        },
        {
          b: "def",
          titre: "forcement",
          t: [
            "La relation **« w force $φ$ »**, notée w ⊩ φ, se définit par récurrence sur $φ$.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Variable", t: "w ⊩ p si et seulement si w appartient à la valuation de $p$." },
            { titre: "Absurde", t: "Aucun monde ne force $⊥$." },
            { titre: "Conjonction", t: "w ⊩ φ ∧ ψ si et seulement si w ⊩ φ **et** w ⊩ ψ." },
            { titre: "Disjonction", t: "w ⊩ φ ∨ ψ si et seulement si w ⊩ φ **ou** w ⊩ ψ : on regarde le monde **lui-même**, pas ses extensions." },
            { titre: "Implication", t: "w ⊩ φ → ψ si et seulement si, pour **tout** v ≥ w, si v ⊩ φ alors v ⊩ ψ." },
            { titre: "Négation", t: "w ⊩ ¬φ si et seulement si **aucun** v ≥ w ne force $φ$ (c'est le cas de $φ → ⊥$)." },
          ],
        },
        {
          "b": "h",
          "t": "⊩, ⊨, ⊢ : trois signes, trois questions"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "w ⊩ φ : en un monde",
              "t": "Relation entre **un monde** w d'un modèle donné et une formule : « w force φ ». Elle se calcule par les clauses ci-dessus. Son contraire se note w ⊮ φ : « w ne force pas φ »."
            },
            {
              "titre": "Γ ⊨ φ : dans tous les modèles",
              "t": "Conséquence **sémantique** : dans tout modèle de Kripke, tout monde qui force toutes les formules de $Γ$ force $φ$. Ce n'est plus un monde, mais tous les mondes de tous les modèles."
            },
            {
              "titre": "Γ ⊢ φ : par une dérivation",
              "t": "Conséquence **syntaxique** : il existe une dérivation de $φ$ à partir de $Γ$ dans le système intuitionniste. Correction et complétude (plus loin dans ce chapitre) disent que $⊢$ et $⊨$ coïncident."
            },
            {
              "titre": "Le piège : w ⊮ φ n'est pas w ⊩ ¬φ",
              "t": "Dans le modèle à deux mondes où $p$ n'est forcée qu'en w1, le monde w0 ne force pas $p$ (w0 ⊮ p), mais il ne force pas non plus $¬p$ : w1 prolonge w0 et force $p$. « Ne pas forcer » est un fait local ; forcer $¬φ$ est une promesse sur tout l'avenir. C'est la forme sémantique de la différence entre « $φ$ n'est pas encore prouvée » et « $φ$ est réfutée »."
            }
          ]
        },
        {
          b: "p",
          t: "Comparée à la sémantique classique, la différence est dans $→$ et $¬$ : ils **regardent vers l'avenir**. Une implication n'est pas vérifiée parce que son antécédent est faux ici et maintenant, mais parce qu'elle tient à tous les états futurs possibles. Une négation n'est pas vérifiée parce que $φ$ est fausse ici, mais parce que $φ$ ne le sera jamais. Dans un modèle à un seul monde, ces deux clauses se réduisent aux clauses classiques.",
        },
        {
          b: "thm",
          nom: "Persistance (monotonie)",
          t: "Pour toute formule $φ$ et tous mondes w ≤ v : si w ⊩ φ, alors v ⊩ φ.",
          preuve: [
            "Par récurrence sur $φ$. Pour une variable, c'est la monotonie de la valuation. Pour $⊥$, c'est vide. Pour $∧$ et $∨$, on applique l'hypothèse de récurrence aux composantes.",
            "Pour $φ → ψ$ : si w ⊩ φ → ψ et w ≤ v, tout u ≥ v est aussi un u ≥ w (transitivité), donc si u ⊩ φ alors u ⊩ ψ : ainsi v ⊩ φ → ψ. La négation est le cas ψ = ⊥.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Un modèle de Kripke : des mondes ordonnés, une valuation monotone.",
            "∧, ∨ se lisent au monde courant ; → et ¬ quantifient sur tous les mondes plus avancés.",
            "La persistance étend la monotonie de la valuation à **toutes** les formules.",
          ],
        },
        {
          b: "kripke-int",
          modele: chaine,
          formules: ["p", "q", "p → q", "¬p", "¬¬q", "(p → q) → p"],
          titre: "Une chaîne de trois mondes",
          legende: "Touche une formule pour voir où elle est forcée. $p$ apparaît en w1 et reste vraie en w2 (persistance) ; $q$ n'apparaît qu'en w2. L'implication $p → q$ est fausse en w1 parce que w1 lui-même vérifie $p$ sans vérifier $q$ ; elle est vraie en w2 où la prolongation ne peut plus rien changer.",
        },
        {
          b: "h",
          t: "Ce que cache la clause de la négation",
        },
        {
          b: "p",
          t: "La clause de $¬φ$ dit que $φ$ n'est vraie en **aucun** monde plus avancé, pas seulement qu'elle est fausse ici. On a ainsi $¬¬φ$ forcée en w quand tout monde v ≥ w admet une extension où $φ$ est forcée : $φ$ n'est jamais « définitivement exclue ». Ce n'est pas dire que $φ$ **finira** par être vraie : dans un modèle infini, on peut avoir $¬¬φ$ en un monde sans que $φ$ le soit jamais sur un chemin particulier. C'est pourquoi on dit « non réfutable », non « vraie à terme ».",
        },
        {
          b: "piege",
          titre: "Aux mondes maximaux, tout redevient classique",
          t: "Un monde maximal w n'a pour extension que lui-même. Alors w ⊩ ¬φ si et seulement si w ⊮ φ, et w ⊩ φ → ψ si et seulement si w ⊮ φ ou w ⊩ ψ : le comportement est classique. C'est pourquoi on ne trouve jamais de contre-modèle au tiers exclu **au sommet** d'un modèle ; le défaut apparaît plus bas, là où il reste du futur. Il faut donc au moins un monde non maximal pour réfuter une formule classiquement valide.",
        },
        {
          b: "kripke-int",
          modele: seul,
          formules: ["p", "¬p", "p ∨ ¬p", "¬¬p → p"],
          titre: "Un seul monde : le cas classique",
          legende: "Dans un modèle à un seul monde, le forcement coïncide avec la vérité classique : le tiers exclu et la double négation y sont vrais. Les modèles de Kripke contiennent donc les valuations classiques, et c'est pourquoi toute formule démontrable intuitionnistement est une tautologie.",
        },
      ],
    },
    {
      id: "contre-modeles",
      titre: "Des contre-modèles aux principes classiques",
      blocs: [
        {
          b: "p",
          t: "Pour montrer qu'une formule n'est pas démontrable, il suffit de fournir un modèle de Kripke et un monde qui ne la force pas : c'est un **contre-modèle**. Voici les quatre contre-modèles qu'il faut connaître.",
        },
        {
          b: "kripke-int",
          modele: deux,
          formules: ["p", "¬p", "p ∨ ¬p", "¬¬p", "¬¬p → p"],
          titre: "Le tiers exclu et ¬¬p → p",
          legende: "Deux mondes, $p$ vraie seulement en w1. En w0 : $p$ n'est pas forcée, et $¬p$ ne l'est pas non plus (puisque w1, un prolongement, force $p$) ; donc $p ∨ ¬p$ n'est pas forcée. En revanche $¬¬p$ l'est (aucune extension de w0 ne force $¬p$), alors que $p$ non : donc $¬¬p → p$ échoue en w0.",
        },
        {
          b: "kripke-int",
          modele: fourche,
          formules: ["¬(p ∧ q)", "¬p", "¬q", "¬p ∨ ¬q", "p ∨ q"],
          titre: "La loi de De Morgan",
          legende: "Une fourche, avec $p$ en w1 et $q$ en w2. Aucun monde ne force $p ∧ q$ : donc w0 ⊩ ¬(p ∧ q). Mais w0 ne force ni $¬p$ (à cause de w1) ni $¬q$ (à cause de w2) : la disjonction $¬p ∨ ¬q$ n'y est pas forcée. Le défaut tient à la branche : w0 sait qu'on n'aura pas les deux, sans savoir lequel manquera.",
        },
        {
          b: "kripke-int",
          modele: deux,
          formules: ["p → q", "(p → q) → p", "((p → q) → p) → p"],
          titre: "La loi de Peirce",
          legende: "Dans le même modèle, avec $q$ fausse partout : en w0, $(p → q) → p$ est forcée (aucun monde ne force $p → q$), mais $p$ ne l'est pas. L'implication $((p → q) → p) → p$ est donc fausse en w0.",
        },
        {
          b: "kripke-int",
          modele: arbre,
          formules: ["p", "q", "¬p", "¬¬p", "¬¬p ∨ ¬p", "¬¬q"],
          titre: "Un arbre de quatre mondes",
          legende: "w0 voit w1 (qui voit w3) et w2. $p$ est vraie en w1 et w3, $q$ en w3 seulement. En w0 ni $¬p$ ni $¬¬p$ n'est forcée : un prolongement (w2) force $¬p$ et un autre (w1) force $p$. Donc $¬p ∨ ¬¬p$ est réfutée ici, par une fourche : c'est ce que le chapitre précédent appelle le tiers exclu faible, propre à la classe des cadres dirigés.",
        },
        {
          b: "h",
          t: "Comment construire un contre-modèle",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Écris la formule à réfuter sous la forme « w0 force les prémisses et ne force pas la conclusion ».",
            "Une implication non forcée en w0 demande **une extension** v où l'antécédent est forcé et le conséquent non : ajoute un monde.",
            "Une disjonction non forcée demande que **aucune des deux branches** ne soit forcée en w0 ; une négation non forcée demande une extension qui force son argument.",
            "Une conjonction forcée ou une disjonction forcée à un monde n'exige rien d'autre ; la persistance impose de recopier vers le haut tout ce qu'on a posé.",
            "Pour De Morgan, Peirce ou la contraposition inverse, trois mondes ou moins suffisent ; pour des formules plus longues, il faut parfois cinq ou six mondes.",
          ],
        },
        {
          b: "rem",
          t: "Aucune table de vérité finie ne tient lieu de ces contre-modèles (Gödel, 1932) : voir le chapitre « Gödel, Post et les logiques à n valeurs » de la logique des logiques multivaluées. Les modèles de Kripke en sont l'alternative maniable.",
        },
      ],
    },
    {
      id: "connaissance",
      titre: "Les mondes comme états de connaissance",
      blocs: [
        {
          b: "p",
          t: "L'interprétation est celle d'un chercheur qui avance. Un monde est l'**état de la connaissance** à un moment : ce qu'il a prouvé jusque-là. L'ordre w ≤ v dit que v est un état accessible à partir de w, par des recherches supplémentaires, sans rien oublier. La persistance est l'irréversibilité de la preuve : une fois démontré, un énoncé le reste.",
        },
        {
          b: "cartes",
          items: [
            { titre: "w ⊩ p", t: "À ce stade, on a établi $p$." },
            { titre: "w ⊩ φ ∨ ψ", t: "À ce stade, on a établi $φ$ ou établi $ψ$, et on sait laquelle." },
            { titre: "w ⊩ φ → ψ", t: "À ce stade et à tous les stades à venir, toute preuve de $φ$ qu'on obtiendrait donnerait une preuve de $ψ$." },
            { titre: "w ⊩ ¬φ", t: "À ce stade, on sait que $φ$ ne sera jamais démontrée (on la réfute)." },
            { titre: "w ⊩ ¬¬φ", t: "À ce stade, on sait qu'on ne pourra jamais réfuter $φ$, quoi qu'il arrive ensuite." },
          ],
        },
        {
          b: "p",
          t: "On comprend alors le contre-modèle du tiers exclu : en w0, on n'a ni prouvé $p$, ni réfuté $p$, et il reste possible qu'on la prouve plus tard. La disjonction $p ∨ ¬p$ exigerait d'avoir déjà fait l'un des deux. C'est la clause BHK de la disjonction, reformulée en états de connaissance.",
        },
        {
          b: "piege",
          titre: "Un modèle de Kripke n'est pas un modèle du temps ou du monde réel",
          t: "Il est tentant de lire les mondes comme des instants futurs réels, ou de croire qu'il faut un « vrai monde » parmi eux. Ce n'est qu'une façon commode de représenter l'information disponible. Pour un intuitionniste de stricte obédience, un modèle de Kripke est lui-même un objet de la mathématique classique, utilisé comme calcul auxiliaire, et ne constitue pas une analyse du sens des connecteurs (ce rôle reste à BHK).",
        },
      ],
    },
    {
      id: "metatheorie",
      titre: "Correction, complétude, décidabilité",
      blocs: [
        {
          b: "thm",
          nom: "Correction",
          t: "Si $Γ ⊢ φ$ en logique intuitionniste, alors, dans tout modèle de Kripke, tout monde qui force toutes les formules de $Γ$ force $φ$.",
          preuve: "Par récurrence sur la dérivation. Les règles d'introduction et d'élimination de ∧ et ∨ se vérifient par la définition. Pour →I, si $Γ, φ ⊢ ψ$ et si w force $Γ$, alors tout v ≥ w force $Γ$ (persistance) et, s'il force $φ$, il force $ψ$ par hypothèse : donc w ⊩ φ → ψ. Pour →E et ¬E, on applique la définition à v = w. Pour ⊥E, aucun monde ne force $⊥$ : la règle est vacuement correcte. Aucune règle ne permet de justifier RAA : elle échoue dans le modèle à deux mondes.",
        },
        {
          b: "thm",
          nom: "Complétude (Kripke, 1965)",
          t: "Si, dans tout modèle de Kripke, tout monde qui force $Γ$ force $φ$, alors $Γ ⊢ φ$ en logique intuitionniste.",
          preuve: [
            "On construit un **modèle canonique**. Une **théorie première** est un ensemble $Δ$ de formules, clos par conséquence, qui ne contient pas $⊥$ et qui, s'il contient $φ ∨ ψ$, contient $φ$ ou $ψ$. Les mondes sont les théories premières, ordonnées par inclusion, avec $p$ vraie dans $Δ$ si et seulement si p ∈ Δ (monotone par construction).",
            "**Lemme d'extension.** Si Γ ⊬ φ, il existe une théorie première Δ ⊇ Γ avec φ ∉ Δ (on énumère les formules et on ajoute à chaque étape une formule, ou l'un des membres d'une disjonction, sans jamais démontrer $φ$).",
            "**Lemme de vérité.** $Δ ⊩ ψ$ si et seulement si ψ ∈ Δ, par récurrence sur $ψ$. Le cas de ∨ est la définition de théorie première. Pour →, si ψ → χ ∈ Δ et Δ' ⊇ Δ contient $ψ$, alors χ ∈ Δ' par modus ponens. Réciproquement, si ψ → χ ∉ Δ, alors Δ ∪ {ψ} ⊬ χ (par →I), et le lemme d'extension fournit une théorie première Δ' ⊇ Δ ∪ {ψ} sans $χ$ : en $Δ$, l'implication n'est pas forcée.",
            "Si Γ ⊬ φ, le lemme d'extension donne une théorie première qui force $Γ$ et pas $φ$ : un contre-modèle.",
          ],
        },
        {
          b: "thm",
          nom: "Propriété du modèle fini et décidabilité",
          t: "Si une formule n'est pas démontrable en logique intuitionniste, elle est réfutée dans un modèle de Kripke **fini**, et même dans un arbre fini, de taille bornée en fonction de la formule. La logique intuitionniste propositionnelle est donc **décidable** (Kripke, 1965 ; Gentzen, 1935, avec LJ).",
          preuve: "On peut restreindre le modèle canonique aux sous-formules de la formule à réfuter : deux théories qui ont les mêmes sous-formules forment un même monde. On obtient ainsi un modèle fini. En le « dépliant » (en dupliquant les mondes pour supprimer les chemins qui se recoupent), on obtient un arbre. Le problème est PSPACE-complet (Statman, 1979).",
        },
        {
          b: "p",
          t: "On peut donc, sans rien deviner, décider si une formule est démontrable : on cherche un arbre fini qui la réfute, ou une preuve. Le moteur de ce cours fait cette recherche (calcul de séquents sans contraction de Dyckhoff, qui produit au choix une preuve ou un contre-modèle) pour corriger les exercices « démontrable ou non ».",
        },
        {
          b: "h",
          t: "La propriété de la disjonction, par les modèles",
        },
        {
          b: "p",
          t: "Le chapitre précédent a énoncé la propriété de la disjonction ; la voici démontrée sémantiquement.",
        },
        {
          b: "thm",
          nom: "Propriété de la disjonction",
          t: "Si $⊢ φ ∨ ψ$, alors $⊢ φ$ ou $⊢ ψ$.",
          preuve: "Supposons que ni $φ$ ni $ψ$ ne soit démontrable. Par complétude, il existe un modèle M₁ de racine $r₁$ qui ne force pas $φ$ et un modèle M₂ de racine $r₂$ qui ne force pas $ψ$. On les juxtapose (disjointement) et on ajoute un **nouveau monde** $r$ sous $r₁$ et sous $r₂$, qui ne force aucune variable. Le forcement en un monde de M₁ ou de M₂ ne dépend que de ses extensions, donc il est inchangé. Le monde $r$ ne force pas $φ$ (sinon, par persistance, $r₁$ la forcerait), ni $ψ$ (de même pour $r₂$) : il ne force donc pas $φ ∨ ψ$. Par correction, $φ ∨ ψ$ n'est pas démontrable.",
        },
        {
          b: "rem",
          t: "L'argument illustre la souplesse de la sémantique de Kripke : la construction de modèles par recollement n'a pas d'analogue classique. Il montre aussi pourquoi le tiers exclu n'est pas un théorème : un modèle à une racine commune à deux branches suffit.",
        },
      ],
    },
    {
      id: "cadres",
      titre: "Les cadres et les logiques intermédiaires",
      blocs: [
        {
          b: "p",
          t: "Un **cadre** est un ensemble ordonné (W, ≤) sans valuation. Une formule est **valide dans un cadre** si elle est forcée en tout monde, pour toute valuation monotone. Les propriétés de l'ordre se lisent alors comme des axiomes, exactement comme la correspondance de la logique modale (voir le chapitre « Axiomes et propriétés des cadres » de la logique modale).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cadre réduit à l'égalité", t: "Un monde sans extension propre dans tout le cadre : le tiers exclu $p ∨ ¬p$ y est valide. Ces cadres sont ceux des modèles classiques." },
            { titre: "Cadres dirigés (convergents)", t: "Deux extensions d'un même monde ont toujours une extension commune : c'est la condition exacte de validité du tiers exclu faible $¬p ∨ ¬¬p$ (logique KC)." },
            { titre: "Cadres linéaires (sans bifurcation)", t: "Les extensions d'un même monde sont comparables entre elles : c'est la condition de validité de $(p → q) ∨ (q → p)$ (logique LC de Gödel et Dummett), logique des chaînes." },
          ],
        },
        {
          b: "kripke-int",
          modele: fourcheP,
          formules: ["¬p ∨ ¬¬p", "(p → q) ∨ (q → p)", "(p → q) → (¬p ∨ q)", "¬¬p"],
          titre: "Une fourche où le tiers exclu faible tient",
          legende: "Ici $p$ est vraie dans les deux extensions : w0 force $¬¬p$, donc $¬p ∨ ¬¬p$. Les autres formules sont forcées aussi : $q → p$ l'est à la racine, puisque $p$ est vraie partout, d'où $(p → q) ∨ (q → p)$. Mais ce cadre est une fourche, non dirigé : en prenant $p$ vraie en w1 seulement, $¬p ∨ ¬¬p$ y est réfutée. Une valuation particulière peut donc forcer une formule sans que le cadre la valide ; la validité demande toutes les valuations.",
        },
        {
          b: "p",
          t: "Chaque principe classique se lit alors comme une contrainte sur la forme des cadres. À chaque classe de cadres correspond une logique intermédiaire : la logique classique est celle des cadres dont aucun monde n'a d'extension propre (des antichaînes). La réciproque est fausse : il existe des logiques intermédiaires qui ne sont l'ensemble des formules valides d'aucune classe de cadres (Shehtman, Kuznetsov et Gerčiu, années 1970), et l'on doit alors passer aux algèbres de Heyting. Le lien est direct : les parties croissantes d'un ordre forment une algèbre de Heyting (c'est la topologie d'Alexandrov), et la valeur d'une formule dans cette algèbre est l'ensemble des mondes qui la forcent.",
        },
        {
          b: "retenir",
          t: [
            "Kripke (1965) : modèles = ordres d'états de connaissance + valuation monotone ; $→$ et $¬$ regardent toutes les extensions.",
            "La persistance se prouve par récurrence ; aux mondes maximaux, le forcement est classique.",
            "Contre-modèles : deux mondes pour le tiers exclu, ¬¬p → p et Peirce ; trois pour De Morgan.",
            "Correction et complétude ; propriété du modèle fini ; décidabilité.",
            "La propriété de la disjonction se démontre en recollant deux contre-modèles sous une nouvelle racine.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "k1",
      niveau: 1,
      notions: ["forcement", "modele"],
      type: "force",
      modele: deux,
      formule: "p",
      monde: "w1",
      consigne: "Le monde w1 force-t-il $p$ ?",
    },
    {
      id: "k2",
      niveau: 1,
      notions: ["forcement", "persistance"],
      type: "force",
      modele: deux,
      formule: "p",
      monde: "w0",
      consigne: "Le monde w0 force-t-il $p$ ?",
    },
    {
      id: "k3",
      niveau: 1,
      notions: ["modele", "histoire"],
      type: "qcm",
      question: "Qui a introduit en 1965 la sémantique des mondes ordonnés pour la logique intuitionniste ?",
      options: [
        { t: "Saul Kripke", juste: true, pourquoi: "Dans « Semantical Analysis of Intuitionistic Logic I » (1965)." },
        { t: "Arend Heyting", pourquoi: "Heyting a donné les règles (1930), non cette sémantique." },
        { t: "Alfred Tarski", pourquoi: "Tarski a donné une sémantique topologique (1938), antérieure." },
        { t: "Gerhard Gentzen", pourquoi: "Gentzen a fait la déduction naturelle et le calcul des séquents." },
      ],
    },
    {
      id: "k4",
      niveau: 1,
      notions: ["modele", "persistance"],
      type: "vraifaux",
      affirmation: "Dans un modèle de Kripke intuitionniste, si une variable $p$ est vraie en un monde w, elle est vraie en tout monde v ≥ w.",
      juste: true,
      pourquoi: "C'est la monotonie de la valuation, condition de la définition d'un modèle ; la persistance l'étend ensuite à toutes les formules.",
    },
    {
      id: "k5",
      niveau: 2,
      notions: ["implication", "forcement"],
      type: "force",
      modele: deux,
      formule: "¬p",
      monde: "w0",
      consigne: "Le monde w0 force-t-il $¬p$ ?",
    },
    {
      id: "k6",
      niveau: 2,
      notions: ["implication", "contre-modeles"],
      type: "force",
      modele: deux,
      formule: "¬¬p",
      monde: "w0",
      consigne: "Le monde w0 force-t-il $¬¬p$ ?",
    },
    {
      id: "k7",
      niveau: 2,
      notions: ["contre-modeles", "forcement"],
      type: "force",
      modele: deux,
      formule: "p ∨ ¬p",
      monde: "w0",
      consigne: "Le tiers exclu est-il forcé en w0 ?",
    },
    {
      id: "k8",
      niveau: 2,
      notions: ["contre-modeles", "implication"],
      type: "force",
      modele: deux,
      formule: "¬¬p → p",
      monde: "w0",
      consigne: "La double négation $¬¬p → p$ est-elle forcée en w0 ?",
    },
    {
      id: "k9",
      niveau: 2,
      notions: ["implication"],
      type: "force",
      modele: fourche,
      formule: "¬(p ∧ q)",
      monde: "w0",
      consigne: "Le monde racine force-t-il $¬(p ∧ q)$ ?",
    },
    {
      id: "k10",
      niveau: 2,
      notions: ["contre-modeles", "forcement"],
      type: "force",
      modele: fourche,
      formule: "¬p ∨ ¬q",
      monde: "w0",
      consigne: "Le monde racine force-t-il $¬p ∨ ¬q$ ?",
    },
    {
      id: "k11",
      niveau: 2,
      notions: ["forcement", "implication"],
      type: "force",
      modele: chaine,
      formule: "p → q",
      monde: "w1",
      consigne: "Le monde w1 force-t-il $p → q$ ?",
    },
    {
      id: "k12",
      niveau: 2,
      notions: ["persistance", "implication"],
      type: "force",
      modele: fourche,
      formule: "¬p",
      monde: "w2",
      consigne: "Le monde w2 (où $q$ est vraie et $p$ ne l'est pas) force-t-il $¬p$ ?",
    },
    {
      id: "k20",
      niveau: 2,
      notions: ["contre-modeles"],
      type: "prouvable-int",
      formule: "(p → q) ∨ (q → p)",
      consigne: "Cette formule est-elle démontrable ? Sinon, construis un contre-modèle (la racine doit avoir deux extensions incomparables).",
    },
    {
      id: "k26",
      niveau: 2,
      notions: ["connaissance"],
      type: "qcm",
      question: "Dans l'interprétation par états de connaissance, que signifie « w ⊩ ¬p » ?",
      options: [
        { t: "À ce stade on sait que $p$ ne sera jamais démontrée (aucun état futur ne la force)", juste: true, pourquoi: "C'est la clause de la négation : $p$ n'est forcée par aucun monde plus avancé." },
        { t: "$p$ est fausse en w", pourquoi: "Ce serait la lecture classique ; ici il faut aussi que $p$ reste fausse dans toutes les extensions." },
        { t: "On n'a pas encore démontré $p$", pourquoi: "Ce serait w ⊮ p, qui n'implique pas w ⊩ ¬p." },
        { t: "$p$ est vraie à un stade ultérieur", pourquoi: "C'est le contraire." },
      ],
    },
    {
      id: "k34",
      niveau: 2,
      notions: ["histoire"],
      type: "vraifaux",
      affirmation: "Avant Kripke, la logique intuitionniste avait déjà reçu une sémantique algébrique et topologique, due à Tarski et à McKinsey.",
      juste: true,
      pourquoi: "Tarski (1938) puis McKinsey et Tarski (1944-1946) interprètent les formules dans les ouverts d'un espace topologique, ou dans une algèbre de Heyting. Beth (1956) avait aussi proposé une sémantique d'arbres.",
    },
    {
      "id": "s1",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "Dans le modèle à deux mondes w0 ≤ w1 où $p$ n'est forcée qu'en w1, que peut-on dire de w0 ?",
      "options": [
        {
          "t": "w0 ⊮ p et w0 ⊮ ¬p",
          "juste": true,
          "pourquoi": "w0 ne force pas p (elle n'y est pas vraie), et il ne force pas ¬p, puisque son prolongement w1 force p."
        },
        {
          "t": "w0 ⊩ ¬p, puisque p n'y est pas forcée",
          "pourquoi": "Forcer ¬p demande qu'aucun monde plus avancé ne force p : w1 la force."
        },
        {
          "t": "w0 ⊮ p mais w0 ⊩ ¬p ∨ p",
          "pourquoi": "La disjonction demande de forcer l'un des deux côtés en w0 : aucun ne l'est."
        },
        {
          "t": "w0 ⊩ p, car p sera vraie plus tard",
          "pourquoi": "Forcer parle du monde lui-même ; la valuation n'y met pas p."
        }
      ]
    },
    {
      "id": "s2",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "Les signes ⊩ et ⊢ disent la même chose : le premier est la version en mathématiques du second.",
      "juste": false,
      "pourquoi": "w ⊩ φ relie un monde d'un modèle à une formule (sémantique, local) ; Γ ⊢ φ relie des formules par une dérivation (syntaxe). Correction et complétude les rapprochent, au niveau de la conséquence ⊨, mais elles sont de nature différente."
    },
    {
      id: "k13",
      niveau: 3,
      notions: ["implication", "contre-modeles"],
      type: "force",
      modele: arbre,
      formule: "(p → q) → p",
      monde: "w0",
      consigne: "Dans cet arbre de quatre mondes, $(p → q) → p$ est-elle forcée en w0 ?",
    },
    {
      id: "k14",
      niveau: 3,
      notions: ["cadres", "contre-modeles"],
      type: "force",
      modele: fourcheP,
      formule: "¬p ∨ ¬¬p",
      monde: "w0",
      consigne: "Le tiers exclu faible est-il forcé en w0 dans cette fourche où $p$ est vraie aux deux extensions ?",
    },
    {
      id: "k15",
      niveau: 3,
      notions: ["implication", "forcement"],
      type: "force",
      modele: chaine,
      formule: "(p → q) → p",
      monde: "w0",
      consigne: "Dans la chaîne w0 ≤ w1 ≤ w2, cette formule est-elle forcée en w0 ?",
    },
    {
      id: "k16",
      niveau: 3,
      notions: ["persistance", "forcement"],
      type: "force",
      modele: arbre,
      formule: "¬p",
      monde: "w2",
      consigne: "Le monde w2, maximal et sans $p$, force-t-il $¬p$ ?",
    },
    {
      id: "k17",
      niveau: 3,
      notions: ["connaissance", "contre-modeles"],
      type: "force",
      modele: arbre,
      formule: "¬¬q",
      monde: "w1",
      consigne: "Le monde w1 force-t-il $¬¬q$ ?",
    },
    {
      id: "k21",
      niveau: 3,
      notions: ["contre-modeles", "cadres"],
      type: "prouvable-int",
      formule: "(¬p → q) → (¬q → p)",
      consigne: "Démontrable ? Sinon, construis un contre-modèle.",
    },
    {
      id: "k22",
      niveau: 3,
      notions: ["completude", "contre-modeles"],
      type: "prouvable-int",
      formule: "((p → q) → q) → ((q → p) → p)",
      consigne: "Cette formule est-elle démontrable ? Sinon, un contre-modèle à deux mondes existe.",
    },
    {
      id: "k24",
      niveau: 3,
      notions: ["completude", "contre-modeles"],
      type: "prouvable-int",
      formule: "(p → q) → ((¬p → q) → ¬¬q)",
      consigne: "Un raisonnement par cas sur $p$ ou $¬p$ conclut ici à $¬¬q$ seulement. Cette formule est-elle démontrable ?",
    },
    {
      id: "k27",
      niveau: 3,
      notions: ["persistance"],
      type: "qcm",
      question: "Quelle propriété garantit qu'une formule forcée en w le reste dans toutes les extensions de w ?",
      options: [
        { t: "La persistance, démontrée par récurrence à partir de la monotonie de la valuation et de la transitivité de l'ordre", juste: true, pourquoi: "Pour →, la transitivité sert à transporter la quantification sur les extensions." },
        { t: "La complétude de Kripke", pourquoi: "La complétude relie démontrabilité et forcement ; elle suppose la persistance." },
        { t: "La décidabilité de la logique intuitionniste", pourquoi: "Rien à voir avec le comportement des formules dans un modèle." },
        { t: "Le théorème de compacité", pourquoi: "Ne concerne pas la monotonie." },
      ],
    },
    {
      id: "k28",
      niveau: 3,
      notions: ["completude", "fmp"],
      type: "vraifaux",
      affirmation: "Toute formule non démontrable en logique intuitionniste est réfutée dans un modèle de Kripke fini.",
      juste: true,
      pourquoi: "C'est la propriété du modèle fini (Kripke 1965) : le modèle canonique se restreint aux sous-formules de la formule à réfuter. Elle entraîne la décidabilité.",
    },
    {
      id: "k31",
      niveau: 3,
      notions: ["cadres"],
      type: "qcm",
      question: "Quelle condition sur les cadres de Kripke correspond à la validité de $(p → q) ∨ (q → p)$ (logique LC de Gödel-Dummett) ?",
      options: [
        { t: "Les extensions d'un même monde sont comparables entre elles (pas de bifurcation)", juste: true, pourquoi: "C'est la linéarité locale : les cadres de LC sont les chaînes (et, plus généralement, les ordres sans branchement)." },
        { t: "Deux extensions d'un même monde ont toujours une extension commune", pourquoi: "C'est la condition de KC (cadres dirigés), plus faible." },
        { t: "L'ordre est réduit à l'égalité", pourquoi: "C'est la condition de validité du tiers exclu, donc de la logique classique." },
        { t: "Le cadre est fini", pourquoi: "La finitude n'a pas de rapport avec cette formule." },
      ],
    },
    {
      id: "k35",
      niveau: 3,
      notions: ["implication", "forcement"],
      type: "vraifaux",
      affirmation: "Aucun monde d'un modèle de Kripke ne peut forcer à la fois $φ$ et $¬φ$.",
      juste: true,
      pourquoi: "$¬φ$ est forcée en w si aucune extension de w (w comprise) ne force $φ$. Si w forçait $φ$ et $¬φ$, w serait elle-même une extension de w qui force $φ$ : contradiction. Il n'y a donc jamais de monde « contradictoire », et c'est ce qui rend ⊥ jamais forcé.",
    },
    {
      "id": "s3",
      "niveau": 3,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "Dans un modèle de Kripke, w ≤ v signifie…",
      "options": [
        {
          "t": "v est un état de connaissance qui prolonge w : tout ce qui est forcé en w l'est en v",
          "juste": true,
          "pourquoi": "C'est la persistance : on monte en gagnant de l'information."
        },
        {
          "t": "w entraîne v, comme a ≤ b dans une algèbre de Heyting",
          "pourquoi": "Dans l'algèbre, plus haut veut dire plus faible ; l'orientation est opposée."
        },
        {
          "t": "w est un nombre plus petit que v",
          "pourquoi": "Ce serait le ≤ des réels."
        },
        {
          "t": "v est le passé de w",
          "pourquoi": "L'ordre pointe vers l'avenir de la connaissance."
        }
      ]
    },
    {
      id: "k18",
      niveau: 4,
      notions: ["contre-modeles", "implication"],
      type: "force",
      modele: arbre,
      formule: "¬p ∨ ¬¬p",
      monde: "w0",
      consigne: "Le tiers exclu faible est-il forcé à la racine de cet arbre ?",
    },
    {
      id: "k19",
      niveau: 4,
      notions: ["cadres", "implication"],
      type: "force",
      modele: fourcheP,
      formule: "(p → q) → (¬p ∨ q)",
      monde: "w0",
      consigne: "Cette formule (équivalente au tiers exclu) est-elle forcée à la racine ?",
    },
    {
      id: "k23",
      niveau: 4,
      notions: ["contre-modeles", "fmp"],
      type: "prouvable-int",
      formule: "((p → q) → q) → (p ∨ q)",
      consigne: "Démontrable ? Sinon, construis un contre-modèle (il en existe un à cinq mondes ou moins).",
    },
    {
      id: "k25",
      niveau: 4,
      notions: ["completude", "contre-modeles"],
      type: "prouvable-int",
      formule: "(¬¬p → p) → (p ∨ ¬p)",
      consigne: "La stabilité de $p$ entraîne-t-elle sa décidabilité ? Démontrable, ou réfutée par un modèle de Kripke ?",
    },
    {
      id: "k29",
      niveau: 4,
      notions: ["cadres", "disjonction"],
      type: "force",
      modele: chaine,
      formule: "(p → q) ∨ (q → p)",
      monde: "w0",
      consigne: "Sur cette chaîne, le monde w0 force-t-il l'axiome de Gödel-Dummett $(p → q) ∨ (q → p)$ ?",
    },
    {
      id: "k30",
      niveau: 4,
      notions: ["disjonction", "completude"],
      type: "qcm",
      question: "Dans la preuve sémantique de la propriété de la disjonction, comment réfute-t-on $φ ∨ ψ$ ?",
      options: [
        { t: "On recolle un contre-modèle de $φ$ et un contre-modèle de $ψ$ sous une nouvelle racine qui ne force aucune variable", juste: true, pourquoi: "La nouvelle racine ne force ni $φ$ ni $ψ$ (par persistance), donc pas la disjonction." },
        { t: "On cherche un modèle à un seul monde", pourquoi: "Un monde unique est classique ; il ne peut pas séparer $φ ∨ ψ$ de ses deux branches." },
        { t: "On ajoute une règle de coupure", pourquoi: "La coupure est un outil de théorie de la démonstration, non de sémantique." },
        { t: "On montre que $φ ∨ ψ$ est équivalente à $φ$", pourquoi: "C'est faux en général." },
      ],
    },
    {
      id: "k32",
      niveau: 4,
      notions: ["cadres", "forcement"],
      type: "nombre",
      question: "Dans le modèle à quatre mondes de ce chapitre (w0 ≤ w1, w0 ≤ w2, w1 ≤ w3 ; $p$ en w1 et w3), en combien de mondes $¬¬p$ est-elle forcée ?",
      reponse: 2,
      pourquoi: "$¬¬p$ est forcée en w1 et w3 (toutes leurs extensions voient $p$). En w0 elle ne l'est pas : l'extension w2 force $¬p$. En w2 non plus : w2 est maximal et ne force pas $p$, donc w2 ⊩ ¬p.",
    },
    {
      id: "k33",
      niveau: 5,
      notions: ["completude", "persistance", "implication"],
      type: "vraifaux",
      affirmation: "Si un monde maximal w d'un modèle de Kripke ne force pas $p$, alors il force $¬p$.",
      juste: true,
      pourquoi: "Un monde maximal n'a pas d'autre extension que lui-même : $¬p$ est forcée si et seulement si $p$ ne l'est pas en w. Au sommet d'un modèle, le raisonnement redevient classique.",
    },
  ],
};
