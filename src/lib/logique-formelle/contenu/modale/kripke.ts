import type { Chapitre, ModeleSaisi } from "../types";

/** Quatre mondes : w1 voit w2 et w3, w2 voit w4, w3 se voit lui-même, w4 ne voit rien. p vraie en w2 et w3 ; q en w3 et w4. */
const m1: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { "": [["w1", "w2"], ["w1", "w3"], ["w2", "w4"], ["w3", "w3"]] },
  valuation: { p: ["w2", "w3"], q: ["w3", "w4"] },
};

/** Un cadre de deux mondes : w1 voit w2, w2 se voit lui-même ; p est vraie partout. */
const cadreA1: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"], ["w2", "w2"]] },
  valuation: { p: ["w1", "w2"] },
};

/** Le même cadre, avec p vraie en w2 seulement. */
const cadreA2: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"], ["w2", "w2"]] },
  valuation: { p: ["w2"] },
};

/** Un monde (w2) sans successeur ; w1 le voit. p vraie en w2. */
const impasse: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"]] },
  valuation: { p: ["w2"] },
};

/** Trois mondes qui se voient tous (relation d'équivalence) ; p vraie en w1 et w2. */
const equiv: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: {
    "": [
      ["w1", "w1"], ["w1", "w2"], ["w1", "w3"],
      ["w2", "w1"], ["w2", "w2"], ["w2", "w3"],
      ["w3", "w1"], ["w3", "w2"], ["w3", "w3"],
    ],
  },
  valuation: { p: ["w1", "w2"], q: ["w3"] },
};

/** Une relation euclidienne mais non symétrique : w1 → w2, w2 → w2. */
const eucl: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "": [["w1", "w2"], ["w2", "w2"]] },
  valuation: { p: ["w2"] },
};

/** Une chaîne transitive de trois mondes (w1 → w2, w2 → w3, w1 → w3), sans réflexivité. */
const transitif: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w2", "w3"], ["w1", "w3"]] },
  valuation: { p: ["w3"], q: ["w2", "w3"] },
};

/** w1 voit w2 et w3 ; p vraie en w1 et w2, q en w2 et w3 : le modèle de la stricte sans matérielle. */
const stricte: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w1", "w3"]] },
  valuation: { p: ["w1", "w2"], q: ["w2", "w3"] },
};

/** w1 voit w2 et w3 ; w2 se voit, w3 se voit ; p vraie en w2 seulement. */
const reflexif: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w1"], ["w1", "w2"], ["w1", "w3"], ["w2", "w2"], ["w3", "w3"]] },
  valuation: { p: ["w2"], q: ["w1", "w3"] },
};

/** Une relation symétrique, non transitive : w1 ↔ w2, w2 ↔ w3. */
const symetrique: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w2", "w1"], ["w2", "w3"], ["w3", "w2"]] },
  valuation: { p: ["w1"] },
};

/** Une relation sérielle sans retour : w1 → w2, w2 → w3, w3 → w3. */
const serielle: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w2", "w3"], ["w3", "w3"]] },
  valuation: { p: ["w3"] },
};

/** Deux morceaux séparés : w1 → w2 et w3 → w4 ; p vraie en w2 seulement. */
const deuxPieces: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { "": [["w1", "w2"], ["w3", "w4"]] },
  valuation: { p: ["w2"] },
};

export const kripke: Chapitre = {
  id: "kripke",
  titre: "La sémantique de Kripke",
  resume: "Mondes, accessibilité, vérité en un monde, validité.",
  notions: [
    { id: "satisfiabilite", nom: "Satisfiabilité, contre-modèle et validité" },
    { id: "sous-modele", nom: "Sous-modèle engendré" },
    { id: "cadre", nom: "Cadre : mondes et relation d'accessibilité" },
    { id: "modele", nom: "Modèle : cadre et valuation" },
    { id: "verite", nom: "Vérité en un monde : variables et connecteurs" },
    { id: "nec-pos", nom: "Les clauses de □ et de ◇" },
    { id: "stricte-sem", nom: "La clause de l'implication stricte" },
    { id: "sans-successeur", nom: "Les mondes sans successeur" },
    { id: "proprietes", nom: "Propriétés de la relation d'accessibilité" },
    { id: "validite-modele", nom: "Validité dans un modèle" },
    { id: "validite-cadre", nom: "Validité dans un cadre" },
    { id: "validite-classe", nom: "Validité dans une classe de cadres" },
    { id: "consequence", nom: "Conséquence locale et globale" },
    { id: "horizon", nom: "Horizon d'une formule" },
    { id: "contre-modele", nom: "Construire un contre-modèle" },
  ],
  sections: [
    {
      id: "cadres",
      titre: "Des mondes qui se voient",
      blocs: [
        {
          b: "p",
          t: "Puisque $□p$ n'a pas de table de vérité (voir le chapitre « Nécessaire, possible, contingent »), il faut autre chose. La solution de Kripke (1959-1963, voir le chapitre « Des mégariques à Kripke ») rend précise l'idée de Leibniz : on se donne un ensemble de situations, ou **mondes**, et l'on dit qu'une formule est nécessaire quand elle est vraie dans toutes les situations qu'on peut envisager *à partir de la situation où l'on se trouve*. Ce « à partir de » est capital, car ce qui est possible peut dépendre du point de départ.",
        },
        {
          b: "def",
          titre: "cadre",
          t: [
            "Un **cadre** est un couple (W, R) formé :",
            "d'un ensemble non vide W, dont les éléments sont les **mondes** (on dit aussi points, états, situations) ;",
            "d'une relation R entre mondes, appelée **relation d'accessibilité** : R ⊆ W × W. On écrit « w R v » quand le monde v est **accessible** depuis w, ou que w « voit » v.",
          ],
        },
        {
          b: "p",
          t: "Un cadre se dessine comme un graphe : les mondes sont des points, et chaque couple de la relation est une flèche. La flèche de w vers v dit que v est une situation envisageable quand on est en w. Elle n'a pas à être réciproque : on peut voir v depuis w sans que w soit visible depuis v.",
        },
        {
          b: "def",
          titre: "modèle",
          t: [
            "Un **modèle** est un cadre (W, R) muni d'une **valuation** V, qui dit pour chaque variable propositionnelle en quels mondes elle est vraie. On note M = (W, R, V).",
            "La valuation décrit les faits de chaque monde. Le cadre décrit la structure qui relie les mondes. Le modèle ajoute les uns à l'autre.",
          ],
        },
        {
          b: "p",
          t: "Dans ce cours, les mondes portent les noms w1, w2, w3… ; la relation sans nom, celle que lisent $□$ et $◇$, est la seule dont on a besoin ici. Les autres logiques modales (épistémique, dynamique) utilisent plusieurs relations, qu'on distingue par un indice. Voici un petit modèle. Il servira d'exemple dans la suite.",
        },
        {
          b: "kripke",
          modele: m1,
          formules: ["p", "q", "◇q", "□p"],
          titre: "Un modèle de quatre mondes",
          legende: "w1 voit w2 et w3 ; w2 voit w4 ; w3 se voit lui-même ; w4 ne voit rien. $p$ est vraie en w2 et w3, $q$ en w3 et w4. Touche un monde et une formule pour voir son calcul.",
        },
        {
          b: "rem",
          t: "Les mondes ne sont pas des univers physiques : ce sont des points d'une structure mathématique. Leur lecture (situations possibles, états de savoir, situations idéales, instants) dépend de la modalité étudiée, comme on l'a vu au chapitre « Nécessaire, possible, contingent » ; la mécanique, elle, ne change pas.",
        },
      ],
    },
    {
      id: "verite",
      titre: "La vérité en un monde",
      blocs: [
        {
          b: "p",
          t: "Dans un modèle, une formule n'est ni vraie ni fausse toute seule : elle l'est **en un monde**. On définit donc, par induction sur la formule, ce que signifie « $φ$ est vraie au monde $w$ », qu'on note $w ⊨ φ$ (le modèle étant sous-entendu), et sa négation $w ⊭ φ$.",
        },
        {
          b: "def",
          titre: "vérité en un monde",
          t: "Soit un modèle M = (W, R, V) et un monde w de W. La vérité en w se définit ainsi.",
        },
        {
          b: "liste",
          items: [
            "$w ⊨ p$ quand w appartient à V(p), pour une variable $p$ ; $w ⊨ ⊤$ toujours ; $w ⊨ ⊥$ jamais.",
            "$w ⊨ ¬φ$ quand on n'a pas $w ⊨ φ$.",
            "$w ⊨ φ ∧ ψ$ quand $w ⊨ φ$ et $w ⊨ ψ$ ; $w ⊨ φ ∨ ψ$ quand $w ⊨ φ$ ou $w ⊨ ψ$.",
            "$w ⊨ φ → ψ$ quand $w ⊭ φ$ ou $w ⊨ ψ$ ; $w ⊨ φ ↔ ψ$ quand $φ$ et $ψ$ sont vraies ensemble ou fausses ensemble en w.",
            "$w ⊨ □φ$ quand $φ$ est vraie en **tous** les mondes v tels que w R v.",
            "$w ⊨ ◇φ$ quand $φ$ est vraie en **au moins un** monde v tel que w R v.",
            "$w ⊨ φ ⥽ ψ$ quand, en tout monde v tel que w R v, $φ → ψ$ est vraie : c'est la clause de $□(φ → ψ)$.",
          ],
        },
        {
          b: "p",
          t: "Les connecteurs classiques agissent *à l'intérieur d'un monde*, comme dans les tables de vérité. Seuls $□$, $◇$ et $⥽$ regardent *hors* du monde, vers ses successeurs. Remarque que la vérité de $□φ$ en w ne dépend ni de la vérité de $φ$ en w, ni de la valeur de $□φ$ ailleurs : on ne regarde que les mondes que w voit.",
        },
        {
          b: "ex",
          titre: "un calcul pas à pas",
          t: [
            "Dans le modèle de quatre mondes ci-dessus, calculons $◇□p$ en w1.",
            "Les successeurs de w1 sont w2 et w3. Il suffit de trouver un successeur qui vérifie $□p$. En w3 : le seul successeur de w3 est w3 lui-même, où $p$ est vraie ; donc $□p$ est vraie en w3. Donc $◇□p$ est vraie en w1.",
            "En revanche, $□□p$ est fausse en w1 : elle demande que $□p$ soit vraie en w2 comme en w3. Or le seul successeur de w2 est w4, où $p$ est fausse : $□p$ est fausse en w2.",
          ],
        },
        {
          b: "kripke",
          modele: m1,
          formules: ["◇□p", "□□p", "□◇q", "◇◇q"],
          titre: "Des modalités qui s'enchaînent",
          legende: "Évalue chaque formule en w1 et suis les flèches : $◇□p$ est vraie (grâce à w3), $□□p$ est fausse (à cause de w2). $◇◇q$ est vraie en w1 : w2 puis w4, où $q$ est vraie.",
        },
        {
          b: "p",
          t: "La dualité de $□$ et de $◇$ (voir « Nécessaire, possible, contingent », où elle est démontrée) se lit directement dans ces clauses : $◇φ$ est la même chose que $¬□¬φ$ en chaque monde, de tout modèle.",
        },
        {
          b: "h",
          t: "La clause de l'implication stricte",
        },
        {
          b: "p",
          t: "L'implication stricte $φ ⥽ ψ$ n'est pas un nouveau mécanisme : sa clause est exactement celle de $□(φ → ψ)$. En un monde w, elle regarde chaque monde vu, et vérifie que $φ → ψ$ y est vraie, c'est-à-dire que $φ$ n'y est pas vraie sans $ψ$. Elle ne dit rien de w lui-même, sauf si w se voit.",
        },
        {
          b: "kripke",
          modele: m1,
          formules: ["p ⥽ q", "q ⥽ p", "⊤ ⥽ p", "□p"],
          titre: "L'implication stricte, monde par monde",
          legende: "En w1, $p ⥽ q$ est fausse : w2 est vu, et $p$ y est vraie sans $q$. En revanche $q ⥽ p$ y est vraie, car ni w2 ni w3 ne rend $q$ vraie sans $p$. En w4, qui ne voit rien, les deux sont vraies à vide. Enfin $⊤ ⥽ p$ et $□p$ coïncident : la nécessité est le cas où l'antécédent est $⊤$. (La stricte vraie sans que la matérielle le soit se voit dans le chapitre « Le langage modal ».)",
        },
      ],
    },
    {
      id: "sans-issue",
      titre: "Les mondes sans successeur",
      blocs: [
        {
          b: "p",
          t: "Rien n'oblige un monde à voir un autre monde. Un monde qui ne voit **aucun** monde est un monde **sans successeur** (on dit aussi cul-de-sac ou impasse). Il a des propriétés surprenantes, qui piègent beaucoup d'étudiants.",
        },
        {
          b: "thm",
          nom: "mondes sans successeur",
          t: [
            "Si w n'a aucun successeur, alors en w :",
            "$□φ$ est vraie pour **toute** formule $φ$ (en particulier $□⊥$ et $□p ∧ □¬p$) ;",
            "$◇φ$ est fausse pour toute formule $φ$ (en particulier $◇⊤$).",
            "Réciproquement, $□⊥$ est vraie en w si et seulement si w n'a pas de successeur ; et $◇⊤$ est vraie en w si et seulement si w en a un.",
          ],
          preuve: "$□φ$ est vraie en w quand $φ$ l'est en tous les successeurs de w ; s'il n'y en a pas, cette condition est satisfaite à vide, comme « tous les dragons de cette pièce sont verts ». $◇φ$ demande l'existence d'un successeur où $φ$ est vraie : sans successeur, c'est impossible. Pour $□⊥$ : elle est vraie en w si et seulement si aucun successeur n'existe (car $⊥$ est fausse partout), c'est-à-dire si w est sans issue.",
        },
        {
          b: "kripke",
          modele: impasse,
          formules: ["□⊥", "◇⊤", "□p", "◇p", "□p ∧ □¬p"],
          titre: "Un monde sans issue",
          legende: "w1 voit w2, qui ne voit rien. En w2, $□⊥$ est vraie (aucun successeur) et $◇⊤$ fausse ; $□p ∧ □¬p$ y est vraie, aussi paradoxal que cela paraisse. En w1, au contraire, $◇⊤$ est vraie, et $□⊥$ est fausse.",
        },
        {
          b: "piege",
          titre: "□p ne contient pas p",
          t: "On lit souvent à tort « $□p$ veut dire $p$ est vraie dans tous les mondes, dont le mien ». Faux : $□p$ parle des mondes que je *vois*. Si je ne me vois pas moi-même, $p$ peut être fausse en w alors que $□p$ y est vraie. Et si je ne vois personne, $□p$ est vraie quelle que soit $p$.",
        },
        {
          b: "rem",
          t: "Ces cas ne sont pas des curiosités : ils expliquent pourquoi $□p → ◇p$ (« ce qui est nécessaire est possible ») n'est pas valide en général, et pourquoi le carré des modalités demande de supposer que tout monde en voie au moins un. La condition qu'on impose alors s'appelle la sérialité, qu'on retrouve plus bas.",
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Les propriétés de la relation",
      blocs: [
        {
          b: "p",
          t: "Les différentes logiques modales se distinguent par les conditions qu'on impose à la relation d'accessibilité. Il faut donc connaître le vocabulaire des relations. Dans chaque définition, w, v, u désignent des mondes quelconques ; on donne aussi la condition écrite en logique du premier ordre sur $R$, qui montre qu'aucune de ces propriétés ne quantifie sur des ensembles de mondes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réflexive", t: "Chaque monde se voit : *∀w wRw*." },
            { titre: "Symétrique", t: "Si w voit v, alors v voit w : *∀w ∀v (wRv → vRw)*." },
            { titre: "Transitive", t: "Si w voit v et v voit u, alors w voit u : *∀w ∀v ∀u (wRv ∧ vRu → wRu)*. On peut raccourcir un trajet de deux pas." },
            { titre: "Sérielle", t: "Chaque monde voit au moins un monde : *∀w ∃v wRv*. Aucun monde n'est sans issue." },
            { titre: "Euclidienne", t: "Si w voit v et w voit u, alors v voit u : *∀w ∀v ∀u (wRv ∧ wRu → vRu)*. Deux mondes vus d'un même monde se voient ; en particulier (v = u), tout monde vu se voit lui-même." },
            { titre: "Partiellement fonctionnelle", t: "Chaque monde voit au plus un monde : *∀w ∀v ∀u (wRv ∧ wRu → v = u)*. Si elle est aussi sérielle, on parle de relation fonctionnelle." },
            { titre: "Dense", t: "Si w voit v, il existe un monde u tel que w voit u et u voit v : *∀w ∀v (wRv → ∃u (wRu ∧ uRv))*. On peut toujours intercaler un monde." },
            { titre: "Convergente (confluente)", t: "Si w voit v et w voit u, il existe un monde t que v et u voient tous deux : *∀w ∀v ∀u (wRv ∧ wRu → ∃t (vRt ∧ uRt))*. Les trajets qui se séparent peuvent se rejoindre." },
            { titre: "Irréflexive, asymétrique, antisymétrique", t: "Irréflexive : aucun monde ne se voit. Asymétrique : si w voit v, v ne voit pas w. Antisymétrique : si w voit v et v voit w, alors w = v. Aucune n'est exprimée par une formule modale (voir « Axiomes et propriétés des cadres »)." },
            { titre: "Équivalence", t: "Réflexive, symétrique et transitive à la fois : les mondes se répartissent en groupes dont chaque membre voit tous les autres." },
          ],
        },
        {
          b: "thm",
          nom: "liens entre propriétés",
          t: [
            "(1) Toute relation réflexive est sérielle.",
            "(2) Une relation symétrique et transitive est euclidienne.",
            "(3) Une relation réflexive et euclidienne est une relation d'équivalence.",
            "(4) Une relation euclidienne n'est pas toujours symétrique.",
          ],
          preuve: "(1) w voit w. (2) Si w voit v et w voit u : par symétrie v voit w, et par transitivité v voit u. (3) La réflexivité est donnée. Symétrie : si w voit v, comme w voit aussi w, l'euclidianité donne que v voit w. Transitivité : si w voit v et v voit u, alors v voit w (symétrie) et v voit u, donc w voit u par euclidianité appliquée à v, qui voit à la fois w et u. (4) Le modèle w1 → w2, w2 → w2 est euclidien (le seul monde vu est w2, qui se voit) mais n'est pas symétrique : w2 ne voit pas w1.",
        },
        {
          b: "piege",
          titre: "symétrique et transitif ne veut pas dire réflexif",
          t: "On croit parfois qu'une relation symétrique et transitive est réflexive : si w voit v, v voit w, donc par transitivité w voit w. Le raisonnement n'est correct que pour les mondes qui voient quelqu'un. Un monde qui ne voit personne n'a aucune raison de se voir : la relation vide sur un monde est symétrique, transitive, mais pas réflexive. Il faut ajouter la sérialité.",
        },
        {
          b: "kripke",
          modele: eucl,
          formules: ["◇p", "□p", "◇p → □◇p"],
          titre: "Euclidienne sans être symétrique",
          legende: "w1 → w2 → w2. La relation est euclidienne : le seul monde vu de w1 ou de w2 est w2. Elle n'est ni réflexive ni symétrique. Elle est aussi sérielle et transitive : c'est la forme typique d'un cadre de croyance (système KD45, voir le chapitre « Axiomes et propriétés des cadres »), où w1 est une situation que personne ne considère plus comme possible.",
        },
        {
          b: "rem",
          t: "À chaque propriété correspond un axiome (la réflexivité à $□φ → φ$, la transitivité à $□φ → □□φ$, etc.) : la correspondance est l'objet du chapitre « Axiomes et propriétés des cadres ». Ici, on ne fait que reconnaître les propriétés sur un dessin.",
        },
      ],
    },
    {
      id: "validite",
      titre: "Validité : modèle, cadre, classe de cadres",
      blocs: [
        {
          b: "p",
          t: "Une formule est vraie *en un monde d'un modèle*. Pour parler de ce qui est vrai « partout », on peut généraliser à trois niveaux.",
        },
        {
          b: "def",
          titre: "validité",
          t: [
            "$φ$ est **vraie dans un modèle** M (ou valide dans M) quand elle est vraie en **tous** les mondes de M. On écrit M ⊨ φ.",
            "$φ$ est **valide dans un cadre** F quand elle est vraie dans **tous les modèles** qu'on peut construire sur F, c'est-à-dire pour toute valuation. On écrit F ⊨ φ.",
            "$φ$ est **valide dans une classe de cadres** C quand elle est valide dans **chaque** cadre de C. On écrit C ⊨ φ.",
            "$φ$ est **valide** tout court quand elle est valide dans la classe de **tous** les cadres. C'est la validité du système K.",
          ],
        },
        {
          b: "p",
          t: "Chaque niveau quantifie sur plus de choses que le précédent : un monde, puis tous les mondes d'un modèle, puis tous les modèles d'un cadre, puis tous les cadres d'une classe. Plus on quantifie, moins il y a de formules valides. Une formule valide dans une classe est valide dans toute sous-classe.",
        },
        {
          b: "def",
          titre: "satisfiable",
          t: "Une formule $φ$ est **satisfiable** dans une classe de cadres quand elle est vraie en un monde d'un modèle fondé sur un cadre de la classe. Elle est valide dans la classe si et seulement si sa négation $¬φ$ n'y est satisfiable nulle part : un **contre-modèle** de $φ$, c'est un modèle et un monde qui satisfont $¬φ$.",
        },
        {
          b: "kripke",
          modele: cadreA1,
          formules: ["□p → p", "p → □p"],
          titre: "□p → p dans un modèle",
          legende: "Le cadre est w1 → w2, w2 → w2 ; $p$ est vraie dans les deux mondes. Dans ce modèle, $□p → p$ est vraie en w1 et en w2 : la formule est vraie dans ce modèle.",
        },
        {
          b: "kripke",
          modele: cadreA2,
          formules: ["□p → p", "p → □p"],
          titre: "… mais pas dans le cadre",
          legende: "Même cadre, mais $p$ n'est vraie que dans w2. En w1, $□p$ est vraie (le seul monde vu, w2, vérifie $p$) alors que $p$ est fausse : $□p → p$ est fausse. La formule est vraie dans le modèle précédent, fausse dans celui-ci : elle n'est pas valide dans ce cadre. La raison : w1 ne se voit pas lui-même, la relation n'est pas réflexive.",
        },
        {
          b: "thm",
          nom: "stabilité de la validité dans un cadre",
          t: [
            "Soit F un cadre. L'ensemble des formules valides dans F est fermé :",
            "par **substitution** : si $φ$ est valide dans F, alors toute formule obtenue en remplaçant uniformément des variables par des formules l'est aussi ;",
            "par **modus ponens** : si $φ$ et $φ → ψ$ sont valides dans F, alors $ψ$ l'est ;",
            "par **nécessitation** : si $φ$ est valide dans F, alors $□φ$ l'est.",
          ],
          preuve: "Substitution : remplacer $p$ par une formule $χ$ revient à changer la valuation (on donne à $p$ l'ensemble des mondes où $χ$ est vraie) ; comme $φ$ est vraie sous toute valuation, la formule substituée l'est aussi. Modus ponens : en chaque monde de chaque modèle sur F, $φ$ et $φ → ψ$ sont vraies, donc $ψ$ aussi. Nécessitation : pour toute valuation, $φ$ est vraie en tous les mondes, donc en tous les successeurs de tout monde, donc $□φ$ est vraie partout.",
        },
        {
          b: "rem",
          t: "Dire qu'une formule est valide dans un cadre, c'est quantifier sur *toutes les valuations*, donc sur tous les sous-ensembles de $W$ : c'est un énoncé du second ordre sur le cadre. La correspondance entre axiomes et propriétés (chapitre « Axiomes et propriétés des cadres ») montre que, dans de nombreux cas, cet énoncé équivaut à une condition du premier ordre sur $R$.",
        },
        {
          b: "piege",
          titre: "la validité dans un modèle n'est pas stable par substitution",
          t: "Dans le premier modèle ci-dessus, la formule $p$ est vraie dans tout le modèle (elle est vraie en w1 et en w2). En remplaçant $p$ par $¬p$, on obtient pourtant une formule fausse dans tout le modèle. La stabilité par substitution est un fait du *cadre*, pas du modèle. C'est pourquoi la notion qui compte pour un système est la validité dans un cadre, ou dans une classe de cadres.",
        },
        {
          b: "def",
          titre: "classes de cadres et systèmes",
          t: "Les systèmes modaux usuels correspondent à des classes de cadres, qui sont définies par une propriété de la relation. Le système K est celui de tous les cadres, sans condition.",
        },
        {
          b: "cartes",
          items: [
            { titre: "K", t: "Tous les cadres." },
            { titre: "D (ou KD)", t: "Les cadres dont la relation est sérielle." },
            { titre: "T", t: "Les cadres dont la relation est réflexive." },
            { titre: "B", t: "Les cadres dont la relation est réflexive et symétrique." },
            { titre: "K4", t: "Les cadres dont la relation est transitive." },
            { titre: "K5", t: "Les cadres dont la relation est euclidienne." },
            { titre: "S4", t: "Les cadres dont la relation est réflexive et transitive (préordres)." },
            { titre: "S5", t: "Les cadres dont la relation est une équivalence." },
            { titre: "KD45", t: "Les cadres dont la relation est sérielle, transitive et euclidienne." },
          ],
        },
        {
          b: "p",
          t: "Dire « $φ$ est valide dans T » veut donc dire : $φ$ est vraie en tout monde, de tout modèle dont la relation est réflexive. On verra, dans le chapitre « Correction, complétude, décidabilité », que ces notions sémantiques coïncident avec ce qu'on peut démontrer dans les systèmes axiomatiques. Pour l'instant, on prend « valide dans T » dans ce sens sémantique.",
        },
        {
          b: "h",
          t: "La conséquence",
        },
        {
          b: "def",
          titre: "conséquence locale et globale",
          t: [
            "**Conséquence locale** : $Γ ⊨ φ$ quand, pour tout modèle et tout monde w, si toutes les formules de Γ sont vraies en w, alors $φ$ l'est aussi.",
            "**Conséquence globale** : $φ$ est conséquence globale de Γ quand, pour tout modèle, si toutes les formules de Γ sont vraies dans *tous* les mondes du modèle, alors $φ$ l'est aussi dans tous ses mondes.",
          ],
        },
        {
          b: "ex",
          titre: "p entraîne □p, mais seulement globalement",
          t: [
            "Globalement, $p$ a pour conséquence $□p$ : si $p$ est vraie dans tous les mondes d'un modèle, elle est vraie dans les successeurs de chaque monde, donc $□p$ l'est.",
            "Localement, non : un modèle où $p$ est vraie en w mais fausse en un successeur de w donne $w ⊨ p$ et $w ⊭ □p$.",
          ],
        },
        {
          b: "p",
          t: "Dans la suite du cours, « conséquence » désigne la conséquence locale, celle des exercices avec prémisses. Elle satisfait le théorème de la déduction : $Γ, φ ⊨ ψ$ si et seulement si $Γ ⊨ φ → ψ$. La conséquence globale, qui est utile pour les logiques de description, ne le satisfait pas.",
        },
      ],
    },
    {
      id: "horizon",
      titre: "L'horizon d'une formule",
      blocs: [
        {
          b: "p",
          t: "Pour savoir si $□p$ est vraie en w, on regarde les voisins de w et non le reste du modèle. Quelle part du modèle est utile pour une formule donnée ? La profondeur modale, définie dans le chapitre « Le langage modal », répond exactement.",
        },
        {
          b: "thm",
          nom: "horizon",
          t: "Soit une formule $φ$ de profondeur modale $n$ et un monde w. Sa valeur en w ne dépend que des mondes qu'on atteint depuis w en **au plus n pas**, de la valuation en ces mondes et de la relation entre eux. Deux modèles qui coïncident sur ces mondes donnent à $φ$ la même valeur en w.",
          preuve: "Par induction sur n. Pour n = 0, $φ$ n'a pas de modalité : sa valeur ne dépend que de la valuation en w. Supposons le résultat vrai pour n et soit $φ$ de profondeur n + 1. Les sous-formules de la forme $□ψ$ ou $◇ψ$ de $φ$ ont $ψ$ de profondeur au plus $n$ ; leur valeur en w ne dépend que de la valeur de $ψ$ aux successeurs de w. Or, pour chaque successeur v de w, la valeur de $ψ$ en v ne dépend que des mondes à au plus $n$ pas de v, donc à au plus n + 1 pas de w. Les parties de $φ$ sans modalité ne dépendent que de w. Le résultat suit.",
        },
        {
          b: "kripke",
          modele: serielle,
          formules: ["p", "◇p", "◇◇p", "□□p"],
          titre: "À quelle distance regarder ?",
          legende: "Dans w1 → w2 → w3 → w3, $p$ n'est vraie qu'en w3. $◇p$ est fausse en w1 (w2 ne vérifie pas $p$), $◇◇p$ y est vraie (deux pas jusqu'à w3). En w1, une formule de profondeur 1 ne voit que w1 et w2 ; la valeur de $◇◇p$, de profondeur 2, dépend aussi de w3.",
        },
        {
          b: "p",
          t: "Le théorème dit qu'on peut remplacer, dans un modèle, tout ce qui est à plus de $n$ pas de w sans changer la valeur des formules de profondeur $n$ en w. On l'emploie pour construire de petits contre-modèles : un monde, plus les mondes dont on a besoin à chaque pas.",
        },
        {
          b: "h",
          t: "Sous-modèle engendré et conséquence globale",
        },
        {
          b: "p",
          t: "Le **sous-modèle engendré** par un monde w est la restriction du modèle aux mondes qu'on atteint depuis w en un nombre quelconque de pas (zéro compris). Le théorème de l'horizon, appliqué à chaque formule, donne aussitôt que la valeur d'une formule en w, ou en tout monde du sous-modèle, y est la même que dans le modèle entier.",
        },
        {
          b: "thm",
          nom: "conséquence globale et conséquence locale",
          t: "Soit Γ⁺ l'ensemble des formules $φ$, $□φ$, $□□φ$, $□□□φ$… où $φ$ parcourt Γ (les formules de Γ, leurs nécessitations, les nécessitations de celles-ci, etc.). Alors $ψ$ est conséquence globale de Γ si et seulement si $ψ$ est conséquence locale de Γ⁺.",
          preuve: "Si $ψ$ est conséquence locale de Γ⁺ et que les formules de Γ sont vraies partout dans un modèle, alors toutes les formules de Γ⁺ sont vraies en tout monde, donc $ψ$ aussi. Réciproquement, supposons toutes les formules de Γ⁺ vraies en un monde w d'un modèle M. Dans le sous-modèle engendré par w, chaque formule $φ$ de Γ est vraie en chaque monde : un monde à n pas de w la vérifie parce que $φ$ précédée de n boîtes est vraie en w. La conséquence globale donne alors $ψ$ vraie partout dans ce sous-modèle, donc en w, donc en w dans M.",
        },
        {
          b: "h",
          t: "Construire un contre-modèle",
        },
        {
          b: "p",
          t: "Pour montrer qu'une formule n'est pas valide, on exhibe un modèle (donc un cadre, une valuation) et un monde où elle est fausse. On procède de haut en bas, en suivant la formule.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On part d'un monde w où la formule doit être fausse.",
            "Une implication $φ → ψ$ fausse demande $φ$ vraie et $ψ$ fausse en w.",
            "Un $□φ$ **faux** en w demande un successeur de w où $φ$ est fausse : on **crée** ce monde. Un $◇φ$ **vrai** demande un successeur où $φ$ est vraie : on le crée aussi.",
            "Un $□φ$ **vrai** en w et un $◇φ$ **faux** sont des *contraintes* : $φ$ doit être vraie (respectivement fausse) en **tous** les successeurs, y compris ceux qu'on a créés.",
            "On s'arrête quand tout est satisfait. On peut ajouter des arêtes et des mondes seulement si les contraintes le permettent.",
          ],
        },
        {
          b: "ex",
          titre: "□◇p → ◇□p",
          t: [
            "On veut un monde w1 où $□◇p$ est vraie et $◇□p$ fausse. Dire que $◇□p$ est fausse, c'est dire que *tout* successeur de w1 vérifie $¬□p$ ; dire que $□◇p$ est vraie, c'est dire que tout successeur vérifie $◇p$. Ce sont deux contraintes sur les successeurs de w1.",
            "Un seul successeur suffit : w2. Il doit vérifier $◇p$, donc voir un monde w3 où $p$ est vraie, et $¬□p$, donc voir un monde w4 où $p$ est fausse. Les mondes w3 et w4 n'ont pas de successeur et ne sont soumis à aucune contrainte.",
          ],
        },
        {
          b: "kripke",
          modele: { mondes: ["w1", "w2", "w3", "w4"], relations: { "": [["w1", "w2"], ["w2", "w3"], ["w2", "w4"]] }, valuation: { p: ["w3"] } },
          formules: ["□◇p", "◇□p", "□◇p → ◇□p"],
          titre: "Un contre-modèle de □◇p → ◇□p",
          legende: "En w1, le seul successeur est w2 : il voit w3 ($p$ vraie), donc $◇p$ y est vraie, et $□◇p$ l'est en w1. Mais w2 voit aussi w4 ($p$ fausse) : $□p$ y est fausse, donc $◇□p$ est fausse en w1. La formule, qu'on appelle l'axiome de McKinsey, n'est donc pas valide dans K.",
        },
        {
          b: "retenir",
          t: [
            "Un modèle de Kripke, c'est (W, R, V) ; un cadre, c'est (W, R). La vérité se définit en un monde, par induction ; $□$ regarde tous les successeurs, $◇$ en cherche un, $⥽$ vérifie $φ → ψ$ en chacun.",
            "Un monde sans successeur vérifie $□φ$ pour toute $φ$ et ne vérifie aucune $◇φ$.",
            "Valide dans un modèle, valide dans un cadre, valide dans une classe : on quantifie de plus en plus. Seule la validité de cadre est stable par substitution.",
            "La profondeur modale $n$ fixe l'horizon : seuls comptent les mondes à $n$ pas au plus.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "k01",
      niveau: 1,
      notions: ["verite", "modele"],
      type: "monde",
      modele: m1,
      formule: "p",
      monde: "w2",
      consigne: "Dans le modèle de quatre mondes (w1 voit w2 et w3 ; w2 voit w4 ; w3 se voit ; $p$ vraie en w2 et w3), la variable $p$ est-elle vraie au monde w2 ?",
    },
    {
      id: "k02",
      niveau: 1,
      notions: ["nec-pos"],
      type: "monde",
      modele: m1,
      formule: "◇q",
      monde: "w1",
      consigne: "Dans le même modèle ($q$ vraie en w3 et w4), $◇q$ est-elle vraie en w1 ?",
    },
    {
      id: "k03",
      niveau: 1,
      notions: ["nec-pos"],
      type: "monde",
      modele: m1,
      formule: "□p",
      monde: "w1",
      consigne: "$□p$ est-elle vraie en w1 ?",
    },
    {
      id: "k04",
      niveau: 1,
      notions: ["nec-pos", "sans-successeur"],
      type: "mondes",
      modele: m1,
      formule: "□p",
      consigne: "Touche tous les mondes où $□p$ est vraie. Que remarques-tu pour w4 ?",
      explication: "w4 ne voit aucun monde : $□p$ y est vraie à vide, que $p$ y soit vraie ou non (ici, $p$ est fausse en w4).",
    },
    {
      id: "k05",
      niveau: 1,
      notions: ["sans-successeur"],
      type: "mondes",
      modele: m1,
      formule: "□⊥",
      consigne: "En quels mondes $□⊥$ est-elle vraie ?",
    },
    {
      id: "k06",
      niveau: 1,
      notions: ["sans-successeur", "nec-pos"],
      type: "mondes",
      modele: m1,
      formule: "◇⊤",
      consigne: "En quels mondes $◇⊤$ (« il y a un monde accessible ») est-elle vraie ?",
    },
    {
      id: "k07",
      niveau: 1,
      notions: ["cadre", "modele"],
      type: "qcm",
      question: "Qu'est-ce qui distingue un modèle de Kripke d'un cadre ?",
      options: [
        { t: "Le modèle ajoute au cadre une valuation des variables.", juste: true, pourquoi: "Le cadre est (W, R) ; le modèle est (W, R, V), avec V qui donne les mondes où chaque variable est vraie." },
        { t: "Le cadre est plus grand que le modèle.", pourquoi: "Ils ont les mêmes mondes et la même relation ; il n'y a pas de comparaison de taille." },
        { t: "Le modèle n'a pas de relation d'accessibilité.", pourquoi: "Au contraire, la relation fait partie du cadre, donc du modèle." },
      ],
    },
    {
      id: "k08",
      niveau: 1,
      notions: ["verite"],
      type: "vraifaux",
      affirmation: "Dans un modèle, la formule $p ∧ q$ est vraie en un monde quand $p$ et $q$ y sont vraies toutes les deux.",
      juste: true,
      pourquoi: "Les connecteurs classiques agissent monde par monde, comme dans une table de vérité. Seules les modalités regardent les autres mondes.",
    },
    {
      id: "k48",
      niveau: 2,
      notions: ["nec-pos", "verite"],
      type: "formaliser",
      phrase: "Il y a un monde accessible où p est vraie et q fausse.",
      dictionnaire: { p: "La phrase p est vraie.", q: "La phrase q est vraie." },
      attendue: "◇(p ∧ ¬q)",
      l: "modale",
    },
    {
      id: "k49",
      niveau: 2,
      notions: ["sans-successeur"],
      type: "formaliser",
      phrase: "Ce monde ne voit aucun monde (aucun monde n'est accessible depuis lui).",
      dictionnaire: { p: "La phrase p est vraie." },
      attendue: "□⊥",
      l: "modale",
    },
    {
      id: "k52",
      niveau: 2,
      notions: ["satisfiabilite"],
      type: "vraifaux",
      affirmation: "Une formule est valide dans K si et seulement si sa négation n'est satisfiable en aucun monde d'aucun modèle.",
      juste: true,
      pourquoi: "Valide signifie vraie en tout monde de tout modèle. Sa négation est alors fausse partout, donc insatisfiable ; et réciproquement. C'est ce qui justifie la recherche d'un contre-modèle : il montre que la négation est satisfiable.",
    },
    {
      id: "k09",
      niveau: 2,
      notions: ["nec-pos"],
      type: "mondes",
      modele: m1,
      formule: "◇□p",
      consigne: "En quels mondes de ce modèle $◇□p$ est-elle vraie ?",
    },
    {
      id: "k10",
      niveau: 2,
      notions: ["nec-pos"],
      type: "mondes",
      modele: m1,
      formule: "◇◇q",
      consigne: "En quels mondes $◇◇q$ est-elle vraie ?",
    },
    {
      id: "k11",
      niveau: 2,
      notions: ["nec-pos", "verite"],
      type: "monde",
      modele: m1,
      formule: "□(p → q)",
      monde: "w1",
      consigne: "$□(p → q)$ est-elle vraie en w1 (il faut regarder $p → q$ en w2 puis en w3) ?",
    },
    {
      id: "k13",
      niveau: 2,
      notions: ["stricte-sem"],
      type: "mondes",
      modele: stricte,
      formule: "q ⥽ p",
      consigne: "Dans le même modèle, en quels mondes $q ⥽ p$ est-elle vraie ?",
    },
    {
      id: "k14",
      niveau: 2,
      notions: ["proprietes", "cadre"],
      type: "cadre",
      modele: equiv,
      consigne: "Les trois mondes se voient tous, chacun lui-même compris. Quelles propriétés a la relation ?",
    },
    {
      id: "k15",
      niveau: 2,
      notions: ["proprietes"],
      type: "cadre",
      modele: eucl,
      consigne: "w1 voit w2, et w2 se voit lui-même. Quelles propriétés a la relation ? (Attention : elle est euclidienne sans être symétrique.)",
    },
    {
      id: "k16",
      niveau: 2,
      notions: ["proprietes"],
      type: "cadre",
      modele: transitif,
      consigne: "w1 voit w2 et w3, w2 voit w3. Quelles propriétés a la relation ?",
    },
    {
      id: "k17",
      niveau: 2,
      notions: ["sans-successeur"],
      type: "qcm",
      question: "En un monde qui ne voit aucun monde, que valent $□p$ et $◇p$ ?",
      options: [
        { t: "$□p$ est vraie et $◇p$ est fausse, pour toute formule $p$.", juste: true, pourquoi: "$□p$ demande que $p$ soit vraie dans tous les successeurs : condition satisfaite à vide. $◇p$ demande un successeur où $p$ est vraie : il n'y en a pas." },
        { t: "$□p$ et $◇p$ sont toutes deux fausses.", pourquoi: "$□p$ ne peut être fausse qu'en présence d'un successeur où $p$ est fausse : il n'y en a pas." },
        { t: "$□p$ et $◇p$ ont la valeur de $p$.", pourquoi: "Les modalités ne regardent que les successeurs, pas le monde lui-même." },
        { t: "$□p$ est fausse et $◇p$ est vraie.", pourquoi: "C'est l'inverse : sans successeur, le « pour tout » est vrai, le « il existe » faux." },
      ],
    },
    {
      id: "k18",
      niveau: 2,
      notions: ["consequence", "validite-modele"],
      type: "vraifaux",
      affirmation: "Si $p$ est vraie dans tous les mondes d'un modèle, alors $□p$ l'est aussi.",
      juste: true,
      pourquoi: "$□p$ est vraie en un monde quand $p$ est vraie dans ses successeurs ; or $p$ est vraie partout. Ce n'est pas valable pour la conséquence locale, mais c'est le cas de la validité dans un modèle (la conséquence globale).",
    },
    {
      id: "k50",
      niveau: 3,
      notions: ["stricte-sem", "nec-pos"],
      type: "formaliser",
      phrase: "Dans tous les mondes accessibles, si p est vraie alors q l'est aussi.",
      dictionnaire: { p: "La phrase p est vraie.", q: "La phrase q est vraie." },
      attendue: "□(p → q)",
      l: "modale",
    },
    {
      id: "k51",
      niveau: 3,
      notions: ["satisfiabilite", "contre-modele"],
      type: "vraifaux",
      affirmation: "La formule $□p ∧ ◇¬p$ est satisfiable dans K.",
      juste: false,
      pourquoi: "$◇¬p$ demande un successeur où $p$ est fausse, alors que $□p$ demande que $p$ soit vraie en tous les successeurs : les deux sont incompatibles. La formule est donc insatisfiable, et sa négation $¬(□p ∧ ◇¬p)$ est valide dans K.",
    },
    {
      id: "k53",
      niveau: 3,
      notions: ["sous-modele", "horizon"],
      type: "mondes",
      modele: deuxPieces,
      formule: "□p",
      consigne: "Le modèle a deux morceaux séparés : w1 → w2 et w3 → w4, avec $p$ vraie en w2 seulement. Touche les mondes où $□p$ est vraie. La valeur en w1 dépend-elle de w3 et de w4 ?",
      explication: "En w1, le seul successeur (w2) vérifie $p$ ; en w3, le seul successeur (w4) ne la vérifie pas ; en w2 et w4, qui n'ont pas de successeur, $□p$ est vraie à vide. La valeur en w1 ne dépend que du sous-modèle engendré par w1, {w1, w2}.",
    },
    {
      id: "k19",
      niveau: 3,
      notions: ["validite-modele", "validite-cadre"],
      type: "mondes",
      modele: cadreA2,
      formule: "□p → p",
      consigne: "Le cadre est w1 → w2, w2 → w2, avec $p$ vraie en w2 seulement. En quels mondes $□p → p$ est-elle vraie ? Que dire de sa validité dans ce modèle, puis dans ce cadre ?",
      explication: "La formule est fausse en w1, donc elle n'est pas valide dans ce modèle ; elle ne l'est donc pas non plus dans le cadre. Avec la valuation de $p$ vraie partout (voir le cours), elle serait vraie dans le modèle, mais cela ne prouve rien pour le cadre.",
    },
    {
      id: "k20",
      niveau: 3,
      notions: ["validite-cadre"],
      type: "vraifaux",
      affirmation: "Si une formule est vraie dans un modèle, elle est valide dans son cadre.",
      juste: false,
      pourquoi: "Valide dans un cadre signifie vraie sous toute valuation. Une seule valuation ne suffit pas : $□p → p$ est vraie dans un modèle où $p$ est vraie partout, mais pas valide dans le cadre.",
    },
    {
      id: "k22",
      niveau: 3,
      notions: ["validite-classe", "validite-cadre"],
      type: "valide-modal",
      formule: "□p → p",
      systeme: "K",
      consigne: "Et dans la classe de tous les cadres (le système K) ? Sinon, construis le contre-modèle.",
    },
    {
      id: "k23",
      niveau: 3,
      notions: ["validite-classe", "sans-successeur"],
      type: "valide-modal",
      formule: "□p → ◇p",
      systeme: "K",
      consigne: "Dans K, la formule $□p → ◇p$ est-elle valide ? Sinon, construis un contre-modèle (pense à un monde sans issue).",
    },
    {
      id: "k25",
      niveau: 3,
      notions: ["sans-successeur", "contre-modele"],
      type: "construire-kripke",
      vraies: ["□⊥", "p"],
      fausses: [],
      consigne: "Construis un modèle et un monde où $□⊥$ et $p$ sont vraies à la fois.",
    },
    {
      id: "k26",
      niveau: 3,
      notions: ["sans-successeur", "contre-modele"],
      type: "construire-kripke",
      vraies: ["□p", "□¬p"],
      fausses: [],
      consigne: "Construis un modèle et un monde où $□p$ et $□¬p$ sont vraies ensemble. Combien de mondes te faut-il ?",
    },
    {
      id: "k27",
      niveau: 3,
      notions: ["contre-modele", "validite-cadre"],
      type: "construire-kripke",
      vraies: ["◇p"],
      fausses: ["□◇p"],
      consigne: "Construis un modèle et un monde où $◇p$ est vraie mais $□◇p$ fausse (pour qu'un monde vu ne voie pas de monde où $p$ est vraie).",
    },
    {
      id: "k28",
      niveau: 3,
      notions: ["consequence"],
      type: "valide-modal",
      formule: "□(p ∨ q)",
      premisses: ["□p"],
      systeme: "K",
      consigne: "Peut-on conclure $□(p ∨ q)$ à partir de $□p$ ? Cette conséquence locale est-elle valide dans K ?",
    },
    {
      id: "k29",
      niveau: 3,
      notions: ["consequence"],
      type: "valide-modal",
      formule: "□p",
      premisses: ["p"],
      systeme: "S5",
      consigne: "Peut-on conclure $□p$ à partir de $p$ ? Cette conséquence locale est-elle valide dans S5 ? Sinon, construis un contre-modèle.",
    },
    {
      id: "k30",
      niveau: 3,
      notions: ["horizon"],
      type: "mondes",
      modele: serielle,
      formule: "◇◇p",
      consigne: "Dans w1 → w2 → w3 → w3 ($p$ vraie en w3 seulement), en quels mondes $◇◇p$ est-elle vraie ?",
    },
    {
      id: "k31",
      niveau: 3,
      notions: ["horizon"],
      type: "vraifaux",
      affirmation: "Pour savoir si $□□p$ est vraie en un monde w, il suffit de regarder les mondes à au plus deux pas de w.",
      juste: true,
      pourquoi: "$□□p$ a pour profondeur modale 2 : sa valeur en w ne dépend que des mondes atteints en au plus deux pas (théorème de l'horizon).",
    },
    {
      id: "k33",
      niveau: 4,
      notions: ["contre-modele", "nec-pos"],
      type: "construire-kripke",
      vraies: ["□p"],
      fausses: ["□□p"],
      consigne: "Construis un modèle et un monde où $□p$ est vraie et $□□p$ fausse (aucune transitivité ne doit être imposée). Combien de mondes te faut-il au minimum ?",
    },
    {
      id: "k34",
      niveau: 4,
      notions: ["contre-modele", "validite-classe"],
      type: "construire-kripke",
      vraies: ["◇p"],
      fausses: ["□◇p"],
      systeme: "S4",
      consigne: "Construis un modèle réflexif et transitif (un cadre de S4) et un monde où $◇p$ est vraie et $□◇p$ fausse.",
    },
    {
      id: "k39",
      niveau: 4,
      notions: ["consequence", "sans-successeur"],
      type: "valide-modal",
      formule: "□p",
      premisses: ["□⊥"],
      systeme: "K",
      consigne: "Un monde sans issue vérifie $□⊥$. Peut-on en conclure $□p$ pour tout $p$ ? Cette conséquence locale est-elle valide dans K ?",
    },
    {
      id: "k40",
      niveau: 4,
      notions: ["validite-cadre", "validite-classe"],
      type: "qcm",
      question: "Quelle formule est valide dans K, c'est-à-dire sur tous les cadres ?",
      options: [
        { t: "$□(p → q) → (□p → □q)$", juste: true, pourquoi: "C'est l'axiome K : si $p → q$ est vraie dans tous les successeurs et $p$ aussi, alors $q$ l'est dans tous." },
        { t: "$□p → p$", pourquoi: "Elle suppose la réflexivité (système T)." },
        { t: "$□p → ◇p$", pourquoi: "Elle suppose la sérialité : un monde sans issue la falsifie." },
        { t: "$◇p → □◇p$", pourquoi: "Elle suppose que la relation soit euclidienne." },
      ],
    },
    {
      id: "k41",
      niveau: 4,
      notions: ["horizon", "validite-cadre"],
      type: "qcm",
      question: "Pourquoi, si $φ$ est de profondeur $n$, peut-on ignorer dans un modèle les mondes à plus de $n$ pas de w pour évaluer $φ$ en w ?",
      options: [
        { t: "Chaque modalité ne regarde que les successeurs immédiats : $n$ modalités imbriquées font au plus $n$ pas.", juste: true, pourquoi: "C'est le théorème de l'horizon." },
        { t: "Parce que les mondes lointains sont impossibles.", pourquoi: "Ils ne sont pas impossibles : ils sont simplement hors de portée de la formule." },
        { t: "Parce que la relation est transitive.", pourquoi: "Le théorème vaut pour toute relation, sans condition." },
      ],
    },
    {
      id: "k42",
      niveau: 5,
      notions: ["validite-cadre", "validite-classe"],
      type: "vraifaux",
      affirmation: "Une formule qui est vraie dans tous les modèles d'un cadre F (c'est-à-dire valide dans F) est vraie en tout monde de tout modèle de F, même si l'on remplace ses variables par d'autres formules.",
      juste: true,
      pourquoi: "C'est la stabilité par substitution : remplacer une variable par une formule revient à changer la valuation, et la formule est valide pour toute valuation.",
    },
    {
      id: "k55",
      niveau: 4,
      notions: ["sous-modele"],
      type: "vraifaux",
      affirmation: "Si l'on supprime d'un modèle tous les mondes qu'on ne peut pas atteindre depuis w, la valeur en w de toute formule modale reste la même.",
      juste: true,
      pourquoi: "C'est le sous-modèle engendré par w : une formule de profondeur n ne regarde que les mondes à au plus n pas, et ces mondes sont tous conservés. Attention : la valeur ne resterait pas la même si l'on supprimait un monde atteignable.",
    },
    {
      id: "k43",
      niveau: 5,
      notions: ["validite-modele", "validite-cadre"],
      type: "vraifaux",
      affirmation: "Le schéma $□φ → □□φ$ est valide sur le cadre w1 → w2, w2 → w2.",
      juste: true,
      pourquoi: "La relation est transitive (w1 voit w2, qui voit w2, et w1 voit bien w2). Directement : si $□φ$ est vraie en w1, $φ$ l'est en w2, donc $□φ$ aussi (le seul successeur de w2 est w2), donc $□□φ$ est vraie en w1 ; en w2, $□φ$ donne $φ$ en w2, donc $□□φ$.",
    },
    {
      id: "k44",
      niveau: 5,
      notions: ["proprietes", "cadre"],
      type: "cadre",
      modele: symetrique,
      consigne: "w1 voit w2 et réciproquement, w2 voit w3 et réciproquement. Quelles propriétés a la relation ? (Elle est symétrique ; est-elle transitive ?)",
    },
    {
      id: "k45",
      niveau: 5,
      notions: ["proprietes", "cadre"],
      type: "cadre",
      modele: reflexif,
      consigne: "Quelles propriétés a la relation de ce modèle (w1 se voit, voit w2 et w3 ; w2 et w3 se voient eux-mêmes) ?",
    },
    {
      id: "k47",
      niveau: 5,
      notions: ["consequence", "contre-modele"],
      type: "valide-modal",
      formule: "□p",
      premisses: ["◇□p"],
      systeme: "S4",
      consigne: "Et dans S4 ? Sinon, construis un contre-modèle réflexif et transitif.",
    },
    {
      id: "k54",
      niveau: 5,
      notions: ["consequence", "sous-modele"],
      type: "qcm",
      question: "On sait que $p$ a pour conséquence globale $□p$. Quel ensemble de prémisses locales traduit la prémisse globale $p$ pour conclure $□p$ ?",
      options: [
        { t: "L'ensemble des formules $p$, $□p$, $□□p$, $□□□p$… (autant de $□$ qu'on veut).", juste: true, pourquoi: "Une prémisse globale est vraie en tout monde atteignable de w, à un, deux, trois pas… : cela revient à demander $p$ précédée d'autant de $□$ qu'on veut." },
        { t: "La seule formule $p$.", pourquoi: "$p ⊨ □p$ n'est pas une conséquence locale : $p$ peut être vraie en w et fausse chez un successeur." },
        { t: "La seule formule $□p$.", pourquoi: "Elle donne $□p$ trivialement, mais elle ne traduit pas la prémisse : elle ne dit rien des mondes à deux pas ou plus." },
        { t: "Les formules $p$, $◇p$, $◇◇p$, $◇◇◇p$…", pourquoi: "Elles disent qu'il existe des trajets menant à des mondes où $p$ est vraie, non que $p$ soit vraie partout." },
      ],
    },
  ],
};
