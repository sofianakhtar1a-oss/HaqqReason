import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const introduction: Chapitre = {
  id: "introduction",
  titre: "Qu'est-ce que la philosophie de l'esprit ?",
  resume:
    "Le domaine, ses questions et son vocabulaire ; le divorce de la philosophie et de la psychologie (Frege, Husserl), Ryle et Wittgenstein, le retour de l'esprit et le naturalisme ; aprioristes contre éliminativistes ; les tensions qui structurent la suite du cours.",
  notions: [
    { id: "objet", nom: "L'objet et la méthode : phénomènes mentaux, analyse conceptuelle, sens neutre de « philosophie de l'esprit »" },
    { id: "cognition", nom: "Les deux sens de « cognition » et les sciences cognitives" },
    { id: "histoire", nom: "Des problèmes anciens : le « dernier bastion » et le repli de la philosophie" },
    { id: "psychologisme", nom: "Le psychologisme et le divorce de la philosophie et de la psychologie (Frege, Husserl)" },
    { id: "ryle", nom: "Ryle, Wittgenstein et la méfiance envers l'intériorité" },
    { id: "naturalisme", nom: "Le retour de la psychologie : révolution cognitive et naturalisme" },
    { id: "apriorisme", nom: "L'aprioriste : analyse conceptuelle et argument de Malcolm" },
    { id: "eliminativisme", nom: "L'éliminativiste : la psychologie populaire comme théorie périmée" },
    { id: "holisme", nom: "Le holisme du mental et la rationalité (Davidson)" },
    { id: "tensions", nom: "Les quatre tensions de la philosophie de l'esprit" },
    { id: "positions", nom: "Les grandes positions sur le rapport âme-corps et le scepticisme métaphysique" },
    { id: "paralogismes", nom: "Les paralogismes de la psychologie rationnelle (Kant)" },
    { id: "sciences", nom: "Esprit, langage et sciences : ce que la science tranche et ne tranche pas" },
  ],
  sections: [
    {
      id: "vocabulaire",
      titre: "Vocabulaire et objet",
      blocs: [
        {
          b: "p",
          t: "Tu te demandes sans doute pourquoi un cours de logique s'ouvre sur l'esprit. La raison est simple : penser, croire, désirer, inférer, ce sont des actes de l'esprit, et la logique parle des normes qui les gouvernent. Ce premier chapitre pose le décor : de quoi parle-t-on, avec quels mots, quelle méthode, quelle histoire, et quelles questions restent ouvertes. Les théories elles-mêmes viennent ensuite ; ici, on les annonce et on te renvoie.",
        },
        {
          b: "def",
          titre: "philosophie de l'esprit",
          t: [
            "La **philosophie de l'esprit** est la branche de la philosophie qui s'interroge sur la nature des états et événements **mentaux** (sensations, croyances, désirs, intentions, pensées, émotions, volitions, conscience) et sur leur rapport au corps et au monde.",
            "Sa méthode est d'abord **conceptuelle** : elle analyse ce que veulent dire « croire », « désirer », « sentir », pour dégager l'essence de ces phénomènes. Elle dialogue aujourd'hui avec les sciences, mais ne se réduit pas à une expérimentation : le philosophe de l'esprit n'est pas un psychologue de laboratoire.",
          ],
        },
        {
          b: "piege",
          titre: "« Esprit » en français, *mind* en anglais",
          t: [
            "En français, « philosophie de l'esprit » a longtemps désigné une **doctrine** : le spiritualisme, qui promeut l'esprit contre la matière (la collection « Philosophie de l'esprit » de Lavelle et Le Senne chez Aubier en est l'exemple classique). L'anglais *philosophy of mind* est au contraire un **domaine thématique neutre** : le mental, quelle que soit la doctrine (matérialiste, dualiste ou autre).",
            "Dans ce cours, la locution est neutre. Distingue donc le **mental** (ce qui a trait à la pensée, aux sensations, aux attitudes) du **spirituel** (ce qui relève de l'âme au sens religieux). On peut être matérialiste et faire de la philosophie de l'esprit ; on peut croire à une âme immatérielle sans que cela fasse de la philosophie de l'esprit une apologie.",
          ],
        },
        {
          b: "p",
          t: "Le champ couvre à la fois des **phénomènes** (sensations, désirs, croyances, volitions, jugements, émotions, passions, sentiments, conscience) et des **facultés** (sens, intuition, imagination, raison). On y range donc les états de natures très différentes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "États perceptifs", t: "Voir, entendre, sentir : le mental en prise directe sur le monde par les sens." },
            { titre: "États cognitifs", t: "Croire, savoir, supposer, juger : des états qui se prononcent sur ce qui est le cas." },
            { titre: "États conatifs", t: "Désirer, avoir l'intention, vouloir : des états qui visent ce qui doit advenir." },
            { titre: "États affectifs", t: "Émotions, passions, sentiments : des états où le sujet est touché par ce qu'il vit." },
          ],
        },
        {
          b: "rem",
          titre: "Un trait commun : la norme",
          t: "Attribuer à quelqu'un une croyance ou un désir suppose de le tenir pour **rationnel** à un certain degré (cohérent, sensible aux raisons). Les états mentaux ont donc une dimension normative que n'ont pas les états d'un caillou : cette particularité nourrira les tensions de la dernière partie.",
        },
        {
          b: "h",
          t: "Deux sens du mot « cognition »",
        },
        {
          b: "def",
          titre: "cognition",
          t: [
            "Au sens des **sciences cognitives**, la **cognition** est toute forme de traitement d'information (perception, mémoire, schéma d'action, évaluation) qui permet à un organisme, humain ou non, de s'ajuster de façon flexible à son milieu.",
            "Ce n'est pas le sens de la **théorie de la connaissance** (Descartes, Leibniz, Kant, Hegel), où connaître, c'est savoir : tenir pour vrai ce qui est vrai, avec une justification. Cette dernière question relève du domaine « Théorie de la connaissance ».",
          ],
        },
        {
          b: "piege",
          t: "Confondre les deux sens. Le sens des sciences cognitives est **élargi** : il inclut les animaux et même des machines, et ne suppose aucun savoir au sens propre. Un thermostat « traite de l'information » sur la température ; dirais-tu qu'il *connaît* la température ? Selon la définition fonctionnelle, peut-être ; selon celle de la connaissance, non.",
        },
        {
          b: "def",
          titre: "sciences cognitives",
          t: "Ensemble interdisciplinaire (psychologie et ses branches, neurosciences, intelligence artificielle, linguistique, anthropologie cognitive, philosophie) censé étudier la cognition comme objet commun. Réserve de Pascal Engel : l'unité de ce domaine est une **espérance**, non un acquis. Leur histoire est racontée au chapitre « Histoire et disciplines des sciences cognitives ».",
        },
        {
          b: "histoire",
          titre: "Le manuel qui guide ce chapitre",
          t: "Ce chapitre suit la structure de l'introduction de Pascal Engel (né en 1954, logicien et philosophe analytique), *Introduction à la philosophie de l'esprit* (La Découverte, 1994 ; première édition en 1992 sous le titre *États d'esprit*). Du même auteur : *Identité et référence* (1985, sur Frege et Kripke), *La norme du vrai* (Gallimard, 1989) et *Davidson et la philosophie du langage* (PUF, 1994). Engel est aussi le traducteur français de Davidson et de Dennett ; son livre est le manuel francophone de référence pour la tradition analytique (Davidson, Dennett, Fodor, Dretske, Parfit).",
        },
        {
          b: "retenir",
          t: [
            "La philosophie de l'esprit étudie le mental (sensations, croyances, désirs, intentions, émotions, conscience) par une analyse conceptuelle éclairée par les sciences.",
            "En français, la locution a pu désigner un spiritualisme ; ici elle est neutre : mental n'est pas spirituel.",
            "Les sciences cognitives parlent de cognition comme traitement d'information, un sens plus large que celui de la théorie de la connaissance.",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "Histoire : de l'âme à la psychologie",
      blocs: [
        {
          b: "p",
          t: "Les problèmes de l'esprit ne datent pas des sciences cognitives. La philosophie s'est intéressée aux phénomènes mentaux depuis ses débuts : il y a presque autant de psychologies philosophiques que de théories du rapport âme-matière. Ce qui est nouveau, c'est l'insertion de ces questions dans un programme scientifique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Grèce", t: "Aristote, *De l'âme* : l'âme comme forme du corps vivant (voir le chapitre « Âme, corps et dualisme »)." },
            { titre: "Tradition arabe", t: "Ibn Sīnā et l'homme volant : un sujet privé de tout contact sensible saurait encore qu'il existe (voir « Âme et volonté dans la tradition islamique »)." },
            { titre: "Époque moderne", t: "Descartes sépare l'âme pensante du corps étendu ; Leibniz, Locke, Kant et Hegel renouvellent la question (voir « Leibniz : perception, conscience et petites perceptions »)." },
            { titre: "XXe siècle", t: "Psychologie scientifique, philosophie analytique, phénoménologie, puis sciences cognitives." },
          ],
        },
        {
          b: "h",
          t: "Le « dernier bastion »",
        },
        {
          b: "p",
          t: "Une thèse historique veut que la philosophie, à mesure que la psychologie scientifique avance, **perde des territoires**. Elle a d'abord perdu le monopole des processus « supérieurs » (jugement, raisonnement, inférence, volition, motifs), puis ne conserve que les propriétés les plus « intimes » : conscience, identité personnelle, âme. Ce qui reste devient un **dernier bastion**, que le philosophe est tenté de défendre en se repliant sur ce qui résiste à l'explication scientifique. Le romancier Musil donne l'image de l'âme qui se rétracte devant une équation.",
        },
        { b: "h", t: "Lecture critique du « dernier bastion »" },
        {
          b: "liste",
          num: true,
          items: [
            "La psychologie scientifique a expliqué des processus autrefois réservés à la philosophie (raisonnement, inférence, motifs).",
            "Ce qui reste à la philosophie est ce que la science n'a pas encore expliqué (conscience, identité, âme).",
            "Un repli sur ce qui résiste à l'explication est une stratégie défensive, non une preuve de la nature de ce qui résiste.",
          ],
        },
        { b: "p", t: "**Conclusion** : L'inexpliqué actuel ne démontre pas, à lui seul, que l'esprit échappe à toute explication scientifique." },
        {
          b: "rem",
          titre: "Portée pour l'apologétique",
          t: "Ce repli éclaire un risque pour qui défend l'âme : appuyer une thèse sur ce que la science n'explique pas l'expose à reculer à chaque progrès scientifique. C'est l'argument du « Dieu des lacunes », transposé à l'âme. Une défense solide de l'âme (voir « Âme, corps et dualisme ») doit s'appuyer sur des **arguments positifs** (sur la conscience, l'unité du sujet, la distinction du mental et du physique), non sur l'ignorance du moment.",
        },
        {
          b: "h",
          t: "Le puritanisme scientifique",
        },
        {
          b: "p",
          t: "Un autre aspect de la situation : beaucoup de scientifiques évitent le mot « esprit », par crainte d'être associés au créationnisme ou à la parapsychologie, et préfèrent « philosophie cognitive » ou « philosophie de la psychologie ». Engel juge cette prudence mal placée. Dennett la compare à un tabou, celui d'en parler comme on parle du sexe : le tabou profite à ceux qui sont hostiles à toute analyse scientifique, et laisse le terrain aux spiritualistes. Il faut pouvoir parler de l'esprit comme d'une chose **naturelle**, sans lui prêter de propriétés mystérieuses.",
        },
        {
          b: "retenir",
          t: [
            "Les questions sur l'esprit sont aussi anciennes que la philosophie ; seule leur insertion dans les sciences est récente.",
            "Le « dernier bastion » est une stratégie de repli, non un argument ; l'argument des lacunes expose celui qui l'emploie.",
            "Parler de l'esprit sans mystère ni tabou : tel est le programme du naturalisme modéré (Dennett).",
          ],
        },
      ],
    },
    {
      id: "divorce",
      titre: "Le divorce Frege/Husserl et le psychologisme",
      blocs: [
        {
          b: "p",
          t: "Pourquoi la philosophie, qui naguère traitait des idées comme d'événements de l'esprit, s'est-elle éloignée de la psychologie au tournant du XXe siècle ? On cite des raisons **externes** (renouveau de la psychologie et des sciences du cerveau, intérêt pour les sciences cognitives, métaphore du cerveau-ordinateur, technologies de l'information, sentiment d'un « nouveau paradigme »). Elles ne suffisent pas : il faut aussi une évolution **interne** à la philosophie, que nous suivons ici.",
        },
        {
          b: "histoire",
          titre: "L'acte de naissance",
          t: "L'acte de naissance de la philosophie contemporaine est un **divorce entre philosophie et psychologie**. Frege (*Les fondements de l'arithmétique*, Breslau, 1884) demande de séparer nettement le psychologique du logique, le subjectif de l'objectif ; Husserl (*Recherches logiques*, 1900-1901, d'abord ses « Prolégomènes ») mène contre le psychologisme une critique systématique. Frege est le fondateur de la philosophie analytique, Husserl celui de la phénoménologie : leur rejet commun du psychologisme en logique s'étend à la psychologie dans les autres domaines, tandis que la psychologie elle-même s'émancipe.",
        },
        {
          b: "def",
          titre: "psychologisme",
          t: "Le **psychologisme** réduit la logique (ou la connaissance) à la psychologie : les lois logiques seraient des lois empiriques de la pensée, des régularités sur la façon dont les humains raisonnent (thèse attribuée à Mill, Sigwart, Erdmann). Plus largement, c'est l'idée que les contenus de pensée s'expliquent par les représentations psychologiques.",
        },
        { b: "h", t: "Les trois arguments anti-psychologistes de Frege" },
        {
          b: "liste",
          num: true,
          items: [
            "La vérité est objective, la représentation est subjective.",
            "Une loi logique est normative (elle dit comment il faut penser), non descriptive (comment on pense).",
            "Deux personnes peuvent saisir la même pensée alors que leurs représentations mentales diffèrent.",
          ],
        },
        { b: "p", t: "**Conclusion** : Les lois logiques et les contenus de pensée ne se réduisent pas aux processus psychologiques." },
        {
          b: "rem",
          t: "Pour la question du psychologisme du point de vue de la logique, de la vérité et de la définition de la validité, voir le chapitre « Tarski et la hiérarchie des langages » (logique « Paradoxes et vérité ») ; le domaine « Théorie de la connaissance » examine ses enjeux pour la justification.",
        },
        {
          b: "histoire",
          titre: "Le Tractatus et la psychologie",
          t: "Wittgenstein, *Tractatus logico-philosophicus* (1921), 4.1121 : la psychologie n'est pas plus étroitement liée à la philosophie qu'aucune autre science naturelle. Les positivistes logiques en tirent un mot d'ordre, et séparent le **contexte de découverte** (comment on arrive à une idée : affaire de psychologie) du **contexte de justification** (ce qui la fonde : affaire de logique), distinction que Reichenbach a rendue célèbre.",
        },
        {
          b: "retenir",
          t: [
            "Frege (1884) et Husserl (1900-1901) rejettent le psychologisme : la logique est objective et normative.",
            "Ce rejet est l'acte de naissance de la philosophie analytique et de la phénoménologie, et sépare philosophie et psychologie.",
            "Les positivistes durcissent ce divorce par la distinction découverte/justification.",
          ],
        },
      ],
    },
    {
      id: "ryle-wittgenstein",
      titre: "Ryle, Wittgenstein et le langage",
      blocs: [
        {
          b: "p",
          t: "Une conviction domine alors la philosophie analytique : seul un véhicule **public** et objectif, le langage, peut apporter de la clarté en philosophie. Beaucoup de philosophes analytiques jugent donc les états mentaux mystérieux et veulent soit les analyser par le langage, soit les éliminer (diagnostic de Searle). La méfiance vise l'**intériorité**.",
        },
        {
          b: "h",
          t: "Ryle et le fantôme dans la machine",
        },
        {
          b: "def",
          titre: "fantôme dans la machine",
          t: "Formule de Gilbert Ryle (*The Concept of Mind*, 1949) pour désigner le dualisme cartésien : l'esprit y est traité comme un second théâtre d'événements cachés, hébergé dans le corps comme un fantôme dans une machine. Ryle y voit une **erreur de catégorie** : ranger les termes mentaux dans la mauvaise catégorie logique, comme celui qui, ayant visité les collèges, les bibliothèques et les laboratoires, demanderait où est « l'université ». Pour Ryle, les termes mentaux désignent des **dispositions** à se comporter, non des objets cachés.",
        },
        {
          b: "h",
          t: "Wittgenstein et le langage privé",
        },
        {
          b: "p",
          t: "Dans les *Recherches philosophiques* (1953), l'**argument du langage privé** soutient qu'un langage dont les termes se rapporteraient uniquement à des sensations privées serait sans critère de bon usage : rien ne permettrait de distinguer l'emploi correct de l'emploi qui nous *semble* correct. La douleur n'est pas un objet caché que l'on nommerait « à l'intérieur ». Wittgenstein lui-même introduit la notion de **critère** (ce qui fixe publiquement l'emploi d'un mot mental), reprise ensuite par Malcolm.",
        },
        {
          b: "piege",
          titre: "Une objection qui reste ouverte",
          t: "On répond à ces critiques que la douleur **est** bien vécue de l'intérieur : il y a un point de vue de la première personne que ne capte pas la description du comportement (c'est le thème de Nagel, voir « Conscience, qualia et phénoménologie »). Ryle et Wittgenstein critiquent surtout l'âme-substance cartésienne ; les deux critiques sont développées au chapitre « Âme, corps et dualisme », et le béhaviorisme logique de Ryle au chapitre « Identité, fonctionnalisme et causalité mentale ».",
        },
        {
          b: "h",
          t: "Des analyses « en fauteuil »",
        },
        {
          b: "p",
          t: "Malgré cette méfiance, les philosophes du langage ordinaire (Anscombe, Kenny, Austin, Ryle, Wittgenstein) ont analysé le problème des autres esprits, l'imagination, la sensation, la croyance, l'intention, la volonté. Leur méthode est une enquête conceptuelle a priori, faite « en fauteuil ». Œuvres de référence : G. E. M. Anscombe, *Intention* (1957) ; A. Kenny, *Action, Emotion and Will* (1963). Les positivistes (Hempel, *Aspects of Scientific Explanation*, 1965) s'intéressent, eux, à la relation entre sciences morales et sciences de la nature.",
        },
        {
          b: "retenir",
          t: [
            "Ryle : le dualisme cartésien est une erreur de catégorie ; les termes mentaux désignent des dispositions.",
            "Wittgenstein : un langage strictement privé n'aurait aucun critère de bon usage.",
            "Ces analyses sont conceptuelles et a priori ; elles laissent ouverte la question de l'intérieur vécu.",
          ],
        },
      ],
    },
    {
      id: "retour",
      titre: "Le retour de l'esprit et le naturalisme",
      blocs: [
        {
          b: "p",
          t: "Après la Seconde Guerre mondiale, le décor change. La psychologie cognitive, la linguistique, l'intelligence artificielle et les neurosciences se développent et renforcent des évolutions internes à la philosophie (crise de la philosophie du langage comme « philosophie première », retour des questions de pensée). Chronologie : **béhaviorisme** (années 1920-1950), puis **révolution cognitive** (années 1950-1960 : Chomsky, Miller, Newell et Simon), puis **sciences cognitives** (années 1970).",
        },
        {
          b: "def",
          titre: "béhaviorisme et psychologie cognitive",
          t: [
            "Le **béhaviorisme** n'admet que le comportement observable comme objet de la psychologie.",
            "La **psychologie cognitive** étudie les représentations et les traitements internes : plans, buts, images, croyances redeviennent centraux. Les concepts que le philosophe analysait en fauteuil sont maintenant analysés empiriquement.",
          ],
        },
        {
          b: "rem",
          t: "Cette psychologie n'a rien de commun avec la psychologie **introspective** que visaient Frege et Husserl : elle étudie des traitements d'information, non des « vécus » racontés à la première personne. C'est ce qui rend son retour compatible avec leur critique du psychologisme.",
        },
        {
          b: "h",
          t: "Le dilemme du naturalisme",
        },
        {
          b: "p",
          t: "Le **naturalisme** veut intégrer l'esprit dans l'ordre naturel. Il oscille entre deux tendances : (1) **réduire** les concepts mentaux usuels à des concepts scientifiques, ou les **remplacer** ; (2) **conserver** le vocabulaire mental usuel et en maintenir l'autonomie. Trois voies s'en dégagent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Neurophilosophie (Churchland)", t: "Éliminer ou réduire les concepts populaires, et remplacer le langage mental par un langage neuronal." },
            { titre: "Fonctionnalisme et computation (Fodor, Putnam)", t: "Conserver les croyances comme états symboliques à contenu. Fodor, *The Language of Thought* (1975) et *Psychosemantics* (1987) : croire que p, c'est être en relation avec une représentation mentale de contenu p, dont l'effet causal dépend de sa forme syntaxique." },
            { titre: "Téléosémantique et information (Dretske, Millikan)", t: "Le contenu est fixé par la fonction biologique ou l'information transportée. Dretske, *Knowledge and the Flow of Information* (1981) et *Explaining Behaviour* (1988) : le contenu d'une croyance est l'information qu'elle a pour fonction de porter, fixée par l'apprentissage ou l'évolution." },
          ],
        },
        {
          b: "p",
          t: "Ces thèses sont développées aux chapitres « Cognitivisme, calcul et langage de la pensée » et « Intentionnalité, croyance et contenu mental ». La question commune : un tel programme peut-il réussir ?",
        },
        {
          b: "h",
          t: "Faut-il se méfier du naturalisme ?",
        },
        {
          b: "p",
          t: "Le tournant mentaliste ne légitime pas pour autant le psychologisme. La fin du XIXe siècle connaissait déjà un naturalisme psychologiste (Mill, Wundt) ; Frege et Husserl lui ont répondu, et le naturalisme contemporain ne peut ignorer ces critiques (Kitcher, « The Naturalists Return », *Philosophical Review*, 1992). Dummett suggère même que le naturalisme reproduit le psychologisme. Selon Engel, il le fait en un sens, mais sous une forme très différente de celle que Frege attaquait ; lui-même défend ailleurs un psychologisme faible en logique (*La norme du vrai*, ch. XIII).",
        },
        {
          b: "p",
          t: "La tradition analytique comme la phénoménologie se retrouvent ainsi devant une même question centrale : quelle est la relation entre ce qui relève de la **nature** (causes, faits) et ce qui relève de la **norme** (raisons, règles, rationalité) ?",
        },
        {
          b: "rem",
          titre: "Que veut dire « naturaliser » ?",
          t: "Bouveresse invite à la prudence : on ne sait pas encore clairement ce que serait « naturaliser » l'intentionnalité, et les entreprises de naturalisation sont mal définies, si bien qu'il est difficile de dire si elles réussissent ou échouent. Ce scepticisme est légitime mais non définitif : Engel estime qu'on peut identifier les problèmes (par exemple celui du langage mental) sans attendre un nouveau Frege. Le texte source étant très dégradé en cet endroit, ce passage rend seulement le sens général.",
        },
        {
          b: "retenir",
          t: [
            "Le retour de la psychologie est cognitif, non introspectif : il ne rouvre pas la querelle du psychologisme.",
            "Trois voies naturalistes : neurophilosophie, fonctionnalisme-computationnel, téléosémantique.",
            "La question de fond : comment la nature s'articule-t-elle à la norme ?",
          ],
        },
      ],
    },
    {
      id: "apriorisme",
      titre: "Aprioristes et éliminativistes",
      blocs: [
        {
          b: "p",
          t: "Engel soutient que la philosophie de l'esprit n'est ni une analyse scientifique des phénomènes mentaux, ni une enquête purement conceptuelle a priori : elle a ses questions et ses concepts propres, liés aux sciences. Pour situer cette position, il oppose deux conceptions **radicales**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aprioriste (conceptualiste)", t: "La nature du mental se découvre en analysant les concepts mentaux (intention, croyance, désir, action) par l'introspection, l'expérience commune et la logique des concepts, non par l'expérimentation." },
            { titre: "Éliminativiste", t: "La psychologie de sens commun est une théorie fausse, destinée à disparaître comme le phlogistique devant la chimie de Lavoisier ; la philosophie de l'esprit deviendra une « neurophilosophie »." },
          ],
        },
        {
          b: "h",
          t: "L'aprioriste et l'analyse conceptuelle",
        },
        {
          b: "ex",
          titre: "Désir et intention : une règle d'agglomération",
          t: [
            "Si je désire manger un gâteau et désire rester mince, je ne **désire pas** (manger un gâteau *et* rester mince) : les deux choses ne se réalisent pas ensemble. Mais si j'ai l'intention d'aller à Paris et l'intention d'y voir un ami, j'ai bien l'**intention** (d'aller à Paris *et* d'y voir un ami).",
            "Leçon : l'intention obéit à une règle d'agglomération (on peut réunir deux intentions compatibles en une), non le désir. Un fait de ce genre instruit sur la « grammaire », la logique du concept. Pour la logique de l'agglomération et de la clôture sous conjonction, voir le chapitre « Paradoxes du savoir » (logique épistémique) et la logique déontique.",
          ],
        },
        { b: "h", t: "L'argument aprioriste" },
        {
          b: "liste",
          num: true,
          items: [
            "Le sens des mots mentaux est fixé par des critères publics et introspectifs (récits, comportements), non par la nature d'une espèce naturelle.",
            "Une découverte neurologique ne modifie pas ces critères.",
          ],
        },
        { b: "p", t: "**Conclusion** : Une découverte neurologique ne change pas le sens des mots mentaux." },
        {
          b: "p",
          t: "Contraste avec « eau » : c'est un concept d'espèce naturelle, dont la chimie révèle la composition (H₂O). Les concepts mentaux (intention, croyance, désir) n'auraient pas ce statut (pour Kripke et Putnam sur les termes d'espèce naturelle, voir le domaine « Philosophie du langage »).",
        },
        {
          b: "def",
          titre: "argument de Malcolm sur le rêve",
          t: [
            "Norman Malcolm (*Dreaming*, 1959) soutient que, même si l'on découvrait que rêver est une configuration neuronale, on ne parlerait plus de rêves en parlant de ces configurations. Le sens de « rêve » est entièrement déterminé par les critères usuels (récit au réveil, comportement) ; l'activité neuronale n'est pas un tel critère. Même une identité empirique « rêve = configuration neuronale » ne dirait rien de ce qu'est un rêve : on parlerait d'autre chose. C'est l'application de la notion wittgensteinienne de critère.",
            "**Objection** (Putnam, « Dreaming and Depth Grammar », 1962) : les critères ne sont pas gravés une fois pour toutes, le sens peut évoluer avec la science, comme celui d'« atome » ou d'« eau ».",
          ],
        },
        {
          b: "h",
          t: "L'éliminativiste et la psychologie populaire",
        },
        { b: "h", t: "L'argument éliminativiste" },
        {
          b: "liste",
          num: true,
          items: [
            "La psychologie populaire (croyances, désirs, espoirs, peurs) est une théorie empirique.",
            "Les théories empiriques dépassées sont éliminées (phlogistique, éther).",
            "Cette théorie est peu féconde, stagnante, sans lien avec les neurosciences.",
          ],
        },
        { b: "p", t: "**Conclusion** : Une science évoluée du mental la remplacera et éliminera son vocabulaire." },
        {
          b: "p",
          t: "Défenseurs : Richard Rorty (1965), forme latente chez Skinner et Quine, puis Paul Churchland (« Eliminative Materialism and the Propositional Attitudes », 1981) et Patricia Churchland (*Neurophilosophy*, 1986). Pour l'apologétique, l'enjeu est direct : si croyances et désirs n'existent pas, la volonté et la liberté sont éliminées avec eux. L'éliminativisme est détaillé au chapitre « Identité, fonctionnalisme et causalité mentale ».",
        },
        {
          b: "h",
          t: "La critique symétrique",
        },
        {
          b: "p",
          t: "Engel rejette les deux positions pour des raisons symétriques. **A.** L'aprioriste suppose à tort que nos concepts mentaux restent inchangés par la neurophysiologie : ce serait aussi absurde que de croire notre concept de matière inchangé par l'antimatière ou les trous noirs ; les concepts de vision ou d'image mentale se révisent avec les découvertes. **B.** L'éliminativiste suppose que les neurosciences réfutent la psychologie commune : ce serait aussi absurde que de croire que la mécanique newtonienne réfute l'idée qu'une pierre lourde est plus dure à soulever, ou que l'hydrodynamique réfute l'existence des rivières. Une science peut raffiner le sens commun sans le réfuter : c'est un fait de niveau macroscopique que ne réfute pas une description microscopique.",
        },
        {
          b: "h",
          t: "Une situation plurielle",
        },
        {
          b: "p",
          t: "La prophétie éliminativiste est douteuse : rien n'oblige une future science du mental à entrer en conflit avec la psychologie commune. Les neurosciences ont modifié certains concepts et laissé d'autres intacts. Trois cas à connaître :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le rêve (Jouvet)", t: "Michel Jouvet (Lyon) a étudié le sommeil paradoxal, qui a révisé notre idée du rêve." },
            { titre: "Les cerveaux divisés", t: "Après section du corps calleux, des patients à cerveau divisé (*split-brain*) posent la question de l'unité de la conscience et du moi." },
            { titre: "La vision aveugle", t: "Des patients cortico-lésés répondent justement sur des objets qu'ils disent ne pas voir (*blindsight*) : la discrimination se sépare de la conscience visuelle." },
          ],
        },
        {
          b: "rem",
          t: "Statut empirique inégal des théories : celles des images mentales comme représentations analogiques (Kosslyn) sont bien confirmées ; le « langage de la pensée » de Fodor (1975) reste, selon Engel, de la spéculation. La **modularité** et la spécificité des domaines de la cognition (Fodor, *La modularité de l'esprit*, 1983) ramènent même par l'empirique à la vieille psychologie des facultés (Aristote, Descartes, Reid, Gall). Voir « Cognitivisme, calcul et langage de la pensée ».",
        },
        {
          b: "rem",
          titre: "Le tournant mentaliste est-il aussi général qu'on le dit ?",
          t: "On dit parfois que les concepts mentalistes ont remplacé ceux de la philosophie du langage, de l'éthique et de la théorie de la connaissance. Ce n'est pas sûr, et trois domaines résistent. En **sémantique cognitive**, on retrouve les problèmes du sens et de la référence. En **éthique**, l'expressivisme (les valeurs expriment nos sentiments : Gibbard, 1990) n'implique pas le rejet d'un réalisme des valeurs. En **épistémologie**, l'idée d'une épistémologie naturalisée, qui ferait de la connaissance un chapitre de la psychologie, est peut-être inviable (Goldman, 1986, en discute les ressources). La psychologisation de ces domaines est donc contestée ; voir les domaines « Théorie de la connaissance » et « Morale et métaéthique ».",
        },
        {
          b: "retenir",
          t: [
            "L'aprioriste fixe le sens des mots mentaux par des critères et refuse que les neurosciences le changent (Malcolm) ; Putnam répond que les critères évoluent.",
            "L'éliminativiste prédit que la psychologie populaire disparaîtra comme le phlogistique (Churchland).",
            "Engel les renvoie dos à dos : ni apriorisme pur, ni élimination ; les sciences révisent certains concepts et en conservent d'autres.",
          ],
        },
      ],
    },
    {
      id: "tensions",
      titre: "Tensions et dilemmes",
      blocs: [
        {
          b: "p",
          t: "Il n'existe aujourd'hui aucune **théorie globale** de l'esprit. Le paradigme de l'ordinateur et du traitement symbolique est contesté, et les modèles rivaux (connexionnisme, neurosciences) n'en fournissent pas non plus (Rumelhart et McClelland, 1986 ; Smolensky, 1988). La difficulté n'est pas seulement empirique : on ne sait pas encore ce qu'est une « théorie de l'esprit ». Il en va de même de la philosophie du langage : elle a produit des théories de la signification (Davidson, qui s'inspire de la théorie de la vérité de Tarski ; Dummett, qui part de la compréhension) sans accord. Bouveresse résume : la philosophie de l'esprit n'a pas encore trouvé son Frege.",
        },
        {
          b: "h",
          t: "Quatre tensions structurantes",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Première personne / troisième personne", t: "Le point de vue subjectif du sujet contre la description objective de l'observateur (Nagel)." },
            { titre: "2. Physicalisme / autonomie du mental", t: "Tout est-il physique, ou le mental a-t-il un niveau propre (Fodor, Davidson) ?" },
            { titre: "3. Holisme / contenus propres", t: "Un état mental ne s'attribue que dans un réseau d'autres états ; pourtant, il semble avoir un contenu qui lui est propre (Davidson, Fodor)." },
            { titre: "4. Sémantique / causalité", t: "Le contenu d'une pensée semble sans pouvoir causal ; comment les pensées causent-elles des gestes en vertu de leur contenu ? (problème de la causalité mentale, Kim)." },
          ],
        },
        {
          b: "p",
          t: "On ne peut privilégier un pôle sans exorciser l'autre : ces tensions servent de grille de lecture pour les chapitres suivants. Les tensions 1 et 4 touchent en outre l'apologétique, puisqu'elles portent sur la conscience et la liberté.",
        },
        {
          b: "def",
          titre: "holisme du mental",
          t: [
            "Thèse (Davidson, « Mental Events », 1970) : un état d'esprit ne s'attribue ni ne se définit indépendamment d'autres états. Pour attribuer la croyance « Marie croit qu'il pleut », il faut lui attribuer d'autres croyances (qu'il existe de la pluie, de l'eau, qu'on se mouille) et des désirs. Cet ensemble est **ouvert**, non fini : on ne peut isoler une croyance dans une théorie fermée.",
            "De plus, la **rationalité** (la cohérence) est une condition de l'attribution : il n'y a donc pas de lois psychophysiques strictes, c'est l'**anomisme du mental**. Voir « Identité, fonctionnalisme et causalité mentale ».",
          ],
        },
        {
          b: "h",
          t: "Les grandes positions, et le scepticisme",
        },
        {
          b: "p",
          t: "Un adage dit : « *What is mind? No matter. What is matter? Never mind.* » Il résume un scepticisme sur les spéculations métaphysiques, nourri par le positivisme, par le neutralisme ou déflationnisme wittgensteinien, et par les critiques kantienne, hégélienne et heideggérienne de la métaphysique. Le combat éternel du matérialisme et du dualisme voit aussi revenir l'interactionnisme, le parallélisme et l'occasionnalisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dualisme interactionniste", t: "Descartes, puis Eccles : l'âme et le corps sont deux réalités qui agissent l'une sur l'autre." },
            { titre: "Parallélisme", t: "Leibniz : pas d'action réelle de l'un sur l'autre, mais un accord entre les deux séries." },
            { titre: "Occasionnalisme", t: "Malebranche ; en islam, les occasionnalistes ashʿarites : Dieu crée à chaque instant les accidents (voir le domaine « Philosophie de la nature », causalité divine)." },
            { titre: "Matérialisme", t: "Identité, fonctionnalisme : le mental est physique ou réalisé par du physique." },
            { titre: "Neutralisme", t: "Wittgenstein : refuser la question, qui repose sur une mauvaise image du langage." },
          ],
        },
        {
          b: "p",
          t: "Les analyses d'Engel ne découragent pas ce scepticisme ; il le juge justifié seulement contre les « **grands projets ambitieux** » : fournir une nouvelle science de l'esprit, naturaliser le mental, faire de la philosophie de l'esprit une philosophie première. Un travail philosophique **modeste** sur les problèmes (intentionnalité, action, conscience) reste possible sans théorie générale.",
        },
        {
          b: "h",
          t: "Un nouveau Kant ?",
        },
        {
          b: "def",
          titre: "paralogismes de la psychologie rationnelle",
          t: "Dans la *Critique de la raison pure* (1781), Kant appelle **paralogismes** les faux raisonnements qui concluent de « je pense » à une âme substantielle, simple, identique et immatérielle. Engel suggère qu'il manque non seulement un Frege mais un « nouveau Kant », capable d'une critique analogue de la psychologie **cognitive** : elle risque de conclure indûment de théories du traitement de l'information à la nature de l'esprit. Wittgenstein (langage privé, règles) n'est pas sûr d'être ce Kant.",
        },
        {
          b: "rem",
          titre: "Portée pour l'apologétique",
          t: "Le paralogisme vise aussi toute preuve de l'âme qui irait trop vite de l'unité du « je pense » à sa nature substantielle ; la critique doit être connue de qui défend l'âme (voir « Âme, corps et dualisme » et, pour la tradition islamique, l'homme volant d'Ibn Sīnā au chapitre « Âme et volonté dans la tradition islamique »).",
        },
        {
          b: "histoire",
          titre: "La cité philosophique",
          t: "Engel compare la philosophie de l'esprit à une ville composite : vieux bâtiments, quartiers neufs, banlieues, spéculation immobilière, promoteurs de gratte-ciel high tech, retour à la terre, rénovation. Le critère de l'habitat philosophique n'est pas esthétique : on juge les thèses à leur **vérité** et les arguments à leur **validité**. Il est utile de conserver les « plans » des théories rejetées, qui ont une valeur historique.",
        },
        {
          b: "p",
          t: "Cette ambition modeste explique le plan du manuel : exposer les difficultés conceptuelles des théories de l'esprit (par exemple celles des images mentales), et pratiquer ailleurs l'analyse conceptuelle traditionnelle (l'identité personnelle, sans cerveaux divisés ni psychiatrie). Le domaine est « pléthorique », un capharnaüm : il croise psychologie, neuropsychologie, intelligence artificielle, logique, linguistique, et Dennett juge qu'il faut une culture solide dans chaque discipline, car ce travail est interdisciplinaire.",
        },
        {
          b: "retenir",
          t: [
            "Aucune théorie globale de l'esprit n'existe ; on ne sait pas même ce qu'une telle théorie serait.",
            "Quatre tensions : première/troisième personne, physicalisme/autonomie, holisme/contenu propre, sémantique/causalité.",
            "Kant a critiqué les paralogismes de la psychologie rationnelle ; une critique analogue manque pour la psychologie cognitive.",
          ],
        },
      ],
    },
    {
      id: "esprit-langage-sciences",
      titre: "Esprit, langage et sciences",
      blocs: [
        {
          b: "h",
          t: "Du langage à l'esprit",
        },
        {
          b: "p",
          t: "François Récanati (*Philosophie du langage (et de l'esprit)*, 2008) soutient que les questions de sens renvoient à celles de pensée : quel contenu mental une phrase exprime-t-elle ? On ne peut plus parler de philosophie du langage sans philosophie de l'esprit. Cette convergence est à l'origine des sciences cognitives (langage et pensée, intelligence artificielle, traitement automatique des langues).",
        },
        {
          b: "p",
          t: "Par le langage, on décrit et on influence la réalité ; les actes de langage renvoient à l'intention du locuteur, et l'intention relève de l'esprit. Une thèse **naturaliste** ajoute que l'esprit est l'activité du cerveau : Chomsky parle d'« esprit/cerveau ». Dire seulement « esprit » expose alors, selon cette thèse, à un discours spiritualiste sans garde-fou scientifique.",
        },
        {
          b: "piege",
          t: "Cette thèse n'est pas neutre : elle **présuppose le physicalisme**. Que le mental soit l'activité du cerveau est justement ce que discutent le dualisme et ses critiques. Le chapitre « Âme, corps et dualisme » reprend l'objection dualiste à partir de Descartes ; ne tiens pas pour acquis ce qui est en question.",
        },
        {
          b: "h",
          t: "Quand la science « empiète »",
        },
        {
          b: "p",
          t: "On dit parfois que les sciences envahissent la philosophie : l'esprit (neurosciences), la morale (psychologie expérimentale, théorie des jeux, évolution de la coopération), la liberté (déterminisme quantique). Les départements détachés de la philosophie (politique, économie, psychologie, logique) en sont des exemples historiques. Les neurosciences traitent désormais des questions qui concernaient Kant ou Husserl ; le **problème de la liaison** (*binding problem*) en est l'exemple : comment des propriétés traitées dans des aires distinctes du cerveau forment-elles une perception unifiée ?",
        },
        {
          b: "rem",
          titre: "Reformuler n'est pas répondre",
          t: "L'idée que les neurosciences « répondent » aux questions de Kant et de Husserl est discutable : elles les **reformulent** en termes empiriques. Et ces apports ne tranchent pas la question **normative** : ce qu'il faut penser, croire ou faire ne se lit pas dans un scanner.",
        },
        {
          b: "ex",
          titre: "Corrélat n'est pas nature",
          t: "Une chercheuse annonce que l'amour passionnel dure de dix-huit à trente-six mois (Lucy Vincent, *Le cerveau des amoureux*). Ne reprends pas ce chiffre comme une vérité scientifique établie : il sert ici d'exemple de question « ultime » prétendument mesurée. Même si l'on mesurait la durée d'un état neuro-hormonal, on n'aurait pas épuisé la question de ce qu'est l'amour : mesurer un **corrélat** n'est pas dire la **nature** du phénomène.",
        },
        {
          b: "p",
          t: "Plus généralement, la philosophie de l'esprit intervient pour **clarifier les concepts** d'esprit, de conscience et d'émotion dont les sciences cognitives et l'intelligence artificielle font un usage constant. Pour la suite : l'âme et le corps (« Âme, corps et dualisme »), les théories physicalistes (« Identité, fonctionnalisme et causalité mentale »), le contenu (« Intentionnalité, croyance et contenu mental »), la conscience (« Conscience, qualia et phénoménologie »), l'inconscient et la personne (« Inconscient, soi, affects et identité personnelle »), puis les modèles de la cognition (« Cognitivisme, calcul et langage de la pensée » et « Neurosciences cognitives et alternatives au cognitivisme »).",
        },
        {
          b: "retenir",
          t: [
            "Philosophie du langage et philosophie de l'esprit se rejoignent : le sens renvoie à la pensée (Récanati).",
            "L'identification de l'esprit à l'activité du cerveau est une thèse physicaliste, non un point de départ neutre.",
            "Les sciences reformulent les questions de l'esprit sans trancher les questions normatives ; un corrélat n'est pas une nature.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["objet"], type: "qcm",
      question: "Que désigne, en anglais, l'expression *philosophy of mind* ?",
      options: [
        o("Un domaine thématique neutre : l'étude du mental", "C'est le sens du cours : le mental, quelle que soit la doctrine défendue.", true),
        o("Une doctrine spiritualiste", "C'est le sens que la locution française a longtemps eu, non celui de l'anglais."),
        o("La seule étude du cerveau", "Le cerveau relève des neurosciences ; la philosophie de l'esprit étudie le mental par l'analyse conceptuelle."),
        o("La théorie de la connaissance", "Elle étudie savoir, vérité et justification : c'est un autre domaine."),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["objet"], type: "vraifaux",
      affirmation: "La philosophie de l'esprit procède surtout par expériences en laboratoire.",
      juste: false,
      pourquoi: "Sa méthode est l'analyse conceptuelle (que veut dire « croire », « sentir » ?), éclairée par les sciences ; l'expérimentation est celle de la psychologie et des neurosciences.",
    },
    {
      id: "e3", niveau: 1, notions: ["cognition"], type: "qcm",
      question: "Dans les sciences cognitives, que veut dire « cognition » ?",
      options: [
        o("Un traitement d'information qui permet à un organisme de s'ajuster à son milieu", "C'est la définition élargie, qui inclut perception, mémoire, schémas d'action et évaluation.", true),
        o("Un savoir vrai et justifié", "C'est le sens de la théorie de la connaissance, non celui des sciences cognitives."),
        o("Une croyance sincère", "Une croyance est un état mental particulier, non la définition de la cognition."),
        o("Une propriété exclusive de l'être humain", "La définition inclut les animaux et même des machines."),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["cognition", "objet"], type: "vraifaux",
      affirmation: "Parler de cognition au sens des sciences cognitives suppose que l'organisme sache au sens propre ce qu'il traite.",
      juste: false,
      pourquoi: "Ce sens est fonctionnel et élargi : il ne suppose aucun savoir au sens propre. C'est ce qui sépare « cognition » de « connaissance ».",
    },
    {
      id: "e5", niveau: 1, notions: ["histoire"], type: "vraifaux",
      affirmation: "Les questions sur la nature de l'esprit sont apparues avec les sciences cognitives.",
      juste: false,
      pourquoi: "Elles sont aussi anciennes que la philosophie (Aristote, Ibn Sīnā, Descartes) ; ce qui est récent, c'est leur insertion dans un programme scientifique.",
    },
    {
      id: "e6", niveau: 2, notions: ["psychologisme"], type: "nombre",
      question: "En quelle année ont paru les *Fondements de l'arithmétique* de Frege, où le psychologique est séparé du logique ?",
      reponse: 1884,
      pourquoi: "L'ouvrage a paru à Breslau en 1884 (certaines sources donnent 1883 par erreur).",
    },
    {
      id: "e7", niveau: 2, notions: ["ryle"], type: "qcm",
      question: "Que reproche Ryle au dualisme cartésien ?",
      options: [
        o("Une erreur de catégorie : traiter l'esprit comme un second théâtre d'événements cachés", "C'est la critique du « fantôme dans la machine ».", true),
        o("D'ignorer l'existence du cerveau", "Ryle ne dit rien de tel ; il critique la catégorie dans laquelle le dualisme range le mental."),
        o("De nier la douleur", "Il ne la nie pas : il l'analyse en termes de dispositions à se comporter."),
        o("D'être réfuté par les neurosciences", "Ryle écrit en 1949, bien avant les sciences cognitives, et son argument est conceptuel."),
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["apriorisme", "tensions"], type: "vraifaux",
      affirmation: "Si Anna désire A et désire B, alors elle désire (A et B).",
      juste: false,
      pourquoi: "Contre-exemple : désirer le dessert et désirer maigrir ne fait pas désirer les deux ensemble. Le désir n'obéit pas à la règle d'agglomération, que suit l'intention.",
    },
    {
      id: "e9", niveau: 2, notions: ["naturalisme"], type: "qcm",
      question: "Dans quel ordre se succèdent les grandes étapes de la psychologie au XXe siècle ?",
      options: [
        o("Béhaviorisme, révolution cognitive, sciences cognitives", "C'est la chronologie du chapitre : années 1920-1950, 1950-1960, puis années 1970.", true),
        o("Sciences cognitives, béhaviorisme, révolution cognitive", "Les sciences cognitives viennent après la révolution cognitive."),
        o("Révolution cognitive, béhaviorisme, sciences cognitives", "Le béhaviorisme précède la révolution cognitive, qui s'est faite contre lui."),
        o("Béhaviorisme, sciences cognitives, révolution cognitive", "La révolution cognitive prépare les sciences cognitives."),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["sciences"], type: "vraifaux",
      affirmation: "Mesurer la durée d'un état neuro-hormonal épuise la question de ce qu'est l'amour.",
      juste: false,
      pourquoi: "Mesurer un corrélat ne dit pas la nature du phénomène : c'est une confusion entre corrélat et nature.",
    },
    {
      id: "e11", niveau: 2, notions: ["positions"], type: "qcm",
      question: "Quelle position soutient que Dieu crée à chaque instant les accidents, sans causalité réelle entre créatures ?",
      options: [
        o("L'occasionnalisme (Malebranche ; ashʿarites)", "C'est la thèse qui nie l'action réelle entre créatures au profit de Dieu.", true),
        o("L'interactionnisme", "Il admet une action réelle de l'âme sur le corps."),
        o("Le neutralisme", "Il refuse la question plutôt qu'il ne répond par Dieu."),
        o("Le matérialisme", "Il réduit le mental au physique, sans recours à Dieu."),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["apriorisme"], type: "qcm",
      question: "Laquelle de ces thèses exprime la position de Malcolm sur le rêve ?",
      options: [
        o("Même si le rêve était une configuration neuronale, parler de celle-ci n'est pas parler de rêves", "Le sens de « rêve » est fixé par des critères usuels (récit, comportement), non neuronaux.", true),
        o("Le rêve est identique à une configuration neuronale", "C'est une thèse d'identité, que Malcolm refuse comme explication du sens."),
        o("Les rêves n'existent pas", "C'est un éliminativisme, étranger à Malcolm."),
        o("Le sens de « rêve » dépend de la découverte des neurones", "C'est la thèse que Malcolm refuse."),
      ],
    },
    {
      id: "e13", niveau: 3, notions: ["psychologisme"], type: "qcm",
      question: "Lequel de ces arguments est anti-psychologiste ?",
      options: [
        o("Deux personnes saisissent la même pensée avec des représentations différentes", "Un contenu partagé ne se réduit pas aux représentations subjectives de chacun.", true),
        o("Les lois logiques sont des régularités observées dans la pensée humaine", "C'est la thèse psychologiste elle-même."),
        o("La logique est une branche de la psychologie empirique", "C'est aussi la thèse psychologiste."),
        o("Une loi logique décrit comment les humains raisonnent en fait", "Un descriptif est précisément ce que Frege refuse : la loi logique est normative."),
      ],
    },
    {
      id: "e14", niveau: 3, notions: ["psychologisme"], type: "vraifaux",
      affirmation: "Husserl, dans les « Prolégomènes » des *Recherches logiques*, défend le psychologisme.",
      juste: false,
      pourquoi: "Il le critique systématiquement, comme Frege : la logique est objective et normative.",
    },
    {
      id: "e15", niveau: 3, notions: ["ryle"], type: "vraifaux",
      affirmation: "Selon l'argument du langage privé, la douleur est un objet caché que chacun nomme à l'intérieur de soi.",
      juste: false,
      pourquoi: "L'argument soutient le contraire : un langage de pures sensations privées n'aurait aucun critère de bon usage, la douleur n'est pas un objet caché que l'on nommerait.",
    },
    {
      id: "e16", niveau: 3, notions: ["naturalisme"], type: "vraifaux",
      affirmation: "La psychologie cognitive qui renaît après 1950 est la psychologie introspective que visaient Frege et Husserl.",
      juste: false,
      pourquoi: "Elle étudie des représentations et des traitements d'information, non des vécus racontés à la première personne ; son retour ne rouvre donc pas la querelle du psychologisme.",
    },
    {
      id: "e17", niveau: 3, notions: ["eliminativisme"], type: "qcm",
      question: "Quelle thèse exprime l'énoncé : « Parler de croyances et de désirs est aussi dépassé que parler de phlogistique » ?",
      options: [
        o("L'éliminativisme (Churchland)", "La psychologie populaire est une théorie fausse, destinée à disparaître.", true),
        o("L'apriorisme", "Il tient le sens des mots mentaux pour fixé par des critères, non pour périmé."),
        o("Le spiritualisme", "Il défend l'âme et ne la déclare pas périmée."),
        o("Le neutralisme wittgensteinien", "Il refuse certaines questions mais ne déclare pas le vocabulaire mental périmé."),
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["tensions"], type: "qcm",
      question: "À quelle tension se rattache la question « les pensées causent-elles le mouvement du bras en vertu de leur contenu ? »",
      options: [
        o("Sémantique et causalité", "Le contenu semble sans pouvoir causal ; c'est le problème de la causalité mentale.", true),
        o("Première personne et troisième personne", "Elle porte sur le point de vue du sujet, non sur le rôle causal du contenu."),
        o("Holisme et contenus propres", "Elle porte sur l'attribution des états dans un réseau, non sur leur efficacité causale."),
        o("Physicalisme et autonomie", "Elle y touche indirectement, mais l'enjeu précis est le lien contenu/cause."),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["tensions", "histoire"], type: "qcm",
      question: "Quelle tension oppose le point de vue vécu du sujet et la description de l'observateur extérieur ?",
      options: [
        o("Première personne / troisième personne", "C'est la première des quatre tensions (thème de Nagel).", true),
        o("Holisme / contenus propres", "Elle concerne l'attribution des états mentaux entre eux."),
        o("Sémantique / causalité", "Elle concerne l'efficacité causale du contenu."),
        o("Nature / norme", "C'est la question centrale du domaine, plus générale que la première tension."),
      ],
    },
    {
      id: "e20", niveau: 3, notions: ["histoire"], type: "qcm",
      question: "Quelle réponse critique convient à l'argument du « dernier bastion » ?",
      options: [
        o("Le repli sur l'inexpliqué est une stratégie défensive, non une preuve", "Ce que la science n'a pas encore expliqué ne démontre pas qu'elle ne le pourra pas ; c'est l'argument du Dieu des lacunes transposé.", true),
        o("La philosophie a perdu tous ses problèmes", "Les questions de conscience, d'identité et de norme restent ouvertes."),
        o("L'âme est une illusion prouvée par les neurosciences", "Rien de tel n'est prouvé, et l'argument du repli ne le prétend pas."),
        o("La conscience est déjà entièrement expliquée", "C'est faux : elle reste un problème ouvert."),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["positions"], type: "qcm",
      question: "Quelle position défend le neutralisme wittgensteinien devant la question de l'âme et du corps ?",
      options: [
        o("Refuser la question, qui repose sur une mauvaise image du langage", "C'est le déflationnisme : on dissout le problème plutôt qu'on ne le résout.", true),
        o("Soutenir le dualisme interactionniste", "C'est la position de Descartes et d'Eccles."),
        o("Soutenir l'identité du mental et du physique", "C'est le matérialisme de l'identité."),
        o("Soutenir le parallélisme de Leibniz", "Ce n'est pas celle de Wittgenstein."),
      ],
    },
    {
      id: "e22", niveau: 4, notions: ["naturalisme"], type: "qcm",
      question: "Pour Dretske (1981, 1988), qu'est-ce qui fixe le contenu d'une croyance ?",
      options: [
        o("L'information qu'elle a la fonction de porter, fixée par l'apprentissage ou l'évolution", "C'est la voie téléosémantique et informationnelle.", true),
        o("La forme syntaxique d'une représentation encodée dans le cerveau", "C'est la thèse de Fodor (langage de la pensée)."),
        o("Le seul comportement observable", "C'est le béhaviorisme."),
        o("Les critères publics du langage ordinaire", "C'est la voie wittgensteinienne, étrangère à Dretske."),
      ],
    },
    {
      id: "e23", niveau: 4, notions: ["apriorisme"], type: "qcm",
      question: "Quelle objection Putnam (1962) adresse-t-il à Malcolm ?",
      options: [
        o("Les critères ne sont pas gravés une fois pour toutes : le sens évolue avec la science", "Comme « atome » ou « eau », « rêve » peut voir son sens se réviser.", true),
        o("Les rêves n'ont aucun critère", "Il ne nie pas l'existence de critères, il en nie la fixité."),
        o("Le comportement est le seul critère", "C'est une position béhavioriste, que Putnam n'invoque pas ici."),
        o("Les neurones n'ont rien à voir avec le rêve", "Cela irait dans le sens de Malcolm."),
      ],
    },
    {
      id: "e24", niveau: 4, notions: ["eliminativisme"], type: "qcm",
      question: "Pourquoi l'analogie des rivières vise-t-elle l'éliminativiste ?",
      options: [
        o("Parce qu'une description microscopique ne réfute pas un fait de niveau macroscopique", "L'hydrodynamique ne réfute pas l'existence des rivières : de même, les neurosciences ne réfutent pas la psychologie commune.", true),
        o("Parce que les rivières n'existent pas", "L'analogie dit le contraire."),
        o("Parce que l'aprioriste a raison", "L'analogie vise l'éliminativiste ; l'aprioriste a sa propre critique."),
        o("Parce que les neurosciences sont fausses", "Elle ne conteste pas leur vérité, mais leur portée réfutatrice."),
      ],
    },
    {
      id: "e25", niveau: 4, notions: ["eliminativisme", "apriorisme"], type: "vraifaux",
      affirmation: "La critique symétrique d'Engel conclut qu'il faut choisir entre l'apriorisme pur et l'élimination.",
      juste: false,
      pourquoi: "Elle conclut que ni l'un ni l'autre ne convient : les sciences révisent certains concepts mentaux et en conservent d'autres.",
    },
    {
      id: "e26", niveau: 4, notions: ["holisme"], type: "qcm",
      question: "Lequel de ces énoncés illustre le holisme du mental ?",
      options: [
        o("Attribuer à Marie la croyance qu'il pleut suppose de lui attribuer d'autres croyances (eau, pluie) et des désirs", "L'attribution d'un état mental suppose un réseau ouvert d'autres états.", true),
        o("Chaque croyance se définit indépendamment de toutes les autres", "C'est l'atomisme, contraire au holisme."),
        o("Les croyances sont des lois de la physique", "Cela n'a rien de holiste."),
        o("Un état mental s'attribue sans supposer aucune rationalité", "Le holisme fait au contraire de la rationalité une condition d'attribution."),
      ],
    },
    {
      id: "e27", niveau: 4, notions: ["holisme", "tensions"], type: "vraifaux",
      affirmation: "Selon Davidson, le holisme du mental et l'exigence de rationalité conduisent à l'absence de lois psychophysiques strictes.",
      juste: true,
      pourquoi: "C'est l'anomisme du mental : on ne peut isoler un état dans une théorie fermée, et la rationalité conditionne l'attribution (« Mental Events », 1970).",
    },
    {
      id: "e28", niveau: 4, notions: ["ryle"], type: "qcm",
      question: "Qui a rendu célèbre la distinction entre contexte de découverte et contexte de justification ?",
      options: [
        o("Reichenbach", "Elle sépare la psychologie (découverte) de la logique (justification).", true),
        o("Husserl", "Husserl critique le psychologisme, mais ce n'est pas lui qui a forgé cette distinction."),
        o("Ryle", "Il critique le fantôme dans la machine, sans lien direct avec cette distinction."),
        o("Frege", "Il sépare le psychologique du logique, mais la formule est de Reichenbach."),
      ],
    },
    {
      id: "e29", niveau: 5, notions: ["paralogismes"], type: "vraifaux",
      affirmation: "Pour Kant, de l'unité du « je pense » on peut déduire que l'âme est une substance simple.",
      juste: false,
      pourquoi: "C'est précisément le paralogisme de la psychologie rationnelle : un raisonnement fautif qui conclut du « je pense » à une âme substantielle, simple, identique et immatérielle.",
    },
    {
      id: "e30", niveau: 5, notions: ["paralogismes", "naturalisme"], type: "qcm",
      question: "Qu'est-ce que la critique analogue que suggère Engel pour la psychologie cognitive ?",
      options: [
        o("Une critique des conclusions indues tirées de théories du traitement de l'information sur la nature de l'esprit", "C'est le « nouveau Kant » dont il note l'absence.", true),
        o("Une preuve que l'esprit est immatériel", "Rien de tel : il s'agit d'une critique, non d'une preuve."),
        o("Une réfutation de Frege", "Elle ne vise pas Frege."),
        o("Un retour à l'introspection", "Elle ne rétablit pas la psychologie introspective."),
      ],
    },
    {
      id: "e31", niveau: 5, notions: ["sciences"], type: "qcm",
      question: "Pourquoi la thèse « le mental est l'activité du cerveau » n'est-elle pas un point de départ neutre ?",
      options: [
        o("Elle présuppose le physicalisme, que discutent le dualisme et ses critiques", "Elle est l'une des positions en débat, non une prémisse commune.", true),
        o("Elle est réfutée par la chimie", "Aucune découverte chimique ne la réfute."),
        o("Elle est une doctrine spiritualiste", "C'est l'inverse : elle est naturaliste."),
        o("Elle ne concerne ni les intentions ni le langage", "Elle les concerne au contraire : les intentions relèveraient du cerveau."),
      ],
    },
  ],
};
