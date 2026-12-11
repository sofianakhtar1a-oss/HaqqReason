import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const raziPlaisirPessimisme: Chapitre = {
  id: "razi-plaisir-pessimisme",
  titre: "Rāzī : plaisir, douleur et pessimisme",
  resume:
    "Ce que Fakhr al-Dīn al-Rāzī dit du plaisir et de la douleur, et ce qu'il en conclut sur la vie d'ici-bas : les trois plaisirs et les trois perfections, la critique de l'hédonisme ordinaire, les théories rivales du plaisir (soulagement d'Abū Bakr al-Rāzī, perception du convenable d'Ibn Sīnā, état premier indéfinissable), la théodicée d'Ibn Sīnā et la critique qu'il en fait, la réalité de la douleur, la prédominance du mal, l'épître Dhamm ladhdhāt al-dunyā et son registre rhétorique, le dilemme final (Dieu n'a pas à se justifier), puis un bilan critique et la tradition textuelle de l'épître.",
  notions: [
    { id: "epitre", nom: "L'épître Dhamm ladhdhāt al-dunyā : date, trois sections, registre moral et rhétorique" },
    { id: "trois-plaisirs", nom: "Trois perfections, trois plaisirs : intellectuel, sensoriel, imaginatif" },
    { id: "dispositions", nom: "Domination des dispositions et dilemme du cœur" },
    { id: "hedonisme-ordinaire", nom: "Critique de l'hédonisme ordinaire : trois arguments" },
    { id: "plaisir-intellectuel", nom: "Le plaisir intellectuel : expérience (dhawq), connaissance de Dieu" },
    { id: "theories", nom: "Trois théories de la nature du plaisir : soulagement, perception du convenable, état premier" },
    { id: "refutation", nom: "Réfuter le soulagement : plaisir imprévu, indéfinissabilité, preuve médicale" },
    { id: "theodicee-sina", nom: "La théodicée d'Ibn Sīnā : mal par essence, mal par accident, mal minoritaire" },
    { id: "douleur-reelle", nom: "La douleur est réelle : mal subjectif et sens ordinaire de « bien » et « mal »" },
    { id: "dilemme-omission", nom: "Le dilemme contre « omettre un grand bien est un grand mal »" },
    { id: "dhamm-sensoriel", nom: "Le Dhamm et les plaisirs sensoriels : thèses T1 et T2, besoin préalable" },
    { id: "predominance", nom: "La prédominance de la douleur : santé comme non-être, plaisirs rares" },
    { id: "pessimisme-limite", nom: "Pessimisme total et pessimisme limité ; sincérité de Rāzī" },
    { id: "sans-theodicee", nom: "Pas de théodicée : cause nécessaire ou agent volontaire, prémisse cachée d'Abū Bakr" },
    { id: "textes", nom: "Manuscrits, titres et édition de l'épître" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "epitre",
      titre: "L'épître et son cadre",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre clôt la série consacrée à l'éthique de Fakhr al-Dīn al-Rāzī (544/1149-606/1210), d'après l'étude d'Ayman Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Leyde, Brill, 2006). Les chapitres précédents ont posé que tout agent cherche le plaisir et fuit la douleur (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action »), que « bon » et « mauvais » se disent relativement à cette quête (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »), puis que la convention et la perfection prolongent cette base. Il reste à demander ce qu'**est** le plaisir, ce que **vaut** la vie qui en est faite, et ce que cela change pour la justice de Dieu.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Qu'est-ce que le plaisir, et la douleur ? Sont-ils des états réels, ou seulement l'absence l'un de l'autre ?",
            "Le monde contient-il plus de bien que de mal ? Et si le mal l'emporte, qui doit s'en justifier : Dieu, ou personne ?",
            "Que reste-t-il, au terme de la vie de Rāzī, de la confiance en une morale rationnelle qui rendrait l'homme parfait ?",
          ],
        },
        { b: "h", t: "Une épître de la fin de la vie" },
        {
          b: "histoire",
          titre: "Risālat Dhamm ladhdhāt al-dunyā (604/1208)",
          t: [
            "La *Risālat dhamm ladhdhāt al-dunyā* (« Épître du blâme des plaisirs de ce monde ») date de 604/1208, deux ans avant la mort de Rāzī (606/1210). C'est un court écrit, rédigé en réponse à la question d'un correspondant que nous ne connaissons pas.",
            "Shihadeh la publie pour la première fois, en annexe de son livre (voir la dernière section). La date que porte l'épître pose une énigme par rapport à celle des *Maṭālib* ; elle est traitée dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action ».",
          ],
        },
        {
          b: "p",
          t: "L'épître est découpée selon les trois grandes facultés de perception de l'homme. Chaque section examine un genre de plaisir et le blâme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Plaisir sensoriel (ḥissī)", t: "Les appétits de manger et de s'unir charnellement. C'est la section dont traite ce chapitre (voir « Le Dhamm et les plaisirs sensoriels »)." },
            { titre: "2. Plaisir imaginatif (khayālī)", t: "La recherche du pouvoir (*riʾāsa*) et du rang (*jāh*), plaisir de la faculté imaginative liée à la vie parmi les autres. Elle donne la psychologie sociale pessimiste que prolonge « Rāzī conventionnaliste : convention, ordre et pouvoir »." },
            { titre: "3. Plaisir intellectuel (ʿaqlī)", t: "La quête de la connaissance, qui aboutit selon Rāzī à une impasse : voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »." },
          ],
        },
        { b: "h", t: "De l'optimisme moral au blâme" },
        {
          b: "p",
          t: "Pour mesurer le choc de l'épître, rappelle-toi le cadre de la « science du caractère » (*ʿilm al-akhlāq*). Elle traite deux aspects de l'union de l'âme avec le monde physique : l'attribut de **pouvoir** (*qudra*), qui cherche domination et rang, et les **appétits sensoriels**, nourriture et union charnelle. L'attribut de **science**, lui, se perfectionne par les sciences théologiques et par la discipline spirituelle.",
        },
        {
          b: "p",
          t: "Dans son grand livre d'éthique pratique, *al-Nafs wa-l-rūḥ* (« L'âme et l'esprit »), Rāzī offre deux thérapies morales, contemplative et pratique, décrites dans « Rāzī perfectionniste : vertu, perfection et prophétie ». Elles traduisent un **optimisme moral** (la morale repose sur une science rationnelle et la perfection morale est à la portée de l'homme) et un **optimisme épistémologique** (la connaissance métaphysique est humainement accessible par la réflexion rationnelle).",
        },
        {
          b: "p",
          t: "Dans le *Dhamm*, tout change. Pour les deux premières sortes de plaisir, Rāzī n'offre aucune thérapie prescriptive ; il y voit des dilemmes sans issue. Pour la troisième, il juge que la recherche aboutit à une impasse. La seule issue qu'il laisse entrevoir est une discipline spirituelle et la conduite du Coran, que traite « Rāzī perfectionniste : vertu, perfection et prophétie » pour la sotériologie, et « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » pour la « méthode du Coran ».",
        },
        {
          b: "rem",
          titre: "Un texte moral, non un traité démonstratif",
          t: [
            "Shihadeh insiste : le *Dhamm* est avant tout un texte **moral**, écrit pour persuader, non pour analyser. Ses arguments sont souvent d'allure **rhétorique** (voir « Les cinq arts », dans la logique arabe classique : les arts qui persuadent par des prémisses admises, *mashhūrāt*, et non par des prémisses certaines). *Al-Nafs wa-l-rūḥ*, en revanche, est un livre de science du caractère rédigé dans une méthode démonstrative.",
            "Conséquence de méthode : on ne juge pas la pensée de Rāzī sur le seul *Dhamm*. Pour savoir si une phrase de l'épître est un engagement ou un effet de style, on la lit avec les œuvres philosophiques qui en donnent l'arrière-plan théorique : les *Mabāḥith*, le *Mulakhkhaṣ*, le commentaire des *Ishārāt*, les *Maṭālib* et le *Tafsīr*.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Le *Dhamm ladhdhāt al-dunyā* (604/1208) a trois sections : plaisir sensoriel, imaginatif, intellectuel.",
            "Il rompt avec l'optimisme moral d'*al-Nafs wa-l-rūḥ* : pas de thérapie pour les deux premiers plaisirs, impasse pour le troisième.",
            "C'est un texte moral et rhétorique : on le lit à la lumière des œuvres philosophiques.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "plaisirs",
      titre: "Trois perfections, trois plaisirs",
      blocs: [
        {
          b: "p",
          t: "Avant de blâmer les plaisirs, Rāzī en dresse la carte. Cette carte est celle de sa théorie de l'âme : une substance unique, dotée de plusieurs facultés de perception, chacune ayant sa perfection et son plaisir. Le détail de la perfection (vertu, amour de Dieu, hiérarchie des êtres) est l'objet de « Rāzī perfectionniste : vertu, perfection et prophétie » ; on ne retient ici que ce qui touche la nature du plaisir.",
        },
        { b: "h", t: "Le plaisir naît d'un passage vers plus de perfection" },
        {
          b: "def",
          titre: "plaisir et douleur comme perception d'un changement",
          t: "Dans l'éthique de la perfection, le **plaisir** surgit à la perception d'un changement vers un état plus parfait ; la **douleur**, à la perception d'un changement vers un état moins parfait. Une fois l'état stabilisé, on ne ressent ni l'un ni l'autre.",
        },
        {
          b: "rem",
          titre: "Description des conditions, non définition",
          t: "Cette formule dit *quand* le plaisir apparaît, non *ce qu'il est*. Rāzī soutiendra plus loin que le plaisir est indéfinissable (voir « Qu'est-ce que le plaisir ? »). Il n'y a pas de contradiction : on peut décrire les circonstances d'apparition d'un état premier sans le définir. La formule rappelle aussi des thèses plus anciennes sur le lien entre plaisir et mouvement : dans le *Philèbe* (31d-32b), Platon présente le plaisir comme le rétablissement d'un équilibre rompu ; dans la *République* (livre IX), il soutient que bien des plaisirs ne sont que la cessation d'une peine. Le texte de Shihadeh ne les cite pas ici : le rapprochement est une aide de lecture, non une filiation établie.",
        },
        { b: "h", t: "Trois types de perfection, trois types de plaisir" },
        {
          b: "p",
          t: "Rāzī distingue trois perfections « subjectives », c'est-à-dire des perfections dont jouit celui qui les possède : l'aspect théorique de l'âme ; les perfections du corps, qui sont la satisfaction des appétits de nourriture et d'union charnelle ; et les perfections atteintes en association avec les autres hommes, surtout l'attribut de pouvoir (*qudra*) lié à l'autorité et au rang social. À chacune répond un plaisir, selon la faculté qui la perçoit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Plaisir intellectuel", t: "L'âme rationnelle perçoit sa propre perfection théorique. Il répond à la perfection du savoir." },
            { titre: "Plaisir sensoriel", t: "Les sens externes perçoivent la gratification des besoins du corps : manger, boire, s'unir. Il répond à la perfection du corps." },
            { titre: "Plaisir imaginatif (khayālī)", t: "Les facultés internes, dites « animales », perçoivent les perfections acquises dans l'association avec autrui : pouvoir, rang, renommée. Il répond à la perfection sociale." },
          ],
        },
        {
          b: "rem",
          titre: "Plaisir et perfection : deux noms, deux faces",
          t: [
            "Rāzī pose parfois le plaisir et la perfection comme deux fins dernières, et pourtant il ne les oppose pas : dans *al-Nafs wa-l-rūḥ*, il écrit qu'en réalité ils ne diffèrent pas, car ce qui est agréable conduit à la perfection de l'état de celui qui jouit, et ce qui est perfection est agréable. Il appelle **plaisir** ce qui est agréable au corps, **perfection** ce qui l'est à l'esprit. Shihadeh y voit deux faces concomitantes d'une même réalité (voir « Rāzī perfectionniste : vertu, perfection et prophétie », qui expose l'argument et la question qu'il laisse ouverte : une fin ou deux ?).",
            "La plupart des hommes sont, par nature et dès l'origine, inclinés aux plaisirs sensoriels. Les perfections du corps (la satisfaction des appétits) sont éphémères, puisque les besoins reviennent et exigent une gratification constante, et le plaisir de ce cycle renforce l'attachement de l'âme aux sens. En contexte moral, il est donc plus approprié de les nommer **plaisirs sensoriels** que de les présenter comme des aspects de perfection ; les deux autres plaisirs, Rāzī les traite le plus souvent comme des perfections.",
          ],
        },
        { b: "h", t: "Une âme unique : la domination des dispositions" },
        {
          b: "p",
          t: "Pour Rāzī, l'âme est une substance **unique** ; les facultés de perception en sont des attributs différents, non des âmes séparées. Il en tire une conséquence d'éthique, qu'il répète dans plusieurs œuvres (les *Maṭālib*, *al-Nafs wa-l-rūḥ*, le *Tafsīr*, *Asrār al-tanzīl*).",
        },
        {
          b: "def",
          titre: "domination des dispositions (istīlāʾ)",
          t: "L'engagement (*ishtighāl*) dans l'un des plaisirs crée en l'âme des **dispositions** qui la dominent (*istawlā ʿalā*) et la détournent des autres engagements. L'attention absorbée par un plaisir manque aux autres : une âme n'est pas à plusieurs endroits à la fois.",
        },
        {
          b: "p",
          t: "Cette remarque devient un dilemme pour qui vise la plus haute perfection. Rāzī en fait le dilemme central de l'homme : plus le cœur se préoccupe d'autre chose que Dieu, plus il est privé de la contemplation des lumières de la majesté divine. La relation est **inverse** : l'attention donnée à ce qui n'est pas Dieu se paie en contemplation perdue.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r", "p"],
          conclusion: "r",
          legende: "Le dilemme du cœur, en chaîne. $p$ : le cœur s'occupe d'autre chose que Dieu. $q$ : l'âme, unique, est dominée par les dispositions que cet engagement crée. $r$ : elle est privée de la contemplation divine. Le raisonnement est valide ; sa force tient à la thèse de l'unicité de l'âme, qui rend la première implication plausible.",
        },
        { b: "h", t: "Contre l'hédonisme ordinaire" },
        {
          b: "p",
          t: "Rāzī réfute aussi l'**hédonisme ordinaire** (*ʿāmmī*) : la thèse que le plaisir sensoriel est le bien de l'homme. Il le fait par deux voies. D'une part, ces plaisirs sont « méprisables » en eux-mêmes et par ce qui les accompagne. D'autre part, ils sont inférieurs aux plaisirs intellectuels. Il reprend ce thème d'Ibn Sīnā, avec d'autres arguments, apparemment tirés de sources variées, dont Abū Bakr al-Rāzī (*al-Ṭibb al-rūḥānī*, *al-Sīra al-falsafiyya*, *Shukūk ʿalā Jālīnūs*) ; Majid Fakhry signale aussi cette parenté dans *Ethical Theories in Islam*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le plaisir sensoriel n'est pas réel", t: "Il n'est que l'atténuation d'une douleur. Or la fin d'une douleur n'est pas un bien positif : il ne peut donc fonder le bonheur humain. Cet argument renvoie à la thèse du soulagement, discutée plus bas." },
            { titre: "2. Il s'oppose à l'humanité intellectuelle", t: "L'humanité est, par nature, purement intellectuelle : quand l'homme se préoccupe de ces plaisirs, sa faculté rationnelle s'obscurcit et il sombre dans la bestialité." },
            { titre: "3. Il est éphémère", t: "La perfection qu'ils procurent est très brève, car les besoins reviennent et exigent une gratification constante ; ce cycle perpétuel renforce l'attachement de l'âme aux plaisirs sensoriels." },
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "Première voie, sous sa forme la plus nue. $p$ : le plaisir sensoriel n'est que la fin d'une douleur. $q$ : la fin d'une douleur n'est pas un bien positif. $r$ : le plaisir sensoriel ne peut fonder le bonheur humain. Valide. Toute la discussion porte sur $p$, qui est la thèse du soulagement, et que Rāzī n'accepte pas sans réserve : voir « Qu'est-ce que le plaisir ? » et « Le Dhamm et les plaisirs sensoriels ».",
        },
        {
          b: "rem",
          titre: "Épicure, pour comparer",
          t: "Épicure tient, lui, la suppression de la douleur pour la limite du plaisir et pour un plaisir véritable, dit « stable » (voir « Bonheur, sagesse et vertus »). Pour lui, la levée d'un manque est donc un bien positif, et même le plus haut ; pour Rāzī, selon cet argument, une simple absence de douleur ne peut fonder le bonheur. Rāzī ne cite pas Épicure : le rapprochement est le nôtre.",
        },
        { b: "h", t: "Le bien et le mal selon l'hédonisme ordinaire" },
        {
          b: "p",
          t: "Le *Dhamm* (p. 17 de l'édition) reprend la thèse générale de l'hédonisme psychologique, exposée dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action », et en tire une conséquence sur le sens des mots : tout ce qui conduit au plaisir, directement ou indirectement, est jugé **bon** par l'agent, tout ce qui conduit à la douleur est jugé **mauvais**.",
        },
        {
          b: "ex",
          titre: "Les exemples de Rāzī",
          t: "Sont jugés bons la piété filiale, l'équité, la justice, le respect des engagements : quand autrui les pratique envers moi, j'en tire un bénéfice. Est jugée mauvaise l'injustice : si on la tenait pour bonne, on pourrait en pâtir soi-même. Pour ces avantages attendus, les gens **consentent** (*tawāḍaʿū*) à nommer bonnes les premières et mauvaise la seconde.",
        },
        {
          b: "p",
          t: "Ce consentement est le premier pas d'un processus de convention : les hommes finissent par oublier qu'ils ont consenti, et par tenir ces normes pour évidentes. Ce processus est étudié dans « Rāzī conventionnaliste : convention, ordre et pouvoir ». Ce qui compte ici est la forme du raisonnement : l'hédonisme psychologique devient une définition du bon et du mauvais, ce qui prépare le sens « ordinaire » de ces mots sur lequel s'appuiera la critique de la théodicée.",
        },
        { b: "h", t: "Le plaisir intellectuel : une expérience, non une preuve" },
        {
          b: "p",
          t: "Le plaisir intellectuel est-il vraiment le plus haut, comme le soutient Ibn Sīnā ? Le chapitre « Rāzī perfectionniste : vertu, perfection et prophétie » expose les arguments d'Ibn Sīnā et la façon dont Rāzī les discute. On ne retient ici que la position de Rāzī sur le statut de ce plaisir, telle que le *Mulakhkhaṣ* la formule.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Rāzī ne nie pas le plaisir intellectuel, ni qu'il soit plus intense que les autres.",
            "Mais on ne peut le **prouver** par des arguments logiques. Ce qu'on ne peut prouver n'est pas pour autant à rejeter.",
            "La seule façon de l'accepter avec certitude est de l'**éprouver** (*dhawq*, « goûter »). Plus on se détache des attaches du corps et plus on s'attache à la connaissance théologique, plus on en a part.",
            "Rāzī témoigne l'avoir éprouvé lui-même, plusieurs fois, en rêve et à l'état de veille. Il juge que les philosophes n'ont donné leurs preuves que comme des **directives** et des **attraits**, non comme des démonstrations.",
          ],
        },
        {
          b: "p",
          t: "Cette position est une épistémologie de l'expérience spirituelle : ce qui échappe à la démonstration peut être connu par l'épreuve personnelle (*tajriba*, *dhawq*). Elle va avec le modeste scepticisme de la fin de sa vie (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »).",
        },
        {
          b: "p",
          t: "Rāzī en tire aussi une thèse sur l'**objet** du plaisir intellectuel. Prétendre que la connaissance de n'importe quelle science procure ce plaisir est, dit-il, une opinion de dilettante, fausse. Le plaisir ne découle que de la **connaissance de Dieu** et de l'immersion dans Son amour. L'intellect n'atteint Dieu que par la connaissance de Ses actes : plus on connaît Ses actes, plus on perçoit Son dessein (*ḥikma*, *ṣunʿ*), plus l'amour de Dieu et le plaisir sont complets. La science de la nature n'est donc utile que comme chemin vers les actes de Dieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ibn Sīnā : un programme de savoir complet", t: "Selon le *Shifāʾ* et le *Najāt*, tels que les rapporte Rāzī, le bonheur de l'âme consiste à concevoir vraiment les principes séparés premiers, à les affirmer de façon démonstrative, à connaître les causes finales des mouvements universels (non des particuliers), la forme de l'ensemble de l'existence, l'ordre qui va du Premier Principe aux existants les plus bas, la providence et sa manière, et comment l'être suprême est un sans multiplicité ni changement. Ce programme suppose la métaphysique et la physique : seul le philosophe atteint la perfection." },
            { titre: "Ibn Sīnā : des versions plus modestes", t: "Rāzī rappelle (*Mabāḥith*) que le Shaykh dit ne pas pouvoir préciser l'étendue du savoir qui mène au bonheur, et que, dans les *Mubāḥathāt*, il se contente de l'intellection des substances séparées (*mufāriqāt*)." },
            { titre: "Rāzī : la connaissance de Dieu seule", t: "Le bonheur ne s'atteint que par la connaissance de Dieu. Les autres savoirs peuvent détourner. Il faut considérer les créatures comme réclamant un producteur doté des attributs de perfection : les connaître autrement s'oppose à ce bonheur. « Je l'ai appris par expérience », dit-il ; on peut le rapprocher d'al-Ghazālī (*Iḥyāʾ ʿulūm al-dīn*, IV)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Plaisir et douleur apparaissent à la perception d'un changement de perfection ; à l'état stable, on ne ressent rien.",
            "Trois perfections subjectives (savoir, corps, pouvoir social), trois plaisirs (intellectuel, sensoriel, imaginatif).",
            "L'âme est unique : s'engager dans un plaisir crée des dispositions qui dominent l'âme et détournent des autres, et l'attention aux créatures prive de la contemplation de Dieu.",
            "L'hédonisme ordinaire est réfuté de trois façons : irréalité du plaisir sensoriel, abêtissement, éphémère.",
            "Le plaisir intellectuel ne se démontre pas, il s'éprouve (*dhawq*) ; et seul celui de la connaissance de Dieu comble.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "nature",
      titre: "Qu'est-ce que le plaisir ?",
      blocs: [
        {
          b: "p",
          t: "Rāzī traite de la nature du plaisir et de la douleur dans ses livres de falsafa, les *Mabāḥith* et le *Mulakhkhaṣ*, puis dans son commentaire des *Ishārāt*. Trois réponses s'y affrontent. Les deux premières lui viennent de ses prédécesseurs ; la troisième est la sienne. L'enjeu dépasse la psychologie : si le plaisir n'est que l'absence de douleur, la vie humaine paraît d'emblée sombre, et le problème du mal change de visage (voir la section sur la théodicée).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Théorie négative (Abū Bakr al-Rāzī)", t: "Le plaisir est la sortie d'un état non naturel, c'est-à-dire un retour à l'état naturel. Il n'a pas de réalité propre : il est la négation de la douleur." },
            { titre: "Théorie cognitive (Ibn Sīnā)", t: "Le plaisir est la perception de ce qui convient (*idrāk al-mulāʾim*) ; la douleur, la perception de ce qui est contraire (*munāfī*). Reste à savoir si le plaisir est cette perception ou son produit." },
            { titre: "Thèse de Rāzī", t: "Le plaisir est un état perçu, irréductible aux autres états de l'âme, concept premier et évident, donc indéfinissable. La douleur de même." },
          ],
        },
        { b: "h", t: "La théorie négative d'Abū Bakr al-Rāzī" },
        {
          b: "histoire",
          titre: "Abū Bakr al-Rāzī (Rhazès)",
          t: "Abū Bakr Muḥammad b. Zakariyyā al-Rāzī (né vers 251/865, mort vers 313/925 selon la tradition la plus courante, vers 320/932 selon d'autres) est le médecin et philosophe de Rayy que le Moyen Âge latin appelle Rhazès. Il ne faut pas le confondre avec Fakhr al-Dīn al-Rāzī, qui naît dans la même ville plus de deux siècles après sa mort. Ses textes philosophiques sont rassemblés dans les *Rasāʾil falsafiyya* (édités par Paul Kraus, Le Caire, 1939).",
        },
        {
          b: "def",
          titre: "théorie négative du plaisir",
          t: "Le **plaisir** est la « sortie » (*khurūj*) d'un état non naturel ; la **douleur** est la sortie de l'état naturel. Il n'existe que l'état naturel, neutre, et des états non naturels, pénibles ; rien n'est « plus que naturel ». Le plaisir n'est donc qu'un soulagement de la douleur et ne survient qu'après elle.",
        },
        {
          b: "p",
          t: "Dans les *Mabāḥith*, Rāzī cite cette thèse sous le nom d'Abū Bakr (le plaisir du repas n'est que la négation de la douleur de la faim ; celui de la boisson, de la douleur de la soif) et note que la plupart des falāsifa et des mutakallimūn la rejettent. Il rapporte aussi une opinion semblable attribuée à Platon.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un être est dans l'état naturel (neutre) ou dans un état non naturel (pénible).",
            "On ne peut être dans un état meilleur que l'état naturel.",
            "Le plaisir, s'il existe, est donc le passage d'un état non naturel à l'état naturel.",
            "Ce passage est la fin d'une douleur : le plaisir n'a pas de réalité propre et ne vient qu'après une douleur.",
          ],
        },
        {
          b: "ex",
          titre: "La personne assise dans une maison tempérée",
          t: "Une autre source, l'ismaïlien Nāṣir-e Khusraw (XIᵉ siècle), qui attaque la doctrine des cinq éternels d'Abū Bakr, rapporte que celui-ci invitait à imaginer quelqu'un assis dans une maison ni chaude ni froide : il n'aurait aucune conscience de la température. On ne tire pas de plaisir de l'état naturel, mais du **retour perceptible** à cet état. Peter Adamson note la parenté de cette expérience de pensée avec celle qu'Abū Bakr forme sur le temps (la maison obscure, étudiée dans « L'existence du temps selon Rāzī : sceptiques et évidence ») : cette ressemblance l'incite à tenir l'une et l'autre pour authentiques.",
        },
        { b: "h", t: "La théorie cognitive d'Ibn Sīnā" },
        {
          b: "p",
          t: "Pour Ibn Sīnā (m. 428/1037), le plaisir est la **perception de ce qui convient** (*idrāk al-mulāʾim*), c'est-à-dire la perception d'une perfection réalisée dans un aspect du percevant ; la douleur est la perception de ce qui lui est contraire (*munāfī*). Rāzī relève une ambiguïté : le plaisir est-il cette perception, ou le produit de cette perception ? Ibn Sīnā suggère ailleurs la seconde lecture (*al-Adwiya al-qalbiyya*). Rāzī retient le produit : en mangeant, en buvant, en s'unissant, nous percevons un état précis, distinct de tous les autres états psychiques ; il en va de même pour la douleur.",
        },
        { b: "h", t: "Contre le soulagement : le plaisir imprévu" },
        {
          b: "p",
          t: "Dans les *Mabāḥith* et le *Mulakhkhaṣ*, Rāzī réfute Abū Bakr par des plaisirs qu'on ne peut pas expliquer comme retour à un état naturel après une douleur. Le plus célèbre est celui d'une belle vue qu'on n'avait pas imaginée à l'avance.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si tout plaisir était la levée d'une douleur, il faudrait une douleur antérieure à tout plaisir.",
            "Voir un beau spectacle sans l'avoir désiré ne suppose aucune douleur antérieure : on ne souffrait pas de ne pas le voir.",
            "Or on éprouve un plaisir à le voir.",
            "Donc le plaisir n'est pas toujours la levée d'une douleur ; le changement d'état est **accidentel** au plaisir, non **essentiel**.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "La forme de la réfutation (modus tollens). $p$ : tout plaisir est la levée d'une douleur antérieure. $q$ : le plaisir de la belle vue inattendue est précédé d'une douleur. Si $p$ était vrai, $q$ le serait ; or $¬q$ (on ne souffrait pas de ne pas voir ce spectacle) ; donc $¬p$. Toute la force se joue sur la question de fait : la prémisse $¬q$ est-elle exacte ?",
        },
        {
          b: "rem",
          titre: "La réplique d'Abū Bakr",
          t: "Abū Bakr avait prévu l'objection (*Rasāʾil*) : regarder des visages laids provoque un ennui, donc un écart avec l'état naturel ; voir ensuite un beau visage ne fait que lever cette peine. Une douleur latente précède donc le plaisir apparemment gratuit. Rāzī pourrait objecter que cette réponse est *ad hoc* : une douleur qu'on ne sent pas, qu'on postule pour sauver la thèse, ne se vérifie pas. Mais la réplique montre où l'on peut tenir bon : tout dépend de ce qu'on appelle « douleur ». Une douleur qu'on ne ressent pas est-elle encore une douleur ? Rāzī tient la douleur pour une perception réelle, simple et primaire, reconnue immédiatement (voir plus bas).",
        },
        {
          b: "piege",
          titre: "Le Dhamm semble dire l'inverse",
          t: "Dans le *Dhamm*, Rāzī met en avant des arguments qui vont dans le sens de la thèse du soulagement (voir « Le Dhamm et les plaisirs sensoriels »). Ils ne contredisent pas la réfutation des *Mabāḥith* : montrer que *certains* plaisirs dépendent d'un besoin ne montre pas que *tout* plaisir en dépend. Mais ils montrent que le *Dhamm* ne cherche pas à analyser le plaisir : il cherche à convaincre.",
        },
        { b: "h", t: "Contre la perception du convenable : l'indéfinissabilité" },
        {
          b: "p",
          t: "Rāzī ne s'arrête pas au contre-exemple. Il avance une thèse plus forte : le plaisir et la douleur n'ont pas de définition, ni celle d'Abū Bakr ni celle d'Ibn Sīnā. Il la justifie par la théorie de la définition du manṭiq (voir « Concept et jugement » et « La définition » dans la logique arabe classique).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout être sentant perçoit en lui le plaisir et la douleur, les distingue l'un de l'autre et de tous les autres états.",
            "Ce qui est ainsi perçu directement est connu de façon **immédiate** (*badīhī*) : c'est une conception première (*taṣawwur awwalī*), la plus claire de toutes, parce qu'elle appartient aux perceptions sensibles (*ḥissiyyāt*).",
            "Le but d'une définition est d'expliquer l'obscur par le clair. Ce qui est déjà le plus clair n'a pas besoin de définition ; de même que les jugements tirés de l'expérience sensible n'ont pas besoin de démonstration, les concepts qu'ils impliquent n'ont pas besoin de définition.",
            "Donc plaisir et douleur sont indéfinissables.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → q", "(q ∧ s) → r", "s"],
          conclusion: "r",
          legende: "Le corollaire contre Ibn Sīnā. $p$ : plaisir et douleur sont connus immédiatement. $q$ : ils sont indéfinissables. $s$ : « plaisir » et « douleur » sont des concepts plus clairs que « convenable » et « contraire ». $r$ : la définition « perception du convenable » est à rejeter, puisqu'elle explique le clair par l'obscur. Valide : de $p$ et $p → q$ on tire $q$ ; avec $s$, on tire $r$.",
        },
        {
          b: "rem",
          titre: "Décrire n'est pas définir",
          t: "La thèse d'indéfinissabilité n'interdit pas de dire des choses vraies sur le plaisir : quand il apparaît (voir plus haut), à quoi il se rapporte, comment il se mesure. Elle interdit seulement de prétendre le **ramener** à un autre concept plus simple. Rāzī traite le plaisir comme on traite aujourd'hui la couleur « rouge » ou le goût du sucré : on les désigne en les faisant éprouver. L'objection naturelle est que « convenable » et « plaisant » sont si liés qu'on ne sait plus lequel explique l'autre ; la réponse est contenue dans l'argument même : on reconnaît ce qui convient à ce qu'il plaît, non l'inverse.",
        },
        { b: "h", t: "Une preuve médicale" },
        {
          b: "p",
          t: "Rāzī ajoute un argument tiré de la médecine. Certains maux physiques, bien qu'ils soient ressentis par l'individu, ne produisent pas de douleur. La douleur n'est donc pas la simple perception d'un état non naturel, et l'état non naturel n'est même pas une condition **suffisante** de la douleur. Le coup porte contre toute théorie qui équivaut la douleur à un état contraire à la nature, qu'on l'appelle sortie de l'état naturel ou perception du contraire.",
        },
        {
          b: "retenir",
          t: [
            "Trois théories : le soulagement (Abū Bakr), la perception du convenable (Ibn Sīnā), l'état premier indéfinissable (Rāzī).",
            "Contre le soulagement : le plaisir imprévu (belle vue) montre que le changement d'état est accidentel au plaisir.",
            "Contre la perception du convenable : plaisir et douleur sont connus de façon immédiate, donc indéfinissables, et plus clairs que les mots de la définition.",
            "Preuve médicale : un mal physique peut être ressenti sans douleur, donc l'état non naturel ne suffit pas à la définir.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "theodicee",
      titre: "La théodicée d'Ibn Sīnā",
      blocs: [
        {
          b: "p",
          t: "La discussion sur le plaisir et la douleur n'est pas une curiosité de psychologie : elle conditionne le **problème du mal**. Si le plaisir n'est pas une réalité, le monde peut sembler fait surtout de peine ; si Dieu est le Bien, comment explique-t-on cette peine ? Le débat général sur la finalité, l'ordre du monde et la théodicée est traité dans « Finalité, ordre du monde et théodicée ». On ne présente ici que ce que Rāzī en retient : la théodicée d'Ibn Sīnā, et l'adversaire qu'il combat à travers elle.",
        },
        { b: "h", t: "L'adversaire : le mal prédomine" },
        {
          b: "p",
          t: "La thèse qu'Abū Bakr al-Rāzī tire de sa théorie du plaisir est que le **mal prédomine** dans ce monde. Cet argument n'est clairement exprimé dans aucune de ses œuvres conservées. On le connaît par le témoignage hostile de Maïmonide (m. 601/1204), dans le *Guide des égarés* (III, 12 ; traduction de Shlomo Pines), qui lui attribue un livre intitulé *Ilāhiyyāt* (« Science divine »).",
        },
        {
          b: "histoire",
          titre: "Le témoignage de Maïmonide",
          t: "Maïmonide rapporte, avec mépris, qu'Abū Bakr affirme qu'il y a plus de mal que de bien dans l'existant : si l'on compare le bien-être de l'homme et ses plaisirs, durant le temps de ce bien-être, avec ses douleurs, ses lourdes souffrances, ses infirmités, ses chagrins et ses calamités, on constate que son existence est une punition et un grand mal qui lui est infligé. Abū Bakr serait arrivé à cette opinion en examinant, par induction, ces malheurs. D'autres auteurs en font état : al-Ījī (*Mawāqif*), Ibn Taymiyya, et Rāzī lui-même, qui le cite dans les *Maṭālib* (IV, 409-413) pour dire que le monde est « plein » de maux.",
        },
        {
          b: "p",
          t: "Le raisonnement d'Abū Bakr est donc une **induction** : à partir des maux observés, il conclut que le mal l'emporte. Il s'appuie sur sa théorie du plaisir : si le plaisir n'est que la levée de la douleur, la balance penche d'emblée du côté de la douleur.",
        },
        { b: "h", t: "Le problème néoplatonicien" },
        {
          b: "p",
          t: "Dans la cosmologie néoplatonicienne d'Ibn Sīnā, tout émane de la Première Cause, qui est absolument bonne et dont l'effet devrait l'être aussi. L'existence du mal est donc un problème sérieux. Ibn Sīnā s'emploie à réduire la **réalité** et la **quantité** du mal, dans un monde qu'il tient pour le meilleur possible. Rāzī en donne un exposé détaillé dans les *Mabāḥith* (II) et dans son commentaire des *Ishārāt*. D'autres textes d'Ibn Sīnā (*Shifāʾ*, *Najāt*) et des Ikhwān al-Ṣafāʾ y contribuent ; Shams Inati lui a consacré une étude (*The Problem of Evil: Ibn Sīnā's Theodicy*, 2000).",
        },
        {
          b: "cartes",
          items: [
            { titre: "(i) Un mal du monde sublunaire", t: "Le mal n'apparaît que dans le monde de la génération et de la corruption, sous la sphère de la Lune." },
            { titre: "(ii) Des individus, pour un temps", t: "Il touche des individus, pendant des durées limitées, jamais des espèces entières à jamais." },
            { titre: "(iii) Mal par essence, mal par accident", t: "Le mal **par essence** est une privation : absence de vue, de vie, de science chez un humain. Il est donc un non-être. Le mal **par accident** vient de qualités qui sont des perfections chez leur agent (la brûlure du feu), et dont le bien l'emporte." },
            { titre: "(iv) La douleur comme perception", t: "La douleur est la perception, par un être sentant, du mal qu'il reçoit." },
            { titre: "(v) L'ordre cosmique", t: "Ces qualités existent pour le bien commun supérieur, l'ordre cosmique : ne pas les produire serait un mal plus grand." },
            { titre: "(vi) L'être est bon", t: "L'existence est un bien, la non-existence un mal : un être purement mauvais est inconcevable." },
            { titre: "(vii) Un mal non prédominant", t: "Le mal est abondant, mais non majoritaire : il est *aqallī* (en minorité), non *akthar*. Selon l'écho qu'en donne Rāzī, le mal est vaincu (*maghlūb*) et le bien dominant (*ghālib*)." },
          ],
        },
        {
          b: "p",
          t: "Voici l'argument, en prémisses et conclusion.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est le Bien absolu, et le monde en émane nécessairement.",
            "Une chose ne peut être à la fois existante et purement mauvaise : exister est un bien.",
            "Le mal par essence est une privation, donc un non-être.",
            "Le mal par accident accompagne des qualités qui, dans l'ensemble, apportent plus de bien que de mal.",
            "Supprimer ces qualités causerait un mal plus grand, car cela romprait l'ordre cosmique.",
            "Donc le monde est le meilleur possible, et le mal y est minoritaire.",
          ],
        },
        {
          b: "p",
          t: "Le raisonnement est donc double : **ontologique** (le mal est un manque, il n'a pas d'être propre) et **quantitatif** (le mal est moins nombreux que le bien). C'est le second volet qui va compter pour la querelle avec Rāzī.",
        },
        { b: "h", t: "Le mal dans la nature humaine : trois groupes" },
        {
          b: "p",
          t: "Dans les *Ishārāt*, Ibn Sīnā applique la même démarche à l'homme. Pourquoi les hommes sont-ils pour la plupart ignorants, dominés par le désir et la colère ? Il répartit les âmes humaines en trois groupes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Les avancés", t: "Avancés en théorie et en morale : ils connaissent un grand bonheur dans l'au-delà." },
            { titre: "(b) Les médiocres", t: "Ni avancés ni pervers : leur sort est neutre (*salāma*), avec un certain bonheur." },
            { titre: "(c) Les porteurs de traits mauvais", t: "Ils connaissent la misère dans l'au-delà." },
          ],
        },
        {
          b: "p",
          t: "Les deux extrêmes sont rares ; la plupart des hommes sont dans le groupe (b). Les groupes (a) et (b) sont sauvés (*najāt*) : ils forment la grande majorité, donc le mal dans la nature humaine est, lui aussi, non prédominant.",
        },
        {
          b: "rem",
          titre: "Rāzī a-t-il d'abord accepté cette théodicée ?",
          t: "Dans les *Mabāḥith*, l'exposé de Rāzī est si fidèle qu'on croirait qu'il adhère à la théodicée. Seules les dernières phrases suggèrent autre chose : elles renvoient à des discussions antérieures, qui demandent si Dieu est une cause nécessaire ou un agent volontaire. Sa réfutation la plus complète se trouve dans son commentaire des *Ishārāt*, qu'il juge assez détaillée pour omettre la discussion dans le *Muḥaṣṣal* (il y renvoie le lecteur). Cela s'ajoute aux indices des phases de sa pensée étudiées dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action ».",
        },
        {
          b: "retenir",
          t: [
            "Abū Bakr al-Rāzī soutient, par induction et à partir de sa théorie du plaisir, que le mal prédomine ; on le connaît surtout par Maïmonide et par Rāzī.",
            "Ibn Sīnā répond en sept points : mal sublunaire, individuel et temporaire ; mal par essence (privation) et par accident (perfections) ; ordre cosmique ; l'être est bon ; mal minoritaire.",
            "Il applique la même démarche à l'homme : trois groupes d'âmes, dont deux sont sauvés.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "douleur-mal",
      titre: "Douleur et mal : la critique de Rāzī",
      blocs: [
        {
          b: "p",
          t: "Rāzī attaque la théodicée d'Ibn Sīnā en quatre temps. Il conteste d'abord le lien entre le bien et l'existence ; il montre ensuite que la justification du « petit mal pour un grand bien » est vide ou absurde ; il oppose à l'ontologie du mal le sens ordinaire de « mal », qui est la douleur ; il demande enfin pourquoi Ibn Sīnā a besoin d'une théodicée.",
        },
        { b: "h", t: "« L'existence est le bien » : une prémisse admise, non démontrée" },
        {
          b: "p",
          t: "Pour Rāzī, l'équation bien = existence et mal = non-existence est une prémisse **généralement admise** (*mashhūra maqbūla*), qu'il n'a trouvé démontrée par personne. Les falāsifa se contentent d'un exemple : dans un meurtre, le mal ne tient ni au tueur, ni à l'arme, ni à la fragilité de la victime, mais au départ de la vie hors du corps ; seule cette négation est un mal, tous les aspects réels étant bons. Or des exemples, rappelle-t-il, ne suffisent pas à établir des prémisses scientifiques (*Mulakhkhaṣ*). On retrouve la distinction entre prémisses admises et prémisses certaines : voir « Les cinq arts ».",
        },
        {
          b: "p",
          t: "Il ajoute une difficulté de forme (*Sharḥ al-Ishārāt*). Dans « le bien est l'existence » et « le mal est la non-existence », que sont « existence » et « non-existence » : des prédicats, ou de simples explications de ce que « bien » et « mal » signifient ? Si ce sont des prédicats, les concepts de leurs sujets, « bien » et « mal », doivent être déjà conçus ; or Ibn Sīnā ne les définit pas. Si ce sont des explications, la proposition n'apprend rien sur le monde.",
        },
        { b: "h", t: "Le dilemme contre « omettre un grand bien est un grand mal »" },
        {
          b: "p",
          t: "Dans son commentaire des *ʿUyūn al-ḥikma*, Rāzī part de la perplexité des « esprits et des cœurs » devant l'abondance de la douleur. La justification que les falāsifa avancent est que le plaisir et le bénéfice sont plus répandus que la douleur et le mal, et que la part mineure de douleur est inévitable, car on ne peut obtenir ces bénéfices prépondérants sans ces dommages mineurs. Ils disent alors : « omettre un grand bien à cause d'un petit mal est un grand mal ». Rāzī y répond par un dilemme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans « omettre un grand bien est un grand mal », ou bien « mal » signifie « omission d'un bien », ou bien il signifie « douleur ».",
            "Si « mal » signifie « omission d'un bien », la phrase dit : « omettre un grand bien est omettre un grand bien ». Le prédicat répète le sujet : c'est une tautologie, vide.",
            "Si « mal » signifie « douleur », la phrase dit : « omettre un grand bien est une grande douleur ». C'est évidemment absurde : sans ces choses, il n'y aurait eu ni douleur, ni plaisir, ni mal, ni bonheur.",
            "Dans les deux cas, la justification échoue.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "Dilemme constructif. $p$ : « mal » signifie « omission d'un bien » ; $q$ : « mal » signifie « douleur » ; $r$ : la phrase est une tautologie ; $s$ : la phrase est évidemment fausse. Valide. Pour conclure que l'argument des falāsifa « échoue », il faut une prémisse de plus : ni une tautologie ni une absurdité n'établit une thèse substantielle.",
        },
        {
          b: "rem",
          titre: "Une critique sévère",
          t: "Rāzī qualifie ces opinions, dans le *Mulakhkhaṣ*, de « calamités » (*ṭāmmāt*), mot très dur. La force du dilemme dépend d'une prémisse implicite : « mal » n'aurait que ces deux sens. Un défenseur d'Ibn Sīnā contesterait cette exhaustivité : un troisième sens, celui de « défaut de perfection » ou de « ce qu'une raison bien ordonnée préférerait éviter », échappe aux deux branches. Voir le bilan critique.",
        },
        { b: "h", t: "Deux sens de « bien » chez Rāzī" },
        {
          b: "p",
          t: "On peut se demander si cette critique contredit la propre définition de Rāzī, qui voit dans le bon et le mauvais la perfection et l'imperfection (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa », section sur les trois définitions). Il n'en est rien : sa conception perfectionniste prend toujours le **percevant humain** pour référence, qu'il perçoive un aspect subjectif de perfection ou un aspect objectif dans une entité extérieure. Dire que le courage d'un héros est « bien » ne dit que l'amour du percevant pour cette qualité, en tant qu'aspect de perfection, non une bonté ontologique indépendante de tout percevant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sens perfectionniste", t: "« Bon » se dit relativement au percevant : ce vers quoi il est attiré comme perfection, subjective ou objective. C'est le sens qui sert dans la théorie de la vertu." },
            { titre: "Sens ordinaire (*ʿurf ʿāmm mashhūr*)", t: "« Mal » signifie la douleur et ce qui y mène ; « bien », le plaisir ou l'absence de douleur. C'est le sens qui compte pour le problème du mal." },
          ],
        },
        {
          b: "p",
          t: "Dans le *Sharḥ al-Ishārāt*, Rāzī écrit que, dans la convention commune, ce que les gens entendent par « mal » est la douleur et ce qui y conduit. Que la douleur soit réelle est connu immédiatement, et aucune personne sensée ne le conteste. Certains vont jusqu'à dire que le plaisir n'est que la levée de la douleur, donc irréel ; dès lors ce qu'on appelle « mal » est réel, tandis que « bien » peut renvoyer à l'absence de douleur ou au plaisir. Cela suffit à renverser l'équation d'Ibn Sīnā : le mal est ce que tout le monde éprouve, tandis que le bien peut n'être que l'absence de ce mal.",
        },
        { b: "h", t: "La douleur est une perception réelle" },
        {
          b: "p",
          t: "À propos de la douleur, Ibn Sīnā écrit une phrase ambiguë (*Najāt* ; *Shifāʾ*, *Ilāhiyyāt*) : bien que douleur et chagrin soient des propriétés réelles, non des non-êtres (*ʿadam*), ils semblent partager le sort des choses inexistantes et des imperfections. Deux lectures sont possibles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture (a)", t: "La douleur est une perception réelle d'une chose irréelle, l'imperfection ; il faut donc la traiter comme un mal irréel." },
            { titre: "Lecture (b)", t: "Elle est réelle, mais doit être rangée, en dernière analyse, comme une simple imperfection de l'homme." },
          ],
        },
        {
          b: "p",
          t: "Dans les deux cas, Rāzī reproche à Ibn Sīnā d'expédier la douleur et d'ignorer l'expérience individuelle de la souffrance. Pour lui, la douleur est une perception **réelle, simple, primaire**, reconnue immédiatement et qu'on ne peut éluder. Il distingue avec soin la perception de la douleur et la perception de sa cause objective (une blessure du corps). C'est l'expérience **subjective** de la souffrance, et non l'imperfection objective qu'on perçoit, qui est le mal, et qu'une théodicée doit justifier.",
        },
        {
          b: "p",
          t: "La postérité de cette critique chez al-Dawwānī et Mullā Ṣadrā est présentée dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        { b: "h", t: "Le reproche d'ensemble : un faux problème traité" },
        {
          b: "p",
          t: "La théodicée d'Ibn Sīnā contourne donc le vrai problème. Elle traite une question d'**ontologie** (le mal est-il un être ?) là où l'on souffre d'une question d'**expérience** (pourquoi cette peine ?). Les « esprits et les cœurs » sont perplexes devant la souffrance qu'ils voient, non devant une définition du mal.",
        },
        { b: "h", t: "Un argument ad hominem : pourquoi une théodicée ?" },
        {
          b: "p",
          t: "Rāzī pose alors une question de cohérence : pourquoi Ibn Sīnā cherche-t-il à justifier le mal ? Il n'est pas réaliste moral, et il ne voit pas le Créateur comme un agent volontaire, qui serait responsable de ses actes. L'introduction des mots « bien » et « mal » dans l'ontologie est superflue (*fuḍūl*) et déplacée. Cette tâche revient à ceux pour qui le problème est réel, parce qu'ils tiennent à la fois le réalisme moral et la libre volonté de Dieu : les muʿtazilites.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une théodicée n'est nécessaire que si Dieu est un agent libre **et** si le bien et le mal moraux sont réels.",
            "Ibn Sīnā nie les deux : Dieu est cause nécessaire, et il n'est pas réaliste moral.",
            "Donc Ibn Sīnā n'a pas à faire de théodicée.",
            "Le problème est celui des muʿtazilites.",
          ],
        },
        {
          b: "rem",
          titre: "Une critique conditionnelle",
          t: "Cet argument n'établit pas qu'aucune théodicée ne soit nécessaire ; il dit que la position d'Ibn Sīnā ne la requiert pas. Rāzī le complètera par son dilemme final, qui ferme aussi la porte aux muʿtazilites : voir la section « Pas de théodicée ». Pour les arguments muʿtazilites sur la justice divine et pour la parabole du nageur, voir « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        {
          b: "retenir",
          t: [
            "« Bien = existence » est une prémisse admise (*mashhūra*), non démontrée ; ses termes sont mal définis.",
            "Dilemme : « mal » = omission de bien, alors tautologie ; « mal » = douleur, alors absurdité.",
            "Deux sens de « bien » chez Rāzī : perfectionniste (relatif au percevant) et ordinaire (douleur et plaisir) ; la théodicée relève du second.",
            "La douleur est une perception réelle, simple, primaire ; le mal à justifier est l'expérience subjective de la souffrance.",
            "Ad hominem : Ibn Sīnā n'a pas besoin de théodicée, puisqu'il nie le réalisme moral et la volonté libre de Dieu.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "dhamm",
      titre: "Le Dhamm et les plaisirs sensoriels",
      blocs: [
        {
          b: "p",
          t: "La première section de l'épître porte sur le plaisir sensoriel. Rāzī y rappelle le postulat de départ : l'action humaine a deux motifs, fuir la douleur et chercher le plaisir (voir « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action »). La perfection, que d'autres textes posent comme seconde fin dernière (voir « Rāzī perfectionniste : vertu, perfection et prophétie »), n'est pas mentionnée ici comme motif.",
        },
        { b: "h", t: "Le plaisir est marginal" },
        {
          b: "liste",
          num: true,
          items: [
            "Toute action vise soit à écarter une douleur, soit à obtenir un plaisir.",
            "La plupart de nos actions (se vêtir, se loger) visent à écarter une douleur.",
            "Ces remèdes sont eux-mêmes gênants : le poids du vêtement, la contrainte du logis. Ce ne sont que des « moindres maux », comparables à un médicament amer.",
            "Donc le plaisir occupe une place minime, et la vie est surtout lutte contre la douleur.",
          ],
        },
        {
          b: "p",
          t: "On objectera que la santé et le confort sont des biens. Le *Sharḥ al-Ishārāt* répond que la santé n'est qu'une absence (voir « Pessimisme tardif »).",
        },
        {
          b: "p",
          t: "Seuls la nourriture et l'union charnelle donnent un vrai plaisir. Rāzī les met au centre de la section pour montrer, dit-il, leur bassesse et leur ressemblance avec les bêtes.",
        },
        { b: "h", t: "Deux thèses des philosophes, un argument rhétorique" },
        {
          b: "p",
          t: "Les poètes et les orateurs avancent trois justifications de cette bassesse : ces plaisirs sont transitoires ; ils sont inséparablement mêlés de douleurs et de dommages ; les gens vils en ont plus que les vertueux. Rāzī note que ce raisonnement suppose que ces plaisirs sont par essence un bien, à éviter seulement à cause de traits **accidentels**. C'est la différence entre défaut accidentel (durée, mélange, fréquentation) et défaut essentiel.",
        },
        {
          b: "cartes",
          items: [
            { titre: "T1 : réels mais essentiellement bas", t: "Les plaisirs sensoriels existent, mais sont avilissants par nature. Rāzī range cette thèse et ses arguments parmi les arguments rhétoriques." },
            { titre: "T2 : irréels, simple soulagement", t: "Ils ne sont pas de vrais plaisirs, seulement la levée d'une douleur. C'est la thèse sur laquelle il se concentre, parce qu'elle est peut-être démonstrative." },
          ],
        },
        {
          b: "ex",
          titre: "Trois arguments en faveur de T1",
          t: [
            "(i) **Induction** : tous les hommes vénèrent les ascètes et méprisent les jouisseurs ; la nature primordiale (*fiṭra*) atteste donc la bassesse de ces plaisirs.",
            "(ii) Les douleurs et maladies que causent la nourriture et l'union charnelle sont sévères, nombreuses, durables, souvent étendues à plusieurs organes.",
            "(iii) Le plaisir de manger s'effondre après une ou deux bouchées ; le plaisir sexuel ne se sent qu'à l'orgasme, « instant indivisible » (*al-ān alladhī lā yanqasim*).",
          ],
        },
        {
          b: "p",
          t: "Rāzī classe (i) parmi les arguments fondés sur des croyances largement admises (*mashhūrāt*) : il est rhétorique, non démonstratif (voir « Les cinq arts »).",
        },
        { b: "h", t: "L'argument du besoin préalable (T2)" },
        {
          b: "liste",
          num: true,
          items: [
            "Un objet ne donne du plaisir sensoriel que si un besoin (*ḥāja*) et un désir (*shahwa*) le précèdent.",
            "Offre des bijoux à un chien, un os à un homme : ni l'un ni l'autre n'y trouve de plaisir, faute de désir pour cet objet.",
            "Plus la faim ou l'abstinence est longue, plus le plaisir de la satisfaction est grand : l'intensité du plaisir dépend de celle du désir préalable.",
            "Donc le plaisir sensoriel est fonction de la privation : il n'est que sa levée.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "La forme que la consigne d'exercice isole. $p$ : le plaisir du repas dépend de la faim et croît avec elle. $q$ : il n'est que la levée d'un manque. La forme est valide (modus ponens). La faiblesse est dans $p → q$ : de « dépend de » on ne tire pas « n'est que ». La belle vue inattendue montre que la dépendance n'est pas universelle (voir « Qu'est-ce que le plaisir ? »).",
        },
        {
          b: "rem",
          titre: "Un argument par exemples",
          t: "L'argument procède par exemples. Il rend compte de ce que le repas plaît à qui a faim ; il ne prouve pas que le plaisir *est* la levée du manque. Rāzī lui-même réfute la thèse du soulagement dans les *Mabāḥith* et le *Mulakhkhaṣ*.",
        },
        { b: "h", t: "Une ambiguïté voulue ?" },
        {
          b: "p",
          t: "Certaines phrases hésitent : « ces états ne sont pas des plaisirs ou, s'ils le sont, ils sont extrêmement bas ». Dans un texte persuasif, cette disjonction ferme toute sortie : quelle que soit la branche, il faut éviter ces plaisirs. Elle n'engage pas l'auteur sur l'irréalité du plaisir. Pour sa position véritable, il faut lire les œuvres philosophiques.",
        },
        {
          b: "p",
          t: "La section se conclut sur un bilan quantitatif : ce qui prévaut chez les gens de ce monde est l'angoisse, l'affliction et le chagrin ; le plaisir et le bien sont très rares. C'est l'engagement pessimiste que la section suivante teste dans les œuvres philosophiques : sincère, ou artifice d'orateur ?",
        },
        {
          b: "rem",
          titre: "La deuxième section, en un coup d'œil",
          t: "La section sur les plaisirs imaginatifs raisonne par cas : pour un attribut donné (pouvoir, savoir), chacun est supérieur, égal ou inférieur aux autres. Supérieur, il suscite l'envie et la lutte ; égal, il perd l'unicité, qui est une perfection ; inférieur, il est méprisé. **Trois** cas, donc, et dans chacun on souffre. L'étude complète est dans « Rāzī conventionnaliste : convention, ordre et pouvoir ».",
        },
        {
          b: "retenir",
          t: [
            "Le plaisir est marginal : l'homme est surtout occupé à écarter des douleurs, et les remèdes sont eux-mêmes des maux moindres.",
            "T1 (réel mais bas) est rhétorique ; T2 (irréel, simple soulagement) est la thèse sérieuse.",
            "Argument du besoin préalable : le plaisir croît avec le manque ; l'inférence à « n'est que la levée » est fragile.",
            "Le texte hésite volontairement : il faut lire les œuvres philosophiques pour la position de Rāzī.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "pessimisme",
      titre: "Pessimisme tardif",
      blocs: [
        {
          b: "p",
          t: "Est-ce un engagement sincère ou un stratagème rhétorique ? Shihadeh montre, par les œuvres philosophiques tardives, qu'il s'agit d'un engagement. Le texte le plus net est le commentaire des *Ishārāt*.",
        },
        { b: "h", t: "L'argument de la prédominance de la douleur" },
        {
          b: "p",
          t: "Rāzī y est plus favorable que dans ses œuvres anciennes au déni d'Abū Bakr de la réalité du plaisir, sans l'accepter. Il argumente à partir d'exemples tirés de la vie quotidienne, comme Abū Bakr avant lui.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La santé est l'absence de maladie : ce n'est pas un plaisir.",
            "Manger, boire, s'unir, se vêtir, se loger, sentir une brise fraîche par temps chaud : ce sont des soulagements de la faim, de la soif, du désir, du froid, de la chaleur.",
            "Le plaisir réel, état existant distinct de la négation de la douleur, est « comme une goutte dans l'océan » : le plaisir d'un spectacle ou d'un son qu'on ne connaissait pas avant de le percevoir.",
            "Les douleurs sont innombrables : maladies, angoisses, peur, colère, faim, soif, labeur du métier, mauvaises odeurs, sots, mouches, puces, poux, fourmis.",
            "Donc la douleur prédomine.",
            "Si ce petit plaisir était le but de la création, Dieu connaissant la douleur, le mal prévalent serait voulu pour un bien non prévalent.",
            "Donc l'affirmation des falāsifa, que le bien prédomine, est fausse.",
          ],
        },
        {
          b: "p",
          t: "À l'objection que la santé prévaut sur la maladie, Rāzī répond que la santé est un état d'inexistence (*ḥāla ʿadamiyya*) : l'homme dépouillé de plaisir et de douleur. Rester dans la non-existence aurait alors été préférable. Il revient ailleurs sur l'idée : dans le *Tafsīr*, le plaisir est lié à la peur de sa perte (plus il est grand, plus le chagrin de sa perte est grand), et il cite des vers du poète Abū l-ʿAlāʾ al-Maʿarrī (*Saqṭ al-zand*) : le chagrin à l'heure de la mort dépasse le bonheur à l'heure de la naissance.",
        },
        { b: "h", t: "Le mal dans la nature humaine : contre les trois groupes" },
        {
          b: "p",
          t: "Contre la classification d'Ibn Sīnā, Rāzī répond en deux temps. D'abord, l'état neutre, absence de plaisir et de douleur, n'est pas un bien en soi, comme la santé, et ne peut justifier la création. Ensuite, même si on l'admet, la prémisse quantitative est fausse : la plupart des âmes n'ont certes ni opinions vraies ni fausses, mais elles ne sont pas moralement neutres, elles sont pleines de vices (désir, irascibilité, attachement à la richesse, aux choses matérielles, au rang). Les vertueux et les neutres réunis sont « comme une goutte dans l'océan ».",
        },
        { b: "h", t: "Pessimisme total ou limité ?" },
        {
          b: "p",
          t: "Rāzī n'affirme l'irréalité que de la **plupart** des plaisirs mondains, non du plaisir en tant que tel, contrairement à Abū Bakr. Il réserve donc le plaisir spirituel ; son pessimisme n'est pas global. La différence est essentielle : Abū Bakr, qui nie tout plaisir, exclurait même le plaisir spirituel.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pessimisme total (Abū Bakr)", t: "Tout plaisir est irréel, donc la vie est une peine sans compensation." },
            { titre: "Pessimisme limité (Rāzī)", t: "Les plaisirs sensibles sont surtout irréels et rares ; le plaisir spirituel reste possible, et l'au-delà en promet de grands." },
          ],
        },
        {
          b: "p",
          t: "À la fin de la section de théodicée du *Sharḥ al-Ishārāt*, Rāzī écrit à la première personne : bien que Dieu lui ait accordé le bien-être dans la plupart des conditions, s'il compare les plaisirs réels aux douleurs externes et internes qu'il a énumérées, ces plaisirs sont misérables ; sans les grands plaisirs de l'au-delà qu'il convoite, il aurait mieux valu rester inexistant. L'espoir du bonheur spirituel est la seule issue au désespoir : c'est une consolation personnelle, non une théodicée.",
        },
        {
          b: "p",
          t: "Shihadeh ajoute une objection que Rāzī accepterait : la possibilité du plaisir spirituel ne rend pas la création rationnellement justifiable. Dieu pouvait créer des âmes rationnelles parfaites et heureuses, sans matière ; Il a choisi de créer des hommes dans ce monde physique misérable.",
        },
        { b: "h", t: "L'argument retourné contre les falāsifa" },
        {
          b: "liste",
          num: true,
          items: [
            "Les falāsifa disent : le bien l'emporte, donc créer est bon (ne pas créer eût été un mal).",
            "Selon la convention (bien = plaisir), ce qui prévaut est la douleur ou sa levée, et le plaisir est rare. Même ceux qui imaginent des plaisirs sans soulagement ne donnent que des cas douteux et rares.",
            "Donc, selon **leur propre critère**, le mal prévaut ou est au mieux à égalité avec le bien, et créer serait un acte de folie (*safah*) ou de futilité (*ʿabath*).",
            "Or les falāsifa excluent que Dieu agisse par folie ou par futilité.",
            "Donc leur argument se retourne contre eux : leur propre critère condamne leur thèse.",
          ],
        },
        {
          b: "p",
          t: "À Ibn Sīnā, qui dit que séparer le bien du mal est impossible, Rāzī répond que cela suppose le déni du choix divin : un agent qui choisit pourrait créer le feu brûlant quand cela est utile et non brûlant quand cela nuit (*Mabāḥith*, II). Pour le sens de *ʿabath* et de *safah*, voir « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        { b: "h", t: "Pas de théodicée" },
        {
          b: "p",
          t: "On ne sort de ces perplexités, dit Rāzī à la fin du *Mulakhkhaṣ*, que par l'une de deux positions.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ou bien Dieu est une cause nécessaire (*mūjib*) : il n'y a ni acte libre ni responsabilité, et toute la discussion est annulée.",
            "Ou bien Dieu est un agent volontaire (*mukhtār*) : alors, si le bien et le mal étaient objectifs, Il devrait justifier la souffrance. Mais le réalisme éthique (*ḥusn* et *qubḥ* rationnels) est faux ; donc aucune justification n'est requise.",
            "Dans les deux cas, il n'y a pas de théodicée à fournir.",
          ],
        },
        {
          b: "p",
          t: "Il cite le verset qui exprime la seconde branche, qu'il tient pour la vérité claire :",
        },
        {
          b: "p",
          t: "« Il ne sera pas interrogé sur ce qu'Il fait, alors qu'eux seront interrogés » (Coran, 21:23, sourate al-Anbiyāʾ ; le texte arabe est donné dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »).",
        },
        {
          b: "p",
          t: "Shihadeh en tire cette remarque : si l'on jugeait Dieu à l'aune de la souffrance des créatures, on devrait conclure que faire exister ce monde fut une entreprise profondément cynique ; la seule position qui évite cette difficulté est la libre volonté de Dieu avec rejet du réalisme moral. Mais l'objection obvie demeure : si le bien et le mal sont objectifs, comme le disent les muʿtazilites, Dieu doit rendre compte (voir « Dieu, obligation et mensonge divin »).",
        },
        { b: "h", t: "La prémisse cachée d'Abū Bakr" },
        {
          b: "p",
          t: "Rāzī rejette de même la doctrine d'Abū Bakr, qui entend dégager Dieu, absolument bon, de la responsabilité de ce monde misérable. Selon celui-ci, l'âme est l'un des cinq éternels (avec Dieu, la matière, l'espace et le temps) ; c'est par ignorance qu'elle s'est attachée à la matière, d'où le monde. Dieu, voyant le résultat, a ensuite amélioré ce monde et y a mis la raison, qui délivre peu à peu l'âme de la matière par la métempsycose. Quand l'union cessera, le monde disparaîtra et le mal avec lui. Abū Bakr demande aussi pourquoi, si Dieu avait créé ce monde, les religions révélées le blâmeraient.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Abū Bakr suppose : « Dieu est miséricordieux et bienfaisant, donc Il ne doit pas faire un acte qui cause douleur et dommage ».",
            "Cette prémisse est le rationalisme moral (*ḥusn* et *qubḥ ʿaqliyyān*).",
            "Rāzī la nie : Dieu fait ce qu'Il veut.",
            "Donc le mythe cosmogonique n'est pas nécessaire, même si l'on accepte un pessimisme aussi extrême.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "La forme de l'argument d'Abū Bakr (modus tollens). $p$ : Dieu a créé ce monde où l'on souffre. $q$ : Dieu a fait un acte qui cause douleur et dommage. Abū Bakr tient $¬q$, parce que Dieu est miséricordieux et bienfaisant, et il en conclut $¬p$. L'argument est valide. Rāzī ne conteste pas la forme ; il conteste $¬q$, qui suppose que Dieu *ne doit pas* causer de douleur, c'est-à-dire le rationalisme moral qu'il rejette.",
        },
        {
          b: "retenir",
          t: [
            "Rāzī soutient que la douleur prédomine : santé = absence, plaisirs réels rarissimes, douleurs innombrables.",
            "Son pessimisme est limité : le plaisir spirituel et l'au-delà restent possibles, contrairement à Abū Bakr.",
            "L'argument des falāsifa se retourne : si le mal prédomine, créer serait insensé ou futile selon leur critère.",
            "Dilemme final : cause nécessaire, ou agent volontaire sans réalisme moral ; dans les deux cas, pas de théodicée (Coran 21:23).",
            "Abū Bakr suppose, sans le dire, le rationalisme moral ; Rāzī le nie.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "bilan",
      titre: "Bilan critique, prolongements et tradition textuelle",
      blocs: [
        { b: "h", t: "Évaluer Rāzī" },
        {
          b: "cartes",
          items: [
            { titre: "Ce qui est fort", t: "L'attention à l'expérience subjective de la souffrance ; l'économie de l'argument ad hominem ; l'usage du manṭiq (concept premier, mashhūrāt) pour trier ce qui démontre de ce qui persuade." },
            { titre: "Le dilemme est-il exhaustif ?", t: "« Mal » peut signifier « privation » ou « ce qui, tout compte fait, vaut moins » : un troisième sens échappe à la tautologie comme à l'absurdité. Un défenseur d'Ibn Sīnā le fera valoir." },
            { titre: "La balance est-elle bien tenue ?", t: "Rāzī compte des plaisirs rares et des douleurs innombrables, mais sans mesurer intensités et durées ; sa propre expérience personnelle sert de test. L'argument est inductif, donc révisable." },
            { titre: "La sortie volontariste a un prix", t: "Si Dieu n'a pas à se justifier, l'affirmation de Sa bonté perd en contenu moral pour un réaliste. C'est le débat entre ashʿarites et muʿtazilites (voir « Rāzī contre le réalisme muʿtazilite et éthique divine »)." },
          ],
        },
        { b: "h", t: "Prolongements" },
        {
          b: "p",
          t: "La thèse que le plaisir est négatif et la douleur positive est reprise bien plus tard par Schopenhauer (*Le Monde comme volonté et comme représentation*, 1818, livre IV), pour qui toute satisfaction n'est que la cessation d'un manque ; c'est un pessimisme **total**, que Rāzī ne partage pas. Le problème du mal, de Leibniz (*Essais de théodicée*, 1710) à J. L. Mackie (« Evil and Omnipotence », *Mind*, 1955), est traité dans « Finalité, ordre du monde et théodicée ». Maïmonide (*Guide*, III, 10-12) défend, contre ce pessimisme, que le mal est privation et que le bien l'emporte. Pour le plaisir chez les Anciens, voir « Bonheur, sagesse et vertus ».",
        },
        { b: "h", t: "Annexe : manuscrits, titres et édition de l'épître" },
        {
          b: "p",
          t: "Shihadeh publie l'épître pour la première fois, en annexe de son livre (2006). Elle est conservée en sept manuscrits localisés, dont cinq lui sont accessibles. Le plus ancien, à Berlin (Staatsbibliothek), est daté de 610/1214, quatre ans après la mort de Rāzī : la transmission est donc très proche de l'auteur. Un manuscrit de Princeton (Garrett) date de 677/1278-1279. L'édition critique repose sur trois manuscrits ; deux autres, accessibles à Shihadeh, dérivent de celui de Princeton. Le texte a été normalisé selon l'orthographe moderne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "*Dhamm ladhdhāt al-dunyā*", t: "« Blâme des plaisirs de ce monde » : le titre le plus authentique ; une note finale de l'auteur, conservée seulement dans le manuscrit de Berlin, nomme la deuxième section celle du blâme des plaisirs imaginaires." },
            { titre: "Autres titres", t: "*Risāla fī dhamm al-dunyā* (abréviation), *Taḥqīr al-ladhdhāt* (« Mépris des plaisirs »), *Risāla fī l-ladhdhāt al-maṭlūba fī l-dunyā*, *Aqsām al-ladhdhāt* (« Divisions des plaisirs ») ; ces deux derniers viennent de l'introduction et décrivent le contenu en surface." },
            { titre: "Mentions anciennes", t: "Al-Qifṭī, Ibn Abī Uṣaybiʿa, al-Ṣafadī ; plus tard Ibn Taymiyya et Ibn Qayyim al-Jawziyya. Rāzī parle tantôt de *kitāb*, tantôt de *risāla*." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Sept manuscrits ; le plus ancien est daté de 610/1214.",
            "Le titre le plus sûr est *Dhamm ladhdhāt al-dunyā*.",
            "L'épître est éditée pour la première fois dans le livre de Shihadeh (2006).",
          ],
        },
      ],
    },
  ],
  exercices: [
    // Niveau 1
    { id: "e01", niveau: 1, notions: ["epitre"], type: "vraifaux", affirmation: "Le *Dhamm ladhdhāt al-dunyā* date de 604/1208, deux ans avant la mort de Rāzī.", juste: true, pourquoi: "Rāzī meurt en 606/1210 ; l'épître est une œuvre de la fin de sa vie." },
    {
      id: "e02", niveau: 1, notions: ["epitre"], type: "qcm",
      question: "Selon quel critère les trois sections du *Dhamm* sont-elles distinguées ?",
      options: [
        o("Les trois grandes facultés de perception : sens, imagination, intellect.", "Plaisir sensoriel, imaginatif et intellectuel correspondent à ces trois facultés.", true),
        o("Les trois obligations religieuses : prière, jeûne, aumône.", "L'épître ne suit pas un plan rituel."),
        o("Les trois écoles de théologie : ashʿarites, muʿtazilites, falāsifa.", "Elle ne se découpe pas par écoles."),
        o("Les trois phases de la vie de Rāzī.", "Le plan est thématique, non biographique."),
      ],
    },
    {
      id: "e03", niveau: 1, notions: ["trois-plaisirs"], type: "qcm",
      question: "À quelle perfection répond le plaisir imaginatif (*khayālī*) ?",
      options: [
        o("La perfection atteinte dans l'association avec autrui : pouvoir, rang, renommée.", "Les facultés internes perçoivent ces perfections sociales.", true),
        o("La perfection théorique de l'âme.", "C'est la perfection à laquelle répond le plaisir intellectuel."),
        o("La satisfaction des appétits du corps.", "C'est le domaine du plaisir sensoriel."),
        o("La perfection de Dieu.", "Elle n'est pas une perfection « subjective » de ce type."),
      ],
    },
    { id: "e04", niveau: 1, notions: ["textes"], type: "vraifaux", affirmation: "Le plus ancien manuscrit connu du *Dhamm* est daté de 610/1214.", juste: true, pourquoi: "Il s'agit du manuscrit de Berlin, copié quatre ans après la mort de Rāzī." },
    { id: "e05", niveau: 1, notions: ["trois-plaisirs"], type: "nombre", question: "Combien de types de plaisir Rāzī distingue-t-il (intellectuel, sensoriel, ...) ?", reponse: 3, pourquoi: "Trois : intellectuel, sensoriel et imaginatif, selon la faculté qui perçoit la perfection." },
    { id: "e06", niveau: 1, notions: ["theories"], type: "vraifaux", affirmation: "Pour Ibn Sīnā, le plaisir est la perception de ce qui convient (*idrāk al-mulāʾim*).", juste: true, pourquoi: "La douleur est symétriquement la perception de ce qui est contraire (*munāfī*)." },
    // Niveau 2
    {
      id: "e07", niveau: 2, notions: ["theories"], type: "qcm",
      question: "Quelle est la position propre de Rāzī sur la nature du plaisir ?",
      options: [
        o("Un état perçu irréductible, concept premier et indéfinissable.", "Plaisir et douleur sont connus de façon immédiate ; une définition n'ajouterait que de l'obscur.", true),
        o("Le retour à l'état naturel.", "C'est la thèse d'Abū Bakr al-Rāzī, que Rāzī réfute."),
        o("La perception de ce qui convient.", "C'est la définition d'Ibn Sīnā, qu'il rejette aussi."),
        o("Une simple illusion.", "Il tient plaisir et douleur pour réels, au moins comme états perçus."),
      ],
    },
    { id: "e08", niveau: 2, notions: ["dispositions"], type: "vraifaux", affirmation: "Pour Rāzī, l'âme étant une substance unique, l'engagement dans un plaisir crée des dispositions qui dominent l'âme et la détournent des autres engagements.", juste: true, pourquoi: "Les facultés de perception sont des attributs d'une seule substance : l'attention absorbée par l'une manque aux autres." },
    {
      id: "e09", niveau: 2, notions: ["refutation"], type: "qcm",
      question: "Quel exemple Rāzī oppose-t-il à la thèse que tout plaisir est la levée d'une douleur ?",
      options: [
        o("Le plaisir d'une belle vue qu'on n'avait pas désirée à l'avance.", "Aucune douleur ne le précède : le changement d'état n'est qu'accidentel au plaisir.", true),
        o("Le plaisir de boire après la soif.", "Il confirme au contraire la thèse du soulagement."),
        o("Le plaisir de dormir.", "Rāzī ne s'appuie pas sur cet exemple."),
        o("La douleur d'une blessure.", "C'est un cas de douleur, non de plaisir."),
      ],
    },
    { id: "e10", niveau: 2, notions: ["hedonisme-ordinaire"], type: "vraifaux", affirmation: "Rāzī emprunte explicitement son premier argument contre l'hédonisme ordinaire à Épicure.", juste: false, pourquoi: "Il ne cite pas Épicure : il reprend le thème d'Ibn Sīnā et d'Abū Bakr al-Rāzī. Le rapprochement avec Épicure est celui du commentateur." },
    {
      id: "e11", niveau: 2, notions: ["epitre"], type: "qcm",
      question: "Quelle différence de registre sépare le *Dhamm* d'*al-Nafs wa-l-rūḥ* ?",
      options: [
        o("Le *Dhamm* est un texte moral à tournure rhétorique ; *al-Nafs wa-l-rūḥ* est démonstratif.", "C'est pourquoi on lit le *Dhamm* à la lumière des œuvres philosophiques.", true),
        o("Le *Dhamm* est démonstratif, *al-Nafs wa-l-rūḥ* rhétorique.", "C'est l'inverse."),
        o("Les deux sont des traités démonstratifs.", "Seul *al-Nafs wa-l-rūḥ* l'est ; le *Dhamm* est écrit pour persuader."),
        o("Les deux sont des ouvrages de pure rhétorique.", "*Al-Nafs wa-l-rūḥ* est rédigé dans une méthode démonstrative."),
      ],
    },
    { id: "e12", niveau: 2, notions: ["textes"], type: "vraifaux", affirmation: "Le titre le plus authentique de l'épître est *Taḥqīr al-ladhdhāt*.", juste: false, pourquoi: "C'est *Dhamm ladhdhāt al-dunyā*, en accord avec la note finale de l'auteur ; *Taḥqīr al-ladhdhāt* est un titre secondaire." },
    {
      id: "e13", niveau: 2, notions: ["plaisir-intellectuel"], type: "qcm",
      question: "Comment Rāzī dit-il qu'on peut accepter avec certitude le plaisir intellectuel ?",
      options: [
        o("En l'éprouvant (*dhawq*).", "Il ne se prouve pas logiquement ; seule l'expérience personnelle le garantit.", true),
        o("En le démontrant par un syllogisme.", "Il juge qu'on ne peut le prouver ainsi."),
        o("En s'en remettant au consensus des philosophes.", "Ce n'est pas son critère ici : les philosophes n'ont donné que des directives et des attraits."),
        o("En le déduisant de la définition du plaisir.", "Il tient le plaisir pour indéfinissable."),
      ],
    },
    { id: "e14", niveau: 2, notions: ["plaisir-intellectuel"], type: "vraifaux", affirmation: "Rāzī nie l'existence du plaisir intellectuel, faute de preuve démonstrative.", juste: false, pourquoi: "Il ne le nie pas : ce qu'on ne peut prouver n'est pas pour autant à rejeter." },
    {
      id: "e15", niveau: 2, notions: ["dispositions"], type: "qcm",
      question: "Que dit le « dilemme du cœur » ?",
      options: [
        o("Plus le cœur se préoccupe d'autre chose que Dieu, plus il est privé de la contemplation divine.", "La relation est inverse entre attention aux créatures et contemplation.", true),
        o("Plus le cœur contemple Dieu, plus il s'occupe des créatures.", "C'est le contraire."),
        o("Le cœur peut tout contempler à la fois.", "L'âme unique ne le permet pas."),
        o("Le cœur est insensible à la contemplation.", "Ce n'est pas la thèse."),
      ],
    },
    // Niveau 3
    {
      id: "e16", niveau: 3, notions: ["dhamm-sensoriel"], type: "formaliser",
      phrase: "Si le plaisir du repas dépend de la faim et croît avec elle, alors il n'est que la levée d'un manque.",
      dictionnaire: { p: "le plaisir du repas dépend de la faim et croît avec elle", q: "le plaisir du repas n'est que la levée d'un manque" },
      attendue: "p → q",
    },
    {
      id: "e17", niveau: 3, notions: ["dhamm-sensoriel"], type: "validite",
      premisses: ["p → q", "p"], conclusion: "q",
      consigne: "p : le plaisir du repas dépend de la faim et croît avec elle ; q : il n'est que la levée d'un manque. La forme est-elle valide ? (Remarque : la première prémisse est contestable, comme le montre la belle vue inattendue.)",
    },
    {
      id: "e18", niveau: 3, notions: ["dhamm-sensoriel", "theories"], type: "qcm",
      question: "Dans le *Dhamm*, quelle thèse Rāzī retient-il comme seule peut-être démonstrative ?",
      options: [
        o("T2 : ces plaisirs ne sont pas réels, ils ne sont que le soulagement d'une douleur.", "C'est la thèse que Rāzī juge peut-être démonstrative ; T1 et ses arguments (consensus, maux mêlés, brièveté) sont rhétoriques.", true),
        o("T1 : ces plaisirs sont réels mais essentiellement bas.", "Il la classe parmi les arguments rhétoriques."),
        o("Que tous les plaisirs sont des biens.", "Ce n'est ni T1 ni T2."),
        o("Que seul le plaisir intellectuel existe.", "Ce n'est pas l'objet de cette section."),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["refutation"], type: "validite",
      premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "p : tout plaisir est la levée d'une douleur antérieure ; q : le plaisir de la belle vue inattendue est précédé d'une douleur. La réfutation de Rāzī est-elle valide ?",
    },
    {
      id: "e20", niveau: 3, notions: ["theodicee-sina"], type: "qcm",
      question: "Quel exemple Ibn Sīnā donne-t-il d'un mal par accident ?",
      options: [
        o("La brûlure causée par le feu, qualité qui est une perfection chez son agent.", "Le mal accompagne une perfection dont le bien l'emporte.", true),
        o("L'absence de vue chez un homme.", "C'est un mal par essence, une privation."),
        o("La mort naturelle de l'espèce.", "Il nie que des espèces entières périssent à jamais."),
        o("L'ignorance.", "Elle relève plutôt du mal par essence."),
      ],
    },
    { id: "e21", niveau: 3, notions: ["theodicee-sina"], type: "vraifaux", affirmation: "Pour Ibn Sīnā, le mal peut être abondant, mais il reste minoritaire (*aqallī*) dans l'ensemble de l'être.", juste: true, pourquoi: "Il ne nie pas son abondance ; il nie qu'il prédomine." },
    {
      id: "e22", niveau: 3, notions: ["douleur-reelle"], type: "qcm",
      question: "Que reproche Rāzī à la théodicée d'Ibn Sīnā à propos de la douleur ?",
      options: [
        o("Elle traite une question d'ontologie et ignore l'expérience subjective de la souffrance.", "Le vrai problème est la douleur ressentie, perception réelle et primaire.", true),
        o("Elle tient la douleur pour une illusion que la raison dissipe.", "Ibn Sīnā la tient pour réelle en tant que perception ; le reproche est de la traiter à l'écart de l'expérience."),
        o("Elle fait de la douleur le seul bien.", "Ce n'est pas le reproche."),
        o("Elle méconnaît la révélation.", "Le reproche est philosophique, non scripturaire."),
      ],
    },
    { id: "e23", niveau: 3, notions: ["douleur-reelle"], type: "vraifaux", affirmation: "Rāzī confond la perception de la douleur et celle de sa cause objective, comme une blessure.", juste: false, pourquoi: "Il les distingue avec soin : c'est la douleur subjective qui est le mal à justifier." },
    {
      id: "e24", niveau: 3, notions: ["dilemme-omission"], type: "formaliser",
      phrase: "Ou bien « mal » signifie « omission d'un bien », ou bien « mal » signifie « douleur ».",
      dictionnaire: { p: "« mal » signifie « omission d'un bien »", q: "« mal » signifie « douleur »" },
      attendue: "p ∨ q",
    },
    // Niveau 4
    {
      id: "e25", niveau: 4, notions: ["dilemme-omission"], type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s"], conclusion: "r ∨ s",
      consigne: "p : « mal » signifie « omission d'un bien » ; q : « mal » signifie « douleur » ; r : la phrase est une tautologie ; s : la phrase est évidemment fausse. Le dilemme constructif de Rāzī est-il valide ?",
    },
    {
      id: "e26", niveau: 4, notions: ["dilemme-omission"], type: "validite",
      premisses: ["p ∨ q", "p → r"], conclusion: "r",
      consigne: "Même schéma, mais on oublie la seconde branche : p ∨ q, p → r, donc r. Est-ce valide ?",
    },
    {
      id: "e27", niveau: 4, notions: ["predominance"], type: "qcm",
      question: "Pourquoi Rāzī tient-il la santé pour un « état d'inexistence » ?",
      options: [
        o("Parce qu'elle est l'absence de maladie : l'homme dépouillé de plaisir et de douleur.", "Elle n'est donc pas un plaisir, et rester dans la non-existence serait préférable.", true),
        o("Parce que la santé est un plaisir intense.", "C'est l'inverse de sa thèse."),
        o("Parce que le corps n'existe pas.", "Ce n'est pas l'argument."),
        o("Parce que Dieu l'a interdite.", "Sans rapport."),
      ],
    },
    { id: "e28", niveau: 4, notions: ["theodicee-sina"], type: "nombre", question: "Dans les *Ishārāt*, en combien de groupes Ibn Sīnā répartit-il les âmes humaines ?", reponse: 3, pourquoi: "Les avancés, les médiocres (sort neutre), les porteurs de traits mauvais ; les deux premiers groupes sont sauvés." },
    { id: "e29", niveau: 4, notions: ["pessimisme-limite"], type: "vraifaux", affirmation: "Contrairement à Abū Bakr al-Rāzī, Rāzī ne nie pas le plaisir en tant que tel : son pessimisme est limité aux plaisirs mondains.", juste: true, pourquoi: "Il réserve le plaisir spirituel et les grands plaisirs de l'au-delà." },
    {
      id: "e30", niveau: 4, notions: ["pessimisme-limite", "epitre"], type: "qcm",
      question: "Que montre la phrase « ces états ne sont pas des plaisirs ou, s'ils le sont, ils sont extrêmement bas » ?",
      options: [
        o("Une disjonction rhétorique qui ferme toute sortie, sans engager Rāzī sur l'irréalité du plaisir.", "Le registre persuasif explique l'ambiguïté.", true),
        o("Un aveu que le plaisir n'existe pas.", "Le texte ne permet pas de l'affirmer : l'épître hésite, et la position de Rāzī se lit dans ses œuvres philosophiques."),
        o("Une démonstration que le plaisir sensoriel est irréel.", "L'épître est un texte moral, qui cherche à persuader plus qu'à démontrer."),
        o("Une thèse de l'hédonisme ordinaire, que Rāzī approuve.", "Rāzī réfute cet hédonisme ; la phrase vise à détourner du plaisir sensoriel."),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["sans-theodicee"], type: "qcm",
      question: "Quel est le dilemme final de Rāzī sur la théodicée ?",
      options: [
        o("Cause nécessaire : le débat est annulé ; agent volontaire sans réalisme moral : rien à justifier (Coran 21:23).", "Dans les deux cas il n'y a pas de théodicée à fournir.", true),
        o("Dieu est bon, donc le mal n'existe pas.", "Il tient au contraire le mal pour réel et prédominant."),
        o("Il faut une théodicée muʿtazilite.", "Il la rejette."),
        o("Le monde est le meilleur possible.", "C'est la thèse d'Ibn Sīnā qu'il critique."),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["sans-theodicee"], type: "validite",
      premisses: ["p ∨ q", "p → r", "q → r"], conclusion: "r",
      consigne: "p : Dieu est une cause nécessaire ; q : Dieu est un agent volontaire, sans réalisme moral ; r : il n'y a pas de théodicée à fournir. L'argument par cas est-il valide ?",
    },
    {
      id: "e33", niveau: 4, notions: ["sans-theodicee"], type: "qcm",
      question: "Quelle prémisse cachée Rāzī conteste-t-il dans l'argument d'Abū Bakr « Dieu est miséricordieux, donc Il n'a pas créé ce monde misérable » ?",
      options: [
        o("Un acte divin doit se conformer à la miséricorde et au bien (rationalisme moral).", "Rāzī la nie : Dieu fait ce qu'Il veut.", true),
        o("Dieu est miséricordieux.", "Il ne le conteste pas ; il conteste que la miséricorde oblige Dieu."),
        o("Le monde est misérable.", "Il le concède, jusqu'au pessimisme extrême."),
        o("L'âme est éternelle.", "C'est une autre thèse d'Abū Bakr, non la prémisse cachée."),
      ],
    },
    // Niveau 5
    {
      id: "e34", niveau: 5, notions: ["sans-theodicee"], type: "validite",
      premisses: ["p ∨ q", "p → r", "¬p"], conclusion: "r",
      consigne: "Une variante : p ∨ q, p → r, ¬p, donc r. Est-ce valide ? (Cherche un contre-modèle.)",
    },
    {
      id: "e35", niveau: 5, notions: ["douleur-reelle"], type: "qcm",
      question: "Quelle est la forme de l'argument ad hominem de Rāzī contre Ibn Sīnā ?",
      options: [
        o("Une théodicée n'est requise que si Dieu est agent libre et si le bien et le mal moraux sont réels ; Ibn Sīnā nie les deux ; donc il n'en a pas besoin.", "L'argument est conditionnel : il vise la cohérence d'Ibn Sīnā, non la nécessité absolue d'une théodicée.", true),
        o("Ibn Sīnā est un impie ; donc sa thèse est fausse.", "Rāzī ne raisonne pas ainsi."),
        o("Ibn Sīnā se contredit sur l'existence du mal.", "Le reproche est autre."),
        o("Ibn Sīnā ignore la physique.", "Hors sujet."),
      ],
    },
    {
      id: "e36", niveau: 5, notions: ["theories"], type: "qcm",
      question: "Rāzī rejette-t-il la définition d'Abū Bakr (retour à l'état naturel) et celle d'Ibn Sīnā (perception du convenable) ?",
      options: [
        o("Les deux : celle d'Abū Bakr par le plaisir imprévu, celle d'Ibn Sīnā parce que « plaisir » est plus clair que « convenable ».", "Le plaisir est un état perçu immédiatement, donc indéfinissable.", true),
        o("Seulement celle d'Abū Bakr, qui nie la réalité du plaisir.", "Il rejette aussi celle d'Ibn Sīnā, qu'il juge moins claire que le défini."),
        o("Seulement celle d'Ibn Sīnā, qui est trop vague.", "Il rejette aussi celle d'Abū Bakr, réfutée par le plaisir imprévu."),
        o("Aucune des deux : il adopte celle d'Ibn Sīnā en la précisant.", "Il rejette les deux, et refuse toute définition."),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["predominance"], type: "formaliser",
      phrase: "Si la douleur prédomine et si ce petit plaisir était le but de la création, alors le mal prévalent serait voulu pour un bien non prévalent.",
      dictionnaire: { p: "la douleur prédomine", q: "ce petit plaisir est le but de la création", r: "le mal prévalent est voulu pour un bien non prévalent" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "e38", niveau: 5, notions: ["hedonisme-ordinaire"], type: "validite",
      premisses: ["p", "q", "(p ∧ q) → r"], conclusion: "r",
      consigne: "p : le plaisir sensoriel n'est que la fin d'une douleur ; q : la fin d'une douleur n'est pas un bien positif ; r : le plaisir sensoriel ne peut fonder le bonheur. La forme est-elle valide ? Où se trouve la vraie difficulté ?",
    },
    {
      id: "e39", niveau: 5, notions: ["trois-plaisirs"], type: "vraifaux", affirmation: "Dans *al-Nafs wa-l-rūḥ*, Rāzī écrit qu'en réalité le plaisir et la perfection ne diffèrent pas : il appelle plaisir ce qui est agréable au corps, perfection ce qui l'est à l'esprit.", juste: true, pourquoi: "Ce qui est agréable conduit à la perfection de l'état de celui qui jouit, et ce qui est perfection est agréable : ce sont deux faces concomitantes. En contexte moral, il nomme pourtant les perfections du corps des plaisirs sensoriels, parce qu'elles sont éphémères." },
    {
      id: "e40", niveau: 5, notions: ["dilemme-omission"], type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s", "r → t", "s → t"], conclusion: "t",
      consigne: "p : « mal » = omission d'un bien ; q : « mal » = douleur ; r : tautologie ; s : fausseté évidente ; t : la phrase n'établit rien. Le dilemme complet est-il valide ? Sur quoi repose sa force réelle ?",
    },
  ],
};
