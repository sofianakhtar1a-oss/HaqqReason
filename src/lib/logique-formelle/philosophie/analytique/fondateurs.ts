import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });

export const fondateurs: Chapitre = {
  id: "fondateurs",
  titre: "Les fondateurs : Frege, Moore et Russell",
  resume:
    "Frege (la nouvelle logique, l'antipsychologisme, le principe du contexte) ; Moore (la réfutation de l'idéalisme, le sens commun, l'analyse) ; Russell (le logicisme, le paradoxe, la théorie des descriptions comme paradigme de l'analyse) ; le tournant linguistique.",
  notions: [
    { id: "paysage", nom: "Le paysage vers 1900 : idéalisme britannique, psychologisme, question des fondements" },
    { id: "nouvelle-logique", nom: "Frege et la nouvelle logique : le quantificateur, concept de second niveau ; une langue pour la philosophie" },
    { id: "antipsychologisme", nom: "L'antipsychologisme de Frege : lois de l'être-vrai, objectivité des pensées, troisième règne" },
    { id: "contexte", nom: "Le principe du contexte et ses lectures" },
    { id: "concept-objet", nom: "Concept et objet : l'insaturation et le « concept cheval »" },
    { id: "logicisme", nom: "Le logicisme, de Frege à Russell : définir le nombre, la loi V, le paradoxe et ses leçons" },
    { id: "idealisme", nom: "Moore contre l'idéalisme : esse est percipi, l'acte et l'objet" },
    { id: "relations", nom: "Relations internes et externes ; l'irréductibilité des relations (Moore, Russell)" },
    { id: "sens-commun", nom: "Moore et le sens commun : peser les certitudes, le retournement de Moore" },
    { id: "analyse-moore", nom: "L'analyse selon Moore : analysandum et analysans" },
    { id: "descriptions", nom: "La théorie des descriptions, paradigme de l'analyse" },
    { id: "constructions", nom: "Constructions logiques, maxime de Russell et économie ontologique" },
    { id: "tournant", nom: "Le tournant linguistique chez les fondateurs : ce qu'ils ont fait, les débats" },
    { id: "propositions", nom: "Pensées frégéennes et propositions russelliennes : la querelle du Mont-Blanc" },
    { id: "heritage", nom: "Ce que les fondateurs lèguent : trois manières d'analyser" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "paysage",
      titre: "Vers 1900 : ce contre quoi ils pensent",
      blocs: [
        {
          b: "p",
          t: "Trois hommes passent pour les fondateurs de la philosophie analytique : un mathématicien allemand presque inconnu de son vivant, Gottlob Frege, et deux jeunes philosophes de Cambridge, George Edward Moore et Bertrand Russell. Ils ne forment pas une école : Frege et Russell ne se sont jamais rencontrés, ils se sont seulement écrit ; Moore et Russell, amis, divergent vite. Ce qui les rapproche, c'est ce contre quoi ils pensent, et un instrument nouveau, la logique. La place de ce chapitre dans l'histoire de la tradition est donnée dans « Qu'est-ce que la philosophie analytique ? Définitions, frontières, histoire ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'idéalisme britannique", t: "Vers 1890, la philosophie anglaise dominante s'inspire de Hegel : T. H. Green, F. H. Bradley (*Apparence et réalité*, 1893), Bernard Bosanquet, J. M. E. McTaggart. Pour Bradley, la réalité est un tout unique, l'Absolu ; les choses séparées, les relations, le temps ne sont qu'apparences (sur McTaggart et le temps, voir « Le temps en logique », logique « Logiques temporelles »). Moore et Russell commencent idéalistes, puis rompent." },
            { titre: "Le psychologisme", t: "Beaucoup tiennent alors la logique pour une partie de la psychologie : ses lois décriraient la manière dont les hommes pensent (Mill, Erdmann). Frege s'y oppose dès 1884 ; Husserl suivra en 1900. La notion est définie dans « Qu'est-ce que la philosophie de l'esprit ? » (domaine « Philosophie de l'esprit », section « Le divorce Frege/Husserl et le psychologisme »)." },
            { titre: "La question des fondements", t: "Les mathématiciens du XIXᵉ siècle (Cauchy, Weierstrass, Dedekind, Cantor) ont ramené l'analyse aux nombres, et les nombres à des ensembles. Reste à savoir sur quoi reposent les nombres eux-mêmes : une intuition (Kant), l'expérience (Mill), ou la seule logique ?" },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Gottlob Frege (1848-1925)", t: "Enseigne les mathématiques à Iéna (1874-1918). *Idéographie* (*Begriffsschrift*, 1879) ; *Les Fondements de l'arithmétique* (*Die Grundlagen der Arithmetik*, 1884) ; « Fonction et concept » (1891) ; « Sens et dénotation » et « Concept et objet » (1892) ; *Les Lois fondamentales de l'arithmétique* (*Grundgesetze der Arithmetik*, 1893 et 1903) ; « La pensée » (*Der Gedanke*, 1918). Les articles sont réunis en français dans *Écrits logiques et philosophiques* (1971). Thèse centrale : l'arithmétique est de la logique, et la logique, science des lois de l'être-vrai, n'est pas de la psychologie." },
            { titre: "George Edward Moore (1873-1958)", t: "Professeur à Cambridge (1925-1939), directeur de la revue *Mind* (1921-1947). « La nature du jugement » (1899) ; *Principia Ethica* (1903) ; « La réfutation de l'idéalisme » (1903) ; « Une défense du sens commun » (1925) ; « Preuve d'un monde extérieur » (1939). Thèse centrale : le monde existe indépendamment de l'esprit ; les vérités du sens commun sont plus sûres que toute thèse philosophique qui les nie, et la tâche du philosophe est d'en analyser le sens." },
            { titre: "Bertrand Russell (1872-1970)", t: "Logicien, philosophe, essayiste, prix Nobel de littérature (1950). *La Philosophie de Leibniz* (*A Critical Exposition of the Philosophy of Leibniz*, 1900) ; *Les Principes des mathématiques* (*The Principles of Mathematics*, 1903) ; « De la dénotation » (*On Denoting*, 1905) ; *Principia Mathematica* (avec Alfred North Whitehead, 1910-1913) ; *Problèmes de philosophie* (1912) ; *La Méthode scientifique en philosophie* (*Our Knowledge of the External World*, 1914) ; « La philosophie de l'atomisme logique » (1918) ; *L'Analyse de la matière* (1927). Thèse centrale : la logique est l'essence de la philosophie ; analyser, c'est trouver la forme logique cachée sous la grammaire et remplacer les entités douteuses par des constructions logiques." },
          ],
        },
        {
          b: "histoire",
          titre: "une naissance à trois voix",
          t: "En 1898, Moore, puis Russell à sa suite, rompent avec l'idéalisme. Russell lit Frege de près en 1902 et lui consacre un appendice des *Principes des mathématiques* (1903) ; Frege, lui, reste isolé à Iéna. C'est par Russell, par Wittgenstein (qui ouvre le *Tractatus* en se disant redevable aux grandes œuvres de Frege) et par Carnap, son auditeur à Iéna, que son œuvre entre dans la tradition ; elle n'est pleinement lue qu'après 1950 (traductions de Peter Geach et Max Black, 1952 ; Michael Dummett, *Frege. Philosophy of Language*, 1973).",
        },
        {
          b: "piege",
          titre: "pourquoi trois ?",
          t: "Le choix de trois fondateurs est une convention. On y ajoute souvent Wittgenstein (chapitre « Le Tractatus de Wittgenstein et l'atomisme logique ») ; d'autres historiens placent des racines plus tôt, chez Bolzano, Brentano et l'école autrichienne (voir « Analytique et continentale : un clivage et ses passages », section « Dummett : une source commune, Frege et Husserl »). Et les trois ne partagent pas de doctrine commune : ils partagent des adversaires et un outil.",
        },
        {
          b: "retenir",
          t: [
            "Trois adversaires : l'idéalisme britannique (Bradley), le psychologisme (Mill), l'incertitude sur les fondements des nombres.",
            "Trois fondateurs qui ne forment pas une école : Frege à Iéna, Moore et Russell à Cambridge.",
            "Frege est découvert par Russell, Wittgenstein et Carnap, et pleinement lu après 1950.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "frege-logique",
      titre: "Frege : une logique nouvelle, instrument de la philosophie",
      blocs: [
        {
          b: "p",
          t: "Dans la grammaire, « Paul » et « quelqu'un » occupent la même place : « Paul a volé la voiture », « quelqu'un a volé la voiture ». On croirait que « quelqu'un » désigne une personne, comme « Paul », mais moins précise. Frege montre que c'est une illusion : « quelqu'un » ne désigne personne, et il fonctionne tout autrement qu'un nom.",
        },
        {
          b: "ex",
          titre: "la voiture et le vélo",
          t: "« Paul a volé la voiture » et « Paul a volé le vélo » : donc Paul a volé la voiture et le vélo. Rien de plus sûr. Mais « quelqu'un a volé la voiture » et « quelqu'un a volé le vélo » n'entraînent pas « quelqu'un a volé la voiture et le vélo » : il peut y avoir deux voleurs. Si « quelqu'un » était un nom, l'inférence passerait comme avec « Paul ». Elle ne passe pas : la grammaire cache une différence de **forme logique**.",
        },
        {
          b: "def",
          titre: "le quantificateur, concept de second niveau",
          t: [
            "Pour Frege, « quelqu'un », « tout », « aucun », « il existe » ne désignent pas des objets. Ce sont des **concepts de second niveau** : ils disent quelque chose d'un concept (qu'il s'applique à au moins un objet, à tous, à aucun). « Quelqu'un a volé la voiture » ne parle d'aucune personne : elle dit du concept « … a volé la voiture » qu'il n'est pas vide.",
            "En notation moderne, avec $V$ pour « … a volé … », $a$ pour la voiture et $b$ pour le vélo : $∃x Vxa$ se lit « il existe un x tel que x a volé a ». Le signe $∃x$ est le quantificateur existentiel ; il lie la variable $x$, qui n'est le nom de personne.",
          ],
        },
        {
          b: "ex",
          titre: "pas à pas : pourquoi l'inférence échoue",
          t: [
            "Avec un nom, $p$ pour Paul : de $Vpa$ et $Vpb$, on tire $Vpa ∧ Vpb$. C'est la règle de la conjonction.",
            "Avec le quantificateur, les prémisses sont $∃x Vxa$ et $∃x Vxb$ ; la conclusion visée est $∃x(Vxa ∧ Vxb)$. Chaque prémisse a **sa** variable liée : rien n'oblige le témoin de la première à être celui de la seconde. Un monde à deux voleurs, l'un pour la voiture, l'autre pour le vélo, rend les prémisses vraies et la conclusion fausse.",
            "L'inverse, lui, est valide : s'il existe quelqu'un qui a volé les deux, alors quelqu'un a volé la voiture, et quelqu'un a volé le vélo. Les lois de passage des quantificateurs sont dans le chapitre « Lois et équivalences du premier ordre » de la logique « Logique des prédicats ».",
          ],
        },
        {
          b: "argument",
          premisses: ["∃x Vxa", "∃x Vxb"],
          conclusion: "∃x(Vxa ∧ Vxb)",
          legende: "« Quelqu'un a volé la voiture ; quelqu'un a volé le vélo ; donc quelqu'un a volé les deux. » L'argument n'est **pas** valide : deux voleurs suffisent à rendre les prémisses vraies et la conclusion fausse.",
        },
        {
          b: "p",
          t: "Le langage de l'*Idéographie* (1879), ses signes, la décomposition en fonction et argument, la généralité multiple et le fait que « tout homme » ne nomme personne sont exposés dans le chapitre « Au-delà des propositions » de la logique « Logique des prédicats » (sections « Ouvrir la proposition : ce qu'il faut ajouter » et « L'Idéographie de Frege (1879) »). L'existence comme concept de second niveau est développée dans « L'existence est-elle un prédicat ? » (logique « Logique libre »). On retient ici ce que l'invention change pour la philosophie.",
        },
        { b: "h", t: "Une écriture pour la philosophie" },
        {
          b: "p",
          t: "Frege dit lui-même ce que la philosophie peut attendre de son invention. Dans la préface de l'*Idéographie*, il écrit en substance que, si l'une des tâches de la philosophie est de briser l'empire des mots sur l'esprit humain, en dévoilant les illusions que l'usage du langage fait presque inévitablement naître sur les relations entre les concepts, son idéographie pourra être un instrument utile au philosophe. Le programme de la philosophie analytique tient presque entier dans cette phrase : la langue courante trompe ; une écriture logique permet de voir au travers.",
        },
        {
          b: "rem",
          titre: "langue idéale et langues réelles",
          t: "Le rêve d'une langue parfaitement logique remonte à Leibniz et à sa caractéristique universelle (voir « Port-Royal, Leibniz et Boole », logique « Syllogistique »). Les linguistes ont objecté qu'une perfection logique n'est pas une perfection linguistique, et que les langues artificielles se diversifient à leur tour : voir la section « Langue logique » du chapitre « Grammaire, logique et norme (linguistique) » (domaine « Philosophie du langage »). Frege ne voulait d'ailleurs pas remplacer la langue courante, mais la doubler d'un instrument précis pour la preuve (sa comparaison du microscope et de l'œil est rapportée dans « Au-delà des propositions »). Pour lui, cette écriture est une **langue** qui exprime un contenu, non un simple **calcul** à la manière de Boole : la distinction, due à Jean van Heijenoort, est présentée dans « Les méthodes : analyse, explication, intuitions, expériences de pensée » (section « Les méthodes formelles »).",
        },
        {
          b: "piege",
          titre: "Frege n'est pas seul",
          t: "Peirce et son élève Mitchell introduisent indépendamment des quantificateurs (1883-1885), et c'est la notation de Peano, reprise par Russell, qui s'impose, non celle de Frege. Dire que Frege « invente la logique moderne » est juste du premier système complet de logique des prédicats, avec ses règles de preuve ; ce n'est pas dire qu'il en est l'unique source.",
        },
        {
          b: "retenir",
          t: [
            "« Quelqu'un », « tout », « aucun » ne désignent pas des objets : ce sont des quantificateurs, concepts de second niveau qui disent quelque chose d'un concept.",
            "De $∃x Vxa$ et $∃x Vxb$ ne suit pas $∃x(Vxa ∧ Vxb)$ : la grammaire cache la forme logique.",
            "Programme de Frege : briser l'empire des mots sur l'esprit par une écriture logique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "frege-pensee",
      titre: "Frege : la pensée n'est pas dans la tête",
      blocs: [
        {
          b: "p",
          t: "Quand tu calcules 7 × 8 = 56, tu as une expérience mentale : un effort, peut-être une image, une hésitation. Ton voisin en a une autre. Pourtant vous avez trouvé **la même chose**, et vous pouvez vous contredire si l'un des deux se trompe. Ce que vous avez trouvé n'est donc ni dans ta tête ni dans la sienne. Cette remarque simple est le cœur de l'antipsychologisme de Frege.",
        },
        { b: "h", t: "Trois principes" },
        {
          b: "p",
          t: "L'introduction des *Fondements de l'arithmétique* (1884) pose trois règles de méthode, qui sont comme le programme de l'œuvre entière.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Séparer le psychologique du logique", t: "Séparer nettement le psychologique du logique, le subjectif de l'objectif. Ce qui se passe dans l'esprit quand on pense un nombre n'est pas ce qu'est un nombre." },
            { titre: "2. Le principe du contexte", t: "Ne pas chercher la signification d'un mot isolément, mais seulement dans le contexte d'une proposition." },
            { titre: "3. Concept et objet", t: "Ne jamais perdre de vue la différence entre un concept et un objet." },
          ],
        },
        {
          b: "def",
          titre: "antipsychologisme (Frege)",
          t: [
            "L'**antipsychologisme** de Frege est la thèse que les lois de la logique ne sont pas des lois psychologiques (des régularités de la manière dont les hommes tiennent quelque chose pour vrai) mais des lois de l'**être-vrai** : elles disent ce qui suit de quoi, que quelqu'un le pense ou non (préface des *Lois fondamentales*, 1893 ; « La pensée », 1918).",
            "Les **pensées**, ce que disent les phrases et qui est vrai ou faux, sont objectives. Elles ne sont ni des choses du monde sensible ni des représentations privées : il faut reconnaître, dit Frege, un **troisième règne** (« La pensée », 1918). Le psychologisme lui-même est défini dans « Qu'est-ce que la philosophie de l'esprit ? ».",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si le théorème de Pythagore était une représentation dans mon esprit, il serait à moi seul, comme ma douleur est à moi. (P1)",
            "Ce qui n'est qu'à moi ne peut être ni affirmé ni contredit par un autre : chacun n'aurait que sa propre représentation. (P2)",
            "Or deux personnes peuvent affirmer le même théorème, ou se contredire à son sujet. (P3)",
            "Donc le théorème n'est pas une représentation privée : la pensée est objective, et commune à tous ceux qui la saisissent. (C)",
          ],
        },
        {
          b: "p",
          t: "C'est la forme reconstruite de l'argument de « La pensée ». Il est valide : P1 et P2 donnent « si le théorème était une représentation, personne ne pourrait le contredire », et P3 nie ce conséquent (un *modus tollens*).",
        },
        {
          b: "ex",
          titre: "pas à pas : l'arithmétique des cailloux",
          t: [
            "Mill tenait les vérités arithmétiques pour des généralisations de l'expérience : « 2 + 1 = 3 » résumerait ce qu'on observe quand on ajoute un caillou à deux cailloux. Frege lui oppose des cas.",
            "Premier cas : quelle expérience de cailloux correspond au nombre 0, ou à un milliard de milliards ? Aucune ; l'arithmétique n'en parle pas moins avec la même certitude. Second cas : un même tas de cartes est « un jeu » ou « cinquante-deux cartes » ; le nombre ne dépend pas seulement des choses, mais du concept sous lequel on les compte (voir « La logique de l'identité : loi de Leibniz et indiscernables », section « Compter suppose un concept »).",
            "Conclusion de Frege : les lois de l'arithmétique ne décrivent pas des faits physiques ; il se moque d'une arithmétique « des cailloux et des pains d'épice ».",
          ],
        },
        {
          b: "piege",
          titre: "objectif ne veut pas dire matériel, et le prix à payer",
          t: [
            "Frege ne nie pas que penser soit un processus psychologique : il nie que **ce qu'on pense**, et ses lois, soient psychologiques. Une pensée est objective comme l'axe de la Terre ou le centre de gravité du système solaire, qui ne sont pas des choses qu'on touche.",
            "Le troisième règne a un coût, que ses critiques soulignent : si les pensées sont hors du monde et hors de l'esprit, comment l'esprit les « saisit »-il ? Frege appelle cela une saisie, sans l'expliquer. Le débat sur l'objectivité des contenus et leur rapport à l'esprit se poursuit dans le domaine « Philosophie de l'esprit » (« Intentionnalité, croyance et contenu mental »).",
          ],
        },
        { b: "h", t: "Le principe du contexte" },
        {
          b: "def",
          titre: "principe du contexte",
          t: "Le **principe du contexte** (*Fondements*, introduction et § 62) dit que les mots n'ont de signification que dans le contexte d'une proposition. On ne demande donc pas à quelle image ou à quel objet isolé correspond « zéro » ou « deux » ; on demande quel sens ont les phrases où ces mots figurent. Frege s'en sert pour aborder le nombre sans intuition : il fixe d'abord le sens de « le nombre des F est le même que le nombre des G ».",
        },
        {
          b: "ex",
          titre: "pas à pas : « Mars a exactement deux lunes »",
          t: [
            "Ne cherche pas l'objet « deux » isolé : regarde ce que dit la phrase entière. Elle dit que le concept « lune de Mars » s'applique à exactement deux objets.",
            "Avec $L$ pour « est une lune de Mars » : $∃x∃y(Lx ∧ Ly ∧ x ≠ y ∧ ∀z(Lz → (z = x ∨ z = y)))$. Lis-la : « il existe un x et un y, distincts, qui sont des lunes de Mars, et toute lune de Mars est l'un ou l'autre ».",
            "Le nombre deux n'apparaît plus comme un nom : il est dans la forme de la phrase. Les quantificateurs numériques sont étudiés dans le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Une règle de méthode", t: "Le principe protège du psychologisme : on n'explique pas un mot par l'image qu'il évoque." },
            { titre: "Une thèse sur la signification", t: "La phrase est l'unité première du sens ; un mot a un sens par sa contribution aux phrases. Dummett y voit le premier geste du tournant linguistique (section « Le tournant linguistique », plus bas)." },
            { titre: "Une tension", t: "Frege dit aussi que le sens d'une phrase se compose du sens de ses parties (la compositionnalité). Les mots tirent-ils leur sens des phrases, ou les phrases des mots ? On répond d'ordinaire que les deux principes ne portent pas sur la même chose : la compositionnalité explique qu'on comprenne des phrases nouvelles ; le principe du contexte dit en quoi consiste le sens d'un mot, sa contribution aux phrases." },
          ],
        },
        { b: "h", t: "Concept et objet" },
        {
          b: "def",
          titre: "concept, objet, insaturation",
          t: [
            "Pour Frege, une phrase simple se divise en une partie **saturée**, le nom (« Socrate »), qui désigne un **objet**, et une partie **insaturée** (*ungesättigt*), le prédicat « … est mortel », qui désigne un **concept**.",
            "Un concept est une **fonction** qui, à chaque objet, associe une valeur de vérité, le Vrai ou le Faux (« Fonction et concept », 1891). Il a une place vide ; en la remplissant par un nom, on obtient une phrase. C'est ce qui fait l'unité de la phrase : ses deux parties ne sont pas deux choses posées côte à côte, l'une appelle l'autre.",
          ],
        },
        {
          b: "piege",
          titre: "« le concept cheval n'est pas un concept »",
          t: "Si un concept est toujours insaturé, que désigne l'expression « le concept *cheval* » ? Elle commence par un article défini, comme un nom ; elle désigne donc un objet. D'où la phrase étrange, que Frege accepte en la mettant au compte d'une gêne du langage : le concept *cheval* n'est pas un concept (« Concept et objet », 1892, en réponse à Benno Kerry). La difficulté est profonde : comment dire d'un concept qu'il est un concept sans en faire un objet ? Wittgenstein en tirera l'idée que certaines choses se **montrent** et ne se **disent** pas (chapitre « Le Tractatus de Wittgenstein et l'atomisme logique »).",
        },
        {
          b: "rem",
          titre: "la réponse de Russell : tout est terme",
          t: "Russell répond autrement dans les *Principes des mathématiques* (1903, chapitre IV). Tout ce qui peut être objet de pensée est un **terme**, et un concept peut figurer comme sujet sans changer de nature : l'adjectif « humain » et le nom « humanité » désignent, selon lui, un seul et même concept, employé de deux manières (§ 46). Le prix à payer est l'énigme de l'**unité de la proposition** : « A diffère de B » n'est pas la simple liste « A, différence, B », et Russell avoue (§ 54) ne pas savoir dire clairement ce qui distingue le verbe qui relie ses termes du même verbe pris comme terme. Frege paie par une phrase étrange, Russell par une énigme : la difficulté est réelle des deux côtés.",
        },
        {
          b: "rem",
          titre: "sens et dénotation",
          t: "La distinction du sens et de la dénotation (1892) est la troisième grande contribution de Frege à la philosophie. Elle est développée dans « Sens, référence, vérité et signification » (domaine « Philosophie du langage ») et, pour les énoncés d'identité, dans « Identité, nécessité et référence : de Frege à Kripke » (domaine « Philosophie de l'identité ») ; on n'y revient pas.",
        },
        {
          b: "retenir",
          t: [
            "Trois principes (1884) : séparer le logique du psychologique, chercher le sens des mots dans les phrases, distinguer concept et objet.",
            "Les lois logiques sont des lois de l'être-vrai ; les pensées sont objectives et communes (le troisième règne), au prix d'une « saisie » à expliquer.",
            "Principe du contexte : « Mars a exactement deux lunes » dit qu'un concept s'applique à exactement deux objets.",
            "Le concept est une fonction insaturée vers le Vrai ou le Faux ; « le concept cheval n'est pas un concept ».",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "logicisme",
      titre: "Le logicisme, de Frege à Russell",
      blocs: [
        {
          b: "p",
          t: "Le **logicisme** est la thèse que l'arithmétique (et, pour Russell, toutes les mathématiques pures) se ramène à la logique : ses concepts se définissent en termes logiques, ses théorèmes se démontrent par des lois logiques. Le détail du programme et ses difficultés sont exposés ailleurs : « Logicisme et fondements » (chapitre « Modèles, technologie, sciences de l'ingénieur et objectivité », domaine « Philosophie des sciences ») et « Un enjeu historique : le logicisme » (chapitre « Est-ce encore de la logique ? », logique « Second ordre et ordre supérieur »). On regarde ici ce que l'aventure a appris à la philosophie.",
        },
        { b: "h", t: "Contre Kant et contre Mill" },
        {
          b: "p",
          t: "Kant tenait les vérités arithmétiques pour **synthétiques a priori** : connues sans l'expérience, mais par une intuition pure, non par la seule analyse des concepts. Mill les tenait pour empiriques. Frege soutient qu'elles sont **analytiques**, en un sens nouveau : elles se démontrent à partir de lois logiques générales et de définitions (*Fondements*, § 3 ; voir « Les sources du savoir : perception, raison, a priori et innéité », domaine « Théorie de la connaissance »). Il garde pourtant Kant pour la géométrie, qu'il tient pour synthétique a priori. L'enjeu est philosophique : si l'arithmétique est de la logique, notre savoir le plus sûr ne repose ni sur l'expérience ni sur une intuition, mais sur la raison seule.",
        },
        {
          b: "ex",
          titre: "pas à pas : définir le nombre",
          t: [
            "Comment savoir, sans savoir compter, s'il y a autant de verres que d'assiettes sur une table ? On pose un verre devant chaque assiette : s'il ne reste ni verre ni assiette seuls, il y en a autant. Cette **correspondance terme à terme** ne suppose aucun nombre. Deux concepts qu'elle relie sont dits **équinumériques**.",
            "Première étape, le **principe de Hume** (Frege le cite d'après Hume) : le nombre des F est le même que le nombre des G si et seulement si F et G sont équinumériques. Mais ce principe ne dit pas ce qu'**est** un nombre : il ne permet pas de décider si Jules César est un nombre (*Fondements*, § 66).",
            "Seconde étape, une **définition explicite** (§ 68) : le nombre des F est l'extension du concept « équinumérique au concept F », c'est-à-dire, en termes modernes, la classe de toutes les classes qui ont autant d'éléments que les F. Zéro est le nombre qui appartient au concept « non identique à soi-même », sous lequel rien ne tombe (§ 74).",
            "Russell retrouve indépendamment cette définition : le nombre 2 est la classe de toutes les paires. C'est l'exemple même d'une analyse qui **remplace** une notion mystérieuse par une construction logique.",
          ],
        },
        { b: "h", t: "La loi V et le paradoxe" },
        {
          b: "p",
          t: "La définition explicite suppose que tout concept a une extension, et que les extensions sont des objets : c'est ce que garantit, dans les *Lois fondamentales* (1893), la **loi fondamentale V** (deux concepts ont la même extension si et seulement s'ils s'appliquent aux mêmes objets). En juin 1902, Russell écrit à Frege que cette loi conduit à une contradiction : la classe de toutes les classes qui ne s'appartiennent pas à elles-mêmes s'appartient si et seulement si elle ne s'appartient pas. La loi V et la preuve pas à pas de sa contradiction sont dans « Est-ce encore de la logique ? » (logique « Second ordre et ordre supérieur », section « Un enjeu historique : le logicisme ») ; l'histoire de la lettre et de la réponse de Frege, dans « Les paradoxes des ensembles » (logique « Paradoxes et vérité ») ; le paradoxe de Russell sous sa forme logique et la théorie des types, dans « Types et ordre supérieur » (logique « Second ordre et ordre supérieur ») ; la même structure, sous le nom de barbier, dans « La déduction naturelle du premier ordre » (logique « Logique des prédicats »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une évidence peut être contradictoire", t: "La loi V semblait aussi évidente que « tout concept a une extension ». Le paradoxe enseigne la méfiance envers les principes évidents qu'on n'a pas mis en forme : c'est la mise en forme logique qui a révélé la contradiction." },
            { titre: "Distinguer les niveaux", t: "Russell répond par la théorie des types (1908) : les objets, les classes d'objets, les classes de classes appartiennent à des niveaux distincts, et « x appartient à x » n'est plus une phrase bien formée. La distinction des catégories devient une affaire logique." },
            { titre: "Le logicisme survit en partie", t: "Les *Principia Mathematica* (1910-1913) dérivent une grande part des mathématiques, au prix d'axiomes (l'infini, la réductibilité) dont le caractère logique est douteux ; Gödel (1931) montre qu'aucun système de ce genre ne démontre toutes les vérités arithmétiques. Le néologicisme de Crispin Wright et Bob Hale repart, depuis 1983, du principe de Hume." },
            { titre: "La logique devient la méthode", t: "Même si le logicisme échoue, il laisse un modèle : analyser une notion, c'est la définir par une construction logique. Russell en fera la méthode de toute la philosophie (section « Russell », plus bas)." },
          ],
        },
        {
          b: "piege",
          titre: "Frege n'a pas tout perdu en 1902",
          t: "Le paradoxe frappe la loi V, non l'arithmétique ni toute la construction de Frege : du principe de Hume, ajouté à la logique du second ordre, on dérive les axiomes de l'arithmétique sans contradiction connue (le « théorème de Frege », voir « Est-ce encore de la logique ? »). La réparation de la loi V que Frege proposa dans l'appendice de 1903 s'est révélée elle aussi défaillante, et Frege renonça à la fin de sa vie au logicisme. Mais son langage, ses distinctions et son exigence de preuve sans lacune sont restés.",
        },
        {
          b: "rem",
          titre: "Russell contre Poincaré",
          t: "Le logicisme a eu son grand adversaire français. Henri Poincaré tient le raisonnement par récurrence pour le type même du jugement synthétique a priori, irréductible à la logique (*La Science et l'hypothèse*, 1902) ; Russell y voit une conséquence de la définition même du nombre fini. Les deux hommes s'étaient déjà opposés sur la géométrie : le jeune Russell (*Essai sur les fondements de la géométrie*, 1897) tenait encore une partie de ses axiomes pour a priori, à la manière de Kant, point de vue qu'il abandonne ensuite ; pour Poincaré, les axiomes de la géométrie sont des conventions commodes, des définitions déguisées, et aucune expérience ne décide si notre espace est euclidien. Ces deux polémiques sont racontées dans « Modèles, technologie, sciences de l'ingénieur et objectivité » (domaine « Philosophie des sciences », section « Russell et Poincaré : géométrie, postulats, définitions ») ; la convention géométrique, dans « Espace et temps de Hegel à Deleuze » (domaine « Philosophie de la nature », section « Géométries, courbure et convention : de Riemann à Poincaré »).",
        },
        {
          b: "retenir",
          t: [
            "Logicisme : l'arithmétique est de la logique (analytique), contre Kant (synthétique a priori) et Mill (empirique).",
            "Nombre : correspondance terme à terme, principe de Hume, puis définition par les extensions ; zéro est le nombre du concept « non identique à soi-même ».",
            "La loi V est contradictoire (lettre de Russell, 1902) ; Russell répond par les types.",
            "Leçons : se méfier des évidences non formalisées ; distinguer les niveaux ; faire de la construction logique une méthode.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "moore-idealisme",
      titre: "Moore : la révolte contre l'idéalisme",
      blocs: [
        {
          b: "p",
          t: "Imagine qu'on te dise : cette table n'existe que tant que quelqu'un la perçoit ; sors de la pièce, et elle cesse d'exister. L'idéalisme ne dit pas exactement cela, mais il soutient que la réalité est, d'une manière ou d'une autre, de nature mentale, ou n'est réelle que comme partie d'un tout spirituel. Moore a voulu montrer que l'argument central des idéalistes repose sur une confusion. On notera que ni lui ni Russell ne rejettent pour autant la métaphysique : ils veulent savoir ce qu'il y a vraiment (voir la remarque de Simon Blackburn dans « Qu'est-ce que la philosophie analytique ? Définitions, frontières, histoire », section « Définir par la doctrine : le tournant linguistique et les autres thèses »).",
        },
        {
          b: "histoire",
          titre: "1898-1903 : la rupture",
          t: "Formé par les idéalistes de Cambridge, Moore rompt avec eux dans « La nature du jugement » (*Mind*, 1899) : une proposition est faite de concepts, et les concepts ne sont pas des états d'esprit ; ce qu'on juge est indépendant de l'acte de juger. Russell, d'un an et demi son aîné, le suit ; il dira avoir vécu cette rupture comme une libération, le monde redevenant peuplé de choses distinctes et réelles. « La réfutation de l'idéalisme » (*Mind*, 1903) en est le manifeste.",
        },
        {
          b: "def",
          titre: "esse est percipi",
          t: "La formule de Berkeley, *esse est percipi*, « être, c'est être perçu », résume selon Moore une prémisse dont dépendent les arguments idéalistes : pour une chose sensible, exister serait être objet d'une expérience. Moore ne prétend pas prouver que la réalité n'est pas spirituelle ; il veut montrer que cette prémisse n'est pas établie, et qu'on la croit évidente par une confusion.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans toute sensation, il y a deux éléments : la **conscience**, commune à toutes les sensations, et l'**objet**, qui change de l'une à l'autre (le bleu dans la sensation de bleu, le vert dans celle de vert). (P1)",
            "Ces deux éléments sont distincts : la sensation de bleu et la sensation de vert ont la conscience en commun et diffèrent par l'objet. (P2)",
            "Si l'objet est distinct de l'acte de conscience, son existence n'est pas, par définition, l'existence d'un état de conscience ; rien, dans la notion même, n'empêche qu'il existe sans être perçu. (P3)",
            "Donc l'idéaliste, qui identifie « être bleu » et « être perçu comme bleu », confond l'objet de l'expérience avec l'expérience elle-même. (C)",
          ],
        },
        {
          b: "p",
          t: "Moore ajoute une remarque devenue célèbre : quand on cherche à observer la conscience elle-même, on ne trouve que l'objet ; la conscience est comme **diaphane**, on regarde au travers. C'est l'origine lointaine de la thèse de la **transparence** de l'expérience, discutée aujourd'hui en philosophie de l'esprit.",
        },
        {
          b: "piege",
          titre: "ce que l'argument ne fait pas",
          t: "Un idéaliste peut accorder la distinction de l'acte et de l'objet et soutenir pourtant que l'objet n'existe que **comme** objet d'un acte, comme une ombre n'existe que si quelque chose arrête la lumière. La distinction montre que l'identité de l'objet et de l'expérience n'est pas une vérité de définition ; elle ne montre pas que l'objet existe seul. Moore lui-même jugera plus tard l'article très confus. Sa portée historique dépasse sa force logique : il donne à une génération le droit d'être réaliste.",
        },
        { b: "h", t: "Relations internes et externes" },
        {
          b: "p",
          t: "Le second front est celui des **relations**. Pour Bradley, toute relation est **interne** : elle tient à la nature de ses termes et les modifie, si bien que rien n'est ce qu'il est indépendamment de tout le reste, et que seule la totalité est pleinement réelle. Moore et Russell défendent des relations **externes** : un terme peut entrer dans une relation sans en être changé. Le principe des relations externes est défini dans « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies » (domaine « Théorie de la connaissance ») ; la régression de Bradley, dans « Substance, accident, matière et forme » (domaine « Métaphysique ») ; holisme et atomisme des relations, dans « Composition, coïncidence, et Rāzī » (logique « Méréologie »). On ajoute ici le diagnostic logique de Moore.",
        },
        {
          b: "ex",
          titre: "le diagnostic de Moore (« Relations externes et internes », 1919-1920), pas à pas",
          t: [
            "Soit une tasse, a, qui a une propriété P : être sur la table. L'idéaliste raisonne : si a a P, alors tout ce qui n'a pas P est autre que a ; donc avoir P est **essentiel** à a, et la relation à la table est interne.",
            "Moore distingue deux phrases. La première est une vérité logique : **nécessairement**, si a a P, alors tout ce qui n'a pas P est autre que a. C'est la loi de Leibniz : des choses qui diffèrent par une propriété sont deux.",
            "La seconde est une thèse forte : si a a P, alors tout ce qui n'a pas P est **nécessairement** autre que a ; autrement dit, a ne pourrait pas exister sans P.",
            "L'idéaliste passe de la première à la seconde en déplaçant le mot « nécessairement ». Le passage n'est pas valide : de ce que la tasse est sur la table, il ne suit pas qu'elle n'aurait pas pu être ailleurs. C'est un cas de la distinction médiévale entre nécessité de la conséquence et nécessité du conséquent, expliquée dans le chapitre « Nécessaire, possible, contingent » de la logique « Logique modale » (section « De dicto et de re »).",
          ],
        },
        {
          b: "formule",
          f: "□(Pa → ∀y(¬Py → y ≠ a))",
          l: "modale-po",
          legende: "La lecture vraie : « nécessairement, si a a P, tout ce qui n'a pas P est différent de a ». Le $□$ (« il est nécessaire que ») porte sur tout le conditionnel ; c'est une conséquence de la loi de Leibniz.",
        },
        {
          b: "formule",
          f: "Pa → □∀y(¬Py → y ≠ a)",
          l: "modale-po",
          legende: "La lecture forte, que l'idéaliste confond avec la première : « si a a P, alors nécessairement tout ce qui n'a pas P est différent de a », c'est-à-dire que P est essentiel à a. Le $□$ ne porte plus que sur le conséquent, et la formule n'est pas une vérité logique.",
        },
        {
          b: "retenir",
          t: [
            "Moore (1903) : dans toute sensation, l'acte de conscience et l'objet sont distincts ; l'idéaliste les confond.",
            "L'argument ne prouve pas le réalisme ; il retire à l'idéalisme une prémisse qu'on croyait évidente.",
            "Relations internes (Bradley) contre relations externes (Moore, Russell).",
            "Diagnostic de Moore : « nécessairement, si a a P, ce qui n'a pas P est autre que a » est vrai, mais n'entraîne pas que P soit essentiel à a.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "moore-sens-commun",
      titre: "Moore : le sens commun et l'analyse",
      blocs: [
        {
          b: "p",
          t: "Un philosophe te démontre que le temps n'existe pas. Tu peux examiner chacune de ses prémisses. Tu peux aussi raisonner ainsi : je suis plus certain d'avoir pris mon petit-déjeuner avant de sortir que de n'importe laquelle de ses prémisses ; donc l'une d'elles est fausse, même si je ne sais pas encore laquelle. C'est la manière de Moore.",
        },
        {
          b: "p",
          t: "Les deux textes de Moore sur le sens commun, « Une défense du sens commun » (1925) et « Preuve d'un monde extérieur » (1939, la preuve par les deux mains), sont exposés avec leurs objections dans le chapitre « Scepticisme, doute et relativisme » (domaine « Théorie de la connaissance », section « Réponses pragmatiques : Moore, Wittgenstein »). On s'attache ici à ce qu'ils ont légué comme **méthode**.",
        },
        {
          b: "def",
          titre: "le retournement de Moore",
          t: [
            "Face à un argument valide dont la conclusion contredit une certitude du sens commun, Moore ne conteste pas la logique : il **retourne** l'argument. Du même conditionnel « si P, alors Q », l'adversaire tire Q en posant P ; Moore, plus certain de non-Q que de P, en tire non-P. Le *modus ponens* de l'un est le *modus tollens* de l'autre. Dans la preuve d'un monde extérieur, le retournement va dans l'autre sens : le sceptique raisonne par *modus tollens*, Moore répond par *modus ponens*.",
            "William Rowe a baptisé ce geste le **tournant G. E. Moore** (*G. E. Moore shift*, 1979). On en tire souvent une règle de charge de la preuve : le sens commun a pour lui une présomption, et c'est à qui le conteste de la renverser.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          l: "prop",
          legende: "Le retournement : l'adversaire et Moore acceptent le même conditionnel $p → q$. L'adversaire pose $p$ et conclut $q$ ; Moore pose $¬q$ et conclut $¬p$. Les deux arguments sont valides : on choisit en pesant ce qui est le plus certain, $p$ ou $¬q$.",
        },
        {
          b: "ex",
          titre: "pas à pas : le retournement et le problème du mal",
          t: [
            "William Rowe (1979) présente un argument contre l'existence de Dieu : s'il existe un Dieu parfaitement bon et tout-puissant, il n'y a pas de mal gratuit ; or il y a des maux qui semblent gratuits (le faon qui brûle seul dans un incendie de forêt, raconté dans « Finalité, ordre du monde et théodicée », domaine « Philosophie de la nature », section « Le problème du mal ») ; donc probablement Dieu n'existe pas.",
            "Le théiste peut retourner l'argument : Dieu existe, et il en a, dit-il, de meilleures raisons que de croire que ce mal est réellement gratuit ; s'il existe, il n'y a pas de mal gratuit ; donc ce mal n'est pas gratuit, même si on en ignore la raison.",
            "Rowe reconnaissait que ce retournement est rationnellement possible : tout dépend de la force relative des raisons de part et d'autre. La méthode de Moore ne tranche pas un débat ; elle montre où il se joue.",
          ],
        },
        {
          b: "piege",
          titre: "le sens commun n'est pas l'opinion courante",
          t: "Moore ne défend pas tout ce que croit la foule à une époque (que le Soleil tourne autour de la Terre, par exemple). Il défend un petit nombre de vérités très générales que chacun présuppose en agissant et en parlant : qu'il existe des corps, d'autres personnes, un passé. Et il distingue la **certitude** de ces vérités de leur **analyse** : je sais avec certitude que ceci est une main ; je ne sais pas analyser correctement cette proposition (quel est le rapport entre la main et ce que je vois ?).",
        },
        { b: "h", t: "L'analyse selon Moore" },
        {
          b: "def",
          titre: "analysandum et analysans",
          t: "Pour Moore, analyser un concept, c'est le décomposer en concepts plus simples qui, pris ensemble, lui sont équivalents. Ce qu'on analyse est l'**analysandum** ; ce par quoi on l'analyse, l'**analysans**. Une analyse correcte, dit-il en substance, donne un analysans qui s'applique nécessairement aux mêmes choses que l'analysandum, que l'on ne peut savoir applicable sans savoir l'autre applicable, et qui pourtant est exprimé autrement, par des concepts plus simples. C'est l'analyse décompositionnelle décrite dans « Qu'est-ce que la philosophie analytique ? Définitions, frontières, histoire » (section « Définir par la méthode : l'analyse »).",
        },
        {
          b: "ex",
          titre: "pas à pas : l'exemple du frère",
          t: [
            "Moore prend volontiers l'exemple du frère. Analysandum : « être un frère ». Analysans : « être un enfant mâle qui a les mêmes parents qu'une autre personne ».",
            "L'analyse est informative : elle découvre la structure d'un concept qu'on maniait sans l'expliciter. Elle est correcte si aucun cas ne sépare les deux : y a-t-il un frère qui ne soit pas un enfant mâle des mêmes parents qu'un autre ? Le **demi-frère**, qui n'a qu'un parent en commun, oblige déjà à préciser (« au moins un parent commun » ?), et l'on voit l'analyse se corriger au contact des cas.",
          ],
        },
        {
          b: "rem",
          titre: "le paradoxe de l'analyse",
          t: "C. H. Langford objecte à Moore (1942) : si l'analyse est correcte, « un frère est un enfant mâle des mêmes parents qu'un autre » dit la même chose que « un frère est un frère », et n'apprend rien ; si elle apprend quelque chose, elle n'est pas synonyme, donc pas correcte. Moore reconnut ne pas avoir de réponse pleinement satisfaisante. Le paradoxe est présenté dans « Définir, nommer, employer les mots » (domaine « Philosophie du langage ») et discuté, avec les réponses, dans « Les méthodes : analyse, explication, intuitions, expériences de pensée ».",
        },
        {
          b: "rem",
          titre: "le bien, et le paradoxe de Moore",
          t: "Moore applique sa méthode au bien (*Principia Ethica*, 1903) : « bon » serait une notion simple, inanalysable, et le définir par une propriété naturelle serait commettre le « sophisme naturaliste » ; l'argument de la question ouverte est exposé dans « Métaéthique, valeurs et faits » (domaine « Morale et métaéthique »). Son nom reste aussi attaché au paradoxe « il pleut, mais je ne le crois pas », absurde à dire quoique possiblement vrai (chapitre « Paradoxes du savoir », logique « Logique épistémique »).",
        },
        {
          b: "retenir",
          t: [
            "Le *modus ponens* de l'un est le *modus tollens* de l'autre : Moore pèse la certitude des prémisses et celle de la négation de la conclusion.",
            "Le « tournant G. E. Moore » (Rowe, 1979) sert jusque dans le débat sur le problème du mal.",
            "Le sens commun de Moore : quelques vérités très générales, certaines, dont l'analyse reste à faire.",
            "Analyse : un analysandum, un analysans équivalent mais plus simple ; le paradoxe de l'analyse (Langford, 1942).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "russell",
      titre: "Russell : relations, descriptions, constructions",
      blocs: [
        {
          b: "p",
          t: "De nos trois fondateurs, Russell est celui qui a le plus écrit, le plus souvent changé d'avis, et le plus explicitement fait de la logique la méthode de toute la philosophie. Il l'annonce dès 1900, dans son livre sur Leibniz : toute philosophie saine devrait, selon lui, commencer par une analyse des propositions. En 1914, un chapitre de *La Méthode scientifique en philosophie* s'intitule « La logique comme essence de la philosophie ».",
        },
        { b: "h", t: "Les relations ne se ramènent pas aux propriétés" },
        {
          b: "p",
          t: "Dans le livre sur Leibniz (1900), Russell soutient que la métaphysique de Leibniz découle de sa logique : si toute proposition attribue un prédicat à un sujet, les relations doivent se réduire à des propriétés des termes, et le monde à des substances sans communication réelle. Les *Principes des mathématiques* (1903) tirent la leçon inverse : les propositions **relationnelles** (« Roméo aime Juliette », « 3 est plus petit que 5 ») sont au moins aussi fondamentales que les propositions sujet-prédicat. Russell écrit (§ 27) qu'il tient cette conviction philosophique de Moore, et qu'elle l'a conduit à traiter les relations comme des éléments premiers de la logique. Un prédicat à une place n'est qu'un cas particulier de relation ; l'inverse n'est pas vrai.",
        },
        {
          b: "ex",
          titre: "pas à pas : « plus grand que » n'est pas fait de deux propriétés",
          t: [
            "Tentons de réduire la relation « x est plus grand que y », $Gxy$, à des propriétés de chaque terme pris à part : x serait plus grand que y quand x a une certaine propriété P (être « grand ») et y une propriété Q (être « petit ») : $∀x∀y(Gxy ↔ (Px ∧ Qy))$.",
            "Cette réduction a une conséquence : si $Gab$ et $Gcd$, alors $Pa$ et $Qd$, donc $Gad$. Si a est plus grand que b et c plus grand que d, alors a serait plus grand que d.",
            "Prenons a = 2, b = 1, c = 4, d = 3 : 2 est plus grand que 1, 4 est plus grand que 3, mais 2 n'est pas plus grand que 3. La conséquence est fausse, donc la réduction aussi. Une relation **asymétrique** comme « plus grand que », $∀x∀y(Gxy → ¬Gyx)$ (si x est plus grand que y, y n'est pas plus grand que x), qui range les choses dans un ordre, ne se laisse pas décomposer ainsi.",
            "L'argument de Russell (*Principes*, chapitre XXVI) est plus général que cette version simplifiée : réduire la relation à des propriétés des termes oblige à comparer ces propriétés entre elles, donc à réintroduire une relation ; la réduire à une propriété du tout formé par a et b ne permet plus de distinguer « a est plus grand que b » de « b est plus grand que a ». L'ordre, et avec lui les mathématiques, exige des relations irréductibles.",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x∀y(Gxy ↔ (Px ∧ Qy))", "Gab", "Gcd"],
          conclusion: "Gad",
          legende: "Si « plus grand que » se réduisait à deux propriétés, la relation passerait d'un couple à l'autre. L'argument est valide ; avec a = 2, b = 1, c = 4, d = 3, sa conclusion est fausse : c'est la première prémisse, la réduction, qui tombe.",
        },
        {
          b: "rem",
          titre: "ce qui en sortira",
          t: "Cette défense des relations est l'une des sources de la métaphysique des relations et du réalisme structural. Les trois réductions que Russell réfute (l'adjectif relatif, les fondements, le tout), la définition ensembliste d'une relation comme ensemble de couples ordonnés et le jugement réservé que Russell portera sur elle sont développés dans « La métaphysique analytique : renaissance, méthodes et critiques » (section « Les relations : catégorie mineure ou catégorie ultime ? »). La défense des relations relance aussi la question de l'unité de la proposition, que reprend le chapitre « Qui sont les vérifacteurs ? » (logique « Vérifacteurs : ce qui rend vrai »). Les propriétés formelles des relations (symétrie, transitivité, ordres) sont étudiées dans « Les propriétés des relations » (logique « Logique des prédicats »).",
        },
        { b: "h", t: "La théorie des descriptions, paradigme de la philosophie" },
        {
          b: "p",
          t: "En 1905, dans « De la dénotation », Russell propose d'analyser « le F est G » comme l'affirmation qu'il existe un F, un seul, et qu'il est G. La logique de cette analyse (les trois énigmes, la portée, la comparaison avec la logique libre) est exposée dans « Les descriptions définies » (logique « Logique libre ») et dans « L'identité et le dénombrement » (logique « Logique des prédicats ») ; ses enjeux pour la référence, l'accointance et les objections de Strawson et de Donnellan, dans « Sens, référence, vérité et signification ». On se demande ici pourquoi Frank Ramsey a pu l'appeler « ce paradigme de la philosophie ».",
        },
        {
          b: "ex",
          titre: "« L'auteur de Waverley était écossais », pas à pas",
          t: [
            "La phrase semble parler d'un individu, désigné par « l'auteur de *Waverley* ». Russell la lit comme trois affirmations : quelqu'un a écrit *Waverley* ; personne d'autre ne l'a écrit ; et celui-là était écossais. Avec $W$ pour « a écrit Waverley » et $E$ pour « était écossais » : $∃x(Wx ∧ ∀y(Wy → y = x) ∧ Ex)$.",
            "Lis-la : « il existe un x tel que x a écrit Waverley, et tout y qui a écrit Waverley est x, et x était écossais ». L'expression « l'auteur de *Waverley* » a disparu : elle n'était pas un nom, mais un morceau de structure quantifiée. Russell dit qu'elle est un **symbole incomplet** : elle n'a pas de sens isolément, seulement dans les phrases où elle figure. C'est une **définition contextuelle**, parente du principe du contexte de Frege.",
            "Conséquences : de la phrase, on tire « quelqu'un a écrit Waverley » ; avec « Scott a écrit Waverley », on tire « Scott était écossais », grâce à la clause d'unicité ; et s'il n'y a pas d'auteur, ou s'il y en a deux, la phrase est **fausse**, non dénuée de sens.",
          ],
        },
        {
          b: "formule",
          f: "∃x(Wx ∧ ∀y(Wy → y = x) ∧ Ex)",
          legende: "« L'auteur de *Waverley* était écossais » selon Russell : existence, unicité, prédication. Aucun terme de la formule ne désigne l'auteur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La grammaire trompe", t: "La forme grammaticale (un sujet, un prédicat) n'est pas la forme logique (une quantification). Wittgenstein en fait le mérite de Russell : avoir montré que la forme logique apparente d'une proposition n'est pas forcément sa forme réelle (*Tractatus*, 4.0031)." },
            { titre: "Moins d'entités", t: "Meinong accordait un être aux objets inexistants (la montagne d'or, le carré rond) pour qu'on puisse en parler. L'analyse de Russell permet d'en parler sans eux : la phrase ne contient plus aucun nom qui exige un porteur. Russell invoque contre Meinong un « sens robuste de la réalité » (voir « L'existence est-elle un prédicat ? », logique « Logique libre »)." },
            { titre: "Une énigme dissoute", t: "Le problème (comment parler de ce qui n'existe pas ?) n'est pas résolu par une nouvelle thèse sur l'être : il disparaît quand on récrit la phrase. C'est le modèle de la philosophie comme **dissolution** des faux problèmes par l'analyse." },
            { titre: "Une méthode générale", t: "Remplacer une expression qui paraît désigner une entité douteuse par une paraphrase qui n'en désigne aucune : Russell appliquera ce procédé aux classes, aux nombres, à la matière (ci-dessous)." },
          ],
        },
        {
          b: "rem",
          titre: "« l'auteur de Waverley existe »",
          t: [
            "La même analyse règle les jugements d'existence. « L'auteur de *Waverley* existe » devient $∃x(Wx ∧ ∀y(Wy → y = x))$ : il y a un auteur, et un seul. L'existence n'est plus dite d'un individu, mais d'une fonction propositionnelle, « x a écrit Waverley », dont on affirme qu'elle est vraie pour au moins une valeur. C'est le sens qu'a « il existe » dans « il existe un nombre premier pair », et Russell l'étend aux emplois courants : exister, en ce sens, n'est pas être dans l'espace et le temps.",
            "« Romulus a existé » n'attribue donc pas une propriété à Romulus : un nom dont le porteur pourrait ne pas exister est, pour Russell, une description déguisée (« l'homme qu'on appelait Romulus »), et seuls des démonstratifs comme « ceci » seraient des noms au sens logique. Moore (« Is Existence a Predicate ? », 1936) défend une position plus nuancée : « des tigres apprivoisés existent » n'a pas la forme de « des tigres apprivoisés grognent ». Ces thèses sont développées dans « L'existence est-elle un prédicat ? » (logique « Logique libre ») et, pour les conférences de 1918, dans « Le Tractatus de Wittgenstein et l'atomisme logique » (section « L'atomisme logique de Russell (1918) »).",
          ],
        },
        {
          b: "piege",
          titre: "un paradigme n'est pas une vérité établie",
          t: "Strawson (1950) conteste que l'analyse rende l'usage ordinaire des descriptions, Donnellan (1966) distingue un usage référentiel, et la logique libre propose d'autres traitements. Être un paradigme, c'est être un **modèle de méthode** que tout le monde discute, non une théorie que tout le monde accepte.",
        },
        { b: "h", t: "Constructions logiques" },
        {
          b: "def",
          titre: "la maxime de Russell",
          t: "En 1914 (« La relation des données sensibles à la physique »), Russell énonce ce qu'il appelle la maxime suprême de la philosophie scientifique : chaque fois que c'est possible, substituer des **constructions logiques** à des **entités inférées**. Au lieu de supposer une entité qu'on ne connaît pas directement (la matière derrière les apparences, le nombre derrière les classes), on la **définit** comme une construction à partir de ce qu'on connaît (les données des sens, les classes).",
        },
        {
          b: "ex",
          titre: "pas à pas : une table construite",
          t: [
            "Ce que je connais directement de la table, ce sont des apparences : une tache brune vue d'ici, une autre vue de là, une dureté sous la main. La physique parle d'une table permanente, cause de ces apparences, que je n'observe jamais en elle-même.",
            "Russell propose de **définir** la table comme la classe, organisée, de ses apparences réelles et possibles. « La table est dans la pièce » se paraphrase alors en énoncés sur des apparences, et l'on n'a plus à inférer une chose cachée : on a seulement réorganisé ce qu'on connaissait.",
            "C'est le rasoir d'Ockham devenu méthode logique : non seulement ne pas multiplier les entités, mais montrer comment s'en passer en les **construisant**.",
          ],
        },
        {
          b: "rem",
          titre: "après 1914",
          t: "Le programme culmine dans *La construction logique du monde* de Carnap (1928), qui veut reconstruire les concepts de la science à partir de l'expérience (chapitre « Le Cercle de Vienne et l'empirisme logique »). Russell, lui, l'infléchit : dans *L'Analyse de la matière* (1927), il soutient que nous connaissons le monde physique comme la cause de nos perceptions, et seulement par sa **structure** ; cette connaissance n'est démontrée ni par l'absurde ni par déduction, mais elle a les garanties ordinaires d'une théorie scientifique (relier les faits connus, n'avoir aucune conséquence démontrée fausse, permettre des prédictions vérifiées). Le mathématicien Max Newman objecte dès 1928 qu'une connaissance de la seule structure est presque vide. Le débat nourrit le réalisme structural (« La métaphysique analytique : renaissance, méthodes et critiques », section « Métaphysique naturalisée et réalisme structural »).",
        },
        {
          b: "rem",
          titre: "la cause, un vestige ?",
          t: "Russell applique la même vigilance à la causalité (« Sur la notion de cause », 1912-1913) : la physique avancée ne parle pas de causes, mais de lois fonctionnelles entre grandeurs, et la « loi de causalité » des philosophes serait un vestige d'un autre âge. L'analyse humienne de la cause et le débat contemporain (Mackie, Lewis) sont dans « Causalité naturelle et divine, occasionnalisme » (domaine « Philosophie de la nature », sections « Hume : l'analyse de l'idée de cause » et « Le débat contemporain »).",
        },
        {
          b: "retenir",
          t: [
            "Russell : toute philosophie saine commence par l'analyse des propositions (1900) ; la logique est l'essence de la philosophie (1914).",
            "Les relations, surtout asymétriques, ne se ramènent pas à des propriétés des termes.",
            "« L'auteur de Waverley était écossais » se lit $∃x(Wx ∧ ∀y(Wy → y = x) ∧ Ex)$ : un paradigme (Ramsey), parce que la grammaire trompe et que l'énigme se dissout.",
            "Maxime : substituer des constructions logiques aux entités inférées ; en 1927, la connaissance du monde physique devient connaissance de sa structure.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "tournant",
      titre: "Le tournant linguistique",
      blocs: [
        {
          b: "p",
          t: "Le **tournant linguistique** est défini dans le chapitre « Le langage et le signe » (domaine « Philosophie du langage ») : l'analyse philosophique de la pensée passe par l'analyse du langage. La question est ici historique : les fondateurs l'ont-ils pris ? La réponse est plus nuancée qu'on ne le dit souvent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Frege : oui, selon Dummett", t: "Pour savoir ce qu'est un nombre, Frege cherche le sens des phrases où figure un nom de nombre (le principe du contexte, § 62) : Dummett y voit le premier tournant linguistique. Mais Frege se méfie de la langue, qu'il veut corriger par une écriture logique, et pour lui ce sont les **pensées**, non les phrases, qui sont vraies ou fausses." },
            { titre: "Moore : non", t: "Moore analyse des **concepts** et des **propositions**, qu'il tient pour indépendants des mots. Il s'attache à ce que nous voulons dire, mais ne fait pas de la philosophie une étude du langage." },
            { titre: "Russell : à moitié", t: "Russell montre que la grammaire trompe et fait de la paraphrase une méthode. Mais, au début, ses propositions sont des complexes d'objets et de propriétés, non des phrases (voir ci-dessous le Mont-Blanc)." },
            { titre: "Wittgenstein : oui", t: "Le *Tractatus* (1921) écrit que toute philosophie est « critique du langage » (4.0031) : avec lui, le tournant devient explicite. Pour Peter Hacker, c'est là, plutôt que chez Frege, qu'il faut le dater (chapitre « Le Tractatus de Wittgenstein et l'atomisme logique »)." },
          ],
        },
        { b: "h", t: "Pensées frégéennes et propositions russelliennes" },
        {
          b: "def",
          titre: "proposition russellienne, pensée frégéenne",
          t: "On appelle aujourd'hui **proposition russellienne** une proposition (ce que dit une phrase) dont les constituants sont les objets et les propriétés eux-mêmes : la proposition que le Mont-Blanc a plus de 4 000 mètres contient le Mont-Blanc. Une **pensée frégéenne** contient, elle, des **sens**, c'est-à-dire des manières de présenter les objets : non pas le Mont-Blanc, mais une manière de le donner (« le plus haut sommet des Alpes »).",
        },
        {
          b: "ex",
          titre: "pas à pas : la querelle du Mont-Blanc (1904)",
          t: [
            "Frege écrit à Russell que le Mont-Blanc, avec ses étendues de neige et de glace, n'est pas une partie de la pensée que le Mont-Blanc a plus de 4 000 mètres : la pensée contient le sens du nom, non la montagne. C'est sa théorie générale : deux phrases sur le même sommet, l'une avec « le Mont-Blanc », l'autre avec « le plus haut sommet des Alpes », peuvent apporter des connaissances différentes, ce qu'on n'expliquerait pas si elles contenaient seulement la montagne.",
            "Russell lui répond qu'en dépit de tous ses champs de neige, le Mont-Blanc lui-même fait partie de ce qui est affirmé. Pour lui, juger, c'est se rapporter aux choses mêmes, non à des manières de les présenter.",
            "La querelle est toujours vivante : les théories de la référence directe (Kripke, Kaplan, Salmon) sont russelliennes, les néo-frégéens (Evans, Peacocke) frégéens. Voir « Sens, référence, vérité et signification » et « Identité, nécessité et référence : de Frege à Kripke ».",
          ],
        },
        { b: "h", t: "Pourquoi passer par le langage, et jusqu'où ?" },
        {
          b: "p",
          t: "L'argument de Dummett pour le tournant (le langage est le véhicule public de la pensée, alors que la pensée elle-même ne s'observe pas) et l'objection des animaux et des jeunes enfants, qui semblent penser sans langue, sont présentés dans « Le langage et le signe ». Deux contestations sont venues de l'intérieur de la tradition.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Evans : la pensée d'abord", t: "Gareth Evans (*The Varieties of Reference*, 1982) explique la référence des mots par la manière dont la pensée se rapporte aux objets (la perception, la mémoire, le témoignage), renversant l'ordre de Dummett. Les conséquences de ce renversement pour la définition de la tradition sont discutées dans « Analytique et continentale : un clivage et ses passages », section « Dummett : une source commune, Frege et Husserl »." },
            { titre: "Williamson : le monde, non les mots", t: "Timothy Williamson (*The Philosophy of Philosophy*, 2007) soutient que la plupart des questions philosophiques ne portent ni sur les mots ni sur les concepts, mais sur le monde : se demander si Mars a toujours été soit sèche, soit non sèche, c'est parler de Mars, non du mot « sec ». Le tournant, utile comme méthode, serait faux comme doctrine." },
          ],
        },
        {
          b: "piege",
          titre: "langue idéale ou langage ordinaire",
          t: "Le tournant n'impose pas une seule manière de faire. On peut **corriger** la langue par une langue idéale (Frege, Russell, le *Tractatus*, Carnap) ou **décrire** minutieusement l'usage ordinaire (le second Wittgenstein, Ryle, Austin). Les deux camps se sont durement opposés : Russell jugeait la seconde voie triviale, ses partisans tenaient la première pour une mythologie. Voir « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice ».",
        },
        { b: "h", t: "Ce que les fondateurs lèguent" },
        {
          b: "cartes",
          items: [
            { titre: "Frege : l'analyse logique", t: "Traduire une phrase dans une écriture logique pour en voir la forme et les inférences ; séparer le logique du psychologique ; chercher le sens des mots dans les phrases." },
            { titre: "Moore : l'analyse conceptuelle", t: "Décomposer un concept en concepts plus simples ; tenir les vérités du sens commun pour des données qu'une théorie doit respecter." },
            { titre: "Russell : l'analyse réductrice", t: "Remplacer les entités douteuses par des constructions logiques ; dissoudre les faux problèmes par la paraphrase." },
          ],
        },
        {
          b: "p",
          t: "Ces trois héritages se retrouvent, mêlés, dans toute la suite : le premier chez Wittgenstein et Carnap, le deuxième à Oxford et dans l'analyse conceptuelle d'aujourd'hui, le troisième chez Quine et dans le naturalisme. Le chapitre « Qu'est-ce que la philosophie analytique ? Définitions, frontières, histoire » montre pourquoi aucun ne suffit à définir la tradition.",
        },
        {
          b: "retenir",
          t: [
            "Frege : premier geste du tournant selon Dummett, mais les pensées, non les phrases, sont vraies ou fausses ; Moore : pas de tournant ; Russell : la grammaire trompe, mais ses propositions contiennent les choses ; Wittgenstein : la philosophie comme critique du langage (4.0031).",
            "Proposition russellienne (les objets eux-mêmes) contre pensée frégéenne (des sens) : la querelle du Mont-Blanc (1904).",
            "Contestations internes : Evans (la pensée d'abord), Williamson (les questions portent sur le monde).",
            "Trois héritages : analyse logique (Frege), conceptuelle (Moore), réductrice (Russell).",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── paysage
    qcm("f01", 1, ["paysage"], "Contre quelle philosophie Moore et Russell se révoltent-ils vers 1898 ?", [
      o("L'idéalisme britannique inspiré de Hegel (Bradley, McTaggart, Bosanquet).", "C'est la philosophie dominante à Cambridge et à Oxford vers 1890 ; tous deux en viennent.", true),
      o("Le positivisme logique du Cercle de Vienne.", "Le Cercle de Vienne naît plus tard (manifeste de 1929)."),
      o("La philosophie du langage ordinaire d'Oxford.", "Elle date d'après 1945."),
      o("Le pragmatisme de William James.", "Russell critiquera le pragmatisme, mais la révolte de 1898 vise l'idéalisme."),
    ]),
    vf("f02", 1, ["paysage"], "Frege, Moore et Russell ont formé une école, réunie à Cambridge autour d'un même programme.", false, "Frege enseigne à Iéna et ne rencontre jamais Russell, avec qui il correspond ; Moore et Russell divergent vite. Ils partagent des adversaires (l'idéalisme, le psychologisme) et un outil (la logique), non une école."),
    qcm("f03", 2, ["paysage"], "Par qui l'œuvre de Frege est-elle d'abord entrée dans la tradition ?", [
      o("Par Russell, Wittgenstein et Carnap, avant d'être pleinement lue après 1950.", "Russell lui consacre un appendice en 1903, Wittgenstein se dit son débiteur dans le *Tractatus*, Carnap suit ses cours ; Geach, Black et Dummett font le reste.", true),
      o("Par Frege lui-même, célèbre de son vivant.", "Frege est resté peu lu de son vivant."),
      o("Par Husserl, qui l'a traduit en anglais.", "Husserl n'a pas traduit Frege ; les traductions anglaises de Geach et Black datent de 1952."),
      o("Par Bradley, qui en fit le manuel de Cambridge.", "Bradley est l'adversaire idéaliste, non un passeur de Frege."),
    ]),
    // ── nouvelle-logique
    {
      id: "f04",
      niveau: 2,
      notions: ["nouvelle-logique"],
      type: "formaliser",
      phrase: "Quelqu'un a volé à la fois la voiture et le vélo.",
      dictionnaire: { V: "x a volé y", a: "la voiture", b: "le vélo" },
      attendue: "∃x(Vxa ∧ Vxb)",
      explication: "Un seul quantificateur gouverne les deux vols : c'est le même voleur. Avec deux quantificateurs séparés, on dirait seulement que chaque objet a été volé par quelqu'un.",
    },
    {
      id: "f05",
      niveau: 3,
      notions: ["nouvelle-logique"],
      type: "validite",
      premisses: ["∃x Vxa", "∃x Vxb"],
      conclusion: "∃x(Vxa ∧ Vxb)",
      consigne: "« Quelqu'un a volé la voiture ; quelqu'un a volé le vélo ; donc quelqu'un a volé les deux. » L'argument est-il valide ?",
      explication: "Non : il suffit de deux voleurs. Si « quelqu'un » était un nom, comme « Paul », l'inférence passerait ; elle ne passe pas, parce que « quelqu'un » est un quantificateur.",
    },
    qcm("f06", 2, ["nouvelle-logique"], "Que veut dire Frege quand il fait de « quelqu'un » ou de « tout » des concepts de second niveau ?", [
      o("Qu'ils ne désignent pas des objets, mais disent quelque chose d'un concept : qu'il s'applique à au moins un objet, ou à tous.", "« Quelqu'un a volé la voiture » dit du concept « … a volé la voiture » qu'il n'est pas vide.", true),
      o("Qu'ils désignent des personnes moins importantes que celles qu'on nomme.", "Ils ne désignent personne : c'est toute la différence avec un nom."),
      o("Qu'ils ne servent qu'en mathématiques.", "Ils servent dans toute phrase générale, de la vie courante aux sciences."),
      o("Qu'ils sont des noms d'objets abstraits.", "Frege refuse justement d'en faire des noms d'objets."),
    ]),
    qcm("f07", 3, ["nouvelle-logique"], "Que dit la préface de l'*Idéographie* sur l'utilité de la nouvelle écriture pour la philosophie ?", [
      o("Qu'elle peut aider à briser l'empire des mots sur l'esprit, en dévoilant les illusions que le langage fait naître sur les relations entre concepts.", "C'est le programme même de la philosophie analytique : voir à travers la grammaire.", true),
      o("Qu'elle doit remplacer la langue courante dans toutes ses fonctions.", "Frege la compare à un instrument précis pour certains buts, non à une langue de remplacement."),
      o("Qu'elle n'a aucun intérêt pour la philosophie.", "Frege dit l'inverse."),
      o("Qu'elle sert surtout à écrire de la poésie.", "Frege la destine à la preuve et à l'analyse des concepts."),
    ]),
    {
      id: "f08",
      niveau: 4,
      notions: ["nouvelle-logique"],
      type: "validite",
      premisses: ["∀x(Hx → Mx)"],
      conclusion: "∃x(Hx ∧ Mx)",
      consigne: "« Tout homme est mortel, donc il existe un homme mortel. » Dans l'analyse de Frege, l'argument est-il valide ?",
      explication: "Non : « tout homme est mortel » se lit « pour tout x, si x est un homme, x est mortel », ce qui est vrai même s'il n'y a aucun homme. L'énoncé universel n'affirme pas l'existence ; c'est l'une des différences entre la logique de Frege et la syllogistique traditionnelle.",
    },
    // ── antipsychologisme
    vf("f09", 1, ["antipsychologisme"], "Pour Frege, les lois de la logique décrivent la manière dont les hommes pensent effectivement.", false, "C'est la thèse psychologiste qu'il combat. Les lois logiques sont des lois de l'être-vrai : elles disent ce qui suit de quoi, que quelqu'un le pense ou non."),
    qcm("f10", 2, ["antipsychologisme"], "Dans l'argument de Frege, pourquoi le théorème de Pythagore ne peut-il pas être une représentation privée ?", [
      o("Parce que deux personnes peuvent l'affirmer ou se contredire à son sujet, ce qui serait impossible s'il n'était qu'à l'une d'elles.", "Une représentation privée n'appartient qu'à un seul ; une pensée est commune, on peut la partager et la discuter.", true),
      o("Parce que Pythagore est mort depuis longtemps.", "L'argument ne dépend pas de la date du théorème."),
      o("Parce que les théorèmes sont des objets matériels.", "Frege nie qu'ils soient matériels autant que mentaux : ils relèvent d'un troisième règne."),
      o("Parce que personne ne comprend le théorème.", "C'est faux, et l'argument suppose au contraire qu'on le comprend."),
    ]),
    qcm("f11", 3, ["antipsychologisme"], "Que répond Frege à Mill, pour qui « 2 + 1 = 3 » généralise des expériences faites sur des cailloux ?", [
      o("Aucune expérience ne correspond à 0 ou à des nombres immenses, et le nombre dépend du concept sous lequel on compte.", "Les vérités arithmétiques ne décrivent pas des faits physiques : d'où sa moquerie d'une arithmétique « des cailloux et des pains d'épice ».", true),
      o("Mill a raison pour les petits nombres, tort pour les grands.", "Frege rejette la thèse de Mill pour tous les nombres."),
      o("L'arithmétique est une convention arbitraire.", "Ce n'est pas la thèse de Frege : pour lui, elle est vraie et logique."),
      o("Les cailloux sont des objets abstraits.", "Ce n'est pas l'argument."),
    ]),
    qcm("f12", 4, ["antipsychologisme"], "Que contient le « troisième règne » de Frege ?", [
      o("Les pensées, objectives sans être des choses sensibles ni des représentations privées.", "Frege l'introduit dans « La pensée » (1918) pour rendre compte de l'objectivité de ce que disent les phrases.", true),
      o("Les âmes des morts.", "Le troisième règne n'a rien de religieux : c'est celui des pensées."),
      o("Les représentations de chacun.", "Les représentations sont privées : elles forment justement le deuxième règne, celui de l'esprit."),
      o("Les objets physiques.", "Ils forment le premier règne, le monde extérieur."),
    ]),
    qcm("f13", 5, ["antipsychologisme"], "Quelle est l'objection la plus sérieuse au troisième règne de Frege ?", [
      o("Si les pensées ne sont ni dans le monde ni dans l'esprit, on ne voit pas comment l'esprit les « saisit » ; Frege nomme cette saisie sans l'expliquer.", "C'est le prix épistémologique de l'objectivité des pensées, discuté jusqu'en philosophie de l'esprit contemporaine.", true),
      o("Le troisième règne rend la logique psychologique.", "C'est l'inverse : il sert à soustraire la logique à la psychologie."),
      o("Il oblige à nier que deux personnes puissent penser la même chose.", "Il est fait pour l'affirmer."),
      o("Il est incompatible avec l'arithmétique.", "Frege l'introduit au contraire pour rendre compte de vérités comme celles de l'arithmétique."),
    ]),
    // ── contexte
    qcm("f14", 2, ["contexte"], "Que dit le principe du contexte ?", [
      o("Que les mots n'ont de signification que dans le contexte d'une proposition.", "C'est le second principe des *Fondements* (1884), repris au § 62.", true),
      o("Que le sens d'une phrase dépend de qui la prononce.", "C'est l'idée des indexicaux, non le principe de Frege."),
      o("Qu'il faut toujours citer le contexte historique d'un texte.", "Le principe porte sur la signification des mots, non sur l'histoire."),
      o("Qu'un mot a toujours le même sens, quel que soit l'endroit où il figure.", "Le principe ne dit pas cela ; il dit qu'il faut chercher le sens du mot dans sa contribution aux phrases."),
    ]),
    {
      id: "f15",
      niveau: 3,
      notions: ["contexte"],
      type: "formaliser",
      phrase: "Mars a exactement deux lunes.",
      dictionnaire: { L: "x est une lune de Mars" },
      attendue: "∃x∃y(Lx ∧ Ly ∧ x ≠ y ∧ ∀z(Lz → (z = x ∨ z = y)))",
      explication: "Il en existe deux, distinctes, et il n'y en a pas d'autre. Le nombre deux n'apparaît pas comme un nom : il est dans la forme de la phrase, comme le veut le principe du contexte.",
    },
    qcm("f16", 4, ["contexte"], "Comment concilie-t-on d'ordinaire le principe du contexte et la compositionnalité, que Frege soutient aussi ?", [
      o("Les deux ne portent pas sur la même chose : la compositionnalité explique qu'on comprenne des phrases nouvelles, le principe du contexte dit que le sens d'un mot est sa contribution aux phrases.", "On peut tenir les deux sans cercle : l'un dit comment le sens se calcule, l'autre en quoi consiste le sens d'un mot.", true),
      o("On ne les concilie pas : Frege a abandonné le principe du contexte en 1892.", "La question de savoir si Frege l'a maintenu après 1892 est discutée ; mais on concilie d'ordinaire les deux principes plutôt que de supposer un abandon."),
      o("La compositionnalité ne concerne que les formules mathématiques.", "Elle concerne toute phrase, et c'est ce qui permet de comprendre des phrases jamais entendues."),
      o("Le principe du contexte ne concerne que les noms propres.", "Il concerne tous les mots, à commencer par les noms de nombre."),
    ]),
    vf("f17", 3, ["contexte", "tournant"], "Dummett voit dans le principe du contexte des *Fondements* le premier geste du tournant linguistique.", true, "Pour savoir ce qu'est un nombre, Frege cherche le sens des phrases où figure un nom de nombre : Dummett y voit le premier passage de la pensée au langage, ce que d'autres historiens contestent."),
    // ── concept-objet
    qcm("f18", 2, ["concept-objet"], "Dans « Socrate est mortel », qu'est-ce qui est insaturé selon Frege ?", [
      o("« … est mortel », qui désigne un concept et comporte une place vide.", "Le prédicat attend un nom pour donner une phrase complète : c'est l'insaturation.", true),
      o("« Socrate », qui désigne un objet.", "Le nom est la partie saturée."),
      o("La phrase entière.", "La phrase complète est saturée : elle a une valeur de vérité."),
      o("Rien : la distinction ne s'applique qu'aux mathématiques.", "Frege l'applique à toute phrase, mathématique ou non."),
    ]),
    qcm("f19", 3, ["concept-objet"], "Pourquoi Frege accepte-t-il de dire que « le concept cheval n'est pas un concept » ?", [
      o("Parce que l'expression « le concept cheval », avec son article défini, fonctionne comme un nom et désigne donc un objet, non un concept insaturé.", "Frege y voit une gêne du langage, inévitable ; Wittgenstein en tirera l'idée que certaines choses se montrent sans se dire.", true),
      o("Parce que les chevaux n'existent pas.", "Le problème n'a rien à voir avec l'existence des chevaux."),
      o("Parce qu'il se contredit par inadvertance.", "Frege voit très bien la difficulté et l'assume."),
      o("Parce qu'un concept est une image mentale.", "Frege refuse justement que le concept soit une image mentale."),
    ]),
    vf("f20", 3, ["concept-objet"], "Pour Frege, un concept est une fonction qui associe à chaque objet une valeur de vérité, le Vrai ou le Faux.", true, "C'est la thèse de « Fonction et concept » (1891) : « … est mortel » donne le Vrai pour Socrate, le Faux pour le nombre 3."),
    // ── logicisme
    qcm("f21", 1, ["logicisme"], "Que soutient le logicisme ?", [
      o("Que l'arithmétique se ramène à la logique : ses concepts se définissent et ses théorèmes se démontrent logiquement.", "C'est la thèse de Frege, puis de Russell et Whitehead.", true),
      o("Que la logique se ramène à la psychologie.", "C'est le psychologisme, que Frege combat."),
      o("Que les mathématiques sont des conventions arbitraires.", "C'est plutôt un conventionnalisme ; le logicisme les tient pour des vérités logiques."),
      o("Que la logique est inutile en mathématiques.", "C'est l'inverse."),
    ]),
    qcm("f22", 2, ["logicisme"], "Comment savoir qu'il y a autant de verres que d'assiettes sans savoir compter ?", [
      o("Par une correspondance terme à terme : un verre devant chaque assiette, sans qu'il reste ni verre ni assiette.", "C'est l'équinumérosité, sur laquelle Frege fonde le nombre sans présupposer le nombre.", true),
      o("En pesant les verres et les assiettes.", "Le poids ne dit rien du nombre."),
      o("C'est impossible sans compter.", "La correspondance terme à terme le permet."),
      o("En comparant leurs couleurs.", "Sans rapport avec le nombre."),
    ]),
    qcm("f23", 3, ["logicisme"], "Pour Kant et pour Frege, l'arithmétique est…", [
      o("synthétique a priori pour Kant, analytique pour Frege, en un sens nouveau de « analytique ».", "Frege l'entend ainsi : démontrable par des lois logiques générales et des définitions. Il garde en revanche Kant pour la géométrie.", true),
      o("analytique pour les deux.", "Kant la tient pour synthétique a priori."),
      o("empirique pour les deux.", "C'est la thèse de Mill, que les deux rejettent."),
      o("synthétique a priori pour les deux.", "Frege s'oppose précisément à Kant sur ce point."),
    ]),
    qcm("f24", 4, ["logicisme"], "Pourquoi Frege ne s'arrête-t-il pas au principe de Hume et cherche-t-il une définition explicite du nombre ?", [
      o("Parce que le principe dit quand deux nombres sont égaux, mais non ce qu'est un nombre : il ne permet pas de décider si Jules César en est un.", "C'est le problème de Jules César (*Fondements*, § 66) ; la définition par les extensions devait le résoudre, au prix de la loi V.", true),
      o("Parce que le principe de Hume est contradictoire.", "Il ne l'est pas : c'est la loi V qui l'est."),
      o("Parce que Hume était empiriste.", "L'origine du principe n'est pas la raison du choix."),
      o("Parce que le principe ne parle pas de concepts.", "Il parle précisément de concepts et de leur équinumérosité."),
    ]),
    qcm("f25", 4, ["logicisme"], "Selon la définition de Frege, qu'est-ce que zéro ?", [
      o("Le nombre qui appartient au concept « non identique à soi-même », sous lequel rien ne tombe.", "Rien n'est différent de soi-même ; le concept est vide, et son nombre est zéro (§ 74).", true),
      o("Une simple absence, qui n'est pas un nombre.", "Pour Frege, zéro est un nombre comme les autres, défini logiquement."),
      o("Le plus petit caillou possible.", "C'est l'arithmétique « des cailloux » que Frege rejette."),
      o("Le nombre du concept « identique à soi-même ».", "Tout est identique à soi-même : ce concept s'applique à tout, non à rien."),
    ]),
    qcm("f26", 5, ["logicisme"], "Quelle leçon philosophique durable tire-t-on de l'échec de la loi V ?", [
      o("Un principe qui paraît évident peut être contradictoire : c'est la mise en forme logique qui révèle la contradiction, d'où la méfiance envers les évidences non formalisées.", "La loi V semblait aussi évidente que « tout concept a une extension » ; le paradoxe de Russell en a montré la contradiction.", true),
      o("Que la logique est contradictoire.", "C'est une loi particulière qui l'est, non la logique."),
      o("Que l'arithmétique est fausse.", "Le paradoxe ne touche pas l'arithmétique elle-même."),
      o("Qu'il faut renoncer à toute définition.", "Russell en tire au contraire un usage plus prudent des définitions (les types)."),
    ]),
    // ── idealisme
    qcm("f27", 1, ["idealisme"], "Que signifie la formule *esse est percipi* ?", [
      o("« Être, c'est être perçu. »", "La formule de Berkeley résume, selon Moore, la prémisse dont dépendent les arguments idéalistes.", true),
      o("« Penser, c'est être. »", "C'est une autre thèse, proche de Descartes ou de Parménide."),
      o("« Ce qui est perçu n'existe pas. »", "La formule identifie l'être et l'être-perçu ; elle ne nie pas l'existence du perçu."),
      o("« Rien n'existe. »", "Ce n'est pas le sens de la formule."),
    ]),
    qcm("f28", 2, ["idealisme"], "Quelle distinction est au centre de « La réfutation de l'idéalisme » (1903) ?", [
      o("Celle de l'acte de conscience et de l'objet de la sensation.", "La sensation de bleu et celle de vert ont la conscience en commun et diffèrent par l'objet : les deux sont distincts.", true),
      o("Celle du sens et de la dénotation.", "C'est la distinction de Frege (1892)."),
      o("Celle de l'analytique et du synthétique.", "C'est une distinction kantienne, non le cœur de l'article."),
      o("Celle du concept et de l'objet.", "C'est une distinction de Frege."),
    ]),
    qcm("f29", 3, ["idealisme"], "Que montre, au mieux, l'argument de Moore contre l'idéalisme ?", [
      o("Que l'identité de l'objet et de l'expérience n'est pas une vérité de définition ; il ne prouve pas que l'objet existe sans être perçu.", "Un idéaliste peut accorder la distinction et soutenir que l'objet n'existe que comme objet d'un acte.", true),
      o("Que le monde extérieur existe certainement.", "Moore lui-même ne prétend pas prouver cela dans cet article."),
      o("Que la conscience n'existe pas.", "Moore distingue la conscience de l'objet ; il ne la nie pas."),
      o("Que Berkeley était sceptique.", "L'article ne porte pas sur le scepticisme de Berkeley."),
    ]),
    vf("f30", 4, ["idealisme"], "Selon Moore, quand on cherche à observer la conscience elle-même, on ne trouve que l'objet : elle est comme diaphane.", true, "C'est la remarque de « La réfutation de l'idéalisme » ; elle est à l'origine lointaine de la thèse contemporaine de la transparence de l'expérience."),
    // ── relations
    qcm("f31", 2, ["relations"], "Qu'est-ce qu'une relation externe, au sens de Moore et de Russell ?", [
      o("Une relation dans laquelle un terme peut entrer sans être changé dans sa nature.", "C'est la thèse opposée aux relations internes de Bradley, pour qui toute relation modifie ses termes.", true),
      o("Une relation entre des objets situés hors de l'esprit.", "« Externe » ne parle pas ici du lieu des objets, mais du rapport de la relation à la nature des termes."),
      o("Une relation qui n'existe pas.", "Les relations externes sont réelles ; c'est leur indépendance à l'égard des termes qui est en jeu."),
      o("Une relation entre un tout et ses parties.", "C'est un cas particulier, pas la définition."),
    ]),
    {
      id: "f32",
      niveau: 3,
      notions: ["relations"],
      type: "validite",
      premisses: ["∀x∀y(Gxy ↔ (Px ∧ Qy))", "Gab", "Gcd"],
      conclusion: "Gad",
      consigne: "Si « x est plus grand que y » ($Gxy$) se réduisait à « x a la propriété P et y la propriété Q », que suivrait-il de « a est plus grand que b » et « c est plus grand que d » ?",
      explication: "L'argument est valide : de Gab on tire Pa, de Gcd on tire Qd, donc Gad. Comme cette conclusion est fausse pour « plus grand que » (2 > 1, 4 > 3, mais non 2 > 3), la réduction elle-même est fausse.",
    },
    {
      id: "f33",
      niveau: 3,
      notions: ["relations"],
      type: "modele",
      structure: {
        domaine: ["1", "2", "3", "4"],
        constantes: { a: "2", b: "1", c: "4", d: "3" },
        predicats: { G: [["2", "1"], ["3", "1"], ["4", "1"], ["3", "2"], ["4", "2"], ["4", "3"]] },
      },
      formule: "Gab ∧ Gcd ∧ ¬Gad",
      consigne: "Ici, G est « plus grand que » sur {1, 2, 3, 4}, avec a = 2, b = 1, c = 4, d = 3. La formule est-elle vraie dans cette structure ?",
      explication: "Elle est vraie : 2 > 1, 4 > 3, mais 2 n'est pas plus grand que 3. Or toute réduction de G à deux propriétés monadiques entraînerait Gad : « plus grand que » ne se réduit pas ainsi.",
    },
    {
      id: "f34",
      niveau: 4,
      notions: ["relations"],
      type: "validite",
      premisses: ["∀x∀y(Gxy → ¬Gyx)"],
      conclusion: "∀x¬Gxx",
      consigne: "Une relation asymétrique (si x est plus grand que y, y n'est pas plus grand que x) est-elle forcément irréflexive (rien n'est plus grand que soi-même) ?",
      explication: "Oui : si Gaa, l'asymétrie appliquée au couple (a, a) donne ¬Gaa, contradiction. Les relations d'ordre strict, que Russell juge irréductibles, sont asymétriques et donc irréflexives.",
    },
    {
      id: "f35",
      niveau: 5,
      notions: ["relations"],
      type: "qcm",
      l: "modale-po",
      question: "Le diagnostic de Moore sur les relations internes oppose deux énoncés. Lequel est une vérité logique ?",
      options: [
        o("$□(Pa → ∀y(¬Py → y ≠ a))$", "Nécessairement, si a a P, tout ce qui n'a pas P est différent de a : c'est la loi de Leibniz sous la nécessité, la nécessité de la conséquence.", true),
        o("$Pa → □∀y(¬Py → y ≠ a)$", "C'est la thèse forte que P est essentiel à a (nécessité du conséquent) : elle ne suit pas de la première, et l'idéaliste les confond."),
        o("$□Pa$", "Elle dit que a a nécessairement P : c'est précisément ce qui n'est pas établi."),
      ],
    },
    // ── sens-commun
    qcm("f36", 2, ["sens-commun"], "Que fait Moore face à un argument valide dont la conclusion contredit le sens commun ?", [
      o("Il rejette une prémisse, parce qu'il est plus certain de la négation de la conclusion que de la conjonction des prémisses.", "C'est le retournement : le même conditionnel, mais lu dans l'autre sens.", true),
      o("Il accepte la conclusion, puisque l'argument est valide.", "La validité ne force pas à accepter la conclusion : on peut rejeter une prémisse."),
      o("Il déclare la logique fausse.", "Moore ne conteste pas la logique ; il pèse les prémisses."),
      o("Il refuse de discuter.", "Il discute : il montre où, selon lui, l'argument doit céder."),
    ]),
    {
      id: "f37",
      niveau: 2,
      notions: ["sens-commun"],
      type: "validite",
      l: "prop",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      consigne: "L'adversaire de Moore accepte $p → q$ et pose $p$ ; Moore accepte $p → q$ et pose $¬q$. L'argument de Moore est-il valide ?",
      explication: "Oui : c'est un modus tollens. L'argument de l'adversaire (modus ponens) l'est aussi. Le désaccord ne porte pas sur la logique, mais sur ce qui est le plus certain, p ou ¬q.",
    },
    qcm("f38", 3, ["sens-commun"], "Dans le débat sur le problème du mal, qu'appelle-t-on le « tournant G. E. Moore » (Rowe, 1979) ?", [
      o("Le théiste retourne l'argument : plus certain de l'existence de Dieu que de la gratuité de tel mal, il conclut que ce mal n'est pas gratuit.", "Rowe reconnaissait la possibilité rationnelle de ce retournement : tout dépend de la force relative des raisons.", true),
      o("L'athée prouve que Dieu n'existe pas par l'existence du mal.", "C'est l'argument initial, non le retournement."),
      o("Moore lui-même a écrit sur le problème du mal.", "Le nom vient de la méthode de Moore, appliquée par Rowe à un autre débat."),
      o("On nie l'existence du mal.", "Le retournement ne nie pas le mal ; il nie qu'il soit gratuit."),
    ]),
    vf("f39", 4, ["sens-commun"], "Le sens commun que défend Moore comprend tout ce que croit la majorité des gens à une époque donnée.", false, "Moore défend un petit nombre de vérités très générales que tous présupposent en agissant (il existe des corps, d'autres personnes, un passé), non les opinions d'une époque, qui peuvent être fausses."),
    // ── analyse-moore
    qcm("f40", 2, ["analyse-moore"], "Dans l'analyse « être un frère, c'est être un enfant mâle qui a les mêmes parents qu'une autre personne », quel est l'analysandum ?", [
      o("« Être un frère ».", "L'analysandum est ce qu'on analyse ; l'analysans est ce par quoi on l'analyse.", true),
      o("« Être un enfant mâle qui a les mêmes parents qu'une autre personne ».", "C'est l'analysans."),
      o("La personne qui fait l'analyse.", "L'analysandum est un concept, non une personne."),
      o("Le mot « analyse ».", "Sans rapport."),
    ]),
    qcm("f41", 3, ["analyse-moore"], "Que dit le paradoxe de l'analyse, objecté à Moore par Langford (1942) ?", [
      o("Si l'analyse est correcte, elle dit la même chose que le concept et n'apprend rien ; si elle apprend quelque chose, elle n'est pas synonyme, donc pas correcte.", "Moore reconnut ne pas avoir de réponse pleinement satisfaisante ; les réponses ultérieures font appel au sens et à la dénotation, ou à l'explication.", true),
      o("Toute analyse conduit à une régression infinie.", "Ce n'est pas le paradoxe de l'analyse."),
      o("On ne peut analyser que ce qu'on ne comprend pas.", "Ce n'est pas l'énoncé du paradoxe."),
      o("Les analyses sont toujours fausses.", "Le paradoxe met en doute la possibilité d'une analyse à la fois correcte et informative, non la fausseté de toutes."),
    ]),
    qcm("f42", 4, ["analyse-moore"], "Quel cas oblige à préciser l'analyse de « frère » comme « enfant mâle des mêmes parents qu'une autre personne » ?", [
      o("Le demi-frère, qui n'a qu'un parent en commun.", "Il est un frère sans avoir les mêmes parents : l'analysans est trop exigeant, et l'analyse se corrige au contact du cas.", true),
      o("La sœur, qui a les mêmes parents.", "La sœur n'est pas un enfant mâle : elle ne satisfait pas l'analysans, ce qui est conforme à l'analyse."),
      o("Le fils unique.", "Il n'a ni frère ni sœur : il ne satisfait pas l'analysans et n'est pas un frère ; aucun conflit."),
      o("Le cousin.", "Il n'a pas les mêmes parents et n'est pas un frère ; aucun conflit."),
    ]),
    // ── descriptions
    {
      id: "f43",
      niveau: 2,
      notions: ["descriptions"],
      type: "formaliser",
      phrase: "L'auteur de Waverley était écossais (analyse de Russell).",
      dictionnaire: { W: "x a écrit Waverley", E: "x était écossais" },
      attendue: "∃x(Wx ∧ ∀y(Wy → y = x) ∧ Ex)",
      explication: "Existence (quelqu'un a écrit Waverley), unicité (personne d'autre), prédication (il était écossais). La description a disparu au profit d'une quantification.",
    },
    {
      id: "f44",
      niveau: 3,
      notions: ["descriptions"],
      type: "validite",
      premisses: ["∃x(Wx ∧ ∀y(Wy → y = x) ∧ Ex)", "W(scott)"],
      conclusion: "E(scott)",
      consigne: "« L'auteur de Waverley était écossais ; Scott a écrit Waverley ; donc Scott était écossais. » L'argument est-il valide dans l'analyse de Russell ?",
      explication: "Oui, grâce à la clause d'unicité : celui qui a écrit Waverley est le seul à l'avoir écrit, donc il est Scott, et il était écossais. Sans l'unicité, l'argument ne vaudrait pas.",
    },
    qcm("f45", 3, ["descriptions"], "Pourquoi Ramsey appelle-t-il la théorie des descriptions « ce paradigme de la philosophie » ?", [
      o("Parce qu'elle montre que la forme grammaticale cache la forme logique, et dissout une énigme (parler de ce qui n'existe pas) par une paraphrase, sans entités nouvelles.", "C'est un modèle de méthode : analyse, paraphrase, économie d'entités.", true),
      o("Parce que tout le monde l'accepte aujourd'hui.", "Elle est discutée (Strawson, Donnellan, la logique libre) : un paradigme est un modèle, non une vérité établie."),
      o("Parce qu'elle prouve l'existence de Dieu.", "Elle n'a pas cet objet."),
      o("Parce qu'elle remplace la logique par la grammaire.", "C'est l'inverse : elle corrige la grammaire par la logique."),
    ]),
    qcm("f46", 4, ["descriptions", "contexte"], "Qu'est-ce qu'un symbole incomplet chez Russell ?", [
      o("Une expression qui n'a pas de sens isolément, mais seulement dans les phrases où elle figure, et qui disparaît à l'analyse.", "Les descriptions définies en sont l'exemple : une définition contextuelle, parente du principe du contexte de Frege.", true),
      o("Un mot dont il manque des lettres.", "Il ne s'agit pas d'orthographe."),
      o("Un nom propre qui désigne un objet réel.", "Pour Russell, un vrai nom propre est au contraire un symbole complet, qui désigne directement."),
      o("Une phrase sans verbe.", "Sans rapport."),
    ]),
    {
      id: "f47",
      niveau: 5,
      notions: ["descriptions"],
      type: "contremodele",
      vraies: ["¬∃x(Wx ∧ ∀y(Wy → y = x) ∧ Ex)", "∃x Wx"],
      fausses: [],
      consigne: "Construis une structure où « l'auteur de Waverley était écossais » est fausse, alors que quelqu'un a bien écrit Waverley. Quelles situations le permettent ?",
      explication: "Deux auteurs (l'unicité échoue), ou un seul auteur qui n'est pas écossais. Nier la description ne revient donc pas à nier qu'il y ait un auteur : la négation porte sur l'ensemble des trois clauses.",
    },
    // ── constructions
    qcm("f48", 2, ["constructions"], "Que recommande la maxime de Russell (1914) ?", [
      o("Chaque fois que c'est possible, substituer des constructions logiques à des entités inférées.", "On définit l'entité douteuse à partir de ce qu'on connaît, au lieu de la supposer.", true),
      o("Multiplier les entités pour expliquer davantage.", "C'est l'inverse de la maxime."),
      o("Ne rien croire de ce qu'on ne voit pas.", "La maxime ne demande pas de nier, mais de construire."),
      o("Remplacer la logique par la perception.", "Elle fait de la logique l'outil de la construction."),
    ]),
    qcm("f49", 3, ["constructions"], "Dans l'exemple de la table, que devient la table selon le programme de Russell ?", [
      o("Une construction : la classe, organisée, de ses apparences réelles et possibles.", "Les énoncés sur la table se paraphrasent en énoncés sur des apparences.", true),
      o("Une illusion qui n'existe pas.", "Russell ne nie pas la table : il la définit autrement."),
      o("Une substance cachée derrière les apparences.", "C'est l'entité inférée que la maxime veut remplacer."),
      o("Une idée dans l'esprit de Dieu.", "C'est la solution de Berkeley, non celle de Russell."),
    ]),
    qcm("f50", 3, ["constructions"], "Quel rapport y a-t-il entre la maxime de Russell et le rasoir d'Ockham ?", [
      o("Le rasoir dit de ne pas multiplier les entités sans nécessité ; la maxime donne un moyen logique de s'en passer, en les construisant à partir de ce qu'on connaît.", "La maxime est le rasoir devenu méthode : non seulement s'abstenir, mais montrer comment se passer de l'entité.", true),
      o("Aucun : ils disent le contraire l'un de l'autre.", "Ils vont dans le même sens, l'économie d'entités."),
      o("La maxime interdit d'utiliser le rasoir.", "Sans fondement."),
      o("Le rasoir est une règle de logique formelle démontrée.", "C'est une règle de méthode, non un théorème."),
    ]),
    vf("f51", 4, ["constructions"], "Pour Russell, dans *L'Analyse de la matière* (1927), nous connaissons le monde physique tel qu'il est en lui-même, qualités comprises.", false, "Russell soutient que nous le connaissons comme cause de nos perceptions, et seulement par sa structure. Newman objecte dès 1928 qu'une connaissance de la seule structure est presque vide ; le débat nourrit le réalisme structural."),
    qcm("f52", 4, ["constructions"], "Que soutient Russell dans « Sur la notion de cause » (1912-1913) ?", [
      o("Que la physique avancée ne parle pas de causes mais de lois fonctionnelles entre grandeurs, et que la « loi de causalité » des philosophes est un vestige d'un autre âge.", "C'est la même vigilance analytique qui traque les notions héritées et douteuses.", true),
      o("Que tout événement a une cause unique et nécessaire.", "C'est la thèse qu'il met en doute."),
      o("Que Dieu est la seule cause.", "C'est une thèse occasionnaliste, non celle de Russell."),
      o("Que la cause est une donnée des sens.", "Russell, comme Hume, nie qu'on perçoive la causation elle-même."),
    ]),
    // ── tournant
    qcm("f53", 2, ["tournant"], "Lequel des fondateurs ne fait pas de la philosophie une analyse du langage ?", [
      o("Moore, qui analyse des concepts et des propositions tenus pour indépendants des mots.", "Moore s'attache à ce que nous voulons dire, mais son objet est le concept, non le mot.", true),
      o("Wittgenstein, pour qui toute philosophie est critique du langage.", "C'est l'inverse : avec le *Tractatus*, le tournant devient explicite."),
      o("Frege, selon la lecture de Dummett.", "Dummett voit justement en Frege le premier geste du tournant."),
      o("Carnap.", "Carnap n'est pas l'un des trois fondateurs, et il fait de la philosophie une analyse logique du langage de la science."),
    ]),
    vf("f54", 3, ["tournant"], "Pour Wittgenstein, dans le *Tractatus* (4.0031), toute philosophie est « critique du langage ».", true, "Il ajoute que le mérite de Russell est d'avoir montré que la forme logique apparente d'une proposition n'est pas forcément sa forme réelle."),
    qcm("f55", 4, ["tournant"], "Que fait Gareth Evans (*The Varieties of Reference*, 1982) de l'ordre d'explication défendu par Dummett ?", [
      o("Il le renverse : il explique la référence des mots par la manière dont la pensée se rapporte aux objets.", "La perception, la mémoire, le témoignage deviennent premiers ; le langage s'explique par la pensée.", true),
      o("Il le radicalise : il réduit toute pensée à des phrases.", "C'est l'inverse."),
      o("Il l'ignore et ne parle que de logique formelle.", "Il parle de référence et de pensée, au cœur de la question."),
      o("Il l'attribue à Moore.", "Sans fondement."),
    ]),
    qcm("f56", 5, ["tournant"], "Que soutient Timothy Williamson (2007) contre le tournant linguistique pris comme doctrine ?", [
      o("Que la plupart des questions philosophiques portent sur le monde, non sur les mots ou les concepts : se demander si Mars a toujours été soit sèche, soit non sèche, c'est parler de Mars.", "Le tournant resterait utile comme méthode, mais serait faux comme doctrine.", true),
      o("Qu'il faut revenir à la philosophie du langage ordinaire.", "Williamson ne prône pas ce retour."),
      o("Que les mots n'ont pas de sens.", "Ce n'est pas sa thèse."),
      o("Que la logique est inutile en philosophie.", "Williamson est au contraire un logicien et défend les méthodes formelles."),
    ]),
    // ── propositions
    qcm("f57", 3, ["propositions"], "Que soutient Russell dans sa lettre de 1904 à Frege ?", [
      o("Que le Mont-Blanc lui-même, en dépit de tous ses champs de neige, fait partie de ce qui est affirmé dans « le Mont-Blanc a plus de 4 000 mètres ».", "C'est la proposition russellienne : elle contient l'objet, non une manière de le présenter.", true),
      o("Que le Mont-Blanc n'existe pas.", "La querelle ne porte pas sur l'existence du sommet."),
      o("Que les pensées sont des représentations privées.", "Russell, comme Frege, rejette le psychologisme."),
      o("Que le sens d'un nom est le Mont-Blanc vu de Chamonix.", "Ce serait plutôt une manière frégéenne de présenter l'objet."),
    ]),
    qcm("f58", 4, ["propositions"], "Quelle différence y a-t-il entre une pensée frégéenne et une proposition russellienne ?", [
      o("La première contient des sens, des manières de donner les objets ; la seconde contient les objets eux-mêmes.", "D'où leurs réponses différentes à l'énigme des identités informatives ; la querelle se prolonge entre néo-frégéens et théoriciens de la référence directe.", true),
      o("La première est vraie, la seconde fausse.", "La différence porte sur les constituants, non sur la valeur de vérité."),
      o("La première est une phrase, la seconde une image mentale.", "Aucune des deux n'est une phrase ni une image mentale."),
      o("Il n'y a aucune différence.", "La correspondance de 1904 montre un désaccord réel."),
    ]),
    // ── heritage
    qcm("f59", 2, ["heritage"], "À quel fondateur associe-t-on d'abord la consigne « remplacer les entités douteuses par des constructions logiques » ?", [
      o("Russell.", "C'est sa maxime de 1914 et le sens de sa théorie des descriptions : l'analyse réductrice.", true),
      o("Moore.", "Moore pratique surtout l'analyse conceptuelle et défend le sens commun."),
      o("Frege.", "Frege construit les nombres logiquement, mais la maxime générale est de Russell."),
      o("Bradley.", "Bradley est l'adversaire idéaliste, non un fondateur de la tradition."),
    ]),
    qcm("f60", 3, ["heritage"], "Laquelle de ces descriptions convient le mieux à l'héritage de Moore ?", [
      o("Décomposer un concept en concepts plus simples, en tenant les vérités du sens commun pour des données que toute théorie doit respecter.", "Analyse conceptuelle et sens commun : c'est ce que retiendront Oxford et l'analyse conceptuelle d'aujourd'hui.", true),
      o("Traduire toute phrase dans une écriture logique.", "C'est l'héritage de Frege."),
      o("Construire le monde à partir des données des sens.", "C'est le programme de Russell, puis de Carnap."),
      o("Réduire la philosophie à l'histoire de la philosophie.", "Aucun des trois ne soutient cela."),
    ]),
    // ── compléments
    qcm("f61", 3, ["logicisme"], "Sur quel point Poincaré s'oppose-t-il au logicisme de Russell ?", [
      o("Il tient le raisonnement par récurrence pour un jugement synthétique a priori, irréductible à la logique ; Russell y voit une conséquence de la définition du nombre fini.", "C'est la seconde de leurs polémiques ; la première portait sur les axiomes de la géométrie, que Poincaré tient pour des conventions.", true),
      o("Il soutient, comme Mill, que l'arithmétique généralise l'expérience.", "Poincaré n'est pas empiriste sur l'arithmétique : la récurrence est pour lui une intuition a priori de l'esprit."),
      o("Il refuse les géométries non euclidiennes.", "Il les accepte : pour lui, le choix d'une géométrie est une affaire de commodité, non de vérité."),
      o("Il découvre le paradoxe qui ruine la loi V de Frege.", "C'est Russell qui l'écrit à Frege en 1902 ; Poincaré s'en servira contre les logiciens."),
    ]),
    {
      id: "f62",
      niveau: 3,
      notions: ["descriptions"],
      type: "formaliser",
      phrase: "L'auteur de Waverley existe (analyse de Russell).",
      dictionnaire: { W: "x a écrit Waverley" },
      attendue: "∃x(Wx ∧ ∀y(Wy → y = x))",
      explication: "Il existe quelqu'un qui a écrit Waverley, et personne d'autre ne l'a écrit. « Existe » n'est pas un prédicat appliqué à l'auteur : il est rendu par le quantificateur, qui dit que la fonction propositionnelle « x a écrit Waverley » est vraie pour une valeur et une seule.",
    },
    qcm("f63", 4, ["concept-objet"], "Comment Russell (*Principes des mathématiques*, 1903) échappe-t-il à la conclusion de Frege selon laquelle « le concept cheval n'est pas un concept » ?", [
      o("Tout ce qui peut être objet de pensée est pour lui un terme : un concept peut être sujet sans changer de nature, au prix de l'énigme de l'unité de la proposition.", "« Humain » et « humanité » désignent selon lui le même concept ; il avoue ne pas savoir dire ce qui distingue le verbe qui relie du verbe pris comme terme.", true),
      o("Il admet, comme Frege, qu'un concept devient un objet dès qu'on en parle.", "C'est la position de Frege, que Russell refuse."),
      o("Il nie qu'il existe des concepts.", "Russell admet au contraire concepts et relations parmi les constituants des propositions."),
      o("Il juge qu'on ne peut que montrer, non dire, ce qu'est un concept.", "C'est la leçon que Wittgenstein tirera dans le *Tractatus*, non la réponse de Russell en 1903."),
    ]),
  ],
};
