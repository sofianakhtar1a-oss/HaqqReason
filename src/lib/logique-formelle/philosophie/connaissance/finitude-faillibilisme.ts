import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const finitudeFaillibilisme: Chapitre = {
  id: "finitude-faillibilisme",
  titre: "Finitude cognitive et faillibilisme",
  resume:
    "La thèse de la finitude cognitive (aucune proposition n'est aujourd'hui absolument fondée) : l'absolutisme qu'elle conteste, les arguments historique, logique et pratique en sa faveur, la preuve apagogique, le vocabulaire du faillible, ce qu'elle n'est pas, le dilemme de l'autoréfutation et ses solutions (S. Panis, Apel, Hösle, Rorty), les enjeux politiques et moraux, la validité universelle comme idée régulatrice et la dignité du savoir faillible.",
  notions: [
    { id: "absolutisme", nom: "L'absolutisme et le relativisme : deux réponses opposées, une fausse alternative" },
    { id: "finitude-def", nom: "La finitude cognitive : définition, argument et validité universelle" },
    { id: "preuve", nom: "La preuve de la finitude : preuve apagogique, charge de la preuve, causes et prétention immanente" },
    { id: "arguments", nom: "Les arguments pour le faillibilisme : cause historique, raison logique, raison pratique" },
    { id: "statuts", nom: "Absolument fondé, faillible, réfuté : les statuts d'une proposition" },
    { id: "vocabulaire", nom: "Le vocabulaire de la finitude : locutions admises et exclues, universalité sémantique" },
    { id: "fausses", nom: "Ce que la finitude n'est pas : faillibilité psychologique, scepticisme, certitude niée" },
    { id: "dilemme", nom: "Le dilemme de la finitude : autoréférence et autocontradiction" },
    { id: "irrationalisme", nom: "La réponse irrationaliste (Feyerabend, Derrida, Rorty) et sa réfutation" },
    { id: "perfectibilite", nom: "Perfectibilité et degrés de finitude : deux solutions rejetées" },
    { id: "resolution", nom: "La résolution du dilemme : acceptable aujourd'hui, critique illimitée, Albert et Apel" },
    { id: "politique", nom: "Enjeux politiques et moraux : Mill, société ouverte, objection morale" },
    { id: "perspectives", nom: "Troisième personne et participant, vie ordinaire, action et modestie de la philosophie" },
    { id: "regulatrice", nom: "La validité universelle comme idée régulatrice et la dignité du savoir faillible" },
  ],
  sections: [
    {
      id: "absolutisme",
      titre: "Absolutisme et finitude",
      blocs: [
        {
          b: "p",
          t: "Peut-on posséder une proposition dont la vérité serait à l'abri de toute révision, quels que soient les progrès futurs de la connaissance ? Ce chapitre expose la réponse négative que défend Sylvain Panis dans *La démonstration dialectique* (thèse de philosophie, Paris I) sous le nom de **finitude cognitive**, la situe par rapport à la tradition et à ses adversaires, et en examine les arguments, le vocabulaire, les objections et les enjeux. Il s'appuie sur une thèse précise et la discute ; il ne la tient pas pour acquise.",
        },
        {
          b: "p",
          t: "Il a des voisins qu'il ne refait pas. Le trilemme d'Agrippa et de Münchhausen, la preuve réflexive, la démonstration dialectique et la forme du dilemme de la finitude sont dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » de la logique « Argumentation formelle » ; les théories de la justification (fondationnalisme, cohérentisme, discussion rationnelle) dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » ; l'histoire des réfutations scientifiques (Aristote, Newton, Einstein, l'induction pessimiste) dans « Faillibilisme et histoire des réfutations » du domaine « Philosophie des sciences ». Ici, on prend la thèse du point de vue de la théorie de la connaissance.",
        },
        { b: "h", t: "Deux réponses classiques : l'absolutisme et le relativisme" },
        {
          b: "def",
          titre: "absolutisme et relativisme",
          t: [
            "L'**absolutisme** (ou dogmatisme, au sens large) soutient qu'une position n'est rationnellement acceptable que si l'on peut la rattacher à un **fondement absolu**, c'est-à-dire à un point d'appui que nulle critique ne peut ébranler. Sa difficulté est de déterminer ce fondement : on n'en a jamais fait l'unanimité.",
            "Le **relativisme** (ou scepticisme, au sens large) constate qu'aucun fondement absolu n'est déterminable et en déduit que toutes les positions se valent. Sa difficulté est son propre statut : si tout se vaut, sa thèse ne vaut pas mieux que celle qui la nie.",
          ],
        },
        {
          b: "p",
          t: "Pendant longtemps, on a cru qu'il n'y avait pas d'autre choix : écarter l'une de ces positions obligeait à embrasser l'autre. La finitude cognitive s'en prend à ce présupposé : elle admet, avec le relativiste, qu'il n'y a aujourd'hui aucun fondement absolu, mais elle refuse, avec l'absolutiste, de conclure que toutes les positions se valent.",
        },
        {
          b: "histoire",
          titre: "La fausse alternative chez Descartes",
          t: "Dans ses *Réponses aux septièmes objections* (1642), Descartes écrit en substance que ce qui n'est pas parfaitement certain peut, tout probable qu'il paraisse, être absolument faux, que celui-là philosopherait mal qui bâtirait sur ce qu'il sait pouvoir être faux, et il demande ce que l'on répondra aux sceptiques. Étienne Gilson, dans ses *Études sur le rôle de la pensée médiévale dans la formation du système cartésien* (1930), y voit l'élimination radicale du probable : Descartes ne connaît plus d'intermédiaire entre le vrai et le faux, alors que la tradition médiévale en admettait. Plus près de nous, F. Jackson (« Representation, Scepticism and the A priori », 2000) juge difficile d'être à la fois contre le scepticisme et contre l'a priori entendu comme fondement incontestable. Panis rejette la dichotomie : renoncer à l'un n'oblige pas à l'autre.",
        },
        { b: "h", t: "Une raison universelle et immuable : le contexte historique" },
        {
          b: "p",
          t: "Chez Aristote, la dialectique est un détour obligé quand on n'a pas la science ; mais elle ne dispense pas d'espérer saisir les principes premiers par une intuition intellectuelle (*nous*), car rien n'est plus vrai que la science, sinon cette intuition elle-même (*Seconds analytiques*, II, 19, 100b). Panis refuse cette issue. Pour lui, l'absence de fondement absolu n'est pas un accident réservé aux dialecticiens : c'est la situation de tous aujourd'hui, y compris du savant qui ne se pique d'aucune philosophie, et nulle intuition ne la lève. D'où sa question : comment justifier dans ces conditions ?",
        },
        {
          b: "histoire",
          titre: "Une raison soustraite à l'histoire",
          t: "Le logicien Robert Blanché (*La science actuelle et le rationalisme*, 1967) rappelle que, jusqu'à une époque récente, la civilisation occidentale a cru à une raison universelle et immuable, commune à tous les humains et soustraite à l'histoire. Ses productions étaient donc tenues pour absolues. Selon Panis, le scepticisme et le faillibilisme sont restés des positions marginales jusqu'au début du XXe siècle, malgré quelques disciplines d'observation qui admettaient très tôt la fragilité de leurs conclusions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Platon", t: "Le savoir véritable porte sur ce qui est toujours identique à soi ; la dialectique ascendante monte vers un principe qui n'a plus besoin d'hypothèse (*République*, VI-VII). Panis y voit l'espoir d'une « vérité suprême »." },
            { titre: "Descartes", t: "Les *Méditations métaphysiques* (1641) cherchent un point ferme et inébranlable ; l'évidence du *cogito* doit soutenir tout le reste." },
            { titre: "Fichte", t: "La *Doctrine de la science* (à partir de 1794 ; version dite *nova methodo*, 1796-1799) veut déduire tout le savoir d'un principe premier, fondement ultime de la science." },
            { titre: "Berthelot et les savants du XIXe siècle", t: "Marcellin Berthelot (*Les origines de l'alchimie*, 1885) figure chez Panis parmi les chimistes et physiciens qui croyaient que la science donnait des explications définitives." },
            { titre: "Les mathématiciens", t: "Leurs déductions passaient pour le reflet d'un monde de vérités absolues : la mathématique était le modèle même de la certitude." },
            { titre: "Kant", t: "Dans la préface de la seconde édition de la *Critique de la raison pure* (1787), les mathématiques et la physique sont les deux sciences qui ont trouvé la voie sûre de la science ; les mathématiques sont pour lui le modèle de la connaissance apodictique, et ses *Premiers principes métaphysiques de la science de la nature* (1786) visent à asseoir la physique newtonienne sur des principes a priori." },
          ],
        },
        {
          b: "rem",
          titre: "À ne pas prêter trop vite",
          t: "Panis note lui-même que des philosophes ont attribué à Boyle ou à Newton des prétentions qu'ils n'avaient sans doute pas : Newton, par exemple, refuse de forger des hypothèses sur la cause de la gravitation. L'absolutisme est parfois plus celui de leurs commentateurs que celui des savants. La liste ci-dessus dit donc ce que des philosophes ont cru pouvoir tirer de ces œuvres autant que ce que leurs auteurs ont soutenu.",
        },
        { b: "h", t: "La finitude cognitive : définition" },
        {
          b: "def",
          titre: "finitude cognitive",
          t: [
            "La **finitude cognitive** est l'**absence de tout fondement absolu** pour nos propositions, y compris les mieux justifiées : ne disposer d'aucune procédure de preuve qui garantisse l'acceptation universelle d'une proposition. Elle est un constat sur l'état présent du savoir, non une doctrine sur son essence.",
            "Une proposition est **finie** quand elle est non absolument fondée, c'est-à-dire quand on ne peut dire avec certitude si elle est acceptable par tout être rationnel, en tout lieu et en tout temps. Le mot ne signifie donc pas « achevé » ou « parfait » (comme dans un travail *fini*), mais au contraire « inachevé », « imparfait », « limité ». Toute proposition finie est, soit déjà réfutée, soit susceptible de l'être.",
          ],
        },
        {
          b: "def",
          titre: "validité universelle, fondement absolu",
          t: "Une proposition **universellement valide** est acceptable par tout être rationnel, en tout lieu et en tout temps ; elle est **absolument fondée** quand on peut établir avec certitude qu'elle l'est. Le **fondement absolu** qui permettrait de l'établir est une procédure capable, non seulement de sortir du trilemme de Münchhausen, mais de déterminer tous les points de vue rationnels possibles, présents et à venir. La question traitée plus loin est de savoir si ce concept garde un rôle dans un contexte de finitude.",
        },
        {
          b: "piege",
          titre: "Trois finitudes à ne pas confondre",
          t: "La finitude *cognitive* concerne les propositions. Elle n'est pas la finitude de la **volition** (on peut agir volontairement contre ses propres convictions : l'*akrasie* des Grecs), ni la **finitude de l'être créé** de la théologie (la condition d'une créature limitée en puissance et en existence). Panis ne donne aucun lien entre elles : il parle seulement de ce qu'une proposition peut établir.",
        },
        {
          b: "p",
          t: "Cette notion se retrouve, dans une version moins précise, dans la formule de nombreux scientifiques : le cosmologue Marc Lachièze-Rey écrit que les théories successives de la matière (le vide et les atomes, les quatre éléments, les particules et les champs) sont toutes destinées à être bouleversées. Voir sur ce point le chapitre « Faillibilisme et histoire des réfutations ». La définition donnée ici est plus exigeante : elle ne dit pas ce que les savants *croient*, elle dit ce qu'aucune procédure connue ne peut garantir.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "La limitation du savoir des créatures est un thème coranique, mais d'un autre ordre que la finitude de Panis. Les anges, interrogés sur les noms, disent : قَالُوا۟ سُبْحَٰنَكَ لَا عِلْمَ لَنَآ إِلَّا مَا عَلَّمْتَنَآ إِنَّكَ أَنتَ ٱلْعَلِيمُ ٱلْحَكِيمُ (2:32), « Ils dirent : Gloire à Toi ! Nous n'avons de savoir que ce que Tu nous as enseigné ; c'est Toi l'Omniscient, le Sage. » Le verset dit que le savoir de la créature est reçu et limité ; il ne dit pas que chacune de ses propositions est révisable.",
            "La distinction compte pour l'apologète : l'affirmation de la dépendance du savoir créé à l'égard de Dieu (théologique) ne se confond pas avec la thèse épistémologique, qui porte sur l'absence de procédure de fondation absolue pour les propositions humaines. On peut accepter la première sans la seconde, et la seconde sans en faire un argument contre une foi qui prétend s'appuyer sur d'autres sources (voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »). Le chapitre « Scepticisme, doute et relativisme » discute, de son côté, de ce qui sépare ce constat du scepticisme.",
          ],
        },
        {
          b: "retenir",
          t: [
            "L'absolutisme exige un fondement absolu ; le relativisme, constatant son absence, déclare toutes les positions équivalentes. La finitude refuse la fausse alternative.",
            "La finitude cognitive est l'absence de fondement absolu : une proposition finie est une proposition non absolument fondée, non « achevée ».",
            "Elle ne se confond ni avec la finitude de la volition, ni avec celle de l'être créé.",
            "La croyance en une raison universelle et immuable a nourri l'absolutisme de Platon à Kant ; Panis tient qu'il a pu être prêté à des savants qui ne le professaient pas.",
          ],
        },
      ],
    },
    {
      id: "arguments",
      titre: "Les arguments en faveur du faillibilisme",
      blocs: [
        {
          b: "p",
          t: "Pourquoi admettre la finitude ? Panis distingue trois familles d'arguments, d'inégale valeur. L'argument **historique** (les théories les mieux établies ont été réfutées) explique comment on est venu au faillibilisme ; il ne le prouve pas. L'argument **logique** (aucune procédure de preuve ne fonde absolument) est la vraie preuve : il fait l'objet de la section suivante. L'argument **pratique** (les conséquences de l'absolutisme pour la recherche, le droit et la politique) est examiné plus loin.",
        },
        { b: "h", t: "La cause et la raison" },
        {
          b: "def",
          titre: "cause et raison d'une conviction",
          t: "La **cause** d'une conviction est ce qui l'a fait naître : un événement, une expérience, un choc. Sa **raison** est ce qui la justifie : un argument dont on peut examiner la valeur. Une cause peut être mauvaise et la raison bonne, ou l'inverse (voir la distinction entre contexte de découverte et contexte de justification dans le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »).",
        },
        {
          b: "p",
          t: "La crise des mathématiques et de la physique a été la **cause** de la prise de conscience du faillibilisme : quand la validité de la géométrie d'Euclide, lieu de la certitude, a cessé d'être garantie, et quand la mécanique de Newton a été renversée, on a su qu'aucune discipline n'était à l'abri (le raisonnement *a fortiori* et ses précisions sont dans le chapitre « Faillibilisme et histoire des réfutations »). Les **raisons**, elles, sont des arguments formels, souvent hérités du scepticisme antique, que Panis examine à part. Il y a là une règle de lecture : le fait que les savants soient devenus modestes après Einstein dit pourquoi ils le sont devenus, non qu'ils aient raison de l'être.",
        },
        { b: "h", t: "L'objection de la généralisation abusive" },
        {
          b: "p",
          t: "L'argument historique a la forme d'une induction : les théories passées ont été réfutées, donc les nôtres le seront. Panis en voit la faiblesse. Il faudrait que les conditions de justification d'aujourd'hui soient de même niveau que celles d'hier, et l'extrapolation de l'incertitude des mathématiques à tout le savoir est abusive.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toutes les théories du passé, même les mieux établies, ont fini par être réfutées ou dépassées.",
            "Nos théories d'aujourd'hui sont, par leurs méthodes de justification, de même niveau que celles du passé (prémisse cachée).",
            "Donc nos théories d'aujourd'hui seront probablement réfutées à leur tour.",
          ],
        },
        {
          b: "p",
          t: "Rien ne garantit la deuxième prémisse : les méthodes ont pu changer. L'histoire n'établit donc pas la faillibilité de toute théorie présente ; elle la rend plausible. Panis l'accepte comme **cause** et comme indice, pas comme preuve (l'induction pessimiste et sa discussion détaillée, avec Laudan et Misak, sont dans le chapitre « Faillibilisme et histoire des réfutations »). Ce déplacement est décisif : au lieu de juger les événements passés, on juge les **moyens de justification** dont on dispose aujourd'hui. L'argument logique, qui va suivre, en est l'application.",
        },
        {
          b: "rem",
          titre: "Les arguments venus de l'Antiquité",
          t: "Les arguments sceptiques grecs (relativité des perceptions, modes d'Agrippa) fournissent une bonne partie des raisons formelles. Panis les reprend en les passant à l'épreuve de l'examen des procédures de preuve, sans en adopter toutes les conclusions : voir le chapitre « Scepticisme, doute et relativisme ». Pour sa critique du trilemme lui-même, le chapitre de logique « Justifier une thèse : de la preuve à la démonstration dialectique » est la référence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Argument historique", t: "Les théories les mieux éprouvées ont été renversées. Valeur : cause de la prise de conscience, indice, non preuve." },
            { titre: "Argument logique", t: "Aucune procédure connue ne fonde absolument. Valeur : c'est la raison proprement dite (section suivante)." },
            { titre: "Argument pratique", t: "Nier la finitude bloque la recherche et sert l'autoritarisme. Valeur : une raison de ne pas la nier ; elle ne la prouve pas (voir « Enjeux politiques, moraux et pratiques »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La crise des fondements est la cause de la prise de conscience du faillibilisme, non sa raison.",
            "L'induction « les théories passées sont tombées, donc les nôtres tomberont » suppose que nos conditions de justification sont de même niveau que celles d'avant ; Panis ne la tient donc pas pour une preuve.",
            "Le déplacement décisif : juger les procédures de preuve d'aujourd'hui plutôt que les événements d'hier.",
          ],
        },
      ],
    },
    {
      id: "preuve",
      titre: "La preuve de la finitude",
      blocs: [
        {
          b: "p",
          t: "La raison du faillibilisme est un constat sur les procédures de preuve. Panis le présente comme une **preuve indirecte (apagogique)** : on ne démontre pas directement qu'une proposition est « finie » ; on examine les procédures qui prétendent fonder absolument et l'on montre que chacune échoue. Sa thèse n'a donc de valeur que celle de cet examen.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une proposition **absolument fondée** est une proposition dont on peut établir qu'elle est acceptable par tout être rationnel, en tout lieu et en tout temps.",
            "Il faudrait donc une procédure qui non seulement sorte du trilemme (se fonde elle-même), mais détermine **tous** les points de vue rationnels possibles, ceux d'aujourd'hui comme ceux de demain : un point de vue omniscient.",
            "Aucune des procédures connues (preuve empirique, déduction, preuve réflexive, discussion rationnelle) n'accède à un tel point de vue.",
            "Donc, dans l'état actuel des connaissances, aucune proposition n'est absolument fondée : rien ne garantit que ce que l'on tient pour fondé ne sera pas remis en cause demain, ni que ce que l'on tient pour faux ne sera pas tenu pour vrai.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Le noyau logique de la preuve est un *modus tollens* (voir le chapitre « Arguments valides et sophismes formels » de la logique « Logique propositionnelle »). $p$ : « une proposition est aujourd'hui absolument fondée » ; $q$ : « on dispose d'une procédure qui détermine tous les points de vue rationnels, présents et à venir ». Si $p$, alors $q$ ; or $¬q$ ; donc $¬p$. Tout le poids repose sur les deux prémisses : l'implication (qu'exige vraiment un fondement absolu ?) et l'absence de procédure, qui est un constat historique, non une impossibilité démontrée.",
        },
        {
          b: "piege",
          titre: "Échapper au trilemme n'est pas fonder absolument",
          t: "Plusieurs procédures s'autofondent et sortent ainsi du trilemme (voir « Justifier une thèse : de la preuve à la démonstration dialectique »). Mais s'autofonder n'est pas déterminer tous les points de vue à venir. La finitude ne dit donc pas que toute justification échoue : elle dit que même les justifications réussies sont *relatives à l'état actuel des positions connues*.",
        },
        { b: "h", t: "Les procédures passées en revue" },
        {
          b: "cartes",
          items: [
            { titre: "La preuve empirique et les sensations", t: "Elle repose sur des jugements d'observation eux-mêmes révisables ; les sensations ne fondent ni ne falsifient absolument (voir « Les sources du savoir : perception, raison, a priori et innéité »)." },
            { titre: "La déduction", t: "Elle transmet la vérité des prémisses à la conclusion, mais elle ne justifie pas ses propres prémisses, ni, pour Panis, les principes dont elle se sert (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve », section sur la déduction et Gödel)." },
            { titre: "La preuve réflexive", t: "Elle établit qu'une position est irréfutable aujourd'hui sans se contredire ; elle ne garantit pas qu'une réfutation future ne se libérera pas du principe tel qu'on le comprend maintenant." },
            { titre: "La discussion rationnelle", t: "Elle est locale et datée, alors que l'accord visé est celui de tous et de toujours : nécessaire, jamais suffisante." },
          ],
        },
        { b: "h", t: "Une objection : des propositions incontestables ?" },
        {
          b: "p",
          t: "On objecte que certaines propositions paraissent incontestables. On laisse de côté les définitions de mots (elles ne prétendent pas à la validité) et les propositions hypothétiques (elles limitent d'elles-mêmes leur prétention à l'universalité). Reste, par exemple, « dans la géométrie euclidienne, la somme des angles d'un triangle vaut 180° ». Panis répond que l'énoncé sans la locution paraissait incontestable : « la somme des angles d'un triangle vaut 180° ». Il n'est acceptable qu'avec « dans la géométrie euclidienne », que la géométrie sphérique ou hyperbolique a imposée. Rien ne garantit qu'il ne faudra pas ajouter d'autres locutions. L'impossibilité *actuelle* d'imaginer une objection n'implique pas l'acceptabilité universelle.",
        },
        {
          b: "p",
          t: "Même une proposition qui semble relever de l'intuition pure, comme « mon frère jumeau aura le même âge que moi dans dix ans », n'est acceptable que dans un cadre précis (référentiels inertiels identiques) depuis la relativité restreinte (voir le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » pour le détail). Hilary Putnam (« The Logic of Quantum Mechanics », 1975) soutient même que la logique classique et la géométrie sont faillibles. Cette position est discutée : ce n'est pas l'avis de tous les logiciens, et elle n'est qu'une des manières d'illustrer la finitude.",
        },
        { b: "h", t: "La charge de la preuve" },
        {
          b: "p",
          t: "Si la finitude se définit comme absence de fondement absolu, la seule manière de la réfuter ou de la marginaliser est d'avancer une procédure capable d'établir un tel fondement. La **charge de la preuve** (voir « Réfuter et répondre aux objections ») revient donc aux défenseurs de la validité universelle. Tant qu'aucune procédure n'est proposée, on doit admettre que le savoir est fini. Ce raisonnement suppose, comme tout raisonnement par charge de la preuve, que l'on ait bien examiné les candidates ; il est donc aussi bon que l'examen qui précède.",
        },
        { b: "h", t: "Faut-il compléter par un exposé des causes ?" },
        {
          b: "p",
          t: "Kant observe que la preuve apagogique peut produire la certitude, mais non la vue des sources de la vérité : elle est davantage un expédient (*Critique de la raison pure*, A 789 / B 817, déjà discutée dans « Justifier une thèse : de la preuve à la démonstration dialectique »). Ne faudrait-il pas, en ce cas, expliquer la finitude par ses causes : la physiologie du cerveau, les obstacles du langage, le milieu social, l'inconscient, la tradition (Nicholas Rescher en dresse un inventaire dans *The Limits of Science*, 1984, et *Ignorance*, 2009) ? Panis répond non, pour trois raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Toute cause se vérifie par les procédures", t: "Quelle que soit la cause avancée, il faudrait montrer qu'aucune procédure actuelle ne permet de la surmonter. On rejoint alors la démarche suivie." },
            { titre: "(b) Une théorie radicale se contredirait", t: "Une théorie qui affirmerait qu'il n'existera jamais de fondation absolue ferait de cette impossibilité un absolu : elle contredirait la finitude. Toute cause s'interprète donc comme une lacune actuelle dans les procédures." },
            { titre: "(c) Les causes se précisent par les insuffisances", t: "À l'inverse, on peut préciser les causes à partir des défauts des procédures : l'incapacité de prédire l'avenir (point de vue omniscient inaccessible), les limites du cerveau, l'instabilité du monde sensible." },
          ],
        },
        {
          b: "p",
          t: "Conclusion de Panis : la preuve apagogique **suffit**, et elle ne s'oppose pas à une explication par les causes. La finitude reste indexée sur l'état actuel des connaissances.",
        },
        { b: "h", t: "Prétention immanente et prétention légitime" },
        {
          b: "def",
          titre: "prétention immanente, prétention légitime",
          t: [
            "La **prétention immanente** d'une assertion est celle qui lui est inhérente : toute prédication assertive vise l'acceptabilité par tous (voir le chapitre « La prétention à la validité et à l'universalité »).",
            "La **prétention légitime** est celle que les moyens de preuve disponibles permettent de soutenir. La finitude ne nie pas la première ; elle oblige à **limiter** la seconde, au moins provisoirement.",
          ],
        },
        {
          b: "p",
          t: "Conséquence de méthode : on ne peut établir ce qu'une assertion a le droit de prétendre par la seule analyse sémantique de son contenu ; il faut aussi regarder les moyens dont on dispose.",
        },
        {
          b: "retenir",
          t: [
            "La preuve de la finitude est indirecte : aucune procédure connue ne détermine tous les points de vue rationnels à venir ; sa forme logique est un *modus tollens*.",
            "Les propositions les plus évidentes (la somme des angles d'un triangle) ont dû recevoir des précisions : l'évidence actuelle n'est pas l'acceptabilité universelle.",
            "La charge de la preuve revient aux défenseurs d'une procédure de fondation absolue.",
            "L'exposé des causes n'est pas nécessaire ; toute cause se lit comme une lacune actuelle des procédures.",
            "Prétention immanente (viser l'universel) et prétention légitime (ce que les moyens permettent) sont deux choses.",
          ],
        },
      ],
    },
    {
      id: "vocabulaire",
      titre: "Faillible, réfutable, perfectible : le vocabulaire",
      blocs: [
        {
          b: "p",
          t: "La finitude se dit avec des mots précis. Ils servent à ne pas confondre des situations différentes (réfutée, faillible, incomplète) et à éviter que la thèse ne se réfute elle-même par sa formulation.",
        },
        { b: "h", t: "Faillibilisme, infaillibilisme, scepticisme" },
        {
          b: "def",
          titre: "faillibilisme",
          t: [
            "Le **faillibilisme** (de l'anglais *fallibilism*, mot de Charles S. Peirce, qui le forge dans les années 1890) est la thèse que toute connaissance, même la mieux établie, est révisable, et qu'on peut avoir des raisons de croire sans certitude absolue. Peirce soutient que nous n'atteignons jamais de connaissance infaillible et que toute proposition scientifique reste exposée à la réfutation.",
            "On l'oppose à l'**infaillibilisme** (le savoir exige la certitude, et il y a des certitudes) et au **scepticisme** (on ne sait rien). Il existe une lecture plus existentielle du faillibilisme : on ne peut ni figer le réel dans une connaissance théorique achevée, ni s'extraire de sa condition d'être existant, c'est-à-dire situé.",
          ],
        },
        { b: "h", t: "Trois statuts d'une proposition" },
        {
          b: "cartes",
          items: [
            { titre: "Absolument fondée", t: "On peut établir qu'elle est acceptable par tout être rationnel, partout et toujours. Statut qu'aucune proposition ne possède aujourd'hui." },
            { titre: "Faillible", t: "Non absolument fondée, mais non réfutée : par exemple « dans la géométrie euclidienne, la somme des angles d'un triangle vaut 180° »." },
            { titre: "Réfutée", t: "Contredite par des faits ou des positions mieux établies : on la rejette." },
          ],
        },
        {
          b: "formule",
          f: "r ↔ (¬p ∧ ¬q)",
          legende: "Le statut de faillible, en formule. $p$ : « la proposition est absolument fondée » ; $q$ : « elle est réfutée » ; $r$ : « elle est faillible ». Est faillible ce qui n'est ni absolument fondé ni réfuté.",
        },
        {
          b: "p",
          t: "La **finitude** recouvre la deuxième et la troisième case : être fini, c'est être faillible ou réfuté. Elle inclut donc la réfutation effective et la simple possibilité d'une révision future. Pour les raisons de la finitude d'une théorie (fausse, incomplète, insuffisante), voir le chapitre « Faillibilisme et histoire des réfutations », qui distingue trois défauts.",
        },
        {
          b: "rem",
          titre: "Faillible n'est pas faux",
          t: "« Susceptible d'être réfuté » n'exclut pas « susceptible de ne jamais l'être ». Si l'on ne sait pas si une proposition sera réfutée, on laisse ouverte la possibilité qu'elle ne le soit jamais. Voir plus bas « Ce que la finitude n'est pas ».",
        },
        { b: "h", t: "Dire la finitude sans la contredire" },
        {
          b: "p",
          t: "Il ne faut pas dire : « Aucune proposition n'est absolument fondée. » Cette phrase est une thèse universelle, valable en tout temps, que la finitude ne peut soutenir : elle est établie à partir des seules procédures de preuve actuellement connues et n'exclut pas qu'une autre procédure apparaisse un jour, ici ou ailleurs. Il faut dire : « Compte tenu des moyens actuellement disponibles, aucune proposition n'est absolument fondée », ou plus simplement : « Aucune proposition n'est **aujourd'hui** absolument fondée. » C'est le « **fait** de la finitude » (un fait est contingent), non un « principe de finitude ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Locutions admises", t: "« Dans l'état actuel des connaissances » ; « compte tenu des positions actuellement connues » ; « dans l'état actuel des discussions » ; « aujourd'hui, on peut dire que » ; « jusqu'à nouvel ordre » ; « jusqu'à aujourd'hui »." },
            { titre: "Locutions exclues", t: "« Absolument » ; « il est certain » ; « toujours » ; plus généralement tout adverbe qui prétend valoir en tout temps et en tout lieu." },
            { titre: "Le vocabulaire pyrrhonien", t: "Les Sceptiques de Sextus Empiricus (*Esquisses pyrrhoniennes*, livre I) disent « peut-être », « il semble », « je ne détermine rien », « pas plus ceci que cela » (*ouden mallon*), *aphasia* : ce vocabulaire vise l'indécision, non la limitation de l'acceptabilité (voir « Scepticisme, doute et relativisme »)." },
          ],
        },
        { b: "h", t: "Limiter la prétention, non les quantificateurs" },
        {
          b: "p",
          t: "La finitude ne proscrit pas les propositions de forme universelle (« tout x est y », « aucun x n'est y »). On peut dire « tous les corbeaux sont noirs » à condition d'ajouter « dans l'état actuel des connaissances ». On peut même avancer, comme Kant, une « métaphysique critique de la connaissance » qui dresse l'inventaire de ce que possède la raison pure (préface de la première édition de la *Critique de la raison pure*), à condition de limiter la prétention à la validité de cette thèse. Il faut donc distinguer **l'universalité sémantique** (la forme « tout x est y ») de **l'universalité de la prétention** (viser l'acceptation de tous). La finitude restreint la seconde, non la première.",
        },
        {
          b: "p",
          t: "Les propositions particulières (« tel x est y », « quelques x sont y ») ne sont pas épargnées : elles prétendent autant à l'universalité que les universelles. La limitation s'applique à tous les quantificateurs, sans en modifier la liste : ce qui s'ajoute, c'est une modalité épistémique, une réserve sur l'état des connaissances (voir, pour les logiques du savoir, la logique « Logique épistémique »).",
        },
        {
          b: "retenir",
          t: [
            "Faillibilisme (Peirce) : tout savoir est révisable ; infaillibilisme : le savoir exige la certitude ; scepticisme : on ne sait rien.",
            "Trois statuts : absolument fondée (aucune aujourd'hui), faillible (non fondée absolument, non réfutée), réfutée. Fini = faillible ou réfuté.",
            "Faillible n'est pas faux : la finitude ne dit pas qu'aucune proposition n'est universellement acceptable, seulement qu'on n'en a pas la certitude.",
            "On dit « aujourd'hui, aucune proposition n'est absolument fondée », jamais « aucune proposition ne l'est ».",
            "La finitude limite la prétention à l'universalité de tout énoncé (universel ou particulier), pas sa forme grammaticale.",
          ],
        },
      ],
    },
    {
      id: "pas",
      titre: "Ce que la finitude n'est pas",
      blocs: [
        {
          b: "p",
          t: "On confond souvent la finitude avec des thèses voisines et plus radicales. Le chapitre « Scepticisme, doute et relativisme » (section sur les espèces du doute) a déjà dit trois choses que l'on ne répète pas ici : la finitude n'est pas la thèse que tout est faux ; elle n'est pas un principe a priori mais un fait contingent ; le doute qu'elle suppose (au sens de faillibilité) n'est pas le doute-indécision du pyrrhonien. On ajoute les points suivants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas la faillibilité humaine", t: "On se trompe par négligence, par fatigue : c'est une faillibilité psychologique. La finitude n'en procède pas ; elle tient à l'incapacité de principe des procédures de preuve, même pour des sujets idéalement compétents. Elle s'appliquerait aussi aux ordinateurs les plus performants." },
            { titre: "Pas le trilemme de Münchhausen", t: "On peut échapper au trilemme (voir « Justifier une thèse : de la preuve à la démonstration dialectique ») sans que cela garantisse une fondation absolue : le scepticisme qui se fonde sur lui n'est donc pas pertinent." },
            { titre: "Pas un scepticisme de l'induction", t: "Le scepticisme de Hume sur les raisonnements risqués (*Enquête sur l'entendement humain*, sections IV et V : l'induction n'a pas de fondement rationnel) est un cas de finitude parmi d'autres. Voir le chapitre « Induction, abduction, confirmation et probabilité »." },
            { titre: "Pas la négation de la certitude", t: "Elle laisse de côté la certitude subjective (l'intime conviction, qui peut persister malgré les preuves). Elle ne nie pas non plus la certitude objective *limitée* : on peut être certain que, compte tenu de l'état actuel des connaissances, la somme des angles d'un triangle vaut deux droits dans la géométrie euclidienne." },
            { titre: "Pas la négation de l'universalité", t: "Elle ne dit pas qu'on ne possède aucune proposition universellement acceptable : peut-être en possède-t-on, mais sans pouvoir déterminer lesquelles (on ne pourrait soutenir le contraire qu'avec une preuve absolue)." },
            { titre: "Pas l'égalité des positions", t: "Le relativisme déclare toutes les positions équivalentes. La finitude le refuse : voir « Les arguments en faveur du faillibilisme » et, pour la hiérarchie des positions, « L'acceptabilité rationnelle : vraisemblance et critère de préférence »." },
          ],
        },
        {
          b: "p",
          t: "Le point sur la certitude mérite d'être précisé. Panis soutient que le sentiment de certitude qui s'attache à certaines propositions, en mathématiques surtout, ne vient pas du fait qu'elles sont absolument fondées, mais du fait qu'on peut montrer très précisément qu'il n'existe pas aujourd'hui de position meilleure. La certitude ne porte pas sur le contenu (« la somme des angles… ») mais sur l'**acceptabilité** de ce contenu dans un contexte cognitif donné : « dans l'état actuel des connaissances, il n'existe pas d'objection sérieuse à cet énoncé ». C'est une proposition universellement acceptable, mais d'un autre genre que celle que vise l'absolutiste.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La tradition définit couramment la certitude (*yaqīn*) comme une conviction ferme (*jazm*), conforme à la réalité (*muṭābaqa*) et qui ne peut être ébranlée (*thubūt*) ; on trouve cette formule, par exemple, dans le *Taʿrīfāt* d'al-Jurjānī. La distinction de Panis permet de poser une question précise : une preuve rationnelle visant le *yaqīn* peut-elle prétendre à l'inébranlabilité absolue, ou seulement à l'absence d'objection pertinente dans l'état présent de la discussion ? C'est une question ouverte, que l'apologète a intérêt à se poser avant que d'autres ne la lui posent. Elle ne remet pas en cause ce que la foi tient d'autres sources (voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » pour la hiérarchie des connaissances chez Rāzī).",
        },
        {
          b: "retenir",
          t: [
            "La finitude ne vient pas de nos erreurs ordinaires mais de l'incapacité de principe des procédures de preuve.",
            "Elle n'est ni le scepticisme du trilemme, ni le pyrrhonisme, ni la négation de toute certitude ou de toute universalité.",
            "Elle laisse de côté la certitude subjective et garde une certitude objective limitée : celle de l'acceptabilité aujourd'hui.",
          ],
        },
      ],
    },
    {
      id: "dilemme",
      titre: "Le dilemme de la finitude et ses solutions",
      blocs: [
        {
          b: "p",
          t: "Voici le problème. Deux faits paraissent incontestables et incompatibles : le savoir est fini (aucune fondation absolue) ; toute assertion prétend à la validité (voir « La prétention à la validité et à l'universalité »). Comment une pensée rationnelle est-elle possible dans un tel contexte ? Une conclusion rationnellement acceptable peut-elle découler de prémisses non fondées ? Si l'on ne peut établir la validité à partir de prémisses seulement incertaines, les théories ne sont que des constructions arbitraires, acceptées par rhétorique. Einstein et Gödel, dont les théories ont changé la physique et la logique sans être fondées de façon absolue, rendent la question concrète. Il faut montrer que les deux faits sont compatibles.",
        },
        { b: "h", t: "Le dilemme" },
        {
          b: "p",
          t: "Si toute proposition est aujourd'hui finie, la proposition « Toute proposition est aujourd'hui finie » doit s'appliquer à elle-même. Ou bien elle est finie : elle n'est alors qu'une hypothèse, qu'on peut ignorer, ce qui contredit la prétention à s'imposer qu'elle émet. Ou bien elle n'est pas finie : elle est donc une exception à son propre contenu, qu'elle contredit. Dans les deux cas, l'affirmation de la finitude nie et présuppose à la fois la prétention à la validité. C'est la version, pour la théorie de la connaissance, de l'objection classique au scepticisme : le sceptique affirme ce qu'il nie. La forme logique et la première réponse de Panis sont dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique ». Voici le même dilemme, en forme constructive.",
        },
        {
          b: "argument",
          premisses: ["p ∨ ¬p", "p → r", "¬p → s"],
          conclusion: "r ∨ s",
          legende: "$p$ : « la thèse de la finitude est elle-même finie » ; $r$ : « elle n'est qu'une hypothèse qu'on peut ignorer (elle perd sa prétention à s'imposer) » ; $s$ : « elle contredit son propre contenu ». Le dilemme est valide : dans l'un et l'autre cas, la thèse est mise en difficulté. Tout dépend de ce que « finie » veut dire, comme le montre la résolution.",
        },
        {
          b: "piege",
          titre: "Autoréférence n'est pas autocontradiction",
          t: "Une proposition qui parle d'elle-même n'est pas pour cela paradoxale : « cette phrase a six mots » s'applique à elle-même sans contradiction. Ici, l'inconsistance, si elle existe, ne vient pas de l'autoréférence mais du conflit entre le **contenu** de la thèse (la finitude) et l'**acte** de l'asserter (prétendre à la validité). Voir, pour le cas d'un énoncé réellement paradoxal, le chapitre « Le Menteur et ses variantes » de la logique « Paradoxes et vérité ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Apel", t: "Pour Karl-Otto Apel (« La question d'une fondation ultime de la raison »), le principe du faillibilisme (critique virtuellement universelle) et celui d'une fondation suffisante du doute par l'évidence doivent être consistants ; l'auto-application du faillibilisme reproduit, selon la lecture de Panis, un paradoxe de type Menteur." },
            { titre: "Putnam", t: "Le relativisme total est incohérent : si tous les points de vue se valent, pourquoi pas celui qui le dit faux ? (voir « Justifier une thèse : de la preuve à la démonstration dialectique », section sur les écueils)." },
            { titre: "Rorty", t: "Comment surmonter l'autorité sans prétendre à l'autorité ? C'est le problème de l'ironiste, qui doute de son propre vocabulaire sans pouvoir l'étayer par des arguments." },
          ],
        },
        {
          b: "p",
          t: "Les enjeux sont élevés. Si l'on ne résout pas le dilemme, les propositions n'auraient ni fondation absolue ni statut fini : aucun statut épistémique déterminé. Faut-il alors poser des limites au scepticisme et ménager une part au dogmatisme, ou un scepticisme cohérent est-il possible ? Panis examine trois stratégies avant de proposer la sienne.",
        },
        { b: "h", t: "Solution 1 : la réponse irrationaliste" },
        {
          b: "p",
          t: "On supprime la contradiction en retirant à la thèse sa prétention à la validité au sens rationnel : on l'affirme non « sérieusement », mais comme un procédé rhétorique ou émotionnel, dont on ne revendique que l'effet. Les adjectifs « vrai » ou « rationnel » n'y seraient pas employés au sens épistémique, mais pour leur impact psychologique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Feyerabend", t: "Dans *Adieu la raison* (1987), il déclare qu'il peut mal se servir des principes, en tirer de mauvaises conclusions, mais qu'il entend s'en servir comme dispositifs rhétoriques, non comme fondations objectives ; le rationaliste, lui, devra lire ses raisons « objectivement » et s'y perdre." },
            { titre: "Derrida", t: "Dans *Marges de la philosophie* (1972) et dans « Limited Inc a b c » (1977, réponse à Searle), le débat avec Searle sur l'itérabilité du signe est cité par Panis, à côté de Feyerabend et de Rorty, pour une même défiance envers la prétention à la validité ; Panis ne fait pas de Derrida un partisan de la finitude." },
            { titre: "Rorty", t: "Dans *Contingence, ironie et solidarité* (1989), l'« ironiste » renonce à toute prétention à la validité : il ne plaide pas contre le vocabulaire qu'il veut remplacer, mais cherche à rendre attrayant celui qu'il préfère ; et il limite l'opposition entre persuasion rationnelle et irrationnelle à l'intérieur d'un jeu de langage." },
          ],
        },
        {
          b: "p",
          t: "Cette solution esquive le dilemme, mais retombe dans sa seconde branche : une thèse affirmée sans prétention à la validité n'est qu'une hypothèse qu'on peut ignorer. Surtout, elle est factuellement fausse : la finitude n'a pas été établie par un moyen émotionnel, mais rationnellement, à partir des insuffisances des procédures de preuve. La question n'est donc pas de savoir comment affirmer la finitude sans fondation rationnelle, mais comment assumer sa fondation rationnelle sans nier son contenu.",
        },
        {
          b: "rem",
          titre: "Rorty est-il si irrationaliste ?",
          t: "Panis note que Rorty défend aussi une validité entendue comme « utilité » ou « efficacité » du vocabulaire : dire que le vocabulaire freudien ou celui de Newton disent la vérité n'expliquerait rien, c'est un compliment à ceux dont le jargon nous a servi. Rorty reconnaît donc une prétention pragmatique à la validité. Il n'est pas, selon Panis, aussi antirationaliste qu'il veut le laisser croire.",
        },
        { b: "h", t: "Solution 2 : perfectible plutôt que réfuté" },
        {
          b: "p",
          t: "Une proposition peut être finie non parce qu'elle est fausse, mais parce qu'elle manque d'éléments (incomplète ou insuffisante : voir « Faillibilisme et histoire des réfutations »). On peut alors reformuler la thèse : « Toute proposition est aujourd'hui ou réfutable ou **perfectible**. » Cette formule est elle-même perfectible sans contradiction, comme le note Vittorio Hösle (1987) : on peut en améliorer les notions de « réfutation » ou de « perfectibilité » sans la rejeter.",
        },
        {
          b: "p",
          t: "Panis reconnaît que l'ajout de la perfectibilité précise le concept : « non absolument fondé » ne se réduit pas à « réfuté ». Mais une position améliorée est, à strictement parler, **remplacée** : une théorie chimique qui rendrait compte de la spécialisation des cellules, même avec des prémisses inchangées, ne serait plus la même théorie. Dire que la thèse est perfectible, c'est donc dire qu'elle est susceptible d'être rejetée, ce qui la ramène à l'hypothèse qu'on peut ignorer. Le dilemme persiste. (Le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » emploie la perfectibilité dans un autre débat, contre l'argument de Kuhlmann et de Hösle, pour montrer que critiquer n'est pas rejeter. Ici, la question est plus étroite : la perfectibilité sauve-t-elle la thèse de la finitude du dilemme ? Panis répond que non.)",
        },
        { b: "h", t: "Solution 3 : finitude abstraite et finitude effective" },
        {
          b: "p",
          t: "Autre stratégie : distinguer deux espèces de finitude. La finitude **abstraite** (spéculative, virtuelle) est celle d'une proposition qui ne rencontre pas d'objection, comme « dans la géométrie euclidienne… 180° » ; la finitude **effective** (objective) est celle d'une proposition qui en rencontre. Une théorie sans objection serait « moins finie », « moins incertaine » qu'une théorie qui en a. Appliquée à la thèse de la finitude, elle serait seulement abstraitement finie : plus solide que ses rivales. On éviterait ainsi le relativisme (toutes les propositions également incertaines) et un scepticisme sans justification.",
        },
        {
          b: "p",
          t: "Panis rejette cette solution. Les arguments de Peirce et de Wittgenstein (sans objection concrète, il est vain de ne pas croire) s'accordent avec la finitude : ils ne visent que le pyrrhonisme. La solution proposée met en cause la finitude même en lui ajoutant des degrés. Or « fini » abrège « non absolument fondé » : une position est soit absolument fondée, soit non ; il n'y a pas de troisième terme, donc pas de degrés de finitude.",
        },
        {
          b: "piege",
          titre: "Confondre un degré de justification avec un degré de finitude",
          t: "Il y a bien des degrés d'**acceptation rationnelle** : il paraît rationnel de préférer une position sans objection à une position qui en rencontre. Mais cela ne modifie pas la finitude, qui est binaire. Et l'absence d'objection ne détermine pas toujours l'acceptation : la physique quantique est jugée insuffisante par les physiciens et reste provisoirement acceptée. Le chapitre « L'acceptabilité rationnelle : vraisemblance et critère de préférence » traite des degrés d'acceptation.",
        },
        { b: "h", t: "La résolution de Panis" },
        {
          b: "p",
          t: "Panis juge inutile toute distinction supplémentaire : la définition suffit. Appliquée à elle-même, la proposition « Aucune proposition n'est aujourd'hui absolument fondée » devient : elle n'est pas, aujourd'hui, absolument fondée. Elle se relativise. Il y a autocontradiction seulement si l'on entend « non absolument fondé » au sens de « **équivalent à toute autre position** », comme le font, dit Panis, Kuhlmann, Apel, Hösle et la plupart des sceptiques : la thèse signifierait alors « toute proposition est équivalente à toute autre », admettrait sa propre contradictoire et se supprimerait.",
        },
        {
          b: "argument",
          premisses: ["b → a", "¬a"],
          conclusion: "¬b",
          legende: "$a$ : « *non absolument fondé* signifie *équivalent à toute autre position* » ; $b$ : « la thèse de la finitude se contredit ». La contradiction suppose le sens étroit ($b → a$). Si l'on refuse ce sens ($¬a$), il n'y a pas de contradiction. Reste à établir que le sens étroit n'est pas le seul : c'est la prémisse faible, et Panis y répond par la définition qui suit.",
        },
        {
          b: "p",
          t: "Or « fini » peut aussi signifier « **rationnellement acceptable aujourd'hui** » : il existe des procédures de preuve qui garantissent l'acceptation de tous les êtres rationnels connus (ou, de façon équivalente, l'acceptabilité compte tenu des positions actuellement connues). La thèse devient alors : « Toute proposition est aujourd'hui, tout au plus, rationnellement acceptable aujourd'hui », c'est-à-dire « dans l'état actuel des connaissances, on ne peut aboutir qu'à un savoir hypothétique, valable dans cet état ». Elle s'applique à elle-même sans contradiction, pour trois raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Elle n'est pas dogmatique", t: "Elle n'est affirmée qu'à partir des êtres rationnels actuels et des positions connues : elle n'exclut pas une révision future, y compris du fait de la finitude." },
            { titre: "Elle n'est pas relativiste", t: "Si elle est rationnellement acceptable compte tenu des données, elle exclut les positions concurrentes connues et, a fortiori, sa contradictoire." },
            { titre: "Elle est autoréférentielle sans autocontradiction", t: "Elle s'applique à elle-même et se montre acceptable aujourd'hui, par l'échec des procédures de fondation. La démonstration est en accord avec son résultat." },
          ],
        },
        {
          b: "p",
          t: "Le concept de finitude gagne ainsi en force. Il autorise un doute consistant (le doute faillibiliste, pas le doute pyrrhonien) et une **critique illimitée**, y compris de la critique illimitée elle-même : « toute proposition est aujourd'hui critiquable » s'applique à elle-même sans contradiction, pourvu qu'elle soit rationnellement acceptable dans l'état actuel des connaissances.",
        },
        { b: "h", t: "Albert, Popper, Apel : le faillibilisme peut-il se justifier ?" },
        {
          b: "p",
          t: "Le **rationalisme critique** de Popper postule l'absence de tout fondement absolu et en déduit la légitimité d'une critique universelle, qui peut s'appliquer à elle-même. Hans Albert (*Traktat über kritische Vernunft*, 1968) cherche à justifier ce postulat par le trilemme de Münchhausen, mais en tire seulement « tout est hypothétique » ou « tout est critiquable », sans résoudre les paradoxes qu'impliquent ces formules. Apel a donc beau jeu de lui demander pourquoi le principe d'une critique universelle et celui d'une fondation suffisante du doute par l'évidence sont consistants. Panis répond qu'il n'est pas nécessaire d'invoquer une finitude universelle valable en tout temps pour justifier la négation de tout fondement absolu : il suffit de constater l'insuffisance des procédures actuelles. Le rationalisme critique n'a ainsi besoin d'aucune preuve absolue pour justifier son postulat, et il peut s'appliquer à lui-même.",
        },
        {
          b: "histoire",
          titre: "Hösle, Kuhlmann, Apel : une autre issue",
          t: "Les trois auteurs voient dans l'autocontradiction du sceptique la preuve de principes absolus (la fondation ultime, *Letztbegründung*). Panis leur oppose que leur dilemme suppose le sens étroit de « non absolument fondé » et qu'une irréfutabilité actuelle n'est pas une irréfutabilité absolue (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve », section sur la preuve réflexive).",
        },
        {
          b: "retenir",
          t: [
            "Le dilemme : si la thèse de la finitude est finie, ce n'est qu'une hypothèse ignorable ; si elle ne l'est pas, elle se contredit.",
            "Trois solutions insuffisantes : irrationaliste (affirmer sans prétention à la validité), perfectible (améliorer, c'est remplacer), degrés de finitude (« fini » est binaire).",
            "Résolution : « fini » signifie « rationnellement acceptable aujourd'hui », non « équivalent à toute autre position ». La thèse est alors ni dogmatique ni relativiste, et autoréférentielle sans contradiction.",
            "Le rationalisme critique s'applique à lui-même : il lui suffit de constater l'échec actuel des procédures.",
          ],
        },
      ],
    },
    {
      id: "enjeux",
      titre: "Enjeux politiques, moraux et pratiques",
      blocs: [
        {
          b: "p",
          t: "Après la justification logique et épistémique, Panis ajoute des arguments d'ordre pratique, moral et politique. Ils ne prouvent pas la finitude ; ils montrent ce qu'il en coûte de la nier.",
        },
        { b: "h", t: "Le blocage de la recherche" },
        {
          b: "liste",
          num: true,
          items: [
            "Sans fondement absolu, même un savoir incontesté peut être dépassé.",
            "Ignorer cela, c'est croire qu'il n'y a plus rien à réviser.",
            "Donc on rejette a priori toute critique et toute position alternative : on entrave la recherche.",
            "Donc reconnaître la finitude est une condition nécessaire du progrès de la connaissance.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "Forme du raisonnement. $p$ : « on nie la finitude » ; $q$ : « on rejette a priori toute critique » ; $r$ : « on entrave le progrès ». C'est un syllogisme hypothétique : valide. La force de l'argument dépend de la vérité des deux prémisses (nier la finitude entraîne-t-il toujours le rejet de la critique ?), non de sa forme. Pour d'autres illustrations (économie, droit constitutionnel, principe de précaution), voir « Faillibilisme et histoire des réfutations ».",
        },
        { b: "h", t: "Mill : s'arroger l'infaillibilité" },
        {
          b: "p",
          t: "John Stuart Mill, au chapitre II de *De la liberté* (1859), donne un argument classique : toute interdiction de discuter une opinion suppose qu'on est infaillible. Panis le cite comme faillibilisme moral et politique avant la lettre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'opinion qu'on veut supprimer peut être vraie : on ne peut jamais être sûr qu'elle est fausse.",
            "Ceux qui la suppriment n'ont pas la certitude absolue : ils ne sont pas infaillibles.",
            "Refuser d'entendre une opinion parce qu'on est sûr de sa fausseté, c'est présumer sa propre certitude absolue.",
            "Donc étouffer une discussion, c'est s'arroger l'infaillibilité ; et même si l'opinion étouffée était fausse, ce serait encore un mal.",
          ],
        },
        {
          b: "rem",
          t: "Mill ajoute trois autres raisons : l'opinion étouffée peut contenir une part de vérité ; la vérité même, jamais contestée, devient préjugé ; elle perd son sens vivant. Cette dernière thèse est reprise dans le chapitre « Savoir, croyance, vérité : définir la connaissance » (section « Doxa et épistèmè : l'échelle des degrés du connaître »). On garde ici l'argument de l'infaillibilité, le plus directement lié à la finitude.",
        },
        { b: "h", t: "Normes publiques et société ouverte" },
        {
          b: "p",
          t: "Dans le contexte social et politique, nier la finitude des normes publiques (lois, décrets, Constitution), c'est nier qu'elles puissent être insuffisantes, erronées, périmées ou perfectibles. Toute opposition politique et toute contestation sociale deviennent illégitimes : on justifie un régime autoritaire. Au contraire, reconnaître que les normes sont finies autorise leur discussion, leur contestation, leur amélioration. Panis renvoie, pour le lien entre épistémologie et philosophie politique, à John Dewey (*Le public et ses problèmes*, 1927) et à Karl Popper (*La société ouverte et ses ennemis*, 1945), pour qui le faillibilisme fonde une société ouverte où l'on peut corriger ses institutions sans violence.",
        },
        { b: "h", t: "L'objection morale : certaines propositions ne se discutent pas" },
        {
          b: "p",
          t: "On objecte que certaines propositions peuvent certes se révéler fausses mais ne doivent pas être remises en cause : par exemple, « les attentats sur les tours jumelles de New York ont eu lieu le 11 septembre 2001 », en raison des décisions de justice, du respect des victimes et du danger du négationnisme. Panis oppose à cette objection un argument moral de même force : déclarer des propositions absolument fondées, c'est ouvrir la voie à ce que des propositions établies par les mêmes procédés, et pourtant fausses, soient tenues pour irréfutables. Il cite le faux charnier de Timișoara (Roumanie, 1989), où des corps exhumés furent présentés à tort comme les victimes d'un massacre récent : on n'aurait pas pu le dénoncer si l'on avait refusé de heurter la sensibilité des victimes réelles ou de fournir des armes aux négateurs.",
        },
        {
          b: "rem",
          titre: "Ce que l'argument ne dit pas",
          t: "Le droit de critiquer ne se coupe pas en tranches : si l'on interdit la critique du vrai par respect, on ne peut plus dénoncer le faux établi par la même procédure. Le doute légitime porte sur la **méthode de justification**, non sur la mémoire des victimes. Il ne signifie pas que la thèse négationniste soit « meilleure » ou aussi bonne que la thèse établie : le critère de préférence (voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence ») classe les positions, et celle-ci est, dans l'état des connaissances, sans commune mesure avec celles de ses contradicteurs. La finitude ne justifie pas le négationnisme ; elle empêche seulement qu'on le combatte par l'interdiction de principe plutôt que par les raisons.",
        },
        { b: "h", t: "Un faillibilisme devenu ordinaire" },
        {
          b: "p",
          t: "Panis note que ce faillibilisme est entré dans la philosophie même. Thomas Kuhn constate qu'il n'y a plus guère de philosophes des sciences qui cherchent encore des critères absolus pour la vérification des théories (*La structure des révolutions scientifiques*, 1962, postface de 1969). Jürgen Habermas affirme que la philosophie doit faire sienne à la fois la vision faillibiliste que les sciences empiriques ont d'elles-mêmes et leur rationalité procédurale (*La pensée postmétaphysique*, 1988). Jean Grondin écrit que la philosophie, jaillissant de la finitude humaine, doit s'aviser de sa propre finitude (*L'universalité de l'herméneutique*, 1993).",
        },
        {
          b: "def",
          titre: "pensée post-traditionnelle ou post-métaphysique",
          t: "Pour Habermas, la conscience contemporaine est **post-traditionnelle** (ou **post-métaphysique**) : celui qui argumente à partir de la tradition ou de principes tenus pour absolus est qualifié péjorativement de « fondationnaliste » ou de « dogmatique », alors que reconnaître le caractère faillible de ses propos est considéré comme normal.",
        },
        {
          b: "p",
          t: "Habermas (*Vérité et justification*, 1999) y ajoute une distinction de perspective. Dans les sociétés post-traditionnelles, tout savoir est considéré comme faillible **du point de vue d'une troisième personne** (celui de l'observateur) ; mais **du point de vue du participant**, nous sommes incapables de ne pas tenir notre savoir pour absolument vrai. Ce conflit psychologique reflète le conflit logique entre l'universalité visée et la finitude constatée.",
        },
        { b: "h", t: "La vie ordinaire et l'action" },
        {
          b: "p",
          t: "Le fait de la finitude est admis depuis toujours dans la vie quotidienne : chacun reconnaît plus ou moins implicitement que ses habitudes ne sont pas absolument fondées et que rien ne garantit qu'elles ne seront pas remises en cause demain. Hume fait dire à Philon, dans les *Dialogues sur la religion naturelle* (1779), que chacun, même dans la vie commune, est contraint d'avoir plus ou moins de cette philosophie sceptique : un scepticisme mitigé est au fond de la vie commune.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Annoncer « j'ai l'intention de faire x, mais peut-être ne le ferai-je pas » est étrange.",
            "Il serait tout aussi étrange de faire précéder x de l'énumération de tous les empêchements possibles.",
            "Il n'existe pas de liste finie des circonstances qui pourraient nous empêcher d'agir.",
            "Donc l'absence de précaution langagière ne signifie pas que l'on croit son savoir absolument fondé : on ne peut pas énumérer à l'avance l'ensemble des « à moins que ».",
          ],
        },
        {
          b: "p",
          t: "Ce raisonnement est de Donald Davidson (« Avoir une intention », 1978, dans *Actions et événements*) : l'énoncé d'intention « je vais faire x » présuppose un **faillibilisme implicite**. Panis y lit sa notion de finitude traduite dans la théorie de l'action : un fait si communément vécu qu'on n'a pas à le rappeler à chaque intention. (Pour la prétention à la validité dans l'action, voir le chapitre « La prétention à la validité et à l'universalité ».)",
        },
        {
          b: "ex",
          titre: "Le concert",
          t: "Tu dis : « Samedi soir, je vais au concert à telle salle. » Tu ne dis pas « si ma voiture démarre, si le concert n'est pas annulé, si je n'ai pas d'imprévu… », parce que la liste est ouverte. Ce n'est pas que tu te crois infaillible : c'est que tu ne peux pas l'écrire.",
        },
        { b: "h", t: "Le métaphysicien est faillible aussi" },
        {
          b: "p",
          t: "Dans son *Vocabulaire de métaphysique moderne*, Jean Alphonse remarque que l'effort d'intellection du métaphysicien est, comme tout autre, faillible. Il poursuit, sur un ton polémique, en comparant à un sectarisme de « nantis » du dire-vrai ceux qui, au nom des logiques scientistes, invoqueraient les erreurs accumulées au cours des siècles pour contester à la métaphysique tout pouvoir de produire du sens. Retenons, en laissant de côté la polémique, la symétrie qu'impose la finitude : si les erreurs du passé de la métaphysique prouvent sa faillibilité, celles de la science du passé prouvent la sienne ; la faillibilité est partagée, et nul ne peut en faire une arme exclusive contre l'autre.",
        },
        {
          b: "retenir",
          t: [
            "Nier la finitude, c'est rejeter a priori la critique : entraver la recherche, et justifier l'autoritarisme dans le droit et la politique.",
            "Mill : étouffer une opinion, c'est présumer qu'on est infaillible.",
            "L'objection morale (ne pas remettre en cause) se retourne : interdire de critiquer le vrai interdit de dénoncer le faux établi de la même manière.",
            "Le faillibilisme est la norme de la conscience post-métaphysique (Kuhn, Habermas, Grondin) ; il est partagé par la vie ordinaire (Hume) et l'action (Davidson).",
            "Point de vue de l'observateur : tout savoir est faillible ; du participant : nous tenons notre savoir pour absolument vrai.",
          ],
        },
      ],
    },
    {
      id: "regulatrice",
      titre: "Fonction régulatrice et dignité du savoir faillible",
      blocs: [
        {
          b: "p",
          t: "Reste une question : si l'on renonce à tout fondement absolu, que devient l'idée de validité universelle (acceptabilité par tous les êtres rationnels, partout et toujours) ? Est-elle un luxe, un reste ? Ce dernier temps de l'étude de la finitude répond qu'elle garde un rôle, mais pas celui que lui donnait l'absolutiste.",
        },
        { b: "h", t: "Inaccessible et inutile pour justifier" },
        {
          b: "p",
          t: "La validité universelle est aujourd'hui **inaccessible** (nous n'avons aucun moyen de garantir qu'elle est satisfaite) et **inutile** pour justifier un énoncé : au lieu de prétendre à la validité universelle, on peut se contenter de prétendre à une acceptation provisoire de tous les êtres rationnels connus. Panis se dit d'accord avec Rorty et Davidson : la vérité n'est pas un but ; le seul but commun des échanges de raisons est le consensus, jamais universel ni absolu, toujours « provincial et relatif ». Pour justifier une thèse, la vérité absolue ne sert à rien.",
        },
        {
          b: "p",
          t: "Mais on ne peut pas en conclure qu'on doive y renoncer définitivement. Rejeter une fois pour toutes la validité universelle reviendrait à affirmer qu'elle est éternellement inaccessible : c'est une thèse absolue, que la finitude interdit de poser. Proclamer cet abandon définitif serait à la fois dogmatique et contradictoire. « La vérité universelle est à jamais inaccessible » est elle-même une affirmation absolue.",
        },
        { b: "h", t: "On ne renonce pas à une prétention immanente par décision" },
        {
          b: "p",
          t: "Il y a plus. La prétention à l'universalité est immanente à toute prédication assertive (voir « La prétention à la validité et à l'universalité » pour l'argument). Or on ne peut renoncer à un présupposé immanent par un simple acte de volonté. Le critère de préférence ne la supprime pas : il la **suspend** dans le cadre de la démonstration. Panis la compare au désir d'immortalité (on ne peut le satisfaire, mais on ne peut non plus s'en libérer tout à fait) et à la propension de la raison pure à une métaphysique non critique : Kant écrit dans les *Prolégomènes à toute métaphysique future* (1783) que nous ne pouvons nous abstenir de rechercher les choses en soi, car l'expérience ne satisfait jamais pleinement la raison.",
        },
        {
          b: "argument",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Le noyau du raisonnement. $p$ : « toute assertion porte une prétention immanente à l'universalité » ; $q$ : « on ne peut y renoncer par un acte de volonté ». La forme est un *modus ponens* ; la vraie discussion porte sur la prémisse $p$, qu'étudie le chapitre « La prétention à la validité et à l'universalité ».",
        },
        { b: "h", t: "« Justifié pour nous, mais peut-être pas vrai »" },
        {
          b: "p",
          t: "Peut-on définir la finitude sans le concept de validité universelle ? Que veut dire : « justifié, mais peut-être pas vrai » ou « rejeté, mais peut-être vrai » ? Rorty répond qu'il suffit de se représenter des temps futurs où nos descendants seraient mieux informés et mieux doués d'imagination : « vrai » signifierait « justifié demain par des individus plus compétents ». Panis ne voit pas en quoi cela se distingue du concept de validité universelle : acceptation de tout être rationnel, en tout temps.",
        },
        {
          b: "p",
          t: "Il en tire une thèse : c'est le concept de validité universelle qui permet de définir la finitude et la faillibilité. Parce que nos capacités ne nous permettent pas de satisfaire à ses exigences, nous déclarons le savoir révisable. Cet écart correspond à l'usage *spéculatif* de « vrai » (voir, pour les deux usages, le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique »).",
        },
        {
          b: "piege",
          titre: "Validité universelle n'est pas correspondance aux choses en soi",
          t: "L'écart entre validité universelle et justification actuelle ne se confond pas toujours avec la distinction entre être et paraître, si celle-ci renvoie aux choses en soi opposées aux phénomènes. La validité universelle n'exige pas de rendre compte des choses en soi : elle exige seulement l'acceptation de tout être rationnel. Il se peut que la relativité générale ne décrive pas la structure réelle de l'espace-temps, mais qu'elle ait une validité universelle : cela voudrait dire que la structure réelle est inaccessible à la connaissance humaine, hypothèse que rien n'exclut.",
        },
        { b: "h", t: "Une idée régulatrice" },
        {
          b: "p",
          t: "Admettre la faillibilité, c'est autoriser et encourager l'invention de tests nouveaux et d'hypothèses plus audacieuses. Cela suppose de reconnaître aux justifications une valeur qui les transcende. Si le consensus actuel épuisait le concept de vérité, la recherche n'aurait plus d'intérêt ; on aboutirait à une attitude conservatrice, qui écarterait aussitôt toute proposition de nature à remettre en cause le consensus. La validité universelle est donc en quelque sorte une **idée régulatrice** : on ne peut garantir qu'elle sera réalisée, mais tendre vers elle introduit des pratiques fécondes.",
        },
        {
          b: "def",
          titre: "idée régulatrice",
          t: "Une **idée régulatrice** (au sens de Kant) oriente la recherche sans être jamais réalisée : elle n'est pas un objet qu'on peut connaître, mais un horizon qui guide l'usage de la raison. Habermas (*Vérité et justification*, 1999) y rattache un concept *non épistémique* de vérité, opératoire dans l'action sans être thématisé : la vérité d'une proposition dépasse sa justification actuelle.",
        },
        {
          b: "p",
          t: "Le scientifique n'a peut-être pas besoin de ce concept dans ses démonstrations : prétendre à des théories toujours meilleures lui suffit. Mais l'observateur de l'activité scientifique (le philosophe des sciences) peut y voir un processus d'apprentissage qui évolue de façon asymptotique vers la validité universelle. Cette validité n'a donc aucun rôle dans le contexte de démonstration, mais une place importante dans le contexte de découverte et dans la réflexion sur l'activité scientifique.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Le Coran énonce, dans l'histoire de Yūsuf, un principe de hiérarchie du savoir : فَبَدَأَ بِأَوْعِيَتِهِمْ قَبْلَ وِعَآءِ أَخِيهِ ثُمَّ ٱسْتَخْرَجَهَا مِن وِعَآءِ أَخِيهِ كَذَٰلِكَ كِدْنَا لِيُوسُفَ مَا كَانَ لِيَأْخُذَ أَخَاهُ فِى دِينِ ٱلْمَلِكِ إِلَّآ أَن يَشَآءَ ٱللَّهُ نَرْفَعُ دَرَجَٰتٍ مَّن نَّشَآءُ وَفَوْقَ كُلِّ ذِى عِلْمٍ عَلِيمٌ (12:76), « Il commença par leurs sacs avant le sac de son frère, puis il la sortit du sac de son frère. Ainsi avons-Nous machiné pour Yūsuf une ruse : il ne pouvait retenir son frère selon la loi du roi, à moins que Dieu ne le veuille. Nous élevons en degrés qui Nous voulons ; et au-dessus de tout détenteur de science il y a un Très-Savant. »",
            "Le verset concerne d'abord le récit, et la phrase finale n'est pas une thèse d'épistémologie. Des exégètes y lisent pourtant un principe général : aucun savant n'est le dernier. On peut y voir, sans forcer, un écho de l'idée régulatrice : la science humaine n'est jamais la dernière instance, et le chercheur peut tendre vers un savoir toujours plus complet sans se croire arrivé. C'est un rapprochement du chapitre, non une doctrine de Panis.",
          ],
        },
        { b: "h", t: "La dignité du savoir faillible" },
        {
          b: "p",
          t: "Reste le reproche : en renonçant à l'universalité, la démonstration faillible est une régression par rapport aux prétentions immanentes à la validité. Panis répond que la connaissance faillible a des atouts, une certaine **dignité** (Imre Lakatos, « Infinite regress and the foundations of mathematics », 1962 ; *Histoire et méthodologie des sciences*).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un procédé faillible peut justifier rationnellement des positions : la faillibilité n'est donc pas un obstacle à la justification.",
            "Donc la faillibilité ne soutient pas le relativisme : elle le réfute, puisque le relativiste reproche l'absence de fondement absolu.",
            "Ce reproche partage avec le fondationnalisme l'exigence d'un fondement absolu : ils ne s'opposent qu'en apparence.",
            "La connaissance faillible est plus réaliste et plus accessible que la connaissance universellement valide ; abandonner des normes utopiques est un progrès.",
          ],
        },
        {
          b: "p",
          t: "Lakatos a vu dans le falsificationnisme un recul mais aussi un progrès, car il nous débarrasse de normes que personne ne pouvait satisfaire. Il faut cesser de croire que tout ce qui n'est pas « fondé en vérité » ou justifié absolument n'a aucune valeur scientifique.",
        },
        { b: "h", t: "Oubli, hasard, incertitude : de nouvelles valeurs du savoir ?" },
        {
          b: "p",
          t: "Dans un cours d'épistémologie de la géographie consacré à une œuvre d'art cartographique (une carte mentale volontairement inexacte, dessinée de mémoire), l'auteur propose d'admettre parmi les valeurs du savoir « l'oubli, le hasard ou l'incertitude », plutôt que de mesurer seulement des ressemblances. Cette remarque, qui vient de l'épistémologie de l'art et de l'espace, appelle une précision : prise à la lettre, elle voudrait que l'incertitude cesse d'être un défaut et devienne une qualité du savoir.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'incertitude", t: "La finitude en fait un constat, pas une vertu : savoir qu'on ne peut garantir ne rend pas la connaissance meilleure. Elle a toutefois une valeur de méthode, puisqu'elle ouvre à la critique. La logique « Logique floue » (chapitre « Le vague et les degrés ») en traite pour le vague ; ce chapitre, pour le statut des propositions." },
            { titre: "Le hasard", t: "Les trouvailles inattendues de la recherche relèvent de la sérendipité (voir « Expérimentation, réductionnisme, systèmes et métascience » dans « Philosophie des sciences »)." },
            { titre: "L'oubli", t: "Une connaissance qui ne retient pas tout est sélective : l'oubli participe de ce que l'on retient. Cet angle relève d'une théorie de la mémoire plus que de la justification." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La validité universelle est inaccessible et inutile pour justifier, mais on ne peut pas y renoncer définitivement sans contradiction ni par un acte de volonté.",
            "« Justifié pour nous, mais peut-être pas vrai » suppose le concept de validité universelle ; il ne dit rien des choses en soi.",
            "La validité universelle est une idée régulatrice : elle oriente la recherche et évite le conservatisme du consensus.",
            "Le savoir faillible a sa dignité : il réfute le relativisme, partage avec lui l'exigence absolutiste qu'il a tort de poser, et abandonne des normes utopiques.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["absolutisme"], type: "qcm",
      question: "Qu'affirme l'absolutisme au sens du chapitre ?",
      options: [
        o("Une position n'est rationnellement acceptable que si on peut la rattacher à un fondement absolu", "C'est la définition : l'absolutisme exige un fondement que nulle critique ne peut ébranler.", true),
        o("Toutes les positions se valent", "C'est la thèse du relativisme, que l'absolutisme combat.", false),
        o("Aucune position n'est jamais acceptable", "Ce serait un scepticisme radical, et non l'absolutisme.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["finitude-def"], type: "vraifaux",
      affirmation: "Chez Panis, « fini » signifie « achevé, parfait ».",
      juste: false,
      pourquoi: "Au contraire : « fini » abrège « non absolument fondé » ; une proposition finie est inachevée, imparfaite, limitée.",
    },
    {
      id: "e3", niveau: 1, notions: ["statuts"], type: "qcm",
      question: "Comment appelle-t-on une proposition à la fois non absolument fondée et non réfutée ?",
      options: [
        o("Faillible", "C'est la définition retenue : elle peut encore être réfutée, mais ne l'est pas.", true),
        o("Réfutée", "Non : une proposition réfutée est contredite par des faits ou des positions mieux établies.", false),
        o("Absolument fondée", "Non : aucune proposition n'a aujourd'hui ce statut.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["arguments"], type: "vraifaux",
      affirmation: "Pour Panis, la crise des fondements des mathématiques est la raison qui justifie le faillibilisme.",
      juste: false,
      pourquoi: "Elle en est la cause historique (ce qui a provoqué la prise de conscience) ; les raisons sont des arguments formels examinés à part.",
    },
    {
      id: "e5", niveau: 1, notions: ["vocabulaire"], type: "qcm",
      question: "Laquelle de ces locutions est admise dans le vocabulaire de la finitude ?",
      options: [
        o("« Dans l'état actuel des connaissances »", "Elle limite la prétention à l'universalité : c'est la formule type.", true),
        o("« Il est absolument certain que »", "« Absolument » et « il est certain » sont exclus.", false),
        o("« Il en a toujours été ainsi »", "« Toujours » prétend valoir en tout temps : exclu.", false),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["fausses"], type: "vraifaux",
      affirmation: "La finitude cognitive affirme que toutes les propositions sont fausses.",
      juste: false,
      pourquoi: "Elle dit seulement qu'aucune n'est absolument fondée aujourd'hui ; une proposition peut être finie sans être fausse, et même vraie.",
    },
    {
      id: "e7", niveau: 2, notions: ["preuve", "finitude-def"], type: "validite",
      premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "Si une proposition absolument fondée exigeait une procédure q qu'on n'a pas, peut-on conclure qu'aucune n'est absolument fondée ? (Forme du noyau de la preuve.)",
    },
    {
      id: "e8", niveau: 2, notions: ["preuve"], type: "qcm",
      question: "À qui revient la charge de la preuve selon Panis ?",
      options: [
        o("Aux défenseurs de la validité universelle, qui doivent proposer une procédure de fondation absolue", "Si la finitude est l'absence de fondement absolu, seule une telle procédure la réfute ; en attendant, le savoir est fini.", true),
        o("Aux partisans de la finitude, qui doivent prouver l'impossibilité éternelle d'un fondement absolu", "Ils ne soutiennent pas cela : leur thèse est indexée sur l'état actuel des connaissances.", false),
        o("À personne : la question ne se pose pas", "Si la finitude se définit comme absence de fondement absolu, la charge de la preuve incombe à celui qui prétend en avoir un.", false),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["statuts"], type: "nombre",
      question: "Combien de statuts distincts (absolument fondée, faillible, réfutée) le chapitre reconnaît-il à une proposition ?",
      reponse: 3,
      pourquoi: "Trois : absolument fondée (aucune aujourd'hui), faillible (non fondée absolument, non réfutée) et réfutée.",
    },
    {
      id: "e10", niveau: 2, notions: ["fausses"], type: "qcm",
      question: "Pourquoi la finitude cognitive ne se réduit-elle pas à la faillibilité humaine ?",
      options: [
        o("Parce qu'elle tient à l'incapacité de principe des procédures, même pour des sujets idéalement compétents", "Elle s'appliquerait même à un ordinateur performant : ce ne sont pas nos négligences qui la causent.", true),
        o("Parce que la finitude disparaîtrait si l'on corrigeait toutes les erreurs des savants", "Non : même sans aucune erreur d'inattention ou de calcul, aucune procédure ne garantit l'acceptation universelle.", false),
        o("Parce qu'elle ne concerne que les propositions des sciences expérimentales", "Elle concerne toutes les propositions, y compris celles des mathématiques.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["politique"], type: "vraifaux",
      affirmation: "Pour Mill, étouffer une opinion revient à s'arroger l'infaillibilité.",
      juste: true,
      pourquoi: "On ne peut jamais être sûr que l'opinion qu'on supprime est fausse ; refuser de l'entendre, c'est présumer sa propre certitude absolue.",
    },
    {
      id: "e12", niveau: 2, notions: ["dilemme"], type: "qcm",
      question: "Dans le dilemme de la finitude, que se passe-t-il si la thèse « Toute proposition est finie » est elle-même finie ?",
      options: [
        o("Elle n'est qu'une hypothèse qu'on peut ignorer", "C'est la première branche : elle perd sa prétention à s'imposer.", true),
        o("Elle contredit son contenu", "C'est la seconde branche du dilemme, qui suppose au contraire qu'elle n'est pas finie.", false),
        o("Elle devient absolument fondée", "Au contraire : être finie, c'est ne pas l'être.", false),
      ],
    },
    {
      id: "e13", niveau: 3, notions: ["statuts"], type: "formaliser",
      phrase: "Une proposition est faillible exactement quand elle n'est ni absolument fondée ni réfutée.",
      dictionnaire: { p: "la proposition est absolument fondée", q: "la proposition est réfutée", r: "la proposition est faillible" },
      attendue: "r ↔ (¬p ∧ ¬q)",
    },
    {
      id: "e14", niveau: 3, notions: ["finitude-def", "vocabulaire"], type: "formaliser",
      phrase: "Cette proposition est finie sans être réfutée.",
      dictionnaire: { p: "la proposition est finie", q: "la proposition est réfutée" },
      attendue: "p ∧ ¬q",
    },
    {
      id: "e15", niveau: 3, notions: ["dilemme"], type: "validite",
      premisses: ["p ∨ ¬p", "p → r", "¬p → s"], conclusion: "r ∨ s",
      consigne: "Le dilemme est-il valide ? (Forme constructive : p, la thèse est finie ; r, une hypothèse ignorable ; s, elle se contredit.)",
    },
    {
      id: "e16", niveau: 3, notions: ["resolution"], type: "validite",
      premisses: ["b → a", "¬a"], conclusion: "¬b",
      consigne: "La thèse se contredit seulement si « non absolument fondé » signifie « équivalent à toute autre position ». Admettons qu'on ne l'entende pas en ce sens. Peut-on conclure qu'elle ne se contredit pas ?",
    },
    {
      id: "e17", niveau: 3, notions: ["perfectibilite"], type: "qcm",
      question: "Pourquoi Panis juge-t-il insuffisante la reformulation « toute proposition est aujourd'hui réfutable ou perfectible » ?",
      options: [
        o("Parce qu'améliorer une proposition, c'est à strictement parler la remplacer : dire qu'elle est perfectible, c'est dire qu'elle est susceptible d'être rejetée", "On retombe sur la seconde issue du dilemme (hypothèse ignorable).", true),
        o("Parce qu'elle est fausse", "Panis ne dit pas qu'elle est fausse, mais qu'elle laisse le dilemme intact.", false),
        o("Parce que le mot « perfectible » est interdit", "Rien de tel : l'ajout précise utilement le concept, mais ne résout rien.", false),
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["irrationalisme"], type: "qcm",
      question: "Pourquoi la réponse irrationaliste (Feyerabend, Rorty) échoue-t-elle selon Panis ?",
      options: [
        o("Elle retombe dans la seconde branche du dilemme et ne rend pas compte du fait que la finitude a été établie rationnellement", "Affirmée sans prétention à la validité, la thèse n'est qu'une hypothèse ; or elle a des raisons.", true),
        o("Parce qu'elle revient à poser un fondement absolu de la raison", "Au contraire : elle retire à la thèse sa prétention à la validité et ne pose aucun fondement.", false),
        o("Parce qu'elle prouve la finitude absolue", "Elle ne la prouve pas : elle la présente comme dispositif rhétorique.", false),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["regulatrice"], type: "vraifaux",
      affirmation: "Une idée régulatrice oriente la recherche sans être réalisée.",
      juste: true,
      pourquoi: "C'est la définition retenue (Kant, Habermas) : un horizon qui guide sans être atteint.",
    },
    {
      id: "e20", niveau: 3, notions: ["politique"], type: "qcm",
      question: "Que montre l'exemple du faux charnier de Timișoara dans l'argument moral de Panis ?",
      options: [
        o("Que déclarer certaines propositions absolument fondées empêcherait de dénoncer des faussetés établies par les mêmes procédures", "Le droit de critiquer ne se coupe pas : on ne peut défendre le vrai en interdisant la critique sans interdire de démasquer le faux.", true),
        o("Que toute proposition est fausse", "Non : l'exemple vise la manière d'établir, pas la fausseté universelle.", false),
        o("Que les victimes réelles n'ont aucun droit au respect", "L'argument ne dit rien de tel ; le doute porte sur la méthode, non sur la mémoire.", false),
      ],
    },
    {
      id: "e21", niveau: 4, notions: ["absolutisme", "arguments"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "« Si une proposition est absolument fondée, elle n'a jamais été remise en cause ; or celle-ci ne l'a jamais été : elle est donc absolument fondée. » Cet argument est-il valide ?",
    },
    {
      id: "e22", niveau: 4, notions: ["perfectibilite"], type: "qcm",
      question: "Pourquoi n'y a-t-il pas de « degrés de finitude », alors qu'il y a des degrés d'acceptation rationnelle ?",
      options: [
        o("Parce que « fini » abrège « non absolument fondé » : une position est ou n'est pas absolument fondée, sans troisième terme ; mais on peut préférer plus ou moins une position selon les objections", "La finitude est binaire ; l'acceptation rationnelle, elle, peut être graduelle.", true),
        o("Parce que toutes les propositions sont équivalentes", "C'est le relativisme que Panis rejette.", false),
        o("Parce que l'acceptation rationnelle est nulle", "Elle ne l'est pas : on peut préférer rationnellement une position sans objection.", false),
      ],
    },
    {
      id: "e23", niveau: 4, notions: ["resolution"], type: "qcm",
      question: "Comment Panis répond-il à Apel au sujet du rationalisme critique ?",
      options: [
        o("Il n'est pas nécessaire d'invoquer une finitude universelle ; il suffit de constater l'insuffisance des procédures actuelles, donc le rationalisme critique peut s'appliquer à lui-même", "La thèse indexée sur l'état actuel s'applique à elle-même sans contradiction.", true),
        o("Il affirme que le faillibilisme est faux", "Panis le soutient.", false),
        o("Il remplace le faillibilisme par un fondement absolu", "Il nie justement tout fondement absolu.", false),
      ],
    },
    {
      id: "e24", niveau: 4, notions: ["vocabulaire", "fausses"], type: "vraifaux",
      affirmation: "Dans un contexte de finitude, on ne peut plus dire « tous les corbeaux sont noirs ».",
      juste: false,
      pourquoi: "On peut le dire à condition de limiter la prétention (« dans l'état actuel des connaissances ») : la finitude restreint la prétention à l'universalité, pas la forme universelle.",
    },
    {
      id: "e25", niveau: 4, notions: ["vocabulaire"], type: "qcm",
      question: "Quelle phrase reste « certaine » au sens objectif limité dans un contexte de finitude ?",
      options: [
        o("« Dans l'état actuel des connaissances, il n'existe pas d'objection sérieuse à l'énoncé sur la somme des angles d'un triangle en géométrie euclidienne »", "La certitude porte sur l'acceptabilité aujourd'hui, non sur un contenu absolument fondé.", true),
        o("« La somme des angles d'un triangle vaut 180° en toute géométrie »", "L'énoncé sans limitation est réfuté par les géométries non euclidiennes.", false),
        o("« Aucune proposition ne sera jamais réfutée »", "Ce serait un absolu que la finitude refuse.", false),
      ],
    },
    {
      id: "e26", niveau: 4, notions: ["perspectives"], type: "qcm",
      question: "Que distingue Habermas entre le point de vue de la troisième personne et celui du participant ?",
      options: [
        o("Du premier, tout savoir est faillible ; du second, nous ne pouvons pas ne pas tenir notre savoir pour absolument vrai", "C'est le versant psychologique du conflit entre universalité visée et finitude constatée.", true),
        o("Du premier, tout savoir est infaillible ; du second, faillible", "C'est l'inverse.", false),
        o("Les deux points de vue sont identiques", "Habermas les distingue précisément.", false),
      ],
    },
    {
      id: "e27", niveau: 4, notions: ["politique"], type: "validite",
      premisses: ["p → q", "q → r"], conclusion: "p → r",
      consigne: "Nier la finitude (p) conduit à rejeter a priori la critique (q), ce qui entrave le progrès (r). La conclusion : nier la finitude (p) entrave le progrès (r). Le raisonnement est-il valide ?",
    },
    {
      id: "e28", niveau: 5, notions: ["dilemme", "resolution"], type: "qcm",
      question: "Sur quel présupposé repose, selon Panis, l'idée que la thèse de la finitude se contredit elle-même ?",
      options: [
        o("Que « non absolument fondé » signifie « équivalent à toute autre position »", "Avec ce sens, la thèse admet sa contradictoire et se supprime ; avec « rationnellement acceptable aujourd'hui », non.", true),
        o("Que la finitude est un principe a priori", "Panis la présente comme un fait contingent et non comme un principe a priori.", false),
        o("Que toute proposition est certaine", "Ce serait le contraire de la finitude.", false),
      ],
    },
    {
      id: "e29", niveau: 5, notions: ["regulatrice"], type: "qcm",
      question: "Selon Panis, que vaut la définition de Rorty (« vrai » = « justifié demain par des individus plus compétents ») ?",
      options: [
        o("Elle ne se distingue pas du concept de validité universelle (acceptation de tout être rationnel en tout temps)", "Les deux disent la même chose : le critère est l'acceptation de tous, présents et futurs.", true),
        o("Elle réfute le concept de validité universelle", "Elle le suppose au contraire.", false),
        o("Elle suppose l'accès aux choses en soi", "La validité universelle n'exige pas de décrire les choses en soi.", false),
      ],
    },
    {
      id: "e30", niveau: 5, notions: ["irrationalisme"], type: "vraifaux",
      affirmation: "Panis tient Rorty pour un antirationaliste intégral, sans aucune prétention à la validité.",
      juste: false,
      pourquoi: "Panis note que Rorty défend aussi une validité pragmatique comme utilité ou efficacité du vocabulaire : il n'est pas aussi antirationaliste qu'il veut bien le laisser croire.",
    },
    {
      id: "e31", niveau: 5, notions: ["arguments", "preuve"], type: "vraifaux",
      affirmation: "Selon Panis, la preuve apagogique de la finitude doit être complétée par un exposé des causes (physiologie, langage, société) pour être suffisante.",
      juste: false,
      pourquoi: "Il répond non : toute cause se vérifie par les procédures de preuve, une théorie radicale (jamais de fondation) contredirait la finitude, et les causes se lisent comme des lacunes actuelles ; la preuve apagogique suffit.",
    },
    {
      id: "e32", niveau: 5, notions: ["perspectives"], type: "qcm",
      question: "Que montre l'argument de Davidson sur les énoncés d'intention (« je vais faire x ») ?",
      options: [
        o("Que ces énoncés présupposent un faillibilisme implicite : on ne mentionne pas les obstacles, non par infaillibilité mais parce qu'on ne peut les énumérer", "Il n'existe pas de liste finie des circonstances qui pourraient empêcher d'agir.", true),
        o("Que celui qui agit se croit infaillible", "Le silence sur les obstacles n'est pas une croyance en l'infaillibilité.", false),
        o("Que toute intention est irrationnelle", "Rien de tel dans l'argument.", false),
      ],
    },
    {
      id: "e33", niveau: 5, notions: ["preuve", "regulatrice"], type: "qcm",
      question: "Que dit Panis de la prétention immanente à l'universalité face à la finitude ?",
      options: [
        o("Elle subsiste (on ne peut y renoncer par décision), mais la prétention légitime doit être limitée par les moyens de preuve disponibles", "La finitude limite la seconde, pas la première.", true),
        o("Elle disparaît dès qu'on admet la finitude", "On ne peut renoncer à un présupposé immanent par un simple acte de volonté.", false),
        o("Elle se confond avec la prétention légitime", "Ce sont deux choses : ce que vise l'assertion, ce que les moyens permettent.", false),
      ],
    },
  ],
};
