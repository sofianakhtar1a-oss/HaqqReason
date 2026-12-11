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
    { id: "wolff-pratique", nom: "Pourquoi la dialectique : une pratique avant une doctrine, ses quatre fonctions (Wolff)" },
    { id: "trois-procedures", nom: "Science, dialectique, rhétorique : cadre, contradiction, personnes et fonctions (Wolff)" },
    { id: "democratique", nom: "Régime démocratique de vérité : qui parle n'est pas qui juge" },
    { id: "arbre-dialogue", nom: "Arbre de dialogue et marquage U/D (Amgoud et Cayrol)" },
    { id: "panis-probleme", nom: "Position, concurrence, objection, problème, réplique, résolution (Panis)" },
    { id: "panis-critere", nom: "Le critère de préférence de Panis et ses quatre essais" },
    { id: "panis-demonstration", nom: "La démonstration dialectique : statut, rapport à la déduction" },
    { id: "apagogique", nom: "Preuve indirecte, preuve apagogique et démonstration dialectique" },
    { id: "indecidable", nom: "Équivalence et indécidabilité de deux positions (Panis, Quine)" },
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
          t: "Accuser trop vite l'adversaire de sophisme est lui-même un mauvais coup : on le nomme l'*appel au sophisme*. Un argument d'autorité ou une pente glissante peuvent être légitimes, si les questions critiques ont des réponses. Un argument n'est un sophisme que si l'on peut dire quelle règle il viole, dans quel dialogue.",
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
          t: "La tradition arabe a ses propres arts de la controverse : le **jadal** (dialectique), appuyé sur la partie du manṭiq consacrée à la dialectique (voir le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) »), et les traités d'**ādāb al-baḥth wa-l-munāẓara** (règles de la recherche et de la controverse), qui répartissent les rôles entre le demandeur (sāʾil) et le répondeur (mujīb) et règlent des coups comme le **manʿ** (refuser une prémisse), le **naqḍ** (opposer un contre-exemple) et la **muʿāraḍa** (opposer une thèse contraire). On peut rapprocher ces coups de la sape, de la coupure et de la réfutation du premier chapitre, sans les identifier.",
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
          b: "h",
          t: "Quelques autres repères",
        },
        {
          b: "cartes",
          items: [
            { titre: "La division (diairesis)", t: "Platon en fait, dans le *Sophiste* et le *Politique*, la méthode qui partage un genre en espèces par des différences successives. Elle compte pour lui parmi les parties de l'art dialectique (*Phèdre* 265d-266b : rassembler et diviser). Les spécialistes discutent son statut : partie de la dialectique, ou simple logique de classification ? À rapprocher de la définition par genre et différence." },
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
          t: "Sylvain Panis (*La démonstration dialectique*, thèse de 2007) part d'un constat : en situation de **finitude cognitive**, aucune justification absolue n'est disponible (le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » en expose les raisons et les preuves directe, indirecte et réflexive). Il en tire une procédure de justification qui **compare** des positions rivales au lieu de déduire une position de principes. Sa méthode : chercher d'abord un critère qui tienne compte de toutes les prétentions et s'applique à tous les domaines ; ce point de vue abstrait aide ensuite aux cas particuliers, comme la physique.",
        },
        {
          b: "rem",
          titre: "une autre dialectique : Panis",
          t: "Sylvain Panis (thèse, 2007) propose une « démonstration dialectique » qui compare des **positions** rivales plutôt qu'elle ne déduit : B est préférable à A quand B résout au moins un problème de A (A rencontre un problème que B résout) et que A ne résout aucun problème de B. La relation est asymétrique, mais rien n'assure sa transitivité, et elle laisse des positions incomparables ou « indécidables ». On peut y voir un cousin de la défense de Dung : une position doit répondre aux problèmes que ses rivales soulèvent.",
        },
        {
          b: "h",
          t: "Les mots : position, concurrence, objection, problème",
        },
        {
          b: "def",
          titre: "position",
          t: "Une **position** est définie par un **sujet** (de quoi elle parle) et un **point de vue** déterminés. Ce n'est ni un auteur, ni une œuvre, ni un courant : un même auteur peut tenir plusieurs positions, et un courant en rassemble. Le critère de préférence qui s'applique aux positions n'est pas un algorithme neutre : il est **normatif**, il dit ce qu'on doit tenir pour meilleur.",
        },
        {
          b: "def",
          titre: "positions concurrentes",
          t: "Deux positions peuvent rencontrer des problèmes en partie incommensurables (leurs sujets ou leurs points de vue diffèrent en partie) et rester **concurrentes** : il suffit qu'elles aient au moins un problème en commun, ou que l'une résolve un problème que rencontre l'autre. Cette définition emploie la terminologie de Popper.",
        },
        {
          b: "def",
          titre: "problème, objection, réplique",
          t: [
            "Une **objection** est un énoncé qu'une position se voit opposer. Une **réplique** est ce par quoi la position y répond sans changer. Un **problème** surgit quand une position **n'a pas de réplique** à une objection : une de ses prétentions n'est pas satisfaite. Les objections qu'elle écarte ne sont pas des problèmes.",
            "Un problème est toujours reconnu **par la position qui le rencontre** : dire qu'une objection de B contre A est un problème pour A seulement du point de vue de B n'a pas de sens, car c'est A qui reconnaît ou non qu'elle est sans réplique. À l'inverse, il suffit qu'une position reconnaisse un critère et qu'elle ne le satisfasse pas pour que ce soit un problème : aucune pondération n'est requise, quelle que soit l'importance relative du critère. Le **problème au sens large** est la non-satisfaction d'une prétention quelconque : cohérence interne, adéquation aux faits, justification, reconnaissance par autrui.",
          ],
        },
        {
          b: "def",
          titre: "répliquer et résoudre",
          t: "**Répliquer** laisse la position inchangée ; **résoudre** suppose qu'une position B réplique à une objection à laquelle une autre position A ne sait pas répondre. Le problème résolu est donc toujours celui d'**une autre position**, et la résolution passe par un changement de position.",
        },
        {
          b: "ex",
          titre: "Einstein, Miller et la relativité générale",
          t: "Dans les années 1920, Dayton Miller croit déceler, par une expérience de type Michelson-Morley refaite au mont Wilson, un « vent d'éther » qui contredirait la relativité. Einstein répond en contestant les conditions de mesure (des variations de température) : c'est une **réplique**, sa théorie reste la même. À l'objection que la relativité restreinte ne vaut que pour des mouvements uniformes, il oppose en revanche la relativité générale : il a **résolu** un problème de la relativité restreinte, en changeant de théorie.",
        },
        {
          b: "piege",
          titre: "ignorer un problème n'est pas le résoudre",
          t: [
            "Panis distingue trois sortes de répliques à une objection : elle ne s'applique pas à la position (réplique hors sujet) ; elle a déjà été traitée ; elle est mal fondée. Seule la première laisse le problème **ignoré** ; les deux autres répondent vraiment à l'objection, donc **résolvent** le problème qu'elle posait à une position qui n'avait pas cette réponse. Un problème peut donc être « ignoré et non résolu », mais jamais « ignoré et résolu ».",
            "Raison : sinon la position qui traite le moins de sujets serait la meilleure, puisqu'elle ne rencontrerait presque aucun problème ; la physique de Newton résoudrait les problèmes quantiques, l'état de nature le problème de la guerre entre nations, positions qui les ignorent, ce qui est absurde.",
          ],
        },
        {
          b: "def",
          titre: "rencontrer, ignorer, résoudre",
          t: [
            "Pour une position X et un problème p : X **ne rencontre pas** p si et seulement si X **ignore** p ou X **résout** p. Donc X **rencontre** p si et seulement si X ne l'ignore pas et ne le résout pas.",
            "Point de vigilance : ne pas avoir les moyens de résoudre le problème d'une **autre** position, c'est seulement l'ignorer (ce n'est pas un problème pour soi) ; ne pas résoudre **son propre** problème, c'est le rencontrer. Sans cette distinction, une position meilleure ne pourrait pas rencontrer plus de problèmes qu'une rivale qui en ignore beaucoup. Panis envisage deux remèdes (distinguer les problèmes rencontrés directement de ceux que crée la confrontation ; distinguer ignorer et résoudre) et retient le second.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les deux répliquent", t: "Chacune répond aux objections de l'autre : les deux positions sont identiques, donc non concurrentes." },
            { titre: "Seule B réplique", t: "B pose un problème à A (A n'a pas de réplique à ce que B lui oppose, sans que l'inverse soit vrai)." },
            { titre: "Seule A réplique", t: "A pose un problème à B." },
            { titre: "Aucune ne réplique", t: "Chacune pose un problème à l'autre." },
          ],
        },
        {
          b: "p",
          t: "**Argument** (pourquoi deux positions concurrentes ne sont jamais toutes deux irréprochables) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si B est concurrente de A, B affirme ou nie des propositions que A nie ou n'évoque pas.",
            "Ces affirmations et négations sont autant d'objections contre A ; et réciproquement.",
            "Une objection sans réplique est un problème.",
            "**Donc** : Deux positions concurrentes qui se distinguent ne peuvent pas être toutes deux sans problème : au moins l'une en rencontre un.",
          ],
        },
        {
          b: "h",
          t: "Quel critère de préférence ? Une généalogie en quatre essais",
        },
        {
          b: "p",
          t: "Panis ne pose pas son critère d'emblée : il y parvient en abandonnant, une à une, les prétentions qu'une assertion ne peut plus afficher en situation de finitude. L'assertion ne peut prétendre à la vérité absolue, ni à l'acceptabilité par tout être rationnel possible, ni à l'absence d'objection, ni à la vraisemblance. Il reste le **comparatif** : être meilleure que les positions concurrentes connues. La comparaison est ainsi le mode propre de la prétention à la validité, et sa formule est « meilleur » plutôt que « vrai », ou « moins mauvais ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Critère 1 : l'absence de problème", t: "B est supérieure à A si A rencontre un problème et B aucun. Rejeté : (1) presque aucune position n'y satisfait (Lakatos : en règle générale, deux théories rivales sont en même temps infectées d'anomalies), d'autant que l'on compte aussi la cohérence externe, la justification, etc. ; (2) ce critère mène à rejeter presque toutes les théories et à les rendre toutes équivalentes (la physique quantique vaudrait les paroles d'un fou), ce qui est absurde." },
            { titre: "Critère 2 : le moins de problèmes", t: "Rejeté : (1) les problèmes n'ont pas le même poids, et le nombre de propositions touchées n'est ni nécessaire ni suffisant à mesurer leur portée (holisme : on ne sait pas quels énoncés sont vraiment touchés) ; (2) une position peut avoir plus de problèmes, et de plus importants, et être pourtant meilleure : la gravitation d'Einstein en rencontre plus que celle de Newton, et de plus grands, mais elle lui est supérieure ; plus la connaissance progresse, plus elle se heurte à des problèmes importants. La parade « dans l'état actuel des connaissances, A rencontre plus de problèmes que B » est compatible avec la finitude, mais ne répare pas ces deux défauts." },
            { titre: "Critère 3 : résoudre les problèmes de la rivale", t: "B est meilleure que A si elle résout tout ou partie des problèmes de A. Il tient compte de ce que toutes les positions rencontrent des problèmes et que la meilleure peut en avoir plus. Kuhn l'appuie : l'argument le plus lourd des partisans d'un nouveau paradigme est qu'il résout les problèmes qui ont mis l'ancien en crise ; il s'y ajoute la prédiction de phénomènes inaperçus. Si A ne rencontre pas les problèmes de B parce qu'elle ignore les entités en cause, cela ne veut pas dire qu'elle les résout." },
            { titre: "Défaut du critère 3 : la réciprocité", t: "A peut elle aussi résoudre un problème de B : la formule favorise alors les deux positions à la fois, même si B ne souffrait que d'un problème et que A n'en satisfaisait aucune autre prétention. Il faut une condition **asymétrique**." },
          ],
        },
        {
          b: "def",
          titre: "le critère de préférence (critère 4)",
          t: [
            "B est **meilleure** que A si et seulement si B résout au moins un problème de A, et A ne résout aucun problème de B. En termes développés : B résout tous les problèmes de A, ou une partie d'entre eux, sans que A puisse résoudre un seul des problèmes de B. On peut le symboliser : en notant P(X) l'ensemble des problèmes que X rencontre et R(X) l'ensemble des problèmes d'autres positions que X résout, *B est meilleure que A ssi P(A) ∩ R(B) ≠ ∅ et P(B) ∩ R(A) = ∅*.",
            "Exemple : la relativité générale est meilleure que la gravitation de Newton, car elle résout au moins un de ses problèmes (la précession du périhélie de Mercure) ; Newton ne résout aucun de ceux d'Einstein, qui se posent à l'échelle quantique. De même l'état de droit est meilleur que l'état de nature : il résout la guerre de chacun contre chacun, et l'état de nature n'a aucun moyen de répondre aux problèmes propres à l'état de droit (l'abus du pouvoir, par exemple).",
          ],
        },
        {
          b: "p",
          t: "**Argument** (l'autoapplication du critère) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Est rationnellement acceptable ce qui est meilleur que les positions concurrentes connues.",
            "Le critère 4 résout des problèmes des critères 1 à 3, sans que ceux-ci résolvent aucun des siens.",
            "**Donc** : Le critère 4 est meilleur que ses concurrents : il est donc rationnellement acceptable, et la thèse s'applique à elle-même.",
          ],
        },
        {
          b: "h",
          t: "Le statut de la position meilleure",
        },
        {
          b: "def",
          titre: "la position meilleure, terme d'un apprentissage",
          t: [
            "Si A ne résout aucun problème de B, B contient tous les apports de A : A est en quelque sorte contenue dans B. Une position meilleure a donc intégré et appris des autres ; elle est le **terme, toujours provisoire, d'un processus d'apprentissage**. Les sujets qui apprennent sont le « sujet idéal » qui affirme la position et son auditoire rationnel.",
            "« Meilleure » a trois propriétés : elle est **relative** aux positions concurrentes connues, donc **provisoire** ; elle est **compatible avec des problèmes restants**, et même avec une réfutation ultérieure (la physique quantique reste en difficulté avec la gravité) ; elle est le terme d'un apprentissage qui inclut toutes les concurrentes.",
          ],
        },
        {
          b: "rem",
          titre: "le critère n'est pas laxiste",
          t: "On pourrait croire qu'un critère comparatif assouplit les normes de rationalité. C'est l'inverse : B doit résoudre un problème de A sans qu'aucun des siens soit résolu par A ; elle reprend donc tout ce que A expliquait (Eisenstaedt le montre pour la physique). Remplacer une position est exigeant : le critère explique pourquoi il est si difficile de produire de meilleures positions. Il reste **évaluatif et non génératif** : il hiérarchise des positions déjà existantes (contexte de justification), il n'en produit pas (contexte de découverte).",
        },
        {
          b: "def",
          titre: "équivalence et indécidabilité de deux positions",
          t: [
            "Si A et B se résolvent mutuellement une partie des problèmes de l'autre, elles sont **équivalentes** pour le critère. Les deux sont alors **indécidables** : aucun critère ne les départage, au sens de l'*anepikritos* des sceptiques pyrrhoniens. C'est sans conséquence si une troisième position C les dépasse toutes deux ; c'est une difficulté réelle si l'apprentissage s'achève sur des positions équivalentes. Exemple de Panis : les antinomies de la métaphysique dogmatique, chez Kant (*Critique de la raison pure*, dialectique transcendantale).",
            "Un objecteur dira que les équivalences seraient fréquentes (on pourrait inventer des théories qui ne satisfont à rien d'autre que rendre compte de la gravité, comme la physique de Démocrite). Panis répond qu'une objection n'est un problème que si elle est **justifiée**, et qu'un problème n'est résolu que si la résolution repose sur des **prémisses justifiées** : Démocrite explique la gravité par des prémisses erronées, il ne résout rien. Si une théorie ne satisfaisait à aucune de ses prétentions et résolvait pourtant le problème de la gravité à partir de prémisses justifiées, l'équivalence ne serait pas abusive, et elle mériterait examen.",
            "Quand deux positions se valent, l'argument rationnel s'arrête : on ne choisit plus que par des critères subjectifs (intuition, promesses de solutions futures, facilité d'emploi). Quine (*La poursuite de la vérité*, 1990) oppose l'attitude **sectaire**, qui retient une seule des positions équivalentes, à l'attitude **œcuménique**, qui les garde ensemble sous diverses formes. Panis juge que le cas reste exceptionnel.",
          ],
        },
        {
          b: "piege",
          titre: "deux « indécidables »",
          t: "L'« indécidable » de Panis est celui des pyrrhoniens (*anepikritos*) : deux positions qu'aucun critère ne permet de départager. Ne le confonds pas avec l'indécidable du logicien : un système est **décidable** quand un procédé effectif détermine si une formule en est un théorème, et un énoncé est indépendant d'une théorie quand elle ne le prouve ni ne le réfute (voir « Décidabilité et calculabilité » et « Les théorèmes d'incomplétude » de la métathéorie). Popper emploie « décidable » à peu près au sens pyrrhonien : un énoncé empirique est décidable quand on peut lui attribuer, avec une certaine assurance, une valeur de vérité ; des lois non vérifiables peuvent être réfutables.",
        },
        {
          b: "h",
          t: "La démonstration dialectique",
        },
        {
          b: "def",
          titre: "démonstration dialectique, démonstration comparative",
          t: [
            "Justifier une proposition, c'est montrer qu'elle satisfait ses prétentions à la validité, dont l'une est d'être **rationnellement acceptable**, c'est-à-dire meilleure que ses concurrentes ; le critère de préférence décide précisément de cela. Donc comparer les positions rivales, dans l'ordre d'un processus d'apprentissage, est une **procédure de preuve**, de même rang que la déduction ou la preuve réflexive.",
            "Panis lui donne deux noms : **démonstration comparative**, parce qu'on justifie la position à partir de ses concurrentes ; **démonstration dialectique**, par parenté avec Platon, Aristote et Hegel. Le **discours dialectique** (comparer des positions dans l'ordre d'un apprentissage) est un genre plus large que la démonstration : il peut naître d'autres contextes, mais il remplit toujours, au moins en puissance, la fonction probatoire (le *Gorgias* est didactique, mais aussi probatoire).",
          ],
        },
        {
          b: "rem",
          titre: "un statut précaire, sans absolutisme ni relativisme",
          t: "La démonstration dialectique n'établit que des positions **meilleures**, et provisoirement : une meilleure position comble des insuffisances de ses rivales mais peut en garder ; une position nouvelle ou une information nouvelle peut renverser l'ordre. Elle ne conclut pas « X est vrai » ou « X est nécessaire », mais « X est meilleure que les rivales connues ». Elle respecte ainsi la finitude de nos connaissances, sans absolutisme (des vérités éternelles) ni relativisme.",
        },
        {
          b: "rem",
          titre: "elle intègre les autres procédures",
          t: "Son propre critère (la meilleure position intègre l'apport des autres) l'oblige à employer les autres procédures : la forme hypothético-déductive sert à présenter chaque position concurrente ; la preuve réflexive, sans rien fonder absolument, établit des points aujourd'hui incontestables (le contenu d'une position, une objection, une réplique) et donc les problèmes que le critère compare.",
        },
        {
          b: "rem",
          titre: "de « bonnes raisons »",
          t: "Une position prétend à l'acceptabilité par tout être rationnel connu. Elle y satisfait pleinement si (a) elle remplit le critère de préférence, et (b) tout être rationnel actuellement connu l'admet. La procédure dialogique est la plus adaptée pour (b) : le but du dialogue, en situation de finitude, est de déterminer quelle position satisfait le critère. Un exposé qui prétend à la validité doit donc montrer que sa position satisfait le critère **et** se soumettre à la discussion avec les êtres rationnels connus. La démonstration dialectique précise ainsi ce que sont de « bonnes raisons » dans une discussion rationnelle : sous finitude, valide veut dire acceptable aujourd'hui, et validité et accord rationnel s'impliquent l'un l'autre, ce que cherchait la pragmatique formelle.",
        },
        {
          b: "rem",
          titre: "discuter pour éprouver la rationalité",
          t: "Objection : des êtres rationnels sont un idéal, car les préjugés et les intérêts pèsent (un milieu industriel sourd aux arguments écologiques, des écologistes sourds à d'autres). Réponse : la **procédure dialogique** permet d'apprécier la rationalité, car un individu qui avance des thèses sans justification, ou qui rejette sans justification les principes logiques élémentaires et les observations, est non rationnel (déficient, de mauvaise foi ou sous pression). Deux ressources aident la discussion à se prendre elle-même pour objet : la capacité du langage ordinaire à parler de lui-même (que les langues artificielles n'ont pas dans l'état actuel), et la réflexion des participants, stimulée par le dialogue et appuyée sur les règles logiques qui définissent la rationalité des arguments. Le critère : la rigueur logique des arguments distingue la discussion rationnelle de la discussion déviante ou idéologique.",
        },
        {
          b: "rem",
          titre: "portée et usages",
          t: "Comme la notion de problème est prise au sens le plus large (falsifications, inconsistances, contradictions externes, lacunes, imprécisions), la démonstration dialectique s'applique à tout énoncé qui prétend à la validité : son champ est illimité, dans l'état actuel des connaissances. En termes kantiens, elle relève de la logique générale (celle de l'usage de l'entendement) plutôt que d'un organon propre à une science. Elle a aussi un usage **didactique** : un cours qui suit le plan dialectique (comme le dialogue du *Ménon*, ou la classe de *Preuves et réfutations* de Lakatos) rend la thèse accessible à un public profane ou hostile.",
        },
        {
          b: "h",
          t: "La démonstration dialectique face à la déduction",
        },
        {
          b: "def",
          titre: "démonstration n'est pas déduction",
          t: "Chez Aristote (*Topiques* I, 1), le raisonnement est **démonstratif** si ses prémisses sont vraies et premières (ou dérivées de telles prémisses), **dialectique** si elles sont des opinions admises, **éristique** si elles ne le sont qu'en apparence. Le raisonnement déductif est donc par lui-même indifférent à la valeur des prémisses (axiomes, hypothèses, prémisses probables) : **démonstration ≠ déduction**. Le manṭiq arabe a des noms voisins : burhān (démonstratif), jadal (dialectique), khaṭāba (rhétorique), safsaṭa (sophistique) ; voir « Les cinq arts ».",
        },
        {
          b: "def",
          titre: "preuve indirecte, preuve apagogique",
          t: "Une **preuve indirecte** établit une proposition en réfutant la proposition contraire : on suppose le contraire et l'on en tire une contradiction (voir « Réfuter et répondre aux objections », et la réduction à l'absurde en syllogistique), par opposition à la preuve **directe** ou **ostensive**. La preuve **apagogique** (Lalande) prouve une thèse en excluant toutes les autres thèses alternatives. Panis se demande si la démonstration dialectique n'en est pas un simple cas, puisque, elle aussi, elle justifie une position par les insuffisances des positions concurrentes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Quelles rivales ?", t: "La preuve indirecte n'élimine que la proposition contraire. La démonstration dialectique parcourt **toutes les rivales connues**, même celles qui ne contredisent pas la position défendue. Panis ne justifie pas sa thèse (la démonstration dialectique est une procédure de preuve légitime) en réfutant seulement « elle ne justifie rien » : il passe en revue les autres procédures (déduction, preuve réflexive, dialogue…)." },
            { titre: "Toutes ou seulement les connues ?", t: "L'apagogie exclut **toutes** les thèses possibles ; la démonstration dialectique, en situation de finitude, n'exclut que les thèses **actuellement connues**. Elle est plus modeste." },
            { titre: "Faut-il exposer sa thèse ?", t: "Dans l'apagogie, l'alternative « ou bien A ou bien B » dispense d'exposer la position défendue : si l'une est fausse, l'autre est vraie. En finitude, la position défendue peut elle aussi être fausse ou insuffisante (elle peut même rencontrer plus de problèmes que ses rivales). Il ne suffit donc pas que les autres échouent : il faut montrer qu'elle satisfait le critère, donc exposer des arguments **ostensifs** (directs), ses apports et ses insuffisances." },
            { titre: "Comment élimine-t-on ?", t: "Dans la preuve indirecte, une rivale tombe par **déduction** (elle engendre une contradiction). Dans la preuve dialectique, elle tombe par **comparaison défavorable** (elle n'est pas meilleure que la position défendue, qui peut elle-même rencontrer des absurdités). Primat : la comparaison est première en dialectique, la déduction en logique déductive (où l'on justifie alors les comparaisons par des déductions)." },
          ],
        },
        {
          b: "rem",
          titre: "une espèce particulière de preuve par élimination",
          t: "La conclusion provisoire de Panis : par sa structure, la démonstration dialectique appartient à la famille des preuves par élimination des rivales, mais elle n'est **pas une preuve déductive**. La déduction opère par inclusion et exclusion de prédicats ou de propositions ; la démonstration dialectique opère par comparaison.",
        },
        {
          b: "p",
          t: "**Argument** (la dialectique n'est pas une déduction cachée) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'application de la dialectique semble reposer sur un syllogisme : le critère de préférence ; A', B', C' rencontrent tels problèmes ; or C' satisfait le critère ; donc C' est meilleure.",
            "Mais ces deux prémisses ne sont pas des postulats : le critère a été justifié dialectiquement, dans la thèse même ; les problèmes des rivales sont établis par d'autres démonstrations dialectiques.",
            "**Donc** : La déduction qui conclut est subordonnée à une série de démonstrations dialectiques, non l'inverse : le *modus ponens* n'est qu'une présentation.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La dialectique subordonnée à la déduction", t: "Écartée, par l'argument précédent." },
            { titre: "La déduction subordonnée à la dialectique", t: "Retenue en partie : la dialectique a la dernière instance." },
            { titre: "Complémentarité", t: "Retenue : la déduction organise l'exposé de chaque position ; la dialectique hiérarchise les positions." },
            { titre: "Substitution ou rivalité", t: "Écartée : la dialectique ne propose pas d'abandonner la déduction ; elle y ajoute des règles, sans en enfreindre aucune." },
          ],
        },
        {
          b: "rem",
          titre: "ce que chacune apporte à l'autre",
          t: "La position meilleure doit inclure les apports de ses rivales. Appliqué à la déduction, rivale de la dialectique, le critère oblige donc la dialectique à reprendre l'**exposition déductive** (une organisation systématique et transparente des propositions d'une position) pour présenter avec rigueur la position défendue et ses concurrentes. La relation est une **complémentarité subordonnée** : la logique déductive complète la dialectique (règles d'exposition, cohérence interne) ; son rôle probatoire y est nécessaire mais non décisif, car elle ne détermine pas seule l'acceptabilité d'une position. Elle renforce chaque position (rigueur, cohérence) plutôt qu'elle ne départage les positions.",
        },
        {
          b: "rem",
          titre: "inverser la hiérarchie d'Aristote",
          t: "Depuis Aristote, la déduction passe pour l'outil de preuve par excellence ; il réserve la démonstration (*apodeixis*) à la science, par syllogisme à prémisses vraies et premières, et relègue la dialectique, qui part de prémisses probables, au rang de procédé extra-scientifique (*Premiers Analytiques* II, 16 ; *Seconds Analytiques* I, 2 et 33 ; *Réfutations sophistiques* 11). Panis renverse l'ordre : seule la dialectique détermine l'acceptabilité rationnelle ; la déduction n'en garantit qu'un aspect, la non-contradiction interne. L'assimilation de la démonstration à la déduction devient caduque, comme la séparation entre preuve et dialectique.",
        },
        {
          b: "rem",
          titre: "bilan, limites, programme",
          t: [
            "**Bilan.** Sur l'organisation formelle, les deux démarches se complètent : la déduction organise les propositions, la dialectique hiérarchise les positions. Sur la justification, elles se complètent aussi : la déduction établit la cohérence interne, la dialectique décide, avec d'autres éléments, quelle position est acceptable.",
            "**Insuffisances de la déduction.** Sous finitude, elle ne distingue pas entre des positions également cohérentes (plusieurs positions contradictoires peuvent l'être), et elle ne justifie pas ses propres principes, simples hypothèses de son point de vue. Elle est nécessaire, mais insuffisante.",
            "**Limite de la démonstration dialectique.** Elle établit qu'une position est meilleure, mais ne garantit pas que ce résultat soit acceptable par tout être rationnel connu (règles mal appliquées, position pertinente ignorée ou mal comprise). D'où deux conditions de validité : la justification dialectique, et la réussite au test d'une discussion rationnelle entre le plus grand nombre de points de vue. Les niveaux s'**emboîtent** : la discussion juge les démonstrations dialectiques, qui jugent les exposés logico-déductifs.",
            "**Programme.** Le paradigme déductif devrait laisser place à un paradigme pluraliste incluant la pensée comparative : étendre la logique, au-delà de la logique déductive, à une **logique comparative** (un ordre partiel sur les positions).",
          ],
        },
        {
          b: "rem",
          titre: "l'organon de la discussion rationnelle",
          t: "Pour Karl-Otto Apel (1975), la déduction logique n'est qu'un moment de médiation à l'intérieur de la fondation argumentative : en faire l'unique fondation reconduit au trilemme de Münchhausen (Hans Albert, 1968 : toute justification en appelle une autre, et l'on régresse sans fin, ou l'on tourne en cercle, ou l'on s'arrête dogmatiquement). Panis en tire que la déduction et la démarche dialectique forment ensemble l'**organon** de la discussion rationnelle, comme la logique d'Aristote était l'organon du discours argumentatif. Paul Feyerabend objecte (*Adieu la raison*) qu'un échange ouvert n'a pas d'organon, même s'il peut en inventer un, et que de nouvelles logiques peuvent y naître.",
        },
        {
          b: "retenir",
          t: [
            "Un dialogue a des règles : types de dialogues (persuasion, enquête, négociation, information, délibération, éristique), engagements, glissements.",
            "Sophisme (conception pragmatique) : coup fautif qui viole une règle de la discussion critique tout en paraissant correct.",
            "Dialectique aristotélicienne : répondeur et demandeur ; obligationes : concedo, nego, dubito.",
            "Pourquoi la dialectique ? Pratique sociale née avec la rhétorique et la science (Wolff) ; deux rôles séparés, accord de l'autre comme seul garant du vrai.",
            "Logique dialogique : P a une stratégie gagnante ssi la formule est valide ; règle formelle ; règle intuitionniste contre règle classique.",
            "Jeux de preuve : accepter un argument, c'est gagner un jeu d'attaques et de défenses ; l'arbre de dialogue marque U et D.",
            "Dialectique comparative (Panis) : un problème est une objection sans réplique ; B est meilleure que A si B résout un problème de A sans que A en résolve un de B ; la déduction complète la dialectique.",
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
    nb("w16", 4, ["arbre-dialogue"], "Dans l'arbre de dialogue de a pour le cadre « b et c attaquent a ; d attaque b ; e attaque c ; f attaque d », combien de nœuds sont marqués U ?", 3, "Les feuilles e et f sont U ; d (fils U : f) est D ; c (fils U : e) est D ; b, dont le seul fils d est D, est U ; a, qui a un fils U (b), est D. Les nœuds U sont e, f et b : trois."),
    qcm("w17", 2, ["panis-probleme"], "Chez Panis, qu'est-ce qu'un problème pour une position ?", [
      o("Une objection à laquelle elle n'a pas de réplique.", "Les objections qu'elle écarte ne sont pas des problèmes ; celui-ci est toujours reconnu par la position qui le rencontre.", true),
      o("Toute objection qu'on lui oppose.", "Si elle sait y répondre, ce n'est pas un problème."),
      o("Toute prétention qu'elle affiche.", "Une prétention satisfaite n'est pas un problème."),
      o("Seulement une contradiction interne.", "Le problème au sens large est la non-satisfaction d'une prétention quelconque (cohérence externe, justification, etc.)."),
    ]),
    qcm("w18", 3, ["panis-probleme"], "Einstein conteste les conditions des mesures de Miller (variations de température) : au sens de Panis, de quoi s'agit-il ?", [
      o("D'une réplique : la position reste inchangée.", "Répliquer laisse la position telle quelle ; résoudre suppose de changer de position (comme avec la relativité générale).", true),
      o("D'une résolution d'un problème de la relativité restreinte.", "Une résolution passe par une autre position ; ici la théorie ne change pas."),
      o("D'un problème pour la relativité.", "Une objection qui reçoit une réplique n'est pas un problème."),
    ]),
    vf("w19", 4, ["panis-probleme"], "Pour Panis, une position qui ignore un problème de sa rivale le résout.", false, "Ignorer n'est pas résoudre : sinon la position qui traiterait le moins de sujets serait la meilleure (Newton résoudrait les problèmes quantiques). Un problème peut être ignoré et non résolu, jamais ignoré et résolu."),
    qcm("w20", 4, ["panis-probleme"], "Deux positions concurrentes ne répliquent chacune à aucune objection de l'autre. Que peut-on en dire ?", [
      o("Chacune pose un problème à l'autre.", "C'est le quatrième cas ; si les deux répliquaient, elles seraient identiques, donc non concurrentes.", true),
      o("Elles sont identiques.", "Ce serait le cas où les deux répliquent."),
      o("Seule l'une des deux rencontre un problème.", "Cela correspond aux cas où une seule réplique."),
    ]),
    qcm("w21", 3, ["panis-critere"], "Quel est le critère final de préférence de Panis ?", [
      o("B est meilleure que A si B résout au moins un problème de A et que A ne résout aucun problème de B.", "La condition asymétrique corrige le critère 3, où A pouvait aussi résoudre un problème de B.", true),
      o("B est meilleure que A si B a moins de problèmes que A.", "C'est le critère 2, rejeté : on ne sait pas mesurer l'importance des problèmes."),
      o("B est meilleure que A si B ne rencontre aucun problème.", "C'est le critère 1, rejeté : presque aucune position n'y satisfait."),
      o("B est meilleure que A si B résout un problème de A, quoi que résolve A.", "C'est le critère 3 : il favorise les deux positions quand elles se résolvent mutuellement des problèmes."),
    ]),
    qcm("w22", 4, ["panis-critere"], "Pourquoi Panis rejette-t-il le critère « avoir le moins de problèmes » ?", [
      o("Une position peut avoir plus de problèmes, et de plus importants, et pourtant résoudre tous ceux de sa rivale (Einstein et Newton) ; on ne sait pas non plus mesurer la valeur qualitative des problèmes.", "Les problèmes n'ont pas le même poids ; le nombre d'énoncés touchés n'est ni nécessaire ni suffisant.", true),
      o("Parce qu'aucune position ne rencontre jamais de problème.", "Au contraire, presque toutes en rencontrent, et c'est pourquoi on compare."),
      o("Parce qu'il favorise toujours la position la plus ancienne.", "Aucun lien avec l'ancienneté."),
    ]),
    qcm("w23", 4, ["panis-critere"], "Quel défaut Panis reproche-t-il au critère 3 (B est meilleure si elle résout tout ou partie des problèmes de A) ?", [
      o("La réciprocité : A peut aussi résoudre un problème de B, et la formule favorise alors les deux positions.", "D'où la condition supplémentaire du critère 4 : A ne résout aucun problème de B.", true),
      o("Il suppose que B n'a aucun problème.", "Le critère 3 tient justement compte de ce que toutes les positions en ont."),
      o("Il oblige à compter les problèmes.", "C'est le défaut du critère 2."),
    ]),
    nb("w24", 5, ["panis-critere"], "Soit trois positions : P(A) = {1, 2}, P(B) = {3}, P(C) = {4} (leurs problèmes) ; R(A) = {3}, R(B) = {1}, R(C) = {1, 2, 3} (les problèmes d'autres positions qu'elles résolvent). X est meilleure que Y si et seulement si P(Y) ∩ R(X) n'est pas vide et P(X) ∩ R(Y) est vide. Combien de couples (X, Y) satisfont « X est meilleure que Y » ?", 2, "C est meilleure que A (P(A) ∩ R(C) = {1, 2}, et P(C) ∩ R(A) = ∅) et meilleure que B (P(B) ∩ R(C) = {3}, et P(C) ∩ R(B) = ∅). A et B se résolvent mutuellement un problème (A résout 3, B résout 1) : aucune des deux n'est meilleure, elles sont équivalentes. Aucune ne l'emporte sur C, puisque P(C) = {4} n'est résolu par personne. Deux couples."),
    vf("w25", 3, ["panis-demonstration"], "Pour Panis, la démonstration dialectique établit que la position défendue est vraie.", false, "Elle n'établit que « X est meilleure que les rivales connues », et provisoirement : un nouveau fait ou une nouvelle position peut inverser l'ordre. Elle évite ainsi l'absolutisme comme le relativisme."),
    qcm("w26", 4, ["panis-demonstration"], "Quelle relation Panis retient-il entre la déduction et la démonstration dialectique ?", [
      o("Une complémentarité subordonnée : la déduction organise et assure la cohérence interne de chaque position, mais la dialectique décide de l'acceptabilité.", "La déduction est nécessaire mais non décisive ; elle ne peut ni remplacer la dialectique ni lui être préférée.", true),
      o("La dialectique est une déduction cachée, dont le critère serait la prémisse.", "Panis l'écarte : le critère et les problèmes sont eux-mêmes établis par des démonstrations dialectiques."),
      o("La dialectique remplace entièrement la déduction.", "Elle l'intègre au contraire, puisque la meilleure position reprend les apports des rivales."),
    ]),
    vf("w27", 3, ["apagogique"], "Une preuve apagogique prouve une thèse en excluant toutes les autres thèses alternatives.", true, "C'est la définition rapportée de Lalande ; la démonstration dialectique, plus modeste, n'exclut que les thèses actuellement connues."),
    qcm("w28", 4, ["apagogique"], "Pourquoi la démonstration dialectique doit-elle exposer des arguments directs (ostensifs), alors que l'apagogie en dispense ?", [
      o("En finitude, la position défendue peut elle aussi être fausse ou insuffisante : il ne suffit pas que les autres échouent, il faut montrer qu'elle satisfait le critère de préférence.", "L'apagogie suppose que les rivales épuisent tous les possibles ; la démonstration dialectique ne le suppose pas.", true),
      o("Parce que la démonstration dialectique ne s'intéresse qu'à la proposition contraire.", "C'est la preuve indirecte qui n'élimine que la contraire ; la dialectique parcourt toutes les rivales connues."),
      o("Parce qu'une preuve indirecte est toujours invalide.", "La preuve indirecte est valide en logique déductive."),
    ]),
    qcm("w29", 4, ["indecidable"], "Au sens de Panis, que sont deux positions « indécidables » ?", [
      o("Deux positions équivalentes pour le critère (chacune résout une partie des problèmes de l'autre) : aucun critère ne les départage.", "C'est l'indécidable des pyrrhoniens (*anepikritos*), sans conséquence si une troisième position les dépasse.", true),
      o("Deux positions dont aucune ne se démontre dans un système formel.", "C'est l'indécidabilité ou l'indépendance du logicien, qui n'est pas celle de Panis."),
      o("Deux positions qu'aucun procédé effectif ne permet de décider.", "C'est la décidabilité d'un système, au sens de Church et Turing."),
    ]),
    qcm("w30", 5, ["indecidable"], "Quand deux positions sont équivalentes, comment Quine nomme-t-il l'attitude qui les garde ensemble sous diverses formes ?", [
      o("L'attitude œcuménique.", "Elle tolère plusieurs positions équivalentes, par opposition à l'attitude sectaire qui n'en retient qu'une.", true),
      o("L'attitude sectaire.", "Elle ne retient qu'une des positions équivalentes."),
      o("L'attitude pyrrhonienne.", "Le pyrrhonisme suspend le jugement ; ce n'est pas la distinction de Quine."),
    ]),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
