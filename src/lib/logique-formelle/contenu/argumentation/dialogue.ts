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
  resume: "L'argumentation comme dialogue : engagements de Hamblin, types de dialogues de Walton et Krabbe, règles de la discussion critique et sophismes, dialectique d'Aristote et obligationes, logique dialogique de Lorenzen et Lorenz, jeux de preuve pour les sémantiques de Dung.",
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
          t: "Les *Topiques* d'Aristote, leurs lieux, les prédicables, les sophismes et le syllogisme dialectique sont présentés au chapitre « L'Organon, la dialectique et les sophismes » de la syllogistique, qui traite aussi du syllogisme. On ne retient ici que la **structure de jeu**.",
        },
        {
          b: "def",
          titre: "le jeu des Topiques",
          t: "Dans le dialogue dialectique, un **répondeur** tient une **thèse** et un **demandeur** l'interroge par oui ou par non pour lui faire concéder des prémisses dont suit la **contradictoire** de sa thèse. Le demandeur gagne s'il y parvient ; le répondeur, s'il sauve sa thèse sans contradiction. Le déroulement (livre VIII, conseils aux deux rôles, exemple) est détaillé dans le chapitre « L'Organon, la dialectique et les sophismes » de la syllogistique. Pour la suite, retiens la **structure de jeu** : deux rôles, des coups réglés, une condition de victoire, et aucune vérité en jeu, seulement la cohérence de ce qu'on a concédé.",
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
          b: "p",
          t: "Ces jeux (Prakken et Sartor, 1997 ; Vreeswijk et Prakken, 2000 ; Modgil et Caminada, 2009 en donnent un exposé détaillé) établissent l'équivalence entre l'existence d'une stratégie gagnante de P et, selon le jeu, l'appartenance à l'extension fondée ou à un ensemble admissible. Ils montrent qu'**accepter un argument, c'est pouvoir le défendre contre toute objection** : la définition de Dung est un dialogue.",
        },
        {
          b: "rem",
          titre: "une autre dialectique : Panis",
          t: "Sylvain Panis (thèse, 2007) propose une « démonstration dialectique » qui compare des **positions** rivales plutôt qu'elle ne déduit : B est préférable à A quand B résout au moins un problème de A (A rencontre un problème que B résout) et que A ne résout aucun problème de B. La relation est asymétrique, mais rien n'assure sa transitivité, et elle laisse des positions incomparables ou « indécidables ». On peut y voir un cousin de la défense de Dung : une position doit répondre aux problèmes que ses rivales soulèvent.",
        },
        {
          b: "retenir",
          t: [
            "Un dialogue a des règles : types de dialogues (persuasion, enquête, négociation, information, délibération, éristique), engagements, glissements.",
            "Sophisme (conception pragmatique) : coup fautif qui viole une règle de la discussion critique tout en paraissant correct.",
            "Dialectique aristotélicienne : répondeur et demandeur ; obligationes : concedo, nego, dubito.",
            "Logique dialogique : P a une stratégie gagnante ssi la formule est valide ; règle formelle ; règle intuitionniste contre règle classique.",
            "Jeux de preuve : accepter un argument, c'est gagner un jeu d'attaques et de défenses.",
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
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
