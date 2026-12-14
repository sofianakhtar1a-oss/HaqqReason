import type { Chapitre, StructureSaisie } from "../types";

/*
 * Les formules du troisième ordre et au-delà ne se lisent pas dans le langage « so » (il s'arrête au second ordre) :
 * elles sont écrites en italique, hors de $…$. Les exercices à clé calculée passent par la réduction de Hintikka :
 * un domaine élargi où les propriétés sont codées par des individus, sur lequel tout est du second ordre.
 */

/** Le domaine élargi au-dessus de M = {1, 2} : les individus 1 et 2, les codes 3 (∅), 4 ({1}), 5 ({2}), 6 ({1, 2}). */
const elargi: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5", "6"],
  constantes: { c: "4", d: "5" },
  predicats: { I: ["1", "2"], S: ["3", "4", "5", "6"], E: [["1", "4"], ["2", "5"], ["1", "6"], ["2", "6"]] },
};

/** Le même, sans le code de {1, 2} : un domaine « troué ». */
const troue: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5"],
  predicats: { I: ["1", "2"], S: ["3", "4", "5"], E: [["1", "4"], ["2", "5"]] },
};

const PLEIN = "∀X(∀x(X(x) → I(x)) → ∃y(S(y) ∧ ∀x(I(x) → (E(x, y) ↔ X(x)))))";
const EXTENSIONNALITE = "∀y∀z(S(y) ∧ S(z) ∧ ∀x(I(x) → (E(x, y) ↔ E(x, z))) → y = z)";
const REUNION = "∀X(∀y(X(y) → S(y)) → ∃z(S(z) ∧ ∀x(I(x) → (E(x, z) ↔ ∃y(X(y) ∧ E(x, y))))))";
const SORTES = "∀x∀y(E(x, y) → I(x) ∧ S(y))";

export const ordres: Chapitre = {
  id: "ordres",
  titre: "Du troisième ordre à l'ordre ω",
  resume: "Propriétés de propriétés et hiérarchie des ordres : le troisième ordre et l'ordre n, leur sémantique pleine et celle de Henkin, ce que chaque ordre ajoute, l'ordre ω des types simples, et ce que la métathéorie en dit (Hintikka, Montague, Henkin).",
  notions: [
    { id: "niveaux", nom: "Individus, propriétés, propriétés de propriétés : les niveaux" },
    { id: "ordre-n", nom: "L'ordre d'une logique, du premier à l'ordre n" },
    { id: "langage-3", nom: "Le langage du troisième ordre et l'identité des propriétés" },
    { id: "semantique-pleine", nom: "La sémantique pleine de l'ordre n : M, 𝒫(M), 𝒫(𝒫(M))…" },
    { id: "henkin", nom: "La sémantique de Henkin à tous les ordres et la complétude de Henkin (1950)" },
    { id: "ajout", nom: "Ce que chaque ordre ajoute" },
    { id: "base", nom: "L'ordre dépend des individus : le second ordre sur ℝ, le troisième sur ℕ" },
    { id: "omega", nom: "L'ordre ω et la théorie simple des types" },
    { id: "quatre-omega", nom: "Ordre ω, ω-modèle, règle ω, ω-cohérence : quatre notions distinctes" },
    { id: "incompletude", nom: "Aucun système de preuve complet, à aucun ordre supérieur" },
    { id: "reduction", nom: "Les réductions de Hintikka et de Montague : ce qu'elles disent et ne disent pas" },
    { id: "sortes", nom: "Le premier ordre à plusieurs sortes et les types simples" },
    { id: "cantor", nom: "La suite de Cantor : la taille des niveaux" },
    { id: "usages", nom: "Les usages : Principia, Gödel, Church, Montague, assistants de preuve" },
  ],
  sections: [
    {
      id: "hierarchie",
      titre: "La hiérarchie des niveaux",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Quantifier sur les propriétés » a annoncé un escalier : des individus, leurs propriétés, puis des propriétés de ces propriétés. Le second ordre s'arrête à la deuxième marche. Ce chapitre monte les suivantes et répond à une question qu'on se pose vite : **le troisième ordre, est-ce la même chose que le second ?** La réponse courte, justifiée pas à pas : **non** pour ce qu'on peut dire d'une structure donnée ; **oui, en un sens précis**, pour la difficulté de la logique elle-même (section « Ce que la métathéorie en dit »).",
        },
        {
          b: "h",
          t: "Des propriétés de propriétés dans la langue courante",
        },
        {
          b: "cartes",
          items: [
            { titre: "« La sagesse est une qualité rare »", t: "« Rare » ne se dit pas d'une personne : personne n'est rare à soi seul. Il se dit d'une qualité, quand peu de gens l'ont. C'est une propriété de la propriété « être sage »." },
            { titre: "« Fatima a toutes les qualités de son père »", t: "On parcourt les propriétés du père, mais seulement celles qui sont des **qualités** : la patience oui, l'avarice non. « Être une qualité » se dit d'une propriété : c'est une propriété de propriétés." },
            { titre: "« Le rouge est une couleur »", t: "« Être une couleur » se dit d'être rouge, d'être bleu…, non des objets colorés : une tomate n'est pas une couleur." },
            { titre: "« Ce qu'on dit de la générosité, on peut le dire du courage »", t: "Cette fois on **parcourt** les propriétés de propriétés : être rare, être une vertu, être admirée… Toutes celles de la générosité seraient aussi celles du courage." },
          ],
        },
        {
          b: "def",
          titre: "niveau d'un objet",
          t: [
            "Les **individus** sont de **niveau 0** : des personnes, des nombres, des points.",
            "Une propriété ou une relation dont les arguments sont des individus est de **niveau 1** : « être sage », « admirer ».",
            "Une propriété ou une relation dont un argument au moins est de niveau 1, et aucun plus haut, est de **niveau 2** : « être rare », « être une qualité », « être une couleur », mais aussi « posséder », qui relie une personne (niveau 0) à une qualité (niveau 1).",
            "En général, le **niveau** d'une propriété ou d'une relation est le plus haut niveau de ses arguments, plus un.",
          ],
        },
        {
          b: "def",
          titre: "ordre d'une logique",
          t: [
            "La logique du **premier ordre** ne quantifie que sur le niveau 0. Ses lettres de prédicats ($F$, $R$) nomment des objets de niveau 1, sans qu'on puisse les quantifier.",
            "La logique du **second ordre** quantifie aussi sur le niveau 1.",
            "La logique du **troisième ordre** quantifie aussi sur le niveau 2.",
            "La logique **d'ordre n** quantifie sur les niveaux 0 à n − 1. La logique **d'ordre ω** les prend tous (section « L'ordre ω »).",
          ],
        },
        {
          b: "ex",
          titre: "classer quatre phrases, pas à pas",
          t: [
            "« Ali est généreux » : $Généreux(ali)$. Un individu reçoit une propriété, on ne quantifie sur rien : premier ordre.",
            "« Ali a une propriété qu'Omar n'a pas » : $∃X(X(ali) ∧ ¬X(omar))$. Le quantificateur porte sur le niveau 1 : second ordre.",
            "« La générosité est rare » : *Rare(Généreux)*. Le prédicat « rare », de niveau 2, s'applique à une propriété. Le langage du second ordre de ce cours ne l'écrit pas, car ses prédicats ne prennent que des individus pour arguments : il faut le vocabulaire du troisième ordre.",
            "« Tout ce qui est vrai de la générosité est vrai du courage » : *∀𝒳(𝒳(Généreux) → 𝒳(Courage))*. Le quantificateur porte sur le niveau 2 : troisième ordre, sans discussion possible.",
          ],
        },
        {
          b: "piege",
          titre: "« la sagesse est rare » : second ou troisième ordre ?",
          t: "Cette phrase ne quantifie sur rien. Si l'on range une logique d'après ses seuls quantificateurs, on peut l'écrire au second ordre, à condition d'y admettre des lettres fixes de niveau 2 : certains manuels le font, comme le premier ordre admet des lettres de niveau 1. Le langage du second ordre de ce cours n'a pas de telles lettres ; on range donc cette phrase au troisième ordre. Ce qui ne dépend d'aucune convention : **quantifier** sur le niveau 2 (« toute propriété de propriétés… ») est du troisième ordre.",
        },
        {
          b: "piege",
          titre: "plus d'arguments ne font pas monter d'un niveau",
          t: "« Admirer » relie deux personnes, « être entre » en relie trois : ces relations restent de niveau 1, comme « être sage ». Ce qui fait monter d'un niveau, c'est la **nature** des arguments (des propriétés au lieu d'individus), non leur **nombre**.",
        },
        {
          b: "histoire",
          titre: "d'où vient l'escalier",
          t: "Frege distingue déjà les concepts de premier et de second niveau (chapitre « Quantifier sur les propriétés », section « Frege et les concepts »). Russell en fait une hiérarchie sans fin, la théorie des types (1908), que Ramsey (1926) puis Church (1940) simplifient (chapitre « Types et ordre supérieur »). Ce chapitre suit l'escalier pour lui-même : ce qu'on dit à chaque marche, et ce que la logique y devient.",
        },
        {
          b: "retenir",
          t: [
            "Niveau 0 : les individus ; niveau 1 : leurs propriétés et relations ; niveau 2 : les propriétés et relations de propriétés ; et ainsi de suite.",
            "La logique d'ordre n quantifie sur les niveaux 0 à n − 1.",
            "Ce qui fait monter d'un niveau, c'est la nature des arguments, pas leur nombre.",
          ],
        },
      ],
    },
    {
      id: "langage",
      titre: "Le langage et la sémantique de l'ordre n",
      blocs: [
        {
          b: "p",
          t: "Pour monter d'une marche, on refait au niveau 2 ce que le second ordre a fait au niveau 1 : des lettres fixes, des variables et des quantificateurs. Rien d'autre ne change.",
        },
        {
          b: "def",
          titre: "le langage du troisième ordre",
          t: [
            "Il reprend le langage du second ordre (chapitre « Le langage du second ordre ») et lui ajoute des **variables de niveau 2**, écrites en lettres rondes : *𝒳*, *𝒴*, *𝒵*. Il admet aussi des lettres fixes de niveau 2, comme *Rare* ou *Vertu*.",
            "Un nouvel atome, *𝒳(X)*, où *X* est de niveau 1. Il se lit « *X* tombe sous *𝒳* », ou « la propriété *X* a la propriété *𝒳* ».",
            "Deux nouveaux quantificateurs : *∀𝒳 φ* se lit « pour toute propriété de propriétés *𝒳*, φ » ; *∃𝒳 φ* se lit « il existe une propriété de propriétés *𝒳* telle que φ ».",
            "Le langage **d'ordre n** continue de même : des variables de chaque niveau de 0 à n − 1, et des atomes où un objet de niveau k + 1 s'applique à des objets de niveau k au plus.",
          ],
        },
        {
          b: "rem",
          t: "Le moteur du site dessine les formules jusqu'au second ordre. Les formules du troisième ordre et au-delà sont donc écrites ici en italique, sans couleurs.",
        },
        {
          b: "ex",
          titre: "lire trois formules du troisième ordre",
          t: [
            "*∃𝒳(𝒳(Sage) ∧ 𝒳(Courage) ∧ ¬𝒳(Avare))* : il existe une propriété de propriétés que la sagesse et le courage ont, et que l'avarice n'a pas. « Être une vertu » en est une.",
            "*∀X(Qualité(X) ∧ X(a) → X(b))* : $b$ a toutes les qualités de $a$. On quantifie au niveau 1, avec une lettre fixe de niveau 2.",
            "*∀𝒳(𝒳(F) → 𝒳(G))* : toute propriété de propriétés qu'a $F$, $G$ l'a aussi. C'est la définition de Leibniz, montée d'un étage.",
          ],
        },
        {
          b: "thm",
          nom: "l'identité des propriétés, à la manière de Leibniz",
          t: "En sémantique pleine (définie plus bas), *∀𝒳(𝒳(F) → 𝒳(G))* est vraie si et seulement si $∀x(F(x) ↔ G(x))$ l'est : deux propriétés sont identiques quand elles ont les mêmes éléments.",
          preuve: [
            "Si $F$ et $G$ ont les mêmes éléments, elles sont la même partie du domaine : toute famille qui contient l'une contient l'autre.",
            "Réciproquement, prends pour *𝒳* la famille qui ne contient que $F$. Elle contient $F$, donc elle contient $G$ : $G$ est $F$.",
            "Le langage du second ordre n'a pas d'égalité entre propriétés (chapitre « Ni complétude, ni compacité », section « La sémantique de Henkin ») ; le troisième ordre la **définit**, comme le second ordre définissait l'identité des individus.",
          ],
        },
        {
          b: "def",
          titre: "la sémantique pleine de l'ordre n",
          t: [
            "Une structure a un domaine $M$ d'individus et interprète les lettres fixes. Pour les variables, on prend **tout**, à chaque niveau : le niveau 1 parcourt *𝒫(M)*, l'ensemble des parties de $M$ (et *𝒫(Mᵏ)* pour les relations à k places) ; le niveau 2 parcourt *𝒫(𝒫(M))*, l'ensemble des familles de parties ; le niveau k + 1 parcourt toutes les parties du niveau k.",
            "*𝒳(X)* est vraie quand la partie donnée à *X* appartient à la famille donnée à *𝒳*.",
            "*∀𝒳 φ* est vraie quand φ est vraie pour **toute** famille de parties de $M$ ; *∃𝒳 φ*, quand elle l'est pour **au moins une**.",
          ],
        },
        {
          b: "ex",
          titre: "calculer sur deux individus",
          t: [
            "Prenons *M = {1, 2}*, *F = {1}* et *G = {2}*. Le niveau 1 a 2² = 4 éléments : ∅, {1}, {2}, {1, 2}. Le niveau 2 en a 2⁴ = 16 : toutes les familles qu'on forme avec ces quatre parties.",
            "*∃𝒳(𝒳(F) ∧ ¬𝒳(G))* est **vraie** : la famille {{1}} contient *F* et non *G*.",
            "*∀𝒳(𝒳(F) → 𝒳(G))* est **fausse**, avec le même témoin : un seul contre-exemple suffit.",
            "*∃𝒳∀X 𝒳(X)* est **vraie** : la famille de toutes les parties contient chaque propriété.",
            "*∀𝒳∃X 𝒳(X)* est **fausse** : la famille vide ne contient aucune propriété.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Niveau 1 : les propriétés", t: "Si $M$ a n individus, il y a 2ⁿ propriétés : 4 pour n = 2, 8 pour n = 3." },
            { titre: "Niveau 2 : les familles de propriétés", t: "2 à la puissance 2ⁿ : 16 pour n = 2, 256 pour n = 3, 65 536 pour n = 4." },
            { titre: "Niveau 3 : les familles de familles", t: "Pour n = 2 déjà, 2¹⁶ = 65 536 ; pour n = 3, 2²⁵⁶, un nombre de 78 chiffres. Essayer toutes les valeurs devient vite impossible." },
          ],
        },
        {
          b: "piege",
          titre: "une relation entre individus n'est pas une famille de propriétés",
          t: "Sur deux individus, on compte 16 relations binaires (il y a 4 couples, d'où 2⁴) et 16 familles de propriétés (il y a 4 propriétés, d'où 2⁴). Les nombres coïncident, les objets non : une relation binaire est une partie de *M × M*, de niveau 1 ; une famille de propriétés est une partie de *𝒫(M)*, de niveau 2. Sur trois individus, on trouve 512 relations binaires et 256 familles.",
        },
        {
          b: "rem",
          titre: "la suite de Cantor",
          t: "Sur les entiers, les domaines des niveaux forment la suite ℕ, *𝒫(ℕ)*, *𝒫(𝒫(ℕ))*…, dont les tailles croissent strictement : ℵ₀ < 2^ℵ₀ < 2^(2^ℵ₀) < … C'est le théorème de Cantor (chapitre « Rappels de théorie des ensembles » de la logique « Métathéorie », section « Le théorème de Cantor ») : aucun niveau n'est en bijection avec celui du dessous. En sémantique pleine, l'escalier ne se replie jamais sur lui-même.",
        },
        {
          b: "h",
          t: "La sémantique de Henkin, à tous les étages",
        },
        {
          b: "p",
          t: "Au second ordre, Henkin remplace « toutes les parties » par une collection de parties admissibles (chapitre « Ni complétude, ni compacité », section « La sémantique de Henkin »). L'idée, celle de la boutique qui n'a pas tout le catalogue en rayon, vaut à chaque étage : la structure dit quels objets elle fournit.",
        },
        {
          b: "def",
          titre: "modèle général d'ordre n",
          t: [
            "Un domaine $M$ d'individus, puis, pour chaque niveau, une collection d'objets **admissibles** : *D₁ ⊆ 𝒫(M)* au niveau 1, *D₂ ⊆ 𝒫(D₁)* au niveau 2, et ainsi de suite. Les variables de niveau k ne parcourent que *Dₖ*.",
            "On impose la **compréhension** à chaque niveau : toute famille définie par une formule (avec des paramètres pris dans le modèle) est admissible.",
            "Le modèle est **plein** quand chaque niveau contient toutes les parties du précédent : *D₁ = 𝒫(M)*, *D₂ = 𝒫(D₁)*… La sémantique pleine est ce cas particulier.",
          ],
        },
        {
          b: "ex",
          titre: "sur un domaine fini, Henkin redonne tout",
          t: "Si $M$ est fini, tout modèle général qui satisfait la compréhension est plein, à chaque étage. Au niveau 1, c'est un résultat du chapitre « Ni complétude, ni compacité » : chaque partie finie se définit avec des paramètres. Au niveau 2, chaque propriété admissible *X* donne la famille {*X*}, définie par la formule « *Y* a les mêmes éléments que *X* » ; toute famille est une réunion finie de telles familles, définie par une disjonction. Les deux sémantiques ne diffèrent donc que sur un domaine infini.",
        },
        {
          b: "retenir",
          t: [
            "Le troisième ordre ajoute des variables de niveau 2 (*𝒳*), des atomes *𝒳(X)* et les quantificateurs *∀𝒳*, *∃𝒳* ; l'ordre n continue de même.",
            "En sémantique pleine, le niveau k + 1 parcourt toutes les parties du niveau k : *M*, *𝒫(M)*, *𝒫(𝒫(M))*…",
            "Au troisième ordre, l'identité de deux propriétés se définit à la manière de Leibniz.",
            "La sémantique de Henkin ne garde à chaque niveau que des objets admissibles, avec la compréhension ; sur un domaine fini, elle coïncide avec la sémantique pleine.",
          ],
        },
      ],
    },
    {
      id: "ajout",
      titre: "Ce que chaque ordre ajoute",
      blocs: [
        {
          b: "p",
          t: "Une marche de plus donne des mots nouveaux. Disent-ils des choses nouvelles ? Il faut séparer trois questions, que l'on mélange souvent quand on demande si le troisième ordre est « la même chose » que le second.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le même langage ? Non", t: "Le troisième ordre écrit ce que le second ne peut pas écrire : des propriétés de propriétés (« la sagesse est rare »), l'identité de deux propriétés, un bon ordre sur les parties de ℕ (chapitre « Ce qu'on peut exprimer », section « Bon ordre et bonne fondation »)." },
            { titre: "2. Le même pouvoir d'expression sur une structure donnée ? Non", t: "Sur un domaine infini fixé, comme ℕ, le troisième ordre exprime des propriétés que le second n'exprime pas : le théorème ci-dessous en donne une. Mais ce gain dépend des individus choisis : le troisième ordre sur ℕ vaut à peu près le second ordre sur ℝ (plus bas)." },
            { titre: "3. La même difficulté logique ? Oui, en un sens précis", t: "La validité du troisième ordre, et de tout ordre, se ramène à celle du second (Hintikka, Montague : section « Ce que la métathéorie en dit »). Le second ordre contient déjà toute la difficulté de la logique d'ordre supérieur." },
          ],
        },
        {
          b: "thm",
          nom: "chaque ordre dit la vérité de l'ordre précédent",
          t: "L'ensemble des phrases (codées par des entiers) qui sont vraies dans l'arithmétique du second ordre, en sémantique pleine, se définit par une formule du troisième ordre sur ℕ, mais par aucune formule du second ordre.",
          preuve: [
            "Au troisième ordre. Une **relation de satisfaction** relie un code de formule à des valeurs pour ses variables : des entiers et des ensembles d'entiers. Elle a un argument de niveau 1 : elle est de niveau 2. On écrit au troisième ordre : « il existe une relation de satisfaction qui suit les clauses de Tarski (pour $¬$, pour $∧$, pour $∀x$, pour $∀X$) et qui contient le code de la phrase ». Comme une seule relation suit ces clauses, la formule définit exactement l'ensemble des phrases vraies.",
            "Pas au second ordre. Le théorème de Tarski (chapitre « Codage de Gödel et diagonalisation », section « Indéfinissabilité de la vérité : Tarski et le Menteur ») vaut au second ordre comme au premier : par le lemme diagonal, une formule qui définirait la vérité de son propre langage permettrait d'écrire un Menteur.",
            "Le même raisonnement, une marche plus haut, montre que le quatrième ordre définit la vérité du troisième, et ainsi de suite : à chaque marche, on gagne de quoi parler de la précédente.",
          ],
        },
        {
          b: "piege",
          titre: "monter d'un ordre n'ajoute pas d'individus",
          t: "Sur ℕ, le troisième ordre parle toujours des mêmes entiers : aucun entier nouveau n'apparaît. Ce qu'il ajoute, ce sont des objets au-dessus d'eux (des ensembles de réels, des relations entre ensembles d'entiers), et des choses nouvelles à dire sur les entiers eux-mêmes, comme la vérité du second ordre.",
        },
        {
          b: "h",
          t: "Le rez-de-chaussée compte : le second ordre sur ℝ, le troisième sur ℕ",
        },
        {
          b: "p",
          t: "Un nombre réel se code par un ensemble d'entiers, par exemple par son développement binaire : ℝ et *𝒫(ℕ)* sont en bijection (chapitre « Rappels de théorie des ensembles », section « Le continu : ℝ et les parties de ℕ »). Un ensemble de réels est donc un objet de niveau 1 si l'on prend les réels pour individus, et de niveau 2 si l'on prend les entiers.",
        },
        {
          b: "ex",
          titre: "l'hypothèse du continu, pas à pas",
          t: [
            "L'énoncé : « toute partie infinie de ℝ est dénombrable ou en bijection avec ℝ ».",
            "Pris sur ℝ, il quantifie sur les parties de ℝ et sur des bijections, qui sont des relations entre réels : tout cela est de niveau 1, et la phrase est du **second ordre**. C'est elle qu'emploie le théorème de Kreisel (chapitre « La sémantique pleine », section « Ce qu'« toutes les parties » suppose »).",
            "Pris sur ℕ, chaque partie de ℝ devient une famille d'ensembles d'entiers, de niveau 2 : la même phrase est du **troisième ordre**.",
            "Et l'on ne peut pas redescendre : on démontre, par la méthode du forçage de Cohen, qu'aucune phrase de l'arithmétique du second ordre ne lui équivaut dans la théorie des ensembles ZFC. Vue depuis ℕ, l'hypothèse du continu demande vraiment la troisième marche.",
          ],
        },
        {
          b: "rem",
          titre: "la règle générale",
          t: "Le niveau k + 1 au-dessus de $M$ est le niveau k au-dessus de *𝒫(M)*. L'ordre d'un énoncé mathématique n'est donc pas absolu : il dépend de ce qu'on prend pour individus, et l'on descend d'un ordre en prenant des individus « plus gros ». Sur un domaine **fini**, en revanche, chaque niveau est fini : la vérité d'une phrase de n'importe quel ordre s'y calcule, comme au second ordre.",
        },
        {
          b: "histoire",
          titre: "Gödel : des types toujours plus hauts",
          t: [
            "Gödel note en 1931 que les énoncés indécidables qu'il construit deviennent décidables quand on ajoute des types plus élevés ; il y voit la vraie raison de l'incomplétude : la suite des types se prolonge sans fin, au-delà même des types finis, alors qu'un système formel n'en contient jamais qu'une partie. En 1936, il ajoute que passer d'un ordre au suivant raccourcit énormément certaines démonstrations.",
            "Un exemple de gain : l'arithmétique du second ordre démontre la cohérence de l'arithmétique de Peano (chapitre « Ni complétude, ni compacité ») ; de même, celle du troisième ordre démontre la cohérence de celle du second, grâce à la définition de la vérité donnée plus haut.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Le troisième ordre n'est pas le second : il écrit davantage et, sur un domaine infini fixé, il exprime davantage (par exemple la vérité du second ordre).",
            "L'ordre d'un énoncé dépend des individus choisis : le second ordre sur ℝ vaut à peu près le troisième ordre sur ℕ.",
            "Dans un système de preuve, chaque ordre démontre des énoncés nouveaux sur les entiers et raccourcit des preuves (Gödel).",
          ],
        },
      ],
    },
    {
      id: "omega",
      titre: "L'ordre ω",
      blocs: [
        {
          b: "p",
          t: "Pourquoi s'arrêter à une marche précise ? La logique **d'ordre ω** les prend toutes à la fois. Pense à un immeuble sans dernier étage : chaque visite n'en parcourt qu'un nombre fini, mais aucune ne bute sur un plafond.",
        },
        {
          b: "def",
          titre: "logique d'ordre ω",
          t: [
            "Elle a des variables de **tous** les niveaux finis 0, 1, 2…, et des atomes où un objet de niveau k + 1 s'applique à des objets de niveau k au plus.",
            "Chaque formule est finie : elle n'emploie qu'un nombre fini de niveaux. Ce qui est infini, c'est la réserve de niveaux, non les formules : ce n'est pas une logique infinitaire.",
            "La lettre ω (oméga) vient de Cantor : elle désigne le premier ordinal infini, la suite 0, 1, 2… prise tout entière. « Ordre ω » veut donc dire « tous les ordres finis ».",
          ],
        },
        {
          b: "histoire",
          titre: "de Gödel à Church",
          t: [
            "Le système *P* dans lequel Gödel démontre ses théorèmes d'incomplétude (1931) est déjà d'ordre ω : il pose la hiérarchie des types des *Principia*, sans ramification, sur les entiers de Peano. Les entiers y forment le niveau de base ; viennent ensuite les ensembles d'entiers, les ensembles d'ensembles d'entiers, et ainsi de suite.",
            "Church (*A formulation of the simple theory of types*, 1940) en donne la forme moderne, la **théorie simple des types**. Les niveaux y deviennent des types : *ι* pour les individus, *o* pour les valeurs de vérité, *ι → o* pour les propriétés, *(ι → o) → o* pour les propriétés de propriétés ; les termes s'écrivent dans le λ-calcul. Le chapitre suivant présente cette écriture (section « Les types simples »).",
          ],
        },
        {
          b: "p",
          t: "Avec ses fonctions de tous les types, la théorie de Church est ce qu'on appelle aujourd'hui la **logique d'ordre supérieur** (en anglais *higher-order logic*, abrégé HOL).",
        },
        {
          b: "piege",
          titre: "quatre ω à ne pas confondre",
          t: "La lettre ω revient dans quatre notions qui n'ont presque rien à voir. Les voici côte à côte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'ordre ω", t: "Une **logique** dont les variables montent à tous les niveaux finis : celle de ce chapitre." },
            { titre: "Un ω-modèle", t: "Un **modèle de l'arithmétique** dont les entiers sont les vrais entiers 0, 1, 2…, sans entier non standard ; au second ordre, ses ensembles peuvent ne pas être tous les ensembles d'entiers. Voir le chapitre « Les théorèmes d'incomplétude » (logique « Métathéorie »), section « Aller plus loin : l'incomplétude au second ordre »." },
            { titre: "La règle ω", t: "Une **règle de preuve** infinie : des prémisses $φ(0)$, $φ(1)$, $φ(2)$…, une pour chaque entier, on conclut $∀x φ(x)$. La « ω-logique » est le calcul muni de cette règle. Même chapitre, même section." },
            { titre: "L'ω-cohérence", t: "Une **propriété d'une théorie** arithmétique : ne pas démontrer à la fois $∃x A(x)$ et chacune des phrases $¬A(0)$, $¬A(1)$, $¬A(2)$… Gödel la suppose en 1931. Même chapitre, section « Le vocabulaire : ce qu'on suppose, ce qu'on affirme »." },
          ],
        },
        {
          b: "p",
          t: "Le seul point commun est la lettre : ω y désigne toujours la suite des entiers. Dans « ordre ω », elle compte des **niveaux** ; dans les trois autres, elle parle des **entiers** de l'arithmétique. Un ω-modèle n'est donc pas un modèle de la logique d'ordre ω, et une théorie d'ordre ω peut fort bien n'être pas ω-cohérente.",
        },
        {
          b: "retenir",
          t: [
            "L'ordre ω prend tous les niveaux finis ; chaque formule n'en emploie qu'un nombre fini.",
            "Sa forme moderne est la théorie simple des types de Church (1940), qu'on appelle aussi logique d'ordre supérieur.",
            "Ordre ω, ω-modèle, règle ω, ω-cohérence : quatre notions distinctes, qui ne partagent que la lettre.",
          ],
        },
      ],
    },
    {
      id: "metatheorie",
      titre: "Ce que la métathéorie en dit",
      blocs: [
        {
          b: "p",
          t: "Le second ordre plein a perdu la complétude, la compacité et le théorème de Löwenheim-Skolem (chapitre « Ni complétude, ni compacité »). Monter plus haut ne rend rien de tout cela. Plus surprenant : cela n'aggrave rien non plus.",
        },
        {
          b: "thm",
          nom: "aucun système complet, à aucun ordre supérieur",
          t: "Pour tout n ≥ 2, et pour l'ordre ω, aucun système de preuve effectif et correct n'est complet pour la sémantique pleine. La compacité et le théorème de Löwenheim-Skolem y échouent aussi.",
          preuve: "Une phrase du second ordre est aussi une phrase de l'ordre n, et elle y garde son sens : des niveaux ajoutés au-dessus ne changent pas la valeur d'une phrase qui n'en parle pas. Un système complet pour l'ordre n démontrerait donc toutes les phrases valides du second ordre, ce qui est impossible (même chapitre, section « Les trois pertes de la sémantique pleine »). Les contre-exemples à la compacité et à Löwenheim-Skolem du second ordre valent tels quels.",
        },
        {
          b: "h",
          t: "Les réductions de Hintikka et de Montague",
        },
        {
          b: "p",
          t: "On pourrait croire que chaque marche rend la logique plus difficile. Ce n'est pas le cas : toute la difficulté est déjà au second ordre. Une image : un hôtel de plusieurs étages peut tenir son registre sur une seule liste, où chaque chambre a un numéro et la mention de son étage. On perd la forme de l'immeuble, pas les chambres.",
        },
        {
          b: "thm",
          nom: "Hintikka (1955) ; Montague (1965)",
          t: "Pour toute phrase $φ$ d'un ordre fini, on construit, par un procédé mécanique, une phrase $ψ$ du second ordre telle que $φ$ est valide (en sémantique pleine) si et seulement si $ψ$ est valide. Une phrase d'ordre ω n'employant qu'un nombre fini de niveaux, le résultat vaut aussi pour l'ordre ω. Hintikka l'établit pour la théorie des types (*Reductions in the theory of types*) ; Montague reprend et généralise ces réductions.",
          preuve: [
            "L'idée, au troisième ordre, pour une phrase $φ$ qui ne parle que de propriétés (les relations se traitent de même). On traduit $φ$ en une phrase du second ordre sur un **domaine élargi**, qui contient les individus et, à côté d'eux, des « codes » des propriétés. On emploie trois lettres fixes : $I$ (« être un individu »), $S$ (« être un code ») et $E$ (« $x$ a la propriété codée par $y$ »).",
            "Chaque niveau descend d'un cran. Un individu reste un individu : *∀x* devient *∀x(I(x) → …)*. Une propriété devient un code, c'est-à-dire un individu du domaine élargi : *∀X* devient *∀y(S(y) → …)*, et l'atome *X(x)* devient $E(x, y)$. Une famille de propriétés devient une partie de l'ensemble des codes : *∀𝒳* devient une quantification du second ordre $∀Z$ sur les parties de $S$, et *𝒳(X)* devient $Z(y)$. Les lettres fixes se traduisent de même.",
            "Il reste à forcer les codes à représenter **toutes** les propriétés, une fois chacune : c'est ce que disent l'axiome « Plein » et l'axiome d'extensionnalité, affichés ci-dessous, avec l'axiome qui dit que $E$ relie des individus à des codes. En sémantique pleine, dans tout modèle de ces axiomes, les individus et les codes forment exactement un ensemble $M$ et une copie de *𝒫(M)* : un domaine élargi.",
            "On pose alors $ψ$ : « si ces axiomes sont vrais et s'il y a un individu, alors la traduction de $φ$ est vraie ». $ψ$ est valide si et seulement si la traduction est vraie dans chaque domaine élargi, c'est-à-dire si et seulement si $φ$ est vraie dans chaque structure pleine du troisième ordre. Pour l'ordre n, on recommence n − 2 fois.",
          ],
        },
        {
          b: "formule",
          f: PLEIN,
          legende: "L'axiome « Plein » : toute partie $X$ des individus est codée par un élément $y$ de $S$. Il quantifie sur **toutes** les parties du domaine élargi : il ne fait ce travail qu'en sémantique pleine.",
        },
        {
          b: "formule",
          f: EXTENSIONNALITE,
          legende: "L'extensionnalité : deux codes qui ont les mêmes éléments sont un seul et même code.",
        },
        {
          b: "evaluateur-po",
          structure: elargi,
          formules: [PLEIN, EXTENSIONNALITE, "∀X(∀y(X(y) → S(y)) → (X(c) → X(d)))", REUNION],
          legende: "Le domaine élargi au-dessus de *M = {1, 2}* : $3$ code ∅, $4$ code {1}, $5$ code {2}, $6$ code {1, 2}. « Plein » et l'extensionnalité sont vraies. La troisième formule traduit *∀𝒳(𝒳(F) → 𝒳(G))* pour *F = {1}* (code $c$) et *G = {2}* (code $d$) : fausse, comme au troisième ordre. La quatrième traduit « toute famille de propriétés a une réunion » : vraie.",
        },
        {
          b: "evaluateur-po",
          structure: troue,
          formules: [PLEIN, REUNION],
          legende: "Retirons le code de {1, 2}. « Plein » devient fausse : la partie {1, 2} n'a plus de code. « Toute famille a une réunion » aussi : la famille formée de {1} et de {2} n'a pas de réunion codée. Ce domaine troué ressemble à un modèle de Henkin qui ne satisfait même pas la compréhension, puisque {1, 2} est définie par la formule $I(x)$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la réduction dit", t: "La validité d'un ordre quelconque n'est pas plus difficile que celle du second ordre : qui saurait reconnaître les phrases valides du second ordre saurait reconnaître celles de tous les ordres. Comme le second ordre est contenu dans chacun des suivants, tous ces problèmes ont exactement la même difficulté." },
            { titre: "Elle ne dit pas que φ et ψ ont le même sens", t: "$ψ$ parle d'autres structures, plus grandes (les domaines élargis), non de la structure de départ. Sur une structure donnée, comme ℕ, le troisième ordre exprime toujours plus que le second (section « Ce que chaque ordre ajoute »)." },
            { titre: "Elle ne rend pas la complétude", t: "La validité du second ordre n'est pas récursivement énumérable : s'y ramener ne fournit aucun système de preuve complet." },
            { titre: "Elle repose sur la sémantique pleine", t: "C'est la quantification sur **toutes** les parties qui fait dire à « Plein » que chaque propriété a son code. Dans un modèle de Henkin, rien ne l'assure." },
          ],
        },
        {
          b: "piege",
          titre: "« se ramène à » n'est pas « équivaut à »",
          t: "Dire que le troisième ordre « se ramène » au second, c'est parler de la **validité** : une question sur toutes les structures du troisième ordre devient une question sur toutes les structures du second ordre. Ce n'est pas dire que chaque phrase du troisième ordre a une sœur du second ordre qui dit la même chose de la même structure. La première affirmation est vraie ; la seconde est fausse.",
        },
        {
          b: "h",
          t: "La complétude de Henkin pour la théorie des types",
        },
        {
          b: "thm",
          nom: "Henkin (1950)",
          t: "Le calcul de la théorie simple des types de Church est correct et complet pour les **modèles généraux** : une formule en est un théorème si et seulement si elle est vraie dans tous les modèles généraux qui satisfont la compréhension et les autres axiomes du système, comme l'extensionnalité (Henkin, *Completeness in the theory of types*).",
          preuve: "Henkin reprend la méthode de sa preuve de complétude du premier ordre (chapitre « La complétude », section « La preuve de Henkin au premier ordre ») : on étend un ensemble cohérent de formules en un ensemble maximal muni de témoins, puis on bâtit le modèle avec les termes eux-mêmes, type par type, en identifiant deux termes dont l'égalité est démontrable. Le second ordre en est le cas particulier vu au chapitre « Ni complétude, ni compacité ».",
        },
        {
          b: "p",
          t: "Tout ce qui valait au second ordre de Henkin vaut alors à chaque ordre et à l'ordre ω : la compacité et Löwenheim-Skolem reviennent, et l'on perd la catégoricité (chapitre « Ni complétude, ni compacité », section « Ce que coûte la sémantique de Henkin »). Löwenheim-Skolem a même une conséquence frappante : une théorie dénombrable qui a un modèle général en a un où **tous** les niveaux sont dénombrables. La suite de Cantor, qui grandit sans fin en sémantique pleine, s'aplatit.",
        },
        {
          b: "h",
          t: "Le premier ordre à plusieurs sortes, et les types",
        },
        {
          b: "p",
          t: "Comme au second ordre, la sémantique de Henkin d'ordre n est du premier ordre déguisé : une sorte d'objets par type, des relations d'application, et les axiomes de compréhension. Les sortes du chapitre « Ni complétude, ni compacité » (section « Les logiques à plusieurs sortes ») se lisent alors comme des types simples.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La sorte ι : le type ι", t: "La sorte des individus est le type *ι* de Church." },
            { titre: "La sorte π₀ : le type o", t: "La sorte des propositions (arité 0) est le type *o* des valeurs de vérité." },
            { titre: "Les sortes πₙ : les types ι → … → ι → o", t: "La sorte *π₁* des ensembles d'individus est le type *ι → o* des propriétés ; *π₂* correspond à *ι → ι → o*, et *πₙ* au type à n flèches issues de *ι*." },
            { titre: "La sorte (π₁, π₁) : le type (ι → o) → (ι → o) → o", t: "La constante qui ordonne les parties de ℕ (chapitre « Ce qu'on peut exprimer », section « Bon ordre et bonne fondation ») relie deux ensembles d'entiers : c'est un objet de niveau 2." },
          ],
        },
        {
          b: "piege",
          titre: "l'indice de πₙ compte des places, pas des étages",
          t: "L'indice de *πₙ* est l'**arité** : *π₁*, *π₂*, *π₃* sont toutes de niveau 1, ce sont des relations entre individus. Pour monter d'un étage, il faut des sortes nouvelles, dont les arguments sont des objets des sortes *πₙ*. L'ordre ω demande ainsi une infinité de sortes : la définition des signatures à plusieurs sortes l'autorise (un ensemble de sortes fini ou dénombrable).",
        },
        {
          b: "retenir",
          t: [
            "À aucun ordre supérieur, ni à l'ordre ω, la sémantique pleine n'a de système de preuve complet.",
            "Hintikka et Montague : la validité de tout ordre se ramène à celle du second ordre ; cela ne dit pas que les phrases se traduisent avec le même sens.",
            "Henkin (1950) : la théorie des types est complète pour les modèles généraux, qui sont du premier ordre à plusieurs sortes, une sorte par type.",
          ],
        },
      ],
    },
    {
      id: "usages",
      titre: "À quoi servent les ordres supérieurs",
      blocs: [
        {
          b: "p",
          t: "Les logiques d'ordre supérieur ne sont pas une curiosité : elles ont servi à fonder les mathématiques, à décrire le sens des langues, et elles font tourner aujourd'hui des logiciels qui vérifient des démonstrations.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Russell et Whitehead (1910-1913)", t: "Les *Principia Mathematica* bâtissent les mathématiques dans une théorie des types **ramifiée**, qui monte à tous les niveaux finis (chapitre « Types et ordre supérieur »)." },
            { titre: "Gödel (1931)", t: "Les théorèmes d'incomplétude sont d'abord démontrés pour le système *P*, d'ordre ω sur les entiers." },
            { titre: "Church (1940)", t: "La théorie simple des types et le λ-calcul typé, cadre commun des logiciens et des informaticiens." },
            { titre: "Montague (1970-1973)", t: "Une logique intensionnelle typée pour décrire le sens de l'anglais. Ses types *e* (les entités) et *t* (les valeurs de vérité) sont le *ι* et le *o* de Church." },
            { titre: "Isabelle/HOL, HOL4, HOL Light", t: "Des assistants de preuve fondés sur la théorie simple des types de Church : on y écrit des énoncés de tous les ordres, et la machine vérifie chaque pas." },
            { titre: "Coq (Rocq), Lean", t: "Ils vont au-delà des types simples : leurs types peuvent dépendre de termes. Voir le chapitre « Preuves et programmes » de la logique intuitionniste, section « Quantificateurs, types dépendants et assistants de preuve »." },
          ],
        },
        {
          b: "ex",
          titre: "Montague : « tout homme » est une propriété de propriétés",
          t: [
            "Dans la grammaire de Montague, le groupe nominal « tout homme » ne désigne ni un homme ni l'ensemble des hommes : il désigne la famille des propriétés que possède tout homme, *{X : ∀x(Homme(x) → X(x))}*. C'est un objet de niveau 2.",
            "« Tout homme est mortel » dit alors que la propriété « mortel » appartient à cette famille.",
            "Pas à pas : appartenir à la famille, c'est vérifier la condition qui la définit. On obtient $∀x(Homme(x) → Mortel(x))$, la traduction habituelle du premier ordre.",
            "L'intérêt : « Socrate » reçoit le même genre de sens, la famille des propriétés de Socrate, et « Socrate est mortel » se calcule comme « tout homme est mortel ». Le sujet est toujours une propriété de propriétés, et le groupe verbal une propriété qu'on lui donne. Sur la thèse de Montague (les langues naturelles comme langages formels), voir le chapitre « Traduire en langage du premier ordre » de la logique des prédicats, section « Ce qui ne se traduit pas ».",
          ],
        },
        {
          b: "piege",
          titre: "un assistant de preuve n'échappe pas à Gödel",
          t: "Isabelle/HOL ou HOL4 démontrent des énoncés de tous les ordres, mais leur calcul est un système de preuve effectif : correct pour la sémantique pleine, il n'est complet que pour celle de Henkin. Des énoncés vrais en sémantique pleine y restent indémontrables, comme dans tout système de ce genre.",
        },
        {
          b: "retenir",
          titre: "ce qu'il faut garder du chapitre",
          t: [
            "Niveaux : les individus (0), leurs propriétés (1), les propriétés de propriétés (2)… ; l'ordre n quantifie sur les niveaux 0 à n − 1, l'ordre ω sur tous.",
            "Le troisième ordre n'est pas le second : il écrit et exprime davantage, et chaque marche permet de dire la vérité de la précédente ; mais l'ordre d'un énoncé dépend des individus choisis (ℝ face à ℕ).",
            "Métathéorie : pas de système complet en sémantique pleine ; la validité de tout ordre se ramène à celle du second (Hintikka, Montague) ; la sémantique de Henkin rend la complétude (Henkin, 1950).",
            "Ordre ω, ω-modèle, règle ω, ω-cohérence : quatre notions distinctes.",
            "Usages : les Principia, le système de Gödel, les types de Church, la sémantique de Montague, les assistants de preuve.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "o1",
      niveau: 1,
      notions: ["niveaux"],
      type: "qcm",
      question: "Dans « la sagesse est une qualité rare », de quel niveau est la propriété « être rare » ?",
      options: [
        { t: "Niveau 0, comme un individu.", pourquoi: "« Rare » n'est pas un individu : c'est quelque chose qu'on dit d'une qualité." },
        { t: "Niveau 1, comme « être sage ».", pourquoi: "« Être sage » se dit des personnes. « Rare » se dit de la qualité elle-même : un cran plus haut." },
        { t: "Niveau 2 : elle s'applique à une propriété d'individus.", juste: true, pourquoi: "Son argument, « être sage », est de niveau 1 ; elle est donc de niveau 2." },
      ],
    },
    {
      id: "o2",
      niveau: 1,
      notions: ["niveaux"],
      type: "vraifaux",
      affirmation: "« Admirer », qui relie deux personnes, est une propriété de propriétés, puisqu'elle a deux arguments.",
      juste: false,
      pourquoi: "Ses deux arguments sont des individus : elle est de niveau 1, comme « être sage ». Le niveau dépend de la nature des arguments, non de leur nombre.",
    },
    {
      id: "o3",
      niveau: 1,
      notions: ["ordre-n"],
      type: "qcm",
      question: "Sur quels niveaux la logique du troisième ordre quantifie-t-elle ?",
      options: [
        { t: "Sur les niveaux 0, 1 et 2.", juste: true, pourquoi: "La logique d'ordre n quantifie sur les niveaux 0 à n − 1 : pour n = 3, les individus, les propriétés et les propriétés de propriétés." },
        { t: "Sur le seul niveau 2.", pourquoi: "Elle garde les quantificateurs des ordres inférieurs : $∀x$ et $∀X$ restent disponibles." },
        { t: "Sur les niveaux 0 à 3.", pourquoi: "Le niveau 3, celui des familles de familles, demande le quatrième ordre." },
      ],
    },
    {
      id: "o4",
      niveau: 1,
      notions: ["omega"],
      type: "qcm",
      question: "Que veut dire « logique d'ordre ω » ?",
      options: [
        { t: "Une logique qui a des variables de tous les niveaux finis à la fois.", juste: true, pourquoi: "ω désigne la suite 0, 1, 2… tout entière : tous les ordres finis sont réunis." },
        { t: "Une logique dont les formules peuvent être infiniment longues.", pourquoi: "Ses formules sont finies : chacune n'emploie qu'un nombre fini de niveaux. Les formules infinies sont l'affaire des logiques infinitaires." },
        { t: "Une logique qui ne parle que des entiers naturels.", pourquoi: "Ses individus peuvent être n'importe quoi ; ce sont les **niveaux** qui sont numérotés par les entiers." },
      ],
    },
    {
      id: "o5",
      niveau: 1,
      notions: ["quatre-omega"],
      type: "qcm",
      question: "Qu'est-ce qu'un ω-modèle ?",
      options: [
        { t: "Un modèle de l'arithmétique dont les entiers sont les entiers standard 0, 1, 2…, sans entier non standard.", juste: true, pourquoi: "C'est le sens de la notion en métathéorie de l'arithmétique ; au second ordre, ses ensembles peuvent ne pas être tous les ensembles d'entiers." },
        { t: "Un modèle de la logique d'ordre ω.", pourquoi: "C'est la confusion à éviter : « ω-modèle » parle des entiers d'un modèle, non du nombre de niveaux d'une logique." },
        { t: "Un modèle d'une théorie ω-cohérente.", pourquoi: "L'ω-cohérence est une propriété des théories, un ω-modèle est une structure. Les deux sont liés (une théorie qui a un ω-modèle est ω-cohérente), mais ce ne sont pas les mêmes notions." },
      ],
    },
    {
      id: "o6",
      niveau: 2,
      notions: ["niveaux", "ordre-n"],
      type: "formaliser",
      phrase: "Si le père est patient, Fatima l'est aussi ; et si le père est généreux, Fatima l'est aussi.",
      dictionnaire: { a: "le père", b: "Fatima", P: "x est patient", G: "x est généreux" },
      attendue: "(P(a) → P(b)) ∧ (G(a) → G(b))",
      consigne: "Avec une liste fixe de qualités, nul besoin de quantifier sur les propriétés : le premier ordre suffit.",
    },
    {
      id: "o7",
      niveau: 2,
      notions: ["ordre-n"],
      type: "formaliser",
      phrase: "Fatima a une propriété que son père n'a pas.",
      dictionnaire: { a: "le père", b: "Fatima" },
      attendue: "∃X(X(b) ∧ ¬X(a))",
      consigne: "On quantifie sur le niveau 1 : c'est du second ordre.",
    },
    {
      id: "o8",
      niveau: 2,
      notions: ["langage-3"],
      type: "qcm",
      question: "Soit *𝒳* une variable de propriétés de propriétés, *X* une variable de propriétés et $x$ une variable d'individus. Laquelle de ces expressions est un atome bien formé du troisième ordre ?",
      options: [
        { t: "*𝒳(X)*", juste: true, pourquoi: "Un objet de niveau 2 s'applique à un objet de niveau 1 : « *X* tombe sous *𝒳* »." },
        { t: "*X(𝒳)*", pourquoi: "Une propriété d'individus ne prend pas pour argument une famille de propriétés : les niveaux sont inversés." },
        { t: "*𝒳(x)*", pourquoi: "*𝒳* attend une propriété, non un individu : il manque un niveau." },
      ],
    },
    {
      id: "o9",
      niveau: 2,
      notions: ["semantique-pleine"],
      type: "nombre",
      question: "En sémantique pleine, sur un domaine de 2 individus, combien de valeurs une variable de niveau 2 (une famille de propriétés) peut-elle prendre ?",
      reponse: 16,
      pourquoi: "Il y a 2² = 4 propriétés (∅, {1}, {2}, {1, 2}) ; une famille en est une partie, d'où 2⁴ = 16 familles.",
    },
    {
      id: "o10",
      niveau: 2,
      notions: ["semantique-pleine", "cantor"],
      type: "nombre",
      question: "Et sur un domaine de 3 individus, combien de familles de propriétés ?",
      reponse: 256,
      pourquoi: "2³ = 8 propriétés, donc 2⁸ = 256 familles de propriétés. Chaque niveau est exponentiellement plus grand que le précédent.",
    },
    {
      id: "o11",
      niveau: 2,
      notions: ["cantor", "semantique-pleine"],
      type: "qcm",
      question: "Sur 2 individus, on compte 16 relations binaires et 16 familles de propriétés. Qu'en conclure ?",
      options: [
        { t: "Rien : les nombres coïncident par hasard, mais une relation binaire est de niveau 1 et une famille de propriétés de niveau 2.", juste: true, pourquoi: "On trouve 2⁴ des deux côtés parce qu'il y a 4 couples et 4 propriétés. Sur 3 individus, on obtient 512 relations et 256 familles." },
        { t: "Que les relations binaires sont des familles de propriétés.", pourquoi: "Une relation binaire est un ensemble de couples d'individus, non un ensemble de propriétés." },
        { t: "Que le troisième ordre se ramène au second.", pourquoi: "Une coïncidence de nombres ne dit rien de tel ; la réduction de Hintikka porte sur la validité, pour de tout autres raisons." },
      ],
    },
    {
      id: "o12",
      niveau: 2,
      notions: ["quatre-omega"],
      type: "vraifaux",
      affirmation: "La règle ω conclut $∀x φ(x)$ à partir de l'infinité de prémisses $φ(0)$, $φ(1)$, $φ(2)$…",
      juste: true,
      pourquoi: "C'est une règle **infinie** : une prémisse par entier. Elle n'a rien à voir avec l'ordre ω d'une logique, qui compte des niveaux de variables.",
    },
    {
      id: "o13",
      niveau: 2,
      notions: ["quatre-omega", "omega"],
      type: "qcm",
      question: "Lequel de ces termes désigne une **logique** dont les variables montent à tous les niveaux finis ?",
      options: [
        { t: "L'ordre ω.", juste: true, pourquoi: "C'est la logique qui réunit tous les ordres finis." },
        { t: "L'ω-cohérence.", pourquoi: "C'est une propriété d'une théorie arithmétique, que Gödel suppose en 1931." },
        { t: "Un ω-modèle.", pourquoi: "C'est un modèle de l'arithmétique sans entier non standard." },
        { t: "La règle ω.", pourquoi: "C'est une règle de preuve infinie, non une logique d'ordre supérieur." },
      ],
    },
    {
      id: "o39",
      niveau: 2,
      notions: ["ordre-n", "niveaux"],
      type: "qcm",
      question: "« Tout ce qui est vrai de la générosité est vrai du courage » (en parcourant toutes les propriétés de propriétés) : de quel ordre est cette phrase ?",
      options: [
        { t: "Du troisième ordre.", juste: true, pourquoi: "Elle quantifie sur les propriétés de propriétés, des objets de niveau 2." },
        { t: "Du second ordre.", pourquoi: "Le second ordre quantifie sur les propriétés d'individus ; ici on parcourt ce qu'on dit des propriétés elles-mêmes." },
        { t: "Du premier ordre.", pourquoi: "Elle ne parle d'aucun individu en particulier, et elle quantifie bien au-delà des individus." },
      ],
    },
    {
      id: "o14",
      niveau: 3,
      notions: ["reduction"],
      type: "modele",
      structure: elargi,
      formule: PLEIN,
      consigne: "Domaine élargi au-dessus de {1, 2} : $I$ contient les individus 1 et 2 ; $S$ contient les codes 3 (∅), 4 ({1}), 5 ({2}) et 6 ({1, 2}) ; $E(x, y)$ dit que $x$ appartient à la partie codée par $y$. L'axiome « Plein » est-il vrai ?",
      explication: "Oui : chacune des quatre parties de {1, 2} a son code.",
    },
    {
      id: "o15",
      niveau: 3,
      notions: ["reduction", "henkin"],
      type: "modele",
      structure: troue,
      formule: PLEIN,
      consigne: "On a retiré le code 6 de {1, 2}. L'axiome « Plein » est-il encore vrai ?",
      explication: "Non : la partie {1, 2} des individus n'a plus de code. Ce domaine troué ressemble à un modèle de Henkin auquel il manque un objet.",
    },
    {
      id: "o16",
      niveau: 3,
      notions: ["reduction", "langage-3"],
      type: "modele",
      structure: elargi,
      formule: "∀X(∀y(X(y) → S(y)) → (X(c) → X(d)))",
      consigne: "Dans le domaine élargi complet, cette formule traduit *∀𝒳(𝒳(F) → 𝒳(G))* avec *F = {1}* (code $c$) et *G = {2}* (code $d$). Est-elle vraie ?",
      explication: "Non : la partie {4} des codes contient $c$ sans contenir $d$. Au troisième ordre, la famille {{1}} sépare *F* et *G* : deux propriétés différentes ne sont pas identiques au sens de Leibniz.",
    },
    {
      id: "o17",
      niveau: 3,
      notions: ["langage-3"],
      type: "vraifaux",
      affirmation: "En sémantique pleine, *∀𝒳(𝒳(F) → 𝒳(G))* est vraie exactement quand $F$ et $G$ ont les mêmes éléments.",
      juste: true,
      pourquoi: "Si elles ont les mêmes éléments, c'est la même partie du domaine. Sinon, la famille qui ne contient que $F$ contient $F$ et non $G$.",
    },
    {
      id: "o18",
      niveau: 3,
      notions: ["henkin"],
      type: "nombre",
      question: "Un modèle général du troisième ordre satisfait la compréhension, et son domaine a 2 individus. Combien de familles de propriétés sont admissibles au niveau 2 ?",
      reponse: 16,
      pourquoi: "Sur un domaine fini, la compréhension force le modèle à être plein : les 4 propriétés sont admissibles, puis chaque famille se définit avec des paramètres. On retrouve les 2⁴ = 16 familles.",
    },
    {
      id: "o19",
      niveau: 3,
      notions: ["ajout"],
      type: "vraifaux",
      affirmation: "L'ensemble des phrases vraies de l'arithmétique du second ordre, en sémantique pleine, se définit par une formule de l'arithmétique du second ordre.",
      juste: false,
      pourquoi: "Le théorème de Tarski l'interdit, au second ordre comme au premier. Il faut monter au troisième ordre, où l'on quantifie sur une relation de satisfaction.",
    },
    {
      id: "o20",
      niveau: 3,
      notions: ["base"],
      type: "qcm",
      question: "Un ensemble de nombres réels est un objet de quel niveau ?",
      options: [
        { t: "Cela dépend des individus : niveau 1 si ce sont les réels, niveau 2 si ce sont les entiers, un réel étant codé par un ensemble d'entiers.", juste: true, pourquoi: "Le niveau d'un objet se compte à partir du rez-de-chaussée qu'on a choisi." },
        { t: "Toujours le niveau 1.", pourquoi: "C'est vrai si les réels sont les individus, non si ce sont les entiers : un réel y est déjà un ensemble d'entiers." },
        { t: "Toujours le niveau 2.", pourquoi: "C'est vrai si les entiers sont les individus, non si ce sont les réels." },
      ],
    },
    {
      id: "o21",
      niveau: 3,
      notions: ["incompletude"],
      type: "vraifaux",
      affirmation: "En sémantique pleine, la logique du troisième ordre a un système de preuve effectif, correct et complet.",
      juste: false,
      pourquoi: "Elle contient le second ordre, où un tel système n'existe pas : il démontrerait en particulier toutes les validités du second ordre.",
    },
    {
      id: "o22",
      niveau: 3,
      notions: ["sortes"],
      type: "qcm",
      question: "À quel type simple de Church correspond la sorte *π₁* des ensembles d'individus ?",
      options: [
        { t: "*ι → o*", juste: true, pourquoi: "Un ensemble d'individus est une propriété : on lui donne un individu, elle rend une valeur de vérité." },
        { t: "*o*", pourquoi: "C'est le type de la sorte *π₀*, celle des propositions." },
        { t: "*(ι → o) → o*", pourquoi: "C'est le type des propriétés de propriétés, de niveau 2." },
      ],
    },
    {
      id: "o23",
      niveau: 3,
      notions: ["usages"],
      type: "qcm",
      question: "Sur quelle théorie reposent les assistants de preuve Isabelle/HOL et HOL4 ?",
      options: [
        { t: "La théorie simple des types de Church.", juste: true, pourquoi: "HOL veut dire *higher-order logic* : la logique d'ordre supérieur de Church." },
        { t: "Une théorie des types dépendants.", pourquoi: "C'est le cas de Coq (Rocq) et de Lean." },
        { t: "La logique du premier ordre seule.", pourquoi: "On y quantifie sur des objets de tous les types." },
      ],
    },
    {
      id: "o24",
      niveau: 3,
      notions: ["cantor"],
      type: "vraifaux",
      affirmation: "*𝒫(𝒫(ℕ))* est en bijection avec *𝒫(ℕ)*.",
      juste: false,
      pourquoi: "Le théorème de Cantor dit qu'aucun ensemble n'est en bijection avec l'ensemble de ses parties ; appliqué à *𝒫(ℕ)*, il sépare les niveaux 1 et 2 au-dessus de ℕ.",
    },
    {
      id: "o25",
      niveau: 4,
      notions: ["reduction", "henkin"],
      type: "modele",
      structure: troue,
      formule: REUNION,
      consigne: "Dans le domaine troué (sans le code de {1, 2}), cette formule traduit « toute famille de propriétés a une réunion ». Est-elle vraie ?",
      explication: "Non : la famille formée de {1} et de {2} (codes 4 et 5) devrait avoir pour réunion {1, 2}, qui n'a plus de code.",
    },
    {
      id: "o26",
      niveau: 4,
      notions: ["reduction", "henkin"],
      type: "contremodele",
      vraies: [PLEIN, EXTENSIONNALITE, SORTES, "∃x I(x)", "∀x(I(x) ↔ ¬S(x))"],
      fausses: [],
      tailleMax: 3,
      consigne: "Construis un domaine élargi où $S$ code toutes les parties des individus, une fois chacune, et où $E$ ne relie que des individus à des codes. Un seul individu suffit.",
      explication: "Avec un individu, il faut deux codes : l'un pour la partie vide (relié à rien), l'autre pour la partie pleine (relié à l'individu).",
    },
    {
      id: "o27",
      niveau: 4,
      notions: ["reduction"],
      type: "qcm",
      question: "Que dit exactement la réduction de Hintikka ?",
      options: [
        { t: "Pour toute phrase $φ$ du troisième ordre, on construit une phrase $ψ$ du second ordre telle que $φ$ est valide si et seulement si $ψ$ l'est.", juste: true, pourquoi: "Elle porte sur la validité : une question sur toutes les structures du troisième ordre devient une question sur toutes les structures du second ordre." },
        { t: "Toute phrase du troisième ordre a, dans chaque structure, la même valeur qu'une phrase du second ordre.", pourquoi: "C'est faux : sur ℕ, le troisième ordre exprime des choses que le second n'exprime pas, comme la vérité du second ordre." },
        { t: "Le troisième ordre a un système de preuve complet.", pourquoi: "La validité du second ordre n'est pas énumérable ; s'y ramener ne fournit aucun système complet." },
      ],
    },
    {
      id: "o28",
      niveau: 4,
      notions: ["reduction", "ajout"],
      type: "vraifaux",
      affirmation: "D'après la réduction de Hintikka, le troisième ordre sur ℕ ne dit rien de plus que le second ordre sur ℕ.",
      juste: false,
      pourquoi: "La réduction parle de validité, non de ce qu'on dit d'une structure. Sur ℕ, le troisième ordre définit la vérité du second ordre, que le second ordre ne définit pas (Tarski).",
    },
    {
      id: "o29",
      niveau: 4,
      notions: ["base", "ajout"],
      type: "qcm",
      question: "L'hypothèse du continu (« toute partie infinie de ℝ est dénombrable ou en bijection avec ℝ ») est une phrase de quel ordre ?",
      options: [
        { t: "Du second ordre si les individus sont les réels, du troisième s'ils sont les entiers.", juste: true, pourquoi: "Une partie de ℝ est de niveau 1 au-dessus de ℝ, de niveau 2 au-dessus de ℕ. Et sur ℕ on ne peut pas redescendre : aucune phrase de l'arithmétique du second ordre ne lui équivaut." },
        { t: "Du premier ordre.", pourquoi: "Elle quantifie sur les parties de ℝ et sur des bijections : elle sort du premier ordre." },
        { t: "Du second ordre, quels que soient les individus.", pourquoi: "Si les individus sont les entiers, une partie de ℝ est une famille d'ensembles d'entiers : un objet de niveau 2." },
      ],
    },
    {
      id: "o30",
      niveau: 4,
      notions: ["henkin"],
      type: "qcm",
      question: "Qu'a démontré Henkin dans *Completeness in the theory of types* (1950) ?",
      options: [
        { t: "Que le calcul de la théorie des types de Church est complet pour les modèles généraux.", juste: true, pourquoi: "Il reprend sa méthode du premier ordre : le modèle est bâti avec les termes, type par type." },
        { t: "Que la théorie des types est complète pour la sémantique pleine.", pourquoi: "Impossible : elle contient le second ordre plein, qui n'a pas de système complet." },
        { t: "Que la théorie des types est contradictoire.", pourquoi: "Rien de tel : la théorie simple des types évite le paradoxe de Russell." },
      ],
    },
    {
      id: "o31",
      niveau: 4,
      notions: ["sortes"],
      type: "qcm",
      question: "La constante qui ordonne les parties de ℕ a la sorte *(π₁, π₁)* : elle relie deux ensembles d'entiers. Quel est son type simple ?",
      options: [
        { t: "*(ι → o) → (ι → o) → o*", juste: true, pourquoi: "Elle prend deux ensembles d'entiers, chacun de type *ι → o*, et rend une valeur de vérité : un objet de niveau 2." },
        { t: "*ι → ι → o*", pourquoi: "C'est le type d'une relation entre deux individus, la sorte *π₂*." },
        { t: "*(ι → o) → o*", pourquoi: "C'est le type d'une propriété de propriétés, à un seul argument." },
      ],
    },
    {
      id: "o32",
      niveau: 4,
      notions: ["usages", "langage-3"],
      type: "qcm",
      question: "Dans la grammaire de Montague, que désigne le groupe nominal « tout homme » ?",
      options: [
        { t: "La famille des propriétés que possède tout homme : une propriété de propriétés.", juste: true, pourquoi: "« Tout homme est mortel » dit alors que la propriété « mortel » appartient à cette famille, ce qui revient à $∀x(Homme(x) → Mortel(x))$." },
        { t: "Un homme quelconque.", pourquoi: "Un groupe nominal quantifié ne désigne aucun individu : « tout homme est mortel » ne parle d'aucun homme en particulier." },
        { t: "L'ensemble des hommes.", pourquoi: "C'est le sens du nom « homme » seul ; « tout » le transforme en une famille de propriétés." },
      ],
    },
    {
      id: "o33",
      niveau: 4,
      notions: ["omega", "usages"],
      type: "vraifaux",
      affirmation: "Le système *P* dans lequel Gödel démontre son premier théorème d'incomplétude (1931) est une logique d'ordre ω sur les entiers.",
      juste: true,
      pourquoi: "*P* pose la hiérarchie des types (les entiers, les ensembles d'entiers, les ensembles d'ensembles…) sur les axiomes de Peano : tous les niveaux finis y sont.",
    },
    {
      id: "o41",
      niveau: 4,
      notions: ["base"],
      type: "modele",
      structure: { domaine: ["0", "1", "2", "3"], predicats: { Inc: [["0", "0"], ["0", "1"], ["0", "2"], ["0", "3"], ["1", "1"], ["1", "3"], ["2", "2"], ["2", "3"], ["3", "3"]] } },
      formule: "∀X(∃x X(x) → ∃x(X(x) ∧ ∀y(X(y) → Inc(x, y))))",
      consigne: "Prenons pour individus les quatre parties de {1, 2} : 0 = ∅, 1 = {1}, 2 = {2}, 3 = {1, 2} ; *Inc(x, y)* dit que x est incluse dans y. Ici, *X* parcourt les familles de parties de {1, 2} : une phrase du second ordre sur ce domaine en est une du troisième ordre sur {1, 2}. « Toute famille non vide a un plus petit élément pour l'inclusion » : est-ce vrai ?",
      explication: "Non : la famille formée de {1} et de {2} n'en a pas, car aucune des deux n'est incluse dans l'autre.",
    },
    {
      id: "o34",
      niveau: 5,
      notions: ["ajout", "incompletude"],
      type: "qcm",
      question: "Pourquoi la vérité de l'arithmétique du second ordre se définit-elle au troisième ordre ?",
      options: [
        { t: "Parce qu'on y quantifie sur une relation de satisfaction, qui relie des formules à des valeurs (des entiers et des ensembles d'entiers) : un objet de niveau 2.", juste: true, pourquoi: "La formule dit « il existe une relation qui suit les clauses de Tarski et qui contient cette phrase » ; il n'y en a qu'une, et c'est la vérité." },
        { t: "Parce que le troisième ordre est complet.", pourquoi: "Il ne l'est pas en sémantique pleine ; et définir la vérité n'a pas de rapport avec la complétude." },
        { t: "Parce que l'arithmétique du second ordre a des modèles non standard.", pourquoi: "En sémantique pleine, elle est catégorique ; ce n'est pas la raison." },
      ],
    },
    {
      id: "o35",
      niveau: 5,
      notions: ["reduction", "incompletude"],
      type: "qcm",
      question: "La validité du second ordre et celle du troisième ordre sont-elles des problèmes aussi difficiles l'un que l'autre ?",
      options: [
        { t: "Oui : chacun se ramène à l'autre, le second ordre étant contenu dans le troisième et la réduction de Hintikka ramenant le troisième au second.", juste: true, pourquoi: "Ce sont deux problèmes de même difficulté ; aucun n'a de système de preuve complet." },
        { t: "Non : le troisième ordre est plus difficile, puisqu'il exprime davantage.", pourquoi: "Exprimer davantage sur une structure donnée ne rend pas la validité plus difficile : la réduction le montre." },
        { t: "Non : la validité du second ordre est décidable, celle du troisième non.", pourquoi: "Aucune des deux n'est décidable, ni même récursivement énumérable." },
      ],
    },
    {
      id: "o36",
      niveau: 5,
      notions: ["quatre-omega"],
      type: "qcm",
      question: "Une théorie arithmétique démontre $∃x A(x)$, et démontre aussi $¬A(0)$, $¬A(1)$, $¬A(2)$…, une phrase pour chaque entier. Quelle propriété lui manque ?",
      options: [
        { t: "L'ω-cohérence.", juste: true, pourquoi: "C'est la définition : elle est ω-incohérente, même si elle peut être cohérente." },
        { t: "L'ordre ω.", pourquoi: "L'ordre ω concerne les niveaux des variables d'une logique, non ce que démontre une théorie." },
        { t: "Seulement un ω-modèle : elle reste ω-cohérente.", pourquoi: "Elle n'est justement pas ω-cohérente ; elle n'a d'ailleurs aucun ω-modèle, où un vrai entier devrait vérifier $A(x)$." },
      ],
    },
    {
      id: "o37",
      niveau: 5,
      notions: ["sortes", "henkin"],
      type: "vraifaux",
      affirmation: "En sémantique de Henkin, une théorie d'ordre ω se lit comme une théorie du premier ordre à une infinité dénombrable de sortes, ce qui lui rend la complétude et la compacité.",
      juste: true,
      pourquoi: "Une sorte par type, des relations d'application et les axiomes de compréhension : les théorèmes du premier ordre à plusieurs sortes s'appliquent.",
    },
    {
      id: "o38",
      niveau: 5,
      notions: ["cantor", "henkin"],
      type: "qcm",
      question: "En sémantique pleine sur ℕ, les niveaux ont des tailles strictement croissantes. Une théorie dénombrable qui a un modèle général (au sens de Henkin) en a-t-elle un dont tous les niveaux sont dénombrables ?",
      options: [
        { t: "Oui : c'est le théorème de Löwenheim-Skolem, qui revient avec la sémantique de Henkin.", juste: true, pourquoi: "La traduction en premier ordre à plusieurs sortes fournit un modèle dont chaque sorte est dénombrable : la suite de Cantor s'aplatit." },
        { t: "Non : le théorème de Cantor l'interdit.", pourquoi: "Cantor parle de toutes les parties ; un modèle général n'en garde qu'une partie, qui peut être dénombrable." },
        { t: "Seulement si le domaine des individus est fini.", pourquoi: "Le résultat vaut aussi avec une infinité d'individus : c'est même là qu'il est frappant." },
      ],
    },
    {
      id: "o40",
      niveau: 5,
      notions: ["usages"],
      type: "qcm",
      question: "Qu'est-ce qui distingue Coq (Rocq) et Lean des assistants de la famille HOL ?",
      options: [
        { t: "Leurs types peuvent dépendre de termes : ce sont des théories des types dépendants, au-delà des types simples de Church.", juste: true, pourquoi: "On y écrit par exemple le type des listes de longueur n ; la famille HOL s'en tient aux types simples, avec des variables de types." },
        { t: "Ils ne vérifient que des preuves du premier ordre.", pourquoi: "Ils quantifient sur des objets de tous les types." },
        { t: "Ils ont un système de preuve complet pour la sémantique pleine.", pourquoi: "Aucun système effectif ne l'a, d'après le théorème d'incomplétude de Gödel." },
      ],
    },
  ],
};
