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
    { id: "notations", nom: "Noms, lectures et variantes de ⊨, ⊢, ≡ ; prémisse unique ; côté droit vide" },
    { id: "transmission", nom: "La validité préserve la vérité sans la garantir" },
    { id: "inferer", nom: "Inférer n'est pas impliquer ; « si… alors » n'est pas ⊨" },
    { id: "mondes", nom: "Valuations comme mondes possibles ; bases de connaissances" },
    { id: "congruence", nom: "≡ est une congruence" },
    { id: "etiquettes", nom: "Les étiquettes des lois d'équivalence (DN, Cond, DeM, Simp…)" },
    { id: "regles-derivation", nom: "Les règles structurelles, pour ⊨ et pour ⊢" },
    { id: "cn-cumulative", nom: "Cn : cumulativité et trivialisation" },
    { id: "langue", nom: "Cas, possibilité conjointe, équivalence nécessaire dans la langue" },
    { id: "plus-fort", nom: "Énoncé plus fort, énoncé plus faible" },
    { id: "choix-methode", nom: "Choisir entre preuve et table selon la question" },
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
            "On écrit $Γ ⊭ φ$ quand ce n'est pas le cas. Pour un petit nombre de prémisses, on écrit $ψ₁, ψ₂ ⊨ φ$ en listant les prémisses. Quand il n'y en a qu'une, on omet les accolades : $ψ ⊨ φ$ veut dire ${ψ} ⊨ φ$ (et de même pour $⊢$ : $ψ ⊢ φ$).",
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
          b: "rem",
          titre: "comment se nomment et se lisent ⊨ et ⊢",
          t: "En anglais, $⊨$ s'appelle *double turnstile* (« tourniquet double ») et $⊢$ *turnstile* (« tourniquet »). On lit $Γ ⊨ φ$ « $Γ$ entraîne $φ$ » ou « $φ$ est conséquence de $Γ$ » ; pour une valuation seule, $v ⊨ φ$ se lit « $v$ rend $φ$ vraie » ou « $v$ est un modèle de $φ$ ». On lit $Γ ⊢ φ$ « $Γ$ prouve $φ$ » ou « $φ$ se démontre à partir de $Γ$ ». Pour ne pas les mélanger : la barre **double** rappelle la vérité (la sémantique), la barre **simple** la démonstration (la syntaxe).",
        },
        {
          b: "rem",
          titre: "un côté droit vide",
          t: "On admet parfois que le côté droit du signe soit vide : écrire *φ ⊨* sans rien après le signe dit qu'aucune valuation ne rend $φ$ vraie, donc que $φ$ est une contradiction. On écrit plus souvent $φ ⊨ ⊥$. Les deux lectures sont équivalentes, et équivalentes à « $φ$ entraîne toute formule » (voir plus bas le principe d'explosion).",
        },
        {
          b: "rem",
          titre: "la validité préserve la vérité, elle ne la garantit pas",
          t: "Un argument valide ne dit pas que ses prémisses sont vraies : il dit que, *si* elles le sont, la conclusion l'est aussi. Deux conséquences. (1) D'un argument valide à prémisses vraies, la conclusion est vraie. (2) Si la conclusion d'un argument valide est fausse, l'une au moins des prémisses est fausse : c'est la contraposée de la définition (le *modus tollens*, généralisé à plusieurs prémisses). Savoir qu'un argument est valide n'apprend donc rien sur la vérité de sa conclusion tant qu'on ignore celle des prémisses ; le chapitre « Arguments valides et sophismes formels » donne un exemple de validité à prémisses fausses.",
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
          b: "piege",
          titre: "« si… alors » n'est pas « implique »",
          t: [
            "« Si le ciel est bleu, alors Socrate est sage » parle du ciel et de Socrate ; avec un ciel bleu et un Socrate sage, c'est un conditionnel vrai. Dire que la phrase « le ciel est bleu » **implique logiquement** la phrase « Socrate est sage » parle de **deux phrases** (d'où les guillemets) : cela signifie que dans toute situation possible où la première est vraie, la seconde l'est. On conçoit un monde au ciel bleu où Socrate n'est pas sage : cette affirmation-là est fausse. Le conditionnel est un connecteur : il fabrique une phrase à partir de deux phrases. L'implication logique $⊨$ est une relation entre phrases, énoncée en métalangage.",
            "Le mot « implique » est donc ambigu : on l'emploie tantôt pour $→$ (objet du langage), tantôt pour $⊨$ (métalangage). Pour l'éviter, on dit ici « entraîne » ou « a pour conséquence » pour $⊨$, et « conditionnel » ou « implication matérielle » pour $→$. Ne lis jamais $p → q$ comme « $p$ implique $q$ ».",
          ],
        },
        {
          b: "rem",
          titre: "inférer n'est pas impliquer",
          t: "L'implication logique est une relation entre phrases ; **inférer** est un acte de l'esprit. Constater que $p → q, p ⊨ q$ ne t'oblige pas à inférer $q$ : la raison exige seulement de ne pas tenir à la fois $p → q$, $p$ et $¬q$, donc d'accepter $q$ **ou** d'abandonner l'une des prémisses. Le chercheur dont l'hypothèse entraîne une conséquence que l'expérience dément abandonne l'hypothèse : c'est le modus tollens en action. On ne tire d'ailleurs pas toutes les conséquences d'un ensemble de prémisses (il y en a une infinité : de $p$, on tire $p ∨ q$, $p ∨ r$…) : on tire celles qui servent.",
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
          t: "Trois règles de plus, et les mêmes pour la dérivabilité",
        },
        {
          b: "cartes",
          items: [
            { titre: "Équivalence à gauche", t: "Si $Γ, φ ⊨ χ$ et $φ ≡ ψ$, alors $Γ, ψ ⊨ χ$ : on peut remplacer une prémisse par une équivalente." },
            { titre: "Affaiblissement à droite", t: "Si $Γ ⊨ φ$ et $φ ⊨ ψ$, alors $Γ ⊨ ψ$ : une conséquence de la conclusion est encore conséquence des prémisses." },
            { titre: "ET", t: "Si $Γ ⊨ φ$ et $Γ ⊨ ψ$, alors $Γ ⊨ φ ∧ ψ$ : c'est le sens « facile » de la clôture par conjonction." },
          ],
        },
        {
          b: "p",
          t: "Avec la réflexivité, la monotonie, la coupure, la preuve par cas (le « OU » des auteurs : $Γ, φ ⊨ χ$ et $Γ, ψ ⊨ χ$ donnent $Γ, φ ∨ ψ ⊨ χ$) et la déduction sémantique (la « conditionnalisation » dans un sens, la « déduction » dans l'autre), cela fait neuf règles structurelles de $⊨$. Elles valent à l'identique pour la dérivabilité $⊢$ d'un système de preuve usuel : de $Δ ⊢ φ$ et $Δ ⊢ ψ$ on tire $Δ ⊢ φ ∧ ψ$ ; de $Δ, φ ⊢ χ$ et $⊢ φ ↔ ψ$ on tire $Δ, ψ ⊢ χ$ ; de $Δ ⊢ φ$ et $⊢ φ → ψ$ on tire $Δ ⊢ ψ$. Ce n'est pas un hasard : la correction et la complétude (chapitre « La complétude » de la métathéorie) font coïncider les deux relations.",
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
          b: "rem",
          titre: "variantes d'écriture de l'équivalence",
          t: "Pour dire que $φ$ et $ψ$ sont équivalentes, ce cours écrit $φ ≡ ψ$. D'autres livres écrivent ⇔, ou *φ ⊨⊭ ψ* (deux $⊨$ en sens inverse : chacune entraîne l'autre), et ⊣⊢ pour la dérivabilité dans les deux sens (« *φ* ⊣⊢ *ψ* » veut dire $φ ⊢ ψ$ et $ψ ⊢ φ$ : c'est le pendant syntaxique de $≡$). Certains auteurs, Heil par exemple, écrivent ⊦ pour $⊢$ : c'est une simple variante typographique. Aucun de ces signes n'est un connecteur : ce sont des signes du métalangage, qui parlent des formules, comme $⊨$. À la différence de $φ ↔ ψ$, qui est une formule de plus, « $φ ⇔ ψ$ » est un énoncé **sur** $φ$ et $ψ$ : « $φ ↔ ψ$ est une tautologie ».",
        },
        {
          b: "ex",
          t: [
            "$p ↔ q$ est contingente : vraie si $p$ et $q$ ont la même valeur, fausse sinon. Pourtant « $p ↔ q$ » est vraie sous certaines valuations **sans** que $p ≡ q$.",
            "$(p → q) ↔ (¬p ∨ q)$ est une tautologie, donc $p → q ≡ ¬p ∨ q$.",
          ],
        },
        {
          b: "ex",
          titre: "une équivalence qui ne tient que dans un sens",
          t: [
            "$(p ∧ q) ↔ (p ∨ q)$ n'est pas une tautologie, donc $p ∧ q$ et $p ∨ q$ ne sont pas équivalentes. Examine les deux sens. $(p ∧ q) → (p ∨ q)$ est une tautologie : si les deux sont vraies, l'une l'est. Mais $(p ∨ q) → (p ∧ q)$ est fausse pour $p$ vrai, $q$ faux : $p ∨ q$ vaut V et $p ∧ q$ vaut F, donc le biconditionnel aussi.",
            "Les deux formules ne sont donc pas équivalentes, mais la première entraîne la seconde : $p ∧ q ⊨ p ∨ q$ et $p ∨ q ⊭ p ∧ q$. Une équivalence, ce sont **deux** conséquences ; il suffit qu'un sens échoue pour qu'elle échoue.",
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
          b: "thm",
          nom: "≡ est une congruence",
          t: "Si $φ ≡ φ'$, alors $¬φ ≡ ¬φ'$ ; et si $φ ≡ φ'$ et $ψ ≡ ψ'$, alors $φ ∧ ψ ≡ φ' ∧ ψ'$, et de même pour $∨$, $→$ et $↔$.",
          preuve: "Sous une valuation $v$, la valeur de $¬φ$ est l'opposée de celle de $φ$, donc de celle de $φ'$, qui lui est égale : $¬φ$ et $¬φ'$ ont la même valeur. La valeur de $φ ∧ ψ$ ne dépend que des valeurs de $φ$ et de $ψ$ ; celles-ci sont les valeurs de $φ'$ et de $ψ'$, donc $φ ∧ ψ$ et $φ' ∧ ψ'$ ont la même valeur. Même argument pour les autres connecteurs. Ceci pour toute valuation $v$.",
        },
        {
          b: "p",
          t: "On dit que $≡$ est une **congruence** : une relation d'équivalence compatible avec les opérations (ici, les connecteurs). C'est exactement ce qu'utilise chaque étape de la récurrence ci-dessus : le remplacement des équivalents en est le corollaire.",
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
          b: "h",
          t: "Citer la loi à côté de chaque pas",
        },
        {
          b: "p",
          t: "Dans une chaîne, on note à côté de chaque pas l'abréviation de la loi employée. Voici le catalogue de base, rangé par abréviation (les lois de $∧$, $∨$ et $¬$ sont établies au chapitre « Tautologies, contradictions, contingences »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "DN : double négation", t: "$¬¬p ≡ p$." },
            { titre: "Cond : le conditionnel", t: "$p → q ≡ ¬p ∨ q$ ; $¬(p → q) ≡ p ∧ ¬q$." },
            { titre: "Bicond : le biconditionnel", t: "$p ↔ q ≡ (p → q) ∧ (q → p)$." },
            { titre: "DeM : De Morgan", t: "$¬(p ∧ q) ≡ ¬p ∨ ¬q$ ; $¬(p ∨ q) ≡ ¬p ∧ ¬q$." },
            { titre: "Comm : commutativité", t: "$p ∨ q ≡ q ∨ p$ ; $p ∧ q ≡ q ∧ p$." },
            { titre: "Assoc : associativité", t: "$p ∨ (q ∨ r) ≡ (p ∨ q) ∨ r$ ; $p ∧ (q ∧ r) ≡ (p ∧ q) ∧ r$." },
            { titre: "Dist : distributivité", t: "$p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)$ ; $p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)$." },
            { titre: "Id : idempotence", t: "$p ∨ p ≡ p$ ; $p ∧ p ≡ p$." },
            { titre: "Abs : absorption", t: "$p ∧ (p ∨ q) ≡ p$ ; $p ∨ (p ∧ q) ≡ p$." },
            { titre: "Simp : simplification par une tautologie ou une contradiction", t: "$p ∧ (q ∨ ¬q) ≡ p$ ; $p ∨ (q ∧ ¬q) ≡ p$ ; $p ∨ (q ∨ ¬q) ≡ q ∨ ¬q$ ; $p ∧ (q ∧ ¬q) ≡ q ∧ ¬q$. Une tautologie est neutre pour $∧$ et absorbante pour $∨$ ; une contradiction est neutre pour $∨$ et absorbante pour $∧$." },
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
          b: "rem",
          t: "En logique propositionnelle classique, *satisfiable*, *consistant* et *cohérent* s'emploient comme synonymes **sémantiques** : il existe une valuation qui rend vraies toutes les formules de l'ensemble. Mais *consistant* a aussi un sens **syntaxique** : « on n'y démontre pas $⊥$ » (dans un système de preuve donné). Que les deux sens coïncident est exactement le théorème de complétude (chapitre « La complétude » de la métathéorie).",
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
          b: "def",
          titre: "base de connaissances",
          t: "En intelligence artificielle, une **base de connaissances** est un ensemble fini *K* de formules qui décrit ce qu'on sait d'un problème. On la lit comme la **conjonction** de ses éléments : une valuation est un **modèle** de *K* quand elle rend vraie chaque formule de *K*. *K* est cohérente quand elle a au moins un modèle ; une formule est conséquence de *K* quand elle est vraie dans tous ses modèles. En pratique, on écrit *K* sous forme de clauses (chapitre « Formes normales »), ce qui permet d'appliquer la résolution et l'algorithme DPLL (chapitre « Résolution et SAT »).",
        },
        {
          b: "p",
          t: "Cn satisfait les trois lois qu'on vient de voir : $Γ$ ⊆ Cn($Γ$) (réflexivité), $Γ$ ⊆ $Δ$ entraîne Cn($Γ$) ⊆ Cn($Δ$) (monotonie), Cn(Cn($Γ$)) = Cn($Γ$) (idempotence, qui découle de la coupure). On dit que Cn est un **opérateur de clôture**. Tarski a fait de ces propriétés le point de départ de sa théorie générale de la conséquence.",
        },
        {
          b: "thm",
          nom: "cumulativité et trivialisation de Cn",
          t: "Pour des ensembles de formules $Σ$ et $Δ$ : (1) **monotonie prudente** : si $Σ$ ⊆ $Δ$ ⊆ Cn($Σ$), alors Cn($Σ$) ⊆ Cn($Δ$) ; (2) **cumulativité** : sous la même hypothèse, Cn($Σ$) = Cn($Δ$) ; (3) **trivialisation** : Cn($Δ$) contient toutes les formules si et seulement si $Δ$ est incohérent.",
          preuve: "(1) C'est un cas de la monotonie : $Σ$ ⊆ $Δ$ suffit. (2) Il reste Cn($Δ$) ⊆ Cn($Σ$) : de $Δ$ ⊆ Cn($Σ$), la monotonie donne Cn($Δ$) ⊆ Cn(Cn($Σ$)), qui est Cn($Σ$) par idempotence. (3) Si $Δ$ est incohérent, il entraîne toute formule (explosion). Si Cn($Δ$) contient toutes les formules, elle contient $⊥$, donc $Δ ⊨ ⊥$ et $Δ$ est incohérent.",
        },
        {
          b: "rem",
          t: "En logique classique, la monotonie prudente découle de la monotonie ordinaire. Elle garde son intérêt dans les logiques **non monotones** : les systèmes préférentiels de Kraus, Lehmann et Magidor perdent la monotonie mais gardent la monotonie prudente et la coupure, c'est-à-dire la cumulativité : ajouter à ce qu'on sait l'une de ses propres conséquences ne fait rien perdre ni gagner.",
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
          b: "def",
          titre: "valuation et monde possible",
          t: "Une valuation est un **monde possible** : un candidat pour être le monde réel. Dans la réalité, une seule valuation décrit les faits tels qu'ils sont, mais nous ne la connaissons pas : nous n'avons que des informations partielles. Chaque formule qu'on sait vraie **élimine** les valuations qui la rendent fausse ; il reste l'ensemble des modèles de ce qu'on sait. Quand il n'en reste aucun, l'information est incohérente ; quand il en reste exactement un, on connaît le monde ; une formule est conséquence de ce qu'on sait exactement quand elle est vraie dans tous les mondes qui restent.",
        },
        {
          b: "ex",
          titre: "huit mondes, puis six, puis deux",
          t: [
            "Avec les trois lettres $p$, $q$, $r$, il y a huit valuations. La donnée $p ∨ q$ élimine celles où $p$ et $q$ sont faux : deux valuations ($r$ libre), il en reste six. Ajouter $¬p$ élimine les quatre valuations où $p$ est vrai (elles rendaient toutes $p ∨ q$ vraie) : il en reste deux, celles où $p$ est faux, $q$ vrai, $r$ libre.",
            "Sur ces deux mondes, $q$ est vraie : $p ∨ q, ¬p ⊨ q$ (le syllogisme disjonctif). En revanche $r$ n'est vraie que dans l'un des deux : on ne sait rien de $r$.",
          ],
        },
        {
          b: "ex",
          titre: "cinq clauses sans modèle, sans table",
          t: [
            "Montrons qu'aucune valuation ne satisfait à la fois $p ∨ q ∨ ¬r$, $q ∨ r$, $¬p ∨ ¬q ∨ r$, $¬p ∨ ¬r$ et $p ∨ ¬q$. On raisonne par cas, et dans chaque cas une clause est fausse.",
            "**$p$ vrai.** Si $r$ est vrai, $¬p ∨ ¬r$ est fausse. Si $r$ est faux et $q$ vrai, $¬p ∨ ¬q ∨ r$ est fausse. Si $r$ et $q$ sont faux, $q ∨ r$ est fausse.",
            "**$p$ faux.** Si $q$ est vrai, $p ∨ ¬q$ est fausse. Si $q$ est faux et $r$ vrai, $p ∨ q ∨ ¬r$ est fausse. Si $q$ et $r$ sont faux, $q ∨ r$ est fausse.",
            "Les six sous-cas échouent : l'ensemble est insatisfiable, donc il entraîne $⊥$. La méthode des arbres ou la résolution retrouveront ce résultat mécaniquement.",
          ],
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
    {
      id: "langue",
      titre: "La conséquence dans la langue : cas, possibilité, force",
      blocs: [
        {
          b: "p",
          t: "On parle aussi de conséquence et d'équivalence entre des phrases du français, hors de tout calcul. Les définitions sont les mêmes ; la notion de **cas** (situation possible) tient la place de la valuation.",
        },
        {
          b: "def",
          titre: "cas",
          t: "Dire qu'une phrase B est conséquence des phrases A₁, …, Aₙ, c'est dire qu'il n'existe **aucun cas** où tous les Aᵢ sont vrais sans que B le soit. Cette définition reste provisoire tant qu'on n'a pas dit ce qu'est un cas : en logique propositionnelle, c'est une valuation ; au premier ordre, une structure ; en logique modale, un monde d'un modèle ; pour une phrase du français, une situation possible, ce qui rend le jugement plus délicat.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Argument valide", t: "Dans **tous** les cas, si les prémisses sont vraies, la conclusion l'est." },
            { titre: "Vérité nécessaire", t: "Vraie dans **tous** les cas (en propositionnelle : une tautologie)." },
            { titre: "Fausseté nécessaire", t: "Fausse dans **tous** les cas (une contradiction)." },
            { titre: "Contingente", t: "Vraie dans **au moins un** cas et fausse dans **au moins un** cas." },
            { titre: "Nécessairement équivalentes", t: "Même valeur de vérité dans **chaque** cas : elles ne peuvent pas diverger." },
            { titre: "Conjointement possibles", t: "Toutes vraies dans **un même** cas au moins : l'ensemble est satisfiable." },
          ],
        },
        {
          b: "p",
          t: "La clé de lecture tient en deux expressions : « dans **tous** les cas » (validité, nécessité, équivalence) et « dans **au moins un** cas » (contingence, possibilité). Les définitions de la validité, de la tautologie et de la contingence ont été données plus haut ; seules sont nouvelles ici l'équivalence nécessaire et la possibilité conjointe, vues du côté des phrases.",
        },
        {
          b: "ex",
          titre: "deux phrases contingentes, nécessairement équivalentes",
          t: "« Luc est arrivé après Léa » et « Léa est arrivée avant Luc » sont toutes deux **contingentes** : elles auraient pu être fausses. Mais aucun cas ne rend l'une vraie et l'autre fausse : elles sont nécessairement équivalentes. L'équivalence n'a donc rien à voir avec la nécessité de chaque phrase.",
        },
        {
          b: "rem",
          titre: "la paraphrase",
          t: "Dans la langue, l'équivalence est la **paraphrase** : « il procrastine » et « il remet tout au lendemain » sont vraies dans les mêmes situations. Pour le vérifier, on cherche une situation où l'une est vraie et l'autre fausse ; si on n'en trouve pas, ce sont des paraphrases. Un mot paraphrasable est, en principe, éliminable : on pourrait supprimer « procrastiner » du vocabulaire sans que la langue perde le pouvoir d'énoncer des vérités (elle perdrait en concision et en élégance). Le même raisonnement vaut pour les connecteurs : un connecteur qu'on peut paraphraser par d'autres est éliminable (chapitre « Fonctions de vérité, connecteurs et circuits »).",
        },
        {
          b: "def",
          titre: "conjointement possibles",
          t: "Des phrases sont **conjointement possibles** (ou compatibles) quand il existe un cas où elles sont toutes vraies : c'est la satisfiabilité de l'ensemble. Par exemple $p ∨ q$ et $¬p$ le sont ($p$ faux, $q$ vrai) ; $p$ et $¬p$ ne le sont pas.",
        },
        {
          b: "ex",
          titre: "girafes, gorilles et martiens",
          t: [
            "(G1) Le zoo abrite au moins quatre girafes. (G2) Il abrite exactement sept gorilles. (G3) Il abrite au plus deux martiens. (G4) Toute girafe du zoo est martienne.",
            "G1 et G4 donnent au moins quatre martiens, ce qui contredit G3 : {G1, G3, G4} est conjointement impossible, donc aussi {G1, G2, G3, G4}. Un ensemble impossible le reste quand on lui ajoute des phrases (c'est la monotonie, vue en cas). En revanche {G2, G3, G4} est possible : un zoo sans girafe.",
          ],
        },
        {
          b: "piege",
          titre: "fixe le sens des mots avant de décider d'une possibilité conjointe",
          t: "Les phrases « tout homme est mortel », « Socrate est un homme » et « Socrate ne mourra jamais » sont-elles conjointement possibles ? Tout dépend du sens de « mortel ». S'il veut dire « capable de mourir », oui : un homme capable de mourir peut ne jamais mourir (un cas où Socrate est protégé de tout danger). S'il veut dire « mourra un jour », non : la première et la deuxième donnent que Socrate mourra, ce qui contredit la troisième.",
        },
        {
          b: "h",
          t: "Plus fort, plus faible",
        },
        {
          b: "def",
          titre: "énoncé plus fort, plus faible",
          t: "Un énoncé $φ$ est **plus fort** qu'un énoncé $ψ$ quand $φ ⊨ ψ$ sans que $ψ ⊨ φ$ ; $ψ$ est alors **plus faible**. « Il pleut à verse » est plus fort que « il pleut » ; $p ∧ q$ est plus fort que $p$, qui est plus fort que $p ∨ q$. En termes de mondes : plus un énoncé est fort, moins il a de modèles.",
        },
        {
          b: "ex",
          titre: "affaiblir en ajoutant une disjonction",
          t: "De $p ∧ q$ on tire $p ∨ q$ ; plus généralement $p ∧ q ⊨ p ∨ r$ pour **toute** formule $r$, car $p$ suffit à rendre $p ∨ r$ vraie. La réciproque échoue : $p ∨ r$ n'entraîne pas $p ∧ q$. Ainsi $p ∧ q ⊨ p ∨ q$ sans que $p ∨ q ⊨ p ∧ q$ (voir l'exemple du biconditionnel plus haut).",
        },
        {
          b: "p",
          t: "Cela guide la preuve : prouver un énoncé **plus fort** que celui qu'on demande suffit, puisqu'on en déduit l'autre ; prouver un énoncé plus faible ne suffit pas.",
        },
        {
          b: "retenir",
          t: [
            "Conséquence, nécessité, équivalence : « dans tous les cas » ; contingence, possibilité conjointe : « dans au moins un cas ».",
            "Deux phrases peuvent être contingentes et nécessairement équivalentes.",
            "Un ensemble conjointement impossible le reste quand on lui ajoute des phrases.",
            "$φ$ est plus forte que $ψ$ quand $φ ⊨ ψ$ et $ψ ⊭ φ$.",
          ],
        },
      ],
    },
    {
      id: "methode",
      titre: "Quel outil pour quelle question ?",
      blocs: [
        {
          b: "p",
          t: "Pour chaque question sur une formule ou un argument, on dispose de deux sortes de certificats : un certificat **positif** (qui prouve) et un certificat **négatif** (qui réfute). Les tables de vérité sont mécaniques mais deviennent énormes dès quelques lettres ; une dérivation (chapitres sur la déduction naturelle, les séquents…) est souvent plus courte. Mais une dérivation ne peut jamais établir un énoncé **négatif** : l'absence de preuve ne prouve pas qu'il n'existe aucune preuve, on ne sait pas si on n'a simplement pas su la trouver. Pour un énoncé négatif, on exhibe un contre-exemple : une ligne de table.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tautologie", t: "Prouver : dériver la formule sans prémisse, ou table sans ligne fausse. Réfuter : une ligne fausse." },
            { titre: "Contradiction", t: "Prouver : dériver $⊥$ de la formule, ou table sans ligne vraie. Réfuter : une ligne vraie." },
            { titre: "Contingence", t: "Une ligne vraie **et** une ligne fausse. Une dérivation n'y suffit pas : il faudrait établir deux énoncés négatifs (ni tautologie, ni contradiction)." },
            { titre: "Équivalence", t: "Prouver : dériver chacune de l'autre, ou chaîne d'équivalences. Réfuter : une ligne où elles diffèrent." },
            { titre: "Consistance d'un ensemble", t: "Prouver : une ligne où toutes les formules sont vraies. Réfuter : dériver $⊥$ des formules." },
            { titre: "Validité d'un argument", t: "Prouver : dériver la conclusion des prémisses. Réfuter : une ligne où les prémisses sont vraies et la conclusion fausse." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Pour établir un énoncé positif, une preuve ou une table complète.",
            "Pour établir un énoncé négatif, un contre-exemple : aucune preuve ne prouve qu'aucune preuve n'existe.",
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
      id: "n01",
      niveau: 1,
      notions: ["transmission"],
      type: "vraifaux",
      affirmation: "Si la conclusion d'un argument valide est fausse, alors l'une au moins de ses prémisses est fausse.",
      juste: true,
      pourquoi: "Un argument valide n'a aucune situation où les prémisses sont toutes vraies et la conclusion fausse. Dans une situation où la conclusion est fausse, les prémisses ne peuvent donc pas être toutes vraies : l'une au moins est fausse (c'est la contraposée de la définition, le modus tollens généralisé).",
    },
    {
      id: "n02",
      niveau: 1,
      notions: ["transmission"],
      type: "vraifaux",
      affirmation: "Un argument valide a toujours une conclusion vraie.",
      juste: false,
      pourquoi: "La validité dit seulement que la vérité des prémisses passe à la conclusion. Avec des prémisses fausses, la conclusion d'un argument valide peut être fausse : $p → q, p ⊨ q$ est valide, et sous $p$ faux, $q$ faux la conclusion est fausse.",
    },
    {
      id: "n03",
      niveau: 1,
      notions: ["notations"],
      type: "qcm",
      question: "Comment se nomme et se lit le signe $⊢$ ?",
      options: [
        { t: "Turnstile (barre simple) : « prouve », « permet de démontrer ».", juste: true, pourquoi: "La barre simple note la dérivabilité, c'est-à-dire l'existence d'une démonstration dans un système de preuve." },
        { t: "Double turnstile (barres doubles) : « entraîne ».", pourquoi: "C'est le nom du signe $⊨$, qui parle de vérité (sémantique) et non de démonstration." },
        { t: "Un connecteur qu'on lit « donc » et qu'on écrit dans les formules.", pourquoi: "$⊢$ est un signe du métalangage : « $p ⊢ q$ » n'est pas une formule et n'a pas de table de vérité." },
      ],
    },
    {
      id: "n04",
      niveau: 1,
      notions: ["notations"],
      type: "vraifaux",
      affirmation: "Quand il n'y a qu'une prémisse, on peut écrire $φ ⊨ ψ$ au lieu de ${φ} ⊨ ψ$.",
      juste: true,
      pourquoi: "C'est la convention de la prémisse unique : on omet les accolades. Elle vaut aussi pour $⊢$.",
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
      id: "n05",
      niveau: 2,
      notions: ["mondes"],
      type: "vraifaux",
      affirmation: "Ajouter une formule à une base de connaissances ne peut jamais faire augmenter le nombre de ses modèles.",
      juste: true,
      pourquoi: "Chaque formule ajoutée élimine les valuations qui la falsifient et n'en crée aucune : le nombre de modèles reste égal ou diminue (c'est la monotonie vue en mondes possibles).",
    },
    {
      id: "n06",
      niveau: 2,
      notions: ["mondes"],
      type: "nombre",
      question: "Sur les trois lettres $p$, $q$, $r$, combien de valuations sont des modèles de la base réduite à la seule formule $¬p ∨ q ∨ r$ ?",
      reponse: 7,
      pourquoi: "Il y a huit valuations. Une disjonction n'est fausse que si ses trois membres le sont : $¬p$ faux, $q$ faux, $r$ faux, c'est-à-dire $p$ vrai, $q$ faux, $r$ faux, une seule valuation. Il reste 8 − 1 = 7 modèles.",
    },
    {
      id: "n07",
      niveau: 2,
      notions: ["inferer"],
      type: "vraifaux",
      affirmation: "La phrase « le ciel est bleu » implique logiquement la phrase « Socrate est sage ».",
      juste: false,
      pourquoi: "Il y a une situation possible où le ciel est bleu et où Socrate n'est pas sage. Le conditionnel « si le ciel est bleu, alors Socrate est sage » peut être vrai (dans la situation actuelle, si les deux le sont), mais il ne s'agit pas d'une implication logique entre les deux phrases.",
    },
    {
      id: "n08",
      niveau: 2,
      notions: ["inferer"],
      type: "qcm",
      question: "Tu acceptes « si $p$ alors $q$ » et « $p$ ». Que demande la raison ?",
      options: [
        { t: "D'accepter $q$, ou d'abandonner l'une des deux prémisses.", juste: true, pourquoi: "Inférer est un acte de l'esprit : l'implication logique $p → q, p ⊨ q$ exclut seulement de tenir ensemble les trois affirmations $p → q$, $p$ et $¬q$." },
        { t: "D'inférer $q$ sans autre choix possible.", pourquoi: "On peut aussi, devant une conséquence qu'on tient pour fausse, rejeter une prémisse : c'est le raisonnement du chercheur dont l'hypothèse entraîne une fausseté." },
        { t: "D'accepter $¬q$.", pourquoi: "Ce serait accepter l'opposé de ce que les prémisses entraînent." },
      ],
    },
    {
      id: "n09",
      niveau: 2,
      notions: ["langue"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces paires de phrases sont nécessairement équivalentes ?",
      options: [
        { t: "« Jean a épousé Marie » et « Marie a épousé Jean ».", juste: true, pourquoi: "Même contenu, ordre inversé : aucune situation ne rend l'une vraie et l'autre fausse." },
        { t: "« Jean est plus grand que Marie » et « Marie est plus petite que Jean ».", juste: true, pourquoi: "Ce sont deux manières de dire la même relation." },
        { t: "« Tous les mammifères vivent dans l'eau » et « les baleines vivent dans l'eau ».", pourquoi: "La première entraîne la seconde (les baleines sont des mammifères), pas l'inverse : la seconde est plus faible." },
        { t: "« Paris est la capitale de la France » et « Paris est en France ».", pourquoi: "Paris pourrait être en France sans en être la capitale : la première est plus forte." },
      ],
    },
    {
      id: "n10",
      niveau: 2,
      notions: ["notations"],
      type: "vraifaux",
      affirmation: "Dire qu'une formule $φ$ entraîne $⊥$ ($φ ⊨ ⊥$) revient à dire que $φ$ est une contradiction.",
      juste: true,
      pourquoi: "$φ ⊨ ⊥$ veut dire que toute valuation qui rend $φ$ vraie rend $⊥$ vraie ; comme aucune ne rend $⊥$ vraie, aucune ne rend $φ$ vraie : $φ$ est fausse sous toute valuation.",
    },
    {
      id: "n11",
      niveau: 2,
      notions: ["choix-methode"],
      type: "qcm",
      question: "Tu veux montrer que $p → ¬p$ n'est pas une contradiction. Quel outil, et quel certificat ?",
      options: [
        { t: "Une table de vérité : la ligne $p$ faux rend $p → ¬p$ vraie.", juste: true, pourquoi: "Une formule vraie sous une valuation n'est pas une contradiction : un seul exemple suffit pour un énoncé négatif." },
        { t: "Une dérivation de $p → ¬p$ sans prémisse.", pourquoi: "$p → ¬p$ n'est pas une tautologie ; et surtout, une dérivation ne permettrait pas de conclure à une absence de preuve de $⊥$." },
        { t: "Une dérivation de $⊥$ à partir de $p → ¬p$.", pourquoi: "Elle n'existe pas puisque la formule est satisfiable, et l'échec à en trouver une ne prouverait rien." },
      ],
    },
    {
      id: "n12",
      niveau: 2,
      notions: ["plus-fort"],
      type: "qcm",
      question: "Parmi $p ∨ q$, $p$ et $p ∧ q$, laquelle est la plus forte ?",
      options: [
        { t: "$p ∧ q$", juste: true, pourquoi: "$p ∧ q ⊨ p$ et $p ⊨ p ∨ q$, sans réciproque : elle a le moins de modèles." },
        { t: "$p$", pourquoi: "$p ∧ q$ entraîne $p$ sans que $p$ entraîne $p ∧ q$ : $p$ est plus faible que $p ∧ q$." },
        { t: "$p ∨ q$", pourquoi: "C'est la plus faible : elle est conséquence des deux autres." },
      ],
    },
    {
      id: "n13",
      niveau: 2,
      notions: ["plus-fort", "consequence-def"],
      type: "validite",
      premisses: ["p ∧ q"],
      conclusion: "p ∨ r",
      explication: "Si $p ∧ q$ est vraie, $p$ l'est, donc $p ∨ r$ aussi, quelle que soit $r$ : c'est l'affaiblissement par une disjonction.",
    },
    {
      id: "n14",
      niveau: 2,
      notions: ["congruence", "remplacement"],
      type: "equivalence",
      a: "(p ∧ q) → r",
      b: "(q ∧ p) → r",
      explication: "$p ∧ q ≡ q ∧ p$ (commutativité) ; comme $≡$ est une congruence, on peut remplacer l'antécédent par son équivalente à l'intérieur du conditionnel.",
    },
    {
      id: "n15",
      niveau: 2,
      notions: ["congruence"],
      type: "vraifaux",
      affirmation: "Si $φ ≡ ψ$, alors $¬φ ≡ ¬ψ$.",
      juste: true,
      pourquoi: "Sous toute valuation, $φ$ et $ψ$ ont la même valeur, donc leurs négations aussi : c'est un cas de la congruence.",
    },
    {
      id: "n16",
      niveau: 2,
      notions: ["etiquettes"],
      type: "qcm",
      question: "Quelle étiquette justifie le pas $p ∨ (p ∧ q) ≡ p$ ?",
      options: [
        { t: "Abs (absorption)", juste: true, pourquoi: "On retrouve la forme $p ∨ (p ∧ q)$ : le terme le plus faible est englouti." },
        { t: "Id (idempotence)", pourquoi: "L'idempotence concerne $p ∨ p$ ou $p ∧ p$ ; ici le second membre est $p ∧ q$." },
        { t: "Simp (simplification)", pourquoi: "Simp suppose une tautologie ou une contradiction de la forme $q ∨ ¬q$ ou $q ∧ ¬q$." },
        { t: "DeM (De Morgan)", pourquoi: "Aucune négation n'est en jeu." },
      ],
    },
    {
      id: "n17",
      niveau: 2,
      notions: ["etiquettes"],
      type: "qcm",
      question: "Quelle étiquette justifie le pas $p ∧ (q ∨ ¬q) ≡ p$ ?",
      options: [
        { t: "Simp (simplification)", juste: true, pourquoi: "$q ∨ ¬q$ est une tautologie, neutre pour $∧$." },
        { t: "Abs (absorption)", pourquoi: "L'absorption demande que $p$ apparaisse dans les deux termes : $p ∧ (p ∨ q)$." },
        { t: "Dist (distributivité)", pourquoi: "On pourrait distribuer, mais le pas direct est la simplification par la tautologie." },
        { t: "DN (double négation)", pourquoi: "Aucune négation n'est supprimée." },
      ],
    },
    {
      id: "n18",
      niveau: 2,
      notions: ["proprietes"],
      type: "vraifaux",
      affirmation: "Un argument valide peut devenir invalide quand on lui ajoute une prémisse.",
      juste: false,
      pourquoi: "C'est la monotonie : une valuation qui satisfait toutes les prémisses d'origine et une de plus les satisfait en particulier toutes les anciennes. Aucun contre-exemple n'apparaît.",
    },
    {
      id: "n19",
      niveau: 2,
      notions: ["proprietes"],
      type: "vraifaux",
      affirmation: "Un argument invalide peut devenir valide quand on lui ajoute une prémisse.",
      juste: true,
      pourquoi: "Par exemple $p → q, q ⊭ p$ (contre-exemple : $p$ faux, $q$ vrai), mais $p → q, q, q → p ⊨ p$. Ajouter une prémisse écarte des contre-exemples.",
    },
    {
      id: "n20",
      niveau: 2,
      notions: ["equivalence", "contre-exemple"],
      type: "validite",
      premisses: ["p ∨ q"],
      conclusion: "p ∧ q",
      explication: "L'équivalence de $p ∧ q$ et $p ∨ q$ échoue : $p ∧ q ⊨ p ∨ q$, mais $p ∨ q ⊭ p ∧ q$ (contre-exemple : $p$ vrai, $q$ faux).",
    },
    {
      id: "n21",
      niveau: 2,
      notions: ["langue"],
      type: "vraifaux",
      affirmation: "Pour vérifier que deux phrases sont des paraphrases l'une de l'autre, on cherche une situation où l'une est vraie et l'autre fausse ; si on n'en trouve pas, ce sont des paraphrases.",
      juste: true,
      pourquoi: "C'est le contre-exemple appliqué à l'équivalence : deux phrases équivalentes sont vraies dans les mêmes situations, donc aucune situation ne les sépare.",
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
      id: "n22",
      niveau: 3,
      notions: ["regles-derivation"],
      type: "vraifaux",
      affirmation: "Si $Δ ⊢ φ$ et $Δ ⊢ ψ$ (dérivabilité dans un système de preuve usuel), alors $Δ ⊢ φ ∧ ψ$.",
      juste: true,
      pourquoi: "C'est la règle « ET » pour $⊢$ : on rassemble deux dérivations (introduction de la conjonction). Elle a la même forme que la règle de $⊨$.",
    },
    {
      id: "n23",
      niveau: 3,
      notions: ["regles-derivation"],
      type: "vraifaux",
      affirmation: "Si $Γ ⊨ φ$ et $φ ⊨ ψ$, alors $Γ ⊨ ψ$.",
      juste: true,
      pourquoi: "C'est l'affaiblissement à droite : une valuation qui satisfait $Γ$ rend $φ$ vraie, donc $ψ$ vraie.",
    },
    {
      id: "n24",
      niveau: 3,
      notions: ["cn-cumulative"],
      type: "vraifaux",
      affirmation: "Si $Σ$ ⊆ $Δ$ ⊆ Cn($Σ$), alors Cn($Δ$) = Cn($Σ$).",
      juste: true,
      pourquoi: "Cn($Σ$) ⊆ Cn($Δ$) par monotonie ; et Cn($Δ$) ⊆ Cn(Cn($Σ$)) = Cn($Σ$) par monotonie et idempotence. C'est la cumulativité.",
    },
    {
      id: "n25",
      niveau: 3,
      notions: ["cn-cumulative", "explosion"],
      type: "vraifaux",
      affirmation: "Cn($Δ$) contient toutes les formules si et seulement si $Δ$ est incohérent.",
      juste: true,
      pourquoi: "Un ensemble incohérent entraîne tout (explosion). Réciproquement, si Cn($Δ$) contient $⊥$, alors $Δ ⊨ ⊥$ : aucune valuation ne satisfait $Δ$.",
    },
    {
      id: "n26",
      niveau: 3,
      notions: ["mondes"],
      type: "nombre",
      question: "Sur $p$, $q$, $r$, combien de valuations satisfont à la fois $¬p ∨ q ∨ r$ et $¬r$ ?",
      reponse: 3,
      pourquoi: "$¬r$ vrai fixe $r$ faux. Il reste $¬p ∨ q$, qui n'est fausse que pour $p$ vrai, $q$ faux : trois couples de valeurs de $p$ et $q$ conviennent : (F, F), (F, V), (V, V). Donc 3 modèles (contre 7 pour la première formule seule).",
    },
    {
      id: "n27",
      niveau: 3,
      notions: ["mondes", "consequence-def"],
      type: "nombre",
      question: "Sur $p$, $q$, $r$, combien de valuations satisfont à la fois $¬p ∨ q ∨ r$, $¬q$ et $p$ ?",
      reponse: 1,
      pourquoi: "$p$ vrai et $¬q$ vrai fixent $p$ vrai et $q$ faux ; alors $¬p ∨ q ∨ r$ se réduit à $r$ : $r$ doit être vrai. Un seul modèle, $p$ vrai, $q$ faux, $r$ vrai : on connaît le monde.",
    },
    {
      id: "n28",
      niveau: 3,
      notions: ["mondes", "coherence"],
      type: "qcm",
      question: "Dans l'exercice précédent, que devient la base ${¬p ∨ q ∨ r, ¬q, p}$ si on lui ajoute $¬r$ ?",
      options: [
        { t: "Elle n'a plus aucun modèle : elle est incohérente et entraîne toute formule.", juste: true, pourquoi: "Le seul modèle de la base avait $r$ vrai ; $¬r$ l'élimine. Il ne reste aucun monde possible, donc la base entraîne tout (explosion)." },
        { t: "Elle a deux modèles.", pourquoi: "Ajouter une formule n'augmente jamais le nombre de modèles : on partait d'un seul." },
        { t: "Elle garde son modèle et en gagne un autre.", pourquoi: "Un modèle de la nouvelle base serait un modèle de l'ancienne ; or celle-ci n'en avait qu'un, qui rend $r$ vrai." },
      ],
    },
    {
      id: "n29",
      niveau: 3,
      notions: ["langue"],
      type: "vraifaux",
      affirmation: "Un ensemble de phrases qui contient une fausseté nécessaire peut être conjointement possible.",
      juste: false,
      pourquoi: "Une fausseté nécessaire n'est vraie dans aucun cas : aucun cas ne rend donc toutes les phrases de l'ensemble vraies.",
    },
    {
      id: "n30",
      niveau: 3,
      notions: ["langue"],
      type: "vraifaux",
      affirmation: "Un ensemble conjointement impossible peut contenir une vérité nécessaire.",
      juste: true,
      pourquoi: "{« il pleut ou il ne pleut pas », « il pleut et il ne pleut pas »} : la première est une vérité nécessaire, la seconde une fausseté nécessaire ; aucun cas ne les rend vraies ensemble.",
    },
    {
      id: "n31",
      niveau: 3,
      notions: ["langue"],
      type: "vraifaux",
      affirmation: "Deux phrases nécessairement équivalentes peuvent être l'une nécessaire et l'autre contingente.",
      juste: false,
      pourquoi: "Elles ont la même valeur de vérité dans chaque cas : si l'une est vraie dans tous les cas, l'autre aussi. Elles ont le même statut.",
    },
    {
      id: "n32",
      niveau: 3,
      notions: ["langue", "transmission"],
      type: "vraifaux",
      affirmation: "Un argument valide dont toutes les prémisses sont des vérités nécessaires peut avoir une conclusion contingente.",
      juste: false,
      pourquoi: "Dans chaque cas, les prémisses sont vraies ; la validité donne alors la conclusion vraie dans chaque cas : c'est une vérité nécessaire.",
    },
    {
      id: "n33",
      niveau: 3,
      notions: ["equivalence", "equiv-bicond"],
      type: "vraifaux",
      affirmation: "Si $φ$ et $ψ$ sont équivalentes, alors $φ ↔ ψ$ est une tautologie.",
      juste: true,
      pourquoi: "Équivalentes veut dire même valeur sous toute valuation, donc $φ ↔ ψ$ est vraie sous toute valuation.",
    },
    {
      id: "n34",
      niveau: 3,
      notions: ["deduction-semantique"],
      type: "vraifaux",
      affirmation: "Si $(φ ∧ ψ) → χ$ n'est ni une tautologie ni une contradiction, alors $φ, ψ ⊨ χ$.",
      juste: false,
      pourquoi: "$φ, ψ ⊨ χ$ équivaut à ce que $(φ ∧ ψ) → χ$ soit une tautologie (déduction sémantique) ; une formule contingente n'en est pas une, donc la conséquence échoue.",
    },
    {
      id: "n35",
      niveau: 3,
      notions: ["explosion"],
      type: "vraifaux",
      affirmation: "Si $φ$ est une contradiction, alors $φ, ψ ⊨ χ$ pour toutes formules $ψ$ et $χ$.",
      juste: true,
      pourquoi: "Aucune valuation ne rend $φ$ vraie : la condition « toute valuation qui satisfait $φ$ et $ψ$ satisfait $χ$ » est vérifiée à vide (explosion).",
    },
    {
      id: "n36",
      niveau: 3,
      notions: ["explosion", "consequence-def"],
      type: "vraifaux",
      affirmation: "Si $χ$ est une tautologie, alors $φ, ψ ⊨ χ$ pour toutes formules $φ$ et $ψ$.",
      juste: true,
      pourquoi: "$χ$ est vraie sous toutes les valuations, en particulier sous celles qui satisfont $φ$ et $ψ$.",
    },
    {
      id: "n37",
      niveau: 3,
      notions: ["langue"],
      type: "qcm",
      plusieurs: true,
      question: "(G1) Le zoo abrite au moins quatre girafes. (G2) Il abrite exactement sept gorilles. (G3) Il abrite au plus deux martiens. (G4) Toute girafe du zoo est martienne. Lesquels de ces ensembles sont conjointement possibles ?",
      options: [
        { t: "{G2, G3, G4}", juste: true, pourquoi: "Un zoo sans girafe, avec sept gorilles et au plus deux martiens, convient." },
        { t: "{G1, G4}", juste: true, pourquoi: "Quatre girafes, toutes martiennes : possible tant qu'on n'impose pas de limite aux martiens." },
        { t: "{G1, G3}", juste: true, pourquoi: "Quatre girafes qui ne sont pas martiennes, et au plus deux martiens : possible." },
        { t: "{G1, G3, G4}", pourquoi: "G1 et G4 donnent au moins quatre martiens, ce que G3 interdit." },
        { t: "{G1, G2, G3, G4}", pourquoi: "Il contient {G1, G3, G4}, déjà impossible : on n'y gagne rien en ajoutant G2." },
      ],
    },
    {
      id: "n38",
      niveau: 3,
      notions: ["choix-methode"],
      type: "qcm",
      question: "Pour établir que $¬(p ∨ q)$ n'est pas équivalente à $p ∧ q$, quel certificat convient ?",
      options: [
        { t: "Une ligne de table où elles diffèrent : $p$ faux, $q$ faux donne $¬(p ∨ q)$ vrai et $p ∧ q$ faux.", juste: true, pourquoi: "Un énoncé négatif s'établit par un contre-exemple : une valuation qui sépare les deux formules." },
        { t: "Une chaîne d'équivalences qui part de $¬(p ∨ q)$.", pourquoi: "Une chaîne prouve une équivalence ; elle ne peut pas prouver qu'il n'y en a pas." },
        { t: "L'absence de dérivation de $p ∧ q$ à partir de $¬(p ∨ q)$.", pourquoi: "Ne pas trouver de preuve ne prouve pas qu'il n'y en a pas." },
      ],
    },
    {
      id: "n39",
      niveau: 3,
      notions: ["choix-methode"],
      type: "qcm",
      question: "Pour montrer que $p → (q → p)$ est une tautologie, quels certificats conviennent ?",
      plusieurs: true,
      options: [
        { t: "Une table de vérité à quatre lignes, sans ligne fausse.", juste: true, pourquoi: "Un énoncé positif s'établit par la table complète." },
        { t: "Une dérivation de la formule sans prémisse.", juste: true, pourquoi: "Une preuve (par exemple en deux introductions de l'implication) établit aussi un énoncé positif." },
        { t: "Une ligne de table où la formule est vraie.", pourquoi: "Une ligne vraie montre seulement qu'elle est satisfiable, pas qu'elle est valide." },
      ],
    },
    {
      id: "n40",
      niveau: 3,
      notions: ["plus-fort"],
      type: "vraifaux",
      affirmation: "Pour prouver un énoncé $ψ$, il suffit de prouver un énoncé $φ$ plus fort que $ψ$.",
      juste: true,
      pourquoi: "$φ$ plus fort que $ψ$ signifie $φ ⊨ ψ$ : une fois $φ$ établi, $ψ$ en découle. La réciproque (prouver un énoncé plus faible) ne suffit pas.",
    },
    {
      id: "n41",
      niveau: 3,
      notions: ["consequence-def", "explosion"],
      type: "statut",
      formule: "((p ∧ q) ∧ (¬p ∨ ¬q)) → p",
      explication: "Un circuit à deux interrupteurs : la lampe $L2$ brille si $p ∧ q$, la lampe $L3$ si $¬p ∨ ¬q$, la lampe $L1$ si $p$. La conjecture « si $L2$ et $L3$ brillent, alors $L1$ brille » est vraie **à vide** : $L2$ et $L3$ ne brillent jamais ensemble (l'antécédent est une contradiction).",
    },
    {
      id: "n42",
      niveau: 3,
      notions: ["contre-exemple", "consequence-def"],
      type: "qcm",
      plusieurs: true,
      question: "Deux interrupteurs $p$ et $q$ (V : en haut). La lampe $L1$ brille si $p$ ; $L2$ si $p ∧ q$ ; $L3$ si $¬p ∨ ¬q$. Quelles conjectures sont vraies pour les quatre situations ?",
      options: [
        { t: "Si $L2$ brille, alors $L1$ brille.", juste: true, pourquoi: "Quand $p ∧ q$ est vraie, $p$ l'est : aucun contre-exemple." },
        { t: "Si $L1$ brille, alors $L2$ brille.", pourquoi: "Contre-exemple : $p$ vrai, $q$ faux ($L1$ brille, $L2$ non)." },
        { t: "Si $L2$ brille, alors $L3$ brille.", pourquoi: "Contre-exemple : $p$ et $q$ vrais ($L2$ brille, $L3$ non)." },
        { t: "Si $L2$ et $L3$ brillent, alors $L1$ brille.", juste: true, pourquoi: "$L2$ et $L3$ ne brillent jamais ensemble : aucune situation ne contredit la conjecture, qui est vraie à vide." },
      ],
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
      id: "n43",
      niveau: 4,
      notions: ["coherence", "explosion", "mondes"],
      type: "validite",
      premisses: ["p ∨ q ∨ ¬r", "q ∨ r", "¬p ∨ ¬q ∨ r", "¬p ∨ ¬r", "p ∨ ¬q"],
      conclusion: "⊥",
      explication: "L'ensemble de ces cinq clauses est insatisfiable : par cas sur $p$ puis sur $r$ ou $q$, chaque sous-cas falsifie l'une des clauses. Il entraîne donc $⊥$.",
    },
    {
      id: "n44",
      niveau: 4,
      notions: ["coherence"],
      type: "vraifaux",
      affirmation: "Pour un système de preuve correct et complet, un ensemble de formules est satisfiable si et seulement si on n'y démontre pas $⊥$.",
      juste: true,
      pourquoi: "Satisfiable est le sens sémantique de « cohérent », « ne démontre pas $⊥$ » le sens syntaxique : leur équivalence est le théorème de complétude (sens syntaxique ⇒ sémantique) combiné à la correction (sens sémantique ⇒ syntaxique).",
    },
    {
      id: "n45",
      niveau: 4,
      notions: ["langue"],
      type: "qcm",
      plusieurs: true,
      question: "(M1) Tout homme est mortel. (M2) Socrate est un homme. (M3) Socrate ne mourra jamais. (M4) Socrate est mortel. On prend « mortel » au sens « mourra un jour ». Lesquels de ces ensembles sont conjointement possibles ?",
      options: [
        { t: "{M2, M3}", juste: true, pourquoi: "Un homme qui ne mourra jamais ne contredit pas, en soi, qu'il soit un homme : rien n'impose M1." },
        { t: "{M1, M4}", juste: true, pourquoi: "Tout homme mourra un jour et Socrate mourra un jour : cohérent." },
        { t: "{M1, M2, M3}", pourquoi: "M1 et M2 donnent que Socrate mourra un jour ; M3 le contredit." },
        { t: "{M2, M3, M4}", pourquoi: "M3 (ne mourra jamais) contredit M4 (mourra un jour)." },
        { t: "{M1, M2, M3, M4}", pourquoi: "Il contient {M3, M4}, déjà impossible." },
      ],
      explication: "Au sens « capable de mourir », les cinq ensembles seraient possibles : un homme capable de mourir peut ne jamais mourir. Il faut fixer le sens des mots avant de décider.",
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
