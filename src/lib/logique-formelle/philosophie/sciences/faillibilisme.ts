import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const faillibilisme: Chapitre = {
  id: "faillibilisme",
  titre: "Faillibilisme et histoire des réfutations",
  resume:
    "Comment les sciences en sont venues au faillibilisme : l'argument historique de S. Panis (les théories les mieux éprouvées, la physique d'Aristote puis celle de Newton, ont été réfutées), les évidences du sens commun renversées, la relativité physique distinguée du relativisme (Feyerabend, Popper, Lakatos), la charge théorique de l'observation, le rôle de la communauté scientifique, l'induction pessimiste, la réponse au scepticisme et au contextualisme, et ce que les chercheurs prétendent encore : vraisemblance et corroboration.",
  notions: [
    { id: "refuter", nom: "Réfuter : sens du mot, modus tollens, réfuter une thèse, un argument, une personne" },
    { id: "fait-historique", nom: "Le faillibilisme comme fait historique : de Claude Bernard à la révolution d'Einstein" },
    { id: "criteres", nom: "Les critères de validité d'une théorie (accord aux faits, cohérences, reconnaissance, prédiction) et leur insuffisance" },
    { id: "domaine", nom: "Théorie réfutée, théorie utile : domaine de validité, théorie fausse, incomplète ou insuffisante" },
    { id: "evidences", nom: "Les évidences du sens commun renversées (addition des vitesses, simultanéité, antipodes, nuit et jour)" },
    { id: "geometrie", nom: "La géométrie euclidienne, lieu de la certitude : géométrie axiomatique et géométrie physique" },
    { id: "relativite", nom: "Relativité physique et relativisme philosophique : invariance et universalité" },
    { id: "feyerabend", nom: "Faillibilisme (Popper, Lakatos, Watkins) et relativisme (Feyerabend)" },
    { id: "observation", nom: "L'observation chargée de théorie et la critique de la preuve empirique pure" },
    { id: "sensations", nom: "Les sensations ne fondent ni ne falsifient absolument ; le rôle limité des sens en physique" },
    { id: "communaute", nom: "Procédure de justification, communauté scientifique, cohérence externe et interdisciplinarité" },
    { id: "pessimiste", nom: "L'induction pessimiste, ses objections et la motivation tirée des procédures de preuve" },
    { id: "scepticisme", nom: "Justificationnisme, scepticisme, contextualisme, preuve réflexive et épistémologie naturalisée" },
    { id: "vraisemblance", nom: "Vraisemblance, corroboration, modestie des chercheurs et conditions de mise à l'épreuve" },
  ],
  sections: [
    {
      id: "fait-historique",
      titre: "Le faillibilisme comme fait historique (Aristote, Newton, Einstein)",
      blocs: [
        {
          b: "p",
          t: "Pourquoi les scientifiques d'aujourd'hui disent-ils si volontiers que leurs théories sont des hypothèses, des approximations, des constructions provisoires ? Ce n'est pas une pose : c'est le résultat d'une histoire, et cette histoire est le premier argument en faveur du faillibilisme. Le présent chapitre la raconte et en discute la portée, d'après l'étude de Sébastien Panis, *La démonstration dialectique* (thèse, 2007).",
        },
        {
          b: "p",
          t: "Il se tient volontairement à l'histoire et à la philosophie des sciences. Le raisonnement général sur la justification (le trilemme d'Agrippa et de Münchhausen, la finitude cognitive, la preuve apagogique, la preuve réflexive, la démonstration dialectique) a son chapitre en logique : voir le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » de la logique « Argumentation formelle ». Sa version de philosophe de la connaissance (absolutisme, définition de la finitude, dilemme de l'autoréfutation, enjeux pratiques) est dans le chapitre « Finitude cognitive et faillibilisme » du domaine « Théorie de la connaissance ». Ici, on regarde ce que les sciences ont réellement vécu.",
        },
        {
          b: "h",
          t: "Le vocabulaire : faillibilisme et réfutation",
        },
        {
          b: "def",
          titre: "faillibilisme",
          t: [
            "Le mot (*fallibilism*) vient de l'anglais ; Charles Sanders Peirce en fait, à la fin du XIXe siècle, un principe de l'enquête : nulle de nos connaissances n'est à l'abri d'une correction. Sa définition précise (toute proposition peut être réfutée un jour) est donnée dans le chapitre de logique cité plus haut ; retiens ici que le mot désigne une **attitude de recherche** autant qu'une thèse : on admet que ce qu'on tient pour acquis peut être renversé, et on s'organise en conséquence.",
          ],
        },
        {
          b: "def",
          titre: "réfuter",
          t: [
            "**Réfuter** une thèse, c'est établir qu'elle est fausse (ou, plus modestement, qu'elle est incompatible avec ce qu'on tient pour établi). La forme la plus simple en science est le *modus tollens* : si la théorie $p$ implique l'observation $q$, et que l'on observe que $q$ est faux, alors $p$ est fausse. Karl Popper (*Logik der Forschung*, 1934 ; *La logique de la découverte scientifique*) en fait le critère des théories scientifiques : elles doivent pouvoir être réfutées par l'expérience.",
            "Le terme demande trois précisions. On peut réfuter une **thèse** (montrer qu'elle est fausse), un **argument** (montrer qu'il est invalide, ou qu'il a une prémisse fausse, sans que sa conclusion soit pour autant fausse) ou une **personne** (l'attaque *ad hominem*, qui ne réfute rien de ce que la personne a dit).",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Le modus tollens, forme logique de la réfutation : $p$ est la théorie, $q$ une conséquence observable. Voir le chapitre « Arguments valides et sophismes formels » de la logique « Logique propositionnelle ». Il laisse intacte la question de savoir *quelle* partie d'un système est réfutée : c'est le problème de Duhem et de Quine, traité plus loin et dans le chapitre « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "rem",
          t: "La réfutation d'une thèse n'est pas la réfutation d'un argument : un argument valide à prémisse fausse ne prouve pas sa conclusion, mais celle-ci peut rester vraie. Pour les techniques de réfutation (contre-exemple, réduction à l'absurde), voir le chapitre « Réfuter et répondre aux objections » de la logique « Argumentation formelle » et, pour le contre-exemple en mathématiques, « Raisonnements mathématiques » de la logique « Logique des prédicats ».",
        },
        {
          b: "h",
          t: "Avant 1900 : une faillibilité admise de fait, marginale en philosophie",
        },
        {
          b: "p",
          t: "Le faillibilisme n'est pas né d'un coup. Plusieurs disciplines d'observation ont reconnu très tôt la fragilité de leurs conclusions : la médecine expérimentale (Claude Bernard, *Introduction à l'étude de la médecine expérimentale*, 1865, fait de l'hypothèse une simple proposition à mettre à l'épreuve), l'histoire naturelle, la paléontologie, l'économie politique, la sociologie. Mais cette reconnaissance reste, avant le début du XXe siècle, une pratique de métier : en philosophie, le faillibilisme et le scepticisme sont des positions marginales, et l'on croit encore volontiers à des fondements absolus.",
        },
        {
          b: "cartes",
          items: [
            { titre: "John Stuart Mill (1806-1873)", t: "*De la liberté* (1859) : étouffer une opinion, c'est s'arroger l'infaillibilité, puisqu'on ne peut être sûr qu'elle est fausse. Un faillibilisme moral et politique avant la lettre (voir le chapitre « Finitude cognitive et faillibilisme » pour l'argument)." },
            { titre: "Charles S. Peirce (1839-1914)", t: "Dans « Comment se fixer la croyance » (1877), il oppose les façons de fixer la croyance et défend la méthode de la science, qui soumet les hypothèses à l'épreuve des faits. Il donne au faillibilisme son nom." },
            { titre: "William Whewell (1794-1866)", t: "*Histoire des sciences inductives* (1837), *Philosophie des sciences inductives* (1840), *Novum Organon renovatum* (1858) : une philosophie de la découverte comme conjecture mise à l'épreuve, qui inspire plusieurs des auteurs suivants." },
            { titre: "William Stanley Jevons (1835-1882)", t: "*The Principles of Science* (1874) : une conception « hypothétique » de la méthode, où l'on propose des hypothèses et on en déduit des conséquences à vérifier. (Certaines références donnent par erreur le titre « The Philosophy of Science ».)" },
          ],
        },
        {
          b: "p",
          t: "Au XXe siècle, le faillibilisme devient un thème central, avec des variantes qu'il faut distinguer d'emblée. Du côté des **faillibilistes** : Karl Popper, Imre Lakatos, John Watkins. Du côté des **relativistes** : Paul Feyerabend et certaines lectures de Thomas Kuhn. La différence (admettre qu'on peut se tromper, ou nier qu'il y ait de bonnes raisons de préférer une théorie) est le sujet de la troisième section.",
        },
        {
          b: "h",
          t: "Le déclencheur : la mécanique de Newton réfutée",
        },
        {
          b: "p",
          t: "Pourquoi cette attitude s'est-elle répandue chez les scientifiques eux-mêmes ? Popper, dans son autobiographie intellectuelle *La quête inachevée* (version originale de 1974), répond : le caractère hypothétique de toute théorie est devenu une banalité à la suite de la révolution d'Einstein, qui a montré que même la théorie la mieux éprouvée, celle de Newton, n'est qu'une hypothèse, une approximation de la vérité.",
        },
        {
          b: "p",
          t: "Panis prolonge la remarque par une question : pourquoi ce contexte, et non la révolution copernicienne ou le pyrrhonisme antique, qui avaient eux aussi bousculé des certitudes ? Sa réponse : ce n'est pas le *contenu* de la physique d'Einstein qui a produit le doute généralisé, c'est le *fait* d'avoir réfuté la théorie que tous tenaient pour la mieux établie. Il faut donc voir ce que Newton avait pour lui.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Correspondance aux observations", t: "La théorie rend compte des phénomènes connus. Newton explique les marées, les trajectoires des planètes, la chute des corps." },
            { titre: "2. Cohérence interne", t: "Ses énoncés ne se contredisent pas : elle est un système déductif ordonné autour de lois du mouvement et de la gravitation (*Principia*, 1687)." },
            { titre: "3. Cohérence externe", t: "Elle s'accorde avec les autres théories alors admises (optique, chimie, astronomie), sans conflit." },
            { titre: "4. Reconnaissance intersubjective", t: "La communauté scientifique l'accepte, l'enseigne, la tient pour définitive." },
            { titre: "5. Prédictions justes de phénomènes inobservés", t: "Retour de la comète de Halley en 1758, prédit par Edmond Halley (qui l'avait observée en 1682) ; découverte de Neptune en 1846, à la position calculée par Urbain Le Verrier à partir des irrégularités d'Uranus." },
          ],
        },
        {
          b: "p",
          t: "On y ajoute des applications techniques : aujourd'hui encore, les trajectoires de fusées se calculent en mécanique newtonienne. Voici l'argument historique, présenté par prémisses et conclusion.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La mécanique newtonienne satisfaisait, à la fin du XIXe siècle, les cinq critères de validité admis (correspondance aux faits, cohérences interne et externe, reconnaissance, prédictions justes).",
            "Elle a pourtant été réfutée, puis dépassée, par la relativité d'Einstein.",
            "Donc aucun de ces critères, même réuni aux autres, ne garantit qu'une théorie soit définitive.",
            "Donc, si nos théories actuelles ne satisfont pas plus de critères que Newton, nous n'avons aucune raison de les croire définitives : le faillibilisme est généralisé.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que l'argument ne dit pas",
          t: "Ce raisonnement est un argument **par l'histoire**, c'est-à-dire une induction à partir de cas passés ; sa force et ses limites (objection de la généralisation abusive, induction pessimiste) sont examinées dans la sixième section. Panis le retient comme **cause** de la prise de conscience du faillibilisme, non comme sa preuve : la preuve vient de l'examen des procédures de justification (voir le chapitre de logique « Justifier une thèse »).",
        },
        {
          b: "h",
          t: "Avant Newton : la physique d'Aristote",
        },
        {
          b: "p",
          t: "Newton n'est pas le premier cas. Avant lui, la physique d'Aristote jouait le même rôle : cohérente, rendant compte de la plupart des faits connus, admise par toute la communauté savante pendant près de deux millénaires, et capable de rendre raison des éclipses de Lune (Aristote, *Du ciel*, II, 14, y voit même la preuve que l'ombre de la Terre est ronde). Elle fut pourtant ébranlée par Galilée (*Dialogue sur les deux grands systèmes du monde*, 1632) puis remplacée par la mécanique de Newton. Une théorie bien fondée n'est donc pas, pour autant, définitive.",
        },
        {
          b: "piege",
          titre: "Prévoir une éclipse, ce n'est pas avoir raison en physique",
          t: "On lit que la physique d'Aristote « prédisait les éclipses ». Précisons : les prédictions d'éclipses viennent de l'astronomie (cycles babyloniens, puis modèles géométriques grecs), non de la physique aristotélicienne du mouvement, qui n'en tire aucune date. Elle les *explique* par l'interposition de la Terre. Le cas illustre une règle de lecture générale : une théorie qui prédit bien un phénomène peut reposer sur un cadre explicatif faux ; c'est pourquoi la prédiction réussie n'établit pas la vérité (voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le réalisme et l'instrumentalisme).",
        },
        {
          b: "h",
          t: "Newton avait déjà des problèmes",
        },
        {
          b: "p",
          t: "L'image d'une théorie parfaite, balayée d'un coup par Einstein, est fausse. La théorie de Newton connaissait des difficultés bien avant 1905. Elles sont un bon modèle de ce que le chapitre « Justifier une thèse » appelle un **problème** : une difficulté que rencontre une position.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une anomalie empirique", t: "L'orbite de Mercure : son périhélie avance plus vite que ce que le calcul newtonien donne. Dès le milieu du XIXe siècle, Le Verrier chiffre l'écart ; Simon Newcomb le confirme plus tard. On ne parvint pas à l'expliquer par une planète cachée (le projet « Vulcain »)." },
            { titre: "Une lacune explicative", t: "La gravitation est posée sans que l'on donne sa cause. Newton lui-même refuse de forger une hypothèse sur ce point (« Hypotheses non fingo », scolie général de 1713)." },
            { titre: "Une difficulté conceptuelle", t: "Une force qui agit instantanément à distance ressemble aux « qualités occultes » que la physique mécaniste reprochait à la tradition scolastique et à l'alchimie. Leibniz et d'autres le lui ont reproché dès l'époque." },
          ],
        },
        {
          b: "p",
          t: "Imre Lakatos (*Histoire et méthodologie des sciences*) va plus loin : dès son premier modèle, la théorie était entourée d'« énigmes » prévisibles, et Newton savait que ses premiers modèles étaient, comme il le dit, fortement approximatifs, voire faux. Pierre Thuillier note de même que certaines théories prospèrent bien que réfutées dès leur naissance. La leçon est double : une théorie « pleinement valide » n'est jamais sans problème, et un problème ne suffit pas, à lui seul, à la faire abandonner (voir le chapitre « Réfutabilité, démarcation et critique de la falsification »).",
        },
        {
          b: "h",
          t: "Quand une théorie cohérente et efficace est pourtant écartée : le phlogistique",
        },
        {
          b: "p",
          t: "Le cas du phlogistique (Stahl, début du XVIIIe siècle) montre que la **cohérence externe** peut peser plus que l'efficacité. Cette théorie de la combustion était cohérente en elle-même et permettait de prévoir bien des phénomènes (un corps brûle en perdant du phlogistique). Elle fut rejetée parce que, pour les métaux, elle contredisait la conservation de la matière que l'on tirait de la pesée : les métaux calcinés *gagnent* en masse. Lavoisier (à partir de 1777) y substitua la combustion comme combinaison avec l'oxygène. Une théorie interne-cohérente et efficace n'est donc pas pleinement valide si elle heurte ce que d'autres théories admises établissent.",
        },
        {
          b: "h",
          t: "Quand Einstein doutait de lui-même",
        },
        {
          b: "p",
          t: "Popper rapporte qu'Einstein tenait sa propre théorie pour l'approximation d'une théorie meilleure, qu'il ne regardait pas comme le dernier mot ; il le dit aussi de Newton. La réalité est nuancée : en 1914, dans ses lettres à Zangger et à Besso, il se montre presque certain de la justesse de la relativité générale, et en 1921 il y voit une étape vers une théorie unitaire ; à Born, il écrit que sa théorie a « une allure donquichottesque ». Il n'y a pas d'attitude uniforme, même chez un seul savant, et l'interprétation de ces citations vient en grande partie de l'historien Jean Eisenstaedt (*Einstein et la relativité générale*, 2002).",
        },
        {
          b: "h",
          t: "Réfutée n'est pas inutile : le domaine de validité",
        },
        {
          b: "def",
          titre: "domaine de validité",
          t: "Le **domaine de validité** d'une théorie est l'ensemble des situations où ses résultats sont assez proches de ceux qu'on observe : une théorie peut être valide dans son champ et réfutée hors de lui.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Newton et la courbure", t: "En aérospatiale, on utilise la mécanique de Newton : dans le champ de gravitation faible de la Terre, la courbure de l'espace-temps est imperceptible, et les écarts avec la relativité générale sont négligeables pour l'usage." },
            { titre: "Le domaine d'une loi approchée", t: "Les lois de l'optique géométrique (propagation en ligne droite) sont valables dans certaines limites (taille des obstacles grande devant la longueur d'onde). Carl Hempel les prend comme exemple de lois « approchées »." },
            { titre: "Pétanque et atomes", t: "Une boule de pétanque ne produit pas d'interférences, un atome oui (Étienne Klein) : la mécanique classique convient à l'une, la mécanique quantique à l'autre." },
            { titre: "La relativité générale elle-même", t: "Est-elle universelle, ou valable seulement dans une phase de l'histoire de l'univers (l'expansion) ? Marc Lachièze-Rey et Eisenstaedt posent la question de son domaine." },
          ],
        },
        {
          b: "piege",
          titre: "L'efficacité n'est pas la vérité",
          t: "Pierre Thuillier le rappelle : une théorie efficace n'est pas forcément vraie, et la notion même de théorie implique, dit-il, une part d'incertitude. Bonneau ajoute qu'aucun scientifique ne peut prétendre à une vérité absolue. L'exemple de la gravitation newtonienne qui guide les fusées sans être exacte l'illustre. Mais attention au contresens inverse : la théorie réfutée sert encore, et c'est ce qui la distingue d'une erreur grossière.",
        },
        {
          b: "retenir",
          t: [
            "Le faillibilisme vient d'une histoire : les théories les mieux éprouvées (la physique d'Aristote, celle de Newton) ont été réfutées ou dépassées.",
            "Newton satisfaisait cinq critères de validité ; aucun ne garantit qu'une théorie soit définitive.",
            "Une théorie a des problèmes avant d'être renversée (périhélie de Mercure, action à distance) ; un problème n'est pas toujours une réfutation.",
            "Réfutée dans un domaine, une théorie peut rester valide et utile dans un autre.",
          ],
        },
      ],
    },
    {
      id: "evidences",
      titre: "Les évidences du sens commun renversées",
      blocs: [
        {
          b: "p",
          t: "La relativité d'Einstein n'a pas seulement réfuté une théorie savante : elle a retourné des évidences que tout le monde partageait. L'historien Jean Eisenstaedt rappelle que la loi d'addition des vitesses paraissait « impensable » à renverser pour l'homme du XIXe siècle, à l'époque des chemins de fer, et que la simultanéité de deux événements lointains semblait plus fondamentale encore que le temps lui-même. Leçon : **l'évidence ressentie n'est pas un critère de vérité**. Ce qui semblait impensable a été corrigé.",
        },
        {
          b: "h",
          t: "Trois évidences ébranlées en physique",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'addition des vitesses", t: "Si tu marches à 5 km/h dans un train qui roule à 100 km/h, tu avances à 105 km/h par rapport au quai : c'est la règle classique. Elle est fausse en toute rigueur : la formule exacte est (u + v) / (1 + uv/c²), où c est la vitesse de la lumière. Pour des vitesses ordinaires l'écart est infime ; pour des vitesses proches de c, il est considérable. La lumière a la même vitesse dans tous les référentiels (expériences de Michelson et Morley, 1887)." },
            { titre: "Temps et espace absolus", t: "Pour Newton, l'espace et le temps sont donnés une fois pour toutes, indépendants l'un de l'autre. En 1908, Hermann Minkowski les réunit dans un **espace-temps** à quatre dimensions (une géométrie dite pseudo-euclidienne), où la distance entre événements ne se découpe pas de la même manière pour tous les observateurs." },
            { titre: "La simultanéité à distance", t: "Deux événements simultanés pour un observateur ne le sont pas pour un autre en mouvement. Le paradoxe des jumeaux (formulé par Paul Langevin en 1911) en tire une conséquence : le voyageur qui revient d'un voyage à grande vitesse est plus jeune que son frère resté sur Terre." },
          ],
        },
        {
          b: "rem",
          titre: "Un exemple volontairement approximatif",
          t: "Les chiffres du train sont des ordres de grandeur pédagogiques : ils montrent que la correction relativiste est insensible à l'échelle humaine, ce qui explique que l'évidence ait duré si longtemps. Une théorie fausse peut donc rester excellente pour tout l'usage quotidien.",
        },
        {
          b: "h",
          t: "La géométrie, lieu de la certitude",
        },
        {
          b: "p",
          t: "Panis soutient que ce qui distingue la révolution d'Einstein des autres, c'est qu'elle a atteint le **lieu privilégié de la certitude** : la géométrie d'Euclide. Celle-ci passait pour la « science reine », modèle de la théorie déductive et de la certitude absolue (Robert Blanché, *L'axiomatique*, 1955) ; Kant en faisait la forme a priori de l'espace.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Par deux points passe une droite", t: "On peut toujours joindre deux points par un segment de droite." },
            { titre: "2. Tout segment se prolonge", t: "Un segment se prolonge indéfiniment en ligne droite." },
            { titre: "3. Le cercle", t: "On peut tracer un cercle de centre et de rayon donnés." },
            { titre: "4. Les angles droits", t: "Tous les angles droits sont égaux entre eux." },
            { titre: "5. Le postulat des parallèles", t: "Chez Euclide : si une droite coupe deux droites en formant du même côté des angles intérieurs dont la somme est inférieure à deux droits, ces droites se rencontrent de ce côté. On l'énonce souvent sous la forme équivalente : par un point hors d'une droite passe une seule parallèle à cette droite." },
          ],
        },
        {
          b: "rem",
          titre: "Les demandes d'Euclide",
          t: "Euclide appelle ces énoncés des *demandes* (*aitēmata*, souvent traduites par « postulats »). La liste ci-dessus modernise leur formulation ; seule la cinquième posait problème depuis l'Antiquité, parce qu'elle semblait démontrable. Au XIXe siècle, Lobatchevski (vers 1829), Bolyai (1832) et, d'une autre manière, Riemann (1854, publié en 1868) construisent des géométries cohérentes qui la rejettent.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La géométrie d'Euclide passait pour absolument certaine : modèle de théorie déductive, a priori kantien de l'espace.",
            "Elle reposait sur des postulats jugés évidents, dont celui des parallèles.",
            "La relativité générale (1915) décrit un espace-temps courbe, qui ne vérifie pas la géométrie euclidienne.",
            "Donc le lieu même de la certitude est atteint, et, par conséquent, le doute se propage à toutes les disciplines.",
          ],
        },
        {
          b: "p",
          t: "C'est une forme d'argument *a fortiori* : si la géométrie, qui passait pour la plus sûre, a été remise en cause, aucune autre discipline ne peut prétendre à une validité absolue. Cette thèse de Panis est reprise, sous l'angle de la théorie de la connaissance, dans le chapitre « Finitude cognitive et faillibilisme ». La même idée se retrouve dans la formule rapportée de David Hilbert à Göttingen, qui demandait où trouver la certitude si la pensée mathématique elle-même échoue.",
        },
        {
          b: "def",
          titre: "géométrie axiomatique et géométrie physique",
          t: [
            "La **géométrie axiomatique** est un système d'axiomes cohérent dont on tire des théorèmes, sans que se pose la question de sa vérité physique : euclidienne ou non, elle est vraie *dans* sa théorie.",
            "La **géométrie physique** est celle qui décrit l'espace réel, mesuré avec des règles et des rayons lumineux.",
          ],
        },
        {
          b: "p",
          t: "Les mathématiciens ont répondu à la crise par cette distinction : les géométries non euclidiennes relèvent de la première, la vraie géométrie de l'espace (la physique) resterait euclidienne. Cela renforçait le crédit d'Euclide. Or la relativité générale montre que les non euclidiennes servent aussi en géométrie physique : l'espace-temps réel est courbe, déformé par la matière et dynamique (l'univers est en expansion, et cette expansion accélère). L'espace n'est donc pas un cadre vide « donné a priori » qui se remplit ensuite : sa structure dépend de son contenu matériel.",
        },
        {
          b: "rem",
          titre: "Kant, Cassirer, Gödel : que reste-t-il de l'a priori ?",
          t: "La relativité générale invalide l'idée kantienne d'un espace donné a priori et indépendant de la matière, pas nécessairement celle d'un temps ordonnant l'expérience : Kurt Gödel (1949) a soutenu que, sur le temps, la relativité donnait plutôt raison à Kant. Ernst Cassirer (*Zur Einsteinschen Relativitätstheorie*, début des années 1920) tente de sauver un a priori kantien « relativisé », défini non par son contenu mais par sa fonction. Le chapitre « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie » reprend la discussion de Poincaré.",
        },
        {
          b: "p",
          t: "Pour apprécier ce qui est réfuté, il faut préciser : Euclide n'est pas invalidé *comme géométrie mathématique* (ses théorèmes restent démontrés à partir de ses axiomes) mais *comme description de l'espace physique*. C'est déjà ce que Poincaré (*La science et l'hypothèse*, 1902) avait aperçu : la géométrie euclidienne est une convention de langage, la plus commode, mais un espace non euclidien resterait possible. La distinction entre géométrie axiomatique et géométrie physique existait d'ailleurs implicitement : la droite se définit mathématiquement par superposition (deux points déterminent une droite), physiquement par la trajectoire d'un rayon lumineux, ce que savaient déjà les arpenteurs du cadastre égyptien.",
        },
        {
          b: "p",
          t: "Einstein lui-même a mis du temps à accepter toutes les conséquences de sa théorie : déformations locales brutales de l'espace-temps, trous noirs (débat autour de la solution de Schwarzschild), expansion de l'univers, qu'il avait d'abord voulu éviter en ajoutant à ses équations une constante cosmologique, pour obtenir un univers statique. Les révolutions scientifiques ont des acteurs qui résistent, y compris leur initiateur.",
        },
        {
          b: "h",
          t: "Newton et Euclide : le cas le plus spectaculaire",
        },
        {
          b: "p",
          t: "Pour Panis, la physique newtonienne remplissait toutes ses prétentions à la validité (correspondance empirique, cohérence interne et externe, reconnaissance, applications), et sa chute entraîne celle de l'espace euclidien comme description du réel : c'est le cas modèle du renversement d'une théorie pleinement valide. D'autres bouleversements vont dans le même sens : la physique quantique remet en cause des principes du sens commun ; en chimie, la découverte du deutérium et de l'eau lourde par Harold Urey (1931) a révélé, pour une substance aussi banale que l'eau, une variété que la chimie antérieure n'attendait pas.",
        },
        {
          b: "h",
          t: "Les quanta et la logique",
        },
        {
          b: "p",
          t: "Dans les années 1920, la physique quantique invalide la mécanique classique et plusieurs principes du sens commun : la causalité stricte, la conservation de la substance, la continuité spatio-temporelle de la trajectoire. On en tire parfois la conclusion que la logique elle-même est réfutée. Les spécialistes (Robert Blanché, Étienne Klein) notent le contraire : les principes de la logique déductive (non-contradiction, tiers exclu) résistent, et la complémentarité de Niels Bohr (1927), qui décrit un même objet par des descriptions incompatibles selon le dispositif de mesure, a été prise à tort pour une contradiction : ces descriptions ne se produisent pas dans la même expérience. La proposition d'une « logique quantique » (Birkhoff et von Neumann, 1936) reste discutée et n'est pas traitée par Panis.",
        },
        {
          b: "p",
          t: "Même constat pour les logiques et arithmétiques alternatives : elles ne remplacent pas la logique classique, elles la complètent et amènent à redéfinir ses concepts (l'intuitionnisme, les logiques modales : voir la logique « Logique intuitionniste » et la logique « Logique modale »). La pluralité des systèmes n'a pas renversé la logique classique, elle l'a **située**. C'est une illustration du faillibilisme sans relativisme : on peut changer d'axiomes en gardant des raisons de le faire (voir Largeault, Dummett, Miquel sur l'intuitionnisme).",
        },
        {
          b: "h",
          t: "D'autres évidences devenues fausses ou insuffisantes",
        },
        {
          b: "cartes",
          items: [
            { titre: "La rotondité de la Terre", t: "Dès le Ve siècle avant J.-C., la sphéricité de la Terre heurte le vécu partagé (un monde en forme de disque, l'impossibilité des antipodes). Elle s'impose grâce à l'autorité de Platon (qui la met dans la bouche de Socrate dans le *Phédon*) puis d'Aristote, qui l'appuie par des observations (ombre de la Terre sur la Lune, étoiles qui changent de hauteur selon la latitude). Le contre-intuitif a déjà vaincu l'évidence (J. Eisenstaedt)." },
            { titre: "Les mathématiques contre-intuitives", t: "Les asymptotes (courbes qui s'approchent d'une droite sans jamais la toucher) ont déconcerté, Leibniz les évoque dans ses *Nouveaux essais*. Les **nombres imaginaires**, ainsi nommés parce qu'ils paraissaient absurdes, servent aujourd'hui à décrire les ondes sinusoïdales et se rencontrent jusque dans l'étude des nombres premiers (Marcus du Sautoy)." },
            { titre: "Les mœurs", t: "En morale, la diversité des coutumes a démenti l'idée d'une norme évidente et universelle : Hérodote (*Enquête*, III, 38) rapporte que les Grecs brûlent leurs morts et que les Callaties les mangent, chacun jugeant l'usage de l'autre scandaleux ; les récits de James Cook (XVIIIe siècle) puis l'ethnologie du XIXe siècle montrent d'autres normes qui garantissent elles aussi le bien-être. L'évidence morale locale n'est pas universelle." },
          ],
        },
        {
          b: "h",
          t: "Une proposition en trois étapes : « la nuit succède au jour »",
        },
        {
          b: "p",
          t: "Voici comment une proposition qui paraît incontestable évolue. Elle est tenue pour incontestable par les Grecs. Pythéas de Marseille (IVe siècle avant J.-C.), revenu de Thulé, rapporte des jours et des nuits très longs : la proposition est invalidée, puis précisée en « la nuit succède au jour *en tels endroits de la Terre* ». Enfin, à très long terme, la rotation de la Terre ralentit (de l'ordre de deux millisecondes par siècle pour la durée du jour) : si elle se synchronisait sur son orbite, une face resterait toujours tournée vers le Soleil, comme la Lune l'est vers la Terre ; la proposition serait alors insuffisante en un autre sens.",
        },
        {
          b: "rem",
          titre: "Réserves",
          t: "Le récit de Pythéas ne nous est connu que par des sources indirectes (Strabon, Pline), qui rapportent surtout des jours et des nuits très longs près du cercle polaire : l'idée de « nuits de plusieurs mois » est plutôt une exagération ultérieure. La synchronisation de la Terre sur le Soleil est une spéculation à très long terme. L'exemple vaut comme illustration de la succession des précisions, non comme chronologie établie.",
        },
        {
          b: "retenir",
          t: [
            "La relativité a renversé des évidences (addition des vitesses, temps absolu, simultanéité) ; l'évidence ressentie n'est pas un critère de vérité.",
            "Elle a surtout atteint la géométrie d'Euclide, lieu de la certitude : d'où le raisonnement *a fortiori* que nulle discipline n'est à l'abri.",
            "Distinguer géométrie axiomatique (reste valide) et géométrie physique (euclidienne n'est plus la bonne description).",
            "Les quanta n'ont pas aboli la logique ; la pluralité des logiques situe la logique classique sans la détruire.",
          ],
        },
      ],
    },
    {
      id: "relativisme",
      titre: "Relativisme ou faillibilisme ? Feyerabend, Popper, Lakatos",
      blocs: [
        {
          b: "p",
          t: "Si les théories les mieux établies sont réfutées, ne faut-il pas conclure que tout est relatif ? Deux confusions se mêlent ici, qu'il faut démêler. La première porte sur la théorie d'Einstein elle-même ; la seconde, sur ce qu'on peut conclure de la chute des théories.",
        },
        {
          b: "h",
          t: "La relativité d'Einstein n'est pas le relativisme",
        },
        {
          b: "p",
          t: "On objecte que la relativité a diffusé le faillibilisme parce qu'elle prouverait que le vrai dépend du point de vue. C'est confondre un nom et une chose.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On objecte : la relativité montre que le vrai dépend du point de vue.",
            "Mais elle pose une **constante absolue** : la vitesse de la lumière dans le vide, 299 792 458 m/s, exacte par définition du mètre depuis 1983 (dans l'eau, elle est d'environ 225 000 km/s, ce qui correspond à l'indice de réfraction 1,33).",
            "Elle pose un principe de **covariance** (les équations de la physique ont la même forme dans tout système de coordonnées) et des **lois de transformation** entre référentiels.",
            "Les grandeurs relatives (durées, longueurs, vitesses mesurées) se déduisent d'invariants.",
            "Donc la relativité physique n'est pas le relativisme philosophique : c'est plutôt une description plus universelle que celle de Galilée ou de Newton.",
          ],
        },
        {
          b: "p",
          t: "Eisenstaedt parle d'un « relativisme de la description » : ce qui est relatif, c'est la façon de décrire ; l'essence de la théorie est l'invariance. Le nom a prêté à confusion : Einstein aurait un temps songé à appeler sa théorie « théorie des invariants » (point d'érudition à vérifier : la source primaire serait une lettre citée par Eisenstaedt).",
        },
        {
          b: "def",
          titre: "invariance",
          t: "Une **invariance** est une propriété ou une loi qui reste la même quel que soit le point de vue (le référentiel, le système de coordonnées). Les scientifiques cherchent des propositions de forme universelle (« tout *x* est *y* ») et des invariances : pour Einstein, les lois de la nature doivent valoir dans tous les systèmes de référence, quel que soit leur état de mouvement (immobile, en mouvement uniforme, accéléré). Chercher des invariances, ce n'est pas prétendre à une fondation absolue : on cherche ce qui résiste au changement de point de vue, non ce qui échapperait à toute révision.",
        },
        {
          b: "h",
          t: "L'universalité comme marque de la connaissance scientifique",
        },
        {
          b: "p",
          t: "Max Planck (*Scientific Autobiography*, 1948 ; *Wissenschaftliche Selbstbiographie*) écrit que, au-delà du relatif des mesures, la tâche du physicien est de découvrir l'absolu, l'invariant universellement valable. Léna Soler (*Introduction à l'épistémologie*) observe que les connaissances scientifiques sont supposées avoir une « valeur universelle » : une justification vérifiable par tous. Renoncer à l'universalité, ce serait renoncer à la science. Feyerabend est cité en contrepoint, pour la thèse du « bout du chemin » (il n'y aurait, au bout de toutes les enquêtes, aucune raison universelle).",
        },
        {
          b: "h",
          t: "Feyerabend, adversaire du faillibiliste",
        },
        {
          b: "p",
          t: "Paul Feyerabend (1924-1994) est le relativiste que Panis prend pour interlocuteur. Dans *Adieu la raison* (1987), il soutient que les débats scientifiques se tranchent par des jeux de pouvoir et des préférences populaires ; sans raisons objectives, il ne reste que la rhétorique, et de là la tolérance. Voici son argument tel que le présente Panis.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il existe de nombreux moyens de décider entre des théories (il n'y en a pas un seul).",
            "Le conflit est souvent résolu par des rapports de force et des préférences non raisonnées.",
            "Un raisonnement n'est admis que s'il est plausible, c'est-à-dire d'accord avec des hypothèses elles-mêmes non raisonnées.",
            "Donc il n'y a pas de raison objective contraignante : on ne dispose que de la rhétorique, d'où la tolérance.",
          ],
        },
        {
          b: "p",
          t: "Panis cite cette position pour illustrer **ce à quoi mène l'absence de validité** : une coordination par la force ou la persuasion. La réponse du faillibiliste tient en une distinction : de « aucune raison n'est *absolument* contraignante » on ne peut pas conclure « il n'y a *aucune* raison de préférer une théorie à une autre » (voir le chapitre « La prétention à la validité et à l'universalité » et le chapitre « Scepticisme, doute et relativisme » du domaine « Théorie de la connaissance », et, pour le critère de préférence, « Justifier une thèse »).",
        },
        {
          b: "rem",
          titre: "« Tout est bon » : une règle ou un constat ?",
          t: "La formule « *anything goes* » (« tout est bon », *Contre la méthode*, 1975) est souvent prise pour un conseil de laxisme. Feyerabend la présente plutôt comme le résultat de l'histoire : toute règle méthodologique proposée a été violée, et utilement, par des savants. Il n'y a pas, dit-il, une méthode scientifique, mais « une forte dose d'opportunisme ». Einstein avait déjà écrit (*Reply to Criticisms*, 1949) que le scientifique apparaît à l'épistémologue systématique comme un « opportuniste sans scrupule ». Que la pratique soit plus souple que les règles n'est donc pas une découverte de Feyerabend ; sa thèse propre est qu'aucune règle ne guide jamais à coup sûr.",
        },
        {
          b: "h",
          t: "Le progrès dépend de ce qu'on vise : l'exemple de l'art",
        },
        {
          b: "p",
          t: "Feyerabend (*Adieu la raison*, d'après Vasari et Alberti) illustre le relativisme des critères par la peinture : la perspective et les couleurs délicates sont un progrès si l'on vise la reproduction de l'impression optique, et un obstacle si l'on vise l'éminence spirituelle de l'image. Le « progrès » d'une œuvre dépend donc de ce qu'elle prétend ; jugé selon une autre prétention, le même trait devient un défaut. Cet exemple pose une question à toute théorie du progrès scientifique : à quelle prétention rapporter la comparaison ? Elle est reprise dans le chapitre « Progrès, vérisimilitude et démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Faillibilistes et relativistes : une carte des positions",
        },
        {
          b: "cartes",
          items: [
            { titre: "Popper : faillibilisme et critique", t: "Aucune théorie n'est prouvée, toutes sont des conjectures ; mais on peut en préférer une, celle qui a résisté aux tests les plus sévères. La raison est faillible, non impuissante (voir « Réfutabilité, démarcation et critique de la falsification »)." },
            { titre: "Lakatos : programmes de recherche", t: "Contre un falsificationnisme naïf, la réfutation n'est pas instantanée : des programmes progressifs ou dégénérescents se jugent sur la durée. Le faillibilisme n'interdit pas de comparer." },
            { titre: "Watkins : la vérité possible", t: "John Watkins (*Science and Scepticism*, 1984) renonce à la justification positive, mais retient comme rationnel de préférer la théorie qui a le mieux résisté à la critique." },
            { titre: "Kuhn : une lecture relativiste est possible", t: "*La structure des révolutions scientifiques* (1962) a été lue comme faisant des paradigmes des choix de communauté sans arbitre commun ; Kuhn a longtemps protesté contre cette lecture (voir « Paradigmes, incommensurabilité et choix des théories »)." },
            { titre: "Feyerabend : relativisme", t: "Aucune raison objective ne départage ; pluralisme et tolérance en tiennent lieu. Sa thèse est discutée dans le chapitre sur l'incommensurabilité." },
          ],
        },
        {
          b: "piege",
          titre: "Trois glissements à éviter",
          t: [
            "De « la théorie de Newton a été réfutée » à « la science ne sait rien » : Newton reste valide dans son domaine.",
            "De « la relativité d'Einstein » à « tout est relatif » : la théorie repose sur des invariants.",
            "De « il n'y a pas de fondement absolu » à « il n'y a pas de raisons » : être faillible n'est pas être arbitraire.",
          ],
        },
      ],
    },
    {
      id: "observation",
      titre: "Observation, perception et théorie : pas de preuve empirique pure",
      blocs: [
        {
          b: "p",
          t: "Reste un refuge possible : si les théories sont faillibles, au moins les *faits* ne le sont pas. L'observation serait le fondement solide sur lequel on juge les théories. Cette section examine l'idée, qui est la plus répandue chez les scientifiques, et montre pourquoi elle ne résiste pas à l'analyse. Pour la théorie générale des sources du savoir, voir le chapitre « Les sources du savoir : perception, raison, a priori et innéité » du domaine « Théorie de la connaissance ».",
        },
        {
          b: "h",
          t: "Qu'appelle-t-on preuve empirique ?",
        },
        {
          b: "def",
          titre: "procédure empirique de preuve",
          t: "Prouver empiriquement une position, c'est montrer qu'elle **découle des sensations**, ou du moins qu'elle ne les contredit pas. La procédure s'appuie, selon Willard Van Orman Quine, sur des **énoncés d'observation**, ceux qui sont directement associés aux stimulations : en présence d'une stimulation déterminée, un locuteur compétent y donne, ou y refuse, son assentiment sur-le-champ (Quine, *La poursuite de la vérité*, 1990, p. 23). Les physiciens estiment ainsi que la théorie des cordes ne sera prouvée que lorsqu'on aura perçu les cordes.",
        },
        {
          b: "p",
          t: "La preuve empirique est une version de la théorie de la **vérité-correspondance** : une proposition est vraie si elle s'accorde avec les faits perçus. Elle s'accompagne volontiers d'un récit sur la science que l'on appelle, par commodité, le **mythe baconien**.",
        },
        {
          b: "def",
          titre: "mythe baconien",
          t: "Image selon laquelle les théories sont **fondées sur des observations** : la recherche débuterait par la collecte de faits établis de manière neutre, dont on tirerait les lois par induction. Elle est attribuée à Francis Bacon (*Novum organum*, 1620). Pierre Thuillier la décrit comme un modèle idéal où les faits, établis de façon neutre, occupent le premier plan. Einstein parle encore de l'expérience comme « juge suprême ».",
        },
        {
          b: "rem",
          titre: "Bacon n'est pas le baconien du mythe",
          t: "Bacon lui-même demande de purger l'esprit des « idoles » (préjugés) *et* de guider l'expérience par une méthode ; il se méfie de l'accumulation brute de faits. Le « mythe baconien » est une caricature commode, que les épistémologues contemporains lui attribuent, plutôt qu'une lecture fidèle de son œuvre. Ignatios Antoniadis note de son côté qu'une théorie élégante ne peut être tenue pour vraie sans expérience : celle-ci reste indispensable, même si elle n'est pas fondatrice.",
        },
        {
          b: "h",
          t: "Un même fait, deux théories : la chute de la pierre",
        },
        {
          b: "p",
          t: "Voici un exemple classique. Si la Terre tournait, objectent les partisans de l'immobilité, une pierre lâchée du haut d'une tour tomberait en arrière du pied de la tour, puisque celle-ci aurait bougé entre-temps. On observe qu'elle tombe à la verticale : la rotation est donc réfutée. Galilée (*Dialogue sur les deux grands systèmes du monde*, 1632) répond que la pierre, partageant le mouvement latéral de la tour et de la Terre, tombe bien à la verticale *relativement* à elles ; la chute verticale, loin de réfuter la rotation, la confirme. Un même fait a donc servi d'objection puis de confirmation selon la théorie du mouvement adoptée : **un fait observé n'est pas neutre**, il dépend de la théorie qui l'interprète.",
        },
        {
          b: "h",
          t: "Perception, instruments et réalité",
        },
        {
          b: "p",
          t: "On répond parfois : certes la perception humaine est imparfaite, mais elle est meilleure que celle des animaux, et les instruments la prolongent. On approche donc de la réalité. La réponse comporte deux volets.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Meilleur n'est pas conforme", t: "Qu'une perception soit supérieure à une autre ne prouve pas qu'elle soit conforme au réel : la supériorité comparative n'établit pas la conformité absolue." },
            { titre: "Les instruments interprètent", t: "Un télescope, un thermomètre, une chambre à bulles transforment des stimuli en signes à interpréter ; ils ne sont pas des fenêtres neutres. L'appel aux instruments déplace la question sans la résoudre." },
            { titre: "En physique quantique, mesurer détermine", t: "L'acte de mesurer intervient dans la détermination de la grandeur mesurée : l'indétermination initiale est levée par la mesure (Étienne Klein, *Petit voyage dans le monde des quanta*). L'observateur ne relève pas simplement un état préexistant." },
          ],
        },
        {
          b: "h",
          t: "Lire une observation, c'est mobiliser des théories",
        },
        {
          b: "p",
          t: "Pour passer de ce qui est perçu à ce qui est jugé, on a besoin d'au moins trois théories implicites. Elles sont rarement formulées, mais sans elles l'observation ne signifierait rien.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sur l'observateur", t: "Une psychophysiologie de l'observation : qu'est-ce qu'un état « normal » des organes des sens ? Imre Lakatos remarque que toute théorie justificationniste qui fait des sens une source de connaissance contient une psychologie de l'observation." },
            { titre: "Sur le milieu", t: "Une théorie physique des conditions extérieures normales d'observation : l'air, la lumière, la distance. Ce qu'on voit dépend de ce qu'on suppose du milieu traversé." },
            { titre: "Sur l'instrument", t: "Des théories physiques de l'instrument (télescope, microscope, thermomètre) qui indiquent quand il fonctionne bien et quelles déformations corriger." },
          ],
        },
        {
          b: "ex",
          titre: "Les plaques d'éclipse de 1919",
          t: "Pour tester la relativité générale, on a mesuré la déviation de la lumière des étoiles par le Soleil lors de l'éclipse totale du 29 mai 1919 (expéditions de Sobral, au Brésil, et de l'île de Principe, dirigées par Arthur Eddington et Frank Dyson). Les mesures sur plaques photographiques exigent de corriger des déplacements de plaques, des effets d'aberration et de réfraction, des erreurs systématiques : l'observation est inséparable de théories de l'instrument et du milieu (Eisenstaedt, *Einstein et la relativité générale*).",
        },
        {
          b: "h",
          t: "La raison corrige les sens",
        },
        {
          b: "p",
          t: "L'histoire de la physique montre aussi que les théories ont corrigé des jugements perceptifs ordinaires. Galilée admire ceux qui, adoptant le système de Copernic, ont fait violence à leurs sens au profit de la raison (*Dialogue*, cité par Feyerabend). La trace d'une particule dans une chambre à bulles ressemble à une trajectoire d'objet classique, alors que la physique quantique y lit une trace liée à une onde. Einstein s'est révolté contre l'asymétrie, dans l'explication de l'induction, entre l'aimant en mouvement et le conducteur au repos, et ses collègues ont écarté les mesures d'un « vent d'éther » de Dayton Miller (années 1920), qui paraissaient pourtant établir sa réalité ; on les explique aujourd'hui par des effets de température et d'instrument, mais l'épisode montre que l'on peut rejeter une mesure au nom de la théorie.",
        },
        {
          b: "def",
          titre: "hypothèse contre-inductive",
          t: "Une **hypothèse contre-inductive** (Feyerabend) contredit la perception immédiate, comme celle qui fait tourner la Terre alors que tout paraît immobile. De telles corrections ne vont pas de soi : elles reposent sur des hypothèses auxiliaires nouvelles (sur le mouvement, la perception) qu'il faut elles-mêmes justifier.",
        },
        {
          b: "h",
          t: "La charge théorique de l'observation",
        },
        {
          b: "def",
          titre: "charge théorique de l'observation",
          t: [
            "La **charge théorique de l'observation** (ou imprégnation théorique) est la thèse selon laquelle tout énoncé d'observation contient des hypothèses sur le monde, sur les sens et sur les instruments : un jugement perceptif est un **mélange de théorie et de sensations**, non un reflet.",
            "Elle est défendue, sous des formes variées, par Peirce, Quine, Popper, Kuhn et Feyerabend. Il n'y a donc pas de frontière naturelle entre énoncés d'observation et propositions théoriques (Lakatos).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Peirce : le poêle noir", t: "Voir un poêle et le juger noir, c'est comparer la sensation à une idée familière tirée d'objets noirs : c'est, dit Peirce (fragment 403), fabriquer une petite théorie pour expliquer ce qu'on voit." },
            { titre: "Popper : des données interprétées", t: "Les « données » de l'expérience sont toujours des interprétations à la lumière de théories : elles sont conjecturales, comme les théories elles-mêmes." },
            { titre: "Kuhn : voir, c'est avoir appris", t: "Ce que voit un sujet dépend de ce qu'il regarde *et* de son expérience antérieure ; sans apprentissage, c'est, selon la formule de William James, « une confusion bourdonnante et foisonnante »." },
            { titre: "Lakatos : théorie contre théorie", t: "Le conflit ne se joue pas entre une théorie et des faits mais entre une théorie explicative et une théorie interprétative qui fournit les faits ; elles peuvent être du même niveau (*Histoire et méthodologie des sciences*)." },
          ],
        },
        {
          b: "p",
          t: "Conséquence immédiate : **opposer un énoncé d'observation à une théorie, c'est opposer au moins deux théories**. Panis ne tire pas ici les conséquences d'incommensurabilité de Kuhn et de Feyerabend : elles sont discutées dans le chapitre « Paradigmes, incommensurabilité et choix des théories ».",
        },
        {
          b: "ex",
          titre: "On n'observe que ce qui est pertinent pour son problème",
          t: "Pour prédire la marée, on observe la Lune, pas la couleur des nuages. Pour expliquer le climat de la Bretagne, selon le problème posé on retiendra la dérive nord-atlantique, le phénomène El Niño-Oscillation australe (ENSO) ou le thermomètre du jardin. Aucun fait n'est « brut » : le choix de ce qui compte comme donnée dépend d'un ensemble de croyances (c'est la deuxième thèse de Kuhn, qu'on trouve aussi chez Popper ; d'après le cours d'épistémologie de la géographie de H. Regnauld).",
        },
        {
          b: "h",
          t: "Observer sans préjugé : un projet qui s'effondre",
        },
        {
          b: "p",
          t: "Le projet de Bacon d'observer en se purgeant de tout préjugé échoue. Si l'on se défaisait de toute théorie implicite, on ne pourrait plus énoncer aucune proposition sur le monde empirique : sans cadre conceptuel, on ne formule rien. Darwin, selon Thuillier, le dit à propos du critère de preuve de William Hopkins : avec ce critère, les sciences naturelles ne feraient aucun progrès, car sans théorie il n'y aurait pas d'observation. Hilary Putnam ajoute que le langage et l'esprit pénètrent la réalité : cartographier un « monde indépendant du langage » est compromis d'avance.",
        },
        {
          b: "h",
          t: "Des jugements révisables, des sensations contingentes",
        },
        {
          b: "p",
          t: "Les sensations sont subies, contingentes ; les **jugements perceptifs** qui les interprètent résultent d'inférences non nécessaires, donc *révisables*. Toute perception contient un moment abstractif, donc une interprétation, d'où une « critique possible » (Umberto Eco). Feyerabend (*Contre la méthode*, 1975) en tire une conséquence pour le falsificationnisme : une théorie peut être incompatible avec les faits non parce qu'elle est fausse, mais parce que *l'évidence elle-même est viciée* (termes d'observation, sciences auxiliaires, spéculations d'arrière-plan). Le conflit entre une théorie et un fait ne dit pas qui a tort.",
        },
        {
          b: "h",
          t: "Les sensations peuvent-elles au moins réfuter ?",
        },
        {
          b: "p",
          t: "Voici la position du falsificationnisme naïf : si les sensations ne peuvent établir une théorie, elles peuvent au moins la réfuter, de façon absolument fondée et universellement acceptable (la sensation d'immobilité de la Terre, par exemple, reste incontestable, donc toute théorie qui n'en rend pas compte est fausse ou incomplète). On aurait ainsi un **fondement absolu négatif**. Panis y répond de deux façons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réfutation 1 : le non-falsifié n'est pas le vrai", t: "Une position non falsifiée n'est pas absolument vraie, car rien n'exclut qu'on la réfute demain. Plusieurs positions peuvent de plus être non falsifiées et incompatibles : la relativité générale et la physique quantique en sont l'exemple. Le critère de falsification seul conduirait donc à accepter des positions incompatibles, au mépris de la non-contradiction." },
            { titre: "Réfutation 2 : une sensation n'est ni vraie ni fausse", t: "Une sensation n'a pas de valeur de vérité : pour la confronter *logiquement* à une théorie, il faut l'énoncer, donc passer par un énoncé d'observation, lui-même faillible et chargé d'inférences. La vérité-correspondance et la falsification ne peuvent exposer leurs principes sans énoncés." },
          ],
        },
        {
          b: "p",
          t: "Jakob Friedrich Fries (première moitié du XIXe siècle) soutenait déjà qu'une proposition ne se justifie que par une autre proposition : c'est le **trilemme de Fries** (dogmatisme, régression à l'infini, psychologisme), que Popper a repris et dont le trilemme de Münchhausen d'Albert est une version : voir le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » pour le trilemme lui-même.",
        },
        {
          b: "h",
          t: "Une physique de plus en plus loin des sens",
        },
        {
          b: "p",
          t: "Les sensations jouent un rôle limité dans la connaissance. La physique contemporaine travaille par abstractions éloignées de l'expérience sensible : en mécanique quantique, le formalisme opère dans des **espaces de Hilbert** abstraits, à nombre infini de dimensions, et son interprétation physique reste nécessaire (Klein) ; les trous noirs, qui absorbent la lumière, sont inobservables directement. Marc Lachièze-Rey invite à dépasser les intuitions, et la difficulté *conceptuelle*, non l'observation, a guidé Einstein. On est loin de l'empirisme d'Ernst Mach et du Cercle de Vienne (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »).",
        },
        {
          b: "retenir",
          t: [
            "Prouver empiriquement, c'est dériver des sensations ou ne pas les contredire : c'est la vérité-correspondance, et son mythe baconien.",
            "Un fait n'est pas neutre : la chute de la pierre sert tour à tour d'objection et de confirmation.",
            "Toute observation mobilise des théories (sur l'observateur, le milieu, l'instrument) ; opposer observation et théorie, c'est opposer des théories.",
            "Les sensations ne fondent pas, ne falsifient pas absolument : il y faut des énoncés, faillibles.",
            "La physique contemporaine s'éloigne des sens : le raisonnement et l'interprétation comptent.",
          ],
        },
      ],
    },
    {
      id: "communaute",
      titre: "La procédure de justification et la communauté scientifique",
      blocs: [
        {
          b: "def",
          titre: "procédure de justification",
          t: "Une **procédure de justification** est la pluralité des opérations nécessaires pour justifier une proposition qui fait **plusieurs prétentions** à la validité. Le type de justification exigé définit en retour la prétention : par exemple, la vérité empirique comprend, entre autres, des confirmations et la résistance aux tentatives de falsification.",
        },
        {
          b: "p",
          t: "Les prétentions à la validité sont étudiées dans le chapitre « La prétention à la validité et à l'universalité » du domaine « Théorie de la connaissance ». Panis laisse de côté la simplicité et la précision, qu'il ne traite pas ici ; la section « Vraisemblance et corroboration » y revient pour la précision.",
        },
        {
          b: "h",
          t: "La communauté scientifique comme test de discussion rationnelle",
        },
        {
          b: "p",
          t: "Thuillier (*D'Archimède à Einstein*, 1988, p. 407), reprenant John Ziman, écrit qu'un énoncé scientifique valide est un énoncé que la collectivité reconnaît : la validité a une dimension **sociale**. Panis précise le sens du mot « collectivité ». Il ne s'agit pas de l'assemblée de nos « pairs culturels » (Hilary Putnam, *Le réalisme à visage humain*) mais de **tous les êtres rationnels**, quels qu'ils soient. Le test est celui d'une discussion rationnelle sans limite d'auditoire, non d'un consensus d'un milieu (voir le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » pour la sociologie de la science).",
        },
        {
          b: "h",
          t: "L'exemple de l'ornithorynque",
        },
        {
          b: "p",
          t: "Panis illustre l'écart entre « accepté de tous » et « valide » par la proposition « tous les mammifères sont vivipares » (ils ne pondent pas d'œufs). Elle a été admise rationnellement par tous les zoologistes, jusqu'à la découverte, en Australie, de l'ornithorynque. Avant cette découverte, elle satisfaisait l'accord rationnel universel de l'époque, et pourtant elle n'était pas valide. Si, en revanche, on définit la validité comme **simple absence actuelle d'objection**, alors elle coïncide avec l'accord rationnel du moment.",
        },
        {
          b: "rem",
          titre: "Correction des faits",
          t: "Panis date mal l'épisode. L'ornithorynque est connu des Européens à la fin du XVIIIe siècle (il est décrit par George Shaw en 1799), mais **le fait qu'il pond des œufs n'est établi qu'en 1884** (William Caldwell). La découverte de l'animal a donc *posé* la question que la découverte de la ponte a *tranchée*. L'exemple garde sa valeur : pendant des décennies, une proposition tenue pour admise a été mise en cause par un cas imprévu.",
        },
        {
          b: "h",
          t: "L'asymétrie de l'accord et du refus",
        },
        {
          b: "p",
          t: "Conséquence de méthode : **l'adhésion de la communauté scientifique ne garantit pas la validité** (l'ornithorynque est passé par là), mais son **refus**, lorsqu'il suit les règles de l'entente rationnelle, signale une insuffisance de justification. C'est un test d'*insuffisance*, non de validité ni de fausseté : l'accord ne prouve pas, le refus rationnel avertit.",
        },
        {
          b: "h",
          t: "Compatibilité n'est pas unification",
        },
        {
          b: "p",
          t: "La cohérence externe (la compatibilité d'une théorie avec les autres propositions admises) ne demande pas que toutes les sciences s'unifient. Des théories d'axiomes irréductibles peuvent coexister sans se contredire : la physique quantique et la théorie de la dérive des continents, par exemple. L'**unification** (rassembler la mécanique quantique et la relativité générale) serait une prétention légitime à part, qui postule un monde homogène. Le principe de non-contradiction n'exige qu'une **compatibilité**, non une unification. (Pour la réponse de Panis à Duhem sur ce point, voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».)",
        },
        {
          b: "cartes",
          items: [
            { titre: "Totalité intensive", t: "Systématisation rationnelle : on organise ce qu'on sait en un système où chaque élément tient à d'autres." },
            { titre: "Totalité extensive", t: "Exhaustivité encyclopédique : on veut tout couvrir (distinction qu'étudie Godin dans *La totalité*)." },
            { titre: "Unification des théories ou des sciences", t: "Deux projets distincts : unifier des théories (relativité et quanta) ou unifier des disciplines (Ruytinx). Ni l'un ni l'autre n'est impliqué par la compatibilité." },
          ],
        },
        {
          b: "p",
          t: "La cohérence externe a une autre conséquence : puisqu'une proposition doit être compatible avec ce qu'on admet dans **tous** les discours, le concept de validité exige une **coopération entre disciplines**. Un physicien qui avance une théorie de la matière doit tenir compte de la chimie ; un historien qui date un événement, de la physique des datations. Cette exigence d'interdisciplinarité est reprise dans le chapitre « Épistémologie du droit et interdisciplinarité ».",
        },
        {
          b: "retenir",
          t: [
            "Justifier une proposition à plusieurs prétentions demande plusieurs opérations : c'est la procédure de justification.",
            "La communauté qui compte est celle de tous les êtres rationnels, non celle d'un milieu.",
            "L'accord de la communauté ne garantit pas la validité ; son refus rationnel signale une insuffisance.",
            "La compatibilité des théories est exigée, leur unification non ; la cohérence externe appelle l'interdisciplinarité.",
          ],
        },
      ],
    },
    {
      id: "pessimiste",
      titre: "L'induction pessimiste et la finitude de la connaissance",
      blocs: [
        {
          b: "p",
          t: "Des cas particuliers (Aristote, Newton, Euclide) à la thèse générale « toute théorie est faillible », il y a un pas. Il se fait par une induction. Comme toute induction, elle a ses forces, ses objections et ses limites.",
        },
        {
          b: "def",
          titre: "induction pessimiste",
          t: "L'**induction pessimiste** (ou méta-induction pessimiste) conclut de la réfutation de toutes les théories passées à celle, probable, des théories présentes. Cheryl Misak (*Truth and the End of Inquiry*, 1991) la rattache à Peirce, et Larry Laudan (« A Confutation of Convergent Realism », 1981) en a fait un argument central contre le réalisme scientifique. Pierre Duhem (*La théorie physique*, 1906) l'avait pressentie : les conventions devenues universelles ne sont pas assurées à jamais. Popper (*La quête inachevée*) rattache le même sentiment à la révolution d'Einstein.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute théorie du passé, y compris les mieux éprouvées, a fini par être réfutée ou dépassée.",
            "Nos théories actuelles ne sont pas, à cet égard, d'une autre sorte.",
            "Donc nos théories actuelles seront probablement réfutées à leur tour.",
          ],
        },
        {
          b: "p",
          t: "Cette conclusion est probable, non démontrée : c'est une induction (sur la force des inductions, voir le chapitre « Évaluer un argument » de la logique « Argumentation formelle » et le chapitre « Induction, abduction, confirmation et probabilité »). Misak souligne une autre difficulté : pour parler de « rapprochement » de la vérité, il faut préciser ce qui rend une théorie fausse plus proche du vrai qu'une autre. C'est la notion de **vérisimilitude**, qu'examine le chapitre « Progrès, vérisimilitude et démonstration dialectique ».",
        },
        {
          b: "h",
          t: "L'argument historique et sa limite : la généralisation abusive",
        },
        {
          b: "p",
          t: "Aucune théorie élaborée n'est sans objection : la théorie actuelle de la matière est jugée insuffisante (Lachièze-Rey). L'objection vient aussitôt : c'est généraliser abusivement, puisque *certaines propositions isolées* n'ont, elles, aucune objection (« dans la géométrie euclidienne, la somme des angles d'un triangle vaut 180° »). La réponse de Panis : l'histoire montre justement des évidences devenues fausses ou insuffisantes : cette proposition elle-même a dû recevoir la précision « dans la géométrie euclidienne », et rien ne garantit qu'il ne faudra pas en ajouter d'autres.",
        },
        {
          b: "h",
          t: "Les objections au raisonnement pessimiste",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'échantillon", t: "Les théories passées sont-elles représentatives des nôtres ? Rien ne garantit que les conditions de justification n'aient pas changé depuis (c'est l'objection examinée dans le chapitre « Finitude cognitive et faillibilisme »). Panis l'accepte comme limite du raisonnement historique, non comme dissolution du faillibilisme." },
            { titre: "La continuité", t: "Les théories remplacées ne sont pas abandonnées en bloc : leurs équations restent valides comme cas limites (Newton, pour les faibles vitesses et les faibles gravitations). C'est le **principe de correspondance** (voir « Progrès, vérisimilitude et démonstration dialectique »). John Worrall (1989) en tire un « réalisme structural » : ce qui survit aux révolutions, c'est la structure mathématique." },
            { titre: "Le domaine", t: "Une théorie réfutée hors de son champ reste valide dans celui-ci (voir plus haut : la fusée et Newton). Le pessimisme porte sur la prétention à l'universalité, non sur toute fiabilité." },
          ],
        },
        {
          b: "h",
          t: "Pourquoi les scientifiques ont reconnu la faillibilité",
        },
        {
          b: "p",
          t: "Panis insiste : les scientifiques ne sont pas devenus faillibilistes par simple induction sur l'histoire. Les événements historiques ont **révélé des insuffisances de leurs procédures de preuve**. D'où le déplacement méthodologique : on juge les moyens de justification d'aujourd'hui, non les événements passés. L'examen se limite aux procédures connues, susceptibles de satisfaire l'universalité. C'est le projet développé en logique (preuve empirique, déduction, preuve réflexive) dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Une loi provisoire, mais pas parce qu'elle devient fausse",
        },
        {
          b: "p",
          t: "Chez Duhem (*La théorie physique*, 1906, p. 260), une loi de physique n'est « à aucun moment ni vraie ni fausse » : elle est une **représentation approchée des faits**, que les physiciens jugent suffisante aujourd'hui. Elle est provisoire non parce qu'elle est vraie un temps puis fausse, mais parce que l'approximation jugée suffisante finira par ne plus l'être, quand les mesures deviendront plus fines. C'est une illustration de la **prétention limitée à la validité** émise par les scientifiques eux-mêmes (voir la dernière section).",
        },
        {
          b: "h",
          t: "Fausse, incomplète, insuffisante",
        },
        {
          b: "p",
          t: "Les mots « fini » et « faillible » (vocabulaire du chapitre « Finitude cognitive et faillibilisme ») recouvrent des défauts différents, qu'il faut distinguer pour une théorie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fausse (réfutée)", t: "Elle contredit des faits ou d'autres théories bien établies : le phlogistique." },
            { titre: "Incomplète", t: "Elle n'a pas exploité toutes les possibilités de ses prémisses : toutes les implications de la relativité générale ne sont pas établies. Elle est **perfectible**, non réfutée." },
            { titre: "Insuffisante", t: "Elle est juste, voire complète dans son ordre, mais ne rend pas compte de tout son objet : la chimie rend compte de la transmission d'informations entre cellules, non de leur spécialisation au cours de l'évolution. Elle est **perfectible** aussi." },
          ],
        },
        {
          b: "p",
          t: "Les deux derniers défauts ne sont pas des réfutations. Une théorie est « finie » (au sens de Panis) dans les trois cas : réfutable ou perfectible.",
        },
        {
          b: "h",
          t: "Reconnaître la finitude, condition du progrès",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le progrès suppose la critique et la formulation de théories nouvelles.",
            "Cela suppose que les positions existantes soient révisables.",
            "Donc nier la finitude, c'est nier que les positions puissent être insuffisantes, erronées, périmées ou perfectibles : c'est rejeter a priori toute critique et entraver le progrès.",
            "Donc reconnaître la finitude est une condition nécessaire du progrès.",
          ],
        },
        {
          b: "h",
          t: "Le faillibilisme dans la pratique",
        },
        {
          b: "p",
          t: "Marc Lachièze-Rey (*Au-delà de l'espace et du temps*, 2003, p. 349) écrit que tout ce que l'on croit de la composition du monde (le vide et les atomes, les quatre éléments, les particules, les champs quantiques) « est destiné à être bouleversé ». Einstein voit dans la relativité une approximation d'une théorie meilleure ; dans un article du *Berliner Tageblatt* (25 décembre 1919), il écrit que la vérité d'une théorie ne pourra jamais être prouvée. Le faillibilisme se retrouve hors de la physique :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Économie", t: "Une corrélation observée entre masse monétaire et prix est susceptible d'être corrigée." },
            { titre: "Droit constitutionnel", t: "Les droits fondamentaux sont révisables, mais par des procédures plus exigeantes que la loi ordinaire (Jürgen Habermas, *Droit et démocratie*, 1992)." },
            { titre: "Politique", t: "Le principe de précaution institue l'incertitude au niveau de l'exécutif : on agit en présence d'un risque que la science ne peut pas encore établir." },
          ],
        },
        {
          b: "retenir",
          t: [
            "L'induction pessimiste conclut des théories passées aux présentes ; elle est probable, non démontrée, et appelle la notion de vérisimilitude.",
            "Les scientifiques sont devenus faillibilistes en constatant des insuffisances de leurs procédures de preuve, non par simple induction.",
            "Une théorie peut être fausse, incomplète ou insuffisante : trois défauts à ne pas confondre.",
            "Reconnaître la faillibilité est une condition du progrès, et se rencontre dans d'autres champs que la physique.",
          ],
        },
      ],
    },
    {
      id: "sceptique",
      titre: "Scepticisme, contextualisme et preuve réflexive",
      blocs: [
        {
          b: "p",
          t: "Le faillibilisme n'est pas le scepticisme, et il n'est pas le contextualisme. Cette section place le faillibilisme parmi ses voisins, à partir des cas que fournit l'histoire des sciences. La théorie générale (pyrrhonisme, modes d'Agrippa, argument de l'autoréfutation) se trouve dans les chapitres « Scepticisme, doute et relativisme » et « Finitude cognitive et faillibilisme » du domaine « Théorie de la connaissance ».",
        },
        {
          b: "h",
          t: "Le justificationnisme et le piège du sceptique",
        },
        {
          b: "def",
          titre: "justificationnisme",
          t: "Le **justificationnisme** (terme de Lakatos) est la conception selon laquelle une connaissance n'est telle que si elle est prouvée ou justifiée de façon **absolue**. Le sceptique, qui affirme l'impossibilité d'une telle preuve, partage ce cadre sans le critiquer : de l'échec de la justification absolue, il conclut à l'absence de toute connaissance. C'est son piège.",
        },
        {
          b: "p",
          t: "Le faillibiliste refuse l'ensemble : il accepte le constat (aucune preuve absolue) et rejette la conclusion (donc rien n'est connu). Il propose de remplacer la question « cette thèse est-elle absolument prouvée ? » par « cette thèse résiste-t-elle mieux que ses rivales à toutes les critiques connues ? ». Cette substitution fait la matière des chapitres « Progrès, vérisimilitude et démonstration dialectique » et « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Une épistémologie qui a perdu ses fondements : Quine",
        },
        {
          b: "p",
          t: "Dans « L'épistémologie devenue naturelle » (*La relativité de l'ontologie et autres essais*, 1969, chap. 3), Quine dresse un constat que l'on peut lire comme celui d'un échec des programmes de fondation : les mathématiques, réduites à la logique et à la théorie des ensembles, ont révélé des antinomies ; les sciences empiriques n'ont pu être réduites aux sensations ni aux énoncés d'observation (échec de Carnap, *La construction logique du monde*, 1928, que Duhem avait en un sens annoncé). L'édifice scientifique ne repose pas sur un roc : Popper (*La logique de la découverte scientifique*) le compare à une construction sur pilotis plantés dans un marais, enfoncés jusqu'à ce qu'ils paraissent assez solides.",
        },
        {
          b: "p",
          t: "Et pourtant les sciences empiriques prospèrent : elles prédisent avec exactitude et ont des applications techniques, en assumant la faillibilité de leurs inductions et de leurs hypothèses. C'est un argument pratique pour le faillibilisme : on peut réussir sans fondement absolu. Pour la naturalisation de l'épistémologie elle-même, voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
        },
        {
          b: "rem",
          titre: "Une épistémologie « normative » chez Quine ?",
          t: "Quine admet une épistémologie normative réduite : une **heuristique**, une stratégie de conjecture rationnelle pour élaborer des hypothèses, que la science n'explicite pas (*La poursuite de la vérité*, 1990, p. 44). Panis y voit un aspect de l'épistémologie naturalisée, car elle repose sur des faits historiques : les « vertus » des hypothèses (conservatisme, généralité, simplicité, réfutabilité, modestie) sont tirées du succès de théories connues.",
        },
        {
          b: "p",
          t: "Reste une objection à l'idée de se contenter de décrire la science : les sciences empiriques elles-mêmes ne se contentent pas d'observation. Elles usent de conventions, d'hypothèses irréductibles à l'expérience (la réduction de la physique à des énoncés d'observation a échoué) et de preuves non empiriques, comme la preuve réflexive. Même en s'inspirant d'elles, l'épistémologie ne peut donc être purement descriptive ou « naturalisée ».",
        },
        {
          b: "h",
          t: "Le contextualisme épistémologique",
        },
        {
          b: "def",
          titre: "contextualisme (des critères de validité)",
          t: "Le **contextualisme** étudié ici est la thèse selon laquelle chaque domaine, chaque milieu, chaque intérêt a ses propres prétentions à la validité, irréductibles entre elles : la physique vise des prédictions, l'historiographie des reconstructions ; les méthodes et les preuves varient ; ce qui est vrai ou utile dans un contexte ne l'est pas dans un autre.",
        },
        {
          b: "p",
          t: "Feyerabend (*Contre la méthode*, *Adieu la raison*) l'illustre : coutumes, croyances et cosmologies seraient « vraies pour certaines sociétés, fausses pour d'autres » ; la « révolution verte » a été une réussite pour le marché occidental et un échec pour les cultures d'autosuffisance. Ce qui est contextuel ici, c'est la valeur des résultats ; il n'y a pas, dit-il, une méthode scientifique unique. (La remarque sur l'opportunisme de Feyerabend et d'Einstein est faite dans la section sur le relativisme.)",
        },
        {
          b: "rem",
          titre: "Ne pas confondre deux contextualismes",
          t: "En théorie de la connaissance, le contextualisme (Keith DeRose, David Lewis) est une thèse *sémantique* sur le verbe « savoir » : les conditions pour dire « je sais » varient avec le contexte de conversation. La thèse examinée ici porte sur les **critères de validité des disciplines**. Les deux se rencontrent sans se confondre.",
        },
        {
          b: "p",
          t: "Face à cette thèse, le faillibiliste observe que les contextes ne sont pas étanches : une proposition doit être compatible avec ce qu'on admet dans les autres disciplines (la cohérence externe, vue plus haut), et les critères mêmes de chaque contexte se critiquent. Le contextualisme, pris au sérieux, se heurte au fait que les domaines se parlent, s'empruntent des résultats et se corrigent.",
        },
        {
          b: "h",
          t: "Les limites logiques de l'expérience cruciale",
        },
        {
          b: "p",
          t: "Pierre Duhem (*La théorie physique*, 1906) fournit deux observations décisives. La première porte sur la **portée d'une réfutation**. Une théorie $p$ ne prédit rien seule : elle le fait avec des hypothèses auxiliaires $q$ (sur l'instrument, le milieu, les conditions initiales). Si la prédiction $r$ est fausse, ce n'est donc pas $p$ qui est réfutée, mais le système.",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "¬r"],
          conclusion: "¬p ∨ ¬q",
          legende: "Ce que la prédiction manquée établit : *au moins une* des deux hypothèses est fausse. La conclusion « ¬p » seule n'en découle pas (essaie-la dans l'exercice). Voir le chapitre « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "p",
          t: "La seconde porte sur la **preuve par élimination**. En géométrie, de deux théorèmes contradictoires, il n'y a pas de troisième : réfuter l'un prouve l'autre. En physique, deux hypothèses ne forment jamais un dilemme aussi rigoureux, parce qu'on ne peut dresser la liste complète des hypothèses possibles. Exemple : la lumière est-elle faite de corpuscules ou d'ondes ? Léon Foucault (1850) mesure que la lumière va plus vite dans l'air que dans l'eau, ce qu'on tient alors pour la réfutation des corpuscules de Newton ; mais la physique quantique a montré une troisième possibilité, un comportement qui n'est ni purement corpusculaire ni purement ondulatoire.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "¬p"],
          conclusion: "q",
          legende: "La déduction est valide : le défaut est dans la première prémisse, qui doit énumérer *toutes* les possibilités. En physique, cette exhaustivité n'est jamais garantie.",
        },
        {
          b: "p",
          t: "Cette faiblesse touche aussi la **preuve apagogique** (par l'absurde) : la conclusion « ou bien P ou bien non-P » est une alternative contradictoire, mais « non-P » reste négative et laisse place à une multitude de possibilités parfois incompatibles. Une alternative de deux positions *positives* (P1 ou P2) existe rarement, car la réfutation d'une position laisse en général plusieurs solutions. Voir les chapitres « Justifier une thèse » (preuve indirecte, contradictoires et contraires) et « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "h",
          t: "La preuve réflexive et le principe anthropique faible",
        },
        {
          b: "p",
          t: "La **preuve réflexive** (voir « Justifier une thèse ») échappe au trilemme et constitue une vraie procédure de preuve ; elle s'emploie dans plusieurs disciplines. Un exemple se trouve en physique, avec l'autocontradiction pragmatique : c'est le **principe anthropique faible**.",
        },
        {
          b: "def",
          titre: "principe anthropique faible",
          t: "Énoncé par Brandon Carter (1974), le **principe anthropique faible** dit que ce que nous observons de l'univers est restreint par la condition que des observateurs puissent exister : toute théorie doit être compatible avec la présence d'observateurs. Un modèle d'univers qui rendrait notre existence impossible (un univers vide de matière, par exemple) est réfuté par le simple fait que nous l'énonçons : c'est une autocontradiction pragmatique (Lachièze-Rey). Wandschneider a tenté de fonder ainsi des principes de la relativité générale.",
        },
        {
          b: "p",
          t: "Le principe sert à contraindre les valeurs de paramètres cosmologiques. Il est très souvent invoqué dans l'**argument du réglage fin** : de faibles variations de certaines constantes rendraient la vie impossible. Mais la forme *faible* ne dit que ceci : nous observons un univers compatible avec notre existence. Elle n'explique pas *pourquoi* les constantes ont ces valeurs, et ne tranche pas entre les explications qu'on lui oppose ou lui ajoute (hasard parmi de multiples univers, nécessité physique encore ignorée, dessein).",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "Dans la tradition musulmane, le **dalīl al-ʿināya** (argument de la providence) et le **dalīl al-ikhtirāʿ** (argument de l'invention), que reprend Ibn Rushd (Averroès) dans son *Manāhij al-adilla*, partent de la convenance du monde à l'existence de l'homme et du vivant. Le débat sur le principe anthropique oblige l'apologète à une rigueur : distinguer la **contrainte d'observation** (nous ne pouvons observer qu'un univers où nous existons), qui est un résultat de logique, de l'**explication** de cette convenance, qui est l'enjeu proprement métaphysique. L'argument de réglage fin demande donc, pour être solide, de répondre aux objections sérieuses (multivers, effets de sélection) sans les caricaturer, et de ne pas faire reposer toute sa force sur l'état actuel d'une théorie physique, faillible par principe.",
        },
        {
          b: "retenir",
          t: [
            "Le sceptique partage avec l'absolutiste le cadre justificationniste ; le faillibiliste le quitte.",
            "Les programmes de fondation (logicisme, réduction aux sensations) ont échoué, et pourtant les sciences réussissent.",
            "Le contextualisme des critères de validité est distinct du contextualisme sémantique ; il se heurte à l'interaction des disciplines.",
            "Une expérience manquée réfute au moins une hypothèse du système, pas une hypothèse particulière ; la réfutation d'une hypothèse ne prouve pas l'autre, faute d'une liste complète.",
            "Le principe anthropique faible est une preuve réflexive ; il contraint les théories sans expliquer la valeur des constantes.",
          ],
        },
      ],
    },
    {
      id: "vraisemblance",
      titre: "Vraisemblance et corroboration : ce que prétendent encore les chercheurs",
      blocs: [
        {
          b: "p",
          t: "Si la preuve absolue est hors de portée, que peuvent revendiquer les chercheurs ? Panis rassemble trois prétentions modestes, qui sont autant de candidates à remplacer la certitude, et qu'il évalue dans la suite de sa thèse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) L'absence actuelle d'objection", t: "On n'a pas, pour l'instant, d'objection pertinente. C'est le critère de Panis, discuté dans « Réfutabilité, démarcation et critique de la falsification » et « Progrès, vérisimilitude et démonstration dialectique »." },
            { titre: "(b) Une plus grande probabilité", t: "James Jeans (*The New Background of Science*, 1933) écrit qu'on ne peut que traiter de probabilités. Voir « Induction, abduction, confirmation et probabilité »." },
            { titre: "(c) La résolution de plus de problèmes", t: "Pour Kuhn (*La structure des révolutions scientifiques*, 1962), un paradigme l'emporte en réussissant mieux que ses concurrents à résoudre quelques problèmes jugés aigus, non en réussissant totalement. Voir « Paradigmes, incommensurabilité et choix des théories »." },
          ],
        },
        {
          b: "h",
          t: "Une science modeste",
        },
        {
          b: "p",
          t: "L'image d'une science qui prétendrait à une fondation absolue est démentie par les chercheurs eux-mêmes : Einstein tient la relativité générale pour l'approximation d'une théorie meilleure à venir ; Lachièze-Rey écrit que la physique actuelle est « destinée à être bouleversée » ; et Duhem voyait déjà les lois comme des représentations approchées. Panis en tire que les scientifiques **absolutistes** (ceux qui affirment une vérité définitive) sont des exceptions.",
        },
        {
          b: "ex",
          titre: "La théorie des cordes : défendue sans test empirique",
          t: "La théorie des cordes veut unifier l'infiniment petit et l'infiniment grand, et les quatre interactions fondamentales. Faute de preuve empirique, ses partisans la défendent pour son élégance et sa puissance unificatrice. Des critiques (Lee Smolin, *Rien ne va plus en physique*, 2006 ; Peter Woit, *Not Even Wrong*, 2006) estiment qu'elle ne relève pas, ou plus, de la science testable. Ses défenseurs répondent à ces objections : preuve qu'on **prétend à la validité** sans fondement absolu. Le cas pose la question de la démarcation (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        {
          b: "h",
          t: "Les degrés de vraisemblance",
        },
        {
          b: "p",
          t: "Le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » définit la position **vraisemblable** (sans problème pour l'instant) et en distingue deux espèces, dont l'exemple d'un univers qui aurait un commencement, avec les cosmologies d'univers infini pour contrepartie ; on n'y revient pas. Ce qui s'y ajoute ici, c'est la notion de **degrés** dans la vraisemblance, empruntée à Popper.",
        },
        {
          b: "def",
          titre: "précision et corroboration",
          t: [
            "Une position est d'autant plus vraisemblable qu'elle est **précise** (elle énonce beaucoup de propositions et, de ce fait, en *interdit* beaucoup) et qu'elle **résiste à des mises à l'épreuve diverses et répétées**.",
            "La **corroboration** (Popper, *La logique de la découverte scientifique*, chap. X) est le compte rendu de cette résistance : la théorie a été testée sévèrement et n'a pas été réfutée. Ce n'est ni une probabilité ni une preuve : un bilan du passé, qui ne garantit rien pour l'avenir.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "L'affirmation du conséquent est **invalide** : la réussite d'une prédiction $q$ ne prouve pas la théorie $p$. Elle la corrobore sans la démontrer, d'où l'idée de degrés. Voir le chapitre « Arguments valides et sophismes formels » de la logique « Logique propositionnelle ».",
        },
        {
          b: "ex",
          titre: "La relativité générale, plus vraisemblable qu'à ses débuts",
          t: "Les prédictions de la relativité générale ont été corroborées par des tests multiples : l'avance du périhélie de Mercure (1915), la déviation de la lumière par le Soleil (1919), le décalage vers le rouge de la lumière dans un champ de gravitation (expérience de Pound et Rebka, 1959), le ralentissement des horloges embarquées en avion (Hafele et Keating, 1971), les ondes gravitationnelles (détectées en 2015). Chaque test est un risque pris : elle aurait pu échouer. Elle est devenue ainsi plus vraisemblable qu'à l'origine, et plus que la physique de Newton ou la relativité restreinte. Popper (*Conjectures et réfutations*, p. 93) dit que nos préférences vont à la théorie qui résout nos problèmes, a été bien testée, et dont on espère qu'elle résistera à de nouveaux tests.",
        },
        {
          b: "h",
          t: "Deux conséquences de méthode",
        },
        {
          b: "p",
          t: "**1. L'absence actuelle d'objection n'est pas l'éviction des critiques**, c'est l'exposition au plus grand nombre de critiques possible. Panis en tire que la **déduction** (l'exposé en prémisses, règles et conclusion) est la forme la plus adéquate pour faciliter la critique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une position valide sous finitude est une position qui résiste à des mises à l'épreuve successives.",
            "L'exposé déductif est le moyen le plus adéquat de la soumettre à des mises à l'épreuve (il explicite les présupposés et rend chaque étape traçable).",
            "Donc le raisonnement déductif est, sous finitude, une forme à la fois nécessaire et suffisante d'exposé scientifique.",
          ],
        },
        {
          b: "rem",
          titre: "Nuances",
          t: "L'argument s'appuie sur Popper (*La logique de la découverte scientifique*, p. 28-30) et sur Alain Boyer (1994). Popper nuance toutefois (*La connaissance objective*, p. 60) : en pratique, la relation entre énoncés expérimentaux et théories n'est pas aussi tranchée que la logique pure le suppose. Pour ce que la déduction apporte et ne peut pas apporter, voir « Justifier une thèse : de la preuve à la démonstration dialectique », section sur la déduction.",
        },
        {
          b: "p",
          t: "**2. Un exposé honnête précise lui-même les conditions de sa mise à l'épreuve.** Règle : énoncer les conditions dans lesquelles on tiendrait sa théorie pour insoutenable, c'est-à-dire sa propre falsification. Einstein (*La relativité*, 1917, p. 183) dit que si le décalage vers le rouge des raies spectrales par le potentiel de gravitation n'existait pas, la relativité générale serait insoutenable ; la déflexion de la lumière en est un autre exemple, que cite Eisenstaedt. Popper (*La quête inachevée*, p. 54) formule la règle générale : tout auteur d'une théorie devrait pouvoir dire quels faits concevables il admettrait comme réfutations.",
        },
        {
          b: "h",
          t: "Ce que le faillibilisme apporte à la théologie islamique",
        },
        {
          b: "p",
          t: "Le faillibilisme, tel que l'histoire des sciences l'établit, concerne les **théories empiriques**. Il n'est pas, en lui-même, un jugement sur ce qui repose sur d'autres fondements. Il éclaire pourtant la pensée islamique de trois façons, que le lecteur peut discuter.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ne pas adosser la foi à une théorie provisoire", t: "Lorsque l'on tire d'une théorie scientifique en vigueur une confirmation de la Révélation (le courant dit de l'*iʿjāz ʿilmī*, le miracle scientifique), on lie la solidité de l'argument à celle de la théorie. L'histoire des réfutations invite à la prudence : une thèse défendue par une théorie vraisemblable mais faillible n'est que vraisemblable elle-même ; si la théorie tombe, l'argument tombe avec elle, non la thèse qu'il croyait servir." },
            { titre: "Distinguer le certain et le probable : yaqīn et ẓann", t: "Les juristes (uṣūl al-fiqh) distinguent le texte et le sens certains (*qaṭʿī*) de ce qu'on obtient par effort d'interprétation, qui est *ẓannī* (probable). Cette distinction fait de la faillibilité une donnée de la tradition : l'ijtihād ne prétend pas à l'infaillibilité." },
            { titre: "Une épistémologie de la modestie", t: "Le Coran rappelle les limites du savoir humain, sans que cela fasse du doute une vertu : voir ci-dessous." },
          ],
        },
        {
          b: "p",
          t: "وَيَسْـَٔلُونَكَ عَنِ ٱلرُّوحِ قُلِ ٱلرُّوحُ مِنْ أَمْرِ رَبِّى وَمَآ أُوتِيتُم مِّنَ ٱلْعِلْمِ إِلَّا قَلِيلًا (17:85) : « Ils t'interrogent sur l'esprit (*al-rūḥ*). Dis : l'esprit relève de l'ordre de mon Seigneur ; et il ne vous a été donné de science que peu. » Le verset répond à une question précise ; les commentateurs y lisent aussi un rappel général de la limite du savoir humain.",
        },
        {
          b: "p",
          t: "Sur la faillibilité de l'effort d'interprétation, un hadith rapporté par al-Bukhārī (7352) et Muslim (1716) : إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ : « Lorsque le juge rend un jugement en s'efforçant puis atteint le juste, il a deux récompenses ; lorsqu'il rend un jugement en s'efforçant puis se trompe, il a une récompense. » Le texte vise l'ijtihād juridique, non les théories physiques ; il montre que l'erreur de bonne foi dans la recherche est reconnue comme possible.",
        },
        {
          b: "rem",
          titre: "Une objection sérieuse",
          t: "On répondra qu'un faillibilisme étendu à tout menace aussi ce que la foi tient pour certain. La réponse classique distingue le statut des **théories empiriques**, établies par induction et toujours révisables, de celui d'affirmations qui prétendent s'appuyer sur d'autres sources (la preuve rationnelle d'un Être nécessaire, la Révélation). Le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » du domaine « Théorie de la connaissance » traite de la certitude (yaqīn) dans la tradition ; il revient à chaque position de montrer que son propre terrain échappe à l'argument historique, et non de l'affirmer.",
        },
        {
          b: "retenir",
          t: [
            "Faute de preuve absolue, les chercheurs prétendent : l'absence actuelle d'objection, une probabilité plus grande, plus de problèmes résolus.",
            "Les scientifiques sont majoritairement modestes ; les absolutistes sont des exceptions.",
            "La vraisemblance a des degrés : elle croît avec la précision de la théorie et la sévérité des tests qu'elle a passés (corroboration).",
            "Affirmer le conséquent n'est pas valide : une prédiction réussie corrobore, ne prouve pas.",
            "Un exposé honnête dit à quelles conditions il serait réfuté.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "f1", niveau: 1, notions: ["refuter"], type: "qcm",
      question: "Un argument est valide mais l'une de ses prémisses est fausse. Que peut-on en conclure ?",
      options: [
        o("Que sa conclusion est fausse", "Non : une conclusion peut être vraie même si les prémisses sont fausses ; on a seulement réfuté la preuve, non la thèse.", false),
        o("Que l'argument ne prouve pas sa conclusion, qui peut rester vraie", "Oui : réfuter un argument n'est pas réfuter sa conclusion.", true),
        o("Que l'argument est invalide", "Non : la validité ne dépend que de la forme, pas de la vérité des prémisses.", false),
      ],
    },
    {
      id: "f2", niveau: 1, notions: ["refuter"], type: "validite",
      premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "Si la théorie p implique la conséquence observable q, et que q est fausse, peut-on conclure que p est fausse ? (Modus tollens : la forme de la réfutation.)",
    },
    {
      id: "f3", niveau: 1, notions: ["fait-historique"], type: "vraifaux",
      affirmation: "Avant 1900, aucune discipline scientifique n'admettait la faillibilité de ses conclusions.",
      juste: false,
      pourquoi: "Faux : la médecine expérimentale (Claude Bernard, 1865), l'histoire naturelle, la paléontologie, l'économie politique ou la sociologie l'admettaient déjà de fait. C'est en philosophie que le faillibilisme restait marginal.",
    },
    {
      id: "f4", niveau: 1, notions: ["fait-historique"], type: "qcm",
      question: "Qui a écrit *De la liberté* (1859), où étouffer une opinion revient à s'arroger l'infaillibilité ?",
      options: [
        o("Charles S. Peirce", "Peirce publie « Comment se fixer la croyance » en 1877, non *De la liberté*.", false),
        o("John Stuart Mill", "Oui : Mill soutient qu'on ne peut jamais être sûr que l'opinion qu'on supprime est fausse.", true),
        o("William Whewell", "Whewell est un philosophe des sciences inductives ; *De la liberté* n'est pas de lui.", false),
      ],
    },
    {
      id: "f5", niveau: 1, notions: ["criteres"], type: "nombre",
      question: "En quelle année la comète de Halley, dont le retour avait été prédit, a-t-elle reparu ?",
      reponse: 1758,
      pourquoi: "Edmond Halley (qui l'avait observée en 1682) avait prédit son retour ; il a eu lieu en 1758, après sa mort. C'est une des prédictions justes qui fondaient le crédit de Newton.",
    },
    {
      id: "f6", niveau: 1, notions: ["criteres"], type: "qcm",
      question: "Lequel de ces éléments n'est pas l'un des cinq critères de validité que satisfaisait la mécanique de Newton ?",
      options: [
        o("La reconnaissance par la communauté scientifique", "C'est le quatrième critère.", false),
        o("La prédiction juste de phénomènes encore inobservés", "C'est le cinquième critère (Halley, Neptune).", false),
        o("La popularité auprès du grand public", "Ce n'est pas un critère de validité : l'opinion du public n'est pas la reconnaissance rationnelle de la communauté scientifique.", true),
      ],
    },
    {
      id: "f7", niveau: 1, notions: ["evidences"], type: "vraifaux",
      affirmation: "Une évidence très largement ressentie est, de ce fait, un critère de vérité.",
      juste: false,
      pourquoi: "Faux : la loi d'addition des vitesses, la simultanéité absolue ou les antipodes impossibles paraissaient évidentes et ont été corrigées.",
    },
    {
      id: "f8", niveau: 1, notions: ["evidences"], type: "nombre",
      question: "En quelle année Hermann Minkowski présente-t-il l'espace-temps à quatre dimensions ?",
      reponse: 1908,
      pourquoi: "En 1908, Minkowski réunit l'espace et le temps en un espace-temps, qui remplace les deux absolus de Newton.",
    },
    {
      id: "f9", niveau: 2, notions: ["relativite"], type: "vraifaux",
      affirmation: "La relativité d'Einstein pose, au contraire du relativisme, une constante absolue : la vitesse de la lumière dans le vide.",
      juste: true,
      pourquoi: "Vrai : 299 792 458 m/s (exacte depuis 1983 par définition du mètre). La théorie repose sur des invariants et des lois de transformation entre référentiels.",
    },
    {
      id: "f10", niveau: 2, notions: ["relativite"], type: "qcm",
      question: "Qu'est-ce qu'une invariance au sens d'Einstein ?",
      options: [
        o("Une loi qui reste la même dans tous les systèmes de référence", "Oui : les lois de la nature doivent valoir quel que soit l'état de mouvement du référentiel.", true),
        o("Une mesure qui donne le même résultat pour tous les observateurs", "Non : durées et longueurs mesurées varient d'un référentiel à l'autre ; ce sont les lois, et certaines grandeurs, qui sont invariantes.", false),
        o("Une théorie qui n'a jamais été réfutée", "Non : l'invariance est une propriété des lois ou des grandeurs, non un statut d'une théorie.", false),
      ],
    },
    {
      id: "f11", niveau: 2, notions: ["geometrie"], type: "qcm",
      question: "Quel postulat d'Euclide, équivalent à l'unicité de la parallèle, rejettent les géométries non euclidiennes ?",
      options: [
        o("Le premier : par deux points passe une droite", "Les géométries non euclidiennes le conservent.", false),
        o("Le quatrième : tous les angles droits sont égaux", "Il est conservé aussi.", false),
        o("Le cinquième : le postulat des parallèles", "Oui : c'est lui que remplacent Lobatchevski, Bolyai ou Riemann.", true),
      ],
    },
    {
      id: "f12", niveau: 2, notions: ["geometrie"], type: "vraifaux",
      affirmation: "La relativité générale a montré que la géométrie d'Euclide est fausse comme géométrie mathématique.",
      juste: false,
      pourquoi: "Faux : ses théorèmes restent démontrés à partir de ses axiomes. Ce qui est atteint, c'est son statut de description de l'espace physique, qui est courbe.",
    },
    {
      id: "f13", niveau: 2, notions: ["domaine"], type: "qcm",
      question: "Pourquoi utilise-t-on encore la mécanique de Newton pour calculer des trajectoires de fusées ?",
      options: [
        o("Parce qu'elle n'a jamais été réfutée", "Elle l'a été dans le domaine des grandes vitesses et des fortes gravitations.", false),
        o("Parce qu'elle vaut dans son domaine de validité : la courbure y est négligeable", "Oui : une théorie réfutée hors de son champ reste valide et utile dans celui-ci.", true),
        o("Parce que la relativité d'Einstein ne s'applique pas à l'espace", "Non : elle s'y applique ; les écarts sont simplement trop petits pour l'usage.", false),
      ],
    },
    {
      id: "f14", niveau: 2, notions: ["domaine", "fait-historique"], type: "vraifaux",
      affirmation: "Une théorie réfutée est une théorie sans valeur.",
      juste: false,
      pourquoi: "Faux : réfutée hors de son domaine, elle peut rester la meilleure approximation dans son champ. Les théories prospèrent parfois bien que réfutées (Thuillier).",
    },
    {
      id: "f15", niveau: 2, notions: ["feyerabend"], type: "qcm",
      question: "Parmi ces auteurs, lequel Panis range-t-il parmi les faillibilistes, par opposition à Feyerabend ?",
      options: [
        o("John Watkins", "Oui : avec Popper et Lakatos, il défend que toute théorie est faillible tout en admettant des raisons de préférer l'une à l'autre.", true),
        o("Paul Feyerabend", "C'est lui le relativiste de cette opposition.", false),
        o("Pierre Duhem", "Duhem est un conventionnaliste et instrumentaliste ; il n'est pas rangé parmi ces faillibilistes du XXe siècle.", false),
      ],
    },
    {
      id: "f16", niveau: 2, notions: ["observation"], type: "qcm",
      question: "Que montre l'exemple de la pierre lâchée du haut d'une tour (Galilée) ?",
      options: [
        o("Qu'un même fait peut servir d'objection puis de confirmation selon la théorie du mouvement adoptée", "Oui : la chute verticale réfute la rotation de la Terre pour l'un, la confirme pour l'autre. Un fait n'est pas neutre.", true),
        o("Que la Terre est immobile", "Non : la chute verticale est compatible avec le mouvement de la Terre.", false),
        o("Que les observations ne servent à rien", "Non : l'observation compte, mais son interprétation dépend d'une théorie.", false),
      ],
    },
    {
      id: "f17", niveau: 2, notions: ["sensations"], type: "vraifaux",
      affirmation: "Une sensation, en elle-même, est vraie ou fausse.",
      juste: false,
      pourquoi: "Faux : une sensation n'a pas de valeur de vérité. Pour la confronter logiquement à une théorie, il faut l'énoncer : on passe par un énoncé d'observation, lui-même faillible.",
    },
    {
      id: "f18", niveau: 3, notions: ["communaute"], type: "nombre",
      question: "En quelle année est-il établi que l'ornithorynque pond des œufs ?",
      reponse: 1884,
      pourquoi: "L'animal est décrit par Shaw en 1799, mais sa ponte n'est établie qu'en 1884 (Caldwell) : la découverte de l'animal a posé la question, celle de la ponte l'a tranchée.",
    },
    {
      id: "f19", niveau: 3, notions: ["observation"], type: "qcm",
      question: "Lire une observation mobilise des théories implicites. Laquelle ne figure pas parmi elles ?",
      options: [
        o("Une théorie des conditions extérieures normales d'observation (air, lumière)", "Elle est bien en jeu : ce qu'on voit dépend de ce qu'on suppose du milieu.", false),
        o("Une théorie du statut social et du salaire du chercheur", "Elle n'a rien à faire avec le passage du perçu au jugé : ce sont les théories de l'observateur, du milieu et de l'instrument qui interviennent.", true),
        o("Une théorie de l'instrument (télescope, thermomètre)", "Elle est en jeu : on suppose qu'il fonctionne et on corrige ses déformations.", false),
      ],
    },
    {
      id: "f20", niveau: 3, notions: ["observation", "sensations"], type: "qcm",
      question: "Que veut dire, chez Lakatos, que le conflit ne se joue pas entre « théorie » et « faits » ?",
      options: [
        o("Que les faits sont toujours plus fiables que les théories", "Au contraire : les faits sont fournis par une théorie interprétative.", false),
        o("Qu'il oppose une théorie explicative à une théorie interprétative qui fournit les faits", "Oui : opposer un énoncé d'observation à une théorie, c'est opposer deux théories.", true),
        o("Qu'il n'y a pas de conflit possible en science", "Non : le conflit existe, mais il n'est pas entre théorie et fait brut.", false),
      ],
    },
    {
      id: "f21", niveau: 3, notions: ["feyerabend"], type: "qcm",
      question: "Quel est le défaut du passage de « aucune raison n'est absolument contraignante » à « il n'y a aucune raison de préférer une théorie » ?",
      options: [
        o("Il confond l'absence de contrainte absolue avec l'absence de toute raison", "Oui : des raisons peuvent être bonnes, comparées entre elles, sans être absolument contraignantes. Être faillible n'est pas être arbitraire.", true),
        o("Il est parfaitement valide", "Non : de « pas de preuve absolue » on ne tire pas « pas de raison du tout ».", false),
        o("Il suppose que la science est infaillible", "Non : il suppose au contraire qu'elle ne l'est pas, puis exagère la conséquence.", false),
      ],
    },
    {
      id: "f22", niveau: 3, notions: ["pessimiste"], type: "vraifaux",
      affirmation: "L'induction pessimiste est une déduction qui démontre que nos théories actuelles seront réfutées.",
      juste: false,
      pourquoi: "Faux : c'est une induction (des théories passées aux présentes) ; sa conclusion est probable, non démontrée.",
    },
    {
      id: "f23", niveau: 3, notions: ["pessimiste"], type: "qcm",
      question: "Quelle objection à l'induction pessimiste s'appuie sur le principe de correspondance ?",
      options: [
        o("Les théories remplacées conservent leurs équations comme cas limites : il y a continuité", "Oui : Newton est retrouvé à faibles vitesses ; d'où le réalisme structural de Worrall.", true),
        o("Les théories passées étaient trop peu nombreuses", "Ce n'est pas l'objection tirée de la correspondance.", false),
        o("L'histoire des sciences n'existe pas", "Absurde : l'objection reconnaît les révolutions, mais pas leur caractère de rupture totale.", false),
      ],
    },
    {
      id: "f24", niveau: 3, notions: ["fait-historique", "criteres"], type: "formaliser",
      phrase: "Si une théorie est réfutée, elle n'est pas définitive.",
      dictionnaire: { p: "La théorie est réfutée", q: "La théorie est définitive" },
      attendue: "p → ¬q",
    },
    {
      id: "f25", niveau: 3, notions: ["scepticisme"], type: "validite",
      premisses: ["(p ∧ q) → r", "¬r"], conclusion: "¬p",
      consigne: "p : la théorie ; q : une hypothèse auxiliaire (sur l'instrument) ; r : la prédiction. La prédiction échoue : peut-on conclure que la théorie p est fausse ? (Duhem.)",
    },
    {
      id: "f26", niveau: 4, notions: ["scepticisme"], type: "validite",
      premisses: ["(p ∧ q) → r", "¬r"], conclusion: "¬p ∨ ¬q",
      consigne: "Mêmes prémisses : que peut-on conclure du moins ? Au moins une des deux hypothèses est-elle fausse ?",
    },
    {
      id: "f27", niveau: 4, notions: ["scepticisme"], type: "validite",
      premisses: ["p ∨ q", "¬p"], conclusion: "q",
      consigne: "Deux hypothèses rivales : si l'une est réfutée, l'autre est-elle établie ? (La forme logique est-elle valide ? Le problème de l'expérience cruciale est ailleurs.)",
    },
    {
      id: "f28", niveau: 4, notions: ["vraisemblance"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "La théorie p prédit q ; q est observée. La théorie est-elle prouvée ? (Affirmation du conséquent : ce qu'on appelle corroboration n'est pas une preuve.)",
    },
    {
      id: "f29", niveau: 4, notions: ["communaute"], type: "vraifaux",
      affirmation: "Si la communauté scientifique accepte une théorie, c'est la preuve de sa validité.",
      juste: false,
      pourquoi: "Faux : l'accord ne prouve pas (l'ornithorynque a défait un accord rationnel). En revanche, le refus rationnel de la communauté signale une insuffisance de justification : c'est un test d'insuffisance, non de validité.",
    },
    {
      id: "f30", niveau: 4, notions: ["sensations"], type: "qcm",
      question: "Pourquoi la falsification par les sensations ne fournit-elle pas un fondement absolu même négatif ?",
      options: [
        o("Parce qu'une sensation n'a pas de valeur de vérité et doit être énoncée, ce qui suppose des inférences faillibles", "Oui : pour confronter logiquement une sensation à une théorie, il faut un énoncé d'observation, lui-même faillible. S'y ajoute que le non-falsifié n'est pas le vrai.", true),
        o("Parce que les sensations sont toujours trompeuses", "Non : le problème n'est pas que les sensations trompent, mais qu'elles ne sont pas des énoncés.", false),
        o("Parce que la logique interdit de réfuter une théorie", "Non : le modus tollens est valide ; ce sont ses prémisses d'observation qui sont faillibles.", false),
      ],
    },
    {
      id: "f31", niveau: 4, notions: ["pessimiste", "domaine"], type: "qcm",
      question: "Qu'est-ce qu'une théorie « incomplète » (par opposition à fausse ou insuffisante) ?",
      options: [
        o("Une théorie qui n'a pas tiré toutes les conséquences de ses prémisses", "Oui : l'exemple est la relativité générale, dont toutes les implications ne sont pas établies. Elle est perfectible, non réfutée.", true),
        o("Une théorie qui contredit des faits établis", "C'est une théorie fausse (réfutée).", false),
        o("Une théorie juste qui ne rend pas compte de tout son objet", "C'est une théorie insuffisante.", false),
      ],
    },
    {
      id: "f32", niveau: 5, notions: ["vraisemblance"], type: "qcm",
      question: "Que dit Popper de la corroboration ?",
      options: [
        o("Qu'elle est une probabilité que la théorie soit vraie", "Non : Popper distingue la corroboration de la probabilité.", false),
        o("Qu'elle est le bilan de la résistance d'une théorie à des tests sévères : une appréciation du passé, non une preuve", "Oui : plus la théorie est précise et plus elle a résisté, plus elle est corroborée ; cela ne garantit rien pour l'avenir.", true),
        o("Qu'elle équivaut à la démonstration de la théorie", "Non : aucune quantité de corroboration ne démontre.", false),
      ],
    },
    {
      id: "f33", niveau: 5, notions: ["vraisemblance"], type: "qcm",
      question: "Que fait un exposé « honnête » au sens de Popper et d'Einstein ?",
      options: [
        o("Il cache les faits qui pourraient le réfuter", "À l'inverse : il les énonce.", false),
        o("Il précise les conditions dans lesquelles il serait tenu pour insoutenable", "Oui : Einstein dit que sans décalage vers le rouge, la relativité générale serait insoutenable ; Popper demande à tout auteur de dire quels faits il admettrait comme réfutations.", true),
        o("Il affirme que sa théorie est définitive", "C'est le contraire de la modestie qu'on attend.", false),
      ],
    },
    {
      id: "f34", niveau: 5, notions: ["scepticisme"], type: "qcm",
      question: "Que dit le principe anthropique faible, et que ne dit-il pas ?",
      options: [
        o("Il dit que nous observons un univers compatible avec notre existence ; il n'explique pas pourquoi les constantes ont ces valeurs", "Oui : c'est une contrainte d'observation (preuve réflexive), non une explication.", true),
        o("Il prouve que l'univers a été conçu pour l'homme", "Non : la forme faible ne dit pas cela ; seule une argumentation supplémentaire pourrait y mener.", false),
        o("Il montre que l'univers est éternel", "Aucun rapport avec cet énoncé.", false),
      ],
    },
    {
      id: "f35", niveau: 5, notions: ["scepticisme"], type: "qcm",
      question: "Quelle objection à une épistémologie purement descriptive (« naturalisée ») Panis tire-t-il de l'examen des sciences empiriques ?",
      options: [
        o("Elles usent de conventions, d'hypothèses irréductibles à l'expérience et de preuves non empiriques comme la preuve réflexive", "Oui : s'inspirer d'elles ne suffit donc pas à rendre l'épistémologie purement descriptive.", true),
        o("Elles ne produisent aucune prédiction exacte", "Faux : elles prédisent avec exactitude et ont des applications techniques.", false),
        o("Elles sont toutes réduites à des énoncés d'observation", "Faux : c'est précisément cette réduction qui a échoué.", false),
      ],
    },
    {
      id: "f36", niveau: 5, notions: ["vraisemblance", "pessimiste"], type: "vraifaux",
      affirmation: "Pour Panis, la plupart des scientifiques revendiquent une fondation absolue de leurs théories.",
      juste: false,
      pourquoi: "Faux : la plupart font preuve de modestie (Einstein sur la relativité générale comme approximation, Lachièze-Rey sur la physique actuelle destinée à être dépassée). Les scientifiques « absolutistes » sont des exceptions.",
    },
  ],
};
