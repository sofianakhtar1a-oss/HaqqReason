import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
type Cadre = { arguments: string[]; attaques: [string, string][] };
type Sem = "complete" | "base" | "preferee" | "stable" | "semi-stable";
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });
const cad = (args: string, att: string): Cadre => ({ arguments: args.split(""), attaques: att.split(" ").filter(Boolean).map((x) => [x[0], x[1]] as [string, string]) });
const val = (id: string, niveau: Niv, notions: string[], premisses: string[], conclusion: string, explication?: string): Exercice => ({ id, niveau, notions, type: "validite", premisses, conclusion, ...(explication ? { explication } : {}) });
const sta = (id: string, niveau: Niv, notions: string[], formule: string, explication?: string): Exercice => ({ id, niveau, notions, type: "statut", formule, ...(explication ? { explication } : {}) });
const dg = (id: string, niveau: Niv, notions: string[], cadre: Cadre, semantique: Sem): Exercice => ({ id, niveau, notions, type: "dung", cadre, semantique });
const acc = (id: string, niveau: Niv, notions: string[], cadre: Cadre, argument: string, semantique: Sem, mode: "credule" | "sceptique"): Exercice => ({ id, niveau, notions, type: "acceptation", cadre, argument, semantique, mode });

const base = cad("abcd", "ab ac ad ba ca cd da dc");

export const deductive: Chapitre = {
  id: "deductive",
  titre: "L'argumentation déductive",
  resume: "Arguments à base logique de Besnard et Hunter (support minimal et cohérent, conclusion, conservativité), réfutations, defeaters et sapements, undercuts conservatifs maximaux et canoniques, arbres argumentatifs, catégoriseurs et accumulateurs ; sous-ensembles maximaux cohérents ; ASPIC+ ; préférences ; les travaux de Raddaoui.",
  notions: [
    { id: "incoherence", nom: "Base incohérente : explosion et non-monotonie" },
    { id: "defaisabilite", nom: "Deux voies pour expliquer la défaisabilité" },
    { id: "argument-bh", nom: "Argument de Besnard et Hunter : support, conclusion" },
    { id: "conditions", nom: "Cohérence et minimalité du support" },
    { id: "premisses-implicites", nom: "Condition de déduction et prémisses implicites" },
    { id: "variantes", nom: "Fabriquer un argument à partir d'un autre : conclusion, forme du support" },
    { id: "mus-arg", nom: "Argument et sous-ensemble minimal incohérent" },
    { id: "conservatif", nom: "Arguments plus conservatifs, équivalents" },
    { id: "rebuttal", nom: "Rebuttal et defeater" },
    { id: "pollock-ac", nom: "L'undercut transposé de Pollock, et celui d'Amgoud et Cayrol" },
    { id: "independance", nom: "Rebuttal, defeater et undercut : indépendance et coïncidence" },
    { id: "undercut-bh", nom: "Undercut et undercut canonique" },
    { id: "economes", nom: "Defeaters et undercuts conservatifs maximaux" },
    { id: "incoherence-attaque", nom: "L'attaque logique est une incohérence" },
    { id: "arbre", nom: "Arbres argumentatifs et jugement" },
    { id: "structure", nom: "Structure argumentative : propriétés" },
    { id: "categoriseur", nom: "Catégoriseurs et accumulateurs" },
    { id: "jugement-individuel", nom: "Jugement individuel et sémantiques collectives" },
    { id: "mcs", nom: "Sous-ensembles maximaux cohérents" },
    { id: "dualite", nom: "Dualité entre MUS et CoMSS, dans les deux sens" },
    { id: "inference-mcs", nom: "Inférences à partir des sous-ensembles maximaux cohérents" },
    { id: "dung-lien", nom: "Du logique à l'abstrait : le cadre de Dung d'une base" },
    { id: "aspic", nom: "ASPIC+ : règles strictes et défaisables, trois attaques" },
    { id: "preferences", nom: "Préférences : de l'attaque à la défaite, et leur place dans ASPIC+" },
    { id: "raddaoui", nom: "Les travaux de Raddaoui : calcul d'arguments, conflits sans contradiction, ressources" },
    { id: "mesures", nom: "Mesurer l'incohérence ; formules libres" },
    { id: "complexite-d", nom: "Complexité du calcul des arguments" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Pourquoi ouvrir la boîte",
      blocs: [
        {
          b: "p",
          t: "Le cadre de Dung ignore ce que disent les arguments. L'**argumentation à base logique** (ou **déductive**) les reconstruit à partir d'une **base de connaissances** exprimée en logique, en général propositionnelle. Les arguments y sont des déductions, les attaques en découlent, et l'on peut raisonner avec des informations contradictoires.",
        },
        {
          b: "def",
          titre: "base incohérente et explosion",
          t: "Une **base** $Δ$ est un ensemble fini de formules. Elle est **incohérente** quand $Δ ⊢ ⊥$ (aucun modèle). La logique classique valide alors **n'importe quelle** conclusion (ex falso quodlibet, voir le chapitre « L'explosion et son refus » des logiques paraconsistantes) : la déduction classique est inutilisable sur une base incohérente, alors que l'incohérence est ordinaire (témoignages, bases de données fusionnées, croyances d'un débat).",
        },
        {
          b: "p",
          t: "Face à une base incohérente, il y a trois grandes familles de réponses ; la thèse de Raddaoui en fait le cadre de départ de l'argumentation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Raisonner par morceaux cohérents", t: "Rescher et Manor (1970) : on ne jette rien, on raisonne classiquement à l'intérieur des sous-ensembles maximaux cohérents de la base (voir plus bas la section « Gérer l'incohérence »)." },
            { titre: "2. Réviser", t: "On retire ou l'on modifie des croyances pour retrouver la cohérence. Si l'information nouvelle ne contredit rien, réviser revient simplement à l'ajouter (une **expansion**). C'est la théorie AGM, au chapitre « La croyance » de la logique « Logique épistémique », section « La révision des croyances »." },
            { titre: "3. Argumenter", t: "On garde toute la base, on construit des arguments pour et contre, et l'on regarde lesquels tiennent : c'est l'objet de ce chapitre." },
          ],
        },
        {
          b: "p",
          t: "Dans le cadre déductif, la **construction** des arguments est **monotone** (ajouter des formules à la base ajoute des arguments, n'en retire jamais) ; la **non-monotonie** vient de l'**évaluation** : un nouvel argument peut en attaquer un ancien et lui ôter son statut accepté. On suit ici la théorie de Philippe Besnard et Anthony Hunter (« A logic-based theory of deductive arguments », 2001 ; *Elements of Argumentation*, 2008).",
        },
        {
          b: "rem",
          titre: "deux façons d'expliquer qu'une conclusion tombe",
          t: "Pour rendre compte d'une conclusion qu'on peut retirer, il y a deux voies. (i) Donner au « si… alors » un sens **défaisable** (logique par défaut, implication préférentielle) : on change le conditionnel. (ii) Garder une logique ordinaire et expliquer le retrait par la rencontre de raisons en conflit : on change la façon de conclure, en regardant qui l'emporte sur qui. L'argumentation formelle suit la seconde voie. Pour la première, on peut commencer par le chapitre « Ce qui ne vaut plus » de la logique « Logique conditionnelle » : le renforcement de l'antécédent y échoue, comme il doit pour un conditionnel qui admet des exceptions.",
        },
        {
          b: "rem",
          titre: "un même schéma, plusieurs logiques",
          t: "Le schéma « un argument est un ensemble de prémisses et une conclusion déduite, un conflit est une incohérence » se bâtit sur diverses logiques : propositionnelle (Besnard et Hunter, 2001 ; Amgoud et Cayrol, 2002), du premier ordre (Pollock, 1987 ; Besnard et Hunter, 2005), des défauts (Santos et Martins, 2008), de description (Black et al., 2009) et, chez Raddaoui, conditionnelle, modale et de ressources. Changer de logique change ce qu'est un conflit. Le vocabulaire de base reste le même : **argument**, **sous-argument** (une étape intermédiaire d'un argument structuré, voir ASPIC+ plus bas), **contre-argument** et ses variantes, **arbre argumentatif**.",
        },
      ],
    },
    {
      id: "argument",
      titre: "L'argument de Besnard et Hunter",
      blocs: [
        {
          b: "p",
          t: "L'idée est simple. Un **argument**, c'est une poignée d'informations tirées de ce qu'on sait (son **support**) qui suffit à établir une affirmation (sa **conclusion**). On exige trois choses de cette poignée : qu'elle ne se contredise pas, qu'elle établisse vraiment la conclusion, et qu'elle ne contienne rien d'inutile.",
        },
        {
          b: "ex",
          titre: "le carnet de l'enquêteur",
          t: [
            "Un enquêteur a noté dans son carnet : « la voiture de Marc est garée devant chez lui » ($p$) ; « si sa voiture est devant chez lui, Marc est chez lui » ($p → q$, avec $q$ : « Marc est chez lui ») ; « Marc n'est pas chez lui », d'après la voisine ($¬q$) ; « il pleut » ($r$). Le carnet se contredit déjà, et c'est normal : il rassemble ce qu'on a entendu.",
            "Les deux premières notes forment un argument pour « Marc est chez lui ». Y ajouter « il pleut » n'apporte rien : la note est inutile. Y ajouter la déclaration de la voisine rendrait le support contradictoire. Et la règle seule (« si sa voiture est là, il est là ») ne suffit pas : il faut aussi savoir que la voiture est là.",
          ],
        },
        {
          b: "def",
          titre: "argument",
          t: [
            "Soit $Δ$ une base. Un **argument** est un couple ⟨$Γ$, $φ$⟩ où $Γ ⊆ Δ$ (le **support**) et $φ$ est la **conclusion**, tel que : (1) $Γ$ est **cohérent** ($Γ ⊬ ⊥$) ; (2) $Γ ⊢ φ$ ; (3) $Γ$ est **minimal** : aucun sous-ensemble strict de $Γ$ n'a $φ$ pour conséquence.",
            "On lit ⟨$Γ$, $φ$⟩ « l'argument de support $Γ$ pour la conclusion $φ$ » ; $Γ ⊆ Δ$ « $Γ$ est pris dans la base » ; $Γ ⊢ φ$ « $Γ$ entraîne $φ$ » ; $Γ ⊬ ⊥$ « $Γ$ n'entraîne pas le faux », autrement dit $Γ$ est cohérent.",
          ],
        },
        {
          b: "p",
          t: "Chaque condition écarte quelque chose. La **cohérence** empêche qu'un support incohérent soutienne n'importe quoi. La **déduction** fait de $φ$ une vraie conséquence du support. La **minimalité** écarte les informations inutiles : le support ne contient que ce qui sert.",
        },
        {
          b: "ex",
          titre: "arguments et non-arguments",
          t: [
            "Soit $Δ = {p, p → q, ¬q, r}$, le carnet de l'enquêteur. ⟨${p, p → q}$, $q$⟩ est un argument pour $q$.",
            "⟨${p, p → q, r}$, $q$⟩ n'en est pas un : $r$ est superflue (minimalité). ⟨${p, ¬q, p → q}$, $q$⟩ n'en est pas un : ce support est incohérent (cohérence). ⟨${p → q}$, $q$⟩ n'en est pas un : le support n'entraîne pas $q$ (déduction).",
            "⟨${¬q}$, $¬q$⟩ est un argument ; ⟨${p, ¬q}$, $¬(p → q)$⟩ aussi : $p ∧ ¬q$ équivaut à $¬(p → q)$.",
          ],
        },
        {
          b: "piege",
          titre: "minimal ne veut pas dire « le plus petit »",
          t: "Soit $Δ = {p, p → q, q ∧ s}$. ⟨${q ∧ s}$, $q$⟩ et ⟨${p, p → q}$, $q$⟩ sont deux arguments pour $q$ : on ne peut rien retirer à l'un ni à l'autre sans perdre la conclusion. Le premier a une formule, le second deux, et pourtant les deux sont minimaux. La minimalité porte sur l'**inclusion** (aucune partie stricte du support ne suffit), non sur le **nombre** de formules : une même conclusion peut avoir plusieurs supports minimaux, de tailles différentes.",
        },
        {
          b: "ex",
          titre: "des conclusions sans rapport avec le sujet",
          t: [
            "Soit $Δ = {p, q, ¬p ∨ q, q → r, ¬p ∨ ¬r}$, une base incohérente : $p$, $q$ et $q → r$ donnent $r$, alors que $p$ et $¬p ∨ ¬r$ donnent $¬r$. Parmi ses arguments figurent ⟨${p}$, $p$⟩ ; ⟨${p, ¬p ∨ q}$, $p ∧ q$⟩ ; ⟨${p, ¬p ∨ q, q → r}$, $r$⟩ ; ⟨${p, q, ¬p ∨ ¬r}$, $q ∧ ¬r$⟩ ; ⟨${¬p ∨ q}$, $¬(p ∧ ¬q)$⟩ ; mais aussi ⟨${¬p ∨ ¬r}$, $¬s → (¬p ∨ ¬r)$⟩ et ⟨${q, q → r}$, $¬r → s$⟩.",
            "Les deux derniers ont des conclusions sans rapport avec la question : $s$ n'apparaît nulle part dans la base, et $¬r → s$ est vraie dès que $r$ l'est, quelle que soit $s$. Pourtant les trois conditions sont remplies (support cohérent, conclusion déduite, support minimal). La définition ne demande donc **pas** que la conclusion soit pertinente ; elle demande seulement un support cohérent, qui entraîne la conclusion, sans rien de superflu.",
          ],
        },
        {
          b: "ex",
          titre: "la prémisse cachée",
          t: [
            "« Ce nombre est pair, donc il n'est pas impair. » Avec $p$ : « x est pair » et $q$ : « x est impair », le support ${p}$ ne démontre pas $¬q$ : le raisonnement repose sur une prémisse tacite, « un nombre pair n'est pas impair ». La formalisation fidèle est ⟨${p, p → ¬q}$, $¬q$⟩.",
            "Traduire un argument de la langue naturelle exige d'expliciter ses prémisses implicites (c'est l'**enthymème** : voir le chapitre « Construire un argument », section « Ce qu'on ne dit pas »). La condition de déduction force à les rendre visibles, et c'est un avantage : l'adversaire peut alors contester précisément la prémisse cachée.",
          ],
        },
        {
          b: "thm",
          nom: "arguments et sous-ensembles minimaux incohérents",
          t: "Soit $Γ ⊆ Δ$. ⟨$Γ$, $φ$⟩ est un argument de $Δ$ si et seulement si $¬φ ∉ Γ$ et $Γ ∪ {¬φ}$ est un sous-ensemble **minimal incohérent** de $Δ ∪ {¬φ}$.",
          preuve: "Si ⟨$Γ$, $φ$⟩ est un argument, $Γ$ est cohérent et $Γ ⊢ φ$, donc $¬φ ∉ Γ$ et $Γ ∪ {¬φ}$ est incohérent ; si on retire $¬φ$, il reste $Γ$, cohérent ; si l'on retire un élément γ de $Γ$, le reste n'entraîne plus $φ$ par minimalité, donc ce reste augmenté de $¬φ$ est cohérent : l'ensemble est minimal incohérent. Réciproquement, si $¬φ ∉ Γ$ et $Γ ∪ {¬φ}$ est minimal incohérent, $Γ$ est cohérent (sous-ensemble strict) et $Γ ⊢ φ$ (incohérence avec $¬φ$) ; si un sous-ensemble strict $Γ'$ avait $φ$ pour conséquence, $Γ' ∪ {¬φ}$ serait un sous-ensemble strict incohérent, contredisant la minimalité.",
        },
        {
          b: "rem",
          t: "C'est le lien opératoire entre arguments et **SAT** : calculer les arguments d'une base revient à calculer des sous-ensembles minimaux insatisfiables (MUS). Raddaoui (2013) en tire des algorithmes (voir plus bas).",
        },
        {
          b: "thm",
          nom: "changer la conclusion d'un argument",
          t: [
            "Soit ⟨$Γ$, $φ$⟩ un argument. Si $Γ ⊢ φ → ψ$ et si $ψ → φ$ est une formule valide ($ψ$ est donc plus forte que $φ$), alors ⟨$Γ$, $ψ$⟩ est un argument.",
            "Chaque hypothèse compte. Sans $Γ ⊢ φ → ψ$, le support n'entraînerait pas $ψ$. Sans la validité de $ψ → φ$, la minimalité peut tomber : avec $Γ = {p ↔ q, q}$, ⟨$Γ$, $p$⟩ est un argument, $Γ$ entraîne $p → q$ et $q → p$, mais ⟨$Γ$, $q$⟩ n'en est pas un, car ${q}$ suffit déjà à entraîner $q$ ; et $q → p$ n'est pas valide.",
          ],
          preuve: "$Γ$ est cohérent. De $Γ ⊢ φ$ et $Γ ⊢ φ → ψ$ on tire $Γ ⊢ ψ$. Si un sous-ensemble strict $Γ'$ de $Γ$ entraînait $ψ$, comme $ψ → φ$ est valide il entraînerait aussi $φ$, ce qui contredirait la minimalité de ⟨$Γ$, $φ$⟩.",
        },
        {
          b: "thm",
          nom: "changer la forme du support, sans changer son contenu",
          t: [
            "Soit ⟨$Γ$, $φ$⟩ un argument. On regroupe les éléments de $Γ$ en blocs (une partition) et l'on remplace chaque bloc par une formule équivalente à la conjonction de ses éléments. Si le nouveau support $Σ$ reste inclus dans la base, ⟨$Σ$, $φ$⟩ est un argument.",
            "Corollaire. Si les éléments de $Γ$ et de $Σ$ sont deux à deux équivalents et si $φ ≡ ψ$, alors ⟨$Γ$, $φ$⟩ est un argument si et seulement si ⟨$Σ$, $ψ$⟩ en est un.",
            "Trois remarques. (1) La réciproque est fausse : ⟨${p ∧ q}$, $p$⟩ est un argument, mais pas ⟨${p, p → q}$, $p$⟩ (le support ${p}$ suffit). (2) On ne peut pas remplacer l'équivalence par une simple conséquence plus faible : ⟨${p}$, $p$⟩ est un argument, pas ⟨${p ∨ q}$, $p$⟩. (3) On ne peut pas non plus la remplacer par une conséquence plus forte : ${(q ∧ ¬r) → p, q ∧ ¬r}$ soutient $p$, mais ${p ∧ s, p ∧ q ∧ ¬r}$ ne le soutient pas minimalement, puisque $p ∧ s$ entraîne déjà $p$.",
          ],
          preuve: "Le nouveau support est équivalent à $Γ$ : il est cohérent et entraîne $φ$. Si un sous-ensemble strict de $Σ$ entraînait $φ$, la réunion des blocs correspondants (un sous-ensemble strict de $Γ$, car les blocs d'une partition ne sont pas vides) l'entraînerait aussi, ce qui contredirait la minimalité de $Γ$. Pour le corollaire, on prend des blocs réduits à un élément : cohérence, déduction et minimalité ne dépendent que des classes d'équivalence logique des formules.",
        },
        {
          b: "def",
          titre: "arguments plus conservatifs, strictement plus conservatifs, équivalents",
          t: [
            "⟨$Γ$, $φ$⟩ est **plus conservatif** que ⟨$Γ'$, $φ'$⟩ quand $Γ ⊆ Γ'$ et $φ' ⊢ φ$ : on a un support plus petit pour une conclusion plus faible. Il est **strictement plus conservatif** quand la réciproque ne vaut pas : soit $Γ'$ n'est pas inclus dans $Γ$, soit $φ ⊬ φ'$. Deux arguments sont **équivalents** quand leurs supports sont logiquement équivalents (mêmes modèles pour les conjonctions) et leurs conclusions équivalentes ; on n'exige pas que les supports soient égaux, deux supports écrits différemment peuvent dire la même chose.",
            "Il y a une infinité de formules équivalentes à une conclusion : les arguments sont donc comptés **à équivalence près**.",
          ],
        },
        {
          b: "p",
          t: "Besnard et Hunter ne comparent pas les arguments par leur force ni par des préférences (voir plus bas la section « Les préférences »), mais par leur **généralité** : un argument plus conservatif est plus économe, il dit l'essentiel. Parmi une infinité d'arguments qui disent la même chose sous des formes différentes, cela permet de garder des représentants canoniques et de ne chercher les contre-arguments que sur eux.",
        },
        {
          b: "rem",
          titre: "un préordre",
          t: [
            "« Plus conservatif que » est réflexif et transitif, mais pas antisymétrique : deux arguments distincts peuvent être chacun plus conservatif que l'autre (ils sont alors équivalents). C'est un **préordre**, non un ordre. Il possède un plus grand élément, ⟨$∅$, $⊤$⟩, plus conservatif que tous les arguments.",
            "Il a aussi des éléments **minimaux**, les arguments les moins conservatifs. Si $Γ$ est maximal, pour l'inclusion, parmi les supports d'arguments de $Δ$, et si $χ$ est la conjonction de $Γ$, alors ⟨$Γ$, $χ$⟩ est un argument qu'aucun autre ne dépasse : un argument moins conservatif aurait un support contenant $Γ$, donc égal à $Γ$, et une conclusion que $Γ$ entraîne, donc que $χ$ entraîne, si bien qu'il serait équivalent à ⟨$Γ$, $χ$⟩. Les arguments minimaux existent donc toujours ; quand toutes les formules de $Δ$ sont incohérentes, il ne reste que les arguments de support vide, comme ⟨$∅$, $⊤$⟩, à la fois minimaux et maximaux.",
            "La thèse de Raddaoui écrit que les arguments minimaux « n'existent que si » toutes les formules de $Δ$ sont incohérentes. C'est faux : dans la base ${p}$, l'argument ⟨${p}$, $p$⟩ est minimal.",
          ],
        },
        {
          b: "ex",
          titre: "plus conservatif, strictement ou non",
          t: "Soient A = ⟨${p}$, $p ∨ q$⟩, B = ⟨${p}$, $¬p → q$⟩ et C = ⟨${p, ¬p ∨ q}$, $p ∧ q$⟩. A et B ont le même support et des conclusions équivalentes ($¬p → q ≡ p ∨ q$) : chacun est plus conservatif que l'autre, aucun ne l'est strictement. En revanche A est strictement plus conservatif que C : ${p} ⊆ {p, ¬p ∨ q}$ et $p ∧ q ⊢ p ∨ q$, mais ni l'inclusion ni la conséquence ne vaut en sens inverse. C se déduit de A en ajoutant l'hypothèse $¬p ∨ q$ : de $p ∨ q$ et $¬p ∨ q$ on tire $q$, et avec $p$ on obtient $p ∧ q$.",
        },
        {
          b: "ex",
          titre: "deux arguments équivalents, aucun plus conservatif",
          t: "Soit $Δ = {¬p ∧ q, ¬p ∨ q, ¬p ↔ q}$. Les arguments ⟨${¬p ∧ q}$, $¬p ∧ q$⟩ et ⟨${¬p ↔ q, ¬p ∨ q}$, $¬p ∧ q$⟩ ont des supports équivalents (les modèles communs de $¬p ↔ q$ et de $¬p ∨ q$ se réduisent à $p$ faux et $q$ vrai, ce qui est exactement $¬p ∧ q$) et la même conclusion : ils sont équivalents. Pourtant aucun n'est plus conservatif que l'autre, car leurs supports ne sont pas inclus l'un dans l'autre ; ni $¬p ↔ q$ ni $¬p ∨ q$ ne suffit seule. Deux parties distinctes de la base soutiennent donc la même conclusion, et compter les arguments à équivalence près ne suffit pas à les fusionner.",
        },
        {
          b: "thm",
          nom: "équivalence et conservativité",
          t: [
            "(1) Si A est plus conservatif que B et B plus conservatif que A, alors A et B sont équivalents (leurs supports sont égaux et leurs conclusions équivalentes).",
            "(2) Si A et B sont équivalents, ou bien chacun est plus conservatif que l'autre, ou bien aucun ne l'est (c'est le cas de l'exemple précédent).",
            "(3) Si A est strictement plus conservatif que B, ils ne sont pas équivalents.",
          ],
          preuve: "(1) Les inclusions de supports en sens inverse donnent l'égalité, et les conséquences mutuelles l'équivalence des conclusions. (2) Supposons A = ⟨$Γ$, $φ$⟩ plus conservatif que B = ⟨$Γ'$, $φ'$⟩ et les deux équivalents. Alors $Γ ⊆ Γ'$ et $Γ$ entraîne $φ$, donc $φ'$ ; par minimalité de $Γ'$ pour $φ'$, on a $Γ' = Γ$ : B est alors aussi plus conservatif que A. (3) Si A et B étaient équivalents, (2) ferait de chacun un argument plus conservatif que l'autre, donc A ne serait pas strictement plus conservatif.",
        },
        {
          b: "retenir",
          titre: "l'argument",
          t: [
            "Un argument ⟨$Γ$, $φ$⟩ : un support $Γ$ pris dans la base, cohérent, qui entraîne $φ$, sans rien de superflu.",
            "Minimal veut dire qu'aucune partie stricte du support ne suffit ; une conclusion peut avoir plusieurs supports minimaux, de tailles différentes.",
            "Les prémisses implicites doivent être écrites ; la conclusion n'a pas à être pertinente.",
            "On compare les arguments par leur généralité (plus conservatif : support plus petit, conclusion plus faible) et on les compte à équivalence près.",
          ],
        },
      ],
    },
    {
      id: "attaques",
      titre: "Les attaques entre arguments",
      blocs: [
        {
          b: "p",
          t: "Comme au chapitre « La structure d'un argument », un argument en attaque un autre quand il le met en cause. Besnard et Hunter formalisent trois relations, de la plus générale à la plus précise. Soit ⟨$Γ$, $φ$⟩ un argument.",
        },
        {
          b: "ex",
          titre: "trois façons de contester l'enquêteur",
          t: [
            "Reprenons le carnet : A₁ = ⟨${p, p → q}$, $q$⟩ conclut « Marc est chez lui ». On peut l'attaquer de trois façons.",
            "**Contredire sa conclusion** : « Marc n'est pas chez lui » ($¬q$). C'est un **rebuttal** : conclusion contre conclusion. **Nier l'une de ses raisons** : « cette voiture n'est pas celle de Marc » ($¬p$). La conclusion n'est pas niée, mais l'argument perd un appui. **Dire que ses raisons ne tiennent pas ensemble** : « il est faux que la voiture soit là et que, si elle est là, Marc le soit aussi » ($¬(p ∧ (p → q))$), la négation de tout le support. Les deux dernières sont des **undercuts** au sens de Besnard et Hunter, et la troisième est celle qu'ils privilégient.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Rebuttal", t: "⟨Σ, $ψ$⟩ est un rebuttal de ⟨$Γ$, $φ$⟩ quand $ψ$ et $¬φ$ sont équivalentes : les conclusions se contredisent. La relation est symétrique." },
            { titre: "Defeater", t: "⟨Σ, $ψ$⟩ est un defeater quand $ψ$ entraîne la négation de la conjonction de certaines formules du support $Γ$ : ψ ⊢ ¬(γ₁ ∧ … ∧ γₙ) pour γ₁, …, γₙ ∈ Γ. Tout rebuttal est un defeater." },
            { titre: "Undercut", t: "⟨Σ, $ψ$⟩ est un undercut quand $ψ$ **est** la négation d'une conjonction de formules du support : $ψ$ = ¬(γ₁ ∧ … ∧ γₙ) pour certaines γ de $Γ$. On lit ¬(γ₁ ∧ … ∧ γₙ) « il est faux que γ₁, …, γₙ soient toutes vraies »." },
            { titre: "Undercut canonique", t: "L'undercut dont la conjonction porte sur **tout** le support, dans un ordre fixé (énumération canonique de $Δ$) : ¬(γ₁ ∧ … ∧ γₙ) où $Γ$ = {γ₁, …, γₙ}. Il y en a un seul, à équivalence près, par support attaquant." },
          ],
        },
        {
          b: "ex",
          titre: "une base à trois formules",
          t: [
            "$Δ = {p, p → q, ¬q}$ (le carnet, sans la pluie). A₁ = ⟨${p, p → q}$, $q$⟩, A₂ = ⟨${¬q}$, $¬q$⟩, A₃ = ⟨${p → q, ¬q}$, $¬p$⟩, A₄ = ⟨${p, ¬q}$, $¬(p → q)$⟩.",
            "A₂ est un **rebuttal** de A₁ (conclusions $q$ et $¬q$), donc un defeater (il entraîne $¬(p ∧ (p → q))$). Il n'est pas lui-même un undercut, car sa conclusion n'a pas la forme d'une négation de conjonction de formules de ${p, p → q}$ ; mais l'**undercut canonique** de A₁, ⟨${¬q}$, $¬(p ∧ (p → q))$⟩, a le même support que lui. A₃, de conclusion $¬p$, est un **defeater** de A₁ (elle nie la prémisse $p$) sans être un rebuttal de A₁ (A₁ conclut $q$, non $p$). A₄ est un defeater de A₁ : il nie $p → q$.",
          ],
        },
        {
          b: "dung",
          cadre: base,
          titre: "le cadre de Dung de cette base",
          legende: "a = A₁, b = A₂, c = A₃, d = A₄ ; on se limite à ces quatre arguments (le cadre complet en compte d'autres, infiniment nombreux à équivalence près), avec l'attaque « defeater » (attaque d'une partie du support, rebuttals compris). Les trois ensembles préférés (et stables) {a}, {b, c}, {b, d} correspondent exactement aux trois sous-ensembles maximaux cohérents de $Δ$ : ${p, p → q}$, ${p → q, ¬q}$ et ${p, ¬q}$. Rien n'est accepté sceptiquement : la base est symétriquement incohérente.",
        },
        {
          b: "piege",
          titre: "même mot, deux sens",
          t: "Chez Besnard et Hunter, « undercut » désigne l'attaque d'une **prémisse** : c'est ce que le chapitre « La structure d'un argument » appelle une **sape** (en anglais *undermining* dans ASPIC+). L'*undercut* de Pollock, qui attaque le **lien** entre raisons et conclusion, n'existe pas ici : une déduction classique est stricte, il n'y a pas de garant à contester.",
        },
        {
          b: "def",
          titre: "l'undercut transposé de Pollock, et celui d'Amgoud et Cayrol",
          t: [
            "Les systèmes logiques ont transposé les attaques de Pollock aux arguments déductifs. Dans une reformulation propositionnelle répandue (la thèse de Raddaoui la présente comme celle de Pollock), ⟨$Γ$, $φ$⟩ **réfute** ⟨$Γ'$, $φ'$⟩ quand $φ ≡ ¬φ'$ ; il le **coupe** (*undercut*) quand $φ$ est équivalente à la négation de la **conjonction de toutes** les raisons de $Γ'$. Un argument en attaque un autre s'il le réfute ou le coupe.",
            "Ce n'est qu'une transposition. Chez Pollock lui-même, un défaiseur coupant (*undercutting defeater*) ne nie pas les raisons : il nie que, dans ce cas, elles soutiennent la conclusion (l'objet paraît rouge, mais il est éclairé par une lumière rouge ; voir « La structure d'un argument », section « Réfuter, saper, couper : les trois attaques »). Comme une déduction classique ne peut pas perdre sa force, la transposition reporte l'attaque sur la conjonction du support.",
            "Cette définition est restrictive : elle ne retient que la négation du support entier. Amgoud et Cayrol (2002) prennent la négation d'**une seule** raison du support. Besnard et Hunter élargissent à la négation de la conjonction d'**une partie quelconque** du support, ce qui contient les deux autres définitions.",
          ],
        },
        {
          b: "ex",
          titre: "deux définitions, deux attaques différentes",
          t: [
            "Soient A₁ = ⟨${p, p → q}$, $p ∧ q$⟩, A₂ = ⟨${¬p}$, $¬p ∨ ¬q$⟩ et A₃ = ⟨${¬p}$, $¬p$⟩ (trois arguments de la base ${p, p → q, ¬p}$).",
            "Selon la **version attribuée à Pollock** : la conjonction du support de A₁, $p ∧ (p → q)$, équivaut à $p ∧ q$, dont la négation est $¬p ∨ ¬q$. La conclusion de A₂ lui est équivalente : A₂ coupe A₁. La conclusion de A₃, $¬p$, ne l'est pas : A₃ ne coupe pas A₁.",
            "Selon **Amgoud et Cayrol** : A₃ coupe A₁, car sa conclusion $¬p$ est la négation de la raison $p$, élément du support de A₁. A₂ ne coupe pas A₁, car $¬p ∨ ¬q$ n'est la négation d'aucune raison prise isolément (ni de $p$, ni de $p → q$).",
            "Chez **Besnard et Hunter**, A₂ et A₃ sont toutes deux des undercuts de A₁ (A₂ nie tout le support, A₃ en nie une partie). Chaque définition plus étroite laisse échapper un contre-argument pertinent.",
          ],
        },
        {
          b: "thm",
          nom: "une base incohérente a toujours des rebuttals",
          t: "Si $Δ$ possède un sous-ensemble minimal incohérent $Θ$ d'au moins deux formules, alors pour toute formule $φ ∈ Θ$, ⟨${φ}$, $φ$⟩ et ⟨$Θ'$, $¬φ$⟩, où $Θ'$ est $Θ$ privé de $φ$, sont des arguments, et chacun est un rebuttal de l'autre.",
          preuve: "$Θ'$ est cohérent (partie stricte d'un sous-ensemble minimal incohérent) et entraîne $¬φ$ (car $Θ$ est incohérent). Si une partie stricte $Θ''$ de $Θ'$ entraînait $¬φ$, alors $Θ'' ∪ {φ}$ serait incohérent et strictement contenu dans $Θ$ : absurde. Le support ${φ}$ est cohérent (partie stricte de $Θ$, qui a au moins deux éléments) ; il est minimal, car $φ$ n'est pas une tautologie (sinon $Θ'$ serait déjà incohérent). Les deux conclusions $φ$ et $¬φ$ sont contradictoires.",
        },
        {
          b: "ex",
          titre: "un defeater sans rebuttal",
          t: "Soit $Δ = {p, ¬p ∧ r}$. L'argument ⟨${p}$, $p ∨ ¬q$⟩ est défait par ⟨${¬p ∧ r}$, $¬p ∧ r$⟩ : cette conclusion entraîne $¬p$, négation du seul élément du support. Mais il n'a aucun rebuttal : un rebuttal devrait conclure $¬(p ∨ ¬q)$, c'est-à-dire $¬p ∧ q$, et aucun sous-ensemble cohérent de $Δ$ n'entraîne $q$. Un defeater n'est donc pas toujours un rebuttal : on peut attaquer une prémisse sans jamais contredire la conclusion.",
        },
        {
          b: "piege",
          titre: "attaquer une prémisse n'est pas contredire la conclusion",
          t: "Rebuttal et undercut sont deux notions **indépendantes** : un undercut n'est pas forcément un rebuttal, et un rebuttal n'est pas forcément un undercut. La conclusion d'un undercut peut ne pas être en conflit du tout avec celle de l'argument attaqué : elle dit seulement qu'une prémisse ne tient pas.",
        },
        {
          b: "ex",
          titre: "les deux sens dans une seule base",
          t: "Soit $Δ = {p, ¬q, ¬p, ¬p → q}$ et l'argument A = ⟨${¬p, ¬p → q}$, $q$⟩. ⟨${p}$, $p$⟩ est un **undercut** de A ($p$ est la négation de la prémisse $¬p$) mais pas un rebuttal ($p$ n'est pas équivalente à $¬q$). ⟨${¬q}$, $¬q$⟩ est un **rebuttal** de A (sa conclusion contredit $q$) mais pas un undercut : $¬q$ n'est la négation d'aucune conjonction d'éléments du support.",
        },
        {
          b: "thm",
          nom: "quand rebuttal et undercut coïncident",
          t: "⟨$Σ$, $ψ$⟩ est à la fois un rebuttal et un undercut de ⟨$Γ$, $φ$⟩ si et seulement si $Γ$ est logiquement équivalent à $φ$ (la conjonction du support équivaut à la conclusion) et $ψ$ est équivalente à la négation de la conjonction de $Γ$.",
          preuve: "Supposons $ψ ≡ ¬φ$ (rebuttal) et $ψ ≡ ¬θ$, où $θ$ est la conjonction de certains éléments de $Γ$ (undercut). Alors $φ ≡ θ$. Comme $Γ ⊢ φ$ et que $Γ$ est minimal, ces éléments sont tout $Γ$ : $θ$ est la conjonction de $Γ$ et $Γ ≡ φ$. Réciproquement, si $Γ ≡ φ$, la négation de la conjonction de $Γ$ est équivalente à $¬φ$ : on a un rebuttal, et un undercut qui porte sur tout le support.",
        },
        {
          b: "thm",
          nom: "base cohérente, aucune attaque",
          t: "Si $Δ$ est cohérente, aucun argument de $Δ$ n'a d'undercut : tous les arbres argumentatifs (voir plus bas) se réduisent à leur racine.",
          preuve: "Supposons ⟨Σ, ¬(γ₁ ∧ … ∧ γₙ)⟩ un undercut d'un argument de support $Γ$. Alors Σ ∪ {γ₁, …, γₙ} ⊆ $Δ$ et Σ ⊢ ¬(γ₁ ∧ … ∧ γₙ), donc Σ ∪ {γ₁, …, γₙ} est incohérent, ce qui contredit la cohérence de $Δ$.",
        },
        {
          b: "rem",
          titre: "la réciproque, sous condition",
          t: "Si tous les arbres argumentatifs d'une base sont réduits à leur racine, la base est cohérente, **à condition** que chaque formule de la base soit cohérente prise seule. Sinon c'est faux : $Δ = {p ∧ ¬p, q}$ est incohérente, mais ses seuls arguments portent sur $q$ (un support contenant $p ∧ ¬p$ est incohérent, donc exclu), et leurs arbres n'ont qu'un nœud.",
        },
        {
          b: "thm",
          nom: "l'attaque logique est toujours une incohérence",
          t: [
            "Si ⟨$Σ$, $ψ$⟩ est un rebuttal de ⟨$Γ$, $φ$⟩, alors $Σ ∪ {φ}$ est incohérent (la conclusion attaquante contredit la conclusion attaquée, que $Γ$ entraîne). Si c'est un defeater ou un undercut, les deux supports réunis, $Σ ∪ Γ$, sont incohérents. Autrement dit, deux arguments en conflit ne peuvent jamais provenir d'un même ensemble cohérent de formules.",
            "C'est la force de ce cadre (tout se décide par des tests de cohérence) et sa **limite**. Dans une logique **extensionnelle** (propositionnelle, du premier ordre, logique des défauts), les conclusions des arguments sont exactement celles des sous-ensembles cohérents de la base, et les contre-arguments correspondent aux sous-ensembles incohérents : l'argumentation y reformule la gestion de l'incohérence, sans rien ajouter sur le plan théorique (Besnard et al., 2010). Pour qu'elle apporte davantage, il faut des conflits qui ne soient pas des contradictions, d'où le recours à des logiques plus fines (voir le chapitre « Conflits sans contradiction »).",
            "Les définitions de rebuttal, defeater et undercut se transposent mot à mot à toute logique extensionnelle dont le langage contient la **négation** et la **conjonction** (premier ordre, logiques de description…), car on a besoin de dire « la négation de la conjonction du support ». Pour une logique sans négation ni conjonction, il faut reconsidérer la notion de conflit.",
          ],
          preuve: "Pour un rebuttal, $Σ ⊢ ψ$ avec $ψ ≡ ¬φ$, donc $Σ ⊢ ¬φ$ : en ajoutant $φ$, l'ensemble $Σ ∪ {φ}$ entraîne $φ$ et $¬φ$. Pour un defeater, $Σ ⊢ ψ$ et $ψ ⊢ ¬θ$, où $θ$ est la conjonction de certains éléments de $Γ$ : $Σ ∪ Γ$ entraîne donc $θ$ et sa négation. Un undercut est un defeater.",
        },
      ],
    },
    {
      id: "economes",
      titre: "Le contre-argument le plus économe",
      blocs: [
        {
          b: "p",
          t: "Un même argument a beaucoup de contre-arguments : on peut ajouter des formules inutiles au support, ou affaiblir la conclusion. Pour ne garder que l'essentiel, on retient les plus **économes**, c'est-à-dire les plus conservatifs.",
        },
        {
          b: "def",
          titre: "defeater conservatif maximal",
          t: "⟨$Σ$, $ψ$⟩ est un **defeater conservatif maximal** de ⟨$Γ$, $φ$⟩ quand c'est un defeater de ce dernier et qu'aucun autre defeater n'a un support plus petit pour une conclusion plus faible sans lui être équivalent : pour tout defeater ⟨$Σ'$, $ψ'$⟩, si $Σ' ⊆ Σ$ et $ψ ⊢ ψ'$, alors $Σ ⊆ Σ'$ et $ψ' ⊢ ψ$. Ces defeaters représentent tous les autres.",
        },
        {
          b: "thm",
          nom: "se limiter aux undercuts",
          t: [
            "(1) Si ⟨$Σ$, $ψ$⟩ est un defeater de ⟨$Γ$, $φ$⟩, il existe un undercut de ⟨$Γ$, $φ$⟩ plus conservatif que ⟨$Σ$, $ψ$⟩. En particulier pour un rebuttal, qui est un defeater.",
            "(2) Si ⟨$Σ$, $ψ$⟩ est un defeater conservatif maximal de ⟨$Γ$, $φ$⟩, il existe $ψ' ≡ ψ$ tel que ⟨$Σ$, $ψ'$⟩ est un undercut de ⟨$Γ$, $φ$⟩.",
            "Conséquence : pour chercher les contre-arguments, on peut oublier rebuttals et defeaters, couverts à équivalence près par des undercuts plus économes.",
          ],
          preuve: "(1) Par définition, $ψ ⊢ ¬θ$, où $θ$ est la conjonction de certains éléments de $Γ$ ; donc $Σ ⊢ ¬θ$. On extrait de $Σ$ un sous-ensemble minimal $Σ'$ qui entraîne encore $¬θ$ : ⟨$Σ'$, $¬θ$⟩ est un argument ($Σ'$ est cohérent comme partie de $Σ$, minimal par choix), c'est un undercut de ⟨$Γ$, $φ$⟩, et il est plus conservatif que ⟨$Σ$, $ψ$⟩ ($Σ' ⊆ Σ$ et $ψ$ entraîne $¬θ$). (2) Soit ⟨$Σ'$, $ψ''$⟩ l'undercut fourni par (1) : c'est aussi un defeater, avec $Σ' ⊆ Σ$ et $ψ ⊢ ψ''$. La maximalité donne $Σ ⊆ Σ'$ et $ψ'' ⊢ ψ$ : on a $Σ = Σ'$ et $ψ'' ≡ ψ$.",
        },
        {
          b: "def",
          titre: "undercut conservatif maximal",
          t: "Un **undercut conservatif maximal** de ⟨$Γ$, $φ$⟩ est un undercut ⟨$Σ$, $ψ$⟩ tel qu'aucun autre undercut ne soit strictement plus conservatif : pour tout undercut ⟨$Σ'$, $ψ'$⟩, si $Σ' ⊆ Σ$ et $ψ ⊢ ψ'$, alors $Σ ⊆ Σ'$ et $ψ' ⊢ ψ$.",
        },
        {
          b: "ex",
          titre: "même support, deux conclusions",
          t: "Soit $Δ = {p, r, ¬p ∨ q, ¬r ∨ ¬p}$ et A = ⟨${p, ¬p ∨ q}$, $q$⟩. Le support ${r, ¬r ∨ ¬p}$ entraîne $¬p$, d'où deux contre-arguments : ⟨${r, ¬r ∨ ¬p}$, $¬p$⟩ (il nie la prémisse $p$ seule) et ⟨${r, ¬r ∨ ¬p}$, $¬(p ∧ (¬p ∨ q))$⟩ (il nie la conjonction de tout le support). Le second est plus conservatif que le premier ($¬p$ entraîne $¬(p ∧ (¬p ∨ q))$, pas l'inverse) : il dit moins, mais pas moins que nécessaire pour attaquer A.",
        },
        {
          b: "ex",
          titre: "la soirée",
          t: "Trois amis, une soirée. $p$ : Alain part ; $q$ : Benoît part ; $r$ : Célia part. On sait que $p$, que $q$, et que si Célia part, ni Alain ni Benoît ne partent : $r → (¬p ∧ ¬q)$. L'argument initial est ⟨${p, q}$, $p ∧ q$⟩ (« Alain et Benoît partent tous les deux »). On apprend que Célia part ($r$). Deux contre-arguments apparaissent, « Alain ne part pas » et « Benoît ne part pas », de même support ${r, r → (¬p ∧ ¬q)}$. Un seul undercut les résume : ⟨${r, r → (¬p ∧ ¬q)}$, $¬(p ∧ q)$⟩, plus conservatif que chacun des deux, et qui dit exactement ce qui est mis en cause : la conjonction du support.",
        },
        {
          b: "ex",
          titre: "sept undercuts, un seul économe",
          t: "Soit $Δ = {¬p, ¬p → (¬q ∨ ¬r), q, r}$ et A = ⟨${¬p, q, r}$, $¬p ∧ q ∧ r$⟩. Sept sous-ensembles cohérents de $Δ$ entraînent la négation de $¬p ∧ q ∧ r$, donc donnent des undercuts, par exemple ⟨${¬p → (¬q ∨ ¬r), ¬p}$, $¬q ∨ ¬r$⟩ (il utilise aussi $¬p$) ou ⟨${¬p → (¬q ∨ ¬r), q, r}$, $p$⟩. Tous expriment la même chose : l'incohérence de ${¬p, q, r}$ avec la règle $¬p → (¬q ∨ ¬r)$. Le plus économe est ⟨${¬p → (¬q ∨ ¬r)}$, $p ∨ ¬q ∨ ¬r$⟩ : son support est minimal (la règle seule suffit, car $¬p → (¬q ∨ ¬r) ≡ p ∨ ¬q ∨ ¬r$) et sa conclusion est exactement la négation de $¬p ∧ q ∧ r$, la plus faible qui nie encore le support.",
        },
        {
          b: "thm",
          nom: "l'undercut conservatif maximal nie tout le support",
          t: "Un undercut ⟨$Σ$, $ψ$⟩ de ⟨$Γ$, $φ$⟩ est conservatif maximal si et seulement si $ψ$ est équivalente à $¬χ$, où $χ$ est la conjonction de **tout** le support $Γ$ (et non d'une partie seulement).",
          preuve: "(⇒) Supposons $ψ ≡ ¬θ$, où $θ$ est la conjonction d'une partie **stricte** de $Γ$. Comme $χ$ entraîne $θ$, on a $Σ ⊢ ¬χ$ ; on extrait de $Σ$ un sous-ensemble minimal $Σ'$ qui entraîne $¬χ$ : ⟨$Σ'$, $¬χ$⟩ est un undercut, avec $Σ' ⊆ Σ$ et $ψ ⊢ ¬χ$. Si ⟨$Σ$, $ψ$⟩ était conservatif maximal, on aurait $¬χ ⊢ ψ$, donc $θ ⊢ χ$, et cette partie de $Γ$ entraînerait $φ$ : c'est contraire à la minimalité de $Γ$. (⇐) Soit ⟨$Σ'$, $¬θ$⟩ un undercut avec $Σ' ⊆ Σ$ et $¬χ ⊢ ¬θ$, c'est-à-dire $θ ⊢ χ$ : la partie de $Γ$ dont $θ$ est la conjonction entraîne $φ$, donc est $Γ$ tout entier par minimalité, et $¬θ ≡ ¬χ$. Enfin $Σ'$ entraîne $ψ$ et $Σ$ est minimal pour $ψ$ : $Σ' = Σ$.",
        },
        {
          b: "thm",
          nom: "trois résultats d'accompagnement",
          t: [
            "(1) Tout undercut conservatif maximal est un defeater conservatif maximal.",
            "(2) Tout argument qui est à la fois un rebuttal et un undercut est un undercut conservatif maximal.",
            "(3) Si ⟨$Σ$, $ψ$⟩ est un undercut conservatif maximal de ⟨$Γ$, $φ$⟩, il existe $Γ' ⊆ Γ$ et une formule $θ$ tels que ⟨$Γ'$, $θ$⟩ est un undercut conservatif maximal de ⟨$Σ$, $ψ$⟩ : l'attaque se retourne.",
          ],
          preuve: "(1) Soit un defeater ⟨$Σ'$, $ψ'$⟩ avec $Σ' ⊆ Σ$ et $ψ ⊢ ψ'$. Le théorème « se limiter aux undercuts » fournit un undercut ⟨$Σ''$, $ψ''$⟩ avec $Σ'' ⊆ Σ'$ et $ψ' ⊢ ψ''$ ; la maximalité parmi les undercuts donne $Σ ⊆ Σ''$ et $ψ'' ⊢ ψ$, d'où $Σ' = Σ$ et $ψ' ≡ ψ$. (2) D'après le théorème sur la coïncidence, la conclusion est la négation de la conjonction de tout le support ; on applique le théorème précédent. (3) Soient $χ$ la conjonction de $Γ$ et $χ'$ celle de $Σ$. Par le théorème précédent $Σ ⊢ ¬χ$, donc $Σ ∪ Γ$ est incohérent et $Γ ⊢ ¬χ'$. On prend $Γ' ⊆ Γ$ minimal qui entraîne $¬χ'$ : ⟨$Γ'$, $¬χ'$⟩ est un undercut qui nie tout le support de ⟨$Σ$, $ψ$⟩, donc conservatif maximal.",
        },
        {
          b: "def",
          titre: "énumération canonique",
          t: "On suppose que tout sous-ensemble de la base est muni d'un ordre fixe de ses éléments (une **énumération canonique**, par exemple l'ordre alphabétique des formules). Cet ordre n'a aucune portée logique : il sert seulement à écrire la conjonction d'un support d'une seule façon. Sans lui, une conjonction *β₁ ∧ … ∧ βₙ* s'écrit de *n!* manières, et chacune donne un undercut conservatif maximal qui exprime la même attaque.",
        },
        {
          b: "def",
          titre: "undercut canonique, précisé",
          t: "Un **undercut canonique** de ⟨$Γ$, $φ$⟩ est un undercut conservatif maximal ⟨$Σ$, $¬χ$⟩ où $χ$ est la conjonction des éléments de $Γ$ écrits dans l'ordre de l'énumération canonique. On ne cherche que ceux-là : cela écarte le grand nombre d'undercuts non canoniques, qui ne diffèrent que par l'ordre d'écriture.",
        },
        {
          b: "ex",
          titre: "canonique ou non, selon l'ordre",
          t: "Si l'ordre canonique du support ${p, ¬p ∨ q}$ est « $p$ puis $¬p ∨ q$ », alors ⟨${r, ¬r ∨ ¬p}$, $¬(p ∧ (¬p ∨ q))$⟩ est canonique. ⟨${r, ¬r ∨ ¬p}$, $¬((¬p ∨ q) ∧ p)$⟩, logiquement équivalent, ne l'est pas : sa conjonction suit l'ordre inverse.",
        },
        {
          b: "ex",
          titre: "plusieurs undercuts canoniques, aucun plus économe",
          t: "Soit $Δ = {¬p, p ∧ ¬q, q}$ et A = ⟨${p ∧ ¬q}$, $q → r$⟩ ($p ∧ ¬q$ entraîne $¬q$, donc $q → r$). Ses undercuts canoniques ont tous pour conclusion $¬(p ∧ ¬q)$ ; il y en a deux, de supports ${¬p}$ et ${q}$. Aucun n'est plus conservatif que l'autre : leurs supports ne sont pas inclus l'un dans l'autre. Un undercut canonique résume plusieurs contre-arguments, mais il peut en rester plusieurs, de supports différents.",
        },
        {
          b: "thm",
          nom: "caractériser les undercuts canoniques",
          t: [
            "(1) ⟨$Σ$, $¬χ$⟩, où $χ$ est la conjonction des éléments de $Γ$ dans l'ordre canonique, est un undercut canonique de ⟨$Γ$, $φ$⟩ si et seulement si c'est un undercut de ⟨$Γ$, $φ$⟩, si et seulement si c'est un argument de la base : la conservativité maximale est automatique.",
            "(2) Un undercut canonique ⟨$Σ$, $ψ$⟩ de ⟨$Γ$, $φ$⟩ peut être contré à son tour par un undercut canonique dont le support est inclus dans $Γ$.",
            "(3) Si $Γ ≡ φ$, tout rebuttal de ⟨$Γ$, $φ$⟩ est équivalent à un undercut canonique : le rebuttal n'ajoute alors rien.",
          ],
          preuve: "(1) découle du théorème « nie tout le support » : un undercut dont la conclusion nie la conjonction de tout le support est conservatif maximal. (2) est le point (3) du théorème d'accompagnement. (3) Un rebuttal ⟨$Σ$, $ψ$⟩ vérifie $ψ ≡ ¬φ$ et $φ ≡ χ$, donc $ψ ≡ ¬χ$ : c'est un argument dont la conclusion est équivalente à celle d'un undercut canonique.",
        },
      ],
    },
    {
      id: "arbres",
      titre: "Arbres argumentatifs et jugement",
      blocs: [
        {
          b: "p",
          t: "Une discussion ne suit pas une ligne unique : chaque argument peut avoir plusieurs contre-arguments, chacun de ceux-ci plusieurs répliques, et ainsi de suite. Pour juger l'argument de départ, il faut tenir compte de **toutes** les branches possibles : d'où l'arbre.",
        },
        {
          b: "ex",
          titre: "une dispute sur Marc, dessinée en arbre",
          t: [
            "Léa soutient que Marc n'est pas chez lui : la voisine l'a dit. C'est la **racine**. Paul objecte : « sa voiture est devant chez lui, donc il est là » ; son objection attaque la racine, elle en est un **fils**. Léa réplique : « regarde la plaque, ce n'est pas sa voiture » ; sa réplique attaque l'objection de Paul, c'est un **petit-fils**. Personne ne répond à cette dernière réplique.",
            "On juge en remontant. Une réplique sans réponse tient : elle est **non battue**. Elle bat l'objection de Paul, qui est donc **battue**. La racine n'a plus aucun attaquant non battu : elle tient. Léa l'emporte, non parce qu'elle a parlé la dernière, mais parce que la seule objection faite à sa thèse a été défaite. C'est exactement le marquage défini plus bas.",
          ],
        },
        {
          b: "ex",
          titre: "l'ami de mon ennemi",
          t: [
            "Soit $Δ = {p, ¬p ∧ ¬r, q → ¬p, ¬(r → ¬q)}$. A₁ = ⟨${p, q → ¬p}$, $¬q ∧ p$⟩. A₂ = ⟨${¬(r → ¬q)}$, $¬(p ∧ (q → ¬p))$⟩ attaque A₁ : $¬(r → ¬q)$ équivaut à $r ∧ q$, et $q$ contredit $p ∧ (q → ¬p)$. A₃ = ⟨${¬p ∧ ¬r}$, $¬¬(r → ¬q)$⟩ attaque A₂ : $¬r$ entraîne $r → ¬q$. A₄ = ⟨${¬(r → ¬q)}$, $¬(¬p ∧ ¬r)$⟩ attaque A₃, et A₃ attaque A₄ à son tour (on retombe sur A₃, que nous appellerons A₅).",
            "On tourne en rond : A₂ et A₄ ont le même support, A₃ et A₅ aussi. Lecture : l'attaquant d'un attaquant (A₃ contre A₂) joue en faveur de A₁, comme l'ami de mon ennemi.",
          ],
        },
        {
          b: "piege",
          titre: "une discussion sans règle d'arrêt",
          t: "Sans condition d'arrêt, la discussion en faveur de A₁ se prolonge indéfiniment : A₁, A₂, A₃, A₄, A₃, A₄… C'est pourquoi un arbre argumentatif interdit de répéter ce qui a déjà été dit : chaque réponse doit apporter au moins une formule nouvelle par rapport à tous les arguments déjà avancés sur la branche (condition de la définition ci-dessous).",
        },
        {
          b: "def",
          titre: "arbre argumentatif",
          t: "Un **arbre argumentatif** pour $φ$ est un arbre dont la racine est un argument pour $φ$, et dont les fils d'un nœud sont des **undercuts canoniques** de ce nœud, avec une condition anti-boucle : **chaque nœud apporte au moins une formule de son support qui ne figure dans le support d'aucun de ses ancêtres**. Un arbre est **complet** quand il contient tous les undercuts canoniques admissibles de chaque nœud. On démontre que tout arbre est fini et qu'il n'y en a qu'un nombre fini.",
        },
        {
          b: "ex",
          titre: "des contre-arguments déguisés",
          t: "Soit $Δ = {p, q, ¬p ∨ ¬q, p → r, q → s}$ et A = ⟨${p, q, p → r, q → s}$, $r ∧ s$⟩. Deux réponses viennent à l'esprit : « $p$ et $¬p ∨ ¬q$ donnent $¬q$ » et « $q$ et $¬p ∨ ¬q$ donnent $¬p$ ». Elles disent la même chose (les deux prémisses $p$ et $q$ sont incompatibles) sous deux angles différents, et elles réutilisent $p$ ou $q$, déjà dans le support. L'undercut **canonique** est ⟨${¬p ∨ ¬q}$, $¬(p ∧ q ∧ (p → r) ∧ (q → s))$⟩ : un seul support minimal, qui apporte la formule vraiment nouvelle $¬p ∨ ¬q$. L'arbre n'a qu'un fils.",
        },
        {
          b: "ex",
          titre: "un arbre à plusieurs fils, plusieurs niveaux",
          t: [
            "Soit $Δ = {p, r, s, q → ¬s, p → q, r → ¬q, ¬p ∧ ¬r, ¬s}$ et l'argument initial ⟨${p, p → q}$, $p ∧ q$⟩. Il a trois undercuts canoniques, tous de conclusion $¬(p ∧ (p → q))$ : ⟨${s, q → ¬s}$, ·⟩ ($s$ et $q → ¬s$ donnent $¬q$, incompatible avec $q$ que donnent $p$ et $p → q$), ⟨${r, r → ¬q}$, ·⟩ (même raisonnement avec $r$) et ⟨${¬p ∧ ¬r}$, ·⟩ (il nie $p$ directement). Trois façons indépendantes d'attaquer : l'arbre a trois branches.",
            "Voici l'arbre complet (la conclusion de chaque fils est la négation de la conjonction du support de son père). Le dessin de la thèse de Raddaoui omet les nœuds sous ⟨${¬p ∧ ¬r}$, ·⟩ : $r$ y est une formule nouvelle pour la branche, d'où un contre-argument de plus, lui-même attaqué par un argument qui apporte $r → ¬q$, et ainsi de suite jusqu'à $¬s$.",
          ],
        },
        {
          b: "liste",
          items: [
            "a : ⟨${p, p → q}$, $p ∧ q$⟩, la racine.",
            "b : ⟨${¬p ∧ ¬r}$, ·⟩, fils de a ; c : ⟨${r}$, ·⟩, fils de b ($r$ est une formule nouvelle pour la branche) ; d : ⟨${p, p → q, r → ¬q}$, ·⟩, fils de c ($r → ¬q$ est nouvelle) ; e : ⟨${s, q → ¬s}$, ·⟩, fils de d ; f : ⟨${¬s}$, ·⟩, fils de e.",
            "g : ⟨${r, r → ¬q}$, ·⟩, fils de a ; h : ⟨${¬p ∧ ¬r}$, ·⟩, fils de g.",
            "i : ⟨${s, q → ¬s}$, ·⟩, fils de a ; j : ⟨${¬s}$, ·⟩, fils de i.",
          ],
        },
        {
          b: "dung",
          cadre: {
            arguments: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"],
            attaques: [["b", "a"], ["g", "a"], ["i", "a"], ["c", "b"], ["d", "c"], ["e", "d"], ["f", "e"], ["h", "g"], ["j", "i"]],
          },
          semantiques: ["base"],
          titre: "l'arbre de l'exemple, vu comme un graphe d'attaques",
          legende: "Une flèche va d'un contre-argument vers l'argument qu'il attaque. L'étiquetage de base d'un arbre est le marquage U / D : les feuilles f, h, j sont U (in) ; e, g, i sont D (out) ; d est U, c est D, b est U ; la racine a, qui a au moins un fils U (b), est D. La formule $p ∧ q$ est donc rejetée.",
        },
        {
          b: "def",
          titre: "structure argumentative, jugement",
          t: [
            "La **structure argumentative** de $φ$ est le couple des arbres complets pour $φ$ et pour $¬φ$.",
            "On **juge** un arbre par un marquage à la García et Simari : une feuille est **U** (non battue) ; un nœud est **D** (battu) quand il a au moins un fils U, et U sinon. La formule $φ$ est **justifiée** si la racine est U. Les lettres viennent de l'anglais : U pour *undefeated* (non battu), D pour *defeated* (battu).",
          ],
        },
        {
          b: "piege",
          titre: "on ne compte pas les attaquants",
          t: "Le marquage ne fait pas de moyenne. Un seul fils U suffit à battre un nœud, même si ce nœud a par ailleurs dix fils D ; et un nœud dont tous les fils sont D est U, aussi nombreux soient-ils. Dix objections réfutées ne pèsent rien ; une seule objection restée sans réponse décide. Pour tenir compte du nombre et de la force des attaquants, il faut un catégoriseur (plus bas) ou une sémantique graduelle.",
        },
        {
          b: "rem",
          titre: "propriétés d'une structure argumentative",
          t: "Les deux arbres jouent des rôles symétriques : toute propriété de $P$ a sa contrepartie pour $C$. Si $P$ contient un arbre réduit à sa racine, alors $C$ est vide : un argument pour $¬φ$ attaquerait la racine, qui aurait alors un fils. En particulier, si la base est cohérente, tout arbre de $P$ n'a qu'un nœud et $C$ est vide. La réciproque est fausse pour une formule donnée, même si $P$ n'est pas vide et si chaque formule de la base est cohérente : dans ${p, ¬p, q}$, la formule $q$ a un seul arbre, réduit à sa racine, et $¬q$ n'en a aucun, alors que la base est incohérente.",
        },
        {
          b: "ex",
          titre: "les arbres de $q$ et de $¬q$ dans $Δ = {p, p → q, ¬q}$",
          t: [
            "Arbre pour $q$ : racine ⟨${p, p → q}$, $q$⟩ ; son fils est l'undercut canonique ⟨${¬q}$, $¬(p ∧ (p → q))$⟩, qui apporte $¬q$, nouvelle. Ce fils n'a pas de fils à son tour : son undercut canonique, ⟨${p, p → q}$, $¬¬q$⟩, n'apporte rien de nouveau et est donc écarté. La feuille est U, la racine D : $q$ n'est pas justifiée.",
            "Arbre pour $¬q$ : racine ⟨${¬q}$, $¬q$⟩ et fils ⟨${p, p → q}$, $¬¬q$⟩ : la racine est D. Aucune des deux formules n'est justifiée, ce qui reflète la symétrie de la base.",
          ],
        },
        {
          b: "ex",
          titre: "une structure argumentative complète, avec jugement",
          t: [
            "Soit $Δ = {p, p → q, ¬q, r, r → ¬p}$ : c'est la dispute sur Marc, avec $r$ pour « la plaque de la voiture n'est pas celle de Marc » et $r → ¬p$ pour « si la plaque n'est pas la sienne, ce n'est pas sa voiture ». Pour $q$, un seul argument : ⟨${p, p → q}$, $q$⟩. Arbre complet pour $q$ : la racine a deux fils canoniques, de conclusion $¬(p ∧ (p → q))$ : ⟨${¬q}$, ·⟩ et ⟨${r, r → ¬p}$, ·⟩ ($r$ et $r → ¬p$ entraînent $¬p$). Ces deux fils sont des feuilles : le seul support qui contredise ${¬q}$ est ${p, p → q}$, déjà à la racine, et le seul qui contredise ${r, r → ¬p}$ est ${p}$, formule déjà présente à la racine. Marquage : feuilles U, racine D : $q$ est rejetée.",
            "Arbre pour $¬q$ : racine ⟨${¬q}$, $¬q$⟩ ; fils ⟨${p, p → q}$, $¬¬q$⟩ (formules nouvelles) ; petit-fils ⟨${r, r → ¬p}$, $¬(p ∧ (p → q))$⟩. Le petit-fils est U, le fils D, la racine U : $¬q$ est justifiée. La structure est ⟨$P$, $C$⟩ = ⟨{arbre de $q$}, {arbre de $¬q$}⟩ ; le jugement est « rejetée » pour $q$ et « justifiée » pour $¬q$. L'argument ⟨${r, r → ¬p}$, ·⟩ défend $¬q$ en attaquant son seul attaquant, ce qui rompt la symétrie de ${p, p → q, ¬q}$.",
          ],
        },
        {
          b: "def",
          titre: "catégoriseur, catégorisation, h-catégoriseur",
          t: [
            "Pour mesurer plutôt que juger, Besnard et Hunter associent un nombre à chaque arbre. Un **catégoriseur** est une application qui associe un nombre à un arbre ; appliqué à tous les arbres de la structure ⟨$P$, $C$⟩, il donne une **catégorisation** : une paire de multi-ensembles de nombres, ⟨[valeurs des arbres pour $φ$], [valeurs des arbres pour $¬φ$]⟩.",
            "Le **h-catégoriseur** applique à l'arbre la valuation graduelle présentée au chapitre « Au-delà de Dung : soutien, valeurs, poids », section « Sémantiques graduelles » : *h(N) = 1 / (1 + h(N₁) + … + h(Nₗ))*, où N₁, …, Nₗ sont les fils du nœud N (une somme vide vaut 0). La valeur d'un arbre est celle de sa racine.",
          ],
        },
        {
          b: "def",
          titre: "les catégoriseurs binaire et de comptage",
          t: "Le catégoriseur **b** donne 1 à un arbre si toutes ses feuilles défendent la racine, c'est-à-dire sont à profondeur paire, et 0 sinon. Le catégoriseur **c** (de comptage) donne 1 à chaque arbre : il ne fait que compter les arbres. Dans l'exemple précédent, l'arbre de $q$ vaut 1/3 pour h (une racine, deux feuilles : 1 / (1 + 1 + 1)) et 0 pour b (ses feuilles sont à profondeur 1) ; l'arbre de $¬q$ vaut 2/3 pour h (la feuille vaut 1, le fils 1 / (1 + 1) = 1/2, la racine 1 / (1 + 1/2) = 2/3) et 1 pour b (sa feuille est à profondeur 2) ; les deux valent 1 pour c. Les catégorisations de $q$ sont donc ⟨[1/3], [2/3]⟩ pour h, ⟨[0], [1]⟩ pour b, ⟨[1], [1]⟩ pour c.",
        },
        {
          b: "def",
          titre: "accumulateur et balance",
          t: [
            "Un **accumulateur** agrège une catégorisation en une paire (*φ⁺*, *φ⁻*), les valeurs accumulées pour et contre $φ$ ; la **balance** est *φ⁺ − φ⁻*. Balance nulle : les arguments pour $φ$ sont contrebalancés par ceux contre ; balance positive : les arguments pour dominent ; balance négative : ceux contre dominent.",
            "L'accumulateur **logarithmique** l écrase les grandes valeurs : l(⟨[X₁, …, Xₙ], [Y₁, …, Yₘ]⟩) = (log₁₀(1 + ΣXᵢ), log₁₀(1 + ΣYⱼ)). Les accumulateurs b et c additionnent simplement les valeurs.",
          ],
        },
        {
          b: "ex",
          titre: "accumuler et comparer",
          t: [
            "Pour la formule $q$ de l'exemple précédent, la h-catégorisation ⟨[1/3], [2/3]⟩ donne (log₁₀(4/3) ≈ 0,125 ; log₁₀(5/3) ≈ 0,222) : balance ≈ −0,097, négative. $¬q$ domine, comme le jugement par arbre.",
            "Sur une catégorisation h plus riche, ⟨[1/3, 1/2], [1/2]⟩ (deux arbres pour la formule, un contre), on obtient (log₁₀(11/6) ≈ 0,26 ; log₁₀(3/2) ≈ 0,18), balance ≈ 0,09 > 0 : la formule est retenue. Sur ⟨[0, 0], [0]⟩ (catégoriseur b), le cumul simple donne (0, 0) : balance nulle, rien ne l'emporte ; sur ⟨[1, 1], [1]⟩ (catégoriseur c), il donne (2, 1), balance 1 : la formule est retenue, deux arbres pour contre un.",
          ],
        },
        {
          b: "p",
          t: "Pour passer au cadre de Dung, on prend pour arguments les arguments de la base (à équivalence près, ou en s'en tenant aux canoniques) et pour attaques une des relations ci-dessus : les extensions du cadre répondent alors à « quels arguments tiennent ? ». Les liens entre extensions et sous-ensembles maximaux cohérents ont été étudiés par Cayrol (1995) ; ils dépendent de l'attaque choisie, et l'on a vu un cas où ils s'établissent exactement (le cadre ci-dessus).",
        },
        {
          b: "p",
          t: "Wooldridge, Dunne et Parsons (2006, « On the complexity of linking deductive and abstract argument systems ») donnent le pont exact entre les deux niveaux : on prend un ensemble d'arguments de la base, on dit que A attaque B quand A est un undercut de B, et l'on obtient un cadre de Dung que toutes les sémantiques du chapitre « Les extensions » savent évaluer. Pour que le pont soit fidèle, l'ensemble d'arguments doit être sans redondance, et ils en mesurent le coût. Décider si deux ensembles d'arguments sont **équivalents** est coNP-complet. Décider si un ensemble est **maximal** (on ne peut lui ajouter aucun argument qui ne soit équivalent à l'un des siens) l'est aussi. Décider s'il est **distinct** (il ne contient pas deux arguments équivalents) est NP-complet : on peut exhiber, pour chaque paire, un modèle qui sépare les deux arguments.",
        },
        {
          b: "rem",
          titre: "juger un argument seul, juger des ensembles",
          t: [
            "L'étiquetage U / D évalue un argument isolément, branche par branche : il ne voit pas qu'un argument peut n'être vaincu que par plusieurs attaquants ensemble, et il n'a pas de statut « indécis ». Un nœud attaqué par deux arguments qui s'attaquent entre eux n'est ni U ni D sans arbitrage : l'étiquetage binaire force un choix, alors que les sémantiques de Dung (préférée, de base) y répondent par undec. En termes savants : l'arbre donne une acceptabilité **individuelle** (acceptable ou rejeté, pour chaque argument), les sémantiques de Dung une acceptabilité **collective** (des ensembles).",
            "Pour passer de l'une à l'autre, la thèse de Raddaoui propose, en perspective, l'**arbre argumentatif réduit** : on fusionne les nœuds identiques de l'arbre complet d'une formule (même support, même conclusion), de sorte qu'un argument ne figure qu'une fois. On obtient un graphe d'attaques, donc un cadre de Dung dont les arguments sont les nœuds, auquel on peut appliquer les sémantiques de Dung.",
          ],
        },
      ],
    },
    {
      id: "incoherence",
      titre: "Gérer l'incohérence : les sous-ensembles maximaux cohérents",
      blocs: [
        {
          b: "def",
          titre: "MUS, MSS et CoMSS",
          t: [
            "Un **sous-ensemble minimal incohérent** (MUS, *minimal unsatisfiable subset*) de $Δ$ est un sous-ensemble incohérent dont tout sous-ensemble strict est cohérent. Les MUS localisent les « causes » de l'incohérence.",
            "Un **sous-ensemble maximal cohérent** (MCS ou MSS, *maximal satisfiable subset* ; on dit aussi SMC) est un sous-ensemble cohérent qu'aucune formule de $Δ$ ne peut agrandir sans le rendre incohérent. Son complément dans $Δ$ est un **CoMSS**.",
          ],
        },
        {
          b: "thm",
          nom: "dualité MUS / CoMSS",
          t: "Les CoMSS de $Δ$ sont exactement les **ensembles intersectants minimaux** (hitting sets minimaux) de la famille des MUS : un CoMSS contient au moins une formule de chaque MUS, et il est minimal pour cela. Les MCS sont donc les compléments des hitting sets minimaux des MUS.",
          preuve: "Retirer un ensemble X rend $Δ$ cohérent si et seulement si X rencontre chaque MUS (un MUS non touché subsiste, incohérent ; un ensemble qui touche tous les MUS ne laisse aucun sous-ensemble incohérent, car tout ensemble incohérent contient un MUS). Le complément d'un hitting set minimal est donc cohérent maximal.",
        },
        {
          b: "thm",
          nom: "la dualité dans l'autre sens",
          t: "Les MUS de $Δ$ sont exactement les ensembles intersectants minimaux de la famille de ses CoMSS. Chaque famille est donc l'ensemble des intersectants minimaux de l'autre.",
          preuve: "Un ensemble X rencontre un CoMSS exactement quand il n'est pas inclus dans le MCS correspondant (son complément). X rencontre donc tous les CoMSS si et seulement si X n'est inclus dans aucun MCS, c'est-à-dire si et seulement si X est incohérent (tout ensemble cohérent s'étend en un MCS). Les intersectants minimaux sont donc les ensembles incohérents minimaux : les MUS.",
        },
        {
          b: "p",
          t: "L'idée algorithmique en découle : on peut calculer d'abord les CoMSS (plus faciles à produire pour un solveur de satisfiabilité), puis en déduire les MUS ; voir le chapitre « Calculer les arguments ».",
        },
        {
          b: "ex",
          titre: "quatre formules, deux causes",
          t: "$Δ = {p, ¬p, q, ¬q}$. MUS : ${p, ¬p}$ et ${q, ¬q}$. Les hitting sets minimaux prennent une formule de chaque : quatre. Il y a donc quatre MCS : ${p, q}$, ${p, ¬q}$, ${¬p, q}$, ${¬p, ¬q}$. Autre exemple : $Δ = {p, ¬p, p → q, ¬q}$. MUS : ${p, ¬p}$ et ${p, p → q, ¬q}$. MCS : ${¬p, p → q, ¬q}$, ${p, p → q}$, ${p, ¬q}$ (trois).",
        },
        {
          b: "ex",
          titre: "des MUS qui se chevauchent",
          t: [
            "Soit $Δ = {p, ¬p, p ∨ q, ¬q, ¬p ∨ r, q ∨ ¬r}$ (six clauses). Elle a quatre MUS : ${p, ¬p}$ ; ${¬p, p ∨ q, ¬q}$ ; ${p, ¬q, ¬p ∨ r, q ∨ ¬r}$ (de $p$ et $¬p ∨ r$ on tire $r$, puis $¬q$ et $r$ contredisent $q ∨ ¬r$) ; ${p ∨ q, ¬q, ¬p ∨ r, q ∨ ¬r}$ (de $p ∨ q$ et $¬q$ on tire $p$, d'où $r$, et l'on retombe sur la même contradiction). Dans chacun, retirer une formule quelconque rend l'ensemble satisfiable.",
            "Ces MUS se recoupent : ${p, ¬p}$ et ${¬p, p ∨ q, ¬q}$ partagent $¬p$ ; le premier et le troisième partagent $p$ ; le deuxième, le troisième et le quatrième partagent $¬q$. Un CoMSS doit toucher les quatre, comme ${p, ¬q}$ ou ${¬p, ¬q}$ ; ${¬p}$ seul ne suffit pas, car il laisse le troisième et le quatrième. Il y a cinq CoMSS : ${p, p ∨ q}$, ${p, ¬q}$, ${¬p, ¬q}$, ${¬p, ¬p ∨ r}$ et ${¬p, q ∨ ¬r}$, donc cinq sous-ensembles maximaux cohérents.",
          ],
        },
        {
          b: "p",
          t: "Les conséquences que Rescher et Manor (1970) tirent des MCS, existentielle (au moins un MCS) et universelle (tous les MCS), sont présentées dans le chapitre « Da Costa, Jaśkowski et les autres » de la logique « Logiques paraconsistantes » ; ce sont, dans l'ordre, les versions crédule et sceptique du chapitre « Les extensions ». Reste une troisième, qui vient directement de l'argumentation : l'**inférence argumentative** (Benferhat, Dubois et Prade, 1993) retient $φ$ quand $φ$ a un argument dans $Δ$ **et** que $¬φ$ n'en a pas. Elle est plus prudente que l'existentielle, qui peut conclure à la fois $φ$ et $¬φ$.",
        },
        {
          b: "ex",
          titre: "l'inférence argumentative",
          t: "Dans $Δ = {p, ¬p, q}$, $q$ est inférée : ⟨${q}$, $q$⟩ est un argument, et rien de cohérent n'entraîne $¬q$. En revanche $p$ ne l'est pas, ni $¬p$ : chacune a un argument, et sa négation aussi. Les MCS sont ${p, q}$ et ${¬p, q}$ : l'inférence universelle donne le même verdict ici (q est dans les deux, $p$ dans un seul).",
        },
      ],
    },
    {
      id: "aspic",
      titre: "ASPIC+ : des arguments structurés",
      blocs: [
        {
          b: "p",
          t: "Besnard et Hunter ne contiennent que de la déduction classique : tout est strict. Beaucoup de raisonnements sont **défaisables** : « les oiseaux volent » admet des exceptions. Le cadre **ASPIC+** (Prakken, « An abstract framework for argumentation with structured arguments », 2010 ; Modgil et Prakken, 2013 et 2014) unifie les deux et se branche sur Dung. On en donne l'essentiel, sans tout le formalisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une logique et sa « contrariété »", t: "Un langage de formules, et une relation de contrariété qui généralise la négation (a est contraire de b). Le cas classique : $φ$ et $¬φ$." },
            { titre: "Des règles strictes et défaisables", t: "Règle stricte (→) : si les antécédents sont acceptés, le conséquent l'est sans exception. Règle défaisable (⇒) : « normalement ». Chaque règle défaisable $r$ a un nom n(r), qu'on peut attaquer." },
            { titre: "Une base de connaissances", t: "Des axiomes (non attaquables), des prémisses ordinaires (attaquables), des hypothèses." },
            { titre: "Des arguments construits", t: "Un argument enchaîne des règles à partir de prémisses ; ses sous-arguments sont ses étapes. Il est strict si toutes ses règles le sont, défaisable sinon." },
          ],
        },
        {
          b: "rem",
          titre: "strict ou défaisable : l'idée de Nute",
          t: "Une règle **stricte** relie deux faits de façon toujours valable (« les pingouins sont des oiseaux ») ; une règle **défaisable** exprime une liaison généralement valable (« les oiseaux volent ») : une information faible, « tentative », qui peut être contrariée par une information nouvelle. Selon Donald Nute (1994), une inférence est **défaisable** quand elle peut être en quelque sorte bloquée ou rejetée.",
        },
        {
          b: "def",
          titre: "les trois attaques d'ASPIC+",
          t: [
            "**Sape** (*undermining*) : A attaque une prémisse **ordinaire** de B (non un axiome) : la conclusion de A est contraire à cette prémisse.",
            "**Réfutation** (*rebutting*) : la conclusion de A est contraire à la conclusion d'un sous-argument de B dont la dernière règle est **défaisable**.",
            "**Coupure** (*undercutting*) : la conclusion de A est contraire au **nom** n(r) d'une règle défaisable $r$ utilisée par B : A dit que cette règle ne s'applique pas ici.",
          ],
        },
        {
          b: "ex",
          titre: "Tweety et la signature",
          t: [
            "Règles défaisables : r₁ : « oiseau ⇒ vole » ; r₂ : « pingouin ⇒ ne vole pas ». Prémisses : Tweety est un oiseau, un pingouin. Arguments : A₁ (oiseau, puis r₁, donc vole) ; B₁ (pingouin, puis r₂, donc ne vole pas). Leurs conclusions sont contraires : A₁ et B₁ se **réfutent** mutuellement.",
            "Coupure : « Marc a signé le contrat ⇒ Marc est engagé » (r₃). L'argument « Marc a signé sous la contrainte, donc non n(r₃) » **coupe** r₃ sans nier que Marc ait signé.",
          ],
        },
        {
          b: "p",
          t: "Si l'on exige que les règles strictes soient fermées par **transposition** (de φ₁, …, $φ$ₙ → $ψ$ on tire φ₁, …, ¬$ψ$, …, $φ$ₙ → ¬$φ$ᵢ ; la contraposition en est le cas d'une seule prémisse), que les axiomes soient cohérents et que l'ordre de préférence soit raisonnable, ASPIC+ vérifie les **postulats de rationalité** de Caminada et Amgoud (2007) : les extensions sont fermées par les règles strictes, et leurs conclusions sont cohérentes. Avec la logique classique comme logique sous-jacente, on obtient des arguments déductifs proches de ceux de Besnard et Hunter (mais sans exiger ni la minimalité ni la cohérence du support), auxquels s'ajoutent les règles défaisables.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Argumentation fondée sur des hypothèses (ABA)", t: "Bondarenko, Dung, Kowalski et Toni (1997) : un argument est une dérivation à partir d'hypothèses, et une attaque vise une hypothèse par un argument qui en dérive le contraire. Les sémantiques de Dung s'y appliquent. Le système est développé, sous le nom de BDKT, au chapitre « Calculer les arguments », section « Quatre familles de systèmes »." },
            { titre: "Programmation logique défaisable (DeLP)", t: "Simari et Loui (1992), García et Simari (2004) : des règles strictes et défaisables en programmation logique, des arguments comparés par spécificité, et un arbre de dialectique marqué U / D, comme les arbres de Besnard et Hunter (détails au chapitre « Calculer les arguments »)." },
            { titre: "Pollock", t: "John Pollock (1987, 1995) : l'origine des défaiseurs réfutants (*rebutting*) et coupants (*undercutting*), dans un système de raisonnement défaisable implémenté (OSCAR)." },
          ],
        },
      ],
    },
    {
      id: "preferences",
      titre: "Les préférences",
      blocs: [
        {
          b: "p",
          t: "Rappel : avec un **préordre de préférence** ⪰ sur les arguments, une attaque de A sur B ne devient une **défaite** que si B n'est pas strictement préféré à A, et un argument strictement préféré à tous ses attaquants **se défend** seul (Amgoud et Cayrol, 2002). La définition, ses exemples et son défaut (une défaite qui efface une attaque) sont au chapitre « Au-delà de Dung : soutien, valeurs, poids », section « Préférences, et attaques sur les attaques ». Ce qui est propre à l'argumentation structurée, c'est **d'où** viennent les préférences et **quelles** attaques elles filtrent.",
        },
        {
          b: "def",
          titre: "les préférences dans ASPIC+",
          t: "Modgil et Prakken (2013) ajustent la défaite pour ASPIC+. Une **coupure** réussit toujours, quelles que soient les préférences : elle dit qu'une règle ne s'applique pas, ce qui ne se compare pas. Une **réfutation** ou une **sape** fondée sur une contradiction réussit seulement si l'attaquant n'est pas strictement moins fort que le sous-argument qu'il vise. Les préférences entre arguments se calculent à partir de préférences entre règles et entre prémisses, par l'un des deux principes ci-dessous.",
        },
        {
          b: "dung",
          cadre: cad("ab", "ba"),
          titre: "Tweety, avec la préférence pour le plus spécifique",
          legende: "Le graphe dessiné est celui des défaites. Sans préférence, a (« Tweety vole ») et b (« Tweety ne vole pas ») s'attaquent mutuellement. En préférant l'argument le plus spécifique (b, puisque pingouin est plus précis qu'oiseau), seule l'attaque de b sur a devient une défaite : l'unique extension est {b}.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dernier maillon", t: "On compare les dernières règles utilisées par les arguments." },
            { titre: "Maillon le plus faible", t: "On compare les règles ou prémisses les plus faibles : un argument vaut ce que vaut son plus faible maillon (version élitiste) ou l'ensemble de ses maillons (version démocratique)." },
          ],
        },
      ],
    },
    {
      id: "raddaoui",
      titre: "Les travaux de Raddaoui (2013)",
      blocs: [
        {
          b: "p",
          t: "Badran Raddaoui a soutenu à l'université d'Artois, en 2013, la thèse « Contributions aux approches logiques de l'argumentation en intelligence artificielle » (dirigée par Philippe Besnard et Éric Grégoire). Elle apporte trois contributions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Calculer les arguments par les MUS", t: "Le théorème de la section précédente suppose une négation de $φ$ qui reste une seule formule ; en passant à la forme clausale, $¬φ$ devient un ensemble de clauses et le test de minimalité demande un soin particulier (un MUS contenant une clause de $¬φ$ ne suffit pas, il faut encore une condition de minimalité sur l'ensemble des clauses). Deux algorithmes, l'un pour un argument, l'autre pour un arbre complet, s'appuient sur un solveur de MUS (HYCAM) ; ils sont exponentiels au pire mais praticables sur de nombreuses instances SAT. Tout cela est développé au chapitre « Calculer les arguments »." },
            { titre: "Conflits sans contradiction", t: "Deux affirmations peuvent s'opposer sans que leur conjonction soit inconsistante : dans une logique conditionnelle, « normalement, si a alors c » et « normalement, si a et g alors non c » sont compatibles (elles se comportent comme une règle et son exception) ; dans une logique modale, « il est possible que le magasin soit ouvert » est compatible avec « il est fermé ». La thèse définit une relation de **contrariété** plus fine que la contradiction et reconstruit arguments, undercuts et arbres dessus (logique conditionnelle MP, logique modale K) : c'est le chapitre « Conflits sans contradiction »." },
            { titre: "Argumentation avec ressources", t: "Dans une logique de ressources légère (la logique « consommatrice » CL), une prémisse ne se réutilise pas : avec une seule pièce e et deux règles « e donne du pain », « e donne du riz », on obtient « pain ou riz » mais pas « pain et riz ». Sans contraction ni coupure, les arguments et les undercuts doivent tenir compte du nombre d'exemplaires. La logique CL est présentée au chapitre « Logiques de ressources » de la logique « Logiques de la pertinence », son argumentation à la fin de « Conflits sans contradiction »." },
          ],
        },
        {
          b: "rem",
          titre: "complexité",
          t: "Reconnaître qu'un ensemble de clauses est un MUS est DP-complet (Papadimitriou et Wolfe, 1988) : il faut vérifier à la fois qu'il est insatisfiable (un problème de coNP) et que chaque sous-ensemble obtenu en retirant une clause est satisfiable (un problème de NP). Reconnaître qu'un couple ⟨$Γ$, $φ$⟩ est un argument est lui aussi DP-complet (Parsons, Wooldridge et Amgoud, 2003) : la cohérence de $Γ$ et sa minimalité (chaque retrait d'une formule fait perdre $φ$) se testent dans NP, la déduction $Γ ⊢ φ$ dans coNP. La thèse de Raddaoui classe ce problème dans P^NP (P avec un oracle NP) : c'est vrai, mais trop large, puisque DP est contenu dans P^NP. Décider s'il existe un argument pour une conclusion est Σ₂ᴾ-complet ; décider si une formule est justifiée dans le jugement par arbres est PSPACE-complet (Hirsch et Gorogiannis, 2010). Le nombre de MUS peut être exponentiel : deux MUS distincts ne sont jamais emboîtés (sinon le plus grand ne serait pas minimal), donc la famille des MUS est une antichaîne de parties de la base ; d'après le théorème de Sperner, une antichaîne de parties d'un ensemble à n éléments en compte au plus « n parmi ⌊n/2⌋ », et la littérature sur les MUS exhibe des bases de n clauses qui atteignent cette borne. Énumérer tous les MUS n'est donc pas praticable dans le pire cas. Décider si une clause donnée appartient à au moins un MUS est Σ₂ᴾ-difficile (Eiter et Gottlob, 2002), donc plus dur que les tests ordinaires de NP ou de coNP. Enfin Creignou, Egly, Schmidt et leurs co-auteurs ont classé la complexité de quatre problèmes (existence d'un support, validité d'un couple comme argument, pertinence d'une formule pour un argument, substituabilité de deux arguments) quand les formules se restreignent à une classe de connecteurs booléens de la classification de Post : la complexité change avec la classe, et certains fragments sont faciles.",
        },
        {
          b: "rem",
          titre: "ce que la thèse ne traite pas",
          t: "La thèse couvre trois étapes du processus argumentatif : la définition de l'argument, celle des conflits, la collecte des arguments et contre-arguments en arbres. Elle ne propose pas de nouvelle sémantique d'évaluation : elle reprend l'étiquetage U / D de Pollock et de García et Simari. C'est une limite à garder en tête quand on compare avec les sémantiques de Dung.",
        },
        {
          b: "rem",
          titre: "perspectives : mesurer l'incohérence, repérer les formules libres",
          t: [
            "Deux familles de **mesures d'incohérence** répondent à « combien cette base est-elle incohérente ? ». La première compte ou pondère les MUS (Hunter et Konieczny, 2010, dont la valeur de Shapley répartit la responsabilité de l'incohérence entre les formules ; Grant et Hunter, 2011 ; Mu et al., 2011 ; Xiao et Ma, 2012). La seconde mesure la part du langage touchée par la contradiction, souvent à l'aide d'une logique paraconsistante où une base incohérente a des modèles (Oller, 2004 ; Grant et Hunter, 2008 ; Ma et al., 2011). Jabbour et Raddaoui (2013) proposent une mesure fondée sur les preuves minimales : elle évalue la contribution de chaque formule à l'incohérence, puis le degré de la base, plus finement que les mesures par MUS (une formule peut figurer dans un MUS sans y contribuer autant qu'une autre).",
            "Une formule de la base est **libre** quand aucun des arguments en sa faveur n'est attaqué : on peut l'adopter sans risque, par opposition aux formules **conflictuelles**. Pour une formule cohérente prise seule, être libre entraîne n'appartenir à aucun MUS (si $φ$ est dans un MUS $Θ$ de deux formules ou plus, ⟨$Θ'$, $¬φ$⟩, avec $Θ'$ égal à $Θ$ privé de $φ$, attaque ⟨${φ}$, $φ$⟩). La réciproque est fausse : dans ${p, ¬p, p ∨ q}$, la formule $p ∨ q$ n'est dans aucun MUS, mais ⟨${p}$, $p ∨ q$⟩ est attaqué par ⟨${¬p}$, $¬p$⟩ : elle n'est pas libre. Le degré d'incohérence d'une formule pourrait guider le choix des arguments acceptables.",
          ],
        },
        {
          b: "histoire",
          titre: "pour aller plus loin",
          t: [
            "**Fondations** : Pollock (1987, 1992, 1994) pour le raisonnement défaisable et ses deux attaques, la réfutation de la conclusion et la coupure du lien entre support et conclusion ; Simari et Loui (1992) ; Dung (1993, 1995) pour le cadre abstrait ; Bondarenko, Dung, Kowalski et Toni (1997) ; Amgoud et Cayrol (2002).",
            "**Argumentation déductive** : Besnard et Hunter (2001, puis *Elements of Argumentation*, MIT Press, 2008) ; Besnard, Grégoire, Piette et Raddaoui (2010 à 2013). **Synthèses** sur la variété des attaques : Chesñevar, Maguitman et Loui (2000, « Logical models of argument ») et Prakken et Vreeswijk (2002, dans le *Handbook of Philosophical Logic*). Malgré la diversité des noms, deux attaques sont partout : contre la conclusion (rebuttal) et contre le lien entre support et conclusion (undercut, au sens de Pollock).",
            "**Du déductif à l'abstrait** : Wooldridge, Dunne et Parsons (2006). **Calcul et complexité** : Parsons, Wooldridge et Amgoud (2003) ; Efstathiou et Hunter (2008, 2011) ; Hirsch et Gorogiannis (2010) ; Creignou et al. (2010-2011). **Ressources** : Rotstein, Oren et Norman (2011) ; Besnard et al. (2012, 2013).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Argument de Besnard et Hunter : ⟨$Γ$, $φ$⟩, $Γ ⊆ Δ$ cohérent, $Γ ⊢ φ$, minimal. ⟨$Γ$, $φ$⟩ est un argument ssi $¬φ ∉ Γ$ et $Γ ∪ {¬φ}$ est un MUS de $Δ ∪ {¬φ}$.",
            "Rebuttal : conclusions contradictoires (symétrique). Defeater : conclusion qui nie une partie du support. Undercut : sa conclusion est cette négation ; canonique : sur tout le support.",
            "Arbre argumentatif : fils = undercuts canoniques qui apportent du neuf ; U/D ; justifié = racine U.",
            "MCS : cohérent maximal ; CoMSS = hitting sets minimaux des MUS. Inférences existentielle (crédule), universelle (sceptique) et argumentative ($φ$ a un argument, $¬φ$ n'en a pas).",
            "Plus conservatif : $Γ ⊆ Γ'$ et $φ' ⊢ φ$ (préordre) ; équivalents : supports équivalents et conclusions équivalentes. Defeater et undercut conservatifs maximaux : l'undercut conservatif maximal nie la conjonction de tout le support ; canonique : ordre fixé ; on peut se limiter aux undercuts.",
            "Mesurer un arbre : catégoriseur (h, b, c), puis accumulateur ; balance positive : $φ$ domine. Juger un argument seul (U / D) n'est pas juger des ensembles (Dung).",
            "ASPIC+ : règles strictes et défaisables ; sape, réfutation, coupure ; préférences = de l'attaque à la défaite.",
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("v1", 1, ["incoherence"], "Que peut-on conclure d'une base classique incohérente ?", [
      o("N'importe quelle formule : c'est l'explosion.", "Dans une base sans modèle, toute formule est conséquence, rien n'est discriminant.", true),
      o("Rien du tout.", "Au contraire, on peut tout conclure : la déduction n'est pas informative."),
      o("Seulement les tautologies.", "Les tautologies sont toujours conséquences, mais pas seulement."),
    ]),
    sta("v2", 1, ["conditions", "argument-bh"], "p ∧ (p → q)", "La conjonction n'est pas contradictoire : le support ${p, p → q}$ est cohérent."),
    sta("v3", 1, ["conditions"], "p ∧ (p → q) ∧ ¬q", "La conjonction est contradictoire : un support de cette forme est incohérent, donc ne peut fonder un argument."),
    val("v4", 1, ["argument-bh"], ["p", "p → q"], "q", "Le support ${p, p → q}$ entraîne $q$ : c'est la condition de déduction d'un argument."),
    val("v5", 1, ["argument-bh", "conditions"], ["p → q"], "q", "Faux : ${p → q}$ n'entraîne pas $q$ ; ⟨${p → q}$, $q$⟩ n'est donc pas un argument."),
    vf("v6", 1, ["argument-bh"], "Dans la théorie de Besnard et Hunter, le support d'un argument est un sous-ensemble de la base.", true, "Un argument est un couple ⟨$Γ$, $φ$⟩ avec $Γ ⊆ Δ$ : les arguments sont construits à partir de la base."),
    qcm("v7", 2, ["conditions"], "Pourquoi ⟨${p, p → q, r}$, $q$⟩ n'est-il pas un argument dans $Δ = {p, p → q, ¬q, r}$ ?", [
      o("Le support n'est pas minimal : $r$ est inutile.", "Le sous-ensemble ${p, p → q}$ entraîne déjà $q$.", true),
      o("Le support est incohérent.", "${p, p → q, r}$ est cohérent."),
      o("Le support n'entraîne pas $q$.", "Il entraîne $q$, par modus ponens."),
    ]),
    qcm("v8", 2, ["conditions"], "Pourquoi ⟨${p, ¬p}$, $q$⟩ n'est-il pas un argument ?", [
      o("Le support est incohérent : il entraînerait n'importe quoi.", "La condition de cohérence est là pour écarter ces pseudo-arguments.", true),
      o("Parce que $q$ n'est pas dans la base.", "La conclusion n'a pas à figurer dans la base."),
      o("Parce que le support a deux éléments.", "La taille n'est pas en cause."),
    ]),
    sta("v9", 2, ["conditions"], "¬p ∧ (¬p → q) ∧ p", "Le support ${¬p, ¬p → q, p}$ est contradictoire."),
    {
      id: "v10",
      niveau: 2,
      notions: ["rebuttal"],
      type: "equivalence",
      a: "¬(p → q)",
      b: "p ∧ ¬q",
      explication: "Les deux formules sont équivalentes : ⟨${p, ¬q}$, $¬(p → q)$⟩ est un argument qui réfute (rebuttal) tout argument de conclusion $p → q$.",
    },
    val("v11", 2, ["undercut-bh"], ["¬q"], "¬(p ∧ (p → q))", "Un argument de support ${¬q}$ a pour conclusion $¬(p ∧ (p → q))$ : c'est l'undercut canonique de ⟨${p, p → q}$, $q$⟩."),
    qcm("v12", 2, ["rebuttal"], "Qu'est-ce qu'un rebuttal d'un argument ⟨$Γ$, $φ$⟩ ?", [
      o("Un argument dont la conclusion est équivalente à $¬φ$.", "Les deux conclusions se contredisent ; la relation est symétrique.", true),
      o("Un argument dont la conclusion nie une prémisse de $Γ$.", "C'est un defeater, éventuellement un undercut."),
      o("Un argument de support $Γ$.", "Un rebuttal a en général un support différent."),
    ]),
    qcm("v13", 2, ["undercut-bh", "arbre"], "Dans un arbre argumentatif, que sont les fils d'un nœud ?", [
      o("Des undercuts canoniques de ce nœud qui apportent au moins une formule nouvelle.", "La condition anti-boucle évite de reprendre des arguments déjà vus.", true),
      o("Des rebuttals quelconques.", "Les arbres n'utilisent que les undercuts canoniques."),
      o("Des arguments qui ont le même support.", "Ils ne seraient pas des attaques."),
    ]),
    qcm("v14", 2, ["arbre"], "Comment juge-t-on un nœud d'un arbre argumentatif ?", [
      o("Une feuille est U ; un nœud est D s'il a un fils U, sinon U.", "C'est le marquage de García et Simari, repris par Besnard et Hunter.", true),
      o("Un nœud est U s'il a au moins un fils.", "Il faut regarder le statut des fils, pas leur nombre."),
      o("Un nœud est D s'il a au moins un fils D.", "C'est l'inverse : un fils D n'attaque plus efficacement."),
    ]),
    nb("v15", 2, ["mcs", "mus-arg"], "Combien de sous-ensembles minimaux incohérents (MUS) la base ${p, ¬p, q, ¬q}$ possède-t-elle ?", 2, "${p, ¬p}$ et ${q, ¬q}$ ; toute autre partie incohérente en contient un."),
    nb("v16", 2, ["mcs"], "Combien de sous-ensembles maximaux cohérents la base ${p, ¬p, q, ¬q}$ possède-t-elle ?", 4, "On choisit un représentant dans chaque MUS : 2 × 2 = 4."),
    nb("v17", 3, ["mcs"], "Combien de sous-ensembles maximaux cohérents la base ${p, p → q, ¬q}$ possède-t-elle ?", 3, "Son seul MUS est elle-même ; on retire l'une des trois formules."),
    nb("v18", 3, ["mcs"], "Combien de MCS la base ${p, ¬p, p → q, ¬q}$ possède-t-elle ?", 3, "MUS : ${p, ¬p}$ et ${p, p → q, ¬q}$. Hitting sets minimaux : ${p}$, ${¬p, p → q}$, ${¬p, ¬q}$. D'où trois MCS."),
    nb("v19", 3, ["mus-arg", "mcs"], "Combien de MUS la base ${p, ¬p, p → q, ¬q}$ possède-t-elle ?", 2, "${p, ¬p}$ et ${p, p → q, ¬q}$."),
    vf("v20", 3, ["mus-arg"], "Pour $Γ ⊆ Δ$ avec $¬φ ∉ Γ$, ⟨$Γ$, $φ$⟩ est un argument de $Δ$ si et seulement si $Γ ∪ {¬φ}$ est un sous-ensemble minimal incohérent de $Δ ∪ {¬φ}$.", true, "Les deux conditions (déduction et minimalité) se traduisent par l'incohérence minimale avec $¬φ$ ; la cohérence de $Γ$ en est un sous-produit."),
    vf("v21", 3, ["conservatif"], "L'argument ⟨$∅$, $⊤$⟩ est plus conservatif que tout argument.", true, "Son support est inclus dans tous, et sa conclusion est entraînée par toute conclusion."),
    qcm("v22", 3, ["rebuttal", "undercut-bh"], "A₃ = ⟨${p → q, ¬q}$, $¬p$⟩ et A₁ = ⟨${p, p → q}$, $q$⟩. Quelle relation de A₃ vers A₁ ?", [
      o("Defeater, sans être un rebuttal : $¬p$ nie la prémisse $p$, mais n'est pas équivalente à $¬q$.", "$¬p ⊢ ¬p$, qui nie une partie du support de A₁.", true),
      o("Rebuttal : les conclusions se contredisent.", "Les conclusions sont $¬p$ et $q$ ; elles ne se contredisent pas."),
      o("Aucune attaque.", "A₃ nie la prémisse $p$ de A₁."),
    ]),
    qcm("v23", 3, ["inference-mcs"], "Dans la base ${p, ¬p, q, ¬q}$, la formule $p$ est :", [
      o("conséquence de certains MCS seulement (existentielle, pas universelle).", "Elle est dans ${p, q}$ et ${p, ¬q}$, pas dans les deux autres.", true),
      o("conséquence de tous les MCS.", "Elle est niée dans ${¬p, q}$ et ${¬p, ¬q}$."),
      o("conséquence d'aucun MCS.", "Elle est conséquence de ${p, q}$."),
    ]),
    qcm("v24", 3, ["inference-mcs"], "Dans la base ${p, ¬p, q}$, laquelle de ces formules est inférée au sens argumentatif ($φ$ a un argument et $¬φ$ n'en a pas) ?", [
      o("q.", "⟨${q}$, $q$⟩ est un argument ; aucun sous-ensemble cohérent de la base n'entraîne $¬q$.", true),
      o("p.", "p a un argument, mais $¬p$ aussi (⟨${¬p}$, $¬p$⟩) : elle est contestée."),
      o("$¬q$.", "Aucun sous-ensemble cohérent n'entraîne $¬q$ : elle n'a pas d'argument."),
    ]),
    dg("v25", 3, ["dung-lien"], base, "stable"),
    acc("v26", 3, ["dung-lien", "inference-mcs"], base, "b", "preferee", "credule"),
    acc("v27", 3, ["dung-lien", "inference-mcs"], base, "b", "preferee", "sceptique"),
    {
      id: "v28",
      niveau: 3,
      notions: ["argument-bh", "conditions"],
      type: "formaliser",
      phrase: "Il pleut, et s'il pleut la route est mouillée, mais la route n'est pas mouillée.",
      dictionnaire: { p: "il pleut", q: "la route est mouillée" },
      attendue: "p ∧ (p → q) ∧ ¬q",
    },
    qcm("v29", 4, ["arbre"], "Dans $Δ = {p, p → q, ¬q}$, l'arbre argumentatif complet pour $q$ a pour racine ⟨${p, p → q}$, $q$⟩. Que vaut le jugement ?", [
      o("La racine est D : son unique fils ⟨${¬q}$, $¬(p ∧ (p → q))$⟩ est une feuille U. $q$ n'est pas justifiée.", "Un nœud est D dès qu'il a un fils U.", true),
      o("La racine est U : la base contient $p$ et $p → q$.", "L'existence d'attaquants compte même si la base est cohérente en partie."),
      o("L'arbre est infini.", "La condition anti-boucle le rend fini."),
    ]),
    vf("v30", 4, ["undercut-bh"], "Si $Δ$ est cohérente, aucun argument de $Δ$ n'a d'undercut.", true, "Un undercut ⟨Σ, ¬∧$Γ'$⟩ donnerait un ensemble Σ ∪ $Γ' ⊆ Δ$ incohérent."),
    qcm("v31", 4, ["aspic"], "Dans ASPIC+, qu'attaque une coupure (undercutting) ?", [
      o("L'application d'une règle défaisable, désignée par son nom.", "Sa conclusion est contraire à n(r) : on dit que la règle ne vaut pas ici.", true),
      o("La conclusion d'un sous-argument.", "C'est la réfutation."),
      o("Un axiome.", "Les axiomes ne sont pas attaquables."),
    ]),
    vf("v32", 4, ["aspic"], "Dans ASPIC+, on ne peut pas attaquer une prémisse qui est un axiome.", true, "Seules les prémisses ordinaires et les hypothèses sont attaquables ; les axiomes sont tenus pour certains."),
    qcm("v33", 4, ["preferences"], "Que devient une attaque de A sur B si B est strictement préféré à A ?", [
      o("Elle n'est pas une défaite.", "L'attaque ne réussit pas contre un argument plus fort.", true),
      o("Elle devient une défaite mutuelle.", "Rien de tel."),
      o("Elle est supprimée définitivement du cadre.", "On l'enregistre toujours comme attaque, mais on ne la compte pas comme défaite."),
    ]),
    dg("v34", 4, ["preferences", "aspic"], cad("ab", "ba"), "base"),
    qcm("v35", 4, ["dung-lien"], "Dans le cadre de la base ${p, p → q, ¬q}$ (a, b, c, d), combien d'extensions stables ?", [
      o("Trois : {a}, {b, c}, {b, d}.", "Elles correspondent aux trois MCS de la base.", true),
      o("Une seule, qui contient tous les arguments.", "Les arguments s'attaquent entre eux."),
      o("Aucune.", "Il y en a trois : chaque façon de restaurer la cohérence de la base donne une extension stable."),
    ]),
    qcm("v36", 5, ["raddaoui"], "Que cherche à capturer la notion de contrariété de Raddaoui en logique conditionnelle ?", [
      o("Des conflits qui ne sont pas des contradictions : deux conditionnels compatibles s'opposent comme règle et exception.", "Ainsi « si a alors c » et « si a et g alors non c » peuvent coexister dans la logique tout en entrant en conflit.", true),
      o("Une forme de négation plus forte que la négation classique.", "La contrariété ne remplace pas la négation : elle sert à dire quand un argument en attaque un autre sans que leurs formules se contredisent."),
      o("Une preuve que la logique conditionnelle est incohérente.", "Elle est cohérente."),
    ]),
    qcm("v37", 5, ["raddaoui", "complexite-d"], "Pourquoi les algorithmes de calcul d'arguments par les MUS sont-ils exponentiels dans le pire cas ?", [
      o("Le nombre de MUS peut être exponentiel en la taille de la base.", "Il peut atteindre un nombre binomial en n/2 pour n formules.", true),
      o("Parce que la logique propositionnelle est indécidable.", "Elle est décidable (SAT est NP-complet)."),
      o("Parce que les arbres argumentatifs sont infinis.", "Ils sont finis."),
    ]),
    qcm("v38", 5, ["raddaoui"], "Dans la logique de ressources CL, avec une pièce e et les règles « e donne du pain » et « e donne du riz », que peut-on obtenir ?", [
      o("« pain ou riz », mais pas « pain et riz ».", "La prémisse e ne se réutilise pas : elle est consommée.", true),
      o("« pain et riz », comme en logique classique.", "Ce serait réutiliser e."),
      o("Rien.", "Chacune des règles s'applique une fois."),
    ]),
    vf("v39", 5, ["complexite-d"], "Décider si une formule est justifiée au sens du jugement par arbres argumentatifs est PSPACE-complet.", true, "Résultat de Hirsch et Gorogiannis (2010) pour l'argumentation propositionnelle."),
    val("v41", 1, ["incoherence"], ["p", "¬p"], "q", "Valide : une base incohérente entraîne toute formule (explosion), ce qui la rend inutilisable par la déduction seule."),
    vf("v42", 2, ["incoherence"], "Dans la théorie de Besnard et Hunter, ajouter une formule à la base peut retirer un argument existant.", false, "La construction des arguments est monotone : de nouveaux arguments apparaissent, aucun ne disparaît. C'est l'évaluation (qui tient) qui est non monotone."),
    vf("v43", 3, ["conservatif"], "Deux arguments de même support et de conclusions équivalentes sont considérés comme équivalents.", true, "On compte les arguments à équivalence près, sinon il y en aurait une infinité."),
    vf("v44", 4, ["conservatif"], "⟨${p}$, $p$⟩ est plus conservatif que ⟨${p, p → q}$, $q$⟩.", false, "Il faudrait $Γ ⊆ Γ'$ (vrai : ${p} ⊆ {p, p → q}$) et que la conclusion de l'autre argument entraîne celle-ci : or $q$ n'entraîne pas $p$. Et ⟨${p, p → q}$, $q$⟩ n'est pas plus conservatif que ⟨${p}$, $p$⟩ : son support n'est pas inclus dans ${p}$."),
    qcm("v45", 2, ["premisses-implicites", "argument-bh"], "On formalise « Ce nombre est pair, donc il n'est pas impair » avec $p$ : « x est pair » et $q$ : « x est impair ». Quel argument de Besnard et Hunter est fidèle au raisonnement ?", [
      o("⟨${p, p → ¬q}$, $¬q$⟩ : la prémisse tacite « un nombre pair n'est pas impair » est écrite.", "Le support est cohérent, entraîne $¬q$ et est minimal : $p$ seule ne suffit pas, ni $p → ¬q$ seule.", true),
      o("⟨${p}$, $¬q$⟩.", "Ce n'est pas un argument : ${p}$ n'entraîne pas $¬q$ ; le raisonnement repose sur une prémisse cachée."),
      o("⟨${p, ¬q}$, $¬q$⟩.", "Le support n'est pas minimal (${¬q}$ suffit) et surtout il suppose déjà ce qu'on veut conclure."),
    ]),
    val("v46", 2, ["premisses-implicites"], ["p"], "¬q", "Invalide : le support ${p}$ n'entraîne pas $¬q$ (contre-modèle : $p$ et $q$ vraies). Il faut expliciter la prémisse $p → ¬q$ pour que la condition de déduction soit remplie."),
    vf("v47", 3, ["premisses-implicites"], "La condition de déduction d'un argument de Besnard et Hunter autorise à laisser dans l'ombre une prémisse évidente.", false, "Le support doit entraîner la conclusion : toute prémisse nécessaire y figure. C'est un avantage, car l'adversaire peut ainsi contester la prémisse cachée."),
    vf("v48", 4, ["variantes"], "Si ⟨$Γ$, $φ$⟩ est un argument et si $Γ ⊢ φ → ψ$, alors ⟨$Γ$, $ψ$⟩ est un argument.", false, "Avec $Γ = {p ↔ q, q}$, ⟨$Γ$, $p$⟩ est un argument et $Γ ⊢ p → q$, mais ⟨$Γ$, $q$⟩ n'en est pas un : ${q}$ suffit déjà. Il faut aussi que $q → p$ soit valide."),
    vf("v49", 4, ["variantes"], "Si ⟨${p ∧ q}$, $p$⟩ est un argument, alors ⟨${p, q}$, $p$⟩ en est un.", false, "La réciproque du théorème sur la forme du support est fausse : ${p}$ suffit à entraîner $p$, le support ${p, q}$ n'est pas minimal."),
    vf("v50", 3, ["variantes"], "Si ⟨$Γ$, $φ$⟩ est un argument, remplacer dans $Γ$ la formule $p ∨ q$ par $¬(¬p ∧ ¬q)$ (qui lui est équivalente) laisse un argument, pourvu que le nouveau support reste dans la base.", true, "Cohérence, déduction et minimalité ne dépendent que des classes d'équivalence logique des formules du support."),
    vf("v51", 4, ["variantes"], "⟨${p ∧ s, p ∧ q ∧ ¬r}$, $p$⟩ n'est pas un argument.", true, "Le support n'est pas minimal : $p ∧ s$ entraîne déjà $p$. Remplacer des formules par des formules plus fortes ne conserve pas la minimalité."),
    vf("v52", 3, ["conservatif"], "⟨${p}$, $p ∨ q$⟩ est strictement plus conservatif que ⟨${p}$, $¬p → q$⟩.", false, "Les conclusions $p ∨ q$ et $¬p → q$ sont équivalentes, les supports sont égaux : chacun est plus conservatif que l'autre, donc aucun ne l'est strictement."),
    qcm("v53", 3, ["conservatif"], "Soient A = ⟨${p}$, $p ∨ q$⟩ et C = ⟨${p, ¬p ∨ q}$, $p ∧ q$⟩. Que dire de A et C ?", [
      o("A est strictement plus conservatif que C.", "${p} ⊆ {p, ¬p ∨ q}$ et $p ∧ q ⊢ p ∨ q$, mais la réciproque est fausse sur les deux plans.", true),
      o("C est plus conservatif que A.", "Il faudrait que le support de C soit inclus dans celui de A : ${p, ¬p ∨ q}$ n'est pas inclus dans ${p}$."),
      o("A et C sont équivalents.", "Leurs supports ne sont pas équivalents (${p}$ n'entraîne pas $¬p ∨ q$) et leurs conclusions non plus."),
    ]),
    qcm("v54", 4, ["conservatif"], "Dans $Δ = {¬p ∧ q, ¬p ∨ q, ¬p ↔ q}$, que dire de ⟨${¬p ∧ q}$, $¬p ∧ q$⟩ et ⟨${¬p ↔ q, ¬p ∨ q}$, $¬p ∧ q$⟩ ?", [
      o("Ils sont équivalents, mais aucun n'est plus conservatif que l'autre.", "Les supports sont équivalents (leurs modèles communs se réduisent à $¬p ∧ q$) et non inclus l'un dans l'autre.", true),
      o("Le premier est strictement plus conservatif que le second.", "Il faudrait ${¬p ∧ q} ⊆ {¬p ↔ q, ¬p ∨ q}$, ce qui est faux : ce sont des formules différentes."),
      o("Le second n'est pas un argument.", "Son support est cohérent, entraîne $¬p ∧ q$, et ni $¬p ↔ q$ ni $¬p ∨ q$ ne suffit seule : il est minimal."),
    ]),
    vf("v55", 4, ["conservatif"], "Deux arguments équivalents sont toujours chacun plus conservatif que l'autre.", false, "Contre-exemple : ⟨${¬p ∧ q}$, $¬p ∧ q$⟩ et ⟨${¬p ↔ q, ¬p ∨ q}$, $¬p ∧ q$⟩ sont équivalents, mais leurs supports ne sont pas inclus l'un dans l'autre."),
    vf("v56", 4, ["conservatif"], "La relation « plus conservatif que » est antisymétrique : deux arguments plus conservatifs l'un que l'autre sont identiques.", false, "⟨${p}$, $p ∨ q$⟩ et ⟨${p}$, $¬p → q$⟩ sont deux couples distincts (leurs conclusions s'écrivent différemment), et pourtant chacun est plus conservatif que l'autre : c'est un préordre, pas un ordre."),
    qcm("v57", 3, ["pollock-ac", "undercut-bh"], "Soient A₁ = ⟨${p, p → q}$, $p ∧ q$⟩, A₂ = ⟨${¬p}$, $¬p ∨ ¬q$⟩ et A₃ = ⟨${¬p}$, $¬p$⟩. Lequel est un undercut de A₁ au sens d'Amgoud et Cayrol (négation d'une seule raison du support) ?", [
      o("A₃ : sa conclusion $¬p$ est la négation de la raison $p$.", "Chez Amgoud et Cayrol, on nie une raison prise isolément.", true),
      o("A₂ : sa conclusion nie $p ∧ q$.", "$¬p ∨ ¬q$ n'est la négation ni de $p$ ni de $p → q$ : ce n'est pas un undercut au sens d'Amgoud et Cayrol (c'en est un dans la version attribuée à Pollock)."),
      o("Les deux.", "Seul A₃ nie une raison isolée."),
      o("Aucun.", "A₃ nie la raison $p$."),
    ]),
    vf("v58", 3, ["pollock-ac"], "Dans la reformulation propositionnelle attribuée à Pollock, ⟨${¬p}$, $¬p ∨ ¬q$⟩ coupe ⟨${p, p → q}$, $p ∧ q$⟩.", true, "$p ∧ (p → q)$ équivaut à $p ∧ q$, dont la négation est $¬p ∨ ¬q$ : la conclusion de l'attaquant est la négation de la conjonction de tout le support."),
    {
      id: "v59",
      niveau: 2,
      notions: ["pollock-ac"],
      type: "equivalence",
      a: "¬(p ∧ (p → q))",
      b: "¬p ∨ ¬q",
      explication: "$p ∧ (p → q)$ équivaut à $p ∧ q$, donc sa négation à $¬p ∨ ¬q$ : c'est la conclusion qu'il faut à un undercut de Pollock contre ⟨${p, p → q}$, $p ∧ q$⟩.",
    },
    qcm("v60", 3, ["independance", "rebuttal"], "Dans $Δ = {p, ¬q, ¬p, ¬p → q}$, A = ⟨${¬p, ¬p → q}$, $q$⟩. Que dire de ⟨${p}$, $p$⟩ vis-à-vis de A ?", [
      o("C'est un undercut, mais pas un rebuttal.", "$p$ est la négation de la prémisse $¬p$ ; elle n'est pas équivalente à $¬q$.", true),
      o("C'est un rebuttal, mais pas un undercut.", "Un rebuttal aurait pour conclusion $¬q$ ; c'est ⟨${¬q}$, $¬q$⟩ qui l'est."),
      o("C'est à la fois un rebuttal et un undercut.", "Cela exigerait que le support de A équivaille à sa conclusion."),
      o("Ce n'est pas une attaque.", "$p$ nie la prémisse $¬p$."),
    ]),
    vf("v61", 3, ["independance", "rebuttal"], "Tout rebuttal est un defeater, mais un defeater n'est pas toujours un rebuttal.", true, "Un rebuttal contredit la conclusion, ce qui revient à nier la conjonction du support ; un defeater peut nier une prémisse sans contredire la conclusion (⟨${p}$, $p ∨ ¬q$⟩ défait par ⟨${¬p ∧ r}$, $¬p ∧ r$⟩, sans rebuttal)."),
    qcm("v62", 4, ["independance"], "Quand un argument ⟨$Σ$, $ψ$⟩ est-il à la fois un rebuttal et un undercut de ⟨$Γ$, $φ$⟩ ?", [
      o("Quand la conjonction de $Γ$ équivaut à $φ$ et que $ψ$ est la négation de cette conjonction.", "Le rebuttal nie $φ$, l'undercut nie le support : les deux se confondent exactement quand support et conclusion s'équivalent.", true),
      o("Quand $Γ$ n'a qu'un seul élément.", "Avec ⟨${p ∧ q}$, $p$⟩ le support n'a qu'un élément, mais $¬(p ∧ q)$ n'est pas équivalente à $¬p$."),
      o("Toujours : un rebuttal est un undercut.", "Faux : ⟨${¬q}$, $¬q$⟩ est un rebuttal sans être un undercut dans l'exemple de la base ${p, ¬q, ¬p, ¬p → q}$."),
    ]),
    qcm("v63", 3, ["independance", "rebuttal"], "Soit $Δ = {p, ¬p ∧ r}$. L'argument ⟨${p}$, $p ∨ ¬q$⟩ a-t-il un defeater ? un rebuttal ?", [
      o("Un defeater (⟨${¬p ∧ r}$, $¬p ∧ r$⟩), mais aucun rebuttal.", "Un rebuttal devrait conclure $¬p ∧ q$ ; aucun sous-ensemble cohérent de $Δ$ n'entraîne $q$.", true),
      o("Un defeater et un rebuttal.", "Il n'y a pas de rebuttal : $q$ n'est conséquence d'aucun sous-ensemble cohérent."),
      o("Ni l'un ni l'autre.", "⟨${¬p ∧ r}$, $¬p ∧ r$⟩ entraîne $¬p$, négation de l'unique prémisse $p$ : c'est un defeater."),
    ]),
    vf("v64", 3, ["independance"], "Dans $Δ = {p, p → q, ¬q}$, ⟨${p}$, $p$⟩ et ⟨${p → q, ¬q}$, $¬p$⟩ sont deux arguments, et chacun est un rebuttal de l'autre.", true, "$Δ$ est lui-même un sous-ensemble minimal incohérent de trois formules : ${p → q, ¬q}$ est cohérent, entraîne $¬p$, et aucune de ses parties strictes n'y suffit ; les conclusions $p$ et $¬p$ sont contradictoires."),
    qcm("v65", 4, ["economes", "undercut-bh"], "Soit $Δ = {p, q, r, r → (¬p ∧ ¬q)}$ et A = ⟨${p, q}$, $p ∧ q$⟩. Quel est l'undercut canonique de A ?", [
      o("⟨${r, r → (¬p ∧ ¬q)}$, $¬(p ∧ q)$⟩.", "Il nie la conjonction de tout le support, avec un support minimal : conservatif maximal et canonique.", true),
      o("⟨${r, r → (¬p ∧ ¬q)}$, $¬p$⟩.", "C'est un undercut (il nie la prémisse $p$), mais il ne nie qu'une partie du support : $¬p$ entraîne $¬(p ∧ q)$, il est moins conservatif."),
      o("⟨${r}$, $¬(p ∧ q)$⟩.", "Ce n'est pas un argument : ${r}$ n'entraîne pas $¬(p ∧ q)$."),
    ]),
    vf("v66", 4, ["economes"], "Un undercut conservatif maximal d'un argument ⟨$Γ$, $φ$⟩ nie toujours la conjonction de tout le support $Γ$, jamais seulement d'une partie.", true, "Nier une partie seulement donne une conclusion plus forte, donc moins conservative : on peut alors extraire un undercut plus économe qui nie le support entier."),
    nb("v67", 4, ["economes"], "Soit $Δ = {¬p, p ∧ ¬q, q}$ et A = ⟨${p ∧ ¬q}$, $q → r$⟩. Combien A a-t-il d'undercuts canoniques ?", 2, "Ils ont pour conclusion $¬(p ∧ ¬q)$ et pour supports ${¬p}$ et ${q}$ (chacun entraîne cette négation, minimalement) ; aucun n'est plus conservatif que l'autre."),
    vf("v68", 4, ["economes"], "Dans $Δ = {¬p, p ∧ ¬q, q}$, l'undercut ⟨${¬p}$, $¬(p ∧ ¬q)$⟩ de ⟨${p ∧ ¬q}$, $q → r$⟩ est plus conservatif que ⟨${q}$, $¬(p ∧ ¬q)$⟩.", false, "Leurs supports ne sont pas inclus l'un dans l'autre : aucun des deux n'est plus conservatif que l'autre."),
    qcm("v69", 4, ["economes", "undercut-bh"], "L'énumération canonique du support ${p, ¬p ∨ q}$ de A = ⟨${p, ¬p ∨ q}$, $q$⟩ est « $p$ puis $¬p ∨ q$ ». Dans $Δ = {p, r, ¬p ∨ q, ¬r ∨ ¬p}$, lequel de ces undercuts est canonique ?", [
      o("⟨${r, ¬r ∨ ¬p}$, $¬(p ∧ (¬p ∨ q))$⟩.", "Sa conjonction suit l'ordre canonique du support entier.", true),
      o("⟨${r, ¬r ∨ ¬p}$, $¬((¬p ∨ q) ∧ p)$⟩.", "Logiquement équivalent, mais écrit dans l'ordre inverse : il n'est pas canonique."),
      o("⟨${r, ¬r ∨ ¬p}$, $¬p$⟩.", "Il ne nie que la prémisse $p$ : il n'est pas conservatif maximal."),
    ]),
    {
      id: "v70",
      niveau: 3,
      notions: ["economes"],
      type: "equivalence",
      a: "¬p",
      b: "¬(p ∧ (¬p ∨ q))",
      explication: "Non équivalentes : $p ∧ (¬p ∨ q)$ équivaut à $p ∧ q$, dont la négation $¬p ∨ ¬q$ est strictement plus faible que $¬p$. C'est pourquoi le second undercut est plus conservatif.",
    },
    qcm("v71", 3, ["incoherence-attaque"], "Si un argument ⟨$Σ$, $ψ$⟩ attaque (rebuttal, defeater ou undercut) un argument ⟨$Γ$, $φ$⟩, que peut-on dire des deux supports réunis ?", [
      o("$Σ ∪ Γ$ est incohérent.", "Dans le cadre logique, une attaque est toujours une incohérence entre les raisons des deux arguments.", true),
      o("$Σ ∪ Γ$ est cohérent mais non minimal.", "Les deux supports ne peuvent pas être pris ensemble sans contradiction."),
      o("$Σ$ est inclus dans $Γ$.", "Un attaquant a au moins une formule hors du support attaqué, sinon il serait cohérent avec lui."),
    ]),
    qcm("v72", 4, ["incoherence-attaque"], "Que dit-on de l'argumentation fondée sur une logique extensionnelle (propositionnelle, premier ordre) ?", [
      o("Ses arguments sont les conséquences des sous-ensembles cohérents et ses contre-arguments viennent des sous-ensembles incohérents : elle reformule la gestion de l'incohérence.", "Tout conflit y est une incohérence ; pour qu'elle apporte davantage, il faut des conflits qui ne soient pas des contradictions.", true),
      o("Elle gère des conflits qui ne sont pas des contradictions.", "C'est ce que permettent des logiques plus fines (conditionnelle, modale), non une logique extensionnelle."),
      o("Elle est plus expressive que toute autre logique d'argumentation.", "Au contraire, elle n'ajoute rien à la gestion de l'incohérence."),
    ]),
    qcm("v73", 3, ["defaisabilite"], "Parmi les deux voies pour expliquer qu'une conclusion tombe, laquelle suit l'argumentation formelle ?", [
      o("Garder une logique ordinaire et expliquer le retrait par la rencontre de raisons en conflit.", "On change la façon de conclure : on regarde qui l'emporte sur qui.", true),
      o("Donner au « si… alors » un sens défaisable.", "C'est l'autre voie (logique par défaut, implication préférentielle) : on change le conditionnel."),
      o("Interdire toute nouvelle prémisse une fois la conclusion tirée.", "Ce n'est ni l'une ni l'autre : on perdrait la possibilité de découvrir des exceptions."),
    ]),
    vf("v74", 2, ["defaisabilite"], "Dans la logique par défaut, on change le sens du conditionnel ; en argumentation formelle, on change la façon de conclure.", true, "Les deux voies expliquent la défaisabilité autrement : l'une dans le conditionnel, l'autre dans l'interaction entre ensembles de raisons conflictuels."),
    qcm("v75", 4, ["arbre", "undercut-bh"], "Soit $Δ = {p, q, ¬p ∨ ¬q, p → r, q → s}$ et A = ⟨${p, q, p → r, q → s}$, $r ∧ s$⟩. Quel est l'undercut canonique de A ?", [
      o("⟨${¬p ∨ ¬q}$, $¬(p ∧ q ∧ (p → r) ∧ (q → s))$⟩.", "Support minimal qui apporte la formule vraiment nouvelle $¬p ∨ ¬q$, conclusion qui nie la conjonction de tout le support.", true),
      o("⟨${p, ¬p ∨ ¬q}$, $¬q$⟩.", "C'est un undercut partiel, qui réutilise $p$ du support : il n'est pas canonique."),
      o("⟨${¬p ∨ ¬q}$, $¬q$⟩.", "Ce n'est pas un argument : ${¬p ∨ ¬q}$ n'entraîne pas $¬q$."),
    ]),
    vf("v76", 3, ["arbre"], "Sans condition d'arrêt, la discussion en faveur d'un argument peut se prolonger indéfiniment en répétant les mêmes arguments.", true, "Dans l'exemple A₁, A₂, A₃, A₄, A₃, A₄…, on tourne en rond ; la condition de nouveauté d'un arbre argumentatif l'interdit."),
    nb("v77", 4, ["arbre"], "Soit $Δ = {p, r, s, q → ¬s, p → q, r → ¬q, ¬p ∧ ¬r, ¬s}$. Combien l'argument ⟨${p, p → q}$, $p ∧ q$⟩ a-t-il d'undercuts canoniques (donc de fils dans son arbre) ?", 3, "Trois supports minimaux contredisent ${p, p → q}$ : ${s, q → ¬s}$, ${r, r → ¬q}$ et ${¬p ∧ ¬r}$."),
    qcm("v78", 4, ["arbre"], "Dans cette base, quel est le verdict sur la formule $p ∧ q$ (racine ⟨${p, p → q}$, $p ∧ q$⟩ de l'arbre complet) ?", [
      o("Rejetée : la racine est D, car l'un de ses fils, ⟨${¬p ∧ ¬r}$, ·⟩, reste U (son seul contre-argument est lui-même battu).", "Un nœud qui a au moins un fils U est D ; la formule dont la racine est D n'est pas justifiée.", true),
      o("Justifiée : la racine a trois fils, donc elle est attaquée trois fois.", "Un nombre élevé d'attaquants ne suffit pas à juger : il faut regarder leur statut."),
      o("Justifiée : la base contient $p$ et $p → q$.", "L'existence d'un support ne suffit pas, les contre-arguments comptent."),
    ]),
    vf("v79", 4, ["arbre"], "La base $Δ = {p ∧ ¬p, q}$ est incohérente, mais tous ses arbres argumentatifs sont réduits à leur racine.", true, "La seule formule en conflit, $p ∧ ¬p$, est incohérente seule : elle ne peut figurer dans aucun support d'argument. La réciproque du théorème sur les bases cohérentes exige que chaque formule de la base soit cohérente."),
    nb("v80", 3, ["structure", "arbre"], "Soit $Δ = {p, p → q, ¬q, r, r → ¬p}$. Combien de nœuds a l'arbre complet pour $¬q$ ?", 3, "La racine ⟨${¬q}$, $¬q$⟩, son fils ⟨${p, p → q}$, $¬¬q$⟩ et son petit-fils ⟨${r, r → ¬p}$, ·⟩."),
    qcm("v81", 4, ["structure", "arbre"], "Dans $Δ = {p, p → q, ¬q, r, r → ¬p}$, quel est le jugement de la structure argumentative de $q$ ?", [
      o("$q$ est rejetée et $¬q$ est justifiée.", "L'arbre de $q$ a deux feuilles U sous la racine (D) ; l'arbre de $¬q$ a une feuille U sous un fils D, donc une racine U.", true),
      o("$q$ est justifiée et $¬q$ est rejetée.", "C'est l'inverse : $q$ est attaquée par deux feuilles non battues."),
      o("Les deux sont justifiées.", "Une racine ne peut être U dans l'arbre de $q$ : elle a des fils U."),
    ]),
    vf("v82", 4, ["structure"], "Si l'un des arbres complets pour $φ$ est réduit à sa racine, il n'existe aucun argument pour $¬φ$.", true, "Un argument pour $¬φ$ serait un rebuttal de la racine, donc la racine aurait un undercut canonique et ne serait pas une feuille."),
    nb("v83", 4, ["categoriseur"], "Dans $Δ = {p, p → q, ¬q, r, r → ¬p}$, l'arbre de $q$ a une racine et deux feuilles. Calcule 6 × h(racine).", 2, "h(feuille) = 1 ; h(racine) = 1 / (1 + 1 + 1) = 1/3 ; 6 × 1/3 = 2."),
    nb("v84", 4, ["categoriseur"], "Dans la même base, l'arbre de $¬q$ a une racine, un fils et un petit-fils (une chaîne). Calcule 3 × h(racine).", 2, "h(petit-fils) = 1 ; h(fils) = 1 / (1 + 1) = 1/2 ; h(racine) = 1 / (1 + 1/2) = 2/3 ; 3 × 2/3 = 2."),
    vf("v85", 4, ["categoriseur"], "Dans cette base, le catégoriseur binaire b donne 0 à l'arbre de $q$.", true, "b donne 1 quand toutes les feuilles sont à profondeur paire ; les deux feuilles de l'arbre de $q$ sont à profondeur 1 : b vaut 0."),
    qcm("v86", 5, ["categoriseur"], "Avec la h-catégorisation ⟨[1/3], [2/3]⟩ de la formule $q$ et l'accumulateur logarithmique, que dire de la balance ?", [
      o("Elle est négative : $¬q$ domine.", "(log₁₀(4/3) ; log₁₀(5/3)) ≈ (0,125 ; 0,222), balance ≈ −0,097.", true),
      o("Elle est positive : $q$ domine.", "C'est l'arbre de $¬q$ qui vaut le plus (2/3 contre 1/3)."),
      o("Elle est nulle.", "Les valeurs accumulées diffèrent."),
    ]),
    qcm("v87", 4, ["jugement-individuel"], "Qu'est-ce qui distingue l'étiquetage U / D d'un arbre de l'acceptabilité des sémantiques de Dung ?", [
      o("U / D juge chaque argument isolément et n'a que deux statuts ; Dung juge des ensembles et dispose du statut undec.", "Un argument attaqué par deux arguments qui s'attaquent entre eux force un choix en U / D, alors que Dung le laisse indécis.", true),
      o("U / D juge des ensembles et Dung chaque argument isolément.", "C'est l'inverse."),
      o("U / D gère les cycles d'attaques mieux que Dung.", "Au contraire : un cycle y est mal traité, c'est la condition de nouveauté qui l'évite."),
    ]),
    vf("v88", 4, ["jugement-individuel"], "Dans l'étiquetage U / D, un argument attaqué par deux arguments qui s'attaquent entre eux reçoit un statut sans ambiguïté.", false, "Il n'est ni U ni D sans arbitrage : l'étiquetage binaire force un choix. Les sémantiques de Dung le laissent undec."),
    vf("v89", 4, ["mesures"], "Si une formule cohérente de la base est libre (aucun argument en sa faveur n'est attaqué), alors elle n'appartient à aucun MUS.", true, "Si elle appartenait à un MUS $Θ$, ⟨$Θ'$, $¬φ$⟩ (où $Θ'$ est $Θ$ privé de $φ$) attaquerait ⟨${φ}$, $φ$⟩."),
    qcm("v90", 5, ["mesures"], "Dans $Δ = {p, ¬p, p ∨ q}$, la formule $p ∨ q$ est-elle libre (aucun argument en sa faveur n'est attaqué) ?", [
      o("Non : ⟨${p}$, $p ∨ q$⟩ est un argument pour elle, attaqué par ⟨${¬p}$, $¬p$⟩, bien qu'elle ne soit dans aucun MUS.", "La réciproque « hors de tout MUS donc libre » est fausse : un argument peut s'appuyer sur d'autres formules.", true),
      o("Oui, car elle n'appartient à aucun MUS.", "Elle a un argument attaqué : ⟨${p}$, $p ∨ q$⟩."),
      o("Oui, car ⟨${p ∨ q}$, $p ∨ q$⟩ n'est pas attaqué.", "Il faut qu'aucun des arguments en sa faveur soit attaqué : il en existe un qui l'est."),
    ]),
    vf("v91", 4, ["mesures"], "La valeur de Shapley de Hunter et Konieczny répartit la responsabilité de l'incohérence d'une base entre ses formules.", true, "C'est une mesure d'incohérence fondée sur les MUS : elle attribue à chaque formule une part de l'incohérence."),
    vf("v92", 4, ["dualite", "mcs"], "Les MUS d'une base sont exactement les ensembles intersectants minimaux de la famille de ses CoMSS.", true, "Un ensemble rencontre tous les CoMSS ssi il n'est inclus dans aucun MCS, donc ssi il est incohérent ; les minimaux sont les MUS."),
    nb("v93", 4, ["dualite", "mcs"], "Combien de CoMSS la base ${p, ¬p, p ∨ q, ¬q, ¬p ∨ r, q ∨ ¬r}$ possède-t-elle ?", 5, "Ses quatre MUS sont ${p, ¬p}$, ${¬p, p ∨ q, ¬q}$, ${p, ¬q, ¬p ∨ r, q ∨ ¬r}$ et ${p ∨ q, ¬q, ¬p ∨ r, q ∨ ¬r}$ ; les intersectants minimaux sont ${p, p ∨ q}$, ${p, ¬q}$, ${¬p, ¬q}$, ${¬p, ¬p ∨ r}$ et ${¬p, q ∨ ¬r}$."),
    nb("v94", 4, ["mus-arg"], "Combien de MUS la base ${p, ¬p, p ∨ q, ¬q, ¬p ∨ r, q ∨ ¬r}$ possède-t-elle ?", 4, "${p, ¬p}$ ; ${¬p, p ∨ q, ¬q}$ ; ${p, ¬q, ¬p ∨ r, q ∨ ¬r}$ ; ${p ∨ q, ¬q, ¬p ∨ r, q ∨ ¬r}$ (le dernier n'est pas évident : de $p ∨ q$ et $¬q$ on tire $p$, puis $r$, qui contredit $¬q$ avec $q ∨ ¬r$)."),
    qcm("v95", 3, ["preferences"], "Les arguments a et b s'attaquent mutuellement, et a est strictement préféré à b. Quelles attaques sont des défaites ?", [
      o("Seulement celle de a sur b.", "A défait B quand B n'est pas strictement préféré à A : b n'est pas préféré à a, mais a est préféré à b.", true),
      o("Les deux.", "L'attaque de b sur a échoue : a est strictement préféré à b."),
      o("Seulement celle de b sur a.", "C'est l'inverse."),
    ]),
    qcm("v96", 4, ["preferences"], "Dans le même cadre (a et b s'attaquent, a ≻ b), quels arguments sont acceptables au sens d'Amgoud et Cayrol ?", [
      o("{a} seulement : il se défend (il est préféré à son seul attaquant), b ne se défend pas et personne ne le défend.", "Pour défendre b, il faudrait un argument qui attaque a sans que a soit préféré : or a ≻ b.", true),
      o("{a, b}.", "b est défait par a et ne se défend pas."),
      o("Aucun.", "a n'est plus attaqué efficacement : il se défend."),
    ]),
    qcm("v97", 2, ["aspic"], "Dans ASPIC+, quelle règle est stricte, quelle règle est défaisable ?", [
      o("« Les pingouins sont des oiseaux » est stricte, « les oiseaux volent » est défaisable.", "La première ne souffre pas d'exception ; la seconde est une information « tentative » qu'une information nouvelle peut contrarier.", true),
      o("Les deux sont strictes.", "« Les oiseaux volent » admet des exceptions (les pingouins)."),
      o("« Les oiseaux volent » est stricte, « les pingouins sont des oiseaux » défaisable.", "C'est l'inverse."),
    ]),
    vf("v98", 3, ["aspic"], "Selon Nute (1994), une inférence est défaisable quand elle peut être en quelque sorte bloquée ou rejetée.", true, "C'est le critère de Nute : une règle défaisable cède devant une information nouvelle."),
    vf("v99", 4, ["dung-lien"], "Dans le pont de Wooldridge, Dunne et Parsons entre arguments déductifs et cadres de Dung, A attaque B quand A est un undercut de B.", true, "L'ensemble d'arguments, muni de cette attaque, devient un cadre de Dung qu'on peut évaluer avec toutes les sémantiques."),
    vf("v100", 4, ["raddaoui"], "La thèse de Raddaoui propose une nouvelle sémantique d'évaluation pour les arguments déductifs.", false, "Elle couvre la construction des arguments, les conflits et les arbres, mais reprend l'étiquetage U / D de Pollock et de García et Simari pour l'évaluation."),
    vf("v40", 4, ["undercut-bh", "aspic"], "Le « undercut » de Besnard et Hunter coïncide avec l'*undercutting* d'ASPIC+.", false, "Chez Besnard et Hunter, il attaque une prémisse (sape, *undermining* d'ASPIC+) ; l'undercutting d'ASPIC+ attaque une règle défaisable."),
    qcm("v101", 1, ["argument-bh", "conditions"], "Le carnet de l'enquêteur contient $p$ (la voiture de Marc est devant chez lui), $p → q$ (si sa voiture est là, Marc est chez lui), $¬q$ (d'après la voisine, il n'est pas chez lui) et $r$ (il pleut). Lequel est un argument pour $q$, « Marc est chez lui » ?", [
      o("⟨${p, p → q}$, $q$⟩", "Le support est cohérent, il entraîne $q$, et aucune de ses deux notes ne suffit seule.", true),
      o("⟨${p, p → q, r}$, $q$⟩", "La note « il pleut » ne sert à rien : le support n'est pas minimal."),
      o("⟨${p → q}$, $q$⟩", "La règle seule n'entraîne pas $q$ : il faut aussi savoir que la voiture est là."),
      o("⟨${p, p → q, ¬q}$, $q$⟩", "Ce support se contredit : il entraînerait n'importe quoi, la condition de cohérence l'exclut."),
    ]),
    qcm("v103", 1, ["rebuttal", "undercut-bh"], "Contre « la voiture de Marc est devant chez lui, donc Marc est chez lui », on répond : « Marc n'est pas chez lui, la voisine l'a vu partir. » Quelle attaque est-ce ?", [
      o("Un rebuttal : la réponse contredit la conclusion.", "La conclusion attaquée est $q$, la réponse conclut $¬q$ : conclusion contre conclusion.", true),
      o("Un undercut au sens de Besnard et Hunter : la réponse nie une prémisse.", "Elle ne dit rien de la voiture ni de la règle : elle vise la conclusion."),
      o("Aucune attaque : les deux affirmations sont compatibles.", "« Marc est chez lui » et « Marc n'est pas chez lui » se contredisent."),
    ]),
    qcm("v107", 1, ["incoherence"], "Face à une base de connaissances incohérente, quelle famille de méthodes garde toutes les informations et pèse les raisons pour et contre ?", [
      o("L'argumentation.", "Elle ne jette rien : elle construit des arguments pour et contre et regarde lesquels tiennent.", true),
      o("La révision des croyances.", "Elle retire ou modifie des croyances pour retrouver la cohérence : elle ne garde pas tout."),
      o("La déduction classique sur toute la base.", "Sur une base incohérente, elle conclut n'importe quoi (explosion) : elle ne pèse rien."),
    ]),
    vf("v102", 2, ["conditions"], "Le support minimal d'un argument est toujours le plus court des supports possibles pour sa conclusion.", false, "Minimal veut dire qu'aucune partie stricte ne suffit. Dans $Δ = {p, p → q, q ∧ s}$, ⟨${q ∧ s}$, $q$⟩ et ⟨${p, p → q}$, $q$⟩ sont deux arguments, le premier d'une formule, le second de deux, et les deux supports sont minimaux."),
    qcm("v104", 2, ["arbre"], "Léa soutient une thèse (la racine). Paul l'attaque (un fils), puis Léa attaque l'objection de Paul (un petit-fils), et personne ne répond à cette réplique. Que vaut la racine au marquage U / D ?", [
      o("U : son seul fils est D, puisqu'il a lui-même un fils U.", "La feuille est U, l'objection de Paul est donc D, et la racine n'a plus de fils U.", true),
      o("D : elle a été attaquée.", "Être attaqué ne suffit pas : il faut un fils U, et l'objection de Paul est battue."),
      o("Indécise : l'arbre a deux niveaux.", "Le marquage U / D n'a que deux valeurs, sans statut indécis."),
    ]),
    qcm("v109", 3, ["pollock-ac"], "Chez Pollock lui-même, que vise un défaiseur coupant (*undercutting defeater*) ?", [
      o("Le lien entre les raisons et la conclusion : dans ce cas, les raisons ne soutiennent plus la conclusion.", "« L'objet paraît rouge, mais il est éclairé en rouge » ne nie ni l'apparence ni la couleur : il retire sa force au passage.", true),
      o("La conjonction de toutes les prémisses.", "C'est la transposition propositionnelle qu'on lui attribue, non sa notion d'origine."),
      o("Une seule prémisse.", "C'est l'undercut d'Amgoud et Cayrol, une sape."),
      o("La conclusion.", "C'est un défaiseur réfutant (*rebutting*), l'autre attaque de Pollock."),
    ]),
    qcm("v105", 4, ["complexite-d"], "Pourquoi reconnaître qu'un couple ⟨$Γ$, $φ$⟩ est un argument est-il un problème de la classe DP ?", [
      o("La cohérence et la minimalité se testent dans NP, la déduction $Γ ⊢ φ$ dans coNP : c'est une conjonction d'un test NP et d'un test coNP.", "DP est exactement la classe de ces conjonctions ; le problème y est même complet (Parsons, Wooldridge et Amgoud, 2003).", true),
      o("Parce qu'il faut examiner tous les sous-ensembles de la base.", "C'est le cas pour trouver un argument (Σ₂ᴾ), pas pour vérifier un couple donné."),
      o("Parce que la logique propositionnelle est indécidable.", "Elle est décidable ; les tests de cohérence et de déduction sont seulement coûteux."),
    ]),
    vf("v108", 4, ["conservatif"], "Pour la relation « plus conservatif que », des arguments minimaux (les moins conservatifs) n'existent que si toutes les formules de la base sont incohérentes.", false, "C'est l'énoncé erroné de la thèse de Raddaoui. Dans la base ${p}$, ⟨${p}$, $p$⟩ est minimal : aucun argument n'a un support plus grand ni une conclusion plus forte. En général, ⟨$Γ$, $χ$⟩, où $Γ$ est un support maximal et $χ$ sa conjonction, est minimal."),
    vf("v106", 5, ["dung-lien", "complexite-d"], "Selon Wooldridge, Dunne et Parsons (2006), décider si deux ensembles d'arguments déductifs sont équivalents est coNP-complet.", true, "Il faut vérifier, pour chaque argument d'un ensemble, qu'un argument équivalent figure dans l'autre, et l'équivalence de deux formules est un test coNP ; ils montrent que le problème est coNP-complet, comme celui de la maximalité d'un ensemble."),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
