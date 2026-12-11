import type { Chapitre } from "../types";

export const metalangage: Chapitre = {
  id: "metalangage",
  titre: "Langage et métalangage",
  resume: "Parler des formules au lieu de les employer : usage et mention, ⊢ et ⊨, ce qu'est un système formel, et ce qu'on peut démontrer sur lui.",
  notions: [
    { id: "langage-objet", nom: "Langage-objet et métalangage" },
    { id: "usage-mention", nom: "Usage et mention, guillemets, convention T de Tarski" },
    { id: "systeme-formel", nom: "Système formel : alphabet, formules, axiomes, règles" },
    { id: "derivation", nom: "Dérivation, théorème, dérivation à partir d'hypothèses" },
    { id: "effectivite", nom: "Décidabilité des formules, des axiomes et des preuves" },
    { id: "semi-decidabilite", nom: "L'ensemble des théorèmes : semi-décidabilité et décision" },
    { id: "fleches", nom: "Les deux conséquences : ⊢ et ⊨" },
    { id: "proprietes-conseq", nom: "Propriétés structurelles de la conséquence" },
    { id: "coherence", nom: "Cohérence et satisfiabilité" },
    { id: "syntaxe-semantique", nom: "Syntaxe et sémantique" },
    { id: "metatheoremes", nom: "Métathéorèmes ; règles dérivées et règles admissibles" },
    { id: "recurrence-formules", nom: "Récurrence sur les formules" },
    { id: "recurrence-demos", nom: "Récurrence sur les démonstrations" },
    { id: "lexique-meta", nom: "Lexique des signes du métalangage (⊢, ⊨, ⇒, ≡, :=, □)" },
  ],
  sections: [
    {
      id: "deux-niveaux",
      titre: "Deux niveaux de langage",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici, tu as **employé** la logique : tu as écrit des formules, tu as calculé leur valeur, tu as construit des preuves. Ce chapitre ouvre la métathéorie, qui change de point de vue : on prend le calcul logique lui-même pour objet d'étude, et on démontre des théorèmes *sur* lui. Pour le faire sans confusion, il faut d'abord ranger les langues qu'on parle.",
        },
        {
          b: "def",
          titre: "langage-objet et métalangage",
          t: [
            "Le **langage-objet** est le langage qu'on étudie : ici, celui du premier ordre `po`, fait de prédicats comme $Fx$ ou $R(x, y)$, de constantes, de fonctions, de l'identité, des connecteurs et des quantificateurs $∀$ et $∃$. Ses phrases sont des formules.",
            "Le **métalangage** est le langage dans lequel on parle du langage-objet : du français, enrichi de notations mathématiques et de lettres qui désignent des formules ou des ensembles de formules. Ses phrases sont les théorèmes, les définitions et les raisonnements de ce cours.",
          ],
        },
        {
          b: "ex",
          titre: "deux phrases, deux niveaux",
          t: [
            "« $∀x(Fx → Gx)$ » appartient au langage-objet : c'est une formule, qui parle (une fois interprétée) d'individus.",
            "« La formule $∀x(Fx → Gx)$ est une conséquence de $∀x(Fx ∧ Gx)$ » appartient au métalangage : elle ne parle pas d'individus mais de deux formules, et affirme un lien entre elles.",
          ],
        },
        {
          b: "p",
          t: "Le métalangage a ses propres symboles. Les lettres grecques $φ$, $ψ$, $χ$ désignent des formules quelconques (on les appelle des **métavariables** ou des lettres schématiques) ; $Γ$, $Δ$, $Σ$ désignent des ensembles de formules. Les signes $⊢$ et $⊨$ expriment des relations entre un ensemble de formules et une formule. Aucun de ces signes n'est un connecteur du langage-objet : on ne peut pas les enchâsser dans une formule, et « $Γ ⊢ φ$ » n'est ni vrai ni faux *dans* une structure, mais vrai ou faux tout court, comme une phrase d'arithmétique.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "$⊢$ et $⊬$",
              t: "$Γ ⊢ φ$ : dérivabilité dans un système (ce chapitre). Le même signe sépare aussi deux listes dans un séquent $Γ ⊢ Δ$, objet qu'on peut écrire sans le démontrer (chapitre « Le calcul des séquents » de la logique propositionnelle), et note, dans $S ⊢ □$, la réfutation d'un ensemble de clauses par résolution. $⊬$ nie l'existence de la preuve."
            },
            {
              titre: "$⊨$ et $⊭$",
              t: "La vérité à la place de la preuve : $v ⊨ φ$, $Γ ⊨ φ$ et $⊨ φ$ en logique propositionnelle (chapitre « Conséquence et équivalence »), *M ⊨ φ[g]*, *M ⊨ φ* et $Γ ⊨ φ$ au premier ordre (chapitre « Structures et vérité »)."
            },
            {
              titre: "⇒ et ⇔ (aussi ⟹ et ⟺)",
              t: "Le « implique » et le « si et seulement si » du métalangage, entre deux énoncés *sur* les formules. Dans une preuve d'équivalence, (⇒) et (⇐) désignent les deux sens à démontrer. Voir le chapitre « Conséquence et équivalence » ; à ne pas confondre avec les connecteurs $→$ et $↔$."
            },
            {
              titre: "≡ : trois emplois",
              t: "Équivalence logique de deux formules ; α-équivalence (≡_α, relation syntaxique) ; équivalence élémentaire de deux structures. Voir le chapitre « Structures et vérité » et le chapitre « Théories et modèles » de la logique des prédicats. Chez Russell et Whitehead, ≡ est même le connecteur du biconditionnel."
            },
            {
              titre: "=, :=, ≝ et ↦",
              t: "= est l'égalité entre objets ; := et ≝ introduisent une définition ou une valeur ; ↦ décrit ce que devient un élément (« est envoyé sur »). Voir le chapitre « Variables libres et liées, substitution »."
            },
            {
              titre: "∈, ∉, ⊆, ⊇, ∪, ∅ et les accolades",
              t: "Les signes d'ensembles du métalangage, définis dans le chapitre « Le langage des propositions » (induction structurelle). Dans ce cours, ⊆ admet l'égalité et ⊂ note l'inclusion stricte."
            },
            {
              titre: "□ : trois sens à ne pas mélanger",
              t: "Clause vide en résolution ; opérateur de nécessité en logique modale ; prouvabilité dans « La logique de la prouvabilité » (□A : A est démontrable dans PA)."
            }
          ]
        },
        {
          b: "piege",
          titre: "→ n'est pas ⊢, ni ⊨",
          t: [
            "Le connecteur $→$ est un symbole du langage-objet : $φ → ψ$ est une formule, qui peut être vraie ou fausse selon la structure. Le signe $⊨$ appartient au métalangage : « $φ ⊨ ψ$ » est un énoncé *sur* $φ$ et $ψ$, qui dit que $ψ$ est vraie dans toute structure où $φ$ est vraie.",
            "Les deux sont liés (on le démontrera plus bas : $φ ⊨ ψ$ si et seulement si la formule $φ → ψ$ est valide), mais ils ne se confondent pas. Écrire « $P → Q ⊨ ¬Q → ¬P$ » est correct ; mettre un énoncé en $⊨$ dans l'antécédent d'une implication, comme « si ($p$ a pour conséquence $q$) alors $r$ » écrit avec des symboles, n'a aucun sens dans le langage-objet.",
          ],
        },
        {
          b: "h",
          t: "Usage et mention",
        },
        {
          b: "p",
          t: "Pour parler d'une formule, on a besoin d'un **nom** de cette formule. Le procédé le plus simple est celui du langage courant : on la cite entre guillemets. Dans « Paris est grande », le mot est employé (il désigne la ville) ; dans « “Paris” a cinq lettres », il est mentionné (on parle du mot). Le chapitre « Raisonner, argumenter, valider » l'a déjà montré ; on en tire ici les conséquences.",
        },
        {
          b: "ex",
          t: [
            "« “$Fa ∨ ¬Fa$” est une formule valide » : la formule est **mentionnée** ; la phrase est du métalangage.",
            "« $Fa ∨ ¬Fa$ » écrit seule, sans phrase autour, est **employée** : c'est une formule du langage-objet.",
            "« “$Fa ∨ ¬Fa$” contient six symboles » est une phrase vraie sur un objet syntaxique (on compte $F$, $a$, $∨$, $¬$, $F$, $a$) ; elle n'a rien à voir avec ce que la formule dit des choses.",
          ],
        },
        {
          b: "rem",
          titre: "les guillemets, en pratique",
          t: "Dans ce cours, par commodité, on n'écrit pas toujours les guillemets : une formule composée avec $Γ ⊢ φ$ ou « la formule $φ → ψ$ » est lisible comme une mention. Le principe, lui, reste strict : *toute formule qui apparaît dans une phrase du métalangage y est mentionnée*. Quand on veut être précis, on utilise la **quasi-citation** de Quine (1940) : « la formule $φ → ψ$ » désigne la formule obtenue en écrivant ce qui est désigné par $φ$, puis la flèche, puis ce qui est désigné par $ψ$ ; les guillemets ordinaires ne le diraient pas, car ils citeraient les lettres grecques elles-mêmes.",
        },
        {
          b: "histoire",
          titre: "Tarski, la vérité et la hiérarchie des langues",
          t: [
            "Alfred Tarski (1901-1983) publie en 1933 *Le concept de vérité dans les langages formalisés*. Son idée : on ne peut pas définir la vérité des phrases d'un langage *dans ce langage même* sans tomber dans le paradoxe du menteur. Il faut un métalangage plus riche, dans lequel on définit « vrai-dans-le-langage-objet ».",
            "Il impose une condition d'adéquation, la **convention T** : une définition de la vérité est acceptable si elle entraîne, pour chaque phrase $φ$ du langage-objet, une équivalence de la forme « “$φ$” est vraie si et seulement si $φ$ ». L'exemple célèbre, avec une phrase du français : « *la neige est blanche* » est vraie si et seulement si la neige est blanche. À gauche, la phrase est mentionnée (entre guillemets) ; à droite, elle est employée, en métalangage.",
            "Cette hiérarchie s'étend : le métalangage d'un langage peut devenir à son tour un langage-objet qu'on étudie depuis un méta-métalangage. Le chapitre « Codage de Gödel et diagonalisation » reprend le théorème de Tarski sur l'indéfinissabilité de la vérité arithmétique.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Le langage-objet est ce qu'on étudie ; le métalangage est ce qu'on parle pour l'étudier.",
            "Une formule citée dans une phrase du métalangage est mentionnée, pas employée.",
            "$⊢$, $⊨$, $≡$, les lettres $φ$, $ψ$ et les ensembles $Γ$ sont du métalangage : ce ne sont pas des connecteurs.",
            "Tarski : une définition de la vérité se fait dans un métalangage, et doit satisfaire la convention T.",
          ],
        },
      ],
    },
    {
      id: "systeme-formel",
      titre: "Qu'est-ce qu'un système formel ?",
      blocs: [
        {
          b: "p",
          t: "Dans les chapitres sur les preuves, tu as rencontré plusieurs calculs : la déduction naturelle, les arbres, l'axiomatique de Hilbert, les séquents, la résolution. Ils ont tous la même structure abstraite, qu'on isole pour pouvoir démontrer des théorèmes *généraux* sur les preuves.",
        },
        {
          b: "def",
          titre: "système formel",
          t: [
            "Un **système formel** est donné par quatre choses :",
            "1. un **alphabet** : l'ensemble des symboles qu'on a le droit d'écrire (variables, constantes, symboles de prédicat et de fonction, connecteurs, quantificateurs, parenthèses) ;",
            "2. une **grammaire** : la définition des **formules** (ou plus généralement des expressions bien formées), à partir de l'alphabet ;",
            "3. des **axiomes** : certaines formules (ou, plus souvent, des *schémas* de formules) qu'on admet sans les démontrer, éventuellement aucune ;",
            "4. des **règles d'inférence** : des règles qui, de formules déjà obtenues (les prémisses de la règle), autorisent à en écrire une nouvelle (sa conclusion).",
          ],
        },
        {
          b: "def",
          titre: "démonstration et théorème",
          t: [
            "Une **démonstration** (ou **dérivation**) est une suite *finie* de formules, dont chacune est un axiome ou résulte de formules précédentes par une règle. Un **théorème** est la dernière formule d'une démonstration ; on écrit $⊢ φ$.",
            "Une **dérivation à partir d'hypothèses** $Γ$ est une suite finie dont chaque ligne est un axiome, un élément de $Γ$, ou le résultat d'une règle appliquée à des lignes précédentes. On note $Γ ⊢ φ$ quand $φ$ est la dernière ligne d'une telle suite. Le cas $Γ = ∅$ redonne la notion de théorème : $⊢ φ$ est $∅ ⊢ φ$.",
          ],
        },
        {
          b: "rem",
          t: "Selon les systèmes, la « suite » n'est pas une suite de formules : c'est un arbre (déduction naturelle sous forme d'arbres, séquents), une suite de séquents ou une liste de clauses (résolution). Le chapitre « Comparer les systèmes de preuve » détaille ces variantes. Ce qui compte pour la métathéorie est commun à tous : une preuve est un objet *fini*, construit par un nombre fini d'applications de règles, et on peut vérifier mécaniquement qu'une figure donnée en est une.",
        },
        {
          b: "ex",
          titre: "un système en miniature : MIU",
          t: [
            "Pour sentir la différence entre travailler *dans* un système et raisonner *sur* lui, voici un jouet, tiré du livre de Douglas Hofstadter *Gödel, Escher, Bach* (1979). L'alphabet compte trois lettres, M, I et U ; les expressions sont les mots finis sur cet alphabet. Il y a un seul axiome, le mot **MI**, et quatre règles, où *x* est un mot quelconque (éventuellement vide) :",
            "(R1) de *x*I on tire *x*IU (on ajoute U à un mot qui finit par I) ; (R2) de M*x* on tire M*xx* (on double ce qui suit M) ; (R3) dans un mot, on peut remplacer III par U ; (R4) dans un mot, on peut supprimer UU.",
            "Une dérivation : MI, MII (R2), MIIII (R2), MUI (R3 appliqué aux trois premiers I, en laissant le quatrième), MUIU (R1). Chaque ligne est obtenue de la précédente ou de l'axiome. Question naturelle : le mot **MU** est-il un théorème de ce système ?",
          ],
        },
        {
          b: "thm",
          nom: "MU n'est pas dérivable dans MIU",
          t: "Aucun mot dérivable dans le système MIU ne contient un nombre de lettres I multiple de 3. En particulier, MU (qui contient zéro lettre I) n'est pas un théorème.",
          preuve: [
            "On montre par récurrence sur la longueur de la dérivation que tout mot dérivable a un nombre de I qui n'est pas multiple de 3.",
            "*Base.* L'axiome MI contient un I : 1 n'est pas multiple de 3.",
            "*Étapes.* Supposons que le mot de départ contienne $n$ lettres I, avec $n$ non multiple de 3. (R1) et (R4) ne changent pas le nombre de I. (R2) le double : 2*n* n'est pas multiple de 3, car 3 est premier et ne divise ni 2 ni $n$. (R3) le diminue de 3 : *n* − 3 a le même reste que $n$ dans la division par 3, donc n'est pas multiple de 3. Chaque règle préserve la propriété ; elle vaut donc pour tout mot dérivable.",
            "Comme MU contient zéro lettre I et que 0 est multiple de 3, il n'est pas dérivable.",
          ],
        },
        {
          b: "p",
          t: "Observe la structure de ce raisonnement, car c'est celle de toute la métathéorie. « MU n'est pas un théorème » n'est *pas* démontrable en dérivant dans MIU (aucune dérivation ne montre qu'il n'en existe pas). C'est un énoncé *sur* le système, démontré par un raisonnement mathématique ordinaire du métalangage : un invariant et une récurrence. Les théorèmes de correction, de complétude et d'incomplétude sont des raisonnements du même genre, sur des systèmes plus riches.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déduction naturelle", t: "Peu d'axiomes (aucun), beaucoup de règles : deux par connecteur (introduction, élimination), avec des hypothèses qu'on ouvre et qu'on décharge." },
            { titre: "Hilbert", t: "Beaucoup d'axiomes (des schémas), très peu de règles : le modus ponens, parfois la généralisation. Les preuves sont de longues suites." },
            { titre: "Séquents", t: "On dérive des séquents $Γ ⊢ Δ$ plutôt que des formules : un petit nombre d'axiomes, des règles par connecteur et par côté du séquent." },
            { titre: "Arbres, résolution", t: "Des méthodes de réfutation : on montre que $Γ ∪ {¬φ}$ est contradictoire en cherchant à le fermer (arbres) ou à produire la clause vide (résolution)." },
          ],
        },
        {
          b: "p",
          t: "Voici une dérivation de $Γ ⊢ φ$ comme tu les connais, dans la déduction naturelle du premier ordre. Dans ce cours, $Γ ⊢ φ$ est *relatif à un système* : quand on veut le dire, on écrit un indice ou on précise « dans la déduction naturelle ». Les systèmes usuels s'accordent sur ce qu'ils prouvent (c'est le sujet du chapitre suivant), ce qui permet d'omettre l'indice.",
        },
        {
          b: "preuve",
          premisses: ["∀x(Fx → Gx)", "Fa"],
          conclusion: "Ga",
          lignes: [
            ["∀x(Fx → Gx)", 0, "hyp"],
            ["Fa", 0, "hyp"],
            ["Fa → Ga", 0, "toutE", 1],
            ["Ga", 0, "impE", 3, 2],
          ],
          legende: "Une dérivation de ${∀x(Fx → Gx), Fa} ⊢ Ga$ : les deux hypothèses sont les prémisses, les deux lignes suivantes appliquent ∀E puis le modus ponens.",
        },
      ],
    },
    {
      id: "effectivite",
      titre: "Ce qui doit être mécanique",
      blocs: [
        {
          b: "p",
          t: "Un système formel mérite ce nom parce qu'on peut **vérifier** une preuve sans comprendre ce qu'elle dit, par simple inspection de la forme. Hilbert et ses élèves voulaient une logique où le contrôle des démonstrations soit une opération mécanique, sans appel au sens. Cette exigence se précise en trois conditions de **décidabilité**, c'est-à-dire d'existence d'un algorithme qui répond toujours, par oui ou par non, en un nombre fini d'étapes.",
        },
        {
          b: "def",
          titre: "décidable, semi-décidable",
          t: [
            "Un ensemble $E$ d'objets finis (mots, formules, suites de formules) est **décidable** s'il existe un algorithme qui, pour tout objet donné, répond en un temps fini s'il appartient ou non à $E$.",
            "Il est **semi-décidable** (ou récursivement énumérable) s'il existe un algorithme qui énumère ses éléments, ou, ce qui revient au même, un algorithme qui s'arrête avec la réponse « oui » sur tout élément de $E$ et ne s'arrête jamais sur les autres.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les formules sont décidables", t: "Savoir si une suite de symboles est une formule bien formée est une analyse grammaticale. Elle réussit en temps fini grâce à la lecture unique : une formule a une et une seule décomposition en sous-formules." },
            { titre: "Les axiomes sont décidables", t: "On doit pouvoir reconnaître mécaniquement si une formule est un axiome. Pour un schéma comme $φ → (ψ → φ)$, c'est un simple filtrage de motif. Pour une théorie comme l'arithmétique de Peano, qui a un axiome pour chaque instance du schéma de récurrence, c'est encore décidable." },
            { titre: "Les preuves sont décidables", t: "Savoir si une suite finie donnée de formules est une démonstration est un calcul : on contrôle chaque ligne, une à une, contre la liste des axiomes et des règles. C'est l'exigence centrale : la relation « $π$ est une preuve de $φ$ » est décidable." },
          ],
        },
        {
          b: "p",
          t: "Ces trois conditions ont une conséquence immédiate, mais subtile, sur l'ensemble des théorèmes.",
        },
        {
          b: "thm",
          nom: "Les théorèmes sont semi-décidables",
          t: "Si l'alphabet est fini (ou énumérable), si l'ensemble des axiomes est décidable et si la relation « $π$ est une preuve de $φ$ » est décidable, alors l'ensemble des théorèmes est semi-décidable.",
          preuve: [
            "Les suites finies de symboles de l'alphabet peuvent être énumérées une à une, par longueur croissante puis dans l'ordre alphabétique : $π_1, π_2, π_3, …$.",
            "Pour une formule $φ$ donnée, l'algorithme examine successivement $π_1, π_2, …$ ; pour chaque $π_k$, il décide (par hypothèse, en temps fini) si $π_k$ est une preuve de $φ$. S'il en trouve une, il s'arrête et répond « oui ».",
            "Si $φ$ est un théorème, une preuve existe ; elle apparaît dans l'énumération à un rang fini, et l'algorithme la trouve. Si $φ$ n'est pas un théorème, aucune $π_k$ ne convient et l'algorithme ne s'arrête jamais. Il ne décide donc pas, mais il *reconnaît* les théorèmes.",
          ],
        },
        {
          b: "p",
          t: "Cette procédure, ironiquement appelée « algorithme du British Museum » (on parcourt toutes les suites possibles comme on feuilletterait tous les livres), est horriblement inefficace, mais c'est une preuve d'existence. Elle explique pourquoi la preuve d'un théorème, si on la trouve, est un certificat qu'on vérifie vite, alors que trouver cette preuve peut être très long.",
        },
        {
          b: "piege",
          titre: "semi-décidable n'est pas décidable",
          t: "Un algorithme qui cherche une preuve répond « oui » quand il en trouve une, mais ne peut pas conclure « non » au bout de mille ans de recherche : la preuve qu'on n'a pas encore trouvée existe peut-être, plus longue. Pour répondre « non » avec certitude, il faudrait un moyen indépendant de réfuter : un contre-modèle. Mais une formule non valide n'a pas toujours de contre-modèle fini (il se peut que tous ses contre-modèles soient infinis), et on ne sait pas borner d'avance la recherche : au premier ordre, il n'existe pas de procédure qui termine toujours (c'est le problème de la décision, résolu au chapitre « Décidabilité et calculabilité »). Par la complétude, la validité du premier ordre est donc semi-décidable, sans être décidable.",
        },
      ],
    },
    {
      id: "fleches",
      titre: "Les deux conséquences : ⊢ et ⊨",
      blocs: [
        {
          b: "p",
          t: "Deux relations structurent toute la métathéorie. Elles répondent chacune à la question « $φ$ découle-t-elle de $Γ$ ? », mais par deux voies que tout oppose : l'une par des *règles*, l'autre par des *structures*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$Γ ⊢ φ$ : la conséquence syntaxique", t: "Il existe une dérivation de $φ$ dont les hypothèses sont dans $Γ$. C'est une question d'*existence d'une preuve* : un objet fini, construit selon des règles, sans regard pour le sens des symboles." },
            { titre: "$Γ ⊨ φ$ : la conséquence sémantique", t: "Dans toute structure et pour toute assignation des variables qui rend vraies toutes les formules de $Γ$, la formule $φ$ est vraie. C'est une question de *vérité dans tous les modèles* : une quantification sur une infinité de structures, dont certaines sont infinies." },
          ],
        },
        {
          b: "def",
          titre: "validité, théorème",
          t: [
            "Une formule $φ$ est **valide** si elle est vraie dans toute structure sous toute assignation : $⊨ φ$, c'est-à-dire $∅ ⊨ φ$. C'est la version sémantique du « théorème ».",
            "Une formule $φ$ est un **théorème** (du système) si $⊢ φ$ : sa preuve n'a aucune hypothèse.",
            "Deux formules sont **équivalentes**, $φ ≡ ψ$, si chacune est conséquence de l'autre : $φ ⊨ ψ$ et $ψ ⊨ φ$. On a $φ ≡ ψ$ si et seulement si $⊨ φ ↔ ψ$.",
          ],
        },
        {
          b: "rem",
          titre: "une convention sur les variables libres",
          t: "Quand $Γ$ et $φ$ contiennent des variables libres, on suit la convention usuelle (celle d'Enderton, de van Dalen) : $Γ ⊨ φ$ signifie que toute paire formée d'une structure et d'une assignation qui satisfait $Γ$ satisfait $φ$. Avec cette convention (dite *locale*), $Fx ⊭ ∀x Fx$ : il suffit d'une structure où $F$ n'est pas vraie de tout, avec une assignation qui envoie *x* sur un élément qui la vérifie. C'est la sémantique qui correspond aux règles de la déduction naturelle, dont les conditions sur la règle ∀I interdisent justement cette inférence. Dans les exemples de ce chapitre, on se limite d'ailleurs à des formules closes.",
        },
        {
          b: "p",
          t: "Ces deux relations ont des propriétés en commun, qu'on appelle **structurelles** parce qu'elles ne dépendent pas des connecteurs, seulement de la façon dont on empile des hypothèses. Alfred Tarski les a isolées en 1930, dans sa théorie générale de la conséquence.",
        },
        {
          b: "thm",
          nom: "Propriétés structurelles de ⊢ (et de ⊨)",
          t: [
            "Pour $⊢$ dans tout système formel dont les preuves sont des suites finies, et pour $⊨$ (les trois premières) :",
            "(Réflexivité) si $φ ∈ Γ$, alors $Γ ⊢ φ$.",
            "(Monotonie) si $Γ ⊢ φ$ et $Γ ⊆ Δ$, alors $Δ ⊢ φ$.",
            "(Coupure) si $Γ ⊢ φ$ et $Γ ∪ {φ} ⊢ ψ$, alors $Γ ⊢ ψ$.",
            "(Finitude) si $Γ ⊢ φ$, il existe un sous-ensemble *fini* $Γ₀ ⊆ Γ$ avec $Γ₀ ⊢ φ$ (pour $⊨$, c'est la compacité, au premier ordre).",
          ],
          preuve: [
            "*Réflexivité.* La suite réduite à la seule ligne $φ$, justifiée comme hypothèse de $Γ$, est une dérivation.",
            "*Monotonie.* Une dérivation à partir de $Γ$ n'utilise que des éléments de $Γ$ comme hypothèses ; c'est donc aussi une dérivation à partir de tout $Δ$ qui contient $Γ$.",
            "*Coupure.* Prends une dérivation de $ψ$ à partir de $Γ ∪ {φ}$ ; chaque fois qu'elle utilise $φ$ comme hypothèse, remplace cette ligne par une dérivation de $φ$ à partir de $Γ$ (on en a une). On obtient une dérivation de $ψ$ à partir de $Γ$.",
            "*Finitude.* Une dérivation est une suite finie : elle n'emploie qu'un nombre fini d'hypothèses de $Γ$, qui forment le sous-ensemble fini $Γ₀$.",
            "Pour $⊨$, la réflexivité, la monotonie et la coupure se démontrent directement à partir de la définition (une structure qui satisfait $Γ$ satisfait $φ$, donc satisfait $Γ ∪ {φ}$, etc.). La finitude, en revanche, **n'est pas évidente pour $⊨$** : c'est le théorème de compacité, qui demande tout un chapitre ; et elle est fausse pour la sémantique pleine du second ordre.",
          ],
        },
        {
          b: "rem",
          t: "Ces trois propriétés (réflexivité, monotonie, coupure) définissent ce qu'est une « relation de conséquence » au sens de Tarski ; Tarski les écrit sur l'opérateur *Cn* qui à $Γ$ associe l'ensemble de ses conséquences : $Γ$ est inclus dans *Cn*($Γ$) ; si $Γ ⊆ Δ$, alors *Cn*($Γ$) est inclus dans *Cn*($Δ$) ; et *Cn*(*Cn*($Γ$)) = *Cn*($Γ$). Les ensembles égaux à leur propre clôture sont les théories (définies plus bas). Les logiques **non monotones** (raisonnement par défaut, logique des connaissances révisables) renoncent à la monotonie : on y retire des conclusions quand on ajoute des informations. Les logiques sous-structurales (logique linéaire, de la pertinence) en abandonnent d'autres. Ce cours reste dans le cadre classique, où les trois propriétés valent.",
        },
        {
          b: "h",
          t: "Cohérence et satisfiabilité",
        },
        {
          b: "def",
          titre: "cohérent, satisfiable",
          t: [
            "Un ensemble $Γ$ de formules est **cohérent** (ou **consistant**, ou non contradictoire) si on ne peut pas en dériver une contradiction : $Γ ⊬ ⊥$. C'est une notion *syntaxique*.",
            "Il est **satisfiable** s'il a un modèle : une structure (et une assignation) qui rend vraies toutes ses formules. C'est une notion *sémantique*.",
          ],
        },
        {
          b: "piege",
          titre: "attention au vocabulaire",
          t: "Certains textes emploient « cohérence » pour la **correction** (si $Γ ⊢ φ$ alors $Γ ⊨ φ$), ou pour la satisfiabilité. Dans ce cours, *cohérent* ne veut dire qu'une chose : non contradictoire (sur le plan syntaxique). La propriété « tout ce qu'on démontre est valide » s'appelle la **correction** (en anglais *soundness*).",
        },
        {
          b: "thm",
          nom: "Réduction de la conséquence à l'insatisfiabilité",
          t: [
            "(a) $Γ ⊨ φ$ si et seulement si $Γ ∪ {¬φ}$ est insatisfiable.",
            "(b) $Γ ⊢ φ$ si et seulement si $Γ ∪ {¬φ}$ est incohérent, dans tout système classique usuel.",
          ],
          preuve: [
            "(a) Une structure satisfait $Γ ∪ {¬φ}$ exactement quand elle satisfait $Γ$ et ne satisfait pas $φ$. Il n'en existe aucune si et seulement si toute structure qui satisfait $Γ$ satisfait $φ$, c'est-à-dire $Γ ⊨ φ$.",
            "(b) Si $Γ ⊢ φ$, alors de $Γ ∪ {¬φ}$ on dérive à la fois $φ$ et $¬φ$, donc $⊥$ : l'ensemble est incohérent. Réciproquement, si $Γ ∪ {¬φ} ⊢ ⊥$, la règle de réduction à l'absurde donne $Γ ⊢ φ$. C'est ici qu'on utilise le caractère classique du système : en logique intuitionniste, seul le premier sens vaut.",
          ],
        },
        {
          b: "p",
          t: "Ce théorème explique le succès des méthodes de réfutation : montrer qu'un argument est valide revient à montrer que ses prémisses jointes à la négation de sa conclusion sont contradictoires. Les arbres et la résolution fonctionnent ainsi.",
        },
        {
          b: "p",
          t: "Le **théorème de la déduction sémantique** du chapitre « Conséquence et équivalence » vaut au premier ordre : $Γ ∪ {φ} ⊨ ψ$ si et seulement si $Γ ⊨ φ → ψ$ (même preuve, avec des couples structure-assignation à la place des valuations). Sa version syntaxique, $Γ ∪ {φ} ⊢ ψ$ si et seulement si $Γ ⊢ φ → ψ$, est étudiée au chapitre « Comparer les systèmes de preuve ».",
        },
        {
          b: "retenir",
          t: [
            "$Γ ⊢ φ$ : il existe une preuve ; $Γ ⊨ φ$ : $φ$ est vraie dans tous les modèles de $Γ$.",
            "Réflexivité, monotonie, coupure : propriétés communes. Finitude : évidente pour $⊢$, théorème de compacité pour $⊨$.",
            "$Γ ⊨ φ$ si et seulement si $Γ ∪ {¬φ}$ est insatisfiable ; $Γ ⊢ φ$ si et seulement si $Γ ∪ {¬φ}$ est incohérent (en classique).",
            "Cohérent est syntaxique, satisfiable est sémantique : les relier sera le travail des deux chapitres suivants.",
          ],
        },
      ],
    },
    {
      id: "syntaxe-semantique",
      titre: "Syntaxe et sémantique",
      blocs: [
        {
          b: "p",
          t: "Toute la logique mathématique est construite sur une distinction que tu viens de rencontrer sous deux formes, et qu'on peut maintenant formuler en général.",
        },
        {
          b: "def",
          titre: "syntaxe, sémantique",
          t: [
            "La **syntaxe** étudie les expressions comme des *objets formels* : des suites de symboles, définies par leur forme, manipulées par des règles qui ne regardent que cette forme. Elle ne dit rien de ce que les symboles signifient.",
            "La **sémantique** attache un *sens* aux expressions : elle interprète les symboles dans des structures et définit la vérité, la satisfaction, la conséquence. Elle ne se préoccupe pas de la manière dont on obtient une conclusion, seulement de sa vérité.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Du côté syntaxique", t: "Formule bien formée, variable libre ou liée, substitution, axiome, règle, dérivation, théorème, $⊢$, cohérence, théorie (ensemble de formules clos par $⊢$)." },
            { titre: "Du côté sémantique", t: "Structure, domaine, interprétation, assignation, satisfaction, modèle, vérité, validité, $⊨$, satisfiabilité, équivalence logique $≡$." },
          ],
        },
        {
          b: "p",
          t: "Chaque notion syntaxique a un jumeau sémantique : *théorème* et *formule valide*, *conséquence prouvable* et *conséquence logique*, *cohérent* et *satisfiable*. La question centrale de la métathéorie est de savoir si ces jumeaux coïncident. Ils ne coïncident pas toujours, et c'est ce qui fait l'intérêt du sujet : pour le premier ordre, oui (correction et complétude) ; pour le second ordre avec sémantique pleine, non (aucun système effectif ne capture $⊨$) ; pour l'arithmétique, les théorèmes d'incomplétude montrent un écart entre « vrai dans ℕ » et « démontrable dans une théorie donnée ».",
        },
        {
          b: "histoire",
          titre: "du programme de Hilbert à Gödel",
          t: [
            "Au début du XXᵉ siècle, David Hilbert propose de fonder les mathématiques sur des systèmes formels dont on établirait la cohérence par des moyens élémentaires, « finitistes ». Les preuves deviennent des objets mathématiques dont on étudie les propriétés : c'est la **métamathématique** (ou théorie de la démonstration).",
            "En 1929, dans sa thèse, Kurt Gödel démontre que le calcul des prédicats du premier ordre est complet : tout ce qui est valide est démontrable. En 1931, il démontre que toute théorie cohérente, effectivement axiomatisée et assez riche pour faire de l'arithmétique est incomplète, et ne peut démontrer sa propre cohérence : le programme de Hilbert, tel qu'il était formulé, devient impossible. Ces deux résultats, en apparence contraires, parlent de choses différentes (voir le chapitre « La complétude »).",
          ],
        },
      ],
    },
    {
      id: "metatheoremes",
      titre: "Les théorèmes sur un système",
      blocs: [
        {
          b: "def",
          titre: "métathéorème",
          t: "Un **métathéorème** est un théorème *sur* un système formel : un énoncé du métalangage qui décrit une propriété de la relation $⊢$ ou de l'ensemble des théorèmes, et se démontre par un raisonnement mathématique ordinaire. À distinguer d'un **théorème du système**, qui est une formule du langage-objet qu'on dérive dans le système.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La correction", t: "Si $Γ ⊢ φ$ alors $Γ ⊨ φ$ : le système ne prouve que du valide. (Chapitre suivant.)" },
            { titre: "La complétude", t: "Si $Γ ⊨ φ$ alors $Γ ⊢ φ$ : le système prouve tout ce qui est valide. (Chapitre « La complétude ».)" },
            { titre: "La cohérence du système", t: "$⊬ ⊥$ : le système ne démontre pas de contradiction. Elle découle de la correction." },
            { titre: "L'indépendance d'un axiome", t: "Un axiome n'est pas démontrable à partir des autres : on le prouve en exhibant une structure où les autres axiomes sont vrais et celui-ci faux." },
            { titre: "Le théorème de la déduction", t: "Il relie les hypothèses déchargées à l'implication : un outil pour abréger les preuves (chapitre « Comparer les systèmes de preuve »)." },
            { titre: "La compacité, Löwenheim-Skolem, la décidabilité", t: "Autres propriétés de $⊨$ ou de $⊢$, étudiées dans les chapitres suivants." },
          ],
        },
        {
          b: "def",
          titre: "théorie, théorie complète, extension conservative",
          t: [
            "Une **théorie** est un ensemble de formules closes sous la conséquence : si $T ⊢ φ$ (avec $φ$ close), alors $φ ∈ T$. On la présente souvent par des **axiomes** : $Γ$ engendre la théorie des conséquences de $Γ$.",
            "Une théorie cohérente $T$ est **complète** si, pour toute formule close $φ$ du langage, $T ⊢ φ$ ou $T ⊢ ¬φ$. (À ne pas confondre avec la complétude d'un système de preuve : voir le chapitre « La complétude ».)",
            "Une théorie $T'$ est une **extension conservative** de $T$ si $T'$ prouve toutes les formules de $T$ et si les seules formules du langage de $T$ que $T'$ prouve sont déjà prouvées par $T$ : on a ajouté du vocabulaire ou des axiomes sans rien démontrer de nouveau sur l'ancien langage.",
          ],
        },
        {
          b: "def",
          titre: "règle dérivable, règle admissible",
          t: [
            "Une règle est **dérivable** dans un système si sa conclusion peut toujours être obtenue à partir de ses prémisses *au moyen des règles de ce système* : la règle n'est alors qu'un raccourci, une abréviation d'une suite de pas.",
            "Elle est **admissible** si, chaque fois que ses prémisses sont des théorèmes, sa conclusion en est un : ajouter la règle ne change pas l'ensemble des théorèmes, même si on ne peut pas la remplacer par une suite de pas.",
          ],
        },
        {
          b: "ex",
          t: [
            "En déduction naturelle, le **modus tollens** (de $φ → ψ$ et $¬ψ$ conclure $¬φ$) est dérivable : on suppose $φ$, on obtient $ψ$ par →E, on a $¬ψ$, donc $⊥$, d'où $¬φ$ par ¬I.",
            "La règle de **coupure** du calcul des séquents (de $Γ ⊢ φ$ et $φ, Δ ⊢ ψ$ conclure $Γ, Δ ⊢ ψ$) n'est, dans le système sans coupure, ni dérivable ni primitive, mais elle est **admissible** : Gentzen l'a démontré en 1934 (théorème d'élimination des coupures, chapitre « Comparer les systèmes de preuve »).",
          ],
        },
        {
          b: "piege",
          titre: "toute règle dérivable est admissible, pas l'inverse",
          t: "Une règle dérivable le reste toujours, même quand on ajoute des axiomes ou des hypothèses au système. Une règle simplement admissible peut cesser de l'être : elle dépend de l'ensemble des théorèmes tel qu'il est. C'est pourquoi une preuve « de la règle » par récurrence sur les dérivations (admissibilité) est plus fragile qu'une dérivation explicite.",
        },
        {
          b: "p",
          t: "Dans quel langage démontre-t-on les métathéorèmes ? Dans le **métalangage** : mathématiques ordinaires, avec la théorie des ensembles, les entiers, les suites finies et la récurrence. Les ressources exigées varient : la correction n'emploie que des raisonnements élémentaires ; la preuve de Henkin de la complétude emploie le lemme de Zorn ou l'axiome du choix pour un langage non dénombrable. Hilbert voulait que la métamathématique n'emploie que des moyens *finitaires*, plus sûrs que les mathématiques qu'elle étudie ; les théorèmes d'incomplétude ont limité cette ambition.",
        },
      ],
    },
    {
      id: "recurrence",
      titre: "Récurrence sur les formules et sur les démonstrations",
      blocs: [
        {
          b: "p",
          t: "Presque tous les métathéorèmes se démontrent par récurrence, de deux façons. Le chapitre « Le langage des propositions » a présenté la première pour les formules propositionnelles ; on la rappelle brièvement, avec les cas des quantificateurs, puis on introduit la seconde.",
        },
        {
          b: "def",
          titre: "récurrence sur les formules",
          t: [
            "Les formules de `po` forment le plus petit ensemble qui contient les **formules atomiques** (comme $Fx$, $R(x, y)$, $x = y$, $⊥$) et qui est clos par les constructions : de $φ$ on obtient $¬φ$ ; de $φ$ et $ψ$ on obtient $φ ∧ ψ$, $φ ∨ ψ$, $φ → ψ$, $φ ↔ ψ$ ; de $φ$ on obtient $∀x φ$ et $∃x φ$.",
            "**Principe de récurrence sur les formules.** Si une propriété est vraie de toute formule atomique, et si elle se transmet à chaque construction (si elle est vraie de $φ$ et de $ψ$, elle l'est de $¬φ$, $φ ∧ ψ$, …, $∀x φ$, $∃x φ$), alors elle est vraie de toutes les formules.",
          ],
        },
        {
          b: "p",
          t: "Ce principe a un jumeau : on **définit** aussi des fonctions par récurrence sur les formules (le nombre de connecteurs, l'ensemble des variables libres, la substitution, la valeur de vérité). Ces définitions ne sont légitimes que grâce à la **lecture unique** : une formule se décompose d'une seule manière. Sans elle, la valeur d'une formule pourrait dépendre de la décomposition choisie.",
        },
        {
          b: "thm",
          nom: "Lemme de coïncidence",
          t: "Soit $φ$ une formule, *M* une structure et $s$, $s'$ deux assignations qui prennent la même valeur sur les variables libres de $φ$. Alors $φ$ est vraie dans *M* sous $s$ si et seulement si elle l'est sous $s'$.",
          preuve: [
            "Récurrence sur $φ$. *Atomique* : la valeur de $φ$ ne dépend que de la valeur de ses termes, donc de celle de ses variables, toutes libres. *Négation et connecteurs binaires* : les variables libres de $¬φ$ ou de $φ ∧ ψ$ sont celles de ses sous-formules ; l'hypothèse de récurrence s'applique.",
            "*Quantificateur* $∀x φ$ : les variables libres de $∀x φ$ sont celles de $φ$, sauf *x*. Prenons $s$ et $s'$ d'accord sur celles-là. Pour chaque élément *a* du domaine, les assignations *s*[*x* ↦ *a*] et *s'*[*x* ↦ *a*] sont d'accord sur toutes les variables libres de $φ$ (sur *x* par construction, sur les autres par hypothèse). Par hypothèse de récurrence, $φ$ a la même valeur sous les deux pour chaque *a* ; donc $∀x φ$ a la même valeur sous $s$ et $s'$. Le cas de $∃x φ$ est identique.",
          ],
        },
        {
          b: "p",
          t: "Ce lemme explique pourquoi la valeur d'une formule *close* ne dépend pas de l'assignation, et justifie qu'on évalue une phrase dans une structure sans parler de variables. Remarque la forme de la preuve : un cas par construction, et l'hypothèse de récurrence portée par les sous-formules. Oublier une construction, c'est laisser un trou dans la preuve.",
        },
        {
          b: "def",
          titre: "récurrence sur les démonstrations",
          t: [
            "Les théorèmes (les formules dérivables) forment le plus petit ensemble qui contient les axiomes et qui est clos par les règles d'inférence. De même, $Γ ⊢ φ$ est la plus petite relation qui contient les hypothèses et les axiomes et qui est close par les règles.",
            "**Principe de récurrence sur les démonstrations.** Si une propriété $P$ est vraie des axiomes et des hypothèses, et si **chaque règle** la préserve (quand les prémisses de la règle ont la propriété, la conclusion l'a aussi), alors tout ce qui est dérivable a la propriété.",
          ],
        },
        {
          b: "p",
          t: "On peut aussi la voir comme une récurrence sur la *longueur* de la dérivation (par récurrence forte), ou sur la *hauteur* de l'arbre de preuve : on suppose le résultat pour toutes les dérivations plus courtes, et on distingue selon la dernière règle utilisée. C'est la forme qu'on rencontre dans la preuve du théorème de correction (chapitre suivant) : un cas par règle, avec, pour les règles qui ouvrent des hypothèses (→I, ¬I, ∨E, ∃E), une propriété appropriée à des ensembles d'hypothèses qui changent.",
        },
        {
          b: "piege",
          titre: "les deux erreurs de la récurrence",
          t: [
            "**Oublier une règle.** La preuve n'est valable que si tous les cas sont traités : le système MIU en donne un exemple, puisque l'invariant « pas de multiple de 3 » est préservé par les quatre règles, et il suffirait d'en ajouter une qui le détruise pour que la preuve tombe.",
            "**Choisir une propriété trop faible.** Pour que la récurrence passe, il faut parfois renforcer la propriété. Par exemple, démontrer « $Γ ⊢ φ$ implique $Γ ⊨ φ$ » en suivant les règles avec la seule propriété « $φ$ est valide » échouerait dès les règles à hypothèses : il faut une propriété qui parle de *l'ensemble des hypothèses ouvertes* de chaque ligne.",
          ],
        },
        {
          b: "retenir",
          t: [
            "La récurrence sur les formules traite les formules atomiques, puis chaque construction ; elle repose sur la lecture unique.",
            "La récurrence sur les démonstrations traite les axiomes et les hypothèses, puis chaque règle d'inférence.",
            "Un métathéorème est un énoncé sur $⊢$ ou sur les théorèmes, démontré dans le métalangage, le plus souvent par l'une de ces deux récurrences.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "mt1",
      niveau: 1,
      notions: ["usage-mention", "langage-objet"],
      type: "qcm",
      question: "Dans laquelle de ces phrases le mot « Socrate » est-il mentionné et non employé ?",
      options: [
        { t: "« Socrate » est un mot de sept lettres.", juste: true, pourquoi: "On parle du mot lui-même, de sa forme écrite : il est mentionné, d'où les guillemets." },
        { t: "Socrate fut condamné à boire la ciguë.", pourquoi: "Le mot désigne ici l'homme : il est employé." },
        { t: "Platon a été l'élève de Socrate.", pourquoi: "Le mot désigne encore l'homme : il est employé." },
      ],
    },
    {
      id: "mt2",
      niveau: 1,
      notions: ["langage-objet", "fleches"],
      type: "vraifaux",
      affirmation: "Le signe $⊢$ est un connecteur du langage-objet, comme $→$.",
      juste: false,
      pourquoi: "$⊢$ appartient au métalangage : $Γ ⊢ φ$ est un énoncé sur des formules, qui affirme l'existence d'une preuve. On ne peut pas l'écrire à l'intérieur d'une formule, ni en faire l'argument d'un connecteur ou d'un quantificateur.",
    },
    {
      id: "mt3",
      niveau: 1,
      notions: ["langage-objet", "usage-mention"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces écritures sont des phrases du métalangage (et non des formules du langage-objet) ?",
      options: [
        { t: "$Γ ⊨ φ$", juste: true, pourquoi: "C'est un énoncé sur un ensemble de formules et une formule, qui utilise le signe du métalangage $⊨$." },
        { t: "$∀x(Fx → Gx)$", pourquoi: "C'est une formule du langage-objet : elle s'emploie dans les preuves et s'évalue dans une structure." },
        { t: "$φ ≡ ψ$", juste: true, pourquoi: "L'équivalence logique est un énoncé sur deux formules ; $≡$ est un signe du métalangage (à ne pas confondre avec le connecteur $↔$)." },
        { t: "$Fa ∨ ¬Fa$", pourquoi: "C'est une formule du langage-objet, qu'on peut employer ou, avec guillemets, mentionner." },
      ],
    },
    {
      id: "mt4",
      niveau: 1,
      notions: ["systeme-formel"],
      type: "qcm",
      question: "Lequel de ces éléments ne fait pas partie de la définition d'un système formel ?",
      options: [
        { t: "Une interprétation des symboles dans une structure.", juste: true, pourquoi: "L'interprétation relève de la sémantique ; un système formel est purement syntaxique : alphabet, formules, axiomes, règles." },
        { t: "Un alphabet de symboles.", pourquoi: "Il en fait partie : c'est la matière première des formules." },
        { t: "Des règles d'inférence.", pourquoi: "Elles en font partie : ce sont elles qui permettent d'avancer dans une preuve." },
        { t: "Une grammaire des formules bien formées.", pourquoi: "Elle en fait partie : il faut savoir quelles suites de symboles sont admises." },
      ],
    },
    {
      id: "mt5",
      niveau: 1,
      notions: ["systeme-formel", "derivation"],
      type: "nombre",
      question: "Dans le système MIU, de l'axiome MI, combien de mots *différents* obtient-on en appliquant une règle une seule fois ?",
      reponse: 2,
      pourquoi: "À partir de MI : (R1) donne MIU (le mot finit par I) ; (R2) donne MII ; (R3) ne s'applique pas (il n'y a pas trois I) ; (R4) non plus (pas de UU). Deux mots : MIU et MII.",
    },
    {
      id: "mt6",
      niveau: 2,
      notions: ["systeme-formel", "derivation"],
      type: "nombre",
      question: "Dans le système MIU, combien de mots distincts (MI compris) peut-on obtenir en au plus deux applications de règles ?",
      reponse: 6,
      pourquoi: "Zéro pas : MI. Un pas : MIU, MII. Deux pas : de MIU, seule (R2) s'applique (MIU ne finit pas par I) et donne MIUIU ; de MII, (R1) donne MIIU et (R2) donne MIIII. Au total MI, MIU, MII, MIUIU, MIIU, MIIII : six mots.",
    },
    {
      id: "mt7",
      niveau: 2,
      notions: ["fleches", "derivation"],
      type: "deduction",
      premisses: ["∀x(Fx → Gx)", "Fa"],
      conclusion: "Ga",
      consigne: "Montre ${∀x(Fx → Gx), Fa} ⊢ Ga$ par une dérivation.",
      solution: [
        ["∀x(Fx → Gx)", 0, "hyp"],
        ["Fa", 0, "hyp"],
        ["Fa → Ga", 0, "toutE", 1],
        ["Ga", 0, "impE", 3, 2],
      ],
    },
    {
      id: "mt8",
      niveau: 2,
      notions: ["fleches", "syntaxe-semantique"],
      type: "validite",
      premisses: ["∀x(Fx → Gx)", "¬Ga"],
      conclusion: "¬Fa",
      explication: "Toute structure qui rend vraies les deux prémisses rend vraie la conclusion : si $Fa$ était vraie, $Ga$ le serait aussi, contre la seconde prémisse. L'exercice précédent établissait une conséquence par une dérivation ($⊢$) ; ici, on la juge côté $⊨$, en cherchant en vain un contre-modèle. Que les deux côtés s'accordent n'est pas un hasard, c'est le sujet des deux chapitres suivants.",
    },
    {
      id: "mt9",
      niveau: 2,
      notions: ["fleches"],
      type: "vraifaux",
      affirmation: "Par définition, $Γ ⊢ φ$ signifie la même chose que $Γ ⊨ φ$.",
      juste: false,
      pourquoi: "Les deux définitions sont différentes : l'une parle de l'existence d'une preuve, l'autre de la vérité dans tous les modèles. Qu'elles coïncident est un théorème (correction et complétude), pas une définition ; et pour certaines logiques (le second ordre avec sémantique pleine), elles ne coïncident pas.",
    },
    {
      id: "mt10",
      niveau: 2,
      notions: ["effectivite"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces propriétés doivent être décidables pour qu'un système formel soit effectif ?",
      options: [
        { t: "Savoir si une suite de symboles est une formule bien formée.", juste: true, pourquoi: "Faute de quoi on ne saurait même pas lire ce qu'on écrit ; la lecture unique permet de le faire." },
        { t: "Savoir si une formule est un axiome.", juste: true, pourquoi: "Sinon on ne pourrait pas contrôler une preuve ligne à ligne." },
        { t: "Savoir si une suite de formules est une démonstration.", juste: true, pourquoi: "C'est l'exigence centrale : contrôler mécaniquement une preuve donnée." },
        { t: "Savoir si une formule est un théorème.", pourquoi: "Ce n'est pas exigé, et c'est en général faux : au premier ordre, cet ensemble n'est pas décidable. On exige seulement qu'il soit semi-décidable, ce qui découle des trois conditions précédentes." },
      ],
    },
    {
      id: "mt11",
      niveau: 2,
      notions: ["semi-decidabilite", "effectivite"],
      type: "vraifaux",
      affirmation: "Dans un système formel effectif, l'ensemble des théorèmes est semi-décidable : un algorithme parcourt toutes les suites finies de symboles et s'arrête quand il trouve une preuve de la formule donnée.",
      juste: true,
      pourquoi: "Si la formule est un théorème, une preuve apparaît à un rang fini de l'énumération et se vérifie mécaniquement. Si elle n'en est pas un, l'algorithme ne s'arrête jamais : il reconnaît les théorèmes sans pouvoir réfuter les non-théorèmes.",
    },
    {
      id: "mt12",
      niveau: 2,
      notions: ["recurrence-formules"],
      type: "nombre",
      question: "On démontre par récurrence sur les formules une propriété de toutes les formules construites avec $¬$, $∧$, $→$ et $∀$ à partir des formules atomiques. Combien de cas faut-il traiter (les formules atomiques comptent pour un seul cas) ?",
      reponse: 5,
      pourquoi: "Un cas pour les formules atomiques (base), puis un cas pour chaque construction : $¬$, $∧$, $→$, $∀$. Au total 1 + 4 = 5. Si $∃$ ou $∨$ sont primitifs, il faut les ajouter ; s'ils sont définis, ils sont traités par les cas de leurs définitions.",
    },
    {
      id: "mt31",
      niveau: 2,
      notions: ["coherence", "syntaxe-semantique"],
      type: "modele",
      structure: { domaine: ["1", "2"], predicats: { F: ["1"] } },
      formule: "∃x Fx ∧ ¬∀x Fx",
      consigne: "Cette structure est un modèle de la formule, ou non ? Un ensemble qui a un modèle est satisfiable.",
    },
    {
      id: "sy38",
      niveau: 2,
      notions: [
        "lexique-meta"
      ],
      type: "qcm",
      question: "Dans l'énoncé « $Γ ⊢ φ$ ⇒ $Γ ⊨ φ$ » (la correction), que représente le signe ⇒ ?",
      options: [
        {
          t: "Le « si… alors » du métalangage, entre deux énoncés sur les formules.",
          juste: true,
          pourquoi: "On énonce un métathéorème : s'il existe une preuve de $φ$ à partir de $Γ$, alors $φ$ est conséquence sémantique de $Γ$."
        },
        {
          t: "Le connecteur $→$ du langage-objet.",
          pourquoi: "Les deux côtés sont des énoncés sur les formules, pas des formules : le connecteur n'a pas sa place ici."
        },
        {
          t: "La dérivabilité.",
          pourquoi: "La dérivabilité s'écrit $⊢$ ; ⇒ unit deux énoncés, dont le premier est précisément une dérivabilité."
        },
        {
          t: "La conséquence sémantique.",
          pourquoi: "C'est le rôle de $⊨$, qui figure dans le second énoncé."
        }
      ]
    },
    {
      id: "mt13",
      niveau: 3,
      notions: ["usage-mention", "langage-objet"],
      type: "vraifaux",
      affirmation: "La convention T de Tarski exige, pour chaque phrase $φ$ du langage-objet, que la définition de la vérité entraîne : « $φ$ » est vraie si et seulement si $φ$ — la phrase étant mentionnée à gauche et employée à droite.",
      juste: true,
      pourquoi: "C'est exactement le contenu de la convention T : à gauche la phrase citée (nom de la phrase), à droite la phrase elle-même, exprimée dans le métalangage. La différence entre mention et usage est ce qui rend l'équivalence informative.",
    },
    {
      id: "mt32",
      niveau: 3,
      notions: ["fleches"],
      type: "equivalence",
      a: "∃x(Fx ∧ Gx)",
      b: "¬∀x(Fx → ¬Gx)",
      explication: "Équivalentes : $∃x(Fx ∧ Gx) ≡ ¬∀x(Fx → ¬Gx)$ se lit $φ ⊨ ψ$ et $ψ ⊨ φ$. Dire qu'un $F$ est $G$, c'est nier que tous les $F$ ne soient pas $G$.",
    },
    {
      id: "mt14",
      niveau: 3,
      notions: ["proprietes-conseq"],
      type: "qcm",
      question: "Laquelle de ces propriétés, vraie pour $⊢$ presque par définition, devient un grand théorème quand on la demande à $⊨$ ?",
      options: [
        { t: "La finitude : si $Γ ⊨ φ$, alors $Γ₀ ⊨ φ$ pour un sous-ensemble fini $Γ₀$ de $Γ$.", juste: true, pourquoi: "Pour $⊢$, une preuve est finie et n'utilise qu'un nombre fini d'hypothèses. Pour $⊨$, rien n'oblige a priori à pouvoir se limiter à un nombre fini de prémisses : c'est le théorème de compacité." },
        { t: "La monotonie : si $Γ ⊨ φ$ et $Γ ⊆ Δ$, alors $Δ ⊨ φ$.", pourquoi: "Évidente pour $⊨$ aussi : plus de prémisses, moins de modèles, la conclusion reste vraie dans tous." },
        { t: "La réflexivité : si $φ ∈ Γ$, alors $Γ ⊨ φ$.", pourquoi: "Évidente : un modèle de $Γ$ rend vraie toute formule de $Γ$." },
      ],
    },
    {
      id: "mt33",
      niveau: 3,
      notions: ["proprietes-conseq", "derivation"],
      type: "vraifaux",
      affirmation: "Si $Γ$ est un ensemble infini de formules et que $Γ ⊢ φ$, alors la dérivation emploie une infinité d'éléments de $Γ$.",
      juste: false,
      pourquoi: "Une dérivation est une suite finie : elle n'emploie qu'un nombre fini d'hypothèses de $Γ$. C'est la finitude de $⊢$ : on a $Γ₀ ⊢ φ$ pour un sous-ensemble fini $Γ₀ ⊆ Γ$.",
    },
    {
      id: "mt15",
      niveau: 3,
      notions: ["fleches", "syntaxe-semantique"],
      type: "validite",
      premisses: ["Fa"],
      conclusion: "∀x Fx",
      explication: "Un individu qui a la propriété n'entraîne pas que tous l'aient. Le contre-modèle a deux éléments : *a* est $F$, l'autre non. Ce contre-modèle rend aussi hors de portée une preuve : par la correction, on saura qu'il n'existe aucune dérivation de $∀x Fx$ à partir de $Fa$.",
    },
    {
      id: "mt16",
      niveau: 3,
      notions: ["coherence", "syntaxe-semantique"],
      type: "contremodele",
      vraies: ["∀x(Fx → Gx)", "∃x Fx", "∃x ¬Gx"],
      fausses: [],
      consigne: "Construis une structure qui rend vraies les trois formules. Tu montres ainsi que l'ensemble est satisfiable ; par le théorème de correction (chapitre suivant), il est donc cohérent.",
    },
    {
      id: "mt17",
      niveau: 3,
      notions: ["coherence", "proprietes-conseq"],
      type: "refutation",
      formules: ["∀x(Fx → Gx)", "∃x Fx", "∀x ¬Gx"],
      explication: "Un arbre fermé exhibe l'*incohérence* de l'ensemble : de ces trois formules on dérive $⊥$. Par la propriété (b) du théorème de réduction, et comme $∀x ¬Gx$ équivaut à $¬∃x Gx$, cela revient à dire que ${∀x(Fx → Gx), ∃x Fx} ⊢ ∃x Gx$.",
    },
    {
      id: "mt18",
      niveau: 3,
      notions: ["metatheoremes"],
      type: "vraifaux",
      affirmation: "Toute règle admissible d'un système est dérivable dans ce système.",
      juste: false,
      pourquoi: "C'est la réciproque qui est vraie : toute règle dérivable est admissible. Une règle admissible préserve les théorèmes sans qu'on puisse la remplacer par une suite de pas du système ; la coupure du calcul des séquents sans coupure en est l'exemple classique.",
    },
    {
      id: "mt19",
      niveau: 3,
      notions: ["metatheoremes", "recurrence-demos"],
      type: "qcm",
      question: "Parmi ces énoncés, lequel est un métathéorème ?",
      options: [
        { t: "Dans la déduction naturelle, si $Γ ⊢ φ$ alors $Γ ⊨ φ$.", juste: true, pourquoi: "C'est un énoncé *sur* la relation $⊢$ (une propriété de tout le système), démontré dans le métalangage par récurrence sur les démonstrations." },
        { t: "$∀x(Fx → Gx), Fa ⊢ Ga$.", pourquoi: "C'est un théorème du système (plus exactement une dérivation, qu'on construit *dans* le système) ; un métathéorème parle de l'ensemble de tous les théorèmes." },
        { t: "$⊢ ∀x Fx → Fa$.", pourquoi: "C'est un théorème du système : une formule du langage-objet qu'on dérive." },
      ],
    },
    {
      id: "mt20",
      niveau: 3,
      notions: ["recurrence-formules"],
      type: "qcm",
      question: "Pour démontrer par récurrence sur les formules que la valeur d'une formule ne dépend que de l'assignation de ses variables libres, quel cas est le plus délicat ?",
      options: [
        { t: "Le cas d'un quantificateur $∀x φ$ : les assignations *s*[*x* ↦ *a*] et *s'*[*x* ↦ *a*] doivent encore être d'accord sur les variables libres de $φ$.", juste: true, pourquoi: "C'est là que l'ensemble des variables libres change (on perd *x*) ; il faut modifier les deux assignations de la même façon et appliquer l'hypothèse de récurrence à chaque élément *a*." },
        { t: "Le cas de la négation $¬φ$.", pourquoi: "Ce cas est immédiat : les variables libres de $¬φ$ sont celles de $φ$ et la valeur de $¬φ$ est l'opposée de celle de $φ$." },
        { t: "Le cas des formules atomiques.", pourquoi: "Ce cas est simple : la valeur d'une formule atomique ne dépend que des valeurs de ses termes, donc de ses variables, qui sont toutes libres." },
      ],
    },
    {
      id: "mt21",
      niveau: 4,
      notions: ["fleches", "proprietes-conseq"],
      type: "validite",
      premisses: [],
      conclusion: "∀x(Fx → Gx) → (∀x Fx → ∀x Gx)",
      explication: "Par le théorème de la déduction sémantique, cette validité équivaut à $∀x(Fx → Gx) ⊨ ∀x Fx → ∀x Gx$, c'est-à-dire à ${∀x(Fx → Gx), ∀x Fx} ⊨ ∀x Gx$.",
    },
    {
      id: "mt22",
      niveau: 4,
      notions: ["fleches", "syntaxe-semantique"],
      type: "validite",
      premisses: [],
      conclusion: "(∀x Fx → ∀x Gx) → ∀x(Fx → Gx)",
      explication: "La réciproque est fausse : dans une structure où $∀x Fx$ est faux, l'antécédent $∀x Fx → ∀x Gx$ est vrai, sans rien dire de chaque élément. Un domaine de deux éléments, avec $F$ vraie de l'un seulement et $G$ vraie d'aucun, réfute la formule : elle n'est pas valide, donc elle n'est pas un théorème d'un système correct.",
    },
    {
      id: "mt23",
      niveau: 4,
      notions: ["coherence", "syntaxe-semantique"],
      type: "vraifaux",
      affirmation: "Dans un système correct, tout ensemble de formules satisfiable est cohérent.",
      juste: true,
      pourquoi: "Si $Γ$ était incohérent, on aurait $Γ ⊢ ⊥$, donc par correction $Γ ⊨ ⊥$ ; mais $⊥$ est fausse dans toute structure, donc $Γ$ n'aurait aucun modèle. Contraposée : un modèle de $Γ$ interdit toute dérivation de $⊥$. (La réciproque, tout ensemble cohérent est satisfiable, est la complétude.)",
    },
    {
      id: "mt34",
      niveau: 4,
      notions: ["coherence", "derivation"],
      type: "vraifaux",
      affirmation: "Dans un système classique, si $Γ$ est incohérent, alors $Γ ⊢ φ$ pour toute formule $φ$.",
      juste: true,
      pourquoi: "De $Γ ⊢ ⊥$ on tire $Γ ⊢ φ$ par l'élimination de $⊥$ (*ex falso quodlibet*), pour n'importe quelle $φ$. Une théorie incohérente prouve tout : on la dit triviale. Cette propriété vaut aussi en logique intuitionniste ; pas dans les logiques paraconsistantes.",
    },
    {
      id: "mt24",
      niveau: 4,
      notions: ["proprietes-conseq", "fleches"],
      type: "qcm",
      question: "On sait que $Γ ⊨ φ$ et que $Γ ∪ {φ} ⊨ ψ$. Que peut-on en conclure sur $Γ$ et $ψ$ ?",
      options: [
        { t: "$Γ ⊨ ψ$ : c'est la propriété de coupure.", juste: true, pourquoi: "Une structure qui satisfait $Γ$ satisfait $φ$ (première hypothèse), donc $Γ ∪ {φ}$, donc $ψ$ (seconde hypothèse)." },
        { t: "$φ ⊨ ψ$.", pourquoi: "Rien n’autorise à oublier $Γ$ : $Γ ∪ {φ} ⊨ ψ$ n’entraîne pas $φ ⊨ ψ$ (on ne peut pas retirer des prémisses)." },
        { t: "$Γ ⊨ φ → ψ$ seulement, mais pas $Γ ⊨ ψ$.", pourquoi: "C'est vrai (théorème de la déduction), mais on a mieux : puisque $φ$ elle-même est conséquence de $Γ$, la coupure donne $Γ ⊨ ψ$." },
      ],
    },
    {
      id: "mt25",
      niveau: 4,
      notions: ["recurrence-demos", "systeme-formel"],
      type: "qcm",
      question: "Dans le système MIU, peut-on dériver le mot MU à partir de MI ?",
      options: [
        { t: "Non : le nombre de I d'un mot dérivable n'est jamais un multiple de 3, et MU en contient zéro.", juste: true, pourquoi: "L'invariant est vrai de l'axiome et préservé par les quatre règles (doubler et retrancher 3 préservent la non-divisibilité par 3) : c'est une récurrence sur les dérivations." },
        { t: "Oui, mais par une dérivation très longue qu'on n'a pas trouvée.", pourquoi: "Le raisonnement par invariant démontre qu'aucune dérivation, aussi longue soit-elle, n'existe : l'absence est prouvée, pas seulement non observée." },
        { t: "On ne peut pas le savoir : un système formel ne permet pas de démontrer qu'un mot n'est pas dérivable.", pourquoi: "Le système lui-même ne le démontre pas, mais le métalangage le permet : c'est précisément le rôle des métathéorèmes." },
      ],
    },
    {
      id: "mt26",
      niveau: 4,
      notions: ["semi-decidabilite", "metatheoremes"],
      type: "vraifaux",
      affirmation: "La complétude du premier ordre, jointe à l'effectivité du système de preuve, entraîne que l'ensemble des formules valides est semi-décidable, mais non qu'il est décidable.",
      juste: true,
      pourquoi: "Les formules valides sont exactement les théorèmes (complétude et correction), et les théorèmes sont semi-décidables (énumération des preuves). Leur indécidabilité est un résultat distinct, de Church et Turing (1936), qui ne découle pas de la complétude : la complétude ne fournit pas d'algorithme de décision.",
    },
    {
      id: "mt27",
      niveau: 4,
      notions: ["systeme-formel", "derivation"],
      type: "hilbert",
      l: "prop",
      systeme: "lukasiewicz",
      but: "p → p",
      consigne: "Dans le système de Łukasiewicz, dérive la formule $p → p$ : un théorème minuscule, qui demande déjà cinq lignes.",
      solution: [
        { formule: "(p → ((p → p) → p)) → ((p → (p → p)) → (p → p))", justif: "A2" },
        { formule: "p → ((p → p) → p)", justif: "A1" },
        { formule: "(p → (p → p)) → (p → p)", justif: "MP 2, 1" },
        { formule: "p → (p → p)", justif: "A1" },
        { formule: "p → p", justif: "MP 4, 3" },
      ],
    },
    {
      id: "sy39",
      niveau: 4,
      notions: [
        "lexique-meta"
      ],
      type: "vraifaux",
      affirmation: "Le signe $⊢$ a exactement le même sens dans « $Γ ⊢ φ$ » (dérivabilité), dans un séquent « $Γ ⊢ Δ$ » et dans « $S ⊢ □$ » (résolution).",
      juste: false,
      pourquoi: "Dans « $Γ ⊢ φ$ », on affirme qu'une dérivation existe dans un système. Un séquent est un objet qu'on écrit sans l'affirmer : on peut écrire un séquent non valide. Dans « $S ⊢ □$ », on affirme que l'ensemble de clauses S se réfute par résolution. Les trois emplois sont voisins, mais pas identiques."
    },
    {
      id: "mt28",
      niveau: 5,
      notions: ["fleches", "derivation"],
      type: "deduction",
      premisses: ["∃x(Fx ∧ Gx)", "∀x(Gx → Hx)"],
      conclusion: "∃x(Fx ∧ Hx)",
      consigne: "Démontre cette conséquence : on ouvre un témoin de l'existentielle, on le transporte le long de l'implication, puis on réintroduit l'existentielle.",
      solution: [
        ["∃x(Fx ∧ Gx)", 0, "hyp"],
        ["∀x(Gx → Hx)", 0, "hyp"],
        ["Fa ∧ Ga", 1, "hyp"],
        ["Fa", 1, "etE", 3],
        ["Ga", 1, "etE", 3],
        ["Ga → Ha", 1, "toutE", 2],
        ["Ha", 1, "impE", 6, 5],
        ["Fa ∧ Ha", 1, "etI", 4, 7],
        ["∃x(Fx ∧ Hx)", 1, "existeI", 8],
        ["∃x(Fx ∧ Hx)", 0, "existeE", 1, { de: 3, a: 9 }],
      ],
    },
    {
      id: "mt29",
      niveau: 5,
      notions: ["fleches", "metatheoremes"],
      type: "validite",
      premisses: ["∀x(Fx ∨ Gx)"],
      conclusion: "∀x Fx ∨ ∀x Gx",
      explication: "Cette conséquence est invalide : sur un domaine à deux éléments, où seul l'élément 1 est $F$ et seul l'élément 2 est $G$, chaque élément est $F$ ou $G$, mais ni tous ne sont $F$, ni tous ne sont $G$. Cette invalidité est démontrée *sémantiquement*, par une structure ; sa démontrabilité est donc exclue par correction : voilà la méthode du contre-modèle au service d'un énoncé de non-dérivabilité, un métathéorème.",
    },
    {
      id: "mt30",
      niveau: 5,
      notions: ["semi-decidabilite", "effectivite"],
      type: "qcm",
      question: "Un logicien propose un système formel dont l'ensemble des axiomes est « tous les énoncés vrais de l'arithmétique dans les entiers naturels ». Ce système est-il effectif au sens de la métathéorie ?",
      options: [
        { t: "Non : l'ensemble des axiomes n'est pas décidable, donc on ne pourrait pas vérifier mécaniquement qu'une ligne est un axiome.", juste: true, pourquoi: "D'après le théorème de Tarski sur l'indéfinissabilité de la vérité (chapitre « Codage de Gödel »), l'ensemble des énoncés vrais de l'arithmétique n'est même pas définissable dans l'arithmétique, a fortiori pas décidable. Le système serait complet, mais inutilisable : on ne pourrait ni contrôler ses preuves ni énumérer ses théorèmes." },
        { t: "Oui : il suffit d'ajouter tous les axiomes vrais, et le système est complet.", pourquoi: "Un système complet est possible à ce prix (complet pour l'arithmétique vraie), mais il n'est pas effectif : l'exigence de décidabilité des axiomes est précisément celle qui rend l'incomplétude de Gödel inévitable." },
        { t: "Oui, mais seulement si on se limite aux énoncés sans quantificateurs.", pourquoi: "Cette restriction change le sujet : on parlerait d'un tout autre système, et la question demande l'arithmétique complète." },
      ],
    },
  ],
};
