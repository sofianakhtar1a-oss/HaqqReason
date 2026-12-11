import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const ameDualisme: Chapitre = {
  id: "ame-dualisme",
  titre: "Âme, corps et dualisme",
  resume:
    "Les grandes conceptions du rapport âme-corps : dualisme de Platon et de Descartes, hylémorphisme d'Aristote, interactionnisme, occasionnalisme, parallélisme, épiphénoménisme et dualisme des propriétés ; critiques de Ryle, de Wittgenstein et de la représentation ; monisme et physicalisme ; émergence ; trois domaines irréductibles ; survie, mort et âme ; vocabulaire de l'âme.",
  notions: [
    { id: "vocabulaire", nom: "Vocabulaire de l'âme : psychè, anima et animus, pneuma, âtman, archée, incorporel" },
    { id: "platon-aristote", nom: "Platon et Aristote : âme distincte du corps, âme forme du corps (hylémorphisme), trois âmes" },
    { id: "distinction", nom: "Descartes : deux substances, argument de la distinction réelle et ses objections" },
    { id: "mecanisme", nom: "Descartes : corps-machine, union substantielle, glande pinéale" },
    { id: "interaction", nom: "Le problème de l'interaction : Élisabeth, clôture causale, appariement, interactionnisme" },
    { id: "variantes", nom: "Occasionnalisme, parallélisme, épiphénoménisme, dualisme des propriétés" },
    { id: "ryle-wittgenstein", nom: "Ryle et Wittgenstein : erreur de catégorie, savoir-faire, langage privé, scarabée" },
    { id: "representation", nom: "Théâtre cartésien, représentation et cognition située (Heidegger, Gibson)" },
    { id: "physicalisme", nom: "Monisme et physicalisme : arguments, matérialisme périmé, rasoir d'Ockham" },
    { id: "ecarter", nom: "Peut-on écarter le dualisme ? Dogmatisme, agnosticisme, première personne (Bitbol)" },
    { id: "emergence", nom: "Émergence : faible et forte, émergentisme" },
    { id: "stratification", nom: "Stratification des niveaux et superstrat inaccessible" },
    { id: "trois-domaines", nom: "Trois domaines irréductibles : physique, psychique, spirituel" },
    { id: "survie", nom: "Survie, mort et âme : argument de la mort, dormeur, psychopannychie, barzakh, transmigration" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "ame-definitions",
      titre: "L'âme : définitions et traditions",
      blocs: [
        {
          b: "p",
          t: "Que veut-on dire quand on affirme qu'un être humain a une âme ? Avant d'argumenter pour ou contre le dualisme, il faut savoir de quoi l'on parle : selon les traditions, le mot recouvre un souffle, un principe de vie, une forme du corps, une substance pensante, une réalité qui survit. Ce chapitre suit une seule question : *quel rapport y a-t-il entre l'âme (ou l'esprit) et le corps ?* Il passe par les définitions et les traditions (section 1), le dualisme de Descartes (2) et ses variétés (3), les critiques du dualisme et de la représentation (4), le monisme et le physicalisme (5), l'émergence (6), la thèse de trois domaines irréductibles (7) et la survie (8).",
        },
        {
          b: "p",
          t: "Deux frontières. Ce que la tradition islamique dit de l'âme (*nafs*, *rūḥ*, Rāzī, l'homme volant d'Ibn Sīnā) est exposé dans le chapitre « Âme et volonté dans la tradition islamique » : ici, on prend le dualisme comme **thèse philosophique**, et l'on renvoie. Les théories physicalistes de l'esprit (identité, fonctionnalisme, éliminativisme, Davidson, Kim) ont leur chapitre, « Identité, fonctionnalisme et causalité mentale » : on n'en rappelle que ce qui sert.",
        },
        { b: "h", t: "Un mot, plusieurs choses" },
        {
          b: "def",
          titre: "âme",
          t: [
            "Dans les traditions qui en posent une, l'**âme** est le principe en vertu duquel un corps vit, sent, pense ou veut. Les doctrines diffèrent sur sa nature (souffle, forme, substance, harmonie) et sur son rapport au corps : séparable ou non, préexistante ou non, survivante ou non. L'adjectif **animique** se dit de ce qui relève de l'âme.",
            "Le vocabulaire se complique parce que l'on distingue souvent l'âme de l'**esprit**, mais pas de la même façon selon les langues et les auteurs. Le français « esprit » et l'anglais *mind* ne se recouvrent pas ; voir le chapitre « Qu'est-ce que la philosophie de l'esprit ? ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "*Psychè* (grec)", t: "À l'origine le souffle de vie, ce qui quitte le mourant. Chez Platon, le principe qui pense et dirige ; chez Aristote, le principe de toute vie, y compris celle des plantes." },
            { titre: "*Anima* et *animus* (latin)", t: "*Anima* : le souffle, le principe vital. *Animus* : l'esprit au sens de l'intellect, du siège de la pensée et de la volonté, aussi du courage. L'opposition « *animus*, âme collective des bêtes ; *anima*, âme individuée qui survit », que propose Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004), n'est pas un usage latin : c'est une distinction de l'auteur, à présenter comme telle." },
            { titre: "*Pneuma* et *spiritus*", t: "Souffle, vent. Les stoïciens en font un souffle chaud, *corporel*, qui pénètre le monde et chaque vivant. Dans le Nouveau Testament, *pneuma* désigne l'esprit ; la Vulgate le traduit par *spiritus*, d'où le français « esprit »." },
            { titre: "*Nous* (grec)", t: "L'intellect, la partie de l'âme qui connaît les vérités universelles. C'est à lui qu'Aristote réserve une éventuelle séparabilité (voir plus bas)." },
            { titre: "*Nefesh* et *ruaḥ* (hébreu)", t: "*Nefesh* : l'être vivant, la vie, parfois « gorge » ou « désir ». *Ruaḥ* : le souffle, le vent, l'esprit. Aucune des deux ne désigne une substance séparable au sens de Platon." },
            { titre: "*Nafs* et *rūḥ* (arabe)", t: "Deux termes centraux de la psychologie islamique ; leurs sens, leurs usages coraniques et leurs théories (Rāzī, Ibn Sīnā) sont étudiés au chapitre « Âme et volonté dans la tradition islamique »." },
            { titre: "*Ātman* (sanskrit)", t: "Le soi, le principe profond de la personne, dans les Upaniṣads. Dans l'Advaita Vedānta (Śaṅkara, VIIIe siècle environ), il est identique à *brahman*, la réalité ultime. Le bouddhisme classique enseigne l'inverse, *anātman* : il n'y a pas de soi permanent." },
            { titre: "Archée", t: "Chez Paracelse (1493-1541), la force vitale et organisatrice propre à chaque corps. C'est un vocabulaire de médecine et d'alchimie, pas de métaphysique de l'âme." },
          ],
        },
        {
          b: "rem",
          titre: "Incorporel, acorporalité, empsychose : mots de la source",
          t: [
            "Est **incorporel** (ou *acorporel*) ce qui n'a pas de corps. Les stoïciens classent sous ce nom quatre réalités : le *lekton* (le « exprimable », ce que signifie une phrase), le vide, le lieu et le temps ; pour eux, l'âme, elle, est un corps (un souffle). À l'inverse, Platon tient l'âme pour incorporelle. Un même mot « incorporel » recouvre donc des choses très différentes : ne le prends jamais comme synonyme de « spirituel ». Pour le lieu, le vide et le temps, voir le domaine « Philosophie de la nature ». *Corporéiser* ou *incorporer* : donner un corps à ce qui n'en avait pas.",
            "**Empsychose** : mot rare et savant que la source emploie pour l'union de l'âme et du corps, l'animation d'un corps par une âme. À ne pas confondre avec la *métempsychose*, le passage d'une âme d'un corps à un autre (voir la section 8).",
          ],
        },
        {
          b: "rem",
          titre: "Le Coran et le rūḥ",
          t: [
            "« وَيَسْـَٔلُونَكَ عَنِ ٱلرُّوحِ قُلِ ٱلرُّوحُ مِنْ أَمْرِ رَبِّى وَمَآ أُوتِيتُم مِّنَ ٱلْعِلْمِ إِلَّا قَلِيلًا » (Coran 17:85). Traduction : « Ils t'interrogent sur l'esprit. Dis : l'esprit relève de l'ordre de mon Seigneur, et il ne vous a été donné de la science que peu. »",
            "Le verset ne définit pas le *rūḥ*. Les commentateurs l'ont entendu de plusieurs manières, et les théologiens et philosophes en ont tiré des théories divergentes, rapportées au chapitre « Âme et volonté dans la tradition islamique ». Retiens ici que la tradition de l'islam elle-même distingue *rūḥ* et *nafs* et qu'elle reconnaît que la réalité du *rūḥ* excède ce que la science humaine en dit : c'est une raison de ne pas confondre cette notion avec celle d'« esprit » (*mind*) de la philosophie contemporaine.",
          ],
        },
        { b: "h", t: "Platon : une âme distincte du corps" },
        {
          b: "p",
          t: "Pour Platon (428/427-348/347 av. J.-C.), l'âme est une réalité **distincte** du corps, incorporelle, qui pense et qui dirige. Elle est comme enfermée dans le corps (jeu de mots *sôma*, « corps », *sèma*, « tombe » ou « signe », dans le *Gorgias* et le *Cratyle*) et se libère dans la mort pour qui a vécu en philosophe. Dans le *Phédon*, Socrate, le jour de sa mort, en donne plusieurs preuves.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**L'argument des contraires** (70c-72e) : les contraires naissent les uns des autres (le grand du petit, le chaud du froid) ; de même, le vivant naît du mort et le mort du vivant. Les âmes existent donc avant la naissance et après la mort.",
            "**La réminiscence** (72e-77a) : nous connaissons l'égal en soi sans l'avoir jamais perçu dans les choses ; nous l'avons donc connu avant la naissance.",
            "**L'affinité avec les Formes** (78b-84b) : l'âme ressemble à ce qui est invisible, simple et immuable (les Formes) plus qu'à ce qui est visible, composé et périssable (le corps). Elle est donc plutôt indissoluble.",
            "**L'argument final** (102a-107b) : l'âme apporte la vie ; or une chose ne peut admettre le contraire de ce qu'elle apporte. L'âme n'admet donc pas la mort : elle est immortelle ou, si le corps meurt, elle se retire ou périt, et elle ne périt pas.",
          ],
        },
        {
          b: "p",
          t: "Deux objections célèbres, faites dans le dialogue même. Simmias propose que l'âme soit à la manière d'une **harmonie** : l'harmonie d'une lyre est invisible et belle, et pourtant elle ne survit pas à la destruction de l'instrument. Cébès accorde que l'âme dure plus longtemps qu'un corps, comme un tisserand survit à plusieurs manteaux, mais soutient qu'elle peut s'user à la fin. L'idée de Simmias est l'ancêtre des thèses qui font de l'âme une propriété d'organisation du corps ; elle prépare le fonctionnalisme.",
        },
        {
          b: "p",
          t: "Dans la *République* (livre IV), Platon propose en outre une **tripartition** de l'âme : une partie rationnelle (*logistikon*), une partie du cœur ou irascible (*thymoeides*, siège du courage et de l'indignation) et une partie désirante (*epithymetikon*, siège des appétits). La justice de l'âme est l'harmonie de ces parties sous la conduite de la raison. La sagesse, elle, est la vertu de la seule partie rationnelle. Le *Phèdre* en donne l'image du char ailé : l'aurige (la raison) mène deux chevaux, l'un docile, l'autre rétif.",
        },
        {
          b: "piege",
          titre: "Platon et Descartes : pas la même âme",
          t: "On range volontiers Platon et Descartes sous la même étiquette de « dualisme ». Il y a pourtant une différence décisive. Pour Platon, l'âme est le **principe de la vie** : un corps vivant l'est parce qu'une âme l'anime, et l'argument final du *Phédon* le suppose. Pour Descartes, l'âme est une **chose qui pense** et rien d'autre : la vie du corps, y compris celle des animaux, s'explique mécaniquement (section 2). Le dualisme cartésien est plus étroit et plus radical.",
        },
        { b: "h", t: "Aristote : l'âme, forme du corps" },
        {
          b: "def",
          titre: "hylémorphisme",
          t: [
            "L'**hylémorphisme** (grec *hylè*, matière, et *morphè*, forme) est la thèse d'Aristote (384-322 av. J.-C.) selon laquelle tout être naturel est un composé de matière et de forme. Pour un vivant, la forme est l'**âme** : elle n'est ni une chose ajoutée au corps ni une substance séparée, mais l'organisation qui fait de cette matière le corps d'un vivant.",
            "Aristote la définit dans le *De l'âme* (II, 1, 412a27-28) comme l'**entéléchie première** (l'accomplissement, la réalisation) d'un corps naturel qui a la vie en puissance. « Première » s'oppose à « seconde » : posséder la capacité de voir est l'entéléchie première, voir effectivement est l'entéléchie seconde. L'image : si l'œil était un animal, la vue serait son âme ; un œil mort n'est plus un œil que de nom.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Âme végétative", t: "Nutrition, croissance, reproduction : ce que les plantes ont, et que tout vivant a." },
            { titre: "Âme sensitive", t: "Sensation, désir, mouvement : ce que les animaux ont en plus." },
            { titre: "Âme rationnelle", t: "Pensée et raisonnement : l'homme seul." },
          ],
        },
        {
          b: "p",
          t: "On dit couramment qu'Aristote distingue trois « âmes » (*De l'âme*, II, 2-3 ; III). Il vaut mieux dire : trois **niveaux de capacités** d'une même âme, chaque niveau supérieur contenant les inférieurs, comme le triangle est contenu dans le quadrilatère. La source de Jean Alphonse y lit un embryon d'âme dans tout organisme et attribue l'âme humaine proprement dite à l'âge des décisions morales : c'est une thèse de l'auteur, que la tradition ne partage pas (elle place l'animation, selon les écoles, à la conception ou plus tard ; en islam, un hadith célèbre, rapporté par al-Bukhārī et Muslim, parle d'un ange envoyé insuffler l'esprit après un temps de formation du fœtus).",
        },
        {
          b: "piege",
          titre: "Une citation d'Aristote retournée",
          t: "La définition d'Aristote est parfois citée à l'appui de la survie de l'âme. C'est l'inverse de son esprit : si l'âme est la forme d'un corps organisé, elle n'existe pas sans lui, comme la vue n'existe pas sans l'œil (*De l'âme*, II, 2 : l'âme n'est pas un corps, mais elle n'est pas sans corps). Une seule exception possible : l'**intellect agent** (*nous poiètikos*, III, 5), que le texte dit séparable, impassible et immortel. Que veut dire exactement ce passage, et s'il s'agit d'un intellect individuel, est l'une des plus anciennes querelles d'interprétation (Alexandre d'Aphrodise, Averroès, Thomas d'Aquin).",
        },
        {
          b: "histoire",
          titre: "Thomas d'Aquin : une forme subsistante",
          t: "Thomas d'Aquin (1225-1274) reprend l'hylémorphisme : l'âme est la forme du corps (*Somme de théologie*, I, q. 76). Mais il soutient que l'âme intellectuelle est **subsistante**, car l'acte de penser n'a pas besoin d'un organe corporel : elle survit donc à la mort du corps, même si elle est alors incomplète et attend la résurrection pour retrouver son corps. C'est une position intermédiaire entre le dualisme platonicien et l'hylémorphisme strict. La métaphysique de la forme et de la matière est traitée au chapitre « Substance, accident, matière et forme » du domaine « Métaphysique ».",
        },
        { b: "h", t: "Plotin, Spinoza et d'autres cartographies" },
        {
          b: "p",
          t: "Plotin (205-270) place l'âme au troisième rang de ses trois hypostases, après l'Un et l'Intellect (*Ennéades*). Un auteur moderne a parlé à ce propos de « Trinité déifiée » : c'est un anachronisme chrétien, la triade plotinienne n'est pas la Trinité. Chez Plotin, l'âme est une réalité intermédiaire, tournée vers l'Intellect et vers le monde sensible.",
        },
        {
          b: "p",
          t: "La même source définit l'âme, « de façon récente », comme une réalité mixte entre le matériel et le spirituel qui assure la survie individuée, entre une « nature naturée » et une « nature naturante ». La distinction *natura naturans* / *natura naturata* vient de la scolastique ; Spinoza la reprend dans l'*Éthique* (I, 29, scolie) pour distinguer Dieu comme cause libre de toute chose (nature naturante) et l'ensemble de ce qui suit de la nécessité de sa nature (nature naturée). La définition de la source n'est donc pas de Spinoza, mais emploie son vocabulaire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Psychognosie", t: "La connaissance de l'âme (grec *psychè*, âme, et *gnôsis*, connaissance) : la psychologie rationnelle des anciens." },
            { titre: "Psychostasie", t: "La pesée des âmes ou des destins : le cœur du défunt pesé contre la plume de Maât devant le tribunal d'Osiris (Égypte), ou Zeus pesant les destins d'Achille et d'Hector (*Iliade*, XXII). Le thème du jugement par la balance est universel." },
            { titre: "Psychopannychie", t: "Le sommeil de l'âme entre la mort et la résurrection : voir la section 8." },
            { titre: "Trichotomie", t: "Division de l'homme en corps (*sôma*), âme (*psychè*) et esprit (*pneuma*) : saint Paul, 1 Thessaloniciens 5, 23. Elle est discutée avec le modèle ternaire d'Alphonse à la section 7." },
          ],
        },
        {
          b: "retenir",
          t: [
            "« Âme » ne désigne pas la même chose chez Platon (principe de vie incorporel et séparable), Aristote (forme du corps), les stoïciens (souffle corporel), Plotin (hypostase) et Descartes (substance pensante).",
            "L'hylémorphisme d'Aristote n'est pas un dualisme : l'âme est la forme d'un corps organisé, et la définition par l'entéléchie première ne prouve pas la survie.",
            "Le *Phédon* donne quatre preuves de l'immortalité ; deux objections (Simmias, Cébès) y sont déjà faites.",
            "Les mots arabes, sanskrits et latins de l'âme ne se recouvrent pas : *nafs* et *rūḥ* sont traités à part.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "descartes-dualisme",
      titre: "Descartes et le dualisme",
      blocs: [
        {
          b: "histoire",
          titre: "René Descartes (1596-1650)",
          t: "Le dualisme moderne naît dans le *Discours de la méthode* (1637, quatrième partie) et surtout les *Méditations métaphysiques* (1641 ; seconde méditation pour le cogito, sixième pour la distinction réelle de l'âme et du corps). Les *Principes de la philosophie* (1644) en donnent la systématisation, et *Les passions de l'âme* (1649) la physiologie. La correspondance avec la princesse Élisabeth de Bohême (1618-1680), à partir de 1643, en révèle la difficulté majeure.",
        },
        {
          b: "def",
          titre: "dualisme de substances",
          t: [
            "Le **dualisme de substances** est la thèse qu'il existe deux sortes de substances, irréductibles l'une à l'autre : la substance **pensante** (*res cogitans*, l'esprit ou l'âme) et la substance **étendue** (*res extensa*, la matière, le corps). Pour Descartes, une substance est une chose qui n'a besoin que d'elle-même (et de Dieu) pour exister (*Principes*, I, 51) ; chacune a un **attribut principal** : la pensée pour l'âme, l'étendue pour le corps (I, 53).",
            "Les modes de la substance pensante sont les pensées (douter, vouloir, imaginer, sentir) ; ceux de la substance étendue sont la figure, la grandeur, le mouvement. Il n'y a pas de pensée étendue, ni de matière qui pense.",
          ],
        },
        { b: "h", t: "L'argument de la distinction réelle" },
        {
          b: "p",
          t: "Dans la sixième *Méditation*, Descartes montre que l'âme peut exister sans le corps. L'argument, dans sa forme usuelle, part de ce que je conçois clairement et distinctement.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Je conçois clairement et distinctement que j'existe comme chose qui pense, sans avoir besoin de concevoir quoi que ce soit d'étendu. (de la seconde méditation : je peux douter de tout corps, non de ma pensée)",
            "Ce que je conçois clairement et distinctement comme séparé peut être séparé, au moins par la toute-puissance de Dieu. (principe)",
            "Donc ma pensée peut exister sans corps : l'âme est **réellement distincte** du corps.",
          ],
        },
        {
          b: "p",
          t: "Un second argument part de la **divisibilité** : le corps, étendu, est divisible à volonté ; l'esprit, un et indivisible (je ne conçois pas des « parties » de mon vouloir ou de ma faculté de sentir, sinon à titre de facultés d'une seule chose). Donc l'esprit n'est pas un corps. Descartes ajoute que mon esprit n'est pas « logé » dans mon corps comme un pilote en son navire : les sensations de douleur et de faim montrent que je lui suis uni de façon plus étroite (*Méditations*, VI).",
        },
        {
          b: "p",
          t: "Pour Descartes, cette distinction réelle fonde la **possibilité** de la survie de l'âme, non son effectivité : dans la *Synopsis* des Méditations, il note que la substance incorruptible de nature pourrait toujours être anéantie par Dieu. L'argument dit donc : *rien dans la nature du corps n'entraîne la mort de l'âme*.",
        },
        { b: "h", t: "Les objections à l'argument" },
        {
          b: "cartes",
          items: [
            { titre: "Arnauld : une idée peut être incomplète", t: "Antoine Arnauld (Quatrièmes objections, 1641) remarque qu'on peut concevoir clairement un triangle rectangle sans penser au rapport entre les côtés (le théorème de Pythagore), et douter de ce rapport ; on n'en conclut pas qu'un triangle rectangle puisse exister sans lui. De même, concevoir l'esprit sans le corps ne prouve pas qu'il en soit séparable, si ma connaissance de l'esprit est incomplète. Descartes répond qu'une idée **complète** (assez pour connaître la chose comme substance) ne demande pas d'être **adéquate** (exhaustive), et que l'esprit est connu complètement comme substance par la pensée seule." },
            { titre: "Concevable n'est pas possible", t: "Le pas de « je puis concevoir A sans B » à « A peut exister sans B » est un pas du conceptuel au métaphysique. Les modernes, après Kripke, exigent de distinguer ce que l'on imagine de ce qui est possible (voir « Identité, fonctionnalisme et causalité mentale », section 2). Les dualistes répondent que la conceivabilité *claire et distincte*, appuyée sur une analyse des essences, est un guide sûr de la possibilité." },
            { titre: "Le principe de Leibniz mal appliqué", t: "Je puis douter que mon corps existe, non que je pense ; donc je ne suis pas mon corps. Mais « douter que » crée un contexte où la substitution de termes identiques peut échouer : on peut douter que Cicéron soit Tullius sans qu'ils soient deux. L'argument demande que la différence soit dans les choses, non seulement dans ce que je sais d'elles." },
            { titre: "L'indivisibilité", t: "L'unité du moi est-elle telle que Descartes la décrit ? Les cas cliniques de cerveaux divisés (voir « Qu'est-ce que la philosophie de l'esprit ? ») et les dissociations de conscience invitent à la nuancer. Un physicaliste ajoute qu'un système peut être unifié sans être simple." },
            { titre: "Kant : le paralogisme", t: "De l'unité du « je pense » on ne peut conclure à une âme substantielle simple (voir « Qu'est-ce que la philosophie de l'esprit ? », section « Tensions et dilemmes »)." },
          ],
        },
        { b: "h", t: "Le corps vivant comme machine" },
        {
          b: "p",
          t: "L'autre moitié de la doctrine est un **mécanisme biologique** : pour Descartes, le corps humain et le corps des animaux sont des machines, des « automates », dont le mouvement s'explique par la disposition de leurs organes et par les « esprits animaux » (de fines particules qui circulent dans les nerfs), sans âme motrice. Les bêtes, privées de pensée et de langage véritable, sont des machines complètes (*Discours*, cinquième partie).",
        },
        {
          b: "histoire",
          titre: "La montre et le mort (*Les passions de l'âme*, I, art. 5-6)",
          t: "Descartes refuse de dire que la mort vienne du départ de l'âme. Il dit que le corps vivant diffère du corps mort comme une montre ou tout autre automate, montée et ayant en elle le principe corporel de ses mouvements, diffère de la même montre rompue, quand le ressort est brisé. La mort vient donc de la corruption d'une partie principale du corps ; l'âme, elle, quitte un corps qui ne peut plus la servir. C'est le contraire de Platon : la vie n'est pas affaire d'âme, c'est une affaire de mécanique.",
        },
        {
          b: "piege",
          titre: "Descartes : l'âme n'est pas le principe de la vie",
          t: "Chez Platon et Aristote, l'âme rend vivant. Chez Descartes, elle **pense**, et rien d'autre. D'où la conséquence que le corps est autonome et que la mort du corps est un accident mécanique. Cela explique pourquoi le dualisme cartésien pose si durement le problème de l'union.",
        },
        { b: "h", t: "L'union : une troisième notion primitive" },
        {
          b: "p",
          t: "Si l'âme et le corps sont deux substances sans rien de commun, comment s'unissent-elles ? Descartes répond à Élisabeth (lettre du 21 mai 1643) qu'il y a trois « notions primitives » : celle de l'**âme** (la pensée), celle du **corps** (l'étendue et le mouvement) et celle de **l'union** de l'âme et du corps, dont dépendent les sensations et les passions. Chaque notion se connaît par elle-même : l'âme par la pure intellection, le corps par l'intellection aidée de l'imagination, l'union « très clairement » par les sens et par la vie ordinaire. Dans une lettre suivante (28 juin 1643), il lui conseille même de ne pas trop méditer sur la métaphysique pour garder cette notion. L'union n'est donc ni une explication de l'interaction ni un simple fait : c'est une donnée première, qu'il refuse de réduire.",
        },
        {
          b: "p",
          t: "Dans *Les passions de l'âme* (art. 31-32) et le *Traité de l'homme* (rédigé au début des années 1630, publié après sa mort), Descartes localise le point de contact dans la **glande pinéale** (l'épiphyse), organe unique et central du cerveau : les esprits animaux y agissent sur l'âme, et l'âme y modifie leur cours. Le choix tient à son caractère impair et à sa situation ; il n'a pas de justification expérimentale qui tienne aujourd'hui, mais il est l'une des premières localisations de l'interface âme-corps.",
        },
        {
          b: "rem",
          titre: "Où se rencontrent-ils ? Sloterdijk",
          t: "Peter Sloterdijk (*Sphères I. Bulles*) reprend, à sa manière, la question d'Élisabeth : si la pensée n'est pas étendue et le corps l'est, où la rencontre a-t-elle lieu ? Pour lui, le dualisme cartésien évite de penser le lieu de la rencontre, et il en tire l'image d'une chose pensante qui se retire dans une forteresse sans monde. L'objection de lieu est ancienne ; la réponse cartésienne est que l'âme n'est pas *dans* un lieu à la façon d'un corps, mais qu'elle agit là où elle est unie. On voit que le débat porte moins sur un point de l'espace que sur la possibilité d'une action sans contact : voir la section 3.",
        },
        {
          b: "rem",
          titre: "Descartes et le sens : l'idée ne ressemble pas à son objet",
          t: "Le dualisme a une conséquence pour la théorie du sens. Descartes (*Dioptrique*, Discours IV) soutient que nos idées et les images du cerveau n'ont pas à ressembler aux choses, comme des mots n'ont pas à ressembler à ce qu'ils signifient : le sens ne peut plus s'expliquer par la ressemblance. Spinoza accepte qu'une idée vraie s'accorde avec son objet (*Éthique*, I, axiome 6), mais rappelle que l'idée du cercle n'est pas elle-même ronde : c'est une idée, non une figure. De là le recours à un autre modèle du sens, par exemple celui de Frege ; voir « Sens, référence, vérité et signification » (domaine « Philosophie du langage »).",
        },
        {
          b: "retenir",
          t: [
            "Pour Descartes, il y a deux substances : la pensée (inétendue, indivisible) et l'étendue (divisible) ; l'union de l'homme est une troisième notion primitive.",
            "L'argument de la distinction réelle conclut de la clarté de la conception à la séparabilité possible ; Arnauld, puis les modernes, objectent qu'une conception peut être incomplète ou que le concevable n'est pas toujours possible.",
            "Descartes mécanise le corps (montre, bête-machine) : l'âme n'est pas le principe de la vie.",
            "La difficulté de l'interaction est contenue dans la doctrine dès l'origine ; les sections suivantes en suivent les variantes.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "dualismes-variantes",
      titre: "Interaction, occasionnalisme, parallélisme, épiphénoménisme : les variétés du dualisme",
      blocs: [
        {
          b: "p",
          t: "Si l'âme et le corps sont deux, quel rapport ont-ils ? La question est restée la même depuis Descartes, et les réponses forment une carte. Les quatre premières supposent deux substances ; la cinquième garde une seule substance mais deux sortes de propriétés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Interactionnisme", t: "L'âme agit sur le corps (volonté, mouvement) et le corps sur l'âme (sensation, douleur). Descartes ; au XXe siècle, Popper et Eccles." },
            { titre: "Occasionnalisme", t: "Aucune des deux ne cause rien en l'autre : Dieu produit le mouvement à l'occasion de la volition et la sensation à l'occasion du mouvement. Geulincx, Malebranche." },
            { titre: "Parallélisme", t: "Deux séries d'événements, l'une dans l'âme, l'autre dans le corps, qui se correspondent sans influence mutuelle, en vertu d'un accord établi d'avance. Leibniz (harmonie préétablie)." },
            { titre: "Épiphénoménisme", t: "Le corps cause des états mentaux, qui ne causent rien en retour. Huxley (1874) ; Jackson (1982)." },
            { titre: "Dualisme des propriétés", t: "Une seule substance (le cerveau, ou l'organisme), mais des propriétés mentales irréductibles aux propriétés physiques. Broad, Chalmers." },
          ],
        },
        { b: "h", t: "L'objection de la princesse Élisabeth" },
        {
          b: "p",
          t: "Dans ses lettres de 1643, Élisabeth de Bohême demande à Descartes comment l'âme, « n'étant qu'une substance pensante », peut déterminer les esprits animaux à produire des actions volontaires. Elle ajoute qu'il lui serait plus facile de concéder la matière et l'étendue à l'âme que de lui accorder la capacité de mouvoir un corps. L'argument, reconstruit, est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Mouvoir un corps, c'est le toucher et le pousser : il faut du contact entre choses étendues. (prémisse mécaniste)",
            "L'âme est inétendue : elle n'a ni surface ni lieu à la manière des corps. (dualisme)",
            "Une chose inétendue ne peut ni toucher ni pousser. (de 1 et 2)",
            "Donc l'âme ne peut pas mouvoir le corps ; et, symétriquement, un corps ne peut pas affecter l'âme.",
          ],
        },
        {
          b: "p",
          t: "Descartes répond de deux façons. D'abord, notre idée de la force qui meut est tirée de notions comme la pesanteur, que les scolastiques concevaient comme une qualité réelle qui pousse le corps vers le centre sans contact : nous pouvons concevoir de même l'action de l'âme. Ensuite, l'union de l'âme et du corps est une notion primitive, que l'on connaît par l'expérience ordinaire plutôt qu'en la déduisant (section 2). Élisabeth n'est pas pleinement satisfaite, et l'objection demeure : la prémisse 1 est celle du mécanisme de Descartes lui-même, que la physique newtonienne (action à distance, puis champs) a rendue moins contraignante, mais le problème a pris une forme plus générale.",
        },
        { b: "h", t: "Le problème moderne : clôture, conservation, appariement" },
        {
          b: "p",
          t: "L'objection moderne n'est plus celle du contact mais celle de la **clôture causale** : tout événement physique qui a une cause en a une cause physique suffisante. Si c'est vrai, une volition non physique ne peut rien changer au mouvement du bras. Sa version contemporaine est l'argument d'exclusion de Kim, étudié au chapitre « Identité, fonctionnalisme et causalité mentale » (section 7). Pour un dualiste interactionniste, la réponse est de **refuser la clôture** : le cerveau n'est pas un système fermé. Deux difficultés spécifiques s'ajoutent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conservation de l'énergie", t: "Une action de l'âme sur le cerveau ajouterait ou retirerait de l'énergie ou de la quantité de mouvement. Descartes pensait que l'âme ne change que la *direction* des esprits animaux, non leur quantité de mouvement ; Leibniz a objecté (1686) que la quantité de mouvement au sens de Descartes (masse par vitesse, sans égard à la direction) n'est pas ce qui se conserve, et soutenu que la direction totale se conserve elle aussi. Les dualistes répondent que les lois de conservation valent pour les systèmes isolés : si l'âme est une cause extérieure au système physique, ces lois ne sont pas violées mais seulement inapplicables. Les physicalistes rétorquent que rien n'indique que le cerveau soit un système ouvert à une influence non physique." },
            { titre: "Le problème de l'appariement (Kim)", t: "Jaegwon Kim (*Lonely Souls*, 2001) demande ce qui fait que *cette* âme agit sur *ce* corps et non sur un autre. Pour deux corps physiques, la relation spatiale suffit à fixer qui agit sur qui. Des âmes sans lieu n'ont pas de relation de ce genre. Réponses : l'appariement est fixé par une loi causale directe, ou par l'origine de l'âme dans un cerveau déterminé (William Hasker, *The Emergent Self*, 1999), ou encore par une localisation spatiale de l'âme, que certains dualistes acceptent." },
          ],
        },
        { b: "h", t: "Interactionnisme contemporain : Popper et Eccles" },
        {
          b: "p",
          t: "Karl Popper (1902-1994) et John Eccles (1903-1997, prix Nobel de physiologie en 1963 pour ses travaux sur la synapse) défendent ensemble l'interactionnisme dans *The Self and Its Brain* (1977). Popper distingue trois « mondes » : le monde 1 des choses physiques, le monde 2 des états de conscience, le monde 3 des produits de l'esprit (théories, problèmes, œuvres), qui ont leur objectivité. Le moi actif sélectionne et organise les événements du cerveau.",
        },
        {
          b: "p",
          t: "Eccles a ensuite formulé (en 1990 puis, avec Friedrich Beck, en 1992) une hypothèse précise : des unités mentales qu'il appelle **psychons** agiraient sur des faisceaux de dendrites du cortex (les *dendrons*) en augmentant la probabilité de libération de vésicules synaptiques, selon un mécanisme quantique qui échapperait à la violation des lois de conservation. La plupart des neurobiologistes tiennent l'hypothèse pour spéculative. Attention au mot : Jean Alphonse emploie aussi *psychons*, mais dans un autre sens : les individuations mentales de l'aperception, dicibles mais non encore communicables.",
        },
        { b: "h", t: "L'occasionnalisme" },
        {
          b: "p",
          t: "Arnold Geulincx (1624-1669) et Nicolas Malebranche (1638-1715, *De la recherche de la vérité*, 1674-1675) tirent la leçon d'Élisabeth : si l'âme ne peut mouvoir le corps, c'est qu'aucune créature ne le peut. La seule vraie cause est Dieu. Quand je veux lever le bras, ma volition est l'**occasion** pour Dieu de produire le mouvement ; quand ma main touche le feu, le mouvement est l'occasion de la douleur. L'argument de Malebranche : une vraie cause est liée à son effet par un lien nécessaire, et seule la volonté d'un être tout-puissant a un tel lien avec ses effets. Le prix est élevé : toute efficacité des créatures disparaît. Leibniz y voit un miracle perpétuel.",
        },
        {
          b: "rem",
          titre: "Et en kalām ?",
          t: "La théologie ashʿarite soutient que Dieu crée à chaque instant les accidents (dont le mouvement du corps et la volition) ; la structure rappelle l'occasionnalisme, mais les arguments (atomisme, toute-puissance, acquisition ou *kasb*) et les enjeux (responsabilité de l'homme) sont propres. Voir le chapitre « Causalité naturelle et divine, occasionnalisme » du domaine « Philosophie de la nature » et « Âme et volonté dans la tradition islamique ».",
        },
        { b: "h", t: "Le parallélisme : l'harmonie préétablie" },
        {
          b: "p",
          t: "Leibniz (1646-1716) distingue trois façons d'expliquer l'accord de l'âme et du corps (*Système nouveau*, 1695 ; *Éclaircissement*, 1696) : l'**influx** (la voie commune, celle de Descartes), l'**assistance** (celle de Malebranche) et l'**harmonie préétablie**. Image des deux horloges : deux horloges parfaitement réglées s'accordent sans qu'aucune agisse sur l'autre. Dieu a créé l'âme et le corps de telle sorte que chacun suive ses propres lois et que leurs séries correspondent. Cette solution est exposée avec la monadologie au chapitre « Leibniz : perception, conscience et petites perceptions ».",
        },
        {
          b: "piege",
          titre: "Spinoza n'est pas un parallélisme de substances",
          t: "On range parfois Spinoza (1632-1677) parmi les parallélistes à cause de l'*Éthique*, II, 7 : « L'ordre et la connexion des idées est le même que l'ordre et la connexion des choses. » Mais Spinoza n'a pas deux substances : il y a une seule substance, et l'esprit et le corps sont la même chose exprimée sous deux attributs, la pensée et l'étendue. C'est un monisme à double aspect, non un dualisme.",
        },
        { b: "h", t: "L'épiphénoménisme sous sa forme dualiste" },
        {
          b: "p",
          t: "La définition de l'épiphénoménisme a été donnée au chapitre « Identité, fonctionnalisme et causalité mentale » (section 7) : les états mentaux sont des sous-produits sans efficacité causale. On l'examine ici sous sa forme **dualiste**, où le mental est réellement distinct du physique mais causalement inerte. C'est la position qui sauve la clôture causale du physique en abandonnant l'efficacité du mental. Thomas Henry Huxley (1825-1895) l'énonce en 1874 (« On the Hypothesis that Animals are Automata, and its History ») : la conscience accompagne le fonctionnement du cerveau comme le sifflet de la locomotive accompagne la machine, sans la faire avancer. Frank Jackson la défend pour les qualia en 1982 (« Epiphenomenal Qualia ») avant de l'abandonner. Elle est le choix de qui accepte à la fois la clôture et l'irréductibilité de l'expérience.",
        },
        { b: "h", t: "Les objections à l'épiphénoménisme" },
        {
          b: "argument",
          premisses: ["(p ∧ q) → ¬r", "q", "r"],
          conclusion: "¬p",
          legende: "$p$ : « la conscience n'a aucun pouvoir causal » ; $q$ : « la sélection naturelle ne façonne que ce qui a des effets sur la survie » ; $r$ : « la conscience a été façonnée par la sélection ». Le schéma est valide ; l'épiphénoméniste conteste $r$.",
        },
        {
          b: "p",
          t: "L'**objection évolutionniste** (James, puis beaucoup d'autres) dit que la conscience est si élaborée (plaisir et douleur orientent le comportement) qu'elle doit avoir été sélectionnée, donc avoir un effet. L'épiphénoméniste nie la prémisse $r$ : la conscience est un **sous-produit** de traits du cerveau qui, eux, ont été sélectionnés (les écoinçons de Saint-Marc de Venise, image de Gould et Lewontin (1979) : ils résultent nécessairement des arcs qui portent la voûte, sans être le but de l'architecte). Il reste à expliquer pourquoi le plaisir est si bien accordé à l'utile.",
        },
        {
          b: "p",
          t: "L'**objection du jugement phénoménal** : si la conscience ne cause rien, alors nos paroles et nos jugements sur elle (« j'ai mal », « je suis conscient ») ne sont pas causés par elle ; ils auraient lieu à l'identique chez un être sans conscience. Comment alors savons-nous que nous sommes conscients ? David Chalmers (1996) formule ce paradoxe et le résout par une relation de connaissance directe qui ne passe pas par la causalité ordinaire. Beaucoup jugent la réponse insuffisante.",
        },
        {
          b: "p",
          t: "Jean Alphonse en tire une version simple : si la conscience n'avait aucune efficacité causale, elle n'aurait pu ni évoluer ni être décrite par nous. Il emploie, d'autre part, les mots *épiphénomène* et *épiphénoménie* dans un sens plus large et propre : la conscience de soi est pour lui un épiphénomène du mental, lui-même sous-jacent à l'« endocosmique » ; *épiphénoménie* désigne aussi des transformations qui détruisent l'ancien pour produire le nouveau, sans cumul. Le mot *morontiel* (fonctions morontielles) appartient au *Livre d'Urantia*, texte spirituel américain du XXe siècle, qui désigne ainsi un niveau intermédiaire entre le matériel et le spirituel : il n'a pas de statut en philosophie de l'esprit. Kim, enfin, voit dans l'épiphénoménisme une conséquence qu'il faut éviter à tout prix, et c'est ce qui le pousse vers la réduction fonctionnelle.",
        },
        { b: "h", t: "Le dualisme des propriétés" },
        {
          b: "def",
          titre: "dualisme des propriétés",
          t: "Le **dualisme des propriétés** est la thèse selon laquelle il n'existe qu'une sorte de substance (matérielle), mais que certaines de ses propriétés, les propriétés mentales ou phénoménales, sont irréductibles à ses propriétés physiques. Il est compatible avec le physicalisme des substances et se distingue du dualisme cartésien. Ses formes : l'**émergentisme** (Broad, 1925 : propriétés nouvelles qui surgissent à un niveau d'organisation, voir la section 6), l'épiphénoménisme de propriétés (Jackson, 1982) et le **dualisme naturaliste** de Chalmers (*The Conscious Mind*, 1996 : les propriétés phénoménales sont fondamentales, liées aux propriétés physiques par des lois psychophysiques).",
        },
        {
          b: "p",
          t: "L'argument principal de Chalmers est l'argument de la **conceivabilité** : (1) un duplicata physique exact de moi, sans conscience (un « zombie »), est concevable ; (2) ce qui est concevable est métaphysiquement possible ; (3) donc la conscience n'est pas logiquement impliquée par le physique ; (4) donc elle n'est pas purement physique. Il est cousin de l'argument de Kripke contre l'identité (chapitre « Identité, fonctionnalisme et causalité mentale »). Il est discuté, avec celui de Mary (Jackson), au chapitre « Conscience, qualia et phénoménologie ». Le monisme anomal de Davidson est parfois accusé d'être un dualisme des propriétés qui ne dit pas son nom : voir le même chapitre (section 6).",
        },
        {
          b: "retenir",
          t: [
            "Cinq façons de lier âme et corps : interaction, occasionnalisme (Dieu cause tout), parallélisme (accord préétabli), épiphénoménisme (corps vers âme seulement), dualisme des propriétés (une substance, deux sortes de propriétés).",
            "L'objection d'Élisabeth (comment l'inétendu meut-il l'étendu ?) a deux formes modernes : la clôture causale du physique et le problème de l'appariement.",
            "L'interactionnisme moderne (Popper-Eccles) est spéculatif ; l'occasionnalisme sacrifie l'efficacité des créatures ; le parallélisme demande une harmonie préétablie.",
            "L'épiphénoménisme se heurte aux objections évolutionniste et du jugement phénoménal ; il ne se réfute pas par un simple « c'est absurde ».",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "critiques-dualisme",
      titre: "Critiques du dualisme et de la représentation",
      blocs: [
        {
          b: "p",
          t: "Les critiques du dualisme ne viennent pas toutes du matérialisme. Trois cibles se distinguent. Ryle et Wittgenstein attaquent la **grammaire** qui fait de l'esprit une chose cachée. Dennett attaque l'**image** d'un spectateur intérieur. Heidegger et ses héritiers attaquent le **modèle représentationnel** de l'esprit, que le dualisme partage avec le cognitivisme. On a vu au chapitre « Qu'est-ce que la philosophie de l'esprit ? » (section « Ryle, Wittgenstein et le langage ») les définitions de base (fantôme dans la machine, erreur de catégorie, langage privé) ; on les approfondit ici.",
        },
        { b: "h", t: "Ryle : l'argument de la régression" },
        {
          b: "p",
          t: "Gilbert Ryle (1900-1976) donne à *La notion d'esprit* (*The Concept of Mind*, 1949) deux cibles : ce qu'il nomme la « doctrine officielle » (les corps sont dans l'espace et soumis aux lois mécaniques ; les esprits ne sont pas dans l'espace, ne sont pas soumis à ces lois, et chacun est seul à connaître ses états) et l'hypothèse « para-mécanique » qui en découle (l'esprit cause le comportement par des processus intérieurs, comme le corps cause des mouvements). Son diagnostic est que la doctrine range le mental dans une mauvaise catégorie logique. Autre exemple que celui de l'université : un étranger qui assiste à un match de cricket et demande, après avoir vu les batteurs, les lanceurs et les gardiens, lequel d'entre eux apporte l'« esprit d'équipe ». L'esprit d'équipe n'est pas un membre de plus : c'est la manière dont les autres jouent.",
        },
        {
          b: "def",
          titre: "savoir-faire et savoir-que (*knowing how* et *knowing that*)",
          t: [
            "Pour Ryle, **savoir que** (savoir que Paris est la capitale de la France) et **savoir comment** ou **savoir-faire** (savoir nager, jouer aux échecs, plaisanter) sont deux choses distinctes, et la seconde n'est pas réductible à la première.",
            "Contre la « légende intellectualiste » (une action intelligente serait précédée d'un acte intérieur par lequel on envisage des règles), il avance un argument de **régression** : si considérer une règle était un acte intelligent, il faudrait qu'une autre considération l'ait guidé, et ainsi de suite à l'infini. L'intelligence est dans la manière dont on agit, non dans un événement caché qui l'accompagne.",
          ],
        },
        {
          b: "p",
          t: "Cette thèse est discutée : Jason Stanley et Timothy Williamson (« Knowing How », *Journal of Philosophy*, 2001) soutiennent que le savoir-faire est une espèce de savoir-que, ce qui relance l'intellectualisme sous une forme sophistiquée. L'argument de Ryle reste cependant l'un des premiers à montrer que la psychologie des règles et des représentations explicites risque l'infini.",
        },
        { b: "h", t: "Wittgenstein : le journal et le scarabée" },
        {
          b: "p",
          t: "Le langage privé est défini au chapitre « Qu'est-ce que la philosophie de l'esprit ? ». Deux images des *Recherches philosophiques* (1953) en précisent la portée. Le **journal** (§ 258) : je décide de noter la lettre « S » chaque fois que j'éprouve une certaine sensation. Mais je n'ai aucun critère pour dire que j'emploie « S » à bon droit : ce qui me semblera correct *sera* correct, ce qui veut dire qu'on ne peut plus parler de correction. Le **scarabée dans la boîte** (§ 293) : chacun a une boîte, et dit savoir ce qu'est un scarabée en regardant dans la sienne ; personne ne voit dans la boîte d'autrui. La chose dans la boîte n'a aucune place dans l'usage du mot : elle « s'annule ». Moralité : le mot « douleur » ne tire pas son sens d'un objet privé qu'il désignerait.",
        },
        {
          b: "p",
          t: "Wittgenstein ne nie pas la sensation. Il écrit (§ 304) que la sensation n'est pas « un quelque chose », mais pas non plus « un rien » : c'est le modèle de l'objet intérieur qu'il récuse. Et il écrit (*Recherches*, seconde partie) que le corps humain est la meilleure image de l'âme humaine : l'âme se montre dans le comportement, sans être cachée derrière.",
        },
        { b: "h", t: "Ce que ces critiques atteignent, et ce qu'elles laissent" },
        {
          b: "cartes",
          items: [
            { titre: "Elles atteignent", t: "Le dualisme cartésien comme théorie d'un monde intérieur privé, observé par introspection comme on observe un objet, et la conception du mental comme couche de causes cachées du comportement." },
            { titre: "Elles laissent", t: "Un dualisme qui ne dit pas cela : le dualisme des propriétés, ou une doctrine de l'âme comme sujet (non comme objet). Swinburne (*The Evolution of the Soul*, 1986), Foster (*The Immaterial Self*, 1991), Lowe (*Subjects of Experience*, 1996) et Hasker (*The Emergent Self*, 1999) défendent un dualisme de substances ou d'émergence, en réponse explicite à ces critiques et en s'appuyant sur l'unité de la conscience et la possibilité d'une existence sans corps." },
            { titre: "Elles laissent aussi", t: "Le fait d'avoir une expérience vécue : Nagel, Jackson, Chalmers soutiennent que la description comportementale ou fonctionnelle omet « l'effet que cela fait » (voir « Conscience, qualia et phénoménologie »). Le dispositionnalisme de Ryle a du mal avec les sensations en cours." },
          ],
        },
        {
          b: "piege",
          titre: "Quand la langue trompe : « le soleil se lève »",
          t: "On dit encore « le soleil se lève » alors que nul ne croit plus que le soleil tourne autour de la terre : la langue conserve la trace de théories périmées. De même, parler d'« un corps » et d'« un esprit » comme de deux choses (« dans mon esprit », « mon corps me trahit ») suggère deux entités, sans le prouver. Ryle en tire un conseil de méthode : ne pas tirer d'une manière de parler une ontologie. L'avertissement vaut dans les deux sens : l'usage ordinaire ne démontre pas le dualisme, mais il ne le réfute pas non plus. Cette distinction entre une façon de dire et un fait est reprise dans « Définir, nommer, employer les mots » (domaine « Philosophie du langage »).",
        },
        { b: "h", t: "Le théâtre cartésien (Dennett)" },
        {
          b: "def",
          titre: "théâtre cartésien",
          t: [
            "Le **théâtre cartésien** est l'expression que Daniel Dennett (1942-2024) forge dans *Consciousness Explained* (1991 ; *La conscience expliquée*, 1993) pour désigner l'image, souvent tacite, d'un lieu du cerveau où « tout se rassemble » et où un spectateur intérieur assisterait au spectacle des apparences. Avoir une pensée serait alors avoir un objet devant les yeux de l'esprit.",
            "Le **matérialisme cartésien** est la version matérialiste de la même image : on rejette l'âme, mais on garde le lieu où l'expérience se passe.",
          ],
        },
        {
          b: "p",
          t: "L'objection est la **régression à l'infini** : qui regarde le spectateur ? S'il a besoin d'un spectateur intérieur pour comprendre, l'explication est repoussée d'un cran, sans fin. Dennett lui oppose des « brouillons multiples » (voir « Conscience, qualia et phénoménologie »). Attention : l'expression est de Dennett, non de Descartes, et la source qui l'attribue à Descartes force le trait. Chez Descartes, les idées sont des modes de la pensée, non des objets que l'âme contemplerait comme un spectateur ; l'image du spectacle se fixe plutôt chez les empiristes (pour Locke, l'esprit n'a pas d'autre objet immédiat que ses idées) et dans l'imagerie populaire. Ce qui reste cartésien dans les sciences cognitives, c'est le **postulat représentationnel** : l'esprit est un domaine interne de représentations et de processus, situé dans le crâne, et un symbole tient lieu d'une partie du monde.",
        },
        { b: "h", t: "L'esprit en situation : Heidegger, Gibson, Clark" },
        {
          b: "p",
          t: "Une famille de critiques, qui va de Heidegger à des auteurs comme Dreyfus ou Van Gelder, soutient que le modèle représentationnel est **incomplet** : l'esprit se définit aussi par ce qu'on fait dans les possibilités qu'offrent l'environnement et le groupe social.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'action pratique s'accomplit sans représentation explicite : on marche, on parle, on se sert d'un marteau sans consulter de règles. (savoir-faire)",
            "L'esprit est enchâssé dans un milieu : il y a des outils, des usages, des autres. (situation)",
            "Donc un modèle qui ne voit dans l'esprit que des représentations internes est incomplet.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Heidegger (*Être et temps*, 1927)", t: "L'homme est *être-au-monde* (*In-der-Welt-sein*) avant d'être sujet qui se représente. L'outil en usage (le marteau) est « à portée de main » (*Zuhandenheit*) : on s'en sert sans le penser. Il ne devient objet de contemplation (*Vorhandenheit*, « sous la main ») que quand il casse. La représentation est dérivée, non première." },
            { titre: "Gibson (1904-1979)", t: "*The Ecological Approach to Visual Perception* (1979) : on perçoit les possibilités d'action que le milieu offre (*affordances*), sans construire de représentation interne." },
            { titre: "Clark et Chalmers (1998)", t: "« The Extended Mind » : le carnet d'Otto, qui a perdu la mémoire, joue le rôle d'une croyance stockée ; l'esprit déborde le crâne. Voir aussi l'énaction (Varela, Thompson, Rosch, 1991), au chapitre « Conscience, qualia et phénoménologie »." },
            { titre: "Edelman", t: "Le biologiste Gerald Edelman critique le calcul sur symboles au profit d'une sélection de groupes de neurones : voir « Neurosciences cognitives et alternatives au cognitivisme »." },
          ],
        },
        {
          b: "p",
          t: "Les partisans de la représentation répondent que le savoir-faire peut reposer sur des représentations **implicites** ou infrapersonnelles, que l'on n'a pas besoin de formuler (voir « Cognitivisme, calcul et langage de la pensée »). Note de portée : cette critique vise un modèle commun au dualisme et au cognitivisme ; elle ne tranche pas entre monisme et dualisme.",
        },
        {
          b: "retenir",
          t: [
            "Ryle : le mental n'est pas un second théâtre ; l'intelligence est dans la manière d'agir (régression contre la légende intellectualiste).",
            "Wittgenstein : un mot de sensation n'a pas de sens par un objet privé (journal, scarabée) ; il ne nie pas la sensation.",
            "Ces critiques touchent surtout le dualisme cartésien, non toutes ses variantes ; Swinburne, Foster, Lowe, Hasker le défendent sous d'autres formes.",
            "Le théâtre cartésien est une image de Dennett ; le postulat représentationnel est ce qui reste cartésien dans les sciences cognitives ; Heidegger, Gibson, Clark montrent une autre voie.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "monisme-physicalisme",
      titre: "Monisme et physicalisme : arguments et limites",
      blocs: [
        {
          b: "p",
          t: "Le dualisme a un adversaire principal : le monisme, qui tient qu'il n'y a qu'une sorte de réalité. Le physicalisme en est la version dominante aujourd'hui. Sa définition, ses variantes (identité, fonctionnalisme, survenance) et ses grandes formes (réductif, non réductif, éliminatif) sont données au chapitre « Identité, fonctionnalisme et causalité mentale » (sections 1 et 8), ainsi que le dilemme de Hempel sur le sens du mot « physique ». Ici on situe le monisme sur la carte des positions, et on examine quelques arguments pour et contre le physicalisme qui ne sont pas là.",
        },
        {
          b: "def",
          titre: "monisme",
          t: "Le **monisme** est la thèse qu'il n'existe qu'une sorte de substance ou de réalité fondamentale. Le **dualisme** en pose deux, le **pluralisme** plus de deux sortes irréductibles ; le mot « irréductible » est essentiel : le pluralisme n'est pas la simple observation qu'il y a beaucoup de choses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Monisme matérialiste", t: "Tout est matière : Démocrite, Épicure, Hobbes, La Mettrie (*L'homme-machine*, 1747). Il a pris au XXe siècle le nom de physicalisme." },
            { titre: "Monisme idéaliste", t: "Tout est esprit ou idée : Berkeley (*Traité sur les principes de la connaissance humaine*, 1710)." },
            { titre: "Monisme neutre ou à double aspect", t: "La réalité est d'une nature qui n'est ni matérielle ni mentale, et que nous connaissons sous deux aspects : Spinoza (substance, deux attributs) ; Russell, James." },
            { titre: "Pluralisme", t: "Plus de deux sortes irréductibles : les trois « mondes » de Popper (section 3), les trois domaines d'Alphonse (section 7), les strates de Nicolai Hartmann (matière, vie, âme, esprit)." },
          ],
        },
        { b: "h", t: "Du langage de la science à la thèse sur l'être" },
        {
          b: "p",
          t: "Le mot « physicalisme » naît chez Neurath et Carnap vers 1931 comme une thèse sur le **langage** : tout énoncé de science peut se traduire dans le langage de la physique, ce qui assure l'unité de la science. Il devient ensuite une thèse sur l'**être** : tout ce qui existe est physique, ou dépend du physique. En philosophie de l'esprit, ce passage s'opère avec l'identité psychophysique (Place, 1956 ; Smart, 1959). L'ontologique n'est pas une conséquence du linguistique : on peut tenir l'unité de la science sans prétendre que le mental n'est rien de plus que du physique.",
        },
        { b: "h", t: "Occam et la réduction : un argument rapporté de Quine" },
        {
          b: "p",
          t: "Hervé Barreau rapporte un raisonnement de la famille de Quine pour réduire le mental. Le rasoir d'Ockham (on ne doit pas multiplier les entités sans nécessité) y joue le rôle principal. L'exemple est celui de l'« intelligence », entendue comme capacité d'apprendre vite et de résoudre des problèmes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une disposition mentale comme l'intelligence doit s'expliquer par des mécanismes physiques (protéines, fibres nerveuses, comportement).",
            "Quand cette explication existe, la notion mentale est superflue : on s'en passe par économie.",
            "Donc les concepts mentaux sont, à terme, dispensables.",
          ],
        },
        {
          b: "p",
          t: "Barreau objecte que rien ne garantit qu'à chaque performance virtuelle corresponde un phénomène physique unique, que l'on se rabat alors sur des tests arbitraires (comme le quotient intellectuel) pour dire ce qu'est l'intelligence, et que le réductionnisme appauvrit la réalité en confondant le *physicalisme* (tout se réduit à ce que décrit la physique) et le *matérialisme* (tout est matière). Il y voit enfin le danger d'une épistémologie réduite aux sciences cognitives, puis à la neurologie.",
        },
        {
          b: "piege",
          titre: "Expliquer n'est pas supprimer",
          t: "Le pas de la prémisse 1 à la prémisse 2 est le plus fragile. Que la température d'un gaz s'explique par l'énergie cinétique moyenne de ses molécules ne rend pas le mot « température » superflu : il reste le seul concept qui exprime ce que mesurent les thermomètres, et il vaut pour des systèmes très différents. Il en va de même pour une capacité mentale, qu'une explication physique peut éclairer sans la remplacer. Le rasoir d'Ockham, formule attribuée à Guillaume d'Ockham (vers 1285-1347) mais dont la forme latine courante n'est pas de lui, ne dit pas non plus de réduire les *concepts* : il demande de ne pas poser d'**entités** sans raison.",
        },
        { b: "h", t: "Le « matérialisme périmé »" },
        {
          b: "p",
          t: "Michel Bitbol et Étienne Klein, physiciens-philosophes, soutiennent que le physicalisme s'appuie sur une physique dépassée. L'argument est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le physicalisme se définit par rapport à la physique.",
            "La physique contemporaine a transformé la notion de matière : non-séparabilité (non-localité), dualité onde-corpuscule, indétermination, champs, systèmes loin de l'équilibre et chaos.",
            "Donc « physique » ne veut plus dire « matériel » au sens classique d'une matière faite de corps solides situés et inertes.",
            "Donc le matérialisme n'est plus un résultat de la science, mais une position métaphysique parmi d'autres (Klein, 1998 : le matérialiste convaincu que tout vient d'une réalité non spirituelle ne peut plus l'être que *métaphysiquement*, et la physique l'oblige à un renoncement).",
          ],
        },
        {
          b: "p",
          t: "L'argument touche le matérialisme classique, non le physicalisme au sens où l'entendent les philosophes de l'esprit. Un physicaliste répond qu'il ne vise pas une matière-bille : il dit seulement que le fondamental ne contient rien de mental. La physique nouvelle n'a pas rendu le mental fondamental. L'argument pose en revanche le problème du sens du mot « physique » : si « physique » désigne la physique actuelle, la thèse est probablement fausse ; si c'est la physique future, elle est vague. C'est le dilemme de Hempel du chapitre voisin. Ajoutons que le recours à la mécanique quantique pour expliquer la conscience (Penrose et Hameroff) est controversé : Max Tegmark (2000) a calculé que la cohérence quantique ne survivrait pas dans un cerveau chaud et humide au-delà de durées très inférieures à celles des processus neuronaux ; le débat n'est pas clos. Le physicien François Lurçat met en garde contre les transpositions brutales du quantique à l'esprit, ce que l'on appelle parfois le **mysticisme quantique**.",
        },
        { b: "h", t: "Les raisons du dualisme et ses reproches" },
        {
          b: "p",
          t: "Une source reproche au courant dominant de marginaliser les philosophies de la conscience (phénoménologie, existentialisme), d'autres psychologies (béhaviorisme, psychanalyse) et les sciences de l'homme : c'est le reproche de **pluralisme** (Jean-Pierre Dupuy, *Aux origines des sciences cognitives*, 1994 ; traduction anglaise 2000). Le béhaviorisme (Watson, Skinner : n'étudier que le comportement observable) est exposé au chapitre « Identité, fonctionnalisme et causalité mentale ». Il s'agit d'un reproche sur l'état d'un champ de recherche, qui ne dit rien sur la vérité du physicalisme : il demande qu'on ne l'érige pas en dogme.",
        },
        {
          b: "p",
          t: "Jean Alphonse range sous le « monisme physicaliste » celui qui réduit le tangible aux propriétés physiques et ne laisse que des épiphénomènes au psychique et au spirituel. Il lui adresse un argument de trois pas : (1) il prétend tout expliquer sans finalité ; (2) il le fait par une émergence statistique malgré l'entropie ; (3) donc il présuppose l'auto-génération du nouveau. Plusieurs figures du texte (« génération spontanée moderne », « attitude géocentrique », la pièce de monnaie dont on ne voit que la face visible) donnent le ton.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le pas (1)", t: "Tous les physicalistes ne nient pas la finalité : la téléosémantique et la biologie des fonctions parlent de fonctions et de buts sans introduire d'entité nouvelle (voir « Intentionnalité, croyance et contenu mental »)." },
            { titre: "Le pas (2)", t: "La seconde loi de la thermodynamique vaut pour les systèmes **isolés**. Un vivant est un système ouvert qui exporte de l'entropie : la croissance locale d'ordre est compatible avec la loi (Schrödinger, *Qu'est-ce que la vie ?*, 1944 ; Prigogine, structures dissipatives)." },
            { titre: "Le pas (3)", t: "Que le nouveau naisse de l'ancien est la question de l'émergence, traitée à la section suivante. « Auto-génération » désigne alors un fait à expliquer, non une absurdité : l'objection porte sur la possibilité d'une explication, non sur sa contradiction." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Monisme (une sorte de réalité), dualisme (deux), pluralisme (plusieurs, irréductibles) : le physicalisme est un monisme parmi d'autres (idéaliste, neutre).",
            "Le physicalisme est né comme thèse sur le langage de la science ; sa transformation en thèse ontologique est un pas supplémentaire.",
            "Du rasoir d'Ockham on ne tire pas que les concepts mentaux sont superflus : expliquer n'est pas supprimer.",
            "L'argument du matérialisme périmé touche le matérialisme classique ; il pose le problème du sens de « physique », sans prouver le dualisme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "emergence-stratification",
      titre: "Émergence et stratification",
      blocs: [
        {
          b: "p",
          t: "Entre le dualisme et la réduction, une troisième voie : le mental serait un **niveau** propre, qui naît de l'organisation du physique sans s'y réduire. C'est l'émergentisme. Cette section en donne le vocabulaire, ses deux sens, ses enjeux pour le dualisme, et une analogie, celle des niveaux, qui sert aussi aux défenseurs de l'âme.",
        },
        {
          b: "def",
          titre: "émergence",
          t: [
            "Une propriété est **émergente** quand elle appartient à un tout organisé et n'appartient pas à ses parties, ni ne s'en déduit simplement. Ainsi la **liquidité** de l'eau : aucune molécule d'eau n'est liquide, et la liquidité apparaît pour un grand nombre de molécules dans certaines conditions. On a aussi proposé la conscience.",
            "L'**émergentisme** est la doctrine qui soutient que des propriétés nouvelles surgissent à certains niveaux d'organisation de la matière. Ses sources : John Stuart Mill (*Système de logique*, 1843 : les « effets hétéropathiques »), George Henry Lewes (1875, qui forge le mot *emergent*), Samuel Alexander (1920), Conwy Lloyd Morgan (*Emergent Evolution*, 1923) et Charlie Dunbar Broad (*The Mind and Its Place in Nature*, 1925).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Émergence faible", t: "La propriété du tout est inattendue ou difficile à calculer, mais se déduit **en principe** des parties et de leurs lois (Bedau, 1997 : il faut parfois simuler tout le système pour la voir). La liquidité de l'eau en est un cas, que la mécanique statistique des transitions de phase explique." },
            { titre: "Émergence forte", t: "La propriété du tout ne se déduit pas, même en principe, des parties et de leurs lois : elle obéit à des lois nouvelles. Elle peut s'accompagner d'une **causalité descendante** : le tout agit sur ses parties. La conscience est le candidat le plus discuté (Broad, Hasker, Chalmers en un sens)." },
          ],
        },
        {
          b: "piege",
          titre: "Émergent n'est pas seulement surprenant",
          t: "Une propriété nouvelle *pour nous* n'est pas pour autant émergente au sens fort : une propriété que l'on découvre par le calcul est émergente seulement au sens faible. La question est de savoir si l'« écart » est dans notre connaissance ou dans les choses.",
        },
        { b: "h", t: "Ce que l'émergence apporte et ce qu'elle coûte" },
        {
          b: "p",
          t: "L'émergentisme fort est une forme de **dualisme des propriétés** (section 3) : une seule sorte de substance, mais des propriétés irréductibles. Il a l'avantage de respecter l'expérience (la conscience n'est pas niée) et la dépendance du mental envers le cerveau (les lésions comptent). John Searle en donne une variante, le **naturalisme biologique** (*The Rediscovery of the Mind*, 1992) : la conscience est causée par des processus neuronaux et réalisée dans le cerveau, comme la liquidité l'est dans l'eau, et elle est pourtant irréductible *ontologiquement* au sens où l'expérience à la première personne n'est pas dans les neurones pris un à un. William Hasker en tire un **dualisme émergent** de substances (*The Emergent Self*, 1999) : le cerveau engendre un soi qui est une substance nouvelle.",
        },
        {
          b: "p",
          t: "Le coût est l'objection de Jaegwon Kim (« Making Sense of Emergence », 1999) : si une propriété émergente est causalement active sur la base, elle entre en conflit avec la clôture causale du physique ; si elle est inerte, elle est épiphénoménale. Pour le détail, voir l'argument d'exclusion au chapitre « Identité, fonctionnalisme et causalité mentale ». L'émergence faible, elle, est compatible avec la réduction : ce n'est pas une troisième voie, mais une manière de dire la complexité.",
        },
        {
          b: "rem",
          titre: "L'« émergence » chez Jean Alphonse",
          t: [
            "La source de Jean Alphonse emploie le mot dans un autre sens : l'émanation de l'existence discrète à partir de l'absolu. Ce n'est donc pas l'émergentisme de Lloyd Morgan et de Broad, et il faut éviter de les confondre.",
            "Elle y joint un argument : de rien, rien ne vient ; donc ce qui vient est de « l'in extenso », le contraire de rien, dont les discrets émanent. Il n'est pas valide en l'état : le contraire du « rien » n'est pas ce qui est « sans rien », et la formule transpose dans un vocabulaire d'ensembles (le complémentaire de l'ensemble vide serait l'ensemble universel) un objet qui, dans la théorie ZF, n'existe pas : il n'y a pas d'ensemble de tous les ensembles. Voir le chapitre « Les paradoxes des ensembles » de la logique « Paradoxes et vérité ».",
          ],
        },
        { b: "h", t: "Stratification : le ver dans le bois" },
        {
          b: "p",
          t: "Une analogie sert l'idée de niveaux. Les cellules d'un corps ne perçoivent pas la personne dont elles font partie ; le ver qui ronge une poutre ne perçoit pas la charpente dont la poutre est un élément. Les parties d'un niveau inférieur **ignorent** le niveau supérieur auquel elles participent. L'argument qui en est tiré est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les neurones ne perçoivent pas la pensée qui résulte de leur activité.",
            "L'homme participe d'un niveau supérieur à lui.",
            "Donc il ne perçoit pas ce niveau, du moins pas par les moyens du niveau où il se trouve.",
          ],
        },
        {
          b: "p",
          t: "Ce que l'argument établit : une **possibilité**, celle d'un niveau qui nous échappe sans que cela signifie qu'il n'existe pas. Il répond ainsi à celui qui dirait « je n'ai jamais vu d'âme sous le microscope » : ne pas la voir par les moyens du bas ne prouve pas qu'elle n'est pas. Ce qu'il n'établit pas : qu'un tel niveau *existe*. Une analogie n'est pas une preuve, et la même forme d'argument s'applique à n'importe quel superstrat que l'on voudrait imaginer. On peut ajouter que l'analogie ne va que dans un sens : nous connaissons les personnes, qui sont à un niveau supérieur à celui des cellules, parce que nous sommes des personnes ; pour un niveau supérieur au nôtre, il faudrait un accès que l'analogie ne donne pas.",
        },
        {
          b: "rem",
          titre: "Rapprochements",
          t: "La stratification est une question de parties et de touts : voir « Composition, coïncidence, et Rāzī » (logique « Méréologie ») et « Identité, individuation, universaux, parties et touts » (domaine « Métaphysique »). Elle se rapproche aussi des strates de Nicolai Hartmann (*Der Aufbau der realen Welt*, 1940 : le matériel, le vivant, le psychique, le spirituel), qui admet l'autonomie de chaque niveau sans dualisme de substances.",
        },
        {
          b: "retenir",
          t: [
            "L'émergence faible est une déductibilité difficile ; l'émergence forte, une irréductibilité de principe avec lois nouvelles et causalité descendante.",
            "L'émergentisme fort est un dualisme des propriétés ; il se heurte à l'argument d'exclusion (inerte ou en concurrence avec la clôture causale).",
            "La stratification établit la possibilité d'un niveau qui nous échappe, non son existence.",
            "L'« émergence » d'Alphonse n'est pas l'émergentisme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "irreductibilite",
      titre: "Irréductibilité du physique, du psychique et du spirituel",
      blocs: [
        {
          b: "p",
          t: "Après le dualisme (deux) et le monisme (un), voici une thèse de **pluralisme** : la réalité comprendrait trois domaines irréductibles. Elle vient de Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) et de la « métascience » dont ce vocabulaire est le versant. On la présente comme ce qu'elle est : un **modèle ternaire de l'auteur**, à comparer à d'autres, non une doctrine reçue.",
        },
        {
          b: "def",
          titre: "doctrine de l'irréduction",
          t: [
            "La **doctrine de l'irréduction** soutient que le cosmos procède de trois « fondamentales » irréductibles l'une à l'autre et complémentaires : le **physique** (domaine des *propriétés*), le **psychique** (domaine des *qualifications*) et le **spirituel** (domaine des *valeurs*). Chaque domaine comporte des continuums, avec une infinité d'« interfaces mixtes » : le psychosomatique entre le physique et le psychique, le psychospirituel entre le psychique et le spirituel.",
            "La personne se répartit de même en trois plans : le **somatique** (le corps), la **psyché** (l'âme au sens psychologique) et l'**esprit**. Ces plans sont reliés par des « contractualités de moyens », expression de l'auteur pour désigner les liens entre ces plans. Le modèle s'oppose au physicalisme, pour lequel tout est physique.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Le physique : des propriétés", t: "Ce qui se mesure et se décrit à la troisième personne : masse, charge, position, durée. Le domaine de la science physique." },
            { titre: "Le psychique : des qualifications", t: "Ce qui qualifie l'expérience vécue : le goût d'un fruit, la douleur, l'émotion, la qualité de ce qu'on ressent. C'est le terrain des qualia." },
            { titre: "Le spirituel : des valeurs", t: "Ce qui se juge selon le vrai, le bien, le beau, le sens : les valeurs personnelles qui structurent une vie, l'autonomie de la personne." },
          ],
        },
        {
          b: "p",
          t: "L'auteur ajoute des notions « hyper » (l'hyperphysique, l'hyperpsychique, l'hyperspirituel) et fait naître la **sagesse** (*sophia*) de la conjonction de trois éléments : les tempérances de la raison, les sentiments de l'interface psychosomatique, les hardiesses de l'interface psychospirituelle. La comparaison naturelle est avec la République de Platon (livre IV), mais attention : chez Platon, c'est la **justice** qui est l'harmonie des trois parties de l'âme ; la **sagesse** est la vertu de la seule partie rationnelle. Le rapprochement est donc analogique, non une reprise.",
        },
        { b: "h", t: "L'esprit selon l'auteur" },
        {
          b: "p",
          t: "Pour Alphonse, l'**esprit** est l'organisation de la personne sur des substrats spirituels : une structuration des valeurs personnelles, qui fonde l'autonomie. Il y distingue trois étages : la vie (sentir), la pensée (penser) et la volonté (vouloir). Il y associe des traits : l'impondérabilité (sans poids), la notion d'un « pur esprit » et l'image de la **quintessence** (le cinquième élément d'Aristote, l'éther, repris en alchimie pour désigner la substance la plus subtile que l'on extrait). Il se rattache aussi au *pneuma* des stoïciens (le souffle) et le distingue de la *psychè*.",
        },
        {
          b: "p",
          t: "L'une de ses thèses est que les esprits ne se compénètrent pas, parce qu'ils sont **temporels** : leur étendue est dans le temps. Elle soulève une vraie question : un être qui dure sans être dans l'espace est-il pensable ? Kant fait du temps la forme du sens interne (nos états mentaux se succèdent sans occuper d'espace) et de l'espace la forme du sens externe : la thèse n'est donc pas incohérente. Mais « ne pas se compénétrer » suppose un critère d'individuation sans lieu (voir « Identité, individuation, universaux, parties et touts » dans le domaine « Métaphysique »), que l'auteur ne donne pas.",
        },
        {
          b: "rem",
          titre: "Psychodynamique : un mot, deux sens",
          t: "L'auteur appelle **psychodynamique** l'étude de l'énergie psychique, qu'il rattache à Teilhard de Chardin (1881-1955) et soumet, chez l'homme, à une énergétique spirituelle ; il suggère l'analogie avec la thermodynamique : des « températures » de contenus mentaux. En psychologie, le mot désigne tout autre chose : les théories de Freud et de ses successeurs (conflits pulsionnels, modèle énergétique du psychisme ; voir « Inconscient, soi, affects et identité personnelle »). L'analogie quantitative n'est pas établie : il n'existe pas de grandeur mentale qui joue le rôle de la température.",
        },
        { b: "h", t: "Des modèles comparables" },
        {
          b: "cartes",
          items: [
            { titre: "Platon", t: "Trois parties de l'âme : rationnelle, irascible, concupiscible (République IV). C'est une division *de l'âme*, non du monde." },
            { titre: "Paul", t: "Trois composantes de l'être humain : *pneuma*, *psychè*, *sôma* (1 Thessaloniciens 5, 23). C'est un vocabulaire pastoral, dont la portée philosophique est débattue." },
            { titre: "Popper", t: "Trois mondes : le physique, les états de conscience, les produits de l'esprit (théories, œuvres). Le monde 3 n'est pas le spirituel d'Alphonse : il comprend des contenus objectifs, non des valeurs vécues." },
            { titre: "Habermas", t: "Trois mondes : objectif, social, subjectif, auxquels répondent trois prétentions à la validité ; voir « Prédication et prétention à la validité »." },
            { titre: "Tradition islamique", t: "*Jism* (le corps), *nafs*, *rūḥ* : trois termes dont les théories se discutent ; voir « Âme et volonté dans la tradition islamique »." },
          ],
        },
        { b: "h", t: "Les arguments pour l'irréductibilité" },
        {
          b: "p",
          t: "L'auteur ne démontre pas l'irréduction ; il en pose le modèle. Les arguments classiques qui vont dans son sens existent : ils sont traités plus loin, au chapitre « Conscience, qualia et phénoménologie ». Voici la carte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Du physique au psychique", t: "L'argument de la connaissance (Mary, Jackson, 1982) : une personne qui sait tout du physique de la couleur sans l'avoir jamais vue apprend quelque chose en la voyant. L'argument des zombies (Chalmers). Le « problème difficile » (Chalmers, 1995, « Facing up to the Problem of Consciousness ») : expliquer pourquoi des processus physiques s'accompagnent d'expérience. Le dualisme de substances de Descartes (*Méditations*, VI) est un cas ancien." },
            { titre: "Du psychique au spirituel", t: "L'argument de la guillotine de Hume (*Traité de la nature humaine*, III, 1, 1 : on ne passe pas de « est » à « doit ») et la question ouverte de Moore (*Principia Ethica*, 1903) : même quand on identifie le bien à une propriété naturelle, on peut encore demander si elle est bonne. Voir « Métaéthique, valeurs et faits »." },
          ],
        },
        {
          b: "p",
          t: "Les objections sont celles de tout non-physicalisme : la **clôture causale** du physique (un domaine non physique ne ferait rien) ; la **parcimonie** (trois sortes de réalités, quand une peut suffire) ; l'**émergentisme**, qui propose une position intermédiaire sans domaine ajouté (section 6).",
        },
        {
          b: "piege",
          titre: "Irréductibilité des explications, irréductibilité des choses",
          t: "On dit parfois que l'on ne peut pas déduire l'expérience des propriétés physiques : c'est le « fossé explicatif » de Joseph Levine (« Materialism and Qualia: The Explanatory Gap », 1983). Il montre que *nos concepts* ne se relient pas. La doctrine de l'irréduction affirme davantage : que les *domaines eux-mêmes* sont irréductibles. Du premier au second, il faut un argument de plus ; le physicalisme peut accepter le premier (une identité peut être inexplicable) tout en niant le second.",
        },
        { b: "h", t: "Peut-on écarter le dualisme ?" },
        {
          b: "p",
          t: "Plusieurs sources discutent la question de principe : le dualisme est-il à écarter d'emblée ? Voici les arguments, dans leur forme la plus forte.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les connaissances en neurobiologie ne permettent pas de conclure fermement ni pour ni contre le dualisme : la corrélation entre cerveau et pensée prouve une dépendance, non une identité.",
            "Les traditions religieuses soutiennent la séparabilité de l'âme.",
            "Donc rejeter le dualisme par principe relève d'un rationalisme dogmatique.",
          ],
        },
        {
          b: "p",
          t: "Le premier point est solide, et le chapitre « Identité, fonctionnalisme et causalité mentale » le formule déjà (« dépendance n'est pas identité »). Le deuxième est faible : l'accord de traditions n'est pas une preuve, et il est imprécis. Le christianisme est partagé entre l'âme platonicienne et l'âme forme du corps avec résurrection (Thomas d'Aquin). Le bouddhisme classique, lui, **nie** une âme permanente (*anātman*) tout en admettant la renaissance : il n'est donc pas un témoin du dualisme de substances. La conclusion est elle aussi à nuancer : refuser une thèse « par principe » est dogmatique, mais ne pas avoir de preuve contre elle ne suffit pas à l'établir.",
        },
        {
          b: "p",
          t: "Une autre conclusion de la même source dit que le dualisme est rejeté par la majorité pour des raisons ontologiques et parce qu'il n'explique pas la **causalité mentale** (le désir de jouer du piano meut les doigts) ; mais le monisme matérialiste ne l'explique pas mieux, et prend parfois l'allure d'un dualisme de propriétés (le fonctionnalisme). Aucune théorie n'est satisfaisante, et rien ne permet d'éliminer l'une ou l'autre hors pétition de principe. Le raisonnement est donc le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ni le dualisme ni le monisme n'expliquent la causalité mentale.",
            "Ni les sciences ni la philosophie n'éliminent l'un ou l'autre.",
            "Donc, par rigueur, il faut tenir les deux hypothèses pour possibles.",
          ],
        },
        {
          b: "p",
          t: "Deux lectures de la conclusion. Au sens **épistémique** (nous ne savons pas laquelle est vraie), elle est acceptable. Au sens **réel** (les deux hypothèses sont également fondées), il faut un argument positif : l'absence de preuve contre une thèse ne fonde pas sa possibilité réelle. Appuyer le dualisme sur l'ignorance du moment serait exposé à reculer à chaque progrès de la science (voir le « Dieu des lacunes », au chapitre « Qu'est-ce que la philosophie de l'esprit ? »). Les dualistes ont donc intérêt à avancer des arguments positifs (unité de la conscience, distinction réelle, expérience vécue), non seulement des lacunes.",
        },
        {
          b: "p",
          t: "Le monisme matérialiste, ajoute la source, ne serait prédominant que parce qu'il est plus simple à penser. C'est une explication sociologique, qui n'ôte pas à la simplicité sa valeur de **vertu théorique**. Les deux raisons de fond avancées contre lui sont : (R1) que la physique moderne dissout la notion de matière (voir la section 5) ; (R2) qu'il élimine l'expérience vécue au nom de l'objectivité. R2 touche l'éliminativisme, non le physicalisme réductif, qui affirme que l'expérience existe et l'identifie à un état du cerveau.",
        },
        { b: "h", t: "Une autre issue : dépasser l'alternative (Bitbol)" },
        {
          b: "p",
          t: "Michel Bitbol (*Mécanique quantique : une introduction philosophique*, 1996 ; *De l'intérieur du monde*, 2010 ; *L'aveuglante proximité du réel*, 2014) propose de **dépasser** l'alternative entre monisme et dualisme en revenant à l'expérience vécue, par un geste inspiré de Husserl. Deux modes d'accès : le mode objectif-physique à la troisième personne, et le mode subjectif-expérientiel à la première personne, qui **englobe** le premier, puisque la description scientifique est elle-même une pratique vécue par des sujets. Bitbol compare aussi la situation de la mécanique quantique (formalisme incomplet comme description, complet comme guide d'une pratique) à celle de la science de l'esprit. Il y a là une thèse de type transcendantal, proche de Wittgenstein : les problèmes de la philosophie de l'esprit seraient « résorbés » par une forme de vie, et la conscience existerait avant les neurones, au sens où l'expérience est la condition de toute connaissance des neurones.",
        },
        {
          b: "argument",
          premisses: ["p", "q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "$p$ : « la science décrit à la troisième personne » ; $q$ : « la description scientifique est elle-même une pratique vécue » ; $r$ : « la première personne englobe la troisième ». Le schéma est valide ; la discussion porte sur la prémisse de pont, qui fait passer de la condition de connaissance à la priorité en être.",
        },
        {
          b: "p",
          t: "L'objection principale est celle de l'**ancestralité** (Quentin Meillassoux, *Après la finitude*, 2006) : comment comprendre les énoncés sur l'univers antérieur à toute vie, que la science date par des isotopes ou la lumière des étoiles, si la priorité revient à l'expérience ? Les partisans d'une thèse de ce type répondent que ces énoncés sont formulés et éprouvés dans la pratique présente : leur sens est lié à elle. Leurs critiques répondent que la vérité d'un énoncé sur un fait ancien porte sur ce fait, non sur la pratique qui le saisit. On se prémunira aussi contre les transpositions hâtives de concepts quantiques à l'esprit.",
        },
        {
          b: "retenir",
          t: [
            "Le modèle ternaire d'Alphonse (physique : propriétés ; psychique : qualifications ; spirituel : valeurs) est une thèse d'auteur, à comparer à Platon, Paul, Popper, Habermas.",
            "L'irréductibilité des explications (fossé explicatif) ne donne pas celle des domaines : il faut un argument de plus.",
            "Le dualisme n'est pas écarté « hors pétition de principe », mais l'absence de réfutation ne le fonde pas ; il faut des arguments positifs.",
            "Bitbol dépasse l'alternative en priorisant la première personne ; l'objection de l'ancestralité (Meillassoux) est la réponse principale.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "survie-mort",
      titre: "Survie, mort et âme",
      blocs: [
        {
          b: "p",
          t: "La thèse du dualisme prend tout son poids avec la question de la mort. Trois questions s'enchaînent, et il importe de ne pas les confondre : que veut-on dire par « mort » ? La survie de l'âme est-elle **possible** ? Est-elle **réelle** ? La philosophie peut répondre à la première et, jusqu'à un certain point, à la deuxième ; la troisième relève, pour un croyant, de la révélation. Les chapitres « Âme et volonté dans la tradition islamique » (Rāzī, Ibn Sīnā) et « Inconscient, soi, affects et identité personnelle » (Locke, Parfit) traitent ce qui touche l'âme dans l'islam et l'identité personnelle ; ici, les arguments généraux.",
        },
        { b: "h", t: "Que sépare la mort ?" },
        {
          b: "cartes",
          items: [
            { titre: "Platon", t: "La mort est la séparation de l'âme et du corps (*Phédon*, 64c) : le philosophe s'y exerce toute sa vie." },
            { titre: "Aristote", t: "La mort est la perte de la forme qui organisait le corps : une fois la vie finie, il n'y a plus que de la matière." },
            { titre: "Descartes", t: "La mort est la rupture de la machine corporelle ; l'âme n'en part pas par une décision, elle cesse d'être unie à ce corps (voir la section 2)." },
            { titre: "La médecine", t: "La mort est définie par l'arrêt irréversible des fonctions du cerveau (mort encéphalique, critères de Harvard, 1968) ou de la circulation. La définition est fonctionnelle : elle ne dit rien d'une âme." },
          ],
        },
        { b: "h", t: "L'argument de la mort" },
        {
          b: "p",
          t: "Un argument d'allure simple part de l'observation : un vivant et un mort récent n'ont pas une quantité de matière différente, et le cadavre ne se détériore pas qualitativement dans les heures qui suivent. Donc ce qui les distingue, la vie, n'est pas de la matière : c'est une substance, que la source appelle « hyperphysique et hypospirituelle », qui perdure. Sous forme explicite :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le vivant et le cadavre récent ont la même matière et la même organisation. (p)",
            "Ils diffèrent par la vie. (q)",
            "Donc la vie n'est pas explicable par la matière seule. (r)",
            "Donc il existe un principe immatériel, l'âme. (s)",
            "Donc ce principe subsiste après la mort. (t)",
          ],
        },
        {
          b: "argument",
          premisses: ["p", "q", "(p ∧ q) → r", "r → s", "s → t"],
          conclusion: "t",
          legende: "Le schéma est valide : si les cinq prémisses sont vraies, $t$ l'est aussi. Le désaccord porte sur la vérité de $p$, sur le pont $(p ∧ q) → r$ (vitalisme) et sur le dernier pas $s → t$ (survie).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contre (1) : la prémisse est fausse", t: "Entre le vivant et le cadavre récent, il y a une différence fonctionnelle immédiate : arrêt de la circulation, du métabolisme et de l'activité électrique du cerveau. Leur *matière* est semblable, leur *organisation dynamique* ne l'est pas : une horloge arrêtée ne ressemble plus à une horloge qui marche, même si les pièces sont les mêmes." },
            { titre: "Contre le pas 3 : le vitalisme", t: "Dire que la vie n'est pas explicable par la matière est la thèse du **vitalisme** (une force vitale : Driesch, Bergson). Elle a reculé à mesure que la biologie expliquait le métabolisme, l'hérédité, la régulation ; l'autopoïèse (Maturana et Varela) décrit la vie comme l'organisation d'un système qui se produit lui-même. Mais ce qui reste à expliquer, c'est l'expérience, non la vie." },
            { titre: "Contre le pas 5 : de l'immatériel à la survie", t: "Même si un principe immatériel existe, il ne s'ensuit pas qu'il survive : l'âme d'Aristote, forme du corps, est immatérielle sans lui survivre. Il faut un argument de plus : la simplicité de l'âme (*Phédon*, argument de l'affinité), sa subsistance (Thomas d'Aquin), ou la révélation." },
          ],
        },
        { b: "h", t: "L'argument de l'essence de l'être : le dormeur" },
        {
          b: "liste",
          num: true,
          items: [
            "Le dormeur cesse d'avoir des états de conscience actuels.",
            "Il ne cesse pas d'être un être conscient.",
            "Donc être conscient (essence) et avoir des états conscients (manifestation) sont deux choses.",
            "Donc l'essence est indépendante de ses manifestations.",
          ],
        },
        {
          b: "p",
          t: "La prémisse 2 est la clef, et elle emploie un concept **dispositionnel** : le dormeur *peut* être conscient. Distinguer disposition et propriété actuelle ne démontre pas que l'essence soit « indépendante » de toute manifestation : le saut de 3 à 4 n'est pas établi. Aristote a déjà fait une distinction qui éclaire : l'entéléchie première (avoir la capacité de voir ou de savoir) et l'entéléchie seconde (l'exercer) ; le dormeur est dans la première, non dans la seconde (*De l'âme*, II, 1). Cela ne dit rien d'une séparation d'avec le corps. Le thème rappelle l'homme volant d'Ibn Sīnā, qui part de la conscience de soi en l'absence de toute perception : voir « Âme et volonté dans la tradition islamique ».",
        },
        {
          b: "rem",
          titre: "Le sommeil et la mort dans le Coran",
          t: [
            "« ٱللَّهُ يَتَوَفَّى ٱلْأَنفُسَ حِينَ مَوْتِهَا وَٱلَّتِى لَمْ تَمُتْ فِى مَنَامِهَا فَيُمْسِكُ ٱلَّتِى قَضَىٰ عَلَيْهَا ٱلْمَوْتَ وَيُرْسِلُ ٱلْأُخْرَىٰٓ إِلَىٰٓ أَجَلٍ مُّسَمًّى إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ » (Coran 39:42). Traduction : « Dieu rappelle les âmes à leur mort, et celles qui ne sont pas mortes pendant leur sommeil ; Il retient celles dont Il a décrété la mort et renvoie les autres jusqu'à un terme fixé. Il y a en cela des signes pour des gens qui réfléchissent. »",
            "Le verset rapproche le sommeil et la mort comme deux formes de « rappel » des *anfus* (pluriel de *nafs*). Il n'est pas un argument de philosophe : il appartient à la révélation, et son interprétation (nature de ce qui est retenu ou renvoyé) est discutée par les commentateurs. On retiendra seulement que la tradition islamique a elle aussi mis en parallèle le sommeil et la mort, et que le dormeur conscient « par nature » trouve ici un écho que le texte n'exploite pas comme preuve.",
          ],
        },
        { b: "h", t: "Les doctrines de la survie" },
        {
          b: "cartes",
          items: [
            { titre: "Platon", t: "L'âme est immortelle et préexistante ; elle peut renaître (métempsychose : *Phédon*, *République* X, mythe d'Er)." },
            { titre: "Aristote", t: "L'âme, forme du corps, ne lui survit pas, sauf peut-être l'intellect agent, dont la nature est discutée." },
            { titre: "Thomas d'Aquin", t: "L'âme intellectuelle est subsistante et survit, mais incomplète : le corps ressuscité achève la personne." },
            { titre: "Descartes", t: "La distinction réelle établit la possibilité de la survie ; sa réalité dépend de ce que Dieu veut (*Synopsis* des *Méditations*)." },
            { titre: "Hume", t: "Dans *De l'immortalité de l'âme* (publié après sa mort, 1777), il juge les arguments physiques les plus forts : la pensée dépend du corps comme l'esprit d'un homme dépend de sa santé, et rien n'indique qu'elle lui survive." },
            { titre: "Kant", t: "Les paralogismes réfutent la preuve théorique ; la raison pratique postule en revanche l'immortalité de l'âme (*Critique de la raison pratique*, 1788) comme condition d'un progrès moral qui exige un temps sans fin." },
          ],
        },
        { b: "h", t: "L'état intermédiaire : psychopannychie et barzakh" },
        {
          b: "def",
          titre: "psychopannychie",
          t: "La **psychopannychie** (grec *psychè*, âme, et *pannychios*, qui dure toute la nuit) est la doctrine du **sommeil de l'âme** entre la mort et la résurrection : l'âme n'est pas anéantie, mais inconsciente jusqu'à la résurrection. Elle fut défendue par certains anabaptistes (on l'attribue parfois aussi à Luther). Jean Calvin écrivit contre elle la *Psychopannychia* (rédigée en 1534, publiée en 1542). La source de Jean Alphonse y voit le temps d'un sommeil précédant l'animation d'un « corps subtil » par l'âme : c'est une lecture propre à l'auteur.",
        },
        {
          b: "rem",
          titre: "Le barzakh dans le Coran",
          t: [
            "« حَتَّىٰٓ إِذَا جَآءَ أَحَدَهُمُ ٱلْمَوْتُ قَالَ رَبِّ ٱرْجِعُونِ » (Coran 23:99). Traduction : « Lorsque la mort vient à l'un d'eux, il dit : Mon Seigneur, fais-moi revenir ! »",
            "« لَعَلِّىٓ أَعْمَلُ صَٰلِحًا فِيمَا تَرَكْتُ كَلَّآ إِنَّهَا كَلِمَةٌ هُوَ قَآئِلُهَا وَمِن وَرَآئِهِم بَرْزَخٌ إِلَىٰ يَوْمِ يُبْعَثُونَ » (Coran 23:100). Traduction : « Peut-être ferai-je du bien dans ce que j'ai laissé. Non ! C'est une parole qu'il prononce ; et derrière eux il y a un *barzakh* jusqu'au jour où ils seront ressuscités. »",
            "*Barzakh* signifie une barrière, un intervalle. Il désigne en islam l'état intermédiaire entre la mort et la résurrection. La comparaison avec la psychopannychie n'est qu'un rapprochement de **problème** (existe-t-il un état intermédiaire, et comment est-il vécu ?), non de doctrine : les théologiens musulmans discutent la nature de cet état et ne l'identifient pas à un sommeil sans conscience. Voir « Âme et volonté dans la tradition islamique ».",
          ],
        },
        { b: "h", t: "Transmigration des âmes" },
        {
          b: "p",
          t: "La **métempsychose** ou transmigration (le passage d'une âme d'un corps à un autre) se rencontre chez Pythagore et Platon, dans l'hindouisme et le bouddhisme (*saṃsāra*, la ronde des renaissances), et dans la Kabbale lourianique sous le nom de **gilgul** (« roue » ou « révolution » des âmes). Ḥayyim Vital (1543-1620), disciple d'Isaac Louria, en a consigné la doctrine dans le *Shaʿar ha-gilgulim* (« La porte des réincarnations »). L'islam la refuse (*tanāsukh*) au nom de la résurrection et du jugement individuel, et les philosophes ont objecté qu'une transmigration sans mémoire ne préserverait pas l'identité de la personne (voir « Inconscient, soi, affects et identité personnelle »).",
        },
        {
          b: "rem",
          titre: "Survie de l'âme et résurrection des corps en islam",
          t: "La tradition philosophique de langue arabe a discuté si la survie de l'âme se démontre et si la résurrection des corps est démontrable. Ibn Sīnā admet que l'âme humaine est immortelle par démonstration, et tient la résurrection des corps pour connue par la Loi. Al-Ghazālī (*Tahāfut al-falāsifa*) range parmi les thèses des philosophes qui entraînent l'accusation d'incroyance le déni de la résurrection des corps. Cette distinction entre ce qui est établi par la raison (la possibilité de la survie) et ce qui est connu par la révélation (la résurrection des corps, le jugement) est ce que le chapitre retient : la philosophie du dualisme peut rendre la survie *pensable*, non la prouver à elle seule.",
        },
        {
          b: "retenir",
          t: [
            "Distingue trois questions : ce qu'est la mort, si la survie est possible, si elle est réelle.",
            "L'argument de la mort a un schéma valide, mais trois points faibles : la prémisse (même organisation), le vitalisme, le saut de l'immatériel à la survie.",
            "L'argument du dormeur repose sur une disposition, non sur une essence indépendante de ses manifestations.",
            "Psychopannychie (sommeil de l'âme) et barzakh (intervalle jusqu'à la résurrection) répondent au même problème d'un état intermédiaire, avec des doctrines différentes.",
            "La philosophie peut rendre la survie pensable ; l'effectivité, la résurrection et le jugement relèvent de la révélation.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────────── niveau 1
    {
      id: "animus-anima",
      niveau: 1,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "En latin, quel mot désigne l'esprit au sens d'intellect, de siège de la pensée et de la volonté (par opposition au souffle vital) ?",
      options: [
        o("*Animus*", "C'est l'esprit, l'intellect, le siège de la pensée et de la volonté.", true),
        o("*Anima*", "C'est le souffle, le principe vital : l'autre mot de la paire."),
        o("*Pneuma*", "Mot grec, non latin : le souffle ; son équivalent latin est *spiritus*."),
        o("*Archeus*", "L'archée est la force vitale de Paracelse, non un mot du latin classique pour l'esprit."),
      ],
    },
    {
      id: "atman-bouddhisme",
      niveau: 1,
      notions: ["vocabulaire"],
      type: "vraifaux",
      affirmation: "Le bouddhisme classique enseigne l'existence d'une âme permanente, l'âtman, identique à la réalité ultime.",
      juste: false,
      pourquoi: "C'est la doctrine de l'Advaita Vedānta (hindouisme). Le bouddhisme classique enseigne l'*anātman* : il n'y a pas de soi permanent, tout en admettant la renaissance.",
    },
    {
      id: "tripartition-platon",
      niveau: 1,
      notions: ["platon-aristote"],
      type: "nombre",
      question: "Combien de parties l'âme comprend-elle selon la tripartition de la *République* (livre IV) : rationnelle, irascible, concupiscible ?",
      reponse: 3,
      pourquoi: "La partie rationnelle (*logistikon*), la partie irascible ou du cœur (*thymoeides*) et la partie désirante (*epithymetikon*) : trois, dont l'harmonie sous la conduite de la raison est la justice de l'âme.",
    },
    {
      id: "pensee-etendue",
      niveau: 1,
      notions: ["distinction"],
      type: "vraifaux",
      affirmation: "Pour Descartes, la pensée est étendue.",
      juste: false,
      pourquoi: "L'âme est une substance dont l'attribut principal est la pensée, inétendue ; la matière est une substance dont l'attribut principal est l'étendue. Il n'y a pas de pensée étendue ni de matière qui pense.",
    },
    {
      id: "montre-rompue",
      niveau: 1,
      notions: ["mecanisme"],
      type: "qcm",
      question: "Selon *Les passions de l'âme* (I, art. 5-6), que perd le corps à la mort ?",
      options: [
        o("Son principe mécanique de mouvement : la machine est rompue, comme une montre dont le ressort est brisé.", "C'est le sens de la comparaison avec la montre : la mort vient de la corruption du corps, et l'âme n'est pas le principe de sa vie.", true),
        o("L'âme qui le faisait vivre.", "C'est la conception de Platon ou d'Aristote ; Descartes refuse de dire que la mort vienne du départ de l'âme, qui pense mais n'anime pas le corps."),
        o("Sa substance étendue.", "La matière ne disparaît pas ; elle cesse seulement d'être organisée en machine vivante."),
        o("L'union de l'âme et du corps, qui est elle-même la substance du vivant.", "L'union est une notion primitive, non une substance ; ce qui cesse, c'est le corps comme machine capable de la porter."),
      ],
    },
    {
      id: "erreur-de-categorie",
      niveau: 1,
      notions: ["ryle-wittgenstein"],
      type: "qcm",
      question: "Que veut dire « erreur de catégorie » chez Ryle ?",
      options: [
        o("Traiter le mental comme une chose de même catégorie que les objets physiques, un second théâtre d'événements cachés.", "C'est le diagnostic de Ryle contre le dualisme cartésien, illustré par l'étranger qui demande où est l'« esprit d'équipe » après avoir vu tous les joueurs.", true),
        o("Se tromper en classant une sensation dans une mauvaise catégorie grammaticale.", "Il ne s'agit pas de grammaire scolaire, mais de la catégorie *logique* à laquelle appartiennent les termes mentaux."),
        o("Confondre une cause physique et une cause mentale.", "Ryle ne raisonne pas sur les causes mais sur le type de concept."),
        o("Refuser de reconnaître qu'il existe des états mentaux.", "Ryle n'affirme pas qu'il n'y a pas d'états mentaux ; il en critique la conception comme objets cachés."),
      ],
    },
    // ───────────── niveau 2
    {
      id: "ame-forme",
      niveau: 2,
      notions: ["platon-aristote"],
      type: "qcm",
      question: "Pour Aristote (*De l'âme*, II, 1), que dit la définition de l'âme comme « entéléchie première d'un corps naturel » ?",
      options: [
        o("L'âme est la forme, l'organisation qui fait d'une matière le corps d'un vivant ; elle n'existe pas sans lui, sauf peut-être l'intellect agent.", "C'est l'hylémorphisme : l'âme est à son corps comme la vue est à l'œil.", true),
        o("L'âme est une substance séparée, prisonnière du corps et libérée à la mort.", "C'est la position de Platon dans le *Phédon*, que cette définition rejette."),
        o("L'âme est un souffle corporel qui pénètre le monde.", "C'est le *pneuma* des stoïciens, non l'âme d'Aristote."),
        o("L'âme est identique au cerveau.", "Aristote ne connaît pas cette thèse : le cœur est pour lui l'organe principal, et l'âme n'est de toute façon pas un organe."),
      ],
    },
    {
      id: "distinction-structure",
      niveau: 2,
      notions: ["distinction"],
      type: "qcm",
      question: "Quelle est la structure de l'argument de la distinction réelle (sixième *Méditation*) ?",
      options: [
        o("Je conçois clairement et distinctement l'âme sans le corps ; ce qui se conçoit ainsi comme séparé peut l'être (au moins par Dieu) ; donc l'âme est réellement distincte du corps.", "C'est la forme usuelle : de la clarté de la conception à la distinction réelle, par un principe sur ce que peut Dieu.", true),
        o("Le corps est composé de parties, l'âme aussi ; donc elles sont de même nature.", "C'est le contraire de l'argument de la divisibilité, qui oppose le corps divisible à l'âme indivisible."),
        o("Je sens que mon corps me fait mal ; donc il existe un corps.", "Cet énoncé relève de la preuve de l'existence des corps, non de la distinction de l'âme et du corps."),
        o("Je pense, donc Dieu existe.", "Ce n'est pas le cogito ; l'existence de Dieu se prouve dans la troisième *Méditation* par l'idée d'infini."),
      ],
    },
    {
      id: "objection-elisabeth",
      niveau: 2,
      notions: ["interaction"],
      type: "qcm",
      question: "Quelle objection la princesse Élisabeth de Bohême fait-elle au dualisme cartésien (lettres de 1643) ?",
      options: [
        o("Comment une substance inétendue peut-elle mouvoir un corps, alors que mouvoir suppose le contact entre choses étendues ?", "C'est le problème de l'interaction : le mécanisme d'action de l'âme sur le corps.", true),
        o("Comment prouver que Dieu existe ?", "La question n'est pas celle de la correspondance : Élisabeth s'adresse au lien de l'âme et du corps."),
        o("Comment distinguer le rêve de la veille ?", "C'est un thème de la première *Méditation*, non de la correspondance avec Élisabeth."),
        o("Pourquoi les animaux n'ont-ils pas d'âme ?", "Le sujet de la correspondance est l'union de l'âme et du corps humains."),
      ],
    },
    {
      id: "epiphenomenisme-def",
      niveau: 2,
      notions: ["variantes"],
      type: "qcm",
      question: "Que soutient l'épiphénoménisme ?",
      options: [
        o("La conscience est causée par le cerveau mais ne cause rien en retour.", "C'est la thèse du sous-produit sans efficacité (Huxley, 1874).", true),
        o("La conscience cause le comportement.", "C'est l'interactionnisme ; l'épiphénoménisme nie cette efficacité."),
        o("La conscience n'existe pas.", "C'est l'éliminativisme ; l'épiphénoménisme admet l'existence de la conscience, mais la dit inerte."),
        o("La conscience et le cerveau sont une seule et même chose.", "C'est la théorie de l'identité, qui n'est pas épiphénoméniste."),
      ],
    },
    {
      id: "deux-horloges",
      niveau: 2,
      notions: ["variantes"],
      type: "qcm",
      question: "Deux horloges parfaitement réglées au départ s'accordent sans qu'aucune agisse sur l'autre. De quelle conception du rapport âme-corps est-ce l'image (Leibniz, 1696) ?",
      options: [
        o("Le parallélisme, par harmonie préétablie.", "Les deux séries (âme et corps) se correspondent sans influence mutuelle, d'après un accord établi par Dieu.", true),
        o("L'occasionnalisme.", "Il suppose l'intervention continuelle de Dieu à chaque occasion ; l'harmonie préétablie est un accord initial."),
        o("L'interactionnisme.", "Les horloges n'agissent pas l'une sur l'autre : c'est exactement le contraire."),
        o("L'épiphénoménisme.", "Il suppose une action du corps sur l'âme, sans retour ; les deux horloges ne s'influencent pas du tout."),
      ],
    },
    {
      id: "theatre-cartesien",
      niveau: 2,
      notions: ["representation"],
      type: "vraifaux",
      affirmation: "L'expression « théâtre cartésien » est de Descartes lui-même.",
      juste: false,
      pourquoi: "Elle est forgée par Daniel Dennett (*Consciousness Explained*, 1991). Pour Descartes, les idées sont des modes de la pensée ; l'image d'un spectateur intérieur devant des représentations s'est surtout fixée chez ses héritiers empiristes et dans l'imagerie populaire.",
    },
    {
      id: "emergence-def",
      niveau: 2,
      notions: ["emergence"],
      type: "qcm",
      question: "Qu'est-ce qu'une propriété émergente ?",
      options: [
        o("Une propriété qui appartient à un tout organisé sans appartenir à ses parties ni s'en déduire simplement.", "C'est la définition de l'émergence ; la liquidité de l'eau en est un exemple.", true),
        o("Une propriété qui n'existe que dans l'esprit de l'observateur.", "Ce serait une propriété subjective ; l'émergence est une propriété du tout, qu'on la découvre ou non."),
        o("Une propriété que possède chacune des parties séparément.", "C'est une propriété commune ou additive, non une propriété émergente."),
        o("Une propriété divine qui descend dans la matière.", "Rien dans la définition ne fait intervenir une origine divine ; l'émergentisme est une thèse sur l'organisation."),
      ],
    },
    {
      id: "psychopannychie-calvin",
      niveau: 2,
      notions: ["survie"],
      type: "qcm",
      question: "Qui a écrit contre la psychopannychie (le sommeil de l'âme entre la mort et la résurrection) ?",
      options: [
        o("Jean Calvin (*Psychopannychia*, rédigée en 1534, publiée en 1542).", "C'est son traité contre ceux qui soutenaient le sommeil de l'âme.", true),
        o("Thomas d'Aquin.", "Il est antérieur à ce débat ; il soutient une âme subsistante, mais n'écrit pas contre la psychopannychie nommée ainsi."),
        o("Descartes.", "Il traite de la survie de l'âme dans les *Méditations*, non de la psychopannychie."),
        o("Ibn Sīnā.", "Il écrit sur l'âme et la résurrection, mais le débat de la psychopannychie est chrétien et moderne."),
      ],
    },
    {
      id: "trichotomie-paul",
      niveau: 2,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Quelle division de l'être humain propose saint Paul (1 Thessaloniciens 5, 23) ?",
      options: [
        o("Esprit (*pneuma*), âme (*psychè*) et corps (*sôma*).", "C'est la trichotomie paulinienne.", true),
        o("Partie rationnelle, partie irascible et partie désirante.", "C'est la tripartition platonicienne de l'âme (*République*, IV), non celle de Paul."),
        o("Matière, forme et privation.", "C'est un vocabulaire aristotélicien de la nature, non une division de l'homme."),
        o("*Jism*, *nafs* et *rūḥ*.", "Ces termes arabes sont ceux de la tradition islamique, non de Paul."),
      ],
    },
    // ───────────── niveau 3
    {
      id: "temperature-expliquer",
      niveau: 3,
      notions: ["physicalisme"],
      type: "qcm",
      question: "La température d'un gaz s'explique par l'énergie cinétique moyenne de ses molécules, et le mot « température » reste pourtant utile. Que montre cet exemple contre un argument d'Ockham appliqué à l'esprit ?",
      options: [
        o("Qu'expliquer un concept par des mécanismes physiques ne le rend pas superflu.", "Le concept garde un rôle propre ; le rasoir demande de ne pas multiplier les entités, non de supprimer les concepts.", true),
        o("Que le rasoir d'Ockham est faux.", "Il n'est pas faux ; il porte sur les entités, non sur les concepts."),
        o("Que le mental n'existe pas.", "L'exemple ne dit rien de l'existence du mental ; il porte sur la valeur d'un argument d'économie."),
        o("Que la température est une entité immatérielle.", "L'exemple ne dit rien de tel : la température est une propriété physique."),
      ],
    },
    {
      id: "physicalisme-langage",
      niveau: 3,
      notions: ["physicalisme"],
      type: "vraifaux",
      affirmation: "Le mot « physicalisme » naît chez Neurath et Carnap (vers 1931) comme une thèse sur le langage de la science, avant de devenir une thèse sur ce qui existe.",
      juste: true,
      pourquoi: "Le physicalisme d'origine est linguistique (tout énoncé de science se traduit en langage de la physique, d'où l'unité de la science). Le passage à la thèse ontologique (tout ce qui existe est physique) est un pas de plus.",
    },
    {
      id: "penrose-hameroff",
      niveau: 3,
      notions: ["physicalisme"],
      type: "vraifaux",
      affirmation: "Le recours de Penrose et Hameroff à la mécanique quantique pour expliquer la conscience fait consensus chez les neuroscientifiques.",
      juste: false,
      pourquoi: "L'hypothèse est controversée : des calculs (Tegmark, 2000) indiquent que la cohérence quantique ne survivrait pas assez longtemps dans un cerveau chaud et humide. On se garde aussi des transpositions hâtives du quantique à l'esprit.",
    },
    {
      id: "arnauld-triangle",
      niveau: 3,
      notions: ["distinction"],
      type: "qcm",
      question: "Arnauld objecte à Descartes qu'on peut concevoir clairement un triangle rectangle sans penser au rapport entre ses côtés. Quel est le point ?",
      options: [
        o("Concevoir clairement une chose sans une autre ne montre pas qu'elles soient séparables si la conception de la première est incomplète.", "L'idée de l'esprit pourrait être incomplète : elle laisserait de côté un lien nécessaire avec le corps.", true),
        o("Le triangle rectangle n'existe pas.", "Le but de l'exemple n'est pas de nier son existence, mais de montrer qu'une conception claire peut être incomplète."),
        o("Les mathématiques ne servent pas en métaphysique.", "Arnauld utilise un exemple mathématique, mais sans nier leur rôle."),
        o("Le corps est plus certain que l'âme.", "Arnauld ne soutient pas cela ; il conteste la validité du passage."),
      ],
    },
    {
      id: "pilote-navire",
      niveau: 3,
      notions: ["mecanisme"],
      type: "vraifaux",
      affirmation: "Pour Descartes, l'âme est dans le corps comme un pilote dans son navire.",
      juste: false,
      pourquoi: "Il écarte précisément cette image (*Méditations*, VI) : les sensations de douleur et de faim montrent que l'âme est unie au corps de façon plus étroite, « mêlée » à lui, comme un seul tout.",
    },
    {
      id: "union-notion-primitive",
      niveau: 3,
      notions: ["interaction"],
      type: "vraifaux",
      affirmation: "Descartes répond à Élisabeth que l'union de l'âme et du corps est une notion primitive, connue par la vie ordinaire plutôt que par la méditation métaphysique.",
      juste: true,
      pourquoi: "Dans les lettres de 1643, il distingue trois notions primitives : l'âme, le corps et leur union. La troisième se connaît par les sens et la conduite de la vie, non en la déduisant.",
    },
    {
      id: "regression-ryle",
      niveau: 3,
      notions: ["ryle-wittgenstein"],
      type: "qcm",
      question: "Pourquoi Ryle juge-t-il que savoir-faire ne se réduit pas à savoir-que (« légende intellectualiste ») ?",
      options: [
        o("Si agir intelligemment demandait d'abord de considérer une règle, cette considération serait elle-même un acte intelligent à guider par une autre considération, et ainsi à l'infini.", "C'est l'argument de régression : l'intelligence est dans la manière d'agir.", true),
        o("Parce que les règles n'existent pas.", "Ryle ne nie pas les règles ; il nie qu'agir intelligemment suppose de les considérer d'abord."),
        o("Parce que savoir-que est faux.", "Le savoir-que existe ; Ryle nie qu'il soit la source du savoir-faire."),
        o("Parce que les animaux savent ce que nous savons.", "L'argument ne porte pas sur les animaux."),
      ],
    },
    {
      id: "ver-poutre",
      niveau: 3,
      notions: ["stratification"],
      type: "qcm",
      question: "L'analogie du ver dans la poutre (les parties d'un niveau ignorent le niveau supérieur dont elles participent) établit…",
      options: [
        o("La possibilité d'un niveau qui nous échappe, sans prouver qu'il existe.", "Elle répond à « on ne voit pas d'âme sous le microscope », sans démontrer qu'il y en a une.", true),
        o("L'existence de l'âme.", "Une analogie n'est pas une preuve d'existence ; la même forme d'argument s'appliquerait à n'importe quel niveau imaginé."),
        o("L'inexistence de l'âme.", "L'argument va dans le sens contraire : il montre que l'absence de perception n'est pas un argument contre."),
        o("La réfutation du physicalisme.", "Il ne réfute rien ; il indique seulement qu'un argument fondé sur ce que nous ne voyons pas est faible."),
      ],
    },
    {
      id: "trois-domaines-def",
      niveau: 3,
      notions: ["trois-domaines"],
      type: "qcm",
      question: "Dans le modèle ternaire de Jean Alphonse, à quoi correspondent le physique, le psychique et le spirituel ?",
      options: [
        o("Aux propriétés, aux qualifications et aux valeurs.", "C'est la définition de ses trois domaines irréductibles.", true),
        o("Aux atomes, aux molécules et aux cellules.", "Ce sont des niveaux d'organisation matérielle, non les trois domaines de la doctrine."),
        o("Au corps, à l'âme et à Dieu.", "Dieu n'est pas un domaine parmi les trois ; la division est interne à la création et à la personne."),
        o("À la raison, à la volonté et à l'imagination.", "Ce sont des facultés ; les domaines de l'auteur ne sont pas des facultés."),
      ],
    },
    {
      id: "absence-refutation",
      niveau: 3,
      notions: ["ecarter"],
      type: "vraifaux",
      affirmation: "Si aucune preuve décisive ne réfute le dualisme, il s'ensuit qu'il est vrai.",
      juste: false,
      pourquoi: "L'absence de réfutation ne fonde ni la vérité d'une thèse ni sa possibilité réelle. Elle justifie seulement de ne pas la rejeter par principe ; pour l'établir, il faut des arguments positifs.",
    },
    {
      id: "emergence-calcul",
      niveau: 3,
      notions: ["emergence"],
      type: "vraifaux",
      affirmation: "Une propriété que l'on ne découvre que par un calcul ou une simulation est émergente au sens fort.",
      juste: false,
      pourquoi: "Elle est émergente au sens faible : elle se déduit en principe des parties et de leurs lois, même si le calcul est long. L'émergence forte demande une irréductibilité de principe.",
    },
    // ───────────── niveau 4
    {
      id: "mort-chaine-incomplete",
      niveau: 4,
      notions: ["survie"],
      type: "validite",
      premisses: ["p", "q", "(p ∧ q) → r", "r → s"],
      conclusion: "t",
      consigne: "Soit $p$ : « le vivant et le cadavre récent ont la même matière et la même organisation » ; $q$ : « ils diffèrent par la vie » ; $r$ : « la vie n'est pas explicable par la matière seule » ; $s$ : « il existe un principe immatériel (l'âme) » ; $t$ : « ce principe subsiste après la mort ». Les prémisses vont jusqu'à $s$. La conclusion $t$ s'ensuit-elle ?",
      explication: "Non : il manque le pas de $s$ à $t$. Contre-exemple : $p$, $q$, $r$, $s$ vrais et $t$ faux. Il peut y avoir un principe immatériel qui ne survit pas (l'âme d'Aristote est la forme du corps et ne lui survit pas, sauf peut-être l'intellect). Il faut une prémisse supplémentaire (simplicité de l'âme, subsistance, révélation).",
    },
    {
      id: "evolution-valide",
      niveau: 4,
      notions: ["variantes"],
      type: "validite",
      premisses: ["(p ∧ q) → ¬r", "q", "r"],
      conclusion: "¬p",
      consigne: "Soit $p$ : « la conscience n'a aucun pouvoir causal » ; $q$ : « la sélection naturelle ne façonne que ce qui a des effets sur la survie » ; $r$ : « la conscience a été façonnée par la sélection ». Le schéma de l'objection évolutionniste à l'épiphénoménisme est-il valide ?",
      explication: "Oui : de $q$ et $r$, si $p$ était vrai, alors $p ∧ q$ vrai donnerait $¬r$, ce qui contredit $r$. Donc $¬p$. La question est la vérité de $r$, que l'épiphénoméniste conteste en parlant de sous-produit.",
    },
    {
      id: "epiphenomene-reponse",
      niveau: 4,
      notions: ["variantes"],
      type: "qcm",
      question: "À l'objection évolutionniste (la conscience est trop élaborée pour n'avoir pas été sélectionnée), que peut répondre l'épiphénoméniste ?",
      options: [
        o("Que la conscience est un sous-produit de traits du cerveau qui, eux, ont été sélectionnés, comme les écoinçons d'une voûte suivent des arcs.", "C'est la parade qui nie la prémisse « la conscience a été façonnée par la sélection ».", true),
        o("Que la sélection naturelle n'existe pas.", "Ce serait nier la biologie ; l'épiphénoméniste accepte la sélection naturelle."),
        o("Que la conscience cause en fait le comportement.", "Ce serait renoncer à l'épiphénoménisme."),
        o("Que l'évolution n'a rien à dire sur le cerveau.", "L'épiphénoméniste ne le prétend pas : il dit que la conscience est un effet du cerveau."),
      ],
    },
    {
      id: "emergence-kim",
      niveau: 4,
      notions: ["emergence"],
      type: "qcm",
      question: "Quel dilemme Kim oppose-t-il à l'émergence forte ?",
      options: [
        o("Si la propriété émergente agit causalement sur sa base, elle entre en conflit avec la clôture causale du physique ; sinon, elle est épiphénoménale.", "C'est le problème de l'exclusion appliqué à l'émergentisme.", true),
        o("Si elle est émergente, elle est faible ; si elle est faible, elle n'existe pas.", "L'émergence faible existe : elle est seulement réductible en principe."),
        o("Si elle existe, Dieu existe.", "L'argument de Kim est un argument de causalité, non de théologie."),
        o("Si elle est mentale, elle est inconsciente.", "Le dilemme ne porte pas sur le caractère conscient ou non."),
      ],
    },
    {
      id: "explicatif-ontologique",
      niveau: 4,
      notions: ["trois-domaines"],
      type: "qcm",
      question: "Le « fossé explicatif » (Levine, 1983) montre que nous ne savons pas déduire l'expérience des propriétés physiques. Pourquoi cela ne suffit-il pas à établir la doctrine de l'irréduction ?",
      options: [
        o("Parce qu'il porte sur nos concepts et nos explications, non sur les domaines eux-mêmes : une identité peut être vraie sans être explicable.", "Du fossé conceptuel à l'irréductibilité ontologique, il faut un argument de plus.", true),
        o("Parce que le fossé n'existe pas.", "Beaucoup de philosophes le reconnaissent, y compris des physicalistes."),
        o("Parce que Levine soutient le dualisme de substances.", "Levine défend plutôt le physicalisme, tout en reconnaissant le fossé."),
        o("Parce que les valeurs se réduisent aux propriétés.", "Ce n'est pas l'objet de l'argument de Levine."),
      ],
    },
    {
      id: "mort-objection-vitalisme",
      niveau: 4,
      notions: ["survie"],
      type: "qcm",
      question: "Parmi ces objections à l'argument de la mort, laquelle vise sa première prémisse (« le vivant et le cadavre récent ont la même matière et la même organisation ») ?",
      options: [
        o("Les deux diffèrent immédiatement par la circulation, le métabolisme et l'activité électrique du cerveau : leur organisation dynamique n'est pas la même.", "Elle nie que l'organisation soit identique : c'est la prémisse 1 qui est fausse.", true),
        o("Le vitalisme a reculé devant la biologie.", "Cette objection vise le pas de la différence de vie à un principe immatériel, non la première prémisse."),
        o("Un principe immatériel peut exister sans survivre.", "Elle vise le dernier pas, de l'immatériel à la survie."),
        o("La mort n'existe pas.", "Ce n'est pas une objection ciblée sur la prémisse."),
      ],
    },
    {
      id: "aristote-survie",
      niveau: 4,
      notions: ["platon-aristote", "survie"],
      type: "vraifaux",
      affirmation: "La définition d'Aristote de l'âme comme entéléchie première d'un corps naturel organisé démontre que l'âme survit à la mort du corps.",
      juste: false,
      pourquoi: "C'est l'inverse : si l'âme est la forme d'un corps organisé, elle n'existe pas sans lui, comme la vue sans l'œil. La seule exception possible est l'intellect agent, dont le statut est discuté.",
    },
    {
      id: "ancestralite",
      niveau: 4,
      notions: ["ecarter"],
      type: "qcm",
      question: "Que vise l'objection de l'ancestralité (Meillassoux) contre une thèse qui donne la priorité à l'expérience vécue (type Bitbol) ?",
      options: [
        o("Comment comprendre les énoncés sur l'univers antérieur à toute vie, que la science date par des isotopes, si l'expérience est première ?", "C'est l'objection de l'arche-fossile : les faits anciens précèdent toute conscience.", true),
        o("L'impossibilité de la mécanique quantique.", "L'objection ne porte pas sur la physique quantique."),
        o("L'existence du cerveau.", "Elle ne conteste pas l'existence du cerveau."),
        o("Le caractère religieux de la thèse.", "Elle ne porte pas sur la religion, mais sur la portée des énoncés."),
      ],
    },
    // ───────────── niveau 5
    {
      id: "appariement-kim",
      niveau: 5,
      notions: ["interaction"],
      type: "qcm",
      question: "En quoi consiste le problème de l'appariement (Kim, *Lonely Souls*, 2001) ?",
      options: [
        o("À dire ce qui fait que *cette* âme agit sur *ce* corps et non sur un autre, quand les âmes n'ont pas de lieu : la relation spatiale qui apparie deux corps fait défaut.", "C'est l'objection : sans relation spatiale, qu'est-ce qui fixe qui agit sur qui ?", true),
        o("À dire comment une âme meurt.", "C'est une question sur la mort, non l'appariement."),
        o("À montrer que deux corps ne peuvent pas être au même endroit.", "C'est un principe de l'impénétrabilité des corps, sans rapport avec l'interaction."),
        o("À prouver que l'âme est une machine.", "Le problème est dirigé contre le dualisme de substances, non pour le réduire à un mécanisme."),
      ],
    },
    {
      id: "complete-adequate",
      niveau: 5,
      notions: ["distinction"],
      type: "qcm",
      question: "À Arnauld, Descartes répond en distinguant une idée **complète** d'une idée **adéquate**. Que signifie cette réponse ?",
      options: [
        o("Pour conclure à la distinction réelle, il suffit que l'idée de l'esprit soit complète (assez pour le connaître comme une substance), sans qu'elle soit adéquate (exhaustive).", "L'esprit est connu comme substance par la pensée seule ; on n'a pas besoin de tout savoir de lui.", true),
        o("L'idée de Dieu est complète et adéquate.", "La distinction répond à l'objection d'Arnauld sur l'âme et le corps, non à la question de Dieu."),
        o("Une idée adéquate est une idée fausse.", "Le mot « adéquat » n'est pas synonyme de faux."),
        o("Une idée complète n'existe jamais.", "Pour Descartes, l'idée de l'esprit est complète au sens précisé : suffisante pour le distinguer comme substance."),
      ],
    },
    {
      id: "zuhandenheit",
      niveau: 5,
      notions: ["representation"],
      type: "qcm",
      question: "Que montre l'exemple heideggérien du marteau (*Être et temps*, 1927) contre le modèle représentationnel de l'esprit ?",
      options: [
        o("Que l'outil en usage (« à portée de main ») est vécu sans être objet de représentation ; il ne devient objet que quand il casse : la représentation est dérivée.", "C'est le primat de l'usage pratique sur la contemplation théorique.", true),
        o("Que le marteau est un symbole mental.", "C'est l'inverse : l'outil en usage n'est pas un symbole dans l'esprit."),
        o("Que l'esprit est identique au cerveau.", "L'exemple ne porte pas sur le rapport cerveau-esprit."),
        o("Que les outils pensent.", "L'argument ne dit rien d'une pensée de l'outil ; il décrit notre rapport pratique à lui."),
      ],
    },
    {
      id: "analogie-limite",
      niveau: 5,
      notions: ["stratification"],
      type: "qcm",
      question: "Pourquoi l'analogie « cellules / personne » ne suffit-elle pas à établir qu'il existe un niveau supérieur à celui de l'homme, que celui-ci ne percevrait pas ?",
      options: [
        o("Parce que nous connaissons le niveau « personne » étant des personnes ; pour un niveau supérieur au nôtre, l'analogie ne fournit aucun accès, et la même forme d'argument s'appliquerait à tout superstrat imaginé.", "L'analogie établit une possibilité, non une existence, et elle ne dit rien sur la connaissance du niveau supérieur.", true),
        o("Parce que les cellules ne forment pas une personne.", "Elles composent bien un corps ; ce n'est pas le point faible de l'analogie."),
        o("Parce que l'âme n'existe pas.", "Cela supposerait la conclusion contraire sans argument."),
        o("Parce que la biologie interdit toute analogie.", "L'analogie est un outil de pensée légitime ; elle n'est simplement pas une preuve."),
      ],
    },
  ],
};
