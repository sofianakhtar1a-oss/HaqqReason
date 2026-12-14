import type { Chapitre, ModeleSaisi } from "../types";

/** Trois mondes qui se voient tous : p vrai partout, q vrai en w1 et w2, r nulle part. */
const univ: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: {
    "": [
      ["w1", "w1"], ["w1", "w2"], ["w1", "w3"],
      ["w2", "w1"], ["w2", "w2"], ["w2", "w3"],
      ["w3", "w1"], ["w3", "w2"], ["w3", "w3"],
    ],
  },
  valuation: { p: ["w1", "w2", "w3"], q: ["w1", "w2"], r: [] },
};

/** Un monde isolé : il ne voit aucun monde. */
const isole: ModeleSaisi = { mondes: ["w1"], relations: { "": [] }, valuation: { p: ["w1"] } };

/** w1 voit w2 et w3, où p est vrai ; p est faux en w1 : on « doit » p sans que p soit. */
const ideal: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w1", "w3"]] },
  valuation: { p: ["w2", "w3"] },
};

/** Une chaîne w1 → w2 → w3 (sans flèche de retour) ; p vrai en w2 et w3, q vrai en w3. */
const chaine: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w2", "w3"]] },
  valuation: { p: ["w2", "w3"], q: ["w3"] },
};

/** Quatre mondes, chacun voit tous les autres et lui-même ; p vrai en w1 et w2, q vrai en w2 seulement. */
const quatre: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: {
    "": ["w1", "w2", "w3", "w4"].flatMap((a) => ["w1", "w2", "w3", "w4"].map((b): [string, string] => [a, b])),
  },
  valuation: { p: ["w1", "w2"], q: ["w2"] },
};

export const modalites: Chapitre = {
  id: "modalites",
  titre: "Nécessaire, possible, contingent",
  resume: "Les sortes de modalités, de dicto et de re, le carré et l'hexagone modaux.",
  notions: [
    { id: "modalite", nom: "Modalité, opérateur modal, non-vériconditionnalité" },
    { id: "sortes", nom: "Les sortes de modalités (aléthique, épistémique, déontique, temporelle)" },
    { id: "statuts", nom: "Nécessaire, possible, impossible, contingent" },
    { id: "bilateral", nom: "Les deux sens du possible et du contingent" },
    { id: "dualite", nom: "La dualité de □ et de ◇" },
    { id: "carre", nom: "Le carré modal et le triangle des modalités" },
    { id: "hexagone", nom: "L'hexagone modal de Blanché" },
    { id: "niveaux", nom: "Nécessité logique, métaphysique, physique" },
    { id: "dicto-re", nom: "Modalités de dicto et de re" },
    { id: "portee", nom: "Portée de l'opérateur : □(p → q) et p → □q" },
    { id: "notations", nom: "Noms (boîte, diamant) et autres écritures de □ et ◇ : L, M, N, P" },
    { id: "homonymes", nom: "Les mêmes lettres, d'autres sens, dans les logiques voisines" },
    { id: "sens-large", nom: "Modalité au sens large (foncteur propositionnel), origine du mot, extensionnel et intensionnel" },
    { id: "categories", nom: "Les catégories de modalités : ontique, historique, boulique, téléologique, habilitative, quantificationnelle…" },
    { id: "modes-trad", nom: "Assertorique, apodictique, problématique" },
    { id: "compossible", nom: "Compossibilité (Leibniz)" },
    { id: "termes-premiers", nom: "Les termes premiers de l'hexagone et les relations qui tiennent sans D" },
    { id: "ontique", nom: "Nécessité logique (aléthique) et nécessité ontique" },
    { id: "attitudes", nom: "Les verbes d'attitude propositionnelle (savoir, croire, vouloir, exiger, affirmer…) et les verbes factifs" },
    { id: "hypothese", nom: "Affirmer un conditionnel, poser une hypothèse" },
  ],
  sections: [
    {
      id: "modalite",
      titre: "Au-delà du vrai et du faux",
      blocs: [
        {
          b: "p",
          t: "La logique classique ne connaît que deux statuts : une proposition est vraie ou elle est fausse. Or nous parlons constamment de la *manière* dont une chose est vraie. « Deux et deux font quatre » est vraie ; « Paris est la capitale de la France » l'est aussi. Pourtant, la première ne pouvait pas être autrement, tandis que la seconde aurait pu l'être : une autre ville aurait pu être choisie. Cette différence de manière d'être vrai, ou d'être faux, s'appelle une **modalité**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Vraie et nécessaire", t: "« Un triangle a trois côtés. » Elle ne pouvait pas être fausse." },
            { titre: "Vraie et contingente", t: "« Il y a des nuages sur Laval en ce moment. » Elle est vraie, elle aurait pu être fausse." },
            { titre: "Fausse mais possible", t: "« Il neige à Laval en plein mois d'août. » Elle est fausse, mais rien ne l'interdit absolument." },
            { titre: "Fausse et impossible", t: "« Un triangle a quatre côtés. » Elle ne pouvait pas être vraie." },
          ],
        },
        {
          b: "p",
          t: "Ces quatre cas montrent que la valeur de vérité d'une phrase ne suffit pas à dire si elle est nécessaire ou seulement possible. Il faut donc des signes nouveaux, qui parlent de la manière d'être vrai : les opérateurs modaux.",
        },
        {
          b: "def",
          titre: "modalité et opérateur modal",
          t: [
            "Une **modalité** est une manière dont une proposition est vraie ou fausse : nécessairement, possiblement, contingemment, sûrement, de façon obligatoire, depuis toujours…",
            "En logique, on les traite par des **opérateurs modaux**, qui s'appliquent à une phrase entière pour en former une autre. Les deux opérateurs de base sont $□$ (« il est nécessaire que ») et $◇$ (« il est possible que »). Ainsi, $□p$ se lit « il est nécessaire que $p$ » et $◇p$ « il est possible que $p$ ».",
          ],
        },
        {
          b: "rem",
          titre: "lire les autres signes",
          t: [
            "Les formules de ce chapitre emploient aussi les signes de la logique propositionnelle. On les lit ainsi : $¬$ « non » (ou « il n'est pas vrai que »), $∧$ « et », $∨$ « ou », $→$ « si… alors », $↔$ « si et seulement si » ; $⊤$ est une phrase toujours vraie, $⊥$ une phrase toujours fausse. Plus loin, $∀$ se lit « pour tout » et $∃$ « il existe ».",
            "Ainsi $◇p ∧ ◇¬p$ se lit « il est possible que $p$ et il est possible que non-$p$ », et $□p → p$ « s'il est nécessaire que $p$, alors $p$ ». Les lettres $p$, $q$, $r$ tiennent la place de phrases quelconques (« il pleut », « Paris est en France ») ; les lettres grecques $φ$ et $ψ$, de formules quelconques. Le détail est au chapitre « Les connecteurs, un par un » de la logique propositionnelle.",
          ],
        },
        {
          b: "thm",
          nom: "$□$ n'est pas un connecteur vériconditionnel",
          t: "Il n'existe aucune table de vérité pour $□$, c'est-à-dire aucune règle qui calcule la valeur de $□p$ à partir de la seule valeur de $p$, comme on le fait pour « non » : la valeur de $□p$ n'est pas déterminée par celle de $p$.",
          preuve: "Prenons deux propositions vraies, « un triangle a trois côtés » (nécessaire) et « Paris est la capitale de la France » (contingente). Elles ont la même valeur, le vrai, mais la première rend $□p$ vraie et la seconde la rend fausse. Si $□$ avait une table de vérité, $□p$ aurait la même valeur dans les deux cas. Un argument parallèle vaut pour $◇$ avec deux propositions fausses, l'une impossible, l'autre simplement fausse.",
        },
        {
          b: "p",
          t: "Pour calculer $□p$, il faut donc regarder autre chose que la valeur actuelle de $p$ : ce qui se passe dans *d'autres situations*. C'est l'idée de Leibniz que Kripke a rendue précise (voir le chapitre « La sémantique de Kripke ») : une proposition est nécessaire quand elle est vraie dans toutes les situations envisageables, possible quand elle l'est dans au moins une. Voici un petit modèle pour s'en faire une première idée.",
        },
        {
          b: "kripke",
          modele: univ,
          formules: ["p", "□p", "◇q", "□q", "◇r", "◇q ∧ ◇¬q"],
          titre: "Trois situations qui se voient toutes",
          legende: "Comment lire ce dessin : chaque point est une situation, qu'on appelle un **monde** ; une flèche de w1 vers w2 veut dire que, depuis w1, la situation w2 est envisageable (on dit que w1 **voit** w2). Ici, chaque monde voit les trois, lui compris. Touche un monde puis une formule pour suivre le calcul. $p$ est vraie dans les trois : $□p$ est vraie partout. $q$ est vraie en w1 et w2 seulement : $◇q$ est vraie partout, mais $□q$ est fausse partout. $r$ n'est vraie nulle part : $◇r$ est fausse partout. Enfin $◇q ∧ ◇¬q$ est vraie partout : $q$ est contingente.",
        },
        {
          b: "rem",
          titre: "trois mots des exercices",
          t: "Les exercices emploient trois mots que les chapitres suivants définissent en détail. Une formule est **valide dans K** quand elle est vraie en tout monde de tout modèle, quelle que soit la façon dont les mondes se voient (voir « La sémantique de Kripke »). Elle est **valide dans S5** quand elle est vraie en tout monde des modèles où les mondes forment des groupes dont chaque membre voit tous les membres, lui compris, comme dans le dessin ci-dessus (voir « T, B, S4, S5 et les autres »). Un **contre-modèle** d'une formule est un modèle et un monde où elle est fausse : un seul suffit à prouver qu'elle n'est pas valide.",
        },
        {
          b: "piege",
          titre: "possible n'est pas probable, « nécessaire à » n'est pas « nécessaire que »",
          t: [
            "« Possible » ne veut pas dire « probable ». « Il est possible que je gagne au loto » est vraie, même si c'est très improbable : la logique modale ne mesure pas des chances, elle dit seulement si une chose peut être vraie ou non. Les degrés relèvent du calcul des probabilités.",
            "« L'eau est nécessaire à la vie » ne veut pas dire « il est nécessaire que… » : elle dit que, sans eau, pas de vie, c'est-à-dire « s'il y a de la vie, il y a de l'eau ». C'est une **condition nécessaire**, qui s'écrit avec $→$, sans $□$. « Il est nécessaire que deux et deux fassent quatre » dit au contraire que la phrase ne pouvait pas être fausse : c'est le $□$ de ce chapitre.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une **modalité** dit comment une phrase est vraie ou fausse. $□p$ se lit « il est nécessaire que $p$ », $◇p$ « il est possible que $p$ ».",
            "La valeur de vérité d'une phrase ne suffit pas à dire si elle est nécessaire : $□$ et $◇$ n'ont pas de table de vérité.",
            "Nécessaire : vrai dans toutes les situations envisageables. Possible : vrai dans au moins une.",
          ],
        },
        {
          b: "h",
          t: "Pour aller plus loin : le mot, les notations, les débats",
        },
        {
          b: "def",
          titre: "modalité au sens large : un foncteur propositionnel",
          t: [
            "Au sens **étroit**, la logique modale est la théorie des propositions *apodictiques* (qui disent le nécessaire ou l'impossible) et *problématiques* (qui disent le possible) : c'est celle de la tradition issue d'Aristote. Beaucoup d'auteurs contemporains élargissent la notion, à la suite de Jean-Louis Gardies (*Essai sur la logique des modalités*, 1979) : une **modalité** est un *foncteur propositionnel*, c'est-à-dire une expression qui fabrique une phrase à partir d'une ou de plusieurs phrases, pourvu qu'**au moins un** de ses arguments soit lui-même une proposition.",
            "Cette définition couvre les deux formes que la modalité prend dans la langue : l'adverbe (« Pierre viendra *certainement* ») et la principale suivie d'une complétive (« *il est certain que* Pierre viendra »). Elle couvre aussi des foncteurs à plusieurs arguments : « il est obligatoire, selon l'autorité *x*, que $p$ » en a deux, dont un seul est propositionnel. Elle montre enfin que « nécessairement » ressemble à « non » : tous deux s'appliquent à une phrase pour en former une autre, mais « non » le fait par une table de vérité, « nécessairement » non.",
          ],
        },
        {
          b: "histoire",
          titre: "d'où vient le mot « modalité »",
          t: [
            "Pour la logique traditionnelle, « *S* est *P* » affirme que le prédicat appartient au sujet : c'est l'*inhérence*. Un **mode** (*modus*) est un terme qui précise cette appartenance : « *S* est *nécessairement* *P* », « *S* est *possiblement* *P* ». Les médiévaux le disaient en une formule, que L. M. de Rijk cite dans sa *Logica modernorum* : *modi dicuntur quia modificant*, « les modes s'appellent ainsi parce qu'ils modifient » l'inhérence du prédicat. D'où « modalité ».",
            "Boèce (VIᵉ siècle) allait plus loin : toute phrase affectée d'une détermination adverbiale, comme « Socrate marche rapidement », était pour lui modale, puisque l'adverbe détermine la manière dont le prédicat convient au sujet. La tradition postérieure a restreint la logique modale aux adverbes de nécessité, de possibilité, d'impossibilité et de contingence. L'opérateur $□$ de ce cours formalise surtout la seconde forme de la langue, la principale suivie d'une complétive.",
          ],
        },
        {
          b: "rem",
          titre: "ce qu'on entend par « logique modale »",
          t: [
            "Au sens étroit, la logique modale systématise l'usage de « possible » et de « nécessaire ». L'obligatoire et l'interdit sont des modalités au sens large, que certains manuels laissent de côté et que ce cours traite dans la « Logique déontique ». Il existe un très grand nombre de systèmes modaux : tout manuel opère un choix, en partie justifié par les résultats, en partie arbitraire.",
            "Les logiques modales ne cherchent pas à corriger la logique classique, comme le font les logiques paraconsistantes ou de la pertinence : elles l'étendent pour traiter des énoncés non factuels, ceux qui contiennent des verbes ou des adverbes de modalité (savoir, croire, vouloir, devoir, pouvoir ; nécessairement, possiblement ; toujours, parfois). Elles ne servent pas à raisonner sur des faits : le scientifique se demande si une proposition est vraie, non si elle est nécessaire.",
          ],
        },
        {
          b: "rem",
          titre: "extensionnel, intensionnel",
          t: [
            "Une logique est **extensionnelle** quand, dans un modèle donné, la valeur d'une expression est entièrement fixée par ce modèle : le modèle décrit un seul état de choses, et la valeur d'une phrase composée se calcule à partir de celles de ses parties (c'est la logique propositionnelle classique). Elle est **intensionnelle** quand cela cesse d'être vrai : « il croit qu'il pleut » ne se calcule pas à partir de la valeur de « il pleut ».",
            "Ce qui remplace alors la table de vérité, c'est une quantification sur plusieurs situations possibles : on traduit le calcul intensionnel dans un langage extensionnel qui parle de mondes (voir « La sémantique de Kripke »). Un modèle de Kripke est ainsi un assemblage de nombreux modèles extensionnels, un par monde.",
          ],
        },
        {
          b: "rem",
          titre: "« il se peut que p » est-il une affirmation ?",
          t: "Un énoncé de possibilité est compatible avec celui de la possibilité contraire : « il se peut qu'il pleuve » et « il se peut qu'il ne pleuve pas » vont ensemble. Ce fait a conduit Austin à refuser d'y voir une affirmation vraie ou fausse. La sémantique des mondes possibles en décide autrement : $◇p$ est vraie ou fausse en chaque monde, et $◇p ∧ ◇¬p$ n'a rien de contradictoire, c'est la contingence.",
        },
        {
          b: "rem",
          titre: "les noms et les autres écritures de □ et ◇",
          t: [
            "On appelle $□$ la **boîte** (*box*) et $◇$ le **diamant** (*diamond*) : ce sont leurs noms usuels dans la littérature. Chacun a plusieurs lectures : $□p$ se lit « nécessairement $p$ », « il faut que $p$ », « $p$ est vraie dans tous les mondes envisageables » ; $◇p$ se lit « possiblement $p$ », « il se peut que $p$ », « $p$ est vraie dans au moins un monde envisageable » (la clause de vérité exacte est au chapitre « La sémantique de Kripke »).",
            "Selon les auteurs, les deux opérateurs s'écrivent autrement. Łukasiewicz, Feys et von Wright notent **L** la nécessité et **M** la possibilité (*L p*, *M p*) ; certains manuels écrivent **N** (« necessarily ») et **P** (« possibly »). Les signes ☐ et ◊ ne sont que des variantes typographiques. Ce sont les mêmes opérateurs sous d'autres noms, et ce cours garde $□$ et $◇$. Mais ces lettres servent aussi ailleurs : **M** est le nom du système KT (voir « T, B, S4, S5 et les autres »), et **P** celui de « il a été le cas que » en logique du temps et de « permis » en logique déontique (voir plus bas).",
            "Autres écritures encore : les crochets *[ ]* et *⟨ ⟩* de la logique dynamique et des modèles à plusieurs modalités (voir « La sémantique de Kripke »), où l'on écrit *[i]* et *⟨i⟩* pour la nécessité et la possibilité relatives à un indice $i$ ; et, chez les anciens auteurs, ~ pour $¬$ et ⊃ pour $→$ (écriture de Peano et de Russell, voir le chapitre « Les connecteurs, un par un » de la logique propositionnelle). Dans la notation de Feys (*Modal Logics*, 1965), on écrit donc *M x ≡ ~L~x*, c'est-à-dire notre dualité $◇φ ↔ ¬□¬φ$.",
            "Gardies (*Essai sur la logique des modalités*, 1979) donne à chaque ordre de modalités ses lettres : *□'p* et *◇'p* pour l'inévitable et l'éventuel (voir la carte « Historique » de la section suivante) ; *Gp* « il se trouvera toujours que $p$ » et *Fp* « il se trouvera que $p$ » pour le futur, avec *Fₙp* « il se trouvera dans n unités de temps que $p$ » et *Pₙp* « il s'est trouvé, il y a n unités de temps, que $p$ » ; *Op* et *Pp* pour l'obligation forte et la permission faible, *O'p* et *P'p* pour l'obligation faible et la permission forte, avec un indice pour l'autorité qui oblige ou permet (*Oₓp* : « l'autorité x oblige à ce que $p$ ») ; enfin *Sₓp* « x sait que $p$ » et *Cₓp* « x croit que $p$ », que ce cours écrit $K_a$ et $B_a$. Le temps métrique et les deux sortes de permission ont leurs chapitres : « La logique des temps de Prior » et « Obligation, permission, interdiction »."
          ]
        },
      ],
    },
    {
      id: "sortes",
      titre: "Les sortes de modalités",
      blocs: [
        {
          b: "p",
          t: "Le mot « nécessaire » n'a pas toujours le même sens. « Il faut que tu fasses tes devoirs » (une obligation), « il se peut qu'il pleuve » (une incertitude) et « l'eau bout à 100 °C sous une atmosphère » (une loi de la nature) emploient des modalités différentes. On les range en familles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aléthique (du grec alêtheia, « vérité »)", t: "Nécessaire, possible, impossible, contingent : la manière dont une chose est vraie. C'est l'objet de ce cours." },
            { titre: "Épistémique", t: "Savoir et croire : « a sait que p », « a croit que p ». Ce qui est vrai ou possible *compte tenu de ce qu'un agent sait*. Voir la « Logique épistémique »." },
            { titre: "Déontique", t: "L'obligatoire, le permis, l'interdit : « il faut que p », « il est permis que p », « il est interdit que p ». Voir la « Logique déontique »." },
            { titre: "Temporelle", t: "Toujours, un jour, jusqu'à ce que, désormais : « p sera toujours vrai », « p a été vrai ». Voir les « Logiques temporelles » (ce sont deux modalités, G pour le futur et H pour le passé, qui jouent le rôle de □)." },
            { titre: "Dynamique", t: "Ce qui est vrai après l'exécution d'un programme ou d'une action : « après toute exécution de a, p ». Voir la « Logique dynamique »." },
          ],
        },
        {
          b: "p",
          t: "La langue française mélange ces sens dans un même verbe. « **Pouvoir** » exprime selon le contexte une capacité (« il peut soulever cent kilos »), une permission (« tu peux sortir »), une possibilité aléthique (« un dé peut donner six ») ou une éventualité épistémique (« il peut être chez lui »). « **Devoir** » balance de même entre l'obligation (« tu dois payer »), la nécessité (« tout nombre pair doit être divisible par 2 ») et la conjecture (« il doit être chez lui » : sans doute y est-il). Avant de formaliser une phrase, il faut donc décider de quelle modalité on parle.",
        },
        {
          b: "p",
          t: "Pourquoi une seule logique pour tant de sens ? Parce que, dans chaque cas, « nécessaire » veut dire « vrai dans toutes les situations d'un certain ensemble » et « possible » « vrai dans au moins une ». Seul change l'ensemble de situations considéré : les situations compatibles avec ce que je sais (épistémique), celles où les règles sont respectées (déontique), les instants à venir (temporelle). Les linguistes disent que la modalité est toujours *relative* à une base de conversation (ce qu'on sait, ce que la loi impose, ce que les lois de la nature permettent) : le même mot « devoir » change de sens quand la base change. On étudie donc d'abord le cas aléthique, puis on adapte.",
        },
        {
          b: "ex",
          titre: "« Marie peut jouer de la clarinette à l'heure qu'il est »",
          t: "Quatre lectures, qu'on sépare en complétant la phrase par « parce que… ». Une capacité (« parce qu'elle a appris »), une permission (« parce que le voisin ne s'en plaint pas »), une possibilité circonstancielle (« parce qu'elle a l'instrument et le temps »), une possibilité épistémique (« parce que l'orchestre répète à cette heure » : il se peut qu'elle joue en ce moment). De même « les domestiques doivent parler anglais à la maîtresse de maison » exprime une obligation imposée par la règle de la maison, ou la conclusion de qui sait que la maîtresse est anglaise.",
        },
        {
          b: "kripke",
          modele: ideal,
          formules: ["p", "□p", "◇p", "□p → p"],
          titre: "Il faut que p, mais p n'est pas vrai",
          legende: "Au monde w1, les mondes accessibles (w2 et w3) sont ceux où la règle est respectée. $□p$ y est vraie (« il faut que $p$ »), alors que $p$ y est fausse. En lecture déontique, on ne s'étonne pas : on n'obéit pas toujours. En lecture aléthique, $□p → p$ doit au contraire être vraie : ce qui est nécessaire est vrai.",
        },
        {
          b: "rem",
          t: "Les principes qui valent pour une modalité ne valent pas pour une autre. « Ce qui est nécessaire est vrai » est une loi de la nécessité aléthique, mais « ce qui est obligatoire est fait » est faux. On verra dans le chapitre « Axiomes et propriétés des cadres » comment chaque principe se rattache à une propriété de la relation entre situations.",
        },
        {
          b: "h",
          t: "Les verbes d'attitude propositionnelle",
        },
        {
          b: "p",
          t: "Les modalités servent aussi à analyser les **verbes d'attitude propositionnelle** : des verbes qui relient une personne à une proposition introduite par « que » (« Marie croit *qu'il pleut* »). La phrase dit quelle attitude la personne prend envers cette proposition : elle la sait, la croit, la désire, l'exige, l'affirme… On les range selon la modalité qu'ils expriment.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Savoir, croire", t: "Épistémique et doxastique. « *a* sait que $p$ » : $p$ est vraie dans toutes les situations compatibles avec ce que *a* sait ; « *a* croit que $p$ » : dans toutes celles qui sont compatibles avec ce que *a* croit. La logique épistémique les note $K_a$ et $B_a$ (voir « Savoir et croire »)." },
            { titre: "Vouloir, souhaiter, espérer, regretter", t: "Bouliques : ils parlent des désirs. On analyse « *a* veut que $p$ » de la même façon : $p$ est vraie dans toutes les situations conformes à ce que *a* désire (une analyse simple, que les linguistes affinent). « Regretter que $p$ » demande en plus que $p$ soit vraie : on ne regrette pas ce qui n'a pas eu lieu." },
            { titre: "Exiger, permettre, refuser", t: "Déontiques : ils créent ou retirent des obligations et des permissions. « Le règlement exige que $p$ » : $p$ est vraie dans toutes les situations conformes au règlement ; « le directeur refuse que tu sortes » : il te l'interdit. Voir la « Logique déontique »." },
            { titre: "Affirmer, nier, prétendre", t: "Ils rapportent ce qu'une personne dit ou conteste. « *a* affirme que $p$ » ne garantit pas $p$ : on peut affirmer le faux, et même affirmer sans croire." },
          ],
        },
        {
          b: "rem",
          titre: "deux arguments, et la vérité de ce qui suit « que »",
          t: "Une attitude a deux arguments : une personne et une proposition. C'est une modalité au sens large de Gardies (un foncteur dont un argument au moins est une proposition, voir « Au-delà du vrai et du faux »), et la logique la traite comme un $□$ muni d'un indice : une relation entre mondes par personne. Quelques verbes seulement sont **factifs**, c'est-à-dire entraînent la vérité de la proposition qui suit « que » : savoir et regretter le sont ; croire, vouloir, espérer et affirmer ne le sont pas. Et, comme pour $□$, la valeur de « Paul croit qu'il pleut » ne se calcule pas à partir de celle de « il pleut ».",
        },
        {
          b: "h",
          t: "D'autres catégories, avec leur source et leurs forces",
        },
        {
          b: "p",
          t: "La liste n'est pas close. On distingue les catégories par ce qui fixe l'ensemble des situations pertinentes (la *source* de la modalité) et par ce que valent, dans chacune, la nécessité et la possibilité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ontique", t: "Source : la nature des choses, l'essence, la définition. Nécessaire : ce qui tient à la nature de l'objet (« un triangle a trois côtés »). Voir « Nécessité logique, métaphysique, physique »." },
            { titre: "Historique (ou métaphysique)", t: "Source : le cours des événements jusqu'à un instant. Le passé est fixé, l'avenir reste ouvert : à cinq kilomètres de l'arrivée, Jean peut encore gagner. Nécessaire : l'**inévitable**, ce qui ne peut plus ne pas arriver ; possible : l'**éventuel**, ce qui peut encore arriver. Gardies note *□'p* et *◇'p* ces deux modalités « relatives au cours des choses », par différence avec le nécessaire pur $□p$. C'est la logique du temps ramifié (Ockham, Peirce, Prior) : un énoncé est historiquement nécessaire à l'instant $t$ s'il est vrai dans toutes les prolongations possibles de l'histoire jusqu'à $t$. Certains futurs de la langue (« l'humanité finira par détruire la planète ») expriment une telle nécessité. Catégorie marginale et débattue." },
            { titre: "Doxastique", t: "Source : les croyances de l'agent. Nécessaire : ce qu'il croit ; possible : ce qui est crédible, compatible avec ses croyances." },
            { titre: "Éthique", t: "Source : la morale. Nécessaire : l'obligatoire, le bon ; possible : le permis. Voir la « Logique déontique »." },
            { titre: "Boulique", t: "Source : les désirs et les volontés. Nécessaire : le voulu ; possible : l'envisagé, ou l'indifférent." },
            { titre: "Téléologique", t: "Source : les buts. Nécessaire : ce que le but exige (« pour être à l'heure, il faut prendre le bus de 7 h 30 ») ; possible : ce que le but autorise ou suggère." },
            { titre: "Habilitative", t: "Source : les capacités d'un individu. Possible : ce qu'il est capable de faire (« Alice peut soulever cette valise »). La langue l'exprime par *capable de*, par les adjectifs en *-able* et *-ible* (faisable, lisible) et, pour une compétence acquise, par *savoir* suivi d'un infinitif (« je sais nager »)." },
            { titre: "Dispositionnelle", t: "Source : les circonstances, les occasions. Possible : ce que la configuration permet (« on peut voir la mer de ma fenêtre »). Ces deux dernières se réduisent le plus souvent à des possibilités ; le futur peut pourtant y exprimer une nécessité (« il va tomber de sa chaise s'il continue à se balancer »)." },
            { titre: "Quantificationnelle", t: "Source : les généralités. Un énoncé générique emploie « pouvoir » ou « forcément » comme une quantification déguisée : « une araignée, ça peut être venimeux » veut dire qu'il y a des araignées venimeuses (le possible joue le rôle de $∃$) ; « une araignée, c'est forcément venimeux » veut dire que toutes le sont (le nécessaire joue le rôle de $∀$)." },
          ],
        },
        {
          b: "liste",
          items: [
            "**Modalités de phrase** : l'épistémique et sa variante doxastique portent sur toute la proposition (« Marie doit être arrivée » : d'après ce qu'on sait, elle l'est).",
            "**Modalités radicales** (ou de syntagme verbal) : elles portent sur la relation entre le sujet et l'action. On y range les *prioritaires* (la déontique, dont l'éthique est un cas particulier, la boulique, la téléologique), qui disent ce qu'exigent une règle, un désir ou un but, et les *dynamiques*, qui disent ce que permettent les capacités ou les circonstances : l'habilitative et la dispositionnelle (que certains classements regroupent sous le nom de *volitionnelle*), et la **quantificationnelle** (l'araignée).",
            "L'**aléthique** et l'**ontique** restent hors de ce classement de linguistes : elles relèvent plutôt de la philosophie.",
          ],
        },
        {
          b: "rem",
          titre: "trier les « parfums » d'un même mot",
          t: [
            "En logique, tous ces opérateurs portent sur des formules. La différence est que le sujet joue un rôle dans les modalités radicales (elles se lisent *de re*), et non dans les épistémiques. Deux indices pour trier : les modaux épistémiques acceptent des prédicats d'état (« Marie doit être fatiguée »), les autres normalement non (« Marie doit courir » se lit d'abord comme une obligation) ; et l'on peut compléter la phrase par « parce que… ».",
            "En grammaire, *devoir* et *pouvoir* sont dits auxiliaires modaux sans en être de véritables : ils se conduisent comme des verbes ordinaires. L'unité du sens de l'opérateur (nécessité, possibilité) se combine avec une grande variété de parfums, que le contexte fixe, ce que les linguistes, à la suite d'Angelika Kratzer, appellent la base modale et la source d'ordre. Dans l'histoire des langues, les verbes modaux partent le plus souvent d'un sens concret (capacité, obligation) et en viennent à exprimer l'épistémique.",
          ],
        },
        {
          b: "def",
          titre: "assertorique, apodictique, problématique",
          t: [
            "Aristote distingue trois manières d'appartenir : la simple appartenance, l'appartenance nécessaire et l'appartenance contingente (*Premiers analytiques*, I, 8). La tradition en tire trois sortes de propositions : les **assertoriques** (« tout homme est animal » : simple inhérence), les **apodictiques** (« tout homme est nécessairement animal » : l'assertion se renforce en nécessité, la négation en impossibilité) et les **problématiques** (« tout homme peut être musicien » : l'assertion s'affaiblit en simple possibilité). La syllogistique modale combine ces trois sortes (voir « La syllogistique modale » dans la logique syllogistique).",
            "Kant reprend la triade pour la modalité des jugements : **problématique** (le possible), **assertorique** (le réel, vrai de fait), **apodictique** (le nécessaire). L'adjectif **apophantique** est plus large : il qualifie tout discours qui affirme ou nie, et qui est donc vrai ou faux (*logos apophantikos*, dans le *De l'interprétation* d'Aristote).",
          ],
        },
        {
          b: "p",
          t: "Voici six lectures de $□φ$ et de $◇φ$ qu'on rencontre dans la littérature.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Savoir : « on sait que $φ$ » / « on ne sait pas que $¬φ$ » ($φ$ reste compatible avec le savoir).",
            "Aléthique : « il est nécessaire que $φ$ » / « il est possible que $φ$ ».",
            "Futur : « $φ$ sera toujours vrai » / « $φ$ sera vrai un jour ».",
            "Passé : « $φ$ a toujours été vrai » / « $φ$ a été vrai à un moment ».",
            "Déontique : « $φ$ est obligatoire » / « $φ$ est permis ».",
            "Prouvabilité : « $φ$ est prouvable » / « $φ$ est consistante » (relativement à une théorie arithmétique donnée : c'est la logique GL, voir le chapitre « La logique de la prouvabilité » de la logique Métathéorie).",
          ],
        },
        {
          b: "p",
          t: "Dans les quatre premières, $□$ et $◇$ se comportent comme $∀$ et $∃$ sur un domaine de contextes (états d'information, mondes, instants). La dualité en découle : $□φ ≡ ¬◇¬φ$ est l'analogue de « $∀x φ$ équivaut à $¬∃x ¬φ$ ».",
        },
        {
          b: "piege",
          titre: "mêmes lettres, autres sens",
          t: [
            "Les logiques voisines emploient des lettres qui existent déjà ici, avec un autre sens. Retiens les collisions, elles sont la source d'erreurs de lecture les plus fréquentes :",
            "**P** : « il a été le cas que » en logique du temps (« La logique des temps de Prior »), « permis » en logique déontique (« Obligation, permission, interdiction »). **F** : « il sera le cas que » en logique du temps, « interdit » en logique déontique. **K** : le savoir de l'agent a ($K_a$, « Savoir et croire »), mais aussi l'axiome de distribution et le système minimal K de ce cours. **B** : la croyance ($B_a$), l'axiome de Brouwer et le système B. **D** : l'axiome de sérialité, et le savoir distribué $D_G$ (« Connaissance commune et distribuée »). **R** : la relation d'accessibilité, mais aussi l'opérateur de libération de la LTL (« LTL : le temps linéaire »). **W** : l'ensemble des mondes, mais aussi « jusqu'à faible » en LTL. **O** : l'obligation déontique, mais aussi le coin O du carré ci-dessous. **A**, **E**, **I**, **O** : les lettres des coins du carré viennent de la syllogistique d'Aristote, et ne sont ni les quantificateurs de chemins de la CTL (A, E), ni l'obligation.",
            "Devant une lettre, demande-toi toujours dans quelle logique tu es et si elle est opérateur, axiome, système ou ensemble."
          ]
        },
        {
          b: "h",
          t: "Comparer, puis combiner",
        },
        {
          b: "p",
          t: "Gardies pratique une méthode que ce cours reprend en partie. D'abord, prendre la logique du nécessaire et du possible comme point de repère. Ensuite, construire sur ce modèle les logiques du temps (Prior), des normes (von Wright) et du savoir (Hintikka). Puis comparer leurs structures pour relever, sous les ressemblances apparentes, des différences cachées : $□p → p$ vaut pour le nécessaire et pour le savoir, non pour l'obligatoire. Enfin étudier la *combinaison* de ces modalités dans un même raisonnement : un droit d'être informé, par exemple, mêle le déontique et l'épistémique.",
        },
        {
          b: "rem",
          titre: "pourquoi ces quatre modalités-là ?",
          t: "Le privilège du nécessaire, de l'impossible, du possible et du contingent parmi toutes les modalités concevables n'a pas de justification purement logique : il tient à ce qu'Aristote en avait besoin pour sa philosophie (l'accident, la puissance). Rien n'empêche de traiter sur le même pied l'obligatoire, le su ou le futur, ce que fait la logique contemporaine. Le premier problème de toute théorie modale est d'ailleurs le choix des **termes premiers**, ceux qu'on prend sans définition pour définir les autres ; Aristote hésitait lui-même entre le possible et le contingent (voir « Le carré, le triangle et l'hexagone »).",
        },
        {
          b: "retenir",
          t: [
            "Un même mot (« pouvoir », « devoir ») exprime des modalités différentes : aléthique, épistémique, déontique, temporelle et bien d'autres. Avant de formaliser, demande-toi laquelle.",
            "Toutes ont la même forme : nécessaire veut dire « vrai dans toutes les situations d'un certain ensemble », possible « vrai dans au moins une ». Seul change l'ensemble de situations.",
            "Les principes changent d'une modalité à l'autre : $□p → p$ vaut pour le nécessaire et pour le savoir, pas pour l'obligatoire.",
          ],
        },
      ],
    },
    {
      id: "statuts",
      titre: "Nécessaire, possible, impossible, contingent",
      blocs: [
        {
          b: "p",
          t: "On fixe maintenant le vocabulaire de la modalité aléthique. On prend $□$ et $◇$ comme les deux opérateurs de base, et on décrit les autres statuts à partir d'eux.",
        },
        {
          b: "def",
          titre: "les quatre statuts",
          t: [
            "$p$ est **nécessaire** quand $□p$ : elle ne peut pas être fausse.",
            "$p$ est **possible** quand $◇p$ : elle peut être vraie, c'est-à-dire que sa négation n'est pas nécessaire ($◇p$ équivaut à $¬□¬p$).",
            "$p$ est **impossible** quand elle ne peut pas être vraie : $¬◇p$, ce qui revient à $□¬p$.",
            "$p$ est **contingente** quand elle peut être vraie et peut être fausse : $◇p ∧ ◇¬p$, ce qui revient à $¬□p ∧ ¬□¬p$.",
          ],
        },
        {
          b: "ex",
          titre: "classer une phrase, pas à pas",
          t: [
            "Pour classer une phrase, pose deux questions : peut-elle être vraie ? peut-elle être fausse ?",
            "« Il pleut à Laval » : elle peut être vraie et elle peut être fausse. Les deux réponses sont oui : $◇p ∧ ◇¬p$, elle est **contingente**.",
            "« Un carré a quatre côtés » : elle peut être vraie, mais ne peut pas être fausse. On a $¬◇¬p$, c'est-à-dire $□p$ : elle est **nécessaire**.",
            "« Un carré a cinq côtés » : elle ne peut pas être vraie. On a $¬◇p$, c'est-à-dire $□¬p$ : elle est **impossible**.",
            "Elle est **possible** dès que la première réponse est oui : les phrases contingentes et les nécessaires sont possibles, les impossibles ne le sont pas.",
          ],
        },
        {
          b: "thm",
          nom: "la dualité de □ et de ◇",
          t: [
            "Pour toute formule $φ$, les formules suivantes sont équivalentes deux à deux (elles sont vraies aux mêmes mondes de tout modèle) :",
            "$□φ$ et $¬◇¬φ$ ; $◇φ$ et $¬□¬φ$ ; $¬□φ$ et $◇¬φ$ ; $¬◇φ$ et $□¬φ$.",
          ],
          preuve: "Dans un modèle, $□φ$ est vraie en un monde quand $φ$ est vraie dans tous les mondes accessibles. Sa négation dit qu'il existe un monde accessible où $φ$ est fausse, c'est-à-dire un monde accessible où $¬φ$ est vraie, c'est-à-dire $◇¬φ$. Les autres équivalences s'en déduisent en niant ou en remplaçant $φ$ par $¬φ$.",
        },
        {
          b: "p",
          t: "On dit que $□$ et $◇$ sont **duaux**. Dans la vie courante : « tu n'es pas obligé de venir » revient à « tu as le droit de ne pas venir ». Si tu as déjà fait un peu de logique, tu connais deux couples de ce genre : $∀$ et $∃$ (« ne pas tout vérifier » revient à « en avoir un qui échoue »), $∧$ et $∨$ (lois de De Morgan). La dualité permet de ne garder qu'un seul opérateur primitif, l'autre se définissant par lui : on y reviendra dans le chapitre « Le langage modal ».",
        },
        {
          b: "piege",
          titre: "¬□p n'est pas □¬p",
          t: [
            "« Il n'est pas nécessaire qu'il pleuve » ($¬□p$) et « il est nécessaire qu'il ne pleuve pas » ($□¬p$) disent deux choses différentes : la première laisse la pluie possible, la seconde l'exclut. Tout dépend de la place de la négation : devant l'opérateur, elle le nie ; après lui, elle nie la phrase qu'il gouverne.",
            "De même, « tu n'es pas obligé de venir » n'est pas « tu es obligé de ne pas venir ». La dualité fait passer de l'une des écritures à l'autre sans changer le sens : $¬□p$ revient à $◇¬p$, « il se peut qu'il ne pleuve pas ».",
          ],
        },
        {
          b: "p",
          t: "Dans la modalité aléthique, on admet deux principes de bon sens, qui ne sont pas des lois de la logique modale la plus faible mais qu'on verra sous les noms T et D : ce qui est nécessaire est vrai ($□p → p$), et ce qui est vrai est possible ($p → ◇p$) ; en particulier ce qui est nécessaire est possible ($□p → ◇p$). Les médiévaux résumaient ces principes par l'adage « de l'être au pouvoir être, la conséquence est valable » (*ab esse ad posse valet illatio*). Les propriétés qui suivent supposent ce bon sens.",
        },
        {
          b: "retenir",
          t: [
            "Tout énoncé est exactement dans l'un de ces trois cas : nécessaire ($□p$), impossible ($□¬p$) ou contingent ($◇p ∧ ◇¬p$). Ces trois statuts s'excluent deux à deux, dès que $□p → ◇p$ est admis.",
            "« Possible » n'est donc pas un quatrième statut mais la réunion de deux : un énoncé possible est nécessaire ou contingent.",
          ],
        },
        {
          b: "rem",
          t: "Certains logiciens (Montgomery et Routley, 1966) prennent le contingent $◇p ∧ ◇¬p$ comme opérateur primitif, qu'ils notent ∇p : c'est la *logique de la contingence*, plus pauvre que la logique modale usuelle, puisque $□$ n'y est pas définissable en général.",
        },
        {
          b: "def",
          titre: "compossible",
          t: "Deux choses sont **compossibles** quand elles peuvent exister ensemble dans un même monde possible : $p$ et $q$ sont compossibles quand $◇(p ∧ q)$. Le mot vient de Leibniz (*Théodicée*, 1710), pour qui le meilleur des mondes est l'ensemble de compossibles le plus riche. Chacune peut être possible sans que les deux le soient : $◇p ∧ ◇q$ n'entraîne pas $◇(p ∧ q)$, et $p$ et $¬p$ sont tous deux possibles quand $p$ est contingente. Dans l'autre sens, $◇(p ∧ q)$ entraîne $◇p ∧ ◇q$ (voir « La sémantique de Kripke »).",
        },
        {
          b: "rem",
          titre: "nécessaire n'est pas tautologique",
          t: [
            "Les statuts modaux ressemblent à ceux qu'on a classés en logique propositionnelle. On y range les formules d'après leurs valuations : la **tautologie** est vraie sous toutes, la **contradiction** fausse sous toutes, la **contingente** vraie sous certaines et fausse sous d'autres, et la **satisfiabilité** (« vraie sous au moins une ») joue le rôle du possible. On est donc tenté de poser : nécessaire = tautologique, impossible = contradictoire, possible = satisfaisable.",
            "L'analogie guide l'intuition, mais elle est trompeuse. Une formule est tautologique par sa seule forme, pour toutes les valuations d'un même modèle ; la nécessité modale se juge dans plusieurs mondes, et peut dépendre d'autre chose que de la logique (« un triangle a trois côtés » est nécessaire sans être tautologique). De même, « démontrable » (qui se prouve à l'intérieur d'un système de preuves) et « nécessaire » ($□$) sont deux notions : la correction et la complétude les relient sans les identifier.",
          ],
        },
        {
          b: "h",
          t: "Deux sens du possible, deux sens du contingent",
        },
        {
          b: "p",
          t: "Aristote distingue déjà deux manières d'entendre « possible ». Au sens **unilatéral**, « possible » veut dire « non impossible » : ce qui est nécessaire est alors possible a fortiori. Au sens **bilatéral**, il veut dire « qui peut aussi bien être que ne pas être » : ce qui est nécessaire n'est plus possible. Ce second sens correspond à ce qu'on appelle aujourd'hui le contingent. Le vocabulaire a longtemps flotté : au Moyen Âge, « contingens » a désigné tour à tour le possible, le possible bilatéral, puis le simple « non nécessaire » (voir « Les trois sens de « contingent » » dans « Des mégariques à Kripke »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Possible (unilatéral)", t: "$◇p$, soit $¬□¬p$. Compatible avec le nécessaire : le nécessaire est possible." },
            { titre: "Contingent (bilatéral)", t: "$◇p ∧ ◇¬p$. Exclut le nécessaire et l'impossible. C'est le sens de ce cours." },
            { titre: "Contingent (« non nécessaire »)", t: "$¬□p$, soit $◇¬p$. Sens de Leibniz et de beaucoup d'auteurs : le contingent est ce dont le contraire est possible. Il laisse de côté l'impossible, qui est aussi non nécessaire." },
          ],
        },
        {
          b: "histoire",
          titre: "les deux puissances d'Aristote",
          t: [
            "Pourquoi deux sens du possible ? Aristote répond par la notion de puissance (*De l'interprétation*, 13). Chez les êtres éternels et nécessaires, aucune puissance n'est séparée de l'acte : ce qui est nécessairement est en acte, et possède par là même la puissance d'être. Leur possible n'est donc que celui qu'implique leur nécessaire : c'est le sens unilatéral.",
            "Chez les êtres mobiles et périssables, la puissance peut être dissociée de l'acte. L'homme qui court a la puissance de courir (puissance jointe à l'acte) ; l'homme assis a, lui aussi, la puissance de courir tout en restant assis (puissance dissociée de l'acte). Cette double possibilité, pouvoir être et pouvoir ne pas être, exclut le nécessaire : c'est le sens bilatéral. La conséquence logique est que le nécessaire implique le possible unilatéral et exclut le possible bilatéral.",
            "Cette symétrie du bilatéral est énoncée dans les *Premiers analytiques* (I, 13) : s'il est contingent que $A$ appartienne à $B$, il est contingent aussi qu'il ne lui appartienne pas. En formules, $◇p ∧ ◇¬p$ ne change pas quand on remplace $p$ par $¬p$. Elle est fausse pour le « contingent » médiéval $◇¬p$, qui ne dit pas que $p$ est possible.",
          ],
        },
        {
          b: "piege",
          titre: "possible n'est pas contingent",
          t: "Un cours confond parfois les deux : « possible = contingent ». C'est faux. « Deux et deux font quatre » est possible (puisqu'elle est nécessaire) et n'est pas contingente. Pour dire qu'une chose est possible *sans être nécessaire*, on écrit $◇p ∧ ¬□p$.",
        },
        {
          b: "ex",
          titre: "seize propositions modales",
          t: "Selon la tradition (que la thèse de Z. Mesnil rapporte), chaque mode (possible, contingent, impossible, nécessaire) peut être affirmé ou nié, et joint à une proposition affirmative ou négative : quatre propositions par mode, donc $4 × (2 × 2) = 16$. Pour le mode « impossible » et « la terre est ronde » : il est impossible que la terre soit ronde ; il n'est pas impossible qu'elle soit ronde ; il est impossible qu'elle ne soit pas ronde ; il n'est pas impossible qu'elle ne soit pas ronde. En notation moderne : $¬◇p$, $◇p$, $¬◇¬p$, $◇¬p$. La dualité réduit ces seize propositions à peu de formes : les modes nécessaire, possible et impossible redonnent les mêmes quatre propositions $□p$, $¬□p$, $□¬p$ et $¬□¬p$, et seul le contingent bilatéral $◇p ∧ ◇¬p$ ajoute ses propres variantes.",
        },
      ],
    },
    {
      id: "carre",
      titre: "Le carré, le triangle et l'hexagone",
      blocs: [
        {
          b: "p",
          t: "Aristote (*De l'interprétation*, 12-13) fournit de quoi ranger les modalités dans un carré, imité du carré des propositions quantifiées (« tout », « aucun », « quelque »). Le rôle de « tout » y est joué par $□$, celui de « quelque » par $◇$. Aux quatre coins se trouvent $□p$, $□¬p$, $◇p$ et $◇¬p$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Coin A : $□p$", t: "« Il est nécessaire que $p$. »" },
            { titre: "Coin E : $□¬p$", t: "« Il est impossible que $p$. » Aussi : $¬◇p$." },
            { titre: "Coin I : $◇p$", t: "« Il est possible que $p$. » Aussi : $¬□¬p$." },
            { titre: "Coin O : $◇¬p$", t: "« Il est possible que non-$p$ », autrement dit « il n'est pas nécessaire que $p$ » ($¬□p$)." },
          ],
        },
        {
          b: "def",
          titre: "les relations du carré",
          t: [
            "**Contradictoires** : toujours de valeurs opposées. $□p$ et $◇¬p$ ; $□¬p$ et $◇p$. C'est la dualité.",
            "**Contraires** : jamais vraies ensemble (mais peuvent être fausses ensemble). $□p$ et $□¬p$.",
            "**Subcontraires** : jamais fausses ensemble (mais peuvent être vraies ensemble). $◇p$ et $◇¬p$.",
            "**Subalternes** : la première entraîne la seconde. $□p$ entraîne $◇p$, et $□¬p$ entraîne $◇¬p$.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Subalternes = implication", t: "« Si A, alors I » : $□p$ entraîne $◇p$." },
            { titre: "Contraires = incompatibilité", t: "« Pas les deux » : $□p$ et $□¬p$ ne sont pas vraies ensemble." },
            { titre: "Subcontraires = disjonction", t: "« L'une au moins » : $◇p ∨ ◇¬p$." },
            { titre: "Contradictoires = alternative", t: "« L'une et une seule », un « ou » exclusif : $□p$ et $◇¬p$." },
          ],
        },
        {
          b: "p",
          t: "Ces quatre cartes redonnent les mêmes relations dans le vocabulaire des logiciens contemporains (celui que Gardies emploie pour le carré d'Aristote). La tradition a vieilli ses mots, pas ses idées.",
        },
        {
          b: "piege",
          titre: "le carré suppose que quelque chose soit possible",
          t: "Seule la contradiction vient de la dualité, donc vaut toujours. Les trois autres relations reposent sur $□p → ◇p$ : sans lui, elles tombent (le modèle ci-dessous montre un monde où il échoue). En modalité aléthique, un tel monde n'existe pas, puisque tout monde se voit lui-même.",
        },
        {
          b: "kripke",
          modele: isole,
          formules: ["□p", "□¬p", "◇p", "◇¬p", "□⊥"],
          titre: "Un monde sans issue",
          legende: "Le monde w1 ne voit aucun monde : rien à vérifier pour $□$, rien à trouver pour $◇$. $□p$ et $□¬p$ sont vraies ensemble (les « contraires » ne le sont plus), $◇p$ et $◇¬p$ fausses ensemble (les « subcontraires » non plus), et $□p$ est vraie sans que $◇p$ le soit (la subalternation échoue). Seules restent les contradictions : $□p$ s'oppose à $◇¬p$ et $□¬p$ à $◇p$. La dernière formule, $□⊥$, utilise $⊥$, la constante du faux : elle est vraie en w1, faute de monde à examiner, et c'est le signe d'un monde sans issue (voir « Les mondes sans successeur » dans « La sémantique de Kripke »).",
        },
        {
          b: "p",
          t: "Aristote a aussi présenté un **triangle** (*Premiers analytiques*, I, 13), où le contingent prend la place du possible. Ses trois sommets sont le nécessaire $□p$, l'impossible $□¬p$ et le contingent bilatéral $◇p ∧ ◇¬p$. Chacun exclut les deux autres, et ils épuisent toutes les possibilités : on retrouve la tripartition vue plus haut. Le carré et le triangle ne se superposent pas : dans le premier, le possible est ce qui n'est pas impossible ; dans le second, le contingent est ce qui n'est ni impossible ni nécessaire.",
        },
        {
          b: "h",
          t: "L'hexagone de Blanché",
        },
        {
          b: "p",
          t: "Robert Blanché (*Structures intellectuelles*, 1966) fusionne le carré et le triangle en un **hexagone** en ajoutant deux sommets. Le premier, U, dit que la question est tranchée : $□p ∨ □¬p$ (« $p$ est déterminée »). Le second, Y, dit qu'elle ne l'est pas : $◇p ∧ ◇¬p$ (le contingent bilatéral).",
        },
        {
          b: "cartes",
          items: [
            { titre: "A : le nécessaire", t: "$□p$" },
            { titre: "E : l'impossible", t: "$□¬p$" },
            { titre: "I : le possible", t: "$◇p$, qui revient à A ou Y" },
            { titre: "O : le non-nécessaire", t: "$◇¬p$, qui revient à E ou Y" },
            { titre: "U : le déterminé", t: "$□p ∨ □¬p$, qui revient à A ou E" },
            { titre: "Y : le contingent", t: "$◇p ∧ ◇¬p$, qui revient à I et O" },
          ],
        },
        {
          b: "liste",
          items: [
            "Trois couples de contradictoires : A et O, E et I, U et Y.",
            "Le triangle de A, E et Y : trois contraires, dont l'un est toujours vrai (le triangle d'Aristote).",
            "Le triangle de I, O et U : trois subcontraires, dont l'un au moins est vrai.",
            "Chaque sommet d'en haut entraîne ceux de côté : A entraîne U et I ; E entraîne U et O ; Y entraîne I et O.",
          ],
        },
        {
          b: "rem",
          t: "Pour écrire tout l'hexagone, deux pôles suffisent, pourvu qu'ils ne soient pas contradictoires : par exemple, A et E donnent O comme non-A, I comme non-E, U comme « A ou E » et Y comme non-U. Comme pour le carré, l'hexagone suppose que $□p → ◇p$ soit admis.",
        },
        {
          b: "thm",
          nom: "les termes premiers de l'hexagone",
          t: [
            "Dans D (où $□p → ◇p$ est valide), deux termes quelconques de l'hexagone qui ne sont pas contradictoires l'un de l'autre définissent les quatre autres, avec la négation, la conjonction et la disjonction. Dans K, quatre couples seulement y suffisent : A et E, I et O, A et I, E et O.",
            "Exemple avec A et E : $◇p$ est $¬□¬p$, non-E ; $◇¬p$ est $¬□p$, non-A ; U est « A ou E » ; Y est « non-A et non-E ». Ces quatre définitions sont des équivalences de K.",
          ],
          preuve: "En D, tout monde est dans l'un des trois cas qui s'excluent et s'épuisent : $p$ est nécessaire (A seul est vrai parmi A, E, Y), impossible (E seul), contingente (Y). Chaque terme est la réunion d'un ou de deux de ces cas : A, E et Y sont chacun un cas, I est « nécessaire ou contingent », O « impossible ou contingent », U « nécessaire ou impossible ». Les six termes sont exactement les réunions non vides et propres de trois cas, et deux contradictoires sont complémentaires. Deux termes non contradictoires ne peuvent pas être complémentaires, donc ils séparent les trois cas : à eux deux, ils disent dans lequel on est, et tout le reste s'en déduit. En K, un quatrième cas s'ajoute, celui d'un monde sans successeur, où A, E et U sont vraies ensemble ; seuls les couples qui le séparent des trois autres définissent tout. Deux termes contradictoires (A et O, par exemple) n'en font qu'un : O est non-A, et ils ne séparent rien.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Onze relations sont des tautologies", t: "Parmi les quinze relations entre deux des six termes, onze sont valides dans K dès que les définitions sont posées : A et O, E et I, U et Y contradictoires ; A entraîne U ; E entraîne U ; A et Y contraires ; E et Y contraires ; Y entraîne I ; Y entraîne O ; I et U subcontraires ; O et U subcontraires." },
            { titre: "Quatre exigent D", t: "A et E contraires ; A entraîne I ; E entraîne O ; I et O subcontraires. Elles tombent dans un monde sans successeur, et se rétablissent avec l'axiome $□p → ◇p$." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le carré range $□p$ (A), $□¬p$ (E), $◇p$ (I) et $◇¬p$ (O). Seules les contradictions (A et O, E et I) viennent de la dualité et valent toujours.",
            "Les contraires, les subcontraires et les subalternes supposent que tout monde en voie au moins un ($□p → ◇p$).",
            "L'hexagone de Blanché ajoute U, le déterminé ($□p ∨ □¬p$), et Y, le contingent ($◇p ∧ ◇¬p$) : trois couples de contradictoires, A et O, E et I, U et Y.",
          ],
        },
      ],
    },
    {
      id: "niveaux",
      titre: "Nécessité logique, métaphysique, physique",
      blocs: [
        {
          b: "p",
          t: "Même en restant dans l'aléthique, « nécessaire » ne dit pas toujours la même chose. On distingue des *niveaux* de nécessité, selon l'ensemble des situations qu'on prend en compte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nécessité logique", t: "Vraie par la seule forme, quelle que soit la signification des mots non logiques : $p ∨ ¬p$ ; « s'il pleut et s'il vente, il pleut ». Nier une telle vérité est contradictoire." },
            { titre: "Nécessité conceptuelle (analytique)", t: "Vraie par le sens des mots : « aucun célibataire n'est marié ». Elle dépasse la logique stricte, puisqu'elle dépend du sens de « célibataire »." },
            { titre: "Nécessité mathématique", t: "« 7 + 5 = 12 ». Certains, comme les logicistes, la tiennent pour une nécessité logique ; d'autres y voient une nécessité propre." },
            { titre: "Nécessité métaphysique", t: "Vraie de toute façon, quelle que soit la manière dont le monde aurait pu être, mais pas par la forme ni le sens : « l'eau est H₂O » (Kripke), « cette personne est issue de ces parents-là » (selon l'essentialisme d'origine)." },
            { titre: "Nécessité physique (nomique)", t: "Vraie en vertu des lois de la nature : « rien ne dépasse la vitesse de la lumière dans le vide ». Une autre physique serait possible en un sens plus large." },
            { titre: "Nécessité relative (hypothétique)", t: "Nécessaire *étant donné* certaines hypothèses : « puisque la porte est fermée à clé, il est nécessaire que tu passes par la fenêtre ». On la traite en ne retenant que les situations où les hypothèses sont vraies : c'est une modalité relative à une base, au sens vu plus haut." },
          ],
        },
        {
          b: "rem",
          titre: "aléthique ou ontique : deux raisons d'être nécessaire",
          t: [
            "Une proposition peut être nécessaire pour des raisons différentes. « Tout cheval est un cheval » est vraie par la seule forme (c'est la tautologie $∀x(Cx → Cx)$) : sa nécessité est **logique**, ou **aléthique** au sens strict. « Tout triangle a trois côtés » est vraie par la définition du triangle, non par la forme : sa nécessité tient à l'essence ou à la nature de l'objet, c'est la nécessité **ontique** (du grec *ôn*, « l'être »). Les philosophes disent plutôt nécessité logique et nécessité métaphysique.",
            "« Si l'assassin est parmi les personnes présentes et s'il n'y a que quatre personnes, il est nécessairement l'une des quatre » : nécessité logique, qui porte sur la *conséquence* (voir « De dicto et de re »). « Un chameau a nécessairement deux bosses » : nécessité ontique, tirée de la nature de l'espèce, et d'ailleurs discutable (le dromadaire n'en a qu'une).",
            "Une affaire de mot : « aléthique » (du grec *alêtheia*, « vérité ») est le terme courant pour le nécessaire et le possible. Gardies lui préfère « ontique », car « aléthique » laisse croire que seules ces modalités touchent à la vérité, alors que toute phrase déontique ou épistémique a aussi une valeur de vérité. Ce cours garde « aléthique » pour l'ensemble, et réserve « ontique » à la nécessité tirée de la nature des choses.",
          ],
        },
        {
          b: "p",
          t: "Ces niveaux sont emboîtés. Plus on retient de situations, plus la condition « vrai dans toutes » est exigeante, plus la nécessité est forte. Les situations logiquement possibles sont les plus nombreuses, les physiquement possibles les moins. Toute vérité logiquement nécessaire est donc nécessaire conceptuellement, métaphysiquement, physiquement ; l'inverse est faux. Par contraposition, ce qui est physiquement possible est métaphysiquement possible, et à son tour logiquement possible.",
        },
        {
          b: "ex",
          titre: "un cheval qui parle",
          t: "« Un cheval récite l'alphabet » est physiquement impossible (aucune loi biologique ne le permet) mais logiquement possible (aucune contradiction). « Un célibataire est marié » est logiquement possible au sens strict, car sa seule forme n'a rien de contradictoire, mais il est conceptuellement impossible. « Un carré a cinq côtés » est impossible à tous les niveaux.",
        },
        {
          b: "piege",
          titre: "nécessaire, a priori, analytique : trois couples distincts",
          t: [
            "Kripke a séparé trois notions que la tradition confondait. **Nécessaire** et **contingent** parlent de la manière dont une chose est vraie. **A priori** et **a posteriori** parlent de la manière dont on le sait (sans expérience, ou par l'expérience). **Analytique** et **synthétique** parlent de ce qui la rend vraie (le sens des mots ou le monde).",
            "« L'eau est H₂O » est nécessaire (si l'eau existe, c'est cette substance), mais on l'a appris par l'expérience : nécessaire a posteriori. « Le mètre étalon de Paris mesure un mètre » est connu sans mesurer, alors que l'objet aurait pu avoir une autre longueur : contingent a priori.",
            "La sémantique dite **bidimensionnelle** (Stalnaker, 1978 ; Davies et Humberstone, 1980 ; puis Chalmers et Jackson) rend compte de ces cas en évaluant une phrase de deux façons : en faisant varier le monde qu'on prend pour le monde réel (si les lacs avaient contenu un autre liquide, « l'eau » l'aurait désigné, et « l'eau est H₂O » est alors contingente), ou en gardant le monde réel fixe et en faisant varier le monde où l'on évalue (elle est alors nécessaire). Ces trois distinctions et cette réponse sont développées, dans l'espace « Philosophie », au chapitre « Identité, nécessité et référence : de Frege à Kripke ».",
          ],
        },
        {
          b: "rem",
          t: "Le choix d'un système modal reflète une thèse sur le niveau de nécessité qu'on étudie. Si les situations se voient toutes, on obtient le système S5, traditionnellement associé à la nécessité logique ou métaphysique. Pour la nécessité physique, ou pour l'idée que ce qui est possible dépend de la situation de départ, des systèmes plus faibles sont plus naturels. Ce sera l'objet des chapitres « Axiomes et propriétés des cadres » et « T, B, S4, S5 et les autres ».",
        },
        {
          b: "retenir",
          t: [
            "Chaque niveau de nécessité retient un ensemble de situations : logiquement possibles, conceptuellement, métaphysiquement, physiquement possibles. Ce qui est logiquement nécessaire l'est à tous les niveaux ; ce qui est physiquement possible l'est à tous les niveaux.",
            "Nécessaire ou contingent (comment c'est vrai), a priori ou a posteriori (comment on le sait), analytique ou synthétique (ce qui le rend vrai) : trois distinctions différentes.",
          ],
        },
      ],
    },
    {
      id: "dicto-re",
      titre: "De dicto et de re",
      blocs: [
        {
          b: "p",
          t: "Dans une phrase modale, l'opérateur peut porter sur la phrase entière ou sur la manière dont un objet particulier possède une propriété. La tradition médiévale parlait de sens *composé* et de sens *divisé*, la tradition moderne de **de dicto** (à propos du dit, de l'énoncé) et de **de re** (à propos de la chose).",
        },
        {
          b: "def",
          titre: "modalité de dicto, modalité de re",
          t: [
            "Une modalité est **de dicto** quand elle s'applique à un énoncé complet : « il est nécessaire que *l'énoncé* soit vrai ». C'est la forme $□φ$.",
            "Elle est **de re** quand elle attribue à un objet précis une propriété nécessaire ou possible : « *cet objet* est nécessairement ainsi ». L'opérateur y est dans la portée du nom ou du quantificateur qui désigne l'objet.",
          ],
        },
        {
          b: "ex",
          titre: "le nombre des planètes (Quine)",
          t: [
            "« Le nombre des planètes est nécessairement supérieur à 7. » Deux lectures.",
            "**De dicto** : il est nécessaire que, quel que soit le nombre de planètes du système solaire, ce nombre dépasse 7. C'est faux : il aurait pu y en avoir cinq. Le système solaire a compté neuf planètes avant 2006, et en compte huit depuis la décision de l'Union astronomique internationale, ce qui montre que ce nombre est affaire de fait.",
            "**De re** : le nombre qui se trouve être celui des planètes, c'est-à-dire huit, est nécessairement supérieur à 7. C'est vrai : être plus grand que 7 est, pour un nombre donné, une affaire de mathématiques : c'est nécessaire dès que c'est vrai.",
          ],
        },
        {
          b: "p",
          t: "L'exemple montre que, dans une phrase modale, on ne peut pas remplacer un terme par un autre qui désigne la même chose. « 8 est nécessairement supérieur à 7 » est vraie, « le nombre des planètes est égal à 8 » aussi, et pourtant « le nombre des planètes est nécessairement supérieur à 7 » est fausse en lecture de dicto. Quine en tirait un doute sur le sens de la modalité *de re* : à ses yeux, dire qu'un objet possède une propriété « nécessairement » dépend de la manière de le désigner. Kripke et d'autres ont répondu en distinguant les noms propres (qui désignent le même objet dans toute situation) des descriptions (qui peuvent changer de référent). Le chapitre « La logique modale du premier ordre » y revient, avec le syllogisme d'Héraclès (« tous les hommes sont mortels ; il est possible qu'Héraclès soit un homme ; donc ? »), où tout dépend de la place de la nécessité.",
        },
        {
          b: "h",
          t: "Ce que cela donne en logique propositionnelle",
        },
        {
          b: "p",
          t: "Sans quantificateurs, la même ambiguïté se voit dans la **portée** de l'opérateur. Soit $p$ : « Paul est célibataire » ; $q$ : « Paul n'est pas marié ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "$□(p → q)$ : nécessité de la conséquence", t: "« Nécessairement, si Paul est célibataire, il n'est pas marié. » Vraie : c'est une affaire de sens. C'est l'analogue de la lecture de dicto (nécessité de la conséquence)." },
            { titre: "$p → □q$ : nécessité du conséquent", t: "« Si Paul est célibataire, alors il est nécessairement non marié. » Fausse : Paul pourrait se marier. C'est l'analogue, sans quantificateur, de la lecture de re (nécessité du conséquent) : on suppose $p$ vraie, puis on affirme que $q$ est nécessaire." },
          ],
        },
        {
          b: "p",
          t: "Les médiévaux appelaient cette distinction *necessitas consequentiae* et *necessitas consequentis*. Elle explique de vieilles confusions. Aristote écrit que « ce qui est, quand il est, est nécessairement » : *si* Socrate est assis, *alors* il est assis nécessairement, c'est-à-dire $□(p → p)$, ce qui est trivial. Il ne faut surtout pas lire $p → □p$, qui dirait que tout ce qui est vrai est nécessaire, et supprimerait toute contingence. De même, « un homme debout peut être assis » est vraie au sens divisé (cet homme, debout, a la capacité de s'asseoir) et fausse au sens composé (il n'est pas possible d'être debout et assis à la fois : $◇(p ∧ q)$ avec $p$ « il est debout » et $q$ « il est assis »).",
        },
        {
          b: "rem",
          titre: "affirmer un conditionnel, poser une hypothèse",
          t: [
            "« Si l'eau bout, elle s'évapore » peut s'affirmer **sans réserve** : on n'affirme ni que l'eau bout, ni qu'elle s'évapore, mais le lien entre les deux ; et quand ce lien est une loi, on affirme sa nécessité, $□(p → q)$, la nécessité de la conséquence. « Supposons que l'eau boue » n'affirme rien : c'est une **hypothèse**, qu'on demande d'admettre pour voir ce qui en suit et qu'on pourra retirer, comme la ligne d'hypothèse d'une preuve en déduction naturelle.",
            "Le mot « hypothétique » a donc deux usages. La logique traditionnelle appelle hypothétique toute proposition composée, conditionnelle ou disjonctive, par opposition à la catégorique (voir « Les propositions catégoriques » dans la logique syllogistique). D'autres auteurs le réservent à la supposition et opposent la proposition hypothétique (« supposons que… ») à la conditionnelle (« si… alors… »), qui peut fort bien être affirmée. Certains, comme Sylvain Panis (2007), rapprochent cette distinction du de dicto et du de re ; elle n'en est pourtant pas une variante, car elle oppose deux actes, affirmer et supposer, et non deux portées d'un même opérateur.",
          ],
        },
        {
          b: "retenir",
          t: [
            "$□(p → q)$ et $p → □q$ ne sont pas équivalentes, et aucune des deux n'entraîne l'autre.",
            "Avant de formaliser, demande-toi sur quoi porte « nécessairement » : la phrase entière, ou seulement ce qui suit « alors ».",
            "Devant un terme qui décrit un objet (« le nombre des planètes »), « nécessairement » se lit de dicto ou de re, et la valeur de vérité peut changer.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "m01",
      niveau: 1,
      notions: ["statuts", "modalite"],
      type: "mondes",
      modele: univ,
      formule: "◇q",
      consigne: "Trois mondes se voient tous ; $q$ est vraie en w1 et w2. Touche les mondes où $◇q$ est vraie.",
    },
    {
      id: "m02",
      niveau: 1,
      notions: ["statuts", "bilateral"],
      type: "monde",
      modele: univ,
      formule: "◇q ∧ ◇¬q",
      monde: "w1",
      consigne: "Dans ce modèle, $q$ est-elle contingente au monde w1 (c'est-à-dire $◇q ∧ ◇¬q$ y est-elle vraie) ?",
    },
    {
      id: "m03",
      niveau: 1,
      notions: ["statuts", "dualite"],
      type: "monde",
      modele: univ,
      formule: "¬◇r",
      monde: "w2",
      consigne: "La proposition $r$ est fausse partout. Est-elle impossible au monde w2 (la formule $¬◇r$ y est-elle vraie) ?",
    },
    {
      id: "m04",
      niveau: 1,
      notions: ["modalite"],
      type: "qcm",
      question: "Parmi ces phrases vraies, laquelle est contingente ?",
      options: [
        { t: "Un triangle a trois côtés.", pourquoi: "Elle ne peut pas être fausse : elle est nécessaire." },
        { t: "La Mayenne est un département français.", juste: true, pourquoi: "Elle est vraie, mais l'histoire administrative aurait pu découper autrement le territoire : elle est contingente." },
        { t: "Aucun célibataire n'est marié.", pourquoi: "Vraie par le sens des mots : nécessaire (conceptuellement)." },
        { t: "Si la neige est blanche, la neige est blanche.", pourquoi: "C'est une tautologie : nécessaire." },
      ],
    },
    {
      id: "m05",
      niveau: 1,
      notions: ["modalite"],
      type: "vraifaux",
      affirmation: "Si $p$ est vraie, alors $□p$ est vraie.",
      juste: false,
      pourquoi: "Ce serait dire que toute vérité est nécessaire. « Paris est la capitale de la France » est vraie sans être nécessaire : elle aurait pu être fausse. D'où l'absence de table de vérité pour $□$.",
    },
    {
      id: "m06",
      niveau: 1,
      notions: ["sortes"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces phrases expriment une modalité déontique ?",
      options: [
        { t: "Il est interdit de stationner ici.", juste: true, pourquoi: "Une interdiction relève des normes : modalité déontique." },
        { t: "Il se peut qu'il pleuve demain.", pourquoi: "Une éventualité : modalité aléthique ou épistémique, selon qu'on parle du monde ou de ce qu'on sait." },
        { t: "Tu dois rendre ce livre avant vendredi.", juste: true, pourquoi: "Une obligation : modalité déontique." },
        { t: "Il sait que Paris est en France.", pourquoi: "Savoir est une modalité épistémique." },
      ],
    },
    {
      id: "m07",
      niveau: 1,
      notions: ["dualite", "statuts"],
      type: "valide-modal",
      formule: "□p ↔ ¬◇¬p",
      systeme: "K",
      consigne: "La nécessité de $p$ revient-elle à l'impossibilité de la négation de $p$ ? La formule $□p ↔ ¬◇¬p$ est-elle valide dans le système K ?",
    },
    {
      id: "c2-m01",
      niveau: 1,
      notions: [
        "notations"
      ],
      type: "qcm",
      question: "Un vieux manuel écrit « $Mp$ » pour « il est possible que $p$ ». Quel opérateur de ce cours est le même ?",
      options: [
        {
          t: "$◇$ (le diamant).",
          juste: true,
          pourquoi: "Łukasiewicz, Feys et von Wright notent M la possibilité : $Mp$ est notre $◇p$."
        },
        {
          t: "$□$ (la boîte).",
          pourquoi: "$□$ est la nécessité ; la lettre L joue son rôle chez ces auteurs, pas M."
        },
        {
          t: "Aucun : M est un système de logique et non un opérateur.",
          pourquoi: "M est bien aussi le nom du système KT, mais ici la lettre est suivie d'une formule : c'est l'opérateur de possibilité."
        },
        {
          t: "$¬□p$.",
          pourquoi: "$¬□p$ dit seulement que $p$ n'est pas nécessaire, ce qui est un autre énoncé."
        }
      ]
    },
    {
      id: "m41",
      niveau: 1,
      notions: ["categories"],
      type: "qcm",
      question: "« Pour arriver à la gare avant huit heures, il faut prendre le bus de sept heures trente. » Quelle modalité est en jeu ?",
      options: [
        { t: "Téléologique", juste: true, pourquoi: "La nécessité est relative à un but (arriver avant huit heures) : elle dit ce que ce but exige." },
        { t: "Déontique", pourquoi: "Aucune règle, aucun devoir n'est invoqué : on ne dit pas que le bus est obligatoire, mais qu'il est requis pour atteindre le but." },
        { t: "Habilitative", pourquoi: "Elle parlerait d'une capacité de la personne (savoir, pouvoir faire). Rien de tel ici." },
        { t: "Épistémique", pourquoi: "La phrase ne parle ni de ce que quelqu'un sait, ni de ce qui est compatible avec son savoir." },
      ],
    },
    {
      id: "m42",
      niveau: 1,
      notions: ["modes-trad"],
      type: "qcm",
      question: "Dans la tradition d'Aristote, « tout homme est nécessairement animal » est une proposition…",
      options: [
        { t: "apodictique", juste: true, pourquoi: "L'assertion y est renforcée en nécessité : c'est le nom de la proposition qui dit le nécessaire." },
        { t: "assertorique", pourquoi: "Une assertorique dit la simple inhérence (« tout homme est animal »), sans mode." },
        { t: "problématique", pourquoi: "Une problématique affaiblit l'assertion en simple possibilité (« tout homme peut être musicien »)." },
        { t: "hypothétique", pourquoi: "Ce mot qualifie une proposition qui dépend d'une condition (« si… alors… »), non une modalité de l'inhérence." },
      ],
    },
    {
      id: "m43",
      niveau: 1,
      notions: ["statuts", "sens-large"],
      type: "nombre",
      question: "Quatre modes (possible, contingent, impossible, nécessaire) ; chacun peut être affirmé ou nié, et joint à une proposition affirmative ou négative. Combien de propositions modales cela fait-il ?",
      reponse: 16,
      pourquoi: "Chaque mode donne $2 × 2 = 4$ propositions (affirmer ou nier le mode, affirmer ou nier la proposition) : $4 × 4 = 16$. La dualité en ramène beaucoup à des formules équivalentes, mais on les compte toutes.",
    },
    {
      id: "m64",
      niveau: 1,
      notions: ["attitudes"],
      type: "qcm",
      question: "Dans laquelle de ces phrases la vérité de la phrase entière garantit-elle qu'il pleut ?",
      options: [
        { t: "Paul sait qu'il pleut.", juste: true, pourquoi: "Savoir est factif : on ne sait que ce qui est vrai. Si Paul sait qu'il pleut, il pleut." },
        { t: "Paul croit qu'il pleut.", pourquoi: "Croire n'est pas factif : on peut croire le faux." },
        { t: "Paul affirme qu'il pleut.", pourquoi: "On peut affirmer le faux, par erreur ou par mensonge." },
        { t: "Paul espère qu'il pleut.", pourquoi: "Espérer suppose qu'on ne sait pas s'il pleut : rien n'est garanti." },
      ],
    },
    {
      id: "m70",
      niveau: 1,
      notions: ["statuts", "modalite"],
      type: "vraifaux",
      affirmation: "Dire qu'une chose est possible, c'est dire qu'elle est probable.",
      juste: false,
      pourquoi: "Faux : « il est possible que je gagne au loto » est vraie, alors que c'est très improbable. La logique modale dit seulement si une chose peut être vraie ou non ; les degrés relèvent du calcul des probabilités.",
    },
    {
      id: "m08",
      niveau: 2,
      notions: ["modalite", "sortes"],
      type: "mondes",
      modele: ideal,
      formule: "□p",
      consigne: "Les mondes accessibles à w1 sont ceux où la règle est respectée ($p$ y est vraie). Touche les mondes où $□p$ est vraie. Que remarques-tu sur w2 et w3 ?",
      explication: "En w2 et w3, aucun monde n'est accessible : $□p$ y est vraie sans rien à vérifier, comme « toutes les licornes de cette pièce sont blanches » est vraie à vide. C'est aussi pourquoi $□p → ◇p$ n'est pas valide dans K.",
    },
    {
      id: "m09",
      niveau: 2,
      notions: ["sortes", "carre"],
      type: "construire-kripke",
      vraies: ["□p"],
      fausses: ["p"],
      consigne: "Construis un modèle et un monde où $□p$ est vraie et $p$ fausse (« il faut que $p$ » sans que $p$ soit réalisée).",
    },
    {
      id: "m10",
      niveau: 2,
      notions: ["statuts", "bilateral"],
      type: "construire-kripke",
      vraies: ["◇p", "◇¬p"],
      fausses: ["□p", "□¬p"],
      consigne: "Construis un modèle et un monde où $p$ est contingente.",
    },
    {
      id: "m11",
      niveau: 2,
      notions: ["bilateral", "statuts"],
      type: "qcm",
      question: "Quelle formule exprime « $p$ est contingente » au sens bilatéral ?",
      options: [
        { t: "$◇p ∧ ◇¬p$", juste: true, pourquoi: "La proposition peut être vraie et peut être fausse." },
        { t: "$◇p$", pourquoi: "Elle dit seulement que $p$ est possible : le nécessaire l'est aussi." },
        { t: "$¬□p$", pourquoi: "C'est le sens faible (« non nécessaire »). Il est vrai aussi d'une proposition impossible." },
        { t: "$□p ∨ □¬p$", pourquoi: "C'est la négation du contingent : $p$ est déterminée (nécessaire ou impossible)." },
      ],
    },
    {
      id: "m12",
      niveau: 2,
      notions: ["statuts", "dualite"],
      type: "formaliser",
      phrase: "Il est impossible qu'il pleuve et qu'il ne pleuve pas en même temps.",
      dictionnaire: { p: "Il pleut." },
      attendue: "¬◇(p ∧ ¬p)",
      l: "modale",
    },
    {
      id: "m13",
      niveau: 2,
      notions: ["bilateral", "statuts"],
      type: "formaliser",
      phrase: "Il est contingent qu'il pleuve : il peut pleuvoir comme ne pas pleuvoir.",
      dictionnaire: { p: "Il pleut." },
      attendue: "◇p ∧ ◇¬p",
      l: "modale",
    },
    {
      id: "c2-m02",
      niveau: 2,
      notions: [
        "notations"
      ],
      type: "vraifaux",
      affirmation: "Dans la notation L, M, la formule *L p ↔ ¬M¬p* exprime la même dualité que $□p ↔ ¬◇¬p$.",
      juste: true,
      pourquoi: "L et M sont $□$ et $◇$ sous d'autres noms : la dualité (nécessaire = non possible que non) ne dépend pas de la lettre choisie."
    },
    {
      id: "c2-m03",
      niveau: 2,
      notions: [
        "homonymes"
      ],
      type: "vraifaux",
      affirmation: "Le $P$ de la logique déontique (« permis ») est le même opérateur que le $P$ de la logique du temps (« il a été le cas que »).",
      juste: false,
      pourquoi: "Même lettre, deux opérateurs : l'un parle de normes (« il est permis que »), l'autre du passé (« à un instant antérieur »). Leurs axiomes diffèrent : *O p → P p* (l'obligatoire est permis) n'a aucun équivalent pour le passé."
    },
    {
      id: "m44",
      niveau: 2,
      notions: ["categories"],
      type: "qcm",
      plusieurs: true,
      question: "« Marie peut jouer de la clarinette à l'heure qu'il est. » Quelles lectures sont possibles ?",
      options: [
        { t: "Elle en a la capacité (« parce qu'elle a appris »).", juste: true, pourquoi: "C'est une modalité habilitative." },
        { t: "On le lui permet (« parce que le voisin ne s'en plaint pas »).", juste: true, pourquoi: "C'est une modalité déontique : une permission." },
        { t: "Il se peut qu'elle en joue en ce moment (« parce que l'orchestre répète à cette heure »).", juste: true, pourquoi: "C'est une possibilité épistémique, qui porte sur toute la phrase." },
        { t: "Il est logiquement nécessaire qu'elle en joue.", pourquoi: "« Peut » exprime la possibilité, jamais la nécessité logique ; et rien dans la phrase ne la rend nécessaire." },
      ],
    },
    {
      id: "m45",
      niveau: 2,
      notions: ["categories"],
      type: "qcm",
      question: "« Une araignée, ça peut être venimeux. » En lecture quantificationnelle, cette phrase dit que…",
      options: [
        { t: "il y a des araignées venimeuses.", juste: true, pourquoi: "Le possible générique joue le rôle de $∃$ : il suffit qu'une araignée le soit." },
        { t: "toutes les araignées sont venimeuses.", pourquoi: "C'est le sens de « une araignée, c'est forcément venimeux » : le nécessaire joue le rôle de $∀$." },
        { t: "aucune araignée n'est venimeuse.", pourquoi: "Ce serait nier l'existence de toute araignée venimeuse, le contraire de ce que dit « peut »." },
        { t: "une araignée donnée est venimeuse dans tous les mondes possibles.", pourquoi: "Il ne s'agit pas de mondes ici, mais d'une quantification déguisée sur les araignées." },
      ],
    },
    {
      id: "m46",
      niveau: 2,
      notions: ["categories"],
      type: "vraifaux",
      affirmation: "En linguistique, les modalités épistémiques sont des modalités de phrase, alors que les modalités déontiques sont des modalités radicales.",
      juste: true,
      pourquoi: "Les épistémiques portent sur toute la proposition ; les radicales (déontiques, boulique, téléologique, habilitative…) portent sur la relation entre le sujet et l'action.",
    },
    {
      id: "m47",
      niveau: 2,
      notions: ["modes-trad", "sens-large"],
      type: "qcm",
      question: "Dans la formule des médiévaux, « les modes s'appellent ainsi parce qu'ils modifient… », qu'est-ce qu'un mode modifie ?",
      options: [
        { t: "L'inhérence du prédicat dans le sujet.", juste: true, pourquoi: "« *S* est *P* » affirme que *P* appartient à *S* ; un mode précise cette appartenance (nécessairement, possiblement)." },
        { t: "La valeur de vérité de la phrase.", pourquoi: "Un mode n'est pas un connecteur vériconditionnel : il ne change pas le vrai en faux." },
        { t: "La quantité de la proposition.", pourquoi: "La quantité (universelle ou particulière) relève du sujet ; le mode agit sur la manière d'appartenir." },
        { t: "Le temps du verbe.", pourquoi: "Le temps est une autre détermination de la phrase ; le mode porte sur la manière dont le prédicat convient au sujet." },
      ],
    },
    {
      id: "m48",
      niveau: 2,
      notions: ["compossible"],
      type: "vraifaux",
      affirmation: "Si $p$ est possible et si $q$ est possible, alors $p ∧ q$ est possible.",
      juste: false,
      pourquoi: "Faux : $p$ et $¬p$ sont tous deux possibles quand $p$ est contingente, mais $p ∧ ¬p$ ne l'est jamais. Deux possibles ne sont pas toujours compossibles.",
    },
    {
      id: "m49",
      niveau: 2,
      notions: ["ontique"],
      type: "qcm",
      question: "« Un chameau a nécessairement deux bosses. » De quelle nécessité s'agit-il, si on la retient ?",
      options: [
        { t: "Ontique : elle tiendrait à la nature de l'espèce.", juste: true, pourquoi: "On ne la tire ni de la forme de la phrase ni d'un principe de logique, mais de ce qu'est un chameau (et la nature de l'espèce est ici discutable : le dromadaire a une bosse)." },
        { t: "Logique : la phrase est une tautologie.", pourquoi: "Une tautologie est vraie par sa seule forme ; rien de tel ici, puisqu'on pourrait nommer d'autres animaux sans contradiction." },
        { t: "Déontique : une règle impose deux bosses.", pourquoi: "Aucune norme n'est en jeu." },
        { t: "Épistémique : on sait que le chameau a deux bosses.", pourquoi: "« Nécessairement » dit ici ce que sont les choses, pas ce que quelqu'un sait." },
      ],
    },
    {
      id: "m50",
      niveau: 2,
      notions: ["termes-premiers"],
      type: "qcm",
      question: "On prend pour termes premiers A ($□p$) et E ($□¬p$). Quelle formule définit Y, le contingent bilatéral $◇p ∧ ◇¬p$ ?",
      options: [
        { t: "$¬□p ∧ ¬□¬p$", juste: true, pourquoi: "C'est « non-A et non-E » : $◇p$ est $¬□¬p$ et $◇¬p$ est $¬□p$." },
        { t: "$□p ∨ □¬p$", pourquoi: "C'est le sommet U (le déterminé), contradictoire de Y." },
        { t: "$¬□p$", pourquoi: "C'est le sommet O, qui laisse de côté le cas impossible : il est aussi vrai quand $p$ est impossible." },
        { t: "$¬□¬p$", pourquoi: "C'est le sommet I, qui est aussi vrai quand $p$ est nécessaire." },
      ],
    },
    {
      id: "m51",
      niveau: 2,
      notions: ["bilateral"],
      type: "vraifaux",
      affirmation: "Au sens d'Aristote (contingent bilatéral $◇p ∧ ◇¬p$), si $p$ est contingente, alors $¬p$ l'est aussi.",
      juste: true,
      pourquoi: "La formule $◇p ∧ ◇¬p$ est symétrique en $p$ et en $¬p$ : remplacer $p$ par $¬p$ donne $◇¬p ∧ ◇¬¬p$, équivalente à l'originale puisque $¬¬p$ équivaut à $p$. C'est ce qu'écrit Aristote (*Premiers analytiques*, I, 13).",
    },
    {
      id: "m65",
      niveau: 2,
      notions: ["attitudes", "sortes"],
      type: "qcm",
      plusieurs: true,
      question: "Quels verbes expriment une attitude boulique, c'est-à-dire liée au désir ?",
      options: [
        { t: "vouloir", juste: true, pourquoi: "« *a* veut que $p$ » : $p$ est vraie dans les situations conformes à ce que *a* désire." },
        { t: "espérer", juste: true, pourquoi: "On espère ce qu'on désire, sans savoir s'il arrivera." },
        { t: "croire", pourquoi: "Croire est doxastique : il parle de ce qu'on tient pour vrai, non de ce qu'on désire." },
        { t: "exiger", pourquoi: "Exiger est déontique : il crée une obligation." },
      ],
    },
    {
      id: "m67",
      niveau: 2,
      notions: ["hypothese"],
      type: "vraifaux",
      affirmation: "Affirmer « si l'eau bout, elle s'évapore », c'est affirmer que l'eau bout.",
      juste: false,
      pourquoi: "Faux : on affirme seulement le lien, « si l'une est vraie, l'autre l'est aussi ». Ni « l'eau bout » ni « l'eau s'évapore » n'est affirmée. Supposer que l'eau bout, c'est encore autre chose : on admet l'antécédent pour un temps, sans l'affirmer.",
    },
    {
      id: "m69",
      niveau: 2,
      notions: ["dualite"],
      type: "valide-modal",
      formule: "¬□p ↔ □¬p",
      systeme: "K",
      consigne: "« Il n'est pas nécessaire que $p$ » revient-il à « il est nécessaire que non-$p$ » ? L'équivalence $¬□p ↔ □¬p$ est-elle valide dans K ? Sinon, construis un contre-modèle.",
    },
    {
      id: "m71",
      niveau: 2,
      notions: ["notations"],
      type: "qcm",
      question: "Chez Gardies, que veut dire *Sₓp* ?",
      options: [
        { t: "« x sait que $p$ »", juste: true, pourquoi: "S comme savoir : c'est le $K_a$ de ce cours, avec un nom d'agent en indice." },
        { t: "« x croit que $p$ »", pourquoi: "Gardies écrit la croyance *Cₓp* : C comme croire." },
        { t: "« il se trouvera toujours que $p$ »", pourquoi: "C'est *Gp*, l'opérateur du futur." },
        { t: "« il est inévitable que $p$ »", pourquoi: "C'est *□'p*, la nécessité historique." },
      ],
    },
    {
      id: "m19",
      niveau: 3,
      notions: ["bilateral", "hexagone"],
      type: "mondes",
      modele: quatre,
      formule: "◇p ∧ ◇¬p",
      consigne: "Quatre mondes se voient tous ; $p$ est vraie en w1 et w2. En quels mondes $p$ est-elle contingente (le sommet Y de l'hexagone) ?",
    },
    {
      id: "m20",
      niveau: 3,
      notions: ["hexagone", "carre"],
      type: "mondes",
      modele: quatre,
      formule: "□p ∨ □¬p",
      consigne: "Même modèle. En quels mondes $p$ est-elle déterminée (le sommet U : nécessaire ou impossible) ?",
    },
    {
      id: "m21",
      niveau: 3,
      notions: ["hexagone"],
      type: "qcm",
      question: "Dans l'hexagone de Blanché, quel pôle est contradictoire du sommet Y (« contingent », $◇p ∧ ◇¬p$) ?",
      options: [
        { t: "U : $□p ∨ □¬p$", juste: true, pourquoi: "La négation de $◇p ∧ ◇¬p$ est $¬◇p ∨ ¬◇¬p$, c'est-à-dire $□¬p ∨ □p$ : exactement U." },
        { t: "A : $□p$", pourquoi: "A est contradictoire de O ; elle est seulement incompatible avec Y." },
        { t: "I : $◇p$", pourquoi: "I est contradictoire de E. Et Y entraîne I : elles peuvent être vraies ensemble." },
        { t: "O : $◇¬p$", pourquoi: "Y entraîne O ; elles ne sont donc pas contradictoires." },
      ],
    },
    {
      id: "m22",
      niveau: 3,
      notions: ["niveaux"],
      type: "qcm",
      question: "Laquelle de ces phrases est physiquement impossible mais logiquement possible ?",
      options: [
        { t: "Une pierre lâchée dans le vide remonte d'elle-même vers le haut, sans cause.", juste: true, pourquoi: "Contraire aux lois de la physique, mais non contradictoire : une autre physique la permettrait." },
        { t: "Un carré a cinq côtés.", pourquoi: "Impossible à tous les niveaux, c'est une contradiction de sens." },
        { t: "Il pleut ou il ne pleut pas.", pourquoi: "Nécessaire à tous les niveaux." },
        { t: "Un homme est à la fois grand et petit pour la même mesure.", pourquoi: "Contradictoire : logiquement impossible." },
      ],
    },
    {
      id: "m23",
      niveau: 3,
      notions: ["niveaux"],
      type: "vraifaux",
      affirmation: "Une vérité logiquement nécessaire est toujours physiquement nécessaire, mais l'inverse est faux.",
      juste: true,
      pourquoi: "Les situations physiquement possibles sont parmi les logiquement possibles. Ce qui est vrai dans toutes les secondes l'est donc dans toutes les premières. Mais une loi de la nature est physiquement nécessaire sans l'être logiquement : une autre physique n'est pas contradictoire.",
    },
    {
      id: "m24",
      niveau: 3,
      notions: ["niveaux"],
      type: "vraifaux",
      affirmation: "Si une vérité est connue a priori, elle est nécessaire.",
      juste: false,
      pourquoi: "A priori décrit la manière de connaître, nécessaire la manière d'être vrai. Kripke donne des vérités contingentes a priori, comme « le mètre étalon de Paris mesure un mètre » (pour qui a fixé l'unité par cet objet).",
    },
    {
      id: "m25",
      niveau: 3,
      notions: ["dicto-re", "portee"],
      type: "formaliser",
      phrase: "Nécessairement, si Paul est célibataire, il n'est pas marié.",
      dictionnaire: { p: "Paul est célibataire.", q: "Paul n'est pas marié." },
      attendue: "□(p → q)",
      l: "modale",
    },
    {
      id: "m26",
      niveau: 3,
      notions: ["dicto-re", "portee"],
      type: "formaliser",
      phrase: "Si Paul est célibataire, alors il est nécessairement non marié.",
      dictionnaire: { p: "Paul est célibataire.", q: "Paul est non marié." },
      attendue: "p → □q",
      l: "modale",
    },
    {
      id: "m38",
      niveau: 3,
      notions: ["hexagone", "dualite"],
      type: "monde",
      modele: ideal,
      formule: "¬(□p ∨ □¬p)",
      monde: "w1",
      consigne: "Dans le modèle où w1 voit w2 et w3 (où $p$ est vraie), $p$ est-elle contingente en w1 ? Autrement dit, la négation de « $p$ est déterminée », $¬(□p ∨ □¬p)$, y est-elle vraie ?",
    },
    {
      id: "m39",
      niveau: 3,
      notions: ["hexagone", "statuts"],
      type: "formaliser",
      phrase: "Il est déjà tranché s'il pleuvra : ou bien c'est nécessaire, ou bien c'est impossible.",
      dictionnaire: { p: "Il pleut." },
      attendue: "□p ∨ □¬p",
      l: "modale",
    },
    {
      id: "c2-m04",
      niveau: 3,
      notions: [
        "homonymes"
      ],
      type: "qcm",
      question: "Dans le carré modal, que désigne le coin « E » ?",
      options: [
        {
          t: "$□¬p$ : il est impossible que $p$ (la proposition universelle négative d'Aristote).",
          juste: true,
          pourquoi: "Les lettres A, E, I, O viennent de la syllogistique : A universelle affirmative ($□p$), E universelle négative ($□¬p$), I particulière affirmative ($◇p$), O particulière négative ($◇¬p$)."
        },
        {
          t: "Le quantificateur de chemin « il existe un chemin » de la CTL.",
          pourquoi: "C'est une autre logique, qui a seulement la même lettre."
        },
        {
          t: "« Tout le monde sait que », l'opérateur $E_G$.",
          pourquoi: "$E_G$ est épistémique, avec un indice de groupe ; rien à voir avec le coin du carré."
        },
        {
          t: "L'existence d'un individu, notée *E!* en logique libre.",
          pourquoi: "Encore un autre sens de la lettre E."
        }
      ]
    },
    {
      id: "c2-m05",
      niveau: 3,
      notions: [
        "homonymes",
        "notations"
      ],
      type: "qcm",
      question: "Le nom « M » apparaît dans « le système M » et dans « $Mp$ ». Que peut-on dire ?",
      options: [
        {
          t: "Le système M est un autre nom de KT ; dans $Mp$, M est l'opérateur de possibilité. Seul le contexte les distingue.",
          juste: true,
          pourquoi: "Un système (ensemble de formules démontrables) et un opérateur (qui forme une formule) n'ont rien de commun que la lettre."
        },
        {
          t: "M est partout l'opérateur de possibilité, car le système M est le système de la possibilité.",
          pourquoi: "Faux : le système M est KT, le système de la réflexivité ; la possibilité n'y est pas plus à l'honneur que dans K."
        },
        {
          t: "M est partout un système, jamais un opérateur.",
          pourquoi: "Faux : chez Łukasiewicz, Feys et von Wright, M est bien l'opérateur de possibilité."
        },
        {
          t: "M désigne un monde de Kripke.",
          pourquoi: "Les mondes se notent w, v, u ; M s'écrit parfois pour un modèle, jamais pour un monde."
        }
      ]
    },
    {
      id: "m52",
      niveau: 3,
      notions: ["bilateral", "statuts"],
      type: "vraifaux",
      affirmation: "Au sens médiéval (« contingent » veut dire $◇¬p$, le non-nécessaire), si $p$ est contingente, alors $¬p$ l'est aussi.",
      juste: false,
      pourquoi: "Faux : $⊥$ est contingente en ce sens (dans un système où un monde au moins est accessible, $◇¬⊥$ est vraie), mais $¬⊥$, c'est-à-dire $⊤$, ne l'est pas, puisque $◇¬⊤$ est fausse. La symétrie est propre au contingent bilatéral.",
    },
    {
      id: "m53",
      niveau: 3,
      notions: ["compossible"],
      type: "valide-modal",
      formule: "◇p ∧ ◇q → ◇(p ∧ q)",
      systeme: "S5",
      consigne: "Deux possibles sont-ils toujours compossibles ? Cette formule est-elle valide dans S5 ? Sinon, construis le contre-modèle.",
    },
    {
      id: "m54",
      niveau: 3,
      notions: ["categories"],
      type: "qcm",
      question: "« À cinq kilomètres de l'arrivée, Jean peut encore gagner. » De quelle catégorie relève ce « peut » ?",
      options: [
        { t: "Historique (ou métaphysique) : le cours des événements jusqu'à cet instant laisse l'avenir ouvert.", juste: true, pourquoi: "Le passé est fixé et l'avenir encore ouvert : Jean gagne dans certaines prolongations de la course, pas dans d'autres." },
        { t: "Déontique : on lui permet de gagner.", pourquoi: "Aucune permission n'est invoquée." },
        { t: "Quantificationnelle : certains coureurs gagnent.", pourquoi: "Il n'est pas question d'une généralité sur des coureurs, mais d'un seul coureur à un instant donné." },
        { t: "Boulique : Jean désire gagner.", pourquoi: "Le désir de Jean n'est pas en cause ; la phrase dit ce que le cours des choses permet encore." },
      ],
    },
    {
      id: "m55",
      niveau: 3,
      notions: ["categories"],
      type: "vraifaux",
      affirmation: "Un événement futur peut être historiquement nécessaire (inévitable) à l'instant $t$ sans être déjà réalisé.",
      juste: true,
      pourquoi: "Est inévitable ce qui est vrai dans toutes les prolongations possibles de l'histoire jusqu'à $t$ : un événement à venir peut l'être (le soleil se lèvera demain), alors qu'il n'est pas encore arrivé.",
    },
    {
      id: "m56",
      niveau: 3,
      notions: ["ontique"],
      type: "qcm",
      question: "« Si l'assassin est parmi les personnes présentes et s'il n'y a que quatre personnes, il est nécessairement l'une des quatre. » Cette nécessité est…",
      options: [
        { t: "logique : elle porte sur la conséquence, qui vaut par la seule forme du raisonnement.", juste: true, pourquoi: "Si les deux prémisses sont vraies, la conclusion l'est en vertu de la logique seule : c'est la nécessité de conséquence." },
        { t: "ontique : elle tient à la nature de l'assassin.", pourquoi: "Rien dans la nature d'un assassin n'oblige à être l'une des quatre personnes ; c'est l'hypothèse qui le fait." },
        { t: "déontique : il est obligatoire qu'il soit l'une des quatre.", pourquoi: "Aucune norme n'est en jeu." },
        { t: "historique : le cours des événements l'a déjà fixé.", pourquoi: "On ne parle pas de passé ni d'avenir ouvert, mais d'une conséquence déductive." },
      ],
    },
    {
      id: "m57",
      niveau: 3,
      notions: ["ontique"],
      type: "vraifaux",
      affirmation: "Toute proposition nécessaire est une tautologie.",
      juste: false,
      pourquoi: "Faux : « un triangle a trois côtés » est nécessaire (par la définition du triangle) sans être tautologique, c'est-à-dire sans être vraie par sa seule forme. Les tautologies ne sont qu'un cas de nécessité, la nécessité logique.",
    },
    {
      id: "m58",
      niveau: 3,
      notions: ["sens-large", "modes-trad"],
      type: "vraifaux",
      affirmation: "Selon Gardies, une modalité peut être un foncteur à plusieurs arguments, pourvu qu'un au moins soit propositionnel.",
      juste: true,
      pourquoi: "Un foncteur propositionnel forme une phrase à partir d'une ou de plusieurs phrases : « il est obligatoire, selon l'autorité *x*, que $p$ » a deux arguments, dont $p$ seul est propositionnel, et c'est une modalité au sens large.",
    },
    {
      id: "m59",
      niveau: 3,
      notions: ["sens-large"],
      type: "vraifaux",
      affirmation: "Dans une logique intensionnelle, la valeur d'une phrase composée se calcule toujours à partir des valeurs de ses parties.",
      juste: false,
      pourquoi: "C'est la définition d'une logique extensionnelle. En logique intensionnelle, la valeur de « il croit qu'il pleut » ne se déduit pas de celle de « il pleut » : il faut regarder d'autres situations possibles.",
    },
    {
      id: "m60",
      niveau: 3,
      notions: ["sens-large"],
      type: "vraifaux",
      affirmation: "Dans une logique extensionnelle, un modèle décrit un seul état du monde.",
      juste: true,
      pourquoi: "La valeur de chaque expression y est entièrement fixée par le modèle. Un modèle de Kripke, lui, assemble de nombreux états : un par monde.",
    },
    {
      id: "m66",
      niveau: 3,
      notions: ["attitudes", "sens-large"],
      type: "vraifaux",
      affirmation: "La valeur de vérité de « Paul croit qu'il pleut » se calcule à partir de celle de « il pleut ».",
      juste: false,
      pourquoi: "Faux : Paul peut croire qu'il pleut alors qu'il fait beau, et ne pas le croire alors qu'il pleut. Comme $□$, « croire que » n'a pas de table de vérité : il faut regarder les situations compatibles avec ce que Paul croit.",
    },
    {
      id: "m68",
      niveau: 3,
      notions: ["hypothese", "portee"],
      type: "qcm",
      question: "« Supposons que le train ait du retard ; alors nous manquerons la correspondance. » Que fait la personne qui parle ?",
      options: [
        { t: "Elle pose une hypothèse et en tire une conséquence, sans affirmer que le train a du retard.", juste: true, pourquoi: "« Supposons » introduit une hypothèse : on l'admet pour voir ce qui en suit, et on peut la retirer ensuite." },
        { t: "Elle affirme que le train a du retard.", pourquoi: "Une hypothèse n'est pas une affirmation : le retard est seulement supposé." },
        { t: "Elle affirme qu'il est nécessaire que le train ait du retard.", pourquoi: "Aucune nécessité n'est affirmée, ni même le retard lui-même." },
        { t: "Elle affirme qu'ils manqueront la correspondance.", pourquoi: "Elle ne le dit que sous l'hypothèse du retard : la conclusion dépend de la supposition." },
      ],
    },
    {
      id: "m72",
      niveau: 3,
      notions: ["categories"],
      type: "qcm",
      question: "Dans le classement des linguistes, où se range la modalité quantificationnelle (« une araignée, ça peut être venimeux ») ?",
      options: [
        { t: "Parmi les modalités radicales, dans la branche dynamique.", juste: true, pourquoi: "Elle dit ce que les choses peuvent être, comme les modalités de capacité et de circonstance : c'est une radicale de la branche dynamique." },
        { t: "Parmi les modalités de phrase, avec l'épistémique.", pourquoi: "Les modalités de phrase portent sur ce qu'on sait de toute la proposition ; « ça peut être venimeux » ne parle du savoir de personne." },
        { t: "Parmi les prioritaires, avec la déontique.", pourquoi: "Les prioritaires disent ce qu'exigent une règle, un désir ou un but ; aucune exigence ici." },
        { t: "Hors du classement, avec l'aléthique.", pourquoi: "L'aléthique et l'ontique restent hors du classement des linguistes ; la quantificationnelle y figure, parmi les radicales." },
      ],
    },
    {
      id: "m27",
      niveau: 4,
      notions: ["dicto-re"],
      type: "qcm",
      question: "« Le nombre des planètes est nécessairement supérieur à 7. » De quelle lecture dit-on qu'elle est vraie ?",
      options: [
        { t: "De re : le nombre qui est en fait celui des planètes (huit) est nécessairement supérieur à 7.", juste: true, pourquoi: "Un nombre précis est ou n'est pas supérieur à 7 de toute nécessité : pour huit, c'est le cas." },
        { t: "De dicto : dans toute situation, le système solaire a plus de sept planètes.", pourquoi: "Faux : il aurait pu en avoir moins. Le nombre de planètes est contingent." },
        { t: "Les deux lectures sont vraies.", pourquoi: "Seule la lecture de re l'est ; la lecture de dicto porte sur une description qui peut varier." },
        { t: "Aucune des deux.", pourquoi: "La lecture de re est vraie : huit est nécessairement supérieur à 7." },
      ],
    },
    {
      id: "m28",
      niveau: 4,
      notions: ["dicto-re", "portee"],
      type: "vraifaux",
      affirmation: "« Un homme debout peut être assis » est vraie au sens composé (on peut être debout et assis à la fois), et fausse au sens divisé.",
      juste: false,
      pourquoi: "C'est l'inverse. Au sens composé, il faudrait que $◇(p ∧ q)$ : être debout et assis en même temps, ce qui est impossible. Au sens divisé, l'homme qui est debout peut s'asseoir : $p ∧ ◇q$, ce qui est vrai.",
    },
    {
      id: "m29",
      niveau: 4,
      notions: ["portee", "dicto-re"],
      type: "valide-modal",
      formule: "□(p → q) → (p → □q)",
      systeme: "S5",
      consigne: "Aristote ne confond pas la nécessité de la conséquence ($□(p → q)$) et celle du conséquent ($p → □q$). La première entraîne-t-elle la seconde dans S5 ? Sinon, construis un contre-modèle.",
    },
    {
      id: "m30",
      niveau: 4,
      notions: ["portee", "dicto-re"],
      type: "valide-modal",
      formule: "(p → □q) → □(p → q)",
      systeme: "S5",
      consigne: "Et la réciproque : $p → □q$ entraîne-t-elle $□(p → q)$ dans S5 ? Sinon, construis un contre-modèle.",
    },
    {
      id: "m31",
      niveau: 4,
      notions: ["portee", "statuts"],
      type: "valide-modal",
      formule: "□(p ∨ ¬p) → (□p ∨ □¬p)",
      systeme: "S5",
      consigne: "Il est nécessaire que $p$ ou non-$p$ (la bataille navale a lieu demain ou n'a pas lieu). En découle-t-il que $p$ est nécessaire ou que sa négation l'est ? Dans S5, la formule est-elle valide ?",
    },
    {
      id: "m32",
      niveau: 4,
      notions: ["hexagone", "dualite"],
      type: "valide-modal",
      formule: "¬(□p ∨ □¬p) ↔ (◇p ∧ ◇¬p)",
      systeme: "K",
      consigne: "Le sommet U de l'hexagone (« déterminé ») et le sommet Y (« contingent ») sont contradictoires. Cette équivalence est-elle valide dans K ?",
    },
    {
      id: "m40",
      niveau: 4,
      notions: ["bilateral", "statuts", "dicto-re"],
      type: "formaliser",
      phrase: "Paul est célibataire, mais il aurait pu ne pas l'être.",
      dictionnaire: { p: "Paul est célibataire." },
      attendue: "p ∧ ◇¬p",
      l: "modale",
    },
    {
      id: "m61",
      niveau: 4,
      notions: ["termes-premiers"],
      type: "vraifaux",
      affirmation: "Avec pour seuls termes premiers A ($□p$) et O ($◇¬p$), on définit les quatre autres termes de l'hexagone.",
      juste: false,
      pourquoi: "A et O sont contradictoires : O est $¬□p$, non-A. Ils n'apportent qu'une seule information et ne permettent pas de définir E, I, U ou Y, qui parlent de $□¬p$, un énoncé que A et O ne contiennent pas.",
    },
    {
      id: "m62",
      niveau: 4,
      notions: ["termes-premiers"],
      type: "nombre",
      question: "Parmi les quinze relations entre deux des six termes de l'hexagone (A, E, I, O, U, Y), combien sont des tautologies, valides dans K sans l'axiome $□p → ◇p$ ?",
      reponse: 11,
      pourquoi: "Onze : A et O, E et I, U et Y contradictoires ; A→U ; E→U ; A et Y contraires ; E et Y contraires ; Y→I ; Y→O ; I et U subcontraires ; O et U subcontraires. Les quatre autres (A et E contraires, A→I, E→O, I et O subcontraires) exigent D.",
    },
    {
      id: "m63",
      niveau: 4,
      notions: ["termes-premiers"],
      type: "valide-modal",
      formule: "¬(□p ∧ □¬p)",
      systeme: "K",
      consigne: "A et E sont contraires dans l'hexagone. Cette formule est-elle valide dans K ? Sinon, construis le contre-modèle : il montre pourquoi la relation exige $□p → ◇p$.",
    },
    {
      id: "m33",
      niveau: 5,
      notions: ["niveaux", "statuts"],
      type: "construire-kripke",
      vraies: ["p", "◇¬p"],
      fausses: [],
      systeme: "S5",
      consigne: "Construis un modèle à relation d'équivalence et un monde où $p$ est vraie et contingente (une vérité qui aurait pu être fausse).",
    },
    {
      id: "m34",
      niveau: 5,
      notions: ["carre", "hexagone"],
      type: "construire-kripke",
      vraies: ["□p ∨ □¬p"],
      fausses: ["□p"],
      systeme: "S5",
      consigne: "Construis un modèle à relation d'équivalence et un monde où $p$ est déterminée (sommet U) sans être nécessaire : elle est donc impossible.",
    },
    {
      id: "m35",
      niveau: 5,
      notions: ["bilateral", "statuts"],
      type: "valide-modal",
      formule: "□p ∨ □¬p ∨ (◇p ∧ ◇¬p)",
      systeme: "K",
      consigne: "La tripartition nécessaire, impossible, contingent est-elle exhaustive dans K, sans supposer que $□p → ◇p$ ? Cette formule est-elle valide dans K ? (Ses exclusions, elles, demandent D : voir l'exercice sur $□p$ et $□¬p$ vrais ensemble.)",
    },
    {
      id: "m36",
      niveau: 5,
      notions: ["niveaux", "sortes"],
      type: "cadre",
      modele: quatre,
      consigne: "Dans ce modèle, les quatre situations se voient toutes, comme dans la lecture traditionnelle de la nécessité logique. Quelles propriétés a la relation ? Ces propriétés (réflexive : chaque monde se voit ; symétrique ; transitive ; sérielle : chaque monde en voit un…) sont définies au chapitre « La sémantique de Kripke ».",
    },
    {
      id: "m37",
      niveau: 5,
      notions: ["sortes", "carre"],
      type: "cadre",
      modele: ideal,
      consigne: "Dans ce modèle déontique, w1 voit w2 et w3. Quelles propriétés a la relation ? En particulier, un monde sans successeur existe-t-il (rappel : il casse le carré) ? Les propriétés sont définies au chapitre « La sémantique de Kripke ».",
    },
  ],
};
