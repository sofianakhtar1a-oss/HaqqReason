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
  resume: "Arguments à base logique de Besnard et Hunter (support minimal et cohérent, conclusion), réfutations et sapements, arbres argumentatifs ; sous-ensembles maximaux cohérents ; ASPIC+ ; préférences ; les travaux de Raddaoui.",
  notions: [
    { id: "incoherence", nom: "Base incohérente : explosion et non-monotonie" },
    { id: "argument-bh", nom: "Argument de Besnard et Hunter : support, conclusion" },
    { id: "conditions", nom: "Cohérence et minimalité du support" },
    { id: "mus-arg", nom: "Argument et sous-ensemble minimal incohérent" },
    { id: "conservatif", nom: "Arguments plus conservatifs, équivalents" },
    { id: "rebuttal", nom: "Rebuttal et defeater" },
    { id: "undercut-bh", nom: "Undercut et undercut canonique" },
    { id: "arbre", nom: "Arbres argumentatifs et jugement" },
    { id: "mcs", nom: "Sous-ensembles maximaux cohérents" },
    { id: "inference-mcs", nom: "Inférences à partir des sous-ensembles maximaux cohérents" },
    { id: "dung-lien", nom: "Du logique à l'abstrait : le cadre de Dung d'une base" },
    { id: "aspic", nom: "ASPIC+ : règles strictes et défaisables, trois attaques" },
    { id: "preferences", nom: "Préférences : de l'attaque à la défaite" },
    { id: "raddaoui", nom: "Les travaux de Raddaoui : calcul d'arguments, conflits sans contradiction, ressources" },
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
          b: "cartes",
          items: [
            { titre: "Sous-ensembles cohérents", t: "Rescher et Manor (1970) : raisonner à partir des sous-ensembles maximaux cohérents de la base." },
            { titre: "Révision", t: "Retirer ou modifier des croyances pour retrouver la cohérence." },
            { titre: "Argumentation", t: "Garder toute la base, construire des arguments pour et contre, et regarder lesquels tiennent." },
          ],
        },
        {
          b: "p",
          t: "Dans le cadre déductif, la **construction** des arguments est **monotone** (ajouter des formules à la base ajoute des arguments, n'en retire jamais) ; la **non-monotonie** vient de l'**évaluation** : un nouvel argument peut en attaquer un ancien et lui ôter son statut accepté. On suit ici la théorie de Philippe Besnard et Anthony Hunter (« A logic-based theory of deductive arguments », 2001 ; *Elements of Argumentation*, 2008).",
        },
      ],
    },
    {
      id: "argument",
      titre: "L'argument de Besnard et Hunter",
      blocs: [
        {
          b: "def",
          titre: "argument",
          t: "Soit $Δ$ une base. Un **argument** est un couple ⟨$Γ$, $φ$⟩ où $Γ ⊆ Δ$ (le **support**) et $φ$ est la **conclusion**, tel que : (1) $Γ$ est **cohérent** ($Γ ⊬ ⊥$) ; (2) $Γ ⊢ φ$ ; (3) $Γ$ est **minimal** : aucun sous-ensemble strict de $Γ$ n'a $φ$ pour conséquence.",
        },
        {
          b: "p",
          t: "Chaque condition écarte quelque chose. La **cohérence** empêche qu'un support incohérent soutienne n'importe quoi. La **déduction** fait de $φ$ une vraie conséquence du support. La **minimalité** écarte les informations inutiles : le support ne contient que ce qui sert.",
        },
        {
          b: "ex",
          titre: "arguments et non-arguments",
          t: [
            "Soit $Δ = {p, p → q, ¬q, r}$. ⟨${p, p → q}$, $q$⟩ est un argument pour $q$.",
            "⟨${p, p → q, r}$, $q$⟩ n'en est pas un : $r$ est superflue (minimalité). ⟨${p, ¬q, p → q}$, $q$⟩ n'en est pas un : ce support est incohérent (cohérence). ⟨${p → q}$, $q$⟩ n'en est pas un : le support n'entraîne pas $q$ (déduction).",
            "⟨${¬q}$, $¬q$⟩ est un argument ; ⟨${p, ¬q}$, $¬(p → q)$⟩ aussi : $p ∧ ¬q$ équivaut à $¬(p → q)$.",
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
          b: "def",
          titre: "arguments plus conservatifs, équivalents",
          t: "⟨$Γ$, $φ$⟩ est **plus conservatif** que ⟨$Γ'$, $φ'$⟩ quand $Γ ⊆ Γ'$ et $φ' ⊢ φ$ : on a un support plus petit pour une conclusion plus faible. L'argument ⟨$∅$, $⊤$⟩ est plus conservatif que tous. Deux arguments de même support et de conclusions équivalentes sont **équivalents**. Il y a une infinité de formules équivalentes à une conclusion : les arguments sont donc comptés **à équivalence près**.",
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
          b: "cartes",
          items: [
            { titre: "Rebuttal", t: "⟨Ψ, $ψ$⟩ est un rebuttal de ⟨$Γ$, $φ$⟩ quand $ψ$ et $¬φ$ sont équivalentes : les conclusions se contredisent. La relation est symétrique." },
            { titre: "Defeater", t: "⟨Ψ, $ψ$⟩ est un defeater quand $ψ$ entraîne la négation de la conjonction de certaines formules du support $Γ$ : ψ ⊢ ¬(γ₁ ∧ … ∧ γₙ) pour γ₁, …, γₙ ∈ Γ. Tout rebuttal est un defeater." },
            { titre: "Undercut", t: "⟨Ψ, $ψ$⟩ est un undercut quand $ψ$ **est** la négation d'une conjonction de formules du support : $ψ$ = ¬(γ₁ ∧ … ∧ γₙ) pour certaines γ de $Γ$." },
            { titre: "Undercut canonique", t: "L'undercut dont la conjonction porte sur **tout** le support, dans un ordre fixé (énumération canonique de $Δ$) : ¬(γ₁ ∧ … ∧ γₙ) où $Γ$ = {γ₁, …, γₙ}. Il y en a un seul, à équivalence près, par support attaquant." },
          ],
        },
        {
          b: "ex",
          titre: "une base à trois formules",
          t: [
            "$Δ = {p, p → q, ¬q}$. A₁ = ⟨${p, p → q}$, $q$⟩, A₂ = ⟨${¬q}$, $¬q$⟩, A₃ = ⟨${p → q, ¬q}$, $¬p$⟩, A₄ = ⟨${p, ¬q}$, $¬(p → q)$⟩.",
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
          b: "thm",
          nom: "base cohérente, aucune attaque",
          t: "Si $Δ$ est cohérente, aucun argument de $Δ$ n'a d'undercut : tous les arbres argumentatifs (voir plus bas) se réduisent à leur racine.",
          preuve: "Supposons ⟨Ψ, ¬(γ₁ ∧ … ∧ γₙ)⟩ un undercut d'un argument de support $Γ$. Alors Ψ ∪ {γ₁, …, γₙ} ⊆ $Δ$ et Ψ ⊢ ¬(γ₁ ∧ … ∧ γₙ), donc Ψ ∪ {γ₁, …, γₙ} est incohérent, ce qui contredit la cohérence de $Δ$.",
        },
      ],
    },
    {
      id: "arbres",
      titre: "Arbres argumentatifs et jugement",
      blocs: [
        {
          b: "def",
          titre: "arbre argumentatif",
          t: "Un **arbre argumentatif** pour $φ$ est un arbre dont la racine est un argument pour $φ$, et dont les fils d'un nœud sont des **undercuts canoniques** de ce nœud, avec une condition anti-boucle : **chaque nœud apporte au moins une formule de son support qui ne figure dans le support d'aucun de ses ancêtres**. Un arbre est **complet** quand il contient tous les undercuts canoniques admissibles de chaque nœud. On démontre que tout arbre est fini et qu'il n'y en a qu'un nombre fini.",
        },
        {
          b: "def",
          titre: "structure argumentative, jugement",
          t: [
            "La **structure argumentative** de $φ$ est le couple des arbres complets pour $φ$ et pour $¬φ$.",
            "On **juge** un arbre par un marquage à la García et Simari : une feuille est **U** (non battue) ; un nœud est **D** (battu) quand il a au moins un fils U, et U sinon. La formule $φ$ est **justifiée** si la racine est U.",
          ],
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
          b: "rem",
          titre: "catégoriseurs et accumulateurs",
          t: "Pour mesurer plutôt que juger, Besnard et Hunter associent à un arbre un nombre : un **catégoriseur** (par exemple h(N) = 1 / (1 + Σ h(fils de N)), qui diminue la force d'un nœud selon la force de ses attaquants) ; et un **accumulateur** compare l'ensemble des arbres pour $φ$ à ceux pour $¬φ$. On obtient un classement des arguments au lieu d'un verdict binaire (voir le chapitre « Au-delà de Dung : soutien, valeurs, poids » pour les sémantiques graduelles).",
        },
        {
          b: "p",
          t: "Pour passer au cadre de Dung, on prend pour arguments les arguments de la base (à équivalence près, ou en s'en tenant aux canoniques) et pour attaques une des relations ci-dessus : les extensions du cadre répondent alors à « quels arguments tiennent ? ». Les liens entre extensions et sous-ensembles maximaux cohérents ont été étudiés par Cayrol (1995) ; ils dépendent de l'attaque choisie, et l'on a vu un cas où ils s'établissent exactement (le cadre ci-dessus).",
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
          b: "ex",
          titre: "quatre formules, deux causes",
          t: "$Δ = {p, ¬p, q, ¬q}$. MUS : ${p, ¬p}$ et ${q, ¬q}$. Les hitting sets minimaux prennent une formule de chaque : quatre. Il y a donc quatre MCS : ${p, q}$, ${p, ¬q}$, ${¬p, q}$, ${¬p, ¬q}$. Autre exemple : $Δ = {p, ¬p, p → q, ¬q}$. MUS : ${p, ¬p}$ et ${p, p → q, ¬q}$. MCS : ${¬p, p → q, ¬q}$, ${p, p → q}$, ${p, ¬q}$ (trois).",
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
            { titre: "Argumentation fondée sur des hypothèses (ABA)", t: "Bondarenko, Dung, Kowalski et Toni (1997) : un argument est une dérivation à partir d'hypothèses, et une attaque vise une hypothèse par un argument qui en dérive le contraire. Les sémantiques de Dung s'y appliquent." },
            { titre: "Programmation logique défaisable (DeLP)", t: "Simari et Loui (1992), García et Simari (2004) : des règles strictes et défaisables en programmation logique, des arguments comparés par spécificité, et un arbre de dialectique marqué U / D, comme les arbres de Besnard et Hunter." },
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
          b: "def",
          titre: "de l'attaque à la défaite",
          t: "On munit les arguments d'un **préordre de préférence** ⪰. Une attaque de A sur B devient une **défaite** (*defeat*) quand B n'est **pas strictement préféré** à A. Ainsi un argument fort résiste à un attaquant faible. Amgoud et Cayrol (2002) l'introduisent sur les cadres abstraits ; Modgil et Prakken (2013) l'ajustent pour ASPIC+ : les coupures réussissent toujours, les réfutations et les sapes par contradictoire dépendent de la préférence.",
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
        {
          b: "piege",
          titre: "les préférences ont leurs défauts",
          t: "Ajouter des préférences à Dung peut produire des extensions qui ne sont plus sans conflit (Amgoud et Vesic, 2014) : si a attaque b et que b est préféré à a, l'attaque n'est pas une défaite, et l'ensemble {a, b} apparaît sans conflit alors que a attaque b. Modgil (2009) propose plutôt de raisonner **sur** les préférences, en les attaquant aussi.",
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
            { titre: "Calculer les arguments par les MUS", t: "Le théorème de la section précédente suppose une négation de $φ$ qui reste une seule formule ; en passant à la forme clausale, $¬φ$ devient un ensemble de clauses et le test de minimalité demande un soin particulier (un MUS contenant une clause de $¬φ$ ne suffit pas, il faut encore une condition de minimalité sur l'ensemble des clauses). Deux algorithmes, l'un pour un argument, l'autre pour un arbre complet, s'appuient sur un solveur de MUS (HYCAM) ; ils sont exponentiels au pire mais praticables sur de nombreuses instances SAT." },
            { titre: "Conflits sans contradiction", t: "Deux affirmations peuvent s'opposer sans que leur conjonction soit inconsistante : dans une logique conditionnelle, « normalement, si a alors c » et « normalement, si a et g alors non c » sont compatibles (elles se comportent comme une règle et son exception) ; dans une logique modale, « il est possible que le magasin soit ouvert » est compatible avec « il est fermé ». La thèse définit une relation de **contrariété** plus fine que la contradiction et reconstruit arguments, undercuts et arbres dessus (logique conditionnelle MP, logique modale K)." },
            { titre: "Argumentation avec ressources", t: "Dans une logique de ressources légère (la logique « consommatrice » CL), une prémisse ne se réutilise pas : avec une seule pièce e et deux règles « e donne du pain », « e donne du riz », on obtient « pain ou riz » mais pas « pain et riz ». Sans contraction ni coupure, les arguments et les undercuts doivent tenir compte du nombre d'exemplaires." },
          ],
        },
        {
          b: "rem",
          titre: "complexité",
          t: "Reconnaître qu'un ensemble de clauses est un MUS est DP-complet (Papadimitriou et Wolfe, 1988) : il faut vérifier à la fois qu'il est insatisfiable (un problème de coNP) et que chaque sous-ensemble obtenu en retirant une clause est satisfiable (un problème de NP). Reconnaître qu'un couple est un argument est lui aussi DP-complet (Parsons, Wooldridge et Amgoud, 2003) ; décider s'il existe un argument pour une conclusion est Σ₂ᴾ-complet ; décider si une formule est justifiée dans le jugement par arbres est PSPACE-complet (Hirsch et Gorogiannis, 2009). Le nombre de MUS peut être exponentiel (jusqu'à un nombre binomial en n/2 pour n formules).",
        },
        {
          b: "retenir",
          t: [
            "Argument de Besnard et Hunter : ⟨$Γ$, $φ$⟩, $Γ ⊆ Δ$ cohérent, $Γ ⊢ φ$, minimal. ⟨$Γ$, $φ$⟩ est un argument ssi $¬φ ∉ Γ$ et $Γ ∪ {¬φ}$ est un MUS de $Δ ∪ {¬φ}$.",
            "Rebuttal : conclusions contradictoires (symétrique). Defeater : conclusion qui nie une partie du support. Undercut : sa conclusion est cette négation ; canonique : sur tout le support.",
            "Arbre argumentatif : fils = undercuts canoniques qui apportent du neuf ; U/D ; justifié = racine U.",
            "MCS : cohérent maximal ; CoMSS = hitting sets minimaux des MUS. Inférences existentielle (crédule), universelle (sceptique) et argumentative ($φ$ a un argument, $¬φ$ n'en a pas).",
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
    vf("v30", 4, ["undercut-bh"], "Si $Δ$ est cohérente, aucun argument de $Δ$ n'a d'undercut.", true, "Un undercut ⟨Ψ, ¬∧$Γ'$⟩ donnerait un ensemble Ψ ∪ $Γ' ⊆ Δ$ incohérent."),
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
    vf("v39", 5, ["complexite-d"], "Décider si une formule est justifiée au sens du jugement par arbres argumentatifs est PSPACE-complet.", true, "Résultat de Hirsch et Gorogiannis (2009) pour l'argumentation propositionnelle."),
    val("v41", 1, ["incoherence"], ["p", "¬p"], "q", "Valide : une base incohérente entraîne toute formule (explosion), ce qui la rend inutilisable par la déduction seule."),
    vf("v42", 2, ["incoherence"], "Dans la théorie de Besnard et Hunter, ajouter une formule à la base peut retirer un argument existant.", false, "La construction des arguments est monotone : de nouveaux arguments apparaissent, aucun ne disparaît. C'est l'évaluation (qui tient) qui est non monotone."),
    vf("v43", 3, ["conservatif"], "Deux arguments de même support et de conclusions équivalentes sont considérés comme équivalents.", true, "On compte les arguments à équivalence près, sinon il y en aurait une infinité."),
    vf("v44", 4, ["conservatif"], "⟨${p}$, $p$⟩ est plus conservatif que ⟨${p, p → q}$, $q$⟩.", false, "Il faudrait $Γ ⊆ Γ'$ (vrai : ${p} ⊆ {p, p → q}$) et que la conclusion de l'autre argument entraîne celle-ci : or $q$ n'entraîne pas $p$. Et ⟨${p, p → q}$, $q$⟩ n'est pas plus conservatif que ⟨${p}$, $p$⟩ : son support n'est pas inclus dans ${p}$."),
    vf("v40", 4, ["undercut-bh", "aspic"], "Le « undercut » de Besnard et Hunter coïncide avec l'*undercutting* d'ASPIC+.", false, "Chez Besnard et Hunter, il attaque une prémisse (sape, *undermining* d'ASPIC+) ; l'undercutting d'ASPIC+ attaque une règle défaisable."),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
