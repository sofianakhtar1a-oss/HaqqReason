import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const justifier: Chapitre = {
  id: "justifier",
  titre: "Justifier une thèse : de la preuve à la démonstration dialectique",
  resume:
    "Le problème de la justification : le trilemme d'Agrippa et de Münchhausen, la finitude et son dilemme. Ce que la déduction apporte et ne peut pas apporter ; preuve directe et indirecte, contraires et contradictoires. La preuve réflexive et le critère de présupposition (rétorsion). La démonstration dialectique de S. Panis : objection, réplique, problème, critère de préférence, processus d'apprentissage ; ce qu'elle établit (vrai, valide, vraisemblable), son traitement des raisonnements risqués, sa filiation avec la dialectique d'Aristote, ses limites et ses écueils.",
  notions: [
    { id: "trilemme", nom: "Le trilemme d'Agrippa et de Münchhausen" },
    { id: "finitude", nom: "Finitude cognitive, ce que le trilemme n'établit pas, dilemme de la finitude" },
    { id: "deduction", nom: "La déduction : régression, contenu explicite, fonctions résiduelles" },
    { id: "directe-indirecte", nom: "Preuve directe (ostensive) et preuve indirecte (apagogique)" },
    { id: "contraires", nom: "Contradictoires et contraires dans la preuve indirecte" },
    { id: "autocontradiction", nom: "Les types d'autocontradiction" },
    { id: "presupposition", nom: "Le critère de présupposition et la rétorsion" },
    { id: "reflexive", nom: "La preuve réflexive : portée, limites, autofondation et pétition de principe" },
    { id: "objection", nom: "Objection, réplique, problème, résolution d'un problème" },
    { id: "exclusion", nom: "Ce qu'une prédication exclut : positions concurrentes, indépendance, locutions atténuantes" },
    { id: "preference", nom: "Le critère de préférence et ses propriétés" },
    { id: "apprentissage", nom: "Processus d'apprentissage, indécidabilité, statut provisoire du meilleur" },
    { id: "demonstration", nom: "La démonstration dialectique (ou comparative) : définition et statut" },
    { id: "risques", nom: "Les raisonnements risqués justifiés par comparaison" },
    { id: "vrai-valide", nom: "Vrai, valide, vraisemblable" },
    { id: "aristote", nom: "Démonstration dialectique et dialectique d'Aristote" },
    { id: "face-deduction", nom: "La démonstration dialectique face à la déduction : apagogie, complémentarité, hiérarchie d'Aristote" },
    { id: "limites", nom: "Limites du critère et de la procédure ; justifier n'est pas choisir" },
    { id: "ecueils", nom: "Entre absolutisme et relativisme : renonciation, auto-validation, fondement ultime" },
  ],
  sections: [
    {
      id: "trilemme",
      titre: "Le problème : jusqu'où une justification peut-elle remonter ?",
      blocs: [
        {
          b: "p",
          t: "Tu as une thèse, tu avances des raisons. Mais ces raisons sont elles-mêmes des propositions : rien n'empêche de demander ce qui les justifie à leur tour. Les chapitres « Construire un argument » et « Évaluer un argument » apprennent à choisir ses raisons et à juger leur acceptabilité, leur pertinence et leur suffisance. Celui-ci pose la question de principe qu'ils laissent ouverte : **y a-t-il un terme à la justification, et si non, que vaut une justification qui n'en a pas ?** La réponse commande ce que l'on peut raisonnablement prétendre quand on soutient une thèse.",
        },
        {
          b: "h",
          t: "Le chapitre en trois idées",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. On ne peut pas tout prouver", t: "Chaque raison demande à son tour une raison : un enfant qui répète « pourquoi ? » finit toujours par te laisser sans réponse. On ne remonte donc jamais à une preuve absolue : c'est le trilemme." },
            { titre: "2. Déduire et réfuter aident, sans suffire", t: "La déduction rend un raisonnement clair et vérifiable ; l'autoréfutation écarte les thèses qui se détruisent elles-mêmes. Aucune des deux ne dit laquelle de plusieurs réponses sensées est la bonne." },
            { titre: "3. On compare les réponses rivales", t: "Justifier, en pratique, c'est montrer que ta thèse s'en sort mieux que les autres réponses connues à la même question. Le garagiste qui cherche une panne ne prouve rien d'absolu : il retient l'explication qui rend compte de tout ce qu'on observe, mieux que les autres. Le résultat est solide, mais provisoire." },
          ],
        },
        {
          b: "def",
          titre: "justifier, fonder, fonder de façon absolue",
          t: [
            "**Justifier** une thèse, c'est montrer qu'elle satisfait ce à quoi elle prétend (voir « De la question à la thèse » dans « Construire un argument »). On dit aussi prouver, démontrer, établir.",
            "**Fonder de façon absolue** une thèse, c'est la justifier de telle sorte qu'aucune révision future ne soit concevable : la justification serait elle-même hors de toute remise en cause. C'est l'ambition d'une **fondation** ou d'une preuve ultime. Elle est plus forte que la simple justification, qui peut rester révisable.",
          ],
        },
        {
          b: "histoire",
          titre: "d'Agrippa à Albert",
          t: [
            "Les sceptiques pyrrhoniens de l'Antiquité avaient rassemblé des **modes** : des schémas d'objection qui, appliqués à n'importe quelle affirmation, conduisent à suspendre son jugement. Sextus Empiricus (fin du IIᵉ siècle de notre ère) en présente cinq, attribués à un certain Agrippa (dates incertaines), dans ses *Esquisses pyrrhoniennes* (livre I) : le **désaccord** (les opinions se partagent sur tout), la **régression à l'infini**, la **relativité** (tout dépend du point de vue de celui qui juge), l'**hypothèse** (on s'arrête arbitrairement sur un principe posé) et le **diallèle**, c'est-à-dire le raisonnement circulaire.",
            "Au XIXᵉ siècle, Jakob Friedrich Fries avait déjà formulé un trilemme (dogmatisme, régression à l'infini, psychologisme, c'est-à-dire recours à l'expérience perceptive), que Karl Popper discute dans *La logique de la découverte scientifique* (1934). En 1968, dans son *Traktat über kritische Vernunft*, le philosophe allemand Hans Albert ramène l'ensemble à **trois** issues, qu'il baptise **trilemme de Münchhausen** : l'image est celle du baron de la légende qui se tire lui-même du marais en se tirant par les cheveux. Il juge que le désaccord et la relativité sont superflus : les trois autres modes suffisent.",
          ],
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. La régression à l'infini",
              t: "Chaque justification a besoin d'être justifiée, et ainsi de suite : on ne finit jamais. Ce n'est pas une impasse de fait (le temps manque), mais de principe : aucune justification n'est achevée tant que la suivante n'est pas donnée. C'est le « pourquoi ? » de l'enfant, répété à chaque réponse.",
            },
            {
              titre: "2. Le cercle (le diallèle)",
              t: "On justifie la thèse par une raison, qui se justifie par une autre… qui s'appuie finalement sur la thèse. Celle-ci se soutient elle-même. La conclusion est présupposée dans les prémisses : on parle de cercle vicieux quand la raison invoquée n'a de force que si la thèse est déjà admise.",
            },
            {
              titre: "3. L'arrêt dogmatique",
              t: "On interrompt la chaîne en décrétant qu'une proposition n'a pas besoin de justification : un axiome, une évidence, une autorité, le sens commun. La chaîne s'arrête, mais le point d'arrêt est choisi sans raison : sa valeur est affirmée, non établie.",
            },
          ],
        },
        {
          b: "argument",
          premisses: ["r ∨ (c ∨ d)", "r → ¬f", "c → ¬f", "d → ¬f"],
          conclusion: "¬f",
          legende: "Le trilemme en forme de dilemme à trois branches : $r$ (la justification régresse sans fin), $c$ (elle tourne en cercle), $d$ (elle s'arrête sur un principe admis sans justification) ; $f$ (on dispose d'une fondation absolue). L'argument est valide. Reste à savoir si les quatre prémisses sont vraies : la première (la liste est-elle exhaustive ?) et les trois conditionnelles (chaque issue interdit-elle vraiment la fondation ?) peuvent être contestées. On y revient plus bas.",
        },
        {
          b: "ex",
          titre: "les trois issues sur un cas",
          t: [
            "« Pourquoi faut-il accepter ce journal ? — Parce qu'il est fiable. — Pourquoi est-il fiable ? — Parce qu'il vérifie ses sources. — Comment sait-on qu'il les vérifie ? — Parce qu'il le dit. » La dernière réponse ferme un **cercle** : le journal se garantit lui-même.",
            "« … — Parce que c'est évident. » On a fait un **arrêt dogmatique**, ici par l'évidence. Elle ne vaut pas garantie : l'idée que deux personnes nées le même jour auront exactement le même âge dix ans plus tard, d'où que l'on se place, paraissait évidente ; la relativité restreinte l'a démentie (c'est le cas des jumeaux dont l'un voyage à grande vitesse).",
            "« … — Et pourquoi cela ? — Parce que… » Si l'on continue à fournir une raison à chaque question, c'est la **régression**.",
          ],
        },
        {
          b: "piege",
          titre: "même « 2 + 2 = 4 » ?",
          t: [
            "On objecte au faillibilisme qu'il existe des vérités sûres : 2 + 2 = 4. Panis le discute : l'évidence vacille dès qu'on applique la formule à des choses. Deux litres d'eau et deux litres d'alcool mêlés donnent un peu moins de quatre litres de mélange ; de l'eau à 20 °C versée dans de l'eau à 20 °C reste à 20 °C ; deux gouttes qui se touchent n'en font qu'une.",
            "Ces cas ne réfutent pas l'arithmétique : ils montrent qu'**une opération physique** (mêler, verser, réunir) **n'est pas toujours une addition**. Ce qui est faillible, c'est le jugement qui applique la règle à un cas ; d'où la formule prudente de Panis : « dans l'arithmétique, 2 + 2 = 4 ». Il ajoute, en invoquant Gödel, que l'arithmétique n'est pas « absolument irréfutable » ; on dira plus exactement qu'elle ne démontre pas sa propre cohérence par ses seuls moyens (voir plus bas la remarque « une troisième limite »). Cela ne rend pas 2 + 2 = 4 douteux : cela montre que même le plus sûr repose sur un système dont la déduction seule ne garantit pas les fondements. Pour d'autres évidences renversées, à commencer par la géométrie d'Euclide, voir « Faillibilisme et histoire des réfutations », section « Les évidences du sens commun renversées », du domaine « Philosophie des sciences » (espace « Philosophie »).",
          ],
        },
        {
          b: "piege",
          titre: "le trilemme ne dit pas qu'on ne peut rien justifier",
          t: "Le trilemme vise la **fondation absolue** : une justification qui serait à l'abri de toute remise en cause. Il ne dit pas qu'une raison ne vaut rien, ni qu'on n'a pas le droit d'avoir des raisons, ni qu'une thèse bien soutenue ne l'emporte pas sur une thèse mal soutenue. Conclure « on ne peut rien prouver, donc toutes les positions se valent » est un glissement : voir plus bas ce qu'il faut penser du relativisme. Pour l'abus inverse, qui consiste à exiger indéfiniment une preuve de chaque prémisse, voir « Prouve-moi cela, et cela, et encore cela… » dans « Réfuter et répondre aux objections ».",
        },
        {
          b: "h",
          t: "Ce que le trilemme établit : la finitude",
        },
        {
          b: "def",
          titre: "finitude cognitive",
          t: "Si aucune fondation absolue n'est possible, toute proposition est **faillible** : elle peut être réfutée un jour, ou l'est déjà sans qu'on le sache. On dit alors que nos connaissances sont **cognitivement finies**. Le **faillibilisme** est la doctrine selon laquelle toute proposition peut se révéler fausse. Pour S. Panis, qui part de ce constat dans sa thèse *La démonstration dialectique* (2007), le trilemme est précisément la justification rationnelle de la finitude.",
        },
        {
          b: "rem",
          titre: "ce chapitre et la philosophie de la connaissance",
          t: "Les trois issues du trilemme correspondent, dans l'histoire de la théorie de la connaissance, à trois grandes familles de réponses (chacune choisit l'issue qu'elle juge supportable). La philosophie de la connaissance les étudie pour elles-mêmes et les compare. Ici, on n'en retient que ce dont l'argumentation a besoin : ce que l'on peut prétendre quand on justifie une thèse, et comment le faire au mieux. Pour le reste, voir dans le domaine « Théorie de la connaissance » (espace « Philosophie ») les chapitres « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve », « Finitude cognitive et faillibilisme » et « La démonstration dialectique et la rationalité » ; dans le domaine « Philosophie des sciences », « Faillibilisme et histoire des réfutations » et « Progrès, vérisimilitude et démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Ce que le trilemme n'établit pas",
        },
        {
          b: "p",
          t: "Panis, qui accepte la conclusion de la finitude, conteste pourtant la force des trois branches. C'est un bon exercice : une argumentation sceptique est elle-même un argument qui se critique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**L'exhaustivité n'est pas démontrée.** Le trilemme affirme qu'il n'y a pas de sortie de la régression en dehors du dogme et du cercle. Il le suppose. Il existe peut-être d'autres voies qu'on ignore encore.",
            "**Tout arrêt n'est pas forcément dogmatique.** Le trilemme dit que s'arrêter, c'est poser sans justification. Or certaines choses s'imposent sans qu'on leur demande rien : Panis cite la douleur, dont l'existence n'a pas besoin d'être justifiée à celui qui la ressent. (L'exemple est discuté : on peut soutenir qu'un *jugement* sur la douleur, lui, se justifie.)",
            "**Tout cercle n'est pas vicieux.** Certaines procédures peuvent se fonder elles-mêmes sans enfreindre les principes de la logique. Pis : quand on cherche à justifier une procédure de preuve qui se veut fondamentale (qui s'applique à tout), un cercle est inévitable : ne pas l'employer pour se prouver, ce serait contredire sa propre prétention d'être fondamentale. Le trilemme est alors moins un nœud d'impasses qu'un **indice** pour reconnaître ou construire une telle procédure.",
          ],
        },
        {
          b: "p",
          t: "Ces trois réserves ne rétablissent pas la fondation absolue ; elles montrent seulement que le trilemme, tel quel, ne suffit pas à fermer la discussion. Elles préparent la suite du chapitre : la **preuve réflexive** (une réfutation qui s'appuie sur la thèse elle-même, voir la troisième section) et la **démonstration dialectique** (qui assume le cercle sur son propre critère).",
        },
        {
          b: "h",
          t: "Le dilemme de la finitude",
        },
        {
          b: "p",
          t: "Admettre la finitude soulève aussitôt une difficulté. La thèse « toute proposition est finie » est une proposition : elle doit donc s'appliquer à elle-même. Deux cas.",
        },
        {
          b: "argument",
          premisses: ["p ∨ ¬p", "p → r", "¬p → r"],
          conclusion: "r",
          legende: "Ici $p$ : « la thèse de la finitude est elle-même absolument fondée » ; $r$ : « la thèse de la finitude est inconsistante ». Si $p$, elle contredit son contenu (toute proposition est finie, donc elle aussi) ; si $¬p$, elle n'est qu'une hypothèse, ce qui contredit la prétention à la validité que toute thèse émet. Dans les deux cas elle est inconsistante : c'est le **dilemme de la finitude**. La forme est valide ; tout se joue dans la définition de « finie ».",
        },
        {
          b: "p",
          t: "Panis répond que la contradiction ne naît que d'un concept **trop étroit** de la finitude : celui où « finie » veut dire « simplement hypothétique, donc équivalente à toute autre ». Si c'était le cas, la théorie du phlogistique et la mécanique quantique, toutes deux non absolument fondées, auraient la même valeur, ce que personne n'admet. Avec un concept de finitude qui reconnaît entre propositions finies des **différences de valeur** (certaines sont meilleures que d'autres), la thèse peut s'appliquer à elle-même sans se détruire. La démonstration dialectique est précisément la procédure qui fournit cette différence.",
        },
        {
          b: "p",
          t: "Reste un dernier piège. Pour éviter le dilemme, on pourrait **suspendre** tout jugement sur le statut des propositions. Mais cette suspension prétend elle aussi à une validité (celle de ne pas être une simple hypothèse) : elle se contredit à son tour. Le sceptique a donc trois options inconfortables : admettre la finitude au risque de l'autocontradiction, rester sur la prétention à l'universalité au risque du dogmatisme, ou se taire au risque de se contredire encore. Toute la suite cherche à sortir de cette impasse.",
        },
        {
          b: "rem",
          titre: "le plan de la résolution",
          t: "La méthode de Panis est elle-même comparative. D'abord, examiner les procédures qui prétendent échapper au trilemme (la déduction, la preuve réflexive, mais aussi la discussion rationnelle et les sensations) et voir si elles fondent de façon absolue ; ensuite, si aucune n'y parvient, définir une finitude qui supporte l'autoapplication ; enfin, limiter la prétention à l'universalité en la remplaçant par une prétention plus modeste. Ce chapitre suit cet ordre pour la déduction et la preuve réflexive, puis expose la solution.",
        },
      ],
    },
    {
      id: "deduction",
      titre: "La déduction : ce qu'elle apporte à la justification, ce qu'elle ne peut pas apporter",
      blocs: [
        {
          b: "p",
          t: "La déduction est la candidate naturelle au titre de preuve : si les prémisses sont vraies et le raisonnement valide, la conclusion l'est. Qu'a-t-elle à offrir devant le trilemme ? Le chapitre « Raisonner, argumenter, valider » (logique propositionnelle) définit la validité ; on cherche ici si elle suffit à **fonder**.",
        },
        {
          b: "def",
          titre: "logique déductive, raisonnement déductif",
          t: [
            "La **logique déductive** est la discipline qui établit les règles d'inférence valides, à partir des principes d'identité, de non-contradiction et du tiers exclu et des exigences d'inclusion de la conclusion dans les prémisses.",
            "Le **raisonnement déductif** (ou **démarche déductive**) est la procédure de preuve qui s'en sert pour fonder une proposition. On l'appelle **hypothético-déductive** quand ses points de départ sont des hypothèses ou des axiomes. Aristote en donne la définition la plus générale dans les *Premiers analytiques* (I, 1, 24b18-20) : certaines choses étant posées, quelque chose d'autre en résulte nécessairement par le seul fait qu'elles sont posées.",
          ],
        },
        {
          b: "h",
          t: "Pourquoi la déduction a paru la preuve par excellence",
        },
        {
          b: "p",
          t: "L'histoire de la logique fait de la déduction le modèle de la démonstration (voir « La déduction est-elle toute la logique ? Toulmin, Blanché, Panis » dans « La structure d'un argument », pour l'histoire du *more geometrico*). Trois raisons expliquent ce privilège.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La nécessité", t: "Le lien entre prémisses et conclusion est objectif : il ne dépend ni du goût ni de la contingence. Qui accepte les prémisses ne peut pas refuser la conclusion sans se contredire." },
            { titre: "La transmission de la valeur", t: "La conclusion est déjà contenue ou présupposée dans les prémisses : leur valeur, la vérité, passe donc à la conclusion. C'est ce qui rend un argument valide « sûr »." },
            { titre: "L'homogénéité", t: "Toutes les propositions reçoivent la même sorte de valeur (vraies ou fausses) et le schéma est simple : des prémisses, des règles, une conclusion. Aucune pesée délicate, aucune comparaison de degrés." },
          ],
        },
        {
          b: "rem",
          titre: "le prestige des mathématiques",
          t: "Toulmin (*The Uses of Argument*, 1958 ; trad. fr. *Les usages de l'argumentation*, PUF, 1993) attribue l'attrait de l'idéal « analytique » au prestige des mathématiques : Platon, qui dirigeait une école de géomètres, aurait trouvé dans la preuve géométrique un modèle digne de toutes les sciences, et les *Éléments* d'Euclide sont devenus le patron de la théorie scientifique. La déduction a ainsi acquis un statut qui dépasse ce qu'elle démontre réellement, comme on va le voir.",
        },
        {
          b: "h",
          t: "Première limite : elle ne voit que l'explicite",
        },
        {
          b: "p",
          t: "Les règles de déduction opèrent sur ce qui a été explicitement posé. Une logique entièrement symbolique va plus loin encore : elle produit des énoncés valides par pure combinaison de signes, sans rien savoir de leur sens. Elle ne voit donc pas ce que Panis appelle les **prétentions implicites à la validité** de l'acte d'asserter (prétendre dire vrai, être intelligible, être sincère, voir « prétentions propres et prétentions fondamentales » dans « Construire un argument »).",
        },
        {
          b: "rem",
          titre: "l'exemple des énoncés qui se défont eux-mêmes",
          t: "Le principe de non-contradiction interdit « Ceci est $p$ et n'est pas $p$ ». Panis fait remarquer qu'il interdit mal des énoncés comme « Cet énoncé est faux », « Je ne parle pas un mot de français » ou « Ignore cette phrase » : leur contradiction ne tient pas aux mots écrits, mais à des propositions implicites. C'est une lecture de Panis, non un théorème : la logique contemporaine traite le Menteur par la hiérarchie des langages (voir « Le Menteur et ses variantes » et « Tarski et la hiérarchie des langages » dans la logique « Paradoxes et vérité »). Panis y voit une autre limite : cette hiérarchie met un énoncé d'une troisième sorte (incorrect) dans une logique qui ne connaît que le vrai et le faux, et elle empêche de dire en toute généralité que *toute* proposition prétend à la validité.",
        },
        {
          b: "h",
          t: "Deuxième limite : elle ne ferme pas la régression",
        },
        {
          b: "p",
          t: "Si la déduction fondait de façon irréfutable, elle devrait aussi établir la vérité de ses prémisses. Voici l'argument de Panis, puis ce qu'il faut en garder.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une déduction ne fonde sa conclusion que si ses prémisses sont établies.",
            "Pour établir les prémisses, il faut une autre déduction, qui a elle-même des prémisses, et ainsi de suite : on régresse.",
            "On ne peut pas fermer la régression par un cercle : une déduction ne regarde que le contenu explicite, et un cercle permettrait de « démontrer » n'importe quelle thèse, y compris une thèse et sa négation.",
            "Donc la déduction ne fonde pas de façon absolue. Elle s'arrête sur des **indémontrables** : les principes de la déduction (qui ne peuvent être démontrés sans être déjà présupposés) et, dans un système, des axiomes ou postulats, tenus pour de simples hypothèses.",
          ],
        },
        {
          b: "argument",
          premisses: ["p"],
          conclusion: "p",
          legende: "Correction de l'étape 3. Ce raisonnement circulaire est **valide** : il n'y a aucune règle de la logique qui l'interdise. Ce qu'il perd n'est pas la validité, c'est toute **valeur de justification** : on peut ainsi « prouver » $p$ à partir de $p$ comme on « prouverait » $¬p$ à partir de $¬p$. Le cercle est donc proscrit par une exigence **épistémique** (une conclusion ne peut pas être sa propre raison), et non par une règle logique.",
        },
        {
          b: "p",
          t: "Reste donc l'arrêt dogmatique, tempéré : en déduction, les points de départ sont posés comme des **hypothèses**, d'où l'adjectif hypothético-déductif. Conséquence : une déduction ne produit que des propositions du type « si les axiomes sont acceptés, alors telle conclusion ». Elle ne dit pas si l'on doit accepter les axiomes, ni même, d'après Panis, si l'on doit préférer cette position à ses rivales. Quant aux principes de la déduction eux-mêmes, elle ne peut les démontrer sans cercle : du point de vue de la déduction seule, ils demeurent des hypothèses, même si l'on voit mal comment les contester sans se contredire (voir « La preuve réflexive et le critère de présupposition », plus bas).",
        },
        {
          b: "rem",
          titre: "une troisième limite : la cohérence d'un système riche",
          t: "Même la cohérence interne d'un système hypothético-déductif ne se prouve pas toujours par la déduction seule : d'après le second théorème d'incomplétude de Gödel, un système cohérent, qui contient assez d'arithmétique et dont les axiomes sont énumérables par un calcul, ne démontre pas sa propre cohérence. Voir « Les théorèmes d'incomplétude » dans la logique « Métathéorie ». Panis y voit une raison de plus de ne pas confier à la déduction seule la justification.",
        },
        {
          b: "h",
          t: "Preuve directe, preuve indirecte",
        },
        {
          b: "def",
          titre: "preuve directe (ostensive) et preuve indirecte (apagogique)",
          t: [
            "Une **preuve directe** (ou **ostensive**) établit une proposition en la rattachant à des principes tenus pour vrais.",
            "Une **preuve indirecte** (ou **apagogique**, du grec *apagôgê*, « conduire loin de ») établit une proposition en concluant de la **fausseté de la proposition opposée** : on suppose l'opposée, et l'on montre qu'elle se rattache à des propositions fausses ou impossibles. On l'appelle aussi preuve par l'absurde. Kant distingue ainsi les deux dans sa *Logique* (1800, AK IX, 71) : prouver une vérité à partir de ses principes, c'est la preuve directe ; en conclure la vérité de la fausseté de la proposition opposée, c'est la preuve apagogique.",
          ],
        },
        {
          b: "piege",
          titre: "preuve indirecte et modus tollens ne sont pas synonymes",
          t: "On lit parfois que la preuve apagogique s'appelle, « dans le cadre du syllogisme », *modus tollens*. C'est une confusion. Le *modus tollens* (de $φ → ψ$ et $¬ψ$, conclure $¬φ$) est **un cas** de ce qu'on obtient en supposant $φ$ pour aboutir à l'absurde et en rejetant $φ$. La **réduction à l'absurde classique** va plus loin : de « supposer $¬φ$ mène à une contradiction », elle conclut $φ$, et pas seulement $¬¬φ$. Elle suppose pour cela la **double négation** ($¬¬φ$ donne $φ$), que la logique intuitionniste refuse pour les conclusions positives (voir « Prouver, c'est construire » et « La déduction naturelle intuitionniste » dans la logique « Logique intuitionniste »). Les techniques de rédaction sont dans « Raisonnements mathématiques » (logique des prédicats).",
        },
        {
          b: "preuve",
          premisses: ["p → ¬p"],
          conclusion: "¬p",
          lignes: [
            ["p → ¬p", 0, "hyp"],
            ["p", 1, "hyp"],
            ["¬p", 1, "impE", 1, 2],
            ["⊥", 1, "nonE", 2, 3],
            ["¬p", 0, "nonI", { de: 2, a: 4 }],
          ],
          legende: "Une thèse qui entraîne sa propre négation est fausse : on suppose $p$, on obtient $¬p$ puis $⊥$, et la règle de la négation conclut $¬p$. Cette preuve n'emploie que la règle d'introduction de la négation : elle est acceptée même par la logique intuitionniste. C'est la forme logique de toute **autoréfutation**.",
        },
        {
          b: "preuve",
          premisses: ["¬p → p"],
          conclusion: "p",
          lignes: [
            ["¬p → p", 0, "hyp"],
            ["¬p", 1, "hyp"],
            ["p", 1, "impE", 1, 2],
            ["⊥", 1, "nonE", 3, 2],
            ["p", 0, "raa", { de: 2, a: 4 }],
          ],
          legende: "L'autre forme, plus forte (la *consequentia mirabilis* de la tradition) : ce qui, supposé faux, se rend vrai, est vrai. La dernière étape est le raisonnement par l'absurde **classique** (règle RAA), qu'on ne peut pas remplacer par l'introduction de la négation : elle n'est pas valide en logique intuitionniste.",
        },
        {
          b: "rem",
          titre: "par l'absurde ou par l'impossible ?",
          t: "Dans une discussion, une preuve indirecte ne vaut que si l'adversaire reconnaît l'absurdité de la conséquence ; Aristote conseillait donc, en dialogue, de préférer la voie directe quand elle existe (*Topiques* VIII, 2). Panis distingue le raisonnement **par l'absurde**, où la conséquence contredit les présupposés de la thèse elle-même (aucun savoir certain n'est requis), du raisonnement **par l'impossible**, qui suppose connue l'impossibilité absolue de la conséquence. Le premier est le moyen de critique de qui n'a pas de savoir certain : c'est ainsi qu'Aristote défend le principe de non-contradiction, en écartant les positions qui le nient (*Métaphysique* Γ, 4). Le détail est dans « La dialectique d'Aristote : endoxe, problème, instruments », remarque « voie directe ou voie indirecte ? » et piège « absurde dialectique, impossible absolu » (logique « Syllogistique »).",
        },
        {
          b: "h",
          t: "Contraires, contradictoires : ne conclure que d'une vraie alternative",
        },
        {
          b: "p",
          t: "Une preuve indirecte exige une **alternative stricte** : « ou bien $φ$, ou bien non-$φ$ », de sorte que la fausseté de l'une garantisse la vérité de l'autre. Il faut donc que les deux propositions soient **contradictoires** (elles ne peuvent être ni vraies ni fausses ensemble), et non simplement **contraires** (elles ne peuvent être vraies ensemble, mais peuvent être fausses toutes deux). Kant le rappelle dans la *Logique* (AK IX, 71-72). Voir « Le carré logique et l'hexagone » dans la logique « Syllogistique ».",
        },
        {
          b: "piege",
          titre: "réfuter une contraire ne prouve pas l'autre",
          t: "« Tout cygne est blanc » et « aucun cygne n'est blanc » sont contraires : si l'on découvre un cygne noir, la première est réfutée ; la seconde ne l'est pas pour autant démontrée (il y a des cygnes blancs). Pour établir « il existe un cygne blanc », il faut réfuter la **contradictoire** de la seconde, « quelque cygne est blanc » étant la contradictoire de « aucun cygne n'est blanc ». Dans un débat, la faute se commet en posant un faux dilemme (« ou bien tout est ainsi, ou bien rien n'est ainsi ») : voir « Le dilemme et ses parades » dans « Réfuter et répondre aux objections ».",
        },
        {
          b: "ex",
          titre: "la lumière : corpuscules ou ondes ?",
          t: "En géométrie, entre deux théorèmes contradictoires, il n'y a pas de troisième ; en physique, deux hypothèses forment rarement une alternative aussi stricte. Quand Léon Foucault mesure en 1850 que la lumière va moins vite dans l'eau que dans l'air, on y voit la réfutation des corpuscules de Newton, donc la preuve des ondes. Pierre Duhem a fait remarquer que les deux hypothèses n'épuisaient pas les possibilités, et la physique quantique en a trouvé une troisième. Le détail est dans « Faillibilisme et histoire des réfutations », intertitre « Les limites logiques de l'expérience cruciale », du domaine « Philosophie des sciences » (espace « Philosophie »).",
        },
        {
          b: "p",
          t: "Même quand la preuve indirecte réussit, elle ne livre qu'un **résultat négatif** : elle établit « non-$P$ », savoir peu déterminé. Si l'on dispose d'une alternative positive « $P_1$ ou $P_2$ », la réfutation de l'une ne fonde l'autre que si l'alternative est elle-même justifiée : une disjonction douteuse reste douteuse, même après qu'on a réfuté l'un de ses membres.",
        },
        {
          b: "ex",
          titre: "un alibi ne désigne pas le coupable",
          t: "Un alibi solide prouve que l'accusé n'est **pas** le coupable ; il ne dit rien de qui l'est. De même, établir par réfutation que telle théorie physique est fausse n'enseigne pas laquelle est vraie. Le physicien Bernard d'Espagnat remarque dans le même esprit qu'expliquer la mécanique de Newton par les structures a priori de l'entendement (Kant) ne rend pas compte de la **forme quantitative** de la loi de gravitation : la preuve par les conditions de possibilité est peu féconde pour déterminer le contenu des lois.",
        },
        {
          b: "h",
          t: "Démontrer et expliquer : l'expédient de secours",
        },
        {
          b: "p",
          t: "Kant (*Critique de la raison pure*, « Discipline de la raison pure », A 789 / B 817) oppose la preuve directe, qui joint la **conviction** et la vue des **sources** de la vérité, à la preuve apagogique, qui produit de la **certitude**, non la **compréhension** de la manière dont la vérité tient à ses fondements. Il en fait un expédient de secours plutôt qu'une méthode qui satisfait toutes les exigences de la raison. D'où une distinction souvent invoquée : la preuve ostensive dit **pourquoi** c'est vrai (elle explique) ; la preuve indirecte dit seulement que ce ne peut être autrement. Panis y recourt pour noter que sa propre démonstration de la finitude est surtout apagogique (elle montre l'échec des tentatives de fondation absolue).",
        },
        {
          b: "ex",
          titre: "√2 est irrationnel : savoir que, comprendre pourquoi",
          t: "La démonstration par l'absurde (si √2 était une fraction irréductible, numérateur et dénominateur seraient pairs : contradiction) établit avec certitude que √2 n'est pas une fraction. Beaucoup jugent qu'elle ne dit pas **pourquoi** : elle réfute l'opposée sans exhiber la cause. L'exemple est classique mais discuté (on peut aussi donner des preuves directes plus explicatives, ou soutenir que l'explication n'est pas une exigence de la preuve).",
        },
        {
          b: "h",
          t: "Ce que la déduction fait malgré tout",
        },
        {
          b: "p",
          t: "Qu'elle ne fonde pas ne signifie pas qu'elle ne sert à rien. Panis dégage cinq fonctions **résiduelles** de la démarche hypothético-déductive, qu'il se propose d'ajouter à sa propre solution.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Expliciter", t: "Elle rend visible chaque présupposé et chaque étape, en laissant le moins d'implicite possible." },
            { titre: "Organiser", t: "Elle range les propositions selon un ordre prédéfini, celui des règles d'inférence : on passe de la **connaissance** (propositions admises mais dispersées) au **savoir** (organisation en système), sans que l'ordre soit pour autant fondé." },
            { titre: "Rendre traçable", t: "Le lecteur situe chaque argument et suit l'enchaînement. Leibniz (*Nouveaux essais*, IV, 17, § 4) compare le syllogisme à une lunette qui rend visible l'enchaînement des raisons, lunette qu'on peut aussi ôter." },
            { titre: "Axiomatiser", t: "Poser les axiomes met en lumière les présupposés indémontrés et, par contraste, les zones d'ombre d'une position. Ces zones sont relatives (une axiomatique peut démontrer ce qu'une autre posait), mais on peut les hiérarchiser : une axiomatique est meilleure quand elle laisse moins d'ombre avec moins d'axiomes." },
            { titre: "Faciliter la critique", t: "Un exposé qui suit une démarche prédéfinie s'offre à la révision d'un plus grand nombre de lecteurs. À l'inverse, un exposé en fragments juxtaposés s'immunise contre la critique : on peut même soupçonner son auteur de vouloir tromper." },
          ],
        },
        {
          b: "rem",
          titre: "deux fonctions de la démonstration",
          t: "Robert Blanché (*La logique et son histoire*) relève à propos de Bolzano qu'on avait confondu deux fonctions de la démonstration : **faire accepter** des vérités, et **faire ressortir l'organisation logique** d'un système de propositions. La déduction remplit surtout la seconde. C'est pourquoi les *Éléments* d'Euclide, qui obéissent à l'ordre déductif, sont un modèle d'**exposé scientifique**, à distinguer de la démonstration à proprement parler.",
        },
        {
          b: "retenir",
          titre: "la déduction devant la justification",
          t: [
            "Elle est nécessaire à l'exposé (clarté, traçabilité, critique) mais non suffisante à la justification : elle s'arrête sur des hypothèses et ne peut fonder ses propres principes sans cercle.",
            "Le cercle n'est pas invalide logiquement ; il est sans valeur de preuve.",
            "Preuve indirecte et *modus tollens* ne se confondent pas ; elle exige des contradictoires, non de simples contraires, et ne donne qu'un résultat négatif.",
            "La déduction ne sort donc pas seule du trilemme : il lui faut d'autres procédures.",
          ],
        },
      ],
    },
    {
      id: "reflexive",
      titre: "La preuve réflexive et le critère de présupposition",
      blocs: [
        {
          b: "p",
          t: "Une thèse peut parfois être réfutée **par elle seule**, sans qu'on cite aucune autre proposition : il suffit de montrer qu'elle se détruit en s'appliquant à elle-même ou à l'acte de l'avancer. Aristote pratique déjà ce geste dans la *Métaphysique* (livre Γ) contre celui qui nie le principe de non-contradiction : pour le nier, il doit dire quelque chose de déterminé, ce qui l'oblige à exclure son contraire. Le chapitre « Réfuter et répondre aux objections » en donne la tactique (la **rétorsion**) ; on en étudie ici le **statut** : que prouve-t-elle, et échappe-t-elle au trilemme ?",
        },
        {
          b: "h",
          t: "Les types d'autocontradiction",
        },
        {
          b: "def",
          titre: "autocontradiction",
          t: "Une proposition est **autocontradictoire** quand elle se contredit elle-même : par ses termes, par ce qu'elle fait en étant énoncée, ou par ce qu'elle dit d'elle-même ou de toute proposition. Panis en distingue quatre espèces (sa classification se veut suffisante, non exhaustive).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Sémantique",
              t: "Le sujet et le prédicat, ou plusieurs prédicats de la même proposition, s'opposent : « certains cygnes noirs ne sont pas des cygnes », « les cygnes sont blancs et non blancs ». Elle repose sur le seul contenu explicite : c'est la seule que la logique déductive manie bien.",
            },
            {
              titre: "Pragmatique (ou performative)",
              t: "Le contenu s'oppose à l'acte d'énonciation ou à l'intention de qui parle : « je ne parle aucun mot de français » (dit en français), « je ne prétends à aucune validité ». Apel et Hintikka en ont fait un outil, et le *cogito* se lit comme une impossibilité performative (douter qu'on pense, c'est penser). Elle est **contingente** quand elle tient aux traits du locuteur concret (on peut parler une autre langue), **transcendantale** quand elle invoque une condition nécessaire de toute énonciation (« je suis incapable de m'exprimer ») : le défaut est alors irrémédiable, d'où la force de ce type d'argument dans les preuves réflexives (Apel, fondation ultime ou *Letztbegründung*). Certaines contradictions performatives sont purement **subjectives** : pour qui juge « je suis un poète » prétentieux, l'énonciation contredit une modestie, ce qui n'a de force que relativement à la norme du locuteur.",
            },
            {
              titre: "Autoréférentielle",
              t: "Le contenu se supprime en se désignant lui-même : « cet énoncé est faux », « ignore ce signe », « ceci n'a pas de sens ». Elle est aussi une **autosuppression** : l'énoncé ne s'oppose pas seulement à deux éléments contraires, il se nie lui-même.",
            },
            {
              titre: "Dialectique",
              t: "Le contenu s'oppose aux **présupposés de toute proposition** : « le principe de non-contradiction est faux », « tout énoncé est faux », « il n'y a aucune prétention à la validité », « tout est hypothétique ». La contradiction n'apparaît que si l'on applique l'énoncé à lui-même (« tout est hypothétique » est-il hypothétique ?).",
            },
          ],
        },
        {
          b: "rem",
          titre: "recoupements et pièges",
          t: [
            "Une autocontradiction autoréférentielle peut se traduire en autocontradiction dialectique (« cette proposition ne prétend pas à la validité » ↔ « aucune proposition ne prétend à la validité »), mais pas toujours : « cette proposition n'est pas écrite en français » se réfute elle-même sans contredire un présupposé de toute proposition.",
            "Une autocontradiction conceptuelle (autoréférentielle ou dialectique), assumée par un locuteur, entraîne une contradiction performative. L'inverse est faux : celui qui dit à voix haute « je suis muet » contredit ce qu'il fait, mais son énoncé n'est pas en soi contradictoire ni opposé aux présupposés de toute proposition (parler n'est pas la condition de tout énoncé).",
            "**Seule la sémantique repose sur du contenu explicite.** Les autres exigent d'expliciter ce qu'on a laissé sous-entendu : l'acte d'énonciation (« je ne parle pas français »), ou un présupposé général (« aucune proposition ne prétend à la validité » suppose que toute proposition y prétend). Pour « cette proposition est fausse », il faut expliciter « toute proposition prétend à la validité » ; on retrouve alors l'oscillation du Menteur (voir « Le Menteur et ses variantes » dans la logique « Paradoxes et vérité »).",
            "**Se référer à soi n'est pas se contredire** : « cette proposition est vraie », « je parle français », « certaines propositions sont valides » sont réflexives et parfaitement consistantes.",
          ],
        },
        {
          b: "rem",
          titre: "l'ancêtre : les insolubles",
          t: "Les logiciens scolastiques avaient dressé des catalogues d'énoncés autocontradictoires (les *insolubilia*) sans les classer ; l'étude des autocontradictions autres que sémantiques est récente, et vient en partie de la découverte des théorèmes d'incomplétude de Gödel et du retour du scepticisme en philosophie. Pour les solutions médiévales au Menteur, voir « Les solutions arabes et médiévales » dans la logique « Paradoxes et vérité ».",
        },
        {
          b: "h",
          t: "Le critère de présupposition",
        },
        {
          b: "def",
          titre: "présupposition d'un acte, critère de présupposition",
          t: [
            "Un acte (affirmer, argumenter, questionner, douter) **présuppose** une proposition quand on ne peut l'accomplir sans y être engagé. Asserter, par exemple, présuppose qu'on prétend dire quelque chose de vrai, qu'on est intelligible, qu'on ne se contredit pas, et qu'on a quelque raison de ce qu'on dit.",
            "Le **critère de présupposition** est le test qui sépare les thèses tenables de celles qui se défont : *une thèse est réfutée par présupposition quand l'acte même de l'affirmer présuppose sa négation, ou une proposition qui lui est incompatible.* Il s'applique à la **thèse**, non à la personne : le reproche « toi-même, tu ne fais pas ce que tu dis » reste un *tu quoque* (voir « Réfuter et répondre aux objections »).",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Formule la thèse** avec précision : universelle (« toute proposition est… ») ou partielle ? C'est dans le premier cas que la rétorsion mord.",
            "**Dresse la liste de ce que l'acte de l'affirmer exige** : un locuteur, une langue, l'intelligibilité, la prétention à ce que ce soit juste, la non-contradiction, la possibilité de raisons.",
            "**Compare** : la thèse nie-t-elle l'une de ces exigences ? Si oui, laquelle ?",
            "**Contrôle la nécessité** : l'exigence niée est-elle indispensable à *toute* énonciation (alors l'autocontradiction est transcendantale ou dialectique : décisive), ou ne tient-elle qu'à ce locuteur (pragmatique contingente : la thèse peut se redire sans contradiction autrement) ?",
            "**Conclus avec mesure** : la thèse ne peut pas être soutenue sans se contredire. Cela ne prouve la vérité de la thèse contradictoire que si celle-ci est elle-même une présupposition nécessaire, et que l'alternative était stricte (voir « Contraires, contradictoires : ne conclure que d'une vraie alternative », plus haut).",
          ],
        },
        {
          b: "ex",
          titre: "trois thèses passées au crible",
          t: [
            "« **Aucune prétention à la validité n'est légitime.** » Elle est elle-même avancée avec la prétention d'être légitime : autocontradiction dialectique. Elle se défait. (Sur la renonciation à toute validité, voir « Entre absolutisme et relativisme » plus bas.)",
            "« **Je ne parle pas français.** » Dit en français, c'est une autocontradiction pragmatique, mais contingente : l'énoncé peut se dire sans contradiction dans une autre langue, et parler français n'est pas une condition de toute énonciation. L'argument ne démontre rien sur la langue.",
            "« **Je suis incapable de m'exprimer.** » Elle invoque la condition nécessaire de tout énoncé : autocontradiction pragmatique transcendantale. La rétorsion est décisive.",
          ],
        },
        {
          b: "h",
          t: "Pourquoi la preuve réflexive échappe au trilemme",
        },
        {
          b: "def",
          titre: "preuve réflexive",
          t: "La **preuve réflexive** est une preuve apagogique qui s'appuie sur une autocontradiction **non sémantique** (pragmatique, autoréférentielle ou dialectique), y compris l'**autofondation indirecte** (la procédure qui fonde ses propres principes en réfutant leurs opposés). Elle opère quand une proposition se prend elle-même pour objet : de là son nom.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une thèse autocontradictoire est réfutée par elle seule : on n'a besoin d'aucune autre proposition.",
            "On ne s'appuie donc ni sur d'autres propositions qu'il faudrait à leur tour justifier (pas de **régression**), ni sur une prémisse non prouvée posée par décret (pas d'**arrêt dogmatique**).",
            "Elle échappe ainsi à deux des trois branches du trilemme. Reste le cercle : voir plus bas ce qu'on peut en dire.",
          ],
        },
        {
          b: "p",
          t: "On objecte qu'elle présuppose arbitrairement la non-contradiction. Panis répond que la non-contradiction peut être fondée par la preuve réflexive elle-même, à la manière d'Aristote : celui qui la nie énonce quelque chose qui exclut son contraire, et se sert donc du principe qu'il rejette ; supposer la thèse « la non-contradiction est fausse » conduit à l'admettre. Hösle et Wandschneider ont tiré de ce type d'argument une fondation des principes d'identité, de non-contradiction et du tiers exclu, donc de tout ce qu'en dérivent les règles de la déduction. On remarque au passage que les autres types d'autocontradiction supposent la non-contradiction : c'est l'autocontradiction conceptuelle qui la fonde.",
        },
        {
          b: "rem",
          titre: "les paraconsistants répondent",
          t: "Le raisonnement suppose qu'accepter une contradiction oblige à tout accepter. Les logiques paraconsistantes (voir « L'explosion et son refus » et « Le dialethéisme » dans la logique « Logiques paraconsistantes ») refusent cette explosion : on peut, disent-elles, tenir certaines contradictions sans tenir n'importe quoi. Le dialethéiste ne se contredit donc pas obligatoirement en niant la validité universelle de la non-contradiction. La preuve réflexive ne l'atteint qu'à condition d'établir que cette négation exclut quelque chose de déterminé, ce qui se discute.",
        },
        {
          b: "h",
          t: "Ce qu'elle donne et ce qu'elle ne donne pas",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Un résultat surtout négatif",
              t: "Elle établit qu'une thèse est insoutenable. Elle ne prouve la thèse contradictoire que si l'alternative est stricte, et si la contradictoire est elle-même une présupposition nécessaire. Le savoir produit est peu déterminé.",
            },
            {
              titre: "La contradiction doit être effective",
              t: "Il faut montrer qu'elle est réellement là, non la supposer. Les autocontradictions contingentes ne comptent pas : elles réfutent un locuteur, pas une thèse.",
            },
            {
              titre: "La fausse alternative",
              t: "Hösle veut établir qu'il existe des propositions universelles en réfutant « toute proposition est hypothétique », en partant de « ou bien il existe des propositions universelles, ou bien toute proposition est hypothétique ». Panis conteste cette disjonction : renoncer à la thèse relativiste ne conduit pas forcément à des propositions universellement acceptables, ni renoncer à l'universalité au relativisme. Une troisième position est possible (celle de la démonstration dialectique). La preuve de Hösle établit l'inconsistance du relativisme radical, non la fondation absolue.",
            },
            {
              titre: "Une fécondité limitée",
              t: "Elle peut limiter ce qu'une théorie peut dire, non déterminer son contenu détaillé : on l'a vu avec la loi de gravitation.",
            },
          ],
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "q → ¬q"],
          conclusion: "p",
          legende: "L'argument de Hösle, en forme : $p$ « il existe des propositions universellement acceptables », $q$ « toute proposition est hypothétique ». Si $q$ entraîne sa négation, $q$ est fausse ; l'alternative donne alors $p$. La forme est valide ($q → ¬q$ donne $¬q$, comme dans la première preuve de la section précédente). La faiblesse est dans la première prémisse (voir « La fausse alternative »).",
        },
        {
          b: "h",
          t: "Autofondation dialectique et pétition de principe",
        },
        {
          b: "p",
          t: "Une preuve qui se fonde elle-même ne risque-t-elle pas le cercle vicieux, c'est-à-dire la **pétition de principe** (poser en prémisse ce qu'il fallait prouver) ? Hösle distingue l'**autofondation dialectique** de la pétition : dans la pétition, la thèse est supposée dans les prémisses, sans que rien ne contraigne l'interlocuteur à l'accorder ; dans l'autofondation, la thèse n'est pas posée, c'est l'acte de la **contester** qui la suppose. L'adversaire fournit la prémisse par sa propre pratique.",
        },
        {
          b: "piege",
          titre: "tout cercle ne vaut pas autofondation",
          t: "La différence ne tient pas à la forme (dans les deux cas, la thèse revient dans la preuve), mais à ce qui oblige à l'accepter. « Ce livre est vrai, car il le dit lui-même » est une pétition : rien n'oblige l'interlocuteur à tenir le livre pour fiable. « Je ne peux pas contester que j'ai des raisons, car je ne contesterais qu'en en donnant » est une autofondation : la contestation en fournit l'exemple. Si tu ne sais pas décider laquelle des deux tu emploies, le test est : **peut-on nier la thèse sans la présupposer ?**",
        },
        {
          b: "h",
          t: "Où l'emploie-t-on ?",
        },
        {
          b: "p",
          t: "Panis attribue à la preuve réflexive des usages dans plusieurs disciplines (la liste ci-dessous reprend ses exemples, dont la portée est discutée par les spécialistes).",
        },
        {
          b: "cartes",
          items: [
            { titre: "En physique", t: "L'autocontradiction pragmatique sert à rejeter des modèles incompatibles avec la présence d'observateurs (Panis y lit le principe anthropique faible : un univers vide de toute matière est écarté, parce que nous sommes là pour l'observer) et à borner ce que la mécanique quantique peut remettre en cause des catégories de pensée (Michel Bitbol)." },
            { titre: "En philosophie morale", t: "Karl-Otto Apel fonde son éthique de la discussion sur ce qu'on présuppose en argumentant : on ne peut contester la valeur d'une discussion sans en pratiquer une." },
            { titre: "En philosophie de la nature", t: "Hans Jonas défend une causalité de la subjectivité en montrant qu'une théorie strictement déterministe se détruirait elle-même, puisqu'elle ferait de l'acte de la proposer et de la juger un simple effet." },
            { titre: "En logique", t: "Hösle et Wandschneider tirent ainsi les principes de la déduction d'une réflexion sur ce qu'une théorie qui les contredirait supposerait." },
          ],
        },
        {
          b: "h",
          t: "Réfuter un sceptique par rétorsion : un modèle",
        },
        {
          b: "ex",
          titre: "« On ne peut rien justifier, puisque toute justification s'achève sur le trilemme »",
          t: [
            "**Thèse.** Aucune justification n'est possible.",
            "**Présupposés de l'acte.** Le sceptique donne une raison (le trilemme) pour qu'on le croie : il prétend que cette raison **justifie** sa thèse. Il présuppose donc qu'au moins une justification est possible.",
            "**Comparaison.** Sa thèse nie ce que son acte suppose : autocontradiction dialectique.",
            "**Conclusion mesurée.** La thèse « aucune justification n'est possible » est insoutenable. Reste le sceptique **qui s'abstient d'affirmer** : le pyrrhonien qui se contente de suspendre son jugement sans rien soutenir. La rétorsion ne le touche pas, puisqu'il n'a pas de thèse. Mais lui non plus ne peut prétendre à aucune validité pour sa position : c'est la limite de sa posture, non une réfutation.",
            "**Et le trilemme ?** Il ne justifie, au mieux, que la finitude (aucune fondation absolue), pas le scepticisme universel : voir la première section.",
          ],
        },
        {
          b: "retenir",
          titre: "la preuve réflexive et le critère de présupposition",
          t: [
            "Une thèse est réfutée par présupposition quand l'acte de l'affirmer en présuppose la négation, la présupposition étant nécessaire à toute énonciation (autocontradiction transcendantale ou dialectique), non propre à un locuteur.",
            "Elle échappe à la régression et à l'arrêt dogmatique, ne produit qu'un résultat surtout négatif, et suppose une alternative stricte.",
            "L'autofondation dialectique se distingue de la pétition de principe parce que c'est la contestation de la thèse, non sa prémisse, qui la présuppose.",
            "La déduction n'emploie guère que les autocontradictions sémantiques : elle ne sort pas seule du trilemme.",
          ],
        },
      ],
    },
    {
      id: "preference",
      titre: "Comparer les positions : objection, réplique, problème, critère de préférence",
      blocs: [
        {
          b: "p",
          t: "Si l'on ne peut ni fonder de façon absolue, ni s'en passer sans retomber dans le relativisme, que reste-t-il à prétendre ? Panis propose de changer la **prétention** de qui justifie : au lieu de « ma thèse est vraie ou valable pour tout être rationnel de tout temps », on revendique « ma thèse est **meilleure que ses rivales connues** ». Ce que « meilleure » veut dire est l'objet de cette section ; la section suivante dit ce que l'on obtient ainsi.",
        },
        {
          b: "def",
          titre: "position, positions concurrentes",
          t: "Une **position** est une proposition (ou un ensemble de propositions) sur un sujet déterminé, d'un point de vue déterminé. Deux positions sont **concurrentes** quand elles traitent le même sujet de façon incompatible, ou que l'une exclut ce que l'autre affirme. Une théorie, une œuvre ou un courant peuvent réunir plusieurs positions plus ou moins indépendantes.",
        },
        {
          b: "rem",
          titre: "ce qu'une prédication exclut",
          t: [
            "Ce qu'une prédication exclut se dit précisément. « La table est verte » exclut « la table est bleue » (même sujet, prédicat du même genre), mais ni « le buffet est bleu » ni « la table est en bois », qui n'en découlent pas non plus : deux propositions peuvent être **indépendantes**. La non-contradiction demande donc la compatibilité, non la déduction. Panis distingue en quatre points ce principe du « principe d'identité » (la fixité du sens des mots) : voir « Sens, référence, vérité et signification », section « Non-contradiction, identité et prétentions à la validité », du domaine « Philosophie du langage » (espace « Philosophie ») ; et, pour l'indépendance, « Saccheri et l'indépendance de deux propositions » dans « Port-Royal, Leibniz et Boole » (logique « Syllogistique »).",
            "Deux conséquences pratiques. D'abord, chaque rivale invalidée confirme la thèse qu'elle excluait (voir la remarque « réfuter les rivales pour soutenir une thèse » dans « Réfuter et répondre aux objections ») ; les rivales étant trop nombreuses pour être toutes examinées, on choisit les plus pertinentes. Ensuite, pour envisager une rivale dans ton propre discours sans te contredire, marque-la : « supposons que », « imaginons que », « par exemple » suspendent la prétention à la validité. C'est la concession « pour la discussion » (voir « Concéder avec art » dans « Réfuter et répondre aux objections »).",
          ],
        },
        {
          b: "h",
          t: "Toute conclusion risquée est une sélection",
        },
        {
          b: "p",
          t: "Une idée de Panis donne son relief à tout ce qui suit : **toute conclusion d'un raisonnement risqué est le produit d'une sélection parmi des positions concurrentes**. Quand on conclut que « tous les corbeaux sont noirs » après en avoir vu beaucoup de noirs, on écarte en même temps « noirs en été, gris en hiver » et « noircis par une maladie », qui s'accorderaient aussi avec les observations. C'est l'enseignement de l'énigme de Goodman : avec un prédicat comme *grue* (en français parfois « vleu » : vert avant une date donnée, bleu ensuite), toutes les émeraudes examinées jusqu'ici sont à la fois vertes et vleues ; les données seules ne choisissent pas l'hypothèse. Ce qui compte, c'est la **comparaison** d'hypothèses concurrentes.",
        },
        {
          b: "def",
          titre: "la question reformulée",
          t: "On remplace « cette inférence est-elle valide ? » par « **parmi les positions concurrentes, laquelle l'emporte, et pourquoi ?** ». Une logique des raisonnements risqués devient la recherche d'un **critère de préférence** : ce qui rend une position meilleure qu'une autre.",
        },
        {
          b: "h",
          t: "Le vocabulaire de base : objection, réplique, problème, résolution",
        },
        {
          b: "def",
          titre: "objection",
          t: "Une **objection** à une position est un argument qui peut montrer qu'elle ne satisfait pas ses propres **prétentions à la validité** (voir « De la question à la thèse » dans « Construire un argument ») : c'est toujours une **critique interne**, non la simple opposition d'une thèse contraire. Ses espèces (réfutation, incomplétude, insuffisance, justification indigente, imprécision) sont présentées dans « Réfuter et répondre aux objections », section « Réfuter : que veut-on, et où attaquer ? ».",
        },
        {
          b: "def",
          titre: "réplique",
          t: "Une **réplique** est un argument qui établit qu'une objection est **non fondée**. Trois types.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Type 1 : l'objection est non applicable", t: "Elle ne touche aucune prétention de la position. « La relativité générale ne prédit pas le développement des bactéries » : cela ne fait pas partie de ses prétentions." },
            { titre: "Type 2 : l'objection est applicable mais déjà traitée", t: "La position y répond déjà. Vers 1747, le mouvement de l'apside lunaire semblait contredire la loi de la gravitation (le calcul donnait la moitié de la valeur observée) ; Clairaut montra en 1749 que le désaccord venait d'une approximation trop grossière du calcul, et que la loi de Newton rendait bien compte du mouvement." },
            { titre: "Type 3 : l'objection est applicable, non traitée, mais mal fondée", t: "C'est elle qui repose sur des arguments erronés ou insuffisants (une mesure mal faite : en 2011, l'expérience OPERA mesurait des neutrinos plus rapides que la lumière, ce qui contredisait la relativité restreinte ; l'écart venait d'un défaut de connexion d'une fibre optique), ou sur une simple hypothèse. L'hypothèse du Malin Génie trompant tout sujet est applicable à toute assertion, mais n'étant elle-même qu'une hypothèse, on peut tout aussi bien l'ignorer." },
          ],
        },
        {
          b: "piege",
          titre: "ce qui n'est pas une réplique",
          t: "Deux fausses répliques. **Retourner l'objection à celui qui la fait** (« toi non plus, tu ne sais pas expliquer la masse cachée ») : la position visée reste sans réponse (voir l'exemple « le retour de l'objection n'est pas une réplique » dans « Les sophismes : les reconnaître, y répondre »). **Modifier sa position** (ajouter une hypothèse *ad hoc*, ou même admettre une conséquence jusque-là non dite) : si l'on change, même un peu, à cause de l'objection, on reconnaît qu'elle était au moins en partie fondée ; la position modifiée est une **autre position**, qui seule répond. Corollaire : le critère de préférence classe aussi les hypothèses *ad hoc*. Ce concept de position est donc plus fin que le « programme de recherche » de Lakatos, qui garde son identité quand on modifie la ceinture de ses hypothèses auxiliaires : chez Panis, une position retouchée, même un peu, est une autre position.",
        },
        {
          b: "def",
          titre: "problème",
          t: "Une position **rencontre un problème** (on dit aussi qu'elle est **problématique**) quand elle **ne peut répliquer** à une objection : une prétention à la validité n'est pas satisfaite. Un problème n'existe donc que **du point de vue de la position visée** : une objection que la position réfute n'est pas un problème. C'est la position qui le reconnaît ou non (une objection de *B* contre *A* n'est pas un problème pour *A* « du point de vue de *B* »), et il suffit qu'elle reconnaisse un critère qu'elle ne satisfait pas : aucune pondération n'est requise. Au **sens large**, un problème est la non-satisfaction d'une prétention quelconque : cohérence interne, adéquation aux faits, justification, reconnaissance par autrui. Un problème peut paraître crucial d'un point de vue et anecdotique d'un autre : les théories nouvelles abandonnent souvent d'anciennes questions (quel est le poids du phlogistique ?), ce qui n'empêche pas de les comparer.",
        },
        {
          b: "def",
          titre: "résoudre un problème",
          t: [
            "Une position *B* **résout** un problème de la position *A* quand *B* répond à une objection à laquelle *A* ne sait pas répondre.",
            "Il y a une différence avec répliquer : répliquer, c'est répondre à une objection **sans changer** de position ; résoudre, c'est le fait d'une **autre** position. Le problème qu'une position résout est toujours le problème d'une autre.",
            "**Ignorer** un problème n'est pas le **résoudre** : l'état de nature ne connaît pas le problème de la guerre entre nations, ce qui ne le rend pas supérieur à l'état civil. Un avantage fondé sur l'ignorance d'une difficulté n'est pas un avantage.",
          ],
        },
        {
          b: "rem",
          titre: "un problème résolu sur des prémisses non justifiées n'est pas résolu",
          t: "La physique de Démocrite, qui fait place à la gravité, ne résout pas pour autant le problème de la physique quantique face à la gravité : elle en rend compte à partir de prémisses fausses. Une résolution compte seulement si elle est elle-même justifiée. Cette clause empêche d'inventer, à bon compte, des théories rivales qui ne résoudraient qu'un problème et feraient ainsi équivalence avec toutes les théories existantes.",
        },
        {
          b: "rem",
          titre: "comparer sans tout traduire",
          t: "Faut-il traduire une position dans la langue de l'autre pour dire laquelle résout le problème de l'autre ? C'est l'objection de l'incommensurabilité (Kuhn, Feyerabend). Pas toujours : faire une objection n'exige aucune traduction (c'est une critique interne), et un problème formulé dans un langage commun se compare sans traduire (l'avance du périhélie de Mercure se décrit dans les termes de l'observation, que l'on soit newtonien ou einsteinien). La traduction n'est requise que pour une contradiction interne dite dans les termes propres d'une théorie. Voir « Paradigmes, incommensurabilité et choix des théories », remarque « Quand traduire ? », du domaine « Philosophie des sciences » (espace « Philosophie »).",
        },
        {
          b: "ex",
          titre: "Einstein, Miller et la relativité générale",
          t: "Dans les années 1920, Dayton Miller croit déceler, par une expérience de type Michelson-Morley refaite au mont Wilson, un « vent d'éther » qui contredirait la relativité. Einstein répond en contestant les conditions de mesure (des variations de température) : c'est une **réplique**, sa théorie reste la même. À l'objection que la relativité restreinte ne vaut que pour des mouvements uniformes, il oppose en revanche la relativité générale : il a **résolu** un problème de la relativité restreinte, en changeant de théorie.",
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
          t: "Chercher le critère : quatre formules",
        },
        {
          b: "p",
          t: "Panis arrive au critère par élimination. Chaque formule est essayée et rejetée tant qu'elle ne passe pas son propre test : c'est un exemple de **démonstration dialectique** à petite échelle (voir la section suivante).",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'absence de problème", t: "Est meilleure la position sans problème. Mais presque toutes les positions en ont (Lakatos : deux théories rivales sont en règle générale infectées d'anomalies en même temps), d'autant qu'on compte aussi la cohérence externe, la justification, etc. Le critère classerait presque rien, et rendrait presque toutes les théories équivalentes (la physique quantique vaudrait les paroles d'un fou), ce qui est absurde." },
            { titre: "2. Le moins de problèmes", t: "On compte. Mais les problèmes n'ont pas le même poids, et le nombre de propositions touchées n'est ni nécessaire ni suffisant pour mesurer leur portée (holisme : on ne sait pas quels énoncés sont vraiment touchés). Une position peut en avoir plus, et de plus graves, et être meilleure : la relativité générale, qui a des problèmes non résolus, l'emporte sur ses rivales ; plus la connaissance progresse, plus elle se heurte à des problèmes importants. La parade « dans l'état actuel des connaissances, *A* rencontre plus de problèmes que *B* » est compatible avec la finitude, mais ne répare pas ces deux défauts." },
            { titre: "3. Résoudre des problèmes des rivales", t: "*B* est meilleure que *A* si elle résout tout ou partie de leurs problèmes. Cette fois on tient compte du fait que toutes ont des problèmes et que la meilleure peut en avoir plus. Kuhn l'appuie : l'argument le plus lourd des partisans d'un nouveau paradigme est qu'il résout les problèmes qui ont mis l'ancien en crise, auxquels s'ajoute la prédiction de phénomènes inaperçus. Mais la formule peut jouer en faveur des **deux** positions à la fois, si *A* résout aussi des problèmes de *B* : réciprocité." },
            { titre: "4. Le critère retenu", t: "On exige que les problèmes de *B* soient tous restés sans solution chez *A* : la réciprocité tombe." },
          ],
        },
        {
          b: "def",
          titre: "critère de préférence",
          t: "Une position *B* est **meilleure** qu'une position concurrente *A* quand **au moins un problème de *A* est résolu par *B*, et qu'aucun problème de *B* n'est résolu par *A*.** Autrement dit : *B* comble tout ou partie des insuffisances de *A* sans que *A* puisse en combler aucune des siennes. Dans un contexte de finitude, prétendre à la validité revient à prétendre que ce critère est satisfait.",
        },
        {
          b: "rem",
          titre: "le critère en notation d'ensembles",
          t: "En notant *P*(*X*) l'ensemble des problèmes que rencontre *X* et *R*(*X*) l'ensemble des problèmes d'autres positions que *X* résout, *B* est meilleure que *A* si et seulement si *P*(*A*) ∩ *R*(*B*) ≠ ∅ et *P*(*B*) ∩ *R*(*A*) = ∅. Lis la première condition : « les problèmes de *A* et les problèmes que *B* résout ont au moins un élément commun » (∩ se lit « inter » : ce qui est dans les deux ensembles ; ≠ ∅ se lit « n'est pas vide »), c'est-à-dire « *B* résout au moins un problème de *A* ». La seconde (= ∅, « est vide ») dit : « aucun problème de *B* n'est résolu par *A* ».",
        },
        {
          b: "ex",
          titre: "pas à pas : pourquoi la voiture ne démarre-t-elle pas ?",
          t: [
            "**La question.** Un matin d'hiver, la voiture ne démarre pas. Quand on tourne la clé, le moteur ne tourne même pas, et les phares s'allument à peine. La jauge indique un demi-réservoir.",
            "**Trois positions.** *A* : « le réservoir est vide ». *B* : « la batterie est à plat ». *C* : « le démarreur est en panne ».",
            "**Leurs problèmes**, c'est-à-dire ce qu'elles n'expliquent pas ou ce qui les contredit. *A* : la jauge la dément ; et elle n'explique ni le moteur immobile (réservoir vide, le moteur tournerait sans démarrer) ni les phares faibles. *B* : aucun problème connu. *C* : elle explique le moteur immobile, mais pas les phares faibles.",
            "**Le critère.** *B* résout tous les problèmes de *A* et celui de *C*, et ni *A* ni *C* ne résout un problème de *B*, qui n'en a pas : *B* est meilleure que *A* et que *C*. *C*, de son côté, est meilleure que *A*. Verdict provisoire : la batterie.",
            "**Un fait nouveau.** Le garagiste mesure la batterie : elle est chargée. *B* rencontre maintenant un problème, que *C* résout (un démarreur en panne s'accorde avec une batterie chargée) ; et *B* résout toujours le problème de *C* (les phares). Chacune résout un problème de l'autre : *B* et *C* sont **équivalentes**, aucune ne l'emporte. *A* ne revient pas pour autant : elle ne s'accorde avec la batterie chargée qu'en supposant un réservoir vide, que la jauge dément ; une résolution fondée sur une prémisse réfutée ne compte pas.",
            "**Une position nouvelle.** *D* : « une cosse de la batterie est desserrée ». Un mauvais contact laisse passer le faible courant des phares, mal, mais pas le fort courant du démarreur ; la batterie, elle, reste chargée. *D* résout le problème de *B* et celui de *C*, et ni *B* ni *C* ne résout un problème de *D* : *D* est meilleure que les deux. On resserre la cosse, et la voiture démarre.",
            "**Ce qu'on retient.** On n'a pas démontré *D* comme un théorème : on l'a montrée meilleure que les rivales connues, et un fait nouveau aurait pu changer l'ordre. C'est tout le chapitre en petit.",
          ],
        },
        {
          b: "p",
          t: "**Le critère s'applique à lui-même.** Est rationnellement acceptable ce qui est meilleur que les positions concurrentes connues. Or le critère de préférence résout des problèmes des trois premières formules (absence de problème, moindre nombre, résolution sans condition) sans que celles-ci résolvent aucun des siens. Il est donc meilleur que ses concurrents, donc rationnellement acceptable : la thèse vaut pour elle-même.",
        },
        {
          b: "ex",
          titre: "Einstein contre Newton, état de droit contre état de nature",
          t: [
            "La théorie d'Einstein résout une partie des problèmes de celle de Newton (elle prédit l'avance du périhélie de Mercure, que Newton ne rend pas) ; Newton est incapable de résoudre un seul des problèmes d'Einstein (par exemple l'application à l'échelle quantique). Einstein est meilleure, même si elle a ses propres problèmes.",
            "L'état de droit résout une partie des problèmes de l'état de nature (partialité des jugements, domination des plus forts) ; l'état de nature ne résout ni la question de l'impartialité de l'État ni celle de la guerre entre États. L'état de droit est préférable, au sens du critère.",
          ],
        },
        {
          b: "rem",
          titre: "le critère regarde les problèmes, non les propositions",
          t: "On dit souvent qu'une théorie meilleure « contient » la précédente. C'est approximatif : la relativité générale rejette le postulat d'un espace plat que Newton admettait. De plus, savoir si une position est subsumée sous une autre exigerait une axiomatisation de chacune, souvent impossible. Le critère évite cette difficulté : il ne compare pas des propositions mais des problèmes et leurs résolutions.",
        },
        {
          b: "h",
          t: "Propriétés du critère (modèle simplifié)",
        },
        {
          b: "p",
          t: "On peut isoler la structure logique du critère dans un modèle volontairement simple. Chaque position *X* a un ensemble de problèmes, et l'on dit que *X* **résout** un problème d'une autre position. Alors *B* ≻ *A* (« *B* est meilleure que *A* ») si et seulement si *B* résout au moins un problème de *A* et *A* n'en résout aucun de *B*.",
        },
        {
          b: "thm",
          nom: "propriétés de la relation de préférence",
          t: [
            "**Asymétrie.** Si *B* ≻ *A*, alors non *A* ≻ *B*.",
            "**Irréflexivité.** Jamais *A* ≻ *A* (une position ne « résout » pas ses propres problèmes, elle y répond ou non, voir plus haut).",
            "**Pas de transitivité en général.** *B* ≻ *A* et *C* ≻ *B* n'entraînent pas *C* ≻ *A* ; il peut même y avoir un **cycle**.",
            "**Positions équivalentes (incomparables).** Si chacune de deux positions résout au moins un problème de l'autre, aucune n'est préférée.",
          ],
          preuve: [
            "Asymétrie : *B* ≻ *A* exige qu'*A* ne résolve aucun problème de *B* ; *A* ≻ *B* exigerait qu'*A* en résolve au moins un. Les deux sont incompatibles.",
            "Cycle : trois positions *A*, *B*, *C*, chacune avec un seul problème (*a*, *b*, *c*). Supposons que *B* résolve *a*, que *C* résolve *b*, que *A* résolve *c*, et qu'aucune autre résolution n'ait lieu. Alors *B* ≻ *A* (*B* résout *a* et *A* ne résout pas *b*), *C* ≻ *B* (*C* résout *b* et *B* ne résout pas *c*), *A* ≻ *C* (*A* résout *c* et *C* ne résout pas *a*) : trois préférences en cycle, donc *C* ≻ *A* est fausse alors que *C* ≻ *B* et *B* ≻ *A* sont vraies.",
          ],
        },
        {
          b: "ex",
          titre: "deux robots pour Mars",
          t: "Trois missions de même valeur : photographier, mesurer le climat, prélever des échantillons. Le robot *A* en réussit deux (photos, climat), le robot *B* une seule (échantillons). Selon le critère, aucun n'est préférable : chacun comble une insuffisance de l'autre. Le critère préconise d'envoyer les deux. Choisir entre eux sur d'autres raisons (la mission de prélèvement est la plus inédite, donc la plus précieuse) ne relève plus du critère : voir « Justifier n'est pas choisir », plus bas.",
        },
        {
          b: "h",
          t: "Quand aucune position ne l'emporte : l'indécidabilité",
        },
        {
          b: "p",
          t: "Il peut arriver qu'au terme de la comparaison, deux positions soient équivalentes et qu'aucune troisième ne les dépasse : c'est le cas, selon Panis, des positions de la métaphysique dogmatique que Kant met en scène dans la « Dialectique transcendantale » (thèses et antithèses de la première *Critique*). Il faut alors dire qu'**aucune** des positions connues n'est rationnellement acceptable (on ne peut en accepter plusieurs, ce qui violerait la non-contradiction). L'attitude qui convient est celle des pyrrhoniens : tenir ces positions pour **indécidables** (en grec *anepikritos*, « sans arbitrage »), en attendant qu'une position meilleure apparaisse. Attention au mot : cet « indécidable » n'a rien à voir avec l'indécidabilité des logiciens (absence d'algorithme de décision, voir la logique « Métathéorie »).",
        },
        {
          b: "p",
          t: "Panis note aussi que des positions équivalentes sont forcément des positions **insuffisantes** (chacune comble une partie des problèmes de l'autre sans les combler tous) ; elles ne sont donc pas « indécidables » au sens de « on ne sait pas laquelle est vraie ». Et le critère ne **produit** pas de théorie meilleure : il hiérarchise des positions déjà là.",
        },
        {
          b: "p",
          t: "Quand deux positions se valent, l'argument rationnel s'arrête : on ne choisit plus que par des critères subjectifs (intuition, promesses de solutions futures, facilité d'emploi). Quine (*La poursuite de la vérité*, 1990) oppose l'attitude **sectaire**, qui retient une seule des positions équivalentes, à l'attitude **œcuménique**, qui les garde ensemble sous diverses formes. Panis juge que le cas reste exceptionnel : on pourrait craindre que les équivalences soient fréquentes, mais une objection n'est un problème que si elle est justifiée et une résolution ne compte que si elle repose sur des prémisses justifiées (voir plus haut). Popper emploie lui aussi « décidable » à peu près au sens pyrrhonien : un énoncé empirique est décidable quand on peut lui attribuer, avec une certaine assurance, une valeur de vérité.",
        },
        {
          b: "h",
          t: "Le statut de la position meilleure : un terme provisoire",
        },
        {
          b: "p",
          t: "Si *A* ne résout aucun problème de *B*, *B* garde tout l'apport de *A* : *B* « a appris » de *A*. Quand on compare plus de deux positions, on décrit donc un **processus d'apprentissage**, dont la position meilleure est le **terme provisoire**. Les bénéficiaires de cet apprentissage sont le locuteur idéal qui défend la position et l'auditoire rationnel qu'il vise. Habermas y rattache, dans *Vérité et justification*, l'idée d'une justification « constructive » qui montre qu'une prétention au savoir est le résultat d'un tel processus.",
        },
        {
          b: "liste",
          items: [
            "**Précaire.** Une position meilleure ne l'est que par rapport aux positions **connues** ; une nouvelle position ou de nouvelles données peuvent renverser la hiérarchie. On ne connaît pas non plus toutes les objections possibles, ni même toutes les prétentions : selon Panis, l'exigence qu'une théorie physique ne se contredise pas réflexivement, c'est-à-dire ne nie pas les conditions mêmes de son observation et de sa formulation, n'est devenue explicite qu'avec les paradoxes de la mécanique quantique (il cite Michel Bitbol et Bernard d'Espagnat). On ne juge donc que sur les objections **actuellement connues**.",
            "**Imparfaite.** Elle peut avoir des problèmes, voire être réfutée sur un point : la physique quantique, qui n'intègre pas la gravité, est meilleure aujourd'hui.",
            "**Exigeante.** Le critère n'assouplit pas les normes : il oblige la position suivante à reprendre tout ce que la précédente expliquait et que rien n'a contesté (la relativité restreinte devait retrouver ce que la cinématique de Galilée expliquait, et s'accorder avec Maxwell et les expériences sur la lumière ; Eisenstaedt le montre pour l'histoire de la physique).",
            "**Sans rejet définitif des autres.** Un perdant d'aujourd'hui peut revenir si de nouvelles données le favorisent. La théorie de l'inconscient de Freud peut être moins efficace que la neurologie pour la dépression et plus satisfaisante pour certaines névroses familiales : une même théorie peut avoir plusieurs positions de valeur inégale.",
          ],
        },
        {
          b: "retenir",
          titre: "comparer des positions",
          t: [
            "Une objection montre qu'une position ne satisfait pas ses propres prétentions ; une réplique établit qu'elle est non fondée ; un problème est une objection sans réplique ; résoudre un problème est le fait d'une autre position.",
            "Critère de préférence : *B* est meilleure que *A* si *B* résout au moins un problème de *A* et que *A* n'en résout aucun de *B*. Ignorer un problème n'est pas le résoudre.",
            "La relation est asymétrique, irréflexive, non transitive en général ; deux positions peuvent être équivalentes ; alors, aucune n'est acceptable.",
            "La position meilleure est le terme provisoire d'un processus d'apprentissage.",
          ],
        },
      ],
    },
    {
      id: "demonstration",
      titre: "La démonstration dialectique : ce qu'elle est, ce qu'elle établit",
      blocs: [
        {
          b: "def",
          titre: "démonstration dialectique (ou comparative)",
          t: [
            "La **démonstration dialectique**, ou **démonstration comparative**, est la procédure de preuve qui consiste à exposer des positions concurrentes **dans l'ordre du critère de préférence**, de la moins bonne à la meilleure : la position défendue est justifiée à partir des autres. C'est un **processus d'apprentissage** dont le terme, toujours provisoire, est la position défendue.",
            "Le mot « démonstration » est pris ici au sens large de **montrer pourquoi une position satisfait à ses prétentions à la validité**. Dans un contexte de finitude, parmi ces prétentions figure celle d'être meilleure que les rivales connues ; la démonstration dialectique consiste à le montrer.",
            "Le **discours dialectique** (comparer des positions dans l'ordre d'un apprentissage) est un genre plus large que la démonstration : il peut naître d'autres contextes (le *Gorgias* est didactique), mais il remplit toujours, au moins en puissance, la fonction probatoire.",
            "Ses ancêtres sont le dialogue critique de Platon, la dialectique d'Aristote et la *disputatio* des scolastiques : penser sous finitude, ce n'est pas seulement percevoir, croire ou construire, c'est comparer et hiérarchiser des positions (voir la remarque « des antécédents de la démonstration comparative » dans « Débattre : l'art de la controverse »).",
          ],
        },
        {
          b: "rem",
          titre: "pourquoi « démonstration » plutôt qu'« argumentation »",
          t: "Panis rappelle (voir « Une notion, plusieurs définitions » dans « La structure d'un argument ») que « argumentation » couvre aussi les discours qui persuadent par l'affectif, et laisse entendre une démonstration manquée. Inversement, une démonstration n'est pas forcément une chaîne de conséquences d'axiomes : elle peut prendre la forme d'un dialogue (voir « Dialogue et dialectique »). D'où l'expression « démonstration dialectique ».",
        },
        {
          b: "p",
          t: "Cette procédure **ne détrône pas** les autres : si elle est meilleure qu'elles, le critère de préférence lui impose d'en intégrer l'apport. Elle emprunte la **déduction** pour exposer chaque position avec clarté ; elle se sert de la **preuve réflexive** pour consolider une prétention, une objection ou une réplique, et donc pour fonder les problèmes sur lesquels s'appuie la comparaison. Et, parce que prétendre à la validité, c'est prétendre à l'acceptation par tout être rationnel connu, un exposé doit aussi se soumettre à la **discussion rationnelle** (voir « Dialogue et dialectique ») : celle-ci juge les démonstrations dialectiques, lesquelles jugent les exposés déductifs.",
        },
        {
          b: "h",
          t: "Les raisonnements risqués",
        },
        {
          b: "p",
          t: "Les **raisonnements risqués** (induction, prédiction, abduction : voir « Les raisonnements risqués : induction, projection, abduction » dans « Évaluer un argument ») sont rejetés comme invalides par la déduction, et la pratique les emploie sans cesse. Comment les justifier ? « Évaluer un argument » traite de leur évaluation pratique ; on cherche ici ce que la démonstration dialectique peut en faire.",
        },
        {
          b: "thm",
          nom: "la solution comparative des raisonnements risqués",
          t: "La conclusion d'un raisonnement risqué est la **position retenue** parmi des positions concurrentes, et la démonstration dialectique établit rationnellement laquelle est la meilleure. Elle **ne rend pas valide** l'inférence risquée ; elle **sauve son résultat** en lui substituant un autre raisonnement : un usage « non inductif » des inductions.",
          preuve: [
            "« Quelques corbeaux sont noirs ; donc tous les corbeaux sont noirs » reste non valide (il existe des modèles où les prémisses sont vraies et la conclusion fausse).",
            "Mais on peut raisonner autrement : (1) quelques corbeaux sont noirs ; (2) je n'ai jamais vu de corbeau non noir ; (3) personne ne m'en a signalé ; (4) la position « certains corbeaux sont non noirs » n'a reçu aucune justification, alors que « tous les corbeaux sont noirs » en a plusieurs ; donc (5) dans l'état actuel des connaissances, la meilleure position est « tous les corbeaux sont noirs ».",
            "Le raisonnement (1)-(5) est consistant avec la logique déductive, qui juge l'induction défectueuse : il ne prétend pas qu'elle soit valide.",
          ],
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Pas de principe métaphysique",
              t: "La solution ne présuppose aucune stabilité de la nature dans le temps (aucun « principe d'uniformité ») : elle compare des positions, elle ne relie pas cas observés et cas non observés.",
            },
            {
              titre: "Pas d'accoutumance",
              t: "Elle n'invoque aucun processus psychologique d'habitude (Hume) : la raison suffit à justifier prédictions et inductions.",
            },
            {
              titre: "Et l'uniformité elle-même ?",
              t: "La démonstration dialectique peut justifier le principe qu'on lui refuse comme prémisse : renoncer à la stabilité de la réalité conduirait à des conduites absurdes (si on doutait que l'objet précieux rangé dans le tiroir y soit encore l'instant d'après, on devrait l'ouvrir et le refermer sans fin). La thèse de la continuité est donc meilleure que sa contraire, et les prédictions qu'elle autorise sont rationnelles.",
            },
          ],
        },
        {
          b: "rem",
          titre: "des filiations",
          t: "L'idée comparative a des ancêtres : Mill et Popper (qui, pour départager des théories toutes compatibles avec les observations, introduit corroboration et falsifiabilité comme critère de préférence). Panis la prolonge aussi chez Hume (la thèse de la nécessité est défendue par ses conséquences pratiques) et même chez Goodman, qui évoque une « projectibilité comparative » en fin de *Faits, fictions et prédictions*. Il critique en revanche Goodman quand celui-ci fonde l'induction sur la pratique ordinaire : on n'infère pas, dans la pratique, par induction pour justifier une induction ; on compare et hiérarchise des positions.",
        },
        {
          b: "rem",
          titre: "une conclusion partielle",
          t: "Panis ne prétend pas clore le problème de l'induction. La démonstration dialectique est un **élément de la solution** (Niiniluoto a prolongé l'approche en parlant de vérisimilitude) et ne sera satisfaisante que lorsqu'elle sera **formalisée** et reproductible par des machines. Elle s'applique toutefois plus largement que la démonstration déductive, puisqu'elle couvre les raisonnements que la déduction écarte.",
        },
        {
          b: "h",
          t: "Vrai, valide, vraisemblable",
        },
        {
          b: "p",
          t: "Si la justification n'établit qu'un « meilleur que les rivales connues », que devient le mot « vrai » ? Panis le teste sur l'usage courant : une théorie de la justification qui contredirait la façon dont on parle serait suspecte (l'usage ordinaire est une réserve de savoir qu'on interroge comme un expert). Il en tire des distinctions.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Valide",
              t: "Une position est **valide** quand elle satisfait le critère de préférence : elle est meilleure que les rivales connues, donc rationnellement acceptable.",
            },
            {
              titre: "Vrai",
              t: "On ne peut pas confondre « vrai » et « valide » : une position peut être meilleure **et fausse** (elle résout des problèmes des rivales et en rencontre qui la réfutent). Or l'usage courant refuse « faux et vrai » à la fois.",
            },
            {
              titre: "Vraisemblable",
              t: "Une position est **vraisemblable** quand elle résout une partie des problèmes de ses rivales **et ne rencontre aucun problème** : elle est exempte d'objections pertinentes, sur toutes ses prétentions (justification, cohérence interne, cohérence externe, adéquation aux faits…). À ne pas confondre avec « probable » au sens statistique. On peut distinguer deux degrés : aucun problème pour l'instant sans que la réfutation soit inconcevable (l'univers a un commencement : largement confirmé, mais on connaît des cosmologies à univers infini) ; aucun problème et on ne voit pas comment réfuter, parce que l'argumentation est complète et consistante (la somme des angles d'un triangle euclidien vaut deux droits : indubitable, bien que faillible).",
            },
          ],
        },
        {
          b: "p",
          t: "Reste à dire ce que veut dire « vrai » quand on dit « c'est vrai ». Panis distingue deux usages, qu'il juge irréductibles. L'**usage pratique** (« c'est vrai que César a été assassiné par Brutus ») signifie « vraisemblable » : on ne connaît aucune objection pertinente. Cet usage est compatible avec la finitude et se dit de positions. L'**usage spéculatif ou réflexif** (« cette théorie, qu'on accepte tous, pourrait pourtant être fausse ») renvoie à une vérité qui excède tout ce qui est connu, intemporelle, qu'on ne peut jamais être sûr d'avoir atteint : il ne qualifie pas des positions, il sert à **dire la finitude**. Panis y retrouve la distinction de Peirce et de Dewey (le vrai comme « fin de l'enquête » qu'on ne peut garantir d'avoir atteinte) et rejoint Watkins, qui propose en lieu et place la « vérité possible » : une théorie dont on n'a pas trouvé d'incompatibilité avec l'expérience ni d'incohérence.",
        },
        {
          b: "rem",
          titre: "pas une logique plurivalente : l'objection du tiers exclu",
          t: [
            "**L'objection.** Le code « meilleur que / non meilleur que » ajouterait des valeurs au vrai et au faux : une position serait vraie, fausse, meilleure ou non meilleure. La démonstration dialectique casserait alors le tiers exclu (une proposition est vraie ou fausse) et serait une logique plurivalente, incompatible avec la déduction.",
            "**La réponse.** La démonstration dialectique ne nie pas qu'une position soit vraie ou fausse au sens absolu : elle dit qu'on ne peut pas le savoir, et remplace donc, en pratique, le code « vrai / faux » par le code « meilleure / non meilleure que toutes les rivales connues ». Ce code est une **disjonction exclusive** : une position l'est ou ne l'est pas, sans valeur intermédiaire. Le tiers exclu s'applique toujours, à d'autres termes ; le code « vrai / faux » en devient une **sous-catégorie**, comme en théorie des probabilités, où le vrai et le faux sont les cas limites.",
            "**La seconde objection.** Le critère connaît aussi l'« équivalent » (aucune des deux positions ne l'emporte) et le « plus mauvais », et le vrai serait le plus haut degré du meilleur : cela ferait quatre valeurs. **Réponse** : le plus mauvais et l'équivalent sont deux manières d'être « non meilleur » ; le vrai, s'il était connu, serait un cas limite du « meilleur » (une position absolument fondée serait a fortiori meilleure que toutes). Deux valeurs suffisent : la démonstration dialectique reste bivalente, et les règles de la déduction s'y appliquent sans changement.",
            "Entre le vrai et le faux, il n'y a donc pas, comme chez Russell (*Problèmes de philosophie*), un « probable » (non fondé, mais non réfuté) : il y a le **vérisimilaire** et le **non vérisimilaire** (positions qui rencontrent des problèmes et peuvent être réfutées). Voir « Logiques multivaluées » pour ce que sont de vraies logiques plurivalentes, et « Vérifacteurs : ce qui rend vrai » pour la question de ce qui rend une phrase vraie, que le chapitre ne traite pas.",
          ],
        },
        {
          b: "rem",
          titre: "la déduction avec « meilleur que » à la place de « vrai »",
          t: "Les règles de la déduction restent les mêmes si l'on lit « meilleur que / non meilleur que » à la place de « vrai / faux » (voir « La déduction est-elle toute la logique ? Toulmin, Blanché, Panis » dans « La structure d'un argument »). Ce que le critère de préférence ajoute à la déduction, c'est un **ordre nécessaire des positions**, comme les règles d'inférence imposent un ordre nécessaire aux propositions. En un sens précis, pourtant, la dialectique n'est pas formelle : la déduction peut se contenter de variables, sans rien évaluer, tandis que la dialectique ne se sépare pas de son code « meilleur / non meilleur », qui suppose d'évaluer des contenus. Panis ne la dit formelle qu'au sens où elle s'applique à tout contenu (voir « Progrès, vérisimilitude et démonstration dialectique », carte « 4. La forme », du domaine « Philosophie des sciences » (espace « Philosophie »)).",
        },
      ],
    },
    {
      id: "filiation",
      titre: "Aristote, Toulmin et la déduction : d'où vient la démonstration dialectique",
      blocs: [
        {
          b: "p",
          t: "Les auteurs qui pratiquent la démonstration dialectique, dans toutes les disciplines, la nomment presque jamais comme procédure de justification : ils renvoient à des autorités. Habermas, pour justifier sa **reconstruction rationnelle**, renvoie à Hegel, Piaget, Oevermann, Kohlberg ou Lakatos ; les logiciens l'emploient eux-mêmes pour justifier de nouveaux axiomes ou méthodes sans toujours le reconnaître. Il manque une théorie. La plus complète de la dialectique comme procédé d'argumentation est celle d'Aristote, et Panis la compare à la sienne.",
        },
        {
          b: "h",
          t: "Pourquoi « démonstration dialectique » surprend chez Aristote",
        },
        {
          b: "p",
          t: "Dans les *Topiques* (I, 1), Aristote oppose deux types de discours. La **démonstration** (*apodeixis*) raisonne à partir de prémisses **vraies et premières**. La **dialectique** raisonne à partir d'opinions admises (*endoxa*), simplement probables. Le raisonnement **éristique**, lui, ne part que de prémisses qui n'ont de l'admis que l'apparence. Pour qui lit Aristote, l'expression « démonstration dialectique » est donc contradictoire (voir « La dialectique d'Aristote : endoxe, problème, instruments » pour l'*endoxon*). Panis l'assume et propose de l'expliquer.",
        },
        {
          b: "p",
          t: "Premier point : des prémisses **incertaines** (opinions, hypothèses) ne sont pas synonymes d'**arbitraires**. Entre la certitude absolue et le caprice, il y a le **vraisemblable reconnu par tous** : c'est là que se loge la rationalité de la dialectique, qui évite à la fois le relativisme et le dogmatisme.",
        },
        {
          b: "h",
          t: "Trois choses à distinguer",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. La dialectique théorisée par Aristote",
              t: "C'est une procédure **formelle** : le dialecticien critique les thèses rivales du point de vue des lieux communs (voir « Les lieux des Topiques »), c'est-à-dire de la forme du discours plus que de son contenu. Il examine le langage, non la réalité : la référence empirique en est exclue (dans les *Parties des animaux*, I, 1, 639a, on apprécie la forme d'une démonstration sans voir comment sont les choses ; Hamelin). Une position est dialectiquement valide si elle ne rencontre **aucune objection** concernant les lieux : critère du tout ou rien.",
            },
            {
              titre: "2. La dialectique pratiquée par Aristote",
              t: "Dans ses ouvrages, il évalue aussi les contenus (les inductions notamment) et compare des positions rivales d'après tous leurs problèmes, formels et empiriques.",
            },
            {
              titre: "3. La démonstration dialectique de Panis",
              t: "La comparaison de positions selon le critère de préférence. Selon Panis, la deuxième et la troisième **coïncident** : sa théorie est la conceptualisation de la démarche effective d'Aristote.",
            },
          ],
        },
        {
          b: "rem",
          titre: "l'objection qui fait avancer",
          t: "Si une position n'est dialectiquement valide que sans objection sur les lieux, il faut constater que toutes les positions connues en rencontrent (cas fréquent). La physique actuelle laisse coexister la relativité générale et la physique quantique, apparemment incompatibles, et reste rationnellement acceptée. Qu'est-ce qui départage alors des positions fausses ou insuffisantes ? La théorie d'Aristote ne répond pas ; c'est précisément ce que fournit le critère de préférence.",
        },
        {
          b: "h",
          t: "La filiation : ce que la démonstration dialectique conserve",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "De la démonstration d'Aristote (apodeixis)",
              t: "Le statut de **procédure de preuve** et la **nécessité** des règles : le critère de préférence implique un ordre nécessaire des positions, comme les règles de déduction un ordre nécessaire des propositions.",
            },
            {
              titre: "De la dialectique d'Aristote",
              t: "La **comparaison critique entre rivales**, mais étendue à **tous** les problèmes (formels et empiriques), non aux seuls lieux communs.",
            },
          ],
        },
        {
          b: "p",
          t: "Le mot **démonstration** change aussi de sens. Chez Aristote, c'est la déduction à partir de prémisses certaines, opposée à la dialectique (qui déduit et induit à partir de prémisses probables). Chez Panis, c'est toute procédure qui montre qu'une position satisfait à ses prétentions : la notion est plus **inclusive**, elle englobe la démonstration aristotélicienne et la dialectique aristotélicienne. Sa thèse est que la démonstration dialectique est la seule procédure de preuve **légitime en contexte de finitude cognitive** : elle réhabilite la dialectique dans son statut de procédure de preuve, sans exiger des prémisses certaines. Pour le détail des règles du jeu dialectique chez Aristote, voir « Le jeu dialectique : questionneur et répondant » ; pour le prolongement moderne (Hamblin, Lorenzen), « Dialogue et dialectique ».",
        },
        {
          b: "h",
          t: "Panis face à Toulmin",
        },
        {
          b: "p",
          t: "Dans le modèle de Toulmin (voir la section « Le garant et le modèle de Toulmin » de « La structure d'un argument »), les garanties sont admises par le sens commun et n'exigent justification que si on les conteste ; on invoque alors les **fondements** (*backing*). Panis relève que cette justification des garanties est à peine évoquée : le sens commun suffit dans la vie courante et en droit, pas dans les sciences ; la nature des fondements n'est pas précisée (ils varient d'un champ à l'autre). Il propose d'y inclure un type d'argumentation, la démonstration dialectique (comparaison de positions rivales), de sorte que le schéma syllogistique, central chez Toulmin, devient secondaire. Le modèle de Toulmin n'est pas invalidé : il est jugé **insuffisant** à lui seul.",
        },
        {
          b: "rem",
          titre: "une prétention modérée n'est pas relativiste",
          t: "Dire « il est presque certain que $p$ » reste défendre $p$ contre non-$p$ ; Toulmin (*Les usages de l'argumentation*, trad. fr., p. 293) le note à propos des prétentions modérées. Le relativisme, lui, tient toutes les positions pour équivalentes. L'idée sera décisive plus bas : modérer sa prétention (« meilleur que les rivales connues ») ne la dissout pas.",
        },
        {
          b: "rem",
          titre: "ce que la thèse annonce d'autre",
          t: "Après avoir traité du vocabulaire épistémologique de base (vrai, connaître), Panis annonce trois conséquences de sa procédure : une autre **logique** (qui n'est plus seulement déductive), d'autres critères de **rationalité**, une autre idée du **progrès** (la « raison dans l'histoire » comme succession de positions meilleures). Il les compare à la méthode des conjectures et réfutations de Popper, qui avait redéfini rationalité, progrès et science. Ce chapitre ne les développe pas.",
        },
        {
          b: "h",
          t: "La démonstration dialectique face à la déduction",
        },
        {
          b: "p",
          t: "La preuve **apagogique** (Lalande) prouve une thèse en excluant toutes les autres thèses alternatives ; c'est une preuve par élimination, plus large que la preuve indirecte qui n'écarte que la proposition contraire (voir « Preuve directe, preuve indirecte »). Panis se demande si la démonstration dialectique n'en est pas un simple cas, puisque, elle aussi, elle justifie une position par les insuffisances des positions concurrentes. Quatre différences.",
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
          titre: "critiquer la déduction n'est pas renier la logique",
          t: "Critiquer la déduction comme procédure de **justification** ne touche pas aux principes de la logique. Les principes d'identité, de non-contradiction et du tiers exclu ne demandent pas de déduction ; la déduction, elle, exige davantage, par exemple que la conclusion soit incluse dans les prémisses. Les axiomes d'un système le montrent : ils respectent ces principes sans se déduire les uns des autres, et l'on souhaite même qu'ils soient **indépendants**. Le postulat des parallèles d'Euclide ne se tire pas des autres axiomes, comme l'ont établi au XIXᵉ siècle les géométries non euclidiennes, et il ne les contredit pas non plus. Respecter les principes n'oblige donc pas à tout déduire (voir « ce qu'une prédication exclut », plus haut). Et, selon Panis, la démonstration dialectique, qui sert à fonder ces principes, ne peut les enfreindre sans se contredire.",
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
          titre: "portée et usages",
          t: "Comme la notion de problème est prise au sens le plus large (falsifications, inconsistances, contradictions externes, lacunes, imprécisions), la démonstration dialectique s'applique à tout énoncé qui prétend à la validité : son champ est illimité, dans l'état actuel des connaissances. En termes kantiens, elle relève de la logique générale (celle de l'usage de l'entendement) plutôt que d'un organon propre à une science. Elle a aussi un usage **didactique** : un cours qui suit le plan dialectique (comme le dialogue du *Ménon*, ou la classe de *Preuves et réfutations* de Lakatos) rend la thèse accessible à un public profane ou hostile.",
        },
      ],
    },
    {
      id: "limites",
      titre: "Limites, écueils et objections : justifier n'est pas choisir",
      blocs: [
        {
          b: "p",
          t: "Appliquant son propre critère à elle-même, Panis consacre la fin de sa thèse aux **insuffisances** de la démonstration dialectique. Ce sont aussi les meilleures objections qu'on puisse lui faire : à toi de juger si les réponses suffisent.",
        },
        {
          b: "h",
          t: "Les limites du critère de préférence",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. Aucune hiérarchie entre prétentions",
              t: "Les prétentions à la validité sont des prédications implicites (« $P$ est non contradictoire avec ce qu'on admet », « $P$ est justifiée », « $P$ fait l'objet d'un consensus »). Si l'une est mise en cause, la prédication ne peut plus être tenue pour vraie, **quelle que soit** la prétention contestée : le résultat est le même. On n'a donc aucune raison objective de les hiérarchiser. En classer certaines comme plus importantes relève de préférences subjectives.",
            },
            {
              titre: "2. On ne sait pas mesurer les problèmes",
              t: "Compter ou peser les problèmes n'est pas fiable : une position peut en rencontrer plus, ou de plus lourds, et rester meilleure (voir la deuxième formule du critère). Pondérer les problèmes relève de choix subjectifs. D'où la **situation type** du critère : on ignore la valeur des prétentions et des problèmes. Hors de cette situation il ne prétend pas s'appliquer.",
            },
            {
              titre: "3. Le critère n'est universel que pour les prédications",
              t: "Il vaut universellement pour juger des **prédications**. Pour des **actions** ou des **objets**, il ne s'applique que de manière occasionnelle ou partielle.",
            },
          ],
        },
        {
          b: "ex",
          titre: "les fusées utilisent Newton",
          t: "La physique de Newton est dépassée par celle d'Einstein. Pour lancer des fusées, on préfère pourtant Newton : mêmes résultats, calculs plus simples. On y fait abstraction de la cohérence externe et de l'adéquation à l'ensemble des faits. Selon Panis, ce n'est pas le critère qui est écarté : c'est lui qui s'applique, **sans modification**, à un nombre restreint de prétentions retenues. Kuhn en conclurait que le choix dépend toujours de critères propres à chaque contexte ; Panis répond qu'il faut alors un critère pour choisir les critères.",
        },
        {
          b: "h",
          t: "Justifier une prédication n'est pas choisir une action",
        },
        {
          b: "p",
          t: "On objecte au critère qu'il échoue à choisir entre des robots (voir l'exemple plus haut) : si l'une des missions est beaucoup plus précieuse, le robot qui la remplit est préférable, même s'il fait moins de choses. Panis répond que l'analogie est **fallacieuse**. Ce que la théorie de la validité juge, ce sont des **prédications** (« le robot B remplit l'objectif 1 » contre « le robot B ne remplit pas l'objectif 1 »), qui ne présupposent aucune hiérarchie entre prétentions. Choisir entre **robots** mobilise d'autres paramètres (valeurs attribuées aux objectifs, coûts, avantages contingents, préférences subjectives) : c'est l'affaire de la théorie de l'action ou du **choix rationnel**.",
        },
        {
          b: "p",
          t: "Les deux se complètent. Le critère contribue au choix rationnel quand les objectifs ont une valeur égale (c'est la situation type). Et la théorie de la validité sert à justifier les **arguments** sur lesquels le choix repose (« l'objectif 2 est prioritaire », « tel robot remplit mieux l'objectif 2 »). Mais il ne suffit pas, car l'avantage contingent et la préférence subjective dépassent la validité.",
        },
        {
          b: "h",
          t: "Les limites de la procédure",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Elle ne garantit pas l'acceptation par tous.** La démonstration établit qu'une position est meilleure que ses rivales, mais pas que le résultat est accepté par tout être rationnel connu : les règles ont pu être mal appliquées, une rivale pertinente ignorée ou mal comprise. Il faut donc la compléter par une **discussion rationnelle**.",
            "**Elle est le plus souvent incomplète.** On ne peut pas intégrer toutes les positions connues : on sélectionne (voir « Recenser les rivales, et choisir » dans « Construire un argument »).",
            "**Elle garde une part de subjectivité.** Interpréter et choisir les rivales n'élimine pas toute erreur humaine : deux personnes qui appliquent le même critère aux mêmes informations peuvent aboutir à des résultats différents. C'est une **procédure** de preuve, non un processus qui mène mécaniquement à la preuve.",
            "**Elle est faillible dans son statut et dans son champ.** Rien ne garantit qu'elle ne sera pas un jour remplacée par une procédure meilleure, ni que de nouvelles données ne limiteront pas son universalité. Cela ne produit pas de contradiction performative, car la prétention à la validité a été définie en excluant l'avenir.",
          ],
        },
        {
          b: "h",
          t: "Entre absolutisme et relativisme : les écueils",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Renoncer à toute validité : impossible",
              t: "« Aucune prétention à la validité n'est légitime » est elle-même une prétention. Le relativisme radical est donc inconsistant (Putnam : il serait contradictoire de soutenir un point de vue tout en prétendant qu'aucun n'est meilleur qu'un autre). On peut renoncer à la validité **universelle** (valable pour tous, en tout temps), non à toute validité : on peut seulement prétendre que sa position est meilleure que les rivales connues.",
            },
            {
              titre: "Ni absolutisme ni relativisme",
              t: "Renoncer à tout fondement absolu ne conduit pas à l'équivalence de toutes les positions ; refuser cette équivalence ne présuppose pas de normes absolues. La démonstration dialectique est **faillible** dans son statut et dans ses résultats, mais elle hiérarchise.",
            },
            {
              titre: "Le fondement ultime devient superflu",
              t: "La quête d'un point d'ancrage du certain, d'un point d'appui d'Archimède, d'une position imprenable ou de raisons suffisantes devient inutile : si une position était absolument fondée, elle serait a fortiori meilleure que toutes ses rivales. L'exigence de fondation absolue est donc un **cas limite** du critère de préférence.",
            },
            {
              titre: "Ni dogmatisme, ni scepticisme, ni compromis",
              t: "Scepticisme et dogmatisme sont contradictoires et irréconciliables : la démonstration dialectique n'en est pas la synthèse. Elle est une position **intermédiaire** qui concilie la prétention à la validité et le fait de la finitude, en invalidant les deux extrêmes. Ni juste milieu mou, ni compromis : une troisième voie.",
            },
            {
              titre: "Un aveu",
              t: "Panis reconnaît qu'elle « entérine une défaite » : renoncer à l'universalité qui découle de la prétention à la validité est un recul par rapport à l'idéal de la pensée rationnelle. Le recul est aussi un gain : c'est ce qui permet de continuer à justifier.",
            },
            {
              titre: "Meilleur n'est pas vrai ni sans défaut",
              t: "Les procédures de justification ne sont pas toutes aussi rigides (Toulmin : des procédures souples incluent les raisonnements risqués). Une position contradictoire et empiriquement pauvre peut être la meilleure si elle satisfait au critère de préférence : la démonstration dialectique ne rejette pas forcément les théories fausses ou insuffisantes. Réfutation n'est pas rejet.",
            },
          ],
        },
        {
          b: "h",
          t: "L'auto-validation : un cercle consenti",
        },
        {
          b: "p",
          t: "La démonstration dialectique se veut une procédure **fondamentale** de preuve : elle prétend définir la nature des bonnes raisons. Elle doit donc se démontrer elle-même (c'est l'« exigence de circularité » de Panis). Il applique son critère à lui-même : il a comparé son critère aux formules rivales et montré qu'il comble une partie de leurs insuffisances, sans que celles-ci résolvent aucun de ses problèmes. Il y voit un **cercle réflexif consistant** qui n'en discrédite aucune autre procédure en l'employant, et qui échappe au trilemme : la régression est évitée par la circularité, et le cercle n'est pas vicieux puisque la procédure ainsi démontrée est cohérente avec ce qu'elle établit. Il note enfin qu'elle est **opérante** : sa thèse entière sert d'exemple détaillé d'application.",
        },
        {
          b: "p",
          t: "Cette auto-validation est **relativisante** : si la méthode ne fonde que « meilleur que les rivales connues » et se démontre elle-même, elle n'est elle-même que meilleure que les procédures connues : cohérente avec la finitude, plus « réaliste » que ses concurrentes, mais pas absolue.",
        },
        {
          b: "p",
          t: "Il y a même un **second cercle**. Une démonstration dialectique n'est valide que si elle passe aussi le test d'une discussion rationnelle (voir « Les limites de la procédure », plus haut). Or elle prétend dire ce que sont les bonnes raisons dans une discussion : si elle passe le test, c'est que la discussion l'emploie déjà. La discussion vérifie la bonne application des règles de la démonstration dialectique, et ces règles fournissent en retour les normes qui jugent la rationalité de la discussion. Cette structure réflexive n'est pas une preuve absolue, mais une cohérence (voir « La démonstration dialectique et la rationalité », section « Limites et portée », du domaine « Théorie de la connaissance » (espace « Philosophie »)).",
        },
        {
          b: "piege",
          titre: "l'objection du cercle commode",
          t: "L'argument d'auto-validation est une **thèse de l'auteur**, non un résultat. On peut objecter que tout procédé peut se justifier de cette façon (« je suis fiable : c'est ce que dit mon critère »), et qu'un cercle réflexif ne distingue pas les procédures correctes des autres. La réponse honnête est que la réflexivité est ici un **test de consistance** (une procédure qui se réfuterait elle-même par son propre critère serait éliminée), non une preuve de correction. Ce qui donne du poids à la démonstration dialectique est qu'elle se soumet en même temps à la **comparaison avec des rivales** (formules concurrentes du critère) et à la discussion rationnelle. Un critère qui ne ferait que se déclarer valide échouerait à cette comparaison. Le débat reste ouvert.",
        },
        {
          b: "h",
          t: "Qu'est-ce qu'un discours scientifique ?",
        },
        {
          b: "def",
          titre: "discours scientifique (définition finale de Panis)",
          t: "Un discours est **scientifique** quand il décrit un processus d'apprentissage : la position défendue comble une partie au moins des insuffisances des rivales **les plus convaincantes**, sans que celles-ci résolvent un seul problème de la position. Trois composantes : **(1)** confronter ; **(2)** examiner les rivales les plus fortes ; **(3)** examiner aussi sa propre position (ses problèmes). Il est d'autant plus scientifique qu'il explicite les problèmes de sa position et esquisse une position meilleure. Il est **non scientifique** ou **pseudo-scientifique** s'il ne confronte pas ou seulement à des rivales peu convaincantes, s'il ne dit pas quel problème la position résout, ou si ses problèmes sont résolus ailleurs.",
        },
        {
          b: "rem",
          titre: "l'objection de Kant",
          t: [
            "On objecte que Kant a montré, dans la « Dialectique transcendantale » de la *Critique de la raison pure*, que la métaphysique dogmatique (celle qui prétend connaître Dieu, l'âme, la liberté) n'est pas une science, alors que ses auteurs confrontent sans cesse leurs positions : la confrontation ne ferait donc pas la scientificité.",
            "Panis répond en trois temps. (1) Kant juge avec un concept de science très exigeant : un système ordonné par des principes, aux conclusions d'une certitude apodictique, qui suit « la voie sûre d'une science » (préface de la seconde édition, 1787) ; sous finitude, ce concept disqualifierait aussi une bonne part des sciences actuelles, qui tâtonnent. (2) Kant n'exclut pas la métaphysique parce que son objet n'est pas empirique, puisqu'il admet les mathématiques et la logique : il l'exclut parce qu'elle n'aboutit qu'à des positions **indécidables**, thèses et antithèses sans arbitre, et il l'établit justement par une confrontation rigoureuse. (3) Cette confrontation a un résultat négatif, le scepticisme envers la métaphysique dogmatique, mais aussi des versants positifs : une métaphysique critique, qui dégage les conditions a priori de l'expérience, et une métaphysique pratique, qui pense les objets suprasensibles sans prétendre les connaître.",
            "Loin de réfuter le critère, Kant le confirme : une position est d'autant plus sérieuse qu'elle se fonde sur une confrontation exhaustive des rivales. Ce critère ne remplace pas celui de la réfutabilité de Popper : il le complète.",
          ],
        },
        {
          b: "rem",
          titre: "corriger le critère de sélection par la rigueur de la confrontation",
          t: "Le nombre des rivales, la **rigueur** de leur reconstruction et l'**impartialité** du choix déterminent le degré de scientificité. Les rivales doivent être choisies parmi les plus solides et parmi celles qui peuvent le plus remettre en cause la position défendue, puis **reconstruites rationnellement** pour corriger leurs défauts contingents (voir « Recenser les rivales, et choisir » dans « Construire un argument »). C'est l'inverse de l'homme de paille : on **renforce** la rivale avant de la comparer (voir « Charité, homme d'acier, concession » dans « Réfuter et répondre aux objections »). Mill avait déjà noté, dans *De la liberté*, que qui ne connaît que son côté d'une question en connaît peu.",
        },
        {
          b: "retenir",
          titre: "limites et écueils",
          t: [
            "Le critère n'ordonne pas les prétentions entre elles et ne sait pas peser les problèmes : il vaut dans la situation type où on ignore leur valeur, et universellement seulement pour juger des prédications.",
            "Justifier une prédication (théorie de la validité) n'est pas choisir une action ou un objet (théorie du choix rationnel) : les deux se complètent.",
            "La démonstration dialectique est faillible, souvent incomplète et en partie subjective ; elle exige un complément de discussion rationnelle.",
            "Renoncer à toute validité est une prétention ; on peut renoncer à l'universelle. La procédure évite l'absolutisme et le relativisme, sans être un compromis entre scepticisme et dogmatisme.",
            "L'auto-validation est une thèse de l'auteur : un test de consistance, non une preuve de correction.",
          ],
        },
      ],
    },
    {
      id: "bilan",
      titre: "Justifier une thèse en pratique, et la suite",
      blocs: [
        {
          b: "h",
          t: "Fiche pratique : justifier une thèse",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Dis à quoi tu prétends** : un fait, une norme, un goût, et surtout *jusqu'où* (valable pour tous, ou meilleure que ce qu'on connaît ?). Voir « Construire un argument ».",
            "**Ne promets pas une fondation absolue.** Annonce ta prétention modérée : « meilleure que les positions rivales connues ».",
            "**Recense les rivales**, choisis les plus solides et les plus dangereuses pour toi, reconstruis-les (principe de charité).",
            "**Pour chaque rivale, dresse ses problèmes et les tiens.** Une objection est un problème seulement si la position ne peut y répliquer ; une résolution compte seulement si elle est justifiée.",
            "**Compare avec le critère** : résous-tu au moins un problème de chacune, sans qu'aucune ne résolve un des tiens ? Si deux positions s'équivalent, dis-le : ne choisis pas à la place des raisons.",
            "**Expose dans l'ordre d'un apprentissage**, de la position la plus naïve à la tienne, avec la déduction pour la clarté et la preuve réflexive pour fonder objections et répliques.",
            "**Soumets à la discussion** : ton résultat est provisoire ; dis ce qui le renverserait, comme Einstein disait sans quelle observation il tiendrait la relativité générale pour insoutenable (voir « Faillibilisme et histoire des réfutations », section « Vraisemblance et corroboration : ce que prétendent encore les chercheurs », du domaine « Philosophie des sciences » (espace « Philosophie »)).",
          ],
        },
        {
          b: "h",
          t: "Les procédures de justification, en un coup d'œil",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déduction", t: "Organise, explicite, rend critiquable. Ne ferme pas la régression ; s'arrête sur des hypothèses." },
            { titre: "Preuve indirecte", t: "Établit ¬P en réfutant P ; ne conclut P que d'une vraie alternative." },
            { titre: "Preuve réflexive", t: "Réfute par autocontradiction non sémantique ; échappe à la régression et au dogme ; résultat surtout négatif." },
            { titre: "Démonstration dialectique", t: "Compare des positions selon le critère de préférence ; établit un « meilleur que les rivales connues », provisoire." },
            { titre: "Discussion rationnelle", t: "Teste le résultat auprès du plus grand nombre de points de vue ; complète les autres." },
          ],
        },
        {
          b: "retenir",
          titre: "ce chapitre",
          t: [
            "**Le problème** : le trilemme d'Agrippa et de Münchhausen (régression, cercle, arrêt dogmatique) interdit la fondation absolue ; il établit la finitude, pas le scepticisme universel.",
            "**La déduction** organise et explicite, sans fonder. La preuve indirecte ne conclut que de contradictoires ; la **preuve réflexive**, par le critère de présupposition, réfute sans régression ni dogme.",
            "**La démonstration dialectique** remplace « vrai pour tous » par « meilleur que les rivales connues » ; le critère de préférence est asymétrique, non transitif en général ; elle justifie le résultat des raisonnements risqués sans les rendre valides.",
            "**Elle a ses limites** : pas de hiérarchie entre prétentions, pas de mesure des problèmes, une part de subjectivité ; justifier n'est pas choisir.",
            "**Elle évite deux écueils** : l'absolutisme (« vrai pour tous ») et le relativisme (« toutes les positions se valent »).",
          ],
        },
        {
          b: "h",
          t: "La suite",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Construire un argument »", t: "Les prétentions à la validité, l'exposé par comparaison, le recensement et le choix des rivales." },
            { titre: "« Évaluer un argument »", t: "Induction, analogie, meilleure explication, probabilités : l'évaluation des raisonnements risqués." },
            { titre: "« Réfuter et répondre aux objections »", t: "Rétorsion comme tactique, réduction à l'absurde, dilemme, charge de la preuve, principe de charité." },
            { titre: "« Dialogue et dialectique »", t: "Les règles du dialogue, la logique dialogique de Lorenzen, la défense de Dung." },
            { titre: "« La dialectique d'Aristote » et « Le jeu dialectique »", t: "La théorie d'Aristote dont ce chapitre discute la filiation (logique « Syllogistique »)." },
          ],
        },
      ],
    },
  ],
  exercices: ([
    qcm("j1", 1, ["trilemme"], "Quelles sont les trois issues du trilemme de Münchhausen, quand on cherche à justifier une thèse ?", [
      o("La régression à l'infini, le cercle et l'arrêt dogmatique.", "C'est le trilemme de Hans Albert : chaque justification demande à son tour une justification ; on ne peut que continuer sans fin, tourner en rond, ou s'arrêter sur une proposition admise sans preuve.", true),
      o("L'induction, la déduction et l'abduction.", "Ce sont trois types d'inférence, non trois issues d'une chaîne de justification."),
      o("Le désaccord, la relativité et l'hypothèse.", "Ce sont trois des cinq modes d'Agrippa ; Albert juge le désaccord et la relativité superflus et en retient trois autres (régression, cercle, arrêt dogmatique, ce dernier correspondant à l'hypothèse)."),
    ]),
    vf("j2", 1, ["trilemme"], "Le trilemme de Münchhausen n'a aucun précédent avant le XXᵉ siècle.", false, "Albert (1968) reprend les modes d'Agrippa rapportés par Sextus Empiricus ; un trilemme voisin (dogmatisme, régression, psychologisme) avait été formulé par Fries au XIXᵉ siècle. Le nom vient de l'image du baron de Münchhausen se tirant du marais par les cheveux."),
    qcm("j3", 1, ["directe-indirecte"], "Que fait une preuve indirecte (apagogique) d'une proposition $P$ ?", [
      o("Elle conclut la vérité de $P$ de la fausseté de la proposition opposée.", "C'est la définition de Kant : on conclut une vérité de la fausseté de son opposée, au lieu de la prouver à partir de principes.", true),
      o("Elle part de principes tenus pour vrais et en tire $P$ par étapes.", "C'est la preuve directe (ostensive)."),
      o("Elle s'appuie sur l'autorité de quelqu'un qui a soutenu $P$.", "C'est un argument d'autorité, qui n'est pas une preuve apagogique."),
    ]),
    vf("j4", 1, ["contraires"], "En réfutant « tous les cygnes sont blancs », on établit « aucun cygne n'est blanc ».", false, "Ces deux propositions sont contraires : elles peuvent être fausses ensemble (il y a des cygnes blancs et des cygnes noirs). Seule la fausseté de la **contradictoire** (« quelque cygne n'est pas blanc » pour la première) autorise à conclure."),
    qcm("j5", 1, ["autocontradiction"], "Dit à voix haute, l'énoncé « Je suis muet » est :", [
      o("une contradiction performative : il contredit ce que fait celui qui parle, sans être contradictoire en soi.", "Parler n'est pas la condition de tout énoncé (on écrit, on fait des signes) : l'énoncé n'est pas opposé aux présupposés de toute proposition ; il ne contredit que l'acte du locuteur.", true),
      o("une autocontradiction sémantique : ses termes s'opposent.", "Aucun de ses termes n'en nie un autre : « être muet » et « être humain » ne se contredisent pas."),
      o("une autocontradiction dialectique : il contredit les présupposés de toute proposition.", "Il suppose un locuteur qui parle, mais ce n'est pas un présupposé de **toute** proposition."),
    ]),
    vf("j6", 1, ["objection"], "Dès qu'une objection est formulée contre une position, celle-ci rencontre un problème.", false, "Un problème n'existe que lorsque la position **ne peut pas répliquer** à l'objection. Si la position établit que l'objection est non applicable ou non fondée, il n'y a pas de problème."),
    qcm("j7", 1, ["preference"], "Quel est le critère de préférence de Panis ?", [
      o("*B* est meilleure que *A* si au moins un problème de *A* est résolu par *B* et si aucun problème de *B* n'est résolu par *A*.", "C'est la formule retenue : elle tient compte du fait que toutes les positions ont des problèmes, et elle évite la réciprocité.", true),
      o("*B* est meilleure que *A* si *B* ne rencontre aucun problème.", "Presque aucune position n'est sans problème : le critère ne classerait presque rien (c'est sa première formule, rejetée)."),
      o("*B* est meilleure que *A* si *B* rencontre moins de problèmes que *A*.", "On ne sait pas mesurer les problèmes, et une position à plus de problèmes peut être meilleure (relativité générale) : deuxième formule, rejetée."),
    ]),
    qcm("j8", 2, ["trilemme"], "« Je crois mon horoscope car il s'est toujours révélé exact. — Comment sais-tu qu'il est exact ? — Il l'affirme chaque matin dans ses colonnes. » À quelle issue du trilemme correspond cette suite ?", [
      o("Le cercle : la fiabilité de l'horoscope est garantie par l'horoscope lui-même.", "La conclusion (il est fiable) est présupposée dans la raison avancée (il le dit) : c'est un diallèle.", true),
      o("La régression à l'infini.", "On ne continue pas de chercher une raison nouvelle : on revient au point de départ."),
      o("L'arrêt dogmatique.", "On n'a pas posé un principe sans justification : on a justifié la thèse par elle-même."),
    ]),
    qcm("j9", 2, ["trilemme", "finitude"], "« Pourquoi acceptes-tu cela ? — C'est évident. » Quelle remarque convient, d'après ce chapitre ?", [
      o("On s'arrête sur une évidence : c'est un arrêt dogmatique, et rien ne garantit que ce qui paraît évident aujourd'hui ne sera pas remis en cause demain.", "La relativité restreinte a invalidé l'idée « évidente » que deux personnes nées le même jour ont toujours le même âge, quel que soit le point de vue.", true),
      o("C'est une preuve complète : l'évidence est la meilleure des justifications.", "L'évidence a été prise en défaut ; elle suffit pour les besoins de la vie courante, non pour une fondation absolue."),
      o("C'est une régression à l'infini.", "Au contraire, la chaîne est arrêtée sur l'évidence."),
    ]),
    vf("j10", 2, ["finitude"], "Le trilemme de Münchhausen prouve qu'aucune thèse n'est mieux justifiée qu'une autre.", false, "Il vise la fondation absolue : il établit au plus que toute proposition est faillible, non que toutes les propositions se valent. Passer de l'un à l'autre est un glissement vers le relativisme."),
    qcm("j11", 2, ["directe-indirecte"], "Quel est le rapport entre le *modus tollens* et la preuve par l'absurde ?", [
      o("Le *modus tollens* est un cas de la réfutation par l'absurde ; la réduction à l'absurde classique conclut davantage (elle permet de conclure $φ$ de l'absurdité de $¬φ$).", "De $φ → ψ$ et $¬ψ$, on suppose $φ$, on obtient $ψ$ puis une contradiction, d'où $¬φ$ : cela n'emploie que l'introduction de la négation. Conclure $φ$ de la contradiction de $¬φ$ exige en plus la double négation.", true),
      o("Ce sont deux noms de la même règle.", "Le *modus tollens* est une forme particulière ; la réduction classique est plus forte (elle n'est pas valide en logique intuitionniste)."),
      o("Le *modus tollens* est plus fort que la réduction à l'absurde.", "C'est l'inverse : il en est un cas particulier."),
    ]),
    {
      id: "j12",
      niveau: 2,
      notions: ["presupposition", "directe-indirecte"],
      type: "validite",
      consigne: "Soit $p$ : « la thèse *tout ce que je dis est faux* est vraie ». Si elle est vraie, elle est fausse (elle fait partie de ce que dit le locuteur). Conclure qu'elle est fausse est-il valide ?",
      premisses: ["p → ¬p"],
      conclusion: "¬p",
      explication: "Oui : c'est l'**autoréfutation**. On suppose $p$, on obtient $¬p$ puis $⊥$ : la règle d'introduction de la négation conclut $¬p$. Cette preuve est acceptée même par la logique intuitionniste. Elle ne montre pas que la thèse contraire est vraie : seulement que celle-ci est insoutenable.",
    },
    {
      id: "j13",
      niveau: 2,
      notions: ["autocontradiction", "presupposition"],
      type: "formaliser",
      phrase: "Si cette thèse est vraie, alors elle est fausse.",
      dictionnaire: { p: "cette thèse est vraie" },
      attendue: "p → ¬p",
      explication: "La phrase est une conditionnelle dont l'antécédent est $p$ et le conséquent la négation de $p$. C'est la forme logique d'une autoréfutation.",
    },
    qcm("j14", 2, ["autocontradiction"], "Laquelle de ces propositions est une autocontradiction pragmatique **transcendantale** ?", [
      o("« Je suis incapable de m'exprimer. »", "Elle invoque une condition nécessaire de toute énonciation (pouvoir s'exprimer) : son énonciation la contredit, et cette contradiction ne tient pas à un trait contingent du locuteur.", true),
      o("« Je ne parle pas un mot de français » (dit en français).", "Autocontradiction pragmatique, mais **contingente** : parler français n'est pas une condition de toute énonciation."),
      o("« Certains cygnes noirs ne sont pas des cygnes. »", "Autocontradiction sémantique : ses termes s'opposent, sans rapport avec l'acte d'énoncer."),
    ]),
    qcm("j15", 2, ["objection"], "« La relativité générale ne prédit pas le développement des bactéries. » Que peut répondre la théorie ?", [
      o("L'objection est non applicable : prédire le développement des bactéries ne fait pas partie de ses prétentions.", "C'est le premier type de réplique : l'objection ne touche aucune prétention à la validité de la position.", true),
      o("L'objection est applicable mais déjà traitée.", "Il n'y a rien à traiter : la théorie ne prétend pas couvrir ce domaine."),
      o("L'objection est un problème pour la théorie.", "Un problème ne surgit que si la prétention visée est effectivement émise et non satisfaite."),
    ]),
    vf("j16", 2, ["risques", "demonstration"], "Selon Panis, la démonstration dialectique montre que l'inférence « quelques corbeaux sont noirs, donc tous » est valide.", false, "Elle ne rend pas l'induction valide : elle justifie le **résultat** (« tous les corbeaux sont noirs, dans l'état actuel des connaissances ») par un autre raisonnement, comparatif. La déduction a raison de juger l'induction invalide."),
    qcm("j17", 2, ["vrai-valide"], "Qu'est-ce qu'une position « vraisemblable » au sens de Panis ?", [
      o("Une position qui résout une partie des problèmes de ses rivales et ne rencontre actuellement aucun problème.", "C'est l'absence actuelle d'objections pertinentes sur toutes ses prétentions : elle ne garantit pas qu'il n'y en aura jamais.", true),
      o("Une position probable au sens des statistiques.", "Panis ne parle pas de probabilité mathématique ; il distingue d'ailleurs le vérisimilaire du « probable » de Russell."),
      o("Une position acceptée par tous les êtres rationnels de tous les temps.", "C'est la validité universelle, que la finitude interdit de revendiquer."),
    ]),
    vf("j18", 2, ["aristote"], "Chez Aristote, la démonstration raisonne à partir de prémisses vraies et premières, la dialectique à partir d'opinions admises : l'expression « démonstration dialectique » y est donc contradictoire.", true, "C'est le point de départ de Panis (*Topiques* I, 1) : il propose de donner à « démonstration » un sens plus large que l'*apodeixis* d'Aristote pour que l'expression ne soit plus contradictoire."),
    {
      id: "j19",
      niveau: 3,
      notions: ["contraires", "directe-indirecte"],
      type: "validite",
      consigne: "Soit $p$ : « tous les cygnes sont blancs » et $q$ : « aucun cygne n'est blanc ». Elles ne peuvent être vraies ensemble. On réfute $p$ (un cygne noir). Peut-on conclure $q$ ?",
      premisses: ["¬(p ∧ q)", "¬p"],
      conclusion: "q",
      explication: "Non. Contre-modèle : $p$ et $q$ toutes deux fausses (il existe des cygnes blancs et des cygnes noirs). Une preuve indirecte exige des propositions **contradictoires** ; $p$ et $q$ sont seulement contraires.",
    },
    qcm("j20", 3, ["finitude", "trilemme"], "Panis cite l'exemple de la douleur (qu'on est convaincu d'avoir en se pinçant violemment). Quelle prémisse du trilemme cet exemple met-il en cause ?", [
      o("Celle selon laquelle tout arrêt de la chaîne est un arrêt dogmatique, c'est-à-dire une proposition imposée sans justification.", "La douleur s'impose sans qu'il y ait besoin de la justifier : il y aurait donc des arrêts non dogmatiques. (L'exemple est discuté.)", true),
      o("Celle selon laquelle la régression est infinie.", "L'exemple ne porte pas sur la régression."),
      o("Celle selon laquelle tout cercle est vicieux.", "Panis conteste aussi cette prémisse, mais par un autre argument (certaines procédures fondamentales de preuve ne peuvent se justifier sans cercle)."),
    ]),
    qcm("j21", 3, ["directe-indirecte"], "Selon Kant (*Critique de la raison pure*, A 789 / B 817), que ne donne pas une preuve apagogique ?", [
      o("La compréhension de la manière dont la vérité tient à ses fondements : elle donne de la certitude, mais pas la vue des sources de la vérité.", "La preuve ostensive montre pourquoi c'est vrai ; la preuve par l'absurde montre seulement que ce ne peut être autrement. Kant en fait un expédient de secours.", true),
      o("La certitude.", "Elle donne bien de la certitude : c'est ce qu'on lui accorde."),
      o("La fausseté de la proposition opposée.", "C'est précisément ce qu'elle établit."),
    ]),
    qcm("j22", 3, ["presupposition"], "Quelqu'un défend, en argumentant, la thèse : « il n'y a aucune raison de croire quoi que ce soit. » Pourquoi la rétorsion est-elle ici décisive ?", [
      o("Parce que l'acte d'argumenter présuppose qu'il y a des raisons, ce que la thèse nie : l'autocontradiction est dialectique.", "C'est le critère de présupposition : la présupposition niée (il peut y avoir des raisons) est nécessaire à toute argumentation.", true),
      o("Parce que celui qui la défend ne la met pas lui-même en pratique.", "C'est un *tu quoque* : il vise la personne, non la thèse."),
      o("Parce que la thèse contraire est prouvée par l'absence de preuve de celle-ci.", "L'absence de preuve ne prouve pas la thèse contraire : la rétorsion réfute l'insoutenabilité de la thèse, rien de plus."),
    ]),
    nb("j23", 3, ["preference"], "Trois positions : *A* a deux problèmes (*a1*, *a2*), *B* un (*b1*), *C* deux (*c1*, *c2*). *B* résout *a1* ; *C* résout *a2* et *b1* ; *A* résout *c1* ; *B* résout *c2*. Combien de couples (*X*, *Y*) vérifient « *X* est meilleure que *Y* » d'après le critère de préférence ?", 1, "Seul *B* est meilleure que *A* : *B* résout *a1*, et *A* ne résout aucun problème de *B*. *C* et *A* sont équivalentes (*C* résout *a2*, *A* résout *c1*), de même *C* et *B* (*C* résout *b1*, *B* résout *c2*) : aucune n'est préférée. Total : 1."),
    qcm("j24", 3, ["apprentissage", "preference"], "Deux robots pour Mars, trois missions de même valeur (photos, climat, échantillons) : *A* en réussit deux (photos, climat), *B* une (échantillons). Que dit le critère de préférence ?", [
      o("Aucun n'est préférable à l'autre : chacun comble une insuffisance de l'autre ; le mieux est d'envoyer les deux.", "Chaque robot résout un problème de l'autre : les positions sont équivalentes, malgré le nombre inégal de missions réussies.", true),
      o("*A* est meilleur, car il remplit davantage de missions.", "Compter les missions revient à compter les problèmes, ce que le critère ne fait pas : la mission la plus lourde peut ne pas être celle qu'on pense."),
      o("*B* est meilleur, car il remplit la mission la plus inédite.", "Cela suppose une hiérarchie entre missions, hors de la situation type du critère ; cela relève du choix rationnel, non de la validité."),
    ]),
    qcm("j25", 3, ["risques", "demonstration"], "En quoi la solution comparative des raisonnements risqués diffère-t-elle d'une justification de l'induction par un principe d'uniformité de la nature ?", [
      o("Elle ne présuppose aucun principe d'uniformité ni habitude psychologique : elle compare des positions, et peut même justifier la thèse de l'uniformité par ses conséquences.", "On montre que renoncer à la stabilité de la réalité conduirait à des conduites absurdes : la thèse de la continuité est donc meilleure que la contraire.", true),
      o("Elle montre que le principe d'uniformité est une vérité nécessaire.", "Panis ne soutient pas cela : la thèse de la continuité est seulement meilleure que ses rivales."),
      o("Elle rend l'induction valide en logique déductive.", "L'induction reste non valide ; c'est son résultat qui est justifié autrement."),
    ]),
    vf("j26", 3, ["ecueils"], "Dire « aucune prétention à la validité n'est légitime » est une manière de renoncer à toute prétention à la validité.", false, "C'est lui-même une prétention : on avance la thèse comme légitime. Le relativisme radical est donc inconsistant. On peut seulement renoncer à la validité **universelle**."),
    qcm("j27", 3, ["aristote", "demonstration"], "Que conserve la démonstration dialectique de la **dialectique** d'Aristote, selon Panis ?", [
      o("La comparaison critique entre positions rivales, étendue à tous les problèmes (formels et empiriques) et non aux seuls lieux communs.", "C'est l'héritage de la dialectique ; de la démonstration (*apodeixis*), elle garde le statut de procédure de preuve et la nécessité des règles.", true),
      o("L'exigence que les prémisses soient vraies et premières.", "C'est la caractéristique de la démonstration aristotélicienne, que Panis n'exige pas."),
      o("L'exclusion de toute référence empirique.", "C'est une particularité de la dialectique **théorisée** par Aristote ; Panis l'étend aux problèmes empiriques, comme Aristote le faisait dans sa pratique."),
    ]),
    vf("j28", 3, ["deduction"], "Un raisonnement circulaire (« $p$ ; donc $p$ ») est logiquement invalide, c'est pourquoi la déduction ne peut pas fermer la régression par un cercle.", false, "Il est **valide** (de $p$ on déduit $p$). Il est proscrit comme justification parce qu'une conclusion ne peut pas être sa propre raison : exigence épistémique, non règle logique. Il permettrait de « prouver » n'importe quelle thèse à partir d'elle-même."),
    qcm("j29", 3, ["deduction", "demonstration"], "Pourquoi un exposé fait de fragments juxtaposés est-il, selon Panis, moins fondé qu'un exposé suivant une démarche prédéfinie ?", [
      o("Parce qu'il s'immunise contre la critique : on ne voit pas où il s'appuie sur quoi, ce qui peut même éveiller le soupçon de vouloir tromper.", "C'est l'une des fonctions résiduelles de la démarche hypothético-déductive : l'explicitation et la traçabilité facilitent la critique.", true),
      o("Parce qu'il est toujours invalide.", "Un exposé fragmentaire n'est pas forcément invalide ; il est plus difficile à critiquer."),
      o("Parce que la déduction fonde absolument la thèse exposée.", "La déduction ne fonde pas de façon absolue ; son apport est de clarifier et de rendre critiquable."),
    ]),
    nb("j30", 4, ["preference", "apprentissage"], "Trois positions *A*, *B*, *C* ont chacune un seul problème (*a*, *b*, *c*). *B* résout *a*, *C* résout *b*, *A* résout *c* ; il n'y a aucune autre résolution. Combien de couples (*X*, *Y*) vérifient « *X* est meilleure que *Y* » ?", 3, "*B* est meilleure que *A* (*B* résout *a* ; *A* ne résout pas *b*), *C* est meilleure que *B* (*C* résout *b* ; *B* ne résout pas *c*), *A* est meilleure que *C* (*A* résout *c* ; *C* ne résout pas *a*) : trois préférences en **cycle**. La relation n'est pas transitive (on n'a pas *C* meilleure que *A*, mais le contraire)."),
    qcm("j31", 4, ["reflexive"], "Laquelle de ces justifications est une **autofondation dialectique** et non une pétition de principe ?", [
      o("« Tu ne peux pas contester que tu as des raisons de ce que tu dis sans en donner : en contestant, tu en fournis un exemple. »", "La thèse n'est pas posée comme prémisse : c'est l'acte de la contester qui la suppose.", true),
      o("« Ce livre est vrai, car il l'affirme lui-même. »", "Pétition : rien n'oblige l'interlocuteur à tenir le livre pour fiable avant d'avoir admis sa thèse."),
      o("« Je ne me trompe jamais, comme je l'ai toujours dit. »", "Pétition : la thèse est posée dans la prémisse, sans que rien oblige l'autre à l'accepter."),
    ]),
    qcm("j32", 4, ["reflexive", "contraires"], "Hösle veut établir qu'il existe des propositions universelles en réfutant « toute proposition est hypothétique ». Quelle est l'objection de Panis ?", [
      o("La disjonction de départ (« ou bien il existe des propositions universelles, ou bien toute proposition est hypothétique ») n'est pas démontrée : il existe peut-être des positions intermédiaires.", "Les deux membres ne sont pas contradictoires : réfuter l'un ne prouve pas l'autre. La preuve de Hösle établit seulement l'inconsistance du relativisme radical.", true),
      o("L'argument est invalide : de $q → ¬q$ on ne peut pas conclure $¬q$.", "C'est faux : de $q → ¬q$ on conclut bien $¬q$ ; l'argument est valide, c'est une de ses prémisses qui est douteuse."),
      o("Il ne s'applique pas à lui-même.", "Il s'applique à lui-même, comme toute preuve réflexive ; le problème est ailleurs."),
    ]),
    {
      id: "j33",
      niveau: 4,
      notions: ["directe-indirecte", "reflexive"],
      type: "validite",
      consigne: "« Si je suppose la thèse fausse, alors elle est vraie ; donc elle est vraie » (la *consequentia mirabilis*). Cette inférence est-elle valide en logique classique ?",
      premisses: ["¬p → p"],
      conclusion: "p",
      explication: "Oui en logique classique : supposer $¬p$ mène à $p$, d'où $⊥$, d'où $p$ par réduction à l'absurde (RAA). La dernière étape n'est pas acceptée en logique intuitionniste, qui ne conclut $p$ de l'absurdité de $¬p$ que dans certains cas. À distinguer de $p → ¬p ⊢ ¬p$, valide aussi en intuitionnisme.",
    },
    qcm("j34", 4, ["limites"], "Quelle est une limite du critère de préférence reconnue par Panis ?", [
      o("On ne sait pas mesurer les problèmes ni hiérarchiser les prétentions : le critère est formulé pour une situation type où l'on ignore leur valeur.", "Pondérer les problèmes ou classer les prétentions relève de choix subjectifs ; hors de cette situation le critère ne prétend pas s'appliquer.", true),
      o("Il ne s'applique pas aux prédications.", "C'est l'inverse : il est universellement applicable aux prédications seulement."),
      o("Il exige que la meilleure position n'ait aucun problème.", "La position meilleure peut rencontrer des problèmes : le critère le prévoit expressément."),
    ]),
    qcm("j35", 4, ["limites"], "On objecte : « selon votre critère, deux robots sont équivalents même si l'un remplit la mission de loin la plus précieuse ». Quelle est la réponse de Panis ?", [
      o("L'analogie est fallacieuse : le critère juge des prédications, non des robots ; choisir un robot relève du choix rationnel, que le critère complète sans le remplacer.", "Les prédications rivales (« le robot remplit l'objectif 1 » contre « ne le remplit pas ») ne supposent pas de hiérarchie ; choisir un robot mobilise coûts, valeurs et préférences, qui dépassent la validité.", true),
      o("Le critère est faux, il faut le remplacer par un critère pondéré.", "Panis refuse de pondérer : on ne dispose d'aucun moyen objectif de mesurer les conséquences d'un problème."),
      o("Il suffit d'ignorer la mission la moins précieuse.", "Ignorer un problème n'est pas le résoudre."),
    ]),
    qcm("j36", 4, ["objection", "preference"], "Une théorie *A*, mise en difficulté par une objection, ajoute une hypothèse *ad hoc* qui la résout. Que s'est-il passé, selon Panis ?", [
      o("On a obtenu une **autre** position *A'* ; *A*, elle, n'a pas répliqué. Le critère de préférence peut comparer *A'* à *A* et à ses rivales.", "Modifier une position à cause d'une objection, même peu, c'est admettre qu'elle était au moins en partie fondée : seule la position modifiée répond.", true),
      o("*A* a répliqué à l'objection.", "Une réplique établit que l'objection est non fondée, sans modifier la position."),
      o("L'objection n'était pas un problème.", "C'en était un pour *A* : elle n'a pu y répliquer."),
    ]),
    qcm("j41", 4, ["preference"], "Pourquoi Panis rejette-t-il le critère « avoir le moins de problèmes » ?", [
      o("Une position peut avoir plus de problèmes, et de plus importants, et pourtant résoudre tous ceux de sa rivale (Einstein et Newton) ; on ne sait pas non plus mesurer la valeur qualitative des problèmes.", "Les problèmes n'ont pas le même poids ; le nombre d'énoncés touchés n'est ni nécessaire ni suffisant.", true),
      o("Parce qu'aucune position ne rencontre jamais de problème.", "Au contraire, presque toutes en rencontrent, et c'est pourquoi on compare."),
      o("Parce qu'il favorise toujours la position la plus ancienne.", "Aucun lien avec l'ancienneté."),
    ]),
    qcm("j42", 4, ["preference"], "Quel défaut Panis reproche-t-il à la troisième formule (*B* est meilleure si elle résout tout ou partie des problèmes de *A*) ?", [
      o("La réciprocité : *A* peut aussi résoudre un problème de *B*, et la formule favorise alors les deux positions.", "D'où la condition supplémentaire du critère retenu : *A* ne résout aucun problème de *B*.", true),
      o("Elle suppose que *B* n'a aucun problème.", "La troisième formule tient justement compte de ce que toutes les positions en ont."),
      o("Elle oblige à compter les problèmes.", "C'est le défaut de la deuxième formule."),
    ]),
    qcm("j37", 5, ["ecueils", "reflexive"], "On objecte à Panis : « toute procédure peut se justifier elle-même, ton auto-validation ne prouve donc rien ». Quelle réponse est la plus juste ?", [
      o("La réflexivité y est un test de consistance, non une preuve de correction : la procédure est aussi soumise à la comparaison avec des rivales et à la discussion rationnelle. Le débat reste ouvert.", "L'auto-validation est une thèse de l'auteur ; ce qui lui donne du poids est qu'un critère qui se contenterait de se déclarer valide échouerait à la comparaison.", true),
      o("Le cercle n'est jamais vicieux : toute procédure qui se fonde elle-même est correcte.", "C'est exactement ce que l'objection dénonce ; Panis ne le soutient pas."),
      o("La démonstration dialectique n'a pas besoin de se justifier.", "Elle prétend être fondamentale : elle doit se démontrer elle-même (exigence de circularité)."),
    ]),
    qcm("j38", 5, ["presupposition", "trilemme", "finitude"], "Un sceptique conclut du trilemme que « rien ne peut être justifié ». Quelle réponse est la plus complète ?", [
      o("Il donne une raison à l'appui de sa thèse : il présuppose qu'une justification est possible (autocontradiction dialectique). Le trilemme, lui, n'établit que la finitude. Reste le pyrrhonien qui s'abstient de toute thèse : la rétorsion ne l'atteint pas, mais il ne peut plus prétendre à aucune validité.", "Elle applique le critère de présupposition, corrige le glissement de la finitude au scepticisme universel et signale la limite de la rétorsion.", true),
      o("Il est de mauvaise foi, car lui-même s'appuie sur des raisons dans la vie quotidienne.", "C'est un *tu quoque* : il attaque la personne."),
      o("Il a raison : le trilemme montre qu'aucune justification ne vaut mieux qu'une autre.", "Le trilemme vise la fondation absolue, non l'écart de valeur entre justifications."),
    ]),
    vf("j39", 5, ["vrai-valide", "limites"], "Une position peut être meilleure que ses rivales, au sens du critère de préférence, et pourtant fausse.", true, "Elle peut résoudre des problèmes de ses rivales tout en rencontrant des problèmes que personne ne résout, qui la réfutent. L'usage courant interdit « faux et vrai » : on ne confond donc pas « valide » (meilleur) et « vrai »."),
    qcm("j40", 5, ["reflexive", "autocontradiction"], "Un dialéthéiste objecte à la preuve réflexive de la non-contradiction. Quelle est la formulation la plus juste de ce qu'il peut dire ?", [
      o("La preuve suppose que nier la non-contradiction oblige à tout accepter ; les logiques paraconsistantes refusent cette explosion, et la preuve ne l'atteint que si l'on montre que sa négation exclut quelque chose de déterminé.", "C'est le point d'appui de la discussion : la rétorsion d'Aristote repose sur l'idée que dire quelque chose, c'est exclure son contraire.", true),
      o("La preuve est invalide car elle est circulaire.", "Un cercle n'est pas invalide logiquement ; la question est de savoir si c'est une autofondation ou une pétition."),
      o("La preuve établit que tout est contradictoire.", "Elle ne l'établit pas : au plus que la négation de la non-contradiction est insoutenable pour qui énonce quelque chose."),
    ]),
    qcm("j43", 2, ["objection"], "Chez Panis, qu'est-ce qu'un problème pour une position ?", [
      o("Une objection à laquelle elle n'a pas de réplique.", "Les objections qu'elle écarte ne sont pas des problèmes ; celui-ci est toujours reconnu par la position qui le rencontre.", true),
      o("Toute objection qu'on lui oppose.", "Si elle sait y répondre, ce n'est pas un problème."),
      o("Toute prétention qu'elle affiche.", "Une prétention satisfaite n'est pas un problème."),
      o("Seulement une contradiction interne.", "Le problème au sens large est la non-satisfaction d'une prétention quelconque (cohérence externe, justification, etc.)."),
    ]),
    qcm("j44", 3, ["objection"], "Einstein conteste les conditions des mesures de Miller (variations de température) : au sens de Panis, de quoi s'agit-il ?", [
      o("D'une réplique : la position reste inchangée.", "Répliquer laisse la position telle quelle ; résoudre suppose de changer de position (comme avec la relativité générale).", true),
      o("D'une résolution d'un problème de la relativité restreinte.", "Une résolution passe par une autre position ; ici la théorie ne change pas."),
      o("D'un problème pour la relativité.", "Une objection qui reçoit une réplique n'est pas un problème."),
    ]),
    vf("j45", 4, ["objection"], "Pour Panis, une position qui ignore un problème de sa rivale le résout.", false, "Ignorer n'est pas résoudre : sinon la position qui traiterait le moins de sujets serait la meilleure (Newton résoudrait les problèmes quantiques). Un problème peut être ignoré et non résolu, jamais ignoré et résolu."),
    qcm("j46", 4, ["objection"], "Deux positions concurrentes ne répliquent chacune à aucune objection de l'autre. Que peut-on en dire ?", [
      o("Chacune pose un problème à l'autre.", "C'est le quatrième cas ; si les deux répliquaient, elles seraient identiques, donc non concurrentes.", true),
      o("Elles sont identiques.", "Ce serait le cas où les deux répliquent."),
      o("Seule l'une des deux rencontre un problème.", "Cela correspond aux cas où une seule réplique."),
    ]),
    vf("j47", 3, ["demonstration"], "Pour Panis, la démonstration dialectique établit que la position défendue est vraie.", false, "Elle n'établit que « X est meilleure que les rivales connues », et provisoirement : un nouveau fait ou une nouvelle position peut inverser l'ordre. Elle évite ainsi l'absolutisme comme le relativisme."),
    qcm("j48", 4, ["demonstration"], "Quelle relation Panis retient-il entre la déduction et la démonstration dialectique ?", [
      o("Une complémentarité subordonnée : la déduction organise et assure la cohérence interne de chaque position, mais la dialectique décide de l'acceptabilité.", "La déduction est nécessaire mais non décisive ; elle ne peut ni remplacer la dialectique ni lui être préférée.", true),
      o("La dialectique est une déduction cachée, dont le critère serait la prémisse.", "Panis l'écarte : le critère et les problèmes sont eux-mêmes établis par des démonstrations dialectiques."),
      o("La dialectique remplace entièrement la déduction.", "Elle l'intègre au contraire, puisque la meilleure position reprend les apports des rivales."),
    ]),
    vf("j49", 3, ["face-deduction"], "Une preuve apagogique prouve une thèse en excluant toutes les autres thèses alternatives.", true, "C'est la définition rapportée de Lalande ; la démonstration dialectique, plus modeste, n'exclut que les thèses actuellement connues."),
    qcm("j50", 4, ["face-deduction"], "Pourquoi la démonstration dialectique doit-elle exposer des arguments directs (ostensifs), alors que l'apagogie en dispense ?", [
      o("En finitude, la position défendue peut elle aussi être fausse ou insuffisante : il ne suffit pas que les autres échouent, il faut montrer qu'elle satisfait le critère de préférence.", "L'apagogie suppose que les rivales épuisent tous les possibles ; la démonstration dialectique ne le suppose pas.", true),
      o("Parce que la démonstration dialectique ne s'intéresse qu'à la proposition contraire.", "C'est la preuve indirecte qui n'élimine que la contraire ; la dialectique parcourt toutes les rivales connues."),
      o("Parce qu'une preuve indirecte est toujours invalide.", "La preuve indirecte est valide en logique déductive."),
    ]),
    qcm("j51", 4, ["apprentissage"], "Au sens de Panis, que sont deux positions « indécidables » ?", [
      o("Deux positions équivalentes pour le critère (chacune résout une partie des problèmes de l'autre) : aucun critère ne les départage.", "C'est l'indécidable des pyrrhoniens (*anepikritos*), sans conséquence si une troisième position les dépasse.", true),
      o("Deux positions dont aucune ne se démontre dans un système formel.", "C'est l'indécidabilité ou l'indépendance du logicien, qui n'est pas celle de Panis."),
      o("Deux positions qu'aucun procédé effectif ne permet de décider.", "C'est la décidabilité d'un système, au sens de Church et Turing."),
    ]),
    qcm("j52", 5, ["apprentissage"], "Quand deux positions sont équivalentes, comment Quine nomme-t-il l'attitude qui les garde ensemble sous diverses formes ?", [
      o("L'attitude œcuménique.", "Elle tolère plusieurs positions équivalentes, par opposition à l'attitude sectaire qui n'en retient qu'une.", true),
      o("L'attitude sectaire.", "Elle ne retient qu'une des positions équivalentes."),
      o("L'attitude pyrrhonienne.", "Le pyrrhonisme suspend le jugement ; ce n'est pas la distinction de Quine."),
    ]),
    qcm("j56", 1, ["exclusion"], "Laquelle de ces propositions est exclue par « la table est verte », au titre de la non-contradiction ?", [
      o("« La table est bleue. »", "Même sujet, prédicat du même genre (une couleur) : on ne peut tenir les deux à la fois.", true),
      o("« Le buffet est bleu. »", "Autre sujet : les deux propositions sont indépendantes."),
      o("« La table est en bois. »", "Prédicat d'un autre genre (la matière) : rien n'empêche une table verte d'être en bois."),
    ]),
    qcm("j54", 2, ["finitude"], "Deux litres d'eau et deux litres d'alcool mêlés donnent un peu moins de quatre litres de mélange. Que montre cet exemple ?", [
      o("Que mêler deux liquides n'est pas toujours additionner leurs volumes : ce qui est faillible, c'est l'application de la règle à un cas, non le théorème dans l'arithmétique.", "Le calcul 2 + 2 = 4 reste juste ; c'est le jugement « ce mélange est une addition » qui était faux.", true),
      o("Que 2 + 2 = 4 est faux.", "L'arithmétique n'est pas en cause : l'opération physique n'était pas une addition."),
      o("Que l'arithmétique est contradictoire.", "Aucune contradiction n'apparaît ; la cohérence de l'arithmétique est une autre question (Gödel), que cet exemple ne touche pas."),
    ]),
    vf("j57", 2, ["exclusion"], "Pour envisager, dans un même discours, une hypothèse contraire à sa propre thèse sans se contredire, il suffit de la marquer comme telle (« supposons que », « par exemple »).", true, "Ces locutions suspendent la prétention à la validité de l'énoncé qu'elles introduisent : on l'examine sans l'affirmer. C'est le principe de la concession « pour la discussion ». Sans elles, affirmer à la fois sa thèse et une thèse incompatible serait se contredire."),
    nb("j61", 2, ["preference"], "Une voiture ne démarre pas : le moteur ne tourne pas du tout, les phares sont très faibles, la jauge indique un demi-réservoir. Trois positions : *A* « le réservoir est vide » (la jauge la dément, et elle n'explique ni le moteur immobile ni les phares) ; *B* « la batterie est à plat » (elle explique tout et n'a aucun problème connu) ; *C* « le démarreur est en panne » (elle explique le moteur immobile, pas les phares). Combien de couples (*X*, *Y*) vérifient « *X* est meilleure que *Y* » ?", 3, "*B* est meilleure que *A* et que *C* : elle résout leurs problèmes, et elle n'en a aucun que l'une d'elles résoudrait. *C* est meilleure que *A* : elle explique le moteur immobile et s'accorde avec la jauge, et *A* ne résout pas le problème de *C* (les phares). *A* n'est meilleure que personne. Total : 3."),
    qcm("j65", 2, ["directe-indirecte"], "Pourquoi Aristote conseille-t-il, dans un dialogue, de préférer une preuve directe à une réduction à l'impossible quand les deux sont possibles ?", [
      o("Parce que l'adversaire peut refuser de reconnaître que la conséquence tirée est impossible, et la réduction ne le contraint plus.", "Une preuve indirecte ne pèse que si l'absurdité est reconnue par celui qu'on veut convaincre (*Topiques* VIII, 2).", true),
      o("Parce que la réduction à l'impossible est une forme invalide.", "Elle est valide ; le problème est dialectique, non logique."),
      o("Parce que la preuve directe ne suppose aucune prémisse.", "Elle en suppose aussi ; mais elle ne demande pas à l'adversaire de reconnaître une impossibilité."),
    ]),
    qcm("j55", 3, ["contraires"], "En 1850, Foucault mesure que la lumière va moins vite dans l'eau que dans l'air, ce qui réfute les corpuscules de Newton. Pourquoi cela ne prouvait-il pas que la lumière est une onde ?", [
      o("Parce que « corpuscules » et « ondes » étaient deux hypothèses contraires, non contradictoires : une troisième possibilité restait ouverte, et la physique quantique l'a trouvée.", "Réfuter un membre d'une alternative ne prouve l'autre que si l'alternative est stricte ; en physique, elle l'est rarement (Duhem).", true),
      o("Parce que l'expérience de Foucault était mal faite.", "La mesure était bonne ; c'est l'alternative qui n'était pas exhaustive."),
      o("Parce qu'une expérience ne réfute jamais rien.", "Elle réfutait bien une prédiction des corpuscules newtoniens ; elle ne prouvait pas pour autant l'autre hypothèse."),
    ]),
    vf("j59", 3, ["face-deduction"], "Les axiomes d'un système respectent les principes de la logique ; ils doivent donc pouvoir se déduire les uns des autres.", false, "Respecter la non-contradiction n'oblige pas à tout déduire : des propositions peuvent être indépendantes. On souhaite même que les axiomes le soient : le postulat des parallèles ne se tire pas des autres axiomes d'Euclide, et il ne les contredit pas. Critiquer la déduction comme procédure de justification ne touche donc pas aux principes de la logique."),
    qcm("j62", 3, ["preference", "apprentissage"], "Une voiture ne démarre pas (moteur immobile, phares très faibles). Deux positions restent : *B* « la batterie est à plat », *C* « le démarreur est en panne ». Le garagiste mesure la batterie : elle est chargée. Que dit le critère de préférence ?", [
      o("*B* et *C* sont équivalentes : *C* résout le nouveau problème de *B* (la batterie chargée), *B* résout celui de *C* (les phares faibles) ; aucune ne l'emporte.", "Chacune résout un problème de l'autre : le critère ne les départage pas, et il faut chercher une position meilleure.", true),
      o("*C* est meilleure, car la mesure ne la réfute pas.", "*C* a toujours un problème que *B* résout (les phares faibles) : la condition « aucun problème de *C* n'est résolu par *B* » n'est pas remplie."),
      o("*B* reste meilleure, car elle expliquait tout avant la mesure.", "Le critère juge sur ce qui est connu maintenant : la mesure donne à *B* un problème que *C* résout."),
    ]),
    qcm("j63", 3, ["preference"], "Dans le même cas, une position *D* apparaît : « une cosse de la batterie est desserrée » (le mauvais contact laisse passer le faible courant des phares, pas celui du démarreur, et la batterie reste chargée). Pourquoi *D* est-elle meilleure que *B* et que *C* ?", [
      o("Elle résout le problème de *B* (la batterie chargée) et celui de *C* (les phares faibles), et ni *B* ni *C* ne résout un problème de *D*.", "Les deux conditions du critère sont remplies, face à chacune des rivales.", true),
      o("Parce qu'elle est la plus récente.", "La nouveauté n'est pas un critère : *D* l'emporte par les problèmes qu'elle résout."),
      o("Parce qu'elle est démontrée comme un théorème.", "Elle est seulement meilleure que les rivales connues, et un fait nouveau pourrait changer l'ordre."),
    ]),
    qcm("j58", 4, ["vrai-valide"], "On objecte que le critère de préférence connaît quatre valeurs (meilleur, plus mauvais, équivalent, vrai), et casse donc le tiers exclu. Que répond Panis ?", [
      o("Le plus mauvais et l'équivalent sont deux façons d'être « non meilleur », et le vrai, s'il était connu, serait un cas limite du « meilleur » : deux valeurs exclusives suffisent, et le tiers exclu s'applique.", "Le code « meilleure / non meilleure que toutes les rivales connues » est une disjonction exclusive : la démonstration dialectique reste bivalente.", true),
      o("Il l'accepte : la démonstration dialectique est une logique à quatre valeurs.", "Il le refuse : il montre que les quatre valeurs se ramènent à deux."),
      o("Il répond que le tiers exclu est faux.", "Il ne le conteste pas : il montre que son code le respecte."),
    ]),
    qcm("j64", 4, ["ecueils"], "Quel est le « second cercle » de la démonstration dialectique ?", [
      o("La discussion rationnelle vérifie la bonne application des règles de la démonstration dialectique, et ces règles fournissent en retour les normes qui jugent la rationalité de la discussion.", "C'est une structure réflexive : non une preuve absolue, mais une cohérence entre la procédure et le test auquel elle se soumet.", true),
      o("La démonstration dialectique se démontre par elle-même, en appliquant son critère à lui-même.", "C'est le premier cercle : l'auto-validation par la thèse."),
      o("La déduction prouve la dialectique, qui prouve la déduction.", "Panis subordonne la déduction à la dialectique ; ce n'est pas le cercle dont il s'agit."),
    ]),
    qcm("j60", 5, ["limites"], "On objecte : « Kant a montré que la métaphysique dogmatique confronte ses positions sans devenir une science ; confronter ne fait donc pas la scientificité. » Quelle est la réponse de Panis ?", [
      o("Kant juge avec un concept de science (un système aux conclusions apodictiques) que bien des sciences actuelles ne satisferaient pas ; il exclut la métaphysique parce qu'elle n'aboutit qu'à des positions indécidables, ce qu'il établit justement par une confrontation rigoureuse, qui a aussi des résultats positifs.", "Loin de réfuter le critère, l'argument de Kant le confirme : une position est d'autant plus sérieuse qu'elle se fonde sur la confrontation des rivales.", true),
      o("Kant a tort, car la métaphysique est une science empirique.", "Panis ne soutient pas cela : il remarque que Kant n'exclut pas la métaphysique pour son objet non empirique, puisqu'il admet les mathématiques et la logique."),
      o("Il faut renoncer au critère de la confrontation et ne garder que la réfutabilité.", "Panis tient au contraire que les deux critères se complètent."),
    ]),
    qcm("j53", 4, ["autocontradiction"], "Laquelle de ces thèses est dialectiquement autocontradictoire ?", [
      o("« Tout est hypothétique » : appliquée à elle-même, elle est hypothétique, donc ne prétend pas à la validité qu'elle suppose.", "Elle nie, par son auto-application, un présupposé de toute proposition (la prétention à la validité).", true),
      o("« Certains cygnes noirs ne sont pas des cygnes. »", "Elle se contredit explicitement : c'est une autocontradiction sémantique."),
      o("« Je ne parle aucun mot de français », dit en français.", "Elle contredit l'acte d'énonciation : c'est une autocontradiction pragmatique."),
    ]),
  ] as Exercice[]).sort((a, b) => a.niveau - b.niveau),
};
