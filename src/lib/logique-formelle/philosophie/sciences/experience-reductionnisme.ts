import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const experienceReductionnisme: Chapitre = {
  id: "experience-reductionnisme",
  titre: "Expérimentation, réductionnisme, systèmes et métascience",
  resume:
    "Le débat Thom-Danchin sur la méthode expérimentale (Bacon, Claude Bernard, rôle de l'idée, sérendipité, méthode critique générative), le réductionnisme et ses variantes (Nagel, Ockham, Dennett, Hamburger), les neurosciences cognitives (modularité, localisme, niveaux d'analyse, subjectivité clinique), la philosophie de la biologie (unités de sélection, arbre de vie), les systèmes, la cybernétique et l'émergence, l'énergie et l'entropie, et un lexique critique de la « métascience ».",
  notions: [
    { id: "thom", nom: "La thèse de Thom : « méthode expérimentale » comme mythe, fonction et loi" },
    { id: "idee", nom: "Bacon, Claude Bernard et le rôle de l'idée dans l'expérience" },
    { id: "danchin", nom: "Danchin : pas d'expérience sans théorie, méthode critique générative, modèle et théorie" },
    { id: "pratiques", nom: "Observation, exploration, expérimentation ; reproductibilité, intérêt, anomalie stable" },
    { id: "serendipite", nom: "Sérendipité, bricolage suggestif et exploration exhaustive" },
    { id: "reduction", nom: "Réductionnisme : méthodologique, ontologique, théorique ; réduction de Nagel ; Ockham et Dennett" },
    { id: "emergence", nom: "Émergence, niveaux d'organisation, argument des deux échelles" },
    { id: "neuro", nom: "Modularité contre localisme ; critiques de l'imagerie et des dissociations" },
    { id: "personnes", nom: "Première et troisième personne, subjectivité, clinique et compensation (Goldstein)" },
    { id: "biologie", nom: "Philosophie de la biologie : unités de sélection, arbre de vie, homologie et analogie" },
    { id: "systemes", nom: "Systèmes, cybernétique, rétroaction, chaos, hystérésis, stochastique" },
    { id: "entropie", nom: "Énergie, entropie, système ouvert, hasard et ordre ; téléonomie" },
    { id: "metascience", nom: "Métascience : tiers exclu et tiers inclus, géocentrisme épistémique, objectivité, véridiction, science et foi" },
  ],
  sections: [
    {
      id: "mythe-methode",
      titre: "La méthode expérimentale : mythe ou réalité ? Thom, Danchin, Bernard, Bacon",
      blocs: [
        {
          b: "p",
          t: "On répète volontiers que la science moderne est née le jour où l'on a décidé d'interroger la nature par l'expérience plutôt que de la déduire de principes. Cette image est si familière qu'on oublie de l'examiner. Dans un recueil dirigé par le médecin Jean Hamburger, *La philosophie des sciences aujourd'hui* (Gauthier-Villars, 1986), le mathématicien René Thom la met en cause : la « méthode expérimentale » serait un **mythe**. Le biologiste Antoine Danchin lui répond que la méthode existe, et que la théorie, loin de la précéder, ne va pas sans l'expérience. Ce chapitre suit leur débat, puis en tire les questions voisines : le rôle de l'accident dans la découverte, la notion de réduction, la biologie et les neurosciences, les systèmes et l'énergie, et enfin le projet d'une « métascience ».",
        },
        {
          b: "p",
          t: "Pour ne rien redire : le problème de l'induction et la confirmation sont dans « Induction, abduction, confirmation et probabilité » ; la falsification de Popper, la thèse de Duhem et Quine et la critique de Lakatos dans « Réfutabilité, démarcation et critique de la falsification » ; Kuhn dans « Paradigmes, incommensurabilité et choix des théories » ; l'histoire des réfutations dans « Faillibilisme et histoire des réfutations » (tous du domaine « Philosophie des sciences »). On ne reprend ici que ce que le débat y ajoute.",
        },
        { b: "h", t: "Les deux auteurs" },
        {
          b: "cartes",
          items: [
            {
              titre: "René Thom (1923-2002)",
              t: "Mathématicien français, médaille Fields en 1958, créateur de la théorie des catastrophes (*Stabilité structurelle et morphogenèse*, 1972). Il a beaucoup écrit sur la philosophie des sciences : *Modèles mathématiques de la morphogenèse* (1974, 2e éd. 1980), *Paraboles et catastrophes* (entretiens, 1983). Il défend un réalisme des formes et la primauté de la mathématisation.",
            },
            {
              titre: "Antoine Danchin (né en 1944)",
              t: "Biologiste (génétique, Institut Pasteur), auteur d'une réplique à Thom, « Expérience et méthode », dans la revue *Le Débat* (n° 35, 1985), dont le texte figure dans le recueil de 1986. Il défend la nécessité de l'expérience et une « méthode critique générative ».",
            },
          ],
        },
        { b: "h", t: "La thèse de Thom : un mot, deux sens" },
        {
          b: "def",
          titre: "méthode (au sens cartésien)",
          t: "Chez Descartes (*Règles pour la direction de l'esprit*, rédigées vers 1628 ; *Discours de la méthode*, 1637), une **méthode** est un ensemble de règles sûres, fixées d'avance, dont l'application correcte conduit à coup sûr au vrai, même pour qui n'a pas de génie. C'est une procédure canonique, presque un algorithme.",
        },
        {
          b: "p",
          t: "Thom part de ce sens strict. Si « méthode » veut dire procédure garantie, alors « méthode expérimentale » est contradictoire : aucune règle ne fabrique une découverte. Il en fait un oxymore, comme « neige brûlante ». Ce qu'il accorde sans réserve, c'est qu'il existe une **pratique expérimentale** : l'homme du paléolithique qui taille le silex expérimente. Mais pratique ne veut pas dire méthode. Le mythe, selon lui, tient à son rôle légitimant : il donne à la science moderne un certificat de naissance et à ses laboratoires une justification sociale.",
        },
        {
          b: "piege",
          titre: "« Mythe » ne veut pas dire « mensonge »",
          t: "Thom ne soutient pas que l'expérience soit inutile ou que la science puisse s'en passer. Sa thèse porte sur un mot : il n'y a pas d'*algorithme de découverte*. Un lecteur pressé en tire « l'expérimentation est superflue », qui est tout autre chose et que Thom n'affirme pas.",
        },
        { b: "h", t: "D'où vient la science moderne ? La notion de fonction" },
        {
          b: "p",
          t: "Si l'expérience n'est pas l'origine, quelle est-elle ? Thom, dans la lignée d'Alexandre Koyré (*Études galiléennes*, 1939), répond : la maturation d'un outil mathématique, la notion de **fonction** *y = f(x)*. Son argument, reconstruit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'Antiquité gréco-romaine ne possède pas la notion de fonction.",
            "Elle s'esquisse dans l'algèbre arabe, se précise chez les algébristes italiens du XVIe siècle, se développe chez Viète, Descartes et Newton, et prend sa forme moderne avec Leibniz puis Euler.",
            "Kepler (*Ad Vitellionem paralipomena*, 1604) donne une loi approchée de la réfraction à travers un dioptre plan, qui rend possibles les premiers instruments d'optique ; Galilée en profite (*Sidereus Nuncius*, 1610).",
            "La notion de fonction fonde le concept général de loi scientifique, puis, avec le calcul différentiel de Newton et de Leibniz, l'idéal de légalité qui culmine dans le déterminisme laplacien.",
            "Donc la science moderne naît d'une prise de conscience mathématique, d'où sortent les instruments, puis l'astronomie d'observation et la biologie du microscope (Malpighi, Leeuwenhoek).",
          ],
        },
        {
          b: "rem",
          titre: "Trois corrections de détail",
          t: [
            "Le *Sidereus Nuncius* (1610) annonce les satellites de Jupiter, les montagnes de la Lune et la nature stellaire de la Voie lactée. Galilée a bien observé Saturne en 1610 et crut y voir des « compagnons », mais l'anneau n'a été compris que par Huygens (1655-1659) : il n'est pas dans ce livre.",
            "Le mot « fonction » apparaît chez Leibniz dans les années 1670-1690 ; la première définition explicite revient à Jean Bernoulli (1718), puis à Euler (*Introductio in analysin infinitorum*, 1748). La date de 1695 que donnent certains résumés est donc fragile.",
            "Que l'on parle d'« algèbre arabe » ne doit pas faire croire que la notion y était déjà claire : al-Khwārizmī (début du IXe siècle) fonde l'algèbre comme discipline, et certains historiens (Roshdi Rashed) voient chez Sharaf al-Dīn al-Ṭūsī (XIIe siècle) une étude des équations cubiques où affleure l'idée de dépendance variable, sans théorie générale de la fonction. D'où le mot prudent de Thom : l'idée est *esquissée*.",
          ],
        },
        {
          b: "histoire",
          titre: "La part de la tradition arabe",
          t: [
            "Le titre même du livre de Kepler, « compléments à Witelo », rappelle que son optique prolonge celle de Witelo (XIIIe siècle), lui-même nourri du *Kitāb al-manāẓir* (« Livre d'optique », vers 1021) d'Ibn al-Haytham (Alhazen, né vers 965, mort après 1040). Ibn al-Haytham y combine géométrie des rayons et dispositifs d'expérience (chambre obscure, tubes, miroirs), et plusieurs historiens (A. I. Sabra, Roshdi Rashed) y voient l'un des textes où l'épreuve contrôlée se mêle à la démonstration mathématique.",
            "Pour la thèse de Thom, c'est un cas instructif et ambigu : on y trouve à la fois de la mathématique (point pour Thom) et de l'expérimentation soigneusement conduite (point pour Danchin).",
          ],
        },
        { b: "h", t: "La querelle de Galilée : Koyré contre les expériences" },
        {
          b: "p",
          t: "Koyré soutenait que la science galiléenne est d'abord conceptuelle, et doutait que Galilée ait réalisé certaines de ses expériences, notamment sur la chute des graves et le plan incliné : elles seraient souvent des **expériences de pensée**. Danchin, qui s'appuie sur Pierre Thuillier (article de *La Recherche*), répond que Galilée donne dans ses textes des détails d'expérimentateur, par exemple l'étude de la rupture des colonnes et des poutres, qui relève de la résistance des matériaux et que l'on trouve dans les *Discours concernant deux sciences nouvelles* (1638). Il en tire une moralité : l'expérience est utile jusque dans l'histoire des sciences, car Koyré, prisonnier de son idée, n'a pas refait l'épreuve.",
        },
        {
          b: "rem",
          titre: "Où en est la question",
          t: "Les historiens admettent aujourd'hui que Galilée a pratiqué des expériences réelles. Thomas Settle a reconstitué en 1961 l'expérience du plan incliné avec une clepsydre, et les manuscrits de Galilée conservés à Florence portent des séries de mesures. Cela ne ruine pas Koyré sur l'essentiel : l'expérience de pensée garde chez Galilée un rôle décisif (l'argument des deux boulets liés, le principe d'inertie, la relativité du mouvement sur le navire). La légende de la tour de Pise vient de la biographie de Viviani et n'est pas attestée par Galilée lui-même.",
        },
        { b: "h", t: "Une loi fonctionnelle ne se vérifie jamais complètement" },
        {
          b: "p",
          t: "Dès qu'une loi s'écrit *y = f(x)*, dit Thom, sa vérification complète est impossible : *x* prend une infinité de valeurs, on n'en teste qu'un nombre fini, donc la « vérification » n'a de sens que sous des hypothèses implicites de **régularité** (continuité, analyticité). Un exemple simple le montre : par *n* points d'un plan d'abscisses distinctes passe toujours une courbe polynomiale de degré au plus *n* − 1, et il en passe une infinité d'autres. Trois mesures compatibles avec une droite le sont aussi avec une infinité de courbes ; c'est le choix de la droite (simplicité, régularité) qui fait la loi, non la mesure seule.",
        },
        {
          b: "p",
          t: "Cela rejoint le problème de l'induction (voir « Induction, abduction, confirmation et probabilité ») et la thèse de Popper (voir « Réfutabilité, démarcation et critique de la falsification »). Thom explique même la faveur de Popper chez les expérimentateurs : puisque la vérification complète est hors d'atteinte, la falsification leur ouvre un champ inépuisable, car toute vérification numérique d'une loi est l'échec d'une falsification virtuelle (la loi aurait *pu* échouer en ce point).",
        },
        { b: "h", t: "Bacon, Bernard et le rôle de l'idée" },
        {
          b: "p",
          t: "Thom attaque ensuite le père supposé de la méthode, Francis Bacon. Son argument contre l'idée que l'expérimentation seule découvre les causes :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour provoquer ou empêcher un phénomène, il faut une analyse causale des conditions de sa production.",
            "Bacon croyait que l'expérimentation, répétée et ordonnée, suffisait à cette analyse (induction méthodique).",
            "Or il faut « prolonger le réel par l'imaginaire », puis éprouver ce halo d'imaginaire : ce saut est une opération mentale, une expérience de pensée qu'aucun appareil ne remplace.",
            "Donc l'expérimentation ne dispense pas de penser.",
          ],
        },
        {
          b: "histoire",
          titre: "Bacon (1561-1626) et le *Novum Organum* (1620)",
          t: "Francis Bacon propose dans le *Novum Organum* (1620) une induction ordonnée : on dresse des tables de **présence** (les cas où le phénomène apparaît), d'**absence** (les cas voisins où il manque) et de **degrés** (les cas où il varie), et l'on cherche la « forme » qui les explique. Il distingue des « instances prérogatives », dont l'**instance cruciale** (*instantia crucis*, d'après le poteau indicateur d'une bifurcation) qui tranche entre deux explications. Il rejette en physique la recherche des causes finales. Ses successeurs en ont gardé deux intuitions : l'expérience doit être organisée, et elle doit pouvoir départager des hypothèses. Voir « Induction, abduction, confirmation et probabilité » pour la suite (Mill et ses méthodes).",
        },
        {
          b: "def",
          titre: "schéma observation-idée-expérimentation (Claude Bernard)",
          t: "Dans l'*Introduction à l'étude de la médecine expérimentale* (1865), Claude Bernard (1813-1878) décrit la démarche : une **observation** fait naître une **idée** (une hypothèse), que l'on soumet à l'**expérience** pour la contrôler. L'idée ne se déduit pas de l'accumulation des faits : elle est une nécessité dont le processus psychologique reste obscur. Bernard le dit en une formule célèbre : qui ne sait pas ce qu'il cherche ne comprend pas ce qu'il trouve (*Introduction*, 1865).",
        },
        {
          b: "piege",
          titre: "« OHERIC » n'est pas de Bernard",
          t: "L'acronyme OHERIC (Observation, Hypothèse, Expérience, Résultats, Interprétation, Conclusion) est un schéma pédagogique scolaire, qu'on attribue à tort à Claude Bernard. Son texte est plus nuancé : il insiste sur le « sentiment », l'intuition qui suggère l'idée, et sur le doute qui doit accompagner l'expérimentateur. Le schéma scolaire transforme en recette ce que Bernard présente comme un art.",
        },
        {
          b: "rem",
          titre: "Là où Thom et Bernard se rejoignent",
          t: "Contre Bacon, tous deux affirment que l'idée précède. Mais Bernard parle encore de « méthode » : pour lui, l'expérimentateur dispose d'un *cadre* (observer, supposer, éprouver) qui, sans garantir le résultat, en discipline la recherche. Thom, plus strict sur le mot, nie qu'on puisse l'appeler méthode. La querelle est donc en partie **verbale** : elle dépend du sens de « méthode » (règle infaillible ou cadre d'une pratique disciplinée).",
        },
        { b: "h", t: "La réplique de Danchin : pas d'expérience sans théorie" },
        {
          b: "p",
          t: "Danchin soutient que la méthode expérimentale existe et que la théorie ne naît pas sans expérience. Son argument :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il faut un cerveau humain pour produire une théorie.",
            "Les jugements synthétiques a priori de Kant existent, mais ils sont **incarnés** : ce sont des dispositions de l'organisme.",
            "Chacun est le fruit de deux histoires : celle de l'espèce et celle de la culture.",
            "Donc aucune expérience ni aucune théorie ne commence de rien.",
            "Donc il n'y a pas d'expérience sans un minimum de théorie, ne serait-ce que la perception organisée du monde, théorie élémentaire que l'évolution a façonnée.",
          ],
        },
        {
          b: "histoire",
          titre: "Un Kant naturalisé",
          t: "L'idée que les catégories de l'esprit sont a priori pour l'individu mais a posteriori pour l'espèce vient de Konrad Lorenz (« La doctrine kantienne de l'a priori à la lumière de la biologie actuelle », 1941), qui fonde l'**épistémologie évolutionniste** (reprise par Donald Campbell). Le renvoi à Kant et à l'innéité se poursuit dans « Les sources du savoir : perception, raison, a priori et innéité » (domaine « Théorie de la connaissance »).",
        },
        {
          b: "p",
          t: "Danchin distingue deux plans que Thom aurait mêlés : le **statut théorique** de l'expérience (ce qu'elle apporte à la connaissance) et son **rôle politique et économique** (la justification sociale de la recherche : la masse salariale coûte plus que les appareils). Il reconnaît le caractère nuisible de l'**empirisme radical** anglo-saxon, qui envahit certaines sciences, mais refuse d'en conclure que l'expérience est une collection hétéroclite sans sens.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Exploration", t: "D'abord un « tir aveugle », mais qui doit être méthodique pour que les réactions du réel prennent sens par la recherche de régularités. Première contrainte théorique du cerveau : l'empreinte des événements persiste, et un événement semblable à un événement passé est perçu comme apparenté et classé avec lui." },
            { titre: "2. Classification", t: "Linné (*Systema naturae*, 1735) et Lamarck sont à ses yeux de vrais expérimentateurs, méthodiques. Il s'appuie sur les travaux d'Henri Daudin sur la classification et l'idée de série (*Cuvier et Lamarck*, 1926)." },
            { titre: "3. Mesure", t: "Elle quantifie ce que l'exploration et la classification ont dégagé ; Galilée en est un exemple. Ces trois stades ne sont pas des étapes strictes : ils se superposent." },
          ],
        },
        { b: "h", t: "La méthode critique générative" },
        {
          b: "p",
          t: "Danchin propose lui-même une description de la démarche. Il emploie quatre termes : les **postulats** (bases provisoires de notre savoir), la **médiation** (le sens, puis le langage), la **théorie** et le **modèle**.",
        },
        {
          b: "def",
          titre: "modèle et théorie (chez Danchin)",
          t: "Un **modèle** est une construction formelle : axiomes, démonstrations, théorèmes, conjectures. Une **théorie** est l'ensemble formé d'un pan perceptible du réel (accessible par l'expérience) et d'un modèle choisi pour le représenter. Le modèle, objet mathématique, est vrai ou faux au sens de la démonstration ; la théorie, elle, est *adéquate* ou non au réel.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Des postulats, on passe aux axiomes par une interprétation.",
            "On organise les axiomes selon la logique ou la théorie des nombres, d'où des théorèmes ou des conjectures de théorèmes.",
            "On interprète symétriquement les théorèmes en **prédictions expérimentales** : soit existentielles (chercher l'objet prédit, comme les corps célestes en astronomie), soit réfutables par un protocole d'expérience. D'où le mot « génératif » : le modèle engendre des expériences.",
            "Tant que la prédiction n'est pas réfutée, le modèle est jugé (temporairement) adéquat.",
          ],
        },
        {
          b: "ex",
          titre: "La statuette de rite",
          t: "Un modèle très simple : un guérisseur applique un rite à une statuette pour soigner. L'adéquation du modèle se mesure à l'efficacité du traitement : tant que les malades guérissent mieux avec le rite, le modèle est maintenu. On voit que le critère est l'adéquation prédictive, non la vérité de la mythologie sous-jacente.",
        },
        {
          b: "p",
          t: "Quand une prédiction est réfutée, Danchin établit un **ordre de réaction**. Il ne faut pas sauter tout de suite aux postulats :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Réexaminer l'interprétation des conclusions qui ont donné les prédictions (d'autant plus que le modèle est cohérent) : on garde le modèle et on affine son adéquation.",
            "Faire des prédictions plus précises, qui rendent impossible de changer l'interprétation.",
            "Le modèle mathématique est vrai ou faux et ne s'amende pas : on revient aux axiomes et aux postulats.",
            "En dernier lieu, remettre en cause les postulats eux-mêmes : c'est la révolution théorique, le « changement de paradigme » au sens de Kuhn. Le progrès demeure, car l'histoire reste là. Aucun modèle n'épuise le réel.",
          ],
        },
        {
          b: "rem",
          titre: "Parenté avec Duhem et Lakatos",
          t: "Cette hiérarchie est une version de la thèse de Duhem (on ne teste jamais une hypothèse isolée, voir « Réfutabilité, démarcation et critique de la falsification ») et rappelle la distinction de Lakatos entre noyau dur et ceinture protectrice (voir « Progrès, vérisimilitude et démonstration dialectique »). Pour Kuhn (*La structure des révolutions scientifiques*, 1962), voir « Paradigmes, incommensurabilité et choix des théories » : Danchin n'en retient que le nom du moment où les postulats changent.",
        },
        { b: "h", t: "Danchin contre Popper, et la structure prégnante" },
        {
          b: "p",
          t: "Danchin reproche à Popper de confondre **postulats et axiomes**, **théorèmes et prédictions**, et de croire qu'on réfute un modèle par un argument purement logique. Sa thèse : la réfutation n'est pas une opération logique, car (1) un modèle repose sur l'acceptation collective de son adéquation au réel, (2) il est tributaire de l'histoire et de la culture, (3) il n'est jamais le réel. Il note aussi que Popper (*Logik der Forschung*, 1934) n'a été « redécouvert » en France qu'avec plus de trente ans de décalage sur le monde anglo-saxon.",
        },
        {
          b: "piege",
          titre: "Popper n'est pas aussi naïf",
          t: "Cette critique vise un Popper simplifié. Popper reconnaît que les énoncés de base sont acceptés par **convention**, que des stratégies conventionnalistes de sauvetage existent, et il propose des règles méthodologiques contre elles (voir « Réfutabilité, démarcation et critique de la falsification »). Le désaccord réel porte sur ce que la réfutation *décide* : Popper y voit un critère de démarcation, Danchin un moment d'un processus social et historique plus complexe.",
        },
        {
          b: "p",
          t: "Danchin range Thom et Popper dans une même croyance, qu'il appelle un « oxymore humain » : il existerait une structure du réel assez forte pour s'imposer à lui. Thom la nomme **structure prégnante**. Pour Danchin, ce n'est qu'une croyance. L'objection symétrique est possible : Danchin croit lui aussi à un réel qui répond (sans quoi une prédiction ne serait jamais réfutée). La question est alors de savoir si ce réalisme minimal est une croyance de la même sorte, question de réalisme que reprend « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
        },
        { b: "h", t: "Statut des modèles et des mathématiques" },
        {
          b: "p",
          t: "Réagissant à la critique sévère des philosophes par le physicien Anatole Abragam dans le même débat, Danchin soutient que discuter du statut ontologique des modèles et des mathématiques relève de la métaphysique mais n'est pas à écarter : il faut « des philosophes et des historiens », car une société ne doit pas se laisser dominer sans critique par une manière de dire ou de faire. L'empirisme « en soi », ajoute-t-il, n'a pas de statut plus privilégié que les formalismes. Pour la querelle générale entre science et philosophie, voir « Science et philosophie : querelle, autonomisation, apports ».",
        },
        {
          b: "rem",
          titre: "Une annonce restée en suspens",
          t: "Danchin annonce deux exemples pour montrer que les règles de la logique formelle ne sont pas des réalités ontologiques séparées de tout support matériel, en regardant de près l'histoire de leur constitution. L'extrait dont nous disposons s'interrompt avant ces exemples ; on ne les reconstruit pas. Pour l'histoire de la logique, voir dans l'espace Logique « La logique arabe classique (manṭiq) » et « Logique propositionnelle ».",
        },
        {
          b: "retenir",
          t: [
            "Thom : « méthode expérimentale » est un oxymore si méthode = procédure infaillible ; la pratique expérimentale, elle, est légitime et ancienne.",
            "Selon Thom, la science moderne naît de la notion mathématique de fonction ; une loi fonctionnelle ne se vérifie jamais complètement.",
            "Bacon croyait l'induction seule capable de découvrir les causes ; Bernard et Thom répondent que l'idée précède.",
            "Danchin : pas d'expérience sans théorie élémentaire (perception organisée), et une méthode critique générative où l'on corrige d'abord l'interprétation, puis les axiomes, puis les postulats.",
            "La querelle est en partie verbale : tout dépend du sens de « méthode ».",
          ],
        },
      ],
    },
    {
      id: "observation-exploration-experimentation",
      titre: "Observation, exploration, expérimentation, et le rôle du hasard",
      blocs: [
        {
          b: "p",
          t: "Avant de dire si l'expérience est une méthode, il faut dire en quoi elle diffère de l'observation. Thom propose une analyse en quatre étapes, qui sert ensuite de grille pour distinguer trois pratiques.",
        },
        { b: "h", t: "Les quatre étapes du fait expérimental" },
        {
          b: "cartes",
          items: [
            { titre: "1. Isoler un domaine D", t: "On découpe dans l'espace-temps un domaine, le laboratoire, aux parois réelles ou fictives." },
            { titre: "2. Y placer un système S", t: "Substances, êtres vivants, selon un protocole de préparation rédigé en langue usuelle technicisée." },
            { titre: "3. Perturber S", t: "Par des flux de matière ou d'énergie bien définis et contrôlés (nature, débit, vitesse, position)." },
            { titre: "4. Enregistrer les réponses", t: "Au moyen d'appareils dont la nature et la position sont spécifiées." },
          ],
        },
        {
          b: "def",
          titre: "observation, exploration, expérimentation",
          t: [
            "**Observation** : seule l'étape 4, réduite en général à la vision ; le système n'est pas préparé (il est isolé spontanément ou volontairement). L'astronome qui regarde le ciel observe.",
            "**Exploration** : les étapes 1, 2 et 4, en jouant sur les paramètres des enregistreurs pour couvrir tout le champ défini en 1. Le balayage des réglages d'un détecteur est une exploration.",
            "**Expérimentation** : les quatre étapes, y compris la perturbation contrôlée. Un faisceau envoyé sur une cible préparée est une expérimentation.",
          ],
        },
        {
          b: "rem",
          titre: "Observation et théorie",
          t: "Cette grille ne dit pas que l'observation est « pure ». Même la vision de l'astronome suppose une théorie de l'instrument et un cadre pour interpréter (voir « Faillibilisme et histoire des réfutations » sur la charge théorique de l'observation). Elle dit seulement qu'on n'y intervient pas sur le système.",
        },
        { b: "h", t: "Deux critères d'un fait scientifique" },
        {
          b: "def",
          titre: "reproductibilité",
          t: "Un fait expérimental n'est scientifique que si les protocoles de préparation et d'expérience sont assez précis pour qu'on puisse répéter l'expérience en d'autres temps et d'autres lieux. Thom y lit, dans un cadre dynamique, une hypothèse de **stabilité structurelle** : les dynamiques sous-jacentes sont *génériques*, c'est-à-dire qu'une petite perturbation des conditions ne change pas qualitativement le résultat.",
        },
        {
          b: "def",
          titre: "intérêt",
          t: "Le second critère est l'**intérêt**, pratique (technologique) ou théorique. Les deux critères jouent souvent en sens contraire : le fait le plus intéressant est souvent le moins générique, un cas singulier qui fait exception. Un fait dont la reproduction exige une coïncidence rare est difficile à établir, mais c'est lui qui peut renverser une théorie.",
        },
        {
          b: "def",
          titre: "anomalie stable",
          t: "Un fait théorique vise à établir, conforter ou infirmer l'existence d'entités postulées, supports de la causalité. Le fait important est souvent mathématiquement surprenant : par exemple, la **quantification de la charge électrique**, établie par les mesures de gouttes d'huile de Robert Millikan (1909-1913). Thom propose de définir le fait scientifique comme une **anomalie stable** : une régularité qui surprend la théorie en vigueur et qui se laisse pourtant reproduire. (La charge discrète avait été pressentie plus tôt, par l'électrolyse de Faraday et par Stoney ; la mesure de Millikan l'a rendue indiscutable.)",
        },
        {
          b: "p",
          t: "L'**expérimentation technologique** répond à un besoin humain autre que le savoir pour le savoir. Un fait technologiquement valable doit être reproductible, donc en principe scientifique ; mais le secret industriel peut l'écarter de la science, qui suppose la publication. Thom met de côté les aspects éthiques de cette question.",
        },
        {
          b: "piege",
          titre: "Un jugement de 1986, pas un fait",
          t: "Thom oppose les sciences à **noyau théorique dur** (la physique, où l'expérience a le plus souvent une motivation théorique, sauf en physique du solide) et les sciences **descriptives** (la biologie, où, faute selon lui de théorie unifiée, la motivation technologique l'emporte, avec le poids de la médecine). C'est un jugement daté. Depuis, la biologie s'est dotée de théories solides (évolution par sélection naturelle, génétique et biologie moléculaire), et la biologie des systèmes a développé des modèles mathématiques. Il ne faut pas le reprendre comme une propriété durable de la discipline.",
        },
        { b: "h", t: "Pas d'hypothèse sans théorie" },
        {
          b: "p",
          t: "À la question « d'où vient l'hypothèse que l'expérience vérifie ? », Thom répond que toute hypothèse suppose une théorie, et qu'une théorie implique toujours des **entités imaginaires** postulées, qui relient la cause à l'effet. L'invisible précède donc le visible : on cherche le neutrino parce que la théorie en postule un (Pauli, 1930 ; détection de Cowan et Reines, 1956), le boson de Higgs parce que le modèle standard l'exige (prédit en 1964, observé en 2012). C'est le point où Danchin et Thom se rejoignent, malgré leur querelle sur le mot « méthode ».",
        },
        { b: "h", t: "Les trois justifications du tâtonnement expérimental" },
        {
          b: "p",
          t: "Certains expérimentateurs travaillent sans théorie précise. Thom reconstruit trois arguments qu'ils invoquent, puis les critique :",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'exploration exhaustive", t: "Le but ultime de la science serait l'inventaire de tous les phénomènes observables." },
            { titre: "Le bricolage suggestif", t: "À force d'expériences peu motivées, on détectera une anomalie qui conduira à l'hypothèse féconde. Claude Bernard l'a défendu un moment, passagèrement." },
            { titre: "L'erreur féconde", t: "Christophe Colomb part pour les Indes et trouve l'Amérique ; les anglophones parlent de *serendipity* : trouver ce qu'on ne cherchait pas." },
          ],
        },
        {
          b: "def",
          titre: "sérendipité",
          t: "La **sérendipité** (de l'anglais *serendipity*) est la découverte faite par hasard ou en cherchant autre chose, que l'esprit préparé sait reconnaître. Le mot est forgé par Horace Walpole en 1754, d'après le conte persan des *Trois princes de Serendip*, dont les héros trouvent par sagacité ce qu'ils ne cherchaient pas.",
        },
        {
          b: "ex",
          titre: "Fleming, 1928",
          t: "Alexander Fleming range des boîtes de culture de staphylocoques et voit que, autour d'une moisissure venue contaminer l'une d'elles (*Penicillium*), les bactéries sont détruites. Il reconnaît l'intérêt de l'accident et publie en 1929. Mais le hasard ne suffit pas : c'est Florey, Chain et leurs collaborateurs qui en feront un médicament utilisable, vers 1940-1941. Autres cas souvent cités : les rayons X (Röntgen, 1895), la radioactivité (Becquerel, 1896), le fond diffus cosmologique (Penzias et Wilson, 1964).",
        },
        {
          b: "rem",
          titre: "« Le hasard ne favorise que les esprits préparés »",
          t: "Pasteur l'a dit en 1854, dans sa leçon d'ouverture à la faculté des sciences de Lille : « dans les champs de l'observation, le hasard ne favorise que les esprits préparés ». Cette formule résume le paradoxe de la sérendipité : l'accident est reconnu parce qu'on sait déjà quoi regarder. Le cas de Colomb est d'ailleurs un contre-exemple partiel : il sous-estimait la taille de la Terre, et son « erreur » n'a rien de fécond au sens strict ; elle a été corrigée par les géographes qui avaient raison.",
        },
        {
          b: "p",
          t: "Thom répond aux trois justifications ainsi. (a) Ni le bricolage ni l'erreur féconde ne justifient socialement l'appareil expérimental contemporain : ils contredisent d'ailleurs l'idée d'une « méthode ». (b) L'exploration géographique ne part pas au hasard : elle va vers les « blancs de la carte », selon des critères pragmatiques (chercher les épices aux Indes par l'ouest). (c) Les astronomes eux-mêmes ont renoncé à l'exploration systématique de toute la voûte céleste. (Le texte dont nous disposons s'arrête au milieu de cette phrase : on ne reconstruit pas la suite de l'argument ni sa conclusion sur le rôle légitimant.)",
        },
        {
          b: "p",
          t: "Thom rappelle d'ailleurs que tout animal explore son territoire pour s'en faire une représentation interne, et que la science moderne amplifie ce mouvement (grandes explorations du XVIe siècle, anatomie de Vésale, circulation du sang de Harvey) ; il juge pourtant l'explication insuffisante, puisque la science, savoir de validité universelle, a commencé avec la géométrie grecque, deux mille ans plus tôt. Danchin, on l'a vu, tient l'exploration pour le premier stade de l'expérience, à condition qu'elle soit méthodique. Les deux positions ne sont donc pas incompatibles : l'exploration a un but et une forme (les « blancs de la carte »), mais elle est aussi la source de régularités que la théorie n'avait pas prévues.",
        },
        { b: "h", t: "Les découvertes simultanées" },
        {
          b: "p",
          t: "Si la découverte tenait au génie ou au hasard, on ne s'attendrait pas à ce que deux savants la fassent en même temps. Pourtant les cas sont nombreux : le **calcul infinitésimal**, élaboré indépendamment par Newton (années 1660) et Leibniz (publié en 1684), avec une longue querelle de priorité ; la **sélection naturelle**, exposée par Darwin et par Alfred Russel Wallace dans une communication commune à la Linnean Society en 1858. Robert Merton a défendu en 1961 que ces « multiples » sont la règle plutôt que l'exception : quand les outils et les questions sont mûrs, plusieurs chercheurs convergent. Cela soutient la thèse commune de Thom et de Danchin que la découverte n'est ni un pur accident ni le produit d'une procédure : elle dépend d'un état des idées et des instruments.",
        },
        { b: "h", t: "Ramener le regard : l'observation répétée dans la tradition islamique" },
        {
          b: "p",
          t: "La tradition islamique a très tôt valorisé l'observation et le regard répété. Le Coran invite à ramener le regard sur la création pour y chercher une faille :",
        },
        {
          b: "p",
          t: "ٱلَّذِى خَلَقَ سَبْعَ سَمَٰوَٰتٍ طِبَاقًا مَّا تَرَىٰ فِى خَلْقِ ٱلرَّحْمَٰنِ مِن تَفَٰوُتٍ فَٱرْجِعِ ٱلْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ (67:3), « Celui qui a créé sept cieux superposés. Tu ne vois dans la création du Tout-Miséricordieux aucune disproportion. Ramène donc le regard : y vois-tu quelque fissure ? » Puis : ثُمَّ ٱرْجِعِ ٱلْبَصَرَ كَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ ٱلْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ (67:4), « Puis ramène le regard, deux fois encore : ton regard te reviendra confus et épuisé. »",
        },
        {
          b: "rem",
          titre: "Ce que le verset ne dit pas",
          t: "Ces versets invitent à regarder, à reprendre l'examen et à constater l'ordre ; ils ne décrivent pas un protocole expérimental, et il serait anachronique d'y lire la méthode de Bernard ou de Popper. Ils appuient en revanche la place de l'observation attentive (*naẓar*, *iʿtibār*) dans la pensée islamique, que des savants comme Ibn al-Haytham ont ensuite prolongée en la combinant à la démonstration mathématique.",
        },
        {
          b: "retenir",
          t: [
            "Observation : étape 4 seule ; exploration : étapes 1, 2, 4 ; expérimentation : les quatre, avec perturbation contrôlée.",
            "Un fait scientifique doit être reproductible et intéressant ; les deux critères tirent souvent en sens inverse ; le fait important est une « anomalie stable ».",
            "Toute hypothèse suppose une théorie, donc des entités imaginaires.",
            "Sérendipité : trouver ce qu'on ne cherchait pas, mais seulement si l'esprit est préparé ; les découvertes simultanées montrent la part de l'état des idées.",
          ],
        },
      ],
    },
    {
      id: "reductionnisme",
      titre: "Réductionnisme : définitions et critiques",
      blocs: [
        {
          b: "p",
          t: "Le mot « réductionnisme » recouvre plusieurs thèses, de force très inégale, que le débat mélange souvent. Cette section les distingue, présente le modèle de la réduction de théories (Nagel), puis les critiques classiques : le rasoir d'Ockham n'est pas le réductionnisme, un réductionnisme « avide » est une mauvaise science, et l'argument de Hamburger sur les deux échelles. Le réductionnisme appliqué à l'esprit (identité psychophysique, survenance, réalisabilité multiple) est traité dans « Identité, fonctionnalisme et causalité mentale » (domaine « Philosophie de l'esprit ») et dans « Âme, corps et dualisme » : on n'y revient pas. Pour le réductionnisme en sociologie (psychologie contre émergence), voir « Individualisme et holisme, explication et compréhension, valeurs ».",
        },
        {
          b: "def",
          titre: "réductionnisme",
          t: "Dans le sens le plus général, le **réductionnisme** soutient qu'on rend compte d'un domaine complexe en le ramenant à un domaine plus simple ou plus fondamental. Chez les auteurs de notre corpus : la croyance que tous les domaines se ramènent à une explication purement scientifique, un événement historique étant expliqué en termes sociologiques et psychologiques, puis physiologiques, puis chimiques et physiques. L'événement ne serait alors « rien d'autre » qu'un schéma physique, ce qui nie les phénomènes spontanés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réductionnisme méthodologique", t: "Une *stratégie de recherche* : pour comprendre un tout, étudier ses parties et leurs interactions. Il est fécond (la biologie moléculaire en est la preuve) et personne ne le conteste sous cette forme." },
            { titre: "Réductionnisme ontologique (ou constitutif)", t: "Une thèse sur ce qui existe : les êtres complexes ne sont faits que des constituants de la physique, sans composant immatériel. Elle est presque consensuelle chez les scientifiques, et compatible avec l'émergence des propriétés." },
            { titre: "Réductionnisme théorique (ou épistémologique)", t: "Une thèse sur les théories : les lois ou concepts d'une science se déduisent de ceux d'une autre. C'est la thèse forte, la plus discutée, celle de Nagel." },
          ],
        },
        {
          b: "histoire",
          titre: "Une classification de la littérature",
          t: "Le biologiste Francisco Ayala (1974) distingue réductionnismes ontologique, méthodologique et épistémologique ; Ernst Mayr (*The Growth of Biological Thought*, 1982) sépare le réductionnisme constitutif, le réductionnisme explicatif (le tout s'explique par les parties) et le réductionnisme théorique (une théorie se réduit à une autre). La terminologie varie, mais les trois niveaux (stratégie, ontologie, théorie) se retrouvent partout.",
        },
        {
          b: "piege",
          titre: "Réduire pour étudier n'est pas croire que le réduit n'existe pas",
          t: "La nuance est capitale. Réduire un phénomène pour l'étudier est une **méthode** productive (progrès considérables en laboratoire) ; soutenir que le réduit n'est « rien d'autre » que ses parties est une **thèse**, que la méthode ne démontre pas. Le neuroscientifique qui isole un circuit n'affirme pas par là que la conscience n'est que ce circuit. Le psychologue Donald MacKay a forgé pour cette dérive le mot *nothing-buttery* (le « rien-d'autre-que-isme », 1974).",
        },
        { b: "h", t: "La réduction de Nagel" },
        {
          b: "p",
          t: "Dans *The Structure of Science* (1961), Ernest Nagel donne le modèle classique de la **réduction de théories** : une théorie T₂ est réduite à une théorie T₁ lorsque ses lois se déduisent logiquement de T₁, augmentée de **lois-ponts** (ou lois de correspondance) qui relient les termes propres de T₂ à ceux de T₁. Deux conditions : la **dérivabilité** (les lois de T₂ sont des conséquences logiques) et la **connectabilité** (les termes de T₂ absents de T₁ sont reliés à ceux de T₁ par les lois-ponts).",
        },
        {
          b: "ex",
          titre: "Thermodynamique et mécanique statistique",
          t: "L'exemple canonique : la thermodynamique des gaz est réduite à la mécanique statistique (Maxwell, Boltzmann). Le terme « température », absent de la mécanique des molécules, est relié à elle par une loi-pont : pour un gaz parfait, la température absolue est proportionnelle à l'énergie cinétique moyenne des molécules. On déduit alors la loi des gaz parfaits de la mécanique et de ce pont.",
        },
        {
          b: "piege",
          titre: "Compatibilité n'est pas réduction",
          t: "La réduction suppose une **dérivation logique**, et pas seulement que les deux théories soient compatibles. Deux théories peuvent être compatibles (aucune contradiction) sans que l'une se déduise de l'autre : la biologie est compatible avec la physique, mais en déduire la théorie de l'évolution des lois de la physique est une autre affaire.",
        },
        {
          b: "p",
          t: "Les objections majeures sont au nombre de trois. (1) **Le changement de sens** : Kuhn et Feyerabend soutiennent qu'une théorie plus ancienne et sa réductrice n'emploient pas les mêmes termes avec le même sens (la « masse » newtonienne n'est pas la masse relativiste), de sorte que la dérivation est illusoire (voir « Paradigmes, incommensurabilité et choix des théories »). (2) **La réalisabilité multiple** : Hilary Putnam et Jerry Fodor (« Special Sciences », 1974) font valoir qu'un même état de haut niveau (une monnaie, un état mental, un gène « pour » un trait) peut être réalisé par des états physiques très divers : il n'existe donc pas de loi-pont simple reliant les prédicats des deux niveaux, et les sciences spéciales gardent une autonomie (voir « Identité, fonctionnalisme et causalité mentale »). (3) **Le caractère des ponts** : s'ils sont des identités, il faut les établir indépendamment ; s'ils sont de simples corrélations, la réduction n'explique rien.",
        },
        {
          b: "p",
          t: "Dans ce chapitre, la question mentale-cérébrale est posée sous cette forme : *existe-t-il des lois-ponts entre le mental et le cérébral ?* Si la réponse est non, le mental n'est pas réduit au cérébral au sens de Nagel, même si l'on admet que tout état mental a un support cérébral. La réalisabilité multiple de Putnam est justement l'argument en faveur du non.",
        },
        {
          b: "histoire",
          titre: "Le physicalisme du Cercle de Vienne",
          t: "Le projet de réduction a une origine historique, le **Cercle de Vienne** (Schlick, Carnap, Neurath, Hahn, années 1920-1930). Carnap (« Le langage physicaliste comme langage universel de la science », 1931) soutient que tout énoncé scientifique doit pouvoir se traduire dans le langage de la physique, y compris la psychologie ; Neurath y voit l'unité de la science. Le critère de signification (un énoncé non vérifiable est dépourvu de sens) a été critiqué pour son auto-application : il n'est lui-même ni analytique ni vérifiable empiriquement (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » et « Réfutabilité, démarcation et critique de la falsification »). Oppenheim et Putnam (« L'unité de la science comme hypothèse de travail », 1958) en proposent une version modérée, en couches : particules, atomes, molécules, cellules, organismes, sociétés.",
        },
        {
          b: "piege",
          titre: "Deux « réductionnismes » à ne pas confondre",
          t: "Quine, dans « Deux dogmes de l'empirisme » (1951), appelle **réductionnisme** la thèse que chaque énoncé significatif a ses propres conséquences d'expérience (voir « Réfutabilité, démarcation et critique de la falsification »). Il s'agit d'une autre thèse, sur la confirmation des énoncés isolés. Le réductionnisme de ce chapitre porte sur les niveaux de description.",
        },
        { b: "h", t: "Réductionnisme et rasoir d'Ockham" },
        {
          b: "p",
          t: "On confond parfois le réductionnisme avec le **rasoir d'Ockham**. Ce dernier est une règle d'économie d'hypothèses : à pouvoir explicatif égal, préférer la théorie qui postule le moins d'entités (voir « Induction, abduction, confirmation et probabilité », où son origine est discutée). Le réductionnisme est autre chose : il ramène le complexe au simple, comme la photographie plane d'une statue ou la complexité biologique à la mécanique. Gregory Bateson (*La Nature et la pensée*, 1984 ; édition originale *Mind and Nature*, 1979) accepte que l'explication la plus simple soit exigible, mais en fait un défaut si on la tient pour la seule possible : il faut parfois envisager les données dans une *Gestalt* plus large.",
        },
        {
          b: "ex",
          titre: "La photographie d'une statue",
          t: "Une photographie en deux dimensions décrit fidèlement une statue de face, mais ne retient ni son volume, ni son dos. Elle est une réduction utile (on y voit le visage) et trompeuse si l'on oublie ce qu'elle perd. Le raisonnement d'Ockham, lui, ne dit rien sur la perte : il compare deux explications d'un même fait.",
        },
        { b: "h", t: "Dennett et le réductionnisme « avide »" },
        {
          b: "p",
          t: "Daniel Dennett (*Darwin's Dangerous Idea*, 1995) distingue le **bon** réductionnisme, qui explique des phénomènes par des mécanismes plus simples en gardant les niveaux intermédiaires (les « grues », *cranes*, qui construisent la complexité pas à pas), et le **réductionnisme avide** (*greedy reductionism*), qui saute les niveaux et prétend tout expliquer à partir de trop peu, ou par des « crochets célestes » (*skyhooks*) qui dispensent de l'explication. Une version courante, mais douteuse, de cette idée dit que Dennett aurait montré qu'un réductionnisme total est *possible* mais serait de la « mauvaise science ». Il vaut mieux s'en tenir à sa distinction.",
        },
        {
          b: "p",
          t: "Une objection complémentaire est avancée par certains auteurs : analyser, c'est détruire de l'information. Un système auto-référencé (organisation fractale, systèmes chimiques auto-évolutifs) contient plus d'information que les descriptions de ses parties, car l'observateur doit échantillonner, et la théorie de l'information mesure cette perte. L'idée est discutable et peu sourcée dans les textes dont on dispose ; on la retient seulement comme thèse à examiner : *la description par parties est-elle toujours une compression sans perte ?* Pour un système quelconque, non (voir plus bas l'émergence et les systèmes dynamiques).",
        },
        { b: "h", t: "L'argument des deux échelles (Hamburger)" },
        {
          b: "p",
          t: "Jean Hamburger (1909-1992), médecin, pionnier de la greffe rénale en France, expose dans la préface du recueil de 1986 un argument sur la médecine et la biologie. Il part d'un exemple : le **rejet de greffe**. Il s'explique par des molécules de surface du greffon que le système immunitaire du receveur reconnaît comme étrangères. Mais le système ainsi déclenché est si complexe qu'on ne peut pas prédire le sort d'un greffon à partir de la seule connaissance de ces molécules. Même chose pour les atomes : ils ne prédisent ni une avalanche ni une éruption, alors qu'on est sûr que montagne et volcan sont faits d'atomes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On explique les phénomènes macroscopiques par les phénomènes moléculaires.",
            "En pratique, cela ne permet pas la prévision (greffe, avalanche).",
            "On admet que le niveau moléculaire explique *totalement* le niveau macroscopique par pétition de principe, jamais par démonstration.",
            "Donc il existe une « césure de fait » entre l'infiniment petit et l'échelle humaine, même pour qui est déterministe.",
          ],
        },
        {
          b: "rem",
          titre: "Évaluation",
          t: "L'argument est fort contre un réductionnisme *prédictif* : l'explication en principe n'est pas la prévision en pratique. Mais il ne touche pas le réductionnisme *ontologique* (tout est fait d'atomes), que Hamburger admet. Et la prémisse 3 est discutable : le réductionniste présente moins une thèse démontrée qu'un **programme de recherche** (voir « Progrès, vérisimilitude et démonstration dialectique » sur les programmes), que les succès passés soutiennent. Hamburger rejoint ainsi Philip Anderson (« More Is Different », *Science*, 1972) : à chaque niveau d'organisation apparaissent des lois qui ne se lisent pas dans celles du niveau inférieur, sans pour autant contredire celles-ci.",
        },
        {
          b: "retenir",
          t: [
            "Trois réductionnismes : méthodologique (stratégie), ontologique (constitution), théorique (dérivation entre théories).",
            "Nagel : T₂ est réduite à T₁ si ses lois se déduisent de T₁ plus des lois-ponts ; compatibilité ne suffit pas.",
            "Objections : changement de sens (Kuhn, Feyerabend), réalisabilité multiple (Putnam, Fodor), statut des ponts.",
            "Réductionnisme et rasoir d'Ockham sont deux choses ; Dennett distingue le bon réductionnisme du réductionnisme avide.",
            "Hamburger : l'explication en principe n'est pas la prévision en pratique (greffe, avalanche).",
          ],
        },
      ],
    },
    {
      id: "neurosciences",
      titre: "Neurosciences cognitives : modularité, localisme, niveaux d'analyse",
      blocs: [
        {
          b: "p",
          t: "Les neurosciences cognitives rapprochent deux disciplines qui ne parlent pas le même langage : les sciences cognitives, qui décrivent des calculs sur des représentations, et les neurosciences, qui décrivent des relations causales entre objets matériels. Cette section examine ce qui est en jeu quand on fait passer l'une dans l'autre. Elle suit une réflexion critique du neurophysiologue Jean Vion-Dury (« Entre mécanisation et incarnation », *Revue de neuropsychologie*, 2007). Les notions de base (modules de Fodor, trois sens de « modulaire », double dissociation, niveaux de Marr, connexionnisme) sont déjà exposées dans « Cognitivisme, calcul et langage de la pensée » (domaine « Philosophie de l'esprit ») : on ne les redit pas, on les met à l'épreuve ici. Pour le cerveau-ordinateur, le dynamicisme et les approches incarnées, voir « Neurosciences cognitives et alternatives au cognitivisme ».",
        },
        { b: "h", t: "Les niveaux d'analyse : un lien causal entre niveaux n'est pas acquis" },
        {
          b: "p",
          t: "Quand on cherche un « support cérébral » à une théorie cognitive, on passe d'un niveau de description (calculs sur des représentations) à un autre (relations causales entre objets matériels). Ce passage n'est pas licite d'office. Le mot « traitement » le montre : en neurosciences, il désigne une causalité matérielle (un signal modifie un autre) ; en sciences cognitives, un calcul sur des symboles (Michel Imbert, 1992). Dire que tel calcul est « implémenté » dans telle région suppose une correspondance entre les deux niveaux, qu'il faut établir.",
        },
        {
          b: "piege",
          titre: "Corrélation entre niveaux n'est pas causalité entre niveaux",
          t: "Constater qu'une région s'active quand on réalise un calcul ne démontre pas que la région *effectue* ce calcul. C'est le problème des niveaux d'explication et de la réduction (voir la section précédente), et non une simple question technique : il faut des lois-ponts, ou à défaut une théorie qui dise pourquoi telle structure réalise telle fonction.",
        },
        { b: "h", t: "Deux postulats « massivement adoptés »" },
        {
          b: "cartes",
          items: [
            { titre: "Le cerveau, machine à traiter l'information", t: "Les neurosciences cognitives le décrivent comme un ensemble de réseaux de neurones cellulaires distribués, qui traitent de l'information." },
            { titre: "Le cerveau modulaire", t: "Il serait composé de modules spécialisés, chacun localisé dans une région. Ce sont des lieux communs que tous les chercheurs ne partagent pas." },
          ],
        },
        {
          b: "def",
          titre: "fonctions d'un modèle",
          t: "Un modèle a une **fonction heuristique** (il aide à concevoir des expériences) et une **fonction communicationnelle** (il fournit un langage commun aux chercheurs). Ni l'une ni l'autre ne garantit sa vérité. Le **piège** du jeune chercheur est de prendre le modèle « au premier degré », comme une description littérale du cerveau. Pour le statut général des modèles, voir « Modèles, technologie, sciences de l'ingénieur et objectivité ».",
        },
        {
          b: "histoire",
          titre: "Le cerveau-machine : de Kepler à La Mettrie",
          t: [
            "Le thème de la mécanisation a une longue histoire. Kepler (*Ad Vitellionem paralipomena*, 1604) établit que l'image se forme, inversée, sur la rétine ; Descartes, dans *La Dioptrique* (1637), décrit l'œil comme un instrument optique et propose l'expérience d'un œil de bœuf (ou de mort) dont on retire le fond pour voir l'image se former. Christoph Scheiner l'a vérifiée sur des yeux d'animaux (1625).",
            "Selon Chevalley, dont l'article reprend la thèse, cette **géométrisation de la vision** fait de l'homme un spectateur muni d'un appareil optique, face à des images, dans un monde-théâtre réglé par les mathématiques : d'où le **représentationnalisme**, l'idée que nous ne connaissons que des représentations. L'œil comme caméra en est la métaphore. Le mécanisme se radicalise avec l'animal-machine de Descartes (*Traité de l'homme*) puis avec *L'Homme machine* de La Mettrie (1747). La critique contemporaine du « cerveau-ordinateur » est la version moderne de ce débat.",
          ],
        },
        {
          b: "p",
          t: "L'auteur ajoute un constat de sociologie des sciences : peu de chercheurs et de médecins interrogent les fondements philosophiques de leur discipline, ce qui enferme les recherches sous un même éclairage paradigmatique ; les impasses finiront par provoquer une prise de conscience. C'est une application de Kuhn (science normale, anomalies, crise ; voir « Paradigmes, incommensurabilité et choix des théories ») et de Fleck (« style de pensée »). Elle reste une opinion d'auteur : ce qu'on ne sait pas, c'est si les impasses en question sont réelles.",
        },
        { b: "h", t: "Modularité et localisme : deux hypothèses distinctes" },
        {
          b: "def",
          titre: "modularité (hypothèse fonctionnelle)",
          t: "L'esprit se décompose en systèmes fonctionnels relativement indépendants, chacun exerçant une fonction de traitement. C'est une thèse sur l'**organisation du calcul**. Voir « Cognitivisme, calcul et langage de la pensée ».",
        },
        {
          b: "def",
          titre: "localisme (hypothèse anatomique)",
          t: "Chaque fonction a un siège précis dans le cerveau. Le **localisme** est une thèse sur la **répartition spatiale** des fonctions. On peut être modulariste sans être localiste (des modules répartis sur tout le cortex) ; on ne peut guère être localiste sans une certaine modularité.",
        },
        {
          b: "histoire",
          titre: "De la phrénologie à l'imagerie",
          t: [
            "Franz Joseph Gall (1758-1828) soutient que les facultés (bienveillance, mémoire des mots, etc.) siègent dans des zones du cerveau dont la taille se lirait sur le crâne : c'est la **phrénologie**, discréditée au XIXe siècle. Pierre Flourens (1824), par des ablations chez l'animal, réfute un siège précis pour les fonctions supérieures. Mais les cas cliniques de Paul Broca (1861, le patient surnommé « Tan », lésion de la région frontale gauche) et de Carl Wernicke (1874) redonnent crédit à une localisation du langage. Karl Lashley (1929, puis « À la recherche de l'engramme », 1950) en tire l'idée opposée, de l'« équipotentialité » et de l'« action de masse » : la mémoire ne siège pas en un lieu.",
            "L'imagerie fonctionnelle (caméra à positons, puis IRM fonctionnelle) rouvre la question à partir des années 1980-1990. William Uttal (*The New Phrenology*, 2001) soutient que le localisme moderne est un avatar de la phrénologie, d'où son titre.",
          ],
        },
        {
          b: "piege",
          titre: "« La zone s'allume, donc elle contient la fonction »",
          t: "Dans le langage quotidien des chercheurs en IRMf, « allumer » remplace volontiers « activer », ce qui trahit une conception implicite d'un circuit électrique à interrupteurs. Mais une zone activée pendant une tâche n'est pas la seule zone qui contribue à la tâche, et l'activation d'une zone n'établit pas qu'elle soit nécessaire. Ce raisonnement a une forme logique : *la zone est active pendant la tâche, donc la tâche passe par cette zone* ; on le complète d'une **inférence inverse** (*la zone est active, donc le processus P est en cours*), dont Russell Poldrack (2006) a montré la faiblesse quand la zone intervient dans beaucoup de tâches différentes.",
        },
        { b: "h", t: "Les critiques du « localisme modulaire »" },
        {
          b: "p",
          t: "Vion-Dury énumère une série de critiques. Les voici avec, pour chacune, ce qu'un défenseur pourrait répondre (équité).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. Fodor contre la modularité massive",
              t: "Si l'esprit n'est pas massivement modulaire (Fodor), le transfert de la modularité à l'organe cérébral n'a plus de raison d'être. Dans les tâches « écologiques » (naturelles, complexes), de très vastes zones sont activées. *Réponse :* Fodor (1983) n'a jamais soutenu la modularité massive : ses modules sont des systèmes périphériques (perception, langage), les systèmes centraux ne l'étant pas ; le localisme prudent est donc compatible avec lui.",
            },
            {
              titre: "2. Les limites de l'IRMf",
              t: "(a) **Seuil de détection** : l'IRMf « ne voit que les sommets des montagnes », ni les collines ni les plaines, et conclut à tort que les plaines n'existent pas ; (b) les processus **inhibiteurs** ne sont pas détectés ; (c) le lien entre **débit sanguin** et activité neuronale est incertain, notamment dans sa dynamique. *Réponse :* les méthodes plus récentes (analyse multivariée de motifs, Haxby, 2001) n'utilisent pas un seuil binaire.",
            },
            {
              titre: "3. Des cortex multimodaux",
              t: "Tous les cortex sensoriels sont en fait multimodaux (Ghazanfar et Schroeder, 2006) ; les opérations corticales sont multisensorielles ; il faut abandonner l'idée de modules visuels indépendants de l'audition ou de l'action motrice. De même, le cortex moteur est sensori-moteur.",
            },
            {
              titre: "4. Des réseaux à grande échelle",
              t: "Les méta-analyses d'IRMf sur le langage (Vigneau et al., 2006) montrent des réseaux à large échelle, non des modules, ce qui va contre la modularité du langage de Chomsky. *Réponse :* des réseaux étendus peuvent être composés de sous-régions spécialisées ; la spécialisation locale (par exemple pour les visages, Kanwisher, 1997) reste débattue.",
            },
            {
              titre: "5. Contradiction interne",
              t: "Le localisme affirme des fonctions précisément localisées, alors que le paradigme cognitif décrit des réseaux massivement parallèles, très connectés, voire diffus (connexionnisme).",
            },
            {
              titre: "6. Les dissociations",
              t: "L'inférence qui va des déficits pathologiques aux structures psychologiques sous-jacentes (méthode anatomoclinique) n'est valide que si la modularité l'est. Présenter les troubles seulement comme des déficits fait aussi ignorer les compensations (Goldstein, voir la section suivante).",
            },
          ],
        },
        {
          b: "rem",
          titre: "Une critique datée de 2007",
          t: "Depuis, la connectomique (cartographie des connexions) et l'étude de l'activité du cerveau « au repos » ont fait des réseaux un thème central, et les critiques 2 et 4 sont devenues des évidences en partie intégrées. Les critiques restent utiles comme exercice de méthode : elles montrent comment une technologie (l'imagerie) peut orienter la théorie.",
        },
        {
          b: "p",
          t: "Une anecdote méthodologique illustre le risque statistique de l'imagerie : en 2009, Craig Bennett et ses collègues ont placé un saumon mort dans un scanner, lui ont montré des images, et ont observé des « activations » dans son cerveau, faute de correction des comparaisons multiples. Cela n'invalide pas l'IRMf, mais rappelle que des milliers de mesures simultanées produisent des faux positifs si l'on ne corrige pas le seuil.",
        },
        { b: "h", t: "La logique de l'inférence par dissociation" },
        {
          b: "p",
          t: "La méthode des dissociations (voir « Cognitivisme, calcul et langage de la pensée » pour sa définition et pour la réponse de Plaut, 1995, selon qui un réseau non modulaire lésé peut produire des doubles dissociations) repose sur un raisonnement dont la forme est instructive. Reconstruction de la critique de Vion-Dury, avec la lettre $p$ : « les fonctions sont portées par des systèmes indépendants » ; $q$ : « une lésion peut abolir l'une sans toucher l'autre ».",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Valide (modus tollens). Si les systèmes sont indépendants, une lésion peut en abolir un seul. Or on observe que les lésions emportent toujours les deux : les systèmes ne sont pas indépendants.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Invalide (affirmation du conséquent). Que l'on observe une double dissociation ne prouve pas l'indépendance des systèmes, car d'autres architectures (réseaux distribués) peuvent produire le même effet. C'est la faille que l'argument de Plaut exploite. Voir « Arguments valides et sophismes formels » de la logique « Logique propositionnelle ».",
        },
        {
          b: "p",
          t: "Dans la version de l'article, la forme est : (P1) la méthode des dissociations suppose des systèmes indépendants ; (P2) si la modularité est fausse, les dissociations ne prouvent pas ces systèmes ; donc la neuropsychologie risque d'être mal fondée. C'est un raisonnement conditionnel dont la prémisse décisive est (P1) : une fois acceptée l'implication « méthode valide *seulement si* modularité vraie », la conclusion suit de la négation de la modularité, non de son affirmation.",
        },
        { b: "h", t: "L'objection d'Uttal et la Grande Ourse" },
        {
          b: "p",
          t: "Uttal (2001) note qu'il n'y a jamais eu d'accord sur les composants de l'activité mentale (attention, mémoire de travail…), ajoutés *ad hoc* selon les méthodes et les théories ; la localisation est admise pour les fonctions sensori-motrices, pas pour les processus de haut niveau. Il compare ces composants à la Grande Ourse : une figure de convention tracée entre des étoiles. Son exposé détaillé est dans « Cognitivisme, calcul et langage de la pensée » ; on ne retient ici que l'objection à lui faire, qui touche la philosophie des sciences.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les fonctions cognitives (attention, mémoire de travail…) ne sont pas observées : elles sont postulées.",
            "Elles changent avec les méthodes et les théories.",
            "Donc ce sont peut-être des artéfacts, comme la Grande Ourse.",
          ],
        },
        {
          b: "p",
          t: "*Objection.* Une classification conventionnelle peut être utile et cartographier des régularités réelles. Il faut distinguer le **naturel** du **conventionnel** : la Grande Ourse est arbitraire, mais le découpage du ciel en constellations est utilisable pour s'orienter parce qu'il se fonde sur des positions réelles. De même, un concept comme « mémoire de travail » peut être une convention de classement *et* désigner une régularité (par exemple une limite de capacité). La question, qui relève de la métaphysique des genres naturels, est de savoir si ces régularités sont des *genres naturels* ou des artefacts de l'expérimentation.",
        },
        { b: "h", t: "Le matérialisme promissoire" },
        {
          b: "p",
          t: "Une attitude fréquente consiste à minimiser la subjectivité dans les expériences, ou à espérer que le progrès des neurosciences la fera disparaître. Popper et Eccles (*The Self and Its Brain*, 1977) ont appelé cela le **matérialisme promissoire** : la promesse d'une solution future, payable plus tard. L'argument « la science future expliquera tout » est un acte de foi, non un argument, tant qu'on n'indique pas à quoi ressemblerait l'explication.",
        },
        {
          b: "rem",
          titre: "La meilleure défense de la promesse",
          t: "Paul Churchland (*Matter and Consciousness*, 1984) donne un argument d'induction : les phénomènes que l'on croyait irréductibles (la vie, avec le vitalisme du XIXe siècle) ont fini par recevoir une explication physico-chimique. Pourquoi l'esprit ferait-il exception ? La réponse des sceptiques est que la vie a reçu des explications de *fonctions* (reproduction, métabolisme), alors que la conscience soulève un problème d'une autre nature : celui de l'expérience vécue (voir « Conscience, qualia et phénoménologie »). L'induction est ici discutable, mais elle n'est pas sans force.",
        },
        { b: "h", t: "Alternatives : dynamique, quantique, et le moment kuhnien" },
        {
          b: "p",
          t: "L'auteur évoque deux directions qui s'écartent du schéma « modules et calcul ». La première est celle des **systèmes dynamiques non linéaires** (Port et Van Gelder, *Mind as Motion*, 1995) : l'esprit serait un système évoluant dans le temps, non un calculateur de symboles (voir la section sur les systèmes, plus bas, et « Neurosciences cognitives et alternatives au cognitivisme »). La seconde est la **mécanique quantique** : l'auteur la relie à quatre difficultés qui la distinguent de la physique classique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Structure discontinue", t: "Les grandeurs prennent des valeurs discrètes (**quantification**, Planck, 1900)." },
            { titre: "(b) Dualité onde-corpuscule", t: "Un électron se comporte tantôt en onde, tantôt en corpuscule (de Broglie, 1924)." },
            { titre: "(c) Incertitude", t: "Position et impulsion ne sont pas simultanément précises (Heisenberg, 1927). Cela dit qu'on ne peut les fixer toutes deux avec une précision arbitraire, non qu'une particule n'a « aucune position »." },
            { titre: "(d) Interdépendance avec le dispositif", t: "Le résultat de la mesure dépend du dispositif : c'est le **problème de la mesure** (Bohr, von Neumann)." },
          ],
        },
        {
          b: "p",
          t: "Les hypothèses quantiques sur la conscience (Penrose, Hameroff) sont examinées dans « Neurosciences cognitives et alternatives au cognitivisme » ; elles restent minoritaires et très contestées. Le raisonnement final de l'article est kuhnien : si les modèles cognitivistes réussissent sur certains plans (intelligence artificielle, neuroprothèses, imagerie) mais échouent pour la conscience, cette *anomalie persistante* peut mener à une crise, puis à une révolution conceptuelle (neurophénoménologie, quantique, co-productivité). On peut en faire un exercice du vocabulaire de Kuhn : anomalie, crise, changement de paradigme. L'argument n'est toutefois qu'une analogie ; il ne montre pas qu'une crise soit en cours.",
        },
        {
          b: "p",
          t: "Enfin, un test de falsifiabilité (Popper, voir « Réfutabilité, démarcation et critique de la falsification ») : une hypothèse cognitiviste valide ne doit pas être fragilisée par la pathologie. On peut donc demander quelle observation clinique falsifierait la modularité : par exemple des lésions localisées produisant systématiquement des déficits *corrélés* de fonctions censées être indépendantes, ou le rétablissement d'une fonction après destruction de son prétendu module (voir la section suivante pour les compensations).",
        },
        {
          b: "retenir",
          t: [
            "Un lien causal entre niveaux de description (calcul / matière) n'est pas acquis d'avance.",
            "Modularité = hypothèse fonctionnelle ; localisme = hypothèse anatomique ; une zone activée n'est pas la seule à contribuer à la tâche.",
            "Critiques de l'IRMf : seuil de détection, inhibition, lien vasculaire, cortex multimodaux, réseaux étendus ; chaque critique a des réponses.",
            "Dissociation : l'inférence vers les modules est valide seulement si la modularité l'est ; le modus tollens est valide, l'affirmation du conséquent ne l'est pas.",
            "Le matérialisme promissoire est un pari, non un argument.",
          ],
        },
      ],
    },
    {
      id: "biologie-medecine-subjectivite",
      titre: "Biologie, médecine et subjectivité",
      blocs: [
        {
          b: "p",
          t: "La médecine et la biologie sont les terrains où le réductionnisme est à la fois le plus fécond et le plus contesté. On y rencontre trois questions : la place de l'expérience vécue du sujet dans la science (première, deuxième et troisième personne) ; ce que la clinique enseigne sur l'organisme (Goldstein) ; et, du côté de la biologie évolutive, ce que la philosophie apporte à la discussion des niveaux (unités de sélection, arbre de vie). Pour l'esprit, la conscience et les qualia, voir « Conscience, qualia et phénoménologie ».",
        },
        { b: "h", t: "Première, deuxième, troisième personne" },
        {
          b: "def",
          titre: "les trois personnes d'une approche",
          t: [
            "**Première personne** : l'expérience telle qu'elle est vécue et rapportée par le sujet (« je vois une tache rouge »).",
            "**Deuxième personne** : l'intersubjectivité, le dialogue entre un sujet et un interlocuteur (le patient et le médecin).",
            "**Troisième personne** : l'observation extérieure et la mesure, qui est la position de la science classique issue de la physique expérimentale : le laboratoire comme isolat, l'objet en soi, l'expérimentateur neutre.",
          ],
        },
        {
          b: "p",
          t: "L'auteur de la réflexion sur les neurosciences cognitives (Vion-Dury) soutient que la position à la troisième personne est « intenable » : la variabilité des résultats en comportement ou en IRMf s'explique souvent par la manière dont le sujet a vécu l'expérience. Francisco Varela en tire la **neurophénoménologie** (1996) : relier systématiquement des données objectives de neurosciences et des comptes rendus à la première personne rigoureusement recueillis (*The View from Within*, Varela et Shear, 1999).",
        },
        {
          b: "rem",
          titre: "L'objection et la meilleure réponse",
          t: "*Objection :* la variabilité peut s'expliquer à la troisième personne, par un état attentionnel mesurable (diamètre pupillaire, rythmes cérébraux), sans faire appel au vécu. *Réponse possible :* même mesuré, l'état attentionnel est choisi par l'expérimentateur parce qu'il importe pour le sujet ; et le compte rendu verbal reste la mesure la plus directe de l'expérience. Daniel Dennett propose une voie moyenne, l'**hétérophénoménologie** (*Consciousness Explained*, 1991) : traiter les comptes rendus du sujet comme des données *sur* ce qu'il croit vivre, sans leur accorder d'autorité sur la nature de son expérience. Ni première personne ni troisième seule : une troisième personne qui prend la première au sérieux comme document.",
        },
        {
          b: "ex",
          titre: "Classer une donnée",
          t: "« Le patient dit qu'il voit une tache rouge » est une donnée à la **première personne** (rapport d'expérience). « Le scanner montre une activation dans l'aire visuelle pendant la présentation du rouge » est une donnée à la **troisième personne**. Dans les deux cas, c'est le chercheur qui la recueille, mais seule la première est un rapport du sujet sur ce qu'il vit.",
        },
        { b: "h", t: "Goldstein : l'organisme réagit comme un tout" },
        {
          b: "p",
          t: "Kurt Goldstein (1878-1965), neurologue, publie *La structure de l'organisme* (*Der Aufbau des Organismus*, 1934 ; traduit en anglais sous le titre *The Organism*, 1939). Sa thèse : l'organisme réagit à une lésion en se **réorganisant comme un tout** ; un symptôme exprime cette réorganisation, non seulement un déficit. Étudiant avec Adhémar Gelb le patient Schneider (blessé de guerre), il montre que le malade a perdu certaines capacités abstraites et en a développé d'autres pour compenser. Conséquence méthodologique : l'analyse de fonctions isolées néglige les compensations du système nerveux.",
        },
        {
          b: "p",
          t: "Le **diagnostic neurologique objectiviste** met ainsi en exergue le manque (la lésion) et ignore les compensations et le vécu du patient. Georges Canguilhem (*Le normal et le pathologique*, 1943, augmenté en 1966) reprend Goldstein : la maladie n'est pas un simple écart statistique, c'est une *autre norme de vie*, un mode d'être de l'organisme réorganisé. La méthode des dissociations, qui lit les symptômes comme la perte d'un module, a donc sa limite : elle voit le déficit, pas la réorganisation.",
        },
        {
          b: "def",
          titre: "les quatre plans (Ploton, 2008) et le délestage",
          t: "Pour comprendre les patients atteints de maladie d'Alzheimer, dont les capacités fluctuent (des modules qui semblaient altérés refonctionnent par moments, comme le langage retrouvé avant la mort), Louis Ploton propose de distinguer quatre plans de l'appareil psychique, sans hiérarchie entre eux : le plan **cognitif** (opérations logiques, neuropsychologie), le plan **subjectif** (associations, fantasmes, estime de soi, psychodynamique), le plan **affectif** (attachement, plaisir, motivation, étude éthologique), le plan **psychobiologique** (grands équilibres biologiques, psychosomatique). Il parle de **délestage** quand l'appareil cognitif est altéré (provisoirement ou non) et qu'un autre plan, par exemple l'affectif, prend en charge des fonctions vitales. Goldstein décrivait déjà cette compensation et la **réaction de catastrophe** : l'effondrement du patient devant une tâche qu'il ne peut accomplir.",
        },
        {
          b: "piege",
          titre: "Un modèle, pas un résultat",
          t: "Les quatre plans sont un **modèle clinique**, commode pour penser, non une découverte neurologique. Le mérite de ce modèle est d'insister sur les interactions entre plans et de relier la psychologie à sa contrepartie biologique ; sa pertinence dépend de la formation de qui l'emploie, et il n'est pas établi en neuroscience. Voir ci-dessus la fonction heuristique des modèles.",
        },
        { b: "h", t: "Neurosciences cognitives et clinique : nosologie et imagerie" },
        {
          b: "p",
          t: "Les concepts des neurosciences cognitives passent à la clinique par la neuropsychologie, la neurologie et la psychiatrie. On y observe une « organicisation » des pathologies : en psychiatrie, certains cherchent dans l'imagerie des bases plus rigoureuses pour une **nosologie** (classification des maladies) jugée instable, et pour une thérapeutique restée empirique. L'instabilité est réelle : le *DSM* de l'Association américaine de psychiatrie a changé de logique (le DSM-III de 1980 abandonne les causes supposées pour des critères descriptifs ; le DSM-5 date de 2013), et l'Institut américain de santé mentale a lancé, à partir de 2009, les *Research Domain Criteria* (RDoC), qui veulent classer les troubles par dimensions de fonctionnement plutôt que par catégories. On y retrouve les questions de la section précédente : les « fonctions » retenues sont-elles des genres naturels ?",
        },
        {
          b: "p",
          t: "Dans la pratique, tout médecin a connu ces moments où la subjectivité du patient (et celle du médecin) s'invite dans la démarche diagnostique ou thérapeutique : douleur chronique, démences, maladies incurables où le but n'est plus de guérir mais d'aider à mieux vivre. La clinique questionne ainsi le postulat objectiviste : elle traite un dysfonctionnement non d'un système cognitif mais d'une personne.",
        },
        { b: "h", t: "Unités de sélection : à quel niveau agit la sélection naturelle ?" },
        {
          b: "p",
          t: "La philosophie de la biologie fournit un cas d'école de la question des niveaux. La sélection naturelle agit-elle sur des gènes, des organismes, des groupes, des espèces ? Cette question, dite des **unités de sélection**, est à la fois empirique et conceptuelle : elle porte sur ce que *veut dire* « sélectionner ». Un tel travail de clarification est un exemple de ce que la philosophie apporte à la biologie (voir « Science et philosophie : querelle, autonomisation, apports »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le groupe", t: "Vero Copner Wynne-Edwards (*Animal Dispersion in Relation to Social Behaviour*, 1962) explique par la sélection de groupe des comportements qui réduisent la reproduction individuelle au profit du groupe. George Williams (*Adaptation and Natural Selection*, 1966) lui oppose un critère de parcimonie : n'invoquer un niveau supérieur que si l'individu ne suffit pas." },
            { titre: "L'individu et les apparentés", t: "William Hamilton (1964) montre qu'un comportement altruiste peut être sélectionné s'il favorise des apparentés porteurs des mêmes gènes (*inclusive fitness*) : l'altruisme apparent est ramené à un calcul de gènes, sans groupe." },
            { titre: "Le gène", t: "Richard Dawkins (*Le gène égoïste*, 1976) pousse la vue du gène : les organismes sont des « véhicules » de **réplicateurs**. David Hull (1980) généralise en distinguant les **réplicateurs** (qui transmettent leur structure) et les **interacteurs** (qui interagissent avec l'environnement de sorte que la réplication soit différentielle)." },
            { titre: "Plusieurs niveaux", t: "Richard Lewontin (« The Units of Selection », 1970) énonce trois conditions pour qu'un niveau soit sélectionné (variation, fitness différente, héritabilité). Elliott Sober et David Sloan Wilson (*Unto Others*, 1998) défendent la sélection **multiniveaux** ; Stephen Jay Gould (*The Structure of Evolutionary Theory*, 2002) une hiérarchie incluant les espèces ; Samir Okasha (*Evolution and the Levels of Selection*, 2006) clarifie le débat." },
          ],
        },
        {
          b: "p",
          t: "Le lien avec le réductionnisme est direct. La vue centrée sur le gène est une stratégie réductionniste : elle ramène des phénomènes d'organisme ou de groupe à des gènes. Ses critiques (Ernst Mayr dénonçait dès 1959 une « génétique de sac de haricots », *beanbag genetics*) rappellent qu'un gène n'a d'effet que dans un contexte génétique et cellulaire, et que la fitness est une propriété d'organismes en milieu. Le débat n'est pas tranché ; il montre que le choix d'un niveau est autant une décision conceptuelle qu'un résultat.",
        },
        {
          b: "piege",
          titre: "« Il y a un gène pour… »",
          t: "Dire qu'un gène « code pour » un comportement ou un trait complexe est un raccourci : le trait résulte d'un réseau de gènes en interaction avec le milieu. L'expression est acceptable comme abréviation statistique (« la variation de ce gène est associée à une variation du trait ») et fausse comme thèse de causalité unique.",
        },
        { b: "h", t: "L'arbre de vie, un fait ou un modèle ?" },
        {
          b: "p",
          t: "L'image de l'**arbre de vie** vient de Darwin : le seul schéma de *L'Origine des espèces* (1859) est un arbre de descendance. Ernst Haeckel (1866) en popularise la figure. Une question de philosophie de la biologie est de savoir quelle valeur lui accorder : c'est une *hypothèse* de classification par descendance, révisable.",
        },
        {
          b: "liste",
          items: [
            "Carl Woese et George Fox (1977) découvrent, à partir de l'ARN ribosomique, un groupe du vivant inattendu, les archées (alors appelées archéobactéries) ; Woese, Kandler et Wheelis (1990) proposent trois domaines (bactéries, archées, eucaryotes) au lieu des deux (procaryotes, eucaryotes) : un résultat moléculaire renverse une classification fondée sur la morphologie.",
            "Lynn Margulis (1967) soutient que les mitochondries et les chloroplastes proviennent de bactéries intégrées dans une cellule hôte (**endosymbiose**) : la descendance inclut des fusions de lignées.",
            "Ford Doolittle (1999) et d'autres soulignent le **transfert horizontal de gènes** (surtout chez les bactéries) : des gènes passent d'une lignée à une autre, ce qui fait de l'« arbre » un réseau, au moins à la base du vivant.",
          ],
        },
        {
          b: "p",
          t: "On peut en tirer deux leçons. D'une part, la classification est une *expérience* au sens de Danchin (exploration, classement, mesure) : elle est testée par de nouveaux caractères. D'autre part, un modèle qui convient pour les animaux et les plantes (descendance verticale) n'est pas forcément le bon pour tout le vivant : le même mot, « arbre », recouvre une métaphore, un modèle et une hypothèse. Ce « réexamen » est un exemple de réflexion philosophique sur les concepts de la biologie (espèce, lignée, individu).",
        },
        {
          b: "def",
          titre: "homologie et analogie",
          t: "Richard Owen (1843) distingue deux relations entre organes. L'**homologie** : même organe sous des formes et des fonctions variées (le bras humain, l'aile de la chauve-souris, la nageoire de la baleine ont une même structure osseuse). L'**analogie** : même fonction chez des organes d'origine différente (l'aile de l'oiseau et celle de l'insecte). Darwin donne à l'homologie une explication : l'ascendance commune. Les ressemblances par analogie, dues à l'évolution convergente, sont dites **homoplasies**. Au sens large, deux choses sont homologues quand elles occupent la même place dans deux systèmes de relations.",
        },
        {
          b: "piege",
          titre: "Ne pas inverser les deux mots",
          t: "Certains lexiques appellent « homologue » ce qui a mêmes propriétés ou fonctions malgré une constitution différente : c'est exactement la définition de l'**analogie** en biologie. Retiens : *homologie = même origine ; analogie = même fonction*. Pour l'homomorphisme et l'isomorphisme (autre emploi mathématique), voir la section sur le lexique.",
        },
        {
          b: "retenir",
          t: [
            "Trois personnes : vécu (1re), dialogue (2e), mesure externe (3e) ; l'hétérophénoménologie de Dennett traite les rapports du sujet comme des données.",
            "Goldstein : un symptôme exprime la réorganisation de l'organisme, non seulement un déficit ; la neuropsychologie par déficits en voit une partie.",
            "Unités de sélection : gène, organisme, groupe, espèce ; le choix du niveau est conceptuel autant qu'empirique ; la vue centrée sur le gène est une stratégie réductionniste.",
            "Arbre de vie : hypothèse de descendance, révisée par l'ARN, l'endosymbiose et le transfert horizontal ; homologie = même origine, analogie = même fonction.",
          ],
        },
      ],
    },
    {
      id: "systemes-cybernetique-emergence",
      titre: "Systèmes, cybernétique, émergence",
      blocs: [
        {
          b: "p",
          t: "Face au réductionnisme, la pensée des systèmes soutient qu'on ne comprend pas un tout organisé en le découpant : il faut étudier les relations. Cette section présente la systémique et la cybernétique, la rétroaction, l'émergence, puis quelques notions de dynamique (chaos, hystérésis, processus stochastique) souvent invoquées dans ce débat. L'histoire de la première cybernétique (1943-1953) est dans « Histoire et disciplines des sciences cognitives » : on ne la redit pas.",
        },
        {
          b: "def",
          titre: "système",
          t: "Un **système** est un ensemble d'éléments en interaction, organisé de sorte que le tout ait des propriétés ou des fonctions que n'ont pas les éléments pris à part. On distingue le système **isolé** (aucun échange avec l'extérieur), **fermé** (échange d'énergie seulement) et **ouvert** (échange de matière et d'énergie, comme tout être vivant).",
        },
        {
          b: "histoire",
          titre: "Bertalanffy et Bogdanov",
          t: "Ludwig von Bertalanffy (1901-1972), biologiste, formule dès les années 1930-1940 une « théorie générale des systèmes », rassemblée dans *General System Theory* (1968) : l'organisme est un système ouvert en équilibre dynamique (*Fliessgleichgewicht*). Il a un précurseur russe, Alexandre Bogdanov (1873-1928), dont la *Tektologiya* (publiée par parties, vers 1913-1917) est une science générale de l'organisation. La **systémique** (Bertalanffy, puis Edgar Morin) étudie les systèmes comme touts organisés ; ne pas la confondre avec la **systématique**, qui est la science de la classification (biologie).",
        },
        {
          b: "piege",
          titre: "« Tectologie » : deux sens",
          t: "Chez Bogdanov, la tectologie est la science générale de l'organisation. Un lexique d'auteur (voir la dernière section) emploie le même mot pour la stratification de l'être humain sur trois niveaux (somatique, psychique, spirituel) : c'est un sens propre à cet auteur, à ne pas attribuer à Bogdanov.",
        },
        { b: "h", t: "Cybernétique et rétroaction" },
        {
          b: "def",
          titre: "cybernétique",
          t: "La **cybernétique** est la science des mécanismes de régulation, naturels ou artificiels. Norbert Wiener la nomme en 1948 (*Cybernetics: or Control and Communication in the Animal and the Machine*) d'après le grec *kubernêtikê*, l'art du pilote, que Platon emploie déjà ; Ampère l'avait proposé en 1834 pour l'art de gouverner. Elle étudie la finalité, les moyens, et la mesure de l'écart entre l'effet attendu et l'effet obtenu, d'où le contrôle par autorégulation.",
        },
        {
          b: "def",
          titre: "rétroaction (feedback)",
          t: "Une **rétroaction** est une action qui tient compte du résultat des réactions antérieures : une boucle. Elle est **négative** quand elle réduit l'écart à une consigne (le thermostat compare la température mesurée à la consigne et allume ou éteint le chauffage) ; **positive** quand elle l'amplifie (l'emballement). Walter Cannon (*The Wisdom of the Body*, 1932) nomme **homéostasie** la stabilité de l'organisme par régulations ; il prolonge le « milieu intérieur » de Claude Bernard. La cybernétique de **second ordre** (Heinz von Foerster, années 1970) inclut l'observateur dans le système observé.",
        },
        {
          b: "rem",
          titre: "Rétroaction et volonté : une thèse d'auteur",
          t: "Un lexique en fait l'union du physique (réaction) et du psychique (action), siège de l'apprentissage par essais et erreurs, et en déduit qu'un micro-ordinateur rétroactif ne fait que transposer dans le matériel le signifiant biologique. Il appelle **acte élicite** l'acte accompli par la volonté elle-même, par opposition à l'acte commandé (Thomas d'Aquin, *Somme théologique*, I-II, q. 6 et suivantes). *Objection :* l'apprentissage automatique (réseaux de neurones, apprentissage par renforcement) fonctionne sur le même principe d'essais et d'erreurs sans qu'on y suppose de volonté ; la distinction entre rétroaction et volonté n'est donc pas établie par le seul mot « boucle ». Voir « Cognitivisme, calcul et langage de la pensée » et, pour Turing (1950), « Histoire et disciplines des sciences cognitives ».",
        },
        { b: "h", t: "Émergence et synergie" },
        {
          b: "def",
          titre: "émergence",
          t: "Une propriété est **émergente** si elle appartient au tout sans appartenir à ses parties et ne s'en déduit pas simplement. Le mot « émergent » est de George Henry Lewes (1875), reprenant l'idée de John Stuart Mill sur les lois « hétéropathiques » (1843) ; Charlie Dunbar Broad (*The Mind and Its Place in Nature*, 1925) en fait une doctrine. On distingue l'émergence **faible** (la propriété s'explique en principe par les parties et leurs interactions, mais on ne peut la prévoir qu'en simulant) et l'émergence **forte** (elle est irréductible, même en principe). Voir « Âme, corps et dualisme » pour l'émergence de l'esprit.",
        },
        {
          b: "ex",
          titre: "Le tout et ses parties",
          t: "La fluidité d'un liquide n'appartient à aucune molécule d'eau : elle apparaît par leur association (émergence faible, explicable par la physique des interactions). La vie, la conscience sont les candidats classiques à l'émergence forte, mais l'on ne sait pas s'ils en sont. Philip Anderson (« More Is Different », 1972) fait de chaque niveau d'organisation un domaine aux lois propres sans qu'aucune contredise celles du niveau inférieur.",
        },
        {
          b: "def",
          titre: "synergie",
          t: "Un travail coordonné entre des choses ou des êtres qui produit, pour le tout, des fonctions qui n'appartiennent pas à leur simple juxtaposition : assimilation, digestion, dépense chez l'individu ; industrie, administration, commerce dans la société. Hermann Haken en a fait une théorie physique (*Synergetics*, 1977).",
        },
        {
          b: "rem",
          titre: "Une thèse à examiner : la somme des puissances est invariante",
          t: "Un lexique d'auteur soutient que la somme des puissances individuelles ne varie pas entre l'organisé et l'inorganisé ; seul varierait le pouvoir de l'ensemble. La proposition n'est ni une loi physique (« puissance » et « pouvoir » ne sont pas définis comme en physique, où la puissance est un travail par unité de temps), ni une conséquence de la conservation de l'énergie. On la retient comme une manière imagée de dire que l'émergence ne crée pas d'énergie.",
        },
        { b: "h", t: "Dynamique, chaos, hasard" },
        {
          b: "def",
          titre: "chaos déterministe",
          t: "Un système **chaotique** est déterministe (son évolution est entièrement fixée par ses lois et son état initial) mais **sensible aux conditions initiales** : deux états presque identiques divergent exponentiellement, d'où une imprévisibilité à long terme. Henri Poincaré le pressent avec le problème des trois corps (1890) ; Edward Lorenz (1963) en donne l'exemple de l'attracteur qui porte son nom. Un système chaotique n'est donc pas aléatoire.",
        },
        {
          b: "def",
          titre: "stochastique",
          t: "Du grec *stochastikos* (habile à viser, à conjecturer) : se dit d'un phénomène aléatoire dont on ne prédit pas l'issue mais dont on estime la fréquence ; un **processus stochastique** est une famille de variables aléatoires indexée par le temps (bases de la probabilité : Kolmogorov, 1933). On distingue l'**aléatoire** (hasard) du **chaotique** (déterministe).",
        },
        {
          b: "def",
          titre: "hystérésis et rémanence",
          t: "L'**hystérésis** est le phénomène par lequel l'état d'un système dépend de son histoire et pas seulement de la cause actuelle : la courbe d'aimantation du fer ne se retrace pas à la désaimantation. La **rémanence** est la persistance d'un effet (aimantation, image rétinienne) après la disparition de sa cause. On ne les confond pas : l'une est un retard et une irréversibilité, l'autre une persistance. Un lexique en tire que l'effet peut dépendre d'antériorités éloignées de la chaîne causale directe.",
        },
        {
          b: "rem",
          titre: "Fluage et vitraux",
          t: "Le **fluage** est un phénomène réel : sous charge, les métaux se déforment lentement, surtout à chaud. L'idée que le verre « coule » à température ambiante, qu'on invoque pour expliquer l'épaisseur inégale des vitraux anciens, est un mythe : l'inégalité vient du procédé de fabrication. On ne s'en sert donc pas pour l'analogie de mentalités « déformées » par des pressions doctrinales.",
        },
        {
          b: "p",
          t: "René Thom (théorie des catastrophes, 1972) classe les changements brusques d'un système dont les paramètres varient doucement : pour au plus quatre paramètres de contrôle, il y a sept catastrophes élémentaires (pli, fronce, queue d'aronde, papillon, ombilics hyperbolique, elliptique et parabolique). La théorie a été utilisée (prudemment) en biologie et en sciences humaines, et critiquée pour ses applications hâtives. Des modèles dynamiques de la décision (théorie du champ décisionnel de Busemeyer et Townsend, 1993) relèvent de la même famille : ils décrivent le choix comme l'évolution d'un état, non comme le résultat d'un calcul de symboles.",
        },
        {
          b: "retenir",
          t: [
            "Système : éléments en interaction ; ouvert, fermé ou isolé ; systémique (touts organisés) et systématique (classification) sont distinctes.",
            "Cybernétique : régulation par rétroaction ; la rétroaction négative stabilise, la positive amplifie.",
            "Émergence faible (explicable en principe) ou forte (irréductible) ; la synergie est un travail coordonné dont le tout a des fonctions que les parties n'ont pas.",
            "Chaotique n'est pas aléatoire ; hystérésis (dépendance à l'histoire) n'est pas rémanence (persistance de l'effet) ; le verre ne coule pas dans les vitraux.",
          ],
        },
      ],
    },
    {
      id: "energie-entropie-causalite",
      titre: "Énergie, entropie et causalité dans la métascience",
      blocs: [
        {
          b: "p",
          t: "Les textes dont ce chapitre est tiré invoquent volontiers l'énergie et l'entropie pour fonder des thèses sur l'ordre, le hasard et la finalité. Cette section fixe d'abord le sens physique des notions, puis examine les arguments qu'on en tire, avec leurs réfutations classiques, et ce que le débat apporte à la théologie islamique. Pour la causalité métaphysique, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » ; pour le ḥudūth du monde, voir « Création du monde : ḥudūth et qidam » (domaine « Philosophie de la nature »).",
        },
        { b: "h", t: "Mécanique, énergie, équilibre" },
        {
          b: "cartes",
          items: [
            { titre: "Cinématique", t: "La description du mouvement sans ses causes." },
            { titre: "Dynamique", t: "Le mouvement et les forces qui le causent." },
            { titre: "Statique", t: "L'équilibre : pour un corps, la résultante des forces est nulle. En thermodynamique, l'équilibre thermique est l'égalité des températures." },
            { titre: "Phoronomie", t: "Chez Kant (*Premiers principes métaphysiques de la science de la nature*, 1786), théorie pure du mouvement, c'est-à-dire cinématique. Le lexique en donne un autre sens (équilibre de l'individué avec son environnement), qui lui est propre." },
          ],
        },
        {
          b: "def",
          titre: "énergie",
          t: "L'**énergie** est la capacité d'un système à produire du travail. En mécanique, l'énergie mécanique est la somme de l'énergie **potentielle** (liée à la position ou à l'état) et de l'énergie **cinétique** (liée au mouvement). Le premier principe de la thermodynamique (Mayer, 1842 ; Joule, années 1840 ; Helmholtz, 1847) affirme sa conservation. Un lexique parle de « pouvoir » (facteur interne) et de « puissance » (facteur externe) ; ce ne sont pas les termes de la physique, où la puissance est un travail divisé par un temps.",
        },
        {
          b: "rem",
          titre: "« L'esprit meut la masse »",
          t: "La devise de l'énergétique, *mens agitat molem* (Virgile, *Énéide*, VI, 727), est exacte quant au vers. Elle exprime une thèse philosophique (l'activité précède la matière), non un résultat de la physique. L'**énergétique** (Ostwald, fin du XIXe siècle) a voulu faire de l'énergie la réalité fondamentale ; elle est abandonnée comme doctrine de la matière.",
        },
        { b: "h", t: "Entropie et deuxième principe" },
        {
          b: "def",
          titre: "entropie",
          t: "En thermodynamique, l'**entropie** *S* mesure le désordre, c'est-à-dire le nombre de micro-états compatibles avec un état macroscopique. Le **deuxième principe** (Clausius, 1865) dit que l'entropie d'un système *isolé* ne décroît pas. Boltzmann donne la formule *S = k log W* (*W* : nombre de micro-états). La **néguentropie** désigne une entropie négative apparente : Schrödinger (*Qu'est-ce que la vie ?*, 1944) dit que le vivant se nourrit d'entropie négative, et Léon Brillouin forge le mot *negentropy* (1953).",
        },
        {
          b: "piege",
          titre: "Deux entropies",
          t: "L'entropie **thermodynamique** (grandeur physique) et l'entropie de **l'information** de Shannon (1948, mesure de l'incertitude d'une source) ont des formules voisines mais ne sont pas la même grandeur. L'assimilation de l'une à l'autre demande un argument (c'est le sujet de Jaynes, Landauer).",
        },
        {
          b: "p",
          t: "Un lexique donne à l'entropie un sens élargi : « mouvement de contrariété », avec ses effets entropiques, contre-entropiques et néguentropiques. Ce sens est propre à l'auteur ; on retient la définition physique ci-dessus. On notera de même le terme de « contre-entropie » : un processus qui produit de l'organisation dans un système ouvert, ce qui n'a rien de contraire au deuxième principe.",
        },
        {
          b: "ex",
          titre: "Un système ouvert peut voir son entropie baisser",
          t: "Un réfrigérateur fait baisser l'entropie de son contenu, à condition de rejeter de la chaleur dans la cuisine : l'entropie totale augmente. De même, la Terre reçoit des photons solaires peu nombreux et riches en énergie, et réémet vers l'espace des photons plus nombreux et moins énergétiques : elle exporte de l'entropie, ce qui autorise la formation de structures vivantes sans violer le deuxième principe. Ilya Prigogine (prix Nobel de chimie 1977) a étudié ces **structures dissipatives**, maintenues loin de l'équilibre par un flux d'énergie.",
        },
        { b: "h", t: "L'argument contre l'évolution « par hasard »" },
        {
          b: "p",
          t: "Reconstitution de l'argument d'un lexique d'auteur :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le deuxième principe prévoit la perte d'organisation : sous l'entropie, le désordre croît.",
            "Un gain d'organisation par pur hasard est possible en théorie, mais après un délai incommensurable.",
            "Donc l'évolution observée n'est pas expliquée par la seule dégradation.",
          ],
        },
        {
          b: "p",
          t: "La réfutation classique tient à une **équivoque** : le deuxième principe vaut pour les systèmes *isolés*, or la Terre est un système *ouvert* qui reçoit l'énergie du Soleil ; la formation de structures est compatible avec une hausse de l'entropie totale. De plus, l'évolution biologique n'est pas un tirage au hasard : la sélection naturelle trie les variations aléatoires cumulativement. Le défenseur de l'argument peut répondre que cela déplace la question sans l'éteindre : d'où viennent les premiers systèmes capables de se reproduire, et la finalité apparente de leurs organes ? C'est alors la question de l'origine de la vie (voir plus bas), non celle du deuxième principe.",
        },
        {
          b: "ex",
          titre: "Détente de Joule et irréversibilité",
          t: "On ouvre un robinet entre une enceinte pleine de gaz et une enceinte vide : le gaz occupe tout le volume, de façon irréversible. Le retour spontané de toutes les molécules dans la moitié de départ n'est pas impossible mais improbable : pour *N* molécules indépendantes, la probabilité de les retrouver toutes dans la moitié gauche est (1/2)^*N*. Pour *N* = 10, c'est 1/1024 ; pour une mole de gaz (environ 6 × 10^23 molécules), l'inverse de cette probabilité s'écrit avec de l'ordre de 10^23 chiffres.",
        },
        {
          b: "histoire",
          titre: "Réversibilité et récurrence : Loschmidt, Poincaré, Zermelo, Boltzmann",
          t: "Si les lois de la mécanique sont réversibles, comment le deuxième principe, qui ne l'est pas, en découle-t-il ? Josef Loschmidt objecte en 1876 qu'à chaque évolution vers le désordre correspond, par inversion des vitesses, une évolution inverse (paradoxe de la **réversibilité**). Poincaré démontre en 1890 le **théorème de récurrence** : un système mécanique fini et borné revient arbitrairement près de son état initial, après un temps énorme. Ernst Zermelo (1896) en tire une objection contre Boltzmann ; Boltzmann (1896-1897) répond que ce temps est incommensurablement plus grand que l'âge de l'Univers et que le deuxième principe est de nature **statistique**. Cette note est exacte sur ce point.",
        },
        { b: "h", t: "Hasard, causalité, finalité : l'histoire du vocabulaire" },
        {
          b: "p",
          t: "L'opposition entre ce qui arrive par une intention et ce qui arrive par accident remonte à l'Antiquité. Platon distingue, dans les *Lois* (X) et le *Sophiste* (265), ce qui est produit par la nature, par l'art et par la fortune. Aristote étudie dans la *Physique* (II, 4-6) la *tychē* (la chance, dans le domaine des agents capables de choix) et l'*automaton* (le hasard, dans la nature en général). L'évacuation de la cause finale hors de la physique est la thèse historique de Bacon (*De dignitate et augmentis scientiarum*, 1623) et de Galilée : elle est à nuancer, car la finalité reste admise en biologie sous d'autres noms.",
        },
        {
          b: "def",
          titre: "téléonomie",
          t: "La **téléonomie** décrit un comportement orienté vers un but *sans intention*, au moyen d'un programme (génétique) hérité de l'évolution. Le terme est de Colin Pittendrigh (1958), repris par Ernst Mayr (1961, et non « Mayer ») et par Jacques Monod (*Le Hasard et la Nécessité*, 1970), pour qui le projet de reproduction caractérise le vivant.",
        },
        {
          b: "piege",
          titre: "L'argument d'auto-réfutation de la téléonomie",
          t: "Un lexique soutient : (1) l'idée de téléonomie est formée en vue d'un effet attendu (montrer que les effets attendus sont un mythe) ; (2) donc elle suppose elle-même une intention ; (3) donc elle se réfute. C'est un sophisme génétique, proche du *tu quoque* : la vérité d'une thèse ne dépend pas de l'intention de celui qui l'énonce. L'objection ne montre pas que le vivant soit intentionnel. Voir « Les sophismes : les reconnaître, y répondre » (logique « Argumentation formelle »).",
        },
        {
          b: "def",
          titre: "abiogenèse et hétérogénie",
          t: "L'**abiogenèse** est l'apparition de la vie à partir de matière non vivante. L'**hétérogénie** désigne, au XIXe siècle (Félix Pouchet, 1859), la génération spontanée d'êtres vivants à partir de matière organique en décomposition ; Pasteur la réfute (1861-1862, ballons à col de cygne). Ne pas confondre avec la génération spontanée antique (Aristote). Un lexique donne à « hétérogénie » un autre sens (apparition de caractères nouveaux au fil des générations), qui correspond plutôt à la variation héréditaire. Que Pasteur ait réfuté la génération spontanée de son temps ne règle pas l'origine de la vie : l'abiogenèse chimique (Oparin, 1924 ; Miller, 1953) reste une hypothèse de recherche et non un fait établi.",
        },
        { b: "h", t: "L'argument de l'ordre et du quid proprium" },
        {
          b: "p",
          t: "Dans le prolongement, un lexique reconstruit un argument sur la systémique : (1) un système réunit des éléments différents ; (2) les progressions contre-entropiques observées ne peuvent venir du hasard des seules réactions « propriatives » ; (3) on ne peut observer le moteur de l'organisation *in situ* ; (4) donc il faut un *quid proprium* hors de l'instance de réalisation ; (5) tout système suppose des liaisons fonctionnelles conçues par des agents.",
        },
        {
          b: "rem",
          titre: "Évaluation : une variante de l'argument du dessein",
          t: "La prémisse (2) est contestée (auto-organisation, sélection naturelle, structures dissipatives de Prigogine) ; la prémisse (5) assimile tout système à un artefact, ce qui est une fausse analogie. C'est une variante de l'**argument du dessein** de William Paley (*Natural Theology*, 1802 : la montre suppose un horloger). Dans la tradition islamique, la preuve par la providence (*dalīl al-ʿināya*) et la preuve par l'invention (*ikhtirāʿ*) sont présentées par Ibn Rushd dans le *Kitāb al-kashf ʿan manāhij al-adilla* (XIIe siècle) ; les théologiens ashʿarites fondent plutôt leur preuve sur le ḥudūth (voir « Création du monde : ḥudūth et qidam »). Le débat sur l'entropie apporte à ce courant une leçon de prudence : un argument tiré d'une théorie physique en cours (ici, le deuxième principe) n'est solide que si on en fait un usage correct (système isolé ou ouvert), faute de quoi il peut se retourner contre celui qui l'emploie (voir « Faillibilisme et histoire des réfutations »).",
        },
        { b: "h", t: "Le principe anthropique" },
        {
          b: "def",
          titre: "principe anthropique",
          t: "Brandon Carter (communication de 1973, publiée en 1974) distingue le principe anthropique **faible** (les conditions observées de l'Univers doivent permettre l'existence de l'observateur) et **fort** (l'Univers doit être tel qu'il permette la vie). Le faible est une remarque de logique de l'observation (biais de sélection) ; le fort est une thèse substantielle, plus discutée.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les constantes de la nature sont « finement réglées » pour permettre la vie.",
            "Ce réglage est improbable si le hasard seul préside.",
            "Il est attendu si un dessein préside.",
            "Donc le dessein est favorisé (argument du **réglage fin**).",
          ],
        },
        {
          b: "rem",
          titre: "Objections et réponses",
          t: "Objections : l'effet de sélection d'observateur (nous ne pouvons observer qu'un univers qui nous permet) ; l'hypothèse d'un **multivers** ; l'absence de mesure de probabilité sur l'ensemble des valeurs possibles des constantes (problème de normalisation). Réponses : la sélection d'observateur explique que nous soyons ici, non qu'un réglage existe ; le multivers est lui-même non testé et soulève la question de son propre réglage. Le sujet est étudié du point de vue de la création dans « Création du monde : ḥudūth et qidam ». Un lexique en tire que « une théorie qui ignore l'homme est suspecte » : c'est une opinion philosophique, non un critère reconnu de la physique.",
        },
        {
          b: "retenir",
          t: [
            "L'énergie mécanique est la somme de l'énergie potentielle et de l'énergie cinétique ; la puissance est un travail par unité de temps.",
            "Le deuxième principe vaut pour les systèmes isolés ; la Terre, système ouvert, exporte de l'entropie.",
            "Un retour spontané à un état ordonné est possible (Poincaré) mais astronomiquement improbable ((1/2)^N).",
            "Téléonomie : comportement orienté sans intention (Pittendrigh, Mayr, Monod) ; l'argument d'auto-réfutation est un sophisme génétique.",
            "Les arguments de l'ordre et du réglage fin sont des arguments du dessein : leur force dépend de l'usage correct des théories physiques.",
          ],
        },
      ],
    },
    {
      id: "metascience",
      titre: "Vocabulaire et références de la métascience",
      blocs: [
        {
          b: "p",
          t: "Les dernières notions viennent d'un lexique d'auteur, *Vocabulaire de métaphysique moderne* (Jean Alphonse, 2004), qui développe un projet de « métascience » : une science qui réunirait la physique et la métaphysique. Beaucoup de ses termes sont des néologismes ; certains emploient des mots courants dans un sens propre. On traite donc chaque notion de trois façons : le sens exact de la discipline, le sens de l'auteur, et l'évaluation. Là où le lexique contredit la littérature scientifique, c'est la littérature qui l'emporte.",
        },
        { b: "h", t: "Le programme : du tiers exclu au tiers inclus" },
        {
          b: "def",
          titre: "tiers exclu et tiers inclus",
          t: "Le **tiers exclu** est le principe selon lequel, pour tout énoncé *A*, *A* ou non-*A* : $p ∨ ¬p$. Le « **tiers inclus** » est le nom que Stéphane Lupasco (*Logique et contradiction*, 1947) donne à une logique de la contradiction dynamique, où entre *A* et non-*A* intervient un état « *T* » qui les concilie ; Basarab Nicolescu en a fait la base de la transdisciplinarité. Le lexique propose de passer de la première à la seconde pour réunir physique et métaphysique.",
        },
        {
          b: "formule",
          f: "p ∨ ¬p",
          legende: "Le tiers exclu est une tautologie de la logique classique : vraie quelle que soit la valeur de p.",
        },
        {
          b: "rem",
          titre: "Évaluation",
          t: "(1) Le tiers inclus de Lupasco n'est pas une règle qui autorise à unir toute position antagoniste ; c'est une doctrine de la contradiction à l'œuvre dans la nature, de formulation technique discutée. (2) Concilier physique et métaphysique ne suppose pas d'abandonner le tiers exclu : il suffit de partager les domaines (c'est ce que dit le principe de clôture ci-dessous). (3) Des logiques qui n'acceptent pas le tiers exclu existent et sont rigoureuses : voir « Pourquoi plus de deux valeurs ? » (logique « Logiques multivaluées »), « Prouver, c'est construire » (logique « Logique intuitionniste »), et « L'explosion et son refus » (logique « Logiques paraconsistantes »). Elles ne sont pas des logiques du « tiers inclus » au sens de Lupasco.",
        },
        {
          b: "def",
          titre: "principe de clôture des sphères logiques",
          t: "Chaque méthode est adaptée à son objet : juger hors du domaine où une logique convient crée une « myopie ». C'est un principe de **domaine de validité**. Appliqué aux méthodes physiques, il retombe sur le **naturalisme méthodologique** (la science n'invoque que des causes naturelles) ; appliqué à la métaphysique, il évite l'accusation de non-sens. Pour l'apologétique, il permet de distinguer les règles de la preuve scientifique (expérience, réfutabilité) et celles de la preuve rationnelle (démonstration, ce que l'auteur appelle l'acroamatique, d'après les leçons orales d'Aristote).",
        },
        { b: "h", t: "Matérialisme scientifique, complémentarité et science-foi" },
        {
          b: "p",
          t: "Le **matérialisme scientifique** soutient que la métaphysique serait un succédané archaïque qui nourrit la superstition. À l'opposé, le lexique défend la **complémentarité** de la physique et de la métaphysique, sous une « unité surdéterminante ». On peut situer cette thèse parmi les modèles des rapports entre science et religion distingués par Ian Barbour (*Religion in an Age of Science*, 1990) : **conflit**, **indépendance**, **dialogue**, **intégration**. Stephen Jay Gould (1997) a défendu l'indépendance par la formule des « magistères sans recouvrement » (NOMA : *non-overlapping magisteria*) : la science traite des faits, la religion des valeurs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conflit", t: "Science et religion se disputent le même territoire ; l'une doit céder." },
            { titre: "Indépendance", t: "Deux domaines, deux méthodes, pas de contact (Gould)." },
            { titre: "Dialogue", t: "Des questions-limites communes (pourquoi y a-t-il un monde ordonné ?), des parallèles de méthode." },
            { titre: "Intégration", t: "Une synthèse : la science informe la théologie, qui reprend ses conclusions." },
          ],
        },
        {
          b: "p",
          t: "La thèse du lexique est donc une **complémentarité** (dialogue ou intégration), non un conflit. La même idée d'une pluralité des modes de connaissance est défendue dans la préface de Hamburger : la science définit elle-même ses frontières, avec une exploration sans limite, mais sans espoir d'atteindre une « réalité » indépendante de l'observateur, de ses méthodes et de son échelle ; l'art, la foi, l'appétit de justice, les élans moraux ne se soumettent pas à ses règles ; réciproquement la science ne peut s'écarter de ses règles rationnelles sans perdre son efficacité. « Tous les jeux sont permis, mais il faut définir les règles du jeu. » La seule philosophie jugée équivoque est celle qui confond toutes ces formes de « connaissance ».",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La tradition ne retient pas la séparation étanche de Gould. Ibn Rushd (*Faṣl al-maqāl*) pose que la démonstration ne peut contredire la révélation et qu'on interprète (*taʾwīl*) le texte en cas de conflit apparent avec un résultat démontré (voir « Paradigmes, incommensurabilité et choix des théories »). Cela suppose deux modes de connaissance qui se règlent l'un sur l'autre, non deux mondes sans contact. Mais le critère « démontré » doit s'entendre avec prudence : une théorie scientifique en vigueur est faillible, et lier un article de foi à elle l'expose à son sort (voir « Faillibilisme et histoire des réfutations »).",
        },
        { b: "h", t: "Le géocentrisme épistémique" },
        {
          b: "p",
          t: "Le lexique soutient que la science contemporaine reproduit, au plan du savoir, l'erreur de l'astronomie de Ptolémée en faisant de la nature humaine et de ce qui la porte matériellement l'unique centre autour duquel la réalité serait décrite. Reconstruction :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "À chaque époque, un paradigme présente ses croyances comme des vérités incontournables.",
            "L'anthropocentrisme a d'abord projeté l'image de l'homme sur les dieux, puis sur le cosmos pensé comme un corps.",
            "La science actuelle réduit le réel à ce qui est physique et utilisable par les ambitions humaines (positivisme, objectivité revendiquée), tout en tenant l'homme pour une exception inexplicable au sommet de la vie.",
            "Donc le psychique et le spirituel sont déclarés sans rôle dans le fonctionnement cosmique.",
          ],
        },
        {
          b: "p",
          t: "L'auteur propose en réponse un « **héliocentrisme épistémique** », qu'il compare, pour une étape transitoire, au système de Tycho Brahé (1546-1601 ; système mixte de 1588 : les planètes tournent autour du Soleil, le Soleil autour de la Terre). Copernic avait publié le *De revolutionibus* en 1543. *Objection :* l'argument confond le **réductionnisme méthodologique** (la méthode ne retient que le mesurable) avec le **réductionnisme métaphysique** (seul le mesurable existe) ; la science, en tant que méthode, n'affirme pas la seconde thèse. *Réponse possible :* c'est précisément le passage de l'une à l'autre que l'auteur dénonce comme un dogme physicaliste. L'intérêt de la discussion est de montrer que le physicalisme est un **postulat** et non un résultat ; elle sert les débats sur l'âme, la conscience et la révélation (voir « Âme, corps et dualisme »). Elle n'établit pas pour autant la thèse inverse.",
        },
        {
          b: "p",
          t: "Dans le même sens, la conclusion du lexique est que « ce n'est qu'en ne faisant pas abstraction de l'observateur qu'on introduit en cosmogonie l'activité qualificative fondant le processus du monde et sa finalité ». On y reconnaît le thème du principe anthropique (section précédente). L'idée que l'observateur soit un élément de la description est légitime en physique quantique (problème de la mesure), mais le passage à une finalité cosmique n'est pas démontré.",
        },
        { b: "h", t: "Objectivité, véridiction, expérience" },
        {
          b: "liste",
          num: true,
          items: [
            "Un scientifique et un aborigène devant un poste de radio ont les mêmes informations tangibles, mais n'en tirent pas les mêmes significations.",
            "L'objectivité scientifique du cosmos est analogue à celle de l'insecte xylophage qui juge que la charpente d'une maison signifie seulement sa nourriture.",
            "Donc la science limite la réalité tangible à ce que l'humanité peut exploiter.",
            "Donc l'objectivité sans participation au processus d'effectuation du monde est déficiente.",
          ],
        },
        {
          b: "rem",
          titre: "Trois objections",
          t: "(a) L'analogie de l'insecte est une **fausse analogie** : la science est testée par la prédiction et non par l'utilité. (b) L'argument du « **miracle** » (Putnam, 1975) : le succès prédictif de la science serait un miracle si elle ne décrivait rien du réel (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »). (c) Il faut distinguer la **signification culturelle**, relative, et les **propriétés physiques** du poste, invariantes : la différence de signification n'entraîne pas la relativité des propriétés.",
        },
        {
          b: "p",
          t: "Le lexique soutient aussi qu'en déléguant au perçu (l'observé, l'expérimenté) le critère de **véridiction** (ce qui décide du vrai), la science renonce à la juridiction épistémique du jugeant et revient au niveau antérieur à l'émancipation ; les doctorants confondraient fonction vérificative et critère de véridiction. Cela confond le critère d'évaluation d'une théorie (empirique) et la décision de l'accepter (personnelle). Selon Popper, l'expérience peut réfuter, non établir ; selon Duhem, elle ne teste jamais une hypothèse isolée (voir « Réfutabilité, démarcation et critique de la falsification »). Une autre thèse, que la science, fondée sur la preuve d'expérience selon le tiers exclu, appartient déjà au passé (« chrysalide »), est une prédiction sans argument : il faut distinguer la méthode empirique de ses limites (Hume, Popper, Kuhn).",
        },
        {
          b: "p",
          t: "Le travail du scientifique et celui du métaphysicien sont distingués ainsi : le premier conjecture des lois générales à partir de cas, c'est-à-dire l'enchaînement causal de séries sans voir les liaisons entre séries ; le second, par réflexion sur l'intériorité, cherche les singularités d'être depuis les universaux, ce qui apporte la **colligation** mentale entre chaînes séparées. Le lexique nomme « déduction » ce qui est une **induction** (généralisation) : l'erreur est à corriger. Le mot « colligation » est de William Whewell (*Philosophy of the Inductive Sciences*, 1840) : rassembler des faits sous un concept qui les unit.",
        },
        { b: "h", t: "Concept et modèle" },
        {
          b: "p",
          t: "Le lexique distingue le **concept**, interne, propre à chaque entité mentale, et le **modèle**, externe, moyen de communication entre agents pour agir ensemble. Deux entités mentales peuvent avoir la même forme en étant structurellement différentes, et inversement. Conséquence selon lui : ce ne sont ni les concepts ni les modèles qui décident du mouvement humain, mais la volonté. On rapproche cette idée de la **sous-détermination des théories** par les données (Duhem, Quine) et de la **réalisabilité multiple** de Putnam : un même état fonctionnel peut être réalisé par des substrats physiques différents (voir « Identité, fonctionnalisme et causalité mentale »).",
        },
        { b: "h", t: "Formes, structures, niveaux : un lexique à corriger" },
        {
          b: "cartes",
          items: [
            { titre: "Homomorphisme", t: "En algèbre, une application *f* entre deux structures qui conserve les opérations : *f(x ∗ y) = f(x) · f(y)*. Le lexique l'emploie au sens de « de mêmes formes ». Un **isomorphisme** est un homomorphisme bijectif dont l'inverse est aussi un homomorphisme : c'est lui qui rend deux structures « de même forme ». Exemple : *exp* est un isomorphisme de (ℝ, +) sur (ℝ₊*, ×), car *exp(a + b) = exp(a)·exp(b)*." },
            { titre: "Isomorphie et isostrat", t: "Le lexique donne deux définitions contradictoires (« caractère de l'état dont on ne peut distinguer des formes en particulier » à la p. 107, « même forme entre au moins deux formations » à la p. 112) : seule la seconde est exacte. L'**isostrat** est le milieu partagé par des choses d'une même strate de systémicité, de l'infime (« omicron ») au tout (« omégon »)." },
            { titre: "Amorphe, isomorphe, anamorphose", t: "Amorphe : sans forme ou sans structure. Isomorphe : deux structures de même forme au sens d'une bijection qui conserve les relations. Anamorphose : image déformée qui ne se lit que d'un point de vue précis (art) ; l'auteur appelle ainsi une nouvelle conformation sur une transformation précédente." },
            { titre: "Interface", t: "Le lexique appelle ainsi la limite commune entre deux ensembles en relation. Elle est **vide** si aucun élément n'appartient aux deux, **contenant** sinon, et son contenu associe les caractères des extrêmes. En termes ensemblistes, vide : *A* ∩ *B* = ∅ ; contenante : *A* ∩ *B* non vide. À ne pas confondre avec la frontière topologique." },
            { titre: "Topologique", t: "Pour l'auteur, un espace de relation, d'ordre et de position, indépendant de l'espace physique qui quantifie l'éloignement. En mathématiques, un **espace topologique** est un ensemble muni d'une famille d'ouverts stable par réunion quelconque et par intersection finie ; Euler l'inaugure avec les ponts de Königsberg (1736). Une tasse et un tore ont la même forme topologique. Une distance numérique n'est pas toujours définie (espaces non métrisables)." },
            { titre: "Strates, médiastrat, mésostrat", t: "Niveaux intermédiaires entre substrat et superstrat dans la stratification du cosmos ; le mésostrat désigne un niveau quelconque entre l'infime et l'unité sans extériorité. On rapproche cette idée de la théorie des niveaux de réalité de Nicolai Hartmann (*Der Aufbau der realen Welt*, 1940 : matière, vie, psychisme, esprit) et de l'émergence." },
            { titre: "Organotype, organite", t: "Organotype : type fondé sur l'organisation systémique d'un substrat, qui assure la maintenance des formes intermédiaires vers l'archétype (sens de l'auteur). Organite (ou organite cellulaire, organelle) : élément organisé assurant une fonction dans la cellule, comme la mitochondrie ou le ribosome." },
            { titre: "Trophicité, trophologie", t: "La trophologie est l'étude de la nutrition ; est **trophique** ce qui se rapporte à la nutrition (chaîne trophique en écologie). L'auteur étend le mot à des métabolismes matériels, mentaux et spirituels, plus des échanges mixtes : emploi métaphorique." },
            { titre: "Propriatif", t: "Néologisme : relatif aux propriétés des phénomènes au niveau des réactions physiques ; une même propriété appartient à toutes les individuations d'une espèce. À distinguer la propriété **essentielle** de l'**accidentelle**, et le **propre** (*idion*) chez Porphyre (voir la logique « La logique arabe classique (manṭiq) »)." },
          ],
        },
        { b: "h", t: "Infini, réalité mathématique, prospective" },
        {
          b: "p",
          t: "Leibniz (1646-1716) introduit le calcul infinitésimal dans la *Nova methodus* (1684), avec des quantités « infiniment petites » ; Euler (1748) manipule infinis et infinitésimaux. L'auteur y voit la possibilité d'un infini « tangible » au-delà de l'indéfiniment agrandissable. Il y a deux idées distinctes de l'infini : l'**infini potentiel** (Aristote : la suite n'a pas de fin) et l'**infini actuel** (Cantor : l'ensemble infini achevé). L'argument final du lexique (*x² + 1 ≥ 1* pour tout réel *x*, donc la somme d'un terme « multi-ordinal » ajoute toujours) est une analogie sans portée démonstrative. Louis Couturat (*De l'infini mathématique*, 1896) en est l'exposé de référence sur l'infini actuel et les fondements.",
        },
        {
          b: "p",
          t: "Dans les *Grundlagen* (1883, § 8), Georg Cantor distingue la réalité **immanente** ou intrasubjective d'un concept (sa non-contradiction, dans l'esprit) de sa réalité **transiente** ou transsubjective (sa correspondance avec le monde extérieur) ; pour lui, les mathématiques sont libres : un concept sans contradiction a une réalité immanente (« l'essence des mathématiques est dans leur liberté »). Le lexique en propose une lecture personnelle (la réalité transiente comme partie stricte de l'immanente) qu'il ne faut pas attribuer à Cantor.",
        },
        {
          b: "p",
          t: "La **prospective** (Gaston Berger, 1957) est l'exploration de futurs possibles par scénarios, en vue d'orienter l'action ; la **prévision** prolonge les tendances par analyse causale. L'auteur remarque que le scientifique est relativement neutre dans ses prévisions, fondées sur un déterminisme physique, alors que le prospectiviste est marqué par son époque.",
        },
        {
          b: "piege",
          titre: "Le risque des analogies sans définition",
          t: "Alan Sokal et Jean Bricmont (*Impostures intellectuelles*, 1997) ont dénoncé l'usage abusif de notions de physique et de mathématiques dans les sciences humaines, hors de leur domaine et sans définition rigoureuse. Leur critique s'applique à un lexique qui transporte « multi-ordinalité », règles des signes ou topologie dans l'analyse de la signification. Un terme technique emprunté ne vaut que s'il est défini aussi rigoureusement que dans sa discipline d'origine.",
        },
        { b: "h", t: "Références citées par le lexique" },
        {
          b: "cartes",
          items: [
            { titre: "Épistémologie française et empirisme logique", t: "Gaston Bachelard, *Le nouvel esprit scientifique* (1934) ; Bernard d'Espagnat, *À la recherche du réel* (1979) ; Pierre Jacob, *L'empirisme logique* (1980), sur le Cercle de Vienne et son héritage, et son *De Vienne à Cambridge* (1980) ; Jean Hamburger, *La Raison et la Passion* (1984), sur les limites de la connaissance." },
            { titre: "Méthodes et positivisme", t: "Claude Bernard, *Introduction à l'étude de la médecine expérimentale* (1865) ; Auguste Comte, *Synthèse subjective* (1856) et sa loi des trois états (théologique, métaphysique, positif) ; John Stuart Mill, *Système de logique* (1843), avec ses méthodes inductives de concordance, de différence et de variations concomitantes ; Victor Cousin, *Du vrai, du beau et du bien* (spiritualisme éclectique)." },
            { titre: "Popper et ses commentateurs", t: "Karl Popper (1902-1994), *La logique de la découverte scientifique* (1934), *Conjectures et réfutations* (1963), *La connaissance objective* (1972) : voir « Réfutabilité, démarcation et critique de la falsification ». Jean-François Malherbe, *La philosophie de Karl Popper et le positivisme logique*." },
            { titre: "Philosophie contemporaine des sciences", t: "Ilya Prigogine (1917-2003), *Physique, temps et devenir* ; Hilary Putnam (1926-2016), *Reason, Truth and History* (1981), réalisme interne et argument du miracle ; Willard Quine (1908-2000), *Theories and Things* (1981) ; Patrick Suppes (1922-2014), probabilité et philosophie des sciences ; Alfred Tarski, sémantique." },
            { titre: "Marx et la logique déontique", t: "Karl Marx, *Thèses sur Feuerbach*, *L'Idéologie allemande* (1845-1846), pour la notion de praxis ; Georges Kalinowski, *Sémiotique et philosophie* : voir « Logique déontique »." },
            { titre: "Systèmes et mathématiques", t: "Ludwig von Bertalanffy, *Théorie générale des systèmes* ; Alexandre Bogdanov, *Tektologiya* ; Louis Couturat, *De l'infini mathématique* (1896) et *Les principes des mathématiques* (1905)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le tiers inclus de Lupasco n'est pas une licence de tout concilier ; concilier physique et métaphysique suppose de partager les domaines.",
            "Barbour : conflit, indépendance, dialogue, intégration ; la complémentarité est un dialogue ou une intégration.",
            "Le géocentrisme épistémique confond réductionnisme méthodologique et métaphysique ; il montre pourtant que le physicalisme est un postulat.",
            "Les analogies de l'insecte xylophage ou de l'« expérience-chrysalide » sont des arguments faibles ; le miracle de Putnam les contredit.",
            "Un lexique d'auteur est à lire avec les définitions de la discipline en main (homomorphisme, isomorphisme, homologie, analogie).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "x1", niveau: 1, notions: ["thom"], type: "vraifaux",
      affirmation: "Selon Thom, il n'y a jamais eu de pratique expérimentale avant la science moderne.",
      juste: false,
      pourquoi: "Faux : Thom admet une pratique expérimentale très ancienne (l'homme du paléolithique qui taille le silex). Ce qu'il nie, c'est l'existence d'une « méthode » au sens cartésien, c'est-à-dire d'une procédure canonique de découverte.",
    },
    {
      id: "x2", niveau: 1, notions: ["pratiques"], type: "qcm",
      question: "Un astronome regarde le ciel avec son télescope, sans préparer ni perturber les astres. De quelle pratique s'agit-il, dans la grille de Thom ?",
      options: [
        o("Une observation.", "Seule l'étape 4 (enregistrer) est réalisée : le système n'est ni préparé ni perturbé.", true),
        o("Une exploration.", "L'exploration comprend aussi l'isolement d'un domaine et la préparation d'un système (étapes 1 et 2)."),
        o("Une expérimentation.", "Elle exige les quatre étapes, dont la perturbation contrôlée du système."),
      ],
    },
    {
      id: "x3", niveau: 1, notions: ["reduction"], type: "vraifaux",
      affirmation: "Pour Nagel, une théorie est réduite à une autre dès que les deux sont compatibles.",
      juste: false,
      pourquoi: "Faux : la réduction suppose une dérivation logique des lois de la théorie réduite à partir de la théorie réductrice complétée par des lois-ponts. La simple compatibilité ne suffit pas.",
    },
    {
      id: "x4", niveau: 1, notions: ["serendipite"], type: "qcm",
      question: "La découverte de la pénicilline par Fleming (1928), à partir d'une culture contaminée par une moisissure, est l'exemple classique de…",
      options: [
        o("La sérendipité.", "Une découverte faite en cherchant autre chose, que l'esprit préparé sait reconnaître.", true),
        o("L'exploration exhaustive.", "Fleming n'inventoriait pas tous les phénomènes observables."),
        o("La réduction théorique.", "Il ne s'agit pas de dériver une théorie d'une autre."),
      ],
    },
    {
      id: "x5", niveau: 1, notions: ["idee"], type: "qcm",
      question: "Qui est l'auteur de l'*Introduction à l'étude de la médecine expérimentale* (1865) ?",
      options: [
        o("Claude Bernard.", "C'est lui qui y décrit le schéma observation, idée, expérimentation.", true),
        o("Francis Bacon.", "Bacon est l'auteur du *Novum Organum* (1620)."),
        o("René Thom.", "Thom est un mathématicien du XXe siècle."),
      ],
    },
    {
      id: "x6", niveau: 1, notions: ["entropie"], type: "vraifaux",
      affirmation: "L'entropie d'un système ouvert peut diminuer.",
      juste: true,
      pourquoi: "Vrai : le deuxième principe interdit seulement la baisse de l'entropie d'un système isolé. Un système ouvert peut baisser son entropie en en exportant vers l'extérieur (réfrigérateur, Terre).",
    },
    {
      id: "x7", niveau: 2, notions: ["thom"], type: "nombre",
      question: "Par combien de points d'abscisses distinctes faut-il faire passer une courbe de la forme y = ax² + bx + c pour que a, b et c soient entièrement déterminés ?",
      reponse: 3,
      pourquoi: "Trois inconnues (a, b, c) donnent trois équations : trois points suffisent et il en faut trois. Avec moins, une infinité de paraboles conviennent : c'est ce que Thom veut dire en notant que les mesures en nombre fini ne fixent pas la loi sans hypothèse de régularité.",
    },
    {
      id: "x8", niveau: 2, notions: ["pratiques"], type: "qcm",
      question: "Un physicien fait varier tous les réglages d'un détecteur pour couvrir un champ de mesures qu'il a défini à l'avance, sans perturber le système. C'est…",
      options: [
        o("Une exploration.", "Étapes 1, 2 et 4 : domaine défini, système préparé, enregistrement en jouant sur les paramètres des appareils.", true),
        o("Une observation simple.", "L'observation simple se réduit à l'étape 4."),
        o("Une expérimentation complète.", "Il n'y a pas de perturbation contrôlée (étape 3)."),
      ],
    },
    {
      id: "x9", niveau: 2, notions: ["danchin"], type: "qcm",
      question: "Selon Danchin, quand une prédiction du modèle est réfutée, que faut-il faire d'abord ?",
      options: [
        o("Réexaminer l'interprétation des conclusions qui ont donné les prédictions.", "Cela permet de conserver le modèle en affinant son adéquation, avant de toucher aux axiomes ou aux postulats.", true),
        o("Changer aussitôt de paradigme.", "C'est la dernière étape, qui remet en cause les postulats."),
        o("Amender le modèle mathématique.", "Pour Danchin, le modèle mathématique est vrai ou faux et ne s'amende pas : on revient aux axiomes."),
      ],
    },
    {
      id: "x10", niveau: 2, notions: ["neuro"], type: "vraifaux",
      affirmation: "Une zone cérébrale activée pendant une tâche est la seule zone qui contribue à cette tâche.",
      juste: false,
      pourquoi: "Faux : l'imagerie ne montre que les zones dont l'activation dépasse un seuil. D'autres zones peuvent contribuer moins fortement, et la tâche passe souvent par des réseaux étendus.",
    },
    {
      id: "x11", niveau: 2, notions: ["personnes"], type: "qcm",
      question: "« Le patient dit qu'il voit une tache rouge » est une donnée…",
      options: [
        o("À la première personne.", "C'est un rapport du sujet sur son expérience vécue.", true),
        o("À la troisième personne.", "La troisième personne est l'observation extérieure ou la mesure, comme une activation visible au scanner."),
        o("Qui n'est pas une donnée.", "Pour la neurophénoménologie et l'hétérophénoménologie, un rapport du sujet est une donnée."),
      ],
    },
    {
      id: "x12", niveau: 2, notions: ["systemes"], type: "vraifaux",
      affirmation: "Un système chaotique est un système aléatoire.",
      juste: false,
      pourquoi: "Faux : un système chaotique est déterministe, mais sensible aux conditions initiales, d'où une imprévisibilité à long terme. Le hasard au sens strict est autre chose.",
    },
    {
      id: "x13", niveau: 2, notions: ["biologie"], type: "qcm",
      question: "L'aile d'un oiseau et l'aile d'un insecte remplissent la même fonction avec des origines différentes. En biologie, c'est…",
      options: [
        o("Une analogie.", "Même fonction, origines différentes (Owen, 1843).", true),
        o("Une homologie.", "L'homologie est l'identité d'origine (le bras de l'homme, l'aile de la chauve-souris)."),
        o("Une endosymbiose.", "L'endosymbiose est l'intégration d'une bactérie dans une cellule hôte."),
      ],
    },
    {
      id: "x14", niveau: 2, notions: ["reduction"], type: "qcm",
      question: "Dans la réduction de Nagel, la « connectabilité » désigne…",
      options: [
        o("La liaison des termes propres de la théorie réduite à ceux de la réductrice par des lois-ponts.", "Sans elle, la dérivation ne peut pas parler des termes de la théorie réduite.", true),
        o("La compatibilité logique des deux théories.", "La compatibilité ne suffit pas à la réduction."),
        o("Le fait qu'on ait des appareils communs aux deux domaines.", "Aucune condition instrumentale n'intervient."),
      ],
    },
    {
      id: "x15", niveau: 2, notions: ["metascience"], type: "qcm",
      question: "Quel modèle des rapports entre science et religion correspond à la formule de Gould sur les « magistères sans recouvrement » ?",
      options: [
        o("L'indépendance.", "Deux domaines distincts (faits et valeurs) qui ne se recouvrent pas.", true),
        o("Le conflit.", "Dans le conflit, les deux se disputent le même territoire."),
        o("L'intégration.", "L'intégration cherche une synthèse, que Gould refuse."),
      ],
    },
    {
      id: "x16", niveau: 2, notions: ["thom"], type: "qcm",
      question: "Dans la lignée de Koyré, d'où Thom fait-il naître la science moderne ?",
      options: [
        o("De la maturation de la notion mathématique de fonction.", "La notion de fonction fonde le concept de loi, puis le déterminisme laplacien.", true),
        o("De l'accumulation d'expériences sans théorie.", "C'est la thèse de Bacon, que Thom critique."),
        o("Du seul progrès des instruments d'observation.", "Pour Thom, les instruments naissent de l'outil mathématique, non l'inverse."),
      ],
    },
    {
      id: "x17", niveau: 3, notions: ["neuro"], type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "Si les systèmes sont indépendants (p), une lésion peut en abolir un seul (q). Or on observe que ce n'est pas le cas (¬q) : modus tollens, valide.",
    },
    {
      id: "x18", niveau: 3, notions: ["neuro"], type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "Affirmation du conséquent : une double dissociation (q) peut aussi résulter d'un réseau non modulaire (Plaut). Invalide.",
    },
    {
      id: "x19", niveau: 3, notions: ["metascience"], type: "statut",
      formule: "p ∨ ¬p",
      explication: "Le tiers exclu est une tautologie de la logique classique : c'est ce que le « tiers inclus » de Lupasco ne remet pas en cause sur le plan de la logique classique.",
    },
    {
      id: "x20", niveau: 3, notions: ["entropie"], type: "nombre",
      question: "Pour 12 molécules indépendantes, quelle est la probabilité de les trouver toutes dans la moitié gauche du récipient, écrite 1 / N ? Donne N.",
      reponse: 4096,
      pourquoi: "Chaque molécule est dans la moitié gauche avec la probabilité 1/2, donc la probabilité est (1/2)^12 = 1/4096.",
    },
    {
      id: "x21", niveau: 3, notions: ["emergence", "reduction"], type: "qcm",
      question: "L'argument de Hamburger (greffe, avalanche) établit surtout que…",
      options: [
        o("L'explication moléculaire en principe n'est pas la prévision en pratique à l'échelle de l'organisme.", "La greffe s'explique par des molécules, mais son sort n'est pas prévisible à partir d'elles.", true),
        o("Les atomes n'existent pas.", "Hamburger admet que montagnes et volcans sont faits d'atomes."),
        o("Le déterminisme est faux.", "Hamburger parle d'une césure de fait, même pour qui est déterministe."),
      ],
    },
    {
      id: "x22", niveau: 3, notions: ["systemes"], type: "qcm",
      question: "Le phénomène par lequel la courbe d'aimantation du fer ne se retrace pas à la désaimantation s'appelle…",
      options: [
        o("L'hystérésis.", "L'état dépend de l'histoire du système, pas seulement de la cause actuelle.", true),
        o("La rémanence.", "La rémanence est la persistance d'un effet après la disparition de sa cause."),
        o("Le chaos.", "Le chaos est une sensibilité aux conditions initiales."),
      ],
    },
    {
      id: "x23", niveau: 3, notions: ["danchin", "idee"], type: "formaliser",
      phrase: "Si le modèle est adéquat et si l'interprétation est correcte, alors la prédiction se réalise.",
      dictionnaire: { p: "Le modèle est adéquat", q: "L'interprétation est correcte", r: "La prédiction se réalise" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "x24", niveau: 3, notions: ["serendipite"], type: "vraifaux",
      affirmation: "Selon Pasteur, le hasard favorise tous les chercheurs de la même manière.",
      juste: false,
      pourquoi: "Faux : dans les champs de l'observation, dit-il, le hasard ne favorise que les esprits préparés. L'accident est reconnu parce qu'on sait déjà quoi regarder.",
    },
    {
      id: "x25", niveau: 3, notions: ["personnes"], type: "qcm",
      question: "Selon Goldstein (1934), un symptôme neurologique exprime…",
      options: [
        o("La réorganisation de l'organisme comme un tout, et pas seulement le déficit.", "L'organisme réagit à la lésion en se réorganisant ; l'analyse de fonctions isolées néglige les compensations.", true),
        o("La seule perte d'un module isolé.", "C'est la lecture par déficits, que Goldstein conteste."),
        o("Un artefact de la mesure.", "Goldstein parle d'un phénomène de l'organisme, non d'un artefact."),
      ],
    },
    {
      id: "x26", niveau: 3, notions: ["idee"], type: "vraifaux",
      affirmation: "L'acronyme OHERIC est de Claude Bernard.",
      juste: false,
      pourquoi: "Faux : c'est un schéma pédagogique scolaire. Bernard parle de l'idée, qu'il présente comme une nécessité au processus obscur, et du doute de l'expérimentateur ; il n'en fait pas une recette.",
    },
    {
      id: "x27", niveau: 3, notions: ["biologie"], type: "qcm",
      question: "La vue de la sélection centrée sur le gène (Dawkins) est surtout…",
      options: [
        o("Une stratégie réductionniste de la biologie évolutive.", "Elle ramène les phénomènes d'organisme ou de groupe à des gènes ; ses critiques rappellent le rôle du contexte.", true),
        o("Une théorie sans rapport avec les niveaux de sélection.", "Elle est justement une réponse à la question des niveaux."),
        o("Une preuve que la sélection de groupe n'existe pas.", "Le débat n'est pas tranché ; Sober et Wilson défendent la sélection multiniveaux."),
      ],
    },
    {
      id: "x28", niveau: 4, notions: ["reduction"], type: "qcm",
      question: "L'argument de la réalisabilité multiple (Putnam, Fodor) vise surtout…",
      options: [
        o("Les lois-ponts simples entre une science de haut niveau et la physique.", "Un même état de haut niveau étant réalisé par des états physiques divers, il n'existe pas de loi-pont simple.", true),
        o("Le réductionnisme méthodologique.", "Il ne critique pas la stratégie d'étudier les parties."),
        o("L'existence de la matière.", "Il ne remet pas en cause le réductionnisme ontologique."),
      ],
    },
    {
      id: "x29", niveau: 4, notions: ["entropie"], type: "qcm",
      question: "Quelle équivoque contient l'argument « l'évolution est impossible, car sous l'entropie le désordre croît » ?",
      options: [
        o("Il applique à la Terre, système ouvert, une loi valable pour les systèmes isolés.", "La Terre reçoit l'énergie solaire et exporte de l'entropie : la formation de structures est compatible avec une hausse de l'entropie totale.", true),
        o("Il confond l'entropie avec l'énergie cinétique.", "Aucune confusion de ce genre n'est en cause."),
        o("Il suppose que le deuxième principe est faux.", "Il l'accepte, mais l'applique mal."),
      ],
    },
    {
      id: "x30", niveau: 4, notions: ["entropie", "metascience"], type: "qcm",
      question: "L'argument « l'idée de téléonomie est formée en vue d'un effet attendu ; donc elle suppose une intention ; donc elle se réfute » est…",
      options: [
        o("Un sophisme génétique : il confond l'origine d'une idée et sa vérité.", "La vérité d'une thèse ne dépend pas de l'intention de qui l'énonce.", true),
        o("Un modus tollens valide.", "Il n'en a pas la forme et la conclusion ne suit pas."),
        o("Une preuve que le vivant est intentionnel.", "Même si l'objection réussissait, elle ne l'établirait pas."),
      ],
    },
    {
      id: "x31", niveau: 4, notions: ["emergence"], type: "vraifaux",
      affirmation: "L'émergence faible signifie qu'une propriété du tout ne s'explique pas, même en principe, par ses parties et leurs interactions.",
      juste: false,
      pourquoi: "Faux : c'est la définition de l'émergence forte. L'émergence faible est explicable en principe par les parties, mais souvent imprévisible sans simulation.",
    },
    {
      id: "x32", niveau: 4, notions: ["neuro"], type: "qcm",
      question: "Que peut répondre un défenseur du localisme à la critique de la modularité massive de Fodor ?",
      options: [
        o("Que Fodor (1983) réserve la modularité aux systèmes d'entrée (perception, langage) et non aux systèmes centraux.", "Il n'a jamais défendu la modularité massive ; le localisme prudent reste compatible avec lui.", true),
        o("Que Fodor est un phrénologue.", "C'est faux : Fodor est un philosophe, auteur de *La modularité de l'esprit* (1983)."),
        o("Que l'imagerie n'a aucune limite.", "Ses limites (seuil, inhibition, lien vasculaire) sont reconnues."),
      ],
    },
    {
      id: "x33", niveau: 4, notions: ["thom", "idee"], type: "qcm",
      question: "Quelle conclusion Thom tire-t-il de sa critique de Bacon ?",
      options: [
        o("L'expérimentation ne dispense pas de penser : prolonger le réel par l'imaginaire est une opération mentale qu'aucun appareil ne remplace.", "C'est la conclusion de son argument, appuyée sur Claude Bernard.", true),
        o("L'expérimentation est inutile.", "Thom n'affirme pas cela."),
        o("L'induction suffit à découvrir les causes.", "C'est précisément l'illusion de Bacon, selon Thom."),
      ],
    },
    {
      id: "x34", niveau: 4, notions: ["pratiques"], type: "qcm",
      question: "Pourquoi, selon Thom, la reproductibilité et l'intérêt d'un fait jouent-ils souvent en sens contraire ?",
      options: [
        o("Le fait intéressant est souvent non générique, donc plus difficile à reproduire.", "Les cas surprenants dépendent de conditions particulières.", true),
        o("Les faits reproductibles sont toujours faux.", "Aucun rapport."),
        o("L'intérêt est purement économique.", "L'intérêt peut aussi être théorique."),
      ],
    },
    {
      id: "x35", niveau: 4, notions: ["biologie"], type: "vraifaux",
      affirmation: "Le transfert horizontal de gènes montre que l'arbre de vie n'a aucune valeur.",
      juste: false,
      pourquoi: "Faux : l'arbre reste un bon modèle pour de grandes parties du vivant (animaux, plantes). Le transfert horizontal oblige à le nuancer, surtout à la base du vivant, où il ressemble plutôt à un réseau.",
    },
    {
      id: "x36", niveau: 5, notions: ["metascience"], type: "qcm",
      question: "Que reproche-t-on à l'argument du « géocentrisme épistémique » ?",
      options: [
        o("De confondre le réductionnisme méthodologique (la méthode ne retient que le mesurable) avec le réductionnisme métaphysique (seul le mesurable existe).", "La science, comme méthode, n'affirme pas la seconde thèse ; l'auteur dénonce justement ce passage comme dogme.", true),
        o("D'utiliser le système de Tycho Brahé.", "Ce n'est qu'une comparaison de l'auteur."),
        o("De nier que Copernic ait existé.", "Aucun rapport."),
      ],
    },
    {
      id: "x37", niveau: 5, notions: ["reduction"], type: "validite",
      premisses: ["(p ∧ q) → r", "p", "¬r"],
      conclusion: "¬q",
      explication: "Si la théorie réductrice (p) et les lois-ponts (q) entraînent la loi réduite (r), que p est vraie et que r est fausse, alors q est faux : au moins une des prémisses de la dérivation est fausse, et p étant acceptée, ce sont les lois-ponts.",
    },
    {
      id: "x38", niveau: 5, notions: ["danchin"], type: "vraifaux",
      affirmation: "Danchin reproche à Popper de croire qu'on réfute un modèle par un simple argument logique.",
      juste: true,
      pourquoi: "Vrai : pour Danchin, un modèle repose sur l'acceptation collective de son adéquation au réel ; la réfutation est un processus complexe, historique et social, non une opération purement logique. Popper répond qu'il reconnaît le rôle des conventions pour les énoncés de base.",
    },
    {
      id: "x39", niveau: 5, notions: ["systemes"], type: "qcm",
      question: "Un thermostat qui compare la température mesurée à la consigne et corrige l'écart est un exemple de…",
      options: [
        o("Rétroaction négative.", "La boucle réduit l'écart à la consigne : c'est la régulation (homéostasie).", true),
        o("Rétroaction positive.", "La rétroaction positive amplifie l'écart (emballement)."),
        o("Hystérésis.", "L'hystérésis est une dépendance à l'histoire, non la régulation par boucle."),
      ],
    },
  ],
};
