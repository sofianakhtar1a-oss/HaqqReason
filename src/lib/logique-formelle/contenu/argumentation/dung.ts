import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
type Cadre = { arguments: string[]; attaques: [string, string][] };
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });
const cad = (args: string, att: string): Cadre => ({ arguments: args.split(""), attaques: att.split(" ").filter(Boolean).map((x) => [x[0], x[1]] as [string, string]) });
const ens = (id: string, niveau: Niv, notions: string[], cadre: Cadre, ensemble: string[]): Exercice => ({ id, niveau, notions, type: "ensemble", cadre, ensemble });

const chaine = cad("abc", "ab bc");
const duo = cad("ab", "ab ba");
const tri = cad("abc", "ab bc ca");
const auto = cad("ab", "aa ab");
const mix = cad("abcd", "ab ba bc cd dc");
const croix = cad("abc", "ab ba ac bc");
const chaine5 = cad("abcde", "ab bc cd de");
const pique = cad("abcde", "ba bc cb da ed");
const ex8 = cad("abcd", "ac ba cb cd dd");

export const dung: Chapitre = {
  id: "dung",
  titre: "Les cadres abstraits de Dung",
  resume: "Arguments et attaques sans structure interne ; ensembles sans conflit, défense, acceptabilité, ensembles admissibles ; la fonction caractéristique.",
  notions: [
    { id: "cadre", nom: "Cadre d'argumentation : arguments et attaques" },
    { id: "graphe", nom: "Le graphe d'attaques : chaînes, cycles, auto-attaques" },
    { id: "retablissement", nom: "Rétablir un argument : l'attaque ne fixe pas le statut" },
    { id: "modeliser", nom: "Modéliser un débat par un cadre" },
    { id: "attaque-ens", nom: "Attaque d'un ensemble" },
    { id: "sans-conflit", nom: "Ensemble sans conflit" },
    { id: "defense", nom: "Défense et acceptabilité d'un argument" },
    { id: "caracteristique", nom: "La fonction caractéristique" },
    { id: "admissible", nom: "Ensemble admissible" },
    { id: "lemme", nom: "Propriétés des ensembles admissibles" },
    { id: "au-dela", nom: "Au-delà du cadre de base : préférences, valeurs, soutien" },
  ],
  sections: [
    {
      id: "idee",
      titre: "L'idée de Dung",
      blocs: [
        {
          b: "p",
          t: "Imagine que tu notes une discussion sur une feuille : chaque argument devient un **point**, et chaque objection une **flèche** qui part de l'objection et va vers ce qu'elle attaque. L'idée de Dung est qu'on peut décider quels arguments tiennent **rien qu'en regardant les flèches**, sans lire ce que disent les arguments. Voici une petite histoire, qui servira de fil rouge à ce chapitre et au suivant.",
        },
        {
          b: "ex",
          titre: "le pique-nique du dimanche",
          t: [
            "Une famille discute de la sortie du dimanche. **a** : « Pique-niquons au lac dimanche. » **b** : « La météo nationale annonce de la pluie. » **c** : « Le site météo local annonce du soleil. » **d** : « Nous n'avons pas de voiture pour aller au lac. » **e** : « Le bus 12 dessert le lac le dimanche. »",
            "Les flèches : b attaque a (s'il pleut, pas de pique-nique) ; b et c se contredisent, donc chacun attaque l'autre ; d attaque a ; e attaque d (le bus remplace la voiture).",
            "Lecture intuitive : personne ne conteste e, qui tient ; d tombe donc, et a n'est plus menacé que par la pluie. Mais entre les deux bulletins, rien ne permet de trancher : on peut tenir la position « pluie » (b et e) ou la position « soleil » (a, c et e). Ce chapitre et le suivant donnent les outils pour le dire exactement.",
          ],
        },
        {
          b: "dung",
          cadre: pique,
          titre: "le pique-nique du dimanche",
          legende: "a : pique-nique ; b : pluie annoncée ; c : soleil annoncé ; d : pas de voiture ; e : le bus 12. Chaque flèche va de l'objection vers ce qu'elle attaque.",
        },
        {
          b: "histoire",
          titre: "Dung, 1995",
          t: "Phan Minh Dung publie en 1995 « On the acceptability of arguments and its fundamental role in nonmonotonic reasoning, logic programming and n-person games » (*Artificial Intelligence*, 77). Son idée est d'une grande économie : pour savoir quels arguments tiennent, on n'a pas besoin de savoir ce qu'ils disent. Il suffit de savoir **lesquels en attaquent lesquels**. Dung montre que la plupart des formalismes non monotones (logique des défauts, programmation logique, jeux à n joueurs) se traduisent dans cette théorie.",
        },
        {
          b: "def",
          titre: "cadre d'argumentation",
          t: [
            "Un **cadre d'argumentation** (de Dung) est un couple (A, R) où A est un ensemble d'**arguments** (ici fini) et R ⊆ A × A est une relation d'**attaque**. Écrire a → b (ou (a, b) ∈ R), c'est dire que **a attaque b**. Les arguments sont des points sans contenu : « abstraits ».",
            "Lecture à voix haute : (A, R) se lit « le cadre A, R » ; R ⊆ A × A se lit « R est inclus dans A croix A » : R est un ensemble de **couples** d'arguments, et (a, b) ∈ R se lit « le couple a, b appartient à R ». Pour le pique-nique : A = {a, b, c, d, e} et R = {(b, a), (b, c), (c, b), (d, a), (e, d)}.",
          ],
        },
        {
          b: "p",
          t: "Un tel cadre se dessine comme un graphe orienté : les arguments sont les sommets, les attaques les flèches. La relation R n'a aucune propriété imposée : elle n'est pas forcément symétrique (une attaque n'est pas toujours mutuelle), ni irréflexive (un argument peut s'attaquer lui-même).",
        },
        {
          b: "dung",
          cadre: chaine,
          titre: "une chaîne",
          legende: "a attaque b, et b attaque c. Que faut-il accepter ? Intuitivement a, qui n'est attaqué par personne ; b est alors écarté ; et c, dont l'attaquant b est écarté, se trouve rétabli.",
        },
        {
          b: "rem",
          titre: "ce que l'abstraction coûte et rapporte",
          t: "On perd la structure interne : le cadre ne sait pas si une attaque est une réfutation, une sape ou une coupure (voir « La structure d'un argument »), ni si deux arguments partagent une prémisse. On gagne des définitions simples, des théorèmes généraux et des algorithmes. Les chapitres suivants montrent comment retrouver la structure (« L'argumentation déductive »).",
        },
      ],
    },
    {
      id: "graphe",
      titre: "Lire un graphe d'attaques",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Chaîne", t: "a → b → c : la défaite de b rétablit c. L'attaque s'y comporte comme une négation, qui s'annule quand on la double." },
            { titre: "Attaque mutuelle", t: "a → b et b → a : un désaccord symétrique (typiquement deux réfutations). Rien n'oblige à choisir l'un plutôt que l'autre." },
            { titre: "Cycle impair", t: "a → b → c → a : chacun est attaqué par un autre qu'on ne sait pas défendre ; le débat tourne en rond." },
            { titre: "Auto-attaque", t: "a → a : un argument qui se détruit lui-même (« cette phrase est fausse » en est l'image). Il ne peut figurer dans aucun ensemble admissible." },
          ],
        },
        {
          b: "dung",
          cadre: tri,
          titre: "un cycle de longueur 3",
          legende: "Aucun des trois n'a de défenseur : si a était accepté, il faudrait que quelqu'un attaque c (son attaquant), or seul b l'attaque, et b est attaqué par a lui-même, donc exclu.",
        },
        {
          b: "dung",
          cadre: ex8,
          titre: "un cadre de la thèse de Raddaoui (2013)",
          legende: "a attaque c, c attaque b, b attaque a : un cycle de longueur 3. c attaque aussi d, qui s'attaque lui-même.",
        },
        {
          b: "rem",
          titre: "ce que la relation d'attaque n'est pas obligée d'être",
          t: "Ce petit cadre (l'exemple 8 de la thèse de Badran Raddaoui) montre qu'on n'impose rien à R. Elle n'est pas **irréflexive** : d s'attaque lui-même. Elle n'est pas **symétrique** : a attaque c sans que c attaque a. Elle se trouve ici **antisymétrique**, puisque deux arguments distincts ne s'y attaquent jamais l'un l'autre, mais ce n'est pas une règle : l'attaque mutuelle est permise ailleurs. (Ces propriétés sont définies dans « Les propriétés des relations » de la logique des prédicats.) Que peut-on accepter ? d est exclu d'office, à cause de son auto-attaque. Dans le cycle, défendre un argument exigerait d'accepter aussi l'argument qu'il attaque : défendre a contre b demande c, que a attaque. Le seul ensemble admissible est donc ∅.",
        },
        {
          b: "def",
          titre: "attaquant, attaqué",
          t: "L'**attaquant** d'un argument b est tout argument a tel que a → b. Un argument **non attaqué** n'a aucun attaquant. Dans une chaîne, le premier maillon est non attaqué.",
        },
        {
          b: "def",
          titre: "rétablir un argument",
          t: [
            "Être attaqué ne suffit pas pour être rejeté. Si a attaque b, un troisième argument c qui attaque a **rétablit** b (en anglais *reinstatement*, la réinstallation) : l'attaquant de b est battu, et b retrouve sa pleine valeur.",
            "Dans la chaîne c → a → b, c n'est attaqué par personne ; a est battu ; b, dont l'unique attaquant est battu, est rétabli. Le statut d'un argument se lit donc de proche en proche, sur plusieurs niveaux : celui de ses attaquants, puis celui des attaquants de ceux-ci, et ainsi de suite. Les chapitres suivants en font une définition exacte (la défense, la fonction caractéristique) ; le chapitre « Les extensions » en donne la version par niveaux.",
          ],
        },
        {
          b: "h",
          t: "Modéliser un débat",
        },
        {
          b: "ex",
          titre: "un petit débat",
          t: [
            "a : « Il faut construire la piscine, elle sert à tous. »",
            "b : « Elle coûte trop cher. » (b attaque a)",
            "c : « Une subvention régionale couvre la moitié du coût. » (c attaque b)",
            "d : « La subvention n'est pas encore votée. » (d attaque c)",
            "Le graphe est la chaîne d → c → b → a. Il faut se demander si d est lui-même attaqué : ici non, donc d est accepté, c écarté, b rétabli, a écarté.",
          ],
        },
        {
          b: "piege",
          titre: "arguments et attaques sont des choix de modélisation",
          t: "Le cadre dépend de qui l'écrit : on peut hésiter entre considérer deux affirmations comme une attaque mutuelle ou n'en retenir qu'une, entre ajouter un argument intermédiaire ou non. Le cadre ne dit pas qu'un argument est bon : il enregistre qui s'oppose à qui. Deux modélisations différentes du même débat peuvent conduire à des résultats différents.",
        },
      ],
    },
    {
      id: "ensembles",
      titre: "Ensembles d'arguments : conflit, défense, admissibilité",
      blocs: [
        {
          b: "p",
          t: "On veut dire quels arguments on peut accepter **ensemble**. Dung définit des propriétés d'ensembles. Soit S un ensemble d'arguments.",
        },
        {
          b: "def",
          titre: "attaque d'un ensemble",
          t: "S **attaque** un argument b s'il existe a dans S tel que a → b. On note S⁺ (on lit « S plus ») l'ensemble des arguments attaqués par S. S attaque un ensemble T s'il attaque l'un de ses membres.",
        },
        {
          b: "def",
          titre: "sans conflit",
          t: "S est **sans conflit** si aucun membre de S n'en attaque un autre (ni lui-même) : S ∩ S⁺ = ∅, ce qui se lit « S inter S plus est vide » (aucun argument de S n'est attaqué par S). C'est la cohérence minimale : on n'accepte pas deux arguments dont l'un s'oppose à l'autre.",
        },
        {
          b: "def",
          titre: "défense, acceptabilité",
          t: "S **défend** a (on dit aussi que a est **acceptable** par rapport à S) si tout attaquant de a est attaqué par un membre de S. Autrement dit : quoi que dise un opposant contre a, S a une réplique.",
        },
        {
          b: "dung",
          cadre: chaine,
          titre: "défense dans la chaîne",
          legende: "{a} défend c : l'unique attaquant de c est b, et a attaque b. En revanche {a} ne défend pas b : l'attaquant de b est a, et {a} ne s'attaque pas lui-même.",
        },
        {
          b: "p",
          t: "Un argument sans attaquant est défendu par n'importe quel ensemble, y compris l'ensemble vide. C'est le point de départ de tout.",
        },
        {
          b: "def",
          titre: "fonction caractéristique",
          t: "La **fonction caractéristique** associe à S l'ensemble F(S) des arguments que S défend : F(S) = { a | S défend a }, qui se lit « F de S est l'ensemble des a tels que S défend a ». Elle est **croissante** : si S ⊆ T, alors F(S) ⊆ F(T), car plus on a de répliques, plus on défend. F(∅) est l'ensemble des arguments non attaqués.",
        },
        {
          b: "def",
          titre: "ensemble admissible",
          t: "S est **admissible** s'il est sans conflit et s'il se **défend lui-même** : chacun de ses membres est défendu par S, c'est-à-dire S ⊆ F(S) (« S est inclus dans F de S »). Un ensemble admissible est une position qu'on peut tenir sans se contredire et en répondant à toute objection.",
        },
        {
          b: "ex",
          titre: "ensembles admissibles de la chaîne et de l'attaque mutuelle",
          t: [
            "Chaîne a → b → c : les ensembles admissibles sont ∅, {a} et {a, c}. {c} seul n'est pas admissible : b l'attaque et personne ne répond. {b} non plus : b est attaqué par a, qui n'est pas attaqué par {b}.",
            "Attaque mutuelle a ↔ b : ∅, {a} et {b}. {a} se défend : son attaquant b est attaqué par a lui-même. {a, b} n'est pas sans conflit.",
          ],
        },
        {
          b: "ex",
          titre: "le pique-nique, pas à pas",
          t: [
            "Reprenons le pique-nique (a : pique-nique ; b : pluie ; c : soleil ; d : pas de voiture ; e : le bus) et testons quelques positions.",
            "**{a, c, e} est-il sans conflit ?** Aucune flèche ne relie deux de ses membres : oui.",
            "**Se défend-il ?** a a deux attaquants : b, que c attaque, et d, que e attaque. c a un attaquant, b, qu'il attaque lui-même. e n'en a aucun. Chaque membre est défendu : {a, c, e} est **admissible**.",
            "**Et {a, c} ?** Sans conflit, mais d attaque a, et ni a ni c n'attaque d : a n'est pas défendu. Sans le bus, le pique-nique ne tient pas : {a, c} n'est **pas** admissible.",
            "**Et {b, e} ?** b est attaqué par c, et b attaque c : il se défend seul ; e n'a pas d'attaquant. {b, e} est admissible : c'est la position « pluie ».",
            "En tout, ce cadre a **sept** ensembles admissibles : ∅, {b}, {c}, {e}, {b, e}, {c, e} et {a, c, e}. Le chapitre « Les extensions » choisit parmi eux les positions raisonnables, sur ce même graphe.",
          ],
        },
        {
          b: "dung",
          cadre: mix,
          titre: "un cadre plus riche",
          legende: "Deux attaques mutuelles (a et b ; c et d) reliées par b → c. Ensembles admissibles : ∅, {a}, {b}, {d}, {a, c}, {a, d}, {b, d}. Par exemple {a, c} est admissible : c a deux attaquants, b et d ; a attaque b et c attaque d.",
        },
        {
          b: "thm",
          nom: "propriétés des ensembles admissibles",
          t: [
            "L'ensemble vide est admissible, dans tout cadre.",
            "Un argument qui s'attaque lui-même n'appartient à aucun ensemble admissible (un ensemble qui le contient n'est pas sans conflit).",
            "(Lemme fondamental de Dung) Si S est admissible, et si a et a' sont acceptables par rapport à S, alors S ∪ {a} est admissible, et a' est encore acceptable par rapport à S ∪ {a}.",
          ],
          preuve: "Les deux premières sont immédiates. Pour la troisième, montrons d'abord que S ∪ {a} est sans conflit. (i) Si a s'attaquait lui-même, a serait l'un de ses propres attaquants : S, qui défend a, attaquerait donc a par un membre d ; mais d est alors un attaquant de a, et S doit l'attaquer aussi, par un membre e : e attaque d, deux membres de S sont en conflit, absurde. (ii) Si un membre b de S attaquait a, S défendrait a en attaquant b : conflit dans S. (iii) Si a attaquait un membre b de S, S défendrait b en attaquant a par un membre d ; d est un attaquant de a, donc S l'attaque aussi : conflit dans S. Reste la défense : chaque membre de S est défendu par S, donc par S ∪ {a} puisque F est croissante, et a est défendu par S. Enfin a' défendu par S l'est encore par S ∪ {a}, toujours par croissance de F.",
        },
        {
          b: "rem",
          t: "La structure d'ensemble des ensembles admissibles (ordonnés par inclusion) est celle d'un ordre partiel complet : toute chaîne croissante d'ensembles admissibles a pour borne supérieure son union, elle aussi admissible. Cela garantit, même pour des cadres infinis, que tout ensemble admissible est contenu dans un ensemble admissible **maximal** (lemme de Zorn). On s'en sert au chapitre suivant.",
        },
        {
          b: "piege",
          titre: "admissible ne veut pas dire « tout ce qu'on peut accepter »",
          t: "L'ensemble vide est admissible : être admissible est une condition **nécessaire** de l'acceptation, pas suffisante. Un ensemble peut être admissible sans contenir tout ce qu'il défend ; c'est pour cela qu'on introduit au chapitre suivant la complétude, puis la maximalité.",
        },
      ],
    },
    {
      id: "au-dela",
      titre: "Au-delà du cadre de base",
      blocs: [
        {
          b: "p",
          t: "Le cadre de Dung est volontairement pauvre. De nombreuses extensions y ajoutent ce qui lui manque, en le prolongeant ou en s'y ramenant par traduction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Préférences", t: "Amgoud et Cayrol (2002) : on munit les arguments d'un ordre de préférence, qui trie les attaques réussies de celles qui échouent (définition au chapitre « L'argumentation déductive » ; défauts et variantes dans « Au-delà de Dung : soutien, valeurs, poids »)." },
            { titre: "Valeurs", t: "Bench-Capon (2003) : chaque argument promeut une valeur (la santé, l'économie) ; l'acceptabilité dépend de l'ordre des valeurs de chaque auditoire." },
            { titre: "Soutien", t: "Cayrol et Lagasquie-Schiex (2005) : cadres bipolaires, où un argument peut aussi en soutenir un autre." },
            { titre: "Poids, probabilités", t: "Des cadres pondérés et probabilistes attribuent à chaque attaque ou argument un degré. Tous ces cadres sont développés au chapitre « Au-delà de Dung : soutien, valeurs, poids »." },
          ],
        },
        {
          b: "rem",
          titre: "d'autres prolongements, à connaître de nom",
          t: [
            "**Cadre symétrique** (Coste-Marquis, Devred et Marquis) : toute attaque est réciproque, de sorte que le graphe est non orienté. Chaque argument se défend alors tout seul, puisqu'il attaque tous ses attaquants : les ensembles admissibles sont les ensembles sans conflit, et les extensions préférées sont les ensembles sans conflit maximaux (si aucun argument ne s'attaque lui-même, ce sont aussi les extensions stables).",
            "**Cadre à contraintes** (Coste-Marquis et al., 2006) : on impose en plus des relations logiques entre les arguments acceptés (« si a est accepté, alors b l'est aussi », « a et c ne le sont pas ensemble »), sous forme de formules propositionnelles dont les arguments sont les variables. **Cadre hiérarchique** (Modgil, 2006) et **cadre étendu** (Modgil, 2009) : on discute des préférences ou des attaques elles-mêmes, qui deviennent des arguments (voir le chapitre « Au-delà de Dung : soutien, valeurs, poids »).",
            "**Cadre multi-trié** (Rienstra et al., 2011), pour des arguments de plusieurs sortes ; **cadre uniforme** (Atkinson et al., 2012) ; **codage en formules booléennes quantifiées** (Arieli et Caminada), qui exprime chaque sémantique comme la satisfiabilité d'une formule quantifiée et permet de les calculer avec des solveurs QBF ; **ASPIC et ASPIC+** (Prakken), qui donnent un contenu logique aux arguments (voir le chapitre « L'argumentation déductive »).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Un cadre est un graphe d'attaques entre arguments sans contenu.",
            "S est sans conflit : aucun membre n'en attaque un autre. S défend a : chaque attaquant de a est attaqué par S.",
            "F(S) = arguments défendus par S ; F est croissante ; F(∅) = arguments non attaqués.",
            "S est admissible : sans conflit et S ⊆ F(S). Le vide l'est toujours ; un auto-attaquant n'y entre jamais.",
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("d1", 1, ["cadre"], "Dans un cadre d'argumentation de Dung, qu'est-ce qu'un argument ?", [
      o("Un point abstrait : seule compte la relation d'attaque.", "Dung ne représente aucun contenu des arguments.", true),
      o("Un couple (prémisses, conclusion).", "C'est la conception des arguments à base logique, pas du cadre abstrait."),
      o("Une formule de la logique propositionnelle.", "Aucune formule n'est donnée dans un cadre abstrait."),
    ]),
    vf("d2", 1, ["cadre", "graphe"], "Dans un cadre de Dung, si a attaque b alors b attaque nécessairement a.", false, "La relation d'attaque n'est pas supposée symétrique : une chaîne a → b → c ne contient aucune attaque inverse."),
    ens("d3", 1, ["sans-conflit"], chaine, ["a", "c"]),
    ens("d4", 1, ["sans-conflit", "admissible"], duo, ["a", "b"]),
    nb("d5", 1, ["admissible"], "Combien d'ensembles admissibles (le vide compris) le cadre a ↔ b (attaque mutuelle) possède-t-il ?", 3, "∅, {a} et {b}. {a, b} n'est pas sans conflit."),
    qcm("d6", 1, ["graphe"], "Que dit l'auto-attaque a → a ?", [
      o("Aucun ensemble sans conflit ne contient a.", "Tout ensemble qui contient a contient aussi son attaquant, a lui-même : il n'est pas sans conflit.", true),
      o("a est automatiquement accepté.", "Au contraire : il est exclu de tout ensemble admissible."),
      o("a défend tous les autres arguments.", "Il n'y a aucune raison."),
    ]),
    ens("d7", 2, ["admissible", "defense"], chaine, ["a", "c"]),
    ens("d8", 2, ["admissible", "defense"], chaine, ["c"]),
    ens("d9", 2, ["admissible", "sans-conflit"], tri, ["a"]),
    ens("d10", 2, ["admissible"], auto, ["b"]),
    qcm("d11", 2, ["defense"], "Dans la chaîne a → b → c, quel ensemble défend c ?", [
      o("{a} : il attaque b, le seul attaquant de c.", "Défendre, c'est attaquer chaque attaquant.", true),
      o("{c} : un argument se défend lui-même.", "c n'attaque pas b."),
      o("∅ : c n'a pas d'attaquant.", "c est attaqué par b ; seul un ensemble qui attaque b le défend."),
    ]),
    nb("d12", 2, ["admissible"], "Combien d'ensembles admissibles (le vide compris) la chaîne a → b → c possède-t-elle ?", 3, "∅, {a}, {a, c}."),
    nb("d13", 2, ["admissible", "graphe"], "Combien d'ensembles admissibles possède le cycle a → b → c → a ?", 1, "Seul l'ensemble vide : aucun argument n'est défendu."),
    vf("d14", 2, ["lemme"], "L'ensemble vide est admissible dans tout cadre d'argumentation.", true, "Il est sans conflit et n'a aucun membre à défendre."),
    vf("d15", 2, ["lemme", "graphe"], "Un argument qui s'attaque lui-même peut appartenir à un ensemble admissible s'il est défendu par un autre argument.", false, "Un ensemble qui contient a et a → a n'est pas sans conflit, donc pas admissible."),
    qcm("d16", 2, ["caracteristique"], "Que vaut F(∅), la fonction caractéristique appliquée à l'ensemble vide ?", [
      o("L'ensemble des arguments non attaqués.", "Un argument est défendu par ∅ exactement quand il n'a pas d'attaquant à repousser.", true),
      o("L'ensemble vide.", "Faux dès qu'il existe un argument non attaqué."),
      o("L'ensemble de tous les arguments.", "Un argument attaqué n'est pas défendu par ∅."),
    ]),
    qcm("d17", 2, ["modeliser"], "Dans le débat « a : construire la piscine ; b : elle coûte trop cher ; c : une subvention couvre la moitié », avec c qui contredit le motif de b, quelle attaque modélise-t-on ?", [
      o("c → b (et b → a).", "c s'oppose à b, qui s'oppose à a.", true),
      o("c → a.", "c ne s'oppose pas directement à la piscine."),
      o("a → b.", "C'est b qui s'oppose à a."),
    ]),
    ens("d18", 3, ["admissible", "sans-conflit"], mix, ["a", "c"]),
    ens("d19", 3, ["admissible"], mix, ["b", "c"]),
    ens("d20", 3, ["admissible", "defense"], croix, ["a"]),
    ens("d21", 3, ["admissible"], chaine5, ["a", "c", "e"]),
    ens("d22", 3, ["admissible"], chaine5, ["a", "e"]),
    nb("d23", 3, ["admissible"], "Combien d'ensembles admissibles (le vide compris) le cadre {a → b, b → a, b → c, c → d, d → c} possède-t-il ?", 7, "∅, {a}, {b}, {d}, {a, c}, {a, d}, {b, d}."),
    nb("d24", 3, ["admissible"], "Combien d'ensembles admissibles (le vide compris) le cadre a ↔ b, a → c, b → c possède-t-il ?", 3, "∅, {a}, {b}. {c} ne se défend pas, et défendre c exigerait d'attaquer à la fois a et b, donc de contenir a et b, qui s'attaquent."),
    qcm("d25", 3, ["caracteristique"], "Pourquoi F est-elle croissante ?", [
      o("Plus S est grand, plus il attaque d'arguments, donc plus il défend.", "Si S ⊆ T, T attaque au moins ce que S attaque.", true),
      o("Parce que F(S) ⊆ S toujours.", "C'est faux : F(S) peut contenir des arguments hors de S."),
      o("Parce qu'un ensemble ne peut pas perdre d'arguments.", "La croissance concerne l'inclusion de S, pas la perte."),
    ]),
    vf("d26", 3, ["admissible", "lemme"], "Si S est admissible et que S défend a, alors S ∪ {a} est admissible.", true, "C'est le lemme fondamental de Dung : l'ajout d'un argument défendu préserve la cohérence et la défense."),
    qcm("d27", 3, ["lemme"], "Un ensemble admissible peut-il être strictement contenu dans un autre ?", [
      o("Oui : dans la chaîne a → b → c, {a} ⊂ {a, c}.", "Les deux sont admissibles ; c'est le cas de {a} et {a, c}.", true),
      o("Non : l'admissibilité implique la maximalité.", "Elle ne l'implique pas ; la maximalité définit les extensions préférées."),
      o("Seulement pour l'ensemble vide.", "Ce n'est pas le seul cas."),
    ]),
    qcm("d28", 4, ["au-dela"], "Dans les cadres à valeurs de Bench-Capon, de quoi dépend l'acceptabilité d'un argument ?", [
      o("De l'ordre des valeurs (santé, économie…) propre à chaque auditoire.", "Chaque argument promeut une valeur ; un auditoire qui place la santé avant l'économie ne compte pas les attaques comme un auditoire qui fait l'inverse.", true),
      o("Du seul nombre de ses attaquants.", "Le cadre de Dung de base compte déjà les attaques ; les valeurs servent précisément à les pondérer."),
      o("Du seul contenu logique de ses prémisses.", "Ces cadres restent abstraits : seules comptent les valeurs promues et les attaques."),
    ]),
    qcm("d29", 4, ["modeliser", "cadre"], "Pourquoi deux modélisations différentes d'un même débat peuvent-elles donner des résultats différents ?", [
      o("Parce que le cadre ne représente que les arguments et attaques choisis par le modélisateur.", "Ajouter ou retirer un argument ou une attaque modifie le graphe, donc les extensions.", true),
      o("Parce que le calcul des extensions est aléatoire.", "Il est déterministe."),
      o("Parce que Dung a démontré l'unicité de toute modélisation.", "Un tel théorème n'existe pas."),
    ]),
    qcm("d32", 2, ["attaque-ens"], "Dans la chaîne a → b → c, quels arguments l'ensemble {a, b} attaque-t-il ?", [
      o("b et c : a attaque b, b attaque c.", "S⁺ réunit les arguments attaqués par au moins un membre.", true),
      o("Seulement b.", "b, membre de l'ensemble, attaque aussi c."),
      o("a, b et c.", "Personne n'attaque a."),
    ]),
    vf("d33", 2, ["attaque-ens", "sans-conflit"], "Un ensemble S est sans conflit exactement quand S et S⁺ sont disjoints.", true, "S⁺ est l'ensemble des arguments attaqués par S : un conflit interne est un membre de S dans S⁺."),
    vf("d34", 3, ["au-dela"], "Dans un cadre bipolaire, un argument ne peut qu'en attaquer un autre.", false, "Les cadres bipolaires ajoutent une relation de soutien à celle d'attaque."),
    qcm("d35", 2, ["retablissement"], "Dans la chaîne a → b → c → d, quel argument est attaqué mais rétabli (accepté parce que son attaquant est battu) ?", [
      o("c : son attaquant b est battu par a, qui n'est attaqué par personne.", "a est accepté, b est battu, donc c retrouve sa pleine valeur ; d, attaqué par c accepté, est battu à son tour.", true),
      o("b : il est attaqué par a.", "b est attaqué par a, qui n'est lui-même attaqué par personne : b est battu pour de bon."),
      o("d : il est le dernier maillon.", "d est attaqué par c, qui est accepté : d est battu."),
      o("a : il est au début de la chaîne.", "a n'est jamais attaqué : on ne le rétablit pas, il n'a jamais été en danger."),
    ]),
    vf("d36", 3, ["retablissement"], "Si a attaque b, alors b est rejeté quelle que soit la sémantique.", false, "Si un argument c attaque a et n'est pas lui-même battu, c bat a et rétablit b : dans la chaîne c → a → b, b est accepté dans l'extension fondée {c, b}."),
    nb("d37", 3, ["retablissement"], "Dans la chaîne a → b → c → d → e, combien d'arguments sont attaqués au départ mais finalement rétablis ?", 2, "a est accepté, b battu, c rétabli, d battu, e rétabli : c et e, soit deux."),
    nb("d38", 4, ["au-dela"], "Dans le cadre symétrique a ↔ b, b ↔ c, c ↔ a, combien d'extensions préférées y a-t-il ?", 3, "Chaque argument attaque tous les autres : les ensembles sans conflit maximaux sont {a}, {b} et {c}, et dans un cadre symétrique sans auto-attaque ils sont exactement les extensions préférées."),
    vf("d39", 4, ["au-dela"], "Dans un cadre symétrique sans auto-attaque, tout ensemble sans conflit est admissible.", true, "Chaque membre attaque tous ses attaquants (l'attaque est réciproque) : l'ensemble se défend de lui-même."),
    ens("d30", 4, ["admissible"], tri, []),
    qcm("d31", 5, ["lemme", "caracteristique"], "Si S est admissible, que peut-on dire de S par rapport à F ?", [
      o("S ⊆ F(S).", "Chaque membre de S est défendu par S.", true),
      o("F(S) ⊆ S.", "Ce serait la condition d'un ensemble qui contient tout ce qu'il défend, pas d'admissibilité."),
      o("S = F(S) toujours.", "Un ensemble admissible peut être défendu sans contenir tout ce qu'il défend (par exemple {a} dans la chaîne, qui défend c)."),
    ]),
    qcm("d40", 1, ["modeliser", "cadre"], "Dans le pique-nique du dimanche, quel argument attaque d (« nous n'avons pas de voiture ») ?", [
      o("e : « le bus 12 dessert le lac ».", "Le bus rend la voiture inutile : e s'oppose à d.", true),
      o("a : « pique-niquons au lac ».", "C'est l'inverse : d attaque a."),
      o("c : « le site local annonce du soleil ».", "Le soleil ne dit rien du transport : c attaque seulement b."),
    ]),
    ens("d41", 2, ["admissible", "defense"], pique, ["a", "c", "e"]),
    ens("d42", 2, ["admissible", "defense"], pique, ["a", "c"]),
    nb("d43", 3, ["admissible", "modeliser"], "Combien d'ensembles admissibles (le vide compris) le cadre du pique-nique (b → a, b ↔ c, d → a, e → d) possède-t-il ?", 7, "∅, {b}, {c}, {e}, {b, e}, {c, e} et {a, c, e}. Un ensemble admissible qui contient a doit contenir c (contre b) et e (contre d) ; d n'entre dans aucun, car personne ne le défend contre e."),
    nb("d44", 2, ["graphe", "admissible"], "Combien d'ensembles admissibles (le vide compris) le cadre a → c, c → b, b → a, c → d, d → d possède-t-il ?", 1, "Seul ∅ : d s'attaque lui-même, et dans le cycle, défendre un argument exigerait d'accepter aussi celui qu'il attaque (défendre a contre b demande c, que a attaque)."),
    ens("d45", 3, ["admissible", "graphe"], ex8, ["a"]),
    qcm("d46", 3, ["graphe"], "Dans le cadre a → c, c → b, b → a, c → d, d → d, quelle propriété la relation d'attaque possède-t-elle ?", [
      o("Elle est antisymétrique : deux arguments distincts ne s'y attaquent jamais l'un l'autre.", "Aucun couple d'arguments distincts ne s'attaque dans les deux sens ; l'auto-attaque de d relie un argument à lui-même, ce que l'antisymétrie permet.", true),
      o("Elle est irréflexive.", "d s'attaque lui-même : la relation n'est pas irréflexive."),
      o("Elle est symétrique.", "a attaque c sans que c attaque a."),
    ]),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
