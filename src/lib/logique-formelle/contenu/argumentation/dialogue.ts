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

const chaine = cad("abc", "ab bc");
const tri = cad("abc", "ab bc ca");
const duo = cad("ab", "ab ba");

export const dialogue: Chapitre = {
  id: "dialogue",
  titre: "Dialogue et dialectique",
  resume: "L'argumentation comme dialogue : situation argumentative, engagements de Hamblin, types de dialogues de Walton et Krabbe, règles de la discussion critique et sophismes, structure de jeu de la dialectique d'Aristote et obligationes, pourquoi la dialectique (Wolff), logique dialogique de Lorenzen et Lorenz, jeux de preuve et arbres de dialogue pour les sémantiques de Dung, dialectique comparative de Panis.",
  notions: [
    { id: "types", nom: "Les types de dialogues (Walton et Krabbe)" },
    { id: "engagements", nom: "Engagements et jeux de dialogue (Hamblin, Mackenzie)" },
    { id: "regles", nom: "Les règles de la discussion critique (pragma-dialectique)" },
    { id: "sophismes", nom: "Sophismes comme violations des règles du dialogue" },
    { id: "topiques", nom: "La dialectique d'Aristote : demandeur et répondeur" },
    { id: "obligationes", nom: "Les obligationes médiévales" },
    { id: "jadal", nom: "La controverse dans la tradition arabe" },
    { id: "lorenzen", nom: "La logique dialogique de Lorenzen et Lorenz : attaque et défense" },
    { id: "strategie", nom: "Stratégie gagnante et validité" },
    { id: "classique-int", nom: "Règles classique et intuitionniste du dialogue" },
    { id: "jeux-dung", nom: "Jeux de preuve pour les sémantiques de Dung" },
    { id: "hintikka", nom: "Jeux sémantiques de Hintikka et jeux dialogiques" },
    { id: "situation-arg", nom: "Situation argumentative, argumentation intérieure et dialogique (Plantin)" },
    { id: "wolff-pratique", nom: "Pourquoi la dialectique : une pratique avant une doctrine (Wolff, Pelletier), ses quatre fonctions" },
    { id: "niveaux-demande", nom: "Les deux niveaux de demande : le problème, puis les prémisses (Topiques, Robinson)" },
    { id: "investigation", nom: "La dialectique, investigation permanente ; l'illusion d'évidence" },
    { id: "dispute", nom: "Pourquoi un dialogue et une dispute : Pelletier, Viano, Calliclès, Schaerer" },
    { id: "trois-procedures", nom: "Science, dialectique, rhétorique : cadre, contradiction, personnes et fonctions (Wolff)" },
    { id: "democratique", nom: "Régime démocratique de vérité : qui parle n'est pas qui juge" },
    { id: "arbre-dialogue", nom: "Arbre de dialogue et marquage U/D (Amgoud et Cayrol)" },
  ],
  sections: [
    {
      id: "tournant",
      titre: "L'argumentation comme dialogue",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici, on a regardé des arguments et des attaques comme des objets. Mais argumenter, c'est aussi **échanger** : l'un avance, l'autre objecte, le premier répond. Ce chapitre étudie le dialogue comme un jeu réglé, dont les règles distinguent les coups permis des coups fautifs et définissent ce que c'est qu'**avoir raison**. C'est le **tournant dialectique** évoqué au premier chapitre (« La structure d'un argument »).",
        },
        {
          b: "histoire",
          titre: "Hamblin, Lorenzen, 1958-1970",
          t: "Paul Lorenzen présente en 1958 « Logik und Agon » (publié en 1960), le premier jeu de dialogue pour la logique. En 1970, Charles Hamblin publie *Fallacies*, qui critique le « traitement standard » des sophismes (un sophisme serait un argument qui paraît valide sans l'être) et propose des systèmes de dialogue formels ; en 1971, « Mathematical models of dialogue » (*Theoria*). Douglas Walton et Erik Krabbe (*Commitment in Dialogue*, 1995) en tirent une typologie. La pragma-dialectique de van Eemeren et Grootendorst (1984, 2004) donne dix règles de la discussion.",
        },
        {
          b: "rem",
          t: "« Dialectique » a plusieurs sens. Il s'agit ici de la **dialectique au sens aristotélicien** : l'art de discuter à partir d'opinions admises, selon des règles. Rien à voir avec la dialectique hégélienne ou marxiste.",
        },
        {
          b: "def",
          titre: "situation argumentative (Plantin)",
          t: "Pour Christian Plantin, il y a **situation argumentative** quand deux discours opposés coexistent et se mesurent : leur opposition définit une **question**. L'interaction argumentative est la confrontation où se construisent, autour de cette question, des réponses antagonistes. Trois **modalités discursives** y correspondent : le discours de **proposition**, le discours d'**opposition** et la **question** elle-même. Elles répondent aux trois rôles (Proposant, Opposant, Tiers) que présente le chapitre « La structure d'un argument » : le Tiers est celui qui porte la question, public ou juge.",
        },
        {
          b: "ex",
          titre: "une situation argumentative",
          t: [
            "Proposant : « Il faut généraliser le télétravail. » Opposant : « Non, il ne le faut pas. »",
            "Le Tiers n'a rien dit, mais c'est lui que la situation désigne : la question « Faut-il généraliser le télétravail ? » naît de l'opposition des deux discours, et c'est à son sujet qu'ils se mesurent.",
          ],
        },
        {
          b: "rem",
          titre: "tout n'est pas argumentatif, et pas au même degré",
          t: "Cette conception est **restreinte** : tout discours n'est pas argumentatif, et le niveau argumentatif ne se confond pas avec le niveau sémantique (le sens d'un énoncé n'est pas sa fonction dans une confrontation). Ce qui est argumentatif l'est en outre **plus ou moins** : une affirmation lancée seule l'est peu, une réponse point par point à une objection l'est pleinement. Le chapitre retient de Plantin cette idée de gradation : un échange est d'autant plus un dialogue argumentatif que les deux voix se répondent.",
        },
        {
          b: "rem",
          titre: "argumenter seul, argumenter à plusieurs",
          t: "Les théories logiques de l'argumentation des chapitres précédents (arguments, attaques, extensions) modélisent le plus souvent un agent rationnel **idéal et seul**, qui produit ses arguments, les compare et conclut : c'est l'argumentation **intérieure**. Ce chapitre étudie l'argumentation **dialogique** : plusieurs agents s'échangent des arguments, et le résultat dépend de leurs coups. Les deux se rejoignent : un agent seul pèse ses raisons en jouant les deux rôles, et la modélisation d'un dialogue coopératif entre plusieurs agents, fondée sur l'argumentation logique, est un prolongement naturel de ces systèmes.",
        },
      ],
    },
    {
      id: "types",
      titre: "Les types de dialogues",
      blocs: [
        {
          b: "def",
          titre: "type de dialogue",
          t: "Walton et Krabbe (1995) distinguent les dialogues par leur **situation initiale**, le **but de chaque participant** et le **but du dialogue**. Le même argument (par exemple l'appel à un expert) se juge différemment selon le dialogue où il intervient.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Persuasion", t: "Situation : conflit d'opinions. But : résoudre ou clarifier le conflit. Chacun cherche à persuader l'autre." },
            { titre: "Enquête", t: "Situation : ignorance générale. But : prouver ou réfuter une hypothèse, établir un fait." },
            { titre: "Négociation", t: "Situation : conflit d'intérêts. But : un arrangement raisonnable. Chacun cherche son avantage." },
            { titre: "Recherche d'information", t: "Situation : l'un sait, l'autre non. But : transmettre l'information." },
            { titre: "Délibération", t: "Situation : dilemme pratique. But : décider de la meilleure ligne d'action." },
            { titre: "Éristique", t: "Situation : conflit personnel. But : frapper verbalement l'adversaire, gagner à tout prix. C'est le terrain du sophisme intéressé." },
          ],
        },
        {
          b: "p",
          t: "D'autres types ont été proposés ensuite (par exemple le dialogue de découverte). Les dialogues sont souvent **mixtes** et **emboîtés** : une négociation contient des moments de persuasion ; une enquête, des demandes d'information. Un **glissement de dialogue** (*dialogue shift*) est un passage d'un type à un autre ; il est légitime s'il sert le but commun, fautif s'il est utilisé pour esquiver (passer de la persuasion à l'éristique pour insulter).",
        },
        {
          b: "rem",
          titre: "des offres, des récompenses, des menaces",
          t: "Dans une négociation, les agents ne s'échangent pas seulement des raisons : ils s'échangent des **offres**. Amgoud et Prade (2005) étendent l'argumentation logique à ces échanges : à côté des arguments qui expliquent, ils introduisent des arguments de **récompense** (« je te donne ceci si tu acceptes ») et de **menace** (« il t'en coûtera si tu refuses »). Ce même coup est fautif dans une persuasion, où la menace viole la règle de liberté (voir plus bas), mais licite dans une négociation, où l'on traite d'intérêts : on juge un coup par le dialogue où il se joue.",
        },
      ],
    },
    {
      id: "engagements",
      titre: "Engagements et systèmes de dialogue",
      blocs: [
        {
          b: "def",
          titre: "magasin d'engagements",
          t: "Chez Hamblin, chaque participant a un **magasin d'engagements** (*commitment store*) : l'ensemble des propositions qu'il a avancées ou acceptées et pas retirées. Les coups (**locutions**) modifient les magasins : **affirmer** $φ$ l'ajoute au sien ; **retirer** $φ$ l'en ôte ; **mettre en question** $φ$ ou **contester** $φ$ demande à l'autre de justifier ; **accepter** $φ$ l'ajoute au sien. On juge un coup à ce que les engagements l'obligent à faire.",
        },
        {
          b: "ex",
          titre: "un petit dialogue",
          t: [
            "A : « Il faut interdire les voitures dans le centre. » (le magasin de A reçoit cette thèse)",
            "B : « Pourquoi ? » (contestation : A doit justifier)",
            "A : « Parce que l'air y est pollué. » (nouvel engagement, avec la raison)",
            "B : « D'accord pour la pollution, mais il faut aussi desservir les commerces. » (B s'engage sur la pollution et avance une objection)",
            "Le magasin de B contient désormais « l'air est pollué » : il ne peut plus le nier sans se rétracter ; la charge de la preuve s'est déplacée.",
          ],
        },
        {
          b: "p",
          t: "Jim Mackenzie (1979) propose le système DC, avec cinq types de locutions (affirmation, retrait, question, contestation, demande de résolution) et des règles qui interdisent par exemple la pétition de principe. Les magasins de Hamblin étaient **cumulatifs** (on n'y retire rien) ; celui de DC est **non cumulatif** : on peut retirer un engagement, et c'est ce qui permet à Mackenzie de définir la pétition de principe comme un coup fautif. Le but de ces systèmes est de caractériser précisément les coups fautifs sans les déclarer simplement invalides.",
        },
      ],
    },
    {
      id: "regles",
      titre: "Les règles de la discussion critique et les sophismes",
      blocs: [
        {
          b: "def",
          titre: "discussion critique",
          t: "Dans la **pragma-dialectique** (van Eemeren et Grootendorst), une discussion critique est une persuasion réglée en quatre stades : **confrontation** (le désaccord apparaît), **ouverture** (on convient des règles et des points de départ), **argumentation** (on avance et on met à l'épreuve les arguments), **conclusion** (on constate le résultat). Dix règles garantissent la raisonnabilité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Liberté** : on ne doit pas empêcher l'autre d'avancer ou de mettre en doute un point de vue.",
            "**Charge de la preuve** : qui avance un point de vue doit le défendre s'il en est requis.",
            "**Point de vue** : l'attaque doit porter sur le point de vue réellement avancé.",
            "**Pertinence** : on ne défend un point de vue que par des arguments qui s'y rapportent.",
            "**Prémisse implicite** : on ne nie pas une prémisse laissée implicite, on n'en prête pas à l'autre qu'il ne soutient pas.",
            "**Point de départ** : on ne présente pas faussement une prémisse comme acceptée, ni on ne nie une prémisse acceptée.",
            "**Schéma d'argument** : on ne défend un point de vue qu'avec un schéma approprié, correctement appliqué.",
            "**Validité** : le raisonnement doit être valide, éventuellement une fois les prémisses implicites explicitées.",
            "**Clôture** : un point de vue non défendu avec succès doit être retiré ; un point de vue défendu avec succès ne doit plus être mis en doute.",
            "**Usage** : on ne se sert pas de formulations obscures ou ambiguës, et l'on interprète l'autre aussi exactement que possible.",
          ],
        },
        {
          b: "def",
          titre: "sophisme (conception pragmatique)",
          t: "Dans cette perspective, un **sophisme** est un coup qui **viole** l'une des règles du dialogue tout en **paraissant** correct. Ce n'est donc pas seulement une forme invalide : l'appel à l'autorité, la pente glissante ou la question à présupposé ne sont pas invalides par forme ; ils sont fautifs par leur **usage** dans un dialogue. Walton parle de l'argument qui **a l'apparence** de la correction et gêne le but du dialogue. Le chapitre « Les sophismes : les reconnaître, y répondre » en dresse le catalogue et dit comment répondre à chacun.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Règle de liberté", t: "Menace (*ad baculum*), appel à la pitié mal placé, attaque personnelle visant à faire taire (*ad hominem* direct)." },
            { titre: "Règle de la charge de la preuve", t: "« Prouve-moi le contraire » : renverser la charge de la preuve ; présenter un point de vue comme évident." },
            { titre: "Règle du point de vue", t: "Homme de paille : réfuter une version déformée de la thèse de l'autre." },
            { titre: "Règle de pertinence", t: "Argument émotionnel hors sujet, ou qui répond à une autre question que celle posée (*ignoratio elenchi*)." },
            { titre: "Règle du point de départ", t: "Pétition de principe : prendre pour prémisse ce qu'il faut prouver (Aristote en fait un sophisme, voir le chapitre « L'Organon, la dialectique et les sophismes » de la syllogistique)." },
            { titre: "Règle du schéma d'argument", t: "Appel abusif à l'autorité ou à la popularité, fausse analogie, pente glissante, *post hoc* : un schéma de Walton appliqué en esquivant ses questions critiques." },
            { titre: "Règle de validité", t: "Sophismes formels : affirmation du conséquent, négation de l'antécédent (voir le chapitre « Arguments valides et sophismes formels » de la logique propositionnelle)." },
            { titre: "Règles de clôture et d'usage", t: "Argument d'ignorance (*ad ignorantiam*) ; équivoque, amphibolie, question complexe." },
          ],
        },
        {
          b: "rem",
          titre: "le rattachement est indicatif",
          t: "Un même sophisme peut violer plusieurs règles, selon l'usage qu'on en fait : le classement ci-dessus n'est pas une partition. Les treize sophismes d'Aristote (homonymie, amphibolie, accident, etc.) et les sophismes formels sont traités dans les chapitres signalés ; ici on s'attache à leur lecture comme **fautes de dialogue**.",
        },
        {
          b: "piege",
          titre: "traquer un « sophisme » n'est pas gagner",
          t: "Accuser trop vite l'adversaire de sophisme est lui-même un mauvais coup (l'*appel au sophisme*, voir « Les sophismes : les reconnaître, y répondre »). Un argument n'est un sophisme que si l'on peut dire quelle règle il viole, dans quel dialogue.",
        },
      ],
    },
    {
      id: "anciens",
      titre: "La dialectique ancienne, médiévale et arabe",
      blocs: [
        {
          b: "p",
          t: "Les *Topiques* d'Aristote, leurs prédicables, les sophismes et le syllogisme dialectique sont présentés en raccourci au chapitre « L'Organon, la dialectique et les sophismes » de la syllogistique. Trois chapitres les détaillent : « La dialectique d'Aristote : endoxe, problème, instruments » (l'endoxe, le problème dialectique, les quatre instruments, les usages), « Les lieux des Topiques » (les lieux des livres II à VII) et « Le jeu dialectique : questionneur et répondant » (le livre VIII). On ne retient ici que la **structure de jeu**.",
        },
        {
          b: "def",
          titre: "le jeu des Topiques",
          t: "Dans le dialogue dialectique, un **répondeur** tient une **thèse** et un **demandeur** l'interroge par oui ou par non pour lui faire concéder des prémisses dont suit la **contradictoire** de sa thèse. Le demandeur gagne s'il y parvient ; le répondeur, s'il sauve sa thèse sans contradiction. Le déroulement (livre VIII, conseils aux deux rôles, exemple) est détaillé dans le chapitre « Le jeu dialectique : questionneur et répondant » de la syllogistique. Pour la suite, retiens la **structure de jeu** : deux rôles, des coups réglés, une condition de victoire, et aucune vérité en jeu, seulement la cohérence de ce qu'on a concédé.",
        },
        {
          b: "rem",
          titre: "deux niveaux de demande",
          t: "Les demandes ne sont pas toutes de même nature. La **première** fixe le problème : de préférence une question sur laquelle l'opinion ne penche d'aucun côté, ou dont les autorités et les arguments s'équilibrent (*Topiques* I, 11). Le répondeur y choisit sa branche en partie au flair, faute de raison décisive. Les demandes **suivantes** sont d'une autre sorte : le demandeur propose des prémisses que tous, la plupart ou les sages admettent, et le répondeur doit juger exactement de ce qui est admis. D'où deux fautes distinctes du répondeur, mal poser au départ et mal garder ensuite (voir « Le jeu dialectique : questionneur et répondant », remarque « les deux fautes du répondeur au départ »). Richard Robinson (*Plato's Earlier Dialectic*) fait le même constat chez le Socrate des premiers dialogues : une question **première**, vraiment douteuse, puis des questions **secondaires** dont la réponse naturelle est « oui », et qu'on ne refuse guère sans paraître déraisonnable. C'est la « marche d'escalier » du contre-interrogatoire (voir « Débattre : l'art de la controverse »).",
        },
        {
          b: "rem",
          titre: "deux rôles séparés : la singularité de la dialectique grecque",
          t: "Dans la dialectique grecque, telle que Francis Wolff la décrit, le **répondant** défend une opinion posée au départ et ne répond que par oui ou par non ; le **questionneur** ne soutient aucune thèse propre (sa position est seulement la négation de celle du répondant) et ne dispose, pour bâtir son argumentation, que des propositions que l'autre lui a concédées une à une. Une discussion moderne mêle les deux rôles : chacun avance ses thèses, objecte, répond. La dialectique antique les **sépare**, et c'est ce qui la rend formalisable : on retrouve ces deux rôles et cette condition de victoire dans les obligationes, puis dans les dialogues de Lorenzen.",
        },
        {
          b: "histoire",
          titre: "les obligationes",
          t: "Aux XIIIᵉ-XIVᵉ siècles, les logiciens latins (Walter Burley, Roger Swyneshed et d'autres) mettent la dialectique en forme dans les **obligationes**. Un **opposant** propose des énoncés à un **répondeur** qui s'est « obligé » à une hypothèse (*positio*). Pour chaque énoncé, le répondeur dit **concedo** (j'accorde) s'il suit de la position et des concessions antérieures, **nego** (je nie) si son contraire en suit ; s'il est **indifférent** à la position (« impertinent »), il répond selon ce qu'il sait de sa vérité : concedo s'il le sait vrai, nego s'il le sait faux, **dubito** (je doute) s'il l'ignore. L'enjeu : tenir la cohérence sans contradiction, c'est la version médiévale d'un jeu de dialogue formel.",
        },
        {
          b: "rem",
          titre: "la controverse dans la tradition arabe",
          t: "La tradition arabe a ses propres arts de la controverse : le **jadal** (voir le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) ») et l'**ādāb al-baḥth wa-l-munāẓara** (règles de la recherche et de la controverse). Ses rôles (le sāʾil qui interroge, le mujīb qui répond) et ses coups (**manʿ**, refuser une prémisse ; **naqḍ**, opposer un contre-exemple à la preuve ; **muʿāraḍa**, prouver une thèse contraire) sont détaillés dans « Débattre : l'art de la controverse ». On peut rapprocher ces coups de la sape, de la coupure et de la réfutation du premier chapitre, sans les identifier.",
        },
      ],
    },
    {
      id: "pourquoi",
      titre: "Pourquoi la dialectique ? Une pratique avant d'être une doctrine",
      blocs: [
        {
          b: "p",
          t: "Les chapitres de la syllogistique exposent la dialectique d'Aristote. Il reste une question, que Francis Wolff place avant toutes les autres (dans le volume collectif *Logique et dialectique dans l'Antiquité*, 2016) : non pas « qui a inventé la dialectique ? », mais **pourquoi une société a-t-elle tenu cette pratique pour une procédure légitime de mise à l'épreuve de ce qu'elle croyait vrai ?** Pendant un siècle environ, la Grèce classique a eu confiance dans l'échange réglé de questions et de réponses. Pour comprendre cette confiance, Wolff compare la dialectique aux deux autres procédures nées au même moment : la persuasion rhétorique et la démonstration scientifique.",
        },
        {
          b: "rem",
          titre: "précaution de vocabulaire : « vérité »",
          t: "Dans cette analyse, « vérité » (ou « vérité partagée ») veut dire **croyance tenue pour vraie** par ceux qui discutent. L'emploi est descriptif : il n'est pas relativiste et n'affirme pas que le vrai dépende de ce qu'on croit. Le vrai, au sens de l'adéquation à la réalité, reste une autre notion.",
        },
        {
          b: "def",
          titre: "une pratique avant une doctrine",
          t: "Quand Platon et Aristote parlent de « l'art d'interroger et de répondre », ils renvoient à une **pratique sociale** que leurs contemporains connaissent, comme lorsqu'ils parlent de la cité ou de la tragédie. Parler de « la dialectique d'Aristote » est donc aussi mal formé que de parler de « la tragédie d'Aristote » : Aristote a écrit une *Poétique*, théorie d'un fait culturel qui existait avant lui. Ce qui existe, c'est une pratique, et sur elle des **positions** : sophistique, socratique, platonicienne, aristotélicienne. Conséquence de méthode : on lit les *Topiques* comme la mise en système d'un usage existant, non comme l'invention d'un art.",
        },
        {
          b: "rem",
          titre: "une activité naturelle, comme la marche (Pelletier)",
          t: "Yvan Pelletier tire la même leçon d'une autre image. La dialectique n'est pas un jeu artificiel comme les échecs, dont les règles créent l'activité : c'est une activité **naturelle**, comme la marche, que chacun pratique avant toute théorie. Jacques Brunschwig, traducteur des *Topiques*, y voyait plutôt l'art de gagner à un jeu qu'on ne pratique plus. Mais la marche peut devenir un art (celui de l'acteur, du mannequin, de l'alpiniste) sans cesser d'être naturelle : de même, les règles des *Topiques* n'inventent pas la démarche rationnelle, elles l'aident à s'accomplir, parce que la raison est faible, ses objets difficiles et les problèmes sans nombre. Le traité s'adresse donc à quiconque cherche à penser juste, non aux seuls joueurs d'une époque révolue.",
        },
        {
          b: "rem",
          titre: "ce qu'Aristote tire d'une pratique",
          t: "Aristote n'invente ni les discours qui persuadent, ni les stratégies des débatteurs, ni les démonstrations des savants. Il en tire à chaque fois quatre choses : une collection d'exemples réussis, les règles qu'ils suivent sans les dire, les conditions générales de ces règles (leur formalisation), et des normes de bonne pratique. C'est la même démarche dans la *Rhétorique* (persuasion), les *Topiques* (dialectique), les *Analytiques* (science) et la *Poétique* (tragédie).",
        },
        {
          b: "histoire",
          titre: "les sophistes et les deux discours",
          t: "La pratique se systématise chez les sophistes. Les *Dissoi logoi* (« doubles discours »), texte grec anonyme des environs de 400 av. J.-C., opposent systématiquement deux thèses sur un même sujet. Protagoras passait, selon Diogène Laërce (IX), pour avoir écrit des *Antilogies* et pour soutenir qu'il y a sur toute question deux discours opposés. L'art de l'emporter dans le débat, l'**éristique**, est décrit par Platon dans le *Sophiste* comme un savoir-faire qu'on enseigne contre rémunération.",
        },
        {
          b: "histoire",
          titre: "une controverse de médecins",
          t: "La controverse n'est pas propre aux sophistes : physiciens et médecins la pratiquent. L'auteur hippocratique de *De la nature de l'homme* reproche à ses confrères monistes (pour qui l'homme est air, feu, terre ou eau) de partir de la même prémisse, « ce dont l'homme est fait est un », et d'aboutir à des conclusions différentes. Preuve, dit-il, qu'ils ne savent rien : devant les mêmes auditeurs, la victoire change de camp, et le même ne l'emporte jamais trois fois de suite. C'est un argument par le **résultat de la dispute** : une thèse qui ne gagne pas durablement n'est pas établie.",
        },
        {
          b: "h",
          t: "Quatre fonctions de l'art de questionner et de répondre",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fonction agonistique (les sophistes)", t: "S'entraîner à questionner et à répondre pour l'emporter dans les débats privés comme dans les débats ouverts de la cité : un apprentissage de la vie sociale et politique. Chez Protagoras, il va avec une conception démocratique de la vie politique et une conception relativiste de la vérité." },
            { titre: "Fonction éthique (Socrate)", t: "Socrate refuse de soutenir une opinion : l'art de questionner et de répondre se réduit chez lui à l'art de questionner, donc de réfuter (*elenchos*). Le but est moral : purger l'interlocuteur des opinions qui s'opposent à ses convictions les plus profondes et mettre l'harmonie dans son âme." },
            { titre: "Fonction formatrice (Platon)", t: "Un exercice qui forme les futurs philosophes, en développant une aporie par des arguments pour et contre (voir l'encadré sur le *Parménide* ci-dessous)." },
            { titre: "Fonction épistémologique (Aristote)", t: "Une méthode de recherche et d'examen : trouver des arguments sur n'importe quel problème, et mettre à l'épreuve les principes que nulle science ne démontre." },
          ],
        },
        {
          b: "rem",
          titre: "une typologie de Wolff, non d'Aristote",
          t: "Aristote reprend les trois premières fonctions comme des usages légitimes et y ajoute la dernière. Mais cette liste de **quatre** buts est une interprétation de Wolff : Aristote lui-même énumère **trois** utilités (*Topiques* I, 2) : l'exercice, les entretiens, les sciences philosophiques, dont la troisième comprend l'examen des principes. Voir « La dialectique d'Aristote : endoxe, problème, instruments ». Pour l'*elenchos* d'Aristote (un raisonnement qui conclut la contradictoire de la thèse), voir « Le jeu dialectique : questionneur et répondant ».",
        },
        {
          b: "def",
          titre: "l'exercice du Parménide",
          t: [
            "Dans le *Parménide*, le vieux Parménide conseille au jeune Socrate de s'entraîner à fond à des exercices qui ont l'air de ne servir à rien, sans quoi la vérité se dérobera (135d). Il définit la méthode (136b-c) : pour une hypothèse H (« X est »), on examine **toutes les conséquences** de H, pour X lui-même et pour tout le reste ; puis on fait de même pour non-H (« X n'est pas ») ; et l'on compare. Elle suppose un questionneur et un répondant (137b).",
            "Le but n'est pas de gagner, mais de s'exercer à voir le vrai : une gymnastique intellectuelle, un « exercice spirituel » au sens de Pierre Hadot. Application moderne : H = « le temps est réel » ; on déroule ce qui s'ensuit pour le temps et pour tout le reste, puis ce qui s'ensuit de sa négation, et l'on met les deux séries face à face.",
          ],
        },
        {
          b: "histoire",
          titre: "deux sortes de contradiction (Sophiste, 268b)",
          t: "À la fin du *Sophiste* (268b), Platon oppose deux manières de contredire : celle des grandes réunions, en longs discours devant une foule, et celle des réunions privées, qui coupe le discours en arguments brefs et contraint l'interlocuteur à se contredire lui-même. Cette seconde manière, que les dialogues socratiques illustrent, est celle de l'*elenchos* dialectique.",
        },
        {
          b: "histoire",
          titre: "Calliclès, ou le danger du long discours",
          t: "Dans le *Gorgias* (505d-506a), Calliclès, las de répondre, propose à Socrate de mener seul la discussion, en se posant les questions et en y répondant lui-même. Socrate accepte, en citant le mot d'Épicharme (dire seul ce que deux hommes disaient), mais il en marque le danger : il demande à tous les présents de jouer en eux-mêmes le rôle du répondeur et de le contredire s'il s'accorde une proposition contraire au réel, car il ne parle pas en homme qui sait ; si son objecteur paraît avoir raison, il sera le premier à céder. Le danger est celui du long discours, où l'on laisse passer plus aisément une proposition inacceptable : celui qui veut tromper le préfère, alors que la conversation à demandes brèves garde au répondeur son rôle de gardien. Socrate se bat pour cette forme dans le *Protagoras* (334c-338e), où il menace de quitter la discussion plutôt que d'écouter de longues réponses. Ce qu'on en tire pour le rôle du répondeur est au chapitre « Le jeu dialectique : questionneur et répondant ».",
        },
        {
          b: "h",
          t: "Pourquoi un dialogue, et pourquoi une dispute ? La lecture de Pelletier",
        },
        {
          b: "p",
          t: "Pelletier relève les traits que tout lecteur reconnaît dans une recherche dialectique : un problème, des opinions admises d'emblée, un dialogue de demandes et de réponses, des arguments pour et contre, de la combativité, une discussion, des ruses pour cacher où l'on va. Les commentateurs y voient souvent un fouillis né d'accidents historiques. Il soutient au contraire que chacun de ces traits découle de la **matière** de la dialectique, l'endoxe : une opinion admise, mais non évidente, dont il faut demander si elle est bien admise. Le cœur de la thèse (pourquoi deux rôles) est exposé dans « Le jeu dialectique : questionneur et répondant », section « Un jeu à deux rôles » ; on ajoute ici ce qui en découle pour le dialogue, la dispute et l'enquête.",
        },
        {
          b: "rem",
          titre: "qui commande : le dialogue ou la demande ?",
          t: "Carlo Augusto Viano reconnaît que la dialectique a son champ dans le dialogue, mais il semble penser que le désir d'entrer en dialogue amène à donner aux prémisses la forme de questions. Pelletier renverse l'ordre des causes : c'est le besoin d'interroger chaque proposition sur sa qualité d'opinion admise qui oblige le dialecticien à dialoguer, non l'envie de faire participer l'autre. Walter Ong le dit à sa façon (*Fighting for Life*, 1981) : le modèle de la relation dialectique n'est pas la contradiction sèche de la logique formelle, mais la conversation, où chaque énoncé de l'un demande à être précisé par l'autre.",
        },
        {
          b: "def",
          titre: "investigation permanente",
          t: [
            "La dialectique est **investigatrice** par nature : Aristote la dit propre à l'examen (*Topiques* I, 2, 101b3), et Pelletier l'appelle « sceptique » au sens premier du grec *skepsis*, l'examen. Elle ne tient jamais un argument qui tranche pour de bon : chacune de ses prémisses, si large que soit l'autorité qui la garantit, reste hors de l'évidence. Thomas d'Aquin décrit cet état d'une raison qui penche tout entière d'un côté de la contradiction, **avec la crainte de l'autre** (prologue de son commentaire des *Seconds Analytiques*). Cette crainte passe des prémisses à la conclusion : l'enquête reste ouverte, prête à reprendre sur demande.",
            "C'est l'attitude d'un bon médecin devant un diagnostic probable : il soigne selon l'hypothèse la plus plausible, mais la révise si un symptôme nouveau apparaît. Ce n'est donc pas l'incrédulité du sceptique au sens courant : le dialecticien adhère fermement à ce qu'il a examiné, il reste seulement prêt à rouvrir le débat. Sainte-Beuve se disait sceptique au sens d'**examinateur** autant que de douteur. Quand tout a été dit pour et contre, le choix final revient à un jugement bien disposé (voir « Le jeu dialectique : questionneur et répondant », remarque « euphuia : le flair de l'esprit »).",
          ],
        },
        {
          b: "rem",
          titre: "un regard désenchanté, et la réponse",
          t: "Jacques Brunschwig, dans l'introduction de sa traduction des *Topiques*, juge que le dialogue n'est pas au cœur de la vocation de l'esprit : en dialogue, la question « que t'en semble ? » remplace « qu'en est-il ? », le vrai et le faux deviennent l'accepté et le refusé, et l'accord de l'autre est un frein plus qu'un progrès. Pelletier répond qu'on sous-estime alors la difficulté de la démonstration scientifique : on croit qu'elle occupe tout le travail du philosophe, et l'on prend pour du mépris chaque passage où Aristote distingue la dialectique de la science par son besoin de demander ses principes.",
        },
        {
          b: "rem",
          titre: "une lecture irénique, et la réponse de Pelletier",
          t: [
            "Viano prête aux *Topiques* un projet **irénique** (pacifique) : retrouver, sous les conventions du langage qui font naître l'incohérence et le conflit, des structures constantes tirées des choses (compatibilité, incompatibilité, implication). Les lieux du genre et de l'espèce (livre II) en seraient le cœur, et le discours idéal, qui énoncerait l'ordre nécessaire des genres et des espèces, rendrait la discussion inutile.",
            "Pelletier y voit la tentation de simplifier la vie de la raison, comme si un seul instrument, le plus parfait, dispensait de tous les autres. La matière endoxale est **incohérente par nature** : elle vient de l'inclination de la raison, non des choses, et une opinion parfaitement admise peut être fausse. Or bien des opinions admises sont contraires entre elles (*Rhétorique* II, 25, 1402a33-34), et du faux on tire aussi bien du vrai que du faux. Sur toute question, il y a donc des prémisses admises pour établir et d'autres pour détruire : les arguments pour et contre, et la discussion, ne sont pas une maladresse qu'une méthode meilleure supprimerait.",
            "Comme on argumente mal contre soi, l'objection d'un autre devient un « aiguillon » (Pierre Aubenque) : c'est le motif psychologique que « Le jeu dialectique : questionneur et répondant » présente avec Valéry. Quant à la combativité de la dialectique, elle tient à l'asymétrie entre détruire et établir (voir « Débattre : l'art de la controverse », remarque « pourquoi éprouver est plus facile que bâtir »).",
          ],
        },
        {
          b: "rem",
          titre: "le dialogue, artifice ou élément premier ?",
          t: "René Schaerer (*La Question platonicienne*, 1938) oppose deux usages du dialogue écrit. Chez Pascal ou chez Hume, la forme dialoguée est un **artifice** qui donne de la vie à des idées arrêtées d'avance ; chez Platon, le dialogue est l'élément **premier**, et une idée n'y prend son sens que par sa place dans l'échange. Pelletier va plus loin : ce n'est pas un choix d'écrivain, c'est la nature de la matière endoxale qui rend le dialogue nécessaire.",
        },
        {
          b: "piege",
          titre: "l'illusion d'évidence",
          t: "On croit souvent tenir une évidence là où l'on n'a qu'une opinion **confortable**. La plupart des gens adhèrent à leurs principes parce qu'ils s'y sentent à l'aise (sur ce signe, voir « La dialectique d'Aristote : endoxe, problème, instruments », remarque « le signe et la chose signifiée »), puis invoquent une évidence qu'ils n'ont pas et leur accordent trop de certitude. Le progrès de la raison suit alors un mouvement de balancier : un **dogmatisme** de départ, puis, après quelques désillusions, un **scepticisme** désabusé qui ne croit plus à rien. On croit aussi avoir résolu une question par l'évidence quand on n'a obtenu qu'un accord entre des notions familières. Platon le dit sans ménagement : les opinions sans science, même les meilleures, sont aveugles (*République* VI, 506c). Le remède n'est ni de tout croire ni de tout rejeter : c'est de savoir qu'on est sur le terrain de l'opinion admise, et de la mettre à l'épreuve, ce que fait la dialectique.",
        },
        {
          b: "rem",
          titre: "se contenter du probable ?",
          t: "Descartes ne voulait s'occuper que des objets dont on peut acquérir une connaissance certaine et indubitable (*Règles pour la direction de l'esprit*, II). Aristote est plus réaliste : mieux vaut entrevoir un peu des choses les plus hautes que connaître en détail des choses de peu (*Parties des animaux* I, 5), et l'homme cultivé ne demande en chaque matière que la rigueur qu'elle comporte (*Éthique à Nicomaque* I, 1094b). Refuser tout argument qui n'est pas une démonstration laisserait sans réponse la plupart des questions qui nous importent : la dialectique est la manière raisonnable de s'en occuper, sans prendre l'opinion pour une science.",
        },
        {
          b: "h",
          t: "Quelques autres repères",
        },
        {
          b: "cartes",
          items: [
            { titre: "Socrate et la définition", t: "Aristote attribue à Socrate les raisonnements inductifs et la recherche de définitions universelles (*Métaphysique* M, 4, 1078b17-30). Socrate cherchait l'essence parce qu'elle est le point de départ des raisonnements : la dialectique n'était pas encore assez forte, dit Aristote, pour examiner les contraires sans partir de l'essence." },
            { titre: "La division (diairesis)", t:"Platon en fait, dans le *Sophiste* et le *Politique*, la méthode qui partage un genre en espèces par des différences successives. Elle compte pour lui parmi les parties de l'art dialectique (*Phèdre* 265d-266b : rassembler et diviser). Les spécialistes discutent son statut : partie de la dialectique, ou simple logique de classification ? À rapprocher de la définition par genre et différence." },
            { titre: "Le danger de l'elenchos (République VII)", t: "Platon (537d-539d) met en garde contre la discussion confiée trop tôt aux jeunes gens : ils retournent l'*elenchos* en jeu de contradiction et finissent par douter de tout. Le *Gorgias* met en scène l'opposition de la rhétorique (flatterie, selon Socrate) et de la dialectique (examen de l'interlocuteur)." },
            { titre: "Les stoïciens", t: "Ils font de la dialectique, avec la rhétorique, une partie de la logique, elle-même partie de la philosophie, aux côtés de la physique et de l'éthique. L'idée de la réduction à l'impossible d'Aristote y est reprise sous une forme propositionnelle (voir « La logique des stoïciens »)." },
            { titre: "Une dialectique cynique", t: "Œnomaüs de Gadara (IIᵉ siècle de notre ère), philosophe cynique, s'attaque aux oracles et à la divination par une argumentation dialectique, dont Eusèbe de Césarée conserve des extraits : la dialectique n'est pas réservée aux écoles platonicienne et péripatéticienne." },
            { titre: "La dialectique à la fin de l'Antiquité", t: "Chez Plotin, la dialectique redevient la plus haute science platonicienne, celle qui distingue et rassemble les êtres : ce n'est plus un jeu de questions et de réponses. Chez Hermias d'Alexandrie (Vᵉ siècle, commentateur du *Phèdre*), elle comprend division, définition et démonstration ; chez Proclus (Vᵉ siècle), la « dialectique scientifique » prolonge la méthode platonicienne." },
          ],
        },
        {
          b: "rem",
          titre: "des sujets que les spécialistes débattent",
          t: "Le volume qui sert de repère à cette section traite aussi d'autres questions, dont ce cours donne seulement l'énoncé : le statut du syllogisme dialectique par rapport au syllogisme démonstratif ; l'usage rhétorique de la dialectique ; les *endoxa* dans la *Rhétorique* (le bonheur et la colère, deux notions sur lesquelles l'opinion commune est partagée) ; la nature de l'argument « *logikos* » (général, tiré de principes communs, par opposition à l'argument propre à une science) ; la différence spécifique dans les *Topiques*.",
        },
      ],
    },
    {
      id: "procedures",
      titre: "Science, dialectique, rhétorique : trois procédures de vérité",
      blocs: [
        {
          b: "p",
          t: "Wolff défend une thèse : on ne comprend pourquoi la dialectique s'impose entre le Vᵉ et le IVᵉ siècle comme procédure privilégiée de partage des « vérités » qu'en la replaçant dans une **trilogie** : la **rhétorique** (qui persuade), la **dialectique** (qui convainc), la **science** (qui démontre). Deux questions guident l'analyse : pourquoi ces procédures apparaissent-elles ensemble ? Qu'est-ce qui les rend semblables, en tant que techniques de partage des vérités, et qu'est-ce qui les distingue entre elles ?",
        },
        {
          b: "p",
          t: "**Argument** (la thèse de Wolff) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La dialectique, la rhétorique et la science démonstrative apparaissent ensemble à l'époque classique.",
            "Elles ont en commun des traits de forme (un régime démocratique de vérité, une rationalité purement discursive, une rationalité dialogique).",
            "Elles diffèrent par leur cadre social, par le rôle qu'y joue la contradiction et par la répartition des fonctions entre les personnes.",
            "**Donc** : La dialectique se comprend comme la procédure intermédiaire entre la persuasion et la démonstration.",
          ],
        },
        {
          b: "h",
          t: "Mêmes briques, autres prémisses",
        },
        {
          b: "p",
          t: "Dans les trois procédures, un locuteur argumente et un auditeur donne ou refuse son assentiment : l'orateur persuade une foule, le questionneur tente de réfuter son interlocuteur, le savant démontre à un élève qui ne peut qu'approuver. Dans les trois, les arguments sont faits de deux sortes d'« atomes ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Du général au particulier", t: "Le syllogisme démonstratif en science, le syllogisme dialectique en dialectique, l'enthymème en rhétorique." },
            { titre: "Du particulier au général", t: "L'induction en science, l'induction dialectique en dialectique, l'exemple en rhétorique." },
          ],
        },
        {
          b: "p",
          t: "Ce qui varie d'une procédure à l'autre n'est donc ni la forme du raisonnement ni sa validité : c'est **ce que l'auditeur est supposé accepter déjà**. Pour la science, ce qu'un élève supposé ne rien savoir ne peut pas refuser : définitions, axiomes, et, à chaque étape, ce qui vient d'être démontré. Pour la dialectique, ce que le répondant a concédé et les opinions admises. Pour la rhétorique, ce que la foule tient pour admis. On le sait déjà pour la dialectique (voir « La dialectique d'Aristote : endoxe, problème, instruments » pour la matière des prémisses, et le chapitre « Persuader : rhétorique et nouvelle rhétorique » pour l'enthymème et l'exemple) : on y ajoute ici la comparaison des trois.",
        },
        {
          b: "rem",
          titre: "chercher un argument, exposer un argument",
          t: "L'ordre des prémisses et de la conclusion s'inverse selon qu'on **cherche** un argument (point de vue du locuteur : professeur, questionneur, orateur, qui part de la conclusion visée et cherche des prémisses que l'autre accepterait) ou qu'on l'**expose** (point de vue de la réception : élève, répondant, foule, qui part des prémisses acceptées pour arriver à la conclusion). La différence entre les trois argumentations tient seulement, pour le destinataire, à la nature des prémisses.",
        },
        {
          b: "def",
          titre: "deux sortes de prémisses dialectiques",
          t: [
            "En dialectique, les prémisses sont admises par un adversaire dans une joute, ou par un partenaire qui veut examiner une thèse avec toi ; elles sont **endoxales** (tenues pour vraies par celui à qui l'on s'adresse), non vraies absolument. On en distingue deux sortes : (1) les **concessions déjà obtenues**, que le répondant ne peut plus refuser sans se contredire ; (2) les **prémisses de départ**, que le questionneur ne peut pas déduire, qu'il demande, et que le répondant ne refuse que s'il est prêt à soutenir un paradoxe.",
            "Exemple : pour réfuter « tout plaisir est un bien », le questionneur demande « une cause de grands maux est-elle jamais un bien ? », prémisse de départ que le répondant a peine à refuser ; il montre ensuite que certains plaisirs causent de grands maux, en s'appuyant sur ce qui a été concédé.",
          ],
        },
        {
          b: "def",
          titre: "la stratégie commune de l'argumentation",
          t: "Toute argumentation, inductive ou déductive, rhétorique, dialectique ou scientifique, obéit aux mêmes exigences formelles et à la même stratégie : s'appuyer, comme prémisses, sur ce que l'interlocuteur est supposé admettre, au moment et dans les conditions où on lui parle, pour lui faire admettre une conclusion. On retrouve cette idée chez Perelman (l'accord préalable avec l'auditoire) et dans la règle du point de départ de la discussion critique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Science", t: "Traité : les *Analytiques*. Effet : démontrer. Cadre : la transmission du savoir. Réalisation par excellence : les mathématiques axiomatisées. Relation : professeur et élève. Prémisses : des principes premiers, nécessairement vrais, ou des propositions déjà démontrées. Personnes en jeu : une." },
            { titre: "Dialectique", t: "Traité : les *Topiques*. Effet : convaincre. Cadre : des réunions privées, joute ou recherche en commun. Réalisation par excellence : l'établissement des vérités philosophiques. Relation : questionneur et répondant. Prémisses : des opinions admises, ou déjà accordées par le répondant. Personnes en jeu : deux." },
            { titre: "Rhétorique", t: "Traité : la *Rhétorique*. Effet : persuader. Cadre : des réunions publiques. Réalisation par excellence : les décisions du tribunal ou de l'assemblée. Relation : orateur et foule. Prémisses : des opinions partagées par une communauté particulière. Personnes en jeu : trois (deux orateurs opposés et la foule)." },
          ],
        },
        {
          b: "h",
          t: "Ce qu'elles ont en commun",
        },
        {
          b: "def",
          titre: "régime démocratique de vérité",
          t: [
            "Les trois procédures **refusent l'argument d'autorité**. Elles s'opposent au **régime magistral de vérité** que décrit Marcel Détienne pour la Grèce archaïque, où seule l'affirmation d'un individu d'exception, dans un cadre reconnu, garantit le vrai : les « maîtres de vérité » sont le roi de justice, le devin, le poète.",
            "Dans le **régime démocratique de vérité**, toute proposition peut prétendre au vrai si celui qui la soutient respecte la procédure, et tout auditeur peut en juger. Wolff forge deux mots pour les deux droits : l'**isègorie logique** (le droit égal de chacun de soutenir une proposition) et l'**isocritique interlocutive** (le droit égal de chacun de juger de sa vérité). La dialectique et la rhétorique rejettent ainsi le « moi, le maître, je te dis que… » : voir, pour l'appel à l'autorité, le chapitre « Les schémas d'argumentation, un par un ».",
          ],
        },
        {
          b: "rem",
          titre: "qui parle n'est pas qui juge",
          t: "Dans les trois procédures, celui qui argumente et celui qui garantit la vérité sont deux personnes distinctes : le locuteur a le droit de parler, mais c'est l'auditeur seul qui déclare que ce qui est dit est vrai. Le locuteur ne peut pas être garant de ce qu'il avance ; seule l'adhésion de l'interlocuteur (ou de l'auditoire) donne à un énoncé le statut de vérité partagée.",
        },
        {
          b: "ex",
          titre: "« je coupe, tu choisis »",
          t: "Pour que deux frères ne se disputent pas la plus grosse part d'un gâteau, celui qui coupe n'est pas celui qui choisit en premier. Le partage devient juste sans qu'on ait besoin de savoir ce qu'est une part juste : la procédure sépare les rôles. De même, la procédure grecque d'argumentation sépare celui qui avance et celui qui accepte, et rend ainsi la vérité partageable. Principe commun : n'est tenu pour vrai que ce que reconnaît celui à qui l'on s'adresse.",
        },
        {
          b: "def",
          titre: "rationalité purement discursive",
          t: "Ces techniques ne font appel qu'au discours. Leurs règles évitent tout recours à une vérification empirique : on ne confronte pas un discours aux faits ; on peut seulement demander l'accord de l'autre sur un fait (« reconnais-tu qu'il est un fait que P ? »). Un fait n'intervient donc pas comme preuve brute, mais comme proposition à laquelle l'interlocuteur donne son accord. La démonstration suppose elle aussi que le savoir se transmette par raisonnement : tout enseignement rationnel exige des connaissances préexistantes (*Seconds Analytiques* I, 1). Ce n'est pas l'empirisme moderne, pour lequel la confrontation aux faits est la méthode.",
        },
        {
          b: "def",
          titre: "thèse paradoxale",
          t: "En dialectique, le débatteur n'a pas à plier devant l'autorité des faits : il peut soutenir une **thèse paradoxale**, contraire à l'avis général (par exemple, celle des Éléates : « le mouvement n'existe pas »), tant que son adversaire n'a pas de discours pour la réfuter (*Topiques* I, 10, 104a). Cet exercice teste la force des raisonnements ; il ne décrit pas le monde.",
        },
        {
          b: "ex",
          titre: "un seul témoin : l'interlocuteur",
          t: "Dans le *Gorgias* (472b, 474a, 475e), Socrate refuse de compter les témoins que Polos invoque : à la foule de ses témoins, il ne demande que l'accord de son partenaire, qui vaut seul garantie ; la *République* I (348a-b) le dit de même. En dialectique, le garant de la vérité est l'accord de l'interlocuteur, non le nombre : c'est l'opposé de l'argument de popularité.",
        },
        {
          b: "def",
          titre: "rationalité dialogique",
          t: "Les trois techniques mettent en présence deux partenaires qui concourent également à la vérité. La vérité y naît de l'échange et de l'accord, non de la méditation solitaire. Les cadres, les rôles et les fins diffèrent : l'orateur persuade et l'auditeur juge ; le questionneur réfute et le répondant soutient ; l'enseignant démontre et l'élève approuve. Wolff résume : le pouvoir du *logos* contre le *logos* du pouvoir ; le *logos* contre l'expérience ; le *logos* partagé contre la raison solitaire.",
        },
        {
          b: "h",
          t: "Ce qui les distingue : cadre, contradiction, personnes",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cadre de la rhétorique", t: "Les grandes réunions publiques, où l'on parle longuement devant une foule." },
            { titre: "Cadre de la dialectique", t: "Les disputes privées, dont Platon fait la théorie à la fin du *Sophiste* : arguments brefs, qui contraignent l'interlocuteur à se contredire lui-même ; les dialogues socratiques et la seconde partie du *Parménide* en donnent la pratique." },
            { titre: "Cadre de la science", t: "L'enseignement : « le discours de la science est celui de l'enseignement » (*Rhétorique* I, 1). Son discours obéit aux règles de l'exposé axiomatisé." },
          ],
        },
        {
          b: "rem",
          titre: "des vérités particulières, générales, universelles",
          t: "En résumé, les trois techniques systématisent des conditions de recherche et de transmission de vérités. La rhétorique traite de vérités **particulières et publiques** ; la dialectique, de vérités de portée plus générale, mises à l'épreuve en privé ; la science, de vérités **universelles et enseignables**.",
        },
        {
          b: "def",
          titre: "les rôles de la contradiction (antilogie)",
          t: [
            "La contradiction joue un rôle dans chaque procédure, mais pas le même. En **rhétorique**, elle est extérieure : deux discours opposés se font face, et le jugement de la foule les départage ; elle garantit les règles formelles de la justice (égalité des temps de parole, égalité des moyens de défense). En **dialectique**, elle joue à deux niveaux : entre les deux thèses contradictoires de deux adversaires, dont une seule est examinée ; et à l'intérieur du discours du répondant, qui signe sa défaite quand il ne peut soutenir sa thèse sans en admettre une autre qui la contredit. En **science**, la contradiction n'est qu'un critère négatif de validité.",
            "Aristote note que la dialectique et la rhétorique sont les seules techniques capables de conclure des contraires (*Rhétorique* I, 1, 1355a), puisqu'elles portent sur des opinions et non sur des principes.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Fonction procédurale (rhétorique et dialectique)", t: "Une proposition n'est reconnue vraie que si elle a soutenu victorieusement la confrontation avec sa contradictoire : rien n'est tenu pour vrai qui n'ait été soumis à la vérité de sa contradictoire. Jacques Brunschwig le dit à sa manière : la discussion dialectique est un jeu à deux où se conjuguent deux oppositions binaires, affirmation et négation, victoire et défaite." },
            { titre: "Fonction formelle (dialectique et science)", t: "Elle distingue une déduction valide d'une autre : on tient pour fausse toute proposition qui contredit une proposition déjà admise, ou dont une conséquence nécessaire contredirait une proposition déjà admise. C'est le raisonnement par l'absurde : voir « Réfuter et répondre aux objections »." },
          ],
        },
        {
          b: "p",
          t: "**Argument** (le milieu dialectique) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La rhétorique n'admet que le rôle procédural : deux opinions opposées peuvent être raisonnables ensemble, et un vote tranche.",
            "La science n'admet que le rôle formel : on ne confronte pas, on déduit de propositions déjà reconnues vraies.",
            "La dialectique ne peut partir de propositions vraies : elle confronte des opinions contradictoires pour dégager le vrai, et reconnaît, comme la science, qu'on exclut ce qui se contredit.",
            "**Donc** : La dialectique tient le milieu : elle réunit les deux rôles de la contradiction.",
          ],
        },
        {
          b: "rem",
          titre: "trois personnes, deux, une",
          t: "L'effet rhétorique exige trois personnes : deux locuteurs et l'auditoire. L'effet dialectique en exige deux (la réfutation du répondant, ou la conviction commune dans une recherche partagée) : le public devient simple spectateur, nullement indispensable. L'effet scientifique en exige une seule : le locuteur, dont le destinataire n'est plus qu'un témoin muet. Le public d'une joute dialectique n'est donc pas juge : seul compte l'accord du répondant, et rien n'est vrai qui n'ait été formellement établi par l'accord des deux interlocuteurs.",
        },
        {
          b: "h",
          t: "Qui fait quoi : trois fonctions personnelles",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fonction argumentative", t: "Conduire le raisonnement qui établit une thèse, par induction ou par déduction." },
            { titre: "Fonction doxique", t: "Avoir une croyance, affirmative ou négative, sur la question traitée." },
            { titre: "Fonction véridictionnelle", t: "Juger, décider ce qui est vrai." },
          ],
        },
        {
          b: "p",
          t: "Dans un débat réel, la même personne peut tenir les trois fonctions. Les procédures antiques les **distribuent**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rhétorique", t: "Argumentative : partagée entre les deux orateurs (enthymèmes ou exemples pour deux thèses contradictoires). Doxique : partagée entre les trois personnes (les orateurs incarnent deux opinions, l'auditoire a des croyances dont partent les prémisses endoxales et sur lesquelles le travail de persuasion agit). Véridictionnelle : l'auditoire seul. Persuader, c'est produire ou transformer des croyances chez l'auditoire." },
            { titre: "Dialectique", t: "Argumentative : le questionneur seul, qui syllogise ou induit. Doxique : le répondant seul, doublement : sa thèse initiale, sur laquelle le questionneur doit agir, et les opinions admises qui servent de prémisses ; le questionneur n'a aucun accès à cette fonction (il ne croit pas non-P : il doit seulement le supposer). Véridictionnelle : partagée ; une proposition est vraie pour la discussion si le questionneur l'a avancée sous forme de question (condition nécessaire) et si le répondant l'a accordée (condition suffisante)." },
            { titre: "Science", t: "Argumentative : le professeur seul. Doxique : personne (le professeur sait, et ne croit donc rien ; l'élève ne croit rien, et cette absence de croyance est le moteur de la démonstration). Véridictionnelle : l'accord des deux, sans possibilité de refus, puisque le professeur ne soumet que ce qu'il est impossible de nier." },
          ],
        },
        {
          b: "rem",
          titre: "les deux traits propres de la dialectique",
          t: "Par différence avec la rhétorique, la dialectique **sépare** les fonctions doxique et argumentative, et elle exige l'**accord des deux personnes** pour établir les vérités (la troisième personne n'est plus qu'un public). Ses critères de vérité sont internes au discours, mais ce discours reste double (P ou non-P) : d'où la persistance d'une fonction doxique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la dialectique prend à la rhétorique", t: "Elle est une procédure **doxique** (la science exclut la doxa) : elle part d'opinions et les confronte à leurs contradictoires. Le rôle procédural de la contradiction y est conservé." },
            { titre: "Ce que la dialectique prend à la science", t: "Elle est une procédure argumentative **formalisable** (l'argumentation rhétorique, même valide, ne l'est pas) : la fonction formelle de la contradiction y est reconnue (« seul est tenu pour faux ce qui implique contradiction »)." },
          ],
        },
        {
          b: "p",
          t: "**Argument** (d'où vient la forme ?) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La forme d'un raisonnement doit être sans faille, qu'on s'adresse à un adversaire qui ne laissera passer aucune faille (source dialectique de la logique formelle) ou à un apprenant sans croyances à qui il ne faut rien supposer (source scientifique).",
            "Le syllogisme dialectique et le syllogisme scientifique sont formellement identiques, pour deux raisons opposées : l'adversaire refuse d'accorder quoi que ce soit ; l'élève, ne sachant rien, ne croit rien.",
            "**Donc** : La logique formelle a deux origines, la dialectique (face à un adversaire) et la science (refus de toute croyance non fondée par le discours).",
          ],
        },
        {
          b: "rem",
          titre: "le premier modèle est celui de Lorenzen",
          t: "La logique dialogique reprend la première source : un Proposant face à un Opposant qui ne lui passe rien. Voir plus bas la section sur Lorenzen et Lorenz.",
        },
        {
          b: "h",
          t: "Moyens, fins et jugement sur la situation intermédiaire",
        },
        {
          b: "cartes",
          items: [
            { titre: "Science", t: "Des moyens **certains**, pour des vérités **absolues** : c'est l'axiomatisation." },
            { titre: "Rhétorique", t: "Des moyens **incertains**, pour des vérités **relatives** : reconnues socialement par une communauté." },
            { titre: "Dialectique", t: "Des moyens **incertains**, pour des vérités qu'on **voudrait absolues**. D'où sa tension : chercher l'absolu avec des instruments faillibles." },
          ],
        },
        {
          b: "p",
          t: "**Argument** (dépasser les limites de la démonstration) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute science démontre à partir de principes qu'elle ne démontre pas.",
            "Seule la dialectique peut examiner ces principes (*Topiques* I, 2).",
            "**Donc** : La dialectique est, pour Platon, le couronnement des sciences (*République* VII, 534e) ; pour Aristote, un instrument d'examen des principes.",
          ],
        },
        {
          b: "p",
          t: "Pourquoi la dialectique apparaît-elle alors ? Parce que s'impose à Athènes, aux Vᵉ-IVᵉ siècles, le régime démocratique de vérité. Elle est liée, comme la rhétorique, à l'isègorie et à l'isocritique ; la séparation des fonctions reproduit le principe de la parole démocratique : ce n'est pas le même qui parle et qui juge. Ses règles (deux rôles, aucune autorité, l'accord de l'autre) en sont la traduction logique. Wolff ajoute une réserve : elle n'est pas liée à la démocratie aussi directement que la rhétorique.",
        },
        {
          b: "rem",
          titre: "la rationalité de la philosophie",
          t: "La rationalité dialectique est celle de la philosophie : à mi-chemin entre une rationalité **formelle** (l'horizon des vérités scientifiques, depuis l'idéal d'*epistêmê*) et une rationalité purement **procédurale** (l'horizon de la vie politique, l'idée de démocratie).",
        },
        {
          b: "p",
          t: "**Argument** (un jugement sur la situation intermédiaire) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Défense : la dialectique est la meilleure procédure pour les vérités philosophiques, ni arbitraires ni indiscutables. Elle évite le mal rhétorique (donner raison à la doxa qui se défend le mieux) et le mal scientifique (rêver d'une formalisation complète, inatteignable).",
            "Objection : la philosophie recourt à la dialectique pour se donner la rigueur de la science, alors qu'elle n'est que de la rhétorique sans la modestie de soumettre ses opinions au jugement de tous.",
            "Réponse : cette objection est elle-même dialectique.",
            "**Donc** : En discutant la dialectique, on a déjà quitté la rhétorique et la science pour le cadre où la philosophie se juge : la dialectique.",
          ],
        },
      ],
    },
    {
      id: "lorenzen",
      titre: "La logique dialogique de Lorenzen et Lorenz",
      blocs: [
        {
          b: "def",
          titre: "idée",
          t: "Paul Lorenzen (« Logik und Agon », 1958) et Kuno Lorenz (*Dialogische Logik*, avec Lorenzen, 1978) proposent de définir **le sens des connecteurs par leur usage dans un dialogue** : chaque connecteur est caractérisé par la manière de l'**attaquer** et de s'en **défendre**. Un énoncé est **valide** quand le **Proposant** (P), qui le soutient, a une **stratégie gagnante** contre toute attaque de l'**Opposant** (O). Il n'y a ni modèle, ni valeur de vérité : seulement des coups.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conjonction $φ ∧ ψ$", t: "Attaque : l'adversaire choisit la gauche ou la droite. Défense : on affirme le conjoint choisi." },
            { titre: "Disjonction $φ ∨ ψ$", t: "Attaque : l'adversaire demande « lequel ? ». Défense : on choisit un disjoint et on l'affirme." },
            { titre: "Implication $φ → ψ$", t: "Attaque : l'adversaire affirme $φ$. Défense : on affirme $ψ$." },
            { titre: "Négation $¬φ$", t: "Attaque : l'adversaire affirme $φ$. Défense : aucune ; on peut seulement attaquer $φ$ à son tour." },
            { titre: "Quantificateurs", t: "Pour ∀x φ : l'adversaire choisit un nom c, on défend φ(c). Pour ∃x φ : l'adversaire demande « lequel ? », on choisit un témoin." },
          ],
        },
        {
          b: "def",
          titre: "règles de structure",
          t: [
            "P commence en affirmant la thèse ; ensuite O et P jouent à tour de rôle, chaque coup étant une **attaque** ou une **défense** d'un énoncé de l'autre.",
            "**Règle formelle** (règle des atomes) : P ne peut affirmer un énoncé **atomique** que si O l'a déjà affirmé. O n'a pas cette contrainte. C'est ce qui rend la validité formelle : P ne peut s'appuyer sur aucun fait du monde, seulement sur ce que O a concédé.",
            "Celui qui ne peut plus jouer a **perdu**.",
            "**Règle intuitionniste** (Felscher, 1985) : on ne peut défendre qu'**une** attaque, la dernière encore ouverte ; on ne se défend contre chaque attaque qu'une fois. En relâchant ces restrictions (P peut répondre à une attaque antérieure), on obtient la **règle classique**.",
          ],
        },
        {
          b: "ex",
          titre: "une partie gagnée : $p → p$",
          t: [
            "1. P : $p → p$.",
            "2. O attaque en affirmant $p$.",
            "3. P défend en affirmant $p$ : c'est permis, car O vient d'affirmer $p$.",
            "O n'a plus de coup : P gagne, et ce, quelle que soit l'attaque (O n'en avait qu'une).",
          ],
        },
        {
          b: "ex",
          titre: "une partie perdue : $p → q$",
          t: [
            "1. P : $p → q$. 2. O : $p$ (attaque). 3. P devrait affirmer $q$, mais O n'a pas affirmé $q$ : la règle formelle l'interdit. P perd. P n'a pas de stratégie gagnante : $p → q$ n'est pas valide.",
          ],
        },
        {
          b: "ex",
          titre: "$(p ∧ q) → p$",
          t: [
            "1. P : $(p ∧ q) → p$. 2. O attaque en affirmant $p ∧ q$.",
            "3. P attaque $p ∧ q$ en choisissant la gauche. 4. O doit défendre en affirmant $p$. 5. P affirme $p$ (O l'a dit). O ne peut plus jouer : P gagne.",
          ],
        },
        {
          b: "thm",
          nom: "validité et stratégie gagnante",
          t: [
            "Une formule est **intuitionnistiquement valide** si et seulement si P a une stratégie gagnante avec la règle intuitionniste (Felscher, 1985).",
            "Une formule est **classiquement valide** si et seulement si P a une stratégie gagnante avec la règle classique (Lorenzen et Lorenz ; Felscher).",
          ],
          preuve: "Esquisse : une stratégie gagnante de P est un arbre de jeu où P répond à tous les coups possibles de O ; elle correspond à une preuve en calcul des séquents (ou en déduction naturelle), les coups de O à la décomposition des hypothèses, ceux de P à celle de la conclusion ; la restriction « une seule attaque ouverte à la fois » correspond à la restriction des séquents à une seule conclusion (intuitionnisme), levée dans le cas classique.",
        },
        {
          b: "ex",
          titre: "le tiers exclu, selon la règle",
          t: [
            "P affirme $p ∨ ¬p$. O demande « lequel ? ». P ne peut choisir $p$ : O ne l'a pas affirmé. P choisit donc $¬p$.",
            "O attaque en affirmant $p$. P ne peut défendre $¬p$ (aucune défense), et ne peut attaquer $p$ (atomique) : **règle intuitionniste** : P perd. Il n'a pas de stratégie gagnante : $p ∨ ¬p$ n'est pas intuitionnistiquement valide.",
            "**Règle classique** : P peut maintenant revenir à la première attaque (« lequel ? ») et répondre $p$, que O vient d'affirmer. O n'a plus de coup : P gagne. $p ∨ ¬p$ est classiquement valide.",
          ],
        },
        {
          b: "rem",
          titre: "la dialogique et l'intuitionnisme",
          t: "Le résultat de Felscher relie la dialogique à la logique intuitionniste, déjà inspirée par l'idée constructive qu'une preuve est une procédure de défense (voir le chapitre « Prouver, c'est construire » de la logique intuitionniste). Il montre aussi que « classique » et « intuitionniste » ne diffèrent que par une règle de **dialogue** : celle qui permet de revenir sur une attaque ancienne.",
        },
        {
          b: "rem",
          titre: "Hintikka",
          t: "Les **jeux sémantiques** de Jaakko Hintikka (années 1970), brièvement présentés dans le chapitre « Les quantificateurs » de la logique des prédicats, se jouent dans un **modèle** donné : le Vérificateur et le Falsificateur y choisissent des éléments, et la vérité est l'existence d'une stratégie gagnante du Vérificateur. Contraste : chez Hintikka, il y a un modèle et on définit la **vérité** ; chez Lorenzen, il n'y en a pas et on définit la **validité**.",
        },
        {
          b: "histoire",
          titre: "aux sources de la dialogique : quelques ouvrages",
          t: "Wilhelm Kamlah et Paul Lorenzen publient en 1967 *Logische Propädeutik* (sous-titre : *Vorschule des vernünftigen Redens*, « école préparatoire du parler raisonnable ») : un manuel de l'art de parler raisonnablement, qui fonde la logique sur la pratique réglée du discours et d'où sort la logique dialogique. Lorenzen donne par ailleurs une *Métamathématique* (1962 ; traduction française en 1967). En français, Francis Jacques publie *Dialogiques* (1979), recherches logiques sur le dialogue ; Jean-Blaise Grize, *Logique naturelle et communications* (1996), étudie la pensée spontanée à partir de discours réels, sans la ramener aux formes de la logique formelle.",
        },
      ],
    },
    {
      id: "jeux-dung",
      titre: "Jeux de preuve pour les sémantiques de Dung",
      blocs: [
        {
          b: "p",
          t: "Le dialogue donne aussi une **procédure de décision** pour les sémantiques du chapitre « Les extensions ». Pour savoir si un argument est accepté, deux joueurs, le Proposant P et l'Opposant O, alternent : P commence en jouant l'argument ; O joue un attaquant du dernier argument de P ; P répond par un attaquant du dernier argument de O ; et ainsi de suite. P gagne si O ne peut plus jouer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Jeu fondé (grounded)", t: "P n'a pas le droit de répéter un argument qu'il a déjà joué ; O le peut. L'argument est dans l'extension fondée si et seulement si P a une stratégie gagnante." },
            { titre: "Jeu admissible (acceptation crédule préférée)", t: "P peut répéter ses arguments mais ne doit jamais jouer deux arguments en conflit ; O ne peut pas répéter les siens. L'argument est dans un ensemble admissible si et seulement si P a une stratégie gagnante." },
          ],
        },
        {
          b: "ex",
          titre: "la chaîne a → b → c",
          t: [
            "Jeu fondé pour c : P joue c ; O joue b (seul attaquant) ; P joue a (attaque b) ; O n'a aucun attaquant de a : P gagne. c est dans l'extension fondée.",
            "Jeu fondé pour a dans le cycle a → b → c → a : P joue a ; O joue c (attaquant de a) ; P joue b (attaque c) ; O joue a (attaquant de b) ; P attaque a par c, qu'il n'a pas encore joué ; O joue b (attaquant de c) ; P devrait attaquer b par a, mais il a déjà joué a : c'est interdit. P perd, donc a n'est pas dans l'extension fondée (qui est vide).",
          ],
        },
        {
          b: "def",
          titre: "arbre de dialogue (Amgoud et Cayrol)",
          t: "On peut aussi décider si un argument est accepté en dépliant le jeu en un **arbre de dialogue**. La racine est l'argument à évaluer ; chaque nœud a pour fils ses attaquants, de sorte que chaque branche est un dialogue possible, où l'un répond à l'autre. On **marque** ensuite de bas en haut : une feuille, que personne n'attaque, est **U** (*undefeated*, non battue) ; un nœud qui a au moins un fils U est **D** (*defeated*, battu), car on lui oppose un contre-argument encore debout ; un nœud dont tous les fils sont D est U. L'argument est **acceptable** quand sa racine est U : le défenseur a une réponse à chaque objection. C'est le marquage U/D de Pollock, que García et Simari ont repris : celui qui juge aussi les arbres d'arguments du chapitre « L'argumentation déductive ».",
        },
        {
          b: "dung",
          cadre: cad("abcdef", "ba ca db ec fd"),
          semantiques: ["base"],
          titre: "un cadre à six arguments",
          legende: "b et c attaquent a ; d attaque b ; e attaque c ; f attaque d",
        },
        {
          b: "ex",
          titre: "l'arbre de a",
          t: [
            "L'arbre de a : a a deux fils, b et c ; b a pour fils d, qui a pour fils f ; c a pour fils e. Les feuilles f et e sont U. Alors d (fils U : f) est D ; c (fils U : e) est D ; b, dont le seul fils d est D, est U ; enfin a, qui a un fils U (b), est D : a n'est pas acceptable.",
            "Retire f : d devient une feuille, donc U ; b, qui a un fils U, est D ; c est D comme avant ; tous les fils de a sont D, donc a est U : a est acceptable. Le cadre n'ayant aucun cycle, le marquage donne dans les deux cas la réponse de l'extension fondée du chapitre « Les extensions » (voir l'exercice sur ce cadre).",
          ],
        },
        {
          b: "p",
          t: "Ces jeux (Prakken et Sartor, 1997 ; Vreeswijk et Prakken, 2000 ; Modgil et Caminada, 2009 en donnent un exposé détaillé) établissent l'équivalence entre l'existence d'une stratégie gagnante de P et, selon le jeu, l'appartenance à l'extension fondée ou à un ensemble admissible. Ils montrent qu'**accepter un argument, c'est pouvoir le défendre contre toute objection** : la définition de Dung est un dialogue.",
        },
      ],
    },
    {
      id: "panis",
      titre: "La dialectique comparative de Panis",
      blocs: [
        {
          b: "p",
          t: "Sylvain Panis (*La démonstration dialectique*, thèse de 2007) propose de justifier une thèse en **comparant** des positions rivales plutôt qu'en la déduisant de principes : en situation de finitude cognitive, aucune justification absolue n'est disponible. Le **critère de préférence** (B est préférable à A quand B résout un problème de A sans que A en résolve un de B), la démonstration dialectique, son rapport à la déduction et l'indécidabilité de deux positions équivalentes sont exposés dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique ». On peut y voir un cousin de la défense de Dung : une position doit répondre aux problèmes que ses rivales soulèvent. Ce que la discussion rationnelle ajoute à la démonstration dialectique (« bonnes raisons », épreuve de la rationalité, organon) est traité dans « Débattre : l'art de la controverse », section « La discussion rationnelle : conditions, bénéfices, limites ».",
        },
        {
          b: "retenir",
          t: [
            "Un dialogue a des règles : types de dialogues (persuasion, enquête, négociation, information, délibération, éristique), engagements, glissements.",
            "Sophisme (conception pragmatique) : coup fautif qui viole une règle de la discussion critique tout en paraissant correct.",
            "Dialectique aristotélicienne : répondeur et demandeur ; obligationes : concedo, nego, dubito.",
            "Pourquoi la dialectique ? Pratique sociale née avec la rhétorique et la science (Wolff) ; deux rôles séparés, accord de l'autre comme seul garant du vrai.",
            "Pourquoi un dialogue et une dispute ? Parce qu'il faut demander si une opinion est admise, et que les opinions admises se contredisent (Pelletier) : l'investigation reste ouverte, et la première demande (le problème) diffère des suivantes (les prémisses).",
            "Logique dialogique : P a une stratégie gagnante ssi la formule est valide ; règle formelle ; règle intuitionniste contre règle classique.",
            "Jeux de preuve : accepter un argument, c'est gagner un jeu d'attaques et de défenses ; l'arbre de dialogue marque U et D.",
            "Dialectique comparative (Panis) : exposée dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » ; la discussion rationnelle qui éprouve ses résultats, dans « Débattre : l'art de la controverse ».",
            "Pour la pratique du débat (règles de la controverse, parades, stratagèmes), voir le chapitre « Débattre : l'art de la controverse ».",
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("g1", 1, ["types"], "Quel type de dialogue part d'un conflit d'opinions et cherche à le résoudre ?", [
      o("La persuasion.", "Chaque partie cherche à persuader l'autre.", true),
      o("La négociation.", "Elle part d'un conflit d'intérêts, pas d'opinions."),
      o("La recherche d'information.", "Elle part d'une asymétrie de savoir, pas d'un conflit."),
    ]),
    nb("g2", 1, ["types"], "Combien de types de dialogues Walton et Krabbe distinguent-ils dans leur typologie de base (persuasion, enquête, négociation, recherche d'information, délibération, éristique) ?", 6, "Six types de base, à quoi s'ajoutent des dialogues mixtes et emboîtés."),
    vf("g3", 1, ["engagements"], "Dans un système à la Hamblin, affirmer une proposition ajoute cette proposition au magasin d'engagements de celui qui l'affirme.", true, "Les engagements s'accumulent : les coups de dialogue les modifient."),
    qcm("g4", 1, ["topiques"], "Dans le jeu dialectique des Topiques, que cherche le demandeur ?", [
      o("Obtenir des concessions dont suit la contradictoire de la thèse du répondeur.", "C'est le sens de la réfutation dialectique.", true),
      o("Démontrer sa propre thèse à partir d'axiomes.", "C'est le but d'une démonstration, non d'un jeu dialectique."),
      o("Convaincre un public.", "C'est un but rhétorique."),
    ]),
    qcm("g5", 1, ["lorenzen"], "Dans la logique dialogique, comment attaque-t-on une implication $φ → ψ$ ?", [
      o("En affirmant $φ$ ; on défend en affirmant $ψ$.", "Si l'adversaire concède l'antécédent, il doit asserter le conséquent.", true),
      o("En affirmant $¬ψ$.", "Ce n'est pas la règle d'attaque de l'implication."),
      o("En demandant lequel des deux membres.", "C'est l'attaque d'une disjonction."),
    ]),
    val("g6", 1, ["strategie"], [], "p → p", "Valide : P a une stratégie gagnante (O affirme $p$, P le reprend), comme dans l'exemple du cours."),
    qcm("g7", 2, ["regles"], "Quelle règle de la discussion critique le sophisme de l'homme de paille viole-t-il ?", [
      o("La règle du point de vue : on attaque une version déformée.", "On ne réfute pas la thèse réellement avancée.", true),
      o("La règle de clôture.", "Elle concerne le retrait d'un point de vue indéfendu."),
      o("La règle de liberté.", "Elle concerne l'interdiction de bloquer l'autre, non la déformation."),
    ]),
    qcm("g8", 2, ["regles", "sophismes"], "L'argument d'ignorance (« personne n'a prouvé le contraire, donc c'est vrai ») viole typiquement :", [
      o("la règle de clôture (et de la charge de la preuve).", "Un point de vue non prouvé doit être retiré, non tenu pour vrai.", true),
      o("la règle d'usage.", "Il ne s'agit pas d'ambiguïté."),
      o("la règle de pertinence.", "L'ignorance est peut-être pertinente ; c'est le renversement qui pose problème."),
    ]),
    vf("g9", 2, ["sophismes"], "Dans la conception pragmatique, un sophisme est seulement un raisonnement de forme invalide.", false, "L'appel à l'autorité ou la pente glissante ne sont pas invalides par forme ; ils sont fautifs par leur usage dans un dialogue."),
    vf("g10", 2, ["types", "sophismes"], "Un glissement de dialogue est toujours fautif.", false, "Il est légitime s'il sert le but du dialogue (par exemple une délibération qui demande une recherche d'information) ; il est fautif s'il sert à esquiver."),
    qcm("g11", 2, ["obligationes"], "Dans les obligationes médiévales, que répond le répondeur à un énoncé qui suit de sa position ?", [
      o("Concedo (j'accorde).", "Il doit accorder ce qui suit de la position et des concessions.", true),
      o("Nego (je nie).", "Il nie ce dont le contraire suit."),
      o("Dubito (je doute).", "Il ne doute que d'un énoncé indifférent à la position dont il ignore la vérité."),
    ]),
    qcm("g12", 2, ["jadal"], "Comment appelle-t-on, dans les traités arabes de controverse, le fait de refuser une prémisse de l'adversaire ?", [
      o("Le manʿ.", "C'est le refus d'une prémisse, avec demande de justification.", true),
      o("Le naqḍ.", "C'est l'objection par contre-exemple."),
      o("La muʿāraḍa.", "C'est l'opposition d'une thèse contraire."),
    ]),
    val("g13", 2, ["classique-int", "strategie"], ["p → q", "p"], "q", "Modus ponens : valide. Dans le jeu, P utilise les concessions de O."),
    val("g14", 2, ["strategie"], [], "p → (q → p)", "Valide : P gagne en reprenant $p$, concédé par O dans la première attaque."),
    vf("g15", 2, ["lorenzen"], "Dans la logique dialogique, P peut affirmer un énoncé atomique avant que O l'ait fait.", false, "La règle formelle l'interdit : P ne peut affirmer un atome que si O l'a déjà affirmé."),
    qcm("g16", 2, ["lorenzen"], "Dans la partie $p → q$, pourquoi P perd-il ?", [
      o("Parce que O a affirmé $p$ et que P ne peut pas affirmer $q$, que O n'a pas affirmé.", "La règle formelle s'applique : pas de stratégie gagnante pour P.", true),
      o("Parce que $p → q$ est une contradiction.", "$p → q$ est contingente."),
      o("Parce que O refuse d'attaquer.", "O attaque, ce qui suffit."),
    ]),
    val("g17", 3, ["classique-int"], [], "p ∨ ¬p", "Valide en logique classique : P a une stratégie gagnante avec la règle classique. Avec la règle intuitionniste il n'en a pas."),
    qcm("g18", 3, ["classique-int"], "Quelle différence de règle fait passer de la logique intuitionniste à la logique classique dans les dialogues de Lorenzen et Felscher ?", [
      o("On autorise à répondre à n'importe quelle attaque encore défendable, y compris une attaque plus ancienne (donc à défendre à nouveau).", "C'est ce qui permet à P de gagner $p ∨ ¬p$.", true),
      o("On supprime la règle formelle sur les atomes.", "La règle formelle reste la même."),
      o("On interdit toute attaque d'une négation.", "La négation s'attaque dans les deux logiques."),
    ]),
    qcm("g19", 3, ["classique-int", "lorenzen"], "Dans $p ∨ ¬p$ avec la règle intuitionniste, que se passe-t-il après que P a choisi $¬p$ ?", [
      o("O affirme $p$ et P ne peut plus jouer : P perd.", "On ne peut défendre $¬p$ ni attaquer l'atome $p$.", true),
      o("P affirme $p$ et gagne.", "La règle intuitionniste interdit de revenir à la première attaque pour y répondre $p$ ; P ne peut donc pas utiliser la concession de O."),
      o("O ne peut plus jouer.", "O vient de jouer $p$."),
    ]),
    vf("g20", 3, ["strategie"], "Dans la dialogique, une formule est valide si P gagne une partie, même si O peut jouer autrement et gagner.", false, "Il faut une stratégie gagnante : P gagne contre **toutes** les attaques possibles de O."),
    qcm("g21", 3, ["hintikka"], "Quelle est la différence essentielle entre un jeu de Hintikka et un dialogue de Lorenzen ?", [
      o("Le premier se joue dans un modèle et définit la vérité ; le second n'a pas de modèle et définit la validité.", "Hintikka : Vérificateur et Falsificateur dans une structure ; Lorenzen : P et O sur des énoncés, règle formelle sur les atomes.", true),
      o("Le premier est un jeu à un seul joueur.", "Les deux ont deux joueurs."),
      o("Le premier traite la négation par échange des rôles, le second ne la traite pas.", "Le second traite la négation (attaque par l'affirmation de $φ$)."),
    ]),
    qcm("g22", 3, ["regles"], "Quel rattachement est le plus naturel pour la pétition de principe ?", [
      o("La règle du point de départ : on prend pour prémisse ce qu'il faut prouver.", "Elle présente une prémisse non acceptée comme acquise.", true),
      o("La règle de liberté.", "Elle protège le droit de contester."),
      o("La règle d'usage.", "Elle concerne l'ambiguïté."),
    ]),
    acc("g23", 3, ["jeux-dung"], chaine, "c", "base", "sceptique"),
    acc("g24", 3, ["jeux-dung"], tri, "a", "base", "sceptique"),
    acc("g25", 3, ["jeux-dung"], duo, "a", "preferee", "credule"),
    qcm("g26", 3, ["jeux-dung"], "Dans le jeu fondé, pourquoi interdit-on à P de répéter ses arguments ?", [
      o("Pour exclure les défenses circulaires : dans a ↔ b, P pourrait défendre a contre b en rejouant a, sans fin.", "Une défense qui revient à son point de départ ne prouve rien : l'extension fondée de a ↔ b est vide, et a n'y est pas.", true),
      o("Pour accélérer le jeu.", "Ce n'est pas la raison logique."),
      o("Parce que O ne répète jamais.", "O peut répéter."),
    ]),
    qcm("g27", 4, ["jeux-dung"], "Dans le jeu admissible, pourquoi O ne peut-il pas répéter ses arguments, alors que P le peut ?", [
      o("Pour éviter une partie infinie : sinon O pourrait relancer sans fin a ↔ b.", "P, lui, doit pouvoir répondre à plusieurs attaques par le même argument, pourvu que ses arguments restent sans conflit entre eux.", true),
      o("Parce que O n'a que peu d'arguments.", "Aucune raison."),
      o("Parce que P joue toujours en premier.", "L'ordre n'explique rien."),
    ]),
    vf("g28", 4, ["jeux-dung", "strategie"], "Pour la sémantique fondée, P a une stratégie gagnante pour a dans le jeu fondé si et seulement si a appartient à l'extension fondée.", true, "C'est la correspondance entre jeu et sémantique (Prakken et Sartor, 1997)."),
    qcm("g29", 4, ["sophismes", "regles"], "Pourquoi « un expert l'affirme, donc c'est vrai » n'est-il pas toujours un sophisme ?", [
      o("C'est un schéma présomptif légitime si les questions critiques ont une réponse ; il devient sophisme quand on les esquive.", "Un schéma n'est fautif que par son usage.", true),
      o("Parce que les experts disent toujours vrai.", "Ce serait faux."),
      o("Parce que seuls les sophismes formels existent.", "La conception pragmatique en admet d'autres."),
    ]),
    qcm("g30", 4, ["topiques", "obligationes"], "Qu'ont en commun les Topiques et les obligationes ?", [
      o("Un jeu à deux rôles où l'un propose des énoncés et l'autre, lié par une position, répond en gardant la cohérence.", "Le répondeur doit éviter la contradiction.", true),
      o("L'usage de la sémantique des mondes possibles.", "Aucune sémantique de ce type."),
      o("Un but commun de négociation.", "Le but est le test de cohérence."),
    ]),
    qcm("g31", 5, ["lorenzen", "hintikka"], "Dans la dialogique, comment attaque-t-on une quantification universelle ∀x φ ?", [
      o("L'adversaire choisit une constante c ; on défend φ(c).", "La quantification universelle est un défi à tout nom : celui qui l'a affirmée doit tenir pour chacun.", true),
      o("On choisit soi-même le témoin.", "C'est la défense d'un existentiel."),
      o("On nie la formule.", "Ce n'est pas une attaque."),
    ]),
    qcm("g33", 2, ["engagements"], "Que devient le magasin d'engagements d'un participant qui accepte une affirmation de l'autre ?", [
      o("Elle s'y ajoute : il ne peut plus la nier sans la retirer.", "Les engagements s'accumulent jusqu'au retrait explicite.", true),
      o("Rien : accepter n'engage pas.", "Accepter engage justement."),
      o("Elle est supprimée du magasin de l'autre.", "Les deux magasins évoluent séparément."),
    ]),
    vf("g34", 3, ["jadal"], "Dans la tradition arabe des ādāb al-baḥth, le naqḍ consiste à opposer un contre-exemple à ce que l'autre avance.", true, "Le naqḍ est l'objection par contre-exemple, distincte du manʿ (refus d'une prémisse) et de la muʿāraḍa (thèse contraire)."),
    vf("g32", 5, ["classique-int", "strategie"], "Le résultat de Felscher (1985) relie la dialogique à la logique intuitionniste.", true, "P a une stratégie gagnante avec la règle intuitionniste exactement quand la formule est intuitionnistiquement valide."),
    qcm("w1", 1, ["wolff-pratique"], "Quelle question Francis Wolff pose-t-il en premier à propos de la dialectique ?", [
      o("Pourquoi une société (la Grèce classique) a-t-elle tenu cette pratique pour une procédure légitime de mise à l'épreuve de ce qu'elle croyait vrai ?", "C'est la question de méthode : on compare la dialectique à la rhétorique et à la science, nées au même moment.", true),
      o("Qui a inventé la dialectique ?", "C'est précisément la question que Wolff écarte : la dialectique est une pratique antérieure aux doctrines."),
      o("La dialectique est-elle supérieure à la logique formelle ?", "Ce n'est pas la question posée : la comparaison porte sur la persuasion rhétorique et la démonstration scientifique."),
    ]),
    qcm("w2", 2, ["wolff-pratique"], "Dans la typologie des fonctions de l'art de questionner et de répondre selon Wolff, quelle fonction revient à Socrate ?", [
      o("La fonction éthique : l'elenchos purge l'interlocuteur des opinions qui contredisent ses convictions les plus profondes.", "Socrate ne soutient aucune thèse : il ne fait que questionner, pour réfuter, avec un but moral.", true),
      o("La fonction agonistique : s'entraîner pour l'emporter dans les débats.", "C'est celle des sophistes."),
      o("La fonction formatrice : développer une aporie en argumentant pour et contre.", "C'est celle de Platon (l'exercice du *Parménide*)."),
      o("La fonction épistémologique : examiner les principes que nulle science ne démontre.", "C'est celle qu'Aristote ajoute aux trois autres."),
    ]),
    vf("w3", 3, ["wolff-pratique"], "Aristote énumère lui-même quatre buts de la dialectique (agonistique, éthique, formatrice, épistémologique).", false, "Aristote énumère trois utilités (*Topiques* I, 2) : l'exercice, les entretiens, les sciences philosophiques. La liste de quatre fonctions est l'interprétation de Wolff, qui rattache chacune à une tradition."),
    qcm("w4", 3, ["wolff-pratique"], "Dans l'exercice du *Parménide*, que doit-on examiner pour une hypothèse H (« X est ») ?", [
      o("Les conséquences de H et celles de non-H, pour X lui-même et pour tout le reste.", "C'est la définition de la méthode (136b-c) : deux hypothèses contradictoires, deux objets d'examen, puis comparaison.", true),
      o("Seulement les conséquences de H pour X.", "On examine aussi celles pour toutes les autres choses, et celles de la négation."),
      o("Seulement si H contient une contradiction interne.", "L'exercice n'est pas une chasse à la contradiction d'une seule hypothèse."),
      o("Le nombre des témoins qui soutiennent H.", "Le seul garant est l'accord de l'interlocuteur, non le nombre."),
    ]),
    nb("w5", 2, ["trois-procedures"], "Combien de personnes l'effet dialectique exige-t-il, selon Wolff (le public n'étant qu'un spectateur) ?", 2, "Le questionneur et le répondant. La rhétorique en exige trois (deux orateurs et l'auditoire), la science une (le locuteur, le destinataire n'étant qu'un témoin muet)."),
    qcm("w6", 3, ["trois-procedures"], "En dialectique, qui assume la fonction doxique (avoir des croyances sur le problème) ?", [
      o("Le répondant seul : sa thèse initiale, et les opinions admises qui servent de prémisses.", "Le questionneur n'a aucun accès à cette fonction : il ne croit pas non-P, il doit seulement le supposer.", true),
      o("Le questionneur seul.", "Sa position est la négation de celle du répondant, supposée et non crue ; il assume la fonction argumentative."),
      o("Les deux partenaires à égalité.", "Seule la fonction véridictionnelle est partagée."),
      o("L'auditoire.", "En dialectique, l'auditoire n'est plus qu'un public ; il juge en rhétorique."),
    ]),
    qcm("w7", 3, ["trois-procedures"], "Quel rôle de la contradiction la dialectique partage-t-elle avec la science, et non avec la rhétorique ?", [
      o("Le rôle formel : on écarte une proposition qui contredit une proposition déjà admise, ou qui entraîne une telle contradiction.", "La rhétorique n'a pas ce rôle formel (deux opinions opposées peuvent y être raisonnables ensemble).", true),
      o("Le rôle procédural : n'est vrai que ce qui a résisté à sa contradictoire.", "Elle le partage avec la rhétorique, non avec la science, qui part de propositions déjà reconnues vraies."),
      o("Aucun : en science, la contradiction ne joue aucun rôle.", "Elle y est un critère négatif de validité."),
    ]),
    qcm("w8", 4, ["trois-procedures"], "Quelle formule résume la dialectique dans les « moyens et fins » de Wolff ?", [
      o("Des moyens incertains pour des vérités qu'on voudrait absolues.", "D'où sa tension : chercher l'absolu avec des instruments faillibles.", true),
      o("Des moyens certains pour des vérités absolues.", "C'est la science (l'axiomatisation)."),
      o("Des moyens incertains pour des vérités relatives à une communauté.", "C'est la rhétorique."),
      o("Des moyens certains pour des vérités relatives.", "Aucune des trois procédures ne se définit ainsi."),
    ]),
    qcm("w9", 2, ["democratique"], "Qu'appelle Wolff l'isocritique interlocutive ?", [
      o("Le droit égal de chacun de juger de la vérité d'une proposition.", "Avec l'isègorie logique (le droit égal de soutenir une proposition), c'est l'un des deux droits du régime démocratique de vérité.", true),
      o("Le droit égal de chacun de soutenir une proposition.", "C'est l'isègorie logique."),
      o("L'autorité d'un maître de vérité, comme le roi de justice ou le devin.", "C'est le régime magistral de vérité, que la dialectique refuse."),
      o("L'obligation de répondre seulement par oui ou par non.", "C'est une règle du répondant, sans rapport avec le droit de juger."),
    ]),
    vf("w10", 3, ["democratique"], "Dans le régime démocratique de vérité, le locuteur est garant de la vérité de ce qu'il dit, pourvu qu'il respecte la procédure.", false, "Celui qui argumente et celui qui garantit la vérité sont distincts : le locuteur a le droit de parler, mais c'est l'auditeur seul qui déclare que ce qui est dit est vrai."),
    qcm("w11", 1, ["situation-arg"], "Chez Plantin, qu'est-ce qui définit la question d'une situation argumentative ?", [
      o("L'opposition de deux discours qui coexistent et se mesurent.", "Le discours de proposition et le discours d'opposition dessinent la question que porte le Tiers.", true),
      o("L'autorité de celui qui parle en premier.", "Aucun rôle n'a d'autorité préalable."),
      o("Le désir de persuader un public.", "Pour Plantin, l'argumentation n'a pas de finalité externe ; elle est une confrontation réglée."),
    ]),
    qcm("w12", 2, ["situation-arg"], "Quelle différence y a-t-il entre argumentation intérieure et argumentation dialogique ?", [
      o("Dans la première, un agent seul pèse ses raisons ; dans la seconde, plusieurs agents s'échangent des arguments.", "Les systèmes logiques d'arguments modélisent en général la première ; les dialogues du chapitre relèvent de la seconde.", true),
      o("La première utilise des formules, la seconde non.", "Les deux peuvent être formalisées."),
      o("La seconde est toujours une persuasion.", "Un dialogue peut être une enquête, une négociation, une délibération, etc."),
    ]),
    vf("w13", 2, ["types", "situation-arg"], "En négociation, une menace est un coup nécessairement fautif, comme dans une persuasion.", false, "Dans une persuasion, la menace viole la règle de liberté. En négociation, où l'on traite d'intérêts, offres, récompenses et menaces sont des coups admis : on juge un coup par le dialogue où il se joue."),
    acc("w14", 3, ["arbre-dialogue"], cad("abcdef", "ba ca db ec fd"), "a", "base", "sceptique"),
    acc("w15", 3, ["arbre-dialogue"], cad("abcde", "ba ca db ec"), "a", "base", "sceptique"),
    qcm("g35", 2, ["niveaux-demande"], "Sur quoi porte, de préférence, la première demande d'un dialogue dialectique ?", [
      o("Sur un problème où l'opinion ne penche d'aucun côté, ou dont les arguments s'équilibrent.", "La première demande fixe l'objet de la recherche (Topiques I, 11) ; le répondeur y choisit sa branche en partie au flair.", true),
      o("Sur une prémisse que tous admettent.", "C'est le cas des demandes suivantes, qui fournissent les prémisses du raisonnement."),
      o("Sur la conclusion que le demandeur veut obtenir.", "On ne demande jamais la conclusion : on l'énonce une fois les prémisses accordées."),
    ]),
    vf("g36", 3, ["niveaux-demande"], "Selon Robinson, les questions secondaires du Socrate des premiers dialogues sont tournées de façon que la réponse naturelle soit « oui ».", true, "Après la question première, vraiment douteuse, viennent des questions dont la réponse paraît évidente, qu'on ne refuse guère sans paraître déraisonnable : c'est la marche d'escalier du contre-interrogatoire."),
    qcm("g37", 2, ["investigation"], "Pourquoi l'investigation dialectique reste-t-elle « permanente » ?", [
      o("Parce que ses prémisses, admises mais non évidentes, laissent toujours la crainte que l'autre branche soit la vraie, et que cette crainte passe à la conclusion.", "Aucun argument dialectique ne tranche pour de bon : l'enquête reste prête à reprendre.", true),
      o("Parce que le dialecticien doute de tout et n'adhère à rien.", "Il adhère fermement à ce qu'il a examiné ; il reste seulement prêt à rouvrir le débat."),
      o("Parce que les règles du jeu interdisent de conclure.", "On conclut bien ; mais la conclusion garde la fragilité de ses prémisses."),
    ]),
    vf("g38", 3, ["investigation"], "Être « sceptique » au sens où Pelletier le dit de la dialectique, c'est refuser d'adhérer à quoi que ce soit.", false, "Il prend le mot au sens de l'examen (skepsis) : le dialecticien examine, adhère à ce qu'il a examiné, et reste prêt à rouvrir la question. Le sceptique au sens courant, qui ne croit à rien, est autre chose."),
    qcm("g39", 4, ["investigation"], "Un étudiant déclare « évidente » une thèse qu'il trouve seulement confortable. Quel danger Pelletier décrit-il ?", [
      o("Un dogmatisme de départ, que quelques désillusions changent en scepticisme désabusé.", "Prendre l'aise pour l'évidence donne trop de certitude ; la déception fait ensuite douter de tout.", true),
      o("Aucun : une thèse confortable est toujours vraie.", "Le confort signale une opinion admise, non une vérité établie."),
      o("Qu'il devienne trop exigeant envers les démonstrations.", "C'est l'inverse : il croit tenir une évidence qu'il n'a pas."),
    ]),
    qcm("g40", 3, ["dispute"], "Selon Pelletier, qu'est-ce qui oblige le dialecticien à dialoguer ?", [
      o("Le besoin de demander, pour chaque proposition, si elle est vraiment admise.", "La matière endoxale n'est pas évidente : il faut faire juger son endoxalité, ce qui demande un autre que soi.", true),
      o("Le désir de faire participer l'autre, qui pousse à mettre les prémisses en questions.", "C'est l'ordre des causes que Pelletier reproche à Viano : il le renverse."),
      o("Le goût de la victoire.", "La dispute ne cause pas le dialogue, elle en découle ; et la victoire n'est pas le but de l'investigation."),
    ]),
    qcm("g41", 3, ["dispute"], "Dans le Gorgias, quand Calliclès propose à Socrate de mener seul la discussion, que demande Socrate aux présents ?", [
      o("De jouer en eux-mêmes le rôle du répondeur et de le contredire s'il s'accorde une proposition contraire au réel.", "Parler seul fait perdre le contrôle qu'exerce le répondeur ; Socrate le confie à tous, en silence.", true),
      o("De se taire jusqu'à la fin de son exposé.", "Il invite au contraire à l'objection : il sera le premier à céder à un objecteur qui a raison."),
      o("De voter pour la thèse la mieux défendue.", "Il ne s'agit pas de voter, mais d'examiner ensemble ce qui est vrai."),
    ]),
    qcm("g42", 4, ["dispute"], "Pourquoi, selon Pelletier, une méthode meilleure ne supprimerait-elle pas la discussion, comme l'espère la lecture irénique de Viano ?", [
      o("Parce que la matière endoxale est incohérente par nature : bien des opinions admises sont contraires entre elles, d'où des arguments pour et contre sur toute question.", "Une opinion admise peut être fausse, et du faux on tire du vrai comme du faux : le conflit vient de la matière, non d'une maladresse.", true),
      o("Parce que les lieux du genre et de l'espèce sont faux.", "Pelletier ne les rejette pas ; il refuse qu'un seul instrument dispense de tous les autres."),
      o("Parce que les interlocuteurs sont toujours de mauvaise foi.", "La mauvaise foi aggrave le conflit sans en être la source : même entre partenaires sincères, les opinions admises se contredisent."),
    ]),
    vf("g43", 3, ["dispute"], "Pour Schaerer, le dialogue n'est chez Platon qu'un artifice destiné à rendre vivantes des idées arrêtées d'avance.", false, "C'est ce qu'il dit de Pascal et de Hume. Chez Platon, le dialogue est l'élément premier, et une idée n'y prend son sens que par sa place dans l'échange."),
    vf("w17", 2, ["wolff-pratique"], "Pour Pelletier, la dialectique est un jeu artificiel, comme les échecs, dont les règles créent l'activité.", false, "C'est une activité naturelle, comme la marche, que chacun pratique avant toute théorie ; ses règles l'aident à s'accomplir sans l'inventer. C'est Brunschwig qui y voyait l'art d'un jeu qu'on ne pratique plus."),
    nb("w16", 4, ["arbre-dialogue"],"Dans l'arbre de dialogue de a pour le cadre « b et c attaquent a ; d attaque b ; e attaque c ; f attaque d », combien de nœuds sont marqués U ?", 3, "Les feuilles e et f sont U ; d (fils U : f) est D ; c (fils U : e) est D ; b, dont le seul fils d est D, est U ; a, qui a un fils U (b), est D. Les nœuds U sont e, f et b : trois."),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
