import type { Chapitre } from "../types";
import type { Modele } from "../types-arguments";

/*
 * Dans ce chapitre, les concepts s'écrivent en italique et en toutes lettres (*Humain ⊓ ∃aEnfant.Médecin*) : le
 * langage des formules du cours (la logique propositionnelle) ne lit pas ⊓, ⊔, ∃R.C ni ∀R.C.
 */

/** Une petite famille : alice est la mère de bob et de carl ; bob et dora sont les parents d'eva. */
const famille: Modele = {
  domaine: ["alice", "bob", "carl", "dora", "eva"],
  concepts: { Femme: ["alice", "dora", "eva"], Médecin: ["bob", "carl"], Musicien: ["carl", "eva"] },
  roles: { aEnfant: [["alice", "bob"], ["alice", "carl"], ["bob", "eva"], ["dora", "eva"]] },
};

/** Un service d'hôpital : des médecins, des infirmiers, des patients et le rôle « soigne ». */
const hopital: Modele = {
  domaine: ["m1", "m2", "i1", "p1", "p2", "p3"],
  concepts: { Médecin: ["m1", "m2"], Infirmier: ["i1"], Patient: ["p1", "p2", "p3"], Grave: ["p2"] },
  roles: { soigne: [["m1", "p1"], ["m1", "p2"], ["m2", "p3"], ["i1", "p2"], ["i1", "p3"]] },
};

/** Un petit réseau d'amitiés. */
const amis: Modele = {
  domaine: ["a", "b", "c", "d"],
  concepts: { Joueur: ["a", "c"], Sportif: ["b", "c", "d"] },
  roles: { ami: [["a", "b"], ["b", "a"], ["b", "c"], ["c", "c"]] },
};

export const concepts: Chapitre = {
  id: "concepts",
  titre: "Concepts, rôles, individus",
  resume:
    "D'où viennent les logiques de description (réseaux sémantiques, frames, KL-ONE) ; les concepts, les rôles et les individus ; les constructeurs d'ALC ; traduire une phrase française en concept.",
  notions: [
    { id: "kr", nom: "La représentation des connaissances : buts et exigences" },
    { id: "reseaux", nom: "Les réseaux sémantiques (Quillian)" },
    { id: "frames", nom: "Les frames de Minsky et leurs limites" },
    { id: "klone", nom: "KL-ONE (Brachman) et la naissance des logiques de description" },
    { id: "vocabulaire-dl", nom: "Le nom « logique de description » (ex-logiques terminologiques)" },
    { id: "usages-dl", nom: "À quoi servent les logiques de description" },
    { id: "vocabulaire", nom: "Concepts atomiques, rôles et individus" },
    { id: "top-bot", nom: "Les concepts ⊤ et ⊥" },
    { id: "bool", nom: "Les constructeurs booléens : ¬, ⊓, ⊔" },
    { id: "quant", nom: "Les restrictions de rôle : ∃R.C et ∀R.C" },
    { id: "syntaxe", nom: "Grammaire, priorités, sous-concepts, profondeur de rôles" },
    { id: "conventions-dl", nom: "Conventions d'écriture et priorité ⊓/⊔ (neveu riche)" },
    { id: "definissable", nom: "Constructeurs interdéfinissables : les bases d'ALC" },
    { id: "trad", nom: "Traduire une phrase française en concept" },
    { id: "limites", nom: "Ce qu'ALC ne dit pas : nombre, converse, composition" },
    { id: "alc-nom", nom: "AL, ALC et la nomenclature des lettres" },
    { id: "signes-dl", nom: "∃R.C face à ∃x ; ¬, ⊤, ⊥ de concepts face à ceux des phrases" },
  ],
  sections: [
    /* ------------------------------------------------------------------ */
    {
      id: "kr",
      titre: "Représenter des connaissances pour raisonner",
      blocs: [
        {
          b: "p",
          t: "Un programme qui doit « savoir » quelque chose (qu'un chat est un animal, qu'une mère est une femme qui a un enfant, qu'un médicament interdit à un patient allergique ne doit pas lui être prescrit) a besoin que ce savoir soit écrit quelque part, dans une forme qu'il peut manipuler. C'est l'objet de la **représentation des connaissances**, une branche de l'intelligence artificielle. Les logiques de description sont l'une de ses réussites les plus durables : ce sont des langages formels, à la sémantique précise, dont les raisonnements sont décidables, et qui fournissent aujourd'hui la logique des **ontologies** du web sémantique et de la biomédecine.",
        },
        {
          b: "def",
          titre: "représentation des connaissances",
          t: [
            "Un formalisme de représentation des connaissances se juge sur trois exigences, que les débuts de la discipline ont mises du temps à concilier :",
            "- une **syntaxe** : on sait écrire les connaissances, sans ambiguïté ;\n- une **sémantique** : on sait dire dans quel monde ce qu'on a écrit est vrai, donc ce que veulent dire les mots du système ;\n- des **services d'inférence** : on sait tirer mécaniquement des conséquences, et savoir *combien ça coûte* (décidabilité, complexité).",
          ],
        },
        {
          b: "p",
          t: "Les logiques de description se placent entre deux extrêmes. La logique du premier ordre dit tout, mais elle est indécidable (voir le chapitre « Décidabilité et calculabilité » de la métathéorie) : aucun programme ne peut savoir à coup sûr si une conclusion découle de ses prémisses. Les bases de données interrogent vite, mais elles ne savent pas raisonner. Les logiques de description cherchent le **bon compromis** : un langage assez expressif pour décrire des domaines riches, assez restreint pour que le raisonnement soit décidable.",
        },
        {
          b: "histoire",
          titre: "Aristote, Porphyre et l'arbre des genres",
          t: [
            "L'idée de ranger les concepts du plus général au plus particulier est bien plus ancienne que l'informatique. Dans l'*Isagoge* (IIIᵉ siècle), Porphyre ordonne les êtres en « genres » et en « espèces » : la substance se divise en corporelle et incorporelle, la corporelle en animée et inanimée, l'animée en sensible et non sensible, et ainsi de suite jusqu'à l'homme. On définit une espèce par son **genre prochain** et sa **différence spécifique** : l'homme est un animal doué de raison.",
            "La tradition arabe du manṭiq reprend ce schéma : un **ḥadd** (définition) est composé d'un **jins** (genre) et d'une **faṣl** (différence). Voir les chapitres « Les cinq universaux » et « La définition » de la logique du manṭiq. Une définition de logique de description a exactement cette forme : *Humain ≡ Animal ⊓ Raisonnable*, où ⊓ joint le genre et la différence. C'est ce qui fait de ces logiques les héritières directes de la tradition des classifications.",
          ],
        },
        {
          b: "rem",
          titre: "À quoi servent les logiques de description",
          t: [
            "On retient quatre atouts. Une **sémantique claire** et bien définie. Des tâches de raisonnement **décidables** : plus difficiles qu'en logique propositionnelle, puisqu'on y est plus expressif, mais plus faciles qu'au premier ordre. Des **applications** variées : les bases de données (un schéma entité-relation se traduit en logique de description), le web sémantique (OWL) et le génie logiciel (un diagramme de classes UML se lit comme un ensemble d'axiomes de TBox). Enfin une **famille** de logiques où l'on règle l'expressivité contre la complexité.",
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "histoire",
      titre: "Des réseaux sémantiques à KL-ONE",
      blocs: [
        {
          b: "p",
          t: "L'histoire des logiques de description est celle d'une **mise en ordre** : des formalismes intuitifs, puissants mais flous, ont été progressivement précisés jusqu'à devenir des logiques.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Réseaux sémantiques (années 1960)",
              t: "Ross Quillian propose, dans sa thèse (Carnegie, 1966) puis dans « Semantic memory » (1968), de représenter le sens des mots par un graphe : des nœuds (les concepts) reliés par des arcs (*est-un*, *a-pour-partie*, *peut*). Un canari *est un* oiseau, un oiseau *est un* animal, et l'on **hérite** : un canari respire, parce qu'un animal respire. Collins et Quillian (1969) observent même que les humains vérifient « un canari a une peau » plus lentement que « un canari chante », comme s'ils remontaient la hiérarchie.",
            },
            {
              titre: "Frames (1974)",
              t: "Marvin Minsky, dans « A Framework for Representing Knowledge » (MIT, 1974 ; repris en 1975), propose les **frames** : des structures qui décrivent une situation typique (une chambre, un anniversaire) par des **cases** (*slots*) à remplir, des valeurs **par défaut** et des procédures attachées. Un frame se précise en héritant d'un frame plus général.",
            },
            {
              titre: "Les critiques (1975-1979)",
              t: "William Woods, dans « What's in a link » (1975), remarque qu'un arc *est-un* peut vouloir dire « Fido est un chien » (appartenance), « un chien est un animal » (inclusion) ou « le chien est un animal domestique » (généricité) : les réseaux ne distinguent pas. Patrick Hayes (« The logic of frames », 1979) montre que la plupart des frames se réécrivent en logique du premier ordre : ce qu'ils ont de neuf est une manière d'organiser, pas une puissance d'expression. Le mot d'ordre devient : **donner une sémantique**.",
            },
            {
              titre: "KL-ONE (1977-1985)",
              t: "Ronald Brachman, dans « What's in a concept » (1977) et sa thèse de Harvard, puis avec James Schmolze (« An overview of the KL-ONE knowledge representation system », 1985), propose un langage où les **concepts** sont des descriptions structurées (un concept général, des **rôles** et des restrictions sur leurs valeurs) rangées par **subsomption** : un concept en subsume un autre s'il est plus général. Un programme, le **classifieur** (Schmolze et Lipkis, 1983), range automatiquement un nouveau concept dans la hiérarchie.",
            },
            {
              titre: "Le compromis expressivité-tractabilité (1984-1989)",
              t: "Brachman et Hector Levesque (1984, 1987) montrent qu'ajouter un constructeur à un langage de concepts peut faire passer la subsomption d'un calcul polynomial à un calcul intraitable (co-NP-difficile, voire pire). Puis Manfred Schmidt-Schauß (1989) prouve que la subsomption de KL-ONE, tel que le langage était conçu, est **indécidable**. Les systèmes fondés sur des algorithmes incomplets sont alors mis en cause : on veut des langages dont on connaît la **complexité** et des algorithmes **complets**.",
            },
            {
              titre: "ALC (1991)",
              t: "Schmidt-Schauß et Gert Smolka publient « Attributive concept descriptions with complements » (*Artificial Intelligence*, 1991) : un langage propre, avec la négation, dont la satisfiabilité est décidable par un algorithme de **tableaux** simple et complet. ALC devient le langage de référence. Les systèmes précédents s'appelaient « systèmes terminologiques », puis « langages de concepts » ; dès les années 1990 s'impose le nom de **logiques de description**.",
            },
          ],
        },
        {
          b: "rem",
          titre: "ce qui est resté, ce qui a changé",
          t: "De KL-ONE, on a gardé la distinction entre ce qu'on sait des **concepts** (la terminologie, ce qu'on appellera la TBox) et ce qu'on sait des **individus** (les faits, l'ABox), la subsomption, la classification et le goût des hiérarchies. Des frames, on a gardé les cases, devenues des **rôles**. Ce qu'on a ajouté tient en un mot : une **sémantique de théorie des modèles** (la même que celle du premier ordre), qui permet de démontrer que chaque algorithme est correct, complet et de complexité connue. Les références modernes sont le *Description Logic Handbook* (Baader, Calvanese, McGuinness, Nardi et Patel-Schneider, 2003) et le manuel de Baader, Horrocks, Lutz et Sattler (*An Introduction to Description Logic*, 2017).",
        },
        {
          b: "rem",
          titre: "Pourquoi « logique de description » ?",
          t: "Les logiques de description se sont d'abord appelées **logiques terminologiques** : elles décrivent une terminologie. Le nom actuel combine deux idées. « **Description** » : on décrit des concepts pour représenter des connaissances, en disant plus qu'en logique propositionnelle. « **Logique** » : on raisonne à partir de ces descriptions, avec de meilleures propriétés de calcul qu'en logique des prédicats.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "vocabulaire",
      titre: "Trois sortes de noms",
      blocs: [
        {
          b: "p",
          t: "Une logique de description parle d'un monde fait d'**individus** (des choses, des personnes) qui ont des propriétés et qui sont reliés entre eux. Son vocabulaire a donc trois sortes de noms.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les concepts atomiques", t: "Des noms de **propriétés** ou de **classes** : *Humain*, *Médecin*, *Femme*, *Maladie*. Un concept s'interprète par un ensemble d'individus, ceux qui ont la propriété. Ce sont les prédicats à une place du premier ordre. Par convention, ils commencent par une majuscule." },
            { titre: "Les rôles", t: "Des noms de **relations binaires** : *aEnfant*, *soigne*, *ami*, *partieDe*. Un rôle s'interprète par un ensemble de couples d'individus. Ce sont les prédicats à deux places du premier ordre. Par convention, ils commencent par une minuscule et se lisent « a pour… », « soigne… »." },
            { titre: "Les individus", t: "Des **noms propres** : *alice*, *bob*, *rex*. Ce sont les constantes du premier ordre. Ils ne servent qu'à énoncer des faits (chapitre « TBox et ABox ») ; ils n'apparaissent pas dans les concepts d'ALC." },
          ],
        },
        {
          b: "piege",
          titre: "un concept n'est pas un individu, un rôle n'est pas un concept",
          t: "Écrire *Médecin(alice)* (alice est un médecin) n'a de sens que parce que *Médecin* est un concept et *alice* un individu. *Médecin ⊓ Femme* est encore un concept, pas un fait : il désigne l'ensemble des femmes médecins, il n'affirme rien tant qu'on ne l'applique pas à un individu. Et un rôle seul, *aEnfant*, n'est pas un concept : on ne peut pas l'intersecter avec un concept ; il n'entre dans un concept que sous un quantificateur (*∃aEnfant.Médecin*).",
        },
        {
          b: "p",
          t: "Les concepts et les rôles sont **ouverts** par une autre propriété : ils n'ont pas de nombre fixé d'arguments dans le langage (les concepts en ont un, les rôles deux), mais on ne sait pas, a priori, ce qu'ils contiennent. Les phrases qu'on écrit les contraignent ; ce qu'elles ne disent pas reste libre. Cette idée, l'**hypothèse du monde ouvert**, est développée dans le chapitre « TBox et ABox ».",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "constructeurs",
      titre: "Les constructeurs d'ALC",
      blocs: [
        {
          b: "p",
          t: "À partir des concepts atomiques et des rôles, on bâtit des **concepts complexes** avec huit constructeurs. Chaque constructeur correspond à une opération sur les ensembles d'individus (*sa sémantique précise est donnée au chapitre suivant*).",
        },
        {
          b: "def",
          titre: "les concepts d'ALC",
          t: [
            "Soient *A* un concept atomique et *R* un rôle. Les **concepts** d'ALC sont définis par la grammaire",
            "*C, D ::= A | ⊤ | ⊥ | ¬C | C ⊓ D | C ⊔ D | ∃R.C | ∀R.C*",
            "Les concepts atomiques, ⊤ et ⊥ sont les concepts **élémentaires** ; les autres sont **complexes**. Un rôle n'est jamais complexe en ALC : c'est toujours un nom.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "⊤ (top, « chose »)", t: "Le concept **universel** : tout individu l'a. Il joue le rôle de « n'importe quoi ». *∃aEnfant.⊤* : avoir au moins un enfant, quel qu'il soit." },
            { titre: "⊥ (bottom, « rien »)", t: "Le concept **vide** : aucun individu ne l'a. *∀aEnfant.⊥* : n'avoir aucun enfant (tous les enfants, s'il y en avait, seraient « rien »)." },
            { titre: "¬C (complément)", t: "Les individus qui **n'ont pas** la propriété *C*. *¬Médecin* : qui n'est pas médecin. Le *C* de « ALC » vient de ce constructeur (*complement*)." },
            { titre: "C ⊓ D (intersection)", t: "Les individus qui sont **à la fois** *C* et *D*. Remplace « et » entre deux propriétés : *Femme ⊓ Médecin*. On lit « C et D »." },
            { titre: "C ⊔ D (réunion)", t: "Les individus qui sont *C* **ou** *D* (ou les deux : le « ou » est inclusif). *Médecin ⊔ Infirmier*." },
            { titre: "∃R.C (restriction existentielle)", t: "Les individus qui ont **au moins un** *R*-successeur qui est *C*. *∃aEnfant.Médecin* : avoir au moins un enfant médecin. On lit « il existe un R qui est C »." },
            { titre: "∀R.C (restriction universelle)", t: "Les individus dont **tous** les *R*-successeurs sont *C*. *∀aEnfant.Médecin* : tous ses enfants sont médecins, y compris s'il n'en a aucun. On lit « pour tout R, C »." },
          ],
        },
        {
          b: "p",
          t: "Les symboles ⊓ et ⊔ (et non ∧ et ∨) rappellent que la conjonction et la disjonction portent ici sur des **concepts** (des ensembles) et non sur des phrases : ce sont des intersections et des réunions. Ils viennent de la théorie des treillis.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "∃R.C n'est pas ∃x",
              t: "Le quantificateur de *∃R.C* ne lie **aucune variable** : *∃aEnfant.Médecin* est un **concept** (un ensemble d'individus), alors que *∃x(…)* est une phrase, vraie ou fausse. Le premier se traduit par la formule *∃y(aEnfant(x, y) ∧ Médecin(y))*, à une variable libre *x* : « x a un enfant médecin ». *∀R.C* se traduit par *∀y(aEnfant(x, y) → …)* : le « tous » est limité aux successeurs."
            },
            {
              titre: "¬C n'est pas la négation d'une phrase",
              t: "*¬Médecin* est le **complément** : l'ensemble des individus qui ne sont pas médecins. Il n'est ni vrai ni faux : il désigne des individus. Même remarque pour *C ⊓ D* et *C ⊔ D*, qui ne sont pas des phrases mais des concepts."
            },
            {
              titre: "⊤ et ⊥ ne sont pas « vrai » et « faux »",
              t: "Ici *⊤* est le concept **universel** (tous les individus) et *⊥* le concept **vide** (aucun). Ils jouent le rôle de *Δ* et de *∅*, non celui des constantes propositionnelles ; mais ils partagent avec elles les lois *C ⊓ ⊤ ≡ C* et *C ⊔ ⊥ ≡ C*."
            }
          ]
        },
        {
          b: "p",
          t: "Pour « sentir » les deux quantificateurs, regarde un petit monde. Il y a cinq personnes. Alice est la mère de Bob et de Carl ; Bob et Dora sont les parents d'Eva. Bob et Carl sont médecins, Carl et Eva sont musiciens. Choisis un concept dans le menu et touche une personne pour voir pourquoi elle est, ou n'est pas, dans son extension.",
        },
        {
          b: "alc",
          modele: famille,
          concepts: ["Médecin", "∃aEnfant.Médecin", "∀aEnfant.Musicien", "∃aEnfant.⊤", "∀aEnfant.⊥", "Femme ⊓ ¬Médecin", "Médecin ⊔ Musicien"],
          titre: "Une petite famille",
          legende: "Un individu est un point, un rôle une flèche (*aEnfant* va du parent à l'enfant), un concept atomique une couleur.",
        },
        {
          b: "p",
          t: "Quelques constats à faire sur ce dessin, parce qu'ils reviennent partout. Carl et Eva sont dans *∀aEnfant.Musicien* alors qu'ils n'ont aucun enfant : la condition « tous leurs enfants sont musiciens » est **vacuement vraie**. Alice n'est pas dans *∀aEnfant.Musicien* parce que Bob, son enfant, n'est pas musicien. Et *∀aEnfant.⊥* est exactement l'ensemble des individus sans enfant.",
        },
        {
          b: "piege",
          titre: "« tous » ne suppose pas « il y en a »",
          t: "En français, « tous les enfants de Carl sont musiciens » suggère que Carl a des enfants. Le constructeur *∀aEnfant.Musicien* **ne le dit pas** : il est vrai de tout individu sans enfant. Pour exprimer « a des enfants, et tous sont musiciens », il faut ajouter explicitement l'existence : *∃aEnfant.⊤ ⊓ ∀aEnfant.Musicien*. C'est la source d'erreurs de traduction la plus fréquente.",
        },
        {
          b: "piege",
          titre: "∃ et ∀ ne sont pas symétriques sur le vide",
          t: "*∃aEnfant.⊥* est impossible à satisfaire (il faudrait un enfant qui soit « rien »), tandis que *∀aEnfant.⊥* est parfaitement satisfiable (c'est le cas de qui n'a pas d'enfant). De même, *∃aEnfant.⊤* dit « a un enfant », *∀aEnfant.⊤* ne dit rien : c'est le concept ⊤.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "syntaxe",
      titre: "Écrire correctement un concept",
      blocs: [
        {
          b: "def",
          titre: "priorités",
          t: [
            "Pour écrire peu de parenthèses, on convient que la **négation** et les **quantificateurs** lient le plus fort ; vient ensuite ⊓, puis ⊔. Un quantificateur *prend le plus petit concept* qui le suit : *∃aEnfant.Médecin ⊓ Femme* se lit *(∃aEnfant.Médecin) ⊓ Femme*, et non *∃aEnfant.(Médecin ⊓ Femme)*. Les chaînes de ⊓ et de ⊔ s'associent à gauche (et ces deux opérations sont associatives, ce qui rend l'ordre sans conséquence).",
            "Le ⊓ lie plus fort que le ⊔ : *A ⊔ B ⊓ C* se lit *A ⊔ (B ⊓ C)*. On parenthèse chaque fois qu'on a un doute.",
          ],
        },
        {
          b: "piege",
          titre: "la portée d'un quantificateur",
          t: "*∃aEnfant.Médecin ⊓ Femme* (une femme qui a un enfant médecin, mais l'enfant n'est pas forcément une femme) et *∃aEnfant.(Médecin ⊓ Femme)* (un enfant, médecin et femme) sont deux concepts différents. Le premier est vrai de qui a un enfant médecin et est elle-même une femme ; le second, de qui a une fille médecin, quel que soit son propre sexe. Dans le premier, *Femme* parle du **parent** ; dans le second, de l'**enfant**.",
        },
        {
          b: "def",
          titre: "sous-concepts",
          t: "Les **sous-concepts** d'un concept sont lui-même et, récursivement, les sous-concepts des concepts qui servent à le construire. Pour *C = Femme ⊓ ∃aEnfant.(Médecin ⊔ ¬Musicien)*, ce sont *C*, *Femme*, *∃aEnfant.(Médecin ⊔ ¬Musicien)*, *Médecin ⊔ ¬Musicien*, *Médecin*, *¬Musicien* et *Musicien* : sept en tout. Le nombre de sous-concepts mesure la **taille** utile d'un concept ; c'est lui qui borne le travail des algorithmes.",
        },
        {
          b: "def",
          titre: "profondeur de rôles",
          t: "La **profondeur de rôles** (ou d'imbrication des quantificateurs) d'un concept est le nombre maximal de quantificateurs emboîtés : 0 pour un concept sans quantificateur, et 1 de plus que celle du concept de la portée pour *∃R.C* et *∀R.C*. Pour les connecteurs booléens, c'est le maximum de ceux de leurs arguments. Ainsi *∃r.(A ⊓ ∀s.∃r.B)* a la profondeur 3, tandis que *∃r.A ⊓ ∃s.B ⊓ ∀r.C* a la profondeur 1. Cette profondeur est la **distance maximale** qu'un concept peut « regarder » autour d'un individu : on y reviendra avec les tableaux, où elle borne la profondeur des arbres.",
        },
        {
          b: "rem",
          titre: "écrire le concept dans l'exercice",
          t: "Dans les exercices de ce cours, les concepts s'écrivent comme ici : *¬* pour le complément, *⊓* et *⊔* pour l'intersection et la réunion, *∃r.C* et *∀r.C* pour les restrictions (aussi `exists`, `forall`, `&`, `|`, `~` si ton clavier n'a pas les symboles). Les noms de concepts commencent par une lettre et peuvent contenir des chiffres, des tirets bas et des apostrophes.",
        },
        {
          b: "rem",
          titre: "Conventions d'écriture",
          t: "On note *A*, *B* les concepts atomiques, *C*, *D* des concepts quelconques, *R*, *S* des rôles atomiques. Dans les exemples, un nom de concept commence par une **majuscule** (*Parent*, *Feminine*) et un nom de rôle par une **minuscule** (*parentDe*, *mereDe*) : on voit tout de suite à quelle catégorie appartient un symbole. ALC n'a pas de rôles complexes.",
        },
        {
          b: "piege",
          titre: "Un neveu riche, sans parenthèses",
          t: [
            "On veut dire « une personne qui est frère ou sœur d'un parent d'un riche ». La formule *Pers ⊓ ∃frereDe.∃parentDe.Riche ⊔ ∃soeurDe.∃parentDe.Riche*, lue avec les priorités usuelles (⊓ avant ⊔), signifie *(Pers ⊓ ∃frereDe.∃parentDe.Riche) ⊔ ∃soeurDe.∃parentDe.Riche* : le second membre n'exige plus que l'on parle d'une personne.",
            "Il faut écrire *Pers ⊓ (∃frereDe.∃parentDe.Riche ⊔ ∃soeurDe.∃parentDe.Riche)*. Avec des rôles booléens (hors d'ALC), on écrirait *Pers ⊓ ∃(frereDe ⊔ soeurDe).∃parentDe.Riche*.",
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "bases",
      titre: "Combien de constructeurs faut-il vraiment ?",
      blocs: [
        {
          b: "p",
          t: "Huit constructeurs, c'est plus qu'il n'en faut : certains s'expriment avec d'autres. Ce sont, au chapitre suivant, de vraies **équivalences** (les deux concepts ont toujours la même extension) ; on en donne ici la liste pour savoir ce qu'on peut se permettre d'oublier.",
        },
        {
          b: "liste",
          items: [
            "*C ⊔ D* s'écrit *¬(¬C ⊓ ¬D)* (De Morgan) : on peut se passer de ⊔ si l'on a ¬ et ⊓ ;",
            "*∃R.C* s'écrit *¬∀R.¬C* : « il y a un enfant médecin » équivaut à « il n'est pas vrai que tous les enfants ne sont pas médecins » ;",
            "*∀R.C* s'écrit *¬∃R.¬C* ;",
            "*⊤* s'écrit *A ⊔ ¬A* (pour n'importe quel concept *A*) et *⊥* s'écrit *¬⊤*, ou *A ⊓ ¬A*.",
          ],
        },
        {
          b: "p",
          t: "On peut donc partir de *⊓*, *¬* et *∀R.C* seulement, ou de *⊔*, *¬* et *∃R.C*, et tout le reste s'en déduit. Cette économie sert aux démonstrations (moins de cas à traiter), mais pas aux **utilisateurs**, qui préfèrent le langage complet, plus lisible. Elle explique aussi pourquoi ALC n'est **pas** un langage « minimal » : retirer la négation d'ALC donne un langage strictement plus faible (voir la section suivante), et c'est elle qui apporte à la fois ⊔ et ∀ (à partir de ∃).",
        },
        {
          b: "ex",
          titre: "une définition à plusieurs écritures",
          t: "« Une femme dont les enfants sont tous médecins, et qui en a au moins un » : *Femme ⊓ ∃aEnfant.⊤ ⊓ ∀aEnfant.Médecin*. On peut remplacer *∃aEnfant.⊤* par *¬∀aEnfant.⊥* (« il n'est pas vrai qu'elle n'ait aucun enfant ») et obtenir *Femme ⊓ ¬∀aEnfant.⊥ ⊓ ∀aEnfant.Médecin*. Les deux concepts désignent les mêmes personnes dans tous les mondes.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "traduction",
      titre: "Traduire du français",
      blocs: [
        {
          b: "p",
          t: "Modéliser, c'est choisir des concepts et des rôles, puis traduire des phrases. Quelques repères suffisent à éviter les fautes classiques.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« X qui est Y »", t: "Une intersection : *Médecin ⊓ Femme*. L'adjectif ou la relative qui précise le nom fait un ⊓." },
            { titre: "« X ou Y »", t: "Une réunion : *Médecin ⊔ Infirmier*. Le « ou » du français est parfois exclusif ; pour ne garder qu'un des deux, écris *(A ⊓ ¬B) ⊔ (¬A ⊓ B)*." },
            { titre: "« qui n'est pas X », « sans X »", t: "Un complément : *Personne ⊓ ¬Fumeur*. « Sans enfant » se dit *∀aEnfant.⊥* (ou *¬∃aEnfant.⊤*)." },
            { titre: "« qui a un X » (« au moins un »)", t: "Une restriction existentielle : *∃aEnfant.Médecin*. L'adjectif qui qualifie l'enfant va dans la portée, entre le point et la fin." },
            { titre: "« dont tous les X sont Y »", t: "Une restriction universelle : *∀aEnfant.Médecin*, avec le piège du vide (*∃aEnfant.⊤* si l'on veut exiger des enfants)." },
            { titre: "« ne… que » (seulement)", t: "« Une personne qui ne soigne que des enfants » : *Personne ⊓ ∀soigne.Enfant*. Le « que » donne un ∀ : pas de condition d'existence." },
            { titre: "« aucun X n'est Y »", t: "*∀R.¬C*. « Dont aucun enfant n'est médecin » : *∀aEnfant.¬Médecin*, qui équivaut à *¬∃aEnfant.Médecin* (la négation d'un ∃ est un ∀ de la négation)." },
            { titre: "« tous sauf », « sauf si »", t: "*∀R.(C ⊔ D)* ou *∀R.(C ⊓ ¬D)* selon le cas : « tous ses enfants sont médecins sauf ceux qui sont musiciens » devient *∀aEnfant.(Médecin ⊔ Musicien)*, car on admet l'une ou l'autre propriété." },
          ],
        },
        {
          b: "ex",
          titre: "modéliser la parenté",
          t: [
            "Avec les rôles *aEnfant*, *frèreDe*, *sœurDe* (« x est le frère de y » s'écrit *frèreDe(x, y)*) et les concepts *Personne*, *Homme*, *Femme*, *Riche* :",
            "- « un parent » : *Personne ⊓ ∃aEnfant.⊤* ;\n- « une mère » : *Femme ⊓ ∃aEnfant.Personne* (ou, en abrégé, *Femme ⊓ ∃aEnfant.⊤*) ;\n- « un parent dont tous les enfants sont médecins » : *Personne ⊓ ∃aEnfant.⊤ ⊓ ∀aEnfant.Médecin* (les trois morceaux sont nécessaires : la personne, au moins un enfant, tous médecins) ;\n- « un oncle » : *Homme ⊓ ∃frèreDe.∃aEnfant.⊤* (un homme qui est le frère de quelqu'un qui a un enfant) ;\n- « quelqu'un qui a un neveu ou une nièce riche » : *Personne ⊓ ∃(frèreDe ⊔ sœurDe)…*, qu'ALC ne permet pas puisque ⊔ ne s'applique pas aux rôles ; on écrit *Personne ⊓ (∃frèreDe.∃aEnfant.Riche ⊔ ∃sœurDe.∃aEnfant.Riche)*, avec des parenthèses : sans elles, le ⊓ se lierait plus fort que le ⊔ et la phrase changerait de sens.",
          ],
        },
        {
          b: "piege",
          titre: "des rôles sans lien",
          t: "Si l'on a deux rôles *aEnfant* et *aParent*, ALC ne sait pas que l'un est l'inverse de l'autre : rien dans la langue ne relie les deux flèches. Écrire *∃aParent.Médecin* (« a un parent médecin ») ne dit rien sur *aEnfant*. Pour qu'ils soient liés, il faut soit des axiomes (chapitre « TBox et ABox » : on ne peut que lier des **concepts**), soit un langage plus riche qui possède le constructeur d'**inverse** (la lettre *I*, chapitre « La famille des logiques de description »).",
        },
        {
          b: "ex",
          titre: "une phrase ambiguë",
          t: "« Une personne qui aime tous les chiens et un chat » : veut-on *Personne ⊓ ∀aime.(Chien ⊔ Chat)* (tout ce qu'elle aime est un chien ou un chat), *Personne ⊓ ∃aime.Chien ⊓ ∃aime.Chat* (elle aime au moins un chien et au moins un chat) ou une troisième lecture ? La logique oblige à **choisir**. Lever les ambiguïtés avant de formaliser fait partie du travail.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "limites",
      titre: "Ce qu'ALC n'exprime pas",
      blocs: [
        {
          b: "p",
          t: "ALC est peu coûteux, donc limité. Trois familles de phrases lui échappent, et la **famille** des logiques de description (dernier chapitre) a été bâtie pour les rattraper.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Compter", t: "« Avoir exactement un enfant », « avoir au plus deux voisins », « avoir au moins trois sœurs » demandent des **restrictions de cardinalité** : *≥ n R*, *≤ n R* (lettre **N**), voire qualifiées, *≥ n R.C* (lettre **Q**). *∃aEnfant.⊤ ⊓ ∀aEnfant.(…)* n'y suffit pas : l'unicité n'est pas une propriété qu'on obtienne avec des quantificateurs sur les successeurs (preuve par bisimulation au chapitre suivant)." },
            { titre: "Remonter une flèche", t: "« Avoir un parent médecin » quand on n'a que le rôle *aEnfant* demande le **rôle inverse** *aEnfant⁻* (lettre **I**) : *∃aEnfant⁻.Médecin*." },
            { titre: "Composer, itérer", t: "« Avoir un ancêtre », « être un petit-fils », « être un voisin d'un voisin » demandent de **composer** des rôles, ou de prendre la clôture transitive (*aEnfant⁺*, rôle transitif, lettre **S**). ALC ne peut dire que des chemins de longueur fixée, un quantificateur par étape." },
          ],
        },
        {
          b: "rem",
          titre: "« être le seul enfant »",
          t: "On rencontre l'exercice « décrire quelqu'un qui n'a qu'un seul enfant ». La réponse *Personne ⊓ ∃aEnfant.(∀sœurDe.⊥ ⊓ ∀frèreDe.⊥)* (il a un enfant qui n'a ni frère ni sœur) n'en est qu'une **approximation** : rien ne force les rôles *frèreDe* et *sœurDe* à recouvrir les enfants de la même personne, et la personne pourrait avoir d'autres enfants, en dehors de ceux que le modèle a décrits (hypothèse du monde ouvert). La bonne expression est celle d'**ALCN** : *Personne ⊓ ≥1 aEnfant ⊓ ≤1 aEnfant*.",
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    {
      id: "nomenclature",
      titre: "AL, ALC et les lettres",
      blocs: [
        {
          b: "p",
          t: "Schmidt-Schauß et Smolka partent d'un langage plus pauvre qu'ALC, **AL** (*attributive language*), puis lui ajoutent peu à peu des constructeurs. Chaque ajout se note par une **lettre** collée à AL ; cette nomenclature, fixée dans les années 1990, est celle que reprennent tous les manuels.",
        },
        {
          b: "cartes",
          items: [
            { titre: "AL", t: "Concepts atomiques *A*, ⊤, ⊥, la négation **atomique** seulement (*¬A*, pas *¬(A ⊓ B)*), ⊓, la restriction universelle *∀R.C*, et la restriction existentielle **limitée** *∃R.⊤* (on ne spécifie pas le type du successeur)." },
            { titre: "C (complément)", t: "La négation de **n'importe quel** concept. *ALC = AL + C*. Avec elle, ⊔ et *∃R.C* complet deviennent définissables, ce qui rend ALC plus simple à la fois à énoncer et à étudier." },
            { titre: "U, E", t: "Pour *AL*, **U** ajoute la réunion ⊔ et **E** ajoute la restriction existentielle complète *∃R.C*. Comme ALC = ALUE (ALU+E), ALC est le « langage booléen » : c'est celui qu'on obtient quand on ferme les constructeurs sous les opérations booléennes." },
            { titre: "Et plus loin", t: "Pour les lettres **S**, **H**, **O**, **I**, **N**, **Q**, **F**, **R** et les sigles *SHOIN*, *SROIQ*, voir le dernier chapitre." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Une logique de description parle de **concepts** (ensembles d'individus), de **rôles** (relations binaires) et d'**individus**.",
            "ALC a huit constructeurs : *A*, ⊤, ⊥, ¬, ⊓, ⊔, ∃R.C, ∀R.C ; avec ¬, ⊓ et ∀ (ou ∃) on retrouve tout le reste.",
            "Les quantificateurs de rôle sont **relativisés** : *∃R.C* demande un témoin dans *C*, *∀R.C* vaut aussi pour qui n'a pas de successeur.",
            "Pour traduire : « et » est ⊓, « ou » est ⊔, « qui a un » est ∃, « dont tous les » est ∀ (sans existence), et on pense à **ajouter ∃R.⊤** quand le français suppose qu'il y en a.",
            "ALC ne compte pas, n'inverse pas les rôles et ne les compose pas : c'est le prix de la décidabilité à bas coût.",
          ],
        },
      ],
    },
  ],
  exercices: [
    /* ---- niveau 1 ---- */
    {
      id: "c01",
      niveau: 1,
      notions: ["kr"],
      type: "qcm",
      question: "Parmi ces exigences, laquelle n'est PAS demandée à un formalisme de représentation des connaissances au sens des logiques de description ?",
      options: [
        { t: "Une sémantique : dire dans quel monde ce qu'on écrit est vrai.", pourquoi: "Exigence centrale : c'est ce que les réseaux sémantiques et les frames n'avaient pas." },
        { t: "Des services d'inférence dont on connaît le coût.", pourquoi: "Décidabilité et complexité sont au cœur du compromis entre expressivité et tractabilité." },
        { t: "Pouvoir exprimer toute phrase de la logique du premier ordre.", juste: true, pourquoi: "Au contraire : le premier ordre est indécidable. Les logiques de description sacrifient volontairement de l'expressivité pour rester décidables." },
        { t: "Une syntaxe sans ambiguïté.", pourquoi: "Exigence minimale : sans elle on ne sait pas ce qu'on a écrit." },
      ],
    },
    {
      id: "c02",
      niveau: 1,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Dans « Médecin(alice) » et « soigne(alice, bob) », quelle est la nature des symboles ?",
      options: [
        { t: "Médecin est un rôle, soigne est un concept, alice et bob sont des individus.", pourquoi: "C'est l'inverse : un concept s'applique à un seul individu, un rôle relie deux individus." },
        { t: "Médecin est un concept, soigne est un rôle, alice et bob sont des individus.", juste: true, pourquoi: "Un concept est un prédicat à une place, un rôle un prédicat à deux places, et les noms propres sont des individus." },
        { t: "Tous sont des concepts.", pourquoi: "Les individus sont des noms propres, pas des classes." },
        { t: "Médecin et soigne sont des individus.", pourquoi: "Un individu est un nom propre qui désigne un élément du domaine, pas une propriété ou une relation." },
      ],
    },
    {
      id: "c03",
      niveau: 1,
      notions: ["quant"],
      type: "qcm",
      question: "Que désigne *∃aEnfant.Médecin* ?",
      options: [
        { t: "Les individus dont tous les enfants sont médecins.", pourquoi: "C'est la lecture de *∀aEnfant.Médecin*." },
        { t: "Les individus qui ont au moins un enfant qui est médecin.", juste: true, pourquoi: "∃ demande un témoin : un enfant, qui soit médecin." },
        { t: "Les enfants qui sont médecins.", pourquoi: "Le concept porte sur les parents, pas sur les enfants." },
        { t: "Les individus qui sont médecins et qui ont un enfant.", pourquoi: "Cela s'écrirait *Médecin ⊓ ∃aEnfant.⊤*. Ici, c'est l'enfant qui est médecin." },
      ],
    },
    {
      id: "c04",
      niveau: 1,
      notions: ["quant", "top-bot"],
      type: "alc-extension",
      modele: famille,
      concept: "∃aEnfant.⊤",
      consigne: "Touche les personnes qui ont au moins un enfant.",
    },
    {
      id: "c05",
      niveau: 1,
      notions: ["quant", "top-bot"],
      type: "alc-extension",
      modele: famille,
      concept: "∀aEnfant.⊥",
      consigne: "Touche les personnes qui n'ont aucun enfant.",
    },
    {
      id: "c06",
      niveau: 1,
      notions: ["bool"],
      type: "alc-extension",
      modele: famille,
      concept: "Femme ⊓ ¬Médecin",
      consigne: "Touche les femmes qui ne sont pas médecins.",
    },
    {
      id: "c07",
      niveau: 1,
      notions: ["bool"],
      type: "alc-extension",
      modele: hopital,
      concept: "Médecin ⊔ Infirmier",
      consigne: "Touche le personnel soignant : médecins et infirmiers.",
    },
    {
      id: "c08",
      niveau: 1,
      notions: ["vocabulaire"],
      type: "vraifaux",
      affirmation: "Un rôle comme *aEnfant* s'interprète par un ensemble d'individus, comme un concept.",
      juste: false,
      pourquoi: "Un rôle s'interprète par un ensemble de **couples** (une relation binaire) ; un concept, par un ensemble d'individus.",
    },
    {
      id: "c09",
      niveau: 1,
      notions: ["reseaux"],
      type: "qcm",
      question: "Qui a proposé de représenter le sens des mots par un graphe de concepts reliés par des arcs « est-un » avec héritage des propriétés ?",
      options: [
        { t: "Marvin Minsky, en 1974.", pourquoi: "Minsky a proposé les frames, des structures à cases et valeurs par défaut." },
        { t: "Ross Quillian, dans sa thèse de 1966 et dans « Semantic memory » (1968).", juste: true, pourquoi: "Ce sont les réseaux sémantiques : nœuds, arcs « est-un » et héritage." },
        { t: "Ronald Brachman, avec KL-ONE.", pourquoi: "Brachman vient après : KL-ONE (1977-1985) cherche à préciser les réseaux sémantiques." },
        { t: "Schmidt-Schauß et Smolka, en 1991.", pourquoi: "Ils ont donné la logique ALC et son algorithme de tableaux." },
      ],
    },
    {
      id: "c10",
      niveau: 1,
      notions: ["frames"],
      type: "vraifaux",
      affirmation: "Hayes a montré que les frames de Minsky se réécrivent pour l'essentiel en logique du premier ordre.",
      juste: true,
      pourquoi: "Dans « The logic of frames » (1979), Hayes constate que cases, héritage et valeurs sont des prédicats et des axiomes du premier ordre ; la nouveauté des frames est leur manière d'organiser, pas leur puissance.",
    },
    /* ---- niveau 2 ---- */
    {
      id: "c2-dl1",
      niveau: 1,
      notions: [
        "signes-dl"
      ],
      type: "vraifaux",
      affirmation: "*∃aEnfant.Médecin* est une phrase qui peut être vraie ou fausse, comme *∃x Médecin(x)*.",
      juste: false,
      pourquoi: "*∃aEnfant.Médecin* est un **concept** : il désigne l'ensemble des individus qui ont un enfant médecin. *∃x Médecin(x)* est une phrase, vraie ou fausse. Le concept devient une phrase quand on dit qu'un individu l'a : *(∃aEnfant.Médecin)(alice)*."
    },
    {
      id: "dk1",
      niveau: 1,
      notions: ["vocabulaire-dl"],
      type: "qcm",
      question: "Comment appelait-on d'abord les logiques de description ?",
      options: [
        { t: "Les logiques terminologiques.", juste: true, pourquoi: "Elles décrivaient une terminologie." },
        { t: "Les logiques modales.", pourquoi: "Les logiques modales sont une autre famille." },
        { t: "Les logiques floues.", pourquoi: "Sans rapport." },
        { t: "Les réseaux sémantiques.", pourquoi: "Ce sont des ancêtres, non l'ancien nom de la logique." },
      ],
    },
    {
      id: "dk3",
      niveau: 1,
      notions: ["usages-dl"],
      type: "qcm",
      question: "Un diagramme de classes UML se lit en logique de description comme…",
      options: [
        { t: "Un ensemble d'axiomes de TBox.", juste: true, pourquoi: "Les classes et leurs liens sont des axiomes terminologiques." },
        { t: "Un ensemble d'assertions d'ABox.", pourquoi: "L'ABox décrit des individus, non le schéma." },
        { t: "Un rôle universel.", pourquoi: "Sans rapport." },
        { t: "Une base de données relationnelle.", pourquoi: "Le schéma entité-relation est le parallèle en bases de données." },
      ],
    },
    {
      id: "dk6",
      niveau: 1,
      notions: ["conventions-dl"],
      type: "vraifaux",
      affirmation: "Dans les exemples, un nom de rôle commence par une majuscule et un nom de concept par une minuscule.",
      juste: false,
      pourquoi: "C'est l'inverse : *Parent* est un concept, *parentDe* un rôle.",
    },
    {
      id: "c10b",
      niveau: 2,
      notions: ["reseaux"],
      type: "vraifaux",
      affirmation: "Selon Woods (1975), un arc « est-un » d'un réseau sémantique peut aussi bien exprimer l'appartenance (Fido est un chien) que l'inclusion (un chien est un animal), ce que les réseaux ne distinguent pas.",
      juste: true,
      pourquoi: "C'est la critique de « What's in a link » : sans sémantique, un même arc recouvre des relations logiquement différentes.",
    },
    {
      id: "c10c",
      niveau: 2,
      notions: ["frames"],
      type: "qcm",
      question: "Qu'est-ce qu'un frame au sens de Minsky (1974) ?",
      options: [
        { t: "Une formule du premier ordre.", pourquoi: "C'est Hayes qui montre qu'un frame s'y réécrit ; un frame n'en est pas une." },
        { t: "Une structure décrivant une situation typique par des cases à remplir, des valeurs par défaut et des procédures attachées.", juste: true, pourquoi: "Ce sont les cases (slots), les défauts et l'héritage d'un frame plus général." },
        { t: "Un algorithme de classification.", pourquoi: "Le classifieur est celui de KL-ONE (Schmolze et Lipkis, 1983)." },
        { t: "Un concept de KL-ONE.", pourquoi: "KL-ONE vient après et précise les frames, il ne les définit pas." },
      ],
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["top-bot", "quant"],
      type: "alc-extension",
      modele: famille,
      concept: "∀aEnfant.Musicien",
      consigne: "Touche les personnes dont tous les enfants sont musiciens. Pense à celles qui n'ont pas d'enfant.",
    },
    {
      id: "c12",
      niveau: 2,
      notions: ["quant"],
      type: "alc-extension",
      modele: hopital,
      concept: "∃soigne.Grave",
      consigne: "Touche ceux qui soignent au moins un patient dans un état grave.",
    },
    {
      id: "c13",
      niveau: 2,
      notions: ["quant", "bool"],
      type: "alc-extension",
      modele: hopital,
      concept: "Médecin ⊓ ∀soigne.¬Grave",
      consigne: "Touche les médecins dont aucun patient n'est dans un état grave.",
    },
    {
      id: "c14",
      niveau: 2,
      notions: ["syntaxe"],
      type: "nombre",
      question: "Quelle est la profondeur de rôles (nombre maximal de quantificateurs emboîtés) de *∃r.(A ⊓ ∀s.∃r.B)* ?",
      reponse: 3,
      pourquoi: "∃r contient ∀s, qui contient ∃r : trois quantificateurs emboîtés. A et B n'ajoutent rien.",
    },
    {
      id: "c15",
      niveau: 2,
      notions: ["syntaxe"],
      type: "nombre",
      question: "Combien de sous-concepts (en comptant le concept lui-même) a *Femme ⊓ ∃aEnfant.(Médecin ⊔ ¬Musicien)* ?",
      reponse: 7,
      pourquoi: "Le concept entier, Femme, ∃aEnfant.(Médecin ⊔ ¬Musicien), Médecin ⊔ ¬Musicien, Médecin, ¬Musicien, Musicien : sept.",
    },
    {
      id: "c16",
      niveau: 2,
      notions: ["syntaxe"],
      type: "qcm",
      question: "Comment se lit *∃aEnfant.Médecin ⊓ Femme* avec les conventions de priorité ?",
      options: [
        { t: "*∃aEnfant.(Médecin ⊓ Femme)*", pourquoi: "Un quantificateur ne prend que le plus petit concept qui le suit : ici *Médecin*, pas *Médecin ⊓ Femme*." },
        { t: "*(∃aEnfant.Médecin) ⊓ Femme*", juste: true, pourquoi: "Le quantificateur lie plus fort que ⊓ : *Femme* est un deuxième conjoint, qui porte sur la personne et non sur l'enfant." },
        { t: "*∃(aEnfant.Médecin ⊓ Femme)*", pourquoi: "Cette écriture n'est pas un concept : un rôle ne peut être intersecté avec un concept." },
        { t: "*∃aEnfant.(Médecin ⊔ Femme)*", pourquoi: "Le symbole est ⊓, pas ⊔." },
      ],
    },
    {
      id: "c17",
      niveau: 2,
      notions: ["trad"],
      type: "qcm",
      question: "Quel concept traduit « une personne qui n'a que des enfants médecins » (sans exiger qu'elle ait des enfants) ?",
      options: [
        { t: "*Personne ⊓ ∃aEnfant.Médecin*", pourquoi: "Il exige au moins un enfant médecin et n'interdit pas d'autres enfants." },
        { t: "*Personne ⊓ ∀aEnfant.Médecin*", juste: true, pourquoi: "« Ne… que » donne un ∀ : tous les enfants sont médecins, y compris quand il n'y en a pas." },
        { t: "*Personne ⊓ ¬∃aEnfant.Médecin*", pourquoi: "C'est « aucun de ses enfants n'est médecin »." },
        { t: "*Personne ⊓ ∃aEnfant.⊤ ⊓ ∀aEnfant.Médecin*", pourquoi: "Cette version exige des enfants, ce que la phrase ne dit pas." },
      ],
    },
    {
      id: "c18",
      niveau: 2,
      notions: ["trad"],
      type: "qcm",
      question: "Quel concept traduit « une personne qui a des enfants et dont tous les enfants sont médecins » ?",
      options: [
        { t: "*Personne ⊓ ∀aEnfant.Médecin*", pourquoi: "Cette version est vraie aussi des personnes sans enfant." },
        { t: "*Personne ⊓ ∃aEnfant.Médecin*", pourquoi: "Elle exige un enfant médecin, mais permet aussi d'autres enfants qui ne le sont pas." },
        { t: "*Personne ⊓ ∃aEnfant.⊤ ⊓ ∀aEnfant.Médecin*", juste: true, pourquoi: "L'existence d'un enfant (∃aEnfant.⊤) et la propriété de tous (∀aEnfant.Médecin) sont deux conditions indépendantes qu'il faut réunir." },
        { t: "*Personne ⊓ ∃aEnfant.∀aEnfant.Médecin*", pourquoi: "Elle parle des petits-enfants : un enfant dont tous les enfants sont médecins." },
      ],
    },
    {
      id: "c19",
      niveau: 2,
      notions: ["definissable"],
      type: "vraifaux",
      affirmation: "On peut définir ⊔ à partir de ¬ et de ⊓ : *C ⊔ D* a toujours la même extension que *¬(¬C ⊓ ¬D)*.",
      juste: true,
      pourquoi: "C'est la loi de De Morgan sur les ensembles : le complément de l'intersection des compléments est la réunion.",
    },
    {
      id: "c20",
      niveau: 2,
      notions: ["alc-nom"],
      type: "qcm",
      question: "Que veut dire la lettre C dans ALC ?",
      options: [
        { t: "Cardinalité.", pourquoi: "Les cardinalités sont notées N (non qualifiées) et Q (qualifiées), pas C." },
        { t: "Complément : la négation de n'importe quel concept.", juste: true, pourquoi: "AL n'a que la négation d'un concept atomique ; ALC = AL + négation complète." },
        { t: "Concept.", pourquoi: "Tout langage de concepts en a, ce n'est pas une particularité d'ALC." },
        { t: "Composition de rôles.", pourquoi: "ALC ne compose pas les rôles. La composition apparaît dans SROIQ." },
      ],
    },
    {
      id: "c21",
      niveau: 2,
      notions: ["klone"],
      type: "vraifaux",
      affirmation: "KL-ONE introduit déjà la subsomption et un classifieur qui range les concepts dans une hiérarchie.",
      juste: true,
      pourquoi: "Dans KL-ONE (Brachman, 1977-1985), un concept en subsume un autre quand il est plus général, et le classifieur (Schmolze et Lipkis, 1983) place automatiquement un concept nouveau.",
    },
    /* ---- niveau 3 ---- */
    {
      id: "c2-dl2",
      niveau: 2,
      notions: [
        "signes-dl"
      ],
      type: "qcm",
      question: "Quelle formule du premier ordre, à une variable libre *x*, traduit le concept *∃aEnfant.Médecin* ?",
      options: [
        {
          t: "*∃y(aEnfant(x, y) ∧ Médecin(y))*",
          juste: true,
          pourquoi: "On cherche un successeur *y* de *x* par aEnfant qui soit médecin : ∃ avec ∧, et *x* reste libre."
        },
        {
          t: "*∃y(aEnfant(x, y) → Médecin(y))*",
          pourquoi: "Avec → la formule est vraie dès qu'un *y* n'est pas enfant de *x* : elle ne dit pas que x a un enfant médecin."
        },
        {
          t: "*∃x Médecin(x)*",
          pourquoi: "Cette phrase n'a aucune variable libre et ne parle pas d'enfants."
        },
        {
          t: "*∀y(aEnfant(x, y) → Médecin(y))*",
          pourquoi: "C'est la traduction de *∀aEnfant.Médecin* : tous les enfants sont médecins."
        }
      ]
    },
    {
      id: "c2-dl3",
      niveau: 2,
      notions: [
        "signes-dl"
      ],
      type: "vraifaux",
      affirmation: "Le concept *⊤* de la logique de description joue le rôle de la constante « vrai » de la logique propositionnelle.",
      juste: false,
      pourquoi: "*⊤* est le concept qui contient **tous** les individus (son extension est le domaine), alors que « vrai » est une valeur de vérité. Il y a une analogie (*C ⊓ ⊤ ≡ C*), pas une identité."
    },
    {
      id: "dk2",
      niveau: 2,
      notions: ["vocabulaire-dl"],
      type: "vraifaux",
      affirmation: "Dans « logique de description », « logique » renvoie à ce qu'on raisonne à partir des descriptions, avec de meilleures propriétés de calcul qu'au premier ordre.",
      juste: true,
      pourquoi: "« Description » : représenter des connaissances ; « logique » : raisonner.",
    },
    {
      id: "dk4",
      niveau: 2,
      notions: ["usages-dl"],
      type: "vraifaux",
      affirmation: "Les tâches de raisonnement des logiques de description sont décidables, plus difficiles qu'en logique propositionnelle mais plus faciles qu'au premier ordre.",
      juste: true,
      pourquoi: "Expressivité intermédiaire.",
    },
    {
      id: "dk5",
      niveau: 2,
      notions: ["conventions-dl"],
      type: "qcm",
      question: "Avec les priorités usuelles, que signifie *Pers ⊓ ∃frereDe.Riche ⊔ ∃soeurDe.Riche* ?",
      options: [
        { t: "*(Pers ⊓ ∃frereDe.Riche) ⊔ ∃soeurDe.Riche* : le second membre n'exige plus d'être une personne.", juste: true, pourquoi: "⊓ lie plus fort que ⊔." },
        { t: "*Pers ⊓ (∃frereDe.Riche ⊔ ∃soeurDe.Riche)*.", pourquoi: "Ce serait la lecture voulue, qu'il faut parenthéser." },
        { t: "*∃frereDe.(Riche ⊔ ∃soeurDe.Riche)*.", pourquoi: "Un quantificateur prend le plus petit concept qui le suit." },
        { t: "Une formule mal formée.", pourquoi: "Elle est bien formée, mais mal lue." },
      ],
    },
    {
      id: "c22",
      niveau: 3,
      notions: ["quant", "trad"],
      type: "alc-extension",
      modele: amis,
      concept: "∀ami.Sportif",
      consigne: "Touche les individus dont tous les amis sont sportifs.",
    },
    {
      id: "c23",
      niveau: 3,
      notions: ["quant", "bool"],
      type: "alc-extension",
      modele: amis,
      concept: "∃ami.∃ami.Joueur",
      consigne: "Touche les individus qui ont un ami qui a lui-même un ami joueur. Les boucles comptent.",
    },
    {
      id: "c24",
      niveau: 3,
      notions: ["bool", "quant"],
      type: "alc-extension",
      modele: hopital,
      concept: "Patient ⊓ ¬∃soigne.⊤",
      consigne: "Touche les patients qui ne soignent personne. Attention : soigne va du soignant au patient.",
    },
    {
      id: "c25",
      niveau: 3,
      notions: ["trad"],
      type: "qcm",
      question: "Quel concept traduit « une personne dont aucun enfant n'est médecin » ?",
      options: [
        { t: "*Personne ⊓ ¬∀aEnfant.Médecin*", pourquoi: "Elle dit que *tous* ses enfants ne sont pas médecins, ce qui est plus faible : cela signifie qu'**au moins un** enfant n'est pas médecin." },
        { t: "*Personne ⊓ ∃aEnfant.¬Médecin*", pourquoi: "Elle dit qu'**au moins un** enfant n'est pas médecin. Un autre enfant peut l'être." },
        { t: "*Personne ⊓ ∀aEnfant.¬Médecin*", juste: true, pourquoi: "Aucun enfant n'est médecin : tous sont non-médecins. C'est équivalent à *¬∃aEnfant.Médecin*." },
        { t: "*Personne ⊓ ¬∀aEnfant.¬Médecin*", pourquoi: "Elle équivaut à *∃aEnfant.Médecin* : elle dit exactement le contraire." },
      ],
    },
    {
      id: "c26",
      niveau: 3,
      notions: ["trad", "syntaxe"],
      type: "qcm",
      question: "Avec le rôle *frèreDe* (« x est le frère de y »), quel concept traduit « un homme qui est l'oncle de quelqu'un », c'est-à-dire le frère d'un parent ?",
      options: [
        { t: "*Homme ⊓ ∃frèreDe.∃aEnfant.⊤*", juste: true, pourquoi: "Un homme qui est le frère de quelqu'un qui a un enfant : on enchaîne deux quantificateurs, un par flèche." },
        { t: "*Homme ⊓ ∃aEnfant.∃frèreDe.⊤*", pourquoi: "Elle décrit un homme qui a un enfant qui a un frère : c'est un parent, pas un oncle." },
        { t: "*Homme ⊓ ∀frèreDe.∃aEnfant.⊤*", pourquoi: "Elle est vraie de tout homme sans frère, qui n'est donc pas oncle." },
        { t: "*Homme ⊓ ∃frèreDe.⊤ ⊓ ∃aEnfant.⊤*", pourquoi: "Elle décrit un homme qui a un frère et un enfant, mais pas un frère qui a un enfant." },
      ],
    },
    {
      id: "c27",
      niveau: 3,
      notions: ["syntaxe"],
      type: "nombre",
      question: "Combien de noms de rôles distincts apparaissent dans *Femme ⊓ ∃aEnfant.(Médecin ⊔ ∃aEnfant.Musicien) ⊓ ∀aParent.⊤* ?",
      reponse: 2,
      pourquoi: "aEnfant (deux occurrences) et aParent : deux noms distincts. Les noms de concepts n'entrent pas dans le compte.",
    },
    {
      id: "c28",
      niveau: 3,
      notions: ["limites"],
      type: "qcm",
      question: "Laquelle de ces propriétés ALC ne peut PAS exprimer ?",
      options: [
        { t: "« Avoir un enfant médecin ».", pourquoi: "C'est *∃aEnfant.Médecin*." },
        { t: "« Avoir exactement deux enfants ».", juste: true, pourquoi: "Compter demande des restrictions de cardinalité (ALCN, ALCQ), absentes d'ALC." },
        { t: "« N'avoir aucun enfant ».", pourquoi: "C'est *∀aEnfant.⊥*." },
        { t: "« Avoir un petit-enfant musicien ».", pourquoi: "C'est *∃aEnfant.∃aEnfant.Musicien* : une chaîne de longueur fixée est dans les moyens d'ALC." },
      ],
    },
    {
      id: "c29",
      niveau: 3,
      notions: ["limites"],
      type: "vraifaux",
      affirmation: "En ALC, avec seulement le rôle *aEnfant*, on peut exprimer « avoir un parent médecin » par *∃aEnfant.Médecin*.",
      juste: false,
      pourquoi: "*∃aEnfant.Médecin* parle des enfants du sujet. Remonter la relation (« avoir un parent médecin ») demande le rôle inverse (la lettre I), absent d'ALC.",
    },
    {
      id: "c30",
      niveau: 3,
      notions: ["alc-nom"],
      type: "qcm",
      question: "En quoi la négation d'AL diffère-t-elle de celle d'ALC ?",
      options: [
        { t: "AL n'a pas de négation du tout.", pourquoi: "AL a la négation atomique *¬A*." },
        { t: "AL ne nie que les concepts atomiques ; ALC nie n'importe quel concept.", juste: true, pourquoi: "Dans AL, *¬(A ⊓ B)* n'est pas un concept ; dans ALC, si." },
        { t: "ALC ne nie que des concepts atomiques.", pourquoi: "C'est AL qui est limité ainsi." },
        { t: "Les deux sont identiques.", pourquoi: "Si elles l'étaient, ALC ne serait pas AL + C." },
      ],
    },
    {
      id: "c31",
      niveau: 3,
      notions: ["kr", "klone"],
      type: "vraifaux",
      affirmation: "Schmidt-Schauß a montré en 1989 que la subsomption de KL-ONE était indécidable, ce qui a poussé à choisir des langages à sémantique claire et à algorithmes complets.",
      juste: true,
      pourquoi: "Le résultat de 1989 (« Subsumption in KL-ONE is undecidable ») a mis fin à la confiance dans les systèmes incomplets ; ALC (1991) en est une réponse.",
    },
    /* ---- niveau 4 ---- */
    {
      id: "c32",
      niveau: 4,
      notions: ["definissable", "quant"],
      type: "alc-extension",
      modele: famille,
      concept: "¬∀aEnfant.¬Médecin",
      consigne: "Touche les personnes de ce concept. Il s'écrit avec ¬ et ∀ ; devine quel ∃ il cache.",
    },
    {
      id: "c33",
      niveau: 4,
      notions: ["trad", "quant"],
      type: "alc-extension",
      modele: hopital,
      concept: "Médecin ⊓ ∃soigne.⊤ ⊓ ∀soigne.Patient",
      consigne: "Touche les médecins qui soignent au moins quelqu'un et dont tous les patients sont de vrais patients.",
    },
    {
      id: "c34",
      niveau: 4,
      notions: ["trad", "syntaxe"],
      type: "qcm",
      question: "Quelle phrase est exprimée par *Femme ⊓ ∃aEnfant.(Médecin ⊓ ¬Musicien) ⊓ ∀aEnfant.Femme* ?",
      options: [
        { t: "Une femme qui a un enfant médecin non musicien et dont tous les enfants sont des filles.", juste: true, pourquoi: "Trois conjoints sur la personne : femme ; au moins un enfant médecin non musicien ; tous ses enfants sont des femmes." },
        { t: "Une femme dont tous les enfants sont médecins non musiciens.", pourquoi: "Le ∀ porte sur *Femme* et non sur *Médecin ⊓ ¬Musicien*, qui est sous un ∃." },
        { t: "Une femme qui a un enfant médecin, et dont tous les enfants sont non musiciens.", pourquoi: "Le ¬Musicien est dans le ∃ avec Médecin, il ne porte que sur cet enfant-là." },
        { t: "Une femme qui a un enfant médecin ou non musicien, et dont un enfant au moins est une fille.", pourquoi: "Le ⊓ de Médecin et ¬Musicien n\'est pas un ⊔, et le ∀ n\'exige pas qu\'il y ait une fille mais que tous les enfants en soient." },
      ],
    },
    {
      id: "c35",
      niveau: 4,
      notions: ["limites", "alc-nom"],
      type: "vraifaux",
      affirmation: "Avec la négation complète, ALC définit à la fois la réunion et la restriction existentielle complète ; AL, qui n'a pas la négation complète, ne les définit pas.",
      juste: true,
      pourquoi: "Dans ALC, *C ⊔ D = ¬(¬C ⊓ ¬D)* et *∃R.C = ¬∀R.¬C*. AL n'a ni ⊔ (lettre U) ni ∃R.C complet (lettre E) : il faut les ajouter.",
    },
    {
      id: "c36",
      niveau: 5,
      notions: ["trad", "quant", "bool"],
      type: "qcm",
      question: "« Un médecin qui ne soigne que des patients, dont au moins un est dans un état grave. » Quel concept traduit cette phrase ?",
      options: [
        { t: "*Médecin ⊓ ∀soigne.Patient ⊓ ∃soigne.Grave*", juste: true, pourquoi: "« Ne… que des patients » : ∀ ; « au moins un dans un état grave » : ∃. On les unit par ⊓ sur le médecin." },
        { t: "*Médecin ⊓ ∃soigne.(Patient ⊓ Grave)*", pourquoi: "Elle oublie la restriction « ne… que » : rien n'interdit de soigner d'autres personnes qui ne sont pas des patients." },
        { t: "*Médecin ⊓ ∀soigne.(Patient ⊓ Grave)*", pourquoi: "Elle dit que **tous** les patients sont dans un état grave, ce qui est plus fort." },
        { t: "*Médecin ⊓ ∃soigne.Patient ⊓ ∀soigne.Grave*", pourquoi: "Les rôles de ∀ et de ∃ sont inversés : elle dit que tous sont graves, et qu'au moins un est un patient." },
      ],
    },
  ],
};
