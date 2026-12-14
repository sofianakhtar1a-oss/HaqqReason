import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
type Cadre = { arguments: string[]; attaques: [string, string][] };
type Sem = "complete" | "base" | "preferee" | "stable" | "semi-stable";
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });
const cad = (args: string, att: string): Cadre => ({ arguments: args.split(""), attaques: att.split(" ").filter(Boolean).map((x) => [x[0], x[1]] as [string, string]) });
const dg = (id: string, niveau: Niv, notions: string[], cadre: Cadre, semantique: Sem): Exercice => ({ id, niveau, notions, type: "dung", cadre, semantique });
const ens = (id: string, niveau: Niv, notions: string[], cadre: Cadre, ensemble: string[]): Exercice => ({ id, niveau, notions, type: "ensemble", cadre, ensemble });
const acc = (id: string, niveau: Niv, notions: string[], cadre: Cadre, argument: string, semantique: Sem, mode: "credule" | "sceptique"): Exercice => ({ id, niveau, notions, type: "acceptation", cadre, argument, semantique, mode });
const eti = (id: string, niveau: Niv, notions: string[], cadre: Cadre, base = false): Exercice => ({ id, niveau, notions, type: "etiquetage", cadre, ...(base ? { semantique: "base" as const } : {}) });

const chaine5 = cad("abcde", "ab bc cd de");
const duo = cad("ab", "ab ba");
const tri = cad("abc", "ab bc ca");
const tri4 = cad("abcd", "ab bc ca");
const auto = cad("ab", "aa ab");
const flot = cad("abcd", "ab ba ac bc cd");
const mix = cad("abcd", "ab ba bc cd dc");
const pp = cad("abcd", "ab ac bb ca");
const ideal = cad("abcd", "aa ab ba");
const ex6 = cad("abcde", "ab ba bc cd de ec");
const pique = cad("abcde", "ba bc cb da ed");
const ex8 = cad("abcd", "ac ba cb cd dd");

export const extensions: Chapitre = {
  id: "extensions",
  titre: "Les extensions : complète, fondée, préférée, stable, semi-stable",
  resume: "Les sémantiques de Dung et de Caminada : extension complète, fondée (plus petit point fixe), préférée, stable, semi-stable, idéale ; existence et unicité ; argument justifié, niveaux de Pollock, acceptation crédule et sceptique ; étiquetages in, out, undec ; complexité.",
  notions: [
    { id: "semantique", nom: "Sémantique d'extensions : l'idée" },
    { id: "complete", nom: "Extension complète" },
    { id: "fondee", nom: "Extension fondée (plus petit point fixe)" },
    { id: "preferee", nom: "Extension préférée" },
    { id: "stable", nom: "Extension stable" },
    { id: "semi-stable", nom: "Extension semi-stable" },
    { id: "ideale", nom: "Extension idéale et autres sémantiques" },
    { id: "hierarchie", nom: "Liens entre les sémantiques" },
    { id: "existence", nom: "Existence et unicité des extensions" },
    { id: "justifie", nom: "Argument justifié : une définition récursive" },
    { id: "acceptation", nom: "Acceptation crédule et sceptique" },
    { id: "niveaux", nom: "Les niveaux de Pollock" },
    { id: "etiquetage", nom: "Étiquetages in, out, undec" },
    { id: "complexite", nom: "Complexité du calcul" },
    { id: "pas-a-pas", nom: "Calculer toutes les extensions d'un même cadre, pas à pas (le pique-nique)" },
    { id: "naive-cf2", nom: "Sémantiques naïve et CF2 : partir des ensembles sans conflit" },
  ],
  sections: [
    {
      id: "idee",
      titre: "Qu'est-ce qu'une sémantique ?",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent a défini les ensembles admissibles. Mais il y en a souvent plusieurs, de tailles différentes, et le vide en est un. Une **sémantique d'extensions** est une manière de choisir, parmi les ensembles d'arguments, ceux qu'on tient pour **les positions raisonnables** du débat : ses **extensions**. Chaque sémantique répond à une attitude différente devant le désaccord.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Complète", t: "Se défendre, et prendre tout ce qu'on défend." },
            { titre: "Fondée (grounded)", t: "La position la plus prudente : n'accepter que ce qui est inévitable. Une seule." },
            { titre: "Préférée", t: "La position la plus audacieuse qu'on puisse défendre : admissible et maximale." },
            { titre: "Stable", t: "Trancher complètement : tout argument est soit accepté, soit attaqué par la position." },
            { titre: "Semi-stable", t: "Trancher autant que possible : couvrir (accepter ou attaquer) le plus d'arguments possible." },
          ],
        },
      ],
    },
    {
      id: "definitions",
      titre: "Les cinq sémantiques de base",
      blocs: [
        {
          b: "def",
          titre: "extension complète",
          t: "S est une **extension complète** si S est sans conflit et S = F(S) : il défend chacun de ses membres (admissible), **et** il contient tout ce qu'il défend. Dung (1995). On lit S = F(S) « S est égal à F de S » : appliquer F à S ne le change pas, S est un **point fixe** de F.",
        },
        {
          b: "def",
          titre: "extension fondée (de base, grounded)",
          t: "L'**extension fondée** est le **plus petit** (pour l'inclusion) point fixe de F, c'est-à-dire la plus petite extension complète. On la calcule en partant de ∅ et en appliquant F jusqu'à stabilisation : ∅ ⊆ F(∅) ⊆ F(F(∅)) ⊆ … Pour un cadre fini, ce processus s'arrête en au plus autant d'étapes que d'arguments.",
        },
        {
          b: "ex",
          titre: "calculer l'extension fondée d'une chaîne de cinq arguments",
          t: [
            "Cadre a → b → c → d → e. F(∅) = {a} (le seul non attaqué). F({a}) = {a, c} (c est défendu : b est attaqué par a). F({a, c}) = {a, c, e}. F({a, c, e}) = {a, c, e} : point fixe.",
            "L'extension fondée est {a, c, e} : on accepte a, on rejette b, on rétablit c, on rejette d, on rétablit e.",
          ],
        },
        {
          b: "dung",
          cadre: chaine5,
          semantiques: ["base", "complete"],
          titre: "la chaîne de cinq arguments",
          legende: "L'extension fondée se construit pas à pas. Ici elle est la seule extension, de toute sémantique.",
        },
        {
          b: "def",
          titre: "extension préférée",
          t: "Une **extension préférée** est un ensemble admissible **maximal** pour l'inclusion : aucun ensemble admissible strictement plus grand ne le contient. Il y en a toujours au moins une (∅ est admissible, et tout admissible est contenu dans un maximal).",
        },
        {
          b: "def",
          titre: "extension stable",
          t: "Une **extension stable** est un ensemble sans conflit qui **attaque tout argument qui n'en fait pas partie** : S ∪ S⁺ (« S union S plus », ce que S accepte ou attaque) est l'ensemble de tous les arguments. Il n'y a pas d'argument indécis.",
        },
        {
          b: "def",
          titre: "extension semi-stable",
          t: "Une **extension semi-stable** (Caminada, 2006 ; l'idée d'un ensemble maximal pour S ∪ S⁺ avait été explorée par Verheij, 1996) est un ensemble **admissible** S dont l'**étendue** S ∪ S⁺ (les arguments acceptés ou attaqués) est maximale pour l'inclusion parmi les ensembles admissibles. C'est une version affaiblie de la stabilité qui existe toujours.",
        },
        {
          b: "dung",
          cadre: flot,
          titre: "des attaques mutuelles",
          legende: "a et b se combattent et attaquent c, qui attaque d. L'extension fondée est vide : ni a, ni b n'est défendu contre l'autre. Mais d est accepté dans les deux extensions préférées {a, d} et {b, d}, car c est battu quoi qu'il arrive (voir plus bas l'argument flottant).",
        },
        {
          b: "thm",
          nom: "liens entre les sémantiques",
          t: [
            "Toute extension stable est semi-stable ; toute extension semi-stable est préférée ; toute extension préférée est complète ; toute extension complète est admissible.",
            "L'extension fondée est contenue dans toute extension complète (elle est donc l'intersection de toutes les extensions complètes), et par suite dans toute extension préférée, semi-stable et stable.",
            "S'il existe une extension stable, les extensions semi-stables sont exactement les stables.",
          ],
          preuve: "Soit S stable. Il est sans conflit et chaque argument b hors de S est attaqué par S ; donc tout attaquant de S est lui-même hors de S, donc attaqué par S : S défend chacun de ses membres, il est admissible (et complet, car un argument défendu par S ne peut être hors de S, sinon S l'attaquerait et ses attaquants seraient attaqués, ce qui contredit la défense). S est maximal : un admissible plus grand contiendrait un argument attaqué par S, donc ne serait pas sans conflit. Son étendue est l'ensemble de tous les arguments, maximale : S est semi-stable. Pour la dernière phrase : si une stable existe, l'étendue maximale est totale, et un admissible d'étendue totale est stable.",
        },
        {
          b: "piege",
          titre: "complète ne veut pas dire préférée",
          t: "Dans l'attaque mutuelle a ↔ b, ∅ est une extension complète (ni a ni b n'est défendu par ∅), {a} et {b} le sont aussi, mais seuls {a} et {b} sont préférés. Et {a} est stable, mais l'extension fondée est ∅.",
        },
      ],
    },
    {
      id: "pas-a-pas",
      titre: "Toutes les sémantiques sur un même graphe : le pique-nique",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent a raconté le pique-nique du dimanche (a : pique-niquons au lac ; b : la météo nationale annonce la pluie ; c : le site local annonce du soleil ; d : nous n'avons pas de voiture ; e : le bus 12 dessert le lac) et y a trouvé sept ensembles admissibles : ∅, {b}, {c}, {e}, {b, e}, {c, e} et {a, c, e}. On applique ici chaque sémantique à ce même graphe, une étape après l'autre.",
        },
        {
          b: "dung",
          cadre: pique,
          semantiques: ["base", "complete", "preferee", "stable", "semi-stable"],
          titre: "le pique-nique",
          legende: "b → a, b ↔ c, d → a, e → d. Choisis une sémantique : ses extensions se colorent, avec l'étiquetage in, out, undec.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Complètes.** On garde les admissibles qui contiennent tout ce qu'ils défendent. ∅, {b} et {c} défendent e (qui n'a pas d'attaquant) sans le contenir : écartés. {c, e} défend aussi a (c contre b, e contre d) sans le contenir : écarté. Restent **{e}**, **{b, e}** et **{a, c, e}**.",
            "**Fondée.** On part de ∅ et l'on applique F : F(∅) = {e}, le seul argument non attaqué ; F({e}) = {e}, car e fait tomber d, mais rien ne défend a contre b. Point fixe : l'extension fondée est **{e}**. La prudence n'accepte que le bus.",
            "**Préférées.** Les admissibles maximaux pour l'inclusion : **{b, e}** (la position « pluie ») et **{a, c, e}** (la position « soleil »). Aucun admissible ne les contient strictement.",
            "**Stables.** {b, e} attaque a, c et d : tout ce qui est hors de lui. {a, c, e} attaque b et d : tout le reste aussi. Les deux préférées sont **stables** : aucun argument ne reste indécis.",
            "**Semi-stables.** Puisqu'il existe des extensions stables, ce sont elles : {b, e} et {a, c, e}.",
            "**Accepter.** e est accepté sceptiquement dans toutes les sémantiques ; d est rejeté partout ; a, b et c sont acceptés crédulement en préférée, mais pas sceptiquement. Bilan du débat : on est sûr de pouvoir aller au lac en bus, mais la décision dépend du bulletin auquel on se fie.",
          ],
        },
        {
          b: "rem",
          titre: "pourquoi préférées et stables coïncident ici",
          t: "Le seul cycle du graphe est l'attaque mutuelle b ↔ c, de longueur 2. Sans cycle de longueur impaire, les extensions préférées sont exactement les stables (théorème de la section suivante). Ajoute un argument qui s'attaque lui-même, ou trois bulletins qui se contredisent en rond, et une préférée peut cesser d'être stable.",
        },
        {
          b: "retenir",
          t: [
            "Pour calculer à la main : lister les admissibles ; garder les complets (ils contiennent tout ce qu'ils défendent) ; la fondée est le plus petit complet ; les préférées sont les admissibles les plus grands ; une préférée est stable si elle attaque tout le reste.",
            "Sur le pique-nique : fondée {e} ; préférées, stables et semi-stables {b, e} et {a, c, e} ; a est accepté crédulement, non sceptiquement.",
          ],
        },
      ],
    },
    {
      id: "existence",
      titre: "Existence et unicité",
      blocs: [
        {
          b: "p",
          t: "Dans un cadre fini, seule l'extension stable peut **ne pas exister**. Les cartes ci-dessous résument ce qu'on peut attendre de chaque sémantique.",
        },
        {
          b: "dung",
          cadre: tri4,
          titre: "un cycle impair : aucune extension stable",
          legende: "Dans le cycle a → b → c → a, aucun sous-ensemble sans conflit n'attaque tout le reste : {a} laisse c de côté, par exemple. d, non attaqué, est dans toutes les extensions préférées, semi-stables, complètes et fondée ; il n'y a aucune extension stable.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fondée", t: "Existe toujours ; unique." },
            { titre: "Complète", t: "Existe toujours ; peut y en avoir plusieurs (a ↔ b : ∅, {a}, {b})." },
            { titre: "Préférée", t: "Existe toujours ; plusieurs possibles." },
            { titre: "Stable", t: "Peut ne pas exister (cycle impair, auto-attaque) ; plusieurs possibles." },
            { titre: "Semi-stable", t: "Existe toujours en cadre fini ; coïncide avec les stables quand il y en a." },
          ],
        },
        {
          b: "thm",
          nom: "cas où tout s'accorde",
          t: [
            "Si le cadre est **bien fondé** (aucune chaîne d'attaques infinie, en particulier tout cadre fini sans cycle), il a une unique extension complète : c'est l'extension fondée, qui est aussi préférée, semi-stable et stable.",
            "Si un cadre fini n'a **aucun cycle d'attaque de longueur impaire** (l'auto-attaque est un cycle de longueur 1), il a au moins une extension stable, et ses extensions préférées sont exactement ses extensions stables.",
          ],
          preuve: "Le premier point se montre par récurrence sur le rang des arguments : les non attaqués sont dans toute extension complète, puis leurs cibles en sont exclues, puis les arguments dont tous les attaquants sont exclus y entrent, etc. ; tout argument est ainsi décidé, d'où une seule extension, stable. Le second point est un résultat de Dung (1995), admis ici.",
        },
        {
          b: "ex",
          titre: "fondée, préférée, semi-stable : deux exemples",
          t: [
            "Cadre a → a, a → b, b → a (et deux arguments libres c et d). L'extension fondée est {c, d} : b est attaqué par a, qui s'attaque lui-même, mais personne ne défend b. L'unique extension préférée est {b, c, d}, car b se défend contre a (b attaque a). La fondée est strictement plus petite : la prudence n'accepte pas b, l'audace l'accepte. L'extension idéale (voir plus bas) est ici {b, c, d}.",
            "Cadre a → b, a → c, b → b, c → a (et d libre). Les extensions préférées sont {a, d} et {c, d} ; les semi-stables et les stables sont réduites à {a, d} : b n'est pas dans l'étendue de {c, d}, qui ne l'attaque pas, alors que {a, d} attaque b et c.",
          ],
        },
        {
          b: "def",
          titre: "extension idéale et autres sémantiques",
          t: "L'**extension idéale** (Dung, Mancarella et Toni, 2007) est le plus grand ensemble admissible contenu dans l'intersection de toutes les extensions préférées : elle existe, elle est unique, elle contient l'extension fondée et elle est contenue dans toute extension préférée. On rencontre encore la sémantique **eager** (Caminada, 2007), plus audacieuse que l'idéale : le plus grand ensemble admissible contenu dans l'intersection des extensions semi-stables, ce qui donne fondée ⊆ idéale ⊆ eager. Les sémantiques **naïve** et **CF2**, qui partent des ensembles sans conflit plutôt que de la défense, sont présentées juste après.",
        },
        {
          b: "def",
          titre: "extension naïve",
          t: "Une **extension naïve** est un ensemble **sans conflit maximal** pour l'inclusion : on garde le plus d'arguments possible, à la seule condition que deux d'entre eux ne se combattent pas ; la défense ne compte plus. Dung ne la définit pas dans son article de 1995 ; elle sert de brique à d'autres sémantiques, dont CF2.",
        },
        {
          b: "ex",
          titre: "pourquoi « naïve » ?",
          t: [
            "Chaîne a → b → c : les ensembles sans conflit maximaux sont {a, c} et **{b}**. Or b est attaqué par a, que personne n'attaque : accepter b, c'est ignorer une objection restée sans réponse.",
            "Pique-nique : les extensions naïves sont {b, e} et {a, c, e}, mais aussi **{b, d}** et **{c, d}**, qui gardent « nous n'avons pas de voiture » alors que le bus, que personne ne conteste, l'a réfuté. La sémantique naïve est trop généreuse.",
          ],
        },
        {
          b: "def",
          titre: "sémantique CF2",
          t: [
            "La **sémantique CF2** (Pietro Baroni, Massimiliano Giacomin et Giovanni Guida, 2005) corrige ce défaut en lisant le graphe **morceau par morceau**. On le découpe en **composantes fortement connexes** : deux arguments sont dans la même composante quand chacun peut atteindre l'autre en suivant les flèches. Un cycle forme une composante avec tout ce qui tourne avec lui ; un argument pris dans aucun cycle forme une composante à lui seul.",
            "On traite les composantes dans l'ordre des flèches, en commençant par celles qu'aucune autre n'attaque. Dans chacune, on retire d'abord les arguments attaqués par ceux qu'on a déjà acceptés ailleurs ; on refait le découpage sur ce qui reste ; quand il ne reste qu'un bloc d'un seul tenant, on y choisit un ensemble sans conflit maximal. Une **extension CF2** est un choix fait ainsi dans chaque composante.",
          ],
        },
        {
          b: "ex",
          titre: "CF2 pas à pas",
          t: [
            "**Chaîne a → b → c.** Trois composantes d'un seul argument. a n'est pas attaqué : on le prend. b est attaqué par a, déjà accepté : on le retire. c n'est plus attaqué par un argument accepté : on le prend. Résultat : {a, c} seulement ; l'erreur naïve {b} a disparu.",
            "**Pique-nique.** Composantes : {e}, {d}, {b, c} (l'attaque mutuelle) et {a}. On prend e ; d, attaqué par e, est retiré ; dans {b, c}, aucun argument accepté n'attaque : on choisit b ou c ; enfin a est retiré si b a été pris, gardé si c l'a été (d est déjà écarté). Résultat : {b, e} et {a, c, e}, comme les préférées.",
            "**Un cycle impair avec une queue** : a → b → c → a, et c → d. Le cycle forme une composante : on y choisit {a}, {b} ou {c}. Si c est pris, d est attaqué et retiré ; sinon, aucun argument accepté n'attaque d, et on le prend. Résultat : {a, d}, {b, d} et {c}. Les sémantiques de Dung, elles, n'acceptent rien ici : la seule extension préférée est ∅.",
          ],
        },
        {
          b: "rem",
          titre: "ce que CF2 change, et ce qu'elle coûte",
          t: "CF2 traite un cycle **impair** comme un cycle pair : dans a ↔ b, on choisit un camp ; dans a → b → c → a, CF2 en choisit encore un, là où la défense ne peut rien retenir. Le prix : une extension CF2 n'est pas toujours **admissible** ({a, d} ci-dessus contient a sans le défendre contre c). L'exemple 8 de la thèse de Raddaoui (chapitre précédent : a → c, c → b, b → a, c → d, d → d) le montre aussi : seul ∅ y est admissible, alors que ses extensions CF2, comme ses extensions naïves, sont {a}, {b} et {c}. CF2 est un cas particulier des sémantiques récursives (remarque suivante) ; Sarah Gaggl et Stefan Woltran l'ont réétudiée en détail (« cf2 Semantics Revisited », 2010), et c'est sous leur nom que la thèse de Raddaoui la cite.",
        },
        {
          b: "rem",
          titre: "trois autres sémantiques, à connaître de nom",
          t: [
            "**Récursive** (Baroni et Giacomin, 2003) : on calcule les extensions par récurrence sur les composantes fortement connexes du graphe d'attaques. On choisit une extension dans les composantes initiales, on retire du cadre les arguments qu'elle attaque, puis on recommence sur les sous-cadres restants ; CF2 en est un cas particulier.",
            "**Prudente** (Coste-Marquis, Devred et Marquis, 2005) : on interdit qu'une extension contienne deux arguments dont l'un attaque l'autre **indirectement**, c'est-à-dire par un chemin d'attaques de longueur impaire. Elle écarte ainsi des positions que la sémantique de base tolère.",
            "**Équationnelle** (Gabbay, 2011) : on donne à chaque argument une valeur dans l'intervalle *[0, 1]* et à chaque attaque une équation (par exemple, quand a est le seul attaquant de b, *v(b) = 1 − v(a)*). Les degrés d'acceptation sont les solutions du système, ce qui passe de l'accepté ou rejeté au graduel (voir le chapitre « Au-delà de Dung : soutien, valeurs, poids »).",
          ],
        },
      ],
    },
    {
      id: "acceptation",
      titre: "Accepter un argument",
      blocs: [
        {
          b: "def",
          titre: "argument justifié",
          t: [
            "Avant toute sémantique, voici l'idée courante. Un argument est **justifié** (on dit aussi **avalisé** ou **acceptable**, en anglais *warranted*) quand il n'a aucun défaiseur, ou que chacun de ses défaiseurs est lui-même défait. Ce sont les arguments qui « gagneraient » un dialogue entre deux agents. Toute thèse soutenue par un argument justifié est une **conclusion** du raisonnement.",
            "Attention : avoir un argument pour une thèse ne suffit pas. L'acceptabilité d'une conclusion dépend de l'existence d'un argument pour elle **et** de l'absence de contre-arguments qui ne soient pas, à leur tour, attaqués. La définition est donc **récursive** : le statut d'un argument dépend de celui de ses attaquants, de leurs propres attaquants, et ainsi de suite. Sur un cycle (a et b qui s'attaquent), cette récursion ne se termine pas d'elle-même ; les sémantiques ci-dessus sont autant de manières de la rendre exacte.",
          ],
        },
        {
          b: "def",
          titre: "acceptation crédule et sceptique",
          t: [
            "Pour une sémantique σ, un argument est **acceptable crédulement** (ou *crédule*) s'il appartient à **au moins une** extension, et **sceptiquement** s'il appartient à **toutes** les extensions.",
            "Si σ n'a aucune extension (cas des stables), la condition « dans toutes » est vacuement vraie : par convention, tout argument est alors accepté sceptiquement, ce qui n'apprend rien. Pour la sémantique fondée, qui n'a qu'une extension, les deux notions coïncident.",
          ],
        },
        {
          b: "ex",
          titre: "le cadre flottant",
          t: "Dans le cadre des attaques mutuelles vu plus haut (a ↔ b, a → c, b → c, c → d), en préférée : a, b et d sont acceptés crédulement ; seul d l'est sceptiquement. En fondée, rien n'est accepté : la prudence ne tranche pas entre a et b, et refuse donc aussi d. C'est un **argument flottant** : il est accepté dans chaque extension grâce à des défenseurs différents. Faut-il le conserver sceptiquement ? La sémantique préférée dit oui, la fondée non.",
        },
        {
          b: "rem",
          titre: "crédule ou sceptique ?",
          t: "L'acceptation crédule est généreuse : on peut ainsi accepter à la fois a (dans une extension) et b (dans une autre), alors qu'ils s'attaquent. L'acceptation sceptique est prudente : on n'accepte que ce qui tient quelle que soit la position raisonnable. La crédulité sert à explorer, le scepticisme à décider. Le choix dépend de l'enjeu : en droit (relaxer en cas de doute), on voudra du scepticisme.",
        },
        {
          b: "thm",
          nom: "acceptation et inclusions",
          t: [
            "Un argument accepté sceptiquement en fondée l'est sceptiquement en préférée, et en semi-stable (l'inverse est faux : d dans le cadre flottant).",
            "Un argument accepté crédulement en préférée l'est crédulement en admissible : il suffit qu'il appartienne à un ensemble admissible.",
          ],
          preuve: "La fondée est contenue dans toute extension complète, donc dans toute préférée. Pour le second point, une extension préférée est admissible ; réciproquement un admissible est contenu dans une préférée.",
        },
        {
          b: "h",
          t: "Une autre voie : les niveaux de Pollock",
        },
        {
          b: "def",
          titre: "la procédure par niveaux",
          t: [
            "Dans l'esprit de John Pollock (« How to reason defeasibly », 1992), on évalue les arguments par couches successives plutôt que par un ensemble choisi d'un coup. **Niveau 0** : tous les arguments sont tenus. **Niveau n + 1** : un argument est tenu quand aucun de ses attaquants n'est tenu au niveau n. On regarde ce qui se stabilise : un argument est **justifié** s'il est tenu à tous les niveaux à partir d'un certain rang, **battu** s'il ne l'est plus à partir d'un certain rang, et **indécis** s'il alterne sans fin.",
            "Le niveau 1 ne garde que les arguments non attaqués : les attaqués sont battus à titre **provisoire**. Au niveau suivant, un argument dont tous les attaquants ont été battus est **rétabli**, et le mouvement continue.",
          ],
        },
        {
          b: "ex",
          titre: "trois cadres, trois comportements",
          t: [
            "Chaîne a → b → c. Niveau 0 : {a, b, c}. Niveau 1 : {a} (b et c sont attaqués par des arguments tenus). Niveau 2 : {a, c} (b est battu par a ; c, dont l'attaquant b n'est plus tenu, est rétabli). Niveau 3 : {a, c}, et plus rien ne change : a et c sont justifiés, b est battu.",
            "Attaque mutuelle a ↔ b. Niveau 0 : {a, b} ; niveau 1 : ∅ (chacun est attaqué par un argument tenu) ; niveau 2 : {a, b} ; et ainsi de suite en alternant. Aucun des deux n'est justifié ni battu : ils sont indécis.",
            "Auto-attaque a → a. Niveau 0 : {a} ; niveau 1 : ∅ ; niveau 2 : {a}… : a alterne, il est indécis (undec dans l'étiquetage de base).",
          ],
        },
        {
          b: "thm",
          nom: "les niveaux de Pollock calculent l'extension fondée",
          t: "Dans un cadre fini, les arguments justifiés par la procédure par niveaux sont exactement ceux de l'extension fondée $G$ ; les arguments battus sont ceux que $G$ attaque ; les arguments indécis sont les undec de l'étiquetage de base.",
          preuve: "Pour un ensemble S, soit N(S) l'ensemble des arguments qu'aucun membre de S n'attaque. Le niveau n + 1 est N(niveau n), et un argument est défendu par S exactement quand aucun de ses attaquants n'est dans N(S) : la fonction caractéristique est F = N ∘ N. Le niveau 0 est l'ensemble de tous les arguments, qui vaut N(∅), donc le niveau 2k + 1 vaut F^(k+1)(∅) : ces niveaux croissent jusqu'à l'extension fondée G (plus petit point fixe, en un nombre fini d'étapes). Le niveau 2k vaut N(F^k(∅)) : il décroît jusqu'à N(G), l'ensemble des arguments que G n'attaque pas, qui contient G. Un argument est tenu à tous les niveaux à partir d'un certain rang s'il est dans G ; il n'est plus jamais tenu s'il est hors de G et hors de N(G), c'est-à-dire attaqué par G ; les autres alternent.",
        },
      ],
    },
    {
      id: "etiquetages",
      titre: "Les étiquetages de Caminada",
      blocs: [
        {
          b: "def",
          titre: "étiquetage",
          t: "Un **étiquetage** (Jakobovits et Vermeir, 1999 ; Caminada, 2006) attribue à chaque argument l'une de trois étiquettes : **in** (accepté), **out** (rejeté) ou **undec** (indécis). Il est **complet** quand :",
        },
        {
          b: "liste",
          items: [
            "un argument est **in** exactement quand tous ses attaquants sont **out** ;",
            "un argument est **out** exactement quand l'un de ses attaquants est **in** ;",
            "sinon, il est **undec** : aucun attaquant n'est in, mais certains ne sont pas out.",
          ],
        },
        {
          b: "thm",
          nom: "extensions et étiquetages (Caminada 2006)",
          t: [
            "L'application qui associe à un étiquetage complet l'ensemble de ses arguments in est une bijection entre les étiquetages complets et les extensions complètes.",
            "Fondée : l'étiquetage complet où in est minimal (et undec maximal). Préférée : in maximal. Stable : aucun undec. Semi-stable : undec minimal.",
          ],
          preuve: "Étant donnée une extension complète S, on met in sur S, out sur S⁺ et undec ailleurs. Réciproquement, les arguments in d'un étiquetage complet forment un ensemble sans conflit qui défend ses membres et contient ce qu'il défend. Pour deux étiquetages complets, in(L₁) ⊆ in(L₂) équivaut à out(L₁) ⊆ out(L₂) (car out est S⁺ et in se retrouve par la défense) : minimiser ou maximiser in revient donc à minimiser ou maximiser out, et undec évolue en sens inverse ; les caractérisations découlent alors de la bijection.",
        },
        {
          b: "dung",
          cadre: auto,
          titre: "undec : l'argument qui s'attaque lui-même",
          legende: "a s'attaque lui-même et attaque b. Dans l'unique étiquetage complet, a est undec : s'il était in, son attaquant, lui-même, serait in ; s'il était out, son attaquant devrait être in. b est aussi undec : son seul attaquant a n'est ni in ni out.",
        },
        {
          b: "p",
          t: "Pour calculer l'étiquetage fondé : on met in tout argument dont tous les attaquants sont out (au départ, ceux qui n'ont pas d'attaquant) ; on met out tout argument attaqué par un in ; on répète tant que quelque chose change ; ce qui reste est undec. Les étiquetages rendent aussi explicites les raisons du refus : une étiquette undec dit qu'on ne peut ni accepter ni rejeter, ce que la simple extension masquait.",
        },
      ],
    },
    {
      id: "complexite",
      titre: "Complexité du calcul",
      blocs: [
        {
          b: "p",
          t: "Les résultats suivants (Dimopoulos et Torres, 1996 ; Dunne et Bench-Capon, 2002 ; Dunne et Caminada, 2008) sont cités sans preuve pour un cadre fini donné explicitement.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fondée", t: "Calculable en temps polynomial (point fixe en au plus autant d'itérations que d'arguments) ; l'acceptation sceptique en sémantique complète revient à appartenir à la fondée, donc elle est polynomiale aussi." },
            { titre: "Admissible, complète, préférée : acceptation crédule", t: "NP-complet." },
            { titre: "Préférée : acceptation sceptique", t: "Π₂ᴾ-complet, c'est-à-dire de la classe coNP avec un oracle NP." },
            { titre: "Stable", t: "Décider l'existence d'une extension stable : NP-complet ; acceptation crédule : NP-complet ; acceptation sceptique : coNP-complet. Tester si un ensemble donné est stable : polynomial." },
            { titre: "Semi-stable", t: "Acceptation crédule : Σ₂ᴾ-complet ; acceptation sceptique : Π₂ᴾ-complet." },
          ],
        },
        {
          b: "histoire",
          titre: "la complexité des autres familles",
          t: "Les études de complexité couvrent toutes les familles de systèmes d'argumentation, pas seulement les cadres abstraits : cadres abstraits (Dunne et Bench-Capon, 2002 ; Dunne et Wooldridge, 2009 ; Dvořák et Woltran, 2010), argumentation fondée sur des hypothèses (Dimopoulos et al., 2002), argumentation défaisable (Cecchi et al., 2006) et argumentation déductive (voir le chapitre « L'argumentation déductive » : Parsons, Wooldridge et Amgoud, 2003 ; Hirsch et Gorogiannis ; Creignou et al.).",
        },
        {
          b: "retenir",
          t: [
            "Complète : sans conflit et S = F(S). Fondée : la plus petite complète (point fixe de F à partir de ∅), toujours unique.",
            "Préférée : admissible maximale. Stable : sans conflit et attaque tout le reste. Semi-stable : admissible d'étendue maximale.",
            "Stable ⊆ semi-stable ⊆ préférée ⊆ complète ; les stables peuvent manquer, les autres existent toujours.",
            "Crédule : dans au moins une extension. Sceptique : dans toutes.",
            "Étiquetage complet : in = tous les attaquants out ; out = un attaquant in ; sinon undec.",
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("e1", 1, ["semantique"], "Qu'est-ce qu'une extension, dans une sémantique d'argumentation ?", [
      o("Un ensemble d'arguments qu'on peut accepter ensemble, selon la sémantique.", "Chaque sémantique précise quels ensembles comptent.", true),
      o("Un argument supplémentaire ajouté au cadre.", "Une extension ne modifie pas le cadre."),
      o("Une attaque de plus.", "C'est un ensemble d'arguments, non une attaque."),
    ]),
    dg("e2", 1, ["fondee"], cad("abc", "ab bc"), "base"),
    dg("e3", 1, ["preferee"], duo, "preferee"),
    dg("e4", 1, ["stable"], duo, "stable"),
    eti("e5", 1, ["etiquetage", "fondee"], cad("abc", "ab bc"), true),
    vf("e6", 1, ["fondee", "existence"], "L'extension fondée existe toujours et est unique.", true, "C'est le plus petit point fixe de F, obtenu à partir de l'ensemble vide."),
    acc("e7", 1, ["acceptation"], duo, "a", "preferee", "credule"),
    dg("e8", 2, ["fondee"], chaine5, "base"),
    dg("e9", 2, ["fondee"], flot, "base"),
    dg("e10", 2, ["stable", "existence"], tri, "stable"),
    dg("e11", 2, ["preferee"], flot, "preferee"),
    dg("e12", 2, ["complete"], duo, "complete"),
    acc("e13", 2, ["acceptation"], flot, "d", "preferee", "sceptique"),
    acc("e14", 2, ["acceptation", "fondee"], flot, "d", "base", "credule"),
    acc("e15", 2, ["acceptation"], duo, "a", "preferee", "sceptique"),
    eti("e16", 2, ["etiquetage"], auto, true),
    eti("e17", 2, ["etiquetage", "fondee"], tri4, true),
    ens("e18", 2, ["complete", "preferee"], duo, []),
    ens("e19", 2, ["complete"], mix, ["a"]),
    qcm("e20", 2, ["existence", "stable"], "Pourquoi le cycle a → b → c → a n'a-t-il aucune extension stable ?", [
      o("Aucun ensemble sans conflit n'attaque tous les autres arguments.", "{a} attaque b mais pas c ; la même chose vaut pour {b}, {c} ; deux arguments quelconques sont en conflit ou laissent un troisième.", true),
      o("Parce que le cycle est de longueur 3.", "La longueur n'est en rien une explication ; il faut dire pourquoi aucun sans-conflit ne couvre tout."),
      o("Parce que l'extension fondée est non vide.", "Elle est vide ici ; et cela n'empêcherait pas une stable."),
    ]),
    qcm("e21", 2, ["hierarchie"], "Quelle inclusion est correcte ?", [
      o("Toute extension stable est préférée.", "Elle est admissible et maximale, comme on le montre par l'attaque de tout le reste.", true),
      o("Toute extension préférée est stable.", "Faux : l'extension préférée {c, d} du cadre a → b, a → c, b → b, c → a n'est pas stable."),
      o("Toute extension complète est préférée.", "Faux : ∅ est complète dans a ↔ b mais pas préférée."),
    ]),
    qcm("e50", 2, ["justifie"], "Qu'est-ce qu'un argument justifié (avalisé, acceptable) ?", [
      o("Un argument sans défaiseur, ou dont chaque défaiseur est lui-même défait.", "La définition est récursive : on regarde le statut des attaquants, puis celui de leurs propres attaquants.", true),
      o("Un argument pour lequel on a trouvé au moins une raison.", "Avoir un argument ne suffit pas : encore faut-il qu'aucun contre-argument ne subsiste."),
      o("Un argument qui n'est attaqué que par un seul argument.", "Le nombre d'attaquants ne décide pas : un seul attaquant non défait suffit à le battre."),
    ]),
    vf("e51", 3, ["justifie"], "Si une thèse possède un argument en sa faveur, elle est une conclusion du raisonnement.", false, "Encore faut-il que cet argument soit justifié : un contre-argument non lui-même attaqué le bat. L'existence d'un argument est nécessaire, non suffisante."),
    qcm("e52", 2, ["niveaux"], "Dans la chaîne a → b → c, quels arguments sont tenus au niveau 1 de la procédure de Pollock (le niveau 0 les tenant tous) ?", [
      o("{a} seulement : seul a n'est attaqué par aucun argument tenu.", "b est attaqué par a et c par b, tous deux tenus au niveau 0.", true),
      o("{a, c} : a est accepté et c est rétabli.", "Le rétablissement de c n'a lieu qu'au niveau 2, quand b n'est plus tenu."),
      o("{b} : c'est l'argument du milieu.", "b est attaqué par a, tenu au niveau 0."),
    ]),
    nb("e53", 3, ["niveaux"], "Dans la chaîne a → b → c → d → e, combien d'arguments sont justifiés par la procédure de Pollock ?", 3, "Le niveau 1 garde {a} ; le niveau 2 {a, c, d, e} (b est battu par a, mais c, d et e n'ont plus d'attaquant tenu au niveau 1) ; le niveau 3 {a, c} ; le niveau 4 {a, c, e}, qui ne bouge plus : a, c, e sont justifiés, b et d sont battus."),
    vf("e54", 3, ["niveaux"], "Dans le cadre a ↔ b, la procédure de Pollock alterne entre {a, b} et l'ensemble vide : ni a ni b n'est justifié.", true, "Chacun est attaqué par un argument tenu au niveau précédent : les niveaux alternent {a, b}, ∅, {a, b}… Les deux sont indécis."),
    qcm("e55", 4, ["niveaux", "fondee"], "Quel lien y a-t-il entre la procédure de Pollock et l'extension fondée, dans un cadre fini ?", [
      o("Les arguments justifiés par la procédure sont exactement ceux de l'extension fondée.", "Les niveaux impairs croissent vers l'extension fondée et les niveaux pairs décroissent vers ce que la fondée n'attaque pas.", true),
      o("La procédure donne l'extension préférée la plus grande.", "Elle ne choisit rien : elle ne retient que ce qui est inévitable."),
      o("La procédure ne coïncide avec la fondée que sans cycle d'attaques.", "Elle coïncide dans tout cadre fini : sur un cycle, elle laisse simplement les arguments indécis, comme la fondée."),
    ]),
    qcm("e56", 4, ["ideale"], "Que fait la sémantique prudente de Coste-Marquis, Devred et Marquis ?", [
      o("Elle interdit qu'une extension contienne deux arguments dont l'un attaque l'autre indirectement.", "Une attaque indirecte passe par un chemin d'attaques de longueur impaire ; la sémantique prudente exclut ces conflits cachés.", true),
      o("Elle ne retient que l'extension fondée.", "La sémantique de base est une autre sémantique."),
      o("Elle attribue à chaque argument un degré donné par une équation.", "C'est la sémantique équationnelle de Gabbay."),
    ]),
    vf("e57", 4, ["ideale"], "Dans la sémantique équationnelle de Gabbay, les degrés d'acceptation des arguments sont les solutions d'un système d'équations associé aux attaques.", true, "À chaque attaque correspond une équation (par exemple *v(b) = 1 − v(a)* quand a est le seul attaquant de b) ; l'acceptation devient graduelle."),
    vf("e45", 2, ["semantique"], "Deux sémantiques différentes peuvent donner des extensions différentes pour un même cadre.", true, "Dans a ↔ b, la fondée est vide alors que les préférées sont {a} et {b} : chaque sémantique traduit une attitude différente devant le désaccord."),
    dg("e23", 3, ["semi-stable"], tri4, "semi-stable"),
    dg("e24", 3, ["semi-stable", "stable"], pp, "semi-stable"),
    dg("e25", 3, ["preferee"], pp, "preferee"),
    dg("e26", 3, ["stable"], ex6, "stable"),
    dg("e27", 3, ["fondee"], ideal, "base"),
    dg("e28", 3, ["preferee", "ideale"], ideal, "preferee"),
    { ...acc("e29", 3, ["acceptation", "stable"], tri4, "a", "stable", "sceptique"), explication: "Ce cadre n'a aucune extension stable : la condition « a appartient à toutes les extensions » est vacuement vraie, donc a est accepté sceptiquement en sémantique stable (convention du cours), alors qu'il n'est même pas accepté crédulement." } as Exercice,
    acc("e30", 3, ["acceptation", "existence"], pp, "a", "preferee", "sceptique"),
    acc("e31", 3, ["acceptation"], pp, "c", "preferee", "credule"),
    eti("e32", 3, ["etiquetage", "complete"], flot),
    ens("e33", 3, ["complete"], pp, ["a", "d"]),
    ens("e34", 3, ["preferee", "stable"], pp, ["c", "d"]),
    qcm("e35", 3, ["ideale", "hierarchie"], "Comment l'extension idéale se situe-t-elle ?", [
      o("Entre la fondée et les préférées : elle contient la fondée et est contenue dans chaque préférée.", "C'est le plus grand admissible inclus dans l'intersection des préférées.", true),
      o("Au-dessus de toutes les préférées.", "Elle est contenue dans chacune."),
      o("Elle est toujours égale à la fondée.", "Dans a → a, a → b, b → a (avec c, d libres), la fondée est {c, d} mais l'idéale {b, c, d}."),
    ]),
    qcm("e36", 3, ["etiquetage"], "Dans un étiquetage complet, quand un argument est-il in ?", [
      o("Quand tous ses attaquants sont out.", "C'est la première condition de Caminada.", true),
      o("Quand aucun attaquant n'est in.", "Cela autorise aussi undec (un attaquant undec) ; il faut que tous soient out."),
      o("Quand il a au moins un attaquant out.", "Un seul attaquant out ne suffit pas : les autres peuvent être in."),
    ]),
    vf("e37", 3, ["acceptation", "complete", "fondee"], "Un argument est accepté sceptiquement en sémantique complète exactement quand il appartient à l'extension fondée.", true, "L'extension fondée est la plus petite extension complète, donc l'intersection de toutes les extensions complètes : être dans toutes les complètes, c'est être dans la fondée."),
    vf("e38", 3, ["existence", "semi-stable"], "En cadre fini, il existe toujours au moins une extension semi-stable.", true, "Il suffit de prendre un ensemble admissible dont l'étendue est maximale ; ∅ étant admissible, il en existe."),
    vf("e39", 4, ["hierarchie", "stable"], "S'il existe au moins une extension stable, alors les extensions semi-stables sont exactement les extensions stables.", true, "L'étendue d'une stable est l'ensemble de tous les arguments : c'est le maximum possible, donc seules les stables atteignent ce maximum."),
    vf("e40", 4, ["existence"], "Un cadre fini sans cycle d'attaque de longueur impaire a toujours au moins une extension stable.", true, "C'est un résultat de Dung (1995) pour les cadres finis sans cycle de longueur impaire."),
    qcm("e41", 4, ["complexite"], "Quelle sémantique se calcule en temps polynomial ?", [
      o("La sémantique fondée.", "Le point fixe de F se calcule par au plus autant d'itérations que d'arguments.", true),
      o("La sémantique stable (existence).", "Décider l'existence d'une extension stable est NP-complet."),
      o("La sémantique préférée (acceptation sceptique).", "Elle est Π₂ᴾ-complète."),
    ]),
    qcm("e42", 4, ["etiquetage", "fondee"], "Comment caractérise-t-on l'extension fondée avec les étiquetages ?", [
      o("C'est l'étiquetage complet qui a le moins d'arguments in (et le plus d'undec).", "Il est minimal pour in ; il est unique.", true),
      o("C'est l'étiquetage complet sans undec.", "Cela caractérise les extensions stables."),
      o("C'est l'étiquetage complet qui a le plus d'arguments in.", "Cela caractérise les extensions préférées."),
    ]),
    qcm("e43", 5, ["acceptation", "fondee"], "Dans le cadre a ↔ b, a → c, b → c, c → d, d est accepté sceptiquement en préférée mais pas en fondée. Que montre cet exemple ?", [
      o("Qu'un argument flottant est accepté dans chaque extension grâce à des défenseurs différents.", "c est battu soit par a, soit par b : d est défendu dans chaque cas, mais aucun défenseur n'est commun.", true),
      o("Que la sémantique préférée est incohérente.", "Elle est correcte : elle admet simplement l'acceptation flottante."),
      o("Que la fondée est trop généreuse.", "Au contraire : elle est la plus prudente."),
    ]),
    qcm("e44", 5, ["hierarchie", "complexite"], "Pourquoi tester qu'un ensemble donné est une extension stable est-il polynomial alors que décider qu'il en existe une est NP-complet ?", [
      o("Vérifier qu'un ensemble est sans conflit et attaque tout le reste est un simple parcours ; en chercher un demande d'explorer des sous-ensembles.", "Vérifier est polynomial ; chercher demande d'explorer des sous-ensembles, et l'on ne sait pas faire mieux en général (sauf si P = NP).", true),
      o("Parce que les stables sont toujours uniques.", "Il peut y en avoir plusieurs."),
      o("Parce que l'extension fondée est polynomiale.", "Cela ne dit rien de la stabilité."),
    ]),
    dg("e60", 2, ["pas-a-pas", "fondee"], pique, "base"),
    acc("e61", 2, ["pas-a-pas", "acceptation"], pique, "a", "preferee", "credule"),
    nb("e62", 2, ["pas-a-pas", "complete"], "Combien d'extensions complètes le pique-nique (b → a, b ↔ c, d → a, e → d) possède-t-il ?", 3, "{e}, {b, e} et {a, c, e}. Les autres admissibles (∅, {b}, {c}, {c, e}) défendent un argument qu'ils ne contiennent pas : e pour les trois premiers, a pour {c, e}."),
    dg("e63", 3, ["pas-a-pas", "stable"], pique, "stable"),
    ens("e64", 3, ["pas-a-pas", "complete"], pique, ["c", "e"]),
    acc("e65", 3, ["pas-a-pas", "acceptation"], pique, "a", "preferee", "sceptique"),
    eti("e66", 3, ["pas-a-pas", "etiquetage"], pique, true),
    nb("e67", 2, ["naive-cf2"], "Combien d'extensions naïves (ensembles sans conflit maximaux) la chaîne a → b → c possède-t-elle ?", 2, "{a, c} et {b}. La seconde montre le défaut de la sémantique naïve : b est attaqué par a, que personne n'attaque."),
    qcm("e68", 3, ["naive-cf2"], "Pourquoi l'extension naïve {b} de la chaîne a → b → c est-elle jugée déraisonnable ?", [
      o("Parce que b est attaqué par a, que personne n'attaque : l'objection reste sans réponse.", "La sémantique naïve ne demande que l'absence de conflit, pas la défense : elle accepte b sans rien opposer à a.", true),
      o("Parce que b s'attaque lui-même.", "b ne s'attaque pas lui-même ; il est attaqué par a."),
      o("Parce qu'une extension naïve devrait contenir tous les arguments.", "Elle ne peut pas contenir deux arguments en conflit : {a, b, c} n'est pas sans conflit."),
    ]),
    nb("e69", 4, ["naive-cf2"], "Combien d'extensions CF2 le cadre a → b, b → c, c → a, c → d possède-t-il ?", 3, "Le cycle forme une composante, où l'on choisit {a}, {b} ou {c} ; d est pris sauf si c l'est. D'où {a, d}, {b, d} et {c}."),
    vf("e70", 4, ["naive-cf2"], "Toute extension CF2 est un ensemble admissible.", false, "Dans le cadre a → b, b → c, c → a, c → d, l'extension CF2 {a, d} contient a sans le défendre contre c : elle n'est pas admissible. CF2 remplace la défense par la cohérence à l'intérieur des cycles."),
    qcm("e71", 5, ["naive-cf2", "preferee"], "Dans le cadre a → c, c → b, b → a, c → d, d → d (l'exemple 8 de Raddaoui), que donnent la sémantique préférée et la sémantique CF2 ?", [
      o("Préférée : ∅ seulement ; CF2 : {a}, {b} et {c}.", "Aucun argument ne peut se défendre (∅ est le seul admissible), mais CF2 choisit un argument du cycle, comme la sémantique naïve.", true),
      o("Préférée : {a}, {b} et {c} ; CF2 : ∅ seulement.", "C'est l'inverse : {a} n'est pas admissible, car pour le défendre contre b il faudrait c, le seul attaquant de b, que a attaque."),
      o("Les deux donnent {a, b, c}.", "{a, b, c} n'est pas sans conflit : chacun attaque un autre membre."),
      o("CF2 donne {a, d}, {b, d} et {c}.", "d s'attaque lui-même : il n'entre dans aucun ensemble sans conflit, donc dans aucune extension CF2."),
    ]),
    dg("e72", 3, ["preferee"], ex8, "preferee"),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
