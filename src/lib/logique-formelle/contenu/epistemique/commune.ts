import type { Chapitre, ModeleSaisi } from "../types";

/** Les couples d'une relation d'équivalence donnée par ses classes (réflexivité comprise). */
const classes = (cl: string[][]): [string, string][] => cl.flatMap((c) => c.flatMap((x) => c.map((y) => [x, y] as [string, string])));

/**
 * Trois mondes en chaîne. $a$ ne distingue pas w1 de w2 ; $b$ ne distingue pas w2 de w3. $p$ est vraie en w1 et w2.
 * En w1 : $a$ et $b$ savent $p$ (savoir partagé), mais $a$ ne sait pas que $b$ le sait.
 */
const chaine3: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "K:a": classes([["w1", "w2"], ["w3"]]), "K:b": classes([["w1"], ["w2", "w3"]]) },
  valuation: { p: ["w1", "w2"] },
};

/** Quatre mondes en chaîne ; $p$ est fausse seulement en w4 : E p et E E p sont vraies en w1, pas E E E p. */
const chaine4: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { "K:a": classes([["w1", "w2"], ["w3", "w4"]]), "K:b": classes([["w1"], ["w2", "w3"], ["w4"]]) },
  valuation: { p: ["w1", "w2", "w3"] },
};

/** Cinq mondes, deux composantes connexes : {w1, w2} et {w3, w4, w5}. $p$ est fausse seulement en w5. */
const composantes: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4", "w5"],
  relations: { "K:a": classes([["w1", "w2"], ["w3"], ["w4", "w5"]]), "K:b": classes([["w1"], ["w2"], ["w3", "w4"], ["w5"]]) },
  valuation: { p: ["w1", "w2", "w3", "w4"] },
};

/** Savoir distribué : $a$ sait $p$, $b$ sait $p → q$ ; ni l'un ni l'autre ne sait $q$. Monde réel : w1. */
const distribue: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { "K:a": classes([["w1", "w2"], ["w3", "w4"]]), "K:b": classes([["w1", "w3", "w4"], ["w2"]]) },
  valuation: { p: ["w1", "w2"], q: ["w1", "w3"] },
};

/** Deux mondes : $a$ ne les distingue pas, $b$ les distingue. $p$ est vraie en w1. */
const dissymetrie: ModeleSaisi = {
  mondes: ["w1", "w2"],
  relations: { "K:a": classes([["w1", "w2"]]), "K:b": classes([["w1"], ["w2"]]) },
  valuation: { p: ["w1"] },
};

/**
 * Les deux généraux. mk = « exactement k messages sont arrivés ». $p$ = « le premier message est arrivé ».
 * Le général $a$ envoie les messages 1 et 3, $b$ le message 2 ; l'émetteur d'un message ne sait pas s'il est arrivé.
 */
const generaux: ModeleSaisi = {
  mondes: ["m0", "m1", "m2", "m3"],
  relations: { "K:a": classes([["m0", "m1"], ["m2", "m3"]]), "K:b": classes([["m0"], ["m1", "m2"], ["m3"]]) },
  valuation: { p: ["m1", "m2", "m3"] },
};

/** La réunion des deux relations de chaine3, lue comme une seule relation : réflexive et symétrique, pas transitive. */
const reunion: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": classes([["w1", "w2"], ["w2", "w3"]]).concat([["w1", "w1"]]).filter((c, i, t) => t.findIndex((d) => d[0] === c[0] && d[1] === c[1]) === i) },
  valuation: { p: ["w1", "w2"] },
};

export const commune: Chapitre = {
  id: "commune",
  titre: "Connaissance commune et distribuée",
  resume: "Ce que tous savent, ce que chacun sait que tous savent, à l'infini ; ce que le groupe saurait en mettant ses savoirs en commun ; les généraux qui ne peuvent pas se coordonner.",
  notions: [
    { id: "partage", nom: "Le savoir partagé E : « tout le monde sait »" },
    { id: "niveaux", nom: "Les niveaux du savoir mutuel et leur hiérarchie stricte" },
    { id: "chemins", nom: "Le savoir commun C : sémantique par chemins et clôture transitive" },
    { id: "composantes", nom: "Le savoir commun en S5 : composantes connexes et partitions" },
    { id: "commun", nom: "Le savoir commun : définition et lecture" },
    { id: "proprietes-c", nom: "Les propriétés logiques de C" },
    { id: "point-fixe", nom: "L'axiome du point fixe" },
    { id: "induction", nom: "La règle d'induction" },
    { id: "expressivite", nom: "C n'est pas définissable : non-compacité, complexité" },
    { id: "distribue", nom: "Le savoir distribué D : le savoir qu'on aurait en mettant tout en commun" },
    { id: "attaque", nom: "Les attaquants coordonnés" },
    { id: "lewis", nom: "Lewis : conventions et savoir commun" },
    { id: "aumann", nom: "Aumann : on ne peut pas être d'accord pour ne pas l'être" },
    { id: "homonymes-ep", nom: "E_G, C_G, D_G : ne pas les confondre avec E!, E de CTL, axiome D" },
  ],
  sections: [
    {
      id: "partage",
      titre: "Du savoir de chacun au savoir de tous",
      blocs: [
        {
          b: "p",
          t: "Un opérateur $K_a φ$ parle d'un seul agent à la fois : la logique des chapitres précédents sait dire ce que $a$ sait, ce que $b$ sait, et même ce que $a$ sait de ce que $b$ sait (voir le chapitre « Plusieurs agents »). Mais beaucoup de situations réelles ne concernent pas un agent, elles concernent un **groupe**. Un feu passe au rouge à un carrefour : chaque conducteur sait ce que le rouge signifie, et cela ne suffit pas pour que tout le monde s'arrête sans crainte. Il faut encore que chacun sache que les autres le savent, qu'ils savent que chacun le sait, et ainsi de suite. Ce chapitre donne un langage précis pour ces savoirs de groupe.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tout le monde sait : $E_G φ$", t: "Chacun sait $φ$, chacun de son côté, sans forcément savoir que les autres le savent. Chaque conducteur sait ce que veut dire le feu rouge." },
            { titre: "Savoir commun : $C_G φ$", t: "Chacun sait $φ$, sait que les autres le savent, sait qu'ils savent qu'il le sait, et ainsi de suite sans fin. C'est ce que crée une annonce faite à voix haute devant tous." },
            { titre: "Savoir distribué : $D_G φ$", t: "Personne, peut-être, ne sait $φ$ ; mais le groupe le saurait en mettant tout en commun. Deux enquêteurs détiennent chacun une moitié de l'indice." },
          ],
        },
        {
          b: "p",
          t: "Ces trois images servent de fil : les sections suivantes donnent à chaque opérateur sa lecture, sa définition exacte et ses propriétés, et développent ces exemples.",
        },
        {
          b: "def",
          titre: "groupe d'agents",
          t: "Un **groupe** est un ensemble fini et non vide $G$ d'agents. On le note en indice, en énumérant ses membres : $E_{a,b} φ$ parle du groupe formé de $a$ et de $b$. Dans les énoncés généraux, on écrit simplement $G$ pour un groupe quelconque. Le groupe réduit à un seul agent $a$ s'écrit simplement $a$ en indice.",
        },
        {
          b: "def",
          titre: "savoir partagé (savoir mutuel de premier niveau)",
          t: [
            "$E_G φ$ se lit « tout le monde dans $G$ sait que $φ$ » (en anglais *everybody knows*). Sa clause de vérité, dans un modèle dont la relation de l'agent $a$ est notée *R_a* :",
            "$w ⊨ E_G φ$ quand $w ⊨ K_a φ$ pour **chaque** agent $a$ de $G$ ; autrement dit, quand $φ$ est vraie en tout monde $v$ tel que *w R_a v* pour **au moins un** agent $a$ de $G$.",
          ],
        },
        {
          b: "piege",
          titre: "E_G n'est ni E!, ni le E de la CTL, ni la proposition E",
          t: "Dans $E_G φ$, la lettre E vient de *everybody* (« tout le monde ») et l'indice $G$ est un **groupe d'agents** ; $E_G$ est un opérateur de savoir. Il n'a rien de commun avec **E!** (« existe », logique libre), ni avec le **E** de la CTL (« il existe un chemin »), ni avec la proposition **E** d'Aristote (« aucun $S$ n'est $P$ »). Retiens aussi que $E_G φ$ est le **premier niveau** seulement du savoir de groupe : tout le monde sait $φ$, sans que chacun sache que les autres le savent."
        },
        {
          b: "p",
          t: "La seconde formulation est la plus instructive. Un monde que *quelqu'un* du groupe ne peut pas écarter est un monde que le groupe, pris comme un tout, ne peut pas écarter. Donc $E_G$ est la nécessité (le « boîte ») de la **réunion** des relations *R_a* pour $a ∈ G$. C'est un opérateur modal normal : l'axiome de distribution et la règle de nécessitation lui sont valides. En revanche, il n'hérite pas de toutes les propriétés des $K_a$, comme on va le voir.",
        },
        {
          b: "thm",
          nom: "E est la conjonction des savoirs individuels",
          t: "Pour tout groupe $G$ et toute formule $φ$, la formule $E_G φ$ est équivalente à la conjonction des $K_a φ$ pour $a ∈ G$. En particulier, $E_{a,b} φ ↔ (K_a φ ∧ K_b φ)$ est valide, et $E_a φ ↔ K_a φ$.",
          preuve: "C'est la première moitié de la clause de vérité : $w ⊨ E_G φ$ si et seulement si, pour tout $a ∈ G$, $φ$ est vraie en tous les mondes *R_a*-accessibles depuis w, c'est-à-dire si et seulement si $w ⊨ K_a φ$ pour tout $a ∈ G$.",
        },
        {
          b: "kripke",
          modele: chaine3,
          formules: ["p", "K_a p", "K_b p", "E_{a,b} p", "K_a K_b p", "E_{a,b} E_{a,b} p"],
          titre: "Trois mondes en chaîne",
          legende: "$a$ ne distingue pas w1 de w2, $b$ ne distingue pas w2 de w3. $p$ est vraie en w1 et w2. En w1, $a$ sait $p$ ($K_a p$) et $b$ le sait aussi : $E_{a,b} p$ est vraie. Mais $K_a K_b p$ est fausse en w1 : $a$ ne peut pas exclure w2, où $b$ ne sait pas $p$ (il y considère w3, où $p$ est fausse). Touche chaque formule en w1.",
        },
        {
          b: "piege",
          titre: "« Tout le monde sait » n'est pas « tout le monde sait que tout le monde sait »",
          t: "En S5, $E_G φ → φ$ est valide (chaque $K_a$ est factif), mais $E_G φ → E_G E_G φ$ ne l'est pas : le modèle précédent le réfute. L'introspection positive de chaque agent ($K_a φ → K_a K_a φ$) ne se transmet pas à $E$, parce que savoir que $φ$ n'implique pas de savoir ce que les *autres* savent. C'est précisément ce trou que le savoir commun va combler.",
        },
        {
          b: "rem",
          t: "La littérature parle aussi de **savoir mutuel** (*mutual knowledge*), notamment en linguistique et en philosophie du langage (Schiffer, 1972 ; Clark et Marshall, 1981), souvent pour désigner ce que nous appelons $E_G$ ou l'une de ses itérations. Le mot « commun » (*common knowledge*) est réservé à l'itération complète, objet de la section suivante.",
        },
      ],
    },
    {
      id: "niveaux",
      titre: "Les niveaux du savoir mutuel",
      blocs: [
        {
          b: "p",
          t: "Puisque $E_G φ$ est elle-même une formule, on peut lui appliquer $E_G$ de nouveau : « tout le monde sait que tout le monde sait que $φ$ », et ainsi de suite.",
        },
        {
          b: "def",
          titre: "niveau k du savoir mutuel",
          t: [
            "On note *E_G^k φ* la formule obtenue en écrivant $E_G$ exactement $k$ fois devant $φ$ : *E_G^1 φ* est $E_G φ$, *E_G^2 φ* est $E_G E_G φ$, *E_G^3 φ* est $E_G E_G E_G φ$, et ainsi de suite ; autrement dit, *E_G^{k+1} φ* est $E_G$ suivi de *E_G^k φ*. On dit que $φ$ est un savoir mutuel **de niveau k** pour $G$ quand *E_G^k φ* est vraie.",
            "Le niveau $k$ regarde tous les enchaînements de $k$ agents de $G$ : $E_{a,b} E_{a,b} φ$ contient $K_a K_a φ$, $K_a K_b φ$, $K_b K_a φ$ et $K_b K_b φ$, pas seulement l'alternance.",
          ],
        },
        {
          b: "p",
          t: "Chaque niveau en implique-t-il un autre ? Dans le sens descendant, oui, du moins pour des agents dont le savoir est factif : *E_G^{k+1} φ → E_G^k φ* est valide en S5, puisque chaque relation y est réflexive. Dans le sens montant, jamais : monter d'un niveau demande une information nouvelle. C'est le contenu du théorème suivant.",
        },
        {
          b: "thm",
          nom: "la hiérarchie est stricte",
          t: "Soit un groupe $G$ d'au moins deux agents. Pour tout k ≥ 1, il existe un modèle S5 et un monde où *E_G^k p* est vraie et *E_G^{k+1} p* est fausse.",
          preuve: [
            "Soit $a$ et $b$ deux agents de $G$ (les autres agents, s'il y en a, ont la même relation que $a$). On prend k + 2 mondes $w_0$, …, $w_{k+1}$ en chaîne : $a$ ne distingue pas $w_0$ de $w_1$, $b$ ne distingue pas $w_1$ de $w_2$, $a$ ne distingue pas $w_2$ de $w_3$, et ainsi de suite en alternant. Chaque relation est une relation d'équivalence. La variable $p$ est vraie partout sauf en $w_{k+1}$.",
            "Les relations étant réflexives, les mondes atteints en au plus $j$ pas depuis $w_0$ sont exactement $w_0, …, w_j$. Or *E_G^j p* est vraie en $w_0$ si et seulement si $p$ est vraie en tous ces mondes, c'est-à-dire si et seulement si j ≤ k (le premier monde où $p$ est fausse est $w_{k+1}$). Donc *E_G^k p* est vraie en $w_0$ et *E_G^{k+1} p* est fausse.",
          ],
        },
        {
          b: "kripke",
          modele: chaine4,
          formules: ["p", "E_{a,b} p", "E_{a,b} E_{a,b} p", "E_{a,b} E_{a,b} E_{a,b} p", "C_{a,b} p"],
          titre: "Deux niveaux, pas trois",
          legende: "La chaîne du théorème pour k = 2 : quatre mondes, $p$ fausse en w4. En w1, $E_{a,b} p$ et $E_{a,b} E_{a,b} p$ sont vraies, mais $E_{a,b} E_{a,b} E_{a,b} p$ est fausse : de w1, trois pas mènent à w4. Chaque niveau supplémentaire recule d'un monde.",
        },
        {
          b: "ex",
          titre: "les sages qui se croisent",
          t: "Trois amis lisent chacun, de leur côté, la même annonce de grève. Tous savent qu'il y a grève : niveau 1. Mais aucun ne sait que les autres l'ont lue, car l'annonce était privée : le niveau 2 est faux. À l'inverse, si l'annonce est lue à voix haute devant eux trois, chacun sait que les autres l'entendent, sait que les autres savent qu'il l'entend, et ainsi de suite : tous les niveaux sont acquis d'un coup. La différence entre les deux scènes n'est pas ce que chacun *sait de la grève*, c'est ce que chacun sait *du savoir des autres*.",
        },
        {
          b: "retenir",
          t: [
            "$E_G$ est la nécessité de la réunion des relations des membres de $G$ : $E_G φ$ équivaut à $K_a φ$ pour tout $a ∈ G$.",
            "$E_G$ ne se transmet pas : $E_G φ → E_G E_G φ$ n'est pas valide.",
            "Les niveaux *E_G^k φ* forment une hiérarchie **stricte** : pour tout $k$, un modèle sépare le niveau $k$ du niveau k + 1.",
          ],
        },
      ],
    },
    {
      id: "commun",
      titre: "Le savoir commun",
      blocs: [
        {
          b: "histoire",
          titre: "d'une convention au savoir commun",
          t: [
            "L'idée est apparue en philosophie avec David Lewis, dans *Convention : A Philosophical Study* (1969). Pour Lewis, une convention (rouler à droite, appeler « chaise » une chaise) est une régularité de comportement que chacun suit parce qu'il s'attend à ce que les autres la suivent, et cela doit être connu de tous, de tous les niveaux. Lewis s'inspire des problèmes de coordination de Thomas Schelling (*The Strategy of Conflict*, 1960). La même année, Friedell étudie en sociologie la « conscience partagée » (*shared awareness*, 1969).",
            "Robert Aumann en donne en 1976 une définition formelle, en théorie des jeux, par les partitions d'un ensemble d'états (« Agreeing to disagree », *Annals of Statistics* 4). Les logiciens du savoir en font un opérateur : Halpern et Moses (1984, version complète en 1990) l'étudient dans les systèmes distribués ; Fagin, Halpern, Moses et Vardi en font la synthèse dans *Reasoning About Knowledge* (1995). Barwise (1988) distingue trois façons de le comprendre : par itération (la hiérarchie), par point fixe, et par une situation partagée.",
          ],
        },
        {
          b: "def",
          titre: "savoir commun",
          t: [
            "$C_G φ$ se lit « $φ$ est un **savoir commun** du groupe $G$ » (*common knowledge*). Intuitivement, c'est la conjonction de **tous** les niveaux : $E_G φ$, $E_G E_G φ$, $E_G E_G E_G φ$, et ainsi de suite sans fin.",
            "Sa clause de vérité utilise les **chemins** du groupe. Un chemin est une suite de mondes $w_0, w_1, …, w_n$, avec n ≥ 1, où chaque pas $w_{i-1} → w_i$ est suivi par la relation *R_a* d'**un** agent $a$ de $G$ (pas forcément le même à chaque pas). Alors $w ⊨ C_G φ$ quand $φ$ est vraie en **tout monde atteint depuis w par un chemin du groupe**.",
          ],
        },
        {
          b: "p",
          t: "On reconnaît la **clôture transitive** de la réunion des relations : si *R_G* désigne ⋃_{a ∈ G} *R_a* (la relation de $E_G$), alors $C_G$ est la nécessité de *R_G^+*, la plus petite relation transitive contenant *R_G*. Le calcul est régulier : un chemin d'un pas, de deux pas, de trois pas… correspondent aux niveaux 1, 2, 3, …",
        },
        {
          b: "thm",
          nom: "C est la conjonction infinie des niveaux",
          t: "Pour tout modèle, tout monde $w$ et toute formule $φ$ : $w ⊨ C_G φ$ si et seulement si *w ⊨ E_G^k φ* pour tout k ≥ 1.",
          preuve: [
            "On montre d'abord, par récurrence sur $k$, que *w ⊨ E_G^k φ* équivaut à : $φ$ est vraie en tout monde atteint depuis w par un chemin du groupe de longueur **exactement** $k$. Pour k = 1, c'est la clause de $E_G$. Pour k + 1 : *E_G^{k+1} φ* est *E_G E_G^k φ*, vraie en $w$ quand *E_G^k φ* est vraie en chaque monde $v$ tel que *w R_G v*, c'est-à-dire quand $φ$ est vraie à l'extrémité de chaque chemin de longueur $k$ partant d'un tel $v$, donc de chaque chemin de longueur k + 1 partant de $w$.",
            "Un chemin du groupe de longueur quelconque n ≥ 1 est un chemin de longueur exactement $n$. Dire que $φ$ est vraie à l'extrémité de tous les chemins, c'est donc dire qu'elle l'est pour chaque longueur k ≥ 1 : c'est *E_G^k φ* pour tout $k$.",
          ],
        },
        {
          b: "kripke",
          modele: composantes,
          formules: ["p", "E_{a,b} p", "E_{a,b} E_{a,b} p", "C_{a,b} p"],
          titre: "Deux composantes",
          legende: "La relation de $a$ relie w1–w2 et w4–w5 ; celle de $b$ relie w3–w4. En réunissant, on obtient deux paquets de mondes qui ne communiquent pas : {w1, w2} et {w3, w4, w5}. $p$ est fausse seulement en w5. Dans le premier paquet, $C_{a,b} p$ est vraie ; dans le second, elle est fausse partout, même en w3 où $E_{a,b} p$ est vraie : le chemin w3 – w4 – w5 mène à un monde où $p$ est fausse.",
        },
        {
          b: "h",
          t: "Le cas S5 : composantes connexes et partitions",
        },
        {
          b: "p",
          t: "Quand le savoir de chaque agent est de type S5, chaque *R_a* est une relation d'équivalence : elle partitionne les mondes en classes d'indiscernabilité. La relation de $C_G$ est alors elle aussi une relation d'équivalence, la plus petite qui contient toutes les *R_a*. Ses classes sont les **composantes connexes** du graphe où deux mondes sont reliés quand un agent du groupe ne peut pas les distinguer. Le savoir commun en w, c'est ce qui est vrai dans toute la composante de w.",
        },
        {
          b: "ex",
          titre: "calculer un savoir commun en coloriant",
          t: [
            "Reprends le modèle à deux composantes et demande-toi si $C_{a,b} p$ est vraie en $w3$. (1) Colorie $w3$. (2) Colorie tout monde qu'un agent du groupe confond avec un monde déjà colorié : $b$ confond $w3$ et $w4$, colorie $w4$ ; $a$ confond $w4$ et $w5$, colorie $w5$. (3) Recommence jusqu'à ce que plus rien ne change : aucun agent ne relie $w5$ à un monde nouveau. (4) Regarde $p$ dans tous les mondes coloriés : elle est fausse en $w5$, donc $C_{a,b} p$ est fausse en $w3$.",
            "Depuis $w1$, on ne colorie que $w1$ et $w2$, où $p$ est vraie : $C_{a,b} p$ y est vraie. La méthode vaut pour tout modèle où chaque agent est de type S5 ; dans un modèle quelconque, on suit les flèches au lieu des classes, et le monde de départ ne compte que si un chemin y ramène.",
          ],
        },
        {
          b: "rem",
          titre: "le point de vue d'Aumann",
          t: "Dans le langage des partitions d'Aumann, chaque agent $a$ a une partition *P_a* de l'ensemble des états. La partition qui découpe les composantes connexes est la **plus fine partition plus grossière que toutes les *P_a*** (en anglais, le *meet*). Un événement est un savoir commun en w quand il contient la cellule du meet qui contient w. C'est exactement notre clause, dite autrement ; elle montre aussi pourquoi le savoir commun est « grossier » : il ne retient que ce que **toutes** les distinctions de tous les agents, mises bout à bout, laissent intact.",
        },
        {
          b: "h",
          t: "Les propriétés de C",
        },
        {
          b: "thm",
          nom: "propriétés du savoir commun",
          t: [
            "Pour tout groupe $G$ et toutes formules $φ$, $ψ$ :",
            "(1) $C_G(φ → ψ) → (C_G φ → C_G ψ)$ est valide ; et si $φ$ est valide, $C_G φ$ l'est aussi (nécessitation).",
            "(2) $C_G φ$ → *E_G^k φ* est valide pour tout k ≥ 1 ; en particulier $C_G φ → E_G φ$.",
            "(3) $C_G φ → C_G C_G φ$ est valide (introspection positive collective), quelles que soient les relations des agents.",
            "(4) $C_G φ → E_G C_G φ$ est valide : si $φ$ est un savoir commun, chacun sait que c'est un savoir commun.",
            "(5) Si chaque relation *R_a* est réflexive (savoir factif), $C_G φ → φ$ est valide ; si chaque *R_a* est une relation d'équivalence, $¬C_G φ → C_G ¬C_G φ$ l'est aussi.",
            "(6) Si *R_a* est transitive, $C_a φ ↔ K_a φ$ : pour un seul agent (en S4 ou en S5), le savoir commun se confond avec le savoir.",
          ],
          preuve: [
            "(1) $C_G$ est la nécessité d'une relation, donc un opérateur normal. (2) Un chemin de longueur $k$ est un chemin du groupe : la conjonction de tous les niveaux contient chaque niveau. (3) La relation de $C_G$ est transitive, puisque c'est une clôture transitive : si $v$ est atteint depuis $w$ et $u$ depuis $v$, alors $u$ l'est depuis $w$ ; or $C_G φ$ en $w$ donne $φ$ en $u$, d'où $C_G φ$ en $v$.",
            "(4) Soit $v$ tel que *w R_a v* pour $a ∈ G$. Tout monde atteint depuis $v$ l'est depuis $w$ : donc $C_G φ$ est vraie en $v$. (5) La réflexivité des *R_a* rend $w$ atteint depuis lui-même, donc $φ$ est vraie en $w$. Si chaque *R_a* est une relation d'équivalence, la relation de $C_G$ est une équivalence : si $¬C_G φ$ est vraie en $w$, il existe un monde atteint $v$ où $φ$ est fausse, et tout monde $u$ atteint depuis $w$ atteint $v$ (symétrie, transitivité) : $¬C_G φ$ est vraie en $u$. (6) Si *R_a* est transitive, *R_a^+* = *R_a*.",
          ],
        },
        {
          b: "p",
          t: "On le voit : $C_G$ se comporte comme un $K$ de groupe, et de type S5 dès que les agents le sont. La différence avec $E_G$ est que $C_G$ est, lui, **transitif** (propriété 3). C'est exactement ce qui manquait à $E_G$ pour qu'on puisse monter les niveaux.",
        },
        {
          b: "kripke",
          modele: reunion,
          formules: ["p"],
          titre: "La réunion n'est pas transitive",
          legende: "Voici la relation de *E_{a,b}* pour la chaîne de trois mondes (réunion de *R_a* et de *R_b*) : w1 voit w2 et w2 voit w3, mais w1 ne voit pas w3. La clôture transitive ajoute justement le couple (w1, w3), et c'est elle que lit *C_{a,b}*.",
        },
        {
          b: "retenir",
          t: [
            "$C_G φ$ est vraie en $w$ quand $φ$ est vraie en tout monde atteint par un chemin du groupe ; c'est la nécessité de la clôture transitive de la réunion des relations.",
            "$C_G φ$ équivaut à la conjonction infinie des niveaux *E_G^k φ*, k ≥ 1.",
            "En S5, c'est la vérité dans la composante connexe de $w$ (le meet des partitions d'Aumann).",
            "$C_G$ est un opérateur normal, toujours transitif ; il est de type S5 quand tous les agents le sont.",
          ],
        },
      ],
    },
    {
      id: "axiomes",
      titre: "Axiomatiser le savoir commun",
      blocs: [
        {
          b: "p",
          t: "Comment raisonner avec $C_G$ sans énumérer des modèles ? Le chapitre « Les principes du savoir » donne les systèmes K, T, S4, S5 pour un agent ; ils s'étendent à $n$ agents en prenant les axiomes pour chaque $K_a$. Pour $C_G$, il faut deux ingrédients de plus. Le premier dit ce qu'est un savoir commun ; le second dit comment en prouver un.",
        },
        {
          b: "def",
          titre: "l'axiome du point fixe",
          t: "Pour tout groupe $G$ : $C_G φ ↔ E_G(φ ∧ C_G φ)$. Le savoir commun de $φ$, c'est que tout le monde sait **à la fois** que $φ$ et que $φ$ est un savoir commun. On le dit « point fixe » parce que $C_G φ$ apparaît des deux côtés : c'est une solution de l'équation $x ↔ E_G(φ ∧ x)$.",
        },
        {
          b: "thm",
          nom: "validité du point fixe",
          t: "La formule $C_G φ ↔ E_G(φ ∧ C_G φ)$ est valide.",
          preuve: [
            "Sens ($→$). Supposons $C_G φ$ en $w$ et soit $v$ tel que *w R_G v*. Le chemin à un pas $w → v$ donne $φ$ en $v$. Tout monde atteint depuis $v$ l'est depuis $w$ (en un pas de plus) : $φ$ y est vraie, donc $C_G φ$ est vraie en $v$. Ainsi $φ ∧ C_G φ$ est vraie en tout *R_G*-successeur de $w$ : c'est $E_G(φ ∧ C_G φ)$.",
            "Sens (←). Supposons $E_G(φ ∧ C_G φ)$ en $w$ et soit $u$ atteint depuis $w$ par un chemin w → v → … → u. Si le chemin a un pas, u = v est un successeur de $w$, donc $φ$ est vraie en $u$. Sinon, $v$ vérifie $C_G φ$, et $u$ est atteint depuis $v$ : $φ$ est vraie en $u$. D'où $C_G φ$.",
          ],
        },
        {
          b: "p",
          t: "L'axiome du point fixe dit ce qui *découle* d'un savoir commun ; il ne suffit pas à le *caractériser*. Dans un modèle S5, par exemple, lire $C_G φ$ comme le faux ($⊥$) satisfait aussi l'équation $x ↔ E_G(φ ∧ x)$, puisque $E_G ⊥$ est faux dès que chaque agent voit au moins un monde. Le savoir commun est le **plus grand** point fixe de l'équation, et c'est un principe d'induction qui le dit.",
        },
        {
          b: "def",
          titre: "la règle d'induction",
          t: "De $φ → E_G(ψ ∧ φ)$, on peut conclure $φ → C_G ψ$. Autrement dit : si un fait $φ$ a la propriété que, partout où il est vrai, tout le monde sait à la fois $ψ$ et que $φ$ (c'est ce qu'on appelle une **base** du savoir commun de $ψ$), alors $φ$ suffit pour que $ψ$ soit un savoir commun.",
        },
        {
          b: "thm",
          nom: "correction de la règle d'induction",
          t: "Si $φ → E_G(ψ ∧ φ)$ est vraie dans un modèle (en tous ses mondes), alors $φ → C_G ψ$ l'est aussi.",
          preuve: "Soit $w ⊨ φ$. Montrons par récurrence sur n ≥ 1 que tout monde $u$ atteint depuis $w$ par un chemin de longueur $n$ vérifie $ψ ∧ φ$. Pour n = 1 : $u$ est un *R_G*-successeur de $w$ ; comme $w ⊨ φ$, l'hypothèse donne $w ⊨ E_G(ψ ∧ φ)$, donc $u ⊨ ψ ∧ φ$. Pour n + 1 : le chemin passe par un monde $v$ atteint en $n$ pas, avec $v ⊨ φ$ ; l'hypothèse donne $v ⊨ E_G(ψ ∧ φ)$, donc l'extrémité vérifie $ψ ∧ φ$. En particulier $ψ$ est vraie en tout monde atteint : $w ⊨ C_G ψ$.",
        },
        {
          b: "p",
          t: "Dans le système obtenu en ajoutant ces deux principes aux axiomes de chaque $K_a$, noté *K_n^C* (ou *S5_n^C* si chaque agent est S5), la règle d'induction ne s'applique qu'à des **théorèmes** : on prouve d'abord $φ → E_G(ψ ∧ φ)$ sans hypothèse, et seulement alors on en tire $φ → C_G ψ$. Voici un exemple, qui montre à quoi sert la règle.",
        },
        {
          b: "thm",
          nom: "monotonie du savoir commun",
          t: "Si $⊢ φ → ψ$ (le signe $⊢$ se lit « est démontrable » ; voir « Le système K » de la logique modale), alors $⊢ C_G φ → C_G ψ$. En particulier, $C_G(p ∧ q) → C_G p$ est prouvable.",
          preuve: [
            "Posons $χ ≝ C_G φ$. Par le point fixe, $⊢ χ → E_G(φ ∧ χ)$. Puisque $⊢ φ → ψ$, on a $⊢ (φ ∧ χ) → (ψ ∧ χ)$, d'où $⊢ E_G(φ ∧ χ) → E_G(ψ ∧ χ)$ (monotonie de $E_G$, opérateur normal). Donc $⊢ χ → E_G(ψ ∧ χ)$.",
            "C'est la prémisse de la règle d'induction, avec $φ$ prise égale à $χ$ : on obtient $⊢ χ → C_G ψ$, c'est-à-dire $⊢ C_G φ → C_G ψ$.",
          ],
        },
        {
          b: "rem",
          titre: "une version axiomatique en S5",
          t: "Quand les agents sont factifs (T ou S5), on peut remplacer la règle par l'axiome d'induction $C_G(φ → E_G φ) → (φ → C_G φ)$ : si le groupe sait collectivement que $φ$ se propage d'un monde à ceux qu'il peut atteindre, alors $φ$ vrai ici se propage partout. L'axiome est faux dans K, car il demande que le monde courant soit atteint de lui-même (c'est le rôle de la réflexivité). La règle, elle, convient à tous les systèmes.",
        },
        {
          b: "h",
          t: "Complétude, non-définissabilité et complexité",
        },
        {
          b: "thm",
          nom: "C n'est pas définissable sans lui-même",
          t: "Aucune formule de la logique épistémique sans $C$ (avec $K_a$, $E_G$ et $D_G$) n'est équivalente à $C_{a,b} p$. Et aucune conjonction **finie** de niveaux *E_{a,b} p ∧ … ∧ E_{a,b}^n p* ne l'est non plus.",
          preuve: [
            "Soit $θ$ une formule sans $C$, dont l'imbrication d'opérateurs modaux est au plus $d$. On prend la chaîne $w_0$, …, $w_{d+1}$ du théorème sur la hiérarchie ($p$ fausse seulement en $w_{d+1}$) et le modèle réduit à un seul monde $w_u$ où $p$ est vraie et où chaque agent voit $w_u$.",
            "Par récurrence sur i ≤ d, on montre que $w_j$ et $w_u$ satisfont les mêmes formules d'imbrication ≤ i dès que j + i ≤ d : pour i = 0, $p$ est vraie en $w_j$ pour j ≤ d ; pour le pas, les successeurs de $w_j$ sont $w_{j-1}$, $w_j$, $w_{j+1}$, qui vérifient la même chose que $w_u$ pour les formules d'imbrication ≤ i, donc $K_a χ$ et $E_G χ$ ont la même valeur en $w_j$ et en $w_u$.",
            "En particulier $w_0$ et $w_u$ satisfont les mêmes formules d'imbrication ≤ d, donc $θ$ a la même valeur aux deux mondes. Mais $C_{a,b} p$ est fausse en $w_0$ (le monde $w_{d+1}$ est atteint) et vraie en $w_u$ : $θ$ n'est pas équivalente à $C_{a,b} p$.",
          ],
        },
        {
          b: "thm",
          nom: "non-compacité",
          t: "Tout sous-ensemble fini de l'ensemble formé de tous les niveaux $E_{a,b} p$, $E_{a,b} E_{a,b} p$, $E_{a,b} E_{a,b} E_{a,b} p$, … et de $¬C_{a,b} p$ est satisfaisable, mais l'ensemble tout entier ne l'est pas.",
          preuve: "Un sous-ensemble fini ne contient que les niveaux jusqu'à un certain $n$ : la chaîne du théorème sur la hiérarchie, pour k = n, rend vrais ces niveaux et fausse $C_{a,b} p$. L'ensemble tout entier est insatisfaisable : $C_{a,b} p$ équivaut à la conjonction des niveaux, qui est donc vraie là où tous les niveaux le sont.",
        },
        {
          b: "p",
          t: "Cette non-compacité interdit une complétude *forte* des axiomes (un ensemble de formules ne se déduit pas toujours en un nombre fini de pas), mais n'empêche pas la complétude *faible*, qui est celle qu'on demande à un système de preuve de théorèmes.",
        },
        {
          b: "thm",
          nom: "Halpern et Moses, 1992",
          t: [
            "Le système *K_n^C* (axiomes de K pour chaque agent, point fixe et règle d'induction) est correct et faiblement complet pour la classe de tous les modèles ; de même *T_n^C*, *S4_n^C*, *S5_n^C* et *KD45_n^C* pour leurs classes de modèles respectives.",
            "Ces logiques sont décidables, mais leur validité est **EXPTIME-complète** dès que le groupe a au moins deux agents, alors que celle de *S5_n* sans $C$ est seulement PSPACE-complète pour n ≥ 2 (voir le chapitre « Plusieurs agents »).",
          ],
        },
        {
          b: "p",
          t: "Ce résultat est dû à Halpern et Moses, « A guide to completeness and complexity for modal logics of knowledge and belief » (*Artificial Intelligence*, 1992). Il dit que le savoir commun a un prix : tester si une formule est valide devient strictement plus difficile (sous l'hypothèse PSPACE ≠ EXPTIME, qu'on ne sait pas démontrer mais que personne ne remet en question).",
        },
        {
          b: "piege",
          titre: "ne pas écrire une conjonction infinie",
          t: "La phrase « $C_G φ$ est la conjonction de $E_G φ$, $E_G E_G φ$, $E_G E_G E_G φ$, … » est un *énoncé du métalangage* (la clause de vérité). Il n'existe aucune formule du langage qui écrive cette conjonction infinie ; c'est pour cela que $C_G$ est un opérateur primitif et non une abréviation.",
        },
      ],
    },
    {
      id: "distribue",
      titre: "Le savoir distribué",
      blocs: [
        {
          b: "p",
          t: "Le savoir commun est le savoir **le plus partagé** possible. À l'autre bout, il y a ce que le groupe saurait si ses membres mettaient *tout* en commun, même si personne ne le sait individuellement. Deux enquêteurs interrogent des témoins différents : l'un sait que le coupable portait un manteau rouge, l'autre que celui qui portait un manteau rouge est un gaucher ; aucun ne sait que le coupable est gaucher, mais à eux deux ils le savent. C'est le **savoir distribué** (*distributed knowledge*, aussi appelé *implicit knowledge*), introduit par Halpern et Moses (1984, 1990).",
        },
        {
          b: "def",
          titre: "savoir distribué",
          t: [
            "$D_G φ$ se lit « $φ$ est un savoir **distribué** dans $G$ ». Sa clause de vérité utilise l'**intersection** des relations :",
            "$w ⊨ D_G φ$ quand $φ$ est vraie en tout monde $v$ tel que *w R_a v* pour **tous** les agents $a$ de $G$ à la fois.",
          ],
        },
        {
          b: "rem",
          t: "La lettre $D$ de $D_G$ (*distributed*) n'est pas celle de l'axiome $D$ ($K_a φ → ¬K_a ¬φ$, « le savoir est cohérent ») : $D_G φ$ est une **formule** (ce que le groupe saurait en mettant ses savoirs en commun), $D$ l'axiome qu'on ajoute à K pour obtenir KD."
        },
        {
          b: "p",
          t: "Chaque agent écarte les mondes qu'il peut distinguer du monde courant. Le groupe qui met tout en commun écarte **tout ce qu'au moins un d'eux écarte** : il ne garde que les mondes qu'aucun ne peut exclure, d'où l'intersection (alors que $E_G$ et $C_G$ utilisaient la réunion). Plus on met d'agents dans le groupe, plus le groupe est informé : $D_G$ croît avec $G$.",
        },
        {
          b: "kripke",
          modele: distribue,
          formules: ["K_a p", "K_b (p → q)", "K_a q", "K_b q", "D_{a,b} q", "E_{a,b} q"],
          titre: "Deux demi-savoirs, un savoir distribué",
          legende: "Monde réel : w1, où $p$ et $q$ sont vraies. $a$ sait $p$ ; $b$ sait $p → q$ ; aucun des deux ne sait $q$. Mais les mondes que ni l'un ni l'autre ne peut écarter se réduisent à w1 (la classe de $a$ est {w1, w2}, celle de $b$ est {w1, w3, w4} : leur intersection est {w1}). Donc $D_{a,b} q$ est vraie, alors que $E_{a,b} q$ est fausse.",
        },
        {
          b: "thm",
          nom: "propriétés du savoir distribué",
          t: [
            "(1) $D_G$ est un opérateur normal (distribution, nécessitation).",
            "(2) Pour $a ∈ G$ : $K_a φ → D_G φ$ est valide ; et si $G ⊆ H$, $D_G φ → D_H φ$ est valide. Pour un seul agent, $D_a φ ↔ K_a φ$.",
            "(3) Mise en commun : $(K_a φ ∧ K_b(φ → ψ)) → D_{a,b} ψ$ est valide ; la réciproque ne l'est pas.",
            "(4) Si toutes les relations *R_a* sont des relations d'équivalence, leur intersection en est une : $D_G$ est alors de type S5 (factif, introspectif).",
            "(5) $D_G φ → E_G φ$ n'est **pas** valide : on peut savoir ensemble sans que personne ne sache.",
          ],
          preuve: [
            "(1) $D_G$ est la nécessité d'une relation. (2) Si $K_a φ$ et *w R_b v* pour tous les $b ∈ G$, en particulier *w R_a v*, donc $φ$ est vraie en $v$ ; la monotonie en $G$ est la même idée : plus d'agents, intersection plus petite, moins de mondes à vérifier. (3) Si $K_a φ$ et $K_b(φ → ψ)$ en $w$, tout monde $v$ accessible par $a$ et par $b$ vérifie $φ$ (par $a$) et $φ → ψ$ (par $b$), donc $ψ$. (4) L'intersection de deux relations réflexives, symétriques ou transitives l'est encore. (5) Le modèle ci-dessous donne un contre-exemple.",
          ],
        },
        {
          b: "p",
          t: "Les propriétés (2) et celles du savoir commun s'enchaînent en une chaîne d'implications valides (en S5) qui range les savoirs de groupe du plus fort au plus faible.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$C_G φ$", t: "Tous les niveaux : chacun sait, sait que chacun sait, etc. Le plus fort : $C_G φ → E_G φ$." },
            { titre: "$E_G φ$", t: "Chacun sait $φ$ individuellement. Implique $K_a φ$ pour tout $a ∈ G$." },
            { titre: "$K_a φ$", t: "Un agent du groupe sait $φ$. Implique $D_G φ$." },
            { titre: "$D_G φ$", t: "Ce que le groupe saurait en tout mettant en commun. Le plus faible des quatre." },
          ],
        },
        {
          b: "p",
          t: "Aucune de ces implications ne se renverse : $E_G φ$ n'entraîne pas $C_G φ$ (chaîne de trois mondes), $K_a φ$ n'entraîne pas $E_G φ$ (si $b$ ne sait rien), et $D_G φ$ n'entraîne pas $K_a φ$ (le modèle ci-dessus).",
        },
        {
          b: "kripke",
          modele: dissymetrie,
          formules: ["p ∧ ¬K_a p", "D_{a,b}(p ∧ ¬K_a p)", "K_b(p ∧ ¬K_a p)", "E_{a,b} p"],
          titre: "Un savoir distribué que personne ne peut acquérir",
          legende: "$a$ ne distingue pas w1 de w2 ; $b$ les distingue. En w1, $p$ est vraie et $a$ ne la sait pas : la formule de Moore $p ∧ ¬K_a p$ est vraie. $b$ la sait, donc elle est un savoir distribué (*D_{a,b}*), mais $a$ ne pourra jamais la savoir : voir le paradoxe de Moore dans le chapitre « Paradoxes du savoir ».",
        },
        {
          b: "rem",
          t: "Il ne faut pas lire $D_G φ$ comme « le groupe peut apprendre $φ$ en communiquant ». Si $b$ dit à $a$ : « $p$ est vraie », $a$ apprend $p$, mais pas la conjonction $p ∧ ¬K_a p$ : dès que $a$ sait $p$, la seconde partie est fausse. L'opérateur $D_G$ mesure l'information *potentielle*, pas celle qu'on peut transmettre ; la différence est étudiée avec les annonces publiques (chapitre « Les annonces publiques »).",
        },
        {
          b: "p",
          t: "Le système des opérateurs $K_a$, $E_G$, $C_G$ et $D_G$ est axiomatisé et complet (Fagin, Halpern, Moses et Vardi, 1995, chapitre 3) : on ajoute à K pour chaque opérateur les axiomes $D_a φ ↔ K_a φ$ et $D_G φ → D_H φ$ pour $G ⊆ H$. En S5, $D_G$ est lui-même de type S5.",
        },
      ],
    },
    {
      id: "attaque",
      titre: "Les attaquants coordonnés",
      blocs: [
        {
          b: "histoire",
          titre: "le problème des deux généraux",
          t: "L'énoncé est dû à Jim Gray (« Notes on data base operating systems », 1978), qui l'utilise pour expliquer qu'aucun protocole de validation de transaction entre deux machines reliées par un réseau peu fiable ne peut garantir un accord à coup sûr (un problème analogue avait été signalé dès 1975 par Akkoyunlu, Ekanadham et Huber). Halpern et Moses (1984, 1990) y reconnaissent un phénomène de savoir commun et le baptisent *coordinated attack*, « attaque coordonnée ».",
        },
        {
          b: "p",
          t: "Deux généraux, $a$ et $b$, campent sur deux collines face à une armée ennemie dans la vallée. L'ennemi est vaincu si les deux attaquent en même temps ; si un seul attaque, il est écrasé. Les généraux ne communiquent que par messagers, qui traversent la vallée et peuvent être capturés. Le général $a$ décide d'attaquer à l'aube et le fait savoir à $b$ : « J'attaque à l'aube. » Sait-il pour autant que $b$ attaquera ? Non : $b$ a peut-être reçu le message, peut-être pas. Alors $b$ répond « Bien reçu » ; mais $b$ ne sait pas si cette réponse est arrivée, et ainsi de suite. Aucune chaîne finie de messages ne règle la question. C'est un théorème.",
        },
        {
          b: "thm",
          nom: "impossibilité de l'attaque coordonnée (Gray, Halpern et Moses)",
          t: "Dans un système où chaque message peut se perdre, supposons un protocole (déterministe) tel que : (i) si un général attaque, l'autre attaque en même temps ; (ii) aucun général n'attaque dans l'exécution où aucun message n'est jamais livré. Alors dans **aucune** exécution les généraux n'attaquent.",
          preuve: [
            "Raisonnons par l'absurde. Soit $n$ le plus petit nombre de messages livrés dans une exécution $r$ où les généraux attaquent ; par (ii), n ≥ 1.",
            "Soit $m$ le dernier message livré dans $r$, envoyé par exemple par $a$ à $b$. Soit $r'$ l'exécution identique à $r$, sauf que $m$ n'est pas livré. Dans $r$, rien n'est livré après $m$ : le général $a$ ne reçoit donc, dans $r$ comme dans $r'$, exactement la même chose, et agit de la même façon. Comme il attaque dans $r$, il attaque dans $r'$, au même moment.",
            "Par (i), $b$ attaque alors aussi dans $r'$. Or $r'$ ne livre que n - 1 messages : c'est contraire à la minimalité de $n$.",
          ],
        },
        {
          b: "p",
          t: "Où est le savoir commun là-dedans ? Le modèle ci-dessous suit les messages. Un monde $m_k$ est une situation où exactement $k$ messages sont arrivés ; $p$ signifie « le premier message est arrivé ». Les messages 1 et 3 sont envoyés par $a$, le message 2 par $b$. L'émetteur d'un message ne sait pas s'il est arrivé : $a$ ne distingue pas $m_0$ de $m_1$, ni $m_2$ de $m_3$ ; $b$ ne distingue pas $m_1$ de $m_2$.",
        },
        {
          b: "kripke",
          modele: generaux,
          formules: ["p", "E_{a,b} p", "E_{a,b} E_{a,b} p", "E_{a,b} E_{a,b} E_{a,b} p", "C_{a,b} p"],
          titre: "Trois messages, deux niveaux",
          legende: "Après 3 messages (monde m3), $p$ est vraie ; $E_{a,b} p$ et $E_{a,b} E_{a,b} p$ aussi ; $E_{a,b} E_{a,b} E_{a,b} p$ est fausse (depuis m3, trois pas mènent à m0, où aucun message n'est arrivé) et $C_{a,b} p$ aussi. Chaque message livré gagne un niveau de savoir mutuel : $n$ messages livrés donnent le niveau n - 1, jamais le savoir commun.",
        },
        {
          b: "thm",
          nom: "le lien avec le savoir commun (Halpern et Moses, 1990)",
          t: "Dans un système où la communication n'est pas garantie, un fait qui n'est pas déjà un savoir commun ne le devient jamais. Et toute action simultanée coordonnée suppose un savoir commun des conditions de l'action.",
          preuve: "On le voit sur le modèle : la chaîne m₀ – m₁ – m₂ – m₃ est connexe, puisque l'émetteur du dernier message ne distingue jamais le monde où il a été livré de celui où il a été perdu. La composante de $m_3$ contient $m_0$, où $p$ est fausse : d'après la sémantique par composantes, $C_{a,b} p$ est fausse partout. Le même raisonnement vaut avec n'importe quel nombre de messages : le monde « aucun message livré » reste toujours relié au monde réel par une chaîne, de sorte qu'un fait qui n'est pas déjà un savoir commun ne le devient pas. Quant à la seconde partie, elle est le contenu épistémique du théorème précédent : pour attaquer ensemble, les généraux doivent savoir qu'ils attaquent, savoir que l'autre le sait, et ainsi de suite, ce qui est le savoir commun.",
        },
        {
          b: "p",
          t: "Comment se fait-il, alors, que des gens se donnent rendez-vous et s'y retrouvent ? Parce que les hypothèses du théorème sont fortes. Si les messages sont livrés avec certitude et en un temps connu, le savoir commun apparaît : après le délai connu, chacun sait que l'autre a reçu. De même, un événement **public** (une annonce faite devant tous, une horloge commune) crée le savoir commun d'un coup : le chapitre « Les annonces publiques » en donne la théorie. Quand la communication n'est pas fiable, on se contente d'**approximations** : le savoir commun *à ε près* (tous le sauront dans un délai de ε), le savoir commun *éventuel*, ou la **croyance commune** de probabilité $p$ (Monderer et Samet, 1989).",
        },
        {
          b: "rem",
          titre: "le jeu du courriel de Rubinstein",
          t: "Ariel Rubinstein (1989) a montré que même un très grand nombre de messages ne suffit pas à coordonner des joueurs rationnels dans un jeu à deux états du monde : avec un échange d'accusés de réception automatiques qui peuvent chacun se perdre, comme dans le problème précédent, leur seul comportement d'équilibre est le même qu'en l'absence de toute communication. Le savoir quasi commun ne se comporte pas comme le savoir commun.",
        },
        {
          b: "piege",
          titre: "« presque commun » n'est pas « commun »",
          t: "Voir ou entendre la même chose ne crée pas de savoir commun si on ne sait pas que l'autre l'a vue ou entendue. Lire le même message privé, regarder la même émission à des heures différentes, recevoir une même copie : à chaque fois, tous les agents *savent*, et le niveau 2 s'effondre.",
        },
      ],
    },
    {
      id: "usages",
      titre: "Conventions et accords impossibles",
      blocs: [
        {
          b: "h",
          t: "Lewis : comment naît un savoir commun",
        },
        {
          b: "p",
          t: "Lewis (1969) ne définit pas le savoir commun par la conjonction infinie, que personne ne peut vérifier un niveau après l'autre, mais par une **base** : un état de choses A tel que (1) chacun du groupe a de bonnes raisons de croire que A ; (2) A montre à chacun que chacun a de bonnes raisons de croire que A ; (3) A montre à chacun que $ψ$. Alors $ψ$ est un savoir commun du groupe.",
        },
        {
          b: "p",
          t: "Cette analyse est la règle d'induction, vue en dehors de la logique. Écris A pour $φ$ : « A est vrai, chacun le sait, et sait que A montre que $ψ$ et que A lui-même est partagé » donne $φ → E_G(ψ ∧ φ)$, d'où $φ → C_G ψ$. Une file d'attente, une cloche, un feu rouge, une annonce à la radio sont de telles bases : leur *publicité* garantit que chacun voit que chacun voit.",
        },
        {
          b: "h",
          t: "Aumann : être d'accord ou ne pas l'être",
        },
        {
          b: "p",
          t: "Aumann (1976) met en évidence une conséquence frappante du savoir commun. On suppose un ensemble fini d'états Ω, une probabilité $μ$ sur Ω que les deux agents ont reçue **avant** de rien observer (une *loi a priori commune*), et une partition de Ω par agent, qui représente ce que chacun observe. Chaque état a une probabilité non nulle. Si l'état est $ω$, l'agent $i$ apprend la cellule *P_i*(ω) de sa partition ; sa probabilité *a posteriori* d'un événement A est μ(A ∩ *P_i*(ω)) / μ(*P_i*(ω)).",
        },
        {
          b: "thm",
          nom: "Aumann, 1976 : on ne peut pas être d'accord pour ne pas l'être",
          t: "Si, en un état $ω$, il est savoir commun que la probabilité a posteriori de A vaut $x$ pour l'agent 1 et $y$ pour l'agent 2, alors x = y.",
          preuve: [
            "Soit M la cellule du meet des deux partitions qui contient $ω$ : elle est la composante connexe de $ω$. Dire qu'il est savoir commun en $ω$ que l'agent 1 a la probabilité $x$, c'est dire que M est contenue dans l'événement « la probabilité a posteriori de l'agent 1 vaut $x$ ».",
            "M est une réunion disjointe de cellules $P$ de la partition de l'agent 1, et sur chacune *μ(A ∩ P) = x μ(P)*. En sommant, *μ(A ∩ M) = x μ(M)*. Le même raisonnement pour l'agent 2, dont M est aussi une réunion de cellules, donne *μ(A ∩ M) = y μ(M)*. Comme *μ(M) > 0*, on conclut x = y.",
          ],
        },
        {
          b: "p",
          t: "Le théorème fait dépendre le désaccord rationnel de deux ingrédients : les agents n'ont pas la même loi a priori, ou leurs probabilités ne sont pas un savoir commun. Il a des prolongements : Geanakoplos et Polemarchakis (1982) montrent qu'en s'annonçant à tour de rôle leurs probabilités, deux agents finissent par s'accorder ; Milgrom et Stokey (1982) en tirent des théorèmes d'impossibilité d'échange spéculatif.",
        },
        {
          b: "retenir",
          titre: "le savoir de groupe en un coup d'œil",
          t: [
            "$E_G$ : tout le monde sait (réunion des relations) ; $C_G$ : tous les niveaux (clôture transitive de la réunion) ; $D_G$ : ce que savent ensemble les agents (intersection des relations).",
            "Axiomes de $C_G$ : point fixe $C_G φ ↔ E_G(φ ∧ C_G φ)$ et règle d'induction : de $φ → E_G(ψ ∧ φ)$, conclure $φ → C_G ψ$.",
            "$C_G$ n'est pas définissable sans lui-même, la logique n'est pas compacte, la validité est EXPTIME-complète.",
            "Attaque coordonnée : si les messages peuvent se perdre, le savoir commun ne s'obtient jamais, et la coordination est impossible (Gray, Halpern et Moses).",
            "Un savoir commun naît d'un événement public (Lewis) ; il interdit les désaccords rationnels sur des probabilités (Aumann).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c01",
      niveau: 1,
      notions: ["partage"],
      type: "monde",
      modele: chaine3,
      formule: "K_b p",
      monde: "w2",
      consigne: "Dans la chaîne de trois mondes ($a$ ne distingue pas w1 de w2, $b$ ne distingue pas w2 de w3, $p$ vraie en w1 et w2), $b$ sait-il $p$ en w2 ?",
    },
    {
      id: "c03",
      niveau: 1,
      notions: ["partage"],
      type: "mondes",
      modele: chaine3,
      formule: "E_{a,b} p",
      consigne: "Touche les mondes de la chaîne de trois mondes où tout le monde sait $p$.",
      explication: "En w1, la classe de $a$ est {w1, w2} et celle de $b$ est {w1} : $p$ y est vraie partout. En w2, $b$ voit w3 où $p$ est fausse. En w3, $p$ est fausse.",
    },
    {
      id: "c04",
      niveau: 1,
      notions: ["niveaux"],
      type: "monde",
      modele: chaine3,
      formule: "E_{a,b} E_{a,b} p",
      monde: "w1",
      consigne: "En w1, tout le monde sait-il que tout le monde sait $p$ ?",
      explication: "Depuis w1, un pas mène à w1 et w2, deux pas mènent aussi à w3 (par w2) où $p$ est fausse : le niveau 2 est faux.",
    },
    {
      id: "c05",
      niveau: 1,
      notions: ["commun"],
      type: "vraifaux",
      affirmation: "Si $C_{a,b} p$ est vraie en un monde, alors $E_{a,b} p$ y est vraie aussi.",
      juste: true,
      pourquoi: "$C_{a,b} p$ demande $p$ en tout monde atteint par un chemin du groupe d'au moins un pas, en particulier par les chemins d'un pas : c'est exactement $E_{a,b} p$. Plus généralement $C$ implique chaque niveau.",
    },
    {
      id: "c06",
      niveau: 1,
      notions: ["lewis", "commun"],
      type: "qcm",
      question: "Qui a introduit l'idée de savoir commun en philosophie, avec une analyse des conventions ?",
      options: [
        { t: "David Lewis, *Convention*, 1969.", juste: true, pourquoi: "Lewis définit une convention comme une régularité dont l'existence est un savoir commun du groupe (analyse par une « base » qui rend l'état de choses public)." },
        { t: "Robert Aumann, 1976.", pourquoi: "Aumann l'a formalisée par des partitions et en a tiré le théorème sur le désaccord, mais sept ans après Lewis." },
        { t: "Jaakko Hintikka, 1962.", pourquoi: "Hintikka a fondé la logique du savoir d'un agent (*Knowledge and Belief*), pas le savoir de groupe." },
        { t: "Jan Plaza, 1989.", pourquoi: "Plaza a inventé la logique des annonces publiques, qui est une des façons de produire du savoir commun, mais ne l'a pas définie." },
      ],
    },
    {
      id: "q-trois-savoirs",
      niveau: 1,
      notions: ["distribue", "partage"],
      type: "qcm",
      question: "Deux enquêteurs : l'un sait que le coupable portait un manteau rouge, l'autre que la personne au manteau rouge est gauchère. Aucun des deux ne sait que le coupable est gaucher. De quelle sorte de savoir de groupe « le coupable est gaucher » relève-t-il ?",
      options: [
        { t: "D'un savoir distribué : le groupe le saurait en mettant ses informations en commun.", juste: true, pourquoi: "Chacun détient une moitié de l'indice ; réunies, elles donnent la conclusion. C'est $D_G$, que la mise en commun rendrait explicite." },
        { t: "D'un « tout le monde sait ».", pourquoi: "Personne ne le sait : ni l'un ni l'autre n'a fait le lien, donc ni l'un ni l'autre ne sait que le coupable est gaucher." },
        { t: "D'un savoir commun.", pourquoi: "Le savoir commun demande que chacun sache, et sache que les autres savent, sans fin : ici, personne ne sait même le premier niveau." },
        { t: "D'aucun : personne ne le sait, donc le groupe ne le sait d'aucune façon.", pourquoi: "Le groupe le sait en puissance : en mettant tout en commun, il le saurait. C'est justement ce que mesure le savoir distribué." },
      ],
    },
    {
      id: "vf-prive",
      niveau: 1,
      notions: ["partage", "commun"],
      type: "vraifaux",
      affirmation: "Trois amis lisent chacun, en privé, le même message. Son contenu est alors un savoir commun des trois.",
      juste: false,
      pourquoi: "Chacun le sait : c'est « tout le monde sait ». Mais aucun ne sait que les autres l'ont lu : le niveau 2 manque, et le savoir commun bien plus encore. Il aurait fallu un événement public, comme une lecture à voix haute devant les trois.",
    },
    {
      id: "c2-e01",
      niveau: 1,
      notions: [
        "homonymes-ep"
      ],
      type: "qcm",
      question: "Que se lit $E_G φ$ ?",
      options: [
        {
          t: "« Tout le monde dans le groupe $G$ sait que $φ$. »",
          juste: true,
          pourquoi: "$E_G φ$ est la conjonction des $K_a φ$ pour $a$ dans $G$."
        },
        {
          t: "« Il existe un agent de $G$ qui sait que $φ$. »",
          pourquoi: "C'est l'opérateur « quelqu'un sait », plus faible ; $E_G$ demande que **chacun** sache."
        },
        {
          t: "« $φ$ existe » (le *E!* de la logique libre).",
          pourquoi: "Même lettre, autre logique : $E_G$ porte sur une formule, *E!* sur un terme."
        },
        {
          t: "« Sur au moins un chemin, $φ$ » (le $E$ de la CTL).",
          pourquoi: "Autre logique encore ; ici E n'est pas un quantificateur de chemins."
        }
      ]
    },
    {
      id: "c07",
      niveau: 2,
      notions: ["chemins"],
      type: "nombre",
      question: "Dans la chaîne de quatre mondes (w1 – w2 par $a$, w2 – w3 par $b$, w3 – w4 par $a$, relations réflexives), combien de mondes sont atteints depuis w1 par un chemin d'au moins un pas dans la réunion des relations de $a$ et de $b$ ?",
      reponse: 4,
      pourquoi: "Un pas mène à w1 (par réflexivité) et à w2 ; deux pas à w3 ; trois pas à w4. Tous les mondes, w1 compris, sont atteints : 4. C'est ce qui rend $C_{a,b} p$ fausse dès que $p$ est fausse en un seul monde de la chaîne.",
    },
    {
      id: "c08",
      niveau: 2,
      notions: ["niveaux"],
      type: "mondes",
      modele: chaine4,
      formule: "E_{a,b} E_{a,b} p",
      consigne: "Dans la chaîne de quatre mondes ($p$ fausse seulement en w4), touche les mondes où $E_{a,b} E_{a,b} p$ est vraie.",
      explication: "Il faut que $p$ soit vraie dans tous les mondes à deux pas ou moins : seul w1 est à trois pas de w4.",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["commun", "chemins"],
      type: "monde",
      modele: chaine4,
      formule: "C_{a,b} p",
      monde: "w1",
      consigne: "Le savoir commun $C_{a,b} p$ est-il vrai en w1 ?",
      explication: "$E_{a,b} p$ et $E_{a,b} E_{a,b} p$ sont vraies en w1, mais $C$ demande **tous** les niveaux. Un chemin de trois pas (w1, w2, w3, w4) mène à w4, où $p$ est fausse.",
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["composantes", "commun"],
      type: "mondes",
      modele: composantes,
      formule: "C_{a,b} p",
      consigne: "Dans le modèle à cinq mondes et deux composantes ($p$ fausse seulement en w5), touche les mondes où $p$ est un savoir commun de $a$ et $b$.",
      explication: "Un monde de la composante {w3, w4, w5} atteint w5 par un chemin, où $p$ est fausse. Dans {w1, w2}, $p$ est vraie partout.",
    },
    {
      id: "c12",
      niveau: 2,
      notions: ["composantes", "niveaux"],
      type: "mondes",
      modele: composantes,
      formule: "E_{a,b} p",
      consigne: "Dans le même modèle, en quels mondes tout le monde sait-il $p$ ? Compare avec la réponse sur $C_{a,b} p$.",
      explication: "En w3, $a$ sait $p$ (sa classe est {w3}) et $b$ aussi (classe {w3, w4}) : $E_{a,b} p$ est vraie, alors que $C_{a,b} p$ est fausse. Les niveaux n'ont pas encore atteint w5.",
    },
    {
      id: "n-colorier",
      niveau: 2,
      notions: ["composantes", "chemins"],
      type: "nombre",
      question: "Dans le modèle à deux composantes ($a$ confond w1 et w2, puis w4 et w5 ; $b$ confond w3 et w4), tu pars de w4 et tu colories selon la méthode du savoir commun. Combien de mondes colories-tu en tout, w4 compris ?",
      reponse: 3,
      pourquoi: "De w4, $a$ mène à w5 et $b$ à w3 ; de w3 et de w5, aucun agent ne mène à un monde nouveau. On colorie {w3, w4, w5} : trois mondes, la composante de w4. Le savoir commun en w4 est ce qui est vrai dans ces trois mondes.",
    },
    {
      id: "c14",
      niveau: 2,
      notions: ["commun"],
      type: "qcm",
      question: "Quelle lecture de $C_G φ$ est la bonne ?",
      options: [
        { t: "$φ$ est vraie, tout le monde le sait, tout le monde sait que tout le monde le sait, et ainsi de suite, sans fin.", juste: true, pourquoi: "C'est la conjonction de tous les niveaux *E_G^k φ*, k ≥ 1 (avec $φ$ elle-même quand les agents sont factifs)." },
        { t: "Un agent du groupe sait $φ$.", pourquoi: "C'est $K_a φ$ pour un $a ∈ G$, bien plus faible : c'est un savoir individuel." },
        { t: "Tout le monde sait que $φ$, c'est-à-dire seulement le premier niveau.", pourquoi: "C'est $E_G φ$ : il s'arrête au premier niveau." },
        { t: "Le groupe saurait $φ$ en mettant ses savoirs en commun.", pourquoi: "C'est le savoir distribué $D_G φ$, qui se calcule avec l'intersection des relations." },
      ],
    },
    {
      id: "c41",
      niveau: 2,
      notions: ["partage"],
      type: "valide-modal",
      formule: "E_{a,b} p ↔ (K_a p ∧ K_b p)",
      systeme: "S5",
      consigne: "Tout le monde sait $p$ : cela revient-il à dire que chacun des deux agents sait $p$ ? Si la formule n'est pas valide, construis un contre-modèle.",
    },
    {
      id: "c42",
      niveau: 2,
      notions: ["partage", "niveaux"],
      type: "formaliser",
      phrase: "Aïcha et Karim savent tous les deux qu'il pleut, mais Aïcha ne sait pas que Karim le sait.",
      dictionnaire: { a: "Aïcha", b: "Karim", p: "il pleut" },
      attendue: "E_{a,b} p ∧ ¬K_a K_b p",
    },
    {
      id: "c2-e02",
      niveau: 2,
      notions: [
        "homonymes-ep"
      ],
      type: "vraifaux",
      affirmation: "Le $D$ de $D_G$ et le $D$ de l'axiome $D$ désignent la même chose : le savoir distribué.",
      juste: false,
      pourquoi: "$D_G$ est le savoir distribué du groupe ; l'axiome $D$ ($K_a φ → ¬K_a ¬φ$) dit que le savoir est cohérent. Même lettre, deux objets."
    },
    {
      id: "c15",
      niveau: 3,
      notions: ["niveaux", "partage"],
      type: "construire-kripke",
      vraies: ["E_{a,b} p", "¬K_a K_b p"],
      fausses: [],
      systeme: "S5",
      tailleMax: 3,
      consigne: "Construis un modèle S5 à deux agents et un monde où tout le monde sait $p$ mais où $a$ ne sait pas que $b$ le sait.",
    },
    {
      id: "c16",
      niveau: 3,
      notions: ["niveaux"],
      type: "valide-modal",
      formule: "E_{a,b} p → E_{a,b} E_{a,b} p",
      systeme: "S5",
      consigne: "Cette formule est-elle valide en S5 pour deux agents ? Si non, construis un contre-modèle.",
    },
    {
      id: "c17",
      niveau: 3,
      notions: ["commun", "niveaux"],
      type: "construire-kripke",
      vraies: ["E_{a,b} p"],
      fausses: ["C_{a,b} p"],
      systeme: "S5",
      tailleMax: 3,
      consigne: "Un seul niveau suffit-il pour le savoir commun ? Construis un modèle S5 et un monde où tout le monde sait $p$ sans que $p$ soit un savoir commun.",
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["point-fixe"],
      type: "qcm",
      question: "Que dit l'axiome du point fixe $C_G φ ↔ E_G(φ ∧ C_G φ)$ ?",
      options: [
        { t: "$φ$ est un savoir commun exactement quand tout le monde sait à la fois $φ$ et que $φ$ est un savoir commun.", juste: true, pourquoi: "C'est la définition circulaire du savoir commun, vraie pour la bonne sémantique (chemins) : chaque successeur voit $φ$, et tout ce qu'on peut atteindre ensuite aussi." },
        { t: "$C_G φ$ est équivalente à $φ$.", pourquoi: "Faux : $φ$ peut être vraie sans que personne ne le sache." },
        { t: "$C_G φ$ est équivalente à $E_G φ$.", pourquoi: "Faux : la chaîne de trois mondes sépare les deux." },
        { t: "Le savoir commun est le plus petit point fixe de X ↦ $E_G$(φ ∧ X).", pourquoi: "C'est le plus **grand** point fixe. Dans un modèle S5, le plus petit est vide (le faux vérifie aussi l'équation), et c'est la règle d'induction qui exclut cette lecture trop pauvre." },
      ],
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["proprietes-c"],
      type: "vraifaux",
      affirmation: "La formule $C_G φ → C_G C_G φ$ est valide dans tous les modèles, même quand les agents n'ont aucune propriété particulière (pas de transitivité).",
      juste: true,
      pourquoi: "La relation de $C_G$ est une clôture transitive : elle est toujours transitive, que les relations des agents le soient ou non. C'est précisément ce qui manque à $E_G$.",
    },
    {
      id: "c20",
      niveau: 3,
      notions: ["proprietes-c"],
      type: "qcm",
      question: "Que faut-il supposer sur les relations des agents pour que $C_G φ → φ$ soit valide ?",
      options: [
        { t: "Qu'elles soient réflexives (savoir factif).", juste: true, pourquoi: "Alors tout monde est atteint de lui-même par un chemin d'un pas : $φ$ est vraie en $w$. Sans cela, $C_G φ$ ne dit rien du monde courant." },
        { t: "Qu'elles soient transitives.", pourquoi: "La transitivité ne donne pas la factivité : dans un cadre transitif où le monde courant ne se voit pas lui-même, $C_G φ$ peut être vraie sans que $φ$ le soit. La relation de $C_G$ est de toute façon toujours transitive." },
        { t: "Qu'elles soient symétriques.", pourquoi: "La symétrie donne la propriété B (dans $C_G$), pas $φ$ au monde courant." },
        { t: "Aucune hypothèse n'est nécessaire.", pourquoi: "Faux : dans un modèle où aucun agent ne voit le monde courant, $C_G φ$ est vraie sans que $φ$ le soit en ce monde." },
      ],
    },
    {
      id: "c21",
      niveau: 3,
      notions: ["distribue"],
      type: "monde",
      modele: distribue,
      formule: "D_{a,b} q",
      monde: "w1",
      consigne: "Dans le modèle des deux demi-savoirs ($a$ sait $p$, $b$ sait $p → q$), $q$ est-elle un savoir distribué de $a$ et $b$ en w1 ?",
      explication: "Les mondes que ni $a$ ni $b$ ne peut écarter en w1 sont ceux de {w1, w2} ∩ {w1, w3, w4} = {w1}, où $q$ est vraie.",
    },
    {
      id: "c22",
      niveau: 3,
      notions: ["distribue", "partage"],
      type: "mondes",
      modele: distribue,
      formule: "K_a q ∨ K_b q",
      consigne: "Touche les mondes où l'un des deux agents au moins sait $q$ (il n'y en a peut-être aucun).",
      explication: "Les classes de $a$ mêlent toujours un monde $q$ et un monde $¬q$ (w1 – w2, w3 – w4). Pour $b$, la classe {w1, w3, w4} mêle aussi $q$ et $¬q$ (w4), et la classe {w2} est celle où $q$ est fausse : $b$ y sait $¬q$, pas $q$. Aucun monde ne convient.",
    },
    {
      id: "c24",
      niveau: 3,
      notions: ["distribue", "partage"],
      type: "qcm",
      question: "Laquelle de ces implications n'est PAS valide en S5 (agents $a$ et $b$) ?",
      options: [
        { t: "$D_{a,b} p → E_{a,b} p$", juste: true, pourquoi: "Le modèle de deux mondes (a ne distingue pas, b distingue) la réfute : $p$ est distribuée mais $a$ ne la sait pas." },
        { t: "$E_{a,b} p → K_a p$", pourquoi: "Valide : $E_{a,b} p$ est $K_a p ∧ K_b p$." },
        { t: "$K_a p → D_{a,b} p$", pourquoi: "Valide : l'intersection de relations est plus petite que chacune d'elles." },
        { t: "$C_{a,b} p → E_{a,b} p$", pourquoi: "Valide : $C$ implique chaque niveau, en particulier le premier." },
      ],
    },
    {
      id: "c25",
      niveau: 3,
      notions: ["distribue"],
      type: "valide-modal",
      formule: "E_{a,b} E_{a,b} p → E_{a,b} p",
      systeme: "S5",
      consigne: "Le niveau 2 du savoir mutuel entraîne-t-il le niveau 1 quand le savoir est factif ? Si non, construis un contre-modèle.",
    },
    {
      id: "c43",
      niveau: 3,
      notions: ["niveaux", "partage"],
      type: "formaliser",
      phrase: "Tout le monde sait qu'il pleut et tout le monde sait que tout le monde le sait, mais Aïcha ne sait pas que Karim sait qu'elle le sait.",
      dictionnaire: { a: "Aïcha", b: "Karim", p: "il pleut" },
      attendue: "E_{a,b} E_{a,b} p ∧ ¬K_a K_b K_a p",
    },
    {
      id: "c44",
      niveau: 3,
      notions: ["distribue"],
      type: "vraifaux",
      affirmation: "La formule $(K_a p ∧ K_b (p → q)) → D_{a,b} q$ est valide : si $a$ sait $p$ et $b$ sait $p → q$, alors $q$ est un savoir distribué de $a$ et $b$.",
      juste: true,
      pourquoi: "Un monde que ni $a$ ni $b$ ne peut écarter est accessible par les deux relations : $p$ y est vraie (par $a$) et $p → q$ aussi (par $b$), donc $q$. La réciproque est fausse : $q$ peut être un savoir distribué sans que $a$ sache $p$ ni $b$ sache $p → q$.",
    },
    {
      id: "c2-e03",
      niveau: 3,
      notions: [
        "homonymes-ep"
      ],
      type: "qcm",
      question: "Dans quel ordre vont, du plus faible au plus fort, $K_a φ$ pour un $a$ de $G$, $E_G φ$ et $C_G φ$ ?",
      options: [
        {
          t: "$K_a φ$, puis $E_G φ$, puis $C_G φ$.",
          juste: true,
          pourquoi: "Un seul agent sait, puis tous savent, puis tous savent que tous savent, à l'infini : $C_G φ$ implique $E_G φ$, qui implique $K_a φ$ pour chaque $a$ de $G$."
        },
        {
          t: "$C_G φ$, puis $E_G φ$, puis $K_a φ$.",
          pourquoi: "À l'envers : le savoir commun est le plus fort."
        },
        {
          t: "$E_G φ$, puis $K_a φ$, puis $C_G φ$.",
          pourquoi: "$E_G φ$ entraîne $K_a φ$, pas l'inverse."
        },
        {
          t: "Aucun ordre : les trois sont indépendants.",
          pourquoi: "Ils sont liés par implication : $C_G φ → E_G φ → K_a φ$."
        }
      ]
    },
    {
      id: "c26",
      niveau: 4,
      notions: ["distribue"],
      type: "construire-kripke",
      vraies: ["K_a p", "K_b (p → q)", "D_{a,b} q"],
      fausses: ["K_a q", "K_b q"],
      systeme: "S5",
      tailleMax: 3,
      consigne: "Construis un modèle S5 et un monde où $a$ sait $p$, $b$ sait $p → q$, $q$ est un savoir distribué, mais ni $a$ ni $b$ ne sait $q$.",
    },
    {
      id: "c27",
      niveau: 4,
      notions: ["attaque", "niveaux"],
      type: "nombre",
      question: "Dans le modèle des généraux ($p$ = « le premier message est arrivé »), $n$ messages livrés donnent le niveau n - 1. Après 5 messages livrés, quel est le plus haut niveau $k$ de savoir mutuel de $p$ ?",
      reponse: 4,
      pourquoi: "Le monde $m_5$ est à distance 5 de $m_0$ (où $p$ est fausse) : *E^k p* est vraie pour k ≤ 4 et fausse pour k ≥ 5. Chaque message gagne exactement un niveau.",
    },
    {
      id: "c28",
      niveau: 4,
      notions: ["attaque", "niveaux"],
      type: "mondes",
      modele: generaux,
      formule: "E_{a,b} E_{a,b} p",
      consigne: "Dans le modèle des généraux (monde $m_k$ : exactement $k$ messages arrivés), touche les situations où $p$ est un savoir mutuel de niveau 2.",
      explication: "Il faut que $p$ soit vraie à deux pas au plus. Seul $m_3$ y satisfait : depuis $m_2$ ou $m_1$, deux pas suffisent déjà pour atteindre $m_0$, où $p$ est fausse.",
    },
    {
      id: "c29",
      niveau: 4,
      notions: ["attaque"],
      type: "qcm",
      question: "Pourquoi les deux généraux ne peuvent-ils pas se coordonner par messagers capturables ?",
      options: [
        { t: "Le dernier message livré ne peut pas être distingué, par son émetteur, d'une situation où il a été perdu : aucun nombre de messages ne donne le savoir commun.", juste: true, pourquoi: "C'est le cœur de l'argument : le dernier message livré a pu ne pas l'être, et son émetteur agirait pareil. Par récurrence, l'attaque n'a jamais lieu." },
        { t: "Les généraux sont trop éloignés.", pourquoi: "Ce n'est pas une question de distance : si la livraison est garantie en un temps connu, le savoir commun est acquis." },
        { t: "Un général ne sait pas ce qu'il va faire.", pourquoi: "Chaque général sait ce qu'il fait ; ce qui lui échappe est l'état de l'autre." },
        { t: "Il faudrait un nombre infini de généraux.", pourquoi: "Rien à voir : deux généraux suffisent à l'impossibilité." },
      ],
    },
    {
      id: "c30",
      niveau: 4,
      notions: ["attaque"],
      type: "vraifaux",
      affirmation: "Si tous les messages sont livrés à coup sûr, et en exactement une heure, les généraux peuvent obtenir un savoir commun de l'heure de l'attaque.",
      juste: true,
      pourquoi: "Après l'envoi du premier message, au bout d'une heure chacun sait que l'autre a reçu, sait que l'autre sait qu'on l'a reçu, etc. : le délai connu et la livraison garantie rendent public le fait que le message est arrivé. Le théorème d'impossibilité demande que la livraison puisse échouer.",
    },
    {
      id: "c31",
      niveau: 4,
      notions: ["expressivite"],
      type: "vraifaux",
      affirmation: "Il existe un entier $n$ tel que la conjonction *E_{a,b} p ∧ … ∧ E_{a,b}^n p* soit équivalente à $C_{a,b} p$ dans tous les modèles.",
      juste: false,
      pourquoi: "Pour chaque $n$, la chaîne de n + 2 mondes rend vrais les $n$ premiers niveaux et fausse $C_{a,b} p$ (théorème sur la hiérarchie stricte). Le savoir commun ne se réduit à aucun nombre fini de niveaux.",
    },
    {
      id: "c32",
      niveau: 4,
      notions: ["expressivite"],
      type: "qcm",
      question: "Pourquoi la logique épistémique avec $C$ n'est-elle pas compacte ?",
      options: [
        { t: "L'ensemble formé de tous les niveaux *E^k_{a,b} p* (k ≥ 1) et de $¬C_{a,b} p$ est insatisfaisable alors que chacun de ses sous-ensembles finis est satisfaisable.", juste: true, pourquoi: "Chaque sous-ensemble fini ne mentionne qu'un nombre fini de niveaux : une chaîne assez longue le satisfait. L'ensemble entier contredit la clause de $C$." },
        { t: "Parce que le langage est infini.", pourquoi: "Le langage de la logique propositionnelle est aussi infini et elle est compacte ; le défaut vient du caractère infini de la clause de $C$." },
        { t: "Parce que $C_G$ n'est pas un opérateur normal.", pourquoi: "C'est un opérateur normal (distribution, nécessitation) ; la non-compacité a une autre cause." },
        { t: "Parce que les relations d'équivalence ne forment pas une classe élémentaire.", pourquoi: "Elles forment bien une classe élémentaire ; le problème est celui de $C$ (clôture transitive)." },
      ],
    },
    {
      id: "c34",
      niveau: 4,
      notions: ["aumann"],
      type: "qcm",
      question: "Dans le théorème d'Aumann (« on ne peut pas être d'accord pour ne pas l'être »), quelle hypothèse est indispensable avec le savoir commun des probabilités ?",
      options: [
        { t: "Les deux agents partagent la même loi de probabilité a priori.", juste: true, pourquoi: "C'est elle qui donne *μ(A ∩ M) = x μ(M) = y μ(M)* avec la même mesure $μ$. Sans loi a priori commune, deux agents peuvent être en désaccord en connaissant ce désaccord." },
        { t: "Les agents sont rationnels et ne se trompent jamais.", pourquoi: "La rationalité est assurée par le modèle probabiliste ; ce n'est pas elle qui est en cause." },
        { t: "Les agents ont la même partition.", pourquoi: "Faux : sinon il n'y aurait pas de désaccord possible ; l'intérêt est que les partitions sont différentes." },
        { t: "L'événement A est un savoir commun.", pourquoi: "Ce n'est pas l'événement qui doit être commun, mais les valeurs des probabilités a posteriori." },
      ],
    },
    {
      id: "c37",
      niveau: 4,
      notions: ["chemins"],
      type: "cadre",
      modele: reunion,
      consigne: "Ce modèle porte la réunion des relations de $a$ et de $b$ de la chaîne de trois mondes, vue comme une seule relation (celle de *E_{a,b}*). Quelles propriétés a-t-elle ? Que manque-t-il pour avoir la relation de *C_{a,b}* ?",
      explication: "Elle est réflexive et symétrique mais non transitive : w1 voit w2, w2 voit w3, mais w1 ne voit pas w3. La clôture transitive ajoute le couple manquant ; c'est ce que lit *C_{a,b}*.",
    },
    {
      id: "c33",
      niveau: 5,
      notions: ["induction", "point-fixe"],
      type: "qcm",
      question: "On veut prouver $C_G(p ∧ q) → C_G p$ avec la règle d'induction (de $φ → E_G(ψ ∧ φ)$, conclure $φ → C_G ψ$). Quels $φ$ et $ψ$ faut-il prendre ?",
      options: [
        { t: "$φ$ = $C_G(p ∧ q)$ et $ψ$ = $p$ ; la prémisse $C_G(p ∧ q) → E_G(p ∧ C_G(p ∧ q))$ se prouve par le point fixe.", juste: true, pourquoi: "Le point fixe donne $C_G(p ∧ q) → E_G((p ∧ q) ∧ C_G(p ∧ q))$ ; on affaiblit sous $E_G$ pour obtenir $p ∧ C_G(p ∧ q)$." },
        { t: "$φ$ = $p$ et $ψ$ = $q$.", pourquoi: "La prémisse $p → E_G(q ∧ p)$ n'est pas prouvable : $p$ seule ne dit rien du savoir ni de $q$." },
        { t: "$φ$ = $p ∧ q$ et $ψ$ = $p$.", pourquoi: "La prémisse $(p ∧ q) → E_G(p ∧ p ∧ q)$ est fausse : $p ∧ q$ vraie n'entraîne pas que tout le monde le sait." },
        { t: "$φ$ = $C_G p$ et $ψ$ = $p ∧ q$.", pourquoi: "On aurait besoin de $C_G p → C_G(p ∧ q)$, c'est-à-dire de $q$ : faux." },
      ],
    },
    {
      id: "c35",
      niveau: 5,
      notions: ["aumann", "composantes"],
      type: "nombre",
      question: "Six états 1, …, 6. La partition de l'agent 1 est {1,2}, {3,4}, {5}, {6} ; celle de l'agent 2 est {1}, {2,3}, {4}, {5,6}. Combien de cellules a le meet des deux partitions (la plus fine partition plus grossière que les deux) ?",
      reponse: 2,
      pourquoi: "Les états 1 et 2 sont reliés par l'agent 1, 2 et 3 par l'agent 2, 3 et 4 par l'agent 1 : {1, 2, 3, 4} est une composante. Les états 5 et 6 sont reliés par l'agent 2 : {5, 6} en est une autre. Deux cellules.",
    },
    {
      id: "c36",
      niveau: 5,
      notions: ["lewis", "induction"],
      type: "qcm",
      question: "Quelle est l'idée de l'analyse de Lewis (1969) du savoir commun par une « base » A ?",
      options: [
        { t: "Chacun a une raison de croire A ; A montre à chacun que chacun a une raison de croire A ; A montre à chacun que $ψ$. Alors $ψ$ est un savoir commun.", juste: true, pourquoi: "C'est une récurrence unique qui remplace l'infinité des niveaux ; elle correspond à la règle d'induction : $φ → E_G(ψ ∧ φ)$ donne $φ → C_G ψ$." },
        { t: "On vérifie un par un les niveaux jusqu'à ce qu'ils s'arrêtent d'être vrais.", pourquoi: "C'est l'itération naïve ; elle n'arrive jamais à son terme, ce que Lewis veut précisément contourner." },
        { t: "Le savoir commun est une croyance partagée par un très grand nombre d'agents.", pourquoi: "Aucun rapport avec le nombre : même deux agents peuvent partager un savoir commun." },
        { t: "Le savoir commun résulte toujours d'un message écrit.", pourquoi: "Lewis parle de n'importe quel événement public (un geste, une cloche, la présence visible de tous)." },
      ],
    },
    {
      id: "c38",
      niveau: 5,
      notions: ["point-fixe", "proprietes-c"],
      type: "vraifaux",
      affirmation: "Pour tout modèle et toute formule $φ$, $C_G φ$ est vraie en un monde si et seulement si $E_G(φ ∧ C_G φ)$ y est vraie.",
      juste: true,
      pourquoi: "C'est l'axiome du point fixe, valide pour la sémantique par chemins. Pour $→$, un chemin d'un pas donne $φ$ et les chemins plus longs repassent par un successeur qui voit $C_G φ$ ; pour ←, tout chemin est soit d'un pas, soit un pas suivi d'un chemin qui part d'un monde vérifiant $C_G φ$.",
    },
    {
      id: "c39",
      niveau: 5,
      notions: ["induction"],
      type: "vraifaux",
      affirmation: "La règle d'induction autorise, de n'importe quelle hypothèse locale $Γ ⊢ φ → E_G(ψ ∧ φ)$, à conclure $Γ ⊢ φ → C_G ψ$.",
      juste: false,
      pourquoi: "La règle n'est valide que pour des **théorèmes** : l'hypothèse « $φ → E_G(ψ ∧ φ)$ » doit être vraie partout dans le modèle, pas seulement au monde où des prémisses $Γ$ sont vraies. Appliquée à une hypothèse locale, elle prouverait des formules fausses (le raisonnement par récurrence sur les chemins exige que la propriété soit vraie en chaque monde atteint, pas seulement en $w$).",
    },
    {
      id: "c40",
      niveau: 5,
      notions: ["expressivite", "commun"],
      type: "qcm",
      question: "Quelle est la complexité de la validité dans *S5_n^C* pour au moins deux agents, comparée à *S5_n* sans $C$ ?",
      options: [
        { t: "EXPTIME-complète, contre PSPACE-complète sans $C$.", juste: true, pourquoi: "Résultat de Halpern et Moses (1992). Le savoir commun fait passer d'une classe à une classe supposée strictement plus difficile." },
        { t: "La même, PSPACE-complète.", pourquoi: "Non : l'opérateur $C_G$ ajoute un point fixe qui, comme dans la logique dynamique PDL, fait monter la complexité." },
        { t: "Indécidable.", pourquoi: "Non : ces logiques ont la propriété du modèle fini et sont décidables." },
        { t: "Polynomiale.", pourquoi: "Non : même sans $C$, la logique de deux agents est PSPACE-complète." },
      ],
    },
  ],
};
