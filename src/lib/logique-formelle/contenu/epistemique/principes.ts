import type { Chapitre, ModeleSaisi } from "../types";

const refl = (mondes: string[]): [string, string][] => mondes.map((w) => [w, w] as [string, string]);

/** Une ligne de quatre mondes : a ne distingue que deux mondes voisins (relation réflexive, symétrique, non transitive). p vraie en w1, w2. */
const marge: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: {
    "K:a": [
      ...refl(["w1", "w2", "w3", "w4"]),
      ["w1", "w2"], ["w2", "w1"], ["w2", "w3"], ["w3", "w2"], ["w3", "w4"], ["w4", "w3"],
    ],
  },
  valuation: { p: ["w1", "w2"] },
};

/** Un préordre confluent (S4.2) : w1 voit w2 et w3, qui voient tous deux w4. p vraie en w4 seulement. */
const diamant: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: {
    "K:a": [
      ...refl(["w1", "w2", "w3", "w4"]),
      ["w1", "w2"], ["w1", "w3"], ["w1", "w4"], ["w2", "w4"], ["w3", "w4"],
    ],
  },
  valuation: { p: ["w4"] },
};

/** Un préordre non confluent (S4 sans .2) : w1 voit w2 et w3, qui ne se voient pas. p vraie en w2. */
const fourche: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "K:a": [...refl(["w1", "w2", "w3"]), ["w1", "w2"], ["w1", "w3"]] },
  valuation: { p: ["w2"] },
};

/**
 * T en un monde (l'exemple 18 de Sandu, transposé) : une relation sérielle, ni réflexive ni transitive. w1 et w4 se voient
 * eux-mêmes, w2 et w3 non. p vraie en w1 et w2. K_a p → p est vraie en w1, w2, w4 et fausse en w3.
 */
const boucles: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { "K:a": [["w1", "w1"], ["w1", "w2"], ["w2", "w3"], ["w3", "w2"], ["w4", "w4"], ["w4", "w3"]] },
  valuation: { p: ["w1", "w2"] },
};

/** Un modèle d'équivalence à deux classes. */
const equiv: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: {
    "K:a": [
      ...refl(["w1", "w2", "w3", "w4"]),
      ["w1", "w2"], ["w2", "w1"], ["w3", "w4"], ["w4", "w3"],
    ],
  },
  valuation: { p: ["w1", "w2"], q: ["w1", "w3"] },
};

export const principes: Chapitre = {
  id: "principes",
  titre: "Les principes du savoir",
  resume:
    "Les axiomes K, T, 4, 5 lus comme principes du savoir ; introspection positive et négative ; S4, S4.2, S4.3 et S5 ; l'omniscience logique et ses remèdes.",
  notions: [
    { id: "axiome-k", nom: "L'axiome K et la nécessitation : le savoir est fermé sous conséquence" },
    { id: "veridicite", nom: "T : la véridicité du savoir" },
    { id: "coherence", nom: "D : la cohérence du savoir" },
    { id: "intro-pos", nom: "4 : l'introspection positive (le principe KK)" },
    { id: "intro-neg", nom: "5 : l'introspection négative" },
    { id: "correspondance", nom: "Les axiomes et les propriétés de la relation d'indiscernabilité" },
    { id: "systemes", nom: "S4, S4.2, S4.3, S5 : quelle logique pour le savoir ?" },
    { id: "omniscience", nom: "L'omniscience logique" },
    { id: "cloture-sceptique", nom: "Clôture forte et clôture modeste ; l'argument sceptique (Unger, Stroud, DeRose)" },
    { id: "remedes", nom: "Les remèdes : mondes impossibles, conscience, justification" },
    { id: "trois-k", nom: "K opérateur, K axiome, K système ; B croyance, B axiome" },
    { id: "t-local", nom: "T en un monde : c'est la boucle de ce monde qui compte, non la réflexivité du cadre" },
    { id: "partition", nom: "Réflexive et euclidienne, c'est exactement une équivalence : pourquoi T et 5 donnent une partition" },
    { id: "marge", nom: "La marge d'erreur (Williamson) : savoir sans savoir qu'on sait" },
  ],
  sections: [
    {
      id: "k",
      titre: "L'axiome K : un savoir fermé sous conséquence",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Savoir et croire » a donné la clause de vérité de $K_a$. Elle fait de $K_a$ un opérateur modal **normal**, et tout ce que la logique modale démontre de $□$ (voir le chapitre « Le système K » de la logique modale) vaut pour lui. Deux principes en découlent. On les lit ici comme des affirmations sur le savoir.",
        },
        {
          b: "def",
          titre: "l'axiome K (distribution)",
          t: "Pour toutes formules $φ$ et $ψ$ : $K_a(φ → ψ) → (K_a φ → K_a ψ)$. Lecture : si $a$ sait que $φ$ entraîne $ψ$, et s'il sait que $φ$, alors il sait que $ψ$. L'axiome est valide dans tous les modèles, quelle que soit la relation de $a$.",
        },
        {
          b: "piege",
          titre: "trois K à ne pas confondre : l'opérateur, l'axiome, le système",
          t: [
            "La lettre K désigne ici trois choses. L'**opérateur** $K_a$ est le savoir de l'agent $a$ (il s'applique à une formule). L'**axiome K** est la formule de distribution $K_a(φ → ψ) → (K_a φ → K_a ψ)$ ; il tire son nom de Kripke, non du mot « knowledge ». Le **système K** (ou K₁ à un agent) est la logique minimale qui a cet axiome et la nécessitation, celle de « Le système K » de la logique modale. Quand on dit « le savoir obéit à K », on parle de l'axiome : $K_a$ distribue sur les implications. Quand on dit « le savoir est de type S5 », on parle du système. Même lettre, trois rôles.",
            "La même mise en garde vaut pour **B** : la croyance $B_a$, l'axiome de Brouwer *φ → □◇φ* et le système B sont trois objets distincts (voir « La croyance »)."
          ]
        },
        {
          b: "thm",
          nom: "validité de K",
          t: "La formule $K_a(φ → ψ) → (K_a φ → K_a ψ)$ est vraie en tout monde de tout modèle.",
          preuve: "C'est le modus ponens appliqué dans chaque monde que $a$ ne peut pas exclure : si $φ → ψ$ et $φ$ y sont vraies, $ψ$ l'est aussi. La preuve détaillée est celle du théorème « K est valide », dans le chapitre « Le système K » de la logique modale, en lisant $K_a$ à la place de la boîte.",
        },
        {
          b: "def",
          titre: "la règle de nécessitation",
          t: "Si $φ$ est une **thèse** (valide), alors $K_a φ$ aussi. Lecture : l'agent sait toutes les vérités logiques. La règle porte sur la validité, non sur la vérité : de « $φ$ est vraie » on ne tire pas « $a$ sait que $φ$ ».",
        },
        {
          b: "p",
          t: "On tire de K et de la nécessitation deux autres propriétés, qu'on utilisera plus bas. D'abord le savoir distribue sur la conjonction (voir « Savoir et croire »). Ensuite le savoir est **fermé sous la conséquence logique** : si $φ ⊨ ψ$ (lis : « $ψ$ découle logiquement de $φ$ », c'est-à-dire que toute situation qui rend $φ$ vraie rend $ψ$ vraie), alors $K_a φ ⊨ K_a ψ$. En effet, en tout monde $w$ où $K_a φ$ est vraie, $φ$ est vraie dans tous les mondes accessibles, donc $ψ$ aussi, donc $K_a ψ$ est vraie en $w$.",
        },
        {
          b: "retenir",
          titre: "Le noyau commun à tous les systèmes épistémiques",
          t: [
            "$K_a(φ → ψ) → (K_a φ → K_a ψ)$ : le savoir est fermé sous le modus ponens.",
            "Si $φ$ est valide, $K_a φ$ l'est : on sait les thèses de la logique.",
            "Le savoir ne distribue pas sur $∨$ (voir « Savoir et croire »).",
            "Avec T et les axiomes d'introspection ci-dessous, ils forment les systèmes épistémiques ; seuls T, D, 4 et 5 se choisissent.",
          ],
        },
        {
          b: "rem",
          t: "Ces deux principes sont **forts**. Ils vont poser un problème sérieux, celui de l'omniscience logique, étudié plus bas. Pour l'instant, retiens qu'ils sont inévitables dès qu'on prend la sémantique des mondes possibles : ils en sont des conséquences, non des axiomes qu'on pourrait retirer.",
        },
      ],
    },
    {
      id: "t",
      titre: "T et D : le savoir est vrai, donc cohérent",
      blocs: [
        {
          b: "ex",
          titre: "le magasin fermé",
          t: "Tu dis : « Je sais que la boulangerie est ouverte. » Tu arrives : le rideau est baissé. Tu ne diras pas « je savais qu'elle était ouverte, mais elle était fermée » ; tu diras « je **croyais** qu'elle était ouverte ». Le verbe « savoir » ne supporte pas l'erreur : si l'on découvre que c'était faux, on retire le mot (c'est le deuxième constat de Chisholm, chapitre « Savoir et croire »).",
        },
        {
          b: "def",
          titre: "véridicité (axiome T)",
          t: "$K_a φ → φ$ : ce qui est su est vrai (lis : « si $a$ sait que $φ$, alors $φ$ »). On dit que le savoir est **factif**.",
        },
        {
          b: "p",
          t: "La factivité est ce qui distingue le savoir de la croyance : on peut croire à tort, on ne *sait* pas le faux. C'est ce que dit la condition de vérité de l'analyse tripartite (voir « Savoir et croire »). Pour les mondes : T est valide sur un cadre si et seulement si sa relation est **réflexive**. Réflexivité veut dire que chaque monde fait partie de ses propres alternatives : *le monde réel n'est jamais exclu par ce que l'agent sait*.",
        },
        {
          b: "p",
          t: "Pour la correspondance entre axiomes et propriétés (T et réflexivité, 4 et transitivité, 5 et euclidianité) et sa preuve, voir le chapitre « Axiomes et propriétés des cadres » de la logique modale. On l'utilise ici sans la redémontrer ; on en donne seulement, pour chaque axiome, la raison intuitive.",
        },
        {
          b: "def",
          titre: "cohérence (axiome D)",
          t: "$K_a φ → ¬K_a ¬φ$ : on ne sait pas à la fois $φ$ et son contraire. Sémantiquement, la relation est **sérielle**.",
        },
        {
          b: "thm",
          nom: "T entraîne D",
          t: "Toute formule $K_a φ → ¬K_a ¬φ$ est une thèse de tout système qui contient T.",
          preuve: "Supposons $K_a φ$ et $K_a ¬φ$. Par T, $φ$ et $¬φ$ sont vraies : contradiction. On conclut $K_a φ → ¬K_a ¬φ$. Du côté des cadres : une relation réflexive est sérielle (chaque monde se voit lui-même).",
        },
        {
          b: "piege",
          titre: "T ne passe pas à la croyance",
          t: "Les systèmes de la croyance gardent D (on ne croit pas à des contradictions) mais pas T (on peut croire du faux). La différence entre savoir et croyance est donc, du point de vue des axiomes, la différence entre T et D ; le chapitre « La croyance » la développe.",
        },
        {
          b: "h",
          t: "T en un monde : ce qui compte, c'est la boucle",
        },
        {
          b: "p",
          t: "La correspondance parle d'un cadre entier : T est valide partout exactement quand chaque monde se voit. Mais on peut aussi se demander ce qui se passe **en un seul monde** d'un cadre qui n'est pas réflexif. Le modèle suivant répond pas à pas.",
        },
        {
          b: "ex",
          titre: "T vraie ici, fausse là",
          t: [
            "Quatre mondes. $w1$ voit $w1$ et $w2$ ; $w2$ voit $w3$ ; $w3$ voit $w2$ ; $w4$ voit $w4$ et $w3$. Seuls $w1$ et $w4$ se voient eux-mêmes. $p$ est vraie en $w1$ et $w2$. Évaluons $K_a p → p$ monde par monde.",
            "En $w1$ : $a$ envisage $w1$ et $w2$, où $p$ est vraie ; $K_a p$ est vraie, et $p$ aussi : T est vraie.",
            "En $w2$ : $a$ n'envisage que $w3$, où $p$ est fausse ; $K_a p$ est fausse, donc l'implication est vraie.",
            "En $w3$ : $a$ n'envisage que $w2$, où $p$ est vraie ; $K_a p$ est vraie, mais $p$ est fausse en $w3$ : T est **fausse**. L'agent « sait » une chose fausse, parce que son information exclut le monde où il se trouve.",
            "En $w4$ : $a$ envisage $w4$ et $w3$, où $p$ est fausse ; $K_a p$ est fausse, l'implication vraie.",
          ],
        },
        {
          b: "kripke",
          modele: boucles,
          formules: ["K_a p", "p", "K_a p → p", "K_a p ∧ ¬p"],
          titre: "Un cadre sériel, ni réflexif ni transitif",
          legende: "T est vraie en $w1$, $w2$ et $w4$, fausse en $w3$. En $w1$ et en $w4$, qui se voient eux-mêmes, elle le resterait quelle que soit la valuation ; en $w2$, elle n'est vraie que par chance : rends $p$ vraie en $w3$ seulement, et elle y devient fausse.",
        },
        {
          b: "thm",
          nom: "T en un monde",
          t: "Soit $w$ un monde d'un cadre. La formule $K_a p → p$ est vraie en $w$ pour **toute** valuation si et seulement si $w$ se voit lui-même (*w R_a w*).",
          preuve: "Si *w R_a w* et que $K_a p$ est vraie en $w$, $p$ est vraie dans tout monde que $w$ voit, donc en $w$. Si $w$ ne se voit pas, rends $p$ vraie partout sauf en $w$ : $K_a p$ est vraie en $w$ et $p$ fausse. C'est la preuve de la correspondance de T (chapitre « Axiomes et propriétés des cadres »), qui ne regarde en fait que le monde $w$.",
        },
        {
          b: "p",
          t: "Lu pour le savoir : ce qui rend vrai, en un monde, ce que l'agent y sait, c'est que ce monde fasse partie de ses propres alternatives. Un agent dont l'information exclut la situation réelle peut « savoir » du faux : c'est l'erreur de modélisation du dé décrite dans « Savoir et croire » (piège « le monde réel parmi les alternatives »).",
        },
        {
          b: "piege",
          titre: "la réciproque est fausse",
          t: "« T est vraie en $w$, donc $w$ se voit lui-même » : non. En $w2$, qui ne se voit pas, T est vraie, parce que son antécédent $K_a p$ y est faux. Une formule vraie en un monde, pour **une** valuation, ne dit rien de la relation ; seule sa vérité pour **toutes** les valuations le fait.",
        },
      ],
    },
    {
      id: "introspection",
      titre: "Les axiomes d'introspection : 4 et 5",
      blocs: [
        {
          b: "p",
          t: "Deux axiomes disent ce qu'un agent sait **de son propre savoir**. Ils sont plus discutables que T.",
        },
        {
          b: "def",
          titre: "introspection positive (axiome 4, principe KK)",
          t: "$K_a φ → K_a K_a φ$ : si $a$ sait que $φ$, alors il sait qu'il le sait. Cadre : relation **transitive** (si $w$ voit $v$ et $v$ voit $u$, alors $w$ voit $u$).",
        },
        {
          b: "ex",
          titre: "le gaz éteint",
          t: "Tu as éteint le gaz avant de partir, et tu t'en souviens nettement. Si l'on te demande « tu en es sûr ? », tu réponds sans hésiter : « oui, je sais que je l'ai éteint ». Tu sais, et tu sais que tu sais. L'axiome 4 fait de cette transparence une loi : **tout** savoir s'accompagne du savoir qu'on l'a.",
        },
        {
          b: "p",
          t: "Pourquoi la transitivité ? Savoir que l'on sait $φ$, c'est que $φ$ soit sue dans chaque monde qu'on ne peut pas exclure, donc que $φ$ soit vraie dans tout ce que **ces** mondes-là ne peuvent pas exclure. La transitivité dit que les alternatives de mes alternatives sont déjà mes alternatives : $φ$, vraie dans toutes les miennes, l'est donc dans les leurs.",
        },
        {
          b: "def",
          titre: "introspection négative (axiome 5)",
          t: "$¬K_a φ → K_a ¬K_a φ$ : si $a$ ne sait pas que $φ$, alors il sait qu'il ne le sait pas. Cadre : relation **euclidienne** (si $w$ voit $u$ et $v$, alors $u$ voit $v$).",
        },
        {
          b: "ex",
          titre: "le code de la porte, la capitale de l'Australie",
          t: [
            "Tu ne connais pas le code de la porte d'un ami, et tu le sais bien : tu ne prétends pas l'ouvrir. Sur ce point, 5 est satisfait : tu ignores, et tu sais que tu ignores.",
            "Karim, lui, croit dur comme fer que la capitale de l'Australie est Sydney. Soit $p$ : « la capitale de l'Australie est Canberra », et soit $a$ l'agent Karim. Karim ne sait pas $p$ ; et, interrogé, il répondrait avec assurance : il ne sait pas qu'il l'ignore. En lui, $¬K_a p ∧ ¬K_a ¬K_a p$ est vraie, et 5 est en défaut.",
          ],
        },
        {
          b: "p",
          t: "Pourquoi l'euclidianité ? Si je ne sais pas $φ$, il y a un monde $v$, que je ne peux pas exclure, où $φ$ est fausse. Savoir cette ignorance, c'est que, depuis **chaque** monde $u$ que je ne peux pas exclure, $v$ reste lui aussi impossible à exclure. C'est ce que dit l'euclidianité : deux mondes que je ne peux pas exclure ne s'excluent pas l'un l'autre.",
        },
        {
          b: "histoire",
          titre: "Hintikka, Socrate et Williamson",
          t: [
            "Hintikka (1962) accepte KK, pour des raisons qui tiennent à son analyse du savoir, mais refuse l'introspection négative. Il retient donc pour le savoir un système voisin de **S4**.",
            "L'idée de l'introspection négative a des échos anciens : dans l'*Apologie* (21d), Socrate dit que ce qu'il ne sait pas, il ne croit pas non plus le savoir. On écarte pourtant 5 sans peine, comme l'a montré l'exemple de Karim.",
            "Timothy Williamson (*Knowledge and its Limits*, 2000, chap. 4–5) attaque même KK par l'argument de la **marge d'erreur** : on peut savoir sans savoir qu'on sait. L'exemple de l'arbre, ci-dessous, en montre le mécanisme.",
          ],
        },
        {
          b: "ex",
          titre: "l'arbre vu de loin (la marge d'erreur)",
          t: [
            "Tu regardes un arbre de loin. Ton œil ne départage pas deux hauteurs voisines, à un mètre près, mais il départage deux hauteurs qui diffèrent de deux mètres. Quatre mondes : l'arbre mesure 10, 11, 12 ou 13 mètres ($w1$ à $w4$). Soit $p$ : « l'arbre mesure au plus 11 mètres ». En réalité, il mesure 10 mètres : tu es en $w1$.",
            "Sais-tu $p$ ? En $w1$, tu ne peux exclure que 10 et 11 mètres ; $p$ est vraie dans les deux : oui, tu sais $p$.",
            "Sais-tu que tu sais $p$ ? Il faudrait que tu saches $p$ dans chaque monde que tu ne peux pas exclure, donc aussi en $w2$ (11 mètres). Or en $w2$, tu ne pourrais pas exclure 12 mètres, où $p$ est fausse : en $w2$, tu ne saurais pas $p$. Donc, en $w1$, tu sais $p$ sans savoir que tu le sais.",
            "C'est l'argument de Williamson : un savoir obtenu avec une marge d'erreur demande que la croyance reste vraie dans les cas **voisins**. Or « voisin d'un voisin » n'est pas « voisin » : l'indiscernabilité perceptive n'est pas transitive, et l'axiome 4 tombe. Le même principe de marge sert, pour les mots vagues, dans le chapitre « Le vague et les degrés » de la logique floue.",
          ],
        },
        {
          b: "kripke",
          modele: marge,
          formules: ["K_a p", "K_a K_a p", "K_a p ∧ ¬K_a K_a p"],
          titre: "T sans 4 : une relation réflexive non transitive",
          legende: "L'arbre vu de loin : $w1$ à $w4$ pour 10 à 13 mètres ; chaque hauteur ne se confond qu'avec ses voisines ; $p$ est vraie en $w1$ et $w2$. La relation est réflexive et symétrique, mais non transitive : $w1$ voit $w2$, qui voit $w3$, sans que $w1$ voie $w3$. T est valide, pas 4 : en $w1$, $K_a p$ est vraie et $K_a K_a p$ fausse.",
        },
        {
          b: "piege",
          titre: "4 ne dit pas que $a$ sait qu'il sait *tout* ce qu'il sait",
          t: "4 se lit pour chaque formule : de $K_a φ$ on tire $K_a K_a φ$. On n'obtient pas une connaissance globale de son propre état. Quant à 5, il demande davantage encore : savoir *ce qu'on ignore*, pour toute $φ$ — ce qui suppose de reconnaître ses lacunes aussi bien que ses acquis.",
        },
        {
          b: "kripke",
          modele: equiv,
          formules: ["K_a p", "¬K_a q", "K_a ¬K_a q", "K_a K_a p"],
          titre: "Dans un modèle d'équivalence, 4 et 5 tiennent",
          legende: "Deux classes : {w1, w2} et {w3, w4}. Là où $K_a p$ est vraie ($w1$, $w2$), $K_a K_a p$ l'est aussi. Là où $¬K_a q$ est vraie (partout, puisque $q$ varie dans chaque classe), $K_a ¬K_a q$ l'est : $a$ sait qu'il ignore $q$.",
        },
      ],
    },
    {
      id: "systemes",
      titre: "Quelle logique pour le savoir ?",
      blocs: [
        {
          b: "p",
          t: "Chaque choix d'axiomes donne un système, présenté dans le chapitre « T, B, S4, S5 et les autres » de la logique modale. Voici ceux qu'on a proposés pour le savoir, lus avec les conditions sur la relation d'indiscernabilité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T", t: "K + T. Relation réflexive. Le minimum : un savoir vrai, sans introspection." },
            { titre: "S4", t: "T + 4. Préordre. Défendu par Hintikka (1962) : on sait ce qu'on sait, mais on ignore parfois ce qu'on ignore." },
            { titre: "S4.2", t: "S4 + $¬K_a ¬K_a φ → K_a ¬K_a ¬φ$ (axiome .2). Préordre **confluent** : deux alternatives ont toujours une alternative commune. Proposé par Lenzen (1978)." },
            { titre: "S4.3", t: "S4 + l'axiome .3. Préordre **sans bifurcation** : les alternatives d'un monde sont rangées en chaîne. Étudié comme logique du savoir par van der Hoek (1993)." },
            { titre: "S5", t: "T + 5. Relation d'équivalence, donc partition. Le système standard en informatique et en économie (Aumann 1976 ; Fagin, Halpern, Moses et Vardi 1995)." },
          ],
        },
        {
          b: "thm",
          nom: "pourquoi T et 5 donnent une partition",
          t: "Une relation est une relation d'équivalence (réflexive, symétrique et transitive) **si et seulement si** elle est réflexive et euclidienne.",
          preuve: "Dans un sens, une équivalence est réflexive, et une relation symétrique et transitive est euclidienne. Dans l'autre, une relation réflexive et euclidienne est symétrique, puis transitive. Les deux sens sont démontrés dans le chapitre « La sémantique de Kripke » de la logique modale (théorème « liens entre propriétés », points (2) et (3)).",
        },
        {
          b: "p",
          t: "Lu pour le savoir : T dit que chaque monde fait partie de ses propres alternatives ; 5 dit que deux alternatives d'un même monde sont alternatives l'une de l'autre. Ensemble, ils découpent les mondes en paquets où chacun voit tous les autres : les classes d'information du chapitre « Savoir et croire ». Attention : 5 seul ne suffit pas. Une relation euclidienne qui n'est pas réflexive (un monde qui voit un autre monde, lequel ne voit que lui-même) n'est pas une partition : c'est la forme des modèles de la croyance.",
        },
        {
          b: "p",
          t: "Les inclusions de systèmes sont strictes et forment une chaîne : **S4 ⊂ S4.2 ⊂ S4.3 ⊂ S5**. Plus le système a de thèses, moins il a de cadres : tout cadre d'équivalence est sans bifurcation, tout cadre sans bifurcation est confluent. Le dernier schéma ($¬K_a ¬K_a φ → K_a ¬K_a ¬φ$, dit axiome .2) exprime en langage épistémique que « si je ne peux exclure de savoir $φ$, alors je sais que je ne peux exclure $φ$ » : l'ignorance a un horizon commun. On le comprend mieux sur des cadres.",
        },
        {
          b: "kripke",
          modele: diamant,
          formules: ["¬K_a p", "K_a ¬K_a p", "¬K_a ¬K_a p"],
          titre: "Un préordre confluent : S4.2 sans 5",
          legende: "Les relations sont réflexives et transitives ; $w2$ et $w3$ se rejoignent en $w4$. 5 est faux : en $w2$, $¬K_a p$ est vraie, mais $K_a ¬K_a p$ est fausse, puisque $w4$ (accessible) vérifie $K_a p$.",
        },
        {
          b: "kripke",
          modele: fourche,
          formules: ["¬K_a ¬K_a p", "K_a ¬K_a ¬p", "¬K_a ¬K_a p → K_a ¬K_a ¬p"],
          titre: "Un préordre non confluent : S4 sans .2",
          legende: "En $w1$, $a$ ne peut exclure de savoir $p$ (il voit $w2$, où il le sait), mais il ne sait pas que $p$ reste possible (il voit aussi $w3$, où il sait $¬p$). L'axiome .2 est faux en $w1$ : la formule du bas est vraie en $w2$ et $w3$, pas en $w1$.",
        },
        {
          b: "thm",
          nom: "S5 réduit les modalités",
          t: "Dans S5, $K_a K_a φ ↔ K_a φ$ et $K_a ¬K_a φ ↔ ¬K_a φ$ sont des thèses : on peut toujours supprimer un $K_a$ devant un $K_a$ ou devant un ¬$K_a$.",
          preuve: "Voir le chapitre « T, B, S4, S5 et les autres » de la logique modale (réduction des modalités dans S5) : la thèse $K_a K_a φ → K_a φ$ vient de T, $K_a φ → K_a K_a φ$ de 4, et les deux autres de 5 et de T. Intuitivement, dans une partition, ce que $a$ sait, il le sait en chaque monde de sa classe.",
        },
        {
          b: "rem",
          t: "La modélisation par partition revient à dire que l'agent sait exactement ce que son information détermine. Si on lui attribue aussi de la croyance, la logique S5 n'est plus adaptée : dans S5, « croire » défini comme $¬K_a ¬K_a φ$ se confond avec $K_a φ$ (voir « La croyance »).",
        },
        {
          b: "retenir",
          titre: "À retenir sur les systèmes",
          t: [
            "K et la nécessitation : communs à tous. T : savoir factif. D : cohérence, conséquence de T.",
            "4 : transitivité (KK, contestée par Williamson). 5 : euclidianité (rejetée par Hintikka).",
            "S4 ⊂ S4.2 ⊂ S4.3 ⊂ S5 ; chaque système a la classe de cadres de ses axiomes.",
            "S5 : le savoir d'un agent idéal, dont l'information est une partition.",
          ],
        },
      ],
    },
    {
      id: "omniscience",
      titre: "L'omniscience logique",
      blocs: [
        {
          b: "p",
          t: "Les deux principes de la première section ont une conséquence sévère : un agent modélisé par la sémantique de Hintikka **sait tout ce qui suit logiquement de ce qu'il sait**.",
        },
        {
          b: "def",
          titre: "omniscience logique",
          t: "Un agent est **logiquement omniscient** quand son savoir est fermé sous la conséquence logique, et contient toutes les vérités logiques. La logique épistémique normale en fait un portrait idéal.",
        },
        {
          b: "ex",
          titre: "les échecs et le sudoku",
          t: "Les règles des échecs décident, en principe, si les blancs peuvent forcer le gain depuis la position de départ : c'est une conséquence logique des règles, que personne ne connaît aujourd'hui. Un agent logiquement omniscient qui connaît les règles le saurait. De même, une grille de sudoku bien posée détermine sa solution : en recevant la grille, tu « sais » déjà, au sens de la logique épistémique standard, la solution que tu vas mettre une heure à trouver.",
        },
        {
          b: "liste",
          items: [
            "**Savoir des thèses** : si $φ$ est valide, alors $K_a φ$ (nécessitation). Un agent saurait toutes les tautologies, même d'une taille astronomique.",
            "**Fermeture sous conséquence** : si $φ ⊨ ψ$, alors $K_a φ ⊨ K_a ψ$. Si $a$ connaît les axiomes dont part la démonstration, il connaîtrait le grand théorème de Fermat, démontré par Wiles (avec Taylor) en 1994–1995 après plus de trois siècles d'efforts.",
            "**Fermeture sous équivalence** : si $φ$ et $ψ$ sont logiquement équivalentes, $K_a φ ↔ K_a ψ$. Un agent qui sait une formule sait sa forme normale, même longue de mille pages.",
            "**Distribution (K)** : $K_a(φ → ψ) → (K_a φ → K_a ψ)$. On suppose que l'agent tire toutes les conséquences d'une étape.",
          ],
        },
        {
          b: "ex",
          titre: "d'où vient le problème, pas à pas",
          t: [
            "Prends $p ∧ q$ et sa reformulation compliquée $¬(¬p ∨ ¬q)$. (1) Ces deux formules sont vraies exactement dans les mêmes mondes : elles sont équivalentes. (2) La clause de $K_a$ ne regarde que les mondes où une formule est vraie, jamais la façon dont elle est écrite. (3) Donc $K_a(p ∧ q)$ et $K_a ¬(¬p ∨ ¬q)$ ont toujours la même valeur.",
            "Le modèle ne voit aucune différence entre une phrase et toutes ses reformulations, même celles qu'un humain mettrait des heures à reconnaître. Ce n'est pas un axiome qu'on aurait mal choisi : c'est la sémantique des mondes possibles elle-même qui produit l'omniscience logique.",
          ],
        },
        {
          b: "p",
          t: "Ce n'est pas une omniscience **factuelle** : $a$ ne sait pas tous les faits, seulement tout ce qui est logiquement impliqué par ce qu'il sait déjà. Mais pour des agents réels, c'est irréaliste. Hintikka l'avait remarqué dès 1962 et introduit les notions de position « défendable » ou « indéfendable » pour ne pas qualifier d'incohérent un agent qui ignore une conséquence de ce qu'il sait ; on parle aujourd'hui du **problème de l'omniscience logique**, nom qu'on lui donne depuis les années 1970.",
        },
        {
          b: "piege",
          titre: "idéalisation ou erreur ?",
          t: "Selon l'usage visé, l'omniscience logique n'est pas un défaut. Pour décrire ce qu'une information **implique** (ce que « sait » un système qui ne perd aucune donnée, ou un joueur idéal), la fermeture est exactement ce qu'on veut : on parle de savoir **implicite**. Pour décrire ce qu'un agent humain peut **dire ou utiliser**, c'est un défaut : on parle de savoir **explicite**.",
        },
        {
          b: "h",
          t: "La clôture en épistémologie, et le scepticisme",
        },
        {
          b: "p",
          t: "Les épistémologues parlent d'un **principe de clôture** : si $a$ sait $φ$ et que $φ$ implique $ψ$, alors $a$ sait $ψ$. Sous cette forme **forte**, c'est la fermeture sous conséquence ci-dessus. La forme **modeste** ne l'exige que pour les implications que l'agent connaît : si $a$ sait $φ$ et sait que $φ$ implique $ψ$, alors $a$ sait $ψ$. C'est exactement l'axiome K : $K_a φ ∧ K_a(φ → ψ) → K_a ψ$.",
        },
        {
          b: "argument",
          premisses: ["K_a(m → ¬c)", "¬K_a ¬c"],
          conclusion: "¬K_a m",
          legende: "L'argument sceptique (Unger, Stroud ; DeRose en étudie les ressorts). Soit $m$ : « j'ai des mains » et $c$ : « je suis un cerveau dans une cuve ». Je sais que mes mains excluent la cuve ; je ne sais pas que je ne suis pas dans une cuve ; donc, par la clôture, je ne sais pas que j'ai des mains.",
        },
        {
          b: "p",
          t: "Pour y échapper, on refuse la prémisse sceptique ou le principe de clôture. Panis fait valoir contre la forme forte qu'on peut savoir « l'espace est courbe » sans connaître toutes les implications de la relativité générale ; la forme modeste, qui ne demande que les implications connues, est plus raisonnable, et c'est celle que valide la logique normale.",
        },
        {
          b: "rem",
          t: "Les réponses à l'argument d'Unger et de Stroud ne relèvent plus de la logique : Moore nie la prémisse sceptique, Dretske et Nozick nient la clôture, le contextualisme fait varier les exigences du savoir, et Panis tient que connaître, c'est résister aux objections actuellement connues, sans avoir à exclure toutes les objections possibles (le Malin Génie compris). Elles sont développées dans le chapitre « Scepticisme, doute et relativisme » du domaine « Théorie de la connaissance » (espace « Philosophie »).",
        },
      ],
    },
    {
      id: "remedes",
      titre: "Les remèdes à l'omniscience",
      blocs: [
        {
          b: "p",
          t: "Plusieurs approches affaiblissent la fermeture. Aucune n'est devenue standard ; chacune conserve une partie de la théorie et en abandonne une autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mondes impossibles", t: "On admet, parmi les alternatives de l'agent, des mondes où la logique ne tient pas (une contradiction y est vraie, ou une tautologie fausse). Hintikka (1975), Rantala (1982). $K_a φ$ vaut toujours « $φ$ est vraie dans toutes les alternatives », mais la fermeture sous conséquence échoue puisque les alternatives n'obéissent plus à la logique. Défaut : la règle du jeu devient arbitraire." },
            { titre: "Voisinages", t: "Scott et Montague (1970), puis Chellas (1980) : on donne à chaque monde $w$ une famille d'ensembles de mondes, les propositions que $a$ sait en $w$. $K_a φ$ est vraie en $w$ si l'ensemble des mondes où $φ$ est vraie appartient à cette famille. Sans condition sur la famille, ni l'axiome K ni la clôture par conjonction ne valent (utile pour la loterie, chapitre « Paradoxes du savoir »). Mais deux formules équivalentes ont le même ensemble de mondes : la fermeture sous équivalence demeure." },
            { titre: "Conscience (awareness)", t: "Fagin et Halpern (1987) : on distingue le savoir **implicite** $K_a φ$ (le savoir de Hintikka, fermé) et le savoir **explicite** *X_a φ* : $a$ sait implicitement que $φ$ et il a $φ$ **à l'esprit** ($φ$ appartient à l'ensemble des formules dont il a conscience en $w$). La conscience n'est pas fermée, donc le savoir explicite non plus." },
            { titre: "Logiques de la justification", t: "Artemov (2001) ; Artemov et Nogina (2005) : on remplace $K_a φ$ par *t : φ*, « $t$ est une justification de $φ$ », où $t$ est un terme de preuve. Un axiome d'application, *s : (φ → ψ) → (t : φ → (s · t) : ψ)*, dit comment les justifications se combinent. Fermer le savoir demande alors de construire le terme, ce qui a un coût." },
            { titre: "Approches syntaxiques et dynamiques", t: "Le savoir est un ensemble de phrases, clos sous certaines règles seulement ; ou on ajoute des opérateurs d'**actions d'inférence** : l'agent doit faire un pas pour déduire. On y reviendra avec les annonces." },
          ],
        },
        {
          b: "histoire",
          titre: "Le terme et le débat",
          t: "Hintikka lui-même, dans « Impossible possible worlds vindicated » (*Journal of Philosophical Logic*, 1975), soutient qu'on peut sauver sa sémantique en y ajoutant des mondes impossibles. Fagin et Halpern (*Artificial Intelligence*, 1987), puis le livre *Reasoning about Knowledge* (Fagin, Halpern, Moses et Vardi, 1995, chap. 9), ont popularisé la conscience. Les logiques de la justification sont plus récentes : Artemov a d'abord construit la logique des preuves LP (1995, 2001), qui réalise S4.",
        },
        {
          b: "rem",
          t: "Aucun de ces remèdes ne gratifie l'agent d'un savoir **gratuit** : chacun a un prix. C'est cette difficulté qui rend la logique épistémique standard utile mais approximative. Pour la suite du cours (agents multiples, connaissance commune, annonces), on garde l'omniscience logique : elle simplifie, et elle n'empêche pas de décrire correctement des situations où ce sont les *faits* ignorés, non les raisonnements, qui comptent.",
        },
        {
          b: "retenir",
          titre: "À retenir sur l'omniscience logique",
          t: [
            "L'agent de Hintikka sait toutes les vérités logiques et toutes les conséquences de ce qu'il sait ; il ne sait pas pour autant tous les faits.",
            "Cela vient de la sémantique elle-même : $K_a$ ne regarde que l'ensemble des mondes où une formule est vraie, non sa forme.",
            "C'est une bonne image du savoir implicite (ce que l'information détermine), une mauvaise du savoir explicite (ce qu'on peut dire ou utiliser).",
            "Remèdes : mondes impossibles, voisinages, conscience, justification, approches syntaxiques ; chacun a un prix.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "q-k",
      niveau: 1,
      notions: ["axiome-k"],
      type: "qcm",
      question: "Que dit l'axiome K appliqué à un agent qui sait ?",
      options: [
        { t: "Si $a$ sait que $φ → ψ$ et sait que $φ$, alors il sait que $ψ$.", juste: true, pourquoi: "C'est la distribution : $K_a(φ → ψ) → (K_a φ → K_a ψ)$. Le savoir est fermé sous le modus ponens." },
        { t: "Si $φ$ est vraie, $a$ sait que $φ$.", pourquoi: "Ce serait l'omniscience factuelle : aucun axiome ne dit cela." },
        { t: "Si $a$ sait que $φ$, alors $φ$ est vraie.", pourquoi: "C'est T, pas K." },
        { t: "Si $a$ sait que $φ$, il sait qu'il le sait.", pourquoi: "C'est l'axiome 4, pas K." },
      ],
    },
    {
      id: "q-t",
      niveau: 1,
      notions: ["veridicite"],
      type: "qcm",
      question: "Que veut dire qu'un savoir est « factif » ?",
      options: [
        { t: "Ce qu'on sait est vrai.", juste: true, pourquoi: "C'est l'axiome T : $K_a φ → φ$. On ne sait pas le faux." },
        { t: "On sait tous les faits.", pourquoi: "Ce serait l'omniscience factuelle, que T n'implique pas : on peut ignorer des vérités." },
        { t: "Ce qu'on sait est nécessaire.", pourquoi: "Savoir une contingence est possible : la factivité n'a rien à voir avec la nécessité." },
        { t: "On sait qu'on sait.", pourquoi: "C'est l'introspection positive (4)." },
      ],
    },
    {
      id: "vf-refl",
      niveau: 1,
      notions: ["veridicite", "correspondance"],
      type: "vraifaux",
      affirmation: "L'axiome T $K_a φ → φ$ est valide sur un cadre si et seulement si la relation est réflexive.",
      juste: true,
      pourquoi: "C'est la correspondance de T (voir le chapitre « Axiomes et propriétés des cadres » de la logique modale) : la réflexivité garantit que le monde réel fait partie de ses alternatives ; sans elle, on construit un contre-modèle.",
    },
    {
      id: "vf-nec",
      niveau: 1,
      notions: ["axiome-k", "omniscience"],
      type: "vraifaux",
      affirmation: "La règle de nécessitation dit : si $φ$ est vraie, alors $a$ sait que $φ$.",
      juste: false,
      pourquoi: "La nécessitation porte sur les thèses (formules valides), non sur les vérités quelconques : si $φ$ est valide, alors $K_a φ$ l'est. Elle ne fait pas de $a$ un omniscient des faits.",
    },
    {
      id: "vf-gaz",
      niveau: 1,
      notions: ["intro-pos"],
      type: "vraifaux",
      affirmation: "Selon l'axiome 4, si tu sais que tu as éteint le gaz, tu sais que tu sais l'avoir éteint.",
      juste: true,
      pourquoi: "C'est l'introspection positive, $K_a φ → K_a K_a φ$, avec $φ$ : « j'ai éteint le gaz ». Elle vaut dans S4 et S5 ; dans T seul, elle peut échouer (l'arbre vu de loin).",
    },
    {
      id: "vf-capitale",
      niveau: 1,
      notions: ["intro-neg"],
      type: "vraifaux",
      affirmation: "Karim croit à tort que la capitale de l'Australie est Sydney. Il ne sait pas que c'est Canberra, et il sait qu'il l'ignore.",
      juste: false,
      pourquoi: "Il ne sait pas que c'est Canberra, mais il croit savoir la réponse : il ne sait donc pas qu'il l'ignore. L'introspection négative (5) est en défaut chez lui.",
    },
    {
      id: "c2-k01",
      niveau: 1,
      notions: [
        "trois-k"
      ],
      type: "vraifaux",
      affirmation: "Le K de « l'axiome K » est l'initiale de « knowledge » : l'axiome dit que le savoir se distribue.",
      juste: false,
      pourquoi: "Le K de l'axiome K rend hommage à Kripke ; la formule *□(φ → ψ) → (□φ → □ψ)* vaut pour toute modalité, pas seulement pour le savoir. Le K de $K_a$ est, lui, l'initiale de « knowledge ». Même lettre, deux origines."
    },
    {
      id: "v-k-dist",
      niveau: 2,
      notions: ["axiome-k"],
      type: "valide-modal",
      formule: "K_a(p → q) → (K_a p → K_a q)",
      systeme: "K",
    },
    {
      id: "v-k-conj",
      niveau: 2,
      notions: ["axiome-k", "omniscience"],
      type: "valide-modal",
      formule: "K_a p → K_a(p ∨ q)",
      systeme: "K",
    },
    {
      id: "v-t-nonK",
      niveau: 2,
      notions: ["veridicite", "correspondance"],
      type: "valide-modal",
      formule: "K_a p → p",
      systeme: "K",
      consigne: "La véridicité est-elle valide dans le système minimal K ? Sinon, construis un modèle.",
    },
    {
      id: "v-t-T",
      niveau: 2,
      notions: ["veridicite"],
      type: "valide-modal",
      formule: "K_a p → p",
      systeme: "T",
    },
    {
      id: "v-d-coherence",
      niveau: 2,
      notions: ["coherence"],
      type: "valide-modal",
      formule: "¬(K_a p ∧ K_a ¬p)",
      systeme: "K",
      consigne: "La cohérence est-elle valide dans K ? Sinon, construis un modèle.",
    },
    {
      id: "m-marge-w1",
      niveau: 2,
      notions: ["intro-pos", "correspondance", "marge"],
      type: "monde",
      modele: marge,
      formule: "K_a p ∧ ¬K_a K_a p",
      monde: "w1",
      consigne: "Dans le modèle de l'arbre vu de loin (réflexif, non transitif), $a$ sait-il $p$ sans savoir qu'il le sait, en $w1$ ?",
    },
    {
      id: "mo-marge-kp",
      niveau: 2,
      notions: ["intro-pos"],
      type: "mondes",
      modele: marge,
      formule: "K_a p",
      consigne: "Touche les mondes où $a$ sait que $p$.",
    },
    {
      id: "vf-fermat",
      niveau: 2,
      notions: ["omniscience"],
      type: "vraifaux",
      affirmation: "Si un agent connaît des axiomes dont le théorème de Fermat se déduit logiquement, la logique épistémique standard lui attribue le savoir de ce théorème.",
      juste: true,
      pourquoi: "C'est la fermeture sous conséquence logique. La preuve de Wiles (1994–1995) est très longue : la logique standard n'en tient pas compte, d'où le problème.",
    },
    {
      id: "n-modeles",
      niveau: 2,
      notions: ["intro-pos"],
      type: "nombre",
      question: "Dans le modèle à quatre états en ligne, en combien de mondes $K_a p$ est-elle vraie ?",
      reponse: 1,
      pourquoi: "$p$ est vraie en $w1$ et $w2$. En $w1$, $a$ voit $w1$ et $w2$ : $K_a p$ est vraie. En $w2$, $a$ voit aussi $w3$ où $p$ est fausse : $K_a p$ est fausse. En $w3$, $a$ voit $w2$, $w3$, $w4$ : $p$ est fausse dans $w3$. En $w4$, $a$ voit $w3$ et $w4$ : $p$ y est fausse. Il n'y a donc qu'un monde, $w1$.",
    },
    {
      id: "c2-k02",
      niveau: 2,
      notions: [
        "trois-k"
      ],
      type: "qcm",
      question: "Dans « le savoir d'un agent obéit à l'axiome K », que signifie la lettre K ?",
      options: [
        {
          t: "La distribution : $K_a(φ → ψ) → (K_a φ → K_a ψ)$.",
          juste: true,
          pourquoi: "C'est l'axiome de distribution, commun à toutes les logiques modales normales."
        },
        {
          t: "Le savoir lui-même : l'axiome dit que tout ce qui est vrai est su.",
          pourquoi: "C'est faux, et ce n'est pas ce que dit K ; ce serait l'omniscience."
        },
        {
          t: "La véridicité $K_a φ → φ$.",
          pourquoi: "Cela s'appelle l'axiome T, qui n'a rien à voir avec l'axiome K."
        },
        {
          t: "Le système minimal des logiques épistémiques, sans axiome supplémentaire.",
          pourquoi: "Le système K existe, mais « l'axiome K » désigne la formule de distribution et non le système."
        }
      ]
    },
    {
      id: "pc2",
      niveau: 2,
      notions: ["cloture-sceptique"],
      type: "qcm",
      question: "Quelle forme du principe de clôture est l'axiome K ?",
      options: [
        { t: "La forme modeste : si $a$ sait $φ$ et sait que $φ$ implique $ψ$, alors $a$ sait $ψ$.", juste: true, pourquoi: "C'est $K_a φ ∧ K_a(φ → ψ) → K_a ψ$." },
        { t: "La forme forte : $a$ sait tout ce qu'implique ce qu'il sait.", pourquoi: "Cette forme correspond à la nécessitation et à la fermeture sous conséquence logique." },
        { t: "Aucune des deux.", pourquoi: "L'axiome K *est* la clôture modeste." },
        { t: "La clôture sous conjonction seulement.", pourquoi: "Elle est une autre propriété, valide en logique normale." },
      ],
    },
    {
      id: "f-capitale",
      niveau: 2,
      notions: ["intro-neg"],
      type: "formaliser",
      phrase: "Karim ne sait pas que la capitale de l'Australie est Canberra, et il ne sait pas qu'il l'ignore.",
      dictionnaire: { a: "Karim", p: "la capitale de l'Australie est Canberra" },
      attendue: "¬K_a p ∧ ¬K_a ¬K_a p",
      explication: "« Il l'ignore » reprend « il ne sait pas que $p$ », soit $¬K_a p$ ; ne pas le savoir, c'est $¬K_a ¬K_a p$. La conjonction contredit l'introspection négative.",
    },
    {
      id: "mo-boucles-t",
      niveau: 2,
      notions: ["t-local", "veridicite"],
      type: "mondes",
      modele: boucles,
      formule: "K_a p → p",
      consigne: "Dans le modèle à quatre mondes où seuls $w1$ et $w4$ se voient eux-mêmes, touche les mondes où la véridicité $K_a p → p$ est vraie.",
      explication: "En $w1$, $a$ sait $p$ et $p$ est vraie ; en $w2$ et $w4$, $K_a p$ est fausse, donc l'implication est vraie ; en $w3$, $a$ ne voit que $w2$, où $p$ est vraie : il « sait » $p$, qui est fausse en $w3$.",
    },
    {
      id: "cad-boucles",
      niveau: 2,
      notions: ["t-local", "correspondance"],
      type: "cadre",
      modele: boucles,
      cle: "K:a",
      consigne: "Quelles propriétés a la relation de ce modèle ? (Regarde en particulier les boucles, et les chemins à deux pas.)",
      explication: "Chaque monde voit au moins un monde : la relation est sérielle. Elle n'est pas réflexive ($w2$ et $w3$ ne se voient pas), ni transitive ($w1$ voit $w2$, qui voit $w3$, sans que $w1$ voie $w3$), ni symétrique ($w1$ voit $w2$ sans retour).",
    },
    {
      id: "v-omni-equiv",
      niveau: 2,
      notions: ["omniscience"],
      type: "valide-modal",
      formule: "K_a(p ∧ q) ↔ K_a ¬(¬p ∨ ¬q)",
      systeme: "K",
      consigne: "Un agent qui sait $p ∧ q$ sait-il forcément sa reformulation $¬(¬p ∨ ¬q)$, même dans le système minimal ? (la formule est-elle valide ?)",
      explication: "Les deux formules sous $K_a$ sont vraies dans les mêmes mondes ; la clause de $K_a$ ne regarde que ces mondes. C'est la racine de l'omniscience logique.",
    },
    {
      id: "cad-marge",
      niveau: 3,
      notions: ["correspondance", "intro-pos"],
      type: "cadre",
      modele: marge,
      cle: "K:a",
      consigne: "Quelles propriétés a la relation de ce modèle à quatre états en ligne ? Que devient 4 ?",
    },
    {
      id: "v-4-T",
      niveau: 3,
      notions: ["intro-pos", "systemes"],
      type: "valide-modal",
      formule: "K_a p → K_a K_a p",
      systeme: "T",
      consigne: "L'introspection positive suit-elle de T ? Sinon, construis un modèle réflexif où elle échoue.",
    },
    {
      id: "v-4-S4",
      niveau: 3,
      notions: ["intro-pos", "correspondance"],
      type: "valide-modal",
      formule: "K_a p → K_a K_a p",
      systeme: "S4",
    },
    {
      id: "v-5-S4",
      niveau: 3,
      notions: ["intro-neg", "systemes"],
      type: "valide-modal",
      formule: "¬K_a p → K_a ¬K_a p",
      systeme: "S4",
      consigne: "L'introspection négative est-elle valide dans S4 ? Sinon, construis un préordre qui la réfute.",
    },
    {
      id: "v-5-S5",
      niveau: 3,
      notions: ["intro-neg", "systemes"],
      type: "valide-modal",
      formule: "¬K_a p → K_a ¬K_a p",
      systeme: "S5",
    },
    {
      id: "mo-diamant-5",
      niveau: 3,
      notions: ["intro-neg", "systemes"],
      type: "mondes",
      modele: diamant,
      formule: "¬K_a p ∧ ¬K_a ¬K_a p",
      consigne: "Touche les mondes où $a$ ignore $p$ sans savoir qu'il l'ignore.",
    },
    {
      id: "cad-diamant",
      niveau: 3,
      notions: ["systemes", "correspondance"],
      type: "cadre",
      modele: diamant,
      cle: "K:a",
      consigne: "Quelles propriétés a la relation du préordre en diamant ? Est-elle une équivalence ?",
    },
    {
      id: "q-hintikka-s4",
      niveau: 3,
      notions: ["systemes", "intro-neg"],
      type: "qcm",
      question: "Quel système Hintikka (1962) retient-il à peu près pour le savoir, et pourquoi ?",
      options: [
        { t: "S4 : KK vaut, mais l'introspection négative est refusée.", juste: true, pourquoi: "Hintikka accepte 4 pour des raisons liées à son analyse du savoir, mais refuse 5, qui impose de savoir ce qu'on ignore." },
        { t: "S5 : l'agent idéal est une partition.", pourquoi: "S5 est le système de Fagin, Halpern, Moses et Vardi (1995), pas celui de Hintikka (1962)." },
        { t: "K seul : aucun axiome supplémentaire.", pourquoi: "T est indispensable pour que le savoir soit vrai ; Hintikka l'accepte." },
        { t: "KD45 : le système de la croyance.", pourquoi: "KD45 écarte T, donc ne convient pas au savoir." },
      ],
    },
    {
      id: "vf-s5-partition",
      niveau: 3,
      notions: ["systemes", "correspondance"],
      type: "vraifaux",
      affirmation: "Dans S5, la relation d'accessibilité est une relation d'équivalence : l'information de l'agent est une partition des mondes.",
      juste: true,
      pourquoi: "S5 = K + T + 5 correspond à la réflexivité plus l'euclidianité, c'est-à-dire à une relation d'équivalence (voir le théorème « pourquoi T et 5 donnent une partition », et le chapitre « Axiomes et propriétés des cadres » de la logique modale).",
    },
    {
      id: "q-omni",
      niveau: 3,
      notions: ["omniscience"],
      type: "qcm",
      question: "Quel est le problème de l'omniscience logique ?",
      options: [
        { t: "L'agent de la logique épistémique standard sait toutes les conséquences logiques de ce qu'il sait.", juste: true, pourquoi: "C'est la fermeture sous conséquence, avec la connaissance de toutes les thèses : un agent réel n'est pas ainsi." },
        { t: "L'agent sait tous les faits du monde.", pourquoi: "Non : l'omniscience logique n'est pas l'omniscience factuelle ; l'agent ignore ce que son information ne détermine pas." },
        { t: "L'agent ne peut jamais se tromper.", pourquoi: "C'est la factivité (T), qui vaut pour tout savoir, pas un défaut d'omniscience." },
        { t: "L'agent ne sait pas qu'il sait.", pourquoi: "C'est l'échec de 4, pas l'omniscience." },
      ],
    },
    {
      id: "q-remedes",
      niveau: 3,
      notions: ["remedes"],
      type: "qcm",
      question: "Quelle approche distingue le savoir **implicite** du savoir **explicite** par une notion de conscience ?",
      options: [
        { t: "Fagin et Halpern (1987).", juste: true, pourquoi: "Le savoir explicite *X_a φ* demande à la fois $K_a φ$ et la conscience de $φ$ ; la conscience n'est pas fermée." },
        { t: "Artemov (2001).", pourquoi: "Artemov introduit des termes de justification, pas la conscience." },
        { t: "Gettier (1963).", pourquoi: "Gettier discute la définition du savoir, pas l'omniscience logique." },
        { t: "Aumann (1976).", pourquoi: "Aumann modélise le savoir par des partitions, sans traiter l'omniscience." },
      ],
    },
    {
      id: "f-kk",
      niveau: 3,
      notions: ["intro-pos"],
      type: "formaliser",
      phrase: "Aïcha sait qu'il pleut, mais elle ne sait pas qu'elle le sait.",
      dictionnaire: { a: "Aïcha", p: "il pleut" },
      attendue: "K_a p ∧ ¬K_a K_a p",
    },
    {
      id: "c2-k03",
      niveau: 3,
      notions: [
        "trois-k"
      ],
      type: "qcm",
      question: "Quelle phrase mélange l'opérateur K et l'axiome K ?",
      options: [
        {
          t: "« Par K, $K_a K_a p$ est un axiome du système K. »",
          juste: true,
          pourquoi: "$K_a K_a p$ est l'introspection positive (axiome 4), qui n'est pas dans K ; la phrase confond le K opérateur, l'axiome K et le système K."
        },
        {
          t: "« L'axiome K permet de passer de $K_a(p → q)$ et $K_a p$ à $K_a q$. »",
          pourquoi: "Correct : c'est le modus ponens sous $K_a$."
        },
        {
          t: "« Le système K n'a ni T, ni 4, ni 5. »",
          pourquoi: "Correct : il n'a que la distribution et la nécessitation."
        },
        {
          t: "« $K_a p$ se lit : $a$ sait que $p$. »",
          pourquoi: "Correct, c'est l'opérateur."
        }
      ]
    },
    {
      id: "pc1",
      niveau: 3,
      notions: ["cloture-sceptique"],
      type: "valide-modal",
      formule: "¬K_a m",
      premisses: ["K_a(m → ¬c)", "¬K_a ¬c"],
      systeme: "K",
      consigne: "Soit $m$ : « j'ai des mains » et $c$ : « je suis un cerveau dans une cuve ». Si je sais que mes mains excluent la cuve et que je ne sais pas que je ne suis pas dans une cuve, s'ensuit-il que je ne sais pas que j'ai des mains ?",
    },
    {
      id: "pc3",
      niveau: 3,
      notions: ["cloture-sceptique"],
      type: "vraifaux",
      affirmation: "La forme forte du principe de clôture, appliquée à des implications que l'agent ignore, exige qu'on connaisse tout ce qu'implique ce qu'on sait.",
      juste: true,
      pourquoi: "C'est l'omniscience logique : Panis la juge irréaliste (on peut savoir « l'espace est courbe » sans connaître toutes les conséquences de la relativité générale).",
    },
    {
      id: "vf-t-boucle",
      niveau: 3,
      notions: ["t-local"],
      type: "vraifaux",
      affirmation: "Si $K_a p → p$ est vraie en un monde $w$, alors $w$ se voit lui-même.",
      juste: false,
      pourquoi: "Dans le modèle à quatre mondes, $w2$ ne se voit pas, et T y est vraie, parce que son antécédent $K_a p$ y est faux. Seule la vérité de T en $w$ pour **toutes** les valuations force la boucle de $w$.",
    },
    {
      id: "q-partition",
      niveau: 3,
      notions: ["partition", "systemes"],
      type: "qcm",
      question: "Quelles propriétés suffisent pour qu'une relation soit une relation d'équivalence ?",
      options: [
        { t: "Réflexive et euclidienne.", juste: true, pourquoi: "La réflexivité et l'euclidianité donnent la symétrie, puis la transitivité : c'est pourquoi S5, qui ajoute T et 5 à K, a pour cadres les partitions." },
        { t: "Euclidienne seule.", pourquoi: "Le cadre où w1 voit w2, et où w2 ne voit que lui-même, est euclidien, mais w1 ne se voit pas : ce n'est pas une équivalence." },
        { t: "Symétrique et transitive.", pourquoi: "Un monde qui ne voit aucun monde laisse la relation symétrique et transitive sans qu'elle soit réflexive : il manque la réflexivité." },
        { t: "Réflexive et transitive.", pourquoi: "C'est un préordre : avec les boucles et une seule flèche de w1 vers w2, sans retour, la relation est réflexive et transitive, mais pas symétrique." },
      ],
    },
    {
      id: "q-marge",
      niveau: 3,
      notions: ["marge", "intro-pos"],
      type: "qcm",
      question: "L'arbre vu de loin mesure 10 mètres ; $p$ : « il mesure au plus 11 mètres ». Ton œil confond deux hauteurs voisines (à un mètre près). Pourquoi sais-tu $p$ sans savoir que tu le sais ?",
      options: [
        { t: "Tu ne peux pas exclure 11 mètres, et, à 11 mètres, tu ne pourrais pas exclure 12 mètres, où $p$ est fausse.", juste: true, pourquoi: "Savoir qu'on sait $p$ demande de savoir $p$ dans chaque monde qu'on ne peut exclure ; à 11 mètres, le monde 12 mètres reste ouvert, et l'on n'y sait plus $p$." },
        { t: "Parce que $p$ est fausse.", pourquoi: "L'arbre mesure 10 mètres : $p$ est vraie, et tu la sais. C'est seulement le second étage, savoir que tu sais, qui manque." },
        { t: "Parce que ton œil confond 10 et 12 mètres.", pourquoi: "Par hypothèse, il départage deux hauteurs qui diffèrent de deux mètres. C'est la confusion de proche en proche, 10 avec 11 puis 11 avec 12, qui fait échouer 4." },
        { t: "Parce que la relation n'est pas réflexive.", pourquoi: "Elle l'est : chaque hauteur se confond avec elle-même, et T reste valide. C'est la transitivité qui manque." },
      ],
    },
    {
      id: "m-fourche",
      niveau: 4,
      notions: ["systemes", "correspondance"],
      type: "monde",
      modele: fourche,
      formule: "¬K_a ¬K_a p ∧ ¬K_a ¬K_a ¬p",
      monde: "w1",
      consigne: "En $w1$, $a$ ne peut exclure de savoir $p$, ni exclure de savoir $¬p$ : vrai ou faux ?",
    },
    {
      id: "c-t-sans-4",
      niveau: 4,
      notions: ["intro-pos", "correspondance"],
      type: "construire-kripke",
      vraies: ["K_a p", "¬K_a K_a p"],
      fausses: [],
      systeme: "T",
      consigne: "Construis un modèle réflexif et un monde où $a$ sait $p$ sans savoir qu'il le sait.",
    },
    {
      id: "c-s4-ignorance",
      niveau: 4,
      notions: ["intro-neg", "systemes"],
      type: "construire-kripke",
      vraies: ["¬K_a p", "¬K_a ¬K_a p"],
      fausses: [],
      systeme: "S4",
      consigne: "Construis un préordre (réflexif, transitif) et un monde où $a$ ignore $p$ sans savoir qu'il l'ignore.",
    },
    {
      id: "v-d-from-t",
      niveau: 4,
      notions: ["coherence", "veridicite"],
      type: "valide-modal",
      formule: "K_a p → ¬K_a ¬p",
      systeme: "T",
    },
    {
      id: "v-conseq",
      niveau: 4,
      notions: ["axiome-k", "omniscience"],
      type: "valide-modal",
      formule: "K_a q",
      premisses: ["K_a p", "K_a(p → q)"],
      systeme: "K",
      consigne: "De $K_a p$ et $K_a(p → q)$, peut-on tirer $K_a q$ ? (conséquence locale)",
    },
    {
      id: "v-omni-these",
      niveau: 4,
      notions: ["omniscience", "axiome-k"],
      type: "valide-modal",
      formule: "K_a(p ∨ ¬p)",
      systeme: "K",
    },
    {
      id: "v-omni-fait",
      niveau: 4,
      notions: ["omniscience"],
      type: "valide-modal",
      formule: "p → K_a p",
      systeme: "S5",
      consigne: "Un agent logiquement omniscient sait-il tous les faits ? Si $p → K_a p$ n'est pas valide, construis un modèle.",
    },
    {
      id: "q-chaine",
      niveau: 4,
      notions: ["systemes"],
      type: "qcm",
      question: "Dans quel ordre d'inclusion se rangent S4, S4.2, S4.3 et S5 (du plus faible au plus fort) ?",
      options: [
        { t: "S4, S4.2, S4.3, S5.", juste: true, pourquoi: "Chaque axiome ajouté restreint la classe de cadres : préordres, préordres confluents, préordres sans bifurcation, équivalences." },
        { t: "S5, S4.3, S4.2, S4.", pourquoi: "C'est l'ordre inverse : S5 est le plus fort." },
        { t: "S4.2, S4, S4.3, S5.", pourquoi: "S4 est contenu dans S4.2 : S4.2 = S4 + .2." },
        { t: "S4, S5, S4.2, S4.3.", pourquoi: "S5 est le plus fort : tout cadre d'équivalence est sans bifurcation." },
      ],
    },
    {
      id: "q-impossibles",
      niveau: 4,
      notions: ["remedes", "omniscience"],
      type: "qcm",
      question: "Pourquoi l'ajout de mondes impossibles affaiblit-il l'omniscience logique ?",
      options: [
        { t: "Parce que dans un monde impossible, des vérités logiques peuvent être fausses : un agent peut ne pas savoir une tautologie.", juste: true, pourquoi: "Si une alternative de l'agent viole la logique, la fermeture sous conséquence ne va plus de soi." },
        { t: "Parce qu'on supprime la relation d'accessibilité.", pourquoi: "On la garde, mais on change la nature des mondes accessibles." },
        { t: "Parce qu'on renonce à la vérité.", pourquoi: "Le savoir reste factif ; seules les alternatives changent." },
        { t: "Parce que $a$ ne sait plus rien.", pourquoi: "L'agent sait toujours ce qui est vrai dans toutes ses alternatives, mais ces alternatives sont plus nombreuses." },
      ],
    },
    {
      id: "f-intro-neg",
      niveau: 4,
      notions: ["intro-neg"],
      type: "formaliser",
      phrase: "Aïcha ne sait pas qu'il pleut, et elle sait qu'elle ne le sait pas.",
      dictionnaire: { a: "Aïcha", p: "il pleut" },
      attendue: "¬K_a p ∧ K_a ¬K_a p",
    },
    {
      id: "vf-t-boucle-toute",
      niveau: 4,
      notions: ["t-local", "veridicite"],
      type: "vraifaux",
      affirmation: "En un monde qui se voit lui-même, $K_a φ → φ$ est vraie, quelles que soient la valuation et la formule $φ$, même si le reste du cadre n'est pas réflexif.",
      juste: true,
      pourquoi: "Si $K_a φ$ est vraie en $w$, $φ$ est vraie dans tout monde que $w$ voit ; comme $w$ se voit, $φ$ est vraie en $w$. Le reste du cadre n'intervient pas : c'est la boucle de $w$ qui compte.",
    },
    {
      id: "c-sait-faux",
      niveau: 4,
      notions: ["t-local", "veridicite"],
      type: "construire-kripke",
      vraies: ["K_a p", "¬p"],
      fausses: [],
      consigne: "Construis un modèle (sa relation peut être quelconque) et un monde où $a$ « sait » $p$ alors que $p$ est fausse. Que doit-il manquer à ce monde ?",
      explication: "Le monde choisi ne doit pas se voir lui-même : s'il se voyait, $K_a p$ y entraînerait $p$. Par exemple, $w1$ voit seulement $w2$, avec $p$ vraie en $w2$ et fausse en $w1$.",
    },
    {
      id: "vf-seriel-eucl",
      niveau: 4,
      notions: ["partition"],
      type: "vraifaux",
      affirmation: "Une relation sérielle et euclidienne est toujours une relation d'équivalence.",
      juste: false,
      pourquoi: "Le cadre où w1 voit w2, et où w2 ne voit que lui-même, est sériel et euclidien, mais w1 ne se voit pas : ce n'est pas une équivalence. C'est la forme des modèles de la croyance (KD45), où l'on peut se tromper ; il faut la réflexivité (T) pour obtenir une partition.",
    },
    {
      id: "vf-marge",
      niveau: 4,
      notions: ["marge", "correspondance"],
      type: "vraifaux",
      affirmation: "Si l'indiscernabilité d'un agent vient d'une ressemblance perceptive (le voisin d'un voisin n'est pas forcément un voisin), l'axiome 4 peut échouer alors que T reste valide.",
      juste: true,
      pourquoi: "La ressemblance est réflexive, donc T vaut ; elle n'est pas transitive, or 4 correspond à la transitivité. C'est l'argument de la marge d'erreur de Williamson contre le principe KK.",
    },
    {
      id: "q-voisinages",
      niveau: 4,
      notions: ["remedes", "omniscience"],
      type: "qcm",
      question: "Dans la sémantique des voisinages, quelle forme d'omniscience logique demeure ?",
      options: [
        { t: "La fermeture sous équivalence : deux formules équivalentes sont sues ensemble.", juste: true, pourquoi: "Deux formules équivalentes sont vraies dans le même ensemble de mondes, et la clause de $K_a$ ne regarde que cet ensemble." },
        { t: "La distribution K.", pourquoi: "Sans condition sur les familles d'ensembles, K n'est pas valide : c'est l'intérêt de la méthode." },
        { t: "La clôture par conjonction.", pourquoi: "Elle échoue aussi sans condition : on peut savoir $φ$ et savoir $ψ$ sans que l'ensemble des mondes de $φ ∧ ψ$ appartienne à la famille." },
        { t: "Aucune.", pourquoi: "La fermeture sous équivalence reste. Sur ce point, les mondes impossibles vont plus loin, puisqu'une alternative impossible peut séparer deux formules équivalentes." },
      ],
    },
    {
      id: "v-b-axiome",
      niveau: 5,
      notions: ["intro-neg", "systemes"],
      type: "valide-modal",
      formule: "p → K_a ¬K_a ¬p",
      systeme: "S4",
      consigne: "Cette formule (l'axiome de Brouwer) est-elle valide dans S4 ? Sinon, construis un préordre.",
    },
    {
      id: "q-justif",
      niveau: 5,
      notions: ["remedes"],
      type: "qcm",
      question: "Dans les logiques de la justification, quel axiome dit comment des justifications se combinent ?",
      options: [
        { t: "*s : (φ → ψ) → (t : φ → (s · t) : ψ)* : l'application.", juste: true, pourquoi: "Si $s$ justifie $φ → ψ$ et $t$ justifie $φ$, le terme $s · t$ justifie $ψ$ : c'est la version explicite de K." },
        { t: "*t : φ → φ* : la factivité.", pourquoi: "C'est l'analogue de T, pas la composition des justifications." },
        { t: "*t : φ → ! t : t : φ* : l'introspection.", pourquoi: "C'est l'analogue de 4." },
        { t: "*φ → t : φ* : tout fait a une justification.", pourquoi: "Aucun axiome ne dit cela." },
      ],
    },
  ],
};
