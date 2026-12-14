import type { Chapitre, StructureSaisie } from "../types";

/** « x chevauche y » en n'employant que P (la variable liée est w). */
const O = (x: string, y: string) => `∃w(P(w, ${x}) ∧ P(w, ${y}))`;
const Pp = (x: string, y: string) => `(P(${x}, ${y}) ∧ ¬P(${y}, ${x}))`;

const R = "∀x P(x, x)";
const A = "∀x∀y(P(x, y) ∧ P(y, x) → x = y)";
const T = "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))";
const SSP = `∀x∀y(¬P(x, y) → ∃z(P(z, x) ∧ ¬${O("z", "y")}))`;
/** Somme binaire : deux choses quelconques ont une fusion. */
const SOMME = `∀x∀y∃z(P(x, z) ∧ P(y, z) ∧ ∀v(P(v, z) → (${O("v", "x")} ∨ ${O("v", "y")})))`;

/** Les parties non vides de trois atomes a, b, c, ordonnées par inclusion. */
const sous = ["a", "b", "c", "ab", "ac", "bc", "abc"];
const sept: StructureSaisie = {
  domaine: sous,
  constantes: { a: "a", b: "b", c: "c" },
  predicats: {
    P: sous.flatMap((x) => sous.filter((y) => [...x].every((l) => y.includes(l))).map((y) => [x, y])),
  },
};

/** Trois atomes et leur seule réunion : un modèle d'EM sans somme de a et de b. */
const quatre: StructureSaisie = {
  domaine: ["a", "b", "c", "abc"],
  constantes: { a: "a", b: "b", c: "c" },
  predicats: { P: [["a", "a"], ["b", "b"], ["c", "c"], ["abc", "abc"], ["a", "abc"], ["b", "abc"], ["c", "abc"]] },
};

export const fusion: Chapitre = {
  id: "fusion",
  titre: "Sommes et fusions",
  resume:
    "Qu'est-ce que la somme de plusieurs choses ? Fusion, plus petite borne supérieure et leurs différences ; unicité ; produit, différence, complément, univers ; la méréologie extensionnelle générale GEM et son lien avec les algèbres de Boole (Tarski) ; l'universalisme, le nihilisme, la composition restreinte (van Inwagen).",
  notions: [
    { id: "fusion-def", nom: "Fusion (somme) d'une famille de choses" },
    { id: "borne", nom: "La plus petite borne supérieure et la différence avec la fusion" },
    { id: "unicite", nom: "Unicité de la fusion dans EM" },
    { id: "produit", nom: "Le produit et son existence" },
    { id: "complement", nom: "Différence, complément, univers" },
    { id: "gem", nom: "La méréologie extensionnelle générale GEM : le schéma d'existence" },
    { id: "tarski", nom: "Tarski : GEM et les algèbres de Boole complètes sans zéro" },
    { id: "premier-ordre", nom: "Schéma du premier ordre et axiome pluriel" },
    { id: "universalisme", nom: "L'universalisme et la prolifération" },
    { id: "nihilisme", nom: "Le nihilisme" },
    { id: "scq", nom: "La question spéciale de la composition ; composition restreinte" },
    { id: "gcq", nom: "La question générale de la composition (qu'est-ce que composer ?)" },
    { id: "multiples", nom: "Le problème des multiples (Unger, Geach, Lewis)" },
    { id: "vague", nom: "L'argument du flou contre la composition restreinte (vagueness)" },
    { id: "integral", nom: "Touts intégraux et agrégats ; les théories de la composition (contact, fixation, fusion, Koslicki, organicisme)" },
    { id: "monisme-priorite", nom: "Monisme de priorité (Schaffer) et blobjectivisme (Horgan et Potrč)" },
    {
      "id": "signes-somme",
      "nom": "+, ×, −, U et les autres notations de la somme (⊕, ⊔, σ) ; ne pas les confondre avec ∪, ∩, ⊕"
    },
  ],
  sections: [
    {
      id: "somme",
      titre: "La somme de plusieurs choses",
      blocs: [
        {
          b: "p",
          t: "EM dit que la partie est déterminée par ses parties ; elle ne dit **pas** qu'il en existe. Rien n'oblige à ce que mon nez et la tour Eiffel forment un objet. Les principes d'existence font l'objet de ce chapitre. Une pluralité de choses a-t-elle une **fusion** ? Il faut d'abord dire ce qu'est une fusion.",
        },
        {
          b: "p",
          t: "L'idée est qu'une fusion de plusieurs choses est un objet fait de ces choses et de rien d'autre : chacune en est une partie, et il n'a pas de partie qui soit étrangère à toutes. On note $φ(x)$ une condition qui définit la pluralité (« $x$ est un chat », « $x$ est $a$ ou $b$ »).",
        },
        {
          b: "def",
          titre: "fusion (somme) de $φ$",
          t: [
            "$z$ est une **fusion** (ou **somme**) des $φ$ quand (i) chaque $φ$ est une partie de $z$ : $∀x(φ(x) → P(x, z))$ ; et (ii) chaque partie de $z$ chevauche un $φ$ : $∀y(P(y, z) → ∃x(φ(x) ∧ O(y, x)))$.",
            "Cette définition est celle de Leśniewski pour sa « classe », reprise par Tarski. Leonard et Goodman (1940) disent plutôt : $z$ est une somme des $φ$ quand $∀y(O(y, z) ↔ ∃x(φ(x) ∧ O(y, x)))$ : *tout ce qui chevauche $z$ chevauche un $φ$ et réciproquement*. Dans EM, les deux définitions sont équivalentes.",
          ],
        },
        {
          b: "ex",
          titre: "une paire de chaussures",
          t: "Prends tes deux chaussures, la gauche et la droite. Leur fusion est un objet dont chaque chaussure est une partie, et dont chaque partie a quelque chose en commun avec l'une des deux : le lacet gauche, la semelle droite, ou la paire tout entière. Ce n'est pas l'ensemble formé des deux chaussures, objet abstrait à deux éléments : c'est un objet concret, qui pèse le poids des deux, et qui reste un seul objet, éparpillé, si tu ranges les chaussures dans deux pièces. Ta chaussette n'en fait pas partie : elle n'a rien en commun avec l'une ou l'autre chaussure.",
        },
        {
          b: "def",
          titre: "limite supérieure (borne supérieure)",
          t: "$z$ est une **limite supérieure** (ou borne supérieure) des $φ$ quand il y a au moins un $φ$ et que chaque $φ$ est une partie de $z$ : $∃x φ(x) ∧ ∀x(φ(x) → P(x, z))$. Une limite supérieure n'a aucune raison d'être serrée. Si $φ$ est « objet matériel » et si le Cosmos est le tout matériel dont tous les objets matériels sont parties, le Cosmos est une limite supérieure de n'importe quels objets matériels, y compris de deux grains de sable. Pour cerner un objet précis, il faut la plus petite des limites supérieures.",
        },
        {
          b: "def",
          titre: "plus petite borne supérieure",
          t: [
            "$z$ est la **plus petite borne supérieure** des $φ$ quand chaque $φ$ est partie de $z$ ((i) ci-dessus), et que $z$ est partie de toute chose $v$ dont chaque $φ$ est partie. En théorie des ordres, c'est le supremum.",
            "Exemple : une raquette faite d'un manche et d'une tête. Le manche et la tête sont tous deux parties de la raquette, mais aussi de la raquette avec sa housse, ou du Cosmos : autant de bornes supérieures. La raquette est la plus petite d'entre elles, car elle est partie de chacune des autres.",
          ],
        },
        {
          b: "thm",
          nom: "Fusion et plus petite borne supérieure dans EM",
          t: [
            "Dans EM : (1) les deux définitions de la fusion (Tarski, Goodman) sont équivalentes ; (2) toute fusion est la plus petite borne supérieure ; (3) la réciproque est fausse : une plus petite borne supérieure n'est pas forcément une fusion.",
          ],
          preuve: [
            "(1) Si $z$ est une fusion au sens de Tarski et que $y$ chevauche $z$, une partie commune de $y$ et de $z$ chevauche un $φ$, donc $y$ chevauche ce $φ$ ; réciproquement, si $y$ chevauche un $φ$, il chevauche $z$ dont ce $φ$ est partie. Dans l'autre sens, si $z$ est une fusion au sens de Leonard et Goodman et que $x$ est un $φ$ avec $¬P(x, z)$, SSP donne une partie de $x$ disjointe de $z$ : elle chevauche pourtant $x$, donc $z$, contradiction ; et toute partie de $z$ chevauche $z$, donc un $φ$.",
            "(2) Soit $z$ une fusion des $φ$ et $v$ une borne supérieure des $φ$ avec $¬P(z, v)$. SSP donne une partie $u$ de $z$ disjointe de $v$. Elle chevauche un $φ$, $x$ : une partie commune de $u$ et de $x$ est une partie de $x$, donc de $v$ : $u$ chevauche $v$, contradiction.",
            "(3) Dans le modèle à quatre éléments ci-dessous (trois atomes $a$, $b$, $c$ et leur réunion $abc$), la seule borne supérieure de $a$ et de $b$ est $abc$ ; c'est donc leur plus petite borne supérieure, mais $abc$ a une partie, $c$, qui ne chevauche ni $a$ ni $b$ : ce n'est pas une fusion.",
          ],
        },
        {
          b: "structure",
          titre: "Une borne supérieure qui n'est pas une fusion",
          structure: quatre,
          legende: "Trois atomes $a$, $b$, $c$ et le tout $abc$. EM est vrai. La plus petite borne supérieure de $a$ et $b$ est $abc$, mais la fusion de $a$ et $b$ n'existe pas : $c$ est « en trop ».",
        },
        {
          b: "evaluateur-po",
          structure: quatre,
          formules: [
            `∃z(P(a, z) ∧ P(b, z) ∧ ∀v(P(a, v) ∧ P(b, v) → P(z, v)))`,
            `∃z(P(a, z) ∧ P(b, z) ∧ ∀v(P(v, z) → (${O("v", "a")} ∨ ${O("v", "b")})))`,
            SSP,
          ],
          legende: "La borne supérieure moindre de $a$ et de $b$ existe ; leur fusion n'existe pas ; et EM est pourtant vrai : l'existence des sommes n'est donc pas un théorème d'EM.",
        },
        {
          b: "thm",
          nom: "Unicité de la fusion",
          t: "Dans EM, deux fusions d'une même condition $φ$ sont identiques : la somme est unique.",
          preuve: "Soient $z$ et $z'$ deux fusions des $φ$. Si $¬P(z, z')$, SSP donne une partie $u$ de $z$ disjointe de $z'$. Comme $z$ est une fusion, $u$ chevauche un $φ$, $x$ ; or $x$ est une partie de $z'$, donc $u$ chevauche $z'$ : contradiction. Donc $P(z, z')$, et de même $P(z', z)$ ; l'antisymétrie donne $z = z'$.",
        },
        {
          b: "rem",
          t: "L'unicité est donc un fait sur EM, non sur l'existence : la fusion peut ne pas exister (modèle à quatre éléments), mais quand elle existe elle est unique. On parle donc de *la* fusion des $φ$, quand elle existe.",
        },
      ],
    },
    {
      id: "operations",
      titre: "Produit, différence, complément, univers",
      blocs: [
        {
          b: "p",
          t: "À partir des fusions on définit les analogues des opérations booléennes. Elles n'existent que sous conditions, et c'est la différence la plus visible avec les ensembles : en méréologie, **il n'y a pas de zéro**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Produit $x × y$", t: "La fusion de toutes les parties communes à $x$ et à $y$. Il existe quand $x$ et $y$ **se chevauchent** : s'ils sont disjoints, il n'y a aucune partie commune, donc rien à fusionner (pas d'« intersection vide »). Deux départements voisins, la Haute-Corse et la Corse-du-Sud, n'ont ainsi un produit, leur frontière, que si l'on compte cette frontière comme une partie de l'un et de l'autre, ce qui est discuté (voir « chevaucher n'est pas toucher », au chapitre « La relation de partie ») ; sinon, ils sont disjoints et n'ont pas de produit." },
            { titre: "Produit général", t: "Le produit des objets qui satisfont $φ$ (au moins un) est l'unique objet $z$ dont les parties sont exactement les parties communes à tous les $φ$ : $∀y(P(y, z) ↔ ∀x(φ(x) → P(y, x)))$. Il généralise le produit binaire. Dans GEM, il existe si et seulement si les $φ$ ont au moins une partie commune, car il est alors la fusion de toutes leurs parties communes. Les quatre départements bretons n'ont, par exemple, aucun produit : ils sont deux à deux disjoints, donc sans partie commune, et il n'y a pas de zéro." },
            { titre: "Somme $x + y$", t: "La fusion de $x$ et de $y$ (la condition est « être $x$ ou être $y$ »)." },
            { titre: "Différence $x − y$", t: "La fusion des parties de $x$ disjointes de $y$. Elle existe quand $x$ n'est **pas** une partie de $y$ : SSP garantit qu'il y a au moins une telle partie." },
            { titre: "Univers", t: "La fusion de tout (la condition est « être quelque chose »). Tout est partie de l'univers." },
            { titre: "Complément de $x$", t: "La fusion de tout ce qui est disjoint de $x$. Il existe si et seulement si $x$ n'est pas l'univers : $U$ n'a pas de complément (rien n'est disjoint de lui)." },
          ],
        },
        {
          "b": "h",
          "t": "+, ×, −, U : des notations qui ressemblent à d'autres"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "x + y : la somme, notée aussi ⊕ ou ⊔",
              "t": "La fusion de x et de y. Selon les auteurs, on écrit x ⊕ y ou x ⊔ y (la borne supérieure d'un treillis) ; pour la fusion de tout ce qui vérifie une condition φ, certains emploient un opérateur σ (« sigma ») : σx φ(x). Même objet, autre graphie."
            },
            {
              "titre": "x × y et x − y",
              "t": "Le produit (aussi noté ⊓ ou ·) est la fusion des parties communes ; la différence est la fusion des parties de x disjointes de y. Ce × n'est pas la multiplication des nombres."
            },
            {
              "titre": "U : l'univers, non ∪",
              "t": "U est **un objet** : la fusion de tout. L'union d'ensembles ∪ est une opération sur des ensembles qui en fabrique un autre. Dire que U = a ∪ b n'a donc pas de sens, alors que a + b peut valoir U."
            },
            {
              "titre": "+ n'est pas l'addition",
              "t": "En méréologie, a + a = a (la fusion est idempotente) et a + b = b quand a est une partie de b ; l'addition de nombres, elle, compte (a + a = 2a). Il n'y a pas de « deux fois a » : ce serait une chose avec plus de parties que a."
            },
            {
              "titre": "⊕ ailleurs",
              "t": "Le ⊕ de la méréologie (somme) n'est ni le ou exclusif de la logique propositionnelle (vrai seulement quand un seul membre l'est), ni la disjonction forte de Łukasiewicz ou la t-conorme de la logique floue (⊕ = min(1, a + b) ou la somme probabiliste), ni la disjonction « additive » de la logique linéaire. Le contexte, un objet ou une formule, dit lequel est en jeu."
            }
          ]
        },
        {
          b: "thm",
          nom: "Existence des opérations dans GEM",
          t: "Dans une théorie où toute condition non vide a une fusion (GEM, ci-dessous) : le produit de $x$ et de $y$ existe si et seulement si $O(x, y)$ ; la différence $x − y$ existe si et seulement si $¬P(x, y)$ ; l'univers existe ; le complément de $x$ existe si et seulement si $x$ n'est pas l'univers.",
          preuve: "Chaque opération est la fusion d'une condition non vide exactement dans les cas indiqués. Produit : les parties communes forment une condition non vide si et seulement si $O(x, y)$. Différence : si $¬P(x, y)$, SSP donne une partie de $x$ disjointe de $y$ ; si $P(x, y)$, toute partie de $x$ chevauche $y$ (elle est partie de $y$). Complément : $x$ n'est pas l'univers si et seulement si l'univers n'est pas une partie de $x$, ce qui, par SSP, donne une partie de l'univers disjointe de $x$.",
        },
        {
          b: "evaluateur-po",
          structure: sept,
          formules: [
            `∃z(P(a, z) ∧ P(b, z) ∧ ∀v(P(v, z) → (${O("v", "a")} ∨ ${O("v", "b")})))`,
            "∃z∀y(P(y, z) ↔ (P(y, a) ∧ P(y, b)))",
            `∃z∀y(${O("y", "z")} ↔ ∃x(¬${O("x", "a")} ∧ ${O("y", "x")}))`,
            `∀x∃z ¬${O("z", "x")}`,
            `∀x∀y(${O("x", "y")} → ∃z∀v(P(v, z) ↔ (P(v, x) ∧ P(v, y))))`,
          ],
          legende: "Dans les parties non vides de *{a, b, c}* : la somme de $a$ et $b$ existe (c'est $ab$) ; leur produit n'existe pas ($a$ et $b$ sont disjoints) ; $a$ a un complément (c'est $bc$) ; il est faux que toute chose ait un disjoint (le tout $abc$ n'en a pas) ; quand deux choses se chevauchent, leur produit existe.",
        },
        {
          b: "piege",
          titre: "complément et « privation »",
          t: "Le complément de $x$ n'est pas « tout sauf $x$ » au sens des ensembles : c'est la fusion des choses **disjointes** de $x$. Dans le modèle à sept éléments, le complément de $ab$ est $c$, mais celui de $a$ est $bc$ (et non $b$ plus $c$ séparément).",
        },
        {
          b: "ex",
          titre: "des différences",
          t: "Une table est composée d'un plateau et de quatre pieds (disjoints du plateau) : la différence de la table et du plateau est la somme des quatre pieds, c'est-à-dire la fusion de tout ce qui, dans la table, n'a aucune partie commune avec le plateau. De même, la différence de la France métropolitaine et de la Bretagne est la somme des douze autres régions métropolitaines (en laissant de côté la question des frontières). Mais la différence d'une chose et d'elle-même n'existe pas (rien n'est disjoint de $x$ dans $x$), ni celle d'une chose et d'un tout qui la contient.",
        },
      ],
    },
    {
      id: "gem",
      titre: "GEM, Tarski et les algèbres de Boole",
      blocs: [
        {
          b: "def",
          titre: "méréologie extensionnelle générale (GEM)",
          t: [
            "**GEM** est la théorie EM (ordre partiel + SSP) à laquelle on ajoute, pour **chaque** formule $φ(x)$ du langage (pouvant avoir d'autres variables libres), l'axiome de fusion : $∃x φ(x) → ∃z∀y(O(y, z) ↔ ∃x(φ(x) ∧ O(y, x)))$.",
            "Ce n'est pas un axiome mais un **schéma d'axiomes** : une infinité d'axiomes, un par formule.",
          ],
        },
        {
          b: "p",
          t: "Dire « toute pluralité non vide a une fusion » se traduit en logique plurielle (voir la section « Logique plurielle et axiome unique » du chapitre « Composition, coïncidence, et Rāzī » ; le chapitre « Est-ce encore de la logique ? » de la logique du second ordre traite des pluriels de Boolos) par un **seul** axiome : pour toutes choses $xx$ (au pluriel), si elles existent, elles ont une fusion. Au premier ordre on ne peut parler que de pluralités **définies** par une formule, d'où le schéma.",
        },
        {
          b: "thm",
          nom: "Tarski (1935) : GEM et les algèbres de Boole",
          t: [
            "Les structures qui satisfont EM et la version plurielle de la fusion (toute pluralité non vide a une fusion), les pluralités étant prises en **sémantique pleine** (toutes les collections de choses du domaine), sont, à isomorphisme près, exactement les **algèbres de Boole complètes privées de leur zéro**, ordonnées par leur ordre naturel.",
          ],
          preuve: [
            "Esquisse. Soit *B* une algèbre de Boole complète et *D* l'ensemble de ses éléments non nuls, ordonné par l'ordre naturel de *B*. C'est un ordre partiel. SSP : si *x* n'est pas au-dessous de *y*, alors la borne inférieure de *x* et du complément booléen de *y* est non nulle, partie de *x* et disjointe de *y*. Toute pluralité non vide de *D* a un supremum dans *B*, qui en est la fusion.",
            "Réciproquement, soit *D* un modèle. On lui ajoute un élément 0 plus petit que tout. La fusion est le supremum ; deux choses ont une borne inférieure quand elles se chevauchent (leur produit), et 0 sinon ; le complément d'une chose est la fusion de ce qui lui est disjoint, ou 0 pour l'univers. SSP donne la distributivité et les lois du complément : on obtient une algèbre de Boole, complète parce que toute pluralité non vide a un supremum.",
          ],
        },
        {
          b: "rem",
          t: "Ce théorème explique pourquoi la méréologie classique n'a pas d'objet « nul » : elle est une algèbre de Boole dont on a ôté le zéro. Il explique aussi le fait que la somme d'une pluralité *quelconque* existe (complétude) et que la somme de deux choses disjointes aussi.",
        },
        {
          b: "rem",
          titre: "comment lire la condition $φ$",
          t: "La condition $φ$ de l'axiome ne restreint pas la somme : elle fixe le domaine d'objets auquel on l'applique. Si $φ$ est un concept sortal comme « individu », la somme porte sur tous les individus ; si c'est « chat », elle porte sur les chats. L'axiome ne dit donc pas qu'il y a des sommes de n'importe quoi : sa portée dépend de l'engagement de départ sur un domaine d'objets (si l'on n'admet que des particuliers matériels, il n'y a des sommes que de particuliers matériels).",
        },
        {
          b: "thm",
          nom: "Au premier ordre, le schéma est plus faible que l'axiome pluriel",
          t: "Le schéma de fusion du premier ordre a des modèles qui ne sont pas des algèbres de Boole complètes : il a un modèle dénombrable infini, alors que l'axiome pluriel, en sémantique pleine, n'en a aucun.",
          preuve: "L'algèbre des ouverts réguliers de la droite réelle (privée de 0) est une algèbre de Boole complète infinie : elle satisfait le schéma, donc la théorie GEM du premier ordre a un modèle infini. Par le théorème de Löwenheim-Skolem descendant, elle a un modèle **dénombrable**. Or toute algèbre de Boole complète infinie a au moins autant d'éléments que de nombres réels : ce modèle dénombrable (un modèle d'EM, mais pas une algèbre complète) ne satisfait donc pas l'axiome pluriel en sémantique pleine. L'écart tient à ce que le schéma ne parle que des pluralités **définissables**. (Avec une sémantique de Henkin, où les pluralités sont une famille choisie de collections, l'axiome pluriel retrouve des modèles dénombrables.)",
        },
      ],
    },
    {
      id: "composition",
      titre: "Quand des choses composent-elles quelque chose ?",
      blocs: [
        {
          b: "p",
          t: "On s'est demandé si une pluralité a une fusion **dans la théorie**. Reste la question métaphysique : **dans le monde**, quand plusieurs choses en forment-elles une seule ? Pense à des briques de Lego. Clipsées ensemble, elles forment une petite maison : un nouvel objet, semble-t-il. Éparpillées sur le tapis, forment-elles encore quelque chose ? Et tes deux chaussures, rangées dans deux pièces ? Et ton nez avec la tour Eiffel ? Le sens commun répond oui, sans doute, peut-être, non. La philosophie demande où passe la frontière, et s'il y en a une.",
        },
        {
          b: "def",
          titre: "composer",
          t: [
            "Pour parler de plusieurs choses à la fois, on écrit $xx$ (on lit « les x », au pluriel) : les briques, les cellules, les musiciens d'un orchestre.",
            "Les $xx$ **composent** $y$ quand : (i) chacune des $xx$ est une partie de $y$ ; (ii) deux des $xx$ ne se chevauchent jamais, pour ne pas compter deux fois la même matière ; (iii) chaque partie de $y$ chevauche au moins une des $xx$, si bien que rien d'étranger n'entre dans $y$. C'est la définition de van Inwagen. Sans la condition (ii), $y$ est une **somme** des $xx$.",
          ],
        },
        {
          b: "h",
          t: "Deux questions de van Inwagen",
        },
        {
          b: "cartes",
          items: [
            { titre: "La question générale : qu'est-ce que composer ?", t: "Elle demande en quoi **consiste** la composition : quand des choses en composent une autre, que se passe-t-il au juste ? Une réponse serait une analyse de la relation elle-même, sans dire quand elle a lieu. La thèse de la composition comme identité (dernier chapitre) peut se lire comme une réponse : composer, ce serait être identique. Van Inwagen pose cette question, mais son livre porte sur la seconde." },
            { titre: "La question spéciale : quand des choses composent-elles quelque chose ?", t: "Elle demande à quelles **conditions** des choses composent un objet (van Inwagen, *Material Beings*, 1990) : pour quelles pluralités $xx$ existe-t-il un objet $y$ qu'elles composent ? Une réponse trie les pluralités, par exemple les briques clipsées d'un côté, mon nez et la tour Eiffel de l'autre, sans dire ce qu'est composer." },
          ],
        },
        {
          b: "p",
          t: "Voici la formulation de Markosian (1998) de la question spéciale : quelles sont les conditions conjointement nécessaires et suffisantes pour que plusieurs $xx$ soient telles qu'il y ait un objet composé de ces $xx$ ? Une **théorie de la composition** est une réponse à cette question.",
        },
        {
          b: "p",
          t: "Une exigence pèse sur toute réponse : la **non-circularité**. « Composer » se définit en termes de parties et de chevauchement ; une réponse qui emploierait ces mots reviendrait à dire « les $xx$ composent $y$ si et seulement si les $xx$ composent $y$ », une réponse triviale (Markosian). Une réponse informative a la forme : les $xx$ composent $y$ (chacune est partie de $y$, deux d'entre elles ne se chevauchent jamais, toute partie de $y$ chevauche l'une d'elles) si et seulement si (…), où (…) énonce un principe de composition sans aucun terme méréologique, par exemple « les $xx$ sont en contact ». Les touts intégraux sont alors les objets que ce principe produit.",
        },
        {
          b: "piege",
          titre: "ne pas confondre les deux questions",
          t: "« Composer, c'est être identique » répond à la question générale, mais ne dit pas **quand** des choses composent. « Des choses composent un objet quand elles se touchent » répond à la question spéciale, mais ne dit pas **ce qu'est** composer. Et une réponse à la question spéciale qui emploierait le mot « partie » tournerait en rond.",
        },
        {
          b: "def",
          titre: "tout intégral, agrégat",
          t: "Un **tout intégral** est un objet qui est quelque chose de plus que la somme de ses parties : il possède une unité forte, différente de la simple pluralité de ses parties. Un ordinateur, un organisme vivant en sont des exemples : un organisme est une véritable unité supplémentaire, non un simple tas. Un tas de pierres ou de sable est au contraire un **agrégat** : une somme méréologique, et rien de plus. La méréologie extensionnelle classique ne sait définir que des agrégats (par le principe de somme générale) : pour distinguer les touts intégraux, il faut une théorie de la composition. Formellement, si les $xx$ composent $y$ au sens ci-dessus, $y$ est une somme des $xx$ ; mais les théories de la composition restreinte soutiennent que cet objet est une entité à part entière, dotée d'une unité que la simple somme n'a pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Universalisme", t: "Toute pluralité non vide compose quelque chose. C'est la fusion de GEM, prise à la lettre, comme thèse sur le monde (Lewis 1986, Sider 2001 ; Heller 1990, Jubien 1993, Rea 1998). Schaffer (« On What Grounds What », 2009) tient ces questions d'existence pour faciles : il est prêt à admettre les sommes, et déplace le débat vers la question de ce qui est fondamental (voir le monisme de priorité). L'universalisme donne un nombre immense de touts ; savoir s'il est la bonne théorie dépasse la méréologie elle-même." },
            { titre: "Nihilisme", t: "Aucune pluralité de deux choses ou plus ne compose rien : il n'y a que des simples (Unger 1979). Merricks (2001) en défend une variante qui garde les personnes ; Dorr (thèse de 2002, *The Simplicity of Everything*), Dorr et Rosen (« Composition as a Fiction », 2002), Grupp (2006) et Sider (« Against Parthood », 2013) le défendent sous diverses formes." },
            { titre: "Composition restreinte", t: "Certaines pluralités composent et d'autres non. Les réponses diffèrent par le critère retenu : contact, fixation, fusion, composants formels, vie (voir ci-dessous)." },
            { titre: "Monisme de priorité (Schaffer 2010)", t: "Il existe bien des parties, mais le seul objet fondamental est le tout, le cosmos ; les parties en dérivent, et non l'inverse. Il s'oppose à l'universalisme ordinaire, où ce sont les simples qui sont premiers, tout en admettant lui aussi que la composition est universelle. Ce « monisme » n'est pas celui du dernier chapitre (la thèse selon laquelle la statue et l'argile sont une seule chose)." },
            { titre: "Blobjectivisme (Horgan et Potrč 2008)", t: "Il n'y a qu'un seul objet concret, un « blobject » : le cosmos entier, doté d'une structure interne. Les phrases ordinaires sur les tables et les chats sont vraies grâce à une sémantique qui dépend du contexte, non parce qu'il y aurait de nombreux objets." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Pour l'universalisme : l'argument du flou", t: "Si la composition était restreinte, il y aurait une frontière entre les pluralités qui composent et les autres, et elle serait **floue** (entre les cas clairs, une suite continue de cas intermédiaires, à la manière des sorites). Or l'existence d'un objet ne peut pas être floue (Lewis 1986 ; Sider 2001). Donc la composition est universelle." },
            { titre: "Contre l'universalisme", t: "Il admet des objets que le bon sens refuse (la somme de mon nez et de la tour Eiffel), et fait proliférer les objets. Réponse de Lewis : cette prolifération est **innocente**, car la fusion n'est « rien de plus » que ses parties (voir le dernier chapitre)." },
            { titre: "Réponse de van Inwagen", t: "Il accepte le flou : la notion de **vie** est vague, donc l'existence d'un organisme peut l'être aussi dans les cas limites. Il nie que l'existence soit toujours précise." },
          ],
        },
        {
          b: "h",
          t: "Chaque théorie de la composition a ses touts intégraux",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contact", t: "Plusieurs choses composent un objet seulement si elles se touchent. Touts intégraux : les objets dont les parties se touchent." },
            { titre: "Fixation (*fastenation*)", t: "Seulement si elles sont attachées l'une à l'autre. Touts intégraux : les objets dont les parties sont fixées entre elles." },
            { titre: "Fusion", t: "Seulement si elles sont fusionnées, c'est-à-dire s'il n'y a plus de frontière discernable entre elles. Deux cubes d'aluminium posés l'un sur l'autre se touchent mais ne composent rien ; si l'on fait fondre une partie de chacun et qu'on les assemble, la ligne de contact disparaît et l'on obtient un seul objet d'apparence homogène. Cette thèse est plus exigeante que celle du contact ; elle n'est ni la fixation, ni la fusion méréologique. Touts intégraux : ceux dont les parties sont fusionnées." },
            { titre: "Composants formels (Koslicki 2008)", t: "Un objet a deux sortes de composants : des composants matériels (analogues de la matière aristotélicienne) et des composants formels (analogues de la forme, dans un cadre non téléologique). Des matériaux $m_1, …, m_n$ composent un objet de sorte $K$ seulement s'ils satisfont les contraintes imposées par les composants formels associés à la sorte $K$ ; ces composants individualisent la matière et font des matériaux un objet d'une sorte donnée. Touts intégraux : ceux dont les composants matériels satisfont leurs composants formels." },
            { titre: "Organicisme (van Inwagen)", t: "Deux simples composent un organisme lorsque leur activité constitue une vie. Les simples dont il parle sont ceux que suppose la physique : des entités sans parties propres, comme les quarks, les leptons, les gluons ou les photons. Touts intégraux : les organismes vivants, et les simples." },
            { titre: "Nihilisme et universalisme", t: "Pour le nihilisme, il n'y a de touts intégraux que les simples. Pour l'universalisme, n'importe quelle somme est un tout, sans distinction entre agrégats et touts intégraux." },
          ],
        },
        {
          b: "ex",
          titre: "trois cas, quatre réponses",
          t: [
            "Trois cas : (1) deux briques de Lego clipsées ; (2) ton nez et la tour Eiffel ; (3) les particules d'un chat vivant.",
            "**Universalisme** : un objet dans les trois cas, puisque toute pluralité compose quelque chose.",
            "**Nihilisme** : aucun objet, nulle part ; il n'y a que des simples, disposés en briques, en nez ou en chat.",
            "**Contact** : un objet en (1) et en (3), dont les parties se touchent ; aucun en (2).",
            "**Organicisme** : un objet en (3) seulement, car l'activité de ces particules constitue une vie. Pour van Inwagen, les briques elles-mêmes n'existent pas : il n'y a que des simples disposés en briques.",
            "Le même cas reçoit des verdicts opposés. La logique ne tranche pas : elle oblige chaque théorie à énoncer son critère, puis permet d'en tirer les conséquences.",
          ],
        },
        {
          b: "piege",
          titre: "existence et unicité, deux questions",
          t: "L'universalisme dit que la fusion **existe**. L'**unicité** de la fusion est un autre fait : en méréologie extensionnelle, elle est un théorème. Qui refuse l'extensionnalité (statue et argile) peut accepter l'universalisme sans l'unicité. On ne confond pas non plus « somme » et « composent » : la seconde notion exige que les $xx$ ne se chevauchent pas.",
        },
        {
          b: "retenir",
          t: [
            "Fusion : chaque $φ$ est partie de $z$, et chaque partie de $z$ chevauche un $φ$. Elle est unique dans EM, et c'est plus fort que la plus petite borne supérieure.",
            "Pas de zéro : le produit n'existe que si les deux choses se chevauchent, le complément n'existe que pour ce qui n'est pas l'univers.",
            "GEM = EM + un schéma de fusion ; au niveau pluriel, les modèles sont les algèbres de Boole complètes sans zéro (Tarski).",
            "Deux questions (van Inwagen) : la question générale (qu'est-ce que composer ?) et la question spéciale (quand des choses composent-elles quelque chose ?).",
            "Universalisme, nihilisme, composition restreinte : trois réponses à la question spéciale de la composition.",
          ],
        },
      ],
    },
    {
      id: "multiples",
      titre: "Trop de candidats : le problème des multiples",
      blocs: [
        {
          b: "p",
          t: "Peter Unger (« The Problem of the Many », 1980) a montré qu'un simple nuage pose un problème de **nombre**. La méréologie classique, loin de le résoudre, le rend plus aigu.",
        },
        {
          b: "ex",
          titre: "le nuage et ses candidats",
          t: [
            "Un nuage a un cœur dense de gouttelettes et un bord qui s'effiloche. Prends le cœur avec toutes les gouttelettes du bord ; ou avec toutes sauf une ; ou toutes sauf deux… Chacune de ces pluralités de gouttelettes est un aussi bon candidat que les autres au titre de « nuage ».",
            "Le principe de fusion de GEM donne une fusion à chacune : tous les candidats existent. L'extensionnalité ajoute que deux candidats qui diffèrent d'une seule gouttelette n'ont pas les mêmes parties : ce sont deux objets distincts. Avec vingt gouttelettes douteuses au bord, on a déjà 2²⁰, soit 1 048 576 candidats distincts.",
            "Si chacun est un nuage, il y a plus d'un million de nuages là où l'on en voit un ; si aucun ne l'est, il n'y a pas de nuage. Peter Geach (*Reference and Generality*, 3ᵉ édition, 1980) pose la même énigme avec un chat et ses poils : « mille et un chats » sur le paillasson.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Unger : aucun nuage", t: "Aucun candidat n'a plus de droit qu'un autre au titre de nuage ; donc aucun n'est un nuage. Unger accepte la conclusion : il n'y a, à proprement parler, ni nuages, ni pierres, ni personnes. C'est le nihilisme, poussé jusqu'au bout." },
            { titre: "Geach : un seul chat, beaucoup de morceaux", t: "Geach y voit un argument pour l'identité relative : les candidats sont autant de morceaux de matière distincts, mais un seul et même chat." },
            { titre: "Lewis : beaucoup, mais presque un", t: "Dans « Many, but Almost One » (1993), Lewis remarque que les candidats se **chevauchent** presque entièrement : deux d'entre eux partagent presque toutes leurs parties. Ils sont plusieurs, mais presque identiques ; en comptant par presque-identité, il y a presque exactement un nuage. Il propose aussi une seconde voie : « nuage » est un mot vague, et « il y a exactement un nuage » est vrai de quelque façon admissible qu'on précise ce mot." },
          ],
        },
        {
          b: "piege",
          titre: "presque identique n'est pas identique",
          t: "Deux candidats qui partagent 999 gouttelettes sur 1 000 se chevauchent massivement, mais ils restent deux objets : l'extensionnalité les distingue. La réponse de Lewis ne nie pas qu'ils soient plusieurs ; elle change la manière de **compter**. Et la composition restreinte n'aide guère : pour le chat de Geach, un critère comme la fixation, qui accepte le chat avec tous ses poils, accepte aussi le chat moins un poil, dont les parties sont tout autant attachées.",
        },
        {
          b: "rem",
          t: "Le problème est repris du point de vue de l'identité (le chat de Geach, la superévaluation, la constitution) dans l'espace « Philosophie », au chapitre « Identité relative, identité floue et critères d'identité », section « Le problème des multiples ».",
        },
        {
          b: "retenir",
          t: [
            "Le problème des multiples (Unger 1980, Geach 1980) : beaucoup de candidats également bons au titre de « nuage » ; GEM les fait tous exister, l'extensionnalité les rend tous distincts.",
            "Réponses : aucun nuage (Unger, nihilisme) ; un seul chat, plusieurs morceaux (Geach, identité relative) ; beaucoup, mais presque un (Lewis : chevauchement massif, ou mot vague).",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "f01", niveau: 1, notions: ["fusion-def"], type: "qcm", question: "Que dit la définition de la fusion de plusieurs choses ?", options: [
      { t: "Chacune est partie de la fusion, et toute partie de la fusion chevauche l'une d'elles.", juste: true, pourquoi: "C'est la définition de Leśniewski, reprise par Tarski : « borne supérieure » et « rien d'étranger »." },
      { t: "La fusion est l'ensemble de ces choses.", pourquoi: "Une fusion est un objet, non un ensemble." },
      { t: "La fusion est une partie commune à toutes.", pourquoi: "C'est le produit, non la fusion." },
      { t: "La fusion est leur plus grande partie commune.", pourquoi: "Même confusion." },
    ] },
    { id: "fu17", niveau: 1, notions: ["fusion-def"], type: "qcm", question: "Qu'est-ce que la fusion de ta chaussure gauche et de ta chaussure droite ?", options: [
      { t: "Un objet concret dont chaque chaussure est une partie, et dont chaque partie a quelque chose en commun avec l'une des deux.", juste: true, pourquoi: "C'est la définition : les deux chaussures en sont parties, et rien d'étranger n'y entre." },
      { t: "L'ensemble formé des deux chaussures.", pourquoi: "Un ensemble est un objet abstrait à deux éléments ; la fusion est un objet concret, qui pèse le poids des deux chaussures." },
      { t: "La partie commune aux deux chaussures.", pourquoi: "Ce serait leur produit ; deux chaussures distinctes n'ont pas de partie commune, donc pas de produit." },
      { t: "Rien, si les chaussures sont rangées dans deux pièces.", pourquoi: "La fusion n'exige pas que les parties se touchent : elle est alors un objet éparpillé." },
    ] },
    { id: "g01", niveau: 1, notions: ["gcq"], type: "qcm", question: "Laquelle de ces questions est la question **générale** de la composition ?", options: [
      { t: "Qu'est-ce que composer, pour des choses ?", juste: true, pourquoi: "Elle demande en quoi consiste la composition, non quand elle a lieu." },
      { t: "Quand des choses composent-elles un objet ?", pourquoi: "C'est la question spéciale : elle demande à quelles conditions." },
      { t: "Existe-t-il des atomes ?", pourquoi: "C'est la question de l'atomisme et du gunk." },
      { t: "Un tout a-t-il un complément ?", pourquoi: "C'est une question sur l'univers et le complément, traitée au dernier chapitre." },
    ] },
    { id: "f02", niveau: 2, notions: ["fusion-def"], type: "formaliser", phrase: "z est une fusion de a et de b : a et b sont parties de z, et toute partie de z chevauche a ou b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b", z: "la chose z" }, attendue: `P(a, z) ∧ P(b, z) ∧ ∀v(P(v, z) → (${O("v", "a")} ∨ ${O("v", "b")}))` },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-somme"
      ],
      "type": "qcm",
      "question": "Dans une méréologie extensionnelle, que vaut a + a ?",
      "options": [
        {
          "t": "a : la fusion de a avec lui-même est a",
          "juste": true,
          "pourquoi": "La fusion est idempotente : un tout n'est pas « deux fois » ses parties."
        },
        {
          "t": "2a, comme pour les nombres",
          "pourquoi": "La méréologie ne compte pas : le + n'est pas l'addition."
        },
        {
          "t": "L'ensemble {a}",
          "pourquoi": "Une fusion est un objet, non un ensemble."
        },
        {
          "t": "Elle n'existe pas",
          "pourquoi": "La fusion de a et de a existe : c'est a."
        }
      ]
    },
    { id: "f04", niveau: 2, notions: ["fusion-def", "gem"], type: "modele", structure: sept, formule: `∃z(P(a, z) ∧ P(b, z) ∧ ∀v(P(v, z) → (${O("v", "a")} ∨ ${O("v", "b")})))`, consigne: "Dans les sept parties non vides de {a, b, c}, a et b ont-ils une fusion ?" },
    { id: "f11", niveau: 2, notions: ["produit"], type: "vraifaux", affirmation: "Dans GEM, deux choses disjointes ont un produit.", juste: false, pourquoi: "Leurs parties communes ne forment aucune condition non vide : il n'y a pas de « produit nul » en méréologie." },
    { id: "f12", niveau: 2, notions: ["produit"], type: "modele", structure: sept, formule: "∃z∀y(P(y, z) ↔ (P(y, a) ∧ P(y, b)))", consigne: "Les atomes a et b ont-ils un produit dans les sept parties non vides ?" },
    { id: "f14", niveau: 2, notions: ["produit"], type: "formaliser", phrase: "z est le produit de a et de b : les parties de z sont exactement les choses qui sont à la fois parties de a et de b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b", z: "la chose z" }, attendue: "∀y(P(y, z) ↔ (P(y, a) ∧ P(y, b)))" },
    { id: "f16", niveau: 2, notions: ["complement"], type: "modele", structure: sept, formule: `∀x∃z ¬${O("z", "x")}`, consigne: "Chaque chose a-t-elle une chose disjointe d'elle ?" },
    { id: "f17", niveau: 2, notions: ["complement"], type: "nombre", question: "Dans les sept parties non vides de {a, b, c}, combien de choses sont disjointes de l'atome a ?", reponse: 3, pourquoi: "Ce sont $b$, $c$ et $bc$ (les trois éléments qui ne contiennent pas $a$)." },
    { id: "f21", niveau: 2, notions: ["complement", "gem"], type: "formaliser", phrase: "Il existe une chose dont toute chose est partie (l'univers).", dictionnaire: { P: "x est une partie de y" }, attendue: "∃z∀x P(x, z)" },
    { id: "f22", niveau: 2, notions: ["gem", "fusion-def"], type: "validite", premisses: [SOMME], conclusion: "∀x∀y∃z(P(x, z) ∧ P(y, z))", consigne: "Si deux choses ont toujours une fusion, ont-elles toujours une borne supérieure commune ?" },
    { id: "f25", niveau: 2, notions: ["tarski"], type: "qcm", question: "Que dit le théorème de Tarski ?", options: [
      { t: "Les modèles de la méréologie extensionnelle avec fusion de toute pluralité sont les algèbres de Boole complètes privées de leur zéro.", juste: true, pourquoi: "C'est l'énoncé exact (1935)." },
      { t: "Les modèles sont les ensembles ordonnés par inclusion.", pourquoi: "Ce sont des exemples (sans le vide), non la caractérisation." },
      { t: "Tout modèle de M est une algèbre de Boole.", pourquoi: "M n'a ni SSP ni fusions." },
      { t: "La méréologie est équivalente à la théorie des ensembles.", pourquoi: "Elle est beaucoup plus faible : elle n'a pas d'élément nul." },
    ] },
    { id: "f30", niveau: 2, notions: ["scq"], type: "qcm", question: "Qu'est-ce que la question spéciale de la composition ?", options: [
      { t: "Pour quelles pluralités existe-t-il un objet qu'elles composent ?", juste: true, pourquoi: "C'est la formulation de van Inwagen (1990)." },
      { t: "Un tout est-il plus que ses parties ?", pourquoi: "C'est la question de la composition comme identité." },
      { t: "Existe-t-il des atomes ?", pourquoi: "C'est le sujet du chapitre suivant." },
      { t: "La relation de partie est-elle transitive ?", pourquoi: "Question distincte." },
    ] },
    { id: "fu01", niveau: 2, notions: ["borne"], type: "vraifaux", affirmation: "Si le Cosmos est le tout matériel dont tous les objets matériels sont parties, il est une limite supérieure de deux grains de sable.", juste: true, pourquoi: "Chaque grain est partie du Cosmos, et il y a au moins un grain. Mais le Cosmos n'est évidemment pas leur plus petite limite supérieure." },
    { id: "fu04", niveau: 2, notions: ["produit"], type: "qcm", question: "Les quatre départements bretons sont deux à deux disjoints. Que dit GEM de leur produit général ?", options: [
      { t: "Il n'existe pas : ils n'ont aucune partie commune.", juste: true, pourquoi: "Il n'y a pas d'objet nul pour servir de produit." },
      { t: "C'est la Bretagne entière.", pourquoi: "La Bretagne est leur somme, non leur produit." },
      { t: "C'est un objet vide.", pourquoi: "Il n'y a pas d'objet vide en méréologie." },
      { t: "C'est l'un des quatre départements.", pourquoi: "Aucun n'est partie des trois autres." },
    ] },
    { id: "fu06", niveau: 2, notions: ["complement"], type: "vraifaux", affirmation: "Dans GEM, la différence $x − x$ d'une chose et d'elle-même existe.", juste: false, pourquoi: "Rien n'est disjoint de $x$ dans $x$ : il n'y a rien à fusionner, et pas de zéro." },
    { id: "fu09", niveau: 2, notions: ["scq"], type: "vraifaux", affirmation: "« Les $xx$ composent $y$ si et seulement si les $xx$ sont en contact » a la forme d'une réponse informative à la question spéciale de la composition.", juste: true, pourquoi: "Le second membre n'emploie aucun terme méréologique : c'est un principe de composition (la théorie du contact)." },
    { id: "fu10", niveau: 2, notions: ["integral"], type: "qcm", question: "Lequel de ces objets est un agrégat plutôt qu'un tout intégral ?", options: [
      { t: "Un tas de sable.", juste: true, pourquoi: "Une somme méréologique et rien de plus." },
      { t: "Un organisme vivant.", pourquoi: "Une véritable unité supplémentaire." },
      { t: "Un ordinateur.", pourquoi: "Un artefact doté d'une unité forte." },
      { t: "Un chat.", pourquoi: "Un organisme : un tout intégral." },
    ] },
    { id: "f32", niveau: 2, notions: ["universalisme"], type: "vraifaux", affirmation: "Selon l'universalisme, mon nez et la tour Eiffel composent un objet.", juste: true, pourquoi: "Toute pluralité non vide a une fusion, quelle que soit la distance ou l'absence de lien." },
    { id: "f33", niveau: 2, notions: ["nihilisme"], type: "vraifaux", affirmation: "Le nihilisme méréologique admet qu'il y a des tables, mais pas d'atomes.", juste: false, pourquoi: "C'est l'inverse : seuls des simples existent ; les tables seraient des façons de parler de simples arrangés en table." },
    { id: "f03", niveau: 3, notions: ["fusion-def"], type: "formaliser", phrase: "Tout ce qui chevauche z chevauche a ou b, et réciproquement (la définition de Goodman).", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b", z: "la chose z" }, attendue: `∀y(${O("y", "z")} ↔ (${O("y", "a")} ∨ ${O("y", "b")}))` },
    { id: "f05", niveau: 3, notions: ["borne", "fusion-def"], type: "modele", structure: quatre, formule: `∃z(P(a, z) ∧ P(b, z) ∧ ∀v(P(v, z) → (${O("v", "a")} ∨ ${O("v", "b")})))`, consigne: "Dans ce modèle à quatre éléments (trois atomes et leur réunion), a et b ont-ils une fusion ?" },
    { id: "f06", niveau: 3, notions: ["borne"], type: "modele", structure: quatre, formule: "∃z(P(a, z) ∧ P(b, z) ∧ ∀v(P(a, v) ∧ P(b, v) → P(z, v)))", consigne: "Dans le même modèle, a et b ont-ils une plus petite borne supérieure ?" },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-somme"
      ],
      "type": "vraifaux",
      "affirmation": "U, l'univers de la méréologie, est l'union ∪ de tous les ensembles.",
      "juste": false,
      "pourquoi": "U est un objet : la fusion de tout. ∪ est une opération entre ensembles, qui n'est pas l'objet-univers."
    },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes-somme"
      ],
      "type": "qcm",
      "question": "Le signe ⊕ désigne ici la somme de deux objets. Quel autre sens a ⊕ dans le site ?",
      "options": [
        {
          "t": "Le ou exclusif en logique propositionnelle, ou la disjonction forte de Łukasiewicz",
          "juste": true,
          "pourquoi": "Le même signe désigne ailleurs une opération entre valeurs de vérité ou entre formules."
        },
        {
          "t": "Une relation de partie",
          "pourquoi": "La partie se note P (ou ≤) ; ⊕ est une opération."
        },
        {
          "t": "La négation",
          "pourquoi": "La négation est ¬."
        },
        {
          "t": "Rien d'autre : ⊕ n'est utilisé que pour la somme",
          "pourquoi": "Il a au moins deux autres emplois logiques."
        }
      ]
    },
    { id: "f09", niveau: 3, notions: ["unicite"], type: "vraifaux", affirmation: "Dans EM, si une condition a une fusion, cette fusion est unique.", juste: true, pourquoi: "Deux fusions $z, z'$ : si $¬P(z, z')$, SSP donne une partie de $z$ disjointe de $z'$, qui chevauche pourtant un $φ$ partie de $z'$. Donc $P(z, z')$, symétriquement $P(z', z)$, donc $z = z'$." },
    { id: "f10", niveau: 3, notions: ["unicite", "gem"], type: "vraifaux", affirmation: "L'universalisme (toute pluralité a une fusion) entraîne l'unicité des fusions.", juste: false, pourquoi: "L'existence et l'unicité sont deux choses : l'unicité vient de la supplémentation forte, non de l'existence." },
    { id: "f13", niveau: 3, notions: ["produit"], type: "modele", structure: sept, formule: `∀x∀y(${O("x", "y")} → ∃z∀v(P(v, z) ↔ (P(v, x) ∧ P(v, y))))`, consigne: "Deux choses qui se chevauchent ont-elles toujours un produit ?" },
    { id: "f15", niveau: 3, notions: ["complement"], type: "modele", structure: sept, formule: `∃z∀y(${O("y", "z")} ↔ ∃x(¬${O("x", "a")} ∧ ${O("y", "x")}))`, consigne: "L'atome a a-t-il un complément (une fusion de tout ce qui lui est disjoint) ?" },
    { id: "f18", niveau: 3, notions: ["complement"], type: "qcm", question: "Dans ce même modèle, quel est le complément de a ?", options: [
      { t: "bc", juste: true, pourquoi: "C'est la fusion de $b$, $c$ et $bc$, les choses disjointes de $a$." },
      { t: "b", pourquoi: "$c$ est aussi disjoint de $a$, et $b$ n'est pas la fusion des deux." },
      { t: "abc", pourquoi: "$abc$ n'est pas disjoint de $a$." },
      { t: "Il n'en a pas.", pourquoi: "Il en a un : l'univers seul n'en a pas." },
    ] },
    { id: "f19", niveau: 3, notions: ["complement"], type: "vraifaux", affirmation: "Dans GEM, tout objet a un complément.", juste: false, pourquoi: "L'univers $U$ n'a pas de complément : rien n'est disjoint de lui." },
    { id: "f20", niveau: 3, notions: ["complement"], type: "vraifaux", affirmation: "Dans GEM, la différence $x − y$ existe si et seulement si $x$ n'est pas une partie de $y$.", juste: true, pourquoi: "Si $¬P(x, y)$, SSP donne une partie de $x$ disjointe de $y$ ; sinon toute partie de $x$ chevauche $y$ et la condition est vide." },
    { id: "f23", niveau: 3, notions: ["gem", "unicite"], type: "validite", premisses: [R, A, T, SOMME], conclusion: SSP, consigne: "Les sommes binaires entraînent-elles SSP dans M ? Sinon, construis un contre-modèle (deux éléments suffisent)." },
    { id: "f24", niveau: 3, notions: ["gem", "produit"], type: "contremodele", vraies: [R, A, T, SSP, SOMME, "∃x∃y ¬" + O("x", "y")], fausses: [], consigne: "Construis un modèle d'EM avec toutes les sommes binaires où deux choses sont disjointes (trois éléments suffisent)." },
    { id: "f26", niveau: 3, notions: ["tarski", "complement"], type: "qcm", question: "Pourquoi n'y a-t-il pas de « zéro » en méréologie classique ?", options: [
      { t: "Un objet qui serait partie de toute chose n'existe pas : on a retiré le zéro de l'algèbre de Boole.", juste: true, pourquoi: "C'est le sens du théorème de Tarski : « sans zéro »." },
      { t: "Parce que le produit de deux disjoints existe toujours.", pourquoi: "C'est l'inverse : il n'existe pas." },
      { t: "Parce que $P$ n'est pas réflexive.", pourquoi: "Elle l'est." },
      { t: "Parce qu'il n'y a pas d'atomes.", pourquoi: "Les atomes n'ont rien à voir." },
    ] },
    { id: "f28", niveau: 3, notions: ["premier-ordre"], type: "qcm", question: "Pourquoi GEM est-il, au premier ordre, un schéma d'axiomes ?", options: [
      { t: "Parce qu'on ne peut pas quantifier sur les pluralités : il faut un axiome pour chaque condition $φ$.", juste: true, pourquoi: "L'axiome pluriel « toute pluralité » devient « toute condition »." },
      { t: "Parce que la fusion n'est pas unique.", pourquoi: "Elle l'est dans EM." },
      { t: "Parce que $P$ n'est pas transitive.", pourquoi: "Elle l'est." },
      { t: "Parce que GEM est inconsistante.", pourquoi: "Elle a des modèles." },
    ] },
    { id: "f29", niveau: 3, notions: ["gem", "tarski"], type: "nombre", question: "Dans les sept parties non vides de {a, b, c}, il y a 127 pluralités non vides de choses (sous-ensembles non vides des 7 éléments). Combien de fusions **distinctes** ces pluralités ont-elles ?", reponse: 7, pourquoi: "Chaque fusion est un des sept éléments (l'élément repéré par les atomes qui apparaissent) : plusieurs pluralités ont la même fusion. L'extensionnalité identifie les fusions, pas les pluralités." },
    { id: "fu02", niveau: 3, notions: ["borne"], type: "qcm", question: "Pourquoi une simple limite supérieure ne suffit-elle pas à cerner un objet précis ?", options: [
      { t: "Parce qu'elle peut être beaucoup plus grande que ce qu'on voulait rassembler (le Cosmos borne deux grains de sable).", juste: true, pourquoi: "Pour cerner un objet précis, il faut la plus petite des limites supérieures." },
      { t: "Parce qu'elle n'existe jamais.", pourquoi: "Elle existe souvent, par exemple dès qu'un tout contient les objets." },
      { t: "Parce qu'elle suppose la supplémentation forte.", pourquoi: "La définition n'emploie que la relation de partie." },
      { t: "Parce qu'elle est toujours égale à la fusion.", pourquoi: "C'est faux : une limite supérieure n'est en général pas une fusion." },
    ] },
    { id: "fu03", niveau: 3, notions: ["produit"], type: "vraifaux", affirmation: "Dans GEM, le produit général de plusieurs objets (au moins un) existe si et seulement si ils ont une partie commune.", juste: true, pourquoi: "S'ils en ont une, le produit est la fusion de leurs parties communes ; sinon, il n'y a rien à fusionner, et la méréologie n'a pas de zéro." },
    { id: "fu05", niveau: 3, notions: ["complement"], type: "qcm", question: "Une table est la somme d'un plateau et de quatre pieds disjoints du plateau. Que vaut, dans GEM, la différence « table − plateau » ?", options: [
      { t: "La somme des quatre pieds.", juste: true, pourquoi: "C'est la fusion de ce qui, dans la table, est disjoint du plateau." },
      { t: "Le plateau.", pourquoi: "C'est justement ce qu'on retire." },
      { t: "Elle n'existe pas.", pourquoi: "Elle existe, car la table n'est pas partie du plateau." },
      { t: "La table entière.", pourquoi: "Elle chevauche le plateau." },
    ] },
    { id: "fu07", niveau: 3, notions: ["gem"], type: "qcm", question: "Comment faut-il lire la condition $φ$ du schéma de somme générale ?", options: [
      { t: "Elle fixe le domaine d'objets auquel on applique la somme (par exemple un concept sortal comme « individu »).", juste: true, pourquoi: "L'axiome n'affirme pas des sommes de n'importe quoi : sa portée dépend de l'engagement sur un domaine d'objets." },
      { t: "Elle restreint les sommes à quelques conditions privilégiées.", pourquoi: "Au contraire : toute condition non vide a une somme." },
      { t: "Elle doit toujours être satisfaite par un seul objet.", pourquoi: "Aucune condition de ce genre." },
      { t: "Elle est un prédicat de la métathéorie, sans lien avec les objets.", pourquoi: "C'est une formule du langage de la théorie." },
    ] },
    { id: "fu08", niveau: 3, notions: ["scq"], type: "qcm", question: "Pourquoi une réponse à la question spéciale de la composition ne peut-elle employer aucun terme méréologique ?", options: [
      { t: "Elle serait circulaire : elle reviendrait à dire « les $xx$ composent $y$ si et seulement si les $xx$ composent $y$ ».", juste: true, pourquoi: "« Composer » se définit en termes de parties et de chevauchement : une réponse triviale n'apprend rien (Markosian)." },
      { t: "Parce que la méréologie est fausse.", pourquoi: "Ce n'est pas la raison : la question présuppose la méréologie." },
      { t: "Parce que les termes méréologiques sont vagues.", pourquoi: "Ce n'est pas l'objection." },
      { t: "Parce que van Inwagen ne parle que de simples.", pourquoi: "Cela n'a rien à voir avec la non-circularité." },
    ] },
    { id: "fu11", niveau: 3, notions: ["integral"], type: "vraifaux", affirmation: "La méréologie extensionnelle classique permet de définir les touts intégraux.", juste: false, pourquoi: "Elle ne définit que des agrégats, par le principe de somme générale ; il faut une théorie de la composition pour distinguer les touts intégraux." },
    { id: "fu12", niveau: 3, notions: ["integral"], type: "qcm", question: "Selon la théorie de la fusion, que faut-il pour que deux cubes d'aluminium posés l'un sur l'autre composent un objet ?", options: [
      { t: "Que la ligne de contact disparaisse, par exemple en faisant fondre une partie de chacun.", juste: true, pourquoi: "Il n'y a plus de frontière discernable : un seul objet d'apparence homogène." },
      { t: "Qu'ils se touchent.", pourquoi: "C'est la théorie du contact, moins exigeante : les cubes se touchent déjà." },
      { t: "Qu'ils soient simplement attachés.", pourquoi: "C'est la fixation, autre théorie." },
      { t: "Rien : ils composent déjà un objet.", pourquoi: "Sinon l'exemple n'aurait pas de sens." },
    ] },
    { id: "fu13", niveau: 3, notions: ["integral"], type: "qcm", question: "Que dit, pour Koslicki, la composition d'un objet de sorte $K$ ?", options: [
      { t: "Les matériaux composent un objet de sorte $K$ seulement s'ils satisfont les contraintes des composants formels associés à $K$.", juste: true, pourquoi: "Les composants formels (analogues de la forme) individualisent la matière." },
      { t: "Des matériaux quelconques composent toujours un objet.", pourquoi: "C'est l'universalisme." },
      { t: "Seuls les simples composent un objet.", pourquoi: "C'est le nihilisme." },
      { t: "Des matériaux composent un objet quand ils se touchent.", pourquoi: "C'est la théorie du contact." },
    ] },
    { id: "fu14", niveau: 3, notions: ["monisme-priorite"], type: "qcm", question: "Que dit le monisme de priorité de Schaffer ?", options: [
      { t: "Le seul objet fondamental est le tout, le cosmos ; les parties en dérivent.", juste: true, pourquoi: "Il y a des parties, mais elles dépendent du tout." },
      { t: "Il n'y a qu'un seul objet, et il n'y a pas de parties.", pourquoi: "Il admet des parties." },
      { t: "Les simples sont premiers et le tout en dérive.", pourquoi: "C'est l'universalisme ordinaire, que le monisme de priorité renverse." },
      { t: "La statue et l'argile sont une seule chose.", pourquoi: "C'est une autre thèse, la réponse moniste à la coïncidence." },
    ] },
    { id: "fu15", niveau: 3, notions: ["monisme-priorite"], type: "vraifaux", affirmation: "Le blobjectivisme de Horgan et Potrč admet qu'il y a de nombreux objets concrets distincts, comme les tables et les chats.", juste: false, pourquoi: "Il n'y a qu'un seul objet concret, le « blobject » ; les phrases ordinaires sont vraies grâce à une sémantique qui dépend du contexte." },
    { id: "f31", niveau: 3, notions: ["scq", "fusion-def"], type: "vraifaux", affirmation: "Si les $xx$ composent $y$ (au sens de van Inwagen), alors $y$ est une somme des $xx$.", juste: true, pourquoi: "Composer ajoute la condition que les $xx$ ne se chevauchent pas deux à deux." },
    { id: "f34", niveau: 3, notions: ["scq", "nihilisme"], type: "qcm", question: "Quelle réponse donne l'organicisme de van Inwagen ?", options: [
      { t: "Les $xx$ composent $y$ si et seulement si leur activité constitue une vie.", juste: true, pourquoi: "Il n'admet que les simples et les organismes." },
      { t: "Les $xx$ composent toujours quelque chose.", pourquoi: "C'est l'universalisme." },
      { t: "Les $xx$ ne composent jamais rien.", pourquoi: "C'est le nihilisme." },
      { t: "Les $xx$ composent quand elles se touchent.", pourquoi: "C'est une autre réponse restreinte (le contact)." },
    ] },
    { id: "f07", niveau: 4, notions: ["borne"], type: "vraifaux", affirmation: "Dans EM, toute plus petite borne supérieure d'une condition est une fusion de cette condition.", juste: false, pourquoi: "Dans le modèle à trois atomes $a, b, c$ et leur réunion $abc$, $abc$ est la plus petite borne supérieure de $a$ et $b$, mais $c$ est une partie de $abc$ qui ne chevauche ni $a$ ni $b$." },
    { id: "f08", niveau: 4, notions: ["borne"], type: "vraifaux", affirmation: "Dans EM, toute fusion d'une condition en est la plus petite borne supérieure.", juste: true, pourquoi: "Si $z$ est une fusion et $v$ une borne supérieure avec $¬P(z, v)$, SSP donne une partie de $z$ disjointe de $v$ ; elle chevauche un $φ$, qui est partie de $v$ : contradiction." },
    { id: "f27", niveau: 4, notions: ["premier-ordre", "gem"], type: "vraifaux", affirmation: "Les modèles du schéma de fusion du premier ordre sont tous des algèbres de Boole complètes privées de leur zéro.", juste: false, pourquoi: "Les ouverts réguliers de la droite réelle donnent un modèle infini du schéma, donc, par Löwenheim-Skolem, un modèle infini dénombrable ; or une algèbre de Boole complète infinie n'est jamais dénombrable. Le schéma ne parle que des pluralités définissables." },
    { id: "fu16", niveau: 4, notions: ["monisme-priorite"], type: "vraifaux", affirmation: "Le « monisme » de priorité de Schaffer est la thèse que la statue et l'argile sont une seule chose.", juste: false, pourquoi: "Ce sont deux « monismes » sans rapport : l'un porte sur ce qui est fondamental (le tout), l'autre sur l'identité de deux objets coïncidents." },
    { id: "f35", niveau: 4, notions: ["vague", "universalisme"], type: "qcm", question: "Comment fonctionne l'argument du flou (Lewis, Sider) ?", options: [
      { t: "Une composition restreinte aurait des cas limites flous, mais l'existence ne peut pas être floue ; donc la composition est universelle.", juste: true, pourquoi: "Il s'appuie sur une suite continue de cas, à la manière des sorites." },
      { t: "Il prouve que la fusion est unique.", pourquoi: "L'unicité vient d'EM." },
      { t: "Il prouve qu'il n'y a pas d'atomes.", pourquoi: "Il ne dit rien des atomes." },
      { t: "Il montre que la relation de partie est vague.", pourquoi: "Ce n'est pas la thèse." },
    ] },
    { id: "fu18", niveau: 2, notions: ["borne"], type: "qcm", question: "Une raquette n'est faite que d'un manche et d'une tête. Lequel de ces objets est la plus petite borne supérieure du manche et de la tête ?", options: [
      { t: "La raquette.", juste: true, pourquoi: "Le manche et la tête en sont des parties, et elle est partie de toute autre chose dont ils sont tous deux parties." },
      { t: "La raquette avec sa housse.", pourquoi: "C'est une borne supérieure, mais pas la plus petite : la raquette en est une partie." },
      { t: "Le Cosmos.", pourquoi: "C'est une borne supérieure de n'importe quels objets matériels, très loin d'être la plus petite." },
      { t: "Le manche.", pourquoi: "La tête n'est pas une partie du manche : ce n'est même pas une borne supérieure." },
    ] },
    { id: "g02", niveau: 2, notions: ["gcq", "scq"], type: "qcm", question: "« Des choses composent un objet si et seulement si elles se touchent. » À quelle question cette thèse répond-elle ?", options: [
      { t: "À la question spéciale : elle dit quand des choses composent quelque chose.", juste: true, pourquoi: "Elle donne une condition, le contact, sans dire ce qu'est composer." },
      { t: "À la question générale : elle dit ce qu'est composer.", pourquoi: "Elle ne donne pas d'analyse de la composition, seulement un critère pour savoir quand il y en a une." },
      { t: "Aux deux à la fois.", pourquoi: "Un critère d'existence n'est pas une analyse de la relation." },
      { t: "À aucune : elle emploie un terme méréologique.", pourquoi: "« Se toucher » n'est pas un terme de la méréologie pure : la réponse n'est pas circulaire." },
    ] },
    { id: "m01", niveau: 2, notions: ["multiples"], type: "qcm", question: "Selon le problème des multiples (Unger, 1980), pourquoi y aurait-il des millions de nuages là où l'on en voit un ?", options: [
      { t: "Parce que beaucoup de pluralités de gouttelettes, qui diffèrent par quelques gouttelettes du bord, sont d'aussi bons candidats que les autres au titre de « nuage ».", juste: true, pourquoi: "Rien ne permet d'élire un candidat plutôt qu'un autre : ou tous sont des nuages, ou aucun." },
      { t: "Parce que chaque gouttelette est un petit nuage.", pourquoi: "Une gouttelette n'est pas un nuage ; les candidats sont de grands ensembles de gouttelettes." },
      { t: "Parce que le nuage change à chaque instant.", pourquoi: "Le problème se pose à un instant donné, sans aucun changement." },
      { t: "Parce que les nuages sont des ensembles infinis.", pourquoi: "Un nombre fini de gouttelettes suffit à produire le problème." },
    ] },
    { id: "g03", niveau: 3, notions: ["gcq"], type: "vraifaux", affirmation: "La thèse de la composition comme identité est une réponse à la question spéciale de la composition.", juste: false, pourquoi: "Elle dit ce qu'est composer (une forme d'identité) : c'est une réponse à la question générale. La question spéciale demande quand des choses composent quelque chose." },
    { id: "m02", niveau: 3, notions: ["multiples", "gem"], type: "nombre", question: "Un nuage a un cœur net et trois gouttelettes de bord douteuses. On appelle candidat la fusion du cœur et de certaines de ces trois gouttelettes (aucune, une, deux ou les trois). Combien de candidats distincts GEM fournit-il ?", reponse: 8, pourquoi: "Chaque gouttelette douteuse est dedans ou dehors : 2 × 2 × 2 = 8 choix. Chaque choix a une fusion (GEM), et deux choix différents donnent deux fusions qui n'ont pas les mêmes parties, donc distinctes (extensionnalité)." },
    { id: "m03", niveau: 3, notions: ["multiples"], type: "vraifaux", affirmation: "Pour Lewis (« Many, but Almost One », 1993), deux candidats-nuages qui ne diffèrent que par une gouttelette sont identiques.", juste: false, pourquoi: "Ils restent deux objets, que l'extensionnalité distingue. Lewis dit qu'ils sont presque identiques, parce qu'ils se chevauchent presque entièrement, et propose de compter par presque-identité." },
    { id: "g04", niveau: 4, notions: ["gcq", "integral"], type: "qcm", question: "Selon l'organicisme de van Inwagen, lequel de ces cas donne un objet composé ?", options: [
      { t: "Les particules d'un chat vivant.", juste: true, pourquoi: "Leur activité constitue une vie : elles composent un organisme." },
      { t: "Deux briques de Lego clipsées.", pourquoi: "Aucune vie : pour van Inwagen, il n'y a même pas de briques, seulement des simples disposés en briques." },
      { t: "Ton nez et la tour Eiffel.", pourquoi: "Seul l'universalisme admet cet objet." },
      { t: "Un tas de sable.", pourquoi: "Aucune vie ne s'y déroule : il n'y a que des simples disposés en tas." },
    ] },
    { id: "m04", niveau: 4, notions: ["multiples", "nihilisme"], type: "qcm", question: "Quelle réponse au problème des multiples revient au nihilisme méréologique ?", options: [
      { t: "Celle d'Unger : aucun candidat n'est un nuage, et il n'y a, à proprement parler, ni nuages, ni pierres, ni personnes.", juste: true, pourquoi: "Faute de pouvoir élire un candidat, Unger les rejette tous." },
      { t: "Celle de Lewis : beaucoup de candidats, mais presque un.", pourquoi: "Lewis garde les candidats et change la manière de compter." },
      { t: "Celle de Geach : un seul chat, beaucoup de morceaux.", pourquoi: "Geach garde le chat et invoque l'identité relative." },
      { t: "L'universalisme : chaque candidat est un nuage.", pourquoi: "C'est l'autre branche du dilemme, celle des millions de nuages." },
    ] },
    { id: "m05", niveau: 4, notions: ["multiples", "fusion-def"], type: "nombre", question: "Dans le même nuage (un cœur et trois gouttelettes douteuses, huit candidats), combien de paires de candidats distincts se chevauchent ?", reponse: 28, pourquoi: "Tous les candidats contiennent le cœur : deux candidats quelconques ont donc une partie commune. Il y a 8 × 7 / 2 = 28 paires, qui se chevauchent toutes, alors qu'aucune n'est faite d'un même objet compté deux fois : c'est la situation que Lewis décrit par « beaucoup, mais presque un »." },
    { id: "f36", niveau: 5, notions: ["vague", "scq"], type: "vraifaux", affirmation: "Pour échapper à l'argument du flou, van Inwagen accepte que l'existence des organismes soit floue.", juste: true, pourquoi: "Il admet que « vie » est vague, donc que l'existence d'un organisme peut l'être : c'est le prix de la composition restreinte." },
  ],
};
