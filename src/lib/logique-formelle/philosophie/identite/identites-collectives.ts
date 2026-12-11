import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const identitesCollectives: Chapitre = {
  id: "identites-collectives",
  titre: "Identités collectives : groupes, nations, cultures, religions",
  resume:
    "Qu'est-ce qu'un groupe, et qu'est-ce qui fait qu'un groupe reste le même ? Searle (intentionnalité collective, « X compte comme Y dans C »), Gilbert (sujets pluriels), Uzquiano (un groupe n'est pas l'ensemble de ses membres) ; l'identité d'une cité ou d'une nation dans le temps (Aristote, *Politique* III, 3 ; Hobbes ; Renan) ; Ibn Khaldūn et la *ʿaṣabiyya* ; essentialisme et constructivisme (Appiah), les identités multiples (Sen, Maalouf) ; la politique de la reconnaissance (Taylor) et ses critiques (Brubaker et Cooper, Fukuyama) ; l'identité religieuse : la *umma*, l'unité du message des prophètes, l'identité d'une tradition (MacIntyre) ; appartenance et universalité.",
  notions: [
    { id: "groupe", nom: "Qu'est-ce qu'un groupe ? (Searle, Gilbert, Uzquiano)" },
    { id: "cite-nation", nom: "L'identité d'une cité ou d'une nation (Aristote, Hobbes, Renan)" },
    { id: "ibn-khaldun", nom: "Ibn Khaldūn : la ʿaṣabiyya" },
    { id: "essentialisme", nom: "Essentialisme, constructivisme et identités multiples" },
    { id: "reconnaissance", nom: "La politique de la reconnaissance et ses critiques" },
    { id: "religion", nom: "L'identité religieuse : la umma et la tradition" },
    { id: "ethique", nom: "Appartenance et universalité" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "groupe",
      titre: "Qu'est-ce qu'un groupe ?",
      blocs: [
        {
          b: "p",
          t: "On parle de l'identité d'une nation, d'une équipe, d'une entreprise, d'une communauté religieuse. Ces mots désignent-ils des choses réelles, en plus des individus qui les composent ? Et qu'est-ce qui fait qu'un groupe reste le même alors que tous ses membres changent ? La question générale de l'**individualisme** et du **holisme** en sciences sociales (les faits sociaux s'expliquent-ils par les individus ou par des totalités ?) est traitée dans « Individualisme et holisme, explication et compréhension, valeurs » (domaine « Philosophie des sciences ») ; on s'attache ici à l'**identité** des groupes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Searle : les faits institutionnels", t: "John Searle (*La Construction de la réalité sociale*, 1995) montre que beaucoup de faits sociaux reposent sur une **intentionnalité collective** (« nous voulons », « nous croyons ») et sur des **règles constitutives** de la forme « X compte comme Y dans le contexte C » : ce morceau de papier compte comme un billet de banque dans tel pays ; telle personne compte comme présidente de l'association. Un groupe institué existe parce que ses membres, ensemble, reconnaissent ces règles et attribuent des fonctions de statut." },
            { titre: "Gilbert : les sujets pluriels", t: "Margaret Gilbert (*On Social Facts*, 1989) analyse les groupes comme des **sujets pluriels** : des personnes qui, par un **engagement conjoint**, deviennent ensemble le sujet d'une croyance, d'une intention ou d'une action. Quand deux personnes décident de se promener ensemble, chacune a des obligations envers l'autre (l'attendre, ne pas partir sans prévenir) : c'est la marque d'un « nous » qui n'est pas la simple somme de deux « je »." },
            { titre: "Uzquiano : un groupe n'est pas un ensemble", t: "Gabriel Uzquiano (« The Supreme Court and the Supreme Court Justices », 2004) remarque qu'un tribunal n'est pas l'**ensemble** de ses juges. Un ensemble a ses éléments essentiellement : il ne peut pas changer de membres. Un tribunal, lui, change de juges et reste le même tribunal. Et deux tribunaux distincts pourraient avoir exactement les mêmes juges. Un groupe est donc un objet d'un autre genre, avec ses propres conditions d'identité." },
          ],
        },
        {
          b: "argument",
          premisses: ["∀y∀z((Ey ∧ Ez ∧ ∀x(Mxy ↔ Mxz)) → y = z)", "∀x(Mxc ↔ Mxd)", "c ≠ d"],
          conclusion: "¬(Ec ∧ Ed)",
          legende: "E : « est un ensemble » ; M : « est membre de » ; c et d : deux tribunaux qui ont les mêmes juges. Deux ensembles qui ont les mêmes membres sont identiques (principe d'extensionalité). Si deux tribunaux distincts ont les mêmes membres, ils ne peuvent pas être tous deux des ensembles.",
        },
        {
          b: "retenir",
          t: [
            "Searle (1995) : intentionnalité collective ; « X compte comme Y dans C » ; fonctions de statut.",
            "Gilbert (1989) : sujets pluriels, nés d'un engagement conjoint, avec des obligations mutuelles.",
            "Uzquiano (2004) : un groupe n'est pas l'ensemble de ses membres (il change de membres ; deux groupes peuvent avoir les mêmes).",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "cite-nation",
      titre: "L'identité d'une cité ou d'une nation dans le temps",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Aristote : la même constitution (*Politique*, III, 3)", t: "Quand une cité change de régime (de l'oligarchie à la démocratie, par exemple), est-elle encore la même cité ? Faut-il, par exemple, qu'elle paie les dettes contractées sous l'ancien régime ? Aristote répond que l'identité de la cité tient surtout à sa **constitution** (*politeia*), non à ses habitants ou à ses murs : un même chœur, composé des mêmes hommes, est un autre chœur selon qu'il chante une tragédie ou une comédie. Si la constitution change, la cité devient autre, même si les habitants sont les mêmes ; la question des dettes, dit-il, est une autre question." },
            { titre: "Hobbes : une personne artificielle", t: "Thomas Hobbes (*Léviathan*, 1651, chapitre 16) explique qu'une multitude d'hommes devient **une** personne quand elle est représentée par un seul homme ou une seule assemblée, avec le consentement de chacun : c'est l'unité du représentant, non celle des représentés, qui fait l'unité de la personne. L'État est une **personne artificielle**, et son identité à travers le temps est celle de cette représentation continuée." },
            { titre: "Renan : un plébiscite de tous les jours (1882)", t: "Dans sa conférence « Qu'est-ce qu'une nation ? » (Sorbonne, 1882), Ernest Renan écarte successivement la race, la langue, la religion, la communauté d'intérêts et la géographie : aucune ne suffit à faire une nation. Une nation est une âme, un principe spirituel, fait de deux choses : la possession en commun d'un riche **héritage de souvenirs**, et le **consentement présent**, le désir de continuer à vivre ensemble. Il la décrit comme « un plébiscite de tous les jours ». Il ajoute que l'**oubli**, et même l'erreur historique, sont des facteurs essentiels de la création d'une nation : une nation se forme aussi en oubliant les violences qui l'ont unifiée." },
          ],
        },
        {
          b: "p",
          t: "Ces trois réponses ressemblent aux critères de l'identité personnelle. Aristote propose un critère par la **forme** (comme Locke pour le vivant, ou Mullā Ṣadrā) ; Hobbes, un critère par la **représentation** (une sorte de critère juridique) ; Renan, un critère **psychologique** collectif : la mémoire commune et la volonté, comme la mémoire et l'intention chez Locke et Parfit. Le critère de Renan a la même faiblesse que celui de Locke : la mémoire peut s'interrompre, et l'oubli que Renan juge nécessaire rend la continuité fragile. Le rôle de la langue dans l'identité nationale (Herder, Fichte, et la réponse de Renan) est discuté dans « La langue, fait social et historique (linguistique) ».",
        },
        {
          b: "retenir",
          t: [
            "Aristote : la cité est la même tant que sa constitution est la même (le chœur tragique et comique).",
            "Hobbes : l'État, personne artificielle, un par l'unité du représentant.",
            "Renan (1882) : héritage de souvenirs et consentement présent ; « un plébiscite de tous les jours » ; le rôle de l'oubli.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "ibn-khaldun",
      titre: "Ibn Khaldūn et la ʿaṣabiyya",
      blocs: [
        {
          b: "p",
          t: "Ibn Khaldūn (1332-1406) fonde, dans la *Muqaddima* (rédigée en 1377), une « science du devenir social » (*ʿilm al-ʿumrān*), présentée comme projet scientifique dans « Individualisme et holisme, explication et compréhension, valeurs ». Sa notion centrale, la **ʿaṣabiyya**, est une théorie de l'identité de groupe.",
        },
        {
          b: "def",
          titre: "ʿaṣabiyya",
          t: "La **ʿaṣabiyya** est l'esprit de corps, la solidarité qui unit les membres d'un groupe et les pousse à se défendre et à agir ensemble. Elle naît d'abord de la **parenté** (*nasab*), mais aussi de l'alliance (*ḥilf*) et de la clientèle (*walāʾ*) : ceux qui vivent ensemble longtemps, combattent ensemble et se protègent mutuellement finissent par éprouver la même solidarité que des parents.",
        },
        {
          b: "rem",
          titre: "La généalogie, une chose imaginée",
          t: "Ibn Khaldūn fait une remarque d'une grande portée : la généalogie est une chose **imaginée**, qui n'a pas de réalité en elle-même ; son utilité tient tout entière au lien et à la cohésion qu'elle produit. Quand une généalogie est claire et proche, elle suscite la solidarité ; quand elle devient lointaine et obscure, elle ne sert plus, et l'on peut s'en attribuer une autre. Ce qui compte n'est donc pas le sang en lui-même, mais la conscience d'un lien. Ibn Khaldūn anticipe ainsi ce qu'on appellera le **constructivisme** (section suivante) : une identité de groupe tient à des croyances et à des pratiques communes, non à une essence biologique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le cycle des dynasties", t: "Un groupe à forte ʿaṣabiyya, souvent issu de la vie rude du désert (*badāwa*), conquiert le pouvoir et fonde une dynastie. Puis la vie sédentaire et le luxe (*ḥaḍāra*) affaiblissent la solidarité ; le souverain s'appuie sur des mercenaires ; la dynastie décline et un autre groupe la remplace. Ibn Khaldūn estime la durée d'une dynastie à environ trois ou quatre générations." },
            { titre: "La religion et la ʿaṣabiyya", t: "La ʿaṣabiyya seule divise : chaque clan défend les siens contre les autres. Ibn Khaldūn observe qu'une **religion** peut l'élever et l'unifier, en tournant les cœurs vers un même but et en apaisant les rivalités : les Arabes, dit-il, n'ont fondé un grand empire qu'après avoir reçu une teinture religieuse, par la prophétie. La religion ajoute une force que la seule solidarité tribale n'a pas." },
          ],
        },
        {
          b: "retenir",
          t: [
            "ʿAṣabiyya : solidarité de groupe, née de la parenté, de l'alliance et de la clientèle.",
            "La généalogie est imaginée ; son utilité est le lien qu'elle produit : une anticipation du constructivisme.",
            "Cycle des dynasties (badāwa, ḥaḍāra, déclin) ; la religion unifie et élève la ʿaṣabiyya.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "essentialisme",
      titre: "Essentialisme, constructivisme et identités multiples",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "L'essentialisme", t: "Une identité collective (une nation, un peuple, une « race », une culture) aurait une **essence** : un ensemble de traits fixes, partagés par tous ses membres, qui expliquent leur comportement. Cette thèse a servi les nationalismes ethniques et le racisme, et elle se heurte aux faits : les groupes changent, se mélangent, se divisent, et leurs membres diffèrent beaucoup entre eux." },
            { titre: "Le constructivisme", t: "Les identités collectives sont **construites** : elles naissent de récits, d'institutions, de classifications, de conflits. Cela ne veut pas dire qu'elles sont irréelles : une chose construite (une monnaie, une frontière) a des effets bien réels. Mais elles peuvent changer, et ceux qui les invoquent les façonnent en partie." },
          ],
        },
        {
          b: "p",
          t: "Kwame Anthony Appiah (*The Ethics of Identity*, 2005 ; *The Lies That Bind*, 2018) étudie cinq grandes formes d'identité collective : la croyance (religion), le pays (nation), la couleur (race), la classe et la culture. Chacune associe une **étiquette** et des normes sur ce que doivent être et faire ceux qui la portent. Le titre « les mensonges qui unissent » désigne l'erreur essentialiste : croire qu'un trait profond, commun à tous, se cache derrière l'étiquette. Appiah ne veut pas abolir les identités, qui donnent un sens à la vie ; il veut qu'on les tienne pour des œuvres humaines, révisables.",
        },
        {
          b: "h",
          t: "Les identités multiples",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sen : l'illusion du destin (2006)", t: "Amartya Sen (*Identity and Violence: The Illusion of Destiny*, 2006) critique l'approche « **solitariste** », qui réduit chaque personne à une seule appartenance (religieuse, ethnique, civilisationnelle). Chacun a en réalité plusieurs identités (nationalité, langue, profession, religion, goûts, convictions politiques), et il lui revient, par la raison, de décider de l'importance de chacune selon le contexte. Classer les hommes en « civilisations » closes, à la manière de Huntington, nourrit la violence en enfermant chacun dans une seule identité." },
            { titre: "Maalouf : les identités meurtrières (1998)", t: "Amin Maalouf (*Les Identités meurtrières*, 1998) part de sa propre situation, libanais et français, arabe et chrétien. Son identité est faite de multiples appartenances, dont la combinaison est unique : c'est même ce qui fait qu'il n'est identique à aucune autre personne. La conception « tribale » de l'identité, qui réduit chacun à une appartenance unique et l'oppose aux autres, est celle qui pousse au meurtre." },
          ],
        },
        {
          b: "p",
          t: "Les deux sens du mot « identité » se rejoignent ici. Au sens logique, être identique, c'est être une seule et même chose ; au sens des identités collectives, c'est **s'identifier** à un groupe, partager quelque chose avec d'autres. Maalouf joue sur cette double valeur : ce qui me rend semblable à d'autres (chaque appartenance) et ce qui me rend unique (leur combinaison). Le vocabulaire des sens de « même » est exposé dans « Qu'est-ce que l'identité ? Notions, distinctions et histoire ».",
        },
        {
          b: "retenir",
          t: [
            "Essentialisme : une essence fixe du groupe ; constructivisme : des identités construites, réelles mais révisables.",
            "Appiah : croyance, pays, couleur, classe, culture ; l'étiquette et ses normes ; l'erreur essentialiste.",
            "Sen (2006) : contre le solitarisme, des identités multiples choisies par la raison. Maalouf (1998) : appartenances multiples, combinaison unique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "reconnaissance",
      titre: "La politique de la reconnaissance et ses critiques",
      blocs: [
        {
          b: "p",
          t: "Charles Taylor (« La politique de la reconnaissance », 1992) prolonge la théorie hégélienne de la reconnaissance (voir « Le soi : récit, reconnaissance et non-soi ») sur le terrain politique. L'identité se forme dans le dialogue avec autrui ; une **reconnaissance** refusée ou dégradante peut infliger un tort réel, en imposant à une personne ou à un groupe une image dépréciée d'eux-mêmes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Deux politiques", t: "Taylor distingue la **politique de l'égale dignité**, qui reconnaît en chacun les mêmes droits, indifférente aux différences, et la **politique de la différence**, qui demande qu'on reconnaisse l'identité particulière d'un individu ou d'un groupe. La seconde reproche à la première d'imposer, sous couvert de neutralité, la culture de la majorité. L'exemple de Taylor est le Québec, qui veut préserver la langue française par des lois que le libéralisme strict jugerait discriminatoires." },
            { titre: "Une présomption", t: "Taylor défend une **présomption** de valeur égale des cultures qui ont animé des sociétés entières pendant longtemps : avant d'étudier une culture, on doit supposer qu'elle a quelque chose d'important à dire. Mais il refuse que la valeur égale soit **exigée** d'avance comme un dû : ce serait une condescendance." },
          ],
        },
        {
          b: "p",
          t: "Le versant juridique et politique du multiculturalisme (Kymlicka, la citoyenneté indifférenciée) est présenté dans « Justice, droits, responsabilité et éthique appliquée » (domaine « Morale et métaéthique »). On présente ici deux critiques du concept même d'identité collective.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Brubaker et Cooper : « au-delà de l'identité » (2000)", t: "Rogers Brubaker et Frederick Cooper (« Beyond “Identity” », 2000) jugent le mot trop ambigu. En un sens **fort**, il désigne une similitude profonde et durable entre les membres d'un groupe (le sens essentialiste) ; en un sens **faible**, quelque chose de multiple, fluide, construit. Le sens fort est souvent faux, le sens faible trop vague pour expliquer quoi que ce soit. Ils proposent de le remplacer par des termes plus précis : l'**identification** (par soi ou par d'autres, par exemple par l'État), la **compréhension de soi**, et le degré de **communauté**, de **lien** et de **groupalité**." },
            { titre: "Fukuyama : identité et ressentiment (2018)", t: "Francis Fukuyama (*Identity: The Demand for Dignity and the Politics of Resentment*, 2018) reprend la notion grecque de *thymos* : le besoin d'être reconnu dans sa dignité. Il distingue le désir d'être reconnu comme égal aux autres (*isothymia*) et le désir d'être reconnu comme supérieur (*mégalothymia*). Les politiques de l'identité, à gauche comme à droite, fragmentent selon lui les démocraties en groupes rivaux ; il défend des identités nationales fondées sur l'adhésion à des valeurs communes plutôt que sur l'origine." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Taylor (1992) : la reconnaissance forme l'identité ; égale dignité et politique de la différence ; présomption de valeur égale des cultures.",
            "Brubaker et Cooper (2000) : « identité » est trop ambigu ; parler d'identification, de compréhension de soi, de groupalité.",
            "Fukuyama (2018) : le thymos ; isothymia et mégalothymia ; contre la fragmentation, une identité civique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "religion",
      titre: "L'identité religieuse : la umma et la tradition",
      blocs: [
        {
          b: "p",
          t: "Le Coran nomme **umma** la communauté de ceux qui suivent un même message. La notion n'est ni ethnique, ni linguistique, ni territoriale : elle se définit par une foi et une pratique communes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une communauté du juste milieu", t: "وَكَذَٰلِكَ جَعَلْنَٰكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا۟ شُهَدَآءَ عَلَى ٱلنَّاسِ وَيَكُونَ ٱلرَّسُولُ عَلَيْكُمْ شَهِيدًا (Coran 2:143, début). Traduction : « Ainsi avons-Nous fait de vous une communauté du juste milieu, pour que vous soyez témoins à l'égard des gens, et que le Messager soit témoin à votre égard. » L'identité de la communauté est définie par une **fonction** : témoigner." },
            { titre: "Une identité par les actes", t: "كُنتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ بِٱلْمَعْرُوفِ وَتَنْهَوْنَ عَنِ ٱلْمُنكَرِ وَتُؤْمِنُونَ بِٱللَّهِ (Coran 3:110, début). Traduction : « Vous êtes la meilleure communauté qu'on ait fait surgir pour les gens : vous ordonnez le bien, interdisez le mal et croyez en Dieu. » Les exégètes soulignent que le verset lie l'excellence de la communauté à ces conditions, non à une appartenance de naissance." },
            { titre: "Une seule communauté", t: "إِنَّ هَٰذِهِۦٓ أُمَّتُكُمْ أُمَّةً وَٰحِدَةً وَأَنَا۠ رَبُّكُمْ فَٱعْبُدُونِ (Coran 21:92). Traduction : « Cette communauté qui est la vôtre est une communauté unique, et Je suis votre Seigneur : adorez-Moi donc. » Le verset vient après l'évocation de plusieurs prophètes : la communauté des croyants traverse les époques." },
          ],
        },
        {
          b: "h",
          t: "L'unité du message des prophètes",
        },
        {
          b: "p",
          t: "شَرَعَ لَكُم مِّنَ ٱلدِّينِ مَا وَصَّىٰ بِهِۦ نُوحًا وَٱلَّذِىٓ أَوْحَيْنَآ إِلَيْكَ وَمَا وَصَّيْنَا بِهِۦٓ إِبْرَٰهِيمَ وَمُوسَىٰ وَعِيسَىٰٓ أَنْ أَقِيمُوا۟ ٱلدِّينَ وَلَا تَتَفَرَّقُوا۟ فِيهِ (Coran 42:13, début). Traduction : « Il vous a prescrit, en matière de religion, ce qu'Il avait enjoint à Noé, ce que Nous t'avons révélé, et ce que Nous avions enjoint à Abraham, à Moïse et à Jésus : établissez la religion et n'en faites pas un sujet de divisions. » La religion est présentée comme **une** à travers les prophètes, alors que les lois particulières (*sharāʾiʿ*) diffèrent. C'est un critère d'identité à deux niveaux : la même religion (le même fond : l'unicité de Dieu, la vie future), sous des lois différentes.",
        },
        {
          b: "p",
          t: "Le verset 49:13 (Dieu a fait des hommes des peuples et des tribus « pour que vous vous connaissiez », et le plus noble est le plus pieux) relativise les appartenances ethniques et tribales sans les abolir ; son texte arabe et son commentaire sont dans « La langue, fait social et historique (linguistique) ». Une tradition rapportée par Aḥmad, du sermon d'adieu, dit dans le même sens que l'Arabe n'a pas de supériorité sur le non-Arabe, ni le non-Arabe sur l'Arabe, sinon par la piété.",
        },
        {
          b: "h",
          t: "L'identité d'une tradition dans le temps",
        },
        {
          b: "p",
          t: "Qu'est-ce qui fait qu'une tradition religieuse ou intellectuelle reste la même à travers les siècles, alors que ses membres, ses écoles et ses débats changent ? Alasdair MacIntyre (*After Virtue*, 1981 ; *Quelle justice ? Quelle rationalité ?*, 1988) propose une réponse : une tradition vivante est un **argument** étendu dans le temps et incarné socialement, un débat continu sur les biens qui la constituent. Elle reste la même tant que ses membres débattent à partir des mêmes textes fondateurs et des mêmes questions, et qu'elle sait surmonter ses crises en reformulant ses ressources plutôt qu'en les abandonnant. Une tradition qui cesse de débattre meurt ; une tradition qui abandonne ses textes fondateurs devient une autre.",
        },
        {
          b: "rem",
          titre: "Une application à la tradition islamique",
          t: "Le critère de MacIntyre éclaire la façon dont la tradition islamique pense sa propre continuité : un texte fondateur transmis à l'identique (le Coran, voir « L'identité des types : mots, textes, œuvres »), une méthode de transmission contrôlée (l'*isnād*), et des débats internes (écoles juridiques, théologiques) qui se réfèrent tous aux mêmes sources. Les divergences n'y rompent pas l'identité tant qu'elles portent sur l'interprétation des mêmes sources par des méthodes reconnues.",
        },
        {
          b: "retenir",
          t: [
            "La *umma* : une communauté définie par une fonction (témoigner, 2:143), par des actes (3:110), une à travers les époques (21:92).",
            "42:13 : une même religion à travers les prophètes, sous des lois différentes. 49:13 : des peuples et des tribus pour se connaître.",
            "MacIntyre : une tradition est un argument étendu dans le temps ; elle reste la même tant qu'elle débat à partir des mêmes sources.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "ethique",
      titre: "Appartenance et universalité",
      blocs: [
        {
          b: "p",
          t: "Les identités collectives posent une question éthique : faut-il les cultiver, comme ce qui donne sens et solidarité, ou s'en méfier, comme une source d'exclusion et de violence ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pour l'appartenance", t: "Les communautariens (MacIntyre, Taylor, Sandel) soutiennent que personne ne se forme hors d'une communauté : on apprend une langue, des valeurs, une manière de vivre, et l'on a des devoirs particuliers envers les siens. Un universalisme abstrait, qui ignore ces liens, appauvrit les vies et ne motive personne." },
            { titre: "Pour l'universalité", t: "Les libéraux et les cosmopolites répondent que l'appartenance ne donne aucun droit sur les autres : la dignité est due à tout homme, quel que soit son groupe. Sen et Maalouf montrent que les identités exclusives fabriquent des ennemis ; Appiah défend un cosmopolitisme « enraciné », qui garde les appartenances sans les sacraliser." },
            { titre: "La voie islamique", t: "La tradition islamique tient les deux : la *umma* est une appartenance forte, avec ses devoirs (l'entraide, la fraternité des croyants), mais elle est ouverte à tous, sans condition de naissance, et le critère de la valeur est la piété, non l'origine (49:13). La solidarité de clan (la *ʿaṣabiyya* au sens tribal) est blâmée quand elle conduit à soutenir les siens dans l'injustice ; Ibn Khaldūn montre au contraire comment la religion peut l'élever vers un but commun." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Appartenance (communautariens) : on se forme dans une communauté, avec des devoirs particuliers.",
            "Universalité (libéraux, cosmopolites) : la dignité de tout homme ; les identités exclusives fabriquent des ennemis.",
            "Islam : une appartenance forte, ouverte à tous ; le critère est la piété, non l'origine.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["groupe"], type: "qcm", question: "Quelle est la forme des règles constitutives selon Searle (1995) ?",
      options: [
        o("« X compte comme Y dans le contexte C »", "Ce morceau de papier compte comme un billet dans tel pays.", true),
        o("« Si X, alors fais Y »", "C'est la forme d'une règle régulatrice ou d'un ordre."),
        o("« X est identique à Y »", "Ce n'est pas la forme des règles constitutives."),
        o("« Tous les X sont des Y »", "Ce n'est pas la forme."),
      ] },
    { id: "e02", niveau: 1, notions: ["cite-nation"], type: "qcm", question: "Selon Aristote (*Politique*, III, 3), à quoi tient surtout l'identité d'une cité ?",
      options: [
        o("À sa constitution (*politeia*)", "Un même chœur est autre selon qu'il chante une tragédie ou une comédie.", true),
        o("À ses murs", "Aristote écarte ce critère."),
        o("À ses habitants", "Les mêmes habitants peuvent former une autre cité."),
        o("À son nom", "Ce n'est pas son critère."),
      ] },
    { id: "e03", niveau: 1, notions: ["cite-nation"], type: "qcm", question: "Comment Renan (1882) définit-il une nation ?",
      options: [
        o("Par un héritage commun de souvenirs et le consentement présent à vivre ensemble", "« Un plébiscite de tous les jours ».", true),
        o("Par la race", "Il l'écarte."),
        o("Par la langue", "Il l'écarte."),
        o("Par la géographie", "Il l'écarte."),
      ] },
    { id: "e04", niveau: 1, notions: ["ibn-khaldun"], type: "qcm", question: "Qu'est-ce que la *ʿaṣabiyya* chez Ibn Khaldūn ?",
      options: [
        o("La solidarité, l'esprit de corps d'un groupe", "Née de la parenté, de l'alliance et de la clientèle.", true),
        o("La religion", "La religion peut l'élever, mais elle est autre chose."),
        o("La vie sédentaire", "C'est la *ḥaḍāra*."),
        o("La généalogie", "La généalogie n'est qu'une source de la ʿaṣabiyya."),
      ] },
    { id: "e05", niveau: 1, notions: ["essentialisme"], type: "qcm", question: "Qu'est-ce que l'approche « solitariste » critiquée par Sen ?",
      options: [
        o("Réduire chaque personne à une seule appartenance", "Chacun a plusieurs identités.", true),
        o("Vivre seul", "Ce n'est pas le sens."),
        o("Refuser toute appartenance", "Ce n'est pas le sens."),
        o("Défendre la solidarité", "Ce n'est pas le sens."),
      ] },
    { id: "e06", niveau: 1, notions: ["religion"], type: "qcm", question: "Comment le Coran définit-il la *umma* ?",
      options: [
        o("Par une foi et une pratique communes, non par l'ethnie, la langue ou le territoire", "Elle est ouverte à tous.", true),
        o("Par la descendance d'Abraham", "Ce n'est pas le critère."),
        o("Par la langue arabe", "La majorité des musulmans ne parle pas l'arabe comme langue maternelle."),
        o("Par un territoire", "Ce n'est pas le critère."),
      ] },
    { id: "e07", niveau: 1, notions: ["reconnaissance"], type: "vraifaux", affirmation: "Pour Charles Taylor (1992), une reconnaissance refusée ou dégradante peut infliger un tort réel.", juste: true,
      pourquoi: "L'identité se forme dans le dialogue avec autrui ; une image dépréciée imposée par les autres blesse." },
    { id: "e08", niveau: 1, notions: ["groupe"], type: "qcm", question: "Qu'est-ce qu'un sujet pluriel selon Margaret Gilbert ?",
      options: [
        o("Des personnes qui, par un engagement conjoint, deviennent ensemble le sujet d'une croyance, d'une intention ou d'une action", "Avec des obligations mutuelles.", true),
        o("Un individu qui a plusieurs personnalités", "Ce n'est pas le sens."),
        o("Un ensemble de personnes au sens mathématique", "C'est précisément ce qu'un groupe n'est pas (Uzquiano)."),
        o("Une foule sans lien", "Le lien est l'engagement conjoint."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["groupe"], type: "qcm", question: "Pourquoi, selon Uzquiano, un tribunal n'est-il pas l'ensemble de ses juges ?",
      options: [
        o("Un ensemble a ses éléments essentiellement, alors qu'un tribunal change de juges et reste le même", "Et deux tribunaux pourraient avoir les mêmes juges.", true),
        o("Parce qu'un tribunal n'a pas de juges", "Il en a."),
        o("Parce qu'un ensemble ne peut pas être grand", "Ce n'est pas l'argument."),
        o("Parce que les juges sont des personnes morales", "Ce n'est pas l'argument."),
      ] },
    { id: "e10", niveau: 2, notions: ["cite-nation"], type: "qcm", question: "Selon Hobbes (*Léviathan*, 1651), qu'est-ce qui fait l'unité d'une multitude devenue État ?",
      options: [
        o("L'unité de son représentant (un homme ou une assemblée), avec le consentement de chacun", "L'État est une personne artificielle.", true),
        o("L'unité de sang", "Ce n'est pas son critère."),
        o("La langue commune", "Ce n'est pas son critère."),
        o("La constitution", "C'est plutôt Aristote."),
      ] },
    { id: "e11", niveau: 2, notions: ["cite-nation"], type: "qcm", question: "Quel rôle Renan attribue-t-il à l'oubli ?",
      options: [
        o("L'oubli, et même l'erreur historique, sont des facteurs essentiels de la création d'une nation", "Une nation se forme aussi en oubliant les violences qui l'ont unifiée.", true),
        o("L'oubli détruit toujours les nations", "Il dit au contraire qu'il est nécessaire."),
        o("L'oubli n'a aucun rôle", "Il lui donne un rôle essentiel."),
        o("L'oubli est un crime", "Ce n'est pas son propos."),
      ] },
    { id: "e12", niveau: 2, notions: ["ibn-khaldun"], type: "qcm", question: "Que dit Ibn Khaldūn de la généalogie ?",
      options: [
        o("C'est une chose imaginée, sans réalité en elle-même ; son utilité est le lien et la cohésion qu'elle produit", "Une anticipation du constructivisme.", true),
        o("C'est la seule source de la ʿaṣabiyya", "L'alliance et la clientèle en sont aussi."),
        o("Elle est toujours exacte", "Il dit qu'on peut s'en attribuer une autre."),
        o("Elle n'a aucune utilité", "Son utilité est le lien."),
      ] },
    { id: "e13", niveau: 2, notions: ["ibn-khaldun"], type: "qcm", question: "Pourquoi, selon Ibn Khaldūn, une dynastie décline-t-elle ?",
      options: [
        o("La vie sédentaire et le luxe affaiblissent la solidarité qui l'avait portée au pouvoir", "Le souverain s'appuie alors sur des mercenaires.", true),
        o("Parce que la religion l'interdit", "Ce n'est pas son explication."),
        o("Parce que les rois vieillissent", "L'explication est collective."),
        o("Par hasard", "Il cherche des causes régulières."),
      ] },
    { id: "e14", niveau: 2, notions: ["essentialisme"], type: "qcm", question: "Que dénonce Appiah sous le titre « les mensonges qui unissent » ?",
      options: [
        o("L'erreur essentialiste : croire qu'un trait profond, commun à tous, se cache derrière l'étiquette d'une identité", "Il ne veut pas abolir les identités, mais les tenir pour révisables.", true),
        o("Toute appartenance religieuse", "Il ne rejette pas la religion comme telle."),
        o("Le cosmopolitisme", "Il le défend."),
        o("La reconnaissance politique", "Ce n'est pas l'objet du titre."),
      ] },
    { id: "e15", niveau: 2, notions: ["religion"], type: "qcm", question: "Que montre Coran 42:13 sur l'identité de la religion à travers les prophètes ?",
      options: [
        o("Une même religion a été prescrite à Noé, Abraham, Moïse, Jésus et Muḥammad, sous des lois différentes", "Un critère d'identité à deux niveaux.", true),
        o("Que chaque prophète a apporté une religion différente", "Le verset affirme l'unité de la religion."),
        o("Que les lois sont identiques", "Les lois particulières diffèrent."),
        o("Que les prophètes se sont divisés", "Le verset interdit la division."),
      ] },
    { id: "e16", niveau: 2, notions: ["reconnaissance"], type: "qcm", question: "Que proposent Brubaker et Cooper (2000) ?",
      options: [
        o("Remplacer le mot « identité », trop ambigu, par identification, compréhension de soi et groupalité", "Le sens fort est souvent faux, le sens faible trop vague.", true),
        o("Renforcer les identités nationales", "Ce n'est pas leur propos."),
        o("Abolir les groupes", "Ils veulent des concepts plus précis."),
        o("Défendre l'essentialisme", "Ils le critiquent."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["cite-nation"], type: "qcm", question: "À quel critère de l'identité personnelle ressemble le critère de Renan ?",
      options: [
        o("Au critère psychologique : une mémoire commune et une volonté, comme la mémoire et l'intention chez Locke et Parfit", "Avec la même faiblesse : la mémoire peut s'interrompre.", true),
        o("Au critère corporel", "Renan écarte la race et la géographie."),
        o("À l'animalisme", "Ce n'est pas le rapprochement."),
        o("À l'âme comme fait ultime", "Il parle d'âme au sens figuré, comme principe spirituel."),
      ] },
    { id: "e18", niveau: 3, notions: ["cite-nation"], type: "qcm", question: "Une cité change de régime. Selon Aristote, est-ce encore la même cité ? Et doit-elle payer les dettes de l'ancien régime ?",
      options: [
        o("Non, si la constitution a changé ; la question des dettes est, dit-il, une autre question", "Il distingue l'identité et l'obligation.", true),
        o("Oui, car les habitants sont les mêmes", "Les mêmes hommes peuvent former un autre chœur."),
        o("Oui, car les murs sont les mêmes", "Les murs ne font pas la cité."),
        o("Non, et elle ne doit donc jamais payer les dettes", "Il dit que la question des dettes est autre."),
      ] },
    { id: "e19", niveau: 3, notions: ["ibn-khaldun", "religion"], type: "qcm", question: "Quel rôle la religion joue-t-elle pour la ʿaṣabiyya selon Ibn Khaldūn ?",
      options: [
        o("Elle l'unifie et l'élève en tournant les cœurs vers un même but et en apaisant les rivalités", "Les Arabes n'ont fondé un grand empire qu'avec une teinture religieuse.", true),
        o("Elle la détruit", "Elle la renforce."),
        o("Elle n'a aucun rôle", "Elle a un rôle important."),
        o("Elle la remplace par la généalogie", "Ce n'est pas son analyse."),
      ] },
    { id: "e20", niveau: 3, notions: ["essentialisme"], type: "qcm", question: "Que veut dire Maalouf quand il dit que sa combinaison d'appartenances est unique ?",
      options: [
        o("Chaque appartenance me rend semblable à d'autres, mais leur combinaison fait que je ne suis identique à aucune autre personne", "Il joue sur les deux sens du mot « identité ».", true),
        o("Qu'il n'appartient à aucun groupe", "Il en a plusieurs."),
        o("Qu'il est le seul Libanais", "Ce n'est pas le sens."),
        o("Que les appartenances n'ont pas d'importance", "Elles en ont."),
      ] },
    { id: "e21", niveau: 3, notions: ["reconnaissance"], type: "qcm", question: "Pourquoi Taylor refuse-t-il que la valeur égale des cultures soit exigée d'avance ?",
      options: [
        o("Parce qu'il défend seulement une présomption, et qu'exiger d'avance un jugement de valeur égale serait condescendant", "Il faut étudier une culture pour juger de sa valeur.", true),
        o("Parce qu'il juge certaines cultures supérieures par nature", "Ce n'est pas sa position."),
        o("Parce qu'il rejette toute reconnaissance", "Il la défend."),
        o("Parce qu'il est essentialiste", "Ce n'est pas la raison."),
      ] },
    { id: "e22", niveau: 3, notions: ["reconnaissance"], type: "qcm", question: "Chez Fukuyama (2018), qu'est-ce que la mégalothymia ?",
      options: [
        o("Le désir d'être reconnu comme supérieur aux autres", "L'isothymia est le désir d'être reconnu comme égal.", true),
        o("Le désir d'être reconnu comme égal", "C'est l'isothymia."),
        o("Le désir de richesse", "Ce n'est pas le sens."),
        o("La peur de la mort", "Ce n'est pas le sens."),
      ] },
    { id: "e23", niveau: 3, notions: ["religion"], type: "qcm", question: "Selon MacIntyre, qu'est-ce qu'une tradition vivante ?",
      options: [
        o("Un argument étendu dans le temps et incarné socialement, un débat continu sur les biens qui la constituent", "Elle reste la même tant qu'elle débat à partir des mêmes sources.", true),
        o("Un ensemble de coutumes immobiles", "Une tradition vivante débat et change."),
        o("Une nation", "Ce n'est pas la définition."),
        o("Une institution juridique", "Ce n'est pas la définition."),
      ] },
    { id: "e24", niveau: 3, notions: ["religion"], type: "qcm", question: "Comment les exégètes lisent-ils la condition posée par Coran 3:110 (« vous êtes la meilleure communauté... ») ?",
      options: [
        o("L'excellence de la communauté est liée à des actes (ordonner le bien, interdire le mal, croire en Dieu), non à une appartenance de naissance", "Une identité par les actes.", true),
        o("Comme un privilège héréditaire", "Ce n'est pas la lecture."),
        o("Comme la supériorité d'un peuple", "Le verset parle d'une communauté de foi."),
        o("Comme un ordre de conquête", "Ce n'est pas le sens."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["groupe"], type: "validite", premisses: ["∀y∀z((Ey ∧ Ez ∧ ∀x(Mxy ↔ Mxz)) → y = z)", "∀x(Mxc ↔ Mxd)", "c ≠ d"], conclusion: "¬(Ec ∧ Ed)",
      explication: "Valide. E : « est un ensemble », M : « est membre de ». Deux ensembles qui ont les mêmes membres sont identiques ; deux tribunaux distincts (c, d) qui ont les mêmes juges ne peuvent donc pas être tous deux des ensembles. C'est l'argument d'Uzquiano." },
    { id: "e26", niveau: 4, notions: ["groupe"], type: "formaliser", phrase: "Le tribunal d'aujourd'hui est le même que celui d'il y a dix ans, mais ils n'ont pas un seul juge en commun.", dictionnaire: { a: "le tribunal d'aujourd'hui", b: "le tribunal d'il y a dix ans", M: "x est juge de y" }, attendue: "a = b ∧ ¬∃x(Mxa ∧ Mxb)",
      explication: "Si a = b, tout juge de a est juge de b (loi de Leibniz). La phrase n'est cohérente que si « être juge de » est relatif au temps : ce qui est le cas pour un groupe, et non pour un ensemble." },
    { id: "e27", niveau: 4, notions: ["cite-nation", "groupe"], type: "qcm", question: "Les critères d'Aristote, de Hobbes et de Renan correspondent à quels types de critères ?",
      options: [
        o("Respectivement : par la forme (la constitution), par la représentation (juridique), psychologique (mémoire et volonté)", "Ils répètent, pour les groupes, les familles de critères de l'identité personnelle.", true),
        o("Tous trois corporels", "Aucun n'est corporel."),
        o("Tous trois psychologiques", "Seul celui de Renan l'est."),
        o("Tous trois ethniques", "Renan écarte la race ; les deux autres n'en parlent pas."),
      ] },
    { id: "e28", niveau: 4, notions: ["essentialisme", "ibn-khaldun"], type: "qcm", question: "En quoi Ibn Khaldūn et le constructivisme s'accordent-ils ?",
      options: [
        o("Pour les deux, l'identité d'un groupe tient à des croyances, des récits et des pratiques communes, non à une essence biologique", "La généalogie vaut par le lien qu'elle produit.", true),
        o("Pour les deux, les groupes n'existent pas", "Ils existent et ont des effets réels."),
        o("Pour les deux, le sang détermine tout", "C'est l'essentialisme qu'ils rejettent."),
        o("Ils ne s'accordent en rien", "Leur accord est net sur ce point."),
      ] },
    { id: "e29", niveau: 4, notions: ["essentialisme"], type: "qcm", question: "Une identité construite est-elle irréelle ?",
      options: [
        o("Non : une chose construite (une monnaie, une frontière) a des effets bien réels ; mais elle peut changer", "Le constructivisme ne nie pas la réalité des identités.", true),
        o("Oui, elle n'existe que dans l'imagination", "Elle a des effets réels."),
        o("Oui, comme une hallucination", "Ce n'est pas la thèse."),
        o("Non, car elle a une essence", "C'est l'essentialisme."),
      ] },
    { id: "e30", niveau: 4, notions: ["religion"], type: "qcm", question: "Selon MacIntyre, quand une tradition devient-elle une autre ?",
      options: [
        o("Quand elle abandonne ses textes fondateurs, au lieu de les reformuler pour surmonter ses crises", "Une tradition qui cesse de débattre meurt.", true),
        o("Quand ses membres débattent", "Le débat est la marque d'une tradition vivante."),
        o("Quand ses membres changent", "Les membres changent sans que la tradition change."),
        o("Jamais", "Elle peut devenir une autre."),
      ] },
    { id: "e31", niveau: 4, notions: ["reconnaissance"], type: "qcm", question: "Pourquoi la politique de la différence reproche-t-elle à la politique de l'égale dignité d'être injuste ?",
      options: [
        o("Parce qu'elle imposerait, sous couvert de neutralité, la culture de la majorité", "L'exemple de Taylor est la langue française au Québec.", true),
        o("Parce qu'elle donne trop de droits", "Ce n'est pas le reproche."),
        o("Parce qu'elle est religieuse", "Ce n'est pas le reproche."),
        o("Parce qu'elle ignore l'économie", "Ce n'est pas le reproche."),
      ] },
    { id: "e32", niveau: 4, notions: ["ethique"], type: "qcm", question: "Comment la tradition islamique tient-elle ensemble appartenance et universalité ?",
      options: [
        o("La umma est une appartenance forte, avec des devoirs, mais ouverte à tous sans condition de naissance ; le critère de la valeur est la piété (49:13)", "Elle blâme la solidarité de clan qui soutient les siens dans l'injustice.", true),
        o("Elle rejette toute appartenance", "La umma est une appartenance."),
        o("Elle réserve la umma à un peuple", "Elle est ouverte à tous."),
        o("Elle juge par l'origine", "Elle juge par la piété."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["groupe", "cite-nation"], type: "qcm", question: "Un club se dissout, puis des anciens membres le refondent sous le même nom dix ans plus tard. Quel critère dirait que c'est le même club ?",
      options: [
        o("Un critère par la forme (mêmes statuts) ou psychologique (mémoire commune et volonté de continuer), non un critère par les membres", "C'est une existence interrompue, comme dans la résurrection.", true),
        o("Le critère de l'ensemble des membres", "Les membres ont changé ; et un ensemble n'existe pas par intermittence."),
        o("Aucun critère ne peut le dire", "Certains critères le disent."),
        o("Le critère corporel", "Un club n'a pas de corps."),
      ] },
    { id: "e34", niveau: 5, notions: ["essentialisme", "ethique"], type: "qcm", question: "Pourquoi Sen et Maalouf jugent-ils les identités exclusives dangereuses ?",
      options: [
        o("Parce qu'en réduisant chacun à une appartenance unique, elles opposent les groupes et font de l'autre un ennemi", "D'où le titre « Les Identités meurtrières ».", true),
        o("Parce qu'elles sont fausses en logique", "L'argument est moral et politique."),
        o("Parce qu'elles sont religieuses", "Elles peuvent être ethniques, nationales, religieuses."),
        o("Parce qu'elles sont multiples", "C'est le contraire."),
      ] },
    { id: "e35", niveau: 5, notions: ["religion"], type: "qcm", question: "Quel critère d'identité à deux niveaux Coran 42:13 et la diversité des lois prophétiques suggèrent-ils ?",
      options: [
        o("La même religion (le même fond) sous des lois particulières différentes : identité au niveau du fond, diversité au niveau des lois", "Comme une même œuvre sous des exécutions différentes.", true),
        o("Des religions différentes sous une même loi", "C'est l'inverse."),
        o("Aucune identité", "Le verset affirme l'unité."),
        o("Une identité de langue", "Ce n'est pas le critère."),
      ] },
    { id: "e36", niveau: 5, notions: ["reconnaissance", "essentialisme"], type: "qcm", question: "Quel dilemme Brubaker et Cooper posent-ils à l'usage du mot « identité » ?",
      options: [
        o("Pris au sens fort, il est souvent faux (essentialiste) ; pris au sens faible, il est trop vague pour expliquer quoi que ce soit", "D'où leur proposition de termes plus précis.", true),
        o("Il est soit religieux, soit politique", "Ce n'est pas leur dilemme."),
        o("Il est soit vrai, soit faux", "Ce n'est pas la forme du dilemme."),
        o("Il est soit individuel, soit collectif", "Ce n'est pas leur dilemme."),
      ] },
    { id: "e37", niveau: 5, notions: ["religion", "ethique"], type: "qcm", question: "Pourquoi la *umma* n'est-elle pas une identité au sens essentialiste ?",
      options: [
        o("Parce qu'elle se définit par une foi, des actes et une fonction, auxquels chacun peut adhérer, non par des traits innés", "On y entre par l'adhésion, non par la naissance seule.", true),
        o("Parce qu'elle n'existe pas", "Elle existe."),
        o("Parce qu'elle est purement imaginaire", "Elle a des effets réels et des devoirs."),
        o("Parce qu'elle est une nation", "Elle n'est pas une nation."),
      ] },
    { id: "e38", niveau: 5, notions: ["cite-nation", "ethique"], type: "qcm", question: "Quelle difficulté morale la thèse de Renan sur l'oubli soulève-t-elle ?",
      options: [
        o("Si une nation se forme en oubliant les violences qui l'ont unifiée, son identité semble reposer en partie sur un oubli de l'injustice", "D'où les débats sur la mémoire et la réparation.", true),
        o("Aucune", "Elle en soulève une."),
        o("Elle interdit l'histoire", "Renan était historien."),
        o("Elle impose une religion", "Ce n'est pas la difficulté."),
      ] },
    { id: "e39", niveau: 5, notions: ["groupe"], type: "qcm", question: "Pourquoi l'engagement conjoint de Gilbert crée-t-il un « nous » qui n'est pas la somme de deux « je » ?",
      options: [
        o("Parce qu'il crée des obligations mutuelles (attendre l'autre, ne pas partir sans prévenir) que deux intentions individuelles ne créent pas", "C'est l'exemple de la promenade faite ensemble.", true),
        o("Parce qu'il fusionne deux personnes en une", "Les personnes restent distinctes."),
        o("Parce qu'il est écrit dans un contrat", "Il n'a pas à être écrit."),
        o("Parce qu'il est imposé par l'État", "Ce n'est pas le cas."),
      ] },
    { id: "e40", niveau: 5, notions: ["ibn-khaldun", "ethique"], type: "qcm", question: "Quelle différence y a-t-il entre la *ʿaṣabiyya* tribale blâmée et la solidarité de la *umma* ?",
      options: [
        o("La première soutient les siens même dans l'injustice ; la seconde est une solidarité ordonnée à la justice et ouverte à tous", "Ibn Khaldūn montre comment la religion élève la solidarité vers un but commun.", true),
        o("Aucune", "Leur orientation morale diffère."),
        o("La première est religieuse, la seconde tribale", "C'est l'inverse."),
        o("La seconde exclut toute solidarité", "Elle est une solidarité."),
      ] },
  ],
};
