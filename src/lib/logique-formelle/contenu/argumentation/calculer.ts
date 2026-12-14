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
const acc = (id: string, niveau: Niv, notions: string[], cadre: Cadre, argument: string, semantique: Sem, mode: "credule" | "sceptique"): Exercice => ({ id, niveau, notions, type: "acceptation", cadre, argument, semantique, mode });

const nixon = cad("ab", "ab ba");

export const calculer: Chapitre = {
  id: "calculer",
  titre: "Calculer les arguments",
  resume: "Le processus argumentatif, les quatre familles de systèmes, les graphes de connexion et le calcul des arguments par les sous-ensembles minimaux incohérents.",
  notions: [
    { id: "processus", nom: "Le processus argumentatif et ses quatre étapes" },
    { id: "champs", nom: "Champs d'application de l'argumentation formelle" },
    { id: "base", nom: "Base de connaissances, raisons prima facie, ensemble d'arguments" },
    { id: "formes", nom: "Trois formes d'argument : arbre, séquence, couple" },
    { id: "statut", nom: "Statut d'un argument : critères, issue justifiée, rejetée ou indécise" },
    { id: "familles", nom: "Quatre familles de systèmes, par degré d'abstraction" },
    { id: "bdkt", nom: "Argumentation hypothétique (BDKT) : triplet, suppositions, contraire" },
    { id: "defauts", nom: "La logique des défauts de Reiter : défauts, extensions, lien avec Dung" },
    { id: "circonscription", nom: "La circonscription de McCarthy : modèles minimaux" },
    { id: "defaisable", nom: "Argumentation défaisable : DeLP, spécificité, priorités" },
    { id: "pollock", nom: "Pollock : justification défaisable, degrés, arguments suppositionnels" },
    { id: "amgoud-cayrol", nom: "Amgoud et Cayrol : réfutation, undercut et ses limites" },
    { id: "construire-evaluer", nom: "Construire ou évaluer : la méthode naïve par un prouveur" },
    { id: "connexion", nom: "Graphe de connexion et graphe d'attaque" },
    { id: "ferme-focal", nom: "Graphes fermé, focal et d'interrogation" },
    { id: "arbre-support", nom: "Arbre de support, cohérent et minimal (conclusion littérale)" },
    { id: "conclusion-clause", nom: "Arbre de support complet (conclusion clause)" },
    { id: "mus-clausal", nom: "Arguments et MUS en forme clausale : le piège de la minimalité" },
    { id: "theoreme-mus", nom: "Le théorème arguments / MUS de Δ ∪ ¬φ en clauses" },
    { id: "contre-arguments", nom: "Undercuts canoniques par les MUS (corollaire)" },
    { id: "algorithmes", nom: "HYCAM et les algorithmes BA et BT" },
    { id: "limites-mus", nom: "Complexité, expériences et usages des MUS" },
  ],
  sections: [
    {
      id: "processus",
      titre: "Le processus argumentatif",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents ont pris tantôt les arguments tout faits (le cadre de Dung), tantôt un argument isolé (« La structure d'un argument », « L'argumentation déductive »). Celui-ci recolle les morceaux. Il décrit le **processus** complet, de la base de connaissances aux conclusions retenues ; il range les systèmes formels selon ce qu'ils disent de l'intérieur d'un argument ; enfin il montre comment un programme **calcule** les arguments, d'abord par des graphes de connexion, puis par les sous-ensembles minimaux incohérents.",
        },
        {
          b: "p",
          t: "Pour la théorie formelle, argumenter, c'est **justifier une conclusion plausible par des raisons**, à partir de connaissances imparfaites : incomplètes, incertaines, parfois contradictoires. La déduction classique est ici sans ressource, puisqu'une base incohérente entraîne tout (voir le chapitre « L'argumentation déductive ») ; l'argumentation, elle, continue de raisonner.",
        },
        {
          b: "def",
          titre: "processus argumentatif",
          t: [
            "Un **processus argumentatif** est un enchaînement d'étapes qui part d'une **base de connaissances contenant des conflits** (donc incohérente) et en extrait une position qu'on peut justifier rationnellement.",
            "Il est **dialectique** : il confronte des points de vue et peut déboucher sur une décision (une délibération). Il est aussi **répétable** : toute connaissance nouvelle peut créer de nouveaux arguments et changer l'issue.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Droit", t: "Plaider, c'est opposer des arguments et des précédents (Prakken, Sartor)." },
            { titre: "Médecine", t: "Choisir un traitement en pesant des preuves qui se contredisent (Hunter, Williams)." },
            { titre: "Aide à la décision", t: "Justifier le choix d'une action parmi plusieurs, par des raisons pour et contre." },
            { titre: "Négociation entre agents", t: "Échanger des offres accompagnées de leurs raisons, et répondre aux objections." },
            { titre: "Raisonnement non monotone", t: "Le raisonnement de sens commun avec règles et exceptions : les oiseaux volent, sauf les pingouins." },
            { titre: "Alignement d'ontologies", t: "Des arguments pour ou contre l'identification de deux concepts venus de deux ontologies." },
          ],
        },
        {
          b: "p",
          t: "Ces champs sont ceux de l'intelligence artificielle. L'argumentation intéresse aussi des disciplines voisines : la psychologie (comment on se laisse convaincre), la philosophie (ce qu'est une bonne raison) et la linguistique (comment une phrase oriente vers une conclusion, voir « La structure d'un argument »).",
        },
        {
          b: "def",
          titre: "base de connaissances",
          t: [
            "La **base de connaissances** rassemble ce qu'un agent tient pour acquis dans un domaine : des **faits**, et des **raisons**, dont certaines sont seulement **prima facie** (valables à première vue, donc révocables). C'est la matière dont se tirent les arguments.",
            "Une base peut être incohérente sans que le raisonnement s'arrête : on ne la répare pas, on la garde et l'on cherche ce qui tient dessus.",
          ],
        },
        {
          b: "ex",
          titre: "une raison prima facie",
          t: "De « c'est une chauve-souris », on tire « elle vole » : la raison vaut tant qu'aucune raison contraire n'apparaît (une chauve-souris dont l'aile est blessée ne vole pas). La distinction entre raisons concluantes et prima facie est posée au chapitre « La structure d'un argument ».",
        },
        {
          b: "h",
          t: "Quatre étapes",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Construire** les arguments à partir de la base.",
            "**Repérer les conflits** entre ces arguments (réfutation, sape, coupure).",
            "**Évaluer** le statut de chaque argument d'après ces conflits : accepté, rejeté ou indécis.",
            "**Retenir** les conclusions que soutiennent les arguments acceptés.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Base de connaissances", t: "Faits et raisons, éventuellement contradictoires. Flèche suivante : la **génération**, qui est monotone (ajouter des formules ajoute des arguments, n'en retire jamais)." },
            { titre: "Arguments", t: "L'ensemble des arguments construits, souvent infini si l'on ne compte pas à équivalence près. Flèche suivante : la **définition des attaques**, qui dit qui s'oppose à qui." },
            { titre: "Conflits", t: "Le graphe des interactions entre arguments. Flèche suivante : l'**évaluation**, qui est non monotone (un argument nouveau peut en défaire un ancien)." },
            { titre: "Statuts", t: "Pour chaque argument : accepté, rejeté ou indécis. Flèche suivante : la **sélection**." },
            { titre: "Conclusions", t: "Les conclusions des arguments acceptés : ce que l'agent est fondé à croire ou à faire." },
          ],
        },
        {
          b: "liste",
          items: [
            "Étapes 1 et 2 : les chapitres « La structure d'un argument » (les trois attaques) et « L'argumentation déductive » (arguments à base logique, undercuts), puis les sections qui suivent dans ce chapitre (comment un programme les calcule).",
            "Étape 3 : les chapitres « Les cadres abstraits de Dung » et « Les extensions ».",
            "Étape 4 : l'acceptation crédule et sceptique, au chapitre « Les extensions ».",
          ],
        },
        {
          b: "rem",
          titre: "Dung ne regarde que le milieu du processus",
          t: "Le cadre de Dung ignore les deux premières étapes : il ne dit ni d'où viennent les arguments ni de quelle nature sont leurs conflits, il reçoit un graphe d'attaques et se concentre sur l'étape 3. Les systèmes à base logique, comme celui de Besnard et Hunter, parcourent les quatre.",
        },
        {
          b: "rem",
          titre: "un ensemble d'arguments parfois infini",
          t: "À partir d'une même base, l'ensemble des arguments constructibles peut être infini : une conclusion s'écrit d'une infinité de façons équivalentes. Il faut donc compter les arguments **à équivalence près**, comme on l'a fait au chapitre « L'argumentation déductive ».",
        },
        {
          b: "def",
          titre: "trois formes d'argument en IA",
          t: "On formalise « argument » de trois façons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Arbre d'inférences", t: "L'argument est l'arbre entier des règles enchaînées ; chaque sous-arbre est un sous-argument (Vreeswijk, ASPIC+)." },
            { titre: "Séquence d'inférences", t: "L'argument est une suite de lignes, chacune obtenue des précédentes par une règle ou une raison (Pollock ; Prakken et Sartor)." },
            { titre: "Couple prémisses-conclusion", t: "On ne garde que l'ensemble des prémisses et la conclusion ; la déduction reste implicite (Besnard et Hunter ; Amgoud et Cayrol)." },
          ],
        },
        {
          b: "p",
          t: "Le choix dépend de ce qu'on veut pouvoir attaquer. Avec un arbre ou une séquence, on peut s'en prendre à chaque **étape** ; avec un couple, seulement aux prémisses (sape) ou à la conclusion (réfutation) : la coupure d'une règle n'a plus d'objet quand la déduction est stricte.",
        },
        {
          b: "def",
          titre: "statut d'un argument",
          t: "Le **statut** d'un argument est sa qualité d'acceptabilité, attribuée à l'étape 3. Il dépend de ses interactions, et, selon les systèmes, d'autres critères entrent en jeu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Degré de conflit", t: "Combien d'attaquants, et de quelle force : les catégoriseurs de Besnard et Hunter (voir « L'argumentation déductive »)." },
            { titre: "Poids, préférences", t: "L'argument préféré résiste à l'attaquant plus faible (Amgoud)." },
            { titre: "Spécificité", t: "L'argument le plus précis l'emporte sur l'argument général (Simari et Loui)." },
            { titre: "Probabilité", t: "On attribue à chaque argument une probabilité d'être tenu pour vrai (Hunter)." },
          ],
        },
        {
          b: "piege",
          titre: "le statut n'est jamais intrinsèque",
          t: "On ne juge pas un argument isolément : le même argument est accepté dans un ensemble d'arguments et rejeté dans un autre, selon les contre-arguments présents et ceux qui les contredisent à leur tour. Parler de « l'argument bon ou mauvais en soi » est une erreur d'étape : c'est de l'étape 3 qu'il dépend, non de l'étape 1.",
        },
        {
          b: "rem",
          titre: "justifiée, rejetée, indécise",
          t: "À la fin du processus, chaque thèse défendue est jugée **justifiée** ou **rejetée**. Dans le jugement par arbres (voir « L'argumentation déductive »), le verdict est binaire : sur la base $Δ = {p, p → q, ¬q}$, ni $q$ ni $¬q$ n'est justifiée, car les racines de leurs deux arbres sont battues. Une thèse rejetée n'est donc pas pour autant réfutée. Les sémantiques de Dung disent mieux : elles ajoutent l'état **indécis** (*undec*, voir « Les extensions »), précisément pour ce genre d'impasse symétrique.",
        },
      ],
    },
    {
      id: "familles",
      titre: "Quatre familles de systèmes",
      blocs: [
        {
          b: "p",
          t: "Les systèmes d'argumentation formels varient par leur **degré d'abstraction**. Plus un système est abstrait, moins il dit du contenu des arguments : chez Dung, rien. Plus il est concret, plus il précise comment les arguments se construisent et s'attaquent : dans un système logique, tout est écrit. On obtient quatre familles, de la plus abstraite à la plus concrète. Plus on descend, plus on gagne en précision sur la construction des arguments, et plus on perd en généralité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Abstraite (Dung, 1995)", t: "L'argument est un point sans structure ; seules comptent les attaques." },
            { titre: "Hypothétique (Bondarenko, Dung, Kowalski, Toni, 1997)", t: "Un argument est un ensemble de suppositions et une conclusion ; l'attaque vise une supposition." },
            { titre: "Défaisable (Simari et Loui, García et Simari)", t: "Règles strictes et règles défaisables ; les conflits se tranchent par spécificité ou par priorité." },
            { titre: "Logique, ou déductive (Pollock, Amgoud et Cayrol, Besnard et Hunter)", t: "Un argument est un ensemble de prémisses d'une logique et une conclusion déduite ; les conflits se définissent par l'incohérence." },
          ],
        },
        {
          b: "p",
          t: "La famille abstraite a ses deux chapitres (« Les cadres abstraits de Dung », « Les extensions ») et ses prolongements (« Au-delà de Dung : soutien, valeurs, poids »). Il reste les trois autres.",
        },
        {
          b: "h",
          t: "Famille hypothétique : l'argumentation fondée sur des suppositions",
        },
        {
          b: "def",
          titre: "système hypothétique (BDKT)",
          t: [
            "On part d'un **système déductif monotone** : un langage $L$ (de formules) et des règles d'inférence, de la forme « de α₁, …, αₙ on tire α » (avec n ≥ 0). Un **système hypothétique** est un triplet ⟨T, S, contraire⟩ où :",
            "T est un ensemble de **connaissances** (des formules de $L$, sûres) ; S est un ensemble non vide de **suppositions**, qui ne sont conclusion d'aucune règle ; et « contraire » associe à chaque supposition α sa négation, notée *ᾱ*.",
          ],
        },
        {
          b: "p",
          t: "Les suppositions servent à **étendre** T, aussi longtemps qu'on ne peut pas prouver leur contraire. Un **argument** est un ensemble de suppositions accompagné d'une conclusion qu'elles permettent de dériver avec T. L'attaque porte sur les suppositions.",
        },
        {
          b: "def",
          titre: "attaque entre suppositions",
          t: "Un ensemble de suppositions $Δ$ **attaque** un ensemble $Δ'$ quand il existe une supposition α de $Δ'$ telle que T ∪ $Δ$ dérive le contraire de α. Un argument A **attaque** un argument B quand la conclusion de A est le contraire d'une supposition qui soutient B.",
        },
        {
          b: "p",
          t: "Les sémantiques de Dung (sans conflit, admissible, stable, préférée, complète) se transposent mot à mot aux ensembles de suppositions : on remplace « arguments » par « suppositions » et l'attaque par celle qu'on vient de définir.",
        },
        {
          b: "ex",
          titre: "Titi, oiseau puis pingouin",
          t: [
            "On prend T = {« Titi est un oiseau »}, une supposition « Titi est normal » dont le contraire est « Titi est anormal », et la règle « oiseau et normal donnent vole ». L'argument {normal} ⊢ vole n'est attaqué par rien : aucun ensemble ne dérive « anormal » avec T. Il est admissible, et même stable : Titi vole.",
            "On ajoute le fait « Titi est un pingouin » et la règle « un pingouin est anormal ». Maintenant T seul, avec l'ensemble vide de suppositions, dérive « anormal » : la supposition « normal » est attaquée par l'ensemble vide. Aucun ensemble admissible ne la contient, et l'on n'accepte plus que Titi vole.",
          ],
        },
        {
          b: "ex",
          titre: "le diamant de Nixon, version hypothétique",
          t: "T = {« Nixon est quaker », « Nixon est républicain »}. Suppositions : a₁ (« en tant que quaker, il est normal ») et a₂ (« en tant que républicain, il est normal »), de contraires c₁ et c₂. Règles : « quaker et a₁ donnent pacifiste » ; « républicain et a₂ donnent non pacifiste » ; « pacifiste donne c₂ » ; « non pacifiste donne c₁ ». Alors {a₁} dérive « pacifiste », donc c₂ : il attaque {a₂} ; symétriquement {a₂} attaque {a₁}.",
        },
        {
          b: "dung",
          cadre: nixon,
          titre: "le cadre des deux arguments de Nixon",
          legende: "a : l'argument {a₁} ⊢ « pacifiste » ; b : l'argument {a₂} ⊢ « non pacifiste ». Ils s'attaquent mutuellement : deux extensions préférées (et stables), {a} et {b}, aucune acceptée sceptiquement ; l'extension fondée est vide.",
        },
        {
          b: "rem",
          titre: "un cadre unificateur",
          t: "Le système BDKT étend celui de Dung par la structure interne des arguments. Il a servi de langage commun à plusieurs logiques non monotones : la logique des défauts de Reiter, certains cas de circonscription, la logique modale non monotone, la logique auto-épistémique et la programmation logique s'y expriment comme des instances (les deux premières sont présentées juste après). C'est sous le nom d'**argumentation fondée sur des hypothèses** (ABA, *assumption-based argumentation*) qu'on le connaît aujourd'hui ; son voisin ASPIC+ est présenté dans « L'argumentation déductive ».",
        },
        {
          b: "h",
          t: "Ce que l'argumentation retrouve : les défauts et la circonscription",
        },
        {
          b: "p",
          t: "Dans les années 1970 et 1980, l'intelligence artificielle cherche à formaliser le raisonnement **par défaut** : on conclut ce qui est normalement vrai, quitte à se reprendre. Deux propositions paraissent en 1980 dans le même numéro de la revue *Artificial Intelligence* : la **logique des défauts** de Raymond Reiter et la **circonscription** de John McCarthy. Les cadres de Dung et de BDKT ont été conçus en partie pour les rassembler.",
        },
        {
          b: "ex",
          titre: "conclure par défaut",
          t: "Tu sais que Titi est un oiseau. Sans autre information, tu conclus qu'il vole : c'est le cas normal. Si l'on t'apprend que Titi est un pingouin, tu retires cette conclusion, sans rien corriger de ce que tu savais : elle n'était qu'une conclusion par défaut. Ajouter une information a fait **perdre** une conclusion : c'est ce que la logique classique, monotone, ne sait pas faire.",
        },
        {
          b: "def",
          titre: "logique des défauts (Reiter, 1980)",
          t: [
            "Une **théorie des défauts** est un couple (W, D) : W est un ensemble de formules (les faits tenus pour sûrs) et D un ensemble de **défauts**. Un défaut s'écrit *α : β / γ* et se lit « si α est établi, et si β peut être supposé sans contradiction, conclure γ ». On appelle α le **prérequis**, β la **justification**, γ le **conséquent**. Exemple : *oiseau : vole / vole*, « un oiseau vole, sauf indication contraire ». Un défaut dont la justification est le conséquent (*α : γ / γ*) est dit **normal**.",
            "Une **extension** est un ensemble de croyances stable. Pour un ensemble E donné, on construit le plus petit ensemble Γ(E) qui contient W, qui est clos par conséquence logique, et qui contient γ dès qu'il contient α, pour chaque défaut *α : β / γ* dont la justification n'est pas contredite par E (*¬β ∉ E*). E est une **extension** quand Γ(E) = E : on devine l'ensemble de croyances, puis on vérifie qu'il se reconstruit à l'identique.",
          ],
        },
        {
          b: "ex",
          titre: "Titi, puis le diamant de Nixon",
          t: [
            "W = {oiseau}, D = {*oiseau : vole / vole*}. L'ensemble E des conséquences de {oiseau, vole} est une extension : le prérequis « oiseau » est là, « ne vole pas » n'est pas dans E, donc Γ(E) ajoute « vole » et redonne E. Ajoutons aux faits « pingouin » et « un pingouin ne vole pas » : « ne vole pas » est désormais dans toute extension, le défaut est **bloqué**, et l'on ne conclut plus que Titi vole.",
            "W = {quaker, républicain}, D = {*quaker : pacifiste / pacifiste*, *républicain : ¬pacifiste / ¬pacifiste*}. Appliquer le premier défaut bloque le second, et inversement : il y a **deux** extensions, l'une avec « pacifiste », l'autre avec « non pacifiste ». Le raisonnement **crédule** accepte ce qui est dans une extension, le raisonnement **sceptique** seulement ce qui est dans toutes : il ne dit rien du pacifisme de Nixon.",
          ],
        },
        {
          b: "piege",
          titre: "une théorie sans extension",
          t: "Une théorie des défauts n'a pas toujours d'extension. Soit W vide et le seul défaut *⊤ : ¬p / p* (« si l'on peut supposer non-p, conclure p »). Si E contient $p$, la justification est contredite, le défaut ne s'applique pas, et Γ(E) ne contient plus $p$ ; si E ne contient pas $p$, le défaut s'applique et Γ(E) contient $p$. Dans les deux cas Γ(E) diffère de E : aucune extension. Reiter a montré qu'une théorie dont tous les défauts sont **normaux** a toujours au moins une extension.",
        },
        {
          b: "thm",
          nom: "Dung (1995) : les défauts comme argumentation",
          t: "À toute théorie des défauts on associe un cadre d'argumentation : un argument applique des défauts à partir de W, et il en attaque un autre quand sa conclusion contredit la justification d'un défaut que l'autre utilise. Les extensions de la théorie sont alors les ensembles de conclusions des extensions **stables** de ce cadre. Le diamant de Nixon donne exactement le cadre à deux arguments qui s'attaquent, dessiné plus haut : deux extensions stables, deux extensions de Reiter.",
        },
        {
          b: "def",
          titre: "circonscription (McCarthy, 1980)",
          t: [
            "La **circonscription** suit une autre idée : supposer que les choses sont aussi normales que possible. On introduit un prédicat d'**anormalité** (McCarthy en systématise l'usage en 1986) : « tout oiseau qui n'est pas anormal vole », *∀x (Oiseau(x) ∧ ¬Ab(x) → Vole(x))*.",
            "**Circonscrire** Ab, c'est ne garder que les **modèles minimaux** de la théorie : ceux où l'ensemble des objets anormaux est le plus petit possible (pour l'inclusion), certains autres prédicats pouvant varier. Une formule suit de la circonscription quand elle est vraie dans tous ces modèles minimaux.",
          ],
        },
        {
          b: "ex",
          titre: "Titi, en modèles minimaux",
          t: [
            "En propositionnel : $p$ « Titi est un oiseau », $q$ « Titi est anormal », $r$ « Titi vole ». La théorie ${p ∧ ¬q → r, p}$ n'entraîne pas $r$ en logique classique : dans un modèle, $q$ peut être vrai et $r$ faux. Circonscrire $q$, c'est écarter ce modèle, puisqu'il en existe un où $q$ est faux. Dans les modèles restants, $q$ est faux, donc $r$ est vrai : Titi vole.",
            "Ajoutons « Titi est un pingouin » ($s$) et « tout pingouin est anormal » ($s → q$). Maintenant $q$ est vrai dans tous les modèles, le minimum ne peut plus l'écarter, et $r$ ne suit plus : la circonscription est **non monotone**, comme la logique des défauts.",
          ],
        },
        {
          b: "p",
          t: "À la même époque, on gère aussi la révision des conclusions par des mécanismes plutôt que par une logique. Le **système de maintien de la vérité** (*Truth Maintenance System*) de Jon Doyle (1979) enregistre, pour chaque croyance, les justifications qui la soutiennent, et la retire quand elles tombent. Le système NETL de Scott Fahlman (1979) représente les connaissances par un réseau sémantique où l'héritage des propriétés, qui admet des exceptions, se calcule en propageant des marqueurs dans le réseau.",
        },
        {
          b: "retenir",
          titre: "défauts et circonscription",
          t: [
            "Défaut *α : β / γ* : si α est établi et si β est compatible avec ce qu'on croit, conclure γ. Une extension est un point fixe ; une théorie peut en avoir plusieurs (Nixon) ou aucune.",
            "Circonscription : ne garder que les modèles où les anormalités sont les moins nombreuses possible.",
            "Les deux sont non monotones. Dung (1995) relie les extensions de Reiter aux extensions stables ; BDKT retrouve les défauts et certains cas de circonscription comme instances de son cadre.",
          ],
        },
        {
          b: "h",
          t: "Famille défaisable : règles générales et exceptions",
        },
        {
          b: "histoire",
          titre: "les modèles défaisables",
          t: "Simari et Loui (1992) proposent la première théorie défaisable, avec comparaison par spécificité ; viennent ensuite le système de Fox et Krause (1993), celui de Prakken et Sartor (1997, 1999), qui traite des règles avec priorités et sert au raisonnement juridique, puis **DeLP** (*Defeasible Logic Programming*, García et Simari, 2004), formalisme de programmation logique pour des informations incomplètes et contradictoires dans des domaines qui changent. DeLP a connu des extensions : systèmes multi-agents (Viglizzo et al., 2008), raffinement de la relation d'attaque (2009), intégration de présomptions (Martinez et al., 2012).",
        },
        {
          b: "def",
          titre: "argument de DeLP",
          t: [
            "Les informations s'écrivent en deux sortes de règles : les **règles strictes** (fiables : « les pingouins sont des oiseaux ») et les **règles défaisables** (« tentatives » : « les oiseaux volent »).",
            "Un **argument** pour une conclusion h est un couple ⟨A, h⟩ où A est un ensemble de règles défaisables, **non contradictoire** avec les règles strictes et les faits, qui permet avec eux de dériver h, et **minimal** pour cette dérivation.",
          ],
        },
        {
          b: "piege",
          titre: "la construction n'est pas monotone",
          t: "Contrairement à Besnard et Hunter, ajouter une règle **stricte** peut faire **disparaître** un argument. Avec le fait « Titi est un pingouin » et la règle défaisable « un oiseau vole », on a un argument pour « Titi vole » ; si l'on ajoute la règle stricte « un pingouin ne vole jamais », ce même ensemble devient contradictoire avec les règles strictes, et l'argument n'existe plus.",
        },
        {
          b: "def",
          titre: "désaccord, spécificité, priorités",
          t: [
            "Deux arguments sont **en désaccord** quand ils soutiennent des conclusions opposées, ou reposent sur des règles contradictoires entre elles. DeLP compare alors les deux arguments :",
            "**Spécificité** : l'argument le plus précis (qui exige plus de conditions, donc couvre moins de cas) et le plus concis l'emporte. **Priorité explicite** : on classe des règles défaisables entre elles. Il n'y a pas de priorité entre règles strictes, puisqu'elles sont fiables : on n'en compare qu'entre règles défaisables.",
          ],
        },
        {
          b: "ex",
          titre: "le pingouin est plus spécifique que l'oiseau",
          t: "Avec « un pingouin est un oiseau » (stricte), « les oiseaux volent » et « les pingouins ne volent pas » (défaisables), et le fait « Titi est un pingouin », deux arguments s'opposent : {oiseau ⇒ vole} pour « Titi vole », {pingouin ⇒ ne vole pas} pour « Titi ne vole pas ». Être pingouin entraîne être oiseau, mais l'inverse est faux : la condition « pingouin » est plus précise. Le second argument est donc plus spécifique et l'emporte.",
        },
        {
          b: "rem",
          titre: "force et limite de la famille défaisable",
          t: "**Force** : elle ressemble à la manière dont raisonnent les humains (règles générales et exceptions), elle donne un mécanisme de déduction pour construire les arguments et dit exactement ce qui entre en conflit ; elle est bien plus expressive que l'argumentation abstraite. **Limite** : par rapport à la logique classique, il lui manque une syntaxe, une sémantique et une théorie de la preuve complètes : pas de théorèmes de correction et de complétude à l'ancienne.",
        },
        {
          b: "h",
          t: "Famille logique : Pollock, Amgoud et Cayrol",
        },
        {
          b: "cartes",
          items: [
            { titre: "Première observation", t: "Beaucoup de raisonnements familiers ne sont pas déductivement valides, et pourtant ils justifient réellement leur conclusion." },
            { titre: "Donc", t: "Ce qui compte n'est pas la validité déductive, mais la justification défaisable." },
            { titre: "La thèse de Pollock (1987, 1992, 1994)", t: "Une conclusion justifiée par des raisons peut être rétractée par une information nouvelle, sans qu'on retire pour autant les conclusions intermédiaires dont elle découle : on ne conteste pas les étapes, on conteste la force de la dernière." },
          ],
        },
        {
          b: "p",
          t: "Chez Pollock, un argument est une **séquence de propositions** enchaînées par des raisons, sur la logique classique. Les raisons concluantes et prima facie sont distinguées au chapitre « La structure d'un argument » ; ce qu'il faut y ajouter, ce sont les **degrés de justification** : les raisons prima facie ne se valent pas, et la perception récente vaut plus que le souvenir lointain.",
        },
        {
          b: "def",
          titre: "arguments linéaires et suppositionnels",
          t: [
            "Un argument **linéaire** est une suite finie de lignes, chaque ligne étant une proposition munie de son degré de justification.",
            "Certains raisonnements ne sont pas linéaires : on **suppose** une hypothèse, on en tire des conclusions (que Pollock nomme *a priori*), puis on **décharge** l'hypothèse. Un argument **suppositionnel** ajoute donc à chaque ligne un troisième élément, l'ensemble des hypothèses dont elle dépend. Deux règles servent à décharger : la **conditionnalisation** (de « sous l'hypothèse P on obtient Q » on tire « P → Q ») et le **dilemme** (de P ∨ Q, et de « P mène à R » et « Q mène à R », on tire R).",
          ],
        },
        {
          b: "rem",
          titre: "les niveaux de Pollock",
          t: "Pour juger une thèse, Pollock classe les arguments par niveaux, et une thèse est justifiée quand un argument en sa faveur survit à ce classement : c'est l'idée récursive que reprendra l'extension fondée de Dung (le calcul des niveaux est dans « Les extensions », section « Accepter un argument »).",
        },
        {
          b: "histoire",
          titre: "ce que Pollock a légué",
          t: "Trois idées structurent les systèmes logiques venus après lui : l'argument comme **couple** (prémisses, conclusion), auquel on ajoute des conditions de cohérence et de minimalité ; les **deux attaques**, réfutation et undercut ; le **jugement récursif** du statut.",
        },
        {
          b: "p",
          t: "**Amgoud et Cayrol (2002)** reprennent la même forme d'argument, un couple prémisses-conclusion aux prémisses cohérentes et minimales, avec deux attaques : la réfutation (conclusions contradictoires) et une coupure qui nie **une seule** prémisse. Leurs définitions, et leur comparaison avec la version attribuée à Pollock, sont dans « L'argumentation déductive », section « Les attaques entre arguments ».",
        },
        {
          b: "ex",
          titre: "quand les undercuts manquent des attaques",
          t: [
            "Les deux définitions de l'undercut (la version attribuée à Pollock, celle d'Amgoud et Cayrol) ne coïncident pas : l'exemple de A₁, A₂ et A₃ est traité dans « L'argumentation déductive », section « Les attaques entre arguments ».",
            "Voici une attaque qu'**aucune** des deux ne compte. Soit A = ⟨${p, q, r}$, $p ∧ q ∧ r$⟩ et B = ⟨${¬p ∨ ¬q}$, $¬p ∨ ¬q$⟩. B ruine la conjonction de deux prémisses, $p$ et $q$ : ce n'est pas la négation d'une seule prémisse (Amgoud et Cayrol), ni celle du support entier (version attribuée à Pollock). Besnard et Hunter la comptent, par un undercut portant sur une partie du support.",
          ],
        },
        {
          b: "rem",
          titre: "bilan : une forme compacte, des attaques trop restreintes",
          t: "Les systèmes de Pollock et d'Amgoud et Cayrol donnent une représentation **compacte** de l'argument (le couple prémisses-conclusion), qui permet d'écrire précisément les attaques. Mais leurs undercuts sont trop étroits : un contre-argument indispensable pour juger un argument peut ne pas être pris en compte, et le verdict sur la thèse s'en ressent. D'où le système de Besnard et Hunter (voir « L'argumentation déductive »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Abstraits : Dung", t: "« Les cadres abstraits de Dung », « Les extensions », « Au-delà de Dung : soutien, valeurs, poids »." },
            { titre: "Hypothétiques : BDKT", t: "Cette section pour le système lui-même ; « L'argumentation déductive » pour sa place à côté d'ASPIC+." },
            { titre: "Défaisables : DeLP, ASPIC+", t: "Cette section pour DeLP ; « L'argumentation déductive » pour ASPIC+ et les préférences." },
            { titre: "Logiques : Pollock, Amgoud et Cayrol, Besnard et Hunter", t: "La thèse de Pollock ici, ses deux attaques dans « La structure d'un argument » ; Besnard et Hunter dans « L'argumentation déductive »." },
            { titre: "Les travaux de Raddaoui", t: "Le calcul des arguments, dans la suite de ce chapitre ; les conflits sans contradiction, dans « Conflits sans contradiction »." },
          ],
        },
      ],
    },
    {
      id: "probleme",
      titre: "Construire ou évaluer : un problème de calcul",
      blocs: [
        {
          b: "p",
          t: "On peut vouloir qu'un programme fasse le travail. Il y a deux problèmes à ne pas confondre. **Évaluer** (étape 3) : étant donné un cadre d'arguments et d'attaques, calculer les extensions, c'est le sujet des chapitres sur Dung. **Construire** (étape 1) : étant donné une **base de formules**, trouver les arguments et les contre-arguments. Les algorithmes d'évaluation, nombreux (Vreeswijk, Prakken et Sartor, Cayrol et ses collègues), n'aident pas à construire : ils supposent les arguments déjà donnés.",
        },
        {
          b: "def",
          titre: "la méthode naïve avec un prouveur",
          t: [
            "Soit Σ = *{σ₁, …, σₙ}* un support candidat pour une conclusion φ. Pour savoir si ⟨Σ, φ⟩ est un argument, on interroge un prouveur automatique : (1) Σ ⊢ ⊥ ? (la réponse doit être **non**, c'est la cohérence) ; (2) Σ ⊢ φ ? (**oui**, c'est la déduction) ; (3) pour chaque i, Σ ∖ {σᵢ} ⊢ φ ? (**non**, c'est la minimalité). Cela fait **n + 2** requêtes.",
            "Pour trouver **tous** les arguments pour φ dans une base de m formules, il faut faire ces tests sur chacun des **2ᵐ** sous-ensembles : le coût est exponentiel dès que la base est un peu grande.",
          ],
        },
        {
          b: "p",
          t: "D'où l'intérêt de méthodes qui ne regardent que les sous-ensembles prometteurs. La thèse de Badran Raddaoui (Artois, 2013) en présente deux : les **graphes de connexion** d'Efstathiou et Hunter, puis le calcul par les **MUS**, qui est sa propre contribution.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Graphes de connexion (Efstathiou et Hunter, 2008, 2011)", t: "Il faut une base de clauses. La conclusion est un littéral (2008) ou une clause (2011). La méthode ne parcourt que les clauses reliées par des littéraux complémentaires." },
            { titre: "MUS (Raddaoui)", t: "Base de clauses aussi, mais la conclusion peut être une formule quelconque : on la nie, puis on met cette négation en clauses (voir « Formes normales »). La méthode est **complète** : elle atteint tous les arguments de la conclusion." },
          ],
        },
        {
          b: "rem",
          titre: "l'idée directrice : l'absurde",
          t: "Trouver un argument pour φ, c'est chercher une **raison minimale** pour laquelle la base, augmentée de $¬φ$, devient contradictoire. Les formules de la base qui y figurent sont le support ; $¬φ$ joue le rôle de l'hypothèse absurde. Le théorème de « L'argumentation déductive » en donne la version non clausale ; c'est sa version clausale, qui demande plus de soin, qu'on étudie plus loin.",
        },
      ],
    },
    {
      id: "graphes",
      titre: "Les graphes de connexion",
      blocs: [
        {
          b: "histoire",
          titre: "d'où vient le graphe de connexion",
          t: "L'idée est de Robert Kowalski (1975, puis 1979) : pour réduire l'espace de recherche de la résolution dans les programmes logiques, on ne tente de résoudre que des clauses **reliées** par des littéraux complémentaires. Wolfgang Bibel (1993) l'étend à la logique classique. Efstathiou et Hunter (2008) y voient un moyen de **trouver automatiquement** les arguments pour un littéral, puis (2011) pour une clause : les structures de recherche en arbre qu'ils construisent reproduisent la preuve par graphes de connexion.",
        },
        {
          b: "p",
          t: "On travaille ici sur un langage de **clauses** (voir le chapitre « Résolution et SAT » de la « Logique propositionnelle »). Pour une clause α, *Disjuncts*(α) est l'ensemble de ses littéraux.",
        },
        {
          b: "def",
          titre: "graphe de connexion et graphe d'attaque",
          t: [
            "Soit $Δ$ un ensemble de clauses. Le **graphe de connexion** de $Δ$ est un graphe **non orienté** : un nœud par clause, et un arc entre deux clauses dès qu'elles ont un littéral complémentaire ($a$ dans l'une, $¬a$ dans l'autre).",
            "Le **graphe d'attaque** ne garde que les arcs où il y a **exactement un** couple de littéraux complémentaires. On écrit Attack(α, β) = a quand $a$ est un littéral de α et $¬a$ un littéral de β : α « attaque » β sur $¬a$.",
          ],
        },
        {
          b: "ex",
          titre: "pourquoi un seul couple",
          t: "Les clauses $p ∨ q$ et $¬p ∨ ¬q$ ont deux couples complémentaires : on les relie dans le graphe de connexion, mais pas dans le graphe d'attaque. Leur résolvante, sur $p$ comme sur $q$, est une clause tautologique ($q ∨ ¬q$ ou $p ∨ ¬p$), qui n'avance à rien : elles ne « réfutent » l'une l'autre qu'à moitié (voir « Résolution et SAT »).",
        },
        {
          b: "def",
          titre: "graphe fermé, graphe focal, graphe d'interrogation",
          t: [
            "Le **graphe fermé** de $Δ$ est le plus grand sous-graphe du graphe d'attaque où **chaque littéral de chaque clause est attaqué** par une autre clause du sous-graphe. On l'obtient en épluchant : on retire toute clause qui a un littéral non attaqué, et l'on recommence jusqu'à stabilité. Il est **unique**. Les clauses qui ne figurent dans aucun ensemble minimal incohérent n'y ont pas leur place ; pour un MUS de clauses, les nœuds de son graphe fermé sont exactement ses éléments.",
            "Le **graphe focal** Focal($Δ$, α) est le morceau **connexe** du graphe fermé qui contient la clause α ; il est vide si α n'appartient pas au graphe fermé. Seul ce morceau peut contenir le support d'un argument utilisant α.",
            "Le **graphe d'interrogation** d'un littéral α, Query($Δ$, α), est le graphe focal de $¬φ$ dans $Δ ∪ {¬φ}$ : on ajoute à la base la clause $¬φ$, hypothèse de la preuve par l'absurde.",
          ],
        },
        {
          b: "rem",
          titre: "une ambiguïté de la source",
          t: "Raddaoui formule la condition du graphe fermé ainsi : « pour toute clause α, il existe une autre clause β avec a dans α et ¬a dans β ». Lue à la lettre (il suffit qu'**un** littéral de α soit attaqué), elle laisserait entrer des clauses qui ne sont dans aucun MUS. La lecture correcte est « pour **chaque** littéral de α, il existe une clause qui l'attaque » : c'est elle qu'on vient d'employer.",
        },
        {
          b: "ex",
          titre: "un exemple complet : sept clauses et la conclusion $q$",
          t: [
            "Soit $Δ$ numérotée : 1 : $p$ ; 2 : $¬p ∨ q$ ; 3 : $r ∨ s$ ; 4 : $¬r$ ; 5 : $¬s ∨ q$ ; 6 : $t ∨ u$ ; 7 : $¬q ∨ v$. On veut les arguments pour $q$ ; on ajoute donc la clause 0 : $¬q$.",
            "**Graphe de connexion** (sept arcs, tous à un seul couple complémentaire, donc égal ici au graphe d'attaque) : 1–2 sur $p$ ; 2–0 sur $q$ ; 2–7 sur $q$ ; 5–0 sur $q$ ; 5–7 sur $q$ ; 3–4 sur $r$ ; 3–5 sur $s$. La clause 6 n'est reliée à rien.",
            "**Graphe fermé** : la clause 6 a des littéraux non attaqués ($t$, $u$) ; la clause 7 aussi ($v$). On les épluche, et plus rien ne bouge : les autres clauses (0, 1, 2, 3, 4, 5) ont tous leurs littéraux attaqués ($p$ par 2, $¬p$ par 1, $q$ de 2 et de 5 par 0, $r$ par 4, $¬r$ par 3, $s$ par 5, $¬s$ par 3). Ce graphe est connexe : le graphe focal de $¬q$, il coïncide donc avec le graphe d'interrogation. Il élimine les clauses 6 et 7, qui ne serviront dans aucun argument pour $q$.",
          ],
        },
        {
          b: "def",
          titre: "arbre de support (conclusion littérale)",
          t: [
            "Un **arbre de support** pour $Δ$ et un littéral α a pour **racine** la clause $¬φ$. La racine n'a qu'**un seul** fils : une clause qui contient α et qui l'« attaque ». Ensuite, un nœud a un fils pour chacun de ses littéraux **pas encore attaqués** plus haut dans la branche : le fils est une clause qui contient le complémentaire de ce littéral. Une clause figure au plus **une fois par branche**.",
            "Comme $Δ$ est finie et qu'on n'emploie pas deux fois une clause sur une branche, tout arbre de support est **fini**. C'est l'esquisse d'une preuve par résolution de α : ses feuilles sont des clauses dont tous les littéraux sont attaqués.",
          ],
        },
        {
          b: "p",
          t: "Tous les arbres de support ne donnent pas un argument. Deux contraintes, qui garantissent les conditions de la définition d'un argument, sont exigées. La **cohérence** empêche l'arbre de faire dériver un littéral et son complémentaire, ce qui rendrait le support incohérent. La **minimalité** exclut toute clause inutile à la preuve ; et quand deux nœuds doivent être attaqués sur le même littéral, un seul sous-arbre sert aux deux. On parle d'arbre de support **cohérent** et **minimal**.",
        },
        {
          b: "thm",
          nom: "arguments et arbres de support (Efstathiou et Hunter, 2008)",
          t: "Soit α un littéral. ⟨$Γ$, α⟩ est un argument de $Δ$ si et seulement s'il existe un arbre de support cohérent et minimal pour $Δ$ et α dont les nœuds (racine exceptée) portent exactement les clauses de $Γ$.",
        },
        {
          b: "ex",
          titre: "les deux arbres de la conclusion $q$",
          t: [
            "Dans l'exemple précédent, la racine $¬q$ a deux fils possibles, 2 ($¬p ∨ q$) et 5 ($¬s ∨ q$), qui contiennent $q$ (la clause 7 contient $¬q$, non $q$). Cela donne deux arbres.",
            "Arbre A : $¬q$ → $¬p ∨ q$ (attaque sur $q$) → $p$ (attaque sur $¬p$). Support : ${p, ¬p ∨ q}$.",
            "Arbre B : $¬q$ → $¬s ∨ q$ → $r ∨ s$ (attaque sur $¬s$) → $¬r$ (attaque sur $r$). Support : ${r ∨ s, ¬r, ¬s ∨ q}$.",
            "Les arguments pour $q$ sont donc ⟨${p, ¬p ∨ q}$, $q$⟩ et ⟨${r ∨ s, ¬r, ¬s ∨ q}$, $q$⟩, et il n'y en a pas d'autre (on peut le contrôler en examinant tous les sous-ensembles de la base).",
          ],
        },
        {
          b: "ex",
          titre: "un nœud à deux fils",
          t: "Soit $Δ = {p, q, ¬q ∨ p, r, ¬p ∨ ¬r ∨ s}$ et la conclusion $s$. La racine $¬s$ a un seul fils possible, $¬p ∨ ¬r ∨ s$, dont les deux autres littéraux, $¬p$ et $¬r$, doivent être attaqués : il a deux fils. $¬r$ est attaqué par $r$. $¬p$ est attaqué par $p$, ou bien par $¬q ∨ p$, qui à son tour réclame un fils $q$ pour attaquer $¬q$. D'où deux arbres et deux arguments : ⟨${p, r, ¬p ∨ ¬r ∨ s}$, $s$⟩ et ⟨${q, ¬q ∨ p, r, ¬p ∨ ¬r ∨ s}$, $s$⟩.",
        },
        {
          b: "h",
          t: "Quand la conclusion est une clause",
        },
        {
          b: "p",
          t: "Efstathiou et Hunter (2011) étendent la méthode à une conclusion qui est une **clause** α = *a₁ ∨ … ∨ aₙ*. On suppose la négation d'**un** de ses disjoints, *aᵢ* : la racine de l'arbre est $¬aᵢ$. Mais il faut maintenant traiter chaque littéral des clauses du support de manière plus soignée, car les **autres** disjoints de α n'ont pas à être attaqués : ils font partie de ce qu'on veut démontrer.",
        },
        {
          b: "def",
          titre: "arbre de support complet",
          t: "Un arbre de support est **complet** pour $Δ$, α et *aᵢ* quand, pour chaque nœud non racine et chaque littéral $b$ de sa clause, l'une des trois choses se produit : $b$ est l'un des **autres disjoints** de α (il peut rester tel quel) ; ou un arc plus haut dans la branche porte déjà sur $b$ (il a déjà été traité) ; ou le nœud a un **fils** qui attaque $b$. On y ajoute les mêmes contraintes de cohérence et de minimalité (celle-ci se juge par inclusion des ensembles de clauses). Alors ⟨$Γ$, α⟩ est un argument si et seulement si $Γ$ est l'ensemble des clauses d'un tel arbre pour un disjoint *aᵢ*, **racine exclue**.",
        },
        {
          b: "ex",
          titre: "une conclusion à deux disjoints",
          t: [
            "Soit $Δ = {p ∨ q ∨ ¬r, ¬s, ¬q ∨ u ∨ s, v ∨ w, r, ¬p ∨ ¬v}$ et α = $u ∨ w$. On prend pour racine $¬u$. Son fils : $¬q ∨ u ∨ s$ (elle contient $u$). Ses deux autres littéraux : $¬q$ est attaqué par $p ∨ q ∨ ¬r$ ; $s$ l'est par $¬s$. Dans $p ∨ q ∨ ¬r$, le littéral $p$ est attaqué par $¬p ∨ ¬v$ et $¬r$ par $r$. Dans $¬p ∨ ¬v$, le littéral $¬v$ est attaqué par $v ∨ w$, dont l'autre littéral $w$ est justement le disjoint de α qu'on n'a pas supposé faux : il n'a pas à être attaqué.",
            "Le support compte six clauses : ${¬q ∨ u ∨ s, p ∨ q ∨ ¬r, ¬s, ¬p ∨ ¬v, v ∨ w, r}$. Vérifions. Sous l'hypothèse $¬u$ : $v ∨ w$ et $¬p ∨ ¬v$ donnent $w ∨ ¬p$ ; $r$ et $p ∨ q ∨ ¬r$ donnent $p ∨ q$ ; $¬q ∨ u ∨ s$ avec $¬u$ donne $¬q ∨ s$ ; avec $¬s$, $¬q$ ; donc $p$ ; donc $w$. Ainsi $u ∨ w$, et c'est le seul support minimal. Prendre $¬w$ pour racine donnerait le **même** support : le choix du disjoint est sans importance.",
          ],
        },
      ],
    },
    {
      id: "mus",
      titre: "Calculer les arguments par les MUS",
      blocs: [
        {
          b: "p",
          t: "On s'appuie désormais sur le résultat de « L'argumentation déductive » : ⟨$Γ$, $φ$⟩ est un argument si et seulement si $Γ ∪ {¬φ}$ est un sous-ensemble minimal incohérent de $Δ ∪ {¬φ}$. Un **MUS** est la réponse la plus concise à « pourquoi est-ce contradictoire ? » : il n'invoque que les clauses indispensables.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pour défendre φ", t: "On calcule les MUS de $Δ ∪ {¬φ}$ qui contiennent $¬φ$. Le support de l'argument est le MUS privé de $¬φ$." },
            { titre: "Pour attaquer ⟨Γ, φ⟩", t: "On calcule les MUS de $Δ$ (la base seule) qui rencontrent $Γ$. Le support d'un undercut canonique est le MUS privé de $Γ$." },
          ],
        },
        {
          b: "rem",
          titre: "les MUS servent ailleurs",
          t: "Cet outil dépasse l'argumentation. En vérification, un MUS dit quelles contraintes d'un circuit ou d'un programme sont en conflit (McMillan 2005, Andraus et al. 2006). En débogage, il isole les lignes fautives d'un programme (Bailey et Stuckey 2005). En diagnostic de pannes, il délimite le petit groupe de composants mis en cause (Hamscher 1992). C'est le travail de l'avocat qui montre le noyau minimal d'un désaccord.",
        },
        {
          b: "ex",
          titre: "trois arguments, trois MUS",
          t: [
            "Soit $Δ = {r, ¬s, t, ¬t ∨ ¬r, ¬t ∨ s}$. Pour la conclusion $¬r$ : l'argument ⟨${t, ¬t ∨ ¬r}$, $¬r$⟩ ; la négation de $¬r$ est $r$, déjà dans la base, et le MUS est ${r, t, ¬t ∨ ¬r}$. Pour $s$ : ⟨${t, ¬t ∨ s}$, $s$⟩, de MUS ${t, ¬t ∨ s, ¬s}$ de $Δ ∪ {¬s}$. Pour $t$ : ⟨${t}$, $t$⟩, de MUS ${t, ¬t}$.",
            "À chaque fois, le support plus la négation de la conclusion se contredit, et retirer l'un quelconque de ces éléments rétablit la cohérence.",
          ],
        },
        {
          b: "h",
          t: "En clauses, un piège",
        },
        {
          b: "def",
          titre: "notation : la forme clausale de la négation",
          t: "Quand on met $¬φ$ en clauses, on obtient un **ensemble** de clauses. On le note $Λ$ : c'est un ensemble de clauses logiquement équivalent à $¬φ$. Par exemple, pour $φ$ = $p ∨ q$, $Λ = {¬p, ¬q}$ (en passant à la forme normale conjonctive, voir « Formes normales »).",
        },
        {
          b: "piege",
          titre: "tout MUS qui touche $Λ$ n'est pas un argument",
          t: "Quand $¬φ$ devient plusieurs clauses, un MUS de $Δ ∪ Λ$ qui rencontre $Λ$ peut n'en utiliser qu'une partie ; le support qu'on en tire peut alors **contenir un sous-ensemble propre qui prouve déjà φ**, car un autre MUS, plus petit, utilisant d'autres clauses de $Λ$, existe. Croire qu'il suffit de prendre n'importe quel MUS qui contient une clause de $Λ$ est une erreur. (La source renvoie ici à une « proposition 4 du chapitre 3 » : il s'agit en réalité de la proposition 5, celle de l'énoncé non clausal.)",
        },
        {
          b: "ex",
          titre: "le contre-exemple minimal",
          t: [
            "Soit $Δ = {p, ¬p ∨ q}$ et la conclusion $p ∨ q$. Sa négation donne les deux clauses $¬p$ et $¬q$ : $Λ = {¬p, ¬q}$. Les MUS de $Δ ∪ Λ$ sont $Γ₁ = {p, ¬p}$ et $Γ₂ = {p, ¬q, ¬p ∨ q}$. Tous deux rencontrent $Λ$.",
            "$Γ₁$ donne le support ${p}$ : ⟨${p}$, $p ∨ q$⟩ est un argument. $Γ₂$ donne le support ${p, ¬p ∨ q}$, qui **contient** ${p}$ : il n'est pas minimal, ce n'est pas un argument. Le test « le MUS touche $Λ$ » ne suffit donc pas ; il faut éliminer les MUS dont le support en contient un autre.",
          ],
        },
        {
          b: "thm",
          nom: "arguments et MUS en forme clausale (Raddaoui, théorème 5)",
          t: [
            "Soit $Δ$ un ensemble de clauses et φ une formule, $Λ$ la forme clausale de $¬φ$. ⟨$Σ$, φ⟩ est un argument de $Δ$ si et seulement si $Σ = Γ ∖ Λ$ pour un MUS $Γ$ de $Δ ∪ Λ$ tel que :",
            "(1) $Γ ∩ Λ ≠ ∅$ ;",
            "(2) aucun MUS $Γ'$ de $Δ ∪ Λ$ n'a $Γ' ∪ Λ ⊂ Γ ∪ Λ$ (inclusion stricte).",
          ],
          preuve: [
            "(→) Soit ⟨$Σ$, φ⟩ un argument. Comme $Σ ⊢ φ$, $Σ ∪ Λ$ est incohérent : il contient un MUS $Γ = Σ' ∪ Θ$ avec $Σ' ⊆ Σ$ et $Θ ⊆ Λ$. Si $Σ'$ était strictement inclus dans $Σ$, il prouverait déjà φ, contre la minimalité de $Σ$ : donc $Σ' = Σ$. Comme $Σ$ est cohérent, $Θ$ n'est pas vide : (1) est vérifiée, et $Σ = Γ ∖ Λ$. Pour (2), un MUS $Γ'$ avec $Γ' ∪ Λ ⊂ Γ ∪ Λ$ donnerait un sous-ensemble strict de $Σ$ (à savoir $Γ' ∖ Λ$) qui prouve φ : absurde.",
            "(←) Soit $Γ$ un MUS vérifiant (1) et (2) ; posons $Σ = Γ ∖ Λ$. Comme $Γ$ est incohérent, $Σ ∪ Λ$ l'est, donc $Σ ⊢ φ$. Si un $Σ' ⊂ Σ$ prouvait φ, $Σ' ∪ Λ$ contiendrait un MUS $Γ'$ ; alors $Γ' ∖ Λ ⊆ Σ'$, donc $Γ' ∪ Λ ⊆ Σ' ∪ Λ ⊂ Σ ∪ Λ ⊆ Γ ∪ Λ$, ce qui contredit (2). Donc $Σ$ est minimal. Enfin $Σ ⊆ Δ$ (car $Γ ⊆ Δ ∪ Λ$) et $Σ$ est cohérent, puisque $Γ$ est un MUS qui rencontre $Λ$ et que tout sous-ensemble strict d'un MUS est cohérent.",
          ],
        },
        {
          b: "rem",
          titre: "lire la condition (2)",
          t: "On compare les MUS après les avoir **complétés par toutes les clauses de $Λ$** ; si l'un est inclus dans l'autre, le plus gros est éliminé. Le test porte sur $Γ ∪ Λ$ et non sur $Γ$ seul, parce que deux MUS peuvent utiliser des clauses **différentes** de $Λ$ : comparer $Γ$ et $Γ'$ tels quels n'aurait pas de sens. La condition garantit qu'aucun sous-ensemble propre du support ne prouve φ. Dans l'exemple précédent, $Γ₁ ∪ Λ ⊂ Γ₂ ∪ Λ$ : $Γ₂$ est écarté. En résumé : **générer tous les arguments pour φ, c'est calculer les MUS de $Δ ∪ Λ$ qui touchent $Λ$ et ne sont pas dominés**.",
        },
        {
          b: "ex",
          titre: "des MUS qui touchent la négation, un seul argument",
          t: "Soit $Δ = {p ∨ q, ¬p, ¬q ∨ r}$ et la conclusion $q ∨ r$, de négation $Λ = {¬q, ¬r}$. Les MUS de $Δ ∪ Λ$ sont $Γ₁ = {p ∨ q, ¬p, ¬q}$ et $Γ₂ = {p ∨ q, ¬p, ¬q ∨ r, ¬r}$ ; tous deux touchent $Λ$. Mais $Γ₁ ∪ Λ = {p ∨ q, ¬p, ¬q, ¬r}$ est strictement inclus dans $Γ₂ ∪ Λ$, qui contient en plus $¬q ∨ r$ : $Γ₂$ est dominé. L'unique argument est ⟨${p ∨ q, ¬p}$, $q ∨ r$⟩.",
        },
        {
          b: "h",
          t: "Les contre-arguments",
        },
        {
          b: "p",
          t: "Pour un arbre argumentatif (« L'argumentation déductive »), il faut calculer des undercuts canoniques de la racine, puis des undercuts canoniques de ceux-ci. Cette génération est plus simple, car **seuls les MUS de $Δ$** interviennent, non ceux de $Δ ∪ Λ$ : un conflit qui ne touche pas le support n'attaque pas l'argument.",
        },
        {
          b: "thm",
          nom: "undercuts canoniques et MUS (Raddaoui, corollaire 4)",
          t: [
            "Soit $Δ$ un ensemble de clauses et ⟨$Σ$, φ⟩ un argument, Σ = *{σ₁, …, σₙ}*. ⟨$Θ$, ¬⋀$Σ$⟩ est un undercut canonique de ⟨$Σ$, φ⟩ si et seulement si $Θ = Γ ∖ Σ$ pour un MUS $Γ$ de $Δ$ tel que :",
            "(1) $Γ ∩ Σ ≠ ∅$ ;",
            "(2) aucun MUS $Γ'$ de $Δ$ n'a $Γ' ∪ Σ ⊂ Γ ∪ Σ$.",
          ],
          preuve: [
            "Un undercut canonique est un argument dont la conclusion est la négation de tout le support $Σ$ ; la forme clausale de cette négation est $Σ$ lui-même, et comme $Σ ⊆ Δ$, on a $Δ ∪ Σ = Δ$.",
            "(→) Si ⟨$Θ$, ¬⋀$Σ$⟩ est un undercut canonique, c'est un argument ; le théorème 5, avec $Λ = Σ$, donne un MUS $Γ$ de $Δ ∪ Σ = Δ$ tel que $Θ = Γ ∖ Σ$, et les conditions (1) et (2) du théorème deviennent celles du corollaire. (←) Si $Γ$ est un MUS de $Δ$ vérifiant (1) et (2), le théorème 5, appliqué à la conclusion ¬⋀$Σ$ (pour laquelle $Λ = Σ$), affirme que ⟨$Γ ∖ Σ$, ¬⋀$Σ$⟩ est un argument ; sa conclusion étant la négation de tout le support de ⟨$Σ$, φ⟩, c'est un undercut canonique.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Lister les MUS de $Δ$.",
            "Garder ceux qui **rencontrent** le support $Σ$.",
            "Retirer ceux dont le complément de $Σ$ en contient un autre (la condition (2) du corollaire).",
            "Pour chacun des MUS restants $Γ$, le support de l'undercut canonique est $Γ ∖ Σ$ ; sa conclusion est la négation de la conjonction de $Σ$.",
          ],
        },
        {
          b: "ex",
          titre: "un seul undercut canonique",
          t: "Soit $Δ = {p, q, ¬p, p ∨ ¬q, q ∨ r}$ et l'argument ⟨${p, q}$, $p ∧ q$⟩. Les MUS de $Δ$ sont $Γ₁ = {p, ¬p}$ et $Γ₂ = {¬p, q, p ∨ ¬q}$ ; la clause $q ∨ r$ n'est dans aucun. Les deux rencontrent $Σ = {p, q}$. $Γ₁ ∖ Σ = {¬p}$ ; $Γ₂ ∖ Σ = {¬p, p ∨ ¬q}$ contient ${¬p}$ : il est éliminé. Le seul undercut canonique est ⟨${¬p}$, $¬(p ∧ q)$⟩.",
        },
        {
          b: "ex",
          titre: "deux undercuts qui ne se dominent pas",
          t: "Avec $Δ = {p, q, ¬p, ¬q}$ et l'argument ⟨${p, q}$, $p ∧ q$⟩, les MUS sont ${p, ¬p}$ et ${q, ¬q}$. On obtient ${¬p}$ et ${¬q}$, qu'aucune inclusion ne compare : deux undercuts canoniques, ⟨${¬p}$, $¬(p ∧ q)$⟩ et ⟨${¬q}$, $¬(p ∧ q)$⟩.",
        },
      ],
    },
    {
      id: "algorithmes",
      titre: "Les algorithmes BA et BT",
      blocs: [
        {
          b: "p",
          t: "Reste à savoir **calculer** les MUS. On retrouve ici le calcul des **CoMSS** du chapitre « L'argumentation déductive » : un CoMSS est un ensemble intersectant minimal de la famille des MUS, et réciproquement ; on peut donc passer des uns aux autres. Calculer un MUS exige déjà des tests de minimalité semblables à la condition (2) : le compléter ensuite par $Λ$ répéterait ces tests. On les évite en construisant les MUS **depuis les CoMSS**, en prenant une clause dans chaque CoMSS. Les clauses de $Λ$ forment un **groupe** : en choisir une revient à choisir le groupe, et tout MUS retenu doit contenir au moins une clause de $Λ$.",
        },
        {
          b: "histoire",
          titre: "les méthodes complètes de calcul des MUS",
          t: "Énumérer tous les MUS d'une base est difficile (la complexité est donnée dans « L'argumentation déductive », section sur les travaux de Raddaoui). Deux familles de méthodes **complètes** ont pourtant été mises au point. Une approche **exhaustive** (Liffiton et Sakallah, 2008) part des ensembles de clauses à retirer pour rétablir la cohérence, les CoMSS. Une approche **hybride** (Grégoire, Mazure et Piette, 2009) parcourt l'espace de recherche de façon stochastique pour estimer, heuristiquement, quelles clauses peuvent appartenir à un MUS, avant de le confirmer. Cédric Piette en a donné un état de l'art (2007).",
        },
        {
          b: "def",
          titre: "HYCAM",
          t: "**HYCAM** (*HYbridization for Computing All MUS*, Grégoire et al.) est un solveur exhaustif d'ensembles minimalement insatisfiables. Il combine la recherche des CoMSS et la construction des MUS comme ensembles intersectants minimaux. C'est l'outil de base des deux algorithmes de Raddaoui.",
        },
        {
          b: "def",
          titre: "l'algorithme BA : tous les arguments pour φ",
          t: [
            "**Entrée** : un ensemble de clauses $Δ$ et une formule φ. **Sortie** : l'ensemble des arguments pour φ.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Calculer $Λ$, la forme clausale de $¬φ$.",
            "Extraire de $Δ ∪ Λ$ les MUS qui contiennent au moins une clause de $Λ$. Pour cela, on modifie la procédure de HYCAM qui produit les CoMSS (Camus-mus) pour ne calculer que ceux qui rencontrent $Λ$ : on gagne en temps et en espace, puisqu'on évite les MUS inutiles. Soit Θ l'ensemble obtenu.",
            "Pour chaque MUS $Γ$ de Θ : si $Γ$ rencontre $Λ$ et si aucun autre MUS $Γ'$ de Θ n'a $Λ ∪ Γ' ⊂ Λ ∪ Γ$, ajouter l'argument ⟨$Γ ∖ Λ$, φ⟩.",
            "Retourner l'ensemble des arguments.",
          ],
        },
        {
          b: "def",
          titre: "l'algorithme BT : l'arbre argumentatif complet",
          t: "**Entrée** : un ensemble de clauses $Δ$, une formule φ et un argument A pour φ (la racine). **Sortie** : l'arbre argumentatif complet de racine A.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Calculer avec HYCAM l'ensemble Θ de tous les MUS de $Δ$.",
            "Empiler A sur une pile.",
            "Tant que la pile n'est pas vide : dépiler un argument ⟨$Σ$, β⟩ (la fonction Support en extrait $Σ$) ; calculer l'union $Θ$ des supports de ses **ancêtres** (la fonction SupAnc).",
            "Pour chaque MUS $Γ$ de Θ : si $Γ$ rencontre $Σ$, si $Γ ∖ Σ$ n'est **pas inclus** dans $Θ$, et si aucun autre MUS $Γ'$ de Θ n'a $Σ ∪ Γ' ⊂ Σ ∪ Γ$, ajouter ⟨$Γ ∖ Σ$, ¬⋀$Σ$⟩ comme fils du nœud dépilé et l'empiler.",
            "Retourner l'arbre.",
          ],
        },
        {
          b: "rem",
          titre: "le rôle de SupAnc : ne pas boucler",
          t: "La condition « $Γ ∖ Σ$ n'est pas inclus dans $Θ$ » est la condition anti-boucle de la définition d'un arbre argumentatif : un contre-argument doit apporter au moins une **formule nouvelle** par rapport aux supports de ses ancêtres. C'est elle qui garantit la terminaison, puisque chaque fils ajoute au moins une formule inédite parmi un nombre fini. La pile fournit un parcours en profondeur.",
        },
        {
          b: "ex",
          titre: "BT pas à pas",
          t: [
            "Soit $Δ = {p, ¬r, ¬p, r, ¬p ∨ q, ¬r ∨ ¬p}$ et la thèse $p ∧ q$. Les MUS de $Δ$ sont $Γ₁ = {p, ¬p}$, $Γ₂ = {p, r, ¬r ∨ ¬p}$ et $Γ₃ = {r, ¬r}$. La racine est R = ⟨${p, ¬p ∨ q}$, $p ∧ q$⟩, avec $Σ = {p, ¬p ∨ q}$ et $Θ$ vide.",
            "Fils de R. $Γ₁$ rencontre $Σ$ et $Γ₁ ∖ Σ = {¬p}$ : fils F₁ = ⟨${¬p}$, $¬(p ∧ (¬p ∨ q))$⟩. $Γ₂$ rencontre $Σ$ et $Γ₂ ∖ Σ = {r, ¬r ∨ ¬p}$ : fils F₂ = ⟨${r, ¬r ∨ ¬p}$, $¬(p ∧ (¬p ∨ q))$⟩. $Γ₃$ ne rencontre pas $Σ$ : il ne fournit aucun fils direct.",
            "Sous F₂ : $Σ = {r, ¬r ∨ ¬p}$, $Θ = {p, ¬p ∨ q}$. $Γ₃$ rencontre $Σ$ et $Γ₃ ∖ Σ = {¬r}$ n'est pas inclus dans $Θ$ : petit-fils G = ⟨${¬r}$, $¬(r ∧ (¬r ∨ ¬p))$⟩. $Γ₂$ ne convient pas : $Γ₂ ∖ Σ = {p}$ est déjà dans $Θ$.",
            "Sous F₁ : $Γ₁ ∖ {¬p} = {p}$ est dans $Θ = {p, ¬p ∨ q}$ : arrêt. Sous G : $Γ₃ ∖ {¬r} = {r}$ est dans $Θ$, qui contient maintenant les supports de R et de F₂ : arrêt. La pile est vide.",
            "**Jugement** (marquage U/D) : G et F₁ sont des feuilles, donc U. F₂ a un fils U (G) : D. R a un fils U (F₁) : D. La thèse $p ∧ q$ n'est donc pas justifiée.",
          ],
        },
        {
          b: "rem",
          titre: "une erreur à ne pas reprendre",
          t: "La source explique l'absence de $Γ₃$ parmi les fils directs de R en disant que ⟨$Γ₃ ∖ Σ$, ¬⋀$Σ$⟩ « n'est pas un argument ». La vraie raison est plus simple : $Γ₃$ **ne rencontre pas** $Σ$, la première condition du corollaire échoue. Ses clauses $r$ et $¬r$ ne touchent en rien le support $p, ¬p ∨ q$.",
        },
        {
          b: "rem",
          titre: "exponentiels, mais à cause des MUS",
          t: "BA et BT sont exponentiels dès que le nombre de MUS l'est : le coût vient de l'énumération des MUS par HYCAM, non des tests ajoutés par BA et BT, qui sont polynomiaux en nombre de MUS (ce sont des comparaisons d'ensembles de clauses). Les solveurs de MUS résolvent des problèmes de satisfiabilité : tant qu'on ne sait pas que P = NP, ils restent exponentiels dans le pire cas ; le nombre de MUS peut lui-même être exponentiel ; et ils demandent des clauses, non des formules arbitraires : une conclusion quelconque doit d'abord être mise en forme normale conjonctive.",
        },
        {
          b: "h",
          t: "Essais sur des instances réelles",
        },
        {
          b: "p",
          t: "L'algorithme BA a été codé en C et essayé sur des bases CNF structurées (issues des compétitions SAT : circuits, factorisation, configuration automobile) et sur des bases aléatoires. Pour chaque instance on note le nombre de variables et de clauses, la conclusion choisie (la négation d'une clause de la base), le nombre d'arguments (égal au nombre de MUS qui rencontrent la négation de la conclusion), leur taille moyenne et le temps.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La conclusion compte", t: "Sur la même base (barrel2, 159 clauses), deux conclusions donnent 18 et 27 arguments." },
            { titre: "Parfois aucun argument", t: "Sur ezfact32-1 (4 777 clauses), 0 : aucun MUS ne contient la négation de la conclusion choisie." },
            { titre: "Le temps suit les MUS, non la taille", t: "Une base de 8 687 clauses (C202_FW_SZ_123) donne 4 arguments en 18,3 s ; une autre de 5 083 clauses (C170_FR_SZ_92), 267 arguments en 70,5 s." },
            { titre: "Les bases aléatoires", t: "random_1 : 5 107 arguments en 0,52 s ; random_2 : 60 253 arguments en 24,7 s." },
          ],
        },
        {
          b: "p",
          t: "Lecture : le calcul reste praticable sur de grandes bases CNF de problèmes réels, **à condition que le nombre de MUS pertinents le soit**. Quand il est grand, le temps l'est aussi.",
        },
        {
          b: "h",
          t: "Bilan et prolongements",
        },
        {
          b: "cartes",
          items: [
            { titre: "Généralité", t: "Toute formule peut être conclusion : on la nie et on la met en clauses. Les méthodes à graphe de connexion se limitent aux conclusions littérales ou clausales." },
            { titre: "Complétude", t: "Tout argument d'une conclusion donnée est produit." },
            { titre: "Arbres complets", t: "Tous les contre-arguments pertinents (les undercuts canoniques admissibles) sont construits." },
            { titre: "Limite", t: "L'explosion combinatoire du nombre de MUS ; la validation reste empirique, sur des instances SAT réelles." },
          ],
        },
        {
          b: "rem",
          titre: "perspectives",
          t: "Mettre une formule en forme normale conjonctive peut en faire exploser la taille (distributivité). Poole (1984) propose d'introduire une variable pour chaque sous-formule conjonctive et de travailler sur des clauses courtes, au prix de variables supplémentaires : c'est le principe de la transformation de Tseitin du chapitre « Formes normales » de la « Logique propositionnelle ». Raddaoui y voit un moyen d'accélérer BA et BT, et envisage une extension à la logique des prédicats, pour un fragment décidable.",
        },
        {
          b: "retenir",
          t: [
            "Processus argumentatif : base de connaissances → arguments → conflits → statuts → conclusions. La génération est monotone, l'évaluation non monotone. Dung n'en traite que le milieu.",
            "Quatre familles par degré d'abstraction : abstraite (Dung), hypothétique (BDKT : suppositions et contraires), défaisable (DeLP : règles strictes et défaisables, spécificité), logique (Pollock, Amgoud et Cayrol, Besnard et Hunter).",
            "Tester un argument avec un prouveur : n + 2 requêtes ; chercher tous les arguments : 2ᵐ sous-ensembles.",
            "Graphe de connexion : un nœud par clause, un arc par littéral complémentaire ; graphe d'attaque : un seul couple ; graphe fermé : tout littéral attaqué ; graphe d'interrogation d'un littéral α : graphe focal de $¬φ$ dans $Δ ∪ {¬φ}$. Les arbres de support cohérents et minimaux donnent exactement les arguments.",
            "En clauses : ⟨$Σ$, φ⟩ est un argument ssi $Σ = Γ ∖ Λ$ pour un MUS $Γ$ de $Δ ∪ Λ$ qui touche $Λ$ et n'est dominé par aucun autre MUS une fois complété par $Λ$. Un undercut canonique correspond de même à un MUS de $Δ$.",
            "BA calcule tous les arguments pour φ, BT l'arbre complet ; l'un et l'autre reposent sur HYCAM et sont exponentiels au pire.",
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("k1", 1, ["processus"], "Dans quel ordre se déroulent les quatre étapes du processus argumentatif ?", [
      o("Construire les arguments, repérer leurs conflits, évaluer leur statut, retenir les conclusions.", "C'est l'ordre : on ne peut évaluer qu'après avoir défini les attaques, ni retenir de conclusions avant d'avoir des statuts.", true),
      o("Évaluer le statut, construire les arguments, repérer les conflits, retenir les conclusions.", "On ne peut pas évaluer le statut d'arguments qui n'existent pas encore."),
      o("Repérer les conflits, retenir les conclusions, construire les arguments, évaluer.", "Les conflits portent sur des arguments, qu'il faut donc d'abord construire."),
    ]),
    vf("k2", 1, ["processus"], "Le cadre de Dung traite la génération des arguments et la nature de leurs conflits.", false, "Il les ignore : il reçoit un graphe d'attaques déjà donné et se concentre sur l'évaluation (étape 3)."),
    qcm("k3", 1, ["familles", "bdkt"], "Dans quelle famille un argument est-il un ensemble de suppositions accompagné d'une conclusion ?", [
      o("L'argumentation hypothétique (BDKT).", "L'attaque y vise une supposition : un argument en attaque un autre si sa conclusion est le contraire d'une supposition de l'autre.", true),
      o("L'argumentation abstraite de Dung.", "Chez Dung, l'argument n'a aucune structure interne."),
      o("L'argumentation défaisable.", "Un argument y est un ensemble minimal de règles défaisables."),
    ]),
    vf("k4", 1, ["statut"], "Un argument est bon ou mauvais en soi, indépendamment des autres arguments en présence.", false, "Le statut dépend de l'ensemble des arguments : un argument accepté dans un ensemble peut être rejeté dans un autre."),
    qcm("k5", 1, ["champs", "processus"], "Laquelle de ces utilisations relève de l'argumentation formelle en intelligence artificielle ?", [
      o("Aligner deux ontologies en pesant les arguments pour et contre l'identification de concepts.", "C'est un champ d'application cité, avec le droit, la médecine, la négociation et la décision.", true),
      o("Remplacer toute démonstration mathématique par un vote.", "L'argumentation formelle ne remet pas en cause la preuve déductive ; elle traite le raisonnement avec des informations imparfaites."),
      o("Supprimer d'une base toute information contradictoire avant de raisonner.", "L'argumentation garde la base incohérente et raisonne dessus."),
    ]),
    qcm("k6", 2, ["base", "processus"], "Que devient le raisonnement quand la base de connaissances est incohérente ?", [
      o("Il continue : on garde la base, on construit des arguments pour et contre, et l'on évalue.", "C'est le principe du processus argumentatif ; la déduction classique, elle, exploserait.", true),
      o("Il s'arrête : on ne peut plus rien conclure.", "On peut au contraire continuer, en jugeant les arguments."),
      o("Il conclut tout : c'est l'explosion.", "C'est ce qui arrive à la déduction classique, pas à l'argumentation."),
    ]),
    qcm("k7", 2, ["formes"], "Avec quelle forme d'argument peut-on attaquer chaque étape intermédiaire d'un raisonnement ?", [
      o("L'arbre d'inférences ou la séquence d'inférences.", "Chaque étape y est un objet explicite, donc attaquable ; les sous-arguments sont des sous-arbres.", true),
      o("Le couple prémisses-conclusion.", "On n'y garde que les prémisses et la conclusion : la déduction reste implicite, on n'attaque que les prémisses ou la conclusion."),
      o("Aucune des trois.", "Les deux premières le permettent."),
    ]),
    qcm("k8", 2, ["statut"], "Parmi ces critères, lequel n'est pas cité pour attribuer un statut à un argument ?", [
      o("La couleur du graphe d'attaques.", "Ce n'est pas un critère : le graphe est un outil de représentation, non un critère de force.", true),
      o("La spécificité (Simari et Loui).", "Le plus précis l'emporte : c'est un critère de comparaison."),
      o("Le degré de conflit (Besnard et Hunter).", "Le nombre et la force des attaquants comptent dans les catégoriseurs."),
      o("La probabilité de l'argument (Hunter).", "On attribue à chaque argument une probabilité."),
    ]),
    nb("k9", 2, ["construire-evaluer"], "Pour vérifier avec un prouveur qu'un support de 4 formules et une conclusion forment un argument, combien de requêtes faut-il en tout ?", 6, "Une pour la cohérence, une pour la déduction, et une par formule retirée pour la minimalité  : 4 + 2 = 6."),
    nb("k10", 2, ["construire-evaluer"], "Pour chercher tous les arguments d'une conclusion dans une base de 6 formules, combien de sous-ensembles faut-il examiner a priori ?", 64, "Chaque formule est dans le sous-ensemble ou non : 2⁶ = 64 sous-ensembles (le vide compris)."),
    val("k11", 2, ["construire-evaluer"], ["p", "¬p ∨ q"], "q", "Le support ${p, ¬p ∨ q}$ entraîne $q$ : c'est la condition de déduction de la méthode naïve. Il reste à tester la cohérence et la minimalité."),
    val("k12", 2, ["construire-evaluer", "mus-clausal"], ["p ∨ q", "¬p"], "q", "Valide : le support entraîne $q$ (syllogisme disjonctif). C'est un support minimal, car chacune des deux prémisses seule n'entraîne pas $q$."),
    vf("k13", 2, ["bdkt"], "Dans un système hypothétique, un ensemble de suppositions $Δ$ en attaque un autre quand T ∪ $Δ$ dérive le contraire d'une supposition de l'autre.", true, "C'est la définition : l'attaque porte sur les suppositions, par la dérivation de leur contraire à partir des connaissances et de l'ensemble attaquant."),
    acc("k14", 2, ["bdkt", "familles"], nixon, "a", "preferee", "credule"),
    qcm("k15", 3, ["bdkt"], "Dans l'exemple de Titi, quelle est la situation après qu'on a ajouté « Titi est un pingouin » et « un pingouin est anormal » ?", [
      o("La supposition « normal » est attaquée par l'ensemble vide de suppositions : plus aucun ensemble admissible ne la contient.", "T seul dérive déjà « anormal », contraire de « normal » : l'attaque ne dépend d'aucune supposition.", true),
      o("La supposition « normal » reste admissible.", "Elle est attaquée par ∅, donc elle ne se défend pas."),
      o("« Titi vole » devient sceptiquement accepté.", "L'argument pour « vole » repose sur « normal », qui n'est plus acceptable."),
    ]),
    qcm("k16", 3, ["defaisable"], "Titi est un pingouin ; « un pingouin est un oiseau » est stricte, « les oiseaux volent » et « les pingouins ne volent pas » sont défaisables. Qui l'emporte par spécificité ?", [
      o("« Titi ne vole pas », car être pingouin entraîne être oiseau et non l'inverse.", "La condition « pingouin » est plus précise que « oiseau ».", true),
      o("« Titi vole », car il y a plus d'oiseaux que de pingouins.", "La spécificité récompense la précision, non le nombre."),
      o("Aucun : les deux règles défaisables ont le même poids.", "La spécificité ne se confond pas avec une priorité explicite : elle suffit ici à trancher."),
    ]),
    vf("k17", 3, ["defaisable"], "En DeLP, on peut poser une priorité entre deux règles strictes.", false, "Les règles strictes sont fiables : il n'y a pas de priorité entre elles. Les priorités n'ont de sens qu'entre règles défaisables."),
    qcm("k18", 3, ["defaisable", "familles"], "Quelle est la limite principale de la famille défaisable, par rapport à la logique classique ?", [
      o("L'absence d'une syntaxe, d'une sémantique et d'une théorie de la preuve complètes.", "C'est la limite relevée : pas de théorèmes de correction et de complétude comme en logique classique.", true),
      o("Elle ne sait pas représenter les exceptions.", "C'est précisément sa force."),
      o("Elle ne peut exprimer que des arguments sans structure interne.", "Au contraire : elle est plus expressive que l'abstrait."),
    ]),
    qcm("k19", 3, ["pollock"], "Que dit la thèse de Pollock sur la validité déductive ?", [
      o("Beaucoup de raisonnements non valides déductivement justifient pourtant leur conclusion, qui reste défaisable.", "Pollock dépasse la tradition qui exigeait la validité déductive et propose la justification défaisable.", true),
      o("Un raisonnement n'est bon que s'il est déductivement valide.", "C'est précisément la tradition que Pollock veut dépasser."),
      o("Les raisons prima facie ne peuvent jamais être rétractées.", "Elles peuvent l'être : c'est le sens de « défaisable »."),
    ]),
    qcm("k20", 3, ["pollock"], "Dans un argument suppositionnel de Pollock, que fait la règle de conditionnalisation ?", [
      o("Elle tire « P → Q » d'un raisonnement qui obtient Q sous l'hypothèse P, et décharge cette hypothèse.", "On suppose P, on obtient Q, puis on conclut au conditionnel sans plus dépendre de P.", true),
      o("Elle ajoute à chaque ligne un degré de justification.", "Les degrés caractérisent déjà les arguments linéaires."),
      o("Elle choisit entre deux arguments contradictoires.", "Ce n'est pas son rôle : elle sert à décharger une hypothèse."),
    ]),
    vf("k22", 3, ["amgoud-cayrol"], "Chez Amgoud et Cayrol, B = ⟨{¬p ∨ ¬q}, ¬p ∨ ¬q⟩ coupe A = ⟨{p, q, r}, p ∧ q ∧ r⟩.", false, "L'undercut d'Amgoud et Cayrol exige que la conclusion de l'attaquant nie **une** prémisse isolée ; $¬p ∨ ¬q$ nie la conjonction de deux prémisses."),
    qcm("k23", 4, ["amgoud-cayrol"], "Soit A = ⟨{p, q, r}, p ∧ q ∧ r⟩ et B = ⟨{¬p ∨ ¬q}, ¬p ∨ ¬q⟩. Quelle affirmation est vraie ?", [
      o("B attaque A sans être un undercut ni dans la version attribuée à Pollock (support entier), ni chez Amgoud et Cayrol (une seule prémisse).", "B nie la conjonction de deux prémisses, ni d'une seule, ni de toutes : seul un undercut portant sur une partie du support (Besnard et Hunter) la compte.", true),
      o("B est un undercut chez Amgoud et Cayrol.", "Il faudrait que la négation de sa conclusion, $p ∧ q$, soit équivalente à une prémisse isolée."),
      o("B est un undercut dans la version attribuée à Pollock.", "Il faudrait que sa conclusion nie la conjonction de **tout** le support, $¬(p ∧ q ∧ r)$."),
    ]),
    nb("k24", 3, ["connexion"], "On considère {p ∨ q, ¬p ∨ ¬q, ¬p, q ∨ r}. Combien d'arcs compte le graphe de connexion ?", 3, "Les clauses 1 et 2 ont deux couples complémentaires (p, q) ; 1 et 3 ont $p$ et $¬p$ ; 2 et 4 ont $¬q$ et $q$. Les autres paires n'ont aucun littéral complémentaire."),
    nb("k25", 3, ["connexion"], "Dans la même base {p ∨ q, ¬p ∨ ¬q, ¬p, q ∨ r}, combien d'arcs compte le graphe d'attaque ?", 2, "Il ne garde que les arcs à un seul couple complémentaire : 1–3 et 2–4. L'arc 1–2 a deux couples, il disparaît."),
    nb("k26", 3, ["ferme-focal", "connexion"], "Soit la base 1 : $p$ ; 2 : $¬p ∨ q$ ; 3 : $r ∨ s$ ; 4 : $¬r$ ; 5 : $¬s ∨ q$ ; 6 : $t ∨ u$ ; 7 : $¬q ∨ v$, à laquelle on ajoute $¬q$. Combien de clauses de la base initiale (la clause ajoutée exclue) restent dans le graphe d'interrogation pour $q$ ?", 5, "Les clauses 6 et 7 ont des littéraux non attaqués ($t$, $u$ ; $v$) et sont épluchées. Les clauses 1 à 5 restent, avec $¬q$."),
    qcm("k27", 3, ["ferme-focal"], "Dans cette base, pourquoi la clause $¬q ∨ v$ disparaît-elle du graphe fermé alors qu'elle est reliée à d'autres clauses ?", [
      o("Son littéral $v$ n'est attaqué par aucune clause.", "Le graphe fermé exige que **chaque** littéral de chaque clause soit attaqué ; une clause reliée peut donc être éliminée.", true),
      o("Elle ne contient aucun littéral complémentaire d'une autre clause.", "Si : $¬q$ est complémentaire de $q$ dans $¬p ∨ q$."),
      o("Elle est une clause tautologique.", "Elle ne contient pas à la fois un littéral et son complémentaire."),
    ]),
    nb("k28", 3, ["arbre-support", "ferme-focal"], "Dans cette même base, combien d'arguments y a-t-il pour $q$ ?", 2, "Les arbres de support cohérents et minimaux sont deux : ${p, ¬p ∨ q}$ et ${r ∨ s, ¬r, ¬s ∨ q}$."),
    nb("k29", 4, ["arbre-support"], "Soit $Δ = {p, q, ¬q ∨ p, r, ¬p ∨ ¬r ∨ s}$ et la conclusion $s$. Quel est, en nombre de clauses, le plus gros support d'un argument pour $s$ ?", 4, "Les deux supports sont ${p, r, ¬p ∨ ¬r ∨ s}$ (3 clauses) et ${q, ¬q ∨ p, r, ¬p ∨ ¬r ∨ s}$ (4 clauses). Aucun n'inclut l'autre."),
    qcm("k30", 3, ["arbre-support"], "Combien de fils la racine d'un arbre de support (conclusion littérale) possède-t-elle ?", [
      o("Un seul : une clause qui contient la conclusion α.", "La racine $¬φ$ n'a qu'un fils ; c'est le choix de ce fils qui distingue les arbres.", true),
      o("Autant que de clauses de la base.", "Seules les clauses qui contiennent α conviennent, et une seule à la fois."),
      o("Aucun : la racine est une feuille.", "Un arbre sans fils n'est pas une esquisse de preuve."),
    ]),
    nb("k31", 4, ["conclusion-clause"], "Soit $Δ = {p ∨ q ∨ ¬r, ¬s, ¬q ∨ u ∨ s, v ∨ w, r, ¬p ∨ ¬v}$ et la conclusion $u ∨ w$. Combien de clauses compte l'unique support d'argument ?", 6, "Toutes les clauses de la base y servent : l'arbre de racine $¬u$ en utilise six, et $v ∨ w$ attaque $¬v$ en gardant $w$, disjoint de la conclusion."),
    vf("k32", 4, ["conclusion-clause"], "Dans un arbre de support complet pour une conclusion clause, tous les littéraux de chaque clause du support doivent être attaqués, sans exception.", false, "Les autres disjoints de la conclusion n'ont pas à être attaqués : ils font partie de ce qu'on démontre."),
    vf("k33", 3, ["mus-clausal"], "Si $Λ$ est la forme clausale de $¬φ$, tout MUS de $Δ ∪ Λ$ qui contient une clause de $Λ$ donne un argument pour φ.", false, "Il peut contenir un support qui n'est pas minimal : un autre MUS, utilisant d'autres clauses de $Λ$, peut avoir un support plus petit. Il faut encore éliminer les MUS dominés."),
    qcm("k34", 4, ["theoreme-mus", "mus-clausal"], "Soit $Δ = {p, ¬p ∨ q}$ et la conclusion $p ∨ q$. Que vaut le support obtenu du MUS ${p, ¬q, ¬p ∨ q}$ de $Δ ∪ {¬p, ¬q}$ ?", [
      o("${p, ¬p ∨ q}$, qui n'est pas minimal : ce n'est pas un support d'argument.", "Il contient ${p}$, qui prouve déjà $p ∨ q$ : le MUS est dominé par ${p, ¬p}$.", true),
      o("${p, ¬p ∨ q}$, un support d'argument.", "Il n'est pas minimal : ${p}$ suffit."),
      o("${p}$, un support d'argument.", "${p}$ vient de l'autre MUS, ${p, ¬p}$."),
    ]),
    nb("k35", 4, ["theoreme-mus"], "Soit $Δ = {p ∨ q, ¬p, ¬q ∨ r}$ et la conclusion $q ∨ r$, de négation $Λ = {¬q, ¬r}$. Combien de MUS de $Δ ∪ Λ$ rencontrent $Λ$ ?", 2, "${p ∨ q, ¬p, ¬q}$ et ${p ∨ q, ¬p, ¬q ∨ r, ¬r}$."),
    nb("k36", 4, ["theoreme-mus", "mus-clausal"], "Dans la même base, combien d'arguments pour $q ∨ r$ ?", 1, "Le second MUS est dominé par le premier (son complété est strictement plus grand) : seul ⟨${p ∨ q, ¬p}$, $q ∨ r$⟩ est un argument."),
    qcm("k37", 4, ["theoreme-mus"], "Pourquoi la condition (2) du théorème compare-t-elle $Γ ∪ Λ$ et $Γ' ∪ Λ$, et non $Γ$ et $Γ'$ ?", [
      o("Deux MUS peuvent utiliser des clauses différentes de $Λ$ ; on les complète donc par $Λ$ tout entier avant de les comparer.", "Sans cela, la comparaison dépendrait de la partie de $Λ$ que chaque MUS emploie, et non de la partie qu'il emprunte à la base.", true),
      o("Pour que $Γ$ et $Γ'$ soient cohérents.", "Un MUS est toujours incohérent, mais tous ses sous-ensembles stricts sont cohérents."),
      o("Parce que $Λ$ est toujours vide.", "$Λ$ est non vide : il contient la négation de la conclusion en clauses."),
    ]),
    nb("k38", 4, ["contre-arguments"], "Soit $Δ = {p, q, ¬p, ¬q}$ et l'argument ⟨${p, q}$, $p ∧ q$⟩. Combien d'undercuts canoniques a-t-il ?", 2, "Les MUS ${p, ¬p}$ et ${q, ¬q}$ rencontrent le support ; les compléments ${¬p}$ et ${¬q}$ ne s'incluent pas."),
    nb("k39", 4, ["contre-arguments"], "Soit $Δ = {p, q, ¬p ∨ ¬q}$ et l'argument ⟨${p, q}$, $p ∧ q$⟩. Combien d'undercuts canoniques a-t-il ?", 1, "Le seul MUS de $Δ$ est $Δ$ lui-même, dont le complément du support est ${¬p ∨ ¬q}$."),
    qcm("k40", 4, ["contre-arguments"], "Pourquoi, pour générer les contre-arguments, n'a-t-on besoin que des MUS de $Δ$ et non de $Δ ∪ Λ$ ?", [
      o("La conclusion d'un undercut canonique est la négation du support, dont la forme clausale est le support lui-même, déjà dans $Δ$.", "Ainsi $Δ ∪ Λ = Δ$ : les MUS à considérer sont ceux de la base seule.", true),
      o("Parce que les undercuts sont toujours des tautologies.", "Un undercut est un argument, non une tautologie."),
      o("Parce que $Δ$ est toujours cohérente.", "Une base cohérente n'aurait aucun undercut ; ici la base est justement incohérente."),
    ]),
    qcm("k41", 3, ["algorithmes"], "Quel est le rôle de HYCAM dans les algorithmes BA et BT ?", [
      o("Il énumère les MUS, à partir des CoMSS ; BA et BT filtrent et assemblent ensuite les arguments.", "C'est l'outil de base des deux algorithmes ; BA restreint son calcul aux CoMSS qui rencontrent la négation de la conclusion.", true),
      o("Il met la conclusion en forme normale conjonctive.", "C'est le rôle de la première étape de BA, indépendante de HYCAM."),
      o("Il juge si une thèse est justifiée.", "C'est le marquage U/D de l'arbre argumentatif."),
    ]),
    qcm("k42", 3, ["algorithmes", "limites-mus"], "Que calcule l'algorithme BA ?", [
      o("Tous les arguments en faveur d'une conclusion donnée.", "Il extrait les MUS qui rencontrent la négation de la conclusion et en retire les MUS dominés.", true),
      o("L'arbre argumentatif complet d'un argument.", "C'est BT."),
      o("Un seul argument, le plus court.", "BA est complet : il les génère tous."),
    ]),
    qcm("k43", 4, ["algorithmes"], "Dans BT, que garantit le test « $Γ ∖ Σ$ n'est pas inclus dans l'union des supports des ancêtres » ?", [
      o("Chaque contre-argument apporte une formule nouvelle : la discussion ne boucle pas, et l'algorithme termine.", "C'est la condition anti-boucle de la définition de l'arbre argumentatif.", true),
      o("Que le contre-argument est cohérent avec la racine.", "Le test ne porte pas sur la cohérence."),
      o("Que le contre-argument est plus fort que son père.", "BT ne mesure aucune force : il construit l'arbre."),
    ]),
    nb("k44", 5, ["algorithmes"], "Soit $Δ = {p, p ∨ q, q, ¬p ∨ q, ¬q}$, de MUS ${q, ¬q}$, ${p ∨ q, ¬p ∨ q, ¬q}$ et ${p, ¬p ∨ q, ¬q}$. L'algorithme BT, appliqué à la racine ⟨${p}$, $p$⟩, construit un arbre. Combien de nœuds compte-t-il, racine comprise ?", 4, "Sous R, seul le MUS ${p, ¬p ∨ q, ¬q}$ convient : fils C = ⟨${¬p ∨ q, ¬q}$, $¬p$⟩. Sous C, ${q, ¬q}$ donne ⟨${q}$, …⟩ et ${p ∨ q, ¬p ∨ q, ¬q}$ donne ⟨${p ∨ q}$, …⟩ ; le troisième MUS est écarté (son complément, ${p}$, est déjà dans le support de R). Les deux petits-fils sont des feuilles : 1 + 1 + 2 = 4 nœuds."),
    vf("k45", 5, ["algorithmes", "contre-arguments"], "Dans l'exemple précédent, l'arbre de racine ⟨${p}$, $p$⟩ établit que $p$ est justifiée.", true, "Les deux feuilles sont U ; C a donc un fils U et est D ; la racine n'a pour seul fils que C, battu : elle est U, donc $p$ est justifiée."),
    vf("k46", 4, ["limites-mus", "algorithmes"], "Les tests ajoutés par BA et BT au calcul des MUS sont eux-mêmes exponentiels.", false, "Ce sont des comparaisons d'ensembles de clauses, polynomiales en nombre de MUS. Le coût exponentiel vient de l'énumération des MUS par HYCAM."),
    qcm("k47", 4, ["limites-mus"], "Sur l'instance ezfact32-1, l'algorithme BA retourne 0 argument. Que cela signifie-t-il ?", [
      o("Aucun MUS de la base ne contient une clause de la négation de la conclusion choisie.", "Le nombre d'arguments est le nombre de MUS non dominés qui rencontrent cette négation : zéro MUS, zéro argument.", true),
      o("La base est cohérente.", "On ne peut rien en conclure : elle peut avoir des MUS qui ne touchent pas la négation."),
      o("L'algorithme a échoué faute de temps.", "Un calcul sans argument peut très bien se terminer dans les temps."),
    ]),
    qcm("k48", 5, ["limites-mus"], "Qu'enseignent les expériences de Raddaoui sur le temps de calcul des arguments ?", [
      o("Il dépend du nombre de MUS qui rencontrent la négation de la conclusion, non de la taille brute de la base.", "Une très grande base peut se traiter plus vite qu'une petite quand peu de MUS sont concernés ; 267 arguments sur une instance de 5 083 clauses coûtent 70,5 s.", true),
      o("Il croît toujours avec le nombre de clauses.", "Les résultats montrent le contraire : une grande base peut être traitée vite."),
      o("Il ne dépend pas de la conclusion choisie.", "Deux conclusions sur la même base donnent des nombres d'arguments différents (18 et 27 pour barrel2)."),
    ]),
    qcm("k49", 3, ["limites-mus"], "Laquelle de ces applications des MUS est étrangère à l'argumentation ?", [
      o("Isoler les lignes fautives d'un programme en débogage.", "Le MUS est la plus petite explication d'une incohérence : en débogage, il désigne les lignes en conflit.", true),
      o("Calculer les arguments pour une conclusion.", "C'est l'usage argumentatif."),
      o("Calculer les undercuts canoniques d'un argument.", "C'est aussi un usage argumentatif : il s'agit des MUS de la base."),
    ]),
    qcm("k50", 5, ["limites-mus", "algorithmes"], "Pourquoi la transformation de Poole (Tseitin) pourrait-elle accélérer BA et BT ?", [
      o("Elle évite l'explosion de la taille de la forme normale conjonctive d'une conclusion complexe, au prix de variables supplémentaires.", "On introduit une variable par sous-formule conjonctive et l'on travaille sur des clauses courtes.", true),
      o("Elle supprime l'exponentialité du nombre de MUS.", "Elle réduit la taille de la mise en clauses, non le nombre de MUS."),
      o("Elle permet de se passer de HYCAM.", "Elle prépare l'entrée de HYCAM ; elle ne le remplace pas."),
    ]),
    qcm("k51", 2, ["champs"], "Quel domaine illustre l'aide à la décision par l'argumentation ?", [
      o("Justifier le choix d'une action parmi plusieurs, par des raisons pour et contre.", "C'est l'usage décrit ; le droit, la médecine et la négociation en sont d'autres.", true),
      o("Calculer la table de vérité d'une formule.", "C'est un calcul propositionnel, non un processus argumentatif."),
      o("Démontrer un théorème d'arithmétique.", "La preuve déductive n'est pas l'objet de l'argumentation formelle."),
    ]),
    vf("k52", 2, ["base", "statut"], "Une raison prima facie est valable à première vue et peut être révoquée par une raison contraire.", true, "C'est sa définition : « chauve-souris » est une raison de « vole » tant qu'aucune raison contraire n'apparaît."),
    vf("k53", 3, ["base", "formes"], "À partir d'une même base, l'ensemble des arguments constructibles est toujours fini.", false, "Une conclusion s'écrit d'une infinité de façons équivalentes : on compte les arguments à équivalence près."),
    qcm("k55", 1, ["defauts"], "Comment se lit le défaut *oiseau : vole / vole* ?", [
      o("Si « oiseau » est établi, et si « vole » peut être supposé sans contradiction, conclure « vole ».", "Le prérequis est « oiseau », la justification et le conséquent sont « vole » : c'est un défaut normal.", true),
      o("Tout oiseau vole, sans exception.", "Ce serait une règle stricte ; un défaut se bloque quand sa justification est contredite."),
      o("Si un animal vole, c'est un oiseau.", "Le défaut va de « oiseau » à « vole », non l'inverse."),
    ]),
    nb("k56", 2, ["defauts"], "Théorie du diamant de Nixon : W = {quaker, républicain} ; défauts *quaker : pacifiste / pacifiste* et *républicain : ¬pacifiste / ¬pacifiste*. Combien d'extensions a-t-elle ?", 2, "Appliquer l'un des défauts bloque l'autre : une extension contient « pacifiste », l'autre « non pacifiste ». Le raisonnement sceptique ne conclut ni l'un ni l'autre."),
    val("k58", 2, ["circonscription"], ["p ∧ ¬q → r", "p"], "r", "Invalide en logique classique : avec $q$ vrai et $r$ faux, les prémisses sont vraies et la conclusion fausse. C'est ce modèle, où Titi est anormal sans raison, que la circonscription écarte."),
    vf("k57", 3, ["defauts"], "Toute théorie des défauts a au moins une extension.", false, "La théorie qui n'a que le défaut *⊤ : ¬p / p* n'en a aucune : toute candidate se contredit. Les théories dont tous les défauts sont normaux, elles, en ont toujours une (Reiter)."),
    val("k59", 3, ["circonscription"], ["p ∧ ¬q → r", "p", "¬q"], "r", "Valide : avec $¬q$ (Titi n'est pas anormal), le modus ponens donne $r$. Circonscrire $q$ revient ici à ajouter $¬q$, puisqu'un modèle où $q$ est faux existe."),
    {
      id: "k62",
      niveau: 4,
      notions: ["defauts", "bdkt"],
      type: "dung",
      cadre: nixon,
      semantique: "stable",
      consigne: "Le cadre que Dung associe au diamant de Nixon : a applique le défaut des quakers, b celui des républicains, et chacun contredit la justification de l'autre. Touche les arguments d'une extension stable : ses conclusions forment une extension de Reiter.",
    },
    qcm("k60", 4, ["circonscription"], "Pourquoi la circonscription est-elle non monotone ?", [
      o("Ajouter « Titi est un pingouin » et « tout pingouin est anormal » rend Titi anormal dans tous les modèles, et « Titi vole » ne suit plus.", "Les modèles minimaux changent quand la théorie grandit : une conclusion tirée du minimum peut disparaître.", true),
      o("Parce qu'elle refuse le modus ponens.", "Elle le garde : elle restreint seulement les modèles considérés."),
      o("Parce qu'elle ajoute des modèles quand on ajoute des prémisses.", "Ajouter une prémisse retire des modèles ; c'est le changement des modèles minimaux qui fait perdre des conclusions."),
    ]),
    qcm("k61", 5, ["defauts"], "Selon Dung (1995), à quoi correspondent les extensions d'une théorie des défauts dans le cadre d'argumentation qu'on lui associe ?", [
      o("Aux extensions stables : leurs ensembles de conclusions sont les extensions de Reiter.", "Un argument applique des défauts ; il en attaque un autre quand sa conclusion contredit une justification que l'autre utilise.", true),
      o("À l'extension de base.", "Celle-ci est unique, alors qu'une théorie des défauts peut avoir plusieurs extensions (Nixon) ou aucune."),
      o("Aux ensembles sans conflit maximaux.", "Ce sont les extensions naïves : elles ne tiennent pas compte de la défense."),
    ]),
    qcm("k54", 3, ["formes"], "Dans quelle forme l'argument est-il un arbre dont chaque sous-arbre est un sous-argument ?", [
      o("L'arbre d'inférences (Vreeswijk, ASPIC+).", "Chaque règle enchaînée est un nœud ; les sous-arbres sont les sous-arguments.", true),
      o("Le couple prémisses-conclusion.", "Il ne garde que les prémisses et la conclusion."),
      o("La séquence d'inférences de Pollock.", "C'est une suite de lignes, non un arbre."),
    ]),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
