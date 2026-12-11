import type { Chapitre } from "../types";

export const consequence: Chapitre = {
  id: "consequence",
  titre: "Conséquence et équivalence",
  resume: "Quand une conclusion découle des prémisses, quand deux formules disent la même chose : ⊨ et ≡.",
  notions: [
    { id: "consequence-def", nom: "Conséquence sémantique Γ ⊨ φ" },
    { id: "contre-exemple", nom: "Contre-exemple et ligne critique" },
    { id: "validite-table", nom: "Valider un argument par la table ou par la méthode abrégée" },
    { id: "deduction-semantique", nom: "Lien avec l'implication : Γ, φ ⊨ ψ ssi Γ ⊨ φ → ψ" },
    { id: "equivalence", nom: "Équivalence logique φ ≡ ψ" },
    { id: "equiv-bicond", nom: "≡ (métalangage) contre ↔ (langage-objet)" },
    { id: "proprietes", nom: "Réflexivité, monotonie, coupure" },
    { id: "explosion", nom: "Ensemble insatisfiable : il entraîne tout" },
    { id: "remplacement", nom: "Remplacement des équivalents" },
    { id: "chaines", nom: "Chaînes d'équivalences" },
    { id: "coherence", nom: "Ensembles cohérents et conséquences d'un ensemble" },
    { id: "preuve-semantique", nom: "Contraposition et preuve par cas pour ⊨" },
    { id: "substitution-conseq", nom: "Stabilité de ⊨ par substitution" },
    { id: "decision", nom: "Décider Γ ⊨ φ : finitude et coût" },
    { id: "cinq-signes", nom: "Cinq signes proches : →, ⊃, ⇒, ⊨, ⊢ (et ⇔)" },
    { id: "emplois-sat", nom: "Les emplois de ⊨ : v ⊨ φ, Γ ⊨ φ, ⊨ φ" },
  ],
  sections: [
    {
      id: "definition",
      titre: "La conséquence sémantique",
      blocs: [
        {
          b: "p",
          t: "Le chapitre sur le raisonnement a défini la validité d'un argument : impossible d'avoir des prémisses vraies et une conclusion fausse. Maintenant qu'on dispose de valuations, cette définition devient **calculable**. « Impossible » veut dire : « sous aucune valuation ».",
        },
        {
          b: "def",
          titre: "conséquence sémantique",
          t: [
            "Soit $Γ$ un ensemble de formules (les prémisses) et $φ$ une formule. On dit que $φ$ est une **conséquence (sémantique)** de $Γ$, et on écrit **$Γ ⊨ φ$**, quand **toute** valuation qui rend vraies toutes les formules de $Γ$ rend aussi $φ$ vraie.",
            "On écrit $Γ ⊭ φ$ quand ce n'est pas le cas. Pour un petit nombre de prémisses, on écrit $ψ₁, ψ₂ ⊨ φ$ en listant les prémisses.",
          ],
        },
        {
          b: "p",
          t: "Un argument est donc **valide** exactement quand sa conclusion est conséquence de ses prémisses. Si $Γ$ est vide, $⊨ φ$ veut dire que $φ$ est vraie sous toutes les valuations : on retrouve la tautologie. La tautologie est le cas particulier de la conséquence sans prémisse.",
        },
        {
          b: "def",
          titre: "contre-exemple",
          t: "Un **contre-exemple** à $Γ ⊨ φ$ est une valuation qui rend **toutes** les formules de $Γ$ vraies et $φ$ fausse. Il y a conséquence si et seulement s'il n'existe aucun contre-exemple.",
        },
        {
          b: "p",
          t: "Dans une table de vérité, on cherche donc les lignes où toutes les prémisses sont vraies : les **lignes critiques**. Si la conclusion est vraie sur chacune, l'argument est valide. Si elle est fausse sur une d'entre elles, cette ligne est un contre-exemple.",
        },
        {
          b: "table",
          f: ["p → q", "q → r", "p → r"],
          colonnes: "finales",
          legende: "Le syllogisme hypothétique. Repère les lignes où les deux premières colonnes sont vraies : la troisième l'est aussi.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "L'affirmation du conséquent. La ligne critique $p$ faux, $q$ vrai rend les deux prémisses vraies et la conclusion fausse : l'argument n'est pas valide.",
        },
        {
          b: "table",
          f: ["p → q", "q", "p"],
          colonnes: "finales",
          legende: "Cherche la ligne où les deux premières colonnes sont vraies et la troisième fausse.",
        },
        {
          b: "h",
          t: "La méthode abrégée pour un argument",
        },
        {
          b: "p",
          t: "Comme pour une tautologie, on peut éviter la table : on **suppose** les prémisses vraies et la conclusion fausse, puis on propage. Une contradiction montre qu'il n'existe aucun contre-exemple : l'argument est valide. Une valuation qui résiste est un contre-exemple, qu'on lit directement.",
        },
        {
          b: "ex",
          titre: "le syllogisme disjonctif",
          t: [
            "Teste $p ∨ q, ¬p ⊨ q$. Supposons $p ∨ q$ vrai, $¬p$ vrai et $q$ faux.",
            "$¬p$ vrai : $p$ faux. $q$ faux. Alors $p ∨ q$ est faux, ce qui contredit l'hypothèse. Aucun contre-exemple : l'argument est valide.",
          ],
        },
        {
          b: "ex",
          titre: "un argument invalide",
          t: [
            "Teste $p ∨ q, p ⊨ ¬q$. Supposons $p ∨ q$ vrai, $p$ vrai et $¬q$ faux, donc $q$ vrai.",
            "Aucune contradiction : $p$ et $q$ vrais est un contre-exemple. Avec le ou inclusif, savoir que $p$ est vrai n'interdit pas que $q$ le soit aussi.",
          ],
        },
        {
          b: "rem",
          t: "**Décider** $Γ ⊨ φ$ est toujours possible : seules comptent les valeurs des $n$ lettres qui figurent dans $Γ$ et dans $φ$, donc au plus 2ⁿ valuations à examiner (une table suffit). Le coût croît exponentiellement avec $n$, et l'on ne sait pas faire mieux dans le pire cas : le problème de la conséquence est coNP-complet (Cook, 1971 ; voir le chapitre « Résolution et SAT »). Quand $Γ$ est infini, la définition ne change pas ; le théorème de compacité (chapitre « La compacité ») dit alors qu'il suffit qu'une partie **finie** de $Γ$ entraîne $φ$.",
        },
        {
          b: "piege",
          titre: "⊨ n'est pas un connecteur, et ⊭ n'est pas ⊨ avec une négation",
          t: [
            "$⊨$ est un signe du **métalangage** : il parle des formules, il n'en construit pas. « $p ⊨ q$ » n'est pas une formule ; elle n'a pas de table.",
            "$Γ ⊭ φ$ signifie « il existe un contre-exemple » ; ce n'est **pas** $Γ ⊨ ¬φ$. Par exemple $p ∨ q ⊭ p$ et $p ∨ q ⊭ ¬p$ : de $p ∨ q$ on ne peut tirer ni $p$ ni sa négation.",
          ],
        },
        {
          b: "def",
          titre: "⇒ et ⇔ : le « implique » et le « si et seulement si » du métalangage",
          t: [
            "Dans ce chapitre, on écrit ⇒ et ⇔ entre deux énoncés **du métalangage**, c'est-à-dire entre deux phrases que *nous* disons à propos des formules. « A ⇒ B » se lit « si A, alors B » ou « A entraîne B » ; « A ⇔ B » se lit « A si et seulement si B », en abrégé « A ssi B ». Ce sont des abréviations de la langue, comme dans un cours de mathématiques : « n est pair ⇒ n² est pair ».",
            "Ils ne se placent jamais **dans** une formule : « p ⇒ q » n'est pas une formule du langage, elle n'a pas de table de vérité. À l'intérieur d'une formule, les deux connecteurs correspondants sont $→$ et $↔$. Certains auteurs emploient ⇒ et ⇔ pour ces connecteurs, ou ⟹ et ⟺ (flèches longues) pour le métalangage : le contexte tranche."
          ]
        },
        {
          b: "cartes",
          items: [
            {
              titre: "$v ⊨ φ$ : une valuation",
              t: "La valuation $v$ rend $φ$ vraie : $v$ est un modèle de $φ$ (chapitre « Tables de vérité et valuations »). À gauche du signe, **une seule** valuation ; le fait peut être vrai pour $v$ et faux pour une autre."
            },
            {
              titre: "$Γ ⊨ φ$ : des prémisses",
              t: "Toute valuation qui rend vraies toutes les formules de $Γ$ rend $φ$ vraie : c'est la conséquence, objet de ce chapitre. À gauche du signe, un **ensemble de formules** ; la condition porte sur toutes les valuations."
            },
            {
              titre: "$⊨ φ$ : rien à gauche",
              t: "Le cas où $Γ$ est vide : $φ$ est vraie sous toute valuation, c'est une tautologie."
            },
            {
              titre: "M ⊨ φ : une structure (premier ordre)",
              t: "En logique des prédicats, la même écriture se lit « la structure M rend φ vraie » : une structure joue le rôle de la valuation. Voir le chapitre « Structures et vérité » de la logique des prédicats."
            }
          ]
        },
        {
          b: "p",
          t: "C'est donc le même signe à chaque fois, avec le même sens (« rend vraie », « entraîne la vérité de ») ; seul change ce qu'on met à sa gauche : une valuation, un ensemble de formules, rien, une structure."
        },
        {
          b: "retenir",
          t: [
            "$Γ ⊨ φ$ : toute valuation qui satisfait $Γ$ satisfait $φ$.",
            "Valide ⇔ aucune ligne critique à conclusion fausse ⇔ aucun contre-exemple.",
            "Pour réfuter, un seul contre-exemple suffit ; pour prouver, il faut toutes les valuations (ou la méthode abrégée).",
          ],
        },
      ],
    },
    {
      id: "implication",
      titre: "Conséquence et implication",
      blocs: [
        {
          b: "p",
          t: "Il y a un lien étroit entre la conséquence (un fait sur toutes les valuations, énoncé en métalangage) et l'implication $→$ (un connecteur, dont la valeur dépend de la valuation). Il se dit en un théorème, que l'on appelle le **théorème de la déduction sémantique**.",
        },
        {
          b: "thm",
          nom: "déduction sémantique",
          t: "$Γ, φ ⊨ ψ$ si et seulement si $Γ ⊨ φ → ψ$. En particulier, $φ ⊨ ψ$ si et seulement si $⊨ φ → ψ$ : l'implication est une tautologie.",
          preuve: [
            "Supposons $Γ, φ ⊨ ψ$, et soit $v$ une valuation qui satisfait $Γ$. Si $v$ rend $φ$ fausse, $φ → ψ$ est vraie. Si $v$ rend $φ$ vraie, $v$ satisfait $Γ$ et $φ$, donc $ψ$ : $φ → ψ$ est encore vraie. Donc $Γ ⊨ φ → ψ$.",
            "Réciproquement, supposons $Γ ⊨ φ → ψ$ et soit $v$ qui satisfait $Γ$ et $φ$. Alors $v$ rend $φ → ψ$ vraie et $φ$ vraie, donc $ψ$ vraie. Donc $Γ, φ ⊨ ψ$.",
          ],
        },
        {
          b: "p",
          t: "En répétant le théorème, on déplace les prémisses une à une de la gauche de $⊨$ vers l'intérieur d'une formule : $φ₁, φ₂ ⊨ ψ$ si et seulement si $φ₁ ⊨ φ₂ → ψ$, si et seulement si $⊨ φ₁ → (φ₂ → ψ)$, si et seulement si $⊨ (φ₁ ∧ φ₂) → ψ$ (par l'exportation). Tester un argument à plusieurs prémisses revient donc à tester **une** tautologie.",
        },
        {
          b: "ex",
          t: [
            "Le modus ponens $p → q, p ⊨ q$ correspond à la tautologie $((p → q) ∧ p) → q$.",
            "L'affirmation du conséquent $p → q, q ⊨ p$ correspond à $((p → q) ∧ q) → p$, qui n'est pas une tautologie : elle est fausse pour $p$ faux, $q$ vrai.",
          ],
        },
        {
          b: "thm",
          nom: "conséquence et réfutation",
          t: "$Γ ⊨ φ$ si et seulement si l'ensemble $Γ ∪ {¬φ}$ est insatisfiable. En particulier, $⊨ φ$ si et seulement si $¬φ$ est insatisfiable.",
          preuve: "Un contre-exemple à $Γ ⊨ φ$ est une valuation qui satisfait $Γ$ et rend $φ$ fausse, c'est-à-dire $¬φ$ vraie : c'est exactement un modèle de $Γ ∪ {¬φ}$. Il n'y en a pas si et seulement s'il y a conséquence.",
        },
        {
          b: "piege",
          titre: "→ vrai ici et maintenant, ou ⊨ partout",
          t: [
            "Une valuation peut rendre $p → q$ vraie sans que $p ⊨ q$ : il suffit que $p$ soit faux. La conséquence demande que $p → q$ soit vraie sous **toutes** les valuations, ou, ce qui revient au même, qu'aucune valuation ne rende $p$ vrai et $q$ faux.",
            "Si $p → q$ est seulement contingente (vraie sous certaines valuations, fausse sous d'autres), alors $p ⊭ q$ : une valuation qui la falsifie est un contre-exemple. Pour avoir une conséquence, il faut une **tautologie**, pas une vérité du moment.",
          ],
        },
        {
          b: "h",
          t: "Cinq signes qu'on prend pour « implique »"
        },
        {
          b: "p",
          t: "Cinq signes ressemblent à une implication. Un seul est un connecteur du langage ; deux sont des écritures du métalangage qui parlent de vérité ou de démonstration ; un est un vieux nom du connecteur ; un dernier relie deux énoncés quelconques."
        },
        {
          b: "cartes",
          items: [
            {
              titre: "$→$ : le connecteur",
              t: "Un signe du **langage-objet**. $p → q$ est une formule, vraie ou fausse selon la valuation ; elle peut être niée ou mise dans une autre formule : $¬(p → q)$."
            },
            {
              titre: "⊃ : l'ancienne écriture de $→$",
              t: "Chez Peano, Russell, Whitehead, Quine, ⊃ note **le même connecteur**. En théorie des ensembles, c'est au contraire l'inclusion renversée (voir le chapitre « Les connecteurs, un par un »)."
            },
            {
              titre: "⇒ : le « implique » du métalangage",
              t: "Relie deux énoncés sur les formules : « si $φ$ est une tautologie, alors $φ ∨ ψ$ en est une » s'écrit avec ⇒. Ce n'est pas une formule, elle n'a pas de table. On l'emploie aussi en mathématiques pour tout « si… alors » de la langue."
            },
            {
              titre: "$⊨$ : la conséquence sémantique",
              t: "$Γ ⊨ φ$ : sous **toute** valuation qui satisfait $Γ$, $φ$ est vraie. Parle de **vérité**, indépendamment de tout système de preuve."
            },
            {
              titre: "⊢ : la dérivabilité",
              t: "$Γ ⊢ φ$ : il existe une **démonstration** de $φ$ à partir de $Γ$ dans un système de règles donné. Parle de **preuves**, pas de valuations. Dans la logique propositionnelle classique, la correction et la complétude font coïncider ⊨ et ⊢ (chapitre « La correction » de la métathéorie), mais ce sont deux définitions."
            }
          ]
        },
        {
          b: "ex",
          titre: "pourquoi ⊨ et ⊢ ne sont pas synonymes",
          t: "Prends un système de preuve dont la seule règle est le modus ponens et qui n'a **aucun axiome**. Alors $⊨ p → p$ est vrai (c'est une tautologie), mais $⊢ p → p$ est faux : on ne peut rien démontrer sans prémisse ni axiome. Le même énoncé est donc vrai pour ⊨ et faux pour ⊢ : la dérivabilité dépend du système choisi, la conséquence sémantique non."
        },
        {
          b: "rem",
          t: "L'erreur de lecture la plus fréquente consiste à traiter « → » comme un « donc » ou comme un ⊨ : l'encadré précédent montre pourquoi $p → q$ peut être vraie sans que $p ⊨ q$. Les chapitres sur les systèmes de preuve et la métathéorie reprennent la comparaison entre ⊢ et ⊨, y compris le sens de ⊢ pour un séquent."
        },
        {
          b: "retenir",
          t: [
            "$Γ, φ ⊨ ψ$ ⇔ $Γ ⊨ φ → ψ$ ; $φ ⊨ ψ$ ⇔ $⊨ φ → ψ$.",
            "$Γ ⊨ φ$ ⇔ $Γ ∪ {¬φ}$ insatisfiable.",
            "Un argument à $n$ prémisses est valide si et seulement si l'implication « conjonction des prémisses $→$ conclusion » est une tautologie.",
          ],
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Les propriétés de ⊨",
      blocs: [
        {
          b: "p",
          t: "La relation $⊨$ n'est pas arbitraire : elle obéit à des lois structurelles qui caractérisent les logiques classiques. Tu les retrouveras sous forme de règles dans le calcul des séquents.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réflexivité", t: "Si $φ$ appartient à $Γ$, alors $Γ ⊨ φ$. En particulier $φ ⊨ φ$." },
            { titre: "Monotonie", t: "Si $Γ ⊨ φ$ et $Γ$ ⊆ $Δ$, alors $Δ ⊨ φ$. Ajouter des prémisses ne détruit jamais une conséquence." },
            { titre: "Coupure (transitivité)", t: "Si $Γ ⊨ φ$ et $Γ, φ ⊨ ψ$, alors $Γ ⊨ ψ$. On peut utiliser un lemme déjà établi. Cas simple : $φ ⊨ ψ$ et $ψ ⊨ χ$ donnent $φ ⊨ χ$." },
            { titre: "Clôture par conjonction", t: "$Γ ⊨ φ ∧ ψ$ si et seulement si $Γ ⊨ φ$ et $Γ ⊨ ψ$." },
          ],
        },
        {
          b: "thm",
          nom: "monotonie",
          t: "Si $Γ ⊨ φ$ et $Γ$ ⊆ $Δ$, alors $Δ ⊨ φ$.",
          preuve: "Une valuation qui satisfait $Δ$ satisfait tous les éléments de $Γ$, donc $φ$ par hypothèse.",
        },
        {
          b: "rem",
          t: "La monotonie est la signature de la déduction **classique** : les conclusions déjà tirées restent valables quand on accumule des informations. Le raisonnement du quotidien est souvent **non monotone** : « Tweety est un oiseau, donc il vole » peut être retiré quand on apprend que Tweety est un manchot. Les logiques non monotones modélisent cela ; la logique classique, non.",
        },
        {
          b: "thm",
          nom: "coupure",
          t: "Si $Γ ⊨ φ$ et $Γ, φ ⊨ ψ$, alors $Γ ⊨ ψ$.",
          preuve: "Soit $v$ qui satisfait $Γ$. Comme $Γ ⊨ φ$, $v$ rend $φ$ vraie. Donc $v$ satisfait $Γ$ et $φ$, donc $ψ$.",
        },
        {
          b: "piege",
          titre: "une disjonction conséquence ne donne pas un membre conséquence",
          t: [
            "$Γ ⊨ φ ∨ ψ$ n'entraîne **pas** $Γ ⊨ φ$ ou $Γ ⊨ ψ$. Contre-exemple : $Γ$ vide, $φ$ est $p$ et $ψ$ est $¬p$ ; $p ∨ ¬p$ est une tautologie, mais ni $p$ ni $¬p$ n'en est une.",
            "En revanche, pour la conjonction, la clôture est complète : une conjonction découle de $Γ$ si et seulement si chacun de ses membres en découle.",
          ],
        },
        {
          b: "h",
          t: "Deux principes de preuve : contraposition et cas",
        },
        {
          b: "thm",
          nom: "contraposition de la conséquence",
          t: "$Γ, φ ⊨ ψ$ si et seulement si $Γ, ¬ψ ⊨ ¬φ$.",
          preuve: "Un contre-exemple au premier énoncé est une valuation qui satisfait $Γ$ et $φ$ et falsifie $ψ$, c'est-à-dire qui satisfait $Γ$, $φ$ et $¬ψ$. Un contre-exemple au second est une valuation qui satisfait $Γ$ et $¬ψ$ et falsifie $¬φ$, c'est-à-dire qui satisfait $Γ$, $¬ψ$ et $φ$. Ce sont les mêmes valuations : l'un des énoncés a un contre-exemple si et seulement si l'autre en a un.",
        },
        {
          b: "thm",
          nom: "preuve par cas",
          t: "Si $Γ, φ ⊨ χ$ et $Γ, ψ ⊨ χ$, alors $Γ, φ ∨ ψ ⊨ χ$.",
          preuve: "Soit $v$ une valuation qui satisfait $Γ$ et $φ ∨ ψ$. L'une au moins des formules $φ$, $ψ$ est vraie sous $v$. Si c'est $φ$, $v$ satisfait $Γ$ et $φ$, donc $χ$ ; si c'est $ψ$, elle satisfait $Γ$ et $ψ$, donc $χ$. Dans les deux cas, $χ$ est vraie sous $v$.",
        },
        {
          b: "p",
          t: "La première propriété justifie la contraposée (le modus tollens en est un cas, voir le chapitre suivant) ; la seconde justifie le raisonnement par cas des mathématiciens : « si $n$ est pair, …, si $n$ est impair, …, donc dans tous les cas… ».",
        },
        {
          b: "h",
          t: "Stabilité par substitution",
        },
        {
          b: "thm",
          nom: "substitution dans une conséquence",
          t: "Si $Γ ⊨ φ$, alors, en remplaçant dans toutes les formules de $Γ$ et dans $φ$ chaque lettre choisie par une même formule (la même partout), on obtient encore une conséquence.",
          preuve: "C'est l'argument du théorème de substitution pour les tautologies. Soit $v$ une valuation qui satisfait les formules transformées de $Γ$. Soit $v'$ la valuation qui donne à chaque lettre remplacée la valeur que la formule qui la remplace a sous $v$. Par récurrence sur la structure, toute formule a sous $v'$ la valeur que sa version transformée a sous $v$. Donc $v'$ satisfait $Γ$, donc $φ$, et la version transformée de $φ$ est vraie sous $v$.",
        },
        {
          b: "ex",
          t: "De $p → q, p ⊨ q$, en remplaçant $p$ par $r ∧ s$ et $q$ par $t$, on tire $(r ∧ s) → t, r ∧ s ⊨ t$. Tous les modus ponens sont ainsi valides d'un seul coup : c'est ce qui autorise à parler de la **forme** d'un argument.",
        },
        {
          b: "piege",
          titre: "la substitution transmet la validité, pas l'invalidité",
          t: "On a $p ∨ q ⊭ p$, mais en remplaçant $q$ par $p$ on obtient $p ∨ p ⊨ p$, qui est valide. Un schéma invalide peut donc avoir des instances valides : pour montrer qu'un **argument** est invalide, il faut un contre-exemple à cet argument précis (ou à un schéma dont il est une instance par une substitution qui n'identifie pas de lettres distinctes).",
        },
        {
          b: "h",
          t: "Ce qui découle de rien, et ce qui découle de tout",
        },
        {
          b: "thm",
          nom: "explosion",
          t: "Si $Γ$ est insatisfiable, alors $Γ ⊨ φ$ pour **toute** formule $φ$. Si $φ$ est une tautologie, alors $Γ ⊨ φ$ pour **tout** ensemble $Γ$.",
          preuve: "Pour le premier point, il n'existe aucune valuation qui satisfasse $Γ$, donc la condition « toute valuation qui satisfait $Γ$ satisfait $φ$ » est satisfaite à vide. Pour le second, $φ$ est vraie sous toutes les valuations, en particulier sous celles qui satisfont $Γ$.",
        },
        {
          b: "p",
          t: "La première propriété est le principe d'**explosion** (*ex falso quodlibet*, « du faux, n'importe quoi »). Elle ne dit pas qu'un raisonnement à prémisses contradictoires soit convaincant, mais qu'il est valide, au sens strict de la définition : il n'a aucun contre-exemple, faute de situation où les prémisses seraient vraies.",
        },
        {
          b: "ex",
          t: [
            "$p, ¬p ⊨ q$ : valide, bien que $q$ n'ait aucun rapport avec $p$.",
            "$p ∧ ¬p ⊨ r$ : valide aussi.",
            "$p ⊨ q ∨ ¬q$ : valide, car la conclusion est une tautologie (on ne se sert même pas de la prémisse).",
          ],
        },
        {
          b: "piege",
          titre: "valide n'est pas convaincant",
          t: "Un argument valide à prémisses insatisfiables n'est jamais **correct** (au sens du premier chapitre : valide à prémisses vraies), puisque ses prémisses ne peuvent pas être toutes vraies. La validité est une condition nécessaire pour qu'un argument convainque, pas une condition suffisante.",
        },
        {
          b: "rem",
          t: "Tout ce chapitre est **sémantique** : $⊨$ parle de valuations. Les chapitres sur les systèmes de preuve introduiront une notion **syntaxique**, $⊢$ (« est démontrable »), définie par des règles ; la métathéorie montrera qu'en logique propositionnelle les deux coïncident (correction et complétude).",
        },
      ],
    },
    {
      id: "equivalence",
      titre: "L'équivalence logique",
      blocs: [
        {
          b: "def",
          titre: "équivalence logique",
          t: "Deux formules $φ$ et $ψ$ sont **logiquement équivalentes**, ce qu'on note **$φ ≡ ψ$**, quand elles ont la même valeur de vérité sous **toute** valuation. Autrement dit : mêmes colonnes finales, mêmes modèles.",
        },
        {
          b: "thm",
          nom: "quatre façons de dire la même chose",
          t: "Les quatre énoncés suivants sont équivalents : (1) $φ ≡ ψ$ ; (2) $φ ⊨ ψ$ et $ψ ⊨ φ$ ; (3) $⊨ φ ↔ ψ$ ; (4) $φ$ et $ψ$ ont exactement les mêmes modèles.",
          preuve: "(1) et (4) sont la définition. (1) ⇒ (2) : si les valeurs sont toujours égales, toute valuation qui rend $φ$ vraie rend $ψ$ vraie, et inversement. (2) ⇒ (3) : sous une valuation, soit $φ$ et $ψ$ sont toutes deux vraies, soit toutes deux fausses (sinon l'une des conséquences serait en défaut), donc $φ ↔ ψ$ est vraie. (3) ⇒ (1) : $φ ↔ ψ$ vraie sous $v$ signifie que $φ$ et $ψ$ ont la même valeur sous $v$.",
        },
        {
          b: "table",
          f: ["p → q", "¬p ∨ q", "¬q → ¬p", "q → p"],
          colonnes: "finales",
          legende: "Les trois premières colonnes sont identiques : ces formules sont équivalentes. La quatrième est la réciproque : elle diffère.",
        },
        {
          b: "h",
          t: "$≡$ contre $↔$",
        },
        {
          b: "cartes",
          items: [
            { titre: "$↔$ (biconditionnel)", t: "Un **connecteur** du langage-objet. $p ↔ q$ est une formule : elle a une table, tantôt vraie, tantôt fausse selon la valuation." },
            { titre: "$≡$ (équivalence logique)", t: "Une **relation** entre deux formules, énoncée en **métalangage**. « $p ≡ q$ » n'est pas une formule : c'est une phrase **vraie** ou **fausse** (ici fausse), indépendamment de toute valuation." },
            { titre: "Le lien", t: "$φ ≡ ψ$ si et seulement si $φ ↔ ψ$ est **une tautologie**." },
          ],
        },
        {
          b: "ex",
          t: [
            "$p ↔ q$ est contingente : vraie si $p$ et $q$ ont la même valeur, fausse sinon. Pourtant « $p ↔ q$ » est vraie sous certaines valuations **sans** que $p ≡ q$.",
            "$(p → q) ↔ (¬p ∨ q)$ est une tautologie, donc $p → q ≡ ¬p ∨ q$.",
          ],
        },
        {
          b: "piege",
          titre: "égalité de valeur ici et maintenant, ou partout",
          t: [
            "Dire que $φ$ et $ψ$ ont la même valeur **sous la valuation actuelle** ne les rend pas équivalentes : $p$ et $q$ valent tous deux V sous $p$ vrai, $q$ vrai, et pourtant $p$ n'est pas équivalente à $q$. L'équivalence demande l'égalité sous **toutes** les valuations.",
            "Cette confusion se commet aussi avec $⊨$ et $→$, et avec = (on lit parfois « égal » pour « équivalent » : à éviter).",
          ],
        },
        {
          b: "thm",
          nom: "≡ est une relation d'équivalence",
          t: "La relation $≡$ est réflexive ($φ ≡ φ$), symétrique (si $φ ≡ ψ$ alors $ψ ≡ φ$) et transitive (si $φ ≡ ψ$ et $ψ ≡ χ$ alors $φ ≡ χ$).",
          preuve: "Sous une valuation $v$, $φ$ et $ψ$ ont même valeur, $ψ$ et $χ$ aussi, donc $φ$ et $χ$ aussi : c'est la transitivité de l'égalité des valeurs de vérité. Les autres propriétés sont immédiates.",
        },
        {
          b: "rem",
          t: "Deux formules équivalentes n'ont pas forcément les mêmes variables : $p ≡ p ∧ (q ∨ ¬q)$. Et il n'y a, à équivalence près, que **2 puissance 2ⁿ formules** sur $n$ variables : chaque formule définit une fonction qui associe V ou F à chacune des 2ⁿ valuations, et deux formules sont équivalentes si et seulement si elles définissent la même. Sur deux variables, c'est 2⁴, soit 16 formules à équivalence près : ce sont les seize connecteurs binaires du chapitre « Fonctions de vérité ».",
        },
        {
          b: "retenir",
          t: [
            "$φ ≡ ψ$ ⇔ $φ ⊨ ψ$ et $ψ ⊨ φ$ ⇔ $⊨ φ ↔ ψ$ ⇔ mêmes modèles.",
            "$≡$ est du métalangage ; $↔$ est un connecteur ; ils sont reliés par la tautologie.",
            "$≡$ est réflexive, symétrique, transitive.",
          ],
        },
      ],
    },
    {
      id: "remplacement",
      titre: "Remplacer, enchaîner, démontrer sans table",
      blocs: [
        {
          b: "thm",
          nom: "remplacement des équivalents",
          t: "Si $ψ ≡ ψ'$, alors remplacer une occurrence de $ψ$ par $ψ'$ à l'intérieur d'une formule $φ$ donne une formule équivalente à $φ$.",
          preuve: "Par récurrence sur la structure de $φ$. Si $φ$ est $ψ$ elle-même, c'est l'hypothèse. Sinon, $φ$ est construite à partir de sous-formules par un connecteur dont la valeur ne dépend que des valeurs de ces sous-formules. Celle qui contient l'occurrence a même valeur avant et après (par hypothèse de récurrence), donc $φ$ aussi, sous toute valuation.",
        },
        {
          b: "p",
          t: "C'est ce théorème qui autorise à travailler comme en algèbre : on peut réécrire un morceau d'une formule **là où il se trouve**, sans toucher au reste. Il ne faut pas le confondre avec la substitution uniforme du chapitre précédent, qui remplace une **variable** partout par une formule.",
        },
        {
          b: "piege",
          titre: "remplacer une formule vraie par une autre vraie ne suffit pas",
          t: "Dans la formule $r ∧ (p → q)$, on ne peut pas remplacer $p → q$ par $q → p$ « parce que ça revient au même » : ces deux formules ne sont pas équivalentes. De même, savoir que $p$ et $q$ sont tous deux vrais sous la valuation courante ne permet pas de remplacer $p$ par $q$ : seule l'équivalence **logique** garantit le remplacement.",
        },
        {
          b: "h",
          t: "Une chaîne d'équivalences",
        },
        {
          b: "p",
          t: "Pour montrer $φ ≡ ψ$ sans table, on part de $φ$ et on enchaîne des équivalences connues, en justifiant chaque pas par une loi, jusqu'à atteindre $ψ$. La transitivité de $≡$ donne la conclusion. Les lois les plus utiles : la définition de $→$ par $¬$ et $∨$, De Morgan, la double négation, les distributivités, l'absorption.",
        },
        {
          b: "ex",
          titre: "exportation",
          t: [
            "Montrons $p → (q → r) ≡ (p ∧ q) → r$.",
            "$p → (q → r) ≡ ¬p ∨ (¬q ∨ r)$ (définition de $→$, deux fois).",
            "$≡ (¬p ∨ ¬q) ∨ r$ (associativité de $∨$).",
            "$≡ ¬(p ∧ q) ∨ r$ (De Morgan).",
            "$≡ (p ∧ q) → r$ (définition de $→$).",
          ],
        },
        {
          b: "ex",
          titre: "distribuer une implication sur une conjonction",
          t: [
            "Montrons $(p → q) ∧ (p → r) ≡ p → (q ∧ r)$.",
            "$(p → q) ∧ (p → r) ≡ (¬p ∨ q) ∧ (¬p ∨ r)$ (définition de $→$).",
            "$≡ ¬p ∨ (q ∧ r)$ (distributivité de $∨$ sur $∧$, lue à l'envers).",
            "$≡ p → (q ∧ r)$ (définition de $→$).",
          ],
        },
        {
          b: "ex",
          titre: "nier une implication",
          t: [
            "Montrons $¬(p → q) ≡ p ∧ ¬q$.",
            "$¬(p → q) ≡ ¬(¬p ∨ q)$ (définition de $→$).",
            "$≡ ¬¬p ∧ ¬q$ (De Morgan).",
            "$≡ p ∧ ¬q$ (double négation).",
          ],
        },
        {
          b: "rem",
          t: "Pour **réfuter** une équivalence, une chaîne ne sert à rien : il suffit d'un contre-exemple, c'est-à-dire d'une valuation qui donne aux deux formules des valeurs différentes. Pour la **prouver**, il faut toutes les valuations (la table) ou une chaîne, qui devient avantageuse quand les variables sont nombreuses.",
        },
        {
          b: "retenir",
          t: [
            "On peut remplacer une sous-formule par une équivalente : la formule globale reste équivalente.",
            "Une chaîne d'équivalences justifiées par des lois prouve une équivalence sans table.",
            "Seule l'équivalence logique autorise le remplacement : l'égalité de valeur sous une seule valuation, non.",
          ],
        },
      ],
    },
    {
      id: "coherence",
      titre: "Ensembles cohérents et conséquences d'un ensemble",
      blocs: [
        {
          b: "def",
          titre: "ensemble cohérent",
          t: "Un ensemble de formules $Γ$ est **cohérent** (au sens sémantique) quand il est satisfiable. Il est **incohérent** sinon. Les mots *consistant* et *non contradictoire* sont des synonymes.",
        },
        {
          b: "thm",
          nom: "critères d'incohérence",
          t: "Pour un ensemble $Γ$, les énoncés suivants sont équivalents : (1) $Γ$ est incohérent ; (2) $Γ ⊨ ⊥$ ; (3) il existe une formule $φ$ telle que $Γ ⊨ φ$ et $Γ ⊨ ¬φ$ ; (4) $Γ ⊨ φ$ pour toute formule $φ$.",
          preuve: "(1) ⇒ (4) : c'est l'explosion. (4) ⇒ (3) : prendre $φ$ et $¬φ$. (3) ⇒ (1) : une valuation qui satisfait $Γ$ rendrait $φ$ et $¬φ$ vraies à la fois. (1) ⇔ (2) : $Γ ⊨ ⊥$ signifie que toute valuation qui satisfait $Γ$ rend $⊥$ vraie ; or aucune ne le fait, donc aucune ne satisfait $Γ$.",
        },
        {
          b: "p",
          t: "Un ensemble cohérent n'entraîne donc pas tout : il existe au moins une formule qui n'en est pas conséquence (par exemple $⊥$). C'est ce qui donne un sens à un système de connaissances : si l'on y trouve une contradiction, tout y devient « vrai » et l'information est perdue.",
        },
        {
          b: "def",
          titre: "les conséquences d'un ensemble",
          t: "L'ensemble des **conséquences** de $Γ$, noté Cn($Γ$), est l'ensemble de toutes les formules $φ$ telles que $Γ ⊨ φ$. C'est la « théorie » engendrée par $Γ$.",
        },
        {
          b: "p",
          t: "Cn satisfait les trois lois qu'on vient de voir : $Γ$ ⊆ Cn($Γ$) (réflexivité), $Γ$ ⊆ $Δ$ entraîne Cn($Γ$) ⊆ Cn($Δ$) (monotonie), Cn(Cn($Γ$)) = Cn($Γ$) (idempotence, qui découle de la coupure). On dit que Cn est un **opérateur de clôture**. Tarski a fait de ces propriétés le point de départ de sa théorie générale de la conséquence.",
        },
        {
          b: "ex",
          titre: "un petit univers",
          t: [
            "Soit $Γ$ = {$p ∨ q$, $¬p ∨ r$}, sur les trois variables $p$, $q$, $r$. Les valuations qui satisfont $Γ$ sont quatre : ($p$ vrai, $r$ vrai, $q$ quelconque) et ($p$ faux, $q$ vrai, $r$ quelconque).",
            "Une formule est conséquence de $Γ$ si elle est vraie sur ces quatre valuations. Par exemple $q ∨ r$ en est une (on la voit dans les quatre) ; $p$ n'en est pas une (elle est fausse sur deux d'entre elles). C'est la **résolution** : on y reviendra.",
          ],
        },
        {
          b: "rem",
          t: "On peut voir une prémisse comme une **information** qui écarte des valuations possibles. Plus $Γ$ est riche, moins il reste de modèles, plus il y a de conséquences : c'est la monotonie. Un ensemble incohérent n'a plus aucun modèle ; il « sait » tout (et ne veut plus rien dire). Un ensemble vide ne sait rien d'autre que les tautologies.",
        },
        {
          b: "retenir",
          t: [
            "$Γ$ cohérent ⇔ $Γ$ satisfiable ⇔ $Γ ⊭ ⊥$ ⇔ il existe une formule non conséquence de $Γ$.",
            "$Γ ⊨ φ$ ⇔ les modèles de $Γ$ sont tous des modèles de $φ$.",
            "Cn est réflexif, monotone et idempotent.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c1",
      niveau: 1,
      notions: ["consequence-def", "validite-table"],
      type: "validite",
      premisses: ["p → q", "p"],
      conclusion: "q",
    },
    {
      id: "c2",
      niveau: 1,
      notions: ["contre-exemple", "validite-table"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
    },
    {
      id: "c3",
      niveau: 1,
      notions: ["consequence-def", "validite-table"],
      type: "validite",
      premisses: ["p ∨ q", "¬p"],
      conclusion: "q",
    },
    {
      id: "c15",
      niveau: 1,
      notions: ["equivalence"],
      type: "equivalence",
      a: "p → q",
      b: "¬p ∨ q",
    },
    {
      id: "c4",
      niveau: 2,
      notions: ["contre-exemple", "consequence-def"],
      type: "validite",
      premisses: ["p ∨ q", "p"],
      conclusion: "¬q",
    },
    {
      id: "c5",
      niveau: 2,
      notions: ["contre-exemple", "validite-table"],
      type: "qcm",
      question: "Pour l'argument « $p → q$, $q$, donc $p$ », laquelle de ces valuations est un contre-exemple ?",
      options: [
        { t: "$p$ faux, $q$ vrai", juste: true, pourquoi: "Les deux prémisses sont vraies ($p → q$ car $p$ est faux, $q$ par hypothèse) et la conclusion $p$ est fausse." },
        { t: "$p$ vrai, $q$ vrai", pourquoi: "Les prémisses sont vraies, mais la conclusion $p$ l'est aussi : ce n'est pas un contre-exemple." },
        { t: "$p$ vrai, $q$ faux", pourquoi: "La prémisse $p → q$ est fausse : la ligne n'est pas critique." },
        { t: "$p$ faux, $q$ faux", pourquoi: "La prémisse $q$ est fausse : la ligne n'est pas critique." },
      ],
    },
    {
      id: "c6",
      niveau: 2,
      notions: ["consequence-def"],
      type: "vraifaux",
      affirmation: "Si $Γ ⊭ φ$, alors $Γ ⊨ ¬φ$.",
      juste: false,
      pourquoi: "$Γ ⊭ φ$ dit seulement qu'il existe un contre-exemple à $φ$. Par exemple $p ∨ q ⊭ p$ et $p ∨ q ⊭ ¬p$ : la conclusion n'est ni forcée ni exclue.",
    },
    {
      id: "c7",
      niveau: 2,
      notions: ["consequence-def", "equiv-bicond"],
      type: "vraifaux",
      affirmation: "« $p ⊨ q$ » est une formule du langage propositionnel, au même titre que $p → q$.",
      juste: false,
      pourquoi: "$⊨$ est un signe du métalangage : « $p ⊨ q$ » est une phrase **sur** les formules, vraie ou fausse, qui n'a pas de table de vérité. $p → q$ est une formule.",
    },
    {
      id: "c8",
      niveau: 2,
      notions: ["validite-table"],
      type: "table",
      formules: ["p ∨ q", "¬p", "q"],
      colonnes: "finales",
      consigne: "Dresse la table de $p ∨ q$, $¬p$, $q$ et repère les lignes critiques de l'argument $p ∨ q, ¬p ⊨ q$.",
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["deduction-semantique"],
      type: "qcm",
      question: "Laquelle de ces assertions équivaut à « $p, q ⊨ r$ » ?",
      options: [
        { t: "$⊨ p → (q → r)$", juste: true, pourquoi: "Par le théorème de la déduction sémantique appliqué deux fois." },
        { t: "$⊨ (p → q) → r$", pourquoi: "L'implication n'est pas associative : $(p → q) → r$ n'est pas équivalente à $p → (q → r)$." },
        { t: "$⊨ p ∧ q ∧ r$", pourquoi: "Cela dit que les trois formules sont des tautologies, ce qui est bien plus fort." },
        { t: "$⊨ r → (p ∧ q)$", pourquoi: "C'est la réciproque, un tout autre énoncé." },
      ],
    },
    {
      id: "c12",
      niveau: 2,
      notions: ["deduction-semantique", "validite-table"],
      type: "statut",
      formule: "((p → q) ∧ p) → q",
    },
    {
      id: "c16",
      niveau: 2,
      notions: ["equivalence"],
      type: "equivalence",
      a: "p ↔ q",
      b: "(p → q) ∧ (q → p)",
    },
    {
      id: "c17",
      niveau: 2,
      notions: ["equivalence"],
      type: "equivalence",
      a: "p → q",
      b: "¬p → ¬q",
      explication: "La seconde est l'inverse, pas la contraposée. Elle diffère pour $p$ faux, $q$ vrai.",
    },
    {
      id: "c18",
      niveau: 2,
      notions: ["equiv-bicond"],
      type: "qcm",
      question: "Quelle phrase distingue correctement $≡$ et $↔$ ?",
      options: [
        { t: "$φ ≡ ψ$ est vraie exactement quand $φ ↔ ψ$ est une tautologie.", juste: true, pourquoi: "$≡$ est une relation du métalangage, $↔$ un connecteur du langage-objet : ils sont reliés par la tautologie." },
        { t: "$φ ≡ ψ$ est vraie exactement quand $φ ↔ ψ$ est vraie sous la valuation courante.", pourquoi: "L'équivalence demande l'égalité des valeurs sous toutes les valuations, pas sous une seule." },
        { t: "$≡$ et $↔$ sont deux écritures du même connecteur.", pourquoi: "$≡$ ne construit pas de formule ; $↔$ en construit." },
      ],
    },
    {
      id: "c20",
      niveau: 2,
      notions: ["equiv-bicond", "equivalence"],
      type: "formaliser",
      phrase: "Pierre viendra si et seulement si Marie vient.",
      dictionnaire: { p: "Pierre viendra", q: "Marie vient" },
      attendue: "p ↔ q",
    },
    {
      id: "c21",
      niveau: 2,
      notions: ["proprietes"],
      type: "vraifaux",
      affirmation: "Si $Γ ⊨ φ$ et $Γ$ ⊆ $Δ$, alors $Δ ⊨ φ$.",
      juste: true,
      pourquoi: "C'est la monotonie : une valuation qui satisfait $Δ$ satisfait en particulier tous les éléments de $Γ$, donc $φ$.",
    },
    {
      id: "c24",
      niveau: 2,
      notions: ["explosion"],
      type: "validite",
      premisses: ["p", "¬p"],
      conclusion: "q",
    },
    {
      id: "c25",
      niveau: 2,
      notions: ["explosion"],
      type: "validite",
      premisses: ["p"],
      conclusion: "q ∨ ¬q",
    },
    {
      id: "c45",
      niveau: 2,
      notions: ["decision", "validite-table"],
      type: "nombre",
      question: "Pour tester par la table complète l'argument $p → q, q → r, r → s ⊨ p → s$, combien de lignes faut-il examiner ?",
      reponse: 16,
      pourquoi: "Quatre lettres figurent dans l'argument ($p$, $q$, $r$, $s$) : 2⁴ = 16 valuations.",
    },
    {
      id: "sy20",
      niveau: 2,
      notions: [
        "cinq-signes"
      ],
      type: "qcm",
      question: "Lequel de ces signes est un connecteur du langage-objet, qu'on peut écrire à l'intérieur d'une formule ?",
      options: [
        {
          t: "$→$",
          juste: true,
          pourquoi: "La flèche est un connecteur : $¬(p → q)$ est une formule."
        },
        {
          t: "⇒",
          pourquoi: "C'est le « implique » du métalangage : il relie deux énoncés sur les formules, et ne se met pas dans une formule."
        },
        {
          t: "$⊨$",
          pourquoi: "C'est la conséquence sémantique, relation du métalangage ; « $p ⊨ q$ » n'est pas une formule."
        },
        {
          t: "$⊢$",
          pourquoi: "C'est la dérivabilité, relation du métalangage aussi."
        }
      ]
    },
    {
      id: "sy23",
      niveau: 2,
      notions: [
        "emplois-sat"
      ],
      type: "vraifaux",
      affirmation: "Dans l'écriture $v ⊨ φ$, la lettre $v$ désigne un ensemble de formules.",
      juste: false,
      pourquoi: "Ici $v$ est une valuation, c'est-à-dire un choix de V ou F pour chaque lettre. C'est $Γ$ qui désigne un ensemble de formules dans $Γ ⊨ φ$ : le même signe $⊨$ est alors une conséquence, et la condition porte sur toutes les valuations."
    },
    {
      id: "c9",
      niveau: 3,
      notions: ["validite-table", "consequence-def"],
      type: "validite",
      premisses: ["p → q", "r → s", "p ∨ r"],
      conclusion: "q ∨ s",
      explication: "Le dilemme constructif : de chaque membre de la disjonction on tire une conséquence ; la disjonction des conséquences en découle.",
    },
    {
      id: "c10",
      niveau: 3,
      notions: ["validite-table"],
      type: "validite",
      premisses: ["p → (q ∨ r)", "¬q", "¬r"],
      conclusion: "¬p",
    },
    {
      id: "c13",
      niveau: 3,
      notions: ["deduction-semantique"],
      type: "vraifaux",
      affirmation: "Si $p → q$ est vraie sous une valuation $v$, alors $p ⊨ q$.",
      juste: false,
      pourquoi: "$p ⊨ q$ demande que $p → q$ soit vraie sous toutes les valuations. Sous $v$ avec $p$ faux, $p → q$ est vraie, mais $p ⊨ q$ est fausse (prendre $p$ vrai, $q$ faux).",
    },
    {
      id: "c14",
      niveau: 3,
      notions: ["deduction-semantique", "consequence-def"],
      type: "vraifaux",
      affirmation: "$φ ⊨ ψ$ si et seulement si $φ → ψ$ est une tautologie.",
      juste: true,
      pourquoi: "C'est le théorème de la déduction sémantique avec $Γ$ vide : un contre-exemple à $φ ⊨ ψ$ est exactement une valuation qui falsifie $φ → ψ$.",
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["equiv-bicond", "equivalence"],
      type: "vraifaux",
      affirmation: "Si $p ↔ q$ est vraie sous une valuation, alors $p ≡ q$.",
      juste: false,
      pourquoi: "Sous $p$ vrai, $q$ vrai, $p ↔ q$ est vraie, mais $p$ et $q$ ne sont pas équivalentes (prendre $p$ vrai, $q$ faux). L'équivalence demande que $p ↔ q$ soit une tautologie.",
    },
    {
      id: "c22",
      niveau: 3,
      notions: ["proprietes"],
      type: "validite",
      premisses: ["p → q", "q → r"],
      conclusion: "p → r",
      explication: "Suppose $p$ vrai : $p → q$ donne $q$, puis $q → r$ donne $r$. Donc $p → r$ est vraie sous toute valuation qui satisfait les deux prémisses (c'est la déduction sémantique, suivie de la coupure).",
    },
    {
      id: "c23",
      niveau: 3,
      notions: ["proprietes"],
      type: "qcm",
      question: "On sait que $p ∨ q$ est une conséquence de $Γ$. Que peut-on en conclure ?",
      options: [
        { t: "Pas forcément que $Γ ⊨ p$, ni que $Γ ⊨ q$ : la disjonction ne désigne pas de membre.", juste: true, pourquoi: "$Γ$ vide donne $p ∨ ¬p$ comme conséquence sans que $p$ ni $¬p$ le soit." },
        { t: "$Γ ⊨ p$ ou $Γ ⊨ q$.", pourquoi: "Faux en général : le contre-exemple est $p ∨ ¬p$ avec $Γ$ vide." },
        { t: "$Γ ⊨ p ∧ q$.", pourquoi: "Une disjonction n'entraîne pas la conjonction." },
      ],
    },
    {
      id: "c26",
      niveau: 3,
      notions: ["explosion", "coherence"],
      type: "validite",
      premisses: ["p → q", "p", "¬q"],
      conclusion: "⊥",
      explication: "Les trois prémisses sont insatisfiables : tout leur est conséquence, et $⊥$ en particulier.",
    },
    {
      id: "c27",
      niveau: 3,
      notions: ["coherence", "explosion"],
      type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "⊥",
      explication: "Ici l'ensemble est cohérent : $p$ faux, $q$ faux le satisfait, donc $⊥$ n'est pas une conséquence.",
    },
    {
      id: "c28",
      niveau: 3,
      notions: ["remplacement"],
      type: "equivalence",
      a: "(p → q) ∧ r",
      b: "(¬p ∨ q) ∧ r",
      explication: "On a remplacé $p → q$ par son équivalente $¬p ∨ q$ à l'intérieur d'une conjonction : le remplacement des équivalents garantit l'équivalence.",
    },
    {
      id: "c29",
      niveau: 3,
      notions: ["remplacement"],
      type: "vraifaux",
      affirmation: "Si $p$ et $q$ sont tous deux vrais sous la valuation courante, on peut remplacer $p$ par $q$ dans n'importe quelle formule en gardant une formule équivalente.",
      juste: false,
      pourquoi: "Le remplacement exige $p ≡ q$, c'est-à-dire l'égalité sous toutes les valuations. Ici, $p ∧ ¬q$ devient $q ∧ ¬q$ : la première est contingente, la seconde est une contradiction.",
    },
    {
      id: "c30",
      niveau: 3,
      notions: ["chaines"],
      type: "equivalence",
      a: "(p ∨ q) → r",
      b: "(p → r) ∧ (q → r)",
    },
    {
      id: "c31",
      niveau: 3,
      notions: ["chaines"],
      type: "equivalence",
      a: "p → (q → r)",
      b: "q → (p → r)",
    },
    {
      id: "c32",
      niveau: 3,
      notions: ["chaines", "equivalence"],
      type: "qcm",
      question: "Dans la chaîne $¬(p ∧ ¬q) ≡ ¬p ∨ ¬¬q ≡ ¬p ∨ q$, quelles lois justifient les deux pas ?",
      options: [
        { t: "De Morgan, puis la double négation.", juste: true, pourquoi: "Le premier pas nie une conjonction (De Morgan) ; le second supprime la double négation devant $q$." },
        { t: "La contraposition, puis l'absorption.", pourquoi: "Aucune implication n'est en jeu au premier pas ; l'absorption n'intervient pas." },
        { t: "La distributivité, puis l'idempotence.", pourquoi: "Il n'y a ni distribution ni répétition ici." },
      ],
    },
    {
      id: "c33",
      niveau: 3,
      notions: ["chaines", "coherence"],
      type: "equivalence",
      a: "¬(p → q)",
      b: "p ∧ ¬q",
    },
    {
      id: "c34",
      niveau: 3,
      notions: ["coherence"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces ensembles sont cohérents ?",
      options: [
        { t: "{$p → q$, $q → r$, $p$}", juste: true, pourquoi: "$p$, $q$, $r$ tous vrais satisfont les trois formules." },
        { t: "{$p → q$, $p$, $¬q$}", pourquoi: "$p$ et $p → q$ forcent $q$, qui contredit $¬q$." },
        { t: "{$p ∨ q$, $¬p ∨ ¬q$}", juste: true, pourquoi: "$p$ vrai, $q$ faux (ou l'inverse) convient : c'est le ou exclusif." },
        { t: "{$p ↔ q$, $p$, $¬q$}", pourquoi: "$p ↔ q$ et $p$ forcent $q$." },
      ],
    },
    {
      id: "c35",
      niveau: 3,
      notions: ["coherence"],
      type: "vraifaux",
      affirmation: "Un ensemble cohérent a pour conséquences toutes les formules.",
      juste: false,
      pourquoi: "C'est l'inverse : tout est conséquence d'un ensemble **incohérent**. Un ensemble cohérent a un modèle, qui rend fausse au moins une formule (par exemple $⊥$).",
    },
    {
      id: "c37",
      niveau: 3,
      notions: ["equivalence"],
      type: "nombre",
      question: "Combien de formules deux à deux non équivalentes peut-on écrire avec les deux seules variables $p$ et $q$ ?",
      reponse: 16,
      pourquoi: "Une formule est déterminée, à équivalence près, par sa colonne finale, soit quatre valeurs V ou F : 2⁴ = 16 colonnes possibles, et toutes sont réalisées.",
    },
    {
      id: "c39",
      niveau: 3,
      notions: ["consequence-def", "proprietes", "contre-exemple"],
      type: "validite",
      premisses: ["(p → q) → r", "¬p ∨ q"],
      conclusion: "r",
    },
    {
      id: "c41",
      niveau: 3,
      notions: ["preuve-semantique"],
      type: "vraifaux",
      affirmation: "Si $Γ, φ ⊨ ψ$, alors $Γ, ¬ψ ⊨ ¬φ$.",
      juste: true,
      pourquoi: "C'est la contraposition de la conséquence : dans les deux cas, l'énoncé dit qu'aucune valuation ne satisfait à la fois $Γ$, $φ$ et $¬ψ$.",
    },
    {
      id: "c42",
      niveau: 3,
      notions: ["preuve-semantique", "deduction-semantique"],
      type: "validite",
      premisses: ["p → r", "q → r"],
      conclusion: "(p ∨ q) → r",
      explication: "Preuve par cas : $p → r, p ⊨ r$ et $q → r, q ⊨ r$ donnent $p → r, q → r, p ∨ q ⊨ r$ ; la déduction sémantique fait passer $p ∨ q$ de l'autre côté de $⊨$.",
    },
    {
      id: "c43",
      niveau: 3,
      notions: ["substitution-conseq"],
      type: "vraifaux",
      affirmation: "Puisque $p → q, p ⊨ q$ est valide, $(r ∧ s) → t, r ∧ s ⊨ t$ l'est aussi.",
      juste: true,
      pourquoi: "Le second énoncé s'obtient du premier en remplaçant $p$ par $r ∧ s$ et $q$ par $t$ : la validité est stable par substitution uniforme.",
    },
    {
      id: "c46",
      niveau: 3,
      notions: ["decision"],
      type: "vraifaux",
      affirmation: "Pour décider si un ensemble **fini** de formules entraîne $φ$, il suffit d'examiner les valuations des seules lettres qui figurent dans cet ensemble et dans $φ$.",
      juste: true,
      pourquoi: "La valeur d'une formule ne dépend que de ses lettres : les autres lettres n'influent pas. Il y a donc au plus 2ⁿ valuations pertinentes, où $n$ est le nombre de lettres en jeu.",
    },
    {
      id: "c48",
      niveau: 3,
      notions: ["consequence-def", "validite-table"],
      type: "validite",
      premisses: ["p → (q → r)", "p → q", "p"],
      conclusion: "r",
    },
    {
      id: "sy21",
      niveau: 3,
      notions: [
        "cinq-signes"
      ],
      type: "vraifaux",
      affirmation: "Le signe ⇔ peut figurer à l'intérieur d'une formule du langage propositionnel, au même titre que $↔$.",
      juste: false,
      pourquoi: "⇔ est le « si et seulement si » du métalangage ; il relie des énoncés sur les formules. Dans une formule, le connecteur est $↔$. Certains auteurs emploient ⇔ pour le connecteur : c'est une convention de leur livre, qui n'est pas celle de ce cours."
    },
    {
      id: "sy24",
      niveau: 3,
      notions: [
        "emplois-sat"
      ],
      type: "qcm",
      question: "Que signifie l'écriture $⊨ φ$, avec rien à gauche du signe ?",
      options: [
        {
          t: "$φ$ est une tautologie : elle est vraie sous toute valuation.",
          juste: true,
          pourquoi: "C'est le cas $Γ$ vide de $Γ ⊨ φ$ : il n'y a aucune condition sur les valuations, donc $φ$ doit être vraie sous toutes."
        },
        {
          t: "$φ$ est vraie sous la valuation courante.",
          pourquoi: "Ce serait $v ⊨ φ$ ; il y manque la valuation."
        },
        {
          t: "$φ$ est démontrable.",
          pourquoi: "La démontrabilité s'écrit $⊢ φ$ et dépend d'un système de preuve."
        },
        {
          t: "$φ$ est une contradiction.",
          pourquoi: "Une contradiction n'est vraie sous aucune valuation, ce qui s'écrirait $¬φ$ valide, soit $⊨ ¬φ$."
        }
      ]
    },
    {
      id: "c36",
      niveau: 4,
      notions: ["coherence", "consequence-def"],
      type: "nombre",
      question: "Sur les trois variables $p$, $q$, $r$, combien de valuations satisfont à la fois $p ∨ q$ et $¬p ∨ r$ ?",
      reponse: 4,
      pourquoi: "Si $p$ est vrai, il faut $r$ vrai et $q$ est libre : 2 valuations. Si $p$ est faux, il faut $q$ vrai et $r$ est libre : 2 valuations. Total : 4.",
    },
    {
      id: "c38",
      niveau: 4,
      notions: ["deduction-semantique", "validite-table"],
      type: "validite",
      premisses: ["(p ∧ q) → r", "p"],
      conclusion: "q → r",
      explication: "Par la déduction sémantique : $(p ∧ q) → r, p, q ⊨ r$.",
    },
    {
      id: "c44",
      niveau: 4,
      notions: ["substitution-conseq", "contre-exemple"],
      type: "vraifaux",
      affirmation: "Puisque $p ∨ q ⊭ p$, l'argument obtenu en remplaçant partout $q$ par $p$, soit $p ∨ p ⊨ p$, est lui aussi invalide.",
      juste: false,
      pourquoi: "La substitution transmet la validité, pas l'invalidité : $p ∨ p$ équivaut à $p$, donc $p ∨ p ⊨ p$ est valide. Le contre-exemple de l'argument de départ ($p$ faux, $q$ vrai) n'existe plus quand $q$ et $p$ sont identifiées.",
    },
    {
      id: "c49",
      niveau: 4,
      notions: ["chaines", "equivalence"],
      type: "equivalence",
      a: "(p → q) → r",
      b: "(¬p → r) ∧ (q → r)",
      explication: "Chaîne : $(p → q) → r ≡ ¬(¬p ∨ q) ∨ r ≡ (p ∧ ¬q) ∨ r ≡ (p ∨ r) ∧ (¬q ∨ r)$, et $p ∨ r ≡ ¬p → r$, $¬q ∨ r ≡ q → r$.",
    },
    {
      id: "sy22",
      niveau: 4,
      notions: [
        "cinq-signes"
      ],
      type: "qcm",
      question: "Un système de preuve n'a que le modus ponens comme règle et aucun axiome. Laquelle de ces affirmations est vraie ?",
      options: [
        {
          t: "$⊨ p → p$ est vrai, mais $⊢ p → p$ est faux.",
          juste: true,
          pourquoi: "$p → p$ est une tautologie, donc la conséquence sémantique tient. Mais sans axiome ni prémisse, le système ne démontre rien : la dérivabilité échoue."
        },
        {
          t: "$⊢ p → p$ est vrai, mais $⊨ p → p$ est faux.",
          pourquoi: "$p → p$ est vraie sous toute valuation, donc $⊨ p → p$ est vrai ; et ce système ne démontre rien."
        },
        {
          t: "Les deux sont vrais, puisque ⊨ et ⊢ signifient la même chose.",
          pourquoi: "Ils coïncident pour un système correct et complet, pas pour n'importe quel système."
        },
        {
          t: "Les deux sont faux, car $p → p$ ne dit rien.",
          pourquoi: "C'est une tautologie : elle est vraie sous toute valuation."
        }
      ]
    },
    {
      id: "c40",
      niveau: 5,
      notions: ["equiv-bicond", "chaines"],
      type: "equivalence",
      a: "(p ↔ q) ↔ r",
      b: "p ↔ (q ↔ r)",
      explication: "Le biconditionnel est associatif, contrairement à l'implication. On pourrait donc supprimer les parenthèses sans ambiguïté sémantique ; la syntaxe du cours les exige tout de même.",
    },
    {
      id: "c47",
      niveau: 5,
      notions: ["deduction-semantique", "consequence-def"],
      type: "statut",
      formule: "((p → q) → p) → p",
      explication: "C'est la loi de Peirce, une tautologie classique. Si $p$ est vraie, la conclusion est vraie. Si $p$ est fausse, $p → q$ est vraie, donc $(p → q) → p$ est fausse, et l'implication globale est vraie. Elle équivaut, par la déduction sémantique, à $(p → q) → p ⊨ p$ ; on ne peut pas la démontrer en logique intuitionniste.",
    },
  ],
};
