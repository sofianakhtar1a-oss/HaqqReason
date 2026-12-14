import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });

export const definitionsHistoire: Chapitre = {
  id: "definitions-histoire",
  titre: "Qu'est-ce que la philosophie analytique ? Définitions, frontières, histoire",
  resume:
    "Le nom et son histoire ; les définitions par la méthode (l'analyse), par le style (clarté, argumentation), par la doctrine (le tournant linguistique) et par la généalogie ; les grandes périodes, de la fondation au naturalisme ; ce qu'on lui reproche.",
  notions: [
    { id: "idee", nom: "Une première idée : clarifier les concepts, reconstruire les arguments" },
    { id: "nom", nom: "Le nom « philosophie analytique » et les autres sens du mot « analytique »" },
    { id: "analyse", nom: "Trois conceptions de l'analyse : régressive, décompositionnelle, transformatrice" },
    { id: "forme-logique", nom: "Forme grammaticale et forme logique : l'analyse en action" },
    { id: "methode", nom: "Ce que vaut la définition par la méthode : trop large et trop étroite" },
    { id: "style", nom: "Le style analytique : clarté, argumentation explicite, précision, travail par problèmes" },
    { id: "reconstruction", nom: "Reconstruire un argument : prémisses cachées, ordre des quantificateurs" },
    { id: "doctrine", nom: "Définir par la doctrine : le critère de Dummett et les autres thèses candidates" },
    { id: "genealogie", nom: "Définir par l'histoire : une tradition, des influences, un air de famille (Glock)" },
    { id: "fausses-pistes", nom: "Les fausses pistes : le sujet traité et la géographie" },
    { id: "frontieres", nom: "Frontières et cas limites : phénoménologie, pragmatisme, sciences, « post-analytique »" },
    { id: "periodes", nom: "Les grandes périodes, de la fondation au naturalisme" },
    { id: "ecoles", nom: "Les lieux et les écoles de la tradition" },
    { id: "critiques", nom: "Les reproches venus du dehors : scientisme, oubli de l'histoire, technicité, culte de la clarté" },
    { id: "critiques-internes", nom: "Les critiques internes : Wittgenstein, Quine, Rorty, la philosophie expérimentale" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "idee",
      titre: "Une première idée, sans rien savoir de la philosophie",
      blocs: [
        {
          b: "p",
          t: "La philosophie pose des questions que l'observation seule ne tranche pas : qu'est-ce que savoir ? qu'est-ce qu'une cause ? une action est-elle juste parce qu'elle est utile ? qu'est-ce qu'un nombre ? Dieu existe-t-il ? Depuis Socrate, une part de son travail consiste à se demander **ce que veulent dire** les mots de la question et **ce que valent** les raisons qu'on donne pour y répondre. La **philosophie analytique** est la tradition, née vers 1900, qui a fait de ce double travail sa marque : rendre plus clairs les concepts et les phrases, puis examiner les arguments pas à pas, souvent avec l'aide de la logique moderne.",
        },
        {
          b: "p",
          t: "Deux mots reviendront sans cesse. Un **argument** est une suite de phrases, les **prémisses**, données comme raisons d'accepter une autre phrase, la **conclusion** (voir le chapitre « Raisonner, argumenter, valider » de la logique « Logique propositionnelle »). La **logique** étudie ce qui fait qu'une conclusion découle de ses prémisses ; la logique moderne, née à la fin du XIXᵉ siècle, récrit les phrases dans un langage de symboles qui en montre la forme (voir la logique « Logique des prédicats »).",
        },
        {
          b: "ex",
          titre: "« analyser », dans la vie courante",
          t: "Le laboratoire analyse une prise de sang : il la sépare en composants et mesure chacun. Le professeur de grammaire analyse une phrase : sujet, verbe, complément. Le juge analyse une clause de contrat : que dit-elle exactement, que ne dit-elle pas, que prévoit-elle dans tel cas imprévu ? Chaque fois, analyser, c'est rendre **explicite** ce qui était présent de façon confuse, en découpant et en reformulant. Le philosophe analytique fait la même chose avec des notions comme « savoir », « cause » ou « exister ».",
        },
        {
          b: "ex",
          titre: "une analyse en miniature : savoir, est-ce croire vrai ?",
          t: [
            "Proposons une définition : savoir quelque chose, c'est le croire, et que ce soit vrai. Mettons-la à l'épreuve. Un joueur de loto est persuadé, sans aucune raison, que le 7 sortira ; le 7 sort. Sa croyance était vraie. Savait-il que le 7 sortirait ? Presque tout le monde répond non : il a eu de la chance.",
            "Un seul cas imaginé suffit donc à montrer que « croyance vraie » ne suffit pas à définir « savoir ». Voilà, en petit, le geste analytique : proposer une définition, la mettre à l'épreuve par des cas, la corriger. La suite de cette histoire (la justification, les cas de Gettier) est dans le chapitre « Savoir, croyance, vérité : définir la connaissance » du domaine « Théorie de la connaissance » ; la méthode des conditions et des contre-exemples, dans le chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée » de ce domaine.",
          ],
        },
        {
          b: "def",
          titre: "philosophie analytique (première approche)",
          t: "La **philosophie analytique** est la tradition philosophique née autour de 1900 avec Gottlob Frege, George Edward Moore et Bertrand Russell, puis Ludwig Wittgenstein, qui traite les questions philosophiques en **clarifiant** les concepts et les énoncés qui les expriment et en **reconstruisant** explicitement les arguments, souvent à l'aide de la logique moderne. C'est une définition d'attente : les sections suivantes montrent qu'aucune formule ne fait l'unanimité, et pourquoi.",
        },
        { b: "h", t: "Le nom et son histoire" },
        {
          b: "p",
          t: "Les fondateurs ne se disaient pas « philosophes analytiques ». Russell parlait de « philosophie scientifique » ou d'« analyse logique », Moore d'« analyse », les Viennois d'« empirisme logique ». L'expression « philosophie analytique » se répand dans les années 1930, d'abord en Grande-Bretagne, où l'on parle d'une école de Cambridge de l'analyse et où paraît, en 1933, la revue *Analysis*. Aux États-Unis, Ernest Nagel publie en 1936, dans le *Journal of Philosophy*, un compte rendu de voyage intitulé « Impressions and Appraisals of Analytic Philosophy in Europe » ; Arthur Pap, en 1949, des *Elements of Analytic Philosophy*. Après 1945, le nom devient l'étiquette d'une tradition entière, et on l'oppose bientôt à la philosophie dite « continentale ».",
        },
        {
          b: "piege",
          titre: "« analytique » : un mot à plusieurs sens",
          t: [
            "Ne confonds pas la philosophie analytique avec : les *Analytiques* d'Aristote (*Premiers* et *Seconds Analytiques*, sur le syllogisme et la démonstration) ; le **jugement analytique** de Kant, dont le prédicat est contenu dans le concept du sujet (« tout corps est étendu »), ni l'« Analytique transcendantale » de la *Critique de la raison pure* ; l'**analytique existentiale** de Heidegger (*Être et temps*, 1927), qui décrit les structures de l'existence humaine et n'a rien d'une philosophie analytique ; la **géométrie analytique** de Descartes et l'**analyse** des mathématiciens (le calcul différentiel et intégral) ; la **psychanalyse**.",
            "L'adjectif de « philosophie analytique » vient de l'**analyse** logique et conceptuelle qu'elle pratique. La distinction kantienne de l'analytique et du synthétique est, elle, un **objet** de la tradition : voir « Les sources du savoir : perception, raison, a priori et innéité » (domaine « Théorie de la connaissance ») et le chapitre « Quine : les deux dogmes, le holisme et le naturalisme ».",
          ],
        },
        { b: "h", t: "La carte du domaine" },
        {
          b: "p",
          t: "Ce chapitre donne la carte d'ensemble : les définitions concurrentes, les frontières, les grandes périodes et les critiques. Il ne développe pas les figures : chacune a son chapitre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les fondateurs : Frege, Moore et Russell", t: "La nouvelle logique, l'antipsychologisme, la révolte contre l'idéalisme, le sens commun, le logicisme et le paradoxe, la théorie des descriptions, le tournant linguistique." },
            { titre: "Le Tractatus de Wittgenstein et l'atomisme logique", t: "Le monde comme totalité des faits, la proposition comme image, dire et montrer ; l'atomisme logique de Russell (1918)." },
            { titre: "Le Cercle de Vienne et l'empirisme logique", t: "Le manifeste de 1929, le critère de vérification, l'élimination de la métaphysique, l'unité de la science, Ayer et Popper." },
            { titre: "Quine : les deux dogmes, le holisme et le naturalisme", t: "La critique de la distinction de l'analytique et du synthétique, l'engagement ontologique, l'indétermination de la traduction, l'épistémologie naturalisée." },
            { titre: "La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice", t: "L'usage, les jeux de langage, les règles, les erreurs de catégorie, les actes de langage, la métaphysique descriptive, les implicatures." },
            { titre: "Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique", t: "Vérité et interprétation, noms propres et nécessité, Terre jumelle et externalisme : le retour de la métaphysique." },
            { titre: "La métaphysique analytique : renaissance, méthodes et critiques", t: "Sa renaissance (Lewis, Armstrong, Fine), la métaontologie, la fondation et l'essence, la métaphysique naturalisée et ses critiques." },
            { titre: "Les grandes branches : esprit, connaissance, éthique, religion", t: "Ce que la tradition a fait de chaque domaine : l'esprit, la connaissance après Gettier, l'éthique et la métaéthique, la religion." },
            { titre: "Les méthodes : analyse, explication, intuitions, expériences de pensée", t: "Analyse conceptuelle et paradoxe de l'analyse, contre-exemples, explication, équilibre réfléchi, expériences de pensée, intuitions, méthodes formelles." },
            { titre: "Analytique et continentale : un clivage et ses passages", t: "Un clivage, ses épisodes (Davos, Royaumont, Derrida et Searle) et ses passages ; la philosophie analytique en France." },
            { titre: "Méthodes analytiques et pensée islamique : kalām et falsafa relus", t: "Ce que l'analyse apporte à l'étude du kalām et de la falsafa, et ce qu'elle risque (l'anachronisme)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Analyser, c'est rendre explicite ce qui est confus : découper un concept, reformuler une phrase, reconstruire un argument.",
            "La philosophie analytique naît vers 1900 (Frege, Moore, Russell, puis Wittgenstein) ; son nom se répand dans les années 1930.",
            "« Analytique » a d'autres sens (Aristote, Kant, Heidegger, les mathématiques) : ne pas les confondre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "methode",
      titre: "Définir par la méthode : l'analyse",
      blocs: [
        {
          b: "p",
          t: "Première idée, la plus naturelle : la philosophie analytique serait la philosophie qui **analyse**. Mais « analyser » se dit en plusieurs sens, et les philosophes de la tradition ne l'ont pas tous pratiqué de la même façon. L'historien Michael Beaney (article « Analysis » de la *Stanford Encyclopedia of Philosophy*) distingue trois conceptions de l'analyse, qui coexistent souvent chez un même auteur.",
        },
        {
          b: "ex",
          titre: "trois gestes de tous les jours",
          t: "Pour arriver à 9 h à un rendez-vous, tu pars de l'heure d'arrivée et tu remontes : train de 8 h 10, donc départ de la maison à 7 h 40, donc réveil à 7 h. Tu **remontes** de ce que tu cherches à ce dont tu disposes. Pour comprendre une recette, tu la **décomposes** en ingrédients et en étapes. Pour comprendre une clause de contrat obscure, tu la **reformules** en une phrase équivalente, plus claire, qui montre ce qu'elle engage vraiment. Ces trois gestes sont les trois conceptions de l'analyse.",
        },
        {
          b: "def",
          titre: "trois conceptions de l'analyse",
          t: [
            "L'analyse **régressive** remonte de ce qu'on cherche (un théorème, la solution d'un problème) aux principes ou aux données qui permettent de l'établir. C'est le sens des géomètres grecs, que décrit Pappus d'Alexandrie (IVᵉ siècle) : supposer le problème résolu et remonter jusqu'à ce qu'on sait déjà ; la **synthèse** refait ensuite le chemin dans l'autre sens.",
            "L'analyse **décompositionnelle** décompose un concept complexe en concepts plus simples qui en donnent les conditions : « célibataire » se décompose en « homme » et « non marié ». C'est l'analyse que pratique Moore.",
            "L'analyse **transformatrice** (ou interprétative) traduit une phrase dans une autre forme, souvent logique, qui montre ce qu'elle dit vraiment et ce à quoi elle n'engage pas. C'est l'analyse de Frege et de Russell : la phrase change de forme, et son contenu apparaît.",
          ],
        },
        {
          b: "ex",
          titre: "analyse décompositionnelle, pas à pas",
          t: [
            "Proposons : un célibataire est un homme qui n'est pas marié. En logique du premier ordre, avec $C$ pour « est célibataire », $H$ pour « est un homme » et $M$ pour « est marié », on écrit $∀x(Cx ↔ (Hx ∧ ¬Mx))$. Lis-la à voix haute : « pour tout x, x est célibataire si et seulement si x est un homme et x n'est pas marié ».",
            "Le signe $∀x$ se lit « pour tout x » ; $↔$, « si et seulement si » ; $∧$, « et » ; $¬$, « non ». La formule dit deux choses à la fois : être un homme non marié est **nécessaire** pour être célibataire (de gauche à droite) et **suffisant** (de droite à gauche).",
            "L'analyse rend service : de « Pierre est célibataire », $C(pierre)$, on tire $¬M(pierre)$, « Pierre n'est pas marié ». Mais elle s'expose à l'épreuve des cas : un moine, un veuf de quatre-vingts ans, un homme qui vit depuis vingt ans avec sa compagne sans l'avoir épousée sont-ils des « célibataires » au sens où on l'entend ? Si l'on répond non pour l'un d'eux, la condition « homme non marié » n'est pas suffisante, et l'analyse est à reprendre. Cette méthode des contre-exemples est étudiée dans le chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée ».",
          ],
        },
        { b: "h", t: "Forme grammaticale et forme logique" },
        {
          b: "p",
          t: "La troisième conception a été la plus féconde au début du XXᵉ siècle. Son idée : la **forme grammaticale** d'une phrase (sujet, verbe, complément) peut cacher sa **forme logique** (ce qu'elle affirme exactement, et ce qu'il faut pour qu'elle soit vraie).",
        },
        {
          b: "ex",
          titre: "« les licornes n'existent pas »",
          t: [
            "Grammaticalement, la phrase a un sujet, « les licornes », et un prédicat, « n'existent pas ». On dirait qu'elle parle de certaines choses, les licornes, pour leur refuser l'existence. Mais de quoi parle-t-elle, s'il n'y en a pas ? Faut-il que les licornes « soient » d'une certaine manière pour qu'on puisse dire qu'elles ne sont pas ?",
            "L'analyse logique dissout la difficulté. Avec $L$ pour « est une licorne », la phrase dit $¬∃x Lx$ : « il n'est pas vrai qu'il existe un x tel que x est une licorne ». Le sujet grammatical a disparu ; « exister » n'est plus un prédicat appliqué à des choses, c'est le quantificateur $∃$ (« il existe »). La phrase ne parle d'aucune licorne : elle dit que rien ne tombe sous le concept de licorne.",
            "Cette analyse vient de Frege et de Russell ; elle est développée, avec sa limite (les noms propres vides, comme « Pégase »), dans le chapitre « L'existence est-elle un prédicat ? » de la logique « Logique libre ».",
          ],
        },
        {
          b: "formule",
          f: "¬∃x Lx",
          legende: "« Les licornes n'existent pas » : il n'est pas vrai qu'il existe un x qui soit une licorne. La forme logique n'a plus de sujet « les licornes ».",
        },
        {
          b: "piege",
          titre: "la méthode ne suffit pas à définir la tradition",
          t: [
            "Analyser n'est pas propre aux philosophes analytiques. Aristote distingue les sens de l'être, Descartes fait de l'analyse une règle de méthode, Kant décompose les jugements, Husserl analyse les vécus, et les théologiens du kalām distinguent les sens d'un terme avant d'en débattre (voir « Méthodes analytiques et pensée islamique : kalām et falsafa relus »). La définition est donc **trop large**.",
            "Inversement, des figures centrales de la tradition se méfient de l'analyse comme décomposition : le second Wittgenstein préfère décrire les usages, Quine rejette l'idée de vérités garanties par le seul sens des mots, Strawson défend une analyse « connective », qui montre comment les concepts se tiennent entre eux plutôt qu'elle ne les réduit. La définition est donc aussi **trop étroite**.",
          ],
        },
        {
          b: "rem",
          titre: "le paradoxe de l'analyse",
          t: "Si l'analyse d'un concept dit exactement la même chose que le concept, elle n'apprend rien ; si elle dit autre chose, elle est fausse. Ce dilemme, posé à propos de Moore par C. H. Langford (1942), est présenté dans le chapitre « Définir, nommer, employer les mots » (domaine « Philosophie du langage », section « Les pièges de la définition ») et discuté dans « Les méthodes : analyse, explication, intuitions, expériences de pensée ».",
        },
        {
          b: "histoire",
          titre: "d'où vient le mot",
          t: "Le grec *analusis* veut dire « déliement », « résolution » : défaire ce qui est noué. Chez les géomètres grecs, le mot désigne la remontée du problème aux principes ; Descartes et Newton opposent l'analyse, méthode de découverte, à la synthèse, méthode d'exposition. Au tournant du XXᵉ siècle, Moore applique l'analyse aux concepts (*Principia Ethica*, 1903) et Russell à la forme des propositions (« De la dénotation », 1905). Leurs manières d'analyser sont étudiées dans « Les fondateurs : Frege, Moore et Russell ».",
        },
        {
          b: "retenir",
          t: [
            "Trois analyses : régressive (remonter aux principes), décompositionnelle (décomposer un concept), transformatrice (traduire dans une forme logique).",
            "Une analyse comme $∀x(Cx ↔ (Hx ∧ ¬Mx))$ donne des conditions nécessaires et suffisantes ; un seul contre-exemple peut la ruiner.",
            "La forme grammaticale peut tromper : « les licornes n'existent pas » se lit $¬∃x Lx$.",
            "Définir la tradition par la méthode est trop large (Aristote, Kant, Husserl analysent) et trop étroit (le second Wittgenstein, Quine se méfient de l'analyse).",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "style",
      titre: "Définir par le style : clarté, argumentation, précision",
      blocs: [
        {
          b: "p",
          t: "Deuxième idée : ce qui distingue les philosophes analytiques, ce n'est pas ce qu'ils font, mais **comment** ils écrivent et discutent. Ouvre une revue analytique : l'article est court, la thèse est annoncée à la première page, les termes sont définis, les prémisses sont numérotées, les objections sont présentées et examinées une à une, les exemples et les contre-exemples abondent.",
        },
        {
          b: "ex",
          titre: "une phrase de tous les jours, mise en forme",
          t: [
            "On entend souvent : « on n'est jamais vraiment libre, puisque tout a une cause ». La phrase est plausible ; elle ne dit pas comment sa conclusion découle de sa raison. Mettons-la en forme.",
            "(P1) Une action est libre seulement si son auteur aurait pu agir autrement. (P2) Si tout ce qui arrive a une cause qui le rend inévitable, personne n'aurait pu agir autrement. (P3) Tout ce qui arrive a une cause qui le rend inévitable. (C) Donc aucune action n'est libre.",
            "Sous cette forme, l'argument est valide, et chacun voit où porter la discussion : P1 (que veut dire « aurait pu agir autrement » ?), P3 (« avoir une cause » est-ce « être rendu inévitable » ?). La phrase de départ suggérait ; la reconstruction **s'expose**. Le débat lui-même est dans « Déterminisme, indéterminisme et liberté », chapitre « Causalité naturelle et divine, occasionnalisme » du domaine « Philosophie de la nature ».",
          ],
        },
        {
          b: "def",
          titre: "style analytique",
          t: "On appelle **style analytique** un ensemble de traits d'écriture et de discussion : (1) la **clarté** : dire ce qu'on soutient en termes définis ; (2) l'**argumentation explicite** : donner des prémisses et montrer que la conclusion en découle, trait que Dagfinn Føllesdal tient pour le plus distinctif de la tradition ; (3) la **précision** des distinctions (« en un sens… en un autre sens… ») ; (4) le travail **par problèmes**, un à la fois, plutôt que par systèmes : poser une bonne question ne suffit pas, il faut proposer une réponse et la soumettre à l'évaluation des autres, quitte à se tromper ; (5) l'usage d'**exemples et de contre-exemples** ; (6) le dialogue avec la **logique** et les **sciences**.",
        },
        {
          b: "ex",
          titre: "reconstruire un argument, pas à pas : l'ordre des quantificateurs",
          t: [
            "Autre phrase courante : « tout ce qui arrive a une cause, donc il y a une cause de tout ce qui arrive ». Prenons la relation $C$, « … est cause de … » : $Cyx$ se lit « y est cause de x ».",
            "La prémisse dit : pour tout x, il existe un y tel que y est cause de x, $∀x∃y Cyx$. La conclusion dit : il existe un y tel que, pour tout x, y est cause de x, $∃y∀x Cyx$. Les deux formules ont les mêmes signes ; seul l'**ordre** des quantificateurs change.",
            "Or la première n'entraîne pas la seconde. Même forme, autre contenu : « tout le monde a une mère », donc « quelqu'un est la mère de tout le monde ». La prémisse est vraie, la conclusion absurde. L'argument, sous cette forme, commet le sophisme de l'**inversion des quantificateurs** (l'ordre des quantificateurs est expliqué dans le chapitre « Les quantificateurs » de la logique « Logique des prédicats »).",
            "Ce diagnostic ne réfute pas les arguments cosmologiques sérieux (ceux d'Avicenne, d'al-Ghazālī ou de Thomas d'Aquin) : ils ne reposent pas sur ce passage, mais sur d'autres prémisses (l'impossibilité d'une régression infinie de causes, la contingence du monde). Il montre seulement ce que la mise en forme permet : voir où un raisonnement passe et où il ne passe pas. Ces arguments sont étudiés dans le domaine « Métaphysique » (« Nécessaire, possible, cause et Dieu comme Être nécessaire ») et dans « Méthodes analytiques et pensée islamique : kalām et falsafa relus ».",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x∃y Cyx"],
          conclusion: "∃y∀x Cyx",
          legende: "La forme de l'argument « tout a une cause, donc une même chose cause tout ». Elle n'est **pas** valide : « tout le monde a une mère » ne donne pas « quelqu'un est la mère de tout le monde ».",
        },
        {
          b: "evaluateur-po",
          structure: { domaine: ["1", "2", "3"], predicats: { C: [["2", "1"], ["3", "2"], ["1", "3"]] } },
          formules: ["∀x∃y Cyx", "∃y∀x Cyx"],
          legende: "Une structure abstraite, qui ne prétend pas décrire le monde : 2 est cause de 1, 3 de 2, 1 de 3. Chaque élément a une cause, aucun n'est cause de tout. La prémisse est vraie, la conclusion fausse : c'est un contre-modèle.",
        },
        {
          b: "piege",
          titre: "le style ne suffit pas non plus",
          t: "La clarté et l'argument n'appartiennent à personne : Descartes, Hume ou Bergson écrivent clairement ; Thomas d'Aquin et les théologiens du kalām argumentent avec une rigueur extrême (objection, réponse, objection à la réponse). Inversement, des œuvres majeures de la tradition analytique sont difficiles à lire (les propositions numérotées du *Tractatus*, la prose dense de Wilfrid Sellars). Le style est une affaire de **degré** et d'**idéal** plutôt qu'un critère : il dit ce que les philosophes analytiques estiment, non ce qu'ils sont tous.",
        },
        {
          b: "histoire",
          titre: "l'article, unité de travail",
          t: "Au cours du XXᵉ siècle, le travail analytique se fait de plus en plus par **articles** soumis à des revues qui les font évaluer par d'autres spécialistes (*Mind*, fondée en 1876 ; *The Philosophical Review*, 1892 ; *Analysis*, 1933 ; *Noûs*, 1967…), et l'on y répond à un article précédent. Cette forme favorise les problèmes précis et la discussion cumulative ; elle rend plus rares les grands systèmes. Elle explique aussi qu'un article de trois pages ait pu changer une discipline : Edmund Gettier, « Is Justified True Belief Knowledge ? » (*Analysis*, 1963). Le philosophe travaille ainsi comme d'autres chercheurs, avec des congrès, des revues et des répliques ; depuis 2009, un index en ligne, PhilPapers (créé par David Bourget et David Chalmers), recense l'essentiel des publications philosophiques.",
        },
        {
          b: "retenir",
          t: [
            "Style analytique : clarté, argument explicite, précision, travail par problèmes, exemples et contre-exemples, dialogue avec la logique et les sciences.",
            "Mettre un argument en forme montre où il passe : $∀x∃y Cyx$ n'entraîne pas $∃y∀x Cyx$.",
            "Le style est un idéal partagé, non un critère : d'autres traditions argumentent rigoureusement, et des analytiques écrivent obscurément.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "doctrine",
      titre: "Définir par la doctrine : le tournant linguistique et les autres thèses",
      blocs: [
        {
          b: "p",
          t: "Troisième idée : une école se reconnaît à ce qu'elle soutient. On reconnaît un ashʿarite à des thèses (les attributs divins ne sont ni identiques à l'essence ni autres qu'elle ; les actes humains sont créés par Dieu et « acquis » par l'homme…), même si les ashʿarites discutent entre eux du détail. La philosophie analytique aurait-elle, elle aussi, sa thèse ?",
        },
        {
          b: "def",
          titre: "définition par la doctrine ; le critère de Dummett",
          t: [
            "Une **définition par la doctrine** dit : est philosophe analytique quiconque soutient telle thèse. La candidate la plus célèbre est celle de Michael Dummett (*Les origines de la philosophie analytique*, 1988 en allemand ; traduction française, 1991) : la tradition se définirait par la conviction qu'on rend compte philosophiquement de la **pensée** par le **langage**, et seulement ainsi. C'est le **tournant linguistique** pris comme critère.",
            "Le tournant lui-même est défini dans le chapitre « Le langage et le signe » (domaine « Philosophie du langage ») ; ce qu'en ont fait les fondateurs est étudié dans « Les fondateurs : Frege, Moore et Russell » (section « Le tournant linguistique ») ; le critère de Dummett et ses difficultés propres sont discutés dans « Analytique et continentale : un clivage et ses passages » (section « Dummett : une source commune, Frege et Husserl »). On regarde ici la méthode générale : comment éprouver une définition par la doctrine.",
          ],
        },
        {
          b: "ex",
          titre: "mettre une définition à l'épreuve, pas à pas",
          t: [
            "Une définition par la doctrine a la forme « tout philosophe analytique soutient D ». Avec $A$ pour « est un philosophe analytique » et $D$ pour « soutient la doctrine », elle s'écrit $∀x(Ax → Dx)$.",
            "Pour la réfuter, il suffit d'**un** philosophe analytique qui ne soutient pas D. La doctrine « il y a une distinction tranchée entre les vérités analytiques et les vérités synthétiques » était centrale chez Carnap ; Quine l'a rejetée (« Les deux dogmes de l'empirisme », 1951) et il reste l'une des figures majeures de la tradition. Donc la tradition ne se définit pas par cette doctrine.",
          ],
        },
        {
          b: "argument",
          premisses: ["A(quine) ∧ ¬D(quine)"],
          conclusion: "¬∀x(Ax → Dx)",
          legende: "$A$ : « est un philosophe analytique » ; $D$ : « accepte la distinction de l'analytique et du synthétique ». Un seul cas suffit à réfuter « tout philosophe analytique l'accepte ». L'argument est valide.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le tournant linguistique (Dummett)", t: "Moore et le premier Russell analysent des concepts et des propositions, qu'ils tiennent pour des entités indépendantes des mots ; d'autres analytiques expliquent le langage par la pensée, et non l'inverse (voir « Analytique et continentale : un clivage et ses passages », section « Dummett : une source commune, Frege et Husserl »). Et la métaphysique contemporaine (Lewis, Fine) parle du monde, non des mots." },
            { titre: "Le refus de la métaphysique", t: "C'est la thèse du Cercle de Vienne et d'Ayer. Mais les fondateurs étaient métaphysiciens (voir la remarque qui suit), l'atomisme logique de Russell (1918) est une métaphysique, et la métaphysique est redevenue depuis les années 1970 un domaine central de la tradition (« La métaphysique analytique : renaissance, méthodes et critiques »)." },
            { titre: "La distinction de l'analytique et du synthétique", t: "Clé de la philosophie de Carnap ; Quine la rejette (1951), sans cesser d'être analytique (« Quine : les deux dogmes, le holisme et le naturalisme »)." },
            { titre: "L'antipsychologisme", t: "Frege sépare la logique de la psychologie ; une large part de la philosophie analytique contemporaine, naturaliste, étudie l'esprit avec les sciences cognitives, et Dummett y voyait un retour du psychologisme (voir « Qu'est-ce que la philosophie de l'esprit ? », domaine « Philosophie de l'esprit », section « Le retour de l'esprit et le naturalisme »)." },
            { titre: "Le naturalisme", t: "Quine fait de la philosophie un prolongement des sciences ; le second Wittgenstein, Strawson ou Alvin Plantinga refusent ce programme, avec les outils de la tradition." },
          ],
        },
        {
          b: "rem",
          titre: "les fondateurs n'étaient pas des antimétaphysiciens",
          t: "Simon Blackburn le fait remarquer (2003) : la philosophie analytique n'est pas née d'une croisade contre la métaphysique, mais contre ses formes indisciplinées ; Moore et Russell se demandaient ce qu'il y a vraiment, et ce qui les animait était la conviction d'avoir enfin trouvé la bonne méthode pour la pratiquer : la logique. Le refus de la métaphysique est un moment, surtout viennois, de la tradition, non sa définition.",
        },
        {
          b: "piege",
          titre: "le tournant au sens de méthode et au sens de doctrine",
          t: "Le « tournant linguistique » se prend en deux sens. Au sens **méthodologique**, il dit qu'on avance en philosophie en examinant comment on parle : presque tous les analytiques l'acceptent comme un outil. Au sens **doctrinal**, il dit que les problèmes philosophiques **sont** des problèmes de langage : beaucoup le refusent, car la question « le temps passe-t-il ? » porte sur le temps, non sur le mot « temps ». Le critère de Dummett vise le second sens, plus fort, et c'est lui que les contre-exemples atteignent.",
        },
        {
          b: "histoire",
          titre: "des définitions qui suivent les époques",
          t: "Chaque période a été tentée de définir la tradition par sa propre doctrine dominante : dans les années 1930, on confondait volontiers philosophie analytique et positivisme logique (Ayer, *Langage, vérité et logique*, 1936) ; dans les années 1950, philosophie analytique et analyse du langage ordinaire. Chaque fois, la période suivante a démenti la définition. Une définition doctrinale décrit un moment, rarement une tradition.",
        },
        {
          b: "retenir",
          t: [
            "Dummett : la philosophie analytique serait la conviction qu'on explique la pensée par le langage, et seulement ainsi ; c'est la plus célèbre des définitions par la doctrine.",
            "Chaque doctrine candidate (tournant linguistique, refus de la métaphysique, distinction analytique/synthétique, antipsychologisme, naturalisme) est rejetée par des figures centrales.",
            "Un seul contre-exemple réfute « tous la soutiennent » : de $A(quine) ∧ ¬D(quine)$ on tire $¬∀x(Ax → Dx)$.",
            "Les fondateurs n'étaient pas antimétaphysiciens : le refus de la métaphysique est viennois.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "genealogie",
      titre: "Définir par l'histoire : une tradition et un air de famille",
      blocs: [
        {
          b: "p",
          t: "Quatrième idée : une tradition se définit moins par une thèse que par une **histoire** : des maîtres et des élèves, des livres lus et discutés, des problèmes transmis et repris.",
        },
        {
          b: "ex",
          titre: "les écoles juridiques",
          t: "Un madhhab, une école juridique de l'islam, ne se reconnaît pas à une liste de solutions : ses juristes divergent sur bien des cas. Il se reconnaît à une chaîne d'enseignement qui remonte à un fondateur, à des principes de méthode (les *uṣūl*) et à des textes de référence commentés de génération en génération. On appartient à l'école par la transmission et par la manière de raisonner, non par l'accord sur tout.",
        },
        {
          b: "def",
          titre: "tradition, influence, air de famille (Glock)",
          t: "Hans-Johann Glock (*What is Analytic Philosophy ?*, 2008) conclut que la philosophie analytique est une **tradition** tenue ensemble par deux liens à la fois : l'**influence** (on a lu, discuté, combattu Frege, Moore, Russell, Wittgenstein, Carnap, Quine…) et l'**air de famille** (des ressemblances qui se recoupent : souci de l'argument, usage de la logique, attention au langage, respect des sciences…), sans qu'un trait unique soit commun à tous. La notion d'air de famille vient de Wittgenstein ; elle est expliquée dans « Définir, nommer, employer les mots » (domaine « Philosophie du langage », section « Signification et usage (Wittgenstein) »).",
        },
        {
          b: "p",
          t: "Classons quelques cas, pas à pas, avec les deux liens.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Quine (1908-2000)", t: "Il rejette la distinction de l'analytique et du synthétique, et toute philosophie première. Mais il est formé par la lecture de Russell et l'enseignement de Carnap, il discute avec eux, et il partage la logique, l'argument, le respect des sciences. Influence et air de famille : **analytique**." },
            { titre: "Bernard Bolzano (1781-1848)", t: "Il distingue les propositions « en soi » des pensées et des phrases, et définit la conséquence logique avec rigueur. Son influence passe surtout par l'école autrichienne (Husserl, Twardowski) ; les analytiques anglais ne le lisent que bien plus tard. Air de famille fort, influence indirecte : un **ancêtre** plus qu'un membre." },
            { titre: "Edmund Husserl (1859-1938)", t: "Antipsychologiste comme Frege, en correspondance avec lui, recensé par lui (1894). Mais il fonde une autre tradition, la phénoménologie. Ressemblances et échanges au départ, puis divergence : une **frontière**." },
            { titre: "L'école de Lwów-Varsovie", t: "Twardowski (élève de Brentano), puis Łukasiewicz, Leśniewski, Kotarbiński, Ajdukiewicz, Tarski : logique, clarté, analyse du langage, en dialogue avec Vienne. **Analytique** à part entière, bien que née en Pologne et largement indépendante au départ." },
            { titre: "Alvin Plantinga (né en 1932)", t: "Il défend la rationalité de la croyance en Dieu et attaque le naturalisme. Formé dans la tradition, il en emploie la logique modale et les méthodes : **analytique**, quoique antinaturaliste." },
            { titre: "Jacques Derrida (1930-2004)", t: "Il lit et discute Austin. Mais ni ses méthodes ni ses interlocuteurs principaux ne sont ceux de la tradition : une influence ponctuelle ne fait pas l'appartenance (voir « Analytique et continentale : un clivage et ses passages »)." },
          ],
        },
        {
          b: "piege",
          titre: "les deux risques de la définition historique",
          t: [
            "Prise seule, l'**influence** inclut trop (Derrida a lu Austin ; Carnap a lu Heidegger pour le réfuter) et risque le cercle (est analytique ce qui vient des analytiques, mais qui sont-ils ?). Prise seule, la **ressemblance** inclut trop (Aristote ou les théologiens du kalām ressemblent par la rigueur) et n'a pas de limite nette : tout ressemble à tout par quelque côté, comme l'objectait Maurice Mandelbaum aux airs de famille (voir « Esthétique et théories de l'art », domaine « Philosophie de la nature »). D'où la solution de Glock : les **deux** liens ensemble.",
            "Certains vont plus loin. Pour Aaron Preston (*Analytic Philosophy : The History of an Illusion*, 2007), la philosophie analytique n'a jamais eu d'unité de doctrine, et le nom ne désigne plus qu'une communauté sociale (des revues, des départements, des habitudes).",
          ],
        },
        { b: "h", t: "Deux fausses pistes : le sujet et la géographie" },
        {
          b: "p",
          t: "On a cru parfois que la philosophie analytique se définissait par ses **sujets** : la logique et le langage. Depuis longtemps, elle traite de tout, de l'éthique à l'esthétique, de la politique à la religion (chapitre « Les grandes branches : esprit, connaissance, éthique, religion »). On l'a dite aussi « **anglo-saxonne** » : c'est faux pour ses origines (Frege est allemand, le Cercle de Vienne autrichien, l'école de Lwów-Varsovie polonaise) comme pour son présent. Les critères du lieu et de la langue, avec leurs contre-exemples, sont examinés dans « Analytique et continentale : un clivage et ses passages » (section « Deux traditions ? Ce que recouvre le clivage »). Yann Schmitt (2022) écarte de même les critères géographique, linguistique, méthodologique (logicisme, scientisme) et politique, et retient une pratique : construire des problèmes pour y répondre par des hypothèses argumentées et discutables publiquement (même chapitre, section « La philosophie analytique en France »).",
        },
        { b: "h", t: "Frontières" },
        {
          b: "cartes",
          items: [
            { titre: "Avec la phénoménologie", t: "Frege et Husserl partent d'un même refus du psychologisme, puis leurs chemins se séparent. Cette source commune, selon Dummett, est étudiée dans « Analytique et continentale : un clivage et ses passages »." },
            { titre: "Avec le pragmatisme", t: "Peirce est un grand logicien ; Quine, Putnam, Rorty et Robert Brandom se réclament du pragmatisme américain. La frontière est poreuse ; on parle de « néopragmatisme ». La maxime pragmatique de Peirce est expliquée dans « Définir, nommer, employer les mots » (domaine « Philosophie du langage », section « Maxime pragmatique »)." },
            { titre: "Avec les sciences", t: "La philosophie des sciences (Carnap, Hempel, Popper, Kuhn) et les sciences cognitives prolongent la tradition ; la philosophie expérimentale mène des enquêtes (chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée »). En France, on l'a d'abord présentée comme une épistémologie, ou comme un empirisme logique (Pierre Jacob, *L'empirisme logique*, 1980) : voir « Modèles, technologie, sciences de l'ingénieur et objectivité » (domaine « Philosophie des sciences », section « Distinction des ordres et description empirique de l'épistémologie »). En philosophie des sciences, on oppose souvent deux mouvements, la philosophie analytique des sciences et l'épistémologie historique (Bachelard, Canguilhem, Koyré) ; la formule qui fait de la philosophie la « science des énoncés » est une thèse de la première, non une définition neutre (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section « Le mot et la discipline : définitions, étymologie, périmètre »)." },
            { titre: "Avec la logique", t: "La logique philosophique (modale, temporelle, épistémique, déontique…) est née en grande partie dans la tradition ; les logiques de cet espace en exposent les systèmes." },
            { titre: "« Post-analytique »", t: "Des philosophes formés à l'analyse, qui en contestent le programme sans passer à la tradition continentale (Rorty, Putnam, Cavell) : voir « Analytique et continentale : un clivage et ses passages » (section « Deux traditions ? Ce que recouvre le clivage »)." },
            { titre: "« Analytique » comme adjectif", t: "Thomisme analytique, marxisme analytique (Gerald Cohen, Jon Elster), théologie analytique, histoire analytique de la philosophie : l'adjectif désigne désormais une **manière de travailler** qu'on applique à d'autres traditions ou à d'autres objets." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Glock : une tradition tenue par l'influence et par l'air de famille, sans trait commun à tous.",
            "L'influence seule inclut trop et tourne en rond ; la ressemblance seule n'a pas de limite nette.",
            "Ni le sujet (elle traite de tout) ni la géographie (« anglo-saxonne » est faux) ne la définissent.",
            "Frontières poreuses avec la phénoménologie, le pragmatisme, les sciences ; « analytique » est devenu un adjectif de méthode.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "periodes",
      titre: "Les grandes périodes",
      blocs: [
        {
          b: "p",
          t: "Toute périodisation simplifie : les périodes se chevauchent, et des courants rivaux coexistent. Voici les grandes étapes, avec, pour chacune, le chapitre qui la développe.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avant 1879 : les sources", t: "Leibniz (le rêve d'une langue et d'un calcul universels), Hume (la critique empiriste des idées), Kant (jugements analytiques et synthétiques), Bolzano (*Théorie de la science*, 1837), Mill (*Système de logique*, 1843), Boole (*Les lois de la pensée*, 1854), Brentano (l'intentionnalité, 1874). Des ancêtres, non des membres (voir « Port-Royal, Leibniz et Boole », logique « Syllogistique »)." },
            { titre: "1879-1914 : la fondation", t: "Frege invente la logique moderne (*Idéographie*, 1879) et veut y fonder l'arithmétique ; Moore et Russell rompent avec l'idéalisme (1898-1903) ; Russell publie « De la dénotation » (1905) et, avec Whitehead, les *Principia Mathematica* (1910-1913). Chapitre « Les fondateurs : Frege, Moore et Russell »." },
            { titre: "1914-1929 : l'atomisme logique", t: "Russell expose « la philosophie de l'atomisme logique » (1918) ; Wittgenstein publie le *Tractatus logico-philosophicus* (1921) ; Ramsey le discute. Chapitre « Le Tractatus de Wittgenstein et l'atomisme logique »." },
            { titre: "1929-1950 : l'empirisme logique", t: "Le Cercle de Vienne (manifeste de 1929), le groupe de Berlin (Reichenbach), l'école de Lwów-Varsovie (Tarski et la vérité, 1933), Ayer en Angleterre (1936) ; puis l'exil devant le nazisme. Chapitre « Le Cercle de Vienne et l'empirisme logique »." },
            { titre: "1945-1965 : le langage ordinaire", t: "À Oxford, Ryle (*La notion d'esprit*, 1949), Austin, Strawson, Grice ; à Cambridge, l'enseignement du second Wittgenstein (*Recherches philosophiques*, 1953). Chapitre « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice »." },
            { titre: "1950-1970 : la critique de l'empirisme", t: "Quine rejette la distinction de l'analytique et du synthétique (1951) et naturalise l'épistémologie (1969) ; Sellars dénonce le « mythe du donné » (1956) ; Kuhn fait entrer l'histoire dans la philosophie des sciences (1962) ; Gettier relance la théorie de la connaissance (1963). Chapitre « Quine : les deux dogmes, le holisme et le naturalisme »." },
            { titre: "1960-1980 : vérité, référence, nécessité", t: "Davidson (« Vérité et signification », 1967), Kripke (*La logique des noms propres*, conférences de 1970), Putnam (« The Meaning of ‹ Meaning › », 1975), Lewis (*Counterfactuals*, 1973). Chapitre « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »." },
            { titre: "Depuis 1970 : métaphysique et branches", t: "Renaissance de la métaphysique (Lewis, Armstrong, Fine), philosophie de l'esprit (fonctionnalisme, conscience), éthique et politique (Rawls, *Théorie de la justice*, 1971), philosophie de la religion (Plantinga, Swinburne). Chapitres « La métaphysique analytique : renaissance, méthodes et critiques » et « Les grandes branches : esprit, connaissance, éthique, religion »." },
            { titre: "Depuis 1990 : la tradition s'examine", t: "Débats de méthode (intuitions, philosophie expérimentale, métaphilosophie), histoire de la philosophie analytique devenue un domaine de recherche, théologie analytique, dialogues avec la tradition continentale, mondialisation. Chapitres « Les méthodes : analyse, explication, intuitions, expériences de pensée », « Analytique et continentale : un clivage et ses passages » et « Méthodes analytiques et pensée islamique : kalām et falsafa relus »." },
          ],
        },
        {
          b: "def",
          titre: "naturalisme",
          t: "Le **naturalisme** philosophique est la thèse qu'il n'y a pas de « philosophie première » au-dessus des sciences : la philosophie est en continuité avec les sciences de la nature, dont elle partage les méthodes et les résultats, et ce qui existe est ce que nos meilleures théories scientifiques disent exister. Il domine une large part de la tradition depuis Quine ; il a aussi, dans la tradition même, de vigoureux adversaires. Il est développé dans « Quine : les deux dogmes, le holisme et le naturalisme ».",
        },
        {
          b: "ex",
          titre: "une même question à travers les périodes : qu'est-ce qu'un nombre ?",
          t: "1884 : Frege répond par la logique ; un nombre s'attribue à un concept, et l'arithmétique se démontre à partir de lois logiques. 1910-1913 : Russell et Whitehead construisent les nombres dans les *Principia Mathematica*. Vers 1930 : pour les Viennois, les énoncés mathématiques sont analytiques, vides de contenu sur le monde. Après 1951 : pour Quine, les mathématiques font partie de notre théorie du monde, révisable comme le reste. 1983 : Crispin Wright relance un logicisme modifié, le néologicisme. Une question, cinq réponses : la tradition se reconnaît moins à ses réponses qu'à la continuité de la discussion.",
        },
        {
          b: "piege",
          titre: "une période n'est pas une doctrine officielle",
          t: "Le positivisme logique n'a jamais régné seul : à Cambridge, Moore et Wittgenstein enseignaient autre chose dans les années 1930 ; aux États-Unis, le pragmatisme a continué ; l'école de Lwów-Varsovie suivait sa propre voie. Et une étiquette comme « philosophie du langage ordinaire » réunit des auteurs qui se combattaient. Les dates sont des repères, non des frontières.",
        },
        {
          b: "histoire",
          titre: "l'exil",
          t: "Dans les années 1930, la montée du nazisme disperse l'empirisme logique : Moritz Schlick est assassiné en 1936 par un ancien étudiant ; Carnap, Reichenbach, Feigl, Hempel, Tarski et Gödel s'installent aux États-Unis. C'est l'une des raisons pour lesquelles la tradition, née en Europe centrale et en Angleterre, a eu après 1945 son centre de gravité en Amérique.",
        },
        {
          b: "retenir",
          t: [
            "Sources (Leibniz, Kant, Bolzano, Boole…) ; fondation (1879-1914) ; atomisme logique (1914-1929) ; empirisme logique (1929-1950) ; langage ordinaire (1945-1965) ; critique de l'empirisme (1950-1970) ; vérité, référence, nécessité (1960-1980) ; métaphysique et branches (depuis 1970) ; la tradition s'examine (depuis 1990).",
            "Naturalisme : pas de philosophie première au-dessus des sciences (Quine).",
            "Les périodes se chevauchent : ce sont des repères, non des doctrines officielles.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "ecoles",
      titre: "Lieux et écoles",
      blocs: [
        {
          b: "p",
          t: "Les périodes disent quand ; les lieux disent où, et avec qui. Une tradition vit dans des universités, des séminaires, des revues, des amitiés et des querelles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Iéna", t: "Frege y enseigne de 1874 à 1918. Carnap suit ses cours (1910-1914) ; Wittgenstein lui rend visite (1911), et Frege l'encourage à aller étudier auprès de Russell." },
            { titre: "Cambridge", t: "Moore, Russell, Whitehead, puis Wittgenstein, Ramsey, Broad ; dans les années 1930, une école de l'analyse autour de Moore et de Susan Stebbing. Le lieu de la fondation." },
            { titre: "Vienne et Berlin", t: "Le Cercle de Vienne (Schlick, Carnap, Neurath, Hahn, Waismann, Feigl, avec Gödel comme auditeur) et le groupe de Berlin (Reichenbach, Hempel, Grelling) : l'empirisme logique." },
            { titre: "Lwów et Varsovie", t: "Twardowski fonde l'école à Lwów (1895) ; Łukasiewicz, Leśniewski, Kotarbiński, Ajdukiewicz et Tarski en font un foyer de logique et de philosophie exacte." },
            { titre: "Oxford", t: "Après 1945 : Ryle, Austin, Strawson, Grice, Hare, Hart ; puis Dummett, Anscombe, Philippa Foot, Iris Murdoch. Le langage ordinaire, puis la philosophie du langage et l'éthique." },
            { titre: "Harvard et Princeton", t: "Quine, Goodman, Rawls, Putnam à Harvard ; Kripke et Lewis à Princeton : le cœur de la tradition américaine après 1950." },
            { titre: "Pittsburgh", t: "Wilfrid Sellars, puis Robert Brandom et John McDowell : une lecture de la tradition qui renoue avec Kant et Hegel." },
            { titre: "L'Australie", t: "J. J. C. Smart, David Armstrong, puis Frank Jackson et David Chalmers : le matérialisme « australien » et la métaphysique." },
            { titre: "La France", t: "Un accueil tardif, puis vivace : ses précurseurs, ses passeurs et ses institutions sont présentés dans « Analytique et continentale : un clivage et ses passages » (section « La philosophie analytique en France »)." },
          ],
        },
        {
          b: "rem",
          titre: "une tradition qui n'est pas seulement masculine",
          t: "On présente souvent la tradition comme une affaire d'hommes. Susan Stebbing (1885-1943), qui a fait connaître l'analyse en Angleterre (*A Modern Introduction to Logic*, 1930), Elizabeth Anscombe (1919-2001), Ruth Barcan Marcus (1921-2012), Philippa Foot (1920-2010), Iris Murdoch (1919-1999) et Mary Midgley (1919-2018) y ont tenu une place de premier plan.",
        },
        {
          b: "rem",
          titre: "lire la tradition en français",
          t: "Pour une première approche en français : Pascal Engel, *La dispute. Une introduction à la philosophie analytique* (1997), et le *Précis de philosophie analytique* qu'il a dirigé (2000) ; sur l'empirisme logique, Pierre Jacob, *L'empirisme logique, ses antécédents, ses critiques* (1980), l'anthologie qu'il a dirigée, *De Vienne à Cambridge. L'héritage du positivisme logique de 1950 à nos jours* (1980), et le recueil *Manifeste du Cercle de Vienne et autres écrits* (dir. Antonia Soulez, 1985) ; en philosophie de l'esprit, Pierre Jacob, *Pourquoi les choses ont-elles un sens ?* (1997) ; en philosophie du langage et de la logique, François Recanati, *Les énoncés performatifs* (1981), et Pascal Engel, *La norme du vrai* (1989). D'autres repères (collections, éditeurs, encyclopédie en ligne) sont donnés dans « Analytique et continentale : un clivage et ses passages », section « La philosophie analytique en France ».",
        },
        {
          b: "retenir",
          t: [
            "Foyers : Iéna, Cambridge, Vienne et Berlin, Lwów-Varsovie, Oxford, Harvard et Princeton, Pittsburgh, l'Australie ; aujourd'hui, partout.",
            "La tradition n'est ni seulement anglaise, ni seulement masculine.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "critiques",
      titre: "Ce qu'on lui reproche",
      blocs: [
        {
          b: "p",
          t: "Une tradition qui fait de la critique sa méthode ne peut s'étonner d'être critiquée. Les reproches viennent du dehors (d'autres traditions) et du dedans (les analytiques eux-mêmes). Chacun a reçu des réponses ; on les présente ensemble, pour que tu puisses juger.",
        },
        {
          b: "ex",
          titre: "le reproche le plus courant, en une image",
          t: "On compare parfois le philosophe analytique à quelqu'un qui passe sa vie à affûter son couteau sans jamais rien couper : à force de définir et de distinguer, il ne répondrait plus aux grandes questions (le sens de la vie, la mort, le mal). La réponse habituelle tient dans la même image : un couteau mal affûté coupe mal, et bien des réponses aux grandes questions échouent faute de distinctions.",
        },
        { b: "h", t: "Les reproches venus du dehors" },
        {
          b: "cartes",
          items: [
            { titre: "Le scientisme", t: "**Reproche** : la tradition croirait que seule la science connaît, et ferait de la philosophie sa servante. Bernard Williams (« Philosophy as a Humanistic Discipline », 2000) demande, de l'intérieur même, que la philosophie reste une discipline humaniste. **Réponse** : le scientisme n'est qu'une branche de la tradition ; le second Wittgenstein, Strawson ou Plantinga le combattent avec les mêmes outils." },
            { titre: "L'oubli de l'histoire", t: "**Reproche** : on traiterait Platon ou Kant comme des collègues d'aujourd'hui, sans souci du contexte (l'anachronisme), ou l'on ne les lirait plus. **Réponse** : l'histoire analytique de la philosophie (reconstruire les arguments d'un auteur avec rigueur et précaution) est devenue un domaine majeur, jusque dans l'étude de la falsafa et du kalām (les travaux de Peter Adamson sur Rāzī, par exemple ; voir « Méthodes analytiques et pensée islamique : kalām et falsafa relus »), et l'histoire de la tradition elle-même est étudiée depuis les années 1980." },
            { titre: "La technicité stérile", t: "**Reproche** : des débats minuscules, une scolastique de spécialistes. Ernest Gellner (*Words and Things*, 1959, avec une préface de Russell) accuse la philosophie d'Oxford de réduire la philosophie à l'étude des mots (l'attaque et la querelle qu'elle déclenche sont racontées dans « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice », section « Critiques, déclin et héritage ») ; Herbert Marcuse (*L'Homme unidimensionnel*, 1964) reproche à l'analyse du langage de se borner à décrire ce qui est, sans plus rien critiquer. **Réponse** : le travail par problèmes précis est la condition des progrès ; et depuis 1970 la tradition s'est saisie de la justice, de la bioéthique, de la guerre, de la pauvreté (Rawls, Peter Singer)." },
            { titre: "Le culte de la clarté", t: "**Reproche** : une clarté de surface, qui écarte d'avance ce qui ne se dit pas simplement, et un mépris pour les autres traditions (l'affaire du doctorat de Derrida à Cambridge, en 1992, est racontée dans « Analytique et continentale : un clivage et ses passages », section « Derrida, Searle et Rorty : polémiques et ponts »). **Réponse** : la clarté est une exigence de discussion, non un jugement sur les sujets dignes d'intérêt ; et les passages entre traditions sont nombreux (même chapitre, section « Les passages : herméneutique, analyse, phénoménologie »)." },
          ],
        },
        { b: "h", t: "Les critiques internes" },
        {
          b: "cartes",
          items: [
            { titre: "Wittgenstein contre lui-même", t: "Les *Recherches philosophiques* (1953) critiquent le *Tractatus* : il n'y a pas, sous le langage, une forme logique cachée et unique, mais des usages multiples (« La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice », section « Le second Wittgenstein : décrire la grammaire, dissoudre les problèmes »)." },
            { titre: "Quine contre l'analyse", t: "Si aucune vérité n'est vraie par le seul sens des mots, l'analyse conceptuelle perd son statut de savoir a priori : ses résultats deviennent révisables comme le reste de notre théorie (chapitre « Quine : les deux dogmes, le holisme et le naturalisme »)." },
            { titre: "Rorty et le miroir", t: "*L'Homme spéculaire* (1979) met en cause l'image de l'esprit comme miroir de la nature, et avec elle l'idée d'une philosophie qui fonde les autres savoirs ; voir « Analytique et continentale : un clivage et ses passages », section « Derrida, Searle et Rorty : polémiques et ponts »." },
            { titre: "La philosophie expérimentale", t: "Depuis les années 2000, des philosophes soumettent à des enquêtes les intuitions invoquées comme évidentes, et rapportent qu'elles varient selon les personnes et les cultures (Weinberg, Nichols et Stich, 2001, sur des cas de Gettier ; Machery et ses collègues, 2004, sur un cas de Kripke). Ces résultats restent discutés : pour les cas de Gettier, des études plus larges (Kim et Yuan, 2015 ; Machery et ses collègues, « Gettier Across Cultures », 2017) n'ont pas retrouvé la variation annoncée. **Réponses** : les philosophes seraient des experts, dont les intuitions valent mieux ; ou bien les intuitions ne sont que des jugements ordinaires, à discuter comme les autres (Williamson). Voir « Les méthodes : analyse, explication, intuitions, expériences de pensée », section « Les intuitions et la philosophie expérimentale »." },
            { titre: "La fin du tournant linguistique", t: "Timothy Williamson et la métaphysique contemporaine soutiennent que la plupart des questions philosophiques portent sur le monde, non sur les mots ou les concepts (voir « Les fondateurs : Frege, Moore et Russell », section « Le tournant linguistique »)." },
          ],
        },
        {
          b: "piege",
          titre: "critiquer une période n'est pas critiquer une tradition",
          t: "Beaucoup de reproches visent une période (le positivisme logique, la philosophie d'Oxford des années 1950) et sont ensuite étendus à toute la tradition. Avant d'accepter ou de rejeter un reproche, demande : qui vise-t-il, à quelle époque, et vaut-il encore pour les autres ? C'est la question même de ce chapitre : si la tradition n'a pas d'essence commune, un reproche général a peu de chances de la toucher tout entière.",
        },
        {
          b: "retenir",
          t: [
            "Reproches du dehors : scientisme, oubli de l'histoire, technicité, culte de la clarté ; chacun vise surtout une période, et chacun a ses réponses.",
            "Critiques internes : le second Wittgenstein, Quine, Rorty, la philosophie expérimentale, Williamson.",
            "Un reproche général suppose une essence commune, que la tradition n'a peut-être pas.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── idee
    qcm("d01", 1, ["idee"], "Selon la définition d'attente de ce chapitre, quel double travail la philosophie analytique met-elle au premier plan ?", [
      o("Clarifier les concepts et les énoncés, puis reconstruire explicitement les arguments.", "C'est la définition d'attente : clarifier, puis examiner les raisons pas à pas, souvent avec la logique moderne.", true),
      o("Construire un système qui explique tout à partir d'un principe unique.", "C'est l'ambition de certains grands systèmes ; la tradition analytique travaille plutôt par problèmes."),
      o("Commenter les textes anciens sans juger leurs arguments.", "Le commentaire peut faire partie du travail, mais la tradition met l'accent sur l'évaluation des arguments."),
      o("Raconter l'histoire des idées dans l'ordre chronologique.", "L'histoire des idées est une discipline voisine ; ce n'est pas ce qui caractérise la tradition."),
    ]),
    vf("d02", 1, ["idee"], "Un joueur de loto croit sans aucune raison que le 7 sortira, et le 7 sort : la plupart des gens jugent qu'il savait que le 7 sortirait.", false, "On juge qu'il a eu de la chance. Le cas montre qu'une croyance vraie ne suffit pas pour savoir : la définition « savoir = croire vrai » est réfutée par un seul cas."),
    qcm("d03", 2, ["idee", "methode"], "À quoi sert le cas du joueur de loto dans la première section ?", [
      o("À montrer que « croire quelque chose de vrai » n'est pas une définition suffisante de « savoir ».", "On propose une définition, puis un cas la met en échec : c'est le geste analytique en miniature.", true),
      o("À montrer qu'on ne peut rien savoir.", "Le cas ne dit pas qu'on ne sait rien ; il dit seulement que la croyance vraie ne suffit pas."),
      o("À définir le hasard.", "Le hasard intervient dans l'exemple, mais la question porte sur le savoir."),
      o("À prouver que les croyances vraies sont rares.", "Le cas ne dit rien de la fréquence des croyances vraies."),
    ]),
    // ── nom
    vf("d04", 1, ["nom"], "L'« analytique existentiale » de Heidegger, dans *Être et temps* (1927), est un texte de la philosophie analytique.", false, "Le mot est le même, la tradition est autre : Heidegger décrit les structures de l'existence humaine, dans la tradition phénoménologique. L'adjectif de « philosophie analytique » vient de l'analyse logique et conceptuelle."),
    qcm("d05", 2, ["nom"], "À quelle époque l'expression « philosophie analytique » se répand-elle ?", [
      o("Dans les années 1930.", "En Grande-Bretagne d'abord (une école de Cambridge de l'analyse, la revue *Analysis*, 1933), puis aux États-Unis (Ernest Nagel, 1936).", true),
      o("Au XVIIᵉ siècle, avec Descartes.", "Descartes invente la géométrie analytique, qui n'a rien à voir avec la tradition."),
      o("En 1879, avec l'*Idéographie* de Frege.", "Frege fonde la nouvelle logique, mais ne parle pas de « philosophie analytique »."),
      o("Dans les années 1990.", "Bien plus tôt : le nom est déjà courant après 1945."),
    ]),
    qcm("d06", 2, ["nom"], "Un jugement « analytique » au sens de Kant est…", [
      o("un jugement dont le prédicat est contenu dans le concept du sujet, comme « tout corps est étendu ».", "C'est le sens kantien : un autre sens du mot, à ne pas confondre avec le nom de la tradition.", true),
      o("un jugement prononcé par un philosophe analytique.", "Kant (1781) est bien antérieur à la tradition ; « analytique » qualifie chez lui un type de jugement."),
      o("un jugement établi par l'expérience.", "Un jugement établi par l'expérience est, chez Kant, synthétique a posteriori."),
      o("un jugement de valeur morale.", "La distinction kantienne ne porte pas sur les valeurs, mais sur le rapport du prédicat au sujet."),
    ]),
    // ── analyse
    qcm("d07", 1, ["analyse"], "Pour arriver à l'heure, tu pars de l'heure du rendez-vous et tu remontes jusqu'à l'heure où tu dois te réveiller. Quelle conception de l'analyse ce geste illustre-t-il ?", [
      o("L'analyse régressive.", "Elle remonte de ce qu'on cherche à ce dont on dispose, comme les géomètres grecs décrits par Pappus.", true),
      o("L'analyse décompositionnelle.", "Elle décompose un concept en concepts plus simples ; ici, on remonte une chaîne de conditions."),
      o("L'analyse transformatrice.", "Elle traduit une phrase dans une autre forme ; ici, rien n'est reformulé."),
      o("La synthèse.", "La synthèse va dans l'autre sens : des principes vers ce qu'on cherche."),
    ]),
    qcm("d08", 2, ["analyse"], "« Un célibataire est un homme qui n'est pas marié. » Quelle conception de l'analyse cette définition illustre-t-elle ?", [
      o("L'analyse décompositionnelle.", "Le concept « célibataire » est décomposé en concepts plus simples, « homme » et « non marié ».", true),
      o("L'analyse régressive.", "On ne remonte pas d'un problème à ses principes : on décompose un concept."),
      o("L'analyse transformatrice.", "On ne récrit pas une phrase dans une forme logique cachée : on donne les composants d'un concept."),
      o("Aucune analyse : c'est une simple description.", "Donner les conditions d'application d'un concept est justement l'analyse décompositionnelle."),
    ]),
    vf("d09", 2, ["analyse"], "Selon Michael Beaney, les trois conceptions de l'analyse s'excluent : un même auteur n'en pratique jamais qu'une.", false, "Elles coexistent souvent chez un même auteur : Russell remonte aux principes de l'arithmétique (régressive) en récrivant les phrases dans une forme logique (transformatrice)."),
    {
      id: "d10",
      niveau: 3,
      notions: ["analyse"],
      type: "formaliser",
      phrase: "Est célibataire tout homme qui n'est pas marié, et seulement lui.",
      dictionnaire: { C: "x est célibataire", H: "x est un homme", M: "x est marié" },
      attendue: "∀x(Cx ↔ (Hx ∧ ¬Mx))",
      explication: "« Tout… et seulement lui » donne un biconditionnel sous un quantificateur universel : la condition est nécessaire et suffisante.",
    },
    {
      id: "d11",
      niveau: 3,
      notions: ["analyse"],
      type: "validite",
      premisses: ["∀x(Cx ↔ (Hx ∧ ¬Mx))", "Ca"],
      conclusion: "¬Ma",
      explication: "Si l'analyse est vraie et que a est célibataire, a est un homme non marié : la condition nécessaire se lit de gauche à droite dans le biconditionnel.",
    },
    {
      id: "d12",
      niveau: 4,
      notions: ["analyse", "methode"],
      type: "contremodele",
      vraies: ["∀x(Cx → (Hx ∧ ¬Mx))"],
      fausses: ["∀x((Hx ∧ ¬Mx) → Cx)"],
      consigne: "Construis une structure où tout célibataire est un homme non marié, mais où quelque homme non marié n'est pas célibataire (le moine, le veuf). Que montre-t-elle sur l'analyse « célibataire = homme non marié » ?",
      explication: "Il suffit d'un élément qui est H, pas M, et pas C. La condition est alors nécessaire sans être suffisante : un seul cas réfute le « si et seulement si ».",
    },
    // ── forme-logique
    {
      id: "d13",
      niveau: 2,
      notions: ["forme-logique"],
      type: "formaliser",
      phrase: "Les licornes n'existent pas.",
      dictionnaire: { L: "x est une licorne" },
      attendue: "¬∃x Lx",
      explication: "La phrase ne parle d'aucune licorne : elle dit que rien ne tombe sous le concept. « Exister » devient le quantificateur ∃, sous une négation.",
    },
    qcm("d14", 2, ["forme-logique"], "Dans l'analyse de « les licornes n'existent pas » par $¬∃x Lx$, que devient le verbe « exister » ?", [
      o("Le quantificateur $∃$ : la phrase dit que rien ne tombe sous le concept de licorne.", "C'est l'analyse de Frege et de Russell : l'existence n'est pas un prédicat des choses.", true),
      o("Un prédicat qu'on refuse à certaines choses, les licornes.", "C'est ce que suggère la forme grammaticale, et c'est ce qui crée l'énigme : de quoi parle-t-on, s'il n'y a pas de licornes ?"),
      o("Le nom propre d'un objet.", "Rien, dans la formule, ne nomme un objet."),
      o("Il disparaît sans laisser de trace dans la formule.", "Il ne disparaît pas : il est exprimé par $∃$, sous la négation."),
    ]),
    {
      id: "d15",
      niveau: 3,
      notions: ["forme-logique"],
      type: "formaliser",
      phrase: "Rien n'est à la fois rond et carré.",
      dictionnaire: { R: "x est rond", K: "x est carré" },
      attendue: "¬∃x(Rx ∧ Kx)",
      explication: "« Rien » n'est pas le nom d'une chose étrange : c'est une négation devant un quantificateur existentiel. On peut aussi écrire ∀x ¬(Rx ∧ Kx), qui est équivalent.",
    },
    vf("d16", 4, ["forme-logique"], "La forme grammaticale d'une phrase et sa forme logique coïncident toujours.", false, "« Les licornes n'existent pas » a un sujet grammatical (« les licornes ») ; sa forme logique, $¬∃x Lx$, n'a pas de sujet. L'écart entre les deux formes est le point de départ de l'analyse transformatrice."),
    // ── methode
    qcm("d17", 3, ["methode"], "Pourquoi la définition de la philosophie analytique par la seule méthode de l'analyse est-elle jugée trop large ?", [
      o("Parce qu'Aristote, Descartes, Kant, Husserl ou les théologiens du kalām analysent aussi.", "Analyser les sens d'un terme ou décomposer un jugement n'est pas propre à la tradition.", true),
      o("Parce que les philosophes analytiques n'analysent jamais rien.", "Ils analysent beaucoup ; le problème est que d'autres le font aussi."),
      o("Parce que l'analyse a été inventée en 1950.", "Le mot et la pratique remontent aux géomètres grecs."),
      o("Parce que l'analyse ne concerne que la chimie.", "Le mot a des sens philosophiques depuis l'Antiquité."),
    ]),
    qcm("d18", 4, ["methode"], "Et pourquoi la même définition est-elle aussi jugée trop étroite ?", [
      o("Parce que des figures centrales de la tradition, le second Wittgenstein, Quine ou Strawson, se méfient de l'analyse comme décomposition.", "Une définition qui exclut des figures centrales est trop étroite.", true),
      o("Parce que Frege n'a jamais écrit de logique.", "Frege est l'inventeur de la logique moderne."),
      o("Parce que l'analyse est interdite en philosophie.", "Rien ne l'interdit ; la question est de savoir si elle définit la tradition."),
      o("Parce que la tradition ne compte que trois philosophes.", "Elle en compte des milliers ; c'est justement pourquoi une définition doit les couvrir."),
    ]),
    qcm("d19", 3, ["methode", "analyse"], "Chez Descartes et chez Newton, qu'est-ce qui oppose l'analyse à la synthèse ?", [
      o("L'analyse est une méthode de découverte, qui remonte de ce qu'on cherche aux principes ; la synthèse, une méthode d'exposition, qui redescend des principes aux conséquences.", "C'est le sens hérité des géomètres grecs (l'analyse régressive de Pappus), avant que Moore et Russell n'appliquent l'analyse aux concepts et aux propositions.", true),
      o("L'analyse relève de l'expérience, la synthèse des mathématiques.", "Newton dit que les deux méthodes valent en mathématiques comme en philosophie naturelle ; ce qui les distingue, c'est le sens du parcours."),
      o("L'analyse porte sur les mots, la synthèse sur les choses.", "C'est une confusion avec le tournant linguistique, bien plus tardif."),
      o("Ce sont deux noms d'une même méthode.", "Elles parcourent le même chemin en sens inverse : l'une pour trouver, l'autre pour exposer."),
    ]),
    // ── style
    vf("d20", 1, ["style"], "Selon Dagfinn Føllesdal, le trait le plus distinctif de la philosophie analytique est le souci de l'argumentation et de la justification.", true, "C'est sa thèse : plus que des doctrines communes, les analytiques partagent l'exigence de donner des arguments explicites et de les examiner."),
    qcm("d21", 2, ["style"], "Lequel de ces traits N'EST PAS un trait du style analytique ?", [
      o("Préférer la suggestion à l'argument, pour ne pas s'exposer à la critique.", "C'est l'inverse de l'idéal analytique, qui veut que chaque thèse s'expose à la critique.", true),
      o("Définir les termes qu'on emploie.", "C'est un trait central du style analytique (la clarté)."),
      o("Numéroter les prémisses d'un argument.", "C'est une manière courante de rendre l'argument explicite."),
      o("Discuter des contre-exemples.", "Les exemples et contre-exemples sont l'un des moyens favoris de la tradition."),
    ]),
    qcm("d22", 3, ["style"], "Pourquoi le style ne suffit-il pas à définir la tradition ?", [
      o("Parce que d'autres traditions argumentent avec rigueur (Thomas d'Aquin, le kalām) et que des œuvres analytiques majeures sont difficiles à lire.", "Le style est un idéal partagé et une affaire de degré, non un critère d'appartenance.", true),
      o("Parce que les philosophes analytiques n'ont pas de style.", "Ils en ont un, que la section décrit."),
      o("Parce que la clarté est un défaut en philosophie.", "Ce n'est pas l'objection : la clarté est une vertu, simplement pas un monopole."),
      o("Parce que le style ne s'apprend pas.", "Le style s'apprend ; la question est de savoir s'il définit la tradition."),
    ]),
    // ── reconstruction
    {
      id: "d23",
      niveau: 3,
      notions: ["reconstruction"],
      type: "validite",
      premisses: ["∀x∃y Cyx"],
      conclusion: "∃y∀x Cyx",
      consigne: "« Tout ce qui arrive a une cause, donc une même chose est cause de tout ce qui arrive » ($Cyx$ : « y est cause de x »). L'argument est-il valide ?",
      explication: "Non : chaque chose peut avoir sa cause sans qu'une seule chose cause tout (comme chacun a une mère sans qu'il y ait une mère de tous). C'est le sophisme de l'inversion des quantificateurs.",
    },
    qcm("d24", 2, ["reconstruction"], "« Tout le monde a une mère, donc quelqu'un est la mère de tout le monde. » Quelle est la faute ?", [
      o("L'inversion des quantificateurs : de « pour tout x il existe un y » on passe à « il existe un y pour tout x ».", "Avec $Myx$ pour « y est la mère de x », la prémisse s'écrit $∀x∃y Myx$ et la conclusion $∃y∀x Myx$ ; la première n'entraîne pas la seconde.", true),
      o("La prémisse est fausse.", "Elle est vraie ; c'est le passage à la conclusion qui ne vaut pas."),
      o("Il n'y a aucune faute.", "La conclusion est absurde alors que la prémisse est vraie : l'argument n'est pas valide."),
      o("Un cercle vicieux.", "La conclusion n'est pas supposée dans la prémisse : c'est un problème d'ordre des quantificateurs."),
    ]),
    {
      id: "d25",
      niveau: 4,
      notions: ["reconstruction"],
      type: "validite",
      premisses: ["∃y∀x Cyx"],
      conclusion: "∀x∃y Cyx",
      explication: "Dans ce sens-là, l'inférence est valide : s'il existe une cause de tout, chaque chose a une cause (celle-là). L'ordre « il existe… pour tout… » est le plus fort des deux.",
    },
    qcm("d26", 5, ["reconstruction", "style"], "Un défenseur d'un argument cosmologique répond à l'objection de l'inversion des quantificateurs. Quelle réponse est pertinente ?", [
      o("Son argument ne passe pas de « tout a une cause » à « une même cause pour tout » ; il s'appuie sur d'autres prémisses, comme l'impossibilité d'une régression infinie de causes ou la contingence du monde.", "C'est la bonne réponse : l'objection ne vaut que contre la version fautive ; une reconstruction charitable cherche les vraies prémisses.", true),
      o("La logique ne s'applique pas quand on parle de Dieu.", "C'est renoncer à argumenter ; et l'argument cosmologique se veut précisément un raisonnement."),
      o("L'inversion des quantificateurs devient valide quand il s'agit de causes.", "La validité dépend de la forme, non du sujet : le contre-exemple de la mère suffit."),
      o("Il suffit de croire la conclusion pour que l'argument soit valide.", "La validité ne dépend pas de ce qu'on croit de la conclusion."),
    ]),
    {
      id: "d27",
      niveau: 3,
      notions: ["reconstruction"],
      type: "formaliser",
      phrase: "Tout événement a une cause.",
      dictionnaire: { E: "x est un événement", C: "x est cause de y" },
      attendue: "∀x(Ex → ∃y Cyx)",
      explication: "Pour tout x, si x est un événement, il existe un y qui en est la cause. Attention à l'ordre des places : Cyx se lit « y est cause de x ».",
    },
    // ── doctrine
    qcm("d28", 2, ["doctrine"], "Le critère de Dummett (rendre compte de la pensée par le langage, et seulement ainsi) est une définition par la doctrine. Que faut-il pour la réfuter ?", [
      o("Un seul philosophe analytique qui ne soutient pas cette thèse, comme Moore ou le premier Russell, qui analysent des propositions tenues pour indépendantes des mots.", "Une définition par la doctrine dit « tout philosophe analytique soutient D » : un seul contre-exemple suffit. Les objections propres à ce critère (Evans, Glock) sont discutées dans « Analytique et continentale : un clivage et ses passages ».", true),
      o("Montrer que la thèse est fausse.", "Une tradition pourrait se définir par une thèse fausse que tous ses membres soutiendraient : ce qui réfute la définition, c'est un membre qui ne la soutient pas, non la fausseté de la thèse."),
      o("Trouver de nombreux philosophes analytiques qui la soutiennent.", "Des cas favorables, si nombreux soient-ils, ne prouvent pas un énoncé universel ; ils ne le réfutent pas non plus."),
      o("Montrer que Dummett n'était pas lui-même un philosophe analytique.", "Dummett est une figure de la tradition ; et la valeur d'une définition ne dépend pas de l'appartenance de son auteur."),
    ]),
    {
      id: "d29",
      niveau: 3,
      notions: ["doctrine"],
      type: "validite",
      premisses: ["A(quine) ∧ ¬D(quine)"],
      conclusion: "¬∀x(Ax → Dx)",
      consigne: "$A$ : « est un philosophe analytique » ; $D$ : « accepte la distinction de l'analytique et du synthétique ». L'argument est-il valide ?",
      explication: "Oui : un seul individu qui est A sans être D suffit à réfuter « tout A est D ». C'est pourquoi une définition par la doctrine tombe devant un seul contre-exemple.",
    },
    qcm("d30", 3, ["doctrine"], "Quel philosophe est le contre-exemple le plus direct à une définition de la tradition par la distinction de l'analytique et du synthétique ?", [
      o("Quine, qui la rejette en 1951 et reste une figure majeure de la tradition.", "« Les deux dogmes de l'empirisme » attaque précisément cette distinction.", true),
      o("Carnap.", "Carnap la défend : il en fait la clé de sa philosophie."),
      o("Frege.", "Frege emploie la distinction (il redéfinit l'analytique) ; il ne la rejette pas."),
      o("Kant.", "Kant l'a posée, mais il n'est pas un philosophe analytique ; il ne peut donc pas servir de contre-exemple."),
    ]),
    vf("d31", 4, ["doctrine"], "Moore et Russell, au début du XXᵉ siècle, rejetaient toute métaphysique.", false, "Ils se demandaient ce qu'il y a vraiment ; l'atomisme logique de Russell est une métaphysique. Comme le note Simon Blackburn, la tradition n'est pas née contre la métaphysique, mais contre ses formes indisciplinées ; le refus de la métaphysique est surtout viennois."),
    qcm("d32", 4, ["doctrine"], "Quelle différence y a-t-il entre le tournant linguistique au sens méthodologique et au sens doctrinal ?", [
      o("Le premier dit qu'on avance en examinant comment on parle ; le second, que les problèmes philosophiques sont des problèmes de langage.", "Presque tous acceptent le premier comme outil ; beaucoup refusent le second, que vise le critère de Dummett.", true),
      o("Le premier concerne la logique, le second la grammaire.", "La différence porte sur la force de la thèse, non sur la discipline."),
      o("Il n'y a aucune différence.", "La distinction est importante : les contre-exemples à Dummett ne touchent que le sens doctrinal."),
      o("Le premier est continental, le second analytique.", "Les deux sens concernent la tradition analytique."),
    ]),
    qcm("d33", 5, ["doctrine"], "Un historien propose : « est philosophe analytique quiconque soutient au moins une des doctrines candidates (tournant linguistique, refus de la métaphysique, distinction analytique/synthétique, antipsychologisme, naturalisme) ». Quel est le défaut de cette définition ?", [
      o("Elle inclut trop : Kant soutient la distinction de l'analytique et du synthétique, Husserl l'antipsychologisme ; et elle ne dit plus ce que les membres ont en commun.", "Une disjonction de doctrines élargit la définition au point d'y faire entrer d'autres traditions, sans rien expliquer de l'unité de celle-ci.", true),
      o("Elle exclut Quine, qui rejette la distinction de l'analytique et du synthétique.", "Quine soutient le naturalisme, qui figure dans la liste : il est inclus."),
      o("Elle est contradictoire.", "Elle n'a rien de contradictoire ; elle est seulement trop large."),
      o("Elle n'a aucun défaut : une définition large vaut mieux qu'une définition étroite.", "Une définition trop large ne distingue plus la tradition de ses voisines : c'est un défaut aussi grave que l'étroitesse."),
    ]),
    // ── genealogie
    qcm("d34", 2, ["genealogie"], "Selon Hans-Johann Glock, qu'est-ce qui tient ensemble la philosophie analytique ?", [
      o("Des liens d'influence et un air de famille, sans trait commun à tous.", "C'est sa conclusion : une tradition définie par l'histoire et par des ressemblances qui se recoupent.", true),
      o("Une doctrine unique que tous acceptent.", "Glock montre justement qu'aucune doctrine n'est partagée par tous."),
      o("La langue anglaise.", "Glock rejette la définition géographique et linguistique."),
      o("Un sujet unique, le langage.", "La tradition traite de tous les sujets."),
    ]),
    qcm("d35", 3, ["genealogie"], "Bernard Bolzano (1781-1848), d'après la définition historique, est plutôt…", [
      o("un ancêtre : l'air de famille est fort, mais son influence sur la tradition est indirecte et tardive.", "Il distingue déjà les propositions en soi des pensées et définit la conséquence ; on ne le lit en Angleterre que bien plus tard.", true),
      o("un membre à part entière de l'école d'Oxford.", "Bolzano meurt en 1848, à Prague ; Oxford ne devient un foyer qu'après 1945."),
      o("un adversaire de la logique.", "C'est au contraire un grand logicien."),
      o("un phénoménologue.", "Il précède la phénoménologie, qui naît avec Husserl vers 1900."),
    ]),
    qcm("d36", 4, ["genealogie"], "Pourquoi le seul lien d'influence ne suffit-il pas à définir la tradition ?", [
      o("Il inclut trop (Derrida a lu Austin, Carnap a lu Heidegger) et menace de tourner en rond (est analytique ce qui vient des analytiques).", "D'où la nécessité de joindre l'air de famille à l'influence.", true),
      o("Parce que les philosophes analytiques ne se lisent pas entre eux.", "Ils se lisent et se répondent sans cesse ; c'est un trait de la tradition."),
      o("Parce que l'influence ne peut pas être prouvée.", "On peut souvent l'établir (lectures, correspondances, enseignement) ; le problème est ailleurs."),
      o("Parce que seuls les Anglais s'influencent.", "L'influence traverse les pays : Frege, Vienne, Lwów, Oxford."),
    ]),
    vf("d37", 4, ["genealogie"], "Pour Aaron Preston (2007), la philosophie analytique a toujours eu une doctrine commune bien définie.", false, "C'est l'inverse : il soutient qu'elle n'a jamais eu d'unité de doctrine et que le nom ne désigne plus qu'une communauté sociale. C'est la position la plus sceptique sur la définition de la tradition."),
    // ── fausses-pistes
    vf("d38", 1, ["fausses-pistes"], "La philosophie analytique est née uniquement en Angleterre et aux États-Unis.", false, "Frege est allemand, le Cercle de Vienne autrichien, l'école de Lwów-Varsovie polonaise : l'étiquette « anglo-saxonne » est fausse pour les origines comme pour le présent."),
    qcm("d39", 2, ["fausses-pistes"], "Pourquoi la définition de la tradition par le sujet traité (la logique, le langage) échoue-t-elle ?", [
      o("Parce que la tradition traite de tous les domaines, de l'éthique à la religion.", "Depuis longtemps, l'esprit, la morale, la politique, l'art, la religion font partie de ses objets.", true),
      o("Parce que les analytiques ne s'intéressent pas au langage.", "Ils s'y intéressent beaucoup, mais pas exclusivement."),
      o("Parce que la logique n'est pas une partie de la philosophie.", "La logique est une discipline philosophique ; ce n'est pas la raison de l'échec."),
      o("Parce que d'autres traditions n'ont aucun sujet.", "Toute tradition a ses sujets ; le problème est que la tradition analytique les a tous."),
    ]),
    // ── frontieres
    qcm("d40", 2, ["frontieres"], "Pourquoi la frontière entre la philosophie analytique et la logique est-elle poreuse ?", [
      o("Parce que la logique philosophique (modale, temporelle, épistémique, déontique) est née en grande partie dans la tradition, et que la logique y sert d'instrument.", "Logiciens et philosophes analytiques sont souvent les mêmes personnes, de Frege et Russell à Kripke et Lewis.", true),
      o("Parce que la logique est une branche de la psychologie.", "C'est la thèse que les fondateurs ont combattue (l'antipsychologisme)."),
      o("Parce que les philosophes analytiques refusent la logique.", "C'est l'inverse : ils en font un outil central."),
      o("Parce que la logique n'existait pas avant 1900.", "La logique remonte à Aristote ; c'est la logique moderne qui naît à la fin du XIXᵉ siècle."),
    ]),
    qcm("d41", 3, ["frontieres"], "Que désigne l'adjectif dans « thomisme analytique » ou « théologie analytique » ?", [
      o("Une manière de travailler (clarté, argument explicite, logique) appliquée à une autre tradition ou à un autre objet.", "L'adjectif est devenu un nom de méthode, détaché de la question de l'appartenance historique.", true),
      o("Une doctrine qui réduit la théologie à l'analyse du langage.", "La théologie analytique ne soutient pas cette réduction : elle emploie des méthodes."),
      o("Une école fondée par Frege.", "Frege n'a rien fondé de tel."),
      o("Le jugement analytique de Kant appliqué à Dieu.", "C'est une confusion avec le sens kantien du mot."),
    ]),
    vf("d42", 3, ["frontieres"], "Le pragmatisme américain et la philosophie analytique sont deux traditions sans contact.", false, "Quine, Putnam, Rorty, Brandom se réclament du pragmatisme ; Peirce est un grand logicien. La frontière est poreuse, au point qu'on parle de néopragmatisme."),
    // ── periodes
    qcm("d43", 1, ["periodes"], "Quelle période correspond à l'empirisme logique du Cercle de Vienne ?", [
      o("De 1929 à 1950 environ.", "Le manifeste du Cercle date de 1929 ; l'exil des années 1930 le disperse, et la critique de Quine (1951) ouvre une autre période.", true),
      o("De 1879 à 1914.", "C'est la période de la fondation (Frege, Moore, Russell)."),
      o("De 1945 à 1965.", "C'est surtout la période d'Oxford et du langage ordinaire."),
      o("Depuis 1970.", "C'est la période de la renaissance de la métaphysique."),
    ]),
    qcm("d44", 2, ["periodes"], "Dans quel ordre ces œuvres ont-elles paru : « De la dénotation » de Russell, le *Tractatus* de Wittgenstein, « Les deux dogmes de l'empirisme » de Quine, *La logique des noms propres* de Kripke ?", [
      o("« De la dénotation », le *Tractatus*, « Les deux dogmes », *La logique des noms propres*.", "1905, 1921, 1951, puis les conférences de 1970 : fondation, atomisme logique, critique de l'empirisme, retour de la nécessité.", true),
      o("Le *Tractatus*, « De la dénotation », *La logique des noms propres*, « Les deux dogmes ».", "Russell (1905) précède Wittgenstein (1921), et Quine (1951) précède Kripke (1970)."),
      o("« Les deux dogmes », le *Tractatus*, « De la dénotation », *La logique des noms propres*.", "Quine écrit en 1951, bien après Russell et Wittgenstein."),
      o("*La logique des noms propres*, « De la dénotation », le *Tractatus*, « Les deux dogmes ».", "Kripke est le plus récent des quatre."),
    ]),
    qcm("d45", 3, ["periodes"], "Qu'est-ce que le naturalisme philosophique ?", [
      o("La thèse qu'il n'y a pas de philosophie première au-dessus des sciences : la philosophie est en continuité avec elles.", "C'est la position de Quine, qui domine une large part de la tradition depuis les années 1950.", true),
      o("L'amour de la nature et de l'écologie.", "C'est le sens courant du mot, non le sens philosophique."),
      o("La thèse que la logique est une science de la nature humaine.", "Ce serait plutôt du psychologisme ; le naturalisme est une thèse sur le rapport de la philosophie aux sciences."),
      o("Le refus de toute science.", "C'est l'inverse : le naturalisme prend les sciences pour modèle."),
    ]),
    vf("d46", 3, ["periodes"], "Entre 1929 et 1950, le positivisme logique a régné seul sur la philosophie analytique.", false, "À Cambridge, Moore et Wittgenstein enseignaient autre chose ; aux États-Unis, le pragmatisme continuait ; l'école de Lwów-Varsovie suivait sa voie. Les périodes sont des repères, non des doctrines officielles."),
    // ── ecoles
    qcm("d47", 2, ["ecoles"], "Quel foyer de la tradition est polonais ?", [
      o("L'école de Lwów-Varsovie (Twardowski, Łukasiewicz, Leśniewski, Kotarbiński, Ajdukiewicz, Tarski).", "Fondée à Lwów en 1895 par Twardowski, elle fut un grand foyer de logique.", true),
      o("Le Cercle de Vienne.", "Vienne est en Autriche."),
      o("Le groupe de Berlin.", "Berlin est en Allemagne."),
      o("L'école de Pittsburgh.", "Pittsburgh est aux États-Unis."),
    ]),
    qcm("d48", 3, ["ecoles", "periodes"], "Pourquoi le centre de gravité de la tradition passe-t-il en Amérique après 1945 ?", [
      o("Parce que beaucoup d'empiristes logiques ont fui le nazisme vers les États-Unis (Carnap, Reichenbach, Hempel, Tarski, Gödel).", "L'exil des années 1930 a transplanté une grande partie de la tradition.", true),
      o("Parce que Frege a enseigné à Harvard.", "Frege a enseigné toute sa vie à Iéna."),
      o("Parce que la tradition est née aux États-Unis.", "Elle est née en Allemagne, en Autriche et en Angleterre."),
      o("Parce que la philosophie a été interdite en Angleterre.", "Rien de tel : Oxford et Cambridge sont restés de grands foyers."),
    ]),
    vf("d49", 2, ["ecoles"], "Frege a enseigné à Iéna, où Carnap a suivi ses cours.", true, "Frege enseigne à Iéna de 1874 à 1918 ; Carnap suit ses cours entre 1910 et 1914, et transmettra son héritage."),
    // ── critiques
    qcm("d50", 2, ["critiques"], "Quel reproche Ernest Gellner (*Words and Things*, 1959) adresse-t-il à la philosophie d'Oxford ?", [
      o("Réduire la philosophie à l'étude des mots.", "C'est le cœur de l'attaque, à laquelle Russell apporte sa préface.", true),
      o("Faire trop de métaphysique.", "Gellner reproche l'inverse : un rétrécissement de la philosophie."),
      o("Ignorer la logique formelle.", "Ce n'est pas l'objet principal de son livre."),
      o("Être trop proche de la phénoménologie.", "Ce n'est pas son reproche."),
    ]),
    qcm("d51", 3, ["critiques"], "Que répondent les analytiques au reproche d'oublier l'histoire de la philosophie ?", [
      o("L'histoire analytique de la philosophie (reconstruire les arguments d'un auteur avec rigueur et précaution) est devenue un domaine majeur, jusque dans l'étude de la falsafa et du kalām.", "Et l'histoire de la tradition elle-même est étudiée depuis les années 1980.", true),
      o("L'histoire de la philosophie n'a aucun intérêt.", "C'est précisément ce que le reproche leur prête ; ce n'est pas une réponse."),
      o("Les philosophes anciens avaient tous tort.", "Ce n'est ni une réponse ni une thèse de la tradition."),
      o("L'histoire relève des historiens, pas des philosophes.", "C'est l'attitude que le reproche vise ; la réponse consiste à montrer qu'elle a été dépassée."),
    ]),
    qcm("d52", 4, ["critiques"], "Pourquoi un reproche adressé à « la philosophie analytique » en général est-il souvent mal ajusté ?", [
      o("Parce qu'il vise souvent une période (le positivisme logique, Oxford dans les années 1950) et suppose une essence commune que la tradition n'a peut-être pas.", "C'est la leçon des sections sur la définition : sans essence commune, un reproche global manque sa cible.", true),
      o("Parce que la philosophie analytique est au-dessus de toute critique.", "Elle se veut critique, donc critiquable."),
      o("Parce que tous les reproches sont faux.", "Plusieurs reproches touchent juste pour une période ou un auteur."),
      o("Parce que les critiques ne lisent pas l'anglais.", "Ce n'est pas un argument."),
    ]),
    {
      id: "d56",
      niveau: 4,
      notions: ["critiques"],
      type: "validite",
      premisses: ["A(quine) ∧ S(quine)"],
      conclusion: "∀x(Ax → Sx)",
      consigne: "$A$ : « est un philosophe analytique » ; $S$ : « est scientiste ». Un critique raisonne : « Quine est un philosophe analytique scientiste, donc les philosophes analytiques sont scientistes. » L'argument est-il valide ?",
      explication: "Non : un cas favorable ne fait pas une loi. Il suffit d'un philosophe analytique non scientiste (le second Wittgenstein, Plantinga) pour que la prémisse soit vraie et la conclusion fausse.",
    },
    qcm("d57", 5, ["critiques", "genealogie"], "Un critique affirme : « la philosophie analytique est scientiste, la preuve : Quine ». Que lui répondre, avec les outils de ce chapitre ?", [
      o("Qu'un cas favorable ne prouve pas un énoncé universel, qu'un seul contre-exemple le réfute (le second Wittgenstein, Plantinga), et qu'une tradition sans essence commune se prête mal aux reproches globaux.", "C'est la même logique que pour les définitions par la doctrine : « certains » n'entraîne pas « tous ».", true),
      o("Que Quine n'est pas un philosophe analytique.", "Quine est une figure majeure de la tradition ; nier cela, c'est fuir l'objection au lieu d'y répondre."),
      o("Que le scientisme est une vertu, donc que le reproche tombe.", "C'est une autre discussion ; elle ne répond pas au défaut logique du raisonnement."),
      o("Qu'aucun philosophe analytique n'a jamais été scientiste.", "C'est faux, et on remplacerait une généralisation hâtive par une autre."),
    ]),
    // ── critiques-internes
    qcm("d53", 3, ["critiques-internes"], "Quelle critique interne la philosophie expérimentale (Weinberg, Nichols et Stich, 2001) adresse-t-elle à la tradition ?", [
      o("Elle met à l'épreuve, par des enquêtes, les intuitions que les philosophes invoquent comme évidentes, et soutient qu'elles peuvent varier selon les personnes et les cultures.", "C'est une critique de l'usage des intuitions comme données. Mais un résultat doit être répliqué : la variation culturelle annoncée en 2001 pour les cas de Gettier n'a pas été retrouvée par des études plus larges (Kim et Yuan, 2015 ; Machery et ses collègues, « Gettier Across Cultures », 2017).", true),
      o("Elle a établi que l'intuition qu'on ne sait pas, dans les cas de Gettier, change d'une culture à l'autre.", "C'était le résultat annoncé en 2001 ; des études plus larges (Kim et Yuan, 2015 ; « Gettier Across Cultures », 2017) ne l'ont pas retrouvé : le verdict « il ne sait pas » paraît largement partagé. Ce n'est donc pas un fait acquis."),
      o("Elle soutient que les intuitions sont toujours fausses.", "Les enquêtes portent sur la stabilité et la variation des intuitions, non sur une fausseté systématique."),
      o("Elle remplace l'argument par le vote d'une majorité.", "Une enquête n'est pas un vote : elle met à l'épreuve une prémisse que le philosophe tenait pour évidente."),
    ]),
    vf("d54", 4, ["critiques-internes"], "La critique du *Tractatus* dans les *Recherches philosophiques* est une critique venue de l'extérieur de la tradition.", false, "Elle vient de Wittgenstein lui-même, qui critique sa première philosophie : c'est l'exemple même d'une critique interne."),
    qcm("d55", 5, ["critiques-internes", "methode"], "Si Quine a raison qu'aucun énoncé n'est vrai par le seul sens des mots, quelle conséquence en tirer pour l'analyse conceptuelle ?", [
      o("Elle perd son statut de savoir a priori garanti par le sens : ses résultats deviennent révisables comme le reste de notre théorie.", "C'est pourquoi la critique de Quine est une critique interne de la méthode même de la tradition.", true),
      o("Elle devient infaillible.", "C'est l'inverse : sans vérités de sens, elle perd sa garantie."),
      o("Elle n'a plus aucun objet.", "Elle garde un objet (nos concepts), mais pas son statut privilégié."),
      o("Elle se confond avec la phénoménologie.", "Ce n'est pas la conséquence que tire Quine."),
    ]),
  ],
};
