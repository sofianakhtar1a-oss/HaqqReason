import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const espaceGeographie: Chapitre = {
  id: "espace-geographie",
  titre: "Épistémologie de la géographie et du concept d'espace",
  resume:
    "Que veut dire « espace » pour une science, la géographie, qui en fait son concept central ? L'axiome « dis-moi ce que tu entends par espace, je te dirai ce que tu entends par vrai », le vu et le pensé (techniques et théories, Foucault, Latour, Hottois), le spatialisme, l'importation de concepts philosophiques (Deleuze, Bouveresse, Derrida), l'espace comme outil conceptuel, quelques expériences de relativité, puis la géographie à l'âge de la mondialisation (Milton Santos) et la science régionale, ses méthodes et ses courants.",
  notions: [
    { id: "axiome", nom: "L'axiome du cours, le concept central d'une discipline, querelles de mots et relativisme de l'objet" },
    { id: "statuts", nom: "Validité d'une idée scientifique, dissertation en trois temps (Lévi-Strauss), quatre statuts de l'espace" },
    { id: "vu-pense", nom: "Le vu et le pensé : instruments, visibilités et énoncés, grille de lecture d'une discipline" },
    { id: "discipline", nom: "Histoire d'une discipline et validité : déterminisme, luttes de pouvoir, sophisme génétique" },
    { id: "spatialisme", nom: "Géométrisme, fractalisme, produit et médium du social, géographies sociale et culturelle" },
    { id: "importation", nom: "Importer un concept : Deleuze, Bouveresse, fractal, topologie de Thom" },
    { id: "temporalites", nom: "Trois temporalités, différance et induction, actualisme" },
    { id: "outil", nom: "L'espace comme outil conceptuel : usage et ressemblances de famille, concept-postulat, nature et construction sociale" },
    { id: "science-constituee", nom: "Science constituée et science en train de se faire, validation, pluralisme méthodologique et cohérence" },
    { id: "metrique", nom: "Mesure et métrique : distance-temps, SIG, cellule sédimentaire" },
    { id: "relativite", nom: "Michelson et Morley, dilatation du temps, preuves expérimentales, forme de l'univers, vérificationnisme" },
    { id: "mondialisation", nom: "Internationalisation et mondialisation, système mondial, sélectivités des lieux, maturité historique de la géographie" },
    { id: "espace-sante", nom: "L'espace selon Santos : réalité relationnelle, forme-contenu, totalité, unicité des lieux, catégories universelles" },
    { id: "regionale", nom: "Science régionale : définition, histoire, concept de région, institutionnalisation, Comte et Isard" },
    { id: "methodes", nom: "Méthodes quantitatives : quotient de localisation, entrées-sorties, programmation linéaire, gravité, entropie, rang-taille" },
    { id: "courants", nom: "Individualisme méthodologique, courants behavioriste, néopositiviste et critique, production sociale de l'espace" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "axiome",
      titre: "« Dis-moi ce que tu entends par espace » : plan et axiomes",
      blocs: [
        {
          b: "p",
          t: "Une science se reconnaît à ce qu'elle étudie et à la manière dont elle décide qu'un énoncé est vrai. La géographie a pour mot central « espace », et ce mot n'a pas de sens stable. Ce chapitre ne refait pas l'histoire de l'espace en philosophie : les chapitres « L'espace : une problématique, de la Grèce à Lucrèce », « Du cosmos médiéval à Newton et Leibniz », « Espace et temps de Hegel à Deleuze » et « L'espace dans les arts » du domaine « Philosophie de la nature » en parlent. Ici, on regarde la géographie comme science : comment son concept d'espace commande sa conception de la vérité, ce qu'elle voit et ce qu'elle pense, quels concepts elle emprunte à la philosophie et à la physique, et comment un géographe brésilien, Milton Santos, a pensé son renouveau à l'âge de la mondialisation.",
        },
        {
          b: "p",
          t: "La matière vient de trois sources : le cours d'épistémologie de l'espace d'un géographe, H. Regnauld, en master ; l'article de Milton Santos publié dans le numéro 102 (1984) de la *Revue internationale des sciences sociales* (Unesco) ; et, dans le même numéro, l'article de G. B. Benko, « La science régionale : trente ans d'évolution ». Ces deux derniers prolongent les chapitres « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » et « Savoir et pouvoir : marchandisation, idéologie, discours ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le concept central", t: "Chaque discipline joue son sens dans un concept : pour la géographie, l'espace. Question : peut-on le définir, et faut-il le définir ?" },
            { titre: "Le vu et le pensé", t: "Une science relie des choses vues par des instruments et des choses pensées avec des concepts. Question : qui trie entre elles ?" },
            { titre: "Les concepts empruntés", t: "Deleuze, Derrida, Wittgenstein, la relativité, le fractal : la géographie importe. Question : à quelle condition un emprunt est-il légitime ?" },
            { titre: "Le monde comme objet", t: "Avec la mondialisation, Santos soutient que l'objet de la géographie est devenu réellement planétaire. Question : une science naît-elle quand son objet le permet ?" },
          ],
        },
        { b: "h", t: "Un parti pris de méthode, non une thèse" },
        {
          b: "rem",
          titre: "Ne pas définir l'espace",
          t: "Regnauld décrit lui-même son cours comme un « collage vaguement postmoderne ». Il renonce à définir l'espace d'entrée et suit un parcours (Humboldt, Gette, Deleuze, Kiefer, l'art aborigène) où le mot désigne chaque fois ce qui échappe à la pensée, ce que le cours appelle « l'autre de la pensée ». Retiens la distinction : *ne pas définir* est un choix de méthode, qui laisse le sujet ouvert ; ce n'est pas la thèse que l'espace serait indéfinissable. La thèse finale du cours, elle, existe : on la rencontre dans la section « L'espace comme outil conceptuel et science constituée ».",
        },
        { b: "h", t: "L'axiome et son argument" },
        {
          b: "def",
          titre: "axiome du cours",
          t: [
            "**Dis-moi ce que tu entends par espace, je te dirai ce que tu entends par vrai.** Un axiome est ici un point de départ posé, non démontré : la géographie joue son sens dans son acception du concept d'espace.",
            "Le cours ajoute une image polémique : espace et vérité seraient comme le sel et l'eau, l'un dissolvant l'autre. L'image dit seulement qu'en pensant l'espace on met en cause les conditions de la vérité ; elle ne démontre rien.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Réfléchir à l'espace, c'est réfléchir aux conditions dans lesquelles un discours géographique se constitue, se proclame vrai (par exemple en étant publié dans une revue classée) et autorise des décisions, en particulier d'aménagement.",
            "Les disciplines dont la géographie s'inspire (philosophie, arts) visent aussi une vérité, par d'autres voies.",
            "Donc il faut étudier l'espace aussi en dehors de la géographie.",
          ],
        },
        {
          b: "p",
          t: "Reconstruit ainsi, l'argument est une recommandation de méthode, solide si l'on accepte les prémisses. Il ne dit pas encore *quelle* conception de l'espace donne *quelle* conception du vrai : la suite du cours le montre cas par cas. Le cours tient en outre que la question de la vérité en géographie ne dépend ni seulement du climat politique, ni seulement de la situation épistémologique générale (Feyerabend, *Contre la méthode*, 1975, traduit en 1979), ni d'une philosophie des sciences trop générale (Gilbert Hottois, *Philosophie des sciences, philosophie des techniques*, 2004) : elle dépend de ce que les géographes entendent par « géo ».",
        },
        {
          b: "argument",
          premisses: ["p", "q", "p ∧ q → r"],
          conclusion: "r",
          legende: "Forme de l'argument de la thèse : p = « les géographes n'ont pas d'accord sur ce que « géo » désigne (territoire, lieu, étendue, représentation, région, distance…) » ; q = « ils n'ont pas non plus d'accord sur ce que « géo » met en cause (interaction, limite, gradient, seuil, frontière, maille, durée…) » ; r = « chacun peut définir la discipline selon son laboratoire ».",
        },
        {
          b: "p",
          t: "Le cours en tire : « chacun a raison et personne n'est d'accord ». Cette conclusion est drôle, mais elle glisse. Que chacun *puisse* définir la discipline à sa façon (r) ne dit pas que chacun *ait raison* : il faudrait ajouter qu'aucune définition n'est meilleure qu'une autre, ce qui est précisément la question. La forme n'est valide que jusqu'à r ; la suite est une pente vers le relativisme, que Santos refuse (voir plus bas).",
        },
        { b: "h", t: "Relativisme de l'objet et querelles de mots" },
        {
          b: "p",
          t: "Santos cite lui-même l'idée selon laquelle il y aurait « autant de géographies que de géographes » (R. J. Johnston), une multiplicité indéfinie d'espaces (Henri Lefebvre, *La production de l'espace*, 1974), « autant de façons de voir qu'il y a d'individualités » (Yves Lacoste, 1981). Sa réponse tient en trois temps, reconstruits ici :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les perceptions de l'espace sont diverses ; cela n'oblige pas à renoncer à une approximation d'une définition objective des réalités concernées.",
            "Sans objet commun, aucune science ne peut commencer : on ne saurait par quel bout travailler, et l'on serait à la merci de l'ambiguïté.",
            "Il faut donc ramener le double problème (qu'est-ce que l'espace ? qu'est-ce que la géographie ?) à un seul : définir l'espace de la géographie (Holt-Jensen, 1980).",
          ],
        },
        {
          b: "piege",
          titre: "De « perçu différemment » à « n'existe pas objectivement »",
          t: "« Puisque chacun voit l'espace à sa manière, il n'y a pas d'espace objectif » est un faux raisonnement : on confond la diversité des perceptions avec l'absence d'une réalité perçue. Dix personnes qui décrivent différemment une même montagne n'ont pas inventé dix montagnes. La diversité des points de vue est un fait de départ ; elle n'est un argument ni pour ni contre l'objectivité (voir le chapitre « Scepticisme, doute et relativisme » du domaine « Théorie de la connaissance »).",
        },
        {
          b: "p",
          t: "Une autre source de confusion est verbale. Armando Corrêa da Silva (1982), cité par Santos, observe que la littérature parle d'organisation spatiale, de structure spatiale, de structure territoriale, d'espace, de spatialité, de spatialisation, alors que seule la dénomination change : un temps considérable se perd en discussions sémantiques. Le critère proposé est simple : deux termes sont synonymes si l'on peut en donner une analyse et une synthèse dont les éléments constituants sont les mêmes. Une théorie spatiale cohérente exige d'abord un concept de la *nature* de l'espace ; les mots viennent ensuite. Sur les définitions et leurs pièges, voir le chapitre « Définir, nommer, employer les mots » du domaine « Philosophie du langage ».",
        },
        { b: "h", t: "Pourquoi une idée est-elle jugée valide ?" },
        {
          b: "p",
          t: "Le cours pose la question de la **validité d'une idée scientifique** : comment décider qu'une idée est juste, fausse, indécidable, innovante, banale, éculée ? En science, des procédures d'experts, partagées dans des articles évalués par des pairs, tranchent ; en aménagement, des pratiques éprouvées. Deux exemples montrent l'instabilité de ces verdicts : la notion de **cycle** en géomorphologie (l'idée, associée à William Morris Davis à la fin du XIXe siècle, que le relief évolue selon des stades réguliers, longtemps tenue pour vraie puis fortement contestée) et l'**auto-organisation** (hypothèse jugée excentrique, devenue une mode).",
        },
        {
          b: "piege",
          titre: "Mode et fausseté",
          t: "Qu'une idée passe de mode ne prouve pas qu'elle était fausse, et qu'une idée devienne à la mode ne prouve pas qu'elle soit vraie. Un changement de mode montre seulement que le critère de validité (ce que la communauté accepte comme preuve, et pourquoi) est en cause. Pour séparer l'état des croyances de la valeur d'une idée, voir « Faillibilisme et histoire des réfutations » et « Paradigmes, incommensurabilité et choix des théories ».",
        },
        { b: "h", t: "Une raison pratique : l'espace est un impensé" },
        {
          b: "p",
          t: "Le cours ajoute une raison pratique. Des professionnels très techniques cherchent un cadre théorique qui leur permette d'évaluer les consignes ponctuelles de l'aménagement ; un socle universitaire doit rester opposable à ces consignes. Michel Lussault (« L'espace pris aux mots », *Le Débat*, n° 92, 1996) souligne que l'espace est l'« impensé » de l'action locale, alors que l'action spatiale produit des signes d'efficacité d'un pouvoir (exemple choisi : la politique municipale). Les concepts d'espace ont donc des conséquences politiques : celui qui décide ce qu'est l'espace décide de ce que l'on peut y faire. Jacques Lévy (1996) rattache la légitimité d'une problématique de l'espace à la **distance**, obstacle à l'interaction sociale ; ses deux échelles de distance sont traitées dans « L'espace : une problématique, de la Grèce à Lucrèce ».",
        },
        {
          b: "retenir",
          t: [
            "Axiome du cours : le concept d'espace conditionne la conception de la vérité d'une discipline. C'est une recommandation de méthode, non une démonstration.",
            "Il n'y a pas accord sur le sens de « géo » ; cela ne suffit pas à conclure que « chacun a raison ».",
            "La diversité des perceptions d'un objet n'établit pas qu'il n'existe pas objectivement (Santos).",
            "Beaucoup de querelles de mots disparaissent si l'on compare les analyses que chaque terme recouvre.",
            "Un changement de mode scientifique n'est pas une réfutation.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "statuts",
      titre: "Dissertation en trois temps et quatre statuts de l'espace",
      blocs: [
        { b: "h", t: "Un faux dépassement : la méthode scolaire de Lévi-Strauss" },
        {
          b: "p",
          t: "Dans *Tristes tropiques* (1955), Claude Lévi-Strauss décrit, avec ironie, la méthode qu'on lui a enseignée en classe de philosophie. Elle consiste à exposer d'abord la position du sens commun ; à la détruire en lui opposant la position inverse ; puis à renvoyer les deux dos à dos par une troisième, qui les montre comme les aspects complémentaires d'une même réalité. Les couples sont de la même famille : forme et fond, contenant et contenu, être et paraître, continu et discontinu, essence et existence.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Thèse** : on expose la vue traditionnelle (l'espace est un contenant, par exemple).",
            "**Antithèse** : on la détruit par la vue inverse (l'espace n'est qu'un produit de la pensée).",
            "**Synthèse** : on dépasse les deux par une troisième qui les concilie (l'espace est à la fois contenant et construit).",
          ],
        },
        {
          b: "piege",
          titre: "Le dépassement par jeu de vocabulaire",
          t: "La conciliation est légitime quand elle tient à un fait nouveau ou à une distinction : deux positions contraires peuvent être vraies chacune sous un rapport différent. Elle devient un tour de passe-passe quand elle ne repose que sur un mot plus vague, qui permet d'avoir raison des deux côtés sans plus rien affirmer. Pour la dialectique qu'on peut défendre, voir « La démonstration dialectique et la rationalité » (domaine « Théorie de la connaissance ») et « Progrès, vérisimilitude et démonstration dialectique ». Pour juger une synthèse, demande : quelle phrase précise affirme-t-elle que les deux premières ne disaient pas ?",
        },
        { b: "h", t: "Quatre statuts finaux de l'espace" },
        {
          b: "p",
          t: "La conclusion du cours (dernière séance) distingue quatre statuts que l'espace peut prendre selon l'usage que fait la recherche. Ne les confonds pas avec les quatre *sens* (habitat, calcul, représentation, forme) que présente le chapitre « L'espace : une problématique, de la Grèce à Lucrèce » : ceux-là classent des notions, ceux-ci des positions de recherche.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Extérieur à la pensée", t: "L'espace est ce qui est hors de nous : condition d'une science matérialiste, qui étudie une nature indépendante des représentations." },
            { titre: "Contenant des êtres", t: "L'espace est le cadre où se trouvent les êtres et les choses : enjeu des sciences naturelles." },
            { titre: "Construit socio-culturel", t: "L'espace est fabriqué par des sociétés, avec ses dimensions esthétique et identitaire." },
            { titre: "Indéterminé", t: "L'espace est laissé sans définition fermée : condition de la liberté de la recherche." },
          ],
        },
        {
          b: "p",
          t: "Chacun de ces statuts est examiné dans la section « L'espace comme outil conceptuel et science constituée », qui reprend la conclusion du cours. Remarque de lecture : les quatre statuts ne sont pas exclusifs entre eux (le troisième est en tension avec le premier), et ils ne sont pas non plus ordonnés : c'est un inventaire, pas une hiérarchie.",
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "vu-pense",
      titre: "Techniques et théories : le vu et le pensé",
      blocs: [
        { b: "h", t: "Une science voit par instruments et pense par concepts" },
        {
          b: "p",
          t: "La science, dit le cours, mêle un rapport au **vu** (les techniques) et un rapport au **pensé** (les théories). Le géographe ne voit pas son objet à l'œil nu : il voit par des instruments (cartes, images satellitaires, statistiques, logiciels) et à travers des filtres (les représentations plastiques et cartographiques de son époque). Ce qu'il voit est ensuite pensé avec des concepts, des théories, des modèles.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'observation des phénomènes spatiaux passe par des instruments et des données.",
            "Ces instruments sont orientés par des représentations (picturales, cartographiques).",
            "Ce qui est vu est pensé avec des concepts, des théories, des modèles.",
            "Donc le discours géographique relie des choses techniquement vues et des choses langagièrement pensées.",
          ],
        },
        {
          b: "p",
          t: "La conséquence méthodologique est double. D'abord, l'objet de la géographie n'est pas un objet optique simple. Ensuite, la science repose sur deux bases : une base technique (instruments, données, production et diffusion des objets d'étude) et une base symbolique (le discours, reçu par un public précis et en un temps donné). Le cours en tire un principe d'histoire des sciences : les théories de l'espace doivent être mises en regard des techniques de repérage, de déplacement et de représentation de leur époque. Un tableau, une carte, un voyage d'exploration sont des faits scientifiques au même titre qu'un discours, reconnus par des pouvoirs culturels distincts.",
        },
        {
          b: "ex",
          titre: "La souris de Harvard",
          t: "Hottois cite la souris transgénique à gène cancéreux, brevetée aux États-Unis en 1988 : objet à la fois naturel et artificiel, théorique et pratique, vivant et propriété industrielle. Elle montre que la technique *produit* les objets d'étude et crée des concepts qui modifient la théorie. Pour la distinction entre science et technoscience, voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (section sur Hottois).",
        },
        {
          b: "rem",
          titre: "Les deux premiers domaines techniques de la géographie",
          t: "Le cours en désigne deux : le voyage et la cartographie. L'un produit les observations, l'autre les fixe et les rend transmissibles ; les deux orientent ce qu'on peut penser (voir « L'espace dans les arts », section sur les cartes).",
        },
        { b: "h", t: "Foucault : visibilités, énoncés et forces" },
        {
          b: "def",
          titre: "visibilité, énoncé, force (lecture simplifiée de Foucault par le cours)",
          t: [
            "**Visibilité** : ce que l'époque juge utile de voir et d'étudier (toutes les époques ont fait l'histoire des guerres, pas toutes celle des femmes).",
            "**Énoncé** : la forme langagière dans laquelle le discours savant est reçu : la thèse d'État dans l'histoire des années 1950 (Braudel), l'article de revue aujourd'hui (revues généralistes ou de géographie).",
            "**Force** : les relations de pouvoir qui trient entre énoncés et visibilités. Une science naît quand le pouvoir trie : de nombreux énoncés sont produits sur un seul type de visibilité.",
          ],
        },
        {
          b: "rem",
          titre: "D'où vient ce vocabulaire ?",
          t: "Le couple « visibilités et énoncés » est surtout celui de Gilles Deleuze, dans son livre *Foucault* (1986), qui lit Michel Foucault (*Histoire de la folie*, 1961 ; *Les mots et les choses*, 1966 ; *L'archéologie du savoir*, 1969). Foucault lui-même parle plutôt d'épistémè, de discours et de dispositif ; pour ces notions, voir « Savoir et pouvoir : marchandisation, idéologie, discours ». Le cours emprunte donc à Deleuze la grille qu'il attribue à Foucault.",
        },
        {
          b: "ex",
          titre: "La folie comme construction sociale",
          t: [
            "Reconstruction de l'argument de Foucault dans l'*Histoire de la folie à l'âge classique* (1961), telle que le cours l'emploie :",
            "au Moyen Âge, des fous peu nombreux, pris en charge par leur communauté, sans être confondus avec les hérétiques ; à la Renaissance, un langage plus codifié, où les transgressions deviennent des fautes de langage et où la frontière entre le fou et l'hérétique est floue ; au XVIIe siècle, des fous assez nombreux pour être enfermés (le « grand renfermement », dont l'édit de création de l'Hôpital général de Paris, en 1656, est le repère classique) ; au XIXe siècle, l'étude précise de leurs désordres, qui renseigne sur l'esprit sain, puis la découverte de l'inconscient.",
            "Conclusion du cours : la folie est une construction sociale, entre visibilités (l'asile) et énoncés (la maladie, l'ordre bourgeois). Prudence : c'est une thèse de lecteur sur un livre complexe ; la discussion savante est riche, et parler d'une construction sociale n'implique pas, à elle seule, que les troubles mentaux n'existent pas (voir « Nature et construction sociale » plus bas).",
          ],
        },
        {
          b: "piege",
          titre: "Une erreur à ne pas reproduire sur Descartes",
          t: "La source du cours lie le cogito à l'idée que « Dieu ne nous trompe pas ». C'est inexact : dans les *Méditations métaphysiques* (1641), le cogito précède la preuve de Dieu ; c'est la véracité divine qui garantit ensuite les évidences claires et distinctes. Cette nuance n'est pas centrale ici, mais elle rappelle de vérifier les raccourcis historiques.",
        },
        { b: "h", t: "Une grille de lecture d'une discipline" },
        {
          b: "p",
          t: "Le cours propose cinq constats pour lire une discipline : A, des **discours** et des débats ; B, des **connaissances** produites par le terrain ou le laboratoire ; C, une **science** reconnue par des publications ; D, des **acteurs** de l'aménagement ; E, une **institution** historique. Il les met en correspondance avec les exigences de Bruno Latour dans *Politiques de la nature* (1999), détaillées dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » : B correspond à la perplexité, A et C à la discussion, E à la mise en institution. Il rappelle aussi la critique de Poincaré, de Canguilhem et de Hottois : le terrain et l'aménagement ne se font pas en laboratoire. La grille de Foucault (élève de Canguilhem) la complète en y ajoutant les rapports de force, dus à la concurrence pour des moyens insuffisants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "A et C : la discussion", t: "Les discours et les publications : où l'on débat et où l'on valide." },
            { titre: "B : la perplexité", t: "Le terrain et le laboratoire : ce qui résiste, déroute, oblige à penser autrement." },
            { titre: "D : l'action", t: "Les acteurs de l'aménagement, qui exigent des réponses utilisables." },
            { titre: "E : l'institution", t: "Ce qui stabilise : universités, revues, concours, postes." },
          ],
        },
        {
          b: "rem",
          titre: "Les limites de la discussion latourienne",
          t: "La notion de discussion de Latour est partiellement prise en défaut, remarque le cours : les publications naissent dans un contexte historique qui n'est pas universel (par exemple domination d'une langue ou d'un genre d'article). La grille reste un outil de lecture, pas un modèle de la validité.",
        },
        {
          b: "retenir",
          t: [
            "Le géographe voit par des instruments et pense avec des concepts : sa science a une base technique et une base symbolique.",
            "Le vocabulaire visibilités / énoncés / forces vient de Deleuze lisant Foucault.",
            "Une construction sociale d'un phénomène ne dit pas qu'il n'existe que par construction.",
            "Une grille de lecture (discours, connaissance, science, action, institution) décrit une discipline sans trancher sur la valeur de ses énoncés.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "discipline",
      titre: "Histoire d'une discipline, pouvoir et validité",
      blocs: [
        { b: "h", t: "La géographie française : socialiser la discipline" },
        {
          b: "p",
          t: "Le cours donne une lecture de l'histoire récente de la géographie française, qu'il présente lui-même comme « pas épistémologiquement correcte ». La géographie y est classée comme science sociale, dans les lettres ; elle rejette le **déterminisme physique** (l'idée que le milieu naturel explique les sociétés) ; la géographie humaine devient une géographie sans dimension physique, tandis que la géographie physique est jugée « ringarde » ; l'on en vient à soutenir qu'« aucun lieu n'est encore naturel ». Cette socialisation s'expliquerait en partie par une réaction contre ce déterminisme, en partie par des luttes de pouvoir (jury d'agrégation, années 1970-1980).",
        },
        {
          b: "p",
          t: "La question épistémologique est nette : l'exclusion du physique est-elle justifiée scientifiquement, ou est-elle une étape dans une lutte de groupes pour contrôler la discipline ? L'auteur appuie son doute sur un fait : environ 71 % de la surface de la Terre est marine et n'est pas territorialisée, donc échappe à une géographie purement sociale. L'exemple de nuance est celui des pays chauds : le déterminisme physique n'explique pas le développement (Roland Brunel, 1987), mais la chaleur peut être un atout ; l'environnement compte moins que la culture, tout en comptant (géographie environnementale, J.-P. Marchand). En 2010, le clivage politique ne recouvre plus l'opposition entre géographie humaine et géographie physique.",
        },
        {
          b: "def",
          titre: "déterminisme physique",
          t: "Thèse selon laquelle les conditions naturelles (climat, relief, sol) expliquent les caractères et le développement des sociétés. La nuance habituelle : le milieu a un rôle important mais secondaire ; le **déterminisme culturel** lui oppose le primat des cultures. Voir « Individualisme et holisme, explication et compréhension, valeurs » pour les sens de « déterminisme ».",
        },
        { b: "h", t: "Origine et valeur : l'erreur génétique" },
        {
          b: "p",
          t: "Pour illustrer l'indépendance entre les opinions d'un auteur et la qualité d'un travail, le cours propose de lire deux ouvrages classiques de la discipline (histoire du paysage français, climatologie) et d'essayer de deviner l'opinion politique de leurs auteurs : elle n'a pas d'incidence sur la qualité scientifique. La règle est un cas du **sophisme génétique** : juger la validité d'un énoncé par son origine (voir « Savoir et pouvoir : marchandisation, idéologie, discours »). Le sophisme n'interdit pas d'étudier l'influence des opinions ; il interdit de conclure de l'influence à la fausseté.",
        },
        {
          b: "p",
          t: "Il ne faut pas pour autant tomber dans l'excès inverse. Dire que la qualité d'un travail ne se déduit pas des opinions de son auteur n'est pas dire que les opinions n'ont aucune influence sur le choix des questions (les visibilités de Foucault) : ce sont deux questions séparées, l'une de genèse, l'autre de justification.",
        },
        { b: "h", t: "Une thèse discutable sur le genre de l'espace" },
        {
          b: "p",
          t: "Le cours défend, dans une séance consacrée à la psychanalyse, que la « plus grande nouveauté conceptuelle » serait de reconnaître que l'être peut avoir un sexe féminin : la science comme l'art auraient une dimension machiste (Piveteau, 1996), et le discours féminin de la psychanalyse apporterait des idées nouvelles sur l'espace (Schneider, 2000). C'est une position défendue par l'auteur, non un résultat établi ; elle fait partie des thèses que le cours soumet à discussion et que la philosophie de l'esprit examine ailleurs (voir « Inconscient, soi, affects et identité personnelle »).",
        },
        {
          b: "p",
          t: "Dans le même esprit, le cours traite le stéréotype selon lequel les femmes sauraient moins bien lire une carte. Deux explications sont avancées : une version biologique (les femmes cantonnées à l'espace local domestique, les hommes à l'espace large du chasseur, par héritage d'une division ancestrale des tâches) et une version culturelle (la différence est intériorisée par socialisation). L'auteur conclut qu'aucun indice ne justifie des propos infériorisants sur le travail de terrain ; il signale des inégalités dans les recrutements. Remarque épistémologique : les différences *moyennes* observées dans certaines tâches d'orientation (rotation mentale, par exemple) ne se transposent pas à des compétences professionnelles, et les stratégies d'orientation (par repères ou par itinéraires) varient plus avec l'expérience qu'avec le sexe.",
        },
        {
          b: "piege",
          titre: "De la moyenne de groupe à l'individu",
          t: "Une différence statistique moyenne entre deux groupes ne permet pas de conclure sur un individu (sophisme de la division : attribuer à la partie ce qu'on a trouvé sur le tout) ; et conclure de quelques observations à une loi du groupe entier est une induction hâtive. Les deux erreurs se combinent dans les stéréotypes.",
        },
        {
          b: "retenir",
          t: [
            "L'histoire d'une discipline mêle raisons scientifiques et luttes de pouvoir ; distinguer les deux demande des arguments, non des soupçons.",
            "L'opinion d'un auteur ne décide pas de la qualité de son travail (sophisme génétique).",
            "Un fait de groupe (moyenne, fréquence) ne se transpose pas à chaque individu.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "spatialisme",
      titre: "Spatialisme et espace médium du social",
      blocs: [
        {
          b: "p",
          t: "Le reproche de **spatialisme** (l'espace n'agit pas comme une cause en soi) et la réponse de Séchet, Garat et Zeneidi dans *Espaces en transactions* (2008), selon laquelle l'espace est à la fois produit et médium du social, sont exposés dans « L'espace : une problématique, de la Grèce à Lucrèce » (section sur le reproche de spatialisme). On ne les répète pas. Cette section ajoute ce que le cours dit de ses deux versions extrêmes, de ses conséquences pour l'enquête et du lien avec le kantisme.",
        },
        { b: "h", t: "Deux tentations : le géométrisme et le fractalisme" },
        {
          b: "p",
          t: "Jacques Lévy met en garde contre deux erreurs de méthode dans les sciences de l'espace. Elles sont symétriques : l'une fait de l'espace une force autonome, l'autre refuse de distinguer les niveaux d'organisation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le spatialisme géométrique", t: "Traiter l'espace comme une forme pure, obéissant à ses propres lois et indépendante des autres déterminants sociaux. Variante extrême du spatialisme." },
            { titre: "L'approche non scalaire (fractalisme)", t: "Réduire l'échelle à un artifice de carte, comme si les mêmes lois valaient à toutes les échelles. On manque alors une part de la spatialité contemporaine, où les échelles s'articulent sans se confondre." },
          ],
        },
        {
          b: "rem",
          titre: "Spatialisme et a priori kantien",
          t: "Le spatialisme menace de faire de l'espace un premier ou un extérieur : une condition qui précède le social et qu'on n'a pas à expliquer. Cela ressemble à l'espace comme forme a priori de la sensibilité de Kant, que le chapitre « Espace et temps de Hegel à Deleuze » du domaine « Philosophie de la nature » discute. La différence est que Kant fait de l'espace une condition de l'expérience en général ; le spatialisme prête à tel espace des propriétés qui expliqueraient tel phénomène social.",
        },
        { b: "h", t: "Géographie sociale et géographie culturelle : deux paradigmes ?" },
        {
          b: "p",
          t: "Dans une critique de 2005, Collignon observe que deux orientations de la géographie réinterprètent les discours des enquêtés, chacune à sa manière.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Approche « sociale »", t: "Décrypter les discours pour y lire des rapports de force. Reproche : un a priori, les déterminations sociales l'emportant sur les facteurs spatiaux, est posé avant l'enquête." },
            { titre: "Approche « culturelle »", t: "Respecter chaque discours comme un savoir qui fait sens, au même titre qu'un discours savant. Reproche : cela revient à poser l'équivalence des cultures, c'est-à-dire un relativisme culturel." },
          ],
        },
        {
          b: "p",
          t: "Le cours demande d'interpréter ce débat comme un conflit de paradigmes au sens de Kuhn : deux paradigmes, donc deux langages et deux types de faits (voir « Paradigmes, incommensurabilité et choix des théories »). L'interprétation est instructive, avec une réserve : chez Kuhn, l'incommensurabilité est partielle, et les deux géographies partagent des données, des terrains et des méthodes. Le conflit tient plutôt à ce que l'une tient la grille sociale pour acquise et l'autre pour une hypothèse. Pour le relativisme culturel, voir « Scepticisme, doute et relativisme ».",
        },
        {
          b: "retenir",
          t: [
            "Le spatialisme prête à l'espace une action causale propre ; le fractalisme nie la différence des échelles.",
            "Deux réponses à chaque excès : l'espace est produit et médium du social ; l'échelle est un niveau d'organisation, non un artifice.",
            "Géographie sociale et géographie culturelle se distinguent par ce qu'elles posent avant l'enquête : un rapport de force, ou une équivalence des savoirs.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "deleuze-derrida",
      titre: "Deleuze, Derrida et la validité",
      blocs: [
        {
          b: "p",
          t: "Quand un géographe emprunte un concept à un philosophe ou à un physicien, ce qu'il fait de cet emprunt dépend de ce qu'il en comprend. Cette section examine trois cas : Deleuze et Guattari (le lisse et le strié, le fractal), Derrida (la différance, les temporalités) et la polémique de Jacques Bouveresse contre l'usage analogique de concepts scientifiques. Le contenu philosophique de ces auteurs est exposé dans « Espace et temps de Hegel à Deleuze » et « Espace, sens et différence : Lyotard, Deleuze, Derrida, Lacan, Foucault » (domaine « Philosophie de la nature ») ; on ne regarde ici que la validité de leurs emplois en géographie.",
        },
        { b: "h", t: "La controverse Bouveresse-Deleuze" },
        {
          b: "p",
          t: "Gilles Deleuze et Félix Guattari soutiennent, dans *Qu'est-ce que la philosophie ?* (1991), que la philosophie se définit par la création de concepts. Jacques Bouveresse (*Prodiges et vertiges de l'analogie*, 1999, qui s'inscrit dans le sillage de l'affaire Sokal de 1996) lui répond sur deux points : il reproche à Deleuze son mépris de la logique, et il refuse que seule la philosophie crée des concepts, car la science en crée aussi. Il ajoute que des concepts scientifiques (le théorème d'incomplétude de Gödel, la topologie, la relativité) n'ont d'importance philosophique que s'ils sont bien compris.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Importer un concept scientifique en philosophie suppose de le comprendre.",
            "Les emprunts de certains philosophes français (Gödel, topologie, relativité) sont des contresens.",
            "Donc leur usage est rhétorique et non argumentatif.",
          ],
        },
        {
          b: "p",
          t: "Le cours renvoie la symétrie : si un concept scientifique mal compris ne peut servir la philosophie, un concept philosophique bien compris peut servir la science. Une réponse possible à Bouveresse est que l'usage métaphorique ou créatif d'un concept n'est pas un contresens quand il se donne pour tel : le tort commence quand la métaphore est présentée comme un argument et sert de preuve. La conclusion (3) de l'argument ci-dessus ne vaut donc que pour les emplois qui prétendent démontrer.",
        },
        {
          b: "piege",
          titre: "Ne pas faire dire à Bouveresse le contraire",
          t: "Bouveresse ne soutient pas que seule la philosophie peut créer des concepts : c'est la thèse qu'il combat. Il soutient que la science en crée aussi, et qu'on ne peut pas s'en servir sans la comprendre.",
        },
        { b: "h", t: "Trois emprunts à Deleuze en géographie" },
        {
          b: "cartes",
          items: [
            { titre: "Déterritorialisation (Kotkin, 2000)", t: "Un concept de Deleuze et Guattari servant à décrire les migrations des élites périurbaines : économie urbaine." },
            { titre: "Lisse et strié (Grison, 2002)", t: "Pour distinguer des figures géographiques selon qu'elles relèvent d'un espace-temps lisse (ouvert, nomade) ou strié (quadrillé, mesuré) : histoire des figures spatiales." },
            { titre: "La carte comme processus (Hanna et Del Casino, 2003)", t: "Les cartes touristiques comme un « map space » toujours incomplet, une territorialisation différée : critique de l'idéologie des cartes." },
          ],
        },
        {
          b: "p",
          t: "Comment évaluer de tels emprunts ? Une méthode raisonnable consiste à exiger du concept importé qu'il permette une prédiction ou une distinction empirique nouvelle, que la notion plus pauvre ne permettait pas, et à vérifier qu'il n'est pas simplement une redescription poétique de ce que l'on savait. C'est le critère de fécondité empirique, qu'on retrouve dans « Réfutabilité, démarcation et critique de la falsification ». Aucun des trois emplois ci-dessus n'est invalidé d'avance ; aucun n'est validé par le prestige de son auteur.",
        },
        { b: "h", t: "Un exemple en mathématiques : le fractal pris pour un espace lisse" },
        {
          b: "p",
          t: "Dans *Mille plateaux* (1980), Deleuze et Guattari discutent l'espace mathématique et, selon la lecture du cours, proposent de tenir un espace fractal pour un espace lisse, et de dire qu'un espace de dimension entière est strié, un espace de dimension fractionnaire lisse. Le cours objecte que l'objet fractal est au contraire rigoureusement déterminé : un motif précis se répète à toute échelle, de sorte qu'on peut calculer sa dimension. Voici de quoi vérifier.",
        },
        {
          b: "def",
          titre: "auto-similarité et dimension de similarité",
          t: [
            "Un ensemble est **auto-similaire** si N copies réduites d'un même rapport r le reproduisent. Sa **dimension de similarité** D est donnée par N·r^D = 1, soit D = ln N / ln(1/r).",
            "Segment : N = 2, r = 1/2, D = 1. Carré : N = 4, r = 1/2, D = 2. Ensemble de Cantor : N = 2, r = 1/3, D = ln 2 / ln 3, soit environ 0,631. Flocon de Koch : N = 4, r = 1/3, D = ln 4 / ln 3, soit environ 1,262. Tapis de Sierpinski : N = 8, r = 1/3, D = ln 8 / ln 3, soit environ 1,893.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que cela montre, ce que cela ne montre pas",
          t: "La caractérisation du cours (une relation constante entre le nombre de composantes et le facteur de division) décrit l'auto-similarité *exacte*. Les fractales naturelles (côtes, réseaux fluviaux) ne sont qu'approximativement auto-similaires sur une plage d'échelles. Quant à l'assimilation « dimension entière = strié, fractionnaire = lisse » : c'est la thèse que le cours prête à Deleuze, discutée ; elle ne se déduit pas de la définition mathématique, qui ne dit rien de l'usage nomade ou quadrillé d'un espace. Un emprunt peut être fécond sans être exact ; il ne doit pas se présenter comme une conséquence du théorème.",
        },
        {
          b: "histoire",
          titre: "René Thom et la topologie",
          t: "René Thom (1923-2002), mathématicien, publie *Stabilité structurelle et morphogenèse* (1972) et fonde la **théorie des catastrophes** : une étude topologique des changements brusques de forme dans un système qui varie continûment. Elle a inspiré, dans les années 1970-1980, une approche topologique des concepts en géographie. Pour la méthode expérimentale selon Thom et le débat avec Danchin, voir « Expérimentation, réductionnisme, systèmes et métascience ».",
        },
        { b: "h", t: "Derrida : trois temporalités et la validité" },
        {
          b: "p",
          t: "Jacques Derrida a forgé le mot **différance** (conférence de 1968, recueillie dans *Marges de la philosophie*, 1972) : le sens n'est jamais présent à lui-même ; il naît d'écarts et de renvois, et il est toujours différé (voir « Le langage et le signe »). Le cours en tire des conséquences pour la science, présentées comme sa lecture à lui, non comme des thèses de Derrida.",
        },
        {
          b: "def",
          titre: "les trois temps de la science (lecture du cours)",
          t: [
            "**Le temps de l'objet** étudié : géologique, social, historique.",
            "**Le temps de l'énoncé scientifique** : daté, révisable, publié à un moment.",
            "**Le temps du débat public** : celui des scientifiques comme citoyens et de la société qui décide.",
            "Ces temporalités ne coïncident pas : il n'y a pas de présent qui coïncide avec un autre, et la validité d'un énoncé ne se fonde pas sur un critère de réception temporelle. Elle ne dépend pas de la date de sa réception.",
          ],
        },
        {
          b: "p",
          t: "Le cours en déduit que la science ne peut imposer son rythme au débat démocratique. Ce qui se défend : un résultat est valide indépendamment de la date à laquelle on l'accepte, et l'urgence politique (le climat, par exemple) ne rend pas plus vrai ce qui est incertain. Ce qui se discute : la conséquence qu'une urgence ne peut jamais justifier une décision avant que le débat ne soit achevé.",
        },
        { b: "h", t: "Une dérive vers l'induction, à examiner" },
        {
          b: "p",
          t: "Le cours commente : si être présent, c'est n'être pas soi, et si le présent n'est ni un passé ni un futur modifié, alors la connaissance du passé n'implique rien sur l'avenir ; et les processus actuels n'indiquent rien des processus passés, de sorte que l'analogie est critiquable.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le présent ne se réduit ni au passé ni au futur.",
            "Donc rien dans le passé ne garantit le futur.",
          ],
        },
        {
          b: "p",
          t: "C'est une extrapolation de l'auteur. Derrida traite de la constitution du sens, non de l'induction ; le passage de (1) à (2) est faible, et la **différance** n'établit pas logiquement que l'induction est invalide. Les vrais enjeux sont ailleurs : le problème de l'induction de Hume (voir « Induction, abduction, confirmation et probabilité ») et, en géologie, l'**actualisme**, selon lequel les processus que l'on observe aujourd'hui rendent compte des événements passés (la formule « le présent est la clef du passé » résume l'actualisme que Charles Lyell développe dans ses *Principes de géologie*, 1830-1833). L'actualisme est un principe de méthode discuté : on peut le tenir pour une hypothèse d'uniformité (voir le principe d'uniformité de la nature dans le chapitre sur l'induction), qui admet des exceptions (impacts d'astéroïdes, glaciations rapides).",
        },
        { b: "h", t: "Origine, convergence et héritages" },
        {
          b: "p",
          t: "Autre lecture géographique : une origine qui suppose plusieurs causes n'est plus une origine, mais une **convergence** de forces en un lieu et un temps (« non simple, donc non originaire »). Les traces de rétention et de protension (termes de Husserl, repris par Derrida) correspondent en géographie aux **héritages**, constitutifs du rapport au temps. Cette interprétation est celle de l'auteur ; elle a une conséquence : valoriser le système (le jeu des échelles) et dévaloriser le lieu comme source, tout en redonnant de la valeur à l'échelle locale comme lieu de convergence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Héritage", t: "Ce qu'un état passé laisse dans un état présent : formes bâties, parcellaires, institutions, représentations." },
            { titre: "Résilience", t: "Capacité d'un système à retrouver un état comparable après une perturbation." },
            { titre: "Inertie", t: "Persistance d'un état malgré les causes qui devraient le modifier." },
            { titre: "Échelle", t: "Niveau d'organisation et de mesure auquel un phénomène est décrit ; elle ne se réduit pas à un rapport de réduction sur la carte." },
          ],
        },
        { b: "h", t: "Une science démocratique ?" },
        {
          b: "p",
          t: "Dernier pas du cours : la différance implique la non-coïncidence du fait et du savoir ; elle disqualifie une raison qui se fonde sur l'expérience du passé ou sur le calcul de l'avenir, et exige une validité fondée sur l'actuel, sans présupposer qu'il a une valeur. L'exigence de validité est spatialement universelle ; l'exigence démocratique de souveraineté impose une discussion continuelle. La science devient donc un dialogue entre scientifiques, ouvert à toute la société, sans que tous aient la même compétence.",
        },
        {
          b: "piege",
          titre: "Démocratiser le débat, pas la preuve",
          t: "Il faut séparer deux choses. Démocratiser le **débat** (qui décide de ce qu'on étudie, de ce qu'on fait des résultats, de qui est informé) est légitime. Démocratiser la **preuve** ne l'est pas : une démonstration ne se vote pas, et la vérité d'un résultat ne dépend pas du nombre de ceux qui l'acceptent. Pour les formes d'une science en démocratie, voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (section sur Latour).",
        },
        {
          b: "retenir",
          t: [
            "Bouveresse : un concept emprunté doit être compris ; l'usage métaphorique est licite s'il se déclare tel.",
            "Un concept importé se juge à sa fécondité empirique, non au prestige de l'auteur.",
            "Fractal : exactement déterminé, de dimension de similarité ln N / ln(1/r) ; en faire un espace lisse est une thèse discutée.",
            "Trois temporalités : de l'objet, de l'énoncé, du débat public. La validité ne dépend pas de la date de réception.",
            "La différance n'est pas un argument contre l'induction.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "outil",
      titre: "L'espace comme outil conceptuel et science constituée",
      blocs: [
        {
          b: "p",
          t: "C'est la conclusion du cours. L'auteur y défend que l'espace est un outil conceptuel et non une chose tangible : une définition ne lui convient pas ; ce qui importe est de savoir comment l'outil fonctionne et à quoi il sert. Il dit suivre Bouveresse et Hottois pour la science, Deleuze pour l'espace, et reconnaît que ces positions ne sont pas semblables.",
        },
        { b: "h", t: "Le sens, c'est l'usage" },
        {
          b: "p",
          t: "La position repose sur Ludwig Wittgenstein. Dans les *Recherches philosophiques* (1953), il écrit que, pour une grande classe de cas, le sens d'un mot est son usage dans le langage (§ 43), et qu'un concept peut fonctionner sans définition, par des **ressemblances de famille** (§ 66-67) : des cas voisins se ressemblent par des traits qui se croisent, sans qu'aucun trait ne soit commun à tous. Cette thèse est examinée dans « Définir, nommer, employer les mots » (domaine « Philosophie du langage »). Ici, elle sert d'antidote à la définition essentialiste, qui voudrait un trait unique commun à toutes les acceptions de « espace ».",
        },
        {
          b: "ex",
          titre: "Le jeu d'une définition rejetée",
          t: "On peut parler de l'espace d'un quartier, d'un espace de circulation, d'un espace d'accueil, d'un espace de mesure : aucun trait n'est commun à tous ces emplois, mais chacun ressemble à un autre. Exiger la définition unique serait refuser ce que l'usage fait déjà bien.",
        },
        { b: "h", t: "Un concept sans définition : un concept-postulat" },
        {
          b: "p",
          t: "Thèse finale du cours : « espace » est un mot chargé de sens non cohérents entre eux (extérieur radical et produit de la subjectivité) ; il ne peut être enfermé dans une définition ; il fonctionne comme une exigence théorique, un postulat implicite qui force à penser avec au moins deux logiques : une logique de la subjectivité (sociale, culturelle) et une logique physique (dispositifs scientifiques d'exploration et de cartographie).",
        },
        {
          b: "p",
          t: "Le rapprochement avec les concepts primitifs des mathématiques éclaire la thèse, et la limite. En géométrie, le point et la droite ne se définissent pas ; on les **axiomatise** : on pose des axiomes qui disent ce qu'on peut en faire. En théorie des ensembles, la notion d'ensemble est de même primitive. Mais la thèse du cours n'est pas axiomatique : elle est **pragmatique**. L'espace n'a pas d'axiomes qui le fixent ; il a des usages, et il manque de la clôture d'un système formel. Un concept-postulat de ce genre est donc plus souple et moins contrôlable qu'un concept primitif.",
        },
        { b: "h", t: "Où sont les quatre statuts ?" },
        {
          b: "cartes",
          items: [
            { titre: "Extérieur : la nature comme extérieur radical", t: "Pour avoir une science matérialiste de la nature, il faut poser que la nature existe indépendamment de nos représentations." },
            { titre: "Contenant : un contenant « jamais rempli »", t: "L'espace comme cadre de tout ce qui existe : « avide de mises en cause », dit le cours, parce qu'on ne le remplit jamais tout à fait." },
            { titre: "Construit : espace socio-culturel", t: "Les distances, les lieux, les territoires sont des productions de sociétés ; on y mesure, on y habite, on s'y reconnaît." },
            { titre: "Indéterminé : liberté de la recherche", t: "L'espace reste un mot ouvert pour que la recherche invente des questions sans se fermer sur une définition." },
          ],
        },
        { b: "h", t: "L'espace extérieur : la nature comme construction sociale ?" },
        {
          b: "p",
          t: "Premier statut : l'espace comme extérieur. Le cours discute ici l'**idéologie environnementale** : une position selon laquelle la nature est elle-même une représentation sociale. Des exemples : le lever et le coucher du soleil, la couleur de la mer. La nature serait un construit social, et les sciences de la nature des sciences d'une représentation ; l'espace comme construction sociale lui donnerait son étendue et sa visibilité, d'autant que le réchauffement climatique anthropique conduit à penser la nature comme transformée par l'humanité. L'auteur juge cette position idéaliste.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nos catégories sur la nature sont socialement construites.",
            "Donc la nature, comme objet de savoir, l'est aussi.",
          ],
        },
        {
          b: "p",
          t: "L'objection de l'auteur est une distinction : confondre le **concept** de nature et la **réalité** qu'il désigne. Que nos concepts soient fabriqués ne dit pas que la chose le soit. Le concept de « planète » a été reformulé par l'Union astronomique internationale en 2006 ; Pluton n'a pas changé de nature ce jour-là (voir « Sens, référence, vérité et signification »). La conclusion (2) n'est donc vraie que si l'on précise : *comme objet de savoir*, la nature est toujours pensée avec des catégories humaines, ce qui laisse ouverte la question de ce qui lui résiste.",
        },
        {
          b: "p",
          t: "Plus loin, le cours va jusqu'à soutenir que toute approche théorique en philosophie critique et toute représentation de la nature est illusion, qui dérive vers des discours partisans, et que le seul moyen d'éviter l'écueil est de considérer la nature comme un extérieur radical à la société, les représentations étant des constructions socio-culturelles. C'est une opinion de l'auteur, appuyée sur l'étude de discours depuis Zénon jusqu'à Bergson. Reconstruction :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les représentations de la nature dépendent des rapports de force sociaux.",
            "Donc elles ne disent rien de la nature.",
            "Donc il faut poser la nature comme extérieure.",
            "Donc il faut une idée de l'espace qui permette cette extériorité.",
          ],
        },
        {
          b: "p",
          t: "Deux points faibles. Le passage de (1) à (2) est non démontré : une représentation peut dépendre de rapports de force et dire quelque chose de vrai (voir le sophisme génétique plus haut). Le passage de (2) à (3) suppose qu'on puisse accéder à une nature non représentée, ce que le constructivisme conteste. Cela dit, la position finale (la nature comme extérieur posé par principe) ressemble à un postulat de méthode plus qu'à une conclusion ; c'est cohérent avec la thèse du concept-postulat.",
        },
        {
          b: "rem",
          titre: "Matérialisme méthodologique et finalité (apologétique)",
          t: [
            "Le cours cite une tribune parue dans *Le Monde* en février 2006, signée par des scientifiques, qui distingue le **matérialisme méthodologique** (règle de travail : n'expliquer les phénomènes que par des causes naturelles) du **matérialisme scientifique** (thèse métaphysique : seul existe le matériel), et soutient que l'acceptation du premier n'impose pas le second. La distinction est exposée dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (section sur le contrat tacite du chercheur) ; on ne la répète pas.",
            "Ce que le cours en tire : la science au sens strict ne dit rien de la finalité. Aucun argument scientifique ne prouve ni sa présence ni son absence ; le débat reste ouvert, et le choix de l'hypothèse (un sens uniquement matériel ou une dimension spirituelle) est légitime. Cet usage est utile à l'apologétique, à une condition : en rester à ce que l'argument montre. Il montre que *la science n'interdit pas* la question du dessein ; il ne prouve pas l'existence de Dieu. La tradition du kalām distingue de même l'enquête sur les causes naturelles et la question de l'agent ultime (voir « Causalité naturelle et divine, occasionnalisme »). Inversement, aucun résultat scientifique ne démontre qu'il n'y a pas de finalité : « La méthode scientifique démontre qu'il n'y a pas de finalité dans la nature » est un passage illégitime de la règle à la thèse.",
          ],
        },
        { b: "h", t: "L'espace construit : mesurer, cartographier, « faire lieu »" },
        {
          b: "p",
          t: "Troisième statut : l'espace construit socio-culturellement se détermine par la pratique du terrain. Le cours cite la **cellule sédimentaire** (portion de littoral à bilan sédimentaire fermé), les **systèmes d'information géographique** (SIG : des couches d'information superposables), les cartes à diverses échelles, la **distance-temps** et la **métrique**.",
        },
        {
          b: "def",
          titre: "métrique (distance)",
          t: "Une **métrique** sur un ensemble est une fonction d qui à deux éléments x et y associe un nombre d(x, y) tel que : d(x, y) ≥ 0 ; d(x, y) = 0 si et seulement si x = y ; d(x, y) = d(y, x) (symétrie) ; d(x, z) ≤ d(x, y) + d(y, z) (inégalité triangulaire). La distance euclidienne en est un cas ; ce n'est pas le seul.",
        },
        {
          b: "ex",
          titre: "Une distance-temps qui n'est pas une métrique",
          t: "Dans un réseau où aller de A à B prend 20 minutes et de B à A 35 minutes (sens uniques, pentes, correspondances), la distance-temps n'est pas symétrique : ce n'est pas une métrique au sens strict, mais une quasi-distance. On ne peut donc pas parler de « la » distance entre A et B sans préciser le sens du trajet. Le choix d'une métrique est déjà un choix sur ce qu'on appelle espace.",
        },
        {
          b: "p",
          t: "Pour le Land Art, Volvey (2008) note que sa spécificité est sa spatialité, une façon de « faire l'espace » : l'objet d'art est « du lieu », avec le lieu, un objet-lieu ; art et géographie doivent « faire lieu » ensemble. **Faire lieu** veut dire produire du lieu par une pratique, non occuper un lieu préexistant. Voir « L'espace dans les arts », section sur le land art.",
        },
        { b: "h", t: "Science constituée et discours en cours" },
        {
          b: "def",
          titre: "science constituée et discours scientifique en cours",
          t: [
            "La **science constituée** est un corpus de savoirs stabilisés, vérifiés par expertise : la Terre tourne, le climat change, le niveau de la mer s'élève. C'est la vision « techniciste » qu'on prête à Hottois.",
            "Le **discours scientifique en cours** est un dispositif relatif de visibilités (selon Foucault) : ce qu'on cherche, avec quelles questions, à quelle époque.",
          ],
        },
        {
          b: "p",
          t: "Le cours prend une analogie : le musée et le tableau nouveau, qui n'est pas encore au musée. Deux logiques coexistent. La logique « dure » : expertises croisées, vérifications, critiques, expérimentations sous le contrôle des pairs. La recherche d'**innovation** : décaler les questions, faire de nouvelles hypothèses, critiquer l'acquis. Cela rejoint la distinction de Hans Reichenbach (*Experience and Prediction*, 1938) entre **contexte de découverte** et **contexte de justification**, et la distinction de Kuhn entre science normale et révolution (*La structure des révolutions scientifiques*, 1962 ; voir « Paradigmes, incommensurabilité et choix des théories »). Hottois y ajoute la technoscience (*Le signe et la technique*, 1984).",
        },
        {
          b: "piege",
          titre: "« Stabilisé » ne veut pas dire « infaillible »",
          t: "La science constituée est révisable : elle est stabilisée, non définitive (voir « Faillibilisme et histoire des réfutations »). Réciproquement, qu'un discours soit « en cours » ne le rend pas faux : il n'a simplement pas encore subi l'épreuve des pairs. Le cours précise enfin que l'espace est un « contenant jamais rempli », et que la stabilisation exige des **instances de validation** (évaluation par les pairs, politique de la science, débat dans des revues comme *EspacesTemps.net*).",
        },
        { b: "h", t: "Le chercheur est produit par ce qu'il étudie" },
        {
          b: "p",
          t: "Une thèse de l'auteur, de type subjectiviste : le scientifique est produit par ce qu'il étudie ; la recherche invente des idées qui changent le sens de la vie des chercheurs. La pratique scientifique transforme celui qui la pratique. À bien situer : cette thèse porte sur le **contexte de découverte** (la psychologie et l'histoire du chercheur). Elle ne dit rien du **contexte de justification**, où l'on demande si un énoncé est vrai ; on ne peut pas passer de l'une à l'autre.",
        },
        { b: "h", t: "Pluralisme méthodologique et cohérence" },
        {
          b: "p",
          t: "Le cours défend une **pratique réflexive** où cohabitent des critères logiques, esthétiques, sociaux, naturalistes et l'inconscient ; où le modèle n'a pas de privilège sur l'intuition ni l'intuition sur le modèle ; et où la production scientifique n'est ni cohérente ni neutre par nature quand elle naît dans l'esprit d'un chercheur. C'est un pluralisme méthodologique dont Feyerabend (*Contre la méthode*, 1975) donne une version extrême : « tout est bon », voir « Faillibilisme et histoire des réfutations » (section sur Feyerabend).",
        },
        {
          b: "p",
          t: "La contre-thèse est logique : une théorie incohérente prouve tout (le principe d'explosion, présenté dans le chapitre « L'explosion et son refus » de la logique « Logiques paraconsistantes »). Pour concilier : les sources d'une idée peuvent être hétérogènes (rêve, intuition, goût, calcul) ; l'énoncé final soumis à validation, lui, doit être cohérent. Le pluralisme porte sur la découverte ; l'exigence de cohérence porte sur la justification.",
        },
        { b: "h", t: "Trois postures du géographe" },
        {
          b: "p",
          t: "Le cours conclut sur une image : le géographe est un personnage à plusieurs facettes, voyageur émerveillé, participant brassé par ce qu'il étudie, observateur incorruptible (le texte renvoie à Henri Michaux), d'où une « utopie stimulante ». L'espace et ses détours, d'une part ; la rigueur scientifique institutionnelle, de l'autre. Maxime tirée de ce passage : la rigueur d'une science de l'espace suppose de tenir ensemble ces trois postures, émerveillement, participation, observation.",
        },
        {
          b: "retenir",
          t: [
            "Le sens d'« espace » est son usage ; ses acceptions se tiennent par ressemblances de famille (Wittgenstein).",
            "Concept-postulat : comme point ou ensemble, on ne le définit pas ; mais, à la différence d'eux, on ne l'axiomatise pas : la thèse est pragmatique.",
            "Concept et chose : un concept socialement construit ne désigne pas forcément une chose construite.",
            "Matérialisme méthodologique et finalité : la science ne dit rien de la finalité, ni pour ni contre ; ne pas en faire une preuve de Dieu.",
            "Une métrique est symétrique et vérifie l'inégalité triangulaire ; une distance-temps peut ne pas l'être.",
            "Science constituée et discours en cours ; découverte et justification ; pluralisme des sources et cohérence de l'énoncé final.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "relativite",
      titre: "Relativité, expériences et univers",
      blocs: [
        {
          b: "p",
          t: "Le cours consacre plusieurs séances à la façon dont Bergson, puis les physiciens, ont pensé l'espace à partir de la relativité. Les chapitres du domaine « Philosophie de la nature » traitent de ce que Bergson et Einstein ont dit de l'espace et du temps ; ici, on met à l'épreuve ce que le cours en retient, avec des corrections.",
        },
        { b: "h", t: "Une loi est un instantané" },
        {
          b: "p",
          t: "Dans *L'évolution créatrice* (1907), Henri Bergson écrit en substance que toute loi statique est un point de vue provisoire sur une loi dynamique : le savoir change avec le temps. Les lois scientifiques sont des **instantanés** de processus changeants. C'est une thèse sur le statut des lois, qui rejoint le faillibilisme : voir « Faillibilisme et histoire des réfutations ».",
        },
        { b: "h", t: "L'expérience de Michelson et Morley, rectifiée" },
        {
          b: "p",
          t: "Dans *Durée et simultanéité* (1922), Bergson décrit l'expérience de Michelson et Morley. Le cours la résume en un dispositif à deux bras perpendiculaires, deux rayons qui reviennent en même temps quel que soit le mouvement, en concluant à l'invariance de c, à une contraction de l'espace et à un ralentissement du temps. Cette présentation mêle le résultat et son interprétation, et contient une erreur ; voici l'exposé correct.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "En 1887, Albert Michelson et Edward Morley comparent, avec un interféromètre, le temps d'aller-retour de la lumière le long de deux bras perpendiculaires.",
            "Si la Terre se déplaçait dans un éther immobile, on attendrait un décalage des franges d'interférence quand on tourne l'appareil.",
            "On observe un résultat nul : le mouvement de la Terre par rapport à l'éther est indétectable.",
            "Interprétations : la contraction des longueurs (FitzGerald, Lorentz), par laquelle un bras en mouvement se raccourcit dans le sens du mouvement ; la relativité restreinte d'Einstein (1905), où la vitesse de la lumière est la même dans tous les référentiels inertiels, sans éther.",
          ],
        },
        {
          b: "def",
          titre: "facteur de Lorentz",
          t: "Pour un mobile de vitesse v, le **facteur de Lorentz** est γ = 1 / √(1 − v²/c²). Une durée est dilatée d'un facteur γ (un phénomène qui dure une seconde « propre » dure γ secondes pour un observateur par rapport auquel il se meut) ; une longueur est contractée d'un facteur 1/γ dans le sens du mouvement.",
        },
        {
          b: "piege",
          titre: "La dilatation du temps n'est pas proportionnelle à v²/c²",
          t: "Le cours écrit que « le temps s'est ralenti en proportion du rapport v²/c² ». C'est inexact : la dilatation est en 1/√(1 − v²/c²). Pour v très petit devant c, on a l'approximation γ ≈ 1 + v²/(2c²), ce qui est autre chose qu'une proportion. Exemple : pour v = 0,6 c, on a √(1 − 0,36) = 0,8, donc γ = 1,25 : une seconde propre dure 1,25 seconde pour l'observateur au repos. Le raisonnement de Bergson dans *Durée et simultanéité* est plus subtil que le résumé du cours : il discute la simultanéité relative et traite les « lignes d'espace » comme des symboles.",
        },
        {
          b: "rem",
          titre: "Une expérience, plusieurs lectures",
          t: "L'expérience de 1887 n'a pas été reçue immédiatement comme la réfutation de l'éther ; la contraction de Lorentz permettait de sauver l'éther (voir « Réfutabilité, démarcation et critique de la falsification », section sur Lakatos). On ne passe pas de l'expérience à la théorie sans un travail d'interprétation (voir « Faillibilisme et histoire des réfutations » pour le temps et l'espace absolus).",
        },
        { b: "h", t: "Des preuves expérimentales" },
        {
          b: "p",
          t: "Le cours cite des horloges placées sur une tour, le GPS et des images satellitaires comme preuves expérimentales. Précisions : la dilatation gravitationnelle du temps (une horloge en haut d'une tour avance un peu plus vite que celle d'en bas) a été mesurée par Robert Pound et Glen Rebka en 1959-1960 à Harvard, puis par des horloges atomiques ; en 1971, Hafele et Keating ont embarqué des horloges atomiques sur des vols commerciaux. Dans le système GPS, l'effet gravitationnel avance les horloges des satellites d'environ 45 microsecondes par jour, l'effet de leur vitesse les retarde d'environ 7 : il reste une avance d'environ 38 microsecondes par jour. Sans correction, l'erreur de position dériverait de plusieurs kilomètres par jour.",
        },
        { b: "h", t: "La forme de l'univers" },
        {
          b: "p",
          t: "Le cours affirme que la science ne sait pas si l'univers est infini, s'il se contracte ou se dilate, et qu'on ne sait rien de sa forme. L'état des connaissances est plus précis : les mesures cosmologiques actuelles (rayonnement fossile, observations de supernovae lointaines depuis 1998) favorisent un univers spatialement presque plat, en expansion accélérée. La question de l'infini reste ouverte : un univers plat peut être infini ou fini, selon sa topologie globale. Ce qu'on sait n'est donc ni rien ni tout : la science a des réponses à certaines questions et pas à d'autres, ce que le faillibilisme ne conteste pas.",
        },
        { b: "h", t: "Une expédition qui ne sait pas où elle va" },
        {
          b: "p",
          t: "Le cours cite les *Remarques philosophiques* (écrites en 1929-1930, publiées en 1964) de Wittgenstein : on trouverait étrange qu'une expédition géographique ne sache pas si elle a un but, donc si elle a un chemin ; c'est pourtant ce qui se passerait dans une « expédition mathématique ». Une recherche mathématique sans critère de solution n'est pas un problème : c'est la thèse du **vérificationnisme** de cette période (un énoncé n'a de sens que s'il existe une méthode pour le décider). Comme toute thèse de ce genre, elle est discutée : voir « Réfutabilité, démarcation et critique de la falsification » pour sa version scientifique.",
        },
        {
          b: "retenir",
          t: [
            "Michelson et Morley (1887) : résultat nul ; interprétations rivales (contraction, relativité).",
            "Facteur de Lorentz γ = 1/√(1 − v²/c²) ; pour v = 0,6 c, γ = 1,25.",
            "La dilatation n'est pas proportionnelle à v²/c².",
            "GPS : environ +45 −7 = +38 microsecondes par jour.",
            "Univers : spatialement presque plat, expansion accélérée ; infini ouvert.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "santos-mondial",
      titre: "La géographie à l'âge de la mondialisation (Santos)",
      blocs: [
        {
          b: "histoire",
          titre: "Milton Santos (1926-2001)",
          t: "Géographe brésilien, professeur à l'Université de São Paulo, auteur de travaux sur les villes du tiers monde (*Les villes du tiers monde*, 1971), sur l'espace (*L'espace partagé*, 1975) et sur la méthode (*Por uma geografia nova*, 1978). L'article étudié, « La géographie à la fin du XXe siècle : les nouveaux rôles d'une discipline menacée », paraît dans le numéro 102 (1984) de la *Revue internationale des sciences sociales*. Sa question directrice : dans un monde restructuré, une place particulière revient à la géographie, science de l'espace de l'homme ; faut-il croire à une géographie renouvelée ? Une discipline est dite **menacée** quand elle risque de disparaître ou de se diluer dans les autres sciences. Le volet de Santos sur la technoscience et la crise des sciences sociales est traité dans « Savoir et pouvoir : marchandisation, idéologie, discours » ; on ne regarde ici que sa théorie de l'espace.",
        },
        { b: "h", t: "De l'internationalisation à la mondialisation" },
        {
          b: "def",
          titre: "internationalisation et mondialisation (globalisation)",
          t: [
            "**Internationalisation** : extension des relations entre pays distincts, du commerce notamment, depuis le début du XVIe siècle.",
            "**Mondialisation** (ou **globalisation**) : phase nouvelle où la planète entière est le cadre des relations sociales (Samir Amin, *Classe et nation*, 1980). Le changement est qualitatif : on peut tout connaître et tout utiliser à l'échelle planétaire.",
          ],
        },
        {
          b: "p",
          t: "Santos rattache ce passage à la « grande transformation » de Karl Polanyi (*La grande transformation*, 1944), le passage à une économie de marché autorégulée ; pour les formes d'intégration économique de Polanyi, voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (section sur les trois phases de l'humanité).",
        },
        { b: "h", t: "Revoir les postulats" },
        {
          b: "p",
          t: "Plusieurs auteurs, cités par Santos, demandent de revoir les postulats hérités : Geoffrey Barraclough (1965) veut « revoir totalement » les postulats de notre vision du monde ; Katona et Strümpel (1978) critiquent l'étude des finances dans un cadre purement national ; Albert Bergesen (1980) propose de remplacer la sociologie fondée au XIXe siècle par une « vision systémique mondiale ». L'argument est simple :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le monde est interconnecté.",
            "Les disciplines pensent en cadres nationaux, hérités des sciences sociales du XIXe siècle.",
            "Donc il faut un cadre mondial.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Système mondial", t: "Interconnexion de sociétés nationales éloignées et disparates, par une division mondiale capitaliste du travail fondée sur le développement des forces productives à l'échelle du monde et menée par les États et les firmes transnationales." },
            { titre: "Société mondiale (Pettman, 1979)", t: "Étiquette voisine, qui insiste sur l'ensemble des relations sociales à l'échelle planétaire." },
            { titre: "Système global (Modelski, 1972)", t: "Étiquette voisine, tirée de l'analyse des relations internationales." },
            { titre: "Système mondial (Bergesen et Schoenberg, 1980)", t: "Version sociologique, proche de l'analyse du « système-monde » d'Immanuel Wallerstein." },
          ],
        },
        {
          b: "def",
          titre: "loi de la valeur mondialisée",
          t: "Chez Marx, la valeur d'une marchandise est déterminée par le temps de travail socialement nécessaire à la produire. Ernest Mandel (1980) soutient que, la production étant mondialisée, cette loi commande désormais la production totale par les techniques dominantes, en utilisant le travail scientifique universel que Marx avait prévu ; le marché est mondial.",
        },
        {
          b: "p",
          t: "Dans cette thèse, la mondialisation est **incomplète**, et Santos le dit. Objection : il n'y a pas de mondialisation des classes ni d'une moralité universelle (Bergesen, 1980 ; Navarro, 1982) ; les classes et les caractères des peuples sont encore définis territorialement. Une réponse partielle : les bourgeoisies transnationales créées par les multinationales (Sklar, 1977). La réponse de Santos : les États sont à la fois la porte d'entrée et la barrière des influences venues de l'extérieur, et ce qui n'est pas mondialisé est précisément la condition de la mondialisation.",
        },
        { b: "h", t: "L'importance retrouvée de l'espace" },
        {
          b: "p",
          t: "La globalisation de la société et de l'économie engendre la **mondialisation de l'espace géographique**, qui prend une nouvelle signification (Amin, 1980). Chaque composante de la société joue un rôle différent selon le moment. La nature se transforme dans sa totalité en force productive (Prestipino) : tous les lieux atteints entrent dans le processus productif. Il en suit des **sélectivités** : chaque lieu est utilisé selon des critères.",
        },
        {
          b: "def",
          titre: "sélectivité, virtualité, hiérarchie d'utilisation",
          t: [
            "**Virtualité** : possibilité inscrite dans un lieu, naturelle ou sociale, préexistante ou acquise.",
            "**Sélectivité** : chaque point devient important, en puissance ou en fait, selon ses virtualités.",
            "**Hiérarchie d'utilisation** : l'ordre selon lequel les lieux sont utilisés. Avec la mondialisation de la production, les possibilités de chaque lieu s'affirment au niveau mondial.",
          ],
        },
        {
          b: "p",
          t: "Thèse : **plus le capital est mobile, plus les différences entre les lieux comptent**. Raison : un capital qui peut aller partout compare tous les lieux et choisit à distance le plus rentable ; quand la mobilité est faible, les contraintes locales absorbent une partie des différences. Santos cite la tendance à la fixation mondiale des coûts de production et à l'égalisation des taux de profit par la mobilité du capital (Mandel, 1978), l'importance stratégique des différenciations géographiques (Yves Lacoste, 1977) et la subordination des projets locaux aux contraintes mondiales (Ross, Shakow et Susman, 1980). Le paradoxe n'est qu'apparent : l'uniformisation du cadre accroît la valeur des écarts.",
        },
        {
          b: "def",
          titre: "système technique mondial",
          t: "Ensemble technique homogène et systémique, commandé par des relations internationales mondialisées : institutions supranationales, firmes transnationales, organismes bureaucratiques centralisés, transports et communications.",
        },
        {
          b: "rem",
          titre: "La technique n'est pas neutre dans ses effets (apologétique)",
          t: "Santos montre que des techniques utilisées partout sans égard aux systèmes locaux de ressources créent des distorsions et des inégalités, et imposent à chaque lieu des combinaisons particulières. Le problème est de reconnaître l'effet de ces superpositions sur chaque société. Une technique n'a donc pas les mêmes effets partout : ce qu'elle produit dépend du milieu récepteur. L'argument sert à l'éthique de la technique (voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société », section sur la technoscience) : on ne peut pas juger un instrument sans le milieu où il est employé, y compris dans les débats de société où la tradition islamique est interrogée sur la technique.",
        },
        { b: "h", t: "Une géographie globale" },
        {
          b: "p",
          t: "L'idée n'est pas neuve : Carl Ritter (1779-1859) et Paul Vidal de la Blache (1845-1918), fondateurs de la géographie moderne, parlaient déjà de l'unité de la Terre. Kenneth Boulding tient la géographie pour la discipline qui a interprété la Terre comme phénomène global ; V. D. Dennison répond « oui et non ». La différence se fait entre l'**ambition** d'embrasser la totalité et sa **réalisation** (McConnell, 1982). Obstacle : les écoles nationales. La géographie physique a mieux réussi la globalisation que la géographie sociale, où les efforts de théorisation restent embryonnaires. Les villes mondiales sont des maillons de relations multiples (Santos, 1978). Dès 1950, J. F. Unstead appelait à bâtir une « géographie mondiale » ou « globale ».",
        },
        {
          b: "p",
          t: "Maintenant que l'espace entier est mondialisé, plus aucun point du globe n'est isolé : la théorie géographique doit changer d'échelle.",
        },
        { b: "h", t: "Pourquoi la géographie n'a pas réussi plus tôt" },
        {
          b: "p",
          t: "L'histoire de la géographie, de l'Antiquité au XIXe siècle, oscille entre la description et la généralisation. À la fin du XIXe siècle naît la volonté de théoriser, mais la géographie échoue à s'établir comme science : non par manque de talent, dit Santos, mais faute de conditions historiques. Le débat sur la *nature* de la géographie a été confondu avec celui de ses *prétentions scientifiques*, ce qui a occulté des préoccupations épistémologiques plus solides. Les conditions sont désormais réunies.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La théorie géographique suppose un objet effectivement mondial.",
            "Cet objet n'existait pas avant (la mondialisation de l'espace est récente).",
            "Donc les échecs passés s'expliquent par l'histoire et non par l'incompétence.",
          ],
        },
        {
          b: "p",
          t: "C'est une thèse **historiciste** : les conditions d'une science dépendent d'une phase historique. Elle n'est pas absurde (la chimie a attendu la balance précise), mais l'argument est fragile sur un point : l'objet réellement mondial *rend possible* la théorie ; il ne la *produit* pas. Il faut un travail conceptuel que les conditions seules n'assurent pas.",
        },
        { b: "h", t: "Conclusion de Santos : maturité historique" },
        {
          b: "p",
          t: "Santos conclut à l'importance renouvelée des sciences de l'espace de l'homme pour maîtriser les forces disponibles. Le bouleversement est général : redécoupage des territoires scientifiques, création de nouvelles disciplines, renouvellement des existantes ; les sciences se renouvellent à partir des réalités qui conditionnent leur développement. La mondialisation de l'espace donne enfin les conditions d'un corps conceptuel, d'un système de référence et d'une épistémologie, gage d'universalité permettant de comprendre chaque fraction de l'espace en fonction de l'espace global, et de réaliser une science critique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'objet de la géographie est devenu réellement mondial.",
            "Une science se constitue quand son objet le permet.",
            "Donc la géographie peut enfin devenir une science théorique et critique.",
          ],
        },
        {
          b: "def",
          titre: "maturité historique (d'une discipline)",
          t: "L'ensemble des données nouvelles que l'histoire du monde impose à l'histoire de la discipline : non un âge de la discipline, mais l'état de son objet.",
        },
        {
          b: "retenir",
          t: [
            "Internationalisation : relations entre nations. Mondialisation : la planète comme cadre des relations sociales.",
            "Plus le capital est mobile, plus les différences entre lieux comptent (sélectivités).",
            "La mondialisation est incomplète : ce qui n'est pas mondialisé en est la condition.",
            "Santos : une science se constitue quand son objet le permet ; la mondialisation donne à la géographie sa maturité historique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "santos-espace",
      titre: "L'espace, la théorie et les catégories (Santos)",
      blocs: [
        { b: "h", t: "Qu'est-ce qu'une théorie ?" },
        {
          b: "def",
          titre: "théorie (conception réaliste, selon Santos)",
          t: "Un système bâti en pensée dont les catégories reproduisent la structure qui assure l'enchaînement des faits. Un système de réalités suppose une légalité : une structuration et une loi de fonctionnement. La théorie est donc une explication, une construction de pensée dont les catégories reflètent la structure objective de ce qu'elle explique.",
        },
        {
          b: "rem",
          titre: "Deux sens de « théorie »",
          t: "Santos parle d'une théorie scientifique réaliste ; la logique parle d'un ensemble de formules clos par conséquence, que présente le chapitre « Théories et modèles » de la logique « Logique des prédicats ». Le premier sens porte sur le rapport de la théorie au monde ; le second sur sa forme. Les deux ne se contredisent pas, mais on ne peut pas passer de l'un à l'autre sans précaution.",
        },
        { b: "h", t: "L'espace : ni chose, ni système de choses" },
        {
          b: "def",
          titre: "espace (selon Santos)",
          t: [
            "L'espace n'est ni une chose, ni un système de choses : c'est une **réalité relationnelle**, faite des choses et des relations ensemble (Adebayo Mabogunje, 1980).",
            "Il se définit par rapport à la nature et à la société médiatisées par le travail : c'est un **ensemble indissociable** d'un arrangement d'objets géographiques (naturels et sociaux) et de la vie qui les anime, la société en mouvement. Le contenu (la société) n'est pas indépendant de la forme (les objets géographiques) ; chaque forme contient une fraction du contenu : l'espace est un ensemble de **formes-contenus**.",
          ],
        },
        {
          b: "p",
          t: "Santos s'oppose ainsi à la conception **absolue** (l'espace est un récipient, comme chez Newton) et se rapproche de la conception **relationnelle** (l'espace est constitué par les relations entre les objets, comme chez Leibniz) ; ces conceptions sont exposées dans « Du cosmos médiéval à Newton et Leibniz ». Chez Santos, la relation est sociale : l'espace est une réalité sociale et non un simple contenant.",
        },
        { b: "h", t: "La totalité, l'être et l'existence" },
        {
          b: "p",
          t: "Santos s'appuie sur la notion de **totalité** : chez Kant (*Critique de la raison pure*, 1781), la catégorie d'*Allheit* est la pluralité considérée comme unité ; chez Antonio Labriola (1902) et Emilio Sereni (1971), c'est l'unité de la diversité. L'unité est une essence nouvelle ou renouvelée, dont la vocation est de passer de la **puissance à l'acte**. Chez Aristote, passer de la puissance à l'acte, c'est réaliser une possibilité (voir « Substance, accident, matière et forme » du domaine « Métaphysique »). Le contenu essentiel d'une société est donc, dit Santos, « son présent non encore réalisé ».",
        },
        {
          b: "p",
          t: "Il propose aussi une lecture de l'**être** et de l'**existence** : l'être (la société) est métamorphosé en existence (l'espace) par ses propres déterminations ; chaque forme devient une forme-contenu, individu séparé capable d'influencer le changement social. Il lit la *Phénoménologie de l'esprit* de Hegel (1807) comme la transformation d'une société totale en espace total, avec une évolution contradictoire de la société et de l'espace. Remarque : c'est une interprétation personnelle de Santos, non une thèse de Hegel ; pour la distinction être/existence, voir « L'être, l'existence et l'essence ».",
        },
        { b: "h", t: "Universel, particulier, singulier ; forme, fonction, processus, structure" },
        {
          b: "p",
          t: "Selon Santos, la globalisation *empirise* les catégories : l'unicité du monde n'était pas saisissable, l'universalité devient empirique. Certaines catégories philosophiques peuvent être transcrites en langage géographique : universalité, particularité, singularité ; forme, fonction, processus, structure. L'opposition entre paysage et société, ou entre paysage et espace, reste insuffisamment travaillée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Universel", t: "Valable partout. Exemple : la ville comme type." },
            { titre: "Particulier", t: "Valable pour une classe de cas. Exemple : la ville portuaire." },
            { titre: "Singulier", t: "Unique. Exemple : Marseille." },
            { titre: "Forme et fonction", t: "La forme est l'apparence ; la fonction, le rôle que l'objet joue." },
            { titre: "Processus", t: "Le devenir, la succession des changements." },
            { titre: "Structure", t: "L'organisation profonde ; Santos l'assimile à l'essence." },
          ],
        },
        {
          b: "p",
          t: "Il y ajoute un **renversement** : jusqu'ici, la totalisation se faisait d'abord dans l'esprit et incomplètement dans les faits ; aujourd'hui, elle a lieu d'abord dans les faits et les relations, avant de s'imposer à l'esprit. Les grands universels s'**empirisent** : la technique, indépendante du milieu récepteur et partout potentiellement la même, devient un **universel concret** (Stanislas Breton, 1968 ; Jean Ladrière, 1968). Un universel concret est, au sens hégélien, un universel qui existe dans ses déterminations particulières, par opposition à l'universel abstrait. L'universalité n'est plus seulement une idée de l'esprit : elle est aujourd'hui aussi un fait.",
        },
        {
          b: "rem",
          titre: "Une tension dans la thèse",
          t: "La technique est dite « partout potentiellement la même » (universel concret) et, plus haut, « différente dans ses effets selon le milieu récepteur ». Ces deux énoncés ne se contredisent pas : l'identité porte sur la technique considérée en elle-même, la différence sur ses effets. Il faut garder les deux niveaux séparés.",
        },
        { b: "h", t: "La dialectique de Santos" },
        {
          b: "p",
          t: "Santos parle d'une **paléodialectique** des géographes classiques, et cite la **loi zéro** de la dialectique d'Erwin Marquit (1981) : la loi de l'interconnexion universelle, qu'il tient pour vérifiable empiriquement, ainsi que le rôle de la contradiction dans l'élaboration de la connaissance (Sean Sayers, 1981-1982). Le **matérialisme dialectique** est ici la thèse que le monde est en interconnexion et en mouvement par contradictions. On peut contester qu'un principe aussi général soit « vérifiable empiriquement » : il est presque sûrement irréfutable au sens de Popper (voir « Réfutabilité, démarcation et critique de la falsification »), car aucune observation ne pourrait l'infirmer.",
        },
        { b: "h", t: "La redécouverte de la nature" },
        {
          b: "p",
          t: "Santos cite C. van Paassen (1957, d'après Olavi Granö, 1981) : l'homme atteint une connaissance **analytique** (par décomposition) et **synthétique** (par recomposition) de toute la nature, et une capacité d'utilisation globale. D'où une perspective nouvelle pour la géographie : travailler avec des lois universelles. Il ajoute que les grandes généralisations sont possibles et nécessaires : l'éventail des variables liées à un objet est beaucoup plus fourni (les relations croissent de façon exponentielle), les généralisations deviennent plus systématiques et plus affinées, et leur base est empirique. Pour le passage du fait particulier à la généralisation, voir « Induction, abduction, confirmation et probabilité ».",
        },
        { b: "h", t: "Des concepts universels ?" },
        {
          b: "p",
          t: "Pour Samir Amin (1980), les concepts valides sont ceux dont l'application est générale ; la valeur universelle du mode de production actuel est la base matérielle de concepts universels. Le mode de production féodal, tiré d'une partie de l'Europe, n'est pas universel ; Marx n'aurait pu atteindre certaines lois universelles à cause de son expérience limitée. Santos nuance : l'extraction de catégories universelles était souvent impossible faute d'internationalisation suffisante.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un concept est universel s'il est applicable partout.",
            "Un concept tiré d'une seule région ne peut l'être.",
            "Donc les concepts occidentaux ne sont pas universels par nature.",
          ],
        },
        {
          b: "p",
          t: "La prémisse 2 est trop forte : un concept peut être né d'un cas particulier et s'appliquer ailleurs (la notion de nombre est née en des lieux précis) ; on retombe sur l'argument génétique (voir plus haut). Le vrai critère est empirique : *ce concept s'applique-t-il en dehors de son lieu d'origine ?* On y retrouve la critique d'ethnocentrisme des théories du développement dans « Savoir et pouvoir : marchandisation, idéologie, discours ». Pour l'apologétique, le débat est utile quand on demande si des catégories comme « religion » ou « sécularisation », forgées dans un contexte précis, décrivent sans déformation d'autres traditions : on le teste par des cas, on ne le tranche pas d'avance.",
        },
        { b: "h", t: "Lieux uniques et monde global" },
        {
          b: "p",
          t: "Dernier débat de Santos : la géographie est-elle une « science des lieux » (Vidal de la Blache, Carl Sauer) ? Les lieux sont-ils uniques ? William Bunge (1966), « Locations are not unique » ; Pierre Gourou (1973), Grigg (1965), Kalesnik (1971), Preston James (1972) y répondent chacun à leur façon. Richard Hartshorne défend l'**exceptionnalisme** : la géographie décrit des lieux uniques, elle est **idiographique** ; Fred Schaefer (« Exceptionalism in geography », 1953) le critique au nom d'une science à lois, **nomothétique** (voir « Individualisme et holisme, explication et compréhension, valeurs »). Santos propose une réconciliation : plus les lieux se mondialisent, plus ils deviennent singuliers et uniques ; chaque lieu est différent mais lié à tous les autres par un nexus unique.",
        },
        {
          b: "def",
          titre: "totalité concrète",
          t: "Chez Georg Lukács (*Histoire et conscience de classe*, 1923) et Karel Kosík (*Dialectique du concret*, 1963), une réalité qu'on ne comprend qu'en la rapportant à l'ensemble dont elle fait partie ; la saisie de cette totalité se fait par une **dialectique concrète**. Pour Santos, le lieu est une partie du monde où se réalisent quelques-unes de ses possibilités ; il n'y a donc pas de contradiction entre unicité et globalité. Il cite Whitehead : la moindre agitation locale secoue l'univers entier.",
        },
        {
          b: "p",
          t: "L'argument tient si l'on ajoute une précision : l'unicité d'un lieu n'est pas celle d'un objet sans parenté ; elle tient à la combinaison de ses relations. Deux lieux ne sont pas uniques de la même manière qu'un nombre premier est unique.",
        },
        {
          b: "retenir",
          t: [
            "Théorie (Santos) : construction de pensée dont les catégories reflètent la structure objective de ce qu'elle explique.",
            "Espace : réalité relationnelle, ensemble de formes-contenus ; pas un récipient.",
            "Universel, particulier, singulier ; forme, fonction, processus, structure ; universel concret.",
            "Les concepts universels se testent par leur application, non par leur lieu d'origine.",
            "Unicité des lieux et globalité ne s'excluent pas : chaque lieu est singulier par sa place dans le tout.",
          ],
        },
      ],
    },
    // ───────────────────────────── 11
    {
      id: "regionale",
      titre: "Science régionale : histoire, régions, méthodes quantitatives",
      blocs: [
        {
          b: "p",
          t: "L'article de G. B. Benko, « La science régionale : trente ans d'évolution » (*Revue internationale des sciences sociales*, n° 102, 1984), complète le tableau : la géographie n'est pas seule à penser l'espace. La science régionale est une discipline née de l'économie, de la géographie et de l'aménagement ; son histoire montre comment une discipline naît, s'institutionnalise et se divise.",
        },
        {
          b: "def",
          titre: "science régionale",
          t: "Discipline-carrefour (économie, géographie, sociologie, science politique, anthropologie) qui examine principalement l'intervention humaine sur le territoire. Elle est une science de synthèse : à partir des données analytiques de spécialistes, elle dégage des lois fondamentales de la distribution des activités, et utilise au besoin les descriptions d'ingénieurs, de géologues, de météorologues, de biologistes. Son centre de gravité est l'**économie spatiale** : la localisation des activités économiques, le comportement spatial des firmes, la comptabilité territoriale.",
        },
        {
          b: "p",
          t: "La géographie humaine, selon Paul Claval, décrit et explique la répartition des hommes, de leurs actes et de leurs œuvres à la surface de la Terre ; dans les années 1950, elle est en mutation et forge de nouveaux instruments. Les sciences voisines découpent chacune leur objet : la sociologie, l'économie et la science politique mettent l'environnement physique et la vision spatiale en marge ; la science régionale donne la priorité à la connaissance des objectifs et des intérêts des groupes sociaux situés dans l'espace. L'**anthropologie** se divise en **anthropologie physique** (facteurs biologiques de l'être humain et rapport à l'environnement physique) et **anthropologie culturelle** (sociétés et cultures en disparition, éléments inconscients de la vie sociale, répartition géographique des peuples et des cultures) ; elle a influencé les sciences sociales d'après-guerre (modèles de politique de développement, plans). La science politique offre le support administratif et législatif du développement régional ; l'**aménagement du territoire**, élaboration politique et économique de l'espace, naît du souci des disparités régionales.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Organisation spatiale", t: "Économie spatiale, géographie économique et localisation, analyse foncière : où sont les activités, et pourquoi là ?" },
            { titre: "Organisation humaine", t: "Sociologie, anthropologie, écologie humaine : comment les groupes habitent et se perçoivent." },
            { titre: "Politique territoriale", t: "Science politique, aménagement du territoire, sociologie politique du développement : comment on décide de l'espace." },
          ],
        },
        {
          b: "rem",
          titre: "La figure de l'article",
          t: "Benko dessine un schéma où la science régionale occupe le centre, entouré de ces disciplines. La figure est illisible dans l'extraction du texte ; les trois pôles ci-dessus en sont une reconstruction, d'après les pages 139-140 et les quelques légendes lisibles.",
        },
        { b: "h", t: "Histoire : de von Thünen à Isard" },
        {
          b: "cartes",
          items: [
            { titre: "Johann Heinrich von Thünen (1826)", t: "*Der isolierte Staat* : anneaux de production autour d'une ville isolée, selon le coût de transport." },
            { titre: "Alfred Weber (1909)", t: "*Über den Standort der Industrien* : théorie de la localisation industrielle." },
            { titre: "Walter Christaller (1933)", t: "Théorie des lieux centraux : hiérarchie des villes selon les services qu'elles fournissent." },
            { titre: "August Lösch", t: "Équilibre spatial : concept unificateur reliant des modèles spécifiques et la théorie économique générale." },
            { titre: "Edgar Hoover (1948)", t: "*The Location of Economic Activity* : coûts de transport, « frontière »." },
            { titre: "Walter Isard (1956, 1960, 1975)", t: "*Location and Space-Economy*, *Methods of Regional Analysis*, *Introduction to Regional Science* : fondateur de la science régionale." },
          ],
        },
        {
          b: "p",
          t: "Au début du siècle, remarque Benko, l'espace est une variable négligée en économie. Les années de guerre et d'après-guerre produisent la comptabilité territoriale, des modèles de migrations, l'étude des zones d'attraction commerciale, puis la loi de gravitation, la hiérarchie urbaine, la loi rang-taille de Zipf (1949) et la relation densité-distance. Walter Isard, économiste de formation, de base keynésienne, fait la synthèse de courants : le multiplicateur renouvelé (voie ouverte par Homer Hoyt, 1933), la localisation, les migrations. Les économistes spatiaux, marginalisés dans leur discipline, se séparent du cadre de l'économie et fondent un mouvement à part, avec des méthodes mathématiques et économétriques pour tester leurs hypothèses : une **scission méthodologique**.",
        },
        {
          b: "histoire",
          titre: "Institutionnaliser une science",
          t: "La Regional Science Association tient sa première réunion en décembre 1954 ; des colloques européens ont lieu chaque année depuis 1961 ; des associations nationales se créent (en France, avec Jacques Boudeville et François Perroux, appuyés par Isard ; en Scandinavie, au Japon, au Royaume-Uni, en RFA, en Hongrie, en Amérique latine). L'enseignement se donne d'abord dans des départements d'économie et de géographie, puis dans des programmes spécifiques ; environ trente revues spécialisées existent. Association, colloques, revues, programmes : c'est le schéma de l'institutionnalisation d'une discipline, qu'on retrouve, pour la sociologie française, dans « Savoir et pouvoir : marchandisation, idéologie, discours ».",
        },
        {
          b: "p",
          t: "Une discipline se transforme aussi selon la demande sociale : après la guerre, la planification territoriale et le contrôle du développement urbain ; dans les années 1970, la pollution, l'économie d'énergie, la conservation du milieu, l'équilibre social. C'est un exemple de contexte de découverte (voir plus haut). La science régionale a contribué au développement économique, mais pas, au début, au développement social, et elle a parfois été destructrice pour l'environnement : Benko critique son propre bilan.",
        },
        { b: "h", t: "Comte, Isard et l'unité des sciences" },
        {
          b: "p",
          t: "Benko compare l'optique d'Isard sur la science régionale à celle d'Auguste Comte sur la sociologie. Comte (*Cours de philosophie positive*, 1830-1842) pense que la connaissance des sciences est unifiée et corrélative, et que les brins de la pensée scientifique convergeront vers une sociologie positive ; Isard cherche, de même, une discipline nouvelle qui unifie, plutôt qu'une interdisciplinarité. Critique de Benko : Comte surestime la capacité des scientifiques à suivre les développements dans tous les domaines ; cette critique vaut aussi pour Isard.",
        },
        {
          b: "piege",
          titre: "Une correction sur Comte",
          t: "Benko présente le « stade positif » comme « le point final de l'évolution scientifique ». C'est inexact : pour Comte, le stade positif est le point final de l'évolution de *chaque domaine* de la pensée, qui passe par l'état théologique, puis métaphysique, puis positif ; la sociologie est la dernière science à y entrer (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » pour la loi des trois états). Dire que la science tout entière aurait un point final mêle deux choses.",
        },
        {
          b: "rem",
          titre: "Ce que la loi des trois états suppose (apologétique)",
          t: "La loi des trois états classe la pensée religieuse comme une étape dépassée de l'esprit humain. C'est une thèse historique à examiner, non un résultat : elle repose sur un schéma d'évolution qui n'est pas démontré, et l'on peut citer des sciences qui se développent dans des cadres religieux (l'astronomie et les mathématiques de la civilisation islamique classique, pour l'orientation de la prière et le calendrier, par exemple). Le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » discute ce schéma avec Gellner, Frazer et Polanyi.",
        },
        { b: "h", t: "Analyste ou décideur ?" },
        {
          b: "p",
          t: "Pour Benko, le chercheur en science régionale est un **analyste**, non un planificateur : il formule des hypothèses, les vérifie, tire des conclusions et des recommandations. La seconde phase, l'action régionale (« aménagement du territoire », *town and country planning*, *regional planning*, *Raumordnung*, *pianificazione territoriale*), est entre les mains des décideurs. La distinction entre connaissance et décision est une règle de la science appliquée : l'expert ne décide pas à la place du politique. Isard en donne l'objet : le « labyrinthe d'interdépendance » des régions (population, ressources, localisations industrielles, comptes sociaux, balances de paiement, marchés, institutions, valeurs, buts sociaux), qui détermine les processus de décision.",
        },
        { b: "h", t: "Le concept de région" },
        {
          b: "p",
          t: "Le concept a une histoire : de la région naturelle à la région économique, renouvelé par les économistes spatiaux et la « nouvelle géographie ». Premiers essais partiels : Brocard, Leontief, Lösch. Isard juge le concept « trompeur » et une « simple généralisation de l'esprit », d'où l'importance qu'il donne à l'analyse des structures et des flux. La question épistémologique est classique : un concept de classification a-t-il une existence objective ou est-il une construction de l'esprit ? C'est la question de la **réalité des universaux** (voir « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique ») : le nominaliste dit que seules existent des choses singulières, la région n'étant qu'un nom commode ; le réaliste, que la région désigne une structure réelle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Région homogène (par ressemblance)", t: "Homogeneous region, d'inspiration agricole : dispersion minimale des caractéristiques autour de la moyenne." },
            { titre: "Région polarisée (par flux)", t: "Nodal region, d'inspiration industrielle : « espace champ de force » ; espace hétérogène dont les parties complémentaires échangent entre elles et avec les pôles dominants plus qu'avec la région voisine." },
            { titre: "Région-plan (par finalité d'action)", t: "Planning region, d'inspiration prospective : concept opérationnel pour l'action (typologie de Boudeville, Perroux, Richardson)." },
          ],
        },
        {
          b: "p",
          t: "Lajugie et ses coauteurs (1979) donnent une définition à critères multiples : une aire géographique constituant une entité qui permet à la fois la description des phénomènes naturels et humains, l'analyse des données socio-économiques et l'application d'une politique ; elle est fondée sur l'homogénéité et l'intégration fonctionnelle, achevée par le sentiment d'une solidarité vécue et des relations d'interdépendance avec d'autres ensembles. Claude Ponsard (1955, 1958) résume les travaux antérieurs dans le cadre néoclassique et construit des espaces mathématiques correspondant aux espaces économiques ; François Perroux (1955) invente la notion de **polarisation** (pôle de croissance) dans « Note sur la notion de pôle de croissance » (*Économie appliquée*, 1955). Pour les pays en développement, Ragnar Nurkse (croissance équilibrée, 1953) et Albert Hirschman (croissance déséquilibrée, 1958) suggèrent d'investir dans des secteurs stratégiques pour obtenir des économies externes ; Balassa (1962) traite de l'intégration.",
        },
        {
          b: "rem",
          titre: "Une définition devenue inadéquate",
          t: "La révolution industrielle a ébranlé la structure régionale fondée sur l'homogénéité : on a ajouté les notions d'opérationnalité et de fonctionnalité. Benko demande, à l'aube d'une révolution technologique, si l'espace va « éclater ». Le concept s'adapte aux faits : c'est le même mouvement que celui de Santos, mais à propos de la région.",
        },
        {
          b: "p",
          t: "Isard recense treize définitions de la science régionale dans son *Introduction to Regional Science* (1975), avec un glissement du dominant économique vers l'environnement, l'écologie et l'homme. Une définition de synthèse cite : l'étude attentive et patiente des problèmes sociaux dans leurs dimensions régionales ou spatiales, par diverses combinaisons de recherche analytique et empirique. La difficulté à définir une discipline illustre le problème de la **démarcation** (voir « Réfutabilité, démarcation et critique de la falsification ») et rappelle que, comme pour la géographie, chaque chercheur peut définir à sa guise.",
        },
        { b: "h", t: "Un critère d'autonomie d'une discipline" },
        {
          b: "p",
          t: "Pour Benko, la science régionale est « l'étude de cas des phénomènes du comportement économique, social et politique sous l'angle d'une dimension spatiale » ; elle est devenue une branche autonome par la découverte des particularités de l'espace. Critère d'autonomie d'une discipline : un objet ou une dimension spécifique. Les deux découvertes qu'il retient : le cadre spatial de l'économie, et le rôle idéologique de l'espace. Il en conclut que la controverse sur le fait régional impose une approche **pluridisciplinaire** :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La région a des dimensions économiques, géographiques, socio-culturelles, historiques.",
            "Aucune discipline seule ne les couvre.",
            "Donc il faut une approche pluridisciplinaire.",
          ],
        },
        {
          b: "p",
          t: "Il ajoute que les gens s'attachent à un morceau d'espace pour des raisons autres qu'économiques, et que le rôle de l'espace dans les sciences sociales a été découvert tardivement (analyses structurées depuis une trentaine d'années). Dernière tension : les politiques régionales ne suivent pas toujours les recommandations de la théorie, d'où le repli des chercheurs dans le cadre académique ; mais « les contradictions entre analyse et action sont surmontables ».",
        },
        {
          b: "p",
          t: "L'éditorial du même numéro (« Le milieu des sciences sociales ») place la naissance de la science régionale (Benko) à côté de la croissance des sciences sociales en Inde depuis l'indépendance (Sathyamurthy) et de l'histoire comparée de l'enseignement de l'anthropologie en Belgique, en RFA, en France, au Royaume-Uni et aux Pays-Bas (Lombard) : les sciences sociales ne sont pas seulement des théories, mais des institutions (universités, revues, enseignements) dont l'histoire et la sociologie éclairent le statut. Voir « Institutions de recherche et enseignement des sciences sociales : Inde et anthropologie » pour les deux autres articles.",
        },
        {
          b: "retenir",
          t: [
            "La science régionale est une discipline de synthèse, née d'une scission méthodologique des économistes spatiaux.",
            "Trois types de régions : homogène (ressemblance), polarisée (flux), région-plan (finalité d'action).",
            "Isard juge « région » une généralisation de l'esprit : question du nominalisme.",
            "Comte : le stade positif est le point final de chaque domaine de la pensée, non de la science en bloc.",
            "L'analyste n'est pas le décideur.",
          ],
        },
      ],
    },
    // ───────────────────────────── 12
    {
      id: "methodes",
      titre: "Méthodes quantitatives et courants de la recherche régionale",
      blocs: [
        { b: "h", t: "Des outils empruntés aux sciences exactes" },
        {
          b: "p",
          t: "La recherche régionale a commencé avec les méthodes d'analyse (modèles spatiaux, économétrie) et les hypothèses y sont sans cesse révisées. On retient six outils, avec ce que chacun montre et ce qu'il laisse de côté.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le quotient de localisation", t: "Part d'une activité dans l'emploi régional rapportée à sa part dans l'emploi national ; supérieur à 1, la région est spécialisée dans l'activité. Limite : il ignore les facteurs culturels." },
            { titre: "Le coût comparatif", t: "Choisir la région où une industrie réalise le coût total le plus faible. Il ignore les facteurs non économiques (modèles culturels)." },
            { titre: "Les tableaux entrées-sorties", t: "Wassily Leontief (prix Nobel d'économie 1973), avec A. Strout pour la version multirégionale : chaque industrie vend à d'autres ; le tableau suit les ventes pour trouver les liaisons entre régions. Gerking et Isard (1971) et Miernyk (1965) l'ont développé." },
            { titre: "La programmation linéaire interrégionale", t: "Optimisation sous contraintes : interdépendance générale des activités, modèle d'efficience qui tient compte des raretés régionales. Outil de planification régionale." },
            { titre: "Les modèles de gravité", t: "Mobilité sociale, migrations interrégionales, aire d'influence des villes, concurrence du commerce de détail (William Reilly, 1931). Construits par analogie avec la physique (gravitation, magnétisme)." },
            { titre: "L'entropie", t: "Mesure de l'incertitude d'une distribution, née en physique (seconde loi de la thermodynamique) et devenue, après Claude Shannon (1948), la mesure centrale de la théorie de l'information ; utilisée en géographie par Medvedkov, Semple, Wilson (1970) et B. Marchand." },
          ],
        },
        {
          b: "def",
          titre: "quotient de localisation",
          t: "Le **quotient de localisation** d'une activité dans une région est la part de cette activité dans l'emploi régional divisée par sa part dans l'emploi national. Exemple : une activité représente 20 % des emplois d'une région et 10 % de ceux du pays ; le quotient est 2 : la région est deux fois plus spécialisée que la moyenne.",
        },
        {
          b: "ex",
          titre: "Lire un échange de proche en proche : l'entrées-sorties",
          t: "Un meunier vend de la farine à un boulanger ; le boulanger vend du pain à une cantine ; la cantine ne vend rien aux autres industries, elle vend aux ménages. Un tableau entrées-sorties note, pour chaque industrie, ce qu'elle vend à chaque autre. En rapportant ces ventes à la production, on calcule quel supplément de production de chaque industrie est nécessaire pour livrer une unité de plus de pain. En version interrégionale, le meunier et le boulanger peuvent se trouver dans deux régions : le tableau montre alors la dépendance de l'une à l'autre.",
        },
        {
          b: "def",
          titre: "entropie de Shannon",
          t: "Pour une distribution de probabilités p₁, …, pₙ, l'**entropie** de Shannon (1948) mesure l'incertitude de la distribution : H = −Σ pᵢ log₂ pᵢ, en bits. Pour n cas équiprobables, H = log₂ n : quatre cas équiprobables donnent 2 bits, huit cas 3 bits. En géographie, elle sert à mesurer la dispersion d'une population ou d'une activité entre régions. L'entropie de Shannon et l'entropie thermodynamique se ressemblent par la forme mais ne sont pas identiques (voir « Expérimentation, réductionnisme, systèmes et métascience » pour l'entropie en physique).",
        },
        { b: "h", t: "Analogie physique : explication ou description ?" },
        {
          b: "p",
          t: "Les modèles de gravité reprennent la forme de la loi de Newton : l'attraction entre deux villes est proportionnelle au produit de leurs populations et décroît avec une puissance de la distance. Reilly (1931) pose l'exposant 2 pour l'attraction commerciale d'une ville sur la clientèle ; la forme générale est F = k·P₁·P₂/d², avec un exposant ajusté selon les cas. La loi de Zipf (1949) dit que la taille d'une ville est approximativement inversement proportionnelle à son rang (si la plus grande compte 1 000 000 d'habitants, la troisième en compte environ 333 000).",
        },
        {
          b: "piege",
          titre: "Une loi de forme n'est pas une explication",
          t: "Qu'une formule de physique ajuste bien des migrations ne dit pas *pourquoi* les gens migrent. Une analogie est une description commode ou une métaphore productive, non une explication : elle gagne ce statut seulement si l'on peut dire quel mécanisme joue le rôle de la masse et de la distance (voir « Expérimentation, réductionnisme, systèmes et métascience » pour les modèles et l'analogie).",
        },
        { b: "h", t: "Trois courants" },
        {
          b: "cartes",
          items: [
            { titre: "Néoclassique et quantitatif", t: "Néopositiviste : modèles de programmation spatiale, économétrie spatiale, analyse des données et classification. Explication par modèles quantifiables et lois." },
            { titre: "Behavioriste et systémique", t: "L'unité de décision est l'individu ou la firme ; rationalité limitée ; perception de l'espace ; théorie des jeux ; cybernétique." },
            { titre: "Critique, d'inspiration marxiste", t: "Années 1950-1960 en France, Italie, Amérique latine ; puis États-Unis et Royaume-Uni depuis 1970. Rôle idéologique de l'espace : justice spatiale, égalité, environnement, stratégies des groupes dominants." },
          ],
        },
        { b: "h", t: "Individualisme méthodologique appliqué à l'espace" },
        {
          b: "p",
          t: "Benko distingue la **méso- et macroéconomie spatiales** (l'individu n'est pas l'unité de décision) de la **microéconomie spatiale** (l'individu est l'unité de décision). La frontière est arbitraire. Les tenants de la microéconomie spatiale sont Isard et Ponsard. C'est l'**individualisme méthodologique** appliqué à l'espace : expliquer par les décisions des individus ou des firmes. Pour sa discussion avec le holisme, voir « Individualisme et holisme, explication et compréhension, valeurs ».",
        },
        { b: "h", t: "Le courant behavioriste" },
        {
          b: "p",
          t: "Le courant **behavioriste** étudie la prise de décision des firmes (Herbert Simon, prix Nobel d'économie 1978 ; Cyert et March, *A Behavioral Theory of the Firm*, 1963) ; Hamilton cherche la logique du comportement des organisations dans l'espace, avec le rôle de l'information et de l'environnement. On y étudie la **perception de l'espace**, qui est, dit Benko, à la recherche fondamentale sur l'épistémologie des sciences humaines, et le cycle information-décision. Contre la rationalité parfaite de l'*homo œconomicus*, Simon avance la **rationalité limitée** : un agent décide avec une information incomplète, un temps et une capacité de calcul limités, et il se contente d'une solution satisfaisante plutôt qu'optimale.",
        },
        {
          b: "piege",
          titre: "« Behavioriste » en géographie n'est pas « behavioriste » en psychologie",
          t: "Le behaviorisme de la psychologie (Watson, Skinner : exclure les états mentaux au profit des comportements observables, voir « Identité, fonctionnalisme et causalité mentale ») n'est pas ce dont il s'agit. La géographie dite behavioriste étudie au contraire les perceptions et les représentations qui précèdent la décision.",
        },
        {
          b: "p",
          t: "Deux apports se joignent à ce courant. La **théorie des jeux** est une logique des décisions dans l'incertitude sur les intentions des partenaires ; la **cybernétique** (Norbert Wiener, années 1940-1950) est la science de la régulation par rétroaction, qui conduit aux premières interrogations sur les systèmes. Pour le savoir commun et la stratégie en logique, voir la « Logique épistémique ».",
        },
        { b: "h", t: "Le courant critique et la production de l'espace" },
        {
          b: "p",
          t: "Le troisième courant, critique, d'inspiration marxiste, débat du rôle idéologique de l'espace : marchés fonciers, théorie de la rente résidentielle, logement (Castells, 1972 ; Lipietz, 1974 ; Topalov, 1973), géopolitique (Yves Lacoste), sociogéographie de la ségrégation et de l'impact du capitalisme sur la ville (Kevin Cox, David Harvey). Il oppose la **neutralité** supposée de l'analyse à la critique de son rôle idéologique. Il pose aussi des questions de justice (voir le domaine « Morale et métaéthique » pour les théories de la justice).",
        },
        {
          b: "p",
          t: "Benko conclut en retenant la thèse de Henri Lefebvre (*La production de l'espace*, 1974) : la société tout entière est à l'œuvre dans la mise en forme de l'espace. Reconstruction :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les pratiques sociales façonnent l'espace.",
            "L'espace conditionne les pratiques.",
            "Donc l'espace n'est pas un simple cadre neutre.",
          ],
        },
        {
          b: "p",
          t: "On reconnaît la double thèse de « produit et médium du social » vue dans « L'espace : une problématique, de la Grèce à Lucrèce ». La conclusion est modeste : elle exclut l'espace-cadre neutre sans en faire une cause indépendante (ce qui serait le spatialisme).",
        },
        { b: "h", t: "Repères et lectures" },
        {
          b: "cartes",
          items: [
            { titre: "Épistémologie générale", t: "Thomas Kuhn, *La structure des révolutions scientifiques* (1962 ; trad. Flammarion, 1983) ; Karl Popper, *Conjectures et réfutations* ; Paul Feyerabend, *Contre la méthode* (1975, trad. 1979) ; Gilbert Hottois, *Philosophie des sciences, philosophie des techniques* (2004) ; Bruno Latour, *Politiques de la nature* (1999)." },
            { titre: "Foucault, Deleuze", t: "Michel Foucault, *Histoire de la folie* (1961), *Les mots et les choses* (1966) ; Gilles Deleuze, *Foucault* (1986) ; Deleuze et Guattari, *Mille plateaux* (1980) ; Frédéric Worms, *La philosophie en France au XXe siècle* (2009)." },
            { titre: "Géographie de l'espace", t: "Séchet, Garat et Zeneidi, *Espaces en transactions* (2008) ; Henri Lefebvre, *La production de l'espace* (1974) ; Vidal de la Blache, *Tableau de la géographie de la France* (1903) ; Milton Santos, article de 1984 et *Por uma geografia nova* (1978)." },
            { titre: "Science régionale", t: "von Thünen (1826) ; Alfred Weber (1909) ; Christaller (1933) ; Perroux (1955) ; Leontief (1953) ; Zipf (1949) ; Simon (1947 et 1957) ; Isard (1956, 1960, 1975) ; Hirschman (1958), Nurkse (1953), Myrdal, *Rich Lands and Poor* (1957)." },
            { titre: "Économie et anthropologie", t: "Karl Polanyi, *La grande transformation* (1944) et *Trade and Markets in the Early Empires* (1957) ; Ricardo, *Principes de l'économie politique et de l'impôt* (1817) ; Schumacher, *Small is Beautiful* (1973 ; trad. fr. 1978) ; Gouldner, *The Dialectic of Ideology and Technology* (1976)." },
            { titre: "Prérequis du cours", t: "Le cours renvoie à un cours antérieur du même auteur, « Milieux stables, milieux instables », en accès libre sur les archives ouvertes (HAL)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Trois courants : quantitatif et néopositiviste, behavioriste et systémique, critique ; chacun suppose une idée de l'espace.",
            "Une formule empruntée à la physique décrit sans forcément expliquer.",
            "Rationalité limitée (Simon) contre rationalité parfaite.",
            "L'espace n'est pas un cadre neutre : les pratiques le façonnent et il les conditionne, sans être une cause indépendante.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "x1", niveau: 1, notions: ["axiome"], type: "vraifaux",
      affirmation: "L'axiome du cours (« dis-moi ce que tu entends par espace, je te dirai ce que tu entends par vrai ») est une thèse démontrée au fil des séances.",
      juste: false,
      pourquoi: "Un axiome est posé comme point de départ, non démontré : c'est une recommandation de méthode, que le cours illustre cas par cas.",
    },
    {
      id: "x2", niveau: 1, notions: ["statuts"], type: "qcm",
      question: "Lequel de ces énoncés n'est pas un des quatre statuts finaux de l'espace dans la conclusion du cours ?",
      options: [
        o("L'espace extérieur à la pensée, condition d'une science matérialiste.", "C'est le premier statut."),
        o("L'espace contenant des êtres, enjeu des sciences naturelles.", "C'est le deuxième statut."),
        o("L'espace cause autonome de l'évolution des sociétés.", "C'est la thèse que le cours rejette sous le nom de spatialisme : ce n'est pas un des quatre statuts.", true),
        o("L'espace indéterminé, liberté nécessaire à la recherche.", "C'est le quatrième statut ; le troisième est le construit socio-culturel."),
      ],
    },
    {
      id: "x3", niveau: 1, notions: ["vu-pense"], type: "qcm",
      question: "D'où vient surtout le couple « visibilités et énoncés » que le cours attribue à Foucault ?",
      options: [
        o("Du livre *Foucault* (1986) de Gilles Deleuze.", "Foucault parle plutôt d'épistémè, de discours, de dispositif : le couple est la lecture de Deleuze.", true),
        o("De *Politiques de la nature* de Bruno Latour.", "Latour parle de perplexité, de consultation, de hiérarchisation et d'institution."),
        o("De *La structure des révolutions scientifiques* de Kuhn.", "Kuhn parle de paradigmes et de science normale."),
        o("De *Contre la méthode* de Feyerabend.", "Feyerabend parle de pluralisme méthodologique."),
      ],
    },
    {
      id: "x4", niveau: 1, notions: ["metrique"], type: "vraifaux",
      affirmation: "Une métrique, au sens mathématique, est symétrique : la distance de A à B est celle de B à A.",
      juste: true,
      pourquoi: "La symétrie fait partie des axiomes d'une métrique, avec la positivité, la séparation et l'inégalité triangulaire.",
    },
    {
      id: "x5", niveau: 1, notions: ["mondialisation"], type: "qcm",
      question: "Quelle différence Santos établit-il entre internationalisation et mondialisation ?",
      options: [
        o("La seconde fait de la planète entière le cadre des relations sociales ; la première reste une relation entre nations.", "C'est la distinction qualitative que Santos retient avec Samir Amin.", true),
        o("La première concerne le commerce, la seconde la culture.", "La différence n'est pas de domaine mais d'échelle."),
        o("La première commence au XXe siècle, la seconde au XVIe.", "C'est l'inverse : l'internationalisation remonte au début du XVIe siècle."),
        o("La seconde supprime les États.", "Santos dit au contraire que les États restent porte d'entrée et barrière."),
      ],
    },
    {
      id: "x6", niveau: 1, notions: ["regionale"], type: "qcm",
      question: "Comment appelle-t-on une région définie par les flux entre un centre et ses périphéries ?",
      options: [
        o("Une région homogène.", "Elle est définie par la ressemblance de ses parties, non par les flux."),
        o("Une région polarisée.", "C'est la région nodale, espace champ de force autour de pôles.", true),
        o("Une région-plan.", "Elle est définie par la finalité d'action, non par les flux."),
        o("Une région naturelle.", "C'est la notion antérieure, fondée sur le milieu."),
      ],
    },
    {
      id: "x7", niveau: 1, notions: ["relativite"], type: "nombre",
      question: "Pour v = 0,6 c, que vaut le facteur de Lorentz γ ?",
      reponse: 1.25,
      pourquoi: "γ = 1/√(1 − v²/c²) = 1/√(1 − 0,36) = 1/0,8 = 1,25.",
    },
    {
      id: "x8", niveau: 1, notions: ["methodes"], type: "nombre",
      question: "Une activité représente 20 % des emplois d'une région et 10 % de ceux du pays. Quel est son quotient de localisation ?",
      reponse: 2,
      pourquoi: "On divise la part régionale par la part nationale : 20 / 10 = 2. La région est deux fois plus spécialisée que la moyenne.",
    },
    // ── niveau 2
    {
      id: "x9", niveau: 2, notions: ["axiome"], type: "vraifaux",
      affirmation: "Puisque chacun perçoit l'espace à sa manière, il n'existe pas d'espace objectif.",
      juste: false,
      pourquoi: "On confond la diversité des perceptions avec l'absence d'une réalité perçue. Santos répond que cette diversité n'interdit pas une approximation d'une définition objective.",
    },
    {
      id: "x10", niveau: 2, notions: ["statuts"], type: "qcm",
      question: "Dans la dissertation scolaire décrite par Lévi-Strauss (*Tristes tropiques*), que fait-on au troisième temps ?",
      options: [
        o("On répète la position du sens commun.", "C'est le premier temps."),
        o("On détruit la première position par la position inverse.", "C'est le deuxième temps."),
        o("On renvoie les deux positions dos à dos par une troisième qui les montre comme aspects complémentaires d'une même réalité.", "C'est la synthèse, qui peut n'être qu'un jeu de vocabulaire.", true),
        o("On conclut que la question est indécidable.", "Ce n'est pas la forme de la méthode décrite."),
      ],
    },
    {
      id: "x11", niveau: 2, notions: ["discipline"], type: "vraifaux",
      affirmation: "La qualité scientifique d'un travail se déduit des opinions politiques de son auteur.",
      juste: false,
      pourquoi: "C'est le sophisme génétique : juger la validité d'un énoncé par son origine. Les opinions peuvent influencer le choix des questions, non décider de la vérité.",
    },
    {
      id: "x12", niveau: 2, notions: ["spatialisme"], type: "qcm",
      question: "Que reproche Collignon à la géographie « culturelle » ?",
      options: [
        o("De poser l'équivalence de toutes les cultures, en traitant chaque discours comme un savoir égal à un discours savant.", "C'est le relativisme culturel que la critique vise.", true),
        o("De poser a priori que les déterminations sociales l'emportent.", "C'est le reproche fait à l'approche sociale."),
        o("De refuser toute enquête de terrain.", "Rien de tel n'est dit."),
        o("De méconnaître la distance.", "Ce n'est pas l'objet du reproche."),
      ],
    },
    {
      id: "x13", niveau: 2, notions: ["importation"], type: "vraifaux",
      affirmation: "Pour Bouveresse, seule la philosophie peut créer des concepts.",
      juste: false,
      pourquoi: "C'est la thèse qu'il combat : il soutient que la science crée aussi des concepts, et que les emprunter suppose de les comprendre.",
    },
    {
      id: "x14", niveau: 2, notions: ["outil"], type: "qcm",
      question: "Qui soutient que, pour une grande classe de cas, le sens d'un mot est son usage dans le langage ?",
      options: [
        o("Gottlob Frege.", "Frege distingue sens et dénotation."),
        o("Ludwig Wittgenstein, dans les *Recherches philosophiques* (§ 43).", "C'est sa thèse de l'usage, que le cours utilise contre la définition de l'espace.", true),
        o("Bertrand Russell.", "Russell défend une théorie des descriptions."),
        o("Ferdinand de Saussure.", "Saussure parle de valeur et d'arbitraire du signe."),
      ],
    },
    {
      id: "x15", niveau: 2, notions: ["science-constituee"], type: "qcm",
      question: "Reichenbach distingue le contexte de découverte du contexte de…",
      options: [
        o("justification.", "Le premier porte sur la genèse d'une idée, le second sur sa validité.", true),
        o("réfutation.", "La réfutation relève de la justification, ce n'est pas le nom du second contexte."),
        o("application.", "L'application relève de la technique, non de cette distinction."),
      ],
    },
    {
      id: "x16", niveau: 2, notions: ["espace-sante"], type: "qcm",
      question: "Pour Santos, l'espace est…",
      options: [
        o("une chose.", "Il l'exclut expressément."),
        o("un système de choses.", "Il l'exclut aussi."),
        o("une réalité relationnelle, ensemble de formes-contenus.", "Les choses et les relations ensemble, la société en mouvement et les objets géographiques.", true),
      ],
    },
    {
      id: "x17", niveau: 2, notions: ["methodes"], type: "nombre",
      question: "Dans une distribution rang-taille idéale (loi de Zipf), la plus grande ville compte 1 200 000 habitants. Combien en compte la quatrième ?",
      reponse: 300000,
      pourquoi: "La taille est inversement proportionnelle au rang : 1 200 000 / 4 = 300 000.",
    },
    {
      id: "x18", niveau: 2, notions: ["vu-pense"], type: "qcm",
      question: "Que montre l'exemple de la souris transgénique brevetée, chez Hottois ?",
      options: [
        o("Que la technique produit des objets d'étude et que la distinction entre nature et artifice ne tient pas toujours.", "L'objet est à la fois naturel et artificiel, théorique et pratique, vivant et breveté.", true),
        o("Que les cartes sont plus fiables que les instruments.", "Sans rapport avec l'exemple."),
        o("Que la science se réduit à un discours.", "Hottois ajoute précisément la technique à la base symbolique."),
        o("Que la nature est une illusion.", "L'exemple ne dit rien de tel."),
      ],
    },
    // ── niveau 3
    {
      id: "x19", niveau: 3, notions: ["importation"], type: "nombre",
      question: "Un objet auto-similaire de dimension 2 (comme un carré) se reproduit à partir de N copies réduites au rapport 1/3. Que vaut N ?",
      reponse: 9,
      pourquoi: "La dimension D vérifie N·rᴰ = 1. Avec r = 1/3 et D = 2 : N × 1/9 = 1, donc N = 9.",
    },
    {
      id: "x20", niveau: 3, notions: ["temporalites"], type: "vraifaux",
      affirmation: "La différance établit logiquement que l'induction est invalide.",
      juste: false,
      pourquoi: "La différance est une thèse sur la constitution du sens, non un argument sur l'induction. Le vrai problème de l'induction est celui de Hume.",
    },
    {
      id: "x21", niveau: 3, notions: ["outil"], type: "qcm",
      question: "Que reproche l'auteur du cours à la thèse selon laquelle la nature est une construction sociale ?",
      options: [
        o("De confondre le concept de nature et la réalité qu'il désigne.", "Un concept construit ne désigne pas forcément une chose construite.", true),
        o("D'ignorer les sciences de la nature.", "Elle en parle au contraire."),
        o("De nier l'existence des sociétés.", "Elle n'a pas cette portée."),
        o("De reposer sur la géométrie.", "Sans rapport."),
      ],
    },
    {
      id: "x22", niveau: 3, notions: ["metrique"], type: "nombre",
      question: "Dans un réseau, aller de A à B prend 20 minutes et de B à A 35 minutes. De combien de minutes cette distance-temps viole-t-elle la symétrie, c'est-à-dire que vaut |d(A, B) − d(B, A)| ?",
      reponse: 15,
      pourquoi: "|20 − 35| = 15. Une métrique exige d(A, B) = d(B, A) : la distance-temps n'est pas une métrique au sens strict.",
    },
    {
      id: "x23", niveau: 3, notions: ["mondialisation"], type: "qcm",
      question: "Pourquoi, selon Santos, la mondialisation accroît-elle l'importance des différences entre les lieux ?",
      options: [
        o("Parce que le capital mobile compare tous les lieux et choisit à distance les plus rentables.", "Plus le capital est mobile, plus les écarts de virtualités entre lieux pèsent.", true),
        o("Parce que les lieux deviennent tous identiques.", "Ce serait l'inverse du résultat."),
        o("Parce que les États disparaissent.", "Santos dit qu'ils restent porte et barrière."),
        o("Parce que la technique est neutre.", "Elle ne l'est pas : ses effets dépendent du milieu récepteur."),
      ],
    },
    {
      id: "x24", niveau: 3, notions: ["regionale"], type: "qcm",
      question: "Que faut-il corriger dans la phrase « pour Comte, le stade positif est le point final de l'évolution scientifique » ?",
      options: [
        o("Le stade positif est le point final de l'évolution de chaque domaine de la pensée, la sociologie étant la dernière science à y arriver.", "Chaque domaine passe par les états théologique, métaphysique, puis positif.", true),
        o("Comte ne parle pas de stade positif.", "C'est faux : c'est le troisième état de sa loi."),
        o("Le stade positif précède le stade théologique.", "L'ordre est inverse."),
        o("Rien : la phrase est exacte.", "Elle prête à Comte une fin de la science en bloc."),
      ],
    },
    {
      id: "x25", niveau: 3, notions: ["courants"], type: "qcm",
      question: "Que désigne le courant « behavioriste » en géographie ?",
      options: [
        o("L'étude de la prise de décision et de la perception de l'espace, avec une rationalité limitée.", "Il s'oppose à la rationalité parfaite de l'*homo œconomicus*.", true),
        o("Le refus de tout état mental, au profit du comportement observable.", "C'est le behaviorisme de la psychologie, non celui de la géographie."),
        o("L'application de la loi de Newton aux villes.", "C'est le modèle de gravité."),
        o("La critique marxiste de la rente foncière.", "C'est le courant critique."),
      ],
    },
    {
      id: "x26", niveau: 3, notions: ["relativite"], type: "qcm",
      question: "Quelle erreur le cours commet-il en écrivant que le temps se ralentit « en proportion du rapport v²/c² » ?",
      options: [
        o("La dilatation vaut γ = 1/√(1 − v²/c²) ; elle n'est pas proportionnelle à v²/c², sauf en approximation pour v petit devant c.", "γ ≈ 1 + v²/(2c²) pour les petites vitesses, mais la loi exacte est celle de Lorentz.", true),
        o("Le temps ne se ralentit jamais.", "La dilatation du temps est mesurée."),
        o("Le temps s'accélère avec la vitesse.", "C'est l'inverse pour l'observateur au repos."),
        o("La lumière est plus lente en mouvement.", "La vitesse de la lumière est la même dans tous les référentiels inertiels."),
      ],
    },
    {
      id: "x27", niveau: 3, notions: ["relativite"], type: "nombre",
      question: "Dans le GPS, l'effet gravitationnel avance les horloges des satellites d'environ 45 microsecondes par jour et l'effet de vitesse les retarde d'environ 7. Quelle est l'avance nette, en microsecondes par jour ?",
      reponse: 38,
      pourquoi: "45 − 7 = 38 microsecondes par jour ; sans correction, l'erreur de position dériverait de plusieurs kilomètres par jour.",
    },
    {
      id: "x28", niveau: 3, notions: ["methodes"], type: "nombre",
      question: "Quelle est, en bits, l'entropie de Shannon d'une distribution à huit cas équiprobables ?",
      reponse: 3,
      pourquoi: "Pour n cas équiprobables, H = log₂ n. Avec n = 8, H = 3 bits.",
    },
    {
      id: "x29", niveau: 3, notions: ["temporalites"], type: "qcm",
      question: "Laquelle de ces notions n'est pas l'une des trois temporalités que le cours distingue chez Derrida ?",
      options: [
        o("Le temps de l'objet étudié.", "C'est la première."),
        o("Le temps de l'énoncé scientifique.", "C'est la deuxième."),
        o("Le temps du débat public.", "C'est la troisième."),
        o("Le temps propre d'un observateur en mouvement relativiste.", "Notion de physique, étrangère à cette triade.", true),
      ],
    },
    {
      id: "x30", niveau: 3, notions: ["espace-sante", "mondialisation"], type: "validite",
      premisses: ["p → q", "q → r", "¬r"],
      conclusion: "¬p",
      explication: "Soit p = « un concept issu de l'histoire d'une seule région est universel », q = « il s'applique partout » et r = « il s'applique hors de cette région ». Si p alors q, si q alors r ; or r est faux : par contraposition de la chaîne, p est faux. Valide.",
    },
    // ── niveau 4
    {
      id: "x31", niveau: 4, notions: ["regionale"], type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "Soit p = « cette région est polarisée » et q = « il y a de forts flux entre un centre et sa périphérie ». De p suit q, mais q n'établit pas p : des flux peuvent exister sans région polarisée. C'est l'affirmation du conséquent, invalide.",
    },
    {
      id: "x32", niveau: 4, notions: ["courants"], type: "vraifaux",
      affirmation: "La thèse de Lefebvre, selon laquelle les pratiques sociales façonnent l'espace, fait de l'espace une cause indépendante du social.",
      juste: false,
      pourquoi: "Elle dit que les pratiques façonnent l'espace et que l'espace les conditionne : l'espace n'est pas un cadre neutre, sans être une cause autonome, ce qui serait le spatialisme.",
    },
    {
      id: "x33", niveau: 4, notions: ["regionale"], type: "qcm",
      question: "Isard juge le concept de région « trompeur » et une « simple généralisation de l'esprit ». De quelle position classique est-ce proche ?",
      options: [
        o("Du nominalisme : la région serait un nom commode pour des choses singulières.", "C'est la réponse nominaliste à la question de la réalité des universaux.", true),
        o("Du réalisme des universaux : la région serait une structure réelle.", "Le réalisme dirait l'inverse."),
        o("Du positivisme logique : la région serait un énoncé sans sens.", "Le doute d'Isard porte sur la classification, non sur le sens."),
        o("Du holisme : la région serait un tout irréductible.", "Il ne dit pas cela."),
      ],
    },
    {
      id: "x34", niveau: 4, notions: ["science-constituee"], type: "qcm",
      question: "Le cours admet des critères hétérogènes (logiques, esthétiques, sociaux, inconscients), mais une théorie incohérente prouve tout. Comment concilier ?",
      options: [
        o("Les sources d'une idée peuvent être hétérogènes ; l'énoncé final soumis à validation doit être cohérent.", "Le pluralisme porte sur la découverte, la cohérence sur la justification.", true),
        o("En renonçant à la logique.", "Ce serait abandonner toute validation."),
        o("En n'acceptant que les critères logiques dès l'origine.", "On perdrait le pluralisme que le cours défend."),
        o("En votant sur la vérité des énoncés.", "La preuve ne se vote pas."),
      ],
    },
    {
      id: "x35", niveau: 4, notions: ["spatialisme"], type: "qcm",
      question: "En quoi consiste la tentation du « géométrisme » signalée par Jacques Lévy ?",
      options: [
        o("À traiter l'espace comme une forme pure, obéissant à ses propres lois et indépendante des autres déterminants sociaux.", "C'est une variante du spatialisme.", true),
        o("À réduire l'échelle à un artifice de carte.", "C'est l'approche non scalaire, le fractalisme."),
        o("À mesurer des angles avec une règle.", "Contresens sur le mot."),
        o("À nier toute mesure.", "Le géométrisme mesure, il absolutise la forme."),
      ],
    },
    {
      id: "x36", niveau: 4, notions: ["temporalites"], type: "qcm",
      question: "Qu'est-ce qui est légitime dans l'idée d'une science « démocratique » ?",
      options: [
        o("Démocratiser le débat sur ce qu'on étudie et sur l'usage des résultats ; non la preuve, qui ne se vote pas.", "On distingue le débat public et la validité d'un énoncé.", true),
        o("Soumettre la vérité d'un théorème au vote.", "Une démonstration ne se vote pas."),
        o("Imposer le rythme de la science au débat démocratique.", "Le cours dit le contraire."),
        o("Exclure la société de la discussion.", "La science devient un dialogue ouvert à toute la société."),
      ],
    },
    // ── niveau 5
    {
      id: "x37", niveau: 5, notions: ["espace-sante"], type: "qcm",
      question: "Dans l'argument d'Amin (un concept est universel s'il est applicable partout ; un concept tiré d'une seule région ne peut l'être ; donc les concepts occidentaux ne sont pas universels), quelle prémisse est la plus contestable ?",
      options: [
        o("La deuxième : l'origine d'un concept n'établit pas qu'il ne s'applique pas ailleurs.", "On confond genèse et validité ; le vrai test est l'application en dehors du lieu d'origine.", true),
        o("La première : un concept universel doit s'appliquer partout.", "C'est une simple définition."),
        o("La conclusion : elle découle de la première prémisse seule.", "Elle dépend des deux prémisses."),
        o("Aucune : l'argument est incontestable.", "Au contraire, la deuxième est trop forte."),
      ],
    },
    {
      id: "x38", niveau: 5, notions: ["outil"], type: "vraifaux",
      affirmation: "Pour le cours, « espace » est un concept primitif que l'on axiomatise, comme le point ou l'ensemble.",
      juste: false,
      pourquoi: "Le rapprochement éclaire l'idée de concept sans définition, mais la thèse du cours est pragmatique et non axiomatique : l'espace a des usages, non des axiomes qui le fixent.",
    },
    {
      id: "x39", niveau: 5, notions: ["discipline"], type: "qcm",
      question: "Une étude trouve, dans une tâche d'orientation, une différence moyenne entre deux groupes. Quelle conclusion est légitime ?",
      options: [
        o("Aucune conclusion sur un individu pris au hasard, ni sur une compétence professionnelle sans autre donnée.", "Une moyenne de groupe ne se transpose pas à chaque individu (sophisme de la division).", true),
        o("Tout membre du groupe a ce trait.", "C'est le sophisme de la division."),
        o("La différence est forcément biologique.", "Rien n'indique l'origine : biologique ou culturelle."),
        o("La différence est forcément culturelle.", "Même raisonnement inverse."),
      ],
    },
    {
      id: "x40", niveau: 5, notions: ["importation"], type: "qcm",
      question: "Quel critère raisonnable le chapitre propose-t-il pour juger un concept philosophique importé en géographie ?",
      options: [
        o("Qu'il permette une prédiction ou une distinction empirique nouvelle, et qu'il ne se présente pas comme une conséquence d'un théorème qu'il n'est pas.", "C'est le critère de fécondité empirique et d'honnêteté de l'emprunt.", true),
        o("Qu'il vienne d'un auteur célèbre.", "Le prestige n'est pas un critère de validité."),
        o("Qu'il soit toujours exprimé en formules mathématiques.", "Cela ne garantit rien."),
        o("Qu'il soit voté par la communauté.", "La preuve ne se vote pas."),
      ],
    },
  ],
};
