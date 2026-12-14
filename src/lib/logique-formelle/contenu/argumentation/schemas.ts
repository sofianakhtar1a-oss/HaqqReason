import type { Bloc, Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });

/** La fiche d'un schéma : forme, exemple travaillé, questions critiques, bon usage, échec. */
const schema = (titre: string, forme: string, exemple: string, aSavoir: string, usage: string): Bloc => ({
  b: "def",
  titre,
  t: [`**Forme.** ${forme}`, `**Exemple travaillé, avec ses questions critiques.** ${exemple}`, `**À savoir.** ${aSavoir}`, `**Bien s'en servir, et comment il échoue.** ${usage}`],
});

const SOPH = "chapitre « Les sophismes : les reconnaître, y répondre »";

export const schemas: Chapitre = {
  id: "schemas",
  titre: "Les schémas d'argumentation, un par un",
  resume:
    "Le catalogue des formes d'arguments qui reviennent partout : source (expert, témoin, opinion commune, engagement), ressemblance (analogie, exemple, précédent, classification, définition), signes et causes, action (conséquences, raisonnement pratique, valeurs, gaspillage, pente glissante), règles et exceptions, ad hominem légitime, ignorance, arguments quasi logiques de Perelman, a fortiori et a contrario. Pour chacun : la forme, un exemple travaillé, les questions critiques, le bon usage et la façon d'échouer.",
  notions: [
    { id: "cadre-schema", nom: "Schéma, question critique et présomption : le principe" },
    { id: "classer", nom: "Classer les schémas : Perelman, van Eemeren, Walton" },
    { id: "source", nom: "Arguments fondés sur la source : expert, position pour savoir, témoin" },
    { id: "opinion", nom: "Opinion commune, pratique commune, engagement" },
    { id: "ressemblance", nom: "Analogie, exemple, précédent" },
    { id: "classification", nom: "Classification verbale et définition" },
    { id: "signe-cause", nom: "Signe, cause à effet, corrélation à cause" },
    { id: "pratique", nom: "Conséquences et raisonnement pratique" },
    { id: "valeurs", nom: "Valeurs et gaspillage" },
    { id: "pente", nom: "Pente glissante" },
    { id: "regle", nom: "Règle établie et cas exceptionnel" },
    { id: "adhominem", nom: "L'ad hominem sous sa forme légitime" },
    { id: "ignorance", nom: "L'argument d'ignorance : quand l'absence de preuve compte" },
    { id: "quasi", nom: "Les arguments quasi logiques de Perelman" },
    { id: "methode", nom: "Analyser et construire avec les schémas : méthode, chaînes, combinaisons" },
    { id: "echec", nom: "Quand un schéma échoue : le lien avec les sophismes" },
    { id: "afortiori", nom: "L'argument a fortiori" },
    { id: "acontrario", nom: "L'argument a contrario : règle limitative ou indicative" },
  ],
  sections: [
    {
      id: "principe",
      titre: "Des formes qui reviennent : schémas et questions critiques",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « La structure d'un argument » a posé la définition d'un schéma (des prémisses, une conclusion présomptive, des questions critiques) et en a montré trois en raccourci : l'opinion d'expert, l'analogie, le passage de la corrélation à la cause. Ici on ne le répète pas : on ouvre tout le catalogue. Chaque schéma reçoit sa fiche, avec la forme, un exemple travaillé du début à la fin, les questions critiques, le bon usage (comment t'en servir pour convaincre honnêtement) et la manière dont il échoue, avec un renvoi au sophisme qui lui correspond dans le " + SOPH + ".",
        },
        {
          b: "histoire",
          titre: "des lieux d'Aristote aux schémas de Walton",
          t: "Le projet de cataloguer les formes d'arguments est très ancien. Aristote dresse dans la *Rhétorique* (II, 23) une liste de vingt-huit **lieux** (*topoi*) d'où l'on tire des enthymèmes (le plus et le moins, le contraire, la cause, le temps, l'analogie, la définition…) ; Cicéron et Boèce les transmettent au Moyen Âge sous le nom de *loci* (voir « Construire un argument », histoire « les lieux, de l'Antiquité à Boèce »). Au XXᵉ siècle, Arthur Hastings (thèse de 1963) est le premier à associer à chaque mode de raisonnement des questions qui servent à l'évaluer. En 1958, Perelman et Olbrechts-Tyteca dressent leur grand inventaire des « techniques argumentatives » ; Manfred Kienpointner (1992) en propose un catalogue systématique ; van Eemeren et Grootendorst (1992) le réduisent à trois familles ; Douglas Walton (1996) fait de la **question critique** l'outil central, et Walton, Reed et Macagno (*Argumentation Schemes*, 2008) rassemblent une soixantaine de schémas avec leurs questions. Ce chapitre suit leur travail et celui de Perelman, en français et avec des exemples nouveaux.",
        },
        {
          b: "def",
          titre: "l'anatomie d'un schéma",
          t: [
            "Un schéma a trois parties. Les **prémisses** comprennent presque toujours une prémisse **générale**, souvent implicite (« ce que disent les experts est en général vrai »), et une prémisse **particulière** (« tel expert affirme telle chose »). La **conclusion** est présomptive : elle est acceptable *tant que* rien ne s'y oppose. Les **questions critiques** (QC) énumèrent ce qui pourrait s'y opposer : les endroits précis où l'inférence se brise.",
            "Le schéma joue donc deux rôles. Pour qui **construit** un argument, il dit quelles prémisses réunir et quelles objections prévenir. Pour qui **évalue** un argument, il fait retrouver la prémisse implicite et fournit la liste des questions à poser.",
          ],
        },
        {
          b: "rem",
          titre: "schéma, garant et questions critiques",
          t: "Dans le modèle de Toulmin, le garant est la règle de passage et la réfutation liste les circonstances d'exception. Un schéma est un garant **de type** (« les experts ont en général raison dans leur domaine ») accompagné d'une liste **standard** de réfutations possibles : ses questions critiques. Chaque QC est une exception à prévoir. Poser une QC, c'est donc ouvrir une attaque en puissance, le plus souvent une coupure (le chapitre « La structure d'un argument » montre qu'une QC peut aussi préparer une sape ou une réfutation) ; y répondre, c'est refermer l'exception.",
        },
        {
          b: "h",
          t: "La méthode en quatre temps",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Nommer", t: "Quelle est la forme de l'inférence ? On regarde ce qui relie les raisons à la conclusion : une personne qui sait, une ressemblance, une cause, un but, une règle." },
            { titre: "2. Expliciter", t: "Écris la prémisse générale implicite et la prémisse particulière. Beaucoup d'arguments paraissent bons tant que la généralité qu'ils supposent reste dans l'ombre." },
            { titre: "3. Interroger", t: "Parcours les questions critiques du schéma. Note pour chacune : réponse donnée, réponse possible, réponse impossible." },
            { titre: "4. Peser", t: "Décide de la force de l'argument : solide (les QC ont de bonnes réponses), fragile (une QC reste ouverte), brisé (une QC a une réponse défavorable). Dis aussi à qui revient la charge de la preuve." },
          ],
        },
        {
          b: "piege",
          titre: "un schéma n'est pas un certificat de validité",
          t: "Reconnaître un schéma ne dit pas si l'argument est bon : cela dit seulement quelles questions poser. Et aucune liste n'est close : une bonne objection peut ne figurer dans aucune QC officielle. Les listes sont des aide-mémoire, non des algorithmes.",
        },
        {
          b: "h",
          t: "Trois façons de classer",
        },
        {
          b: "cartes",
          items: [
            { titre: "Perelman et Olbrechts-Tyteca (1958)", t: "Les arguments **quasi logiques** (ils imitent la logique ou les mathématiques : contradiction, transitivité, règle de justice), ceux **fondés sur la structure du réel** (liaisons de succession, comme la cause et l'effet, et de coexistence, comme la personne et ses actes), ceux qui **fondent la structure du réel** (exemple, illustration, modèle, analogie). S'y ajoutent les **dissociations** de notions." },
            { titre: "van Eemeren et Grootendorst (1992)", t: "Trois familles seulement, selon la relation que l'argument invoque : le **symptôme** (argumentation symptomatique : un trait signale une propriété, par exemple le signe, l'autorité, la classification), la **cause** (argumentation causale, y compris pratique), la **comparaison** (analogie, précédent). Beaucoup de schémas de Walton se rangent sous l'une de ces trois." },
            { titre: "Walton, Reed et Macagno (2008)", t: "Une soixantaine de schémas, chacun avec ses questions critiques, et une classification en **trois groupes** (le raisonnement, les sources, les règles appliquées aux cas), détaillée plus bas. Ce chapitre, lui, regroupe les schémas par ce qui fait leur force : la **source**, la **ressemblance**, les **signes et les causes**, l'**action**, les **règles et les personnes**." },
          ],
        },
        {
          b: "rem",
          titre: "le même argument, plusieurs classements",
          t: "Les classements se recoupent sans se superposer. « Le médecin le dit » est un argument fondé sur la source chez Walton, une argumentation symptomatique chez van Eemeren, un argument de coexistence (la personne et ses actes) chez Perelman. Aucun classement n'est le bon : on choisit celui qui aide à trouver les questions utiles.",
        },
        {
          b: "p",
          t: "La classification de Walton, Reed et Macagno (2008) compte **trois groupes** et treize catégories en tout. Ce chapitre ne suit pas cet ordre, mais la classification reste utile pour retrouver un schéma dans leur catalogue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le raisonnement (5)", t: "Déductif, inductif, pratique, abductif, causal." },
            { titre: "Les sources (4)", t: "Position de savoir, engagement, crédibilité personnelle (l'attaque de la personne), popularité." },
            { titre: "Les règles appliquées aux cas (4)", t: "Arguments par cas particuliers, par règle faillible, par classification verbale, et chaînes qui relient des règles à des cas." },
          ],
        },
      ],
    },
    {
      id: "source",
      titre: "Qui le dit, qui le pense, qui l'a promis : les arguments de source",
      blocs: [
        {
          b: "p",
          t: "On n'a presque jamais vérifié soi-même ce qu'on tient pour vrai. Sur la plupart des sujets, on s'en remet à des sources. Les schémas de ce premier groupe disent à quelles conditions c'est rationnel.",
        },
        schema(
          "L'opinion d'expert",
          "E est un expert dans le domaine D ; A relève de D ; E affirme A ; donc A est (présomptivement) vrai. Le chapitre « La structure d'un argument » en donne les six questions critiques (expertise, domaine, opinion, fiabilité personnelle, cohérence avec les autres experts, preuves).",
          "« Une hydrologue de l'université affirme que cette digue supportera une crue centennale. » Expertise : elle a publié des études sur les ouvrages du même type. Domaine : la tenue d'une digue de terre relève de l'hydraulique et de la géotechnique ; si l'on avait demandé le coût des réparations, la question aurait changé. Opinion : a-t-elle dit « supportera » ou « devrait supporter si l'entretien est fait » ? Fiabilité : travaille-t-elle pour l'entreprise qui a construit la digue ? Cohérence : d'autres hydrologues, indépendants, contestent-ils ? Preuves : s'appuie-t-elle sur un calcul ou sur un coup d'œil ? Chaque réponse renforce ou affaiblit la conclusion.",
          "Pour juger un expert sans l'être soi-même, Alvin Goldman (« Experts: Which Ones Should You Trust? », 2001) propose cinq sources d'indices : (1) la qualité des arguments que l'expert avance, dans la mesure où tu peux les suivre ; (2) l'accord d'autres experts indépendants ; (3) l'avis de personnes qui jugent la compétence de l'expert (diplômes, comités de pairs) ; (4) ses intérêts et ses biais ; (5) son bilan passé (a-t-il eu raison dans des cas comparables ?). Les juridictions fixent des critères voisins : aux États-Unis, l'arrêt *Daubert* (1993) demande si la méthode est testable, soumise à la critique des pairs, de taux d'erreur connu et généralement admise.",
          "Pour t'en servir : cite l'expert **avec son domaine**, dis ce qui garantit son expertise, indique que d'autres le confirment, et cite ses raisons plutôt que son titre. L'argument d'expert est plus fort quand il y a un **consensus** : un expert isolé est un indice, un consensus indépendant en est un bien meilleur. Il échoue quand on invoque un titre hors de son domaine, un expert payé par une partie, ou un expert contre le consensus de sa discipline (voir « appel à l'autorité » dans le " + SOPH + ").",
        ),
        schema(
          "La position pour savoir (et le témoignage)",
          "La source S est en position de savoir si A est vrai (elle a vu, entendu, eu accès aux documents) ; S affirme A ; donc A est vrai. Contrairement à l'expert, S ne sait pas par formation mais par sa **situation**.",
          "« Le gardien de nuit affirme que la porte de l'entrepôt était fermée à 22 h. » QC1 : était-il en position de le savoir ? Il était à son poste, à vingt mètres, mais la cour n'était pas éclairée. QC2 : est-il honnête et fiable ? Il n'a aucun intérêt dans l'affaire. QC3 : a-t-il bien affirmé cela, et en ces termes ? Il a dit « fermée », pas « verrouillée » : la nuance compte si la serrure est en cause. Pour un **témoin**, Walton ajoute : son récit est-il cohérent en lui-même ? Est-il cohérent avec les faits établis ? Avec les autres témoignages ? Y a-t-il un signe de partialité ?",
          "La **critique des transmetteurs** de la tradition islamique (ʿilm al-rijāl) pose à chaque rapporteur des questions de même nature (accès, intégrité, exactitude) : voir l'exemple « la critique des chaînes de transmission en islam » au chapitre « Évaluer un argument ». À mesure que la chaîne s'allonge, les questions se multiplient : le témoignage de seconde main exige qu'on interroge chaque maillon.",
          "Pour t'en servir : précise d'où la source tient son information, ce qu'elle a vu elle-même et ce qu'elle a appris d'un autre, et ce qui recoupe. Plusieurs témoins indépendants valent mieux qu'un seul répété. Il échoue quand la source n'était pas là, quand son récit est un on-dit, ou quand on présente une rumeur comme un témoignage direct (voir « appel à l'autorité » et « cueillette de cerises » dans le " + SOPH + ").",
        ),
        schema(
          "L'opinion commune",
          "A est généralement admis ; donc il y a une raison (présomptive) de croire A. C'est l'argument « tout le monde le sait », « on dit que ». Ses QC : sur quoi établit-on que c'est généralement admis (enquête, sondage, usage attesté) ? Même si c'est admis, a-t-on de bonnes raisons de douter que ce soit vrai ?",
          "« Les Français pensent majoritairement que la sécurité routière est un sujet prioritaire. » On demande le sondage (échantillon, date, question posée) ; et l'on observe que la priorité d'un sujet dans l'opinion est précisément ce qu'établit un sondage, alors qu'une question de fait (« tel médicament est efficace ») ne se règle pas par un vote.",
          "L'opinion commune est un bon argument quand la question **porte sur l'opinion elle-même** (ce qu'une communauté accepte, ce que signifie un mot dans l'usage, ce qui est coutumier) et un argument faible quand elle porte sur la vérité d'un fait. Elle fait partie de ce qu'Aristote appelle les *endoxa*, les opinions reçues qui servent de points de départ à la dialectique.",
          "Pour t'en servir : dis qui partage l'opinion et pourquoi son accord compte pour la question posée. Elle échoue quand le nombre tient lieu de preuve : c'est l'**appel au peuple** (voir le " + SOPH + ").",
        ),
        schema(
          "La pratique commune",
          "Une large majorité agit comme si A était acceptable ; donc A est acceptable (ou : fais comme eux). Variante de l'opinion commune, elle porte sur ce que les gens **font**. QC : y a-t-il vraiment une pratique répandue, et chez qui ? Même si elle l'est, des raisons spécifiques plaident-elles pour agir autrement ? La majorité a-t-elle de bonnes raisons de faire ce qu'elle fait, ou est-ce un simple mimétisme ?",
          "« Dans cette rue, tous les commerçants affichent leurs prix en vitrine ; fais-le aussi. » Légitime si l'enjeu est la **coordination** (les clients s'attendent à trouver le prix à cet endroit). Illégitime pour « tout le monde fraude un peu le fisc, donc c'est tolérable » : la pratique répandue ne dit rien de la justesse de l'acte.",
          "Elle est solide dans les questions de convention, de coordination, de règles de politesse, de normes techniques. Elle est vide pour les questions de justice ou de vérité.",
          "Elle échoue en excusant un acte par sa fréquence : c'est la **double faute** (« tout le monde le fait ») du " + SOPH + ".",
        ),
        schema(
          "L'engagement",
          "A a déclaré, explicitement ou par ses actes, qu'il accepte la proposition P ; donc, dans le débat, A est engagé à P (il doit l'assumer, ou expliquer pourquoi il s'en dédit). QC : est-il vraiment engagé à P, d'après ce qu'il a dit ou fait ? La proposition P' qu'on lui oppose est-elle la même que P, ou seulement voisine ? A a-t-il, ailleurs, rétracté ou nuancé cet engagement ?",
          "Une élue a voté en 2019 pour « le plafonnement des loyers dans les zones tendues ». En 2024 elle s'oppose à un projet de plafonnement dans sa commune. L'adversaire argue de l'engagement. Mais la proposition votée portait sur les zones tendues ; la commune en fait-elle partie ? C'est la QC2 (identité des propositions) qui décide.",
          "C'est la base de la méthode dialectique qui consiste à tirer des conséquences de ce que l'adversaire a lui-même concédé (*ex concessis*), qu'on appelle l'argument *ad hominem* au sens de Locke, et ilzām dans la tradition arabe de la controverse (voir le chapitre « Débattre : l'art de la controverse »). Elle ne prouve pas que P est vrai : elle montre que l'adversaire est en tension avec lui-même, ce qui l'oblige à choisir.",
          "Elle échoue quand on prête à l'autre un engagement qu'il n'a pas pris (c'est l'**homme de paille**) ou qu'on durcit sa formule d'origine.",
        ),
      ],
    },
    {
      id: "ressemblance",
      titre: "Ressemblance, cas et étiquettes : analogie, exemple, précédent, classification, définition",
      blocs: [
        {
          b: "p",
          t: "Ces schémas transportent une propriété d'un cas à un autre, d'un cas à une règle, ou d'une règle à un cas. Ils sont au cœur du droit, de la médecine, de l'éthique, et de toute discussion où l'on dit « c'est comme ».",
        },
        {
          b: "rem",
          titre: "le fondement dialectique de la ressemblance",
          t: "Aristote en donne la raison (*Topiques*, I, 18) : les ressemblances servent aux inductions et au raisonnement « sur supposition », parce qu'il est admis que ce qui vaut d'un cas vaut d'un cas semblable. On compare des cas particuliers pour accéder à l'universel, et l'on argue sur celui des deux cas pour lequel on est le mieux armé. L'analogie, l'exemple et le précédent reposent ainsi sur un même endoxe : traiter de la même façon les cas semblables.",
        },
        {
          b: "cartes",
          items: [
            { titre: "paradeigma", t: "L'**exemple** : une induction rhétorique, où l'on va d'un cas à un cas semblable ou à une règle (*Topiques*, VIII)." },
            { titre: "epagôgè", t: "L'**induction** : le passage de plusieurs cas à l'universel (*Topiques*, I, 12). Le verbe est *epagein*." },
            { titre: "apodeixis", t: "La **démonstration** : un raisonnement dont les prémisses sont vraies et premières (*Topiques*, I, 1) ; le verbe *deiknunai* signifie « montrer ». Elle s'oppose à l'argument dialectique, qui part d'opinions admises." },
            { titre: "hupographè, kath' hekaston", t: "*Hupographè* : l'**esquisse**, un tracé à grands traits qu'on précise ensuite. *Kath' hekaston* : « chacun à son tour », la manière de procéder cas par cas." },
          ],
        },
        schema(
          "L'analogie",
          "Le cas C1 ressemble au cas C2 sur des points pertinents ; A est vrai de C1 ; donc A est vrai de C2. Le chapitre « La structure d'un argument » en donne les quatre questions critiques. Perelman l'écrit sous forme de proportion : le **thème** (ce qu'on veut éclairer) est à son **phore** (ce qui l'éclaire) ce que… : « A est à B ce que C est à D ».",
          "« Interdire les écrans aux moins de trois ans, c'est comme interdire le tabac aux mineurs : la protection de l'enfant prime sur la liberté des parents. » Ressemblances alléguées : un produit qui nuit à un organisme en développement, une décision prise par d'autres que l'enfant. Différences à examiner : le tabac provoque des dégâts établis et mesurables ; pour les écrans, les effets dépendent du contenu et de la durée, et les données sont plus faibles. La QC2 (différence pertinente) est donc décisive ici, et l'argument ne passe qu'à moitié.",
          "Distingue l'analogie **littérale** (deux cas du même genre, comparés pour leur règle commune : la plus solide) de l'analogie **figurée** (la métaphore, qui éclaire et ne prouve pas). La seconde est un outil d'explication et de découverte ; la première seule peut porter une conclusion. Le test le plus utile est celui du **cas intermédiaire** : trouve un cas C3, plus proche de C1 que C2 ne l'est, où A est faux. Si tu en trouves un, l'analogie est brisée.",
          "Le juriste musulman connaît un cas fameux d'analogie : le *qiyās* du fiqh (à ne pas confondre avec le *qiyās* du logicien, qui est le syllogisme), qui étend le statut (ḥukm) d'un cas de référence (aṣl) à un cas nouveau (farʿ) à cause d'un motif commun (ʿilla). Ses objections classiques sont des questions critiques : le motif est-il réel et pertinent ? La différence (farq) entre les deux cas l'emporte-t-elle ? Le motif est-il présent sans le statut dans un autre cas (naqḍ) ? Pour t'en servir : énonce explicitement le **point commun pertinent** (la *ʿilla*) qui justifie le transfert, au lieu de t'en remettre à une ressemblance d'ensemble. L'analogie échoue en **fausse analogie** (voir le " + SOPH + ").",
        ),
        schema(
          "L'exemple",
          "Dans ce cas particulier, l'individu a possède F et possède G ; donc, en général, ce qui est F est G. Un cas sert d'amorce à une généralisation.",
          "« Le quartier de la Gare a fermé ses pistes cyclables et les commerces y ont perdu un tiers de leur clientèle ; ne touchons pas aux pistes cyclables dans notre quartier. » Vérifie : QC1, le fait est-il exact (un tiers, mesuré par qui, sur quelle période) ? QC2, ce cas soutient-il vraiment la généralisation « fermer les pistes ruine les commerces » ? QC3, est-il typique (le quartier de la Gare dépend peut-être des clients venus en voiture depuis les communes voisines) ? QC4, la généralisation visée est-elle forte (« toujours ») ou faible (« souvent ») ? QC5, des circonstances particulières (un chantier simultané, par exemple) ruinent-elles la généralisation ?",
          "Un exemple **illustre** une règle déjà acceptée, ou **fonde** une règle nouvelle ; Perelman distingue l'exemple (qui établit) de l'illustration (qui rend présente une règle déjà admise) et du modèle (qui invite à imiter). Dans le premier cas, l'exemple doit être représentatif ; dans le second, il suffit qu'il soit parlant.",
          "Pour t'en servir : donne **plusieurs** exemples variés, ajoute un contre-exemple que tu traites, signale la taille de ton échantillon. Il échoue en **généralisation hâtive**, en **cueillette de cerises** et en **preuve par l'anecdote** (voir le " + SOPH + ").",
        ),
        schema(
          "Le précédent",
          "Dans un cas antérieur C1, la règle R a été appliquée (ou : la décision D a été prise) ; le cas présent C2 est semblable à C1 ; donc R (ou D) s'applique à C2. C'est le raisonnement par cas du juriste (*stare decisis* : on s'en tient à ce qui a été décidé).",
          "Un conseil de discipline a, l'an dernier, écarté un étudiant qui avait copié un devoir. Un second étudiant copie à son tour. Le précédent s'applique-t-il ? QC1 : la décision a-t-elle établi une règle générale (le motif décisif, la *ratio decidendi*) ou seulement réglé un cas (une remarque en passant, l'*obiter dictum*) ? QC2 : les deux cas sont-ils semblables **sur les points qui ont motivé** la décision ? QC3 : y a-t-il une différence pertinente (la première copie était préméditée, la seconde un moment de panique) qui permette de les **distinguer** ? QC4 : la règle tient-elle encore (abrogée, renversée, contredite par une décision plus récente) ? QC5 : un autre précédent va-t-il dans l'autre sens ?",
          "Le raisonnement par cas a été formalisé en intelligence artificielle (HYPO d'Ashley, 1990 ; puis les travaux de Prakken et Sartor), qui représentent exactement ces coups : citer un cas, le distinguer, citer un contre-exemple.",
          "Pour t'en servir : dis quelle est la règle du précédent, et pourquoi tes faits sont de même nature. Contre un précédent adverse, **distingue** (montre la différence qui compte) plutôt que de nier. Il échoue quand on cite un précédent qui ne règle que le cas, ou une jurisprudence abandonnée, et quand on refuse **toute** distinction, ce qui revient à plaider la fausse analogie ou à s'enfermer dans le « plaidoyer spécial » (voir le " + SOPH + ").",
        ),
        schema(
          "La classification verbale",
          "L'individu a possède la propriété F ; tout ce qui possède F peut être rangé dans la classe G ; donc a est un G. L'argument transfère à un cas une étiquette, avec les conséquences attachées à l'étiquette.",
          "« Cette plateforme fixe les prix, impose ses règles aux chauffeurs et supervise leur travail : c'est donc un employeur, et le droit du travail s'applique. » QC1 : a possède-t-il vraiment F ? (les chauffeurs choisissent-ils leurs horaires ?) ; la qualification est-elle à l'abri du doute ou y a-t-il une zone grise ? QC2 : la règle de classement (« qui fixe les prix et supervise est employeur ») est-elle une définition établie, ou une définition de circonstance, taillée pour la conclusion ?",
          "Les deux questions sont celles du juriste qui qualifie : les faits entrent-ils dans la catégorie, et la catégorie est-elle bien définie ? Une qualification appelle un **faisceau d'indices** plutôt qu'un critère unique. Prévois l'objection de la zone grise en montrant que ton cas est au cœur de la catégorie, pas à sa frontière.",
          "Pour t'en servir : énonce la règle de classement avant d'y ranger les faits, et mets-toi d'accord sur elle avec l'interlocuteur. Elle échoue par la **définition orientée**, l'**équivoque** et le « **vrai Écossais** » (voir le " + SOPH + ").",
        ),
        schema(
          "La définition",
          "Le terme G se définit par les conditions D1…Dn ; a satisfait D1…Dn ; donc a est G. C'est la classification appuyée sur une définition explicite. Perelman range la définition parmi les arguments quasi logiques : elle prétend établir une identité, comme en mathématiques.",
          "« Un mensonge est une affirmation que l'on sait fausse, faite pour tromper. Or Karim savait que le chiffre était faux et l'a donné pour tromper l'auditoire. C'est donc un mensonge. » QC1 : la définition est-elle reconnue (usage, dictionnaire, texte de loi) ou imposée pour l'occasion ? QC2 : tous les critères sont-ils bien remplis ? QC3 : la définition est-elle trop large ou trop étroite (une erreur de bonne foi serait-elle aussi un « mensonge » ? un silence trompeur échapperait-il ?) ? QC4 : une autre définition, aussi légitime, donnerait-elle un autre verdict ?",
          "Distingue la définition **lexicale** (ce que le mot signifie dans l'usage), **stipulative** (qu'on fixe pour la discussion : légitime à condition de l'annoncer) et **persuasive** (celle qui, en décrivant, valorise ou déprécie : Stevenson, 1938, puis *Ethics and Language*, 1944). Dans une discussion, mets-toi d'accord sur les définitions **avant** de les appliquer à un cas contesté.",
          "Pour t'en servir : propose une définition que l'adversaire accepterait dans un cas sans enjeu. Elle échoue par la **définition persuasive** et le « vrai Écossais » : on change la définition pour sauver ou pour perdre le cas (voir le " + SOPH + ").",
        ),
      ],
    },
    {
      id: "causes",
      titre: "Signes et causes : lire un indice, remonter une cause, prédire un effet",
      blocs: [
        {
          b: "p",
          t: "La cause est le moteur de toute explication et de toute décision. Mais l'esprit humain voit des causes partout. Les trois schémas qui suivent donnent des garde-fous.",
        },
        schema(
          "Le signe",
          "A est observé dans cette situation ; B accompagne en général A dans ce genre de situation ; donc B est vrai ici. On lit un indice. Ses deux questions critiques (Walton) : quelle est la force de la corrélation entre le signe et ce qu'il signale ? Un autre événement expliquerait-il le signe plus sûrement ?",
          "« Le tableau de bord indique que la température du moteur est dans le rouge ; le liquide de refroidissement est donc insuffisant. » Force du lien : une surchauffe peut venir du liquide, mais aussi du thermostat, de la pompe ou du ventilateur. Explication concurrente : le capteur lui-même est peut-être défaillant. La conclusion reste présomptive jusqu'à vérification.",
          "Aristote distingue le **signe nécessaire** (*tekmērion*), d'où la conclusion suit (« elle a du lait, donc elle a enfanté », *Premiers Analytiques* II, 27), et le **signe non nécessaire** (*sēmeion*), simple indice (« elle est pâle, donc elle est enceinte »). La plupart des signes sont du second type. La force du signe se mesure par ses faux positifs (le signe sans l'événement) et ses faux négatifs (l'événement sans le signe) ; c'est ce que la médecine appelle spécificité et sensibilité.",
          "Pour t'en servir : donne le taux de fiabilité du signe et écarte les causes concurrentes. Il échoue en **post hoc** quand on prend une simple succession pour un signe causal, et par le **taux de base négligé** quand on oublie la rareté de ce que le signe annonce (voir le " + SOPH + ").",
        ),
        schema(
          "De la cause à l'effet",
          "En général, si A se produit, B se produit (ou : peut se produire) ; ici A se produit ; donc B se produira. QC : la généralisation causale est-elle solide ? Les indices cités la soutiennent-ils assez ? D'autres facteurs vont-ils contrecarrer l'effet dans ce cas ?",
          "« La pluie est tombée toute la nuit sur un sol déjà saturé ; la rivière va donc déborder. » Généralisation : sol saturé + forte pluie, les crues en sont des suites courantes. Indices : les relevés de la station amont. Facteurs contraires : un barrage peut-il retenir l'eau ? Si l'on apprend qu'un déversoir a été ouvert en amont, la conclusion est coupée sans que la généralisation soit fausse.",
          "Distingue les causes **nécessaires** (sans elles, pas d'effet), **suffisantes** (avec elles, l'effet suit) et **contributives**. Les causes sociales et naturelles sont presque toujours contributives : « A cause B » signifie « A rend B plus probable, toutes choses égales par ailleurs ». Les **méthodes de Mill** (*Système de logique*, 1843 : accord, différence, variations concomitantes, résidus) servent à tester une hypothèse causale.",
          "Pour t'en servir : indique l'ampleur de l'effet attendu et les conditions où il ne se produirait pas. Il échoue en **cause unique**, ou en prédisant un effet en omettant les contrepoids (voir le " + SOPH + ").",
        ),
        schema(
          "De la corrélation à la cause",
          "Il y a une corrélation positive entre A et B ; donc A cause B. Le chapitre « La structure d'un argument » en donne la forme ; voici sept questions pour l'évaluer : la corrélation est-elle réelle ? A-t-elle été observée assez souvent ? La cause va-t-elle de A à B, ou de B à A ? Une troisième variable, **cause commune**, produit-elle les deux ? Y a-t-il des intermédiaires ? Les exceptions s'expliquent-elles ? N'est-ce pas un simple hasard ?",
          "« Les villes qui comptent plus de cigognes ont plus de naissances. » La corrélation existe sur certaines données. Mais une troisième variable, la **taille de la ville** (plus de toits, plus de nids, plus d'habitants), explique les deux (cause commune). De plus, la conclusion qu'on voudrait tirer (les cigognes apportent les bébés) n'a aucun mécanisme plausible. Conclusion : la corrélation n'établit rien.",
          "Le médecin et statisticien Austin Bradford Hill (1965) a proposé neuf points de repère pour passer de l'association à la causalité (force, constance, spécificité, temporalité, gradient, plausibilité, cohérence, expérimentation, analogie) ; leur usage est détaillé dans le chapitre « Évaluer un argument ». Aucun critère ne suffit à lui seul ; ensemble, ils pèsent.",
          "Pour t'en servir : pars de la corrélation, puis ajoute le mécanisme, la chronologie, la comparaison avec un groupe témoin et l'exclusion des causes communes. L'expérience contrôlée est la meilleure façon de répondre à la QC « cause commune ». Il échoue par le *cum hoc ergo propter hoc* (la corrélation prise pour cause) et par le *post hoc* (voir le " + SOPH + ").",
        ),
        {
          b: "ex",
          titre: "le diagnostic médical : raisonner de l'effet à la cause",
          t: [
            "Poser un diagnostic à partir de symptômes, c'est raisonner de l'**effet à la cause** : « si la maladie M, alors le symptôme S ; or S ; donc M ». Pris tel quel, c'est une affirmation du conséquent, qui n'est pas valide : S peut avoir d'autres causes. Une éruption cutanée peut être une allergie, le contrecoup d'un traumatisme nerveux, ou une cause inconnue.",
            "Le raisonnement se corrige en **comparant les diagnostics concurrents** (c'est le diagnostic différentiel) : on cherche ce qui départage les causes possibles. La question critique est : y a-t-il une autre cause qui explique aussi le symptôme ? (Voir « Évaluer un argument », la meilleure explication.)",
          ],
        },
      ],
    },
    {
      id: "agir",
      titre: "Décider d'agir : conséquences, buts, valeurs, gaspillage, pente glissante",
      blocs: [
        {
          b: "p",
          t: "Quand la question n'est pas « qu'est-ce qui est vrai ? » mais « que faire ? », l'argumentation passe de l'assertion à la **délibération**. Elle change de règles : on ne cherche plus la certitude, on cherche la meilleure décision, compte tenu de ce qu'on veut et de ce qui arrivera.",
        },
        schema(
          "Les conséquences",
          "Si l'on accomplit A, de bonnes (ou de mauvaises) conséquences s'ensuivront vraisemblablement ; donc il faut (ou il ne faut pas) accomplir A. QC : avec quelle probabilité les conséquences citées se produiront-elles ? Sur quelles preuves ? Y a-t-il des conséquences de sens contraire dont il faut tenir compte ? (Pour la variante négative, on ajoute : les conséquences négatives pèsent-elles plus que les positives ?)",
          "« Instaurer un péage urbain réduira la pollution de l'air, financera les transports publics et fluidifiera la circulation. » Probabilité : l'expérience de plusieurs grandes villes donne des données ; dans la nôtre, la part du trafic de transit est-elle comparable ? Preuves : des mesures avant et après dans d'autres villes. Conséquences contraires : déplacement du trafic vers les quartiers voisins, pénalisation des ménages modestes qui vivent loin des transports. Conclusion : on ne peut décider sans peser les deux lots de conséquences.",
          "Pour peser, pose trois questions pour chaque conséquence : **combien** (ampleur), **si** (probabilité), **pour qui** (répartition). Un bon argument par les conséquences nomme **toutes** les conséquences importantes, y compris les défavorables, et traite honnêtement l'objection.",
          "Il échoue quand on ne cite que les conséquences qui servent la thèse, ou quand on **juge de la vérité d'une thèse** par ses conséquences : c'est l'appel aux conséquences, qui confond le souhaitable et le vrai (voir le " + SOPH + ").",
        ),
        schema(
          "Le raisonnement pratique (du but au moyen)",
          "J'ai pour but G ; accomplir A est nécessaire (ou suffisant) pour atteindre G ; donc je dois accomplir A. Les questions critiques de Walton : quels autres buts, qui s'opposeraient à G, ai-je ? Quelles autres actions mèneraient aussi à G ? Parmi elles, laquelle est la meilleure ? A est-il réalisable pour moi ? Quelles conséquences secondaires de A faut-il compter ?",
          "« Nous voulons réduire de moitié les retards du service technique ; pour cela il faut recruter deux techniciens ; donc recrutons-les. » Autres buts : maîtriser la masse salariale. Autres moyens : réorganiser les tournées, acheter un outil de suivi. Le meilleur ? Il faut comparer le coût et le gain de chacun. Réalisable ? Le marché du travail permet-il de recruter ? Conséquences : la charge de formation des nouveaux arrivants pèsera sur les équipes pendant six mois.",
          "Atkinson, Bench-Capon et McBurney (2006) en ont donné une forme plus riche, qui relie l'action aux **valeurs** : « Dans la situation R, nous devrions accomplir l'action A, qui mène à la situation S, qui réalise le but G, qui promeut la valeur V. » Ils y attachent seize questions critiques, qui portent tour à tour sur les faits, l'action, le but et la valeur ; c'est le schéma qui sert de base aux cadres à valeurs étudiés au chapitre « Au-delà de Dung : soutien, valeurs, poids ». La distinction entre condition **nécessaire** et **suffisante** compte : si A est seulement nécessaire à G, il ne suffit pas de le faire.",
          "Pour t'en servir : dis ton but, montre que le moyen y mène, **compare** aux autres moyens, et nomme les coûts. Il échoue quand on présente un seul moyen comme le seul possible, ce qui est un **faux dilemme** (voir le " + SOPH + ").",
        ),
        schema(
          "Les valeurs",
          "La valeur V est positive (ou négative) pour A (ou pour l'auditoire) ; l'action ou le but X promeut (ou menace) V ; donc A a une raison de choisir (ou d'éviter) X. QC : A tient-il vraiment à V ? V est-elle bien définie ? Dans ce cas, V l'emporte-t-elle sur les valeurs rivales ? X promeut-il réellement V ?",
          "« Ce projet protège la santé des riverains ; or la santé prime l'intérêt économique. » QC1 : les riverains y tiennent-ils (oui, sans doute) ? QC2 : de quelle santé parle-t-on (absence de nuisances, ou espérance de vie) ? QC3 : la valeur est-elle prioritaire ici, ou le projet crée-t-il aussi des emplois dont la perte nuirait à la santé ? QC4 : le projet protège-t-il réellement la santé, ou seulement en apparence ?",
          "Perelman distingue les valeurs **abstraites** (la justice, la liberté) et **concrètes** (la patrie, l'Église, le quartier) et surtout les **hiérarchies** de valeurs, plus décisives que les valeurs elles-mêmes : deux auditoires peuvent partager les mêmes valeurs et les classer différemment, c'est l'idée que reprend Bench-Capon dans les cadres d'argumentation à valeurs. Une bonne argumentation par les valeurs ne s'adresse donc qu'à un auditoire qui partage la valeur ; avec un autre, il faut d'abord discuter de la hiérarchie.",
          "Pour t'en servir : montre que l'auditoire adhère à la valeur et que l'action la sert, **et** réponds à la valeur rivale la plus forte. Il échoue quand on prétend une valeur universelle sans la justifier, ou quand l'argument de valeur sert de masque à un intérêt (voir « appel aux émotions » dans le " + SOPH + ").",
        ),
        schema(
          "Le gaspillage (coût irrécupérable)",
          "Si l'on s'arrête maintenant, tout l'effort passé aura été perdu ; perdre cet effort serait mauvais ; donc il faut continuer. QC : cet effort serait-il vraiment perdu ? Perdre cet effort est-il pire que les coûts à venir de la poursuite ? Existe-t-il d'autres issues qui limitent la perte ?",
          "« Nous avons déjà dépensé quatre millions pour ce logiciel ; arrêter maintenant, ce serait jeter cet argent. » Raisonnement correct : seuls comptent les **coûts et gains à venir** : si finir coûte encore trois millions et rapporte un million, il faut arrêter, quoi qu'on ait déjà dépensé. En économie de la décision, ce raisonnement est connu comme l'erreur des coûts irrécupérables (Arkes et Blumer, 1985, ont montré combien les gens s'y laissent prendre).",
          "Le schéma devient légitime quand l'effort passé a une **valeur résiduelle** pour la suite : la moitié construite d'un pont ne se vend pas, mais on peut s'en servir ; des connaissances acquises, une réputation, un engagement envers des tiers qui seraient lésés. Distingue ce qui est **perdu** (irrécupérable, à ignorer) de ce qui est **conservé** (à compter).",
          "Pour t'en servir : montre ce qui serait réellement perdu et que la poursuite a une espérance de gain supérieure à son coût. Il échoue quand le « on a déjà tant investi » est la seule raison de continuer ; c'est l'erreur des coûts irrécupérables (voir le " + SOPH + "), qu'on rattache aux erreurs de décision plus qu'aux fautes de pure logique.",
        ),
        schema(
          "La pente glissante",
          "Faire A0 est envisagé ; A0 conduira à A1, qui conduira à A2, et ainsi de suite jusqu'à An ; An est une catastrophe ; donc il ne faut pas faire A0. Walton distingue la pente **causale** (chaque pas cause le suivant), la pente par **précédent** (admettre A0 oblige à admettre A1 au nom de la cohérence), la pente par **vague** (aucune limite précise ne sépare A0 de An : c'est le paradoxe du tas, ou sorite) et la pente complète, qui mêle ces mécanismes.",
          "« Si l'on autorise le téléphone en classe pour l'exercice du jour, bientôt les élèves l'utiliseront pour tout ; alors plus personne n'écoutera ; l'enseignement sera impossible. » Évaluation : chaque pas est-il établi ? Y a-t-il un arrêt possible (une règle claire : seulement quand le professeur le demande) ? Le point d'arrivée est-il bien ce que l'on craint ? Si on estime à 0,8 la probabilité de chacun des trois pas, la probabilité du résultat final est 0,8 × 0,8 × 0,8, soit environ 0,51 : des maillons assez probables s'accumulent en une conclusion bien moins probable (la règle est expliquée dans « Évaluer un argument », intertitre « Les chaînes : le produit des probabilités »).",
          "Eugene Volokh (2003) a recensé les mécanismes qui rendent la pente réelle : le **coût** de l'étape suivante baisse (on a déjà l'infrastructure), l'**attitude** change (ce qui choquait devient banal), les **coalitions** se forment (les intérêts qui profitent du premier pas militent pour le deuxième). Une pente glissante bien argumentée nomme le mécanisme. Les questions critiques : quels sont les maillons, et chacun est-il solide ? Peut-on s'arrêter en route (une règle, une institution, un seuil) ? L'issue est-elle vraiment mauvaise ?",
          "Pour t'en servir : décris le mécanisme du glissement, donne la probabilité de chaque pas, et dis où l'on ne pourrait plus s'arrêter. Il échoue en **pente glissante abusive** : on annonce la catastrophe sans soutenir aucun maillon (voir le " + SOPH + ").",
        ),
      ],
    },
    {
      id: "regles",
      titre: "Règles, exceptions, personnes et ignorance",
      blocs: [
        schema(
          "La règle établie",
          "Selon la règle établie R, dans les cas du type T on doit faire A ; ici nous sommes dans un cas de type T ; donc il faut faire A. QC : la règle exige-t-elle A dans ce cas, ou s'applique-t-elle seulement à d'autres circonstances ? Une autre règle établie entre-t-elle en conflit avec elle ? La règle est-elle bonne (légitime, raisonnable) ?",
          "« Le règlement impose de rendre les devoirs sous une semaine ; ce devoir a trois semaines de retard ; il ne peut plus être accepté. » QC1 : le règlement prévoit-il des exceptions (maladie, certificat) ? QC2 : une autre règle, plus haute (droit à un second examen), a-t-elle une portée supérieure ? QC3 : une règle qui ne tient jamais compte des cas particuliers est-elle raisonnable ?",
          "Les règles **ne s'appliquent pas toutes seules** : il faut dire en quoi le cas est de type T. C'est le travail de qualification (voir la classification verbale). Les règles juridiques, techniques ou morales sont presque toutes défaisables : elles s'accompagnent d'exceptions explicites ou tacites.",
          "Pour t'en servir : cite la règle exactement, montre qu'elle couvre ton cas et qu'aucune exception n'est applicable. Elle échoue par l'**accident** (appliquer la règle là où une exception évidente la suspend : *dicto simpliciter*) et par l'argument d'autorité (la règle est la règle) quand on ne la justifie pas (voir le " + SOPH + ").",
        ),
        schema(
          "Le cas exceptionnel",
          "La règle R vaut en général ; mais ce cas C présente une circonstance particulière S ; donc R ne doit pas s'appliquer à C. QC : le cas est-il vraiment exceptionnel (la circonstance S est-elle pertinente et sérieuse) ? Une règle plus générale couvre-t-elle déjà le cas (ce n'est alors pas une exception, c'est une règle) ? Admettre l'exception ici ouvre-t-il la voie à d'autres (précédent, pente) ?",
          "« Les animaux sont interdits dans l'immeuble ; mais M. Aubry est malvoyant, et son chien est un chien guide : l'interdiction ne peut pas s'appliquer. » La circonstance S (handicap, fonction du chien) est précisément ce que la règle ne visait pas ; on peut même la rattacher à une règle plus générale (l'accessibilité des personnes handicapées). La QC3 est facilement satisfaite : l'exception est circonscrite.",
          "L'exception est le pendant de la règle : sans exceptions bien délimitées, les règles seraient d'une rigidité absurde ; sans règles, l'exception devient arbitraire. Une bonne exception est **motivée** (on dit pourquoi) et **bornée** (on dit où elle s'arrête). C'est exactement la fonction de la réfutation de Toulmin et de la coupure.",
          "Pour t'en servir : montre que la raison d'être de la règle n'est pas en jeu dans ton cas. Elle échoue en **plaidoyer spécial** (« la règle vaut pour tous, sauf pour moi, parce que… ») quand l'exception n'est pas justifiée par un trait pertinent (voir le " + SOPH + ").",
        ),
        schema(
          "L'ad hominem sous sa forme légitime",
          "Attaquer la personne n'est pas toujours un sophisme : quand sa **crédibilité** est la question, c'est un coup légitime. Walton distingue plusieurs variantes. **Direct** : A a mauvais caractère (malhonnête, parjure) ; donc ce qu'il affirme mérite moins de crédit. **Circonstanciel** : A défend une thèse qui est en tension avec sa situation (ses actes, ses engagements, ses intérêts) ; donc sa thèse ou sa sincérité est suspecte. **Tu quoque** : A te reproche X, mais A fait X ; donc A est en porte-à-faux avec sa propre critique. **Biais** : A a un intérêt dans l'affaire ; donc son témoignage est à prendre avec réserve.",
          "Un témoin affirme que l'accusé était sur les lieux. L'avocat produit un casier judiciaire du témoin pour faux témoignage et montre qu'il a perçu une prime de la partie adverse. C'est un ad hominem **légitime** : le procès porte sur la crédibilité du témoin. Les QC : l'allégation est-elle établie (le casier est-il authentique, la prime est-elle prouvée) ? Est-elle **pertinente** pour ce qui est affirmé (un faux témoignage passé touche à la véracité du témoin ; un défaut sans rapport ne la touche pas) ? La conclusion est-elle **proportionnée** (on peut conclure « moins crédible », pas « faux ») ?",
          "Pour le tu quoque et le circonstanciel, les QC sont : l'incohérence est-elle réelle (ses actes contredisent-ils vraiment ses paroles) ? Est-elle pertinente (elle montre l'insincérité, ou rend sa position intenable, mais ne prouve pas que sa thèse est fausse) ? Pose-la comme un **dilemme** : il doit changer de thèse ou de conduite. Locke appelait *ad hominem* l'argument qui presse l'adversaire de conséquences tirées de ses propres principes (*Essai sur l'entendement humain*, IV, XVII, 21) : l'emploi est honnête.",
          "Pour t'en servir : n'attaque la personne que si la discussion porte sur son témoignage, son autorité ou sa cohérence, et dis-le. Mets toujours en regard la thèse elle-même : une fois la crédibilité entamée, c'est à la thèse qu'il faut revenir. Il échoue en **attaque personnelle** quand on conclut que la thèse est fausse, en **empoisonnant le puits**, en **procès d'intention** ou en tu quoque pris pour réfutation (voir le " + SOPH + ").",
        ),
        schema(
          "L'ignorance (quand l'absence de preuve compte)",
          "Si A était vrai, on le saurait (on aurait trouvé des traces) ; or on ne le sait pas (on a cherché sans rien trouver) ; donc A est (probablement) faux. Ses QC : la recherche a-t-elle été assez poussée pour que l'absence de résultat compte ? Si A était vrai, aurait-on **vraiment** pu le constater ? À qui revient la charge de la preuve dans ce dialogue ?",
          "« La fiche du patient ne mentionne aucune allergie ; or l'hôpital relève systématiquement les allergies à l'admission ; donc le patient n'a probablement pas d'allergie connue. » La prémisse « si le patient avait une allergie connue, elle serait notée » est plausible parce que le système de relevé est fiable. En revanche, « personne n'a prouvé que le fantôme n'existe pas, donc il existe » est un sophisme : aucune recherche n'aurait de toute façon pu le détecter. Le contraste entre les deux tient à la **sensibilité du test**.",
          "La phrase « l'absence de preuve n'est pas la preuve de l'absence » est vraie sans nuance seulement quand la recherche n'aurait rien pu trouver. En termes bayésiens, si l'événement E (la preuve) est plus probable quand A est vrai que quand A est faux, l'absence de E **abaisse** la probabilité de A. Exemple : un test détecte la maladie dans 90 % des cas où elle est présente, et donne un faux positif dans 10 % des cas où elle est absente ; si la moitié des patients sont malades, un résultat négatif ramène la probabilité de maladie de 50 % à 10 %. L'absence de preuve est ici un indice d'absence. L'argument d'ignorance est aussi la base de règles de procédure : « innocent jusqu'à preuve du contraire » **fixe** la charge de la preuve, sans prétendre que tout accusé est innocent. La tradition théologique musulmane a formulé la même condition : pour Ibn Taymiyya et Ibn al-Qayyim, l'absence de preuve n'établit pas l'absence de la chose, sauf quand la preuve est **nécessairement liée** à la chose (*lāzim*), comme un événement que tous auraient eu des raisons de rapporter et que personne ne rapporte. Ce principe et son usage dans la controverse sont étudiés au chapitre « Méthodes analytiques et pensée islamique : kalām et falsafa relus » du domaine « Philosophie analytique » (espace « Philosophie »).",
          "Pour t'en servir : décris la recherche (ce qu'on a cherché, comment, avec quelle chance de trouver). Il échoue en **appel à l'ignorance** et en **renversement de la charge de la preuve** (voir le " + SOPH + ").",
        ),
      ],
    },
    {
      id: "quasi-logiques",
      titre: "Les arguments quasi logiques de Perelman",
      blocs: [
        {
          b: "p",
          t: "Perelman et Olbrechts-Tyteca (1958) appellent **quasi logiques** les arguments qui tirent leur force de leur ressemblance avec le raisonnement formel (contradiction, identité, transitivité, rapports de grandeur), tout en n'étant pas formels : ils supposent qu'on accepte d'abord une certaine interprétation des termes, et cette interprétation est elle-même matière à discussion. Ils sont, en quelque sorte, des arguments qui **empruntent à la logique son prestige** ; on les évalue donc en demandant si l'on peut vraiment les formaliser sans perte. (Le chapitre « Persuader : rhétorique et nouvelle rhétorique » étudie l'auditoire et les autres techniques de Perelman ; on s'en tient ici à ce qui complète la liste des schémas.)",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contradiction et incompatibilité", t: "« Ce que tu dis maintenant contredit ce que tu as dit hier. » On montre que deux thèses ne peuvent être soutenues ensemble. Une incompatibilité n'est jamais une contradiction logique pure : elle dépend de circonstances (le temps, l'objet, la perspective), et l'adversaire peut la lever en **distinguant** (« hier je parlais de… »). La rétorsion (« ta thèse se réfute elle-même ») en est la forme la plus forte." },
            { titre: "Identité et définition", t: "On assimile deux termes, on pose une définition, on dit « c'est la même chose » ou « les affaires sont les affaires » (tautologie apparente, qui exprime en fait une attitude). Elle suppose que les deux termes sont vraiment interchangeables dans le contexte. Voir les schémas de la classification et de la définition." },
            { titre: "Règle de justice", t: "« Traiter de la même façon les êtres d'une même catégorie. » C'est l'argument de cohérence : on ne peut sanctionner un élève pour un retard et en excuser un autre pour le même. Il suppose que les deux cas sont bien de la même catégorie : toute la difficulté est là." },
            { titre: "Réciprocité", t: "« Ce que tu me demandes, tu dois l'accepter aussi pour toi. » C'est la règle de justice appliquée à deux partenaires symétriques. Elle échoue quand la symétrie n'existe pas (le médecin et le patient, le parent et l'enfant)." },
            { titre: "Transitivité", t: "« Les amis de nos amis sont nos amis. » On passe de a R b et b R c à a R c. Valide pour les relations transitives (« plus grand que », « ancêtre de »), invalide pour les autres (« ami de », « voisin de »). L'argument est donc quasi logique : il demande qu'on **établisse la transitivité** de la relation, et c'est ce que l'adversaire contestera." },
            { titre: "Inclusion de la partie dans le tout", t: "« Qui peut le plus peut le moins » : ce qui est vrai du tout (la classe) l'est des parties. À l'inverse, l'argument de **division** (le dilemme est sa forme extrême) énumère les parties pour faire valoir que, dans chaque cas, la conclusion suit. Il faut que l'énumération soit complète." },
            { titre: "Comparaison", t: "On compare deux quantités ou deux qualités pour établir un ordre : « plus… que », « mieux que », et l'argument *a fortiori* (« si même X, alors a fortiori Y »). Il demande que la mesure employée soit acceptée et qu'elle soit la même pour les deux termes." },
            { titre: "Probabilités", t: "On invoque une fréquence, une probabilité, une espérance de gain. L'argument emprunte au calcul sa précision apparente. Il suppose qu'on s'accorde sur la classe de référence et sur la façon de compter (voir « taux de base négligé » dans le " + SOPH + ")." },
          ],
        },
        {
          b: "rem",
          titre: "l'argument a fortiori",
          t: "L'argument *a fortiori* (« à plus forte raison ») étend une conclusion à un cas où la raison est plus forte. Deux sens : *a minori ad maius* (du moins au plus : si même le cas léger est interdit, le cas grave l'est à plus forte raison) et *a maiore ad minus* (du plus au moins : qui peut le plus peut le moins). Forme : si la condition C suffit pour le cas faible, elle suffit à plus forte raison pour le cas fort. La question critique : l'échelle invoquée est-elle bien celle qui compte pour le statut en cause ? (L'interdiction de fumer dans un hôpital ne s'étend aux cigares que si la raison de l'interdiction, la santé des patients, y est au moins aussi forte.) En manṭiq, c'est le *qiyās al-awlā* : voir le chapitre « Induction, analogie, absurde » de la logique « La logique arabe classique (manṭiq) ».",
        },
        {
          b: "rem",
          titre: "l'argument a contrario",
          t: [
            "L'argument **a contrario** (« par le contraire ») part d'une règle qui attache une conséquence à une condition, et conclut que, la condition manquant, la conséquence manque aussi, ou que la conséquence contraire s'applique. « Le permis est exigé pour conduire un véhicule à moteur ; un vélo n'a pas de moteur ; donc on peut le conduire sans permis. » Le droit en fait grand usage : Perelman le compte parmi les arguments propres au raisonnement juridique, dans la liste qu'il reprend de Giovanni Tarello (*Logique juridique*, 1976).",
            "Sa validité tient à une seule question : la règle donne-t-elle une condition **suffisante**, ou une condition **nécessaire** ? Si elle dit seulement « si $p$, alors $q$ », passer de « non $p$ » à « non $q$ » est la négation de l'antécédent, une forme non valide. Si elle dit « $q$ **seulement si** $p$ » (« seuls les véhicules à moteur exigent un permis »), le passage est valide : c'est un modus tollens sur $q → p$. Toute la discussion porte donc sur la lecture de la règle : est-elle **limitative** (elle énumère les seuls cas visés) ou **indicative** (elle en cite quelques-uns) ?",
            "Questions critiques : la règle est-elle limitative ? Sa raison d'être vaut-elle aussi pour le cas qu'elle ne mentionne pas (alors l'analogie plaide en sens inverse) ? Une autre règle couvre-t-elle ce cas ? L'a contrario et l'analogie tirent ainsi de la même règle des conclusions opposées : c'est le but de la règle qui les départage. En *uṣūl al-fiqh*, l'a contrario s'appelle *mafhūm al-mukhālafa* (le sens tiré de l'opposé) : la plupart des écoles l'admettent sous conditions, les ḥanafites le refusent en général pour les textes révélés ; son pendant, *mafhūm al-muwāfaqa*, recouvre l'a fortiori.",
          ],
        },
        {
          b: "piege",
          titre: "a contrario n'est pas « par l'absurde »",
          t: "Les deux noms se ressemblent, les raisonnements non. Le raisonnement **par l'absurde** suppose une thèse, en tire une contradiction et rejette la thèse (voir « Réfuter et répondre aux objections »). L'argument **a contrario** ne tire aucune contradiction : il passe d'une condition opposée à une conséquence opposée, et il n'est valide que si la règle est limitative.",
        },
        {
          b: "h",
          t: "Où se placent les autres schémas ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Liaisons de succession", t: "Les arguments qui s'appuient sur l'ordre des événements : le lien causal, l'**argument pragmatique** (juger un acte par ses conséquences : notre schéma des conséquences), le **gaspillage**, l'argument de **direction** (« si l'on cède, on devra céder encore » : la pente glissante) et le **dépassement** (aller toujours plus loin dans le même sens)." },
            { titre: "Liaisons de coexistence", t: "Celles qui relient des réalités de niveaux différents, comme la personne et ses actes, ou le groupe et ses membres. On y range l'**argument d'autorité** (l'expert et son jugement) et l'ad hominem : voir les schémas de la source." },
            { titre: "Fondant la structure du réel", t: "L'exemple, l'illustration, le modèle et l'analogie : voir ci-dessus. L'analogie et la métaphore font **voir** une relation plus qu'elles ne la prouvent." },
          ],
        },
        {
          b: "rem",
          titre: "formel ou quasi logique ?",
          t: "On peut formaliser la transitivité par $p → q$ et $q → r$ donc $p → r$ (le syllogisme hypothétique, valide), mais l'argument de Perelman porte sur une relation du langage ordinaire, et l'étape qui fait difficulté est de dire si cette relation est vraiment transitive. Le travail logique est dans l'interprétation, pas dans le calcul. C'est pourquoi on les dit **quasi** logiques.",
        },
      ],
    },
    {
      id: "methode",
      titre: "Mettre les schémas au travail : analyser, construire, combiner",
      blocs: [
        {
          b: "p",
          t: "Connaître les fiches ne suffit pas : il faut savoir s'en servir devant un texte réel, où plusieurs schémas s'entremêlent. Voici la méthode, deux analyses complètes, et les règles de construction.",
        },
        {
          b: "h",
          t: "Analyse complète d'un texte",
        },
        {
          b: "ex",
          titre: "le texte",
          t: "« Il faut généraliser les zones à trente kilomètres par heure en ville. Le professeur Ferrand, spécialiste de la sécurité routière, affirme qu'à cette vitesse, un piéton renversé survit presque toujours. À Grenoble, depuis qu'on a abaissé la vitesse, le nombre de blessés graves a baissé. Et puis, nous voulons tous que nos enfants puissent aller à l'école à pied sans risque. »",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Conclusion** : il faut généraliser les zones à 30 km/h (une proposition d'action).",
            "**Raison 1 : opinion d'expert.** Ferrand est spécialiste de la sécurité routière ; il affirme que la survie d'un piéton à 30 est presque sûre. QC : est-il indépendant (il peut défendre une association) ? Y a-t-il consensus parmi les spécialistes ? Cite-t-il des études ?",
            "**Raison 2 : exemple (et conséquence observée).** À Grenoble, après la baisse, les blessés graves ont diminué. QC : le fait est-il exact ? L'exemple est-il typique d'autres villes ? Le résultat vient-il de la baisse de vitesse et non d'autres mesures simultanées (cause commune, *post hoc*) ?",
            "**Raison 3 : valeur et but.** Nous voulons la sécurité des enfants (valeur : la protection de l'enfance). QC : cette valeur est-elle partagée (oui) ? Est-elle en concurrence avec d'autres (fluidité, coût pour les artisans) ? Le moyen proposé sert-il vraiment le but ?",
            "**Structure** : trois raisons **convergentes** (chacune soutient la conclusion sans les autres). Si l'une est ruinée, les deux autres restent. L'argument est donc **plus résistant** qu'aucune de ses branches.",
            "**Verdict** : l'argument est raisonnable ; son point le plus faible est l'exemple de Grenoble, vulnérable à la question de la cause commune. Un contradicteur avisé commencera par là ; un auteur avisé le prévoira en citant plusieurs villes et les mesures simultanées.",
          ],
        },
        {
          b: "h",
          t: "Deuxième analyse : un argument qui se brise",
        },
        {
          b: "ex",
          titre: "le texte",
          t: "« Tout le monde sait que ce complément alimentaire marche : un célèbre sportif l'utilise, et si on laissait chacun libre de ne pas le croire, on finirait par ne plus croire à rien. »",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Raison 1 : opinion commune.** « Tout le monde sait » : on demande l'enquête qui le montre (QC1), et surtout on fait remarquer que le consensus des profanes ne dit rien de l'efficacité du produit (QC2).",
            "**Raison 2 : opinion d'expert, appliquée à un sportif.** Le sportif est-il expert de la nutrition ? Est-il payé par la marque ? Ces deux QC (domaine, fiabilité) brisent le schéma.",
            "**Raison 3 : pente glissante.** « Si on ne le croyait pas, on ne croirait plus à rien » : le maillon est invraisemblable, et aucun mécanisme n'est donné.",
            "**Verdict** : chaque schéma échoue à une QC précise. Ce qui était une apparence d'argument solide se révèle un assemblage d'appels au peuple, à une autorité non pertinente et à une pente abusive.",
          ],
        },
        {
          b: "h",
          t: "Construire : choisir le schéma selon la question",
        },
        {
          b: "p",
          t: "Le chapitre « Construire un argument » a dit, pour chaque espèce de question, quels types d'appui conviennent (section « Les types d'appui »). On ne le répète pas : voici seulement les schémas qui y correspondent, avec le conseil propre à chacun.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Question de fait (« est-ce vrai ? »)", t: "Source (expert, témoin), signe, exemple, ignorance. Cite la source et ses titres à parler ; croise-la avec une autre." },
            { titre: "Question de cause (« pourquoi ? »)", t: "Cause à effet, corrélation, signe. Écarte la cause commune, l'ordre inverse, le hasard ; donne un mécanisme." },
            { titre: "Question d'action (« que faire ? »)", t: "Conséquences, but et moyen, valeurs, pente, gaspillage. Compare avec les autres options et nomme les coûts." },
            { titre: "Question de qualification (« est-ce un tel ou tel cas ? »)", t: "Classification, définition, règle établie, précédent, analogie. Accorde-toi sur la règle avant d'y ranger les faits." },
            { titre: "Question de crédibilité (« peut-on le croire ? »)", t: "Ad hominem légitime, engagement, cohérence du témoignage. Reste proportionné : tu entames une confiance, tu ne réfutes pas une thèse." },
          ],
        },
        {
          b: "h",
          t: "Combiner et enchaîner",
        },
        {
          b: "liste",
          items: [
            "**Convergence.** Plusieurs schémas indépendants vers la même conclusion : la meilleure défense contre une attaque ciblée. Un argument fondé sur un seul schéma est fragile.",
            "**Chaînage.** Le résultat d'un schéma sert de prémisse à un autre : une classification (« c'est un employeur ») alimente une règle établie (« les employeurs doivent… ») qui alimente un but (« donc il faut… »). Une seule maille faible rend l'ensemble présomptif ; pondère-le : la force d'une chaîne est celle de son maillon le plus faible.",
            "**Anticipation.** Réponds d'avance à la QC la plus dangereuse (« on objectera que… ; mais… »). C'est le **rôle** de l'anticipation en rhétorique (la prolepse) et la façon la plus économique de gagner la charge de la preuve.",
            "**Honnêteté.** Si une QC reste sans réponse, dis-le et réduis ta conclusion (« probablement », « dans la plupart des cas »). Un qualificateur honnête (Toulmin) est préférable à une certitude contestée.",
          ],
        },
        {
          b: "piege",
          titre: "les cinq erreurs de l'apprenti",
          t: [
            "Classer l'argument d'après son **sujet** plutôt que sa **forme** : un argument sur la médecine n'est pas pour autant un argument d'expert.",
            "Poser toutes les QC mécaniquement, sans repérer les deux ou trois qui comptent ici.",
            "Prendre la question pour une réfutation : poser une QC, c'est exiger une réponse, pas affirmer que la conclusion est fausse.",
            "Oublier la **prémisse générale** implicite, qui est précisément ce que l'adversaire peut contester.",
            "Crier au sophisme dès qu'un schéma apparaît : un appel à l'expert n'est pas fautif en soi (voir « appel au sophisme » dans le " + SOPH + ").",
          ],
        },
        {
          b: "rem",
          titre: "du schéma au calcul",
          t: "Les QC peuvent se formaliser comme des attaques (réfutations, sapes, coupures). Les schémas deviennent alors des règles défaisables d'ASPIC+ (voir le chapitre « L'argumentation déductive »), et leurs QC des exceptions que l'on traite comme des prémisses à établir ou des hypothèses (la manière de Carneades, voir le chapitre « Au-delà de Dung : soutien, valeurs, poids »). Pour la rencontre de deux interlocuteurs et la façon de poser ces questions en direct, voir les chapitres « Évaluer un argument », « Réfuter et répondre aux objections » et « Débattre : l'art de la controverse ».",
        },
        {
          b: "retenir",
          t: [
            "Un schéma réunit des prémisses, une conclusion présomptive et des **questions critiques** ; sa force dépend des réponses aux QC, non de sa forme.",
            "Méthode : **nommer**, **expliciter** la prémisse générale, **interroger**, **peser**.",
            "Source : expert (domaine, consensus, intérêts), position pour savoir, opinion et pratique communes (valables pour les conventions, pas pour les faits), engagement (ce que l'autre a concédé).",
            "Ressemblance : analogie (cherche la différence pertinente et le cas intermédiaire), exemple (typicité), précédent (distinguer), classification et définition (règle de classement acceptée d'avance).",
            "Causes : signe (fiabilité, explication concurrente), cause à effet (facteurs contraires), corrélation (cause commune, ordre, hasard ; points de Hill).",
            "Action : conséquences (toutes, avec probabilité), but et moyen (comparer), valeurs (hiérarchie), gaspillage (coûts à venir seuls), pente (chaque maillon).",
            "Règles et personnes : règle et exception (motivée, bornée), ad hominem légitime (pertinent et proportionné), ignorance (la recherche aurait-elle trouvé ?).",
            "Les arguments quasi logiques de Perelman imitent la logique ; on les évalue en demandant s'ils se formalisent sans perte.",
            "Chaque schéma échoue d'une façon précise : c'est le sophisme correspondant, présenté au chapitre « Les sophismes : les reconnaître, y répondre ».",
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("e1", 1, ["cadre-schema"], "Qu'est-ce qui distingue un schéma d'argument d'une forme déductivement valide ?", [
      o("Sa conclusion est présomptive : elle tient tant qu'aucune question critique n'a de réponse défavorable.", "C'est la définition : le schéma est défaisable, sa conclusion est révisable.", true),
      o("Sa conclusion est toujours fausse.", "Rien n'autorise à dire cela : un schéma bien appliqué donne souvent des conclusions vraies."),
      o("Il n'a pas de prémisses.", "Il en a : une prémisse générale souvent implicite, et une prémisse particulière."),
    ]),
    vf("e2", 1, ["cadre-schema"], "Poser une question critique revient à affirmer que la conclusion de l'argument est fausse.", false, "Poser une QC, c'est demander qu'on vérifie un point de l'inférence. La conclusion reste présumée vraie tant que la question n'a pas de réponse défavorable ; l'affirmation de sa fausseté est une autre démarche (une réfutation)."),
    qcm("e3", 1, ["source"], "« Une cardiologue affirme que ce régime est dangereux pour les hypertendus ; donc il est dangereux. » Quel schéma ?", [
      o("L'opinion d'expert.", "Une spécialiste affirme une proposition de son domaine : c'est le schéma de l'expert.", true),
      o("L'analogie.", "Aucun rapprochement entre deux cas n'est fait."),
      o("La pente glissante.", "Aucune chaîne de conséquences n'est annoncée."),
    ]),
    qcm("e4", 1, ["ressemblance"], "« On ne laisse pas un apprenti conduire seul un camion ; on ne devrait donc pas lui laisser piloter seul une machine de découpe. » Quel schéma ?", [
      o("L'analogie.", "On transfère une conclusion d'un cas à un cas semblable.", true),
      o("L'opinion commune.", "On n'invoque pas ce que pense le plus grand nombre."),
      o("Le gaspillage.", "On n'invoque aucun effort déjà engagé."),
    ]),
    {
      id: "e5",
      niveau: 1,
      notions: ["classer"],
      type: "nombre",
      question: "Combien de familles d'argumentation van Eemeren et Grootendorst distinguent-ils (symptôme, cause, comparaison) ?",
      reponse: 3,
      pourquoi: "Trois : l'argumentation symptomatique (un trait signale une propriété), causale (un lien de cause) et par comparaison (analogie, précédent).",
    },
    qcm("e6", 1, ["ignorance"], "« Le registre ne mentionne aucun passage de ce véhicule ; or tout passage y est enregistré ; donc il n'est pas passé. » Quel schéma ?", [
      o("L'argument d'ignorance, sous sa forme légitime (la recherche aurait trouvé la trace).", "La prémisse « tout passage est enregistré » donne à l'absence de trace son poids.", true),
      o("L'argument d'autorité.", "Aucune personne n'est invoquée comme source."),
      o("La classification verbale.", "On ne range aucun cas sous une étiquette."),
    ]),
    qcm("e7", 2, ["classer"], "Dans le classement de Perelman et Olbrechts-Tyteca, l'analogie appartient aux arguments :", [
      o("qui fondent la structure du réel.", "Avec l'exemple, l'illustration et le modèle : on établit ou fait voir une relation.", true),
      o("quasi logiques.", "Ceux-là imitent la logique (contradiction, transitivité, règle de justice)."),
      o("fondés sur la structure du réel.", "Ceux-là s'appuient sur une liaison déjà admise (cause et effet, personne et acte)."),
    ]),
    qcm("e8", 2, ["source"], "« La voisine du dessus affirme avoir entendu une porte claquer à minuit. » Quel schéma, et quelle question est centrale ?", [
      o("La position pour savoir : la voisine était-elle en situation de l'entendre ?", "Elle n'est pas experte, mais sa situation lui donne accès à l'information.", true),
      o("L'opinion d'expert : a-t-elle un diplôme ?", "Entendre un bruit ne demande aucune expertise : c'est l'accès qui compte."),
      o("L'opinion commune : combien de personnes sont d'accord ?", "Un seul témoin est invoqué, non une opinion générale."),
    ]),
    qcm("e9", 2, ["opinion"], "Dans lequel de ces cas la pratique commune est-elle un bon argument ?", [
      o("« Dans ce pays on roule à droite ; fais-le aussi. »", "C'est une convention de coordination : la pratique de tous est la raison de s'y conformer.", true),
      o("« Tout le monde triche un peu aux examens ; tu peux le faire. »", "Fréquence n'est pas légitimité : c'est une double faute."),
      o("« La plupart des gens pensent que la Terre est plate dans ce village ; elle l'est. »", "La question est de fait, non de convention : l'opinion ne la tranche pas."),
    ]),
    {
      id: "e10",
      niveau: 2,
      notions: ["cadre-schema", "source"],
      type: "validite",
      premisses: ["e", "e → p"],
      conclusion: "p",
      explication: "Quand on rend explicite la prémisse générale du schéma de l'expert (« si E l'affirme, c'est vrai », ici $e → p$), l'argument devient un modus ponens, valide. Mais la prémisse ajoutée est exactement ce que les questions critiques mettent à l'épreuve.",
    },
    qcm("e11", 2, ["classification"], "« Qui fixe les prix et surveille le travail est employeur ; la plateforme fixe les prix et surveille le travail ; c'est un employeur. » Quelle question critique est la plus utile à l'adversaire ?", [
      o("La règle de classement est-elle une définition établie ou taillée pour la conclusion ?", "C'est la seconde question critique de la classification verbale.", true),
      o("Combien de personnes pensent-elles que la plateforme est un employeur ?", "Question d'opinion commune, sans rapport avec la qualification."),
      o("Cette décision a-t-elle des conséquences coûteuses ?", "Question de conséquences : elle ne porte pas sur la validité de la qualification."),
    ]),
    vf("e12", 2, ["adhominem"], "Attaquer la crédibilité d'un témoin est toujours un sophisme ad hominem.", false, "Quand la discussion porte sur la crédibilité du témoin, l'attaque est pertinente. Elle devient fautive si elle sert à conclure que la thèse est fausse, ou si le trait invoqué n'a aucun rapport avec ce qui est affirmé."),
    qcm("e13", 2, ["pratique"], "« Installer des ralentisseurs fera baisser les accidents. » Quelle question critique de l'argument par les conséquences faut-il poser en premier ?", [
      o("Y a-t-il d'autres conséquences, de sens contraire, dont il faut tenir compte (bruit, retards des secours) ?", "C'est la troisième question du schéma : l'argument ne nomme que les bonnes conséquences.", true),
      o("L'orateur est-il un expert en voirie ?", "Question du schéma de l'expert, hors sujet ici."),
      o("Le précédent a-t-il été annulé ?", "Question du schéma du précédent."),
    ]),
    qcm("e14", 2, ["regle"], "« Les animaux sont interdits ; mais ce chien guide accompagne un malvoyant. » Quel schéma est utilisé pour contester l'application de la règle ?", [
      o("Le cas exceptionnel.", "On admet la règle mais on montre qu'une circonstance pertinente la suspend.", true),
      o("La règle établie.", "Elle est invoquée par l'adversaire, pas par celui qui plaide l'exception."),
      o("La pente glissante.", "Aucune chaîne de conséquences n'est annoncée."),
    ]),
    {
      id: "e15",
      niveau: 3,
      notions: ["cadre-schema", "source"],
      type: "validite",
      premisses: ["e"],
      conclusion: "p",
      explication: "Sans la prémisse générale, de « l'expert affirme $p$ » on ne peut tirer $p$ : la valuation où $e$ est vrai et $p$ est faux est un contre-modèle. D'où le caractère présomptif du schéma.",
    },
    qcm("e16", 3, ["source"], "Un acousticien réputé affirme qu'un projet de tramway est mal conçu sur le plan juridique. Quelle question critique de l'opinion d'expert échoue ?", [
      o("Le domaine : un acousticien n'est pas expert en droit de l'urbanisme.", "L'expertise est réelle mais ne porte pas sur la proposition en cause.", true),
      o("L'opinion : a-t-il vraiment affirmé cela ?", "Rien n'indique qu'on lui prête un propos qu'il n'a pas tenu."),
      o("La cohérence : d'autres acousticiens disent-ils le contraire ?", "La question porte sur l'accord entre experts du même domaine, et non sur le domaine lui-même."),
    ]),
    qcm("e17", 3, ["ressemblance"], "Un avocat cite un jugement qui a condamné un éditeur pour contrefaçon de couverture. L'adversaire répond : « Dans ce jugement, la couverture reproduisait une photographie protégée ; ici, la couverture est un dessin libre de droits. » Quel coup est-ce ?", [
      o("Distinguer le précédent : il montre une différence pertinente entre les cas.", "C'est la réponse type au précédent : même règle, cas différent sur le point décisif.", true),
      o("Contester que la règle est mauvaise.", "On ne conteste pas la règle, on conteste son application au cas."),
      o("Invoquer la pente glissante.", "On ne parle d'aucune chaîne de conséquences."),
    ]),
    qcm("e18", 3, ["signe-cause"], "« En été, les ventes de glaces et les noyades augmentent ensemble ; donc les glaces causent des noyades. » Quelle question critique réfute le plus directement ?", [
      o("Une troisième variable (la chaleur, qui pousse à se baigner et à manger des glaces) explique-t-elle les deux ?", "C'est la cause commune : elle rend compte de la corrélation sans lien causal entre les deux.", true),
      o("L'expert est-il indépendant ?", "Aucun expert n'est invoqué."),
      o("Le cas est-il exceptionnel ?", "Il ne s'agit pas d'une règle et d'une exception."),
    ]),
    {
      id: "e19",
      niveau: 3,
      notions: ["pente"],
      type: "nombre",
      question: "Une pente glissante compte quatre pas indépendants, chacun avec une probabilité de 0,8. Quelle est, en pourcentage arrondi, la probabilité que les quatre se produisent ?",
      reponse: 41,
      pourquoi: "0,8 × 0,8 × 0,8 × 0,8 = 0,4096, soit environ 41 %. Plus la chaîne est longue, plus la conclusion est improbable, même si chaque maillon paraît vraisemblable.",
    },
    qcm("e20", 3, ["valeurs"], "« Ce projet protège la liberté d'expression ; or la liberté d'expression doit toujours l'emporter. » Quelle question critique du schéma des valeurs est la plus décisive ?", [
      o("Dans ce cas, la valeur l'emporte-t-elle sur les valeurs rivales (sécurité, dignité) ?", "Une valeur n'est jamais seule : l'argument doit justifier la hiérarchie.", true),
      o("Qui est l'expert en liberté ?", "Question de l'opinion d'expert, hors sujet."),
      o("Combien de personnes y tiennent ?", "Le nombre ne règle pas la hiérarchie des valeurs."),
    ]),
    qcm("e21", 3, ["valeurs"], "Dans lequel de ces cas l'argument du gaspillage est-il légitime ?", [
      o("« La moitié du pont est déjà bâtie et elle servira à toute solution ; continuer coûte moins que tout recommencer. »", "L'effort passé conserve une valeur pour la suite : on compare des coûts à venir.", true),
      o("« Nous avons déjà dépensé quatre millions ; il faut finir quoi qu'il en coûte. »", "L'effort passé est irrécupérable : seul l'avenir compte."),
      o("« Tout le monde a investi dans ce projet ; il doit être bon. »", "C'est un appel à la pratique commune, et non un argument de gaspillage."),
    ]),
    qcm("e22", 3, ["adhominem"], "Un conseiller recommande de ne pas fumer, tout en fumant lui-même. L'adversaire dit : « Il fume : il n'a donc aucun conseil à donner. » Quelle conclusion est légitime ?", [
      o("Son incohérence entame sa sincérité ou son autorité, mais ne prouve pas que le conseil est faux.", "Le tu quoque légitime se limite à la crédibilité : le conseil se juge sur ses raisons.", true),
      o("Le conseil est faux.", "Un fumeur peut avoir raison de recommander d'arrêter."),
      o("Le conseil est vrai puisqu'il est coûteux pour lui.", "Ce n'est pas la question : le coût pour l'orateur ne démontre rien."),
    ]),
    qcm("e23", 3, ["quasi"], "« Les amis de nos amis sont nos amis. » Pourquoi cet argument est-il dit quasi logique et fragile ?", [
      o("Il suppose la transitivité d'une relation, l'amitié, qui n'est pas transitive.", "La transitivité n'est valide que pour les relations qui l'ont : c'est l'étape à justifier.", true),
      o("Il est formellement invalide en logique propositionnelle.", "Sa forme (a R b, b R c, donc a R c) est valide pour les relations transitives ; le défaut tient au contenu."),
      o("Il n'a pas de conclusion.", "Il en a une : « a est notre ami »."),
    ]),
    vf("e24", 3, ["ignorance"], "L'absence de preuve n'est jamais, en aucun cas, un indice de l'absence.", false, "Quand une recherche sérieuse aurait trouvé la trace si le fait existait, l'absence de trace abaisse sa probabilité : c'est l'argument d'ignorance légitime. La phrase n'est vraie que quand la recherche n'aurait rien pu détecter."),
    qcm("e25", 3, ["opinion"], "On reproche à un élu un vote passé sur une mesure voisine de celle qu'il refuse aujourd'hui. Quelle question critique du schéma de l'engagement est en jeu si l'élu répond que « la mesure n'est pas la même » ?", [
      o("La proposition de l'engagement passé est-elle la même que celle qu'on lui oppose ?", "C'est la seconde question : il faut que P et P' soient identiques ou assez proches.", true),
      o("L'élu est-il un expert ?", "Hors sujet : on ne l'invoque pas comme expert."),
      o("La majorité a-t-elle voté de même ?", "La pratique commune n'est pas en cause."),
    ]),
    qcm("e26", 3, ["signe-cause"], "Aristote écrit : « Elle a du lait, donc elle a enfanté. » Quel type de signe est-ce, selon lui ?", [
      o("Un signe nécessaire (tekmērion) : la conclusion en suit.", "Dans les *Premiers Analytiques* (II, 27), c'est son exemple du signe nécessaire.", true),
      o("Un signe non nécessaire (sēmeion), un simple indice.", "L'indice non nécessaire est plutôt « elle est pâle, donc elle est enceinte »."),
      o("Une analogie.", "Aucune comparaison entre deux cas n'est faite."),
    ]),
    {
      id: "e27",
      niveau: 4,
      notions: ["ignorance"],
      type: "nombre",
      question: "La moitié des patients sont atteints d'une maladie. Un test la détecte dans 90 % des cas où elle est présente et donne un faux positif dans 10 % des cas où elle est absente. Un patient a un résultat négatif. Quelle est, en pourcentage, la probabilité qu'il soit atteint ?",
      reponse: 10,
      pourquoi: "P(négatif et malade) = 0,5 × 0,1 = 0,05 ; P(négatif et sain) = 0,5 × 0,9 = 0,45 ; donc P(malade | négatif) = 0,05 / 0,50 = 0,10, soit 10 %. L'absence de preuve (test négatif) abaisse la probabilité de 50 % à 10 % : c'est un indice d'absence.",
    },
    qcm("e28", 4, ["methode"], "Quel est l'ordre de la méthode d'analyse d'un argument par les schémas ?", [
      o("Nommer le schéma, expliciter les prémisses, interroger par les QC, peser la force.", "C'est l'ordre logique : on ne peut interroger qu'un schéma identifié et explicité, ni peser avant d'avoir interrogé.", true),
      o("Peser la force, nommer, interroger, expliciter.", "On ne peut peser avant d'avoir identifié le schéma ni posé les questions."),
      o("Interroger, peser, nommer, expliciter.", "On ne sait pas quelles questions poser tant qu'on n'a pas nommé le schéma."),
    ]),
    qcm("e29", 4, ["echec", "source"], "« Une actrice célèbre vante ce traitement contre le cancer. » Quelles questions critiques du schéma de l'expert échouent ?", [
      o("Le domaine et la fiabilité : une actrice n'est pas experte en oncologie, et sa fonction publicitaire en fait un témoin intéressé.", "Deux questions sont sans réponse favorable : l'argument devient l'appel à l'autorité non pertinente.", true),
      o("Seulement la cohérence avec les autres experts.", "Elle aussi échoue sans doute, mais c'est le domaine qui est le défaut premier."),
      o("Aucune : une personne célèbre est toujours une source fiable.", "La célébrité n'est pas une expertise."),
    ]),
    qcm("e30", 4, ["quasi"], "« Tu m'as sanctionné pour ce retard ; tu as excusé le même retard à Samia ; c'est injuste. » Quel argument quasi logique ? Quelle est sa faiblesse possible ?", [
      o("La règle de justice ; on peut répondre que les deux cas ne sont pas de la même catégorie (excuse valable pour l'un, non pour l'autre).", "La règle de justice suppose l'identité des cas : c'est ce que l'adversaire contestera en distinguant.", true),
      o("La réciprocité ; il suffit de demander à l'autre de se mettre à ma place.", "Il n'y a pas de partenaires symétriques dans l'exemple : c'est un traitement de deux cas."),
      o("La transitivité ; elle est valide pour toute relation.", "La transitivité ne vaut que pour certaines relations, et elle n'est pas en cause ici."),
    ]),
    qcm("e31", 4, ["pratique"], "Qu'ajoutent Atkinson, Bench-Capon et McBurney au raisonnement pratique du but au moyen ?", [
      o("Une valeur que le but promeut : l'action mène à un état qui réalise le but, lequel promeut une valeur.", "C'est l'apport décisif : la valeur explique pourquoi le but est désirable et permet de comparer les audiences.", true),
      o("Une probabilité exacte pour chaque conséquence.", "Le schéma reste qualitatif."),
      o("Un expert qui valide le but.", "Aucun expert n'est ajouté."),
    ]),
    vf("e32", 4, ["classer"], "Chez Perelman et Olbrechts-Tyteca, l'analogie est un argument fondé sur la structure du réel.", false, "Elle fait partie des arguments qui **fondent** la structure du réel, avec l'exemple, l'illustration et le modèle. Les arguments **fondés sur** la structure du réel s'appuient sur une liaison déjà admise (cause, personne et actes)."),
    qcm("e33", 4, ["regle", "echec"], "« La règle vaut pour tout le monde, mais mon cas est différent parce que c'est le mien. » Quelle est la faute ?", [
      o("Un cas exceptionnel non motivé (plaidoyer spécial) : aucune circonstance pertinente ne justifie l'exception.", "Une exception doit être motivée et bornée.", true),
      o("Une règle établie : la règle est invoquée à bon droit.", "Ce n'est pas la règle qui fait problème, mais l'exception qu'on s'attribue."),
      o("Une analogie : on compare deux cas semblables.", "On ne compare rien."),
    ]),
    qcm("e34", 4, ["pente"], "« Un jour de retard n'est pas grave ; deux jours non plus ; chaque jour de plus ne change presque rien ; donc aucun retard n'est jamais grave. » Quel mécanisme de pente glissante (Walton) cet argument met-il en jeu ?", [
      o("La pente par vague (sorite) : aucune limite précise ne sépare le cas anodin du cas grave.", "C'est le paradoxe du tas : de petits pas indiscernables mènent d'un extrême à l'autre ; la parade consiste à montrer qu'une limite floue n'est pas une absence de limite.", true),
      o("La pente causale : chaque retard cause le suivant.", "Aucun lien de cause entre un retard et le suivant n'est invoqué."),
      o("La pente par précédent : tolérer un retard oblige, par cohérence, à en tolérer un autre.", "L'argument ne repose pas sur la cohérence de décisions successives, mais sur l'absence de seuil."),
    ]),
    qcm("e36", 5, ["methode"], "Un orateur défend une mesure en citant (1) un expert, (2) deux villes où elle a réussi, (3) une valeur partagée. Un contradicteur ruine la deuxième raison par une cause commune. Que reste-t-il ?", [
      o("Les deux autres raisons, car les raisons sont convergentes : chacune soutient la conclusion sans les autres.", "Dans une structure convergente, la ruine d'une branche n'abat pas les autres : l'argument est affaibli, non détruit.", true),
      o("Rien : toute l'argumentation tombe.", "Ce serait vrai de raisons liées, où elles ne soutiennent la conclusion qu'ensemble."),
      o("Seule la deuxième raison reste, car c'est la plus concrète.", "Elle est justement celle qui vient d'être ruinée."),
    ]),
    qcm("e37", 5, ["adhominem", "echec"], "Un contradicteur répond à l'argument d'un adversaire : « Vous dites cela parce que vous êtes payé par cette société. » Quelle est la meilleure réponse ?", [
      o("Accepter que le biais éventuel soit examiné, puis demander qu'on examine les raisons de l'argument lui-même.", "L'intérêt peut entamer la crédibilité, mais la thèse se juge sur ses raisons : la réponse proportionnée sépare les deux.", true),
      o("Répliquer que l'adversaire aussi est payé.", "C'est un tu quoque : il n'examine pas l'argument."),
      o("Ne pas répondre, car l'ad hominem est toujours un sophisme.", "Un intérêt réel peut légitimement être signalé : il faut y répondre proportionnellement."),
    ]),
    qcm("e38", 5, ["ressemblance", "classification"], "En fiqh, on étend le statut d'un cas de référence à un cas nouveau par un motif commun (ʿilla). Un contradicteur répond : « Ces deux cas diffèrent sur un point qui compte. » Quelle question critique de l'analogie pose-t-il ?", [
      o("Y a-t-il une différence pertinente qui mine la comparaison ? (le farq de la tradition).", "C'est la question de la différence pertinente, qui rompt l'analogie quand elle touche le motif commun.", true),
      o("Le fait de départ est-il vrai dans le premier cas ?", "C'est une autre question : elle porte sur le cas de référence."),
      o("Un troisième cas, aussi semblable, a-t-il un statut opposé ?", "C'est la question du cas intermédiaire, qui est distincte de la différence entre les deux cas."),
    ]),
    qcm("e39", 5, ["methode", "valeurs"], "Un argument enchaîne : « C'est un employeur (classification) ; les employeurs doivent cotiser (règle établie) ; donc il faut cotiser (action). » Quel est le maillon le plus faible et pourquoi ?", [
      o("La classification, si la qualification est contestée : la chaîne n'est qu'aussi forte que son maillon le plus faible.", "Si la première étape tombe, les suivantes, même solides, perdent leur appui.", true),
      o("La règle établie, qui est toujours la plus fragile.", "Aucun schéma n'est par nature le plus fragile : tout dépend des QC de chaque maillon."),
      o("Aucun : une chaîne de schémas multiplie la force de chacun.", "Au contraire, une chaîne est présomptive : sa force est celle de son maillon le plus faible."),
    ]),
    qcm("e40", 5, ["ignorance", "echec"], "« Les satellites n'ont jamais détecté cette cité engloutie ; or ils scrutent les fonds à très faible profondeur seulement ; donc elle n'existe pas. » Quelle est la faute ?", [
      o("La recherche n'aurait pas pu trouver la cité à la profondeur où elle serait : l'absence de résultat n'est donc pas significative.", "L'argument d'ignorance exige que la recherche ait pu détecter le fait ; sinon il ne vaut rien.", true),
      o("Les satellites ne sont pas des experts.", "La question n'est pas l'expertise de la source mais la sensibilité de la recherche."),
      o("Il s'agit d'un argument de gaspillage.", "Aucun effort engagé n'est invoqué."),
    ]),
    qcm("g1", 2, ["classer"], "Dans le catalogue de Walton, Reed et Macagno (2008), dans quel groupe range-t-on la position de savoir ?", [
      o("Les arguments fondés sur les sources.", "La position de savoir, l'engagement, la crédibilité personnelle et la popularité sont les quatre catégories des sources.", true),
      o("Le raisonnement.", "Ce groupe comprend le déductif, l'inductif, le pratique, l'abductif et le causal."),
      o("Les règles appliquées aux cas.", "Il regroupe les cas particuliers, la règle faillible, la classification verbale et les chaînes de règles et de cas."),
    ]),
    qcm("g2", 3, ["classer", "classification"], "La classification verbale appartient, dans le catalogue de Walton, Reed et Macagno, au groupe :", [
      o("des règles appliquées aux cas.", "Elle range un cas sous une étiquette au moyen d'une règle de classement.", true),
      o("du raisonnement.", "Le groupe du raisonnement comprend cinq catégories (déductif, inductif, pratique, abductif, causal), dont aucune n'est la classification."),
      o("des sources.", "Les sources sont la position de savoir, l'engagement, la crédibilité personnelle et la popularité."),
    ]),
    {
      id: "g3",
      niveau: 3,
      notions: ["signe-cause"],
      type: "validite",
      consigne: "Diagnostic : « si la maladie M ($p$), alors le symptôme S ($q$) ; or S ; donc M. » L'argument est-il valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "C'est l'affirmation du conséquent : le symptôme peut avoir d'autres causes. Le raisonnement de l'effet à la cause se corrige en comparant les diagnostics concurrents.",
    },
    qcm("g4", 4, ["signe-cause"], "Un médecin conclut à une allergie d'après une seule éruption cutanée. Quelle question critique est la plus utile ?", [
      o("Une autre cause (traumatisme nerveux, cause inconnue) explique-t-elle aussi cette éruption ?", "On raisonne de l'effet à la cause : la force du diagnostic dépend de l'élimination des causes concurrentes.", true),
      o("Le médecin est-il célèbre ?", "La notoriété n'est pas une raison de croire ce diagnostic."),
      o("L'éruption est-elle visible ?", "Qu'elle soit visible n'établit rien sur sa cause."),
    ]),
    qcm("g5", 2, ["ressemblance"], "Qu'est-ce que le *paradeigma* chez Aristote ?", [
      o("L'exemple, une induction rhétorique d'un cas à un cas semblable.", "On argue d'un cas particulier à un autre, sans passer par une règle universelle posée d'abord.", true),
      o("La démonstration à prémisses vraies et premières.", "C'est l'*apodeixis*."),
      o("L'esquisse qu'on précise ensuite.", "C'est la *hupographè*."),
    ]),
    qcm("g6", 3, ["ressemblance"], "Selon Aristote, qu'est-ce qui fonde les inductions et le raisonnement « sur supposition » (*Topiques*, I, 18) ?", [
      o("Il est admis que ce qui vaut d'un cas vaut d'un cas semblable.", "On compare des cas particuliers pour accéder à l'universel, et l'on argue sur le cas pour lequel on est le mieux armé.", true),
      o("La validité formelle de tout syllogisme.", "Il s'agit d'un endoxe sur les cas semblables, non d'une validité formelle."),
      o("L'autorité du plus grand nombre.", "L'opinion commune est un autre schéma ; ici le fondement est la ressemblance des cas."),
    ]),
    qcm("g7", 3, ["afortiori"], "Il est interdit de fumer dans la salle d'attente d'une gare, pour protéger la santé des voyageurs. Que conclut un raisonnement a fortiori ?", [
      o("Qu'il est interdit de fumer dans un service de pédiatrie : la santé à protéger y est plus fragile, la raison d'interdire y est plus forte.", "Si la raison suffit pour le cas où elle est faible, elle suffit à plus forte raison pour le cas où elle est forte.", true),
      o("Qu'il est permis de fumer en plein air : la raison d'interdire y est plus faible.", "C'est le sens inverse : de la raison plus faible, l'argument a fortiori ne tire aucune conclusion (ni permission, ni interdiction)."),
      o("Qu'on ne peut rien conclure sur les autres lieux.", "Au contraire : l'argument a fortiori étend précisément l'interdiction aux lieux où la raison d'interdire est plus forte."),
    ]),
    vf("g8", 4, ["afortiori"], "« Qui peut le plus peut le moins » est un argument *a maiore ad minus*.", true, "On va du plus au moins : si l'on est autorisé à faire le plus, on l'est à plus forte raison pour le moins (attention : pas toujours, car le « moins » peut relever d'une autre règle)."),
    vf("g9", 2, ["acontrario"], "L'argument a contrario est une forme de raisonnement par l'absurde.", false, "Le raisonnement par l'absurde tire une contradiction d'une thèse pour la rejeter. L'a contrario ne tire aucune contradiction : d'une condition opposée, il conclut à une conséquence opposée, et il n'est valide que si la règle est limitative."),
    {
      id: "g10",
      niveau: 2,
      notions: ["acontrario"],
      type: "validite",
      consigne: "Règle : « si un véhicule a un moteur ($p$), le permis est exigé ($q$) ». Ce vélo n'a pas de moteur. En s'en tenant à cette forme, peut-on conclure que le permis n'est pas exigé ?",
      premisses: ["p → q", "¬p"],
      conclusion: "¬q",
      explication: "Non : c'est la négation de l'antécédent. Lue comme une condition suffisante, la règle ne dit rien des véhicules sans moteur ; une autre règle pourrait exiger un permis pour eux. L'a contrario suppose que la règle soit limitative.",
    },
    {
      id: "g11",
      niveau: 3,
      notions: ["acontrario"],
      type: "validite",
      consigne: "Règle limitative : « le permis n'est exigé ($q$) que pour les véhicules à moteur ($p$) ». Ce vélo n'a pas de moteur. Peut-on conclure que le permis n'est pas exigé ?",
      premisses: ["q → p", "¬p"],
      conclusion: "¬q",
      explication: "Oui : « $q$ seulement si $p$ » s'écrit $q → p$, et de $¬p$ on tire $¬q$ par modus tollens. Lue comme limitative, la règle rend l'a contrario valide.",
    },
    qcm("g12", 4, ["acontrario", "ressemblance"], "Un règlement dit : « Les chiens doivent être tenus en laisse dans le parc. » Un promeneur en conclut que son chat peut y courir librement. Quelle question faut-il poser d'abord ?", [
      o("La règle est-elle limitative, ou sa raison d'être (la sécurité des enfants, la protection des oiseaux) vaut-elle aussi pour les chats ?", "Si la raison de la règle s'étend au chat, l'analogie plaide en sens inverse de l'a contrario : c'est le but de la règle qui départage.", true),
      o("Le promeneur est-il un expert en règlements ?", "La question critique de l'expert n'a rien à faire ici : on discute la lecture d'une règle."),
      o("Combien de chats fréquentent le parc ?", "Le nombre ne dit pas si la règle vise seulement les chiens ou tous les animaux."),
    ]),
    qcm("g13", 5, ["acontrario", "afortiori"], "Un panneau dit : « Il est interdit de marcher sur les pelouses », pour protéger les plantations. Lequel de ces raisonnements est le mieux fondé ?", [
      o("« Donc, à plus forte raison, il est interdit de piétiner les massifs de fleurs. »", "C'est un a fortiori : la raison de l'interdiction (protéger les plantations) vaut plus encore pour des massifs fragiles.", true),
      o("« Donc on peut marcher dans les massifs de fleurs, puisque ce ne sont pas des pelouses. »", "C'est un a contrario, qui supposerait la règle limitative ; or sa raison d'être s'étend aux massifs, ce qui le ruine."),
      o("« On ne peut rien conclure sur les massifs. »", "On peut conclure : la raison de la règle s'y applique à plus forte raison, ce que l'a fortiori exploite."),
    ]),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
