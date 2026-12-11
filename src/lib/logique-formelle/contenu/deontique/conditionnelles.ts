import type { Chapitre, ModeleSaisi } from "../types";

/**
 * Chisholm en mondes ordonnés. w1 : Jones va et prévient (g, t) ; w2 : il va sans prévenir (g) ; w3 : il ne va pas et
 * ne prévient pas (rien) ; w4 : il ne va pas mais prévient (t). Une flèche va d'un monde vers un monde strictement
 * meilleur. Rang 0 : w1 ; rang 1 : w2 et w3 (une violation chacun) ; rang 2 : w4 (deux violations).
 */
const rangs: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { "": [["w2", "w1"], ["w3", "w1"], ["w4", "w1"], ["w4", "w2"], ["w4", "w3"]] },
  valuation: { g: ["w1", "w2"], t: ["w1", "w4"] },
};

/** Un monde actuel w1 où p est faux, et l'idéal w2 : pour les formules monadiques de la première section. */
const monadique: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"], ["w2", "w2"]] },
  valuation: { p: ["w1"], q: [] },
};

export const conditionnelles: Chapitre = {
  id: "conditionnelles",
  titre: "Les obligations conditionnelles",
  resume: "O(ψ | φ) : pourquoi ni φ → O ψ ni O(φ → ψ) ne suffisent ; la logique dyadique (von Wright 1956, Hansson 1969, Lewis 1974), la sémantique par préférence, le détachement, la défaisabilité.",
  notions: [
    { id: "probleme", nom: "Deux lectures monadiques du « si… il faut »" },
    { id: "prior54", nom: "Le paradoxe de l'obligation dérivée (Prior, 1954)" },
    { id: "dyadique", nom: "Le langage dyadique O(ψ | φ)" },
    { id: "preference", nom: "La sémantique par préférence" },
    { id: "proprietes", nom: "Principes valides de la logique dyadique" },
    { id: "detachement", nom: "Détachement factuel et détachement déontique" },
    { id: "renforcement", nom: "L'échec du renforcement de l'antécédent" },
    { id: "chisholm", nom: "Chisholm en logique dyadique" },
    { id: "reparation", nom: "Devoirs de réparation (obligations contraires au devoir)" },
    { id: "defaisable", nom: "Défaisabilité et obligations prima facie" },
    { id: "limites", nom: "Ce que la logique dyadique ne règle pas" },
  ],
  sections: [
    {
      id: "probleme",
      titre: "Le problème : « si… alors il faut »",
      blocs: [
        {
          b: "p",
          t: "Dans le chapitre précédent, Chisholm et Forrester ont montré que les obligations **conditionnelles** posent problème à SDL. Reprenons le problème à la racine : que veut dire « si $φ$, alors il faut $ψ$ » ? SDL n'a que deux manières de l'écrire, qui sont **deux lectures monadiques**, c'est-à-dire avec le seul opérateur $O$ placé devant une formule.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Portée large : $O(φ → ψ)$", t: "« Il est obligatoire que (si $φ$, alors $ψ$) » : l'obligation porte sur tout le conditionnel. C'est une obligation inconditionnelle, qui impose de ne pas être dans le cas où $φ$ et non-$ψ$." },
            { titre: "Portée étroite : $φ → O ψ$", t: "« Si $φ$, alors (il est obligatoire que $ψ$) » : le conditionnel porte sur une obligation. Si $φ$ est vrai, on peut détacher $O ψ$ par modus ponens." },
          ],
        },
        {
          b: "p",
          t: "Aucune ne convient. Le chapitre précédent a montré les ennuis de la seconde avec Chisholm ; voyons-les en regard.",
        },
        {
          b: "thm",
          nom: "Les défauts des deux lectures",
          t: "En SDL : (a) $O ¬φ → O(φ → ψ)$ : si $φ$ est interdit, alors tout conditionnel qui l'a pour antécédent est obligatoire. (b) $¬φ → (φ → O ψ)$ : si $φ$ est faux, « si $φ$ alors il faut $ψ$ » est vraie, pour n'importe quel $ψ$. (c) $O(φ → ψ) ∧ φ → O ψ$ n'est **pas** valide : on ne peut pas détacher $O ψ$ de la lecture large. (d) $φ ∧ (φ → O ψ) → O ψ$ est valide : la lecture étroite détache.",
          preuve: "(a) De $¬φ → (φ → ψ)$, tautologie, la monotonie donne $O ¬φ → O(φ → ψ)$. (b) C'est la tautologie $¬φ → (φ → χ)$ avec $χ$ égale à $O ψ$. (d) est le modus ponens. (c) Soit un modèle à deux mondes : en $w1$, $φ$ vraie ; l'alternative $w2$ voit $φ → ψ$ vraie parce que $φ$ y est fausse, et $ψ$ fausse : $O(φ → ψ)$ est vraie en $w1$, $φ$ aussi, mais $O ψ$ est fausse.",
        },
        {
          b: "kripke",
          modele: monadique,
          formules: ["p", "O ¬p", "O(p → q)", "p → O q", "O q"],
          titre: "Les deux défauts sur un modèle",
          legende: "En w1, $p$ est vraie ; dans l'unique alternative idéale w2, $p$ et $q$ sont fausses. $O ¬p$ est vraie ($p$ est interdite), donc $O(p → q)$ aussi : on **doit** que si $p$ alors $q$, pour un $q$ quelconque ; et pourtant $O q$ est fausse. La portée large ne permet pas de détacher. Prenons la lecture étroite : $p → O q$ est fausse ici, parce que $p$ est vraie et $O q$ fausse ; mais dès que $p$ est fausse, elle est vraie quel que soit $q$.",
        },
        {
          b: "histoire",
          titre: "Prior et l'obligation dérivée (1954)",
          t: "Arthur Prior (« The Paradoxes of Derived Obligation », *Mind*, 63, 1954, p. 64-65) remarque que $O ¬p → O(p → q)$ donne pour $p$ « voler » et $q$ « fournir un faux témoignage » : si voler est interdit, **il est obligatoire que** s'il vole, il commette un faux témoignage. Même schéma que (a). La formule vient de la monotonie, et on la dit paradoxe de l'**obligation dérivée** : elle n'est pas fausse en logique, mais elle ne dit rien d'utile : elle ne donne **aucune** obligation propre à qui a déjà volé.",
        },
        {
          b: "piege",
          titre: "Ni l'une ni l'autre ne représente « s'il vole, il doit restituer »",
          t: "Pour dire « s'il vole, il doit rendre », la portée large est trop faible (elle n'impose rien à celui qui a volé) et la portée étroite est vide dès qu'on ne vole pas (elle est alors vraie pour n'importe quel conséquent). Il faut un opérateur nouveau, qui lie l'obligation à la condition **sans** passer par le conditionnel matériel.",
        },
      ],
    },
    {
      id: "dyadique",
      titre: "La logique dyadique",
      blocs: [
        {
          b: "p",
          t: "L'idée, qui remonte à von Wright, est de prendre l'obligation conditionnelle comme **primitive**. On écrit O(ψ | φ), qui se lit « sachant $φ$, il est obligatoire que $ψ$ », ou « il faut $ψ$ dans les circonstances $φ$ ». La notation n'est pas celle des formules du moteur : elle n'est utilisée qu'en texte dans ce chapitre. L'opérateur est **dyadique** (à deux arguments) : un conséquent et une condition.",
        },
        {
          b: "def",
          titre: "langage dyadique",
          t: [
            "On ajoute au langage propositionnel l'opérateur à deux places O(ψ | φ) (obligation de $ψ$ **sachant** $φ$), pour toutes formules $φ$ et $ψ$. On définit P(ψ | φ) comme ¬O(¬ψ | φ) (permission conditionnelle).",
            "L'obligation **inconditionnelle** (monadique) est le cas où la condition est vide : $O ψ$ se définit comme O(ψ | ⊤). Ainsi la logique dyadique **contient** SDL.",
          ],
        },
        {
          b: "histoire",
          titre: "Von Wright, Hansson, Lewis",
          t: [
            "**Von Wright** propose le premier système dyadique dans « A Note on Deontic Logic and Derived Obligation » (*Mind*, 65, 1956, p. 507-509), précisément pour échapper au paradoxe de Prior, puis dans « A New System of Deontic Logic » (1964). **Bengt Hansson** (« An Analysis of Some Deontic Logics », *Noûs*, 3, 1969) lui donne une sémantique par **préférence entre mondes** et compare plusieurs systèmes. **David Lewis** (« Semantic Analyses for Dyadic Deontic Logic », 1974, dans S. Stenlund (dir.), *Logical Theory and Semantic Analysis*) la rapproche de sa sémantique des sphères de similarité pour les conditionnels contrefactuels. Elle est aussi étudiée par Danielsson (1968) et van Fraassen (« The Logic of Conditional Obligation », 1972).",
          ],
        },
        {
          b: "h",
          t: "La sémantique par préférence",
        },
        {
          b: "p",
          t: "Au lieu d'une relation d'alternative **de chaque monde**, on se donne un **classement des mondes** du meilleur au pire : le monde $w$ est « au moins aussi bon que » $v$. Un monde qui ne viole aucune norme est meilleur qu'un monde qui en viole. On évalue O(ψ | φ) en regardant, parmi les mondes où $φ$ est vrai, les **meilleurs**, et en demandant si $ψ$ y est vrai.",
        },
        {
          b: "def",
          titre: "modèle de préférence et vérité",
          t: [
            "Un **modèle de préférence** est un triplet (W, ≥, V) : W un ensemble de mondes, ≥ un **préordre** (« au moins aussi bon que », réflexif et transitif) et V une valuation. On suppose W fini (hypothèse de limite).",
            "Pour une formule $φ$, les **meilleurs mondes $φ$** sont les mondes où $φ$ est vraie et qui ne sont dépassés strictement par aucun autre monde où $φ$ est vraie. O(ψ | φ) est vraie dans le modèle si et seulement si $ψ$ est vraie en **tous** les meilleurs mondes $φ$. P(ψ | φ) est vraie si $ψ$ est vraie en **au moins un** meilleur monde $φ$.",
          ],
        },
        {
          b: "p",
          t: "C'est la sémantique des contrefactuels, lue comme un classement de **valeur** et non de ressemblance : pour l'hypothèse de la limite et la clause de Lewis qui s'en passe, voir le chapitre « Les mondes les plus proches » de la logique conditionnelle. Avec un préordre **à deux niveaux** (les mondes idéaux, puis les autres), $O ψ$ défini comme O(ψ | ⊤) donne l'obligation de SDL ; la relation d'alternative n'étant plus propre à chaque monde, les itérations $O O p$ se réduisent à $O p$ (comme en KD45).",
        },
        {
          b: "p",
          t: "Voici les quatre mondes d'une situation à la Chisholm : $g$ : Jones va aider ses voisins ; $t$ : il les prévient. Le monde où il va et prévient est le meilleur. Le monde où il ne va pas et ne prévient pas (une seule violation : il devait y aller), et celui où il va sans prévenir (une seule violation : il devait prévenir), sont également bons mais moins bons que le premier. Le pire : ne pas aller et prévenir (deux violations).",
        },
        {
          b: "kripke",
          modele: rangs,
          titre: "Quatre mondes classés",
          legende: "Une flèche part d'un monde et mène à un monde **strictement meilleur**. w1 ($g$ et $t$) est le meilleur. w2 ($g$ sans $t$) et w3 (ni $g$ ni $t$) viennent ensuite, à égalité. w4 ($t$ sans $g$) est le pire. Le dessin est celui d'un classement : il ne s'interprète pas avec l'opérateur $O$ du moteur.",
        },
        {
          b: "p",
          t: "Calculons les obligations de Chisholm. **O(g | ⊤)** : le meilleur monde est w1, où $g$ est vrai : c'est vrai. **O(t | g)** : parmi les mondes $g$ (w1 et w2), le meilleur est w1, où $t$ est vrai : c'est vrai. **O(¬t | ¬g)** : parmi les mondes ¬$g$ (w3 et w4), le meilleur est w3, où $t$ est faux : c'est vrai. Reste le fait : le monde actuel est w3 ($¬g$ et $¬t$). Les quatre phrases sont vraies **ensemble**, sans contradiction.",
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Ce qui est valide et ce qui ne l'est pas",
      blocs: [
        {
          b: "p",
          t: "Dans un modèle de préférence fini, les principes suivants sont valides, pour toutes formules. Chacun se prouve en regardant les meilleurs mondes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réflexivité : O(φ | φ)", t: "Les meilleurs mondes $φ$ sont des mondes $φ$." },
            { titre: "Équivalence à gauche", t: "Si $φ$ et $χ$ sont logiquement équivalentes, O(ψ | φ) et O(ψ | χ) le sont : les conditions ne comptent que par les mondes qu'elles sélectionnent." },
            { titre: "Affaiblissement à droite", t: "Si O(ψ | φ) et si $ψ$ entraîne $χ$, alors O(χ | φ) : c'est la monotonie. Elle redonne **Ross** : $O ψ$ entraîne O(ψ ∨ χ | ⊤)." },
            { titre: "Conjonction", t: "O(ψ | φ) et O(χ | φ) donnent O(ψ ∧ χ | φ) : les mêmes meilleurs mondes." },
            { titre: "Cohérence", t: "Si $φ$ est satisfiable, O(ψ | φ) et O(¬ψ | φ) ne sont pas vraies ensemble : c'est D conditionnel (il y a au moins un meilleur monde $φ$)." },
            { titre: "Détachement déontique", t: "O(φ | ⊤) et O(ψ | φ) donnent O(ψ | ⊤) : si l'idéal est $φ$, alors l'idéal est aussi $ψ$." },
          ],
        },
        {
          b: "thm",
          nom: "Le détachement déontique",
          t: "Dans tout modèle de préférence fini, si O(φ | ⊤) et O(ψ | φ) sont vraies, alors $O ψ$, c'est-à-dire O(ψ | ⊤), est vraie.",
          preuve: "Soit $m$ un meilleur monde (parmi tous). Par O(φ | ⊤), $φ$ est vraie en $m$. Aucun monde n'est strictement meilleur que $m$, donc aucun monde $φ$ non plus : $m$ est un meilleur monde $φ$. Par O(ψ | φ), $ψ$ est vraie en $m$. Tous les meilleurs mondes satisfont $ψ$.",
        },
        {
          b: "h",
          t: "Ce qui n'est pas valide",
        },
        {
          b: "cartes",
          items: [
            { titre: "Renforcement de l'antécédent", t: "O(ψ | φ) n'entraîne pas O(ψ | φ ∧ χ). Ajouter une condition peut changer les meilleurs mondes : l'obligation est **défaisable**." },
            { titre: "Détachement factuel", t: "O(ψ | φ) et $φ$ n'entraînent pas $O ψ$ (c'est-à-dire O(ψ | ⊤)). Le fait $φ$ n'a pas d'effet sur le classement, qui reste le même : les meilleurs mondes **tout court** peuvent être des mondes $¬φ$." },
            { titre: "Transitivité", t: "O(ψ | φ) et O(χ | ψ) n'entraînent pas O(χ | φ). (« Si tu empruntes, rends ; si tu rends, remercie » ne donne pas « si tu empruntes, remercie » : les meilleurs mondes $φ$ ne sont pas des meilleurs mondes $ψ$.)" },
            { titre: "Contraposition", t: "O(ψ | φ) n'entraîne pas O(¬φ | ¬ψ). Les conditions ne sont pas symétriques." },
          ],
        },
        {
          b: "ex",
          titre: "Le renforcement échoue sur Chisholm",
          t: "On a O(¬t | ¬g) : parmi les mondes où Jones ne va pas, il ne prévient pas (w3). Renforçons la condition avec $t$ : O(¬t | ¬g ∧ t) est fausse, car dans les mondes $¬g ∧ t$ (seulement w4) le seul meilleur monde est w4, où $t$ est vrai. L'obligation de ne pas prévenir disparaît dès qu'on **suppose** que Jones a prévenu. On a bien O(¬t | ¬g) sans O(¬t | ¬g ∧ t).",
        },
        {
          b: "h",
          t: "Le détachement factuel : ce qu'on perd et ce qu'on peut garder",
        },
        {
          b: "p",
          t: "La perte du détachement factuel est le prix à payer pour Chisholm. De O(¬t | ¬g) et $¬g$, on voudrait tirer « il ne doit pas prévenir **maintenant** ». Ce n'est plus un théorème. Deux remèdes classiques. On peut ajouter un **opérateur d'obligation actuelle**, qui lit la condition **dans le monde réel** : l'obligation « actuelle » est vraie quand le meilleur monde **compatible avec les faits** satisfait $ψ$ (Jones et Pörn, « Ideality, Sub-ideality and Deontic Logic », 1985 ; Carmo et Jones, 2002). Ou on **distingue** l'obligation **idéale** O(g | ⊤) (ce qu'il aurait fallu) de l'obligation **conditionnelle** (ce qu'il faut maintenant). Les deux obligations sont de natures différentes : elles ne se contredisent pas.",
        },
        {
          b: "h",
          t: "Un renforcement prudent : la monotonie rationnelle",
        },
        {
          b: "p",
          t: "Quand le préordre est **total** (c'est le cas des classements de Lewis), un renforcement reste permis si la condition ajoutée est **compatible** avec les meilleurs mondes $φ$ : de O(ψ | φ) et P(χ | φ), on tire O(ψ | φ ∧ χ). C'est la **monotonie rationnelle** (axiome CV de Lewis, règle de Kraus, Lehmann et Magidor), démontrée dans le chapitre « Ce qui ne vaut plus » de la logique conditionnelle et rapportée aux logiques non monotones dans le chapitre « Les systèmes conditionnels ». Elle n'autorise pas le renforcement de Chisholm : $t$ est faux dans le meilleur monde $¬g$ (w3), donc P(t | ¬g) est fausse.",
        },
      ],
    },
    {
      id: "reparation",
      titre: "Les devoirs de réparation",
      blocs: [
        {
          b: "p",
          t: "La logique dyadique a été pensée pour une catégorie précise d'obligations : celles qui **naissent d'une violation**. Si tu casses le vase, tu dois le rembourser ; si tu as menti, tu dois te rétracter ; si le contrat n'est pas exécuté, des dommages-intérêts sont dus. On les appelle obligations **contraires au devoir** (*contrary-to-duty*) ou **devoirs de réparation** : leur condition est la violation d'une obligation primaire. Elles sont la matière de Chisholm et de Forrester.",
        },
        {
          b: "ex",
          titre: "Casser, puis rembourser",
          t: "Soit $c$ : « tu casses le vase » ; $r$ : « tu rembourses ». L'obligation primaire est O(¬c | ⊤). Le devoir de réparation est O(r | c). Dans le classement, les mondes sans casse sont les meilleurs ; parmi les mondes où l'on casse, ceux où l'on rembourse sont les meilleurs. Les deux obligations sont vraies ensemble, et si tu as cassé le vase, la première est violée alors que la seconde ne l'est pas encore.",
        },
        {
          b: "p",
          t: "Deux remarques. D'abord, on ne peut **pas** dire que la réparation est obligatoire tout court : O(r | ⊤) serait faux, puisque dans les meilleurs mondes on ne casse rien et qu'on n'a donc rien à rembourser. Ensuite, un devoir de réparation n'**efface** pas la violation : un monde où l'on casse et rembourse reste moins bon qu'un monde où l'on ne casse pas. C'est exactement ce que le classement à plusieurs niveaux représente, et que SDL, avec ses deux niveaux (idéal et non idéal), ne peut pas dire.",
        },
      ],
    },
    {
      id: "defaisable",
      titre: "Défaisabilité",
      blocs: [
        {
          b: "p",
          t: "Les obligations réelles se laissent presque toujours **défaire** par des circonstances particulières. Platon en donne déjà un exemple (*République*, I, 331c) : on doit rendre ce qu'on a emprunté, sauf si l'ami qui avait prêté ses armes est devenu fou et les réclame pour nuire. Une obligation vaut « en règle générale », jusqu'à preuve d'une exception.",
        },
        {
          b: "def",
          titre: "obligation défaisable et prima facie",
          t: "Une obligation est **défaisable** quand elle cesse de valoir si l'on ajoute une information (la condition se renforce). W. D. Ross (*The Right and the Good*, 1930) parle de devoirs **prima facie** : des devoirs qui s'imposent *à première vue* mais peuvent être surpassés par d'autres. La logique dyadique les représente parce qu'elle **refuse** le renforcement de l'antécédent.",
        },
        {
          b: "ex",
          titre: "Rendre ses armes",
          t: "O(rendre | emprunté) : parmi les mondes où on a emprunté, les meilleurs sont ceux où on rend. Mais O(¬rendre | emprunté ∧ prêteur fou) est vraie : parmi les mondes où l'emprunteur a reçu les armes d'un prêteur devenu furieux, les meilleurs sont ceux où il ne rend pas. Les deux obligations coexistent, sans contradiction, car la seconde a une condition plus riche. C'est le **principe de spécificité** : l'obligation de la condition la plus précise l'emporte.",
        },
        {
          b: "p",
          t: "D'autres formalismes capturent la même idée par d'autres moyens. La **logique des défauts** de Reiter (1980) lit les obligations comme des règles par défaut ; John Horty (*Reasons as Defaults*, 2012) y voit des **raisons** qui peuvent être surpassées. Dans la **logique des entrées-sorties** de Makinson et van der Torre (2000), les normes sont des **paires** (condition, obligation) et non des formules, ce qui évite d'avoir à écrire une implication : la déduction se fait sur des paires, sans contraposition. Le renforcement de la condition, présent dans le système de base, est retiré dans les variantes conçues pour les obligations contraires au devoir.",
        },
      ],
    },
    {
      id: "limites",
      titre: "Ce que la logique dyadique ne règle pas",
      blocs: [
        {
          b: "p",
          t: "La logique dyadique corrige le Samaritain (pas d'obligation de $r$ dans O(h | r)), Chisholm (cohérent et indépendant) et le paradoxe de Prior (O(¬p | ⊤) n'entraîne plus d'obligation sur les conséquences de $p$). Elle laisse intacts le **paradoxe de Ross** (affaiblissement à droite), le **libre choix** (c'est une question de permission), et les **dilemmes** (elle les écarte par la cohérence). Elle a aussi ses propres difficultés : un choix de **sémantique** (préordre partiel ou total, hypothèse de limite) qui fait varier les principes valides ; et le sens exact de l'**obligation actuelle**, qui reste discuté (Åqvist, Carmo et Jones).",
        },
        {
          b: "retenir",
          t: [
            "Deux lectures monadiques du « si… il faut » : $O(φ → ψ)$ (portée large) et $φ → O ψ$ (portée étroite). Aucune ne convient (Prior 1954 : $O ¬φ → O(φ → ψ)$ ; $¬φ → (φ → O ψ)$).",
            "La logique **dyadique** prend O(ψ | φ) comme primitive ; $O ψ$ est O(ψ | ⊤). Von Wright (1956), Hansson (1969), Lewis (1974).",
            "Sémantique : un préordre sur les mondes ; O(ψ | φ) est vraie quand tous les **meilleurs** mondes $φ$ sont $ψ$.",
            "Valides : réflexivité, équivalence à gauche, affaiblissement à droite, conjonction, cohérence, **détachement déontique**. Non valides : **renforcement de l'antécédent**, **détachement factuel**, transitivité, contraposition.",
            "Chisholm : $O(g | ⊤)$, O(t | g), O(¬t | ¬g) et $¬g$ sont cohérentes et indépendantes.",
            "Les obligations sont **défaisables** (devoirs *prima facie*) ; la logique dyadique ne règle ni Ross ni le libre choix.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c01",
      niveau: 1,
      notions: ["probleme"],
      type: "qcm",
      question: "Quelle formule exprime « il est obligatoire que, s'il pleut, tu prennes un parapluie » (p : « il pleut », q : « tu prends un parapluie ») en SDL, avec la **portée large** ?",
      options: [
        { t: "$O(p → q)$", juste: true, pourquoi: "L'opérateur porte sur le conditionnel tout entier." },
        { t: "$p → O q$", pourquoi: "C'est la portée étroite : « s'il pleut, alors il faut un parapluie »." },
        { t: "$O p → O q$", pourquoi: "C'est autre chose : un conditionnel entre deux obligations." },
        { t: "$O(p ∧ q)$", pourquoi: "Ce serait obligatoire qu'il pleuve et qu'on prenne le parapluie." },
      ],
    },
    {
      id: "c02",
      niveau: 1,
      notions: ["probleme"],
      type: "formaliser",
      phrase: "Il faut que, s'il pleut, tu prennes un parapluie.",
      dictionnaire: { p: "Il pleut.", q: "Tu prends un parapluie." },
      attendue: "O(p → q)",
    },
    {
      id: "c03",
      niveau: 1,
      notions: ["probleme"],
      type: "formaliser",
      phrase: "S'il pleut, alors il faut que tu prennes un parapluie.",
      dictionnaire: { p: "Il pleut.", q: "Tu prends un parapluie." },
      attendue: "p → O q",
    },
    {
      id: "c04",
      niveau: 1,
      notions: ["dyadique"],
      type: "vraifaux",
      affirmation: "En logique dyadique, l'obligation inconditionnelle $O ψ$ se définit comme l'obligation conditionnelle de $ψ$ sachant une condition toujours vraie (⊤).",
      juste: true,
      pourquoi: "O ψ := O(ψ | ⊤). La logique dyadique contient donc SDL comme cas particulier.",
    },
    {
      id: "c05",
      niveau: 2,
      notions: ["prior54", "probleme"],
      type: "valide-modal",
      formule: "O ¬p → O(p → q)",
      systeme: "KD",
      consigne: "Le paradoxe de l'obligation dérivée : si $p$ est interdit, tout conditionnel de la forme « si $p$ alors $q$ » est-il obligatoire ?",
    },
    {
      id: "c06",
      niveau: 2,
      notions: ["probleme"],
      type: "valide-modal",
      formule: "¬p → (p → O q)",
      systeme: "KD",
      consigne: "Avec la portée étroite : si $p$ est faux, la phrase « si $p$ alors il faut $q$ » est-elle vraie, pour tout $q$ ?",
    },
    {
      id: "c07",
      niveau: 2,
      notions: ["detachement", "probleme"],
      type: "valide-modal",
      formule: "O q",
      systeme: "KD",
      premisses: ["O(p → q)", "p"],
      consigne: "Peut-on détacher $O q$ de la portée large $O(p → q)$ et du fait $p$ ? Sinon, construis un contre-modèle sériel.",
    },
    {
      id: "c08",
      niveau: 2,
      notions: ["detachement", "probleme"],
      type: "valide-modal",
      formule: "O q",
      systeme: "KD",
      premisses: ["p → O q", "p"],
      consigne: "Et de la portée étroite $p → O q$ et du fait $p$ ?",
    },
    {
      id: "c09",
      niveau: 2,
      notions: ["detachement"],
      type: "valide-modal",
      formule: "O q",
      systeme: "KD",
      premisses: ["O p", "O(p → q)"],
      consigne: "Le détachement **déontique** : de $O p$ et $O(p → q)$, peut-on tirer $O q$ ?",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["prior54"],
      type: "qcm",
      question: "Prior (1954) illustre le paradoxe de l'obligation dérivée avec « il est interdit de voler ». Quelle conclusion bizarre en tire-t-il ?",
      options: [
        { t: "Il est obligatoire que, si l'on vole, on commette un faux témoignage.", juste: true, pourquoi: "$O ¬p → O(p → q)$ donne l'obligation de tout conditionnel dont l'antécédent est interdit, y compris absurde." },
        { t: "Il est obligatoire de voler.", pourquoi: "On n'obtient jamais $O p$ de $O ¬p$ ; ce serait contradictoire avec D." },
        { t: "Voler est permis.", pourquoi: "$O ¬p$ exclut $P p$." },
        { t: "Il est interdit de ne pas voler.", pourquoi: "Ce serait $F ¬p$, soit $O p$ : l'inverse de l'hypothèse." },
      ],
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["dyadique", "preference"],
      type: "qcm",
      question: "Dans un modèle de préférence, quand O(ψ | φ) est-elle vraie ?",
      options: [
        { t: "Quand $ψ$ est vraie dans tous les meilleurs mondes où $φ$ est vraie.", juste: true, pourquoi: "C'est la définition : on regarde les mondes $φ$ et, parmi eux, les meilleurs." },
        { t: "Quand $ψ$ est vraie dans tous les mondes où $φ$ est vraie.", pourquoi: "Ce serait une implication stricte, sans préférence : toutes les violations compteraient." },
        { t: "Quand $φ → ψ$ est vraie au monde actuel.", pourquoi: "C'est le conditionnel matériel, qui ne dit rien d'obligation." },
        { t: "Quand $ψ$ est vraie au meilleur monde du modèle.", pourquoi: "C'est l'obligation inconditionnelle O(ψ | ⊤), qui ne tient pas compte de $φ$." },
      ],
    },
    {
      id: "c12",
      niveau: 2,
      notions: ["preference"],
      type: "nombre",
      question: "Un modèle a quatre mondes classés : w1 (rang 0, le meilleur), w2 et w3 (rang 1), w4 (rang 2). Les mondes $¬g$ sont w3 et w4. Combien de **meilleurs mondes** $¬g$ y a-t-il ?",
      reponse: 1,
      pourquoi: "Parmi w3 (rang 1) et w4 (rang 2), seul w3 n'est dépassé par aucun autre monde $¬g$ : il est le seul meilleur monde $¬g$.",
    },
    {
      id: "c13",
      niveau: 2,
      notions: ["preference"],
      type: "nombre",
      question: "Même modèle : combien de meilleurs mondes $g$ y a-t-il, sachant que $g$ est vrai en w1 et w2 ?",
      reponse: 1,
      pourquoi: "w1 (rang 0) dépasse strictement w2 (rang 1). Le seul meilleur monde $g$ est w1.",
    },
    {
      id: "c14",
      niveau: 3,
      notions: ["preference", "chisholm"],
      type: "vraifaux",
      affirmation: "Dans le modèle des rangs (w1 : $g$ et $t$ ; w2 : $g$ sans $t$ ; w3 : ni l'un ni l'autre ; w4 : $t$ sans $g$ ; classement w1 > w2 = w3 > w4), O(t | g) et O(¬t | ¬g) sont toutes deux vraies.",
      juste: true,
      pourquoi: "Le meilleur monde $g$ est w1 (où $t$ est vrai) : O(t | g). Le meilleur monde $¬g$ est w3 (où $t$ est faux) : O(¬t | ¬g). Avec O(g | ⊤), c'est la solution dyadique à Chisholm.",
    },
    {
      id: "c15",
      niveau: 3,
      notions: ["proprietes"],
      type: "qcm",
      question: "Lequel de ces principes est **valide** dans la logique dyadique à préférence ?",
      options: [
        { t: "Affaiblissement à droite : de O(ψ | φ) et $ψ → χ$ valide, on tire O(χ | φ).", juste: true, pourquoi: "Les meilleurs mondes $φ$ sont des mondes $ψ$, donc des mondes $χ$." },
        { t: "Renforcement de l'antécédent : de O(ψ | φ), on tire O(ψ | φ ∧ χ).", pourquoi: "C'est faux : les meilleurs mondes $φ ∧ χ$ ne sont pas forcément des meilleurs mondes $φ$." },
        { t: "Détachement factuel : de O(ψ | φ) et $φ$, on tire O(ψ | ⊤).", pourquoi: "Le fait $φ$ ne change pas le classement : les meilleurs mondes tout court peuvent être des mondes $¬φ$." },
        { t: "Transitivité : de O(ψ | φ) et O(χ | ψ), on tire O(χ | φ).", pourquoi: "Les meilleurs mondes $φ$ ne sont pas des meilleurs mondes $ψ$ ; la transitivité échoue." },
      ],
    },
    {
      id: "c16",
      niveau: 3,
      notions: ["renforcement", "defaisable"],
      type: "vraifaux",
      affirmation: "Si O(ψ | φ) est vraie, alors O(ψ | φ ∧ χ) l'est aussi, pour toute formule $χ$.",
      juste: false,
      pourquoi: "C'est le renforcement de l'antécédent, invalide : en ajoutant $χ$, on peut changer les meilleurs mondes sélectionnés. Dans l'exemple de Chisholm, O(¬t | ¬g) est vraie, mais pas O(¬t | ¬g ∧ t).",
    },
    {
      id: "c17",
      niveau: 3,
      notions: ["renforcement", "defaisable"],
      type: "qcm",
      question: "« On doit rendre ce qu'on a emprunté. » Mais « si le prêteur est devenu fou, on ne doit pas le rendre » (Platon). Que montre cet exemple ?",
      options: [
        { t: "Que le renforcement de l'antécédent échoue : l'obligation est défaisable.", juste: true, pourquoi: "O(rendre | emprunté) est vraie, O(¬rendre | emprunté ∧ prêteur fou) aussi : ajouter une condition renverse l'obligation." },
        { t: "Que D est faux.", pourquoi: "Aucune contradiction : les deux conditions sont différentes." },
        { t: "Que la logique dyadique est inconsistante.", pourquoi: "Elle est consistante : c'est ce qu'elle permet de représenter." },
        { t: "Que le détachement factuel est valide.", pourquoi: "L'exemple ne dit rien du détachement factuel." },
      ],
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["detachement", "chisholm"],
      type: "qcm",
      question: "Dans quel cas le détachement est-il **valide** en logique dyadique ?",
      options: [
        { t: "Détachement déontique : de O(φ | ⊤) et O(ψ | φ), on tire O(ψ | ⊤).", juste: true, pourquoi: "Les meilleurs mondes sont des mondes $φ$, et ils sont aussi les meilleurs mondes $φ$ : ils satisfont $ψ$." },
        { t: "Détachement factuel : de O(ψ | φ) et du fait $φ$, on tire $O ψ$.", pourquoi: "Non valide : le fait $φ$ n'entre pas dans le classement." },
        { t: "Les deux sont valides.", pourquoi: "Le factuel échoue." },
        { t: "Aucun des deux n'est valide.", pourquoi: "Le déontique l'est." },
      ],
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["chisholm", "dyadique"],
      type: "qcm",
      question: "Pourquoi les quatre phrases de Chisholm sont-elles **indépendantes** en logique dyadique ?",
      options: [
        { t: "Parce que chaque phrase est vraie dans un modèle où les trois autres peuvent être fausses (ou vraies), aucune n'étant déductible des autres.", juste: true, pourquoi: "Les obligations O(g | ⊤), O(t | g), O(¬t | ¬g) portent sur des ensembles de mondes différents ; on peut varier le classement sans toucher aux autres." },
        { t: "Parce qu'on a supprimé l'axiome D.", pourquoi: "On le garde : la cohérence est un principe valide." },
        { t: "Parce que le fait $¬g$ est obligatoire.", pourquoi: "Ce n'est pas le cas." },
        { t: "Parce que chaque phrase est un théorème.", pourquoi: "Une phrase théorème n'est pas indépendante." },
      ],
    },
    {
      id: "c20",
      niveau: 3,
      notions: ["probleme", "limites"],
      type: "valide-modal",
      formule: "O(p → q)",
      systeme: "KD",
      premisses: ["O q"],
      consigne: "Si $q$ est obligatoire, le conditionnel « si $p$ alors $q$ » l'est-il ? (C'est un autre défaut de la portée large.)",
    },
    {
      id: "c23",
      niveau: 4,
      notions: ["detachement", "limites"],
      type: "qcm",
      question: "Pourquoi la perte du détachement factuel est-elle un problème pour la logique dyadique ?",
      options: [
        { t: "Parce que de O(¬t | ¬g) et du fait $¬g$, on voudrait tirer l'obligation actuelle de ne pas prévenir.", juste: true, pourquoi: "On voit que Jones ne doit pas prévenir « maintenant » ; la logique dyadique de base ne le dit pas : il faut ajouter une obligation actuelle." },
        { t: "Parce qu'elle fait échouer D.", pourquoi: "La cohérence reste valide." },
        { t: "Parce qu'elle rend Ross faux.", pourquoi: "Ross subsiste." },
        { t: "Parce qu'elle empêche toute obligation inconditionnelle.", pourquoi: "On a toujours $O ψ$ := O(ψ | ⊤)." },
      ],
    },
    {
      id: "c24",
      niveau: 4,
      notions: ["limites", "proprietes"],
      type: "vraifaux",
      affirmation: "La logique dyadique à préférence résout le paradoxe de Ross.",
      juste: false,
      pourquoi: "L'affaiblissement à droite est valide : O(p | ⊤) entraîne O(p ∨ q | ⊤). Le paradoxe de Ross est intact, comme le libre choix.",
    },
    {
      id: "c25",
      niveau: 4,
      notions: ["defaisable", "limites"],
      type: "qcm",
      question: "Que sont les devoirs *prima facie* de W. D. Ross (1930) ?",
      options: [
        { t: "Des devoirs valables à première vue, qui peuvent être surpassés par d'autres dans une situation donnée.", juste: true, pourquoi: "Ils sont défaisables : on les formalise par des obligations conditionnelles sans renforcement." },
        { t: "Des devoirs imposés par la loi.", pourquoi: "Ce n'est pas la distinction." },
        { t: "Des devoirs qui n'admettent aucune exception.", pourquoi: "C'est l'inverse." },
        { t: "Des devoirs de politesse seulement.", pourquoi: "Ross parle de fidélité, de réparation, de bienfaisance, de justice." },
      ],
    },
    {
      id: "c26",
      niveau: 4,
      notions: ["preference"],
      type: "nombre",
      question: "Un modèle a quatre mondes classés (rang 0 : u1 ; rang 1 : u2 ; rang 2 : u3 ; rang 3 : u4). $φ$ est vraie en u2, u3 et u4 seulement ; $ψ$ en u2 seulement. Combien de meilleurs mondes $φ ∧ ¬ψ$ ? (Rappel : on ne compare que des mondes $φ ∧ ¬ψ$.)",
      reponse: 1,
      pourquoi: "Les mondes $φ ∧ ¬ψ$ sont u3 et u4 ; u3 (rang 2) est meilleur que u4 (rang 3). Il y a un seul meilleur monde. Notons que O(ψ | φ) est vraie : le seul meilleur monde $φ$ est u2, où $ψ$ est vrai.",
    },
    {
      id: "c26b",
      niveau: 4,
      notions: ["reparation"],
      type: "qcm",
      question: "Pourquoi O(r | ⊤) (« il faut rembourser ») n'est-elle pas vraie dans l'exemple du vase cassé ?",
      options: [
        { t: "Parce que les meilleurs mondes tout court sont ceux où l'on ne casse rien, et où il n'y a donc rien à rembourser.", juste: true, pourquoi: "O(r | ⊤) examine les meilleurs mondes sans condition. Le devoir de réparation ne vaut que sous la condition $c$ : c'est O(r | c)." },
        { t: "Parce que la logique dyadique ne permet pas de condition ⊤.", pourquoi: "Au contraire : O ψ est défini comme O(ψ | ⊤)." },
        { t: "Parce que rembourser est interdit.", pourquoi: "Rien de tel : O(r | c) est vraie." },
        { t: "Parce que le vase n'a pas de valeur.", pourquoi: "La valeur du vase n'intervient pas dans le raisonnement." },
      ],
    },
    {
      id: "c26c",
      niveau: 4,
      notions: ["reparation", "chisholm"],
      type: "vraifaux",
      affirmation: "Dans le classement des mondes, un monde où l'on casse le vase puis où l'on rembourse est aussi bon qu'un monde où l'on ne casse rien.",
      juste: false,
      pourquoi: "La réparation n'efface pas la violation : le monde où l'on ne casse rien est strictement meilleur, d'où O(¬c | ⊤). Mais parmi les mondes où l'on casse, rembourser est meilleur, d'où O(r | c).",
    },
    {
      id: "c27",
      niveau: 5,
      notions: ["renforcement", "defaisable"],
      type: "vraifaux",
      affirmation: "Dans un modèle fini à préordre total, si O(ψ | φ) est vraie et si $χ$ est fausse dans tous les meilleurs mondes $φ$, alors O(ψ | φ ∧ χ) est encore vraie.",
      juste: false,
      pourquoi: "La monotonie rationnelle exige que $χ$ soit vraie dans **au moins un** meilleur monde $φ$. Si $χ$ est fausse dans tous, les meilleurs mondes $φ ∧ χ$ sont d'autres mondes, moins bons, et $ψ$ peut y être fausse : c'est le cas de O(¬t | ¬g) et de O(¬t | ¬g ∧ t).",
    },
  ],
};
