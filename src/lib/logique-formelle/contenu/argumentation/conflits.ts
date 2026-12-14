import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

/* Les exercices se présentent du niveau 1 au niveau 5 (le tri est stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

export const conflits: Chapitre = {
  id: "conflits",
  titre: "Conflits sans contradiction",
  l: "conditionnelle",
  resume:
    "Deux assertions peuvent s'opposer sans être contradictoires : la règle et son exception (Paul au stade), le possible et le faux (Anna à New York). La contrariété conditionnelle dans le système MP (cas de l'incohérence, cas de l'antécédent plus fort), ses propriétés, les arguments, les quasi-identiques et la conservativité, le rebuttal, le defeater et le challenge, les defeaters pertinents, les arbres argumentatifs ; la contrariété modale dans K ; puis l'argumentation dans la logique consommatrice CL (sous-arguments, undercuts, arbres et sous-arbres). Les énoncés fautifs de la thèse sont corrigés.",
  notions: [
    { id: "sans-contradiction", nom: "Un conflit n'est pas toujours une contradiction : Paul au stade, Anna à New York, logiques intensionnelles" },
    { id: "mp", nom: "Le système conditionnel MP, la conséquence locale, la forme disjonctive" },
    { id: "contrariete", nom: "La contrariété conditionnelle : cas de l'incohérence (I), cas de l'antécédent plus fort (II.1 et II.2)" },
    { id: "proprietes", nom: "Propriétés de la contrariété : asymétrie, auto-contrariété, monotonie, indépendance de la syntaxe ; contrariété d'un ensemble" },
    { id: "arg-cond", nom: "L'argument conditionnel : condition de non-contrariété, conclusion et contraire du support" },
    { id: "conservatif", nom: "Arguments quasi-identiques et plus conservatifs dans MP" },
    { id: "rebuttal-defeater", nom: "Rebuttal et defeater conditionnels, asymétrie, undercuts logiques" },
    { id: "challenge", nom: "Le challenge : une attaque sans incohérence" },
    { id: "pertinent", nom: "Defeaters conservatifs maximaux et defeaters pertinents ; pas d'auto-attaque" },
    { id: "arbre-cond", nom: "Arbres argumentatifs conditionnels, arbres complets, bases cohérentes à arbres non triviaux" },
    { id: "modal", nom: "La contrariété modale dans K et l'argumentation modale" },
    { id: "cl-argument", nom: "L'argument dans CL : multi-ensemble, consommation, quasi-identiques" },
    { id: "cl-sous", nom: "Sous-arguments et sous-arguments minimaux dans CL" },
    { id: "cl-conservatif", nom: "La conservativité dans CL" },
    { id: "cl-undercut", nom: "Argument contrarié, undercut, undercut conservatif maximal et pertinent dans CL" },
    { id: "cl-total", nom: "Argument totalement contrarié dans CL" },
    { id: "cl-arbre", nom: "Arbres, arbres complets et sous-arbres argumentatifs dans CL" },
  ],
  sections: [
    {
      id: "motivation",
      titre: "S'opposer sans se contredire",
      blocs: [
        {
          b: "p",
          t: "Dans le chapitre « L'argumentation déductive », deux arguments s'attaquent quand leurs formules **se contredisent** : un rebuttal conclut le contraire, un undercut nie une prémisse, et tout le système repose sur l'incohérence. Ce chapitre demande si cela suffit. Dans une conversation ordinaire, on s'objecte souvent **sans** se contredire : on restreint, on exige une condition de plus, on conteste ce qui est possible. Deux telles assertions sont logiquement compatibles, et pourtant la seconde est une objection à la première.",
        },
        {
          b: "ex",
          titre: "Paul et le match",
          t: [
            "Deux personnes parlent de Paul. A1 : « S'il y a un match ce soir, Paul ira au stade. » A2 : « Non : s'il y a un match ce soir et si Paul a assez d'argent, Paul ira au stade. » On note $p$ : « il y a un match ce soir », $q$ : « Paul a assez d'argent », $r$ : « Paul va au stade ». En logique classique, A1 est $p → r$ et A2 est $(p ∧ q) → r$.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → r"],
          conclusion: "(p ∧ q) → r",
          legende: "Valide : A2 est une conséquence classique de A1. Les deux assertions sont donc vraies ensemble, et la logique classique ne voit entre elles ni contradiction ni désaccord.",
        },
        {
          b: "p",
          t: "Pourtant A2 **s'oppose** à A1. Elle exige une prémisse de plus, et laisse entendre que $p$ ne suffit pas : sans argent, Paul n'irait pas. Ce que la logique classique rate, c'est le sens du « si… alors » de la langue, qui n'est pas $→$ : il demande d'imaginer la situation où l'antécédent est vrai et de regarder ce qui s'y passe (voir le chapitre « Indicatifs et contrefactuels » de la logique « Logique conditionnelle »). Un conditionnel dit plus que « non-$p$ ou $r$ » : il peut donc heurter un autre conditionnel sans le contredire.",
        },
        {
          b: "ex",
          titre: "Anna à New York",
          t: "A1 : « Il est possible qu'Anna soit aujourd'hui à New York. » A2 : « Non, Anna n'est pas à New York aujourd'hui. » Avec $p$ pour « Anna est à New York », cela donne $◇p$ et $¬p$. Ces deux formules sont **compatibles** : dans un monde où $p$ est faux et qui voit un monde où $p$ est vrai, $◇p ∧ ¬p$ est vraie. Pourtant A2 est bien une objection : elle refuse de reconnaître comme possible ce que A1 tenait pour possible. Elle **conteste la modalité**.",
        },
        {
          b: "rem",
          titre: "la même dispute lue en modal",
          t: "On peut lire le désaccord de Paul avec des modalités : le premier locuteur dirait « s'il y a un match, il est nécessaire que Paul aille au stade », et le second laisserait ouverte la possibilité qu'il n'y aille pas (faute d'argent). La lecture conditionnelle reste plus proche de la langue, qui dit « si… alors » avec une exception ; c'est elle que le chapitre développe d'abord, avant la lecture modale (section « La contrariété modale »).",
        },
        {
          b: "def",
          titre: "logique extensionnelle, logique intensionnelle",
          t: "Une logique est **extensionnelle** (ou vérifonctionnelle) quand la valeur d'une phrase se calcule à partir de celle de ses parties : c'est le cas de la logique propositionnelle. Elle est **intensionnelle** quand la valeur d'une phrase dépend aussi d'autres situations que la situation actuelle : les conditionnels et les modalités en sont l'exemple. Dans une logique extensionnelle, deux phrases sont en conflit exactement quand leur conjonction est incohérente. Pour exprimer un conflit sans incohérence, il faut une logique intensionnelle.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Thèse** : le conflit entre arguments n'est pas toujours une contradiction.",
            "Dans la vie courante, on argumente avec des informations conflictuelles, incertaines ou incomplètes.",
            "Dans une logique extensionnelle, tout conflit exprimable est une incohérence.",
            "On observe pourtant des conflits sans incohérence (Paul, Anna).",
            "**Donc** il faut une logique intensionnelle.",
          ],
        },
        {
          b: "rem",
          titre: "l'objection des hypothèses cachées",
          t: "On peut objecter qu'en ajoutant des hypothèses cachées (« sans argent, Paul n'ira pas ») on retrouve une contradiction classique. C'est vrai, mais on perd alors la **structure** du raisonnement, la règle et son exception, et l'argument cesse d'être minimal : on lui a fait dire ce que son auteur n'a pas dit. La théorie de ce chapitre garde le conflit tel qu'il se présente.",
        },
        {
          b: "rem",
          titre: "restreindre, ce n'est pas contredire",
          t: "Quand quelqu'un dit « si A alors C » et que l'autre répond « si A et B alors C », il ne contredit pas : il **restreint**. Mais le geste est bien une objection, parce qu'il insinue que A seul ne suffit pas. Cet affrontement par **exigence de condition supplémentaire** se rencontre en droit (les exceptions à la règle), en science (les conditions aux limites) et dans la vie courante. C'est la forme logique de la « distinction » (« oui, mais seulement si… ») étudiée dans le chapitre « Réfuter et répondre aux objections ».",
        },
        {
          b: "p",
          t: "Le plan du chapitre suit celui de la thèse de Badran Raddaoui (2013) et des articles qui l'accompagnent (Besnard, Grégoire et Raddaoui, 2013). On définit d'abord la **contrariété** dans la logique conditionnelle MP ; puis les **arguments**, leurs quasi-identiques et la conservativité ; puis les **attaques** (rebuttal, defeater, challenge) ; puis les **arbres** ; puis l'extension à la logique modale K ; enfin l'argumentation dans la **logique consommatrice CL**, où une prémisse ne sert qu'une fois.",
        },
        {
          b: "histoire",
          titre: "Où l'on se place",
          t: "La théorie de Besnard et Hunter (voir « L'argumentation déductive ») reste le point de départ : on garde ses arguments (un support minimal, une conclusion), ses attaques et ses arbres, et l'on remplace la **contradiction** par la **contrariété**. Le cadre est donc **modulaire** : pour une autre logique, il suffit de dire ce qu'on y appelle contrarier. Cette idée est à rapprocher du chapitre « Au-delà de Dung : soutien, valeurs, poids », où l'on branche d'autres ingrédients sur le même squelette.",
        },
      ],
    },
    {
      id: "contrariete",
      titre: "La logique MP et la contrariété conditionnelle",
      blocs: [
        {
          b: "h",
          t: "Le système MP",
        },
        {
          b: "p",
          t: "Le langage de MP est celui de la logique propositionnelle, avec en plus un connecteur binaire, le **conditionnel**. La thèse l'écrit ⇒ ; on l'écrit ici $□→$, comme dans la logique « Logique conditionnelle » : $φ □→ ψ$ se lit « si $φ$, alors $ψ$ ». La formule $φ$ est l'**antécédent**, la formule $ψ$ le **conséquent**. Un conditionnel dit plus que $¬φ ∨ ψ$ : il demande d'imaginer la situation où $φ$ est vraie, ce que l'implication matérielle ne fait pas, et c'est pourquoi il peut entrer en conflit avec un autre conditionnel sans contradiction (voir « Indicatifs et contrefactuels »). Un conditionnel est « plat » quand son antécédent et son conséquent sont propositionnels ; tous les exemples du chapitre le sont.",
        },
        {
          b: "def",
          titre: "le système MP",
          t: [
            "Un **modèle** de MP est un ensemble de mondes avec une valuation et une **fonction de sélection** *f* qui associe à un monde $w$ et à un ensemble de mondes $X$ un ensemble de mondes *f(w, X)*, avec le **centrage faible** : si $w$ est dans $X$, alors $w$ est dans *f(w, X)*. Le conditionnel $φ □→ ψ$ est vrai en $w$ quand *f(w, |φ|)* est contenu dans *|ψ|*, où *|φ|* est l'ensemble des mondes où $φ$ est vraie.",
            "**MP** est la plus petite logique qui contient les tautologies, qui est close par modus ponens et par les règles et axiomes suivants (on retrouve ce système dans « Les systèmes conditionnels » de la logique « Logique conditionnelle », section « Les systèmes de Lewis : de V à VC »).",
          ],
        },
        {
          b: "liste",
          items: [
            "**RCEA** : de $⊢ φ ↔ ψ$ on tire $⊢ (φ □→ χ) ↔ (ψ □→ χ)$ (on peut remplacer l'antécédent par un équivalent).",
            "**RCEC** : de $⊢ φ ↔ ψ$ on tire $⊢ (χ □→ φ) ↔ (χ □→ ψ)$ (même chose pour le conséquent).",
            "**CC** : $((φ □→ ψ) ∧ (φ □→ χ)) → (φ □→ (ψ ∧ χ))$ (regroupement des conséquents).",
            "**CM** : $(φ □→ (ψ ∧ χ)) → ((φ □→ ψ) ∧ (φ □→ χ))$ (séparation des conséquents).",
            "**CN** : $φ □→ ⊤$.",
            "**M.P.** : $(φ □→ ψ) → (φ → ψ)$ (le centrage faible).",
          ],
        },
        {
          b: "p",
          t: "Cette logique est celle que Chellas (1975) appelle normale : elle utilise le moins d'axiomes possible et sert de base à beaucoup d'autres, dont la thèse range VW et VC parmi les extensions (voir « Les systèmes conditionnels » de la logique « Logique conditionnelle »). Elle est **beaucoup plus faible** que ces systèmes, et c'est une bonne chose pour l'argumentation, parce qu'elle laisse des conditionnels en conflit sans incohérence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valides dans MP", t: "Le modus ponens (de $φ □→ ψ$ et $φ$ on tire $ψ$), le modus tollens (de $φ □→ ψ$ et $¬ψ$ on tire $¬φ$), le regroupement et la séparation des conséquents (CC et CM), l'affaiblissement du conséquent ($φ □→ ψ$ donne $φ □→ (ψ ∨ χ)$), le remplacement d'équivalents (RCEA, RCEC)." },
            { titre: "Non valides dans MP", t: "L'**identité** $φ □→ φ$, le **renforcement de l'antécédent** (de $p □→ r$ on ne tire pas $(p ∧ q) □→ r$), la **transitivité**, la **contraposition**, la disjonction des antécédents (de $p □→ r$ et $q □→ r$ on ne tire pas $(p ∨ q) □→ r$), le remplacement d'antécédents qui s'impliquent mutuellement." },
          ],
        },
        {
          b: "rem",
          titre: "pourquoi on retire le renforcement de l'antécédent",
          t: "Si $p □→ r$ entraînait $(p ∧ q) □→ r$, la réponse A2 de Paul ne dirait rien de plus que A1, et la restriction ne serait pas une objection. Le renforcement de l'antécédent n'est valide que pour l'implication matérielle (voir le chapitre « Ce qui ne vaut plus » de la logique « Logique conditionnelle »). C'est exactement ce que MP a de bon pour ce chapitre.",
        },
        {
          b: "piege",
          titre: "la conséquence de MP est locale : les règles ne s'appliquent qu'aux théorèmes",
          t: [
            "On écrit $Γ ⊢ φ$ pour « $φ$ est vraie en tout monde de tout modèle de MP où toutes les formules de $Γ$ sont vraies » : c'est la **conséquence locale**. RCEA et RCEC sont des règles sur les **théorèmes** (« si l'équivalence est démontrable… »), non sur les prémisses. De $¬p ↔ ¬q$, prise comme prémisse, on ne tire donc **pas** $(t □→ ¬p) ↔ (t □→ ¬q)$ : le monde actuel peut avoir $p$ et $q$ de même valeur sans que les mondes que la fonction de sélection retient pour $t$ aient la même propriété.",
            "La thèse présente pourtant, parmi ses arguments, une conclusion de ce genre comme obtenue par RCEC. C'est une erreur : on la corrige plus loin (section « Les arguments conditionnels »).",
          ],
        },
        {
          b: "h",
          t: "La forme disjonctive",
        },
        {
          b: "def",
          titre: "littéral étendu, forme disjonctive",
          t: [
            "Un **littéral étendu** est un atome, un conditionnel, ou la négation de l'un d'eux. $p$, $¬q$, $p □→ ¬q$ et $¬((p ∧ q) □→ r)$ sont des littéraux étendus.",
            "La **forme disjonctive** d'une formule $φ$, notée *DF(φ)*, est une disjonction *φ₁ ∨ … ∨ φₙ* équivalente à $φ$ dans MP, dont chaque **disjoint** $φᵢ$ est une conjonction de littéraux étendus. On la prend **canonique** (la thèse choisit la première dans l'ordre lexicographique) : sans disjoint redondant ni littéral répété. Un disjoint est un « cas » de la formule : la formule est vraie quand l'un d'eux l'est.",
          ],
        },
        {
          b: "ex",
          titre: "une forme disjonctive",
          t: "Soit $φ$ = $(¬p → q) ∧ ((p ∧ r) □→ ¬q)$. Comme $¬p → q$ équivaut à $p ∨ q$, la forme disjonctive de $φ$ est $(p ∧ ((p ∧ r) □→ ¬q)) ∨ (q ∧ ((p ∧ r) □→ ¬q))$ : deux disjoints, qui partagent le littéral étendu $(p ∧ r) □→ ¬q$.",
        },
        {
          b: "piege",
          titre: "une forme disjonctive non canonique change le verdict",
          t: "La contrariété de la section suivante se définit **cas par cas** sur les disjoints. Si l'on se permet de dédoubler artificiellement un disjoint, le verdict peut changer. Ainsi $p □→ r$ ne contrarie pas $(p ∧ q) □→ r$ (voir plus bas) ; mais si l'on écrit la seconde comme la disjonction de $((p ∧ q) □→ r) ∧ (p □→ r)$ et de $((p ∧ q) □→ r) ∧ ¬(p □→ r)$, le premier disjoint est auto-contraire (voir plus bas) et le second incompatible avec $p □→ r$ : les deux cas sont réglés et $p □→ r$ semble contrarier la formule, bien que celle-ci soit équivalente à $(p ∧ q) □→ r$. D'où l'exigence d'une forme disjonctive **canonique** : la contrariété doit dépendre de la formule, non de son écriture.",
        },
        {
          b: "h",
          t: "La contrariété conditionnelle",
        },
        {
          b: "p",
          t: "On dit que $φ$ **contrarie** $ψ$ (on note *φ ⋈ ψ*) dans deux situations, qui forment les deux cas de la définition. **(I)** $φ$ et $ψ$ sont **incompatibles** dans MP : le conflit ordinaire. Cela couvre le cas où $ψ$ est elle-même incohérente : toute formule la contrarie, et $ψ$ se contrarie elle-même. **(II)** C'est l'exemple de Paul : $φ$ affirme un conditionnel $(p ∧ q) □→ r$, dont l'antécédent est **plus fort**, et $ψ$ le conditionnel $p □→ r$, de même conséquent. En général, on cherche deux conditionnels $χ₁ □→ χ₂$ et $θ₁ □→ θ₂$, qu'on peut tirer de $φ$ et de $ψ$, qui se heurtent de cette manière.",
        },
        {
          b: "def",
          titre: "contrariété conditionnelle (définition 53 de la thèse)",
          t: [
            "Soient $φ$ et $ψ$ deux formules de MP. On dit que $φ$ **contrarie** $ψ$ quand, **pour chaque disjoint** $φᵢ$ de *DF(φ)* et **chaque disjoint** $ψⱼ$ de *DF(ψ)*, l'une des deux conditions suivantes est remplie.",
          ],
        },
        {
          b: "liste",
          items: [
            "**(I)** $φᵢ$ et $ψⱼ$ sont incompatibles : ${φᵢ, ψⱼ} ⊢ ⊥$.",
            "**(II)** Il existe quatre formules $χ₁$, $χ₂$, $θ₁$, $θ₂$ telles que : **(a)** $χ₁ ⊢ θ₁$ ; **(b)** $θ₁ ⊬ χ₁$ ; **(c)** $χ₁ ⊬ χ₂$ ; **(d)** $χ₂ ≡ θ₂$ ; et, ou bien **(II.1)** $φᵢ ⊢ χ₁ □→ χ₂$ et ${φᵢ, ψⱼ} ⊢ θ₁ □→ θ₂$, ou bien **(II.2)** $ψⱼ ⊢ (χ₁ □→ χ₂) ∧ (θ₁ □→ θ₂)$.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) et (b) : un antécédent strictement plus fort", t: "$χ₁$ entraîne $θ₁$ et pas l'inverse : on compare une condition forte ($χ₁$) à une condition plus faible ($θ₁$)." },
            { titre: "(c) : un conditionnel non trivial", t: "$χ₁ ⊬ χ₂$ : la conclusion ne découle pas déjà de la condition forte. Sans cela, un conditionnel à conséquent valide (donc vrai de toute façon) pourrait « contrarier » n'importe quoi." },
            { titre: "(d) : la même conclusion", t: "$χ₂ ≡ θ₂$ : on compare deux conditionnels qui concluent pareil. On prétend d'abord que la conclusion vaut sous une condition **forte**, puis on conteste qu'elle vaille sous une condition **plus faible**." },
            { titre: "(II.1) : le conflit entre $φ$ et $ψ$", t: "$φ$ affirme déjà le conditionnel à condition forte, et $φ$ et $ψ$ ensemble donnent le conditionnel à condition faible." },
            { titre: "(II.2) : l'auto-contrariété de $ψ$", t: "$ψ$ contient à elle seule les deux conditionnels qui se heurtent. Alors $ψ$ est **auto-contrariée** : toute formule la contrarie, comme toute formule contrarie une formule incohérente." },
          ],
        },
        {
          b: "rem",
          titre: "une notion déductive, donc automatisable",
          t: "La contrariété est **purement syntaxique** : on la vérifie par des déductions dans MP (l'incohérence, les conditions entre $χ₁$, $χ₂$, $θ₁$, $θ₂$, et $χ₁ ⊢ θ₁$ sont toutes déductives), sans parler de modèles. C'est ce qui permet de la confier à un démonstrateur.",
        },
        {
          b: "ex",
          titre: "règle et exception : l'exemple fil rouge",
          t: [
            "Le conditionnel $(p ∧ q) □→ r$ **contrarie** $p □→ r$. Chacune des deux formules a un seul disjoint, la formule elle-même. Le cas (I) est exclu : les deux formules sont vraies ensemble (dans un monde où $p$ est faux, par exemple). Pour le cas (II.1), on prend $χ₁$ = $p ∧ q$, $χ₂$ = $θ₂$ = $r$, $θ₁$ = $p$.",
            "(a) $p ∧ q ⊢ p$. (b) $p ⊬ p ∧ q$. (c) $p ∧ q ⊬ r$. (d) $r ≡ r$. Enfin $(p ∧ q) □→ r$ prouve lui-même $χ₁ □→ χ₂$, et le couple prouve $θ₁ □→ θ₂$, qui n'est autre que $p □→ r$. La règle spécifique (condition forte) conteste la règle générale (condition faible).",
          ],
        },
        {
          b: "thm",
          nom: "la contrariété n'est pas symétrique",
          t: "$(p ∧ q) □→ r$ contrarie $p □→ r$, mais $p □→ r$ ne contrarie **pas** $(p ∧ q) □→ r$.",
          preuve: [
            "La première moitié est l'exemple précédent. Pour la seconde, les deux formules sont encore à un seul disjoint et compatibles, donc le cas (I) est exclu. Prenons un modèle dont les mondes sont toutes les valuations des lettres en jeu, et un monde $w$ où $p$ est faux. On pose *f(w, |p|)* et *f(w, |p ∧ q|)* **vides**, et *f(w, X)* égal à l'ensemble de tous les mondes pour tout autre $X$ (le centrage faible est respecté, puisque $w$ n'est dans aucun des deux ensembles). Les deux formules sont vraies en $w$.",
            "Dans ce modèle, un conditionnel $χ □→ ξ$ dont le conséquent $ξ$ n'est pas valide ne peut être vrai que si *|χ|* est *|p|* ou *|p ∧ q|*. Supposons le cas (II.1) : comme $χ₁ ⊬ χ₂$ et $χ₂ ≡ θ₂$, aucun des deux conséquents n'est valide ; $p □→ r$ prouve $χ₁ □→ χ₂$, donc *|χ₁|* est *|p|* ou *|p ∧ q|* ; le couple prouve $θ₁ □→ θ₂$, donc *|θ₁|* aussi. Avec $χ₁ ⊢ θ₁$ strict, il reste *|χ₁| = |p ∧ q|* et *|θ₁| = |p|*. Mais $p □→ r$ ne prouve pas $(p ∧ q) □→ χ₂$ : dans le modèle où *f(w, |p|)* est vide et *f(w, X)* est l'ensemble de tous les mondes ailleurs, $p □→ r$ est vraie et $(p ∧ q) □→ χ₂$ est fausse. Contradiction.",
            "Pour (II.2), $(p ∧ q) □→ r$ devrait prouver $(χ₁ □→ χ₂) ∧ (θ₁ □→ θ₂)$ ; dans le modèle où seul *f(w, |p ∧ q|)* est vide, le seul antécédent possible est *|p ∧ q|*, donc *|χ₁| = |θ₁|*, ce qui contredit (a) et (b).",
          ],
        },
        {
          b: "ex",
          titre: "un conditionnel contre une implication : deux cas à vérifier",
          t: "Soient $φ$ = $p ∧ ((p ∧ q) □→ r)$ et $ψ$ = $p → (p □→ r)$. La forme disjonctive de $ψ$ est $¬p ∨ (p □→ r)$ : deux disjoints. Le couple ($φ$, $¬p$) est incompatible : cas (I). Le couple ($φ$, $p □→ r$) relève du cas (II.1), comme dans l'exemple fil rouge. Les deux disjoints de $ψ$ sont traités, donc $φ$ contrarie $ψ$. Il faut les **deux** : si l'un d'eux échappait aux deux cas, il n'y aurait pas de contrariété.",
        },
        {
          b: "ex",
          titre: "contrariété « mutuelle » par incohérence",
          t: "Les formules $¬p ∧ q$ et $p ∧ ((p ∧ r) □→ (q ∨ ¬s))$ se contrarient l'une l'autre : elles sont incompatibles (l'une affirme $¬p$, l'autre $p$), donc le cas (I) joue dans les deux sens.",
        },
        {
          b: "ex",
          titre: "une condition de plus, sur une disjonction",
          t: "$φ$ = $p ∧ ((p ∧ q) □→ r)$ contrarie aussi $ψ$ = $(p ∨ ¬s) □→ r$. Prendre $χ₁$ = $p ∧ q$, $χ₂$ = $θ₂$ = $r$, $θ₁$ = $p ∨ ¬s$. On a bien (a) $p ∧ q ⊢ p ∨ ¬s$, (b) $p ∨ ¬s ⊬ p ∧ q$ et (c) $p ∧ q ⊬ r$ ; $φ$ prouve $(p ∧ q) □→ r$ et le couple prouve $(p ∨ ¬s) □→ r$ (c'est $ψ$). L'antécédent de $ψ$ n'a pas besoin d'être une lettre : il suffit qu'il soit **plus faible** que celui du conditionnel de $φ$.",
        },
        {
          b: "h",
          t: "Auto-contrariété, ensembles, propriétés",
        },
        {
          b: "ex",
          titre: "une formule cohérente et pourtant auto-contrariée",
          t: "Soit $ξ$ = $((p ∧ q) □→ r) ∧ (p □→ r)$. La formule est cohérente (elle est vraie en tout monde où $p$ est faux). Mais elle prouve à elle seule deux conditionnels qui se heurtent : $χ₁ □→ χ₂$ = $(p ∧ q) □→ r$ et $θ₁ □→ θ₂$ = $p □→ r$. C'est le cas (II.2) : $ξ$ **se contrarie elle-même**, et toute formule la contrarie. Une règle qui contient à la fois la règle et l'exception cumule en elle-même le conflit.",
        },
        {
          b: "piege",
          titre: "même antécédent, conséquents opposés : pas de contrariété",
          t: "$p □→ q$ et $p □→ ¬q$ se heurtent en pratique (« si $p$ alors $q$ » contre « si $p$ alors non-$q$ »), mais elles sont **compatibles** dans MP (elles sont vraies ensemble dans un monde où $p$ est faux et où la fonction de sélection ne retient aucun monde-$p$) ; et la définition 53 ne les compte pas pour contraires, faute d'antécédent strictement plus fort. C'est une limite connue de la contrariété : la thèse la signale comme perspective, sans la traiter.",
        },
        {
          b: "def",
          titre: "contrariété d'un ensemble (définition 54)",
          t: "Une formule $φ$ **contrarie un ensemble** $Γ$ quand il existe une formule $ψ$, conséquence de $Γ$ dans MP, que $φ$ contrarie. Cette extension permet d'attaquer le **support** d'un argument sans s'arrêter à ses éléments écrits : une conséquence cachée peut être la cible.",
        },
        {
          b: "ex",
          titre: "une conséquence qui contrarie ses propres prémisses",
          t: "Soit $Γ$ = ${(p ∧ q) □→ r, q □→ (r ∧ s), (p ∧ q) □→ s}$ et $φ$ = $(p ∧ q) □→ (r ∧ s)$. Par CC, $Γ ⊢ φ$. Pourtant $φ$ contrarie $Γ$ : elle contrarie l'un de ses éléments, $q □→ (r ∧ s)$ (antécédent $p ∧ q$ plus fort que $q$, même conséquent $r ∧ s$). Une conséquence peut donc contrarier ses prémisses, sans contradiction : la contrariété n'est pas la négation. On remarque aussi que $Γ$ prouve à la fois $(p ∧ q) □→ (r ∧ s)$ et $q □→ (r ∧ s)$ : il est lui-même auto-contrarié (cas II.2).",
        },
        {
          b: "thm",
          nom: "propriétés de la contrariété (propositions 21 et 22)",
          t: [
            "La relation *φ ⋈ ψ* n'est **ni symétrique, ni antisymétrique, ni antiréflexive**. Elle est **monotone** : si $φ$ contrarie $Γ$, alors $φ$ contrarie $Γ ∪ Σ$ pour tout ensemble $Σ$. Elle est **indépendante de la syntaxe** : si $φ ≡ ψ$, alors $φ$ contrarie $Γ$ si et seulement si $ψ$ contrarie $Γ$.",
          ],
          preuve: [
            "Non symétrique : le théorème précédent. Non antisymétrique : $p ∧ ¬p$ et $q ∧ ¬q$ sont deux formules incohérentes distinctes ; chacune contrarie l'autre, car une formule incohérente est contrariée par toute formule (sa forme disjonctive est vide) et en contrarie toute autre. Non antiréflexive : $p ∧ ¬p$ se contrarie elle-même, comme $((p ∧ q) □→ r) ∧ (p □→ r)$, qui est cohérente.",
            "Monotonie : si *φ ⋈ Γ*, il existe $ψ$ avec $Γ ⊢ ψ$ et *φ ⋈ ψ*. Alors $Γ ∪ Σ ⊢ ψ$ aussi, donc *φ ⋈ Γ ∪ Σ*.",
            "Indépendance : deux formules équivalentes ont, à l'équivalence près, les mêmes disjoints (la forme disjonctive est canonique). Prenons *φ ⋈ Γ* et $φ ≡ ψ$ : il existe $ξ$ conséquence de $Γ$ avec *φ ⋈ ξ*. Pour chaque disjoint $ψⱼ$, il y a un disjoint $φᵢ$ qui lui est équivalent, et pour chaque disjoint $ξₖ$ de $ξ$, ou bien $φᵢ$ et $ξₖ$ sont incompatibles (donc $ψⱼ$ et $ξₖ$ le sont), ou bien les conditions (II.a) à (II.d) valent. Elles ne portent que sur $χ₁$, $χ₂$, $θ₁$, $θ₂$, qui ne changent pas, et (II.1) ou (II.2) se transporte de $φᵢ$ à $ψⱼ$, puisqu'ils sont équivalents. Ainsi *ψ ⋈ ξ*, et *ψ ⋈ Γ*. La réciproque est symétrique.",
          ],
        },
        {
          b: "retenir",
          t: [
            "**Contradiction** : conflit par incohérence. **Contrariété** : conflit par incohérence (cas I) **ou** par exigence d'une condition plus forte (cas II).",
            "$(p ∧ q) □→ r$ contrarie $p □→ r$, pas l'inverse : la relation est asymétrique.",
            "Une formule peut être cohérente et pourtant auto-contrariée (elle contient la règle et son exception).",
            "La contrariété se vérifie par déduction dans MP, à partir d'une forme disjonctive canonique.",
          ],
        },
      ],
    },
    {
      id: "arguments",
      titre: "Les arguments conditionnels",
      blocs: [
        {
          b: "p",
          t: "On reprend le cadre de Besnard et Hunter (voir « L'argumentation déductive ») : une **base** $Δ$ de formules de MP, éventuellement incohérente, dont tout dépend. Un argument est une paire ⟨$Γ$, $φ$⟩ : un **support** $Γ$ pris dans la base et une **conclusion** $φ$. Une seule exigence change : la condition de cohérence du support, qui parlait d'incohérence, parle désormais de contrariété.",
        },
        {
          b: "def",
          titre: "argument de MP (définition 55 de la thèse)",
          t: "Une paire ⟨$Γ$, $φ$⟩ est un **argument** quand : (1) $Γ ⊆ Δ$ ; (2) **aucune conséquence** $ψ$ de $Γ$ (dans MP) ne contrarie $Γ$ ; (3) $Γ ⊢ φ$ ; (4) aucun sous-ensemble strict de $Γ$ ne prouve $φ$ (le support est **minimal**).",
        },
        {
          b: "p",
          t: "La condition (2) remplace « $Γ$ est cohérent ». Elle est plus forte : un support incohérent a pour conséquence n'importe quelle formule, dont $⊥$, qui le contrarie ; mais un support **cohérent** peut aussi être refusé, s'il contient la règle et son exception (voir « auto-contrariée » plus haut).",
        },
        {
          b: "ex",
          titre: "énumérer des arguments",
          t: [
            "Soit $Δ = {¬p, (p □→ ¬s) ∧ ¬q, p □→ t, ¬p ↔ ¬q}$. Voici cinq arguments de $Δ$, chacun minimal et cohérent (vérifiés par un calcul exhaustif des modèles de MP) :",
            "1. ⟨${¬p}$, $¬(p ∧ q)$⟩ ; 2. ⟨${p □→ t}$, $p □→ t$⟩ ; 3. ⟨${¬p, ¬p ↔ ¬q}$, $¬q$⟩ ; 4. ⟨${(p □→ ¬s) ∧ ¬q}$, $q → t$⟩ (de $¬q$ on tire $q → t$) ; 5. ⟨${(p □→ ¬s) ∧ ¬q, p □→ t}$, $p □→ (¬s ∧ t)$⟩ (on sépare le conditionnel de la conjonction par CM, puis on regroupe les conséquents par CC).",
          ],
        },
        {
          b: "piege",
          titre: "un « argument » obtenu par RCEC à partir d'une prémisse",
          t: "La thèse ajoute un sixième argument, ⟨${¬p ↔ ¬q}$, $(t □→ ¬p) ↔ (t □→ ¬q)$⟩, « par RCEC ». Ce n'est pas un argument : RCEC s'applique à un **théorème** $⊢ φ ↔ ψ$, pas à une prémisse (conséquence locale, voir plus haut), et un solveur le confirme : $¬p ↔ ¬q$ n'entraîne pas cette conclusion. En revanche ⟨${p □→ t}$, $p □→ ¬¬t$⟩ en est bien un : $p □→ ¬¬t$ est équivalent à $p □→ t$ par RCEC appliquée au théorème $t ↔ ¬¬t$, donc c'est un **quasi-identique** du deuxième argument (définition ci-dessous).",
        },
        {
          b: "thm",
          nom: "un argument ne contrarie pas son support (proposition 23)",
          t: "Si ⟨$Γ$, $φ$⟩ est un argument, alors $φ$ ne contrarie pas $Γ$, et $¬φ$ contrarie $Γ$.",
          preuve: [
            "$φ$ est une conséquence de $Γ$ (condition 3). La condition (2) dit qu'aucune conséquence de $Γ$ ne contrarie $Γ$ : donc $φ$ ne contrarie pas $Γ$.",
            "$¬φ$ et $φ$ sont incompatibles : pour chaque disjoint $ψᵢ$ de *DF(¬φ)* et chaque disjoint $φⱼ$ de *DF(φ)*, on a $ψᵢ ⊢ ¬φ$ et $φⱼ ⊢ φ$, donc ${ψᵢ, φⱼ} ⊢ ⊥$ (cas I). Ainsi $¬φ$ contrarie $φ$, conséquence de $Γ$ : $¬φ$ contrarie $Γ$ (contrariété d'un ensemble).",
          ],
        },
        {
          b: "h",
          t: "Quasi-identiques et conservativité",
        },
        {
          b: "def",
          titre: "arguments quasi-identiques (définition 56)",
          t: "Deux arguments ⟨$Γ$, $φ$⟩ et ⟨$Λ$, $ψ$⟩ sont **quasi-identiques** quand ils ont **le même support** ($Γ$ = $Λ$) et des **conclusions équivalentes** ($φ ≡ ψ$).",
        },
        {
          b: "thm",
          nom: "une infinité de quasi-identiques (proposition 24)",
          t: "Tout argument a une infinité d'arguments quasi-identiques.",
          preuve: [
            "Si ⟨$Γ$, $φ$⟩ est un argument, alors pour toute formule $ψ ≡ φ$ la paire ⟨$Γ$, $ψ$⟩ en est un aussi : le support est le même (les conditions 1, 2 et 4 sont inchangées) et $Γ ⊢ ψ$. Or $φ$, $¬¬φ$, $¬¬¬¬φ$, … sont deux à deux distinctes et toutes équivalentes à $φ$.",
          ],
        },
        {
          b: "p",
          t: "Ces variantes sont inutiles pour une discussion : elles disent la même chose avec les mêmes raisons. La **conservativité** permet d'éliminer plus que les quasi-identiques : parmi des arguments attaquant la même cible, on préfère celui qui **demande le moins** (support plus petit) et **dit le moins** (conclusion plus faible).",
        },
        {
          b: "def",
          titre: "plus conservatif (définition 57, version corrigée)",
          t: [
            "⟨$Γ$, $φ$⟩ est **plus conservatif** que ⟨$Λ$, $ψ$⟩ quand $Γ ⊆ Λ$ et $ψ ⊢ φ$. Il l'est **strictement** quand, en plus, *Λ ⊄ Γ* ou $φ ⊬ ψ$ (le support est strictement plus petit, ou la conclusion strictement plus faible).",
            "La thèse écrit « strictement » avec $Γ ⊂ Λ$ et $ψ ⊢ φ$ seulement. C'est trop étroit : à support identique, une conclusion strictement plus faible ne compterait pas comme plus conservative (et la proposition 26 ci-dessous utilise ⊆, non ⊂).",
          ],
        },
        {
          b: "ex",
          titre: "plus conservatif, strictement ou non",
          t: [
            "(i) ⟨${p}$, $p ∨ q$⟩ est **strictement** plus conservatif que ⟨${¬p ∨ q, p}$, $q$⟩ : support strictement plus petit, et $q ⊢ p ∨ q$.",
            "(ii) ⟨${p}$, $p ∨ q$⟩ et ⟨${p}$, $¬p → q$⟩ ont le même support et des conclusions équivalentes : chacun est plus conservatif que l'autre, aucun ne l'est strictement.",
            "(iii) Avec un conditionnel : ⟨${(p □→ q) ∧ r, r → s}$, $(p □→ q) ∧ s$⟩ est strictement plus conservatif que ⟨${(p □→ q) ∧ r, r → s}$, $(p □→ q) ∧ r ∧ s$⟩ : même support, conclusion strictement plus faible.",
          ],
        },
        {
          b: "thm",
          nom: "conséquences de la conservativité (proposition 25)",
          t: "Si ⟨$Γ$, $φ$⟩ est plus conservatif que ⟨$Λ$, $ψ$⟩, alors $ψ$ ne contrarie pas $Γ$, $φ$ ne contrarie pas $Λ$, et $¬φ$ contrarie $Λ$.",
          preuve: [
            "Si $ψ$ contrariait $Γ$, il y aurait une conséquence $ζ$ de $Γ$ avec *ψ ⋈ ζ*. Comme $Γ ⊆ Λ$, $ζ$ est aussi conséquence de $Λ$, donc $ψ$ contrarierait $Λ$ (monotonie), ce que la proposition 23 interdit pour l'argument ⟨$Λ$, $ψ$⟩.",
            "$φ$ est conséquence de $Γ$, donc de $Λ$ : par la condition (2) de l'argument ⟨$Λ$, $ψ$⟩, $φ$ ne contrarie pas $Λ$.",
            "Par la proposition 23 pour ⟨$Γ$, $φ$⟩, $¬φ$ contrarie $Γ$, donc aussi $Γ ⊆ Λ$ (monotonie).",
          ],
        },
        {
          b: "rem",
          t: "On ne peut pas ajouter « $¬ψ$ contrarie $Γ$ ». Contre-exemple : ⟨${p}$, $p ∨ q$⟩ est plus conservatif que ⟨${p, q}$, $p ∧ q$⟩, mais $¬(p ∧ q)$ ne contrarie pas $p$ : de $p$ seul, on ne contredit pas $¬(p ∧ q)$.",
        },
        {
          b: "thm",
          nom: "quasi-identiques et conservativité (proposition 26)",
          t: "Deux arguments sont quasi-identiques si et seulement si chacun est plus conservatif que l'autre.",
          preuve: [
            "Si $Γ$ = $Λ$ et $φ ≡ ψ$, alors $Γ ⊆ Λ$, $ψ ⊢ φ$, et symétriquement : chacun est plus conservatif que l'autre. Réciproquement, $Γ ⊆ Λ$ et $Λ ⊆ Γ$ donnent $Γ$ = $Λ$, et $ψ ⊢ φ$ avec $φ ⊢ ψ$ donnent $φ ≡ ψ$.",
          ],
        },
        {
          b: "ex",
          titre: "un équivalent propre à MP",
          t: [
            "$(p □→ q) ∧ (p □→ r)$ et $p □→ (q ∧ r)$ sont équivalents dans MP : CC donne un sens, CM l'autre. Les arguments ⟨${p □→ q, p □→ r}$, $(p □→ q) ∧ (p □→ r)$⟩ et ⟨${p □→ q, p □→ r}$, $p □→ (q ∧ r)$⟩ sont donc quasi-identiques. C'est pourquoi la thèse compte les defeaters « à quasi-identité près ».",
            "La quasi-identité couvre aussi les équivalences de la logique propositionnelle : ⟨${p ∧ q}$, $p ∧ q$⟩ et ⟨${p ∧ q}$, $(¬p → p) ∧ q$⟩ sont quasi-identiques, puisque $¬p → p$ équivaut à $p$ (si la fausseté de $p$ entraînait $p$, $p$ serait vraie).",
          ],
        },
      ],
    },
    {
      id: "attaques",
      titre: "Rebuttal, defeater et challenge",
      blocs: [
        {
          b: "p",
          t: "Un argument n'est pas une preuve de vérité éternelle : c'est une **raison de croire**. Une raison peut être niée par une raison nouvelle, et c'est de là que naissent les conflits. Besnard et Hunter distinguent plusieurs façons d'attaquer ; on les transporte en remplaçant la contradiction par la contrariété. Pour la réfutation au sens du débat (distinguer, exiger une condition), voir « Réfuter et répondre aux objections ».",
        },
        {
          b: "def",
          titre: "rebuttal conditionnel (définition 58)",
          t: "⟨$Λ$, $ψ$⟩ est un **rebuttal** de ⟨$Γ$, $φ$⟩ quand la conclusion $ψ$ **contrarie** la conclusion $φ$.",
        },
        {
          b: "ex",
          titre: "un rebuttal sans contradiction",
          t: [
            "Soit *A* = ⟨${p □→ q, s}$, $(p □→ q) ∧ s$⟩. L'argument *B* = ⟨${(p ∧ v) □→ q}$, $¬s ∨ ((p ∧ v) □→ q)$⟩ en est un rebuttal : *DF(B)* a deux disjoints, $¬s$ (incompatible avec $s$) et $(p ∧ v) □→ q$ (qui contrarie $p □→ q$, antécédent plus fort).",
            "En revanche, *A* **n'est pas** un rebuttal de *B*, et un rebuttal avec $(p ∨ v) □→ q$ ne marche pas : son antécédent est plus faible que $p$, non plus fort.",
            "La conclusion d'un rebuttal peut aussi être **assemblée** par CC. Contre ⟨${p □→ (q ∧ r), s}$, $(p □→ (q ∧ r)) ∧ s$⟩, l'argument ⟨${(p ∧ v) □→ q, (p ∧ v) □→ r}$, $¬s ∨ ((p ∧ v) □→ (q ∧ r))$⟩ est un rebuttal : CC réunit ses deux prémisses en $(p ∧ v) □→ (q ∧ r)$, dont l'antécédent est plus fort que $p$, et aucune des deux ne suffit seule (vérifié).",
          ],
        },
        {
          b: "rem",
          t: "En logique classique, le rebuttal est **symétrique** : si $ψ$ contredit $φ$, $φ$ contredit $ψ$. Avec la contrariété, il ne l'est plus : l'exemple ci-dessus montre un argument qui en réfute un autre sans être réfuté en retour. C'est une conséquence directe de l'asymétrie établie plus haut.",
        },
        {
          b: "def",
          titre: "defeater conditionnel (définition 59)",
          t: "⟨$Λ$, $ψ$⟩ est un **defeater** de ⟨$Γ$, $φ$⟩ quand $ψ$ contrarie **le support** $Γ$ (au sens de la contrariété d'un ensemble : $ψ$ contrarie une conséquence de $Γ$).",
        },
        {
          b: "thm",
          nom: "tout rebuttal est un defeater (proposition 27)",
          t: "Si ⟨$Λ$, $ψ$⟩ est un rebuttal de ⟨$Γ$, $φ$⟩, c'est un defeater de ⟨$Γ$, $φ$⟩.",
          preuve: [
            "$ψ$ contrarie $φ$, et $φ$ est une conséquence de $Γ$ : par définition, $ψ$ contrarie $Γ$.",
          ],
        },
        {
          b: "ex",
          titre: "un fil rouge",
          t: [
            "Soit $Δ$ = ${(p ∨ s) □→ (q ∧ r), q, ¬q, p □→ q, p □→ r, (p ∧ t) □→ (q ∧ r), (p ∧ ¬t) □→ r}$ et l'argument *A* = ⟨${(p ∨ s) □→ (q ∧ r), q}$, $q ∧ ((p ∨ s) □→ (q ∧ r))$⟩ (vérifié : c'est un argument, minimal). Voici quatre defeaters de *A*, tous vérifiés :",
            "*D₁* = ⟨${¬q}$, $¬q$⟩ : contradiction ordinaire avec $q$, élément du support. *D₂* = ⟨${(p ∧ t) □→ (q ∧ r)}$, $(p ∧ t) □→ (q ∧ r)$⟩ : antécédent $p ∧ t$ plus fort que $p ∨ s$. *D₃* = ⟨${p □→ q, p □→ r}$, $p □→ (q ∧ r)$⟩ : même chose, mais la conclusion est assemblée par CC. *D₄* = ⟨${(p ∧ ¬t) □→ r}$, $(p ∧ ¬t) □→ r$⟩ : il contrarie la conséquence $(p ∨ s) □→ r$ de *A* (par CM).",
            "Les formules $(p □→ q) ∧ (p □→ r)$ et $¬¬(p □→ (q ∧ r))$ donnent des variantes quasi-identiques de *D₃* : elles n'ajoutent rien.",
          ],
        },
        {
          b: "ex",
          titre: "un rebuttal, donc un defeater",
          t: "⟨${((p ∧ e) □→ (q ∧ r)) ∧ ¬d}$, $((p ∧ e) □→ (q ∧ r)) ∧ ¬d$⟩ est un rebuttal de ⟨${p □→ q, p □→ r}$, $(p □→ (q ∧ r)) ∨ d$⟩ : sa conclusion contrarie celle de l'argument attaqué (disjoint $¬d$ incompatible avec $d$ ; disjoint conditionnel plus fort que $p □→ (q ∧ r)$). C'est donc un defeater, par la proposition 27.",
        },
        {
          b: "rem",
          titre: "les undercuts de Besnard et Hunter restent des defeaters",
          t: "Si ⟨$Λ$, *¬(φ₁ ∧ … ∧ φₙ)*⟩ est un undercut de ⟨$Γ$, $φ$⟩ (les $φᵢ$ sont dans $Γ$), alors *¬(φ₁ ∧ … ∧ φₙ)* contrarie la conséquence *φ₁ ∧ … ∧ φₙ* de $Γ$, par incompatibilité (cas I) : c'est un defeater. Le cadre est donc une **extension** de l'ancien ; seul s'ajoute le cas II, le conflit sans incohérence.",
        },
        {
          b: "h",
          t: "Le challenge : attaquer sans incohérence",
        },
        {
          b: "p",
          t: "Le cas II permet une attaque inédite : un argument dont **le support n'est pas incohérent avec celui de la cible**. On la sépare des defeaters ordinaires par une condition : la cible n'a pas, en retour, de conséquence qui contrarie l'attaquant.",
        },
        {
          b: "def",
          titre: "challenge (définition 60)",
          t: "⟨$Γ$, $φ$⟩ est un **challenge** de ⟨$Λ$, $ψ$⟩ quand $φ$ contrarie $Λ$ et qu'**aucune conséquence** $ζ$ de $Λ$ ne contrarie $Γ$.",
        },
        {
          b: "ex",
          titre: "règle générale contre règle plus précise",
          t: "*A* = ⟨${p □→ (r ∧ s)}$, $p □→ (r ∧ s)$⟩ : « si $p$, alors $r$ et $s$ ». *B* = ⟨${(p ∧ q) □→ r, (p ∧ q) □→ s}$, $(p ∧ q) □→ (r ∧ s)$⟩ : « si $p$ et $q$, alors $r$ et $s$ ». *B* défait *A* (vérifié), et *A* ne défait pas *B* (vérifié). Les deux supports sont compatibles : *B* ne contredit pas *A*, il l'objecte. La clause « aucune conséquence de *A* ne contrarie le support de *B* » est établie ici pour les conclusions du cas ; les autres conséquences, en nombre infini, ne sont pas toutes examinées. Il en va de même si la règle générale a un antécédent disjonctif : *B* est aussi un challenge de ⟨${(p ∨ w) □→ (r ∧ s)}$, $(p ∨ w) □→ (r ∧ s)$⟩, puisque $p ∧ q$ entraîne $p ∨ w$ sans réciproque (vérifié, dans les mêmes limites).",
        },
        {
          b: "thm",
          nom: "propriétés du challenge (propositions 28 et 29, propriété 3)",
          t: "Si ⟨$Γ$, $φ$⟩ est un challenge de ⟨$Λ$, $ψ$⟩, alors : (a) c'est un defeater de ⟨$Λ$, $ψ$⟩, et ⟨$Λ$, $ψ$⟩ n'en est pas un de ⟨$Γ$, $φ$⟩ ; (b) $Γ ∪ Λ$ est cohérent dans MP ; (c) la relation « être un challenge de » est antisymétrique.",
          preuve: [
            "(a) $φ$ contrarie $Λ$ : c'est la définition du defeater. La conclusion $ψ$ est une conséquence de $Λ$ ; la seconde clause du challenge dit qu'elle ne contrarie pas $Γ$.",
            "(b) Supposons $Γ ∪ Λ ⊢ ⊥$. Alors *Λ ⊢ ¬(⋀Γ)*. Or *¬(⋀Γ)* contrarie *⋀Γ*, conséquence de $Γ$ (cas I) : *¬(⋀Γ)* est donc une conséquence de $Λ$ qui contrarie $Γ$, ce que la seconde clause interdit.",
            "(c) Si chacun était un challenge de l'autre, chacun serait un defeater de l'autre, ce que (a) interdit.",
          ],
        },
        {
          b: "retenir",
          t: [
            "**Rebuttal** : conclusion contre conclusion. **Defeater** : conclusion contre support (rebuttal ⊂ defeater). **Challenge** : defeater sans retour, avec des supports compatibles.",
            "Seul le challenge est une attaque qui ne peut exister dans le cadre de Besnard et Hunter : là, toute attaque venait d'une incohérence.",
          ],
        },
        {
          b: "h",
          t: "Defeaters maximaux et defeaters pertinents",
        },
        {
          b: "p",
          t: "Un argument a une infinité de defeaters, dont beaucoup sont des déclinaisons les uns des autres. Comme chez Besnard et Hunter, on garde les plus économiques : ceux dont le support est le plus petit et la conclusion la plus faible.",
        },
        {
          b: "def",
          titre: "defeater conservatif maximal (définition 61), defeater pertinent (définition 62)",
          t: [
            "Un defeater de *A* est **conservatif maximal** quand aucun autre defeater de *A* n'est strictement plus conservatif que lui. On range les defeaters conservatifs maximaux de *A* dans une **énumération canonique** (un ordre fixé une fois pour toutes). Un defeater conservatif maximal est **pertinent** quand aucun defeater de rang inférieur dans l'énumération ne lui est quasi-identique.",
          ],
        },
        {
          b: "piege",
          titre: "les defeaters de l'exemple ne sont pas tous maximaux",
          t: "Dans la thèse, les defeaters du fil rouge sont présentés comme conservatifs maximaux. Ils ne le sont pas. Une conclusion peut toujours être **affaiblie** en la complétant par la négation de la conclusion de l'argument attaqué. Ici, avec *C = (p ∨ s) □→ (q ∧ r)* : ⟨${¬q}$, *¬q ∨ ¬(q ∧ C)*⟩ est strictement plus conservatif que *D₁* (même support, conclusion strictement plus faible, et elle contrarie encore *A* par incompatibilité) ; de même ⟨${p □→ q}$, *(p □→ q) ∨ ¬(q ∧ C)*⟩ est un defeater de *A* strictement plus conservatif que le defeater ⟨${p □→ q}$, $p □→ q$⟩. Le defeater *D₃* est dominé par le defeater ⟨${p □→ q}$, $p □→ q$⟩, à support plus petit (trois points vérifiés par calcul). On parlera donc de defeaters pertinents **par leur support**, sans supposer qu'on a écrit la bonne conclusion.",
        },
        {
          b: "thm",
          nom: "quasi-identité des maximaux de même support (propositions 30 et 31, corollaire 5)",
          t: "Si ⟨$Λ$, $ψ$⟩ est un defeater conservatif maximal de *A*, un autre defeater ⟨$Λ$, $χ$⟩ de même support l'est aussi si et seulement s'il lui est quasi-identique. Il y a donc une infinité de defeaters conservatifs maximaux (les quasi-identiques d'un seul), mais deux defeaters **pertinents** distincts de *A* ont toujours des supports distincts.",
          preuve: [
            "Si ⟨$Λ$, $ψ$⟩ et ⟨$Λ$, $χ$⟩ sont conservatifs maximaux, alors $ψ ∨ χ$ contrarie encore *A* (ses disjoints sont ceux de $ψ$ et ceux de $χ$), et un sous-ensemble minimal $Λ' ⊆ Λ$ prouvant $ψ ∨ χ$ donne un defeater ⟨$Λ'$, $ψ ∨ χ$⟩ au moins aussi conservatif que les deux. Par maximalité, $ψ ⊢ ψ ∨ χ$ et $χ ⊢ ψ ∨ χ$ donnent $ψ ≡ χ$ (et $Λ'$ = $Λ$). La réciproque vient de l'indépendance de la contrariété à la syntaxe.",
            "Le corollaire : $ψ$ a une infinité d'équivalents. La proposition 31 s'en déduit : deux pertinents de même support seraient quasi-identiques, donc le second serait écarté par la définition de la pertinence.",
          ],
        },
        {
          b: "ex",
          titre: "trier les defeaters du fil rouge",
          t: [
            "Reprenons l'argument *A* du fil rouge et ses defeaters, et trions-les en trois temps. (1) Les variantes quasi-identiques s'en vont : $(p □→ q) ∧ (p □→ r)$ et $¬¬(p □→ (q ∧ r))$ ne font que récrire *D₃*. (2) Un defeater dont le support en contient strictement un autre est dominé : c'est le cas de *D₃*, de support ${p □→ q, p □→ r}$, puisque ${p □→ q}$ suffit déjà à défaire *A* (il contrarie la conséquence $(p ∨ s) □→ q$ de *A*, obtenue par CM), et ${p □→ r}$ aussi. (3) Il reste un defeater pertinent par support minimal.",
            "On obtient **cinq** defeaters pertinents, de supports ${¬q}$, ${p □→ q}$, ${p □→ r}$, ${(p ∧ t) □→ (q ∧ r)}$ et ${(p ∧ ¬t) □→ r}$ (calculés). On ne cherche pas à écrire leur conclusion, que l'on peut toujours affaiblir (voir le piège plus haut) : on la note d'un point d'interrogation, comme la thèse le fait pour CL. Ces cinq defeaters sont les fils de *A* dans son arbre complet (section suivante).",
          ],
        },
        {
          b: "thm",
          nom: "pas d'auto-attaque (proposition 32)",
          t: "Un argument n'est jamais un defeater pertinent de lui-même.",
          preuve: [
            "Un tel defeater aurait une conclusion $φ$ qui contrarie $Γ$. Or $φ$ est une conséquence de $Γ$, et la condition (2) de la définition d'un argument interdit qu'une conséquence de $Γ$ contrarie $Γ$.",
          ],
        },
        {
          b: "rem",
          titre: "à comparer avec Dung",
          t: "Dans un cadre abstrait de Dung (voir « Les cadres abstraits de Dung »), un argument peut **s'attaquer lui-même** : la relation d'attaque est arbitraire. Ici, la condition (2) l'interdit pour les defeaters pertinents. L'argumentation structurée écarte une configuration pathologique que le cadre abstrait tolère.",
        },
      ],
    },
    {
      id: "arbres",
      titre: "Les arbres argumentatifs conditionnels",
      blocs: [
        {
          b: "def",
          titre: "arbre argumentatif (définition 63) et arbre complet (définition 64)",
          t: [
            "Un **arbre argumentatif** pour $φ$ est un arbre dont : (1) la **racine** est un argument de conclusion $φ$ ; (2) chaque nœud contient une formule de son support **absente** des supports de ses ancêtres ; (3) chaque nœud est un **defeater pertinent** de son parent.",
            "Il est **complet** quand les fils d'un nœud sont **tous** les defeaters pertinents de ce nœud qui respectent (2).",
          ],
        },
        {
          b: "p",
          t: "La condition (2) coupe les cycles : chaque contre-argument apporte une information nouvelle. La condition (3) en fait une objection pertinente à son prédécesseur. L'arbre complet reflète, sans les énoncer, tous les contre-arguments d'une dispute.",
        },
        {
          b: "thm",
          nom: "finitude (propositions 33 et 34)",
          t: "Tout arbre argumentatif conditionnel est fini, et une formule n'a qu'un nombre fini d'arbres argumentatifs.",
          preuve: [
            "La base est finie, donc un argument n'a qu'un nombre fini de defeaters pertinents (les quasi-identiques sont écartés) : chaque nœud a un nombre fini de fils. Chaque branche est finie, car chaque nœud apporte une formule inédite de $Δ$ (condition 2). Un arbre fini à branchements finis est fini. Les nœuds sont des arguments de $Δ$, en nombre fini, donc il n'y a qu'un nombre fini d'arbres.",
          ],
        },
        {
          b: "ex",
          titre: "un arbre à deux nœuds sur une base cohérente",
          t: [
            "Soit $Δ$ = ${p □→ q, p □→ r, (p ∧ s) □→ (q ∧ r)}$, une base **cohérente**. La thèse propose un exemple de ce genre, mais l'attaquant qu'elle écrit, $a ∧ ((d ∨ ¬f) □→ (b ∧ c))$, ne contrarie pas sa cible (son antécédent n'est pas plus fort), et l'exemple tombe. La version ci-dessous, reconstruite, a été vérifiée.",
            "Racine : ⟨${p □→ q, p □→ r}$, $p □→ (q ∧ r)$⟩. Unique fils : ⟨${(p ∧ s) □→ (q ∧ r)}$, $(p ∧ s) □→ (q ∧ r)$⟩ (antécédent plus fort, mêmes conséquents). Il n'a pas de fils. L'arbre a **deux** nœuds.",
          ],
        },
        {
          b: "retenir",
          t: "En logique classique (Besnard et Hunter), sur une base **cohérente**, tous les arbres ont un seul nœud : il n'y a pas d'incohérence à exploiter. Avec la contrariété, une base cohérente peut avoir des arbres à plusieurs nœuds, car on s'oppose sans se contredire.",
        },
        {
          b: "ex",
          titre: "un arbre complet à six nœuds",
          t: [
            "Soit $Δ$ = ${p □→ q, p, (p ∧ s) □→ (q ∧ r), r ∧ ¬p, p □→ r, ¬r ∧ ¬p}$ et la conclusion $φ$ = $p ∧ (p □→ (q ∧ r))$. L'arbre complet (calculé et vérifié) a pour racine ⟨${p, p □→ q, p □→ r}$, $φ$⟩ et **trois** fils : le defeater de support ${(p ∧ s) □→ (q ∧ r)}$ (feuille), celui de support ${r ∧ ¬p}$ et celui de support ${¬r ∧ ¬p}$. Le deuxième a pour fils le troisième, et réciproquement : $r ∧ ¬p$ et $¬r ∧ ¬p$ sont incohérents entre eux, et chacun contredit $p$. Ce sont donc **six** nœuds en tout : la racine, trois fils, et un petit-fils sous chacun des deux derniers fils.",
            "La thèse donne au troisième fils les mêmes fils qu'au deuxième ; le calcul complet ne le confirme pas sous cette forme, d'où la reconstruction ci-dessus.",
          ],
        },
        {
          b: "ex",
          titre: "l'arbre complet du fil rouge",
          t: [
            "Développons l'arbre de l'argument *A* du fil rouge (base $Δ$ à sept formules de la section précédente). Ses fils sont les cinq defeaters pertinents qu'on vient de trier. Deux d'entre eux sont attaqués à leur tour : ${p □→ q}$ par les deux conditionnels plus précis qui entraînent un conditionnel de même conséquent, et ${p □→ r}$ de même. On note *?* la conclusion de chaque defeater (calculé et vérifié).",
          ],
        },
        {
          b: "liste",
          items: [
            "a : *A*, la racine.",
            "b : ⟨${¬q}$, ?⟩, fils de a, feuille.",
            "c : ⟨${p □→ q}$, ?⟩, fils de a ; ses fils d : ⟨${(p ∧ t) □→ (q ∧ r)}$, ?⟩ et e : ⟨${(p ∧ ¬t) □→ r}$, ?⟩ sont des feuilles.",
            "f : ⟨${p □→ r}$, ?⟩, fils de a ; ses fils g : ⟨${(p ∧ t) □→ (q ∧ r)}$, ?⟩ et h : ⟨${(p ∧ ¬t) □→ r}$, ?⟩ sont des feuilles.",
            "i : ⟨${(p ∧ t) □→ (q ∧ r)}$, ?⟩ et j : ⟨${(p ∧ ¬t) □→ r}$, ?⟩, fils de a, feuilles.",
          ],
        },
        {
          b: "dung",
          cadre: {
            arguments: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
            attaques: [["b", "a"], ["c", "a"], ["f", "a"], ["i", "a"], ["j", "a"], ["d", "c"], ["e", "c"], ["g", "f"], ["h", "f"]],
          },
          semantiques: ["base"],
          titre: "l'arbre du fil rouge, vu comme un graphe d'attaques",
          legende: "Dix nœuds. Les feuilles b, d, e, g, h, i, j sont U ; c et f, qui ont des fils U, sont D ; la racine a a des fils U (b, i, j) : elle est D, et la conclusion de *A* n'est pas justifiée. Les deux conditionnels plus précis figurent deux fois, à des places différentes : condition (2) respectée, puisque chacun apporte une formule absente de ses ancêtres.",
        },
        {
          b: "piege",
          titre: "une contrariété par un conséquent affaibli",
          t: "Le nœud e surprend : $(p ∧ ¬t) □→ r$ parle de $r$, et pourtant il contrarie $p □→ q$, qui parle de $q$. La définition le permet : de $(p ∧ ¬t) □→ r$ on tire $(p ∧ ¬t) □→ (q ∨ r)$, de $p □→ q$ on tire $p □→ (q ∨ r)$ (on affaiblit le conséquent). Ces deux conditionnels ont le même conséquent ; l'antécédent $p ∧ ¬t$ est strictement plus fort que $p$ ; et $q ∨ r$ ne suit pas de $p ∧ ¬t$ : toutes les conditions du cas II sont remplies. Le cas II compare les conditionnels **qu'on peut dériver**, non ceux qui sont écrits : la contrariété est plus large qu'il n'y paraît.",
        },
        {
          b: "ex",
          titre: "un conflit conditionnel, puis un conflit logique",
          t: [
            "Les deux sortes de conflit se mêlent dans un même arbre. A1 : « s'il y a un match ce soir, Paul ira au stade » ($p □→ r$). A2 : « non, il n'ira que s'il a de l'argent ; or sa banque l'a mis à découvert » ($((p ∧ q) □→ r) ∧ s$). A3 : « il n'est pas à découvert, il a touché sa paie hier » ($¬s$). La base est $Δ$ = ${p □→ r, ((p ∧ q) □→ r) ∧ s, ¬s}$.",
            "L'arbre de ⟨${p □→ r}$, $p □→ r$⟩ a trois nœuds (calculé). Le fils, de support ${((p ∧ q) □→ r) ∧ s}$, attaque la racine par **contrariété** (cas II : antécédent $p ∧ q$ plus fort que $p$). Le petit-fils, de support ${¬s}$, attaque le fils par **incohérence** (cas I : il contredit le conjoint $s$ de son support). Marquage : le petit-fils est U, le fils D, la racine U : $p □→ r$ est justifiée. L'objection tombait avec le fait sur lequel elle s'appuyait.",
          ],
        },
      ],
    },
    {
      id: "modal",
      titre: "La contrariété modale",
      blocs: [
        {
          b: "ex",
          titre: "Anna à New York",
          t: "A1 : « Il est possible qu'Anna soit à New York aujourd'hui » ($◇p$). A2 : « Non, Anna n'est pas à New York » ($¬p$). A2 s'oppose à A1 ; pourtant $◇p$ et $¬p$ sont compatibles. Le conflit est modal : A2 ferme une possibilité que A1 ouvre. Ce n'est pas symétrique : de $¬p$ on ne tire pas que $◇p$ est faux ; $¬p$ contrarie $◇p$, non l'inverse.",
        },
        {
          b: "def",
          titre: "contrariété modale (définition 65)",
          t: "Dans K (voir la logique « Logique modale »), $φ$ **contrarie** $ψ$ quand, pour chaque disjoint $φᵢ$ de *DF(φ)* et chaque disjoint $ψⱼ$ de *DF(ψ)* (forme disjonctive en littéraux étendus modaux), l'un des cas suivants vaut. **(I)** ${φᵢ, ψⱼ} ⊢ ⊥$ dans K. **(II)** Il existe une formule $χ$ telle que, ou bien **(II.1)** ${φᵢ, ψⱼ} ⊢ ◇χ$ et $φᵢ ⊢ ¬χ$, ou bien **(II.2)** $ψⱼ ⊢ ¬χ ∧ ◇χ$.",
        },
        {
          b: "p",
          t: "Lecture du cas II. En (II.1), c'est l'**attaquant** qui exclut $χ$ (il prouve $¬χ$), tandis que les deux formules ensemble **laissent $χ$ possible** : c'est la contestation de la modalité, celle de A2 contre A1. En (II.2), la **cible** fait les deux à la fois : elle exclut $χ$ et le dit possible ; elle est **auto-contrariée**, comme dans le cas conditionnel, et toute formule la contrarie. On notera que c'est bien $¬χ$, et non $□¬χ$. La contrariété d'un ensemble se définit comme dans le cas conditionnel : $φ$ contrarie $Γ$ quand il y a une conséquence de $Γ$ que $φ$ contrarie.",
        },
        {
          b: "piege",
          titre: "qui doit exclure $χ$ ?",
          t: "Il serait tentant d'écrire le cas II ainsi : « les deux formules ensemble rendent $χ$ possible, et l'une ou l'autre exclut $χ$ ». Mais ${φᵢ, ψⱼ}$ ne dépend pas de l'ordre : la relation deviendrait **symétrique**, et $◇p$ contrarierait $¬p$ (avec $χ$ = $p$) aussi bien que $¬p$ contrarie $◇p$. La définition de la thèse demande que ce soit l'**attaquant** qui exclue $χ$ (II.1), ou bien que la cible soit auto-contrariée (II.2). Ainsi $¬p$ contrarie $◇p$, mais $◇p$ ne contrarie pas $¬p$ : pour cela, il faudrait que $◇p$ exclue une formule $χ$, donc que $χ$ entraîne $□¬p$, et que $◇p$ et $¬p$ ensemble prouvent $◇χ$, donc $◇□¬p$, ce qui est faux.",
        },
        {
          b: "ex",
          titre: "des contrariétés modales",
          t: [
            "$p ∧ ¬q$ contrarie $◇(q ∧ r)$ : $¬q$ contrarie $◇q$ (cas II avec $χ$ = $q$). $p → (q ∧ r)$ est contrariée par $¬(¬p ∨ q ∨ r)$ : $¬¬p$ contrarie $¬p$ (cas I), et $¬(q ∨ r)$ contrarie $q ∧ r$ (cas I).",
            "L'exemple 60 de la thèse prétend que $b ∧ c$ contrarie $◇(¬c ∨ ¬d)$ : c'est faux (aucun cas ne s'applique). Version corrigée : $Δ$ = ${p ∨ q, ◇r}$ est contrariée par $s ∧ ¬r$ (vérifié).",
            "Un cas d'auto-contrariété : $¬p ∧ ◇p$ (« Anna n'est pas à New York, mais il se peut qu'elle y soit ») est cohérente dans K, et pourtant elle exclut $p$ et le dit possible. Par (II.2), avec $χ$ = $p$, toute formule la contrarie, même $q$, qui n'en dit rien.",
          ],
        },
        {
          b: "p",
          t: "Les propriétés sont celles du cas conditionnel : relation ni symétrique, ni antisymétrique, ni antiréflexive ; monotone ; indépendante de la syntaxe. Et le cadre se transporte tel quel : argument, rebuttal, defeater, defeater conservatif maximal, defeater pertinent et arbre argumentatif s'écrivent avec ⊢ de K à la place de ⊢ de MP, sur une base de formules modales.",
        },
        {
          b: "ex",
          titre: "un arbre modal",
          t: "Les exemples 61 à 65 de la thèse perdent le □ en route : deux arguments de même support, l'un concluant « non c », l'autre « c n'est pas possible », y sont dits quasi-identiques, alors que dans K $¬r$ n'entraîne pas $¬◇r$ (un monde où $r$ est faux peut en voir un où $r$ est vrai). Voici une base reconstruite : $Δ$ = ${◇p, □(¬p ∨ ¬q), ¬p ∧ s, ◇(p ∧ q)}$ et l'argument *A* = ⟨${◇p, □(¬p ∨ ¬q)}$, $◇(p ∧ ¬q)$⟩. L'arbre complet (calculé) a quatre nœuds : la racine *A*, qui a deux fils, l'un de support ${¬p ∧ s}$ (feuille), l'autre de support ${◇(p ∧ q)}$ ; ce dernier a lui-même pour fils un nœud de support ${¬p ∧ s}$, licite car ce support n'apparaît pas chez ses ancêtres. Contrarier $◇p$ avec $¬p$ n'est pas symétrique : $◇p$ ne contrarie pas $¬p$.",
        },
        {
          b: "rem",
          titre: "limites",
          t: "La thèse **esquisse** l'extension modale et ne la développe pas : pas de preuve générale que les propriétés de la contrariété conditionnelle passent à K, seulement des exemples. Ces propriétés ne sont pas démontrées ici, seulement observées sur les exemples du chapitre.",
        },
      ],
    },
    {
      id: "ressources",
      titre: "L'argumentation dans la logique consommatrice CL",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Logiques de ressources » (logique « Logiques de la pertinence ») a construit **CL** : un langage de **multi-ensembles**, une déduction ⊢CL par tableaux où chaque exemplaire d'une prémisse ne sert **qu'une fois**, une contradiction qui reste explosive. On ne le reprend pas ici : on suppose connus le langage, l'union *⊎* de multi-ensembles et ce que CL perd (contraction, coupure). Ce qui suit traite seulement de **l'argumentation** dans CL : arguments, attaques, arbres.",
        },
        {
          b: "p",
          t: "Il y a là un troisième type de conflit, après la contradiction et la contrariété : deux conclusions s'opposent quand leurs **consommations se disputent un même exemplaire** d'une ressource. Avec un seul euro ($p$), $p → q$ et $p → r$ (l'exemple de l'euro du chapitre « Logiques de ressources »), chaque argument ⟨${p, p → q}$, $q$⟩ et ⟨${p, p → r}$, $r$⟩ existe séparément, mais ⟨${p, p → q, p → r}$, $q ∧ r$⟩ n'est pas un argument de CL (vérifié) : il faudrait deux euros. Aucune négation n'est dérivable de cette base, donc aucun undercut ne la met en cause : les attaques de la thèse, définies plus bas, restent des attaques par négation d'une prémisse, et ce conflit de partage n'est que **suggéré** par l'idée de consommation.",
        },
        {
          b: "def",
          titre: "argument de CL (définition 71)",
          t: "Soit $Δ$ un multi-ensemble de formules de CL, éventuellement incohérent (on suppose seulement chaque formule prise isolément cohérente). Une paire ⟨$Γ$, $φ$⟩ est un **argument** quand : $Γ$ est un sous-multi-ensemble de $Δ$ ; $Γ$ n'est pas incohérent (*Γ ⊬CL ⊥*, sinon tout se prouverait) ; *Γ ⊢CL φ* ; et aucun sous-multi-ensemble strict de $Γ$ ne prouve $φ$. On note *Supp* le support, *Conc* la conclusion.",
        },
        {
          b: "ex",
          titre: "des arguments avec exemplaires multiples",
          t: [
            "Soit $Δ$ = ${p, p, p → ¬s, ¬p ∨ q, t}$ (deux exemplaires de $p$). Sont des arguments (vérifiés) : ⟨${p, ¬p ∨ q}$, $q$⟩ ; ⟨${p, t}$, $p ∧ t$⟩ ; ⟨${p, p, p → ¬s}$, $p ∧ ¬s$⟩ ; ⟨${p, p}$, $p ∧ p$⟩. En revanche ⟨${p, p → ¬s}$, $p ∧ ¬s$⟩ n'en est **pas** un : le seul exemplaire de $p$ est consommé par $p → ¬s$, et il n'en reste aucun pour le $p$ de la conclusion.",
          ],
        },
        {
          b: "def",
          titre: "quasi-identiques dans CL (définition 72, proposition 36)",
          t: "Deux arguments sont **quasi-identiques** quand ils ont le **même multi-ensemble** de support et des conclusions équivalentes dans CL ($φ ≡ ψ$). Tout argument en a une **infinité**. La preuve de la thèse écrit « fini » à la place d'« infini » dans sa dernière ligne : il faut dire qu'on en construit une infinité ($φ$, $¬¬φ$, $¬¬¬¬φ$, …).",
        },
        {
          b: "h",
          t: "Sous-arguments",
        },
        {
          b: "p",
          t: "Dans CL, une conclusion conjonctive *φ₁ ∧ … ∧ φₙ* se **paie** en ressources : chaque partie de la conjonction a un coût propre. Les sous-arguments détaillent ce coût.",
        },
        {
          b: "def",
          titre: "sous-argument (définition 73), sous-argument minimal (définition 74)",
          t: [
            "Soit ⟨$Γ$, *φ₁ ∧ … ∧ φₙ*⟩ un argument (la conjonction étant prise à l'associativité et à la commutativité près). ⟨$Λ$, $ψ$⟩ en est un **sous-argument** quand c'est un argument, avec $Λ$ **strictement inclus** dans $Γ$ (inclusion de multi-ensembles) et *ψ = φ₁ ∧ … ∧ φₖ* avec k < n (un sous-ensemble strict des conjoints, à l'ordre près).",
            "Il est **minimal** quand sa conclusion est un conjoint dont le connecteur principal n'est pas $∧$ : il donne la quantité **minimale** de ressources pour produire ce conjoint.",
          ],
        },
        {
          b: "ex",
          titre: "compter les sous-arguments",
          t: [
            "⟨${p, p, p → q}$, $p ∧ q$⟩ a **exactement deux** sous-arguments : ⟨${p}$, $p$⟩ et ⟨${p, p → q}$, $q$⟩. ⟨${p, p}$, $p ∧ p$⟩ n'en a qu'**un** : ⟨${p}$, $p$⟩ (les deux conjoints sont identiques). ⟨${p ∧ q}$, $p ∧ q$⟩ n'en a **aucun** : le seul sous-multi-ensemble strict est vide, et il ne prouve rien.",
            "⟨${p, ¬p ∨ q, p, r}$, $p ∧ q ∧ r$⟩ en a **six** (vérifiés) : ⟨${p}$, $p$⟩, ⟨${r}$, $r$⟩, ⟨${p, ¬p ∨ q}$, $q$⟩, ⟨${p, r}$, $p ∧ r$⟩, ⟨${p, ¬p ∨ q, p}$, $p ∧ q$⟩ et ⟨${p, ¬p ∨ q, r}$, $q ∧ r$⟩.",
            "⟨${p ∨ q, ¬s, r ∨ s, ¬q, ¬q}$, $p ∧ ¬q ∧ r$⟩ est un argument avec **trois** sous-arguments minimaux, ⟨${¬q}$, $¬q$⟩, ⟨${r ∨ s, ¬s}$, $r$⟩ et ⟨${p ∨ q, ¬q}$, $p$⟩, et **six** sous-arguments en tout.",
            "Un même conjoint peut s'obtenir par deux supports. ⟨${p, p ∧ q}$, $p ∧ q ∧ p$⟩ a trois sous-arguments minimaux, ⟨${p}$, $p$⟩, ⟨${p ∧ q}$, $p$⟩ et ⟨${p ∧ q}$, $q$⟩ (le conjoint $p$ vient de l'une ou l'autre formule), et un quatrième sous-argument, non minimal, ⟨${p ∧ q}$, $p ∧ q$⟩. Un sous-argument ne prend que ce qu'il consomme : ⟨${s → ¬p, p}$, $¬s$⟩ est un sous-argument de ⟨${s → ¬p, p, p}$, $¬s ∧ p$⟩, où l'un des $p$ sert à tirer $¬s$ et l'autre reste (vérifiés).",
          ],
        },
        {
          b: "thm",
          nom: "finitude et minimaux (propositions 37 et 42)",
          t: "Un argument a un nombre **fini** de sous-arguments. Un sous-argument minimal n'a aucun sous-argument.",
          preuve: [
            "Un multi-ensemble fini n'a qu'un nombre fini de sous-multi-ensembles, et une conjonction finie qu'un nombre fini de sous-conjonctions. Un sous-argument minimal a pour conclusion un conjoint qui n'est pas une conjonction : il n'a pas de sous-conjonction stricte, donc pas de sous-argument.",
          ],
        },
        {
          b: "piege",
          titre: "des propriétés de la thèse qui sont fausses",
          t: [
            "La thèse affirme que les supports des sous-arguments **recouvrent** le support de l'argument (proposition 38), qu'un argument à n > 1 conjoints a **au moins autant** de sous-arguments que le plus grand sous-ensemble de conjoints (propositions 39 et 41), et qu'on a l'équivalence de la proposition 50 (voir plus bas). C'est faux dès qu'une formule du support fabrique la conjonction elle-même : ⟨${s, s → (p ∧ q)}$, $p ∧ q$⟩ est un argument (vérifié) et **n'a aucun sous-argument**, alors que son support n'est pas vide.",
            "La proposition 40 (deux sous-arguments distincts ne sont jamais quasi-identiques) exige aussi des conjoints non équivalents : ⟨${p, p}$, $¬¬p ∧ p$⟩ a pour sous-arguments ⟨${p}$, $¬¬p$⟩ et ⟨${p}$, $p$⟩, qui sont quasi-identiques.",
          ],
        },
        {
          b: "h",
          t: "Conservativité dans CL",
        },
        {
          b: "def",
          titre: "plus conservatif dans CL (définition 75), propositions 43 et 44",
          t: "⟨$Γ$, $φ$⟩ est **plus conservatif** que ⟨$Λ$, $ψ$⟩ quand $Γ ⊆ Λ$ (inclusion de multi-ensembles) et *ψ ⊢CL φ*. Tout sous-argument est plus conservatif que son argument (la conclusion d'un sous-argument se déduit de la conclusion complète, car CL garde l'affaiblissement) ; la réciproque est **fausse**. Et deux arguments sont quasi-identiques si et seulement si chacun est plus conservatif que l'autre (même preuve que dans MP).",
        },
        {
          b: "ex",
          titre: "plus conservatif sans être un sous-argument",
          t: "Les deux cas existent. ⟨${p, ¬p ∨ q}$, $q$⟩ est plus conservatif que ⟨${p, p, ¬p ∨ q}$, $p ∧ q$⟩, et c'en est aussi un sous-argument (proposition 43). Mais ⟨${p, ¬p ∨ q, r}$, $q ∧ r$⟩ est un argument (vérifié), et ⟨${p, ¬p ∨ q}$, $q ∨ ¬s$⟩ est plus conservatif que lui (support inclus, conclusion plus faible) mais n'en est **pas** un sous-argument : sa conclusion n'est pas une sous-conjonction de $q ∧ r$.",
        },
        {
          b: "h",
          t: "Arguments contrariés et undercuts",
        },
        {
          b: "p",
          t: "Parmi les attaques connues (rebuttal, defeater, undercut chez Besnard et Hunter, 2008 ; challenge chez Besnard, Grégoire et Raddaoui, 2013), la thèse ne développe dans CL que l'**undercut**, qui nie une prémisse.",
        },
        {
          b: "def",
          titre: "argument contrarié (définition 76), undercut (définition 77)",
          t: [
            "⟨$Γ$, $φ$⟩ est **contrarié** quand une partie **cohérente** $Λ$ de $Δ$ prouve $¬ξ$ pour un $ξ ∈ Γ$. Un **undercut** de ⟨$Γ$, $φ$⟩ est un argument ⟨$Λ$, *¬(ξ₁ ∧ … ∧ ξₙ)*⟩ dont les $ξᵢ$ forment un sous-multi-ensemble de $Γ$.",
          ],
        },
        {
          b: "ex",
          titre: "un argument contrarié et ses undercuts",
          t: [
            "$Δ$ = ${p, p, p → q, ¬p ∨ ¬q ∨ r, ¬q}$. L'argument ⟨${¬p ∨ ¬q ∨ r, p → q, p, p}$, $r$⟩ est contrarié : ${p → q, ¬q} ⊢ ¬p$. Ses undercuts comprennent ⟨${p → q, ¬q}$, $¬p$⟩ et ⟨${p → q, ¬q}$, $¬(p ∧ p)$⟩ (vérifiés). L'undercut ⟨${p → q, ¬q}$, $¬p$⟩ est lui-même attaqué par ⟨${¬q, p}$, $¬(p → q)$⟩.",
            "Dans cet exemple, la thèse cite ⟨${¬p}$, $¬p$⟩ comme undercut : ce n'est pas un argument de $Δ$, puisque $¬p ∉ Δ$.",
          ],
        },
        {
          b: "thm",
          nom: "existence d'un undercut (proposition 45), undercut d'un sous-argument (proposition 46)",
          t: "Un argument contrarié a au moins un undercut. Un undercut d'un sous-argument est un undercut de l'argument entier.",
          preuve: [
            "Soit $Λ$ cohérent avec $Λ ⊢ ¬ξ$, $ξ ∈ Γ$. On prend un sous-multi-ensemble minimal $Λ'$ de $Λ$ qui prouve $¬ξ$ : il est cohérent (CL est monotone) et ⟨$Λ'$, $¬ξ$⟩ est un argument, c'est-à-dire un undercut avec n = 1.",
            "Si ⟨$Θ$, *¬(ξ₁ ∧ … ∧ ξₙ)*⟩ est un undercut de ⟨$Λ$, $ψ$⟩, alors les $ξᵢ$ forment un sous-multi-ensemble de $Λ$, donc de $Λ ⊆ Γ$ : c'est un undercut de ⟨$Γ$, $φ$⟩. Exemple : ⟨${¬p ∨ r, ¬r ∨ ¬q, q, q}$, $¬p ∧ q$⟩ a pour sous-arguments ⟨${q}$, $q$⟩ et ⟨${¬p ∨ r, ¬r ∨ ¬q, q}$, $¬p$⟩ (vérifiés) ; tout undercut du premier en est un du tout. Si la base contient $¬q$, par exemple, ⟨${¬q}$, $¬q$⟩ attaque le sous-argument ⟨${q}$, $q$⟩, donc aussi l'argument entier, dont le support contient $q$.",
          ],
        },
        {
          b: "def",
          titre: "undercut conservatif maximal, pertinent (définitions 78 et 79)",
          t: "Comme dans MP : un undercut est **conservatif maximal** quand aucun autre n'a un support inclus et une conclusion plus faible ; on les range dans une énumération canonique, et un undercut conservatif maximal est **pertinent** quand aucun de rang inférieur ne lui est quasi-identique. La conclusion d'un undercut conservatif maximal est *¬(⋀Γ)*, négation de la conjonction de **tout** le support (proposition 47), donc sa conclusion n'est jamais une conjonction et il n'a aucun sous-argument (proposition 48). Les conclusions $¬(ξ₂ ∧ ξ₁)$, $¬(ξ₁ ∧ ξ₂)$, … sont quasi-identiques (rotation de la conjonction).",
        },
        {
          b: "ex",
          titre: "undercuts conservatifs maximaux",
          t: "Soit $Δ$ = ${p, ¬p ∨ q, ¬q ∨ r, ¬r ∨ ¬p, r}$ et *A* = ⟨${¬p ∨ q, p}$, $q$⟩. Les undercuts conservatifs maximaux de *A* ont pour supports ${r, ¬r ∨ ¬p}$ et ${p, ¬q ∨ r, ¬r ∨ ¬p}$ (vérifiés) ; les autres undercuts de *A* ont une conclusion non maximale (moins faible). Chacun de ces deux supports donne un seul undercut **pertinent** : les conclusions $¬(p ∧ (¬p ∨ q))$ et $¬((¬p ∨ q) ∧ p)$ sont quasi-identiques, et l'énumération canonique n'en garde qu'une.",
        },
        {
          b: "thm",
          nom: "undercut pertinent d'un sous-argument (proposition 49), version corrigée",
          t: "La thèse affirme : si ⟨$Θ$, $ζ$⟩ est un undercut pertinent d'un sous-argument ⟨$Λ$, $ψ$⟩ de ⟨$Γ$, $φ$⟩, alors ⟨$Θ$, *¬(⋀Γ)*⟩ est un undercut pertinent de ⟨$Γ$, $φ$⟩. C'est faux (le support peut changer). **Version corrigée** : il existe un undercut pertinent de ⟨$Γ$, $φ$⟩ dont le support $Θ' ⊆ Θ$ et dont la conclusion est *¬(⋀Γ)*.",
          preuve: [
            "L'undercut de départ nie un $ξ ∈ Λ ⊆ Γ$, donc c'est un undercut de ⟨$Γ$, $φ$⟩ (proposition 46). Les $ξᵢ$ sont des conjoints de ⋀Γ : un tableau fermé de *Θ ⊎ {ξ₁ ∧ … ∧ ξₙ}* reste fermé quand on y ajoute les autres conjoints de ⋀Γ, qui ne servent à aucune fermeture (monotonie). Donc *Θ ⊢ ¬(⋀Γ)*. On en prend un sous-multi-ensemble minimal $Θ'$ de $Θ$ qui prouve *¬(⋀Γ)* : il est cohérent, et ⟨$Θ'$, *¬(⋀Γ)*⟩ est un undercut de ⟨$Γ$, $φ$⟩. Son représentant conservatif maximal et pertinent a un support inclus dans $Θ'$.",
          ],
        },
        {
          b: "h",
          t: "Arguments totalement contrariés",
        },
        {
          b: "def",
          titre: "totalement contrarié (définition 80), propositions 50 et 51",
          t: "⟨$Γ$, $φ$⟩ est **totalement contrarié** quand **chaque** $ξ ∈ Γ$ est nié par une partie cohérente de $Δ$. Alors chacun de ses sous-arguments l'est aussi (leurs supports sont inclus). La réciproque de la proposition 50 n'a pas de sens : un argument sans sous-argument vérifie « tous ses sous-arguments sont totalement contrariés » sans l'être (⟨${s, s → (p ∧ q)}$, $p ∧ q$⟩, dont seul $s$ serait attaqué).",
        },
        {
          b: "ex",
          titre: "compter les undercuts pertinents",
          t: [
            "$Δ$ = ${p, ¬p ∨ q, ¬p ∨ r, p, ¬q, ¬r ∨ ¬p}$ et l'argument ⟨${¬p ∨ q, ¬p ∨ r, p, p}$, $q ∧ r$⟩ : il est totalement contrarié, car chacun de ses éléments est nié par une partie cohérente de $Δ$ : ${p, ¬q} ⊢ p ∧ ¬q$, qui nie $¬p ∨ q$ ; ${p, p, ¬r ∨ ¬p} ⊢ p ∧ ¬r$, qui nie $¬p ∨ r$ ; ${p, ¬p ∨ r, ¬r ∨ ¬p} ⊢ ¬p$, et ce dernier multi-ensemble est cohérent dans CL, puisqu'il n'a qu'un exemplaire de $p$. Il a **deux** undercuts pertinents, de supports ${¬q}$ et ${¬r ∨ ¬p}$ (vérifiés).",
            "La proposition 51 de la thèse (au moins $m$ undercuts pertinents, $m$ = taille du plus grand sous-ensemble de $Γ$ de formules distinctes) est fausse : avec $Δ$ = ${p, q, ¬(p ∧ q)}$, ⟨${p, q}$, $p ∧ q$⟩ est totalement contrarié mais n'a qu'**un** undercut pertinent (support ${¬(p ∧ q)}$), alors que m = 2.",
          ],
        },
        {
          b: "h",
          t: "Arbres et sous-arbres",
        },
        {
          b: "def",
          titre: "arbre argumentatif dans CL (définitions 81 et 82), sous-arbre (définition 83)",
          t: [
            "Un **arbre argumentatif** de CL pour $φ$ a pour racine un argument de conclusion $φ$ ; chaque nœud apporte une formule de son support absente des supports de ses ancêtres ; les fils d'un nœud sont des **undercuts pertinents** de ce nœud. L'arbre est **complet** quand les fils sont tous les undercuts pertinents qui respectent cette condition.",
            "La conclusion d'un undercut pertinent est forcément *¬(⋀Γ)* : dans les figures de la thèse, on la remplace par un point d'interrogation *?* et l'on ne note que le support. Un **sous-arbre** d'un arbre *T* est un arbre argumentatif pour un sous-argument de la racine de *T*.",
          ],
        },
        {
          b: "ex",
          titre: "un petit arbre complet",
          t: "$Δ$ = ${p, p, q, ¬p ∨ ¬q, r, ¬r ∨ ¬q}$ et la racine ⟨${¬p ∨ ¬q, p, p}$, $¬q ∧ p$⟩. L'arbre complet (calculé) est une chaîne : la racine a un unique fils, de support ${q}$ ; celui-ci a un unique fils, de support ${r, ¬r ∨ ¬q}$ (qui nie $q$). Trois nœuds.",
        },
        {
          b: "ex",
          titre: "arbre et sous-arbres de la même base",
          t: [
            "$Δ$ = ${p ∨ r, ¬p ∨ q, ¬q, ¬q, q, ¬r}$, racine ⟨${¬p ∨ q, ¬q, ¬q}$, $¬p ∧ ¬q$⟩. Fils : ${q}$ et ${p ∨ r, ¬r}$. Le sous-arbre de racine ⟨${¬p ∨ q, ¬q}$, $¬p$⟩ a les mêmes fils. Le sous-arbre de racine ⟨${¬q}$, $¬q$⟩ a pour fils ${q}$ et ${p ∨ r, ¬p ∨ q, ¬r}$.",
            "Ce dernier fils **n'est pas un nœud** de l'arbre principal, où le nœud correspondant a pour support ${p ∨ r, ¬r}$.",
          ],
        },
        {
          b: "thm",
          nom: "sous-arbres (proposition 52), version corrigée",
          t: "La thèse dit que tout nœud d'un sous-arbre (hors racine) donne un nœud de même support dans l'arbre principal. L'exemple précédent la réfute. **Version corrigée** : tout nœud de support $Θ$ d'un sous-arbre correspond à un nœud de l'arbre principal de support $Θ' ⊆ Θ$, **à inclusion de support près** (et sous la condition 2 de la définition d'un arbre).",
          preuve: [
            "Application répétée de la proposition 49 corrigée, d'un niveau à l'autre. Seul le premier niveau est ainsi établi ; pour les niveaux suivants, la condition de nouveauté des supports de la définition d'un arbre reste à vérifier au cas par cas, comme sur l'exemple, où $Θ'$ = ${p ∨ r, ¬r} ⊆ {p ∨ r, ¬p ∨ q, ¬r}$.",
          ],
        },
        {
          b: "ex",
          titre: "attaquer l'attaque, et compter les exemplaires",
          t: [
            "Soit $Δ$ = ${p, p, ¬p ∨ q, ¬p, ¬q, s, ¬s ∨ ¬q, ¬s, ¬q ∨ ¬p}$ et la racine ⟨${p, p, ¬p ∨ q}$, $q ∧ p$⟩ : un exemplaire de $p$ sert, avec $¬p ∨ q$, à produire $q$ ; l'autre reste pour le conjoint $p$. L'arbre complet (calculé) a **quatre** fils : ⟨${¬p}$, ?⟩ et ⟨${¬q}$, ?⟩, des dettes directes ; ⟨${s, ¬s ∨ ¬q}$, ?⟩, qui produit $¬q$ ; et ⟨${¬q ∨ ¬p}$, ?⟩. Seul le troisième a un fils, ⟨${¬s}$, ?⟩, qui nie son élément $s$. Six nœuds en tout.",
            "Lecture : le troisième fils attaque la racine, mais l'un de ses éléments est attaqué à son tour. On **attaque l'attaque** en visant son support, comme la thèse le propose en perspective. Marquage : les quatre feuilles sont U, le troisième fils est D, et la racine, qui garde des fils U, est D.",
            "Le quatrième fils montre la consommation à l'œuvre. Contre la racine, $¬q ∨ ¬p$ suffit : sa branche $¬q$ se ferme avec le $q$ produit, sa branche $¬p$ avec le second $p$. Contre le sous-argument minimal ⟨${p, ¬p ∨ q}$, $q$⟩, qui n'a qu'un $p$, il ne suffit plus : il lui faut le second exemplaire de $p$ de la base. Le sous-arbre de ce sous-argument a donc quatre fils, ⟨${¬p}$, ?⟩, ⟨${¬q}$, ?⟩, ⟨${s, ¬s ∨ ¬q}$, ?⟩ (avec son fils ⟨${¬s}$, ?⟩) et ⟨${p, ¬q ∨ ¬p}$, ?⟩ : ce dernier support **contient** celui du nœud correspondant de l'arbre principal, comme le dit la version corrigée de la proposition 52.",
            "Les arbres des figures 6.6 et 6.7 de la thèse donnent des fils dont le support n'est pas minimal : dans la figure 6.6, le support {a, b}, alors que {b} suffit déjà à nier le support de la racine. Ce ne sont donc pas des undercuts pertinents, et l'exemple ci-dessus est reconstruit et vérifié.",
          ],
        },
      ],
    },
    {
      id: "bilan",
      titre: "Bilan : ce que le chapitre apporte, ce qu'il laisse ouvert",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "La contribution", t: "Toutes les approches logiques de l'argumentation fondent le conflit sur l'**incohérence**. Ici, on y ajoute un autre conflit (la contrariété), sans perdre le raisonnement complet. Le cadre conditionnel contient celui de Besnard et Hunter (les undercuts restent des defeaters) et ajoute une classe d'attaques, le **challenge**. L'extension à K est esquissée par des exemples. La thèse soutient aussi que les undercuts canoniques de Besnard et Hunter se retrouvent parmi les defeaters pertinents : ils restent des defeaters, mais être pertinent demande davantage (un support minimal pour contrarier, une conclusion qu'on ne peut plus affaiblir), et la thèse ne le démontre pas." },
            { titre: "Les perspectives de la thèse", t: "Des conflits propres au conditionnel : « si $φ$ alors $¬ψ$ » et « si $φ$ alors $ψ$ » sont conjointement satisfaisables dans MP, mais on peut vouloir les compter comme en conflit ; comparer et rationaliser les arbres ; prendre en compte les locuteurs et l'auditoire ; des outils algorithmiques ; délimiter les paradigmes de raisonnement exprimables. Et aller au-delà de MP et de K : vers les systèmes conditionnels plus forts notés C4, C4.3 et C5 (voir « Les systèmes conditionnels » de la logique « Logique conditionnelle ») et vers les systèmes modaux S4, S4.3 et S5 (voir « T, B, S4, S5 et les autres » de la logique « Logique modale »), dont les axiomes feraient naître des formes de conflit propres." },
            { titre: "Pour CL", t: "CL est une logique pour raisonner avec des ressources limitées, avec une méthode de déduction dédiée, très proche de la logique propositionnelle. Deux pistes restent ouvertes : **générer** automatiquement les arguments et les arbres ; **choisir** des arguments préférés à partir des arbres. La thèse revendique le premier système d'argumentation logique sur une logique de ressources (seul travail antérieur cité : Rotstein et al., 2011, qui contraint par les ressources le choix des arguments acceptables à la Dung). CL n'a pas de sémantique et la thèse ne démontre pas la correction et la complétude de ses tableaux." },
            { titre: "Ce qui reste ouvert", t: "La proposition 52 au-delà du premier niveau ; la clause complète du challenge ; l'extension modale, seulement illustrée ; les exemples de contrariété, qui portent sur des conditionnels plats à antécédents propositionnels." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Contradiction, contrariété, partage d'une ressource : trois façons de s'opposer. Seule la première est classique.",
            "Le cadre est **modulaire** : pour une logique donnée, on fixe ce que contrarier veut dire et l'on garde arguments, attaques et arbres.",
            "Pour évaluer qui gagne, il faut passer des arbres aux cadres de Dung (« Les cadres abstraits de Dung »), ou aux extensions de ce cadre (« Au-delà de Dung : soutien, valeurs, poids ») : la thèse ne le fait pas.",
          ],
        },
      ],
    },
  ],
  exercices: parNiveau([
    vf("c01", 1, ["sans-contradiction"], "Dans le dialogue de Paul, la seconde assertion « s'il y a un match et si Paul a assez d'argent, il ira au stade » est une conséquence classique de la première « s'il y a un match, il ira au stade ».", true, "En logique classique, $p → r$ entraîne $(p ∧ q) → r$ : l'implication matérielle se renforce. Les deux assertions sont donc compatibles, et pourtant la seconde est ressentie comme une objection : c'est un conflit sans contradiction."),
    qcm("c02", 1, ["sans-contradiction"], "Pourquoi une logique extensionnelle ne peut-elle pas exprimer un conflit sans incohérence ?", [
      o("Parce que la valeur d'une phrase y est calculée à partir de celle de ses parties : deux phrases ne sont en conflit que si leur conjonction est incohérente.", "C'est l'argument de la thèse : seule une logique intensionnelle (conditionnelle, modale) peut distinguer s'opposer et se contredire.", true),
      o("Parce qu'elle n'a pas de négation.", "La logique propositionnelle a une négation ; le défaut est ailleurs."),
      o("Parce qu'elle est incohérente.", "Une logique n'est pas incohérente : ce sont des ensembles de formules qui le sont."),
    ]),
    vf("c03", 1, ["mp"], "Dans MP, de $p □→ r$ on peut tirer $(p ∧ q) □→ r$.", false, "Le renforcement de l'antécédent n'est pas valide dans les logiques conditionnelles : sous $p$ on peut avoir $r$, sans que ce soit vrai sous $p ∧ q$. C'est tout le sens de la contrariété."),
    qcm("c04", 1, ["contrariete"], "Quelles formules contrarient $p □→ r$ ? (plusieurs réponses)", [
      o("$(p ∧ q) □→ r$", "Antécédent strictement plus fort, même conséquent : cas II.", true),
      o("$p ∧ ¬r$", "Elle est incompatible avec $p □→ r$ (qui donne $p → r$ par le centrage) : cas I.", true),
      o("$(p ∨ q) □→ r$", "Antécédent plus faible : ce n'est pas elle qui contrarie, c'est l'inverse."),
      o("$p □→ ¬r$", "Les deux conditionnels sont compatibles dans MP (cas où $p$ est faux) et aucun cas de la définition ne s'applique."),
    ], true),
    vf("c05", 1, ["proprietes"], "Si $(p ∧ q) □→ r$ contrarie $p □→ r$, alors $p □→ r$ contrarie $(p ∧ q) □→ r$.", false, "La contrariété est asymétrique : c'est la formule à l'antécédent plus fort qui contrarie, non la plus faible."),
    vf("c06", 1, ["modal"], "$¬p$ contrarie $◇p$.", true, "$¬p$ exclut ce que $◇p$ rend possible : cas II de la contrariété modale."),
    vf("c07", 2, ["mp"], "Dans MP, $p □→ q$ entraîne $p → q$.", true, "Par le centrage faible : si $p$ est vraie au monde actuel, ce monde fait partie des mondes sélectionnés pour $p$, donc $q$ y est vraie."),
    vf("c08", 2, ["mp"], "De la prémisse $¬p ↔ ¬q$, on tire $(t □→ ¬p) ↔ (t □→ ¬q)$ par la règle RCEC.", false, "RCEC s'applique à un théorème, pas à une prémisse. La conséquence de MP est locale : on ne peut pas remplacer un équivalent qui n'est vrai qu'au monde actuel."),
    vf("c09", 2, ["contrariete"], "$p ∧ ((p ∧ q) □→ r)$ contrarie $p → (p □→ r)$.", true, "Les deux disjoints se confrontent : par le cas I (contradiction avec $¬p$) et par le cas II.1 (antécédent $p ∧ q$ plus fort que $p$)."),
    vf("c10", 2, ["proprietes"], "$((p ∧ q) □→ r) ∧ (p □→ r)$ est cohérente et pourtant auto-contrariée.", true, "Elle est satisfaite dans un modèle, mais elle contient la règle et son exception : elle se contrarie elle-même par le cas II.2."),
    qcm("c11", 2, ["arg-cond"], "Quelle est la condition (2) de la définition d'un argument conditionnel ?", [
      o("Aucune conséquence du support ne contrarie le support.", "C'est elle qui remplace la cohérence du support de Besnard et Hunter.", true),
      o("Le support est cohérent.", "C'est la condition classique : elle ne suffit plus, puisqu'un support cohérent peut contenir la règle et son exception."),
      o("La conclusion contrarie le support.", "Le contraire : la conclusion ne contrarie pas le support (proposition 23)."),
    ]),
    vf("c12", 2, ["arg-cond"], "⟨${¬p ↔ ¬q}$, $(t □→ ¬p) ↔ (t □→ ¬q)$⟩ est un argument de MP.", false, "Le support ne prouve pas la conclusion (conséquence locale) : la condition (3) échoue."),
    vf("c13", 2, ["conservatif"], "⟨${p}$, $p ∨ q$⟩ est strictement plus conservatif que ⟨${¬p ∨ q, p}$, $q$⟩.", true, "Support strictement plus petit, et $q ⊢ p ∨ q$."),
    vf("c14", 2, ["rebuttal-defeater"], "Tout rebuttal conditionnel est un defeater.", true, "La conclusion de la cible est conséquence de son support : si $ψ$ la contrarie, $ψ$ contrarie le support."),
    vf("c15", 2, ["challenge"], "Un challenge de *A* est un defeater de *A*.", true, "C'est la proposition 28 : un challenge contrarie le support de la cible, ce qui définit un defeater."),
    nb("c16", 2, ["arbre-cond"], "Combien de nœuds l'arbre complet de la section sur les arbres conditionnels (base à six formules, racine d'ensemble ${p, p □→ q, p □→ r}$) compte-t-il ?", 6, "La racine, trois fils (supports ${(p ∧ s) □→ (q ∧ r)}$, ${r ∧ ¬p}$, ${¬r ∧ ¬p}$), et un petit-fils sous chacun des deux derniers : 1 + 3 + 2 = 6."),
    nb("c17", 2, ["arbre-cond"], "Combien de nœuds a l'arbre sur ${p □→ q, p □→ r, (p ∧ s) □→ (q ∧ r)}$ à la racine ⟨${p □→ q, p □→ r}$, $p □→ (q ∧ r)$⟩ ?", 2, "Un seul fils : le conditionnel d'antécédent plus fort. La base est cohérente, et l'arbre a quand même deux nœuds."),
    vf("c18", 2, ["modal"], "$◇p$ contrarie $¬p$.", false, "La contrariété modale est asymétrique : $◇p$ n'exclut rien, elle ne contrarie pas $¬p$."),
    vf("c19", 2, ["cl-argument"], "⟨${p, p → ¬s}$, $p ∧ ¬s$⟩ est un argument de CL.", false, "Le seul exemplaire de $p$ est consommé par $p → ¬s$ : il n'en reste pas pour le $p$ de la conclusion."),
    qcm("c20", 2, ["cl-argument"], "Dans $Δ$ = ${p, p, p → ¬s, ¬p ∨ q, t}$, lesquels sont des arguments de CL ? (plusieurs réponses)", [
      o("⟨${p, ¬p ∨ q}$, $q$⟩", "Les deux prémisses sont consommées, la conclusion est produite.", true),
      o("⟨${p, t}$, $p ∧ t$⟩", "Rien n'est consommé : les deux ressources restent présentes dans la conclusion.", true),
      o("⟨${p, p, p → ¬s}$, $p ∧ ¬s$⟩", "Un exemplaire de $p$ sert à produire $¬s$, l'autre reste.", true),
      o("⟨${p, p → ¬s}$, $p ∧ ¬s$⟩", "Il manque un exemplaire de $p$."),
    ], true),
    nb("c21", 2, ["cl-sous"], "Combien d'exemplaires de sous-arguments a ⟨${p, p, p → q}$, $p ∧ q$⟩ ?", 2, "⟨${p}$, $p$⟩ et ⟨${p, p → q}$, $q$⟩."),
    vf("c22", 3, ["proprietes"], "La contrariété est monotone : si $φ$ contrarie $Γ$, alors $φ$ contrarie $Γ ∪ Σ$ pour tout ensemble $Σ$.", true, "Toute conséquence de $Γ$ est conséquence de $Γ ∪ Σ$."),
    vf("c23", 3, ["conservatif"], "⟨${p}$, $p ∨ q$⟩ est strictement plus conservatif que ⟨${p}$, $¬p → q$⟩.", false, "Même support, conclusions équivalentes : chacun est plus conservatif que l'autre, aucun ne l'est strictement."),
    vf("c24", 3, ["conservatif"], "⟨${p □→ q, p □→ r}$, $(p □→ q) ∧ (p □→ r)$⟩ et ⟨${p □→ q, p □→ r}$, $p □→ (q ∧ r)$⟩ sont quasi-identiques.", true, "Même support, et conclusions équivalentes dans MP (CC dans un sens, CM dans l'autre)."),
    vf("c25", 3, ["rebuttal-defeater"], "Un rebuttal conditionnel est toujours symétrique comme un rebuttal classique.", false, "Avec la contrariété, un argument peut en réfuter un autre sans être réfuté en retour."),
    qcm("c26", 3, ["rebuttal-defeater"], "Pour l'argument *A* = ⟨${(p ∨ s) □→ (q ∧ r), q}$, $q ∧ ((p ∨ s) □→ (q ∧ r))$⟩, lesquels sont des defeaters ? (plusieurs réponses)", [
      o("⟨${¬q}$, $¬q$⟩", "Il contredit $q$, élément du support.", true),
      o("⟨${(p ∧ t) □→ (q ∧ r)}$, $(p ∧ t) □→ (q ∧ r)$⟩", "Antécédent plus fort, mêmes conséquents.", true),
      o("⟨${(p ∧ ¬t) □→ r}$, $(p ∧ ¬t) □→ r$⟩", "Il contrarie la conséquence $(p ∨ s) □→ r$ de *A*.", true),
      o("⟨${q}$, $q$⟩", "Il ne contrarie rien : $q$ est dans le support de *A*."),
    ], true),
    vf("c27", 3, ["challenge"], "Si ⟨$Γ$, $φ$⟩ est un challenge de ⟨$Λ$, $ψ$⟩, alors $Γ ∪ Λ$ est incohérent.", false, "C'est le contraire : $Γ ∪ Λ$ est cohérent (proposition 29). Un challenge attaque sans incohérence."),
    vf("c28", 3, ["challenge"], "Si ⟨$Γ$, $φ$⟩ est un challenge de ⟨$Λ$, $ψ$⟩, alors ⟨$Λ$, $ψ$⟩ n'est pas un challenge de ⟨$Γ$, $φ$⟩.", true, "Sinon chacun serait un defeater de l'autre, ce que la proposition 28 interdit."),
    vf("c29", 3, ["pertinent"], "Un argument peut être un defeater pertinent de lui-même.", false, "Sa conclusion est conséquence de son support, et aucune conséquence du support ne le contrarie (condition 2)."),
    vf("c30", 3, ["pertinent"], "Deux defeaters pertinents distincts d'un même argument ont des supports distincts.", true, "Deux maximaux de même support sont quasi-identiques, donc le second est écarté."),
    vf("c31", 3, ["arbre-cond"], "En logique classique (Besnard et Hunter), sur une base cohérente, tous les arbres argumentatifs ont un seul nœud.", true, "Il n'y a pas d'incohérence à exploiter. Avec la contrariété, une base cohérente peut avoir des arbres à plusieurs nœuds."),
    vf("c32", 3, ["modal"], "$s ∧ ¬r$ contrarie $◇r$.", true, "Cas II avec $χ$ = $r$ : $¬r$ exclut ce que $◇r$ rend possible."),
    qcm("c33", 3, ["cl-undercut"], "Pour l'argument ⟨${¬p ∨ ¬q ∨ r, p → q, p, p}$, $r$⟩ de $Δ$ = ${p, p, p → q, ¬p ∨ ¬q ∨ r, ¬q}$, lesquels sont des undercuts ? (plusieurs réponses)", [
      o("⟨${p → q, ¬q}$, $¬p$⟩", "Le support prouve $¬p$, et $p$ est un élément du support attaqué.", true),
      o("⟨${p → q, ¬q}$, $¬(p ∧ p)$⟩", "Les deux exemplaires de $p$ du support sont niés.", true),
      o("⟨${¬q}$, $¬q$⟩", "Il nie $q$, qui n'est pas dans le support attaqué."),
      o("⟨${¬p}$, $¬p$⟩", "$¬p$ n'appartient pas à $Δ$ : ce n'est pas un argument."),
    ], true),
    nb("c34", 3, ["cl-sous"], "Combien de sous-arguments a ⟨${p, ¬p ∨ q, p, r}$, $p ∧ q ∧ r$⟩ ?", 6, "Les six sont ⟨${p}$, $p$⟩, ⟨${r}$, $r$⟩, ⟨${p, ¬p ∨ q}$, $q$⟩, ⟨${p, r}$, $p ∧ r$⟩, ⟨${p, ¬p ∨ q, p}$, $p ∧ q$⟩ et ⟨${p, ¬p ∨ q, r}$, $q ∧ r$⟩."),
    nb("c35", 3, ["cl-sous"], "Combien de sous-arguments minimaux a ⟨${p ∨ q, ¬s, r ∨ s, ¬q, ¬q}$, $p ∧ ¬q ∧ r$⟩ ?", 3, "Un par conjoint : ⟨${¬q}$, $¬q$⟩, ⟨${r ∨ s, ¬s}$, $r$⟩ et ⟨${p ∨ q, ¬q}$, $p$⟩."),
    vf("c36", 3, ["cl-conservatif"], "Tout sous-argument d'un argument de CL est plus conservatif que cet argument.", true, "Son support est inclus, et sa conclusion se déduit de la conclusion complète (CL garde l'affaiblissement)."),
    vf("c37", 3, ["cl-argument"], "Avec un seul exemplaire de $p$, ⟨${p, p → q, p → r}$, $q ∧ r$⟩ est un argument de CL.", false, "Chaque implication consomme $p$ : il faudrait deux exemplaires. C'est l'exemple de l'euro dépensé deux fois."),
    vf("c38", 3, ["cl-total"], "Dans $Δ$ = ${p, q, ¬(p ∧ q)}$, l'argument ⟨${p, q}$, $p ∧ q$⟩ a au moins deux undercuts pertinents.", false, "Il est totalement contrarié mais n'a qu'un undercut pertinent (support ${¬(p ∧ q)}$) : la proposition 51 de la thèse est fausse."),
    vf("c47", 3, ["cl-undercut"], "La conclusion d'un undercut conservatif maximal de CL est la négation de la conjonction de **tout** le support attaqué.", true, "C'est la proposition 47 : les undercuts à conclusion plus forte (qui ne nient qu'une partie du support) sont strictement moins conservatifs."),
    nb("c39", 3, ["cl-arbre"], "Combien de nœuds a l'arbre complet de racine ⟨${¬p ∨ ¬q, p, p}$, $¬q ∧ p$⟩ sur $Δ$ = ${p, p, q, ¬p ∨ ¬q, r, ¬r ∨ ¬q}$ ?", 3, "La racine, un fils de support ${q}$, puis un fils de support ${r, ¬r ∨ ¬q}$ : une chaîne de trois nœuds."),
    vf("c40", 4, ["pertinent"], "Dans l'exemple fil rouge, ⟨${¬q}$, $¬q$⟩ est un defeater conservatif maximal de *A*.", false, "On peut affaiblir la conclusion en *¬q ∨ ¬(q ∧ C)*, qui contrarie encore *A* : le defeater est donc strictement dominé."),
    nb("c41", 4, ["modal"], "Combien de nœuds a l'arbre complet de la section modale (base ${◇p, □(¬p ∨ ¬q), ¬p ∧ s, ◇(p ∧ q)}$) ?", 4, "Racine ; fils de support ${¬p ∧ s}$ ; fils de support ${◇(p ∧ q)}$ ; sous ce dernier, un nœud de support ${¬p ∧ s}$."),
    vf("c42", 4, ["cl-sous"], "Tout argument de CL à conclusion conjonctive a au moins un sous-argument.", false, "⟨${s, s → (p ∧ q)}$, $p ∧ q$⟩ est un argument et n'en a aucun : les propositions 38, 39 et 41 de la thèse sont fausses."),
    vf("c43", 4, ["cl-conservatif"], "Tout argument plus conservatif qu'un autre en est un sous-argument.", false, "⟨${p, ¬p ∨ q}$, $q ∨ ¬s$⟩ est plus conservatif que l'argument de conclusion $q ∧ r$ de l'exemple, sans en être un sous-argument."),
    nb("c44", 4, ["cl-total"], "Combien d'undercuts pertinents a l'argument ⟨${¬p ∨ q, ¬p ∨ r, p, p}$, $q ∧ r$⟩ sur $Δ$ = ${p, ¬p ∨ q, ¬p ∨ r, p, ¬q, ¬r ∨ ¬p}$ ?", 2, "Un undercut pertinent de support ${¬q}$ et un de support ${¬r ∨ ¬p}$."),
    vf("c45", 4, ["cl-arbre"], "Tout nœud d'un sous-arbre argumentatif est un nœud de l'arbre principal, avec le même support.", false, "L'exemple ${p ∨ r, ¬p ∨ q, ¬r}$ contre ${p ∨ r, ¬r}$ montre qu'il faut dire : « à inclusion de support près »."),
    qcm("c46", 5, ["cl-sous", "cl-total", "cl-arbre"], "Lesquelles de ces propositions de la thèse sont fausses telles qu'énoncées ? (plusieurs réponses)", [
      o("Proposition 39 : un argument à plusieurs conjoints a au moins autant de sous-arguments que le plus grand sous-ensemble de conjoints.", "Faux : ⟨${s, s → (p ∧ q)}$, $p ∧ q$⟩ n'en a aucun.", true),
      o("Proposition 51 : un argument totalement contrarié a au moins $m$ undercuts pertinents.", "Faux : un seul undercut pertinent avec $Δ$ = ${p, q, ¬(p ∧ q)}$.", true),
      o("Proposition 52 : tout nœud d'un sous-arbre est un nœud de l'arbre principal.", "Faux : seul le support inclus est conservé.", true),
      o("Proposition 45 : un argument contrarié a au moins un undercut.", "Vrai : on prend un sous-multi-ensemble minimal de la partie cohérente qui prouve la négation."),
    ], true),
    qcm("c50", 2, ["arbre-cond", "sans-contradiction"], "A1 : « s'il y a un match, Paul ira au stade » ($p □→ r$). A2 : « il n'ira que s'il a de l'argent, et il est à découvert » ($((p ∧ q) □→ r) ∧ s$). A3 : « il n'est pas à découvert » ($¬s$). Que vaut la racine A1 au marquage U / D ?", [
      o("U : son seul fils, A2, est battu par A3, qui reste sans réponse.", "A3 est une feuille (U), A2 a un fils U (D), et A1 n'a plus de fils U : $p □→ r$ est justifiée.", true),
      o("D : A2 l'a contrariée.", "A2 l'attaque, mais A2 est lui-même battu : une attaque battue ne compte plus."),
      o("Ni U ni D : un conflit sans contradiction ne se juge pas.", "Le marquage U / D s'applique à tout arbre, que les attaques soient des contradictions ou des contrariétés."),
    ]),
    vf("c54", 2, ["modal"], "Dans la contrariété modale, il suffit que l'une des deux formules exclue $χ$ pendant que les deux ensemble rendent $χ$ possible.", false, "Cette lecture rendrait la relation symétrique, et $◇p$ contrarierait $¬p$. La définition exige que l'attaquant exclue $χ$ (II.1), ou que la cible exclue $χ$ et le dise possible à la fois (II.2, auto-contrariété)."),
    vf("c58", 2, ["conservatif"], "⟨${p ∧ q}$, $p ∧ q$⟩ et ⟨${p ∧ q}$, $(¬p → p) ∧ q$⟩ sont quasi-identiques.", true, "Même support, et des conclusions équivalentes : $¬p → p$ équivaut à $p$. La quasi-identité couvre les équivalences de MP comme celles de la logique propositionnelle."),
    nb("c48", 3, ["pertinent"], "Combien l'argument *A* du fil rouge a-t-il de defeaters pertinents, comptés par leur support ?", 5, "Un par support minimal : ${¬q}$, ${p □→ q}$, ${p □→ r}$, ${(p ∧ t) □→ (q ∧ r)}$ et ${(p ∧ ¬t) □→ r}$. *D₃*, de support ${p □→ q, p □→ r}$, est dominé, et les variantes quasi-identiques ne comptent pas."),
    nb("c56", 3, ["cl-sous"], "Combien de sous-arguments minimaux a l'argument ⟨${p, p ∧ q}$, $p ∧ q ∧ p$⟩ de CL ?", 3, "⟨${p}$, $p$⟩, ⟨${p ∧ q}$, $p$⟩ et ⟨${p ∧ q}$, $q$⟩. Le quatrième sous-argument, ⟨${p ∧ q}$, $p ∧ q$⟩, n'est pas minimal : sa conclusion est une conjonction."),
    qcm("c57", 3, ["cl-total"], "Dans $Δ$ = ${p, ¬p ∨ q, ¬p ∨ r, p, ¬q, ¬r ∨ ¬p}$, quelle partie cohérente de $Δ$ prouve $¬p$, la négation de l'élément $p$ du support de ⟨${¬p ∨ q, ¬p ∨ r, p, p}$, $q ∧ r$⟩ ?", [
      o("${p, ¬p ∨ r, ¬r ∨ ¬p}$", "Avec un seul $p$, elle est cohérente dans CL ; ajoutons $p$ pour la réfutation : un $p$ ferme la branche $¬p$ de $¬p ∨ r$, $r$ ferme la branche $¬r$ de $¬r ∨ ¬p$, l'autre $p$ ferme sa branche $¬p$.", true),
      o("${p, ¬q}$", "Elle prouve $p ∧ ¬q$, qui nie l'élément $¬p ∨ q$, non l'élément $p$."),
      o("${¬q}$", "Seule, elle ne dit rien de $p$."),
    ]),
    vf("c51", 4, ["contrariete"], "$(p ∧ ¬t) □→ r$ contrarie $p □→ q$.", true, "On dérive $(p ∧ ¬t) □→ (q ∨ r)$ et $p □→ (q ∨ r)$ en affaiblissant les conséquents : même conséquent, antécédent strictement plus fort d'un côté, et $q ∨ r$ ne suit pas de $p ∧ ¬t$. Le cas II porte sur les conditionnels dérivables, non sur ceux qui sont écrits."),
    nb("c49", 4, ["arbre-cond"], "Combien de nœuds a l'arbre complet de l'argument *A* du fil rouge ?", 10, "La racine, ses cinq fils, et deux fils sous ${p □→ q}$ comme sous ${p □→ r}$ : les deux conditionnels plus précis. 1 + 5 + 4 = 10."),
    qcm("c55", 4, ["modal"], "La formule $¬p ∧ ◇p$ est cohérente dans K. Pourquoi la formule $q$, qui n'en dit rien, la contrarie-t-elle ?", [
      o("La cible exclut $p$ et le dit possible à la fois : elle est auto-contrariée (cas II.2), et toute formule la contrarie.", "Comme une formule incohérente, une formule auto-contrariée est contrariée par n'importe quelle formule.", true),
      o("Parce que $q$ contredit $¬p$.", "$q$ et $¬p$ sont compatibles : le cas I ne s'applique pas."),
      o("Parce que $q$ exclut $p$.", "$q$ n'entraîne pas $¬p$ : le cas II.1 ne s'applique pas."),
      o("Elle ne la contrarie pas.", "Le cas II.2 s'applique, puisque la cible prouve $¬p ∧ ◇p$."),
    ]),
    nb("c52", 4, ["cl-arbre"], "Dans $Δ$ = ${p, p, ¬p ∨ q, ¬p, ¬q, s, ¬s ∨ ¬q, ¬s, ¬q ∨ ¬p}$, combien de fils a la racine ⟨${p, p, ¬p ∨ q}$, $q ∧ p$⟩ dans son arbre complet ?", 4, "Les supports ${¬p}$, ${¬q}$, ${s, ¬s ∨ ¬q}$ et ${¬q ∨ ¬p}$. Seul le troisième a un fils, de support ${¬s}$."),
    vf("c53", 5, ["cl-undercut", "cl-sous"], "Dans cette base, ${¬q ∨ ¬p}$ est le support d'un undercut du sous-argument ⟨${p, ¬p ∨ q}$, $q$⟩.", false, "Contre ce sous-argument, qui n'a qu'un exemplaire de $p$, la branche $¬p$ de $¬q ∨ ¬p$ ne trouve plus de $p$ libre : il faut ajouter le second $p$ de la base, d'où le support ${p, ¬q ∨ ¬p}$ dans le sous-arbre. Contre la racine, qui a deux $p$, ${¬q ∨ ¬p}$ suffisait."),
  ]),
};
