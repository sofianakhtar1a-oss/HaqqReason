import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const histoireMethodesTerreLinguistique: Chapitre = {
  id: "histoire-methodes-terre-linguistique",
  titre: "Histoire des sciences de la Terre et méthodes de la linguistique",
  resume:
    "Comment on a su que la Terre est ronde, comment on l'a mesurée et située, comment on a lu son passé dans ses formes (Kant, Humboldt, Lyell, Darwin, Wallace) : une histoire de l'inférence à partir de traces. Puis, avec Dauzat, la même question en linguistique : science inductive, observation et enquête, critique des textes, lois phonétiques et lois sémantiques, méthodes de Mill, abduction et convergence des preuves en étymologie.",
  notions: [
    { id: "rotondite", nom: "Les preuves de la rotondité de la Terre et leurs hypothèses cachées" },
    { id: "mesure-lieux", nom: "Mesurer la Terre et se situer : Ératosthène, latitude, longitude" },
    { id: "convention", nom: "Convention et fait : méridien, projection, limites géologiques" },
    { id: "mesure-mouvement", nom: "Mesurer le mouvement : Oresme, Rømer, fluxions" },
    { id: "theorie-fausse", nom: "Théorie fausse, prédiction juste : Descartes, marées, validité et vérité" },
    { id: "loi-sans-mecanisme", nom: "Loi sans mécanisme : Kepler, Newton, « hypotheses non fingo »" },
    { id: "modele-action", nom: "Modèle d'action et biais de sélection : la bataille navale" },
    { id: "forme-processus", nom: "De la forme au processus : Kant, méandre, équifinalité, héritage" },
    { id: "terrain", nom: "Le terrain : Humboldt, explorations, cygnes noirs" },
    { id: "temps-profond", nom: "Le temps profond : Hutton, Lyell, Darwin, récifs" },
    { id: "inference-historique", nom: "L'inférence historique : actualisme, superposition, Wallace" },
    { id: "science-inductive", nom: "La linguistique, science inductive : décrire, expliquer, rythme de la recherche" },
    { id: "observation", nom: "Observation : de l'intervalle, de soi, instrumentale, passive et active" },
    { id: "enquete", nom: "Enquête et dialectologie : règles, questionnaire, précautions du témoin" },
    { id: "critique-textes", nom: "Critique des textes : critique externe et interne, graphie, datation par emprunt" },
    { id: "convergence", nom: "Convergence des indices : isoglosses, habitat, consilience" },
    { id: "experimentation", nom: "Expérimentation en linguistique et validité écologique" },
    { id: "lois-ling", nom: "Lois phonétiques et sémantiques : trois sens de « loi », succession, coexistence" },
    { id: "constance", nom: "Constance de la loi phonétique, pluralité des causes, clause ceteris paribus" },
    { id: "mill-ling", nom: "Les méthodes de Mill appliquées à la phonétique" },
    { id: "etymologie-methode", nom: "Méthode étymologique : élimination, abduction, formes reconstruites" },
    { id: "hypothese-validite", nom: "Hypothèses corrigibles, validité et vérité" },
  ],
  sections: [
    {
      id: "rotondite",
      titre: "Preuves de la rotondité et science antique",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre a deux moitiés. La première lit l'histoire de la géographie et des sciences de la Terre comme une histoire de **raisonnements** : à chaque étape, tu te demanderas quelle inférence est faite, quelle hypothèse cachée la soutient, ce qui la confirme et ce qui l'ébranle. La seconde moitié suit le livre IV de la *Philosophie du langage* d'Albert Dauzat (1912), « Les méthodes » : observer, enquêter, critiquer des textes, établir des lois, appliquer les méthodes de Mill. Elle montre les mêmes inférences à l'œuvre dans une science encore jeune. La cosmologie et le concept d'espace sont traités ailleurs (voir les chapitres « L'espace : une problématique, de la Grèce à Lucrèce » et « Du cosmos médiéval à Newton et Leibniz » du domaine « Philosophie de la nature », et « Épistémologie de la géographie et du concept d'espace ») ; ici, on regarde la **méthode**.",
        },
        {
          b: "h",
          t: "Trois arguments pour une Terre ronde",
        },
        {
          b: "p",
          t: "Dès l'Antiquité, on dispose de plusieurs raisons indépendantes de tenir la Terre pour sphérique. Aucune n'est une preuve au sens des mathématiques : chacune est une **inférence vers la meilleure explication** d'un fait d'observation (voir « Induction, abduction, confirmation et probabilité »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le navire qui s'éloigne", t: "Fait : sur mer, un navire qui s'éloigne disparaît par le bas (la coque, puis les voiles, enfin le sommet du mât), et il réapparaît si l'on monte en haut du mât. Conclusion : la surface de la mer est courbe. Le raisonnement figure chez Strabon (*Géographie*, I, 1). Hypothèses cachées : la lumière va en ligne droite, l'air est limpide." },
            { titre: "L'ombre de la Terre", t: "Fait : à toute heure et en tout lieu, le bord de l'ombre de la Terre sur la Lune, lors d'une éclipse, est un arc de cercle. Argument d'Aristote (*Du ciel*, II, 14) : seule une sphère projette toujours une ombre ronde ; un disque vu de biais donnerait une ellipse, vu de chant une bande. Hypothèses : c'est bien la Terre qui éclipse la Lune, et le Soleil est lointain. L'attribution de l'argument à Thalès, que fait le cours, est douteuse." },
            { titre: "Le ciel change avec le lieu", t: "Fait : en allant vers le sud (Égypte, Chypre), on voit des étoiles invisibles plus au nord, et d'autres disparaissent (Aristote, *Du ciel*, II, 14). Conclusion : la Terre est ronde, et petite par rapport à la distance des étoiles. Hypothèse : les étoiles sont assez lointaines pour qu'on les voie dans les mêmes directions de tous les lieux." },
          ],
        },
        {
          b: "ex",
          titre: "Monter au mât : une expérience qui départage",
          t: [
            "Deux hypothèses expliquent la disparition d'un navire. (A) La mer est courbe : le bas du navire passe sous la ligne d'horizon. (B) La mer est plane, mais la brume ou la limite du pouvoir de l'œil effacent peu à peu les détails, et le bas, plus sombre et plus proche du reflet de l'eau, s'efface le premier.",
            "Les deux hypothèses prédisent la même chose tant qu'on reste sur le pont. Elles diffèrent si l'on **change la hauteur de l'observateur** : sous (A), en montant au mât, on élève la ligne de visée au-dessus de la courbure, et la coque réapparaît à une distance où elle était cachée ; sous (B), la coque, déjà effacée par la brume, ne reviendrait pas. L'observation de la réapparition est ce que Francis Bacon appellerait une **instance cruciale**. L'idée de l'expérience qui départage deux hypothèses revient dans toute la suite du chapitre.",
          ],
        },
        {
          b: "rem",
          titre: "Aucun argument n'établit la sphère parfaite",
          t: "Tous ces arguments établissent une surface convexe, ronde dans toutes les directions où on regarde. La conclusion « la Terre est une sphère » va plus loin que les prémisses. Newton déduit en 1687 que la rotation doit aplatir la Terre aux pôles ; les expéditions de géodésie envoyées au Pérou (1735) et en Laponie (1736) confirment l'aplatissement. Ainsi, même un résultat acquis dès l'Antiquité a été **précisé** : la Terre est un ellipsoïde aplati. Ce schéma (une thèse vraie dans les grands traits, corrigée dans le détail) s'oppose à la réfutation complète étudiée dans « Faillibilisme et histoire des réfutations ».",
        },
        {
          b: "h",
          t: "Ératosthène mesure la Terre",
        },
        {
          b: "p",
          t: "Savoir que la Terre est ronde, c'est une chose ; en connaître la taille en est une autre. Ératosthène de Cyrène, vers 240 avant notre ère, directeur de la bibliothèque d'Alexandrie, en donne une méthode, que nous connaissons surtout par Cléomède (*De la révolution des corps célestes*, I, 10), car son ouvrage est perdu. On lui doit aussi un traité intitulé *Geographika*, d'où l'on date souvent la naissance de la **géographie** comme discipline. Le cours note qu'Aristote, lui, ne fait pas de géographie au sens strict : il parle de la Terre dans une physique générale.",
        },
        {
          b: "def",
          titre: "gnomon",
          t: "Un **gnomon** est une tige plantée verticalement. L'angle que fait la direction du Soleil avec la verticale se lit à la longueur de son ombre : ombre nulle, Soleil au zénith ; plus l'ombre est longue, plus le Soleil est bas.",
        },
        {
          b: "thm",
          nom: "Méthode d'Ératosthène",
          t: [
            "Données : à Syène (Assouan), au solstice d'été à midi, le Soleil est au zénith (un puits éclairé jusqu'au fond, un gnomon sans ombre). À Alexandrie, au même moment, un gnomon donne un angle d'environ 7,2°, soit un cinquantième de cercle. La distance entre les deux villes est évaluée à 5 000 stades.",
            "Raisonnement : l'angle mesuré à Alexandrie est égal à l'angle au centre de la Terre entre les deux villes. Si 7,2° correspondent à 5 000 stades, le cercle entier (360°) correspond à 50 × 5 000 = 250 000 stades.",
          ],
          preuve: "Les rayons du Soleil, supposés parallèles, coupent la verticale d'Alexandrie (qui passe par le centre de la Terre) sous l'angle α. La droite qui joint Syène au centre porte aussi un rayon solaire, puisque le Soleil y est au zénith. Deux parallèles coupées par une sécante font des angles alternes-internes égaux : l'angle au centre entre Syène et Alexandrie vaut donc α. L'arc est proportionnel à l'angle : circonférence = (360° / α) × distance. Avec α = 7,2°, 360 / 7,2 = 50.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hypothèses de la méthode", t: "(1) La Terre est une sphère. (2) Les rayons solaires sont parallèles (le Soleil est très loin). (3) Syène et Alexandrie sont sur un même méridien. (4) Le Soleil est exactement au zénith à Syène. (5) La distance de 5 000 stades est exacte." },
            { titre: "Ce qui est faux, ce qui compense", t: "Les deux villes ne sont pas sur le même méridien (Syène est à environ trois degrés à l'est), Syène n'est pas exactement sur le tropique, la distance est une estimation de route. Ces erreurs se compensent en partie : le résultat tombe près de la valeur vraie." },
            { titre: "L'incertitude de l'unité", t: "Le **stade** n'a pas une valeur unique dans l'Antiquité. Selon le stade retenu (de l'ordre de 157 à 185 mètres), 250 000 stades donnent entre environ 39 000 et 46 000 km. La précision réelle d'Ératosthène reste donc discutée ; la méthode, elle, est irréprochable." },
          ],
        },
        {
          b: "p",
          t: "Épistémologiquement, la mesure repose sur la **comparaison de deux lieux** : un seul gnomon, en un seul endroit, ne dit rien de la taille de la Terre. Ce point, qui touche à ce que veut dire connaître un espace, est développé dans les chapitres de la philosophie de la nature cités plus haut ; retiens ici que la méthode transforme une question de taille en une question d'**angle** et de **proportion**, accessibles à l'observation.",
        },
        {
          b: "h",
          t: "Du Soleil à l'obliquité, de Marseille au Nord : mesurer en changeant de lieu",
        },
        {
          b: "p",
          t: "La même idée (relever des ombres et des hauteurs de Soleil à des moments et en des lieux différents) sert à d'autres résultats. On crédite Anaximandre (VIe siècle avant notre ère), d'après Pline, de la découverte de l'**obliquité de l'écliptique** : la hauteur du Soleil à midi varie entre les solstices et les équinoxes, parce que l'axe de la Terre est incliné sur le plan de son orbite. L'attribution est discutée. Ératosthène, selon Ptolémée, retient pour cet angle environ 24° (23° 51'), valeur voisine de la vraie à son époque (environ 23° 43').",
        },
        {
          b: "histoire",
          titre: "Pythéas de Marseille",
          t: [
            "Pythéas navigue, vers 330-320 avant notre ère, de Marseille (Massalia) vers le nord de l'Europe : îles britanniques, mer du Nord, peut-être la Baltique, et une terre qu'il appelle Thulé, au-delà de laquelle la mer se fige. À chaque escale, il note des mesures astronomiques (hauteur du Soleil, longueur de l'ombre du gnomon) et en tire des latitudes.",
            "Son ouvrage (*Sur l'Océan*) est perdu ; nous le connaissons par des citations, souvent hostiles : Polybe et Strabon le traitent de charlatan. Des travaux modernes, rapportés par le cours (*Pour la Science*, 2001), ont trouvé ses relevés cohérents avec les latitudes réelles : un témoin déprécié par ses contemporains a vu juste. Le cas montre à quelles conditions on croit un voyageur seul : voir plus bas la section « Critique des textes et reconstitution ».",
          ],
        },
        {
          b: "h",
          t: "Latitude et longitude : deux problèmes très inégaux",
        },
        {
          b: "def",
          titre: "latitude et longitude",
          t: [
            "La **latitude** d'un lieu est l'angle qui le sépare de l'équateur, compté vers le nord ou vers le sud. Elle se mesure par la hauteur du pôle céleste ou par celle du Soleil à midi.",
            "La **longitude** est l'écart angulaire à un méridien d'origine. Elle ne se lit pas sur le ciel fixe, puisque la rotation de la Terre balaie toutes les longitudes en vingt-quatre heures.",
          ],
        },
        {
          b: "thm",
          nom: "Latitude par la hauteur méridienne du Soleil (hémisphère nord, Soleil au sud)",
          t: "Latitude = 90° − hauteur méridienne du Soleil + déclinaison du Soleil ce jour-là. La déclinaison vaut 0° aux équinoxes, environ +23° 26' au solstice de juin et −23° 26' au solstice de décembre.",
          preuve: "À midi, la distance angulaire entre le Soleil et le zénith du lieu est 90° − h. Elle est aussi l'écart entre la latitude φ du lieu et la déclinaison δ du Soleil (le Soleil est à la latitude δ sur le méridien) : 90° − h = φ − δ si le Soleil est au sud. D'où φ = 90° − h + δ.",
        },
        {
          b: "ex",
          titre: "Un calcul de latitude",
          t: "Le 21 juin, le Soleil culmine à 60° au-dessus de l'horizon, au sud. Sa déclinaison est d'environ +23,44° : la latitude est 90 − 60 + 23,44 = 53,44° nord. Aux équinoxes (déclinaison nulle), une hauteur méridienne de 45° donne 90 − 45 + 0 = 45° nord.",
        },
        {
          b: "p",
          t: "Pourquoi le nord et le sud sont-ils faciles à repérer, l'est et l'ouest difficiles ? Parce que la Terre tourne autour d'un axe nord-sud : le pôle céleste est immobile (l'étoile polaire l'indique dans l'hémisphère nord ; dans l'hémisphère sud, on le trouve en prolongeant d'environ quatre fois et demie le grand axe de la Croix du Sud), tandis que l'est et l'ouest changent avec la rotation. Le mot **s'orienter** vient d'ailleurs d'*orient*, la direction du soleil levant.",
        },
        {
          b: "thm",
          nom: "Longitude par la comparaison de deux heures",
          t: "La Terre fait un tour de 360° en 24 heures : 15° de longitude correspondent à 1 heure. Il suffit donc de connaître, au moment du midi local, l'heure du méridien d'origine. Longitude = 15° × écart horaire ; à l'ouest si l'heure d'origine est en avance sur l'heure locale.",
          preuve: "Quand le Soleil passe au méridien d'un lieu, midi local, il a déjà passé au méridien d'origine si le lieu est à l'ouest : l'heure d'origine est alors en avance. Chaque heure d'avance représente un quinzième de tour : 15°. Si le chronomètre de bord marque 15 h au midi local, l'écart est de 3 h, soit 45° à l'ouest.",
        },
        {
          b: "histoire",
          titre: "Le problème de la longitude en mer",
          t: [
            "Deux solutions théoriques existaient : poursuivre sans cesse le calcul du cap et de la vitesse (**navigation à l'estime**, où la distance est vitesse × temps : 8 nœuds pendant 5 heures font 40 milles marins), ou emporter l'heure du port d'origine. La seconde exige un chronomètre qui résiste aux tempêtes et aux variations de température : le problème est mis au concours par le Parlement britannique en 1714.",
            "John Harrison achève son chronomètre H4 en 1759, éprouvé en mer en 1761-1762. En France, Pierre Le Roy et Ferdinand Berthoud produisent des chronomètres dans les années 1760. La méthode des **distances lunaires** (Nevil Maskelyne, *Nautical Almanac*, 1767) est une solution concurrente, à partir de tables astronomiques. Les cartes dépendent enfin de la **projection** choisie (celle de Mercator, 1569, conserve les angles et donc les caps).",
          ],
        },
        {
          b: "h",
          t: "Où commence le monde ? Convention et décision",
        },
        {
          b: "p",
          t: "La latitude a une origine naturelle (l'équateur, perpendiculaire à l'axe de rotation) ; la longitude n'en a pas. Le méridien de Greenwich est devenu l'origine internationale en 1884, à la conférence de Washington ; avant, chaque nation avait le sien (Paris, Ferro…), et la France ne s'est alignée que plus tard. Le choix de l'origine est **conventionnel** ; en revanche, la distance d'un lieu à l'origine, une fois la convention posée, est **objective**. C'est le schéma du conventionnalisme de Poincaré (voir « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »).",
        },
        {
          b: "ex",
          titre: "Les unités de l'échelle des temps géologiques",
          t: [
            "Les subdivisions de l'histoire de la Terre (ères, périodes, étages) sont définies par des **décisions** de commissions internationales : on choisit dans une coupe de roches un repère matériel, et on convient que la limite est à cet endroit. Ainsi, en 2009, la limite inférieure du Quaternaire a été abaissée à environ 2,58 millions d'années. En 2024, les instances de la stratigraphie ont refusé de reconnaître l'Anthropocène comme unité formelle de l'échelle. Dans les deux cas, le désaccord porte sur des critères et des conventions autant que sur des faits.",
            "Le cours rapporte à ce propos l'argument de G. S. Odin (2007) : un critère fondé sur le rôle de la pensée (les premiers outils) plutôt que sur des repères stratigraphiques purs serait une petite révolution dans les critères de définition de la chronologie. Nous ne reprenons pas le détail de cette proposition, que nous n'avons pas pu vérifier ; elle illustre bien qu'une définition scientifique peut reposer sur un choix.",
          ],
        },
        {
          b: "piege",
          titre: "Convention ne veut pas dire arbitraire",
          t: "Dire que la limite entre deux périodes est conventionnelle, ce n'est pas dire que les roches sont les mêmes de part et d'autre. Le choix d'un repère est contraint par ce qui s'observe (changements de faune, de climat, de chimie) et par l'utilité : un bon repère se retrouve partout. La convention porte sur *où* tracer la ligne, non sur ce qu'on y trouve.",
        },
        {
          b: "rem",
          titre: "La classification des sciences chez Aristote",
          t: "Aristote (384-322 avant notre ère) distingue la physique (étude des êtres qui portent en eux un principe de mouvement, composés de matière et de forme), les mathématiques (objets immobiles mais non séparés de la matière) et la philosophie première (objets immobiles et séparés) ; la correction à apporter à une lecture courante est qu'il retient quatre causes (matérielle, formelle, efficiente, finale), non la seule cause finale. Le détail est exposé dans « L'espace : une problématique, de la Grèce à Lucrèce ».",
        },
        {
          b: "retenir",
          t: [
            "Les preuves antiques de la rotondité sont des inférences à la meilleure explication ; une expérience (monter au mât) peut départager deux hypothèses rivales.",
            "Ératosthène obtient la taille de la Terre en comparant deux lieux : angle, proportion, hypothèses (sphère, rayons parallèles, même méridien) dont certaines sont fausses mais compensées.",
            "La latitude se lit sur le ciel ; la longitude suppose de transporter l'heure d'un lieu à un autre (15° par heure).",
            "Le méridien d'origine, les limites des périodes géologiques sont des conventions : on choisit où tracer, on ne choisit pas ce qu'on mesure.",
          ],
        },
      ],
    },
    {
      id: "moyen-age",
      titre: "Du Moyen Âge à la Renaissance : mesurer le mouvement",
      blocs: [
        {
          b: "p",
          t: "Entre le XIVe et le XVIIe siècle, un changement de méthode précède les grandes théories : on apprend à **mesurer** ce qui n'était que décrit, et à raisonner sur les mesures. Ce n'est pas encore la physique mathématique de Galilée et de Newton, mais ce sont les moyens de l'écrire. Pour le cadre cosmologique (Aristote, Buridan, Copernic, Kepler), voir le chapitre « Du cosmos médiéval à Newton et Leibniz » du domaine « Philosophie de la nature » ; on ne retient ici que ce qui touche à la méthode.",
        },
        {
          b: "h",
          t: "Oresme et la règle de la vitesse moyenne",
        },
        {
          b: "p",
          t: "À Oxford, au Merton College, des maîtres appelés les « calculateurs » (Thomas Bradwardine, William Heytesbury, Richard Swineshead) étudient dès les années 1330 comment les qualités varient en **intensité** : une chaleur, une vitesse. Ils cherchent des règles de comparaison. Nicolas Oresme (vers 1320-1382, évêque de Lisieux à partir de 1377, et non de Bayeux), dans son traité *Des configurations des qualités et des mouvements* (vers 1350), donne à ces règles une **représentation géométrique** : l'intensité est portée en hauteur au-dessus d'une ligne qui représente le temps ou l'étendue ; la figure ainsi formée est la « configuration » de la qualité.",
        },
        {
          b: "thm",
          nom: "Règle de la vitesse moyenne (règle de Merton)",
          t: "Un corps animé d'un mouvement uniformément accéléré parcourt, pendant un temps T, la même distance qu'un corps animé d'un mouvement uniforme pendant le même temps à la vitesse moyenne, c'est-à-dire à la moyenne de la vitesse initiale et de la vitesse finale : d = (v₀ + v₁)/2 × T.",
          preuve: "On porte le temps en abscisse et la vitesse en hauteur. Pour un mouvement uniformément accéléré, la figure est un trapèze (un triangle si le départ est au repos). Pour le mouvement uniforme à la vitesse moyenne, c'est un rectangle de même base. Or le trapèze et le rectangle ont la même aire : la hauteur moyenne du trapèze est la moyenne de ses deux côtés parallèles. L'aire sous la courbe étant, chez Oresme, la distance parcourue, les deux distances sont égales.",
        },
        {
          b: "ex",
          titre: "Un calcul",
          t: "Un corps part du repos et atteint 10 m/s en 4 secondes, avec une accélération constante. Vitesse moyenne : (0 + 10) / 2 = 5 m/s. Distance : 5 × 4 = 20 mètres.",
        },
        {
          b: "p",
          t: "L'idée neuve est double : on peut **quantifier** une grandeur qui n'avait que des degrés (« plus chaud », « plus rapide »), et l'**aire** d'une figure représente une quantité cumulée. Dans la partie linguistique, tu retrouveras la même idée sous la plume de Dauzat : la méthode graphique de Marey transforme des phénomènes qualitatifs en phénomènes mesurables (voir « Observation et enquête »). Galilée reprendra la règle dans les *Discours sur deux sciences nouvelles* (1638), en l'appliquant à la chute des corps.",
        },
        {
          b: "rem",
          titre: "Une révolution au XIVe siècle ? Un débat d'historiens",
          t: "Ockham, Buridan, Albert de Saxe, Oresme ne fondent pas la physique mathématique : ils donnent des moyens de mesurer le mouvement et rendent l'espace et le temps mesurables, indépendamment des enjeux métaphysiques. Que cette séquence ouvre Galilée est la thèse de continuité de Pierre Duhem (*Études sur Léonard de Vinci*, 1906-1913 ; *Le Système du monde*), que d'autres historiens, dans la ligne d'Alexandre Koyré, contestent en insistant sur la rupture du XVIIe siècle. Il faut donc écrire « le XIVe siècle prépare des outils », non « le XIVe siècle invente la physique moderne ».",
        },
        {
          b: "h",
          t: "Copernic : conservateur et révolutionnaire",
        },
        {
          b: "histoire",
          titre: "Copernic (1473-1543)",
          t: [
            "Nicolas Copernic publie *Des révolutions des orbes célestes* (*De revolutionibus orbium coelestium*) en 1543. Son système place le Soleil près du centre et fait de la Terre une planète. Ses raisons sont en partie géométriques (le calcul des mouvements devient plus économique), en partie traditionnelles : la sphère est la forme parfaite, qui contient tout, et les mouvements célestes sont circulaires.",
            "Copernic conserve donc un cosmos clos et les cercles parfaits. Sur l'étendue de l'univers, il ne tranche pas : il estime que la sphère des fixes est incomparablement plus grande que ce qu'on croyait, mais laisse aux philosophes de la nature la question de savoir s'il est fini ou infini (livre I, chap. 8). Dire qu'il « prouvait l'infinité de l'univers » est faux.",
            "En 1616, la Congrégation de l'Index suspend le livre « jusqu'à correction », en même temps qu'elle condamne la doctrine du mouvement de la Terre ; Galilée sera jugé en 1633.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que cet épisode apporte à la réflexion de la tradition islamique",
          t: "La suspension de 1616 est un cas où un modèle cosmologique est tenu pour incompatible avec une lecture reçue du texte sacré. La tradition islamique du kalām dispose, face à un tel risque, d'une distinction entre le texte et ses interprétations (*taʾwīl*) et n'a pas lié sa foi à un modèle astronomique particulier : voir la remarque « Le Coran et les modèles du ciel » dans « Du cosmos médiéval à Newton et Leibniz ». Elle montre aussi un risque symétrique : lier la foi à une physique, c'est la lier à une théorie révisable, comme l'exposent les chapitres « Faillibilisme et histoire des réfutations » et « Finitude cognitive et faillibilisme ».",
        },
        {
          b: "h",
          t: "La lunette, la lumière et le premier chiffre de la vitesse de la lumière",
        },
        {
          b: "p",
          t: "Le cours oppose, à la Renaissance, deux manières de traiter l'espace : une approche **expérimentale et numérique** (lunette, Galilée, mesure de la vitesse de la lumière, Copernic et Kepler), et une approche **artistique** (la perspective des peintres géomètres). Du côté de la science, l'espace tend à n'avoir plus de centre ; du côté de l'art, il se construit autour de l'œil. Cette seconde partie est traitée dans « L'espace dans les arts ». La remarque suivante corrige une erreur de chronologie de la source : la lunette date de 1608-1609 (Lippershey, puis Galilée) ; elle n'a donc pas permis Copernic (1543), ni les lois de Kepler (1609), établies avec les observations de Tycho Brahé à l'œil nu.",
        },
        {
          b: "ex",
          titre: "Rømer (1676) : mesurer ce qu'on croyait instantané",
          t: [
            "Ole Rømer observe à Paris les éclipses du satellite Io par Jupiter. Elles reviennent à intervalles très réguliers (environ 42 heures et demie). Mais, quand la Terre s'éloigne de Jupiter, elles surviennent de plus en plus en retard sur la table ; quand elle s'en rapproche, elles reviennent en avance. Sur six mois, l'écart cumulé atteint une vingtaine de minutes.",
            "Hypothèse expliquant l'écart : la lumière met du temps à parcourir la distance supplémentaire, soit le diamètre de l'orbite terrestre. D'où une vitesse finie de l'ordre de 220 000 km/s, trop faible d'environ un quart par rapport à la valeur vraie (environ 300 000 km/s), mais dont l'ordre de grandeur est le bon.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Valide (modus tollens). p : « la lumière se propage instantanément » ; q : « les éclipses d'Io reviennent à intervalles réguliers, quelle que soit la distance de la Terre à Jupiter ». L'observation d'un retard variable (¬q) réfute p. Remarque : le raisonnement repose sur l'hypothèse auxiliaire que les éclipses d'Io sont, en elles-mêmes, régulières.",
        },
        {
          b: "rem",
          titre: "Une thèse à manier avec précaution",
          t: "Le cours rattache la perspective à la perte du centre avec Copernic : une société qui perd sa place centrale se donnerait un outil géométrique de maîtrise de sa représentation. C'est une **hypothèse d'histoire externe** de l'auteur du cours, non démontrée (le détail est dans « L'espace dans les arts »). Pour la mettre à l'épreuve, il faudrait des cas comparables où l'un des termes manque ; voir la distinction entre histoire interne et externe dans « Progrès, vérisimilitude et démonstration dialectique ».",
        },
        {
          b: "histoire",
          titre: "Léonard de Vinci, ingénieur hydraulicien",
          t: "Léonard (1452-1519) dessine des projets de canaux en Lombardie et étudie des fleuves pour Louis XII et pour François Ier (Romorantin). Il cherche la pente qui emporte les sédiments tout en laissant un courant assez faible pour la navigation : la relation entre courant, pente et sédimentation est une question à la fois pratique et théorique. Ce cas, souvent cité, montre une **technique qui précède la science** : la connaissance des sols et de l'eau naît des chantiers avant de devenir théorie.",
        },
        {
          b: "retenir",
          t: [
            "Aux XIVe-XVe siècles, on apprend à quantifier des qualités et à représenter la vitesse par une figure : la règle de la vitesse moyenne se démontre par l'égalité de deux aires.",
            "Copernic est conservateur dans ses cercles parfaits et son cosmos clos ; il ne prouve pas que l'univers est infini.",
            "Rømer tire d'un retard régulier d'éclipses (modus tollens) la finitude de la vitesse de la lumière.",
            "Une thèse sur le rapport entre perte du centre et naissance de la perspective est une hypothèse d'histoire externe, non un résultat.",
          ],
        },
      ],
    },
    {
      id: "descartes-newton-leibniz",
      titre: "Descartes, Newton et Leibniz : lois, hypothèses et calcul",
      blocs: [
        {
          b: "p",
          t: "Trois philosophes ont donné à la science des outils durables : Descartes (la géométrie analytique, 1637), Newton (les fluxions et la gravitation, 1687) et Leibniz (la notation et les règles du calcul différentiel et intégral : le signe *dx*, le signe ∫). Leibniz a aussi créé la combinatoire et préparé la logique symbolique, par son projet d'un langage où le raisonnement se calculerait (*calculus ratiocinator*, caractéristique universelle). Ce sont, avec quelques autres, de rares philosophes qui ont fait avancer les sciences dures. Pour leurs doctrines de l'espace, du lieu et de Dieu, voir le chapitre « Du cosmos médiéval à Newton et Leibniz » ; ici, on ne retient que ce qu'on y apprend sur la **méthode** : ce qu'est une loi, ce qu'on peut en tirer sans mécanisme, comment on choisit entre théories.",
        },
        {
          b: "h",
          t: "Descartes : une loi tirée de Dieu, démentie par les chocs",
        },
        {
          b: "def",
          titre: "quantité de mouvement (au sens de Descartes)",
          t: "Pour Descartes (*Principes de la philosophie*, 1644, II, art. 36 et suivants), la **quantité de mouvement** d'un corps est le produit de sa grandeur (sa masse, dirait-on) par sa vitesse, **sans orientation** : c'est une grandeur positive, un nombre. Il pose qu'elle se conserve dans l'univers, parce que Dieu, immuable, conserve toujours la quantité de mouvement qu'il a mise au commencement : si une partie de la matière perd du mouvement, une autre en gagne autant.",
        },
        {
          b: "ex",
          titre: "Un calcul à la manière de Descartes",
          t: "Un corps A de masse 2 va à la vitesse 3 : sa quantité de mouvement est 2 × 3 = 6. Pour qu'un corps B de masse 1 en ait autant, il doit aller à la vitesse 6. Dans le texte de Descartes, un corps deux fois plus grand qui va deux fois moins vite a autant de mouvement.",
        },
        {
          b: "piege",
          titre: "Une loi déduite de la métaphysique, et fausse",
          t: [
            "La loi cartésienne est **fausse** si on la prend comme somme de nombres sans signe. Deux corps de même masse, lancés l'un contre l'autre à la même vitesse v, qui se heurtent et restent collés, se retrouvent immobiles : avant le choc, la somme vaut 2mv ; après, elle vaut 0. Ce qui se conserve, c'est la somme **vectorielle** de m·v, où les vitesses de sens contraire se retranchent (elle vaut 0 avant comme après).",
            "Leibniz a critiqué Descartes en 1686 dans une *Brève démonstration d'une erreur mémorable de Descartes* et a proposé de retenir plutôt la « force vive » (m·v²). Huygens, Wallis et Wren avaient établi dans les années 1660 la bonne règle des chocs ; Newton énonce la conservation de la quantité de mouvement vectorielle dans les *Principia* (1687). Au XVIIIe siècle, d'Alembert juge la querelle entre mv et mv² en partie verbale : les deux grandeurs se conservent, mais dans des conditions différentes (mv toujours, dans un système isolé ; mv² seulement dans les chocs élastiques).",
          ],
        },
        {
          b: "p",
          t: "La leçon de méthode est simple : une loi obtenue en **déduisant** d'un attribut divin (l'immutabilité) doit être contrôlée par les faits ; un raisonnement a priori peut aboutir à une loi qui échoue à l'épreuve des chocs. La tradition du kalām, qui n'a pas bâti sa physique sur la déduction de lois à partir des attributs de Dieu, aborde la question de la régularité d'une autre manière (voir « Causalité naturelle et divine, occasionnalisme »).",
        },
        {
          b: "h",
          t: "Les marées : une théorie fausse qui prédit juste",
        },
        {
          b: "p",
          t: "Dans le livre IV des *Principes* (1644), Descartes explique les marées par la pression de la Lune sur la matière subtile qui l'entoure, laquelle presse à son tour sur l'eau et la déforme ; le cours reproduit un schéma de trois enveloppes concentriques (roche, eau, air) et le tourbillon de la Lune. La théorie prévoit **deux marées hautes par jour lunaire**, soit environ une toutes les 12 heures 25 minutes, ce qui est correct. Le cours écrit « six heures douze » ; c'est l'intervalle approximatif entre une pleine mer et la basse mer suivante, la moitié de 12 h 25 min. La bonne théorie est celle de Newton (*Principia*, livre III) : les marées viennent de la **différence** d'attraction de la Lune (et du Soleil) entre les différents points de la Terre.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Non valide (affirmation du conséquent). p : « la théorie est vraie » ; q : « la théorie prédit correctement l'heure des marées ». Une théorie fausse peut prédire correctement : le raisonnement qui part de la réussite des prédictions pour conclure à la vérité du mécanisme est un sophisme formel (voir « Arguments valides et sophismes formels » dans la logique propositionnelle).",
        },
        {
          b: "rem",
          titre: "Prédire n'est pas expliquer",
          t: "Cet exemple illustre la **sous-détermination** des théories par les données : plusieurs mécanismes peuvent donner le même calendrier de marées. Seule une prédiction qui les départage (l'amplitude, la différence entre marées de vive-eau et de morte-eau, le déphasage selon les côtes) peut choisir. On retrouve la question de la valeur des critères de choix dans « Paradigmes, incommensurabilité et choix des théories » et la structure de l'hypothèse auxiliaire dans « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "h",
          t: "Newton : une loi mathématique sans mécanisme connu",
        },
        {
          b: "thm",
          nom: "Loi de la gravitation universelle (Newton, *Principia*, 1687)",
          t: "Deux corps de masses m₁ et m₂, à la distance d l'un de l'autre, s'attirent avec une force F proportionnelle au produit des masses et inversement proportionnelle au **carré** de la distance : F = G · m₁ · m₂ / d².",
          preuve: "Newton ne la déduit pas ; il la **conclut** : les lois de Kepler (orbites elliptiques, loi des aires, rapport des carrés des périodes aux cubes des distances) sont des conséquences mathématiques d'une force centrale en 1/d² (livre I, notamment les propositions 1 et 11), et la même force explique la chute des corps, les marées et le mouvement de la Lune (livre III). Le texte de Newton écrit des proportions, sans la constante G : celle-ci ne devient accessible qu'après l'expérience de Cavendish (1798), et sa notation est postérieure.",
        },
        {
          b: "ex",
          titre: "Lire une proportion",
          t: "Si la distance entre deux corps double, la force est divisée par 2² = 4. Si les deux masses doublent, à distance constante, la force est multipliée par 2 × 2 = 4. Si une seule masse triple, la force triple.",
        },
        {
          b: "p",
          t: "Le **problème philosophique** est l'action à distance : la loi dit avec quelle intensité les corps s'attirent, non comment. Dans le Scolie général ajouté à la seconde édition (1713), Newton écrit qu'il n'a pu encore déduire des phénomènes la raison des propriétés de la gravité et qu'il ne « feint » pas d'hypothèses (*hypotheses non fingo*). Dans une lettre à Richard Bentley (1693), il juge absurde qu'un corps agisse sur un autre à distance sans intermédiaire : il n'attribue donc pas la gravité à l'essence de la matière. Refuser d'inventer un mécanisme, ce n'est pas refuser la théorie : la loi est **vérifiable** sans mécanisme, par ses conséquences.",
        },
        {
          b: "rem",
          titre: "Qui a fourni quoi ?",
          t: "Le cours dit que Newton a tiré parti de considérations de Huygens sur la force centrifuge. Plus largement, la loi doit à Kepler (les lois du mouvement des planètes), à Huygens (force centrifuge, 1659-1673) et à Hooke (qui propose en 1679-1680 une force en 1/d²). Hooke s'estimera lésé, d'où une querelle de priorité. Le cours affirme aussi que la gravitation est la première loi physique vérifiée sans fondement mécanique ; c'est exagéré, puisque les lois de Kepler, découvertes en 1609 et 1619, étaient déjà des lois mathématiques sans mécanisme. Disons que c'est un des cas les plus célèbres.",
        },
        {
          b: "rem",
          titre: "Ce qu'en tire la réflexion des théologiens musulmans",
          t: "Une loi exacte sans mécanisme visible n'a rien de scandaleux pour une théologie qui lit le lien causal comme une coutume (*ʿāda*) que Dieu fait régner plutôt que comme une nécessité inscrite dans les choses (voir « Causalité naturelle et divine, occasionnalisme »). Mais il ne faut pas faire de Newton un occasionnaliste : il cherche des causes physiques, tout en refusant de les feindre. Et l'on retrouve le risque du « Dieu bouche-trou », traité dans « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "h",
          t: "La relativité du mouvement : Galilée, Newton et la balle de ping-pong",
        },
        {
          b: "p",
          t: "Selon le principe de relativité de Galilée (*Dialogue sur les deux grands systèmes du monde*, 1632), les lois de la mécanique ont la même forme dans tous les référentiels qui se déplacent d'un mouvement rectiligne uniforme les uns par rapport aux autres. On peut dire que A est immobile et B se déplace, ou l'inverse, ou que tous deux se meuvent ; aucune expérience de mécanique n'en décide.",
        },
        {
          b: "ex",
          titre: "La balle de ping-pong dans le train",
          t: [
            "Dans un train qui roule à vitesse constante, une balle rebondit sur une table : pour les voyageurs, elle monte et descend à la verticale. Vue du quai, elle suit une trajectoire oblique, une succession de paraboles, car elle garde la vitesse horizontale du train.",
            "Calcul : un train à 72 km/h avance de 20 m/s. En une demi-seconde, la balle se déplace, vue du quai, de 20 × 0,5 = 10 mètres horizontalement.",
          ],
        },
        {
          b: "piege",
          titre: "Newton n'a pas aboli le mouvement absolu",
          t: "La source du cours affirme que « Newton établit qu'il n'y a pas d'absolu du mouvement dans l'espace ». C'est inexact. Newton soutient l'existence d'un espace et d'un temps **absolus** (scolie des Définitions, *Principia*, 1687) et croit en déceler les effets dans la **rotation** : l'eau d'un seau qui tourne se creuse. Il admet seulement qu'un mouvement **uniforme** n'est pas détectable par des expériences de mécanique, ce qui est la relativité galiléenne. Ce sont Leibniz, puis Mach et Einstein, qui contesteront l'espace absolu ; voir « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "h",
          t: "Ligne, fluxions et infiniment petits",
        },
        {
          b: "p",
          t: "Avant Newton, on pensait une ligne comme une suite de points contigus. Newton la conçoit comme le **trajet d'un point en mouvement**. Le cours illustre cette idée par des vignettes de bande dessinée (Gotlib, Greg) : un clin d'œil, sans valeur argumentative. La légende de la pomme de Newton, popularisée par Voltaire, n'a pas de caractère de preuve.",
        },
        {
          b: "def",
          titre: "fluxion",
          t: "Une **fluxion** est la vitesse de variation d'une grandeur (une « fluente ») au cours du temps : c'est l'équivalent de la dérivée. La méthode inverse, qui retrouve la grandeur à partir de sa vitesse (la quadrature), équivaut à l'intégrale.",
        },
        {
          b: "ex",
          titre: "Un calcul de fluxions",
          t: "La position est x(t) = t². La fluxion est 2t : à t = 3 s, la vitesse est 6 m/s. Inversement, si la vitesse est 2t, la distance parcourue entre 0 et 3 s est l'aire sous la droite v = 2t, soit (3 × 6)/2 = 9 mètres : c'est t² pour t = 3.",
        },
        {
          b: "p",
          t: "Newton développe ses fluxions vers 1665-1671 ; Leibniz publie son calcul différentiel en 1684 ; d'où la querelle de priorité du début du XVIIIe siècle, que la Royal Society tranche en 1712 en faveur de Newton, dans un rapport où il a joué un rôle important. Le statut des infiniment petits reste **flou** : ce n'est pas parce que l'infiniment petit de Newton est « réel » que le calcul est rigoureux. George Berkeley l'attaque en 1734 (*L'Analyste*), et ce sont Cauchy puis Weierstrass qui donnent au XIXe siècle une base solide par la notion de **limite**. Un siècle et demi plus tard, l'analyse non standard d'Abraham Robinson (1960) a rendu un statut rigoureux aux infinitésimaux.",
        },
        {
          b: "h",
          t: "Leibniz : l'infini calculé, la simplicité et les deux règnes",
        },
        {
          b: "thm",
          nom: "Somme télescopique (série du triangle harmonique de Leibniz)",
          t: "La somme des N premiers termes de 1/(1·2) + 1/(2·3) + 1/(3·4) + … vaut 1 − 1/(N + 1) ; elle tend vers 1 quand N croît.",
          preuve: "Chaque terme se décompose : 1/(n(n+1)) = 1/n − 1/(n+1). Dans la somme, chaque fraction apparaît une fois avec le signe plus et une fois avec le signe moins, sauf la première (1/1) et la dernière (−1/(N+1)). Il reste 1 − 1/(N+1).",
        },
        {
          b: "ex",
          titre: "Neuf termes",
          t: "1/(1·2) + 1/(2·3) + … + 1/(9·10) = 1 − 1/10 = 9/10 = 0,9. Leibniz en tire que la somme d'une infinité de quantités de plus en plus petites peut être **finie**, et il y voit un outil pour calculer des aires (les quadratures) comme sommes de bandes de plus en plus fines. Le cours parle d'une « série croissante » : il s'agit d'une série dont les termes **décroissent** et dont les sommes partielles croissent vers 1.",
        },
        {
          b: "h",
          t: "Un critère de choix : le plus simple en hypothèses, le plus riche en phénomènes",
        },
        {
          b: "p",
          t: "Dans le *Discours de métaphysique* (1686, § 6), Leibniz écrit que Dieu a choisi le monde qui est à la fois le plus **simple en hypothèses** et le plus **riche en phénomènes**. Il l'illustre par une image géométrique : marque au hasard des points sur une feuille ; il existe toujours une ligne dont la notion est constante et uniforme, suivant une certaine règle, et qui passe par tous ; ce qui compte est la **simplicité de la règle**, non l'existence d'une courbe. Le critère combine le rasoir d'Ockham (peu d'hypothèses) et un critère de fécondité (beaucoup d'effets), et préfigure les critères de simplicité des théories ; voir « Induction, abduction, confirmation et probabilité » (section sur la parcimonie) et « L'acceptabilité rationnelle : vraisemblance et critère de préférence ».",
        },
        {
          b: "p",
          t: "Leibniz tient ensemble deux thèses : tous les phénomènes particuliers se peuvent expliquer mécaniquement et mathématiquement (*Discours*, § 18-22), mais les **principes généraux** de la mécanique relèvent de la métaphysique, c'est-à-dire des causes finales et de la perfection. Il parle plus tard de « deux règnes », celui des causes efficientes et celui des causes finales (*Monadologie*, 1714, § 79). Les lois qui peuvent être vraies ensemble sont dites **compossibles** ; la non-contradiction trie les ensembles possibles, et la perfection choisit parmi eux.",
        },
        {
          b: "rem",
          titre: "Une explication « par la philosophie » à manier avec prudence",
          t: "Le cours avance que l'opposition entre Newton (semi-empiriste) et Leibniz (déterministe) expliquerait le style britannique ou français de la tactique navale, entre rigueur du calcul et audace de la manœuvre. C'est une hypothèse très discutable, qui lie un style philosophique national à une pratique militaire ; nous ne la retenons pas comme un fait. Pour la philosophie de l'esprit de Leibniz, voir « Leibniz : perception, conscience et petites perceptions ».",
        },
        {
          b: "retenir",
          t: [
            "Descartes déduit une loi de l'immutabilité divine : la quantité de mouvement sans signe se conserve ; les chocs la démentent ; la bonne loi est vectorielle.",
            "Une théorie fausse peut prédire juste (les marées de Descartes) : conclure de la prédiction à la vérité, c'est affirmer le conséquent.",
            "Newton établit une loi exacte (force en 1/d²) sans en donner le mécanisme ; il soutient l'espace absolu, et seule la translation uniforme est indétectable.",
            "Le calcul infinitésimal est efficace avant d'être rigoureux ; la rigueur vient avec la limite (XIXe siècle) puis l'analyse non standard (1960).",
            "Leibniz propose comme critère de choix : le plus simple en hypothèses et le plus riche en phénomènes ; il tient ensemble mécanisme et finalité.",
          ],
        },
      ],
    },
    {
      id: "monde-calcule",
      titre: "Le monde calculé : navigation, exploration et bataille navale",
      blocs: [
        {
          b: "p",
          t: "Au XVIIe et au XVIIIe siècle, les conceptions **numériques** de l'espace gagnent la marine. Les grands explorateurs du XVIIIe siècle, comme Bougainville (tour du monde de 1766-1769) et James Cook (1768-1779), sont des officiers de marine : l'espace qu'ils parcourent est mesuré, cartographié, calculé. La question méthodologique que pose ce cas est précise : **jusqu'où un modèle calculé gouverne-t-il l'action ?** Le cours en fait un chapitre d'histoire de la pensée de l'espace ; on le lit ici comme une étude sur la distance entre un modèle et ce qu'il prétend commander.",
        },
        {
          b: "h",
          t: "Se repérer : l'aiguille et l'estime",
        },
        {
          b: "p",
          t: "Deux problèmes se posent au navigateur. Le premier est le **repérage précis** : la latitude se prend sur le ciel, la longitude exige un chronomètre (voir « Preuves de la rotondité et science antique »). Le second tient à la **boussole** : l'aiguille aimantée ne montre pas exactement le nord géographique ; l'écart, dit **déclinaison magnétique**, varie avec le lieu et le temps. Edmond Halley publie en 1701 la première carte des lignes d'égale déclinaison dans l'Atlantique.",
        },
        {
          b: "piege",
          titre: "Le courant des Aiguilles ne dévie pas les compas",
          t: "Le cours relie le « courant des Aiguilles » (*Agulhas*) à une déviation des compas. C'est une confusion. Le nom vient du **cap des Aiguilles** (*Cabo das Agulhas*, « cap des aiguilles »), à l'extrémité de l'Afrique : les navigateurs portugais y auraient constaté que l'aiguille de la boussole ne déviait pas, la déclinaison étant alors nulle. Le courant, lui, porte le nom du cap.",
        },
        {
          b: "p",
          t: "Le second aspect de la mise en nombre de la mer est **réglementaire** : les capitaines reçoivent des instructions de manœuvre. L'idée directrice est que, si la guerre est une science, les évolutions navales se décrivent par la géométrie.",
        },
        {
          b: "h",
          t: "La ligne de file et le vent",
        },
        {
          b: "p",
          t: "Dans la marine à voile, on combat **en ligne de file** : chaque navire suit le précédent, de façon que tous présentent leur bordée, c'est-à-dire leur flanc armé de canons, à l'ennemi. Un navire de premier rang (en service de 1690 à 1815) a trois ponts ; le cours donne 90 canons, soit 45 par bord, et seule la moitié de l'artillerie est utilisable. Les plus grands vaisseaux (le *Royal Louis*, la *Victory*) portent cent à cent vingt canons : le chiffre du cours est un ordre de grandeur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'avantage du vent", t: "Être **au vent**, c'est se trouver du côté d'où vient le vent par rapport à l'ennemi. Le navire au vent choisit le moment de l'engagement, peut aborder l'adversaire et lancer des brûlots sur lui. **Loffer**, c'est remonter au vent." },
            { titre: "L'avantage de la gîte", t: "Un voilier penche sous la poussée du vent, du côté opposé au vent. Le navire **au vent** de l'ennemi lui présente donc son flanc incliné vers la mer : les sabords du pont inférieur, tout près de l'eau, sont difficiles ou impossibles à ouvrir. Le navire **sous le vent** présente un flanc relevé, où toute l'artillerie sert : il a une meilleure puissance de feu et fuit facilement." },
          ],
        },
        {
          b: "p",
          t: "Dilemme : la plupart des marins préfèrent l'avantage du vent, mais est-ce rationnel ? Un navire sous le vent ne peut pas aisément se rapprocher d'un adversaire qui est au vent ; c'est le navire au vent qui impose la distance. Les traités d'évolutions navales cherchent donc une **tactique optimale** combinant ligne serrée et avantage du vent : Paul Hoste, *L'Art des armées navales* (1697 ; le cours dit 1691, ce qui est une erreur), puis John Clerk of Eldin, *An Essay on Naval Tactics* (1782 ; le cours dit 1781).",
        },
        {
          b: "h",
          t: "Quand la règle est violée : Béveziers, Chesapeake, les Saintes, Trafalgar",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'espace maritime est mesuré et cartographié. (prémisse)",
            "Il existe donc une tactique optimale pour tenir la ligne et garder le vent. (inférence)",
            "Les traités la cherchent ; on en dresse la liste (Depeyre, *Tactiques et stratégies navales*, 1998). (fait)",
            "Mais plusieurs victoires viennent de sa violation : à la bataille des Saintes (12 avril 1782), l'amiral britannique Rodney traverse la ligne française ; à Trafalgar (21 octobre 1805), Nelson attaque en deux colonnes perpendiculaires à la ligne ennemie. (fait)",
            "Donc les lois géométriques de l'espace ne suffisent pas à prédire l'issue d'un conflit. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Ce raisonnement est **plausible, non démonstratif** : il généralise à partir de quelques cas choisis, et le choix est biaisé (les ruptures victorieuses restent dans la mémoire, les ruptures désastreuses, moins). Il faut aussi nuancer les faits : des historiens attribuent une part de la rupture aux Saintes à un changement de vent, non à un dessein de Rodney seul. Surtout, une tactique optimale **contre un adversaire qui suit les règles** cesse de l'être quand l'adversaire change : une règle connue de tous devient un point faible. C'est la réflexivité de l'action stratégique, qu'un modèle géométrique de l'espace ne contient pas.",
        },
        {
          b: "histoire",
          titre: "Quelques repères",
          t: [
            "Béveziers (Beachy Head, 10 juillet 1690, nouveau style) : l'amiral de Tourville bat la flotte anglo-néerlandaise. Barfleur et la Hougue (mai 1692) : il est vaincu.",
            "La Chesapeake (5 septembre 1781) : de Grasse bat Graves, ce qui permet la victoire de Yorktown.",
            "Le cours explique que la logique déterministe de l'espace numérique s'applique mal au conflit, qui est aléatoire : l'issue dépend du vent, des fautes, de l'audace.",
          ],
        },
        {
          b: "h",
          t: "Lire l'histoire des terres lointaines avec des catégories européennes",
        },
        {
          b: "p",
          t: "Le cours propose une **lecture idéologique** de l'exploration : les peuples seraient hiérarchisés selon leur distance à une origine, lue dans le mot « aborigène », et la durée serait convertie en distance, ce qui annoncerait une lecture évolutionniste. Une correction d'étymologie s'impose : *aborigène* vient du latin *ab origine*, « depuis l'origine » ; le mot désigne les premiers habitants, non des gens qui seraient éloignés d'une origine commune avec les découvreurs. L'interprétation de l'auteur est une thèse qui reste à établir, non un fait.",
        },
        {
          b: "retenir",
          t: [
            "Mesurer la mer (latitude, longitude, déclinaison) est une chose ; gouverner l'action par un modèle géométrique en est une autre.",
            "Un raisonnement qui conclut de quelques ruptures victorieuses à l'insuffisance des règles est plausible, non démonstratif (biais de sélection, effet de la réaction de l'adversaire).",
            "Il faut corriger les sources : le courant des Aiguilles ne dévie pas les compas ; Hoste est de 1697 et Clerk of Eldin de 1782.",
            "L'explication d'un style tactique par une opposition philosophique nationale est une hypothèse, non un fait.",
          ],
        },
      ],
    },
    {
      id: "kant-geographie",
      titre: "Kant et la géographie : de la forme au processus",
      blocs: [
        {
          b: "p",
          t: "Emmanuel Kant (1724-1804) fait de l'espace une **forme a priori** de la sensibilité (*Critique de la raison pure*, 1781 ; voir « Du cosmos médiéval à Newton et Leibniz », section sur Hume et Kant). Or il enseigne aussi, de 1756 à 1796, la **géographie physique**, et décrit le monde avec des concepts souvent en décalage avec les récits des navigateurs de son temps, Cook et Bougainville. Il ne quitte pratiquement jamais Königsberg : quelques années de précepteur dans la région mises à part, il ne sort pas de la Prusse-Orientale. Ses leçons sont publiées en 1802 par Friedrich Theodor Rink, à partir de manuscrits et de notes de cours. Le contraste entre un philosophe de l'espace a priori et un professeur qui décrit la Terre sans la parcourir est un bon objet de réflexion sur ce qu'est une science descriptive.",
        },
        {
          b: "h",
          t: "Description de la nature, histoire de la nature",
        },
        {
          b: "def",
          titre: "géographie et histoire, selon Kant",
          t: "Dans l'introduction de sa *Géographie physique*, Kant range les connaissances selon deux ordres. La **description** (la géographie) classe les choses par **lieu**, selon l'ordre de l'espace : elle dit où sont les choses et comment elles sont réparties. L'**histoire** les classe par **temps**, selon leur genèse : elle dit comment elles sont devenues ce qu'elles sont. La logique spatiale est dite « physique » au sens large, celle du temps « historique ».",
        },
        {
          b: "p",
          t: "Le cours rapporte, d'après Marcuzzi, que Kant invente la géographie comme science spatiale et qu'il n'y a pas, pour lui, d'**histoire de la nature**, faute de données. Il faut nuancer : Kant a lui-même écrit une *Histoire générale de la nature et théorie du ciel* (1755), où il propose une genèse du système solaire à partir d'une nébuleuse, et trois textes sur le tremblement de terre de Lisbonne (1756), qui cherchent des causes naturelles. La thèse la plus exacte est que, pour la **Terre** au sens de la géographie, il juge les données insuffisantes pour écrire une histoire détaillée.",
        },
        {
          b: "h",
          t: "Raisonner de la forme au processus : le méandre",
        },
        {
          b: "ex",
          titre: "Les deux rives d'un méandre",
          t: [
            "Dans un méandre, le point le plus profond du fleuve est plus près de la rive **concave** (extérieure) que de la rive convexe. La rive concave est haute et abrupte, la rive convexe basse et en pente douce. Kant en tire que le courant creuse la rive concave et dépose sur la convexe.",
            "La géomorphologie moderne confirme et précise : l'écoulement est hélicoïdal ; le courant est plus rapide sur la rive concave, qu'il érode (berge d'érosion), et plus lent sur la rive convexe, où il dépose (banc de sable). Le méandre migre ainsi vers la rive concave.",
          ],
        },
        {
          b: "p",
          t: "Ce raisonnement va de la **forme** observée (les deux rives sont dissymétriques) au **processus** qui l'explique (l'érosion et le dépôt). C'est une inférence à la meilleure explication. Le cours le compare à Léonard de Vinci, qui part au contraire de la dynamique du courant (le processus) avant d'arriver aux formes. Pour Kant, l'espace est premier et le processus second ; pour Léonard, le processus est primordial. La géographie kantienne est alors décrite comme déterministe, visuelle, presque picturale.",
        },
        {
          b: "rem",
          titre: "Une affirmation à écarter",
          t: "Le cours se demande si Kant a lu les carnets de Léonard sans les citer. C'est très douteux : ces carnets n'étaient pas accessibles à Kant, dispersés et pour la plupart inédits à son époque. Nous ne retenons pas l'hypothèse.",
        },
        {
          b: "h",
          t: "Une inférence valide dont une prémisse est fausse : les déserts",
        },
        {
          b: "p",
          t: "Dans la même *Géographie*, Kant avance, tel que le cours le rapporte, que les déserts sont des plaines surélevées, plates et sans vallée, donc sans eau : il ne peut y avoir de rivière sans pente ni creux. On peut reconstituer l'argument.",
        },
        {
          b: "argument",
          premisses: ["p → (q ∧ r)", "s → ¬r"],
          conclusion: "s → ¬p",
          legende: "Valide. p : « il y a une rivière » ; q : « il y a une pente » ; r : « il y a un creux (une vallée) » ; s : « c'est un désert ». Une rivière exige pente et creux ; un désert n'a pas de creux ; donc un désert n'a pas de rivière. La validité ne garantit pas la vérité : la seconde prémisse est fausse en général.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Beaucoup de déserts ont des reliefs et des vallées sèches (les oueds, qui coulent après les pluies rares).",
            "La prémisse implicite « tous les déserts sont des plaines hautes » est fausse : le Sahara compte des massifs (Hoggar, Tibesti) et des dépressions, comme celle de Qattara, à 133 mètres sous le niveau de la mer.",
            "Le raisonnement confond cause et effet : l'absence d'eau vient du climat (circulation atmosphérique, aridité) ; la forme du relief en est en partie la conséquence, non la cause.",
          ],
        },
        {
          b: "p",
          t: "Ce cas rappelle qu'**un raisonnement valide dont une prémisse est fausse n'établit rien** : voir « Évaluer un argument » (validité et solidité) dans la logique de l'argumentation, et plus loin la section sur l'erreur d'un élève qui raisonne juste à partir d'une prémisse fausse.",
        },
        {
          b: "h",
          t: "Expliquer la forme actuelle par les processus actuels ?",
        },
        {
          b: "def",
          titre: "équifinalité et héritage",
          t: [
            "L'**équifinalité** désigne le fait que des processus différents peuvent produire des formes semblables. Une même forme ne permet donc pas de remonter à un processus unique.",
            "Un relief **hérité** est une forme qui n'est pas l'œuvre des processus actuels, mais de conditions passées, par exemple d'un climat glaciaire disparu : une vallée en auge, un lac de surcreusement.",
          ],
        },
        {
          b: "p",
          t: "Ces deux notions rendent fragile la méthode « de la forme au processus ». Si l'on explique la topographie d'aujourd'hui uniquement par les processus d'aujourd'hui, on s'expose à l'erreur. L'équifinalité est le pendant, en géomorphologie, de la **pluralité des causes** que nous retrouverons chez Mill et dans les lois phonétiques : un même effet, plusieurs causes possibles. La difficulté est identique : on ne peut pas conclure de l'effet à la cause sans exclure les autres causes capables de le produire. Cette distinction entre méthode d'actualisme et prudence sur l'héritage est reprise à propos de Hutton, Lyell et Cuvier (voir « Darwin et Wallace : lire le passé dans le présent »).",
        },
        {
          b: "retenir",
          t: [
            "Kant distingue la description (ordre de l'espace) et l'histoire (ordre du temps) ; il n'a pas nié toute histoire de la nature (1755, 1756).",
            "Le méandre est un raisonnement de la forme au processus : érosion sur la rive concave, dépôt sur la convexe.",
            "L'argument des déserts est valide, mais sa prémisse « un désert est sans creux » est fausse ; l'absence d'eau est d'abord climatique.",
            "Équifinalité et héritage empêchent d'expliquer sans précaution une forme actuelle par les processus actuels : cause unique impossible à conclure de l'effet seul.",
          ],
        },
      ],
    },
    {
      id: "humboldt-terrain",
      titre: "Humboldt et le travail de terrain",
      blocs: [
        {
          b: "histoire",
          titre: "Alexandre de Humboldt (1769-1859)",
          t: [
            "Naturaliste et voyageur prussien, Alexandre de Humboldt est indépendant de fortune : il finance lui-même, avec son héritage, son grand voyage en Amérique (1799-1804, avec le botaniste Aimé Bonpland : Venezuela, Cuba, Colombie, Équateur, Pérou, Mexique). Il publie l'*Essai sur la géographie des plantes* (1807), puis *Cosmos. Essai d'une description physique du monde* (cinq volumes, 1845-1862, le dernier posthume). Invité par le tsar, il parcourt la Russie en 1829. L'université de Berlin porte le nom des deux frères, Wilhelm et Alexandre.",
            "Le cours le décrit comme le créateur du **travail de terrain** et de la géographie des plantes, et comme un critique de la philosophie de la nature (*Naturphilosophie*) de l'idéalisme allemand. Des détails biographiques que le cours cite sur sa vie privée relèvent d'hypothèses contestées : nous ne les reprenons pas. Le roman de Daniel Kehlmann, *Les Arpenteurs du monde* (2005), met en scène un dialogue entre Humboldt et Gauss : c'est une œuvre de fiction, à lire comme une lecture, non comme une source.",
          ],
        },
        {
          b: "h",
          t: "La géographie des plantes : une loi de répartition",
        },
        {
          b: "p",
          t: "La thèse de Humboldt est que la répartition des végétaux suit des **lois** climatiques et d'altitude. Sur les flancs d'un volcan équatorial comme le Chimborazo, qu'il gravit en 1802 jusqu'à près de 5 900 mètres, la végétation s'étage : la chaleur décroît avec l'altitude, et chaque étage a ses plantes, comme on rencontre, en allant vers les pôles, des ensembles successifs. Son « tableau physique » des Andes (*Naturgemälde*) place sur une coupe, en regard des plantes, les altitudes, les températures et la pression atmosphérique. Il invente aussi les lignes isothermes (1817).",
        },
        {
          b: "p",
          t: "Le cours ajoute une interprétation de l'auteur : les plantes sont immobiles, mais les climats changent ; la logique spatiale des répartitions suppose donc **des déplacements au cours du temps** (des migrations de groupes d'espèces), et relève en fin de compte d'une histoire. C'est une thèse d'interprétation, qui prépare les raisonnements de Darwin et de Wallace sur lesquels nous reviendrons.",
        },
        {
          b: "h",
          t: "Trois temps de la méthode",
        },
        {
          b: "p",
          t: "Dans ses conférences de Berlin (à la fin des années 1820), Humboldt oppose à la philosophie de la nature une méthode **inductive** que le cours résume en trois temps.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Accumuler", t: "L'inventaire, la collection, le classement, l'expérimentation : on amasse des faits mesurés, relevés sur place et avec des instruments." },
            { titre: "2. Établir des certitudes", t: "On tire des faits des régularités qu'on peut affirmer : relations entre altitude et température, entre sols et végétation." },
            { titre: "3. Synthétiser", t: "On construit une synthèse rationnelle qui relie les faits entre eux (le *Cosmos*), au lieu de les déduire d'un principe posé d'abord, comme le fait la *Naturphilosophie*." },
          ],
        },
        {
          b: "rem",
          titre: "Rapprochements",
          t: "Ce schéma ressemble à l'inductivisme de Bacon, exposé dans « Induction, abduction, confirmation et probabilité », et à la méthode de Dauzat, dans la seconde partie de ce chapitre. Il suppose, comme eux, que les faits peuvent être recueillis avant la théorie ; or l'observation est **chargée de théorie** (voir « Faillibilisme et histoire des réfutations »), ce que Dauzat lui-même remarque à propos de l'enquêteur sans théorie (« Observation et enquête »).",
        },
        {
          b: "h",
          t: "Explorer, mesurer, nommer au XIXe siècle",
        },
        {
          b: "p",
          t: "L'exploration scientifique du début du XIXe siècle prolonge les grandes expéditions maritimes. L'expédition de Lewis et Clark (1804-1806) parcourt le territoire de la Louisiane, que les États-Unis ont acheté à la France en 1803. George Catlin peint les Indiens d'Amérique (1830-1838). Edward Eyre explore l'Australie (1840-1841). L'historien Bayly, cité par le cours, souligne que ces entreprises de **classification** n'ont pas toujours de but immédiat : cartographier, rassembler, nommer, devient une fin en soi.",
        },
        {
          b: "rem",
          titre: "Une correction",
          t: "La source écrit qu'entre 1801 et 1830 il n'y a presque pas de conflits territoriaux. C'est inexact : les guerres de l'Empire (jusqu'en 1815), la guerre de 1812 entre les États-Unis et la Grande-Bretagne, les indépendances d'Amérique latine, les guerres de conquête coloniale sont des conflits territoriaux majeurs. Il est plus exact de dire que l'exploration s'accompagne d'une expansion territoriale.",
        },
        {
          b: "def",
          titre: "triangulation",
          t: "La **triangulation** détermine des positions en mesurant les angles d'un réseau de triangles à partir d'une base de longueur connue, mesurée directement. De proche en proche, on couvre un territoire. Elle utilise les points hauts (sommets, clochers) d'où l'on vise les points voisins. C'est la méthode des grandes cartes géodésiques depuis le XVIIe siècle.",
        },
        {
          b: "p",
          t: "Le cours pose un problème de **sémiotique** : le vocabulaire naturaliste existe pour les êtres vivants (genres, espèces, nomenclature) mais non pour le **relief**. L'explorateur qui rencontre un paysage sans nom recourt à un vocabulaire littéraire : on « lit l'espace comme un texte ». Ce sont les géographes et les géomorphologues, avec la naissance de la géographie universitaire, qui inventent ensuite un vocabulaire précis. Précision : beaucoup de ces termes sont empruntés aux **parlers locaux** plutôt que forgés. *Moraine* vient de parlers alpins, *drumlin* de l'irlandais, *cirque* est une métaphore. La création du vocabulaire d'une science relève de ce que le chapitre « Définir, nommer, employer les mots » étudie.",
        },
        {
          b: "h",
          t: "Quand le terrain réfute : l'Australie « sens dessus dessous »",
        },
        {
          b: "p",
          t: "Pour les Européens, l'Australie est le pays « d'en bas » (*down under*) : les saisons y sont inversées, certains arbres y perdent leur écorce et non leurs feuilles (les eucalyptus), les mammifères pondent des œufs (les monotrèmes), de grands oiseaux ne volent pas (les émeus), des cygnes y sont **noirs**. Ces cygnes (*Cygnus atratus*) sont observés par Willem de Vlamingh en 1697, en Australie-Occidentale. L'Europe disait « cygne noir » pour désigner une chose impossible.",
        },
        {
          b: "ex",
          titre: "Les cygnes noirs et l'induction",
          t: "Popper (*Logique de la découverte scientifique*) prend l'exemple de « tous les cygnes sont blancs » pour montrer que des milliers d'observations favorables **ne prouvent pas** une généralisation, alors qu'**un seul** contre-exemple la réfute (voir « Induction, abduction, confirmation et probabilité » et « Réfutabilité, démarcation et critique de la falsification »). Observer dix mille cygnes blancs ne démontre pas que tous les cygnes sont blancs.",
        },
        {
          b: "histoire",
          titre: "La Royal Society et le style scientifique",
          t: "Thomas Sprat, dans son *Histoire de la Royal Society* (1667), exprime le programme de la société savante : demander aux voyageurs et aux savants des descriptions aussi proches que possible de la simplicité des mathématiques, en préférant la clarté aux ornements. Le style de la science, qui fait de l'ornement un défaut, est ainsi un choix de méthode.",
        },
        {
          b: "retenir",
          t: [
            "Humboldt crée la géographie des plantes (étagement en altitude, lois de répartition) et défend une méthode inductive contre la philosophie de la nature.",
            "Sa méthode : accumuler des faits mesurés, établir des régularités, bâtir une synthèse rationnelle ; elle suppose des faits recueillis avant toute théorie, ce que contredit l'observation chargée de théorie.",
            "L'exploration produit des cartes (triangulation) et un vocabulaire du relief, souvent emprunté aux parlers locaux.",
            "Les cygnes noirs d'Australie illustrent l'asymétrie entre confirmer et réfuter une généralisation.",
          ],
        },
      ],
    },
    {
      id: "darwin-wallace",
      titre: "Darwin et Wallace : lire le passé dans le présent",
      blocs: [
        {
          b: "p",
          t: "Au tournant des XVIIIe et XIXe siècles, la Terre devient un **produit de l'histoire** : ses roches, ses reliefs, ses vivants ont une date et une genèse. Cette mutation est la condition de la géographie moderne : on ne se contente plus de dire où sont les choses, on dit comment elles sont devenues ce qu'elles sont. Elle repose sur un mode de raisonnement, **inférer le passé à partir des traces présentes**, dont ce chapitre étudie les cas les plus nets.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Buffon (1707-1788)", t: "*Les Époques de la nature* (1778) découpe l'histoire de la Terre en sept époques et lui donne une durée bien supérieure à celle que la Bible lue à la lettre permettait ; il estime l'âge de la Terre à plusieurs dizaines de milliers d'années. Le cours le range parmi les « continuistes » face à Cuvier : le rapprochement est schématique, car Buffon est surtout un pionnier de l'histoire de la Terre par époques." },
            { titre: "Hutton (1726-1797)", t: "*Theory of the Earth* (1788, puis 1795) : les roches se forment et se détruisent en cycles, par l'érosion et le soulèvement. Il n'y a, dit-il, « pas de vestige d'un commencement, pas de perspective d'une fin »." },
            { titre: "William Smith (1769-1839)", t: "Il dresse en 1815 la première grande carte géologique de l'Angleterre et du pays de Galles. Il établit que chaque couche a ses fossiles caractéristiques, ce qui permet de la reconnaître d'un lieu à l'autre. L'âge des roches détermine leur position dans l'espace." },
            { titre: "Cuvier (1769-1832)", t: "Auteur du *Discours sur les révolutions de la surface du globe* (1825) : l'histoire de la Terre est coupée de **catastrophes** brusques, qui expliquent les disparitions d'espèces." },
            { titre: "Charles Lyell (1797-1875)", t: "*Principes de géologie* (1830-1833) : les causes qui ont façonné la Terre sont celles qu'on voit encore agir (érosion, volcans, séismes), avec le temps pour allié. William Whewell, en 1832, forge les mots *uniformitarianism* et *catastrophism* pour désigner les deux camps." },
          ],
        },
        {
          b: "def",
          titre: "actualisme (uniformitarisme) et catastrophisme",
          t: [
            "L'**actualisme**, ou uniformitarisme, est la thèse que les causes actuelles suffisent à expliquer le passé géologique : on lit dans le présent les processus du passé. Le **catastrophisme** admet que des événements brusques et d'une intensité sans égal dans le présent ont joué un rôle essentiel.",
            "Stephen Jay Gould (1965) a distingué quatre sens possibles de l'uniformité : celle des **lois** de la nature (postulat méthodologique, indispensable à toute science), celle des **processus** (on invoque seulement des causes comparables à celles que l'on observe), celle des **taux** (les événements ont toujours la même vitesse), celle de l'**état** (la Terre est toujours dans le même état). Les deux premiers sont des principes de méthode, les deux derniers des thèses empiriques, que les faits ont infirmées.",
          ],
        },
        {
          b: "rem",
          titre: "Les catastrophes sont revenues, sans l'être au sens de Cuvier",
          t: "L'impact d'un astéroïde à la fin du Crétacé (Alvarez et ses collaborateurs, 1980), les grandes inondations glaciaires de l'Ouest américain ont rendu respectable la thèse que certains événements brefs et violents comptent. Ils n'ont pas rétabli les révolutions de Cuvier, car on les explique par des processus **connus**, à des intensités rares : l'actualisme de méthode (même lois) y subsiste, l'actualisme de taux a disparu. Voir le même schéma chez Dauzat, qui fait de l'analogie entre évolutions passées et présentes un principe de la méthode historique (section « Critique des textes et reconstitution »).",
        },
        {
          b: "ex",
          titre: "Dater relativement deux couches",
          t: "Le **principe de superposition**, que l'on doit à Nicolas Sténon (1669), dit que, dans une série de couches non perturbée, la plus basse est la plus ancienne. Avec le principe de William Smith (une couche se reconnaît à ses fossiles), on date relativement des roches éloignées. La condition « non perturbée » est essentielle : des plis et des charriages renversent parfois des séries entières, d'où la nécessité de vérifier l'ordre par les fossiles.",
        },
        {
          b: "h",
          t: "Darwin : du voyage à la théorie",
        },
        {
          b: "p",
          t: "Charles Darwin voyage sur le *Beagle* du 27 décembre 1831 au 2 octobre 1836 (le cours donne tantôt 1831-1834, tantôt 1831-1836 : seule la seconde est exacte). Il lit pendant le voyage le premier volume des *Principes de géologie* de Lyell. *L'Origine des espèces* ne paraît qu'en 1859. Pour le cours, c'est la première théorie de l'évolution qui englobe la **mobilité de l'espace géologique** : les lieux changent, les vivants aussi.",
        },
        {
          b: "ex",
          titre: "Patagonie : d'anciens rivages en altitude",
          t: "Darwin observe des lignes d'anciens rivages, avec des coquilles marines, étagées sur les côtes de Patagonie. Raisonnement : ces coquilles vivent dans la mer ; elles se trouvent à terre à une certaine altitude ; la côte a donc été **soulevée**. Le séisme du 20 février 1835 au Chili, qui soulève localement la côte de plus d'un mètre, montre qu'un processus actuel suffit, répété longtemps. C'est l'actualisme en action : inférer du présent le passé, et prouver la plausibilité de l'hypothèse par un cas qu'on voit.",
        },
        {
          b: "h",
          t: "Les récifs coralliens : une théorie qui unifie",
        },
        {
          b: "p",
          t: "Dans *La Structure et la distribution des récifs coralliens* (1842), Darwin propose une théorie des trois types de récifs : le récif **frangeant**, le récif-**barrière** et l'**atoll** (anneau de corail autour d'un lagon). Son raisonnement :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les polypes qui bâtissent les récifs ne vivent que près de la surface, dans une eau peu profonde.",
            "Si le sol s'enfonce lentement, les polypes bâtissent vers le haut et suivent le niveau de la mer.",
            "Un récif frangeant, autour d'une île volcanique qui s'enfonce, devient récif-barrière (un lagon s'ouvre entre le récif et l'île), puis atoll quand l'île a disparu sous l'eau.",
            "Donc les trois types sont des stades d'un même processus.",
          ],
        },
        {
          b: "p",
          t: "La **valeur épistémique** est double. D'abord, la théorie **unifie** des cas qui semblaient distincts : les trois types de récifs ne sont plus trois faits sans lien. Ensuite, elle est **testable** : si les atolls reposent sur des socles volcaniques enfoncés, un forage doit trouver des calcaires de récif sur une grande épaisseur. Les forages de Funafuti (1896-1898) trouvent plus de trois cents mètres de calcaire de récif ; ceux d'Eniwetok (années 1950) en traversent plus de mille avant d'atteindre le socle volcanique : l'essentiel de la théorie est confirmé. Darwin passe ainsi d'une science d'**inventaire** (décrire les récifs) à une science **théorique** (les expliquer).",
        },
        {
          b: "h",
          t: "Les pinsons des Galápagos : ce que Darwin a vu et ce qu'on a ajouté",
        },
        {
          b: "p",
          t: "Les pinsons des Galápagos (une douzaine d'espèces, aux becs très différents, certaines cantonnées à certaines îles) sont célèbres comme preuve de l'évolution. Le raisonnement usuel est le suivant : les becs diffèrent d'une île à l'autre ; la nourriture disponible diffère aussi ; donc la **sélection locale** a transformé une population ancestrale venue du continent.",
        },
        {
          b: "piege",
          titre: "L'histoire telle qu'on la raconte est plus tardive que le voyage",
          t: "En 1835, Darwin n'avait pas noté, pour les oiseaux qu'il avait ramenés, l'île d'où chacun venait. C'est l'ornithologue John Gould qui, en 1837, reconnaît à Londres qu'il s'agit d'un groupe de pinsons très proches, non d'oiseaux de familles diverses. L'inférence complète est l'œuvre du Darwin plus tardif ; le nom de « pinsons de Darwin » est popularisé au XXe siècle (David Lack, 1947). Les moqueurs (autre oiseau des mêmes îles), dont les populations diffèrent selon l'île, ont compté davantage dans sa réflexion. Enfin, la confirmation par l'observation directe est venue de Peter et Rosemary Grant, qui ont mesuré dans les années 1970 les effets d'une sécheresse sur la taille des becs d'une population (île Daphne Major).",
        },
        {
          b: "h",
          t: "Wallace : la ligne et l'argument du non-déterminisme",
        },
        {
          b: "p",
          t: "Alfred Russel Wallace (1823-1913) explore l'archipel malais de 1854 à 1862 et rapporte plus de 125 000 spécimens (125 660, dit-il), qu'il décrit dans *L'Archipel malais* (1869). Il observe une séparation nette entre une faune de type **asiatique** (Bornéo, Bali) et une faune de type **australasien** (Célèbes, Lombok) : c'est la **ligne de Wallace**, qui passe entre Bali et Lombok, deux îles distantes de moins de quarante kilomètres. En 1858, depuis Ternate, il formule de façon indépendante la sélection naturelle, et son texte est lu avec celui de Darwin devant la Linnean Society.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La répartition des oiseaux ne coïncide pas avec les divisions physiques ou climatiques : deux îles voisines de climat semblable ont des faunes très différentes, alors que des îles éloignées ont des faunes proches. (observation)",
            "Si la distribution des vivants s'expliquait par les conditions physiques **actuelles**, des îles de climat semblable auraient des faunes semblables. (hypothèse examinée)",
            "Donc la distribution ne s'explique pas par les conditions physiques actuelles. (modus tollens)",
            "Donc elle s'explique par une **histoire** : une séparation ancienne et la lenteur de l'évolution. (inférence à la meilleure explication)",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Valide (modus tollens). p : « la distribution des vivants s'explique par le milieu physique actuel » ; q : « des îles de climat semblable ont des faunes semblables ». Le pas suivant (« donc par l'histoire ») n'est pas une conséquence de ces prémisses : il suppose qu'il n'y a que deux explications, le milieu actuel ou l'histoire, et c'est une hypothèse.",
        },
        {
          b: "p",
          t: "Wallace propose aussi une hypothèse sur les **mouvements de la croûte** : l'évolution biologique étant lente et les transformations de la Terre rapides, deux faunes peuvent se retrouver voisines sans se mêler. La science actuelle explique la ligne par la tectonique des plaques (rapprochement de la plaque australienne et de la plaque eurasiatique), par les variations du niveau de la mer (les plateaux de la Sonde et du Sahul, émergés lors des glaciations, ont relié les îles de chaque côté de la ligne, mais pas à travers le détroit profond qui la sépare) et par l'évolution. L'hypothèse précise de Wallace (un grand continent australasien fragmenté, une Asie qui s'étend par soulèvement volcanique) n'est pas retenue, non plus que son raisonnement par bilan de matière (les volcans « retirent » les fondations alentour), qu'il a rapproché des idées de Léonard de Vinci.",
        },
        {
          b: "rem",
          titre: "Une hypothèse falsifiée garde une valeur de méthode",
          t: "Les idées de Wallace sur la croûte sont fausses ; son raisonnement sur la distribution des vivants reste exemplaire : il met à l'épreuve une explication par le milieu actuel, la réfute par un contre-exemple, et se tourne vers une explication historique. L'idée d'une dérive des continents sera proposée en 1912 par Alfred Wegener, rejetée durant des décennies faute de mécanisme, puis admise dans les années 1960 avec les mesures du fond des océans. Voir, dans le même esprit, « Faillibilisme et histoire des réfutations ».",
        },
        {
          b: "retenir",
          t: [
            "La Terre devient un objet d'histoire (Buffon, Hutton, Smith, Cuvier, Lyell) ; l'actualisme est un principe de méthode (mêmes lois, processus comparables), non une thèse sur les taux.",
            "Darwin infère du présent le passé (terrasses, séisme de 1835) et unifie par une théorie testable (récifs et forages).",
            "L'histoire des pinsons est plus tardive que le voyage : Gould en 1837, Lack en 1947, les Grant dans les années 1970.",
            "Wallace réfute l'explication par le milieu actuel (modus tollens) puis conclut à une histoire, ce qui suppose que les deux explications sont les seules.",
          ],
        },
      ],
    },
    {
      id: "linguistique-inductive",
      titre: "La linguistique comme science inductive",
      blocs: [
        {
          b: "p",
          t: "Le livre IV de la *Philosophie du langage* (1912) est consacré aux **méthodes** de la linguistique. Il comprend cinq chapitres : les trois aspects de la science, l'observation, les méthodes d'interprétation (critique des textes), l'expérimentation et les méthodes d'induction (avec les lois linguistiques), la recherche étymologique. Pour le contenu linguistique de ces questions (sons, patois, étymologie), les chapitres « Sons, lois phonétiques et écriture (linguistique) », « Dialectes, familles de langues et étymologie (linguistique) » et « Linguistique : naissance et courants (Dauzat) » du domaine « Philosophie du langage » les exposent ; ici, on étudie la **forme des raisonnements**.",
        },
        {
          b: "h",
          t: "Une science qui prend conscience de sa méthode",
        },
        {
          b: "p",
          t: "Dauzat pose en thèse qu'une science a une **méthode propre**, qui dépend de son objet et de ses moyens d'investigation. La méthode ne se décrète pas : elle devient consciente quand la science est maîtresse d'elle-même, après avoir accumulé des résultats qui en garantissent les procédés ; c'est alors au technicien de la dégager. Les règles générales de méthode dérivent des lois de la pensée, c'est-à-dire de la logique ; mais les sciences sont **solidaires**, et la linguistique emprunte à d'autres.",
        },
        {
          b: "cartes",
          items: [
            { titre: "À la psychologie", t: "Pour tout ce qui touche à l'association des idées, à l'analogie, au sens des mots (sciences de l'individu)." },
            { titre: "À la physiologie", t: "Pour la production des sons et leur perception, par exemple la méthode graphique de Marey." },
            { titre: "Aux sciences sociales", t: "Pour tout ce qui fait de la langue un fait collectif : transmission, imitation, rapports des groupes." },
          ],
        },
        {
          b: "rem",
          titre: "Épistémologie générale et régionale",
          t: "Cette thèse oppose une réflexion **régionale** (la méthode d'une discipline, dégagée par ses praticiens) à une réflexion **générale** (la logique de toute science). Le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » étudie cette distinction. Dauzat pense qu'elles se complètent : la logique fournit les règles du raisonnement, la discipline fournit ses cas.",
        },
        {
          b: "h",
          t: "Où ranger la linguistique ?",
        },
        {
          b: "def",
          titre: "science inductive",
          t: "Une **science inductive** est une science qui va de l'**observation** des faits à la **détermination des lois**, et non l'inverse. Dauzat range la linguistique parmi elles.",
        },
        {
          b: "p",
          t: "Dauzat rappelle qu'Auguste Comte (*Cours de philosophie positive*, 1830-1842) et Herbert Spencer (classification des sciences, 1864) avaient **omis** la linguistique de leur classification. Edmond Goblot, dans son *Essai sur la classification des sciences* (1898), lui donne une place précise parmi les sciences sociales, mais la juge encore purement spéculative et la tient pour une science « ajournée ». Dauzat tient ce jugement pour inexact : la linguistique est déjà un corps de résultats établis par l'observation. L'argument illustre que **le rang d'une discipline dans une classification est un jugement sur son état de maturité**, donc révisable.",
        },
        {
          b: "rem",
          titre: "Une classification est un instrument",
          t: "Les catégories qu'une science emploie sont des **instruments**, non des découpages de la nature. Dauzat note que les phénomènes complexes qui évoluent « font éclater » les cadres trop rigides (livre IV, chapitre I). Les « langues » et les « dialectes », par exemple, sont des étiquettes commodes pour un continuum : voir le chapitre « Dialectes, familles de langues et étymologie (linguistique) » (loi de Gaston Paris). Ce thème rejoint le conventionnalisme discuté dans « Preuves de la rotondité et science antique » (limites des périodes géologiques).",
        },
        {
          b: "h",
          t: "Statique, cinématique, dynamique",
        },
        {
          b: "p",
          t: "Dauzat emprunte à la mécanique (et, dit-il, à la biologie) une division en trois aspects. Auguste Comte parlait déjà de **statique** sociale et de **dynamique** sociale ; Ampère avait donné le mot **cinématique** (1834) à l'étude du mouvement sans ses causes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Statique", t: "L'étude des faits qui **coexistent** et s'équilibrent à un moment donné : l'état de langue. Elle classe les sons, les formes, les mots, dans une description. Dauzat dit que la phonétique et la sémantique dominent ces trois aspects." },
            { titre: "Cinématique", t: "La **description des évolutions** : comment un son, une forme, un sens se sont transformés, à quelle époque, par quelles étapes. Elle établit des successions." },
            { titre: "Dynamique", t: "La recherche des **forces** qui conditionnent les évolutions : leurs causes, leurs lois." },
          ],
        },
        {
          b: "p",
          t: "On rapproche volontiers la statique et la cinématique de la future opposition de Saussure entre **synchronie** (un état de langue) et **diachronie** (son évolution), publiée en 1916 dans le *Cours de linguistique générale*. Elles ne se recouvrent pas : la dynamique de Dauzat est une recherche de **causes**, que Saussure écarte de la description synchronique et laisse à la diachronie.",
        },
        {
          b: "thm",
          nom: "Décrire une loi, ce n'est pas encore l'expliquer",
          t: "Cinématique et dynamique sont **logiquement distinctes**. Une loi de succession (« tel son devient tel autre dans telles conditions ») décrit un mouvement ; une explication dynamique donne la cause de ce mouvement.",
          preuve: "Exemple de la physique : les lois de Kepler (orbites elliptiques, loi des aires) décrivent le mouvement des planètes sans en dire la cause ; c'est de la cinématique. La loi de la gravitation de Newton en donne la cause ; c'est de la dynamique (voir « Descartes, Newton et Leibniz : lois, hypothèses et calcul »). On peut avoir l'une sans l'autre : Kepler connaît les trajectoires sans connaître la force.",
        },
        {
          b: "p",
          t: "Dauzat remarque que, **en phonétique historique**, les deux aspects sont en fait confondus : on cherche des lois de **succession** (descriptives) en croyant atteindre des causes. En sémantique, les lois de succession sont contestées, et l'étude des évolutions est plus tâtonnante (voir « Lois phonétiques et lois sémantiques »).",
        },
        {
          b: "h",
          t: "Le rythme de la science : synthèse, analyse, synthèse",
        },
        {
          b: "p",
          t: "Dauzat décrit un **rythme** : des découvertes rapides, des généralisations hâtives et des erreurs ; puis une réaction rigoriste, qui reprend le détail par une analyse minutieuse, parfois pendant un demi-siècle ; enfin un retour aux synthèses, mieux fondées. On reproche aux linguistes de ne regarder que l'infiniment petit, la loupe et le microscope à la main, en méprisant les idées générales ; Dauzat répond que la science regroupe désormais ses lois spéciales en formules générales.",
        },
        {
          b: "rem",
          titre: "Ce que ce schéma est, et n'est pas",
          t: "C'est un schéma d'historien, plausible mais tiré d'un petit nombre de cas. Il ressemble par certains traits à l'alternance de la « science normale » et de la crise chez Kuhn (voir « Paradigmes, incommensurabilité et choix des théories »), mais il ne dit rien de l'incommensurabilité : la synthèse suivante reprend les résultats de l'analyse. Dauzat y voit une raison d'espérer, non une loi.",
        },
        {
          b: "h",
          t: "Trois sortes de monographies",
        },
        {
          b: "p",
          t: "Les langues mortes ne se connaissent que par des textes **littéraires**, remarque Dauzat avec Berthold Delbrück. Il distingue donc trois sortes de monographies : celles qui décrivent **un langage à un moment précis** ; les monographies **comparatives** de sons, de formes ou de mots ; les travaux d'**ensemble**. La seconde catégorie a été négligée. Gaston Paris demande, en 1888, devant le Congrès des sociétés savantes, une monographie de chaque commune, de chaque son, de chaque forme et de chaque mot. L'idée est que **la synthèse repose sur des matériaux locaux, minutieux, comparables entre eux**.",
        },
        {
          b: "retenir",
          t: [
            "Une science dégage sa méthode après avoir accumulé des résultats ; la logique donne les règles générales, la discipline donne ses cas.",
            "Dauzat range la linguistique parmi les sciences inductives, contre les classifications de Comte et de Spencer qui l'omettaient.",
            "Statique, cinématique, dynamique : l'état, la description du changement, la recherche des causes ; décrire une succession n'est pas expliquer (Kepler et Newton).",
            "Le rythme synthèse hâtive, analyse minutieuse, synthèse mieux fondée est un schéma d'historien, non une loi.",
          ],
        },
      ],
    },
    {
      id: "observation-enquete",
      titre: "Observation et enquête",
      blocs: [
        {
          b: "p",
          t: "Le chapitre II du livre IV de Dauzat porte sur l'**observation**. Son contenu linguistique (illusions de l'ouïe, notation phonétique, phonétique expérimentale, atlas) est exposé dans les sections « Observer et noter les sons » et « Phonétique expérimentale » de « Sons, lois phonétiques et écriture (linguistique) », et dans la section « Dialectologie » de « Dialectes, familles de langues et étymologie (linguistique) ». On ne répète pas ces faits : on examine ici les **arguments de méthode**, comme on le ferait pour n'importe quelle science.",
        },
        {
          b: "h",
          t: "L'argument de l'intervalle : pourquoi les documents anciens comptent",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le changement linguistique est lent. (prémisse)",
            "Observer une courte période sur un petit champ fait prendre pour essentiel le fortuit : des faits secondaires, individuels, exagérés (erreurs de perspective). (prémisse)",
            "Il faut donc de grands intervalles de temps pour juger de l'ampleur des évolutions : les documents écrits des langues mortes sont essentiels. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "La seconde prémisse est le point faible. Dauzat note lui-même le **risque inverse** : négliger les matériaux vivants. Les linguistes ont montré depuis que l'on peut saisir un changement en cours en comparant, à un moment donné, des locuteurs de générations différentes (le « temps apparent » de William Labov, années 1960) : un petit champ n'interdit pas de voir le mouvement, si l'échantillon est bien construit.",
        },
        {
          b: "h",
          t: "Une typologie de l'observation",
        },
        {
          b: "cartes",
          items: [
            { titre: "Directe et subjective", t: "Le linguiste s'observe lui-même : il note ses propres sons ou ses propres associations de mots." },
            { titre: "Directe et objective", t: "Il observe autrui : il écoute, note, interroge. C'est le cas de l'enquête de terrain." },
            { titre: "Instrumentale", t: "Il emploie des appareils qui enregistrent ou mesurent : ce sont des « sens » supplémentaires." },
            { titre: "Phonétique ou sémantique", t: "L'objet observé est ou bien les **sons** (qu'on peut mesurer), ou bien des **phénomènes psychologiques**, les sens (qu'on ne peut qu'inférer). L'interprétation des textes relève d'une autre méthode, vue dans « Critique des textes et reconstitution »." },
          ],
        },
        {
          b: "h",
          t: "S'observer soi-même : trois critiques",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'**attention modifie le phénomène** : celui qui surveille sa prononciation ne parle plus comme d'ordinaire.",
            "L'**idée préconçue** biaise ce qu'on entend : on retrouve ce qu'on attend.",
            "L'observation de soi ne donne que des **monographies isolées** et privilégie les particularités individuelles : seule l'observation **objective** généralise.",
          ],
        },
        {
          b: "p",
          t: "Les deux premières critiques décrivent, avant la lettre, le biais d'attention et le biais de confirmation. Il y a pourtant une **objection** : avant les instruments, l'introspection était la seule voie vers les mouvements internes de l'articulation. Ce n'est pas un hasard si Comte attaquait déjà l'introspection en psychologie : le dilemme est général. Quant aux **illusions de l'ouïe**, aussi tenaces que les illusions d'optique, Dauzat y voit une raison d'éduquer l'oreille par l'écriture phonétique : les tempéraments « visuels » voient le mot écrit en l'entendant (voir « Observer et noter les sons »).",
        },
        {
          b: "h",
          t: "Mesurer plutôt que qualifier : l'observation instrumentale",
        },
        {
          b: "def",
          titre: "observation instrumentale et expérimentation",
          t: [
            "L'**observation instrumentale** emploie des appareils pour enregistrer ou mesurer ce que les sens saisissent mal ; elle ne change pas la situation observée.",
            "L'**expérimentation** suppose qu'on **modifie les conditions** pour voir l'effet. Dauzat critique le nom de « phonétique expérimentale », créé vers 1890 et à la mode : c'est surtout, dit-il, une science d'observation par instruments, l'analyse physiologique de la parole. Il réserve « expérimental » aux applications pratiques (voir la fin de cette section).",
          ],
        },
        {
          b: "p",
          t: "Il cite Étienne-Jules Marey : les appareils inscripteurs sont de **nouveaux sens**, d'une précision étonnante. Les appareils (palais artificiel, méthode graphique) sont décrits dans « Sons, lois phonétiques et écriture (linguistique) » ; on retient ici leur statut : ils transforment le qualitatif en mesure.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une science exige une détermination numérique. (prémisse)",
            "Les qualificatifs vagues (claire, sourde, ouverte, fermée) donnent lieu à des malentendus : le même son est dit « ouvert » dans une langue et « fermé » dans une autre. (prémisse)",
            "Donc la mesure doit remplacer la qualité. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Évaluer l'argument de la mesure",
          t: "La seconde prémisse est solide : des termes vagues divisent les observateurs. La première est trop forte : des sciences à données ordinales ou classificatoires existent, et la mesure ne vaut que si l'on sait **quoi** mesurer (le chapitre « Sons, lois phonétiques et écriture (linguistique) » montre que la mesure ne dit pas quels écarts comptent pour les locuteurs). Lord Kelvin voulait que l'on ne sache vraiment que ce qu'on mesure ; Oresme avait déjà quantifié les qualités (voir « Du Moyen Âge à la Renaissance : mesurer le mouvement »). L'argument justifie donc l'effort de quantification, non l'idée que toute science se réduit au nombre.",
        },
        {
          b: "h",
          t: "Observer le sens : trois objections et leurs réponses",
        },
        {
          b: "p",
          t: "Pour la sémantique, l'observation auditive subsiste : on écoute ce que les gens disent, ou on interroge sur ce qu'ils entendent par un mot. Les philosophes opposent trois objections à l'observation **subjective** des sens ; Dauzat répond à chacune.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Elle ne fait pas connaître la cause", t: "Réponse : grief écarté. Le linguiste doit d'abord **constater** les faits ; la science ne cherche pas toujours la cause." },
            { titre: "2. L'attention modifie le phénomène", t: "Réponse : c'est moins grave en sémantique qu'en phonétique." },
            { titre: "3. Elle confond faits individuels et faits généraux", t: "Exemple : l'échelle des synonymes varie d'un individu à l'autre. Cette objection est **fondée** ; elle impose de recourir à la méthode objective." },
          ],
        },
        {
          b: "rem",
          titre: "Les synonymes dans la logique arabe",
          t: "La question de la synonymie renvoie, dans le manṭiq, aux termes dits *mutarādif* (les expressions « synonymes »), que la logique arabe distingue des homonymes (*mushtarak*) dans son classement des rapports entre mots et sens ; voir la logique « La logique arabe classique (manṭiq) ». La leçon est la même : un sens se contrôle par l'usage de plusieurs locuteurs, non par l'intuition d'un seul.",
        },
        {
          b: "h",
          t: "Observation passive, observation active",
        },
        {
          b: "def",
          titre: "observation passive et active",
          t: "L'**observation passive** consiste à écouter sans être connu : elle est meilleure, car elle ne perturbe pas la parole. L'**observation active** consiste à **interroger**, donc à provoquer la réponse. Dans ce cas, l'interrogé ne doit pas connaître le but de la question ; et la traduction depuis la langue littéraire expose à des erreurs.",
        },
        {
          b: "histoire",
          titre: "Gilliéron contre Rousselot",
          t: [
            "Jules Gilliéron veut qu'on s'en tienne à la traduction du premier jet, **même inexacte** : elle est spontanée. L'abbé Rousselot soutient qu'il faut se garder de l'erreur : une réponse extorquée n'est pas du franc parler.",
            "Dauzat rapporte une paysanne du Poitou à qui l'on demande, en patois, le mot pour « un cheval » et qui, pressée de donner un terme étranger, **invente** : *chval*, puis *chvô*, puis *chvâ*, au fil des insistances. De même, « allez-vous-en » est traduit par « allons-nous-en ».",
          ],
        },
        {
          b: "p",
          t: "Le dilemme est celui de tout enquêteur : respecter la première réponse (spontanée, mais peut-être fausse) ou la contrôler (précise, mais influencée par l'enquêteur). La solution de Dauzat est **séquentielle** : commencer par l'observation passive ; quand la langue est connue, recourir à l'interrogation pour éviter un **cercle vicieux**, où l'on ne trouverait que ce que l'on demande.",
        },
        {
          b: "h",
          t: "Les règles de l'enquête de terrain",
        },
        {
          b: "p",
          t: "Dauzat estime à une trentaine de milliers le nombre des patois de France, à peu près un par commune. Il en tire des règles pour l'étude des patois.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Observer et noter sur place.** Pas d'enquête **par correspondance** : l'éducation phonétique à distance est impossible, la multiplicité des oreilles ruine la comparaison, et les correspondants (instituteurs, curés, souvent non originaires du lieu) sont inégaux.",
            "Recourir à des **témoins natifs** : originaires du pays ou installés depuis l'enfance.",
            "**Contrôler** par des conversations avec des gens de toute condition et de tout âge.",
            "L'**amateur** peut être utile : il enregistre son propre patois, après une formation par un phonéticien, et ne note que ce qu'il a « entendu ».",
          ],
        },
        {
          b: "p",
          t: "On reconnaît dans les raisons de Dauzat des principes qui valent pour toute enquête : la **comparabilité** (même méthode partout), la **qualité du témoin** (voir plus bas), la **formation** de l'observateur. Les procédés postaux, comme celui de Georg Wenker en 1876 pour l'atlas allemand, sont de ceux qu'il juge inférieurs à l'enquête directe (voir la section « Dialectologie »).",
        },
        {
          b: "h",
          t: "L'observateur sans théorie fabrique de fausses lois",
        },
        {
          b: "p",
          t: "Dauzat décrit un danger de l'observateur **passif et non philologue** : il note chaque réalisation comme un son différent. Le philologue qui travaille ensuite sur ces documents conclura à une différence phonétique réelle : par exemple, que la consonne labiale conserve l'allongement de la voyelle précédente et que la linguale l'abrège. La conclusion est **fausse** : elle est produite par l'artefact de l'enquête. Le mécanisme de la sur-différenciation est décrit dans « Dialectologie » (« L'enquêteur sans théorie : l'objection phonétique »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un enregistreur passif note tout sans trier. (prémisse)",
            "Une théorie guide la sélection des faits pertinents : sans elle, on ne sait pas distinguer une variante d'une différence. (prémisse)",
            "Donc l'observation sans théorie peut produire de fausses lois. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "C'est l'argument de l'**observation chargée de théorie**, que le chapitre « Faillibilisme et histoire des réfutations » étudie : tout relevé suppose un tri. Il y a un **contre-risque**, que Dauzat voit : l'observation guidée par la théorie peut aussi se tromper, en ne retenant que ce qui confirme l'attente. La parade est la **diversité des observateurs et des contrôles**.",
        },
        {
          b: "h",
          t: "Le questionnaire : une ébauche, modifiée sans cesse",
        },
        {
          b: "p",
          t: "Un questionnaire établi d'avance est une **ébauche** qu'on modifie en cours de route : « on ne peut prévoir ce que l'on ne connaît pas ». L'enquêteur doit être un observateur **actif**, presque un « expérimentateur », capable de changer ses batteries ; Gilliéron a augmenté son questionnaire pour les patois du Midi. Un questionnaire fixé laisse passer des faits intéressants « à travers les mailles du filet ». Dauzat nuance : l'*Atlas linguistique de la France* cherchait une vue d'ensemble, non l'étude approfondie d'une région, et les inconvénients de l'observateur passif y étaient donc moins graves. **La méthode doit s'adapter au but.**",
        },
        {
          b: "ex",
          titre: "Corent (Basse-Auvergne) : une observation inattendue",
          t: [
            "Dauzat enquête à Corent. Son questionnaire ne comporte que deux infinitifs de la première conjugaison : « aller » et « chanter » (*tsantè*). Puis il entend *ama* (« aimer »), avec un *a* final. L'observation est surprenante : l'infinitif n'a pas toujours la même voyelle finale.",
            "Il formule alors l'hypothèse que l'infinitif est en *a* seulement après une consonne **labiale**, et la **met à l'épreuve** par une série d'exemples nouveaux, préparés pour la contredire si elle est fausse. Le cours ne rapporte pas le détail des résultats, que nous ne reprenons pas ; Dauzat y voit le premier indice d'un phénomène phonétique important.",
          ],
        },
        {
          b: "rem",
          titre: "Abduction puis test",
          t: "La démarche suit le schéma de l'abduction de Peirce (voir « Induction, abduction, confirmation et probabilité ») : un fait surprenant, une hypothèse qui l'expliquerait, un **test** par des cas nouveaux. Elle montre aussi le lien avec la méthode de la **différence** de Mill (voir « Méthodes de Mill et reconstruction étymologique ») : deux infinitifs de même classe (*tsantè*, *ama*) qui diffèrent par la consonne qui précède la finale et par la voyelle finale. Un observateur passif, ne cherchant rien de précis, n'aurait peut-être rien remarqué.",
        },
        {
          b: "h",
          t: "Gagner la confiance, choisir son témoin",
        },
        {
          b: "liste",
          items: [
            "**Gagner la confiance** de l'indigène : le paysan prend l'enquêteur pour un agent du fisc, un anarchiste, un espion.",
            "**Séjourner longtemps** : Gilliéron a séjourné à Vionnaz (Valais). La synonymie locale et les détails morphologiques ne se livrent qu'au long contact.",
            "**Ne pas questionner la syntaxe** : la phrase se brise quand on la manie avec réflexion ; on ne l'étudie que dans la conversation.",
            "**Noter sans cesse** sur un carnet, **classer** et repérer les lacunes ; **distinguer ce qui est naturel de ce qui est extorqué**.",
            "**Étudier cinq ou six points** éloignés et socialement différents, pour ne pas prendre le particulier pour le général.",
            "**Consigner l'identité du témoin** (nom, âge, origine, état social), comme le fait la notice de l'*Atlas linguistique de la France* : le témoin doit être originaire du pays ou y avoir vécu depuis l'enfance.",
          ],
        },
        {
          b: "p",
          t: "Dauzat insiste sur l'**urgence** : les patois disparaissent, et l'on regrette les efforts perdus faute de méthode. La présence de l'enquêteur modifie la situation ; sa solution est l'**intégration longue**. William Labov (*Sociolinguistic Patterns*, 1972) a appelé ce problème le **paradoxe de l'observateur** : on veut savoir comment les gens parlent quand on ne les observe pas, et l'on ne peut l'apprendre qu'en les observant.",
        },
        {
          b: "h",
          t: "Expérimenter sur le langage",
        },
        {
          b: "p",
          t: "Dauzat juge l'expérimentation **récente et prudente**. La fantaisie des interprétations anciennes avait fait réclamer l'observation rigoureuse ; l'expérimentation en est l'**auxiliaire**. La phonétique expérimentale mérite son nom quand elle **modifie** la prononciation d'un sujet : enseignement, correction, éducation des sourds-muets, chant. Elle a révélé les rapports de la voix chantée et de la voix parlée, ou de la parole et de l'ouïe, et les illusions de l'oreille que révèlent les appareils d'autocontrôle. Même **poser des questions** et « retourner » le sujet est déjà expérimenter ; on peut prononcer devant des gens du peuple des mots savants et voir comment ils les déforment, ce qui produit des étymologies populaires.",
        },
        {
          b: "histoire",
          titre: "L'expérience de Thumb et Marbe (1901)",
          t: [
            "Albert Thumb et Karl Marbe, *Recherches expérimentales sur les fondements psychologiques de la formation analogique* (*Experimentelle Untersuchungen über die psychologischen Grundlagen der sprachlichen Analogiebildung*, 1901) : on dit un mot à un sujet, qui répond par le premier mot que ce mot évoque ; on chronomètre le **temps de réaction**.",
            "Résultat : chaque mot en appelle de préférence un autre de même type (un substantif évoque un substantif, un adjectif un adjectif). Thumb en conclut qu'à un moment donné, en un lieu donné, **une seule espèce d'action analogique** agit sur un groupe de formes : les prétérits entre eux (*frug* sur le modèle de *trug*), les personnes d'un même temps entre elles (*ich gieb* sur le modèle de *du giebst*), les troisièmes personnes (*sie geben* à la place de *sie gebent*, d'après *gaben*).",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les sujets associent selon un type dominant. (prémisse)",
            "L'analogie linguistique est une association d'idées. (prémisse)",
            "Donc, en un lieu et à un moment donnés, un seul système d'associations domine. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Schuchardt et Meillet jugent la méthode peu probante : les faits sont complexes. Dauzat répond que c'est un **filon fécond** dont les premiers travaux manquent de précision, et il l'illustre avec son *Morphologie du patois de Vinzelles* (Puy-de-Dôme) : les mêmes personnes de temps différents s'associent (*rendon* a attiré *amon* au lieu d'*aman*, *rendem* a attiré *amem* au lieu d'*amam*), et les prétérits se rapprochent entre eux (*amet*, *venc*, devenu *venguet*). La seconde prémisse est le point faible : passer d'une association de mots en laboratoire à un mécanisme de la langue vivante suppose que la situation d'expérience ressemble à la vie réelle (ce qu'on nomme aujourd'hui la **validité écologique**).",
        },
        {
          b: "retenir",
          t: [
            "Observation directe (subjective ou objective) ou instrumentale ; l'instrument transforme le qualitatif en mesure, mais ne dit pas quoi mesurer.",
            "Se surveiller change le phénomène ; l'idée préconçue biaise ; l'observation sans théorie fabrique de fausses lois, et l'observation guidée peut confirmer ce qu'elle attend.",
            "Enquête : sur place, avec des témoins natifs, sans correspondance ; passive d'abord, active ensuite ; le questionnaire est une ébauche ; la présence de l'enquêteur modifie la situation (paradoxe de l'observateur).",
            "L'exemple de Corent est une abduction suivie d'un test par des cas nouveaux.",
            "Expérimenter, c'est modifier les conditions ; l'expérience de Thumb et Marbe repose sur la validité d'un passage du laboratoire à la langue.",
          ],
        },
      ],
    },
    {
      id: "critique-textes",
      titre: "Critique des textes et reconstitution",
      blocs: [
        {
          b: "p",
          t: "Les langues mortes et les états anciens des langues vivantes ne se connaissent que par des **documents**. Le chapitre III du livre IV (« Les méthodes d'interprétation ») traite de la manière d'en tirer des faits de langue. La question est celle de tout historien : que peut-on conclure d'un témoin, d'un texte, d'une trace ? On étudie ici les raisonnements ; les faits (la chute du *s*, l'origine des noms de lieux) se lisent dans « Dialectes, familles de langues et étymologie (linguistique) ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Épigraphie", t: "L'étude des inscriptions gravées (pierre, métal), qui donnent des textes datés et localisés." },
            { titre: "Paléographie", t: "L'étude des écritures anciennes : lire un manuscrit, le dater d'après la forme des lettres." },
            { titre: "Diplomatique", t: "L'étude des actes officiels (chartes, diplômes) et de leurs formes, pour en établir l'authenticité et la date." },
          ],
        },
        {
          b: "p",
          t: "Ces trois sciences **auxiliaires** fournissent au linguiste des textes dont l'authenticité et la date sont établies. Sans elles, la linguistique historique n'aurait pas de matériaux sûrs.",
        },
        {
          b: "h",
          t: "Critique externe et critique interne",
        },
        {
          b: "def",
          titre: "critique externe et critique interne",
          t: [
            "La **critique externe** établit l'**authenticité**, la **date** et la **provenance** du document : est-il de l'auteur et de l'époque qu'on lui prête ? d'où vient-il ?",
            "La **critique interne** examine la **fidélité** de ce que le document dit : la copie est-elle exacte, le scribe a-t-il altéré le texte, que signifie ce qu'il écrit ?",
          ],
        },
        {
          b: "p",
          t: "Dauzat énumère les problèmes que pose un manuscrit : l'authenticité et la date ; la **filiation** des copies (un texte est copié à l'infini, chaque copie ajoute ses erreurs) ; le **mélange de la langue du scribe et de la langue primitive** de l'œuvre ; une œuvre transcrite d'un dialecte à un autre ; une **graphie** qui n'est pas toujours phonétique ; les **lapsus calami** (des erreurs de plume), parmi lesquelles les **bourdons** (omission d'un passage par saut de l'œil entre deux mots identiques) et les **interpolations de gloses** (une note marginale entrée dans le texte). Toute la linguistique historique repose sur la comparaison de formes anciennes **passées au crible de cette critique**.",
        },
        {
          b: "rem",
          titre: "Parallèle avec la critique du hadith",
          t: "La science du hadith distingue de même la critique de la **transmission** (*isnād*, la chaîne des rapporteurs) et celle du **contenu** (*matn*, dont l'examen critique est le *naqd al-matn*) ; elle évalue les rapporteurs d'après leur probité (*ʿadāla*) et la précision de leur mémoire ou de leur copie (*ḍabṭ*) : voir « Témoignage, miracle et preuves de la prophétie en islam » et « Attention, mémoire, apprentissage et états de conscience » (domaine « Philosophie de l'esprit »). Le parallèle est de **structure**, non d'identité : la critique du hadith suit une chaîne de personnes nommées et évalue chacune, là où le philologue reconstitue d'ordinaire une filiation de copies d'un même texte. Dans les deux cas, on demande d'un témoin sa véracité, sa compétence, son indépendance.",
        },
        {
          b: "h",
          t: "Le témoin : véracité, compétence, éducation linguistique",
        },
        {
          b: "p",
          t: "Pour l'histoire de la langue, on dispose aussi du **témoignage** de ceux qui ont parlé d'elle : Varron et d'autres grammairiens latins, les grammairiens grecs, des glossaires et des grammaires médiévales (voir la section « Chronologie » dans « Dialectes, familles de langues et étymologie (linguistique) »). Dauzat demande de contrôler chaque témoin sur trois points : la **véracité**, l'**intelligence** (la compétence), l'**éducation linguistique** de l'auteur. Un grammairien qui dit « on ne dit pas ainsi » peut décrire l'usage, ou seulement un préjugé.",
        },
        {
          b: "h",
          t: "La graphie n'est pas la prononciation",
        },
        {
          b: "p",
          t: "Le scribe médiéval, qui connaît l'alphabet latin, doit noter des sons romans que cet alphabet ne figure pas. Dauzat relève, dans les textes anciens, des diphtongues notées par une voyelle simple (*ôu* noté *u*, comme dans *amur* au lieu de *amôour*), des voyelles finales obscures notées tantôt *a*, tantôt *e*, tantôt *o* (*padra*, *padre*). La graphie **retarde** sur la prononciation, à cause des traditions littéraires : en général, elle représente un état phonétique plus archaïque que l'époque du texte.",
        },
        {
          b: "piege",
          titre: "Prendre l'orthographe pour la prononciation",
          t: "Lire un manuscrit médiéval comme s'il notait fidèlement la prononciation de son époque est une erreur : l'orthographe retarde, hésite, imite le latin. La parade est la **comparaison** : Dauzat reconstitue ainsi la prononciation d'un mot (*debet* donne l'ancien français *deit*, puis *doit* : le *ē* long n'est pas passé par *i*) en confrontant plusieurs textes et plusieurs langues.",
        },
        {
          b: "h",
          t: "Dater un phénomène par un emprunt",
        },
        {
          b: "p",
          t: "Quand une langue emprunte un mot à une autre, elle **fige** la forme du mot telle qu'elle est au moment de l'emprunt. Le linguiste en tire une datation relative.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les mots empruntés par l'anglais au français fixent la forme française à la date de l'emprunt. (prémisse)",
            "*Emerald* (de l'ancien français *esmeralde*) n'a pas de *s*, alors que *roast* (*rostir*) et *castle* (*castel*) en ont un. (fait)",
            "Donc la chute du *s* devant consonne **sonore** (*esmeralde*, devenu *emerald*) est antérieure à ces emprunts, et celle du *s* devant consonne **sourde** (*castel*) leur est postérieure. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Les conditions d'un bon raisonnement de datation",
          t: "Pour que le raisonnement vaille, il faut dater **l'emprunt lui-même** (Dauzat le situe après la conquête normande de 1066 et dans les siècles suivants), et savoir de quelle **variété** de français le mot vient (ici, l'anglo-normand) : sans cela, on date un phénomène par un autre date sans l'avoir établie. Une date certaine donnée par un **texte** ne donne d'ailleurs pas une date certaine du **phénomène** linguistique : le texte note, le phénomène peut être antérieur (voir « Chronologie » dans « Dialectes, familles de langues et étymologie (linguistique) »). La chronologie **absolue** repose sur des textes dont la date est certifiée, comme les *Serments de Strasbourg* (842).",
        },
        {
          b: "h",
          t: "Un réseau de conjectures qui s'étayent",
        },
        {
          b: "p",
          t: "La comparaison des **langues apparentées** a une valeur de contrôle : elle confirme les hypothèses sur la **filiation des sens**. Une étymologie qui comporte un saut de sens est confortée si l'on retrouve des évolutions semblables dans les langues sœurs. Pour Antoine Meillet, l'objet de la grammaire comparée est l'étude méthodique des **concordances**. Dauzat décrit enfin une méthode de **conjectures qui s'étayent réciproquement**, d'un mot à l'autre, et qui forment un réseau très serré. C'est un critère de **cohérence** : une hypothèse isolée est fragile, un réseau qui se tient est plus solide. Voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve », et, pour le risque de ce critère (un réseau cohérent peut être faux), « Réfutabilité, démarcation et critique de la falsification » (holisme de Duhem et Quine).",
        },
        {
          b: "h",
          t: "Un raisonnement par l'histoire : les Comminges",
        },
        {
          b: "p",
          t: "Dauzat, d'après Antoine Thomas, tire le nom *Comminges* (du peuple des *Convenae*) du contact avec la langue ibère : l'ancien nord des Pyrénées parlait ibère, le basque change en *m* le *v* des mots latins, et la phonétique du gascon ne produit pas ce passage. Les faits et le détail sont dans « Dialectes, familles de langues et étymologie (linguistique) », qui juge la démonstration **faible** : la disparition d'un *v* entre voyelles est banale. On ne retient ici que la forme du raisonnement : une **inférence à la meilleure explication** étayée par l'histoire, qui ne repose pourtant que sur **une lettre**. Quand la conclusion tient à un seul indice que d'autres causes banales peuvent expliquer, la sûreté de la méthode ne suffit pas à en faire une preuve : il faut un **second indice indépendant**.",
        },
        {
          b: "h",
          t: "Reconstituer des mouvements de peuples : limites phonétiques et maisons",
        },
        {
          b: "p",
          t: "Le cas qui suit est le grand exemple de Dauzat d'un raisonnement qui combine plusieurs sources indépendantes. Les données sont des **isoglosses** (lignes d'égal trait phonétique) entre langue d'oïl et langue d'oc.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Limite 1", t: "Le *c* dur devant *a* : *vacca* donne *vaca* au sud, *vache* au nord." },
            { titre: "Limite 2", t: "Le *s* devant consonne sourde : *testo*, *espino* au sud ; il tombe au nord." },
            { titre: "Limite 3", t: "Les consonnes sonores intervocaliques issues de sourdes : *amata* donne *amado*, *securum* donne *segur*, *ripa* donne *ribo* au sud ; le nord les traite autrement (*aimée*, *sûr*, *rive*)." },
            { titre: "Limite 4", t: "Le *a* libre devenu *e* au nord : *mare* donne *mar* au sud, *mer* au nord." },
          ],
        },
        {
          b: "p",
          t: "Chaque limite suit la Gironde, coupe la Dordogne, le Lot, le Cantal, atteint le Rhône, puis remonte vers le nord-est. Dauzat en tire une **poussée ethnique du nord vers le sud** à l'ouest, arrêtée à la Gironde. Voir les conclusions de « Dialectes et frontières » pour le résultat ; voici la **structure de l'argument**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les quatre limites ont les mêmes courbes : deux convexités vers le sud (région girondine, vallée du Rhône) et une vers le nord (Massif central). (observation)",
            "Elles **convergent** à l'ouest (environ 120 km entre les limites 1 et 4 au centre, un écart moyen de 20 km entre les limites 3 et 4) et **divergent** à l'est (300 et 200 km). (observation)",
            "De telles ressemblances ne sont pas l'effet du hasard. (prémisse)",
            "Les migrations suivent les vallées et les plaines ; le Massif central, obstacle, est un « pôle de répulsion ». (prémisse sur le mécanisme)",
            "La toponymie contredit les patois actuels : le comte de Poitiers, Guillaume, écrit une langue proche de celle de Bertran de Born ; des noms de lieux de Charente (*Secundiacum* devenu *Segonzac*, et non *Sonzay*) suivent la phonétique du sud, alors que les patois d'aujourd'hui sont ceux du nord. Un peuple du nord a donc remplacé ou assimilé un peuple du sud en gardant les noms de lieux. (observation indépendante)",
            "Donc il y a eu une poussée du nord vers le sud à l'ouest, arrêtée à la Gironde. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat ajoute que les frontières linguistiques ne se forment pas dans une masse qui évolue librement à l'abri des troubles : un **obstacle naturel** (la Gironde) a arrêté la poussée, qui a remonté la rive droite, et une seule colonie du Verdon se trouve en face. Pour expliquer la **dissemblance est-ouest**, il avance que l'élément latin ou celto-latin est en proportion plus grande à l'est (hétérogénéité plus grande des populations du Rhône et de la Saône, mouvements échelonnés dans le temps, populations refoulées moins denses en Poitou-Charentes). L'hypothèse est paradoxale (l'est est moins germanisé que l'ouest), et il la teste sur un **domaine indépendant** : le *h* aspiré d'origine germanique n'est conservé qu'au nord-ouest.",
        },
        {
          b: "h",
          t: "Un second marqueur indépendant : les types d'habitation",
        },
        {
          b: "p",
          t: "Dauzat emprunte à l'ethnographie (August Meitzen, David Hunziker, *Das Schweizerhaus*, Henning) une méthode des **types d'habitation** : la maison **celto-latine** a un toit de faible inclinaison ; la maison **germanique** a un faîtage et un toit à deux pans à angle droit. En Suisse romande, on décèle ainsi des influences alamane (nord de Fribourg), burgonde (Vaud), haut-valaisanne (bas Valais) ; la concordance entre Neuchâtel et le Jura bernois est confirmée par Hunziker. La **limite septentrionale de la maison gallo-romaine** (toit très peu incliné) coupe le Poitou entre Thouars et Bressuire, passe au sud du Berry et du Bourbonnais, atteint la Saône au nord de Mâcon, englobe la Franche-Comté, la Haute-Marne et presque toute la Lorraine française.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La maison gallo-romaine, à faible pente, occupait toute la Gaule avant les grandes invasions. (prémisse)",
            "Le système à faîtage a été importé par les Germains là où ils furent assez nombreux pour modifier l'habitat sans imposer leur langue. (prémisse)",
            "Les populations qui ont gardé la maison gallo-romaine ont subi une infiltration germanique plus faible. (inférence)",
            "Les limites phonétiques 3 et 4 coïncident à peu près avec la ligne de démarcation des habitations. (observation)",
            "Donc la proportion d'élément germanique fut plus forte à l'ouest qu'à l'est, à latitude égale. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat écarte l'**objection climatique** (les toits plats seraient une réponse au climat) par des contre-exemples : la Lorraine est humide et a des toits plats ; des faîtages à forte pente existent en pays chauds et secs (Bourgogne, Bourbonnais). Il apporte enfin des preuves supplémentaires : la colonisation romaine a commencé à l'est (Lyon est atteint alors que Toulouse est à peine gagnée), elle y a été lente et continue ; la population y était plus dense à la fin de l'Empire (en Bourgogne et en Lorraine, un diocèse équivaut à peu près à un département actuel, contre deux départements pour Bourges, trois pour Poitiers) ; l'ouest de la Neustrie était dépeuplé à l'arrivée des Normands.",
        },
        {
          b: "def",
          titre: "consilience",
          t: "La **consilience** est la rencontre de plusieurs inductions indépendantes sur une même conclusion : elle renforce la conclusion, parce que les erreurs possibles de chaque ligne de preuve n'ont **aucune raison d'être les mêmes** (voir « Progrès, vérisimilitude et démonstration dialectique », où William Whewell, 1840, la présente).",
        },
        {
          b: "rem",
          titre: "Évaluer l'argument de Dauzat",
          t: [
            "La forme générale est **abductive** : si une poussée avait lieu, les limites convergeraient ; or elles convergent ; donc il y a eu poussée. Mise sous forme propositionnelle, c'est une **affirmation du conséquent** (voir « Arguments valides et sophismes formels ») : le raisonnement n'est pas déductif ; sa conclusion est **probable**, non démontrée. Ce qui la rend crédible, c'est la **convergence de trois sources indépendantes** (géographie des isoglosses, histoire, toponymie), puis de l'habitat.",
            "Les objections sérieuses : la corrélation est lue comme une migration, alors que d'autres causes sociales entrent en jeu (recul des rivages, mise en valeur de terres nouvelles, que Dauzat cite lui-même comme causes partielles) ; les mouvements de **langue** ne sont pas des mouvements de **peuples** (voir la section « Substrat » dans « Dialectes, familles de langues et étymologie (linguistique) », qui rejette l'explication raciale des sons). Deux méthodes qui concluent la même chose renforcent donc la conclusion, **à condition** d'être réellement indépendantes.",
          ],
        },
        {
          b: "rem",
          titre: "Convergence des témoins en islam",
          t: "Le principe qui fait de la convergence de sources indépendantes une raison de croire sert aussi, avec d'autres règles, en théorie de la connaissance du témoignage : le *tawātur*, rapport transmis par un si grand nombre de personnes indépendantes que l'entente sur un mensonge est jugée impossible (voir « Témoignage, miracle et preuves de la prophétie en islam »). Les situations diffèrent : ici, ce sont des **traces** (limites, noms, toits), non des rapports de personnes, et la conclusion reste probable.",
        },
        {
          b: "h",
          t: "Dénombrer : la méthode statistique en syntaxe",
        },
        {
          b: "p",
          t: "Pour la syntaxe latine, Riemann (*Syntaxe latine*) demande un **catalogue critique complet** de tous les exemples de la littérature latine ; Paul Lejay y voit une science d'observation, qui étudie les usages par époque, par classe sociale et par auteur. L'avantage est qu'on obtient des rapports aussi complexes que la vie, non des résultats « bruts et morts ». C'est le principe de la linguistique de **corpus**, dont les risques sont ceux de tout échantillon : un corpus littéraire ne représente pas la langue parlée (voir « Induction, abduction, confirmation et probabilité » pour la représentativité).",
        },
        {
          b: "h",
          t: "Méthode historique, méthode comparative, actualisme",
        },
        {
          b: "p",
          t: "Les deux méthodes essentielles sont la **méthode historique** (suivre l'évolution des sons, des morphèmes, des mots) et la **méthode comparative** ; elles sont presque inséparables. La première use d'un procédé **analogique** : expliquer les évolutions passées par les évolutions présentes. C'est l'actualisme que nous avons vu à propos de Hutton et de Lyell (voir « Darwin et Wallace : lire le passé dans le présent »). Il est fiable en **phonétique**, où les organes de la parole sont les mêmes à toute époque ; il est **risqué en sémantique**, où les contextes changent : Schwob et Guieysse, expliquant l'argot ancien par le *louchébem* (l'argot des bouchers, né au XIXe siècle), ont appliqué un mécanisme récent à un phénomène ancien.",
        },
        {
          b: "retenir",
          t: [
            "Critique externe (authenticité, date) et critique interne (fidélité de la copie, sens) ; les témoins se jugent à leur véracité, leur compétence, leur éducation linguistique.",
            "La graphie retarde sur la prononciation : ne jamais lire un manuscrit comme une transcription phonétique.",
            "Un emprunt fige l'état de la langue donneuse : on date un changement par une borne, à condition de dater l'emprunt.",
            "Un raisonnement qui repose sur un seul indice (les Comminges) reste une hypothèse ; la convergence de sources indépendantes (isoglosses, toponymie, habitat) renforce une conclusion probable.",
            "L'actualisme est fiable quand les causes sont stables (organes de la parole), risqué quand elles changent (sens, argot).",
          ],
        },
      ],
    },
    {
      id: "lois",
      titre: "Lois phonétiques et lois sémantiques",
      blocs: [
        {
          b: "p",
          t: "Le chapitre IV du livre IV (« L'expérimentation, les méthodes d'induction et les lois linguistiques ») pose trois questions : y a-t-il des **lois** en sémantique ? comment appliquer les **méthodes d'induction** à la phonétique ? quels sont les **caractères** de la loi phonétique ? Pour les lois elles-mêmes (la mutation consonantique, la diphtongaison, l'accent), voir « Sons, lois phonétiques et écriture (linguistique) » ; pour l'opposition entre règle prescriptive et loi descriptive, « Grammaire, logique et norme (linguistique) ». On étudie ici la **logique** de ces lois.",
        },
        {
          b: "h",
          t: "Trois emplois du mot « loi »",
        },
        {
          b: "cartes",
          items: [
            { titre: "La loi comme nécessité", t: "Emploi de la majorité (Victor Henry, les romanistes, les philosophes) : un **rapport de nécessité** entre deux phénomènes ou deux séries de phénomènes. C'est celui que Dauzat retient, parce qu'il est la définition rigoureuse des philosophes et des logiciens." },
            { titre: "La loi comme principe directeur", t: "Michel Bréal et Maurice Grammont appellent « lois » les **principes directeurs** de l'évolution : des tendances, non des rapports sans exception." },
            { titre: "La loi comme équivalence", t: "Antoine Meillet propose de dire **équivalences** pour les lois phonétiques au sens strict : la correspondance régulière entre deux états d'une langue, sans prétendre à une nécessité." },
          ],
        },
        {
          b: "p",
          t: "Meillet soutient que les lois linguistiques ne sont pas **générales** comme celles de la physique : elles sont spéciales à une langue et à une époque, relatives au temps et à l'espace (*Revue du Mois*, août 1910). Dauzat conteste que l'opposition soit irréductible.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "En toute science, la loi s'énonce sous des **conditions** de milieu. (prémisse)",
            "Dans des conditions identiques, les mêmes phénomènes se produisent. (prémisse)",
            "Donc la différence entre lois physiques et lois linguistiques est de **degré**, non de nature. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Il illustre avec un cas : le groupe latin *-lea* de *palea* aboutit à un *l* mouillé en français (*paille*) comme en italien (*paglia*),. La loi vaut pour les mots hérités, dans le parler qui les a transmis.",
        },
        {
          b: "rem",
          titre: "Où est la vraie différence ?",
          t: "L'argument de Dauzat est juste sur un point : une loi de physique a elle aussi des conditions (pression, température). Mais il y a une différence de **structure**. Dans une loi de physique, les conditions sont des **variables** que l'on peut reproduire : on refait l'expérience à une autre pression. Dans une loi phonétique, les conditions (« tel parler, à telle époque ») sont des **noms propres** d'une histoire unique : on ne peut pas refaire la Gaule du IVe siècle. La régularité vaut donc comme **généralisation historique**, solide mais non reproductible, ce qui rapproche Meillet de la nuance finale de Dauzat (voir « Loi et règle » dans « Grammaire, logique et norme (linguistique) »).",
        },
        {
          b: "h",
          t: "Lois de succession et lois de coexistence",
        },
        {
          b: "def",
          titre: "loi de succession et loi de coexistence",
          t: [
            "Une **loi de succession** énonce un rapport nécessaire entre les évolutions **successives** d'un même idiome : tel son devient tel autre.",
            "Une **loi de coexistence** énonce des rapports entre les sons de **langues apparentées**, issues d'un tronc commun : à tel son de la langue A correspond tel son de la langue B.",
          ],
        },
        {
          b: "p",
          t: "Si l'ancêtre est **connu** (le latin pour les langues romanes), on étudie la succession et la coexistence en découle. Si l'ancêtre est **inconnu** (l'indo-européen), la coexistence prime : c'est la comparaison du grec, du latin, du sanskrit, du gotique… qui permet de reconstruire. La loi de coexistence ne peut être établie qu'**après** les lois de succession dans chaque langue : on ne compare utilement que des formes dont l'histoire est connue. Dauzat illustre avec le *e* bref latin tonique libre, dont les langues romanes tirent des résultats différents (en français et en italien, *ie* : *fiel*, *fiele*). La meilleure base d'opérations consiste à comparer une langue parlée de nos jours à ses états antérieurs, en choisissant les points de repère aux époques où la graphie est la plus phonétique.",
        },
        {
          b: "h",
          t: "Le sens de la constance et le principe d'uniformité",
        },
        {
          b: "p",
          t: "Victor Henry (1850-1907) écrit que ce qui fait l'homme de science est le **sens de la constance du phénomène** : on cherche désormais la raison des moindres irrégularités. Dauzat y voit un excès de confiance, mais **noble**, malgré le recours aux analogies pour les cas embarrassants. C'est le postulat de **régularité de la nature**, qu'on retrouve dans « Induction, abduction, confirmation et probabilité » (principe d'uniformité, coutume divine *ʿāda* et *sunna* dans la tradition islamique) : on ne le démontre pas, on le prend pour guide, comme condition de la recherche. Voir aussi « Causalité naturelle et divine, occasionnalisme ».",
        },
        {
          b: "h",
          t: "Une loi vaut dans ses conditions",
        },
        {
          b: "p",
          t: "Dauzat prend un cas de loi **mal formulée**. « Le *e* bref latin tonique devient *ie* en français » est mis en défaut par *perdere* (donné *perdre*), *centum* (*cent*), *testa* (*tête*) : la voyelle n'y diphtongue pas.",
        },
        {
          b: "def",
          titre: "voyelle libre et voyelle entravée",
          t: "Une voyelle est **libre** quand la syllabe qui la porte se termine par elle (*pĕ-tra*, à la lecture latine) ; elle est **entravée** quand elle est suivie de deux consonnes qui ne s'articulent pas ensemble (*pĕr-dere*, *cĕn-tum*, *tĕs-ta*). La diphtongaison de *ĕ* a lieu en syllabe libre.",
        },
        {
          b: "p",
          t: "Il faut donc préciser « libre », et ajouter des **lois secondaires** : devant une palatale ou un *i* qui suit, le *e* devient *i* (*decem* donne *dix*, *cerasia* donne *cerise*). Une loi inductive vaut **dans ses conditions** ; on affine la loi quand on trouve ce qui, dans les cas qui échappent, diffère des autres. Le mécanisme est celui des méthodes de Mill (voir « Méthodes de Mill et reconstruction étymologique »).",
        },
        {
          b: "h",
          t: "Antécédent inconditionnel, mais non invariable",
        },
        {
          b: "p",
          t: "Dans les sciences inductives, la loi de succession suppose un antécédent **invariable** et **inconditionnel** : même cause, même effet, et même effet, même cause. Les néo-grammairiens veulent la loi phonétique **constante et sans exception**. Dauzat note qu'en phonétique l'antécédent est **inconditionnel** (la même cause produit toujours le même effet) mais **non invariable** : un même effet peut provenir de causes différentes.",
        },
        {
          b: "ex",
          titre: "D'où vient un *i* tonique du français ?",
          t: [
            "Le *ī* latin donne *i* (*amīcum* devient *ami*).",
            "Le *e* devant une palatale donne *i* (*legere* devient *lire*, *decem* devient *dix*).",
            "Le *ē* après une palatale donne *i* (*cera* devient *cire*).",
            "Trois origines pour un même résultat : **pluralité des causes**.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Valide (modus ponens). p : « le mot vient d'un *ī* latin » ; q : « le mot a un *i* tonique en français ». La cause suffit à l'effet : on peut prédire le résultat à partir de l'antécédent.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Non valide (affirmation du conséquent). Même légende. L'effet ne permet pas de remonter à la cause : la cause n'est pas **nécessaire** à l'effet, puisque d'autres origines donnent aussi un *i* tonique. C'est exactement la difficulté que Mill appelle la pluralité des causes (voir « Les sophismes : les reconnaître, y répondre » et « Évaluer un argument »).",
        },
        {
          b: "h",
          t: "L'objection d'Egger et la réponse de Henry",
        },
        {
          b: "p",
          t: "Le philosophe Victor Egger (1848-1909) objecte à la constance de la loi phonétique que l'**analogie** en trouble le jeu : un mot refait sur un autre (comme *goupillon* sur *goupil*) peut garder la forme de son mot de base au lieu de suivre l'évolution régulière. Victor Henry répond que c'est un trouble **extérieur**, causé par une cause extra-phonétique, comme, en mécanique, une cause externe dévie un corps sans que la loi de son mouvement soit en cause.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une loi stricte n'admet pas d'exception. (prémisse)",
            "L'analogie produit des exceptions apparentes. (prémisse)",
            "On ne sait pas prédire quand l'analogie intervient. (prémisse)",
            "Donc la loi phonétique n'est pas stricte. (conclusion d'Egger)",
          ],
        },
        {
          b: "p",
          t: "Les logiciens répliquent que la loi ne serait rigoureuse que si l'on pouvait **déterminer les conditions du trouble** ; or on ne le peut pas encore. La constance n'est donc pas rigoureuse : elle ressemble aux lois de la psychologie, voire à la liberté humaine. Le problème, ajoute-t-on, s'évanouirait si l'on avait des lois sémantiques, car on saurait quand l'analogie intervient.",
        },
        {
          b: "piege",
          titre: "La clause « toutes choses égales d'ailleurs »",
          t: "La réponse de Henry est une clause *ceteris paribus* : la loi est vraie **s'il n'y a pas de perturbation extérieure**. Elle est légitime à une condition : qu'on puisse dire **d'avance** quelles perturbations comptent et les observer à part. Sinon, la clause vide la loi de contenu, puisque tout contre-exemple se rangerait parmi les perturbations. C'est l'objection de la **protection ad hoc** (voir « Réfutabilité, démarcation et critique de la falsification » et, pour le même débat à propos de la volonté, « La langue, fait social et historique (linguistique) »). Dans le cas de l'analogie, on dispose de critères (fréquence, ressemblance des mots), ce qui permet de **donner des conditions** : la clause peut être testée.",
        },
        {
          b: "rem",
          titre: "Lois naturelles et lois divines",
          t: "Le Coran parle de la *sunna* de Dieu, qui ne change pas, et la tradition de la science islamique a distingué les lois que Dieu fait régner par sa coutume et les exceptions miraculeuses (voir « Induction, abduction, confirmation et probabilité » et « Causalité naturelle et divine, occasionnalisme »). Le débat entre Egger et Henry est son pendant profane : une loi stable avec perturbation extérieure admise.",
        },
        {
          b: "h",
          t: "Y a-t-il des lois en sémantique ?",
        },
        {
          b: "p",
          t: "Peu de linguistes répondent oui. Les néo-grammairiens eux-mêmes n'attribuaient de lois qu'aux phénomènes **phonétiques**, non aux phénomènes analogiques. Bréal parle de « lois sémantiques », mais le mot ne doit pas tromper : ce ne sont pas des lois sans exception comme celles de la phonétique, mais des **principes directeurs**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Aucune loi d'évolution sémantique n'a pu être établie avec constance. (prémisse)",
            "Donc il n'y a pas de lois en sémantique. (conclusion ; Antoine Thomas : on conçoit difficilement qu'il y en ait jamais ; Schuchardt va jusqu'à l'impossibilité absolue)",
          ],
        },
        {
          b: "piege",
          titre: "De « on n'en a pas trouvé » à « il n'y en a pas »",
          t: "Le raisonnement de Thomas passe de l'**absence de preuve** à la **preuve de l'absence** : c'est le sophisme de l'appel à l'ignorance (voir « Les sophismes : les reconnaître, y répondre »). Dauzat remarque d'ailleurs que les arguments de Schuchardt ne sont pas irréfutables. Il rappelle que la régularité phonétique elle-même a mis en valeur l'importance du changement analogique (Meillet), et qu'on a eu tort d'en faire « une grande éponge se promenant au hasard sur la grammaire » (A. Thomas) : la réponse est d'étudier de près les phénomènes analogiques pour leur trouver des lois, comme on l'a fait en phonétique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce qui ferait obstacle à des lois serait la conscience et la liberté. (prémisse)",
            "Les évolutions sémantiques sont **inconscientes** (opinion majoritaire). (prémisse)",
            "Donc rien n'empêche qu'il y ait des lois. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat ajoute deux raisons. La sémantique n'est pas dans une situation pire que celle de la physiologie au milieu du XIXe siècle (Claude Bernard) ; et elle emprunte ses éléments à des faits psychologiques et phonétiques reliés par des rapports de **causalité**, donc elle ne relève pas de l'arbitraire. Les « lois » de Bréal servent de principes directeurs ; l'avenir dira si les conditions deviennent assez rigoureuses.",
        },
        {
          b: "rem",
          titre: "Le point faible : inconscient n'est pas déterminé",
          t: "L'argument établit que **l'un des obstacles possibles** (la liberté consciente) est écarté ; il ne prouve pas la présence de lois. Un processus inconscient peut être très variable, voire aléatoire : l'inférence « inconscient donc déterminé » n'est pas valide. Le raisonnement est donc un **argument de possibilité**, non d'existence. Sur le rapport entre contrainte et choix dans la tradition islamique, voir « Contrainte et choix : positions et débats ottomans ».",
        },
        {
          b: "h",
          t: "Deux méthodes pour établir une loi : le cas de la dissimilation",
        },
        {
          b: "p",
          t: "Maurice Grammont publie en 1895 *La Dissimilation consonantique dans les langues indo-européennes et dans les langues romanes* et propose une vingtaine de « lois ». Elles sont jugées **prématurées** : trop précises pour de simples principes directeurs, mal fondées comme lois synthétiques. Antoine Thomas montre des lois **contraires** dans le français et le provençal (deux tendances opposées dans une même langue) et dénonce la méthode *a priori* de Grammont. Grammont répond que la dissimilation repose sur un état **psychique** et met en lumière une « dissimilation renversée » par analogie.",
        },
        {
          b: "p",
          t: "La controverse est méthodologique : partir d'un **principe général** (Grammont) ou des **faits** (Thomas) ? Dauzat reconnaît que l'essai, quoique prématuré, a dégagé des principes directeurs. On retrouve l'opposition entre induction baconienne et démarche hypothético-déductive, étudiée dans « Induction, abduction, confirmation et probabilité ».",
        },
        {
          b: "retenir",
          t: [
            "Trois emplois de « loi » : nécessité (Henry), principe directeur (Bréal, Grammont), équivalence (Meillet) ; Dauzat retient le premier.",
            "Loi de succession (un idiome, ses états) et loi de coexistence (des langues apparentées) ; la seconde suppose la première.",
            "Une loi inductive vaut dans ses conditions : on la précise par des lois secondaires ; la cause est suffisante, non nécessaire (pluralité des causes).",
            "La clause « toutes choses égales d'ailleurs » protège la loi, mais n'est légitime que si l'on peut dire d'avance quelles perturbations comptent.",
            "« On n'a pas trouvé de loi sémantique » ne prouve pas qu'il n'y en a pas ; « les évolutions sont inconscientes » ne prouve pas qu'il y en a.",
          ],
        },
      ],
    },
    {
      id: "mill-etymologie",
      titre: "Méthodes de Mill et reconstruction étymologique",
      blocs: [
        {
          b: "p",
          t: "Les cinq méthodes de Mill (concordance, différence, méthode jointe, variations concomitantes, résidus) sont exposées dans « Évaluer un argument » et situées dans « Induction, abduction, confirmation et probabilité ». On se demande ici **lesquelles s'appliquent à la phonétique** et ce que donne leur usage. Le verdict de Dauzat est net : la **concordance** est la méthode par excellence ; la **différence** et les **variations concomitantes** ne s'appliquent pas ; les **résidus** servent pour les cas spéciaux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Concordance : applicable", t: "On rassemble des cas où le phénomène apparaît et on cherche la circonstance **commune**. En phonétique, les mots où un même son évolue de la même façon fournissent cette série." },
            { titre: "Différence : inapplicable", t: "Elle demande deux cas identiques sauf une circonstance. Or la **pluralité des causes** (un même résultat peut avoir plusieurs origines) et l'impossibilité de **faire varier une condition à volonté** dans une langue interdisent cette comparaison pure." },
            { titre: "Variations concomitantes : inapplicable", t: "Elle suppose un phénomène qui varie en degré avec sa cause. Un changement de son est un phénomène **tout ou rien** : le *e* devient *ie* ou ne le devient pas, sans intermédiaire mesurable." },
            { titre: "Résidus : pour les cas spéciaux", t: "Après avoir retranché les effets des causes connues, on cherche la cause de ce qui reste. C'est la méthode des mots qui résistent à la loi." },
          ],
        },
        {
          b: "h",
          t: "La concordance appliquée : le *e* bref devenu *ie*",
        },
        {
          b: "p",
          t: "On rassemble des mots latins dont le *ĕ* tonique se retrouve en français sous la forme *ie*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "fĕl, fiel", t: "Syllabe libre ; la voyelle diphtongue." },
            { titre: "pĕtra, pierre", t: "Syllabe libre ; même résultat." },
            { titre: "hĕri, hier", t: "Syllabe libre ; même résultat." },
            { titre: "caelum, ciel", t: "Le *ae* latin s'est réduit à *ĕ*, la syllabe est libre ; même résultat." },
          ],
        },
        {
          b: "p",
          t: "Circonstance commune : la voyelle est **tonique et libre**. Pour appuyer le résultat, on le compare à des mots où la circonstance diffère (*pĕrdere*, *testa*, voyelle entravée : pas de diphtongue). La concordance suppose que les cas n'aient **aucune autre circonstance commune** qui expliquerait aussi le résultat (condition d'isolement). Ici la langue elle-même réalise l'expérience : l'évolution a eu lieu sans qu'on l'ait provoquée, mais sur un très grand nombre de mots, ce qui joue le rôle de la répétition.",
        },
        {
          b: "h",
          t: "Une circularité apparente",
        },
        {
          b: "p",
          t: "On établit la loi à partir des étymologies, et l'on s'appuie sur la loi pour valider des étymologies. Y a-t-il cercle ? Prenons *moneta*, qui donne *monnaie* : on l'admet en partie parce que les lois le permettent. Mais le point de départ est un ensemble de cas **sûrs**, établis sans la loi, par la continuité des textes et des sens. La loi est tirée de ce noyau, puis sert à juger les cas incertains, et ceux-ci ne servent pas à la fonder. C'est un **bootstrapping** : une progression par étapes où chaque résultat consolidé soutient le suivant (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »). Il y a **cohérence**, non cercle vicieux, tant que le noyau initial est indépendant de ce qu'il sert à juger.",
        },
        {
          b: "h",
          t: "La méthode des résidus",
        },
        {
          b: "p",
          t: "Les lois fournissent le résidu : l'étymologie qui, malgré tout, **ne s'y conforme pas** et reste à expliquer. On cherche alors une cause spéciale (analogie, influence d'un mot voisin, emprunt, étymologie populaire). Dauzat cite des noms de lieux dont la forme ne se déduit pas simplement de la loi : la solution doit alors chercher une cause spéciale (un nom propre peut suivre une voie particulière), et la méthode des résidus ne donne pas de certitude.",
        },
        {
          b: "rem",
          titre: "Neptune et Vulcain : deux issues d'un résidu",
          t: "L'astronomie offre le modèle : le résidu de l'orbite d'Uranus a conduit à une planète inconnue, Neptune ; celui du périhélie de Mercure, attribué de même à une planète, Vulcain, qu'on ne trouva jamais, a fini par exiger un changement de théorie (la relativité générale, 1915). Un résidu peut donc indiquer une cause cachée **ou** une loi à corriger : la méthode ne choisit pas entre les deux (voir « Réfutabilité, démarcation et critique de la falsification » et « Paradigmes, incommensurabilité et choix des théories »).",
        },
        {
          b: "p",
          t: "Dauzat combine concordance et résidus : la première établit les lois **primaires**, les seconds conduisent aux lois **secondaires** et aux cas spéciaux. C'est la marche suivie plus haut pour *e* bref libre (loi primaire), puis *decem*, *cerasia* (loi secondaire).",
        },
        {
          b: "h",
          t: "Méthode combinatoire : l'exemple de *pie*",
        },
        {
          b: "p",
          t: "Dauzat montre comment on remonte d'un mot à son étymon par élimination. Pour l'oiseau *pie*, on part du latin *pica* et on considère les évolutions possibles de la consonne médiane : *pica*, *piga*, *pita*, *pida*. Chacune est confrontée aux lois : la forme attestée au XIe siècle, *pie*, **écarte** *pita* et *pida*, qui auraient donné un autre résultat. Reste *pica* (ou *piga*), cohérent avec les lois.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q ∨ r", "¬q", "¬r"],
          conclusion: "p",
          legende: "Valide (syllogisme disjonctif). p, q, r : trois origines possibles du mot, que l'on suppose épuisées. La conclusion est aussi fiable que la liste des possibles.",
        },
        {
          b: "piege",
          titre: "Une élimination incomplète",
          t: "Le syllogisme disjonctif est **valide**, mais sa force dépend de la **première prémisse** : la liste doit être exhaustive. Si une quatrième origine existe et qu'on l'a omise, on conclut à tort. D'où l'intérêt de deux voies convergentes : l'élimination par les lois, puis l'accord avec les textes et les sens. Avec seulement deux hypothèses, ¬q donne p ; mais avec trois, éliminer *r* seul ne permet pas de conclure à p.",
        },
        {
          b: "h",
          t: "La phonétique d'abord, la sémantique ensuite",
        },
        {
          b: "p",
          t: "Dauzat range les critères par priorité : la **phonétique** décide d'abord, parce que ses lois sont les plus fermes ; la **sémantique** vient ensuite, comme vérification. Antoine Thomas et Schuchardt le disent à leur manière. Le cas de *mener* le montre : il vient de *minare* (pousser devant soi des animaux, en latin tardif), non d'un mot qui conviendrait mieux par le sens, parce que la forme s'accorde aux lois et que le glissement de sens est attesté. Gilles Ménage, au XVIIe siècle (*Origines de la langue françoise*, 1650), proposait des étymologies **seulement par le sens ou la ressemblance**, sans loi ; de ce fait, nombre de ses propositions sont aujourd'hui rejetées.",
        },
        {
          b: "h",
          t: "Quand l'hypothèse ne se conforme pas aux lois",
        },
        {
          b: "p",
          t: "Une étymologie contraire aux lois n'est pas pour autant exclue, mais elle doit s'appuyer sur une **explication indépendante** de l'écart : un croisement, une assimilation, un emprunt. Exemple : *soif*, du latin *sitim*, passe pour une évolution que les lois générales n'expliquent pas entièrement : il faut invoquer une influence particulière, que l'on cherche à justifier à part. La règle : une hypothèse qui contredit une loi n'est recevable que si elle **rend compte de la contradiction par ailleurs**, sans quoi on a une explication *ad hoc* (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        {
          b: "h",
          t: "Recoupement et formes reconstruites : *badare*",
        },
        {
          b: "p",
          t: "Plusieurs langues apparentées témoignent d'un mot : l'italien *badare* (prendre garde), le provençal *badar* (bâiller), l'ancien français *baer* (rester la bouche ouverte, d'où *béant*). Ces formes divergent par le sens, mais s'accordent par la consonne et la voyelle. On **recoupe** pour postuler une forme commune non attestée en latin, que les dictionnaires notent par un astérisque : ∗batare (le texte source en donne une graphie corrompue, qu'on ne reproduit pas). Le recoupement est un cas de convergence : plusieurs témoins **indépendants** s'accordent sur une même origine.",
        },
        {
          b: "rem",
          titre: "Le signe ∗",
          t: "L'astérisque marque une forme **reconstruite**, non attestée : c'est une hypothèse, à lire comme « on suppose ». Elle ne désigne pas une forme fautive. Une reconstruction vaut ce que valent les lois et les témoins qui la supportent.",
        },
        {
          b: "h",
          t: "Un échec instructif : *aller*",
        },
        {
          b: "p",
          t: "Le verbe *aller*, avec l'italien *andare* et le provençal *anar*, résiste. *Ambulare* (marcher) a été proposé ; d'autres formes reconstruites aussi (∗ambitare, ∗annare d'Antoine Thomas) ; Diez avait proposé *adnare*, abandonné. Dauzat note qu'on a invoqué des **croisements** entre plusieurs racines, solution commode mais qui, sans test, risque de tout expliquer. L'étymologie du verbe reste **débattue** : le cas montre les limites de la méthode quand les formes intermédiaires manquent et que plusieurs hypothèses s'ajustent aux lois à peu près aussi bien.",
        },
        {
          b: "h",
          t: "Déduction et pédagogie",
        },
        {
          b: "p",
          t: "Ferdinand Brunot soutient que, dans l'enseignement, on doit partir des lois pour **déduire** les formes. Mais une loi bien comprise peut conduire l'élève à des formes qui n'existent pas : s'il généralise, il dira « je me tiente mal » au lieu de « je me tiens mal ». La déduction est un moyen, non une garantie.",
        },
        {
          b: "argument",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Valide. p : « la règle s'applique à tous les verbes en *-enir* » ; q : « *je me tiente* est correct ». Si la prémisse p → q est fausse (la règle a des exceptions), la conclusion peut être fausse alors que l'inférence est valide : validité n'est pas vérité.",
        },
        {
          b: "h",
          t: "Des hypothèses corrigibles",
        },
        {
          b: "p",
          t: "Les lois phonétiques sont des **hypothèses** tirées de l'observation : on les révise si l'on rencontre un cas qui leur échappe sans explication. Poincaré (*La Science et l'Hypothèse*, 1902) a développé l'idée que les hypothèses sont des outils : certaines sont vérifiables, d'autres sont des conventions commodes, d'autres des généralisations qu'on garde jusqu'à preuve du contraire (voir « Progrès, vérisimilitude et démonstration dialectique » et « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »). La logique arabe oppose ce savoir probable à la **démonstration** (*burhān*), fondée sur des prémisses certaines (voir « Les cinq arts ») : une science inductive reste du côté du probable, ce qui n'ôte rien à sa valeur pour la recherche.",
        },
        {
          b: "retenir",
          t: [
            "Concordance : méthode principale de la phonétique ; différence et variations concomitantes inapplicables (pluralité des causes, phénomène tout ou rien) ; résidus : cas spéciaux.",
            "Il n'y a pas de cercle vicieux si le noyau initial des étymologies sûres est indépendant des cas qu'on juge ensuite.",
            "Un résidu peut révéler une cause cachée (Neptune) ou une loi à corriger (Mercure et la relativité).",
            "L'élimination est valide si la liste des possibles est exhaustive ; sinon, la conclusion n'est pas assurée.",
            "La phonétique tranche d'abord, la sémantique vérifie ensuite ; une hypothèse contraire à une loi exige une explication indépendante de l'écart.",
            "Une forme reconstruite (∗) est une hypothèse ; des cas comme *aller* restent débattus.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["rotondite"], type: "vraifaux",
      affirmation: "Selon Aristote, l'ombre de la Terre sur la Lune lors d'une éclipse est toujours un arc de cercle, ce qui n'est possible que si la Terre est une sphère.",
      juste: true,
      pourquoi: "C'est l'argument du *Du ciel* (II, 14) : un disque, selon l'angle sous lequel on le regarde, donnerait une ellipse ou une bande ; seule une sphère donne une ombre toujours ronde. Il suppose que c'est bien la Terre qui éclipse la Lune.",
    },
    {
      id: "e2", niveau: 1, notions: ["mesure-lieux", "rotondite"], type: "nombre",
      question: "Deux villes distantes de 1 000 km sur un même méridien voient, au même instant, le Soleil sous des hauteurs différant de 9°. Quelle circonférence de la Terre (en km) en déduit-on, selon la méthode d'Ératosthène ?",
      reponse: 40000,
      pourquoi: "9° est le quarantième de 360° (360 ÷ 9 = 40) : la distance de 1 000 km représente donc un quarantième de la circonférence, soit 40 × 1 000 = 40 000 km.",
    },
    {
      id: "e3", niveau: 1, notions: ["convention"], type: "vraifaux",
      affirmation: "Les limites entre les périodes géologiques sont des faits de la nature, indépendants de toute décision humaine.",
      juste: false,
      pourquoi: "Les frontières sont fixées par décision de commissions de spécialistes, qui choisissent un repère (un événement, un site de référence). La nature fournit les traces, non le découpage : les dates varient d'ailleurs quand les commissions révisent leurs choix.",
    },
    {
      id: "e4", niveau: 1, notions: ["hypothese-validite"], type: "vraifaux",
      affirmation: "Une déduction valide garantit que sa conclusion est vraie.",
      juste: false,
      pourquoi: "Elle garantit seulement que la conclusion est vraie **si** les prémisses le sont. Avec une prémisse fausse, la conclusion peut être fausse malgré une forme valide.",
    },
    {
      id: "e5", niveau: 1, notions: ["critique-textes"], type: "vraifaux",
      affirmation: "L'orthographe d'un manuscrit médiéval note fidèlement la prononciation de son époque.",
      juste: false,
      pourquoi: "L'orthographe retarde sur la prononciation, hésite et imite le latin. Il faut confronter plusieurs textes et plusieurs langues pour reconstituer ce qui se disait.",
    },
    {
      id: "e6", niveau: 1, notions: ["terrain", "inference-historique"], type: "vraifaux",
      affirmation: "Dix mille cygnes blancs observés prouvent que tous les cygnes sont blancs.",
      juste: false,
      pourquoi: "Une généralisation par énumération ne devient pas certaine, quel que soit le nombre de cas. La découverte de cygnes noirs en Australie, à la fin du XVIIe siècle, l'a réfutée, ce que Popper a rendu classique.",
    },
    {
      id: "e7", niveau: 1, notions: ["lois-ling"], type: "qcm",
      question: "Quel sens de « loi » Dauzat retient-il pour la phonétique ?",
      options: [
        o("Un rapport de nécessité entre deux phénomènes", "C'est l'emploi des romanistes et des philosophes, que Dauzat retient comme définition rigoureuse.", true),
        o("Un simple principe directeur d'évolution", "C'est l'emploi de Bréal et de Grammont : une tendance, non une loi sans exception.", false),
        o("Une règle de bon usage imposée aux locuteurs", "C'est la norme grammaticale, distincte de la loi descriptive.", false),
      ],
    },
    {
      id: "e8", niveau: 1, notions: ["loi-sans-mecanisme", "science-inductive"], type: "vraifaux",
      affirmation: "Pour Dauzat, décrire une loi (comme Kepler pour les orbites) revient à l'expliquer.",
      juste: false,
      pourquoi: "Kepler décrit les orbites sans en donner la cause ; Newton propose une loi de gravitation qui les explique. Décrire dit comment ça se passe, expliquer dit pourquoi.",
    },
    {
      id: "e9", niveau: 2, notions: ["mesure-mouvement"], type: "nombre",
      question: "Un corps part du repos avec une accélération constante et atteint 8 m/s au bout de 5 s. Selon la règle d'Oresme (vitesse moyenne = moitié de la vitesse finale), quelle distance parcourt-il, en mètres ?",
      reponse: 20,
      pourquoi: "Vitesse moyenne : 8 ÷ 2 = 4 m/s ; distance : 4 × 5 = 20 m.",
    },
    {
      id: "e10", niveau: 2, notions: ["forme-processus"], type: "vraifaux",
      affirmation: "Dans un méandre, la rive convexe (l'intérieur de la courbe) est celle qui est la plus érodée.",
      juste: false,
      pourquoi: "Le courant, plus rapide à l'extérieur, érode la rive concave, tandis que la rive convexe reçoit les dépôts. C'est ce qui fait migrer le méandre.",
    },
    {
      id: "e11", niveau: 2, notions: ["temps-profond", "inference-historique"], type: "qcm",
      question: "Selon le principe de superposition (Sténon), dans une série de couches sédimentaires non bouleversées :",
      options: [
        o("La couche la plus basse est la plus ancienne", "Chaque couche se dépose sur les précédentes : les plus profondes sont les plus anciennes, tant qu'aucun renversement n'a eu lieu.", true),
        o("La couche la plus basse est la plus récente", "C'est l'inverse de ce qu'implique le dépôt successif.", false),
        o("L'ordre ne renseigne en rien sur l'âge", "Sans bouleversement, il renseigne sur l'âge relatif.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["observation", "experimentation"], type: "qcm",
      question: "Qu'est-ce qui distingue l'observation instrumentale de l'expérimentation ?",
      options: [
        o("Dans la première on enregistre un phénomène avec un instrument ; dans la seconde on le provoque ou on en fait varier les conditions", "L'instrument améliore la perception (Marey, Rousselot) ; l'expérimentation intervient sur le phénomène.", true),
        o("La première est toujours qualitative, la seconde toujours quantitative", "Les deux peuvent mesurer ou ne pas mesurer.", false),
        o("Il n'y a aucune différence", "La distinction porte sur le rôle de l'observateur : spectateur outillé ou acteur.", false),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["mesure-lieux"], type: "nombre",
      question: "Le jour de l'équinoxe (déclinaison du Soleil δ = 0), le Soleil culmine à 45° au-dessus de l'horizon en un lieu de l'hémisphère nord. Avec φ = 90 − h + δ, quelle est la latitude (en degrés nord) ?",
      reponse: 45,
      pourquoi: "φ = 90 − 45 + 0 = 45° nord.",
    },
    {
      id: "e14", niveau: 2, notions: ["mesure-lieux", "convention"], type: "nombre",
      question: "Un chronomètre réglé sur Greenwich indique 15 h au moment où il est midi au lieu où l'on se trouve. La Terre tournant de 15° par heure, de combien de degrés de longitude (vers l'ouest) est-on éloigné de Greenwich ?",
      reponse: 45,
      pourquoi: "Le midi local arrive 3 heures après celui de Greenwich : on est à l'ouest, de 3 × 15° = 45°.",
    },
    {
      id: "e15", niveau: 2, notions: ["enquete"], type: "qcm",
      question: "Quelle est la principale limite d'une enquête par questionnaire envoyé aux instituteurs, comme celle de Wenker ?",
      options: [
        o("Les réponses transcrivent le parler avec l'orthographe et les habitudes du correspondant, non avec une notation phonétique précise", "C'est le risque de la méthode par correspondance, qui gagne en étendue ce qu'elle perd en finesse.", true),
        o("On ne peut interroger qu'un seul village", "Au contraire, la méthode touche de très nombreuses localités.", false),
        o("Elle est impossible à comparer entre villages", "On peut comparer, mais avec les réserves de transcription.", false),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["theorie-fausse", "hypothese-validite"], type: "vraifaux",
      affirmation: "Si une théorie prédit juste, elle est vraie.",
      juste: false,
      pourquoi: "C'est une affirmation du conséquent : plusieurs théories fausses ou différentes peuvent prédire juste. La réussite prédictive soutient une théorie, sans la prouver.",
    },
    {
      id: "e17", niveau: 3, notions: ["loi-sans-mecanisme"], type: "nombre",
      question: "Selon la loi de la gravitation universelle, de combien la force d'attraction est-elle divisée quand on double la distance entre deux masses ?",
      reponse: 4,
      pourquoi: "F varie en 1/d² : avec 2d, on a 1/(2d)² = 1/(4d²), donc la force est divisée par 4.",
    },
    {
      id: "e18", niveau: 3, notions: ["theorie-fausse", "hypothese-validite"], type: "validite",
      consigne: "« Si la théorie cartésienne des marées est vraie (p), alors la pleine mer se produit deux fois par jour (q). La pleine mer se produit deux fois par jour (q). Donc la théorie est vraie (p). » Cet argument est-il valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "C'est l'affirmation du conséquent : invalide. Une théorie fausse peut avoir une conséquence vraie ; c'est le cas ici, la théorie de Descartes étant erronée.",
    },
    {
      id: "e19", niveau: 3, notions: ["forme-processus", "hypothese-validite"], type: "validite",
      consigne: "« S'il y a une rivière (p), il y a une pente (q) et un creux (r). Un désert (s) n'a pas de creux (¬r). Donc, s'il s'agit d'un désert, il n'y a pas de rivière (¬p). » Cet argument est-il valide ?",
      premisses: ["p → (q ∧ r)", "s → ¬r"],
      conclusion: "s → ¬p",
      explication: "Il est valide : si s, alors ¬r, donc ¬(q ∧ r), donc ¬p. La seconde prémisse est cependant fausse en général (les déserts ont des vallées sèches) : valide ne veut pas dire vrai.",
    },
    {
      id: "e20", niveau: 3, notions: ["inference-historique"], type: "validite",
      consigne: "« Si la faune était la même des deux côtés du détroit (p), il n'y aurait pas de différence tranchée entre les deux rives (q). Il y a une différence tranchée (¬q). Donc la faune n'est pas la même (¬p). » Cet argument est-il valide ?",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "C'est un modus tollens, valide. L'enjeu empirique est la vérité des prémisses, comme dans le raisonnement de Wallace sur les deux côtés de la ligne Bali-Lombok.",
    },
    {
      id: "e21", niveau: 3, notions: ["enquete", "etymologie-methode"], type: "qcm",
      question: "Un enquêteur note un mot rare, propose une origine, puis cherche si d'autres mots subissent le même changement de son. Quelles sont les deux étapes ?",
      options: [
        o("Une abduction (formuler l'hypothèse qui explique le fait), puis un test (chercher des cas qui la confirmeraient ou la réfuteraient)", "Peirce : l'abduction propose, le test sélectionne. Les cas supplémentaires jouent le rôle de la concordance de Mill.", true),
        o("Une déduction, puis une définition", "Aucune prémisse générale n'est donnée au départ.", false),
        o("Une expérience, puis une observation", "L'enquêteur n'intervient pas sur le phénomène.", false),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["critique-textes"], type: "qcm",
      question: "Pourquoi la forme d'un mot emprunté (comme *castle* ou *emerald* en anglais) peut-elle aider à dater l'emprunt ?",
      options: [
        o("Parce qu'elle montre quels changements phonétiques de la langue d'origine ou d'accueil elle a déjà subis ou non à son entrée", "Si une forme porte la trace d'un état ancien de la langue prêteuse, l'emprunt date de cette époque ; la datation suppose une chronologie des changements assurée.", true),
        o("Parce que tous les mots empruntés datent de la même année", "Les emprunts s'étalent sur des siècles.", false),
        o("Parce que les emprunts ne changent jamais de forme", "Ils s'adaptent souvent à la phonétique de la langue d'accueil.", false),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["constance", "lois-ling"], type: "qcm",
      question: "Victor Henry répond à Egger que l'analogie est un trouble extérieur à la loi phonétique. Quelle condition rend cette réponse légitime ?",
      options: [
        o("Pouvoir dire d'avance quelles perturbations comptent et les observer à part", "Sans cela, la clause « toutes choses égales d'ailleurs » protège la loi de toute réfutation et la vide de contenu.", true),
        o("Que l'analogie n'existe pas", "Elle existe : c'est tout le problème.", false),
        o("Que la loi n'ait jamais d'exception", "Ce serait le point en débat, non une condition d'une réponse.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["experimentation", "enquete"], type: "vraifaux",
      affirmation: "Une expérience de laboratoire sur la formation de mots analogiques établit sans réserve ce qui se passe dans la parole réelle.",
      juste: false,
      pourquoi: "Le laboratoire isole les variables, mais il crée une situation artificielle : la validité écologique n'est pas garantie. Les résultats doivent être confrontés à l'observation de la parole spontanée.",
    },
    {
      id: "e25", niveau: 3, notions: ["science-inductive", "observation"], type: "qcm",
      question: "Selon Dauzat, comment progresse en général une recherche inductive ?",
      options: [
        o("En alternant synthèse provisoire, analyse détaillée, puis nouvelle synthèse", "La synthèse ouvre l'hypothèse, l'analyse la met à l'épreuve, la nouvelle synthèse intègre les résultats.", true),
        o("En partant d'une seule observation pour conclure définitivement", "Une seule observation ne fonde pas une loi.", false),
        o("En évitant toute hypothèse jusqu'à la fin", "Il n'y a pas de recherche sans hypothèse, même provisoire.", false),
      ],
    },
    {
      id: "e26", niveau: 4, notions: ["constance", "lois-ling"], type: "validite",
      consigne: "« Si le mot vient d'un ī latin (p), il a un i tonique en français (q). Ce mot a un i tonique (q). Donc il vient d'un ī latin (p). » Cet argument est-il valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "Affirmation du conséquent : invalide. Un i tonique peut venir d'un ī latin, mais aussi d'un e devant palatale ou d'un ē après palatale (pluralité des causes).",
    },
    {
      id: "e27", niveau: 4, notions: ["etymologie-methode"], type: "validite",
      consigne: "« Le mot vient de la forme A, de la forme B ou de la forme C (p ∨ q ∨ r). Il ne vient pas de C (¬r). Donc il vient de A (p). » Cet argument est-il valide ?",
      premisses: ["p ∨ q ∨ r", "¬r"],
      conclusion: "p",
      explication: "Invalide : il reste B possible (q vrai, p faux). Il faut éliminer toutes les autres possibilités.",
    },
    {
      id: "e28", niveau: 4, notions: ["etymologie-methode", "mill-ling"], type: "validite",
      consigne: "« Le mot vient de la forme A ou de la forme B (p ∨ q). Il ne vient pas de B (¬q). Donc il vient de A (p). » Cet argument est-il valide ?",
      premisses: ["p ∨ q", "¬q"],
      conclusion: "p",
      explication: "Valide (syllogisme disjonctif). Sa force pratique dépend de l'exhaustivité de la liste des possibilités.",
    },
    {
      id: "e29", niveau: 4, notions: ["mill-ling"], type: "qcm",
      question: "Pourquoi la méthode des résidus ne donne-t-elle pas toujours la réponse, comme le montrent Neptune et Vulcain ?",
      options: [
        o("Parce qu'un résidu peut révéler une cause inconnue (Neptune) ou obliger à corriger la loi elle-même (Mercure et la relativité)", "La méthode isole l'écart, mais ne dit pas s'il vient d'un facteur caché ou d'une loi insuffisante.", true),
        o("Parce qu'un résidu n'existe jamais dans les sciences", "Il en existe : c'est le point de départ de ces découvertes.", false),
        o("Parce qu'elle ne s'applique qu'en astronomie", "Dauzat l'applique aux mots qui échappent aux lois.", false),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["etymologie-methode", "mill-ling"], type: "qcm",
      question: "Établir des lois à partir des étymologies, puis valider des étymologies par ces lois, est-ce un cercle vicieux ?",
      options: [
        o("Non, si les lois sont tirées d'un noyau de cas sûrs établis indépendamment, qui sert ensuite à juger les cas douteux", "C'est un bootstrapping cohérent : le noyau ne dépend pas des cas qu'il aide à juger.", true),
        o("Oui, toujours, et il faut abandonner la méthode", "Il y aurait cercle si les cas douteux fondaient la loi.", false),
        o("Non, parce que les lois sont démontrées a priori", "Elles sont tirées de l'observation.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["lois-ling", "constance"], type: "qcm",
      question: "« Les évolutions sémantiques sont inconscientes, donc elles obéissent à des lois. » Que dire de cette inférence ?",
      options: [
        o("Elle n'est pas valide : un processus inconscient peut être très variable, elle écarte un obstacle sans prouver l'existence de lois", "Inconscient ne veut pas dire déterminé : l'argument montre une possibilité.", true),
        o("Elle est valide, car tout phénomène inconscient est régulier", "Cette thèse n'est pas établie.", false),
        o("Elle prouve qu'il n'y a pas de lois en sémantique", "Elle va dans l'autre sens et ne prouve pas non plus cela.", false),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["convergence", "critique-textes"], type: "qcm",
      question: "Une limite dialectale coïncide avec une ancienne limite ethnique. Quelle est l'objection la plus sérieuse à l'idée que la seconde cause la première ?",
      options: [
        o("Une troisième cause commune (climat, relief, voies de communication) peut expliquer les deux limites à la fois", "La coïncidence est un indice, non une preuve : il faut exclure l'autre cause commune et chercher des indices supplémentaires indépendants.", true),
        o("Les limites dialectales n'existent pas", "Les isoglosses sont observées et cartographiées.", false),
        o("Les peuples anciens ne parlaient pas", "Objection absurde.", false),
      ],
    },
    {
      id: "e33", niveau: 5, notions: ["critique-textes"], type: "vraifaux",
      affirmation: "Si l'on connaît avec certitude la date d'un texte, on connaît avec certitude la date du phénomène linguistique qu'il atteste.",
      juste: false,
      pourquoi: "Le texte peut copier un état plus ancien (archaïsme, copiste) ou noter une forme savante. Le témoin date au mieux un état *au plus tard* ; il faut recouper avec d'autres témoins.",
    },
    {
      id: "e34", niveau: 5, notions: ["convergence"], type: "vraifaux",
      affirmation: "Deux méthodes indépendantes qui concordent renforcent la conclusion, à condition que leurs erreurs possibles soient réellement indépendantes.",
      juste: true,
      pourquoi: "C'est la consilience (Whewell) : l'indépendance rend improbable que le même accident produise les deux résultats. Si les deux méthodes partagent une même hypothèse cachée, leur accord prouve moins.",
    },
    {
      id: "e35", niveau: 5, notions: ["mesure-mouvement"], type: "nombre",
      question: "Un mobile suit x = t² (x en mètres, t en secondes). Quelle est sa vitesse instantanée à t = 3 s, en m/s, c'est-à-dire la fluxion de x ?",
      reponse: 6,
      pourquoi: "La dérivée de t² est 2t ; à t = 3, elle vaut 6 m/s.",
    },
    {
      id: "e36", niveau: 5, notions: ["modele-action"], type: "vraifaux",
      affirmation: "Un navire sous le vent peut aisément se rapprocher d'un adversaire placé au vent.",
      juste: false,
      pourquoi: "Le vent pousse le navire sous le vent loin de l'adversaire : le navire au vent a l'avantage de choisir le moment et la distance de l'engagement, et peut fondre sur l'autre.",
    },
    {
      id: "e37", niveau: 5, notions: ["modele-action", "theorie-fausse"], type: "qcm",
      question: "On étudie les batailles où une manœuvre audacieuse a réussi et l'on en conclut qu'elle est efficace. Quel est le défaut du raisonnement ?",
      options: [
        o("Un biais de sélection : les échecs de la même manœuvre sont absents de l'échantillon", "On ne peut juger d'une méthode qu'en comptant aussi les cas où elle a échoué.", true),
        o("Une pétition de principe", "La conclusion n'est pas supposée dans les prémisses.", false),
        o("Une double négation", "Aucune négation n'est en jeu.", false),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["terrain"], type: "qcm",
      question: "Quelle suite d'opérations caractérise la méthode de terrain de Humboldt ?",
      options: [
        o("Voyager, mesurer en de nombreux lieux avec les mêmes instruments, puis comparer et cartographier (isothermes, étagement)", "La comparaison de mesures standardisées fait émerger des régularités que la simple description ne montre pas.", true),
        o("Lire des textes anciens puis les résumer", "Humboldt part du terrain.", false),
        o("Poser un système a priori puis le vérifier d'un coup", "Sa démarche est comparative et empirique.", false),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["temps-profond", "inference-historique"], type: "qcm",
      question: "Que veut dire le principe d'actualisme de Lyell ?",
      options: [
        o("Les causes qui ont façonné le passé sont les mêmes que celles que l'on observe agir aujourd'hui", "On lit le passé dans le présent ; Gould distingue plusieurs sens, dont l'uniformité des lois et celle des causes, plus discutables que l'autre.", true),
        o("La Terre n'a jamais changé", "L'actualisme admet de grands changements, par des causes actuelles.", false),
        o("Seules des catastrophes soudaines ont agi", "C'est la thèse opposée, dite catastrophisme.", false),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["observation"], type: "vraifaux",
      affirmation: "Pour étudier le sens des mots, il suffit de s'observer soi-même.",
      juste: false,
      pourquoi: "L'introspection est biaisée (on connaît mal ses propres usages, on généralise sa variété) et ne permet pas de contrôler. Il faut des observations extérieures et des corpus.",
    },
  ],
};
