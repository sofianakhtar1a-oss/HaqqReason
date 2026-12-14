import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

/** Deux interprétations d'une même petite langue : l'interprétation voulue, puis la permutation de Putnam. */
const voulue = {
  domaine: ["Félix", "paillasson", "griotte", "cerisier"],
  constantes: { a: "Félix", b: "paillasson" },
  predicats: { Chat: ["Félix"], Tapis: ["paillasson"], Cerise: ["griotte"], Arbre: ["cerisier"], Sur: [["Félix", "paillasson"], ["griotte", "cerisier"]] },
};
const permutee = {
  domaine: ["Félix", "paillasson", "griotte", "cerisier"],
  constantes: { a: "griotte", b: "cerisier" },
  predicats: { Chat: ["griotte"], Tapis: ["cerisier"], Cerise: ["Félix"], Arbre: ["paillasson"], Sur: [["Félix", "paillasson"], ["griotte", "cerisier"]] },
};
const phrasesPutnam = ["Chat(a) ∧ Tapis(b) ∧ Sur(a, b)", "∃x∃y(Chat(x) ∧ Tapis(y) ∧ Sur(x, y))", "∀x(Chat(x) → ¬Cerise(x))", "∃x∃y(Cerise(x) ∧ Arbre(y) ∧ Sur(x, y))"];

/** Deux beurrages de tartine : l'un lent, l'autre dans la salle de bains. */
const deuxBeurrages = {
  domaine: ["jones", "toast", "salle", "e1", "e2"],
  constantes: { jones: "jones", toast: "toast", salle: "salle" },
  predicats: { Beurre: [["jones", "toast", "e1"], ["jones", "toast", "e2"]], Lent: ["e1"], Dans: [["e2", "salle"]] },
};

/** Le monde du logicien polonais : trois atomes et toutes leurs sommes. */
const mondePolonais = {
  domaine: ["x1", "x2", "x3", "x1+x2", "x1+x3", "x2+x3", "x1+x2+x3"],
  predicats: { Atome: ["x1", "x2", "x3"] },
};

export const davidsonKripkePutnam: Chapitre = {
  id: "davidson-kripke-putnam",
  titre: "Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique",
  resume:
    "Davidson : sens et conditions de vérité, interprétation radicale, principe de charité, monisme anomal ; Kripke : noms propres, désignateurs rigides, nécessaire a posteriori, suivre une règle ; Putnam : Terre jumelle, externalisme, réalisme interne.",
  notions: [
    { id: "tournant", nom: "Le tournant des années 1960-1970 : trois figures, leur place dans la tradition" },
    { id: "theorie-verite", nom: "Davidson : une théorie de la vérité comme théorie du sens (phrases T, compositionnalité, holisme)" },
    { id: "evenements", nom: "Davidson : forme logique, événements et méthode de la vérité en métaphysique" },
    { id: "interpretation", nom: "Davidson : interprétation radicale, charité, schèmes conceptuels, triangulation" },
    { id: "monisme-anomal", nom: "La place du monisme anomal et de l'externalisme dans le système de Davidson" },
    { id: "rigidite", nom: "Kripke : noms propres, désignateurs rigides, et ce que Kripke a changé" },
    { id: "especes", nom: "Kripke et Putnam : espèces naturelles, nécessaire a posteriori, essentialisme scientifique" },
    { id: "regle", nom: "Kripke : le paradoxe sceptique de la règle et la solution sceptique" },
    { id: "terre-jumelle", nom: "Putnam : la Terre jumelle, l'indexicalité, la division du travail et le stéréotype" },
    { id: "externalisme", nom: "L'externalisme et ses suites : contenu étroit, connaissance de soi, critiques" },
    { id: "modeles", nom: "Putnam : l'argument des modèles, la permutation, et la réponse de Lewis" },
    { id: "realisme-interne", nom: "Putnam : réalisme métaphysique, réalisme interne, relativité conceptuelle" },
    { id: "retour", nom: "Le retour de la métaphysique : bilan du tournant" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "trois-figures",
      titre: "Trois figures d'un tournant",
      blocs: [
        {
          b: "p",
          t: "Vers 1960, la philosophie analytique paraît avoir trouvé son régime. D'un côté, le naturalisme de Quine ramène l'ontologie à la science et se méfie des significations. De l'autre, la philosophie d'Oxford analyse les usages du langage ordinaire. En une quinzaine d'années, trois philosophes américains déplacent le centre de gravité. Donald Davidson fait de la **vérité** la clé du sens. Saul Kripke montre que la **référence** d'un nom ne passe pas par une description, et rend à la **nécessité** un statut métaphysique. Hilary Putnam tire de la référence une thèse sur l'esprit (les significations ne sont pas dans la tête), puis une thèse sur le **réalisme**. Sans l'avoir cherché, ils rouvrent la porte à la métaphysique, que le chapitre suivant parcourt.",
        },
        {
          b: "p",
          t: "Plusieurs de leurs thèses sont déjà exposées sur le site, et l'on ne les répète pas. La sémantique vériconditionnelle de Davidson, les noms propres de Kripke et la Terre jumelle de Putnam sont dans le chapitre « Sens, référence, vérité et signification » du domaine « Philosophie du langage ». La nécessité de l'identité, le nécessaire a posteriori, le contingent a priori et l'essentialisme de l'origine sont dans le chapitre « Identité, nécessité et référence : de Frege à Kripke » du domaine « Philosophie de l'identité ». Le monisme anomal et l'argument modal de Kripke contre la théorie de l'identité sont dans le chapitre « Identité, fonctionnalisme et causalité mentale » du domaine « Philosophie de l'esprit ». Ici, on les rappelle d'une phrase, on les situe dans l'histoire de la tradition, et l'on développe ce qui manque : la théorie de la vérité comme théorie du sens, les événements, l'interprétation radicale, les espèces naturelles, le paradoxe de la règle, l'argument des modèles et le réalisme interne.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Donald Davidson (1917-2003)",
              t: "Américain, formé à Harvard ; il travaille d'abord sur la théorie de la décision avec Patrick Suppes. Articles majeurs : « Actions, raisons et causes » (« Actions, Reasons, and Causes », 1963), « Vérité et signification » (« Truth and Meaning », 1967), « Les événements mentaux » (« Mental Events », 1970), « L'interprétation radicale » (« Radical Interpretation », 1973), « Sur l'idée même de schème conceptuel » (1974). Recueils : *Actions et événements* (*Essays on Actions and Events*, 1980) et *Enquêtes sur la vérité et l'interprétation* (*Inquiries into Truth and Interpretation*, 1984), tous deux traduits en 1993. Thèse centrale : comprendre une langue, c'est pouvoir interpréter ceux qui la parlent, et une théorie de la vérité pour cette langue donne cette compréhension.",
            },
            {
              titre: "Saul Kripke (1940-2022)",
              t: "Américain, logicien précoce : il publie en 1959 un théorème de complétude pour la logique modale, puis sa sémantique des mondes possibles (1963). Œuvres : *La logique des noms propres* (*Naming and Necessity*, conférences de 1970, publiées en 1972 puis en livre en 1980 ; traduction 1982), « Identité et nécessité » (1971), « Esquisse d'une théorie de la vérité » (1975), « Un puzzle sur la croyance » (1979), *Règles et langage privé* (*Wittgenstein on Rules and Private Language*, 1982 ; traduction 1996), *Référence et existence* (*Reference and Existence*, conférences de 1973, publiées en 2013). Thèse centrale : les noms propres et les termes d'espèces naturelles désignent rigidement, sans sens descriptif, et il y a des nécessités qu'on découvre a posteriori.",
            },
            {
              titre: "Hilary Putnam (1926-2016)",
              t: "Américain, logicien et philosophe des sciences, longtemps professeur à Harvard. Œuvres : « Les esprits et les machines » (« Minds and Machines », 1960), « La signification de ‹ signification › » (« The Meaning of ‹ Meaning › », 1975), *Mathématiques, matière et méthode* (1975), *Raison, vérité et histoire* (*Reason, Truth and History*, 1981 ; traduction 1984), *Les multiples visages du réalisme* (*The Many Faces of Realism*, 1987), *Représentation et réalité* (*Representation and Reality*, 1988). Il a changé d'avis en public, plusieurs fois : fonctionnaliste puis critique du fonctionnalisme, réaliste « métaphysique » puis « réaliste interne » puis « réaliste naturel ». Thèse centrale : la référence de nos mots dépend du monde et de la communauté, non seulement de ce qui se passe dans la tête.",
            },
          ],
        },
        {
          b: "histoire",
          titre: "Pourquoi un tournant ?",
          t: [
            "Trois facteurs l'expliquent. La logique modale reçoit, avec Kripke (1959-1963), une sémantique précise : on peut parler de nécessité sans flou (voir le chapitre « Des mégariques à Kripke » de la logique « Logique modale »). La critique de Quine contre la distinction de l'analytique et du synthétique ébranle l'idée que la philosophie se borne à analyser des significations (voir le chapitre « Quine : les deux dogmes, le holisme et le naturalisme » de ce domaine). Enfin, la sémantique formelle de Tarski, puis de Richard Montague (« English as a Formal Language », 1970), montre qu'on peut traiter une langue naturelle avec la rigueur d'un langage logique.",
            "Le « tournant linguistique » ne s'arrête donc pas : il se retourne. En étudiant le langage avec précision, on retrouve des questions sur le monde : qu'est-ce qu'un événement, une espèce naturelle, une propriété essentielle, et que veut dire être réaliste ?",
          ],
        },
        {
          b: "rem",
          titre: "D'autres acteurs du même mouvement",
          t: "Ruth Barcan Marcus tenait dès 1961 les noms propres pour de simples étiquettes (« tags ») ; Keith Donnellan (1966, 1970) distingue l'usage référentiel des descriptions et esquisse lui aussi une théorie historique des noms ; David Kaplan (« Demonstratives », 1977) bâtit la théorie de la **référence directe** des indexicaux (voir « Les indexicaux » dans « Sens, référence, vérité et signification ») ; Tyler Burge étend l'externalisme au contenu mental ; Michael Dummett défend un antiréalisme sémantique qui sert de repoussoir à tous (voir la section « Dummett : une source commune, Frege et Husserl » du chapitre « Analytique et continentale : un clivage et ses passages ») ; David Lewis, enfin, ouvre la métaphysique systématique du chapitre suivant.",
        },
        {
          b: "piege",
          titre: "« déictique » : deux sens à ne pas mêler",
          t: "En philosophie du langage, un **déictique** (ou indexical) est une expression dont la référence dépend du contexte d'énonciation (« je », « ici ») : c'est le sens de Kaplan. Certains vocabulaires de métaphysique, comme celui de Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004), appellent « deixis » la délimitation de l'étendue et de la durée d'une chose individuée. Le mot est le même, la notion est autre : ne transporte pas les thèses de Kaplan dans ce second usage.",
        },
        {
          b: "retenir",
          t: [
            "Davidson : la vérité comme clé du sens ; Kripke : la référence sans description et la nécessité métaphysique ; Putnam : la référence dépend du monde, puis la question du réalisme.",
            "Le tournant vient de la sémantique modale, de la critique quinienne de l'analyticité et de la sémantique formelle des langues naturelles.",
            "Le tournant linguistique se retourne : l'analyse précise du langage ramène des questions sur le monde.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "davidson-verite",
      titre: "Davidson : le sens par la vérité",
      blocs: [
        {
          b: "p",
          t: "Tu comprends des phrases que tu n'as jamais entendues, et tu pourrais en comprendre une infinité. Comment un être fini y parvient-il ? Davidson (« Theories of Meaning and Learnable Languages », 1965) en tire une exigence : une langue **apprenable** doit se laisser décrire par un nombre **fini** d'éléments (des mots) et de règles qui disent comment le sens des phrases dépend de celui de leurs parties. Une théorie du sens doit donc être **compositionnelle**. Reste à savoir quelle forme lui donner.",
        },
        {
          b: "p",
          t: "Le chapitre « Sens, référence, vérité et signification » donne déjà la réponse de Davidson : une théorie de la vérité à la manière de Tarski peut servir de théorie du sens, à certaines conditions ; et la convention T est présentée dans le chapitre « Tarski et la hiérarchie des langages » de la logique « Paradoxes et vérité ». On voit ici comment une telle théorie se construit, et pourquoi Davidson la préfère aux théories qui posent des significations.",
        },
        {
          b: "def",
          titre: "théorie de la vérité pour une langue",
          t: [
            "Une **théorie de la vérité** pour une langue L est un ensemble **fini** d'axiomes qui disent ce que désigne chaque nom de L, à quoi s'applique chaque prédicat, et comment la vérité d'une phrase complexe dépend de celle de ses parties.",
            "Elle doit permettre de **dériver**, pour chaque phrase s de L, un théorème de la forme « s est vraie si et seulement si p », où p dit dans la langue de la théorie ce que dit s. Un tel théorème est une **phrase T**. Pour Davidson, connaître une théorie qui produit toutes les phrases T de L, et savoir qu'elle est interprétative, suffit pour comprendre L.",
          ],
        },
        {
          b: "ex",
          titre: "une toute petite langue",
          t: [
            "La langue L a deux noms, « Paris » et « Rome », un prédicat, « est belle », et deux connecteurs, « et » et « il est faux que ». La théorie a cinq axiomes. (A1) « Paris » désigne Paris. (A2) « Rome » désigne Rome. (A3) Une phrase faite d'un nom N suivi de « est belle » est vraie si et seulement si ce que N désigne est beau. (A4) Une phrase « S₁ et S₂ » est vraie si et seulement si S₁ est vraie et S₂ est vraie. (A5) Une phrase « il est faux que S » est vraie si et seulement si S n'est pas vraie.",
            "Dérivons la phrase T de « Paris est belle et il est faux que Rome est belle ». Par (A4), elle est vraie si et seulement si « Paris est belle » est vraie et « il est faux que Rome est belle » est vraie. Par (A3) et (A1), la première est vraie si et seulement si Paris est belle. Par (A5), la seconde est vraie si et seulement si « Rome est belle » n'est pas vraie, et, par (A3) et (A2), si et seulement si Rome n'est pas belle. En remplaçant : la phrase est vraie **si et seulement si Paris est belle et Rome n'est pas belle**.",
            "Cinq axiomes donnent une infinité de théorèmes, puisque « et » et « il est faux que » s'itèrent sans fin : c'est la compositionnalité.",
          ],
        },
        {
          b: "formule",
          f: "Vrai(s) ↔ Belle(paris) ∧ ¬Belle(rome)",
          legende: "Le théorème obtenu, écrit au premier ordre : la constante $s$ nomme la phrase de L, le prédicat Vrai est le prédicat de vérité de la théorie, et Belle le prédicat de la langue où la théorie est écrite. À gauche on **mentionne** une phrase ; à droite on **emploie** une phrase qui dit la même chose.",
        },
        { b: "h", t: "Pourquoi la vérité plutôt que la signification ?" },
        {
          b: "p",
          t: "Davidson remplace « s signifie que p » par « s est vraie si et seulement si p ». Le premier tour crée un contexte où l'on ne sait pas substituer des termes équivalents : on n'en connaît pas la logique. Le second n'emploie que le biconditionnel, dont la logique est connue. Poser des **significations** comme des entités, une par mot, n'explique d'ailleurs rien : savoir que « Théétète » renvoie à Théétète et que « vole » renvoie à la propriété de voler ne dit pas comment se compose le sens de « Théétète vole » (l'exemple est de « Truth and Meaning », 1967). Ce qui fait le travail, ce sont les clauses récursives, et une théorie de la vérité les fournit.",
        },
        {
          b: "p",
          t: "Le prix est un **holisme**. Un mot n'a de sens que par les phrases où il entre, et une phrase que par sa place dans la langue entière. Davidson le dit à la manière de Frege : c'est seulement dans le contexte de la langue qu'une phrase, et donc un mot, a un sens (pour le principe du contexte de Frege, voir le chapitre « Les fondateurs : Frege, Moore et Russell » de ce domaine).",
        },
        {
          b: "piege",
          titre: "une phrase T ne donne pas, seule, le sens",
          t: "« ‹ La neige est blanche › est vraie si et seulement si l'herbe est verte » est un biconditionnel vrai. L'objection de John Foster (1976), exposée dans « Sens, référence, vérité et signification », oblige Davidson à préciser : ce n'est pas une phrase T isolée qui donne le sens, c'est la **théorie entière** qui la produit, dérivée de façon canonique comme dans l'exemple, et confirmée par l'observation des locuteurs (section 4). Une théorie qui associerait « la neige est blanche » à « l'herbe est verte » se trahirait ailleurs, dans les phrases qui contiennent « neige » ou « herbe ».",
        },
        {
          b: "histoire",
          titre: "Tarski retourné",
          t: "Tarski (1933-1935) définit la vérité pour un langage formel dont il connaît déjà la traduction : sa convention T présuppose le sens. Davidson renverse l'ordre. Il prend la vérité comme une notion primitive, que nous comprenons, et s'en sert pour remonter au sens. Il soutiendra plus tard qu'il est vain de vouloir **définir** la vérité (« The Folly of Trying to Define Truth », 1996) : c'est le concept le plus clair dont nous disposions, et il sert à éclairer les autres.",
        },
        {
          b: "retenir",
          t: [
            "Une langue apprenable a une structure finie ; une théorie du sens doit être compositionnelle.",
            "Théorie de la vérité : un nombre fini d'axiomes (noms, prédicats, connecteurs) d'où l'on dérive une phrase T pour chaque phrase.",
            "La vérité remplace la signification : le biconditionnel a une logique connue, les significations-entités n'expliquent rien.",
            "Holisme : le sens d'un mot dépend de la langue entière. Une phrase T isolée ne suffit pas (Foster) ; c'est la théorie confirmée qui donne le sens.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "davidson-evenements",
      titre: "Forme logique et événements : la méthode de la vérité en métaphysique",
      blocs: [
        {
          b: "p",
          t: "Comment traduire au premier ordre « Jones a beurré la tartine lentement, dans la salle de bains, avec un couteau, à minuit » ? Davidson (« The Logical Form of Action Sentences », 1967) propose de quantifier sur un **événement** : il y a un beurrage, fait par Jones, de la tartine, et ce beurrage est lent, a lieu dans la salle de bains, et ainsi de suite. L'analyse elle-même est présentée dans le chapitre « Le temps dans la langue » de la logique « Logiques temporelles » et dans le chapitre « Traduire en langage du premier ordre » de la logique « Logique des prédicats ». On en tire ici la leçon métaphysique.",
        },
        {
          b: "argument",
          premisses: ["∃z(Beurre(jones, toast, z) ∧ Lent(z) ∧ Dans(z, salle))"],
          conclusion: "∃z(Beurre(jones, toast, z) ∧ Dans(z, salle))",
          legende: "« Il y a un événement qui est un beurrage de la tartine par Jones, qui est lent et qui a lieu dans la salle de bains » : on en tire, par la seule logique, « Jones a beurré la tartine dans la salle de bains ». Les adverbes deviennent des prédicats de l'événement, et supprimer un adverbe revient à éliminer une conjonction.",
        },
        {
          b: "evaluateur-po",
          structure: deuxBeurrages,
          formules: ["∃z(Beurre(jones, toast, z) ∧ Lent(z))", "∃z(Beurre(jones, toast, z) ∧ Dans(z, salle))", "∃z(Beurre(jones, toast, z) ∧ Lent(z) ∧ Dans(z, salle))"],
          legende: "Deux beurrages : e1 est lent, e2 a lieu dans la salle de bains. « Jones a beurré lentement » et « Jones a beurré dans la salle de bains » sont vraies, mais « Jones a beurré lentement dans la salle de bains » est fausse. La forme logique dit exactement ce qui suit de quoi, et ce qui n'en suit pas.",
        },
        { b: "h", t: "Une ontologie d'événements" },
        {
          b: "p",
          t: "Si l'analyse est juste, nos phrases d'action **quantifient** sur des événements. Par le critère de Quine (être, c'est être la valeur d'une variable liée : voir le chapitre « Quine : les deux dogmes, le holisme et le naturalisme »), quiconque les accepte est engagé à l'existence d'événements. Ce sont des **particuliers** datés et situés, comme les objets, et comme eux ils se laissent décrire de plusieurs façons. Davidson s'en servira en philosophie de l'esprit : un même événement peut avoir une description mentale et une description physique (section suivante).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Davidson (1969) : mêmes causes, mêmes effets",
              t: "Deux événements sont identiques s'ils ont exactement les mêmes causes et les mêmes effets (« The Individuation of Events »). Quine objecte que le critère est circulaire : causes et effets sont eux-mêmes des événements, qu'il faut déjà savoir identifier. Davidson finit par accepter le critère de Quine (1985) : deux événements sont identiques s'ils occupent la même région de l'espace-temps.",
            },
            {
              titre: "Kim (1976) : des exemplifications de propriétés",
              t: "Pour Jaegwon Kim, un événement est l'exemplification d'une propriété par un objet à un instant, qu'on note [x, P, t] ; deux événements sont identiques si l'objet, la propriété et l'instant le sont. « Brutus poignarde César » et « Brutus tue César » décrivent alors deux événements, puisque poignarder n'est pas tuer : la conception est **fine**.",
            },
            {
              titre: "Davidson et Anscombe : une conception grossière",
              t: "Pour Davidson, Brutus a fait une seule chose, décrite de deux façons : le coup de poignard *était* le meurtre. On compte les événements comme on compte les objets, non comme on compte les descriptions. Le débat engage la causalité mentale : si l'événement mental est l'événement neuronal décrit autrement, il cause tout ce que cause l'événement neuronal.",
            },
          ],
        },
        {
          b: "rem",
          titre: "les héritiers : rôles thématiques et perception",
          t: "Terence Parsons (*Events in the Semantics of English*, 1990) généralise l'analyse avec des **rôles thématiques** : « Brutus poignarde César » dit qu'il y a un événement de poignarder dont Brutus est l'agent et César le patient. Le nombre d'arguments du verbe n'a plus à être fixé d'avance, ce qui règle le problème de l'**adicité variable** relevé par les ontologues (« tuer », « tuer avec un couteau » : voir le chapitre « La métaphysique analytique : renaissance, méthodes et critiques »). James Higginbotham (1983) en tire une analyse des comptes rendus de perception : « Hans voit Marie tuer Sam » dit qu'il y a un événement de meurtre, dont Marie est l'agent, et que Hans le voit.",
        },
        { b: "h", t: "La méthode de la vérité en métaphysique" },
        {
          b: "p",
          t: "Davidson généralise le geste dans « The Method of Truth in Metaphysics » (1977). En cherchant la forme logique qu'exige une théorie de la vérité pour notre langue, on découvre ce que nous tenons pour existant. Et comme l'interprétation exige que les locuteurs aient, pour l'essentiel, des croyances vraies (section suivante), les traits les plus généraux de notre langue sont ceux du monde. La métaphysique devient l'étude de l'engagement ontologique de la meilleure théorie de la vérité : des événements, oui ; des **faits**, non. Davidson refuse les faits, qui, pris pour ce qui rend vraies les phrases, se fondraient en un seul « Grand Fait » par l'argument de la fronde (voir le chapitre « Vérifacteurs et logique » de la logique « Vérifacteurs : ce qui rend vrai »).",
        },
        {
          b: "piege",
          titre: "forme logique n'est pas forme grammaticale",
          t: "Davidson ne dit pas que la grammaire du français révèle l'ontologie. Il dit que la meilleure théorie de la vérité pour le français en révèle une, et cette théorie peut s'écarter de la grammaire : l'adverbe « lentement » y devient un prédicat d'événement. C'est le geste de Russell pour les descriptions, qui fait disparaître le sujet apparent « le roi de France » (voir le chapitre « Les fondateurs : Frege, Moore et Russell »).",
        },
        {
          b: "retenir",
          t: [
            "Les phrases d'action quantifient sur des événements : supprimer un adverbe, c'est éliminer une conjonction sous $∃z$ ; deux adverbes vrais séparément ne se recombinent pas.",
            "Les événements sont des particuliers à plusieurs descriptions. Individuation : mêmes causes et effets (Davidson 1969), même région d'espace-temps (Quine, puis Davidson 1985), exemplification de propriété (Kim, conception fine).",
            "Méthode de la vérité en métaphysique : l'engagement ontologique se lit dans la forme logique de la meilleure théorie de la vérité ; des événements, pas de faits.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "davidson-interpretation",
      titre: "Interpréter autrui : charité, schèmes conceptuels, triangulation",
      blocs: [
        {
          b: "p",
          t: "Quine imaginait un linguiste qui doit traduire une langue inconnue sans dictionnaire ni interprète : c'est la **traduction radicale** (voir le chapitre « Quine : les deux dogmes, le holisme et le naturalisme » de ce domaine, et « Langage, pensée, cognition et traduction » du domaine « Philosophie du langage »). Davidson (« Radical Interpretation », 1973) en fait l'**interprétation radicale** : construire, à partir de ce qu'on observe, une théorie de la vérité pour la langue d'un locuteur, qui soit en même temps une théorie de ses croyances.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce que l'on observe : Kurt appartient à la communauté germanophone ; il tient pour vraie « Es regnet » le samedi à midi, et il pleut près de Kurt le samedi à midi.",
            "Ce que l'on généralise : en règle générale, les membres de la communauté tiennent pour vraie « Es regnet » quand il pleut près d'eux, et pour fausse sinon.",
            "Ce que l'on conjecture : « Es regnet » est vraie, dite par x au temps t, si et seulement s'il pleut près de x au temps t. C'est une clause de la théorie, à tester sur d'autres phrases.",
          ],
        },
        {
          b: "def",
          titre: "tenir pour vrai",
          t: "L'interprète ne voit ni les croyances ni les significations : il voit qu'un locuteur **tient pour vraie** une phrase dans telle circonstance. Cette attitude est le produit de deux inconnues : ce que la phrase veut dire, et ce que le locuteur croit. Kurt tient « Es regnet » pour vraie : est-ce parce que la phrase dit qu'il pleut et qu'il le croit, ou parce qu'elle dit autre chose et qu'il croit cette autre chose ? Pour résoudre une équation à deux inconnues, il faut fixer l'une d'elles : c'est le rôle du principe de charité.",
        },
        {
          b: "p",
          t: "Le **principe de charité**, défini et discuté dans le chapitre « Intentionnalité, croyance et contenu mental » du domaine « Philosophie de l'esprit », prescrit de prêter au locuteur des croyances en majorité vraies et cohérentes. Davidson y distingue plus tard un principe de **cohérence** (le locuteur raisonne à peu près comme nous) et un principe de **correspondance** (il réagit aux mêmes traits du monde que nous). La charité n'est pas une politesse : elle est la condition pour qu'il y ait quelque chose à interpréter. Un désaccord ou une erreur ne s'identifient que sur fond d'accord massif.",
        },
        { b: "h", t: "Contre l'idée même de schème conceptuel" },
        {
          b: "liste",
          num: true,
          items: [
            "Un schème conceptuel serait une manière d'organiser l'expérience ; deux schèmes différents seraient deux langues intraduisibles l'une dans l'autre.",
            "Or nous ne reconnaissons une activité comme langage que si nous pouvons l'interpréter, donc la traduire pour l'essentiel.",
            "Une langue totalement intraduisible ne serait donc pas reconnaissable comme langue ; un échec partiel de traduction, lui, se décrit sur fond d'accord massif.",
            "Donc l'idée d'un schème radicalement autre est incohérente, et avec elle la distinction du schème et du contenu (« On the Very Idea of a Conceptual Scheme », 1974).",
          ],
        },
        {
          b: "p",
          t: "Davidson appelle cette distinction le **troisième dogme de l'empirisme**, après les deux dogmes dénoncés par Quine (l'analyticité et le réductionnisme) : l'idée qu'il y aurait d'un côté un contenu brut de l'expérience, de l'autre des schèmes qui l'organisent. Il en tire une conséquence qui le sépare du relativisme : il n'y a pas de point de vue d'où comparer notre schème à un autre, mais il n'y a pas non plus de schème qui nous enfermerait.",
        },
        {
          b: "piege",
          titre: "ce que l'argument ne montre pas",
          t: "Il ne montre pas que tous les humains pensent la même chose, ni qu'il n'y a pas de désaccords profonds : l'accord massif est ce qui donne un sens au désaccord. On lui a objecté qu'on peut reconnaître une langue sans pouvoir la traduire : une écriture ancienne non déchiffrée, un message chiffré. La reconnaissance repose alors sur des indices de structure et de contexte, non sur une traduction. L'argument est voisin de l'objection d'autoréfutation de Putnam à l'incommensurabilité (voir « Langage, pensée, cognition et traduction »).",
        },
        { b: "h", t: "L'interprète omniscient, la triangulation et la fin des langues" },
        {
          b: "cartes",
          items: [
            {
              titre: "L'interprète omniscient (1977, 1983)",
              t: "Imagine un interprète qui sait tout du monde. Pour t'interpréter, il doit, par charité, te prêter des croyances en majorité vraies selon ses propres critères, qui sont vrais. Donc la plupart de tes croyances sont vraies. Davidson en tire un argument contre le scepticisme global (« A Coherence Theory of Truth and Knowledge », 1983). L'argument est contesté : il suppose que l'interprétation charitable fixe ce que sont nos croyances, et non seulement ce qu'un interprète doit nous prêter.",
            },
            {
              titre: "La triangulation (1982-1991)",
              t: "Pour qu'une créature ait le concept d'erreur, donc d'objectivité, il faut deux créatures qui réagissent l'une à l'autre et à un même monde : trois sommets d'un triangle. Une pensée suppose donc une communication possible ; une créature solitaire n'aurait pas de croyances au sens plein (« Rational Animals », 1982 ; « Three Varieties of Knowledge », 1991). Les trois connaissances, de soi, d'autrui et du monde, vont ensemble.",
            },
            {
              titre: "« Il n'y a pas de langue » (1986)",
              t: "Dans « A Nice Derangement of Epitaphs », Davidson part des lapsus de Mrs Malaprop, personnage de Sheridan, qui dit « un beau dérangement d'épitaphes » pour « un bel arrangement d'épithètes », et qu'on comprend pourtant. On comprend autrui grâce à une **théorie de passage**, construite pour l'occasion, plus qu'avec une langue partagée et fixée d'avance. Il en conclut qu'il n'y a pas de langue au sens où beaucoup de philosophes et de linguistes l'entendent : un ensemble de conventions apprises, puis appliquées.",
            },
          ],
        },
        { b: "h", t: "La place du monisme anomal" },
        {
          b: "p",
          t: "Le monisme anomal (« Mental Events », 1970) est exposé, avec son argument et ses objections, dans le chapitre « Identité, fonctionnalisme et causalité mentale » du domaine « Philosophie de l'esprit ». Sa place dans le système de Davidson se comprend ici. Les événements sont des particuliers à plusieurs descriptions (section précédente) : un même événement peut être décrit comme une croyance et comme un processus neuronal. Et l'attribution de croyances est gouvernée par la rationalité et la charité de l'interprète, contrainte qui n'a pas d'équivalent en physique : il ne peut donc y avoir de lois strictes qui relient les deux vocabulaires. **Monisme** des événements, **anomalisme** des descriptions mentales : les deux thèses sortent de la théorie de l'interprétation.",
        },
        {
          b: "rem",
          titre: "l'externalisme de Davidson et l'homme des marais",
          t: "Davidson est externaliste à sa manière : le contenu d'une pensée dépend de ses causes typiques dans un monde partagé. D'où l'expérience de l'**homme des marais** (« Knowing One's Own Mind », 1987) : la foudre frappe un arbre mort près de Davidson et produit, par hasard, une réplique exacte de lui. Selon Davidson, cette réplique, sans histoire causale, ne penserait d'abord à rien et ne reconnaîtrait pas ses amis, puisqu'elle ne les a jamais connus. Le cas est discuté dans « Intentionnalité, croyance et contenu mental ». L'externalisme de Putnam, plus célèbre, vient plus bas (section 7).",
        },
        {
          b: "retenir",
          t: [
            "Interprétation radicale : partir de l'attitude de tenir pour vrai, produit du sens et de la croyance ; la charité fixe une inconnue (cohérence et correspondance).",
            "Contre les schèmes conceptuels : une langue intraduisible ne serait pas reconnaissable comme langue ; le schème et le contenu sont le troisième dogme de l'empirisme.",
            "Interprète omniscient : la plupart de nos croyances sont vraies (argument contesté) ; triangulation : pas d'objectivité sans deux créatures et un monde ; théorie de passage : pas de langue fixée d'avance.",
            "Le monisme anomal sort de l'ontologie des événements et de la rationalité de l'interprétation.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "kripke-nommer",
      titre: "Kripke : nommer, la nécessité et les espèces naturelles",
      blocs: [
        {
          b: "histoire",
          titre: "Princeton, janvier 1970",
          t: "Kripke donne trois conférences, presque sans notes, qu'on enregistre puis transcrit. Elles paraissent en 1972 dans un recueil dirigé par Davidson et Gilbert Harman (*Semantics of Natural Language*), puis en livre en 1980 sous le titre *Naming and Necessity* (*La logique des noms propres*, traduction de Pierre Jacob et François Recanati, 1982). Leur effet est d'avoir rendu respectables des questions que Quine tenait pour confuses : qu'est-ce qui est essentiel à une chose ? qu'aurait-elle pu être ?",
        },
        {
          b: "p",
          t: "Le contenu technique est déjà sur le site. Les trois objections de Kripke contre la théorie descriptive des noms (modale, épistémique, sémantique), le **désignateur rigide** et l'image de la **chaîne causale** sont dans « Sens, référence, vérité et signification » ; la nécessité de l'identité, les trois distinctions (a priori, nécessaire, analytique), le nécessaire a posteriori, le contingent a priori et l'essentialisme de l'origine sont dans « Identité, nécessité et référence : de Frege à Kripke » ; la forme logique des désignateurs rigides, la portée des descriptions et l'objection de Quine sont dans le chapitre « La logique modale du premier ordre » de la logique « Logique modale ». On retient ici ce qui situe Kripke dans l'histoire de la tradition, puis l'on développe les termes d'espèces naturelles.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "La fin d'une orthodoxie",
              t: "De Frege et Russell à Searle, on tenait qu'un nom est lié à son porteur par ce que le locuteur sait de lui. Kripke montre qu'on peut nommer sans savoir grand-chose, et que ce qu'on croit savoir peut être faux. Il se dit sur ce point plus proche de Mill, pour qui le nom **dénote** sans **connoter**, que de Frege ; il ajoute ce qui manquait à Mill : le baptême et la chaîne de transmission.",
            },
            {
              titre: "Trois distinctions séparées",
              t: "L'a priori relève de la connaissance, le nécessaire de la réalité, l'analytique de la signification. Le positivisme logique les avait fondus : toute nécessité aurait été verbale. Kripke rend à la nécessité un statut **métaphysique**, qu'on découvre parfois par l'expérience.",
            },
            {
              titre: "L'essence redevient une question",
              t: "Pour Quine, parler des propriétés essentielles d'une chose prise indépendamment de toute description n'avait pas de sens. Kripke soutient que nous avons sur ce point des intuitions claires, et qu'elles comptent comme des données : la reine d'Angleterre n'aurait pas pu naître d'autres parents. L'essentialisme de l'origine et celui des espèces deviennent des thèses qu'on discute, non des confusions.",
            },
            {
              titre: "Une méthode",
              t: "Kripke assume l'appel aux **intuitions** comme preuves, jusqu'à preuve du contraire. Ce choix de méthode, que la philosophie expérimentale a mis à l'épreuve, est étudié au chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée » de ce domaine.",
            },
          ],
        },
        {
          b: "p",
          t: "Kevin Mulligan (« Métaphysique et ontologie », dans le *Précis de philosophie analytique* dirigé par Pascal Engel, 2000) résume l'effet historique : Quine avait combattu sans relâche la métaphysique modale, Kripke l'a placée au centre de la philosophie analytique, et ces discussions sont devenues inséparables de la sémantique de la logique modale quantifiée. La rigidité est d'ailleurs une notion modale : un désignateur rigide désigne le même objet dans tous les mondes possibles où cet objet existe (voir « La sémantique de Kripke » dans la logique « Logique modale » ; sur ce que sont les mondes, pour Kripke des situations qu'on pose à propos des objets eux-mêmes, voir la section « Les contreparties de Lewis, et ce que sont les mondes » de « La logique modale du premier ordre »).",
        },
        {
          b: "def",
          titre: "rigide de jure, rigide de facto",
          t: "Kripke distingue deux manières d'être rigide. Un nom propre est rigide **de jure** : sa rigidité tient à sa fonction de nom, on stipule qu'il désigne cet objet-là. Certaines descriptions sont rigides **de facto** : « le plus petit nombre premier » désigne 2 dans tous les mondes, non par stipulation, mais parce que le même nombre satisfait la description partout. « Le premier homme à avoir marché sur la Lune » n'est rigide ni de l'une ni de l'autre manière : un autre astronaute aurait pu poser le pied le premier.",
        },
        { b: "h", t: "Les termes d'espèces naturelles" },
        {
          b: "p",
          t: "La troisième conférence étend la thèse aux noms d'espèces et de substances : « or », « tigre », « eau », « chaleur », « lumière ». On fixe leur référence par des **échantillons** et par des propriétés apparentes (l'or est un métal jaune et brillant), mais ces propriétés ne sont pas le sens du mot. La science découvre ensuite la nature de l'espèce : l'or est l'élément de numéro atomique 79. Cette découverte est une vérité **nécessaire a posteriori** : un métal jaune qui ne serait pas l'élément 79 ne serait pas de l'or, comme la pyrite, l'« or des fous ».",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'or aurait pu ne pas paraître jaune",
              t: "Kripke imagine que le jaune de l'or soit une illusion due à l'atmosphère : on découvrirait que l'or est bleu. On ne dirait pas qu'il n'y a pas d'or, mais que l'or n'est pas jaune. « L'or est jaune » n'était donc pas analytique : la propriété apparente fixait la référence, sans être le sens.",
            },
            {
              titre: "Les chats-robots (Putnam, 1962)",
              t: "Putnam avait déjà soutenu (« It Ain't Necessarily So », 1962) que « les chats sont des animaux » n'est pas analytique : si l'on découvrait que les chats sont des robots télécommandés depuis Mars, on dirait que les chats sont des robots, non qu'il n'y a pas de chats. Les deux philosophes convergent : un nom d'espèce désigne ce qui a la même nature que nos échantillons, quelle que soit cette nature.",
            },
            {
              titre: "Les identités théoriques",
              t: "« L'eau est H₂O », « la chaleur est le mouvement moléculaire », « l'éclair est une décharge électrique » : vraies par découverte, nécessaires si vraies. L'apparence de contingence s'explique comme pour les noms : voir « Identités nécessaires a posteriori et illusion de contingence » dans « Identité, nécessité et référence : de Frege à Kripke ».",
            },
          ],
        },
        {
          b: "def",
          titre: "essentialisme scientifique",
          t: "On appelle **essentialisme scientifique** la thèse, issue de Kripke et de Putnam, que les espèces naturelles ont une **essence** cachée (une microstructure, une composition) que la science découvre, et que les termes qui les désignent sont rigides. Brian Ellis (*Scientific Essentialism*, 2001) l'étend aux lois : les lois de la nature découleraient des essences des espèces, et seraient donc nécessaires.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'usage ordinaire ne suit pas la chimie",
              t: "Noam Chomsky (« Language and Nature », 1995) fait remarquer que le thé peut contenir autant de H₂O que l'eau du robinet, ou davantage que l'eau d'une rivière polluée, et qu'on l'appelle pourtant « thé ». Le mot ordinaire « eau » suivrait nos intérêts et nos usages, non la seule composition.",
            },
            {
              titre: "Les espèces vivantes n'ont pas d'essence",
              t: "Depuis Darwin, une espèce est une population qui évolue : aucune propriété intrinsèque n'est partagée par tous ses membres et par eux seuls. Michael Ghiselin (1974) et David Hull (« A Matter of Individuality », 1978) soutiennent même qu'une espèce est un **individu** étendu dans le temps, une lignée, et non une sorte. L'essentialisme de Kripke convient mieux à la chimie qu'à la biologie.",
            },
            {
              titre: "Le jade et l'eau lourde",
              t: "Le « jade » désigne deux minéraux distincts, la jadéite et la néphrite, comme Putnam l'a lui-même noté ; l'eau lourde, faite de deutérium, est-elle de l'eau ? Joseph LaPorte (*Natural Kinds and Conceptual Change*, 2004) soutient que ces cas se tranchent par décision, non par découverte : l'extension d'un terme d'espèce est souvent indéterminée avant que les savants ne la précisent.",
            },
          ],
        },
        {
          b: "rem",
          titre: "deux dimensions",
          t: "Pour rendre compte du fait que « l'eau est H₂O » paraît contingente, Chalmers et Jackson ont proposé une sémantique à deux dimensions : une phrase a des conditions de vérité qui dépendent de ce que le monde réel s'avère être, et d'autres qui portent sur les mondes possibles une fois la référence fixée. Elle est présentée dans « Identité, nécessité et référence : de Frege à Kripke » ; on y renvoie.",
        },
        { b: "h", t: "Noms vides et licornes" },
        {
          b: "p",
          t: "Kripke tire de sa théorie une conséquence étonnante (*La logique des noms propres*, addenda ; *Reference and Existence*, conférences de 1973). Puisque « licorne » ne désigne aucune espèce réelle, aucune situation possible n'est correctement décrite comme une situation où il y aurait eu des licornes. Des animaux pourraient ressembler aux licornes de la légende, mais rien ne permettrait de dire lesquels seraient des licornes, faute d'espèce à laquelle rattacher le mot. De même, aucune personne possible n'aurait été Sherlock Holmes. La thèse est controversée : ses critiques lui reprochent de faire dépendre ce qui est possible de ce que nos mots désignent.",
        },
        {
          b: "piege",
          titre: "rigide ne veut pas dire « qui existe nécessairement »",
          t: "« Socrate » est rigide : il désigne Socrate dans tous les mondes où Socrate existe. Cela n'implique pas que Socrate existe dans tous les mondes. La rigidité porte sur la désignation, non sur l'existence ; la variante dite forte, qui demande la même désignation dans tous les mondes, est discutée dans « La logique modale du premier ordre ».",
        },
        {
          b: "retenir",
          t: [
            "*La logique des noms propres* (1970-1980) met fin au descriptivisme dominant, sépare a priori, nécessaire et analytique, et rend l'essentialisme discutable.",
            "Rigide de jure (les noms) et rigide de facto (« le plus petit nombre premier »).",
            "Termes d'espèces : référence fixée par des échantillons et des propriétés apparentes ; essence découverte ; identités théoriques nécessaires a posteriori.",
            "Critiques de l'essentialisme scientifique : l'usage ordinaire (Chomsky), les espèces vivantes comme individus (Ghiselin, Hull), les cas indéterminés (jade, eau lourde, LaPorte).",
            "Licornes : selon Kripke, aucune situation possible ne contient de licornes, faute d'espèce désignée ; thèse discutée.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "kripke-regle",
      titre: "Kripke et le paradoxe de la règle",
      blocs: [
        {
          b: "p",
          t: "Wittgenstein pose le problème de ce que c'est que suivre une règle dans les §§ 185-242 des *Recherches philosophiques*. Le texte lui-même est étudié au chapitre « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice » de ce domaine (section « Suivre une règle, langage privé : l'argument de Wittgenstein »), et la quaddition est résumée dans « Définir, nommer, employer les mots » (domaine « Philosophie du langage »). On développe ici la reconstruction de Kripke (*Wittgenstein on Rules and Private Language*, 1982), qu'on surnomme souvent « Kripkenstein » : Kripke la présente comme l'argument de Wittgenstein tel qu'il l'a frappé, non comme une exégèse fidèle.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tu n'as jamais additionné de nombres aussi grands que 57. On te demande 68 + 57 ; tu réponds 125.",
            "Un sceptique demande : qu'est-ce qui, dans ton passé, montre que par « plus » tu voulais dire l'addition, et non la **quaddition**, qui donne x + y si x et y sont tous deux inférieurs à 57, et 5 sinon ? Si tu voulais dire la quaddition, tu aurais dû répondre 5.",
            "Tes calculs passés s'accordent avec les deux fonctions. Ils sont en nombre fini, et une infinité de fonctions s'accordent avec eux.",
            "Le fait cherché doit satisfaire deux conditions : **constituer** le fait que tu veux dire l'addition, et **justifier** ta réponse, c'est-à-dire te dire ce que tu *dois* répondre.",
            "Aucun fait, ni dans ton comportement passé ni dans ton esprit, ne satisfait ces deux conditions. Il n'y a donc pas de fait qui fasse que tu veuilles dire une chose plutôt qu'une autre : c'est le **paradoxe sceptique**.",
          ],
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Une règle explicite ?",
              t: "« Pour additionner, je compte » : mais « compter » peut être compris comme « quompter », avec le même problème. Toute règle qui dit comment appliquer une règle est une règle de plus, qu'il faut appliquer : régression.",
            },
            {
              titre: "Les dispositions ?",
              t: "« Je voulais dire l'addition parce que j'étais disposé à répondre 125. » Trois objections. Nos dispositions sont **finies** : pour des nombres trop grands, je ne suis disposé à rien. Elles incluent nos **erreurs** : je suis disposé à me tromper parfois. Surtout, une disposition dit ce que je *ferais*, non ce que je *devrais* faire : la signification est **normative**.",
            },
            {
              titre: "Une image, une sensation ?",
              t: "Aucune image mentale, aucun sentiment qui accompagnerait le mot « plus » ne détermine une infinité d'applications : toute image s'accorde avec plusieurs interprétations. C'est déjà le point de Wittgenstein sur les images et les tableaux.",
            },
            {
              titre: "La simplicité ?",
              t: "L'addition est plus simple que la quaddition. Mais la simplicité aide à choisir entre deux hypothèses dont on sait ce qu'elles disent ; le sceptique demande justement ce qui fait qu'elles disent quelque chose.",
            },
            {
              titre: "Un état primitif ?",
              t: "On peut dire que « vouloir dire l'addition » est un état mental premier, irréductible. Kripke juge la réponse désespérée : un état fini qui contiendrait d'avance une infinité d'applications serait mystérieux.",
            },
          ],
        },
        {
          b: "def",
          titre: "solution sceptique",
          t: [
            "Kripke propose une **solution sceptique**, sur le modèle de celle de Hume pour la causalité : on accorde au sceptique qu'il n'y a pas de fait, et l'on montre que nos pratiques n'en ont pas besoin.",
            "On renonce à donner les **conditions de vérité** de « Jones veut dire l'addition par ‹ plus › » ; on décrit ses **conditions d'assertabilité** et son rôle dans notre vie : la communauté dit de Jones qu'il veut dire l'addition quand ses réponses s'accordent assez avec les siennes, et elle le corrige sinon.",
          ],
        },
        {
          b: "p",
          t: "Conséquence : un individu considéré seul, hors de toute communauté, ne peut être dit suivre une règle ; il n'a que ses inclinations. Pour Kripke, l'argument contre le **langage privé**, qu'on situe d'ordinaire aux §§ 243 et suivants des *Recherches*, est déjà contenu dans la discussion de la règle, qui culmine au § 202 : obéir à une règle est une pratique, et croire obéir n'est pas obéir.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Une exégèse contestée",
              t: "Gordon Baker et Peter Hacker, et John McDowell (1984), soutiennent que Wittgenstein n'a jamais cru au paradoxe : il montre qu'il existe une manière de suivre une règle qui n'est pas une interprétation (voir « Définir, nommer, employer les mots », et la section du second Wittgenstein citée plus haut).",
            },
            {
              titre: "Boghossian (1989) : une solution instable",
              t: "La solution sceptique nie qu'il y ait des faits de signification. Mais si la signification n'est pas affaire de fait, les conditions de vérité de nos phrases ne le sont pas non plus, ni donc la vérité : le non-factualisme devient global. Or il avait besoin d'une notion robuste de fait pour se formuler (« The Rule-Following Considerations », *Mind*, 1989).",
            },
            {
              titre: "Lewis (1983) : une solution directe",
              t: "Toutes les fonctions ne se valent pas : l'addition est plus **naturelle** que la quaddition, au sens objectif où certaines propriétés découpent mieux le réel. Le sens d'un mot serait l'interprétation la plus naturelle compatible avec l'usage. La réponse suppose une métaphysique des propriétés naturelles (voir la section « Deux systèmes : Lewis et Armstrong » du chapitre « La métaphysique analytique : renaissance, méthodes et critiques ») ; c'est la même que Lewis oppose à Putnam (section 8).",
            },
            {
              titre: "Goodman, déjà",
              t: "Le paradoxe ressemble à l'énigme de l'induction de Goodman : un passé fini s'accorde avec « vert » comme avec « vleu » (voir « Induction, abduction, confirmation et probabilité » du domaine « Philosophie des sciences »). Mais Goodman demande ce que nous devons prédire ; Kripke, ce que nous voulons dire.",
            },
          ],
        },
        {
          b: "piege",
          titre: "sceptique ne veut pas dire arbitraire",
          t: "La solution sceptique ne dit pas que chacun signifie ce qu'il veut, ni que la communauté décide au hasard. Elle dit que l'attribution de signification est une pratique publique de correction, et que cette pratique n'a pas besoin d'un fait caché pour fonctionner. Ne la confonds pas non plus avec le relativisme : la communauté peut se tromper sur un calcul, mais il n'y a pas de fait, hors de toute pratique, qui dirait ce que « plus » veut dire.",
        },
        {
          b: "retenir",
          t: [
            "Paradoxe : aucun fait (comportement, règle, disposition, image, simplicité, état primitif) ne constitue et ne justifie le fait de vouloir dire l'addition plutôt que la quaddition.",
            "Les dispositions échouent par leur finitude, leurs erreurs, et surtout parce que la signification est normative.",
            "Solution sceptique : conditions d'assertabilité et accord d'une communauté ; d'où l'impossibilité d'un langage privé.",
            "Critiques : exégèse (Baker et Hacker, McDowell), instabilité du non-factualisme (Boghossian), solution directe par la naturalité (Lewis).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "putnam-externalisme",
      titre: "Putnam : les significations ne sont pas dans la tête",
      blocs: [
        {
          b: "p",
          t: "L'expérience de la Terre jumelle (« The Meaning of ‹ Meaning › », 1975) est racontée dans « Sens, référence, vérité et signification » et reprise, pour l'identité de l'eau et de H₂O, dans « Identité, nécessité et référence : de Frege à Kripke ». Oscar et son double jumeau sont dans le même état mental, et pourtant le mot « eau » désigne H₂O dans la bouche d'Oscar et XYZ dans celle du jumeau. On en dégage ici la structure, puis ce que Putnam met à la place de la théorie qu'il réfute.",
        },
        {
          b: "def",
          titre: "les deux hypothèses visées",
          t: [
            "(I) Connaître le sens d'un terme, c'est être dans un certain **état psychologique**, au sens étroit : un état qui ne dépend que de ce qui se passe dans l'individu.",
            "(II) Le sens d'un terme (son **intension**) détermine son **extension** : deux termes de même sens s'appliquent aux mêmes choses.",
            "Putnam montre qu'on ne peut garder les deux. Il garde (II), et abandonne (I).",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∧ q → r", "¬r"],
          conclusion: "¬(p ∧ q)",
          legende: "$p$ : « l'état psychologique étroit détermine le sens » (I) ; $q$ : « le sens détermine l'extension » (II) ; $r$ : « deux locuteurs dans le même état psychologique emploient des mots de même extension ». La Terre jumelle établit $¬r$ ; par *modus tollens*, (I) et (II) ne sont pas vraies ensemble.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'élément indexical",
              t: "« Eau » veut dire : ce qui a la même nature (qui est dans la relation « même liquide que ») que **ceci**, l'échantillon qu'on montre. Le terme a une composante indexicale, comme « je » ou « ici » : sa référence dépend de l'environnement où il est employé (pour les indexicaux, voir « Sens, référence, vérité et signification »).",
            },
            {
              titre: "La division du travail linguistique",
              t: "Je ne sais pas distinguer l'orme du hêtre, ni l'aluminium du molybdène ; mes mots les désignent pourtant, par la médiation des experts. Putnam imagine une Terre jumelle où les casseroles sont en molybdène et où l'on appelle ce métal « aluminium » : un profane de chaque planète, dans le même état mental, désigne un métal différent.",
            },
            {
              titre: "Le vecteur de sens et le stéréotype",
              t: "Putnam propose de décrire la signification d'un mot par un **vecteur** : marqueurs syntaxiques (nom de masse, concret), marqueurs sémantiques (espèce naturelle, liquide), **stéréotype** (incolore, transparent, sans goût, désaltère) et extension (H₂O, quelle que soit sa forme). Le stéréotype est ce qu'un locuteur doit savoir pour être tenu pour compétent ; il peut être faux de certains exemplaires : un tigre albinos n'est pas rayé, et c'est un tigre.",
            },
          ],
        },
        { b: "h", t: "L'externalisme et ses suites" },
        {
          b: "p",
          t: "On appelle **externalisme** la thèse que le contenu d'un mot ou d'une pensée dépend en partie de ce qui est hors de l'individu : son milieu physique, sa communauté, son histoire. Kevin Mulligan propose d'y voir une thèse de **dépendance**, au sens de l'ontologie : le contenu dépend de son objet, comme un nom propre dépend de son porteur ; l'internalisme nie cette dépendance. Le débat a vite quitté la philosophie du langage pour celle de l'esprit.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Burge : l'externalisme social",
              t: "Tyler Burge (« Individualism and the Mental », 1979) montre, avec le patient qui croit avoir de l'arthrite à la cuisse, que le contenu d'une croyance dépend aussi des usages de la communauté. Le cas est présenté dans « Sens, référence, vérité et signification ».",
            },
            {
              titre: "Le contenu étroit",
              t: "Jerry Fodor (*Psychosemantics*, 1987) maintient qu'il faut, pour expliquer le comportement, un contenu commun à Oscar et à son jumeau : un contenu **étroit**, qui ne fixe une référence qu'une fois le milieu donné. Oscar et son jumeau boivent, cherchent, désirent de la même manière ; c'est ce que la psychologie doit expliquer.",
            },
            {
              titre: "La connaissance de soi (McKinsey, 1991)",
              t: "Si je sais a priori que je pense que l'eau mouille, et si l'externalisme m'apprend a priori que cette pensée exige l'existence de l'eau, je saurais a priori que l'eau existe : conclusion absurde. L'externaliste doit montrer où l'argument échoue ; voir « Intentionnalité, croyance et contenu mental » du domaine « Philosophie de l'esprit ».",
            },
            {
              titre: "Davidson",
              t: "L'externalisme de Davidson est causal et historique plutôt que social : le contenu dépend des causes typiques de nos pensées dans un monde partagé (section 4, l'homme des marais).",
            },
          ],
        },
        {
          b: "piege",
          titre: "une expérience de pensée n'est pas une démonstration",
          t: "La conclusion de Putnam repose sur une intuition : que le XYZ n'est pas de l'eau. Qui juge que « eau » veut dire « liquide transparent et potable » conclura que le XYZ est de l'eau, et que le jumeau parle de la même chose qu'Oscar. La force de l'argument dépend donc de l'accord des intuitions, question étudiée au chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée » de ce domaine.",
        },
        {
          b: "retenir",
          t: [
            "Putnam montre que (I) « le sens est dans la tête » et (II) « le sens détermine l'extension » ne vont pas ensemble ; il garde (II).",
            "Les termes d'espèces ont un élément indexical (« même nature que ceci ») ; la référence passe par les experts (division du travail) ; le locuteur compétent connaît un stéréotype, qui peut être faux.",
            "Externalisme : le contenu dépend du milieu (Putnam), de la communauté (Burge), de l'histoire causale (Davidson) ; objections du contenu étroit (Fodor) et de la connaissance de soi (McKinsey).",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "putnam-realisme",
      titre: "Putnam : du réalisme métaphysique au réalisme interne",
      blocs: [
        {
          b: "def",
          titre: "réalisme métaphysique (selon Putnam)",
          t: "Putnam (*Raison, vérité et histoire*, 1981, chapitre 3) appelle **réalisme métaphysique** l'ensemble de trois thèses : (1) le monde est fait d'une totalité fixe d'objets indépendants de l'esprit ; (2) il y a exactement une description vraie et complète de la manière dont le monde est ; (3) la vérité est une correspondance entre les mots et les choses. Il le décrit comme le point de vue de l'œil de Dieu, et c'est contre lui qu'il argumente à partir de 1976.",
        },
        {
          b: "p",
          t: "Le premier argument, le **cerveau dans une cuve**, est exposé dans le chapitre « Scepticisme, doute et relativisme » du domaine « Théorie de la connaissance ». Il emploie l'externalisme : un cerveau qui a toujours vécu dans une cuve ne peut pas penser qu'il est dans une cuve, car son mot « cuve » ne renvoie pas aux cuves réelles, avec lesquelles il n'a jamais eu de contact. L'hypothèse sceptique s'invalide en se formulant. Le second argument est plus technique.",
        },
        { b: "h", t: "L'argument des modèles" },
        {
          b: "p",
          t: "Dans « Realism and Reason » (1977) et « Models and Reality » (1980), Putnam part d'un résultat de logique : une théorie cohérente a toujours des modèles, et en a beaucoup. C'est le théorème de Löwenheim-Skolem, dont Skolem tirait déjà en 1922 la « relativité » de la notion d'ensemble (voir « Le paradoxe de Skolem » dans le chapitre « Löwenheim-Skolem » de la logique « Métathéorie ») ; on obtient aussi d'autres interprétations en permutant les éléments du domaine (Quine en tirait déjà la relativité de l'ontologie : voir la section « Traduction, référence et relativité ontologique » du chapitre « Quine : les deux dogmes, le holisme et le naturalisme »). Prenons une théorie **idéale**, qui satisfait toutes les contraintes d'observation et toutes les vertus théoriques. On peut toujours lui trouver une interprétation où elle est vraie. Si la vérité n'est que la satisfaction dans une interprétation, la théorie idéale ne peut pas être fausse. Or le réaliste métaphysique soutient qu'elle pourrait l'être. Il lui faut donc une relation de référence privilégiée ; mais rien, dans ce que nous faisons ou pensons, ne la choisit parmi les autres.",
        },
        {
          b: "evaluateur-po",
          structure: voulue,
          formules: phrasesPutnam,
          legende: "L'interprétation voulue : $a$ désigne le chat Félix, $b$ le paillasson ; Félix est sur le paillasson, la griotte sur le cerisier. Les quatre phrases sont vraies.",
        },
        {
          b: "evaluateur-po",
          structure: permutee,
          formules: phrasesPutnam,
          legende: "La permutation de Putnam (*Raison, vérité et histoire*, chapitre 2) : on échange chats et cerises, tapis et arbres. « Chat » s'applique maintenant à la griotte, « Tapis » au cerisier, $a$ désigne la griotte. Les quatre phrases restent vraies. Aucune phrase ne départage les deux interprétations : la vérité de tout ce que nous disons laisse la référence indéterminée.",
        },
        {
          b: "p",
          t: "On répondra qu'il suffit d'ajouter une théorie causale de la référence : « chat » désigne ce qui cause nos usages de « chat ». Putnam rétorque que cette théorie n'est que **plus de théorie** (*just more theory*) : ses propres mots, « cause » compris, se laissent réinterpréter de la même façon. Il conclut que l'idée d'une correspondance unique entre mots et choses, fixée hors de toute théorie, n'a pas de contenu.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Lewis : le magnétisme de la référence",
              t: "David Lewis (« Putnam's Paradox », 1984) répond que toutes les interprétations ne se valent pas : certaines classes de choses sont plus **naturelles** que d'autres (les chats plutôt que le mélange permuté). La référence va, toutes choses égales, vers l'interprétation la plus naturelle qui rend la théorie vraie : c'est ce qu'on a appelé le **magnétisme de la référence**. Ce n'est pas une théorie de plus, c'est une contrainte que le monde impose. La notion de propriété naturelle est étudiée dans « La métaphysique analytique : renaissance, méthodes et critiques » (section « Deux systèmes : Lewis et Armstrong »).",
            },
            {
              titre: "Devitt et les causalistes",
              t: "Michael Devitt (*Realism and Truth*, 1984) répond que ce qui fixe la référence n'est pas une théorie de la causalité, mais la causalité elle-même. Dire que la relation causale est « plus de théorie » confond la relation avec sa description. Putnam répliquait que, pour s'en servir, il faut bien la désigner.",
            },
            {
              titre: "Ce que l'argument montre au moins",
              t: "Que la vérité de toutes nos phrases ne suffit pas à fixer ce que nos mots désignent. La logique en donne la forme précise : deux structures peuvent rendre vraies les mêmes phrases en associant aux mêmes mots des choses différentes (voir la section « Une même formule, plusieurs structures » du chapitre « Structures et vérité » de la logique « Logique des prédicats »).",
            },
          ],
        },
        { b: "h", t: "Le réalisme interne" },
        {
          b: "def",
          titre: "réalisme interne",
          t: [
            "Le **réalisme interne** (*Raison, vérité et histoire*, 1981) soutient que la question « de quels objets le monde est-il fait ? » n'a de sens qu'à l'intérieur d'une théorie ou d'une description : les objets ne sont pas donnés avant nos schèmes conceptuels. La vérité n'est pas une correspondance avec un monde tout fait ; c'est une **acceptabilité rationnelle idéalisée**, ce qu'il serait rationnel d'accepter dans des conditions épistémiques idéales (la distinction entre vérité et justification datée est discutée dans « Sens, référence, vérité et signification »).",
            "Putnam résume l'idée par une formule : l'esprit et le monde, ensemble, font l'esprit et le monde. Il refuse pourtant le relativisme : à l'intérieur d'un schème, il y a des faits, et l'on peut se tromper.",
          ],
        },
        {
          b: "ex",
          titre: "combien y a-t-il d'objets ? (relativité conceptuelle)",
          t: [
            "Putnam (*The Many Faces of Realism*, 1987) imagine un monde à trois individus, x1, x2 et x3, décrit par deux personnages. Pour Carnap, il y a trois objets. Pour un logicien polonais, disciple de Leśniewski, toute somme d'objets est un objet : il y a x1, x2, x3, les trois sommes de deux, et la somme des trois, soit sept objets.",
            "Qui a raison ? Pour Putnam, la question « combien y a-t-il d'objets ? » n'a pas de réponse hors d'un schème qui fixe l'emploi du mot « objet » : c'est la **relativité conceptuelle**. La méréologie qui fonde le calcul du logicien polonais est exposée dans le chapitre « Sommes et fusions » de la logique « Méréologie » ; la postérité de l'exemple, chez Eli Hirsch notamment, est au chapitre suivant (la métaontologie).",
          ],
        },
        {
          b: "evaluateur-po",
          structure: mondePolonais,
          formules: [
            "∃x∃y∃z(Atome(x) ∧ Atome(y) ∧ Atome(z) ∧ x ≠ y ∧ x ≠ z ∧ y ≠ z ∧ ∀w(Atome(w) → w = x ∨ w = y ∨ w = z))",
            "∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z ∧ ∀w(w = x ∨ w = y ∨ w = z))",
          ],
          legende: "Le monde du logicien polonais : sept éléments, dont trois atomes. « Il y a exactement trois atomes » y est vraie ; « il y a exactement trois objets » y est fausse. Dans la structure de Carnap, qui n'a que x1, x2 et x3, les deux phrases seraient vraies. Le désaccord porte sur le domaine du quantificateur, non sur un fait que l'un verrait et l'autre non.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Un kantisme ?",
              t: "Un mémoire consacré à l'ontologie de Lowe (Adrien Du Moulinet d'Hardemare, *Structure de la réalité et réalité de la structure*, 2011) range le réalisme interne, avec Kant et Dummett, dans un « conceptualisme exagéré » qui réduirait les catégories de l'être à celles de la pensée. C'est une simplification : Putnam se dit réaliste, admet qu'à l'intérieur d'un schème les faits ne dépendent pas de nous, et son argument porte sur la référence et la vérité, non sur une réduction des catégories ; l'antiréalisme de Dummett porte, lui, sur la théorie du sens (voir la section « Dummett : une source commune, Frege et Husserl » du chapitre « Analytique et continentale : un clivage et ses passages »).",
            },
            {
              titre: "Le relativisme ?",
              t: "On a reproché au réalisme interne de mener au relativisme : si les objets dépendent du schème, chaque schème a son monde. Putnam répond qu'un schème ne crée pas les faits qu'on décrit avec lui, et que tous les schèmes ne sont pas également rationnels.",
            },
            {
              titre: "L'abandon",
              t: "À partir de 1990, et nettement dans ses conférences Dewey de 1994 (« Sense, Nonsense, and the Senses »), Putnam abandonne la définition de la vérité par l'acceptabilité idéale et défend un **réalisme naturel** : nous percevons directement les choses mêmes, sans écran de représentations. Il garde la relativité conceptuelle.",
            },
            {
              titre: "Un réaliste scientifique d'abord",
              t: "En 1975, Putnam avait donné l'argument du **miracle** en faveur du réalisme scientifique : le succès de la science serait un miracle si ses théories ne décrivaient rien du réel (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » du domaine « Philosophie des sciences »). Sa critique vise le réalisme métaphysique, non la science.",
            },
          ],
        },
        {
          b: "retenir",
          t: [
            "Réalisme métaphysique : totalité fixe d'objets, une seule description vraie et complète, vérité-correspondance ; Putnam le combat à partir de 1976.",
            "Argument des modèles : toute théorie cohérente a des interprétations qui la rendent vraie, et les permutations préservent la vérité ; une théorie causale de la référence ne serait que « plus de théorie ».",
            "Réponses : magnétisme de la référence et propriétés naturelles (Lewis) ; la causalité elle-même fixe la référence (Devitt).",
            "Réalisme interne : objets relatifs à un schème, vérité comme acceptabilité rationnelle idéalisée ; relativité conceptuelle (trois ou sept objets) ; abandonné pour un réalisme naturel.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "retour-metaphysique",
      titre: "Vérité, référence, réalité : le retour de la métaphysique",
      blocs: [
        {
          b: "p",
          t: "Aucun des trois ne se voulait d'abord métaphysicien. Davidson cherchait une théorie du sens, Kripke une théorie des noms, Putnam une théorie de la référence et de la science. Leurs résultats ont pourtant rouvert, dans la tradition analytique, des questions que le positivisme logique avait déclarées vides, et que le chapitre suivant reprend pour elles-mêmes.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Davidson : une ontologie par la forme logique",
              t: "Ce qui existe se lit dans l'engagement ontologique de la meilleure théorie de la vérité : des événements, particuliers à plusieurs descriptions ; pas de faits. La métaphysique redevient une partie légitime de la philosophie du langage.",
            },
            {
              titre: "Kripke : essences et nécessité métaphysique",
              t: "La nécessité n'est plus verbale ; certaines propriétés sont essentielles (l'origine, la nature d'une espèce). Mulligan rapproche la nécessité de l'origine, chez Kripke, de la **dépendance existentielle** rigide étudiée par l'ontologie : si Sam est le fils de Hans, Sam ne pourrait exister sans Hans (pour l'argument, voir « L'essentialisme de l'origine » dans « Identité, nécessité et référence : de Frege à Kripke »).",
            },
            {
              titre: "Putnam : le réalisme devient une question",
              t: "Que veut dire être réaliste ? L'argument des modèles force à dire ce qui fixe la référence ; la réponse de Lewis par les propriétés naturelles nourrit la métaphysique des années 1980 ; la relativité conceptuelle annonce la métaontologie des années 2000.",
            },
            {
              titre: "Dummett : le repoussoir",
              t: "Pour Michael Dummett, être réaliste au sujet d'un domaine (le passé, les mathématiques), c'est admettre que ses énoncés sont vrais ou faux indépendamment de nos moyens de le savoir : la **bivalence**. L'antiréaliste la refuse et adopte une logique intuitionniste. Mulligan appelle ce geste, qui traduit les choix métaphysiques en propriétés logiques des propositions, un « propositionnalisme ». Voir « Le sens, la vérité et la preuve » dans le chapitre « Prouver, c'est construire » de la logique « Logique intuitionniste ».",
            },
          ],
        },
        {
          b: "p",
          t: "Une question reste ouverte depuis Kripke : si certaines nécessités se découvrent a posteriori, la nécessité métaphysique est-elle une espèce à part, à côté de la nécessité logique et de la nécessité physique, ou n'y a-t-il au fond qu'une sorte de nécessité, que nous connaissons tantôt a priori, tantôt par l'expérience ? Les distinctions sont posées dans « Nécessaire, possible, contingent » (logique « Logique modale ») ; la thèse de l'unité des nécessités est discutée au chapitre suivant.",
        },
        {
          b: "retenir",
          t: [
            "Davidson : ontologie des événements par la forme logique ; Kripke : essences et nécessité métaphysique ; Putnam : la question du réalisme et de ce qui fixe la référence.",
            "Le tournant linguistique, poussé jusqu'au bout, a ramené la métaphysique : on ne peut dire ce que signifient nos mots sans dire ce qu'il y a.",
            "Dummett sert de repoussoir : réalisme et bivalence, antiréalisme et logique intuitionniste.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "d01",
      niveau: 1,
      notions: ["tournant"],
      type: "qcm",
      question: "Lequel de ces philosophes a d'abord défendu le fonctionnalisme avant de le critiquer, puis a changé plusieurs fois de position sur le réalisme ?",
      options: [
        o("Hilary Putnam", "Fonctionnaliste dans les années 1960, critique du fonctionnalisme en 1988, il passe du réalisme métaphysique au réalisme interne, puis au réalisme naturel.", true),
        o("Donald Davidson", "Davidson défend le monisme anomal, qui n'est pas un fonctionnalisme, et sa position sur la vérité et l'interprétation reste stable pour l'essentiel."),
        o("Saul Kripke", "Kripke a au contraire critiqué la théorie de l'identité esprit-cerveau par un argument modal ; il n'a pas été fonctionnaliste."),
        o("Willard Quine", "Quine n'est pas l'une des trois figures du chapitre, et ce parcours n'est pas le sien."),
      ],
    },
    {
      id: "d02",
      niveau: 1,
      notions: ["theorie-verite"],
      type: "vraifaux",
      affirmation: "Pour Davidson, une théorie du sens d'une langue peut prendre la forme d'une théorie de la vérité qui dérive, pour chaque phrase, une phrase T.",
      juste: true,
      pourquoi: "C'est la thèse de « Truth and Meaning » (1967) : un nombre fini d'axiomes donne, pour chaque phrase s, un théorème « s est vraie si et seulement si p », et une telle théorie, confirmée par l'interprétation, suffit à comprendre la langue.",
    },
    {
      id: "d03",
      niveau: 1,
      notions: ["evenements"],
      type: "vraifaux",
      affirmation: "Dans l'analyse de Davidson, « Jones a beurré la tartine lentement » permet d'inférer « Jones a beurré la tartine » par la seule logique.",
      juste: true,
      pourquoi: "La phrase devient « il y a un événement qui est un beurrage de la tartine par Jones et qui est lent » ; supprimer l'adverbe, c'est éliminer une conjonction sous le quantificateur existentiel.",
    },
    {
      id: "d04",
      niveau: 1,
      notions: ["interpretation"],
      type: "qcm",
      question: "Dans l'interprétation radicale de Davidson, que l'interprète observe-t-il directement ?",
      options: [
        o("Qu'un locuteur tient une phrase pour vraie dans telles circonstances.", "C'est la donnée de départ : une attitude visible, qui mêle ce que la phrase veut dire et ce que le locuteur croit.", true),
        o("Les significations des mots.", "Elles ne se voient pas : l'interprète les construit, en même temps que les croyances."),
        o("Les croyances du locuteur.", "Elles ne se voient pas non plus ; c'est justement pourquoi le principe de charité est nécessaire."),
        o("Une traduction donnée par un dictionnaire.", "L'interprétation est radicale parce qu'on n'a ni dictionnaire ni interprète."),
      ],
    },
    {
      id: "d05",
      niveau: 1,
      notions: ["regle"],
      type: "nombre",
      question: "La quaddition de Kripke donne x + y si x et y sont tous deux inférieurs à 57, et 5 sinon. Combien vaut 40 quus 16 ?",
      reponse: 56,
      pourquoi: "40 et 16 sont tous deux inférieurs à 57 : la quaddition coïncide alors avec l'addition, et donne 56. C'est pourquoi tes calculs passés, tous faits avec de petits nombres, ne départagent pas l'addition et la quaddition.",
    },
    {
      id: "d06",
      niveau: 1,
      notions: ["terre-jumelle"],
      type: "vraifaux",
      affirmation: "Selon Putnam, Oscar et son double de la Terre jumelle, dans le même état mental, désignent par « eau » la même substance.",
      juste: false,
      pourquoi: "Le mot d'Oscar désigne H₂O, celui de son jumeau XYZ, alors que leurs états mentaux sont les mêmes : d'où la conclusion que les significations ne sont pas dans la tête.",
    },
    {
      id: "d07",
      niveau: 1,
      notions: ["realisme-interne"],
      type: "vraifaux",
      affirmation: "Pour le réalisme interne de Putnam, la question « combien y a-t-il d'objets ? » a une réponse indépendante de tout schème conceptuel.",
      juste: false,
      pourquoi: "C'est la relativité conceptuelle : selon le schème, le même monde contient trois objets (Carnap) ou sept (le logicien polonais, pour qui toute somme est un objet). La réponse dépend de l'emploi qu'on fait du mot « objet ».",
    },
    // ── niveau 2
    {
      id: "d08",
      niveau: 2,
      notions: ["theorie-verite"],
      type: "formaliser",
      phrase: "La phrase s est vraie si et seulement si Paris est belle et Rome ne l'est pas.",
      dictionnaire: { Vrai: "x est vraie", Belle: "x est belle", s: "la phrase « Paris est belle et il est faux que Rome est belle »", paris: "Paris", rome: "Rome" },
      attendue: "Vrai(s) ↔ Belle(paris) ∧ ¬Belle(rome)",
      explication: "C'est la phrase T dérivée dans le cours : à gauche on mentionne la phrase (par son nom $s$), à droite on dit dans la langue de la théorie ce qu'elle dit.",
    },
    {
      id: "d09",
      niveau: 2,
      notions: ["evenements"],
      type: "formaliser",
      phrase: "Brutus a poignardé César avec un couteau (analyse de Davidson : il y a un événement qui…).",
      dictionnaire: { Poignarde: "x poignarde y lors de l'événement z", AuCouteau: "l'événement x se fait avec un couteau", brutus: "Brutus", cesar: "César" },
      attendue: "∃z(Poignarde(brutus, cesar, z) ∧ AuCouteau(z))",
      explication: "Le complément « avec un couteau » devient un prédicat de l'événement. On peut alors inférer « Brutus a poignardé César » en supprimant ce prédicat.",
    },
    {
      id: "d10",
      niveau: 2,
      notions: ["interpretation"],
      type: "qcm",
      question: "Pourquoi l'interprétation radicale a-t-elle besoin du principe de charité ?",
      options: [
        o("Parce que l'attitude de tenir pour vrai mêle deux inconnues, le sens et la croyance : il faut fixer l'une pour déterminer l'autre.", "La charité fixe les croyances (en majorité vraies et cohérentes), ce qui permet de lire le sens dans les attitudes observées.", true),
        o("Parce qu'il faut être bienveillant envers les locuteurs étrangers.", "La charité n'est pas une politesse : c'est une contrainte de méthode, sans laquelle il n'y aurait rien à interpréter."),
        o("Parce que les locuteurs ne se trompent jamais.", "La charité n'exclut pas l'erreur ; elle exige seulement un fond d'accord sur lequel l'erreur devient identifiable."),
        o("Parce que le dictionnaire de la langue est incomplet.", "Il n'y a pas de dictionnaire dans l'interprétation radicale."),
      ],
    },
    {
      id: "d11",
      niveau: 2,
      notions: ["monisme-anomal"],
      type: "qcm",
      question: "D'où vient, dans le système de Davidson, l'anomalisme du mental (l'absence de lois strictes reliant le mental et le physique) ?",
      options: [
        o("De ce que l'attribution d'états mentaux obéit à des contraintes de rationalité et de charité qui n'ont pas d'équivalent en physique.", "Les deux vocabulaires répondent à des principes différents ; on ne peut donc les coupler par des lois strictes.", true),
        o("De ce que l'esprit est une substance immatérielle.", "Davidson est moniste : tout événement mental est un événement physique."),
        o("De ce qu'il n'y a pas de relations causales entre le mental et le physique.", "Davidson admet au contraire l'interaction causale ; c'est l'un des trois principes de « Mental Events »."),
        o("De ce que les neurosciences n'ont pas encore assez de données.", "L'anomalisme est une thèse de principe, non un constat provisoire d'ignorance."),
      ],
    },
    {
      id: "d12",
      niveau: 2,
      notions: ["rigidite"],
      type: "qcm",
      question: "Kripke distingue les noms, rigides de jure, de certaines descriptions rigides de facto. Laquelle de ces expressions est rigide de facto ?",
      options: [
        o("« Le plus petit nombre premier »", "Elle désigne 2 dans tous les mondes, non par stipulation, mais parce que le même nombre satisfait la description partout.", true),
        o("« Socrate »", "C'est un nom propre : sa rigidité tient à sa fonction de nom ; elle est de jure."),
        o("« Le maître d'Alexandre »", "Elle n'est pas rigide : un autre qu'Aristote aurait pu être le maître d'Alexandre."),
        o("« Le premier homme à avoir marché sur la Lune »", "Elle n'est pas rigide : un autre astronaute aurait pu poser le pied le premier."),
      ],
    },
    {
      id: "d13",
      niveau: 2,
      notions: ["especes"],
      type: "qcm",
      question: "Quel est, selon Kripke, le statut de « l'or est l'élément de numéro atomique 79 » ?",
      options: [
        o("Nécessaire et connue a posteriori.", "On l'a découvert par l'expérience ; mais si c'est vrai, c'est vrai dans tous les mondes : un métal qui ne serait pas l'élément 79 ne serait pas de l'or.", true),
        o("Contingente et connue a posteriori.", "Kripke soutient que les identités théoriques, une fois vraies, sont nécessaires."),
        o("Nécessaire et connue a priori.", "Aucune réflexion sur le mot « or » ne permet de le savoir : il a fallu la chimie."),
        o("Contingente et connue a priori.", "C'est le cas du mètre étalon, non des identités théoriques."),
      ],
    },
    {
      id: "d14",
      niveau: 2,
      notions: ["especes"],
      type: "vraifaux",
      affirmation: "Selon Kripke, « l'or est jaune » est une vérité nécessaire.",
      juste: false,
      pourquoi: "Le jaune est une propriété apparente qui fixe la référence de « or ». Si l'on découvrait que ce jaune est une illusion, on dirait que l'or n'est pas jaune, non qu'il n'y a pas d'or. La nécessité porte sur la nature de l'espèce (l'élément 79), non sur son apparence.",
    },
    {
      id: "d15",
      niveau: 2,
      notions: ["regle"],
      type: "qcm",
      question: "Dans le paradoxe de Kripke, quelles conditions le fait qui ferait que tu veux dire l'addition doit-il satisfaire ?",
      options: [
        o("Constituer le fait que tu veux dire l'addition, et justifier la réponse 125, c'est-à-dire dire ce que tu dois répondre.", "Le sceptique exige un fait qui soit à la fois constitutif et normatif ; aucun candidat ne satisfait les deux.", true),
        o("Être observable par un témoin extérieur.", "Kripke ne pose pas cette exigence : il examine aussi des faits mentaux internes, et les écarte pour d'autres raisons."),
        o("Être conforme à la majorité des calculs passés.", "Les calculs passés s'accordent avec les deux fonctions ; ils ne peuvent donc rien trancher."),
        o("Être exprimé dans une langue formelle.", "Une règle explicite, même formelle, se laisse réinterpréter : c'est la régression des règles."),
      ],
    },
    {
      id: "d16",
      niveau: 2,
      notions: ["terre-jumelle"],
      type: "qcm",
      question: "Quelles thèses Putnam montre-t-il incompatibles par la Terre jumelle ?",
      options: [
        o("« Connaître le sens d'un terme, c'est être dans un certain état psychologique » et « le sens détermine l'extension ».", "Oscar et son jumeau sont dans le même état et leurs mots n'ont pas la même extension : on ne peut garder les deux thèses. Putnam garde la seconde.", true),
        o("« L'eau est H₂O » et « l'eau est un liquide ».", "Ces deux énoncés sont compatibles, et l'argument ne porte pas sur eux."),
        o("« Les noms propres sont rigides » et « les descriptions ne le sont pas ».", "Ce sont deux thèses de Kripke, compatibles entre elles."),
        o("« La vérité est une correspondance » et « la vérité est une cohérence ».", "L'argument de la Terre jumelle ne porte pas sur les théories de la vérité."),
      ],
    },
    {
      id: "d17",
      niveau: 2,
      notions: ["externalisme"],
      type: "qcm",
      question: "Que soutient l'externalisme du contenu ?",
      options: [
        o("Que le contenu d'un mot ou d'une pensée dépend en partie de ce qui est hors de l'individu : son milieu, sa communauté, son histoire.", "C'est la thèse commune à Putnam (milieu physique), Burge (communauté) et Davidson (histoire causale).", true),
        o("Que les pensées sont des objets physiques situés hors du cerveau.", "L'externalisme porte sur ce qui fixe le contenu, non sur la localisation des pensées."),
        o("Que nous ne connaissons que le monde extérieur, jamais nos propres pensées.", "Ce n'est pas la thèse ; la connaissance de soi est seulement une difficulté qu'on lui oppose."),
        o("Que le sens d'un mot est fixé par ce que chacun a dans la tête.", "C'est l'internalisme, que l'externalisme rejette."),
      ],
    },
    {
      id: "d18",
      niveau: 2,
      notions: ["modeles"],
      type: "qcm",
      question: "Dans la permutation de Putnam, on échange chats et cerises, tapis et arbres. Que devient la phrase « un chat est sur un tapis » ?",
      options: [
        o("Elle reste vraie, mais « chat » s'applique maintenant aux cerises et « tapis » aux arbres.", "La permutation préserve la vérité de toutes les phrases tout en changeant ce que les mots désignent : la vérité ne fixe pas la référence.", true),
        o("Elle devient fausse, puisqu'aucune cerise n'est un chat.", "Dans l'interprétation permutée, « chat » s'applique aux cerises : la phrase dit qu'une cerise est sur un arbre, ce qui est vrai."),
        o("Elle n'a plus de sens.", "Elle garde un sens et une valeur de vérité ; seule la référence a changé."),
        o("Elle devient indécidable.", "Sa valeur se calcule dans la nouvelle structure : elle est vraie."),
      ],
    },
    {
      id: "d48",
      niveau: 2,
      notions: ["rigidite"],
      type: "vraifaux",
      affirmation: "Puisque « Socrate » est un désignateur rigide, Socrate existe dans tous les mondes possibles.",
      juste: false,
      pourquoi: "La rigidité porte sur la désignation, non sur l'existence : « Socrate » désigne Socrate dans tous les mondes où Socrate existe, et il y a des mondes où il n'existe pas.",
    },
    // ── niveau 3
    {
      id: "d49",
      niveau: 3,
      notions: ["tournant"],
      type: "qcm",
      question: "Lequel de ces facteurs n'a PAS contribué au tournant des années 1960-1970 décrit dans ce chapitre ?",
      options: [
        o("La victoire du critère de vérification du Cercle de Vienne.", "C'est l'inverse : le tournant suit le déclin de ce critère et de l'idée que toute nécessité est verbale.", true),
        o("La sémantique des mondes possibles, qui donne un sens précis à la nécessité.", "Elle a permis de parler de nécessité sans flou, et Kripke en est l'un des auteurs."),
        o("La critique quinienne de la distinction de l'analytique et du synthétique.", "Elle a ébranlé l'idée que la philosophie se borne à analyser des significations."),
        o("La sémantique formelle des langues naturelles (Tarski, Montague).", "Elle a montré qu'on pouvait traiter une langue naturelle avec la rigueur d'un langage logique."),
      ],
    },
    {
      id: "d19",
      niveau: 3,
      notions: ["theorie-verite"],
      type: "qcm",
      question: "Pourquoi Davidson préfère-t-il « s est vraie si et seulement si p » à « s signifie que p » ?",
      options: [
        o("Parce que le biconditionnel a une logique connue, alors que « signifie que » crée un contexte dont on ne connaît pas la logique, et que les significations prises comme entités n'expliquent rien.", "Une théorie de la vérité fournit les clauses récursives qui font le travail de la compositionnalité.", true),
        o("Parce qu'il pense que les phrases n'ont pas de sens.", "Il veut au contraire donner une théorie du sens ; il change seulement la forme de ses théorèmes."),
        o("Parce que la vérité se définit facilement.", "Davidson soutient qu'il est vain de vouloir définir la vérité ; il la prend comme primitive."),
        o("Parce que « signifie que » est un mot anglais intraduisible.", "La raison est logique, non linguistique."),
      ],
    },
    {
      id: "d20",
      niveau: 3,
      notions: ["evenements"],
      type: "validite",
      premisses: ["∃z(Beurre(jones, toast, z) ∧ Lent(z))", "∃z(Beurre(jones, toast, z) ∧ Dans(z, salle))"],
      conclusion: "∃z(Beurre(jones, toast, z) ∧ Lent(z) ∧ Dans(z, salle))",
      consigne: "« Jones a beurré la tartine lentement » et « Jones a beurré la tartine dans la salle de bains » : en suit-il « Jones a beurré la tartine lentement dans la salle de bains » ?",
      explication: "Non : les deux existentielles peuvent porter sur deux événements différents, l'un lent, l'autre dans la salle de bains. L'analyse de Davidson le prévoit, ce qui est un avantage : la phrase française ne dit pas non plus que c'est le même beurrage.",
    },
    {
      id: "d21",
      niveau: 3,
      notions: ["evenements"],
      type: "qcm",
      question: "« Brutus a poignardé César » et « Brutus a tué César » décrivent-elles le même événement ?",
      options: [
        o("Oui pour Davidson, qui compte les événements comme des particuliers à plusieurs descriptions ; non pour Kim, pour qui un événement est l'exemplification d'une propriété, et poignarder n'est pas tuer.", "C'est l'opposition entre la conception grossière (Davidson, Anscombe) et la conception fine (Kim) des événements.", true),
        o("Non pour Davidson, oui pour Kim.", "C'est l'inverse : Kim distingue les événements par les propriétés exemplifiées."),
        o("Oui pour tous, puisque César est mort.", "Le débat porte justement sur la manière de compter les événements ; il n'y a pas d'accord."),
        o("La question n'a pas de sens, car les événements n'existent pas.", "Davidson et Kim admettent tous deux des événements ; ils diffèrent sur leur individuation."),
      ],
    },
    {
      id: "d22",
      niveau: 3,
      notions: ["interpretation"],
      type: "qcm",
      question: "Quelle prémisse porte l'argument de Davidson contre l'idée de schème conceptuel radicalement différent du nôtre ?",
      options: [
        o("Nous ne reconnaissons une activité comme langage que si nous pouvons l'interpréter, donc la traduire pour l'essentiel.", "D'où il suit qu'une langue totalement intraduisible ne serait pas reconnaissable comme langue.", true),
        o("Toutes les langues ont la même grammaire.", "L'argument ne dit rien de la grammaire ; il porte sur l'interprétation."),
        o("Les humains ont tous les mêmes croyances.", "L'argument admet des désaccords ; il exige seulement un fond d'accord sur lequel ils se détachent."),
        o("L'expérience est un contenu brut que les schèmes organisent.", "C'est la distinction du schème et du contenu, que l'argument veut ruiner."),
      ],
    },
    {
      id: "d23",
      niveau: 3,
      notions: ["interpretation"],
      type: "vraifaux",
      affirmation: "Selon Davidson, une créature solitaire, sans autre créature avec qui communiquer ni monde partagé, ne pourrait avoir le concept d'erreur.",
      juste: true,
      pourquoi: "C'est la triangulation : le concept d'objectivité, donc d'erreur, suppose deux créatures qui réagissent l'une à l'autre et à un même monde.",
    },
    {
      id: "d24",
      niveau: 3,
      notions: ["rigidite"],
      type: "qcm",
      question: "Pourquoi Kripke se dit-il, au sujet des noms propres, plus proche de Mill que de Frege ?",
      options: [
        o("Parce que, comme Mill, il tient que le nom dénote sans connoter, sans sens descriptif ; il ajoute le baptême et la chaîne de transmission.", "Contre le descriptivisme (Frege lu par Russell, Searle), le nom désigne son porteur sans passer par ce que le locuteur sait de lui.", true),
        o("Parce que, comme Mill, il pense que le nom abrège une description.", "C'est le descriptivisme, que Kripke combat."),
        o("Parce que Mill a inventé la sémantique des mondes possibles.", "Elle date du XXᵉ siècle ; Kripke en est l'un des auteurs."),
        o("Parce que Frege niait que les noms aient une référence.", "Frege leur donne une référence et un sens ; c'est le sens que Kripke refuse."),
      ],
    },
    {
      id: "d25",
      niveau: 3,
      notions: ["regle"],
      type: "qcm",
      question: "Laquelle de ces objections n'est PAS une objection de Kripke à la réponse dispositionnelle (« je voulais dire l'addition parce que j'étais disposé à répondre 125 ») ?",
      options: [
        o("Les dispositions sont inobservables, donc inconnaissables.", "Kripke ne fait pas cette objection : il accorde qu'on peut parler de dispositions et montre qu'elles ne font pas l'affaire pour d'autres raisons.", true),
        o("Nos dispositions sont finies : pour des nombres trop grands, nous ne sommes disposés à rien.", "C'est l'une de ses objections : la signification de « plus » couvre une infinité de cas."),
        o("Nos dispositions incluent nos erreurs.", "C'est l'une de ses objections : on est disposé à se tromper parfois, et l'on ne veut pas dire une fonction erronée."),
        o("Une disposition dit ce que je ferais, non ce que je devrais faire.", "C'est l'objection principale : la signification est normative."),
      ],
    },
    {
      id: "d26",
      niveau: 3,
      notions: ["terre-jumelle"],
      type: "validite",
      l: "prop",
      premisses: ["p ∧ q → r", "¬r"],
      conclusion: "¬(p ∧ q)",
      consigne: "p : « l'état psychologique détermine le sens » ; q : « le sens détermine l'extension » ; r : « deux locuteurs dans le même état emploient des mots de même extension ». L'argument de Putnam est-il valide ?",
      explication: "Oui : c'est un modus tollens. La Terre jumelle fournit ¬r ; on en tire que p et q ne sont pas vraies ensemble. Putnam garde q et abandonne p.",
    },
    {
      id: "d27",
      niveau: 3,
      notions: ["externalisme"],
      type: "qcm",
      question: "Quel problème McKinsey (1991) pose-t-il à l'externalisme ?",
      options: [
        o("Si je sais a priori ce que je pense, et si l'externalisme m'apprend a priori que penser que l'eau mouille exige que l'eau existe, je saurais a priori que l'eau existe, ce qui est absurde.", "C'est le conflit entre externalisme et accès privilégié à nos propres pensées.", true),
        o("L'externalisme rend impossible la communication.", "Ce n'est pas l'objection de McKinsey ; l'externalisme insiste au contraire sur le rôle de la communauté."),
        o("La Terre jumelle est physiquement impossible.", "L'objection ne porte pas sur la physique de l'exemple."),
        o("L'externalisme implique le dualisme.", "Il n'implique rien de tel ; c'est une thèse sur ce qui fixe le contenu."),
      ],
    },
    {
      id: "d28",
      niveau: 3,
      notions: ["modeles"],
      type: "modele",
      structure: permutee,
      formule: "Chat(a) ∧ Tapis(b) ∧ Sur(a, b)",
      consigne: "Dans l'interprétation permutée de Putnam, la phrase « a est un chat, b est un tapis, et a est sur b » est-elle vraie ?",
      explication: "Elle est vraie : $a$ désigne la griotte, qui est dans l'extension de Chat, $b$ le cerisier, dans celle de Tapis, et la griotte est sur le cerisier. La même phrase était vraie dans l'interprétation voulue, avec d'autres référents.",
    },
    {
      id: "d29",
      niveau: 3,
      notions: ["realisme-interne"],
      type: "nombre",
      question: "Un monde contient quatre individus. Combien d'objets y compte le logicien polonais de Putnam, pour qui toute somme non vide d'objets est un objet ?",
      reponse: 15,
      pourquoi: "On compte les sommes non vides de quatre individus : 2 à la puissance 4, moins la somme vide, soit 16 − 1 = 15. Carnap, lui, en compte quatre. Avec trois individus, on retrouve les sept objets de l'exemple de Putnam.",
    },
    {
      id: "d30",
      niveau: 3,
      notions: ["realisme-interne"],
      type: "modele",
      structure: mondePolonais,
      formule: "∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z ∧ ∀w(w = x ∨ w = y ∨ w = z))",
      consigne: "Dans le monde du logicien polonais (trois atomes et toutes leurs sommes), la phrase « il y a exactement trois objets » est-elle vraie ?",
      explication: "Elle est fausse : le domaine a sept éléments. « Il y a exactement trois atomes » y serait vraie. Dans le monde de Carnap, réduit aux trois individus, « il y a exactement trois objets » serait vraie : le désaccord porte sur le domaine du quantificateur.",
    },
    // ── niveau 4
    {
      id: "d31",
      niveau: 4,
      notions: ["theorie-verite"],
      type: "qcm",
      question: "« ‹ La neige est blanche › est vraie si et seulement si l'herbe est verte » est un biconditionnel vrai. Comment Davidson répond-il à cette objection (Foster) ?",
      options: [
        o("Ce n'est pas une phrase T isolée qui donne le sens, mais la théorie entière, dont les théorèmes se dérivent canoniquement des axiomes et qui est confirmée par l'interprétation des locuteurs.", "Une théorie qui associerait la neige et l'herbe se trahirait dans les autres phrases qui contiennent ces mots.", true),
        o("Il admet que sa théorie est fausse et l'abandonne.", "Il la précise au contraire, en exigeant qu'elle soit interprétative."),
        o("Il répond qu'une phrase T vraie donne toujours le sens.", "C'est précisément ce que l'objection réfute, et Davidson l'accorde."),
        o("Il ajoute un opérateur « signifie que » à la théorie.", "Il refuse ce tour intensionnel ; toute la stratégie vise à s'en passer."),
      ],
    },
    {
      id: "d32",
      niveau: 4,
      notions: ["evenements"],
      type: "qcm",
      question: "Pourquoi Davidson, qui admet des événements, refuse-t-il les faits ?",
      options: [
        o("Parce que des faits pris pour ce qui rend vraies les phrases se fondraient en un seul « Grand Fait », par l'argument de la fronde.", "Toutes les phrases vraies correspondraient alors au même fait : la notion ne distinguerait plus rien.", true),
        o("Parce que les faits ne sont pas datés.", "Ce n'est pas la raison de Davidson ; l'argument est logique."),
        o("Parce que les faits sont mentaux.", "Davidson ne soutient pas cela."),
        o("Parce qu'aucune phrase n'est vraie.", "Davidson tient au contraire la vérité pour la notion la plus claire."),
      ],
    },
    {
      id: "d33",
      niveau: 4,
      notions: ["interpretation"],
      type: "qcm",
      question: "Que tire Davidson des lapsus de Mrs Malaprop (« A Nice Derangement of Epitaphs », 1986) ?",
      options: [
        o("Qu'on comprend autrui grâce à une théorie de passage construite pour l'occasion, plutôt qu'avec une langue partagée fixée d'avance.", "D'où sa thèse provocante : il n'y a pas de langue au sens d'un ensemble de conventions apprises puis appliquées.", true),
        o("Que les lapsus rendent la communication impossible.", "On comprend Mrs Malaprop malgré ses lapsus : c'est le point de départ de l'article."),
        o("Que les dictionnaires fixent le sens des mots.", "Davidson montre au contraire qu'on comprend des emplois que le dictionnaire n'autorise pas."),
        o("Que le principe de charité est inutile.", "La charité guide précisément la construction de la théorie de passage."),
      ],
    },
    {
      id: "d34",
      niveau: 4,
      notions: ["monisme-anomal"],
      type: "qcm",
      question: "Que veut montrer Davidson avec l'homme des marais, sa réplique produite par la foudre ?",
      options: [
        o("Que le contenu d'une pensée dépend de son histoire causale : une réplique sans histoire ne reconnaîtrait pas les amis de Davidson, qu'elle n'a jamais rencontrés.", "C'est l'externalisme causal et historique de Davidson.", true),
        o("Que deux êtres physiquement identiques ont toujours les mêmes pensées.", "C'est la thèse que l'expérience veut mettre en doute."),
        o("Que l'esprit survit à la destruction du corps.", "L'expérience ne parle pas de survie."),
        o("Que la foudre peut créer des esprits immatériels.", "La réplique est physique ; la question porte sur le contenu de ses états."),
      ],
    },
    {
      id: "d35",
      niveau: 4,
      notions: ["especes"],
      type: "qcm",
      question: "Lequel de ces arguments vise spécialement l'essentialisme appliqué aux espèces vivantes ?",
      options: [
        o("Une espèce est une population qui évolue, voire un individu étendu dans le temps (Ghiselin, Hull), sans propriété intrinsèque commune à tous ses membres et à eux seuls.", "L'essentialisme de Kripke convient mieux aux espèces chimiques qu'aux espèces biologiques.", true),
        o("Le thé contient beaucoup de H₂O sans être appelé « eau » (Chomsky).", "Cet argument vise le rapport entre l'usage ordinaire et la chimie, non les espèces vivantes."),
        o("Le jade désigne deux minéraux (jadéite et néphrite).", "Cet argument montre l'indétermination de certains termes d'espèces minérales."),
        o("L'or aurait pu paraître bleu.", "C'est un argument de Kripke en faveur de sa théorie, non contre elle."),
      ],
    },
    {
      id: "d36",
      niveau: 4,
      notions: ["regle"],
      type: "qcm",
      question: "En quoi la réponse de Lewis au paradoxe de la règle diffère-t-elle de la solution sceptique de Kripke ?",
      options: [
        o("Lewis donne une solution directe : il y a un fait, puisque l'addition est plus naturelle que la quaddition, et le sens est l'interprétation la plus naturelle compatible avec l'usage.", "La solution sceptique accorde au sceptique qu'il n'y a pas de fait ; Lewis le nie, au prix d'une métaphysique des propriétés naturelles.", true),
        o("Lewis accepte qu'il n'y a pas de fait, mais remplace la communauté par l'individu.", "Lewis ne concède pas l'absence de fait."),
        o("Lewis soutient que la quaddition est plus simple que l'addition.", "C'est l'inverse, et sa réponse n'est pas une affaire de simplicité subjective, mais de naturalité objective."),
        o("Lewis nie que les mots aient un sens.", "Il veut au contraire expliquer ce qui fixe leur sens."),
      ],
    },
    {
      id: "d37",
      niveau: 4,
      notions: ["regle"],
      type: "qcm",
      question: "Que reproche Boghossian (1989) à la solution sceptique ?",
      options: [
        o("Si la signification n'est pas affaire de fait, les conditions de vérité ne le sont pas, ni la vérité : le non-factualisme devient global, alors qu'il supposait une notion robuste de fait pour se formuler.", "La position serait instable : elle scie la branche sur laquelle elle est assise.", true),
        o("De trop s'appuyer sur la physique.", "La solution sceptique ne s'appuie pas sur la physique."),
        o("D'admettre un langage privé.", "La solution sceptique l'exclut au contraire."),
        o("D'être une exégèse trop fidèle de Wittgenstein.", "On lui reproche plutôt l'inverse, mais ce n'est pas l'objection de Boghossian."),
      ],
    },
    {
      id: "d38",
      niveau: 4,
      notions: ["externalisme"],
      type: "qcm",
      question: "Pourquoi Fodor maintient-il un contenu « étroit » malgré la Terre jumelle ?",
      options: [
        o("Parce que la psychologie doit expliquer ce qu'Oscar et son jumeau font de la même manière, et qu'il faut pour cela un contenu qu'ils partagent, qui ne fixe la référence qu'une fois le milieu donné.", "Le contenu large diffère entre eux ; le contenu étroit, commun, sert à expliquer le comportement.", true),
        o("Parce qu'il pense que XYZ est de l'eau.", "La question n'est pas là : Fodor peut accorder la différence de référence."),
        o("Parce qu'il nie toute différence entre Oscar et son jumeau.", "Il accorde la différence de référence, et cherche ce qui reste commun."),
        o("Parce qu'il rejette la notion de contenu.", "Il en ajoute une, au contraire."),
      ],
    },
    {
      id: "d39",
      niveau: 4,
      notions: ["modeles"],
      type: "qcm",
      question: "Putnam répond aux théories causales de la référence qu'elles ne sont que « plus de théorie ». Pourquoi Lewis juge-t-il que son magnétisme de la référence échappe à cette réplique ?",
      options: [
        o("Parce que ce n'est pas une phrase de plus qu'on pourrait réinterpréter, mais une contrainte que le monde impose : certaines classes de choses sont objectivement plus naturelles que d'autres.", "La naturalité n'est pas ajoutée à la théorie ; elle sélectionne parmi les interprétations celles qui comptent.", true),
        o("Parce qu'il démontre que le théorème de Löwenheim-Skolem est faux.", "Le théorème est vrai ; Lewis n'en conteste pas la logique."),
        o("Parce qu'il admet que la référence est indéterminée.", "Il veut au contraire montrer qu'elle est déterminée."),
        o("Parce que la naturalité est une convention de la communauté.", "Pour Lewis, elle est objective, non conventionnelle."),
      ],
    },
    {
      id: "d40",
      niveau: 4,
      notions: ["realisme-interne"],
      type: "qcm",
      question: "Un mémoire range Putnam, avec Kant et Dummett, parmi les « conceptualistes » qui réduisent les catégories de l'être à celles de la pensée. Qu'en penser ?",
      options: [
        o("C'est une simplification : Putnam se dit réaliste, admet des faits indépendants de nous à l'intérieur d'un schème, et son argument porte sur la référence et la vérité, non sur une réduction des catégories.", "Le réalisme interne n'est pas un idéalisme kantien, et l'antiréalisme de Dummett porte sur la théorie du sens.", true),
        o("C'est exact : Putnam est un idéaliste kantien.", "Putnam refuse ce rapprochement et se dit réaliste."),
        o("C'est exact : Putnam nie l'existence du monde extérieur.", "Il ne nie pas l'existence du monde ; il conteste le point de vue de l'œil de Dieu."),
        o("C'est faux, car Putnam est un réaliste métaphysique.", "Il a combattu le réalisme métaphysique à partir de 1976."),
      ],
    },
    // ── niveau 5
    {
      id: "d41",
      niveau: 5,
      notions: ["retour"],
      type: "qcm",
      question: "Lequel de ces énoncés décrit MAL la contribution des trois auteurs au retour de la métaphysique ?",
      options: [
        o("Davidson admet les faits comme ce qui rend vraies les phrases.", "C'est faux : Davidson refuse les faits (argument de la fronde) et admet des événements.", true),
        o("Kripke rend à la nécessité un statut métaphysique, distinct de l'a priori et de l'analytique.", "C'est exact : les trois distinctions se séparent."),
        o("Putnam fait du réalisme une question : qu'est-ce qui fixe la référence ?", "C'est exact : l'argument des modèles l'oblige à le dire."),
        o("Davidson lit l'ontologie dans la forme logique de la meilleure théorie de la vérité.", "C'est exact : c'est la méthode de la vérité en métaphysique."),
      ],
    },
    {
      id: "d42",
      niveau: 5,
      notions: ["retour"],
      type: "vraifaux",
      affirmation: "Pour Dummett, être réaliste au sujet d'un domaine, c'est admettre que ses énoncés sont vrais ou faux indépendamment de nos moyens de le savoir, c'est-à-dire admettre la bivalence.",
      juste: true,
      pourquoi: "L'antiréaliste refuse la bivalence pour ce domaine et adopte une logique intuitionniste. Mulligan appelle « propositionnalisme » ce geste qui traduit un choix métaphysique en propriétés logiques des propositions.",
    },
    {
      id: "d43",
      niveau: 5,
      notions: ["tournant"],
      type: "qcm",
      question: "Pourquoi peut-on dire qu'avec Davidson, Kripke et Putnam le « tournant linguistique » se retourne ?",
      options: [
        o("Parce qu'en analysant le langage avec précision (forme logique, référence, rigidité), ils retrouvent des questions sur le monde : événements, essences, réalisme.", "Le langage reste le point de départ ; il ramène à la métaphysique au lieu de l'éliminer.", true),
        o("Parce qu'ils abandonnent l'étude du langage.", "Ils l'étudient au contraire de très près ; c'est cette étude qui les mène au monde."),
        o("Parce qu'ils reviennent au positivisme logique.", "Ils rouvrent des questions que le positivisme avait déclarées vides."),
        o("Parce qu'ils adoptent la phénoménologie.", "Leur méthode reste analytique : logique, sémantique, arguments."),
      ],
    },
    {
      id: "d44",
      niveau: 5,
      notions: ["especes"],
      type: "qcm",
      question: "Pourquoi Kripke soutient-il qu'aucune situation possible n'est correctement décrite comme une situation où il y aurait eu des licornes ?",
      options: [
        o("Parce que « licorne » ne désigne aucune espèce réelle : faute d'espèce à laquelle rattacher le mot, rien ne permet de dire quels animaux possibles seraient des licornes.", "Les termes d'espèces désignent une nature réelle ; sans nature désignée, le mot ne détermine pas de cas possibles.", true),
        o("Parce que les licornes sont contradictoires.", "Kripke n'invoque pas de contradiction : un animal ressemblant aux licornes de la légende est concevable."),
        o("Parce que tout ce qui n'existe pas est impossible.", "Kripke admet bien des possibles non réalisés ; la thèse tient au fonctionnement des termes d'espèces."),
        o("Parce que les licornes existent réellement.", "La thèse part au contraire de leur inexistence."),
      ],
    },
    {
      id: "d45",
      niveau: 5,
      notions: ["monisme-anomal"],
      type: "qcm",
      question: "Quel rôle l'ontologie des événements joue-t-elle dans le monisme anomal ?",
      options: [
        o("Les événements sont des particuliers qui admettent plusieurs descriptions : un même événement peut être décrit comme une croyance et comme un processus neuronal.", "C'est ce qui permet l'identité des occurrences sans réduction des types : un seul événement, deux vocabulaires.", true),
        o("Les événements mentaux sont d'une autre substance que les événements physiques.", "Ce serait un dualisme ; Davidson identifie chaque événement mental à un événement physique."),
        o("Les événements sont des types, non des particuliers.", "Pour Davidson, ce sont des particuliers datés et situés."),
        o("Les événements n'ont qu'une seule description vraie.", "S'il en était ainsi, l'identité d'un événement mental et d'un événement physique serait impossible."),
      ],
    },
    {
      id: "d46",
      niveau: 5,
      notions: ["modeles"],
      type: "qcm",
      question: "Que montrent, ensemble, l'interprétation voulue et l'interprétation permutée de la petite langue de Putnam ?",
      options: [
        o("Que la vérité de toutes les phrases d'une théorie ne suffit pas à fixer ce que ses mots désignent.", "Les deux structures rendent vraies les mêmes phrases en associant aux mots des choses différentes.", true),
        o("Que les chats sont des cerises.", "La permutation change ce que les mots désignent, non ce que sont les choses."),
        o("Que la logique du premier ordre est incohérente.", "Les deux structures sont des modèles parfaitement cohérents."),
        o("Que toute phrase est vraie.", "Certaines phrases sont fausses dans les deux structures ; la permutation conserve les valeurs de vérité, elle ne les rend pas toutes vraies."),
      ],
    },
    {
      id: "d47",
      niveau: 5,
      notions: ["realisme-interne"],
      type: "qcm",
      question: "Carnap compte trois objets là où le logicien polonais en compte sept. Que montre la comparaison des deux structures ?",
      options: [
        o("Que le désaccord porte sur le domaine du quantificateur, c'est-à-dire sur l'emploi du mot « objet », et non sur un fait que l'un verrait et l'autre non.", "C'est la relativité conceptuelle de Putnam, que reprend la métaontologie de Hirsch.", true),
        o("Que l'un des deux se trompe sur le nombre des atomes.", "Ils s'accordent sur les trois individus ; ils divergent sur les sommes."),
        o("Que la méréologie est incohérente.", "La structure du logicien polonais est un modèle cohérent de la méréologie."),
        o("Que le monde contient en réalité dix objets.", "Aucun des deux schèmes ne donne ce nombre ; et pour Putnam la question n'a pas de réponse hors d'un schème."),
      ],
    },
  ],
};
