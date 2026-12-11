import type { Chapitre, Exercice } from "../types";
import type { Categorique, NomInference, PointDeVue, TypeCat } from "../types-termes";

const c = (type: TypeCat, sujet: string, predicat: string): Categorique => ({ type, sujet, predicat });
const trad: PointDeVue = "traditionnel";
const bool: PointDeVue = "booleen";
const inf = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], nom: NomInference, proposition: Categorique, pointDeVue: PointDeVue) =>
  ({ id, niveau, notions, type: "inference" as const, nom, proposition, pointDeVue });

export const inferences: Chapitre = {
  id: "inferences",
  titre: "Les inférences immédiates",
  resume: "Conversion, obversion, contraposition : ce qu'on tire d'une seule proposition catégorique, à quelles conditions, et ce qui dépend du point de vue.",
  notions: [
    { id: "immediate", nom: "L'inférence immédiate : une prémisse, pas de moyen terme" },
    { id: "complement", nom: "Le terme complémentaire (non-P)" },
    { id: "conversion-simple", nom: "La conversion simple" },
    { id: "conversion-accident", nom: "La conversion par accident (par limitation)" },
    { id: "obversion", nom: "L'obversion" },
    { id: "contraposition-complete", nom: "La contraposition complète" },
    { id: "contraposition-partielle", nom: "La contraposition partielle" },
    { id: "conditions", nom: "Conditions de validité : distribution et existence" },
    { id: "points-de-vue", nom: "Validité selon le point de vue (traditionnel, booléen)" },
    { id: "enchainement", nom: "Enchaîner les inférences" },
    { id: "equivalence-conversion", nom: "Conversions équivalentes ou simplement implicatives" },
    { id: "sujet-vide", nom: "L'exemple du sujet vide en mathématiques" },
  ],
  sections: [
    {
      id: "immediate",
      titre: "Inférer sans moyen terme",
      blocs: [
        {
          b: "p",
          t: "Dans un syllogisme, on conclut de **deux** propositions, en les reliant par un moyen terme. Il existe aussi des raisonnements bien plus simples : on réécrit **une seule** proposition, sans rien lui ajouter, d'une façon qui en change l'aspect mais pas la vérité. Ce sont les inférences immédiates.",
        },
        {
          b: "def",
          titre: "inférence immédiate",
          t: [
            "Une **inférence immédiate** est un raisonnement à **une seule prémisse** catégorique, qui conclut à une proposition catégorique, **sans intermédiaire** : aucun moyen terme n'intervient.",
            "Elle est **valide** quand il est impossible que la prémisse soit vraie et la conclusion fausse.",
          ],
        },
        {
          b: "rem",
          titre: "le mot « éduction »",
          t: "Certains manuels de logique appellent **éduction** l'ensemble des inférences immédiates (conversion, obversion, contraposition) : on y « tire » une proposition d'une autre. Ne confonds pas ce mot avec celui de la philosophie scolastique de la nature, où l'éduction est le fait de tirer une forme de la puissance de la matière (*educere formam e potentia materiae*). Ici, il ne s'agit que de logique : l'éduction n'est qu'un autre nom de l'inférence immédiate.",
        },
        {
          b: "p",
          t: "On en a déjà vu une famille : les inférences du **carré** (de A vraie, O est fausse ; voir le chapitre précédent). Ce chapitre étudie les trois autres opérations classiques, qui jouent sur l'**ordre** des termes et sur leur **négation**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La conversion", t: "On **échange** le sujet et le prédicat. « Aucun reptile n'est mammifère » donne « Aucun mammifère n'est reptile »." },
            { titre: "L'obversion", t: "On **change la qualité** et on remplace le prédicat par son **complément**. « Tout chien est mammifère » donne « Aucun chien n'est non-mammifère »." },
            { titre: "La contraposition", t: "On échange les termes **et** on les remplace par leurs compléments, ou on enchaîne obversion et conversion. « Tout chien est mammifère » donne « Tout non-mammifère est non-chien »." },
          ],
        },
        {
          b: "h",
          t: "Le terme complémentaire",
        },
        {
          b: "def",
          titre: "complément d'un terme",
          t: "Le **complément** de P, noté **non-P**, est la classe de tout ce qui n'est pas P. Le complément du complément redonne le terme : non-non-P est P. Un terme **négatif** se manipule comme un terme : « Tout non-fumeur est sportif » est une proposition catégorique ordinaire.",
        },
        {
          b: "rem",
          titre: "relativement à un univers du discours",
          t: "Comme on l'a dit au chapitre sur les propositions, le complément se prend dans l'univers du discours : dans un discours sur les animaux, « non-mammifère » désigne les animaux qui ne sont pas des mammifères.",
        },
      ],
    },
    {
      id: "conversion",
      titre: "La conversion",
      blocs: [
        {
          b: "def",
          titre: "converse, conversion",
          t: [
            "La **converse** de « S–P » est la proposition qui a pour sujet P et pour prédicat S. La **conversion** est l'inférence qui conclut de la proposition à sa converse.",
            "On l'appelle **simple** quand la converse garde la **même forme** (E reste E, I reste I), et **par accident** (on dit aussi **par limitation**) quand on affaiblit une universelle en particulière (A donne I, E donne O).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "E : conversion simple valide", t: "« Aucun reptile n'est mammifère » donne « Aucun mammifère n'est reptile ». Dire que deux classes sont séparées est symétrique." },
            { titre: "I : conversion simple valide", t: "« Quelque poète est musicien » donne « Quelque musicien est poète ». Dire que deux classes se recoupent est symétrique." },
            { titre: "A : conversion simple invalide", t: "« Tout chien est mammifère » ne donne **pas** « Tout mammifère est chien ». Une inclusion n'est pas symétrique." },
            { titre: "O : aucune conversion", t: "« Quelque animal n'est pas chien » est vraie, mais sa converse « Quelque chien n'est pas animal » est fausse. Il n'y a **aucune** conversion valide de O, simple ou par accident." },
          ],
        },
        {
          b: "h",
          t: "La conversion par accident",
        },
        {
          b: "p",
          t: "Si on ne peut pas convertir A en A, on peut au moins convertir A en **I** : « Tout chien est mammifère » donne « Quelque mammifère est chien ». De même E donne **O** : « Aucun reptile n'est mammifère » donne « Quelque mammifère n'est pas reptile ». On « perd » en quantité (on passe d'une universelle à une particulière) pour pouvoir inverser les termes.",
        },
        {
          b: "p",
          t: "Cette inférence est valide **au point de vue traditionnel** : A donne I en supposant que S n'est pas vide (il y a des chiens), E donne O en supposant que P n'est pas vide (il y a des mammifères). Elle est **invalide** au point de vue booléen : si la classe est vide, la prémisse est vraie sans que la conclusion le soit (voir plus bas).",
        },
        {
          b: "ex",
          titre: "un sujet vide en mathématiques",
          t: [
            "Prenons le prédicat « $n² = 3$ » sur les entiers naturels : aucun entier ne le vérifie. La phrase « Pour tout entier $n$, si $n² = 3$ alors $n = 0$ » est vraie (sa condition n'est jamais remplie). La convertir par accident donnerait « il existe un entier $n$ tel que $n² = 3$ et $n = 0$ », qui est fausse.",
            "Le passage de A à I n'est donc valable qu'avec l'hypothèse que le sujet n'est pas vide. La règle correcte s'écrit : si $∀x(Fx → Gx)$ et $∃x Fx$, alors $∃x(Fx ∧ Gx)$. En langage d'ensembles : si la classe *A* est contenue dans *B* et n'est pas vide, alors *A* et *B* ont un élément commun.",
          ],
        },
        {
          b: "h",
          t: "Pourquoi ces conversions marchent ou échouent : la distribution",
        },
        {
          b: "p",
          t: "Il y a une règle simple qui explique tout. Une conversion est sûre quand elle **ne distribue pas, dans la conclusion, un terme qui ne l'était pas dans la prémisse** : sinon la conclusion en dit plus que la prémisse (voir la distribution au chapitre sur les propositions).",
        },
        {
          b: "liste",
          items: [
            "**E → E** : S et P sont distribués dans la prémisse et dans la converse : rien n'est ajouté.",
            "**I → I** : aucun terme n'est distribué, ni avant, ni après.",
            "**A → A** : P devient sujet d'une universelle, donc distribué, alors que dans « Tout S est P » le prédicat ne l'était pas. La conversion simple *ajoute* de l'information : elle est invalide. Le défaut a un nom : la **conversion illicite**.",
            "**O → O** : S devient prédicat d'une négative, donc distribué, alors qu'il ne l'était pas : même défaut.",
            "**A → I** : la converse « Quelque P est S » ne distribue rien : la règle ne s'oppose à rien (mais l'inférence a besoin de l'existence de S).",
            "**E → O** : la converse « Quelque P n'est pas S » distribue seulement S, déjà distribué : correct (avec l'existence de P).",
          ],
        },
        {
          b: "histoire",
          titre: "chez Aristote",
          t: "Les *Premiers Analytiques* (I, 2) traitent de la conversion juste avant la théorie du syllogisme, parce qu'elle sert à démontrer certains modes à partir d'autres : l'universelle négative et la particulière affirmative se convertissent simplement, l'universelle affirmative se convertit en particulière, la particulière négative ne se convertit pas. La tradition arabe reprend cette doctrine : voir le chapitre « Les conversions » de la logique arabe classique (manṭiq).",
        },
        {
          b: "rem",
          titre: "trois conversions, deux équivalences et une implication",
          t: "Aristote énonce les trois conversions de la même manière, comme des règles de passage de la prémisse à sa converse. Mais elles ne sont pas de même nature. Pour E et pour I, la conversion simple est une **équivalence** : la converse entraîne aussi la proposition de départ. Pour A, la conversion par accident n'est qu'une **implication** : de « Quelque mammifère est chien » on ne peut pas revenir à « Tout chien est mammifère », et même cette implication exige que le sujet ne soit pas vide. C'est le langage des quantificateurs qui rend la différence lisible : simple, c'est une équivalence ; par accident, une implication à sens unique, sous réserve d'existence.",
        },
        {
          b: "histoire",
          titre: "du sens à la règle mécanique",
          t: "La conversion de « Nul A n'est B » en « Nul B n'est A » est d'abord justifiée par le sens : aucun ne peut être dans les deux classes. Boole la reprend comme règle de calcul sur des équations de classes : « Nul A n'est B » s'écrit $xy = 0$, et convertir revient à observer que $xy = yx$, sans penser un instant à ce que veulent dire A et B. Cette alternance (justifier par le sens, puis manipuler mécaniquement, puis vérifier que le résultat s'accorde au sens) est le mouvement même de la logique formelle ; on la retrouve au chapitre « La syllogistique dans la logique moderne ».",
        },
        {
          b: "piege",
          titre: "« Tout chien est mammifère » n'est pas réversible",
          t: "L'erreur la plus répandue en logique naïve est de convertir un A simplement. « Tous les voleurs sont des menteurs » ne se retourne pas en « Tous les menteurs sont des voleurs ». Quand deux classes coïncident (« Tout triangle équilatéral est équiangle » se retourne sans dommage), la converse est vraie, mais cela tient au contenu, pas à la forme.",
        },
      ],
    },
    {
      id: "obversion",
      titre: "L'obversion",
      blocs: [
        {
          b: "def",
          titre: "obverse, obversion",
          t: "L'**obverse** d'une proposition s'obtient en **changant sa qualité** (affirmative ↔ négative) et en remplaçant son prédicat par son **complément**, sans toucher à la quantité ni au sujet. L'**obversion** est l'inférence qui y conduit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "A → E", t: "« Tout chien est mammifère » → « Aucun chien n'est non-mammifère »." },
            { titre: "E → A", t: "« Aucun reptile n'est mammifère » → « Tout reptile est non-mammifère »." },
            { titre: "I → O", t: "« Quelque élève est absent » → « Quelque élève n'est pas non-absent »." },
            { titre: "O → I", t: "« Quelque fruit n'est pas sucré » → « Quelque fruit est non-sucré »." },
          ],
        },
        {
          b: "thm",
          nom: "L'obversion est valide, dans les deux sens",
          t: "L'obverse d'une proposition est **équivalente** à elle, pour les quatre formes, aux deux points de vue (traditionnel et booléen). On peut donc passer de l'une à l'autre dans les deux directions.",
          preuve: "« Aucun S n'est non-P » dit que la classe S est séparée de la classe des non-P, c'est-à-dire qu'elle est contenue dans P : c'est « Tout S est P ». Le raisonnement est le même pour chaque forme, car il n'utilise que la définition du complément : tout est soit P soit non-P, rien n'est les deux.",
        },
        {
          b: "p",
          t: "C'est une inférence **sans aucune condition d'existence** : elle ne suppose pas que S ou P sont non vides. En logique des prédicats, elle revient à la double négation : $∀x(Chien(x) → Mammifere(x))$ équivaut à $∀x(Chien(x) → ¬¬Mammifere(x))$.",
        },
        {
          b: "piege",
          titre: "les deux changements sont nécessaires",
          t: "Pour obvertir, il faut faire **deux** choses. Changer seulement la qualité (« Tout chien est mammifère » → « Aucun chien n'est mammifère ») donne une contraire, non une équivalente. Remplacer seulement le prédicat par son complément (« Tout chien est non-mammifère ») donne aussi une proposition différente. Les deux négations se compensent ; l'une sans l'autre change le sens.",
        },
        {
          b: "histoire",
          titre: "les mots de la tradition",
          t: "*Conversio simplex* et *conversio per accidens* sont des termes médiévaux, comme *contrapositio* (la contraposition complète). Le mot **obversion** est bien plus récent : Alexander Bain l'introduit en 1870. Les scolastiques, depuis Boèce, parlaient d'**équipollence** (*aequipollentia*) pour les propositions de sens équivalent obtenues en niant à la fois le terme et la copule, ce que nous appelons obversion.",
        },
      ],
    },
    {
      id: "contraposition",
      titre: "La contraposition",
      blocs: [
        {
          b: "p",
          t: "La contraposition combine les deux opérations précédentes : on **obverse**, on **convertit**, éventuellement on **obverse** encore. Selon les manuels, le mot désigne tantôt le résultat complet, tantôt une étape intermédiaire. Nous distinguons deux versions.",
        },
        {
          b: "def",
          titre: "contraposition complète",
          t: "La **contraposition complète** d'une proposition « S–P » (de même forme) est « non-P–non-S » : on échange sujet et prédicat **et** on remplace chacun par son complément, sans changer la forme. Elle revient à obvertir, convertir simplement, puis obvertir à nouveau.",
        },
        {
          b: "def",
          titre: "contraposition partielle",
          t: "La **contraposition partielle** s'arrête à l'étape intermédiaire : on **obverse**, puis on **convertit** (simplement pour A et O, par accident pour E). Le prédicat de la prémisse, remplacé par son complément, devient le sujet de la conclusion ; le sujet de la prémisse en devient le prédicat, sans complément.",
        },
        {
          b: "cartes",
          items: [
            { titre: "A : complète valide", t: "« Tout chien est mammifère » → « Tout non-mammifère est non-chien ». C'est la célèbre contraposée : si quelque chose n'est pas mammifère, ce n'est pas un chien." },
            { titre: "A : partielle valide", t: "« Tout chien est mammifère » → « Aucun non-mammifère n'est chien ». Obversion (Aucun chien n'est non-mammifère), puis conversion simple de E." },
            { titre: "O : complète et partielle valides", t: "« Quelque fruit n'est pas sucré » → complète : « Quelque non-sucré n'est pas non-fruit » ; partielle : « Quelque non-sucré est fruit »." },
            { titre: "E : complète invalide", t: "« Aucun reptile n'est mammifère » ne donne pas « Aucun non-mammifère n'est non-reptile » (ce serait dire que toute chose est reptile ou mammifère)." },
            { titre: "E : partielle valide au point de vue traditionnel seulement", t: "« Aucun reptile n'est mammifère » → obversion : « Tout reptile est non-mammifère » → conversion par accident : « Quelque non-mammifère est reptile ». Il faut des reptiles." },
            { titre: "I : aucune contraposition", t: "« Quelque élève est absent » → « Quelque non-absent est non-élève » est invalide ; l'obversion de I donne un O, qu'on ne sait pas convertir." },
          ],
        },
        {
          b: "p",
          t: "La contraposition de A est celle que connaît tout mathématicien : « Si $p$ alors $q$ » équivaut à « Si non-$q$ alors non-$p$ », c'est-à-dire en prédicats :",
        },
        {
          b: "formule",
          f: "∀x(Chien(x) → Mammifere(x)) ↔ ∀x(¬Mammifere(x) → ¬Chien(x))",
          legende: "La contraposition complète de A est une équivalence logique.",
        },
        {
          b: "rem",
          titre: "chez les logiciens arabes",
          t: "La tradition arabe a sa propre doctrine de la contraposition et de ses conditions : voir le chapitre « Les conversions » de la logique arabe classique (manṭiq).",
        },
        {
          b: "piege",
          titre: "complément des deux termes",
          t: "Dans la contraposition **complète**, on complémente les **deux** termes et on les échange. Ne complémente qu'un terme, ou n'échange pas : tu obtiens une proposition étrangère à la première. Pour A, vérifie trois points : la forme reste A, les termes sont échangés, et chacun a changé de signe (positif devenu négatif, négatif devenu positif). « Tout chien est mammifère » → « Tout non-mammifère est non-chien », jamais « Tout mammifère est non-chien ».",
        },
      ],
    },
    {
      id: "points-de-vue",
      titre: "Valide ou non ? Cela dépend du point de vue",
      blocs: [
        {
          b: "p",
          t: "Les cartes ci-dessus donnaient le verdict le plus courant. Voici le bilan complet, inférence par inférence, avec l'effet du point de vue : le **traditionnel** (les termes de la proposition ne sont pas vides) et le **booléen** (ils peuvent l'être).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conversion simple", t: "Valide pour **E** et **I**, aux deux points de vue. Invalide pour **A** et **O**, aux deux points de vue." },
            { titre: "Conversion par accident", t: "Elle s'applique à **A** (donne I) et **E** (donne O). **Valide au point de vue traditionnel**, **invalide au point de vue booléen**. Ne s'applique ni à I ni à O." },
            { titre: "Obversion", t: "Valide pour **les quatre formes**, aux deux points de vue : c'est une équivalence." },
            { titre: "Contraposition complète", t: "Valide pour **A** et **O**, aux deux points de vue. Invalide pour **E** et **I**." },
            { titre: "Contraposition partielle", t: "Valide pour **A** et **O**, aux deux points de vue. Pour **E** (donne I) : valide au point de vue traditionnel, invalide au booléen. Ne s'applique pas à I." },
          ],
        },
        {
          b: "ex",
          titre: "un contre-exemple booléen",
          t: [
            "« Aucun centaure n'est un dragon » (E) est vraie en logique moderne : il n'y a ni centaure ni dragon, donc aucun centaure n'est dragon.",
            "Sa converse par accident, « Quelque dragon n'est pas centaure », est fausse : il n'y a aucun dragon. L'inférence fait passer du vrai au faux : elle est invalide au point de vue booléen.",
            "En traditionnel on suppose qu'il existe des dragons, comme des centaures : l'inférence devient valide.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Les inférences **sans condition d'existence** : obversion, conversion simple de E et de I, contraposition complète de A et de O, contraposition partielle de A et de O.",
            "Les inférences qui **demandent** que certains termes soient non vides : conversion par accident (A donne I, E donne O) et contraposition partielle de E. Elles sont valides au traditionnel seulement.",
            "Sur 20 couples (5 inférences, 4 formes), 13 sont valides au point de vue traditionnel, 10 au point de vue booléen.",
          ],
        },
        {
          b: "p",
          t: "Selon la lecture usuelle, la syllogistique d'Aristote suppose les termes non vides et ne se pose pas la question de la classe vide. Boole (1854) et la logique moderne la posent et la tranchent autrement, ce qui fait perdre des inférences aussi anciennes que la conversion par accident.",
        },
      ],
    },
    {
      id: "enchainement",
      titre: "Enchaîner les inférences",
      blocs: [
        {
          b: "p",
          t: "Chaque inférence valide, répétée, donne des chaînes d'équivalences. L'obversion est une équivalence ; la conversion de E et de I aussi ; la contraposition complète de A et de O également. On peut donc **faire tourner** une proposition autour de ses formes équivalentes.",
        },
        {
          b: "ex",
          titre: "les quatre visages de A",
          t: [
            "« Tout chien est mammifère » (A).",
            "Obversion : « Aucun chien n'est non-mammifère » (E).",
            "Conversion simple de E : « Aucun non-mammifère n'est chien » (E).",
            "Obversion : « Tout non-mammifère est non-chien » (A).",
            "Ces quatre propositions sont équivalentes : on les obtient l'une de l'autre sans condition d'existence.",
          ],
        },
        {
          b: "ex",
          titre: "traduire « seuls »",
          t: "« Seuls les abonnés peuvent commenter » se lit « Tout commentateur est abonné ». Par contraposition complète, c'est aussi « Tout non-abonné est non-commentateur » : celui qui n'est pas abonné ne commente pas. Les deux sont la même chose, dite de deux façons.",
        },
        {
          b: "rem",
          titre: "au-delà de la syllogistique",
          t: "Toutes les inférences valides ne sont pas des inférences immédiates de ce chapitre. Certains raisonnements valides font intervenir une **relation**, que la syllogistique ne sait pas écrire (l'exemple célèbre de De Morgan est traité au chapitre « La syllogistique dans la logique moderne »).",
        },
      ],
    },
  ],
  exercices: ([
    inf("i01", 1, ["conversion-simple", "immediate"], "conversion simple", c("E", "reptile", "mammifère"), trad),
    inf("i02", 1, ["conversion-simple"], "conversion simple", c("I", "poète", "musicien"), trad),
    inf("i03", 1, ["obversion", "complement"], "obversion", c("A", "chien", "mammifère"), trad),
    inf("i04", 1, ["obversion"], "obversion", c("E", "reptile", "mammifère"), bool),
    inf("i05", 2, ["obversion"], "obversion", c("I", "élève", "absent"), trad),
    inf("i06", 2, ["obversion", "complement"], "obversion", c("O", "fruit", "sucré"), bool),
    inf("i07", 2, ["conversion-simple", "conditions"], "conversion simple", c("A", "chien", "mammifère"), trad),
    inf("i08", 2, ["conversion-simple", "conditions"], "conversion simple", c("O", "animal", "chien"), bool),
    inf("i09", 2, ["conversion-accident", "points-de-vue"], "conversion par accident", c("A", "chien", "mammifère"), trad),
    inf("i10", 2, ["conversion-accident", "points-de-vue"], "conversion par accident", c("A", "philosophe", "sage"), bool),
    inf("i11", 3, ["conversion-accident", "points-de-vue"], "conversion par accident", c("E", "reptile", "mammifère"), trad),
    inf("i12", 3, ["conversion-accident", "points-de-vue"], "conversion par accident", c("E", "centaure", "dragon"), bool),
    inf("i13", 3, ["contraposition-complete"], "contraposition complète", c("A", "chien", "mammifère"), trad),
    inf("i14", 3, ["contraposition-complete"], "contraposition complète", c("O", "animal", "chien"), bool),
    inf("i15", 3, ["contraposition-complete", "conditions"], "contraposition complète", c("E", "reptile", "mammifère"), trad),
    inf("i16", 3, ["contraposition-complete", "conditions"], "contraposition complète", c("I", "élève", "absent"), bool),
    inf("i17", 3, ["contraposition-partielle"], "contraposition partielle", c("A", "chien", "mammifère"), bool),
    inf("i18", 4, ["contraposition-partielle"], "contraposition partielle", c("O", "fruit", "sucré"), trad),
    inf("i19", 4, ["contraposition-partielle", "points-de-vue"], "contraposition partielle", c("E", "reptile", "mammifère"), trad),
    inf("i20", 4, ["contraposition-partielle", "points-de-vue"], "contraposition partielle", c("E", "reptile", "mammifère"), bool),
    inf("i21", 4, ["obversion", "complement"], "obversion", c("A", "non-fumeur", "sportif"), trad),
    inf("i22", 4, ["contraposition-complete", "complement"], "contraposition complète", c("A", "non-fumeur", "sportif"), bool),
    inf("i23", 4, ["conversion-simple", "complement"], "conversion simple", c("E", "non-fumeur", "sportif"), trad),
    inf("i24", 5, ["obversion", "complement"], "obversion", c("O", "non-fumeur", "non-sportif"), bool),
    inf("i25", 5, ["contraposition-complete", "complement"], "contraposition complète", c("O", "non-diplômé", "salarié"), trad),
    {
      id: "i26",
      niveau: 1,
      notions: ["immediate"],
      type: "vraifaux",
      affirmation: "Une inférence immédiate a une seule prémisse et ne fait intervenir aucun moyen terme.",
      juste: true,
      pourquoi: "C'est ce qui la distingue du syllogisme, qui a deux prémisses reliées par un moyen terme.",
    },
    {
      id: "i27",
      niveau: 2,
      notions: ["conversion-simple", "conditions"],
      type: "vraifaux",
      affirmation: "De « Tout chien est mammifère », on peut conclure « Tout mammifère est chien » par conversion simple.",
      juste: false,
      pourquoi: "La conversion simple d'un A est invalide : elle distribue le prédicat devenu sujet, alors qu'il ne l'était pas. Il y a des mammifères qui ne sont pas des chiens.",
    },
    {
      id: "i28",
      niveau: 2,
      notions: ["obversion"],
      type: "qcm",
      question: "Quelle est l'obverse de « Quelque oiseau est nageur » ?",
      options: [
        { t: "Quelque oiseau n'est pas non-nageur.", juste: true, pourquoi: "On change la qualité (I devient O) et on remplace le prédicat par son complément." },
        { t: "Quelque oiseau n'est pas nageur.", pourquoi: "On a changé la qualité sans complémenter le prédicat : c'est une autre proposition (le O de mêmes termes)." },
        { t: "Quelque oiseau est non-nageur.", pourquoi: "On a complémenté le prédicat sans changer la qualité : proposition différente." },
      ],
    },
    {
      id: "i29",
      niveau: 3,
      notions: ["conditions", "conversion-simple"],
      type: "qcm",
      question: "Pourquoi la conversion simple de O (« Quelque S n'est pas P » → « Quelque P n'est pas S ») est-elle invalide ?",
      options: [
        { t: "Parce que S, non distribué dans la prémisse, devient distribué (prédicat d'une négative) dans la conclusion.", juste: true, pourquoi: "La conclusion dit de tout S ce que la prémisse ne disait que de certains : c'est une conversion illicite." },
        { t: "Parce qu'une particulière ne peut jamais être convertie.", pourquoi: "I (particulière aussi) se convertit simplement. Le problème de O vient de la distribution." },
        { t: "Parce que O est universelle.", pourquoi: "O est particulière négative, pas universelle." },
      ],
    },
    {
      id: "i30",
      niveau: 3,
      notions: ["conversion-accident", "points-de-vue"],
      type: "qcm",
      question: "Pourquoi la conversion par accident de A (« Tout S est P » → « Quelque P est S ») est-elle invalide au point de vue booléen ?",
      options: [
        { t: "Si S est vide, « Tout S est P » est vraie et « Quelque P est S » est fausse.", juste: true, pourquoi: "L'universelle n'a pas de portée existentielle au point de vue booléen." },
        { t: "Parce qu'elle distribue illicitement un terme.", pourquoi: "I ne distribue aucun terme : la règle de la distribution ne s'oppose pas à cette conversion." },
        { t: "Elle est valide aux deux points de vue.", pourquoi: "Elle suppose que S n'est pas vide, ce que seul le point de vue traditionnel admet." },
      ],
    },
    {
      id: "i31",
      niveau: 3,
      notions: ["obversion", "enchainement"],
      type: "vraifaux",
      affirmation: "L'obversion est valide pour les quatre formes A, E, I, O, aux deux points de vue.",
      juste: true,
      pourquoi: "Elle est une équivalence, sans condition d'existence : elle ne fait que réécrire la proposition avec le complément du prédicat.",
    },
    {
      id: "i32",
      niveau: 4,
      notions: ["enchainement", "contraposition-complete"],
      type: "qcm",
      question: "Parmi ces propositions, laquelle est équivalente à « Tout chien est mammifère », aux deux points de vue ?",
      plusieurs: true,
      options: [
        { t: "Aucun chien n'est non-mammifère.", juste: true, pourquoi: "C'est son obverse." },
        { t: "Tout non-mammifère est non-chien.", juste: true, pourquoi: "C'est sa contraposée complète." },
        { t: "Aucun non-mammifère n'est chien.", juste: true, pourquoi: "C'est sa contraposée partielle (obverse puis converse simple)." },
        { t: "Tout mammifère est chien.", pourquoi: "C'est la converse simple, qui n'est pas valide." },
      ],
    },
    {
      id: "i33",
      niveau: 4,
      notions: ["enchainement", "conditions"],
      type: "nombre",
      question: "Sur les 20 couples (inférence, forme) formés des 5 inférences de ce chapitre et des 4 formes A, E, I, O, combien sont valides au point de vue traditionnel ?",
      reponse: 13,
      pourquoi: "Conversion simple : E, I (2). Par accident : A, E (2). Obversion : A, E, I, O (4). Contraposition complète : A, O (2). Contraposition partielle : A, O, E (3). Total : 2 + 2 + 4 + 2 + 3 = 13.",
    },
    {
      id: "i34",
      niveau: 4,
      notions: ["enchainement", "points-de-vue"],
      type: "nombre",
      question: "Même question, au point de vue booléen.",
      reponse: 10,
      pourquoi: "Les inférences qui ont besoin de l'existence tombent : conversion par accident (2) et contraposition partielle de E (1). 13 − 3 = 10 : conversion simple 2, obversion 4, contraposition complète 2, contraposition partielle 2.",
    },
    {
      id: "i35",
      niveau: 4,
      notions: ["obversion", "complement"],
      type: "formaliser",
      phrase: "Aucun chien n'est non-mammifère.",
      dictionnaire: { C: "x est un chien", M: "x est un mammifère" },
      attendue: "∀x(Cx → Mx)",
      explication: "Dire qu'aucun chien n'est non-mammifère, c'est dire que tout chien est mammifère : c'est l'obversion.",
    },
    {
      id: "i36",
      niveau: 5,
      notions: ["contraposition-complete", "complement"],
      type: "formaliser",
      phrase: "Tout non-fumeur est sportif.",
      dictionnaire: { F: "x est fumeur", S: "x est sportif" },
      attendue: "∀x(¬Fx → Sx)",
      explication: "Sa contraposée complète est « Tout non-sportif est fumeur » : $∀x(¬Sx → Fx)$.",
    },
    {
      id: "i37",
      niveau: 5,
      notions: ["enchainement", "conversion-accident"],
      type: "vraifaux",
      affirmation: "Au point de vue traditionnel, de « Aucun S n'est P » on peut conclure « Quelque P n'est pas S », mais cela suppose que P n'est pas vide.",
      juste: true,
      pourquoi: "C'est la conversion par accident de E. Si P est vide, « Quelque P n'est pas S » est fausse alors que l'universelle négative est vraie ; au traditionnel, on exclut ce cas.",
    },
    {
      id: "i38",
      niveau: 2,
      notions: ["equivalence-conversion"],
      type: "vraifaux",
      affirmation: "La conversion simple de E (« Aucun S n'est P » donne « Aucun P n'est S ») est une équivalence.",
      juste: true,
      pourquoi: "La converse entraîne à son tour la proposition de départ : dans les deux sens, on dit seulement qu'aucun individu n'est à la fois dans S et dans P.",
    },
    {
      id: "i39",
      niveau: 3,
      notions: ["equivalence-conversion", "conversion-accident"],
      type: "qcm",
      question: "Laquelle de ces conversions n'est PAS une équivalence ?",
      options: [
        { t: "De « Tout chien est mammifère » à « Quelque mammifère est chien ».", juste: true, pourquoi: "On ne peut pas revenir de la particulière à l'universelle. De plus, l'inférence suppose que le sujet n'est pas vide." },
        { t: "De « Quelque philosophe est poète » à « Quelque poète est philosophe ».", pourquoi: "I se convertit simplement : c'est une équivalence." },
        { t: "De « Aucun reptile n'est mammifère » à « Aucun mammifère n'est reptile ».", pourquoi: "E se convertit simplement : c'est une équivalence." },
      ],
    },
    {
      id: "i40",
      niveau: 4,
      notions: ["sujet-vide", "conversion-accident"],
      type: "validite",
      premisses: ["∀x(Trois(x) → Nul(x))"],
      conclusion: "∃x(Trois(x) ∧ Nul(x))",
      consigne: "Trois(x) : « x est un entier dont le carré vaut 3 ». On convertit par accident sans prémisse d'existence : valide ou non ?",
    },
    {
      id: "i41",
      niveau: 4,
      notions: ["sujet-vide", "conversion-accident"],
      type: "validite",
      premisses: ["∀x(Trois(x) → Nul(x))", "∃x Trois(x)"],
      conclusion: "∃x(Trois(x) ∧ Nul(x))",
      consigne: "On ajoute la prémisse d'existence « il y a un entier dont le carré vaut 3 » : valide ou non ?",
    },
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
