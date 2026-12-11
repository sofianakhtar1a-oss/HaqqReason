import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const etreExistence: Chapitre = {
  id: "etre-existence",
  titre: "L'être, l'existence et l'essence",
  l: "po",
  resume:
    "Être, étant, exister ; essence et quiddité ; la distinction de l'essence et de l'existence chez Avicenne, Thomas d'Aquin et Rāzī, et la réplique de Sartre ; le néant ; les êtres de raison et l'existence mentale ; les essences incréées (thubūt muʿtazilite, entités immuables) ; le vocabulaire de l'ontologie ; le bien comme existence.",
  notions: [
    { id: "sens-etre", nom: "Être, étant, exister : les sens du « est » et la différence ontologique" },
    { id: "en-soi", nom: "L'existence en soi et l'existence manifestée ; être et paraître" },
    { id: "questions", nom: "Les deux questions : « est-ce ? » (an sit) et « qu'est-ce ? » (quid sit)" },
    { id: "essence", nom: "Essence, quiddité, ousia ; l'essence considérée en elle-même" },
    { id: "distinction", nom: "La distinction de l'essence et de l'existence : Avicenne, Thomas, Rāzī" },
    { id: "sartre", nom: "Sartre : l'existence précède l'essence" },
    { id: "neant", nom: "Le néant : « rien ne vient de rien » et la création ex nihilo" },
    { id: "anexistence", nom: "Anexistence, néant méonal et oukonal, ʿadam" },
    { id: "raison", nom: "Les êtres de raison (umūr iʿtibāriyya) et l'existence mentale" },
    { id: "domaines", nom: "Les quatre domaines de l'être : extérieur, mental essentiel, suppositif non fictif, suppositif fictif" },
    { id: "thubut", nom: "Le thubūt muʿtazilite : le non-existant est-il une chose ?" },
    { id: "increees", nom: "Les essences incréées et les entités immuables (aʿyān thābita)" },
    { id: "kawthari", nom: "Le dilemme d'al-Kawtharī contre les essences incréées" },
    { id: "ontologie", nom: "Ontologie, ontique, ontologique ; entité ; engagement ontologique" },
    { id: "bien", nom: "« Le bien est l'existence » : la thèse et les trois critiques de Rāzī" },
    { id: "lexique", nom: "Le lexique : ousia, essentia, hypostasis, existentia ; les néologismes d'un auteur contemporain" },
  ],
  sections: [
    // ---------------------------------------------------------------- 1
    {
      id: "etre-etant-exister",
      titre: "Être, étant, exister",
      blocs: [
        {
          b: "p",
          t: "La métaphysique commence par un mot que tout le monde emploie et que presque personne ne définit : « est ». « Ce livre est ouvert », « Cicéron est Tullius », « Il y a des roses », « Dieu est ». Ces quatre phrases contiennent le même petit mot, et il ne fait pas le même travail dans chacune. Avant de se demander *ce qui est*, il faut donc apprendre à distinguer ce que le mot dit. Ce chapitre pose les distinctions de base de la science de l'être (voir le chapitre « Introduction à la métaphysique et son histoire » pour l'histoire de la discipline).",
        },
        { b: "h", t: "Les trois emplois du verbe « être »" },
        {
          b: "def",
          titre: "copule, existence, identité",
          t: [
            "L'**être-copule** (ou prédicatif) est le « est » qui relie un sujet à un prédicat : « la rose est rouge ». Il n'affirme pas que la rose existe ; il lui attribue une manière d'être, par laquelle elle se distingue de ce qui est autre qu'elle.",
            "L'**être existentiel** est le « est » qui affirme qu'il y a quelque chose : « il y a des roses », « les roses existent ». L'arabe le dit par *mawjūd* (trouvé, existant) et *wujūd* (le fait d'être trouvé, l'existence).",
            "L'**être d'identité** est le « est » qui pose que deux noms désignent la même chose : « Cicéron est Tullius ».",
          ],
        },
        {
          b: "p",
          t: "La confusion de ces emplois a fait beaucoup de mal. Si l'on croit que « Pégase est ailé » suppose que Pégase existe, parce que « est » signifie « existe », on se condamne à admettre un Pégase dans l'être pour pouvoir lui prêter des ailes. Frege (*Les Fondements de l'arithmétique*, 1884) en tire que l'existence n'est pas une propriété des objets mais une propriété des concepts : dire que des licornes n'existent pas, c'est dire que le concept de licorne n'a pas d'instance. Kant avait écrit avant lui que l'être « n'est pas un prédicat réel » (*Critique de la raison pure*, 1781). Le chapitre « L'existence est-elle un prédicat ? » de la logique « Logique libre » traite ce débat et son traitement formel ; on ne le refait pas ici.",
        },
        {
          b: "ex",
          titre: "un même verbe, trois tâches",
          t: "« Le cheval est un animal » dit à la fois l'appartenance à un genre (copule) et, selon la lecture, rien sur l'existence des chevaux : la phrase reste vraie dans un monde sans chevaux, comme définition. « Il y a des chevaux » est, elle, existentielle : elle est fausse dans ce monde-là. Et « le cheval de Bucéphale est Bucéphale » est une identité. Un seul verbe, trois tâches : le premier chantier du métaphysicien est de les séparer.",
        },
        { b: "h", t: "Les sens de l'être chez Aristote" },
        {
          b: "p",
          t: "Aristote ne croit pas que « être » ait un sens unique. Dans la *Métaphysique* (livre Δ, chapitre 7), il distingue quatre manières de dire l'être : l'être **par accident** (« le musicien est blanc »), l'être **par soi** (qui se répartit selon les catégories : substance, quantité, qualité, relation, lieu, temps…), l'être **comme vrai** (est dit être ce dont l'énoncé est vrai) et l'être **en puissance et en acte**. Ces sens ne sont ni identiques ni simplement homonymes : ils se disent « par rapport à une unité », la substance (voir le chapitre « Substance, accident, matière et forme »). C'est le fond de la célèbre formule que l'être se dit en plusieurs sens (*to on legetai pollachōs*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Être soi", t: "Ce par quoi une chose est ce qu'elle est : son identité substantielle, ce qui demeure sous les changements." },
            { titre: "Être quelque", t: "Ce par quoi elle est telle ou telle : la prédication, les qualités qu'on lui attribue. Un schéma proposé dans un lexique contemporain (Alphonse, 2004), qui l'illustre par la série « course, courir, courant »." },
            { titre: "Être situé", t: "Ce par quoi elle est ici et maintenant : le lieu et le temps, l'être en un point de l'espace et du devenir." },
          ],
        },
        {
          b: "rem",
          t: "Cette tripartition est celle d'un auteur, non une doctrine reçue. Elle rejoint pourtant, de loin, deux des catégories d'Aristote (le lieu et le temps) et l'opposition de la substance à ses déterminations. On la retient comme un moyen mnémotechnique, pas comme un fait d'histoire.",
        },
        { b: "h", t: "Étant et être : la différence ontologique" },
        {
          b: "p",
          t: "Le français distingue l'**étant** (ce qui est : cette table, cet homme, Dieu) et l'**être** (ce par quoi l'étant est). Le latin a la même distinction : *ens* (le participe, « ce qui est », pluriel *entia*) et *esse* (l'infinitif, « être »). Thomas d'Aquin, dans le *De ente et essentia* (vers 1255), en fait le départ de sa métaphysique ; l'allemand rend la paire par *das Seiende* et *das Sein*. Heidegger, dans *Être et Temps* (1927), appelle **différence ontologique** la différence entre l'être et l'étant et lui reproche à toute la tradition de l'avoir oubliée : on a toujours demandé quel étant est le plus élevé (Dieu, l'esprit, la matière) sans demander ce que veut dire être. Son étant privilégié est le *Dasein* (« être-là »), l'homme, en tant que l'être est en question pour lui.",
        },
        {
          b: "def",
          titre: "étant, être, étantité",
          t: [
            "L'**étant** (*ens*, *das Seiende*) est tout ce qui est, quelle que soit la manière : une pierre, un nombre, une pensée.",
            "L'**être** (*esse*, *das Sein*) est ce par quoi un étant est : non pas un étant de plus, mais le fait que les étants soient.",
            "L'**étantité** (*entitas*, *Seiendheit*) est le caractère commun à tout ce qui est, ce qui fait qu'un étant est un étant. Le mot sert de pont entre l'étant et l'être, et on le rapproche de l'essence selon les auteurs.",
          ],
        },
        {
          b: "p",
          t: "L'arabe offre une paire voisine : *mawjūd* (l'existant, ce qui est trouvé) et *wujūd* (l'existence, l'être). Avicenne en fera l'objet de toute sa métaphysique (section suivante). Mais attention : la traduction « étant/être » n'est pas exacte pour les deux couples, car le *wujūd* arabe est d'abord le fait d'être trouvé, de se rencontrer, avec une nuance de présence que l'*esse* latin n'a pas.",
        },
        { b: "h", t: "L'existence en soi et l'existence manifestée" },
        {
          b: "p",
          t: "Une autre distinction traverse la tradition métaphysique : celle de l'existence considérée **en elle-même** et de l'existence **manifestée** dans le monde. Un lexique contemporain (J. Alphonse, *Vocabulaire de métaphysique moderne*, 2004, complété par un second vocabulaire, *Pour une métascience*) la construit ainsi. L'existence en soi n'a pas de relation avec autre chose, et elle ne reçoit pas les attributs d'un sujet prédiqué : « il est » ne lui ajoute rien. Le manifesté, lui, apparaît dans la phénoménologie du monde et peut s'actualiser, varier, disparaître. L'auteur l'appelle *phanicité*, du grec *phanein* (paraître) : est « phanicitaire » ce qui est actualisable parce qu'il s'est d'abord montré ; la manifestation reste annihilable, alors que l'existence en soi ne l'est pas.",
        },
        {
          b: "p",
          t: "Cette construction contient des idées classiques et des idées propres à l'auteur. On peut les trier. Ce qui est classique : que l'existence de l'absolu ne dépende pas des apparences (Platon, *République* VII, oppose l'être véritable et le paraître) ; qu'un étant puisse être à la fois manifeste et caché ; que l'actualisation suppose un fonds d'être qui ne devient pas (pour qu'il y ait devenir, il faut du stable, ce que dit Aristote par la puissance et l'acte ; voir le chapitre « Substance, accident, matière et forme »). Ce qui est propre à l'auteur : le vocabulaire (« ex-sisté », « subabsolu », « phanicité »), et la thèse qu'une chose continue d'exister sous la variation de son état d'actualisation. On l'expose donc comme une thèse, non comme un fait d'école.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Être et paraître", t: "L'auteur oppose l'être (une compétence : ce qu'on est vraiment, distingué de l'altérité par son essence) au paraître (une performance : des apparences qui peuvent tromper). Le couple vient de Platon (l'apparence et la réalité) et de la phénoménologie (Kant : phénomène et chose en soi)." },
            { titre: "L'être se surajoute à l'existant", t: "Thèse du même auteur : l'existence est intemporelle, l'être s'y ajoute par des déterminations qui l'actualisent. À rapprocher, de loin, de l'idée d'Avicenne que l'existence s'ajoute à l'essence (section suivante) et de l'existentialisme." },
            { titre: "Le subabsolu", t: "L'auteur nomme « ex-sisté » ce qui se tient hors de l'Absolu sans en dépendre causalement pour exister, et « subabsolu » l'interface entre l'Absolu et le relatif. Comparer avec les émanations de Plotin et avec la distinction coranique du *ḥaqq* et du *khalq* (le Vrai et la création)." },
          ],
        },
        {
          b: "histoire",
          titre: "une manifestation qui ne dit pas tout",
          t: [
            "Le Coran offre un exemple de ce rapport entre l'existence de Dieu et sa manifestation. Moïse demande à voir son Seigneur ; la réponse n'est pas que Dieu n'existe pas, mais que la manifestation ne peut être soutenue.",
            "وَلَمَّا جَآءَ مُوسَىٰ لِمِيقَٰتِنَا وَكَلَّمَهُۥ رَبُّهُۥ قَالَ رَبِّ أَرِنِىٓ أَنظُرْ إِلَيْكَ قَالَ لَن تَرَىٰنِى وَلَٰكِنِ ٱنظُرْ إِلَى ٱلْجَبَلِ فَإِنِ ٱسْتَقَرَّ مَكَانَهُۥ فَسَوْفَ تَرَىٰنِى فَلَمَّا تَجَلَّىٰ رَبُّهُۥ لِلْجَبَلِ جَعَلَهُۥ دَكًّا وَخَرَّ مُوسَىٰ صَعِقًا فَلَمَّآ أَفَاقَ قَالَ سُبْحَٰنَكَ تُبْتُ إِلَيْكَ وَأَنَا۠ أَوَّلُ ٱلْمُؤْمِنِينَ (Coran 7:143). Traduction : Quand Moïse vint à Notre rendez-vous et que son Seigneur lui eut parlé, il dit : « Mon Seigneur, montre-Toi à moi, que je Te regarde ! » Il dit : « Tu ne Me verras pas ; mais regarde la montagne : si elle reste en place, alors tu Me verras. » Puis, quand son Seigneur Se manifesta à la montagne, Il la réduisit en poussière, et Moïse tomba foudroyé. Revenu à lui, il dit : « Gloire à Toi ! Je reviens à Toi repentant, et je suis le premier des croyants. »",
            "Les théologiens y lisent des choses opposées : les ashʿarites, que la vision de Dieu est possible en soi (ce que Moïse demande n'est pas impossible, sinon il ne le demanderait pas) ; les muʿtazilites, que « tu ne Me verras pas » nie la possibilité de la vision. Le point retenu ici est plus simple : la tradition distingue ce qui est de ce qui se montre, et ce qu'on peut en supporter. Le mot *tajallī* (se manifester) donne la théophanie ; le grec *epiphaneia* donne l'épiphanie, apparition du divin dans le sensible.",
          ],
        },
        {
          b: "piege",
          titre: "l'existence en soi échappe aux preuves venues du monde",
          t: "Un lexique contemporain tire de cette distinction une remarque : une preuve ne peut aller que d'éléments du monde au monde ; l'existence en soi échapperait donc aux preuves *a posteriori*, et se connaîtrait par l'entendement seul. L'inférence est discutable : les arguments cosmologiques prétendent précisément passer du monde à ce qui le fonde (voir le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire »), et l'argument ontologique (Anselme, Descartes, Leibniz, Gödel) ne part pas du monde du tout. Le désaccord est réel ; l'argument de l'auteur n'est qu'une manière de le ranger.",
        },
        {
          b: "retenir",
          t: [
            "« Est » a au moins trois emplois : copule, existence, identité. Il faut les séparer.",
            "Aristote distingue quatre sens de l'être : par accident, par soi (catégories), comme vrai, en puissance et en acte.",
            "Étant (*ens*) et être (*esse*) : la différence ontologique de Heidegger reproche à la tradition de l'avoir oubliée.",
            "L'existence en soi et l'existence manifestée : une distinction qu'on retrouve sous des vocabulaires très différents, avec des thèses propres à chaque auteur.",
          ],
        },
      ],
    },
    // ---------------------------------------------------------------- 2
    {
      id: "essence-quiddite",
      titre: "Essence et quiddité",
      blocs: [
        {
          b: "h",
          t: "Deux questions avant toute définition",
        },
        {
          b: "p",
          t: "Aristote (*Seconds Analytiques*, II, 1-2) dit que le savant pose quatre questions : *hoti* (le fait : est-ce que cela est ?), *dioti* (le pourquoi), *ei esti* (si cela existe) et *ti esti* (ce que c'est). On retient surtout les deux du milieu : **l'existence d'abord, l'essence ensuite**. On ne peut chercher ce qu'est une chose si l'on ne sait pas d'abord qu'elle est ; mais on ne sait jamais complètement qu'une chose est sans en avoir quelque idée. Les latins disent *an sit* (si c'est) et *quid sit* (ce que c'est) ; la tradition arabe d'Avicenne les rend par *hal huwa* (« est-ce ? ») et *mā huwa* (« qu'est-ce ? »).",
        },
        {
          b: "ex",
          titre: "le lieu chez Rāzī",
          t: "Dans son traité sur le lieu, Fakhr al-Dīn al-Rāzī (m. 1210) applique la méthode : il se demande d'abord si le lieu existe (question traitée brièvement, au deuxième *faṣl*) puis ce qu'il est (aux troisième et quatrième). Il fait de même pour le temps, mais avec un long développement sur l'existence, que les sceptiques niaient. Voir les chapitres « Le lieu selon Rāzī : les théories et leur défense » et « L'existence du temps selon Rāzī : sceptiques et évidence » de la philosophie de la nature.",
        },
        {
          b: "rem",
          t: "Le vocabulaire moderne « existence/essence » vient surtout d'Avicenne (*wujūd* et *māhiyya*), non d'Aristote, qui distinguait deux questions plus qu'il ne distinguait deux choses. Un lexique contemporain (Alphonse) attribue à Aristote la distinction entre « exister » (existence en soi, non prédicable) et « être » (attributions quantifiables et qualifiables) : c'est plutôt une relecture moderne qu'un fait d'Aristote.",
        },
        { b: "h", t: "Essence, quiddité, ousia" },
        {
          b: "def",
          titre: "essence et quiddité",
          t: [
            "L'**essence** est ce qu'une chose est, ce sans quoi elle ne serait pas ce qu'elle est : l'essence de l'homme, c'est d'être un animal raisonnable, non d'être grand ou blond.",
            "La **quiddité** (*quidditas*, de *quid*, « quoi ») est l'essence considérée comme **réponse à la question « qu'est-ce que c'est ? »**. L'arabe a *māhiyya*, formé sur *mā huwa* (« qu'est-ce que c'est ? »). Dans la logique arabe classique, c'est ce que la **définition** (*ḥadd*) fait connaître (voir le chapitre « La définition » du manṭiq).",
          ],
        },
        {
          b: "piege",
          titre: "la quiddité n'individualise pas",
          t: "Un lexique contemporain (*Pour une métascience*) écrit que la quiddité « individualise un être en particulier ». C'est une confusion. La quiddité est **commune** à tous les individus de l'espèce : la quiddité de l'homme est la même en Socrate et en Platon. Ce qui individualise est autre chose : la matière (Thomas), l'haeccéité (*haecceitas*, « cetté-ité », Duns Scot), les accidents ou la désignation selon les écoles ; voir le chapitre « Identité, individuation, universaux, parties et touts ».",
        },
        {
          b: "p",
          t: "Avicenne est allé plus loin que ses prédécesseurs dans la considération de l'essence « en elle-même ». Dans la *Métaphysique* du *Shifāʾ* (livre V, chapitre 1), il écrit que la *chevalité* n'est que chevalité : l'essence « cheval », prise en elle seule, n'est ni universelle ni particulière, ni une ni multiple, ni existante ni inexistante ; elle est ce qu'elle est, et c'est seulement quand elle se trouve dans les choses qu'elle devient particulière, dans l'esprit qu'elle devient universelle. Les scolastiques latins rendent le mot par *equinitas*. Un autre lexique contemporain (*Pour une métascience*) en forme le mot « cabaléité » (du latin *caballus*, cheval) pour désigner ce qui demeure permanent d'un être, avant et après son acte, sous la variation de ses accidents.",
        },
        { b: "h", t: "Essence, substance, accident" },
        {
          b: "p",
          t: "Il faut distinguer trois notions voisines. L'**essence** (*ousia* au sens de « ce qu'est la chose ») répond à « qu'est-ce que c'est ? ». La **substance** est ce qui est sous-jacent aux changements (le sujet qui demeure) ; l'**accident** est ce qui peut changer sans que la chose cesse d'être ce qu'elle est (la couleur, la position). Chez Aristote, la substance première (cet homme) est ce qui n'est pas dit d'un sujet ni dans un sujet ; son essence, sa substance seconde. Un lexique contemporain (Alphonse) écrit en revanche que l'essence et la substance sont « unies, intemporelles, absolues, infinies », et que l'essence est le « déterminant ontologique de l'être » : c'est une thèse de l'auteur, qui diverge d'Aristote, car l'essence d'Aristote est définie par un genre et une différence, donc finie. On la signale comme telle. La doctrine de la substance et de l'accident est l'objet du chapitre « Substance, accident, matière et forme ».",
        },
        {
          b: "p",
          t: "Reste à situer les trois niveaux d'une chose, selon l'ordre d'Aristote : l'individu (cet homme-ci), l'espèce (l'homme) et le genre (l'animal). Le latin des juristes oppose l'*in specie* (en nature, dans sa propre forme : restituer *in specie*, c'est rendre la chose même) à l'*in genere* (dans le genre : rendre une chose du même genre). Le même lexique (*Pour une métascience*) détourne l'expression pour nommer l'individuation irréductible, hors de tout genre. La distinction utile à retenir est celle du **singulier** (cet homme), du **spécifique** (l'homme) et du **générique** (l'animal), qui est l'arbre de Porphyre (voir le chapitre « Les cinq universaux » du manṭiq).",
        },
        {
          b: "retenir",
          t: [
            "Deux questions, dans cet ordre : « est-ce ? » (*an sit*, *hal huwa*), puis « qu'est-ce ? » (*quid sit*, *mā huwa*).",
            "La quiddité (*māhiyya*) est l'essence commune qui répond à « qu'est-ce que c'est ? » ; elle n'individualise pas.",
            "Avicenne : l'essence en elle-même n'est ni universelle ni particulière (« la chevalité n'est que chevalité »).",
            "Essence, substance, accident : trois notions à ne pas confondre.",
          ],
        },
      ],
    },
    // ---------------------------------------------------------------- 3
    {
      id: "essence-existence",
      titre: "Existence et essence : Avicenne, Thomas, Rāzī et Sartre",
      blocs: [
        {
          b: "p",
          t: "Voici la question qui a le plus occupé la métaphysique médiévale : l'existence d'une chose est-elle **la même chose** que son essence, ou quelque chose de **différent** ? On l'appelle la distinction de l'essence et de l'existence (en arabe *māhiyya* et *wujūd*, en latin *essentia* et *esse* ou *existentia*). Elle a des conséquences immenses : sur la nature des créatures (ce qu'elles reçoivent de Dieu), sur celle de Dieu (en qui, dit-on, l'essence est l'existence), et sur la manière de penser l'homme.",
        },
        {
          b: "def",
          titre: "distinction de l'essence et de l'existence",
          t: "La thèse de la **distinction** (ou de l'addition, *ziyāda* en arabe) affirme que, pour tout être qui n'est pas Dieu, l'essence est pensable sans l'existence, et que l'existence s'y ajoute comme quelque chose qui lui est étranger. L'opposée, la thèse de l'**identité**, affirme que l'existence d'une chose n'est rien d'autre que cette chose même.",
        },
        { b: "h", t: "Avicenne" },
        {
          b: "p",
          t: "Ibn Sīnā (Avicenne, vers 980-1037) est le premier à faire de la distinction un principe de la métaphysique. L'argument est simple. Je peux saisir parfaitement ce qu'est un triangle, ou un homme, sans savoir s'il y en a un ; l'existence n'est donc pas comprise dans le contenu de l'essence, et si elle s'y ajoute, c'est comme une cause extérieure l'y fait venir. Dans la *Métaphysique* du *Shifāʾ* (*Ilāhiyyāt*, I-V), il déduit de là que tout être dont l'essence n'est pas son existence reçoit celle-ci d'ailleurs : c'est un **possible** (*mumkin*), qui a besoin d'une cause. Il n'y a de **nécessaire par soi** (*wājib al-wujūd*) qu'un être dont l'essence est son existence même. La distinction fonde donc la preuve d'Avicenne de l'existence de Dieu (voir le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire »).",
        },
        { b: "h", t: "Thomas d'Aquin" },
        {
          b: "p",
          t: "Thomas d'Aquin (1225-1274) reprend l'argument dans le *De ente et essentia* (chapitre 4) : on peut comprendre ce qu'est un homme ou un phénix sans savoir s'il existe dans la nature ; l'existence est donc autre chose que l'essence, à moins qu'il n'y ait un être dont la quiddité soit l'existence même. Il le dit de Dieu (*Somme théologique*, I, q. 3, a. 4) : en Dieu, l'essence et l'*esse* sont identiques ; en tout autre être, l'*esse* est l'« acte d'être » qui actualise une essence qui, sans lui, n'est que puissance. L'*esse* est ainsi l'acte de tous les actes, et le plus intime de toute chose.",
        },
        {
          b: "histoire",
          titre: "« Je suis celui qui est »",
          t: [
            "Thomas lit dans la réponse de Dieu à Moïse (Exode 3, 14) la confirmation que Dieu est l'*esse* même : *Ego sum qui sum* dans la Vulgate, *egō eimi ho ōn* (« je suis celui qui est ») dans la Septante. L'hébreu *ʾehyeh ʾasher ʾehyeh* est plus ouvert (« je suis qui je suis », ou « je serai qui je serai »), et les exégètes discutent la part de la métaphysique grecque dans la traduction. Un lexique contemporain (Alphonse) lit la formule comme un énoncé d'existence en soi, antérieure à toute prédication.",
            "La tradition islamique exprime l'idée par *wājib al-wujūd*, « nécessaire d'exister », qui n'est pas un nom révélé mais un terme de philosophes. Les théologiens l'emploient avec précaution, parce qu'il suppose la distinction d'Avicenne entre l'essence et l'existence que beaucoup d'entre eux refusent (voir plus bas).",
          ],
        },
        { b: "h", t: "Les écoles latines" },
        {
          b: "p",
          t: "La querelle a été vive au XIIIe siècle. Gilles de Rome (mort en 1316) soutient que l'essence et l'existence sont deux **choses** (*res*) réellement distinctes en toute créature. Henri de Gand (mort en 1293) parle d'une distinction « intentionnelle », intermédiaire. Duns Scot (vers 1266-1308) refuse la distinction réelle ; Suárez (1548-1617) la ramène à une distinction de raison fondée sur la chose. Le mot *existentia* (de *ex-sistere*, « se tenir hors de ») se répand dans ce débat ; il n'est pas le calque d'un terme grec unique, et le latin médiéval dit surtout *esse*. Un lexique contemporain (Alphonse) le dit « traduction d'un terme grec » : la formule est trop simple.",
        },
        { b: "h", t: "Dans le kalām : identité, addition, thubūt" },
        {
          b: "p",
          t: "Les mutakallimūn (théologiens du kalām) sont divisés. Pour beaucoup d'ashʿarites, dont Abū l-Ḥasan al-Ashʿarī (mort vers 935) lui-même, l'existence d'une chose est **cette chose même** (*wujūd al-shayʾ ʿaynuhu*) : il n'y a pas, en elle, deux éléments distincts. Cette thèse s'accorde avec leur refus qu'il y ait des « choses » non existantes (voir la section sur les essences incréées). Pour les falāsifa, au contraire, l'existence est ajoutée à l'essence des contingents. Rāzī défend la thèse de l'addition pour les êtres possibles, avec trois arguments classiques : on peut être certain qu'une chose existe en doutant de sa quiddité (donc les deux ne sont pas le même concept) ; l'existence est un concept **commun** à toutes les choses, tandis que leurs quiddités diffèrent, et elle ne peut donc être identique à chacune d'elles ; et on peut concevoir une essence sans savoir si elle existe, comme dans l'argument d'Avicenne. Sur l'Être nécessaire, la position de Rāzī est moins tranchée, et les commentateurs ultérieurs l'ont discutée.",
        },
        {
          b: "piege",
          titre: "addition dans la pensée, addition dans la chose",
          t: "« L'existence s'ajoute à l'essence » peut vouloir dire deux choses. Dans le premier sens, l'esprit distingue deux concepts, celui de l'essence et celui de l'existence, qui ne s'impliquent pas : c'est une distinction conceptuelle, que presque tous admettent. Dans le second sens, hors de l'esprit, il y aurait deux réalités, l'essence et l'existence, que Dieu unirait : c'est une distinction réelle, que beaucoup refusent parce qu'elle fait de l'existence une chose qui, à son tour, devrait exister (régression à l'infini). Mullā Ṣadrā (vers 1571-1640) préfère dire que l'existence seule est réelle et que l'essence n'est que sa limite mentale. Savoir quelle addition une thèse affirme est le premier travail du lecteur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avicenne", t: "L'essence est pensable sans l'existence ; l'existence s'ajoute aux possibles, et seul Dieu a une essence qui est son existence." },
            { titre: "Thomas d'Aquin", t: "L'*esse* est l'acte qui actualise l'essence ; distinction réelle en toute créature, identité en Dieu." },
            { titre: "Ashʿarites", t: "L'existence d'une chose est la chose même ; il n'y a pas de « chose » non existante." },
            { titre: "Rāzī", t: "Addition de l'existence aux possibles, par trois arguments (certitude d'existence sans connaissance de la quiddité, communauté de l'existence, concevabilité de l'essence seule)." },
            { titre: "Mullā Ṣadrā", t: "Primauté de l'existence : seule l'existence est réelle, l'essence est ce que l'esprit abstrait de ses limites." },
            { titre: "Sartre", t: "Renversement pour l'homme seul : son existence précède son essence (voir ci-dessous)." },
          ],
        },
        { b: "h", t: "La réplique de Sartre" },
        {
          b: "p",
          t: "La tradition classique tient l'essence pour antérieure à l'existence : Dieu conçoit ce qu'il va faire avant de le faire, comme l'artisan conçoit son coupe-papier avant de le fabriquer. Dans *L'existentialisme est un humanisme* (conférence de 1945, publiée en 1946), Jean-Paul Sartre (1905-1980) renverse la formule pour l'homme : **l'existence précède l'essence**. L'homme surgit dans le monde, puis se définit par ses actes ; il n'a pas d'essence donnée d'avance, parce qu'il n'y a pas de Dieu pour la concevoir, ni de « nature humaine » qui préexisterait à son existence. Heidegger avait déjà écrit que l'« essence » du *Dasein* réside dans son existence (*Être et Temps*, § 9).",
        },
        {
          b: "p",
          t: "On se trompe si l'on croit que Sartre nie la distinction d'Avicenne et de Thomas. Pour les choses fabriquées, il garde le schéma classique : le coupe-papier a une essence avant d'exister. Son objet est de dire que l'homme est l'exception. Il en tire une morale de la responsabilité : si je n'ai pas d'essence, je suis ce que je fais de moi, et chacun de mes choix engage l'image que je me donne de l'homme. Les critiques sont de deux sortes. Les uns (thomistes) répondent que l'homme a bien une essence, la nature rationnelle, et que la liberté s'exerce dans le cadre de cette nature. Les autres (Heidegger, *Lettre sur l'humanisme*, 1947) disent que Sartre n'a renversé qu'en apparence la métaphysique, puisqu'il garde l'opposition des deux termes et ne fait que les intervertir.",
        },
        {
          b: "ex",
          titre: "les trois lectures de « l'existence précède l'essence »",
          t: "(1) Lecture sartrienne : pour l'homme, l'existence vient d'abord et la liberté fabrique l'essence. (2) Lecture classique : pour toute créature, l'essence est conçue, puis l'existence donnée. (3) Lecture avicennienne : pour les possibles, l'essence est conçue sans l'existence, qui lui est donnée ; mais ce n'est pas une antériorité dans le temps, c'est une dépendance causale. Les trois sont compatibles sur un point : on ne peut tirer l'existence de l'essence par simple analyse (sauf en Dieu, pensent Avicenne et Thomas ; sauf nulle part, pense Kant).",
        },
        {
          b: "rem",
          t: "Le débat sur l'existence « précédant » l'essence rejoint la question du bien et du mal comme existence et non-existence (dernière section), où Avicenne dit que tout ce qui existe est bon en tant qu'il existe.",
        },
        {
          b: "retenir",
          t: [
            "Avicenne : l'essence est pensable sans l'existence ; seul l'Être nécessaire a une essence qui est son existence.",
            "Thomas : l'*esse* est l'acte d'être ; distinction réelle en toute créature, identité en Dieu.",
            "Kalām : de nombreux ashʿarites tiennent l'existence pour la chose même ; Rāzī défend l'addition pour les possibles.",
            "Sartre inverse la formule pour l'homme seul : l'existence précède l'essence ; il garde le schéma classique pour les artefacts.",
          ],
        },
      ],
    },
    // ---------------------------------------------------------------- 4
    {
      id: "neant",
      titre: "Le néant et l'anexistence",
      blocs: [
        {
          b: "p",
          t: "Qui dit être doit dire non-être. Mais « rien » est un mot qui piège la pensée : on le prend pour le nom d'une chose, et l'on se met à en parler comme d'un lieu, d'un fond, d'une force. La métaphysique du néant est d'abord un travail de désenvoûtement du langage.",
        },
        { b: "h", t: "Rien ne vient de rien" },
        {
          b: "p",
          t: "Parménide (début du Ve siècle av. J.-C.) pose que l'être est et que le non-être n'est pas : on ne peut ni le penser ni le dire. Lucrèce (*De rerum natura*, I) reprend l'adage *ex nihilo nihil fit* : rien ne naît de rien, et aucune chose ne peut venir à l'être sans une semence préalable. Un lexique contemporain (*Pour une métascience*) en tire une preuve que les choses finies viennent d'un « continuum infini d'existence ».",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p", "q → r"],
          conclusion: "r",
          legende: "Reconstruction de l'argument. $p$ : il y a des choses bornées. $q$ : elles viennent de quelque chose, car rien ne vient de rien. $r$ : ce quelque chose est un continuum infini d'existence. Le raisonnement est valide (deux *modus ponens* en chaîne) ; ses faiblesses sont ailleurs : le premier pas (de « rien ne vient de rien » à « quelque chose ») ne distingue pas cause matérielle et cause efficiente, et le second suppose sans le montrer que ce quelque chose doit être infini.",
        },
        {
          b: "p",
          t: "Cette prémisse est vraie d'un **fonds matériel** : on ne fait pas une statue sans matière. Elle ne dit rien de la **cause efficiente**, et c'est là que se joue la création *ex nihilo*. Aristote distingue quatre causes : la matière, la forme, l'agent (cause efficiente) et la fin. « Rien ne vient de rien » interdit une génération sans cause matérielle préexistante ; ce que la création *ex nihilo* affirme, c'est que Dieu produit les choses **sans** cause matérielle, par sa seule action. L'objection assimile à tort deux notions : dire que le monde ne vient pas d'une matière n'est pas dire qu'il vient *du* néant comme d'une source, ce qui serait en effet absurde. L'argument y voit une génération spontanée ; ce n'en est pas une : le néant n'est pas ce qui produit, il est seulement l'absence de ce à partir de quoi.",
        },
        {
          b: "p",
          t: "La même thèse, appliquée à l'élan de l'être, a donné à Leibniz sa grande question : pourquoi y a-t-il quelque chose plutôt que rien ? (*Principes de la nature et de la grâce*, 1714, § 7). Le Coran la pose aussi en termes de création du néant, quand il rappelle à Zacharie :",
        },
        {
          b: "p",
          t: "قَالَ كَذَٰلِكَ قَالَ رَبُّكَ هُوَ عَلَىَّ هَيِّنٌ وَقَدْ خَلَقْتُكَ مِن قَبْلُ وَلَمْ تَكُ شَيْـًٔا (Coran 19:9). Traduction : Il dit : « Ainsi en sera-t-il. Ton Seigneur dit : cela M'est aisé, et Je t'ai déjà créé auparavant, alors que tu n'étais rien. »",
        },
        {
          b: "p",
          t: "Le verset dit *lam taku shayʾan* : « tu n'étais rien (littéralement : aucune chose) ». Les ashʿarites s'en autorisent volontiers pour dire que le non-existant n'est pas une chose (voir la section sur le *thubūt* plus bas). Ce que le verset affirme est que celui qui n'existait pas a pourtant été créé ; la création précède l'existant et ne le suppose pas.",
        },
        {
          b: "h",
          t: "Ce que le néant n'est pas",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le néant n'est pas un lieu", t: "Un lexique contemporain définit le néant comme « le lieu de rien ». C'est un abus de langage : ce qui n'est rien n'a pas de lieu, et parler du « lieu de rien » revient à placer le néant dans l'espace." },
            { titre: "Le néant n'est pas l'opposé de quelque chose", t: "Il est l'opposé de tout, de l'univers entier. L'auteur veut dire que, à la différence du contraire d'une chose (le noir et le blanc partagent la couleur), le néant n'a rien en commun avec l'être." },
            { titre: "Le néant n'est pas un prédicat positif", t: "Dire « le néant néantit » (Heidegger, *Qu'est-ce que la métaphysique ?*, 1929) fait du néant le sujet d'un verbe. Carnap (1932) y voit la preuve que la métaphysique est un mésusage de la grammaire ; Bergson (*L'Évolution créatrice*, 1907) y voit une pseudo-idée, qui est celle de l'être plus la négation de cet être." },
            { titre: "Le néant dans la modalité", t: "Le lexique range le néant parmi les modalités, du côté de la contingence (ce qui pourrait ne pas être), le nécessaire étant ce qui ne peut pas ne pas être. L'identification est discutable, car ce qui est impossible n'est pas non plus ; voir le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
          ],
        },
        {
          b: "rem",
          t: "Le même lexique contient des égalités sur les nombres et l'infini (du type ∞ ± x = ∞) dont l'extraction du texte est illisible et qu'on ne peut donc vérifier ; la question de l'arithmétique de l'infini relève du chapitre « Lexique de la nature, du continu et de l'infini » de la philosophie de la nature. Le même passage oppose le néant à l'*Univers*, ensemble de tout le donné, en faisant du néant un prédicat privatif, d'une catégorie autre que celle de l'existence : l'idée est celle de la privation d'Aristote. Une expression grecque citée sans explication dans la source est omise ici faute de pouvoir la vérifier.",
        },
        { b: "h", t: "Néant méonal et néant oukonal" },
        {
          b: "p",
          t: "Le grec a deux négations. *Mē* nie sous condition, dans le souhait ou l'hypothèse ; *ou* nie le fait. Platon, dans le *Sophiste*, montre que le « non-être » n'est pas le contraire absolu de l'être mais l'**autre** (257b) : être non-grand n'est pas être rien. Serge Boulgakov (1871-1944), théologien orthodoxe russe (*Lumière sans déclin*, 1917), tire de la distinction deux notions de néant. Le **néant méonal** (*mē on*) est une négation relative : ce qui n'est pas encore, mais pourrait être ; potentialité, matière première, ce que Berdiaev et Platon nomment « non-être ». Le **néant oukonal** (*ouk on*) est la négation absolue : ce qui n'est en aucune façon.",
        },
        {
          b: "def",
          titre: "anexistence",
          t: "L'**anexistence** est, dans un lexique contemporain, la non-existence entendue comme catégoriellement autre que l'existence (un prédicat privatif), que l'auteur distingue de l'*inexistence* en s'appuyant sur la distinction de Boulgakov. Le lexique n'est pas assez clair pour qu'on puisse dire quel terme recouvre le néant méonal et lequel le néant oukonal ; on garde donc la distinction de Boulgakov, qui est nette. Il rapproche l'inexistence de l'inconscience du dormeur (une conscience non consciente) : c'est une analogie, non une définition.",
        },
        {
          b: "p",
          t: "Pour l'apologétique, la distinction est utile : la création *ex nihilo* (en arabe *khalq min ʿadam*, « création à partir de la non-existence ») suppose le néant **oukonal** : avant la création, il n'y avait pas de matière, pas de potentialité préalable, rien qui attende d'être. Si le néant était seulement méonal, le monde viendrait d'une matière éternelle, et Dieu ne serait qu'un artisan. Les falāsifa, qui admettent une matière première éternelle ou un monde éternel, tiennent le néant pour une privation ; le kalām, par le *ḥudūth* (« venue à l'être après n'avoir pas été »), tient que l'existence du monde est précédée d'un vrai néant. Voir le chapitre « Création du monde : ḥudūth et qidam » de la philosophie de la nature.",
        },
        {
          b: "piege",
          titre: "ʿadam n'est pas toujours le néant absolu",
          t: "Le mot arabe *ʿadam* recouvre plusieurs choses : la privation d'une perfection due (la cécité, *ʿadam* du voir chez un être fait pour voir), la non-existence d'un possible, le néant absolu. Les falāsifa distinguent le *ʿadam* privatif (qui suppose un sujet) du *ʿadam* absolu (qui ne suppose rien). Le chapitre « Substance, accident, matière et forme » reprend la notion de privation (*steresis*).",
        },
        { b: "h", t: "Avant et après l'existence" },
        {
          b: "p",
          t: "Un lexique contemporain distingue deux axes. Sur l'axe de l'expérience, un état *préexpérientiel* (avant l'expérience) et *postexpérientiel* (après). Sur l'axe de l'existence individuelle, un état *préexistentiel* (avant la naissance) et *postexistentiel* (après la mort). La question de la préexistence des âmes a une longue histoire : Platon, dans le *Phédon*, la lie à la réminiscence ; Origène (IIIe siècle) y voit une chute ; la tradition islamique lit dans un verset le serment des âmes (*mīthāq*) :",
        },
        { b: "p", t: "وَإِذْ أَخَذَ رَبُّكَ مِنۢ بَنِىٓ ءَادَمَ مِن ظُهُورِهِمْ ذُرِّيَّتَهُمْ وَأَشْهَدَهُمْ عَلَىٰٓ أَنفُسِهِمْ أَلَسْتُ بِرَبِّكُمْ قَالُوا۟ بَلَىٰ شَهِدْنَآ أَن تَقُولُوا۟ يَوْمَ ٱلْقِيَٰمَةِ إِنَّا كُنَّا عَنْ هَٰذَا غَٰفِلِينَ (Coran 7:172). Traduction : Et quand ton Seigneur tira des reins des fils d'Adam leur descendance et les fit témoigner contre eux-mêmes : « Ne suis-Je pas votre Seigneur ? » Ils dirent : « Si, nous en témoignons. » Cela, afin que vous ne disiez pas au jour de la Résurrection : « Nous n'y avons pas pris garde. »" },
        {
          b: "p",
          t: "Ce verset a été lu de deux manières : à la lettre, comme un épisode réel où Dieu fait témoigner les descendants d'Adam (lecture de nombreux exégètes) ; ou comme une représentation figurée de la nature innée (*fiṭra*) qui porte chaque être humain à reconnaître son Seigneur (certains commentateurs, dont al-Zamakhsharī). Le verset 76:1, lui, dit de l'homme qu'il y eut un temps où il n'était « rien de mentionnable » :",
        },
        { b: "p", t: "هَلْ أَتَىٰ عَلَى ٱلْإِنسَٰنِ حِينٌ مِّنَ ٱلدَّهْرِ لَمْ يَكُن شَيْـًٔا مَّذْكُورًا (Coran 76:1). Traduction : N'est-il pas venu pour l'homme un laps de temps pendant lequel il n'était rien de mentionnable ?" },
        {
          b: "p",
          t: "L'état d'après la mort (le *barzakh*, l'entre-deux) relève de la théologie (eschatologie) plus que de l'ontologie ; on s'en tient ici à l'idée que l'être de l'homme est précédé et suivi d'états que ces vocabulaires nomment sans les épuiser.",
        },
        {
          b: "p",
          t: "Pour finir sur le néant, le vocabulaire du devenir. Un lexique contemporain forge « prosister » (calque de l'allemand *entstehen*, naître, advenir) pour dire venir à l'être ; Hegel, dans la *Science de la logique* (1812-1816), fait du devenir (*Werden*) la synthèse de l'être et du néant, deux termes aussi vides l'un que l'autre qui passent l'un dans l'autre ; Héraclite en faisait le fond de tout. Le chapitre « Introduction à la métaphysique et son histoire » en traite.",
        },
        {
          b: "retenir",
          t: [
            "*Ex nihilo nihil fit* vaut pour la cause matérielle, non pour la cause efficiente ; la création *ex nihilo* n'est pas une génération spontanée.",
            "Néant méonal (*mē on*, relatif, potentialité) et néant oukonal (*ouk on*, absolu) : la création suppose le second.",
            "*ʿAdam* se dit de la privation, de la non-existence d'un possible et du néant absolu : à distinguer.",
            "Le néant n'est ni un lieu, ni une chose, ni un prédicat positif.",
          ],
        },
      ],
    },
    // ---------------------------------------------------------------- 5
    {
      id: "etres-de-raison",
      titre: "Êtres de raison et êtres mentaux",
      blocs: [
        {
          b: "p",
          t: "Tout ce dont on parle n'existe pas de la même manière. Un cheval existe hors de l'esprit ; le concept de cheval existe dans l'esprit ; « être le père de » n'existe ni comme un cheval ni comme un concept, et pourtant c'est quelque chose. Cette section pose les mots qui permettent de ranger ces cas, et rappelle ce qui est déjà dit ailleurs sur le site.",
        },
        {
          b: "def",
          titre: "être de raison (amr iʿtibārī)",
          t: [
            "Un **être de raison** (*ens rationis* en latin ; *amr iʿtibārī*, pluriel *umūr iʿtibāriyya*, en arabe) est un objet qui existe **par l'acte de l'esprit qui le considère**, sans exister de façon indépendante hors de lui. Il s'oppose à l'être réel, qui existe dans la réalité extérieure (*fī l-khārij*), et au néant, qui n'est ni dans les choses ni dans l'esprit.",
            "Les exemples classiques sont les relations (la paternité, l'antériorité), les négations et les privations, les universaux selon ceux qui en font des concepts, et les « attachements » (*taʿalluq*) de la volonté à un acte. Thomas d'Aquin et la scolastique appellent *secondes intentions* les concepts logiques (genre, espèce, sujet), qui sont des êtres de raison par excellence ; Suárez en fait le sujet d'une disputation entière (*Disputationes metaphysicae*, 1597, disputation 54).",
          ],
        },
        {
          b: "piege",
          titre: "être de raison n'est pas imaginaire",
          t: "Un être de raison n'est pas une fiction arbitraire : l'esprit le forme avec un **fondement dans la chose** (*cum fundamento in re*). Le rapport de paternité repose sur le fait que Zayd a engendré ʿAmr ; ce rapport n'est pas un troisième objet dans le monde, mais ce n'est pas une illusion non plus. Quant à la chimère (un être composé de parties incompatibles), elle n'a pas de fondement : on la range souvent à part, comme être de raison *sans* fondement.",
        },
        { b: "h", t: "Existence mentale et existence d'ombre" },
        {
          b: "p",
          t: "Les falāsifa affirment l'existence **mentale** (*wujūd dhihnī*) : quand je pense à une chose, sa forme est dans mon esprit comme dans un sujet. Leur argument classique est l'objet non existant : je pense au phénix, et je juge de lui (« il est un oiseau »), donc quelque chose est devant l'esprit ; et ce quelque chose n'est ni le phénix extérieur (il n'y en a pas) ni rien. Les adversaires répondent que penser n'est pas recevoir une forme, mais entretenir une relation (*iḍāfa*) avec ce qu'on pense ; Rāzī penche, dans plusieurs textes, pour cette lecture relationnelle. Le XIXe siècle a retrouvé la question avec Brentano (*Psychologie du point de vue empirique*, 1874), pour qui l'état mental contient intentionnellement son objet (« inexistence intentionnelle »).",
        },
        {
          b: "rem",
          t: "La logique « Vérifacteurs : ce qui rend vrai » traite déjà du **nafs al-amr** (la chose telle qu'elle est en elle-même) et de l'existence mentale, primaire et d'ombre, du point de vue de la **vérité** : voir son chapitre « Le vrai et le réel dans la tradition islamique ». On n'en refait pas l'exposé ; on garde ici le point de vue de l'ontologie : quelle sorte d'être a ce qui n'existe que dans l'esprit.",
        },
        { b: "h", t: "Les quatre domaines de l'être" },
        {
          b: "p",
          t: "Une carte, qu'on rapporte à la tradition qui traite de l'inconnu absolu, distingue les êtres mentaux selon leur rapport au nafs al-amr. Les êtres **essentiels** (« quatre est pair ») sont ceux que l'esprit trouve, et non qu'il pose. Les êtres **suppositifs** (obtenus par supposition) se divisent entre ceux qui sont **non fictifs**, c'est-à-dire des suppositions conformes à ce que la chose peut être (« deux points immobiles sur une sphère qui tourne »), et ceux qui sont **fictifs** (« cinq est pair », « l'inconnu absolu »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'extérieur", t: "Hors de l'esprit : cette table, ce cheval. Il est dans le nafs al-amr." },
            { titre: "2. Le mental essentiel", t: "« Quatre est pair » : l'esprit le trouve, il ne l'invente pas. Dans le nafs al-amr." },
            { titre: "3. Le mental suppositif non fictif", t: "Une supposition qui décrit un possible de la chose : « deux points immobiles sur une sphère qui tourne ». Dans le nafs al-amr." },
            { titre: "4. Le mental suppositif fictif", t: "Une supposition contraire à ce que la chose est : « cinq est pair », « l'inconnu absolu ». Hors du nafs al-amr." },
          ],
        },
        {
          b: "p",
          t: "La contrepartie du suppositif est l'essentiel (« quatre est pair » contre « cinq est pair »), et celle du mental est l'externe. Ces symétries montrent que l'ontologie des êtres mentaux n'est pas homogène : tous existent dans l'esprit, mais seuls les trois premiers domaines sont tenus pour réels. Le chapitre « Paradoxes de la connaissance » de la logique « Paradoxes et vérité » applique cette carte à l'inconnu absolu.",
        },
        { b: "h", t: "Un être de raison peut-il se passer de cause ?" },
        {
          b: "p",
          t: "Al-Ījī (mort en 1355) défend la liberté de la volonté divine contre le *jabr* (contrainte) : Dieu veut un acte plutôt qu'un autre sans motif qui le détermine. L'objection : un possible n'existe que par une cause qui le fait préférer à son contraire ; une volonté qui se porte sur un côté sans cause ruinerait la preuve de l'existence de Dieu par le principe de causalité. Le commentateur al-Siyālkūtī (XVIIe siècle) répond que ce principe vaut pour les **possibles existants**, non pour les êtres de raison ; or l'attachement (*taʿalluq*) de la volonté à un acte est un être de raison. La volonté peut donc s'attacher à un côté sans cause, sans que le principe soit atteint. L'auteur de l'étude précise que la réponse attribuée à Ṣadr al-Sharīʿa n'est pas retrouvée dans ses œuvres. Le débat complet est traité aux chapitres « Al-Ījī : la raison ne fonde pas la valeur » de la philosophie morale et « Al-Ījī : kasb, motif et responsabilité » de la philosophie de la nature.",
        },
        {
          b: "retenir",
          t: [
            "Un être de raison existe par l'acte de l'esprit qui le considère, avec un fondement dans la chose.",
            "Exemples : relations, négations, universaux (selon certains), attachement de la volonté.",
            "Les falāsifa affirment l'existence mentale ; Rāzī penche pour une lecture relationnelle de la connaissance.",
            "Quatre domaines : extérieur, mental essentiel, suppositif non fictif (tous dans le nafs al-amr), suppositif fictif (hors).",
            "Le principe de causalité vaut pour les possibles existants, non pour les êtres de raison (réponse d'al-Siyālkūtī).",
          ],
        },
      ],
    },
    // ---------------------------------------------------------------- 6
    {
      id: "essences-increees",
      titre: "Essences incréées et entités immuables",
      blocs: [
        {
          b: "p",
          t: "Si l'on distingue l'essence de l'existence (section 3), une question suit aussitôt : que fait Dieu quand il crée ? Donne-t-il l'essence, ou seulement l'existence à une essence qui est déjà ce qu'elle est ? Le triangle a trois côtés : est-ce Dieu qui l'a voulu ? Avant la création, y avait-il quelque chose ? Cette section expose la réponse des « essences incréées », avec ses défenseurs et ses critiques.",
        },
        {
          b: "def",
          titre: "falsafa et kalām",
          t: "La **falsafa** est la philosophie de tradition grecque en terre d'islam (al-Fārābī, Avicenne) ; ses représentants sont les **falāsifa**. Le **kalām** est la théologie dialectique de l'islam (écoles ashʿarite, muʿtazilite, māturīdite) ; ses représentants sont les **mutakallimūn**. Rāzī est un mutakallim qui discute la falsafa de l'intérieur ; on le dit parfois « avicennisant » parce qu'il en reprend les outils.",
        },
        { b: "h", t: "Le thubūt muʿtazilite : le non-existant est-il une chose ?" },
        {
          b: "p",
          t: "Pour des muʿtazilites, dont l'école de Bassora (Abū ʿAlī al-Jubbāʾī, Abū Hāshim, ʿAbd al-Jabbār) et, sous une autre forme, celle de Bagdad (al-Khayyāṭ), **le non-existant possible est une chose** (*shayʾ*) : il a un **thubūt** (« fixité », « être établi »), distinct de l'existence (*wujūd*). Dieu ne lui donne pas son essence ; il lui donne l'existence. Leur argument est que l'on connaît, désire et décide à propos de choses qui n'existent pas encore, et qu'il faut bien que quelque chose soit l'objet de ces actes. Ils s'appuient sur le Coran, qui appelle « chose » ce qui n'est pas encore advenu (22:1, l'heure est une « chose énorme » avant d'arriver ; 18:23, « ne dis pas d'une chose : je le ferai demain »).",
        },
        {
          b: "p",
          t: "Les ashʿarites, et avec eux Rāzī, refusent : **« chose » signifie « existant »**, et le non-existant n'est rien. Ils invoquent notamment les versets où Dieu dit à l'homme qu'il n'était « rien » avant de le créer (19:9, 76:1, cités plus haut). S'il y avait des essences non existantes, il y aurait quelque chose qui n'aurait pas été créé, et la toute-puissance de Dieu serait limitée. Les muʿtazilites répondent que Dieu ne crée pas l'essence parce que l'essence n'est pas un effet : ce serait l'effet de rien, et elle est ce qu'elle est par soi.",
        },
        { b: "h", t: "La thèse des essences non créées" },
        {
          b: "p",
          t: "La thèse que les essences (*māhiyyāt*) ne sont pas créées (*ghayr majʿūla*) est partagée par de nombreux philosophes et théologiens. Elle repose sur un argument simple.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Argument des essences incréées. $p$ : l'essence d'une chose est ce qui est conçu indépendamment de son existence, et ce qui est « fait » par l'agent est l'existence de l'essence, non l'essence (on ne fait pas qu'un triangle ait trois côtés). $q$ : donc les essences ne sont pas créées. La forme est un *modus ponens* ; la force est dans la prémisse.",
        },
        {
          b: "p",
          t: "Cette thèse sauve la **nécessité des vérités mathématiques et conceptuelles** : si Dieu avait créé l'essence du triangle, il aurait pu faire que ses angles ne valent pas deux droits, et les mathématiques seraient volontaires. Elle est en tension avec la thèse que Dieu est le seul créateur de toute chose. Les solutions sont de plusieurs types. Descartes, dans ses lettres à Mersenne (1630), affirme que Dieu a créé même les vérités éternelles ; Leibniz (*Monadologie*, § 43-46) soutient au contraire qu'elles résident dans l'entendement divin et ne dépendent pas de sa volonté. Les ashʿarites tiennent que ces vérités ne sont pas des choses à créer : l'impossible n'est rien, et ce que Dieu crée est toujours un existant ; que le triangle créé ait trois côtés découle de ce qu'il est. Les soufis et les philosophes d'esprit akbarien font des essences des **idées dans la science divine**.",
        },
        { b: "h", t: "Les entités immuables" },
        {
          b: "def",
          titre: "entités immuables (al-aʿyān al-thābita)",
          t: [
            "Dans la tradition d'Ibn ʿArabī (1165-1240) et de son disciple Ṣadr al-Dīn al-Qūnawī (1207-1274), les **entités immuables** sont les essences des choses telles qu'elles sont dans la science éternelle de Dieu, antérieurement à leur existence extérieure. Elles ne sont pas créées, mais **connues**. Leurs **dispositions** (*istiʿdādāt*) déterminent ce que Dieu leur donne en existence : Dieu donne à chaque entité ce qu'elle demande par son état même.",
            "al-Jurjānī (1339-1413), dans les *Taʿrīfāt*, et al-Kafawī (m. 1094/1683), dans les *Kulliyyāt*, en donnent des définitions de manuel. Chez Bahāʾ al-Dīn Zāde, théologien ottoman du XVIe siècle, ce plan s'identifie à « la science de Dieu des choses ».",
          ],
        },
        {
          b: "p",
          t: "Deux niveaux se distinguent : le **nafs al-amr** (les essences et leurs rapports, indépendamment de toute pensée) et la **présence des entités immuables** (*ḥaḍrat al-aʿyān al-thābita*, la science divine de ces essences). Le second plan suit le premier : la science divine est le lieu où les essences sont, pour ainsi dire, déposées. Le nafs al-amr est traité dans la logique « Vérifacteurs : ce qui rend vrai » (chapitre « Le vrai et le réel dans la tradition islamique ») ; on retient ici seulement qu'il y a un étage, celui de la science de Dieu, qui lui correspond.",
        },
        {
          b: "p",
          t: "L'enjeu apologétique est celui de la **liberté** et de la **justice** : si les entités ont des dispositions, Dieu ne fait que leur donner ce qu'elles demandent, et l'homme est responsable de ce qu'il est en son essence ; la doctrine devient une manière de nier la contrainte (*jabr*). Elle a été discutée par les théologiens ottomans (chapitre « Contrainte et choix : positions et débats ottomans » de la philosophie de la nature) .",
        },
        { b: "h", t: "Le dilemme d'al-Kawtharī" },
        {
          b: "p",
          t: "Muḥammad Zāhid al-Kawtharī (1879-1952), dans ses annotations au *Kitāb al-Lumʿa*, attaque la thèse des essences incréées dotées de dispositions par un dilemme sur le mot « incréé ».",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "Le dilemme d'al-Kawtharī. $p$ : « incréées » veut dire éternelles en elles-mêmes. $q$ : « incréées » veut dire seulement connues de Dieu avant de recevoir l'existence extérieure. $r$ : il y a plusieurs éternels, ce qui atteint l'unicité divine (*tawḥīd*). $s$ : les essences n'ont pas d'existence propre capable de porter des dispositions, et le mot « disposition » perd son sens. La conclusion est un dilemme constructif ; elle dit que la doctrine ne peut fonder le choix sans une conséquence inacceptable.",
        },
        {
          b: "p",
          t: "Al-Kawtharī résume l'effet avec un proverbe arabe : *al-mustajīr min al-ramḍāʾ bi-l-nār*, fuir la chaleur brûlante pour se jeter dans le feu. Expliquer la négation de la contrainte par les essences revient à échapper à un mal par un pire. Une réplique possible des défenseurs porte sur la seconde branche (**q** entraîne **s**) : une essence connue peut avoir un statut ontologique sans être existante (c'est ce que le *thubūt* voulait dire), et les dispositions seraient alors celles de ce statut ; mais elle reste fragile, car elle suppose ce que les ashʿarites refusent, qu'il y ait quelque chose de non-existant qui ait des propriétés.",
        },
        {
          b: "retenir",
          t: [
            "Thubūt (muʿtazilites) : le non-existant possible est une chose ; Dieu lui donne l'existence, non l'essence.",
            "Ashʿarites et Rāzī : « chose » veut dire « existant » ; le non-existant n'est rien.",
            "Entités immuables (Ibn ʿArabī, al-Qūnawī) : essences dans la science éternelle de Dieu, non créées, dotées de dispositions.",
            "Dilemme d'al-Kawtharī : éternelles (donc plusieurs éternels) ou seulement connues (donc rien qui porte des dispositions).",
            "Enjeu : la nécessité des vérités mathématiques contre l'unicité du créateur, et la liberté contre la contrainte.",
          ],
        },
      ],
    },
    // ---------------------------------------------------------------- 7
    {
      id: "ontologie-vocabulaire",
      titre: "Ontologie, ontique, ontologique et le vocabulaire de l'être",
      blocs: [
        {
          b: "def",
          titre: "ontologie",
          t: [
            "L'**ontologie** est la branche de la métaphysique qui étudie l'être en tant qu'être. Aristote en trace le programme (*Métaphysique*, Γ 1) : il y a une science qui considère l'étant en tant qu'étant (*to on hēi on*) et ce qui lui appartient par soi. Le mot lui-même est tardif : *ontologia* apparaît au début du XVIIe siècle (Lorhard, 1606 ; Goclenius, 1613) et Christian Wolff le fixe dans *Philosophia prima sive ontologia* (1730).",
            "Est **ontique** ce qui concerne un étant particulier ; est **ontologique** ce qui concerne l'être des étants (Heidegger, *Être et Temps*, 1927). « Cet homme existe » est un énoncé ontique ; « l'être de l'homme est le souci » est ontologique.",
          ],
        },
        {
          b: "p",
          t: "Un lexique contemporain (*Pour une métascience*) suit cette distinction et y ajoute celle du principe de génération et du principe de transformation. Il recommande aussi d'écrire *onto-logique* (avec trait d'union) pour ce qui relève de la logique de l'être, par différence avec *ontologique*, qui relève de la discipline. Il définit en outre la métaphysique comme la recherche de la raison d'agir d'un être sur une chose, conçue comme une **existence aphénoménique** (non apparaissante), complément de la phénoménologie du physique, qui impose de reconnaître et de construire une ontologie. On y retrouve la distinction de Kant entre le **phénomène** (ce qui nous apparaît) et le **noumène** (la chose pensée, hors de l'apparaître).",
        },
        { b: "h", t: "Entité, être, chose" },
        {
          b: "p",
          t: "Le mot **entité** (*entitas*, de *ens*) désigne ce qui a le caractère d'être. Le lexique cité distingue l'**entité** (abstraction de classification : un fleuve, une montagne, un atome), l'**être** (individué par une essence) et la **chose** (organisée sur un substrat, sans essence propre). C'est une proposition d'auteur : elle n'est pas un usage reçu. Deux repères aident à situer le mot. Le **critère de Quine** (« être, c'est être la valeur d'une variable », *De ce qui est*, 1948) dit à quelles entités une théorie s'engage ; le chapitre « Débats et critiques » de la logique « Vérifacteurs : ce qui rend vrai » en traite. Le **rasoir d'Ockham** recommande de ne pas multiplier les entités sans nécessité ; la formule *entia non sunt multiplicanda praeter necessitatem* n'est pas d'Ockham mot pour mot, mais résume sa pratique.",
        },
        { b: "h", t: "Ousia, essentia, hypostasis, existentia" },
        {
          b: "p",
          t: "Le vocabulaire latin de l'être traduit le grec avec des flottements qui expliquent bien des malentendus. *Ousia* (de *einai*, être) est rendu par *essentia* (forme attestée chez Sénèque) ou, plus rarement, par *substantia* ; *hypostasis* (« ce qui se tient dessous ») par *substantia* ou par *subsistentia*. Boèce, dans le *Contre Eutychès et Nestorius* (début du VIe siècle), établit une table : *ousia* est l'*essentia*, *ousiōsis* la *subsistentia*, *hypostasis* la *substantia*, *prosōpon* la *persona*. Le terme *ousiōsis*, rare, est le seul de la liste qu'on ne rencontre guère hors de ce texte. La controverse trinitaire a fixé les usages : Nicée (325) emploie *homoousios*, « de même *ousia* » ; les Cappadociens (IVe siècle) disent une *ousia* et trois *hypostases* ; Tertullien (vers 200) disait *una substantia, tres personae*. La doctrine de la substance et de l'hypostase est l'objet du chapitre « Substance, accident, matière et forme » ; on n'en retient ici que le lexique.",
        },
        {
          b: "p",
          t: "Un lexique contemporain y lit un « double flux de l'*essentia* à l'*ousia* » pour montrer l'individué dans la rencontre du perçu de l'*hypostasis* depuis la *substantia*. C'est une interprétation propre à l'auteur, qu'on ne retrouve pas dans la tradition.",
        },
        { b: "h", t: "Un lexique en miroir : les néologismes d'un auteur" },
        {
          b: "p",
          t: "Le créateur du site a fourni deux lexiques contemporains qui forgent des termes propres. On les range ici en les identifiant comme tels, avec leur sens déclaré et ce qu'on peut en dire. Aucun n'appartient à la langue philosophique reçue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Antésistence", t: "Le continuum intemporel et non spatial, source et fin de l'existence existante et de l'existence non existante. On peut la rapprocher, de loin, de l'Un de Plotin, source et fin de tout ; ce n'est pas un terme d'école." },
            { titre: "Ex-sistentialité", t: "L'auteur isole *ex* et *sistere* (« se tenir ») pour dire qu'exister, c'est se tenir hors de. L'étymologie est exacte (*ex-sistere*) ; Heidegger écrit de même *Ek-sistenz* pour le mode d'être de l'homme, qui se tient hors de soi dans l'ouverture de l'être." },
            { titre: "Patence et latence", t: "Le patent (*patens*) est ce qui est ouvert, manifeste ; le latent (*latens*) ce qui est caché. La distinction est celle de l'être manifesté et de l'être en soi de la première section." },
            { titre: "Estance et étances", t: "Formations sur l'*esse* latin et sur le participe (*entia*), qui paraissent recouvrir l'être et les étants ; elles ne sont pas des termes de la tradition." },
            { titre: "Impermanence", t: "Ce qui ne dure pas toujours, entre une origine et une fin. À rapprocher de l'*anitya* bouddhique et du héraclitéisme ; dans le kalām, l'argument du *ḥudūth* en tire que tout ce qui change est temporel, donc commencé, donc causé (chapitre « Création du monde : ḥudūth et qidam » de la philosophie de la nature). Le même lexique parle d'éphémérité, voir « Éphémérité des accidents » dans « Substance, accident, matière et forme »." },
            { titre: "Manence", t: "Néologisme pour l'existence transitoire dans le continuum spatio-temporel. L'auteur en fait venir le mot de la racine *man-*, mais cette racine (*manere*, demeurer) donne en réalité *permanent*, *immanent*, *rémanent*. Il en tire que la cause immanente précède la série des causes cosmiques sans en faire partie ; comparer avec le premier moteur d'Aristote et avec l'argument cosmologique (chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire »)." },
            { titre: "Parontologie", t: "Terme pour la nature ontique des essences, par différence avec l'essentialisation en cours dans l'être." },
            { titre: "Éons et émergence", t: "L'éon (grec *aiōn*) est une durée de vie ou un âge ; chez les gnostiques, une émanation divine. L'émergence désigne, en philosophie de l'esprit, la naissance d'une propriété nouvelle à partir d'un niveau inférieur." },
          ],
        },
        {
          b: "p",
          t: "Trois locutions latines sont employées dans le même lexique avec un sens particulier, et il faut les corriger. *In extenso* signifie en latin « en entier, sans abréger » ; le sens d'« ensemblement holistique » est propre à l'auteur. *In novo* n'est pas du latin classique avec ce sens ; on dit *de novo* (« à nouveau, dès le début ») ; l'auteur désigne par là un dessein avorté dont le résultat advient comme s'il n'avait pas existé, ce que le droit romain nomme la caducité. L'expression *in specie* a été traitée plus haut.",
        },
        {
          b: "retenir",
          t: [
            "Ontologie : science de l'étant en tant qu'étant (Aristote), mot du XVIIe siècle ; ontique : concerne un étant ; ontologique : concerne l'être (Heidegger).",
            "Ousia, essentia, hypostasis, substantia, subsistentia : la table de Boèce, et la controverse trinitaire.",
            "Les néologismes d'un auteur (antésistence, manence, parontologie…) sont des propositions de vocabulaire, non des termes d'école.",
          ],
        },
      ],
    },
    // ---------------------------------------------------------------- 8
    {
      id: "bien-existence",
      titre: "Le bien comme existence",
      blocs: [
        {
          b: "p",
          t: "Une des plus anciennes équations de la métaphysique relie l'être au bien : ce qui est est bon en tant qu'il est, et le mal n'est qu'un manque d'être. Platon fait du Bien la source de l'être de ce qui est (*République* VI, 509b) ; Augustin (*Confessions*, VII ; *Enchiridion*) tire que le mal n'est pas une nature mais la privation d'un bien (*privatio boni*). Les scolastiques disent que l'étant et le bien « se convertissent » (*ens et bonum convertuntur*, Thomas d'Aquin, *Somme théologique*, I, q. 5, a. 1) : ils ont la même extension, ne différant que par la raison (le bien dit l'étant en tant que désirable).",
        },
        {
          b: "p",
          t: "Avicenne reprend la thèse dans la *Métaphysique* du *Shifāʾ*, au traité de la providence : le bien est l'existence et la perfection d'existence, le mal est la non-existence, ou l'absence de ce que la chose devrait avoir. Cette thèse résout le problème du mal : Dieu, créateur de l'existence, ne crée pas de mal, puisque le mal n'est pas une chose. Elle sert à l'apologétique : si le mal est privation, il n'y a pas de principe du mal à côté du Dieu unique, comme le voulaient les dualistes manichéens.",
        },
        {
          b: "def",
          titre: "la thèse « le bien est l'existence, le mal la non-existence »",
          t: "L'idée est que *bien* et *existence* désignent la même chose vue sous deux angles (le bien est l'être en tant que perfectionné), que *mal* désigne l'absence d'une perfection, et que le meurtre le montre : le mal n'est pas l'agent, ni l'arme qui nuit, ni le membre blessable, mais le départ de la vie, une négation. Le chapitre sur l'éthique de Rāzī (« Rāzī : plaisir, douleur et pessimisme » de la philosophie morale) traite de la nature du plaisir et de la douleur, qui est le cadre où Rāzī discute cette thèse ; on ne retient ici que ses **arguments métaphysiques**.",
        },
        { b: "h", t: "Les trois critiques de Rāzī" },
        {
          b: "p",
          t: "Fakhr al-Dīn al-Rāzī conteste l'équation, dans le *Mulakhkhaṣ* et dans son commentaire des *Ishārāt* d'Avicenne (*Sharḥ al-Ishārāt*). Il avance trois objections.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Une prémisse admise, non démontrée", t: "« Le bien est l'existence, le mal est la non-existence » est une prémisse **généralement admise** (*mashhūra maqbūla*), c'est-à-dire dialectique : on la croit, mais personne ne l'a démontrée. Les philosophes s'en tiennent à l'exemple du meurtre. Or un exemple ne suffit pas à établir une prémisse scientifique (*burhānī*) : la thèse n'est donc pas établie. Cela se rattache à la théorie des cinq arts du manṭiq (chapitre « Les cinq arts ») et à la faiblesse de l'induction incomplète." },
            { titre: "2. Un sujet qu'on n'a pas défini", t: "Dans « le bien est l'existence », si *existence* est un prédicat, il faut avoir conçu le sujet *bien* pour pouvoir juger. Or Avicenne ne définit ni le bien ni le mal. Ou bien la phrase explique le mot (définition nominale, circulaire ou arbitraire), ou bien c'est un jugement (*taṣdīq*) qui suppose le concept du sujet (*taṣawwur*) : et ce concept n'est pas donné. Voir le chapitre « Concept et jugement » du manṭiq." },
            { titre: "3. L'argument du sens ordinaire", t: "Dans l'usage commun, le mal (*sharr*) signifie « la douleur et ce qui y mène ». Or la douleur est connue comme réelle : même ceux qui nient la réalité du plaisir ne nient pas celle de la douleur. Donc le mal, au sens commun, est réel, et l'équation « mal = non-être » est fausse pour ce sens. Le bien, lui, peut désigner l'absence de douleur ou le plaisir." },
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Troisième critique, en schéma. $p$ : dans l'usage commun, le mal est la douleur et ce qui y conduit, et la douleur est réelle. $q$ : le mal, au sens commun, est réel, donc non-être au sens de néant. La forme est un *modus ponens* appuyé sur une prémisse sémantique (le sens du mot dans l'usage).",
        },
        {
          b: "p",
          t: "Que reste-t-il de la thèse ? Une réponse avicennienne possible (qu'on ne prête pas à Rāzī) distingue le mal **par soi** (le défaut d'être) et le mal **par accident** (la douleur est ressentie comme mauvaise parce qu'elle prive d'un état de santé). Elle laisse intacte la critique de l'usage commun, sauf à tenir ce dernier pour confus. La discussion éclaire un point de méthode : une thèse métaphysique ne peut se justifier ni par la seule autorité de l'école, ni par un seul exemple ; elle doit être démontrée ou être traitée comme une opinion reçue. Pour la théologie, l'enjeu est la justice divine et l'existence du mal (voir le chapitre « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » de la philosophie morale).",
        },
        {
          b: "retenir",
          t: [
            "Platon, Augustin, Thomas, Avicenne : le bien est l'être, le mal est privation d'être.",
            "Rāzī : prémisse seulement admise (mashhūra), exemple insuffisant ; sujet « bien » non défini ; au sens commun, le mal est la douleur, qui est réelle.",
            "La thèse sert à nier un principe du mal rival du Dieu unique ; sa fragilité tient à l'argument du sens ordinaire.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["sens-etre"], type: "qcm",
      question: "Dans la phrase « Il y a des roses », que fait le verbe être ?",
      options: [
        o("Il affirme que quelque chose existe (emploi existentiel).", "« Il y a » pose l'existence de roses ; aucune qualité n'est attribuée.", true),
        o("Il relie un sujet à un prédicat (copule).", "La copule relie un sujet à un prédicat, comme dans « la rose est rouge » : ici rien n'est attribué."),
        o("Il pose que deux noms désignent la même chose (identité).", "L'identité serait « Cicéron est Tullius » : il n'y a ici qu'un seul terme."),
        o("Il n'a pas de rôle logique.", "Il en a un : il porte l'affirmation d'existence."),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["sens-etre"], type: "vraifaux",
      affirmation: "Dans « Cicéron est Tullius », le verbe être attribue une qualité à Cicéron.",
      juste: false,
      pourquoi: "C'est un emploi d'identité : les deux noms désignent le même homme. Aucune qualité n'est attribuée ; ce serait le cas dans « Cicéron est éloquent ».",
    },
    {
      id: "e3", niveau: 1, notions: ["questions"], type: "qcm",
      question: "Dans la méthode d'Aristote et d'Avicenne, quelle question vient d'abord à propos du lieu ou du temps ?",
      options: [
        o("Le lieu existe-t-il ? (*an sit*, *hal huwa*)", "On ne peut chercher ce qu'est une chose sans savoir d'abord qu'elle est.", true),
        o("Qu'est-ce que le lieu ? (*quid sit*, *mā huwa*)", "Cette question vient en second, après celle de l'existence."),
        o("Le lieu est-il bon ?", "La valeur n'est pas l'une des deux premières questions."),
        o("Qui a inventé le mot « lieu » ?", "C'est une question d'histoire des mots, non de méthode."),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["essence"], type: "vraifaux",
      affirmation: "La quiddité d'un être est ce qui l'individualise, ce qui le distingue des autres de son espèce.",
      juste: false,
      pourquoi: "La quiddité est l'essence commune à tous les individus de l'espèce : celle de l'homme est la même en Socrate et en Platon. L'individuation vient d'autre chose (matière, haeccéité).",
    },
    {
      id: "e5", niveau: 1, notions: ["distinction"], type: "qcm",
      question: "Qui fait de la distinction de l'essence et de l'existence (*māhiyya* et *wujūd*) un principe de la métaphysique ?",
      options: [
        o("Ibn Sīnā (Avicenne)", "Il déduit de l'essence pensable sans existence la notion de possible et celle d'Être nécessaire.", true),
        o("Parménide", "Parménide pose l'unité de l'être, non cette distinction."),
        o("Sartre", "Sartre l'inverse pour l'homme seul, mais ne l'invente pas."),
        o("Boulgakov", "Il distingue deux sortes de néant, non l'essence et l'existence."),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["sartre"], type: "vraifaux",
      affirmation: "Pour Sartre, l'essence de l'homme est donnée avant son existence.",
      juste: false,
      pourquoi: "C'est l'inverse : pour l'homme, l'existence précède l'essence ; il surgit, puis se définit par ses actes.",
    },
    {
      id: "e7", niveau: 1, notions: ["neant"], type: "qcm",
      question: "Que veut dire l'adage *ex nihilo nihil fit* ?",
      options: [
        o("Rien ne naît de rien.", "C'est le sens littéral : toute génération suppose quelque chose de préalable.", true),
        o("Tout vient du néant.", "C'est le contraire de l'adage."),
        o("Le néant produit toutes choses.", "L'adage refuse justement que le néant produise quoi que ce soit."),
        o("Le néant n'existe pas.", "Cela se dit autrement ; l'adage porte sur la génération."),
      ],
    },
    {
      id: "e8", niveau: 1, notions: ["raison"], type: "vraifaux",
      affirmation: "Un être de raison est une fiction arbitraire, sans aucun fondement dans la chose.",
      juste: false,
      pourquoi: "L'esprit forme un être de raison avec un fondement dans la chose : la paternité repose sur le fait que Zayd a engendré ʿAmr. Seule la chimère est sans fondement.",
    },
    {
      id: "e9", niveau: 1, notions: ["ontologie"], type: "qcm",
      question: "« Cet homme existe » est un énoncé :",
      options: [
        o("ontique", "Il concerne un étant particulier.", true),
        o("ontologique", "Un énoncé ontologique concerne l'être des étants en général."),
        o("de pure copule", "Il affirme l'existence, il ne relie pas un prédicat."),
        o("d'identité", "Il ne pose pas l'identité de deux noms."),
      ],
    },
    {
      id: "e10", niveau: 1, notions: ["thubut"], type: "vraifaux",
      affirmation: "Pour les ashʿarites, le non-existant possible est une chose.",
      juste: false,
      pourquoi: "C'est la thèse muʿtazilite du thubūt. Pour les ashʿarites, « chose » signifie « existant » et le non-existant n'est rien.",
    },
    {
      id: "e11", niveau: 2, notions: ["sens-etre"], type: "qcm",
      question: "Lequel de ces sens n'est PAS l'un des quatre sens de l'être selon Aristote (*Métaphysique*, Δ 7) ?",
      options: [
        o("L'être par convention", "Il n'est pas dans la liste.", true),
        o("L'être par accident", "C'est le premier sens : « le musicien est blanc »."),
        o("L'être comme vrai", "Est dit être ce dont l'énoncé est vrai."),
        o("L'être en puissance et en acte", "C'est le quatrième sens."),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["sens-etre", "ontologie"], type: "qcm",
      question: "Qu'appelle-t-on « différence ontologique » chez Heidegger ?",
      options: [
        o("La différence entre l'être et l'étant.", "*Sein* et *Seiendes* : ce par quoi l'étant est, et l'étant lui-même.", true),
        o("La différence entre l'esprit et la matière.", "C'est le dualisme, autre question."),
        o("La différence entre l'essence et l'accident.", "C'est une distinction aristotélicienne, autre sujet."),
        o("La différence entre le possible et le nécessaire.", "C'est une distinction modale, non celle de Heidegger."),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["essence"], type: "qcm",
      question: "Que veut dire Avicenne par « la chevalité n'est que chevalité » ?",
      options: [
        o("L'essence « cheval », prise en elle-même, n'est ni universelle ni particulière.", "Elle ne devient particulière que dans les choses, universelle que dans l'esprit.", true),
        o("Il n'existe qu'un seul cheval.", "Le propos ne porte pas sur le nombre."),
        o("Le cheval est universel dans la réalité.", "Avicenne refuse justement de lui donner l'universalité en elle-même."),
        o("Le mot « chevalité » n'a pas de sens.", "Il désigne l'essence considérée seule."),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["questions", "distinction"], type: "vraifaux",
      affirmation: "Le vocabulaire moderne « essence/existence » vient surtout d'Aristote et non d'Avicenne.",
      juste: false,
      pourquoi: "Aristote distingue deux questions (*hoti estin* et *ti estin*) ; le couple *māhiyya/wujūd* et sa mise au centre de la métaphysique viennent surtout d'Avicenne.",
    },
    {
      id: "e16", niveau: 2, notions: ["distinction"], type: "qcm",
      question: "Que montre l'exemple du phénix chez Thomas d'Aquin (*De ente et essentia*) ?",
      options: [
        o("On peut comprendre ce qu'est une chose sans savoir si elle existe : l'existence n'est pas dans l'essence.", "C'est l'argument de la distinction, que Thomas reprend d'Avicenne.", true),
        o("Le phénix existe réellement.", "L'argument ne dit rien de l'existence du phénix : il suppose qu'on l'ignore."),
        o("L'essence est identique à l'existence.", "C'est la thèse des ashʿarites, et celle de Thomas pour Dieu seul."),
        o("Les êtres de raison n'existent pas.", "Ce n'est pas le sujet de l'exemple."),
      ],
    },
    {
      id: "e17", niveau: 2, notions: ["anexistence"], type: "qcm",
      question: "Qu'est le néant « oukonal » (*ouk on*) chez Boulgakov ?",
      options: [
        o("La négation absolue : ce qui n'est en aucune façon.", "*Ou* nie le fait, sans condition.", true),
        o("La négation relative : ce qui n'est pas encore mais pourrait être.", "C'est le néant méonal (*mē on*)."),
        o("Le fond de toute chose.", "Il est l'absence, non un fond."),
        o("Le néant des mathématiciens.", "La distinction est philosophique et théologique."),
      ],
    },
    {
      id: "e18", niveau: 2, notions: ["neant"], type: "vraifaux",
      affirmation: "L'adage *ex nihilo nihil fit* interdit la création *ex nihilo*.",
      juste: false,
      pourquoi: "L'adage vaut pour la cause matérielle : on ne fait rien sans matière préalable. La création *ex nihilo* affirme que Dieu produit sans cause matérielle, par la cause efficiente, ce que l'adage n'exclut pas.",
    },
    {
      id: "e19", niveau: 2, notions: ["raison"], type: "qcm",
      question: "Lequel de ces exemples est un être de raison ?",
      options: [
        o("La relation de paternité.", "Elle n'existe que par l'acte de l'esprit qui la considère, avec un fondement dans les choses.", true),
        o("Ce cheval.", "Il existe hors de l'esprit."),
        o("Cette table.", "Elle existe hors de l'esprit."),
        o("Ce nuage.", "Il existe hors de l'esprit."),
      ],
    },
    {
      id: "e20", niveau: 2, notions: ["increees"], type: "qcm",
      question: "Que sont les entités immuables (*al-aʿyān al-thābita*) dans la tradition d'Ibn ʿArabī ?",
      options: [
        o("Les essences des choses telles qu'elles sont dans la science éternelle de Dieu.", "Elles sont antérieures à l'existence extérieure ; elles sont connues, non créées.", true),
        o("Les atomes éternels du monde.", "Ce serait une autre thèse (atomisme)."),
        o("Les créatures telles qu'elles existent dans le monde.", "Ce sont les existants, non les entités immuables."),
        o("Les attributs de Dieu.", "Ce sont les essences des choses, non les attributs divins."),
      ],
    },
    {
      id: "e21", niveau: 2, notions: ["lexique"], type: "vraifaux",
      affirmation: "En latin, *ousia* est rendu par *essentia* (ou, plus rarement, par *substantia*).",
      juste: true,
      pourquoi: "C'est la correspondance usuelle, que fixe aussi la table de Boèce (*ousia*, *essentia* ; *hypostasis*, *substantia*).",
    },
    {
      id: "e22", niveau: 2, notions: ["bien"], type: "qcm",
      question: "Que signifie la formule scolastique *ens et bonum convertuntur* ?",
      options: [
        o("L'étant et le bien ont la même extension : tout étant est bon en tant qu'il est.", "Ils ne diffèrent que par la raison : le bien dit l'étant en tant que désirable.", true),
        o("Le bien et le mal se convertissent.", "La formule ne porte pas sur le mal."),
        o("L'étant se change en bien par l'action.", "Il ne s'agit pas d'un changement."),
        o("Le bien est étranger à l'étant.", "C'est le contraire."),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["distinction"], type: "qcm",
      question: "Quelle est la thèse d'al-Ashʿarī sur l'existence ?",
      options: [
        o("L'existence d'une chose est la chose même (*wujūd al-shayʾ ʿaynuhu*).", "Il n'y a pas deux éléments dans la chose : thèse de l'identité.", true),
        o("L'existence est une chose ajoutée à l'essence.", "C'est la thèse des falāsifa."),
        o("Seule l'essence est réelle.", "Ce n'est pas la thèse ashʿarite."),
        o("L'existence est un être de raison.", "Elle n'est pas rangée ainsi."),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["sartre"], type: "qcm",
      question: "Quelle affirmation est exacte ?",
      options: [
        o("Sartre garde le schéma classique pour les objets fabriqués (le coupe-papier a une essence avant d'exister) et ne l'inverse que pour l'homme.", "L'exception humaine est le cœur de la formule.", true),
        o("Sartre soutient que rien n'a d'essence.", "Il distingue explicitement les artefacts."),
        o("Sartre défend la distinction réelle de Thomas d'Aquin.", "Il ne parle pas de cette distinction."),
        o("Sartre est le premier à avoir défini l'existence.", "La distinction est médiévale et antérieure."),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["domaines"], type: "qcm",
      question: "Où situer « cinq est pair » dans la carte des quatre domaines de l'être ?",
      options: [
        o("Mental suppositif fictif, hors du nafs al-amr.", "C'est une supposition contraire à ce qu'est le nombre cinq.", true),
        o("Mental essentiel, dans le nafs al-amr.", "C'est le cas de « quatre est pair »."),
        o("Extérieur, dans le nafs al-amr.", "Aucune chose extérieure ne lui correspond."),
        o("Mental suppositif non fictif, dans le nafs al-amr.", "La supposition y est contraire à la chose, donc fictive."),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["domaines", "raison"], type: "vraifaux",
      affirmation: "Tout être mental se trouve dans le nafs al-amr.",
      juste: false,
      pourquoi: "Les êtres mentaux suppositifs fictifs (« cinq est pair », « l'inconnu absolu ») en sont exclus ; seuls l'extérieur, le mental essentiel et le suppositif non fictif y sont.",
    },
    {
      id: "e27", niveau: 3, notions: ["thubut"], type: "qcm",
      question: "Quel argument avancent les muʿtazilites pour dire que le non-existant possible est une chose ?",
      options: [
        o("On connaît, désire et décide à propos de choses qui n'existent pas encore.", "Il faut bien que quelque chose soit l'objet de ces actes.", true),
        o("Dieu a créé les essences avant les existants.", "Au contraire, pour eux Dieu ne crée pas l'essence."),
        o("Le non-existant produit des effets.", "Ils n'affirment pas cela."),
        o("Le Coran affirme que Dieu n'a rien créé.", "Ce n'est pas leur argument."),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["kawthari"], type: "qcm",
      question: "Dans le dilemme d'al-Kawtharī, que se passe-t-il si « incréées » signifie « éternelles en elles-mêmes » ?",
      options: [
        o("Il y a plusieurs éternels, ce qui atteint l'unicité divine (*tawḥīd*).", "Un seul être est éternel pour la théologie islamique.", true),
        o("Les essences n'ont plus de dispositions.", "C'est la conséquence de l'autre branche."),
        o("Dieu cesse d'être créateur.", "Ce n'est pas la conséquence relevée."),
        o("Rien n'est changé.", "Le dilemme en tire une conséquence."),
      ],
    },
    {
      id: "e29", niveau: 3, notions: ["en-soi"], type: "vraifaux",
      affirmation: "Dans le lexique contemporain étudié, la manifestation reste annihilable alors que l'existence en soi ne l'est pas.",
      juste: true,
      pourquoi: "C'est la distinction centrale : le manifesté peut apparaître, varier et disparaître ; l'existence en soi demeure.",
    },
    {
      id: "e30", niveau: 3, notions: ["ontologie"], type: "qcm",
      question: "À qui doit-on la formule « être, c'est être la valeur d'une variable » ?",
      options: [
        o("Quine", "*De ce qui est* (1948) : une théorie s'engage sur ce qui est dans le domaine de ses variables.", true),
        o("Kant", "Kant dit que l'être n'est pas un prédicat réel."),
        o("Heidegger", "Il distingue l'être et l'étant."),
        o("Frege", "Il fait de l'existence une propriété des concepts, sans cette formule."),
      ],
    },
    {
      id: "e31", niveau: 3, notions: ["lexique"], type: "vraifaux",
      affirmation: "La racine latine *manere* (« demeurer ») donne *permanent*, *immanent* et *rémanent*.",
      juste: true,
      pourquoi: "C'est le point de correction à l'auteur du néologisme « manence », qui en tire pourtant l'idée d'une existence transitoire.",
    },
    {
      id: "e32", niveau: 3, notions: ["en-soi"], type: "qcm",
      question: "Dans le lexique contemporain, comment s'opposent l'être et le paraître ?",
      options: [
        o("L'être est une compétence (ce qu'on est vraiment), le paraître une performance (apparences qui peuvent tromper).", "C'est la distinction posée par l'auteur.", true),
        o("L'être est ce qui change, le paraître ce qui demeure.", "C'est l'inverse."),
        o("Ils désignent la même chose.", "L'auteur les distingue."),
        o("Le paraître est l'existence en soi.", "L'existence en soi échappe à l'apparaître."),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["bien"], type: "qcm",
      question: "Quelle est la première critique de Rāzī contre « le bien est l'existence, le mal la non-existence » ?",
      options: [
        o("C'est une prémisse seulement admise (*mashhūra*), que personne n'a démontrée, étayée par un seul exemple.", "Un exemple ne démontre pas une prémisse scientifique.", true),
        o("C'est une thèse démontrée par Avicenne.", "Rāzī affirme le contraire."),
        o("Elle est contredite par le Coran.", "Ce n'est pas son argument."),
        o("Elle est vraie mais inutile.", "Il en nie l'établissement."),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["bien"], type: "qcm",
      question: "Que tire Rāzī du sens ordinaire du mot « mal » (*sharr*) ?",
      options: [
        o("Le mal signifie « la douleur et ce qui y mène » ; la douleur est réelle, donc le mal est réel.", "L'équation « mal = non-être » est alors fausse pour ce sens.", true),
        o("Le mal n'existe pas.", "C'est la thèse des avicenniens qu'il critique."),
        o("Le mal est la volonté de Dieu.", "Ce n'est pas son argument."),
        o("Le sens ordinaire est sans valeur.", "Au contraire, il s'en sert."),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["neant", "anexistence"], type: "qcm",
      question: "Pourquoi la création *ex nihilo* suppose-t-elle un néant « oukonal » ?",
      options: [
        o("Parce que si le néant n'était que méonal, il y aurait une potentialité ou une matière préalable, et Dieu ne serait qu'un artisan.", "Le néant absolu exclut tout substrat préalable.", true),
        o("Parce que le néant est la matière du monde.", "Ce serait faire du néant une source."),
        o("Parce que le mot grec l'impose.", "L'argument est métaphysique, non lexical."),
        o("Parce que Dieu ne peut pas créer.", "Ce n'est pas la thèse."),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["raison"], type: "qcm",
      question: "Que répond al-Siyālkūtī à l'objection qu'une volonté sans cause ruinerait la preuve par causalité ?",
      options: [
        o("L'exigence d'une cause vaut pour les possibles existants, non pour les êtres de raison ; l'attachement de la volonté est un être de raison.", "Le principe n'est donc pas atteint.", true),
        o("Toute volonté a une cause.", "C'est justement ce qu'il écarte."),
        o("L'attachement de la volonté est un possible existant.", "Il le range parmi les êtres de raison."),
        o("Le principe de causalité est faux.", "Il en restreint la portée, il ne le rejette pas."),
      ],
    },
    {
      id: "e37", niveau: 4, notions: ["increees", "thubut"], type: "qcm",
      question: "Pourquoi la thèse des essences incréées sert-elle à sauver la nécessité des vérités mathématiques ?",
      options: [
        o("Si Dieu avait créé l'essence du triangle, il aurait pu faire que ses angles ne valent pas deux droits.", "Les vérités mathématiques deviendraient volontaires, non nécessaires.", true),
        o("Parce que les nombres sont éternels et nécessaires par eux-mêmes.", "Ce n'est pas l'argument ; il porte sur ce que Dieu crée."),
        o("Parce que Dieu n'est pas tout-puissant.", "L'argument n'affirme pas cela."),
        o("Parce que les essences sont des atomes.", "Aucun lien avec l'atomisme."),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["kawthari"], type: "validite",
      l: "prop",
      premisses: ["p ∨ q", "p → r", "q → s"],
      conclusion: "r ∨ s",
      consigne: "Le dilemme d'al-Kawtharī se schématise ainsi : p, « incréées » = éternelles ; q, « incréées » = seulement connues ; r, plusieurs éternels ; s, aucune disposition possible. L'argument est-il valide ?",
      explication: "Le dilemme constructif est valide : l'une des deux branches est vraie, et chacune entraîne l'une des deux conséquences.",
    },
    {
      id: "e39", niveau: 5, notions: ["distinction"], type: "qcm",
      question: "Quelle objection fait-on à une distinction **réelle** entre l'essence et l'existence ?",
      options: [
        o("Elle fait de l'existence une réalité qui devrait elle-même exister, d'où une régression à l'infini.", "Si l'existence est une chose ajoutée, elle a besoin d'exister à son tour.", true),
        o("Elle est contraire à Aristote.", "Ce n'est pas une objection de principe."),
        o("Elle n'est qu'un jeu de mots.", "Elle est prise au sérieux par les deux camps."),
        o("Elle supprime toute différence entre Dieu et le monde.", "Au contraire, elle la fonde."),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["kawthari", "increees"], type: "qcm",
      question: "Sur quelle branche du dilemme d'al-Kawtharī un défenseur des entités immuables peut-il répondre ?",
      options: [
        o("La seconde : une essence seulement connue peut avoir un statut ontologique sans être existante, et porter ainsi des dispositions.", "C'est la réponse la plus naturelle ; elle suppose ce que les ashʿarites refusent, qu'un non-existant ait des propriétés.", true),
        o("La première : il suffit d'admettre plusieurs éternels.", "Cela atteindrait le *tawḥīd*."),
        o("Aucune des deux : le dilemme est formellement invalide.", "Il est formellement valide ; seules ses prémisses se discutent."),
      ],
    },
  ],
};
