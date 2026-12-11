import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const logiqueIdentite: Chapitre = {
  id: "logique-identite",
  titre: "La logique de l'identité : loi de Leibniz et indiscernables",
  resume:
    "La philosophie de la relation d'identité : ce que disent ses propriétés formelles, la différence entre l'indiscernabilité des identiques (loi logique) et l'identité des indiscernables (principe métaphysique contesté) et ses trois versions, les raisons de Leibniz et la querelle avec Clarke, les sphères de Black et les réponses (Hacking, Adams, discernabilité faible), les particules quantiques, la question de savoir si l'identité est définissable et si elle appartient à la logique, l'élimination du signe « = » (Wittgenstein, Hintikka), l'échec de la substitution dans les contextes opaques et le sophisme de l'homme masqué, le comptage et les « lois de la pensée ».",
  notions: [
    { id: "proprietes", nom: "Ce que disent les propriétés formelles de l'identité" },
    { id: "deux-principes", nom: "Indiscernabilité des identiques et identité des indiscernables" },
    { id: "versions", nom: "Les trois versions de l'identité des indiscernables" },
    { id: "leibniz", nom: "Leibniz : raison suffisante, indiscernables, querelle avec Clarke" },
    { id: "black", nom: "Les sphères de Black et les réponses" },
    { id: "quantique", nom: "Particules quantiques et discernabilité faible" },
    { id: "definir", nom: "L'identité est-elle définissable ? Est-elle logique ?" },
    { id: "wittgenstein", nom: "Wittgenstein et l'élimination du signe d'identité" },
    { id: "opacite", nom: "Contextes opaques et sophisme de l'homme masqué" },
    { id: "compter", nom: "Compter suppose un concept" },
    { id: "lois-pensee", nom: "Le principe d'identité et les « lois de la pensée »" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "proprietes",
      titre: "Ce que disent les propriétés de l'identité",
      blocs: [
        {
          b: "p",
          t: "La logique des prédicats traite l'identité comme une relation à deux places, notée $=$, qui est **réflexive** ($∀x(x = x)$), **symétrique** et **transitive**, et qui permet de **substituer** l'un à l'autre deux termes qui désignent le même objet. Ces règles, leurs preuves et leurs usages (compter, dire « le seul », « un autre ») sont exposés dans le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats ». Ce chapitre demande ce que ces règles supposent et jusqu'où elles valent.",
        },
        {
          b: "p",
          t: "Chacune des propriétés dit quelque chose de philosophiquement important. La **réflexivité** dit que tout ce qui existe est quelque chose de déterminé : il n'y a pas d'objet qui ne soit pas lui-même. La **symétrie** dit que l'identité n'a pas de sens : « Vénus est l'étoile du soir » et « l'étoile du soir est Vénus » disent la même chose, alors que « être le père de » n'est pas symétrique. La **transitivité** est la propriété qu'on invoque le plus en philosophie : elle sert à **réfuter** des critères d'identité.",
        },
        {
          b: "ex",
          titre: "La transitivité comme arme",
          t: [
            "Thomas Reid objecte à Locke (qui fait de la mémoire le critère de l'identité personnelle) l'histoire d'un officier qui se souvient d'avoir été fouetté enfant, et d'un général qui se souvient d'avoir été cet officier mais plus du fouet. Selon le critère, le général est l'officier et l'officier est l'enfant, mais le général n'est pas l'enfant : la transitivité est violée, donc le critère ne définit pas une identité (voir « L'identité personnelle : mémoire, corps, cerveau, animal »).",
            "De même, dans le cas de la **fission** (une chose se divise en deux continuateurs également bons), on ne peut pas dire que l'original est identique à chacun : sinon, par symétrie et transitivité, les deux continuateurs seraient identiques entre eux, alors qu'ils sont deux. C'est l'argument qu'emploient Wiggins puis Parfit (voir « Parfit : fission, téléportation et ce qui compte »).",
          ],
        },
        {
          b: "rem",
          titre: "Une identité est une relation un-un",
          t: "Les trois propriétés et la substitutivité ont une conséquence que l'on rappellera souvent : l'identité est une relation **un-un**. Rien ne peut être identique à deux choses distinctes. Toute relation qui peut relier une chose à deux successeurs (la continuité psychologique, la ressemblance, le fait de descendre d'un ancêtre) n'est donc pas, à elle seule, l'identité.",
        },
        {
          b: "retenir",
          t: [
            "Réflexivité : tout est soi-même. Symétrie : l'identité n'a pas de sens. Transitivité : elle sert à réfuter des critères.",
            "L'identité est un-un : rien n'est identique à deux choses distinctes.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "deux-principes",
      titre: "Deux principes à ne pas confondre",
      blocs: [
        {
          b: "p",
          t: "On attribue à Leibniz deux principes qui vont en sens inverse. Les confondre est l'erreur la plus fréquente sur le sujet.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Indiscernabilité des identiques", t: "Si $a = b$, alors tout ce qui est vrai de $a$ est vrai de $b$. Des choses identiques sont indiscernables. C'est la **loi de Leibniz** au sens strict ; c'est une loi **logique**, que la logique des prédicats démontre pour toutes les formules de son langage." },
            { titre: "Identité des indiscernables", t: "Si $a$ et $b$ ont exactement les mêmes propriétés, alors $a = b$. Des choses indiscernables sont identiques : il n'y a pas deux choses parfaitement semblables. C'est un principe **métaphysique**, que la logique ne démontre pas et que beaucoup de philosophes rejettent." },
          ],
        },
        {
          b: "argument",
          premisses: ["a = b", "Fa"],
          conclusion: "Fb",
          legende: "L'indiscernabilité des identiques : valide pour toute propriété F exprimable dans le langage. Si a et b ne sont qu'un objet, ce qui est vrai de l'un l'est de l'autre.",
        },
        {
          b: "argument",
          premisses: ["Fa", "¬Fb"],
          conclusion: "a ≠ b",
          legende: "La même loi, prise à rebours : une seule propriété que l'un a et que l'autre n'a pas suffit à prouver qu'ils sont deux. C'est ainsi qu'on prouve une différence numérique.",
        },
        {
          b: "p",
          t: "Le second argument est l'usage le plus courant de la loi en philosophie : pour montrer que deux choses ne sont pas identiques (l'esprit et le cerveau, la statue et l'argile, une personne et son corps), on cherche une propriété que l'une a et que l'autre n'a pas. Toute la difficulté est alors de savoir si la propriété invoquée est une vraie propriété de la chose, ou seulement une manière de la désigner ou de la connaître (voir la section « Contextes opaques et homme masqué »).",
        },
        {
          b: "piege",
          titre: "« Fa ↔ Fb » ne prouve rien",
          t: "Que deux objets aient en commun une, dix ou mille propriétés ne prouve pas qu'ils sont identiques : il faudrait qu'ils aient **toutes** leurs propriétés en commun, et même alors le principe est contesté. La logique ne permet pas de passer de la ressemblance à l'identité ; elle permet seulement de passer d'une différence à la non-identité.",
        },
        {
          b: "h",
          t: "Trois versions de l'identité des indiscernables",
        },
        {
          b: "p",
          t: "Le principe de l'identité des indiscernables n'a de contenu que si l'on précise **quelles** propriétés on compte. On en distingue trois versions, de la plus forte à la plus faible.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Version forte", t: "On ne compte que les propriétés **qualitatives pures** et **intrinsèques** : la forme, la masse, la couleur, la charge. Deux choses qui ont les mêmes propriétés intrinsèques sont identiques. Cette version est très probablement fausse : deux électrons ont la même masse et la même charge." },
            { titre: "Version moyenne", t: "On compte aussi les propriétés **relationnelles** qualitatives : être à deux mètres d'une sphère, être à gauche d'un arbre. Deux choses qui ont les mêmes propriétés intrinsèques et les mêmes relations aux autres choses sont identiques. C'est la version que discutent Black et ses critiques." },
            { titre: "Version triviale", t: "On compte même les propriétés qui font référence à un individu, comme « être identique à $a$ ». Alors le principe est vrai mais vide : $a$ a la propriété « être identique à $a$ », que $b$ n'a pas si $b ≠ a$. Il ne dit plus rien sur le monde." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Indiscernabilité des identiques : loi logique (valide). Identité des indiscernables : principe métaphysique (contesté).",
            "Une seule propriété différente prouve la différence numérique.",
            "Versions de l'identité des indiscernables : forte (intrinsèques), moyenne (relationnelles), triviale (« être identique à a »).",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "leibniz",
      titre: "Leibniz : pourquoi il n'y a pas deux choses parfaitement semblables",
      blocs: [
        {
          b: "p",
          t: "Gottfried Wilhelm Leibniz (1646-1716) défend le principe tout au long de son œuvre. Dans le *Discours de métaphysique* (1686, § 9), il soutient qu'il n'est pas vrai que deux substances se ressemblent entièrement et diffèrent *solo numero*, « par le nombre seulement ». Dans la *Monadologie* (1714, § 9), il écrit qu'il n'y a jamais dans la nature deux êtres parfaitement l'un comme l'autre, où il ne soit possible de trouver une différence interne.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Rien n'arrive sans une raison suffisante pour qu'il en soit ainsi plutôt qu'autrement (principe de raison suffisante). (prémisse)",
            "S'il existait deux choses parfaitement semblables, Dieu n'aurait eu aucune raison de placer l'une ici et l'autre là plutôt que l'inverse. (prémisse)",
            "Un tel choix sans raison est impossible pour un être parfaitement sage. (de 1)",
            "Donc il n'existe pas deux choses parfaitement semblables. (conclusion)",
          ],
        },
        {
          b: "ex",
          titre: "Les feuilles du jardin de Herrenhausen",
          t: "Dans sa correspondance avec Samuel Clarke (1715-1716), Leibniz rapporte une anecdote : un gentilhomme d'esprit, s'entretenant avec lui en présence de la princesse électrice Sophie dans le jardin de Herrenhausen, crut pouvoir trouver deux feuilles entièrement semblables ; il chercha longtemps et ne réussit pas. Leibniz s'en sert comme d'une illustration, non comme d'une preuve : le principe vient de la raison suffisante, l'observation ne fait que le confirmer.",
        },
        {
          b: "h",
          t: "La querelle avec Clarke",
        },
        {
          b: "p",
          t: "Samuel Clarke, porte-parole de Newton, conteste la prémisse 2 et la prémisse 3. Pour lui, la volonté de Dieu peut choisir entre deux possibles parfaitement égaux sans raison qui l'y détermine : c'est la marque même de sa liberté. Il ajoute que deux parties de l'espace absolu, ou deux atomes de matière, peuvent être parfaitement semblables et pourtant distincts. Leibniz répond que choisir sans raison serait agir au hasard, ce qui est indigne de la sagesse divine, et que l'espace n'est que l'ordre des coexistants, non une chose.",
        },
        {
          b: "rem",
          titre: "Un débat que connaît le kalām",
          t: [
            "La question de Clarke et de Leibniz (une volonté peut-elle choisir entre deux possibles égaux sans raison qui fasse pencher ?) est celle que les théologiens musulmans discutaient sous le nom de la **prépondérance sans facteur de prépondérance** (*tarjīḥ bi-lā murajjiḥ*). Les ashʿarites soutiennent que la volonté divine a précisément pour propriété de spécifier (*takhṣīṣ*) l'un des possibles égaux, sans autre raison qu'elle-même ; les falāsifa refusent qu'un possible soit réalisé sans cause qui le rende nécessaire.",
            "L'exposé de ces notions (le *murajjiḥ*, le motif, la volonté qui spécifie) se trouve dans le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire » du domaine « Métaphysique » ; on retient ici que le principe de l'identité des indiscernables dépend, chez Leibniz, d'une thèse sur la volonté divine que les ashʿarites, comme Clarke, contestent.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Leibniz : pas deux substances qui diffèrent par le nombre seulement (*Discours*, § 9 ; *Monadologie*, § 9).",
            "Sa raison : le principe de raison suffisante ; les feuilles de Herrenhausen ne sont qu'une illustration.",
            "Clarke : la volonté divine peut choisir sans raison entre des égaux ; débat voisin du *tarjīḥ bi-lā murajjiḥ* du kalām.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "black",
      titre: "Les sphères de Black et les réponses",
      blocs: [
        {
          b: "p",
          t: "En 1952, Max Black publie dans la revue *Mind* un dialogue, « The Identity of Indiscernibles », entre deux interlocuteurs, A (qui défend le principe) et B (qui l'attaque). B propose une expérience de pensée devenue classique.",
        },
        {
          b: "ex",
          titre: "Deux sphères dans un univers vide",
          t: [
            "Imagine un univers qui ne contient que deux sphères de fer, de même diamètre, de même masse, de même composition, à deux kilomètres l'une de l'autre. Aucun observateur, aucun repère. Chaque sphère a exactement les mêmes propriétés intrinsèques que l'autre ; et elle a les mêmes propriétés relationnelles : chacune est à deux kilomètres d'une sphère de fer.",
            "Cet univers est concevable, sans contradiction. Pourtant les deux sphères sont indiscernables par toutes leurs propriétés qualitatives, même relationnelles. Si l'univers est possible, la version moyenne du principe est fausse.",
          ],
        },
        {
          b: "p",
          t: "A tente plusieurs réponses que B écarte : on pourrait nommer les sphères « Castor » et « Pollux » (mais nommer suppose qu'on puisse les distinguer, et personne n'est là pour le faire) ; on pourrait dire que l'une a la propriété « être cette sphère-ci » (c'est la version triviale, qui ne dit plus rien). Les réponses sérieuses sont venues après Black.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hacking (1975) : une seule sphère ?", t: "Ian Hacking fait valoir que la description de Black ne décide pas entre deux hypothèses : deux sphères dans un espace euclidien, ou **une seule** sphère dans un espace courbe refermé sur lui-même, où l'on retrouverait la même sphère à deux kilomètres en faisant le tour. Aucune observation ne trancherait. Le cas ne réfute donc pas le principe : il montre seulement que deux descriptions sont équivalentes." },
            { titre: "Adams (1979) : l'eccéité primitive", t: "Robert Merrihew Adams accepte le cas et en tire que les choses ont une **eccéité** (*thisness*) primitive, une propriété d'être *cette chose-ci* qui ne se ramène à aucune qualité. Il appuie son argument sur un univers presque symétrique : si l'une des sphères avait une minuscule marque, elles seraient deux ; supprimer la marque ne devrait pas faire qu'elles fusionnent en une." },
            { titre: "Quine (1976) : la discernabilité faible", t: "Quine distingue des degrés. Deux objets sont **absolument** discernables si une propriété vraie de l'un est fausse de l'autre ; ils sont **faiblement** discernables si une relation **irréflexive** les relie (une relation que rien n'a avec soi-même). Les deux sphères sont faiblement discernables : chacune est à deux kilomètres de l'autre, et aucune n'est à deux kilomètres d'elle-même. Le principe sauvé en ce sens est plus faible, mais il n'est pas trivial." },
            { titre: "Kant : l'espace suffit", t: "Pour Kant déjà, deux choses semblables par tous leurs concepts sont deux si elles occupent deux lieux. Le cas de Black confirme son objection à Leibniz : la différence de lieu est une différence numérique qui ne passe par aucune qualité." },
          ],
        },
        {
          b: "rem",
          titre: "Pourquoi le débat compte : la théorie du faisceau",
          t: "Selon la **théorie du faisceau**, un objet n'est rien d'autre que l'ensemble de ses qualités, sans substrat qui les porte. Si un objet est un faisceau de qualités, deux objets qui ont les mêmes qualités sont le même faisceau, donc le même objet : la théorie du faisceau **implique** l'identité des indiscernables. Le cas de Black, s'il réussit, est donc aussi une objection contre elle, et un argument en faveur d'un substrat ou d'une eccéité. La théorie du faisceau et celle du substrat sont présentées dans le chapitre « Substance, accident, matière et forme » du domaine « Métaphysique ».",
        },
        {
          b: "retenir",
          t: [
            "Black (1952) : deux sphères indiscernables dans un univers vide ; si c'est possible, la version moyenne du principe est fausse.",
            "Réponses : une seule sphère dans un espace courbe (Hacking) ; eccéité primitive (Adams) ; discernabilité faible par une relation irréflexive (Quine).",
            "La théorie du faisceau implique le principe : le cas de Black la menace aussi.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "quantique",
      titre: "Le test des particules quantiques",
      blocs: [
        {
          b: "p",
          t: "Les sphères de Black sont imaginaires. La physique quantique fournit des cas réels qui ont relancé le débat. Les électrons d'une même espèce ont exactement la même masse, la même charge et le même spin total : ils sont qualitativement identiques par leurs propriétés intrinsèques. La version forte du principe est donc fausse pour eux, s'ils sont plusieurs.",
        },
        {
          b: "ex",
          titre: "Deux électrons dans un atome d'hélium",
          t: "Dans l'état fondamental de l'atome d'hélium, les deux électrons sont dans un état où l'on ne peut attribuer à aucun des deux une propriété qui ne soit pas aussi attribuée à l'autre : chacun a, avec la même probabilité, le spin « vers le haut » ou « vers le bas », et leur état d'ensemble est symétrique sous l'échange. Même leurs propriétés relationnelles semblent les mêmes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Discernabilité faible", t: "Simon Saunders (2003) applique la notion de Quine : les deux électrons sont reliés par une relation irréflexive (« avoir un spin opposé à »), donc ils sont faiblement discernables. Le principe, sous sa forme faible, résiste pour les fermions comme les électrons ; pour les bosons (comme les photons), la question reste discutée." },
            { titre: "Non-individualité", t: "D'autres (Steven French et Décio Krause, *Identity in Physics*, 2006) proposent que les particules quantiques ne sont pas des **individus** au sens ordinaire : on peut dire combien il y en a, mais non laquelle est laquelle. Il faudrait alors une théorie des collections d'objets sans identité individuelle." },
          ],
        },
        {
          b: "piege",
          titre: "Ne pas tirer trop vite de la physique une métaphysique",
          t: "La mécanique quantique admet plusieurs interprétations, et le formalisme ne dit pas à lui seul si les particules sont des individus. Ce que la physique montre sûrement, c'est que la version forte du principe (par les seules propriétés intrinsèques) ne vaut pas pour elles ; pour le reste, elle ouvre un débat philosophique plus qu'elle ne le clôt.",
        },
        {
          b: "retenir",
          t: [
            "Les électrons ont les mêmes propriétés intrinsèques : la version forte du principe est fausse s'ils sont plusieurs.",
            "Saunders : ils restent faiblement discernables ; French et Krause : ils ne sont peut-être pas des individus.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "definir",
      titre: "L'identité est-elle définissable ? Appartient-elle à la logique ?",
      blocs: [
        {
          b: "p",
          t: "Si l'identité des indiscernables était vraie, on pourrait **définir** l'identité par l'indiscernabilité : $a = b$ voudrait dire « $a$ et $b$ ont toutes leurs propriétés en commun ». C'est ce que font Whitehead et Russell dans les *Principia Mathematica* (1910, définition *13.01) : deux objets sont identiques s'ils satisfont les mêmes fonctions propositionnelles (de la bonne sorte).",
        },
        {
          b: "p",
          t: "Cette définition exige de pouvoir parler de **toutes** les propriétés, donc de quantifier sur les propriétés : elle se fait dans une logique du **second ordre**. Au premier ordre, où l'on ne quantifie que sur les objets, on ne peut pas dire « toutes les propriétés ». On montre alors que l'identité n'est en général **pas définissable** à partir des autres prédicats : il existe des structures où deux objets distincts satisfont exactement les mêmes formules sans $=$. C'est pourquoi la logique des prédicats prend $=$ comme un symbole primitif, avec ses propres règles.",
        },
        {
          b: "def",
          titre: "définir une relation",
          t: "Définir une relation dans un langage, c'est trouver une formule de ce langage, sans le symbole à définir, qui est vraie exactement des mêmes couples d'objets dans toute interprétation. L'identité n'est pas définissable au premier ordre par les autres prédicats : aucune formule sans $=$ ne la remplace dans toutes les structures.",
        },
        {
          b: "rem",
          titre: "La proposition de Quine",
          t: "Dans un langage qui ne contient qu'un nombre fini de prédicats, Quine propose une solution pratique : on peut écrire une formule qui dit « $x$ et $y$ ne sont distingués par aucun prédicat du langage » (aucun prédicat n'est vrai de l'un et faux de l'autre, ni dans ses relations avec un troisième). Cette relation se comporte comme l'identité pour tout ce que le langage peut dire. Si notre langage ne distingue pas deux objets, rien de ce que nous disons ne dépend de leur différence. C'est une identité **relative au langage**.",
        },
        {
          b: "h",
          t: "L'identité est-elle une notion logique ?",
        },
        {
          b: "p",
          t: "Les logiciens classent $=$ parmi les constantes logiques, au même titre que « et », « non », « tout ». Un critère proposé par Alfred Tarski (dans une conférence de 1966, publiée en 1986) justifie ce choix : une notion est logique si elle ne change pas quand on permute les objets du domaine, c'est-à-dire si elle ne fait aucune différence entre les objets particuliers. L'identité passe ce test : elle relie chaque objet à lui-même, quel qu'il soit. « Être rouge », non.",
        },
        {
          b: "retenir",
          t: [
            "Au second ordre, on peut définir l'identité par l'indiscernabilité (*Principia Mathematica*, *13.01).",
            "Au premier ordre, elle n'est pas définissable : on la prend comme symbole primitif.",
            "Quine : dans un langage fini, une identité relative au langage. Tarski : l'identité est logique, car invariante par permutation des objets.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "wittgenstein",
      titre: "Wittgenstein : peut-on se passer du signe d'identité ?",
      blocs: [
        {
          b: "p",
          t: "Dans le *Tractatus logico-philosophicus* (1921), Ludwig Wittgenstein soutient que le signe d'identité n'est pas une partie essentielle d'une notation logique. Il exprime l'identité de l'objet par l'**identité du signe**, non par un signe d'identité (proposition 5.53) : on n'écrit pas « $Rab ∧ a = b$ », on écrit « $Raa$ » ; et l'on emploie des signes différents pour des objets différents.",
        },
        {
          b: "p",
          t: "Il en tire une thèse frappante (5.5303) : dire de deux choses qu'elles sont identiques est un non-sens, et dire d'une chose qu'elle est identique à elle-même ne dit rien du tout. L'énoncé d'identité ne dit rien du monde : il dit seulement que deux signes sont employés pour la même chose, ce qui est une règle de notre langage.",
        },
        {
          b: "ex",
          titre: "Compter sans le signe =",
          t: [
            "Comment dire « il y a au moins deux philosophes » sans $=$ ? Avec l'identité, on écrit $∃x∃y(Px ∧ Py ∧ x ≠ y)$. Sans elle, Wittgenstein propose une convention : deux variables différentes désignent toujours deux objets différents. Alors « $∃x∃y(Px ∧ Py)$ » suffit à dire qu'il y en a au moins deux.",
            "Jaakko Hintikka (1956) a montré que cette convention, appelée **lecture exclusive** des variables, permet d'exprimer tout ce que la logique avec identité exprime. Le signe $=$ est donc éliminable, à condition de changer la manière de lire les variables.",
          ],
        },
        {
          b: "piege",
          titre: "La lecture exclusive change le sens des formules",
          t: "Dans la lecture ordinaire, $∃x∃y(Px ∧ Py)$ est vraie s'il y a **un seul** philosophe (on peut donner à $x$ et à $y$ la même valeur). Dans la lecture exclusive de Wittgenstein, la même suite de signes dit qu'il y en a au moins deux. On ne peut pas mélanger les deux conventions dans un même raisonnement.",
        },
        {
          b: "p",
          t: "La thèse de Wittgenstein a l'intérêt de montrer que l'identité est d'abord une affaire de **désignation** : la question « a est-il b ? » demande si deux signes désignent un seul objet. Elle laisse pourtant de côté ce que Frege voulait expliquer : pourquoi la découverte qu'un nom et un autre désignent le même objet peut être une connaissance précieuse (voir « Identité, nécessité et référence : de Frege à Kripke »).",
        },
        {
          b: "retenir",
          t: [
            "Wittgenstein (*Tractatus*, 5.53-5.5303) : identité de l'objet par identité du signe ; l'énoncé d'identité ne dit rien du monde.",
            "Lecture exclusive des variables : deux variables, deux objets. Hintikka (1956) : le signe $=$ devient éliminable.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "opacite",
      titre: "Contextes opaques et homme masqué",
      blocs: [
        {
          b: "p",
          t: "La loi de Leibniz vaut pour toute propriété exprimée dans un langage **extensionnel**, où seule compte la chose désignée. Mais nos langues contiennent des contextes où le remplacement d'un nom par un autre nom du même objet peut changer la vérité de la phrase. Quine les a appelés contextes **référentiellement opaques**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les guillemets", t: "« Cicéron » a sept lettres ; Cicéron est Tullius ; pourtant « Tullius » n'a pas sept lettres. La phrase parle du **nom**, non de l'homme : la substitution n'y vaut pas." },
            { titre: "Giorgione (Quine, 1953)", t: "Le peintre Giorgio Barbarelli était surnommé Giorgione (« le grand Georges ») à cause de sa taille. « Giorgione était ainsi appelé à cause de sa taille » est vrai ; « Barbarelli était ainsi appelé à cause de sa taille » est faux. Le mot « ainsi » renvoie au nom employé : le contexte est opaque." },
            { titre: "La croyance", t: "« Les Anciens croyaient que l'étoile du soir apparaît le soir » est vrai ; en remplaçant par « l'étoile du matin », c'est faux. Croire, savoir, espérer portent sur la chose **telle qu'on se la représente**." },
            { titre: "La nécessité", t: "« Nécessairement, 9 est plus grand que 7 » est vrai ; « nécessairement, le nombre des planètes est plus grand que 7 » ne l'est pas, bien que 9 ait été le nombre des planètes. Le traitement de ce cas est l'objet du chapitre « Identité, nécessité et référence : de Frege à Kripke »." },
          ],
        },
        {
          b: "h",
          t: "Le sophisme de l'homme masqué",
        },
        {
          b: "p",
          t: "Les mégariques, et notamment Eubulide de Milet (IVe siècle av. J.-C.), avaient inventé des énigmes pour embarrasser les dialecticiens. L'une d'elles, dite de l'**homme masqué** (ou du « voilé »), est un faux usage de la loi de Leibniz.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tu connais ton père. (prémisse)",
            "Tu ne connais pas cet homme masqué. (prémisse)",
            "Cet homme masqué est ton père. (prémisse)",
            "Donc tu connais et tu ne connais pas ton père. (conclusion apparente)",
          ],
        },
        {
          b: "p",
          t: "L'erreur est de traiter « être connu de toi » comme une propriété ordinaire de l'homme, qui passerait de l'un à l'autre par la loi de Leibniz. Or « tu ne connais pas cet homme masqué » veut dire « tu ne **reconnais** pas, sous ce masque, qui il est » : c'est une relation entre toi et une **manière de te présenter** l'homme, non une propriété de l'homme lui-même. Le contexte « tu connais… » est opaque. Si l'on formalise « connaître » comme un prédicat extensionnel, les trois prémisses deviennent contradictoires entre elles : c'est le signe que la formalisation est mauvaise, non que la logique est en défaut.",
        },
        {
          b: "rem",
          titre: "Une règle de prudence pour les arguments de non-identité",
          t: "Beaucoup d'arguments philosophiques ont la forme : « A a la propriété P, B ne l'a pas, donc A n'est pas B ». Avant de les accepter, il faut vérifier que P n'est pas une propriété **épistémique** (être connu, être conçu, être imaginable sans…). L'argument « je peux douter de l'existence de mon corps, je ne peux pas douter de mon existence, donc je ne suis pas mon corps » a souvent été critiqué pour cette raison : « pouvoir être mis en doute » ressemble beaucoup à « être reconnu sous un masque ». Le débat sur la valeur de cet argument est exposé dans le chapitre « Âme, corps et dualisme » du domaine « Philosophie de l'esprit ».",
        },
        {
          b: "retenir",
          t: [
            "Contextes opaques : citation, « ainsi appelé » (Giorgione), croyance, savoir, nécessité.",
            "L'homme masqué (Eubulide) : « connaître » n'est pas une propriété extensionnelle ; la loi de Leibniz ne s'y applique pas.",
            "Dans un argument de non-identité, vérifier que la propriété invoquée n'est pas épistémique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "compter",
      titre: "Compter suppose un concept",
      blocs: [
        {
          b: "p",
          t: "Compter, c'est dire combien il y a d'objets **différents** : l'identité est au cœur du nombre. Mais combien y a-t-il de choses sur cette table ? La question n'a pas de réponse tant qu'on ne dit pas **quelles** choses on compte.",
        },
        {
          b: "ex",
          titre: "Frege, Les Fondements de l'arithmétique (1884), § 22 et § 46",
          t: [
            "Devant un même tas de cartes, je peux dire « voici un jeu de cartes » ou « voici cinquante-deux cartes ». Devant l'*Iliade*, « un poème », « vingt-quatre chants » ou « un grand nombre de vers ». Le tas n'a pas changé : j'ai changé le **concept** sous lequel je le compte.",
            "Frege en tire que le nombre n'est pas une propriété des choses, comme la couleur, mais qu'il est attribué à un **concept** : dire « il y a quatre chevaux devant la voiture de l'empereur », c'est attribuer le nombre quatre au concept « cheval devant la voiture de l'empereur ».",
          ],
        },
        {
          b: "p",
          t: "Les concepts qui permettent de compter (« carte », « cheval », « poème ») ont un trait commun : ils disent ce qui compte comme **un** objet de cette sorte, et quand deux objets de cette sorte sont le même. « Rouge » ou « eau » ne le permettent pas : on ne sait pas combien il y a de « rouges » sur un tableau. Les philosophes appellent les premiers des concepts **sortaux** ; leur rôle dans les questions d'identité (« le même quoi ? ») est étudié dans le chapitre « Identité relative, identité floue et critères d'identité ». Les quantificateurs numériques eux-mêmes (« au moins deux », « exactement un ») sont dans le chapitre « L'identité et le dénombrement » de la logique.",
        },
        {
          b: "retenir",
          t: [
            "Compter, c'est compter des objets différents : l'identité est au cœur du nombre.",
            "Frege : le nombre est attribué à un concept (un jeu de cartes, cinquante-deux cartes).",
            "Seuls certains concepts (sortaux) permettent de compter.",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "lois-pensee",
      titre: "Le principe d'identité et les « lois de la pensée »",
      blocs: [
        {
          b: "p",
          t: "Les manuels de logique du XIXe siècle présentaient trois « lois de la pensée » : le principe d'**identité** (A est A), le principe de **non-contradiction** (rien n'est à la fois A et non-A) et le principe du **tiers exclu** (toute chose est A ou non-A). L'histoire de ces formules est plus complexe que leur présentation scolaire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "Aristote tient le principe de **non-contradiction** pour le plus ferme de tous : il est impossible que le même attribut appartienne et n'appartienne pas au même sujet, en même temps et sous le même rapport (*Métaphysique*, Γ 3). Il ne formule pas de « principe d'identité » à part." },
            { titre: "Les falāsifa et les mutakallimūn", t: "Ils rangent parmi les vérités premières, évidentes par elles-mêmes (*awwaliyyāt*), des énoncés comme « le tout est plus grand que la partie » ou « deux contradictoires ne sont pas vraies ensemble ». Avicenne fait de l'impossibilité de la contradiction le principe auquel toute démonstration se ramène, et qu'on ne démontre pas." },
            { titre: "Locke et Leibniz", t: "Locke cite « ce qui est, est » comme exemple de maxime **vaine** (*trifling*), qui n'apprend rien (*Essai*, IV, 7-8). Leibniz, au contraire, appelle principe d'identité la source de toutes les vérités de raison : une vérité nécessaire est celle dont la négation implique contradiction, et qu'on ramène à des identités par l'analyse." },
            { titre: "Hegel", t: "Hegel juge la formule « A = A » vide : une identité qui exclut toute différence n'est qu'une tautologie. La vraie identité, pour lui, contient la différence (*Science de la logique*, 1812-1816). Sa critique vise l'identité abstraite, non la loi logique." },
          ],
        },
        {
          b: "p",
          t: "En logique moderne, la formule « A est A » se dit de deux manières, qu'il ne faut pas confondre. Pour les **objets** : $∀x(x = x)$, la réflexivité de l'identité. Pour les **propositions** : « si p, alors p », une tautologie du calcul propositionnel. Ni l'une ni l'autre n'est la non-contradiction, et aucune des trois n'est un principe dont on déduirait les autres : ce sont des lois parmi d'autres d'un même système.",
        },
        {
          b: "piege",
          titre: "« Le principe d'identité interdit le changement »",
          t: "On lit parfois que « A est A » interdit à une chose de changer, puisqu'elle devrait rester A. C'est une confusion : le principe dit que toute chose est identique à elle-même, non qu'elle garde ses qualités. Le chêne qui était un gland est identique à lui-même à chaque instant ; la question de savoir s'il est le même que le gland est celle de la persistance, que le principe ne tranche pas (voir « Changer et durer : persistance, navire de Thésée et constitution »).",
        },
        {
          b: "retenir",
          t: [
            "Trois « lois de la pensée » : identité, non-contradiction, tiers exclu ; formules scolaires du XIXe siècle.",
            "Aristote et Avicenne : la non-contradiction est le principe le plus ferme, indémontrable.",
            "« A est A » : réflexivité de l'identité (objets) ou tautologie « si p, alors p » (propositions) ; elle n'interdit pas le changement.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["deux-principes"], type: "qcm", question: "Lequel de ces principes est une loi logique, valide pour toutes les propriétés exprimables ?",
      options: [
        o("L'indiscernabilité des identiques : si a = b, ce qui est vrai de a est vrai de b", "C'est la loi de Leibniz au sens strict, démontrée en logique des prédicats.", true),
        o("L'identité des indiscernables : si a et b ont les mêmes propriétés, a = b", "C'est un principe métaphysique, contesté, que la logique ne démontre pas."),
        o("Le principe de raison suffisante", "C'est un principe métaphysique de Leibniz, non une loi logique."),
        o("Le principe selon lequel la ressemblance est transitive", "La ressemblance n'est pas transitive."),
      ] },
    { id: "e02", niveau: 1, notions: ["proprietes"], type: "vraifaux", affirmation: "L'identité est une relation un-un : rien ne peut être identique à deux choses distinctes.", juste: true,
      pourquoi: "Si a = b et a = c, par symétrie et transitivité b = c : les deux « choses » n'en font qu'une." },
    { id: "e03", niveau: 1, notions: ["leibniz"], type: "qcm", question: "Quel principe Leibniz invoque-t-il pour soutenir qu'il n'existe pas deux choses parfaitement semblables ?",
      options: [
        o("Le principe de raison suffisante", "Dieu n'aurait aucune raison de placer l'une ici et l'autre là : un tel choix sans raison est impossible pour un être sage.", true),
        o("Le principe de non-contradiction", "Deux choses semblables ne sont pas contradictoires : c'est pourquoi Leibniz a besoin d'un autre principe."),
        o("Le principe du tiers exclu", "Il ne porte pas sur la ressemblance entre choses."),
        o("L'observation des feuilles de Herrenhausen", "Ce n'est qu'une illustration : la raison du principe est la raison suffisante."),
      ] },
    { id: "e04", niveau: 1, notions: ["black"], type: "qcm", question: "Que contient l'univers imaginé par Max Black (1952) ?",
      options: [
        o("Deux sphères de fer exactement semblables, à distance l'une de l'autre, et rien d'autre", "C'est le cas qu'il oppose au principe de l'identité des indiscernables.", true),
        o("Deux feuilles d'un jardin", "Ce sont les feuilles de Leibniz."),
        o("Un navire dont on change les planches", "C'est le navire de Thésée."),
        o("Un homme masqué", "C'est l'énigme d'Eubulide."),
      ] },
    { id: "e05", niveau: 1, notions: ["opacite"], type: "vraifaux", affirmation: "« Cicéron a sept lettres » est faux, mais « “Cicéron” a sept lettres » est vrai, et l'on ne peut pas y remplacer « Cicéron » par « Tullius ».", juste: true,
      pourquoi: "Dans la seconde phrase, on parle du nom, non de l'homme : la citation crée un contexte opaque. « “Tullius” a sept lettres » est faux." },
    { id: "e06", niveau: 1, notions: ["compter"], type: "qcm", question: "Selon Frege, devant un même tas de cartes, je peux dire « un jeu » ou « cinquante-deux cartes ». Qu'est-ce qui a changé ?",
      options: [
        o("Le concept sous lequel je compte", "Le nombre est attribué à un concept (« jeu de cartes », « carte »), non au tas lui-même.", true),
        o("Le tas de cartes", "Le tas n'a pas changé."),
        o("Le nombre de cartes", "Il y a toujours cinquante-deux cartes."),
        o("La couleur des cartes", "La couleur n'a rien à voir avec le compte."),
      ] },
    { id: "e07", niveau: 1, notions: ["lois-pensee"], type: "qcm", question: "Quel principe Aristote tient-il pour le plus ferme de tous (*Métaphysique*, Γ 3) ?",
      options: [
        o("Le principe de non-contradiction", "Il est impossible que le même attribut appartienne et n'appartienne pas au même sujet, en même temps et sous le même rapport.", true),
        o("Le principe d'identité « A est A »", "Aristote ne formule pas de principe d'identité séparé."),
        o("Le principe de raison suffisante", "C'est un principe de Leibniz."),
        o("Le principe de l'identité des indiscernables", "C'est aussi un principe de Leibniz."),
      ] },
    { id: "e08", niveau: 1, notions: ["wittgenstein"], type: "qcm", question: "Comment Wittgenstein propose-t-il d'exprimer l'identité de l'objet (*Tractatus*, 5.53) ?",
      options: [
        o("Par l'identité du signe : un même signe pour un même objet, des signes différents pour des objets différents", "Le signe « = » devient superflu.", true),
        o("Par un signe d'identité plus précis", "C'est précisément ce qu'il refuse."),
        o("Par une liste de toutes les propriétés de l'objet", "Ce serait la définition du second ordre, qu'il n'adopte pas."),
        o("Par un nom propre unique pour chaque propriété", "Ce n'est pas sa proposition."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["deux-principes"], type: "validite", premisses: ["a = b", "Fa"], conclusion: "Fb",
      explication: "Valide : c'est l'indiscernabilité des identiques. Si a et b ne sont qu'un objet, ce qui est vrai de l'un l'est de l'autre." },
    { id: "e10", niveau: 2, notions: ["deux-principes"], type: "validite", premisses: ["Fa", "¬Fb"], conclusion: "a ≠ b",
      explication: "Valide : la loi de Leibniz prise à rebours. Une propriété que l'un a et que l'autre n'a pas prouve qu'ils sont deux." },
    { id: "e11", niveau: 2, notions: ["deux-principes"], type: "validite", premisses: ["Fa", "Fb", "Ga", "Gb"], conclusion: "a = b",
      explication: "Invalide : deux objets peuvent partager deux propriétés (ou mille) sans être identiques. Un domaine à deux éléments, tous deux F et G, donne un contre-modèle." },
    { id: "e12", niveau: 2, notions: ["proprietes"], type: "validite", premisses: ["a ≠ b", "b ≠ c"], conclusion: "a ≠ c",
      explication: "Invalide : la différence n'est pas transitive. Si c est le même objet que a, les deux prémisses sont vraies et la conclusion fausse." },
    { id: "e13", niveau: 2, notions: ["versions"], type: "qcm", question: "Pourquoi la version « triviale » de l'identité des indiscernables ne dit-elle rien sur le monde ?",
      options: [
        o("Parce qu'elle compte des propriétés comme « être identique à a », que b n'a pas dès que b ≠ a", "Le principe devient vrai par définition, sans contenu.", true),
        o("Parce qu'elle ne compte que les propriétés intrinsèques", "C'est la version forte, qui a un contenu (et qui est probablement fausse)."),
        o("Parce qu'elle est contradictoire", "Elle n'est pas contradictoire : elle est vraie mais vide."),
        o("Parce qu'elle ne vaut que pour Dieu", "Elle vaut pour tous les objets."),
      ] },
    { id: "e14", niveau: 2, notions: ["versions", "quantique"], type: "vraifaux", affirmation: "Deux électrons ont la même masse, la même charge et le même spin total : s'ils sont deux, la version forte de l'identité des indiscernables est fausse.", juste: true,
      pourquoi: "La version forte ne compte que les propriétés intrinsèques ; deux électrons les ont toutes en commun. S'ils sont deux objets, la version forte est réfutée." },
    { id: "e15", niveau: 2, notions: ["leibniz"], type: "qcm", question: "Que répond Clarke à l'argument de Leibniz ?",
      options: [
        o("Que la volonté de Dieu peut choisir entre deux possibles égaux sans raison qui la détermine", "Pour Clarke, c'est la marque même de la liberté divine ; deux parties de l'espace peuvent être parfaitement semblables.", true),
        o("Que les feuilles de Herrenhausen sont toutes semblables", "Ce n'est pas son argument."),
        o("Que l'espace n'est que l'ordre des coexistants", "C'est la thèse de Leibniz, non celle de Clarke."),
        o("Que l'identité est une fiction", "C'est la thèse de Hume sur l'identité à travers le changement."),
      ] },
    { id: "e16", niveau: 2, notions: ["opacite"], type: "qcm", question: "« Giorgione était ainsi appelé à cause de sa taille » est vrai, « Barbarelli était ainsi appelé à cause de sa taille » est faux, alors que Giorgione est Barbarelli. Pourquoi ?",
      options: [
        o("Parce que « ainsi » renvoie au nom employé : le contexte est opaque", "La phrase parle du surnom autant que de l'homme ; la substitution n'y vaut pas.", true),
        o("Parce que Giorgione et Barbarelli sont deux peintres", "C'est le même peintre."),
        o("Parce que la loi de Leibniz est fausse", "Elle vaut dans les contextes extensionnels ; ici le contexte ne l'est pas."),
        o("Parce que la taille de Giorgione a changé", "Le problème vient du mot « ainsi », non d'un changement."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["black"], type: "qcm", question: "Quelle est la réponse de Ian Hacking (1975) au cas de Black ?",
      options: [
        o("La description ne distingue pas deux sphères dans un espace euclidien d'une seule sphère dans un espace courbe refermé sur lui-même", "Aucune observation ne trancherait : le cas ne réfute donc pas le principe.", true),
        o("Les sphères ont une eccéité primitive", "C'est la réponse d'Adams."),
        o("Les sphères sont faiblement discernables", "C'est l'idée de Quine."),
        o("Les sphères n'existent pas", "Hacking ne nie pas qu'on puisse décrire le cas ; il en conteste l'interprétation."),
      ] },
    { id: "e18", niveau: 3, notions: ["black"], type: "qcm", question: "Deux objets sont « faiblement discernables » au sens de Quine si :",
      options: [
        o("une relation irréflexive les relie", "Être à deux kilomètres de l'autre : aucune sphère n'est à deux kilomètres d'elle-même.", true),
        o("ils ont une propriété intrinsèque différente", "Ce serait une discernabilité absolue."),
        o("ils ont des noms différents", "Les noms ne sont pas des propriétés des objets."),
        o("ils sont au même endroit", "Ce n'est pas la définition."),
      ] },
    { id: "e19", niveau: 3, notions: ["black"], type: "vraifaux", affirmation: "La théorie du faisceau (un objet n'est que l'ensemble de ses qualités) implique l'identité des indiscernables.", juste: true,
      pourquoi: "Deux objets qui ont les mêmes qualités seraient le même faisceau, donc le même objet. C'est pourquoi le cas de Black menace aussi la théorie du faisceau." },
    { id: "e20", niveau: 3, notions: ["definir"], type: "qcm", question: "Pourquoi ne peut-on pas définir l'identité au premier ordre par « a et b ont toutes leurs propriétés en commun » ?",
      options: [
        o("Parce que le premier ordre ne quantifie pas sur les propriétés", "Dire « toutes les propriétés » demande une logique du second ordre.", true),
        o("Parce que l'identité n'existe pas au premier ordre", "Elle existe, comme symbole primitif."),
        o("Parce que les propriétés sont toujours fausses", "Cela n'a pas de sens."),
        o("Parce que deux objets ont toujours des propriétés différentes", "C'est justement ce qui est en question."),
      ] },
    { id: "e21", niveau: 3, notions: ["definir"], type: "qcm", question: "Selon le critère proposé par Tarski, pourquoi l'identité est-elle une notion logique ?",
      options: [
        o("Parce qu'elle ne change pas quand on permute les objets du domaine", "Elle relie chaque objet à lui-même, quel qu'il soit : elle ne distingue aucun objet particulier.", true),
        o("Parce qu'elle est définissable par les autres prédicats", "Elle ne l'est pas au premier ordre."),
        o("Parce qu'elle est transitive", "« Être plus grand que » est transitive sans être logique."),
        o("Parce qu'elle est connue a priori", "Ce n'est pas le critère de Tarski."),
      ] },
    { id: "e22", niveau: 3, notions: ["wittgenstein"], type: "vraifaux", affirmation: "Dans la lecture ordinaire des variables, la formule $∃x∃y(Px ∧ Py)$ dit qu'il y a au moins deux objets P.", juste: false,
      pourquoi: "Dans la lecture ordinaire, x et y peuvent prendre la même valeur : un seul objet P suffit. C'est dans la lecture exclusive de Wittgenstein et Hintikka que la formule dit « au moins deux »." },
    { id: "e23", niveau: 3, notions: ["wittgenstein"], type: "formaliser", phrase: "Il y a au moins deux philosophes.", dictionnaire: { P: "x est philosophe" }, attendue: "∃x∃y(Px ∧ Py ∧ x ≠ y)",
      explication: "Dans la lecture ordinaire, il faut ajouter $x ≠ y$ ; dans la lecture exclusive de Wittgenstein, $∃x∃y(Px ∧ Py)$ suffirait." },
    { id: "e24", niveau: 3, notions: ["compter"], type: "nombre", question: "Une étagère porte trois exemplaires du même roman, et deux exemplaires d'un recueil de poèmes. Combien y a-t-il d'œuvres différentes sur l'étagère ?", reponse: 2,
      pourquoi: "On compte les œuvres (les types), non les exemplaires (les occurrences) : un roman et un recueil, soit deux œuvres, pour cinq exemplaires." },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["opacite"], type: "validite", premisses: ["Cp", "m = p"], conclusion: "Cm",
      explication: "Valide en logique des prédicats : si C (« tu connais x ») était une propriété ordinaire, la loi de Leibniz donnerait la conclusion. Dans l'énigme de l'homme masqué, la conclusion est fausse : c'est donc que « connaître » n'est pas une propriété extensionnelle de la chose connue." },
    { id: "e26", niveau: 4, notions: ["opacite"], type: "qcm", question: "Où est l'erreur du sophisme de l'homme masqué ?",
      options: [
        o("« Tu ne connais pas cet homme masqué » porte sur la manière dont l'homme se présente à toi, non sur l'homme lui-même", "Le contexte « tu connais » est opaque : la loi de Leibniz ne s'y applique pas.", true),
        o("L'homme masqué n'est pas ton père", "C'est une prémisse du sophisme ; elle peut être vraie."),
        o("La loi de Leibniz est fausse", "Elle vaut pour les propriétés extensionnelles."),
        o("On ne peut jamais connaître son père", "Rien ne l'interdit."),
      ] },
    { id: "e27", niveau: 4, notions: ["opacite"], type: "qcm", question: "« Je peux douter de l'existence de mon corps ; je ne peux pas douter de la mienne ; donc je ne suis pas mon corps. » Quelle objection l'analyse de l'homme masqué permet-elle de faire ?",
      options: [
        o("« Pouvoir être mis en doute » est une propriété épistémique, qui peut ne pas suivre la chose d'une désignation à l'autre", "Comme « être reconnu sous un masque », elle dépend de la manière de se représenter la chose.", true),
        o("Le corps n'existe pas", "L'objection ne porte pas sur l'existence du corps."),
        o("On ne peut douter de rien", "L'objection n'exige pas de nier le doute."),
        o("L'argument est valide en toute circonstance", "C'est justement ce que l'objection conteste."),
      ] },
    { id: "e28", niveau: 4, notions: ["leibniz", "lois-pensee"], type: "qcm", question: "Quel débat du kalām est voisin de la querelle de Leibniz et de Clarke ?",
      options: [
        o("La prépondérance sans facteur de prépondérance (*tarjīḥ bi-lā murajjiḥ*) : une volonté peut-elle choisir entre des possibles égaux ?", "Les ashʿarites, comme Clarke, attribuent à la volonté divine le pouvoir de spécifier l'un des possibles égaux.", true),
        o("Le débat sur la création du Coran", "Il porte sur la parole divine, non sur le choix entre égaux."),
        o("Le débat sur l'imamat", "Il porte sur l'autorité politique."),
        o("Le débat sur les noms divins", "Il ne porte pas sur le choix entre possibles égaux."),
      ] },
    { id: "e29", niveau: 4, notions: ["quantique"], type: "qcm", question: "Selon la position de French et Krause (2006), les particules quantiques :",
      options: [
        o("ne sont peut-être pas des individus : on peut dire combien il y en a, non laquelle est laquelle", "Il faudrait une théorie de collections d'objets sans identité individuelle.", true),
        o("sont toujours absolument discernables", "Leur égalité de propriétés intrinsèques l'exclut."),
        o("n'existent pas", "Elles ne nient pas leur existence."),
        o("ont chacune une eccéité primitive", "C'est plutôt l'idée d'Adams, dans un autre contexte."),
      ] },
    { id: "e30", niveau: 4, notions: ["proprietes"], type: "qcm", question: "Dans le cas de la fission, une chose se divise en deux continuateurs également bons. Pourquoi ne peut-on pas dire qu'elle est identique à chacun ?",
      options: [
        o("Parce que, par symétrie et transitivité, les deux continuateurs seraient identiques entre eux, alors qu'ils sont deux", "L'identité est un-un.", true),
        o("Parce que l'identité n'est pas réflexive", "Elle l'est."),
        o("Parce que les continuateurs n'existent pas", "Ils existent par hypothèse."),
        o("Parce que l'identité admet des degrés", "Elle n'en admet pas."),
      ] },
    { id: "e31", niveau: 4, notions: ["definir"], type: "qcm", question: "Que propose Quine pour un langage qui ne contient qu'un nombre fini de prédicats ?",
      options: [
        o("Une relation qui dit que x et y ne sont distingués par aucun prédicat du langage, et qui se comporte comme l'identité pour tout ce que le langage peut dire", "C'est une identité relative au langage.", true),
        o("De supprimer tous les prédicats", "Ce n'est pas sa proposition."),
        o("De quantifier sur les propriétés", "Ce serait passer au second ordre."),
        o("D'admettre une eccéité primitive", "C'est la position d'Adams."),
      ] },
    { id: "e32", niveau: 4, notions: ["lois-pensee"], type: "vraifaux", affirmation: "Le principe « A est A » interdit à une chose de changer de qualités.", juste: false,
      pourquoi: "Il dit que toute chose est identique à elle-même, non qu'elle garde ses qualités. Savoir si le chêne est le même que le gland est la question de la persistance, que le principe ne tranche pas." },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["deux-principes"], type: "formaliser", phrase: "Si Vénus est l'étoile du soir et que Vénus est une planète, alors l'étoile du soir est une planète.", dictionnaire: { a: "Vénus", b: "l'étoile du soir", P: "x est une planète" }, attendue: "(a = b ∧ Pa) → Pb" },
    { id: "e34", niveau: 5, notions: ["proprietes"], type: "validite", premisses: ["a = b", "a = c"], conclusion: "b = c",
      explication: "Valide : par symétrie, b = a ; par transitivité avec a = c, b = c. C'est pourquoi rien n'est identique à deux choses distinctes." },
    { id: "e35", niveau: 5, notions: ["black", "versions"], type: "qcm", question: "Dans l'univers de Black, chaque sphère est « à deux kilomètres d'une sphère de fer ». Quelle version du principe cette propriété relationnelle laisse-t-elle en échec ?",
      options: [
        o("La version moyenne : même avec les propriétés relationnelles, les sphères restent indiscernables", "Chacune a exactement les mêmes relations aux autres choses ; seule une relation irréflexive (la discernabilité faible) les sépare.", true),
        o("La version triviale", "Avec « être identique à a », le principe serait sauvé, mais sans contenu."),
        o("L'indiscernabilité des identiques", "Elle n'est pas en cause : les sphères ne sont pas identiques."),
        o("Aucune version", "Si le cas est possible, la version moyenne est réfutée."),
      ] },
    { id: "e36", niveau: 5, notions: ["opacite"], type: "qcm", question: "Les Anciens croyaient que l'étoile du soir apparaît le soir. L'étoile du soir est l'étoile du matin. Peut-on conclure qu'ils croyaient que l'étoile du matin apparaît le soir ?",
      options: [
        o("Non : « croire que » crée un contexte opaque, où la substitution de noms coréférents peut changer la vérité", "Ils ne savaient pas que les deux noms désignaient le même astre.", true),
        o("Oui, par la loi de Leibniz", "La loi vaut pour les propriétés extensionnelles ; croire porte sur la chose telle qu'on se la représente."),
        o("Oui, parce que l'étoile du matin est la même que l'étoile du soir", "L'identité est vraie, mais elle ne se transmet pas à l'intérieur de la croyance."),
        o("Non, parce que l'étoile du matin n'est pas l'étoile du soir", "Elle l'est : c'est Vénus."),
      ] },
    { id: "e37", niveau: 5, notions: ["leibniz", "versions"], type: "qcm", question: "Leibniz dit qu'il n'y a pas deux substances qui diffèrent « *solo numero* ». Que veut dire l'expression ?",
      options: [
        o("Par le nombre seulement, sans aucune différence de qualités", "Pour Leibniz, toute différence numérique s'accompagne d'une différence qualitative interne.", true),
        o("Par une seule qualité", "*Solo numero* veut dire « seulement par le nombre »."),
        o("Par leur nom seulement", "Il ne s'agit pas des noms."),
        o("Par leur lieu seulement", "C'est la thèse de Kant contre Leibniz : la différence de lieu suffit."),
      ] },
    { id: "e38", niveau: 5, notions: ["compter", "wittgenstein"], type: "formaliser", phrase: "Il y a exactement un soleil.", dictionnaire: { S: "x est un soleil" }, attendue: "∃x(Sx ∧ ∀y(Sy → y = x))",
      explication: "« Au moins un » ($∃x Sx$) et « au plus un » (tout soleil est identique à lui) : l'identité sert à exprimer l'unicité." },
    { id: "e39", niveau: 5, notions: ["lois-pensee", "definir"], type: "qcm", question: "En logique moderne, « A est A » peut s'entendre de deux façons. Lesquelles ?",
      options: [
        o("$∀x(x = x)$ pour les objets, et « si p, alors p » pour les propositions", "La réflexivité de l'identité et une tautologie du calcul propositionnel ; ni l'une ni l'autre n'est la non-contradiction.", true),
        o("La non-contradiction et le tiers exclu", "Ce sont deux autres lois."),
        o("La transitivité et la symétrie", "Ce sont deux propriétés de l'identité, non des lectures de « A est A »."),
        o("La raison suffisante et l'identité des indiscernables", "Ce sont des principes métaphysiques de Leibniz."),
      ] },
    { id: "e40", niveau: 5, notions: ["black", "quantique"], type: "qcm", question: "Quel point commun ont le cas des sphères de Black et celui des deux électrons d'un atome d'hélium ?",
      options: [
        o("Dans les deux, des objets apparemment distincts ne se distinguent par aucune propriété intrinsèque, et une relation irréflexive peut seule les séparer", "C'est pourquoi la discernabilité faible (Quine, Saunders) a été proposée dans les deux cas.", true),
        o("Dans les deux, il s'agit d'objets imaginaires", "Les électrons sont réels ; les sphères sont imaginaires."),
        o("Dans les deux, l'identité des indiscernables est démontrée", "Les deux cas la mettent au contraire en difficulté."),
        o("Dans les deux, les objets changent avec le temps", "La question n'est pas celle du changement."),
      ] },
  ],
};
