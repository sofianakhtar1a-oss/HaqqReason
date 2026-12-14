import type { Chapitre } from "../types";

export const langage: Chapitre = {
  id: "langage",
  titre: "Le langage des propositions",
  resume: "Variables, connecteurs, formules bien formées, parenthèses, priorités, arbres, connecteur principal, notation polonaise.",
  notions: [
    { id: "atomes", nom: "Propositions atomiques, variables propositionnelles et constantes" },
    { id: "metavariables", nom: "Schémas et métavariables (φ, ψ, χ)" },
    { id: "alphabet", nom: "L'alphabet du langage" },
    { id: "fbf", nom: "Formules bien formées (définition inductive)" },
    { id: "sous-formules", nom: "Sous-formules" },
    { id: "principal", nom: "Connecteur principal" },
    { id: "arbre", nom: "Arbre d'une formule" },
    { id: "priorites", nom: "Priorités des connecteurs et associativité" },
    { id: "chaines", nom: "Parenthèses et chaînes interdites" },
    { id: "lecture-unique", nom: "Lecture unique" },
    { id: "induction", nom: "Induction structurelle : définir et prouver" },
    { id: "mesures", nom: "Degré, hauteur, nombre d'occurrences, nombre de parenthèses" },
    { id: "polonaise", nom: "Notation polonaise de Łukasiewicz" },
    { id: "polonaise-inverse", nom: "Notation polonaise inverse" },
    { id: "lire-connecteurs", nom: "Lire les huit connecteurs en français" },
    { id: "signes-ensembles", nom: "Signes d'ensembles : { }, ∅, ∈, ⊆, ∪" },
    { id: "assertion", nom: "Bien formée, vraie, fausse ; proposition et assertion ; « p » contre « p est vraie »" },
    { id: "noms-propositions", nom: "Noms et propositions ; langage et discours mathématique" },
    { id: "decoupage", nom: "Finesse du découpage, atomes entre guillemets, substrat" },
    { id: "lettres", nom: "Lettres grecques et conventions de lettres" },
    { id: "portee", nom: "Portée d'un connecteur" },
    { id: "conventions", nom: "Conventions de parenthésage d'un manuel à l'autre ; syntaxe abstraite et concrète" },
    { id: "substitution", nom: "Substitution propositionnelle" },
    { id: "grammaire", nom: "Grammaire des formules, mots, alphabet fini" },
    { id: "niveaux", nom: "Niveaux de formules, hauteur, dénombrabilité" },
    { id: "arbre-graphe", nom: "Arbre ou graphe : le partage des sous-formules" },
  ],
  sections: [
    {
      id: "atomes",
      titre: "Des phrases aux variables",
      blocs: [
        {
          b: "p",
          t: "La logique propositionnelle se donne un petit langage artificiel, sans ambiguïté, dans lequel on écrit des **formules**. Une formule se construit comme un jeu de briques : des briques de base, les propositions atomiques, et de la colle, les connecteurs (non, et, ou, si… alors…). Avant de coller quoi que ce soit, il faut savoir ce qu'est une brique.",
        },
        {
          b: "rem",
          t: "Selon les manuels, cette logique porte plusieurs noms : logique **propositionnelle**, logique des **énoncés** ou **sentencielle** (de l'anglais *sentential*, « des phrases »), calcul des propositions, ou encore logique **vérifonctionnelle**, parce que la valeur d'une phrase composée n'y dépend que des valeurs de ses parties (le chapitre « Les connecteurs, un par un » précise ce mot). Elle s'oppose à la logique des prédicats, qu'on appelle aussi logique quantifiée ou logique du premier ordre.",
        },
        {
          b: "h",
          t: "Qu'est-ce qui peut être une brique ?",
        },
        {
          b: "def",
          titre: "bien formée, vraie, fausse",
          t: [
            "Pour qu'une expression soit vraie ou fausse, il faut deux choses : qu'elle soit **bien construite** (sa syntaxe respecte les règles de la langue) et qu'elle ait un **sens** qui décide de sa vérité. « Le Soleil est carré » est bien construite et fausse ; « la Terre est ronde » est bien construite et (à peu près) vraie ; « 1 = 2 + » est mal construite : elle n'est ni vraie ni fausse, elle ne dit rien.",
            "Certains auteurs appellent **assertion** une telle phrase bien construite à laquelle on peut attribuer une valeur de vérité ; d'autres réservent le mot au couple formé d'une proposition et de sa valeur : « 3 > 5 » est une proposition, « 3 > 5, et c'est faux » une assertion ; d'autres enfin appellent proposition un énoncé dont on ne sait pas encore s'il est vrai, qui devient une assertion une fois démontré ou réfuté (voir la remarque « proposition, assertion, conjecture » du chapitre « Raisonnements mathématiques » de la logique des prédicats). Le mot n'a pas partout le même sens et on peut s'en passer : ici, on dit **proposition**, et l'on suppose, comme la logique classique, que chacune est vraie ou fausse (voir le chapitre « Raisonner, argumenter, valider »). Un énoncé qui contient une variable non fixée (« n est pair ») n'est ni vrai ni faux tant qu'on n'a pas choisi la valeur de n : on l'appelle parfois **fonction propositionnelle**, et c'est la logique des prédicats qui le traite.",
          ],
        },
        {
          b: "piege",
          titre: "« $p$ » n'est pas « $p$ est vraie »",
          t: [
            "Écrire $p ∧ q$, ce n'est pas affirmer que $p$ et $q$ sont vraies : c'est écrire une proposition, qui peut être fausse. On ne dit pas que $p$ et $q$ « doivent » être vraies ; on dit que $p ∧ q$ est vraie dans les seuls cas où $p$ et $q$ le sont toutes les deux. La condition porte sur la valeur de la proposition composée, jamais sur celle de ses constituants.",
            "De même, $¬p$ n'est pas l'expression « $p$ est fausse » : c'est une proposition, vraie quand $p$ est fausse et fausse quand $p$ est vraie, que l'on peut donc nier à son tour. Enfin, en probabilités, on parle d'**événements**, qui sont des parties d'un univers : « A et B » est l'événement A ∩ B, « A ou B » l'événement A ∪ B ; un événement se réalise ou non, alors qu'une proposition est vraie ou fausse. Les deux langages se ressemblent, mais ils ne parlent pas des mêmes objets.",
            "C'est pourquoi une **loi** ne s'énonce pas en écrivant seulement sa formule. Écrire $(q → p) → ((p ∨ q) ↔ p)$, c'est écrire une proposition, sans dire si elle est vraie pour toutes les valeurs de $p$ et de $q$ ou seulement pour certaines. Pour dire qu'elle est vraie **dans tous les cas**, il faut le dire dans le métalangage : $⊨ (q → p) → ((p ∨ q) ↔ p)$, ou « cette formule est une tautologie » (chapitre « Tautologies, contradictions, contingences »). Le premier $→$ fait partie de la formule ; le « toujours vrai » n'y est pas écrit.",
          ],
        },
        {
          b: "def",
          titre: "noms et propositions",
          t: [
            "Dans le langage des mathématiques, et déjà dans la langue de tous les jours, les expressions sont de deux espèces. Les **noms** (on dit aussi *termes*) désignent des objets : « 3 », « n + 1 », « la somme des entiers de 1 à 10 », « l'ensemble des entiers pairs ». Les **propositions** affirment quelque chose à propos d'objets : « n est pair », « 3 < 5 », « x est un réel ».",
            "On peut se demander si une proposition est vraie, et elle a une négation ; un nom n'est ni vrai ni faux, il désigne. Une proposition qui contient une variable non fixée (« n est pair ») est dite **ouverte**. Chaque signe ne s'emploie qu'avec la bonne catégorie : « ⇒ » relie deux propositions, jamais un nombre et une proposition, si bien que « 3 + × 5 » et « x ⇒ 2 » ne sont ni un nom ni une proposition : elles sont mal formées.",
          ],
        },
        {
          b: "piege",
          titre: "ne cherche pas un verbe",
          t: "Le verbe n'est pas un critère fiable. « n est premier » s'abrège en « n premier », qui est une proposition sans verbe écrit ; et l'ensemble des x tels que x² = 1 contient un « égale » alors que c'est un nom (il désigne l'ensemble {−1, 1}). Le bon critère est la **fonction** de l'expression : si elle affirme quelque chose d'un objet, de sorte qu'on peut demander si c'est vrai, c'est une proposition ; si elle désigne un objet, c'est un nom.",
        },
        {
          b: "rem",
          t: [
            "Rappel : une proposition parle des objets, jamais de celui qui parle ni du texte ; « soit x un réel positif » ou « il suffit de montrer que… » appartiennent au **discours**, ni vrai ni faux (voir la définition « langage et discours » du chapitre « Raisonner, argumenter, valider », section « Les propositions »).",
            "La langue naturelle a, elle aussi, ses règles de syntaxe ; les mathématiciens ne les respectent pas toujours, ni celles de leur propre langage, par des abus de notation : écrire « x ∈ ℝ, x² ⩾ 0 » sans connecteur, ou « f(x) = x² est une fonction » alors que f(x) est une valeur, non une fonction. Entre gens qui savent ce qu'ils veulent dire, ces écarts passent ; un langage formel, lui, ne les tolère pas, et c'est tout son intérêt.",
          ],
        },
        {
          b: "h",
          t: "Les briques de base",
        },
        {
          b: "def",
          titre: "proposition atomique",
          t: [
            "Une **proposition atomique** est un énoncé que la logique propositionnelle ne décompose pas : on ne le découpe pas en énoncés plus petits reliés par un mot logique.",
            "« Il pleut », « Zayd est médecin », « 7 est un nombre premier » sont atomiques. « Il pleut et il fait froid » est **composée** : elle relie deux atomiques par « et ». Certains manuels disent **phrase moléculaire** pour une phrase composée : comme les atomes dans une molécule, les phrases atomiques y gardent leur identité, ce qui rend visible la structure logique. Ici, on dit formule atomique et formule composée.",
          ],
        },
        {
          b: "piege",
          titre: "un « et » qui n'en est pas un",
          t: [
            "« Marie et Paul se sont rencontrés » ne se découpe pas en « Marie s'est rencontrée » et « Paul s'est rencontré » : le verbe exprime une relation entre eux deux. La phrase est atomique ; le « et » y relie des noms, pas des phrases.",
            "À l'inverse, « Marie et Paul sont médecins » se découpe bien : elle dit « Marie est médecin » **et** « Paul est médecin ». Pour savoir si un mot logique relie des phrases, essaie de reconstituer deux phrases complètes qui ont le même sens.",
          ],
        },
        {
          b: "p",
          t: "Le découpage dépend de ce qu'on veut voir. Pour la logique propositionnelle, « Tous les hommes sont mortels » est un bloc : on ne regarde pas à l'intérieur. C'est une limite assumée, que la logique des prédicats lèvera plus tard ; ici, on s'intéresse seulement aux liens entre phrases entières.",
        },
        {
          b: "ex",
          titre: "le découpage décide de ce qu'on peut déduire",
          t: [
            "Premier choix : on pose $r$ = « la climatisation est branchée et il fait frais », une seule lettre. De $r$ seul, rien ne se déduit sur « la climatisation est branchée » : c'est une autre phrase, donc une autre lettre, indépendante de $r$. Second choix : $p$ = « la climatisation est branchée » et $q$ = « il fait frais » ; la phrase s'écrit $p ∧ q$, et l'on en déduit $p$ aussi bien que $q$ (c'est l'élimination de la conjonction, vue à la déduction naturelle).",
            "Moralité : la finesse du découpage décide de ce qui est déductible. C'est à celui qui formalise de choisir le découpage qui rend le raisonnement visible.",
          ],
        },
        {
          b: "ex",
          titre: "mettre les atomes entre guillemets",
          t: [
            "Pour ne pas se tromper de frontière entre l'atome et le connecteur, écris la phrase en mettant les atomes entre guillemets et les mots logiques dehors. « Le tableau n'est pas propre » devient non(« le tableau est propre »), et non un atome « le tableau n'est pas propre » qui aurait avalé sa négation ; « si le tableau est propre, alors je n'ai pas écrit dessus » devient si « le tableau est propre » alors non(« j'ai écrit sur le tableau »).",
            "Tout ce qui est entre guillemets est opaque pour le calcul, tout ce qui est dehors est connecteur. Il ne reste qu'à remplacer chaque phrase guillemetée par sa lettre : $¬p$, puis $p → ¬q$.",
            "Même méthode pour d'autres tournures. « La porte n'est pas fermée et la lampe n'est pas allumée » devient non(« la porte est fermée ») et non(« la lampe est allumée »), soit $¬p ∧ ¬q$. Une négation peut aussi se cacher dans un mot comme « personne » ou « jamais » : « si la porte n'est pas fermée, alors personne n'est sorti » s'écrit (si non(« la porte est fermée »), alors non(« quelqu'un est sorti »)), soit $¬p → ¬r$. Garder « personne n'est sorti » comme atome ne serait pas faux, mais cacherait au calcul une négation dont il pourrait avoir besoin, par exemple pour relier cette phrase à « quelqu'un est sorti ».",
          ],
        },
        {
          b: "def",
          titre: "substrat",
          t: "Le **substrat** d'un langage propositionnel est le langage dans lequel s'expriment ses propositions atomiques : le français, ou un langage plus codifié, comme des formules d'arithmétique (« 7 est premier »). Le calcul propositionnel ne regarde jamais à l'intérieur du substrat : il ne connaît que les briques et les règles qui les assemblent. Remplacer le substrat n'altère donc pas le calcul.",
        },
        {
          b: "rem",
          titre: "le menteur ne trouve pas de place ici",
          t: "« Cette phrase est fausse » ressemble à une brique comme une autre. Donne-lui la lettre $p$ : la phrase dit d'elle-même qu'elle est fausse, donc $p$ devrait avoir la valeur de $¬p$, autrement dit $p ↔ ¬p$ devrait être vraie. Or aucune valuation ne rend $p ↔ ¬p$ vraie : c'est une contradiction. Le langage propositionnel ne peut donc pas accueillir cette phrase comme un atome ordinaire, et il n'a aucun moyen d'écrire qu'une formule parle d'elle-même : le paradoxe tient à cette **autoréférence**, que ce langage ne connaît pas. Voir le chapitre « Le Menteur et ses variantes » de la logique « Paradoxes et vérité ».",
        },
        {
          b: "def",
          titre: "variable propositionnelle",
          t: [
            "Une **variable propositionnelle** est une lettre — $p$, $q$, $r$, $s$, $t$, puis $p₁$, $p₂$… quand les lettres manquent — qui tient la place d'une proposition atomique. Les majuscules $P$, $Q$, $R$ sont aussi acceptées dans l'espace.",
            "Le lien entre lettres et phrases s'écrit dans un **dictionnaire** : $p$ = « il pleut », $q$ = « je prends mon parapluie ». La règle est stricte : **une même phrase reçoit toujours la même lettre, deux phrases différentes reçoivent deux lettres différentes**.",
          ],
        },
        {
          b: "ex",
          t: [
            "Avec le dictionnaire ci-dessus, « Il pleut et je prends mon parapluie » s'écrit $p ∧ q$, et « Il ne pleut pas » s'écrit $¬p$ : la même lettre $p$ sert aux deux phrases, la seconde étant la négation de la première. Le signe $∧$ se lit « et » et le signe $¬$ « non » ; la section suivante donne la liste de tous les signes, et le chapitre « Les connecteurs, un par un » les étudie un par un.",
          ],
        },
        {
          b: "p",
          t: "Une variable n'est ni vraie ni fausse « en soi » : elle prend sa valeur dans une *valuation*, qui choisit pour chaque lettre vrai ou faux (c'est l'objet du chapitre sur les tables de vérité). Écrire $p$, c'est écrire une lettre ; dire si elle est vraie, c'est déjà fixer un monde possible.",
        },
        {
          b: "def",
          titre: "constantes $⊤$ et $⊥$",
          t: "Le langage comporte deux formules atomiques particulières : $⊤$ (« le vrai »), toujours vraie, et $⊥$ (« le faux » ou « l'absurde »), toujours fausse. Ce ne sont pas des variables : aucune valuation ne peut changer leur valeur. Elles sont des formules ; V et F, eux, sont des valeurs de vérité. On lit $⊤$ « top » (ou « vrai », « la tautologie »), la lettre rappelant le T de l'anglais *True*, et $⊥$, son symbole renversé, « bottom » (ou « faux », « absurde »). On en tire les écritures $p ∨ ¬p ≡ ⊤$ et $p ∧ ¬p ≡ ⊥$.",
        },
        {
          b: "def",
          titre: "métavariable et schéma",
          t: [
            "Les lettres grecques $φ$, $ψ$, $χ$ ne sont pas des variables du langage : ce sont des **métavariables**, des lettres du métalangage qui désignent une formule *quelconque*. Une écriture qui en contient, comme $φ → (ψ → φ)$, est un **schéma** de formules ; elle se lit « phi implique (psi implique phi) ».",
            "On obtient une **instance** du schéma en remplaçant chaque métavariable par une formule, la même formule à chaque endroit où elle apparaît.",
            "L'idée est celle de l'algèbre : dans l'identité (a + b)² = a² + 2ab + b², les lettres a et b tiennent la place de nombres quelconques, et l'identité vaut pour tous à la fois. De même, un schéma parle de toutes les formules qu'on peut mettre à la place de $φ$ et de $ψ$.",
          ],
        },
        {
          b: "ex",
          t: [
            "Instances de $φ → (ψ → φ)$ : $p → (q → p)$ ; $(p ∧ q) → (¬r → (p ∧ q))$ ; $p → (p → p)$ (rien n'oblige à prendre des formules différentes).",
            "Ne sont pas des instances : $p → (q → r)$ (la dernière lettre devrait redonner la première) et $(p → q) → p$ (la forme n'est pas la même).",
          ],
        },
        {
          b: "rem",
          titre: "que désigne au juste « $¬φ$ » ?",
          t: [
            "Puisque $φ$ n'est pas une formule mais le nom d'une formule quelconque, $¬φ$ ne désigne pas la suite des deux signes « ¬ » et « φ » : une lettre grecque n'est même pas un symbole du langage. Par convention, $¬φ$ se lit « le résultat de la **concaténation** de $¬$ et de $φ$ » : la formule qu'on obtient en écrivant $¬$, puis la formule que désigne $φ$. De même, (φ ∧ ψ) est la formule qu'on obtient en écrivant une parenthèse, la formule $φ$, le signe $∧$, la formule $ψ$ et une parenthèse.",
            "Cette lecture évite une erreur : si $φ$ désigne $p ∧ q$, qui s'écrit $(p ∧ q)$ en écriture stricte, alors $¬φ$ est $¬(p ∧ q)$, et non $¬p ∧ q$. Des guillemets ne conviendraient pas : « ¬φ » entre guillemets désignerait la suite de signes elle-même, qui n'est pas une formule. Quine a proposé pour ces écritures des quasi-guillemets (des coins : ⌜¬φ⌝) ; la plupart des livres, comme celui-ci, s'en passent par convention.",
          ],
        },
        {
          b: "p",
          t: "Les lettres grecques reviennent partout en logique. Voici les usages les plus courants ; ils varient un peu d'un auteur à l'autre, mais une lettre grecque désigne presque toujours un objet du métalangage, non un symbole du langage.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$φ$, $ψ$, $χ$ (phi, psi, khi)", t: "Des formules quelconques (métavariables). Certains auteurs écrivent ϕ au lieu de φ : c'est la même lettre." },
            { titre: "$Γ$, $Δ$, $Σ$ (gamma, delta, sigma majuscules)", t: "Des **ensembles** de formules : prémisses, théories, bases de connaissances. Convention fréquente : minuscules (φ, ψ, α, β, γ) pour les formules, majuscules (Γ, Δ, Φ, Ψ) pour les ensembles. Ne traite donc pas Δ comme une formule : « Δ ∧ p » ne veut rien dire." },
            { titre: "α, β (alpha, bêta)", t: "Selon les auteurs, des formules quelconques ou des atomes : regarde la préface du livre." },
            { titre: "σ, θ, τ (sigma, thêta, tau)", t: "Une substitution (σ, θ) ; au premier ordre, un terme ou une signature (τ, σ)." },
            { titre: "ν, μ (nu, mu)", t: "Une valuation, parfois une mesure ou un point fixe, selon le contexte. Ne confonds pas ν avec la lettre v." },
            { titre: "ε, δ (epsilon, delta)", t: "Des quantités positives arbitrairement petites, en analyse (énoncés de limites). Dans « pour tout ε > 0 », ε n'est pas une formule." },
            { titre: "λ, ω (lambda, oméga)", t: "λ : l'abstraction du lambda-calcul, qui désigne une fonction sans lui donner de nom : λx. x² est la fonction x ↦ x² (en Python, lambda x: x * x) ; voir le chapitre « Preuves et programmes » de la logique intuitionniste. ω : le premier ordinal infini (l'ensemble des entiers vu comme ordinal). Ne confonds pas ω avec la lettre w." },
          ],
        },
        {
          b: "rem",
          titre: "lire les lettres",
          t: "Deux signes qui se ressemblent peuvent être des objets différents : a (latin) et α (grec) ; a et A (la majuscule désigne souvent un ensemble ou un prédicat quand la minuscule désigne un élément) ; A, 𝔸 (gras ajouré) et 𝒜 (cursive) ; xₙ (indice) et xⁿ (exposant). Les confusions les plus fréquentes : v et ν, w et ω, ε et ∈, mais aussi ∨ (le connecteur « ou ») et la lettre v, ∧ (« et ») et la majuscule Λ. Apprends le nom de chaque signe, y compris ceux des symboles spécifiques (<, +, Σ, ⇒, cos), pour savoir les lire et pour ne pas dire « delta » en voyant λ. Au tableau, trace ces lettres avec soin et ne change pas de police en cours de preuve.",
        },
        {
          b: "piege",
          titre: "quelles lettres pour les phrases ?",
          t: "Chez certains auteurs, les capitales A, B, C sont les phrases du langage, et les minuscules p, q, r des variables du métalangage, qui représentent une phrase quelconque (comme x et y représentent des nombres quelconques en arithmétique) : « p ∧ q » y est un schéma, non une phrase. D'autres nomment les propositions par des majuscules (A, B, P, Q) et réservent les minuscules aux variables d'objets (n, x, y) ; P(n) note alors une proposition qui parle de n, sans la détailler. Ici, $p$, $q$, $r$ (et $P$, $Q$, $R$) sont des lettres du langage et $φ$, $ψ$, $χ$ des lettres du métalangage. Dans tous les cas, ne confonds pas la lettre-phrase, qui a une valeur de vérité, avec la variable de schéma, qui représente une phrase.",
        },
        {
          b: "retenir",
          t: [
            "Une proposition atomique est un énoncé qu'on ne découpe pas ; une variable en tient la place ; un dictionnaire dit laquelle.",
            "Même phrase, même lettre ; phrases différentes, lettres différentes.",
            "$⊤$ et $⊥$ sont des formules constantes ; $φ$, $ψ$, $χ$ sont des lettres du métalangage, pas du langage.",
            "Une proposition parle des objets, jamais de celui qui parle ; une expression mal formée n'est ni vraie ni fausse ; $p ∧ q$ peut être fausse.",
          ],
        },
      ],
    },
    {
      id: "formules",
      titre: "L'alphabet et les formules bien formées",
      blocs: [
        {
          b: "def",
          titre: "alphabet",
          t: "L'**alphabet** du langage est l'ensemble des symboles qu'on a le droit d'écrire. Une suite finie de symboles de l'alphabet s'appelle un **mot** (répétitions permises, y compris les suites absurdes comme « )(p ¬ ↔ »). L'ensemble de tous les mots sur un alphabet V se note V⋆ (« V étoile », l'étoile de Kleene). Toute formule est un mot, mais presque aucun mot n'est une formule : l'ensemble des formules est une partie propre de V⋆, et décrire la syntaxe, c'est donner un critère fini qui sépare les formules du reste de V⋆.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Variables", t: "$p$, $q$, $r$, $s$, $t$, $p₁$, $p₂$… (une infinité de lettres, pour ne jamais en manquer)." },
            { titre: "Constantes", t: "$⊤$ et $⊥$." },
            { titre: "Connecteurs", t: "Un connecteur à un argument (unaire) : $¬$. Sept connecteurs à deux arguments (binaires) : $∧$, $∨$, $→$, $↔$, $⊕$, $↑$, $↓$." },
            { titre: "Parenthèses", t: "( et ). Elles ne disent rien par elles-mêmes : elles servent à regrouper." },
          ],
        },
        {
          b: "p",
          t: "Chaque connecteur se lit en français ainsi (le sens exact, par table de vérité, est l'objet du chapitre suivant ; les signes qu'on risque de confondre avec eux y sont distingués) :"
        },
        {
          b: "cartes",
          items: [
            {
              titre: "$¬$ : « non »",
              t: "La **négation**. Le seul connecteur à un argument : $¬p$ se lit « non $p$ », « il est faux que $p$ »."
            },
            {
              titre: "$∧$ : « et »",
              t: "La **conjonction** : $p ∧ q$ se lit « $p$ et $q$ »."
            },
            {
              titre: "$∨$ : « ou »",
              t: "La **disjonction** (inclusive) : $p ∨ q$ se lit « $p$ ou $q$, ou les deux »."
            },
            {
              titre: "$→$ : « si… alors »",
              t: "L'**implication** : $p → q$ se lit « si $p$, alors $q$ »."
            },
            {
              titre: "$↔$ : « si et seulement si »",
              t: "Le **biconditionnel** : $p ↔ q$ se lit « $p$ si et seulement si $q$ » (en abrégé « $p$ ssi $q$ »)."
            },
            {
              titre: "$⊕$ : « ou bien… ou bien »",
              t: "Le **ou exclusif** : $p ⊕ q$ se lit « l'un ou l'autre, mais pas les deux »."
            },
            {
              titre: "$↑$ : « pas les deux »",
              t: "La **barre de Sheffer** (non-et) : $p ↑ q$ se lit « $p$ et $q$ ne sont pas vraies toutes deux »."
            },
            {
              titre: "$↓$ : « ni… ni »",
              t: "La **flèche de Peirce** (non-ou) : $p ↓ q$ se lit « ni $p$ ni $q$ »."
            }
          ]
        },
        {
          b: "def",
          titre: "formule bien formée",
          t: [
            "Les **formules** (on dit aussi *formules bien formées*, en abrégé fbf) sont définies par induction :",
            "(1) toute variable, $⊤$ et $⊥$ sont des formules — les formules **atomiques** ;",
            "(2) si $φ$ est une formule, alors $¬φ$ en est une ;",
            "(3) si $φ$ et $ψ$ sont des formules et si ∗ est l'un des sept connecteurs binaires, alors (φ ∗ ψ) est une formule ;",
            "(4) il n'y a pas d'autres formules : tout ce qui est formule s'obtient en appliquant (1), (2), (3) un nombre fini de fois.",
          ],
        },
        {
          b: "p",
          t: "La clause (4), dite **clause de clôture**, est ce qui rend la définition complète : l'ensemble des formules est le *plus petit* ensemble qui contient les atomes et qui est fermé par les clauses (2) et (3). Elle autorise les preuves par induction, qu'on verra plus bas.",
        },
        {
          b: "ex",
          titre: "la même idée avec les ancêtres",
          t: "Pour définir « ancêtre de moi » : (base) mes parents sont mes ancêtres ; (récurrence) les parents d'un de mes ancêtres sont des ancêtres ; (clôture) rien d'autre. Pour tester si quelqu'un est mon ancêtre, on remonte de parent en parent jusqu'à mes parents. De même, pour tester si une suite de signes est une formule, on la décompose jusqu'aux lettres.",
        },
        {
          b: "rem",
          titre: "décrire une langue infinie",
          t: "Une langue infinie ne se décrit pas par une liste de ses phrases. Décrire une langue, c'est donner une procédure qui trie les phrases des non-phrases, comme décrire Paris, c'est donner de quoi la distinguer de toute autre ville. Ici, on le fait par une définition inductive : quelques formules de base, quelques règles de construction et la clause de clôture engendrent, avec des moyens finis, une infinité de formules. Le langage propositionnel est ainsi cartographié entièrement ; le français ne l'est que par morceaux, ce qui fait du propositionnel un modèle réduit de ce que serait la description d'une langue naturelle.",
        },
        {
          b: "ex",
          titre: "une suite de formation",
          t: [
            "Pour montrer que $(p ∧ q) → ¬r$ est une formule, on la construit pas à pas : $p$, $q$, $r$ (clause 1) ; $p ∧ q$ (clause 3) ; $¬r$ (clause 2) ; enfin $(p ∧ q) → ¬r$ (clause 3). Chaque étape utilise seulement ce qui précède.",
          ],
        },
        {
          b: "ex",
          titre: "des mots qui ne sont pas des formules",
          t: [
            "« p ∧ » (il manque un second argument) ; « (p q) » (aucun connecteur) ; « p → → q » (deux connecteurs de suite) ; « $¬$ » (négation de rien) ; « ($p ∧ q$ » (parenthèse jamais fermée) ; « ∧ p q » (le connecteur est mal placé : on le met entre ses arguments).",
            "Sont en revanche des formules : $¬¬p$ (une négation peut porter sur une négation), $p ∧ p$ (rien n'oblige à prendre deux lettres différentes), $⊤ → ⊥$.",
          ],
        },
        {
          b: "def",
          titre: "mot entouré",
          t: "Un mot est **entouré** (ou *borné*) quand il commence par une parenthèse ouvrante et finit par la parenthèse fermante qui lui correspond. C'est une condition nécessaire pour qu'un mot soit une formule de la forme (φ ∗ ψ), mais elle n'est pas suffisante : « (p ∧ q) » est entouré et c'est une formule ; « (∧ ¬) » et « (¬(→)) » sont entourés sans en être, puisque l'intérieur est mal construit.",
        },
        {
          b: "rem",
          t: "À la rigueur de la définition, chaque connecteur binaire s'accompagne de parenthèses : on écrit $(p ∧ q) ∨ r$ et non $p ∧ q ∨ r$, et même $((p ∧ q) ∨ r)$ avec la parenthèse extérieure. C'est l'**écriture stricte**. Pour la lisibilité, on l'abrège par des conventions de priorité (section suivante) ; l'espace accepte l'écriture abrégée, et elle représente toujours une et une seule formule stricte.",
        },
        {
          b: "rem",
          t: "Il y a une infinité de formules, même avec une seule variable : $p$, $¬p$, $¬¬p$, $p ∧ p$, $p ∧ ¬p$… Chacune est finie : il n'y a pas de « plus longue formule », puisqu'on peut toujours en allonger une, mais aucune n'est infiniment longue. Qu'un lecteur se perde dans une phrase de plusieurs pages relève de la psychologie, non de la définition : décrire un langage comme objet abstrait et étudier son usage mental sont deux tâches distinctes, et le logicien fait la première. L'ensemble des formules est infini, mais dénombrable (on le démontre dans la section « Grammaire, niveaux et dénombrabilité »). Le langage étudié ici garde tous les connecteurs comme primitifs ; d'autres manuels n'en gardent que deux ($¬$ et $→$, par exemple) et définissent les autres comme abréviations. On y reviendra à propos des systèmes complets de connecteurs.",
        },
        {
          b: "histoire",
          titre: "des phrases aux symboles",
          t: [
            "Pendant des siècles, les mathématiques se sont écrites sans symboles. Chez al-Khwārizmī (IXᵉ siècle), une équation s'énonce en phrases : « un carré et dix racines égalent trente-neuf dirhams », ce que nous écrivons x² + 10x = 39. Les textes sont longs, et rien n'y doit être sous-entendu.",
            "Le symbolisme algébrique naît avec François Viète (XVIᵉ siècle), qui note par des lettres les inconnues et les données, et se généralise avec Descartes (XVIIᵉ siècle) ; quelques algébristes avaient déjà employé des abréviations symboliques, comme al-Qalaṣādī (XVᵉ siècle). Les symboles font gagner de la place, du temps et de la puissance de calcul, mais ne changent pas le contenu : on pourrait, en théorie, s'en passer. Ils condensent la langue.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une formule est un mot construit en un nombre fini d'étapes par les clauses (1), (2), (3).",
            "En écriture stricte, un connecteur binaire est toujours entouré de ses deux arguments et de parenthèses.",
            "Un mot qui ne vient d'aucune suite de formation n'est pas une formule.",
          ],
        },
      ],
    },
    {
      id: "structure",
      titre: "Sous-formules, connecteur principal, arbre",
      blocs: [
        {
          b: "def",
          titre: "sous-formule",
          t: [
            "Les **sous-formules immédiates** de $¬φ$ sont $φ$ seule ; celles de (φ ∗ ψ) sont $φ$ et $ψ$ ; un atome n'en a pas.",
            "Les **sous-formules** d'une formule sont elle-même, ses sous-formules immédiates, les sous-formules de celles-ci, et ainsi de suite. Elles sont **propres** quand elles diffèrent de la formule.",
          ],
        },
        {
          b: "ex",
          t: [
            "Les sous-formules de $(p → q) ∧ ¬p$ sont : $p$, $q$, $p → q$, $¬p$ et la formule entière : cinq formules distinctes, bien que la lettre $p$ y figure deux fois. On distingue donc une sous-formule (un objet) de ses **occurrences** (les endroits où elle apparaît) : ici $p$ a deux occurrences, ce qui fait six occurrences de sous-formules.",
          ],
        },
        {
          b: "piege",
          titre: "un morceau de texte n'est pas toujours une sous-formule",
          t: "Dans $p ∧ q ∨ r$, le morceau « $q ∨ r$ » ressemble à une sous-formule, mais la formule se lit $(p ∧ q) ∨ r$ : ses sous-formules sont $p ∧ q$, $p$, $q$, $r$ et elle-même, pas $q ∨ r$. C'est la structure, et non l'ordre d'écriture, qui décide.",
        },
        {
          b: "def",
          titre: "connecteur principal",
          t: [
            "Le **connecteur principal** d'une formule non atomique est le connecteur de la dernière étape de sa construction : celui qu'on applique en dernier, qui enveloppe tout le reste. Une formule atomique n'a pas de connecteur principal.",
            "Il donne son nom à la formule : une formule de connecteur principal $→$ est une **implication**, de **antécédent** son premier argument et de **conséquent** son second ; de connecteur principal $∧$, une **conjonction** (aux **conjoints**) ; de $∨$, une **disjonction** (aux **disjoints**) ; de $¬$, une **négation**.",
          ],
        },
        {
          b: "h",
          t: "Trouver le connecteur principal en pratique",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Repère les connecteurs qui sont hors de toute parenthèse (à « profondeur zéro »). Si la formule entière est entourée de parenthèses, enlève-les d'abord.",
            "S'il y a des connecteurs binaires à ce niveau, le principal est celui de plus **faible priorité**. À priorité égale, c'est le **dernier** pour un connecteur qui s'associe à gauche ($∧$, $∨$, $⊕$), le **premier** pour $→$, qui s'associe à droite.",
            "S'il n'y a aucun connecteur binaire à ce niveau, la formule commence par $¬$, et c'est lui le principal.",
          ],
        },
        {
          b: "ex",
          t: [
            "Dans $¬p ∧ q$, la négation ne porte que sur $p$ : le connecteur principal est $∧$. Dans $¬(p ∧ q)$, la parenthèse cache le $∧$ : le principal est $¬$.",
            "Dans $p → q → r$, lue $p → (q → r)$, le principal est le premier $→$ ; dans $p ∧ q ∧ r$, lue $(p ∧ q) ∧ r$, c'est le second $∧$.",
          ],
        },
        {
          b: "def",
          titre: "portée d'un connecteur",
          t: [
            "La **portée** d'un connecteur dans une formule est la sous-formule dont il est le connecteur principal. Dans $p ∧ (¬(q ∧ r) ↔ s)$, la portée du premier $∧$ est la formule entière ; celle de $↔$ est $¬(q ∧ r) ↔ s$ ; celle de $¬$ est $¬(q ∧ r)$ ; celle du second $∧$ est $q ∧ r$. Un connecteur est **dans la portée** d'un autre quand il figure dans sa sous-formule.",
            "Pour lire la portée d'un $¬$, regarde ce qui le suit immédiatement. Si c'est une lettre ou une autre négation, le $¬$ ne porte que sur elle ; si c'est une parenthèse ouvrante, il porte sur tout le contenu de la parenthèse, jusqu'à la parenthèse fermante qui lui correspond.",
          ],
        },
        {
          b: "ex",
          t: "Dans $¬(p ∧ q) ∧ r$, le $¬$ porte sur $p ∧ q$ seulement : $r$ reste hors de sa portée et la formule est une conjonction. Dans $¬((p ∧ q) ∧ r)$, il porte sur toute la conjonction, et la formule est une négation. Dans $p ∧ (q ∧ ¬r)$, il ne porte que sur $r$.",
        },
        {
          b: "def",
          titre: "arbre d'une formule",
          t: "L'**arbre** d'une formule la dessine comme elle est construite : sa **racine** est le connecteur principal ; chaque connecteur est un nœud qui a un fils (pour $¬$) ou deux fils (pour un connecteur binaire), qui sont ses sous-formules immédiates ; les **feuilles** sont les atomes. Chaque nœud est l'occurrence d'une sous-formule, avec tout ce qui pend en dessous.",
        },
        {
          b: "p",
          t: "Voici l'arbre de $(p → q) ∧ ¬(r ∨ s)$. La racine est $∧$ ; à gauche le sous-arbre de $p → q$, à droite celui de $¬(r ∨ s)$.",
        },
        { b: "arbre", f: "(p → q) ∧ ¬(r ∨ s)" },
        {
          b: "p",
          t: "L'arbre met à nu ce que l'écriture en ligne cache. Voici celui de $p → q → r$ : l'implication qui s'associe à droite pend à droite, ce qui est la seule façon de la lire.",
        },
        { b: "arbre", f: "p → q → r" },
        {
          b: "p",
          t: "Et celui de $¬(p ∧ q) ↔ (¬p ∨ ¬q)$, où la racine est un biconditionnel entre deux sous-arbres de formes différentes :",
        },
        { b: "arbre", f: "¬(p ∧ q) ↔ (¬p ∨ ¬q)" },
        {
          b: "h",
          t: "Arbre ou graphe ?",
        },
        {
          b: "p",
          t: "L'arbre répète une sous-formule chaque fois qu'elle apparaît. Voici celui de la loi de Peirce, $((p → q) → p) → p$ : $p$ s'y trouve trois fois et $q$ une fois, soit quatre feuilles.",
        },
        { b: "arbre", f: "((p → q) → p) → p" },
        {
          b: "p",
          t: "En informatique, on ne stocke pas toujours une formule sous forme d'arbre, mais sous forme de **graphe orienté sans cycle** où deux occurrences d'une même sous-formule ne sont qu'un seul sommet ; les sommets s'appellent alors des portes, comme dans les circuits du chapitre « Fonctions de vérité, connecteurs et circuits ». Le graphe de la loi de Peirce n'a que deux feuilles, $p$ et $q$ ; l'induction structurelle y marche comme sur un arbre, un sommet dépendant de ses fils. C'est la même formule dans deux mémoires différentes.",
        },
        {
          b: "p",
          t: "Le gain peut être énorme. Pose φ₀ = $p$ et φₙ₊₁ = $(φₙ ↔ q) ∨ (φₙ ∧ r)$ : φₙ figure deux fois dans φₙ₊₁, si bien que l'arbre de φₙ a 3 × 2ⁿ − 2 feuilles, alors que le graphe n'ajoute que trois portes par étape ($↔$, $∧$, $∨$). On ne perd rien pour autant côté satisfiabilité : en nommant chaque porte par une lettre nouvelle, on obtient une formule de taille linéaire, *équisatisfiable* à la première (non équivalente : elle a d'autres lettres). C'est la transformation de Tseitin du chapitre « Formes normales ».",
        },
        {
          b: "retenir",
          t: [
            "Connecteur principal = racine de l'arbre = dernière étape de la construction.",
            "Sous-formules = sous-arbres ; une sous-formule peut avoir plusieurs occurrences.",
            "Pour lire une formule, dessine d'abord son arbre : il n'a qu'une forme.",
          ],
        },
      ],
    },
    {
      id: "priorites",
      titre: "Priorités, associativité et parenthèses",
      blocs: [
        {
          b: "p",
          t: "L'écriture stricte est exacte mais lourde : $((p ∧ q) → (¬r ∨ s))$. Pour alléger, on convient d'un ordre de liaison entre connecteurs, comme en arithmétique où a + b × c se lit a + (b × c). Voici les conventions de l'espace, du connecteur qui lie le plus fort au plus faible.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "$¬$ : la négation lie le plus fort ; elle ne porte que sur ce qui la suit immédiatement.",
            "$∧$ et $↑$.",
            "$∨$, $⊕$ et $↓$.",
            "$→$.",
            "$↔$ : le biconditionnel lie le plus faible.",
          ],
        },
        {
          b: "ex",
          t: [
            "$p ∨ q ∧ r$ se lit $p ∨ (q ∧ r)$ ; $p ∧ q → r$ se lit $(p ∧ q) → r$ ; $p → q ↔ r$ se lit $(p → q) ↔ r$ ; $¬p ∧ q$ se lit $(¬p) ∧ q$ et non $¬(p ∧ q)$.",
            "Un exemple plus long : $¬p ∨ q ∧ r → s ↔ t$ se lit $((¬p ∨ (q ∧ r)) → s) ↔ t$. On parenthèse dans l'ordre : d'abord $¬p$, puis $q ∧ r$, puis le $∨$, puis le $→$, puis le $↔$.",
          ],
        },
        { b: "arbre", f: "¬p ∨ q ∧ r → s ↔ t" },
        {
          b: "def",
          titre: "associativité",
          t: [
            "Quand le même connecteur (ou deux connecteurs de même priorité) se suit sans parenthèses, une règle d'**associativité** dit comment grouper.",
            "$∧$, $∨$ et $⊕$ s'associent **à gauche** : $p ∧ q ∧ r$ se lit $(p ∧ q) ∧ r$. Ce choix est sans conséquence sur le sens, car ces trois connecteurs sont associatifs (les deux groupements ont la même table), mais il fixe l'arbre.",
            "$→$ s'associe **à droite** : $p → q → r$ se lit $p → (q → r)$. Ici le choix change le sens.",
          ],
        },
        {
          b: "table",
          f: ["p → q → r", "(p → q) → r"],
          colonnes: "finales",
          legende: "Les deux groupements de trois lettres autour de $→$. Les colonnes diffèrent aux lignes 6 et 8 : $p → q → r$ n'est pas $(p → q) → r$.",
        },
        {
          b: "piege",
          titre: "« $p → q → r$ » n'est pas une chaîne de raisonnement",
          t: "On est tenté de lire $p → q → r$ comme « de $p$ on passe à $q$, de $q$ à $r$ », ce qui voudrait dire $(p → q) ∧ (q → r)$. Ce n'est pas du tout cela : la formule dit « si $p$, alors (si $q$, alors $r$) ». Pour une chaîne, écris la conjonction explicitement.",
        },
        {
          b: "def",
          titre: "chaînes interdites",
          t: [
            "Dans l'espace, deux situations demandent des parenthèses, parce qu'aucune lecture n'est universellement admise :",
            "(a) enchaîner deux fois $↔$, $↑$ ou $↓$ : p ↔ q ↔ r, p ↑ q ↑ r et p ↓ q ↓ r sont refusées ;",
            "(b) mélanger deux connecteurs de même priorité : $p ∧ q$ avec $↑$ (niveau 2), ou $∨$, $⊕$, $↓$ entre eux (niveau 3) — p ∨ q ⊕ r est refusée.",
            "Les chaînes de $∧$, de $∨$, de $⊕$ et de $→$ restent permises, et deux connecteurs de niveaux différents ne posent aucun problème : $p ↑ q ∨ r$ se lit $(p ↑ q) ∨ r$.",
          ],
        },
        {
          b: "rem",
          t: "Pourquoi refuser p ↔ q ↔ r alors que $↔$ est associatif ? Parce que le lecteur y voit presque toujours « $p$, $q$ et $r$ sont équivalents », ce qui se dit $(p ↔ q) ∧ (q ↔ r)$ ; or $(p ↔ q) ↔ r$ est vrai dans d'autres cas (quand le nombre de lettres fausses est pair). Quant à $↑$ et $↓$, ils ne sont pas associatifs du tout : les deux groupements diffèrent. Exiger les parenthèses supprime le piège.",
        },
        {
          b: "piege",
          titre: "d'un manuel à l'autre",
          t: "Ces conventions sont les plus répandues, mais pas universelles : certains manuels mettent $∧$ et $∨$ au même niveau et exigent des parenthèses, d'autres lisent $→$ de gauche à droite, et les *Principia Mathematica* de Whitehead et Russell remplaçaient les parenthèses par des points. Un exercice venu d'ailleurs peut donc se lire autrement. Dans tout cet espace, ce sont les règles de cette section qui valent ; en cas de doute, ajoute des parenthèses : elles sont toujours permises.",
        },
        {
          b: "rem",
          titre: "la convention stricte et la convention à priorités",
          t: [
            "Dans la convention **stricte** (celle de certains manuels, comme *forall x*), aucun connecteur binaire n'a priorité sur un autre : tout se parenthèse, et seul $¬$ lie sans parenthèses, sur ce qui le suit immédiatement. « p ∨ q ∧ r » n'y est pas une formule ; il faut écrire $(p ∨ q) ∧ r$ ou $p ∨ (q ∧ r)$, qui n'ont pas le même sens : avec $p$ vrai, $q$ et $r$ faux, la première est fausse et la seconde vraie. Dans la convention de cet espace, $∧$ lie plus fort que $∨$ et $p ∨ q ∧ r$ se lit $p ∨ (q ∧ r)$. Les deux conventions décrivent les mêmes formules : elles ne diffèrent que par l'économie de parenthèses. Quand tu lis un manuel, repère la convention de l'auteur (à l'examen, suis celle du cours) ; quand tu écris, parenthèse.",
            "Une autre convention, fréquente en informatique, lit ¬ avant ∧, ∧ avant ∨, ∨ avant { ⇒, ⇔ }, avec ⇒ et ⇔ au même niveau ; ∧, ∨ et ⇔ s'y associent à gauche et ⇒ à droite, si bien que « a ⇔ b ⇔ c » s'y lit « (a ⇔ b) ⇔ c ». Cet espace refuse d'enchaîner deux $↔$, pour ne pas laisser croire que « p ↔ q ↔ r » dit que les trois lettres ont la même valeur : $(p ↔ q) ↔ r$ est vraie pour $p$, $q$, $r$ tous vrais, mais aussi pour $p$ vrai et $q$, $r$ faux, et fausse pour $p$, $q$, $r$ tous faux.",
          ],
        },
        {
          b: "rem",
          titre: "un test pour repérer une écriture ambiguë",
          t: "Sans convention de priorité, une écriture est ambiguë quand une même sous-formule est prise entre deux connecteurs qui se la disputent. Dans « p → q ∧ r », la lettre $q$ est reliée à $p$ par $→$ et à $r$ par $∧$ : deux lectures sont possibles. On tranche par des parenthèses : $(p → q) ∧ r$ (une conjonction dont le premier membre est une implication) ou $p → (q ∧ r)$ (une implication dont le conséquent est une conjonction). Elles diffèrent : avec $p$, $q$, $r$ tous faux, la première est fausse (car $r$ l'est) et la seconde vraie. Avec les priorités de cet espace, « p → q ∧ r » se lit sans ambiguïté $p → (q ∧ r)$ ; le test sert à comprendre pourquoi les parenthèses sont nécessaires quand aucune convention ne tranche.",
        },
        {
          b: "rem",
          titre: "syntaxe abstraite et syntaxe concrète",
          t: "Les informaticiens distinguent deux niveaux. La **syntaxe abstraite** est la formule comme arbre, sans parenthèses : chaque nœud est un connecteur, chaque feuille une variable ou une constante. La **syntaxe concrète** est la suite de symboles écrite sur une ligne, avec parenthèses et règles de priorité, qu'on lit pour retrouver l'arbre. Deux écritures concrètes différentes, avec ou sans parenthèses superflues (comme $(p ∧ q) ∨ r$ et $p ∧ q ∨ r$), peuvent désigner le même arbre ; la lecture unique garantit qu'un texte bien formé donne un seul arbre. L'écriture stricte et l'écriture abrégée de cet espace sont deux syntaxes concrètes d'une même syntaxe abstraite.",
        },
        {
          b: "retenir",
          t: [
            "Priorités, du plus fort au plus faible : $¬$ ; $∧$ $↑$ ; $∨$ $⊕$ $↓$ ; $→$ ; $↔$.",
            "$∧$, $∨$, $⊕$ à gauche ; $→$ à droite ; $↔$, $↑$, $↓$ ne s'enchaînent pas.",
            "On ne mélange pas deux connecteurs de même niveau sans parenthèses.",
          ],
        },
      ],
    },
    {
      id: "unicite",
      titre: "Une seule lecture",
      blocs: [
        {
          b: "p",
          t: "Une formule doit avoir **un seul sens**. Si $p ∨ q ∧ r$ pouvait se lire de deux façons, on ne saurait pas calculer sa valeur. Il faut donc s'assurer que la définition inductive ne produit jamais deux constructions différentes pour la même suite de symboles. C'est le théorème de lecture unique. Ses deux preuves sont les plus techniques du chapitre : à la première lecture, retiens les énoncés et passe directement à leurs conséquences.",
        },
        {
          b: "thm",
          nom: "Lemme de l'équilibre",
          t: "Dans l'écriture stricte : (a) toute formule contient autant de parenthèses ouvrantes que de fermantes ; (b) tout segment initial propre et non vide d'une formule est ou bien formé seulement de négations, ou bien contient strictement plus de parenthèses ouvrantes que de fermantes. En particulier, aucun segment initial propre d'une formule n'est une formule.",
          preuve: [
            "Par induction sur la formule. Un atome n'a pas de segment initial propre non vide ; il a zéro parenthèse : (a) et (b) sont vrais.",
            "Soit $¬φ$. Ses parenthèses sont celles de $φ$ : (a) passe. Un segment initial propre non vide est « $¬$ » seul, ou « $¬$ » suivi d'un segment initial propre non vide de $φ$ (le segment « $¬φ$ » entier n'est pas propre). Dans le premier cas il n'a que des négations ; dans le second, ou bien le segment de $φ$ n'a que des négations (donc le tout aussi), ou bien il a plus d'ouvrantes que de fermantes d'après l'hypothèse d'induction.",
            "Soit (φ ∗ ψ). Elle a une ouvrante et une fermante de plus que $φ$ et $ψ$ ensemble : (a) passe. Un segment initial propre non vide est de la forme « ( », « (α » avec α segment initial de $φ$, « ($φ$ », « (φ ∗ », « (φ ∗ β » avec β segment initial de $ψ$, ou « (φ ∗ ψ » (on exclut la formule entière). Dans chaque cas on compte une ouvrante de plus que de fermantes, plus le déséquilibre de α ou β, qui est positif ou nul d'après l'hypothèse d'induction (une formule ou un segment fait de négations seules a un déséquilibre nul). Le total est strictement positif : (b) passe.",
            "Enfin une formule a un équilibre nul ; un segment initial propre non vide ne contenant que des négations n'est pas une formule ; un autre a un équilibre strictement positif : aucun n'est une formule.",
          ],
        },
        {
          b: "thm",
          nom: "Lecture unique",
          t: "Toute formule non atomique, en écriture stricte, est de l'une des formes $¬φ$ ou (φ ∗ ψ), et dans ce cas $φ$, $ψ$ et le connecteur sont uniquement déterminés.",
          preuve: [
            "La première forme commence par $¬$, la seconde par une parenthèse : une formule ne peut être des deux. Pour $¬φ$, la formule $φ$ est ce qui reste après le $¬$ : elle est déterminée.",
            "Supposons (φ ∗ ψ) = (φ′ ∗′ ψ′). Les mots φ et φ′ commencent au même endroit, donc l'un est un segment initial de l'autre. Mais ce sont deux formules : d'après le lemme, aucun segment initial propre d'une formule n'est une formule, donc φ = φ′. Le symbole suivant donne ∗ = ∗′, et le reste donne ψ = ψ′.",
          ],
        },
        {
          b: "p",
          t: "Trois conséquences en découlent. Le connecteur principal est bien défini. L'arbre de la formule est unique. Et surtout, on peut **définir des fonctions** sur les formules en disant seulement ce qu'elles font sur les atomes, sur $¬φ$ et sur (φ ∗ ψ) : comme chaque formule se lit d'une seule façon, la fonction est bien définie. C'est ce qui rendra possible la définition de la valeur de vérité d'une formule.",
        },
        {
          b: "piege",
          titre: "le lemme ne vaut que pour l'écriture stricte",
          t: "Dans l'écriture abrégée, $p ∧ q$ *est* un segment initial de $p ∧ q ∨ r$, et c'est bien une formule. Le lemme n'est pas faux : il parle de l'écriture stricte, où l'on aurait $((p ∧ q) ∨ r)$ et où le segment « ($(p ∧ q)$ » n'est pas une formule. Les conventions de priorité sont une façon de retrouver, sans parenthèses, la seule écriture stricte voulue ; elles ne font pas apparaître de seconde lecture.",
        },
        {
          b: "rem",
          t: "Avec un connecteur binaire écrit *entre* ses arguments, les parenthèses sont indispensables : sans elles, $p ∨ q ∧ r$ aurait deux arbres. Avec le connecteur écrit *avant* ou *après* ses arguments (notations polonaises, plus bas), elles deviennent inutiles : la place du connecteur suffit.",
        },
      ],
    },
    {
      id: "induction",
      titre: "Induction structurelle : définir et prouver",
      blocs: [
        {
          b: "p",
          t: "Comme toute formule s'obtient en un nombre fini d'étapes à partir des atomes, et se lit d'une seule façon, on peut raisonner sur toutes les formules à la fois en suivant leur construction. C'est l'analogue, pour les formules, de la récurrence sur les entiers. L'idée est simple : si toutes les briques de base ont une propriété, et si chaque façon de les coller la conserve, tout ce qu'on construit l'a. Si tous les ingrédients sont sans gluten et qu'aucune étape de la recette n'en ajoute, le gâteau est sans gluten, quelle que soit la longueur de la recette.",
        },
        {
          b: "thm",
          nom: "Principe d'induction structurelle",
          t: "Soit P une propriété des formules. Si (base) P est vraie de chaque variable, de $⊤$ et de $⊥$, et si (étapes) pour toutes formules $φ$ et $ψ$ : P($φ$) entraîne P($¬φ$), et P($φ$) avec P($ψ$) entraîne P((φ ∗ ψ)) pour chacun des sept connecteurs binaires ∗, alors P est vraie de **toutes** les formules.",
          preuve: "L'ensemble des formules qui ont la propriété P contient les atomes (base) et est fermé par $¬$ et par chaque connecteur binaire (étapes). Or l'ensemble des formules est le plus petit ensemble ayant ces deux propriétés (clause de clôture) : il est donc contenu dans celui des formules qui ont P.",
        },
        {
          b: "def",
          titre: "définition par récursion",
          t: "Pour **définir** une fonction f sur les formules, il suffit de dire sa valeur sur les atomes, puis, pour chaque connecteur, comment obtenir f($¬φ$) à partir de f($φ$) et f((φ ∗ ψ)) à partir de f($φ$) et f($ψ$). La lecture unique garantit qu'il y a exactement une telle fonction.",
        },
        {
          b: "p",
          t: "Les mesures définies plus bas emploient quelques signes de la théorie des ensembles. Si tu ne les connais pas, voici l'essentiel :",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "{a, b} et ∅",
              t: "Les accolades enferment les éléments d'un **ensemble** : {$p$, $q$} est l'ensemble qui contient $p$ et $q$. Le signe ∅ note l'ensemble vide, sans aucun élément."
            },
            {
              titre: "x ∈ A",
              t: "« $x$ appartient à $A$ » : $x$ est un élément de $A$. Sa négation s'écrit ∉. Ne le confonds pas avec l'inclusion : p ∈ {p, q} est vrai, mais {p} ∈ {p, q} est faux."
            },
            {
              titre: "A ⊆ B",
              t: "« $A$ est incluse dans $B$ » : tout élément de $A$ est dans $B$. Le signe ⊂ s'emploie chez certains auteurs dans le même sens, chez d'autres pour l'inclusion stricte (alors ⊆ admet l'égalité, ⊊ ou ⊂ non) : lis la préface du livre. Dans ce cours, ⊆ admet l'égalité."
            },
            {
              titre: "A ∪ B",
              t: "La **réunion** de $A$ et de $B$ : les éléments qui sont dans l'un, dans l'autre, ou dans les deux. Le signe ∪ ressemble à $∨$ comme ∩ (l'intersection, vue au chapitre « Fonctions de vérité ») ressemble à $∧$, et ce n'est pas un hasard ; mais ∪ s'écrit entre des ensembles, $∨$ entre des formules."
            }
          ]
        },
        {
          b: "p",
          t: "Voici les mesures de base, définies par récursion.",
        },
        {
          b: "liste",
          items: [
            "**Degré** d : d(atome) = 0 ; d($¬φ$) = 1 + d($φ$) ; d((φ ∗ ψ)) = 1 + d($φ$) + d($ψ$). C'est le nombre d'occurrences de connecteurs, $¬$ compris.",
            "**Hauteur** h : h(atome) = 0 ; h($¬φ$) = 1 + h($φ$) ; h((φ ∗ ψ)) = 1 + le plus grand de h($φ$) et h($ψ$). C'est la longueur du plus long chemin de la racine à une feuille.",
            "**Variables** Var : Var(variable) = elle seule ; Var($⊤$) = Var($⊥$) = ensemble vide ; Var($¬φ$) = Var($φ$) ; Var((φ ∗ ψ)) = Var($φ$) ∪ Var($ψ$).",
            "**Sous-formules** Sub : Sub(atome) = lui seul ; Sub($¬φ$) = {$¬φ$} ∪ Sub($φ$) ; Sub((φ ∗ ψ)) = {(φ ∗ ψ)} ∪ Sub($φ$) ∪ Sub($ψ$).",
          ],
        },
        {
          b: "ex",
          t: [
            "Pour $(p → q) ∧ ¬(r ∨ s)$ : le degré est 4 ($∧$, $→$, $¬$, $∨$) ; la hauteur est 3 (le chemin le plus long est $∧$, $¬$, $∨$, puis une feuille) ; Var = {$p$, $q$, $r$, $s$} ; il y a quatre feuilles et huit sous-formules.",
          ],
        },
        {
          b: "def",
          titre: "formules sur un ensemble de variables",
          t: "Si X est un ensemble de variables, on note Prop(X) l'ensemble des formules dont toutes les variables sont dans X. Prop({p, q}) contient $p ∧ q$, $¬p → q$ et $p ∨ ¬p$, mais pas $p ∧ r$. Cet ensemble est infini dès que X n'est pas vide (et même vide, avec $⊤$ et $⊥$), alors qu'il n'y a que 2^(2ⁿ) fonctions de vérité à n variables (voir le chapitre « Tables de vérité et valuations ») : une infinité de formules pour chaque fonction.",
        },
        {
          b: "def",
          titre: "substitution",
          t: [
            "Une **substitution** associe une formule à chacune d'un nombre fini de lettres et laisse les autres inchangées ; on la note [ψ₁/p₁, …, ψₙ/pₙ] (ψᵢ à la place de pᵢ). L'appliquer à une formule φ, c'est remplacer partout et **en même temps** chaque pᵢ par ψᵢ ; on écrit le résultat φ[ψ₁/p₁, …, ψₙ/pₙ], ou φσ. Formellement, par récursion : pσ = σ(p) pour une lettre p, ⊤σ = ⊤, ⊥σ = ⊥, (¬φ)σ = ¬(φσ), (φ ∗ ψ)σ = (φσ) ∗ (ψσ).",
            "« En même temps » veut dire qu'on ne substitue pas de nouveau dans le résultat : [q/p, p/q] échange $p$ et $q$ dans $p → q$ pour donner $q → p$, et non $q → q$. De même, [¬q/p] appliquée à $p ∨ (p → r)$ donne $¬q ∨ (¬q → r)$.",
          ],
        },
        {
          b: "p",
          t: "Sur l'arbre, substituer, c'est greffer : chaque feuille $p$ est remplacée par l'arbre entier de la formule qu'on met à sa place, et le reste ne bouge pas. Voici l'arbre de $p ∨ (p → r)$, puis celui du résultat de [¬q/p] : les deux feuilles $p$ sont devenues deux copies de l'arbre de $¬q$.",
        },
        { b: "arbre", f: "p ∨ (p → r)" },
        { b: "arbre", f: "¬q ∨ (¬q → r)" },
        {
          b: "piege",
          titre: "substituer une lettre n'est pas remplacer une sous-formule",
          t: "La substitution remplace **toutes** les occurrences d'une **lettre** par une formule ; elle transforme une formule en un cas particulier d'elle-même (une instance). Remplacer une sous-formule quelconque par une formule équivalente est une autre opération, avec d'autres garanties : voir, au chapitre « Conséquence et équivalence », la section « Remplacer, enchaîner, démontrer sans table ». Le chapitre « Les systèmes axiomatiques » insiste sur le caractère uniforme de la substitution.",
        },
        {
          b: "rem",
          titre: "récursion structurelle et homomorphisme",
          t: "Toutes ces définitions (degré, hauteur, variables, sous-formules, substitution, et bientôt la valeur sous une valuation ou la traduction en notation polonaise) ont la même forme : une clause par type de formule (atome, négation, connecteur binaire), qui calcule le résultat pour une formule à partir des résultats pour ses sous-formules immédiates. On parle de définition par **récursion structurelle**, ou d'**homomorphisme** : la fonction respecte la structure. En programmation, c'est le patron *visiteur* des langages à objets, ou la fonction *fold* (« réduire ») des langages fonctionnels. Le théorème de lecture unique garantit qu'une telle définition est sans ambiguïté.",
        },
        {
          b: "thm",
          nom: "Compter les parenthèses",
          t: "Dans l'écriture stricte, une formule qui contient b occurrences de connecteurs binaires a exactement b parenthèses ouvrantes et b fermantes, soit 2b parenthèses en tout.",
          preuve: [
            "Induction. Un atome n'a ni connecteur binaire ni parenthèse : b = 0 et 0 parenthèse. Pour $¬φ$, rien ne change par rapport à $φ$.",
            "Pour (φ ∗ ψ), si $φ$ a b₁ connecteurs binaires et $ψ$ en a b₂, la formule en a b₁ + b₂ + 1 ; ses parenthèses sont celles de $φ$ et de $ψ$ (2b₁ + 2b₂) plus la paire qu'on ajoute : 2(b₁ + b₂ + 1). Ouvrantes et fermantes se partagent à égalité.",
          ],
        },
        {
          b: "thm",
          nom: "Feuilles et connecteurs binaires",
          t: "Si une formule a a occurrences d'atomes (variables ou constantes) et b occurrences de connecteurs binaires, alors a = b + 1.",
          preuve: [
            "Induction. Un atome : a = 1, b = 0. Pour $¬φ$ : a et b sont ceux de $φ$, et l'égalité passe. Pour (φ ∗ ψ) : a = a₁ + a₂ = (b₁ + 1) + (b₂ + 1) par hypothèse d'induction, et b = b₁ + b₂ + 1 ; donc a = b + 1.",
          ],
        },
        {
          b: "p",
          t: "Ces deux résultats donnent des comptes utiles : si une formule a 7 occurrences de lettres, elle a 6 connecteurs binaires et donc 12 parenthèses en écriture stricte. Si elle a en outre u négations, son arbre compte 1 + 2b + u nœuds, car a + b + u = (b + 1) + b + u.",
        },
        {
          b: "thm",
          nom: "Encadrement du degré par la hauteur",
          t: "Pour toute formule, h($φ$) ≤ d($φ$) ≤ 2^h($φ$) − 1.",
          preuve: [
            "Induction. Un atome : 0 ≤ 0 ≤ 2⁰ − 1 = 0. Pour $¬φ$ : h = 1 + h($φ$) ≤ 1 + d($φ$) = d($¬φ$), et d($¬φ$) = 1 + d($φ$) ≤ 2^h($φ$) ≤ 2^(h($φ$)+1) − 1.",
            "Pour (φ ∗ ψ), notons m le plus grand de h($φ$) et h($ψ$). Alors h = 1 + m ≤ 1 + max(d($φ$), d($ψ$)) ≤ 1 + d($φ$) + d($ψ$) = d. Et d = 1 + d($φ$) + d($ψ$) ≤ 1 + (2^m − 1) + (2^m − 1) = 2^(m+1) − 1 = 2^h − 1.",
          ],
        },
        {
          b: "p",
          t: "Lisons le résultat : une formule de hauteur h ne peut pas contenir plus de 2^h − 1 connecteurs, et une formule à d connecteurs a une hauteur au moins égale à environ log₂(d + 1). Une formule « large » est donc peu profonde ; une formule « profonde » comme $¬¬¬¬p$ est étroite (hauteur 4, degré 4, et on atteint bien le minimum h = d).",
        },
        {
          b: "h",
          t: "Comment rédiger une preuve par induction structurelle",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Énoncer la propriété P précisément, pour une formule quelconque.",
            "Base : la vérifier pour une variable, pour $⊤$ et pour $⊥$.",
            "Étape pour $¬$ : supposer P($φ$) (l'**hypothèse d'induction**) et en tirer P($¬φ$).",
            "Étape pour un connecteur binaire ∗ : supposer P($φ$) et P($ψ$), en tirer P((φ ∗ ψ)). Si le raisonnement ne dépend pas du connecteur, le dire ; sinon, traiter chaque connecteur.",
            "Conclure : P est vraie pour toutes les formules.",
          ],
        },
        {
          b: "piege",
          titre: "les trois oublis classiques",
          t: "(1) Oublier un cas de base — $⊤$ et $⊥$ en font partie. (2) Oublier un connecteur dans l'étape — avec huit connecteurs primitifs, il y a huit étapes, qu'on regroupe seulement si l'argument est le même. (3) Supposer la propriété pour la formule qu'on étudie au lieu de la supposer pour ses sous-formules immédiates : c'est tourner en rond.",
        },
        {
          b: "rem",
          t: "L'induction structurelle équivaut à une récurrence forte sur le degré : P est vraie des formules de degré 0 (les atomes), et si elle est vraie de toutes les formules de degré inférieur à n, elle l'est des formules de degré n, car leurs sous-formules immédiates ont un degré strictement inférieur. La version structurelle est plus directe et c'est celle que les chapitres suivants emploient pour définir la valeur de vérité.",
        },
        {
          b: "retenir",
          t: [
            "Pour prouver : la base (tous les atomes) et une étape par connecteur.",
            "Pour définir : la valeur sur les atomes et la façon de recomposer, rendues sûres par la lecture unique.",
            "En écriture stricte : 2b parenthèses, a = b + 1, et h ≤ d ≤ 2^h − 1.",
          ],
        },
      ],
    },
    {
      id: "niveaux",
      titre: "Grammaire, niveaux et dénombrabilité",
      blocs: [
        {
          b: "p",
          t: "Cette section regarde la définition des formules sous trois autres éclairages : la grammaire, les niveaux, le dénombrement. La suite du cours n'en dépend presque pas ; tu peux la sauter à la première lecture et y revenir.",
        },
        {
          b: "h",
          t: "La définition en grammaire",
        },
        {
          b: "def",
          titre: "grammaire des formules",
          t: [
            "On écrit souvent la définition des formules sous la forme d'une **grammaire** (forme de Backus-Naur) : *F* ::= *p* | ⊤ | ⊥ | ¬*F* | (*F* ∧ *F*) | (*F* ∨ *F*) | …, où *p* parcourt les variables et où le trait vertical se lit « ou ». Cela se lit : une formule est une variable, ou une constante, ou la négation d'une formule, ou deux formules reliées par un connecteur binaire, entre parenthèses. C'est la définition inductive, en abrégé.",
            "Une syntaxe minimale suffit : si l'on se donne un ensemble infini dénombrable P₀ de lettres, la grammaire *F* ::= *P* | ¬*F* | (*F* ∨ *F*), où *P* parcourt P₀, engendre le langage de $¬$ et $∨$ ; les autres connecteurs s'en déduisent (voir, au chapitre « Fonctions de vérité, connecteurs et circuits », les systèmes complets). Cette grammaire décrit des arbres plus que des mots, et l'infinité de P₀ garantit qu'on dispose toujours d'une lettre nouvelle.",
          ],
        },
        {
          b: "h",
          t: "Un alphabet fini suffit",
        },
        {
          b: "p",
          t: "Les variables $p₁$, $p₂$… sont infiniment nombreuses : l'alphabet semble donc infini. On peut pourtant le garder fini. On ne retient qu'une lettre $p$ et un signe prime ′ ; la variable de rang n s'écrit $p$ suivie de n primes : p, p′, p″, p‴… Avec les connecteurs ¬, ∧, ∨, →, ↔ et les parenthèses, toute formule est alors un mot fini sur un alphabet de neuf signes : {p, ′, (, ), ¬, ∧, ∨, →, ↔}. On peut aussi écrire la lettre X suivie de l'indice en chiffres, X13 étant un mot de trois signes. En logique pure, ce choix est sans effet ; il devient nécessaire quand on mesure la longueur d'une formule (complexité du problème SAT, chapitre « Résolution et SAT »), car la variable de rang 1 000 s'écrit alors en mille primes, ou en quatre chiffres. Dans la pratique, on garde les notations lisibles $p₁$, $p₂$…",
        },
        {
          b: "h",
          t: "La définition par le bas : les niveaux",
        },
        {
          b: "def",
          titre: "niveaux de formules",
          t: [
            "Deux définitions équivalentes décrivent l'ensemble Form des formules. **Par le haut** : c'est le plus petit ensemble qui contient les atomes et qui est clos par $¬$ et par les connecteurs binaires. Elle caractérise l'ensemble par une propriété de clôture, mais ne dit pas ce qu'il contient.",
            "**Par le bas** : on bâtit des niveaux. Form₀ est l'ensemble des atomes ; Formₙ₊₁ est Formₙ augmenté des négations ¬φ et des formules (φ ∗ ψ), pour tous φ, ψ de Formₙ et tout connecteur binaire ∗ ; Form est la réunion de tous les niveaux. La **hauteur** d'une formule est le plus petit n tel qu'elle appartienne à Formₙ : elle coïncide avec la hauteur définie plus haut (h(atome) = 0 ; h(¬φ) = 1 + h(φ) ; h((φ ∗ ψ)) = 1 + le plus grand de h(φ) et h(ψ)). Les deux définitions donnent le même ensemble ; la seconde sert aussi à raisonner par récurrence sur la hauteur.",
          ],
        },
        {
          b: "h",
          t: "Combien de formules ?",
        },
        {
          b: "def",
          titre: "infini, dénombrable",
          t: "Un ensemble est **infini** quand on peut mettre ses éléments en correspondance un à un avec une de ses parties strictes (c'est la définition de Dedekind). L'ensemble ℕ des entiers en est un : n ↦ 2n + 1 le met en correspondance avec les entiers impairs, qui en sont une partie stricte, et tout impair est atteint ; cela est impossible pour un ensemble fini. Un ensemble est **dénombrablement infini** (on dit souvent *dénombrable*) quand il est en bijection avec ℕ, c'est-à-dire quand on peut numéroter ses éléments 0, 1, 2… sans en oublier : ℕ, ℤ et ℚ le sont. Les réels forment au contraire un infini non dénombrable (argument diagonal de Cantor). L'infini n'est donc pas un « très grand nombre » : c'est un autre genre de taille.",
        },
        {
          b: "thm",
          nom: "Dénombrabilité des formules",
          t: "Si l'ensemble des variables est fini ou dénombrable, l'ensemble Form des formules est dénombrable.",
          preuve: [
            "Chaque niveau Formₙ est fini ou dénombrable, par récurrence sur n. Form₀ l'est par hypothèse. Formₙ₊₁ est la réunion de Formₙ, de l'image de Formₙ par $¬$ et des images de Formₙ × Formₙ par chacun des connecteurs binaires : un nombre fini d'ensembles au plus dénombrables (un produit de deux ensembles dénombrables l'est).",
            "Une réunion dénombrable d'ensembles au plus dénombrables est au plus dénombrable : Form l'est. Comme il contient $⊤$, $¬⊤$, $¬¬⊤$… il est infini, donc dénombrable.",
            "Autre preuve : avec le codage par primes, une formule est un mot fini sur un alphabet fini, et l'ensemble des mots finis sur un alphabet fini se numérote (par longueur, puis dans l'ordre alphabétique).",
          ],
        },
        {
          b: "p",
          t: "Toute la logique propositionnelle de ce cours a donc un langage dénombrable, hypothèse qui servira dans la démonstration de la compacité (voir le chapitre « La compacité » de la métathéorie). Remarque : avec un nombre fini de variables et de connecteurs, il y a seulement un nombre **fini** de formules à chaque niveau, donc de hauteur donnée ; c'est leur réunion qui est infinie.",
        },
        {
          b: "retenir",
          t: [
            "Une grammaire (Backus-Naur) dit en une ligne ce que dit la définition inductive.",
            "Un alphabet fini suffit : la variable de rang n s'écrit avec n primes.",
            "Par le bas : Form₀ = les atomes, puis des niveaux successifs ; la hauteur est le niveau d'apparition.",
            "L'ensemble des formules est dénombrable ; il y a un nombre fini de formules de chaque hauteur sur un nombre fini de variables.",
          ],
        },
      ],
    },
    {
      id: "polonaise",
      titre: "Sans parenthèses : les notations polonaises",
      blocs: [
        {
          b: "histoire",
          titre: "Łukasiewicz et la notation sans parenthèses",
          t: [
            "Jan Łukasiewicz (1878-1956), logicien de l'école de Lwów-Varsovie, remarque vers 1924 qu'on peut se passer de parenthèses en écrivant chaque connecteur *avant* ses arguments. On l'appelle la **notation polonaise** (ou préfixe).",
            "Son but était de simplifier l'écriture des axiomes et des preuves. L'idée a connu une seconde vie en informatique, avec la notation inverse, bien adaptée au calcul sur une pile.",
          ],
        },
        {
          b: "def",
          titre: "notation polonaise (préfixe)",
          t: [
            "Chaque connecteur s'écrit par une **majuscule** placée avant ses arguments, les variables restant en **minuscules** pour qu'on ne les confonde pas : N pour $¬$, K pour $∧$, A pour $∨$, C pour $→$, E pour $↔$. Dans l'espace, on emploie aussi D pour $↑$, X pour $↓$ et J pour $⊕$ (conventions de la maison, qui ne sont pas universelles). Pour les retenir : N comme négation, K comme conjonction, A comme alternative, C comme conditionnel, E comme équivalence. Ces majuscules n'ont pas le même sens dans les autres logiques du site : K_a y est l'opérateur « l'agent a sait » (logique épistémique), P et F y sont « il a été » et « il sera » (logique temporelle), ou « permis » et « interdit » (logique déontique).",
            "La traduction est récursive : pol(variable) = la variable ; pol($¬φ$) = N pol($φ$) ; pol((φ ∗ ψ)) = la lettre de ∗, puis pol($φ$), puis pol($ψ$).",
          ],
        },
        {
          b: "ex",
          t: [
            "$(p ∧ q) → r$ devient CKpqr : on écrit d'abord le principal, C, puis la traduction de $p ∧ q$ (Kpq), puis celle de $r$. En revanche $p ∧ (q → r)$ devient KpCqr : la place des lettres suffit à dire le regroupement, sans parenthèses.",
            "$(p → q) ∧ (¬q → ¬p)$ devient KCpqCNqNp.",
          ],
        },
        {
          b: "p",
          t: "La notation polonaise se lit directement sur l'arbre de la formule. Parcours l'arbre en partant de la racine et en descendant toujours d'abord à gauche, et note chaque nœud **la première fois** que tu le rencontres : la racine vient en premier, puis tout le sous-arbre gauche, puis tout le sous-arbre droit. Ce **parcours préfixe** de l'arbre donne exactement l'écriture polonaise. Si tu notes au contraire chaque nœud **après** ses sous-arbres (parcours suffixe), tu obtiens la notation inverse, présentée plus bas ; l'écriture usuelle place le connecteur **entre** ses deux sous-arbres (parcours infixe), et c'est la seule des trois qui a besoin de parenthèses. Comme chaque symbole annonce combien d'arguments il attend, une machine lit l'écriture préfixe sans jamais revenir en arrière ni chercher de parenthèse fermante.",
        },
        {
          b: "arbre",
          f: "(p ∧ q) → ¬r",
          legende: "Parcours préfixe : $→$, $∧$, $p$, $q$, $¬$, $r$, d'où CKpqNr. Parcours suffixe : $p$, $q$, $∧$, $r$, $¬$, $→$, d'où « p q ∧ r ¬ → ».",
        },
        {
          b: "p",
          t: "**Lire** une formule polonaise se fait de gauche à droite en comptant. On attribue un poids à chaque symbole : −1 à une variable (ou à $⊤$, $⊥$), 0 à N, +1 à un connecteur binaire. Un mot est une formule polonaise si et seulement si la somme de tous les poids vaut −1 et si chaque segment initial propre a une somme au moins égale à 0. Autrement dit, l'écriture « se ferme » exactement à la fin.",
        },
        {
          b: "ex",
          titre: "tester CKpqr",
          t: "Poids : C = +1, K = +1, $p$ = −1, $q$ = −1, $r$ = −1. Sommes successives : 1, 2, 1, 0, −1. Elles restent positives ou nulles jusqu'au dernier symbole, où l'on atteint −1 : c'est une formule. Pour « CKpq », les sommes sont 1, 2, 1, 0 : on n'atteint jamais −1, il manque un argument. Pour « Kpqr », la somme tombe à −1 après $q$ (le mot est « complet » après Kpq), mais il reste $r$ : c'est un mot de trop.",
        },
        {
          b: "p",
          t: "Le même raisonnement que pour le lemme de l'équilibre montre que cette notation a aussi la **lecture unique**, sans aucune parenthèse : le premier symbole indique combien d'arguments suivent, et chaque argument s'arrête là où le décompte se ferme.",
        },
        {
          b: "ex",
          titre: "lire de gauche à droite, calculer de droite à gauche",
          t: [
            "Le premier symbole d'une formule polonaise est son connecteur principal. C'est ce qui distingue CNpq, qui est $¬p → q$ (le C vient avant), de NCpq, qui est $¬(p → q)$ (le N vient avant) : les deux mots n'ont pas la même table.",
            "Pour **calculer** une valeur, on procède à l'inverse, de droite à gauche, avec une pile : on traite d'abord les lettres tout à droite, puis chaque connecteur combine les résultats de ses arguments, déjà obtenus. Pour NKpq avec $p$ = V et $q$ = F : on lit $q$ (F) puis $p$ (V), K donne V ∧ F = F, puis N donne V. Cet ordre d'évaluation est mécanique, et c'est pourquoi des variantes de la notation polonaise servent de structure interne à de nombreux langages de programmation.",
          ],
        },
        {
          b: "def",
          titre: "notation polonaise inverse (suffixe)",
          t: [
            "Dans la **notation polonaise inverse** (en anglais *reverse Polish notation*, RPN), le connecteur s'écrit **après** ses arguments : pol'(variable) = la variable ; pol'($¬φ$) = pol'($φ$) puis $¬$ ; pol'((φ ∗ ψ)) = pol'($φ$), pol'($ψ$), puis ∗. On garde ici les symboles $¬$ $∧$ $∨$ $→$ $↔$.",
            "Exemples : $(p ∧ q) → r$ s'écrit « p q ∧ r → » ; $¬(p ∨ q) ∧ r$ s'écrit « p q ∨ ¬ r ∧ ».",
          ],
        },
        {
          b: "p",
          t: "Son intérêt est le **calcul sur une pile**. On lit de gauche à droite : une variable est remplacée par sa valeur et empilée ; un $¬$ dépile une valeur et empile son contraire ; un connecteur binaire dépile deux valeurs (la première dépilée est l'argument de droite, la seconde celui de gauche), calcule, et empile le résultat. À la fin, il reste une seule valeur : celle de la formule. Aucune priorité, aucune parenthèse à gérer.",
        },
        {
          b: "ex",
          titre: "évaluer « p q ∧ r → » avec $p$ = V, $q$ = F, $r$ = V",
          t: [
            "On empile V ($p$) et F ($q$). Le $∧$ dépile F puis V, calcule V $∧$ F = F, empile F. On empile V ($r$). Le $→$ dépile V (conséquent) puis F (antécédent), calcule F $→$ V = V, empile V : la formule est vraie.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "$(p ∧ q) → r$", t: "Préfixe : CKpqr. Suffixe : p q ∧ r →." },
            { titre: "$p ∧ (q → r)$", t: "Préfixe : KpCqr. Suffixe : p q r → ∧." },
            { titre: "$¬(p ∨ q) ∧ r$", t: "Préfixe : KNApqr. Suffixe : p q ∨ ¬ r ∧." },
            { titre: "$p → q → r$", t: "Préfixe : CpCqr. Suffixe : p q r → →." },
            { titre: "$(p → q) → r$", t: "Préfixe : CCpqr. Suffixe : p q → r →." },
          ],
        },
        {
          b: "rem",
          t: "La notation préfixe, avec des parenthèses autour de chaque application, est celle du langage Lisp, et la suffixe celle des calculatrices HP et des langages Forth et PostScript. Pour convertir une expression ordinaire en notation suffixe, les compilateurs emploient depuis 1961 l'algorithme de la « gare de triage » de Dijkstra (*shunting-yard*), qui gère précisément les priorités et l'associativité vues plus haut.",
        },
        {
          b: "retenir",
          t: [
            "Préfixe : connecteur avant ses arguments (N, K, A, C, E ; D, X, J dans l'espace) ; suffixe : après.",
            "Sans parenthèses, mais avec lecture unique : pour le vérifier, compter −1 par variable, 0 pour N, +1 pour un connecteur binaire.",
            "La notation suffixe s'évalue à la pile : empiler les variables, dépiler un ou deux arguments par connecteur.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "a1",
      niveau: 1,
      notions: ["atomes"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces phrases sont atomiques, c'est-à-dire non décomposables par un mot logique reliant des phrases ?",
      options: [
        { t: "Le lait bout.", juste: true, pourquoi: "Aucun connecteur : c'est une phrase simple." },
        { t: "Le lait bout et le gaz est allumé.", pourquoi: "Le « et » relie deux phrases complètes : elle est composée." },
        { t: "Marie et Paul se sont rencontrés.", juste: true, pourquoi: "Le verbe exprime une relation entre eux deux ; on ne peut pas la découper en deux phrases. Le « et » relie des noms." },
        { t: "S'il fait beau, nous sortirons.", pourquoi: "« Si… alors » relie deux phrases : c'est une implication." },
      ],
    },
    {
      id: "a2",
      niveau: 1,
      notions: ["atomes"],
      type: "vraifaux",
      affirmation: "Deux phrases différentes d'un même texte peuvent recevoir la même lettre dans le dictionnaire.",
      juste: false,
      pourquoi: "La règle est stricte : une même phrase reçoit toujours la même lettre, et deux phrases différentes reçoivent deux lettres différentes. Sinon on perdrait la forme du raisonnement.",
    },
    {
      id: "a5",
      niveau: 1,
      notions: ["alphabet"],
      type: "qcm",
      question: "Lequel de ces symboles n'appartient pas à l'alphabet de la logique propositionnelle de l'espace ?",
      options: [
        { t: "$⊕$", pourquoi: "Le ou exclusif est l'un des sept connecteurs binaires." },
        { t: "$↑$", pourquoi: "La barre de Sheffer est l'un des sept connecteurs binaires." },
        { t: "∀", juste: true, pourquoi: "Le quantificateur universel appartient à la logique des prédicats, pas au langage propositionnel." },
        { t: "$⊥$", pourquoi: "Le faux est l'une des deux constantes." },
      ],
    },
    {
      id: "a6",
      niveau: 1,
      notions: ["alphabet", "fbf"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces mots sont des formules (en écriture abrégée) ?",
      options: [
        { t: "$p ∧ ¬q$", juste: true, pourquoi: "C'est la conjonction de $p$ et de $¬q$." },
        { t: "$¬¬p$", juste: true, pourquoi: "Une négation peut porter sur une négation." },
        { t: "p ∧", pourquoi: "Le connecteur $∧$ attend deux arguments : il manque le second." },
        { t: "(p q) → r", pourquoi: "« p q » ne contient aucun connecteur entre les deux lettres : ce n'est pas une formule." },
      ],
    },
    {
      id: "a13",
      niveau: 1,
      notions: ["principal", "priorites"],
      type: "principal",
      formule: "p ∧ q → r",
    },
    {
      id: "a36",
      niveau: 1,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "p ∧ q",
      sens: "vers",
    },
    {
      id: "a48",
      niveau: 1,
      notions: ["atomes", "alphabet"],
      type: "evaluer",
      formule: "⊤ ∧ ¬⊥",
      valuation: {},
      explication: "$⊤$ est toujours vraie et $⊥$ toujours fausse : aucune valuation ne change leur valeur. La formule est donc vraie.",
    },
    {
      id: "sy3",
      niveau: 1,
      notions: [
        "lire-connecteurs"
      ],
      type: "qcm",
      question: "Lequel de ces connecteurs se lit « si et seulement si » ?",
      options: [
        {
          t: "$↔$",
          juste: true,
          pourquoi: "Le biconditionnel : $p ↔ q$ est vrai quand $p$ et $q$ ont la même valeur."
        },
        {
          t: "$→$",
          pourquoi: "La flèche se lit « si… alors » : elle ne va que dans un sens."
        },
        {
          t: "$⊕$",
          pourquoi: "Le ou exclusif est vrai quand les valeurs sont **différentes** : c'est le contraire du biconditionnel."
        },
        {
          t: "$∨$",
          pourquoi: "Le « ou » : vrai dès que l'un au moins est vrai."
        }
      ]
    },
    {
      id: "n1",
      niveau: 1,
      notions: ["noms-propositions"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces expressions sont des propositions (et non des noms) ?",
      options: [
        { t: "« n est un multiple de 3 »", juste: true, pourquoi: "Elle affirme quelque chose d'un objet : on peut demander si c'est vrai (c'est une proposition ouverte, vraie ou fausse selon n)." },
        { t: "« la somme des entiers de 1 à 10 »", pourquoi: "Elle ne dit rien : elle désigne un nombre, 55. C'est un nom." },
        { t: "« 7 < 4 »", juste: true, pourquoi: "Elle est fausse, mais c'est bien une proposition : elle affirme quelque chose et a une valeur de vérité." },
        { t: "« n premier »", juste: true, pourquoi: "Aucun verbe n'est écrit, mais elle affirme que n est premier : c'est une proposition. Le verbe n'est pas un critère." },
      ],
    },
    {
      id: "n2",
      niveau: 1,
      notions: ["assertion"],
      type: "qcm",
      question: "Laquelle de ces expressions n'est ni vraie ni fausse, parce qu'elle est mal construite ?",
      options: [
        { t: "« 1 = 2 + »", juste: true, pourquoi: "Il manque un second terme après le signe +, et l'égalité ne relie pas deux noms : l'expression est mal formée, donc sans valeur de vérité." },
        { t: "« Le Soleil est carré. »", pourquoi: "Elle est bien construite et fausse : elle a une valeur de vérité." },
        { t: "« 2 + 2 = 5 »", pourquoi: "Elle est bien construite et fausse." },
        { t: "« La Terre est ronde. »", pourquoi: "Elle est bien construite et (à peu près) vraie." },
      ],
    },
    {
      id: "n3",
      niveau: 1,
      notions: ["lettres"],
      type: "qcm",
      question: "Dans l'énoncé du métalangage « Γ ⊨ φ », que désignent Γ et φ ?",
      options: [
        { t: "Γ est un ensemble de formules (les prémisses), φ une formule (la conclusion).", juste: true, pourquoi: "Convention usuelle : majuscule grecque pour un ensemble de formules, minuscule pour une formule." },
        { t: "Γ et φ sont deux variables propositionnelles du langage.", pourquoi: "Les variables du langage sont $p$, $q$, $r$… ; les lettres grecques sont du métalangage." },
        { t: "Γ est une formule et φ un ensemble de formules.", pourquoi: "C'est l'inverse de la convention : on réserve les majuscules aux ensembles." },
      ],
    },
    {
      id: "a3",
      niveau: 2,
      notions: ["atomes", "fbf"],
      type: "formaliser",
      phrase: "Il pleut et je n'ai pas de parapluie.",
      dictionnaire: { p: "il pleut", q: "j'ai un parapluie" },
      attendue: "p ∧ ¬q",
    },
    {
      id: "a4",
      niveau: 2,
      notions: ["atomes", "metavariables"],
      type: "vraifaux",
      affirmation: "La lettre $φ$ est une variable propositionnelle du langage, comme $p$ ou $q$.",
      juste: false,
      pourquoi: "$φ$ est une métavariable : une lettre du métalangage qui désigne une formule quelconque. Une écriture comme $φ → (ψ → φ)$ est un schéma, pas une formule du langage.",
    },
    {
      id: "a7",
      niveau: 2,
      notions: ["fbf"],
      type: "qcm",
      question: "Pourquoi « p → → q » n'est-il pas une formule ?",
      options: [
        { t: "Un connecteur binaire doit se trouver entre deux formules ; ici le premier $→$ n'a pas de second argument.", juste: true, pourquoi: "Après un $→$, la clause (3) demande une formule. Or « → q » n'en est pas une : il n'existe aucune suite de formation de ce mot." },
        { t: "Parce qu'on ne peut pas utiliser deux fois le même connecteur.", pourquoi: "On le peut : $p → (q → r)$ en utilise deux." },
        { t: "Parce qu'une formule ne peut pas commencer par une variable.", pourquoi: "Beaucoup de formules commencent par une variable, comme $p ∧ q$." },
      ],
    },
    {
      id: "a8",
      niveau: 2,
      notions: ["fbf"],
      type: "vraifaux",
      affirmation: "En n'utilisant que la variable $p$ et les connecteurs du langage, on ne peut écrire qu'un nombre fini de formules.",
      juste: false,
      pourquoi: "Il y en a une infinité : $p$, $¬p$, $¬¬p$, $¬¬¬p$… ou $p ∧ p$, $(p ∧ p) ∧ p$, etc. Chaque formule est finie, mais il n'y a pas de borne à leur taille.",
    },
    {
      id: "a10",
      niveau: 2,
      notions: ["sous-formules", "arbre"],
      type: "nombre",
      question: "Combien de sous-formules distinctes (la formule elle-même comprise) a $(p → q) ∧ (p → q)$ ?",
      reponse: 4,
      pourquoi: "Ce sont $p$, $q$, $p → q$ et la formule entière. Les deux occurrences de $p → q$ comptent pour une seule sous-formule.",
    },
    {
      id: "a11",
      niveau: 2,
      notions: ["sous-formules", "mesures"],
      type: "nombre",
      question: "Combien de sous-formules distinctes (la formule elle-même comprise) a $¬(p ∧ ¬q) → r$ ?",
      reponse: 7,
      pourquoi: "$p$, $q$, $r$, $¬q$, $p ∧ ¬q$, $¬(p ∧ ¬q)$ et la formule entière : sept formules distinctes.",
    },
    {
      id: "a14",
      niveau: 2,
      notions: ["principal", "priorites"],
      type: "principal",
      formule: "¬p ∧ q",
      explication: "La négation ne porte que sur $p$ : le connecteur principal est $∧$.",
    },
    {
      id: "a15",
      niveau: 2,
      notions: ["principal"],
      type: "principal",
      formule: "¬(p ∨ q)",
    },
    {
      id: "a19",
      niveau: 2,
      notions: ["arbre", "mesures"],
      type: "nombre",
      question: "Combien de feuilles (occurrences de lettres) a l'arbre de $(p → q) ∧ ¬(r ∨ s)$ ?",
      reponse: 4,
      pourquoi: "Les feuilles sont $p$, $q$, $r$ et $s$, chacune apparaissant une fois.",
    },
    {
      id: "a21",
      niveau: 2,
      notions: ["mesures"],
      type: "nombre",
      question: "Quel est le degré (nombre d'occurrences de connecteurs) de $¬(p ∧ ¬q) → r$ ?",
      reponse: 4,
      pourquoi: "Les connecteurs sont $¬$ (extérieur), $∧$, $¬$ (devant $q$) et $→$ : quatre.",
    },
    {
      id: "a22",
      niveau: 2,
      notions: ["priorites"],
      type: "qcm",
      question: "Comment se lit $p ∨ q ∧ r$ avec les conventions de l'espace ?",
      options: [
        { t: "$p ∨ (q ∧ r)$", juste: true, pourquoi: "$∧$ lie plus fort que $∨$ : on groupe $q ∧ r$ d'abord." },
        { t: "$(p ∨ q) ∧ r$", pourquoi: "Ce serait le cas si $∨$ liait plus fort que $∧$ ; ce n'est pas le cas." },
        { t: "Elle est refusée : il faut des parenthèses.", pourquoi: "$∧$ et $∨$ n'ont pas la même priorité : aucune ambiguïté, donc aucun refus." },
      ],
    },
    {
      id: "a23",
      niveau: 2,
      notions: ["priorites"],
      type: "qcm",
      question: "Comment se lit $¬p → q ∨ r$ ?",
      options: [
        { t: "$(¬p) → (q ∨ r)$", juste: true, pourquoi: "$¬$ lie le plus fort, $∨$ plus fort que $→$." },
        { t: "$¬(p → (q ∨ r))$", pourquoi: "La négation ne porte que sur ce qui la suit immédiatement, ici $p$." },
        { t: "$((¬p) → q) ∨ r$", pourquoi: "$∨$ lie plus fort que $→$ : $q ∨ r$ se groupe avant." },
      ],
    },
    {
      id: "a26",
      niveau: 2,
      notions: ["priorites", "chaines"],
      type: "evaluer",
      formule: "p → q → r",
      valuation: { p: false, q: false, r: false },
    },
    {
      id: "a27",
      niveau: 2,
      notions: ["chaines"],
      type: "vraifaux",
      affirmation: "L'espace accepte d'écrire p ↔ q ↔ r sans parenthèses.",
      juste: false,
      pourquoi: "$↔$ ne peut pas être enchaîné : on écrit $(p ↔ q) ↔ r$ ou $p ↔ (q ↔ r)$ pour dire ce qu'on veut, ou $(p ↔ q) ∧ (q ↔ r)$ pour dire que les trois sont équivalentes.",
    },
    {
      id: "a37",
      niveau: 2,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "¬p → q",
      sens: "vers",
    },
    {
      id: "a46",
      niveau: 2,
      notions: ["fbf", "alphabet"],
      type: "formaliser",
      phrase: "Si le ciel est dégagé ou si le vent tombe, la randonnée aura lieu.",
      dictionnaire: { p: "le ciel est dégagé", q: "le vent tombe", r: "la randonnée aura lieu" },
      attendue: "p ∨ q → r",
    },
    {
      id: "sy4",
      niveau: 2,
      notions: [
        "lire-connecteurs"
      ],
      type: "qcm",
      question: "Quel connecteur se lit « ni… ni… » ?",
      options: [
        {
          t: "$↓$",
          juste: true,
          pourquoi: "La flèche de Peirce : $p ↓ q$ est vraie seulement quand $p$ et $q$ sont toutes deux fausses."
        },
        {
          t: "$↑$",
          pourquoi: "La barre de Sheffer se lit « pas les deux » : elle est vraie dès que l'une des deux est fausse, ce qui est bien plus souvent."
        },
        {
          t: "$⊕$",
          pourquoi: "Le ou exclusif se lit « l'un ou l'autre, pas les deux »."
        },
        {
          t: "$∨$",
          pourquoi: "La disjonction est exactement la **négation** de « ni… ni »."
        }
      ]
    },
    {
      id: "sy5",
      niveau: 2,
      notions: [
        "signes-ensembles"
      ],
      type: "qcm",
      question: "Lequel de ces énoncés sur les ensembles est faux ?",
      options: [
        {
          t: "{p} ∈ {p, q}",
          juste: true,
          pourquoi: "L'ensemble {p} est une partie de {p, q}, pas l'un de ses éléments : les éléments de {p, q} sont p et q. On écrit {p} ⊆ {p, q}."
        },
        {
          t: "p ∈ {p, q}",
          pourquoi: "Vrai : $p$ est l'un des éléments."
        },
        {
          t: "{p} ⊆ {p, q}",
          pourquoi: "Vrai : tout élément de {p} est dans {p, q}."
        },
        {
          t: "∅ ⊆ {p, q}",
          pourquoi: "Vrai : l'ensemble vide est inclus dans tout ensemble, faute d'élément qui y échappe."
        }
      ]
    },
    {
      id: "n4",
      niveau: 2,
      notions: ["noms-propositions"],
      type: "qcm",
      question: "Que dire de la phrase « Soit n un entier pair » ?",
      options: [
        { t: "Ce n'est ni vrai ni faux : c'est une phrase du discours, qui introduit n.", juste: true, pourquoi: "Elle équivaut à « je prends un entier pair et je l'appelle n » : un acte de communication, sans valeur de vérité et sans négation." },
        { t: "C'est une proposition vraie.", pourquoi: "Elle n'affirme rien d'un objet déjà donné : elle introduit un objet." },
        { t: "C'est une proposition fausse.", pourquoi: "Elle n'a pas de valeur de vérité, donc elle n'est pas fausse non plus." },
      ],
    },
    {
      id: "n5",
      niveau: 2,
      notions: ["noms-propositions"],
      type: "vraifaux",
      affirmation: "Pour savoir si une expression est une proposition, il suffit de chercher un verbe.",
      juste: false,
      pourquoi: "« n premier » est une proposition sans verbe écrit, et l'ensemble des x tels que x² = 1, qui contient un « égale », est un nom. Le critère est la fonction de l'expression : affirmer quelque chose d'un objet, ou le désigner.",
    },
    {
      id: "n6",
      niveau: 2,
      notions: ["assertion"],
      type: "vraifaux",
      affirmation: "Écrire $p ∧ q$ revient à affirmer que $p$ et $q$ sont vraies.",
      juste: false,
      pourquoi: "$p ∧ q$ est une proposition : elle peut être fausse. On dit seulement qu'elle est vraie dans les cas où $p$ et $q$ le sont toutes deux.",
    },
    {
      id: "n7",
      niveau: 2,
      notions: ["portee"],
      type: "principal",
      formule: "¬(p ∧ q) ∧ r",
      explication: "Le $¬$ porte seulement sur $p ∧ q$ : $r$ reste hors de sa portée. La formule est une conjonction, dont le premier membre est $¬(p ∧ q)$.",
    },
    {
      id: "n8",
      niveau: 2,
      notions: ["portee"],
      type: "principal",
      formule: "¬((p ∧ q) ∧ r)",
      explication: "Le $¬$ est suivi d'une parenthèse : il porte sur toute la conjonction. La formule est une négation.",
    },
    {
      id: "n9",
      niveau: 2,
      notions: ["lettres"],
      type: "vraifaux",
      affirmation: "Si Γ est un ensemble de formules, « Γ ∧ p » est une formule du langage.",
      juste: false,
      pourquoi: "Le connecteur $∧$ relie deux formules, non un ensemble de formules et une formule. De plus, Γ est une lettre du métalangage, pas un symbole du langage.",
    },
    {
      id: "n10",
      niveau: 2,
      notions: ["decoupage"],
      type: "qcm",
      question: "On pose $r$ = « la climatisation est branchée et il fait frais », une seule lettre. Que peut-on déduire de $r$ sur « la climatisation est branchée » ?",
      options: [
        { t: "Rien : c'est une autre phrase, donc une autre lettre, indépendante de $r$.", juste: true, pourquoi: "Avec ce découpage, la logique propositionnelle ne voit pas le lien entre les deux phrases. Il faut découper en deux lettres $p$ et $q$ pour écrire $p ∧ q$ et en déduire $p$." },
        { t: "Que « la climatisation est branchée » est vraie, puisque $r$ la contient.", pourquoi: "La lettre $r$ est un bloc : la logique propositionnelle ne regarde pas à l'intérieur." },
        { t: "Que « la climatisation est branchée » est fausse.", pourquoi: "Rien ne permet de dire cela." },
      ],
    },
    {
      id: "n11",
      niveau: 2,
      notions: ["portee"],
      type: "qcm",
      question: "Quelle est la portée du connecteur $↔$ dans $p ∧ (¬(q ∧ r) ↔ s)$ ?",
      options: [
        { t: "$¬(q ∧ r) ↔ s$", juste: true, pourquoi: "La portée d'un connecteur est la sous-formule dont il est le connecteur principal : ici, ce qui est entre parenthèses." },
        { t: "La formule entière.", pourquoi: "Le connecteur principal de la formule entière est le premier $∧$ ; sa portée est tout le mot." },
        { t: "$q ∧ r$", pourquoi: "C'est la portée du second $∧$, qui est à l'intérieur de la négation." },
      ],
    },
    {
      id: "n12",
      niveau: 2,
      notions: ["conventions"],
      type: "evaluer",
      formule: "(p ↔ q) ↔ r",
      valuation: { p: false, q: false, r: false },
      explication: "$p ↔ q$ vaut V (même valeur), puis V $↔$ F vaut F. La chaîne est donc fausse alors que les trois lettres ont la même valeur : c'est pourquoi on ne lit pas « p ↔ q ↔ r » comme « les trois sont équivalentes ».",
    },
    {
      id: "n13",
      niveau: 2,
      notions: ["conventions"],
      type: "vraifaux",
      affirmation: "Dans une convention où aucun connecteur binaire n'a priorité sur un autre, « p ∨ q ∧ r » n'est pas une formule.",
      juste: true,
      pourquoi: "Sans priorité, deux lectures sont possibles, $(p ∨ q) ∧ r$ et $p ∨ (q ∧ r)$ : l'écriture est refusée, et il faut parenthéser. Dans la convention de cet espace, au contraire, $∧$ lie plus fort que $∨$.",
    },
    {
      id: "n14",
      niveau: 2,
      notions: ["fbf", "chaines"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces expressions sont des formules en écriture stricte (parenthèses de la définition, et seulement elles) ?",
      options: [
        { t: "¬¬¬q", juste: true, pourquoi: "Trois négations successives : chaque $¬$ porte sur une formule." },
        { t: "(p ∧ ¬p)", juste: true, pourquoi: "C'est (φ ∗ ψ) avec φ = $p$ et ψ = $¬p$." },
        { t: "(p)", pourquoi: "En écriture stricte, il n'y a pas de parenthèses autour d'une lettre : elles n'entourent que (φ ∗ ψ)." },
        { t: "p ∧ ¬", pourquoi: "Le $¬$ final n'a pas d'argument." },
        { t: "(p ↔ ¬q → r)", pourquoi: "Deux connecteurs binaires sans parenthèses entre eux : il faudrait écrire (p ↔ (¬q → r)). L'écriture abrégée de cet espace l'accepterait, mais ce n'est pas l'écriture stricte." },
        { t: "[(p → q) → r] ∧ [s ∨ t]", pourquoi: "Les crochets ne sont pas dans l'alphabet. On les tolère parfois pour la lisibilité, mais ce n'est pas une formule au sens strict." },
      ],
    },
    {
      id: "n15",
      niveau: 2,
      notions: ["fbf", "atomes"],
      type: "vraifaux",
      affirmation: "Toute formule contient au moins une variable propositionnelle.",
      juste: false,
      pourquoi: "Les constantes sont des formules atomiques : $⊤$, $⊥$, $¬⊥$ ou $⊤ ∧ ⊥$ ne contiennent aucune variable.",
    },
    {
      id: "n16",
      niveau: 2,
      notions: ["grammaire"],
      type: "nombre",
      question: "Avec le codage par primes (p, p′, p″, p‴…), combien de signes compte l'écriture de la variable de rang 4 ?",
      reponse: 5,
      pourquoi: "La variable de rang n s'écrit p suivie de n primes : p et 4 primes, soit 5 signes.",
    },
    {
      id: "n17",
      niveau: 2,
      notions: ["arbre-graphe", "arbre"],
      type: "nombre",
      question: "Combien de feuilles (occurrences de lettres) compte l'arbre de $((p → q) → p) → p$ ?",
      reponse: 4,
      pourquoi: "La lettre $p$ y figure trois fois et $q$ une fois : quatre feuilles dans l'arbre. Dans le graphe à sommets partagés, il n'y en aurait que deux.",
    },
    {
      id: "n18",
      niveau: 2,
      notions: ["polonaise", "principal"],
      type: "vraifaux",
      affirmation: "CNpq et NCpq sont deux écritures polonaises de la même formule.",
      juste: false,
      pourquoi: "Le premier symbole est le connecteur principal : CNpq est $¬p → q$ (une implication), NCpq est $¬(p → q)$ (une négation). Leurs tables sont différentes.",
    },
    {
      id: "a53",
      niveau: 2,
      notions: ["decoupage", "atomes"],
      type: "formaliser",
      phrase: "Si le colis n'est pas arrivé, alors personne n'a sonné.",
      dictionnaire: { p: "le colis est arrivé", q: "quelqu'un a sonné" },
      attendue: "¬p → ¬q",
      explication: "Mets d'abord les atomes entre guillemets : (si non(« le colis est arrivé »), alors non(« quelqu'un a sonné »)). « Personne n'a sonné » cache une négation : c'est non(« quelqu'un a sonné »).",
    },
    {
      id: "a51",
      niveau: 2,
      notions: ["polonaise", "arbre"],
      type: "qcm",
      question: "Quelle façon de parcourir l'arbre d'une formule donne son écriture polonaise (préfixe) ?",
      options: [
        { t: "Noter chaque nœud avant ses sous-arbres : la racine, puis tout le sous-arbre gauche, puis tout le sous-arbre droit.", juste: true, pourquoi: "C'est le parcours préfixe : le connecteur principal vient en premier, puis la traduction de chacun de ses arguments, comme dans CKpqr." },
        { t: "Noter chaque nœud après ses sous-arbres.", pourquoi: "C'est le parcours suffixe : il donne la notation polonaise inverse, où le connecteur principal vient en dernier (« p q ∧ r → »)." },
        { t: "Noter d'abord toutes les feuilles de gauche à droite, puis tous les connecteurs.", pourquoi: "On perdrait la structure : $(p ∧ q) → r$ et $p ∧ (q → r)$ donneraient la même suite de lettres et de connecteurs." },
      ],
    },
    {
      id: "a9",
      niveau: 3,
      notions: ["fbf", "sous-formules"],
      type: "vraifaux",
      affirmation: "$p ∧ p$ est une formule dont les deux sous-formules immédiates sont identiques.",
      juste: true,
      pourquoi: "Rien n'oblige à prendre des formules différentes : $p ∧ p$ vient de la clause (3) avec $φ$ = $ψ$ = $p$. Ses deux sous-formules immédiates sont la même formule $p$, en deux occurrences.",
    },
    {
      id: "a12",
      niveau: 3,
      notions: ["sous-formules", "priorites"],
      type: "qcm",
      question: "Laquelle de ces formules est une sous-formule de $p ∧ q ∨ r$ ?",
      options: [
        { t: "$p ∧ q$", juste: true, pourquoi: "La formule se lit $(p ∧ q) ∨ r$ : $p ∧ q$ en est une sous-formule immédiate." },
        { t: "$q ∨ r$", pourquoi: "Le texte « $q ∨ r$ » apparaît bien, mais la lecture est $(p ∧ q) ∨ r$ ; $q ∨ r$ n'est pas un sous-arbre." },
        { t: "$p ∧ r$", pourquoi: "Ce mot n'apparaît même pas dans la formule." },
      ],
    },
    {
      id: "a16",
      niveau: 3,
      notions: ["principal", "chaines"],
      type: "principal",
      formule: "p → q → r ∨ s",
      explication: "$→$ s'associe à droite : la formule se lit $p → (q → (r ∨ s))$. Le principal est le premier $→$.",
    },
    {
      id: "a17",
      niveau: 3,
      notions: ["principal", "arbre"],
      type: "principal",
      formule: "(p ↔ q) ↔ (¬p ↔ ¬q)",
    },
    {
      id: "a20",
      niveau: 3,
      notions: ["arbre", "mesures"],
      type: "nombre",
      question: "Quelle est la hauteur de $(p → q) ∧ ¬(r ∨ s)$ ? (Un atome a la hauteur 0.)",
      reponse: 3,
      pourquoi: "Le plus long chemin va de $∧$ à $¬$, puis $∨$, puis une feuille ($r$ ou $s$) : trois arêtes. La branche $p → q$ est plus courte (deux arêtes).",
    },
    {
      id: "a24",
      niveau: 3,
      notions: ["priorites", "chaines"],
      type: "equivalence",
      a: "p → q → r",
      b: "(p → q) → r",
    },
    {
      id: "a25",
      niveau: 3,
      notions: ["priorites"],
      type: "equivalence",
      a: "p ∨ q ∧ r",
      b: "(p ∨ q) ∧ r",
    },
    {
      id: "a28",
      niveau: 3,
      notions: ["chaines", "priorites"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces écritures sont acceptées telles quelles ?",
      options: [
        { t: "$p ∧ q ∧ r$", juste: true, pourquoi: "$∧$ s'associe à gauche : $(p ∧ q) ∧ r$." },
        { t: "$p → q → r$", juste: true, pourquoi: "$→$ s'associe à droite : $p → (q → r)$." },
        { t: "p ∨ q ⊕ r", pourquoi: "$∨$ et $⊕$ ont la même priorité et ne se mélangent pas sans parenthèses." },
        { t: "p ↑ q ↑ r", pourquoi: "$↑$ ne s'enchaîne pas : les deux groupements n'ont pas la même table." },
        { t: "$p ↑ q ∨ r$", juste: true, pourquoi: "$↑$ (niveau 2) lie plus fort que $∨$ (niveau 3) : $(p ↑ q) ∨ r$." },
      ],
    },
    {
      id: "a29",
      niveau: 3,
      notions: ["chaines"],
      type: "vraifaux",
      affirmation: "p ∧ q ↑ r est refusée parce que $∧$ et $↑$ ont la même priorité sans être le même connecteur.",
      juste: true,
      pourquoi: "$∧$ et $↑$ sont tous deux au niveau 2. Les mélanger sans parenthèses laisserait le lecteur choisir entre $(p ∧ q) ↑ r$ et $p ∧ (q ↑ r)$ : on exige donc les parenthèses.",
    },
    {
      id: "a30",
      niveau: 3,
      notions: ["lecture-unique"],
      type: "qcm",
      question: "Que garantit le théorème de lecture unique ?",
      options: [
        { t: "Toute formule en écriture stricte a un seul arbre, donc un seul connecteur principal.", juste: true, pourquoi: "C'est l'énoncé du théorème : la décomposition en $¬φ$ ou (φ ∗ ψ) est unique." },
        { t: "Deux formules différentes ont toujours des valeurs différentes.", pourquoi: "Faux : $p ∧ q$ et $q ∧ p$ sont deux formules différentes mais ont la même table." },
        { t: "Toute formule a un seul nombre de sous-formules, quel que soit le langage.", pourquoi: "Ce n'est pas l'objet du théorème, qui porte sur la décomposition d'un mot en construction." },
      ],
    },
    {
      id: "a34",
      niveau: 3,
      notions: ["induction"],
      type: "vraifaux",
      affirmation: "Pour prouver par induction structurelle qu'une propriété est vraie de toutes les formules, il suffit de la vérifier pour les variables et de vérifier qu'elle passe de $φ$ à $¬φ$.",
      juste: false,
      pourquoi: "Il manque les étapes pour les sept connecteurs binaires (et les constantes $⊤$ et $⊥$ dans la base). Sans elles, on ne couvre que les formules faites de négations de variables.",
    },
    {
      id: "a38",
      niveau: 3,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "(p → q) ∧ (¬q → ¬p)",
      sens: "vers",
    },
    {
      id: "a39",
      niveau: 3,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "(p ∨ q) → r",
      sens: "depuis",
      consigne: "Écris la formule ordinaire qui correspond à cette notation polonaise.",
    },
    {
      id: "a42",
      niveau: 3,
      notions: ["polonaise", "lecture-unique"],
      type: "vraifaux",
      affirmation: "En notation polonaise, il faut des parenthèses pour que chaque formule ait une seule lecture.",
      juste: false,
      pourquoi: "Le premier symbole dit combien d'arguments suivent, et chaque argument se termine là où le décompte des poids se ferme : la lecture est unique sans aucune parenthèse.",
    },
    {
      id: "a43",
      niveau: 3,
      notions: ["polonaise-inverse"],
      type: "qcm",
      question: "Quelle est l'écriture suffixe (polonaise inverse) de $¬(p → q) ∨ r$ ?",
      options: [
        { t: "p q → ¬ r ∨", juste: true, pourquoi: "On écrit p q →, puis $¬$ après son argument, puis $r$, puis $∨$ qui vient en dernier : c'est le connecteur principal." },
        { t: "∨ ¬ → p q r", pourquoi: "C'est une notation préfixe, avec les symboles ordinaires (et dans le désordre)." },
        { t: "p q ¬ → r ∨", pourquoi: "Ici $¬$ ne s'applique qu'à $q$ : cela correspond à $(p → ¬q) ∨ r$." },
      ],
    },
    {
      id: "a45",
      niveau: 3,
      notions: ["metavariables"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces formules sont des instances du schéma $φ → (ψ → φ)$ ?",
      options: [
        { t: "$p → (q → p)$", juste: true, pourquoi: "$φ$ = $p$ et $ψ$ = $q$." },
        { t: "$(p ∧ q) → (r → (p ∧ q))$", juste: true, pourquoi: "$φ$ = $p ∧ q$ et $ψ$ = $r$ : la même formule $φ$ apparaît deux fois." },
        { t: "$p → (q → r)$", pourquoi: "La dernière lettre devrait être la même formule que la première : $p$ et $r$ diffèrent." },
        { t: "$p → (p → p)$", juste: true, pourquoi: "$φ$ = $ψ$ = $p$ : rien n'empêche de prendre la même formule pour les deux métavariables." },
      ],
    },
    {
      id: "a47",
      niveau: 3,
      notions: ["polonaise-inverse", "arbre"],
      type: "qcm",
      question: "L'écriture suffixe « p q r → ∧ » correspond à laquelle de ces formules ?",
      options: [
        { t: "$p ∧ (q → r)$", juste: true, pourquoi: "Le $→$ dépile $q$ et $r$ et donne $q → r$ ; le $∧$ dépile alors cette valeur et $p$." },
        { t: "$(p ∧ q) → r$", pourquoi: "Ce serait « p q ∧ r → »." },
        { t: "$p → (q ∧ r)$", pourquoi: "Ce serait « p q r ∧ → »." },
      ],
    },
    {
      id: "sy6",
      niveau: 3,
      notions: [
        "signes-ensembles"
      ],
      type: "vraifaux",
      affirmation: "Le signe ⊂ désigne dans tous les livres l'inclusion stricte (A est incluse dans B et A est différente de B).",
      juste: false,
      pourquoi: "L'usage varie : beaucoup d'auteurs écrivent A ⊂ B pour « A est incluse dans B » (l'égalité est permise), d'autres réservent ⊂ à l'inclusion stricte et écrivent ⊆ pour la large. Pour éviter l'ambiguïté, ce cours écrit ⊆ pour l'inclusion qui admet l'égalité, et dit « strictement » quand il l'exclut."
    },
    {
      id: "n19",
      niveau: 3,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "¬(p → q)",
      sens: "vers",
    },
    {
      id: "n20",
      niveau: 3,
      notions: ["conventions", "priorites"],
      type: "equivalence",
      a: "(p → q) ∧ r",
      b: "p → (q ∧ r)",
      explication: "Ces deux lectures de « p → q ∧ r » ne sont pas équivalentes : avec $p$, $q$ et $r$ tous faux, la première est fausse (car $r$ l'est) et la seconde vraie.",
    },
    {
      id: "n21",
      niveau: 3,
      notions: ["conventions"],
      type: "qcm",
      question: "Que peut-on dire des écritures « p ∧ q ∨ r » et « (p ∧ q) ∨ r » ?",
      options: [
        { t: "Ce sont deux écritures concrètes de la même syntaxe abstraite : elles donnent le même arbre.", juste: true, pourquoi: "Avec la priorité de $∧$ sur $∨$, les parenthèses de la seconde sont superflues : l'arbre a $∨$ à la racine, avec $p ∧ q$ à gauche et $r$ à droite." },
        { t: "Ce sont deux formules différentes, de sens différents.", pourquoi: "La priorité de $∧$ sur $∨$ fait que la première se lit exactement comme la seconde." },
        { t: "La première n'est pas une formule.", pourquoi: "Dans la convention de cet espace, elle est acceptée. Elle serait refusée dans une convention sans priorités." },
      ],
    },
    {
      id: "n22",
      niveau: 3,
      notions: ["substitution"],
      type: "qcm",
      question: "On applique à $p → q$ la substitution [q/p, p/q], qui remplace en même temps $p$ par $q$ et $q$ par $p$. Quel est le résultat ?",
      options: [
        { t: "$q → p$", juste: true, pourquoi: "La substitution est simultanée : chaque lettre est remplacée une fois, sans que le résultat soit réexaminé." },
        { t: "$q → q$", pourquoi: "On aurait d'abord remplacé $p$ par $q$, puis $q$ par $p$ seulement dans la partie d'origine : ce n'est pas une substitution simultanée." },
        { t: "$p → q$", pourquoi: "Rien n'est inchangé : les deux lettres figurent dans la substitution." },
      ],
    },
    {
      id: "n23",
      niveau: 3,
      notions: ["substitution"],
      type: "qcm",
      question: "Quel est le résultat de la substitution [¬q/p] appliquée à $p ∨ (p → r)$ ?",
      options: [
        { t: "$¬q ∨ (¬q → r)$", juste: true, pourquoi: "On remplace toutes les occurrences de $p$ par la même formule $¬q$." },
        { t: "$¬q ∨ (p → r)$", pourquoi: "Une occurrence de $p$ a été oubliée : la substitution remplace partout." },
        { t: "$¬(q ∨ (q → r))$", pourquoi: "On a nié toute la formule, au lieu de remplacer la lettre $p$ par $¬q$." },
      ],
    },
    {
      id: "n24",
      niveau: 3,
      notions: ["grammaire"],
      type: "vraifaux",
      affirmation: "Tout mot qui commence par une parenthèse ouvrante et finit par la parenthèse fermante correspondante est une formule.",
      juste: false,
      pourquoi: "C'est une condition nécessaire pour une formule de la forme (φ ∗ ψ), mais non suffisante : « (∧ ¬) » est entouré sans être une formule, puisque l'intérieur est mal construit.",
    },
    {
      id: "n25",
      niveau: 3,
      notions: ["niveaux"],
      type: "nombre",
      question: "Avec les trois variables $p$, $q$, $r$ et les seuls connecteurs $¬$ et $∧$, combien de formules ont exactement la hauteur 1 ?",
      reponse: 12,
      pourquoi: "Hauteur 1 : une négation ou une conjonction d'atomes. Il y a 3 négations ($¬p$, $¬q$, $¬r$) et 3 × 3 = 9 conjonctions (chaque membre est l'une des trois lettres, même répétée) : 12 formules.",
    },
    {
      id: "n26",
      niveau: 3,
      notions: ["noms-propositions", "assertion"],
      type: "vraifaux",
      affirmation: "« sin²x + cos²x = 2 » est une proposition, même si elle est fausse pour toute valeur de x.",
      juste: true,
      pourquoi: "Une proposition affirme quelque chose d'objets et peut être fausse. Celle-ci est ouverte (elle contient x) et fausse pour tout x ; elle n'en reste pas moins une proposition, avec une négation.",
    },
    {
      id: "n27",
      niveau: 3,
      notions: ["decoupage"],
      type: "vraifaux",
      affirmation: "Si l'on remplace le français par un langage plus codifié (des formules d'arithmétique) pour exprimer les propositions atomiques, le calcul propositionnel change.",
      juste: false,
      pourquoi: "Le calcul ne regarde jamais à l'intérieur du substrat : il ne connaît que les atomes et les règles qui les assemblent. Changer de substrat n'altère pas le calcul.",
    },
    {
      id: "a52",
      niveau: 3,
      notions: ["metavariables"],
      type: "qcm",
      question: "La métavariable $φ$ désigne la formule $p ∧ q$. Quelle formule désigne $¬φ$ ?",
      options: [
        { t: "$¬(p ∧ q)$", juste: true, pourquoi: "$¬φ$ est la concaténation de $¬$ et de la formule désignée par $φ$, qui s'écrit $(p ∧ q)$ en écriture stricte : la négation porte sur toute la conjonction." },
        { t: "$¬p ∧ q$", pourquoi: "Ici la négation ne porte que sur $p$ : on a oublié que $φ$ désigne la formule entière, avec ses parenthèses d'écriture stricte." },
        { t: "La suite des deux signes « ¬ » et « φ ».", pourquoi: "La lettre $φ$ n'est pas un symbole du langage : $¬φ$ désigne la formule obtenue en plaçant $¬$ devant la formule que $φ$ désigne." },
      ],
    },
    {
      id: "n35",
      niveau: 3,
      notions: ["assertion"],
      type: "vraifaux",
      affirmation: "Écrire la formule $(q → p) → ((p ∨ q) ↔ p)$ suffit à affirmer qu'elle est vraie quelles que soient les valeurs de $p$ et de $q$.",
      juste: false,
      pourquoi: "Écrire une formule, c'est écrire une proposition, sans rien dire de sa vérité. Pour affirmer qu'elle est vraie dans tous les cas, il faut le dire dans le métalangage : $⊨ (q → p) → ((p ∨ q) ↔ p)$, ou « c'est une tautologie » (ce qui est d'ailleurs le cas ici).",
    },
    {
      id: "n36",
      niveau: 3,
      notions: ["decoupage", "atomes"],
      type: "vraifaux",
      affirmation: "Le paradoxe du menteur (« cette phrase est fausse ») montre que la logique propositionnelle est contradictoire.",
      juste: false,
      pourquoi: "Il montre seulement qu'on ne peut pas traiter cette phrase comme un atome ordinaire : si $p$ la représente, il faudrait que $p ↔ ¬p$ soit vraie, et aucune valuation ne la rend vraie. Le langage propositionnel, qui n'a aucun moyen d'autoréférence, n'est pas touché.",
    },
    {
      id: "a18",
      niveau: 4,
      notions: ["principal", "priorites"],
      type: "principal",
      formule: "¬¬(p → q) ∨ ¬p ∧ q",
      explication: "Les parenthèses isolent $p → q$. À la profondeur zéro, il y a $∨$ et $∧$ : le plus faible est $∨$.",
    },
    {
      id: "a31",
      niveau: 4,
      notions: ["lecture-unique"],
      type: "vraifaux",
      affirmation: "Dans l'écriture abrégée avec priorités, un segment initial propre d'une formule peut être lui-même une formule.",
      juste: true,
      pourquoi: "$p ∧ q$ est un segment initial de $p ∧ q ∨ r$, et c'est une formule. Le lemme d'équilibre ne vaut que pour l'écriture stricte, où l'on aurait $((p ∧ q) ∨ r)$ et où « ($(p ∧ q)$ » n'est pas une formule.",
    },
    {
      id: "a32",
      niveau: 4,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Combien de parenthèses (ouvrantes et fermantes) compte $p ∧ (q → ¬r) ∨ s$ en écriture stricte ?",
      reponse: 6,
      pourquoi: "La formule se lit $((p ∧ (q → ¬r)) ∨ s)$ : trois connecteurs binaires ($∧$, $→$, $∨$), donc 2 × 3 = 6 parenthèses. La négation n'en ajoute aucune.",
    },
    {
      id: "a33",
      niveau: 4,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Une formule contient 7 occurrences de lettres (et aucune constante). Combien contient-elle de connecteurs binaires ?",
      reponse: 6,
      pourquoi: "On a démontré par induction que le nombre d'occurrences d'atomes est égal au nombre de connecteurs binaires plus un : a = b + 1, donc b = 6. Les négations n'y changent rien.",
    },
    {
      id: "a35",
      niveau: 4,
      notions: ["induction", "mesures"],
      type: "qcm",
      question: "On prouve par induction que h($φ$) ≤ d($φ$). Dans l'étape pour une formule (φ ∗ ψ), que faut-il établir ?",
      options: [
        { t: "1 + max(h($φ$), h($ψ$)) ≤ 1 + d($φ$) + d($ψ$), en s'appuyant sur h($φ$) ≤ d($φ$) et h($ψ$) ≤ d($ψ$).", juste: true, pourquoi: "C'est exactement l'étape : on utilise l'hypothèse d'induction pour les deux sous-formules immédiates, puis max(a, b) ≤ a + b pour des entiers positifs." },
        { t: "h((φ ∗ ψ)) ≤ d((φ ∗ ψ)), en supposant déjà cette inégalité pour (φ ∗ ψ).", pourquoi: "Ce serait supposer ce qu'on veut démontrer : l'hypothèse d'induction porte sur les sous-formules, pas sur la formule étudiée." },
        { t: "h($p$) ≤ d($p$) pour toutes les variables $p$.", pourquoi: "C'est la base, pas l'étape (et elle est évidente : 0 ≤ 0)." },
      ],
    },
    {
      id: "a40",
      niveau: 4,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "¬(p ∧ q) ↔ (¬p ∨ ¬q)",
      sens: "depuis",
      consigne: "Écris la formule ordinaire qui correspond à cette notation polonaise.",
    },
    {
      id: "a41",
      niveau: 4,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "p ⊕ (q ↑ r)",
      sens: "vers",
      indice: "Dans l'espace, J note $⊕$ et D note $↑$.",
    },
    {
      id: "a44",
      niveau: 4,
      notions: ["polonaise-inverse"],
      type: "qcm",
      question: "Avec $p$ = F, $q$ = F et $r$ = F, que vaut la formule « p q ∨ ¬ r → » en notation suffixe ?",
      options: [
        { t: "F", juste: true, pourquoi: "p q ∨ donne F ; le $¬$ donne V ; puis V $→$ F ($r$ est le conséquent) donne F. La formule ordinaire est $¬(p ∨ q) → r$." },
        { t: "V", pourquoi: "On obtiendrait V en inversant les deux arguments du $→$ (F $→$ V est vrai). Mais l'antécédent est $¬(p ∨ q)$, qui vaut V, et le conséquent est $r$, qui vaut F : V $→$ F est faux." },
      ],
    },
    {
      id: "n28",
      niveau: 4,
      notions: ["niveaux"],
      type: "nombre",
      question: "Avec les deux variables $p$ et $q$ et les cinq connecteurs $¬$, $∧$, $∨$, $→$, $↔$, combien de formules ont exactement la hauteur 1 ?",
      reponse: 18,
      pourquoi: "Hauteur 1 : 2 négations ($¬p$, $¬q$) et, pour chacun des 4 connecteurs binaires, 2 × 2 = 4 formules d'atomes : 2 + 16 = 18.",
    },
    {
      id: "n29",
      niveau: 4,
      notions: ["niveaux"],
      type: "vraifaux",
      affirmation: "Avec la seule variable $p$ et les connecteurs usuels, il n'y a qu'un nombre fini de formules de hauteur au plus 3.",
      juste: true,
      pourquoi: "Chaque niveau Formₙ est fini quand les variables et les connecteurs sont en nombre fini. C'est la réunion de tous les niveaux qui est infinie.",
    },
    {
      id: "n30",
      niveau: 4,
      notions: ["niveaux"],
      type: "qcm",
      question: "Pourquoi l'ensemble des formules d'un langage à variables dénombrables est-il dénombrable ?",
      options: [
        { t: "Chaque niveau Formₙ est au plus dénombrable, et une réunion dénombrable d'ensembles au plus dénombrables l'est aussi.", juste: true, pourquoi: "C'est la preuve : on passe de Formₙ à Formₙ₊₁ par un nombre fini d'opérations (¬ et les connecteurs binaires), qui préservent la dénombrabilité." },
        { t: "Parce que l'ensemble des formules est fini.", pourquoi: "Il est infini : $¬p$, $¬¬p$, $¬¬¬p$… sont toutes des formules." },
        { t: "Parce que chaque formule est finie, ce qui suffit à numéroter toutes les formules.", pourquoi: "Cela ne suffit pas : il faut aussi que l'alphabet (ou l'ensemble des variables) soit au plus dénombrable." },
      ],
    },
    {
      id: "n31",
      niveau: 4,
      notions: ["arbre-graphe", "niveaux"],
      type: "nombre",
      question: "On pose φ₀ = $p$ et φₙ₊₁ = $(φₙ ↔ q) ∨ (φₙ ∧ r)$. Combien de feuilles (occurrences de lettres) l'arbre de φ₃ a-t-il ?",
      reponse: 22,
      pourquoi: "Chaque étape double les feuilles de φₙ (il figure deux fois) et en ajoute deux ($q$ et $r$) : 1, puis 2 × 1 + 2 = 4, puis 2 × 4 + 2 = 10, puis 2 × 10 + 2 = 22. C'est 3 × 2ⁿ − 2 pour n = 3. Le graphe à sommets partagés n'ajoute, lui, que trois portes par étape.",
    },
    {
      id: "n32",
      niveau: 4,
      notions: ["substitution", "induction"],
      type: "qcm",
      question: "La définition (¬φ)σ = ¬(φσ) et (φ ∗ ψ)σ = (φσ) ∗ (ψσ) de la substitution est un exemple de :",
      options: [
        { t: "Définition par récursion structurelle (un homomorphisme).", juste: true, pourquoi: "Le résultat pour une formule se calcule à partir des résultats pour ses sous-formules immédiates, avec une clause par type de formule. La lecture unique la rend sans ambiguïté." },
        { t: "Preuve par l'absurde.", pourquoi: "Il s'agit d'une définition, non d'une preuve." },
        { t: "Définition par une table de vérité.", pourquoi: "Aucune valeur de vérité n'est calculée : on construit une autre formule." },
      ],
    },
    {
      id: "n33",
      niveau: 4,
      notions: ["lettres", "metavariables"],
      type: "qcm",
      question: "Chez certains auteurs, les capitales A, B, C sont les phrases du langage et les minuscules p, q, r des variables du métalangage. Que devient alors « p ∧ q » ?",
      options: [
        { t: "Un schéma, qui représente une conjonction quelconque, et non une phrase du langage.", juste: true, pourquoi: "Dans cette convention, p et q représentent des phrases quelconques, comme φ et ψ dans cet espace." },
        { t: "Une phrase du langage, vraie si p et q le sont.", pourquoi: "p et q n'appartiennent pas au langage dans cette convention ; ils n'ont pas de valeur de vérité propre." },
        { t: "Une formule mal formée.", pourquoi: "Ce n'est pas mal formé : c'est un schéma, écrit dans le métalangage." },
      ],
    },
    {
      id: "a49",
      niveau: 5,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Quel est le nombre maximal de connecteurs (négations comprises) d'une formule de hauteur 3 ?",
      reponse: 7,
      pourquoi: "On a h ≤ d ≤ 2^h − 1 pour toute formule, donc d ≤ 2³ − 1 = 7. Cette borne est atteinte par un arbre binaire complet de hauteur 3 : sept connecteurs binaires, huit feuilles, par exemple $((p ∧ q) ∨ (r ∧ s)) → ((p ∨ q) ∧ (r ∨ s))$.",
    },
    {
      id: "a50",
      niveau: 5,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Une formule contient 5 occurrences de lettres et 3 négations (aucune constante). Combien de nœuds compte son arbre ?",
      reponse: 12,
      pourquoi: "Avec a = 5 feuilles, on a b = a − 1 = 4 connecteurs binaires. Les nœuds sont les feuilles, les connecteurs binaires et les négations : 5 + 4 + 3 = 12.",
    },
    {
      id: "n34",
      niveau: 5,
      notions: ["niveaux"],
      type: "nombre",
      question: "Avec les trois variables $p$, $q$, $r$ et les seuls connecteurs $¬$ et $∧$, combien de formules ont exactement la hauteur 2 ?",
      reponse: 228,
      pourquoi: "Il y a 3 formules de hauteur 0 et 12 de hauteur 1, soit 15 de hauteur au plus 1. Hauteur exactement 2 : les négations de formules de hauteur exactement 1 (12), et les conjonctions de deux formules de hauteur au plus 1 dont l'une au moins est de hauteur 1 : 15² − 3² = 216. Total : 12 + 216 = 228.",
    },
  ],
};
