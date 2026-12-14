import type { Chapitre, StructureSaisie } from "../types";

/** « x chevauche y » en n'employant que P. */
const O = (x: string, y: string) => `∃w(P(w, ${x}) ∧ P(w, ${y}))`;
/** « x est une partie propre de y ». */
const Pp = (x: string, y: string) => `(P(${x}, ${y}) ∧ ¬P(${y}, ${x}))`;

/** Un bras : six morceaux, la partie étant la relation réflexive « est une partie de ». */
const bras: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5", "6"],
  constantes: { pouce: "1", index: "2", paume: "3", main: "4", bras: "5", coude: "6" },
  predicats: {
    P: [
      ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"],
      ["1", "4"], ["2", "4"], ["3", "4"],
      ["1", "5"], ["2", "5"], ["3", "5"], ["4", "5"], ["6", "5"],
    ],
  },
};

/** Cinq éléments : a et c sont disjoints, d et e les chevauchent par b (chevauchement non transitif). */
const chevauchements: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5"],
  constantes: { a: "1", b: "2", c: "3", d: "4", e: "5" },
  predicats: {
    P: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["1", "4"], ["2", "4"], ["2", "5"], ["3", "5"]],
  },
};

export const partie: Chapitre = {
  id: "partie",
  titre: "La relation de partie",
  resume:
    "D'où vient la méréologie, quelle différence elle fait avec la théorie des ensembles ; la relation de partie P, la partie propre, le chevauchement, la disjonction ; le choix de la primitive ; les premières propriétés de la partie chez Fakhr al-Dīn al-Rāzī.",
  notions: [
    { id: "lecture", nom: "Lire les formules : variables, noms, connecteurs, quantificateurs ; la structure comme petit monde" },
    { id: "vocab-relations", nom: "Réflexive, symétrique, antisymétrique, transitive : décrire une relation ; l'ordre partiel" },
    { id: "ambigu", nom: "Les sens du mot « partie » ; partie et appartenance" },
    { id: "histoire", nom: "Husserl, Leśniewski, Leonard et Goodman" },
    { id: "ensembles", nom: "Classe collective et classe distributive" },
    { id: "relation-p", nom: "La relation P (partie, au sens large)" },
    { id: "propre", nom: "La partie propre Pp" },
    { id: "chevauche", nom: "Le chevauchement O" },
    { id: "disjoint", nom: "La disjonction D" },
    { id: "proprietes", nom: "Propriétés formelles de Pp, O et D" },
    { id: "primitive", nom: "Le choix de la relation primitive" },
    { id: "razi", nom: "La relation partie-tout chez al-Rāzī" },
    {
      "id": "signes-partie",
      "nom": "P, Pp, ⊆, ⊂, ∈, ≤ : la partie et ses cousins graphiques"
    },
    { id: "aliquote", nom: "Élément et partie aliquote : deux autres sens du mot « partie »" },
    { id: "notations-simons", nom: "Les notations de Simons (<<, <, o, Ɩ, ι, σ, τ, π)" },
    { id: "razi-attribut", nom: "Rāzī : attributs et entités méréologiques, corrélatifs et opposés, les quatre cas, le vocabulaire arabe" },
    { id: "razi-immediat", nom: "Rāzī : partité et totalité sont des concepts immédiats (badīhī)" },
    { id: "razi-coextension", nom: "Rāzī : [1.1], [2.1], la coextension et l'objection du feu" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Le tout et ses parties",
      blocs: [
        {
          b: "p",
          t: "La **méréologie** (du grec *meros*, « partie ») est la théorie formelle de la relation entre une partie et son tout. Elle répond à des questions que tout le monde se pose sans le savoir : le pouce est une partie de la main, la main du bras ; donc le pouce est-il une partie du bras ? Un tout est-il autre chose que ses parties ? Existe-t-il un objet qui soit « la Tour Eiffel plus mon chat » ? Deux choses peuvent-elles avoir exactement les mêmes parties ? Existe-t-il des parties dernières, des atomes ?",
        },
        {
          b: "p",
          t: "Pour répondre avec précision, la méréologie écrit ses thèses avec quelques signes. Une seule relation y sert de point de départ, celle de partie, notée $P$ ; tout le reste se définit à partir d'elle. Tu n'as besoin d'aucune connaissance préalable : la section suivante donne la lecture à voix haute de chaque signe. (Pour qui connaît déjà la logique : c'est une **théorie du premier ordre** avec identité, dont $P$ est le seul symbole propre ; voir la logique des prédicats.) Les théories elles-mêmes (les axiomes) sont l'objet du chapitre suivant.",
        },
        {
          b: "h",
          t: "« Partie » est un mot ambigu",
        },
        {
          b: "p",
          t: "Le français appelle « partie » des choses très diverses. La méréologie en retient un noyau : ce qu'une chose a **en elle**, sans se soucier de la manière dont elle y est.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pièce détachable", t: "Le pouce dans la main, le piston dans le moteur. C'est le cas de référence : la partie est un objet à part entière." },
            { titre: "Portion", t: "Un morceau du gâteau, une région du pays : la partie n'est délimitée que par la coupe qu'on fait." },
            { titre: "Dimension ou moment", t: "La couleur ou la forme d'une chose, la phase d'un processus : on parle ici de « partie » faute de mieux ; Husserl les appelle des *moments*, et la plupart des méréologues ne les comptent pas." },
            { titre: "Membre d'un ensemble", t: "Aristote est « membre » de l'Académie, mais l'appartenance n'est pas la partie : voir l'encadré suivant." },
            { titre: "Élément (constituant)", t: "Ce qui, combiné à d'autres, forme un nouvel assemblage : l'atome d'hydrogène dans la molécule d'eau, la brique dans le mur. Ce sens-là est bien celui d'une partie. Il ne faut pas le confondre avec l'« élément d'un ensemble », qui est l'appartenance : la brique est une partie du mur, alors que Platon n'est qu'un élément de l'ensemble de ses disciples." },
            { titre: "Partie aliquote", t: "Un sens arithmétique, très ancien : une partie qui **mesure** le tout, c'est-à-dire qui y est contenue un nombre entier de fois. Pour un entier $n$, les parties aliquotes sont ses diviseurs strictement plus petits que $n$ : 1, 2 et 3 sont les parties aliquotes de 6, et leur somme est 6 (un nombre dit **parfait**). Le tiers d'un gâteau est aliquote de ce gâteau ; une part quelconque, coupée au hasard, ne l'est pas." },
          ],
        },
        {
          b: "ex",
          titre: "la goutte et l'océan",
          t: "Verse une goutte d'eau dans l'océan. Une thèse soutenue en métaphysique de la matière dit que l'eau de la goutte ne cesse pas d'exister : elle cesse seulement d'être *une goutte*, un individu délimité. Ce qui fait d'une portion d'eau tantôt une goutte, tantôt une partie de l'océan relève alors d'une individuation **circonstancielle** : les limites de la portion tiennent à la coupe qu'on fait, non à la matière elle-même. C'est exactement le cas de la « Portion » ci-dessus. La question de savoir si une partie persiste une fois détachée ou fondue reparaît avec l'essentialisme méréologique (voir le chapitre « Composition, coïncidence, et Rāzī »).",
        },
        {
          b: "piege",
          titre: "partie et appartenance",
          t: [
            "La partie est **transitive** : le pouce est une partie de la main, la main du bras, donc le pouce du bras. L'appartenance $∈$ ne l'est pas : Platon appartient à l'ensemble des disciples de Socrate, cet ensemble appartient à l'ensemble des écoles de pensée, mais Platon n'appartient pas à ce dernier. Et même si on l'appelle « membre », un philosophe n'est pas une *partie* de son école au sens du pouce.",
            "Autre différence : le singleton de $a$ est distinct de $a$ en théorie des ensembles, alors que, pour la méréologie, la seule chose faite d'un seul élément *est* cet élément.",
          ],
        },
      ],
    },
    {
      id: "lire",
      titre: "Lire les formules sans rien savoir de la logique",
      blocs: [
        {
          b: "p",
          t: "Une formule n'est qu'une phrase abrégée. Pour la lire, on remplace chaque signe par quelques mots, de gauche à droite, comme on déchiffre une abréviation. Ce module n'emploie qu'une poignée de signes : les voici, chacun avec sa lecture à voix haute.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Des lettres pour les choses", t: "Les lettres $x$, $y$, $z$, $u$, $v$, $w$ désignent des choses quelconques, comme « une chose », « une autre chose » dans une phrase ordinaire : ce sont des **variables**. Deux lettres différentes peuvent désigner la même chose. Les lettres $a$, $b$, $c$ et les mots comme $pouce$ ou $main$ sont des **noms** : chacun désigne une chose précise." },
            { titre: "P(x, y) : « x est une partie de y »", t: "C'est la seule relation de départ du module. L'ordre des lettres compte : $P(pouce, main)$ se lit « le pouce est une partie de la main », ce qui est vrai ; $P(main, pouce)$ se lit « la main est une partie du pouce », ce qui est faux." },
            { titre: "¬, ∧, ∨ : « non », « et », « ou »", t: "$¬φ$ se lit « il est faux que φ » ; $φ ∧ ψ$, « φ et ψ » ; $φ ∨ ψ$, « φ ou ψ », au sens large : au moins l'une des deux, peut-être les deux. Les lettres grecques φ et ψ tiennent la place de phrases quelconques." },
            { titre: "→ et ↔ : « si… alors », « si et seulement si »", t: "$φ → ψ$ se lit « si φ, alors ψ » : il est exclu que φ soit vraie et ψ fausse. $φ ↔ ψ$ se lit « φ si et seulement si ψ » : les deux sont vraies ensemble ou fausses ensemble." },
            { titre: "∀ et ∃ : « pour toute chose », « il existe »", t: "$∀x$ se lit « pour toute chose $x$ » ; $∃x$ se lit « il existe au moins une chose $x$ telle que ». Ce sont les **quantificateurs** : ils disent de combien de choses on parle, de toutes ou d'au moins une." },
            { titre: "= et ≠ : « est la même chose que »", t: "$x = y$ se lit « $x$ est la même chose que $y$ » ; $x ≠ y$, « $x$ est une autre chose que $y$ ». Les parenthèses, enfin, regroupent comme en calcul : ce qui est entre elles se lit d'un bloc." },
          ],
        },
        {
          b: "ex",
          titre: "lire une formule pas à pas",
          t: [
            "Prenons $∃z(P(z, x) ∧ P(z, y))$. On lit de gauche à droite : $∃z$, « il existe une chose $z$ telle que » ; puis, entre les parenthèses, $P(z, x)$, « $z$ est une partie de $x$ » ; $∧$, « et » ; $P(z, y)$, « $z$ est une partie de $y$ ».",
            "Bout à bout : « il existe une chose qui est à la fois une partie de $x$ et une partie de $y$ ». En bon français : **$x$ et $y$ ont une partie commune**. Cette formule définira plus bas le chevauchement.",
            "Autre exemple : $∀x P(x, x)$ se lit « pour toute chose $x$, $x$ est une partie de $x$ », c'est-à-dire « toute chose est une partie d'elle-même ».",
          ],
        },
        {
          b: "piege",
          titre: "« il existe » veut dire « au moins un »",
          t: "$∃z$ n'affirme pas qu'il y a **une seule** chose $z$ : il en faut au moins une, il peut y en avoir mille. De même, « ou » laisse ouverte la possibilité que les deux membres soient vrais. Enfin, une formule dont les lettres sont des variables ne parle d'aucune chose en particulier : $P(x, y)$ n'est ni vraie ni fausse tant qu'on n'a pas dit ce que désignent $x$ et $y$.",
        },
        {
          b: "def",
          titre: "structure (un petit monde)",
          t: [
            "Une **structure** (on dit aussi un **modèle**) est un petit monde imaginaire : une liste de choses et, pour la relation $P$, la liste des couples ($x$, $y$) tels que $x$ est une partie de $y$. Dans une structure, une phrase comme $P(pouce, main)$ ou $∀x P(x, x)$ est vraie ou fausse : on le vérifie en regardant la liste.",
            "Les dessins de ce module montrent de tels petits mondes : un point par chose, une flèche de $x$ vers $y$ quand $x$ est une partie de $y$. Les exercices « modèle » demandent si une formule est vraie dans une structure donnée ; les exercices « contre-modèle » demandent d'en construire une.",
          ],
        },
        {
          b: "rem",
          t: "Pourquoi tant de signes ? Parce que le français est ambigu (« partie » a plusieurs sens, on vient de le voir) et que les signes ne le sont pas. Une fois la phrase écrite en formule, on peut **vérifier** un raisonnement pas à pas, ou **calculer** si une phrase est vraie dans un petit monde. Pour aller plus loin, la logique « Logique des prédicats » présente ce langage en détail (chapitres « Le langage du premier ordre » et « Les quantificateurs »).",
        },
        {
          b: "retenir",
          t: [
            "Variables ($x$, $y$, $z$) : des choses quelconques ; noms ($a$, $pouce$) : des choses précises.",
            "$¬$ non, $∧$ et, $∨$ ou (au moins l'un des deux), $→$ si… alors, $↔$ si et seulement si, $∀x$ pour toute chose $x$, $∃x$ il existe au moins une chose $x$.",
            "$P(x, y)$ : « $x$ est une partie de $y$ » ; l'ordre des lettres compte.",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "Histoire de la méréologie",
      blocs: [
        {
          b: "p",
          t: "Le thème est aussi ancien que la philosophie. Platon traite des touts et des parties dans le *Parménide* (l'un et ses parties) et se demande dans le *Théétète* si un tout est identique à la totalité de ses parties ; Aristote distingue dans la *Métaphysique* (livre Δ) plusieurs sens de « partie » et de « tout ». Le Moyen Âge prolonge cette réflexion : le *De divisione* de Boèce, puis Abélard, Thomas d'Aquin, Duns Scot et Guillaume d'Ockham (voir l'étude de D. P. Henry, *Medieval Mereology*, 1991), et la tradition du kalām y revient sans cesse (voir plus bas). Chez les modernes, Leibniz et Kant s'y intéressent aussi, sans en tirer de théorie d'ensemble. La théorie formelle, elle, date de la fin du XIXᵉ et du XXᵉ siècle.",
        },
        {
          b: "histoire",
          titre: "Les étapes de la théorie",
          t: [
            "**Brentano et Husserl.** Franz Brentano est le premier à proposer une analyse systématique des touts et des parties, dans sa *Kategorienlehre* (publiée après sa mort, en 1933 ; traduction anglaise *The Theory of Categories*, 1981), mais sans la formaliser ni l'axiomatiser. Son élève Husserl en donne une théorie pure, systématique et semi-formalisée, mais ni symbolisée ni axiomatisée. Dans la troisième des *Recherches logiques* (1901 ; seconde édition en 1913), « Sur la doctrine des touts et des parties », il distingue les **morceaux** (*Stücke*), parties qui peuvent exister indépendamment du tout, et les **moments**, parties dépendantes (la couleur d'une surface ne se détache pas d'elle). Il énonce des lois sur la dépendance et la fondation : c'est une méréologie *a priori*, sans formalisme.",
            "**Stanisław Leśniewski** (1886-1939) publie en 1916 les *Fondements de la théorie générale des ensembles* (*Podstawy ogólnej teorii mnogości*), première théorie formelle de la partie. Il invente le nom *mereologia* en 1927 et l'enchâsse, avec la « Protothétique » et l'« Ontologie », dans un système de logique fondé sur ses propres règles. La primitive y a varié : la partie propre en 1916, puis l'« ingrédient » (la partie au sens large).",
            "**Alfred Tarski** (élève de Leśniewski) donne en 1929 une version géométrique (« Les fondements de la géométrie des solides ») et montre ensuite (1935, puis dans un appendice de 1937 au livre de J. H. Woodger) comment la méréologie extensionnelle correspond à une algèbre de Boole privée de son zéro : voir le chapitre « Sommes et fusions ».",
            "**Henry S. Leonard et Nelson Goodman** publient en 1940 « The Calculus of Individuals and Its Uses ». C'est la même théorie, mais écrite dans la logique ordinaire du premier ordre, sans l'appareil de Leśniewski, avec un but philosophique précis, le nominalisme : parler de touts sans parler de classes. Leur but n'est pas, comme celui de Leśniewski, d'éviter le paradoxe de Russell, mais de formaliser les rapports de la partie au tout dans un langage clair, pour éclairer des problèmes philosophiques. La théorie est comparable à l'algèbre de Boole des classes (le calcul de la réunion, de l'intersection et du complément), mais refuse de poser une classe nulle : elle garde les opérations booléennes sans élément « zéro » dont le produit avec $x$ serait nul. Goodman la reprend en 1951 dans *The Structure of Appearance*, sans aucune classe, ce qui répond pleinement à l'exigence nominaliste, avec le chevauchement comme primitive.",
            "**Trois formulations d'une même théorie.** La méréologie de Leśniewski ne s'appuie pas sur la logique usuelle du premier ordre. Sa **Protothétique** est un calcul des propositions étendu (on y quantifie sur les propositions et sur les fonctions propositionnelles) ; son **Ontologie** est un calcul des noms, qui tient la place du calcul des prédicats ; la méréologie est bâtie au-dessus des deux. Leonard et Goodman, puis Simons, reprennent la théorie dans la logique standard des prédicats du premier ordre. On dit les trois systèmes équivalents au sens où l'on peut traduire les théorèmes de l'un en théorèmes des autres ; ils ne sont pas rigoureusement identiques, car leurs primitives et leurs logiques diffèrent.",
            "**Peter Simons**, *Parts : A Study in Ontology* (1987), en donne l'exposé de référence, avec la hiérarchie des systèmes (M, MM, EM, GEM) étudiée au chapitre suivant. **Casati et Varzi**, *Parts and Places* (1999), relient la partie à l'espace ; **Varzi** a écrit l'article « Mereology » de la *Stanford Encyclopedia of Philosophy*, et **Cotnoir et Varzi** un manuel (*Mereology*, 2021).",
          ],
        },
        {
          b: "h",
          t: "La motivation de Leśniewski : classes collectives et classes distributives",
        },
        {
          b: "p",
          t: "Leśniewski est parti du paradoxe de Russell : l'« ensemble des ensembles qui ne s'appartiennent pas » est contradictoire (voir le chapitre « Les paradoxes des ensembles » de la logique « Paradoxes et vérité »). Il a diagnostiqué une confusion entre deux sens du mot « classe ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Classe distributive", t: "La *propriété* des animaux de la ferme : la classe des vaches **n'est pas** une vache, ni une partie d'une vache ; elle existe encore (vide) s'il n'y a plus de vaches. C'est la classe des mathématiciens et de Frege, celle de Russell." },
            { titre: "Classe collective (le « tout »)", t: "Le troupeau considéré comme **un grand objet concret**, fait de ses vaches, existe quand ses vaches existent, et il n'y a pas de troupeau vide. Une vache est *une partie* du troupeau, et le troupeau d'une seule vache est cette vache." },
          ],
        },
        {
          b: "p",
          t: "Voici pourquoi le paradoxe disparaît pour les classes collectives. Il reposait sur une classe qui ne s'appartient pas à elle-même (« la classe de toutes les classes qui ne s'appartiennent pas »). Chez Leśniewski, la relation de partie tient la place de l'appartenance, et elle est **réflexive** : un tout est toujours partie de lui-même. Le tout qu'on voudrait appeler « la classe collective des objets qui ne sont pas parties d'eux-mêmes » n'aurait donc aucun objet à rassembler, puisqu'il n'y a aucun objet de cette sorte ; or il n'y a pas de tout sans parties. Cet objet n'existe pas, et aucune contradiction ne s'ensuit.",
        },
        {
          b: "rem",
          titre: "les « monstres ontologiques »",
          t: "Du même coup, Leśniewski écarte deux « monstres » de la théorie des classes : la **classe vide** (un tout sans partie n'existe pas) et la **classe unitaire distincte de son élément** (un tout qui n'a qu'une seule partie est cette partie). L'innocence de la somme, dont on reparle plus loin (chapitre « Composition, coïncidence, et Rāzī », section « La composition comme identité »), repose sur le même refus : rassembler des parties ne crée pas un objet d'un autre genre qu'elles.",
        },
        {
          b: "rem",
          t: "La méréologie n'est pas pour autant une théorie des ensembles au rabais. Elle est plus faible sur certains points (on ne construit pas les nombres avec elle) et exprime d'autres choses (la composition des objets concrets).",
        },
      ],
    },
    {
      id: "relations",
      titre: "Partie, partie propre, chevauchement, disjonction",
      blocs: [
        {
          b: "p",
          t: "On adopte comme prédicat primitif $P(x, y)$, lu « $x$ est une partie de $y$ » (« $x$ est un ingrédient de $y$ » chez Leśniewski). Le sens est **large** : toute chose est une partie d'elle-même. Les autres notions s'en définissent, sans symbole nouveau : ce sont des abréviations de formules du premier ordre.",
        },
        {
          b: "p",
          t: "**De quoi parle-t-on ?** Dans le système S de Simons, on exclut les ensembles : les variables $x$, $y$, $z$ parcourent des **objets**, des particuliers concrets (ni des classes, ni des fonctions, ni des attributs). Les auteurs ne les nomment pas de la même façon : Leśniewski dit « ingrédients » ou « objets », Leonard et Goodman « individus » ; on dira ici « objets ». L'identité est un symbole logique, présupposé par la théorie, et non défini à partir de la relation de partie.",
        },
        {
          b: "def",
          titre: "partie propre, chevauchement, disjonction",
          t: [
            "**Partie propre** (notée $Pp$, le « PP » de la littérature) : $Pp(x, y)$ abrège $P(x, y) ∧ ¬P(y, x)$. « $x$ est une partie de $y$, mais $y$ n'est pas une partie de $x$ ». Pour une relation antisymétrique (chapitre suivant), cela revient à $P(x, y) ∧ x ≠ y$.",
            "**Chevauchement** : $O(x, y)$ abrège $∃z(P(z, x) ∧ P(z, y))$. « Il y a quelque chose qui est à la fois partie de $x$ et de $y$ ».",
            "**Disjonction** : $D(x, y)$ abrège $¬O(x, y)$. « $x$ et $y$ n'ont aucune partie commune » (la lettre $D$ vient de l'anglais *disjoint*, la lecture est celle de « discret » chez Leonard et Goodman).",
          ],
        },
        {
          "b": "h",
          "t": "P, Pp, ≤, <, ⊆, ⊂, ∈ : des signes voisins, des relations différentes"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "P : la partie (large), notée aussi ≤ ou ⊑",
              "t": "« x est une partie de y », avec x = y permis. On l'écrit parfois x ≤ y, comme l'ordre d'une algèbre de Boole, ou avec un signe d'ordre arrondi comme ⊏ ou ⊑ (le signe ⊏ de la carte de la logique) : même relation, autre graphie."
            },
            {
              "titre": "Pp : la partie propre, notée aussi PP ou <",
              "t": "« x est une partie de y, mais y n'est pas une partie de x ». C'est le **PP** de la littérature, le < de l'ordre strict. À ne pas confondre avec P : une chose est partie d'elle-même, jamais partie propre d'elle-même."
            },
            {
              "titre": "⊆ et ⊂ : l'inclusion d'ensembles",
              "t": "A ⊆ B : tout élément de A est dans B ; A ⊂ B (selon les auteurs : inclusion stricte, ou simple synonyme de ⊆) : A ⊆ B et A ≠ B. Elles ressemblent à P et à Pp : même réflexivité (⊆), même transitivité, même antisymétrie. Mais elles relient des **ensembles**, qui sont des objets d'un autre genre que leurs éléments : {a} ⊆ {a, b}, a ∈ {a, b}, et a ≠ {a}."
            },
            {
              "titre": "O : le chevauchement, que certains textes dessinent ∘",
              "t": "O(x, y) : x et y ont une partie commune ; D(x, y), la disjonction, en est la négation. Dans certains textes, un petit rond (∘ ou ○) tient la place de la lettre O. Ce rond n'a rien à voir avec le ∘ de la fusion en logique de la pertinence (un connecteur entre formules) ni avec le ∘ de la consistance en logique paraconsistante (un opérateur d'une formule) : ici, c'est une relation entre objets."
            },
            {
              "titre": "∈ : l'appartenance",
              "t": "a ∈ A : a est un élément de A. Elle n'est pas transitive, à la différence de la partie (voir l'encadré « partie et appartenance », plus haut)."
            },
            {
              "titre": "Où l'erreur se cache",
              "t": "Lire la partie comme l'appartenance, c'est la confusion que Leśniewski dénonce (voir « classes collectives et classes distributives », dans l'histoire de la méréologie)."
            }
          ]
        },
        {
          b: "structure",
          titre: "Un bras",
          structure: bras,
          legende: "Le pouce, l'index et la paume sont des parties de la main ; la main et le coude sont des parties du bras. Chaque élément est partie de lui-même (les boucles). Le dessin donne les couples de $P$.",
        },
        {
          b: "evaluateur-po",
          structure: bras,
          formules: [
            "P(pouce, bras)",
            "P(bras, pouce)",
            "P(pouce, main) ∧ ¬P(main, pouce)",
            "P(pouce, pouce) ∧ ¬P(pouce, pouce)",
            "∃z(P(z, pouce) ∧ P(z, index))",
            "∃z(P(z, main) ∧ P(z, coude))",
            "∃z(P(z, main) ∧ P(z, bras))",
            "∀x P(x, bras)",
          ],
          legende: "On lit successivement : le pouce est une partie du bras (vrai) ; le bras n'est pas une partie du pouce (faux) ; le pouce est une partie propre de la main (vrai) ; aucune chose n'est une partie propre d'elle-même (faux) ; le pouce et l'index n'ont rien en commun, ni la main et le coude (les deux chevauchements sont faux) ; la main et le bras se chevauchent (vrai) ; tout est partie du bras (vrai).",
        },
        {
          b: "ex",
          titre: "vérifier un chevauchement pas à pas",
          t: [
            "La main et le bras se chevauchent-ils ? On cherche dans la liste une chose qui soit à la fois une partie de la main et une partie du bras. Le pouce convient : $P(pouce, main)$ et $P(pouce, bras)$ figurent dans la liste. Un seul témoin suffit : $O(main, bras)$ est vraie.",
            "La main et le coude ? On essaie chaque chose. Les parties de la main sont le pouce, l'index, la paume et la main elle-même ; la seule partie du coude est le coude. Aucune chose n'est dans les deux listes : pas de témoin, donc $O(main, coude)$ est fausse, et la main et le coude sont disjoints, $D(main, coude)$.",
          ],
        },
        {
          b: "formule",
          f: "∃z(P(z, x) ∧ P(z, y))",
          legende: "$O(x, y)$ : le chevauchement. C'est la disjonction qui est la plus simple à voir à l'œil nu (« rien en commun »).",
        },
        {
          b: "ex",
          titre: "des exemples vivants",
          t: "La France et l'Europe chevauchent la Normandie (qui est une partie des deux) ; la Normandie est une partie propre de la France. La France et le Brésil sont disjoints. Un chat et le tapis où il dort sont disjoints (le chat est *sur* le tapis, non *dans* lui). Mais la page 12 et le chapitre 2 du livre chevauchent si le chapitre commence à la page 12. Une région et un pays se chevauchent et la région peut être en plus une partie propre du pays : la région Provence-Alpes-Côte d'Azur et la France partagent le département du Var (la région chevauche la France et en est une partie propre ; comme toute chose, elle est aussi partie d'elle-même). Un cas discuté : quand une cellule-œuf se divise, les deux cellules filles restent accolées. Si l'on tient leur surface de contact pour une frontière commune, partie de l'une et de l'autre, elles se chevauchent par elle ; si chacune a sa propre limite (en biologie, chaque cellule a sa propre membrane), elles se touchent sans se chevaucher. Tout dépend du statut des frontières (voir l'encadré suivant).",
        },
        {
          b: "piege",
          titre: "chevaucher n'est pas toucher",
          t: "La méréologie pure ne connaît pas le contact. Deux pays qui ont une frontière commune ne chevauchent que si l'on compte la frontière comme une partie des deux, ce qui est un choix contesté (Brentano, Casati et Varzi : voir « Atomes et divisibilité sans fin », la méréotopologie). Dans le dessin ci-dessus, $O$ se lit seulement dans $P$.",
        },
        {
          b: "h",
          t: "Autres notations, celles de Simons",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les relations", t: "Dans *Parts* (1987), la partie propre s'écrit *x << y*, la partie *x < y*, le chevauchement *x o y* (un petit o) et la disjonction *x Ɩ y* (aujourd'hui plutôt *x ⊥ y*). Elles valent respectivement $Pp(x, y)$, $P(x, y)$, $O(x, y)$ et $D(x, y)$." },
            { titre: "Les opérations", t: "Produit *x·y*, somme *x + y*, différence *x – y*, univers *U*, complément *x̄* (égal à *U – x*), atome *At x*. Le sens de ces opérations est donné au chapitre « Sommes et fusions »." },
            { titre: "Les opérateurs sur une condition F", t: "*z τx[Fx]* : « $z$ est une limite supérieure des $F$ » ; *σ'x[Fx]* : la limite supérieure moindre des $F$ ; *σx[Fx]* : la somme des $F$ ; *πx[Fx]* : leur produit. Enfin la relation « $x$ et $y$ sont reliés par une chaîne de chevauchements » se note avec un petit o suivi d'une étoile (voir « Les systèmes méréologiques »)." },
            { titre: "La logique employée", t: "Simons écrit ⊃, ≡ et ~ là où le site écrit $→$, $↔$ et $¬$. *E!t* se lit « $t$ existe et est unique » et équivaut à *∃!z(z = t)*. Le descripteur défini *(ιz)φ* se lit « l'unique $z$ tel que $φ$ » (voir le chapitre « L'identité et le dénombrement » de la logique des prédicats). *(∀xy)* abrège *∀x ∀y*. Ses axiomes sont numérotés SA1 à SA24, ses définitions SD1 à SD14." },
          ],
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Premières propriétés",
      blocs: [
        {
          b: "p",
          t: "Quelles propriétés de $P$ faut-il imposer ? On discute les axiomes au chapitre suivant ; ici, on retient ce qui suit **de la seule** hypothèse que $P$ est un ordre partiel (réflexif, antisymétrique, transitif) pour les relations dérivées. Ces mots décrivent la manière dont une relation se comporte ; chacun se comprend sur un exemple de la vie courante (la logique des prédicats les étudie en détail, chapitre « Les propriétés des relations »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réflexive", t: "Toute chose est en relation avec elle-même : « avoir le même âge que », ou « être une partie de » au sens large, $∀x P(x, x)$." },
            { titre: "Irréflexive", t: "Aucune chose n'est en relation avec elle-même : « être plus âgé que », « être une partie propre de »." },
            { titre: "Symétrique", t: "Si $x$ est en relation avec $y$, alors $y$ l'est avec $x$ : « être voisin de », « chevaucher »." },
            { titre: "Asymétrique", t: "Jamais dans les deux sens : si Ali est le père de Karim, Karim n'est pas le père d'Ali. « Être une partie propre de » est asymétrique." },
            { titre: "Antisymétrique", t: "Dans les deux sens seulement entre une chose et elle-même : si $x$ est une partie de $y$ et $y$ une partie de $x$, alors $x = y$. « Être inférieur ou égal à », entre nombres, est aussi antisymétrique." },
            { titre: "Transitive", t: "Si $x$ est en relation avec $y$, et $y$ avec $z$, alors $x$ l'est avec $z$ : « être plus âgé que », « être une partie de » (le pouce, la main, le bras). Contre-exemple : « être ami de »." },
          ],
        },
        {
          b: "def",
          titre: "ordre partiel",
          t: "Une relation **réflexive**, **antisymétrique** et **transitive** est un **ordre partiel**. « Ordre », parce qu'elle range les choses de la plus petite à la plus grande ; « partiel », parce que deux choses peuvent n'être comparables dans aucun sens : le pouce n'est pas une partie de l'index, ni l'index du pouce. « Être inférieur ou égal à », entre nombres, est au contraire un ordre **total** : deux nombres sont toujours comparables.",
        },
        {
          b: "piege",
          titre: "antisymétrique ne veut pas dire « pas symétrique »",
          t: "« Aimer » n'est ni symétrique (on peut aimer sans être aimé) ni antisymétrique (deux personnes distinctes peuvent s'aimer l'une l'autre). À l'inverse, l'identité $=$ est à la fois symétrique et antisymétrique. L'antisymétrie interdit seulement l'aller-retour entre deux choses **distinctes**.",
        },
        {
          b: "thm",
          nom: "Les relations dérivées d'un ordre partiel",
          t: [
            "Si $P$ est réflexive, antisymétrique et transitive, alors : (1) $Pp$ est **irréflexive** ($¬Pp(x, x)$), **asymétrique** ($Pp(x, y) → ¬Pp(y, x)$) et **transitive** ; (2) $O$ est **réflexive** et **symétrique**, mais en général **non transitive** ; (3) $D$ est **irréflexive** et **symétrique**, et $D(x, y)$ équivaut à $¬O(x, y)$ ; (4) $P(x, y)$ entraîne $O(x, y)$, et $P(x, y) → (O(x, z) → O(y, z))$.",
          ],
          preuve: [
            "(1) $Pp(x, x)$ serait $P(x, x) ∧ ¬P(x, x)$ : absurde. L'asymétrie : si $P(x, y) ∧ ¬P(y, x)$ et $P(y, x) ∧ ¬P(x, y)$, on a une contradiction sur $P(y, x)$. Transitivité : $Pp(x, y)$ et $Pp(y, z)$ donnent $P(x, z)$ par transitivité de $P$ ; si on avait $P(z, x)$, on aurait $P(z, y)$ par transitivité (car $P(x, y)$), ce qui contredit $¬P(z, y)$, une des deux composantes de $Pp(y, z)$. L'antisymétrie n'intervient donc pas : la transitivité de $Pp$ ne demande que celle de $P$.",
            "(2) Pour la réflexivité, prendre $z = x$ (réflexivité de $P$). Pour la symétrie, la formule est symétrique en $x$ et $y$. Pour la non-transitivité, voir le contre-modèle dessiné ci-dessous. (3) est la définition. (4) Si $P(x, y)$, le témoin de $O(x, y)$ est $x$ lui-même ; si $z'$ est partie de $x$ et de $z$, alors par transitivité $z'$ est partie de $y$ et de $z$.",
          ],
        },
        {
          b: "structure",
          titre: "Le chevauchement n'est pas transitif",
          structure: chevauchements,
          legende: "$a$ est partie de $d$, $b$ est partie de $d$ et de $e$, $c$ est partie de $e$. Alors $d$ chevauche $e$ (par $b$), mais $a$ et $c$ sont disjoints : $O(a, d)$, $O(d, e)$, $O(e, c)$ sont vraies, pas $O(a, c)$.",
        },
        {
          b: "evaluateur-po",
          structure: chevauchements,
          formules: [
            "∃z(P(z, a) ∧ P(z, d))",
            "∃z(P(z, d) ∧ P(z, e))",
            "∃z(P(z, a) ∧ P(z, e))",
            "∃z(P(z, a) ∧ P(z, c))",
            "∀x∀y(P(x, y) → ∃z(P(z, x) ∧ P(z, y)))",
          ],
        },
        {
          b: "retenir",
          t: [
            "$P$ : partie (large) ; $Pp$ : partie propre ; $O$ : chevauchement ; $D$ : disjonction. Une seule relation primitive suffit.",
            "$Pp$ est un ordre strict ; $O$ est réflexive et symétrique mais pas transitive ; $D$ est symétrique et irréflexive.",
            "Une partie impropre est le tout lui-même ; il n'y a pas de singleton distinct de son élément.",
          ],
        },
      ],
    },
    {
      id: "primitive",
      titre: "Quelle relation prendre comme primitive ?",
      blocs: [
        {
          b: "p",
          t: "Une notion **primitive** est une notion qu'on ne définit pas : on la prend comme point de départ et l'on définit les autres à partir d'elle, comme le point et la droite en géométrie. Ce chapitre a pris $P$ ; ce n'est pas le seul choix. Aucune des quatre relations n'est plus fondamentale que les autres : sous des axiomes convenables, chacune définit les trois autres. La littérature en retient quatre points de départ.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Partie propre $Pp$ (Leśniewski 1916, Simons)", t: "On pose que $Pp$ est un ordre strict, puis $P(x, y) := Pp(x, y) ∨ x = y$." },
            { titre: "Partie $P$ (Leśniewski plus tard, Eberle, Varzi)", t: "On pose que $P$ est un ordre partiel, puis $Pp(x, y) := P(x, y) ∧ ¬P(y, x)$ (ou, ce qui revient au même pour un ordre partiel, $P(x, y) ∧ x ≠ y$)." },
            { titre: "Disjonction (Leonard et Goodman 1940)", t: "Le primitif est « $x$ est discret de $y$ » ; $P(x, y)$ se définit par « tout ce qui est discret de $y$ est discret de $x$ »." },
            { titre: "Chevauchement (Goodman 1951)", t: "La même chose avec $O$ : $P(x, y)$ vaut « tout ce qui chevauche $x$ chevauche $y$ »." },
          ],
        },
        {
          b: "thm",
          nom: "Définir la partie par le chevauchement",
          t: "Dans toute structure où $P$ est un ordre partiel qui vérifie en plus la supplémentation forte (chapitre suivant), $P(x, y)$ équivaut à $∀z(O(z, x) → O(z, y))$.",
          preuve: "Le sens direct vaut dans tout ordre partiel (point (4) du théorème précédent). Réciproquement, si $¬P(x, y)$, la supplémentation forte fournit une partie $z$ de $x$ disjointe de $y$ ; alors $O(z, x)$ mais $¬O(z, y)$.",
        },
        {
          b: "rem",
          t: "Sans la supplémentation forte, l'équivalence peut échouer : dans un modèle à deux éléments $a, b$ où $a$ est la seule partie propre de $b$, tout ce qui chevauche $b$ chevauche $a$ (puisque $a$ est la seule chose qu'ils peuvent partager) bien que $b$ ne soit pas une partie de $a$. Le choix de la primitive n'est donc innocent que dans une théorie assez forte.",
        },
        {
          b: "piege",
          titre: "écrire $Pp$ comme $P ∧ x ≠ y$",
          t: "Pour $P$ antisymétrique les deux écritures de $Pp$ sont équivalentes. Sans l'antisymétrie, elles ne le sont pas : avec $a ≠ b$ et $P(a, b) ∧ P(b, a)$, la seconde dit que $a$ est une partie propre de $b$ et $b$ de $a$, ce qui contredit l'asymétrie. La définition $P ∧ ¬P(y, x)$ est celle qui donne toujours un ordre strict.",
        },
      ],
    },
    {
      id: "razi",
      titre: "La relation partie-tout chez Fakhr al-Dīn al-Rāzī",
      blocs: [
        {
          b: "p",
          t: "Le théologien et philosophe Fakhr al-Dīn al-Rāzī (vers 1149-1210), dans le *Mulakhkhaṣ* et les *Maṭālib al-ʿāliya*, traite longuement des parties et des touts. Francesco Omar Zamboni (« Falling to Pieces », *Nazariyat* 11/2, 2025) en a reconstruit la méréologie. Elle n'est **pas** axiomatisée : elle ne contient ni formules, ni réflexivité, ni supplémentation, ni extensionnalité. On ne lui attribue ici que ce que l'étude établit, en la comparant avec le vocabulaire moderne.",
        },
        {
          b: "h",
          t: "Deux niveaux : les attributs et les entités",
        },
        {
          b: "def",
          titre: "attributs et entités méréologiques",
          t: [
            "La méréologie étudie les concepts de totalité et de partité, les entités qui les portent (touts, parties) et leurs propriétés. Il faut donc distinguer deux niveaux. Les **attributs méréologiques** sont la partité (être une partie) et la totalité (être un tout) : ce sont des attributs *relationnels*, car on est partie de quelque chose et tout de quelque chose, comme on est parent de quelqu'un. Les **entités méréologiques** sont les choses qui portent ces attributs : telle planche, telle chaise. La planche n'est pas la partité ; la chaise n'est pas la totalité.",
            "Cette distinction, qui reste implicite chez Rāzī, évite plus bas une fausse contradiction.",
          ],
        },
        {
          b: "p",
          t: "Pour Rāzī, la **partité** (*juzʾiyya*) et la **totalité** (*kulliyya*) sont des attributs **corrélatifs** (*muḍāfān*), comme parent et enfant : l'un ne se conçoit pas sans l'autre. Ils sont aussi rangés parmi les **opposés** (*muqābilān*) : sous un même rapport, une chose ne peut pas être à la fois tout et partie du même terme. Mais un même objet peut être le tout d'une chose et la partie d'une autre, puisque le terme mis en relation change.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(i) Tout, sans être partie", t: "Une chaise entière, qui n'entre dans la composition de rien : elle a des parties, mais n'est partie de rien." },
            { titre: "(ii) Partie, sans être tout", t: "Un atome méréologique : il est partie de quelque chose, mais n'a pas de parties." },
            { titre: "(iii) Ni l'un ni l'autre", t: "Une chose simple et isolée : sans parties, et ne faisant partie d'aucun tout." },
            { titre: "(iv) Tout d'un côté, partie de l'autre", t: "Le mur : tout par rapport à ses briques, partie par rapport à la maison. Aucune contradiction, car le terme mis en relation n'est pas le même." },
          ],
        },
        {
          b: "def",
          titre: "concept immédiat, concept médiat",
          t: [
            "Un concept est **immédiat** (*badīhī*, *ḍarūrī*, *awwalī*) quand il n'existe aucun ensemble d'autres concepts, mieux connus, dont la combinaison permette de le former ; il est **médiat** (*iktisābī*, *naẓarī*) quand une définition ou une description le construit à partir d'autres concepts (voir les chapitres « Concept et jugement » et « La définition » de la logique arabe classique (manṭiq)).",
            "Dire que la partité et la totalité sont immédiates, c'est dire qu'on ne peut pas les définir réellement : tout ce qu'on en propose n'est qu'un équivalent verbal, une définition nominale. Et, comme elles sont corrélatives, elles ont forcément le même statut : si l'une est immédiate, l'autre l'est aussi. Qui sait ce qu'est un parent sait ce qu'est un enfant, et réciproquement.",
          ],
        },
        {
          b: "p",
          t: "**Pourquoi la partité et la totalité sont immédiates.** Rāzī a trois raisons :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "D'après l'étude de Zamboni, il soutient que **tous** les concepts sont immédiats : sa position est ici radicale, et la partité et la totalité n'en sont qu'un cas.",
            "Il a un argument propre. Prémisse 1 : des propositions comme « le tout est distinct de la partie » ou « le tout est plus grand que la partie » sont connues immédiatement. Prémisse 2 : un concept qui figure dans une proposition immédiate est immédiat (un principe que Rāzī emploie souvent). Conclusion : la totalité et la partité sont des concepts immédiats.",
            "Il ne donne jamais de définition ni de description réelle de ces notions, contrairement à un prédécesseur, Yaḥyā ibn ʿAdī (voir le dernier chapitre), qui en propose : il n'en offre que des variantes lexicales (voir l'encadré de vocabulaire ci-dessous).",
          ],
        },
        {
          b: "ex",
          titre: "deux propositions connues sans preuve",
          t: "Rāzī tient pour immédiates : « le tout est distinct de la partie » et « le tout est plus grand que la partie ». La seconde est l'axiome d'Euclide. Remarque : elle devient fausse, au sens de la taille, pour les ensembles infinis (Dedekind : l'ensemble des nombres pairs est une partie propre de l'ensemble des entiers, et pourtant il y en a « autant ») ; elle ne vaut pas non plus pour une partie impropre, puisque le tout n'est pas plus grand que lui-même. Elle suppose donc une partie propre et des grandeurs finies, ce qui rejoint l'exclusion rāzienne de l'infini numérique (voir « Atomes et divisibilité sans fin »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "juzʾ (partie)", t: "On le glose par « ce dont une autre chose est composée » (*mā yatarakkab ʿanhu ghayruh*) ou par *muqawwim*, « constituant »." },
            { titre: "kull (tout)", t: "On le glose par *murakkab* ou *mutarakkib* (« composé »), *mutaqawwim* (« constitué ») et *majmūʿ* (« somme »)." },
            { titre: "Des définitions nominales", t: "Ces formules ne font qu'expliciter un corrélat par l'autre (une partie est ce qui compose un tout) : elles n'apprennent rien. Mais l'identification du tout à la somme (*majmūʿ*), dès le vocabulaire, annonce le réductionnisme étudié au dernier chapitre." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "[1] Antériorité conceptuelle", t: "On ne connaît le tout que si l'on connaît chacune de ses parties : condition nécessaire, jamais suffisante. Cette priorité est **distributive** (chaque partie est antérieure au tout), non collective (voir « Composition, coïncidence, et Rāzī »)." },
            { titre: "[1.1] Auto-évidence attributive (*bayān al-thubūt*)", t: "Il suffit de concevoir la partie et le tout pour savoir aussitôt, sans moyen terme, que la première appartient au second. C'est la contrepartie, du côté de la connaissance, de la priorité conceptuelle [1]." },
            { titre: "[2] Antériorité existentielle", t: "L'existence de la partie est nécessaire à celle du tout, non l'inverse. Le composé disparaît dès qu'une de ses parties disparaît. Là aussi, la priorité est distributive." },
            { titre: "[2.1] Suffisance causale (*istighnāʾ ʿani l-sabab al-jadīd*)", t: "Ce qui produit le tout produit aussi sa partie : il n'est besoin d'aucune cause nouvelle. Les causes du tout comprennent celles de la partie ; l'inverse est faux (la partie peut avoir des causes qui ne produisent pas le tout). Celui qui fabrique la chaise fabrique ses pieds du même coup, mais le menuisier qui ne fait qu'un pied ne fait pas la chaise. [1.1] est à [1] ce que [2.1] est à [2] : le versant causal du versant de connaissance." },
            { titre: "[3] Une partie n'est pas un attribut", t: "Un attribut inhère dans un sujet, donc lui est postérieur ; une partie lui est antérieure." },
            { titre: "[4] Pas de partie négative", t: "Aucune « partie » comme « aveugle » ou « non-cheval » dans un tout réellement existant (permis dans un tout fabriqué par l'esprit)." },
            { titre: "[5] Transfert contingent des prédicats", t: "Ce qui est vrai de chaque partie peut ou non l'être du tout : un corps dont toutes les parties sont noires est noir ; mais chaque instant a commencé, et le temps entier n'a pas pour autant commencé." },
          ],
        },
        {
          b: "def",
          titre: "attribut, au sens de Rāzī",
          t: "Un **attribut**, au sens de Rāzī, est tout ce qui est en relation d'**inhérence** (*ḥulūl*) avec une chose : un accident, mais aussi une partie formelle, la forme. La propriété [3] devient alors frappante : une forme est une partie, donc antérieure au tout, mais, si elle inhère dans la matière, elle est postérieure à celle-ci. Il n'y a pas de contradiction (lecture de l'interprète) : la forme suit la matière où elle inhère et précède le tout qu'elle contribue à former ; [3] interdit seulement de prendre une partie pour un attribut du **tout**.",
        },
        {
          b: "rem",
          titre: "deux difficultés que Rāzī voit lui-même",
          t: "D'après l'étude de Zamboni, Rāzī se fait une objection : ce qui inhère dans un sujet pourrait en être la cause, et alors ne pas lui être postérieur ; et il reconnaît une conséquence gênante de [3] : si une partie n'est jamais un attribut, une phrase comme « l'homme est rationnel », où la rationalité serait une partie de l'humanité, perd son fondement. Les deux sont discutées au chapitre « Composition, coïncidence, et Rāzī ».",
        },
        {
          b: "thm",
          nom: "Les deux priorités sont coextensives à la partité",
          t: [
            "Pour Rāzī, être antérieur à quelque chose à la fois en connaissance [1] et en existence [2], c'est exactement être une partie de cette chose. Avec $C(x, y)$ pour « $x$ est antérieur à $y$ en connaissance » et $E(x, y)$ pour « $x$ est antérieur à $y$ en existence » : $Pp(x, y)$ si et seulement si $C(x, y) ∧ E(x, y)$. On dit que [1] et [2], pris ensemble, sont **coextensives** à la partité : c'est un *propre* de la partie (au sens du manṭiq : voir le chapitre « Les cinq universaux » de la logique arabe classique).",
            "Il n'en va pas de même de [1.1] et de [2.1] : un implicat nécessaire d'une quiddité (la risibilité de l'homme) les possède aussi, sans être une partie. Attention : la coextension est une équivalence, non une définition ; la partie reste immédiate et indéfinissable.",
          ],
        },
        {
          b: "p",
          t: "**L'objection du feu et de la chaleur.** Le feu semble antérieur à la chaleur en connaissance (qui connaît le feu sait qu'il chauffe) et en existence (si le feu existe, il chauffe) : la double antériorité s'appliquerait donc à autre chose que des parties, et la coextension tomberait. Rāzī répond de deux manières.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La priorité d'une cause efficiente est celle d'une condition **suffisante** : si la cause est là, l'effet est là, mais l'effet peut exister sans cette cause (une même chaleur peut venir du feu ou d'un frottement). La priorité de la partie est celle d'une condition **nécessaire** : sans la partie, pas de tout. Ce sont deux sens différents d'« antérieur » (voir « nécessaire et suffisant » dans le chapitre « Traduire le français en formules » de la logique propositionnelle).",
            "Même si l'on confondait les deux, la double antériorité resterait propre aux parties : Rāzī rejette le principe de la falsafa selon lequel connaître une cause fait connaître son effet, donc le feu n'est pas antérieur à la chaleur *en connaissance*.",
          ],
        },
        {
          b: "p",
          t: "**Deux difficultés apparentes.** *Première difficulté.* Partité et totalité sont épistémiquement équivalentes (on ne conçoit pas l'une sans l'autre), alors que la partie est antérieure au tout en connaissance : contradiction ? Non. Les *attributs* sont corrélatifs, donc équivalents. Les *entités* (le morceau de bois, la chaise) ne le sont pas : on connaît le morceau sans connaître la chaise. La priorité [1] porte sur les entités, l'équivalence sur les attributs. Je connais ce morceau de bois sans savoir qu'il est une partie de chaise, donc sans concevoir son attribut de partité.",
        },
        {
          b: "p",
          t: "*Seconde difficulté.* Si le concept du tout dépend de celui de ses parties, comment serait-il immédiat ? Parce que « immédiat » signifie qu'aucune combinaison de concepts ne **suffit** à produire la connaissance du concept (pas de définition réelle), alors que connaître la partie n'est qu'une condition **nécessaire** de la connaissance du tout. Les deux thèses sont compatibles ; Rāzī admet d'ailleurs que le concept d'une relation dépend de celui de ses termes.",
        },
        {
          b: "p",
          t: "Deux autres propriétés concernent l'infini (aucune complexité infinie, aucun nombre infini de parties) : elles se discutent au chapitre « Atomes et divisibilité sans fin ». Le reste de la méréologie de Rāzī (l'inhérence, le tout comme somme, l'antinomie des accidents multi-localisés) est au dernier chapitre.",
        },
        {
          b: "rem",
          titre: "ce que cela dit de la partie moderne",
          t: [
            "Les « parties » de Rāzī sont des parties **propres** : la priorité stricte ne peut pas être réflexive (une chose ne serait pas antérieure à elle-même). On rapproche donc sa relation de $Pp$, non de $P$. Le principe selon lequel rien n'est antérieur à soi correspond à l'**irréflexivité** de $Pp$, et la monodirectionnalité de la dépendance à son **asymétrie** : c'est une comparaison de l'interprète, non une thèse de Rāzī.",
            "La propriété [5] fait penser aux sophismes de composition et de division (rapprochement de l'interprète) : elle dit que le passage d'un prédicat des parties au tout est tantôt valide, tantôt non, selon le prédicat. Elle ne concerne pas la transitivité de $P$, qui porte sur la relation de partie elle-même et non sur les prédicats.",
          ],
        },
      ],
    },
    {
      id: "lectures",
      titre: "Pour aller plus loin",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Textes fondateurs", t: "S. Leśniewski, *Sur les fondements de la mathématique* (traduction de G. Kalinowski, 1989 ; sa théorie générale des ensembles de 1916 est le premier exposé formel). H. S. Leonard et N. Goodman, « The Calculus of Individuals and Its Uses » (1940). N. Goodman, *The Structure of Appearance* (1951). B. Sobociński, « Atomistic Mereology » (1971). P. Simons, *Parts : A Study in Ontology* (1987)." },
            { titre: "Introductions à Leśniewski", t: "D. Miéville, *Introduction à l'œuvre de S. Leśniewski* (2001, 2004) ; N. Gessler, *Introduction à l'ontologie de Leśniewski* (2005)." },
            { titre: "Autour du tout et des parties", t: "B. Smith (dir.), *Parts and Moments* (1982) ; K. Fine, « Compounds and Aggregates » (1994) ; D. Lewis, *Parts of Classes* (1991) ; P. van Inwagen, *Material Beings* (1990) ; R. Casati et A. Varzi, *Parts and Places* (1999)." },
            { titre: "Le tout et les parties en terre d'islam", t: "F. O. Zamboni, « Falling to Pieces : Fakhr al-Dīn al-Rāzī's Mereology and the Dilemma of Multi-Located Accidents » (*Nazariyat*, 11/2, 2025) ; B. Ibrahim, « Beyond Atoms and Accidents » (*Oriens*, 48, 2020), sur la nouvelle ontologie du kalām après Rāzī ; A. Shihadeh, « Mereology in Kalām : A New Reading of the Proof from Accidents for Creation » (*Oriens*, 48, 2020)." },
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "l01", niveau: 1, notions: ["lecture"], type: "qcm", question: "Comment se lit $∃z(P(z, a) ∧ P(z, b))$ ?", options: [
      { t: "Il existe une chose qui est à la fois une partie de $a$ et une partie de $b$ : $a$ et $b$ ont une partie commune.", juste: true, pourquoi: "$∃z$ se lit « il existe une chose $z$ telle que », puis vient « $z$ est une partie de $a$ et $z$ est une partie de $b$ »." },
      { t: "Toute partie de $a$ est une partie de $b$.", pourquoi: "Ce serait $∀z(P(z, a) → P(z, b))$ : « pour toute chose » et « si… alors », non « il existe » et « et »." },
      { t: "$a$ est une partie de $b$.", pourquoi: "Ce serait $P(a, b)$ ; la formule parle d'une troisième chose, $z$, commune aux deux." },
      { t: "$a$ et $b$ n'ont aucune partie commune.", pourquoi: "C'est la négation de la formule : $¬∃z(P(z, a) ∧ P(z, b))$." },
    ] },
    { id: "l02", niveau: 1, notions: ["lecture"], type: "formaliser", phrase: "Le pouce est une partie de la main, et la main est une partie du bras.", dictionnaire: { P: "x est une partie de y", pouce: "le pouce", main: "la main", bras: "le bras" }, attendue: "P(pouce, main) ∧ P(main, bras)" },
    { id: "l03", niveau: 1, notions: ["lecture"], type: "vraifaux", affirmation: "$P(pouce, main)$ et $P(main, pouce)$ disent la même chose.", juste: false, pourquoi: "L'ordre des lettres compte : la première dit que le pouce est une partie de la main (vrai), la seconde que la main est une partie du pouce (faux)." },
    { id: "r01", niveau: 1, notions: ["vocab-relations"], type: "qcm", question: "La relation « être voisin de », entre deux maisons, est…", options: [
      { t: "symétrique", juste: true, pourquoi: "Si la maison A est voisine de la maison B, B est voisine de A." },
      { t: "transitive", pourquoi: "A voisine de B et B voisine de C n'entraînent pas que A soit voisine de C : C peut être deux maisons plus loin." },
      { t: "réflexive", pourquoi: "Une maison n'est pas sa propre voisine." },
      { t: "asymétrique", pourquoi: "C'est l'inverse : elle vaut toujours dans les deux sens." },
    ] },
    { id: "p01", niveau: 1, notions: ["ambigu"], type: "vraifaux", affirmation: "La relation « est une partie de » est transitive, alors que l'appartenance ne l'est pas.", juste: true, pourquoi: "Le pouce est partie de la main, la main du bras, donc le pouce du bras. En revanche $a ∈ b$ et $b ∈ c$ n'entraînent pas $a ∈ c$ : Platon appartient à l'ensemble des disciples de Socrate, qui appartient à l'ensemble des écoles de pensée, sans que Platon y appartienne." },
    { id: "p02", niveau: 1, notions: ["ambigu"], type: "qcm", question: "Lequel de ces énoncés exprime la partie au sens de la méréologie ?", options: [
      { t: "Le moteur est une partie de la voiture.", juste: true, pourquoi: "Une pièce détachable : le cas de référence." },
      { t: "Socrate est un élément de l'ensemble des philosophes.", pourquoi: "C'est l'appartenance, non transitive, qui relève de la théorie des ensembles." },
      { t: "La rougeur est une partie de la pomme rouge.", pourquoi: "La rougeur est un moment dépendant (Husserl) ou une propriété ; ce n'est pas une partie au sens de la méréologie de base." },
      { t: "Les chats sont une espèce de mammifères.", pourquoi: "C'est une inclusion de classes (genre et espèce), non une relation de partie." },
    ] },
    { id: "p03", niveau: 1, notions: ["histoire"], type: "qcm", question: "Qui publie en 1916 les *Fondements de la théorie générale des ensembles*, première théorie formelle de la partie ?", options: [
      { t: "Stanisław Leśniewski", juste: true, pourquoi: "C'est lui qui fonde la méréologie (le mot date de 1927)." },
      { t: "Edmund Husserl", pourquoi: "Husserl traite des touts et des parties en 1901, sans théorie formelle." },
      { t: "Nelson Goodman", pourquoi: "Il publie avec Leonard en 1940." },
      { t: "Peter Simons", pourquoi: "Son ouvrage *Parts* date de 1987." },
    ] },
    { id: "p06", niveau: 1, notions: ["ensembles"], type: "qcm", question: "Quelle est, pour Leśniewski, la différence entre classe distributive et classe collective ?", options: [
      { t: "La classe collective est un objet concret fait de ses éléments, dont ceux-ci sont des parties ; la distributive est la propriété qui les rassemble.", juste: true, pourquoi: "Le troupeau (collectif) contient ses vaches ; la classe des vaches (distributive) n'est pas une vache." },
      { t: "La distributive est finie, la collective infinie.", pourquoi: "Cela n'a rien à voir avec la taille." },
      { t: "La collective est vide quand il n'y a rien dedans.", pourquoi: "C'est l'inverse : il n'y a pas de classe collective vide." },
      { t: "Il n'y a pas de différence, Leśniewski les identifie.", pourquoi: "Il les distingue précisément pour échapper au paradoxe de Russell." },
    ] },
    { id: "p08", niveau: 1, notions: ["relation-p"], type: "modele", structure: bras, formule: "P(pouce, bras)" },
    { id: "p09", niveau: 1, notions: ["relation-p"], type: "modele", structure: bras, formule: "∀x P(x, x)", consigne: "Chaque chose est-elle une partie d'elle-même ?" },
    { id: "p11", niveau: 1, notions: ["propre"], type: "modele", structure: bras, formule: Pp("pouce", "main") },
    { id: "p14", niveau: 1, notions: ["chevauche"], type: "modele", structure: bras, formule: O("main", "bras") },
    { id: "p17", niveau: 1, notions: ["disjoint"], type: "modele", structure: bras, formule: `¬${O("main", "coude")}`, consigne: "La main et le coude sont-ils disjoints ?" },
    { id: "pa03", niveau: 1, notions: ["aliquote", "ambigu"], type: "qcm", question: "Dans « la brique est un élément du mur », quel sens du mot « élément » est en jeu ?", options: [
      { t: "Le constituant : la brique est une partie du mur.", juste: true, pourquoi: "C'est l'élément qui, combiné à d'autres, forme un assemblage : une partie au sens de la méréologie." },
      { t: "L'appartenance : la brique est un membre d'un ensemble.", pourquoi: "Un mur n'est pas un ensemble de briques ; et l'appartenance n'est pas transitive, alors que la partie l'est." },
      { t: "La partie aliquote : la brique mesure le mur.", pourquoi: "L'aliquote est un sens arithmétique : un diviseur d'un nombre." },
      { t: "Un moment dépendant du mur.", pourquoi: "Une brique est un objet à part entière, non un moment au sens de Husserl." },
    ] },
    { id: "pr04", niveau: 1, notions: ["razi-attribut"], type: "qcm", question: "Que signifie *majmūʿ*, mot par lequel Rāzī glose le « tout » ?", options: [
      { t: "La somme.", juste: true, pourquoi: "Le vocabulaire identifie déjà le tout à la somme, ce qui annonce le réductionnisme." },
      { t: "La partie.", pourquoi: "La partie se dit *juzʾ*." },
      { t: "Le constituant.", pourquoi: "C'est *muqawwim*, un des mots pour la partie." },
      { t: "L'attribut.", pourquoi: "Ce n'est pas un terme d'attribut." },
    ] },
    { id: "p04", niveau: 2, notions: ["histoire"], type: "qcm", question: "Qu'apporte surtout l'article de Leonard et Goodman (1940) ?", options: [
      { t: "Une théorie de la partie écrite dans la logique ordinaire du premier ordre, au service du nominalisme.", juste: true, pourquoi: "C'est le « calcul des individus »." },
      { t: "La preuve que la méréologie équivaut aux algèbres de Boole complètes.", pourquoi: "Ce résultat est de Tarski." },
      { t: "La distinction entre morceaux et moments.", pourquoi: "Elle est de Husserl, en 1901." },
      { t: "Le mot « méréologie ».", pourquoi: "Il est de Leśniewski (1927)." },
    ] },
    { id: "p05", niveau: 2, notions: ["histoire"], type: "vraifaux", affirmation: "Pour Husserl (troisième *Recherche logique*), les « moments » sont les parties qui peuvent exister indépendamment du tout.", juste: false, pourquoi: "C'est la définition des **morceaux**. Les moments sont des parties dépendantes : la couleur d'une surface ne se détache pas d'elle." },
    { id: "p07", niveau: 2, notions: ["ensembles"], type: "vraifaux", affirmation: "Pour Leśniewski, il existe une classe collective vide, comme l'ensemble vide des mathématiciens.", juste: false, pourquoi: "Un tout n'existe que s'il a des parties : il n'y a pas de troupeau sans vaches. Pas de classe nulle, et le tout fait d'un seul élément est cet élément." },
    { id: "p10", niveau: 2, notions: ["relation-p"], type: "formaliser", phrase: "Tout ce qui est partie de a est aussi partie de b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: "∀x(P(x, a) → P(x, b))" },
    { id: "p12", niveau: 2, notions: ["propre"], type: "modele", structure: bras, formule: `∃x ${Pp("x", "x")}`, consigne: "Quelque chose est-il partie propre de soi-même ?" },
    { id: "p13", niveau: 2, notions: ["propre", "relation-p"], type: "formaliser", phrase: "a est une partie propre de b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: Pp("a", "b") },
    { id: "p15", niveau: 2, notions: ["chevauche"], type: "modele", structure: bras, formule: O("pouce", "index"), consigne: "Le pouce et l'index se chevauchent-ils ?" },
    { id: "p16", niveau: 2, notions: ["chevauche"], type: "formaliser", phrase: "a et b ont une partie commune.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: O("a", "b") },
    { id: "p18", niveau: 2, notions: ["disjoint"], type: "formaliser", phrase: "Aucune partie de a n'est une partie de b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: "∀z(P(z, a) → ¬P(z, b))" },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-partie"
      ],
      "type": "vraifaux",
      "affirmation": "Comme l'inclusion d'ensembles A ⊆ B, la partie P(x, y) est réflexive : toute chose est une partie d'elle-même.",
      "juste": true,
      "pourquoi": "P est réflexive, comme ⊆. La partie propre Pp, comme ⊂ (stricte), ne l'est pas."
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "signes-partie"
      ],
      "type": "qcm",
      "question": "Quel signe correspond à « x est une partie de y, mais y n'est pas une partie de x » ?",
      "options": [
        {
          "t": "Pp(x, y), notée aussi PP ou x < y",
          "juste": true,
          "pourquoi": "C'est la partie propre, relation irréflexive et transitive."
        },
        {
          "t": "P(x, y), notée aussi x ≤ y",
          "pourquoi": "P est la partie large : elle vaut aussi pour x = y."
        },
        {
          "t": "x ∈ y",
          "pourquoi": "C'est l'appartenance, qui n'est pas la partie."
        },
        {
          "t": "x ⊆ y",
          "pourquoi": "C'est l'inclusion d'ensembles, relation entre des ensembles."
        }
      ]
    },
    { id: "p21", niveau: 2, notions: ["proprietes"], type: "qcm", question: "Dans un ordre partiel, laquelle de ces propriétés **n'est pas** vraie en général ?", options: [
      { t: "Le chevauchement est transitif.", juste: true, pourquoi: "Faux : $a$ et $c$ disjoints, tous deux parties de $d$, donnent $O(a, d)$ et $O(d, c)$ sans $O(a, c)$." },
      { t: "Le chevauchement est symétrique.", pourquoi: "Vrai : la formule définissante est symétrique en $x$ et $y$." },
      { t: "La partie propre est asymétrique.", pourquoi: "Vrai : $P(x, y) ∧ ¬P(y, x)$ interdit $Pp(y, x)$." },
      { t: "Une chose chevauche toujours elle-même.", pourquoi: "Vrai : elle est sa propre partie commune." },
    ] },
    { id: "p25", niveau: 2, notions: ["relation-p", "propre"], type: "nombre", question: "Dans la structure du bras (six éléments), combien de couples d'éléments vérifient $P(x, y)$ ? (Les six boucles comptent.)", reponse: 14, pourquoi: "Six couples réflexifs, plus huit couples de parties propres : pouce, index, paume dans la main et dans le bras (6), main dans le bras et coude dans le bras (2)." },
    { id: "p28", niveau: 2, notions: ["primitive"], type: "qcm", question: "Quelle relation est la primitive de Goodman dans *The Structure of Appearance* (1951) ?", options: [
      { t: "Le chevauchement", juste: true, pourquoi: "La partie s'en définit : $x$ est partie de $y$ quand tout ce qui chevauche $x$ chevauche $y$." },
      { t: "La disjonction", pourquoi: "C'était la primitive de Leonard et Goodman en 1940." },
      { t: "La partie propre", pourquoi: "C'est celle de Simons et de la version de 1916 de Leśniewski." },
      { t: "L'appartenance", pourquoi: "La méréologie ne l'emploie pas." },
    ] },
    { id: "p30", niveau: 2, notions: ["razi"], type: "qcm", question: "Pour Rāzī, l'antériorité conceptuelle de la partie sur le tout est…", options: [
      { t: "une condition nécessaire, jamais suffisante, pour être une partie", juste: true, pourquoi: "Si la partie est inconnue, le tout l'est ; la réciproque est fausse." },
      { t: "une condition nécessaire et suffisante", pourquoi: "Ce serait confondre la priorité conceptuelle avec la partité elle-même." },
      { t: "inexistante : le tout est connu avant ses parties", pourquoi: "C'est la thèse inverse." },
      { t: "réservée aux touts mentaux", pourquoi: "Elle vaut pour tout tout." },
    ] },
    { id: "p31", niveau: 2, notions: ["razi"], type: "vraifaux", affirmation: "Rāzī axiomatise la relation de partie et énonce sa transitivité comme un axiome.", juste: false, pourquoi: "Sa méréologie est entièrement discursive : on ne lui attribue ni axiomatique, ni transitivité, ni supplémentation." },
    { id: "pa01", niveau: 2, notions: ["aliquote"], type: "nombre", question: "Quelle est la somme des parties aliquotes de 28 (ses diviseurs strictement plus petits que 28) ?", reponse: 28, pourquoi: "Les diviseurs de 28 sont 1, 2, 4, 7, 14 et 28 ; sans 28 lui-même, 1 + 2 + 4 + 7 + 14 = 28. C'est un nombre parfait, comme 6." },
    { id: "pa02", niveau: 2, notions: ["aliquote"], type: "nombre", question: "Combien de parties aliquotes le nombre 12 a-t-il ?", reponse: 5, pourquoi: "Ses diviseurs stricts sont 1, 2, 3, 4 et 6 (12 lui-même est exclu) : cinq. Leur somme, 16, dépasse 12." },
    { id: "pa04", niveau: 2, notions: ["relation-p"], type: "vraifaux", affirmation: "Dans le système S de Simons, les variables $x$, $y$, $z$ peuvent désigner des classes.", juste: false, pourquoi: "Elles parcourent des objets, des particuliers concrets : on exclut les ensembles, les fonctions et les attributs." },
    { id: "pa05", niveau: 2, notions: ["histoire"], type: "qcm", question: "Qui est présenté comme le premier à proposer une analyse systématique, non formalisée, des touts et des parties ?", options: [
      { t: "Franz Brentano (*Kategorienlehre*, publiée en 1933).", juste: true, pourquoi: "Il ne la formalise ni ne l'axiomatise ; Husserl, son élève, la prolonge." },
      { t: "Stanisław Leśniewski.", pourquoi: "Il apporte la première formalisation, en 1916." },
      { t: "Nelson Goodman.", pourquoi: "Il écrit en 1940 et 1951, bien après." },
      { t: "Aristote.", pourquoi: "Il distingue des sens de « partie » et de « tout », mais sans analyse systématique." },
    ] },
    { id: "pa09", niveau: 2, notions: ["ensembles"], type: "vraifaux", affirmation: "Pour Leśniewski, un tout qui n'a qu'une seule partie est distinct de cette partie.", juste: false, pourquoi: "Un tout à une seule partie est cette partie : il n'y a pas de classe unitaire distincte de son élément (l'un des deux « monstres ontologiques »)." },
    { id: "pa10", niveau: 2, notions: ["notations-simons"], type: "qcm", question: "Dans les notations de Simons, que note *x << y* ?", options: [
      { t: "$x$ est une partie propre de $y$.", juste: true, pourquoi: "C'est $Pp(x, y)$." },
      { t: "$x$ est une partie de $y$.", pourquoi: "La partie au sens large s'écrit *x < y*." },
      { t: "$x$ chevauche $y$.", pourquoi: "Le chevauchement s'écrit *x o y*." },
      { t: "$x$ et $y$ sont disjoints.", pourquoi: "La disjonction s'écrit *x Ɩ y*, aujourd'hui plutôt *x ⊥ y*." },
    ] },
    { id: "pa11", niveau: 2, notions: ["notations-simons"], type: "vraifaux", affirmation: "Chez Simons, le chevauchement s'écrit *x Ɩ y* et la disjonction *x o y*.", juste: false, pourquoi: "C'est l'inverse : *x o y* est le chevauchement, *x Ɩ y* (aujourd'hui *x ⊥ y*) la disjonction." },
    { id: "pr01", niveau: 2, notions: ["razi-attribut"], type: "qcm", question: "Dans « cette planche est une partie de cette chaise », que sont les entités méréologiques et que sont les attributs ?", options: [
      { t: "Les entités sont la planche et la chaise ; les attributs sont la partité et la totalité.", juste: true, pourquoi: "Les entités portent les attributs ; les attributs sont relationnels (partie *de* quelque chose, tout *de* quelque chose)." },
      { t: "La planche est la partité et la chaise est la totalité.", pourquoi: "C'est la confusion que la distinction écarte : la planche n'est pas la partité." },
      { t: "La planche et la chaise sont des attributs ; la partité est l'entité.", pourquoi: "C'est l'inverse." },
      { t: "Il n'y a que des entités : la partité n'est rien.", pourquoi: "Rāzī en fait des attributs relationnels corrélatifs." },
    ] },
    { id: "pr02", niveau: 2, notions: ["razi-attribut"], type: "qcm", question: "Un mur est composé de briques et entre dans la construction d'une maison. Parmi les quatre cas de Rāzī, lequel est le sien ?", options: [
      { t: "(iv) tout par rapport à ses briques et partie par rapport à la maison.", juste: true, pourquoi: "Le terme mis en relation change : pas de contradiction." },
      { t: "(i) tout, sans être partie.", pourquoi: "Il entre dans la maison." },
      { t: "(ii) partie, sans être tout.", pourquoi: "Il est composé de briques." },
      { t: "(iii) ni tout ni partie.", pourquoi: "Il est l'un et l'autre." },
    ] },
    { id: "pr05", niveau: 2, notions: ["razi-immediat"], type: "qcm", question: "Qu'est-ce qu'un concept immédiat (*badīhī*) ?", options: [
      { t: "Un concept qu'aucun ensemble d'autres concepts, mieux connus, ne permet de former.", juste: true, pourquoi: "Il n'a donc pas de définition réelle ; ses équivalents ne sont que verbaux." },
      { t: "Un concept dont la définition est très brève.", pourquoi: "La brièveté n'a rien à voir : un concept immédiat n'a pas de définition réelle." },
      { t: "Un concept acquis par la réflexion (*naẓar*).", pourquoi: "C'est le concept médiat (*naẓarī*)." },
      { t: "Un concept que tout le monde apprend dans l'enfance.", pourquoi: "Le critère est épistémique, non psychologique." },
    ] },
    { id: "pr09", niveau: 2, notions: ["razi-immediat"], type: "vraifaux", affirmation: "Si la partité est un concept immédiat, la totalité l'est aussi.", juste: true, pourquoi: "Corrélatives, elles ont forcément le même statut épistémique : qui sait ce qu'est un parent sait ce qu'est un enfant." },
    { id: "pr14", niveau: 2, notions: ["razi"], type: "vraifaux", affirmation: "Pour Rāzī, une « partie » comme « non-cheval » peut figurer dans un tout réellement existant.", juste: false, pourquoi: "[4] : pas de partie négative dans un tout réel ; c'est permis seulement dans un tout fabriqué par l'esprit." },
    { id: "p19", niveau: 3, notions: ["disjoint", "chevauche", "proprietes"], type: "contremodele", vraies: ["∀x P(x, x)", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], fausses: [`∀x∀y∀z(${O("x", "y")} ∧ ${O("y", "z")} → ${O("x", "z")})`], consigne: "Construis un ordre partiel où le chevauchement n'est pas transitif (trois éléments suffisent)." },
    { id: "p20", niveau: 3, notions: ["proprietes", "primitive"], type: "contremodele", vraies: ["∀x P(x, x)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], fausses: ["∀x∀y(P(x, y) ∧ P(y, x) → x = y)"], consigne: "Construis une structure où P est réflexive et transitive, mais deux éléments distincts sont parties l'un de l'autre." },
    { id: "p22", niveau: 3, notions: ["proprietes", "disjoint"], type: "vraifaux", affirmation: "Dans un ordre partiel, si $D(x, y)$ et $P(z, x)$, alors $D(z, y)$.", juste: true, pourquoi: "Une partie commune à $z$ et $y$ serait, par transitivité, une partie commune à $x$ et $y$, ce qui contredit $D(x, y)$." },
    { id: "p23", niveau: 3, notions: ["proprietes", "propre"], type: "validite", premisses: ["∀x P(x, x)", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], conclusion: `∀x∀y∀z(${Pp("x", "y")} ∧ ${Pp("y", "z")} → ${Pp("x", "z")})`, consigne: "La partie propre est-elle transitive dans tout ordre partiel ?" },
    { id: "p24", niveau: 3, notions: ["proprietes", "chevauche"], type: "validite", premisses: ["∀x P(x, x)", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], conclusion: `∀x∀y∀z(${O("x", "y")} ∧ ${O("y", "z")} → ${O("x", "z")})`, consigne: "Le chevauchement est-il transitif dans tout ordre partiel ? Sinon, construis un contre-modèle." },
    { id: "p26", niveau: 3, notions: ["propre"], type: "nombre", question: "Dans la même structure, combien de couples vérifient $Pp(x, y)$ ?", reponse: 8, pourquoi: "On retire les six boucles des quatorze couples de $P$ : il reste 8." },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes-partie"
      ],
      "type": "qcm",
      "question": "Pour a et son singleton {a}, qu'est-ce qui sépare la théorie des ensembles de la méréologie ?",
      "options": [
        {
          "t": "En théorie des ensembles a ≠ {a} et a ∈ {a} ; en méréologie, la seule chose faite d'un seul élément est cet élément",
          "juste": true,
          "pourquoi": "La méréologie ne distingue pas un objet de son « singleton » ; la différence est celle de ∈ et de P."
        },
        {
          "t": "En théorie des ensembles, {a} est une partie propre de a",
          "pourquoi": "Elle n'est même pas partie : {a} et a sont d'autres genres d'objets."
        },
        {
          "t": "En méréologie, a ∈ {a} est une conséquence de P(a, a)",
          "pourquoi": "Rien ne relie P à ∈."
        },
        {
          "t": "Il n'y a aucune différence",
          "pourquoi": "Les différences sont fondamentales (transitivité, singletons)."
        }
      ]
    },
    { id: "p29", niveau: 3, notions: ["primitive", "chevauche"], type: "modele", structure: { domaine: ["1", "2"], constantes: { a: "1", b: "2" }, predicats: { P: [["1", "1"], ["2", "2"], ["1", "2"]] } }, formule: `∀z(${O("z", "b")} → ${O("z", "a")})`, consigne: "Dans cette structure où $a$ est la seule partie propre de $b$, tout ce qui chevauche $b$ chevauche-t-il $a$ ?" , explication: "Oui, alors que $b$ n'est pas une partie de $a$ : sans supplémentation forte, « tout ce qui chevauche $x$ chevauche $y$ » ne définit pas la partie." },
    { id: "p32", niveau: 3, notions: ["razi", "propre"], type: "qcm", question: "De quelle relation moderne la « partie » de Rāzī est-elle la plus proche, et pourquoi ?", options: [
      { t: "La partie propre $Pp$ : la priorité stricte ne peut pas être réflexive.", juste: true, pourquoi: "Rien n'est antérieur à soi : irréflexivité, et dépendance monodirectionnelle : asymétrie." },
      { t: "La partie large $P$, car tout est partie de soi.", pourquoi: "La réflexivité contredirait l'exigence de priorité." },
      { t: "Le chevauchement $O$.", pourquoi: "Rāzī parle d'antériorité, non de partage." },
      { t: "La disjonction $D$.", pourquoi: "Elle est symétrique, la priorité ne l'est pas." },
    ] },
    { id: "pa06", niveau: 3, notions: ["histoire"], type: "qcm", question: "Qu'est-ce que la Protothétique de Leśniewski ?", options: [
      { t: "Un calcul des propositions étendu, où l'on quantifie sur les propositions et les fonctions propositionnelles.", juste: true, pourquoi: "La méréologie est bâtie au-dessus d'elle et de l'Ontologie." },
      { t: "Un calcul des noms qui remplace le calcul des prédicats.", pourquoi: "C'est l'Ontologie." },
      { t: "La version de la méréologie écrite dans la logique ordinaire du premier ordre.", pourquoi: "C'est le calcul des individus de Leonard et Goodman." },
      { t: "La théorie de la dépendance entre touts et parties de Husserl.", pourquoi: "Husserl n'a pas de calcul formel." },
    ] },
    { id: "pa07", niveau: 3, notions: ["histoire"], type: "vraifaux", affirmation: "La méréologie de Leśniewski, le calcul des individus et le système de Simons sont rigoureusement identiques.", juste: false, pourquoi: "On peut traduire les théorèmes de l'un en théorèmes des autres, mais leurs primitives et leurs logiques diffèrent." },
    { id: "pa08", niveau: 3, notions: ["ensembles"], type: "qcm", question: "Pourquoi le paradoxe de Russell ne se reproduit-il pas avec les classes collectives de Leśniewski ?", options: [
      { t: "La partie est réflexive : tout objet est partie de lui-même, donc la classe collective « des objets qui ne sont pas parties d'eux-mêmes » n'aurait rien à rassembler, et il n'y a pas de tout sans parties.", juste: true, pourquoi: "L'objet qui produisait la contradiction n'existe pas." },
      { t: "Parce que les classes collectives sont toujours finies.", pourquoi: "La finitude n'intervient pas." },
      { t: "Parce que la classe vide existe en méréologie et absorbe la contradiction.", pourquoi: "C'est le contraire : il n'y a pas de classe vide." },
      { t: "Parce que le tout est toujours distinct de chacune de ses parties.", pourquoi: "Le tout est partie de lui-même, et un tout à une seule partie est cette partie." },
    ] },
    { id: "pa12", niveau: 3, notions: ["notations-simons"], type: "qcm", question: "Comment se lit *(ιz)φ* chez Simons ?", options: [
      { t: "« L'unique $z$ tel que $φ$ ».", juste: true, pourquoi: "C'est le descripteur défini de Russell." },
      { t: "« Il existe un $z$ tel que $φ$ ».", pourquoi: "Ce serait un quantificateur existentiel, sans unicité." },
      { t: "« Tout $z$ vérifie $φ$ ».", pourquoi: "Ce serait ∀z." },
      { t: "« $z$ est une limite supérieure des $φ$ ».", pourquoi: "Cela s'écrit avec τ." },
    ] },
    { id: "pr03", niveau: 3, notions: ["razi-attribut"], type: "vraifaux", affirmation: "Pour Rāzī, une même chose peut être à la fois tout et partie du même terme, sous le même rapport.", juste: false, pourquoi: "Partité et totalité sont des corrélatifs rangés parmi les opposés (*muqābilān*) : par rapport au même terme et sous le même rapport, on ne peut pas être les deux." },
    { id: "pr06", niveau: 3, notions: ["razi-immediat"], type: "qcm", question: "Dans l'argument de Rāzī pour l'immédiateté de la totalité, quelle est la prémisse qui permet de passer de la proposition au concept ?", options: [
      { t: "Un concept qui figure dans une proposition immédiate est immédiat.", juste: true, pourquoi: "Avec « le tout est distinct de la partie » (immédiate), on conclut que le tout et la partie sont des concepts immédiats." },
      { t: "Tout tout est la somme de ses parties.", pourquoi: "C'est le réductionnisme, qui n'intervient pas ici." },
      { t: "La partie est antérieure au tout en existence.", pourquoi: "C'est [2], sans lien direct avec l'argument." },
      { t: "Les concepts relationnels sont toujours médiats.", pourquoi: "Ce serait le contraire de la thèse." },
    ] },
    { id: "pr07", niveau: 3, notions: ["razi-immediat"], type: "vraifaux", affirmation: "L'axiome « le tout est plus grand que la partie » reste vrai tel quel, au sens de la taille, pour les ensembles infinis.", juste: false, pourquoi: "Chez Dedekind, un ensemble infini est en bijection avec une de ses parties propres : l'ensemble des nombres pairs a autant d'éléments que celui des entiers." },
    { id: "pr10", niveau: 3, notions: ["razi-coextension"], type: "qcm", question: "Pour Rāzī, laquelle de ces relations est une priorité de condition strictement nécessaire ?", options: [
      { t: "L'antériorité de la partie sur le tout.", juste: true, pourquoi: "Sans la partie, le tout ne peut ni exister ni être connu." },
      { t: "L'antériorité du feu sur la chaleur.", pourquoi: "C'est une cause efficiente : condition suffisante. La chaleur peut venir d'un frottement." },
      { t: "L'antériorité de la cause sur l'effet.", pourquoi: "Même raison : avec la cause l'effet existe, mais l'effet peut exister sans elle." },
      { t: "Aucune.", pourquoi: "La première en est une." },
    ] },
    { id: "pr11", niveau: 3, notions: ["razi-coextension"], type: "vraifaux", affirmation: "Selon Rāzī, [1.1] et [2.1] sont, comme [1] et [2], coextensives à la partité.", juste: false, pourquoi: "Un implicat nécessaire d'une quiddité (la risibilité de l'homme) les possède aussi sans être une partie." },
    { id: "pr13", niveau: 3, notions: ["razi"], type: "qcm", question: "Un mur fait uniquement de briques : chaque brique est en terre cuite, donc le mur est en terre cuite ; chaque brique pèse moins d'un kilo, donc le mur pèse moins d'un kilo. Lequel de ces deux transferts est correct ?", options: [
      { t: "Le premier seulement : « être en terre cuite » passe des parties au tout.", juste: true, pourquoi: "Selon [5], le transfert dépend de l'attribut." },
      { t: "Le second seulement.", pourquoi: "Le poids s'additionne : mille briques pèsent plus d'un kilo." },
      { t: "Les deux : ce qui est vrai de chaque partie est vrai du tout.", pourquoi: "C'est justement ce que [5] refuse comme règle générale." },
      { t: "Aucun : on ne transfère jamais d'attribut des parties au tout.", pourquoi: "Certains attributs, comme la matière, se transmettent." },
    ] },
    { id: "p33", niveau: 3, notions: ["razi"], type: "vraifaux", affirmation: "Selon la propriété [5] de Rāzī, ce qui est vrai de chaque partie est vrai du tout.", juste: false, pourquoi: "Le transfert est contingent : chaque partie noire donne un tout noir, mais chaque instant a commencé sans que le temps entier ait commencé." },

    { id: "p27", niveau: 4, notions: ["chevauche"], type: "nombre", question: "Dans la même structure, combien de couples ordonnés d'éléments vérifient $O(x, y)$ ?", reponse: 22, pourquoi: "Six couples réflexifs. Ensuite, huit couples non ordonnés de choses distinctes se chevauchent : pouce, index et paume avec la main (3) et avec le bras (3), la main avec le bras, le coude avec le bras ; chacun compte deux fois, soit 16. Total : 22." },
    { id: "pr08", niveau: 4, notions: ["razi-immediat"], type: "qcm", question: "Si le concept du tout dépend de celui de ses parties, comment peut-il être immédiat ?", options: [
      { t: "Connaître les parties n'est qu'une condition nécessaire de la connaissance du tout, jamais suffisante : aucune combinaison de concepts ne suffit à former le concept.", juste: true, pourquoi: "« Immédiat » veut dire qu'aucune combinaison de concepts n'en est une condition suffisante." },
      { t: "Parce que le concept du tout ne dépend en fait de rien.", pourquoi: "Il en dépend, comme tout concept de relation de ses termes." },
      { t: "Parce que le tout est antérieur aux parties.", pourquoi: "C'est la thèse inverse de [1]." },
      { t: "Parce que « immédiat » veut dire « connu sans aucun autre concept ».", pourquoi: "Rāzī admet que le concept d'une relation dépend de celui de ses termes." },
    ] },
    { id: "pr12", niveau: 4, notions: ["razi-coextension"], type: "vraifaux", affirmation: "Dans sa réponse à l'objection du feu, Rāzī note que la chaleur peut exister sans le feu : la priorité du feu est celle d'une condition suffisante, non nécessaire.", juste: true, pourquoi: "La chaleur peut venir du frottement. La priorité de la partie, elle, est nécessaire : sans partie, pas de tout." },
    { id: "l04", niveau: 2, notions: ["lecture"], type: "qcm", question: "Que dit $∀x P(x, x)$ ?", options: [
      { t: "Toute chose est une partie d'elle-même.", juste: true, pourquoi: "« Pour toute chose $x$, $x$ est une partie de $x$ »." },
      { t: "Il existe une chose qui est une partie d'elle-même.", pourquoi: "Ce serait $∃x P(x, x)$ : « il existe » au lieu de « pour toute chose »." },
      { t: "Toute chose est une partie de toute chose.", pourquoi: "Ce serait $∀x∀y P(x, y)$, avec deux variables différentes." },
      { t: "Aucune chose n'est une partie d'elle-même.", pourquoi: "Ce serait $∀x ¬P(x, x)$ : la formule ne contient pas de négation." },
    ] },
    { id: "l05", niveau: 2, notions: ["lecture", "disjoint"], type: "formaliser", phrase: "Rien n'est à la fois une partie du pouce et une partie de l'index.", dictionnaire: { P: "x est une partie de y", pouce: "le pouce", index: "l'index" }, attendue: "¬∃z(P(z, pouce) ∧ P(z, index))" },
    { id: "l06", niveau: 2, notions: ["lecture"], type: "modele", structure: bras, formule: "P(main, pouce)", consigne: "Dans le dessin du bras, la main est-elle une partie du pouce ?" },
    { id: "r02", niveau: 2, notions: ["vocab-relations", "propre"], type: "vraifaux", affirmation: "La relation « être une partie propre de » est réflexive.", juste: false, pourquoi: "Elle est irréflexive : aucune chose n'est une partie propre d'elle-même. C'est la partie au sens large, $P$, qui est réflexive." },
    { id: "r03", niveau: 2, notions: ["vocab-relations"], type: "qcm", plusieurs: true, question: "Lesquelles de ces relations sont transitives ?", options: [
      { t: "être plus âgé que", juste: true, pourquoi: "Si Ali est plus âgé que Karim et Karim plus âgé qu'Inès, Ali est plus âgé qu'Inès." },
      { t: "être une partie de", juste: true, pourquoi: "Le pouce est une partie de la main, la main du bras, donc le pouce du bras." },
      { t: "être ami de", pourquoi: "Les amis de mes amis ne sont pas forcément mes amis." },
      { t: "chevaucher", pourquoi: "Deux choses disjointes peuvent chevaucher une même troisième : le pouce et le coude chevauchent tous deux le bras, sans se chevaucher entre eux." },
    ] },
    { id: "r04", niveau: 3, notions: ["vocab-relations"], type: "qcm", question: "Pourquoi dit-on que la relation de partie est un ordre **partiel** ?", options: [
      { t: "Parce que deux choses peuvent n'être comparables dans aucun sens : le pouce n'est pas une partie de l'index, ni l'index du pouce.", juste: true, pourquoi: "« Partiel » s'oppose à « total », où deux choses sont toujours comparables, comme deux nombres." },
      { t: "Parce qu'elle ne s'applique qu'à une partie des choses.", pourquoi: "Elle s'applique à toutes : toute chose est au moins une partie d'elle-même." },
      { t: "Parce qu'elle n'est pas transitive.", pourquoi: "Elle est transitive ; c'est le chevauchement qui ne l'est pas." },
      { t: "Parce qu'elle est symétrique.", pourquoi: "Elle est antisymétrique : deux choses distinctes ne sont jamais parties l'une de l'autre." },
    ] },
    { id: "r06", niveau: 3, notions: ["vocab-relations"], type: "validite", premisses: ["∀x∀y(P(x, y) → ¬P(y, x))"], conclusion: "∀x ¬P(x, x)", consigne: "Une relation asymétrique est-elle toujours irréflexive ?", explication: "Oui : prends $y = x$ dans l'asymétrie. Si $P(x, x)$, alors $¬P(x, x)$ : contradiction. Donc $¬P(x, x)$." },
    { id: "r05", niveau: 4, notions: ["vocab-relations"], type: "contremodele", vraies: ["∃x P(x, x)", "∀x∀y(P(x, y) → P(y, x))", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)"], fausses: [], consigne: "Construis une relation à la fois symétrique et antisymétrique, qui relie au moins une chose à elle-même : antisymétrique ne veut pas dire « pas symétrique »." },
    { id: "p35", niveau: 4, notions: ["disjoint", "chevauche"], type: "nombre", question: "Dans la structure du bras (six éléments, donc 36 couples ordonnés), combien de couples ordonnés vérifient $D(x, y)$ ?", reponse: 14, pourquoi: "$D$ est la négation de $O$ : des 36 couples, on retire les 22 couples qui se chevauchent, il en reste 14. Ce sont les sept paires de choses distinctes sans partie commune (le pouce, l'index et la paume deux à deux, chacun des trois avec le coude, la main avec le coude), comptées dans les deux sens." },
    { id: "p34", niveau: 5, notions: ["primitive", "chevauche"], type: "contremodele", vraies: ["∀x P(x, x)", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))", `∃x∃y(¬P(x, y) ∧ ∀z(${O("z", "x")} → ${O("z", "y")}))`], fausses: [], consigne: "Construis un ordre partiel où une chose $x$ n'est pas une partie de $y$, alors que tout ce qui chevauche $x$ chevauche $y$ : sans supplémentation forte, la définition de Goodman ne retrouve pas la partie." },
    { id: "pr15", niveau: 5, notions: ["razi-coextension", "razi-immediat"], type: "qcm", question: "Pour Rāzī, [1] et [2] pris ensemble sont coextensifs à la partité. Pourquoi n'est-ce pas, pour lui, une définition de la partie ?", options: [
      { t: "Parce que la partité est un concept immédiat : la coextension dit que les deux notions valent des mêmes choses, elle ne fait pas connaître la partité par des notions mieux connues.", juste: true, pourquoi: "Une équivalence n'est pas une définition réelle ; la partie reste indéfinissable." },
      { t: "Parce que la coextension est fausse : le feu est antérieur à la chaleur en connaissance et en existence.", pourquoi: "C'est l'objection que Rāzī écarte : la priorité du feu est celle d'une condition suffisante, et connaître la cause ne fait pas connaître l'effet." },
      { t: "Parce que [1.1] et [2.1] suffiraient à définir la partie.", pourquoi: "Au contraire : un implicat nécessaire, comme la risibilité, les possède aussi sans être une partie." },
      { t: "Parce qu'une définition doit être circulaire.", pourquoi: "Une définition circulaire n'apprend rien ; ce n'est pas la raison invoquée." },
    ] },
  ],
};
