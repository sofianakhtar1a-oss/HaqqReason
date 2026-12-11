import type { Chapitre } from "../types";
import type { Syllogisme, TypeCat } from "../types-termes";

/** Le syllogisme d'un mode et d'une figure ; S, P, M sont le mineur, le majeur et le moyen terme. */
const syl = (mode: string, figure: 1 | 2 | 3 | 4, S: string, P: string, M: string): Syllogisme => {
  const [a, b, c] = mode.split("") as TypeCat[];
  return {
    majeure: figure === 1 || figure === 3 ? { type: a, sujet: M, predicat: P } : { type: a, sujet: P, predicat: M },
    mineure: figure === 1 || figure === 2 ? { type: b, sujet: S, predicat: M } : { type: b, sujet: M, predicat: S },
    conclusion: { type: c, sujet: S, predicat: P },
  };
};

export const reduction: Chapitre = {
  id: "reduction",
  titre: "La réduction à la première figure",
  resume: "Les syllogismes parfaits d'Aristote, la manière de ramener les autres à la première figure, et la clé des noms latins (Barbara, Camestres, Baroco…).",
  notions: [
    { id: "parfait", nom: "Syllogismes parfaits et imparfaits ; dictum de omni et de nullo" },
    { id: "premiere", nom: "Les quatre modes de la première figure" },
    { id: "conversions", nom: "Les conversions utiles à la réduction" },
    { id: "catalogue", nom: "Le catalogue des réductions, mode par mode" },
    { id: "directe", nom: "Réduction directe : conversion et transposition des prémisses" },
    { id: "absurde", nom: "Réduction par l'absurde (Baroco, Bocardo)" },
    { id: "initiale", nom: "L'initiale du nom : le mode visé" },
    { id: "lettres", nom: "Les lettres s, p, m, c et les voyelles du nom" },
    { id: "quatrieme", nom: "La quatrième figure et les modes indirects" },
    { id: "portee", nom: "Portée de la réduction ; la conversion par accident et l'existence" },
    { id: "fleche-reduction", nom: "La flèche « → » des réductions (se réduit à)" },
    { id: "principe-conversion", nom: "Le principe de conversion d'un syllogisme" },
    { id: "absurde-aristote", nom: "La démonstration par l'impossible chez Aristote" },
    { id: "reduction-existence", nom: "L'absurde qui cache l'existence : Darapti" },
  ],
  sections: [
    {
      id: "parfaits",
      titre: "Les syllogismes parfaits d'Aristote",
      blocs: [
        {
          b: "p",
          t: "Dans les chapitres précédents, tu as appris à reconnaître la figure, le mode et la validité d'un syllogisme, et à lire leurs noms latins. Ce chapitre répond à une question plus ancienne : **pourquoi** ces syllogismes sont-ils valides, et tous le sont-ils de la même façon ? Aristote (IVᵉ siècle avant notre ère) y répond dans les *Premiers Analytiques* en distinguant deux sortes de syllogismes, et en montrant comment les uns se ramènent aux autres.",
        },
        {
          b: "def",
          titre: "syllogisme parfait et imparfait",
          t: [
            "Pour Aristote, le syllogisme est un discours où la conclusion résulte nécessairement des données (définition vue au chapitre « Le syllogisme catégorique »). Il distingue deux sortes de syllogismes selon l'évidence de cette nécessité.",
            "Un syllogisme est **parfait** (*teleios*) quand il n'a besoin de rien d'autre que ce qui est posé dans les prémisses pour que la nécessité de la conclusion apparaisse. Il est **imparfait** quand il a besoin d'un ou de plusieurs ajouts, qui résultent bien des termes posés mais n'ont pas été énoncés comme prémisses.",
          ],
        },
        {
          b: "p",
          t: "Les syllogismes parfaits sont les quatre modes de la **première figure**, celle où le moyen terme est sujet dans la majeure et prédicat dans la mineure. Leur évidence tient à ce que la prémisse majeure énonce une règle générale, et que la mineure y range un cas : c'est le principe que la tradition appelle *dictum de omni et de nullo*.",
        },
        {
          b: "p",
          t: "Le **dictum de omni et de nullo**, vu au chapitre « Le syllogisme catégorique », est le fondement de cette évidence. Aristote l'énonce à propos de l'expression « être affirmé de tout » : un terme est affirmé de *tout* un autre quand on ne peut trouver aucun cas du second dont le premier ne soit pas dit ; pour « de nul », de même avec la négation (*Premiers Analytiques* I, 1). La première figure n'est que l'application de ce principe à un cas particulier.",
        },
        {
          b: "syllogisme",
          syllogisme: syl("AAA", 1, "Grec", "mortel", "homme"),
          titre: "Barbara, parfait",
          legende: "Tout ce qui est dit de tous les hommes est dit de chaque Grec, puisque les Grecs sont des hommes : la conclusion se voit sans rien ajouter.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Barbara (AAA)", t: "Tout M est P ; tout S est M ; donc tout S est P. Le cas général : un universel affirmatif se transmet." },
            { titre: "Celarent (EAE)", t: "Aucun M n'est P ; tout S est M ; donc aucun S n'est P. La version négative de Barbara." },
            { titre: "Darii (AII)", t: "Tout M est P ; quelque S est M ; donc quelque S est P. La mineure ne porte que sur une partie de S." },
            { titre: "Ferio (EIO)", t: "Aucun M n'est P ; quelque S est M ; donc quelque S n'est pas P. La version négative de Darii." },
          ],
        },
        {
          b: "rem",
          titre: "ce qu'Aristote écrit vraiment",
          t: "Aristote ne donne pas de noms à ses modes et note les termes par des lettres (A, B, Γ), avec le prédicat en premier (voir le chapitre « Les propositions catégoriques »). Les noms *Barbara*, *Celarent*… sont une invention médiévale, qui vient bien plus tard (voir plus bas). Quand on lit Aristote, on doit donc renverser l'ordre habituel des termes.",
        },
        {
          b: "p",
          t: "Aristote traite trois figures. Les modes de la deuxième et de la troisième ne sont pas parfaits : leur validité se constate, mais elle ne saute pas aux yeux. Il les **complète** (*teleioun*) en montrant qu'ils se ramènent aux modes parfaits. C'est la **réduction**.",
        },
        {
          b: "retenir",
          t: [
            "Parfait : la nécessité de la conclusion apparaît sans rien ajouter aux prémisses. Imparfait : il faut un ajout, tiré des termes posés.",
            "Les syllogismes parfaits d'Aristote sont les quatre modes de la première figure, justifiés par le dictum de omni et de nullo.",
            "Réduire un mode imparfait, c'est montrer qu'il revient à un mode parfait.",
          ],
        },
      ],
    },
    {
      id: "imparfaits",
      titre: "Les syllogismes imparfaits et la quatrième figure",
      blocs: [
        {
          b: "p",
          t: "Voici ce qu'Aristote admet, figure par figure. Les noms entre parenthèses sont ceux de la tradition ; lis-les comme des étiquettes commodes, pas comme du vocabulaire d'Aristote.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Deuxième figure (*Premiers Analytiques* I, 5)", t: "Le moyen est prédicat dans les deux prémisses. Quatre modes : Cesare, Camestres, Festino, Baroco. Une prémisse au moins est négative et la conclusion est toujours négative." },
            { titre: "Troisième figure (I, 6)", t: "Le moyen est sujet dans les deux prémisses. Six modes : Darapti, Felapton, Disamis, Datisi, Bocardo, Ferison. La conclusion est toujours particulière." },
            { titre: "Quatrième figure", t: "Le moyen est prédicat de la majeure et sujet de la mineure. Aristote ne la distingue pas : il connaît ces raisonnements, mais comme des conclusions « renversées » de la première figure. La tradition y range Bramantip, Camenes, Dimaris, Fesapo, Fresison." },
          ],
        },
        {
          b: "rem",
          titre: "la quatrième figure",
          t: "Son histoire (les « modes indirects » de Théophraste et d'Eudème, la tradition douteuse qui l'attribue à Galien) est racontée au chapitre sur le syllogisme catégorique. Retiens ici sa place dans la réduction : un mode de la quatrième figure se ramène à la première en **transposant** les prémisses et en **convertissant** la conclusion, ce qui revient à lire à l'envers un mode indirect d'Aristote. Les logiciens modernes la trouvent redondante : elle ne dit rien que la première figure, avec une conclusion convertie, ne dise déjà.",
        },
        {
          b: "p",
          t: "Aristote compte donc **quatorze** modes dans ses trois figures : 4 + 4 + 6. Sa liste comprend Darapti et Felapton, qui ne sont valides en logique moderne que sous une hypothèse d'existence (voir plus bas, puis le chapitre « La syllogistique dans la logique moderne »). Cinq modes obtenus en affaiblissant simplement la conclusion d'un mode universel (Barbari, Celaront, Cesaro, Camestros, Calemos) ne figurent pas dans sa liste : ce ne sont que des conséquences immédiates de modes déjà admis.",
        },
        {
          b: "syllogisme",
          syllogisme: syl("EAE", 2, "chat", "oiseau", "mammifère"),
          titre: "Cesare, imparfait",
          legende: "La validité n'est pas immédiate : on ne voit pas d'abord que la conclusion « sort » des prémisses. Il faut transformer la majeure pour retrouver Celarent.",
        },
      ],
    },
    {
      id: "directe",
      titre: "La réduction directe",
      blocs: [
        {
          b: "p",
          t: "La première méthode d'Aristote est la **réduction directe**, qui repose sur la *conversion* (*antistrophè*) des propositions : on transforme les prémisses, selon des règles de conversion dont la validité est déjà établie (il les démontre en *Premiers Analytiques* I, 2), jusqu'à obtenir un syllogisme parfait qui a la même conclusion (ou une conclusion que l'on convertit à son tour).",
        },
        {
          b: "def",
          titre: "les deux outils de la réduction directe",
          t: [
            "**La conversion** d'une prémisse : on échange son sujet et son prédicat. Elle est simple pour E et I, par accident pour A (A donne I, « tout A est B » donne « quelque B est A »), et impossible pour O. Les preuves sont au chapitre « Les inférences immédiates ».",
            "**La transposition** des prémisses (la *mutation*) : on échange la majeure et la mineure. On l'utilise quand, après conversion, l'ancienne mineure contient maintenant le terme majeur.",
          ],
        },
        {
          b: "ex",
          titre: "réduire Festino",
          t: [
            "Festino (deuxième figure, EIO) : *Aucun P n'est M ; quelque S est M ; donc quelque S n'est pas P*.",
            "On convertit simplement la majeure : *Aucun M n'est P*. On garde la mineure *Quelque S est M*. On lit alors la première figure, avec le moyen terme M sujet de la majeure et prédicat de la mineure : c'est **Ferio**, qui conclut *Quelque S n'est pas P*, la conclusion de Festino. Aucune conversion de la conclusion n'est nécessaire.",
          ],
        },
        {
          b: "ex",
          titre: "réduire Camestres",
          t: [
            "Camestres (deuxième figure, AEE) : *Tout P est M ; aucun S n'est M ; donc aucun S n'est P*.",
            "On convertit simplement la mineure : *Aucun M n'est S*. On transpose les prémisses : *Aucun M n'est S* devient la majeure et *Tout P est M* la mineure. C'est **Celarent**, qui conclut *Aucun P n'est S*. On convertit simplement cette conclusion : *Aucun S n'est P*, c'est la conclusion de Camestres.",
          ],
        },
        {
          b: "p",
          t: "Deux sources de confusion fréquentes. D'abord, la transposition est licite parce que l'ordre des prémisses ne change rien à leur validité ; elle n'est utile que pour remettre le terme majeur dans la majeure. Ensuite, quand on convertit la **conclusion**, on la convertit « à l'envers » : le syllogisme réduit prouve la proposition convertie, d'où l'on retrouve la conclusion d'origine en la convertissant à nouveau.",
        },
        {
          b: "ex",
          titre: "réduire Darapti",
          t: [
            "Darapti (troisième figure, AAI) : *Tout M est P ; tout M est S ; donc quelque S est P*.",
            "On convertit la mineure par accident : *Quelque S est M*. Avec la majeure *Tout M est P*, on lit **Darii**, qui conclut *Quelque S est P*. La réduction a utilisé une conversion par accident : nous verrons plus bas ce que cela suppose.",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: syl("IAI", 3, "penseur", "poète", "philosophe"),
          titre: "Disamis",
          legende: "Pour Disamis, on convertit simplement la majeure, on transpose les prémisses (on obtient Darii) et on convertit simplement la conclusion.",
        },
      ],
    },
    {
      id: "absurde",
      titre: "La réduction par l'absurde",
      blocs: [
        {
          b: "p",
          t: "Deux modes résistent à la conversion : **Baroco** (deuxième figure, AOO) et **Bocardo** (troisième figure, OAO). Dans les deux, une prémisse est une proposition O, qu'on ne peut pas convertir : sa conversion simple est invalide, et elle n'a pas de conversion par accident. Aristote les complète donc autrement, par la **réduction à l'impossible** (*apagôgè eis to adunaton*).",
        },
        {
          b: "def",
          titre: "réduction par l'absurde",
          t: [
            "On suppose que les prémisses du mode à réduire sont vraies et que sa conclusion est fausse. La contradictoire de la conclusion est alors vraie. On la prend comme prémisse, à la place de la prémisse qui porte le O, avec l'autre prémisse : on obtient un syllogisme **parfait** (de la première figure).",
            "Sa conclusion contredit la prémisse qu'on a mise de côté, et que l'on sait vraie. C'est absurde : l'hypothèse (conclusion fausse) est donc impossible, et la conclusion du mode est vraie.",
          ],
        },
        {
          b: "def",
          titre: "démonstration par l'impossible (Aristote)",
          t: [
            "Aristote (*Premiers Analytiques* II, 11) dit qu'un raisonnement montre **par l'impossible** quand on pose la contradictoire de la conclusion et qu'on lui ajoute une autre prémisse. Il diffère de la démonstration directe (II, 14) : dans celle-ci, on tire la conclusion de prémisses admises ; dans l'autre, on présume nécessairement la conclusion niée, pour aboutir à un énoncé reconnu faux.",
            "La contradiction vise la position elle-même dans la réfutation dialectique, seulement une conséquence dans la réduction (voir le chapitre « La dialectique d'Aristote : endoxe, problème, instruments » pour la stratégie qui choisit l'une ou l'autre).",
          ],
        },
        {
          b: "thm",
          nom: "Principe de conversion d'un syllogisme",
          t: "Si deux prémisses $P₁$, $P₂$ entraînent une conclusion $C$, alors $P₁$ et la contradictoire de $C$ entraînent la contradictoire de $P₂$ (et de même en échangeant les rôles de $P₁$ et de $P₂$).",
          preuve: [
            "Supposons $P₁$ vraie et la contradictoire de $C$ vraie (donc $C$ fausse). Si $P₂$ était vraie, $P₁$ et $P₂$ entraîneraient $C$ : $C$ serait vraie, ce qui est exclu. Donc $P₂$ est fausse, c'est-à-dire que sa contradictoire est vraie.",
            "C'est la contraposition de la conséquence : si l'antécédent amène le conséquent, nier le conséquent amène à nier l'antécédent (le rouge entraîne le coloré, donc ce qui n'est pas coloré n'est pas rouge). Pour un argument, de la destruction de la conclusion on passe à la destruction d'au moins une prémisse. C'est le fondement de la réduction de Baroco et de Bocardo, et des vérifications de la tradition.",
          ],
        },
        {
          b: "ex",
          titre: "réduire Baroco",
          t: [
            "Baroco (AOO) : *Tout P est M ; quelque S n'est pas M ; donc quelque S n'est pas P*.",
            "Supposons la conclusion fausse. Sa contradictoire est vraie : *Tout S est P*. Prenons-la avec la majeure *Tout P est M* : c'est **Barbara** (*Tout P est M ; tout S est P ; donc tout S est M*). La conclusion *Tout S est M* contredit la mineure de Baroco, *Quelque S n'est pas M*, qui est vraie par hypothèse. Absurde : la conclusion de Baroco est vraie.",
          ],
        },
        {
          b: "ex",
          titre: "réduire Bocardo",
          t: [
            "Bocardo (OAO) : *Quelque M n'est pas P ; tout M est S ; donc quelque S n'est pas P*.",
            "Supposons la conclusion fausse : *Tout S est P*. Plaçons-la en majeure, avec la mineure de Bocardo *Tout M est S* : on obtient par **Barbara** (*Tout S est P ; tout M est S ; donc tout M est P*) la conclusion *Tout M est P*. Cette conclusion contredit la majeure de Bocardo, *Quelque M n'est pas P*. Absurde, donc la conclusion est vraie.",
          ],
        },
        {
          b: "ex",
          titre: "Baroco avec des termes",
          t: [
            "Tout plaisir sain est un bien ; certain plaisir n'est pas un bien ; donc certain plaisir n'est pas sain. Supposons la conclusion fausse : tout plaisir est sain. Avec la majeure (tout plaisir sain est un bien), Barbara donne : tout plaisir est un bien, qui contredit la mineure.",
            "On voit l'intérêt de la démarche : la rigueur de Baroco, dont la mineure est une négative particulière en deuxième figure, ne saute pas aux yeux ; celle de la déduction en Barbara, à prémisses universelles affirmatives, si.",
          ],
        },
        {
          b: "ex",
          titre: "une réduction à l'absurde qui exige l'existence : Darapti",
          t: [
            "Darapti (troisième figure, AAI) : *Tout M est P ; tout M est S ; donc quelque S est P*. Supposons la conclusion fausse : *Nul S n'est P*. Avec la mineure *Tout M est S*, Celarent donne *Nul M n'est P*. Cette conclusion contredit la majeure *Tout M est P*.",
            "La contradiction n'est pourtant acquise que si M n'est pas vide : *Tout M est P* et *Nul M n'est P* sont des **contraires**, non des contradictoires, et elles sont vraies ensemble quand M est vide. La preuve par l'absurde cache donc l'hypothèse d'existence : c'est pourquoi Darapti est valide dans la tradition (termes non vides) et invalide en logique moderne.",
          ],
        },
        {
          b: "piege",
          titre: "l'absurde n'est pas un raisonnement circulaire",
          t: "On ne démontre pas la conclusion en la supposant : on suppose sa **contradictoire** et on en tire une contradiction avec une prémisse. La réduction par l'absurde est un raisonnement tout à fait légitime en logique classique ; elle reste cependant plus « lourde » que la conversion, et c'est pourquoi on y a recours seulement quand la conversion ne suffit pas.",
        },
        {
          b: "rem",
          titre: "réduire Baroco et Bocardo sans l'absurde",
          t: "Si l'on admet les termes négatifs et l'obversion, on évite l'absurde. **Baroco** : on contrapose la majeure (*Tout non-M est non-P*) et on obverse la mineure (*Quelque S est non-M*) ; **Darii** donne *Quelque S est non-P*, c'est-à-dire *Quelque S n'est pas P*. **Bocardo** : on obverse la majeure (*Quelque M est non-P*) et, avec *Tout M est S*, on lit **Disamis**, qui conclut *Quelque S est non-P*. Ce détour exige d'admettre « non-P » comme un terme ; la tradition lui a préféré la lettre c.",
        },
        {
          b: "rem",
          titre: "d'autres voies chez Aristote",
          t: "Aristote connaît aussi l'**ekthesis** (« exposition ») : on pose un individu, ou une partie déterminée du terme, qui vérifie les prémisses, et on lit la conclusion sur lui. Il l'emploie pour établir plusieurs modes de la troisième figure, et il en donne une seconde preuve de Bocardo, à côté de la réduction à l'impossible. Il s'en sert aussi pour prouver qu'un mode n'est **pas** concluant : en isolant deux cas contenus dans un terme, il montre que les mêmes prémisses admettent deux conclusions contraires (voir le chapitre « Les règles et les noms des modes », section « Tester un syllogisme »). L'ecthèse est ainsi à la fois outil de démonstration et outil de réfutation. Il montre enfin (*Premiers Analytiques* I, 7) que tout syllogisme peut se ramener à l'un des deux modes universels de la première figure, Barbara et Celarent : Darii et Ferio eux-mêmes se réduisent à eux par l'absurde.",
        },
      ],
    },
    {
      id: "cle",
      titre: "La clé des noms latins",
      blocs: [
        {
          b: "p",
          t: "Les noms de modes ne sont pas des étiquettes arbitraires : ils contiennent le mode d'emploi de leur propre réduction. Le chapitre « Les règles et les noms des modes » en donne le vers, l'origine médiévale (XIIIᵉ siècle) et le décodage des voyelles et de l'initiale. Rappel : les trois voyelles sont le mode ; l'initiale B, C, D ou F désigne le mode **parfait** de la première figure auquel on veut revenir (Barbara, Celarent, Darii, Ferio). Ici, nous mettons les **consonnes** au travail.",
        },
        {
          b: "def",
          titre: "les consonnes s, p, m, c",
          t: [
            "Placées après une voyelle, les consonnes **s, p, m, c** donnent les opérations à effectuer ; toutes les autres lettres (r, t, n, l, b, d…) ne servent qu'à faire un mot qui se prononce.",
            "**s** (*simpliciter*) : conversion simple de la proposition dont la voyelle précède. **p** (*per accidens*) : conversion par accident de cette proposition (A donne I, E donne O). **m** (*mutatio*) : transposition des deux prémisses. **c** (*per contradictionem*) : réduction par l'absurde.",
          ],
        },
        {
          b: "p",
          t: "Pour s, p et c, la position de la lettre indique sur quelle proposition elle opère : après la première voyelle, la majeure ; après la deuxième, la mineure ; après la troisième, la conclusion. La lettre **m** fait exception : elle concerne les deux prémisses à la fois, quelle que soit sa place. Une lettre qui suit la troisième voyelle s'applique à la conclusion du syllogisme réduit, qu'on doit convertir pour retrouver celle du mode de départ. L'ordre des lettres dans le nom n'est pas celui des opérations : on convertit d'abord les prémisses, on les transpose s'il y a un m, on lit le syllogisme parfait, puis on convertit la conclusion s'il le faut.",
        },
        {
          b: "ex",
          titre: "lire Camestres",
          t: "C-a-**m**-e-**s**-t-r-e-**s** : la majeure est A, la mineure E, la conclusion E (AEE) ; l'initiale C vise **Celarent** ; la lettre *m* commande de transposer les prémisses ; le premier *s* (après la mineure) de convertir simplement la mineure ; le dernier *s* (après la conclusion) de convertir simplement la conclusion obtenue. C'est exactement la réduction décrite plus haut.",
        },
        {
          b: "ex",
          titre: "lire Bramantip",
          t: "B-r-a-**m**-a-n-t-i-**p** : la majeure est A, la mineure A, la conclusion I ; l'initiale B vise **Barbara** ; *m* commande de transposer, et le *p* final (après la conclusion) commande de convertir **par accident** la conclusion. En effet, transposées, les prémisses *Tout M est S ; tout P est M* donnent par Barbara *Tout P est S*, qu'on ne peut convertir que par accident : *Quelque S est P*.",
        },
        {
          b: "ex",
          titre: "lire Baroco et Bocardo",
          t: "Baroco et Bocardo portent un **c** : c'est la signature de l'absurde. Dans Baro**c**o, le *c* suit la deuxième voyelle (o) : on écarte la mineure. Dans Bo**c**ardo, il suit la première (o) : on écarte la majeure. Les deux visent Barbara (initiale B).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Vers Barbara (B)", t: "Barbari (déjà de la première figure), Baroco, Bocardo, Bramantip." },
            { titre: "Vers Celarent (C)", t: "Celaront, Cesare, Camestres, Cesaro, Camestros, Camenes, Calemos." },
            { titre: "Vers Darii (D)", t: "Darapti, Disamis, Datisi, Dimaris." },
            { titre: "Vers Ferio (F)", t: "Felapton, Ferison, Festino, Fesapo, Fresison." },
          ],
        },
        {
          b: "piege",
          titre: "les noms n'ont pas tous des lettres",
          t: "Barbari, Celaront, Cesaro, Camestros… ne contiennent pas toujours toutes les opérations qu'on attendrait : un mode **subalterné** conclut une particulière là où le mode universel dont il dérive conclut une universelle, et ce passage de l'universelle à la particulière (la subalternation) n'est pas codé par une lettre. Quand tu réduis un mode subalterné, il faut penser à cette dernière étape.",
        },
      ],
    },
    {
      id: "catalogue",
      titre: "Le catalogue des réductions",
      blocs: [
        {
          b: "p",
          t: "Voici, mode par mode, ce que commande chaque nom (le moteur du site a vérifié que chacune de ces réductions aboutit bien au mode visé). « Conclusion » désigne la conclusion du syllogisme réduit, qu'on reconvertit. Dans cette liste, la flèche « → » se lit « se réduit à » : ce n'est ni le connecteur de l'implication, ni la conséquence ⊨, mais le passage d'un mode imparfait au mode parfait de la première figure qui le remplace.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Deuxième figure", t: "**Cesare** → Celarent : s sur la majeure. **Camestres** → Celarent : m, s sur la mineure, s sur la conclusion. **Festino** → Ferio : s sur la majeure. **Baroco** → Barbara : absurde (on écarte la mineure). **Cesaro** → Celarent : comme Cesare, puis subalternation de la conclusion. **Camestros** → Celarent : comme Camestres, puis subalternation." },
            { titre: "Troisième figure", t: "**Darapti** → Darii : p sur la mineure. **Felapton** → Ferio : p sur la mineure. **Disamis** → Darii : s sur la majeure, m, s sur la conclusion. **Datisi** → Darii : s sur la mineure. **Ferison** → Ferio : s sur la mineure. **Bocardo** → Barbara : absurde (on écarte la majeure)." },
            { titre: "Quatrième figure", t: "**Bramantip** → Barbara : m, p sur la conclusion. **Camenes** → Celarent : m, s sur la conclusion. **Dimaris** → Darii : m, s sur la conclusion. **Fesapo** → Ferio : s sur la majeure, p sur la mineure. **Fresison** → Ferio : s sur la majeure, s sur la mineure. **Calemos** → Celarent : m, s sur la conclusion, puis subalternation." },
          ],
        },
        {
          b: "p",
          t: "Seuls Baroco et Bocardo échappent à toute conversion : c'est la seule raison pour laquelle ils portent un c. Les neuf modes affaiblis, eux, exigent en plus une subalternation que le nom ne code pas (voir plus haut).",
        },
      ],
    },
    {
      id: "portee",
      titre: "Portée de la réduction",
      blocs: [
        {
          b: "p",
          t: "À quoi sert la réduction ? À deux choses. Pour Aristote et ses successeurs, elle **fonde** la syllogistique : tous les modes valides découlent d'un petit nombre de modes évidents (Barbara et Celarent, dans le meilleur des cas), et de règles de conversion. C'est la première *axiomatisation* de la logique, c'est-à-dire sa présentation à partir de principes évidents et de règles de passage, sur laquelle les logiciens modernes se sont appuyés (voir le chapitre « La syllogistique dans la logique moderne »).",
        },
        {
          b: "p",
          t: "Pour nous, elle a une seconde vertu : elle **explique d'où vient l'import existentiel**. Regarde les noms qui contiennent un *p* : Darapti, Felapton, Fesapo, Bramantip. Ils font tous appel à une conversion par accident, qui passe d'un « tout A est B » à un « quelque B est A » et suppose donc qu'il y a des A. Les logiciens modernes refusent cette hypothèse : un mode dont la réduction passe par *p* n'est valide qu'avec une prémisse d'existence supplémentaire. La réduction montre ainsi *où* l'existence s'invite dans le raisonnement.",
        },
        {
          b: "rem",
          titre: "une réserve",
          t: "La liste des modes dits « affaiblis » (neuf au total, voir le chapitre « Les règles et les noms des modes ») inclut aussi des modes comme Cesaro et Camestros, dont le nom ne contient pas de *p* : ils sont déduits d'un mode universel de leur figure par subalternation, et c'est cette subalternation, non une lettre, qui exige l'existence. La règle « les modes qui contiennent p exigent l'existence » est vraie, mais elle ne couvre pas tous les modes affaiblis.",
        },
        {
          b: "rem",
          titre: "du sens à l'écriture : syntaxe et sémantique",
          t: "La conversion et l'absurde sont justifiées au départ par le sens : on a vu pourquoi E se convertit, pourquoi une conclusion fausse contredit une prémisse. Mais quand on s'en sert pour démontrer Camestres ou Bocardo, on les applique comme des règles d'écriture, sans plus regarder ce que signifient « chien » ou « mammifère ». C'est la même articulation que celle de la distributivité en algèbre : possibilité établie par le sens, emploi mécanique, puis vérification de l'accord avec le sens (voir le chapitre « Les inférences immédiates », section sur la conversion).",
        },
        {
          b: "histoire",
          titre: "l'absurde poussé à l'extrême : Saccheri",
          t: "Le jésuite Giovanni Girolamo Saccheri (1667-1733) fait de la *consequentia mirabilis* (si la négation d'une proposition entraîne cette proposition elle-même, on conclut cette proposition : $(¬P → P) → P$) un principe de démonstration, dans sa *Logica demonstrativa* (Turin, 1697). Sur le même modèle, il tente de prouver le postulat des parallèles en niant celui-ci pour y chercher une contradiction. La loi se trouve dans le chapitre « Tautologies, contradictions, contingences » de la logique propositionnelle ; Saccheri est aussi présenté dans le chapitre « Port-Royal, Leibniz et Boole ».",
        },
        {
          b: "retenir",
          t: [
            "L'initiale du nom dit vers quel mode de la première figure on réduit (B, C, D, F).",
            "s : conversion simple ; p : conversion par accident ; m : transposition des prémisses ; c : absurde.",
            "Baroco et Bocardo, qui contiennent une proposition O, se réduisent seulement par l'absurde.",
            "Aristote compte 14 modes dans trois figures ; la quatrième figure et les noms latins sont postérieurs.",
            "La position de la consonne dit sur quelle proposition elle agit (après la 1re, 2e ou 3e voyelle) ; m concerne les deux prémisses.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "r1",
      niveau: 1,
      notions: ["parfait"],
      type: "vraifaux",
      affirmation: "Pour Aristote, un syllogisme parfait est un syllogisme qui n'a besoin de rien d'autre que ses prémisses pour que la nécessité de la conclusion apparaisse.",
      juste: true,
      pourquoi: "C'est la définition donnée dans les *Premiers Analytiques* (I, 1) : le syllogisme imparfait, lui, exige un ajout tiré des termes posés.",
    },
    {
      id: "r2",
      niveau: 1,
      notions: ["parfait", "premiere"],
      type: "qcm",
      question: "Quels sont les syllogismes parfaits d'Aristote ?",
      options: [
        { t: "Barbara, Celarent, Darii, Ferio", juste: true, pourquoi: "Ce sont les quatre modes de la première figure, justifiés par le dictum de omni et de nullo." },
        { t: "Cesare, Camestres, Festino, Baroco", pourquoi: "Ce sont les modes de la deuxième figure, imparfaits : on les complète en les ramenant à la première." },
        { t: "Darapti, Felapton, Disamis, Datisi", pourquoi: "Ce sont des modes de la troisième figure, également imparfaits." },
      ],
    },
    {
      id: "r3",
      niveau: 1,
      notions: ["premiere", "initiale"],
      type: "syllogisme",
      syllogisme: syl("AAA", 1, "chien", "mortel", "animal"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
    },
    {
      id: "r4",
      niveau: 1,
      notions: ["initiale"],
      type: "qcm",
      question: "Camestres commence par C. Vers quel mode parfait la réduction conduit-elle ?",
      options: [
        { t: "Celarent", juste: true, pourquoi: "L'initiale C désigne Celarent (de même B pour Barbara, D pour Darii, F pour Ferio)." },
        { t: "Barbara", pourquoi: "Barbara est visé par les noms qui commencent par B (Baroco, Bocardo, Bramantip)." },
        { t: "Darii", pourquoi: "Darii est visé par les noms qui commencent par D (Darapti, Disamis, Datisi, Dimaris)." },
      ],
    },
    {
      id: "r5",
      niveau: 2,
      notions: ["lettres"],
      type: "qcm",
      question: "Dans un nom de mode, que commande la lettre m ?",
      options: [
        { t: "Transposer la majeure et la mineure.", juste: true, pourquoi: "*m* vient de *mutatio* : on échange l'ordre des prémisses." },
        { t: "Convertir simplement la proposition qui précède.", pourquoi: "C'est le rôle de la lettre s (*simpliciter*)." },
        { t: "Raisonner par l'absurde.", pourquoi: "C'est le rôle de la lettre c (*per contradictionem*)." },
      ],
    },
    {
      id: "r6",
      niveau: 2,
      notions: ["lettres", "conversions"],
      type: "qcm",
      question: "Que signifie la lettre p dans Darapti ?",
      options: [
        { t: "Convertir par accident la mineure : « tout M est S » donne « quelque S est M ».", juste: true, pourquoi: "*p* suit la deuxième voyelle (la mineure) : on passe de A à I en échangeant les termes. On obtient Darii." },
        { t: "Convertir simplement la majeure.", pourquoi: "La conversion simple est commandée par s ; et ici la lettre suit la deuxième voyelle, donc elle porte sur la mineure." },
        { t: "Transposer les prémisses.", pourquoi: "La transposition est commandée par m, qui n'apparaît pas dans Darapti." },
      ],
    },
    {
      id: "r7",
      niveau: 2,
      notions: ["premiere", "initiale"],
      type: "syllogisme",
      syllogisme: syl("EAE", 1, "serpent", "mammifère", "reptile"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "nom"],
    },
    {
      id: "r8",
      niveau: 2,
      notions: ["directe", "initiale"],
      type: "syllogisme",
      syllogisme: syl("EAE", 2, "chat", "oiseau", "poilu"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
      indice: "Le moyen terme est prédicat dans les deux prémisses.",
    },
    {
      id: "r9",
      niveau: 2,
      notions: ["conversions"],
      type: "inference",
      nom: "conversion simple",
      proposition: { type: "E", sujet: "oiseau", predicat: "poilu" },
      pointDeVue: "booleen",
      consigne: "Voici la majeure de Cesare (« Aucun oiseau n'est poilu »). Effectue la conversion qui l'amène à Celarent.",
    },
    {
      id: "r10",
      niveau: 2,
      notions: ["conversions", "directe"],
      type: "vraifaux",
      affirmation: "On peut convertir simplement une proposition O (« quelque S n'est pas P ») pour réduire un syllogisme.",
      juste: false,
      pourquoi: "O ne se convertit pas : « quelque animal n'est pas un chat » ne donne pas « quelque chat n'est pas un animal ». C'est pour cela que Baroco et Bocardo, qui contiennent un O, se réduisent par l'absurde.",
    },
    {
      id: "r11",
      niveau: 2,
      notions: ["conversions", "portee"],
      type: "inference",
      nom: "conversion par accident",
      proposition: { type: "A", sujet: "carré", predicat: "rectangle" },
      pointDeVue: "traditionnel",
      consigne: "Convertis par accident « Tout carré est rectangle » : c'est l'opération que commande la lettre p.",
    },
    {
      id: "sy44",
      niveau: 2,
      notions: [
        "fleche-reduction"
      ],
      type: "qcm",
      question: "Dans le catalogue, « Cesare → Celarent » signifie :",
      options: [
        {
          t: "Cesare se réduit à Celarent : on ramène ce mode de la deuxième figure au mode parfait de la première.",
          juste: true,
          pourquoi: "La flèche indique le sens de la réduction, de l'imparfait vers le parfait."
        },
        {
          t: "Si Cesare est valide, alors Celarent est valide : la flèche est le connecteur de l'implication.",
          pourquoi: "Les deux modes sont valides ; la flèche ne relie pas deux formules, elle décrit une opération sur les modes."
        },
        {
          t: "Celarent a pour conséquence Cesare.",
          pourquoi: "Ce serait la conséquence ⊨, et dans le sens inverse ; ce n'est pas ce que dit la flèche."
        },
        {
          t: "Cesare et Celarent sont le même syllogisme.",
          pourquoi: "Ce sont deux modes différents, dans deux figures différentes ; la réduction les relie sans les identifier."
        }
      ]
    },
    {
      id: "r36",
      niveau: 2,
      notions: ["principe-conversion"],
      type: "qcm",
      question: "Si les prémisses P₁ et P₂ entraînent C, que peut-on affirmer de P₁ et de la contradictoire de C ?",
      options: [
        { t: "Elles entraînent la contradictoire de P₂.", juste: true, pourquoi: "Si P₂ était vraie, P₁ et P₂ donneraient C, contre l'hypothèse que C est fausse. C'est la contraposition de la conséquence." },
        { t: "Elles entraînent P₂.", pourquoi: "Ce serait l'inverse : on retire P₂ de la liste des prémisses vraies, on ne la déduit pas." },
        { t: "Elles n'entraînent rien : on ne peut pas raisonner sur une conclusion fausse.", pourquoi: "On le peut : c'est l'essence de la réduction à l'absurde." },
      ],
    },
    {
      id: "r12",
      niveau: 3,
      notions: ["directe", "lettres"],
      type: "qcm",
      question: "Pour réduire Festino (EIO) à Ferio, que faut-il faire ?",
      options: [
        { t: "Convertir simplement la majeure.", juste: true, pourquoi: "*Aucun P n'est M* devient *Aucun M n'est P* ; avec la mineure *Quelque S est M*, on lit Ferio, et la conclusion est déjà celle de Festino. Le nom l'indique : F-e-**s**-t-i-n-o, avec s après la première voyelle." },
        { t: "Convertir simplement la majeure, puis transposer les prémisses.", pourquoi: "Festino n'a pas de m : après la conversion, la majeure est déjà au bon endroit." },
        { t: "Raisonner par l'absurde.", pourquoi: "Festino n'a pas de c : la conversion suffit." },
      ],
    },
    {
      id: "r13",
      niveau: 3,
      notions: ["directe", "lettres"],
      type: "qcm",
      question: "Camestres s'écrit C-a-m-e-s-t-r-e-s. Quelles opérations commande son nom, dans l'ordre ?",
      options: [
        { t: "Transposer les prémisses, convertir simplement la mineure, convertir simplement la conclusion.", juste: true, pourquoi: "*m* (après la 1re voyelle) transpose ; le premier *s* (après la 2e voyelle) convertit la mineure ; le dernier *s* (après la 3e) convertit la conclusion du syllogisme réduit." },
        { t: "Convertir simplement la majeure, puis la mineure.", pourquoi: "Le premier *s* est précédé de la deuxième voyelle : il porte sur la mineure, pas sur la majeure." },
        { t: "Raisonner par l'absurde, puis convertir la conclusion.", pourquoi: "Il n'y a pas de c dans Camestres." },
      ],
    },
    {
      id: "r14",
      niveau: 3,
      notions: ["directe", "initiale"],
      type: "syllogisme",
      syllogisme: syl("IAI", 3, "enseignant", "savant", "chercheur"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
    },
    {
      id: "r15",
      niveau: 3,
      notions: ["quatrieme", "directe"],
      type: "syllogisme",
      syllogisme: syl("IAI", 4, "écrivain", "romancier", "poète"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
      indice: "Le moyen terme est prédicat de la majeure et sujet de la mineure.",
    },
    {
      id: "r16",
      niveau: 3,
      notions: ["absurde", "initiale"],
      type: "qcm",
      question: "Baroco (AOO) contient un c. Que signifie-t-il, et vers quel mode réduit-on ?",
      options: [
        { t: "Raisonner par l'absurde, vers Barbara.", juste: true, pourquoi: "L'initiale B vise Barbara ; le c, qui suit la deuxième voyelle, commande d'écarter la mineure (la proposition O) et de lui opposer la contradictoire de la conclusion." },
        { t: "Raisonner par l'absurde, vers Celarent.", pourquoi: "L'initiale de Baroco est B : le mode visé est Barbara." },
        { t: "Convertir par accident, vers Barbara.", pourquoi: "La conversion par accident est commandée par p, pas par c." },
      ],
    },
    {
      id: "r17",
      niveau: 3,
      notions: ["absurde", "conversions"],
      type: "qcm",
      question: "Pourquoi Baroco et Bocardo ne se réduisent-ils pas par simple conversion ?",
      options: [
        { t: "Ils contiennent une proposition O, qui ne se convertit pas.", juste: true, pourquoi: "La proposition O n'a ni conversion simple ni conversion par accident valide : on est obligé de passer par l'absurde." },
        { t: "Ils contiennent une proposition A, qui ne se convertit pas.", pourquoi: "A se convertit par accident, en I. Le problème vient de O." },
        { t: "Ils sont de la quatrième figure.", pourquoi: "Baroco est de la deuxième figure, Bocardo de la troisième." },
      ],
    },
    {
      id: "r18",
      niveau: 3,
      notions: ["absurde"],
      type: "syllogisme",
      syllogisme: syl("AOO", 2, "animal", "chat", "mammifère"),
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
    },
    {
      id: "sy45",
      niveau: 3,
      notions: [
        "fleche-reduction"
      ],
      type: "vraifaux",
      affirmation: "Dans le catalogue des réductions, la flèche « → » est le connecteur de l'implication de la logique propositionnelle.",
      juste: false,
      pourquoi: "Le connecteur → relie deux formules et se calcule par une table de vérité. La flèche du catalogue note l'opération « se réduit à » entre deux noms de modes : ce n'est pas une formule."
    },
    {
      id: "r37",
      niveau: 3,
      notions: ["principe-conversion"],
      type: "qcm",
      question: "Dans Barbara (« Tout M est P ; tout S est M ; donc tout S est P »), que donnent la majeure et la contradictoire de la conclusion ?",
      options: [
        { t: "La contradictoire de la mineure : « Quelque S n'est pas M ».", juste: true, pourquoi: "La contradictoire de la conclusion est « Quelque S n'est pas P ». Avec « Tout M est P », elle donne « Quelque S n'est pas M », contradictoire de la mineure : c'est Baroco, de la deuxième figure." },
        { t: "La contradictoire de la majeure : « Quelque M n'est pas P ».", pourquoi: "C'est ce qu'on obtient avec la mineure et la contradictoire de la conclusion, non avec la majeure." },
        { t: "La conclusion elle-même.", pourquoi: "La conclusion est la proposition qu'on a niée au départ." },
      ],
    },
    {
      id: "r31",
      niveau: 3,
      notions: ["absurde-aristote"],
      type: "vraifaux",
      affirmation: "Dans la démonstration par l'impossible, on présume nécessairement que la conclusion est niée, alors que dans la démonstration directe on part de prémisses admises.",
      juste: true,
      pourquoi: "C'est la différence que marque Aristote (*Premiers Analytiques* II, 11 et 14) : on pose la contradictoire de la conclusion et on lui ajoute une autre prémisse, jusqu'à un énoncé reconnu faux.",
    },
    {
      id: "r35",
      niveau: 3,
      notions: ["portee"],
      type: "vraifaux",
      affirmation: "Les règles de conversion et d'absurde sont justifiées par le sens, mais s'emploient ensuite comme des règles d'écriture, sans regarder ce que signifient les termes.",
      juste: true,
      pourquoi: "C'est l'articulation de la syntaxe et de la sémantique : la possibilité de ces traitements s'établit par le sens, leur emploi est mécanique, comme celui de la distributivité en algèbre.",
    },
    {
      id: "r19",
      niveau: 4,
      notions: ["lettres", "conversions", "portee"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces modes contiennent la lettre p, c'est-à-dire une conversion par accident ?",
      options: [
        { t: "Darapti", juste: true, pourquoi: "D-a-r-a-p-t-i : le p suit la deuxième voyelle, on convertit la mineure par accident." },
        { t: "Felapton", juste: true, pourquoi: "F-e-l-a-p-t-o : même chose, après la deuxième voyelle." },
        { t: "Bramantip", juste: true, pourquoi: "Le p final commande de convertir par accident la conclusion du syllogisme réduit." },
        { t: "Camestres", pourquoi: "Camestres n'a que des m et des s : ses conversions sont simples." },
        { t: "Baroco", pourquoi: "Baroco a un c (absurde), pas de p." },
      ],
    },
    {
      id: "r20",
      niveau: 4,
      notions: ["directe", "lettres"],
      type: "qcm",
      question: "Dimaris (IAI, quatrième figure) : D-i-m-a-r-i-s. Quelle réduction commande ce nom ?",
      options: [
        { t: "Transposer les prémisses, puis convertir simplement la conclusion, pour obtenir Darii.", juste: true, pourquoi: "*m* après la première voyelle : transposition ; *s* final : conversion simple de la conclusion. L'initiale D vise Darii." },
        { t: "Convertir simplement la majeure, puis la mineure, pour obtenir Darii.", pourquoi: "Il n'y a pas de s après les deux premières voyelles : seul le dernier s existe." },
        { t: "Raisonner par l'absurde pour obtenir Barbara.", pourquoi: "Il n'y a pas de c, et l'initiale D vise Darii." },
      ],
    },
    {
      id: "r21",
      niveau: 4,
      notions: ["quatrieme", "portee"],
      type: "syllogisme",
      syllogisme: syl("AAI", 4, "vertébré", "cheval", "mammifère"),
      pointDeVue: "traditionnel",
      demande: ["figure", "mode", "validite", "nom"],
    },
    {
      id: "r22",
      niveau: 4,
      notions: ["premiere", "portee"],
      type: "syllogisme",
      syllogisme: syl("AAA", 2, "cheval", "âne", "mammifère"),
      pointDeVue: "booleen",
      demande: ["figure", "validite", "regle"],
    },
    {
      id: "r23",
      niveau: 4,
      notions: ["portee", "conversions"],
      type: "syllogisme",
      syllogisme: syl("EAO", 3, "mammifère", "poisson", "dauphin"),
      pointDeVue: "traditionnel",
      demande: ["figure", "mode", "validite", "nom"],
    },
    {
      id: "r29",
      niveau: 4,
      notions: ["catalogue", "lettres"],
      type: "qcm",
      question: "Fresison (EIO, quatrième figure) : F-r-e-s-i-s-o-n. Que commande ce nom ?",
      options: [
        { t: "Convertir simplement la majeure et la mineure : on obtient Ferio.", juste: true, pourquoi: "Un *s* suit la première voyelle (majeure) et un autre la deuxième (mineure). Il n'y a pas de m : *Aucun M n'est P* et *Quelque S est M* donnent directement Ferio." },
        { t: "Transposer les prémisses, puis convertir la conclusion : on obtient Ferio.", pourquoi: "Il n'y a pas de m dans Fresison, et le dernier s n'est pas après la troisième voyelle." },
        { t: "Raisonner par l'absurde pour obtenir Barbara.", pourquoi: "Pas de c, et l'initiale F vise Ferio." },
      ],
    },
    {
      id: "r30",
      niveau: 4,
      notions: ["catalogue", "directe"],
      type: "vraifaux",
      affirmation: "Pour réduire Datisi (AII, troisième figure) à Darii, il suffit de convertir simplement la mineure.",
      juste: true,
      pourquoi: "*Tout M est P ; quelque M est S* : la mineure convertie donne *Quelque S est M*, et Darii conclut *Quelque S est P*, la conclusion de Datisi. Le nom l'indique : D-a-t-i-**s**-i, avec un seul s, après la deuxième voyelle.",
    },
    {
      id: "r32",
      niveau: 4,
      notions: ["absurde-aristote"],
      type: "qcm",
      question: "Chez Aristote, que vise la contradiction dans une réduction à l'absurde ?",
      options: [
        { t: "Seulement une conséquence de la position, non la position elle-même.", juste: true, pourquoi: "Dans la réfutation dialectique, la contradiction vise la position même ; dans la réduction, elle atteint une conséquence reconnue absurde." },
        { t: "La position elle-même, comme dans la réfutation.", pourquoi: "C'est la réfutation qui s'attaque directement à la position." },
        { t: "La conclusion, qui est toujours fausse.", pourquoi: "La conclusion est seulement supposée fausse pour le raisonnement : on l'établit en montrant qu'elle ne peut pas l'être." },
      ],
    },
    {
      id: "r33",
      niveau: 4,
      notions: ["reduction-existence"],
      type: "vraifaux",
      affirmation: "Dans la réduction de Darapti par l'absurde, « Tout M est P » et « Nul M n'est P » sont contradictoires : l'absurde est donc acquis sans condition.",
      juste: false,
      pourquoi: "Elles sont contraires : elles peuvent être vraies ensemble si M est vide. L'absurde n'est acquis qu'avec l'hypothèse que M n'est pas vide, d'où la validité de Darapti dans la tradition seulement.",
    },
    {
      id: "r24",
      niveau: 5,
      notions: ["portee", "parfait"],
      type: "qcm",
      question: "Que montre Aristote en *Premiers Analytiques* I, 7 ?",
      options: [
        { t: "Tout syllogisme peut être ramené à Barbara ou à Celarent, les deux modes universels de la première figure.", juste: true, pourquoi: "Darii et Ferio eux-mêmes se réduisent par l'absurde à ces deux modes : la syllogistique repose sur deux modes évidents et des règles de conversion." },
        { t: "Tout syllogisme est parfait.", pourquoi: "Faux : seuls les modes de la première figure le sont ; les autres sont complétés par réduction." },
        { t: "Il n'existe que quatre figures.", pourquoi: "Aristote ne reconnaît que trois figures ; la quatrième est une construction ultérieure." },
      ],
    },
    {
      id: "r25",
      niveau: 5,
      notions: ["portee", "quatrieme"],
      type: "nombre",
      question: "Combien de modes valides Aristote reconnaît-il dans ses trois figures (4 + 4 + 6) ?",
      reponse: 14,
      pourquoi: "Quatre en première figure, quatre en deuxième, six en troisième. Les modes de la quatrième figure et les modes obtenus par simple subalternation (Barbari, Celaront…) ne sont pas dans sa liste.",
    },
    {
      id: "r26",
      niveau: 5,
      notions: ["quatrieme", "initiale"],
      type: "vraifaux",
      affirmation: "Les noms Barbara, Celarent, Darii, Ferio… viennent d'Aristote lui-même.",
      juste: false,
      pourquoi: "Aristote note ses modes avec des lettres et des formules (« A appartient à tout B »). Les noms mnémotechniques sont médiévaux (XIIIᵉ siècle) ; la quatrième figure n'est pas non plus d'Aristote.",
    },
    {
      id: "r27",
      niveau: 5,
      notions: ["portee", "lettres"],
      type: "qcm",
      question: "Pourquoi la lettre p est-elle suspecte pour un logicien moderne ?",
      options: [
        { t: "Elle passe de « tout A est B » à « quelque B est A », ce qui suppose qu'il y a des A.", juste: true, pourquoi: "Si la classe A est vide, la première proposition est vraie (vide) et la seconde fausse : la conversion par accident n'est valide qu'avec une présupposition d'existence." },
        { t: "Elle introduit une négation.", pourquoi: "La conversion par accident ne change pas la qualité : elle garde le caractère affirmatif." },
        { t: "Elle n'est jamais valide, même avec des termes non vides.", pourquoi: "Avec des termes non vides, elle est valide : c'est l'hypothèse traditionnelle." },
      ],
    },
    {
      id: "r28",
      niveau: 5,
      notions: ["absurde", "portee"],
      type: "vraifaux",
      affirmation: "Dans la réduction de Baroco par l'absurde, on suppose la conclusion de Baroco et on en tire la mineure.",
      juste: false,
      pourquoi: "On suppose la **contradictoire** de la conclusion (« tout S est P »). Avec la majeure, elle donne par Barbara « tout S est M », qui contredit la mineure : on a donc une contradiction, et la conclusion de Baroco est vraie.",
    },
    {
      id: "r34",
      niveau: 5,
      notions: ["reduction-existence", "portee"],
      type: "qcm",
      question: "Pourquoi la réduction de Darapti par l'absurde ne le rend-elle pas valide en logique moderne ?",
      options: [
        { t: "Parce que la contradiction obtenue (entre contraires) suppose que le moyen terme n'est pas vide.", juste: true, pourquoi: "Si M est vide, « Tout M est P » est vraie, « Nul M n'est P » aussi, et il n'y a plus de contradiction." },
        { t: "Parce que Celarent est invalide.", pourquoi: "Celarent est valide aux deux points de vue ; ce n'est pas lui qui pose problème." },
        { t: "Parce que l'absurde n'est pas admis en logique moderne.", pourquoi: "La logique classique admet l'absurde ; c'est l'hypothèse d'existence cachée qui fait défaut." },
      ],
    },
  ],
};
