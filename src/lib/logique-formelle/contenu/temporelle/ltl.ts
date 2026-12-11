import type { Chapitre, Exercice } from "../types";
import type { TraceSaisie } from "../types-temps";

/* Les traces du cours. */
const traceAttente: TraceSaisie = { prefixe: [["p"], ["p"], ["p", "q"]], boucle: [[]] };
const traceSeule: TraceSaisie = { prefixe: [], boucle: [["p"]] };
const traceAlterne: TraceSaisie = { prefixe: [["p"]], boucle: [["q"], []] };
const traceServeur: TraceSaisie = { prefixe: [[], ["r"], []], boucle: [["a"], ["r"], []] };
const traceMixte: TraceSaisie = { prefixe: [["p"], ["p"], []], boucle: [["q"], ["p", "q"]] };
const traceUnique: TraceSaisie = { prefixe: [[], [], ["p"]], boucle: [[]] };

const brut: Chapitre = {
  id: "ltl",
  titre: "LTL : le temps linéaire",
  resume: "X, F, G, U, R, W sur les traces infinies : sémantique, dualités, développements, sûreté, vivacité, équité, complexité et expressivité.",
  notions: [
    { id: "histoire", nom: "Pnueli (1977), Kamp, Lamport : l'histoire de la LTL" },
    { id: "reactif", nom: "Systèmes réactifs et propriétés de leurs calculs" },
    { id: "syntaxe", nom: "Syntaxe, priorités, lecture des formules LTL" },
    { id: "dessins", nom: "Quatre dessins : X p, F p, G p, p U q sur une ligne d'états" },
    { id: "satisfaction-systeme", nom: "M ⊨ φ, M ⊨ Aφ, M ⊨ ∀φ : satisfaction par un système, quantificateur de chemins" },
    { id: "trace", nom: "Traces infinies, traces ultimement périodiques (lasso)" },
    { id: "semantique", nom: "Sémantique : (σ, i) ⊨ φ, satisfaction, validité, conséquence" },
    { id: "next", nom: "Suivant (X)" },
    { id: "futur", nom: "Un jour (F) et toujours (G), présent compris" },
    { id: "until", nom: "Jusqu'à (U), opérateur fort" },
    { id: "weak", nom: "Jusqu'à faible (W)" },
    { id: "release", nom: "Libération (R)" },
    { id: "dualite", nom: "Dualités et interdéfinitions des opérateurs" },
    { id: "points-fixes", nom: "Développements de point fixe" },
    { id: "lois", nom: "Lois : ce qui se distribue et ce qui ne se distribue pas" },
    { id: "surete", nom: "Propriétés de sûreté" },
    { id: "vivacite", nom: "Propriétés de vivacité, décomposition d'Alpern et Schneider" },
    { id: "equite", nom: "Équité faible et forte" },
    { id: "recurrence", nom: "Récurrence (GF) et persistance (FG)" },
    { id: "satisfiabilite", nom: "Satisfiabilité, validité et conséquence en LTL" },
    { id: "complexite", nom: "Complexité : PSPACE-complétude (Sistla et Clarke)" },
    { id: "expressivite", nom: "Expressivité : théorème de Kamp, limites, invariance par bégaiement" },
    { id: "traduction", nom: "Traduire du français vers la LTL, et lire une formule LTL" },
    { id: "pieges", nom: "Erreurs fréquentes : portée, vacuité, F contre X, U contre W" },
    { id: "strict-large", nom: "Futur large (LTL) et futur strict (Prior) : F, G et X F" },
  ],
  sections: [
    {
      id: "origines",
      titre: "Pourquoi une logique du temps pour les programmes",
      blocs: [
        {
          b: "p",
          t: "Jusqu'à la fin des années 1960, on spécifie un programme par ce qu'il calcule. Floyd (1967) puis Hoare (1969) donnent le cadre : si une condition d'entrée, la **précondition**, est vraie avant l'exécution et si le programme s'arrête, alors une condition de sortie, la **postcondition**, est vraie après. Ce cadre convient à un programme qui reçoit une donnée, calcule et s'arrête : un tri, un calcul de racine carrée, un compilateur.",
        },
        {
          b: "p",
          t: "Beaucoup de logiciels et de circuits ne sont pas de cette sorte. Un système d'exploitation, un protocole réseau, un contrôleur de feux, un ascenseur, un serveur ne s'arrêtent pas : ils dialoguent sans fin avec leur environnement. Leur correction ne se lit pas dans un état final qui n'existe pas, mais dans la **suite infinie de leurs états**. Les propriétés qu'on exige d'eux sont de la forme « jamais deux processus à la fois en section critique », « toute requête reçoit un jour une réponse », « le feu passe infiniment souvent au vert ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Programme transformationnel", t: "Il calcule une sortie à partir d'une entrée, puis s'arrête. On le décrit par une précondition et une postcondition (Floyd, Hoare). Il n'a qu'un état final qui compte." },
            { titre: "Système réactif", t: "Terme de Harel et Pnueli (1985) : il réagit sans fin aux stimuli d'un environnement. Ce qui compte, c'est l'ordre des événements dans une exécution infinie : un état final n'existe pas, ou ne dit rien." },
            { titre: "Logique du temps linéaire", t: "On voit une exécution comme une **suite d'états**, indexée par les entiers, et une propriété comme un ensemble d'exécutions. La LTL est le langage des phrases qui se vérifient le long d'une telle suite." },
          ],
        },
        {
          b: "histoire",
          titre: "Pnueli, 1977",
          t: [
            "**Amir Pnueli** (1941-2009) propose en 1977, dans « The temporal logic of programs » (*18th Annual Symposium on Foundations of Computer Science*, Providence, p. 46-57), de décrire les propriétés d'un programme concurrent avec une logique temporelle de type Prior : on y dit « toujours », « un jour », « à l'instant suivant » sur la suite des états du programme. Des idées voisines circulaient déjà, par exemple chez Burstall (1974), mais c'est ce texte qui installe la méthode. Pnueli reçoit en 1996 le **prix Turing** « pour avoir introduit la logique temporelle en informatique et pour ses contributions à la vérification des programmes et des systèmes ».",
            "Le langage de Pnueli reprend les opérateurs « toujours », « un jour » et « ensuite » de la logique du temps (voir le chapitre « La logique des temps de Prior »). L'opérateur « jusqu'à » de **Hans Kamp** (thèse de 1968, *Tense Logic and the Theory of Linear Order*) complète l'ensemble et lui donne toute sa force : Gabbay, Pnueli, Shelah et Stavi (« On the temporal analysis of fairness », 1980) montrent que, avec « suivant » et « jusqu'à », la logique du futur sur les entiers dit tout ce que dit la logique du premier ordre du temps (théorème de Kamp, voir plus bas).",
          ],
        },
        {
          b: "histoire",
          titre: "Sûreté et vivacité, temps linéaire contre temps arborescent",
          t: "Leslie Lamport (« Proving the correctness of multiprocess programs », 1977) distingue les propriétés de **sûreté** (rien de mauvais n'arrive) et de **vivacité** (quelque chose de bon finit par arriver). Alpern et Schneider (1985, 1987) les définissent exactement et montrent que toute propriété est l'intersection des deux. Lamport compare aussi, dans « Sometime is sometimes not never » (1980), le temps linéaire (une seule suite d'états à la fois) et le temps arborescent (tous les futurs possibles à la fois), objet du chapitre « CTL : le temps arborescent ». Manna et Pnueli en tirent une somme, *The Temporal Logic of Reactive and Concurrent Systems* (volume 1, *Specification*, 1992 ; volume 2, *Safety*, 1995).",
        },
      ],
    },
    {
      id: "langage",
      titre: "Le langage : X, F, G, U, R, W",
      blocs: [
        {
          b: "p",
          t: "On se donne un ensemble de **propositions atomiques** $p$, $q$, $r$, … qui décrivent un état à un instant donné : « le processus 1 est en section critique », « le feu est rouge », « la requête est en attente ». Les formules se bâtissent avec les connecteurs de la logique propositionnelle (voir la logique « propositionnelle ») et six **opérateurs temporels**.",
        },
        {
          b: "def",
          titre: "formule LTL",
          t: [
            `Une **formule LTL** est : une proposition atomique, $⊤$ ou $⊥$ ; ou, si $φ$ et $ψ$ sont des formules, l'une de $¬ φ$, $φ ∧ ψ$, $φ ∨ ψ$, $φ → ψ$, $φ ↔ ψ$ ; ou l'une des formules temporelles $X φ$, $F φ$, $G φ$, $φ U ψ$, $φ R ψ$, $φ W ψ$.`,
            "Les opérateurs unaires $X$, $F$, $G$ et la négation lient le plus fort ; viennent ensuite $U$, $R$, $W$ (qu'on ne peut pas enchaîner sans parenthèses), puis $∧$, $∨$, $→$, $↔$. Ainsi $G p → F q$ se lit $(G p) → (F q)$. En cas de doute, **mets des parenthèses** : les conventions de priorité varient d'un auteur à l'autre.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "X : suivant (next)", t: `$X φ$ : « à l'instant suivant, φ ». Il compte les pas : c'est le seul opérateur qui regarde un instant précis.` },
            { titre: "F : un jour (futur, finally)", t: `$F φ$ : « φ est vraie maintenant ou le sera un jour ». Le présent est compris.` },
            { titre: "G : toujours (globally)", t: `$G φ$ : « φ est vraie maintenant et à chaque instant ensuite ». Le présent est compris.` },
            { titre: "U : jusqu'à (until)", t: "$φ U ψ$ : « ψ finira par être vraie, et φ l'est à chaque instant avant ». Opérateur **fort** : il promet que ψ arrive." },
            { titre: "W : jusqu'à faible (weak until)", t: `$φ W ψ$ : « φ reste vraie jusqu'à ce que ψ le soit, et ψ peut ne jamais arriver ». Si ψ n'arrive pas, φ reste vraie pour toujours.` },
            { titre: "R : libération (release)", t: `$φ R ψ$ : « ψ reste vraie jusqu'à ce que φ la libère, y compris à l'instant où φ devient vraie ; φ peut ne jamais libérer ψ ». C'est le dual de $U$.` },
          ],
        },
        {
          b: "rem",
          titre: "des opérateurs en trop ?",
          t: `Six opérateurs ne sont pas tous nécessaires : avec $¬$, $∨$, $X φ$ et $φ U ψ$ on définit tous les autres (voir « Dualités et interdéfinitions »). On les garde parce que chacun correspond à une manière naturelle de parler, et que les spécifications deviennent lisibles. Le chapitre « La logique des temps de Prior » présente, lui, les opérateurs $F$ et $G$ au sens **strict** (l'avenir sans le présent) et leurs opérateurs du passé $P$ et $H$ ; la LTL du présent chapitre garde le présent et, dans sa version usuelle, ignore le passé.`,
        },
        {
          b: "rem",
          titre: "les notations",
          t: "Les notations varient d'un texte à l'autre. Pnueli, Manna et leurs successeurs écrivent *□* pour $G$, *◇* pour $F$ et *○* pour $X$ ; la libération s'écrit parfois *V* (c'est le cas dans NuSMV), parfois $R$. Ce cours emploie $G$, $F$, $X$, $U$, $R$, $W$, qui sont aussi les lettres des outils de vérification et de la norme PSL.",
        },
        {
          b: "formule",
          f: "G(r → F a)",
          l: "ltl",
          legende: "Une formule typique : « chaque requête $r$ finit par recevoir une réponse $a$ ». Le $G$ extérieur dit « à chaque instant », le $F$ intérieur « un jour ».",
        },
        {
          b: "formule",
          f: "G F p",
          l: "ltl",
          legende: "« À tout instant, $p$ arrivera encore » : $p$ est vraie **infiniment souvent**. Le contraire se dit $F G ¬p$ : à partir d'un moment, $p$ reste fausse pour toujours.",
        },
        {
          b: "retenir",
          t: [
            "Une formule LTL se lit **à un instant** ; le langage ne contient aucun mot pour parler d'un instant par son numéro.",
            `$X φ$ regarde un instant, $F$ et $G$ regardent toute la suite, $U$, $R$ et $W$ regardent la suite **jusqu'à** un événement.`,
            "Un opérateur est **fort** s'il promet l'événement attendu ($F$, $U$) et **faible** s'il le tolère absent ($G$, $W$) ; $R$ est faible comme $W$ et s'oppose à $U$ par dualité.",
          ],
        },
      ],
    },
    {
      id: "semantique",
      titre: "La sémantique : traces et instants",
      blocs: [
        {
          b: "p",
          t: "Un modèle de la LTL est une exécution possible d'un système : une suite infinie d'instants, dont chacun dit quelles propositions atomiques sont vraies. Les mondes de la logique modale (voir « La sémantique de Kripke ») sont ici les instants, rangés sur une droite qui ne s'arrête jamais.",
        },
        {
          b: "def",
          titre: "trace",
          t: [
            "Soit AP l'ensemble des propositions atomiques. Une **trace** est une suite infinie *σ = σ₀ σ₁ σ₂ …* de parties de AP : $σᵢ$ est l'ensemble des propositions vraies à l'instant *i* (pour *i* = 0, 1, 2, …). Une trace est donc un mot infini sur l'alphabet des parties de AP.",
            "Une trace est **ultimement périodique**, ou **en lasso**, si elle s'écrit *u v^ω* : un **préfixe** fini $u$, puis une **boucle** non vide $v$ répétée indéfiniment. C'est la seule sorte de trace qu'on sait écrire entièrement ; le site les dessine, avec leurs instants numérotés : préfixe d'abord, puis boucle.",
          ],
        },
        {
          b: "trace",
          trace: traceAlterne,
          formules: ["p", "q", "F q", "G F q", "F G q"],
          titre: "Une trace en lasso : {p} ( {q} {} )^ω",
          legende: "Le préfixe est l'instant 0 ; la boucle compte deux instants (1 et 2) et ramène de l'instant 2 à l'instant 1. Touche une formule pour voir à quels instants elle est vraie.",
        },
        {
          b: "deplier",
          trace: traceAlterne,
          n: 9,
          titre: "La même trace, dépliée",
          legende: "Dépliée, la trace est infinie : l'instant 7 se comporte comme l'instant 1, car 7 = 1 + 2 × 3. Deux instants d'une trace qui ont le même suffixe sont indiscernables pour toute formule.",
        },
        {
          b: "def",
          titre: "satisfaction (σ, i) ⊨ φ",
          t: [
            "On définit par induction sur φ « φ est vraie à l'instant *i* de la trace σ », noté $σ, i ⊨ φ$.",
          ],
        },
        {
          b: "liste",
          items: [
            "**Proposition** : $σ, i ⊨ p$ ssi $p$ appartient à $σᵢ$. De plus $⊤$ est vraie et $⊥$ fausse à tout instant.",
            "**Connecteurs** : comme en logique propositionnelle, instant par instant. Par exemple $σ, i ⊨ ¬φ$ ssi $σ, i ⊭ φ$ ; $σ, i ⊨ φ ∧ ψ$ ssi $σ, i ⊨ φ$ et $σ, i ⊨ ψ$.",
            `**Suivant** : $X φ$ est vraie à l'instant *i* ssi $φ$ est vraie à l'instant *i + 1*.`,
            `**Un jour** : $F φ$ est vraie à l'instant *i* ssi $φ$ est vraie à un instant *k ≥ i*.`,
            `**Toujours** : $G φ$ est vraie à l'instant *i* ssi $φ$ est vraie à tout instant *k ≥ i*.`,
            "**Jusqu'à** : $φ U ψ$ est vraie à l'instant *i* ssi il existe *k ≥ i* tel que $ψ$ soit vraie à l'instant *k* et $φ$ à chaque instant *j* avec *i ≤ j < k*.",
            `**Libération** : $φ R ψ$ est vraie à l'instant *i* ssi, pour tout *k ≥ i*, ou bien $ψ$ est vraie à l'instant *k*, ou bien $φ$ est vraie à un instant *j* avec *i ≤ j < k*.`,
            `**Jusqu'à faible** : $φ W ψ$ est vraie à l'instant *i* ssi $φ U ψ$ est vraie à l'instant *i*, ou $G φ$ l'est.`,
          ],
        },
        {
          b: "def",
          titre: "satisfaction, validité, conséquence, équivalence",
          t: [
            "Une trace σ **satisfait** φ, noté $σ ⊨ φ$, si $σ, i ⊨ φ$ pour *i = 0* : on regarde l'instant initial. La formule φ est **satisfiable** si une trace la satisfait, **valide** si toutes les traces la satisfont.",
            "φ est **conséquence** de $Γ$, noté $Γ ⊨ φ$, si toute trace qui satisfait toutes les formules de $Γ$ satisfait φ. Deux formules sont **équivalentes**, $φ ≡ ψ$, si les mêmes traces les satisfont.",
          ],
        },
        {
          b: "thm",
          nom: "stabilité par suffixe",
          t: [
            "Si σ est une trace, le **suffixe** qui commence à l'instant *i* est encore une trace, et $σ, i ⊨ φ$ ssi ce suffixe satisfait φ à l'instant 0. Conséquences : (a) $φ ≡ ψ$ ssi $σ, i ⊨ φ ↔ ψ$ pour tout σ et tout *i* ; (b) $φ ⊨ ψ$ ssi $G(φ → ψ)$ est valide ssi $φ → ψ$ est valide.",
          ],
          preuve: [
            "Le premier point se montre par induction sur φ : chaque clause de la définition ne parle que des instants *k ≥ i*, qui sont les instants du suffixe. Pour (b) : si $φ → ψ$ est valide, elle est vraie à chaque instant de chaque trace, donc $G(φ → ψ)$ aussi. Réciproquement, si $G(φ → ψ)$ est valide, elle est vraie à l'instant 0 donc $φ → ψ$ l'est à l'instant 0 de toute trace ; or tout instant *i* d'une trace est l'instant 0 de son suffixe.",
          ],
        },
        {
          b: "rem",
          titre: "satisfaction par un système : M ⊨ ∀φ",
          t: "Pour un système M, on dit que M **satisfait** la formule φ quand tous les chemins d'exécution issus de l'état initial la satisfont. On le note *M ⊨ φ*, ou *M ⊨ Aφ* (A : « sur tous les chemins »), ou encore *M ⊨ ∀φ* dans les cours où ∀ désigne la quantification sur les chemins et non sur les individus. La variante existentielle *M ⊨ Eφ* (« au moins un chemin ») s'écrit de même ; *Eφ* n'est pas la négation de *Aφ*, mais celle de *A¬φ*. Il ne faut pas confondre le ∀ des chemins avec le ∀ du premier ordre.",
        },
        {
          b: "rem",
          titre: "formule initiale et formule globale",
          t: "On distingue deux questions : « φ est-elle vraie à l'instant 0 ? » et « φ est-elle vraie à chaque instant ? ». La seconde est la première appliquée à $G φ$. C'est pourquoi les spécifications commencent presque toutes par $G$ : on veut une propriété qui vaille à chaque instant, pas seulement au démarrage.",
        },
        {
          b: "thm",
          nom: "propriété du modèle ultimement périodique",
          t: "Si une formule LTL est satisfiable, elle est satisfaite par une trace ultimement périodique. Plus précisément, le préfixe et la boucle de cette trace comptent ensemble au plus *2^O(|φ|)* instants.",
          preuve: "Le chapitre « La vérification de modèles » construit un automate de Büchi dont les mots acceptés sont exactement les traces qui satisfont φ, et dont le nombre d'états est exponentiel en la taille de φ. Un automate de Büchi qui accepte un mot en accepte un ultimement périodique : un état acceptant atteignable depuis lui-même (un cycle) donne un préfixe jusqu'au cycle, puis le cycle répété. Un tel cycle apparaît avant que le chemin ait parcouru deux fois tous les états, d'où la taille annoncée. Pour l'application, retiens que **chercher un modèle revient à chercher un lasso**, et que le moteur de ce site ne manipule que des traces en lasso.",
        },
      ],
    },
    {
      id: "operateurs",
      titre: "Les opérateurs, un par un",
      blocs: [
        {
          b: "trace",
          trace: traceAttente,
          formules: ["q", "F q", "G p", "p U q", "p W q", "q R p", "p R q"],
          titre: "Une trace pour comparer : {p} {p} {p, q} ( {} )^ω",
          legende: "Sur cette trace, $q$ n'est vraie qu'à l'instant 2 et $p$ cesse d'être vraie à l'instant 3. Compare ce que disent $U$, $W$ et $R$ aux instants 0 à 3.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Quatre dessins : $X p$", t: "Une ligne d'états dont le **deuxième** satisfait $p$ ; le premier peut ne pas la satisfaire." },
            { titre: "$F p$", t: "Une ligne dont un état **futur** quelconque (le troisième, par exemple) satisfait $p$ ; les autres, comme on veut." },
            { titre: "$G p$", t: "Une ligne dont **tous** les états satisfont $p$, à partir de celui où l'on se place." },
            { titre: "$p U q$", t: "Une ligne où $p$ tient aux premiers états, puis un état où $q$ tient, avec $p$ vraie jusque-là ; après lui, tout est permis." },
          ],
        },
        {
          b: "h",
          t: "Suivant : X",
        },
        {
          b: "p",
          t: `$X φ$ est vraie à l'instant *i* quand $φ$ l'est à l'instant *i + 1*. Sur les traces infinies, tout instant a un suivant, et $X$ est **son propre dual** : $¬X φ$ équivaut à $X ¬φ$. Il y a un seul instant suivant, donc nier « ce sera vrai demain » revient à dire « ce sera faux demain ». Sur des traces **finies** il n'en va plus ainsi, et l'on distingue un suivant fort et un suivant faible : c'est la logique LTL sur traces finies (LTLf), étudiée par De Giacomo et Vardi (2013) pour la planification et les processus métier.`,
        },
        {
          b: "piege",
          titre: "X n'est pas « un jour »",
          t: `$X φ$ ne dit rien de la suite au-delà de l'instant suivant. Sur la trace {p} {p} {p, q} ( {} )^ω, $X q$ est faux à l'instant 0 (car $q$ est fausse à l'instant 1), tandis que $F q$ y est vrai. Inversement, $X$ a un défaut pratique : il fige l'échelle de temps. Un système asynchrone peut « bégayer » (rester dans le même état plusieurs pas) sans changer de comportement observable, et une formule avec $X$ y est sensible (voir plus bas, « invariance par bégaiement »).`,
        },
        {
          b: "h",
          t: "Un jour et toujours : F et G",
        },
        {
          b: "p",
          t: `$F φ$ est vraie à l'instant *i* s'il existe un instant *k ≥ i* où $φ$ est vraie ; $G φ$ l'est si $φ$ est vraie à **tous** les instants *k ≥ i*. Comme *k = i* est permis, on a toujours $G φ → φ$ et $φ → F φ$ : le présent compte.`,
        },
        {
          b: "thm",
          nom: "dualité de F et de G",
          t: `$G φ ≡ ¬F ¬φ$ et $F φ ≡ ¬G ¬φ$. De plus $F φ ≡ ⊤ U φ$.`,
          preuve: "Dire que φ est vraie à tout instant *k ≥ i*, c'est dire qu'il n'existe pas d'instant *k ≥ i* où φ est fausse. Pour la dernière équivalence : $⊤ U φ$ demande un *k ≥ i* où φ est vraie et où ⊤ est vraie avant, ce qui est automatique.",
        },
        {
          b: "piege",
          titre: "le F et le G de la LTL ne sont pas ceux de Prior",
          t: [
            "Chez Prior, $F$ et $G$ portent sur l'avenir **strict** : $G p → p$ n'est pas valide. En LTL, $F$ et $G$ **comptent le présent** (*k ≥ i*) : $G p → p$ y est valide, et $p → F p$ aussi. Les deux familles se rejoignent : le $F φ$ de la LTL équivaut à « $φ$, ou le $F φ$ de Prior », et son $G φ$ à « $φ$, et le $G φ$ de Prior » (ce sont les modalités de Diodore du chapitre « Le temps en logique »). Pour dire en LTL le futur strict de Prior, on écrit $X F φ$ (« à partir du prochain instant, un jour φ ») et $X G φ$.",
            "Sur les traces infinies, le suivant existe toujours : c'est pourquoi $X F φ$ est bien le $F$ strict, et non un opérateur qui peut manquer d'objet."
          ]
        },
        {
          b: "h",
          t: "Jusqu'à : U, W et R",
        },
        {
          b: "p",
          t: `$φ U ψ$ est la clé du langage. Elle exige deux choses : **ψ finira par arriver**, et φ tient à chaque instant avant. Elle n'exige rien de φ à l'instant où ψ arrive. Si ψ est vraie tout de suite, $φ U ψ$ est vraie, quel que soit φ. La version **faible** $φ W ψ$ ne promet pas l'arrivée de ψ : si ψ n'arrive jamais, φ doit simplement durer pour toujours.`,
        },
        {
          b: "trace",
          trace: traceSeule,
          formules: ["F q", "p U q", "p W q", "G p"],
          titre: "Quand q n'arrive jamais : la trace ( {p} )^ω",
          legende: "$q$ n'est jamais vraie. La promesse de $p U q$ n'est pas tenue, donc elle est fausse ; $p W q$ reste vraie parce que $p$ dure pour toujours. Ce cas est la seule différence entre $U$ et $W$.",
        },
        {
          b: "thm",
          nom: "U et W",
          t: `$φ W ψ ≡ φ U ψ ∨ G φ$ et $φ U ψ ≡ φ W ψ ∧ F ψ$. Autrement dit, $U$ est $W$ plus la promesse que ψ arrive.`,
          preuve: "Si φ W ψ est vraie, ou bien ψ arrive un jour, auquel cas φ U ψ est vraie, ou bien ψ n'arrive jamais et φ doit durer pour toujours. La réciproque est directe. La seconde équivalence se déduit de la première : $F ψ$ écarte précisément le cas « G φ sans ψ ».",
        },
        {
          b: "p",
          t: `L'opérateur $R$ s'obtient par dualité : $φ R ψ ≡ ¬(¬φ U ¬ψ)$. Là où $U$ dit « ψ arrive et φ tient avant », $R$ dit « ψ tient à chaque instant, sauf si φ l'en a libérée avant ». Dans une spécification de sûreté, c'est $ψ$ qui est l'objet qu'on veut maintenir (« le verrou est tenu »), et $φ$ le libérateur (« le verrou est rendu »). Remarque que la libération a lieu **avec** ψ : à l'instant où φ devient vraie pour la première fois, ψ doit encore être vraie.`,
        },
        {
          b: "ex",
          titre: "lire U, W et R sur une même trace",
          t: [
            `Sur {p} {p} {p, q} ( {} )^ω (instants 0, 1, 2 puis 3 et suivants) : $p U q$ est vraie aux instants 0, 1 et 2 (à chacun de ces instants, $q$ arrive à l'instant 2 et $p$ tient avant) ; fausse à l'instant 3 (aucun $q$ ensuite). $p W q$ a les mêmes valeurs : $q$ arrive.`,
            `$q R p$ est vraie aux instants 0, 1 et 2 : $p$ est vraie jusqu'à l'instant 2, y compris à l'instant où $q$ devient vraie, ce qui libère $p$. Mais $p R q$ n'est vraie qu'à l'instant 2 : à l'instant 0, il faudrait $q$ à chaque instant tant que $p$ n'a pas libéré $q$ ; or $q$ est fausse à l'instant 0 et rien ne l'a libérée avant.`,
          ],
        },
        {
          b: "piege",
          titre: "U ne dit rien de φ à l'instant de ψ",
          t: "« Je reste ici jusqu'à ce que tu viennes » ne dit pas que je suis encore ici quand tu viens. Dans $φ U ψ$, φ n'a pas à être vraie à l'instant où ψ devient vraie. Pour exiger les deux ensemble à cet instant, on écrit $φ U (φ ∧ ψ)$.",
        },
        {
          b: "rem",
          titre: "jusqu'à large ou strict",
          t: "Ce chapitre prend le $U$ **large** de Manna et Pnueli, de SPIN et de NuSMV : le présent compte, et $φ U ψ$ est vraie dès que $ψ$ l'est. Le chapitre « La logique des temps de Prior » emploie le $U$ de Kamp, **strict**, où $ψ$ doit arriver à un instant strictement futur. Les deux se déduisent l'un de l'autre : le jusqu'à strict de $φ$ et $ψ$ s'écrit $X(φ U ψ)$, et avec lui l'opérateur $X$ devient définissable (c'est le jusqu'à strict de $⊥$ et $φ$), ce qui explique que Kamp n'ait pas à le prendre comme primitif.",
        },
        {
          b: "piege",
          titre: "U contre W : la promesse oubliée",
          t: "Quand on dit « le feu reste rouge jusqu'à ce que le bouton soit pressé », veut-on que le bouton finisse par être pressé ? Si oui, c'est $U$ ; sinon, c'est $W$. Un cahier des charges dit presque toujours $W$ pour une propriété de sûreté (rien ne force le bouton) et $U$ quand on veut en plus une garantie de progrès. Confondre les deux produit une spécification soit trop forte (elle exige un événement qui peut ne jamais venir) soit trop faible (elle laisse le système attendre pour toujours).",
        },
        {
          b: "retenir",
          t: [
            "Le présent compte pour $F$ et $G$ : $G φ → φ$ et $φ → F φ$ sont valides.",
            `$X$ est son propre dual ; $F$ et $G$ sont duaux ; $U$ et $R$ sont duaux ; $φ W ψ$ est $U$ sans la promesse.`,
            "Sur la trace où $q$ n'arrive jamais, $p U q$ est fausse et $p W q$ vraie dès que $p$ dure pour toujours.",
          ],
        },
      ],
    },
    {
      id: "lois",
      titre: "Dualités, développements et lois",
      blocs: [
        {
          b: "h",
          t: "Dualités et interdéfinitions",
        },
        {
          b: "cartes",
          items: [
            { titre: "Négation des unaires", t: `$¬X φ ≡ X ¬φ$ ; $¬F φ ≡ G ¬φ$ ; $¬G φ ≡ F ¬φ$. Pousser une négation à travers un opérateur échange $F$ et $G$.` },
            { titre: "Négation des binaires", t: "$¬(φ U ψ) ≡ ¬φ R ¬ψ$ ; $¬(φ R ψ) ≡ ¬φ U ¬ψ$ ; $¬(φ W ψ) ≡ ¬ψ U (¬φ ∧ ¬ψ)$." },
            { titre: "Définir F et G par U, R, W", t: "$F φ ≡ ⊤ U φ$ ; $G φ ≡ ⊥ R φ$ ; $G φ ≡ φ W ⊥$." },
            { titre: "Définir R et W par U", t: `$φ R ψ ≡ ¬(¬φ U ¬ψ)$ ; $φ W ψ ≡ (φ U ψ) ∨ G φ$ ; $φ W ψ ≡ ψ R (φ ∨ ψ)$.` },
          ],
        },
        {
          b: "formule",
          f: "¬(p W q)",
          l: "ltl",
          legende: "La négation d'un $W$ : $¬(φ W ψ) ≡ ¬ψ U (¬φ ∧ ¬ψ)$. En effet, φ W ψ est fausse quand ψ ne vient jamais et que φ cesse un jour, ou quand φ cesse avant que ψ vienne : dans les deux cas il y a un instant où ni φ ni ψ n'est vraie, et ψ est fausse jusque-là.",
        },
        {
          b: "thm",
          nom: "une base suffisante",
          t: `Avec les connecteurs $¬$ et $∨$ et les seuls opérateurs $X φ$ et $φ U ψ$, on définit tous les opérateurs : $F φ ≡ ⊤ U φ$, $G φ ≡ ¬F ¬φ$, $φ R ψ ≡ ¬(¬φ U ¬ψ)$ et $φ W ψ ≡ (φ U ψ) ∨ G φ$. En revanche $U$ ne se définit pas avec $F$, $G$ et $X$ seuls : on perd de la puissance d'expression (Kamp, Gabbay et al.).`,
        },
        {
          b: "h",
          t: "Les développements de point fixe",
        },
        {
          b: "p",
          t: "Toute formule temporelle peut se « déplier » d'un cran en parlant d'abord de l'instant courant, puis de l'instant suivant. C'est la clé des algorithmes (tableaux, automates, étiquetage) qu'on verra plus loin.",
        },
        {
          b: "thm",
          nom: "développements",
          t: [
            `$φ U ψ ≡ ψ ∨ (φ ∧ X(φ U ψ))$ ; $φ W ψ ≡ ψ ∨ (φ ∧ X(φ W ψ))$ ; $φ R ψ ≡ ψ ∧ (φ ∨ X(φ R ψ))$.`,
            `$F φ ≡ φ ∨ X F φ$ ; $G φ ≡ φ ∧ X G φ$.`,
          ],
          preuve: [
            "Pour $U$ : à l'instant *i*, la formule $φ U ψ$ est vraie ssi il existe un témoin *k ≥ i*. Si *k = i*, ψ est vraie à l'instant *i*. Si *k > i*, φ est vraie à l'instant *i* et *k* est un témoin pour $φ U ψ$ à l'instant *i + 1*. Réciproquement, si ψ est vraie, *k = i* convient ; si φ est vraie et $φ U ψ$ à l'instant suivant, le même témoin convient avec φ en plus à l'instant *i*. Les autres équivalences se démontrent de la même façon.",
          ],
        },
        {
          b: "formule",
          f: "q ∨ (p ∧ X(p U q))",
          l: "ltl",
          legende: "Le développement de $p U q$ : ou bien $q$ maintenant, ou bien $p$ maintenant et $p U q$ au prochain instant. Dans le bloc suivant, les deux formules sont vraies aux mêmes instants.",
        },
        {
          b: "trace",
          trace: traceMixte,
          formules: ["p U q", "q ∨ (p ∧ X(p U q))", "G q", "q ∧ X G q"],
          titre: "Le développement vérifié instant par instant",
          legende: "Les deux premières lignes coïncident à chaque instant, ainsi que les deux dernières : $G q ≡ q ∧ X G q$.",
        },
        {
          b: "thm",
          nom: "plus petit et plus grand point fixe",
          t: "Soit $z$ une proposition atomique neuve et une trace où $G(z ↔ (ψ ∨ (φ ∧ X z)))$ est vraie : $z$ est alors une **solution** de l'équation de développement. À chaque instant, $φ U ψ → z$ et $z → φ W ψ$ : $φ U ψ$ est la **plus petite** solution et $φ W ψ$ la **plus grande**. De même $F φ$ est la plus petite solution de $G(z ↔ (φ ∨ X z))$ et $G φ$ la plus grande de $G(z ↔ (φ ∧ X z))$ ; $φ R ψ$ est la plus grande solution de $G(z ↔ (ψ ∧ (φ ∨ X z)))$.",
          preuve: [
            "Soit $z$ une solution et supposons $φ U ψ$ vraie à l'instant *i*, avec le témoin *k*. On montre que $z$ est vraie à l'instant *i* par récurrence sur *k − i* : si *k = i*, ψ est vraie donc $z$ aussi ; sinon φ est vraie à l'instant *i*, $φ U ψ$ est vraie à l'instant *i + 1* avec un témoin plus proche, donc $z$ y est vraie par hypothèse de récurrence, et par l'équation $z$ est vraie à l'instant *i*. Ainsi $φ U ψ$ implique toute solution.",
            "Inversement, soit $z$ vraie à l'instant *i*. Alors ψ ou φ est vraie à l'instant *i* ; si c'est ψ, $φ W ψ$ est vraie. Sinon φ est vraie et $z$ l'est à l'instant *i + 1*, et on recommence : ou bien ψ finit par être vraie (et $φ W ψ$ l'est), ou bien φ reste vraie pour toujours (et $G φ$ donne encore $φ W ψ$). Donc toute solution implique $φ W ψ$.",
          ],
        },
        {
          b: "rem",
          titre: "à quoi sert la différence",
          t: "Le développement ne suffit pas à caractériser $U$ : $φ W ψ$ le satisfait aussi. Ce qui sépare les deux, c'est la **promesse** : la plus petite solution est celle qui impose une fin, la plus grande est celle qui autorise une attente éternelle. Les algorithmes de vérification (chapitre « La vérification de modèles ») gèrent cette différence par une condition d'acceptation de Büchi, ou par un calcul de point fixe de l'une ou l'autre sorte.",
        },
        {
          b: "h",
          t: "Ce qui se distribue et ce qui ne se distribue pas",
        },
        {
          b: "cartes",
          items: [
            { titre: "Se distribue", t: `$X (φ ∧ ψ)$, $G(φ ∧ ψ) ≡ G φ ∧ G ψ$, $F(φ ∨ ψ) ≡ F φ ∨ F ψ$, $φ U (ψ ∨ χ) ≡ (φ U ψ) ∨ (φ U χ)$, $(φ ∧ ψ) U χ ≡ (φ U χ) ∧ (ψ U χ)$, et $X$ avec tous les connecteurs et tous les opérateurs.` },
            { titre: "Ne se distribue pas", t: "$G(φ ∨ ψ) ≢ G φ ∨ G ψ$ ; $F(φ ∧ ψ) ≢ F φ ∧ F ψ$ ; $φ U (ψ ∧ χ) ≢ (φ U ψ) ∧ (φ U χ)$ ; $(φ ∨ ψ) U χ ≢ (φ U χ) ∨ (ψ U χ)$. Une seule implication est valide à chaque fois : $G φ ∨ G ψ → G(φ ∨ ψ)$ ; $F(φ ∧ ψ) → F φ ∧ F ψ$ ; $φ U (ψ ∧ χ) → (φ U ψ) ∧ (φ U χ)$ ; $(φ U χ) ∨ (ψ U χ) → (φ ∨ ψ) U χ$." },
            { titre: "Idempotence et absorption", t: "$G G φ ≡ G φ$, $F F φ ≡ F φ$, $F G F φ ≡ G F φ$, $G F G φ ≡ F G φ$ ; $(φ U ψ) U ψ ≡ φ U ψ$ ; $φ U (φ U ψ) ≡ φ U ψ$ ; $F (φ U ψ) ≡ F ψ$." },
            { titre: "Récurrence et persistance", t: "$G F φ ∨ G F ψ ≡ G F (φ ∨ ψ)$ ; $F G φ ∧ F G ψ ≡ F G (φ ∧ ψ)$. Mais $G F φ ∧ G F ψ ≢ G F (φ ∧ ψ)$ et $F G φ ∨ F G ψ ≢ F G (φ ∨ ψ)$." },
          ],
        },
        {
          b: "trace",
          trace: { prefixe: [["p"]], boucle: [["q"], ["p"]] },
          formules: ["G(p ∨ q)", "G p ∨ G q", "F p ∧ F q", "F(p ∧ q)", "G F p ∧ G F q", "G F (p ∧ q)"],
          titre: "Les contre-exemples : {p} ( {q} {p} )^ω",
          legende: "À chaque instant $p$ ou $q$ est vraie, mais aucune des deux ne l'est toujours : $G(p ∨ q)$ est vraie, $G p ∨ G q$ fausse. $p$ et $q$ arrivent chacune, mais jamais ensemble : $F p ∧ F q$ vraie, $F(p ∧ q)$ fausse ; de même $G F p ∧ G F q$ vraie et $G F (p ∧ q)$ fausse.",
        },
        {
          b: "formule",
          f: "G(p → q) → (G p → G q)",
          l: "ltl",
          legende: "Une formule valide, le schéma **K** de la logique modale (voir le chapitre « Le système K ») écrit avec $G$ : $G$ est une modalité normale. Sa validité ne dépend pas de la forme de la trace.",
        },
        {
          b: "retenir",
          t: [
            "Une négation passe à travers un opérateur en échangeant $F$ avec $G$ et $U$ avec $R$ ; elle traverse $X$ sans le changer.",
            "Les développements $φ U ψ ≡ ψ ∨ (φ ∧ X(φ U ψ))$ et leurs jumeaux disent un cran du futur ; $U$ est le plus petit point fixe, $W$ et $G$ le plus grand.",
            "$G$ se distribue sur $∧$ et $F$ sur $∨$, pas l'inverse ; $G F p$ se distribue sur $∨$, $F G p$ sur $∧$.",
          ],
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Sûreté, vivacité, équité",
      blocs: [
        {
          b: "p",
          t: "Une **propriété** est un ensemble de traces : celles qui sont « bonnes ». Une formule LTL en définit une. Les propriétés qu'on veut vérifier se rangent en deux familles très différentes par la façon dont on les réfute.",
        },
        {
          b: "def",
          titre: "sûreté (safety)",
          t: "Une propriété est de **sûreté** si toute trace qui la viole a un **préfixe fini fautif** : un début de trace dont aucune suite ne rend la trace bonne. Autrement dit, un mauvais événement arrive, et une fois arrivé il est irréparable. On réfute une propriété de sûreté par un **contre-exemple fini**.",
        },
        {
          b: "def",
          titre: "vivacité (liveness)",
          t: "Une propriété est de **vivacité** si tout début de trace, aussi long soit-il, peut se prolonger en une trace qui la satisfait. Un événement bon n'est jamais définitivement perdu. On ne peut jamais réfuter une vivacité sur un préfixe : il faut montrer une trace **infinie** entière qui échoue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sûreté : exemples", t: `$G ¬(c₁ ∧ c₂)$ (exclusion mutuelle) ; $G (r → X a)$ (chaque requête reçoit une réponse **tout de suite**) ; $¬s W o$ (pas de sortie avant l'ouverture) ; $G ¬d$ (jamais d'interblocage).` },
            { titre: "Vivacité : exemples", t: "$F p$ (un jour $p$) ; $G(r → F a)$ (réponse **un jour**) ; $G F p$ (infiniment souvent) ; $F G p$ (finalement toujours)." },
            { titre: "Ni l'une ni l'autre seule", t: `$p U q$ est une conjonction : $p W q$ (sûreté : on ne peut pas casser $p$ avant $q$) et $F q$ (vivacité : $q$ arrive). Une formule de la forme $G(r → X a)$ est de sûreté, alors que $G(r → F a)$ est de vivacité.` },
          ],
        },
        {
          b: "thm",
          nom: "décomposition de Alpern et Schneider (1985)",
          t: "Toute propriété est l'intersection d'une propriété de sûreté et d'une propriété de vivacité. Les seules propriétés à la fois de sûreté et de vivacité sont celles qui contiennent **toutes** les traces.",
          preuve: "Soit *P* une propriété et *cl*(*P*) sa **clôture** : l'ensemble des traces dont tout préfixe se prolonge en une trace de *P*. C'est la plus petite propriété de sûreté qui contient *P*. Soit *B* l'ensemble des traces hors de *cl*(*P*) et *L* = *P* ∪ *B*. La propriété *L* est de vivacité : un préfixe qui se prolonge dans *cl*(*P*) se prolonge dans *P*, donc dans *L* ; un préfixe qui ne se prolonge dans aucune trace de *cl*(*P*) n'a que des prolongements dans *B*, donc dans *L*. Et *P* = *cl*(*P*) ∩ *L*, car *P* ⊆ *cl*(*P*) et *cl*(*P*) ∩ *B* est vide. Enfin, si *P* est à la fois de sûreté et de vivacité, la sûreté donne *cl*(*P*) = *P*, et la vivacité dit que tout préfixe se prolonge dans *P*, donc que *cl*(*P*) contient toutes les traces : *P* les contient toutes.",
        },
        {
          b: "piege",
          titre: "« G » ne veut pas dire « sûreté »",
          t: "Une formule qui commence par $G$ n'est pas toujours de sûreté : $G(r → F a)$ commence par $G$ et c'est une vivacité. Le critère est : peut-on réfuter la formule sur un préfixe fini ? Pour $G(r → F a)$, un préfixe où la requête reste sans réponse n'est pas fautif, parce qu'on peut encore répondre plus tard.",
        },
        {
          b: "trace",
          trace: traceServeur,
          formules: ["G(r → X a)", "G(r → F a)", "G F r", "F G a"],
          titre: "Réponse immédiate ou réponse un jour : {} {r} {} ( {a} {r} {} )^ω",
          legende: "La requête $r$ de l'instant 1 est servie à l'instant 3, pas à l'instant 2 : $G(r → X a)$ est fausse (le préfixe {} {r} {} est fautif), tandis que $G(r → F a)$ est vraie (la réponse arrive bien un jour).",
        },
        {
          b: "h",
          t: "Récurrence, persistance et hiérarchie",
        },
        {
          b: "p",
          t: `Deux formules à deux opérateurs prennent une importance particulière. $G F φ$ (**récurrence**) dit que φ est vraie infiniment souvent. $F G φ$ (**persistance**) dit que φ finit par rester vraie pour toujours. On a toujours $F G φ → G F φ$ (si φ reste vraie, elle revient infiniment souvent), mais pas l'inverse, comme le montre une trace où φ alterne. Manna et Pnueli (1990) classent les propriétés en une hiérarchie, selon la forme de leur formule et la nature de leurs contre-exemples.`,
        },
        {
          b: "cartes",
          items: [
            { titre: "Sûreté", t: "$G p$ : un mauvais préfixe fini réfute." },
            { titre: "Garantie", t: "$F p$ : un bon préfixe fini suffit (le dual de la sûreté)." },
            { titre: "Obligation", t: "Combinaisons booléennes de sûreté et de garantie : $G p ∨ F q$." },
            { titre: "Récurrence", t: "$G F p$ : infiniment souvent." },
            { titre: "Persistance", t: "$F G p$ : finalement toujours." },
            { titre: "Réactivité", t: "$G F p ∨ F G q$, et leurs conjonctions : « si $p$ revient infiniment souvent, $q$ aussi » s'écrit $¬ G F p ∨ G F q$, soit $F G ¬p ∨ G F q$." },
          ],
        },
        {
          b: "rem",
          titre: "des fragments syntaxiques",
          t: "Sistla (1994) donne un critère purement syntaxique. Une formule mise en forme normale négative (les négations ne portent que sur les propositions atomiques) qui n'emploie que $∧$, $∨$, $X$, $G$, $W$ et $R$ exprime toujours une propriété de sûreté : par exemple $¬p W s$. Une formule qui n'emploie que $∧$, $∨$, $X$, $F$ et $U$ exprime une propriété de **garantie** (ou de co-sûreté : le complémentaire d'une sûreté). Ces fragments sont suffisants, non nécessaires : une formule peut exprimer une sûreté sans y appartenir.",
        },
        {
          b: "h",
          t: "L'équité",
        },
        {
          b: "p",
          t: "Un système composé de plusieurs processus qu'un ordonnanceur fait avancer a des exécutions absurdes : un processus pourrait ne jamais être choisi, alors même qu'il est prêt. Pour parler seulement des exécutions où l'ordonnanceur est « honnête », on ajoute des hypothèses d'**équité** (fairness). Ce sont des conditions sur la trace, à injecter comme prémisses.",
        },
        {
          b: "def",
          titre: "équité faible et équité forte",
          t: [
            "Soit $e$ « l'action est possible » (activée) et $a$ « l'action est exécutée ».",
            "L'**équité faible** (justice) dit : si l'action est possible en permanence à partir d'un moment, elle sera exécutée infiniment souvent.",
            "L'**équité forte** (compassion) dit : si l'action est possible infiniment souvent, elle sera exécutée infiniment souvent. Elle est plus exigeante pour l'ordonnanceur : une action qui n'est pas possible en permanence, mais infiniment souvent, doit quand même être choisie.",
          ],
        },
        {
          b: "formule",
          f: "F G e → G F a",
          l: "ltl",
          legende: "Équité **faible** : si $e$ finit par rester vraie, alors $a$ est vraie infiniment souvent.",
        },
        {
          b: "formule",
          f: "G F e → G F a",
          l: "ltl",
          legende: "Équité **forte** : si $e$ est vraie infiniment souvent, alors $a$ l'est aussi. Comme $F G e → G F e$, l'équité forte **implique** l'équité faible : c'est la plus contraignante pour le système.",
        },
        {
          b: "rem",
          t: "L'équité est une propriété de vivacité (les formules ci-dessus ont la forme $G F p$ ou $F G p$). On vérifie donc un système sous équité en prouvant « équité ⇒ propriété » : sans cette hypothèse, une propriété comme « toute requête est servie » est souvent fausse, parce qu'un ordonnanceur malveillant ignore le processus en attente.",
        },
        {
          b: "h",
          t: "Quelques motifs de spécification",
        },
        {
          b: "cartes",
          items: [
            { titre: "Absence", t: "Jamais $p$ : $G ¬p$. Exemple : $G ¬(c₁ ∧ c₂)$." },
            { titre: "Universalité", t: "Toujours $p$ : $G p$." },
            { titre: "Existence", t: "Un jour $p$ : $F p$." },
            { titre: "Précédence", t: "$p$ n'arrive pas avant $s$ : $¬p W s$ ; elle est vraie aussi si $p$ n'arrive jamais." },
            { titre: "Réponse", t: "Toute stimulation $s$ reçoit une réponse $a$ : $G(s → F a)$." },
          ],
        },
        {
          b: "rem",
          t: "Ces motifs (avec l'existence bornée et les chaînes d'événements) viennent de Dwyer, Avrunin et Corbett (1999), qui les ont relevés dans plus de cinq cents spécifications réelles. Ils les combinent avec des **portées** (globalement, avant un événement, après un événement, entre deux événements) : « après la fermeture de la porte, jamais de départ sans signal » en est un exemple.",
        },
      ],
    },
    {
      id: "decision",
      titre: "Décider, calculer, exprimer",
      blocs: [
        {
          b: "h",
          t: "Satisfiabilité, validité, conséquence",
        },
        {
          b: "thm",
          nom: "réductions entre les problèmes",
          t: "Pour toute formule φ : φ est valide ssi $¬φ$ est insatisfiable ; $Γ ⊨ φ$ ssi $Γ ∪ {¬φ}$ est insatisfiable ; $φ ≡ ψ$ ssi $φ ↔ ψ$ est valide. Un seul problème, la satisfiabilité, suffit donc pour décider les autres.",
        },
        {
          b: "p",
          t: "Il n'y a pas de table de vérité en LTL : il y a une infinité de traces. On décide la satisfiabilité par un **tableau** (une généralisation de la méthode des arbres, voir le chapitre « La méthode des arbres » de la logique propositionnelle) qui explore les façons de rendre chaque sous-formule vraie, en développant chaque formule de point fixe, puis en cherchant un cycle qui tienne toutes les promesses de $F$ et de $U$. Le moteur de ce site procède ainsi : le contre-exemple qu'il te demande de construire dans les exercices « valide ou non ? » est une trace en lasso.",
        },
        {
          b: "ex",
          titre: "une satisfiabilité par un lasso",
          t: [
            "La formule $G F p ∧ G F ¬p$ dit que $p$ est vraie infiniment souvent et fausse infiniment souvent. Elle est satisfiable : la trace ( {p} {} )^ω la satisfait, parce que $p$ alterne. En revanche $G p ∧ F ¬p$ est insatisfiable : $G p$ interdit tout instant où $p$ est fausse.",
          ],
        },
        {
          b: "h",
          t: "Complexité",
        },
        {
          b: "thm",
          nom: "Sistla et Clarke (1985)",
          t: "Les problèmes de satisfiabilité, de validité et de vérification de modèles pour la LTL sont **PSPACE-complets**. Pour des fragments restreints, ils peuvent être plus faciles : la satisfiabilité du fragment dont le seul opérateur temporel est $F$ (avec son dual $G$) est NP-complète.",
          preuve: "Appartenance à PSPACE : l'automate de Büchi d'une formule a un nombre d'états exponentiel en la taille de φ, mais chacun de ses états s'écrit en espace polynomial ; on cherche un cycle acceptant en devinant le chemin état par état, et par le théorème de Savitch NPSPACE = PSPACE. Difficulté : on code les calculs d'une machine de Turing déterministe qui travaille en espace polynomial par une trace dont chaque suite de $n$ instants décrit une configuration ; $X$, répété *n* fois, permet de comparer une cellule à la même cellule de la configuration suivante, et $G$ impose à chaque pas la règle de transition ; la formule reste de taille polynomiale.",
        },
        {
          b: "p",
          t: "Voilà un fait remarquable : la logique propositionnelle classique, sans temps, est déjà NP-complète. L'ajout de la suite infinie fait passer à PSPACE. Mais le coût est en la **taille de la formule** ; en la taille du système il est linéaire (Lichtenstein et Pnueli, 1985 ; voir le chapitre « La vérification de modèles »), et comme les spécifications sont courtes, la vérification pratique reste possible.",
        },
        {
          b: "h",
          t: "Expressivité",
        },
        {
          b: "thm",
          nom: "Kamp (1968), Gabbay, Pnueli, Shelah et Stavi (1980)",
          t: "Sur les traces infinies indexées par les entiers, la LTL a exactement la puissance d'expression de la logique du premier ordre de l'ordre, pour les formules à une variable libre : les variables désignent des instants, les prédicats unaires sont les propositions atomiques et le seul prédicat binaire est *<* (la **logique monadique du premier ordre de l'ordre**, notée *FO*[<]). Il suffit de $X$ et $U$ pour cela, sans passé. L'énoncé général de Kamp, pour les ordres linéaires complets avec $U$ et $S$, est donné dans le chapitre « La logique des temps de Prior » ; Gabbay, Pnueli, Shelah et Stavi en tirent le cas des entiers sans passé.",
        },
        {
          b: "rem",
          titre: "ce que dit ce théorème",
          t: "Toute propriété qu'on peut dire en quantifiant sur les instants et en comparant leur ordre (« il existe un instant après *i* où $q$ est vraie, et entre-temps $p$ l'est toujours ») s'écrit en LTL ; et réciproquement. Par les théorèmes de Schützenberger (1965), McNaughton et Papert (1971) sur les mots finis, étendus aux mots infinis par Ladner (1977) et Thomas (1979), ce sont exactement les langages **sans étoile** (star-free) de mots infinis, ceux que reconnaissent les automates de Büchi apériodiques : ils ne savent pas compter modulo un entier.",
        },
        {
          b: "thm",
          nom: "Wolper (1983)",
          t: "La propriété « $p$ est vraie à tous les instants **pairs** » ne s'exprime pas en LTL. Elle s'exprime en revanche par un automate de Büchi à deux états ou par la logique ETL.",
          preuve: "Raisonne par l'absurde : soit φ une formule qui exprime la propriété, et *n* sa profondeur temporelle. Prends *m* grand devant *n*, et compare la trace *A* formée de 2*m* instants {p}, puis d'un instant vide, puis de {p} pour toujours, à la trace *B* formée de 2*m* + 1 instants {p}, puis d'un instant vide, puis de {p} pour toujours. Dans *A* le trou tombe à un instant pair : la propriété est violée. Dans *B* il tombe à un instant impair : elle est satisfaite. Pourtant, aucune formule de profondeur *n* ne distingue *A* de *B* à l'instant 0 (jeu d'Ehrenfeucht et Fraïssé sur les deux ordres : loin du trou, la parité de la distance à celui-ci échappe à *n* tours de jeu). Contradiction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Plus fort que la LTL", t: "ETL (Wolper : on y ajoute des automates comme opérateurs), la logique QPTL (quantification propositionnelle), le μ-calcul linéaire, les automates de Büchi eux-mêmes, la logique PSL (norme industrielle)." },
            { titre: "Avec le passé", t: "Ajouter des opérateurs du passé (hier, auparavant, depuis) ne donne pas de pouvoir d'expression en plus, d'après Gabbay (1987) et Lichtenstein, Pnueli et Zuck (« The glory of the past », 1985), mais rend certaines formules exponentiellement plus courtes (Markey, 2003)." },
            { titre: "Sans X", t: "Lamport (1983) a plaidé pour supprimer $X$ : un système asynchrone peut bégayer. Peled et Wilke (1997) ont montré que la LTL sans $X$ capture exactement les propriétés LTL invariantes par bégaiement." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Satisfiabilité, validité, conséquence se ramènent les unes aux autres par la négation ; elles sont PSPACE-complètes (Sistla et Clarke, 1985).",
            "Toute formule satisfiable a un modèle en lasso, de taille exponentielle au plus.",
            "LTL = logique du premier ordre de l'ordre sur les entiers (Kamp, 1968) : elle ne compte pas modulo, d'où l'exemple de Wolper.",
          ],
        },
      ],
    },
    {
      id: "traduction",
      titre: "Du français à la LTL, et retour",
      blocs: [
        {
          b: "p",
          t: "Pour traduire une phrase sur le temps, on procède dans cet ordre : (1) fixer les **propositions atomiques**, qui parlent d'un instant seulement ; (2) repérer la **portée** de la phrase (« toujours » : elle vaut à chaque instant ; « un jour » : à un instant à venir) ; (3) choisir l'opérateur temporel de chaque mot de temps ; (4) emboîter, en allant du mot le plus extérieur au plus intérieur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "toujours, en permanence, à tout instant", t: "$G φ$." },
            { titre: "un jour, finalement, tôt ou tard", t: "$F φ$." },
            { titre: "au pas suivant, juste après", t: `$X φ$.` },
            { titre: "jusqu'à ce que (et il arrive)", t: "$φ U ψ$." },
            { titre: "tant que, à moins que, sauf si (sans garantie d'arrivée)", t: `$φ W ψ$.` },
            { titre: "infiniment souvent, sans cesse", t: "$G F φ$." },
            { titre: "à partir d'un moment, toujours", t: "$F G φ$." },
            { titre: "chaque fois que φ, ensuite ψ", t: "$G(φ → F ψ)$." },
            { titre: "jamais", t: "$G ¬φ$." },
            { titre: "avant que, pas avant", t: "$¬ψ W φ$ : ψ n'arrive pas avant φ." },
          ],
        },
        {
          b: "formule",
          f: "G(a → X(s U k))",
          l: "ltl",
          legende: "« Dès qu'une alerte $a$ est déclenchée, la sirène $s$ sonne à partir de l'instant suivant, jusqu'à l'acquittement *k*. » Ici le $U$ fort est voulu : l'acquittement finira par arriver.",
        },
        {
          b: "formule",
          f: "F p ∧ G(p → X G ¬p)",
          l: "ltl",
          legende: "« $p$ arrive **exactement une fois** » : $p$ arrive un jour ; et dès que $p$ est vraie, elle est fausse pour toujours ensuite.",
        },
        {
          b: "formule",
          f: "F(p ∧ X F p)",
          l: "ltl",
          legende: "« $p$ arrive **au moins deux fois** » : un jour $p$ est vraie et, strictement plus tard, elle l'est encore. Sans le $X$, la formule dirait seulement $F p$.",
        },
        {
          b: "piege",
          titre: "« chaque fois que » n'est pas « si… alors un jour »",
          t: "« Si une requête arrive, elle sera servie » peut se lire de deux façons : $r → F a$ (seulement la première requête, à l'instant 0) ou $G(r → F a)$ (chacune). Une spécification vise presque toujours la seconde lecture. Oublier le $G$ extérieur est l'erreur la plus fréquente.",
        },
        {
          b: "piege",
          titre: "simultané ou strictement après ?",
          t: "$G(r → F a)$ accepte une réponse à l'instant même de la requête, puisque $F$ inclut le présent. Pour imposer un délai d'au moins un pas, on écrit $G(r → X F a)$. Pour exiger la réponse au pas suivant exactement, $G(r → X a)$.",
        },
        {
          b: "piege",
          titre: "vacuité",
          t: "Une implication $r → φ$ est vraie quand $r$ est fausse. La propriété $G(r → F a)$ est donc satisfaite par un système qui ne produit jamais aucune requête. Pour éviter qu'une spécification soit vraie « par vide », on la double souvent d'une propriété d'existence ($F r$) qui garantit que le scénario testé se produit.",
        },
        {
          b: "piege",
          titre: "G F et F G ne se commutent pas",
          t: "« Le serveur répond infiniment souvent » est $G F r$. « Le serveur finit par ne plus jamais répondre » est $F G ¬r$ : c'est la négation de $G F r$. Quant à $F G r$ (« finalement, il répond toujours »), elle est plus forte que $G F r$ et se distingue d'elle sur toute trace où $r$ alterne.",
        },
        {
          b: "retenir",
          t: [
            "Fixe d'abord les propositions atomiques, puis la portée (G, F), puis l'opérateur propre de chaque mot du temps.",
            "« chaque fois que φ, ψ » : $G(φ → ψ)$ ; « infiniment souvent » : $G F φ$ ; « finalement toujours » : $F G φ$ ; « sauf si » et « tant que » : $W$.",
            "Vérifie toujours trois points : le $G$ extérieur, le présent compris dans $F$, la promesse de $U$.",
          ],
        },
      ],
    },
  ],
  exercices: [] as Exercice[],
};

const exercices: Exercice[] = [
  {
    id: "ltl01",
    niveau: 1,
    notions: ["histoire", "reactif"],
    type: "qcm",
    question: "Lequel de ces systèmes est un système réactif au sens de Pnueli ?",
    options: [
      { t: "Le tri d'un tableau d'entiers.", pourquoi: "Il lit une entrée, calcule et s'arrête : c'est un programme transformationnel, spécifié par une pré- et une postcondition." },
      { t: "Un contrôleur de feux tricolores.", juste: true, pourquoi: "Il ne s'arrête jamais et dialogue avec son environnement ; sa correction concerne l'ordre infini de ses états (jamais deux feux verts, chaque voie reçoit un jour le vert)." },
      { t: "Le calcul de la racine carrée d'un nombre.", pourquoi: "Une entrée, une sortie, un arrêt : transformationnel." },
      { t: "La compilation d'un fichier source.", pourquoi: "Elle se termine et ne produit qu'un résultat final : transformationnelle." },
    ],
  },
  {
    id: "ltl02",
    niveau: 1,
    notions: ["histoire", "reactif"],
    type: "vraifaux",
    affirmation: "Amir Pnueli a reçu le prix Turing en 1996 pour avoir introduit la logique temporelle en informatique.",
    juste: true,
    pourquoi: "C'est exact : son article de 1977, « The temporal logic of programs », est à l'origine de cette approche, et le prix Turing 1996 couronne cette contribution et ses travaux sur la vérification.",
  },
  {
    id: "ltl03",
    niveau: 1,
    notions: ["syntaxe"],
    type: "qcm",
    question: "Laquelle de ces suites de symboles n'est pas une formule LTL bien formée ?",
    options: [
      { t: "$G(p → F q)$", pourquoi: "Bien formée : un $G$ appliqué à une implication dont le conséquent est un $F$." },
      { t: "$p U (q W r)$", pourquoi: "Bien formée : $U$ et $W$ sont binaires et s'emboîtent grâce aux parenthèses." },
      { t: "p F q", juste: true, pourquoi: "Mal formée : $F$ est un opérateur unaire, il ne s'insère pas entre deux formules. On aurait pu écrire $p ∧ F q$." },
      { t: "$X X p$", pourquoi: "Bien formée : on peut empiler des opérateurs unaires." },
    ],
  },
  {
    id: "ltl04",
    niveau: 1,
    notions: ["trace"],
    type: "nombre",
    question: "La trace {p} ( {q} {} )^ω a un préfixe d'un instant et une boucle de deux instants. Combien de positions distinctes compte-t-elle ?",
    reponse: 3,
    pourquoi: "Les positions distinctes sont celles du préfixe (1) puis celles de la boucle (2) : 1 + 2 = 3. Les instants suivants répètent les positions de la boucle : l'instant 3 se comporte comme l'instant 1.",
  },
  {
    id: "ltl05",
    niveau: 1,
    notions: ["semantique", "futur"],
    type: "trace",
    trace: traceAlterne,
    formule: "F q",
    instant: 0,
  },
  {
    id: "ltl06",
    niveau: 1,
    notions: ["next", "semantique"],
    type: "trace",
    trace: traceAttente,
    formule: "X q",
    instant: 0,
  },
  {
    id: "ltl07",
    niveau: 2,
    notions: ["futur", "semantique"],
    type: "instants",
    trace: traceAttente,
    formule: "G ¬q",
  },
  {
    id: "ltl08",
    niveau: 2,
    notions: ["until", "semantique", "trace"],
    type: "instants",
    trace: traceMixte,
    formule: "p U q",
  },
  {
    id: "ltl09",
    niveau: 2,
    notions: ["until", "weak"],
    type: "trace",
    trace: traceSeule,
    formule: "p U q",
    instant: 0,
  },
  {
    id: "ltl10",
    niveau: 2,
    notions: ["weak", "until"],
    type: "trace",
    trace: traceSeule,
    formule: "p W q",
    instant: 0,
  },
  {
    id: "ltl11",
    niveau: 2,
    notions: ["release"],
    type: "instants",
    trace: traceAttente,
    formule: "p R q",
  },
  {
    id: "ltl12",
    niveau: 2,
    notions: ["release", "dualite"],
    type: "qcm",
    question: "Que signifie $φ R ψ$ ?",
    options: [
      { t: "ψ est vraie à tout instant jusqu'à ce que φ la libère, y compris à l'instant de la libération ; φ peut ne jamais libérer ψ.", juste: true, pourquoi: "C'est la définition, et le dual de $U$ : $φ R ψ ≡ ¬(¬φ U ¬ψ)$. Si φ ne devient jamais vraie, ψ doit durer pour toujours." },
      { t: "φ finira par être vraie, et ψ l'est jusque-là.", pourquoi: "C'est $ψ U φ$ : l'opérateur $U$ exige que φ arrive, ce que $R$ n'exige pas." },
      { t: "φ et ψ sont vraies en même temps un jour.", pourquoi: "Cela se dit $F(φ ∧ ψ)$, et n'a rien à voir avec $R$." },
      { t: "ψ est vraie à l'instant suivant si φ l'est maintenant.", pourquoi: "C'est $φ → X ψ$ : $R$ ne regarde pas un seul instant." },
    ],
  },
  {
    id: "ltl13",
    niveau: 2,
    notions: ["dualite", "futur", "syntaxe"],
    type: "qcm",
    question: "Quelle formule est équivalente à $¬G(p → F q)$ ?",
    options: [
      { t: "$F(p ∧ G ¬q)$", juste: true, pourquoi: "On pousse la négation : la négation de G φ est F ¬φ, $¬(p → F q) ≡ p ∧ ¬F q$ et $¬F q ≡ G ¬q$. Il existe un instant où $p$ arrive et où $q$ ne vient plus jamais." },
      { t: "$G(p ∧ F ¬q)$", pourquoi: "La négation ne laisse pas un G : elle le transforme en F." },
      { t: "$F(¬p → G ¬q)$", pourquoi: "Négation mal faite : la négation d'une implication $p → φ$ est $p ∧ ¬φ$, pas une implication." },
      { t: "$G(p → G ¬q)$", pourquoi: "C'est une formule bien plus faible que la négation attendue, et d'une autre forme : il y manque le $F$ extérieur." },
    ],
  },
  {
    id: "c2-l01",
    niveau: 2,
    notions: [
      "strict-large",
      "futur"
    ],
    type: "trace",
    trace: {
      prefixe: [
        [
          "p"
        ]
      ],
      boucle: [
        []
      ]
    },
    formule: "F p",
    instant: 0
  },
  {
    id: "c2-l02",
    niveau: 2,
    notions: [
      "strict-large",
      "next"
    ],
    type: "trace",
    trace: {
      prefixe: [
        [
          "p"
        ]
      ],
      boucle: [
        []
      ]
    },
    formule: "X F p",
    instant: 0,
    consigne: "Même trace que l'exercice précédent : $p$ n'est vraie qu'à l'instant 0. Le futur **strict** de Prior est ici $X F p$ : est-il vrai à l'instant 0 ?"
  },
  {
    id: "ltl14",
    niveau: 3,
    notions: ["dualite", "release"],
    type: "valide-ltl",
    formule: "¬(p U q) ↔ (¬p R ¬q)",
  },
  {
    id: "ltl15",
    niveau: 3,
    notions: ["points-fixes", "until"],
    type: "valide-ltl",
    formule: "(p U q) ↔ (q ∨ (p ∧ X(p U q)))",
  },
  {
    id: "ltl16",
    niveau: 3,
    notions: ["points-fixes", "release"],
    type: "valide-ltl",
    formule: "(p R q) ↔ (q ∧ (p ∨ X(p R q)))",
  },
  {
    id: "ltl17",
    niveau: 3,
    notions: ["lois", "futur"],
    type: "valide-ltl",
    formule: "G(p ∨ q) → (G p ∨ G q)",
  },
  {
    id: "ltl18",
    niveau: 3,
    notions: ["lois", "futur"],
    type: "valide-ltl",
    formule: "F(p ∨ q) ↔ (F p ∨ F q)",
  },
  {
    id: "ltl19",
    niveau: 3,
    notions: ["recurrence", "lois"],
    type: "valide-ltl",
    formule: "G F p → F G p",
  },
  {
    id: "ltl20",
    niveau: 2,
    notions: ["recurrence", "semantique"],
    type: "instants",
    trace: traceMixte,
    formule: "G F p",
  },
  {
    id: "ltl21",
    niveau: 2,
    notions: ["surete"],
    type: "qcm",
    question: "Laquelle de ces propriétés est une propriété de sûreté ?",
    options: [
      { t: "$G ¬(c₁ ∧ c₂)$", juste: true, pourquoi: "Si deux processus sont un jour ensemble en section critique, le préfixe fini qui s'arrête à cet instant est fautif et aucune suite ne répare. C'est le prototype de la sûreté." },
      { t: "$G(r → F a)$", pourquoi: "Un préfixe où $r$ est sans réponse n'est jamais fautif : la réponse peut venir plus tard. C'est une vivacité." },
      { t: "$G F p$", pourquoi: "On ne peut pas réfuter « infiniment souvent » sur un préfixe fini, puisqu'une suite peut toujours ramener $p$ : vivacité." },
      { t: "$F p$", pourquoi: "On ne peut pas réfuter « un jour » sur un préfixe : vivacité (plus précisément garantie)." },
    ],
  },
  {
    id: "ltl22",
    niveau: 3,
    notions: ["vivacite", "surete", "until"],
    type: "qcm",
    question: "Comment se décompose $p U q$ en une sûreté et une vivacité ?",
    options: [
      { t: "$p W q$ (sûreté) et $F q$ (vivacité).", juste: true, pourquoi: "On a $p U q ≡ (p W q) ∧ F q$. $p W q$ se réfute sur un préfixe fini (on voit $p$ cesser sans que $q$ soit venue) ; $F q$ ne se réfute jamais sur un préfixe." },
      { t: "$G p$ (sûreté) et $F q$ (vivacité).", pourquoi: "$G p$ est trop fort : $p U q$ n'impose pas $p$ pour toujours, seulement jusqu'à $q$." },
      { t: "$p$ (sûreté) et $G F q$ (vivacité).", pourquoi: "$G F q$ exige $q$ infiniment souvent, alors que $p U q$ se contente d'un seul $q$." },
      { t: "$p U q$ est déjà de sûreté pure.", pourquoi: "Faux : sa promesse $F q$ ne se réfute jamais sur un préfixe fini." },
    ],
  },
  {
    id: "ltl23",
    niveau: 3,
    notions: ["equite", "recurrence"],
    type: "qcm",
    question: "Parmi ces formules, laquelle exprime l'équité **forte** pour une action activée $e$ et exécutée $a$ ?",
    options: [
      { t: "$G F e → G F a$", juste: true, pourquoi: "Si l'action est activée infiniment souvent, elle est exécutée infiniment souvent : c'est la définition de l'équité forte (compassion)." },
      { t: "$F G e → G F a$", pourquoi: "C'est l'équité **faible** (justice) : elle ne protège l'action que si elle est activée en permanence à partir d'un moment." },
      { t: "$G(e → X a)$", pourquoi: "Cette formule impose l'exécution immédiate à chaque activation ; c'est une propriété de sûreté bien plus forte que l'équité." },
      { t: "$F e → F a$", pourquoi: "Cette formule ne parle que de la première occurrence ; elle ne dit rien d'infinité." },
    ],
  },
  {
    id: "ltl24",
    niveau: 3,
    notions: ["equite", "vivacite", "satisfiabilite"],
    type: "valide-ltl",
    premisses: ["G e", "G F e → G F a"],
    formule: "G F a",
  },
  {
    id: "ltl25",
    niveau: 3,
    notions: ["satisfiabilite", "recurrence"],
    type: "valide-ltl",
    formule: "¬(G F p ∧ G F ¬p)",
  },
  {
    id: "c2-l03",
    niveau: 3,
    notions: [
      "strict-large"
    ],
    type: "vraifaux",
    affirmation: "En LTL, $G p → p$ est valide ; chez Prior (logique minimale Kt), $G p → p$ ne l'est pas.",
    juste: true,
    pourquoi: "En LTL, $G$ compte le présent. Chez Prior, $G$ parle de l'avenir strict : un instant peut être sans futur, ou $p$ y être fausse alors qu'elle est vraie après."
  },
  {
    id: "ltl26",
    niveau: 4,
    notions: ["satisfiabilite", "points-fixes"],
    type: "valide-ltl",
    formule: "(p ∧ G(p ↔ ¬X p)) → F ¬p",
  },
  {
    id: "ltl27",
    niveau: 2,
    notions: ["complexite", "satisfiabilite"],
    type: "vraifaux",
    affirmation: "Décider si une formule LTL est valide est un problème aussi difficile que décider si une formule LTL est satisfiable.",
    juste: true,
    pourquoi: "La validité de φ se ramène à la non-satisfiabilité de $¬φ$ : on décide la validité en demandant à un solveur de satisfiabilité si $¬φ$ est satisfiable, et on inverse la réponse. Les deux problèmes sont donc PSPACE-complets (Sistla et Clarke, 1985).",
  },
  {
    id: "ltl28",
    niveau: 3,
    notions: ["complexite"],
    type: "qcm",
    question: "Quelle est la complexité de la satisfiabilité d'une formule LTL, en fonction de la taille de la formule ?",
    options: [
      { t: "PSPACE-complète.", juste: true, pourquoi: "C'est le théorème de Sistla et Clarke (1985) : l'automate de Büchi est exponentiel, mais on le parcourt en espace polynomial, et le problème est PSPACE-difficile par codage de machines de Turing à espace polynomial." },
      { t: "NP-complète comme SAT.", pourquoi: "Seulement pour des fragments restreints (par exemple $F$ seul) ; pour toute la LTL, le problème est strictement plus dur sous l'hypothèse NP ≠ PSPACE." },
      { t: "Décidable en temps linéaire.", pourquoi: "Impossible : même la logique propositionnelle sans temps est NP-complète." },
      { t: "Indécidable.", pourquoi: "Faux : la LTL est décidable, par automates de Büchi ou par tableau." },
    ],
  },
  {
    id: "ltl29",
    niveau: 4,
    notions: ["expressivite"],
    type: "qcm",
    question: "Laquelle de ces propriétés ne s'exprime pas en LTL ?",
    options: [
      { t: "« $p$ est vraie à chaque instant pair. »", juste: true, pourquoi: "C'est le célèbre exemple de Wolper (1983) : la LTL équivaut à la logique du premier ordre de l'ordre, qui ne compte pas modulo 2. Un automate de Büchi à deux états l'exprime." },
      { t: "« $p$ est vraie infiniment souvent. »", pourquoi: "Elle s'écrit $G F p$." },
      { t: "« Un jour $p$, et ensuite toujours $q$. »", pourquoi: "Elle s'écrit $F(p ∧ X G q)$ ($q$ à partir de l'instant suivant) ou $F(p ∧ G q)$ ($q$ dès l'instant de $p$)." },
      { t: "« $p$ n'arrive jamais avant $q$. »", pourquoi: "Elle s'écrit $¬p W q$." },
    ],
  },
  {
    id: "ltl30",
    niveau: 3,
    notions: ["expressivite", "histoire"],
    type: "vraifaux",
    affirmation: "D'après le théorème de Kamp, la LTL du futur avec X et U a exactement la puissance d'expression de la logique du premier ordre de l'ordre sur les entiers.",
    juste: true,
    pourquoi: "Kamp (1968) l'a montré avec les opérateurs $U$ et $S$ (futur et passé) ; Gabbay, Pnueli, Shelah et Stavi (1980) ont établi que, sur les entiers, le futur suffit : la LTL avec $X$ et $U$ égale le premier ordre de l'ordre.",
  },
  {
    id: "ltl31",
    niveau: 4,
    notions: ["expressivite", "next"],
    type: "vraifaux",
    affirmation: "Une formule de la LTL sans l'opérateur X ne peut pas distinguer une trace de la même trace où un instant est répété (bégaiement).",
    juste: true,
    pourquoi: "Peled et Wilke (1997) : la LTL sans $X$ est exactement le fragment des propriétés invariantes par bégaiement. Seul $X$ « compte les pas », et c'est pourquoi on le bannit des spécifications de systèmes asynchrones.",
  },
  {
    id: "ltl32",
    niveau: 1,
    notions: ["traduction", "futur"],
    type: "formaliser",
    phrase: "Il pleuvra un jour (ou il pleut déjà).",
    dictionnaire: { p: "Il pleut." },
    attendue: "F p",
  },
  {
    id: "ltl33",
    niveau: 2,
    notions: ["traduction", "pieges", "syntaxe"],
    type: "formaliser",
    phrase: "Chaque requête finira par recevoir une réponse.",
    dictionnaire: { r: "Une requête est émise.", a: "Une réponse est donnée." },
    attendue: "G(r → F a)",
  },
  {
    id: "ltl34",
    niveau: 2,
    notions: ["traduction", "until"],
    type: "formaliser",
    phrase: "Le feu reste rouge jusqu'à ce que le bouton soit pressé, et le bouton finit par l'être.",
    dictionnaire: { r: "Le feu est rouge.", b: "Le bouton est pressé." },
    attendue: "r U b",
  },
  {
    id: "ltl35",
    niveau: 3,
    notions: ["traduction", "weak", "surete"],
    type: "formaliser",
    phrase: "La sortie ne s'ouvre jamais avant que l'alarme n'ait été désactivée (rien n'exige que l'alarme soit désactivée un jour).",
    dictionnaire: { s: "La sortie est ouverte.", d: "L'alarme est désactivée." },
    attendue: "¬s W d",
  },
  {
    id: "ltl36",
    niveau: 3,
    notions: ["traduction", "recurrence"],
    type: "formaliser",
    phrase: "Le serveur envoie des réponses infiniment souvent.",
    dictionnaire: { a: "Le serveur envoie une réponse." },
    attendue: "G F a",
  },
  {
    id: "ltl37",
    niveau: 4,
    notions: ["traduction", "recurrence", "pieges"],
    type: "formaliser",
    phrase: "La panne ne se produira qu'un nombre fini de fois.",
    dictionnaire: { f: "Une panne se produit." },
    attendue: "F G ¬f",
  },
  {
    id: "ltl38",
    niveau: 4,
    notions: ["traduction", "surete"],
    type: "formaliser",
    phrase: "Les deux processus ne sont jamais ensemble en section critique.",
    dictionnaire: { c: "Le processus 1 est en section critique.", d: "Le processus 2 est en section critique." },
    attendue: "G ¬(c ∧ d)",
  },
  {
    id: "ltl39",
    niveau: 4,
    notions: ["traduction", "next", "until"],
    type: "formaliser",
    phrase: "Dès qu'une alerte est déclenchée, la sirène sonne à partir de l'instant suivant, jusqu'à ce que l'alerte soit acquittée.",
    dictionnaire: { a: "Une alerte est déclenchée.", s: "La sirène sonne.", k: "L'alerte est acquittée." },
    attendue: "G(a → X(s U k))",
  },
  {
    id: "ltl40",
    niveau: 5,
    notions: ["traduction", "pieges"],
    type: "formaliser",
    phrase: "L'événement p se produit exactement une fois.",
    dictionnaire: { p: "L'événement p se produit." },
    attendue: "F p ∧ G(p → X G ¬p)",
  },
  {
    id: "ltl41",
    niveau: 5,
    notions: ["lois", "until", "pieges"],
    type: "valide-ltl",
    formule: "((p U q) U q) ↔ (p U q)",
  },
  {
    id: "ltl42",
    niveau: 3,
    notions: ["pieges", "traduction"],
    type: "vraifaux",
    affirmation: "Sur une trace où la proposition r n'est jamais vraie, la formule $G(r → F a)$ est vraie.",
    juste: true,
    pourquoi: "À chaque instant, $r$ est fausse, donc l'implication $r → F a$ est vraie : c'est la vacuité. D'où l'usage de doubler une propriété de réponse par une propriété d'existence pour garantir que le scénario se produit.",
  },
  {
    id: "ltl44",
    niveau: 2,
    notions: ["until", "futur"],
    type: "valide-ltl",
    formule: "(p U q) → F q",
  },
  {
    id: "ltl45",
    niveau: 3,
    notions: ["lois", "recurrence"],
    type: "valide-ltl",
    formule: "(F G p ∧ F G q) → F G (p ∧ q)",
  },
  {
    id: "ltl46",
    niveau: 3,
    notions: ["lois", "recurrence"],
    type: "valide-ltl",
    formule: "(G F p ∧ G F q) → G F (p ∧ q)",
  },
  {
    id: "ltl47",
    niveau: 4,
    notions: ["dualite", "weak", "surete"],
    type: "valide-ltl",
    formule: "(¬p W q) ↔ ¬(¬q U (p ∧ ¬q))",
  },
  {
    id: "ltl48",
    niveau: 2,
    notions: ["release", "semantique"],
    type: "trace",
    trace: traceAttente,
    formule: "q R p",
    instant: 0,
  },
  {
    id: "ltl43",
    niveau: 4,
    notions: ["semantique", "satisfiabilite", "lois"],
    type: "valide-ltl",
    premisses: ["G(p → q)"],
    formule: "G(F p → F q)",
  },
  {
    id: "ltl90",
    niveau: 1,
    notions: ["dessins"],
    type: "vraifaux",
    affirmation: "Pour que $G p$ soit vraie en un état, il suffit que $p$ soit vraie à l'état suivant.",
    juste: false,
    pourquoi: "$G p$ demande $p$ à l'état courant **et** à tous les suivants ; l'état suivant seul, c'est $X p$.",
  },
  {
    id: "ltl91",
    niveau: 2,
    notions: ["dessins"],
    type: "qcm",
    question: "Quelle ligne d'états dessine $p U q$ ?",
    options: [
      { t: "$p$ aux premiers états, puis un état où $q$ tient, $p$ étant vraie jusque-là.", juste: true, pourquoi: "C'est le schéma de l'attente : $q$ finit par arriver et $p$ tient d'ici là." },
      { t: "$p$ dans tous les états, $q$ nulle part.", pourquoi: "Ce serait $p W q$ (jusqu'à faible), mais pas $p U q$ : l'opérateur fort exige que $q$ arrive." },
      { t: "$q$ à l'état suivant seulement.", pourquoi: "C'est $X q$." },
      { t: "Un état quelconque où $p$ tient.", pourquoi: "C'est $F p$." },
    ],
  },
  {
    id: "ltl92",
    niveau: 2,
    notions: ["satisfaction-systeme"],
    type: "qcm",
    question: "Que veut dire M ⊨ ∀φ dans un cours de LTL où ∀ est le quantificateur de chemins ?",
    options: [
      { t: "Tous les chemins d'exécution issus de l'état initial satisfont φ.", juste: true, pourquoi: "C'est la lecture universelle : la même chose que M ⊨ φ en LTL, ou M ⊨ Aφ." },
      { t: "Il existe un chemin d'exécution qui satisfait φ.", pourquoi: "C'est la variante existentielle M ⊨ Eφ." },
      { t: "φ est vraie dans tous les individus d'un domaine.", pourquoi: "Ce serait le ∀ du premier ordre, à ne pas confondre avec le ∀ des chemins." },
      { t: "φ est valide.", pourquoi: "Valide veut dire vraie dans tout système, non dans un système donné." },
    ],
  },
  {
    id: "ltl93",
    niveau: 3,
    notions: ["satisfaction-systeme"],
    type: "vraifaux",
    affirmation: "*Eφ* est la négation de *Aφ*.",
    juste: false,
    pourquoi: "La négation de *Aφ* est *E¬φ* : quelque chemin ne satisfait pas φ. *Eφ* dit qu'un chemin satisfait φ.",
  },
];

brut.exercices = [...exercices].sort((a, b) => a.niveau - b.niveau).map((e) => ({ ...e, l: "ltl" as const }));

export const ltl: Chapitre = { ...brut, l: "ltl" };
