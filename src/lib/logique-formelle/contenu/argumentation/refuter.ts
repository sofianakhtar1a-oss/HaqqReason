import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const refuter: Chapitre = {
  id: "refuter",
  titre: "Réfuter et répondre aux objections",
  resume: "Comment mener les trois attaques : contre-exemple, réduction à l'absurde, réfutation par analogie logique, « l'argument prouve trop », distinguer, retourner l'argument, débusquer une prémisse cachée, contester la pertinence, dilemme et parades, charge de la preuve et ses renversements abusifs, principe de charité, concession, et la manière de répondre à une objection ; l'objection comme genre, les espèces d'autocontradiction, les trois types de réplique, la réfutation d'un ensemble d'hypothèses et la compréhension de l'adversaire.",
  notions: [
    { id: "cibler", nom: "Choisir sa cible : mener les trois attaques" },
    { id: "contre-exemple", nom: "Le contre-exemple" },
    { id: "absurde", nom: "La réduction à l'absurde" },
    { id: "analogie-logique", nom: "La réfutation par analogie logique" },
    { id: "prouve-trop", nom: "« L'argument prouve trop »" },
    { id: "distinguer", nom: "Distinguer : le distinguo" },
    { id: "retorsion", nom: "Retourner l'argument : la rétorsion" },
    { id: "cachee", nom: "Débusquer une prémisse cachée fausse" },
    { id: "pertinence", nom: "Contester la pertinence" },
    { id: "dilemme", nom: "Le dilemme et ses parades" },
    { id: "charge", nom: "La charge de la preuve" },
    { id: "renversement", nom: "Le renversement abusif de la charge de la preuve" },
    { id: "charite", nom: "Principe de charité : l'homme d'acier contre l'homme de paille" },
    { id: "concession", nom: "Concéder avec art" },
    { id: "repondre", nom: "Répondre à une objection : reformuler, situer, répondre, conclure" },
    { id: "objection", nom: "L'objection, genre dont la réfutation est une espèce ; la critique interne" },
    { id: "replique", nom: "Répliquer sans céder : les trois types de réplique" },
    { id: "comprendre", nom: "Comprendre avant de critiquer : vocabulaire, reconstruction, charité élargie" },
    { id: "differences", nom: "Réfuter une analogie ou une induction par les différences" },
    { id: "holisme", nom: "Duhem et Quine : réfuter un ensemble, hypothèses auxiliaires" },
  ],
  sections: [
    {
      id: "cible",
      titre: "Réfuter : que veut-on, et où attaquer ?",
      blocs: [
        {
          b: "p",
          t: "C'est le troisième cours pratique, après « Construire un argument » et « Évaluer un argument ». Le chapitre « La structure d'un argument » a défini les trois attaques (la **réfutation** de la conclusion, la **sape** d'une prémisse, la **coupure** du garant) : on les suppose connues. Ici, on apprend à **les mener**. Le mot « réfuter » prend deux sens : au sens étroit, c'est attaquer la **conclusion** ; au sens large, que ce chapitre emploie, c'est montrer qu'un argument ne doit pas être accepté, par n'importe laquelle des trois voies.",
        },
        {
          b: "h",
          t: "Trois objectifs, pas un seul",
        },
        {
          b: "cartes",
          items: [
            { titre: "Montrer que l'argument échoue", t: "« Ton argument n'établit pas ta conclusion. » Tu dis où il casse (une prémisse, un lien, un manque). Tu ne prétends rien sur la conclusion elle-même." },
            { titre: "Montrer que la conclusion est fausse", t: "« Ta conclusion est fausse. » Tu avances une raison de la thèse contraire, qui vaut indépendamment de son argument. Tu prends alors **toi-même** une charge à porter." },
            { titre: "Montrer que la conclusion est sans appui", t: "« Rien ne soutient ta conclusion, pour l'instant. » Tu suspends ton jugement : tu ne soutiens pas la thèse contraire." },
          ],
        },
        {
          b: "piege",
          titre: "réfuter l'argument n'est pas réfuter la thèse",
          t: "Un mauvais argument peut avoir une conclusion vraie. « Ce médicament marche, car ma voisine l'a pris et elle va mieux » est un mauvais argument ; il ne s'ensuit pas que le médicament ne marche pas. Conclure de l'échec d'un argument à la fausseté de sa conclusion est une faute qu'on appelle parfois le *sophisme du sophisme* (voir « Les sophismes : les reconnaître, y répondre »). Ne te laisse pas non plus la commettre en défendant ta propre thèse : si l'on te réfute, elle peut rester vraie.",
        },
        {
          b: "h",
          t: "L'objection : le genre dont la réfutation est une espèce",
        },
        {
          b: "def",
          titre: "objection",
          t: "Une **objection** est tout argument qui montre qu'une position ne satisfait pas l'une de ses **prétentions** : vérité, cohérence, précision, justification, complétude, adéquation aux observations. La définition, que propose Panis dans *La démonstration dialectique*, est large : on objecte à une théorie qu'elle est fausse, mais aussi qu'elle est incomplète, imprécise, mal justifiée ou insuffisante. La réfutation (montrer que la conclusion est fausse) n'est donc qu'**une** espèce d'objection. Aucun type de prétention n'est privilégié, sauf que la position doit rester rationnellement acceptable.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une réfutation", t: "La position est fausse, ou incompatible avec des observations : on a mesuré autre chose que ce qu'elle prédit. C'est l'espèce la plus connue, non la seule." },
            { titre: "Une incomplétude", t: "La position n'exploite pas toutes les possibilités de ses propres prémisses : elle s'arrête en chemin et laisse sans réponse des questions qu'elle pourrait traiter." },
            { titre: "Une insuffisance", t: "Elle est juste, voire complète, mais ne rend pas compte de tout ce dont elle prétend rendre compte. Le modèle standard de la physique des particules décrit trois des quatre interactions fondamentales, mais n'intègre pas la gravité : rapporté à l'ambition de tout décrire, il est insuffisant, sans être faux." },
            { titre: "Une justification indigente", t: "Le Yéti n'est pas réfuté ; mais on n'en a capturé aucun spécimen, et les témoignages sont vagues et contradictoires : la croyance est sans appui suffisant." },
            { titre: "Une imprécision", t: "Les prédictions d'un astrologue sont si approximatives qu'elles ne peuvent pas être mises à l'épreuve : elles satisfont à peine ce qu'elles prétendent. Le défaut de « scientificité » au sens de Popper (une position qui s'immunise contre la critique) est ainsi une objection pertinente." },
          ],
        },
        {
          b: "rem",
          titre: "objecter à un manque",
          t: "Une objection peut viser des propositions existantes, mais aussi un **manque de propositions** : on peut critiquer une position pour ce qu'elle ne dit pas (une question pertinente laissée sans réponse, une distinction qu'elle ne fait pas).",
        },
        {
          b: "def",
          titre: "critique interne",
          t: "Une objection solide est toujours, au sens large, une **critique interne** : elle ne se borne pas à opposer à une proposition une proposition contraire (cela, c'est une divergence, non une objection au sens strict) ; elle montre que la position ne tient pas ses **propres** promesses : contradictions internes, autocontradictions, lacunes de justification, contradictions avec ce que la position admet par ailleurs, inadéquation aux observations quand elle s'y engage. Avantage : inutile de traduire une théorie dans les termes d'une autre pour lui faire des objections, ce qui est précieux quand les cadres conceptuels diffèrent (Feyerabend a insisté sur la difficulté de cette traduction).",
        },
        {
          b: "rem",
          titre: "réfuter les rivales pour soutenir une thèse",
          t: "Chaque prédication en exclut d'autres : « l'eau bout à 100 °C à pression normale » exclut « elle bout à moins de 100 °C ». Expliciter ce qu'une position exclut est utile, et réfuter les rivales les plus sérieuses est une façon de soutenir une thèse : c'est un premier pas vers la démonstration dialectique (voir « Justifier une thèse : de la preuve à la démonstration dialectique »). **Piège** : l'élimination n'établit la thèse que si les rivales épuisent les possibilités. Sinon c'est un faux dilemme (voir « Les sophismes : les reconnaître, y répondre »), et l'on risque de tomber dans l'« effet schizo » : prétendre que, faute de preuve des rivales, la sienne est prouvée.",
        },
        {
          b: "rem",
          titre: "le vocabulaire grec de l'attaque",
          t: "Pour le vocabulaire des Topiques sur l'attaque et la défense (*epicheirèma*, l'attaque ; *enstasis*, l'objection ; *anaskeuè* et *kataskeuè*, détruire et établir une thèse ; *apagôgè*, la réduction), voir « Le jeu dialectique : questionneur et répondant » (logique syllogistique). Pelletier traduit *epicheirèma* par « attaque » ; la tradition scolastique, elle, appelle « épichérème » un syllogisme développé.",
        },
        {
          b: "h",
          t: "Comment mener chacune des trois attaques",
        },
        {
          b: "cartes",
          items: [
            { titre: "La sape : « je ne t'accorde pas que… »", t: "On dit **quelle** prémisse, **pourquoi** elle est fausse ou non établie (contre-exemple, source contraire, équivoque), et ce qu'on admettrait à la place. Coût : l'auteur peut l'étayer. Avantage : tu ne t'engages sur rien d'autre que ton doute." },
            { titre: "La coupure : « même si c'est vrai, cela ne suffit pas ici »", t: "On concède la prémisse et la conclusion éventuelle, mais on montre que, dans ce cas, le garant ne vaut pas : exception, différence décisive, cas où la règle générale s'inverse. Avantage : on désarme l'adversaire en lui accordant ce qu'il croit essentiel." },
            { titre: "La réfutation : « voici une meilleure raison du contraire »", t: "On apporte un contre-argument **indépendant**. Coût : il faut le défendre, donc l'exposer à l'évaluation à son tour ; la symétrie de l'attaque joue contre toi si tes raisons sont plus minces que les siennes." },
            { titre: "L'insuffisance : « ce n'est pas assez »", t: "On concède chaque raison, mais on montre qu'elles ne suffisent pas, vu l'enjeu ou les contre-considérations. Attaque honnête et peu coûteuse, mais qui appelle l'auteur à compléter." },
          ],
        },
        {
          b: "ex",
          titre: "une même thèse, trois attaques",
          t: [
            "« Cette application de rencontres est dangereuse : un article rapporte un cas d'escroquerie. »",
            "**Sape** : « Je ne t'accorde pas que ce cas est avéré : l'article cite une seule source anonyme. » **Coupure** : « Même si le cas est réel, un cas isolé ne dit rien du danger général : le garant « un cas rapporté indique un risque » ne vaut que si l'on sait la fréquence. » **Réfutation** : « Voici des données : le taux d'escroquerie signalé est inférieur à celui d'autres services. » **Insuffisance** : « Un cas ne suffit pas pour une conclusion aussi générale. »",
            "Chaque attaque t'engage différemment : la sape et la coupure te laissent libre de ne rien affirmer sur la conclusion ; la réfutation t'oblige à fournir des données.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Avant d'attaquer, décide de ton objectif : l'argument échoue, la conclusion est fausse, ou elle est sans appui.",
            "Attaque le maillon **le plus faible** et **le plus central** à la fois : une attaque centrale et solide en vaut dix périphériques.",
            "Les attaques n'engagent pas de la même manière : la réfutation te fait porter une charge que la sape et la coupure t'épargnent.",
          ],
        },
      ],
    },
    {
      id: "refutations",
      titre: "Le contre-exemple et la réduction à l'absurde",
      blocs: [
        {
          b: "h",
          t: "Le contre-exemple",
        },
        {
          b: "def",
          titre: "contre-exemple",
          t: "Un **contre-exemple** à une généralisation « tous les *A* sont *B* » est un cas qui est un *A* et qui n'est pas un *B*. **Un seul** suffit : c'est l'asymétrie entre prouver un universel (infiniment de cas) et le réfuter (un cas). Le chapitre « Raisonnements mathématiques » de la logique des prédicats en donne la forme logique ; on voit ici l'usage dans un débat.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Précise ce que la thèse affirme.** Est-ce « tous » (un cas suffit), « en général » (il faut des données sur la fréquence), ou « il arrive que » (un contre-exemple n'a aucun sens) ?",
            "**Choisis un cas qui entre dans la portée de la thèse** (il satisfait ses conditions) et **qui la viole** (il n'a pas la propriété annoncée).",
            "**Rends le cas incontestable** : mieux vaut un cas familier de l'adversaire, ou documenté, qu'un cas rare que chacun interprétera à sa façon.",
            "**Énonce explicitement l'incompatibilité** : « Ton principe dit que... ; or voici un cas où... »",
            "**Prévois la parade.**",
          ],
        },
        {
          b: "h",
          t: "Les parades au contre-exemple",
        },
        {
          b: "p",
          t: "Imre Lakatos (*Preuves et réfutations*, 1976, d'après des articles de 1963-1964) a décrit les manières dont une communauté de mathématiciens répond à un contre-exemple. On les retrouve partout.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Écarter le monstre", t: "« Ce n'est pas un vrai *A*. » Parade **dangereuse** : si l'on exclut tout cas défavorable par définition, la thèse devient infalsifiable (le « vrai Écossais », voir le chapitre « Les sophismes : les reconnaître, y répondre »). Légitime seulement si l'on **justifie indépendamment** l'exclusion." },
            { titre: "Restreindre la thèse", t: "« Tous les *A* **qui sont de telle sorte** sont *B*. » Honnête, si la condition est dite et motivée ; la thèse y perd en généralité, elle y gagne en vérité." },
            { titre: "Réviser le concept", t: "On change la définition d'un terme pour que le cas tombe dehors ou dedans. Légitime quand la définition était défectueuse ; abusif quand elle n'est changée que pour sauver la thèse." },
            { titre: "Contester le cas", t: "« Votre cas n'est pas tel que vous le décrivez. » On vérifie ses faits : c'est la première chose à examiner." },
            { titre: "Assumer", t: "« Oui, ce cas aussi : je le maintiens. » Cohérent, s'il est coûteux ; il faut dire pourquoi l'on accepte la conséquence." },
          ],
        },
        {
          b: "ex",
          titre: "pas à pas : l'ornithorynque",
          t: [
            "Thèse : « Tous les mammifères mettent au monde des petits vivants. »",
            "**1. Ce que dit la thèse.** « Tous » : un seul cas contraire suffit.",
            "**2. Un cas dans la portée, qui la viole.** L'ornithorynque est un mammifère (il a des poils et allaite ses petits), et il pond des œufs. Une poule ne conviendrait pas : elle pond, mais n'est pas un mammifère, donc elle est hors de la portée de la thèse.",
            "**3. Un cas incontestable.** L'ornithorynque est classé parmi les mammifères, et sa ponte, longtemps discutée par les naturalistes, est établie depuis 1884 : aucun zoologiste ne la conteste.",
            "**4. L'incompatibilité dite en clair.** « Ta thèse dit que tout mammifère met au monde des petits vivants ; or l'ornithorynque, qui est un mammifère, pond des œufs. »",
            "**5. La parade prévue.** « Ce n'est pas un vrai mammifère » écarterait le monstre sans raison : il a les traits qui définissent la classe. La parade honnête est de **restreindre** la thèse (« tous les mammifères, sauf les monotrèmes : l'ornithorynque et les échidnés ») : elle y perd en généralité et y gagne en vérité.",
          ],
        },
        {
          b: "ex",
          titre: "la formule d'Euler",
          t: "Pour un polyèdre convexe, le nombre de sommets, moins le nombre d'arêtes, plus le nombre de faces, vaut 2 (un cube : 8 − 12 + 6 = 2). Un « cadre » polyédrique troué, comme un cadre de tableau, a pour somme 0 : c'est un contre-exemple à la formule telle qu'on l'énonçait pour « tous les polyèdres ». Les mathématiciens ont **restreint la thèse** (polyèdres convexes, puis simplement connexes) et **précisé le concept** de polyèdre, en justifiant ces choix par la topologie : ni monstre écarté d'un revers de main, ni abandon de la formule.",
        },
        {
          b: "ex",
          titre: "un contre-exemple en philosophie : Gettier",
          t: "Une analyse classique du savoir le définit comme **croyance vraie justifiée**. En 1963, Edmund Gettier décrit des cas où quelqu'un a une croyance vraie et justifiée, mais où elle n'est vraie que par hasard (une horloge arrêtée, consultée justement à l'heure qu'elle indique, en donne l'idée ; l'exemple est plus ancien, dû à Bertrand Russell). On a un cas qui satisfait les conditions de l'analyse et qu'on ne tient pas pour un savoir : contre-exemple. Les réponses ont suivi les parades ci-dessus : ajouter une **condition**, **réviser** l'analyse, ou nier que ces cas soient un contre-exemple. La parade « ce n'est pas un vrai savoir **par définition** » ne convaincrait personne : elle ne motive pas l'exclusion.",
        },
        {
          b: "rem",
          titre: "le naqḍ",
          t: "Dans la controverse arabe, le **naqḍ** (opposition d'un contre-exemple) est un des coups reconnus du répondant, avec le refus d'une prémisse (*manʿ*) et la thèse contraire (*muʿāraḍa*) : voir « Dialogue et dialectique » et « Débattre : l'art de la controverse ».",
        },
        {
          b: "h",
          t: "La réduction à l'absurde",
        },
        {
          b: "p",
          t: "**En une phrase** : tu fais semblant d'accepter la thèse de l'autre, pour lui montrer où elle le mène, jusqu'à une conséquence qu'il refuse lui-même. La forme logique de la réduction à l'absurde est donnée dans « Arguments valides et sophismes formels » (voir aussi le *qiyās al-khalf* dans « Induction, analogie, absurde » de la logique arabe). Comme tactique de réfutation, elle prend la thèse adverse **au sérieux** pour mieux en montrer le prix : on suppose la thèse, on y ajoute des engagements que l'adversaire accepte, on en tire une conséquence qu'il ne peut accepter.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Fixe la proposition visée** : la thèse, ou le principe qui la soutient.",
            "**Rassemble des engagements de l'adversaire** (faits qu'il tient, principes qu'il admet, définitions qu'il a posées), non les tiens.",
            "**Déduis** une conséquence, pas à pas, en rendant chaque pas contrôlable.",
            "**Montre que la conséquence est inacceptable** : elle contredit la thèse (absurde logique), un autre engagement (incohérence), ou un fait ou une valeur qu'il ne peut renier (absurde pratique).",
            "**Conclus** que l'adversaire doit abandonner la thèse ou l'un des engagements.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "La structure d'une réduction à l'absurde en chaîne. $p → q$ se lit « si p, alors q », et $¬r$ « non r » (r est faux). $p$ (la thèse visée) entraîne $q$, qui entraîne $r$ ; or l'adversaire refuse $r$ ; donc il doit refuser $p$. La forme est valide (syllogisme hypothétique, puis modus tollens) ; tout le travail est de rendre acceptables les deux conditionnelles et le refus de $r$.",
        },
        {
          b: "ex",
          titre: "pas à pas : « ne rien croire sans l'avoir vérifié soi-même »",
          t: [
            "**1. La proposition visée.** Ton interlocuteur soutient : « On ne doit rien croire qu'on n'ait vérifié soi-même. »",
            "**2. Ses engagements.** Il croit connaître sa date de naissance ; il croit que la Terre tourne autour du Soleil ; il prend les médicaments que lui prescrit son médecin. Ce sont ses croyances, non les tiennes : il ne les reniera pas.",
            "**3. La déduction, pas à pas.** Sa date de naissance, il ne l'a pas vérifiée lui-même : il était trop jeune pour s'en souvenir, et il la tient de ses parents et d'un acte d'état civil. Selon sa thèse, il ne devrait donc pas la croire. Il en va de même pour le mouvement de la Terre et pour la composition de ses médicaments.",
            "**4. L'inacceptable, pour lui.** Il croit sa date de naissance, et il a raison de la croire : il juge lui-même absurde d'en douter.",
            "**5. La conclusion.** Il doit abandonner sa thèse, ou la restreindre : « on ne doit rien croire **sans raison suffisante** », un témoignage fiable comptant parmi les raisons. La thèse restreinte est défendable, et c'est elle que la réduction l'a obligé à formuler.",
          ],
        },
        {
          b: "ex",
          titre: "un principe qui s'applique à lui-même",
          t: "« Il ne faut accepter que ce qui est prouvé. » Fais-lui l'application de son propre principe : ce principe est-il prouvé ? S'il ne l'est pas, il faut, selon lui, ne pas l'accepter ; s'il l'est, par quoi ? Par un autre principe non prouvé, ou par un cercle. L'absurde est **logique** : le principe, appliqué à lui-même, se détruit (voir plus bas, la rétorsion).",
        },
        {
          b: "ex",
          titre: "un absurde pratique, et sa parade",
          t: [
            "« Chacun devrait pouvoir refuser de payer un impôt dont il désapprouve l'emploi. » Réduction : si chacun le pouvait, aucun impôt ne serait jamais perçu, et l'on ne pourrait financer ni école, ni justice, ni défense. Or l'adversaire tient aux écoles. Il doit renoncer au principe, ou le restreindre.",
            "Parades classiques : **restreindre** (« seulement pour les dépenses contraires à la conscience ») ; **distinguer** (désapprouver n'est pas refuser) ; **assumer** (« oui, un État minimal »).",
            "Assumer n'est pas réservé aux cas d'école. Benjamin Constant objectait à Kant qu'un devoir absolu de véracité obligerait à dire la vérité à l'assassin qui demande où se cache notre ami ; Kant a maintenu en 1797 qu'on ne doit pas mentir, même alors. Pour lui, l'« absurde » n'en était pas un : la réduction ne vaut que contre celui qui refuse la conséquence.",
          ],
        },
        {
          b: "ex",
          titre: "la pierre trop lourde",
          t: [
            "« Un être tout-puissant peut-il créer une pierre trop lourde pour qu'il la soulève ? » La question prétend réduire à l'absurde l'idée de toute-puissance : s'il le peut, il y a une chose qu'il ne peut pas (la soulever) ; s'il ne le peut pas, il y a une chose qu'il ne peut pas (la créer).",
            "Beaucoup de théologiens médiévaux répondent par une **distinction** : Thomas d'Aquin (*Somme de théologie*, Ia, q. 25, a. 3) dit que la toute-puissance porte sur ce qui est **possible**, non sur ce qui implique contradiction ; de même, des théologiens du kalām font porter la puissance (*qudra*) sur le possible (*mumkin*). Descartes tenait en revanche que la puissance divine s'étendait même aux vérités logiques. Ce qu'il faut retenir : le même « absurde » est reçu par les uns comme un défi de définition (on **distingue**), et par d'autres comme une conséquence à **assumer** : la réduction ne dit pas, à elle seule, quelle parade est la bonne.",
          ],
        },
        {
          b: "thm",
          nom: "ce que prouve vraiment une réduction à l'absurde",
          t: "Une réduction à l'absurde montre qu'un **ensemble** d'énoncés est incohérent : la thèse visée plus les engagements ajoutés. Elle ne montre pas, à elle seule, **quel** énoncé abandonner. Elle ne pèse sur la thèse que si l'adversaire est **plus attaché** aux engagements ajoutés qu'à la thèse.",
          preuve: "Si $p$ et les autres prémisses entraînent une contradiction, alors elles ne sont pas toutes vraies ensemble : cela ne dit rien de laquelle est fausse. C'est la même situation que celle d'une théorie scientifique confrontée à une expérience qui la contredit : l'ensemble théorie plus hypothèses auxiliaires est en cause (thèse de Duhem et Quine), et le choix de ce qu'on abandonne appelle d'autres raisons.",
        },
        {
          b: "rem",
          titre: "la réfutation d'un ensemble : Duhem, Quine, Carnap et Hempel",
          t: [
            "La situation décrite par ce théorème est celle que Pierre Duhem (*La théorie physique*, 1906) puis Willard Van Orman Quine (« Deux dogmes de l'empirisme », 1951) ont décrite pour les théories physiques : on ne soumet jamais à l'expérience une hypothèse isolée, mais un **ensemble** (la théorie, plus les hypothèses auxiliaires sur les instruments et les conditions). C'est la thèse du **holisme** de la mise à l'épreuve.",
            "Carnap et Hempel en donnent la forme logique : si l'hypothèse $p$ et les hypothèses auxiliaires $q$ entraînent une prédiction $r$, et que $r$ est fausse, on peut seulement conclure que $p$ et $q$ ne sont pas vraies **ensemble**.",
          ],
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "¬r"],
          conclusion: "¬(p ∧ q)",
          legende: "Modus tollens appliqué à une conjonction : on conclut $¬(p ∧ q)$, c'est-à-dire $¬p ∨ ¬q$, et non $¬p$ seul. Le test n'est donc pas, à lui seul, une raison décisive de rejeter l'hypothèse $p$ : on peut préférer mettre en cause une hypothèse auxiliaire $q$.",
        },
        {
          b: "rem",
          titre: "ce que suppose la réduction à l'absurde",
          t: "Conclure d'une contradiction qu'une thèse est à rejeter suppose la **non-contradiction** (une contradiction est inacceptable) ; passer de « sa négation mène à l'absurde » à « la thèse est vraie » suppose en outre le **tiers exclu**. Aristote les place au fondement de toute réfutation (*Métaphysique*, Γ). La logique intuitionniste accepte la première forme (de « $p$ mène à l'absurde », on tire « non-$p$ ») mais refuse la seconde : voir « Prouver, c'est construire » dans la logique intuitionniste.",
        },
        {
          b: "piege",
          titre: "les faux absurdes",
          t: "Deux fautes menacent la méthode. **La conséquence n'est pas vraiment entraînée** : « si on autorise cela, on finira par tout autoriser » est une pente glissante, non une réduction (voir le chapitre « Les sophismes : les reconnaître, y répondre »). **L'absurde est de goût** : une conséquence qui ne plaît pas n'est pas pour autant contradictoire ni inacceptable pour l'adversaire. Pour que la réduction pèse, l'inacceptabilité doit être **reconnue par lui**, non seulement par toi. Aristote le conseillait déjà : dans un dialogue, préfère la preuve directe quand elle est possible, car l'adversaire refuse souvent de reconnaître l'impossibilité de la conséquence (*Topiques* VIII, 2 ; voir « La dialectique d'Aristote : endoxe, problème, instruments », remarque « voie directe ou voie indirecte ? », dans la logique « Syllogistique »).",
        },
      ],
    },
    {
      id: "paralleles",
      titre: "L'analogie logique et « l'argument prouve trop »",
      blocs: [
        {
          b: "h",
          t: "La réfutation par analogie logique",
        },
        {
          b: "p",
          t: "Irving Copi, dans son *Introduction to Logic*, appelle **réfutation par analogie logique** la méthode qui consiste à montrer qu'un raisonnement est mauvais en produisant un raisonnement **de même forme** dont les prémisses sont incontestables et la conclusion évidemment inacceptable. On parle aussi d'**argument parallèle** (Woods et Hudak, 1989, « By parity of reasoning »). Sa version formelle (une forme invalide, un contre-modèle) est présentée dans « Arguments valides et sophismes formels » (section « Dénoncer un sophisme par une analogie logique ») ; on traite ici le cas des arguments ordinaires, dont la « forme » est moins nette.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Extrais la forme ou le garant** : sur quel principe le raisonnement repose-t-il, une fois ôtée sa matière ?",
            "**Garde ce principe, change la matière** : trouve un cas où le même principe, appliqué de la même façon, conduit à une conclusion qui saute aux yeux comme fausse, et dont les prémisses sont indiscutables.",
            "**Énonce le parallèle** : « Si ce raisonnement valait, on pourrait aussi dire : … »",
            "**Dis le critère violé** : ce que le raisonnement original suppose à tort.",
            "**Contrôle le parallèle** : l'adversaire peut-il montrer une différence qui explique pourquoi son garant vaut chez lui et pas chez toi ? Si oui, ton parallèle est mal choisi.",
          ],
        },
        {
          b: "ex",
          titre: "trois parallèles",
          t: [
            "« Il n'y a jamais eu d'accident à ce carrefour ; inutile d'y mettre une signalisation. » **Parallèle** : « Il n'y a jamais eu d'incendie dans cet immeuble ; inutile d'y mettre des extincteurs. » Le principe supposé : l'absence de sinistre passé justifie l'absence de précaution. Il oublie que la précaution est la raison même de l'absence de sinistre, et que la gravité d'un sinistre futur peut justifier le coût de la précaution.",
            "« Cette loi ne sert à rien : certains la contournent. » **Parallèle** : « Le code de la route ne sert à rien : certains grillent les feux rouges. » Le principe : une règle que certains violent est inutile. Il confond « pas respectée par tous » et « sans effet ».",
            "« Cette idée est née à une époque où l'on croyait beaucoup de choses fausses ; elle est donc fausse. » **Parallèle** : « La chimie est née de l'alchimie ; elle est donc fausse. » Le principe : l'origine d'une idée décide de sa vérité (sophisme génétique). Il vaut contre les partisans comme contre les adversaires de n'importe quelle idée : c'est sa force.",
          ],
        },
        {
          b: "piege",
          titre: "le parallèle qui ne tient pas",
          t: "Un parallèle est une **analogie** : il est soumis aux critères d'évaluation du chapitre « Évaluer un argument ». S'il diffère par un trait **décisif** du cas original, l'adversaire répondra, à juste titre, qu'il ne touche pas son raisonnement (« tu compares l'incomparable »). Le parallèle réussi garde tout ce qui fait la force du garant, et ne change que la matière. Même réussi, il montre que le garant **tel qu'il est formulé** est défectueux ; l'adversaire peut le reformuler, plus restreint, et le parallèle est alors dépassé : c'est un progrès.",
        },
        {
          b: "h",
          t: "Réfuter une analogie ou une induction par les différences",
        },
        {
          b: "p",
          t: "Le parallèle attaque un raisonnement de l'extérieur. Contre un raisonnement **par analogie** ou **par exemple**, il existe une attaque de l'intérieur : relever les **différences** entre les cas comparés. Si les différences pertinentes l'emportent sur les ressemblances, le fondement de l'analogie s'écroule. Aristote en fait grand usage dans les *Topiques* contre l'induction et le raisonnement par supposition ; le dialecticien, qui attaque, y recourt plus volontiers qu'aux ressemblances.",
        },
        {
          b: "rem",
          titre: "l'asymétrie de la différence",
          t: "Montrer le faux est plus facile que montrer le vrai : **une** différence pertinente suffit à écarter une identité ou une ressemblance totale, alors que pour établir une thèse par ressemblance il faut un accord sur tous les points qui comptent. C'est la même asymétrie que celle du contre-exemple et de la généralisation. Deux précautions : (1) la différence doit porter sur ce qui **fonde** le garant (une différence de couleur ne ruine pas une analogie juridique) ; (2) quand l'analogie ne prétend qu'à une ressemblance partielle, il faut **peser** ressemblances et différences, et non seulement les compter (les critères d'évaluation de l'analogie sont dans « Évaluer un argument »).",
        },
        {
          b: "h",
          t: "« L'argument prouve trop »",
        },
        {
          b: "def",
          titre: "prouver trop",
          t: "Un argument **prouve trop** quand le principe sur lequel il repose, appliqué de façon cohérente à d'autres cas **de sa portée**, conduit à des conclusions que l'auteur lui-même refuse. L'argument parallèle change la matière en gardant la forme ; l'objection « prouve trop » **élargit la portée** du principe à ses autres applications. Les deux se recoupent, et l'on passe de l'un à l'autre.",
        },
        {
          b: "ex",
          titre: "mal utilisé",
          t: "« Il faut interdire ce produit : il peut être mal utilisé. » **Prouve trop** : un couteau, une voiture, un marteau, un livre, un réseau informatique peuvent l'être. L'auteur refuse sans doute de les interdire ; son principe n'est donc pas « ce qui peut être mal utilisé doit être interdit », mais quelque chose de plus fin (par exemple : l'usage nocif y est fréquent, grave, difficile à prévenir autrement). C'est ce principe plus fin qu'il faudra défendre : l'objection l'a obligé à le dire.",
        },
        {
          b: "ex",
          titre: "le doute généralisé",
          t: "« Nos sens nous trompent parfois ; ne croyons donc aucun de nos sens. » **Prouve trop** : pour savoir que nos sens nous trompent, nous avons dû comparer des perceptions, corriger une vision par une autre, vérifier par le toucher : l'argument repose sur la confiance accordée à d'autres sens. S'il vaut contre eux tous, il ruine sa propre prémisse. L'argument de l'erreur ne prouve que la prudence, non le rejet en bloc.",
        },
        {
          b: "ex",
          titre: "du concepteur au concepteur du concepteur",
          t: "On rencontre la même mécanique dans un débat d'idées. Un argument avance : « tout ce qui est complexe a eu un concepteur. » Un objecteur répond : « alors le concepteur, complexe lui aussi, en aurait un autre : l'argument prouve trop (ou régresse à l'infini). » Les défenseurs de l'argument répondent que le principe ne vise que les choses **composées et contingentes**, non un être simple ou nécessaire ; l'objecteur demande si cette restriction a une raison indépendante, ou si elle est ad hoc. Chacun, croyant ou non, doit alors **justifier** la portée qu'il donne au principe. On voit la règle générale : une restriction qui répond à « prouve trop » doit avoir sa raison propre, sinon elle ne fait que sauver l'argument.",
        },
        {
          b: "rem",
          titre: "la parade : restreindre pour une raison, ou assumer",
          t: "Face à « prouve trop », l'auteur peut **restreindre** son principe (si la restriction se justifie en elle-même), ou **assumer** les conséquences (« oui, on devrait aussi interdire cela »), ou encore **distinguer** (les cas ne sont pas de même nature). Ce qu'il ne peut pas faire sans perdre en crédibilité, c'est nier le principe par pur opportunisme dès qu'il gêne.",
        },
        {
          b: "retenir",
          t: [
            "Contre-exemple : un seul cas dans la portée de la thèse qui la viole ; parades : monstre, restriction, révision du concept, contestation du cas, assomption.",
            "Réduction à l'absurde : conséquences tirées d'engagements **de l'adversaire**, jusqu'à un point qu'**il** refuse ; elle montre une incohérence, non son origine.",
            "Parallèle : même principe, autre matière, conclusion inacceptable ; « prouve trop » : même principe, autres applications.",
          ],
        },
      ],
    },
    {
      id: "gestes",
      titre: "Distinguer, retourner, débusquer, contester la pertinence",
      blocs: [
        {
          b: "h",
          t: "Distinguer",
        },
        {
          b: "def",
          titre: "distinguer",
          t: "**Distinguer**, c'est montrer qu'un terme ou un énoncé a **deux sens** (ou deux portées), vrai ou acceptable dans l'un, faux ou sans pertinence dans l'autre, et que l'argument ne tient qu'en **glissant** de l'un à l'autre. C'est la parade à l'équivoque, mais aussi à bien des raisonnements apparemment solides.",
        },
        {
          b: "histoire",
          titre: "concedo, nego, distinguo",
          t: "Les répliques réglées de la *disputatio* scolastique (*concedo*, *nego*, *distinguo*, *transeat*) sont présentées dans « Débattre : l'art de la controverse », section « Le jadal des juristes et la disputatio médiévale ». Retiens-en deux choses pour réfuter : *nego consequentiam* (« je nie que la conséquence suive ») est le nom scolastique de la coupure ; et un distinguo complet tient en une phrase : « Je concède la majeure ; je distingue la mineure : au sens A, je la concède ; au sens B, je la nie ; donc la conclusion ne suit pas. » Les *obligationes* (voir « Dialogue et dialectique ») sont une autre mise en forme du même jeu.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Repère le terme charnière** : celui dont dépend le passage de la prémisse à la conclusion.",
            "**Énonce les deux sens** clairement, avec un exemple pour chacun.",
            "**Dis pour chaque sens** si la prémisse est vraie et si la conclusion en découle.",
            "**Montre le dilemme de l'adversaire** : dans le sens où la prémisse est vraie, la conclusion ne suit pas ; dans le sens où la conclusion suit, la prémisse n'est pas établie.",
            "**Réponds ensuite à la version la plus forte** (charité) : une fois les sens distingués, ne te contente pas de dire qu'il y a équivoque.",
          ],
        },
        {
          b: "ex",
          titre: "pas à pas : « j'ai le droit de donner mon avis »",
          t: [
            "« Tout le monde a le droit de donner son avis ; donc mon avis sur ce diagnostic vaut celui du médecin. »",
            "**1. Le terme charnière.** « Avoir droit à son avis » : c'est lui qui fait passer de la prémisse à la conclusion.",
            "**2. Les deux sens.** (A) Avoir le **droit de parler** : personne ne peut me faire taire. (B) Avoir un avis qui **vaut autant** que celui d'un autre : il mérite la même confiance.",
            "**3. Prémisse et conclusion, sens par sens.** Au sens A, la prémisse est vraie, mais la conclusion ne suit pas : le droit de parler ne donne pas la compétence. Au sens B, la conclusion suivrait, mais la prémisse est fausse : un avis ne vaut pas un autre sur une question qui demande un savoir.",
            "**4. Le dilemme de l'adversaire.** « Si tu parles du droit de parler, je te l'accorde, mais ton avis ne vaut pas pour autant celui du médecin ; si tu parles de la valeur des avis, je ne t'accorde pas que tous se valent. »",
            "**5. La version forte.** Peut-être veut-il dire autre chose de plus juste : qu'un patient a le droit d'être écouté et de demander un second avis. Réponds à cela, qui est défendable.",
          ],
        },
        {
          b: "ex",
          titre: "cause et liberté",
          t: [
            "« Tout acte est causé ; ce qui est causé n'est pas libre ; donc aucun acte n'est libre. »",
            "**Distinguo** : « causé » peut vouloir dire (A) *déterminé par une contrainte extérieure qui échappe à l'agent*, ou (B) *ayant des causes, dont les raisons et le caractère de l'agent lui-même*. Au sens A, la mineure (« ce qui est causé n'est pas libre ») est plausible, mais la majeure est contestable (tout acte n'est pas contraint). Au sens B, la majeure est plausible, mais la mineure fait ce qu'elle doit prouver (qu'une cause interne exclut la liberté). Aucun sens ne rend les deux prémisses acceptables : l'argument ne tient que par glissement.",
            "Les philosophes qui défendent cette réponse (les compatibilistes) et ceux qui la contestent (les incompatibilistes) ne s'opposent plus sur un mot, mais sur la question de savoir si le sens B suffit à la liberté : la distinction a **fait avancer** la discussion.",
          ],
        },
        {
          b: "ex",
          titre: "la prescience et la nécessité",
          t: [
            "« Dieu connaît l'avenir ; ce que Dieu connaît est nécessaire ; donc l'avenir est nécessaire. » Boèce (*Consolation de la philosophie*, livre V) et, après lui, Thomas d'Aquin répondent par un distinguo, devenu un classique : la **nécessité de la conséquence** (il est nécessaire que **si** Dieu sait que *p*, alors *p*) et la **nécessité du conséquent** (si Dieu sait que *p*, alors *p* est nécessaire en lui-même). La première est vraie ; la seconde ne suit pas. Le raisonnement glisse de l'une à l'autre.",
            "Ce distinguo est celui de la **portée** d'un opérateur de nécessité (voir la logique modale propositionnelle) : on le retrouve dans bien des arguments où l'on passe de « nécessairement, si A alors B » à « si A, alors nécessairement B ».",
          ],
        },
        {
          b: "piege",
          titre: "le distinguo de fuite",
          t: "Distinguer est légitime quand l'ambiguïté est **réelle** et quand on dit **ce qui change**. Distinguer à tout bout de champ, sans jamais choisir de sens, est une dérobade (voir l'équivoque, dans le chapitre « Les sophismes : les reconnaître, y répondre »). Si l'adversaire te met au défi de choisir, choisis.",
        },
        {
          b: "h",
          t: "Retourner l'argument : la rétorsion",
        },
        {
          b: "p",
          t: "On « retourne » un argument de deux manières, qu'il faut distinguer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La rétorsion (l'autoréfutation)", t: "On montre que la thèse **se défait elle-même** : soit par son contenu (« toute phrase est fausse »), soit par l'acte de l'asserter (dire en français « je ne sais pas parler français »), soit parce que le principe, appliqué à lui-même, s'invalide (« il ne faut accepter que ce qui est scientifiquement démontré » est-il scientifiquement démontré ?). Aristote la pratique dans la *Métaphysique* (livre Γ) contre celui qui nie le principe de non-contradiction : pour nier, il doit dire quelque chose de déterminé." },
            { titre: "Le retournement de la raison", t: "On prend la raison de l'adversaire pour **soutenir ta thèse** : « ce que tu dis prouve le contraire. » Exemple : « Tu dis que les devoirs enseignent l'autonomie ; justement, ceux que les parents doivent surveiller n'enseignent que la dépendance. »" },
          ],
        },
        {
          b: "ex",
          titre: "le paradoxe de la tolérance",
          t: "« Il faut tolérer **tout**, y compris ce qui détruit la tolérance. » Karl Popper (*La société ouverte et ses ennemis*, 1945) retourne le principe : une tolérance illimitée, appliquée à ceux qui veulent supprimer toute tolérance, se détruit elle-même. On en conclut non qu'il faut rejeter la tolérance, mais qu'elle ne peut être sans limite : la rétorsion a obligé à **reformuler** la thèse.",
        },
        {
          b: "piege",
          titre: "rétorsion et « toi aussi »",
          t: "La rétorsion vise le **contenu** ou l'**acte d'asserter**. « Tu ne fais pas toi-même ce que tu dis » vise la **personne** : c'est le *tu quoque*, qui ne dit rien de la vérité de la thèse (voir le chapitre « Les sophismes : les reconnaître, y répondre »). De plus, la rétorsion montre qu'une thèse **ne peut être soutenue telle quelle**, non que son contraire est vrai ; et l'adversaire peut la reformuler en l'excluant de sa propre portée.",
        },
        {
          b: "p",
          t: "La rétorsion exploite une autocontradiction. Panis en dresse une classification (sémantique, pragmatique, autoréférentielle, dialectique), qui dit sur **quoi** la thèse se heurte : voir « La preuve réflexive et le critère de présupposition » dans « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Débusquer une prémisse cachée fausse",
        },
        {
          b: "p",
          t: "La méthode pour **retrouver** une prémisse implicite est donnée dans « Construire un argument ». En réfutation, on y ajoute un geste : **la faire endosser**. On dit : « Si je comprends bien, tu supposes que… ; est-ce bien cela ? » Trois issues, toutes utiles : **il l'endosse** (tu peux l'attaquer, ce n'est plus un homme de paille) ; **il la rejette** (alors son argument a un trou : il doit en combler un autre) ; **il la nuance** (tu évalues sa version, plus faible et donc plus juste). Le pragma-dialectique en fait une règle : on n'attribue pas à l'autre une prémisse qu'il n'a pas.",
        },
        {
          b: "ex",
          titre: "l'élu et le citoyen",
          t: [
            "« Les parlementaires gagnent bien leur vie ; ils ne peuvent donc pas comprendre les difficultés des citoyens. »",
            "**Prémisse cachée** : « qui a de bons revenus ne comprend pas ceux qui en ont de faibles ». Version trop forte (fausse : on comprend par l'expérience passée, l'étude, l'écoute) ; version plus plausible : « un revenu élevé éloigne de la réalité quotidienne des revenus faibles, par exemple dans la perception des prix ». **Attaque** : dans la version forte, un contre-exemple ; dans la version faible, une demande de données : l'éloignement est-il établi ? entraîne-t-il l'incompréhension, ou seulement une moindre connaissance de détails ? L'argument devient discutable, ce qu'il n'était pas.",
          ],
        },
        {
          b: "h",
          t: "Contester la pertinence",
        },
        {
          b: "p",
          t: "On peut tout **concéder** à l'adversaire, y compris sa prémisse, et dire : « même si c'est vrai, cela ne soutient pas ta conclusion. » C'est la réponse à l'*ignoratio elenchi* (voir le chapitre « Les sophismes : les reconnaître, y répondre ») ; c'est aussi une attaque **de coupure**. Elle est d'autant plus forte qu'on **explique** ce qui manque.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hors sujet", t: "La raison ne touche pas la question : « le témoin a mauvaise réputation » ne dit rien du lieu où il se trouvait ce soir-là." },
            { titre: "Pertinence faible", t: "La raison touche un peu, mais pèse peu : « le candidat a trompé son conjoint ; donc ses lois seront mauvaises ». Le lien est contesté (la fidélité privée prédit-elle l'honnêteté publique ?) : on déplace le débat sur le garant." },
            { titre: "Raison pour autre chose", t: "On montre que ce qui est établi soutient une **autre** conclusion : « tu prouves que ce plan est coûteux, non qu'il est mauvais »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Distinguer : deux sens, vrai dans l'un, inutile dans l'autre, l'argument glisse ; on dit **ce qui change**.",
            "Rétorsion : la thèse se défait elle-même ; retourner la raison : elle soutient ma thèse ; ne pas confondre avec le « toi aussi ».",
            "Prémisse cachée : la rétablir, la **faire endosser**, puis l'attaquer ; pertinence : concéder la prémisse, nier le lien, dire ce qui manque.",
          ],
        },
      ],
    },
    {
      id: "dilemme",
      titre: "Le dilemme et ses parades",
      blocs: [
        {
          b: "p",
          t: "Le **dilemme** est une arme de pression : on enferme l'adversaire entre deux (ou plusieurs) options dont aucune ne lui convient. Sa forme valide est présentée dans « Arguments valides et sophismes formels » (dilemme constructif, faux dilemme) ; on voit ici comment **s'en servir** et comment **s'en défendre**.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → r"],
          conclusion: "r",
          legende: "Le dilemme simple : une disjonction ($p$ ou $q$), deux conditionnelles qui aboutissent à la même conclusion. La forme est valide ; ce qui fait la force ou la faiblesse du dilemme, c'est le **contenu** : la disjonction couvre-t-elle tous les cas ? chaque conditionnelle est-elle vraie ?",
        },
        {
          b: "h",
          t: "Bien utiliser un dilemme",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**La disjonction doit être exhaustive** : prouve-le, ou fais-la reconnaître par l'adversaire (« tu admets bien qu'il n'y a que ces deux possibilités ? »).",
            "**Chaque branche doit entraîner réellement la conclusion** : une conditionnelle forcée (« si c'est efficace, c'est forcément dangereux ») est la première cible d'un contradicteur.",
            "**La conclusion doit être celle dont tu as besoin** : un dilemme dont les deux cornes mènent à des conclusions voisines mais non identiques prouve moins que ce que tu crois.",
          ],
        },
        {
          b: "h",
          t: "Les trois parades",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prendre le dilemme par les cornes", t: "On **nie une des conditionnelles** : dans le premier cas, la conclusion ne suit pas. On accepte l'alternative mais on conteste le lien." },
            { titre: "Passer entre les cornes", t: "On **nie la disjonction** : il existe une troisième possibilité, ou des degrés. C'est la parade au faux dilemme." },
            { titre: "Le contre-dilemme", t: "On bâtit un **dilemme de conclusion opposée**, en jouant sur les mêmes alternatives. Il ne réfute pas le premier dilemme ; il montre que la forme prouve trop, puisqu'elle prouve et son contraire." },
          ],
        },
        {
          b: "ex",
          titre: "le médicament",
          t: [
            "« Ou bien ce médicament est efficace, et alors il est dangereux (il agit sur l'organisme) ; ou bien il est inefficace, et alors il est inutile. Dans les deux cas, il faut le rejeter. »",
            "**Par les cornes** : « Efficace n'implique pas dangereux : beaucoup de médicaments efficaces ont des effets secondaires faibles. » **Entre les cornes** : « Un médicament peut être **partiellement** efficace, ou efficace pour certains patients seulement : la disjonction est fausse. » **Contre-dilemme** : « Ou bien ce médicament est efficace, et alors refuser de le prescrire prive des malades d'un traitement ; ou bien il est inefficace, et alors on le sait en l'essayant sans danger : dans les deux cas, autorisons-en l'essai. »",
            "Le premier dilemme cachait deux prémisses discutables ; chaque parade en attaque une, ou retourne l'ensemble.",
          ],
        },
        {
          b: "histoire",
          titre: "la mère athénienne et le procès de Protagoras",
          t: [
            "Aulu-Gelle (IIᵉ siècle) rapporte, dans les *Nuits attiques*, une histoire devenue classique. Une mère dit à son fils qui veut faire de la politique : « Si tu dis la vérité, les hommes te haïront ; si tu mens, les dieux te haïront ; donc ne fais pas de politique. » Le fils retourne l'argument : « Si je dis la vérité, les dieux m'aimeront ; si je mens, les hommes m'aimeront ; donc je dois en faire. » Les Grecs nommaient *antistrephon* (« qui se retourne ») ce genre de contre-dilemme.",
            "Le même Aulu-Gelle, comme d'autres, raconte le procès de Protagoras et de son élève Euathlos : Protagoras lui a enseigné la rhétorique à condition d'être payé quand il aura gagné sa première cause ; Euathlos ne plaide jamais ; Protagoras l'assigne en justice. Protagoras : « Si je gagne, tu me paies (par le jugement) ; si tu gagnes, tu me paies (par le contrat, puisque tu auras gagné). » Euathlos : « Si je gagne, je ne te paie pas (par le jugement) ; si tu gagnes, je ne te paie pas (par le contrat, puisque je n'aurai pas gagné). » Chaque dilemme est impeccable **dans son propre cadre** : le conflit entre jugement et contrat montre que la situation n'a pas de solution interne, c'est-à-dire qu'il faut un arbitre qui choisisse entre eux.",
          ],
        },
        {
          b: "rem",
          titre: "la dernière parade : assumer",
          t: "On peut aussi **accepter** l'une des cornes en montrant qu'elle n'est pas si grave : « oui, c'est efficace, et oui, ce médicament comporte des risques : mais le bénéfice les compense. » Comme pour la réduction à l'absurde, assumer la conséquence est cohérent, s'il est coûteux et si l'on dit pourquoi on l'accepte.",
        },
        {
          b: "retenir",
          t: [
            "Un dilemme est valide en forme ; il est solide si la disjonction est exhaustive **et** si chaque branche mène bien à la conclusion.",
            "Trois parades : saisir une corne, passer entre les cornes, contre-dilemme ; et une quatrième : assumer.",
          ],
        },
      ],
    },
    {
      id: "charge",
      titre: "La charge de la preuve",
      blocs: [
        {
          b: "p",
          t: "Dans une discussion, on se demande vite : « à qui de prouver ? » La réponse n'est pas toujours « à qui contredit » ni « à qui affirme » : elle dépend de ce qu'on a avancé, de ce qui est présumé, et du **niveau d'exigence** (voir « Évaluer un argument », section sur la présomption). La règle de la charge de la preuve figure parmi les règles de la discussion critique (voir « Dialogue et dialectique ») ; on explique ici comment s'en servir.",
        },
        {
          b: "def",
          titre: "charge de la preuve",
          t: "La **charge de la preuve** (en latin *onus probandi*, en anglais *burden of proof*) est l'obligation qui pèse sur une partie de **soutenir** ce qu'elle avance quand on le met en cause. On distingue la charge d'**avancer des raisons** (assez pour qu'une question soit sérieusement examinée) et la charge de **persuader** (porter son argumentation jusqu'au niveau d'exigence requis). Elle se **déplace** au fil de l'échange.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Qui avance une thèse en répond", t: "Celui qui affirme une thèse mise en question doit pouvoir la soutenir. L'adage romain l'exprime : la preuve incombe à celui qui affirme, non à celui qui nie." },
            { titre: "Celui qui a la présomption n'a rien à prouver tant qu'on n'a pas de raison contre lui", t: "Voir « Évaluer un argument » : innocence, bonne foi, régularité de la nature, fiabilité d'un témoin ordinaire." },
            { titre: "Une raison solide déplace la charge", t: "Quand tu as avancé une raison suffisante, c'est à l'autre de répondre (question critique, défaiteur) : il ne peut se contenter de répéter son doute." },
            { titre: "Douter n'est pas affirmer le contraire", t: "« Je ne vois pas de raison de croire cela » est la **suspension** du jugement : elle n'a pas de charge à porter. Dire « c'est faux » en a une." },
            { titre: "Affirmer, ce n'est pas une question de grammaire", t: "« Il n'existe pas de X » est une affirmation, au même titre que « il existe un X ». Ce qui compte n'est pas la forme négative ou positive, mais **qui s'écarte de la position présumée**." },
          ],
        },
        {
          b: "p",
          t: "Qui a la présomption ? Cela dépend du **contexte** et de l'**enjeu**. Dans un procès pénal, l'accusé. En science, l'hypothèse établie face à l'hypothèse nouvelle. Dans une décision risquée pour la santé ou l'environnement, certains cadres juridiques (le principe de précaution) déplacent la charge sur celui qui propose l'action. Il n'y a pas **une** règle universelle : il y a des règles **de chaque cadre**, que l'on doit connaître et énoncer.",
        },
        {
          b: "rem",
          titre: "les affirmations extraordinaires",
          t: "On répète, à la suite de Carl Sagan, que des affirmations extraordinaires exigent des preuves extraordinaires. La formule traduit en mots le calcul probabiliste de « Évaluer un argument » : quand la probabilité initiale d'une thèse est très faible, il faut un indice très probant pour la renverser. Elle ne dit pas que ces affirmations sont fausses : elle dit le prix de leur preuve.",
        },
        {
          b: "rem",
          titre: "la charge de celui qui prétend à l'absolu",
          t: "Panis applique la règle à la thèse de la **fondation absolue**. Celui qui prétend qu'une justification ultime et définitive est possible avance une thèse très forte : c'est à lui de la soutenir, non à ses critiques de prouver que toute fondation reste provisoire. La charge se renverse sur celui qui prétend à l'absolu, parce qu'il s'écarte le plus de la position présumée de nos connaissances finies.",
        },
        {
          b: "ex",
          titre: "qui doit prouver, dans le débat sur l'existence de Dieu ?",
          t: [
            "La question de la charge est elle-même un enjeu. Bertrand Russell, avec son image de la théière qui tournerait autour du Soleil (article rédigé en 1952), soutenait que la charge pèse sur celui qui avance une affirmation invérifiable, non sur celui qui doute. Antony Flew (« The Presumption of Atheism », 1972) a défendu une **présomption d'athéisme** : tant qu'aucune raison n'a été donnée de croire, on doit suspendre ou nier. Alvin Plantinga (notamment *Reason and Belief in God*, 1983) répond que la croyance en Dieu peut être **de base** (fondamentale), comme la croyance en l'existence d'autrui ou en la fiabilité de la mémoire : on ne demande pas à celui qui voit un arbre de le prouver, et il n'a pas à justifier non plus ce qui n'a pas à l'être. D'autres croyants, dans la tradition de la théologie naturelle, acceptent au contraire de porter la charge et avancent des raisons.",
            "Ce qu'on retient pour la méthode : **personne ne gagne en invoquant simplement la charge**. Avant d'argumenter, il vaut mieux se mettre d'accord sur **qui avance quoi**, sur **ce qu'on prend pour acquis**, et sur **le niveau d'exigence**. Le désaccord sur la présomption est, lui aussi, un désaccord qu'il faut traiter avec des raisons.",
          ],
        },
        {
          b: "h",
          t: "Le renversement abusif",
        },
        {
          b: "def",
          titre: "renversement abusif de la charge",
          t: "Il y a **renversement abusif** quand on fait peser sur l'autre la charge de prouver ce qu'on a soi-même avancé sans l'étayer, ou qu'on exige de lui plus que ce que la règle en vigueur permet. Il enfreint la règle de la charge de la preuve (voir « Dialogue et dialectique ») ; sa forme extrême est l'**appel à l'ignorance** (voir « Les sophismes : les reconnaître, y répondre »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Prouve-moi que c'est faux. »", t: "Après avoir affirmé sans raison. La charge pèse sur celui qui a affirmé : c'est à lui d'avancer ses raisons." },
            { titre: "« Tu n'as pas prouvé que ça n'existe pas, donc ça existe. »", t: "Appel à l'ignorance : l'absence de réfutation ne vaut pas confirmation. Elle montre au plus que la thèse n'est pas **réfutée** ; elle reste **sans appui**." },
            { titre: "« Qui es-tu pour en douter ? »", t: "On confond le droit de douter, qui n'exige pas de raison, avec l'affirmation du contraire, qui en exige." },
            { titre: "« Prouve-moi cela, et cela, et encore cela… »", t: "L'abus **inverse** : exiger une preuve de chaque prémisse, à l'infini. Toute demande de preuve peut se répéter, et l'on retombe sur le **trilemme de Münchhausen** (régression à l'infini, cercle ou arrêt dogmatique : voir « Justifier une thèse : de la preuve à la démonstration dialectique ») ; une preuve **s'arrête** donc quelque part, sur ce que les parties acceptent. Une demande de preuve légitime a une **raison de douter** : Peirce (1868) rappelait qu'on ne doit pas feindre de douter en philosophie de ce dont on ne doute pas en son cœur." },
          ],
        },
        {
          b: "p",
          t: "Quand le déplacement de la charge est-il **légitime** ? Quand l'autre a **avancé une raison suffisante** ; quand il a **affirmé** quelque chose de nouveau (la thèse contraire, par exemple) ; quand la **règle du cadre** le prévoit (précaution, présomption légale). Ce n'est pas le renversement qui est abusif : c'est son usage sans raison ni règle.",
        },
        {
          b: "h",
          t: "Comment répondre à un renversement abusif",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Nomme calmement la charge** : « C'est à celui qui avance X d'en donner les raisons. »",
            "**Dis où tu en es** : « Je suspends mon jugement » (sans charge) ou « je pense le contraire pour telle raison » (avec charge, que tu assumes).",
            "**Offre un chemin** : « Donne-moi une raison, et je l'examine. » L'honnêteté est de ne pas bloquer, mais de rouvrir.",
            "**Ne tombe pas dans le piège symétrique** : n'affirme pas la thèse contraire pour « gagner » : tu te donnerais une charge qu'on ne t'avait pas imposée.",
            "**Vérifie si une règle spéciale joue** : précaution, présomption légale, usage de la discipline. Ne l'ignore pas par réflexe.",
          ],
        },
        {
          b: "retenir",
          t: [
            "La charge de la preuve pèse sur qui s'écarte de la position présumée ou avance une thèse sans appui ; elle se déplace quand une raison suffisante a été donnée.",
            "Douter n'est pas nier ; « il n'existe pas » est une affirmation comme une autre.",
            "Le renversement est abusif quand il fait porter à l'autre ce qu'il n'a pas à porter, sans raison ni règle ; l'abus inverse est d'exiger la preuve de tout, sans raison de douter.",
          ],
        },
      ],
    },
    {
      id: "charite",
      titre: "Charité, homme d'acier, concession",
      blocs: [
        {
          b: "h",
          t: "Le principe de charité",
        },
        {
          b: "def",
          titre: "principe de charité",
          t: "Le **principe de charité** demande d'interpréter l'argument de l'autre **de la meilleure façon plausible** : celle qui le rend le plus raisonnable compatible avec ce qu'il a dit. Il porte aussi, au sens large, sur ses intentions (préférer l'erreur de bonne foi à la mauvaise foi). (Le « principe de charité » de Donald Davidson en interprétation radicale, qui consiste à attribuer à l'autre des croyances largement vraies et cohérentes pour pouvoir le comprendre, est voisin mais distinct.)",
        },
        {
          b: "p",
          t: "La charité a des raisons **épistémiques** (on ne réfute que ce qu'on a bien compris), **dialectiques** (un adversaire qui se sent compris écoute) et **morales** (c'est ce qu'on voudrait qu'on fît pour nous). Elle sert aussi ton propre intérêt : une réfutation d'un argument **fort** vaut davantage qu'une victoire sur une version faible.",
        },
        {
          b: "h",
          t: "Comprendre avant de critiquer",
        },
        {
          b: "p",
          t: "Comprendre une position, ce n'est pas seulement saisir ce que l'auteur a voulu dire : c'est aussi **distinguer ses étourderies de ses insuffisances réelles**. Faute de quoi on lui attribue des problèmes qui ne lui sont pas inhérents, le relevé de ses difficultés est surchargé ou incomplet, et la critique manque sa cible : on réfute des énoncés, non la position. Quatre obstacles viennent du vocabulaire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le sens a changé avec l'époque", t: "Un mot peut avoir eu un autre sens à l'époque de l'auteur (voir l'exemple de « aucun » dans « Les sophismes : les reconnaître, y répondre »)." },
            { titre: "Un sens spécialisé", t: "« Explication », « causalité », « énergie » n'ont pas, en mécanique quantique, le sens courant ; l'écart du langage scientifique avec le langage ordinaire est parfois la condition même du progrès (Feyerabend)." },
            { titre: "Un sens lié à des expériences perdues", t: "*Hylè* désigne d'abord le bois de construction avant de devenir, chez Aristote, un principe ontologique, la matière ; qui ignore cette histoire manque une part de ce que le mot dit (Gadamer)." },
            { titre: "Des savoirs et des pratiques implicites", t: "« Croyance », « vérité », « liberté » reposent sur un savoir du monde vécu (*Lebenswelt*) que seule une maïeutique socratique peut expliciter." },
          ],
        },
        {
          b: "rem",
          titre: "reconstruction factuelle, reconstruction rationnelle",
          t: "La **reconstruction factuelle** restitue l'argumentation telle qu'elle est donnée, en signalant étourderies, lacunes et contradictions **sans les résoudre** ; la **reconstruction rationnelle** la complète et l'améliore, pour la rendre aussi forte que possible. La première peut précéder la seconde sans être nécessaire : on peut reconstruire à partir de fragments (une théorie de la déduction à partir de quelques principes d'Aristote, sans toute sa logique).",
        },
        {
          b: "rem",
          titre: "la charité au-delà du débat",
          t: "Au sens large, le principe de charité gouverne l'interprétation des pratiques et des croyances **étrangères** : supposer d'abord qu'autrui est rationnel, quelle que soit l'étrangeté de ses propos, et ne conclure à l'irrationalité qu'après avoir écarté l'hypothèse qu'il agit sur ses meilleures raisons, compte tenu de ce qu'il croit (Davidson, *Enquêtes sur la vérité et l'interprétation*, 1984 ; Watkins, « Imperfect Rationality », 1970 ; Hollis, « Reason and Ritual », 1968). On l'étend à l'interprétation des enfants et on le maintient même devant ce qui paraît irrationnel, tant qu'une explication rationnelle reste possible.",
        },
        {
          b: "h",
          t: "L'homme de paille",
        },
        {
          b: "p",
          t: "L'**homme de paille** (voir sa fiche dans le chapitre « Les sophismes : les reconnaître, y répondre ») réfute une version **déformée** de la position de l'autre. Il n'est pas toujours malhonnête : on le commet par précipitation ou par partialité. Les déformations courantes :",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'exagération", t: "On pousse la thèse à l'extrême : « tu veux **interdire** tout… » alors qu'il propose de limiter." },
            { titre: "La simplification", t: "On efface les nuances : « toujours » pour « en général », « tous » pour « beaucoup »." },
            { titre: "Le choix du maillon faible", t: "On répond à la version la plus faible d'un camp (le commentaire le plus caricatural, l'avocat le moins bon), comme s'il était représentatif." },
            { titre: "L'arrachement au contexte", t: "On cite une phrase sans ce qui la restreint." },
            { titre: "Le prêt de motif ou de conséquence", t: "On attribue à l'autre un but ou une conséquence qu'il n'a pas posés (« ce que tu veux en réalité, c'est… »)." },
          ],
        },
        {
          b: "ex",
          titre: "des paires qui se répondent",
          t: [
            "« La police devrait être mieux formée à gérer les crises psychiatriques. » **Homme de paille** : « Vous voulez donc désarmer la police. » (Il n'a rien dit de tel.)",
            "Un croyant dit : « La science ne répond pas à toutes les questions. » **Homme de paille** : « Vous voulez remplacer la science par la foi. » (Il constate une limite ; il ne propose pas de substitution.)",
            "Un incroyant dit : « Je n'ai pas de raison de croire à un dieu. » **Homme de paille** : « Il prétend avoir prouvé qu'aucun dieu n'existe. » (Il suspend, il ne démontre pas.)",
            "Les trois exemples sont symétriques à dessein : le procédé ne dépend pas du camp.",
          ],
        },
        {
          b: "h",
          t: "L'homme d'acier",
        },
        {
          b: "p",
          t: "Le contraire est l'**homme d'acier** (on dit aussi homme de fer ; en anglais *steel man*) : on reconstruit le **meilleur** argument plausible de l'adversaire avant de l'attaquer. Anatol Rapoport en a donné une version en quatre règles, que Daniel Dennett a popularisée (*Intuition Pumps*, 2013) : (1) reformule la position de l'autre si clairement et si loyalement qu'il dise « je n'aurais pas mieux dit » ; (2) liste les points d'accord (surtout ceux qui ne sont pas généraux) ; (3) mentionne ce que tu as appris de lui ; (4) **seulement alors**, dis ce que tu as à lui objecter.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le test de la reconnaissance", t: "L'auteur reconnaîtrait-il sa position dans ta reformulation ? Si non, tu n'as pas fini." },
            { titre: "Charité n'est pas réécriture", t: "Si, pour renforcer son argument, tu lui ajoutes des raisons qu'il n'a pas données, **dis-le** : « la meilleure version de ton argument serait… ; voici ce qu'elle appelle. » Sinon, tu mets des mots dans sa bouche, ce qui est l'homme de paille inversé." },
            { titre: "Charité n'est pas indulgence", t: "Quand l'argument est mauvais, on le dit ; la charité demande de ne pas le rendre plus mauvais qu'il n'est." },
            { titre: "Demander", t: "En cas de doute, **pose la question** : « est-ce bien ce que tu veux dire ? » C'est la voie la plus sûre." },
          ],
        },
        {
          b: "rem",
          titre: "renforcer avant de critiquer",
          t: "Popper conseillait de **clarifier et de renforcer** la position de l'adversaire avant de la critiquer ; pour Lakatos, la première étape d'une critique sérieuse est d'améliorer son **articulation déductive**, c'est-à-dire d'expliciter ses prémisses (l'axiomatiser) puis d'en tirer les conséquences. La reformulation idéale des rivales est ainsi une condition de la démonstration dialectique (voir « Justifier une thèse : de la preuve à la démonstration dialectique »).",
        },
        {
          b: "piege",
          titre: "l'accusation d'homme de paille",
          t: "Crier à l'homme de paille à la moindre reformulation est une esquive. Il y en a un quand la reformulation **modifie** le sens ; pas quand elle **explicite** un engagement que l'auteur doit admettre (une conséquence, une prémisse tue qu'il endosse). La frontière se règle en lui posant la question.",
        },
        {
          b: "h",
          t: "Concéder avec art",
        },
        {
          b: "p",
          t: "**Concéder** est aussi une manière de réfuter : on accorde ce qui est juste, on gagne en crédibilité, et l'on désarme l'adversaire en lui montrant que ce qu'il croit essentiel ne suffit pas à sa conclusion. La rhétorique en fait un procédé classique : les orateurs habiles concèdent précisément pour mieux établir leur thèse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Concéder un fait", t: "« C'est exact, les loyers ont augmenté. » On n'a pas à contester ce qui est vrai." },
            { titre: "Concéder pour la discussion (*arguendo*)", t: "« À supposer que ce soit vrai, cela ne suffit pas. » On dit explicitement qu'on **ne s'engage pas** et qu'on veut seulement montrer que la conclusion ne suit pas même ainsi." },
            { titre: "Concéder une partie", t: "« Sur A, tu as raison ; sur B, non. » On **dissocie**, ce qui est plus précis qu'un accord ou un refus globaux." },
            { titre: "Concéder la conclusion, corriger l'argument", t: "« Je suis d'accord avec ta conclusion, mais pas avec cette raison. » Utile quand l'argument est faible et la thèse honorable." },
            { titre: "Concéder une limite à sa propre thèse", t: "« Ma règle a des exceptions : en voici deux. » Une thèse qui avoue ses limites gagne en solidité." },
          ],
        },
        {
          b: "ex",
          titre: "une concession bien faite",
          t: [
            "— « Les éoliennes défigurent les paysages. »",
            "— « Elles modifient le paysage, c'est vrai, et beaucoup de riverains le ressentent : je ne le conteste pas. La question est de savoir si cet effet pèse plus que les émissions évitées et le coût de l'énergie. À mon sens, non, pour trois raisons… »",
            "Elle accorde le fait (**concession d'un fait**), refuse de laisser l'objection trancher à elle seule (**dissociation** entre l'effet constaté et le jugement qu'on en tire), et **déplace** le débat sur ce qu'il faut peser.",
          ],
        },
        {
          b: "piege",
          titre: "les risques de la concession",
          t: "Une concession est un **engagement** : dans un échange, ce que tu as concédé est inscrit à ton compte (voir les « magasins d'engagements » de « Dialogue et dialectique »), et l'adversaire peut s'en servir (« tu as admis que… »). Ne concède pas par politesse ce qui ruine ta thèse ; signale ce que tu concèdes **seulement pour la discussion** ; dis aussi ce que tu ne concèdes pas. Les connecteurs de concession (« certes », « sans doute », « même si ») sont étudiés dans « Persuader : rhétorique et nouvelle rhétorique ».",
        },
        {
          b: "retenir",
          t: [
            "Charité : interpréter l'argument de la meilleure façon plausible, avant de l'attaquer ; test : l'auteur se reconnaît-il ?",
            "Homme de paille : exagérer, simplifier, choisir le maillon faible, arracher au contexte, prêter un motif ; homme d'acier : reconstruire sans réécrire, et le dire.",
            "Concéder : un fait, *arguendo*, une partie, la conclusion seule, une limite ; toujours dire **ce qu'on concède et ce qu'on ne concède pas**.",
          ],
        },
      ],
    },
    {
      id: "repondre",
      titre: "Répondre à une objection",
      blocs: [
        {
          b: "p",
          t: "Quelqu'un te fait une objection, à l'oral ou dans une relecture. Que faire ? Quatre temps : **reformuler**, **situer**, **répondre**, **conclure**. Ils se suivent dans cet ordre, parce que la réponse dépend de ce qu'on a compris et de l'endroit où l'objection porte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Reformuler", t: "Dis l'objection dans sa version la plus forte (« si je comprends bien, tu dis que… »). L'autre se sent compris ; tu t'assures de la bonne cible ; tu gagnes du temps pour réfléchir. S'il corrige, tant mieux." },
            { titre: "2. Situer", t: "Dis **où elle porte** : sur la conclusion, sur l'une des raisons (sape), sur le lien (coupure), sur la suffisance, sur le coût, sur l'alternative. Et **combien elle pèse** : décisive, sérieuse, mineure." },
            { titre: "3. Répondre", t: "Choisis la réponse qui convient à l'endroit visé (voir les cartes ci-dessous) : nier, distinguer, restreindre, absorber, retourner, assumer, ou montrer que l'objection prouve trop ou ne porte pas." },
            { titre: "4. Conclure", t: "Reviens à la thèse : ce qui **reste**, ce qui est **modifié**, ce que l'objection t'a appris. Une réponse sans retour à la thèse laisse le lecteur sans bilan." },
          ],
        },
        {
          b: "h",
          t: "Quelle réponse pour quelle attaque ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objection vise la conclusion (réfutation)", t: "**Pèse les raisons** : montre que les tiennes l'emportent (pesée conductive), ou que leur argument est faible (applique la grille d'« Évaluer un argument »). Ne nie pas qu'il y ait des raisons contraires : ordonne-les." },
            { titre: "L'objection vise une prémisse (sape)", t: "**Étaie-la** (source, exemple, donnée), **remplace-la** par une prémisse plus solide, **restreins-la**, ou montre qu'on peut **s'en passer** (une raison convergente suffit)." },
            { titre: "L'objection vise le garant (coupure)", t: "Montre que le cas est **normal** (pas exceptionnel), **ajoute** la condition qu'elle exige et montre qu'elle est remplie, ou **renforce le fondement** du garant. Si c'est impossible, **restreins la thèse**." },
            { titre: "L'objection vise la suffisance", t: "**Ajoute** des raisons, ou **réduis** la thèse à ce que tes raisons soutiennent." },
            { titre: "L'objection vise le coût ou l'alternative", t: "**Compare** : montre que le coût est moindre ou compensé, que l'alternative est pire ou impossible ; ou **assume** le coût en disant pourquoi." },
            { titre: "L'objection est sans objet", t: "Elle est hors sujet (**pertinence**), elle prouve trop, ou elle suppose ce que tu n'as pas dit (**homme de paille**) : dis-le, **brièvement**, et montre pourquoi." },
          ],
        },
        {
          b: "h",
          t: "Répliquer sans céder",
        },
        {
          b: "p",
          t: "Au sens strict que Panis donne au mot, une **réplique** établit qu'une objection **n'est pas fondée**, sans changer la position défendue ; ses trois types (objection non applicable, déjà traitée, mal fondée) sont décrits dans « Justifier une thèse : de la preuve à la démonstration dialectique », section « Comparer les positions : objection, réplique, problème, critère de préférence ». Modifier sa position (la restreindre, y ajouter une hypothèse) n'est donc pas répliquer : c'est une révision, qui admet que l'objection était en partie pertinente. Ce n'est pas un défaut, on gagne souvent à réviser, mais il faut le dire. Dans les manières de répondre à un contre-exemple (voir plus haut), contester le cas ou assumer la conséquence sont des répliques ; restreindre la thèse ou réviser le concept sont des révisions.",
        },
        {
          b: "rem",
          titre: "ne pas prêter de prétention, mais pouvoir reprocher d'ignorer",
          t: "Reprocher à une position de ne pas résoudre un problème qu'elle ignore est illégitime : elle n'émet pas cette prétention (voir le principe de charité). En revanche, **ne pas reconnaître** une question pertinente peut en soi faire problème. La frontière : la question relève-t-elle du domaine que la position se donne ?",
        },
        {
          b: "ex",
          titre: "une réponse rédigée",
          t: [
            "**Thèse** : la commune devrait planter en priorité les rues commerçantes, où l'îlot de chaleur est le plus fort. **Objection** : « Les commerçants s'y opposeront : les arbres cachent les vitrines et réduisent le stationnement. »",
            "**Reformuler** : « L'objection ne conteste pas le besoin de fraîcheur ; elle soutient que la mesure coûterait trop cher à ceux qu'elle prétend servir. » **Situer** : « Elle vise non ma raison (l'îlot de chaleur) mais le coût de la mesure, et c'est une objection sérieuse : si les commerçants s'y opposent, la mesure peut échouer. » **Répondre** : « Je concède que certains arbres réduisent la visibilité des vitrines et que quelques places de stationnement disparaîtront (**concession d'un fait**). Mais tous les arbres ne produisent pas cet effet : un alignement d'espèces à houppier haut dégage la vue (**distinction**) ; et le bénéfice attendu (fraîcheur, fréquentation estivale) est précisément ce que les commerçants recherchent (**retournement partiel de la raison**). Reste le stationnement : j'accepte cette perte, que je juge compensée (**assomption**). » **Conclure** : « Ma thèse est maintenue, avec deux conditions que l'objection m'a fait voir : le choix des espèces, et la concertation avec les commerçants. »",
          ],
        },
        {
          b: "ex",
          titre: "à l'oral",
          t: [
            "— « Tout cela est bien joli, mais les devoirs, ça forme le caractère. »",
            "— « Si je te comprends bien, tu dis qu'en plus de leur contenu, les devoirs apprennent à travailler seul, ce qui compte. C'est une vraie raison, et je ne la balaie pas. Elle vise ma conclusion : tu estimes que cet apprentissage l'emporte sur l'inégalité. Je réponds de deux façons : le caractère se forme aussi à l'école, avec un adulte qui guide ; et un apprentissage qui dépend de la présence d'un adulte à la maison n'est pas le même pour tous. Donc ma thèse demeure pour le primaire ; je la restreins : pour le collège, je te l'accorde. »",
          ],
        },
        {
          b: "piege",
          titre: "les mauvaises réponses",
          t: "**Répondre à côté** (à une autre objection, plus facile). **Se défendre** (ne pas lire l'objection, mais plaider sa thèse). **Disqualifier** l'objecteur (« tu n'es pas du métier ») au lieu de répondre à son objection : c'est l'attaque contre la personne. **Ne pas répondre** (laisser une objection sérieuse sans réponse). **Tout réfuter** : prétendre que l'objection n'a aucune force quand elle en a. Mieux vaut dire : « je n'ai pas de réponse décisive à cela ; voici ce que cela me fait concéder. »",
        },
        {
          b: "rem",
          titre: "quand ne pas répondre",
          t: "On peut légitimement ne pas répondre à une objection hors sujet, à une objection qui répète une objection déjà traitée, ou à une question posée de mauvaise foi (« as-tu cessé de tromper ? »). On le **dit**, brièvement, au lieu de l'ignorer ; le jugement de l'auditoire est en jeu. Les règles de l'échange et de ses coups permis sont traitées dans « Débattre : l'art de la controverse ».",
        },
      ],
    },
    {
      id: "bilan",
      titre: "Ce qu'il faut retenir, et la suite",
      blocs: [
        {
          b: "retenir",
          t: [
            "Réfuter, c'est choisir un **objectif** (l'argument échoue, la conclusion est fausse, elle est sans appui) et **une cible** (prémisse, garant, conclusion, suffisance), en gardant à l'esprit la charge que chaque attaque fait porter.",
            "Les **armes** : contre-exemple (et ses parades), réduction à l'absurde (qui montre une incohérence, non son origine), parallèle et « prouve trop », distinction, rétorsion, mise au jour d'une prémisse cachée, contestation de la pertinence, dilemme (et ses trois parades).",
            "La **charge de la preuve** pèse sur qui avance ou s'écarte du présumé ; douter n'est pas nier ; le renversement et l'exigence de preuve infinie sont deux abus symétriques.",
            "La **charité** (homme d'acier) précède la réfutation ; l'homme de paille la vide de sens ; la **concession** précise ce qu'on accorde et ce qu'on refuse.",
            "**Répondre** à une objection : reformuler, situer, répondre, conclure ; **répliquer** sans changer de position n'est pas **réviser** (les trois types de réplique sont dans « Justifier une thèse : de la preuve à la démonstration dialectique »).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Chapitre « Les sophismes : les reconnaître, y répondre »", t: "Les fautes qui détournent ces armes : ad hominem, tu quoque, homme de paille, pente glissante, appel à l'ignorance, équivoque." },
            { titre: "Chapitre « Débattre : l'art de la controverse »", t: "Les rôles, les coups permis, l'éthique du débat ; le naqḍ, le manʿ et la muʿāraḍa de la tradition arabe." },
            { titre: "Chapitre « Dialogue et dialectique »", t: "Les engagements, les règles de la discussion critique, les obligationes." },
            { titre: "Chapitre « Persuader : rhétorique et nouvelle rhétorique »", t: "La concession et les connecteurs argumentatifs ; l'art de réfuter devant un auditoire." },
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("r1", 1, ["cibler"], "Réfuter un argument, est-ce nécessairement montrer que sa conclusion est fausse ?", [
      o("Non : on peut montrer seulement que l'argument n'établit pas sa conclusion, qui peut rester vraie.", "Un mauvais argument peut avoir une conclusion vraie ; conclure de l'échec d'un argument à la fausseté de sa conclusion est une faute.", true),
      o("Oui : un argument réfuté a toujours une conclusion fausse.", "C'est la faute du « sophisme du sophisme » : l'échec de l'argument ne dit rien de la vérité de la conclusion."),
      o("Oui, mais seulement si on utilise un contre-exemple.", "Le contre-exemple réfute une généralisation ; il ne rend pas fausse, en général, la conclusion d'un argument."),
    ]),
    vf("r2", 1, ["contre-exemple"], "Un seul contre-exemple, entrant dans la portée d'une généralisation universelle, suffit à la réfuter.", true, "C'est l'asymétrie de l'universel : il faudrait une infinité de cas pour le prouver, un seul suffit pour le réfuter, à condition que le cas soit bien dans sa portée et incontestable."),
    vf("r3", 1, ["charge"], "Celui qui avance une thèse mise en question doit pouvoir la soutenir.", true, "C'est la règle de base de la charge de la preuve : celui qui s'écarte de la position présumée ou qui avance une thèse en répond."),
    qcm("r4", 1, ["charite"], "L'homme de paille consiste à :", [
      o("réfuter une version déformée de la position de l'adversaire, plus facile à abattre.", "On attaque quelque chose que l'autre n'a pas dit, ou une version affaiblie ou exagérée de ce qu'il a dit.", true),
      o("reconstruire le meilleur argument de l'adversaire avant de l'attaquer.", "C'est l'homme d'acier, son contraire."),
      o("concéder un point à l'adversaire pour mieux le convaincre.", "C'est la concession, qui n'a rien à voir avec une déformation."),
    ]),
    vf("r5", 1, ["distinguer"], "Distinguer, c'est montrer qu'un terme a deux sens, l'argument ne tenant que par glissement de l'un à l'autre.", true, "C'est la parade à l'équivoque : dans un sens la prémisse est acceptable, dans l'autre la conclusion suit, mais jamais les deux à la fois."),
    qcm("r6", 1, ["dilemme"], "Nier la disjonction d'un dilemme (« il existe une troisième possibilité ») s'appelle :", [
      o("passer entre les cornes.", "On échappe aux deux alternatives en montrant qu'elles ne sont pas exhaustives : c'est la parade au faux dilemme.", true),
      o("prendre le dilemme par les cornes.", "C'est nier une des conditionnelles (le lien d'une branche à la conclusion), non la disjonction."),
      o("le contre-dilemme.", "C'est bâtir un dilemme de conclusion opposée, avec les mêmes alternatives."),
    ]),
    qcm("r7", 1, ["concession"], "« À supposer que ce soit vrai, cela ne suffit pas à prouver ta conclusion. » C'est une concession :", [
      o("pour la discussion (*arguendo*) : on ne s'engage pas, on montre que la conclusion ne suit pas même ainsi.", "On accorde l'hypothèse sans l'adopter, pour mieux montrer qu'elle ne mène pas où l'adversaire veut.", true),
      o("de la conclusion : on admet qu'elle est vraie.", "On ne se prononce pas sur sa vérité : on dit seulement qu'elle ne suit pas."),
      o("totale : on renonce à discuter.", "Au contraire : on poursuit la discussion en accordant une hypothèse pour en tirer ce qu'elle donne."),
    ]),
    {
      id: "r8",
      niveau: 2,
      notions: ["contre-exemple", "analogie-logique"],
      type: "validite",
      consigne: "« Si le projet est financé (p), l'équipe sera recrutée (q). L'équipe est recrutée. Donc le projet est financé. » L'argument est-il valide ? S'il ne l'est pas, donne un cas qui rend les prémisses vraies et la conclusion fausse.",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "C'est l'affirmation du conséquent. Le contre-modèle : $p$ faux, $q$ vrai (l'équipe est recrutée sur un autre financement). Un raisonnement de même forme et à conclusion évidemment fausse (« s'il pleut, le sol est mouillé ; le sol est mouillé ; donc il pleut », alors qu'on a lavé le trottoir) le démasquerait de façon parlante.",
    },
    {
      id: "r9",
      niveau: 2,
      notions: ["dilemme"],
      type: "validite",
      consigne: "« Ou bien $p$, ou bien $q$ ; si $p$ alors $r$ ; si $q$ alors $r$ ; donc $r$. » Cet argument (le dilemme simple) est-il valide ?",
      premisses: ["p ∨ q", "p → r", "q → r"],
      conclusion: "r",
      explication: "Oui : par cas. La validité ne dit rien de la vérité des prémisses : toute la difficulté d'un dilemme est de savoir si la disjonction est exhaustive et si chaque conditionnelle est vraie.",
    },
    qcm("r10", 2, ["absurde"], "Qu'est-ce qui rend une réduction à l'absurde probante contre un adversaire ?", [
      o("La conséquence est tirée de sa thèse **et de prémisses qu'il accepte**, et elle est inacceptable pour lui.", "L'adversaire ne peut ni nier ses propres engagements ni accepter l'absurde : il doit abandonner la thèse ou un engagement.", true),
      o("La conséquence est inacceptable pour **toi**.", "Une conséquence qui te déplaît ne contraint pas l'adversaire : il peut l'assumer."),
      o("La conséquence est tirée de prémisses que tu es seul à accepter.", "Cela ne l'engage pas : il peut les rejeter."),
    ]),
    qcm("r11", 2, ["renversement"], "Après avoir affirmé sans raison que « les extraterrestres ont visité la Terre », quelqu'un répond à ton doute : « Prouve-moi que c'est faux ! » Que penser de cette réplique ?", [
      o("C'est un renversement abusif de la charge : c'est à celui qui affirme d'en donner les raisons.", "Ton doute ne soutient pas la thèse contraire : tu n'as rien à prouver tant qu'on ne t'a pas donné de raison.", true),
      o("C'est légitime : on doit toujours prouver que ce qu'on nie est faux.", "Douter n'est pas nier : la suspension du jugement n'a pas de charge."),
      o("C'est légitime parce que l'affirmation est négative.", "La forme positive ou négative ne décide pas de la charge : c'est celui qui s'écarte de la position présumée ou avance sans appui qui la porte."),
    ]),
    qcm("r12", 2, ["pertinence"], "« Le candidat a trompé son conjoint ; donc ses propositions de loi sont mauvaises. » Quelle est la réponse qui conteste la pertinence ?", [
      o("« Même si c'est vrai, la qualité d'une loi ne se juge pas à la vie privée de celui qui la propose. »", "On concède la prémisse et l'on nie le lien : le passage de la vie privée à la qualité des lois n'est pas justifié.", true),
      o("« C'est faux : il n'a jamais trompé personne. »", "C'est une sape (contestation de la prémisse), non de la pertinence."),
      o("« Et toi, tu as déjà trompé quelqu'un. »", "C'est une attaque contre la personne (*tu quoque*), qui ne répond pas à l'argument."),
    ]),
    vf("r13", 2, ["retorsion"], "La rétorsion consiste à reprocher à l'adversaire de ne pas faire lui-même ce qu'il dit.", false, "C'est le *tu quoque*, qui vise la personne. La rétorsion montre que la **thèse** (par son contenu, ou par l'acte de la soutenir) se défait elle-même."),
    qcm("r14", 2, ["cachee"], "Quel est le meilleur geste pour attaquer une prémisse implicite d'un argument ?", [
      o("La formuler et demander : « Si je comprends bien, tu supposes que… ; est-ce bien cela ? »", "Tu évites l'homme de paille : s'il l'endosse, tu l'attaques ; s'il la rejette, son argument a un trou ; s'il la nuance, tu évalues sa version.", true),
      o("La lui attribuer et l'attaquer aussitôt.", "Sans vérification, tu risques de lui prêter une prémisse qu'il n'a pas : c'est l'homme de paille."),
      o("L'ignorer : seules les prémisses explicites comptent.", "La prémisse tue est souvent la plus fragile : l'ignorer, c'est se priver de la meilleure cible."),
    ]),
    vf("r15", 2, ["cachee"], "On peut attaquer une prémisse implicite sans vérifier que l'adversaire l'endosse : il suffit de la lui prêter.", false, "Prêter à l'autre une prémisse qu'il n'a pas posée est un homme de paille ; la règle est de la lui faire endosser, ou de la lui demander."),
    qcm("r16", 3, ["analogie-logique"], "« Il n'y a jamais eu d'accident à ce carrefour ; inutile d'y mettre une signalisation. » Quel est le meilleur argument parallèle ?", [
      o("« Il n'y a jamais eu d'incendie dans cet immeuble ; inutile d'y mettre des extincteurs. »", "Même principe (l'absence de sinistre passé justifie l'absence de précaution), autre matière, conclusion évidemment inacceptable.", true),
      o("« Les voitures sont dangereuses ; il faut donc les interdire. »", "Ce n'est pas un parallèle : le principe (absence de sinistre passé) n'est pas repris."),
      o("« Ce carrefour est près d'une école ; il faut donc le sécuriser. »", "C'est une objection de fond, non un parallèle de même forme."),
    ]),
    qcm("r17", 3, ["prouve-trop"], "« Il faut interdire ce produit : il peut être mal utilisé. » Pourquoi cet argument prouve-t-il trop ?", [
      o("Le même principe conduirait à interdire les couteaux, les voitures, les marteaux, que personne ne veut interdire.", "Le principe, appliqué de façon cohérente à d'autres cas de sa portée, donne des conclusions que l'auteur refuse : il doit le restreindre ou l'affiner.", true),
      o("Parce que le produit n'a jamais été mal utilisé.", "Rien ne l'indique, et ce n'est pas le ressort de l'objection."),
      o("Parce que sa conclusion est fausse.", "L'objection ne dit rien de la vérité de la conclusion : elle vise le principe sur lequel on s'appuie."),
    ]),
    qcm("r18", 3, ["distinguer"], "« Tout acte est causé ; ce qui est causé n'est pas libre ; donc aucun acte n'est libre. » Quelle réplique est un distinguo ?", [
      o("« « Causé » peut vouloir dire contraint de l'extérieur, ou avoir des causes (dont mes propres raisons) : dans le premier sens, la majeure est contestable ; dans le second, la mineure suppose ce qu'il faut prouver. »", "On énonce les deux sens et l'on montre qu'aucun ne rend les deux prémisses acceptables à la fois.", true),
      o("« C'est faux, car je me sens libre. »", "C'est une objection de ressenti, qui ne dit rien de la structure de l'argument."),
      o("« Tu dis cela parce que tu es déterministe. »", "C'est une attaque contre la personne : elle ne répond pas à l'argument."),
    ]),
    qcm("r19", 3, ["dilemme"], "« Ce médicament est soit efficace (donc dangereux), soit inefficace (donc inutile) : rejetons-le. » Répondre « il peut être partiellement efficace, ou efficace pour certains patients » est :", [
      o("passer entre les cornes : on nie la disjonction.", "Entre « efficace » et « inefficace », il y a des degrés et des populations : le dilemme est faux.", true),
      o("prendre le dilemme par les cornes : on nie une des conditionnelles.", "Cela consisterait à nier « efficace donc dangereux » ou « inefficace donc inutile »."),
      o("bâtir un contre-dilemme.", "Il aurait fallu construire un dilemme de conclusion opposée."),
    ]),
    qcm("r20", 3, ["renversement", "charge"], "« Je pense que ton plan échouera. — Pourquoi ? — Prouve-moi plutôt qu'il réussira. » Que penser de la dernière réplique ?", [
      o("Annoncer l'échec est une affirmation : on doit donner ses raisons, même si l'on aura aussi à défendre le plan.", "Dire « il échouera » engage une charge ; la renvoyer sans rien avancer est un renversement abusif.", true),
      o("C'est légitime : celui qui propose un plan doit toujours le prouver d'abord.", "Les deux ont des charges : le proposant, de défendre son plan ; le critique, de justifier l'affirmation qu'il fait. Aucune n'efface l'autre."),
      o("Aucune des deux parties n'a rien à prouver.", "Le critique a posé une thèse ; il doit la soutenir."),
    ]),
    vf("r21", 3, ["renversement"], "Quand j'ai avancé une raison solide en faveur de ma thèse, il est abusif d'attendre de l'adversaire qu'il y réponde.", false, "C'est précisément le déplacement légitime de la charge : après une raison suffisante, c'est à l'autre de répondre (question critique, défaiteur). L'abus est d'exiger sans avoir rien avancé."),
    qcm("r22", 3, ["charite"], "Position originale : « La police devrait être mieux formée à gérer les crises psychiatriques. » Laquelle de ces réponses est un homme de paille ?", [
      o("« Vous voulez donc désarmer la police. »", "On attribue à l'autre une thèse qu'il n'a pas posée, beaucoup plus extrême.", true),
      o("« Quelle formation, et pour quel coût ? »", "Une question légitime, qui demande des précisions."),
      o("« Je suis d'accord sur le principe ; discutons du contenu de la formation. »", "Une concession accompagnée d'un déplacement du débat : rien de déformé."),
    ]),
    {
      id: "r23",
      niveau: 3,
      notions: ["dilemme"],
      type: "formaliser",
      phrase: "Soit je dis la vérité, soit je mens ; si je dis la vérité, on me haïra ; si je mens, on me haïra.",
      dictionnaire: { p: "je dis la vérité", q: "je mens", r: "on me haïra" },
      attendue: "(p ∨ q) ∧ (p → r) ∧ (q → r)",
      explication: "Un dilemme se formalise par une disjonction et deux conditionnelles de même conséquent. La parade, ici, consiste à nier la disjonction (on peut se taire) ou une conditionnelle.",
    },
    nb("r24", 3, ["contre-exemple"], "Pour un polyèdre convexe, la formule d'Euler dit que (sommets − arêtes + faces) vaut une valeur constante. Un cube a 8 sommets, 12 arêtes et 6 faces : combien vaut 8 − 12 + 6 ?", 2, "8 − 12 + 6 = 2. Un « cadre » troué, comme un cadre de tableau, donne 0 : c'est un contre-exemple à la formule énoncée pour « tous les polyèdres », qui a conduit à restreindre la thèse (polyèdres convexes) et à préciser le concept."),
    vf("r25", 3, ["pertinence"], "Contester la pertinence d'une raison suppose de nier que la prémisse est vraie.", false, "On peut tout concéder, y compris la prémisse, et dire : « même si c'est vrai, cela ne soutient pas ta conclusion. » C'est une attaque contre le lien, non contre la prémisse."),
    qcm("r26", 3, ["repondre"], "Dans les quatre temps de la réponse à une objection (reformuler, situer, répondre, conclure), que fait-on en **situant** ?", [
      o("On dit où l'objection porte (conclusion, prémisse, garant, suffisance, coût) et combien elle pèse.", "Cela commande le type de réponse : on n'étaye pas un garant comme on étaye une prémisse.", true),
      o("On répond directement à l'objection.", "C'est le troisième temps, après avoir compris et situé."),
      o("On revient à sa thèse pour dire ce qui reste.", "C'est le quatrième temps : conclure."),
    ]),
    qcm("r27", 4, ["retorsion"], "« Il ne faut croire que ce qui est scientifiquement démontré. » Laquelle de ces objections est une **rétorsion** ?", [
      o("« Ce principe est-il lui-même scientifiquement démontré ? S'il ne l'est pas, il faut, selon lui, ne pas le croire. »", "Le principe, appliqué à lui-même, se défait : il ne peut être soutenu tel quel.", true),
      o("« Tu dis cela parce que tu travailles dans un laboratoire. »", "C'est une attaque contre la personne, non une rétorsion."),
      o("« Cette idée est très ancienne. »", "C'est un argument génétique, qui ne dit rien de la vérité de la thèse."),
    ]),
    qcm("r28", 4, ["dilemme"], "Une mère dit à son fils : « Si tu dis la vérité, les hommes te haïront ; si tu mens, les dieux te haïront ; donc ne fais pas de politique. » Il répond : « Si je dis la vérité, les dieux m'aimeront ; si je mens, les hommes m'aimeront ; donc j'en ferai. » Sa réplique est :", [
      o("un contre-dilemme : mêmes alternatives, conclusion opposée.", "Il ne réfute pas le premier dilemme ; il montre que cette forme d'argument prouve aussi bien le contraire.", true),
      o("une manière de passer entre les cornes : il nie la disjonction.", "Il garde la disjonction (vérité ou mensonge) ; il en change les conséquences."),
      o("une manière de prendre le dilemme par les cornes.", "Il ne nie pas une conditionnelle : il en construit d'autres."),
    ]),
    qcm("r29", 4, ["prouve-trop"], "« Nos sens nous trompent parfois ; ne croyons donc aucun de nos sens. » Pourquoi cet argument prouve-t-il trop ?", [
      o("Pour savoir que les sens trompent, il faut se fier à d'autres perceptions et à leur comparaison : l'argument ruine sa propre prémisse.", "Un principe de défiance totale s'applique à lui-même : il ne prouve que la prudence, non le rejet en bloc.", true),
      o("Parce que les sens ne trompent jamais.", "Les illusions existent : la prémisse est vraie."),
      o("Parce que la forme de l'argument est invalide.", "Le défaut n'est pas la forme, mais la portée du principe qu'il met en œuvre."),
    ]),
    qcm("r30", 4, ["renversement", "charge"], "A : « Un fantôme hante cette maison. » B : « Je ne vois aucune raison de le croire. » A : « Tu n'as pas prouvé qu'il n'y en a pas : tu dois donc admettre qu'il y en a un. » Quelle est la meilleure analyse ?", [
      o("A commet un appel à l'ignorance et renverse la charge : B suspend son jugement, ne soutient aucune thèse et n'a donc rien à prouver.", "L'absence de réfutation ne vaut pas confirmation, et douter n'est pas affirmer le contraire.", true),
      o("B doit prouver qu'il n'y a pas de fantôme.", "B n'a rien affirmé : il n'a donc pas de thèse à soutenir."),
      o("A a raison, car B n'a rien réfuté.", "Une thèse non réfutée reste sans appui : elle n'est pas pour autant établie."),
    ]),
    qcm("r31", 4, ["concession"], "Laquelle de ces formulations est la meilleure concession ?", [
      o("« Je t'accorde que le coût est élevé, et je ne le conteste pas ; je ne t'accorde pas qu'il suffise à rejeter la mesure, car ses bénéfices me semblent supérieurs. »", "Elle dit exactement ce qu'on accorde et ce qu'on ne concède pas, et elle déplace le débat sur la pesée.", true),
      o("« Tu as raison sur tout ; malgré cela, je maintiens ma thèse. »", "Une concession globale suivie d'un refus : incohérente, et exploitable (« tu as admis que… »)."),
      o("« Peu importe ce que tu dis : ma thèse est la bonne. »", "Ce n'est pas une concession, c'est une fin de non-recevoir."),
    ]),
    vf("r32", 4, ["charite"], "L'homme d'acier consiste à inventer l'argument le plus fort possible, même s'il n'a aucun rapport avec ce que l'autre a dit.", false, "La charité doit rester **fidèle** à ce que l'auteur a dit et pourrait endosser. Si l'on renforce son argument en lui ajoutant des raisons, on le dit : sinon on lui prête des mots, ce qui est l'homme de paille inversé."),
    qcm("r33", 4, ["cibler"], "Parmi les attaques, lesquelles ne t'obligent **pas** à soutenir la thèse contraire ?", [
      o("La sape et la coupure : tu peux accorder la conclusion éventuelle et seulement contester une prémisse ou le lien.", "Tu ne soutiens aucune thèse nouvelle : tu n'as donc pas de charge nouvelle.", true),
      o("La réfutation : elle est la plus directe.", "Elle t'oblige à avancer une raison de la thèse contraire, donc à la défendre."),
      o("Toutes également.", "Elles n'engagent pas de la même façon."),
    ]),
    qcm("r34", 5, ["absurde"], "Une réduction à l'absurde tire, d'une thèse *T* et de prémisses *E* acceptées par l'adversaire, une contradiction. Que prouve-t-elle exactement ?", [
      o("Que *T* et *E* ne peuvent être tenus ensemble ; pour rejeter *T*, encore faut-il que l'adversaire soit plus attaché à *E* qu'à *T*.", "Elle établit l'incohérence de l'ensemble, non laquelle de ses parties abandonner : l'adversaire peut renoncer à *E*.", true),
      o("Que *T* est fausse, quoi qu'il arrive.", "Cela suppose *E* incontestable, ce qui n'est pas acquis."),
      o("Que *E* est fausse.", "Rien ne désigne *E* plutôt que *T* : c'est l'ensemble qui est incohérent."),
    ]),
    qcm("r35", 5, ["distinguer"], "« Dieu connaît l'avenir ; ce que Dieu connaît est nécessaire ; donc l'avenir est nécessaire. » Le distinguo classique de Boèce et de Thomas d'Aquin oppose :", [
      o("la nécessité de la conséquence (nécessairement, si Dieu sait que p, alors p) et la nécessité du conséquent (si Dieu sait que p, alors p est nécessaire en soi).", "L'argument passe de la première, vraie, à la seconde, qui ne suit pas : c'est un glissement de portée.", true),
      o("le savoir de Dieu et le savoir des hommes.", "La distinction porte sur la portée de la nécessité, non sur la nature du savoir."),
      o("le passé et l'avenir.", "L'argument porte sur l'avenir ; la distinction est celle de la portée de la nécessité."),
    ]),
    qcm("r36", 5, ["contre-exemple"], "Face au contre-exemple de Gettier à l'analyse « savoir = croyance vraie justifiée », laquelle de ces parades est **légitime** ?", [
      o("Ajouter ou modifier une condition de l'analyse pour exclure ces cas, en justifiant cette modification indépendamment du seul but de sauver l'analyse.", "C'est la restriction ou la révision du concept, légitimes quand elles sont motivées par autre chose que la défense de la thèse.", true),
      o("Dire que ce n'est pas un vrai cas de savoir, **par définition**.", "C'est écarter le monstre sans raison indépendante : la thèse devient infalsifiable."),
      o("Ignorer le cas, car un seul contre-exemple ne compte pas.", "Contre une thèse universelle, un seul suffit."),
    ]),
    qcm("r37", 5, ["repondre", "concession"], "Thèse : « Il faut généraliser les menus végétariens à la cantine. » Objection : « Les enfants n'en mangeront pas. » Quelle réponse suit le mieux les quatre temps (reformuler, situer, répondre, conclure) ?", [
      o("« L'objection soutient que la mesure échouerait faute d'adhésion : elle vise son efficacité, non son intérêt. Je concède que c'est un risque réel ; des cantines qui ont préparé et accompagné leurs menus en rapportent l'acceptation (à documenter). Ma thèse demeure, avec une condition : préparation et suivi. »", "Elle reformule, situe l'objection, concède ce qui est juste, répond, puis revient à la thèse en la modifiant.", true),
      o("« Les enfants mangeront ce qu'on leur donne. »", "C'est une dénégation sans raison, qui ne répond pas à l'objection."),
      o("« Tu dis cela parce que tu n'aimes pas les légumes. »", "C'est une attaque contre la personne, qui n'examine pas l'objection."),
    ]),
    qcm("r38", 5, ["charge", "charite"], "Dans un débat où l'un affirme que Dieu existe et l'autre le nie, qui a la charge de la preuve ?", [
      o("Cela dépend des règles que les deux se donnent : chaque partie qui avance une thèse doit la soutenir, celle qui suspend son jugement n'a rien à prouver, et le désaccord sur la présomption est lui-même à discuter avec des raisons.", "Le débat entre une présomption d'athéisme et l'idée qu'une croyance peut être de base montre qu'on ne règle pas la charge par un geste ; il faut en convenir avant d'argumenter.", true),
      o("Toujours le croyant.", "Cette réponse suppose, sans la justifier, la présomption d'athéisme, que d'autres contestent."),
      o("Toujours l'incroyant.", "Elle suppose, sans la justifier, la présomption inverse : aucune des deux ne s'impose sans argument."),
    ]),

    vf("r39", 1, ["objection"], "Toute objection est une réfutation de la thèse visée.", false, "La réfutation (montrer que la conclusion est fausse) n'est qu'une espèce d'objection : on peut aussi objecter qu'une position est incomplète, imprécise ou mal justifiée, sans la dire fausse."),
    qcm("r40", 2, ["objection"], "Le Yéti n'est pas réfuté, mais on n'en a capturé aucun spécimen et les témoignages sont vagues et contradictoires. De quel genre d'objection s'agit-il ?", [
      o("D'une objection de justification : la croyance est sans appui suffisant, ce qui n'est pas une réfutation.", "L'objection ne dit pas que le Yéti n'existe pas ; elle dit que l'adhésion n'est pas justifiée.", true),
      o("D'une réfutation : le Yéti n'existe pas.", "Rien n'établit son inexistence : on montre seulement que la thèse n'est pas soutenue."),
      o("D'un homme de paille.", "Aucune thèse n'est déformée."),
    ]),
    qcm("r41", 3, ["objection"], "Qu'est-ce qui caractérise une critique interne ?", [
      o("Elle montre que la position ne tient pas ses propres promesses (contradictions, lacunes de justification, inadéquation à ce qu'elle prétend expliquer), sans devoir traduire la théorie adverse dans sa propre langue.", "Elle prend la position sur ses propres exigences ; opposer la thèse contraire n'est qu'une divergence.", true),
      o("Elle oppose simplement à la thèse la thèse contraire.", "Ce n'est pas une objection au sens strict : une divergence ne montre pas que la position échoue à ses propres exigences."),
      o("Elle consiste à réfuter une à une toutes les théories rivales.", "C'est la justification par exclusion, qui est une autre démarche."),
    ]),
    vf("r43", 3, ["replique"], "Restreindre sa thèse devant une objection est une réplique au sens strict : la position reste la même.", false, "Restreindre admet que l'objection était en partie pertinente et donne une autre position. Une réplique au sens strict établit que l'objection n'est pas fondée sans rien changer à la position."),
    qcm("r44", 4, ["replique"], "En 2011, une expérience mesure des neutrinos plus rapides que la lumière, ce qui contredit la relativité restreinte ; l'écart venait d'un défaut de connexion d'une fibre optique. De quel type est la réplique ?", [
      o("Type 3 : l'objection est applicable et la théorie n'y répond pas, mais l'objection repose sur une observation erronée.", "Le désaccord disparaît parce que la mesure était fautive, non parce que la théorie y répondait.", true),
      o("Type 1 : l'objection n'est pas applicable.", "Elle l'est : la vitesse de la lumière est bien l'une des prétentions de la théorie."),
      o("Type 2 : la théorie répond déjà.", "La théorie n'a rien à répondre : c'est la mesure qui était erronée."),
    ]),
    qcm("r49", 3, ["comprendre"], "En grec ancien, *hylè* désigne d'abord le bois de construction, avant de devenir chez Aristote un principe ontologique, la matière. Que montre cet exemple ?", [
      o("Que le sens d'un mot peut être lié à des expériences perdues : qui ignore cette histoire manque une part de ce que le concept dit.", "C'est l'un des obstacles du vocabulaire pour comprendre une position étrangère.", true),
      o("Qu'Aristote s'est trompé en reprenant un mot de charpentier.", "Rien ne montre une erreur : le glissement de sens est un fait d'histoire du langage."),
      o("Qu'une étymologie prouve la nature de la matière.", "Une étymologie renseigne sur l'histoire d'un mot, non sur la nature de la chose."),
    ]),
    vf("r50", 3, ["comprendre"], "Une reconstruction rationnelle d'une position doit toujours être précédée d'une reconstruction factuelle complète.", false, "La reconstruction factuelle peut précéder la rationnelle mais n'est pas nécessaire : on peut reconstruire à partir de fragments d'une théorie."),
    qcm("r51", 2, ["differences"], "Pour réfuter un raisonnement par analogie, on peut :", [
      o("relever les différences pertinentes entre les cas comparés.", "Si elles l'emportent sur les ressemblances, le fondement de l'analogie s'écroule.", true),
      o("multiplier les points de ressemblance.", "Cela renforce l'analogie au lieu de l'attaquer."),
      o("nier toute analogie par principe.", "C'est une dénégation sans examen, qui n'atteint pas le garant."),
    ]),
    vf("r52", 3, ["differences"], "N'importe quelle différence entre deux cas suffit à ruiner une analogie.", false, "La différence doit porter sur ce qui fonde le garant : une différence de couleur ne ruine pas une analogie juridique. Quand l'analogie ne prétend qu'à une ressemblance partielle, il faut peser ressemblances et différences."),
    qcm("r53", 3, ["dilemme"], "Réfuter les rivales d'une thèse la soutient, à condition que :", [
      o("les rivales épuisent les possibilités.", "Sinon la thèse peut rester fausse alors que toutes les rivales connues sont écartées : c'est un faux dilemme.", true),
      o("la thèse soit populaire.", "La popularité n'a aucun rapport avec l'exhaustivité."),
      o("il y ait au moins trois rivales.", "Leur nombre est sans importance : il faut qu'elles couvrent toutes les possibilités."),
    ]),
    qcm("r54", 4, ["holisme"], "L'hypothèse $p$ et les hypothèses auxiliaires $q$ entraînent la prédiction $r$ ; on observe que $r$ est fausse. Que peut-on conclure ?", [
      o("Que $p$ et $q$ ne sont pas vraies ensemble : $¬p ∨ ¬q$.", "Le modus tollens porte sur la conjonction : c'est l'ensemble de la théorie et de ses auxiliaires qui est mis en cause.", true),
      o("Que $p$ est fausse.", "On ne peut en tirer $¬p$ seul : l'hypothèse auxiliaire $q$ peut être la fautive."),
      o("Que $q$ est fausse.", "Pas davantage : c'est peut-être $p$ qui l'est."),
    ]),
    {
      id: "r55",
      niveau: 4,
      notions: ["holisme"],
      type: "validite",
      consigne: "« Si l'hypothèse (p) et les auxiliaires (q) sont vraies, la prédiction (r) se réalise. La prédiction ne se réalise pas. Donc l'hypothèse (p) est fausse. » Cet argument est-il valide ?",
      premisses: ["(p ∧ q) → r", "¬r"],
      conclusion: "¬p",
      explication: "Non : $p$ vrai, $q$ faux et $r$ faux rend les prémisses vraies et la conclusion fausse. Le test ne met en cause que l'ensemble $p ∧ q$ (thèse de Duhem et Quine) ; on ne peut pas décider seul que $p$ est la fautive.",
    },
    {
      id: "r56",
      niveau: 3,
      notions: ["holisme"],
      type: "validite",
      consigne: "Avec les mêmes prémisses, la conclusion « $p$ est fausse ou $q$ est fausse » est-elle valide ?",
      premisses: ["(p ∧ q) → r", "¬r"],
      conclusion: "¬p ∨ ¬q",
      explication: "Oui : c'est le modus tollens sur la conjonction, car $¬(p ∧ q)$ équivaut à $¬p ∨ ¬q$. C'est tout ce que le test permet de conclure.",
    },
    qcm("r57", 5, ["absurde"], "Passer de « la négation de $p$ mène à l'absurde » à « $p$ est vrai » suppose :", [
      o("le tiers exclu (ou l'élimination de la double négation), que la logique intuitionniste refuse.", "La non-contradiction donne seulement que la négation de $p$ est écartée, c'est-à-dire $¬¬p$ ; passer à $p$ exige le tiers exclu.", true),
      o("seulement la non-contradiction.", "Elle suffit pour conclure à $¬p$ quand $p$ mène à l'absurde, mais non pour passer de $¬¬p$ à $p$."),
      o("seulement le modus ponens.", "Le modus ponens n'élimine pas la double négation."),
    ]),
    qcm("r59", 4, ["charite", "comprendre"], "Au sens large (Davidson, Hollis), que demande le principe de charité pour les pratiques et croyances étrangères ?", [
      o("Supposer d'abord qu'autrui est rationnel, et n'admettre l'irrationalité qu'après avoir écarté l'hypothèse qu'il agit sur ses meilleures raisons.", "L'étrangeté apparente d'un propos n'est pas une preuve d'irrationalité.", true),
      o("Approuver toutes les croyances d'autrui.", "Comprendre n'est pas approuver : la charité n'est pas l'indulgence."),
      o("Réécrire ses croyances dans les siennes en supprimant ce qui ne s'y plie pas.", "Ce serait mettre des mots dans sa bouche, l'inverse de la charité."),
    ]),
    vf("r60", 3, ["charge"], "Celui qui prétend qu'une justification ultime et définitive est possible n'a rien à prouver : c'est à ses critiques de montrer que toute fondation reste provisoire.", false, "Il avance une thèse très forte, qui s'écarte de la position présumée de nos connaissances finies : la charge de la preuve pèse sur celui qui prétend à l'absolu."),

    qcm("r61", 1, ["contre-exemple"], "« Tous les mammifères mettent au monde des petits vivants. » Lequel de ces cas est un contre-exemple ?", [
      o("L'ornithorynque : c'est un mammifère, et il pond des œufs.", "Il entre dans la portée de la thèse (c'est un mammifère) et il la viole (il pond) : un seul cas de ce genre suffit contre « tous ».", true),
      o("La poule : elle pond des œufs.", "Elle n'est pas un mammifère : elle est hors de la portée de la thèse, qui ne dit rien des oiseaux."),
      o("La baleine : elle vit dans l'eau.", "C'est bien un mammifère, mais elle met au monde des petits vivants : elle confirme la thèse au lieu de la violer."),
    ]),
    qcm("r62", 2, ["contre-exemple"], "Devant l'ornithorynque, ton interlocuteur répond : « ce n'est pas un vrai mammifère ». Que penser de cette parade ?", [
      o("Elle écarte le monstre sans raison indépendante, car l'ornithorynque a les traits qui définissent les mammifères ; la parade honnête est de restreindre la thèse.", "Exclure un cas gênant par définition, sans motif propre, rend la thèse infalsifiable ; la restreindre la rend plus étroite, mais vraie.", true),
      o("Elle est toujours légitime : on peut définir les mots comme on veut.", "Une définition changée pour le seul besoin de la thèse, c'est le « vrai Écossais »."),
      o("Elle réfute le contre-exemple.", "Elle ne le réfute pas : elle le déclare hors jeu, sans raison qui tienne à autre chose que la thèse."),
    ]),
    qcm("r63", 2, ["absurde"], "« On ne doit rien croire qu'on n'ait vérifié soi-même. » Quelle conséquence, tirée des engagements de celui qui le soutient, réduit sa thèse à l'absurde ?", [
      o("Il ne devrait pas croire sa propre date de naissance, qu'il tient de ses parents et de l'état civil, alors qu'il juge absurde d'en douter.", "La conséquence découle de sa thèse et de ce qu'il admet, et il la refuse lui-même : il doit abandonner ou restreindre sa thèse.", true),
      o("Vérifier soi-même prend beaucoup de temps.", "C'est un inconvénient, non une absurdité : il peut l'accepter sans renoncer à sa thèse."),
      o("Les savants se trompent parfois.", "Cela ne découle pas de sa thèse, et lui donnerait plutôt une raison de vérifier."),
    ]),
    {
      id: "r64",
      niveau: 2,
      notions: ["absurde"],
      type: "validite",
      consigne: "Soit $p$ : « on ne doit rien croire qu'on n'ait vérifié soi-même », et $q$ : « je ne dois pas croire ma date de naissance ». Si $p$, alors $q$ ; or $q$ est faux, puisqu'il est raisonnable de croire sa date de naissance. Peut-on conclure $¬p$ ?",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "Oui : c'est le modus tollens. Si $p$ entraîne $q$ et que $q$ est faux, $p$ ne peut pas être vrai. Toute la force de la réduction tient à ce que l'adversaire admet lui-même les deux prémisses.",
    },
    qcm("r65", 3, ["distinguer"], "« Tout le monde a le droit de donner son avis ; donc mon avis sur ce diagnostic vaut celui du médecin. » Quel distinguo désamorce l'argument ?", [
      o("Le droit de parler, que chacun a, et la valeur d'un avis, qui dépend de la compétence : au premier sens la conclusion ne suit pas, au second la prémisse est fausse.", "Aucun des deux sens ne rend à la fois la prémisse vraie et la conclusion valable : l'argument ne tient que par glissement.", true),
      o("L'avis du médecin et celui du pharmacien.", "Ce n'est pas le terme charnière : l'argument glisse sur « avoir le droit de donner son avis »."),
      o("Aucun : l'argument est valide et ses prémisses sont vraies.", "La prémisse n'est vraie qu'au sens du droit de parler, où la conclusion ne suit pas."),
    ]),
    qcm("r67", 3, ["objection"], "Le modèle standard de la physique des particules décrit trois des quatre interactions fondamentales, mais pas la gravité. Rapportée à l'ambition de tout décrire, quelle objection lui fait-on ?", [
      o("Une insuffisance : il est juste, mais ne rend pas compte de tout ce dont il prétendrait rendre compte.", "L'objection ne dit pas qu'il est faux : elle dit qu'il ne tient pas toute sa promesse.", true),
      o("Une réfutation : il est faux.", "Rien de ce qu'il décrit n'est démenti ; il lui manque un domaine, ce qui est autre chose."),
      o("Une imprécision : ses prédictions sont trop vagues pour être testées.", "Ses prédictions sont au contraire très précises et très bien vérifiées."),
    ]),
    vf("r66", 3, ["absurde"], "Quand Benjamin Constant lui objecta qu'un devoir absolu de véracité obligerait à dire la vérité à un assassin, Kant restreignit son principe.", false, "Kant a assumé la conséquence (1797) : on ne doit pas mentir, même à l'assassin. Une réduction à l'absurde ne contraint que celui qui refuse la conséquence ; à qui l'assume, elle impose seulement d'en payer le prix."),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
