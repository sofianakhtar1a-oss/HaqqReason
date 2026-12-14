import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const construire: Chapitre = {
  id: "construire",
  titre: "Construire un argument",
  resume: "De la thèse aux raisons : poser la question, formuler une thèse claire, précise et discutable, trouver et trier des raisons, rétablir les prémisses implicites sans caricature, choisir ses appuis, ordonner, schématiser, anticiper les objections et bâtir un texte argumentatif.",
  notions: [
    { id: "question", nom: "La question en débat et ses espèces" },
    { id: "these", nom: "Une bonne thèse : claire, précise, discutable" },
    { id: "raisons", nom: "Trouver des raisons et les trier" },
    { id: "implicite", nom: "Prémisses explicites et implicites ; l'enthymème" },
    { id: "retrouver", nom: "Retrouver la prémisse manquante sans la caricaturer" },
    { id: "appuis", nom: "Les types d'appui" },
    { id: "choix-appui", nom: "Choisir l'appui qui convient à la question" },
    { id: "ordre", nom: "L'ordre des raisons" },
    { id: "schematiser", nom: "Schématiser un raisonnement" },
    { id: "objections", nom: "Anticiper les objections" },
    { id: "plan", nom: "Le plan d'un texte argumentatif" },
    { id: "methode", nom: "Une méthode de construction en étapes" },
    { id: "erreurs", nom: "Les erreurs fréquentes de construction" },
    { id: "pretentions", nom: "À quoi la thèse prétend-elle ? Types de prétention et erreur de catégorie" },
    { id: "enquete", nom: "Enquêter d'abord : double sélection, classement, fiche d'enquête" },
    { id: "instruments", nom: "Les quatre instruments : pourquoi ces quatre, et dans quel ordre" },
    { id: "expose", nom: "Exposer par comparaison : quatre étapes et ordre d'apprentissage" },
    { id: "rivales", nom: "Recenser et choisir les positions rivales" },
    { id: "reconstruction", nom: "Des positions plutôt que des auteurs ; choisir entre deux reconstructions" },
  ],
  sections: [
    {
      id: "question",
      titre: "De la question à la thèse",
      blocs: [
        {
          b: "p",
          t: "On ne commence pas à argumenter par la première raison venue : on commence par une **question**. Sans question nette, on accumule des phrases ; avec elle, on sait ce qu'il faut établir, et l'interlocuteur sait ce qu'on lui demande d'accepter. Ce chapitre est le premier de trois cours pratiques : **construire** un argument, puis l'**évaluer** (chapitre « Évaluer un argument »), puis le **réfuter** ou répondre à ses objections (chapitre « Réfuter et répondre aux objections »). Les notions de structure (garant, conclusion, trois attaques) sont posées dans « La structure d'un argument » ; on les suppose connues et on ne les redéfinit pas.",
        },
        {
          b: "def",
          titre: "question en débat",
          t: "Une **question en débat** est une question à laquelle plusieurs réponses raisonnables s'opposent. « Quelle est la capitale de l'Australie ? » n'en est pas une : une source fiable suffit. « Faut-il rendre le vote obligatoire ? » en est une : des personnes informées et de bonne foi répondent différemment, et c'est ce désaccord que l'argumentation cherche à traiter.",
        },
        {
          b: "histoire",
          titre: "les états de cause",
          t: "Les rhéteurs grecs et latins classaient les questions selon l'**état de cause** (*stasis* en grec, *status* en latin), théorie attribuée à Hermagoras de Temnos (IIᵉ siècle av. J.-C.) et reprise par Cicéron ; le chapitre « Débattre : l'art de la controverse » la détaille. On en retient ici l'idée centrale : avant de chercher des raisons, **dire sur quoi porte le désaccord**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Question de fait", t: "« Cela a-t-il eu lieu ? Est-ce vrai ? Quelle en est la cause ? » On y répond par des témoignages, des traces, des données, des explications. Exemple : « Le niveau de la rivière a-t-il monté ces dix dernières années ? »" },
            { titre: "Question de définition", t: "« De quoi parle-t-on ? Ce cas relève-t-il de cette catégorie ? » Exemple : « Copier une phrase en citant sa source est-il du plagiat ? » Beaucoup de désaccords n'ont pas d'autre objet." },
            { titre: "Question de valeur", t: "« Est-ce juste, bon, grave ? » Exemple : « Est-il moralement acceptable de mentir pour protéger quelqu'un ? » Elle appelle des principes, des cas-tests, une pesée des biens en conflit." },
            { titre: "Question d'action", t: "« Que faut-il faire ? » Exemple : « La commune doit-elle ouvrir gratuitement ses bibliothèques le dimanche ? » Elle demande des faits, des valeurs **et** une comparaison des options possibles." },
          ],
        },
        {
          b: "piege",
          titre: "plusieurs questions sous une seule",
          t: "« Faut-il supprimer l'impôt sur le revenu, qui est injuste et inefficace ? » contient une question de valeur (est-il injuste ?), une question de fait (est-il inefficace ?) et une question d'action (le supprimer ?), avec en prime un présupposé (il serait injuste **et** inefficace). On les traite dans l'ordre : fait, définition, valeur, action. Des seuls faits, on ne tire pas une conclusion sur ce qu'il faut faire : il faut aussi un principe ou une valeur, que l'argument laisse souvent dans l'ombre.",
        },
        {
          b: "h",
          t: "La thèse : ce qu'on défend en réponse",
        },
        {
          b: "def",
          titre: "thèse",
          t: "La **thèse** est la réponse qu'on choisit de défendre à la question en débat : une affirmation complète (sujet et prédicat), qu'un interlocuteur pourrait rejeter. Elle n'est ni le **sujet** (« le nucléaire »), ni la **question** (« le nucléaire est-il souhaitable ? »), ni un constat que personne ne conteste, ni une simple réaction de goût (« j'aime la mer »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Claire", t: "On peut la reformuler sans en changer le sens ; aucun terme important n'est vague ou équivoque sans avoir été défini. Test : un adversaire sait-il exactement quoi contester ?" },
            { titre: "Précise", t: "Elle dit sa **portée** : tous, la plupart, certains ; dans quel domaine, à quelle période, à quelle condition, avec quel degré de certitude. Une thèse trop large est fragile ; une thèse trop étroite est sûre mais sans intérêt." },
            { titre: "Discutable", t: "Une personne raisonnable pourrait la nier. Test : écris la thèse contraire ; si personne ne la soutiendrait, la thèse est un truisme ; si un simple constat la tranche, ce n'est pas une affaire d'argumentation." },
          ],
        },
        {
          b: "ex",
          titre: "de la thèse faible à la thèse défendable",
          t: [
            "« Le sport, c'est important. » **Vague** et consensuelle. Mieux : « Le collège devrait porter à quatre heures par semaine l'éducation physique. »",
            "« Les réseaux sociaux sont dangereux. » **Imprécise** : pour qui, en quoi, dans quelle mesure ? Mieux : « L'âge minimal d'inscription aux réseaux sociaux devrait être relevé à quinze ans. »",
            "« L'eau bout à 100 °C au niveau de la mer. » **Pas discutable** : on vérifie, on n'argumente pas.",
            "« La religion, c'est bien » (ou « c'est mal »). **Indéfinie** : de quelle religion, de quelle manière, pour qui ? Deux thèses précises et opposées, chacune défendable : « une croyance sans preuve suffisante est toujours irrationnelle » (la position de William K. Clifford dans « The Ethics of Belief », 1877) et « il peut être raisonnable de croire sans preuve décisive quand l'enjeu est vital et que l'incertitude est inévitable » (celle de William James dans « The Will to Believe », 1896). Les deux sont claires, précises, discutables : c'est ce qui fait de leur confrontation un vrai débat.",
          ],
        },
        {
          b: "ex",
          titre: "une question, trois réponses, une thèse",
          t: [
            "Sujet : les arbres en ville. **Question d'action** : « Faut-il planter davantage d'arbres dans les rues de la commune ? »",
            "Réponses possibles : oui, partout ; non, ce n'est pas la priorité ; oui, mais seulement là où l'îlot de chaleur est le plus fort. La troisième est plus précise, donc plus facile à étayer et à contrôler.",
            "**Thèse retenue** : « La commune devrait planter en priorité les rues commerçantes, où l'îlot de chaleur est le plus marqué. » On voit tout de suite ce qu'il faudra établir : un fait (où fait-il le plus chaud ?), une valeur (la santé et le confort priment sur les places de stationnement), une comparaison (d'autres emplois du budget).",
          ],
        },
        {
          b: "h",
          t: "Avant de choisir des raisons : à quoi la thèse prétend-elle ?",
        },
        {
          b: "p",
          t: "Une thèse ne se juge pas avec n'importe quels critères. Pour S. Panis (*La démonstration dialectique*), la première question n'est ni « qu'est-ce qu'un énoncé vrai ? » ni « comment justifier un énoncé ? », mais « **à quoi prétend-il ?** ». « Il pleuvra demain », « sept fois huit font cinquante-six », « mentir est mal » et « ce gâteau est délicieux » émettent quatre **prétentions à la validité** différentes : il serait absurde de les contrôler de la même manière. Identifier la prétention est donc un préalable à toute argumentation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un fait", t: "La thèse prétend à l'**adéquation aux faits**. Critères : observations, mesures, témoignages recoupés, traces." },
            { titre: "Un calcul, une déduction", t: "La thèse prétend à la **correction d'un raisonnement** à l'intérieur d'un système. Critères : les règles du système, la cohérence, la preuve." },
            { titre: "Une valeur, une norme", t: "La thèse prétend à la **justesse** : ce qui est bien, dû, permis. Critères : principes, cohérence entre cas semblables, cas-tests, conséquences pesées." },
            { titre: "Un goût", t: "La thèse exprime une **expérience subjective** et ne prétend qu'à la sincérité de qui parle. On peut en rendre compte, rarement la contredire." },
          ],
        },
        {
          b: "ex",
          titre: "repérer une prétention : de combien de façons peut-on dire non ?",
          t: [
            "Habermas propose une question simple pour faire apparaître ce qu'un énoncé prétend : de quelles manières pourrait-on le refuser ? Soit l'annonce « Le pont de la rocade sera fermé demain ».",
            "« Non, il restera ouvert » conteste le **fait** (la vérité). « Tu dis cela pour me retarder » conteste la **sincérité** de celui qui parle. « Ce n'est pas à toi de l'annoncer » conteste la **norme** qui l'autorise à le dire. « Quel pont ? Je ne comprends pas » conteste l'**intelligibilité**. Chaque refus possible révèle une prétention.",
            "Ces quatre refus ne recoupent qu'en partie les quatre types de thèse ci-dessus : la sincérité et l'intelligibilité portent sur celui qui parle et sur sa manière de dire, plus que sur ce qu'il affirme. La méthode et ses limites sont exposées au chapitre « Actes de langage, implicature et communication » (section « Pragmatique formelle ») du domaine « Philosophie du langage » (espace « Philosophie »).",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "**À quoi la thèse prétend-elle ?** Quel type de validité (fait, correction, justesse, goût) ?",
            "**Quels critères en découlent ?** Ce qui compterait comme une bonne raison, et ce qui n'en serait pas une.",
            "**Quelle justification, quelle critique convient ?** On choisit les appuis (section « Les types d'appui ») et l'on sait quelles objections sont pertinentes.",
          ],
        },
        {
          b: "piege",
          titre: "l'erreur de catégorie argumentative",
          t: "On ne juge pas une prétention d'un type avec les critères d'un autre. Un sondage qui montre que huit personnes sur dix jugent un mensonge excusable renseigne sur ce que les gens pensent, non sur ce qui est juste : il ne prouve pas une obligation morale. Inversement, un principe moral ne dit pas si une rivière a monté. Une norme ne se critique pas par des arguments uniquement empiriques, ni un fait par des arguments uniquement moraux. Sans cette précaution, on ne sait pas quels « problèmes » compter contre une thèse.",
        },
        {
          b: "rem",
          titre: "prétentions propres et prétentions fondamentales",
          t: "Outre ces prétentions propres à chaque type, Panis dégage des prétentions **fondamentales** (ou universelles), déduites du concept général de validité : la **non-contradiction** (ce qu'on avance ne se contredit pas), la **justification** (on a des raisons à faire valoir) et la **reconnaissance rationnelle** (on prétend mériter l'assentiment de qui raisonne correctement). Elles sont irréfutables en un sens précis : qui les rejette se contredit, car son acte de rejeter les suppose. Il ne faut pas les confondre avec la « prétention à l'universalité » (la thèse vaut pour tous), que Panis traite à part parce qu'elle est controversée.",
        },
        {
          b: "h",
          t: "Fiche pratique : analyser les prétentions d'un texte",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Prétentions sémantiques.** Prends chaque affirmation : de quels objets parle-t-elle (son domaine) et quel lien établit-elle entre le sujet et ce qu'elle en dit (la copule : « est », « doit être », « paraît ») ?",
            "**Prétentions fondamentales.** Ajoute les trois précédentes : non-contradiction, justification, reconnaissance rationnelle.",
            "**Contrôle.** Vérifie que ces prétentions conditionnent bien la relation entre le sujet et le prédicat de l'énoncé.",
            "**Théorie ou texte entier.** Fais ce travail pour chaque proposition : leur ensemble donne les prétentions du texte ou de la théorie.",
          ],
        },
        {
          b: "rem",
          t: "Deux précisions. Les prétentions sémantiques et les prétentions fondamentales coïncident parfois : pour les axiomes de la logique formelle (non-contradiction, tiers exclu), le contenu même dit ce que l'on présuppose en les affirmant. Ensuite, cette méthode dit **à quoi** l'on prétend, pas si la prétention est **légitime** : pour cela, il faut voir si les moyens de la satisfaire sont accessibles (une thèse sur l'avenir lointain prétend à des faits que personne ne peut observer).",
        },
        {
          b: "retenir",
          t: [
            "Une question en débat est **ouverte** : plusieurs réponses raisonnables s'opposent.",
            "Quatre espèces de questions (fait, définition, valeur, action) ; on ne les mélange pas, et on les traite dans l'ordre.",
            "Une bonne thèse est **claire, précise, discutable** ; on doit pouvoir écrire sa négation et trouver quelqu'un qui la soutienne.",
            "Avant de choisir des raisons, on demande **à quoi la thèse prétend** (fait, correction, justesse, goût) : on ne juge pas une prétention avec les critères d'une autre.",
          ],
        },
      ],
    },
    {
      id: "raisons",
      titre: "Trouver des raisons, puis les trier",
      blocs: [
        {
          b: "p",
          t: "Trouver des raisons n'est pas de l'inspiration pure : c'est un **art de la recherche** que les Anciens ont systématisé sous le nom de *topiques*, ou lieux. Chercher des raisons, c'est se poser méthodiquement des questions auxquelles la thèse doit pouvoir répondre.",
        },
        {
          b: "histoire",
          titre: "les lieux, de l'Antiquité à Boèce",
          t: "Aristote consacre à ces « lieux » (*topoi*), des points de départ où l'on va chercher des arguments, ses *Topiques* (IVᵉ siècle av. J.-C.). Cicéron en donne un inventaire plus maniable dans ses *Topica* (44 av. J.-C.), et Boèce, au VIᵉ siècle, les transmet au Moyen Âge dans *De topicis differentiis*. Leur théorie est exposée aux chapitres « L'Organon, la dialectique et les sophismes » et « Les lieux des Topiques » de la syllogistique ; on en reprend ici l'usage pratique.",
        },
        {
          b: "h",
          t: "Six manières de chercher",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Interroger la thèse.** De quoi parle-t-on exactement (définition) ? D'où cela vient-il (causes) ? Qu'en résulte-t-il (conséquences) ? À quoi cela ressemble-t-il, et en quoi cela diffère-t-il (comparaison) ? Quel est le contraire, et que vaut-il ? Qui, quand, où, comment, avec quels moyens (circonstances) ?",
            "**Faire parler les deux camps.** Pour chaque camp, imagine un défenseur intelligent et sincère : que dirait-il ? Écris ses trois meilleures raisons, pas ses trois pires.",
            "**Partir de ce qui est déjà accepté.** Perelman et Olbrechts-Tyteca rappellent qu'on n'argumente jamais dans le vide : on s'appuie sur des points d'accord (faits admis, valeurs communes, règles reconnues). Cherche ce que ton lecteur accepte déjà et qui conduit à ta thèse.",
            "**Consulter les sources.** Qui sait, qui a vu, qui a mesuré ? Un argument gagne beaucoup à remplacer « on dit que » par un témoignage, une donnée, un texte précis.",
            "**Tester sur les cas limites.** Applique ta thèse à un cas extrême, à un cas voisin, à un cas où elle semble échouer. Si elle y résiste, tu as une raison de plus ; sinon, tu viens d'apprendre où la corriger.",
            "**Chercher contre soi.** Demande-toi : si ma thèse était fausse, pourquoi ? Les raisons que tu trouves ainsi sont les objections de demain (voir plus bas).",
          ],
        },
        {
          b: "piege",
          titre: "chercher des raisons pour la conclusion qu'on a déjà",
          t: "Hugo Mercier et Dan Sperber (2011) soutiennent que le raisonnement humain sert d'abord à **argumenter** : nous cherchons spontanément des raisons pour nos conclusions plutôt que des raisons de les mettre en doute (biais de confirmation). Ils en tirent que nous avons été sélectionnés pour deux tâches **opposées** : produire nos propres justifications, quelle qu'en soit la qualité, et détecter les mauvaises justifications d'autrui. Un aîné qui dit « je suis l'aîné, donc j'ai droit à tous les bonbons » convainc d'autant mieux qu'il en est lui-même persuadé, tant qu'aucun bon contre-argument n'est avancé ; la cadette, elle, a intérêt à questionner chaque argument aussitôt. Nous sommes ainsi avocats indulgents de nos raisons et juges sévères de celles des autres, et c'est dans le dialogue que cette asymétrie se corrige. Le remède personnel est un geste volontaire : chercher aussi, et sérieusement, les raisons contraires. Un texte qui n'a jamais été confronté à ses meilleures objections est un texte qui n'a pas été testé.",
        },
        {
          b: "h",
          t: "Trier : garder, reformuler, écarter",
        },
        {
          b: "p",
          t: "La recherche produit plus de raisons qu'on n'en peut employer. On les trie avec les trois critères du chapitre « La structure d'un argument » (acceptabilité, pertinence, suffisance), appliqués ici comme tests rapides : le lecteur concèdera-t-il cette raison (acceptabilité) ? Lue à voix haute (« A, donc C »), soutient-elle vraiment la thèse (pertinence) ? Ensemble, les raisons gardées suffisent-elles, et que manque-t-il (suffisance) ? Le chapitre « Évaluer un argument » détaille ces critères ; on s'en sert ici pour choisir.",
        },
        {
          b: "ex",
          titre: "trier les raisons d'une thèse",
          t: [
            "Thèse : « Les devoirs à la maison devraient être supprimés à l'école primaire. » Raisons trouvées, avec leur tri :",
            "**Les familles ne disposent pas toutes d'un lieu calme ni d'un adulte disponible le soir.** Pertinente (elle touche l'égalité des chances), acceptable (c'est vérifiable), à étayer par des données de l'établissement : à **garder**.",
            "**Les enfants n'aiment pas les devoirs.** Faiblement pertinente : ce qui déplaît n'est pas pour autant inutile. À **écarter**, ou à reformuler en « les devoirs fatiguent les enfants au point de nuire à l'apprentissage », qui est vérifiable.",
            "**Dans tel pays, on a supprimé les devoirs.** Un cas, sans rien dire des ressemblances ni des résultats : faible. À **reformuler** en vraie comparaison, ou à écarter.",
            "**Les enseignants perdent du temps à les corriger.** Acceptable, mais hors sujet pour la question (le bien des élèves) : à **écarter**.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Chercher des raisons se fait avec des questions (définition, cause, conséquence, comparaison, circonstances), en faisant parler les deux camps, en partant des points d'accord et en testant sur les cas limites.",
            "On cherche **aussi contre sa thèse** : c'est le seul antidote au biais de confirmation.",
            "Trois bonnes raisons valent mieux que dix moyennes ; on trie avec les trois tests (acceptable ? pertinente ? suffisantes ensemble ?).",
          ],
        },
      ],
    },
    {
      id: "enquete",
      titre: "Enquêter d'abord : recueillir et classer ce qu'on sait du sujet",
      blocs: [
        {
          b: "p",
          t: "Les questions de la section précédente demandent des réponses, et l'on ne répond pas sur un sujet qu'on ignore. Aristote traite la collecte des données comme un temps **à part**, que la tradition des lieux a trop souvent oublié : Cicéron, Boèce et les scolastiques ont retenu les lieux et laissé de côté ce qu'Aristote nomme les *instruments*. Cette section en tire l'usage pratique ; la théorie se trouve aux chapitres « La dialectique d'Aristote : endoxe, problème, instruments » et « Les lieux des Topiques » de la logique « Syllogistique ».",
        },
        {
          b: "def",
          titre: "double sélection",
          t: [
            "Trouver des arguments est une opération **en deux temps**. D'abord **recueillir** : réunir les propositions admises sur le sujet (ce que disent les gens, les spécialistes, les textes). Ensuite **choisir** : parmi elles, retenir celles qui, vues sous l'angle d'un lieu (la définition, le genre, le contraire, la cause…), mènent à la contradictoire de la thèse qu'on attaque, ou à celle qu'on défend. Les instruments et les lieux ne sont donc pas deux voies rivales, mais deux étapes.",
            "Aristote sépare expressément les deux gestes (*Rhétorique*, II, 22) : il annonce qu'il dira d'abord comment mener l'enquête, puis quels sont les lieux, car ce sont deux choses d'espèce différente. Deux commentateurs en font le cœur de la méthode : De Pater y voit une étape de recherche, antérieure à la preuve ; Brunschwig décrit un répertoire de lieux et un répertoire de prémisses, que le dialecticien applique l'un sur l'autre (mais, selon lui, on peut être bref sur la constitution du second).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Le lieu est un moule", t: "Il dit sous quel **angle** examiner une question : par le contraire, par la cause, par le plus et le moins. Sans contenu, il ne prouve rien, observe De Pater." },
            { titre: "La collecte fournit la matière", t: "Ce sont les propositions recueillies sur le sujet qu'on coule dans le moule. Sans elles, le lieu n'a rien à faire jouer." },
          ],
        },
        {
          b: "ex",
          titre: "louer ou blâmer Socrate",
          t: "Pour louer ou blâmer Socrate (*Rhétorique*, II, 22), l'orateur doit d'abord posséder les données qui le concernent : ses actes, ses paroles, sa réputation, ce que les gens en disent. Ce n'est qu'avec ce stock en main qu'il appliquera les lieux (le contraire de ce qu'on lui reproche, le plus et le moins, la comparaison avec d'autres hommes). Il en va de même de tout terme d'un problème : avant de savoir si « l'école devrait être gratuite jusqu'à l'université », on rassemble ce qui est admis sur l'école, sur la gratuité, sur l'université.",
        },
        {
          b: "piege",
          titre: "l'illusion de la méthode universelle",
          t: "Une méthode des lieux fait rêver : discuter de tout sans rien connaître de la matière. Cette « magie formelle » a, selon Pelletier, attiré l'attention sur les seuls lieux. C'est une illusion : sans données sur le sujet, le lieu n'a rien à saisir. Le recueil des données est le présupposé absolu de l'acte dialectique, et un bon argumenteur passe plus de temps à s'informer de ce qu'on pense d'un sujet qu'à construire l'argument lui-même. Sa raison individuelle y dépend d'autrui : on n'enquête pas seul.",
        },
        {
          b: "def",
          titre: "instrument : une opération avant d'être un objet",
          t: [
            "Aristote parle des instruments par des **verbes** : *obtenir*, *choisir* des propositions (*Topiques*, I, 13-14). L'instrument est d'abord une action de choisir, qui demande du discernement : reconnaître, parmi les énoncés qui circulent, lesquels sont **endoxaux** (admis par tous, par la plupart, ou par les sages, tous ou les plus notables, ainsi que ce qui leur ressemble) et **à quel degré**. Un critère pratique : l'énoncé est présent de façon constante dans l'opinion, on l'admet sans éprouver le besoin de le discuter. La capacité à repérer l'endoxe est une sorte de *tact* : sans elle, on ne peut ni attaquer ni défendre aucune position.",
            "Le mot s'étend, par glissements, à quatre choses : l'**opération** de reconnaître l'endoxe (le sens premier), la **faculté** de le faire, l'**art** et ses conseils (ce que Gardeil appelle des règles de découverte), enfin le **répertoire** écrit. On l'emploie ici au premier sens. En tout cas, « instrument » ne désigne pas ici ce que la philosophie scolastique appelle ainsi (la définition, le syllogisme, l'induction, c'est-à-dire des œuvres de la raison) : c'est l'acquisition des matériaux, comme on dit des matériaux d'un constructeur qu'ils sont instrumentaux à la construction. Le grec *organon* peut d'ailleurs nommer un instrument de chasse (Platon, *Sophiste*, 235b ; Aristote, *Histoire des animaux*), et les deux auteurs parlent de la recherche comme d'une chasse.",
            "Appeler « instrument » une opération n'a rien de forcé. En français même, le mot désigne aussi un moyen, une personne ou une chose qui sert à obtenir un résultat (« le dialogue, instrument de la paix ») ; et Platon appelle déjà le nom un instrument, qui sert à enseigner et à distinguer les choses (*Cratyle*, 388b-c). Le mot suggère un moyen indispensable, non une fin.",
          ],
        },
        {
          b: "rem",
          titre: "chasser, puis apprêter",
          t: "Dans l'*Euthydème* (290b-c), Platon montre géomètres et astronomes en **chasseurs** qui remettent leur prise au dialecticien, seul à savoir s'en servir. On peut prolonger l'image : l'instrument, c'est la chasse à l'endoxe, avant de l'apprêter en argument. Prudence : l'image n'identifie pas pour autant la dialectique à la philosophie première. Chez Aristote, c'est le sage qui recueille et juge les données des sciences ; le dialecticien imite sa chasse aux principes.",
        },
        {
          b: "h",
          t: "Recueillir, puis classer",
        },
        {
          b: "p",
          t: "Aristote conseille de **choisir les propositions en autant de manières qu'on a distingué de sortes de propositions** (*Topiques*, I, 14). Le chapitre I, 10 définit la matière endoxale ; le chapitre I, 14 dit comment la recueillir. Mais un stock sans étiquettes est un garde-manger où l'on ne trouve rien : il faut **classer**. Le classement n'est pas alphabétique, ni dicté par le hasard des lectures : il suit la **fin** poursuivie, c'est-à-dire l'usage qu'on fera des données, par problème et par genre de problème. Aristote ajoute (*De la mémoire*, 2, 452a) qu'on se rappelle mieux ce qui suit un ordre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Par autorité", t: "Choisis selon la hiérarchie endoxale (tous, la plupart, les sages) et **note pour chaque proposition qui l'admet** : tous, la plupart, tel sage. S'il y a plusieurs définitions ou plusieurs causes possibles, garde-les dans l'ordre de leur valeur, en marquant si la proposition est la plus admise absolument ou seulement pour **tel interlocuteur**." },
            { titre: "Par genre", t: "Range chaque proposition sous le genre dont relève son sujet, lui-même sous son genre suprême, en ordre d'universalité décroissante." },
            { titre: "Par modalité", t: "Marque la manière dont l'attribut convient au sujet (définition, propre, genre, accident) et retiens d'abord les propositions les plus proches de l'essence." },
            { titre: "Par genre de matière", t: "Groupe enfin selon les trois genres de la matière rationnelle : propositions éthiques, physiques, logiques (*Topiques*, I, 14), ou, chez Pelletier, naturelles, morales, rationnelles." },
          ],
        },
        {
          b: "h",
          t: "La fiche d'enquête",
        },
        {
          b: "p",
          t: "Pour constituer le stock sur un sujet donné, les *Premiers Analytiques* (I, 27) et la *Rhétorique* (II, 22) donnent un conseil de collecte, qu'on peut mettre en fiche. Prends de préférence les données les plus **proches** de la chose elle-même.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**La chose** : pose-la d'abord, avec ses définitions et ses propres.",
            "**Ses conséquents** : ce qui la suit.",
            "**Ses antécédents** : ce dont elle suit.",
            "**Ce qui ne peut pas lui appartenir** : ce qui lui est incompatible (c'est de là qu'on tire les raisons de nier).",
            "**La modalité** : pour chaque conséquent, dis s'il la suit comme essence (inséparable de la définition), comme propre (toujours, mais hors définition) ou comme accident (parfois).",
          ],
        },
        {
          b: "ex",
          titre: "une taxe sur les boissons sucrées",
          t: "**La chose** : un impôt sur les boissons sucrées ; elle renchérit leur prix (conséquence inséparable de ce qu'elle est : une suite par essence). **Conséquents** : une baisse de la consommation (accident : elle dépend de l'élasticité de la demande), des recettes fiscales, un possible report vers d'autres produits. **Antécédents** : un choix de santé publique, un déficit à combler. **Ce qui ne peut pas lui appartenir** : d'être une interdiction (elle laisse acheter). On recueille ensuite, sous chaque rubrique, ce qui est admis (études, positions des médecins, des économistes, des industriels) en notant qui l'admet.",
        },
        {
          b: "p",
          t: "Les modalités d'attribution servent aussi de questionnaire d'enquête sur n'importe quel sujet : quel est son genre ? sa définition ? ses propres ? son contraire ? ses semblables ? ses causes ?",
        },
        {
          b: "h",
          t: "Les quatre instruments au service de celui qui construit",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Obtenir des propositions", t: "C'est ce qui précède. Tous les autres instruments y reviennent : ils servent à produire des propositions de plus." },
            { titre: "2. Distinguer les sens", t: "Règle : relève tout ce qui se dit de manière différente et tente d'en donner les raisons. On repère l'homonymie en comparant les définitions que les usagers donnent du même mot, ce qui suppose déjà l'enquête. Question d'Aristote : « est-ce dit de plusieurs façons ou d'une seule, quant à l'espèce ? » (*Topiques*, I, 15). Exemples : « intelligent » se dit de l'homme et du singe ; « bon », de l'honnête, de l'utile et de l'agréable. On « aime » aussi un ami, son conjoint, un vin ou l'argent : un seul mot pour des attachements de natures différentes. Aristote donne un test : « aimer », au sens de l'affection, a pour contraire « haïr » ; au sens du geste (embrasser), il n'en a pas, signe que le mot se dit en plusieurs sens (*Topiques*, I, 15)." },
            { titre: "3. Trouver les différences", t: "Elles empêchent de confondre le sujet avec des natures voisines. Exercice conseillé (*Topiques*, I, 16) : cherche-les d'abord entre natures du même genre (la justice et le courage), puis entre genres proches (sensation et science) ; entre genres éloignés, elles sautent aux yeux. Exemples que rapporte Pelletier : la vue et la science sont deux connaissances, mais seule la science perdue est recouvrable ; le courage fortifie, la tempérance retient." },
            { titre: "4. Examiner le semblable", t: "Deux choses sont semblables en ce que **le même attribut** leur appartient : l'homme, le cheval et le chien sont semblables en tant qu'animaux. Les ressemblances situent le genre du sujet et permettent de former des propositions composées (« le courage et la justice sont des vertus »). Entre genres différents, on les dit par **proportion** (*Topiques*, I, 17)." },
          ],
        },
        {
          b: "p",
          t: "Pourquoi ces quatre-là, et pourquoi les trois derniers reviennent-ils au premier ? Aristote le dit en passant : ils sont encore, d'une certaine façon, des propositions, puisque chacun permet d'en former (*Topiques*, I, 13, 105a25-26). Pelletier en donne la raison : argumenter, c'est **comparer**. Un problème demande si un attribut convient à un sujet ; pour le trancher, on cherche un terme qui les relie ou les sépare, et ce terme moyen est toujours une ressemblance ou une différence. D'où l'attention aux sens, aux différences et aux ressemblances dès la collecte.",
        },
        {
          b: "p",
          t: "Aristote range ces instruments dans l'ordre de leur **utilité**, qui est l'ordre d'une méthode, non d'un exposé théorique. D'abord les propositions : sans elles, il n'y a rien à dire ; c'est la racine. Puis la distinction des sens, qui sert **avant** la discussion : sans elle, deux interlocuteurs parlent de choses différentes sous le même mot, et l'échange tourne en deux monologues. Puis les différences et les ressemblances, qui fournissent les propositions les mieux ajustées, la discussion tendant à la définition, dont la différence dernière est le point le plus difficile. Pelletier ajoute que celui qui attaque se sert davantage des **différences** : une seule suffit à montrer qu'une définition est fausse, alors qu'établir qu'elle est juste demande un accord en tous points (c'est l'asymétrie de la preuve, voir « La dialectique d'Aristote : endoxe, problème, instruments »). L'ordre naturel de formation, selon Pelletier, serait autre : propositions simples (sujet-attribut), perception des ressemblances, puis des différences, enfin distinction des sens. Tous aident à **abonder** en raisonnements, ce que dit le grec *euporia* (par opposition à l'*aporia*, l'impasse, et à l'*aporos*, qui ne sait que dire) : la dialectique est la puissance de n'être jamais dans l'impasse.",
        },
        {
          b: "histoire",
          titre: "Quintilien : on ne parcourt pas les lieux de porte en porte",
          t: "Quintilien (*Institution oratoire*, V, 10) admet l'utilité des lieux, mais note qu'on ne peut pas les parcourir un à un, comme on irait de porte en porte : le musicien n'essaie pas chaque corde, il a du talent et de l'exercice. Les lieux lui sont un fardeau plus qu'un secours. Aristote ajoute à l'exercice des **cadres** (les genres de problèmes) qui rendent le champ parcourable : c'est le rôle du classement ci-dessus.",
        },
        {
          b: "retenir",
          t: [
            "Trouver des arguments est une opération **en deux temps** : recueillir ce qui est admis sur le sujet, puis choisir, avec un lieu, ce qui mène à la conclusion visée.",
            "Aucune méthode des lieux ne dispense de connaître le sujet : le lieu est le moule, l'enquête fournit la matière.",
            "On classe ce qu'on recueille d'après l'usage qu'on en fera (autorité, genre, modalité, genre de matière), non par ordre alphabétique ; on note **qui** admet **quoi**.",
            "La fiche d'enquête : la chose, ses conséquents, ses antécédents, ce qui ne peut lui appartenir, et la modalité de chaque conséquent.",
            "Les quatre instruments (propositions, sens, différences, ressemblances) produisent tous des propositions, parce qu'argumenter, c'est comparer ; on distingue les sens avant de discuter, et l'on attaque surtout par les différences.",
          ],
        },
      ],
    },
    {
      id: "implicite",
      titre: "Ce qu'on ne dit pas : prémisses implicites et enthymème",
      blocs: [
        {
          b: "p",
          t: "Presque aucun argument de la vie réelle ne dit tout ce dont il dépend. « Cette étude est financée par l'industrie ; ses résultats sont donc suspects » passe sous silence ce qui relie le financement à la suspicion. Savoir **retrouver** ce qui manque est la première compétence de qui construit un argument (pour ne rien laisser dans l'ombre) comme de qui l'examine (pour savoir où appuyer).",
        },
        {
          b: "def",
          titre: "prémisse explicite, prémisse implicite",
          t: "Une prémisse est **explicite** quand elle est énoncée dans le texte ; elle est **implicite** (ou tacite) quand l'argument en dépend sans la dire. On distingue ce qui est **sous-entendu** (l'auteur l'admet et compte que le lecteur aussi) de ce qui est **présupposé** par la formulation (« pourquoi continue-t-il à mentir ? » présuppose qu'il ment).",
        },
        {
          b: "def",
          titre: "enthymème",
          t: [
            "Chez Aristote, l'**enthymème** est un raisonnement rhétorique construit à partir de vraisemblances et de signes (*Premiers Analytiques*, II, 27 ; *Rhétorique*, I-II ; voir « Persuader : rhétorique et nouvelle rhétorique »). La tradition ultérieure en a surtout retenu un sens plus étroit : un syllogisme dont une prémisse, ou la conclusion, est **tue**. C'est ce second sens, le plus courant aujourd'hui, qu'on emploie ici.",
            "Le chapitre « Raisonnements composés » de la syllogistique en développe les ordres ; la logique arabe le nomme *ḥadhf* (ellipse, voir le chapitre « Induction, analogie, absurde » de la logique « La logique arabe classique (manṭiq) »).",
          ],
        },
        {
          b: "p",
          t: "Pourquoi tait-on des prémisses ? Par **économie** (ce qui va de soi n'a pas à être dit), par **convention** (le contexte la fournit), par **paresse** (on n'a pas vu qu'elle faisait problème) ou par **dissimulation** (elle ne résisterait pas à l'examen). Dans tous les cas, c'est souvent la prémisse tue qui porte le poids de l'argument, et donc **le lieu du vrai désaccord**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un garant tu", t: "Le principe général qui autorise le passage (voir « La structure d'un argument »). « Il a avoué sous la torture : il est donc coupable » tait « un aveu obtenu sous la torture est fiable »." },
            { titre: "Une prémisse factuelle tue", t: "Un fait supposé acquis. « Le quartier est calme, donc les loyers y sont chers » suppose que la demande de calme est forte." },
            { titre: "Une valeur ou un principe tu", t: "Presque toute conclusion d'action en cache un. « La mesure réduit la pollution, donc il faut l'adopter » suppose que réduire la pollution **prime** sur ce que la mesure coûte." },
            { titre: "Une définition ou une classification tue", t: "« Il a pris le stylo de son collègue sans le dire : c'est un vol. » Cela suppose qu'on entende « vol » comme « prendre sans l'accord du propriétaire, avec l'intention de le garder »." },
            { titre: "Une conclusion tue", t: "On en dit assez pour que le lecteur la tire seul : « Le magasin ferme à 18 h. Il est 18 h 10. » Plus l'implicite est grand, plus le lecteur peut tirer une conclusion que l'auteur démentira ensuite." },
          ],
        },
        {
          b: "h",
          t: "Retrouver la prémisse manquante",
        },
        {
          b: "p",
          t: "Robert Ennis a distingué les hypothèses que l'auteur **utilise** effectivement (sans les dire) de celles dont l'argument aurait **besoin** pour être valide : les deux ne coïncident pas toujours. Pour rétablir une prémisse, on cherche d'abord ce dont l'argument a besoin, puis on se demande si l'auteur l'accepterait.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Repérer** la conclusion et les raisons dites.",
            "**Écrire le pont minimal** : « si [les raisons], alors [la conclusion] ». C'est le plus petit énoncé qui rende l'argument valide, mais il est presque toujours trop pauvre pour être instructif.",
            "**Généraliser prudemment** : de quel principe ce pont est-il un cas ? « Quand un ouvrage a plus de soixante-dix ans, dans une discipline qui progresse vite, il est en général dépassé. » Mettre des marqueurs de défaisabilité (« en général », « sauf si »).",
            "**Contrôler la fidélité** : l'auteur l'accepterait-il ? Rien dans le texte ou dans son contexte ne le contredit-il ? En cas de doute, on le demande.",
            "**Évaluer** la prémisse rétablie : est-elle acceptable ? C'est là que l'argument se joue.",
          ],
        },
        {
          b: "def",
          titre: "les deux garde-fous de la reconstruction",
          t: "Une bonne prémisse rétablie est **suffisante** (elle rend l'inférence correcte), **la plus faible plausible** (pas plus forte que nécessaire) et **fidèle** (l'auteur y souscrirait). Deux fautes symétriques la menacent : la **caricature**, qui prête une prémisse trop forte, absolue, facile à abattre ; et la **complaisance**, qui se contente du pont minimal « si A alors C », toujours vrai de l'argument mais qui ne dit rien.",
        },
        {
          b: "ex",
          titre: "« ce livre date de 1950, il est donc dépassé »",
          t: [
            "**Caricature** : « tout livre ancien est dépassé ». Fausse (les *Éléments* d'Euclide le démentent), donc facile à réfuter, mais ce n'est pas ce que dit l'auteur.",
            "**Complaisance** : « si ce livre date de 1950, il est dépassé ». Elle rend l'argument valide en le répétant.",
            "**Reconstruction charitable** : « dans une discipline dont les connaissances progressent vite, un ouvrage vieux de plus de soixante-dix ans ne rend en général plus compte de l'état des savoirs ». Elle met au jour une condition (la discipline), et donc une **coupure** possible : en mathématiques ou en histoire des idées, le garant ne vaut pas.",
          ],
        },
        {
          b: "ex",
          titre: "« ce médicament a des effets secondaires, il ne faut donc pas le prescrire »",
          t: [
            "Le rétablissement naïf, « il ne faut pas prescrire un médicament qui a des effets secondaires », est absurde : tous en ont. La reconstruction charitable le **change** : « il ne faut pas prescrire un médicament dont les risques ne sont pas compensés par le bénéfice attendu ». L'argument n'est plus défendu par la seule mention des effets secondaires : il exige un bilan bénéfice-risque. Reconstruire peut ainsi **déplacer** ce qu'il faut prouver, ce qui est précisément son intérêt.",
          ],
        },
        {
          b: "ex",
          titre: "un argument de la tradition du kalām",
          t: [
            "« Le monde a un commencement ; donc il a une cause. » Dans la tradition du kalām (on le trouve chez al-Ghazālī, et on le retrouve en philosophie contemporaine chez William Lane Craig, *The Kalām Cosmological Argument*, 1979), la prémisse tue est : « tout ce qui commence à exister a une cause ». La reconstruction, qu'on soit croyant ou non, **localise** le débat sans le trancher : les uns tiennent cette prémisse pour évidente, d'autres contestent qu'on puisse l'étendre à l'univers entier ; d'autres encore débattent de la prémisse « le monde a un commencement » (physique, philosophie du temps) ; d'autres enfin s'interrogent sur le passage de « une cause » à la cause que le croyant a en vue. Chacun de ces points est une discussion à part, qu'on mène avec les critères du chapitre « Évaluer un argument ».",
          ],
        },
        {
          b: "argument",
          premisses: ["p", "p → q"],
          conclusion: "q",
          legende: "Ici, $p$ : « ce livre date de 1950 » ; $q$ : « il est dépassé ». Le pont minimal $p → q$ rend l'argument valide : mais c'est la **généralisation prudente** de ce pont, et non le pont lui-même, qu'on soumet à l'examen.",
        },
        {
          b: "piege",
          titre: "rétablir selon son intérêt",
          t: "Quand on **attaque** un argument, on est tenté de lui prêter la prémisse la plus facile à abattre : c'est l'homme de paille (voir le chapitre « Réfuter et répondre aux objections »). Quand on **défend** le sien, on est tenté de laisser dans l'ombre ce qui fait difficulté : c'est la dissimulation. La règle vaut dans les deux sens : on explicite **d'abord ce qui est contestable**, on laisse dans l'ombre ce qui va de soi.",
        },
        {
          b: "rem",
          titre: "le modèle de Simmel",
          t: "Le sociologue Raymond Boudon, d'après Georg Simmel, a décrit une argumentation que des propositions **implicites** renforcent sans qu'on les énonce (le « modèle de Simmel »). Panis note, en érudit, que ce modèle s'applique à l'argumentation de Boudon elle-même : personne n'y échappe, et c'est une raison de plus de chercher ce qui travaille en silence dans un texte, le sien compris.",
        },
        {
          b: "retenir",
          t: [
            "Une prémisse implicite est ce dont l'argument dépend sans le dire ; elle est souvent la plus fragile, donc la plus décisive.",
            "L'enthymème est un argument abrégé : on rétablit sa partie tue avant de le juger.",
            "On rétablit le pont minimal, on le généralise **prudemment**, on contrôle la fidélité à l'auteur : ni caricature (trop fort), ni complaisance (trop faible).",
          ],
        },
      ],
    },
    {
      id: "appuis",
      titre: "Les types d'appui",
      blocs: [
        {
          b: "p",
          t: "Une raison ne vaut pas par elle-même : elle vaut par ce qui la relie à la thèse, son **appui**. Le chapitre « Raisonner, argumenter, valider » de la logique propositionnelle a présenté la déduction, l'induction et l'abduction ; on ne le répète pas. On passe ici en revue **dix types d'appui** couramment employés, pour dire à chaque fois quand il convient, ce qu'il garantit et ce qui le menace. Le chapitre « Les schémas d'argumentation, un par un » donne, pour chacun, la liste détaillée des questions critiques.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La déduction", t: "**Convient** quand on a un principe accepté (une règle de droit, une définition, un théorème) et qu'on l'applique à un cas. **Garantit** la conclusion si les prémisses sont vraies. **Menace** : une prémisse que personne n'accepte ; valide ne veut pas dire convaincant." },
            { titre: "L'induction", t: "**Convient** pour passer de cas observés à une régularité ou à une tendance. **Garantit** une probabilité, jamais une certitude. **Menace** : un échantillon trop petit ou biaisé." },
            { titre: "La meilleure explication (abduction)", t: "**Convient** quand on a des traces ou des faits à expliquer : enquête, diagnostic, histoire, science. **Garantit** une plausibilité comparée. **Menace** : n'avoir pas pensé aux explications rivales." },
            { titre: "L'analogie", t: "**Convient** pour traiter un cas nouveau comme un cas bien compris qui lui ressemble. **Garantit** une présomption, proportionnelle aux ressemblances pertinentes. **Menace** : une différence décisive." },
            { titre: "Le témoignage et l'autorité", t: "**Convient** quand on ne peut vérifier soi-même (faits passés, savoirs spécialisés). **Garantit** une présomption selon la compétence, l'accès et la sincérité de la source. **Menace** : un expert hors de son domaine, un intérêt à dire cela." },
            { titre: "La définition", t: "**Convient** quand le désaccord porte sur la catégorie (« est-ce un vol ? »). **Garantit** la conclusion **si** la définition est acceptée. **Menace** : la définition arbitraire, forgée pour gagner (Charles Stevenson l'a appelée « définition persuasive », 1938)." },
            { titre: "Le cas, l'exemple, le précédent", t: "**Convient** pour illustrer, pour établir qu'une chose est possible ou qu'une règle a des exceptions (un contre-exemple), pour invoquer un précédent. **Garantit** une possibilité, non une règle. **Menace** : le cas atypique." },
            { titre: "La statistique", t: "**Convient** quand la question est quantitative ou comparative. **Garantit** une probabilité, sous réserve de la qualité des données. **Menace** : mauvaises définitions, échantillon biaisé, base de comparaison absente." },
            { titre: "Le principe", t: "**Convient** pour les questions de valeur et d'action : universalisation (« ferais-tu de même si les rôles étaient inversés ? »), cohérence (traiter de la même façon les cas semblables, ce que Perelman appelle la règle de justice). **Garantit** autant que le principe est admis. **Menace** : des principes concurrents (liberté, sécurité) qu'il faut peser." },
            { titre: "Les conséquences", t: "**Convient** pour juger d'une action ou d'une règle par ses effets. **Garantit** autant que les effets sont probables et que leur bilan est établi. **Menace** : des effets spéculatifs, ou oubliés dans l'autre sens (pente glissante)." },
          ],
        },
        {
          b: "h",
          t: "Quel appui pour quelle question ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fait passé ou inaccessible", t: "« Que s'est-il passé ? » Témoignages recoupés, traces matérielles, meilleure explication. On vérifie la convergence de sources **indépendantes**." },
            { titre: "Fait général, cause", t: "« A cause-t-il B ? » Statistiques, comparaisons, expériences, mécanisme plausible (voir le chapitre « Évaluer un argument » pour les critères)." },
            { titre: "Définition", t: "« Ce cas est-il un X ? » Conditions nécessaires et suffisantes, cas typiques et cas limites, usage établi." },
            { titre: "Valeur", t: "« Est-ce juste ? » Principes, cas-tests, cohérence, conséquences, ce qu'accepteraient des personnes placées à toutes les positions." },
            { titre: "Action", t: "« Que faire ? » Faits et conséquences, valeurs en jeu, comparaison avec les **autres options** (y compris ne rien faire)." },
            { titre: "Interprétation d'un texte", t: "« Que veut dire cette règle, ce passage ? » Sens littéral, contexte, cohérence avec le reste du texte, but poursuivi, tradition d'interprétation. Le juriste, l'exégète et l'historien alignent des arguments de ces types ; en droit musulman, l'analogie (*qiyās*) en est un parmi d'autres, dont le chapitre « Induction, analogie, absurde » de la logique arabe donne les quatre piliers." },
          ],
        },
        {
          b: "ex",
          titre: "une thèse, quatre appuis",
          t: [
            "Thèse : « La commune devrait planter en priorité les rues commerçantes. »",
            "**Statistique** : les relevés montrent que ces rues sont les plus chaudes en été. *Menace* : combien de relevés, sur quelle période ?",
            "**Autorité** : les urbanistes de l'agence régionale recommandent cette priorité. *Menace* : sont-ils compétents sur ce point précis, ont-ils un intérêt dans le choix ?",
            "**Analogie** : la ville voisine l'a fait, avec succès. *Menace* : les deux villes ont-elles la même configuration de rues, le même climat ?",
            "**Principe** : les lieux où l'on passe le plus de temps debout devraient être les plus protégés. *Menace* : ce principe entre en conflit avec le coût pour d'autres rues.",
            "Chacun, seul, laisse une prise à l'objection ; ensemble, ils se recoupent.",
          ],
        },
        {
          b: "rem",
          titre: "combiner les appuis",
          t: "Des appuis de **natures différentes** qui convergent (une donnée chiffrée, un témoignage d'expert, un précédent) se renforcent plus que des appuis de même nature. Mais des appuis qui dépendent d'une même source (trois articles qui recopient la même étude) ne s'additionnent pas : leur convergence n'est qu'apparente. Avant de compter les appuis, vérifie leur **indépendance**.",
        },
        {
          b: "retenir",
          t: [
            "Dix appuis courants : déduction, induction, meilleure explication, analogie, témoignage et autorité, définition, cas, statistique, principe, conséquences.",
            "Chacun a des conditions où il convient, une force qui lui est propre et un point faible qu'on connaît d'avance.",
            "Le type d'appui se choisit d'après la **question** : un fait passé n'appelle pas les mêmes appuis qu'une question de valeur.",
          ],
        },
      ],
    },
    {
      id: "organiser",
      titre: "Organiser : l'ordre des raisons et le schéma",
      blocs: [
        {
          b: "h",
          t: "L'ordre des raisons",
        },
        {
          b: "p",
          t: "Les mêmes raisons, dans un autre ordre, ne produisent pas le même effet. Il n'existe pas d'ordre universel : l'ordre se choisit d'après l'**auditoire** et d'après la **structure** des raisons. Perelman et Olbrechts-Tyteca y consacrent des pages du *Traité* : l'ordre est lui-même un moyen d'argumenter.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ordre croissant", t: "Du plus faible au plus fort : on finit sur le meilleur. Convient à un lecteur patient et favorable. Risque : perdre l'attention avant la raison décisive." },
            { titre: "Ordre décroissant", t: "Le plus fort d'abord. Convient à un lecteur pressé, sceptique ou hostile, qu'il faut accrocher tout de suite. Risque : une fin qui s'étiole." },
            { titre: "Ordre nestorien", t: "Fort, faible, fort : on place les raisons les plus faibles au milieu. La tradition rhétorique le rattache à Nestor, qui, dans l'*Iliade*, range ses troupes en plaçant les moins sûrs au milieu. Il combine les deux premiers avantages." },
            { titre: "Ordre logique", t: "Quand les raisons dépendent les unes des autres (une chaîne), l'ordre est imposé : on ne peut invoquer le résultat avant de l'avoir établi." },
            { titre: "Objection d'abord", t: "Quand l'auditoire en a une en tête qui l'empêcherait d'écouter le reste, on la traite d'entrée. Sinon, on la place après les arguments." },
          ],
        },
        {
          b: "p",
          t: "Deux autres choix portent sur la place de la thèse : l'ordre **progressif** (les raisons d'abord, la conclusion à la fin) et l'ordre **régressif** (la thèse d'abord, puis les raisons) . Le second convient aux textes courts et aux lecteurs qui veulent savoir où on les mène ; le premier, à un auditoire qu'une thèse trop nette braquerait.",
        },
        {
          b: "piege",
          titre: "l'effet de dilution",
          t: "Ajouter des raisons n'est pas toujours un gain : une raison faible placée à côté d'une raison forte peut **jeter le doute** sur l'ensemble, comme une preuve douteuse dans un dossier solide. Une règle utile : n'inclure une raison que si elle apporte quelque chose que les autres n'apportent pas, **et** si elle résisterait seule à une objection sérieuse. On retrouve la différence entre raisons liées et raisons convergentes (voir « La structure d'un argument ») : les liées doivent toutes figurer ; parmi les convergentes, on choisit.",
        },
        {
          b: "h",
          t: "Schématiser un raisonnement",
        },
        {
          b: "p",
          t: "Un texte argumentatif mélange raisons, objections, exemples, reprises. **Schématiser** consiste à en extraire le squelette logique : quels énoncés soutiennent lesquels. Les structures (en série, convergente, liée, divergente) sont décrites au chapitre « La structure d'un argument » ; on ne les redéfinit pas, on les emploie pour dessiner.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Trouver la conclusion finale** (souvent annoncée par « donc », « c'est pourquoi », ou au début par « il faut que »).",
            "**Numéroter** chaque énoncé du texte, en séparant les phrases qui en contiennent plusieurs, et en ignorant le style (reprises, transitions, exemples d'illustration).",
            "**Relier** : pour chaque énoncé, demande-toi « à quoi sert-il ? ». Il soutient un autre énoncé, s'y oppose, ou n'a pas de fonction (à écarter).",
            "**Marquer les liaisons** : des raisons qui ne soutiennent qu'ensemble se notent avec un « + » ; des raisons indépendantes se notent chacune à part (test du retrait).",
            "**Ajouter les implicites** entre parenthèses, avec une lettre ou un numéro, une fois rétablis.",
            "**Contrôler** : tout énoncé a-t-il une fonction ? La conclusion est-elle soutenue ? Une objection est-elle laissée sans réponse ?",
          ],
        },
        {
          b: "ex",
          titre: "un texte et son schéma",
          t: [
            "« [1] La bibliothèque municipale doit rester ouverte le samedi. [2] Beaucoup d'étudiants ont un emploi en semaine et ne peuvent travailler qu'en fin de semaine. [3] Le samedi, aucune autre salle de travail n'est ouverte en ville. [4] La fréquentation du samedi a doublé en deux ans. [5] Certes, cette ouverture coûte cher en personnel. [6] Mais ce coût représente moins de deux pour cent du budget culturel. »",
            "**Schéma** : (2 + 3) soutiennent 1 **ensemble** (un besoin, plus l'absence d'alternative : retirer l'un vide l'autre) ; 4 soutient 1 **seul** (une raison indépendante : la demande) ; 5 s'oppose à 1 (objection du coût) ; 6 s'oppose à 5 (réponse : l'objection est neutralisée, la thèse demeure).",
            "On voit ce que le texte fait bien (deux raisons indépendantes, une objection traitée) et ce qu'il laisse nu : la prémisse (« le besoin des étudiants prime sur le coût ») qui relie 2 et 3 à 1 n'est pas dite.",
          ],
        },
        {
          b: "rem",
          titre: "ce que le schéma révèle",
          t: "Cinq défauts apparaissent au grand jour : une raison **orpheline** (qui ne soutient rien), une conclusion **sans soutien** (annoncée, jamais établie), un **saut** (de 2 à 1 sans pont), une **circularité** (la conclusion revient comme raison), une objection **sans réponse**. On les corrige avant de rédiger.",
        },
      ],
    },
    {
      id: "texte",
      titre: "Prévoir les objections, bâtir le texte",
      blocs: [
        {
          b: "h",
          t: "Anticiper les objections",
        },
        {
          b: "p",
          t: "Argumenter, c'est gérer un contre-discours, réel ou imaginé (voir « La structure d'un argument », le tournant dialectique). Celui qui construit un argument doit donc, avant d'écrire, **jouer son propre adversaire** : se demander où un esprit vif et de bonne foi attaquerait. La dialectique d'Aristote en avait fait un exercice réglé, à deux rôles (voir « Le jeu dialectique : questionneur et répondant » de la syllogistique).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contre la conclusion", t: "« Il existe une raison plus forte de penser le contraire. » Y en a-t-il ?" },
            { titre: "Contre une prémisse", t: "« Ce que tu avances est faux ou douteux. » Laquelle de mes raisons un lecteur refuserait-il ?" },
            { titre: "Contre le lien", t: "« Même si c'est vrai, cela ne mène pas là. » Quel cas fait échouer mon garant ?" },
            { titre: "Contre la suffisance", t: "« Ce n'est pas assez. » Quels cas ma thèse ne couvre-t-elle pas ? Quelle donnée manque-t-elle ?" },
            { titre: "Contre le coût", t: "« À quel prix ? » Si on me suit, que perd-on ? Quels effets indésirables ?" },
            { titre: "Contre l'alternative", t: "« Il existe mieux. » Que ferait-on autrement, et pourquoi n'est-ce pas préférable ?" },
          ],
        },
        {
          b: "p",
          t: "On procède en quatre temps. **Formuler** cinq objections de la manière la plus forte possible (c'est l'homme d'acier, par opposition à l'homme de paille). **Classer** : décisives (elles menaceraient la thèse), sérieuses (elles obligent à nuancer), mineures (une phrase suffit), hors sujet (on les laisse). **Décider** pour chacune : **absorber** (corriger la thèse ou ajouter une condition), **répondre** (par les techniques du chapitre « Réfuter et répondre aux objections »), ou **concéder** (assumer le coût). **Placer** enfin dans le texte, avant l'argument concerné ou dans une section de réponses.",
        },
        {
          b: "piege",
          titre: "choisir des objections faciles",
          t: "Une objection que l'on se donne pour la réfuter aisément est un homme de paille de plus. Le test : un adversaire sincère reconnaîtrait-il son objection dans ta formulation ? Une thèse qui a résisté à sa **meilleure** objection est plus solide qu'une thèse qui n'a jamais vu que des objections faibles.",
        },
        {
          b: "h",
          t: "Le plan d'un texte argumentatif",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Introduction", t: "Amener le sujet ; poser la **question** ; définir les termes clés ; annoncer la **thèse** (et, selon la longueur, le plan)." },
            { titre: "2. Les arguments", t: "Une raison par paragraphe : l'énoncer, l'étayer (appui), la **relier explicitement** à la thèse. Ordre choisi d'après le lecteur." },
            { titre: "3. Objections et réponses", t: "Les plus fortes, formulées honnêtement ; pour chacune, une réponse (voir le chapitre « Réfuter et répondre aux objections »)." },
            { titre: "4. Limites et concessions", t: "Ce que la thèse ne prétend pas ; ce qu'on accorde à l'adversaire et ce que cela coûte." },
            { titre: "5. Conclusion", t: "Résumer **sans recopier** ; dire la portée de la thèse, ce qu'elle implique, ce qu'elle laisse ouvert." },
          ],
        },
        {
          b: "ex",
          titre: "un paragraphe d'argument bien construit",
          t: [
            "« **Premier argument : l'égalité des chances.** *(raison)* Les familles ne disposent pas toutes d'un endroit calme ni d'un adulte disponible le soir. *(appui)* Les enquêtes menées dans l'établissement (à citer ici avec leurs chiffres) montrent d'importants écarts de conditions de travail à la maison. *(lien)* Or une école qui prétend à l'égalité ne peut exiger un travail dont la réussite dépend de ce qu'elle ne contrôle pas. *(retour à la thèse)* Les devoirs à la maison vont donc à l'encontre de son propre but. »",
            "Les quatre mouvements (raison, appui, lien, retour) font d'un paragraphe une **unité d'argument** qu'on peut lire, évaluer et attaquer séparément.",
          ],
        },
        {
          b: "rem",
          titre: "thèse, antithèse, synthèse",
          t: "Le plan « thèse – antithèse – synthèse » de la dissertation scolaire sert à **explorer** une question en confrontant des positions ; il est excellent à cette fin. Mais un texte qui doit **défendre** une position (une plaidoirie, un article d'opinion, une prise de position) a un autre but : il présente sa thèse d'emblée, et traite l'opposé comme une objection. Les deux plans ne se valent pas dans tous les cas : le piège est de produire un texte qui, à la fin, ne dit pas ce que son auteur pense.",
        },
        {
          b: "p",
          t: "Les parties classiques du discours (exorde, narration, division, confirmation, réfutation, péroraison) et leurs usages sont étudiés dans le chapitre « Persuader : rhétorique et nouvelle rhétorique ». La mise en forme de l'échange oral, avec ses rôles et ses coups permis, relève de « Débattre : l'art de la controverse ».",
        },
      ],
    },
    {
      id: "expose",
      titre: "Exposer par comparaison : positions rivales et ordre d'exposition",
      blocs: [
        {
          b: "p",
          t: "Quand une question admet plusieurs thèses sérieuses (une question de valeur, une interprétation, une théorie scientifique ou philosophique), un texte qui n'expose que la sienne n'est pas seulement incomplet : selon S. Panis, il est **inconsistant**. Cette section donne sa méthode d'exposé. Le critère de préférence qu'elle suppose (une position l'emporte quand elle résout au moins une partie des problèmes de ses rivales, sans qu'aucune ne résolve les siens) est étudié dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique ». Convention de Panis pour l'exposition : on n'expose dans le corps du texte que des **arguments** (y compris ceux des concurrents) et l'on renvoie l'histoire des idées aux notes ; la forme la plus adéquate est syllogistique, avec ses « si », ses « or » et ses « donc » apparents, pour refuser l'illusion de profondeur.",
        },
        {
          b: "h",
          t: "Quatre étapes",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Expliciter les prétentions émises** : dire ce qu'on prétend (un fait, une norme, un goût…), car on n'évalue pas une norme comme un fait (voir « De la question à la thèse »).",
            "**Présenter les positions concurrentes** et leurs problèmes, de préférence dans l'ordre d'un apprentissage (voir plus bas).",
            "**Montrer que la position défendue résout au moins une partie** de ces problèmes, et exposer ses arguments ostensifs.",
            "**Indiquer ses propres problèmes** et montrer qu'aucune rivale ne les résout : cela écarte le cas de deux positions équivalentes, que rien ne permettrait de départager.",
          ],
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → r"],
          conclusion: "r",
          legende: "Pourquoi l'étape 2 ? Un exposé qui ignore les rivales prétend soit ($p$) que sa thèse est la meilleure ou la vraie, soit ($q$) à rien, c'est-à-dire qu'il renonce à toute validité. Le premier cas contredit la finitude de nos connaissances (on ne connaît pas toutes les positions possibles) ; le second est un refus de défendre rationnellement ce qu'on avance, donc une contradiction entre ce qu'on fait et ce qu'on dit (contradiction performative). Dans les deux cas l'exposé est inconsistant ($r$). La forme ($p ∨ q$ se lit « $p$ ou $q$ », et $p → r$ « si $p$, alors $r$ ») est un dilemme valide ; la comparaison montre que la position n'est acceptable que parmi les positions connues, et non équivalente aux autres.",
        },
        {
          b: "ex",
          titre: "exposés défectueux, exposés consistants",
          t: [
            "Selon Panis, les *Éléments* d'Euclide, l'*Éthique* de Spinoza et le *Tractatus* de Wittgenstein exposent leurs axiomes sans examiner les rivales : leur manière est défectueuse. Les dialogues de Platon, les traités d'Aristote, les œuvres de Hegel ou d'Einstein examinent les concurrentes : leur manière est consistante.",
            "Précision capitale : cela ne préjuge pas du **contenu**. Une conclusion peut être juste et mal démontrée ; une autre, bien démontrée, peut être invalidée plus tard par des données nouvelles.",
          ],
        },
        {
          b: "rem",
          titre: "la comparaison fait partie de la preuve",
          t: "On objecte (Sfez, *Critique de la communication*) que décrire des théories ne prouve rien et n'est pas créer des concepts. Panis répond que, dans un contexte de finitude, justifier exige cette comparaison : elle est un élément indissociable de la preuve, non un travail d'historien ou de pédagogue (c'était déjà le rôle de la controverse et de la disputation scolastique). Habermas range d'ailleurs ses concurrents selon l'ordre d'un apprentissage plutôt que selon la chronologie : dans *L'intégration républicaine*, il examine Gibbard et Tugendhat (XXᵉ siècle) avant Kant.",
        },
        {
          b: "h",
          t: "Ordonner les positions",
        },
        {
          b: "p",
          t: "Exposer n'est pas juxtaposer. Le critère de préférence induit un **processus d'apprentissage** : on va de la position la plus naïve (dont les problèmes sont résolus par les autres, sans qu'elle résolve les leurs) à la plus élaborée. À chaque passage, on indique ce que la position suivante **conserve**, quels problèmes elle **résout**, quelles **insuffisances** lui restent. Le critère joue le rôle d'un lien entre positions, comme une règle de déduction : la déduction organise les propositions **à l'intérieur** d'une position ; la démonstration dialectique organise les positions **entre elles**.",
        },
        {
          b: "rem",
          titre: "présenter sa thèse d'abord",
          t: "On peut ouvrir par sa propre thèse et critiquer ensuite, pour la clarté ou l'effet rhétorique. Mais l'ordre **logique** reste le parcours d'apprentissage : chaque étape présuppose la précédente. Dire lequel on suit évite de faire passer un effet de style pour une preuve.",
        },
        {
          b: "def",
          titre: "trois niveaux de reconstruction",
          t: "Après l'exposé objectif des positions (ce que Granger appelle la *doxographie*), la dernière étape est de les agencer selon le critère de préférence : c'est la constitution de la preuve. Décrire un processus d'apprentissage exige une **reconstruction rationnelle diachronique** (réorganiser la succession réelle des positions en une succession idéale où chacune est un progrès). Elle s'appuie sur une **reconstruction factuelle synchronique** (comprendre justement chaque position) qui s'appuie elle-même sur une **reconstruction rationnelle synchronique** (reformuler idéalement chaque position). Au final, l'exposé est une suite de reconstructions rationnelles synchroniques rangées dans l'ordre d'un processus d'apprentissage.",
        },
        {
          b: "h",
          t: "Recenser les rivales, et choisir",
        },
        {
          b: "p",
          t: "Plus on confronte de positions, plus l'acceptation rationnelle est assurée et plus l'exposé est « scientifique », au sens de sérieux (par opposition à l'opinion). La première tâche est de **collecter** les concurrentes connues. Mais la recension est aussi **active** : on construit ou reconstruit des positions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La position officieuse", t: "La pratique d'un auteur suggère parfois une position différente de celle qu'il affiche. D'après Habermas, Weber affirme une raison de type moyens-fins tout en employant des concepts qui supposent aussi des valeurs et de la communication ; on en dit autant de Parsons (action et systèmes), de Marx, de Freud. Une discussion qui restitue seulement la pensée explicite ne suffit donc pas." },
            { titre: "Une théorie passée adaptée", t: "Une théorie qui traite d'autres problèmes devient, avec peu d'aménagements, une rivale pertinente : le *De anima* d'Aristote, lu comme théorie de l'action individuelle (c'est la lecture de Monique Canto-Sperber)." },
            { titre: "Un sujet inédit", t: "Si aucune rivale n'existe, produis-les toi-même. Même devant de nombreuses théories (les allergies), imaginer des rivales renforce la preuve : l'imagination intervient dans le contexte de **démonstration**, pas seulement de découverte (Popper parle d'invention, Feyerabend aussi)." },
          ],
        },
        {
          b: "piege",
          titre: "l'impasse du nombre infini de rivales",
          t: "Si la validité d'une thèse est d'être meilleure que toutes ses rivales, elle semble aussi inaccessible que la vérité universelle, puisque les rivales possibles sont infinies. Une simple maxime le montre : « il ne faut pas tuer » peut se fonder sur un commandement divin, sur la crainte d'un châtiment, sur le respect de soi, sur l'impératif catégorique de Kant, sur ce que suppose toute vie en commun, et la liste n'a pas de fin. Dewey (*Comment nous pensons*) en donne la version psychologique : trop peu d'alternatives donnent une conclusion pauvre, trop d'alternatives rendent le choix impossible. Réponse de Panis : le critère porte sur les positions **connues**, donc en nombre limité, et le texte doit l'annoncer. En pratique, on ne peut pourtant pas toutes les traiter (nul n'ajoute les présocratiques à un exposé de Feynman sur la lumière) : il faut **choisir**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les plus connues : insuffisant", t: "Avantage : le public peut juger les critiques. Mais la notoriété n'est pas la pertinence (la lobotomie préfrontale était très connue, et rejetée). Et être meilleur que les pires n'est pas être meilleur que toutes les autres : le « meilleur joueur d'échecs » qui bat l'idiot du village ne prouve rien." },
            { titre: "Les moins absurdes parmi les plus connues : insuffisant", t: "Même défaut (un échantillon de positions faibles), avec un soupçon de visée rhétorique : se ranger auprès de positions illustres, c'est parfois emprunter leur autorité." },
            { titre: "Les plus paradigmatiques : insuffisant", t: "On choisit la version la plus conséquente d'une famille de théories (Habermas prend le droit chez Luhmann comme version la plus conséquente d'une théorie qui marginalise le droit). Mais les positions extrêmes sont souvent caricaturales, donc faciles à réfuter." },
            { titre: "Le critère retenu par Panis", t: "Privilégier (a) les positions les **plus solides**, celles qui se rapprochent le plus du critère de préférence, et (b) celles qui peuvent le plus **remettre en cause** la supériorité de la position défendue, c'est-à-dire résoudre une partie de ses problèmes. Un adversaire qui pourrait combler un de tes défauts compte plus que dix adversaires que tu bats sans effort. Voir aussi « Débattre : l'art de la controverse » (écrire le meilleur plaidoyer de l'adversaire) et « Réfuter et répondre aux objections » (l'homme d'acier)." },
          ],
        },
        {
          b: "h",
          t: "Dire de qui l'on parle",
        },
        {
          b: "p",
          t: "Les interprétations divergentes (le *Théétète* de Platon, *Le Capital* de Marx) montrent qu'un texte se comprend difficilement. Deux conseils en découlent. D'abord, **définir ses termes par convention explicite** : on épargne ainsi au lecteur l'incertitude de l'interprétation. Ensuite, quand on compare des positions connues, se référer aux **interprétations existantes** (« Aristote interprété par X », « Aristote tel que je le comprends ») sans prétendre rendre compte de la position originale ou de l'intention de l'auteur. La rivale est alors une interprétation identifiée et assumée, non « ce que l'auteur a vraiment dit » : par exemple, plusieurs lectures (X, Y, la sienne) de la physique d'Aristote pour définir le mouvement. C'est une attitude « opportuniste » (se contenter des positions qu'on a sous la main), non de soumission aux textes ; la philologie reste utile pour dégager des positions nouvelles.",
        },
        {
          b: "p",
          t: "On compare donc des **positions**, non des auteurs : une position est un ensemble d'arguments qu'on peut reconstruire et discuter, quel que soit celui qui l'a soutenue. Panis l'applique à lui-même : pour exposer le critère de l'absence d'objection, dont Popper est le principal représentant, il ne part pas des textes de Popper, car leur théorie n'épuise peut-être pas ce critère ; en partir l'aurait obligé soit à mal défendre le critère (donc à mal le critiquer), soit à déformer Popper.",
        },
        {
          b: "def",
          titre: "choisir entre deux reconstructions",
          t: [
            "Pour choisir entre deux reconstructions d'une **même** position, on applique le critère de préférence à ses versions : la version *A*'' est meilleure que la version *A*' si elle résout tout ou partie des problèmes de *A*' sans que *A*' résolve un seul des siens. La tâche est sans fin en principe ; en pratique, on retient la meilleure version connue.",
            "Ne confonds pas cette reconstruction avec la démonstration dialectique. La reconstruction travaille sur **une** position et ses formulations, à prémisses identiques ; la démonstration dialectique hiérarchise **plusieurs** positions aux prémisses différentes, et ne garde de chacune que sa formulation idéale. Le détail, avec la règle voisine de Jürgen Mittelstraß, est au chapitre « Progrès, vérisimilitude et démonstration dialectique » du domaine « Philosophie des sciences » (espace « Philosophie »).",
          ],
        },
        {
          b: "ex",
          titre: "deux versions du « livre de 1950 »",
          t: [
            "Reprends l'argument « ce livre date de 1950, il est donc dépassé » (section « Ce qu'on ne dit pas : prémisses implicites et enthymème »). Version *A*' : « tout livre ancien est dépassé ». Version *A*'' : « dans une discipline qui progresse vite, un ouvrage de plus de soixante-dix ans est en général dépassé ».",
            "*A*' a un problème : les *Éléments* d'Euclide la démentent. *A*'' le résout, puisqu'elle limite la règle aux disciplines qui progressent vite. *A*' ne résout aucun problème de *A*'' : elle n'explique rien que *A*'' laisse sans réponse. Donc *A*'' est la meilleure reconstruction connue de cette position, jusqu'à ce qu'une version plus fine apparaisse.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Un exposé qui ne traite que sa propre thèse est inconsistant : il prétend à la vérité absolue ou à rien.",
            "Quatre étapes : prétentions, rivales et leurs problèmes, ce que la thèse résout, ses propres problèmes.",
            "On ordonne les positions du plus naïf au plus élaboré (processus d'apprentissage), non au hasard ni par simple chronologie.",
            "On choisit les rivales les plus solides et les plus menaçantes, non les plus célèbres ni les plus faibles ; on annonce qu'on ne traite que les positions connues.",
            "On compare des positions, non des auteurs ; entre deux reconstructions d'une même position, on garde celle qui résout des problèmes de l'autre sans que l'autre résolve aucun des siens.",
          ],
        },
      ],
    },
    {
      id: "methode",
      titre: "Une méthode, un cas, les erreurs",
      blocs: [
        {
          b: "h",
          t: "Dix étapes",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Poser la question** et dire de quelle espèce elle est (fait, définition, valeur, action).",
            "**Définir** les termes qui peuvent être pris en deux sens.",
            "**Formuler une thèse provisoire**, claire, précise, discutable ; écrire sa négation.",
            "**Chercher** des raisons pour **et contre**, avec les six manières de la section 2.",
            "**Trier** : garder, reformuler, écarter, avec les trois tests (acceptable, pertinente, suffisante ensemble).",
            "**Expliciter** les prémisses implicites des raisons gardées ; contrôler qu'on ne les caricature pas.",
            "**Choisir l'appui** de chaque raison d'après la question ; vérifier l'indépendance des appuis.",
            "**Ordonner** d'après le lecteur et la structure des raisons.",
            "**Anticiper** les objections les plus fortes ; décider d'absorber, de répondre ou de concéder.",
            "**Rédiger, puis schématiser le texte obtenu** : le squelette est-il celui qu'on voulait ? Relire en adversaire.",
          ],
        },
        {
          b: "p",
          t: "Ces dix étapes ne se suivent pas toujours en ligne droite : on revient souvent de la dixième à la troisième, car c'est en écrivant qu'on découvre qu'une thèse était trop large. Ce va-et-vient est normal ; ce qui ne l'est pas, c'est de n'avoir jamais revisité sa thèse.",
        },
        {
          b: "h",
          t: "Un cas : réparer un texte",
        },
        {
          b: "ex",
          titre: "le texte raté",
          t: [
            "« Les jeux vidéo, c'est mauvais. Tout le monde sait que les jeunes qui y jouent sont violents. D'ailleurs, un voisin m'a dit que son fils avait changé depuis qu'il y joue. Donc il faut les interdire. Ceux qui disent le contraire sont payés par l'industrie. »",
            "**Diagnostic.** (1) La thèse est vague (« mauvais ») et la conclusion d'une tout autre espèce (« interdire » : une action). (2) « Tout le monde sait » : aucun appui, acceptabilité nulle. (3) Une généralisation sans données (« les jeunes qui y jouent sont violents »). (4) Un seul cas anecdotique, sur la parole d'un tiers. (5) Un saut de la violence supposée à l'interdiction, par une prémisse tue (« ce qui rend violent doit être interdit »), qu'on n'a pas examinée. (6) L'objection n'est pas traitée mais disqualifiée par une attaque contre la personne (voir le chapitre « Les sophismes : les reconnaître, y répondre »).",
          ],
        },
        {
          b: "ex",
          titre: "le texte réparé",
          t: [
            "**Question** (d'action) : la loi doit-elle restreindre l'accès des mineurs à certains jeux vidéo ?",
            "**Thèse** : l'accès aux jeux classés pour adultes devrait être légalement interdit aux moins de seize ans.",
            "**Raisons.** (A) Principe de cohérence : la loi protège déjà les mineurs de contenus classés pour adultes dans d'autres médias ; rien de décisif ne justifie de traiter les jeux autrement (principe + précédent). (B) Des études sur l'exposition à des contenus violents existent ; leur lecture se fait avec les critères d'une relation causale, que l'on s'engage à exposer et à discuter (statistique, à étayer par des références précises).",
            "**Objection anticipée** : « une corrélation entre jeux et agressivité ne prouve pas que les jeux la causent » (cause commune, causalité inverse). **Réponse** : la thèse ne repose pas sur ce lien causal établi, mais sur le principe de précaution et de cohérence (A) ; elle ne vise que les jeux **classés** pour adultes.",
            "Le texte réparé est plus **modeste** (une mesure ciblée, non une interdiction générale) et plus **défendable** : c'est le prix, et le bénéfice, d'une thèse précise.",
          ],
        },
        {
          b: "h",
          t: "Les erreurs fréquentes de construction",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse floue ou truisme", t: "On ne sait pas quoi contester, ou personne ne contesterait. Remède : écrire la thèse contraire." },
            { titre: "Question et thèse de natures différentes", t: "On pose une question de valeur, on conclut sur une action. Remède : traiter les questions dans l'ordre et expliciter le principe qui relie." },
            { titre: "Saut de la raison à la conclusion", t: "Il manque un pont. Remède : rétablir la prémisse implicite et l'examiner." },
            { titre: "Prémisse tue jamais examinée", t: "Elle est fausse, ou seulement discutable, et c'est là que l'argument s'effondrerait. Remède : la dire, l'étayer." },
            { titre: "Empilement de raisons faibles", t: "On compte les raisons au lieu de les peser. Remède : n'en garder que d'indépendantes et de solides." },
            { titre: "Raisons qui répètent la thèse", t: "« Cet ouvrage est bon parce qu'il est excellent. » (voir le chapitre « Les sophismes : les reconnaître, y répondre ») Remède : chercher une raison qui ne soit pas la thèse reformulée." },
            { titre: "Équivoque", t: "Un mot change de sens en cours de route (« liberté », « nature »). Remède : le définir et s'y tenir." },
            { titre: "Objection fatale ignorée", t: "On ne mentionne que les objections faibles. Remède : écrire, puis traiter, la meilleure objection." },
            { titre: "Dissertation sans position", t: "On présente deux côtés sans dire lequel on tient. Remède : dire la thèse dès l'introduction et la tenir." },
            { titre: "Confondre expliquer et argumenter", t: "On donne la cause d'un fait déjà admis au lieu de justifier une thèse discutée (voir « La structure d'un argument »)." },
            { titre: "Contradiction interne", t: "Deux raisons s'excluent, ou la conclusion contredit une prémisse. Le schéma la rend visible." },
          ],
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
            "On construit un argument à partir d'une **question** nette (fait, définition, valeur, action) et d'une **thèse** claire, précise et discutable.",
            "On **cherche** des raisons avec des questions, pour **et contre**, puis on les **trie** (acceptable, pertinente, suffisantes ensemble).",
            "On **rétablit** les prémisses implicites sans caricaturer (suffisantes, les plus faibles plausibles, fidèles) et l'on explicite d'abord ce qui est contestable.",
            "On choisit l'**appui** d'après la question ; on ordonne d'après le lecteur et la structure ; on **schématise** pour voir ce que le texte fait vraiment.",
            "On **anticipe** les objections les plus fortes et l'on décide de les absorber, d'y répondre ou de les concéder ; le texte comporte arguments, objections et réponses, limites, conclusion.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Chapitre « Évaluer un argument »", t: "Une fois l'argument construit, comment dire s'il est bon : validité, solidité, force ; acceptabilité, pertinence, suffisance ; chaque type d'appui évalué avec ses critères." },
            { titre: "Chapitre « Réfuter et répondre aux objections »", t: "Le revers de la construction : contre-exemple, absurde, distinction, charge de la preuve, charité, et la manière de répondre à une objection." },
            { titre: "Chapitre « Les schémas d'argumentation, un par un »", t: "Pour chaque appui, ses prémisses types et ses questions critiques." },
            { titre: "Chapitre « Persuader : rhétorique et nouvelle rhétorique »", t: "Les parties du discours, l'auditoire, l'art de l'ordre." },
            { titre: "Chapitre « Débattre : l'art de la controverse »", t: "Mener l'argument dans un échange réel, avec des règles." },
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("c1", 1, ["question"], "« Faut-il instaurer un impôt sur les successions ? » est d'abord une question :", [
      o("d'action : elle demande ce qu'il faut faire.", "« Faut-il instaurer » porte sur une décision à prendre. Elle appellera ensuite des faits et des valeurs, mais sa nature est l'action.", true),
      o("de fait : elle demande si quelque chose a eu lieu.", "Aucun fait passé n'est en jeu ; on s'interroge sur une mesure à adopter ou non."),
      o("de définition : elle demande ce que signifie un mot.", "Les mots sont clairs : on ne discute pas du sens de « impôt » ou de « succession »."),
    ]),
    vf("c2", 1, ["these"], "« Le mois de janvier compte trente et un jours » est une bonne thèse pour un texte argumentatif.", false, "C'est un constat qu'on vérifie dans un calendrier : personne de raisonnable ne soutient le contraire. Une thèse doit être **discutable**."),
    qcm("c3", 1, ["these"], "Laquelle de ces formulations est une thèse claire, précise et discutable ?", [
      o("« Le collège devrait enseigner les bases de la programmation dès la quatrième. »", "Elle dit quoi, par qui, à quel moment ; et des personnes de bonne foi la contesteraient (programme chargé, priorités autres).", true),
      o("« Le numérique. »", "C'est un sujet, pas une thèse : aucune affirmation, donc rien à défendre ni à contester."),
      o("« Beaucoup de gens ont des avis différents sur l'école. »", "C'est un constat que personne ne nie : elle n'est pas discutable, et elle ne répond à aucune question."),
    ]),
    vf("c4", 1, ["implicite"], "Une prémisse implicite est un énoncé dont l'argument dépend sans qu'il soit écrit.", true, "C'est la définition : l'argument n'est correct (ou seulement convaincant) qu'à condition de la supposer, mais l'auteur ne la dit pas."),
    qcm("c5", 1, ["appuis"], "« Selon une enquête menée auprès de 5 000 foyers, 70 % de ceux qui ont isolé leur toit ont vu baisser leur facture de chauffage. » Quel type d'appui est employé ?", [
      o("Une statistique.", "Une donnée chiffrée tirée d'un échantillon : c'est le type d'appui statistique, dont on contrôlera l'échantillon et la comparaison.", true),
      o("Une analogie.", "Aucun cas n'est comparé à un autre cas semblable."),
      o("Une définition.", "On ne cherche pas à dire ce qu'est un toit isolé, mais à rapporter un résultat."),
    ]),
    vf("c6", 1, ["ordre"], "L'ordre « nestorien » place les raisons fortes au début et à la fin, et les plus faibles au milieu.", true, "C'est son principe : on bénéficie de l'attaque et de la fin, deux moments où l'attention est la plus vive, et l'on noie les raisons moins sûres entre les deux."),
    qcm("c7", 1, ["plan"], "Un texte comporte une introduction avec thèse, trois arguments et une conclusion. Quelle partie lui manque pour être complet ?", [
      o("Les objections et leurs réponses.", "Un texte argumentatif solide prévoit les objections les plus fortes et y répond ; sans elles, la thèse n'a pas été mise à l'épreuve.", true),
      o("Une seconde conclusion.", "Une conclusion suffit ; en ajouter une ne renforce pas la thèse."),
      o("Une définition du mot « argument ».", "Ce qu'il faut définir, ce sont les termes de la thèse, non le vocabulaire de l'argumentation."),
    ]),
    qcm("c8", 2, ["question", "these"], "« Faut-il supprimer cette taxe, qui est injuste et inefficace ? » Quel est le défaut principal de la question ?", [
      o("Elle mêle plusieurs questions (valeur, fait, action) et en présuppose deux.", "Il faudrait traiter séparément « est-elle injuste ? », « est-elle inefficace ? », « faut-il la supprimer ? » ; la formulation donne en prime les deux premières comme acquises.", true),
      o("Elle est trop courte pour être discutée.", "La longueur n'est pas le défaut : c'est le mélange et le présupposé."),
      o("Elle n'est pas ouverte : tout le monde répondrait oui.", "Rien ne le dit ; beaucoup contesteraient précisément les présupposés."),
    ]),
    {
      id: "c9",
      niveau: 2,
      notions: ["implicite", "retrouver"],
      type: "validite",
      consigne: "Argument : « Il a plu (p) ; donc la route est mouillée (q). » Est-il valide tel qu'il est écrit ?",
      premisses: ["p"],
      conclusion: "q",
      explication: "Tel quel, l'argument est un enthymème : il lui manque le pont « s'il a plu, la route est mouillée ». Rien dans la forme ne lie $p$ à $q$.",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["retrouver"],
      type: "validite",
      consigne: "On rétablit la prémisse manquante de l'exercice précédent : « s'il a plu (p), la route est mouillée (q) ». L'argument complet est-il valide ?",
      premisses: ["p", "p → q"],
      conclusion: "q",
      explication: "Avec le pont rétabli, c'est un modus ponens, valide. Mais la validité ne règle rien : il reste à juger si la prémisse rétablie est acceptable (une route couverte, ou une pluie très brève, la rendrait fausse).",
    },
    qcm("c11", 2, ["retrouver"], "« Ce film est un film d'auteur : il est donc ennuyeux. » Quelle reconstruction de la prémisse tue est à la fois charitable et utile ?", [
      o("« Un film d'auteur est en général lent et peu spectaculaire, et ce qui est lent et peu spectaculaire ennuie la plupart des spectateurs. »", "Elle est suffisante, plausible, défaisable (« en général », « la plupart ») et elle montre où discuter : la lenteur ennuie-t-elle ? les films d'auteur sont-ils lents ?", true),
      o("« Tous les films d'auteur sont ennuyeux. »", "C'est une caricature : trop forte, elle est fausse pour beaucoup de gens, donc facile à abattre, mais ce n'est pas ce que l'auteur voulait dire."),
      o("« Si ce film est un film d'auteur, il est ennuyeux. »", "C'est le pont minimal : il rend l'argument valide en le répétant, sans rien dire sur ce qui relie le fait à la conclusion."),
    ]),
    vf("c12", 2, ["choix-appui"], "Pour établir une conclusion sur ce qu'il faut faire, des faits suffisent : un principe ou une valeur est inutile.", false, "Des faits seuls ne disent pas ce qu'on doit faire : il faut au moins une valeur ou un principe (réduire la pollution mérite d'être payé, etc.), souvent tu, parfois contesté."),
    qcm("c13", 2, ["appuis"], "Que peut établir **un seul** cas bien choisi ?", [
      o("Qu'une chose est possible, ou qu'une généralisation universelle est fausse.", "Un cas d'existence suffit pour montrer une possibilité ; un seul contre-exemple suffit pour réfuter « tous les A sont B ».", true),
      o("Qu'une règle générale est vraie.", "Un cas n'établit pas une règle : il peut être atypique."),
      o("Qu'une statistique est correcte.", "Une statistique porte sur un ensemble ; un cas ne la confirme ni ne l'infirme."),
    ]),
    {
      id: "c14",
      niveau: 2,
      notions: ["these", "implicite"],
      type: "formaliser",
      phrase: "Il faut planter des arbres seulement si cela rafraîchit les rues et ne coûte pas trop cher.",
      dictionnaire: { p: "il faut planter des arbres", q: "cela rafraîchit les rues", r: "cela coûte trop cher" },
      attendue: "p → (q ∧ ¬r)",
      explication: "« Seulement si » exprime une condition nécessaire : planter n'est justifié que si les deux conditions sont réunies. Une thèse précise se reconnaît à ses conditions explicites.",
    },
    qcm("c15", 3, ["raisons"], "Pour la thèse « Supprimons les devoirs à la maison », la raison « les enfants n'aiment pas les devoirs » est :", [
      o("faiblement pertinente : ce qui déplaît n'est pas pour autant inutile ou nuisible.", "Elle ne distingue pas la préférence du bien éducatif ; reformulée en « ils fatiguent au point de nuire à l'apprentissage », elle deviendrait vérifiable et plus pertinente.", true),
      o("fausse : les enfants adorent les devoirs.", "Rien ne l'établit ; le défaut n'est pas la fausseté, mais le manque de lien avec la thèse."),
      o("circulaire : elle répète la thèse.", "Elle ne la répète pas : elle avance un fait (une préférence) qu'elle juge pertinent."),
    ]),
    vf("c16", 3, ["raisons"], "Chercher des raisons contre sa propre thèse est du temps perdu : il suffit d'avoir de bonnes raisons pour elle.", false, "C'est l'antidote au biais de confirmation, et la source des objections qu'il faudra traiter. Une thèse qu'on n'a pas essayé de réfuter n'a pas été testée."),
    qcm("c17", 3, ["choix-appui"], "« Que s'est-il passé dans cette salle hier soir ? » Quels appuis sont les plus appropriés ?", [
      o("Des témoignages recoupés, des traces matérielles, et la recherche de la meilleure explication de l'ensemble.", "C'est une question de fait passé : on remonte aux faits par ce qui en subsiste et par ceux qui les ont vus.", true),
      o("Un principe moral général.", "Un principe dit ce qui est juste, non ce qui s'est passé."),
      o("Une définition du mot « salle ».", "Le désaccord ne porte pas sur le sens d'un mot."),
    ]),
    vf("c18", 3, ["ordre"], "Plus on aligne de raisons, même faibles, plus la thèse est solide : le nombre fait la force.", false, "Une raison faible placée à côté d'une raison forte peut discréditer l'ensemble (effet de dilution). On pèse les raisons, on ne les compte pas."),
    qcm("c19", 3, ["schematiser"], "« Ce restaurant est excellent : la cuisine y est fine, et deux guides le recommandent. » Quelle structure ?", [
      o("Convergente : deux raisons indépendantes soutiennent la même conclusion.", "En retirant l'une, l'autre soutient encore la conclusion (test du retrait) : elles ne sont pas liées.", true),
      o("Liée : aucune des raisons ne soutient la conclusion sans l'autre.", "Si les guides disparaissaient, la finesse de la cuisine garderait sa valeur, et inversement."),
      o("En série : la première raison soutient la seconde.", "La finesse de la cuisine ne soutient pas la recommandation des guides, ni l'inverse."),
    ]),
    nb("c20", 3, ["schematiser"], "« [1] Il faut rouvrir la piscine. [2] Elle sert à l'apprentissage de la natation des écoliers. [3] Sa fermeture coûte plus cher que sa réparation. [4] Certes, la réparation est longue. [5] Mais l'attente reste moins coûteuse que la fermeture. » Combien d'énoncés sont des raisons soutenant directement [1] ?", 2, "[2] et [3] soutiennent directement [1]. [4] est une objection à [1], et [5] une réponse à [4] : ni l'un ni l'autre ne soutient [1]."),
    vf("c21", 3, ["retrouver"], "Une prémisse rétablie doit être la plus forte possible, afin que l'argument soit valide à coup sûr.", false, "Plus la prémisse est forte, plus elle est contestable et plus elle risque de caricaturer l'auteur. On cherche la **plus faible plausible** qui rende l'inférence correcte."),
    qcm("c22", 3, ["objections"], "Quelle objection faut-il traiter en priorité dans un texte ?", [
      o("La plus forte, formulée comme son meilleur défenseur la formulerait.", "Une thèse qui résiste à sa meilleure objection est la plus solide ; traiter seulement les faibles revient à se donner des hommes de paille.", true),
      o("La plus faible, qu'on réfute en une phrase.", "C'est la tentation de l'homme de paille : elle donne l'illusion d'avoir répondu."),
      o("Aucune : mentionner une objection la renforce.", "L'ignorer ne la fait pas disparaître : le lecteur la formulera lui-même, et le texte aura l'air de l'avoir esquivée."),
    ]),
    qcm("c23", 3, ["appuis", "choix-appui"], "« Il faut refuser cette mesure : dans le pays voisin, elle a échoué. » Quel est le type d'appui, et quelle question faut-il poser d'abord ?", [
      o("Une analogie (ou un cas) : les deux pays sont-ils semblables sur les points qui comptent ?", "On transpose un résultat d'un cas à un autre ; sa force dépend des ressemblances pertinentes et des différences décisives.", true),
      o("Une déduction : la mesure est-elle valide ?", "Il n'y a pas de principe général dont on tire la conclusion par un pas valide."),
      o("Une définition : qu'appelle-t-on « échec » ?", "La question de définition peut se poser, mais l'appui est l'analogie : la définition de « échec » n'en est qu'un élément."),
    ]),
    qcm("c24", 4, ["implicite", "retrouver"], "« Le monde a un commencement ; donc il a une cause. » Que fait la reconstruction de la prémisse tue (« tout ce qui commence à exister a une cause ») ?", [
      o("Elle localise le désaccord (prémisse causale, commencement du monde, passage à une cause particulière) sans le trancher.", "Reconstruire montre sur quoi portent les discussions ; leur issue se juge ensuite avec les critères d'évaluation, quel que soit le camp.", true),
      o("Elle prouve que l'argument est invalide.", "Avec la prémisse rétablie, l'argument est valide ; la question est celle de sa correction."),
      o("Elle prouve que sa conclusion est vraie.", "Rétablir une prémisse ne la rend pas vraie : il faut encore l'établir."),
    ]),
    vf("c25", 4, ["choix-appui"], "Pour interpréter une règle de droit, le seul argument admissible est son sens littéral.", false, "Les juristes alignent aussi le contexte, la cohérence avec le reste du texte, le but poursuivi, l'intention du législateur. Le sens littéral est un argument parmi d'autres, et ceux-ci peuvent le contredire."),
    qcm("c26", 4, ["plan"], "Un texte présente une thèse, puis une antithèse, puis une « synthèse » qui ne dit pas laquelle des deux positions l'auteur tient. Que peut-on en dire ?", [
      o("Il explore la question, ce qui est utile à la réflexion, mais il ne défend pas une thèse : ce n'est pas un texte argumentatif au sens strict.", "Le plan dialectique sert à confronter des positions ; un texte qui doit défendre une position annonce sa thèse et traite l'opposé comme objection.", true),
      o("C'est le meilleur plan pour tout texte argumentatif.", "Il convient à l'exploration, mais il peut laisser le lecteur sans position claire à examiner."),
      o("C'est un sophisme formel.", "Un plan n'est pas un argument : il ne peut être ni valide ni invalide."),
    ]),
    nb("c27", 4, ["schematiser"], "Une conclusion est soutenue par deux groupes de raisons indépendants (convergents). Le premier groupe comporte trois prémisses liées ; le second, deux prémisses liées. Combien d'énoncés faut-il au minimum contester avec succès pour que la conclusion ne soit plus soutenue du tout ?", 2, "Dans un groupe de prémisses liées, en faire tomber une suffit à ruiner le groupe. Deux groupes convergents : il faut en ruiner **chacun**, donc au moins un énoncé dans chaque groupe, soit 2 en tout."),
    qcm("c28", 4, ["methode"], "Dans la méthode en dix étapes, que fait-on juste après avoir trié les raisons ?", [
      o("On explicite les prémisses implicites des raisons gardées.", "On ne peut choisir l'appui ni ordonner correctement des raisons dont on ignore sur quoi elles reposent : l'explicitation précède ces choix.", true),
      o("On rédige tout de suite le texte final.", "La rédaction vient à la fin, après l'ordre et les objections."),
      o("On écarte toutes les objections pour ne pas affaiblir le texte.", "Les objections se traitent au contraire à l'étape 9, après l'ordre."),
    ]),
    qcm("c29", 4, ["erreurs"], "« Ce film est le meilleur de l'année, car aucun autre n'est aussi bon. » Quelle erreur de construction ?", [
      o("La raison répète la thèse en d'autres termes.", "« Aucun autre n'est aussi bon » dit la même chose que « le meilleur » : la raison ne donne aucun appui indépendant (voir « Les sophismes : les reconnaître, y répondre »).", true),
      o("La thèse n'est pas discutable.", "Elle l'est : on peut préférer un autre film."),
      o("Il manque une objection.", "Le défaut est plus grave : il n'y a pas de raison, seulement une reformulation."),
    ]),
    vf("c30", 4, ["objections"], "Face à une objection sérieuse qu'on ne peut pas réfuter, il est parfois plus honnête de nuancer sa thèse que de la maintenir telle quelle.", true, "C'est l'option « absorber » : corriger la thèse ou ajouter une condition. Elle rend la thèse moins large mais plus solide, et témoigne de l'honnêteté de celui qui la défend."),
    qcm("c31", 5, ["retrouver", "implicite"], "Marie dit : « On ne peut pas faire confiance à ce journal : il a été racheté par un milliardaire. » Quelle reconstruction de la prémisse tue est la meilleure ?", [
      o("« La propriété d'un média par une personne qui a des intérêts à défendre fait peser un risque de partialité sur ces intérêts ; ce risque justifie de recouper l'information avant de la croire. »", "Plausible, défaisable, fidèle à l'intuition de Marie. Elle précise qu'il s'agit d'un risque, et que la conclusion (ne pas faire confiance) devient « recouper » : la reconstruction peut ajuster la force de la conclusion.", true),
      o("« Tout média appartenant à un milliardaire ment. »", "Caricature : fausse en général, donc facile à abattre ; ce n'est pas ce que dit Marie."),
      o("« Si ce journal a été racheté par un milliardaire, alors on ne peut pas lui faire confiance. »", "Pont minimal : valide, mais vide, car elle répète l'argument sans montrer ce qui relie le rachat à la défiance."),
    ]),
    qcm("c32", 5, ["ordre"], "Votre lecteur est pressé et sceptique. Vous avez une raison très forte et deux raisons moyennes. Quel ordre est le plus adapté ?", [
      o("Décroissant : la raison très forte d'abord, pour l'accrocher.", "Un lecteur sceptique et pressé risque de décrocher avant la fin : l'ordre croissant ferait attendre la meilleure raison trop longtemps.", true),
      o("Croissant : on garde la meilleure pour la fin.", "Il convient à un lecteur patient et favorable ; ici, on risque de ne jamais la lui présenter."),
      o("Peu importe : l'ordre n'a aucun effet.", "L'ordre est un moyen d'argumenter ; il dépend de l'auditoire."),
    ]),
    qcm("c33", 5, ["methode", "erreurs"], "Thèse : « La culture, c'est important. » Raisons : « Tout le monde le dit », « Les musées sont beaux », « Sans culture, la société s'effondre ». Quelle réparation faut-il faire en premier ?", [
      o("Préciser la thèse : sans thèse claire, précise et discutable, on ne peut ni trier ni juger les raisons.", "Toute la suite en dépend : de quelle culture parle-t-on, pour qui, de quelle importance ? Ensuite seulement on triera les raisons (la première est vide, la deuxième hors sujet, la troisième à étayer).", true),
      o("Ajouter dix raisons de plus.", "Accumuler sans thèse précise multiplie les défauts : la dilution guette."),
      o("Changer l'ordre des raisons.", "L'ordre ne répare ni la thèse, ni les raisons, ni les liens."),
    ]),
    qcm("c34", 5, ["question", "methode"], "Pour traiter « Faut-il interdire la chasse à courre ? », quel est l'ordre raisonnable des sous-questions ?", [
      o("D'abord les faits (ce qu'est cette pratique, ses effets), puis la valeur (ce qui est moralement en jeu), puis l'action (interdire ou non, et comment).", "Les faits précèdent les valeurs, qui précèdent l'action : on ne peut juger de ce qu'il faut faire sans savoir ce qui se passe ni ce qui importe.", true),
      o("D'abord l'action, les faits ensuite.", "Conclure d'abord sur l'action et chercher les raisons ensuite est précisément le piège de la rationalisation."),
      o("Seulement la valeur : les faits ne comptent pas.", "Une question d'action exige les faits ; sans eux, on argumente dans le vide."),
    ]),
    vf("c35", 2, ["raisons"], "Selon Mercier et Sperber, nous jugeons avec la même sévérité nos propres justifications et celles des autres.", false, "Ils décrivent deux tâches opposées : produire nos justifications sans trop d'exigence sur leur qualité, et détecter les mauvaises justifications d'autrui. Nous sommes avocats indulgents de nos raisons et juges sévères de celles des autres."),
    qcm("c36", 1, ["pretentions"], "On veut établir qu'une loi est **juste**. Quel type de raison convient à cette prétention ?", [
      o("Des principes, des cas-tests et la cohérence avec d'autres cas semblables.", "Une thèse sur la justesse est une prétention normative : on la juge à des principes et à des cas, non à des mesures.", true),
      o("Un sondage montrant que la plupart des gens l'appliquent.", "Un sondage renseigne sur ce que les gens font ou pensent ; il ne dit pas ce qui est juste. C'est une erreur de catégorie."),
      o("Un relevé d'observations du nombre d'infractions commises.", "Les infractions sont des faits : utiles pour juger des effets de la loi, mais ils ne tranchent pas à eux seuls la question de sa justesse."),
    ]),
    vf("c37", 2, ["pretentions"], "Un principe moral suffit à établir qu'un fait a eu lieu.", false, "Un fait se prouve par des observations, des témoignages, des traces ; un principe moral dit ce qui est dû, non ce qui s'est passé. Les juger l'un par l'autre est une erreur de catégorie argumentative."),
    qcm("c38", 3, ["pretentions"], "Dans la méthode de Panis en trois temps, quelle est la **première** question ?", [
      o("À quoi la thèse prétend-elle (quel type de validité) ?", "C'est le préalable : sans lui, on ne sait pas quels critères et quelle justification conviennent.", true),
      o("Quelle justification ou quelle critique convient ?", "C'est la troisième question : elle suppose qu'on ait déterminé la prétention puis les critères."),
      o("Combien de rivales faut-il exposer ?", "La question du nombre de rivales relève de la méthode d'exposé, pas de l'identification de la prétention."),
    ]),
    qcm("c39", 4, ["pretentions"], "« Mentir est toujours mal, car 90 % des gens le pensent. » Quel défaut de construction apparaît d'abord ?", [
      o("Une erreur de catégorie : on étaye une prétention normative par un fait d'opinion.", "Que beaucoup de gens pensent ainsi est un fait sur les opinions ; il ne montre pas que la thèse est juste. Il faudrait des principes, des cas-tests, des conséquences.", true),
      o("La thèse n'est pas discutable.", "Elle l'est : certains défendent qu'il est parfois permis de mentir."),
      o("La thèse est trop précise.", "Au contraire, « toujours » la rend très large ; mais le défaut décisif porte sur la raison avancée."),
    ]),
    qcm("c40", 2, ["enquete"], "Selon la double sélection, que fait-on en **premier** pour trouver des arguments ?", [
      o("On réunit les propositions admises sur le sujet.", "L'enquête fournit la matière ; ensuite, on choisit, avec un lieu, celles qui portent contre la thèse visée.", true),
      o("On choisit le lieu à appliquer.", "Le lieu est un moule : sans matière recueillie, il n'a rien à saisir."),
      o("On rédige le plan du texte.", "La rédaction vient bien après la recherche et le tri."),
    ]),
    vf("c41", 3, ["enquete"], "Une bonne méthode des lieux permet de discuter de n'importe quel sujet sans le connaître.", false, "C'est l'illusion de la méthode universelle : sans données sur le sujet, le lieu ne prouve rien, car il n'a pas de contenu. Le recueil des données est le présupposé de l'argumentation."),
    qcm("c42", 3, ["enquete"], "Comment classer les propositions recueillies sur un sujet ?", [
      o("D'après l'usage qu'on en fera : par problème et genre de problème, en notant qui admet quoi.", "Le classement est régi par la fin poursuivie, et chaque proposition doit porter la mention de son autorité (tous, la plupart, tel sage).", true),
      o("Par ordre alphabétique, pour les retrouver aisément.", "L'ordre alphabétique ne dit rien de l'usage ; il ne sert pas l'argumentation."),
      o("Dans l'ordre où on les a lues.", "C'est un ordre accidentel : on retrouve mal ce qui suit un ordre sans rapport avec l'usage."),
    ]),
    qcm("c43", 4, ["enquete"], "Dans la fiche d'enquête, à quoi sert la rubrique « ce qui ne peut pas appartenir à la chose » ?", [
      o("À trouver les raisons de nier : ce qui lui est incompatible permet des conclusions négatives.", "C'est l'intérêt de cette rubrique : sans elle, on n'aurait que des raisons d'affirmer.", true),
      o("À lister ses conséquents.", "Les conséquents forment la deuxième rubrique, non la quatrième."),
      o("À remplacer la définition.", "Elle complète la définition, ne la remplace pas."),
    ]),
    qcm("c44", 4, ["enquete"], "Dans « Aristote parle des instruments par des verbes (obtenir, choisir) », que faut-il en retenir ?", [
      o("L'instrument est d'abord une opération de choix, qui exige de discerner les endoxes et leur degré.", "On choisit des propositions admises et l'on juge à quel degré elles le sont : un acte avant d'être un objet.", true),
      o("L'instrument est le syllogisme lui-même.", "Dans le langage scolastique, oui ; mais le premier instrument dialectique d'Aristote est autre chose : la sélection de la matière."),
      o("L'instrument est la liste alphabétique des lieux.", "Le répertoire écrit n'est que le quatrième sens, le plus dérivé."),
    ]),
    qcm("c45", 2, ["expose"], "Dans la méthode en quatre étapes, la **dernière** étape consiste à :", [
      o("indiquer ses propres problèmes et montrer qu'aucune rivale ne les résout.", "Cela écarte le cas de deux positions équivalentes, indécidables.", true),
      o("réfuter toutes les rivales sans exception.", "On ne vise pas à réfuter toutes les rivales ; on montre que la position défendue résout une partie de leurs problèmes sans être elle-même résolue par elles."),
      o("résumer la thèse sans la comparer.", "Un exposé sans comparaison est justement celui que la méthode corrige."),
    ]),
    {
      id: "c46",
      niveau: 3,
      notions: ["expose"],
      type: "validite",
      consigne: "Un exposé qui ignore les rivales prétend soit à la vérité absolue de sa thèse ($p$), soit à rien ($q$) ; le premier cas rend l'exposé inconsistant ($r$) ; le second aussi. En déduit-on que l'exposé est inconsistant ($r$) ?",
      premisses: ["p ∨ q", "p → r", "q → r"],
      conclusion: "r",
      explication: "C'est un dilemme constructif, valide : la disjonction est exhaustive et chaque branche mène à $r$. Reste à juger la vérité des prémisses (la finitude des connaissances, la contradiction performative du refus de défendre).",
    },
    vf("c47", 4, ["expose"], "Un exposé qui ne présente que sa propre position évite l'inconsistance, car il n'affirme pas qu'elle est la meilleure.", false, "Selon Panis, ne traiter que sa position revient à prétendre qu'elle est la meilleure ou la vraie (contraire à la finitude), ou à renoncer à toute validité (contradiction performative). Dans les deux cas l'exposé est inconsistant."),
    qcm("c48", 3, ["expose"], "Selon l'ordre d'apprentissage, par quelle position commence-t-on ?", [
      o("La plus naïve : ses problèmes sont résolus par les autres sans qu'elle résolve les leurs.", "L'exposé va du plus naïf au plus élaboré ; à chaque passage on dit ce qui est conservé, résolu, resté insuffisant.", true),
      o("La plus célèbre, quelle que soit sa solidité.", "La notoriété n'est pas un critère d'ordre ni de pertinence."),
      o("La plus ancienne : l'ordre est toujours chronologique.", "Une position récente peut être la plus naïve et une position ancienne la plus élaborée : l'ordre est celui d'un apprentissage, non du calendrier."),
    ]),
    qcm("c49", 3, ["rivales"], "Quel critère de choix des rivales préconise Panis ?", [
      o("Les plus solides et celles qui menacent le plus la thèse défendue.", "Elles sont les seules à pouvoir remettre en cause la supériorité de la position : un adversaire qui comblerait un de tes défauts compte plus que dix adversaires faibles.", true),
      o("Les plus célèbres, pour que le public juge.", "La notoriété n'est pas la pertinence : la lobotomie préfrontale était connue et rejetée."),
      o("Les plus faibles, pour gagner sûrement.", "Vaincre les pires ne prouve pas qu'on est meilleur que toutes les autres."),
    ]),
    vf("c50", 4, ["rivales"], "Battre les rivales les plus faibles démontre la supériorité de sa thèse.", false, "Être meilleur que les pires n'est pas être meilleur que toutes les autres : le « meilleur joueur d'échecs » qui bat l'idiot du village ne prouve rien. On doit mesurer sa thèse aux rivales solides."),
    qcm("c51", 5, ["rivales", "expose"], "Tu défends une thèse. Deux rivales : A, très célèbre mais caricaturale ; B, peu connue, mais elle résout un de tes problèmes sans en avoir les siens. Laquelle faut-il traiter en priorité, et pourquoi ?", [
      o("B : elle menace la supériorité de ta thèse, et l'écarter est indispensable à la comparaison.", "Le critère de sélection est la solidité et le pouvoir de remettre en cause ta position, pas la notoriété. A reste à mentionner brièvement si le public l'attend.", true),
      o("A : sa célébrité garantit que le lecteur la connaît.", "La célébrité n'est pas pertinence ; une rivale caricaturale se réfute vite sans rien montrer."),
      o("Aucune des deux : il suffit d'exposer sa thèse.", "Cela rend l'exposé inconsistant, selon la méthode de comparaison."),
    ]),
    qcm("c52", 5, ["rivales"], "Un auteur affirme défendre une raison purement « moyens-fins », mais ses concepts supposent aussi des valeurs et de la communication. Que doit faire celui qui recense les rivales ?", [
      o("Repérer cette position sous-jacente et la compter comme rivale possible, en la signalant comme telle.", "La recension est active : la pratique d'un auteur peut suggérer une position officieuse que sa position officielle masque.", true),
      o("S'en tenir à la position affichée, qui est la seule officielle.", "Une discussion qui restitue seulement la pensée explicite ne suffit pas."),
      o("Écarter l'auteur, qui se contredit.", "Une tension n'est pas une raison d'écarter : elle révèle une position à examiner."),
    ]),
    qcm("c53", 3, ["pretentions"], "À l'annonce « Le pont de la rocade sera fermé demain », quelqu'un répond : « Tu dis cela pour me retarder. » Quelle prétention conteste-t-il ?", [
      o("La sincérité de celui qui parle.", "Il ne nie pas le fait ; il soupçonne que l'autre ne pense pas ce qu'il dit, ou le dit pour une autre raison.", true),
      o("La vérité de l'annonce.", "Contester la vérité, ce serait répondre « non, il restera ouvert »."),
      o("L'intelligibilité de l'annonce.", "Il a compris ce qu'on lui dit : il en conteste la sincérité, non le sens."),
    ]),
    qcm("c54", 4, ["pretentions"], "À la même annonce, un troisième répond : « Ce n'est pas à toi de l'annoncer. » Quelle prétention vise-t-il ?", [
      o("La justesse normative : il conteste que l'acte de l'annoncer soit approprié de la part de celui qui parle.", "Il ne dit rien du pont ni de la sincérité : il vise la norme qui autoriserait à faire cette annonce.", true),
      o("La vérité : il nie que le pont sera fermé.", "Il ne se prononce pas sur la fermeture."),
      o("La sincérité : il accuse l'autre de mentir.", "Il ne l'accuse pas de mentir, il lui conteste le droit de parler ainsi."),
    ]),
    qcm("c55", 2, ["instruments"], "Pourquoi faut-il distinguer les sens d'un mot **avant** de discuter ?", [
      o("Sans cela, les deux interlocuteurs parlent de choses différentes sous le même mot, et l'échange tourne en deux monologues.", "C'est la raison qui place cet instrument au deuxième rang : il sert avant la discussion.", true),
      o("Pour allonger la discussion et impressionner l'auditoire.", "La distinction des sens vise la clarté, non la longueur."),
      o("Parce que chaque mot a exactement deux sens.", "Un mot peut avoir un seul sens ou plusieurs : l'instrument sert justement à le vérifier."),
    ]),
    qcm("c58", 2, ["instruments"], "« Aimer », au sens de l'affection, a pour contraire « haïr » ; au sens du geste (embrasser), il n'a pas de contraire. Qu'en conclut Aristote ?", [
      o("Que le mot « aimer » se dit en plusieurs sens.", "Un terme qui a un contraire dans un emploi et aucun dans l'autre n'a pas le même sens dans les deux : c'est l'un des tests de l'homonymie (Topiques, I, 15).", true),
      o("Que l'affection n'a pas de contraire.", "C'est le geste qui n'en a pas ; l'affection a pour contraire la haine."),
      o("Que l'affection et le geste sont une seule et même chose.", "Le test montre au contraire que le mot couvre deux choses distinctes."),
    ]),
    qcm("c56", 3, ["instruments"], "Pour attaquer une définition, quel instrument est le plus utile selon Pelletier, et pourquoi ?", [
      o("Les différences : une seule différence suffit à montrer qu'une définition est fausse.", "Établir une définition demande un accord en tous points ; la détruire n'en demande qu'un défaut : c'est l'asymétrie de la preuve.", true),
      o("Les ressemblances : il faut montrer un accord en tous points.", "C'est ce qu'exige l'établissement d'une définition, non son attaque."),
      o("Aucun : une définition ne s'attaque pas.", "Elle s'attaque, et c'est même le prédicable le plus facile à détruire."),
    ]),
    vf("c57", 4, ["instruments"], "Selon Aristote, les trois derniers instruments (distinguer les sens, trouver les différences, examiner le semblable) n'ont rien à voir avec les propositions.", false, "Ils sont encore, d'une certaine façon, des propositions : chacun permet d'en former (Topiques, I, 13). Pelletier en donne la raison : argumenter, c'est comparer un sujet et un attribut, et les termes moyens qu'on cherche sont des ressemblances ou des différences."),
    vf("c61", 2, ["reconstruction"], "Pour discuter une thèse, il faut d'abord établir ce que son auteur a vraiment voulu dire.", false, "On compare des positions, non des auteurs : on se réfère à des interprétations identifiées (« Aristote lu par X ») et l'on discute la position reconstruite. L'intention de l'auteur reste souvent incertaine, et la discussion n'a pas à l'attendre."),
    qcm("c59", 3, ["reconstruction"], "Deux reconstructions *A*' et *A*'' d'une même position s'affrontent. Quand *A*'' est-elle meilleure ?", [
      o("Quand elle résout tout ou partie des problèmes de *A*' sans que *A*' résolve un seul des siens.", "C'est le critère de préférence appliqué aux versions d'une même position.", true),
      o("Quand elle est plus longue et plus détaillée.", "La longueur ne résout aucun problème : le critère porte sur les problèmes résolus."),
      o("Quand elle reprend le plus de mots de l'auteur, même si elle laisse plus de problèmes.", "La fidélité littérale ne suffit pas : une reconstruction rationnelle cherche la meilleure formulation."),
    ]),
    qcm("c62", 3, ["rivales"], "La maxime « il ne faut pas tuer » peut se fonder sur un commandement divin, la crainte d'un châtiment, le respect de soi, l'impératif catégorique… Qu'illustre cet exemple ?", [
      o("Qu'une même thèse a une infinité de justifications rivales possibles : on ne peut pas toutes les comparer, il faut choisir parmi les positions connues.", "C'est l'impasse du nombre infini de rivales ; la réponse est de s'en tenir aux positions connues, et de choisir les plus solides et les plus menaçantes.", true),
      o("Que la maxime est fausse, puisqu'on la justifie de plusieurs façons.", "La pluralité des justifications ne rend pas une thèse fausse."),
      o("Qu'une thèse n'a jamais qu'une seule justification correcte.", "L'exemple montre précisément le contraire."),
    ]),
    qcm("c63", 1, ["instruments"], "Lequel de ces gestes n'est **pas** l'un des quatre instruments d'Aristote ?", [
      o("Choisir le lieu qui attaque le mieux la thèse.", "C'est l'étape suivante, celle du lieu : on choisit parmi les propositions recueillies grâce aux instruments.", true),
      o("Distinguer les sens d'un mot.", "C'est le deuxième instrument."),
      o("Trouver les différences entre des choses voisines.", "C'est le troisième instrument."),
      o("Examiner ce qui est semblable.", "C'est le quatrième instrument."),
    ]),
    qcm("c64", 5, ["reconstruction", "rivales"], "Tu exposes une théorie T. Une interprétation I1, très répandue, la rend vulnérable à un contre-exemple ; une interprétation I2, moins connue, évite ce contre-exemple et explique tout ce qu'I1 expliquait. Laquelle discuter, et comment ?", [
      o("I2, en la présentant comme une interprétation identifiée : c'est la meilleure reconstruction connue, et combattre I1 reviendrait à attaquer une version plus faible.", "I2 résout un problème d'I1 sans qu'I1 résolve aucun des siens ; on nomme l'interprétation retenue, sans prétendre restituer l'intention de l'auteur.", true),
      o("I1, parce qu'elle est la plus répandue.", "La notoriété d'une lecture ne la rend pas meilleure : on vise la meilleure version connue de la position."),
      o("Aucune : il faut d'abord établir ce que l'auteur a vraiment voulu dire.", "On compare des positions reconstruites et des interprétations nommées ; l'intention de l'auteur reste souvent incertaine."),
    ]),
    vf("c60", 4, ["reconstruction", "expose"], "Reconstruire une position et faire une démonstration dialectique, c'est la même opération.", false, "La reconstruction travaille sur une seule position et ses formulations, à prémisses identiques ; la démonstration dialectique hiérarchise plusieurs positions aux prémisses différentes et ne garde de chacune que sa formulation idéale."),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
