import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const rhetorique: Chapitre = {
  id: "rhetorique",
  titre: "Persuader : rhétorique et nouvelle rhétorique",
  resume: "La Rhétorique d'Aristote (genres, ethos, pathos, logos, enthymème, lieux), les cinq parties de l'art et les parties du discours, la nouvelle rhétorique de Perelman et Olbrechts-Tyteca, l'argumentation dans la langue de Ducrot et Anscombre, persuader sans manipuler, les figures qui argumentent, la khaṭāba arabe et la lecture d'Ibn Rushd de 16:125.",
  notions: [
    { id: "genres", nom: "Les trois genres de discours (délibératif, judiciaire, épidictique)" },
    { id: "preuves", nom: "Les trois preuves techniques : ethos, pathos, logos" },
    { id: "enthymeme", nom: "L'enthymème et l'exemple" },
    { id: "lieux", nom: "Les lieux (topoi) de la Rhétorique" },
    { id: "cinqparties", nom: "Les cinq parties de l'art : invention, disposition, élocution, mémoire, action" },
    { id: "discours", nom: "Les parties du discours : exorde, narration, confirmation, réfutation, péroraison" },
    { id: "auditoire", nom: "L'auditoire particulier et l'auditoire universel (Perelman)" },
    { id: "accord", nom: "L'accord préalable : les points de départ de l'argumentation" },
    { id: "quasi", nom: "Les arguments quasi logiques" },
    { id: "reel", nom: "Les arguments fondés sur la structure du réel" },
    { id: "fondant", nom: "Les arguments qui fondent la structure du réel : exemple, modèle, analogie" },
    { id: "dissociation", nom: "La dissociation des notions" },
    { id: "connecteurs", nom: "Les connecteurs argumentatifs (mais, pourtant, même, d'ailleurs)" },
    { id: "echelles", nom: "L'orientation argumentative et les échelles" },
    { id: "manipulation", nom: "Persuader sans manipuler" },
    { id: "figures", nom: "Les figures qui argumentent" },
    { id: "khitaba", nom: "La khaṭāba dans la tradition arabe" },
    { id: "rushd", nom: "La lecture d'Ibn Rushd de 16:125 : burhān, khaṭāba, jadal" },
    { id: "cadre", nom: "Le cadre civique de la rhétorique : lieux de la démocratie, antilogie, couples de valeurs, rôle du public" },
    { id: "atechnoi", nom: "Les preuves extra-techniques : ce qu'elles sont et ce qu'elles valent" },
    { id: "pithanon", nom: "Rhétorique et dialectique : singulier contingent, croyable (pithanon) et endoxe" },
    { id: "lieuxrhet", nom: "Les lieux rhétoriques, lieux dialectiques resserrés : contraires, espèces, possible, deux méthodes" },
    { id: "ducrot-sens", nom: "Ducrot : argumentation linguistique et rhétorique, argumentativisme du sens et argumentativisme généralisé" },
    { id: "grize", nom: "Grize : l'argumentation comme schématisation" },
    { id: "convaincre", nom: "Convaincre et persuader : les partages de Perelman, de Habermas et Panis, de Blanché ; dialogue critique et dialogue dialectique" },
    { id: "raison", nom: "La raison au-delà de la déduction : l'élève sans croyance, la comparaison de positions, la pensée comme dialogue et comme enquête" },
  ],
  sections: [
    {
      id: "aristote",
      titre: "La Rhétorique d'Aristote",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents traitent surtout de la **solidité** des arguments. La rhétorique s'occupe de ce qui les rend **efficaces** devant un auditoire réel : qui parle, à qui, dans quel état, avec quels mots. Les deux points de vue se complètent : un argument excellent mal présenté ne persuade pas, et un discours brillant sans solidité trompe. Ce chapitre étudie la rhétorique d'Aristote, celle des Latins, la nouvelle rhétorique du XXᵉ siècle et l'étude de l'argumentation dans la langue, puis la tradition arabe.",
        },
        {
          b: "histoire",
          titre: "d'un art décrié à une discipline",
          t: "Au Vᵉ siècle avant notre ère, les sophistes enseignent l'art de bien parler, que Platon attaque dans le *Gorgias* comme un savoir-faire de flatterie, et dont il esquisse dans le *Phèdre* une version fondée sur la connaissance des âmes. Aristote (384-322) rédige sa *Rhétorique* en trois livres : le livre I traite des genres de discours et des preuves, le livre II des caractères, des passions et des lieux, le livre III du style et de l'ordre du discours. Il ouvre le traité en déclarant la rhétorique **antistrophe** (pendant, contrepartie) de la dialectique : toutes deux portent sur des questions que chacun peut aborder sans science particulière. Il la définit (I, 2, 1355b) comme la faculté de découvrir, pour chaque sujet, **ce qui est propre à persuader**.",
        },
        {
          b: "rem",
          titre: "la dialectique quand l'objet est un singulier contingent",
          t: "Ce que la dialectique traite en général (« la justice est-elle un bien ? »), la rhétorique le traite sur un **singulier contingent** : « Callias a-t-il commis une injustice ? », « faut-il voter cette loi ? ». Sur ce terrain, les opinions universelles reçues de tous ne suffisent plus à fonder la recherche : l'orateur s'appuie sur des règles d'expérience, des constances, des coutumes qui souffrent des exceptions, et il doit joindre à la raison des facteurs affectifs. Son critère s'appelle le **pithanon**, le *croyable* : ce que l'auditoire aime à tenir pour la réalité, et à quoi il s'attend que l'action se conforme. Il est plus éloigné de l'exigence rationnelle que l'**endoxon** de la dialectique, l'idée admise sans réticence (voir « La dialectique d'Aristote : endoxe, problème, instruments »). Mais les deux ont même racine, un flair naturel pour l'argumentation imparfaitement démonstrative. La définition d'Aristote se laisse d'ailleurs transposer : la rhétorique est la puissance de discerner, pour chaque cause, le croyable disponible ; la dialectique, celle de discerner, pour chaque problème, l'endoxe où il peut se résoudre.",
        },
        {
          b: "histoire",
          titre: "la rhétorique est liée aux lieux de la démocratie",
          t: "Le premier cadre de la rhétorique est politique et social : le **tribunal**, l'**Assemblée du peuple** (*ekklèsia*) et les réunions commémoratives, les trois lieux de la démocratie athénienne où l'on s'adresse au peuple. Les règles de procédure y font de l'affrontement de deux citoyens-orateurs la **méta-règle** : le procès classique est une lutte (*agôn*) dont l'issue est une victoire (*nikè*), et l'autorité (le magistrat, le jury) suit la joute et en homologue le résultat, comme l'a montré l'helléniste Louis Gernet. Platon, dans le *Phèdre* (261a-b), tente de dissocier l'art de ce cadre : une science de la persuasion devrait valoir aussi bien pour une âme seule que pour un peuple, à condition de connaître son destinataire.",
        },
        {
          b: "h",
          t: "Les trois genres",
        },
        {
          b: "cartes",
          items: [
            { titre: "Délibératif", t: "Devant une **assemblée** : on **conseille** ou on **déconseille** une action. Il regarde le **futur** et se mesure à l'**utile** et au nuisible." },
            { titre: "Judiciaire", t: "Devant des **juges** : on **accuse** ou on **défend**. Il regarde le **passé** et se mesure au **juste** et à l'injuste." },
            { titre: "Épidictique", t: "Devant des **spectateurs** : on **loue** ou on **blâme**. Il regarde surtout le **présent** et se mesure au **beau** (l'honorable) et au honteux." },
          ],
        },
        {
          b: "rem",
          titre: "un cadre pour choisir ses arguments",
          t: "Le genre dit **quelle question** est posée à l'auditoire. Dans un débat, la motion indique le genre : « la ville devrait… » est délibératif, « il est coupable de… » est judiciaire, « il fut un grand… » est épidictique. Le genre commande les valeurs en jeu (utilité, justice, honneur) donc les arguments pertinents. Il rejoint les états de cause du chapitre « Débattre : l'art de la controverse ».",
        },
        {
          b: "def",
          titre: "antilogie : deux discours, un couple de valeurs",
          t: [
            "Dans chaque genre, le discours se pense **contre un discours opposé**, et chaque genre a sa paire d'actes et son couple de valeurs (*Rhétorique* I, 3) : au tribunal, **accuser ou défendre** porte sur le juste et l'injuste ; à l'assemblée, **conseiller ou déconseiller** porte sur l'utile et le nuisible ; dans les réunions commémoratives, **louer ou blâmer** porte sur le beau et le laid.",
            "On nomme **antilogie** cette forme de base : deux discours contradictoires, pourvus de droits et de moyens égaux. Elle traduit en procédure l'égal droit de parole de la démocratie (l'isègorie : voir « Dialogue et dialectique », où Wolff compare rhétorique, dialectique et science). Le public n'y est jamais un simple spectateur : il **juge** (*kritès*) dans les trois genres, le juge au tribunal, l'assemblée qui vote, le spectateur qui apprécie l'éloge (II, 1 ; II, 18).",
          ],
        },
        {
          b: "rem",
          titre: "une classification probablement due à Aristote",
          t: "Avant Aristote, on distinguait des **espèces** de discours (accusations, défenses, oraisons funèbres). Selon George Kennedy, la répartition en trois **genres** fut vraisemblablement introduite par Aristote lui-même (I, 3) et s'imposa ensuite comme un acquis ; elle structure tout le traité.",
        },
        {
          b: "h",
          t: "Les trois preuves techniques",
        },
        {
          b: "p",
          t: "Aristote sépare les preuves **extra-techniques** (*atechnoi*), qu'on trouve toutes faites (témoins, contrats, aveux, serments, lois), et les preuves **techniques** (*entechnoi*), que l'orateur **construit** par son discours. Celles-ci sont de **trois sortes**.",
        },
        {
          b: "p",
          t: "L'intuition d'abord. Pour te faire changer d'avis, on peut s'y prendre de trois façons : te donner **confiance** en celui qui parle, te faire **ressentir** quelque chose, ou te donner des **raisons**. Un ami qui veut t'emmener voir un film fait les trois sans y penser : « J'ai vu tous les films de cette réalisatrice, et je sais ce que tu aimes » (confiance) ; « tu vas sortir de la salle le cœur léger » (émotion) ; « il a reçu trois prix, et la séance est à moitié prix le mardi » (raisons). Aristote donne un nom à chacune.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ethos : le caractère de l'orateur", t: "Il persuade quand il paraît **digne de confiance**. Trois causes (II, 1) : la **sagesse pratique** (*phronēsis*, il sait de quoi il parle), la **vertu** (*aretē*, il est honnête) et la **bienveillance** (*eunoia*, il nous veut du bien). L'ethos se construit **dans** le discours : ce n'est pas la réputation préalable seule." },
            { titre: "Pathos : l'état de l'auditoire", t: "Il persuade en **disposant** l'auditeur : on ne juge pas de la même manière affligé ou joyeux, ami ou ennemi. Aristote analyse les passions (colère, calme, amitié, crainte, honte, pitié, indignation, envie…) par trois questions : **dans quel état** est-on, **envers qui**, **pour quelles raisons** ?" },
            { titre: "Logos : le discours lui-même", t: "Il persuade par le **raisonnement** : en **démontrant** ou en paraissant démontrer. Les deux instruments sont l'**enthymème** (déductif) et l'**exemple** (inductif)." },
          ],
        },
        {
          b: "ex",
          titre: "les trois preuves dans une même phrase",
          t: [
            "« Je suis médecin urgentiste depuis vingt ans » : **ethos** (compétence).",
            "« Imaginez l'angoisse d'une mère qui attend seule, la nuit, devant des urgences fermées » : **pathos** (compassion, crainte).",
            "« Il y avait trois services d'urgence dans ce secteur il y a dix ans, il n'en reste qu'un ; les temps d'attente ont doublé » : **logos** (raison et donnée).",
          ],
        },
        {
          b: "ex",
          titre: "analyser une publicité, pas à pas",
          t: [
            "Une affiche : un comédien en blouse blanche sourit devant un tube de dentifrice. Texte : « Recommandé par les dentistes. Pour le sourire de vos enfants. 9 utilisateurs sur 10 constatent des dents plus blanches en deux semaines. »",
            "**1. Qui parle, et pourquoi lui ferais-je confiance ?** La blouse blanche et « recommandé par les dentistes » construisent un **ethos** de compétence. Mais le comédien n'est pas dentiste, et l'on ne sait ni quels dentistes ni combien : l'ethos est **emprunté**.",
            "**2. Que me fait-on ressentir ?** « Le sourire de vos enfants » vise la tendresse et le souci des parents : c'est le **pathos**. L'émotion est réelle, mais elle ne dit rien de l'efficacité du produit.",
            "**3. Quelle raison me donne-t-on ?** « 9 utilisateurs sur 10 » est le **logos**. Questions à poser : 9 sur 10 de combien de personnes, choisies comment, et « constatent » d'après une mesure ou d'après leur impression ?",
            "**4. Bilan.** Les trois preuves sont là, et chacune est faible : une autorité vague, une émotion hors sujet, un chiffre invérifiable. On n'a pas montré que le dentifrice est mauvais ; on a montré que l'affiche ne prouve pas qu'il est bon.",
          ],
        },
        {
          b: "piege",
          titre: "trois preuves, trois contrefaçons",
          t: "Chaque preuve a sa contrefaçon : l'**ethos**, quand le costume remplace la compétence (la blouse blanche) ou qu'on attaque la personne au lieu de la thèse ; le **pathos**, quand l'émotion n'a pas de rapport avec ce qu'on juge ; le **logos**, quand on se contente de *paraître* démontrer, comme Aristote le dit déjà. Mais une preuve n'est pas fautive parce qu'elle est un ethos ou un pathos : faire confiance à un médecin compétent, être ému par une souffrance réelle, c'est raisonnable. Le critère est donné plus bas, dans la section « Persuader sans manipuler », et les contrefaçons ont leur fiche dans « Les sophismes : les reconnaître, y répondre ».",
        },
        {
          b: "retenir",
          titre: "les trois preuves",
          t: [
            "**Ethos** : la confiance qu'inspire l'orateur, construite dans le discours (sagesse pratique, vertu, bienveillance).",
            "**Pathos** : l'état dans lequel on met l'auditoire ; légitime quand l'émotion correspond à la réalité dont on parle.",
            "**Logos** : les raisons et les exemples ; on vérifie qu'ils prouvent vraiment, et pas seulement en apparence.",
          ],
        },
        {
          b: "h",
          t: "Les preuves extra-techniques",
        },
        {
          b: "p",
          t: "Aristote (I, 15) range à part, hors de l'art de l'orateur, cinq moyens que la pratique judiciaire grecque reconnaît : les **lois**, les **témoins**, les **conventions** (contrats), les **aveux arrachés aux esclaves par la torture** et les **serments**. Le droit athénien y joignait la **sommation** (*proklèsis*), mise en demeure de produire un esclave, un document ou un serment. La *Rhétorique à Alexandre*, attribuée à Anaximène de Lampsaque, parle plutôt de preuves **auxiliaires**. Leur point commun : l'orateur ne les invente pas, il les **utilise**.",
        },
        {
          b: "rem",
          titre: "une preuve n'est pas ici une pièce à conviction",
          t: "Même ces moyens ne sont pas empiriques au sens moderne. Un témoin n'y vaut pas par ce qu'il a observé, comme dans une enquête : son témoignage est un élément de discours plus ou moins stéréotypé (souvent, il se borne à répéter que ce que dit tel plaideur est vrai), qui pèse par le **nombre** et le **statut social** des témoins, et n'a de force que s'il est **intégré au discours** de l'orateur, face au pouvoir égal accordé au discours adverse. Tout se joue dans le *logos*. N'applique donc pas à ces « preuves » la notion moderne de preuve (pièces à conviction, recoupements d'indices) : voir plutôt « Évaluer un argument » pour juger un témoignage d'aujourd'hui.",
        },
        {
          b: "h",
          t: "L'enthymème et l'exemple",
        },
        {
          b: "def",
          titre: "enthymème",
          t: "L'**enthymème** est le **syllogisme de la rhétorique**. Ses prémisses sont des **vraisemblables** (ce qui arrive le plus souvent) ou des **signes**, et on **sous-entend** souvent une prémisse parce que l'auditoire la fournit lui-même. « Elle a de la fièvre : elle est donc malade » omet la prémisse « qui a de la fièvre est malade ». Le chapitre « La structure d'un argument » étudie la même idée sous le nom de **garant implicite**, et le chapitre « Construire un argument » montre comment l'expliciter ; pour la version arabe, voir « La khaṭāba » plus bas.",
        },
        {
          b: "def",
          titre: "exemple (paradeigma)",
          t: "L'**exemple** est l'**induction rhétorique** : on raisonne **d'un cas particulier à un autre**. Aristote donne celui-ci : Denys de Syracuse demande une garde personnelle ; on se rappelle que Pisistrate à Athènes et Théagène à Mégare ont fait pareille demande avant de devenir tyrans ; on en conclut que Denys vise la tyrannie. On y passe du semblable au semblable, sans règle générale énoncée. La même idée de l'exemple et de l'analogie est détaillée dans « Les schémas d'argumentation, un par un ».",
        },
        {
          b: "h",
          t: "Les lieux de la rhétorique",
        },
        {
          b: "p",
          t: "Un **lieu** (*topos*) est un type de raisonnement à partir duquel on peut produire de nombreux arguments (voir le chapitre « L'Organon, la dialectique et les sophismes » de la syllogistique pour les *Topiques*). La *Rhétorique* distingue les **espèces** (*eidē*), propositions propres à un genre ou à un sujet (ce qui est utile, juste, beau), et les **lieux communs**, qui servent à tous. Les trois lieux communs de base (II, 19) sont : le **possible et l'impossible**, le **fait advenu ou à venir**, la **grandeur** (plus ou moins).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le plus et le moins (a fortiori)", t: "Si ce qui est le plus probable n'arrive pas, le moins probable non plus. « Si même les experts se trompent, le public s'y trompera à plus forte raison. »" },
            { titre: "Les contraires", t: "Ce qui est vrai d'un terme se retourne pour son contraire. « Si la guerre est cause des maux, la paix doit les réparer. »" },
            { titre: "Retourner contre l'adversaire", t: "Ce qu'il dit pour lui, montre-le qui vaut pour toi. Parent du retournement (qalb) de la munāẓara." },
            { titre: "La définition et la division", t: "Définir le terme en jeu, ou énumérer les possibilités et les écarter une à une." },
            { titre: "Le jugement antérieur", t: "Citer un précédent, une décision déjà rendue sur un cas semblable." },
            { titre: "Les conséquences", t: "Juger l'acte par ses effets, bons ou mauvais." },
          ],
        },
        {
          b: "p",
          t: "Le livre II, au chapitre 23, dresse une liste de **vingt-huit lieux** d'enthymèmes démonstratifs, et le chapitre 24 des **enthymèmes apparents**, c'est-à-dire des raisonnements qui ont l'air de preuves sans en être (voir « Les sophismes : les reconnaître, y répondre »). Le livre III traite de l'**élocution** (clarté, convenance, métaphore) et de l'**ordre** du discours : la matière de la section suivante.",
        },
        {
          b: "h",
          t: "Le lieu rhétorique est un lieu dialectique resserré",
        },
        {
          b: "p",
          t: "Le lieu de la rhétorique n'est pas d'une autre nature que celui de la dialectique : c'est la **même relation logique** (contraire, plus et moins, semblable, définition), resserrée sur l'examen de l'**utile** ou du **juste** dans des actions singulières (la théorie du lieu est dans « Les lieux des Topiques »). Aristote distingue d'ailleurs, pour choisir ses arguments, deux méthodes (II, 22) : partir des **espèces**, lieux propres à chaque genre de discours, et partir des **éléments**, les lieux communs. Les livres I et II sont en grande partie un catalogue d'espèces (ce qui est bon, juste, beau, avec les passions et les caractères) : l'espèce donne d'avance l'essentiel de l'argument, et la moitié de la vérification de ce qui est admis est déjà faite ; il ne reste qu'à contrôler le cas particulier. Les deux chapitres de lieux « universels » de II, 23-24 jouent le rôle des lieux communs des *Topiques* : on ne peut pas énumérer les lieux propres de tout problème, et cette liste prend le relais pour ce qui reste.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le même lieu, deux traités", t: "Les *Topiques* (II, 8) et la *Rhétorique* (II, 23) donnent le même lieu des **contraires** : on examine si le contraire appartient au contraire ; s'il lui appartient, on établit ; sinon, on détruit. Exemple d'Aristote : être tempérant est bon, car être intempérant est nuisible." },
            { titre: "Le lieu contracté en espèce", t: "Resserré sur l'attribut « bon », ce lieu devient l'espèce « ce dont le contraire est un mal est un bien » (I, 6). On n'applique plus la relation logique générale, mais la relation avec le **bien**, le **préférable**, l'**utile**, le **juste**, le **beau**." },
            { titre: "Le grand et le petit, le plus et le moins", t: "« Le grand et le petit » est une **espèce commune** à tous les genres de discours, utile pour amplifier ou diminuer (II, 18). « Le plus et le moins » est un **lieu commun** logique (I, 2 ; II, 23). Aristote dit qu'amplifier et diminuer ne sont pas des éléments (II, 26) : il ne nie pas que les espèces soient des lieux, il avertit de ne pas confondre les deux." },
          ],
        },
        {
          b: "ex",
          titre: "la paix, pas à pas",
          t: [
            "**Problème** : la paix est-elle le plus grand bien ? **Lieu** : les contraires, resserré en espèce du bien.",
            "On vérifie parmi les opinions admises que le plus grand bien et la paix ont des contraires : le plus grand mal et la guerre.",
            "On vérifie que le contraire appartient au contraire : la guerre est le plus grand mal.",
            "On conclut : la paix est le plus grand bien. Même schéma : la sincérité est un grand bien, puisque l'hypocrisie est un grand mal.",
          ],
        },
        {
          b: "ex",
          titre: "le beau par le honteux",
          t: "Pour le **beau**, Aristote donne une espèce du même type : sont beaux les actes dont le contraire inspire de la honte, car c'est le laid, en paroles, en actes ou en intentions, dont on a honte (I, 9). On l'emploie surtout à l'éloge. Est-il beau de porter secours à un blessé sur la route ? Il suffit de se demander si le contraire, le laisser sans secours, inspire de la honte : oui ; l'acte est donc beau.",
        },
        {
          b: "ex",
          titre: "détruire avec la même espèce : faut-il toujours pardonner ?",
          t: [
            "L'espèce « ce dont le contraire est un mal est un bien » (I, 6) sert aussi à **détruire**. Thèse : « il est bon de pardonner », prise comme universelle (toujours, quoi qu'il arrive).",
            "On cherche le contraire : **punir**. Est-ce un mal ? Pas toujours : punir l'auteur d'un crime grave est juste, donc bon.",
            "Le contraire n'étant pas un mal, l'espèce ne permet pas d'établir la thèse ; et le lieu des contraires, qui demande que le contraire appartienne au contraire, la fait tomber : pardonner n'est pas bon **en toute circonstance**.",
            "Pour sauver la thèse, il faut la restreindre (pardonner une offense légère, pardonner à qui se repent) : c'est le *distinguo* de « Réfuter et répondre aux objections ». Aristote ouvre d'ailleurs ce catalogue par une définition du bien (I, 6) : ce qu'on choisit pour lui-même, ce vers quoi tendent tous les êtres.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Si le contraire est possible…", t: "Si l'un de deux contraires peut être, l'autre le peut aussi (II, 19). « S'il est possible de fermer ce service, il est possible de le rouvrir. »" },
            { titre: "Si le semblable est possible…", t: "Si une chose est possible, son semblable l'est aussi. « Ce village a pu se doter d'une crèche : le village voisin, comparable, le peut aussi. »" },
            { titre: "Si le plus difficile est possible…", t: "Si le plus difficile est possible, le plus facile l'est aussi. « Nous avons su rénover une gare entière : nous saurons rénover cette école. »" },
          ],
        },
        {
          b: "rem",
          titre: "des genres aux attributs : les lieux propres",
          t: "Chaque genre de discours vise un attribut (l'utile, le beau, le juste) et possède donc ses **lieux propres**, comme les *Topiques* ont leurs lieux propres à chaque modalité d'attribution (accident, genre, propre, définition). La différence : ici, la conclusion est matériellement déterminée (utile, beau ou juste) ; là, elle ne l'est que par la modalité. Les espèces de chaque attribut s'ordonnent d'ailleurs en partant de la définition de l'attribut, puis des aspects moins essentiels. On ne confondra pas ces lieux propres délibératifs avec les lieux dialectiques du préférable : le lieu dialectique est universel, le lieu rhétorique porte sur l'action singulière. Pelletier critique ainsi la lecture de De Pater et de Thionville, qui tiennent à tort les lieux des modalités pour des lieux communs ou fondent toute division des lieux sur elles.",
        },
        {
          b: "histoire",
          titre: "Perelman renonce aux lieux d'Aristote",
          t: "Dans son *Traité*, Perelman laisse de côté la classification d'Aristote pour ne pas lier son point de vue à une métaphysique particulière ; Pelletier objecte que les lieux sont des relations logiques, non des thèses métaphysiques. Eleonore Stump a de son côté noté que les listes de lieux varient avec l'inspiration de chaque logicien. Pour aller plus loin sur l'invention et les lieux rhétoriques : Cicéron (*De l'invention*, *Topiques*), Quintilien (*Institution oratoire*, V, 10), Edward Grimaldi (« The Aristotelian Topics », 1958, puis *Studies in the Philosophy of Aristotle's Rhetoric*, 1972), Eugene King (« Aristotle's Theory of Topos », 1950) et Ambroise Gardeil (*La notion de lieu théologique*, 1908), qui transpose la méthode des lieux en théologie.",
        },
      ],
    },
    {
      id: "art",
      titre: "Les cinq parties de l'art et les parties du discours",
      blocs: [
        {
          b: "p",
          t: "Les rhéteurs latins organisent l'art autour de **cinq tâches** de l'orateur. On les trouve dans la *Rhétorique à Hérennius* (vers 85 avant notre ère, d'auteur inconnu ; I, 2, 3), dans le *De l'invention* de Cicéron (I, 7, 9), puis dans l'*Institution oratoire* de Quintilien (fin du Iᵉʳ siècle de notre ère ; III, 3). Aristote traite explicitement l'invention, le style et l'ordre ; la mémoire est un apport latin.",
        },
        {
          b: "rem",
          titre: "ce qu'Aristote traite, et ce qu'il laisse",
          t: "Aristote traite l'invention (les preuves et les lieux, aux livres I et II), puis, au livre III, le style et l'ordre des parties du discours. Au début de ce livre (III, 1, 1403b), il distingue trois objets : ce qui rend le discours croyable, l'expression, et l'**action** (la voix, le jeu), dont il note qu'elle a beaucoup de force mais qu'on n'en a pas encore fait la théorie ; il ne la fait guère lui-même. La **mémoire** est un apport latin. Remarque : Aristote range la disposition parmi les nécessités du dialecticien lui-même (voir « Le jeu dialectique : questionneur et répondant »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Invention (inventio)", t: "**Trouver** ce qu'on dira : l'état de cause, les arguments, les lieux, les preuves." },
            { titre: "2. Disposition (dispositio)", t: "**Ordonner** ce qu'on a trouvé : les parties du discours, l'ordre des arguments." },
            { titre: "3. Élocution (elocutio)", t: "**Mettre en mots** : choix des termes, figures, ton (style simple, moyen ou élevé)." },
            { titre: "4. Mémoire (memoria)", t: "**Retenir** le discours : les Latins pratiquent un art de la mémoire fondé sur des lieux et des images." },
            { titre: "5. Action (actio ou pronuntiatio)", t: "**Dire** : la voix, le geste, le regard." },
          ],
        },
        {
          b: "rem",
          titre: "les trois devoirs de l'orateur",
          t: "Cicéron assigne à l'orateur trois devoirs : **instruire** ou prouver (*docere*, *probare*), **plaire** ou gagner la bienveillance (*delectare*, *conciliare*), **émouvoir** (*movere*, *flectere*). On les rapproche, à peu près, du logos, de l'ethos et du pathos d'Aristote.",
        },
        {
          b: "h",
          t: "Les parties du discours",
        },
        {
          b: "cartes",
          items: [
            { titre: "Exorde", t: "Entrée en matière : **capter l'attention**, rendre l'auditeur **bienveillant** et **attentif** (la *captatio benevolentiae*), annoncer le sujet." },
            { titre: "Narration", t: "**Exposé des faits** utiles à la cause : clair, bref, vraisemblable. Il peut manquer dans un discours délibératif, où l'on traite d'un futur." },
            { titre: "Confirmation", t: "Les **preuves** de sa thèse. C'est le cœur du discours." },
            { titre: "Réfutation", t: "Réponse aux **arguments adverses**, avant ou après la confirmation selon le cas." },
            { titre: "Péroraison", t: "Conclusion : **récapituler** et **émouvoir**, rendre l'auditeur favorable. Aristote la voit comme un moment pour rappeler, amplifier et toucher." },
          ],
        },
        {
          b: "p",
          t: "Les manuels diffèrent : Aristote, plus sobre, ne retient que l'exposé de la thèse et la preuve comme parties nécessaires, avec l'exorde et l'épilogue ; Cicéron ajoute la **partition** (annonce du plan). La liste ci-dessus est la plus courante. Quintilien rapporte une règle d'ordre : placer les arguments **les plus forts** au début et à la fin, et les plus faibles au milieu (l'ordre dit « nestorien » ou « homérique », voir « Construire un argument »).",
        },
        {
          b: "ex",
          titre: "un discours bref, annoté",
          t: [
            "Motion : « La ville devrait planter plus d'arbres. »",
            "**Exorde** : « Vous avez tous marché cet été sur un trottoir brûlant. Je vous parle de la ville que nous voulons léguer. »",
            "**Narration** : « En dix ans, la ville a perdu quatre cents arbres ; deux étés sur trois ont dépassé trente-cinq degrés. »",
            "**Confirmation** : « Premier argument, la santé : l'ombre abaisse la température de rue. Deuxième argument, le coût : un arbre planté vaut moins qu'une climatisation d'école. »",
            "**Réfutation** : « On me dira que les racines abîment les trottoirs. Les services techniques savent les contenir depuis longtemps. »",
            "**Péroraison** : « Ces quatre cents arbres, il est encore temps de les remplacer. Je vous demande de voter pour qu'un enfant puisse, un jour d'été, marcher à l'ombre. »",
          ],
        },
      ],
    },
    {
      id: "nouvelle",
      titre: "La nouvelle rhétorique de Perelman",
      blocs: [
        {
          b: "histoire",
          titre: "le Traité de l'argumentation (1958)",
          t: "Chaïm Perelman (1912-1984), philosophe du droit à Bruxelles, et Lucie Olbrechts-Tyteca (1899-1987) publient en 1958 le *Traité de l'argumentation. La nouvelle rhétorique*. Contre l'idée que seules les mathématiques et les sciences empiriques relèvent de la raison, ils montrent que le droit, la morale et la philosophie disposent d'une **logique propre**, qui n'est pas la déduction. Ils reprennent Aristote (dialectique et rhétorique) pour l'étendre aux textes écrits et aux discours philosophiques. Le *Traité* est réédité à Bruxelles en 1976, et Perelman prolonge sa réflexion dans *Le Champ de l'argumentation* (1970) et *L'Empire rhétorique. Rhétorique et argumentation* (1977).",
        },
        {
          b: "def",
          titre: "auditoire",
          t: "Tout discours s'adresse à un **auditoire**, c'est-à-dire, selon la formule du Traité, à l'ensemble de ceux que l'orateur veut influencer par son argumentation. On y distingue l'**auditoire particulier** (un public précis : des juges, des électeurs, un interlocuteur) et l'**auditoire universel**, qui est l'humanité raisonnable, telle que **l'orateur se la représente**. Perelman en fait un critère : une argumentation qui prétend valoir pour tout être de raison **convainc** ; celle qui ne vaut que pour un auditoire particulier **persuade**. La frontière tient à l'intention de l'orateur et reste mouvante.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Perelman : le critère est l'auditoire", t: "Convaincre vise un **auditoire universel**, persuader un **auditoire particulier**." },
            { titre: "Habermas et Panis : le critère est la rationalité des arguments", t: "**Convaincre**, c'est obtenir l'accord par de bons arguments ; **persuader**, c'est obtenir l'adhésion **sans argument**, ou avec des arguments non rationnels." },
            { titre: "Blanché : deux fonctions d'une démonstration", t: "Ce qui relève de l'organisation rigoureuse est sa **fonction logique** (la déduction) ; ce qui relève de l'adhésion du destinataire, sa **fonction persuasive** (la dialectique). Panis juge « **convaincante** » plus exact : on convainc par des raisons, on persuade par tout moyen. Le partage de Wolff est dans « La structure d'un argument »." },
          ],
        },
        {
          b: "rem",
          titre: "le dialogue critique et le dialogue dialectique selon Perelman",
          t: "Perelman (*Traité*, pp. 28-29) distingue le **dialogue critique**, qui éprouve une thèse en montrant son incompatibilité avec d'autres thèses que son auteur admet (cohérence interne : un examen formel, qu'on peut mener seul), et le **dialogue dialectique**, où les interlocuteurs cherchent à s'accorder sur ce qui est vrai ou le plus assuré (un accord matériel). Pelletier juge que cette opposition entre le formel et le matériel ne recoupe pas celle d'Aristote entre l'examen **investigatoire** et l'examen **probatoire** (*Réfutations sophistiques*, 2) : c'est un désaccord d'interprétation, à signaler plutôt qu'à trancher ici.",
        },
        {
          b: "def",
          titre: "accord préalable",
          t: "On n'argumente que **à partir de** ce que l'auditoire **admet déjà**. Les objets d'accord sont de deux sortes : ceux qui touchent le **réel** (les **faits**, les **vérités**, les **présomptions**) et ceux qui touchent le **préférable** (les **valeurs**, les **hiérarchies de valeurs**, les **lieux**, c'est-à-dire des prémisses très générales, par exemple que le durable vaut mieux que l'éphémère). Le choix des données, leur présentation et leur mise en avant créent une **présence** : ce qu'on met sous les yeux de l'auditoire pèse plus que ce qu'on laisse dans l'ombre.",
        },
        {
          b: "p",
          t: "Ce point a des conséquences pratiques. Un argument que ton auditoire **rejette** ne l'atteint pas, quelle que soit sa solidité logique : il faut le reformuler ou le fonder sur un accord déjà acquis. La demande de **prémisses concédées** (musallamāt) dans le jadal arabe repose sur la même idée (voir le chapitre « Les cinq arts »). Et « partir de ce qui est commun » (29:46, cité dans « Débattre : l'art de la controverse ») en est l'application.",
        },
        {
          b: "p",
          t: "Le cas limite est l'auditoire universel poussé à bout. **Argument** de Wolff :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'élève, supposé ne rien croire, ne donne son accord qu'à l'**indéniable**.",
            "Le maître ne peut donc sauter **aucun maillon**, même évident pour une foule.",
            "**Donc** la démonstration scientifique est formalisée : elle s'adresse à un auditoire sans croyances, ce que Perelman nomme l'auditoire universel.",
          ],
        },
        {
          b: "h",
          t: "Les techniques de liaison",
        },
        {
          b: "p",
          t: "Pour relier des prémisses acceptées à la thèse, Perelman et Olbrechts-Tyteca recensent des **techniques de liaison** (associer), en trois familles, auxquelles s'ajoute la **dissociation** (séparer). Rappel des trois familles : les arguments **quasi logiques** (incompatibilité, règle de justice, transitivité…) imitent le raisonnement formel sans en avoir la validité, car tout y repose sur des prémisses à discuter ; les arguments **fondés sur la structure du réel** s'appuient sur des liens admis, de **succession** (cause et effet, argument pragmatique) ou de **coexistence** (la personne et ses actes, l'autorité) ; les arguments qui **fondent la structure du réel** créent la règle ou le lien : l'**exemple** fonde une règle, l'**illustration** appuie une règle déjà admise, le **modèle** invite à imiter, l'**analogie** (« A est à B ce que C est à D ») éclaire un **thème** par un **phore**. Ce catalogue est développé, avec des exemples et les questions critiques de chaque argument, dans « Les schémas d'argumentation, un par un » (sections « Les arguments quasi logiques de Perelman » et « Ressemblance, cas et étiquettes ») : on ne le répète pas. Reste ici la technique propre à Perelman, qui n'est pas un schéma : la dissociation.",
        },
        {
          b: "def",
          titre: "dissociation des notions",
          t: "Quand une liaison gêne, on la **rompt** en **scindant une notion** en deux : un terme I (l'apparent, le moindre) et un terme II (le réel, le valorisé), le second servant de **règle** pour juger le premier. Le modèle est le couple **apparence / réalité** : « ce n'est pas du courage, c'est de la témérité ». Autres couples : opinion et science, la lettre et l'esprit, le moyen et la fin. Le geste diffère du simple *distinguo* du chapitre « Réfuter et répondre aux objections » : on **hiérarchise** les deux sens.",
        },
        {
          b: "histoire",
          titre: "Grize : l'argumentation comme schématisation",
          t: "Jean-Blaise Grize (logicien et philosophe suisse, 1922-2013 ; *De la logique à l'argumentation*, 1982 ; *Logique et langage*, 1990 ; *Logique naturelle et communications*, 1996) appelle **logique naturelle** l'étude des opérations par lesquelles le discours ordinaire construit une représentation. Pour lui, argumenter, c'est **schématiser** : élaborer par la langue un **micro-univers**, une version choisie du réel, que A présente à B dans l'intention d'obtenir un certain effet sur lui. La démarche est large : elle vise à intervenir sur l'opinion, l'attitude, voire le comportement, et identifie presque l'activité argumentative à l'activité discursive. Contraste avec la logique formelle, qui ne s'occupe pas de ce micro-univers et ne retient que la forme.",
        },
      ],
    },
    {
      id: "langue",
      titre: "L'argumentation dans la langue",
      blocs: [
        {
          b: "p",
          t: "Oswald Ducrot et Jean-Claude Anscombre soutiennent, dans *L'argumentation dans la langue* (1983), que **la langue elle-même** donne des instructions sur le sens à tirer d'un énoncé. Un mot ne se contente pas de décrire : il **oriente** vers une conclusion. À partir des années 1990, Ducrot et Marion Carel prolongent cette idée par la théorie des **blocs sémantiques**.",
        },
        {
          b: "def",
          titre: "argumentation rhétorique et argumentation linguistique",
          t: "Ducrot oppose deux sens du mot. L'**argumentation rhétorique** est l'activité verbale visant à faire croire quelque chose à quelqu'un. L'**argumentation linguistique** est le simple enchaînement de deux segments de discours, A (l'**argument**) et C (la **conclusion**), reliés, explicitement ou non, par un connecteur du type *donc*, *alors*, *par conséquent* : on la note « A donc C ». Ce second sens écarte volontairement toute idée de but. « Il est tard, donc dépêche-toi » est un enchaînement ; « Il est tard, mais on peut finir » en est un autre, où le connecteur change l'orientation.",
        },
        {
          b: "def",
          titre: "orientation argumentative",
          t: "L'**orientation argumentative** d'un énoncé est l'ensemble des **conclusions** vers lesquelles il pousse. « Il est déjà huit heures » oriente vers « dépêchons-nous » ; « Il n'est que huit heures » oriente vers « nous avons le temps » : l'information est la même, l'orientation est inverse. Deux énoncés de **même orientation** appartiennent à la même **classe argumentative**.",
        },
        {
          b: "p",
          t: "Ducrot en tire une thèse sur le **sens**, qu'on appelle l'**argumentativisme du sens** : l'orientation de A vers C fait partie du sens même de A. Elle s'oppose à la conception **justificatoire** usuelle, et la ruine, selon lui. **Argument** en trois temps :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Conception usuelle : A **justifie** C, donc on peut évaluer A indépendamment de C.",
            "Thèse de Ducrot : l'orientation de A vers C est constitutive du sens de A (« Il est déjà huit heures » ne dit pas seulement l'heure, il pousse à se dépêcher).",
            "**Donc** on ne peut pas juger A en soi, puis le « relier » à C : la justification est une **illusion**, et le sens des énoncés se définit par les enchaînements argumentatifs possibles.",
          ],
        },
        {
          b: "rem",
          t: "C'est une **théorie sémantique** (fonder la signification des énoncés sur les enchaînements argumentatifs), non une théorie de la persuasion. Elle est reçue de façon ambivalente : l'orientation argumentative et l'analyse des connecteurs (mais, donc, pourtant, d'ailleurs) sont très reprises, ses implications générales sont critiquées.",
        },
        {
          b: "def",
          titre: "échelle argumentative",
          t: "Dans une classe argumentative, les arguments sont **ordonnés par force** : « Il fait 20 degrés » < « Il fait 25 degrés » < « Il fait 30 degrés » pour la conclusion « on peut se baigner ». Si un énoncé est un argument pour une conclusion, tout énoncé **plus fort** de l'échelle l'est aussi. **La négation retourne l'orientation** : « Il ne fait pas 25 degrés » oriente vers « on ne peut pas se baigner » ; et **l'échelle se renverse** : ne pas atteindre 20 est un argument **plus fort** contre la baignade que ne pas atteindre 25.",
        },
        {
          b: "h",
          t: "Les connecteurs",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mais", t: "« p mais q » : p oriente vers une conclusion r, q vers la conclusion contraire, et **q l'emporte**. « Il fait beau, mais j'ai du travail » conduit à ne pas sortir ; « J'ai du travail, mais il fait beau » conduit à sortir. Les deux phrases disent les mêmes choses, dans un autre ordre : l'orientation diffère. Le connecteur n'est donc pas une simple conjonction." },
            { titre: "Pourtant", t: "« p ; pourtant q » : p laisse attendre une certaine conclusion, et q va **contre** cette attente. « Il a révisé ; pourtant il a échoué »." },
            { titre: "Même", t: "« même X » présente X comme l'argument **le plus fort** de la classe, et suppose que d'autres moins forts sont acquis. « Tout le monde est venu, même le directeur » : sa présence est la plus inattendue, donc la plus probante pour « la fête est réussie »." },
            { titre: "D'ailleurs", t: "Il **ajoute** un argument de **même orientation**, présenté comme un renfort venu en plus. « Je n'y vais pas : il pleut, et d'ailleurs je suis fatigué. » Souvent, l'argument ajouté est précisément la raison qui compte." },
            { titre: "Puisque", t: "Il présente la raison comme **déjà admise** par l'interlocuteur : « Puisque tu l'as promis… ». C'est un appel à l'accord préalable de Perelman." },
            { titre: "Peu et un peu", t: "« Il reste **un peu** de café » invite à en servir ; « il reste **peu** de café » invite à s'en priver. Même quantité, orientations opposées." },
          ],
        },
        {
          b: "rem",
          titre: "à quoi ça sert dans un débat",
          t: "Lis les connecteurs de l'adversaire comme des **indications de route** : après un « mais », c'est le **vrai message** qui arrive ; un « même » désigne l'argument qu'il tient pour le plus fort ; un « d'ailleurs » signale souvent la raison réelle. Et, côté orateur, choisis l'ordre : « Cher, mais utile » ne dit pas la même chose que « Utile, mais cher ». On attaquera de préférence l'énoncé qui porte l'orientation.",
        },
        {
          b: "rem",
          titre: "une thèse discutée",
          t: "La thèse **radicale** de Ducrot (tout sens est argumentatif) est contestée, notamment par Plantin : elle fait de l'argumentation un trait de tout énoncé. On l'appelle **argumentativisme généralisé** (voir aussi « La structure d'un argument »), et son défaut est méthodologique : si tout énoncé argumente du seul fait qu'il signifie, le mot ne distingue plus rien, et l'on ne peut plus opposer un discours argumentatif à un discours qui ne l'est pas. On retient ici la partie incontestable : la **valeur argumentative** de certains mots est une partie de leur sens.",
        },
      ],
    },
    {
      id: "manipulation",
      titre: "Persuader sans manipuler",
      blocs: [
        {
          b: "p",
          t: "Savoir persuader donne du pouvoir, donc une responsabilité. Aristote lui-même pose la limite : au début de la *Rhétorique*, il critique les auteurs de manuels qui ne traitent que des passions des juges, car il est **mauvais de fausser le juge** en le poussant à la colère, à l'envie ou à la pitié. Le pathos n'est pas condamné ; c'est son **détournement** qui l'est.",
        },
        {
          b: "def",
          titre: "manipulation",
          t: "Une influence est **manipulatrice** quand elle **contourne le jugement** de l'autre : elle cache son but ou ses moyens, trompe sur les faits, exploite un biais, et **ne résisterait pas** si l'autre la voyait. Elle s'oppose à la persuasion légitime, qui s'adresse à la raison de l'auditeur et le laisse libre de dire non.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Vérité des prémisses** : tes faits sont exacts, tes sources vérifiables (si tu rapportes, l'authenticité).",
            "**Pertinence de l'émotion** : elle correspond à la réalité de ce dont on parle. Évoquer la souffrance d'un malade pour plaider une politique de santé est pertinent ; agiter la peur d'un danger imaginaire ne l'est pas.",
            "**Transparence** : pourrais-tu avouer ta méthode à l'auditoire sans la ruiner ? Si non, c'est le signe d'une manipulation.",
            "**Respect de l'autonomie** : l'autre garde les moyens de vérifier, de demander des preuves, de refuser.",
            "**Réciprocité** : accepterais-tu qu'on te persuade de la même façon ?",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les leviers de Cialdini", t: "Robert Cialdini (*Influence*, 1984) a décrit six leviers de l'influence : **réciprocité**, **engagement et cohérence**, **preuve sociale**, **sympathie**, **autorité**, **rareté**. Chacun peut être honnête (une autorité réelle, une rareté réelle) ou exploité (une fausse autorité, une rareté inventée). On teste avec la transparence." },
            { titre: "Le cadrage", t: "Une même information peut être présentée de façons différentes. Tversky et Kahneman (1981) ont montré que des choix entre traitements changent selon qu'on annonce des personnes qui seront **sauvées** ou des personnes qui **mourront**, à données égales. Présenter sous un jour, c'est légitime ; cacher qu'on le fait, non." },
            { titre: "La définition persuasive", t: "Charles Stevenson (*Ethics and Language*, 1944) appelle ainsi une définition qui garde la charge émotive d'un mot en changeant sa portée : on rebaptise pour faire approuver ou condamner. Elle rejoint la dissociation de Perelman." },
          ],
        },
        {
          b: "ex",
          titre: "même appel, deux usages",
          t: [
            "**Honnête** : « Voici un chiffre vérifiable : trois urgences ont fermé en dix ans. Je comprends que cela vous inquiète. Voici d'où il vient. »",
            "**Manipulateur** : « Tout le monde sait qu'ils veulent fermer vos urgences. N'attendez pas : signez maintenant. » Le fait est absent, l'urgence inventée, la possibilité de vérifier supprimée.",
          ],
        },
        {
          b: "piege",
          titre: "croire qu'on ne manipule pas parce qu'on est sincère",
          t: "On peut manipuler de bonne foi, par un cadrage trop favorable ou un choix de faits partiel (voir les sophismes de la cueillette de cerises dans « Les sophismes : les reconnaître, y répondre »). Le critère est le **respect de l'autre** et la **transparence de la méthode**, pas ton intention seule.",
        },
      ],
    },
    {
      id: "figures",
      titre: "Les figures qui argumentent",
      blocs: [
        {
          b: "p",
          t: "Les figures ne sont pas seulement des ornements. Perelman et Olbrechts-Tyteca disent qu'une figure est **argumentative** quand elle produit un **changement de perspective** qui oriente le jugement, et qu'elle reste un simple ornement quand l'auditoire la reçoit comme tel. Voici quelques figures qui font un travail d'argument.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La question rhétorique", t: "Une question dont la réponse est posée comme évidente : « Qui peut sérieusement nier que… ? » Elle **extorque** un accord sans l'argumenter. **Parade** : y répondre, calmement, en donnant la réponse qu'elle croit exclue." },
            { titre: "La prétérition", t: "On dit une chose en prétendant ne pas la dire : « Je ne parlerai pas de son échec de l'an dernier. » **Parade** : la nommer comme un coup, sans s'y enfermer." },
            { titre: "La concession", t: "Accorder un point pour mieux reprendre : « Certes, le projet est coûteux ; mais… ». Elle montre l'**équité** de l'orateur (ethos) et désarme une objection. C'est l'emploi de « mais » vu plus haut." },
            { titre: "La prolepse (anticipation)", t: "Nommer l'objection avant l'adversaire et y répondre : « On me dira que… ». Elle prend l'initiative, c'est la forme rhétorique de la réfutation anticipée." },
            { titre: "L'antithèse", t: "Opposer deux termes dans une même phrase : « Ce n'est pas l'argent qui manque, c'est la volonté. » Elle fixe le choix en deux pôles." },
            { titre: "La gradation", t: "Une série d'énoncés de force croissante : « Il a menti, il a triché, il a ruiné des familles. » Elle utilise l'échelle argumentative." },
            { titre: "La litote", t: "Dire moins pour faire entendre plus : « Ce n'est pas un mauvais projet. » Elle suppose que l'auditoire rétablisse la force." },
            { titre: "La métaphore", t: "Une analogie condensée : « Un procès-fleuve. » Elle impose un cadre (le fleuve : un flux irrésistible) et peut fonder un argument sans le dire." },
          ],
        },
        {
          b: "rem",
          titre: "juger une figure",
          t: "Une figure est bonne quand elle **sert** un argument qu'on pourrait énoncer à découvert. Elle est suspecte quand elle remplace l'argument : la question rhétorique qui prend la place d'une preuve, la métaphore qu'on ne peut contester sans passer pour naïf. Demande-toi : « Si je dis la même chose sans figure, est-ce encore convaincant ? »",
        },
      ],
    },
    {
      id: "pensee",
      titre: "Penser, c'est aussi argumenter : prolongements",
      blocs: [
        {
          b: "rem",
          titre: "l'effet rhétorique d'un exposé par positions successives",
          t: "Présenter sa thèse comme l'aboutissement d'une série de positions rivales, celles des grands auteurs, a deux effets qui relèvent de la rhétorique, indépendamment de la solidité de la comparaison. L'**autorité par filiation** : on se range au terme d'une lignée et l'on s'attribue son autorité. Le **suspense** : la tension entre les positions rivales retient l'attention. Selon Panis, ces effets renforcent, voire suppléent, l'argumentation hypothético-déductive. Ne les confonds pas avec la fonction probative de la comparaison, qui est étudiée dans « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "histoire",
          titre: "contre la réduction de la raison à la déduction",
          t: "L'idée que la raison se réduit à la déduction a été critiquée de plusieurs côtés : Hegel dans la préface de la *Phénoménologie de l'esprit* (1807), Karl-Otto Apel dans son éthique de la discussion, Perelman dans *L'Empire rhétorique* (1977). Dans la même veine, on a vu dans la pensée un **dialogue intérieur** : Platon la définit comme un dialogue de l'âme avec elle-même (*Théétète* 189e-190a ; *Sophiste* 263e), ce qui rejoint le registre « monogéré » de « La structure d'un argument », où une seule voix gère le discours et le contre-discours. John Dewey (*Comment nous pensons*, 1910 ; *Logique. La théorie de l'enquête*, 1938) la décrit comme une **enquête** : peser, délibérer, écarter les alternatives, jusqu'à celle qui reçoit un fondement positif. Dans les deux images, penser, c'est confronter, non seulement déduire.",
        },
      ],
    },
    {
      id: "khitaba",
      titre: "La khaṭāba dans la tradition arabe, et Ibn Rushd",
      blocs: [
        {
          b: "p",
          t: "La rhétorique arabe se présente sous **deux traditions** qu'il faut distinguer. La première prolonge Aristote : la **khaṭāba** (on trouve aussi la graphie khiṭāba ; on écrit khaṭāba, comme dans le chapitre « Les cinq arts ») fait partie de la **logique**. La seconde est littéraire : la **balāgha**, l'art de l'éloquence.",
        },
        {
          b: "histoire",
          titre: "la khaṭāba logique",
          t: "Dans la tradition qui passe par Alexandrie et Bagdad, la *Rhétorique* et la *Poétique* d'Aristote sont **rattachées à l'Organon** : on les compte parmi les arts du raisonnement. Al-Fārābī consacre des écrits à la khaṭāba, Ibn Sīnā en fait une partie de la logique du *Shifāʾ*, Ibn Rushd rédige un commentaire moyen de la *Rhétorique*. Pour les prémisses de cet art (maqbūlāt et maẓnūnāt) et son but, l'iqnāʿ, on renvoie au chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) », sans le répéter. Le **qiyās khaṭābī** est l'enthymème, et le **tamthīl** est rapproché de l'exemple.",
        },
        {
          b: "rem",
          titre: "l'utilité de l'art, selon le Mirqāt",
          t: "Le manuel de logique *al-Mirqāt* (Faḍl Imām al-Khayrābādī) souligne l'utilité de cet art, qu'il juge immense : il sert à **ordonner les affaires de ce monde** et à **faire accepter les règles religieuses** qui concernent l'au-delà, en les rendant désirables ou à éviter. Les anciens sages s'en sont servis dans leurs prêches à l'adresse de la foule. Les prémisses doivent donc être de celles que l'auditoire reçoit et qui servent le but du discours, c'est-à-dire qui profitent au prédicateur.",
        },
        {
          b: "histoire",
          titre: "la balāgha",
          t: "L'autre tradition naît de l'étude de la langue et de la littérature. Al-Jāḥiẓ (m. 255/868) compose *al-Bayān wa-l-tabyīn*, sur l'éloquence et les orateurs. ʿAbd al-Qāhir al-Jurjānī (XIᵉ siècle) étudie la construction des phrases dans les *Dalāʾil al-iʿjāz*, et al-Sakkākī (m. 626/1229) systématise, dans le *Miftāḥ al-ʿulūm*, les sciences des **maʿānī** et du **bayān**, auxquelles la tradition ultérieure joint le **badīʿ**. Ces disciplines étudient l'adaptation de la parole à la situation et les figures. Elles ressemblent à l'élocution des Latins, sans être la même chose que la rhétorique aristotélicienne.",
        },
        {
          b: "h",
          t: "La lecture d'Ibn Rushd de 16:125",
        },
        {
          b: "p",
          t: "Dans le *Faṣl al-maqāl* (« Discours décisif », vers 1179-1180), Ibn Rushd cite 16:125 : « Appelle au chemin de ton Seigneur par la sagesse (*bi-l-ḥikma*) et la belle exhortation (*al-mawʿiẓa al-ḥasana*), et discute avec eux de la manière la plus belle (*jādilhum bi-llatī hiya aḥsan*) » (le texte arabe est donné dans le chapitre « Débattre : l'art de la controverse »). Il y lit **trois méthodes**, qui répondent à **trois catégories d'âmes** et aux **trois manières d'assentiment**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La sagesse : le burhān", t: "La **démonstration**, pour ceux qui sont capables de preuves certaines : l'élite savante." },
            { titre: "La belle exhortation : la khaṭāba", t: "La **rhétorique**, qui persuade par l'exemple, le propos reçu, l'émotion juste : le plus grand nombre." },
            { titre: "La discussion de la meilleure manière : le jadal", t: "La **dialectique**, qui argumente à partir de ce qui est admis, pour ceux qui n'acceptent pas la rhétorique seule et n'ont pas la démonstration." },
          ],
        },
        {
          b: "p",
          t: "D'après cette lecture, le Coran emploie les trois manières, et on doit adapter la méthode à l'interlocuteur, sous peine de le perdre : donner la démonstration à qui ne la suit pas, ou la rhétorique à qui exige la preuve. On retrouve l'**auditoire** de Perelman (partir de ce que l'interlocuteur admet) et la règle de **29:46** (partir de ce qui est commun).",
        },
        {
          b: "rem",
          titre: "une lecture parmi d'autres",
          t: "C'est une **lecture philosophique**, propre à Ibn Rushd. Les commentaires classiques lisent souvent la sagesse comme la révélation ou la preuve solide, l'exhortation comme le rappel, et le jadal comme la controverse courtoise. On cite parfois Fakhr al-Dīn al-Rāzī parmi ceux qui proposent une répartition voisine entre catégories de personnes. Retiens que la logique de l'argumentation y trouve un point d'ancrage dans le texte révélé, sans que cette lecture soit la seule possible.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : trois **genres** (délibératif, judiciaire, épidictique) ; trois **preuves** (ethos, pathos, logos) ; **enthymème** et **exemple** ; **lieux** communs et propres.",
            "Les Latins : **cinq tâches** (invention, disposition, élocution, mémoire, action) et **parties du discours** (exorde, narration, confirmation, réfutation, péroraison).",
            "Perelman : l'**auditoire** (particulier et universel), l'**accord préalable**, trois familles d'arguments (quasi logiques, fondés sur la structure du réel, qui la fondent) et la **dissociation**.",
            "Ducrot et Anscombre : la langue **oriente** ; mais, pourtant, même, d'ailleurs, puisque, peu et un peu ; les **échelles** se renversent par la négation.",
            "Persuader sans manipuler : vérité, pertinence de l'émotion, transparence, autonomie, réciprocité. Les figures argumentent quand on pourrait dire la même chose à découvert.",
            "La khaṭāba arabe prolonge Aristote dans l'Organon ; Ibn Rushd lit 16:125 comme burhān, khaṭāba et jadal, selon trois catégories de personnes.",
          ],
        },
      ],
    },
  ],
  exercices: ([
    // Niveau 1
    qcm("r1", 1, ["genres"], "Un discours pour accuser ou défendre quelqu'un devant des juges relève de quel genre ?", [
      o("Le délibératif.", "Il conseille ou déconseille une action devant une assemblée, en regardant le futur."),
      o("Le judiciaire.", "Il accuse ou défend, regarde le passé et se mesure au juste et à l'injuste.", true),
      o("L'épidictique.", "Il loue ou blâme devant des spectateurs, en regardant surtout le présent."),
    ]),
    qcm("r2", 1, ["preuves"], "Que désigne l'ethos chez Aristote ?", [
      o("L'émotion de l'auditoire.", "C'est le pathos."),
      o("Le caractère de l'orateur tel qu'il apparaît dans le discours.", "L'orateur est digne de confiance quand il paraît sage, honnête et bienveillant.", true),
      o("Le raisonnement du discours.", "C'est le logos."),
    ]),
    vf("r3", 1, ["preuves"], "Le pathos consiste à disposer l'auditoire dans un certain état affectif, parce que l'on ne juge pas de la même manière affligé ou joyeux.", true, "C'est la définition aristotélicienne du pathos : l'état de l'auditoire."),
    qcm("r4", 1, ["cinqparties"], "Quelle partie de l'art consiste à ordonner ce qu'on a trouvé ?", [
      o("L'invention.", "Elle consiste à trouver ce qu'on dira."),
      o("La disposition.", "Elle organise les parties du discours et l'ordre des arguments.", true),
      o("L'élocution.", "Elle met en mots (termes, figures, ton)."),
      o("La mémoire.", "Elle consiste à retenir le discours."),
    ]),
    qcm("r5", 1, ["discours"], "Quelle partie du discours cherche d'abord à rendre l'auditoire attentif et bienveillant ?", [
      o("L'exorde.", "C'est l'entrée en matière, avec la captatio benevolentiae.", true),
      o("La confirmation.", "Elle présente les preuves."),
      o("La péroraison.", "Elle conclut en récapitulant et en émouvant."),
    ]),
    vf("r6", 1, ["khitaba"], "Dans la tradition arabe issue d'Alexandrie et de Bagdad, la Rhétorique d'Aristote est rattachée à l'Organon, donc à la logique.", true, "La khaṭāba y est comptée parmi les arts du raisonnement, aux côtés de la démonstration, de la dialectique et de la poétique."),
    nb("r7", 1, ["cinqparties"], "Combien de parties (tâches) la tradition latine distingue-t-elle dans l'art de l'orateur ?", 5, "Cinq : invention, disposition, élocution, mémoire, action."),
    qcm("r41", 1, ["cadre", "genres"], "Dans la Rhétorique, quel couple de valeurs se rattache au genre délibératif ?", [
      o("Le juste et l'injuste.", "C'est le couple du genre judiciaire (accuser ou défendre)."),
      o("L'utile et le nuisible.", "On conseille ou on déconseille une action devant une assemblée en jugeant de son utilité.", true),
      o("Le beau et le laid.", "C'est le couple du genre épidictique (louer ou blâmer)."),
    ]),
    vf("r42", 1, ["atechnoi"], "Selon Aristote, les témoins, les contrats et les serments sont des preuves que l'orateur construit par son art.", false, "Ce sont des preuves extra-techniques : l'orateur les trouve toutes faites (Rhétorique I, 15) et les utilise ; les preuves techniques (ethos, pathos, logos) sont celles qu'il construit."),
    qcm("r43", 1, ["ducrot-sens"], "Qu'appelle Ducrot l'argumentation « linguistique » ?", [
      o("L'enchaînement de deux segments A et C reliés par un connecteur du type donc, alors, par conséquent, sans idée de but.", "C'est le sens volontairement dépouillé de toute visée : A est l'argument, C la conclusion.", true),
      o("L'activité verbale visant à faire croire quelque chose à quelqu'un.", "C'est l'argumentation rhétorique, l'autre sens du mot."),
      o("L'étude des langues naturelles par la logique formelle.", "Ce n'est pas la définition de Ducrot."),
    ]),
    qcm("r65", 1, ["preuves"], "Sur une affiche de dentifrice, on lit : « Recommandé par les dentistes. » À quelle preuve fait-on d'abord appel ?", [
      o("À l'ethos : on emprunte la confiance qu'inspirent des spécialistes.", "La phrase vise la crédibilité de la source, non une émotion ni une raison tirée du produit.", true),
      o("Au pathos.", "Aucune émotion n'est sollicitée ici : on invoque une compétence."),
      o("Au logos.", "On n'avance ni raison ni donnée sur le produit lui-même : on se réclame d'une autorité, sans dire laquelle."),
    ]),
    // Niveau 2
    qcm("r8", 2, ["genres"], "Un éloge funèbre relève de quel genre ?", [
      o("Le délibératif.", "Il ne conseille pas d'action."),
      o("L'épidictique.", "Il loue devant des spectateurs, en regardant le beau et l'honorable.", true),
      o("Le judiciaire.", "Il ne juge ni n'accuse."),
    ]),
    qcm("r9", 2, ["preuves"], "« Je suis médecin depuis vingt ans » : à quelle preuve appartient cette phrase ?", [
      o("Au logos.", "Elle n'avance pas de raisonnement."),
      o("Au pathos.", "Elle ne vise pas une émotion."),
      o("À l'ethos.", "Elle établit la compétence (sagesse pratique) de l'orateur.", true),
    ]),
    qcm("r10", 2, ["preuves"], "« Imaginez l'angoisse de ces parents devant la porte fermée » : de quelle preuve s'agit-il ?", [
      o("Du pathos.", "On cherche à faire éprouver crainte et compassion.", true),
      o("De l'ethos.", "Il ne s'agit pas de la crédibilité de l'orateur."),
      o("Du logos.", "Aucun raisonnement n'est avancé."),
    ]),
    qcm("r11", 2, ["enthymeme"], "« Elle a de la fièvre : elle est donc malade. » Que caractérise cet énoncé ?", [
      o("Un syllogisme complet à trois propositions.", "Il n'en a que deux explicites."),
      o("Un enthymème : une prémisse (« qui a de la fièvre est malade ») est sous-entendue.", "C'est le syllogisme rhétorique, qui compte sur l'auditoire pour fournir la prémisse manquante.", true),
      o("Un exemple.", "On ne passe pas d'un cas à un autre."),
    ]),
    qcm("r12", 2, ["connecteurs"], "« Il fait beau, mais j'ai du travail. » Vers quelle conclusion cet énoncé oriente-t-il ?", [
      o("Sortons.", "C'est la conclusion à laquelle conduit le premier membre, que « mais » écarte."),
      o("Je ne sors pas.", "Le segment qui suit « mais » l'emporte.", true),
      o("Il n'y a aucune orientation.", "Le « mais » donne bien une orientation, c'est sa fonction."),
    ]),
    vf("r13", 2, ["auditoire"], "Chez Perelman, l'auditoire universel est l'ensemble des personnes présentes dans la salle.", false, "Non : c'est l'humanité raisonnable, telle que l'orateur se la représente. Les personnes présentes forment l'auditoire particulier."),
    qcm("r14", 2, ["figures"], "« Je ne parlerai pas de son échec de l'an dernier. » Quelle figure est-ce ?", [
      o("La litote.", "Elle dit moins pour faire entendre plus."),
      o("La concession.", "Elle accorde un point à l'adversaire."),
      o("La prétérition.", "On dit la chose en prétendant ne pas la dire.", true),
    ]),
    vf("r15", 2, ["rushd"], "Selon la lecture d'Ibn Rushd, 16:125 distingue trois méthodes : la démonstration, la rhétorique et la dialectique.", true, "Il lit la sagesse comme le burhān, la belle exhortation comme la khaṭāba et la discussion de la meilleure manière comme le jadal."),
    qcm("r44", 2, ["pithanon", "lieux"], "Sur quel type d'objet porte surtout la rhétorique, par contraste avec la dialectique ?", [
      o("Sur des principes premiers, évidents par eux-mêmes.", "Ce sont les principes de la science, que ni l'une ni l'autre ne démontre."),
      o("Sur un singulier contingent : Callias a-t-il commis une injustice ? faut-il voter cette loi ?", "La rhétorique est la dialectique appliquée à une action particulière, d'où le recours à des règles d'expérience et à des facteurs affectifs.", true),
      o("Sur des questions générales comme « la justice est-elle un bien ? ».", "C'est l'objet ordinaire d'un problème dialectique."),
    ]),
    qcm("r45", 2, ["grize"], "Pour Jean-Blaise Grize, qu'est-ce qu'argumenter ?", [
      o("Schématiser : construire par la langue un micro-univers que A présente à B pour obtenir un effet sur lui.", "C'est sa définition, large : elle vise l'opinion, l'attitude, voire le comportement.", true),
      o("Déduire une conclusion de prémisses valides.", "C'est ce que fait la logique formelle, qui ne retient que la forme."),
      o("Démontrer devant un auditoire universel.", "C'est un trait de la distinction de Perelman, non la définition de Grize."),
    ]),
    qcm("r46", 2, ["lieuxrhet", "lieux"], "« Être tempérant est bon, car être intempérant est nuisible. » Quel lieu Aristote y reconnaît-il (Rhétorique II, 23) ?", [
      o("Les contraires : le contraire appartient au contraire.", "On examine si le contraire de l'attribut appartient au contraire du sujet, ce qui établit la thèse.", true),
      o("Le plus et le moins.", "Aucune comparaison de degrés n'est faite."),
      o("Le jugement antérieur.", "Aucune décision passée n'est citée."),
    ]),
    qcm("r66", 2, ["preuves"], "Une enfant veut un chien. Elle dit : (1) « J'ai nourri le poisson rouge tous les jours depuis un an » ; (2) « Regarde comme il est triste derrière la vitrine » ; (3) « Un chien fait marcher toute la famille, et marcher est bon pour la santé. » Quelles associations sont justes ?", [
      o("(1) est un ethos : elle montre qu'elle est fiable.", "Elle construit sa crédibilité : on peut lui confier un animal.", true),
      o("(2) est un pathos : elle veut faire éprouver de la pitié.", "La phrase décrit l'animal pour toucher, non pour prouver.", true),
      o("(3) est un logos : elle avance une raison tirée des conséquences.", "C'est un raisonnement par les conséquences, appuyé sur un fait admis.", true),
      o("(2) est un logos, puisqu'elle décrit un fait.", "Le fait est choisi pour émouvoir : sa fonction est le pathos, non la preuve."),
    ], true),
    // Niveau 3
    qcm("r16", 3, ["enthymeme"], "Aristote raisonne : Pisistrate et Théagène ont demandé une garde avant de devenir tyrans ; Denys en demande une ; donc Denys vise la tyrannie. Quel type de raisonnement est-ce ?", [
      o("Un exemple (paradeigma) : d'un cas particulier à un autre.", "C'est l'induction rhétorique, qui va du semblable au semblable sans règle générale énoncée.", true),
      o("Un syllogisme démonstratif.", "Il n'y a pas de prémisses certaines."),
      o("Un enthymème par signe nécessaire.", "Ce n'est pas un signe."),
    ]),
    qcm("r18", 3, ["accord"], "Dans les accords préalables de Perelman, où range-t-on les valeurs ?", [
      o("Parmi les objets d'accord concernant le réel, avec les faits.", "Les faits, vérités et présomptions touchent le réel."),
      o("Parmi les objets d'accord concernant le préférable, avec les hiérarchies et les lieux.", "Valeurs, hiérarchies de valeurs et lieux forment l'accord sur le préférable.", true),
      o("Parmi les techniques de dissociation.", "La dissociation est une technique, non un point de départ."),
    ]),
    qcm("r19", 3, ["quasi"], "« Tu as puni Léa pour son retard ; Maxime est arrivé aussi tard : punis-le de même. » À quelle famille appartient cet argument ?", [
      o("Quasi logique : règle de justice.", "Il demande de traiter de la même façon des cas de même catégorie.", true),
      o("Fondé sur la structure du réel.", "Il ne s'appuie pas sur une liaison de cause ou de coexistence."),
      o("Qui fonde la structure du réel.", "Il ne crée pas de règle nouvelle."),
    ]),
    qcm("r20", 3, ["reel"], "« Interdisons ce produit : voyez les accidents qu'il a causés. » Quel argument est-ce ?", [
      o("Pragmatique, fondé sur la structure du réel (succession).", "On juge la chose à ses conséquences.", true),
      o("Une analogie.", "Aucune relation de proportion n'est posée."),
      o("Une dissociation.", "Aucune notion n'est scindée."),
    ]),
    qcm("r21", 3, ["fondant"], "« Un parti sans programme est à la politique ce qu'un navire sans cap est à la mer. » Que reconnais-tu ?", [
      o("Une illustration.", "Une illustration appuie une règle déjà admise."),
      o("Une analogie, avec un thème et un phore.", "« A est à B ce que C est à D » : le thème est le rapport parti-politique, le phore le rapport navire-mer.", true),
      o("Un argument quasi logique.", "Il n'y a pas d'incompatibilité ni d'identité."),
    ]),
    qcm("r22", 3, ["dissociation"], "« Ce n'est pas du courage, c'est de la témérité. » Quelle technique ?", [
      o("La dissociation apparence/réalité.", "La notion de courage est scindée en un courage apparent (témérité) et un courage réel.", true),
      o("La règle de justice.", "Aucun cas semblable n'est comparé."),
      o("L'argument d'autorité.", "Aucune autorité n'est invoquée."),
    ]),
    qcm("r23", 3, ["connecteurs"], "« Tout le monde est venu, même le directeur. » Que fait « même » ?", [
      o("Il présente la venue du directeur comme l'argument le plus fort de la classe.", "« Même X » désigne l'élément le plus probant, supposant les autres acquis.", true),
      o("Il ajoute un argument secondaire.", "C'est le rôle de « d'ailleurs »."),
      o("Il inverse l'orientation.", "Il garde l'orientation et marque le sommet de l'échelle."),
    ]),
    qcm("r24", 3, ["echelles"], "« Il reste un peu de café » et « il reste peu de café » : que dire ?", [
      o("Les deux phrases ont la même orientation.", "Ce n'est pas le cas."),
      o("« Un peu » oriente vers la possibilité de servir, « peu » vers la restriction.", "Même quantité éventuelle, orientations opposées : c'est l'exemple classique de Ducrot.", true),
      o("« Peu » et « un peu » sont des synonymes.", "Leurs orientations diffèrent."),
    ]),
    qcm("r25", 3, ["discours"], "Quelle partie du discours expose les faits utiles à la cause ?", [
      o("La narration.", "Elle expose les faits en étant claire, brève, vraisemblable.", true),
      o("La réfutation.", "Elle répond aux arguments adverses."),
      o("L'exorde.", "Il ouvre le discours sans exposer les faits."),
    ]),
    vf("r26", 3, ["manipulation"], "Selon Aristote, il est légitime de pousser le juge à la colère ou à la pitié pour fausser son jugement.", false, "Au début de la Rhétorique, il critique les manuels qui ne traitent que des passions : il juge mauvais de fausser le juge."),
    vf("r47", 3, ["cadre", "genres"], "Dans les trois genres, l'auditoire n'est qu'un spectateur : seul le tribunal comprend un juge.", false, "L'auditoire juge dans les trois genres : le juge au tribunal, l'assemblée qui vote dans le délibératif, le spectateur qui apprécie l'éloge dans l'épidictique."),
    qcm("r49", 3, ["atechnoi"], "Pourquoi ne faut-il pas assimiler un témoin de la rhétorique grecque à un témoin d'enquête moderne ?", [
      o("Parce que son témoignage est un élément de discours, qui pèse par le nombre et le statut social des témoins et n'a de force que s'il est intégré au plaidoyer.", "Tout est dans le logos : le témoin répète souvent que ce que dit un plaideur est vrai, face à un discours adverse aux droits égaux.", true),
      o("Parce que les témoins grecs étaient toujours des esclaves.", "Ce sont les esclaves dont on tirait l'aveu par la torture ; les témoins étaient en général des citoyens."),
      o("Parce que les Grecs ne connaissaient pas la notion de témoignage.", "Ils la connaissaient, et en faisaient une preuve extra-technique."),
    ]),
    qcm("r50", 3, ["lieuxrhet", "lieux"], "« Nous avons su rénover une gare entière, bien plus difficile : nous saurons rénover cette école. » Quel lieu du possible est employé ?", [
      o("Si le plus difficile est possible, le plus facile l'est aussi.", "On passe d'un cas plus difficile, réussi, à un cas plus facile.", true),
      o("Si l'un de deux contraires peut être, l'autre le peut aussi.", "Aucun contraire n'est invoqué."),
      o("Si le semblable est possible, son semblable l'est aussi.", "Les deux projets ne sont pas présentés comme semblables, mais comme inégalement difficiles."),
    ]),
    vf("r51", 3, ["ducrot-sens"], "Pour Ducrot, l'orientation de A vers C est extérieure au sens de A : on peut donc évaluer A en soi, puis le relier à C.", false, "C'est la conception justificatoire usuelle, que Ducrot rejette : l'orientation vers C est constitutive du sens de A, d'où l'idée que la justification est une illusion."),
    qcm("r52", 3, ["lieuxrhet"], "Quelle différence y a-t-il entre « le grand et le petit » (II, 18) et « le plus et le moins » ?", [
      o("Le premier est une espèce commune à tous les genres de discours, utile pour amplifier ou diminuer ; le second est un lieu commun logique.", "Aristote dit qu'amplifier et diminuer ne sont pas des éléments : il ne faut pas confondre ces deux notions.", true),
      o("Ils désignent la même chose sous deux noms.", "L'un est une espèce, l'autre un lieu commun."),
      o("Le premier est un lieu propre du genre judiciaire seulement.", "C'est une espèce commune aux trois genres."),
    ]),
    vf("r53", 3, ["pithanon"], "Pour l'orateur, le critère est le pithanon, le croyable, plus éloigné de l'exigence rationnelle que l'endoxon de la dialectique.", true, "La rhétorique est la puissance de discerner, pour chaque cause, le croyable disponible ; la dialectique, celle de discerner l'endoxe où un problème peut se résoudre."),
    qcm("r54", 3, ["cinqparties"], "Laquelle des cinq tâches de l'orateur est un apport latin, qu'Aristote ne traite pas dans la Rhétorique ?", [
      o("La mémoire.", "Les Latins l'ajoutent, avec un art de la mémoire fondé sur des lieux et des images.", true),
      o("L'invention.", "Aristote la traite longuement : les preuves et les lieux occupent les livres I et II."),
      o("L'élocution (le style).", "Aristote la traite au livre III."),
    ]),
    vf("r67", 3, ["preuves", "manipulation"], "Toute preuve par le pathos est une manipulation.", false, "Le pathos est légitime quand l'émotion correspond à la réalité dont on parle (la souffrance réelle d'un malade dans un débat sur la santé). Il devient manipulation quand l'émotion est hors sujet ou fabriquée, ou qu'elle sert à contourner le jugement."),
    // Niveau 4
    qcm("r27", 4, ["auditoire", "accord"], "Selon Perelman, quelle est la différence entre convaincre et persuader ?", [
      o("Convaincre vise l'auditoire universel, persuader un auditoire particulier.", "L'argumentation qui prétend valoir pour tout être de raison convainc ; celle qui ne vaut que pour un public précis persuade.", true),
      o("Convaincre est plus rapide que persuader.", "Il n'est pas question de vitesse."),
      o("Persuader vise la raison et convaincre l'émotion.", "C'est l'inverse de la distinction habituelle chez Perelman."),
    ]),
    qcm("r28", 4, ["quasi", "reel"], "« Tu dis qu'il faut épargner l'eau, et tu laves ta voiture tous les jours. » Quel type d'argument ?", [
      o("Quasi logique : incompatibilité entre une thèse et un acte.", "On oppose les deux comme contradictoires.", true),
      o("Qui fonde la structure du réel.", "Il ne crée pas de règle."),
      o("Une analogie.", "Aucune proportion n'est énoncée."),
    ]),
    qcm("r29", 4, ["reel"], "Les liaisons de coexistence (personne et ses actes, autorité, groupe et membres) appartiennent à quelle famille ?", [
      o("Aux arguments quasi logiques.", "Les quasi logiques regroupent identité, incompatibilité, transitivité, etc."),
      o("Aux arguments fondés sur la structure du réel.", "Elles se joignent aux liaisons de succession dans cette famille.", true),
      o("À la dissociation.", "La dissociation sépare, elle ne lie pas."),
    ]),
    qcm("r30", 4, ["fondant"], "Quelle est la différence entre exemple et illustration chez Perelman ?", [
      o("L'exemple fonde une règle ; l'illustration appuie une règle déjà admise.", "C'est la distinction du Traité.", true),
      o("L'exemple est vrai ; l'illustration est fausse.", "Le critère n'est pas la vérité."),
      o("Les deux désignent la même chose.", "Elles remplissent des fonctions différentes."),
    ]),
    qcm("r31", 4, ["echelles"], "Pour la conclusion « on peut se baigner » (20 < 25 < 30 degrés), quel énoncé est l'argument le plus fort contre la baignade ?", [
      o("« Il ne fait pas 25 degrés. »", "Ne pas atteindre 25 laisse encore la possibilité de 22 ou 24."),
      o("« Il ne fait pas 20 degrés. »", "Ne pas atteindre 20 entraîne a fortiori qu'on n'atteint pas 25 : l'échelle se renverse.", true),
      o("« Il fait 30 degrés. »", "C'est l'argument le plus fort pour la conclusion contraire."),
    ]),
    qcm("r32", 4, ["connecteurs"], "« Je n'y vais pas : il pleut, et d'ailleurs je suis fatigué. » Que fait « d'ailleurs » ?", [
      o("Il inverse l'orientation.", "L'argument ajouté va dans le même sens."),
      o("Il ajoute un argument de même orientation, présenté comme un renfort.", "C'est son rôle, et l'argument ajouté est souvent la raison principale.", true),
      o("Il introduit une concession.", "Il n'accorde rien à l'adversaire."),
    ]),
    qcm("r33", 4, ["manipulation"], "Un site écrit : « Plus que 2 chambres à ce prix ! » alors qu'il en reste quarante. Quel levier de Cialdini est détourné ?", [
      o("L'autorité.", "Aucune autorité n'est invoquée."),
      o("La rareté, par une fausse rareté.", "Le levier est honnête si le chiffre est vrai ; il devient manipulation si on l'invente.", true),
      o("La réciprocité.", "Rien n'est offert en retour."),
    ]),
    qcm("r34", 4, ["figures"], "Comment répondre à une question rhétorique comme « Qui peut sérieusement nier que ce projet est bon ? » ?", [
      o("Ne rien dire, pour ne pas paraître agressif.", "Se taire peut passer pour un accord."),
      o("Répondre calmement en donnant la réponse qu'elle croit exclue, avec ses raisons.", "On désamorce l'accord extorqué en le soumettant à la discussion.", true),
      o("Répondre par une autre question rhétorique.", "Tu entrerais dans le même procédé sans argumenter."),
    ]),
    qcm("r35", 4, ["khitaba", "rushd"], "Dans la lecture d'Ibn Rushd de 16:125, à quel art correspond la « belle exhortation » (al-mawʿiẓa al-ḥasana) ?", [
      o("Au burhān.", "Le burhān correspond à la sagesse."),
      o("Au jadal.", "Le jadal correspond à la discussion de la meilleure manière."),
      o("À la khaṭāba.", "La rhétorique persuade le plus grand nombre par l'exhortation.", true),
    ]),
    qcm("r55", 4, ["convaincre", "auditoire"], "Comment le partage de Habermas et Panis entre convaincre et persuader se compare-t-il à celui de Perelman ?", [
      o("Chez Perelman le critère est l'auditoire (universel ou particulier) ; chez Habermas et Panis, c'est la rationalité des arguments.", "Pour Habermas et Panis, convaincre obtient l'accord par de bons arguments, persuader l'adhésion sans argument ou avec des arguments non rationnels.", true),
      o("Les deux partages sont identiques.", "Les critères diffèrent : l'auditoire d'un côté, la qualité des arguments de l'autre."),
      o("Chez Habermas et Panis, convaincre consiste à émouvoir.", "C'est l'inverse : convaincre passe par des raisons."),
    ]),
    qcm("r56", 4, ["convaincre"], "Pourquoi Panis juge-t-il « fonction convaincante » plus exact que « fonction persuasive » (Blanché) ?", [
      o("Parce qu'on convainc par des raisons, alors qu'on persuade par tout moyen.", "Ce qui relève de l'adhésion rationnelle du destinataire est convaincant ; persuader couvre aussi les moyens non rationnels.", true),
      o("Parce que persuader est impossible en dialectique.", "Panis ne dit rien de tel : il discute le choix d'un mot."),
      o("Parce que la fonction logique n'existe pas.", "Blanché distingue bien une fonction logique, la déduction."),
    ]),
    qcm("r57", 4, ["raison", "auditoire"], "Quel est le fil de l'argument de Wolff sur l'élève supposé ne rien croire ?", [
      o("L'élève n'accorde que l'indéniable ; le maître ne peut sauter aucun maillon ; donc la démonstration est formalisée, parce qu'elle s'adresse à un auditoire sans croyances.", "C'est l'auditoire universel de Perelman poussé à bout : aucun maillon implicite n'est admis.", true),
      o("L'élève croit tout ; le maître peut donc abréger ; donc la démonstration est un discours rhétorique.", "L'élève de l'argument ne croit rien : c'est l'inverse."),
      o("L'élève refuse toute démonstration ; donc la science n'est pas argumentative.", "Il donne son accord à l'indéniable : la démonstration reste possible."),
    ]),
    qcm("r58", 4, ["ducrot-sens"], "Quel est le défaut méthodologique de l'argumentativisme généralisé ?", [
      o("Si tout énoncé argumente dès qu'il signifie, le mot ne distingue plus rien : on ne peut plus opposer discours argumentatif et discours qui ne l'est pas.", "C'est l'objection de Plantin à la thèse radicale de Ducrot.", true),
      o("Il refuse toute orientation aux énoncés.", "Au contraire : il en voit une partout."),
      o("Il exclut les connecteurs de l'analyse.", "Les connecteurs sont au cœur de la théorie, dont l'analyse est très reprise."),
    ]),
    vf("r59", 4, ["grize"], "Pour Grize, l'argumentation est une activité étroite, réservée aux débats contradictoires.", false, "Sa conception est large : schématiser, c'est construire un micro-univers pour agir sur l'opinion, l'attitude ou le comportement ; elle identifie presque l'activité argumentative à l'activité discursive."),
    qcm("r60", 4, ["raison"], "Parmi ces effets d'un exposé qui présente sa thèse comme l'aboutissement d'une lignée de grands auteurs rivaux, lesquels sont rhétoriques, indépendamment de la solidité de la comparaison ?", [
      o("L'autorité par filiation : on se range au terme d'une lignée.", "On s'attribue l'autorité des prédécesseurs.", true),
      o("Le suspense : la tension entre positions rivales retient l'attention.", "L'effet tient au mode d'exposition, non à la preuve.", true),
      o("La preuve que la thèse résout plus de problèmes que ses rivales.", "C'est la fonction probative de la comparaison, distincte de l'effet rhétorique."),
      o("La garantie que la thèse est vraie.", "Aucun exposé ne donne cette garantie."),
    ], true),
    vf("r61", 4, ["khitaba"], "Selon le Mirqāt, la rhétorique sert à ordonner les affaires de ce monde et à faire accepter les règles religieuses relatives à l'au-delà.", true, "Le manuel y voit un art très utile, que les anciens sages ont employé dans leurs prêches à l'adresse de la foule."),
    qcm("r68", 4, ["preuves"], "Dans l'affiche du dentifrice (un comédien en blouse blanche, « recommandé par les dentistes »), pourquoi l'ethos est-il faible ?", [
      o("Il est emprunté : la blouse est un costume, et l'on ne sait ni quels dentistes ni combien recommandent le produit.", "La compétence est suggérée, non établie : c'est l'apparence de l'autorité.", true),
      o("Parce qu'un ethos est toujours une manipulation.", "Faire confiance à une personne vraiment compétente est raisonnable ; c'est l'ethos sans garant qui est faible."),
      o("Parce que l'affiche ne contient aucun chiffre.", "Elle en contient un (« 9 sur 10 ») ; et la faiblesse de l'ethos tient à la source, non aux chiffres."),
    ]),
    qcm("r69", 4, ["lieuxrhet", "lieux"], "Thèse : « il est toujours bon de pardonner ». On objecte que punir l'auteur d'un crime grave est juste. Qu'a-t-on fait ?", [
      o("On a détruit la thèse universelle par le lieu des contraires : le contraire de pardonner n'est pas toujours un mal.", "L'espèce « ce dont le contraire est un mal est un bien » ne s'applique plus, et la thèse prise universellement tombe ; il faut la restreindre pour la sauver.", true),
      o("On a établi que pardonner est toujours un mal.", "On a seulement montré que pardonner n'est pas bon en toute circonstance ; on n'a rien établi de tel."),
      o("On a commis un homme de paille.", "La thèse attaquée est bien celle qui est avancée, avec son « toujours »."),
    ]),
    // Niveau 5
    qcm("r36", 5, ["connecteurs", "echelles"], "« Le projet est cher, mais il est utile ; d'ailleurs même ses adversaires le reconnaissent. » Quelles analyses sont justes ?", [
      o("« Mais » donne l'avantage à « il est utile » : l'énoncé oriente vers l'adoption.", "Le segment qui suit « mais » l'emporte.", true),
      o("« D'ailleurs » ajoute un argument de même orientation, orienté vers l'adoption.", "Il renforce « il est utile », ce qu'il vient appuyer.", true),
      o("« Même » présente la reconnaissance par les adversaires comme l'argument le plus fort de la série.", "Celle des adversaires est la plus inattendue, donc la plus probante.", true),
      o("« Cher » l'emporte sur « utile », car il vient en premier.", "C'est l'inverse : avec « mais », le dernier segment l'emporte."),
    ], true),
    qcm("r37", 5, ["accord", "dissociation", "manipulation"], "Un homme politique renomme une taxe « contribution solidaire » pour la faire accepter. Quelles analyses sont justes ?", [
      o("C'est une définition persuasive : on garde la charge émotive d'un mot en changeant sa portée.", "Stevenson décrit exactement ce procédé.", true),
      o("C'est une manipulation possible, si le changement de nom cache la nature de la mesure.", "Le critère est la transparence : l'auditoire pourrait-il voir et discuter le procédé ?", true),
      o("C'est une preuve logique de la valeur de la mesure.", "Un changement de nom ne prouve rien sur la mesure."),
      o("C'est un argument qui fonde la structure du réel par exemple.", "Aucun cas particulier n'est invoqué."),
    ], true),
    qcm("r38", 5, ["rushd", "khitaba"], "Quelle formulation décrit correctement le statut de la lecture d'Ibn Rushd de 16:125 ?", [
      o("C'est la seule interprétation admise par les exégètes.", "Les commentaires classiques lisent souvent le verset autrement."),
      o("C'est une lecture philosophique, qui répartit les trois méthodes sur trois catégories de personnes ; d'autres commentateurs ont proposé des répartitions voisines.", "Le verset reste ouvert à plusieurs lectures ; celle-ci relie le texte à la logique des cinq arts.", true),
      o("C'est une lecture qui nie toute place à la rhétorique dans le Coran.", "C'est le contraire : la rhétorique y est l'art de la belle exhortation."),
    ]),
    qcm("r39", 5, ["lieux", "enthymeme"], "Parmi ces affirmations sur les lieux et les enthymèmes chez Aristote, lesquelles sont justes ?", [
      o("Les trois lieux communs de base sont le possible et l'impossible, le fait advenu ou à venir, et la grandeur.", "Ce sont les lieux communs de II, 19.", true),
      o("L'enthymème a pour prémisses des vraisemblables ou des signes.", "C'est sa définition ; il laisse souvent une prémisse sous-entendue.", true),
      o("Le chapitre II, 24 traite des enthymèmes apparents.", "Il traite des raisonnements qui ont l'air de preuves sans en être.", true),
      o("Les lieux ne servent qu'au genre judiciaire.", "Les lieux communs servent aux trois genres."),
    ], true),
    qcm("r40", 5, ["cinqparties", "discours", "genres"], "Un orateur prépare un discours délibératif sur une dépense publique. Quelle règle s'applique ?", [
      o("Il doit absolument inclure une narration détaillée du passé.", "Dans le délibératif, on traite du futur : la narration peut manquer ou être brève."),
      o("Il peut réduire la narration, car il traite du futur ; en revanche, il soigne l'invention (les conséquences, l'utile) et la disposition.", "Le délibératif se mesure à l'utile et regarde le futur ; la narration y est moins nécessaire.", true),
      o("Il n'a pas besoin d'ordre ni d'exorde.", "Les cinq tâches et les parties du discours s'appliquent à tous les genres."),
    ]),
    qcm("r62", 5, ["lieuxrhet", "lieux", "pithanon"], "Parmi ces affirmations sur les lieux de la Rhétorique et ceux des Topiques, lesquelles sont justes ?", [
      o("Le lieu rhétorique n'est pas d'une autre nature que le lieu dialectique : c'est la même relation logique, resserrée sur l'utile ou le juste dans des actions singulières.", "Le lieu des contraires est le même dans les Topiques (II, 8) et dans la Rhétorique (II, 23).", true),
      o("Aristote distingue deux manières de choisir ses arguments : par les espèces (lieux propres) et par les éléments (lieux communs).", "C'est la distinction de II, 22.", true),
      o("La liste des lieux de II, 23-24 joue le rôle des lieux communs des Topiques.", "On ne peut pas énumérer les lieux propres de tout problème : cette liste prend le relais.", true),
      o("Les lieux propres délibératifs s'identifient aux lieux dialectiques du préférable.", "Le lieu dialectique est universel ; le lieu rhétorique porte sur l'action singulière."),
    ], true),
    qcm("r63", 5, ["raison"], "Qu'ont en commun la pensée comme « dialogue de l'âme avec elle-même » (Platon) et la pensée comme « enquête » (Dewey) ?", [
      o("Dans les deux cas, penser, c'est confronter des réponses ou des alternatives, et non seulement déduire.", "Le dialogue intérieur et l'enquête qui écarte les alternatives sont des figures de la comparaison, que la déduction seule ne résume pas.", true),
      o("Dans les deux cas, penser, c'est déduire de prémisses valides.", "Ces deux conceptions ont été avancées contre la réduction de la raison à la déduction."),
      o("Dans les deux cas, penser est un acte purement rhétorique devant un public.", "Le dialogue est intérieur et l'enquête n'a pas de public."),
    ]),
    qcm("r64", 5, ["cadre", "genres", "lieuxrhet"], "Quelle affirmation sur le cadre de la rhétorique grecque est juste ?", [
      o("Le procès classique est un agôn dont l'issue est une nikè ; l'autorité suit la joute et en homologue le résultat.", "Le tribunal, l'Assemblée et les cérémonies publiques sont les lieux où l'on s'adresse au peuple, et l'affrontement de deux orateurs y est la méta-règle.", true),
      o("La rhétorique ne s'exerce qu'au tribunal.", "Elle s'exerce aussi à l'Assemblée (délibératif) et dans les réunions commémoratives (épidictique)."),
      o("Platon, dans le Phèdre, enferme la rhétorique dans le cadre de la cité.", "Il tente au contraire de la dissocier de ce cadre : une science de la persuasion devrait valoir pour une âme seule comme pour un peuple."),
    ]),
  ] as Exercice[]),
};
