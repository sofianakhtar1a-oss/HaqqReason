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
    { id: "roles-metalangage", nom: "Langage-objet et métalangage : des rôles ; la logique pour étudier la logique ; le modèle réduit" },
    { id: "regles-notation", nom: "Axiomes comme règles sans prémisse, notation à barre, règle dérivée" },
    { id: "codage-formules", nom: "Les formules comme objets codés" },
    { id: "systemes-exemples", nom: "Des systèmes formels non logiques : Quine, l'intégrale ; substitution simultanée" },
    { id: "inconsistance", nom: "Contradiction et inconsistance : les notions définies deux fois" },
    { id: "choix-methode", nom: "Choisir sa méthode : preuve ou contre-modèle" },
  ],
  sections: [
    {
      id: "deux-niveaux",
      titre: "Deux niveaux de langage",
      blocs: [
        {
          b: "p",
          t: "Dans les chapitres de logique, on **emploie** la logique : on écrit des formules, on calcule leur valeur, on construit des preuves. Ce chapitre ouvre la métathéorie, qui change de point de vue : on prend le calcul logique lui-même pour objet d'étude, et on démontre des théorèmes *sur* lui. Pour le faire sans confusion, il faut d'abord ranger les langues qu'on parle. Si tu commences par ici, il te suffit de savoir qu'une **formule** est une phrase écrite avec des symboles : $∀x(Fx → Gx)$ se lit « pour tout *x*, si *x* est *F*, alors *x* est *G* », c'est-à-dire « tout *F* est *G* » (les premiers chapitres de la logique des prédicats en donnent le détail).",
        },
        {
          b: "ex",
          titre: "deux langues dans un même manuel",
          t: "Dans un manuel d'anglais écrit pour des francophones, on lit : « Le mot *cat* a trois lettres ; au pluriel, il prend un *s*. » Deux langues s'y côtoient : l'anglais, qu'on **étudie**, et le français, **dans lequel** on l'étudie. Personne ne les confond : la phrase française parle d'un mot anglais, elle ne parle pas de chats. La métathéorie fait de même avec les formules.",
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
          b: "rem",
          titre: "des rôles, non des sortes de langues",
          t: "« Langage-objet » et « métalangage » désignent deux **rôles**. Quand on étudie le langage du premier ordre avec des phrases françaises, le premier ordre est langage-objet et le français métalangage ; si l'on décrivait le français avec des formules, les rôles s'échangeraient. Le danger apparaît quand une même langue joue les deux rôles à la fois (le français parlant du français) : sans guillemets ni mise en retrait, on ne sait plus si l'on emploie ou si l'on mentionne, et l'on tombe dans des paradoxes comme celui du menteur.",
        },
        {
          b: "rem",
          titre: "la logique qu'on emploie pour étudier la logique",
          t: [
            "Quand on démontre un théorème sur un système formel, la complétude par exemple, on raisonne en français mathématique, avec des « donc », des « pour tout » et des récurrences : c'est une logique d'usage, informelle, qui précède la théorie qu'on construit. Il n'y a pas de cercle vicieux, parce qu'on distingue le niveau où l'on démontre (le métalangage, le raisonnement ordinaire) du niveau dont on parle (le système formel, objet d'étude). On peut à son tour étudier ce raisonnement d'usage avec les outils de la logique mathématique : c'est la **métamathématique**.",
            "Une théorie logique est un modèle mathématique, au même titre qu'une équation modélise le mouvement d'une bille. Ce qu'elle modélise n'est pas un objet (un nombre, un ensemble) mais l'activité du mathématicien : énoncer, déduire, démontrer. Les formules, les preuves formelles et les structures sont des objets mathématiques qui représentent des énoncés, des raisonnements et des interprétations. D'où l'aspect circulaire, signalé par D. Lacombe : les mathématiques servent à étudier la façon dont on fait des mathématiques, et il faut déjà un métalangage « naïf » pour le faire. On comprend d'ailleurs mieux la logique à mesure qu'on a pratiqué davantage de mathématiques ; en retour, elle éclaire des gestes que le mathématicien fait sans les nommer.",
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
              t: "$Γ ⊢ φ$ : dérivabilité dans un système (ce chapitre). Le même signe sépare aussi deux listes dans un séquent $Γ ⊢ Δ$, objet qu'on peut écrire sans le démontrer (chapitre « Le calcul des séquents » de la logique propositionnelle), et note, dans $S ⊢ □$, la réfutation d'un ensemble de clauses par résolution. $⊬$ nie l'existence de la preuve. Dans d'anciens cours, $⊢$ note parfois la validité intuitive, puis sémantique, d'un raisonnement, avant toute définition de système de preuve : devant un $⊢$, il faut savoir lequel des deux sens est visé (voir plus bas)."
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
              t: "Les signes d'ensembles du métalangage, définis dans le chapitre « Le langage des propositions » (induction structurelle). Dans ce cours, ⊆ admet l'égalité et ⊂ note l'inclusion stricte (⊊ la souligne). Beaucoup de manuels écrivent pourtant ⊂ pour l'inclusion large : « une partie finie Γ₀ ⊂ Γ » peut être Γ lui-même, et « PA ⊂ T » veut dire que tous les axiomes de PA sont des axiomes de T. Ne pas confondre l'inclusion (A ⊆ B) avec l'appartenance (a ∈ A), ni avec l'implication (→) ou la conséquence (⊨)."
            },
            {
              titre: "□ : trois sens à ne pas mélanger",
              t: "Clause vide en résolution ; opérateur de nécessité en logique modale ; prouvabilité dans « La logique de la prouvabilité » (□A : A est démontrable dans PA)."
            }
          ]
        },
        {
          b: "h",
          t: "Lire les manuels anglophones",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les formules", t: "affectation de variables = *assignment* ; formule bien formée = *well-formed formula* (wff) ; formule atomique = *atomic formula* ; formule close = *sentence* ; terme clos = *closed term* ; variable libre ou liée = *free* ou *bound variable* ; portée d'un quantificateur = *scope* ; domaine = *domain* ou *universe*." },
            { titre: "La sémantique", t: "modèle = *model* ; conséquence logique = *logical* ou *semantic consequence* ; équivalence logique = *logical equivalence* ; table de vérité = *truth table* ; tautologie = *tautology* ; ensemble définissable = *definable set* ; tiers exclu = *law of excluded middle*." },
            { titre: "La preuve", t: "déduction naturelle = *natural deduction* ; règle d'inférence = *rule of inference* ; hypothèse = *assumption* ; explosion = *ex falso quodlibet* ; constante fraîche = *fresh* ou *new constant* ; témoin de Henkin = *Henkin witness*." },
            { titre: "Les théories et les théorèmes", t: "théorie cohérente = *consistent theory* ; théorie complète = *complete theory* ; théorème de correction (ou de validité) = *Soundness Theorem* ; théorème de complétude = *Completeness Theorem* ; théorème de compacité = *Compactness Theorem* ; théorème d'incomplétude = *Incompleteness Theorem* ; codage de Gödel = *Gödel numbering* ; fonction récursive primitive = *primitive recursive function*." },
          ],
        },
        {
          b: "histoire",
          titre: "d'où vient le signe ⊢",
          t: "Le signe vient de l'*Idéographie* de Frege (1879) : un petit trait vertical, le « trait de jugement », placé devant le trait horizontal du contenu, affirme que ce contenu est vrai. Russell et Whitehead le gardent dans les *Principia Mathematica* pour dire « est affirmé » ; les manuels modernes en ont fait le signe de la dérivabilité, $Γ ⊢ φ$.",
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
          b: "rem",
          titre: "implication et conséquence chez Quine",
          t: "Quine insiste sur une différence de niveau : « $P → Q$ » est une proposition, tandis que « P implique Q » est une assertion *sur* des propositions. Dire que « P et Q implique P », c'est affirmer que la forme $(P ∧ Q) → P$ est vraie quelles que soient les valeurs de $P$ et $Q$. C'est la différence entre le connecteur $→$ du langage-objet et la relation de conséquence $⊨$ du métalangage.",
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
          b: "ex",
          titre: "le fumier de saint Augustin",
          t: "Une vieille histoire, attribuée à saint Augustin, illustre la confusion. « Cet homme était terrible : du fumier sortait de sa bouche. » — « Comment cela ? » — « Il a dit : “le fumier sent mauvais”, et tout ce qu'il dit sort de sa bouche. » Ce qui sort de la bouche, ce sont des **mots** (le mot « fumier », mentionné), non la chose qu'il désigne : le raisonnement passe de la mention à l'usage. Version moderne : « “Paris” a cinq lettres ; Paris est la capitale de la France ; donc une capitale a cinq lettres. »",
        },
        {
          b: "ex",
          titre: "le nom d'un nom",
          t: "« Paris » est un nom de ville. « “Paris” » est le nom de ce nom, et « “ “Paris” ” » un nom de ce deuxième nom : on peut monter indéfiniment de niveau. Les guillemets de mention ne servent donc pas à rapporter des paroles, mais à parler du mot, chaque niveau exigeant ses propres guillemets.",
        },
        {
          b: "histoire",
          titre: "le Chevalier blanc de Lewis Carroll",
          t: "Dans *De l'autre côté du miroir*, le Chevalier blanc annonce une chanson et distingue quatre choses : la chanson elle-même (*A-sitting on a Gate*), son nom (*The Aged Aged Man*), la façon dont on l'appelle (*Ways and Means*) et la façon dont on appelle ce nom (*Haddocks' Eyes*). C'est une application récursive de la distinction entre usage et mention : chaque niveau est le nom du précédent. Il a raison sur le principe, un nom de nom est un autre objet linguistique, qui exige d'autres guillemets, et l'on peut itérer à l'infini.",
        },
        {
          b: "rem",
          titre: "les guillemets, en pratique",
          t: "Dans ce cours, par commodité, on n'écrit pas toujours les guillemets : une formule composée avec $Γ ⊢ φ$ ou « la formule $φ → ψ$ » est lisible comme une mention. Le principe, lui, reste strict : *toute formule qui apparaît dans une phrase du métalangage y est mentionnée*. Une écriture où figure une lettre grecque, comme $¬φ$, n'est ni du français ni du langage-objet : elle se lit « la **concaténation** de $¬$ et de la formule $φ$ », et ni des guillemets ordinaires ni la simple juxtaposition des signes ne conviendraient. Le chapitre « Le langage des propositions » en donne la raison et le piège des parenthèses (section « Des phrases aux variables », remarque « que désigne au juste « $¬φ$ » ? »), avec les quasi-guillemets de Quine.",
        },
        {
          b: "histoire",
          titre: "Tarski, la vérité et la hiérarchie des langues",
          t: "Alfred Tarski montre en 1933 qu'on ne peut pas définir la vérité des phrases d'un langage *dans ce langage même* sans tomber dans le paradoxe du menteur : il faut un métalangage plus riche, qui peut devenir à son tour langage-objet d'un méta-métalangage. Sa **convention T** exige d'une définition de la vérité qu'elle entraîne, pour chaque phrase, une équivalence comme « *la neige est blanche* » est vraie si et seulement si la neige est blanche : la phrase est mentionnée à gauche et employée à droite. Le chapitre « Tarski et la hiérarchie des langages » de la logique « Paradoxes et vérité » développe ces idées ; le chapitre « Codage de Gödel et diagonalisation » démontre l'indéfinissabilité de la vérité arithmétique.",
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
          b: "rem",
          titre: "d'autres notions de preuve",
          t: "La définition précédente vise les systèmes usuels ; ce n'est pas la seule notion de preuve. Dans l'Ω-logique introduite par Woodin en théorie des ensembles, une preuve est un objet infini (un ensemble de réels de forme particulière) ; dans les réseaux de preuve de Girard, c'est un graphe. Ce que ces notions partagent : elles obéissent à des règles syntaxiques, alors que la validité renvoie à une interprétation.",
        },
        {
          b: "rem",
          titre: "un modèle réduit des mathématiques",
          t: "Un système formel ne prétend pas être la pensée mathématique elle-même, mais en construire une maquette précise (un « modèle réduit », disent Cori et Lascar), comme un espace vectoriel de dimension 3 modélise l'espace où nous vivons : personne ne confond les deux, mais l'un éclaire l'autre. La particularité de la logique est que la réalité modélisée est ici l'activité mathématique elle-même, ses définitions et ses démonstrations. On peut démontrer des théorèmes sur la maquette (correction, complétude, incomplétude) et en tirer des enseignements sur les mathématiques réelles, à condition de ne pas confondre la maquette et l'original : le mathématicien ne rédige pas ses preuves en formules, et le logicien lui-même ne confond pas sa manière de raisonner (en mots, au niveau du métalangage) avec le système qu'il étudie. Ce qui est formalisé, c'est un modèle de la preuve, non la preuve rédigée.",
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
          b: "rem",
          titre: "un axiome n'a pas à être évident",
          t: "Au sens traditionnel, un axiome est une vérité évidente qu'on admet sans preuve (chapitre « Raisonnements mathématiques » de la logique des prédicats). Dans un système formel, c'est seulement une **formule de départ** : l'axiome MI du système MIU n'est ni évident, ni vrai, ni faux, c'est un mot. Qu'un axiome soit vrai, ou évident, est une question sur une **interprétation** du système, non sur le système lui-même. Et « indémontrable » n'a pas de sens absolu : dans son propre système, un axiome se démontre en une ligne. La bonne question est de savoir s'il est **indépendant**, c'est-à-dire non démontrable à partir des *autres* axiomes (chapitre « La correction », section « La correction du système de Hilbert »).",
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
          b: "h",
          t: "Axiomes, règles et notation",
        },
        {
          b: "p",
          t: "On peut ranger les axiomes parmi les règles, comme des règles **sans prémisse** (« on peut toujours écrire cette formule ») : une règle à une ou plusieurs prémisses transforme des formules déjà écrites, une règle sans prémisse en pose une de plus. Avec cette convention, une démonstration est une suite où chaque ligne est une hypothèse ou le résultat d'une règle appliquée à des lignes antérieures. On note une règle par une **barre horizontale** : les prémisses au-dessus, la conclusion au-dessous, le nom de la règle à côté ; pour un axiome, il n'y a rien au-dessus de la barre. Une preuve s'assemble alors en arbre, dont la racine est la formule prouvée et dont les feuilles sont les axiomes et les hypothèses.",
        },
        {
          b: "argument",
          premisses: ["φ", "φ → ψ"],
          conclusion: "ψ",
          legende: "Le modus ponens écrit comme une règle : les prémisses au-dessus de la barre, la conclusion au-dessous.",
        },
        {
          b: "ex",
          titre: "une règle dérivée",
          t: "Sur les égalités entre entiers, prenons pour règle primitive « de a = b, tirer a + 1 = b + 1 ». En l'appliquant deux fois, on obtient a + 1 + 1 = b + 1 + 1, que l'on lit a + 2 = b + 2 : la règle « de a = b, tirer a + 2 = b + 2 » est **dérivée**. Elle n'ajoute rien à ce qu'on peut démontrer ; on l'emploie comme raccourci.",
        },
        {
          b: "rem",
          titre: "les axiomes sont dans le langage, les règles hors du langage",
          t: "Les axiomes sont des formules du langage ; les règles appartiennent au métalangage. On ne peut pas les faire entrer dans le langage sans régression : si l'on ajoutait le modus ponens comme un axiome (« si $φ$ et si $φ → ψ$, alors $ψ$ »), il faudrait encore une règle pour l'appliquer. C'est la régression de « Ce que la tortue dit à Achille » (Lewis Carroll, 1895).",
        },
        {
          b: "h",
          t: "De quoi sont faites les formules ?",
        },
        {
          b: "p",
          t: "Une formule est d'abord une suite de signes. Mais, pour que les théorèmes sur les formules soient des théorèmes de mathématiques ordinaires, on peut décider qu'une formule est un objet de la théorie des ensembles : on associe à chaque symbole un entier, et à chaque formule composée une suite finie d'objets déjà codés. Le choix du codage est arbitraire ; seul compte qu'il soit sans ambiguïté et que la formation des formules soit calculable. Le chapitre « Codage de Gödel et diagonalisation » en donne un autre, par des entiers.",
        },
        {
          b: "ex",
          titre: "un codage du calcul propositionnel",
          t: "La lettre pᵢ est le couple (0, i). La négation a le numéro 1, l'implication 2, la disjonction 3, la conjonction 4 ; une formule composée est la suite formée du numéro de son connecteur et des codes de ses composantes. Ainsi ¬φ se code (1, φ) et φ → ψ se code (2, φ, ψ). La formule p₃ ∨ ¬p₁ devient (3, (0, 3), (1, (0, 1))), et la suite (2, (0, 1), (1, (0, 2))) code p₁ → ¬p₂. Ce codage fait apparaître l'arbre de la formule et se passe de parenthèses.",
        },
        {
          b: "h",
          t: "Deux systèmes qui ne sont pas des logiques",
        },
        {
          b: "p",
          t: "Un système formel n'a pas besoin de parler de logique. Voici deux exemples, où tout se fait par manipulation de symboles.",
        },
        {
          b: "ex",
          titre: "un système équationnel de Quine",
          t: [
            "Quine a proposé, dans les années 1930, un système où tout est équation entre expressions construites avec la seule soustraction. Deux axiomes : (A) x = x − (y − y) ; (B) x − (y − z) = z − (y − x). Deux règles : (S) substituer une même expression à toutes les occurrences d'une variable ; (R) si α = β est déjà dérivée, remplacer, où l'on veut, une occurrence de l'un des deux membres par l'autre (l'égalité étant symétrique, dans les deux sens).",
            "On lit une dérivation ligne à ligne : chaque ligne porte un numéro, une équation, et une justification qui cite un axiome, un théorème précédent avec la substitution employée, ou deux équations dont l'une sert à remplacer un membre dans l'autre. En voici une, qui établit x = y − (y − x) :",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "x = x − (y − y) (axiome A).",
            "x − (y − z) = z − (y − x) (axiome B).",
            "x − (y − y) = y − (y − x) (ligne 2, en substituant y à z).",
            "x = y − (y − x) (lignes 1 et 3 : dans la ligne 1, on remplace le membre x − (y − y) par y − (y − x)).",
          ],
        },
        {
          b: "rem",
          t: "À aucun moment on n'a eu besoin de comprendre ce que veut dire la soustraction : c'est le trait d'un système formel. On attribue à Quine le résultat que ces deux axiomes engendrent toutes les équations vraies de ce fragment, ce qui ferait de lui un petit exemple de ce qu'on demande à un système : engendrer exactement les énoncés vrais (correction) et tous les énoncés vrais (complétude). Quand on remplace plusieurs variables d'un coup, la substitution est **simultanée** : on lit l'expression de départ une seule fois et on remplace chaque variable par son image, sans réexaminer ce qu'on vient d'écrire. Avec x remplacée par y et y par x, on échange les deux variables, ce qu'une suite de substitutions successives ne ferait pas.",
        },
        {
          b: "ex",
          titre: "un système de calcul : l'intégrale des polynômes",
          t: [
            "Pour des fonctions polynomiales, notons I(f, a, b) l'intégrale de f entre a et b. Axiomes : (A1) si f = f₁ + f₂, alors I(f, a, b) = I(f₁, a, b) + I(f₂, a, b) ; (A2) si f = −f₁, alors I(f, a, b) = −I(f₁, a, b) ; (A3) si f = c·f₁ (c constante), alors I(f, a, b) = c·I(f₁, a, b) ; (A4) si f = xⁿ, alors I(f, a, b) = (bⁿ⁺¹ − aⁿ⁺¹)/(n + 1) ; (A5) si a < b < c, alors I(f, a, c) = I(f, a, b) + I(f, b, c) ; (A6) I(f, a, b) = −I(f, b, a). Règles : modus ponens, remplacement des égaux par des égaux, substitution.",
            "Pour f(x) = x³ − 7x² : I(f, 0, 1) = I(x³, 0, 1) + I(−7x², 0, 1) (A1) ; = 1/4 + I(−7x², 0, 1) (A4, n = 3) ; = 1/4 − 7·I(x², 0, 1) (A3, c = −7) ; = 1/4 − 7/3 (A4, n = 2) ; soit −25/12. À chaque ligne, on n'emploie qu'un axiome et un remplacement d'égaux.",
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
          b: "ex",
          titre: "la réponse qu'on attend",
          t: "Tu as envoyé une lettre sans savoir si l'on te répondra, ni quand. Si la réponse arrive, tu le sais ; tant qu'elle n'est pas arrivée, tu ne peux jamais conclure qu'elle n'arrivera pas. Un ensemble semi-décidable ressemble à cela : le « oui » finit par arriver quand il est vrai, le « non » ne s'annonce jamais. Décider, c'est au contraire disposer d'une méthode qui conclut toujours, dans un sens ou dans l'autre, comme chercher un mot dans un dictionnaire : à sa place alphabétique, on le trouve ou l'on constate qu'il n'y est pas.",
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
            { titre: "$Γ ⊢ φ$ : la conséquence syntaxique", t: "Se lit « $Γ$ démontre $φ$ », ou « $φ$ est dérivable à partir de $Γ$ ». Il existe une dérivation de $φ$ dont les hypothèses sont dans $Γ$. C'est une question d'*existence d'une preuve* : un objet fini, construit selon des règles, sans regard pour le sens des symboles." },
            { titre: "$Γ ⊨ φ$ : la conséquence sémantique", t: "Se lit « $Γ$ entraîne $φ$ », ou « $φ$ est conséquence (sémantique) de $Γ$ ». Dans toute structure et pour toute assignation des variables qui rend vraies toutes les formules de $Γ$, la formule $φ$ est vraie. C'est une question de *vérité dans tous les modèles* : une quantification sur une infinité de structures, dont certaines sont infinies." },
          ],
        },
        {
          b: "rem",
          titre: "lire les autres emplois",
          t: "Sans rien à gauche, $⊢ φ$ se lit « $φ$ est un théorème » et $⊨ φ$ « $φ$ est valide ». Avec une structure à gauche, *M ⊨ φ* se lit « *M* satisfait $φ$ », ou « $φ$ est vraie dans *M* ». Les signes barrés nient : $Γ ⊬ φ$ se lit « $Γ$ ne démontre pas $φ$ », et $Γ ⊭ φ$ « $Γ$ n'entraîne pas $φ$ ». Les noms des signes (tourniquet, double tourniquet) et un moyen de ne pas les confondre sont au chapitre « Conséquence et équivalence ».",
        },
        {
          b: "ex",
          titre: "deux façons de savoir qu'une chose suit d'une autre",
          t: "Aux échecs, on peut se demander si une position s'obtient depuis la position de départ par des coups permis. On le montre en exhibant une suite de coups, que l'arbitre vérifie un à un sans juger de la beauté de la partie : c'est l'esprit de $⊢$, des règles, une suite finie de pas, une vérification mécanique. La question « $φ$ est-elle vraie dans toutes les situations où les formules de $Γ$ le sont ? » est d'une autre nature : on ne regarde plus des coups, mais toutes les situations possibles. C'est $⊨$.",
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
          t: "Ces trois propriétés (réflexivité, monotonie, coupure) définissent ce qu'est une « relation de conséquence » au sens de Tarski ; Tarski les écrit sur l'opérateur *Cn* qui à $Γ$ associe l'ensemble de ses conséquences : $Γ$ est inclus dans *Cn*($Γ$) ; si $Γ ⊆ Δ$, alors *Cn*($Γ$) est inclus dans *Cn*($Δ$) ; et *Cn*(*Cn*($Γ$)) = *Cn*($Γ$). Les ensembles égaux à leur propre clôture sont les théories (définies plus bas). Les logiques **non monotones** (raisonnement par défaut, logique des connaissances révisables) renoncent à la monotonie : on y retire des conclusions quand on ajoute des informations (exemple de l'oiseau Tweety au chapitre « Conséquence et équivalence »). Les logiques sous-structurales (logique linéaire, de la pertinence) en abandonnent d'autres. Ce cours reste dans le cadre classique, où les trois propriétés valent.",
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
          b: "p",
          t: "Chaque notion sémantique de la logique a un double syntaxique. Avant d'aller plus loin, voici la liste des couples, car on les rencontrera sans cesse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tautologie et théorème", t: "$⊨ φ$ (vraie partout) d'un côté, $⊢ φ$ (démontrable sans hypothèse) de l'autre." },
            { titre: "Contradiction et formule inconsistante", t: "$φ$ n'a aucun modèle ; ou bien, côté preuve, on dérive $⊥$ de $φ$, ce qui revient à $⊢ ¬φ$." },
            { titre: "Formule contingente", t: "Ni tautologie, ni contradiction. Côté preuve, on ne peut la définir que négativement (ni théorème, ni inconsistante), faute de procédure finie qui la certifie ; par table, une ligne vraie et une ligne fausse suffisent." },
            { titre: "Équivalence et interdérivabilité", t: "$φ ≡ ψ$ d'un côté ; de l'autre, $φ ⊢ ψ$ et $ψ ⊢ φ$." },
            { titre: "Insatisfiable et inconsistant (pour un ensemble)", t: "Aucun modèle ; ou bien $⊥$ dérivable. Un ensemble est **consistant** s'il n'est pas inconsistant, définition négative aussi." },
            { titre: "Argument valide et argument prouvablement valide", t: "$Γ ⊨ φ$ d'un côté, $Γ ⊢ φ$ de l'autre." },
          ],
        },
        {
          b: "thm",
          nom: "Contradiction et inconsistance",
          t: [
            "Pour toute formule $φ$ : $φ ⊢ ⊥$ si et seulement si $⊢ ¬φ$.",
            "Un ensemble $Γ$ dérive $⊥$ si et seulement s'il dérive à la fois une formule $ψ$ et sa négation $¬ψ$ : les deux définitions de l'incohérence coïncident.",
          ],
          preuve: [
            "(⇒) D'une dérivation de $⊥$ à partir de $φ$, on fait une sous-preuve d'hypothèse $φ$ qui atteint $⊥$ ; l'introduction de $¬$ donne $¬φ$ sans hypothèse. (⇐) De $⊢ ¬φ$ et de l'hypothèse $φ$, l'élimination de $¬$ donne $⊥$.",
            "Si $Γ ⊢ ψ$ et $Γ ⊢ ¬ψ$, l'élimination de $¬$ donne $Γ ⊢ ⊥$. Réciproquement, si $Γ ⊢ ⊥$, l'explosion ($⊥$ d'où l'on tire n'importe quoi) donne $Γ ⊢ ψ$ et $Γ ⊢ ¬ψ$, pour toute formule $ψ$. ∎",
          ],
        },
        {
          b: "thm",
          nom: "Réduction de la conséquence à l'insatisfiabilité",
          t: [
            "(a) $Γ ⊨ φ$ si et seulement si $Γ ∪ {¬φ}$ est insatisfiable.",
            "(b) $Γ ⊢ φ$ si et seulement si $Γ ∪ {¬φ}$ est incohérent, dans tout système classique usuel.",
          ],
          preuve: [
            "(a) C'est le théorème du chapitre « Conséquence et équivalence », avec des structures à la place des valuations. Une structure satisfait $Γ ∪ {¬φ}$ exactement quand elle satisfait $Γ$ et ne satisfait pas $φ$. Il n'en existe aucune si et seulement si toute structure qui satisfait $Γ$ satisfait $φ$, c'est-à-dire $Γ ⊨ φ$.",
            "(b) Si $Γ ⊢ φ$, alors de $Γ ∪ {¬φ}$ on dérive à la fois $φ$ et $¬φ$, donc $⊥$ : l'ensemble est incohérent. Réciproquement, si $Γ ∪ {¬φ} ⊢ ⊥$, la règle de réduction à l'absurde donne $Γ ⊢ φ$. C'est ici qu'on utilise le caractère classique du système : en logique intuitionniste, seul le premier sens vaut.",
          ],
        },
        {
          b: "p",
          t: "Ce théorème explique le succès des méthodes de réfutation : montrer qu'un argument est valide revient à montrer que ses prémisses jointes à la négation de sa conclusion sont contradictoires. Les arbres et la résolution fonctionnent ainsi.",
        },
        {
          b: "p",
          t: "Prouver est facile à contrôler : une preuve est un objet fini, qu'on vérifie ligne à ligne. Réfuter est facile par un modèle : une structure suffit, alors que montrer qu'*aucune* preuve n'existe demande de raisonner sur toutes les preuves possibles. Le théorème de complétude ($⊢ φ$ si et seulement si $⊨ φ$) autorise donc à choisir la voie la plus commode (l'asymétrie est détaillée au chapitre « La correction »). Voici le bon choix pour chaque question.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$φ$ est-elle valide ?", t: "Oui : une preuve sans hypothèse. Non : une structure qui la rend fausse." },
            { titre: "$φ$ est-elle une contradiction ?", t: "Oui : une preuve de $¬φ$ (ou de $φ ⊢ ⊥$). Non : une structure qui la rend vraie." },
            { titre: "$φ$ et $ψ$ sont-elles équivalentes ?", t: "Oui : deux preuves, de $φ ⊢ ψ$ et de $ψ ⊢ φ$. Non : une structure où l'une est vraie et l'autre fausse." },
            { titre: "Un ensemble est-il satisfiable ?", t: "Oui : une structure qui rend toutes ses formules vraies. Non : une preuve de $⊥$ à partir de lui." },
            { titre: "Un argument est-il valide ?", t: "Oui : une preuve de la conclusion à partir des prémisses. Non : un contre-modèle, qui rend les prémisses vraies et la conclusion fausse." },
          ],
        },
        {
          b: "p",
          t: "Le **théorème de la déduction sémantique** du chapitre « Conséquence et équivalence » vaut au premier ordre : $Γ ∪ {φ} ⊨ ψ$ si et seulement si $Γ ⊨ φ → ψ$ (même preuve, avec des couples structure-assignation à la place des valuations). Sa version syntaxique, $Γ ∪ {φ} ⊢ ψ$ si et seulement si $Γ ⊢ φ → ψ$, est étudiée au chapitre « Comparer les systèmes de preuve » (au premier ordre, elle exige que la dérivation ne généralise sur aucune variable libre de $φ$).",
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
          b: "ex",
          titre: "une règle justifiée par le sens, employée sans le sens",
          t: [
            "On démontre une fois pour toutes, sur les entiers, que k × (a + b) = k × a + k × b. Ensuite, on développe (x + 2)(x + 3) avec des lettres, sans plus penser à des quantités : c'est un emploi purement syntaxique de la règle, qui remplace un motif d'écriture par un autre. Elle reste valable parce qu'on l'a justifiée au départ par le sens.",
            "Il en va de même en logique : on établit l'équivalence $¬∀x Fx ≡ ∃x ¬Fx$ en regardant le sens (une notion sémantique) ; ensuite, on l'applique comme une règle d'écriture. Les règles de déduction sont de même justifiées par le sens (elles préservent la vérité), puis appliquées mécaniquement : c'est ce que garantit la correction du système. Les mathématiciens passent sans cesse de l'un à l'autre : repérer la structure logique de « si un nombre premier p divise ab, alors p divise a ou p divise b » aide à la comprendre, et la comprendre aide à repérer cette structure.",
          ],
        },
        {
          b: "ex",
          titre: "même construction, sens différents",
          t: "Les deux énoncés « n est premier et n est impair » et « si n est premier alors n est impair » ont la même construction syntaxique : deux propositions reliées par un connecteur. L'usage mathématique leur donne pourtant des interprétations différentes : le second est souvent lu comme universel (« pour tout n »), et il est alors faux, par n = 2. L'étude de la syntaxe, de la sémantique et de leur relation est précisément l'objet de la logique ; les mathématiciens, eux, ne surveillent la syntaxe qu'en cas d'ambiguïté.",
        },
        {
          b: "p",
          t: "Chaque notion syntaxique a un jumeau sémantique : *théorème* et *formule valide*, *conséquence prouvable* et *conséquence logique*, *cohérent* et *satisfiable*. La question centrale de la métathéorie est de savoir si ces jumeaux coïncident. Ils ne coïncident pas toujours, et c'est ce qui fait l'intérêt du sujet : pour le premier ordre, oui (correction et complétude) ; pour le second ordre avec sémantique pleine, non (aucun système effectif ne capture $⊨$) ; pour l'arithmétique, les théorèmes d'incomplétude montrent un écart entre « vrai dans ℕ » et « démontrable dans une théorie donnée ».",
        },
        {
          b: "histoire",
          titre: "Boole : un formalisme né de l'intuition",
          t: "George Boole (*Les lois de la pensée*, 1854) pose deux conditions à l'usage des signes : leur interprétation est conventionnelle, mais, dans un même raisonnement, on ne change jamais le sens fixé ; et les lois du calcul ne reposent que sur le sens préalablement fixé des symboles. Un signe est ainsi une marque arbitraire, d'interprétation fixée, combinable à d'autres selon des lois qui dépendent de leurs interprétations. On retrouve les deux contraintes dans la logique moderne : une interprétation fixée une fois pour toutes dans un contexte (pas d'équivoque), et des règles justifiées par l'interprétation (la correction). Le va-et-vient est celui des deux niveaux : on interprète (sémantique), on calcule sans interpréter (syntaxe), puis on réinterprète le résultat. Les règles du calcul n'ont pas été choisies au hasard : elles ont été trouvées en observant ce que l'esprit fait quand il raisonne. Le formalisme garantit la validité et allège le raisonnement ; il ne remplace pas l'intuition, et n'est pas non plus inférieur à elle : un formalisme fécond s'élabore à partir de l'intuition.",
        },
        {
          b: "rem",
          titre: "des logiques déséquilibrées",
          t: "Pour une logique donnée, la syntaxe et la sémantique ne s'accordent pas toujours. Dans un cas, on a des règles de preuve mais aucune sémantique à la fois correcte, complète et simple : c'est l'impression que donnait la logique intuitionniste avant les modèles de Kripke. Dans l'autre, la sémantique est naturelle mais aucun système de preuve fini ne lui correspond : c'est le second ordre à sémantique pleine (chapitre « Ni complétude, ni compacité » de la logique du second ordre). La logique classique du premier ordre a les deux, et ils coïncident.",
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
          b: "ex",
          titre: "une image : le détecteur de fumée",
          t: [
            "Un système de preuve ressemble à un détecteur de fumée. Il « sonne » quand il démontre $φ$ à partir de $Γ$ ; il y a « vraiment le feu » quand $Γ ⊨ φ$. Un détecteur **correct** ne donne jamais de fausse alerte : s'il sonne, il y a le feu. Un détecteur **complet** ne laisse passer aucun feu : s'il y a le feu, il sonne.",
            "Chacune des deux qualités est facile à obtenir seule : un détecteur débranché ne donne jamais de fausse alerte (il est correct), une sirène qui hurle sans arrêt ne manque aucun feu (elle est complète). On veut les deux à la fois, et la logique du premier ordre a des systèmes qui les ont (chapitres « La correction » et « La complétude »).",
          ],
        },
        {
          b: "def",
          titre: "théorie, théorie complète, extension conservative",
          t: [
            "Une **théorie** est un ensemble de formules closes sous la conséquence : si $T ⊢ φ$ (avec $φ$ close), alors $φ ∈ T$. On la présente souvent par des **axiomes** : $Γ$ engendre la théorie des conséquences de $Γ$.",
            "Une théorie cohérente $T$ est **complète** si, pour toute formule close $φ$ du langage, $T ⊢ φ$ ou $T ⊢ ¬φ$. À ne pas confondre avec la complétude d'un système de preuve, qui démontre tout ce qui est valide (chapitre « La complétude »), ni avec la complétude fonctionnelle d'un ensemble de connecteurs, qui suffit à exprimer toutes les fonctions de vérité (chapitre « Fonctions de vérité, connecteurs et circuits » de la logique propositionnelle).",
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
        {
          b: "rem",
          titre: "pour aller plus loin",
          t: "Trois lectures, en anglais : G. Hunter, *Metalogic: An Introduction to the Metatheory of Standard First-Order Logic* (1971), une introduction progressive ; S. C. Kleene, *Mathematical Logic* (1967), un traité classique ; P. Teller, *A Modern Formal Logic Primer* (1989), un cours élémentaire.",
        },
        {
          b: "retenir",
          t: [
            "Un métathéorème parle d'un système ; un théorème du système est une formule qu'on y dérive.",
            "Correction : pas de fausse alerte ($Γ ⊢ φ$ entraîne $Γ ⊨ φ$). Complétude : aucun feu manqué ($Γ ⊨ φ$ entraîne $Γ ⊢ φ$).",
            "« Complet » a trois sens : un système de preuve (tout le valide est démontrable), une théorie (elle tranche toute phrase), un ensemble de connecteurs (il exprime toutes les fonctions de vérité).",
            "Toute règle dérivable est admissible ; l'inverse est faux.",
          ],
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
      id: "mt40",
      niveau: 1,
      notions: ["usage-mention"],
      type: "qcm",
      question: "Quelle phrase est correcte ?",
      options: [
        { t: "« Paris » a cinq lettres.", juste: true, pourquoi: "On parle du mot : il est mentionné, donc entre guillemets. La ville, elle, n'a pas de lettres." },
        { t: "Paris a cinq lettres.", pourquoi: "Sans guillemets, le mot est employé et désigne la ville, qui n'a pas de lettres : la phrase est fausse ou absurde." },
        { t: "Paris est « la capitale de la France ».", pourquoi: "Ici, on parle bien de la ville, non du mot : les guillemets seraient trompeurs." },
      ],
    },
    {
      id: "mt41",
      niveau: 1,
      notions: ["regles-notation"],
      type: "vraifaux",
      affirmation: "On peut voir un axiome comme une règle sans prémisse.",
      juste: true,
      pourquoi: "Une règle à prémisses transforme des formules déjà écrites ; une règle sans prémisse en pose une de plus : « on peut toujours écrire cette formule ». C'est ce qu'est un axiome, qui, dans la notation à barre, n'a rien au-dessus de la barre.",
    },
    {
      id: "mt61",
      niveau: 1,
      notions: ["langage-objet"],
      type: "qcm",
      question: "Dans un manuel d'anglais écrit en français, on lit : « Le mot *cat* a trois lettres. » Quelle langue y joue le rôle de langage-objet ?",
      options: [
        { t: "L'anglais : c'est la langue étudiée, celle dont on parle.", juste: true, pourquoi: "La phrase parle d'un mot anglais : l'anglais est l'objet de l'étude." },
        { t: "Le français : c'est la langue dans laquelle la phrase est écrite.", pourquoi: "Le français est ici le métalangage, la langue dans laquelle on parle de l'anglais." },
        { t: "Aucune, puisqu'il n'y a pas de formule.", pourquoi: "Les deux rôles valent pour toutes les langues, pas seulement pour les formules : c'est ce que la logique reprend à son compte." },
      ],
    },
    {
      id: "mt62",
      niveau: 1,
      notions: ["fleches", "lexique-meta"],
      type: "qcm",
      question: "Comment lit-on « $Γ ⊢ φ$ » ?",
      options: [
        { t: "« $Γ$ démontre $φ$ » : il existe une dérivation de $φ$ dont les hypothèses sont prises dans $Γ$.", juste: true, pourquoi: "Le signe $⊢$ parle de preuve : c'est la conséquence syntaxique." },
        { t: "« $φ$ est vraie dans toute structure où les formules de $Γ$ le sont ».", pourquoi: "C'est la lecture de $Γ ⊨ φ$, la conséquence sémantique, qui parle de vérité et non de preuve." },
        { t: "« $Γ$ implique $φ$ », au sens du connecteur $→$.", pourquoi: "$⊢$ n'est pas un connecteur : il relie un ensemble de formules à une formule, dans le métalangage, et ne s'écrit jamais à l'intérieur d'une formule." },
      ],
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
      id: "mt42",
      niveau: 2,
      notions: ["usage-mention"],
      type: "vraifaux",
      affirmation: "Les guillemets de mention servent à rapporter les paroles de quelqu'un : « “Paris” » est le nom du mot « Paris », un nom d'un nom.",
      juste: false,
      pourquoi: "La première partie est fausse : les guillemets de mention ne rapportent pas des paroles, ils servent à parler du mot. La seconde est exacte (« “Paris” » est un nom du mot « Paris »), et on peut itérer : chaque niveau exige ses guillemets.",
    },
    {
      id: "mt43",
      niveau: 2,
      notions: ["usage-mention"],
      type: "qcm",
      question: "« Il a dit : “le fumier sent mauvais”, et tout ce qu'il dit sort de sa bouche, donc du fumier sortait de sa bouche. » Quelle est l'erreur ?",
      options: [
        { t: "On passe de la mention du mot « fumier » à l'usage du mot, c'est-à-dire de la chose désignée.", juste: true, pourquoi: "Ce qui sort de la bouche, c'est le mot, non la chose qu'il désigne." },
        { t: "Le fumier ne sent pas mauvais.", pourquoi: "L'odeur du fumier n'est pas en cause : l'erreur est de logique, non de fait." },
        { t: "La conclusion est une tautologie.", pourquoi: "Ce n'est pas une tautologie : c'est un raisonnement qui joue sur deux emplois du même mot." },
      ],
    },
    {
      id: "mt44",
      niveau: 2,
      notions: ["codage-formules"],
      type: "qcm",
      question: "Avec le codage (négation = 1, implication = 2, disjonction = 3, conjonction = 4, lettre pᵢ = (0, i)), quelle formule code (2, (0, 1), (1, (0, 2))) ?",
      options: [
        { t: "p₁ → ¬p₂", juste: true, pourquoi: "Le numéro 2 est celui de l'implication ; son premier terme (0, 1) est p₁ ; son second terme (1, (0, 2)) est la négation (numéro 1) de p₂." },
        { t: "¬p₁ → p₂", pourquoi: "La négation porte sur (0, 2), donc sur p₂, et non sur p₁." },
        { t: "p₁ ∨ ¬p₂", pourquoi: "Le numéro de la disjonction est 3 ; ici, le premier numéro est 2." },
      ],
    },
    {
      id: "mt45",
      niveau: 2,
      notions: ["inconsistance", "coherence"],
      type: "vraifaux",
      affirmation: "Un ensemble $Γ$ qui dérive à la fois une formule $ψ$ et sa négation $¬ψ$ dérive $⊥$ ; réciproquement, un ensemble qui dérive $⊥$ dérive toute formule.",
      juste: true,
      pourquoi: "Si $Γ ⊢ ψ$ et $Γ ⊢ ¬ψ$, l'élimination de la négation donne $⊥$. Réciproquement, de $⊥$ on tire n'importe quelle formule (explosion), donc $ψ$ et $¬ψ$. Les deux définitions de l'incohérence coïncident.",
    },
    {
      id: "mt46",
      niveau: 2,
      notions: ["lexique-meta"],
      type: "qcm",
      question: "Que désigne le *Soundness Theorem* d'un manuel anglophone ?",
      options: [
        { t: "Le théorème de correction (ou de validité) : si $Γ ⊢ φ$, alors $Γ ⊨ φ$.", juste: true, pourquoi: "*Sound* se traduit par « correct » (ou « solide »)." },
        { t: "Le théorème de complétude.", pourquoi: "Il s'appelle *Completeness Theorem* : c'est la réciproque." },
        { t: "Le théorème de compacité.", pourquoi: "Il s'appelle *Compactness Theorem*." },
      ],
    },
    {
      id: "mt47",
      niveau: 2,
      notions: ["lexique-meta"],
      type: "vraifaux",
      affirmation: "Dans un manuel qui emploie ⊂ pour l'inclusion large, la phrase « une partie finie Γ₀ ⊂ Γ » autorise Γ₀ = Γ.",
      juste: true,
      pourquoi: "Avec ⊂ au sens large, Γ₀ ⊂ Γ veut seulement dire que tout élément de Γ₀ est dans Γ. Pour exclure l'égalité, on écrit ⊊ (inclusion stricte). Dans ce cours, c'est ⊆ qui note l'inclusion large.",
    },
    {
      id: "mt63",
      niveau: 2,
      notions: ["fleches", "lexique-meta"],
      type: "qcm",
      question: "*M* étant une structure, que dit « *M ⊨ φ* » ?",
      options: [
        { t: "*M* satisfait $φ$ : la formule $φ$ est vraie dans la structure *M*.", juste: true, pourquoi: "Avec une structure à gauche, le double tourniquet exprime la satisfaction (la vérité dans cette structure)." },
        { t: "$φ$ est valide.", pourquoi: "La validité s'écrit $⊨ φ$, sans rien à gauche : vraie dans toutes les structures, pas seulement dans *M*." },
        { t: "*M* démontre $φ$.", pourquoi: "Une structure ne démontre rien : elle rend des formules vraies ou fausses. La démonstration s'écrit avec $⊢$." },
      ],
    },
    {
      id: "mt64",
      niveau: 2,
      notions: ["metatheoremes"],
      type: "qcm",
      question: "Un système de preuve sans axiome ni règle ne « démontre » que ses hypothèses : $Γ ⊢ φ$ seulement si $φ$ est l'une des formules de $Γ$. Ce système est :",
      options: [
        { t: "correct, mais très incomplet.", juste: true, pourquoi: "C'est le détecteur débranché : jamais de fausse alerte (une hypothèse est bien conséquence de $Γ$), mais il manque presque toutes les conséquences, par exemple $Fa ∨ ¬Fa$, valide et non démontrée." },
        { t: "complet, mais incorrect.", pourquoi: "C'est l'inverse : la sirène qui hurle sans arrêt, un système qui démontre toute formule, est complet et incorrect." },
        { t: "correct et complet.", pourquoi: "Il ne démontre pas $Fa ∨ ¬Fa$, qui est valide : il n'est pas complet." },
      ],
    },
    {
      id: "mt65",
      niveau: 2,
      notions: ["semi-decidabilite"],
      type: "vraifaux",
      affirmation: "Pour un ensemble semi-décidable, quand un objet n'y appartient pas, l'algorithme finit toujours par répondre « non ».",
      juste: false,
      pourquoi: "Il peut ne jamais s'arrêter : comme pour une réponse qu'on attend sans délai annoncé, l'absence ne s'annonce pas. Seul le « oui » est garanti, quand il est vrai. Un algorithme qui répond toujours, oui ou non, est une procédure de décision.",
    },
    {
      id: "mt66",
      niveau: 2,
      notions: ["usage-mention", "langage-objet"],
      type: "qcm",
      question: "Si $φ$ désigne la formule $Fa ∧ Ga$, quelle formule désigne $¬φ$ ?",
      options: [
        { t: "$¬(Fa ∧ Ga)$", juste: true, pourquoi: "On concatène $¬$ et la formule complète, avec ses parenthèses extérieures : la négation porte sur toute la conjonction." },
        { t: "$¬Fa ∧ Ga$", pourquoi: "C'est une autre formule, dont la négation ne porte que sur $Fa$ : recoller les signes sans les parenthèses change le connecteur principal." },
        { t: "$¬Fa ∧ ¬Ga$", pourquoi: "C'est encore une autre formule, plus forte : par De Morgan, $¬(Fa ∧ Ga)$ équivaut à $¬Fa ∨ ¬Ga$, et non à cette conjonction." },
      ],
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
      id: "mt48",
      niveau: 3,
      notions: ["roles-metalangage", "langage-objet"],
      type: "vraifaux",
      affirmation: "« Langage-objet » et « métalangage » désignent deux sortes de langues : le français est toujours un métalangage et les formules sont toujours un langage-objet.",
      juste: false,
      pourquoi: "Ce sont deux rôles : le français peut être langage-objet (quand on étudie sa grammaire avec des formules) et un langage formel peut servir de métalangage. Le danger apparaît quand une même langue joue les deux rôles à la fois, sans guillemets : on peut alors tomber dans le paradoxe du menteur.",
    },
    {
      id: "mt49",
      niveau: 3,
      notions: ["roles-metalangage"],
      type: "qcm",
      question: "Pourquoi n'y a-t-il pas de cercle vicieux à démontrer le théorème de complétude en français mathématique ?",
      options: [
        { t: "Parce qu'on distingue le niveau où l'on démontre (le raisonnement ordinaire, le métalangage) du niveau dont on parle (le système formel).", juste: true, pourquoi: "On emploie une logique d'usage, informelle, qui précède la théorie construite ; on peut ensuite l'étudier à son tour (métamathématique)." },
        { t: "Parce que la complétude est évidente.", pourquoi: "Elle ne l'est pas : c'est un grand théorème, dont la preuve demande une construction." },
        { t: "Parce que le français est lui-même un système formel.", pourquoi: "Faux : le raisonnement d'usage n'est pas formalisé ; ce qu'on formalise est un modèle de la preuve, non la preuve rédigée." },
      ],
    },
    {
      id: "mt50",
      niveau: 3,
      notions: ["regles-notation"],
      type: "qcm",
      question: "À partir de la règle primitive « de a = b, tirer a + 1 = b + 1 », la règle « de a = b, tirer a + 2 = b + 2 » est :",
      options: [
        { t: "dérivée : on applique deux fois la règle primitive.", juste: true, pourquoi: "On obtient a + 1 + 1 = b + 1 + 1, que l'on lit a + 2 = b + 2 ; la nouvelle règle est un raccourci qui n'ajoute rien aux théorèmes." },
        { t: "un axiome.", pourquoi: "Un axiome n'a pas de prémisse ; ici, la prémisse est a = b." },
        { t: "incorrecte.", pourquoi: "Elle est correcte : elle préserve l'égalité." },
      ],
    },
    {
      id: "mt51",
      niveau: 3,
      notions: ["codage-formules"],
      type: "qcm",
      question: "Avec le même codage, quel est le code de p₃ ∨ ¬p₁ ?",
      options: [
        { t: "(3, (0, 3), (1, (0, 1)))", juste: true, pourquoi: "Le numéro de la disjonction est 3, suivi du code de p₃, (0, 3), et du code de ¬p₁, (1, (0, 1))." },
        { t: "(3, (0, 1), (1, (0, 3)))", pourquoi: "Les indices sont échangés : p₃ doit venir avant ¬p₁." },
        { t: "(1, (3, (0, 3), (0, 1)))", pourquoi: "La négation ne porte que sur p₁, non sur toute la disjonction." },
      ],
    },
    {
      id: "mt52",
      niveau: 3,
      notions: ["systemes-exemples"],
      type: "qcm",
      question: "Dans le système de Quine, on substitue y à z dans l'axiome (B) : x − (y − z) = z − (y − x). Quelle équation obtient-on ?",
      options: [
        { t: "x − (y − y) = y − (y − x)", juste: true, pourquoi: "On remplace toutes les occurrences de z par y : le membre de gauche devient x − (y − y), celui de droite y − (y − x)." },
        { t: "x − (y − y) = x − (y − x)", pourquoi: "Dans le membre de droite, z est remplacé par y au début : on obtient y − (y − x), non x − (y − x)." },
        { t: "x − (z − z) = z − (z − x)", pourquoi: "C'est la substitution de z à y, non de y à z." },
      ],
    },
    {
      id: "mt53",
      niveau: 3,
      notions: ["systemes-exemples"],
      type: "vraifaux",
      affirmation: "Substituer simultanément x par y et y par x dans l'expression x − y donne y − x, alors que deux substitutions successives (d'abord x par y, puis y par x) donnent x − x.",
      juste: true,
      pourquoi: "En simultané, on lit l'expression une fois et on remplace chaque variable par son image : x − y devient y − x. En deux temps, x − y devient y − y, puis x − x.",
    },
    {
      id: "mt54",
      niveau: 3,
      notions: ["inconsistance"],
      type: "vraifaux",
      affirmation: "Pour toute formule $φ$ : $φ ⊢ ⊥$ si et seulement si $⊢ ¬φ$.",
      juste: true,
      pourquoi: "(⇒) Une dérivation de $⊥$ à partir de l'hypothèse $φ$ devient, par l'introduction de $¬$, une dérivation de $¬φ$ sans hypothèse. (⇐) De $⊢ ¬φ$ et de l'hypothèse $φ$, l'élimination de $¬$ donne $⊥$.",
    },
    {
      id: "mt55",
      niveau: 3,
      notions: ["choix-methode"],
      type: "qcm",
      question: "Pour montrer que deux formules ne sont pas équivalentes, le plus commode est de :",
      options: [
        { t: "trouver une structure où l'une est vraie et l'autre fausse.", juste: true, pourquoi: "Un contre-modèle suffit ; chercher à prouver qu'aucune preuve n'existe serait bien plus difficile." },
        { t: "essayer longtemps de dériver l'une de l'autre sans y parvenir.", pourquoi: "Un échec ne prouve rien : la preuve qu'on n'a pas trouvée existe peut-être." },
        { t: "vérifier qu'elles ont le même nombre de symboles.", pourquoi: "Rien à voir avec l'équivalence." },
      ],
    },
    {
      id: "mt56",
      niveau: 3,
      notions: ["syntaxe-semantique", "lexique-meta"],
      type: "vraifaux",
      affirmation: "Le signe ⊢ vient du « trait de jugement » de l'*Idéographie* de Frege (1879), où il affirme qu'un contenu est vrai.",
      juste: true,
      pourquoi: "Frege fait précéder le trait de contenu d'un trait vertical qui signifie « ce contenu est affirmé ». Russell et Whitehead gardent ⊢ dans les *Principia* ; les manuels modernes en ont fait le signe de la dérivabilité.",
    },
    {
      id: "mt67",
      niveau: 3,
      notions: ["usage-mention", "fleches"],
      type: "equivalence",
      a: "¬(Fa ∧ Ga)",
      b: "¬Fa ∧ Ga",
      explication: "Les deux écritures emploient les mêmes signes, mais pas dans le même ordre de construction : la première nie la conjonction, la seconde ne nie que $Fa$. Elles ne sont pas équivalentes : si *a* n'est ni $F$ ni $G$, la première est vraie et la seconde fausse. C'est pourquoi $¬φ$, pour $φ$ = $Fa ∧ Ga$, doit se lire $¬(Fa ∧ Ga)$.",
    },
    {
      id: "mt68",
      niveau: 3,
      notions: ["systeme-formel"],
      type: "vraifaux",
      affirmation: "Dans un système formel, un axiome est par définition une vérité évidente.",
      juste: false,
      pourquoi: "C'est le sens traditionnel du mot. Dans un système formel, un axiome n'est qu'une formule de départ : MI, l'axiome du système MIU, n'est ni vrai ni faux, c'est un mot. Sa vérité éventuelle dépend d'une interprétation du système.",
    },
    {
      id: "mt69",
      niveau: 3,
      notions: ["proprietes-conseq", "derivation"],
      type: "vraifaux",
      affirmation: "Si $Γ ⊢ φ$ et $φ ⊢ ψ$, alors $Γ ⊢ ψ$.",
      juste: true,
      pourquoi: "On recolle les deux dérivations : chaque fois que la seconde emploie l'hypothèse $φ$, on la remplace par la dérivation de $φ$ à partir de $Γ$. Avec les propriétés structurelles : la monotonie donne $Γ ∪ {φ} ⊢ ψ$, puis la coupure $Γ ⊢ ψ$.",
    },
    {
      id: "mt71",
      niveau: 3,
      notions: ["metatheoremes"],
      type: "qcm",
      question: "Que veut dire « complète » dans « une théorie complète » ?",
      options: [
        { t: "Pour toute formule close $φ$ de son langage, la théorie démontre $φ$ ou démontre $¬φ$.", juste: true, pourquoi: "Une théorie complète tranche toute phrase de son langage. L'arithmétique de Peano, par exemple, ne l'est pas (Gödel)." },
        { t: "Tout ce qui est valide s'y démontre.", pourquoi: "C'est la complétude d'un système de preuve, une autre notion : le calcul du premier ordre est complet en ce sens, alors que beaucoup de théories ne sont pas complètes." },
        { t: "Ses axiomes sont nécessaires et suffisants.", pourquoi: "Ce n'est le sens d'aucun des emplois du mot « complet » en logique." },
        { t: "Ses connecteurs expriment toutes les fonctions de vérité.", pourquoi: "C'est la complétude fonctionnelle, qui concerne un ensemble de connecteurs, non une théorie." },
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
        { t: "$φ ⊨ ψ$.", pourquoi: "Rien n'autorise à oublier $Γ$ : $Γ ∪ {φ} ⊨ ψ$ n'entraîne pas $φ ⊨ ψ$ (on ne peut pas retirer des prémisses)." },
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
      id: "mt57",
      niveau: 4,
      notions: ["syntaxe-semantique"],
      type: "qcm",
      question: "Quelle est la place de l'équivalence $¬∀x Fx ≡ ∃x ¬Fx$ dans l'articulation de la syntaxe et de la sémantique ?",
      options: [
        { t: "On l'établit par le sens (c'est une notion sémantique), puis on l'applique comme une règle d'écriture, sans plus penser au sens.", juste: true, pourquoi: "C'est l'articulation générale : les règles sont justifiées par le sens, puis employées mécaniquement ; la correction du système garantit que cet emploi ne trompe pas." },
        { t: "Elle est purement syntaxique : on la démontre sans jamais regarder la vérité.", pourquoi: "Elle est justifiée par la vérité (elle exprime que « pas tous » équivaut à « au moins un qui non »)." },
        { t: "Elle est purement sémantique : on ne peut jamais l'employer comme règle d'écriture.", pourquoi: "On l'emploie constamment ainsi, par exemple en forme prénexe." },
      ],
    },
    {
      id: "mt58",
      niveau: 4,
      notions: ["choix-methode", "fleches"],
      type: "qcm",
      question: "Pour montrer qu'un ensemble de formules n'est pas satisfiable, on peut :",
      options: [
        { t: "dériver $⊥$ à partir de lui (cela marche par la correction).", juste: true, pourquoi: "Si $Γ ⊢ ⊥$, alors $Γ ⊨ ⊥$ : aucune structure ne satisfait $Γ$. Réciproquement, par la complétude, un ensemble insatisfiable dérive $⊥$." },
        { t: "exhiber une structure qui le rend vrai.", pourquoi: "Ce serait au contraire montrer qu'il est satisfiable." },
        { t: "tester quelques structures et constater qu'aucune ne convient.", pourquoi: "Quelques échecs ne prouvent rien : il y a une infinité de structures." },
      ],
    },
    {
      id: "mt59",
      niveau: 4,
      notions: ["systemes-exemples"],
      type: "nombre",
      question: "Avec les axiomes de l'intégrale polynomiale, I(f, 0, 1) = 1/4 − 7/3 pour f(x) = x³ − 7x². Quelle est la valeur de 12 × I(f, 0, 1) ?",
      reponse: -25,
      pourquoi: "I(x³, 0, 1) = 1/4 (axiome A4, n = 3) et I(x², 0, 1) = 1/3 (n = 2), d'où I(f, 0, 1) = 1/4 − 7/3 = 3/12 − 28/12 = −25/12 ; multiplié par 12, on obtient −25.",
    },
    {
      id: "mt60",
      niveau: 4,
      notions: ["roles-metalangage", "systeme-formel"],
      type: "qcm",
      question: "Quelle idée résume la « maquette » ?",
      options: [
        { t: "Un système formel est un modèle de l'activité mathématique, qu'on étudie avec rigueur sans le confondre avec elle.", juste: true, pourquoi: "Comme un espace vectoriel de dimension 3 modélise l'espace physique : on démontre des théorèmes sur la maquette, et l'on en tire des enseignements sur l'original." },
        { t: "Les mathématiciens écrivent leurs preuves en formules.", pourquoi: "Ils ne le font pas : ce qui est formalisé est un modèle de la preuve, non la preuve rédigée." },
        { t: "La logique est un jeu de symboles sans rapport avec les mathématiques.", pourquoi: "Elle en est au contraire un modèle mathématique." },
      ],
    },
    {
      id: "mt70",
      niveau: 4,
      notions: ["proprietes-conseq", "metatheoremes"],
      type: "qcm",
      question: "On veut établir « si $Γ ⊢ φ$ et $φ ⊢ ψ$, alors $Γ ⊢ ψ$ » sans recoller de dérivations, en passant par la sémantique. Quel chemin convient ?",
      options: [
        { t: "Par la correction, $Γ ⊨ φ$ et $φ ⊨ ψ$ ; donc $Γ ⊨ ψ$, car tout modèle de $Γ$ satisfait $φ$, donc $ψ$ ; enfin, par la complétude, $Γ ⊢ ψ$.", juste: true, pourquoi: "La correction fait descendre de $⊢$ vers $⊨$, où l'enchaînement est immédiat ; la complétude fait remonter vers $⊢$." },
        { t: "Par la complétude seule, qui dit que $Γ ⊢ φ$ entraîne $Γ ⊨ φ$.", pourquoi: "Ce sens-là est la correction, non la complétude ; et il faut les deux théorèmes : l'un pour descendre vers $⊨$, l'autre pour remonter vers $⊢$." },
        { t: "Par la correction seule : de $Γ ⊨ ψ$, elle donne $Γ ⊢ ψ$.", pourquoi: "La correction va dans l'autre sens ($⊢$ vers $⊨$) ; passer de $Γ ⊨ ψ$ à $Γ ⊢ ψ$ est le travail de la complétude." },
      ],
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
