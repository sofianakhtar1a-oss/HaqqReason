import type { Chapitre, LignePreuve } from "../types";

/* Les preuves du cours, réutilisées comme solutions d'exercices. */

const axiomeK: LignePreuve[] = [
  ["□(p → q)", 1, "hyp"],
  ["□p", 2, "hyp"],
  ["⊤", 3, "strict"],
  ["p → q", 3, "necE", 1],
  ["p", 3, "necE", 2],
  ["q", 3, "impE", 4, 5],
  ["□q", 2, "necI", { de: 3, a: 6 }],
  ["□p → □q", 1, "impI", { de: 2, a: 7 }],
  ["□(p → q) → (□p → □q)", 0, "impI", { de: 1, a: 8 }],
];

const ouEtDistribue: LignePreuve[] = [
  ["□(p ∧ q)", 1, "hyp"],
  ["⊤", 2, "strict"],
  ["p ∧ q", 2, "necE", 1],
  ["p", 2, "etE", 3],
  ["□p", 1, "necI", { de: 2, a: 4 }],
  ["⊤", 2, "strict"],
  ["p ∧ q", 2, "necE", 1],
  ["q", 2, "etE", 7],
  ["□q", 1, "necI", { de: 6, a: 8 }],
  ["□p ∧ □q", 1, "etI", 5, 9],
  ["□p ∧ □q", 1, "hyp"],
  ["□p", 1, "etE", 11],
  ["□q", 1, "etE", 11],
  ["⊤", 2, "strict"],
  ["p", 2, "necE", 12],
  ["q", 2, "necE", 13],
  ["p ∧ q", 2, "etI", 15, 16],
  ["□(p ∧ q)", 1, "necI", { de: 14, a: 17 }],
  ["□(p ∧ q) ↔ □p ∧ □q", 0, "eqI", { de: 1, a: 10 }, { de: 11, a: 18 }],
];

const possibleK: LignePreuve[] = [
  ["□(p → q)", 0, "hyp"],
  ["◇p", 0, "hyp"],
  ["¬□¬p", 0, "posE", 2],
  ["□¬q", 1, "hyp"],
  ["⊤", 2, "strict"],
  ["p → q", 2, "necE", 1],
  ["¬q", 2, "necE", 4],
  ["p", 3, "hyp"],
  ["q", 3, "impE", 6, 8],
  ["⊥", 3, "nonE", 9, 7],
  ["¬p", 2, "nonI", { de: 8, a: 10 }],
  ["□¬p", 1, "necI", { de: 5, a: 11 }],
  ["⊥", 1, "nonE", 12, 3],
  ["¬□¬q", 0, "nonI", { de: 4, a: 13 }],
  ["◇q", 0, "posI", 14],
];

const s4Quatre: LignePreuve[] = [
  ["□p", 1, "hyp"],
  ["⊤", 2, "strict"],
  ["□p", 2, "necR", 1],
  ["⊤", 3, "strict"],
  ["p", 3, "necE", 3],
  ["□p", 2, "necI", { de: 4, a: 5 }],
  ["□□p", 1, "necI", { de: 2, a: 6 }],
  ["□p → □□p", 0, "impI", { de: 1, a: 7 }],
];

const s5Brouwer: LignePreuve[] = [
  ["p", 1, "hyp"],
  ["□¬p", 2, "hyp"],
  ["¬p", 2, "necT", 2],
  ["⊥", 2, "nonE", 1, 3],
  ["¬□¬p", 1, "nonI", { de: 2, a: 4 }],
  ["◇p", 1, "posI", 5],
  ["⊤", 2, "strict"],
  ["◇p", 2, "necR", 6],
  ["□◇p", 1, "necI", { de: 7, a: 8 }],
  ["p → □◇p", 0, "impI", { de: 1, a: 9 }],
];

/** La forme duale de l'axiome 5, ◇□p → □p : la seule des huit implications des réductions de S5 qui manquait. */
const s5Dual: LignePreuve[] = [
  ["◇□p", 1, "hyp"],
  ["¬□¬□p", 1, "posE", 1],
  ["⊤", 2, "strict"],
  ["¬□¬□p", 2, "necR", 2],
  ["¬p", 3, "hyp"],
  ["□p", 4, "hyp"],
  ["p", 4, "necT", 6],
  ["⊥", 4, "nonE", 7, 5],
  ["¬□p", 3, "nonI", { de: 6, a: 8 }],
  ["⊤", 4, "strict"],
  ["¬□p", 4, "necR", 9],
  ["□¬□p", 3, "necI", { de: 10, a: 11 }],
  ["⊥", 3, "nonE", 12, 4],
  ["p", 2, "raa", { de: 5, a: 13 }],
  ["□p", 1, "necI", { de: 3, a: 14 }],
  ["◇□p → □p", 0, "impI", { de: 1, a: 15 }],
];

export const deduction: Chapitre = {
  id: "deduction",
  titre: "La déduction naturelle modale",
  resume: "Sous-preuves strictes : □E, □I, T, S4, S5 ; le possible par dualité ; correction et complétude.",
  notions: [
    { id: "boite", nom: "Ouvrir une sous-preuve stricte (boîte)" },
    { id: "nec-e", nom: "□E : importer une nécessité dans une boîte" },
    { id: "nec-i", nom: "□I : fermer une boîte par un □" },
    { id: "preuves-k", nom: "Preuves dans K" },
    { id: "nec-theoreme", nom: "La nécessitation : seuls les théorèmes passent" },
    { id: "hyp-boite", nom: "Hypothèses ordinaires à l'intérieur d'une boîte" },
    { id: "regle-t", nom: "T : □T, de □φ tirer φ" },
    { id: "regle-4", nom: "S4 : réitérer □φ (R□)" },
    { id: "regle-5", nom: "S5 : réitérer ◇φ, ¬□φ, ¬◇φ" },
    { id: "dualite-dn", nom: "Le possible par dualité (◇I, ◇E)" },
    { id: "correction-dn", nom: "Correction de la déduction naturelle modale" },
    { id: "completude-dn", nom: "Complétude et lien avec l'axiomatique" },
    { id: "histoire-dn", nom: "Origines : Fitch, Prawitz, Garson" },
    { id: "noms-regles", nom: "Les noms des règles selon les cours : Def◇, MC, RT, R4, R5, boîte avec □" },
    { id: "s5-r5", nom: "S5 = T + R5 : R4 devient superflue" },
    { id: "reductions-s5", nom: "Les quatre réductions de S5 ($◇◇p$, $□□p$, $◇□p$, $□◇p$) en déduction naturelle" },
  ],
  sections: [
    {
      id: "boites",
      titre: "Raisonner dans les mondes : les boîtes strictes",
      blocs: [
        {
          b: "p",
          t: "Les arbres cherchent un contre-modèle ; la **déduction naturelle** construit une preuve que l'on peut lire du début à la fin, avec ses hypothèses et ses sous-preuves. Elle garde toutes les règles de la déduction naturelle propositionnelle (voir le chapitre « La déduction naturelle » de la logique propositionnelle) et ajoute de quoi manier $□$ et $◇$.",
        },
        {
          b: "p",
          t: "Une preuve modale ressemble à un raisonnement sur un monde **quelconque** accessible. Pour montrer que $q$ est nécessaire, on se place dans un monde accessible dont on ne sait rien, et l'on montre que $q$ y est vraie. Ce monde n'a aucune hypothèse propre : on n'y apporte que ce que la nécessité du monde de départ lui transmet.",
        },
        {
          b: "def",
          titre: "sous-preuve stricte (boîte)",
          t: [
            "Une **sous-preuve stricte**, ou **boîte**, est une sous-preuve **sans hypothèse** : elle représente un monde accessible quelconque. Dans ce cours, elle s'ouvre par une ligne dont la formule est $⊤$ et dont la règle est « boîte » (le marqueur $⊤$ ne dit rien, sinon que la boîte commence).",
            "Une ligne extérieure à la boîte est **inaccessible** de l'intérieur : on ne peut ni la citer ni la réitérer. La seule porte d'entrée est la règle □E ci-dessous.",
          ],
        },
        {
          b: "rem",
          titre: "variantes d'écriture de la sous-preuve stricte",
          t: "Chez Fitch (1952) et dans plusieurs manuels, la sous-preuve stricte s'ouvre par une ligne qui ne contient que le symbole $□$ (on lit « □ AS », pour « □ supposé »). Ici, la ligne d'ouverture porte $⊤$ et la règle « boîte ». C'est la même chose : une sous-preuve sans hypothèse, qui représente un monde accessible quelconque. Ce qu'on y prouve vaut dans toute possibilité alternative, y compris celles où les hypothèses en vigueur sont fausses ; aucune ligne extérieure n'y est citable, sauf par les règles modales.",
        },
        {
          b: "cartes",
          items: [
            { titre: "□E : importation", t: "Dans une boîte, d'une ligne « $□φ$ » du contexte immédiatement extérieur, on tire « $φ$ ». La nécessité hors de la boîte devient une vérité dans la boîte." },
            { titre: "□I : nécessitation", t: "D'une boîte qui finit par $ψ$, on tire « $□ψ$ » à l'extérieur. La boîte n'a aucune hypothèse : $ψ$ vaut donc dans tout monde accessible." },
            { titre: "Une boîte à la fois", t: "□E ne franchit qu'**une** boîte. Pour atteindre $p$ depuis $□□p$, on enchaîne deux □E, un par boîte ; pour l'atteindre depuis $□p$ à travers deux boîtes, il faut recopier $□p$ dans la boîte du milieu, ce que permet la règle R□ de S4 (voir plus loin)." },
          ],
        },
        {
          b: "p",
          t: "Voici l'axiome $K$ lui-même. Dans K, avec les seules règles de boîte, on démontre $□(p → q) → (□p → □q)$. Lis les profondeurs : la boîte (ligne 3) se trouve dans deux hypothèses ordinaires, que $□E$ franchit (lignes 4 et 5).",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "□(p → q) → (□p → □q)",
          modal: "K",
          lignes: axiomeK,
          legende: "L'axiome $K$ dans K. Les deux hypothèses sont à l'extérieur de la boîte (lignes 1 et 2) ; $□E$ en tire $p → q$ et $p$ à l'intérieur (4 et 5) ; le modus ponens donne $q$ ; $□I$ ferme la boîte en $□q$.",
        },
        {
          b: "piege",
          titre: "une hypothèse n'entre pas dans une boîte",
          t: "Dans K, seule une formule de la forme $□φ$ entre dans une boîte, et elle entre **sans** son $□$ (T, S4 et S5 ajoutent des règles, plus loin). Une hypothèse $p → q$ de la preuve ne passe pas : le monde accessible n'a aucune raison de la satisfaire. C'est pourquoi la preuve de $□p → □q$ à partir de la prémisse $p → q$ échoue (et la conséquence locale est invalide ; voir les exercices).",
        },
        {
          b: "histoire",
          titre: "d'où viennent les boîtes",
          t: [
            "**Frederic Fitch** présente dans *Symbolic Logic* (1952) une déduction naturelle dont les sous-preuves sont en retrait, et y introduit des sous-preuves « strictes » pour la logique modale : on n'y réitère que les nécessités, ce qui correspond à la logique S4 de Lewis. C'est de lui que vient la présentation par lignes et retraits que ce cours emploie pour toutes les logiques.",
            "**Dag Prawitz** donne en 1965 (*Natural Deduction: A Proof-Theoretical Study*) une déduction naturelle à la Gentzen pour S4 et S5, sans boîtes : □I y est restreinte par la forme des hypothèses restantes (pour S4, toutes doivent être de la forme $□ψ$).",
            "**James Garson** (*Modal Logic for Philosophers*, 2006 ; seconde édition, 2013) systématise les boîtes pour K, T, D, B, S4, S5, avec une règle de réitération différente par système. Ce chapitre suit cette organisation, avec des boîtes ouvertes par $⊤$. Les méthodes à étiquettes (Simpson, 1994 ; Viganò, 2000) forment une troisième famille, où chaque formule porte son monde, comme dans les arbres du chapitre « Les arbres modaux ».",
          ],
        },
      ],
    },
    {
      id: "k",
      titre: "Premières preuves dans K",
      blocs: [
        {
          b: "p",
          t: "Voici une preuve dont les prémisses sont des nécessités. Elles sont au niveau 0 ; la boîte les importe ; on reconstitue le raisonnement dans la boîte, puis on ferme.",
        },
        {
          b: "preuve",
          premisses: ["□p", "□(p → q)"],
          conclusion: "□q",
          modal: "K",
          lignes: [
            ["□p", 0, "hyp"],
            ["□(p → q)", 0, "hyp"],
            ["⊤", 1, "strict"],
            ["p", 1, "necE", 1],
            ["p → q", 1, "necE", 2],
            ["q", 1, "impE", 5, 4],
            ["□q", 0, "necI", { de: 3, a: 6 }],
          ],
          legende: "De $□p$ et $□(p → q)$ on tire $□q$ : la nécessité est close par modus ponens.",
        },
        {
          b: "p",
          t: "La preuve suivante établit la distribution de $□$ sur $∧$ : $□(p ∧ q) ↔ □p ∧ □q$. Elle emploie trois boîtes, une par chaque $□$ à produire, et une preuve de biconditionnel avec deux sous-preuves ordinaires.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "□(p ∧ q) ↔ □p ∧ □q",
          modal: "K",
          lignes: ouEtDistribue,
          legende: "$□$ distribue sur $∧$. Premier sens (lignes 1 à 10) : deux boîtes, une pour $p$, une pour $q$. Second sens (11 à 18) : une boîte importe $p$ et $q$ et les réunit.",
        },
        {
          b: "p",
          t: "La **règle de nécessitation** de l'axiomatique (chapitre « Le système K ») devient ici une conséquence naturelle des boîtes : une boîte n'a pas d'hypothèse, donc tout ce qu'on y prouve sans rien importer est vrai partout.",
        },
        {
          b: "thm",
          nom: "nécessitation",
          t: "Si $φ$ est dérivable sans prémisse (au niveau 0, sans hypothèse restante), alors $□φ$ l'est aussi.",
          preuve: "On recopie la preuve de $φ$ à l'intérieur d'une boîte (une profondeur de plus, sous un marqueur $⊤$). Elle n'a cité aucune ligne extérieure, donc chaque règle reste applicable. La dernière ligne est $φ$, et □I donne $□φ$.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "□(p ∨ ¬p)",
          modal: "K",
          lignes: [
            ["⊤", 1, "strict"],
            ["p ∨ ¬p", 1, "te"],
            ["□(p ∨ ¬p)", 0, "necI", { de: 1, a: 2 }],
          ],
          legende: "Le tiers exclu est un théorème, donc nécessaire. La boîte ne contient aucune importation.",
        },
        {
          b: "p",
          t: "La thèse $□⊤$, qui dit que la vérité triviale est nécessaire, est la plus courte preuve possible : une boîte réduite à son marqueur.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "□⊤",
          modal: "K",
          lignes: [
            ["⊤", 1, "strict"],
            ["□⊤", 0, "necI", { de: 1, a: 1 }],
          ],
          legende: "La boîte vide : $⊤$ y est déjà.",
        },
        {
          b: "h",
          t: "Des hypothèses ordinaires à l'intérieur d'une boîte",
        },
        {
          b: "p",
          t: "Dans une boîte, toutes les règles ordinaires restent permises : on peut ouvrir une hypothèse pour prouver une implication, une négation, un raisonnement par cas. Seules les lignes de **l'extérieur** sont bloquées. Voici l'implication stricte transitive : $□(p → q) ∧ □(q → r) → □(p → r)$.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "□(p → q) ∧ □(q → r) → □(p → r)",
          modal: "K",
          lignes: [
            ["□(p → q) ∧ □(q → r)", 1, "hyp"],
            ["□(p → q)", 1, "etE", 1],
            ["□(q → r)", 1, "etE", 1],
            ["⊤", 2, "strict"],
            ["p → q", 2, "necE", 2],
            ["q → r", 2, "necE", 3],
            ["p", 3, "hyp"],
            ["q", 3, "impE", 5, 7],
            ["r", 3, "impE", 6, 8],
            ["p → r", 2, "impI", { de: 7, a: 9 }],
            ["□(p → r)", 1, "necI", { de: 4, a: 10 }],
            ["□(p → q) ∧ □(q → r) → □(p → r)", 0, "impI", { de: 1, a: 11 }],
          ],
          legende: "L'hypothèse $p$ (ligne 7) est ouverte **dans** la boîte : c'est une hypothèse de cette boîte, qui se ferme par →I avant de sortir (ligne 10).",
        },
        {
          b: "retenir",
          t: [
            "Une boîte stricte n'a pas d'hypothèse ; on l'ouvre par $⊤$, on l'alimente par □E, on la ferme par □I.",
            "□E importe $φ$ depuis la ligne $□φ$ de l'extérieur ; elle franchit une seule boîte à la fois.",
            "La nécessitation ne s'applique qu'aux **théorèmes** : une hypothèse ne devient pas nécessaire.",
            "Dans une boîte, les règles ordinaires et les hypothèses ordinaires sont permises.",
          ],
        },
      ],
    },
    {
      id: "possible",
      titre: "Le possible, par dualité",
      blocs: [
        {
          b: "p",
          t: "Il n'y a pas de boîte « existentielle » : le possible se traite par sa définition $◇φ ≡ ¬□¬φ$ (voir le chapitre « Le langage modal »). Deux règles de **dualité** passent de l'un à l'autre, au même niveau, sans toucher aux boîtes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "◇E (de ◇ vers □)", t: "De $◇φ$, on tire $¬□¬φ$. De $¬◇φ$, on tire $□¬φ$. De $◇¬φ$, on tire $¬□φ$." },
            { titre: "◇I (de □ vers ◇)", t: "De $¬□¬φ$, on tire $◇φ$. De $□¬φ$, on tire $¬◇φ$. De $¬□φ$, on tire $◇¬φ$." },
          ],
        },
        {
          b: "p",
          t: "Pour **prouver** $◇φ$, on prouve $¬□¬φ$ : on suppose $□¬φ$ et l'on en tire une contradiction. Pour **utiliser** $◇φ$, on la transforme en $¬□¬φ$ et on l'emploie comme une négation. Voici la forme possible de K : $□(p → q)$ et $◇p$ donnent $◇q$.",
        },
        {
          b: "preuve",
          premisses: ["□(p → q)", "◇p"],
          conclusion: "◇q",
          modal: "K",
          lignes: possibleK,
          legende: "Pour prouver $◇q$, on suppose $□¬q$ (ligne 4). Dans la boîte, $p → q$ et $¬q$ donnent $¬p$ ; □I donne $□¬p$, qui contredit $¬□¬p$ (ligne 3, tirée de $◇p$).",
        },
        {
          b: "p",
          t: "Un autre exemple, classique : si $p$ est nécessaire et $q$ possible, alors $p ∧ q$ est possible. La preuve suit le même plan.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "□p ∧ ◇q → ◇(p ∧ q)",
          modal: "K",
          lignes: [
            ["□p ∧ ◇q", 1, "hyp"],
            ["□p", 1, "etE", 1],
            ["◇q", 1, "etE", 1],
            ["¬□¬q", 1, "posE", 3],
            ["□¬(p ∧ q)", 2, "hyp"],
            ["⊤", 3, "strict"],
            ["p", 3, "necE", 2],
            ["¬(p ∧ q)", 3, "necE", 5],
            ["q", 4, "hyp"],
            ["p ∧ q", 4, "etI", 7, 9],
            ["⊥", 4, "nonE", 10, 8],
            ["¬q", 3, "nonI", { de: 9, a: 11 }],
            ["□¬q", 2, "necI", { de: 6, a: 12 }],
            ["⊥", 2, "nonE", 13, 4],
            ["¬□¬(p ∧ q)", 1, "nonI", { de: 5, a: 14 }],
            ["◇(p ∧ q)", 1, "posI", 15],
            ["□p ∧ ◇q → ◇(p ∧ q)", 0, "impI", { de: 1, a: 16 }],
          ],
          legende: "On suppose $□¬(p ∧ q)$ (ligne 5), et l'on importe $p$ et $¬(p ∧ q)$ dans une boîte ; l'hypothèse $q$ de la ligne 9 produit une contradiction, d'où $¬q$, puis $□¬q$, qui contredit $◇q$.",
        },
        {
          b: "piege",
          t: "Ne confonds pas $¬□¬φ$ et $¬□φ$. De $◇φ$, la règle ◇E donne $¬□¬φ$ (le $¬$ est devant $φ$ aussi). La forme $¬□φ$ est la dualité de $◇¬φ$ : c'est une autre formule.",
        },
      ],
    },
    {
      id: "systemes",
      titre: "Les systèmes T, S4 et S5",
      blocs: [
        {
          b: "p",
          t: "En K, la boîte est le seul lien entre les mondes. Les systèmes plus forts ajoutent des règles qui traduisent les propriétés de la relation d'accessibilité (voir « Axiomes et propriétés des cadres »). Dans les exercices, le système est précisé par un paramètre : K par défaut, T, S4 ou S5, chacun incluant les règles du précédent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T : □T", t: "De $□φ$, tirer $φ$ **au même niveau**, sans boîte. C'est la réflexivité : le monde actuel est accessible. Refusée en K." },
            { titre: "S4 : R□ pour □φ", t: "Dans une boîte, recopier $□φ$ telle quelle depuis la ligne extérieure. C'est la transitivité (axiome 4) : ce qui est nécessaire à l'extérieur l'est aussi dans le monde accessible. Permise en S4 et S5." },
            { titre: "S5 : R□ pour ◇φ, ¬□φ, ¬◇φ", t: "Dans une boîte, recopier aussi $◇φ$, $¬□φ$ et $¬◇φ$. C'est l'euclidianité (axiome 5) : le monde accessible voit les mêmes mondes que le monde de départ. Permise en S5 seulement." },
          ],
        },
        {
          b: "p",
          t: "Voici d'abord T, avec $p → ◇p$. On suppose $□¬p$ ; □T donne $¬p$, qui contredit $p$.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "p → ◇p",
          modal: "T",
          lignes: [
            ["p", 1, "hyp"],
            ["□¬p", 2, "hyp"],
            ["¬p", 2, "necT", 2],
            ["⊥", 2, "nonE", 1, 3],
            ["¬□¬p", 1, "nonI", { de: 2, a: 4 }],
            ["◇p", 1, "posI", 5],
            ["p → ◇p", 0, "impI", { de: 1, a: 6 }],
          ],
          legende: "Dans T : ce qui est vrai est possible. La règle □T est employée à la ligne 3 ; elle n'est pas disponible dans K.",
        },
        {
          b: "p",
          t: "Pour S4, l'axiome 4 : $□p → □□p$. Il faut deux boîtes imbriquées. La première boîte reçoit $□p$ par R□ ; c'est ce qui permet à la seconde, avec □E, d'obtenir $p$.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "□p → □□p",
          modal: "S4",
          lignes: s4Quatre,
          legende: "L'axiome 4 dans S4. Sans R□ (ligne 3), on ne pourrait pas atteindre $p$ depuis la seconde boîte : □E ne franchit qu'une boîte à la fois.",
        },
        {
          b: "p",
          t: "Un résultat de S4 plus long : $◇◇p → ◇p$, où le possible du possible est possible. On suppose $□¬p$ ; R□ le porte dans une boîte où il donne $¬◇p$, d'où $□¬◇p$, qui contredit $¬□¬◇p$ (de $◇◇p$).",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "◇◇p → ◇p",
          modal: "S4",
          lignes: [
            ["◇◇p", 1, "hyp"],
            ["¬□¬◇p", 1, "posE", 1],
            ["□¬p", 2, "hyp"],
            ["⊤", 3, "strict"],
            ["□¬p", 3, "necR", 3],
            ["¬◇p", 3, "posI", 5],
            ["□¬◇p", 2, "necI", { de: 4, a: 6 }],
            ["⊥", 2, "nonE", 7, 2],
            ["¬□¬p", 1, "nonI", { de: 3, a: 8 }],
            ["◇p", 1, "posI", 9],
            ["◇◇p → ◇p", 0, "impI", { de: 1, a: 10 }],
          ],
          legende: "Dans S4 : $◇◇p → ◇p$. La ligne 5 emploie R□ pour une formule $□¬p$ ; la ligne 6 est une dualité.",
        },
        {
          b: "p",
          t: "Pour S5, l'axiome de Brouwer $p → □◇p$. On commence dans le monde actuel par établir $◇p$ (grâce à □T), et la règle R□, étendue à $◇p$, la porte dans la boîte.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "p → □◇p",
          modal: "S5",
          lignes: s5Brouwer,
          legende: "Dans S5 : $p → □◇p$. La ligne 8 réitère $◇p$ dans la boîte ; en S4 ce n'est pas permis.",
        },
        {
          b: "piege",
          titre: "□E retire le □, R□ le garde",
          t: "Dans une boîte, □E transforme $□φ$ en $φ$ ; R□ recopie $□φ$ **avec** son $□$ (c'est ce qui permet de passer deux boîtes). Ne mélange pas les deux : le moteur dit exactement laquelle des deux règles convient à la forme de la ligne.",
        },
        {
          b: "rem",
          titre: "ce que le moteur ne couvre pas",
          t: [
            "Le moteur de ce cours propose K, T, S4 et S5, chacun incluant les règles du précédent. Il ne couvre **pas** D, B, K4, K5 ni KD45, et il ne permet pas non plus d'en détacher une règle : □T est liée à T, R□ pour $□φ$ à S4 (qui suppose T) et R□ pour $◇φ$ à S5.",
            "Les règles manquantes existent pourtant. Pour D, il faudrait la règle « de $□φ$, tirer $◇φ$ » (la sérialité). Pour K4, la réitération R□ de $□φ$ **sans** □T. Pour K5, la réitération de $◇φ$ et de $¬□φ$ seulement (l'euclidianité ne donne pas la transitivité). Pour B, une règle qui traduit la symétrie, comme on en trouve chez Garson. Pour KD45, la réunion de celles de D, de K4 et de K5. Ce sont des correspondances avec les axiomes ; ce ne sont pas des règles du moteur.",
            "Pour ces systèmes, utilise les arbres (chapitre « Les arbres modaux »), qui les traitent tous.",
          ],
        },
        {
          b: "rem",
          titre: "les noms des règles selon les cours",
          t: [
            "Les règles de dualité de ce chapitre s'appellent, dans d'autres cours (dont *forall x : Calgary*), **Def◇** (« $◇A ↔ ¬□¬A$ », dans les deux sens) et **MC** (« conversion modale » : $¬□A ↔ ◇¬A$ et $¬◇A ↔ □¬A$). Elles n'ajoutent rien à K : elles se dérivent de la définition de $◇$.",
            "De même, □T du site s'appelle **RT** (règle de T) ; R□ pour $□φ$ s'appelle **R4** (recopier $□φ$ dans une sous-preuve stricte, système S4) et R□ pour $◇φ$ s'appelle **R5** (recopier $◇φ$ dans une sous-preuve stricte, système S5). Les noms diffèrent selon les cours, pas la règle. Précision : la règle R5 de ce cours-là recopie $¬□A$ (équivalent de $◇¬A$), alors que le site recopie $◇φ$, $¬□φ$ et $¬◇φ$ ; les deux sont équivalentes grâce à Def◇ et à MC.",
          ],
        },
        {
          b: "thm",
          nom: "S5 = T + R5",
          t: "Le système S5 s'obtient aussi en ajoutant R5 à T, sans R4 : tout ce que démontre R4 se démontre avec RT et R5. Par exemple $□p ⊢ □□p$ se prouve en n'important dans les boîtes que des formules de la forme $¬□φ$.",
          preuve: "Idée. De $□p$ on obtient $¬□¬□p$ : si $□¬□p$ était vraie, $¬□p$ le serait par RT, ce qui contredit $□p$. Pour montrer $□□p$, on ouvre une boîte, où l'on veut $□p$. On suppose $¬□p$ pour une preuve par l'absurde ; R5 importe $¬□¬□p$ dans la boîte, et importe aussi $¬□p$ dans une boîte imbriquée, d'où $□¬□p$, qui contredit $¬□¬□p$. Donc $□p$ dans la boîte, et $□□p$ au dehors.",
        },
        {
          b: "preuve",
          premisses: ["□p"],
          conclusion: "□□p",
          modal: "S5",
          lignes: [
            ["□p", 0, "hyp"],
            ["□¬□p", 1, "hyp"],
            ["¬□p", 1, "necT", 2],
            ["⊥", 1, "nonE", 1, 3],
            ["¬□¬□p", 0, "nonI", { de: 2, a: 4 }],
            ["⊤", 1, "strict"],
            ["¬□¬□p", 1, "necR", 5],
            ["¬□p", 2, "hyp"],
            ["⊤", 3, "strict"],
            ["¬□p", 3, "necR", 8],
            ["□¬□p", 2, "necI", { de: 9, a: 10 }],
            ["⊥", 2, "nonE", 11, 7],
            ["□p", 1, "raa", { de: 8, a: 12 }],
            ["□□p", 0, "necI", { de: 6, a: 13 }],
          ],
          legende: "$□p ⊢ □□p$ en S5. Les seules réitérations (lignes 7 et 10) portent sur des formules $¬□φ$ : la règle R4 n'est pas employée.",
        },
        {
          b: "p",
          t: "Un dernier exemple, plus fin, en S5 : $◇□p → p$. Il combine toutes les règles. On raisonne par l'absurde (RAA) en supposant $¬p$. On en tire $¬□p$ (par □T), que R□ porte dans une boîte (c'est permis en S5) ; la boîte donne $□¬□p$, qui contredit $¬□¬□p$ (tiré de $◇□p$).",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "◇□p → p",
          modal: "S5",
          lignes: [
            ["◇□p", 1, "hyp"],
            ["¬□¬□p", 1, "posE", 1],
            ["¬p", 2, "hyp"],
            ["□p", 3, "hyp"],
            ["p", 3, "necT", 4],
            ["⊥", 3, "nonE", 5, 3],
            ["¬□p", 2, "nonI", { de: 4, a: 6 }],
            ["⊤", 3, "strict"],
            ["¬□p", 3, "necR", 7],
            ["□¬□p", 2, "necI", { de: 8, a: 9 }],
            ["⊥", 2, "nonE", 10, 2],
            ["p", 1, "raa", { de: 3, a: 11 }],
            ["◇□p → p", 0, "impI", { de: 1, a: 12 }],
          ],
          legende: "Dans S5 : $◇□p → p$. La ligne 9 réitère $¬□p$ dans la boîte, ce qui n'est permis qu'en S5.",
        },
        {
          b: "h",
          t: "Les quatre réductions de S5",
        },
        {
          b: "p",
          t: "« Il est possible qu'il soit possible qu'il pleuve » ne dit rien de plus que « il est possible qu'il pleuve ». Dans S5, c'est une règle générale : une suite d'opérateurs modaux se réduit à son dernier. $◇◇p$, $□□p$, $◇□p$ et $□◇p$ équivalent respectivement à $◇p$, $□p$, $□p$ et $◇p$. Le théorème « réduction des modalités dans S5 » du chapitre « T, B, S4, S5 et les autres » les dérive des axiomes ; on les démontre ici en déduction naturelle. Chaque équivalence demande deux implications, soit huit preuves, presque toutes déjà faites dans ce chapitre ou dans ses exercices.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$◇◇p ↔ ◇p$", t: "De gauche à droite : S4 (preuve plus haut, R□ pour $□¬p$). De droite à gauche : T suffit, c'est $p → ◇p$ appliquée à la formule $◇p$." },
            { titre: "$□□p ↔ □p$", t: "De gauche à droite : T suffit (□E dans une boîte, puis □T). De droite à gauche : l'axiome 4, prouvé plus haut en S4 avec R□, ou en S5 avec □T et R□ pour $¬□φ$ seulement." },
            { titre: "$◇□p ↔ □p$", t: "De gauche à droite : S5 est indispensable (preuve ci-dessous). De droite à gauche : T suffit, c'est $p → ◇p$ appliquée à la formule $□p$." },
            { titre: "$□◇p ↔ ◇p$", t: "De gauche à droite : T suffit (□T sur la ligne $□◇p$). De droite à gauche : S5, R□ pour $◇p$ ; c'est l'axiome 5." },
          ],
        },
        {
          b: "p",
          t: "Reste $◇□p → □p$, la forme duale de l'axiome 5. Pour obtenir $□p$, on ouvre une boîte où l'on veut $p$, et l'on raisonne par l'absurde. Si $p$ était fausse dans ce monde, $□p$ y serait fausse ; R□ porte cette fausseté dans une boîte imbriquée, d'où $□¬□p$. Or $◇□p$, importée dans la boîte sous la forme $¬□¬□p$, dit le contraire.",
        },
        {
          b: "preuve",
          premisses: [],
          conclusion: "◇□p → □p",
          modal: "S5",
          lignes: s5Dual,
          legende: "Dans S5 : $◇□p → □p$. R□ sert deux fois : ligne 4, pour importer $¬□¬□p$ dans la boîte ; ligne 11, pour importer $¬□p$ dans une boîte imbriquée. Les lignes 6 à 9 tirent $¬□p$ de $¬p$ par □T.",
        },
        {
          b: "piege",
          titre: "n'efface pas un opérateur sans regarder le système",
          t: "Dans S4, $◇◇p ↔ ◇p$ et $□□p ↔ □p$ tiennent encore, mais $◇□p → □p$ et $◇p → □◇p$ échouent : leurs preuves emploient R□ pour $¬□φ$ ou $◇φ$, propre à S5. C'est ce qui sépare les quatorze modalités distinctes de S4 des six de S5 (chapitre « T, B, S4, S5 et les autres »). Ces quatre réductions sont aussi les règles de réécriture de la traduction de S5 vers SAT (chapitre « Correction, complétude, décidabilité »).",
        },
      ],
    },
    {
      id: "metatheorie",
      titre: "Correction, complétude et axiomatique",
      blocs: [
        {
          b: "p",
          t: "Une preuve vérifiée par le moteur est-elle une vraie preuve ? Et toute formule valide a-t-elle une preuve ? Ce sont les deux théorèmes de ce paragraphe. Les systèmes sont ceux du moteur : K, T, S4 et S5 (voir le chapitre « T, B, S4, S5 et les autres »).",
        },
        {
          b: "thm",
          nom: "correction",
          t: "Si $Γ ⊢ φ$ dans K (resp. T, S4, S5), alors $Γ ⊨ φ$ au sens local, dans la classe de cadres de ce système (resp. tous, réflexifs, réflexifs et transitifs, d'équivalence).",
          preuve: [
            "À chaque ligne, on associe son contexte : les prémisses et hypothèses ordinaires de chaque niveau, séparées par les boîtes. Pour un modèle M du système et un chemin de mondes w0 R w1 R … R wk (un monde par boîte ouverte), on dit que le chemin **satisfait** le contexte si les formules du niveau i sont vraies en wi pour tout i.",
            "Invariant : si le chemin satisfait le contexte d'une ligne, la formule de la ligne est vraie en wk. On le montre par récurrence sur les lignes. Les règles propositionnelles et les hypothèses ordinaires se traitent comme en déduction naturelle propositionnelle, au monde wk. □E : la ligne $□φ$ est vraie en w(k−1) (le chemin tronqué satisfait son contexte), et w(k−1) voit wk : $φ$ est vraie en wk. □I : la boîte, sans hypothèse, donne $ψ$ en wk pour tout wk accessible de w(k−1), donc $□ψ$ en w(k−1). □T : la relation est réflexive. R□ pour $□φ$ : $□φ$ vraie en w(k−1) donne $□φ$ en wk par transitivité. R□ pour $◇φ$ : si un monde u satisfait $φ$ et w(k−1) voit u, alors wk voit u par euclidianité, donc $◇φ$ est vraie en wk ; $¬□φ$ se traite de même, par dualité. ◇I et ◇E sont des équivalences sémantiques.",
            "La dernière ligne, au niveau 0, donne $φ$ vraie en w0 dès que les prémisses le sont : c'est $Γ ⊨ φ$.",
          ],
        },
        {
          b: "thm",
          nom: "complétude pour la validité",
          t: "Si $φ$ est valide dans la classe de cadres de K, T, S4 ou S5, alors $φ$ est dérivable sans prémisse dans le système correspondant.",
          preuve: [
            "Il suffit de montrer que la déduction naturelle démontre tout théorème du système axiomatique correspondant (voir « Le système K » et « T, B, S4, S5 et les autres »), puisque ce système est complet pour sa classe de cadres (voir « Correction, complétude, décidabilité »).",
            "Chaque axiome est dérivable : les axiomes propositionnels par les règles de base ; $K$ (preuve de ce chapitre) ; $T$ avec □T ; l'axiome 4 avec R□ (voir plus haut) ; l'axiome 5 en S5 par une boîte et R□ pour $◇φ$.",
            "Le modus ponens est →E. La nécessitation est le théorème de ce chapitre (la preuve recopiée dans une boîte).",
            "Une dérivation axiomatique se traduit donc ligne à ligne en une preuve de déduction naturelle.",
          ],
        },
        {
          b: "p",
          t: "Avec des prémisses en nombre fini, la complétude s'étend à la conséquence **locale** : $φ₁, …, φₙ ⊨ ψ$ revient à la validité de $χ → ψ$, où $χ$ est la conjonction des prémisses (théorème de la déduction pour la conséquence locale, voir le chapitre « La sémantique de Kripke »), qui se démontre sans prémisse ; →E ramène ensuite aux prémisses. La conséquence **globale** est hors de portée de ce moteur : il ne démontre pas $p ⊢ □p$, puisque les prémisses ne passent pas dans les boîtes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Axiome K", t: "Une boîte, □E pour chaque prémisse, un modus ponens, □I." },
            { titre: "Règle Nec", t: "La boîte sans hypothèse : tout théorème est nécessaire." },
            { titre: "Axiome T", t: "□T." },
            { titre: "Axiome 4", t: "R□ pour $□φ$." },
            { titre: "Axiome 5", t: "R□ pour $◇φ$, $¬□φ$, $¬◇φ$." },
            { titre: "Dualité $◇φ ↔ ¬□¬φ$", t: "◇I et ◇E." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Une preuve prouve ; elle ne réfute pas. Si tu ne trouves pas de preuve, construis l'arbre : il te dira si la formule est valide, et sinon te donnera un contre-modèle.",
            "Les systèmes sont emboîtés : toute preuve de K est une preuve de T, de S4 et de S5 ; toute preuve de T l'est de S4 et de S5 ; toute preuve de S4 l'est de S5.",
            "Dans S5, $◇◇p$, $□□p$, $◇□p$ et $□◇p$ se réduisent à leur dernier opérateur. Des huit implications, seules $◇□p → □p$ et $◇p → □◇p$ demandent les réitérations propres à S5.",
            "Pour les systèmes qui manquent à ce moteur, l'axiomatique et les arbres restent disponibles.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "d1", niveau: 1, notions: ["boite"], type: "vraifaux", affirmation: "Une boîte stricte s'ouvre par une hypothèse, comme une sous-preuve ordinaire.", juste: false, pourquoi: "Une boîte n'a pas d'hypothèse : on l'ouvre par le marqueur $⊤$. Ce qu'on y utilise vient de □E." },
    { id: "d2", niveau: 1, notions: ["nec-e", "boite"], type: "qcm", question: "Dans une boîte, que donne □E à partir de la ligne extérieure $□(p → q)$ ?", options: [
      { t: "$p → q$", juste: true, pourquoi: "□E retire le $□$." },
      { t: "$□(p → q)$", pourquoi: "Garder le $□$ est le rôle de R□, disponible en S4 et S5." },
      { t: "$p$", pourquoi: "Rien ne dit que $p$ est vraie." },
      { t: "$q$", pourquoi: "Il faudrait $p$ pour conclure $q$ par →E." },
    ] },
    { id: "d3", niveau: 1, notions: ["nec-i"], type: "qcm", question: "Une boîte finit par la ligne $q$. Que donne □I à l'extérieur ?", options: [
      { t: "$□q$", juste: true, pourquoi: "□I met un □ devant la dernière ligne de la boîte." },
      { t: "$q$", pourquoi: "La ligne est vraie dans la boîte, non à l'extérieur." },
      { t: "$◇q$", pourquoi: "Le possible n'est pas ce qu'établit une boîte." },
      { t: "$□(q → q)$", pourquoi: "□I porte sur la dernière ligne de la boîte, ici $q$." },
    ] },
    { id: "d41", niveau: 1, notions: ["dualite-dn"], type: "deduction", premisses: ["◇p"], conclusion: "¬□¬p", modal: "K", solution: [
      ["◇p", 0, "hyp"], ["¬□¬p", 0, "posE", 1],
    ] },
    { id: "d42", niveau: 1, notions: ["dualite-dn"], type: "deduction", premisses: ["□¬p"], conclusion: "¬◇p", modal: "K", solution: [
      ["□¬p", 0, "hyp"], ["¬◇p", 0, "posI", 1],
    ] },
    { id: "d4", niveau: 2, notions: ["preuves-k", "nec-e", "nec-i"], type: "deduction", premisses: ["□p", "□q"], conclusion: "□(p ∧ q)", modal: "K", solution: [
      ["□p", 0, "hyp"], ["□q", 0, "hyp"], ["⊤", 1, "strict"], ["p", 1, "necE", 1], ["q", 1, "necE", 2], ["p ∧ q", 1, "etI", 4, 5], ["□(p ∧ q)", 0, "necI", { de: 3, a: 6 }],
    ] },
    { id: "d5", niveau: 2, notions: ["preuves-k"], type: "deduction", premisses: ["□(p ∧ q)"], conclusion: "□p", modal: "K", solution: [
      ["□(p ∧ q)", 0, "hyp"], ["⊤", 1, "strict"], ["p ∧ q", 1, "necE", 1], ["p", 1, "etE", 3], ["□p", 0, "necI", { de: 2, a: 4 }],
    ] },
    { id: "d6", niveau: 2, notions: ["preuves-k", "hyp-boite"], type: "deduction", premisses: ["□p"], conclusion: "□(q → p)", modal: "K", solution: [
      ["□p", 0, "hyp"], ["⊤", 1, "strict"], ["p", 1, "necE", 1], ["q", 2, "hyp"], ["p", 2, "reit", 3], ["q → p", 1, "impI", { de: 4, a: 5 }], ["□(q → p)", 0, "necI", { de: 2, a: 6 }],
    ] },
    { id: "d7", niveau: 2, notions: ["preuves-k", "nec-e"], type: "deduction", premisses: ["□(p ∧ q)", "□(q → r)"], conclusion: "□r", modal: "K", solution: [
      ["□(p ∧ q)", 0, "hyp"], ["□(q → r)", 0, "hyp"], ["⊤", 1, "strict"], ["p ∧ q", 1, "necE", 1], ["q", 1, "etE", 4], ["q → r", 1, "necE", 2], ["r", 1, "impE", 6, 5], ["□r", 0, "necI", { de: 3, a: 7 }],
    ] },
    { id: "d8", niveau: 2, notions: ["nec-theoreme", "hyp-boite"], type: "deduction", premisses: [], conclusion: "□(p → (q → p))", modal: "K", solution: [
      ["⊤", 1, "strict"], ["p", 2, "hyp"], ["q", 3, "hyp"], ["p", 3, "reit", 2], ["q → p", 2, "impI", { de: 3, a: 4 }], ["p → (q → p)", 1, "impI", { de: 2, a: 5 }], ["□(p → (q → p))", 0, "necI", { de: 1, a: 6 }],
    ] },
    { id: "d29", niveau: 2, notions: ["regle-4", "nec-e"], type: "qcm", question: "Quelle règle recopie $□φ$ telle quelle dans une boîte ?", options: [
      { t: "R□, en S4 et S5.", juste: true, pourquoi: "R□ réitère $□φ$ avec son $□$ ; c'est l'axiome 4." },
      { t: "□E, dans tous les systèmes.", pourquoi: "□E retire le $□$." },
      { t: "□T, en T.", pourquoi: "□T agit au même niveau, hors des boîtes." },
      { t: "□I.", pourquoi: "□I ferme une boîte." },
    ] },
    { id: "d37", niveau: 2, notions: ["histoire-dn"], type: "qcm", question: "Qui introduit des sous-preuves strictes pour la logique modale dans *Symbolic Logic* (1952) ?", options: [
      { t: "Frederic Fitch.", juste: true, pourquoi: "Sa présentation par retraits est celle de ce cours." },
      { t: "Gerhard Gentzen.", pourquoi: "Gentzen a inventé la déduction naturelle et le calcul des séquents en 1934, pour la logique classique et intuitionniste." },
      { t: "Saul Kripke.", pourquoi: "Kripke est l'auteur de la sémantique des mondes possibles." },
      { t: "Dag Prawitz.", pourquoi: "Prawitz donne une déduction naturelle pour S4 et S5 en 1965, après Fitch." },
    ] },
    { id: "d39", niveau: 2, notions: ["boite", "hyp-boite"], type: "vraifaux", affirmation: "Dans une boîte stricte, on peut ouvrir une hypothèse ordinaire pour prouver une implication.", juste: true, pourquoi: "Seules les lignes extérieures sont bloquées : les règles ordinaires et leurs hypothèses sont permises à l'intérieur." },
    { id: "d43", niveau: 2, notions: ["regle-t", "dualite-dn"], type: "deduction", premisses: [], conclusion: "□(p → q) → (p → ◇q)", modal: "T", solution: [
      ["□(p → q)", 1, "hyp"], ["p", 2, "hyp"], ["p → q", 2, "necT", 1], ["q", 2, "impE", 3, 2], ["□¬q", 3, "hyp"], ["¬q", 3, "necT", 5], ["⊥", 3, "nonE", 4, 6], ["¬□¬q", 2, "nonI", { de: 5, a: 7 }], ["◇q", 2, "posI", 8], ["p → ◇q", 1, "impI", { de: 2, a: 9 }], ["□(p → q) → (p → ◇q)", 0, "impI", { de: 1, a: 10 }],
    ] },
    { id: "d44", niveau: 2, notions: ["regle-4", "regle-t"], type: "vraifaux", affirmation: "Dans T, on démontre $□p → □□p$ en réitérant $□p$ dans une boîte avec R□.", juste: false, pourquoi: "R□ pour $□φ$ est l'axiome 4 : elle n'existe qu'en S4 et en S5. L'axiome 4 n'est pas valide dans T (une chaîne réflexive de trois mondes le réfute), donc aucune preuve ne peut exister." },
    { id: "d9", niveau: 3, notions: ["preuves-k", "nec-e"], type: "deduction", premisses: ["□(p ∨ q)", "□¬p"], conclusion: "□q", modal: "K", solution: [
      ["□(p ∨ q)", 0, "hyp"], ["□¬p", 0, "hyp"], ["⊤", 1, "strict"], ["p ∨ q", 1, "necE", 1], ["¬p", 1, "necE", 2], ["p", 2, "hyp"], ["⊥", 2, "nonE", 6, 5], ["q", 2, "botE", 7], ["q", 2, "hyp"], ["q", 2, "reit", 9], ["q", 1, "ouE", 4, { de: 6, a: 8 }, { de: 9, a: 10 }], ["□q", 0, "necI", { de: 3, a: 11 }],
    ] },
    { id: "d10", niveau: 3, notions: ["preuves-k", "nec-theoreme"], type: "deduction", premisses: [], conclusion: "□(p ∧ q) → □p", modal: "K", solution: [
      ["□(p ∧ q)", 1, "hyp"], ["⊤", 2, "strict"], ["p ∧ q", 2, "necE", 1], ["p", 2, "etE", 3], ["□p", 1, "necI", { de: 2, a: 4 }], ["□(p ∧ q) → □p", 0, "impI", { de: 1, a: 5 }],
    ] },
    { id: "d11", niveau: 3, notions: ["preuves-k"], type: "deduction", premisses: ["□(p → q)"], conclusion: "□(¬q → ¬p)", modal: "K", solution: [
      ["□(p → q)", 0, "hyp"], ["⊤", 1, "strict"], ["p → q", 1, "necE", 1], ["¬q", 2, "hyp"], ["p", 3, "hyp"], ["q", 3, "impE", 3, 5], ["⊥", 3, "nonE", 6, 4], ["¬p", 2, "nonI", { de: 5, a: 7 }], ["¬q → ¬p", 1, "impI", { de: 4, a: 8 }], ["□(¬q → ¬p)", 0, "necI", { de: 2, a: 9 }],
    ] },
    { id: "d12", niveau: 3, notions: ["dualite-dn", "preuves-k"], type: "deduction", premisses: ["◇(p ∧ q)"], conclusion: "◇p", modal: "K", solution: [
      ["◇(p ∧ q)", 0, "hyp"], ["¬□¬(p ∧ q)", 0, "posE", 1], ["□¬p", 1, "hyp"], ["⊤", 2, "strict"], ["¬p", 2, "necE", 3], ["p ∧ q", 3, "hyp"], ["p", 3, "etE", 6], ["⊥", 3, "nonE", 7, 5], ["¬(p ∧ q)", 2, "nonI", { de: 6, a: 8 }], ["□¬(p ∧ q)", 1, "necI", { de: 4, a: 9 }], ["⊥", 1, "nonE", 10, 2], ["¬□¬p", 0, "nonI", { de: 3, a: 11 }], ["◇p", 0, "posI", 12],
    ] },
    { id: "d13", niveau: 3, notions: ["dualite-dn"], type: "deduction", premisses: ["¬◇p"], conclusion: "□¬p", modal: "K", solution: [
      ["¬◇p", 0, "hyp"], ["□¬p", 0, "posE", 1],
    ] },
    { id: "d15", niveau: 3, notions: ["regle-t"], type: "deduction", premisses: [], conclusion: "□p → p", modal: "T", solution: [
      ["□p", 1, "hyp"], ["p", 1, "necT", 1], ["□p → p", 0, "impI", { de: 1, a: 2 }],
    ] },
    { id: "d16", niveau: 3, notions: ["regle-t", "dualite-dn"], type: "deduction", premisses: [], conclusion: "□p → ◇p", modal: "T", solution: [
      ["□p", 1, "hyp"], ["p", 1, "necT", 1], ["□¬p", 2, "hyp"], ["¬p", 2, "necT", 3], ["⊥", 2, "nonE", 2, 4], ["¬□¬p", 1, "nonI", { de: 3, a: 5 }], ["◇p", 1, "posI", 6], ["□p → ◇p", 0, "impI", { de: 1, a: 7 }],
    ] },
    { id: "d17", niveau: 3, notions: ["regle-t", "nec-e"], type: "deduction", premisses: [], conclusion: "□□p → □p", modal: "T", solution: [
      ["□□p", 1, "hyp"], ["⊤", 2, "strict"], ["□p", 2, "necE", 1], ["p", 2, "necT", 3], ["□p", 1, "necI", { de: 2, a: 4 }], ["□□p → □p", 0, "impI", { de: 1, a: 5 }],
    ] },
    { id: "d19", niveau: 3, notions: ["regle-4"], type: "deduction", premisses: [], conclusion: "□p ∧ □q → □□(p ∧ q)", modal: "S4", solution: [
      ["□p ∧ □q", 1, "hyp"], ["□p", 1, "etE", 1], ["□q", 1, "etE", 1], ["⊤", 2, "strict"], ["□p", 2, "necR", 2], ["□q", 2, "necR", 3], ["⊤", 3, "strict"], ["p", 3, "necE", 5], ["q", 3, "necE", 6], ["p ∧ q", 3, "etI", 8, 9], ["□(p ∧ q)", 2, "necI", { de: 7, a: 10 }], ["□□(p ∧ q)", 1, "necI", { de: 4, a: 11 }], ["□p ∧ □q → □□(p ∧ q)", 0, "impI", { de: 1, a: 12 }],
    ] },
    { id: "d22", niveau: 3, notions: ["regle-5"], type: "deduction", premisses: [], conclusion: "◇p → □◇p", modal: "S5", solution: [
      ["◇p", 1, "hyp"], ["⊤", 2, "strict"], ["◇p", 2, "necR", 1], ["□◇p", 1, "necI", { de: 2, a: 3 }], ["◇p → □◇p", 0, "impI", { de: 1, a: 4 }],
    ] },
    { id: "d23", niveau: 3, notions: ["regle-5"], type: "deduction", premisses: [], conclusion: "¬□p → □¬□p", modal: "S5", solution: [
      ["¬□p", 1, "hyp"], ["⊤", 2, "strict"], ["¬□p", 2, "necR", 1], ["□¬□p", 1, "necI", { de: 2, a: 3 }], ["¬□p → □¬□p", 0, "impI", { de: 1, a: 4 }],
    ] },
    { id: "d27", niveau: 3, notions: ["nec-theoreme", "preuves-k"], type: "valide-modal", formule: "□p → □q", systeme: "K", premisses: ["p → q"], consigne: "Peut-on prouver $□p → □q$ à partir de la prémisse $p → q$ ? Teste la conséquence locale : si elle n'est pas valide, construis un contre-modèle.", indice: "Un monde où $p → q$ est vraie, avec un successeur où $p$ est vraie et $q$ fausse." },
    { id: "d28", niveau: 3, notions: ["regle-t"], type: "vraifaux", affirmation: "Dans K, de $□φ$ on peut tirer $φ$ à l'aide de la règle □T.", juste: false, pourquoi: "□T suppose la réflexivité ; elle est refusée en K et permise en T, S4 et S5." },
    { id: "d30", niveau: 3, notions: ["regle-5"], type: "vraifaux", affirmation: "En S4, on peut réitérer $◇p$ dans une boîte stricte.", juste: false, pourquoi: "Réitérer $◇φ$, $¬□φ$ ou $¬◇φ$ suppose l'euclidianité : c'est permis en S5 seulement. En S4, on ne réitère que $□φ$." },
    { id: "d31", niveau: 3, notions: ["regle-5", "regle-4"], type: "valide-modal", formule: "◇p → □◇p", systeme: "S4", consigne: "L'axiome 5 n'est pas démontrable en S4 : il n'y est pas valide. Construis le contre-modèle qui le montre.", indice: "Réflexif et transitif, mais non symétrique : w0 voit w1 (où $p$ est vraie) et w2 (qui ne voit pas w1)." },
    { id: "d32", niveau: 3, notions: ["regle-4", "regle-t"], type: "valide-modal", formule: "□p → □□p", systeme: "T", consigne: "L'axiome 4 n'est pas démontrable en T. Construis un contre-modèle réflexif.", indice: "Une chaîne réflexive de trois mondes." },
    { id: "d38", niveau: 3, notions: ["histoire-dn"], type: "vraifaux", affirmation: "James Garson propose pour chaque système une règle de réitération stricte différente, dans *Modal Logic for Philosophers* (2006).", juste: true, pourquoi: "Garson organise sa présentation par systèmes (K, T, D, B, S4, S5…) avec une règle propre à chacun." },
    { id: "d40", niveau: 3, notions: ["nec-theoreme", "boite"], type: "qcm", question: "Pourquoi ne peut-on pas dériver $□p$ à partir de la prémisse $p$ ?", options: [
      { t: "La prémisse est à l'extérieur de la boîte et ne peut y être citée.", juste: true, pourquoi: "Dans la boîte, $p$ n'est pas accessible : seule une nécessité s'importe. La conséquence locale est d'ailleurs invalide." },
      { t: "Parce que $□p$ est fausse.", pourquoi: "Elle peut être vraie ; elle n'est pas conséquence." },
      { t: "Parce que □I est interdite.", pourquoi: "□I existe, mais veut une boîte qui prouve $p$." },
      { t: "Parce que $p$ n'est pas une formule.", pourquoi: "$p$ est une formule." },
    ] },
    { id: "d45", niveau: 3, notions: ["preuves-k", "hyp-boite", "nec-e"], type: "deduction", premisses: [], conclusion: "□p → □(q → p)", modal: "K", solution: [
      ["□p", 1, "hyp"], ["⊤", 2, "strict"], ["p", 2, "necE", 1], ["q", 3, "hyp"], ["p", 3, "reit", 3], ["q → p", 2, "impI", { de: 4, a: 5 }], ["□(q → p)", 1, "necI", { de: 2, a: 6 }], ["□p → □(q → p)", 0, "impI", { de: 1, a: 7 }],
    ] },
    { id: "d47", niveau: 3, notions: ["completude-dn", "nec-theoreme"], type: "vraifaux", affirmation: "Le moteur démontre $φ ⊢ □φ$ pour toute formule $φ$ : c'est la conséquence globale.", juste: false, pourquoi: "Les prémisses ne passent pas dans une boîte ; $p ⊢ □p$ n'est pas une conséquence locale et le moteur ne la démontre pas. La nécessitation ne vaut que pour les théorèmes (preuves sans prémisse)." },
    { id: "d14", niveau: 4, notions: ["dualite-dn", "preuves-k", "nec-e"], type: "deduction", premisses: [], conclusion: "□p → ¬◇¬p", modal: "K", solution: [
      ["□p", 1, "hyp"], ["◇¬p", 2, "hyp"], ["¬□¬¬p", 2, "posE", 2], ["⊤", 3, "strict"], ["p", 3, "necE", 1], ["¬p", 4, "hyp"], ["⊥", 4, "nonE", 5, 6], ["¬¬p", 3, "nonI", { de: 6, a: 7 }], ["□¬¬p", 2, "necI", { de: 4, a: 8 }], ["⊥", 2, "nonE", 9, 3], ["¬◇¬p", 1, "nonI", { de: 2, a: 10 }], ["□p → ¬◇¬p", 0, "impI", { de: 1, a: 11 }],
    ] },
    { id: "d18", niveau: 4, notions: ["regle-t", "dualite-dn", "hyp-boite"], type: "deduction", premisses: [], conclusion: "□p → □◇p", modal: "T", solution: [
      ["□p", 1, "hyp"], ["⊤", 2, "strict"], ["p", 2, "necE", 1], ["□¬p", 3, "hyp"], ["¬p", 3, "necT", 4], ["⊥", 3, "nonE", 3, 5], ["¬□¬p", 2, "nonI", { de: 4, a: 6 }], ["◇p", 2, "posI", 7], ["□◇p", 1, "necI", { de: 2, a: 8 }], ["□p → □◇p", 0, "impI", { de: 1, a: 9 }],
    ] },
    { id: "d20", niveau: 4, notions: ["regle-4"], type: "deduction", premisses: [], conclusion: "□p → □□□p", modal: "S4", solution: [
      ["□p", 1, "hyp"], ["⊤", 2, "strict"], ["□p", 2, "necR", 1], ["⊤", 3, "strict"], ["□p", 3, "necR", 3], ["⊤", 4, "strict"], ["p", 4, "necE", 5], ["□p", 3, "necI", { de: 6, a: 7 }], ["□□p", 2, "necI", { de: 4, a: 8 }], ["□□□p", 1, "necI", { de: 2, a: 9 }], ["□p → □□□p", 0, "impI", { de: 1, a: 10 }],
    ] },
    { id: "d21", niveau: 4, notions: ["regle-t", "nec-theoreme"], type: "deduction", premisses: [], conclusion: "□(□(p → q) → (□p → q))", modal: "T", solution: [
      ["⊤", 1, "strict"], ["□(p → q)", 2, "hyp"], ["□p", 3, "hyp"], ["p → q", 3, "necT", 2], ["p", 3, "necT", 3], ["q", 3, "impE", 4, 5], ["□p → q", 2, "impI", { de: 3, a: 6 }], ["□(p → q) → (□p → q)", 1, "impI", { de: 2, a: 7 }], ["□(□(p → q) → (□p → q))", 0, "necI", { de: 1, a: 8 }],
    ] },
    { id: "d24", niveau: 4, notions: ["regle-5", "regle-t"], type: "deduction", premisses: [], conclusion: "¬p → □¬□p", modal: "S5", solution: [
      ["¬p", 1, "hyp"], ["□p", 2, "hyp"], ["p", 2, "necT", 2], ["⊥", 2, "nonE", 3, 1], ["¬□p", 1, "nonI", { de: 2, a: 4 }], ["⊤", 2, "strict"], ["¬□p", 2, "necR", 5], ["□¬□p", 1, "necI", { de: 6, a: 7 }], ["¬p → □¬□p", 0, "impI", { de: 1, a: 8 }],
    ] },
    { id: "d33", niveau: 4, notions: ["correction-dn"], type: "qcm", question: "Que signifie la correction de la déduction naturelle modale ?", options: [
      { t: "Une formule dérivable sans prémisse en S4 est valide sur tous les cadres réflexifs et transitifs.", juste: true, pourquoi: "Chaque règle conserve la vérité au long d'un chemin de mondes ; la boîte correspond à un monde accessible." },
      { t: "Toute formule valide est dérivable.", pourquoi: "C'est la complétude, et non la correction." },
      { t: "Une preuve ne peut contenir que des □.", pourquoi: "Rien de tel : on y trouve tous les connecteurs." },
      { t: "Une preuve de K est invalide dans T.", pourquoi: "C'est le contraire : toute preuve de K reste une preuve de T." },
    ] },
    { id: "d34", niveau: 4, notions: ["correction-dn", "regle-5"], type: "qcm", question: "Dans la preuve de correction, quelle propriété de la relation justifie R□ pour $◇φ$ ?", options: [
      { t: "L'euclidianité : si w voit u et w voit v, alors v voit u.", juste: true, pourquoi: "Si w(k−1) voit u (témoin de $φ$) et voit wk, alors wk voit u." },
      { t: "La transitivité seule.", pourquoi: "Elle justifie la réitération de $□φ$, mais pas celle de $◇φ$." },
      { t: "La sérialité.", pourquoi: "Elle justifie l'axiome D, non la réitération." },
      { t: "La réflexivité.", pourquoi: "Elle justifie □T." },
    ] },
    { id: "d36", niveau: 4, notions: ["completude-dn"], type: "qcm", question: "Quelle règle de la déduction naturelle correspond à l'axiome $T$ ?", options: [
      { t: "□T", juste: true, pourquoi: "De $□φ$, tirer $φ$ : c'est exactement $□φ → φ$ sous forme de règle." },
      { t: "R□", pourquoi: "R□ correspond aux axiomes 4 et 5." },
      { t: "□I", pourquoi: "□I est la nécessitation." },
      { t: "◇E", pourquoi: "◇E est la dualité." },
    ] },
    { id: "d46", niveau: 4, notions: ["dualite-dn", "nec-theoreme"], type: "deduction", premisses: [], conclusion: "◇⊥ → ⊥", modal: "K", solution: [
      ["◇⊥", 1, "hyp"], ["¬□¬⊥", 1, "posE", 1], ["⊤", 2, "strict"], ["⊥", 3, "hyp"], ["¬⊥", 2, "nonI", { de: 4, a: 4 }], ["□¬⊥", 1, "necI", { de: 3, a: 5 }], ["⊥", 1, "nonE", 6, 2], ["◇⊥ → ⊥", 0, "impI", { de: 1, a: 7 }],
    ] },
    { id: "d48", niveau: 4, notions: ["completude-dn", "regle-5"], type: "qcm", question: "Quelle conséquence la complétude donne-t-elle pour les prémisses $φ₁, …, φₙ$ et la conclusion $ψ$, en S5 ?", options: [
      { t: "$φ₁, …, φₙ ⊨ ψ$ au sens local si et seulement si $χ → ψ$, où $χ$ est la conjonction des prémisses, est dérivable sans prémisse.", juste: true, pourquoi: "Le théorème de la déduction vaut pour la conséquence locale ; on applique alors la complétude pour la validité." },
      { t: "Les prémisses peuvent être citées dans toutes les boîtes.", pourquoi: "Elles ne passent pas dans une boîte : seules les nécessités s'importent (et, en S5, les $◇φ$, $¬□φ$ et $¬◇φ$ par R□)." },
      { t: "La conséquence globale est aussi dérivable.", pourquoi: "$p ⊨ □p$ est vraie au sens global, mais elle n'est pas dérivable ici : $p ⊬ □p$." },
      { t: "Il faut ajouter la règle D pour atteindre S5.", pourquoi: "D (sérialité) est une conséquence de T : elle est déjà démontrable (voir l'exercice sur $□p → ◇p$)." },
    ] },

    { id: "d25", niveau: 5, notions: ["regle-5", "dualite-dn", "regle-t"], type: "deduction", premisses: [], conclusion: "◇□p → □◇p", modal: "S5", solution: [
      ["◇□p", 1, "hyp"], ["¬□¬□p", 1, "posE", 1], ["¬p", 2, "hyp"], ["□p", 3, "hyp"], ["p", 3, "necT", 4], ["⊥", 3, "nonE", 5, 3], ["¬□p", 2, "nonI", { de: 4, a: 6 }], ["⊤", 3, "strict"], ["¬□p", 3, "necR", 7], ["□¬□p", 2, "necI", { de: 8, a: 9 }], ["⊥", 2, "nonE", 10, 2], ["p", 1, "raa", { de: 3, a: 11 }], ["□¬p", 2, "hyp"], ["¬p", 2, "necT", 13], ["⊥", 2, "nonE", 12, 14], ["¬□¬p", 1, "nonI", { de: 13, a: 15 }], ["◇p", 1, "posI", 16], ["⊤", 2, "strict"], ["◇p", 2, "necR", 17], ["□◇p", 1, "necI", { de: 18, a: 19 }], ["◇□p → □◇p", 0, "impI", { de: 1, a: 20 }],
    ] },
    { id: "d26", niveau: 5, notions: ["preuves-k"], type: "deduction", premisses: [], conclusion: "◇(p ∧ q) → ◇p ∧ ◇q", modal: "K", solution: [
      ["◇(p ∧ q)", 1, "hyp"], ["¬□¬(p ∧ q)", 1, "posE", 1], ["□¬p", 2, "hyp"], ["⊤", 3, "strict"], ["¬p", 3, "necE", 3], ["p ∧ q", 4, "hyp"], ["p", 4, "etE", 6], ["⊥", 4, "nonE", 7, 5], ["¬(p ∧ q)", 3, "nonI", { de: 6, a: 8 }], ["□¬(p ∧ q)", 2, "necI", { de: 4, a: 9 }], ["⊥", 2, "nonE", 10, 2], ["¬□¬p", 1, "nonI", { de: 3, a: 11 }], ["◇p", 1, "posI", 12], ["□¬q", 2, "hyp"], ["⊤", 3, "strict"], ["¬q", 3, "necE", 14], ["p ∧ q", 4, "hyp"], ["q", 4, "etE", 17], ["⊥", 4, "nonE", 18, 16], ["¬(p ∧ q)", 3, "nonI", { de: 17, a: 19 }], ["□¬(p ∧ q)", 2, "necI", { de: 15, a: 20 }], ["⊥", 2, "nonE", 21, 2], ["¬□¬q", 1, "nonI", { de: 14, a: 22 }], ["◇q", 1, "posI", 23], ["◇p ∧ ◇q", 1, "etI", 13, 24], ["◇(p ∧ q) → ◇p ∧ ◇q", 0, "impI", { de: 1, a: 25 }],
    ] },
    { id: "d35", niveau: 5, notions: ["completude-dn"], type: "vraifaux", affirmation: "La nécessitation, règle de l'axiomatique, se traduit en déduction naturelle par une boîte sans importation : on recopie la preuve du théorème à l'intérieur de la boîte.", juste: true, pourquoi: "Une preuve sans prémisse ne cite aucune ligne extérieure : elle reste correcte dans une boîte, et □I donne le □." },
    { id: "d50", niveau: 2, notions: ["noms-regles"], type: "qcm", question: "Dans d'autres cours, la règle qui recopie $□φ$ dans une sous-preuve stricte (réitération du système S4) s'appelle…", options: [
      { t: "R4", juste: true, pourquoi: "R4 correspond à l'axiome 4 (transitivité) : c'est le R□ du site pour $□φ$." },
      { t: "RT", pourquoi: "RT est la règle de T (□T ici) : de $□φ$ tirer $φ$ au même niveau." },
      { t: "R5", pourquoi: "R5 recopie $¬□φ$ (ou $◇φ$) : c'est la règle de S5." },
      { t: "MC", pourquoi: "MC est la conversion modale ($¬□A$ et $◇¬A$) : une règle de dualité." },
    ] },
    { id: "d51", niveau: 2, notions: ["noms-regles"], type: "vraifaux", affirmation: "Les règles Def◇ et MC ajoutent quelque chose à K : sans elles, on ne peut pas démontrer $¬□A ↔ ◇¬A$.", juste: false, pourquoi: "Elles se dérivent de la définition de $◇$ (*◇A ≝ ¬□¬A*) : elles ne sont que des raccourcis, et rien de plus que K n'est nécessaire." },
    { id: "d52", niveau: 3, notions: ["preuves-k", "nec-e"], type: "deduction", premisses: ["□p ∨ □q"], conclusion: "□(p ∨ q)", modal: "K", solution: [
      ["□p ∨ □q", 0, "hyp"], ["□p", 1, "hyp"], ["⊤", 2, "strict"], ["p", 2, "necE", 2], ["p ∨ q", 2, "ouI", 4], ["□(p ∨ q)", 1, "necI", { de: 3, a: 5 }], ["□q", 1, "hyp"], ["⊤", 2, "strict"], ["q", 2, "necE", 7], ["p ∨ q", 2, "ouI", 9], ["□(p ∨ q)", 1, "necI", { de: 8, a: 10 }], ["□(p ∨ q)", 0, "ouE", 1, { de: 2, a: 6 }, { de: 7, a: 11 }],
    ], explication: "Dans chaque cas, une boîte et un $□E$ importent $p$ (ou $q$), puis *∨I* donne $p ∨ q$. La réciproque $□(p ∨ q) ⊢ □p ∨ □q$ est invalide : un monde à deux successeurs, $p$ vraie dans l'un seulement, $q$ dans l'autre." },
    { id: "d53", niveau: 3, notions: ["preuves-k", "nec-e"], type: "deduction", premisses: ["□(p ↔ q)"], conclusion: "□p ↔ □q", modal: "K", solution: [
      ["□(p ↔ q)", 0, "hyp"], ["□p", 1, "hyp"], ["⊤", 2, "strict"], ["p ↔ q", 2, "necE", 1], ["p", 2, "necE", 2], ["q", 2, "eqE", 4, 5], ["□q", 1, "necI", { de: 3, a: 6 }], ["□q", 1, "hyp"], ["⊤", 2, "strict"], ["p ↔ q", 2, "necE", 1], ["q", 2, "necE", 8], ["p", 2, "eqE", 10, 11], ["□p", 1, "necI", { de: 9, a: 12 }], ["□p ↔ □q", 0, "eqI", { de: 2, a: 7 }, { de: 8, a: 13 }],
    ] },
    { id: "d54", niveau: 3, notions: ["regle-4", "regle-t"], type: "deduction", premisses: ["□p"], conclusion: "□(□p ∨ q)", modal: "S4", solution: [
      ["□p", 0, "hyp"], ["⊤", 1, "strict"], ["□p", 1, "necR", 1], ["□p ∨ q", 1, "ouI", 3], ["□(□p ∨ q)", 0, "necI", { de: 2, a: 4 }],
    ], explication: "En T seul, R□ n'est pas disponible : $□p ⊬ □(□p ∨ q)$. C'est la transitivité (axiome 4) qui fait passer la nécessité de $p$ dans le monde accessible." },
    { id: "d55", niveau: 3, notions: ["regle-5"], type: "deduction", premisses: ["◇p", "◇q"], conclusion: "□(◇p ∧ ◇q)", modal: "S5", solution: [
      ["◇p", 0, "hyp"], ["◇q", 0, "hyp"], ["⊤", 1, "strict"], ["◇p", 1, "necR", 1], ["◇q", 1, "necR", 2], ["◇p ∧ ◇q", 1, "etI", 4, 5], ["□(◇p ∧ ◇q)", 0, "necI", { de: 3, a: 6 }],
    ], explication: "En S5, les possibilités s'importent dans les boîtes ; en S4, seules les nécessités le font." },
    { id: "d56", niveau: 3, notions: ["s5-r5", "regle-5"], type: "vraifaux", affirmation: "Pour obtenir S5, on peut ajouter R5 à T sans ajouter R4 : la règle R4 se dérive alors de RT et de R5.", juste: true, pourquoi: "Par exemple $□p ⊢ □□p$ se démontre en ne réitérant que des formules $¬□φ$ : de $□p$ on tire $¬□¬□p$ (RT), qu'on importe par R5 dans une boîte, et l'on conclut par l'absurde." },
    { id: "d57", niveau: 4, notions: ["regle-t"], type: "deduction", premisses: [], conclusion: "(p ∧ q) ∨ (¬□p ∨ ¬□q)", modal: "T", solution: [
      ["¬((p ∧ q) ∨ (¬□p ∨ ¬□q))", 1, "hyp"], ["¬□p", 2, "hyp"], ["¬□p ∨ ¬□q", 2, "ouI", 2], ["(p ∧ q) ∨ (¬□p ∨ ¬□q)", 2, "ouI", 3], ["⊥", 2, "nonE", 4, 1], ["□p", 1, "raa", { de: 2, a: 5 }], ["p", 1, "necT", 6], ["¬□q", 2, "hyp"], ["¬□p ∨ ¬□q", 2, "ouI", 8], ["(p ∧ q) ∨ (¬□p ∨ ¬□q)", 2, "ouI", 9], ["⊥", 2, "nonE", 10, 1], ["□q", 1, "raa", { de: 8, a: 11 }], ["q", 1, "necT", 12], ["p ∧ q", 1, "etI", 7, 13], ["(p ∧ q) ∨ (¬□p ∨ ¬□q)", 1, "ouI", 14], ["⊥", 1, "nonE", 15, 1], ["(p ∧ q) ∨ (¬□p ∨ ¬□q)", 0, "raa", { de: 1, a: 16 }],
    ], explication: "La formule dit : si $p$ et $q$ sont toutes deux nécessaires, alors toutes deux sont vraies. Elle exige T : en K, un monde sans accessibilité à lui-même la falsifie." },
    { id: "d58", niveau: 4, notions: ["regle-4"], type: "deduction", premisses: ["□(□p → q)", "□(□q → r)", "□p"], conclusion: "□□r", modal: "S4", solution: [
      ["□(□p → q)", 0, "hyp"], ["□(□q → r)", 0, "hyp"], ["□p", 0, "hyp"], ["⊤", 1, "strict"], ["□(□p → q)", 1, "necR", 1], ["□(□q → r)", 1, "necR", 2], ["□p", 1, "necR", 3], ["⊤", 2, "strict"], ["□p → q", 2, "necE", 5], ["□p", 2, "necR", 7], ["q", 2, "impE", 9, 10], ["□q", 1, "necI", { de: 8, a: 11 }], ["⊤", 2, "strict"], ["□q → r", 2, "necE", 6], ["□q", 2, "necR", 12], ["r", 2, "impE", 14, 15], ["□r", 1, "necI", { de: 13, a: 16 }], ["□□r", 0, "necI", { de: 4, a: 17 }],
    ], explication: "R□ (axiome 4) est nécessaire pour importer $□p$ dans la boîte imbriquée, et $□q$, construit dans la première boîte, dans la seconde." },
    { id: "d59", niveau: 3, notions: ["s5-r5", "regle-4"], type: "qcm", question: "Dans un système qui a RT et R5, quelle règle devient superflue ?", options: [
      { t: "R4 : elle se dérive de RT et de R5.", juste: true, pourquoi: "Par exemple $□p ⊢ □□p$ se démontre en ne réitérant que des formules $¬□φ$." },
      { t: "RT : elle se dérive de R4 et de R5.", pourquoi: "Faux : sans RT, on ne peut pas passer de $□φ$ à $φ$ au même niveau ; la réflexivité n'est pas dérivable." },
      { t: "La règle □E.", pourquoi: "□E est la porte d'entrée des boîtes dans tous les systèmes, K compris." },
      { t: "La règle □I.", pourquoi: "□I produit les nécessités : aucun système normal ne s'en passe." },
    ] },
    { id: "d60", niveau: 2, notions: ["reductions-s5", "regle-t"], type: "deduction", premisses: [], conclusion: "◇p → ◇◇p", modal: "T", solution: [
      ["◇p", 1, "hyp"], ["□¬◇p", 2, "hyp"], ["¬◇p", 2, "necT", 2], ["⊥", 2, "nonE", 1, 3], ["¬□¬◇p", 1, "nonI", { de: 2, a: 4 }], ["◇◇p", 1, "posI", 5], ["◇p → ◇◇p", 0, "impI", { de: 1, a: 6 }],
    ], explication: "C'est la preuve de $p → ◇p$, faite pour la formule $◇p$ au lieu de $p$ : on suppose $□¬◇p$, □T donne $¬◇p$, qui contredit l'hypothèse. T suffit ; c'est la moitié facile de $◇◇p ↔ ◇p$." },
    { id: "d61", niveau: 2, notions: ["reductions-s5", "regle-t"], type: "deduction", premisses: [], conclusion: "□◇p → ◇p", modal: "T", solution: [
      ["□◇p", 1, "hyp"], ["◇p", 1, "necT", 1], ["□◇p → ◇p", 0, "impI", { de: 1, a: 2 }],
    ], explication: "□T retire le $□$ au même niveau : ce qui est nécessairement possible est possible. C'est la moitié de $□◇p ↔ ◇p$ qui ne demande que T ; l'autre moitié, $◇p → □◇p$, est l'axiome 5." },
    { id: "d62", niveau: 3, notions: ["reductions-s5", "regle-t", "dualite-dn"], type: "deduction", premisses: [], conclusion: "□p → ◇□p", modal: "T", solution: [
      ["□p", 1, "hyp"], ["□¬□p", 2, "hyp"], ["¬□p", 2, "necT", 2], ["⊥", 2, "nonE", 1, 3], ["¬□¬□p", 1, "nonI", { de: 2, a: 4 }], ["◇□p", 1, "posI", 5], ["□p → ◇□p", 0, "impI", { de: 1, a: 6 }],
    ], explication: "Encore $p → ◇p$, appliquée cette fois à la formule $□p$ : supposer $□¬□p$ donne $¬□p$ par □T, contre l'hypothèse. La réciproque, $◇□p → □p$, est la partie difficile : elle demande S5." },
    { id: "d63", niveau: 3, notions: ["reductions-s5", "regle-5"], type: "qcm", plusieurs: true, question: "Lesquelles de ces implications demandent S5 (elles ne sont pas démontrables dans S4) ?", options: [
      { t: "$◇□p → □p$", juste: true, pourquoi: "C'est la forme duale de l'axiome 5 : sa preuve réitère $¬□¬□p$ et $¬□p$ dans des boîtes, ce que seul S5 permet. Un cadre réflexif et transitif non symétrique la réfute." },
      { t: "$◇p → □◇p$", juste: true, pourquoi: "C'est l'axiome 5 lui-même : la preuve réitère $◇p$ dans une boîte, règle propre à S5." },
      { t: "$◇◇p → ◇p$", pourquoi: "Elle se démontre dans S4 : R□ y réitère $□¬p$, ce qui suffit." },
      { t: "$□p → □□p$", pourquoi: "C'est l'axiome 4, démontrable dans S4." },
      { t: "$□◇p → ◇p$", pourquoi: "Elle ne demande que T : □T sur la ligne $□◇p$." },
    ] },
    { id: "d64", niveau: 3, notions: ["reductions-s5", "regle-5"], type: "valide-modal", formule: "◇□p → □p", systeme: "S4", consigne: "La forme duale de l'axiome 5 n'est pas démontrable dans S4, faute d'y être valide. Construis un contre-modèle réflexif et transitif.", indice: "Deux mondes : $w1$, où $p$ est fausse, voit $w2$, où $p$ est vraie ; $w2$ ne voit que lui-même.", explication: "En $w1$, $◇□p$ est vraie ($w2$ ne voit que des mondes où $p$ est vraie), mais $□p$ est fausse ($w1$ se voit lui-même et $p$ y est fausse). Il manque la symétrie : $w2$ ne voit pas $w1$." },
    { id: "d65", niveau: 4, notions: ["reductions-s5", "regle-5"], type: "deduction", premisses: [], conclusion: "□◇p ↔ ◇p", modal: "S5", solution: [
      ["□◇p", 1, "hyp"], ["◇p", 1, "necT", 1], ["◇p", 1, "hyp"], ["⊤", 2, "strict"], ["◇p", 2, "necR", 3], ["□◇p", 1, "necI", { de: 4, a: 5 }], ["□◇p ↔ ◇p", 0, "eqI", { de: 1, a: 2 }, { de: 3, a: 6 }],
    ], explication: "Deux sous-preuves pour ↔I. De gauche à droite, □T suffit. De droite à gauche, R□ porte $◇p$ dans une boîte et □I donne $□◇p$ : c'est l'axiome 5, propre à S5." },
    { id: "d66", niveau: 5, notions: ["reductions-s5", "regle-5", "regle-t"], type: "deduction", premisses: [], conclusion: "◇□p ↔ □p", modal: "S5", solution: [
      ["◇□p", 1, "hyp"], ["¬□¬□p", 1, "posE", 1], ["⊤", 2, "strict"], ["¬□¬□p", 2, "necR", 2], ["¬p", 3, "hyp"], ["□p", 4, "hyp"], ["p", 4, "necT", 6], ["⊥", 4, "nonE", 7, 5], ["¬□p", 3, "nonI", { de: 6, a: 8 }], ["⊤", 4, "strict"], ["¬□p", 4, "necR", 9], ["□¬□p", 3, "necI", { de: 10, a: 11 }], ["⊥", 3, "nonE", 12, 4], ["p", 2, "raa", { de: 5, a: 13 }], ["□p", 1, "necI", { de: 3, a: 14 }],
      ["□p", 1, "hyp"], ["□¬□p", 2, "hyp"], ["¬□p", 2, "necT", 17], ["⊥", 2, "nonE", 16, 18], ["¬□¬□p", 1, "nonI", { de: 17, a: 19 }], ["◇□p", 1, "posI", 20],
      ["◇□p ↔ □p", 0, "eqI", { de: 1, a: 15 }, { de: 16, a: 21 }],
    ], explication: "La première sous-preuve est celle du cours ($◇□p → □p$, S5) ; la seconde est $□p → ◇□p$, qui ne demande que T. Avec ↔I, on obtient la réduction $◇□p ↔ □p$." },
  ],
};
