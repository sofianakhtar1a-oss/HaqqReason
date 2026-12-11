import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lingAnalogieEmprunts: Chapitre = {
  id: "ling-analogie-emprunts",
  titre: "Analogie, formation des mots et emprunts (linguistique)",
  resume:
    "Comment une langue fabrique et renouvelle ses mots selon Dauzat (1912) et ce que la linguistique en a corrigé : l'analogie (la quatrième proportionnelle), l'onomatopée, le redoublement, la composition, la dérivation, les suffixes, les sigles, les emprunts, les mots savants et les calques, l'assimilation des mots étrangers, les langues spéciales et les argots.",
  notions: [
    { id: "analogie", nom: "L'analogie linguistique : former une forme sur le modèle d'une autre (quatrième proportionnelle)" },
    { id: "direction", nom: "Le sens de l'analogie : unification, nivellement, extension, tendances" },
    { id: "implantation", nom: "Quand une innovation s'installe : cause commune, réaction sociale ; la thèse de Meillet sur la « civilisation »" },
    { id: "onomatopee", nom: "L'onomatopée et le symbolisme phonétique" },
    { id: "redoublement", nom: "Le redoublement et la métathèse" },
    { id: "abreviation", nom: "Abréviation, sigle, acronyme, mot-valise" },
    { id: "composition", nom: "La composition : juxtaposition, ordre des éléments, fossiles de la syntaxe" },
    { id: "derivation", nom: "La dérivation : préfixes, suffixes, parasynthèse, productivité, blocage, renforcement" },
    { id: "datation", nom: "Dater un mot par la dérivation : les réactifs phonétiques" },
    { id: "emprunt", nom: "L'emprunt : types, hiérarchie des éléments empruntés, suffixes d'origine étrangère" },
    { id: "voies", nom: "Les voies de l'emprunt : contacts, prestige, langues de métier, stratification sociale" },
    { id: "savant", nom: "Mots savants, doublets, nomenclatures, calques" },
    { id: "assimilation", nom: "L'assimilation des emprunts : adaptation des sons, étymologie populaire" },
    { id: "speciales", nom: "Langues spéciales et argots : institution du groupe, procédés conscients" },
    { id: "circulation", nom: "Va-et-vient entre langues spéciales et langue générale : restriction et élargissement" },
  ],
  sections: [
    // =====================================================================
    {
      id: "analogie",
      titre: "L'analogie : former sur un modèle",
      blocs: [
        {
          b: "p",
          t: "Une langue ne change pas seulement par ses sons. Elle refait aussi ses formes : on corrige un mot irrégulier sur un mot régulier, on invente un nom sur le patron d'un autre. Dauzat range ces refontes sous un seul mot, l'**analogie**, et en fait, avec les lois phonétiques (voir le chapitre « Sons, lois phonétiques et écriture (linguistique) »), l'un des deux grands moteurs de l'évolution des formes. Les néo-grammairiens en avaient fait le second pilier de leur système (voir « Linguistique : naissance et courants (Dauzat) »). Ce chapitre donne la théorie complète de l'analogie, puis passe aux autres façons dont une langue se procure des mots : formations spontanées, composition et dérivation, emprunts, créations savantes, langues spéciales.",
        },
        {
          b: "def",
          titre: "analogie (en linguistique)",
          t: [
            "L'**analogie** est la création ou la modification d'une forme sur le modèle d'une ou de plusieurs autres formes de la langue.",
            "Elle procède par **association** : le locuteur perçoit que des mots se répondent (même fonction, même place dans un paradigme) et prolonge cette régularité à un mot qui ne la suivait pas encore.",
          ],
        },
        { b: "h", t: "L'enfant, l'histoire et l'inconscience" },
        {
          b: "p",
          t: "Dauzat part de ce que chacun a entendu. Un petit enfant dit *il a prendu* pour *il a pris*, *vous boivez* pour *vous buvez*, *je suirai* pour *je serai* (sur *je suis*), *le peinteur* pour *le peintre* (sur *chanteur*). Ces formes contredisent l'usage des adultes, que l'enfant cherche pourtant à imiter. Ce ne sont ni des trous de mémoire ni des inventions voulues : ce sont des généralisations d'un schéma qui marche ailleurs.",
        },
        {
          b: "p",
          t: "L'histoire de la langue offre les mêmes formations, devenues la norme. L'ancien français *vendrai* et *tendrai* sont devenus *viendrai* et *tiendrai* sur le modèle de *viens* et *tiens*, qui avaient la diphtongue. Les adultes d'autrefois ont fait ce que fait l'enfant d'aujourd'hui.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les enfants d'aujourd'hui créent des formes analogiques sans le savoir. (prémisse 1)",
            "Les mêmes types de formes (*viendrai*, *tiendrai*) ont été créés dans le passé de la langue. (prémisse 2)",
            "Donc ce sont des phénomènes de même nature, et l'on peut raisonner de l'un à l'autre : les adultes d'autrefois ne savaient pas plus ce qu'ils faisaient. (conclusion de Dauzat : l'analogie est **inconsciente**)",
          ],
        },
        {
          b: "rem",
          titre: "Un raisonnement par ressemblance",
          t: "Le raisonnement de Dauzat est lui-même une analogie, au sens du raisonnement : il conclut de la ressemblance entre deux situations à la ressemblance de leur nature. Il est plausible, mais il ne prouve rien d'absolu. On sait aujourd'hui que les locuteurs peuvent créer des analogies **à dessein** (jeux de mots, néologismes comme *indécorable*, publicité). Retiens la thèse modérée : l'analogie ordinaire se fait sans que le locuteur la remarque, parce qu'elle prolonge une habitude.",
        },
        { b: "h", t: "La quatrième proportionnelle" },
        {
          b: "def",
          titre: "quatrième proportionnelle (proportion analogique)",
          t: [
            "Le schéma classique de l'analogie est une **proportion à quatre termes** : *a est à b comme c est à x*. Les trois premiers termes existent ; le quatrième est la forme nouvelle que l'esprit calcule.",
            "Dauzat décrit un triple point d'appui : la forme à refaire s'appuie sur une autre forme **du même mot** et sur **deux formes parallèles** d'un mot de même fonction.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "*bel* : *belle* = *fort* : *x*", t: "x = *forte*. L'ancien français disait *une grand mère*, *une fort ville* : les adjectifs venus des mots latins en *-is* (*grandis*, *fortis*) avaient la même forme aux deux genres. Les fossiles *grand-mère* et *grand-rue* en gardent la trace. Le modèle *bel / belle* a imposé le féminin en *-e*." },
            { titre: "*fort* : *forte* = *vert* : *x*", t: "x = *verte*. Le second appui montre que la proportion se fait sur deux paires à la fois : on ne refait pas *verte* sur *belle* seulement, mais sur la régularité de plusieurs adjectifs." },
            { titre: "*vendre* : *vendu* = *prendre* : *x*", t: "x = *prendu*. La proportion est correcte, mais la langue a gardé *pris* : une analogie peut aboutir à une forme que l'usage refuse. C'est l'enfant qui la produit, l'adulte qui la corrige." },
            { titre: "*pardonner* : *impardonnable* = *décorer* : *x*", t: "x = *indécorable*. C'est l'exemple de Saussure : une forme inédite peut être créée sans avoir jamais été entendue, pourvu que la proportion existe." },
          ],
        },
        {
          b: "histoire",
          titre: "Saussure : l'analogie, création et non changement",
          t: "Dans le *Cours de linguistique générale* (1916, publié après la mort de Ferdinand de Saussure par ses élèves), l'analogie occupe un chapitre entier de la partie sur la linguistique diachronique. Saussure en tire deux leçons. D'abord, l'analogie est une **création** et non un simple changement : une forme comme *indécorable* naît dans la parole d'un individu, et n'entre dans la langue que si elle s'y installe. Ensuite, elle est le principe qui permet à la langue de **produire** des formes jamais entendues. La même mécanique explique la créativité et la régularisation.",
        },
        { b: "h", t: "Trois sens du mot analogie" },
        {
          b: "p",
          t: "Le mot *analogie* a plusieurs sens en philosophie, et le contexte seul dit lequel est en jeu. Voici les trois principaux, pour qu'on ne les confonde pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Analogie linguistique (ce chapitre)", t: "Une forme est créée ou refaite sur le modèle d'une autre. Elle **produit** un mot ou une flexion. L'unité de preuve est la proportion de formes." },
            { titre: "Analogie comme raisonnement (tamthīl, qiyās juridique)", t: "On conclut qu'une chose a une propriété ou un statut parce qu'elle ressemble à une autre qui l'a, sur la base d'un point commun jugé pertinent. Elle **infère** un jugement. Voir le chapitre « Induction, analogie, absurde » de la logique « La logique arabe classique (manṭiq) », et « Les schémas d'argumentation, un par un » de la logique « Argumentation formelle »." },
            { titre: "Analogie de l'être (tashkīk, analogia entis)", t: "Un même terme (« existence », « blanc ») se dit de plusieurs choses selon un ordre d'antériorité ou de degré. C'est un fait de signification, étudié sous le nom de *mushakkik* dans le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) »." },
          ],
        },
        {
          b: "piege",
          titre: "Ne pas confondre les analogies",
          t: "La régularisation d'un féminin et la déduction juridique par *qiyās* ont une forme voisine (*a est à b comme c est à x*) mais pas le même objet ni le même test. La première invente un mot ; le second cherche si une **cause** (ʿilla) commune justifie d'étendre un jugement. Une analogie linguistique peut être « fausse » (*prendu*) sans qu'on la dise invalide : elle n'est pas rejetée par la logique, mais par l'usage.",
        },
        {
          b: "histoire",
          titre: "De l'analogie des grammairiens grecs au qiyās des grammairiens arabes",
          t: [
            "Le mot est ancien. Les grammairiens antiques s'affrontaient sur la question de savoir si la langue obéit à des règles ou à l'usage capricieux : **analogistes** (Alexandrie, autour d'Aristarque, qui cherchent des paradigmes réguliers) contre **anomalistes** (Pergame, à la suite des stoïciens et de Cratès de Mallos). Varron en discute dans le *De lingua Latina*, et Jules César écrivit un traité *De analogia* aujourd'hui perdu. Dans la querelle, « analogie » veut dire régularité de la langue.",
            "La tradition grammaticale arabe a fait du **qiyās** (analogie) un instrument central. Les grammairiens de Baṣra le privilégient : à partir de ce que les Arabes ont dit, on étend à des cas non attestés par proportion (c'est ainsi qu'on forme le participe actif ou le nom d'instrument d'un verbe nouveau). Ceux de Kūfa donnent plus de poids à la donnée attestée (*samāʿ*). Ibn al-Anbārī (m. 577/1181) a consacré à cette question un traité de méthode grammaticale, *Lumaʿ al-adilla*. Ibn Jinnī (m. 392/1002) résume la position d'ouverture : ce qu'on forme par analogie sur la parole des Arabes appartient encore à leur parole.",
            "Les juristes-théologiens (uṣūliyyūn) ont posé une question voisine à propos du lexique : le qiyās peut-il **établir un mot** ? Peut-on, par exemple, appeler *khamr* (vin) tout jus fermenté qui enivre, ou appeler « voleur » (*sāriq*) celui qui dépouille les tombes, en étendant le mot de l'un à l'autre à cause d'un trait commun ? La position majoritaire que rapportent les manuels le refuse, car les mots sont posés et transmis ; d'autres l'admettent. Le débat est un cas de frontière entre l'analogie qui crée un mot et l'analogie qui juge (voir le chapitre « Le langage et le signe » pour la question de l'origine des mots).",
          ],
        },
        {
          b: "retenir",
          t: [
            "L'analogie refait ou crée une forme par une proportion à quatre termes : *a : b = c : x*.",
            "L'enfant et l'histoire de la langue produisent les mêmes formes (*viendrai*, *prendu*) : d'où la thèse de l'inconscience, qui est une inférence plausible, non une preuve.",
            "Pour Saussure, l'analogie est une création de la parole qui peut s'installer dans la langue.",
            "À ne pas confondre : l'analogie qui forme (linguistique), celle qui infère (tamthīl, qiyās juridique), celle qui ordonne des sens (tashkīk).",
          ],
        },
      ],
    },
    // =====================================================================
    {
      id: "sens-limites",
      titre: "Sens, limites et théories de l'analogie",
      blocs: [
        { b: "h", t: "Une fonction, une marque" },
        {
          b: "def",
          titre: "principe d'unification (« une fonction, une marque »)",
          t: "Dauzat décrit le sens général de l'analogie comme une **unification** : quand une même fonction grammaticale a plusieurs marques, la langue tend à n'en garder qu'une. La régularisation ne crée pas du neuf : elle aligne. Le principe est un principe d'économie, qu'on retrouvera dans plusieurs théories modernes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nivellement", t: "Une alternance disparaît à l'intérieur d'un paradigme : *nous buvons / ils boivent* tend vers *ils buvent*. On supprime des variantes d'un même mot." },
            { titre: "Extension", t: "Un modèle productif gagne des mots qui ne le suivaient pas : l'enfant qui dit *il a prendu* étend le participe en *-u*. On ajoute des mots à un patron." },
            { titre: "Remodelage", t: "Une forme est refaite sur une autre qui lui ressemble de sens ou de fonction : *viendrai* sur *viens*. L'une des deux formes change pour se rapprocher de l'autre." },
          ],
        },
        { b: "h", t: "Dans quel sens l'analogie joue-t-elle ?" },
        {
          b: "p",
          t: "Dauzat insiste sur un point : le sens de la régularisation n'est pas le même partout. Une langue choisit, sans le savoir, un **axe de symétrie** sur lequel aligner ses formes. Pour les verbes, l'alignement peut suivre l'axe des **personnes** (une personne se règle sur une autre au même temps : *vous boivez* sur *ils boivent*) ou l'axe des **temps** (un temps se règle sur un autre à la même personne : *je suirai* sur *je suis*, *viendrai* sur *viens*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le masculin l'emporte", t: "Le français populaire de Paris refait le féminin sur le masculin : *maline* sur *malin*, *châtaine* sur *châtain*. En ancien français, *châtel* a cédé la place à *château*, dont la finale vient du pluriel *-aus* : c'est le pluriel qui a servi de modèle." },
            { titre: "Le féminin l'emporte", t: "Dans des patois du Midi, c'est l'inverse : le masculin est refait sur le féminin (*dzente*, « joli », sur *dzento*, au lieu de *dzent*)." },
            { titre: "Forces concurrentes", t: "Dans le même parler, deux sens peuvent coexister selon la catégorie de mots, la fréquence, l'âge du locuteur. Il n'y a pas de loi universelle de direction." },
          ],
        },
        { b: "h", t: "Contre la destruction phonétique : la reconstruction" },
        {
          b: "p",
          t: "Dauzat voit dans l'analogie la réponse de l'esprit à la phonétique. Les changements de sons **désorganisent** les flexions : ils confondent des formes qu'on distinguait ou séparent des formes qu'on unifiait. Les infinitifs latins en *-ēre* aboutissent tantôt à *-ir* (*placēre* → *plaisir*), tantôt à *-oir* (*debēre* → *devoir*). La langue **réagit** par un travail psychique inconscient qui reconstruit le système. D'où sa formule : la phonétique détruit, l'analogie reconstruit. Il ajoute que le français et l'anglais, « passifs », laissent tomber leurs flexions, tandis que les langues du Midi réagissent.",
        },
        {
          b: "piege",
          titre: "Ce que Dauzat dit trop vite",
          t: "L'opposition « physiologique détruit / psychique reconstruit » est commode, mais l'image d'une langue « passive » ou « active » n'est qu'une métaphore. La perte des flexions du français ou de l'anglais s'explique par des contacts de populations, des accents, des changements de syntaxe, non par une passivité. Et l'analogie ne reconstruit pas toujours : elle peut ajouter des irrégularités (par des croisements) ou détruire un système cohérent en le simplifiant.",
        },
        { b: "h", t: "Régularité de l'analogie et résistances" },
        {
          b: "p",
          t: "Dauzat compare le « moment psychologique » de l'analogie au moment physiologique de la phonétique, mais il note une différence capitale. Une loi phonétique, dans la conception de son temps, touche **tous** les mots à la fois (voir « Sons, lois phonétiques et écriture (linguistique) »). L'analogie gagne par **contagion** progressive : un mot, puis un autre, avec des **résidus**. Les flexions échappent donc au principe de constance. La recherche ultérieure a montré que des changements de sons eux-mêmes peuvent se propager mot à mot (**diffusion lexicale** : voir « Linguistique : naissance et courants (Dauzat) », section « Objections et écoles »), ce qui rapproche les deux cas.",
        },
        {
          b: "p",
          t: "L'influence littéraire et scolaire enraye certaines analogies. Des formes comme *neufe* (féminin de *neuf*) ou *boivons* (pour *buvons*) restent cantonnées au langage enfantin ou populaire, parce que le modèle de l'écrit et de l'école les corrige. La correction a son revers, l'**hypercorrection** : par crainte de la faute, le locuteur applique une règle là où elle n'a pas lieu (voir « Sons, lois phonétiques et écriture (linguistique) », section « Écriture et orthographe »).",
        },
        { b: "h", t: "Les sorts d'une innovation" },
        {
          b: "p",
          t: "Toute innovation enfantine ne devient pas un changement. Dauzat pose les conditions de son implantation.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les innovations de l'enfant sont d'abord **corrigées ou ridiculisées** : la plupart disparaissent. (prémisse 1)",
            "Elles s'implantent si une **cause profonde commune** les produit chez la majorité d'une génération : tous les enfants butent sur la même difficulté. (condition 1)",
            "Et si le milieu **réagit peu** : c'est le cas surtout pour la prononciation, que l'adulte corrige mal parce qu'il l'entend à peine. (condition 2)",
            "Sinon, elles restent des **accidents individuels** : le *peinteur* de la fillette ne survit pas à la petite enfance. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Ce que la linguistique a corrigé",
          t: [
            "Le schéma de Dauzat est un point de départ. Weinreich, Labov et Herzog (1968), dont le problème de l'*actuation* est présenté dans « Sons, lois phonétiques et écriture (linguistique) », ont posé la question dans toute sa précision : comment un changement **commence** (*actuation*), par où il **passe** (*transition*), comment il s'insère dans le système (*embedding*) et comment la communauté l'évalue (*evaluation*). Ils ajoutent les **contraintes** qui pèsent sur lui. Leur apport majeur est de montrer que la **variation** est la condition du changement : un changement est une variante qui se généralise.",
            "Le rôle exclusif de l'enfant est lui aussi discuté. Une partie du changement vient des adolescents et des adultes, et des travaux comme ceux de James et Lesley Milroy (1985) montrent que des innovations se propagent par les **réseaux** de relations (les liens faibles entre groupes sont de bons vecteurs). L'idée de Dauzat, selon laquelle les enfants refont la langue de génération en génération, reste vraie mais partielle.",
          ],
        },
        { b: "h", t: "Une thèse de Meillet corrigée : civilisation et flexions" },
        {
          b: "p",
          t: "Dauzat rapporte, à la suite d'Antoine Meillet, une thèse sur le rapport entre l'état d'une société et la structure de sa langue : le **duel** (forme grammaticale distincte pour « deux ») disparaîtrait avec un état de civilisation avancé, et la simplification des flexions serait maximale en français et en anglais, langues de peuples très « civilisés ». Meillet développe ces idées dans ses études rassemblées dans *Linguistique historique et linguistique générale* (1921).",
        },
        {
          b: "piege",
          titre: "Une thèse évolutionniste dépassée",
          t: [
            "La linguistique moderne rejette l'idée qu'une langue puisse être plus ou moins « évoluée ». Edward Sapir l'avait déjà dit dans *Language* (1921) : du point de vue de la forme, il n'y a pas de hiérarchie entre les langues des sociétés complexes et celles des petites sociétés. Des langues de peuples sans écriture ont des systèmes verbaux d'une grande complexité (verbes à de nombreux préfixes en navajo, mots-phrases des langues inuit). Et l'arabe classique, langue d'une civilisation brillante, conserve le duel (*muthannā*).",
            "Ce qui varie est autre chose. Peter Trudgill (*Sociolinguistic Typology*, 2011) et Gary Lupyan et Rick Dale (2010) ont montré que les flexions tendent à s'alléger dans les langues parlées par de grandes communautés qui ont connu beaucoup de contacts, notamment des adultes qui apprennent la langue seconde, et à se conserver dans les petites communautés stables. Cette corrélation ne concerne pas le « niveau de civilisation » : elle concerne l'apprentissage et le contact.",
          ],
        },
        {
          b: "retenir",
          t: [
            "L'analogie unifie : une fonction, une marque ; on distingue nivellement (supprimer des alternances), extension (étendre un modèle) et remodelage (rapprocher deux formes).",
            "Son sens varie selon la langue : le masculin l'emporte à Paris, le féminin dans des patois du Midi.",
            "Une innovation s'implante si elle a une cause commune à une génération et rencontre peu de réaction ; la sociolinguistique ajoute que les réseaux et la variation comptent.",
            "La thèse « civilisation avancée = flexions simplifiées » est abandonnée ; ce qui joue est le contact et l'apprentissage par des adultes.",
          ],
        },
      ],
    },
    // =====================================================================
    {
      id: "spontane",
      titre: "Formations spontanées : onomatopée, redoublement, métathèse",
      blocs: [
        { b: "h", t: "L'onomatopée" },
        {
          b: "def",
          titre: "onomatopée",
          t: [
            "Une **onomatopée** est un mot formé pour imiter un bruit ou un cri : *glouglou*, *tic-tac*, *coucou*, *cocorico*.",
            "On distingue l'onomatopée **primaire**, qui imite directement un son (*tic-tac*, *boum*), et l'onomatopée **secondaire**, un mot qu'un bruit a inspiré et qui est entré dans la langue comme les autres (*craquer*, *murmurer*, *cliquetis*, *chuchoter*).",
          ],
        },
        {
          b: "p",
          t: "On a souvent tenu l'onomatopée pour le mode de formation **primitif** du langage. Dauzat est prudent : la science ne peut ni confirmer ni infirmer cette hypothèse ; l'onomatopée joue un rôle restreint dans les langues anciennes comme dans les langues actuelles, et on ne doit l'invoquer qu'à défaut de toute autre explication. La théorie de l'origine du langage par imitation des cris (que Max Müller a raillée sous le nom de « *bow-wow* ») est exposée dans « Linguistique : naissance et courants (Dauzat) », section « Origine du langage », et la question de l'origine révélée ou conventionnelle des mots dans « Le langage et le signe ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le chien", t: "*Ouaf* (français), *woof* (anglais), *wau wau* (allemand), *guau* (espagnol), *hau hau* (polonais) : chaque langue filtre le même aboiement par son système de sons." },
            { titre: "Le coq", t: "*Cocorico*, *cock-a-doodle-doo*, *kikeriki* (allemand), *kukeleku* (néerlandais) : l'imitation est réelle, mais l'oreille de chaque langue la remodèle." },
            { titre: "Le coucou", t: "*Coucou*, *cuckoo*, *Kuckuck* : un des rares cas où les langues voisines se ressemblent beaucoup, parce que le cri est très net et le mot ancien." },
          ],
        },
        {
          b: "rem",
          titre: "Pourquoi l'onomatopée prouve moins qu'on ne croit",
          t: "Deux faits limitent l'argument. D'abord, les onomatopées sont **conventionnelles** : la diversité des mots pour un même cri montre que la langue impose son filtre. Ensuite, des mots qui paraissent onomatopéiques ne le sont pas à l'origine : Saussure rappelle que *fouet* (du latin *fagus*, « hêtre ») et *glas* (du latin *classicum*, « sonnerie de trompette ») ont pris leur sonorité imitative par l'évolution phonétique. L'impression d'harmonie imitative est souvent seconde.",
        },
        { b: "h", t: "Le symbolisme phonétique" },
        {
          b: "p",
          t: "Faut-il aller plus loin et admettre un lien naturel entre certains sons et certains sens ? Dauzat critique les exemples de Camille Monier, qui voulait que des sons gutturaux expriment les choses agréables ou désagréables : les exemples qu'il donne sont malheureux, car les mots qui expriment la douceur ont eu un *k* (le latin *dulcis*, d'où *doux*) et le mot *amer* a un *r*. Il n'y a pas de correspondance régulière entre un son et un sens.",
        },
        {
          b: "p",
          t: "Cela n'exclut pas un symbolisme sonore **limité**. Edward Sapir (1929) a fait choisir à des sujets entre *mil* et *mal* pour nommer une grande ou une petite table : ils attribuent plus souvent la petitesse à la voyelle *i*. Wolfgang Köhler (*Gestalt Psychology*, 1929) a présenté des pseudo-mots (*takete*, *maluma*) à rapprocher de formes pointues ou arrondies. L'expérience est devenue célèbre sous la forme *bouba / kiki*, due à Vilayanur Ramachandran et Edward Hubbard (2001). Les résultats sont solides et dépendent des consonnes et des voyelles ; un essai auprès des Himba de Namibie, peuple sans écriture (Andrew Bremner et ses collègues, 2013), a retrouvé un effet semblable, ce qui écarte l'explication par la seule lecture des lettres. Une étude de Damián Blasi et ses collègues (2016) sur des milliers de langues a relevé des tendances statistiques (le mot « nez » contient plus souvent un *n*) sans en faire une loi.",
        },
        {
          b: "histoire",
          titre: "Platon, Ibn Jinnī et la justesse des noms",
          t: "Le débat est ancien. Dans le *Cratyle*, Platon fait discuter la thèse d'une justesse naturelle des noms (Cratyle) et celle de la convention (Hermogène). Chez les grammairiens arabes, Ibn Jinnī (m. 392/1002), dans *al-Khaṣāʾiṣ*, soutient que les sons des mots correspondent souvent aux sens : il remarque par exemple que *khaḍima* (manger un aliment humide, comme un fruit) et *qaḍima* (manger un aliment sec) diffèrent par une consonne douce ou dure, comme les deux manières de manger. Il admet aussi, comme une hypothèse recevable parmi d'autres, que la langue ait commencé par l'imitation des bruits de la nature. Mais il ne fait pas de ce lien une loi : l'argument vaut comme motivation partielle de certains mots.",
        },
        {
          b: "rem",
          titre: "Idéophones",
          t: "Beaucoup de langues (japonais, langues d'Afrique de l'Ouest) ont une classe de mots à part, les **idéophones** (Mark Dingemanse, 2012), qui peignent un son, un mouvement, une texture (*pika-pika* en japonais pour ce qui scintille). Ils sont à mi-chemin de l'onomatopée et du mot ordinaire.",
        },
        { b: "h", t: "Le redoublement" },
        {
          b: "def",
          titre: "redoublement (réduplication)",
          t: "Le **redoublement** est la répétition d'une syllabe ou d'un mot pour former une nouvelle forme : *cri-cri*, *bébé*, *joujou*, *dodo*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un procédé grammatical ancien", t: "En grec, le **parfait** redouble la consonne initiale (*luō* « je délie », *leluka* « j'ai délié »), et le présent *gignōskō* « je connais » comporte un redoublement. En latin, *cecidi* (de *cado*), *dedi* (de *do*). Victor Henry y voyait la trace d'un bégaiement émotif." },
            { titre: "Une marque de pluriel ou d'intensité", t: "En indonésien, *orang-orang* « des gens » (de *orang*, « personne »). En arabe, les verbes à racine redoublée (*zalzala* « secouer », *waswasa* « murmurer des suggestions ») expriment le mouvement répété. Le nom *zilzāl* (le séisme), qui a donné son nom à la sourate 99 (*al-Zalzala*), est de cette famille." },
            { titre: "Un procédé affectif", t: "En français, il se limite au langage enfantin et caressant : *fifille*, *mémère*, *Fonfon* (*Alphonse*), *Nénesse* (*Ernest*). L'initiale vocalique tombe (*Alphonse* → *Fonfon*). L'italien et l'espagnol préfèrent les diminutifs (*-ino*, *-ito*)." },
          ],
        },
        {
          b: "piege",
          titre: "Une erreur de la source",
          t: "Dauzat cite l'allemand *gegangen* comme exemple de redoublement. C'est inexact : le *ge-* du participe passé allemand est un **préfixe** d'origine ancienne, non une répétition de la syllabe initiale du verbe (*gehen*). Le redoublement vrai se voit en grec ou en latin.",
        },
        { b: "h", t: "La métathèse" },
        {
          b: "def",
          titre: "métathèse",
          t: "La **métathèse** est l'échange de place de deux sons dans un mot. Spontanée, c'est un accident de prononciation, défini avec ses exemples dans « Sons, lois phonétiques et écriture (linguistique) », section « Lois phonétiques ». Conscient, c'est un procédé de formation d'argot.",
        },
        {
          b: "p",
          t: "Dauzat date l'usage conscient de la métathèse de la fin du XVIe siècle, dans la *germanía* espagnole (l'argot des malfaiteurs) : *pecho* devient *chepo*, *pelar* devient *lepar*, *plato* devient *taplo*. Le procédé s'étend ensuite à d'autres argots, jusqu'au *verlan* du français moderne, qui retourne les syllabes de *l'envers*. Voir la dernière section de ce chapitre.",
        },
        {
          b: "retenir",
          t: [
            "L'onomatopée est un fait réel mais restreint ; on ne l'invoque qu'à défaut d'autre explication. Ses mots sont conventionnels, filtrés par chaque langue.",
            "Le symbolisme phonétique universel est faux ; un symbolisme limité et statistique existe (Sapir, Köhler, Ramachandran et Hubbard, Blasi).",
            "Le redoublement est grammatical en grec et en latin, affectif en français. Le *ge-* allemand n'en est pas.",
            "La métathèse est un accident phonétique ou, depuis le XVIe siècle, un procédé conscient d'argot.",
          ],
        },
      ],
    },
    // =====================================================================
    {
      id: "composition",
      titre: "Composer, dériver, abréger",
      blocs: [
        {
          b: "p",
          t: "Pour désigner une réalité nouvelle, une langue dispose d'abord de ses propres moyens : combiner des mots, ajouter des éléments à un mot, ou le raccourcir. Dauzat les décrit dans l'ordre de la composition, de la dérivation, de l'abréviation et du sigle.",
        },
        {
          b: "def",
          titre: "vocabulaire de la morphologie constructionnelle",
          t: [
            "Un **morphème** est la plus petite unité qui porte un sens ou une fonction (*in-*, *-able*, *chant-*). Une **base** est l'élément auquel s'ajoutent d'autres éléments ; un **affixe** (préfixe avant, suffixe après) s'ajoute à une base.",
            "Trois procédés s'opposent. La **flexion** change la forme d'un mot selon sa fonction (*chante*, *chantons*). La **dérivation** forme un nouveau mot par affixe (*chanteur*). La **composition** réunit deux mots (*chauve-souris*). Dauzat range les préfixes dans la composition ; la linguistique actuelle les range dans la dérivation (on parle d'**affixation**).",
          ],
        },
        { b: "h", t: "La composition par juxtaposition" },
        {
          b: "p",
          t: "Les langues germaniques composent sans mesure : l'allemand *Wasserträger* juxtapose *Wasser* (eau) et *Träger* (porteur). Le français s'en accommode mal : il préfère la périphrase *porteur d'eau* et a longtemps jugé étrange un composé comme *soc brise-guérets* (le soc qui brise les terres en friche). Les mots composés fossilisent la syntaxe d'un état ancien : **l'ordre des éléments** y reflète celui de la phrase d'autrefois.",
        },
        {
          b: "cartes",
          items: [
            { titre: "*chauve-souris*", t: "L'adjectif avant le nom : un ordre que le français a gardé dans des composés alors que la phrase libre place l'adjectif après (*une souris chauve*)." },
            { titre: "*mardi*", t: "Du latin *Martis dies*, « de Mars le jour » : le complément précède le nom, comme dans l'allemand *Wasserträger*. Dans la phrase française, on dirait « jour de Mars »." },
            { titre: "*Hôtel-Dieu*, *belle-de-nuit*", t: "*Hôtel-Dieu* garde l'ancien génitif sans préposition (« l'hôtel de Dieu ») ; *belle-de-nuit* est une fleur dont le nom est devenu un seul mot." },
          ],
        },
        {
          b: "rem",
          titre: "Un classement moderne",
          t: "On distingue les composés **endocentriques** (le tout est un type de l'un des éléments : *timbre-poste* est un timbre) et **exocentriques** (aucun élément ne dit ce qu'est le tout : *tourne-vis* est un outil, non un vis ; *rouge-gorge* est un oiseau, non une gorge). La grammaire sanskrite de Pāṇini avait déjà ce vocabulaire (*tatpuruṣa*, *bahuvrīhi*, *dvandva*), que la linguistique générale a repris.",
        },
        {
          b: "rem",
          titre: "Le naḥt arabe et l'ishtiqāq",
          t: "Les grammairiens arabes ont décrit deux procédés remarquables. Le **naḥt** (« taille », « sculpture ») forme un verbe à partir des initiales d'une formule : *basmala* (de *bismi llāhi l-raḥmāni l-raḥīm*), *ḥamdala* (de *al-ḥamdu li-llāh*), *ḥawqala* (de *lā ḥawla wa-lā quwwata illā bi-llāh*). C'est un mélange de composition et d'abréviation. L'**ishtiqāq** (dérivation) décrit les mots tirés d'une racine de trois consonnes selon des schémas : Ibn Jinnī y distingue plusieurs degrés (voir « Dialectes, familles de langues et étymologie (linguistique) », section « Étymologie »).",
        },
        {
          b: "def",
          titre: "critère de Bréal (le composé comme idée simple)",
          t: [
            "Michel Bréal propose un critère pour savoir quand deux mots sont **fondus** en un composé : malgré la présence de deux termes, l'esprit n'y voit plus qu'**une seule idée**. *Porte-monnaie* n'évoque pas quelqu'un qui porte de la monnaie : c'est un objet. Le critère est psychologique, non graphique : le trait d'union est une convention d'écriture, non une preuve.",
            "Dauzat le complète par un classement qui sert de grille à toute la morphologie constructionnelle : les suffixes se classent par leur **valeur** et leur **vitalité** (s'en forme-t-il encore ?), les préfixes par leur **degré d'indépendance** (un préfixe comme *sur-* est encore une préposition, *re-* ne l'est plus), les composés par **juxtaposition**, avec un ordre des termes fixé par l'ordre habituel de l'époque.",
          ],
        },
        {
          b: "rem",
          titre: "Le mot composé en logique arabe",
          t: "La logique arabe pose une question voisine, dans un autre but : un mot composé dont les parties ne signifient pas séparément (un nom propre comme *ʿAbd Allāh*, pris comme nom d'une personne) est-il un mot simple ? Voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) », section « Le mot : simple ou composé, universel ou particulier ». Le critère de Bréal est la version du linguiste de la même idée : on juge de la simplicité d'un mot par ce que l'esprit y voit.",
        },
        { b: "h", t: "Préfixes, suffixes, parasynthèse" },
        {
          b: "def",
          titre: "parasynthèse",
          t: "Un mot **parasynthétique** est formé en ajoutant **à la fois** un préfixe et un suffixe à une base, sans que la forme avec le seul préfixe ou le seul suffixe existe : *aplatir* (*à-* + *plat* + *-ir*, mais ni *aplat* ni *platir*), *atterrir*, *embarquer* (*em-* + *barque* + *-er*).",
        },
        {
          b: "p",
          t: "Pour Dauzat, le préfixe est une **agrégation** au début du mot (on le rapproche de la composition, car beaucoup de préfixes sont d'anciennes prépositions : *sur-*, *sous-*), le suffixe une **substitution** à la terminaison du mot. Il remarque la vitalité des suffixes dans les langues romanes et le fait qu'un même suffixe prend des sens divers, par analogie : le *-ière* d'*épicière* (femme qui vend des épices) n'est pas celui de *souricière* (piège à souris).",
        },
        { b: "h", t: "Dériver à partir d'un composé" },
        {
          b: "p",
          t: "On peut dériver un composé en rattachant le suffixe à son dernier élément (*fainéant* → *fainéantise* ; *demi-mondaine* ; *vert-de-gris* → *verdegrisé*) ou au premier (*conseil général* → *conseiller général*). L'ellipse crée aussi des dérivés : *chemin de fer* → *cheminot*. Le provençal et l'italien sont plus souples (italien *ferrovia* → *ferroviere*, « cheminot »).",
        },
        {
          b: "rem",
          titre: "Le paradoxe de parenthésage",
          t: "*Demi-mondaine* pose un problème : le suffixe *-aine* s'applique à *demi-monde* tout entier (le sens est « femme du demi-monde »), alors que la forme semble être *demi* + *mondaine*. La linguistique l'appelle un **paradoxe de parenthésage** (*bracketing paradox*) : la structure de sens et la structure de forme ne coïncident pas.",
        },
        { b: "h", t: "Abréviation" },
        {
          b: "p",
          t: "L'**abréviation** est un procédé récent. Dauzat la fait naître de l'**ellipse** : on supprime un mot dont le sens se retrouve dans le contexte (*piano-forte* → *piano* ; voir aussi l'ellipse dans « Le mot, l'idée et le changement de sens (linguistique) », section « Usure, métaphore, métonymie »). La linguistique appelle **troncation** la coupure d'un mot : par la fin (**apocope** : *ciné*, *prof*, *métro*, *auto*, *apéro*) ou par le début (**aphérèse** : *(auto)bus* → *bus*, *(inter)net* → *net*).",
        },
        {
          b: "p",
          t: "La coupure n'est pas libre. L'analogie y joue : on termine volontiers en *-o* (*auto*, *métro*, *vélo*, *apéro*, *resto*), car le modèle est productif ; les mots du langage militaire en offrent d'autres (*colonel* → *colon*). La coupure du début est plus rare (*capitaine* → *pitaine*).",
        },
        { b: "h", t: "Sigles, acronymes et mots-valises" },
        {
          b: "def",
          titre: "sigle, acronyme, mot-valise",
          t: [
            "Un **sigle** est un mot formé des initiales de plusieurs mots (*T.C.F.*, *C.G.T.*). S'il se prononce comme un mot ordinaire (*OTAN*, *radar*, *laser*), on l'appelle **acronyme** ; s'il s'épelle (*SNCF*), c'est un sigle épelé.",
            "Un **mot-valise** fusionne des fragments de deux mots : *courriel* (courrier + électronique), *franglais*. Lewis Carroll l'a rendu célèbre dans *De l'autre côté du miroir* (1871) : *slithy* mêle *lithe* et *slimy*, et Humpty Dumpty parle d'un « mot-portemanteau ».",
          ],
        },
        {
          b: "p",
          t: "Dauzat voit dans les sigles des formations **d'origine graphique** : ils naissent de l'écrit. Il cite les *Cadets* russes (de *K.D.*, les constitutionnels-démocrates), les *Hakatisten* allemands (de *H-K-T*, initiales de trois fondateurs d'une association), la compagnie *Hapag* (*Hamburg-Amerikanische Packetfahrt-Actien-Gesellschaft*), et le français *T.C.F.* ou *C.G.T.*. Le critère pour savoir si un sigle est devenu un **mot** est sa capacité à produire des dérivés : *cégétiste* (de *C.G.T.*), *énarque* (de *ENA*), *técéfiste*. Voir « Sons, lois phonétiques et écriture (linguistique) » pour l'influence de l'écriture sur la langue.",
        },
        {
          b: "retenir",
          t: [
            "Composition : deux mots réunis ; l'ordre des éléments garde la syntaxe d'autrefois (*mardi*, *Hôtel-Dieu*, *chauve-souris*).",
            "Dérivation : préfixe, suffixe, parasynthèse (*aplatir*) ; un même suffixe porte plusieurs sens par analogie.",
            "Abréviation : troncation par la fin (apocope) ou le début (aphérèse), née de l'ellipse ; le sigle devient mot quand il produit des dérivés.",
            "Le naḥt arabe (*basmala*) est à la fois une composition et une abréviation.",
          ],
        },
      ],
    },
    // =====================================================================
    {
      id: "suffixes",
      titre: "Suffixes : champ d'action, renforcement, datation",
      blocs: [
        { b: "h", t: "Aucun suffixe n'a un champ d'action fixe" },
        {
          b: "p",
          t: "On attend d'un suffixe un sens régulier : *-ière* nommerait les métiers féminins (*giletière*, qui fait des gilets). Dauzat remarque qu'aucun suffixe n'a un champ rigoureusement délimité. *Bonbonnière* désigne une boîte, non celle qui fait des bonbons ; pour la femme qui les prépare, la langue a dû recourir à un autre suffixe (*-euse*, *bonbonneuse*). Le sens d'un mot en *-ière* est fixé « par droit du premier occupant » : *épicière* (marchande) et *souricière* (piège) sont occupés par des sens différents.",
        },
        {
          b: "def",
          titre: "productivité et blocage lexical",
          t: [
            "La **productivité** d'un suffixe est sa capacité à former de nouveaux mots. Danielle Corbin (*Morphologie dérivationnelle et structuration du lexique*, 1987) en a fait un des objets de la morphologie moderne.",
            "Le **blocage** (Mark Aronoff, *Word Formation in Generative Grammar*, 1976) est l'empêchement d'un dérivé régulier par l'existence d'un mot déjà installé de même sens : l'anglais *fury* empêche **furiosity* et *glory* empêche **gloriosity*. L'usage, non la logique, décide.",
          ],
        },
        { b: "h", t: "Renforcement et substitution" },
        {
          b: "p",
          t: "Dauzat observe que certains suffixes sont d'anciens mots : *-ard* vient du germanique *hard*, « dur », et *-aud* de *-wald*, finale de noms de personnes d'origine franque (*Renaud*, *Giraud*), à rattacher au verbe germanique « gouverner » (voir la section sur les emprunts). La source confond ce dernier avec l'allemand *Wald*, « forêt », qui est un autre mot.",
        },
        {
          b: "def",
          titre: "renforcement d'un suffixe",
          t: "Un suffixe usé se **renforce** en prenant un élément de plus : *-ie* devient *-erie* (*gendarmerie*, puis *boulangerie* d'après *boucherie*). Dauzat décrit l'extension rapide d'un suffixe à partir de deux mots seulement. L'argot fait de même : *-in* devient *-pin*, *-aud* devient *-got*, *-oche* devient *-boche*.",
        },
        {
          b: "def",
          titre: "principe d'irradiation (Bréal)",
          t: "Michel Bréal (*Essai de sémantique*, 1897) appelle **irradiation** la diffusion d'un suffixe depuis quelques cas vers d'autres mots par analogie. Les noms d'arbres en *-ier* (*pommier*, *cerisier*) sont formés sur ceux de fruits (*pomme*, *cerise*) parce que le rapport fruit-arbre est devenu un modèle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "*Auvergnat* → *Auverpin*", t: "La finale *-at* est remplacée par un suffixe d'argot *-pin*." },
            { titre: "*Allemand* → *Alleboche*, *fantassin* → *fantaboche*", t: "Le même suffixe *-boche* (renforcé de *-oche*) s'applique à des bases différentes." },
            { titre: "*patranus* / *patrinus* / *patrenus*", t: "Le latin populaire hésite entre trois voyelles pour *parrain* ; les formes concurrentes ont donné des mots différents selon les régions." },
            { titre: "*chambellenc* → *chambellan*", t: "Le suffixe germanique *-enc* (le francique *-ling*) est remplacé par *-an*, plus courant." },
          ],
        },
        { b: "h", t: "Dater un mot par sa dérivation" },
        {
          b: "p",
          t: "Un dérivé fournit une horloge. Si un mot a subi un changement phonétique connu, il existait avant ce changement ; s'il n'en porte pas la trace alors que sa base l'a subi, il est **postérieur**. Dauzat appelle ces changements des **réactifs phonétiques**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "*Pourceau* (du latin *porcellus*) et *porcher* (*porcarius*) montrent l'altération du *c* latin devant *e* et devant *a* : ils ont donc été formés **avant** que cette altération s'accomplisse. Ce sont des formations latines.",
            "*Levreau* a un *e* là où *lièvre* a *ie* : il a été formé **avant** la diphtongaison de l'*e* tonique. Si on l'avait tiré de *lièvre* plus tard, on aurait obtenu *lièvreau*.",
            "*Fiévreux* contient *ie* comme *fièvre* : il a été formé **après** la diphtongaison.",
          ],
        },
        {
          b: "piege",
          titre: "Vérifier que le suffixe était vivant",
          t: "Dater un dérivé suppose de s'assurer que le suffixe **existait** à l'époque supposée. Antoine Thomas a corrigé des reconstructions erronées dans ce domaine : *acheter* vient de *accapitare* et non d'une forme *accaptare*, *ruisseau* de *rivuscellu* et non de *rivicellu*. Une datation par réactif est donc toujours liée à une hypothèse sur l'état du système.",
        },
        {
          b: "rem",
          titre: "Une influence extérieure sur un dérivé : *samedi*",
          t: "Le latin *sabbati dies* aurait dû donner un mot sans *m*. Le *m* de *samedi*, qu'on retrouve dans le provençal *dissapte* à côté de l'italien *sabato*, est généralement attribué à une influence extérieure. Darmesteter supposait une influence hébraïque ; on invoque plutôt aujourd'hui le germanique (gotique *sambatō*). Le désaccord montre qu'on ne tranche pas toujours. Même difficulté pour *sambucus* / *sabucus* (*sureau*, *seû*, *saüc* selon les régions), où une langue mère présentait deux types. Dauzat signale enfin que Mohl exagère l'influence des parlers italiques dans sa chronologie du latin vulgaire.",
        },
        {
          b: "retenir",
          t: [
            "Aucun suffixe n'a un champ rigoureux : le sens est fixé par le premier occupant, et le blocage lexical empêche des dérivés réguliers.",
            "Un suffixe se renforce (*-ie* → *-erie*), s'irradie (*-ier*), se substitue à un autre (*-enc* → *-an*).",
            "Un dérivé qui porte ou non la trace d'un changement phonétique connu se date par rapport à ce changement ; il faut vérifier que le suffixe était vivant.",
          ],
        },
      ],
    },
    // =====================================================================
    {
      id: "emprunts",
      titre: "Les emprunts : conditions, histoire, valeur sociale",
      blocs: [
        {
          b: "def",
          titre: "emprunt linguistique",
          t: [
            "Il y a **emprunt** quand une langue reprend à une autre un élément (mot, son, suffixe, construction) et l'intègre à son propre système.",
            "Einar Haugen (1950) distingue **l'importation** (la forme étrangère est reprise : *week-end*) et la **substitution** (on reprend le modèle avec le matériau de la langue d'accueil), dont le **calque**, qui traduit un modèle étranger sans reprendre sa forme (*gratte-ciel* d'après *skyscraper*). Louis Deroy (*L'Emprunt linguistique*, 1956) distingue le **xénisme** (mot encore ressenti comme étranger) de l'**emprunt intégré**.",
          ],
        },
        { b: "h", t: "Que peut-on emprunter ? Une hiérarchie" },
        {
          b: "p",
          t: "Dauzat établit une hiérarchie. Les **mots** s'empruntent facilement ; les **suffixes** indirectement (par une suite de mots qui les portent) ; les **sons** et les **formes grammaticales** très rarement, parce qu'ils touchent à la structure de la langue. Ces derniers supposent la coexistence de deux langues (invasions) ou d'une langue littéraire face à des patois en déclin. Son exemple est le *h* aspiré du français, venu des mots germaniques (*haine*, *honte*, *hêtre*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Whitney, 1881", t: "William Whitney (*On Mixture in Language*) propose déjà une échelle : les noms s'empruntent avant les autres classes de mots, puis viennent les suffixes, les flexions et les sons." },
            { titre: "Thomason et Kaufman, 1988", t: "Sarah Thomason et Terrence Kaufman (*Language Contact, Creolization, and Genetic Linguistics*) relient la profondeur de l'emprunt à l'**intensité** du contact : contact léger, emprunts de mots ; contact intense, emprunts de structures." },
            { titre: "Des exceptions réelles", t: "L'anglais a acquis le phonème */v/* au contact du français (il n'était qu'une variante de */f/*) ; des langues bantoues ont repris des consonnes à clic de langues khoisan ; le *michif* mêle verbes cris et noms français." },
          ],
        },
        {
          b: "piege",
          titre: "« Entre langues égales, aucun emprunt de forme » : trop fort",
          t: "Dauzat affirme que les patois empruntent peu à la langue littéraire et qu'entre langues de même rang social, il n'y a aucun emprunt de sons ou de formes. L'observation vaut en général ; mais elle n'est pas une loi. Les langues des Balkans (bulgare, roumain, albanais) partagent l'article placé après le nom malgré leur origine différente (un **Sprachbund**, ou aire linguistique). Dans le village indien de Kupwar, des locuteurs de marathi, d'urdu et de kannada ont aligné leurs syntaxes jusqu'à une quasi-traduction mot à mot (John Gumperz et Robert Wilson, 1971).",
        },
        { b: "h", t: "Un suffixe étranger est une création, non un emprunt" },
        {
          b: "p",
          t: "Dauzat tire de la hiérarchie une thèse précise : les suffixes d'origine étrangère ne sont pas des emprunts, mais des **créations** de la langue d'accueil. La finale *-aud* vient de noms de personnes germaniques en *-wald* (*Renaud*, *Giraud*). En germanique, *-wald* est un mot qui signifie « qui gouverne » (le verbe *walden*) ; il n'a rien à voir avec *Wald*, « forêt ». En français, la finale devient un suffixe, d'abord banal, puis péjoratif (*rustaud*, *lourdaud*, *noiraud*, *badaud*).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une finale étrangère se répète dans plusieurs mots empruntés (*Renaud*, *Giraud*…). (prémisse 1)",
            "Les locuteurs de la langue d'accueil ne connaissent plus la valeur d'origine ; ils **réanalysent** la finale comme un élément qui s'ajoute à des bases françaises. (prémisse 2)",
            "Ce nouveau suffixe a un statut (productif, avec un sens) que la finale n'avait pas dans la langue d'origine. (prémisse 3)",
            "Donc il y a **changement de statut** : l'élément n'est pas transféré tel quel, il est recréé. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Un vocabulaire d'aujourd'hui",
          t: "Le cas se retrouve avec des éléments savants. Le grec *-izein* a donné le suffixe français *-iser* (*organiser*, *vulgariser*), qui s'attache à des bases de toute origine, et l'on voit apparaître des fragments détachés de mots (*-gate* d'après *Watergate*, *-thon* d'après *marathon*), que les morphologues appellent des **confixes** ou des fractomorphèmes.",
        },
        { b: "h", t: "Pourquoi emprunte-t-on ? Conditions sociales" },
        {
          b: "p",
          t: "On emprunte d'abord ce qu'on n'a pas : un produit, une technique, une institution. Les peuples qui exportent leurs produits exportent aussi leurs mots. Dauzat cite l'italien du XVIe siècle (*baldaquin*, *balustrade*, *camisole*), le *tabac* d'Amérique, le *thé* de Malaisie. À côté de ce besoin joue le **prestige** : on emprunte à la langue des puissants, de la cour, de la science, parfois pour des choses qu'on pourrait nommer soi-même.",
        },
        { b: "h", t: "Les mots arabes : un lexique scientifique légué à l'Europe" },
        {
          b: "p",
          t: "Les mots arabes du français disent à eux seuls une histoire : celle des sciences, du commerce et de la cuisine du monde médiéval. Dauzat y voit un legs de la science arabe à l'Europe médiévale. Voici une carte de mots que tu emploies sans penser à leur origine.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mathématiques", t: "*Algèbre* (*al-jabr*, « la remise en ordre », mot du titre de l'ouvrage d'al-Khwārizmī, IXe siècle), *algorithme* (déformation du nom d'al-Khwārizmī lui-même), *chiffre* et *zéro* (deux mots issus du même *ṣifr*, « vide », entrés par deux voies), *azimut* (*as-sumūt*, les directions)." },
            { titre: "Chimie et médecine", t: "*Alcool* (*al-kuḥl*, poudre fine d'antimoine, le khôl : le sens « esprit de vin » est venu plus tard), *alcali* (*al-qalī*, la cendre de soude), *sirop* (*sharāb*, boisson), *élixir* (*al-iksīr*), *julep*, *borax*." },
            { titre: "Commerce et vie matérielle", t: "*Magasin* (*makhāzin*, entrepôts), *tarif*, *coton*, *sucre*, *safran*, *jupe*, *sofa*, *matelas*, *arsenal*, *douane* (par l'italien)." },
            { titre: "Une lettre prise pour un article", t: "*Azur* vient de l'arabe *lāzaward* (lapis-lazuli) : le *l* initial a été pris pour l'article et supprimé. L'étymologie du *hasard* (*az-zahr*, le dé) est en revanche discutée." },
          ],
        },
        {
          b: "rem",
          titre: "Les voies de passage",
          t: "Dauzat parle de croisades et d'Espagne. Les historiens insistent plutôt sur trois voies : les **traductions de l'arabe en latin** (Tolède, Sicile, XIIe siècle), le **commerce** avec les cités d'Italie, la **cohabitation** en al-Andalus (l'espagnol *ojalá* vient de l'arabe *law shāʾa llāh*, « si Dieu veut »). Les croisades ont surtout transmis des mots de la vie matérielle. Ajoutons que la direction a pu s'inverser : au XXe siècle, l'arabe des pays du Maghreb a emprunté massivement au français.",
        },
        {
          b: "rem",
          titre: "Une anecdote non reprise",
          t: "Dauzat raconte que la Cour d'Italie aurait consulté l'Accademia della Crusca pour trouver un équivalent de *menu*. Nous ne reprenons pas cette anecdote, que rien ne permet de vérifier ici ; l'exemple montre seulement que les termes de cuisine ont été un domaine d'exportation du français.",
        },
        { b: "h", t: "Un mot en voyage : *moire* et *mohair*" },
        {
          b: "p",
          t: "L'arabe *mukhayyar* désigne une étoffe de poil de chèvre. Le mot passe en ancien français sous la forme *mocayart*, puis, d'Espagne, en Angleterre (*mockaire*, *mohair*). Au XVIe siècle, le français reprend le mot par l'anglais sous la forme *moire* (on appelle ainsi un tissu au reflet ondé). À la fin du XIXe siècle, *mohair* revient en France par l'anglais, et les Anglais reprennent *moire*. Le mot a fait l'aller-retour en changeant de forme et de sens : un **chassé-croisé**. Le mot *sport*, de l'anglais *sport*, lui-même de l'ancien français *desport*, et *tennis*, de l'ancien français *tenez* (l'appel du joueur), en sont d'autres cas.",
        },
        { b: "h", t: "Les grandes époques de l'emprunt" },
        {
          b: "p",
          t: "L'origine des apports suit l'histoire des rapports entre peuples. Dauzat en donne une frise.",
        },
        {
          b: "liste",
          items: [
            "IIIe-IVe siècles : le **latin** fournit aux langues germaniques *Keller* (*cellarium*), *schreiben* (*scribere*), *Tisch* (*discus*), *Pfirsich* (*persicum*), *Käse* (*caseus*), *Pflanze* (*planta*), *Bischof* (*episcopus*). *Caesar* devient *Kaiser*, *tsar*, *czar*.",
            "VIe-IXe siècles : les langues **germaniques** laissent au gallo-roman des mots de guerre et de vie rurale (*guerre*, *maréchal*, *blé*).",
            "Après 1066 : le **normand** devient la langue des maîtres en Angleterre ; l'anglais en garde des milliers de mots.",
            "XIe-XIIIe siècles : l'**arabe** arrive par l'Espagne, la Sicile et le commerce (voir plus haut).",
            "XVIe siècle : les **guerres d'Italie** et la Renaissance (mots d'art, de cour, de guerre) ; plus tard les guerres d'Espagne et de Trente Ans apportent des mots espagnols et allemands.",
            "Suisse alémanique : de nombreux mots français passent dans les parlers germaniques voisins.",
          ],
        },
        {
          b: "piege",
          titre: "Deux explications de Dauzat à nuancer",
          t: "Il écrit que la guerre de Cent Ans n'a laissé aucun mot anglais en France, parce que la noblesse anglaise parlait alors français. L'explication est fragile : à la fin du XIVe siècle, l'anglais est redevenu la langue des élites d'Angleterre. Le contact fut surtout militaire, et les emprunts du français à l'anglais ne deviennent importants qu'au XVIIIe siècle (l'anglomanie), puis au XXe. Quant à la proportion des emprunts, il la dit maximale en roumain et en anglais. Un décompte classique du vocabulaire de l'anglais (Finkenstaedt et Wolff, 1973) attribue environ 28 % des mots au français et autant au latin, environ 25 % au germanique. Mais dans un texte courant, les mots les plus fréquents restent presque tous d'origine germanique : le **lexique** et l'**usage** n'ont pas le même poids.",
        },
        {
          b: "p",
          t: "Dauzat ajoute que les mots du vocabulaire purement latin d'Ennius sont réduits en italien, et que les racines purement germaniques sont minoritaires en anglais et en allemand. Un vocabulaire n'est donc jamais « pur » : il est une stratification de contacts.",
        },
        { b: "h", t: "Que raconte un emprunt ? Le raisonnement du contact" },
        {
          b: "p",
          t: "Les emprunts servent de documents d'histoire sociale. L'argot espagnol (*germanía*) n'a pas d'éléments gitans, alors que l'argot moderne en contient (*calò*) ; l'allemand des malfaiteurs (*Rotwelsch*) est imprégné d'hébreu et de yiddish ; l'argot français, très provençal jusqu'à la fin du XVIIIe siècle, devient italien, au rythme des galères de Marseille puis du bagne de Toulon (fermé en 1873).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un emprunt suppose un **contact** entre deux groupes. (prémisse 1)",
            "La date d'entrée d'un mot date le contact. (prémisse 2)",
            "Donc l'étude du vocabulaire d'un milieu retrace les milieux qu'il a fréquentés. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "Contact nécessaire, non suffisant",
          t: "La première prémisse est juste : pas d'emprunt sans contact. Mais l'inverse est faux : un contact peut ne laisser aucun mot (cas d'une langue prestigieuse qui n'emprunte pas, ou d'un contact peu intime). L'absence d'emprunt ne prouve donc pas l'absence de contact, et la date d'un mot donne un **terme postérieur** (le contact a eu lieu avant l'entrée du mot). Dauzat s'appuie sur l'accord avec l'histoire des galères : c'est cet accord, non le raisonnement seul, qui fait la preuve.",
        },
        { b: "h", t: "La valeur sociale de l'emprunt" },
        {
          b: "cartes",
          items: [
            { titre: "Le sens suit la voie d'emprunt", t: "L'espagnol *mujer* (femme) devient *moukère* (1889) dans l'argot des soldats d'Algérie, avec une nuance de mépris. Le mot emprunté prend la valeur du milieu qui l'a transmis, non celle qu'il avait chez le prêteur." },
            { titre: "Les emplois nobles réservés à l'emprunt", t: "Certains patois réservent à leurs emprunts du français les emplois valorisés (*père*, *mère* sous une forme française pour les personnes, la forme patoise pour les animaux), selon Dauzat. L'emprunt marque une hiérarchie sociale." },
            { titre: "Des doublets non perçus", t: "Dans des parlers alpins relevés par Dauzat, l'emprunt *tsina* (chaîne de montre) côtoie *tsadena* (grosse chaîne) sans que les locuteurs y voient un même mot." },
            { titre: "Après 1066 : la stratification de la viande", t: "Walter Scott (*Ivanhoé*, 1819) fait remarquer que les animaux vivants gardent leur nom anglo-saxon (*ox*, *calf*, *sheep*, *pig*) et la viande préparée un nom français (*beef*, *veal*, *mutton*, *pork*). Celui qui élève parle anglo-saxon ; celui qui mange, français. Le lexique garde la trace d'une société à deux étages." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Hiérarchie de l'emprunt : mots, puis suffixes (indirectement), puis sons et formes grammaticales, d'autant plus rares que le contact est léger.",
            "Une finale étrangère répétée devient un suffixe de la langue d'accueil : c'est une création (réanalyse), non un transfert.",
            "On emprunte pour des besoins (choses nouvelles), par prestige, et selon les voies de contact ; l'arabe a légué un vocabulaire scientifique et matériel.",
            "Un emprunt prouve un contact ; l'absence d'emprunt ne prouve pas son absence.",
            "Le sens d'un emprunt dépend de la voie par laquelle il passe.",
          ],
        },
      ],
    },
    // =====================================================================
    {
      id: "savants",
      titre: "Mots savants, calques et assimilation",
      blocs: [
        { b: "h", t: "Créations conscientes : trois sources" },
        {
          b: "p",
          t: "À côté des formations spontanées, les langues se procurent des mots par des créations **conscientes**, qu'on appelle mots savants. Dauzat leur donne trois sources : les nomenclatures scientifiques, les inventions techniques, les néologismes littéraires. Arsène Darmesteter (*De la création actuelle de mots nouveaux dans la langue française*, 1877) a montré que ces créations obéissent à des règles et à des types courants : un néologisme réussit s'il suit un modèle existant. Ainsi la réaction du public a corrigé *taxamètre*, d'après l'allemand, en *taximètre*, sur le modèle des mots en *-mètre*.",
        },
        {
          b: "p",
          t: "Aucun mot n'est fabriqué à partir de rien. Dauzat le dit de *gaz* et de *syphilis*, et il se trompe sur la méthode : *gaz* est forgé par le chimiste J. B. Van Helmont au XVIIe siècle d'après le grec *chaos*, et *syphilis* tire son nom d'un poème du médecin Fracastor (1530), dont le héros s'appelle Syphilus. Ces mots sont donc forgés **sur un modèle** (un mot grec, un nom propre), non créés *ex nihilo*.",
        },
        { b: "h", t: "Savant ou populaire ?" },
        {
          b: "cartes",
          items: [
            { titre: "La voie", t: "Le mot **savant** passe par l'écrit, de livre à livre. Le mot **populaire** passe par l'oreille, de bouche à bouche." },
            { titre: "L'orthographe", t: "Le savant garde la forme écrite d'origine (*adagio*, *piano*, *concerto*) ; le populaire s'adapte à la langue d'accueil." },
            { titre: "L'accent", t: "Le savant ignore l'accent tonique de la langue d'origine, parce qu'il s'est transmis sans prononciation vivante ; le populaire le suit." },
            { titre: "Des cas brouillés", t: "Des mots comme *ferroviaire* ou *analphabétisme* sont formés savamment et pourraient passer pour populaires. Les Romains cultivés affichaient déjà des hellénismes (mots grecs)." },
          ],
        },
        { b: "h", t: "Les doublets" },
        {
          b: "p",
          t: "Quand le même mot latin entre deux fois dans la langue, par la voie populaire puis par la voie savante, on obtient un **doublet** : deux mots de forme et souvent de sens différents. On parle de mots **populaires** (formés par l'évolution phonétique complète) et de mots **savants** (repris au latin presque tels quels). Entre les deux, les mots **semi-savants**, adaptés à l'époque de Charlemagne : *angelus* → *angele* → *ange*, *apostolus* → *apôtre*, *humilis* → *humble*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "*frêle* / *fragile*", t: "Du latin *fragilis*. Le premier a évolué, le second est repris tel quel." },
            { titre: "*chose* / *cause*", t: "Du latin *causa*. *Chose* est populaire, *cause* savant." },
            { titre: "*hôtel* / *hôpital*", t: "Du latin *hospitale*, deux voies." },
            { titre: "*entier* / *intègre*", t: "Du latin *integrum*. Le sens a divergé : un nombre entier, un homme intègre." },
            { titre: "*raide* / *rigide*, *rançon* / *rédemption*", t: "Deux autres couples du même type. Le second de chaque paire est savant." },
          ],
        },
        {
          b: "p",
          t: "Dauzat distingue deux types d'emprunts anciens au latin. Les uns sont des mots réellement **vécus**, repris avec leur sens liturgique ou juridique (*oremus*, *ad libitum*, *fac-similé*). Les autres, **adaptés** à l'époque de Charlemagne, sont passés par la bouche des clercs. À partir de la Renaissance viennent les formations grecques.",
        },
        { b: "h", t: "Néologismes savants : l'analogie reste maîtresse" },
        {
          b: "p",
          t: "Même dans la création consciente, l'analogie domine. On combine des radicaux anciens selon des modèles de composition (*aquiculture* sur *agriculture*). Le latin scolastique *qualitas* et *quantitas* a pour modèle des créations plus anciennes : Cicéron déclare avoir forgé *qualitas* pour rendre le grec *poiotēs* (*Académiques*), et *quantitas* est formé sur le même modèle, à l'époque classique, non au Moyen Âge. Ce sont déjà des **calques** : une traduction qui crée un mot calqué sur la structure du mot grec.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hybrides", t: "*Autoclave* (grec *auto-* + latin *clavis*), *bicyclette* (latin *bi-* + grec *kuklos*) : des composés de langues différentes. Les puristes les ont critiqués, l'usage les a gardés." },
            { titre: "Sens forcé", t: "*Télégraphe* écrit « de loin » : le sens est étiré. *Philatéliste* a été forgé par Georges Herpin en 1864 sur le grec *philos* (ami) et *ateleia* (exemption de taxe), pour désigner l'amateur de timbres, qui sont une taxe payée d'avance." },
            { titre: "Éléments savants", t: "Les préfixes et suffixes savants (*hyper-*, *micro-*, *-logie*, *-ite*) forment de longues séries, notamment en chimie et en médecine." },
          ],
        },
        {
          b: "def",
          titre: "calque",
          t: "Un **calque** reproduit la structure d'un mot ou d'une expression étrangère avec des éléments de la langue d'accueil (*gratte-ciel* d'après *skyscraper*, *fin de semaine* d'après *week-end*), ou prête un sens étranger à un mot existant (*souris* de l'ordinateur, d'après *mouse*). Dauzat signale déjà les calques en cause dans les jours de la semaine (voir « Le mot, l'idée et le changement de sens (linguistique) », section sur les causes du changement de sens).",
        },
        {
          b: "rem",
          titre: "Le lexique de la logique arabe : calque et néologisme",
          t: "Quand les traducteurs de l'époque abbasside ont rendu la philosophie grecque en arabe, ils ont dû créer un vocabulaire. Pour *logikē*, ils ont formé *manṭiq* sur la racine du mot « parole » (*nuṭq*) ; pour *kategoriai*, *maqūlāt* (« les choses dites ») ; pour *horos*, ils ont repris *ḥadd* (« limite »). Le mot *qiyās*, qui signifie « mesure, comparaison », a pris le sens de « syllogisme » (*sullogismos*), alors qu'il désigne aussi l'analogie des juristes et celle des grammairiens : un même mot porte trois emplois. Voir « Le manṭiq : histoire et place » pour l'histoire de cette traduction.",
        },
        { b: "h", t: "Nomenclatures et latin scientifique" },
        {
          b: "p",
          t: "Les langues vulgaires manquaient de ressources pour nommer des quantités d'espèces : Dauzat note que le latin sert à la nomenclature des sciences naturelles et que l'on comptait, de son temps, quarante mille coléoptères. Le chiffre est périmé : on a décrit depuis plus de 350 000 espèces de coléoptères. La nomenclature **binominale** (genre + espèce) est celle de Linné (*Species plantarum*, 1753, pour les plantes ; *Systema naturae*, 10e édition, 1758, pour les animaux). Elle est écrite en latin parce que cette langue est neutre : aucune nation n'en est propriétaire.",
        },
        { b: "h", t: "Internationalisme gréco-latin et purisme" },
        {
          b: "p",
          t: "Les emprunts au latin et au grec sont la principale source des mots savants, et ils sont communs à beaucoup de langues d'Europe. L'Allemagne a lutté contre cette tendance. Dauzat dit que *Telephon* a été rejeté et remplacé par *Fernsprecher* ; ce n'est exact qu'à moitié : *Fernsprecher* a été le terme officiel de la poste, mais *Telefon* est devenu l'usage courant. Heinrich von Stephan, directeur des postes de l'Empire, a remplacé plusieurs centaines de termes français par des mots allemands (*Einschreiben* pour *recommandé*), et au début du XIXe siècle Joachim Heinrich Campe avait proposé des équivalents allemands à des mots étrangers (*Stelldichein* pour *rendez-vous*, *Zerrbild* pour *caricature*). Des langues d'aujourd'hui poursuivent cette politique (l'islandais *sími* pour téléphone, l'Office québécois de la langue française avec *courriel*).",
        },
        {
          b: "rem",
          titre: "Les académies arabes : sens ancien, usage neuf",
          t: "Les académies de la langue arabe (Damas, 1919 ; Le Caire, 1932) ont fait un choix proche : plutôt que d'emprunter, elles reprennent des mots anciens et en étendent le sens. *Sayyāra*, qui désigne dans le Coran une caravane de voyageurs, nomme aujourd'hui la voiture : « وَجَآءَتْ سَيَّارَةٌ فَأَرْسَلُوا۟ وَارِدَهُمْ فَأَدْلَىٰ دَلْوَهُۥ قَالَ يَٰبُشْرَىٰ هَٰذَا غُلَٰمٌ وَأَسَرُّوهُ بِضَٰعَةً وَٱللَّهُ عَلِيمٌۢ بِمَا يَعْمَلُونَ » (Coran 12:19). Traduction : « Une caravane arriva ; ils envoyèrent leur porteur d'eau, qui descendit son seau. Il dit : “Bonne nouvelle ! Voici un garçon !” Ils le cachèrent comme une marchandise, mais Allah sait bien ce qu'ils font. »",
        },
        { b: "h", t: "L'assimilation des emprunts" },
        {
          b: "p",
          t: "Un mot emprunté doit s'ajuster à sa nouvelle langue. L'assimilation dépend d'abord de la **parenté** des langues : le latin est plus facile à assimiler en italien qu'en français et qu'en allemand ; le français accepte mieux les mots italiens que les germaniques. Le principe : la facilité d'assimilation décroît avec l'éloignement des systèmes de sons. Dans l'allemand de Suisse, certaines phrases sont composées de mots français et ne sont allemandes que par la syntaxe.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le son le plus voisin", t: "On remplace le son inconnu par le plus proche : la *jota* espagnole devient *h* en français, le *ch* français devient *jota* en espagnol ; l'arabe, qui n'a pas de /p/, dit *Fārs* pour *Pārs* (la Perse) et *firdaws* (« paradis ») pour le mot de la famille du grec *paradeisos*." },
            { titre: "Correspondances régulières", t: "Quand deux langues sont en contact prolongé, les substitutions deviennent régulières : un même son étranger est rendu toujours par le même son." },
            { titre: "Dislocation des groupes gênants", t: "On intercale une voyelle : *pneu* devient *peneu* dans des parlers, *aéroplane* devient *aréoplane* (par métathèse). Les emprunts sont sujets aux mêmes accidents que les mots anciens (dissimilation, métathèse)." },
          ],
        },
        {
          b: "p",
          t: "Le Coran offre un exemple souvent cité de mot passé d'une langue à l'autre : « ٱلَّذِينَ يَرِثُونَ ٱلْفِرْدَوْسَ هُمْ فِيهَا خَٰلِدُونَ » (Coran 23:11). Traduction : « Ceux qui hériteront du Firdaws : ils y demeureront éternellement. » *Firdaws* est rattaché par les lexicographes à une origine non arabe (le grec *paradeisos*, lui-même venu d'un mot persan), ce qui montre le *p* devenu *f* en arabe.",
        },
        { b: "h", t: "L'étymologie populaire des mots étrangers" },
        {
          b: "p",
          t: "Quand un mot étranger n'a pas de sens pour les locuteurs, on le **remotive** en le rapprochant d'un mot connu. Le mécanisme est celui de l'étymologie populaire définie dans « Le mot, l'idée et le changement de sens (linguistique) » ; appliqué aux emprunts, il donne des formes parfois drôles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "*Sauerkraut* → *choucroute*", t: "L'alsacien *sürkrut* est devenu *souricroute* puis *choucroute* : on y a vu le *chou*. C'est l'exemple le plus connu." },
            { titre: "*country-dance* → *contredanse*", t: "La danse « de campagne » (*country*) a été entendue comme une danse « contre » (*contre*), où des couples se font face." },
            { titre: "*roast-beef* → *rôt-de-bif*", t: "Le mot est morcelé pour y retrouver *rôt* (« viande rôtie »)." },
            { titre: "*Wilbur Wright* → *vieille burette*, *baromètre* → *baronnette*, *diabète* → *diablette*", t: "Des déformations de plaisanterie ou de parler populaire." },
            { titre: "*Eidgenossen* → *huguenots*", t: "L'allemand *Eidgenossen* (« confédérés ») aurait été rapproché de *Hugues*. L'étymologie est contestée ; elle est citée à titre d'exemple de rapprochement populaire." },
          ],
        },
        {
          b: "p",
          t: "Dauzat range dans la même famille les déformations de forme par fausse perception (Bréal) : *l'agriotte* devient *la griotte* (on coupe à tort après l'article ; pour *lendemain* et *lierre*, voir « Le mot, l'idée et le changement de sens (linguistique) », section « Unité du mot »). Le mouvement inverse existe : en anglais, *a napron* est devenu *an apron*, *a noumpere* *an umpire*. On parle de **déglutination** (le début du mot est pris pour un article) et d'**agglutination** (l'article est collé au mot : *loriot* de *l'oriol*). La source donne aussi *coule-pointe* devenu *courtepointe*, *taie d'oreiller* devenu *tête d'oreiller*.",
        },
        {
          b: "p",
          t: "On range ici un cas à part, le débat des mots non arabes du Coran, parce qu'il applique à une langue sacrée les questions de ce chapitre : un mot venu d'ailleurs est-il encore un mot étranger ? Le Coran dit de lui-même qu'il est descendu « بِلِسَانٍ عَرَبِىٍّ مُّبِينٍ » (Coran 26:195). Traduction : « en une langue arabe claire ». Des savants anciens ont relevé des mots d'origine étrangère dans le texte. Al-Shāfiʿī (m. 204/820, *al-Risāla*) refuse qu'un mot du Coran ne soit pas arabe ; Abū ʿUbayd al-Qāsim b. Sallām (m. 224/838) concilie les deux positions en disant que ces mots sont d'origine étrangère, mais ont été **arabisés** (*muʿarrab*) par les Arabes et sont donc devenus arabes ; al-Suyūṭī (m. 911/1505) les a rassemblés dans *al-Itqān*. La linguistique du contact donne raison à la conciliation : un emprunt intégré appartient à la langue qui l'a pris. Arthur Jeffery (*The Foreign Vocabulary of the Qur'ān*, 1938) en a dressé l'inventaire d'un point de vue d'orientaliste ; la réponse classique est que ces mots sont ceux d'échanges de longue date entre peuples voisins, et que l'arabité d'un texte tient à sa langue, non à la pureté de chaque mot.",
        },
        {
          b: "retenir",
          t: [
            "Les mots savants sont des créations conscientes sur des modèles anciens ; l'analogie reste maîtresse (hybrides, sens forcés, éléments savants).",
            "Un doublet est un même mot latin entré deux fois : populaire et savant (*frêle* / *fragile*).",
            "Un calque traduit la structure d'un mot étranger ; le lexique arabe de la logique en est un exemple, avec le mot *qiyās*.",
            "Un emprunt s'assimile d'autant mieux que les langues sont proches ; les sons étrangers sont remplacés par les plus voisins ; l'étymologie populaire remotive les mots opaques.",
          ],
        },
      ],
    },
    // =====================================================================
    {
      id: "langues-speciales",
      titre: "Langues spéciales et argots",
      blocs: [
        {
          b: "def",
          titre: "langue spéciale",
          t: "Une **langue spéciale** est la manière de parler d'un groupe défini par son métier, son milieu ou sa condition (marins, bouchers, malfaiteurs, chasseurs, étudiants des grandes écoles). Le mot **argot** désigne le plus souvent celle des milieux marginaux ; la sociolinguistique parle plus largement de **sociolectes** et de **registres**.",
        },
        { b: "h", t: "La segmentation sociale" },
        {
          b: "p",
          t: "Dauzat remarque que la segmentation sociale est **indépendante de l'étendue** : elle peut se produire dans une seule ville. Les grandes agglomérations la favorisent, et, contrairement aux dialectes, elle croît avec la civilisation. Les langues spéciales se multiplient donc dans les villes. La segmentation géographique est étudiée dans « Dialectes, familles de langues et étymologie (linguistique) ».",
        },
        {
          b: "rem",
          titre: "Ce que la linguistique a corrigé : les sons aussi",
          t: "Dauzat écrit que les langues spéciales ne diffèrent de la langue générale que par le vocabulaire et les locutions, rarement par la morphologie et la syntaxe, **jamais par la phonétique** ; il en tire un argument contre l'action des facteurs sociaux sur la prononciation. Cette dernière thèse est abandonnée. William Labov a montré, à New York (1966) et à Martha's Vineyard (1963), que la prononciation varie avec la classe sociale et l'identité du groupe, et que des changements de sons sont portés par des groupes sociaux précis. Le vocabulaire est la partie la plus voyante de la différence, non la seule.",
        },
        { b: "h", t: "La théorie de Van Gennep : une langue spéciale est une institution" },
        {
          b: "liste",
          num: true,
          items: [
            "Un **besoin collectif spécial** apparaît (un métier, une condition). (prémisse 1)",
            "Les individus qui le partagent **se regroupent** en société spéciale. (prémisse 2)",
            "Cette société se dote d'**institutions**, dont un langage propre, à la fois moyen de cohésion et moyen de défense contre l'« étranger ». (prémisse 3)",
            "Donc une langue spéciale est une institution du groupe, non une invention de laboratoire. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Arnold Van Gennep l'a exposée dans son *Essai d'une théorie des langues spéciales* (1908). Elle s'appuie sur les corporations de l'ancien régime et les canuts lyonnais (XVIIe-XVIIIe siècles). À l'origine, les langues de métier avaient un caractère sacré et des termes tabous. L'argot des malfaiteurs du XVe siècle, attesté par le procès des Coquillards à Dijon (1455) et par les ballades en jargon de François Villon, naît du désordre qui suit la guerre de Cent Ans et des bandes organisées. Au XIXe siècle, quand des malfaiteurs de profession sont remplacés par des occasionnels, l'argot fusionne avec la langue populaire. La controverse avec Schwob et Sainéan est exposée dans « Linguistique : naissance et courants (Dauzat) ».",
        },
        {
          b: "rem",
          titre: "Secret ou identité ?",
          t: "Dauzat ajoute une thèse : les langues spéciales ne sont **pas fabriquées** ; leurs procédés de renouvellement sont ceux de la langue générale (renforcement, substitution de suffixes), comme le montre l'argot des chaudronniers du Val Soana, qui procède comme celui des malfaiteurs. Elles sont peu compréhensibles par une évolution naturelle, non par une volonté de secret : le secret est un **effet**, non un but initial. Michael Halliday (1976) a nuancé en parlant d'**antilangue** : un parler construit par un groupe pour exister à part, qui garde la grammaire de la langue générale et en renouvelle le vocabulaire. L'identité du groupe est une fonction aussi importante que le secret.",
        },
        { b: "h", t: "La profession fournit les images" },
        {
          b: "p",
          t: "Chaque milieu a sa mentalité et ses associations d'idées. Chacun prend ses comparaisons dans ce qu'il a sous les yeux : le marin dit d'un ivrogne qu'il *tangue*, d'un colis qu'il est *bien arrimé* ; les sportifs pratiquent l'ellipse ; l'argot dit *ligotante* pour la corde et *travailler* pour voler. Les proverbes eux-mêmes changent avec le milieu : « petit à petit l'oiseau fait son nid » (qui voit les nids) contre « on n'a pas bâti Paris en un jour » (qui voit les villes).",
        },
        {
          b: "p",
          t: "L'intérêt pratique règle aussi la finesse des mots. Pour le citadin, *arbre* suffit ; le forestier distingue chêne, peuplier, bouleau. Le paysan confond *mouche* et *abeille* (« mouche à miel »), *sauterelle* et *criquet*. Les catégories lexicales varient avec l'**intérêt pratique**. Eleanor Rosch (1976) a décrit un « niveau de base » (*chien*, *arbre*) où les gens nomment spontanément, plus fin que *animal* et plus général que *caniche*. Le rapport avec le genre et l'espèce du manṭiq est traité dans « Les cinq universaux » : la classification savante découpe selon des différences essentielles, la classification courante selon l'usage.",
        },
        { b: "h", t: "Les procédés conscients de l'argot" },
        {
          b: "p",
          t: "S'il y a des langues spéciales qui évoluent naturellement, il existe aussi des procédés **conscients**, plus récents : des transformations systématiques qui servent à cacher ou à marquer l'appartenance. Dauzat les juge de « peu d'intérêt ». Ils en ont beaucoup, comme signes d'identité de groupe.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métathèse systématique", t: "La *germanía* espagnole (exemples dans la section « Formations spontanées : onomatopée, redoublement, métathèse »). L'argot des maçons savoyards : *plancher* → *chiplan*." },
            { titre: "Inversion (le *verlan*)", t: "On retourne les syllabes : *l'envers* → *verlan*, *femme* → *meuf*, *pourri* → *ripou*, *louche* → *chelou*, *lourd* → *relou*, *café* → *féca*. Le *back slang* des revendeurs anglais retourne les lettres." },
            { titre: "Suffixation arbitraire : le *largonji* et le *loucherbem*", t: "On remplace la consonne initiale par *l*, qu'on rejette à la fin du mot avec une finale arbitraire : *jargon* → *largonji*, *boucher* → *loucherbem*, *quarante* → *larantequé*, *force* → *lorcefé*, *fou* → *louf* + *-oque* → *loufoque*." },
            { titre: "Abréviations systématiques", t: "L'argot de Polytechnique, de Saint-Cyr : des troncations érigées en marques de groupe." },
          ],
        },
        {
          b: "piege",
          titre: "Ne pas projeter le présent sur le passé",
          t: "Les procédés conscients sont récents. Les employer pour expliquer l'argot du XVe siècle est un anachronisme (voir « Linguistique : naissance et courants (Dauzat) »). Mais l'inverse est faux : l'existence de ces procédés n'enlève rien à l'intérêt sociolinguistique des argots, qui sont des marqueurs d'appartenance, et le *verlan* est resté vivant au XXIe siècle.",
        },
        { b: "h", t: "Du métier à la langue générale : un va-et-vient" },
        {
          b: "p",
          t: "Les langues spéciales ne sont pas isolées : elles influencent en retour la langue générale. Dauzat énonce une thèse reprise d'Antoine Meillet : les emprunts **passent par les langues spéciales** (techniques) avant d'entrer dans la langue générale. Un mot voyage avec une technique, par la langue de ceux qui la pratiquent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La marine", t: "Phéniciens, puis Grecs, puis Romains ont transmis les noms de la navigation. Le français s'est formé loin des côtes, et a emprunté aux gens de mer : aux Normands (*crevette*, *digue*, *falaise*, *quille*, *matelot*, et les points cardinaux *nord*, *sud*, *est*, *ouest*, venus de l'anglais), aux côtes de Provence (*cap*, *dorade*, *gabarit*)." },
            { titre: "La guerre", t: "Le latin *castrum* devient le vieil anglais *ceaster* (*Chester*, *Winchester*). Le français garde des mots germaniques (*baudrier*, *butin*, *éperon*, *flèche*, *guerre*, *heaume*, *maréchal*), italiens (*arquebuse*, *brigade*), espagnols (*infanterie*), allemands (*bivouac*, *havresac*, *lansquenet*)." },
            { titre: "L'Église", t: "Le christianisme passe du grec au latin, puis aux langues romanes : *ekklēsia* → *ecclesia* → *église* ; *presbyteros* → *presbyter* → *prêtre* ; *episkopos* → *episcopus* → *évêque*. Chaque étape modifie le sens (voir plus bas)." },
            { titre: "La cuisine et les sports", t: "Le français exporte *menu* et *restaurant*. Les sports exportent de l'anglais (*football*, *boxe*), et des termes français nouveaux circulent (*automobile*, *aviation*)." },
          ],
        },
        {
          b: "def",
          titre: "spécialisation religieuse du lexique",
          t: "Les mots changent de sens à chaque étape d'un emprunt : *episkopos* (« surveillant ») devient *évêque*, *ekklēsia* (« assemblée ») devient *église*, *parabolē* (« comparaison », d'où « parabole ») donne *parole* (le latin chrétien préfère *parabola* à *verbum*), *christos* (« oint ») donne *le Christ* (traduction du mot hébreu *mashiaḥ*, qui donne en arabe *al-Masīḥ*). L'argot opère de même : *castèu* (« château ») devient « prison », *escapoucher* (décoiffer) « décapiter » puis « tuer ». Le même type de transfert existe en arabe : *ṣalāt*, « invocation », devient la prière rituelle, *zakāt*, « purification, croissance », l'aumône légale. Voir « Concept et jugement » (carte *manqūl*) et « Définir, nommer, employer les mots » pour le débat sur le sens sharʿī.",
        },
        { b: "h", t: "Restriction dans la langue spéciale, élargissement dans la langue générale" },
        {
          b: "p",
          t: "Un mot passe d'un milieu étroit à un milieu large et élargit sa signification. Le **va-et-vient** s'accélère avec l'instruction et la vulgarisation : on se tourne vers les termes techniques quand on cherche la précision, on les fuit quand on veut la pureté. La littérature classique du XVIIe siècle fuit les termes techniques, par réaction contre le XVIe ; celle du XIXe (Hugo, Zola) y puise comme le XVIe. S'y ajoutent le snobisme technique (sport, médecine, art) et le besoin croissant de précision.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Chasse à courre et fauconnerie", t: "*Aux abois* : le cerf traqué qui fait face aux chiens ; le mot s'applique aujourd'hui aux débiteurs. *Acharner* : mettre le faucon en appétit de chair, puis s'obstiner. *Leurre* : l'appât de cuir du fauconnier. *Hagard* : un faucon adulte capturé, sauvage." },
            { titre: "Marine", t: "*Aborder*, *s'affaler* (tomber le long de la côte, puis se laisser tomber), *arriver* (voir « Le mot, l'idée et le changement de sens (linguistique) »), *démarrer* (larguer les amarres, puis mettre une voiture en marche), *échouer*." },
            { titre: "La métaphore déjà présente dans la langue spéciale", t: "Selon Dauzat, *ahuri* serait le faucon aux plumes de la tête redressées ; l'étymologie la plus courante tire plutôt le mot de *hure* (tête hérissée). L'idée reste juste en général : l'image naît souvent dans le milieu avant de passer à tous." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Une langue spéciale est une institution du groupe (Van Gennep) ; le secret est un effet, l'identité un but ; ses procédés de renouvellement sont ceux de la langue générale, avec des procédés conscients récents (verlan, largonji).",
            "Les langues spéciales diffèrent aussi par la prononciation : la thèse contraire de Dauzat est abandonnée.",
            "Les emprunts passent par les langues de métier ; en passant, un mot change de sens, restreint dans le milieu, élargi dans la langue générale.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ------------------------------------------------------------ niveau 1
    {
      id: "e1",
      niveau: 1,
      notions: ["analogie"],
      type: "vraifaux",
      affirmation: "En linguistique, l'analogie est la création ou la modification d'une forme sur le modèle d'une autre.",
      juste: true,
      pourquoi: "C'est la définition de Dauzat : on refait ou on crée une forme sur le modèle d'une ou de plusieurs formes de la langue (*viendrai* sur *viens*, *prendu* sur *vendu*).",
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["analogie"],
      type: "qcm",
      question: "Laquelle de ces formes enfantines résulte d'une analogie ?",
      options: [
        o("*il a prendu*", "Le participe est refait sur le modèle de *vendu*, *rendu* : c'est une proportion *vendre : vendu = prendre : x*.", true),
        o("*il a pris*", "C'est la forme de l'usage adulte, non une forme refaite."),
        o("*un métro*", "C'est une abréviation (apocope de *métropolitain*), non une analogie de flexion."),
        o("*un radar*", "C'est un acronyme, formé des initiales d'une expression anglaise."),
      ],
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["onomatopee"],
      type: "qcm",
      question: "Lequel de ces mots est une onomatopée primaire ?",
      options: [
        o("*glouglou*", "Il imite directement le bruit d'un liquide qui coule.", true),
        o("*algèbre*", "C'est un emprunt à l'arabe *al-jabr*."),
        o("*piano*", "C'est une abréviation par ellipse de *piano-forte*."),
        o("*cégétiste*", "C'est un dérivé formé sur le sigle *C.G.T.*."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["redoublement"],
      type: "vraifaux",
      affirmation: "L'allemand *gegangen* est un exemple de redoublement.",
      juste: false,
      pourquoi: "Le *ge-* du participe passé allemand est un préfixe, non la répétition de la syllabe initiale du verbe *gehen*. Le redoublement vrai se voit au parfait grec (*leluka*) ou en latin (*cecidi*).",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["abreviation"],
      type: "qcm",
      question: "Comment appelle-t-on un sigle qui se prononce comme un mot ordinaire (*OTAN*, *radar*) ?",
      options: [
        o("Un acronyme", "C'est le nom du sigle qu'on lit comme un mot.", true),
        o("Un mot-valise", "Le mot-valise fusionne des fragments de deux mots (*courriel*), non des initiales."),
        o("Une aphérèse", "L'aphérèse coupe le début d'un mot (*bus*)."),
        o("Un calque", "Le calque traduit un mot étranger."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["derivation"],
      type: "qcm",
      question: "Lequel de ces mots est parasynthétique (préfixe et suffixe ajoutés ensemble à la base) ?",
      options: [
        o("*aplatir*", "Il est formé de *à-* + *plat* + *-ir* ; ni *aplat* ni *platir* n'existent.", true),
        o("*relire*", "Il n'a qu'un préfixe : *lire* existe."),
        o("*chanteur*", "Il n'a qu'un suffixe : *chanter* existe."),
        o("*tire-bouchon*", "C'est un composé de deux mots, non un mot parasynthétique."),
      ],
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["voies"],
      type: "vraifaux",
      affirmation: "Le mot *algèbre* vient de l'arabe *al-jabr*.",
      juste: true,
      pourquoi: "Le mot est tiré du titre d'un ouvrage d'al-Khwārizmī (IXe siècle), passé en latin médiéval puis en français.",
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["savant"],
      type: "qcm",
      question: "Lequel de ces mots français est un calque (traduction de la structure du mot étranger) ?",
      options: [
        o("*gratte-ciel*, d'après l'anglais *skyscraper*", "Les deux éléments sont traduits (*scrape* → *gratter*, *sky* → *ciel*) sans reprendre la forme anglaise.", true),
        o("*week-end*", "C'est une importation : la forme anglaise est reprise telle quelle."),
        o("*chaise*", "C'est un mot héréditaire (latin *cathedra*)."),
        o("*taximètre*", "C'est une création savante sur *taxe* et *-mètre*, non une traduction."),
      ],
    },
    {
      id: "e9",
      niveau: 1,
      notions: ["speciales"],
      type: "qcm",
      question: "Comment le *largonji* (ou *loucherbem*) transforme-t-il *boucher* en *loucherbem* ?",
      options: [
        o("La consonne initiale est remplacée par *l* et rejetée à la fin avec une finale arbitraire (*b* + *-em*)", "Le *b* initial devient *l*, et il est reporté à la fin, suivi d'un suffixe : *l-oucher-b-em*.", true),
        o("Les syllabes sont retournées", "C'est le *verlan* (*l'envers* → *verlan*)."),
        o("La première syllabe est répétée", "Ce serait un redoublement."),
        o("Le mot est abrégé", "Il s'allonge au contraire."),
      ],
    },
    // ------------------------------------------------------------ niveau 2
    {
      id: "e10",
      niveau: 2,
      notions: ["direction"],
      type: "qcm",
      question: "Quel principe Dauzat donne-t-il comme sens général de la régularisation analogique ?",
      options: [
        o("Une fonction, une marque : on unifie les marques d'une même fonction", "L'analogie aligne les formes qui remplissent une même fonction grammaticale.", true),
        o("Toute forme irrégulière disparaît", "Des irrégularités subsistent, souvent dans les mots très fréquents."),
        o("Le plus court l'emporte toujours", "La longueur n'est pas le critère."),
        o("Le plus ancien l'emporte toujours", "L'analogie refait précisément des formes anciennes."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["direction"],
      type: "vraifaux",
      affirmation: "L'analogie suit partout le même sens : le féminin est toujours refait sur le masculin.",
      juste: false,
      pourquoi: "Le français populaire refait le féminin sur le masculin (*maline*), mais dans des patois du Midi c'est le masculin qui est refait sur le féminin (*dzente* sur *dzento*). Le sens dépend de la langue.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["implantation"],
      type: "qcm",
      question: "À quelles conditions une innovation enfantine s'implante-t-elle, selon Dauzat ?",
      options: [
        o("Une cause commune à la majorité d'une génération, et une faible réaction du milieu", "Si tous les enfants butent sur la même difficulté et si l'on corrige peu (surtout pour la prononciation), l'innovation reste.", true),
        o("Elle est approuvée par l'école", "L'école corrige plutôt ; c'est un frein."),
        o("Elle est inventée par un seul enfant doué", "Une innovation individuelle reste un accident individuel."),
        o("Elle est écrite dans un dictionnaire", "L'écrit est un effet tardif, non une condition."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["analogie"],
      type: "qcm",
      question: "Dans l'exemple de Saussure, quelle forme complète la proportion *pardonner : impardonnable = décorer : x* ?",
      options: [
        o("*indécorable*", "La proportion se règle sur *im-pardonnable* (préfixe négatif + base + *-able*), avec le préfixe *in-* devant un *d*.", true),
        o("*décorable*", "Il manque le préfixe négatif de la proportion."),
        o("*pardonnable*", "C'est le premier terme, non l'inconnue."),
        o("*décoration*", "Ce nom ne suit pas le schéma de la proportion."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["onomatopee"],
      type: "qcm",
      question: "Que montre la diversité des mots pour l'aboiement du chien (*ouaf*, *woof*, *wau wau*, *guau*) ?",
      options: [
        o("Que les onomatopées sont conventionnelles : chaque langue filtre le bruit par son système de sons", "Le bruit est le même, les mots diffèrent : la langue impose son filtre.", true),
        o("Que les chiens aboient différemment selon les pays", "Le bruit est le même ; ce sont les transcriptions qui diffèrent."),
        o("Qu'il n'existe aucune onomatopée", "Il en existe, mais elles sont conventionnelles."),
        o("Que les mots ont été empruntés les uns aux autres", "Ils ne dérivent pas les uns des autres."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["onomatopee"],
      type: "vraifaux",
      affirmation: "Le couple *bouba / kiki* a été utilisé par Köhler en 1929.",
      juste: false,
      pourquoi: "Köhler (1929) utilisait *takete* et *maluma*. Le couple *bouba / kiki* est de Ramachandran et Hubbard (2001).",
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["abreviation"],
      type: "qcm",
      question: "Lequel de ces mots résulte d'une aphérèse (coupure du début) ?",
      options: [
        o("*bus*, de *(omni)bus*", "On a supprimé le début du mot.", true),
        o("*ciné*, de *cinéma*", "On a coupé la fin : c'est une apocope."),
        o("*prof*, de *professeur*", "On a coupé la fin : apocope."),
        o("*métro*, de *métropolitain*", "On a coupé la fin : apocope."),
      ],
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["composition"],
      type: "qcm",
      question: "Qu'est-ce qui distingue l'ordre de l'allemand *Wasserträger* de celui du français *porteur d'eau* ?",
      options: [
        o("Le complément (*eau*) précède l'élément principal en allemand, il le suit en français", "*Wasser* (eau) vient avant *Träger* (porteur) ; en français, *d'eau* suit *porteur*.", true),
        o("Le français a un composé et l'allemand une périphrase", "C'est l'inverse : l'allemand compose, le français emploie la périphrase."),
        o("Les deux mots ont le même ordre", "Les deux ordres sont inverses."),
        o("L'allemand omet le complément", "Le complément est présent (*Wasser*)."),
      ],
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["redoublement"],
      type: "vraifaux",
      affirmation: "*Fromage*, du latin *formaticum*, illustre une métathèse (le *r* a changé de place).",
      juste: true,
      pourquoi: "Le *r* de la seconde syllabe se retrouve dans la première (*for-* → *fro-*) : c'est un échange de place de sons.",
    },
    {
      id: "e19",
      niveau: 2,
      notions: ["composition"],
      type: "qcm",
      question: "Selon le critère de Bréal, quand deux mots forment-ils un composé ?",
      options: [
        o("Quand, malgré les deux termes, l'esprit n'y voit qu'une seule idée", "*Porte-monnaie* désigne un objet, non une personne qui porte de la monnaie.", true),
        o("Quand ils sont reliés par un trait d'union", "Le trait d'union est une convention d'écriture, non un critère."),
        o("Quand ils ont la même origine", "L'origine est sans rapport avec le critère."),
        o("Quand ils riment", "La rime n'intervient pas."),
      ],
    },
    // ------------------------------------------------------------ niveau 3
    {
      id: "e20",
      niveau: 3,
      notions: ["derivation"],
      type: "qcm",
      question: "Pourquoi la femme qui fait des bonbons n'est-elle pas une *bonbonnière* ?",
      options: [
        o("Le mot est déjà pris par un autre sens (la boîte) : l'usage a fixé le sens « par droit du premier occupant »", "C'est le blocage lexical : un mot installé empêche le dérivé régulier ; on recourt à *-euse* (*bonbonneuse*).", true),
        o("Le suffixe *-ière* ne peut jamais désigner une personne", "Il désigne des métiers (*épicière*, *giletière*)."),
        o("Les bonbons n'ont pas de nom propre", "Le mot *bonbon* existe."),
        o("Le suffixe *-ière* est un emprunt", "Il vient du latin."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["datation"],
      type: "qcm",
      question: "*Fiévreux* contient *ie* comme *fièvre*, alors que *levreau* a un *e* là où *lièvre* a *ie*. Que peut-on en conclure ?",
      options: [
        o("*Fiévreux* a été formé après la diphtongaison, *levreau* avant", "Le dérivé qui porte la trace du changement de sa base l'a suivi ; celui qui ne la porte pas existait avant.", true),
        o("Les deux ont été formés après la diphtongaison", "Si *levreau* l'avait été, il aurait *ie* (*lièvreau*)."),
        o("Les deux ont été formés avant la diphtongaison", "*Fiévreux* aurait alors un *e*."),
        o("On ne peut rien dire", "C'est précisément le rôle des réactifs phonétiques."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["datation"],
      type: "qcm",
      question: "Pourquoi Dauzat tient-il *pourceau* et *porcher* pour des formations latines ?",
      options: [
        o("Le *c* de *porcellus* et de *porcarius* montre les altérations du *c* latin devant *e* et devant *a* : les dérivés existaient avant ces altérations", "Un dérivé qui a subi un changement phonétique est antérieur à ce changement.", true),
        o("Parce qu'ils sont écrits en latin", "Ce sont des mots français ; c'est leur forme qui date leur formation."),
        o("Parce qu'ils sont savants", "Ils sont populaires, hérités par la voie orale."),
        o("Parce qu'ils sont empruntés au germanique", "Leur origine est latine."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["emprunt"],
      type: "qcm",
      question: "Dans l'échelle d'emprunt de Whitney, qu'est-ce qui s'emprunte le plus facilement ?",
      options: [
        o("Les mots (surtout les noms)", "Les mots viennent d'abord ; suffixes, flexions et sons ensuite, à mesure que le contact devient plus intense.", true),
        o("Les flexions grammaticales", "Elles touchent à la structure : elles sont rares."),
        o("Les sons", "Ils sont rares, sauf contact très intense."),
        o("Les constructions syntaxiques", "Elles viennent après le vocabulaire."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["emprunt"],
      type: "qcm",
      question: "Pourquoi dit-on que le suffixe français *-aud* (*rustaud*, *lourdaud*) est une création et non un emprunt ?",
      options: [
        o("Une finale germanique répétée (*Renaud*, *Giraud*) a été réanalysée en suffixe : son statut a changé", "Elle n'avait pas ce rôle en germanique, où *-wald* était un mot (« qui gouverne ») ; le français l'a recréée comme suffixe.", true),
        o("Parce que le germanique n'a jamais eu de suffixes", "Il en a, mais ce n'est pas la question."),
        o("Parce que *-aud* vient de *Wald*, « forêt »", "C'est une confusion : *Wald* est un autre mot."),
        o("Parce que le français invente tout sans modèle", "Il s'appuie sur un modèle."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["voies"],
      type: "qcm",
      question: "Que montre l'exemple de Walter Scott (*ox*, *calf* / *beef*, *veal*) ?",
      options: [
        o("La stratification sociale du lexique après 1066 : celui qui élève parle anglo-saxon, celui qui mange, français", "Les animaux vivants gardent le nom anglo-saxon, la viande préparée un nom français.", true),
        o("Que l'anglais n'a pas emprunté au français", "Il a beaucoup emprunté."),
        o("Que les animaux ont changé de nom", "Ils gardent leur nom ; la viande en a un autre."),
        o("Que le français vient de l'anglo-saxon", "C'est l'inverse pour ces mots."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["voies"],
      type: "qcm",
      question: "Pourquoi le trajet de *mukhayyar* (arabe) vers *moire* et *mohair* est-il un chassé-croisé ?",
      options: [
        o("Le mot passe d'Espagne en Angleterre (*mohair*), revient en français par l'anglais (*moire*), puis *mohair* revient en France et les Anglais reprennent *moire*", "Le même mot circule dans les deux sens entre langues, en changeant de forme et de sens.", true),
        o("Le mot est resté en arabe", "Il a voyagé."),
        o("Le mot est un calque du grec", "Il vient de l'arabe."),
        o("Le mot est une onomatopée", "Il désigne une étoffe, sans imitation de bruit."),
      ],
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["savant"],
      type: "qcm",
      question: "Lequel de ces couples est un doublet populaire / savant d'un même mot latin ?",
      options: [
        o("*frêle* / *fragile* (latin *fragilis*)", "Le premier a évolué phonétiquement, le second est repris au latin.", true),
        o("*cheval* / *équestre*", "Les racines latines sont différentes (*caballus* / *equus*)."),
        o("*eau* / *aquatique*", "*Aquatique* est dérivé savant, non le même mot repris deux fois."),
        o("*mer* / *marin*", "*Marin* est un dérivé, non un doublet."),
      ],
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["assimilation"],
      type: "qcm",
      question: "Que montre la prononciation *peneu* pour *pneu* dans des parlers ?",
      options: [
        o("La dislocation d'un groupe de consonnes gênant par une voyelle intercalée", "Le groupe *pn* est inhabituel au début d'un mot français : on intercale une voyelle.", true),
        o("Une étymologie populaire", "Aucun rapprochement avec un mot connu n'est en jeu."),
        o("Un calque", "Aucune traduction de structure n'est en cause."),
        o("Un redoublement", "Aucune syllabe n'est répétée."),
      ],
    },
    {
      id: "e29",
      niveau: 3,
      notions: ["assimilation"],
      type: "qcm",
      question: "Quel mot est un cas d'étymologie populaire d'un emprunt ?",
      options: [
        o("*choucroute*, de l'alsacien *sürkrut* rapproché de *chou*", "Les locuteurs ont remotivé le mot étranger par un mot connu.", true),
        o("*algèbre*", "C'est un emprunt à l'arabe dont la forme est régulière."),
        o("*cégétiste*", "C'est un dérivé de sigle."),
        o("*fromage*", "C'est un cas de métathèse."),
      ],
    },
    {
      id: "e30",
      niveau: 3,
      notions: ["emprunt"],
      type: "vraifaux",
      affirmation: "Aucun phonème n'est jamais emprunté d'une langue à une autre.",
      juste: false,
      pourquoi: "C'est rare, non impossible : l'anglais a acquis le phonème */v/* au contact du français, et des langues bantoues ont repris des consonnes à clic de langues khoisan.",
    },
    {
      id: "e31",
      niveau: 3,
      notions: ["circulation"],
      type: "vraifaux",
      affirmation: "Un mot tend à restreindre son sens dans la langue spéciale et à l'élargir en passant à la langue générale.",
      juste: true,
      pourquoi: "Le forestier spécifie *chêne*, *peuplier*, là où le citadin dit *arbre* ; à l'inverse, *aux abois* ou *démarrer* s'étendent à des emplois nouveaux en passant au grand public.",
    },
    // ------------------------------------------------------------ niveau 4
    {
      id: "e32",
      niveau: 4,
      notions: ["speciales"],
      type: "qcm",
      question: "Quelle conclusion tire Dauzat, à la suite de Van Gennep, sur le secret des argots ?",
      options: [
        o("Le secret est un effet de leur évolution, non un but initial : ils naissent d'institutions de groupe", "Besoin collectif, regroupement, institution : le langage propre vient après ; Halliday ajoute l'identité comme fonction.", true),
        o("Les argots sont fabriqués par des cryptologues", "C'est la thèse de Schwob et de Sainéan, que Dauzat écarte."),
        o("Les argots n'ont aucun lien avec les groupes", "Ils sont une institution du groupe."),
        o("Les argots disparaissent avant d'être compris", "Aucun argument ne soutient cela."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["speciales"],
      type: "qcm",
      question: "Quelle observation moderne contredit la thèse selon laquelle les facteurs sociaux n'agissent pas sur la prononciation ?",
      options: [
        o("Les enquêtes de Labov : la prononciation varie avec la classe sociale et l'identité du groupe", "À New York (1966) et à Martha's Vineyard (1963), des changements de sons sont portés par des groupes sociaux.", true),
        o("La découverte des sigles", "Les sigles concernent le vocabulaire."),
        o("L'invention du verlan", "Le verlan est un procédé lexical."),
        o("La nomenclature de Linné", "Elle concerne les noms d'espèces."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["circulation"],
      type: "qcm",
      question: "Quel mot est un bon exemple d'élargissement de sens à partir du vocabulaire de la marine ?",
      options: [
        o("*arriver* (toucher la rive, du latin *ad ripam*), puis atteindre un lieu quelconque", "Le sens a été étendu d'un milieu étroit (marins) à tous les contextes.", true),
        o("*quille*", "Il reste un terme technique de la marine."),
        o("*gabarit*", "Il reste largement technique, avec un emploi figuré limité."),
        o("*cap*", "Il garde son emploi géographique et nautique."),
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["implantation"],
      type: "qcm",
      question: "Quelle est la meilleure correction de la thèse selon laquelle un haut degré de civilisation entraîne la perte des flexions ?",
      options: [
        o("Les flexions s'allègent surtout dans les langues de grandes communautés en contact, notamment avec des adultes qui apprennent la langue seconde ; elles tiennent aux conditions d'apprentissage, non à la « civilisation »", "Trudgill, Lupyan et Dale relient la complexité grammaticale à la structure sociale ; Sapir (1921) refusait la hiérarchie des langues.", true),
        o("Les langues des peuples sans écriture ont toutes des grammaires simples", "Beaucoup ont des systèmes verbaux très complexes."),
        o("L'arabe classique a perdu le duel", "Il l'a conservé."),
        o("Toutes les langues se simplifient au même rythme", "Le rythme dépend des contacts et de la transmission."),
      ],
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["analogie"],
      type: "qcm",
      question: "Dauzat conclut que l'analogie est inconsciente parce que les mêmes formes apparaissent chez l'enfant et dans l'histoire. De quel type de raisonnement s'agit-il, et quelle est sa portée ?",
      options: [
        o("Un raisonnement par ressemblance : plausible, mais qui ne prouve pas que les locuteurs ne puissent jamais créer des analogies à dessein", "Les jeux de mots et les néologismes montrent des analogies voulues ; la thèse vaut pour l'analogie ordinaire.", true),
        o("Une déduction rigoureuse qui prouve l'inconscience dans tous les cas", "La ressemblance entre deux situations ne donne pas une certitude."),
        o("Une induction à partir d'un grand nombre de langues", "Il s'appuie sur une comparaison entre deux situations, enfant et histoire."),
        o("Un argument d'autorité", "Aucune autorité n'est invoquée."),
      ],
    },
    {
      id: "e37",
      niveau: 4,
      notions: ["analogie"],
      type: "qcm",
      question: "Quelle différence essentielle sépare l'analogie linguistique du tamthīl (analogie des juristes et des logiciens) ?",
      options: [
        o("La première forme ou refait un mot ; le second infère un jugement d'un cas à un autre grâce à une cause commune", "L'une produit une forme, l'autre étend un statut par une raison jugée pertinente (ʿilla).", true),
        o("La première est un raisonnement, le second une flexion", "C'est l'inverse."),
        o("Il n'y a aucune différence, c'est le même procédé", "Leur structure se ressemble, leur objet et leur test diffèrent."),
        o("Le tamthīl est un cas d'onomatopée", "Il n'a aucun rapport avec l'imitation des sons."),
      ],
    },
    {
      id: "e38",
      niveau: 4,
      notions: ["composition", "derivation"],
      type: "qcm",
      question: "*Demi-mondaine* est dérivé de *demi-monde* par le suffixe *-aine*. Pourquoi parle-t-on de paradoxe de parenthésage ?",
      options: [
        o("Le suffixe s'applique à *demi-monde* tout entier pour le sens, alors que la forme se découpe en *demi* + *mondaine*", "Les structures de forme et de sens ne coïncident pas.", true),
        o("Parce que le mot est faux", "Le mot existe et se comprend."),
        o("Parce qu'il contient des parenthèses", "Le terme désigne un désaccord de structure."),
        o("Parce que *monde* est un emprunt", "L'origine de *monde* n'est pas en cause."),
      ],
    },
    // ------------------------------------------------------------ niveau 5
    {
      id: "e39",
      niveau: 5,
      notions: ["emprunt"],
      type: "qcm",
      question: "Le cas de Kupwar (Gumperz et Wilson, 1971) contredit quelle affirmation de Dauzat ?",
      options: [
        o("Qu'entre langues socialement égales, il n'y a aucun emprunt de formes : les syntaxes du marathi, de l'urdu et du kannada y se sont alignées", "Un contact intense et durable entre langues sans hiérarchie nette peut produire des emprunts de structure.", true),
        o("Que les suffixes s'empruntent indirectement", "Le cas ne concerne pas cette thèse."),
        o("Que les mots s'empruntent facilement", "Le cas ne la contredit pas."),
        o("Que l'argot est une institution de groupe", "Le cas ne concerne pas l'argot."),
      ],
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["voies"],
      type: "qcm",
      question: "Un historien constate qu'aucun mot du groupe A n'est passé dans la langue du groupe B. Que peut-il conclure ?",
      options: [
        o("Rien de certain : un emprunt suppose un contact, mais un contact peut ne rien laisser (langue prestigieuse, contact peu intime)", "Le contact est nécessaire à l'emprunt, non suffisant : l'absence d'emprunt ne prouve pas l'absence de contact.", true),
        o("Que les deux groupes ne se sont jamais rencontrés", "L'inférence confond condition nécessaire et condition suffisante."),
        o("Que le groupe B est supérieur", "Aucun lien de ce genre n'est établi."),
        o("Que le groupe A n'a pas de langue", "Rien ne le suggère."),
      ],
    },
  ],
};
