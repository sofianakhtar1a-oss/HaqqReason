import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const causaliteNaturelleOccasionnalisme: Chapitre = {
  id: "causalite-naturelle-occasionnalisme",
  titre: "Causalité naturelle et divine, occasionnalisme",
  resume:
    "Ce que veut dire « cause » (Aristote, falāsifa, muʿtazilites) ; le principe « tout ce qui est mû est mû par un autre » ; l'occasionnalisme ashʿarite, l'habitude divine (ʿāda) et le feu qui brûle le coton chez al-Ghazālī ; Rāzī ; les critiques d'Averroès, de Thomas d'Aquin et de Leibniz ; Malebranche ; Hume et le débat contemporain ; déterminisme et hasard ; le miracle.",
  notions: [
    { id: "causes", nom: "Les quatre causes d'Aristote et le vocabulaire de la cause" },
    { id: "moteur", nom: "Tout ce qui est mû est mû par autre chose : le premier moteur" },
    { id: "falasifa", nom: "La cause chez les falāsifa et les muʿtazilites : concomitance, préparation, tawallud" },
    { id: "occasionnalisme", nom: "L'occasionnalisme ashʿarite : thèse, fondements, ce qu'il ne dit pas" },
    { id: "ghazali", nom: "Al-Ghazālī et le coton qui brûle : les arguments de la dix-septième discussion" },
    { id: "razi", nom: "Rāzī : l'habitude divine, la préparation et la causalité naturelle" },
    { id: "critiques", nom: "Les critiques : Averroès, Thomas d'Aquin, Leibniz" },
    { id: "malebranche", nom: "Malebranche et l'occasionnalisme occidental" },
    { id: "hume", nom: "Hume : l'analyse de l'idée de cause" },
    { id: "contemporain", nom: "Le débat contemporain : régularité, contrefactuels, pouvoirs" },
    { id: "determinisme", nom: "Déterminisme, indéterminisme, acausalité et liberté" },
    { id: "hasard", nom: "Le hasard : ses sens et ses théories" },
    { id: "miracle", nom: "Occasionnalisme et miracle" },
  ],
  sections: [
    {
      id: "causes",
      titre: "Que veut dire « cause » ?",
      blocs: [
        {
          b: "p",
          t: "Le mot « cause » recouvre des choses très différentes : le marteau qui enfonce le clou, la fièvre due à un virus, l'architecte d'une maison, l'objectif d'un voyage. La philosophie de la nature se demande d'abord ce que l'on entend par là, puis si les choses de ce monde sont de **vraies causes** de ce qui leur arrive, ou si tout vient directement de Dieu. C'est le débat entre **causalité naturelle** (les êtres créés agissent réellement les uns sur les autres) et **causalité divine** (Dieu seul est agent), dont l'**occasionnalisme** est la forme la plus radicale. Le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique ») traite la cause au sens métaphysique (ce en vertu de quoi quelque chose existe plutôt que rien), la cause totale, la condition, l'empêchement et la régression infinie : on ne les redit pas ici. On s'occupe de la causalité *dans la nature* : le feu et la brûlure, la pluie et les fruits.",
        },
        { b: "h", t: "Les quatre causes : ce qu'il y a à ajouter" },
        {
          b: "p",
          t: "Aristote (384-322 av. J.-C.) distingue, dans la *Physique* (II, 3) et la *Métaphysique* (A, 3), quatre réponses à la question « pourquoi ? » : la cause **matérielle**, **formelle**, **efficiente** et **finale**. La liste et l'exemple de la statue sont donnés dans le chapitre « Introduction à la métaphysique et son histoire » (section sur Aristote). Il reste à préciser ce que ces mots ne disent pas.",
        },
        {
          b: "def",
          titre: "aitia",
          t: "Le mot grec *aitia*, que l'on traduit par « cause », veut dire d'abord « ce qui est responsable de », « ce qui explique ». Les quatre causes sont donc quatre sortes de **raisons d'être** d'une chose, et non quatre sortes de chocs. Savoir, dit Aristote (*Seconds Analytiques*, I, 2), c'est connaître la cause de la chose. Le sens moderne de « cause », presque réduit à l'efficiente (ce qui produit un effet), est le résultat d'une évolution historique : la science du XVIIe siècle écarte les causes formelle et finale de ses explications physiques.",
        },
        {
          b: "ex",
          titre: "« Ceci est un bateau, cela est une voiture »",
          t: "De l'acier peut devenir un navire ou un camion. Ce qui fait de lui l'un ou l'autre n'est pas la matière (la même), ni seulement le travail de l'ouvrier (la cause efficiente) : c'est la fin pour laquelle on l'organise, naviguer ou rouler. Un objet se définit largement par sa **cause finale**, et la matière déjà transformée n'est pas encore l'objet achevé. Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) en tire une leçon : ne pas confondre les moyens et les fins, l'acte de faire exister une chose et celui de la doter de ses propriétés. Le même exemple montre qu'il faut les quatre causes pour rendre compte d'un seul objet.",
        },
        { b: "h", t: "Cause propre, cause par accident, cause prochaine, cause lointaine" },
        {
          b: "p",
          t: "Aristote note qu'une chose a plusieurs causes à la fois, et que l'on peut en parler à des niveaux différents. Le sculpteur est cause de la statue *en tant que sculpteur*, par son art ; qu'il soit aussi Polyclète, ou un homme pâle, est un accident (*Physique*, II, 3). Il distingue encore la cause en puissance (le sculpteur qui sait sculpter) et en acte (celui qui sculpte en ce moment). La tradition en tire des distinctions utiles pour toute analyse causale.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cause propre et cause par accident", t: "La cause propre (*per se*) produit l'effet en vertu de ce qu'elle est : le médecin guérit en tant que médecin. La cause par accident le fait en vertu d'une circonstance : le médecin musicien guérit, mais non parce qu'il joue de la musique." },
            { titre: "Cause prochaine et cause lointaine", t: "La cause prochaine (*causa proxima*) est la dernière avant l'effet : le coup de feu. La cause lointaine (*causa remota*) est en amont : la fabrication de l'arme. Plus on remonte, plus la responsabilité se dilue (un chercheur dont la découverte sera détournée est une cause lointaine de l'usage qu'on en fait)." },
            { titre: "Cause adéquate, équivalence des conditions", t: "Les juristes se partagent. La théorie de l'**équivalence des conditions** (von Buri, années 1860) tient pour cause toute condition sans laquelle le dommage n'aurait pas eu lieu. La théorie de la **causalité adéquate** (von Kries, 1888) ne retient que les conditions qui rendaient l'effet normalement probable. Une cigarette jetée sur un tas de paille est cause adéquate de l'incendie ; la mise au monde du fumeur est une condition au sens de la première, non de la seconde." },
            { titre: "Cause instrumentale", t: "La scolastique appelle ainsi la cause qui n'agit que par la vertu de l'agent principal : le burin et le marteau du sculpteur. Elle sert, chez Thomas d'Aquin, à penser comment une créature peut agir au nom de Dieu (voir plus bas)." },
          ],
        },
        {
          b: "rem",
          titre: "Deux sens de « cause privative »",
          t: "La scolastique, à la suite d'Augustin (*La Cité de Dieu*, XII, 7), parle de **cause déficiente** (*causa deficiens*) pour la cause du mal vu comme un défaut. Chez Jean Alphonse, la « cause privative » désigne autre chose : la limite des échanges entre chaînes causales parallèles (le corps et l'esprit, un agent pathogène spécialisé). Les deux emplois ne se recouvrent pas.",
        },
        { b: "h", t: "Occasion, circonstance, cause occasionnelle" },
        {
          b: "p",
          t: "Dans le langage courant, une **occasion** est un concours de circonstances favorable. Les occasions peuvent être **casuelles** (issues de la nature, *ex natura*), **voulues** (*ex voluntate*, provoquées par un agent) ou mixtes. Ce sens faible n'est pas celui de l'**occasionnalisme**, où la « cause occasionnelle » est une cause qui n'agit pas du tout : un événement créé qui est seulement l'**occasion** pour laquelle Dieu produit l'effet. Alphonse emploie le mot au sens faible ; il faut le distinguer du sens fort étudié plus bas.",
        },
        {
          b: "def",
          titre: "ʿilla, sabab, muʾaththir, fāʿil",
          t: [
            "Les théologiens et les philosophes de langue arabe disposent d'un vocabulaire riche. **ʿIlla** : cause au sens strict, dont l'effet suit ; en droit, la raison d'un jugement. **Sabab** : moyen, « corde » qui relie, cause occasionnelle ou instrument ; c'est le mot des « causes secondes » (*asbāb*). **Muʾaththir** : ce qui exerce un effet, cause efficiente. **Fāʿil** : agent. **Mūjib** : ce qui rend nécessaire. L'expression *Musabbib al-asbāb* (« Celui qui produit les causes ») est une épithète courante de Dieu en théologie et en spiritualité ; les listes classiques des noms de Dieu ne la comptent pas.",
            "Chez Thomas d'Aquin, Dieu est cause efficiente, exemplaire et **finale** de toutes choses (*Somme théologique*, I, q. 44, a. 4) : la « cause des causes » n'est donc pas opposée à la cause finale, comme certains vocabulaires le laissent entendre.",
          ],
        },
        {
          b: "rem",
          titre: "Puissance, pouvoir, causalité orientée",
          t: "Jean Alphonse distingue la *puissance* (causalité non orientée, simple potentialité) du *pouvoir* (causalité orientée vers un effet). C'est un usage propre à cet auteur ; la « puissance » d'Aristote (*dunamis*), qui s'oppose à l'acte, est traitée dans « Substance, accident, matière et forme ».",
        },
        {
          b: "retenir",
          t: [
            "Aristote : quatre sortes de raisons d'être ; l'efficiente n'est qu'une d'entre elles. La cause moderne est surtout efficiente.",
            "Cause propre ou par accident, prochaine ou lointaine ; en droit, équivalence des conditions ou causalité adéquate.",
            "« Occasion » a un sens faible (circonstance) et un sens fort (occasionnalisme).",
            "Arabe : ʿilla, sabab, muʾaththir, fāʿil ; *Musabbib al-asbāb* est une épithète, non un des noms classiques.",
          ],
        },
      ],
    },
    {
      id: "moteur",
      titre: "Tout ce qui est mû est mû par autre chose : le premier moteur",
      blocs: [
        {
          b: "p",
          t: "Le cœur de la physique d'Aristote est une thèse sur le mouvement (*kinēsis*, qui désigne tout changement). Dans la *Physique* (VII, 1 puis VIII), il pose que **tout ce qui est mû est mû par autre chose** (*omne quod movetur ab alio movetur*). Une chose ne se donne pas ses mouvements : si elle est mue, c'est parce qu'un moteur, distinct de ce qui est mû, l'actualise. La pierre qui roule est poussée ; la main qui pousse est mue par le bras, le bras par le muscle.",
        },
        {
          b: "p",
          t: "Aristote ne sépare pas ce principe de sa méthode : on part des faits observés et des opinions admises (les *endoxa*), on les discute, et on retient ce qui résiste. Il note qu'il serait ridicule de démontrer que la nature existe : on la constate. Mais chaque fait observé a une cause, et le mouvement exige un moteur extérieur. Il en tire la nécessité d'un **premier moteur**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il y a du mouvement.",
            "Tout mû est mû par autre chose.",
            "La série des moteurs, quand chacun ne meut que parce qu'il est mû par le précédent *ici et maintenant* (comme la main, le bâton et la pierre), ne peut pas être infinie : sans premier terme, il n'y aurait aucun mouvement, comme un bâton ne meut rien s'il n'y a pas de main.",
            "Donc il existe un premier moteur qui meut sans être mû (*Physique*, VIII, 5-6).",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → (q ∨ r)", "r → s", "¬s"],
          conclusion: "q",
          legende: "L'argument du premier moteur. $p$ : « il y a du mouvement » ; $q$ : « la série des moteurs a un premier terme » ; $r$ : « la série des moteurs est infinie » ; $s$ : « il n'y a pas de mouvement du tout ». Les trois étapes sont : ce qui est (le mouvement) suppose une série finie ou infinie ; une série infinie ôterait tout mouvement ; or il y en a. La forme est valide ; le poids repose sur la prémisse « $r → s$ », qui ne vaut que pour les séries **par essence**.",
        },
        {
          b: "piege",
          titre: "Le premier moteur n'est pas encore le Dieu créateur",
          t: "Le premier moteur d'Aristote meut comme un objet de désir (cause finale ; voir le chapitre « Introduction à la métaphysique et son histoire », section « Le premier moteur »). Il n'a pas créé le monde, qu'Aristote croit éternel. L'argument de Thomas d'Aquin (la première voie) et la régression infinie des causes sont étudiés dans « Nécessaire, possible, cause et Dieu comme Être nécessaire », qui examine aussi les objections de Hume, de Kant et de Russell. On y renvoie ; on n'y revient pas.",
        },
        {
          b: "rem",
          titre: "Cause première libre ou nécessitée ?",
          t: "La cause première produit-elle le monde par nécessité de nature ou par choix ? Les falāsifa tiennent que Dieu cause nécessairement, par émanation (Plotin, puis Avicenne) ; les mutakallimūn que Dieu crée librement, par volonté (*irāda*). L'enjeu est la liberté de l'acte créateur : il est traité dans « Création du monde : ḥudūth et qidam » et « Le prépondérant (murajjiḥ) et le principe de raison ». Le vocabulaire de Jean Alphonse y ajoute la formule d'une cause première « sans nécessité de causer », libre de causer ; elle recoupe la position des mutakallimūn.",
        },
        {
          b: "retenir",
          t: [
            "Principe : tout ce qui est mû est mû par autre chose (Physique VII-VIII).",
            "La série qui est visée est hiérarchique (par essence) et non une succession dans le temps.",
            "Le premier moteur d'Aristote est cause finale du mouvement du ciel, non créateur.",
            "Les preuves de la cause première et leurs objections : voir « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
          ],
        },
      ],
    },
    {
      id: "falasifa",
      titre: "Cause, préparation et concomitance : falāsifa et muʿtazilites",
      blocs: [
        {
          b: "p",
          t: "Avant l'occasionnalisme, il faut voir la thèse qu'il combat. Les **falāsifa** reprennent à Aristote l'idée que les choses naturelles ont des **natures** dont découlent leurs actions : le feu a pour nature de brûler. Ils lui donnent une forme métaphysique précise.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avicenne (980-1037) : la vraie cause est concomitante", t: "Dans le livre VI des *Ilāhiyyāt* du *Shifāʾ*, Ibn Sīnā distingue la cause qui donne l'existence et celle qui ne fait que mettre en mouvement. Le bâtisseur n'est cause du mouvement des matériaux que par accident : la maison tient sans lui. La vraie cause d'existence est **simultanée** à son effet, comme la lumière du soleil à l'éclairement. Cette idée sera au cœur de la preuve de Dieu par la dépendance continue (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »)." },
            { titre: "La préparation et le Donneur de formes", t: "Le feu, la chaleur, l'eau préparent la matière (*istiʿdād*) à recevoir une forme ; c'est le **Donneur de formes** (*wāhib al-ṣuwar*), l'Intellect agent, qui l'accorde. Même pour les philosophes, la cause immédiate des événements du monde sublunaire n'est donc pas le feu seul. Ce point sera retourné contre eux par al-Ghazālī (voir plus bas). La théorie est exposée dans « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
            { titre: "Les muʿtazilites : la cause qui nécessite (tawallud)", t: "Les muʿtazilites admettent des effets **engendrés** (*mutawallidāt*, théorie du *tawallud*) : lorsqu'on lève la main, la bague qu'elle porte bouge nécessairement. Pour ʿAbd al-Jabbār (mort en 1025), la cause (*ʿilla*, *mūjib*) est **concomitante** à son effet : quand elle est posée, l'effet a lieu. Il applique ce modèle à la morale : l'aspect qui rend un acte mauvais (par exemple l'injustice) ne peut exister sans le rendre mauvais, d'une nécessité interne, non d'un décret. Voir « Les muʿtazilites : aspects et valeur objective »." },
          ],
        },
        {
          b: "p",
          t: "La conception partagée est celle d'une **nécessité causale** : la cause totale étant posée, l'effet suit. Elle s'oppose point par point à celle des ashʿarites, pour qui entre le feu et la brûlure il n'y a pas de lien nécessaire, mais une habitude que Dieu maintient.",
        },
        {
          b: "retenir",
          t: [
            "Falāsifa : natures, causes réelles, préparation de la matière, Donneur de formes ; la vraie cause d'existence est simultanée à l'effet.",
            "Muʿtazilites : effets engendrés (*tawallud*) ; la cause (*ʿilla*) est concomitante à l'effet et le nécessite.",
            "Les ashʿarites refusent cette nécessité entre créatures.",
          ],
        },
      ],
    },
    {
      id: "occasionnalisme",
      titre: "L'occasionnalisme ashʿarite : thèse et fondements",
      blocs: [
        {
          b: "def",
          titre: "occasionnalisme, ʿāda",
          t: [
            "L'**occasionnalisme** est la thèse selon laquelle les créatures n'ont aucune efficacité causale propre : Dieu est le **seul agent véritable**, et ce que l'on appelle « causes » naturelles n'est que l'**occasion** à laquelle Dieu produit l'effet. Majid Fakhry en donne la formule dans *Islamic Occasionalism and its Critique by Averroës and Aquinas* (1958, rééd. 2008) : l'efficacité exclusive de Dieu, dont l'intervention directe est la manifestation de tous les événements naturels.",
            "La **ʿāda** (habitude, coutume, usage constant) est l'ordre habituel que Dieu institue et maintient : entre tel pouvoir et tel acte, entre le feu et la brûlure, une régularité qui n'est pas une propriété efficace des choses, mais l'usage constant du Créateur.",
          ],
        },
        {
          b: "piege",
          titre: "L'occasionnalisme n'est pas la négation de la régularité",
          t: "C'est l'erreur la plus répandue. Les ashʿarites ne disent pas que le feu brûle au hasard, ni que la nature n'a pas d'ordre. Ils affirment au contraire que Dieu maintient une régularité constante (*jarayān al-ʿāda*), que l'on peut observer, prévoir et mesurer, et qui fonde la science et la vie ordinaire. Ce qu'ils nient, c'est que cette régularité vienne d'une **nécessité interne aux choses** : l'ordre est voulu, non imposé par les natures. La différence est dans le *fondement*, non dans le *constat*.",
        },
        { b: "h", t: "Les trois piliers de la thèse" },
        {
          b: "cartes",
          items: [
            { titre: "La toute-puissance", t: "Tout ce qui n'implique pas de contradiction (*mumkin*) relève du pouvoir de Dieu, et il n'y a pas de nature qui lui impose quoi que ce soit. Admettre qu'une créature produise réellement un effet reviendrait à limiter ce pouvoir. L'argument est développé dans « Dieu, pouvoir et volonté chez al-Ījī »." },
            { titre: "L'atomisme et les accidents éphémères", t: "Le monde est fait d'atomes et d'accidents que Dieu recrée à chaque instant : un accident ne dure pas deux instants. Dans ce cadre, un accident ne peut pas en produire un autre, puisqu'il n'existe plus quand l'autre apparaît. Voir « Substance, accident, matière et forme » et « Identité, individuation, universaux, parties et touts »." },
            { titre: "Le kasb : le même schéma pour l'action humaine", t: "Pour l'homme, Dieu crée le pouvoir et l'acte, et l'homme « acquiert » (*kasb*) ce que Dieu crée. L'idée est parente de l'occasionnalisme naturel et appliquée à la responsabilité. Voir « Al-Ījī : kasb, motif et responsabilité » et « Contrainte et choix : positions et débats ottomans »." },
          ],
        },
        {
          b: "p",
          t: "Le Coran fournit aux ashʿarites ses points d'appui.",
        },
        { b: "p", t: "« فَلَمْ تَقْتُلُوهُمْ وَلَٰكِنَّ ٱللَّهَ قَتَلَهُمْ وَمَا رَمَيْتَ إِذْ رَمَيْتَ وَلَٰكِنَّ ٱللَّهَ رَمَىٰ وَلِيُبْلِىَ ٱلْمُؤْمِنِينَ مِنْهُ بَلَآءً حَسَنًا إِنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌ »  Traduction : « Ce n'est pas vous qui les avez tués, mais Dieu les a tués ; et ce n'est pas toi qui as lancé quand tu as lancé, mais Dieu a lancé, afin d'éprouver les croyants d'une belle épreuve de Sa part. Dieu est Audient et Connaissant. » (Coran 8:17)" },
        { b: "p", t: "« وَٱللَّهُ خَلَقَكُمْ وَمَا تَعْمَلُونَ »  Traduction : « Alors que Dieu vous a créés, vous et ce que vous faites. » (Coran 37:96)" },
        { b: "p", t: "« ءَأَنتُمْ تَزْرَعُونَهُۥٓ أَمْ نَحْنُ ٱلزَّٰرِعُونَ »  Traduction : « Est-ce vous qui le faites croître, ou sommes-Nous celui qui le fait croître ? » (Coran 56:64, sur ce que l'on sème)" },
        {
          b: "rem",
          t: "Ces versets n'ont pas, en eux-mêmes, un sens univoque : les muʿtazilites lisent 8:17 comme la reconnaissance du secours de Dieu, non comme la négation de l'acte du croyant, et lisent le *mā* de 37:96 (« ce que vous faites » ou « ce que vous fabriquez »). Les ashʿarites s'en servent comme d'un faisceau d'indices avec l'argument de la toute-puissance. Le même Coran parle de la pluie qui fait sortir les fruits, et des « causes » de la vie : cela leur sera objecté (voir plus bas).",
        },
        { b: "h", t: "L'argument de l'omnipotence chez al-Ījī" },
        {
          b: "p",
          t: "ʿAḍud al-Dīn al-Ījī (mort en 1355) fait de Dieu le seul pouvoir efficace et le seul véritable agent. Son raisonnement tient en peu de lignes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout ce qui n'est pas Dieu est contingent (*mumkin*).",
            "Un contingent ne peut produire l'existence d'un autre contingent : s'il le faisait, il serait, pour cet effet, une cause qui suffit à le rendre nécessaire.",
            "Donc seul le Nécessaire produit l'existence.",
            "Donc Dieu est le seul agent. Et comme tous les contingents sont égaux par rapport au pouvoir de Dieu, celui-ci s'étend à tous.",
          ],
        },
        {
          b: "rem",
          t: "La deuxième prémisse est la plus contestée : on peut tenir qu'un contingent peut être cause d'un autre sans être nécessaire par soi (il l'est « par un autre », selon la distinction d'Avicenne développée dans « Nécessaire, possible, cause et Dieu comme Être nécessaire »). C'est précisément ce que fait la tradition avicennienne.",
        },
        {
          b: "retenir",
          t: [
            "Occasionnalisme : Dieu seul est cause ; les créatures sont des occasions.",
            "La ʿāda est un ordre constant : l'occasionnalisme explique la régularité, il ne la nie pas.",
            "Fondements : toute-puissance, atomisme des accidents, kasb pour l'action humaine.",
          ],
        },
      ],
    },
    {
      id: "ghazali",
      titre: "Le coton et le feu : la dix-septième discussion d'al-Ghazālī",
      blocs: [
        {
          b: "histoire",
          titre: "Al-Ghazālī et le Tahāfut",
          t: "Abū Ḥāmid al-Ghazālī (1058-1111) écrit vers 1095 l'*Incohérence des philosophes* (*Tahāfut al-falāsifa*), divisée en vingt discussions. La dix-septième est intitulée « sur leur affirmation que la connexion entre ce qu'on tient d'ordinaire pour cause et ce qu'on tient pour effet est nécessaire ». Il y attaque le point sur lequel, dit-il, les philosophes fondent leur refus des miracles. Il ne combat pas la science de la nature : il lui refuse un statut métaphysique.",
        },
        { b: "h", t: "Ce qui est en question" },
        {
          b: "p",
          t: "Ghazālī prend pour exemple le **coton** qui brûle au contact du **feu**. Son point : l'observation nous montre que la brûlure a lieu **avec** (*ʿinda*) le contact du feu, non qu'elle a lieu **par** (*bi*) lui. Voir une succession n'est pas voir une production. Tout le raisonnement qui suit part de cette distinction entre « avec » et « par ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nous observons que le coton brûle quand il touche le feu, et jamais qu'il brûle *par* le feu : ce que l'observation établit est la concomitance.",
            "Le feu est un corps inanimé ; on ne sait pas comment il agirait sans le vouloir. Pour dire qu'il est agent, il faudrait une preuve au-delà de l'observation, et les philosophes n'en ont pas.",
            "Les philosophes eux-mêmes ne soutiennent pas que le feu seul fait exister la brûlure : l'existence des formes vient du **Donneur de formes**, et le feu ne fait que préparer. Même dans leur système, l'agent de la brûlure n'est donc pas le feu.",
            "Il est donc plus simple de dire que l'agent est Dieu, qui crée la brûlure (par Lui-même ou par des anges) quand le coton rencontre le feu, parce que c'est Son habitude.",
          ],
        },
        {
          b: "piege",
          titre: "« Si le feu était cause nécessaire, le coton brûlerait » ne prouve rien",
          t: "On ne peut pas déduire de « le coton brûle toujours au contact du feu » que « le feu est cause nécessaire de la brûlure ». Ce serait affirmer le conséquent : de « si $p$ alors $q$ » et de $q$, on ne tire pas $p$. La régularité est un fait ; la nécessité est une interprétation de ce fait. Ghazālī ne nie pas le fait.",
        },
        { b: "h", t: "Le possible et le scepticisme : le livre devenu enfant" },
        {
          b: "p",
          t: "Une objection vient aussitôt : si Dieu peut faire autre chose, tout devient incertain. Ghazālī la reprend avec un exemple devenu célèbre : on pourrait laisser un livre dans sa maison et le retrouver transformé en un jeune esclave, ou laisser un enfant et le retrouver chien. Sa réponse est que Dieu n'a pas fait ces choses, et que nous le savons : Il **crée en nous** une connaissance nécessaire que cela n'a pas eu lieu. La régularité fonde ainsi une certitude pratique, que Dieu rend solide, sans qu'elle soit une nécessité logique. C'est la même idée que celle qui, plus tard, donnera à Rāzī de quoi justifier l'induction (voir plus bas).",
        },
        { b: "h", t: "Abraham et le feu" },
        {
          b: "p",
          t: "Le Coran raconte que le feu où l'on jeta Abraham ne le brûla pas :",
        },
        { b: "p", t: "« قُلْنَا يَٰنَارُ كُونِى بَرْدًا وَسَلَٰمًا عَلَىٰٓ إِبْرَٰهِيمَ »  Traduction : « Nous dîmes : Ô feu, sois fraîcheur et salut pour Abraham. » (Coran 21:69)" },
        {
          b: "p",
          t: "Pour les philosophes, un tel événement est impossible si l'on entend que le feu qui touche un corps le brûle nécessairement. Ghazālī a deux répliques. La première nie la nécessité : Dieu ne crée simplement pas la brûlure. La seconde, plus prudente, admet que les choses aient des propriétés, mais que Dieu puisse modifier le feu, le corps du prophète ou leur rencontre ; le feu pourrait perdre sa qualité, ou le corps d'Abraham recevoir une qualité qui lui résiste. Michael Marmura et d'autres y ont lu une « seconde théorie » causale, plus nuancée que la première ; d'autres historiens la jugent compatible avec l'occasionnalisme strict. La question reste discutée.",
        },
        {
          b: "rem",
          titre: "Ce que Ghazālī veut, ce qu'il ne veut pas",
          t: "Il veut **ouvrir la possibilité des miracles** (voir la section sur le miracle) et refuser que la nature soit une puissance autonome qui limiterait celle de Dieu. Il ne veut ni abolir la médecine, ni renoncer aux sciences de la nature : il tient même que la science du monde s'apprend par ces régularités. Il le dit en d'autres lieux, notamment dans ses écrits de spiritualité, où il recommande de s'appuyer sur les causes tout en remettant leur efficacité à Dieu.",
        },
        {
          b: "retenir",
          t: [
            "Argument central : l'observation donne « avec » (ʿinda), non « par » (bi) ; elle ne prouve pas l'efficacité.",
            "Les philosophes concèdent eux-mêmes que le feu ne donne pas la forme : le Donneur de formes en est l'agent.",
            "La régularité fonde une certitude pratique, que Dieu crée dans nos esprits ; elle ne fonde pas une nécessité logique.",
            "Une seconde position de Ghazālī, plus modérée, est discutée par les historiens.",
          ],
        },
      ],
    },
    {
      id: "razi",
      titre: "Rāzī : l'habitude divine, la préparation et la causalité naturelle",
      blocs: [
        {
          b: "p",
          t: "Fakhr al-Dīn al-Rāzī (1149-1210) reprend le schéma ashʿarite et l'infléchit. Les études récentes (notamment celles d'Ayman Shihadeh, dont s'inspire ce passage) montrent qu'il ne se réduit ni à l'occasionnalisme strict ni au naturalisme des philosophes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'ashʿarisme ancien", t: "Dans ses écrits de jeunesse (*Uṣūl al-dīn*), Rāzī soutient que Dieu institue et préserve une régularité entre types de pouvoir et types d'actes. Ce n'est pas une propriété efficace des choses, mais l'**ordre habituel** (*ʿāda*)." },
            { titre: "Deux points de désaccord avec Avicenne", t: "Dans sa théorie ultérieure de l'action, l'analyse de Rāzī est proche de celle d'Ibn Sīnā, sauf sur deux points qui tiennent à l'atomisme du temps et à l'occasionnalisme : le temps est continu pour Ibn Sīnā, atomique pour le kalām ; et les causes créées n'ont pas la même efficacité." },
            { titre: "Le Mulakhkhaṣ", t: "Dans cet ouvrage de style philosophique, Rāzī estime que l'occasionnalisme et le volontarisme sont les seules voies pour prouver la prophétie : affirmer la volonté sans contrainte de Dieu et sa toute-puissance, en s'appuyant sur le seul miracle. On est ainsi renvoyé du philosophe au kalām." },
          ],
        },
        { b: "h", t: "Le verset de la pluie et des fruits" },
        {
          b: "p",
          t: "Quand le Coran dit que Dieu fait descendre une eau du ciel et fait sortir par elle des fruits, faut-il lire que Dieu crée les fruits directement, ou par des natures inhérentes à l'eau et à la terre ?",
        },
        { b: "p", t: "« ٱلَّذِى جَعَلَ لَكُمُ ٱلْأَرْضَ فِرَٰشًا وَٱلسَّمَآءَ بِنَآءً وَأَنزَلَ مِنَ ٱلسَّمَآءِ مَآءً فَأَخْرَجَ بِهِۦ مِنَ ٱلثَّمَرَٰتِ رِزْقًا لَّكُمْ فَلَا تَجْعَلُوا۟ لِلَّهِ أَندَادًا وَأَنتُمْ تَعْلَمُونَ »  Traduction : « Lui qui a fait de la terre une couche pour vous et du ciel un édifice, et qui a fait descendre du ciel une eau par laquelle Il a fait sortir des fruits comme nourriture pour vous. Ne donnez donc pas d'égaux à Dieu, alors que vous savez. » (Coran 2:22)" },
        {
          b: "p",
          t: "Rāzī répond (*Tafsīr*, commentaire de ce verset) que Dieu peut créer directement, sans intermédiaire (*ibtidāʾan*), sans que cela contredise sa capacité d'agir par des processus naturels. Les théologiens « plus tardifs » ont tort de croire les deux vues incompatibles : ils n'en ont pas de preuve. Ce que le verset établit, c'est que Dieu est l'auteur ; non qu'Il agit toujours sans mode.",
        },
        { b: "h", t: "Pouvoir, motif et implication" },
        {
          b: "p",
          t: "Dans la théorie de l'action de Rāzī, le **pouvoir** (*qudra*) joint au **motif** (*dāʿī*) entraîne l'acte avec nécessité. C'est l'**implication** (*istilzām*). Mais cette implication pose un problème dans un monde où Dieu crée tout.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La combinaison du pouvoir et du motif implique nécessairement l'acte.",
            "Mais l'antécédent (*malzūm*, pouvoir et motif) et le conséquent (*lāzim*, l'acte) existent tous deux par le pouvoir de Dieu, comme la substance et l'accident, concomitants, mais l'un et l'autre créés.",
            "Donc les causes créées, y compris les actes humains, ne sont que des **conditions** de l'efficacité divine, plutôt des causes de type matériel que des causes efficientes.",
          ],
        },
        {
          b: "p",
          t: "Dans les *Maṭālib*, Rāzī en tire une synthèse : « le serviteur est un véritable agent ». Il réunit trois points. La combinaison pouvoir-motif implique l'acte (au sens d'un dénominateur commun faisant fonction de cause préparatoire, *sabab muʿidd*, et de cause efficiente, *sabab muʾaththir*). Le créateur du pouvoir et du motif est Dieu. La prépondérance dépend d'un prépondérant, et celui-ci est produit par Dieu. D'où la conclusion : l'homme est agent véritable, car l'agent de l'acte est son pouvoir et son motif, et tous ses actes se produisent selon le décret de Dieu, sans qu'un atome n'y échappe. Shihadeh juge le texte peu clair sur l'origine causale ; il en conclut que Rāzī admet une **causalité naturelle** (un lien réel, direct, uniforme, ordinairement nécessaire), ce qui le sépare de l'ashʿarisme classique. C'est une interprétation, que tous ne partagent pas.",
        },
        {
          b: "p",
          t: "Dans les *Mabāḥith*, Rāzī précise : Dieu crée directement tous les êtres ; certains exigent la seule possibilité, d'autres des facteurs préparatoires (*muʿidd*). La production par causes préparatoires ne contredit pas l'agence volontaire de Dieu, qui peut, en principe, créer sans elles. C'est pourquoi les miracles prophétiques sont possibles : Dieu suspend l'ordre naturel. Pour la théorie complète de l'action humaine, voir « La théorie de l'action humaine de Rāzī ».",
        },
        { b: "h", t: "L'habitude comme fondement d'une présomption" },
        {
          b: "p",
          t: "Dans le *Maḥṣūl* (II/2), Rāzī utilise l'habitude divine pour une question de méthode juridique : pourquoi la **convenance** (*munāsaba*) entre une règle et un avantage fonde-t-elle une présomption, alors que les actes de Dieu n'ont pas de motif ? Il compare avec la nature : la rotation des sphères, le lever et le coucher des astres, leur forme et leur luminosité ne sont pas nécessaires (*wājib*), mais Dieu maintient Sa coutume, et l'on présume qu'ils demeureront demain. De même la pluie à l'occasion des nuages, la satiété après avoir mangé, la soif apaisée par la boisson, la brûlure au contact du feu. La répétition fonde une présomption proche de la certitude ; on constate par induction des jugements et des avantages concomitants, sans que l'un soit cause ou motif de l'autre.",
        },
        {
          b: "rem",
          titre: "La loi et le monde",
          t: "Rāzī établit un parallèle : l'uniformité soutenue par Dieu dans les choses créées (observable, mesurable) trouve son pendant dans les jugements de la Loi. Dans les deux cas, on peut inférer, car il y a une régularité (*ʿāda*), sans que Dieu soit motivé ni nécessité, logiquement, métaphysiquement ou moralement. Que la Loi serve en général le bien des hommes n'implique pas que Dieu commande *pour* ce bien. On note que la brûlure est dite avoir lieu « au contact » (*ʿinda*) du feu, non « par » lui, l'expression même de Ghazālī. Pour le détail moral, voir « Rāzī contre le réalisme muʿtazilite et éthique divine ». Pour le statut de l'induction, voir « Induction, abduction, confirmation et probabilité ».",
        },
        {
          b: "retenir",
          t: [
            "Rāzī est ashʿarite dans sa théorie de la création directe et de l'ʿāda, mais il admet la préparation et un lien réel, ordinairement nécessaire, entre pouvoir-motif et acte.",
            "Il refuse de tenir pour incompatibles la création directe et l'agir par causes préparatoires.",
            "L'habitude divine fonde chez lui une présomption proche de la certitude, sans motif divin ni nécessité.",
          ],
        },
      ],
    },
    {
      id: "critiques",
      titre: "Les critiques : Averroès, Thomas d'Aquin, Leibniz",
      blocs: [
        {
          b: "p",
          t: "L'occasionnalisme a été attaqué de trois côtés, avec trois arguments différents. Chacun, dans sa forme la plus forte, est sérieux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Averroès (1126-1198) : sans causes, pas de science", t: "Dans le *Tahāfut al-tahāfut* (vers 1180), Ibn Rushd répond à Ghazālī : nier que les choses ont des causes efficientes, c'est nier que l'on puisse connaître, car connaître une chose, c'est la connaître par sa cause. Sans natures, les définitions, les démonstrations et la distinction entre le feu et l'eau perdent leur sens : si le feu pouvait aussi bien refroidir que brûler, l'on ne pourrait même plus dire ce qu'il est. Il ne nie pas que Dieu soit cause première et conserve le monde : il refuse que cette dépendance supprime l'action propre des créatures. Dans les *Manāhij al-adilla*, il fait de l'ordre et de la finalité du monde, c'est-à-dire de la régularité des natures, la voie coranique vers Dieu (voir « Création du monde : ḥudūth et qidam »)." },
            { titre: "Thomas d'Aquin (1225-1274) : ôter les causes secondes, c'est diminuer Dieu", t: "Dans la *Somme contre les Gentils* (III, 69) et la *Somme théologique* (I, q. 105, a. 5), Thomas soutient que Dieu agit en tout et en chacun, mais que cela ne supprime pas l'action propre des créatures : il y a un **concours** divin. Refuser aux choses leur action propre diminue la perfection des créatures, donc la puissance du Créateur, qui a communiqué sa causalité. L'argument est théologique : la bonté de Dieu est de donner aux êtres non seulement l'être, mais aussi de pouvoir agir." },
            { titre: "Leibniz (1646-1716) : le miracle perpétuel", t: "Leibniz reproche à l'occasionnalisme de Malebranche de multiplier les miracles : si Dieu intervient à chaque événement, il n'y a plus d'ordre naturel intelligible. Il y oppose l'**harmonie préétablie** (*Système nouveau de la nature*, 1695), où chaque substance tire ses effets de sa propre nature. Il ne vise pas les ashʿarites nommément, mais l'enjeu est identique." },
          ],
        },
        {
          b: "p",
          t: "Il existe un argument supplémentaire, que les défenseurs de l'occasionnalisme connaissent : si Dieu crée tout, y compris les actes humains, qu'en est-il de la responsabilité ? La réponse est le *kasb* (voir « Al-Ījī : kasb, motif et responsabilité »). Ni Thomas ni Averroès ne le jugent convaincant : le débat reste ouvert.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "La question n'est pas de choisir un camp, mais de voir ce que chaque position coûte et rapporte. L'occasionnalisme garantit la souveraineté divine et la possibilité du miracle ; il paie en rendant la science de la nature moins évidente comme connaissance de natures. La causalité naturelle garantit la science et l'ordre ; elle doit expliquer comment les natures dépendent à chaque instant de Dieu. Rāzī montre qu'on peut réserver à Dieu la création de tout sans refuser les causes préparatoires ; Averroès, que l'ordre du monde peut servir de signe de Dieu ; Thomas, que l'on peut tenir Dieu pour cause première et la créature pour cause seconde.",
        },
        {
          b: "retenir",
          t: [
            "Averroès : sans natures et sans causes, il n'y a ni définition ni science ; Dieu reste cause première.",
            "Thomas : la cause seconde agit vraiment, par le concours divin ; la nier amoindrit la perfection des créatures.",
            "Leibniz : un Dieu qui agit seul à chaque instant fait de la nature un miracle perpétuel.",
          ],
        },
      ],
    },
    {
      id: "malebranche",
      titre: "Malebranche et l'occasionnalisme occidental",
      blocs: [
        {
          b: "p",
          t: "L'occasionnalisme occidental naît d'un problème différent : non plus la toute-puissance, mais l'**union de l'âme et du corps** après Descartes. Si l'âme est pensée et le corps étendue, comment l'un agit-il sur l'autre ? Louis de La Forge (*Traité de l'esprit de l'homme*, 1666) et Arnold Geulincx (1624-1669) en font une première réponse : Dieu produit dans l'âme les pensées à l'occasion des mouvements du corps, et dans le corps les mouvements à l'occasion des volontés. Pour la version cartésienne du problème, voir « Âme, corps et dualisme ».",
        },
        {
          b: "histoire",
          titre: "Création continuée et conservation",
          t: "Descartes soutient dans la troisième *Méditation* (1641) que la conservation d'une chose n'est qu'une création continuée : la durée de la vie se divise en parties indépendantes, et il faut une cause qui me recrée à chaque instant. C'est le terreau de l'occasionnalisme, comme l'éphémérité des accidents l'est de celui des ashʿarites (voir « Substance, accident, matière et forme »).",
        },
        {
          b: "def",
          titre: "l'efficace et la liaison nécessaire chez Malebranche",
          t: "Nicolas Malebranche (1638-1715), dans la *Recherche de la vérité* (1674-1675, livre VI, éclaircissement XV), pose un **critère** : une cause véritable est une cause dont l'esprit aperçoit que l'effet suit *nécessairement*. Or, dit-il, entre un corps et un mouvement, ou entre un esprit fini et un autre, on n'aperçoit aucune liaison nécessaire. On n'en aperçoit une qu'entre la volonté d'un être tout-puissant et son effet : il est contradictoire que Dieu veuille et que la chose ne se fasse pas. Donc seul Dieu est cause véritable ; les causes naturelles sont des **occasions**.",
        },
        {
          b: "p",
          t: "Le monde de Malebranche n'est pourtant pas sans lois. Dans le *Traité de la nature et de la grâce* (1680), il soutient que Dieu agit par des **volontés générales**, selon des lois simples, et non par des volontés particulières à chaque événement. Les régularités sont donc voulues par Dieu, et les corps y obéissent : comme chez les ashʿarites, l'occasionnalisme n'est pas la négation de l'ordre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qui rapproche l'ashʿarisme et Malebranche", t: "Dieu seul est cause véritable ; les régularités sont des habitudes ou des lois voulues ; la science de la nature décrit un ordre, non des pouvoirs." },
            { titre: "Ce qui les distingue", t: "Malebranche part de l'union âme-corps et de la liaison nécessaire ; les ashʿarites partent de la toute-puissance et de l'atomisme des accidents. Le critère de la cause n'est pas, chez les ashʿarites, la liaison que perçoit l'esprit. Les historiens se méfient aussi d'y chercher une influence : les liens directs entre les deux traditions ne sont pas établis." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Malebranche : une vraie cause est liée à son effet par une nécessité que l'esprit aperçoit ; seule la volonté de Dieu l'est.",
            "Dieu agit par volontés générales : les lois de la nature sont voulues et stables.",
            "Leibniz y objecte le miracle perpétuel ; Hume tournera le critère contre Malebranche.",
          ],
        },
      ],
    },
    {
      id: "hume",
      titre: "Hume : l'analyse de l'idée de cause",
      blocs: [
        {
          b: "p",
          t: "David Hume (1711-1776) se demande d'où vient l'idée de cause. Dans le *Traité de la nature humaine* (I, III, 1739-1740) puis l'*Enquête sur l'entendement humain* (1748, sections IV et VII), il part de son empirisme : toute idée vient d'une impression. Il cherche donc l'impression dont vient l'idée de **connexion nécessaire**. Ce chapitre traite l'*analyse de l'idée de cause* ; le problème de l'induction (pourquoi projeter le passé sur l'avenir) est traité dans « Induction, abduction, confirmation et probabilité », et l'objection de Hume au principe « tout commencement a une cause » dans « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Quand nous regardons deux boules de billard qui se heurtent, nous voyons un mouvement suivi d'un autre. Nous ne voyons ni force, ni pouvoir, ni lien qui passerait de l'une à l'autre.",
            "Nous observons trois relations : la **contiguïté**, la **priorité** de la cause, et la **conjonction constante** de cas semblables.",
            "Un seul cas ne donne pas l'idée de nécessité. C'est la répétition qui l'engendre : après plusieurs cas, l'esprit, par **habitude**, passe de l'un à l'autre et attend l'effet.",
            "L'idée de nécessité vient donc d'une impression **interne**, le sentiment de cette détermination de l'esprit, que nous projetons sur les choses.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Hume contre la perception du lien nécessaire. $p$ : « nous percevons dans les objets mêmes la connexion nécessaire » ; $q$ : « un seul cas suffirait à nous donner l'idée de nécessité, sans répétition ». Si nous percevions la connexion, un seul cas suffirait ; or il ne suffit pas ; donc nous ne la percevons pas. La forme est un modus tollens ; la prémisse $p → q$ est le point discutable.",
        },
        {
          b: "def",
          titre: "les deux définitions de la cause (Enquête, VII)",
          t: [
            "Hume en donne deux, qu'il présente comme deux manières de dire la même chose. **Définition par la régularité** : une cause est un objet suivi d'un autre, tous les objets semblables au premier étant suivis d'objets semblables au second. **Définition par l'esprit** : une cause est un objet suivi d'un autre dont l'apparition porte toujours la pensée vers lui.",
            "Il ajoute, dans le même passage, une formule contrefactuelle : si le premier objet n'avait pas existé, le second n'aurait jamais existé. Les philosophes contemporains y verront une troisième définition (voir plus bas).",
          ],
        },
        {
          b: "piege",
          titre: "Hume ne nie pas qu'il y ait des causes",
          t: "Il soutient que nous n'avons pas d'idée d'un lien nécessaire autre que la régularité et l'attente, non que le monde n'a pas de régularité. Les interprètes se divisent : pour les **régularistes**, il n'y a rien de plus que la régularité ; pour les « réalistes sceptiques » (John P. Wright, 1983 ; Galen Strawson, 1989), Hume admet qu'il existe un pouvoir réel dans les choses, dont nous ne pouvons pas former d'idée. Pour lui, nous ne pouvons pas dire autre chose que la régularité.",
        },
        { b: "h", t: "Hume, Malebranche et Ghazālī : trois traitements du même constat" },
        {
          b: "p",
          t: "Hume écrit à partir des occasionnalistes. Dans l'*Enquête* (VII, 1), il note que si nous ne percevons pas de pouvoir dans les corps, nous n'en percevons pas non plus dans la volonté de Dieu : la difficulté se déplace sans se résoudre. Malebranche posait que la volonté d'un être tout-puissant est liée à son effet de façon évidente ; Hume demande où l'on voit cette évidence. Le rapprochement avec Ghazālī est frappant, mais les deux se distinguent nettement.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ghazālī", t: "Il constate qu'on observe « avec » et non « par », puis **ajoute** un agent : Dieu crée la brûlure. Le fondement est théologique, et la régularité est garantie par la constance de la coutume divine." },
            { titre: "Hume", t: "Il constate la même absence de lien observable, mais explique l'idée de cause par la **psychologie** : habitude et attente. Il ne met pas de Dieu derrière, et n'a aucune raison de dire que l'avenir ressemblera au passé, sinon l'habitude (voir « Induction, abduction, confirmation et probabilité »)." },
            { titre: "Kant", t: "Il répond à Hume en faisant du principe de causalité une condition *a priori* de toute expérience objective (*Critique de la raison pure*, « Seconde analogie de l'expérience » : tout ce qui arrive suppose quelque chose auquel cela succède suivant une règle). Le principe est vrai de tout objet d'expérience ; il ne dit rien de la chose en soi." },
          ],
        },
        {
          b: "rem",
          titre: "Pas d'influence prouvée",
          t: "On rapproche souvent Ghazālī de Hume. Aucune source ne prouve que Hume ait lu Ghazālī ; on a plutôt cherché des canaux indirects (scolastique, Malebranche), sans résultat établi. Le rapprochement est un éclairage, non une filiation.",
        },
        {
          b: "retenir",
          t: [
            "Hume : on observe la conjonction constante, jamais la connexion ; l'idée de nécessité naît de l'habitude, dans l'esprit.",
            "Deux définitions de la cause (régularité, esprit) et une formule contrefactuelle.",
            "Contre l'occasionnalisme : le même doute vaut pour le pouvoir de Dieu.",
            "Kant : le principe de causalité est a priori, condition de l'expérience.",
          ],
        },
      ],
    },
    {
      id: "contemporain",
      titre: "Le débat contemporain",
      blocs: [
        {
          b: "p",
          t: "Le débat sur la nature de la causalité n'a jamais cessé. Voici ses positions principales, qui rejouent à leur manière les divisions précédentes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Régularité et conditions", t: "John Mackie (« Causes and Conditions », 1965) généralise l'idée de cause totale : une cause est une partie **insuffisante mais nécessaire** d'une condition **non nécessaire mais suffisante** (condition INUS). L'allumette est INUS pour l'incendie : insuffisante seule (il faut l'oxygène, la paille sèche), nécessaire dans le complexe, et ce complexe n'est pas nécessaire (un autre feu aurait pu causer l'incendie)." },
            { titre: "Contrefactuels", t: "David Lewis (« Causation », 1973) définit la cause par un conditionnel contrefactuel : sans la cause, l'effet n'aurait pas eu lieu, dans les mondes possibles les plus proches. C'est la formule que Hume ajoutait à ses deux définitions. Voir la logique « conditionnelle » pour la sémantique de ces conditionnels." },
            { titre: "Interventions et probabilités", t: "James Woodward (*Making Things Happen*, 2003) et Judea Pearl (*Causality*, 2000) lient la causalité à l'**intervention** : A est cause de B si, en changeant A de l'extérieur, on change B. Les modèles causaux (graphes) donnent un calcul et distinguent la corrélation de la causalité." },
            { titre: "Pouvoirs et dispositions", t: "Contre les néo-humiens, des auteurs (Stephen Mumford, Alexander Bird, Nancy Cartwright) tiennent que les choses ont de vraies **dispositions** : la fragilité du verre, la capacité du feu de brûler. Les lois en découlent. C'est un retour des natures d'Aristote, et la position contraire de l'occasionnalisme." },
            { titre: "Lois comme nécessitation", t: "David Armstrong (*What is a Law of Nature ?*, 1983) soutient que les lois sont une relation réelle de nécessitation entre universaux ; pour Lewis, elles ne sont que des régularités qui systématisent au mieux le monde." },
            { titre: "La cause comme notion première", t: "Elizabeth Anscombe (« Causality and Determination », 1971) soutient que la cause ne se réduit ni à la nécessité ni à la régularité : nous connaissons des causes (couper, brûler) sans en avoir une analyse." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le débat moderne retrouve, sous d'autres noms, l'alternative entre régularité (Hume, Lewis) et pouvoirs (Aristote, Bird). Un ashʿarite peut soutenir que les régularités sont ce que la science étudie, sans engagement sur ce qui les rend vraies. La position de Rāzī, qui admet des préparations réelles, s'approche des théories des pouvoirs, mais en gardant Dieu pour créateur.",
        },
        {
          b: "retenir",
          t: [
            "INUS (Mackie) généralise la cause totale ; contrefactuels (Lewis) formalisent « sans elle, pas d'effet ».",
            "Intervention (Woodward, Pearl) : la cause est ce que l'on peut manipuler.",
            "Pouvoirs (Bird, Mumford) contre régularité (Lewis) : un écho moderne du débat entre natures et habitude.",
          ],
        },
      ],
    },
    {
      id: "determinisme",
      titre: "Déterminisme, indéterminisme et liberté",
      blocs: [
        {
          b: "def",
          titre: "déterminisme laplacien",
          t: "Le **déterminisme** est la thèse que l'état de l'univers à un instant, joint aux lois, fixe tout état futur (et passé). Pierre-Simon de Laplace en donne l'image dans l'*Essai philosophique sur les probabilités* (1814) : une intelligence qui connaîtrait toutes les forces et les positions de tous les corps pourrait prévoir tout l'avenir. C'est l'aboutissement des lois fonctionnelles et du calcul différentiel de Newton et de Leibniz. Le mot « laplacien » ne dit pas que Laplace croyait cette intelligence réalisable : il dit que le monde, en droit, est prévisible.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déterminisme", t: "Toute chose a une cause nécessitante." },
            { titre: "Indéterminisme", t: "Certains événements n'ont pas de cause suffisante : l'état antérieur n'impose pas qu'il se produise. On dit parfois « adéterminité » : ce qui n'est pas encore déterminé." },
            { titre: "Acausalité", t: "L'absence de toute cause. Il ne faut pas la confondre avec l'indéterminisme : un événement indéterministe a des conditions, mais pas de condition suffisante." },
            { titre: "Libre arbitre", t: "Le choix est causé par l'agent. Les positions sur sa compatibilité avec le déterminisme sont exposées dans « Contrainte et choix : positions et débats ottomans »." },
          ],
        },
        {
          b: "piege",
          titre: "Indéterminé n'est pas libre",
          t: "L'indéterminisme quantique (la désintégration d'un noyau n'est pas fixée par son état antérieur) n'est pas la liberté : un hasard n'est pas un choix. Un événement peut n'être pas déterminé sans être décidé par personne.",
        },
        { b: "h", t: "La pierre qui roule (Spinoza)" },
        {
          b: "p",
          t: "Baruch Spinoza (1632-1677) est déterministe : tout être singulier est déterminé à exister et à agir par un autre. Dans la lettre 58 à Schuller (1674), il propose l'image d'une pierre mise en mouvement par une cause extérieure : si elle pensait et avait conscience de son effort, elle croirait qu'elle roule librement. La liberté humaine, dit-il, n'est que la conscience de nos appétits jointe à l'ignorance de leurs causes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une pierre mue par une cause extérieure continue de se mouvoir par nécessité.",
            "Si elle pensait, elle aurait conscience de son effort et ignorerait la cause qui la détermine.",
            "Elle croirait donc être libre.",
            "Il en va de même pour tout être singulier, humain compris : la liberté de la volonté est une illusion née de l'ignorance des causes.",
          ],
        },
        {
          b: "p",
          t: "L'objection est que l'analogie suppose ce qu'elle veut prouver : que l'humain est déterminé comme la pierre. Spinoza répond que toute chose est déterminée par une autre. Les ashʿarites partagent la conclusion (tout est créé par Dieu) mais non l'argument ; le débat est repris à propos de la responsabilité dans « Contrainte et choix : positions et débats ottomans ».",
        },
        { b: "h", t: "Une critique de la prévision par chaînes causales (Alphonse)" },
        {
          b: "p",
          t: "Jean Alphonse (2004) objecte au déterminisme technoscientifique qu'il rend compte de la **transformation** (ce qui passe d'un état à un autre) mais non de l'**existence du contenu** transformé : le problème est l'« inconditionnalité ontologique ». Une prédiction fondée sur des chaînes causales ne dit rien de réalités cosmiques nouvelles, c'est-à-dire de ce qui devient (être/non-être) ou acquiert (avoir/non-avoir). Il en tire une preuve : si toute transformation est soumise à des conditions, il existe un antécédent inconditionné qui fournit ce qui est transformé. La validité de cette preuve repose sur le principe de raison suffisante (une série de conditions a une origine inconditionnée) ; le raisonnement est celui de la régression étudiée dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » (avec les objections de Russell et la réponse de Leibniz), auquel on renvoie. On note enfin que les mots d'émanation, de procession, de flux, de dissémination qu'il emploie désignent le schéma néoplatonicien de Plotin et de Proclus, que les ashʿarites critiquent au nom de la création libre.",
        },
        { b: "h", t: "Déterminisme et indéterminisme, complémentaires ?" },
        {
          b: "p",
          t: "Une autre thèse soutient que déterminisme et indéterminisme sont deux faces complémentaires : si le futur advient en continuité du passé, il faut donner un égal droit d'existence à sa face complémentaire, la possibilité de réaliser plus que ce que le passé fixe. Elle s'appuie sur le **tiers inclus** (Stéphane Lupasco, *Logique et contradiction*, 1947 ; Basarab Nicolescu), selon lequel il y a un état où A et non-A sont tous deux actualisés. Le **tiers exclu** est le principe $p ∨ ¬p$ (voir la section « Trois principes qu'on confond », logique « Logiques multivaluées », chapitre « Pourquoi plus de deux valeurs ? »). Le tiers inclus n'est pas une logique trivalente à la Łukasiewicz : sa définition formelle n'est pas donnée, et on ne doit pas l'y réduire. Sur la physique, on retient que l'indéterminisme quantique n'est pas la liberté et que le déterminisme laplacien reste une idéalisation.",
        },
        {
          b: "retenir",
          t: [
            "Déterminisme laplacien : état présent plus lois fixent tout. Indéterminisme : pas de cause suffisante. Acausalité : pas de cause du tout.",
            "L'indéterminé n'est pas le libre.",
            "Spinoza : la pierre qui roule ; la liberté comme illusion née de l'ignorance des causes.",
            "L'occasionnalisme n'est ni indéterministe ni hasardeux : Dieu crée selon une habitude constante.",
          ],
        },
      ],
    },
    {
      id: "hasard",
      titre: "Le hasard",
      blocs: [
        {
          b: "p",
          t: "Aristote traite du hasard dans la *Physique* (II, 4-6) : la **chance** (*tychē*) et la **spontanéité** (*automaton*) sont des causes **par accident** d'événements qui arrivent en vue de quelque chose sans que ce soit leur but. Aller au marché et y rencontrer un débiteur que l'on n'attendait pas : l'acte a une cause (l'achat), la rencontre n'en a que par accident.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hasard par ignorance (Laplace)", t: "Nous appelons hasard ce dont nous ignorons les causes : une pièce lancée est déterminée, mais nous ne le calculons pas. C'est le hasard **épistémique**." },
            { titre: "Hasard par indépendance causale (Cournot, 1843)", t: "Antoine-Augustin Cournot (*Exposition de la théorie des chances et des probabilités*, 1843) définit le hasard comme la **rencontre de séries causales indépendantes** : la tuile qui tombe quand on passe dessous. Le hasard est ici objectif, sans être une absence de cause." },
            { titre: "Hasard par indétermination objective", t: "La mécanique quantique, selon les interprétations qui l'admettent, suppose que certains événements n'ont pas de cause suffisante." },
            { titre: "Tychisme (Peirce, 1892)", t: "Charles S. Peirce (« The Doctrine of Necessity Examined », 1892) soutient que le **hasard est réel** et opère dans l'univers (du grec *tychē*). Un état primordial d'indétermination serait la condition de toute détermination. Objection : le lien de cette indétermination avec le nécessaire n'est pas établi." },
          ],
        },
        { b: "h", t: "Le hasard peut-il expliquer l'ordre du monde ?" },
        {
          b: "p",
          t: "Le kalām refuse que l'ordre du monde soit dû au hasard (voir « Finalité, ordre du monde et théodicée »). Jean Alphonse en tire un argument : le produit d'une expérience en laboratoire n'est pas dû au hasard ; l'homme fait partie de l'univers ; donc tout ce qui arrive dans l'univers n'est pas fortuit. Il refuse les trois « œillères » (géocentrique, héliocentrique, théocentrique) et pense que le hasard n'intervient que pour l'erreur (l'ADN : erreurs de copie), non pour le progrès.",
        },
        {
          b: "piege",
          titre: "Deux faiblesses de l'argument",
          t: "D'abord, il passe d'un cas (un produit de l'homme n'est pas dû au hasard) à l'univers entier : c'est une faute de composition, et l'agent humain n'est pas le seul agent concevable. Ensuite il ignore la **sélection naturelle** (Darwin, *L'Origine des espèces*, 1859) : les variations sont aléatoires par rapport à leur utilité, mais le tri qu'en fait le milieu ne l'est pas. Ce n'est donc pas « le hasard qui fait le progrès » : c'est un mélange de variation fortuite et de sélection non fortuite. Voir « Finalité, ordre du monde et théodicée » pour la discussion.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : tychē et automaton, causes par accident.",
            "Trois sens : ignorance (Laplace), indépendance de séries causales (Cournot), indétermination objective (quantique) ; tychisme de Peirce.",
            "Le hasard sans sélection n'explique pas l'ordre ; la sélection naturelle n'est pas aléatoire.",
          ],
        },
      ],
    },
    {
      id: "miracle",
      titre: "Occasionnalisme et miracle",
      blocs: [
        {
          b: "p",
          t: "Le **miracle** est, dans le vocabulaire ashʿarite, ce qui **rompt l'habitude** (*khāriq li-l-ʿāda*). La preuve de la prophétie par le miracle, la circularité qu'on lui reproche et l'argument de Hume contre le témoignage des miracles sont étudiés dans « Témoignage, miracle et preuves de la prophétie en islam » (domaine « Théorie de la connaissance ») ; on n'en reprend que le lien avec la causalité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans un monde occasionnaliste", t: "Le miracle n'est pas la violation d'une loi naturelle : c'est Dieu qui crée un autre effet que de coutume. L'événement est aussi directement créé que le lever du soleil ; ce qui change, c'est qu'il rompt l'habitude et sert de signe." },
            { titre: "Dans un monde de natures", t: "Le miracle est une intervention qui suspend ou contourne l'action des natures. Pour les falāsifa, il est impossible ou doit s'expliquer par des causes supérieures et des dispositions de l'âme du prophète." },
            { titre: "Chez Rāzī", t: "Les *Mabāḥith* admettent que Dieu peut suspendre l'ordre naturel ; les causes préparatoires n'enferment pas Dieu. C'est ainsi qu'il défend la preuve des miracles dans les *Maṭālib* (livre VIII)." },
          ],
        },
        {
          b: "p",
          t: "Dans les *Maṭālib*, Rāzī répond à une longue liste d'objections, en s'appuyant sur deux prémisses : Dieu est un agent libre qui crée directement tous les existants, et il n'y a pas de réalisme moral. Les objections sont de deux sortes. **Naturalistes** : les miracles sont des événements inhabituels mais naturels, causés par les qualités psychologiques de la personne, par des causes supérieures (astrales) ou par des esprits inférieurs. **Morales** : l'obligation (*taklīf*) est répréhensible, et la révélation est superflue si la raison autonome connaît la morale. Au *Mulakhkhaṣ*, il va plus loin : l'occasionnalisme et le volontarisme sont les alternatives correctes aux approches psychologique et téléologique de la prophétie.",
        },
        {
          b: "rem",
          t: "Avicenne défendait la nécessité de la prophétie par la providence (la société a besoin de lois que seuls les prophètes peuvent établir) ; cet argument et sa critique sont étudiés dans « Témoignage, miracle et preuves de la prophétie en islam » et dans « Rāzī perfectionniste : vertu, perfection et prophétie ».",
        },
        {
          b: "retenir",
          t: [
            "Miracle = ce qui rompt l'habitude (khāriq li-l-ʿāda) ; en occasionnalisme, ce n'est pas la violation d'une loi.",
            "Rāzī répond aux objections naturalistes par la création directe, et aux objections morales par l'anti-réalisme.",
            "La preuve de la prophétie est traitée dans le chapitre de la connaissance.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "e01", niveau: 1, notions: ["causes"], type: "qcm", question: "Dans l'exemple de la statue, le sculpteur est la cause…",
      options: [o("efficiente", "Il est ce qui produit le changement : c'est la cause efficiente.", true), o("matérielle", "La cause matérielle est ce dont la statue est faite (le bronze ou le marbre)."), o("formelle", "La cause formelle est la forme, la figure donnée à la statue."), o("finale", "La cause finale est ce en vue de quoi on la fait (l'hommage, la beauté).")] },
    { id: "e02", niveau: 1, notions: ["occasionnalisme", "ghazali"], type: "vraifaux", affirmation: "Pour les ashʿarites, le feu brûle au hasard, sans aucune régularité.", juste: false,
      pourquoi: "Ils affirment au contraire que Dieu maintient une habitude constante (ʿāda) : le coton brûle d'ordinaire au contact du feu. Ils nient seulement que cette régularité vienne d'une nécessité interne aux choses." },
    { id: "e03", niveau: 1, notions: ["occasionnalisme"], type: "qcm", question: "Que désigne le mot ʿāda dans ce chapitre ?",
      options: [o("L'habitude ou l'usage constant que Dieu maintient dans la nature", "C'est l'ordre habituel : la régularité observée est voulue et préservée par Dieu.", true), o("Une loi physique nécessaire inscrite dans les choses", "C'est la thèse que l'ashʿarisme refuse."), o("Un miracle", "Le miracle est ce qui rompt la ʿāda (khāriq li-l-ʿāda)."), o("La cause finale", "La ʿāda ne désigne pas une fin, mais une régularité.")] },
    { id: "e04", niveau: 1, notions: ["hume"], type: "vraifaux", affirmation: "Pour Hume, nous percevons la connexion nécessaire entre la cause et l'effet.", juste: false,
      pourquoi: "Nous ne percevons que la succession et la conjonction constante. L'idée de nécessité naît dans l'esprit, par l'habitude, après la répétition." },
    { id: "e05", niveau: 1, notions: ["malebranche"], type: "qcm", question: "Quel philosophe est l'auteur de la *Recherche de la vérité* (1674-1675) ?",
      options: [o("Malebranche", "Il y soutient que Dieu seul est cause véritable.", true), o("Leibniz", "Leibniz critique l'occasionnalisme et propose l'harmonie préétablie."), o("Hume", "Hume écrit le *Traité de la nature humaine* et l'*Enquête*."), o("Spinoza", "Spinoza est l'auteur de l'*Éthique* et de la lettre 58 sur la pierre.")] },
    { id: "e06", niveau: 1, notions: ["determinisme"], type: "vraifaux", affirmation: "Un événement indéterminé est un événement libre.", juste: false,
      pourquoi: "Indéterminé veut dire sans cause suffisante dans l'état antérieur ; cela ne dit pas que quelqu'un l'a choisi. Un hasard n'est pas un choix." },
    { id: "e07", niveau: 1, notions: ["critiques"], type: "qcm", question: "Qui répond à Ghazālī dans le *Tahāfut al-tahāfut* ?",
      options: [o("Averroès (Ibn Rushd)", "Il y défend l'existence de causes efficientes réelles.", true), o("Avicenne", "Avicenne est antérieur à Ghazālī : c'est lui, parmi d'autres, que Ghazālī critique."), o("Rāzī", "Rāzī écrit plus tard et reste ashʿarite."), o("Malebranche", "Il écrit cinq siècles plus tard et ne répond pas à Ghazālī.")] },
    { id: "e08", niveau: 2, notions: ["ghazali"], type: "qcm", question: "Quelle distinction est au centre de l'argument de Ghazālī sur le coton ?",
      options: [o("« Avec » (ʿinda) le feu, et non « par » (bi) le feu", "L'observation montre la concomitance, non la production.", true), o("Matière et forme", "Cette distinction est d'Aristote ; elle n'est pas le centre de l'argument."), o("Cause prochaine et cause lointaine", "Ce n'est pas l'enjeu de la dix-septième discussion."), o("Nécessaire et impossible", "Elle intervient ailleurs ; ici, c'est la distinction entre concomitance et production.")] },
    { id: "e09", niveau: 2, notions: ["causes"], type: "nombre", question: "Combien de sortes de causes Aristote distingue-t-il ?", reponse: 4,
      pourquoi: "Quatre : matérielle, formelle, efficiente et finale." },
    { id: "e10", niveau: 2, notions: ["moteur"], type: "qcm", question: "Quel principe est à la base de l'argument du premier moteur dans la Physique ?",
      options: [o("Tout ce qui est mû est mû par autre chose", "Un mû ne se meut pas lui-même : il faut un moteur distinct de lui.", true), o("Tout ce qui est mû est mû par lui-même", "C'est l'inverse du principe d'Aristote."), o("Rien ne peut être mû", "C'est la thèse de Parménide, non celle d'Aristote."), o("Tout mouvement est un hasard", "Aristote traite du hasard à part, comme cause par accident.")] },
    { id: "e11", niveau: 2, notions: ["razi"], type: "vraifaux", affirmation: "Pour Rāzī, Dieu ne peut pas créer les fruits directement, sans intermédiaire.", juste: false,
      pourquoi: "Il soutient que Dieu peut créer directement (ibtidāʾan), et que cela ne contredit pas Sa capacité d'agir par des processus naturels." },
    { id: "e12", niveau: 2, notions: ["hasard"], type: "qcm", question: "Quelle est la définition du hasard chez Cournot (1843) ?",
      options: [o("La rencontre de séries causales indépendantes", "Une tuile qui tombe sur un passant : deux séries sans lien entre elles.", true), o("L'ignorance des causes", "C'est le sens que l'on attache à Laplace."), o("L'absence de toute cause", "C'est l'acausalité, qui n'est pas la définition de Cournot."), o("La volonté de Dieu", "Ce n'est pas une définition du hasard.")] },
    { id: "e13", niveau: 2, notions: ["hume"], type: "qcm", question: "D'où vient, selon Hume, l'idée de connexion nécessaire ?",
      options: [o("D'une impression interne : la détermination de l'esprit après la répétition", "L'habitude nous fait attendre l'effet, et nous projetons ce sentiment sur les choses.", true), o("D'une perception directe de la force dans l'objet", "Hume la nie : on ne voit pas de force dans la boule de billard."), o("D'un principe inné", "Il est empiriste : toute idée vient d'une impression."), o("De la révélation", "Ce n'est pas l'objet de sa démarche.")] },
    { id: "e14", niveau: 2, notions: ["hume"], type: "formaliser", phrase: "Si nous percevions la connexion nécessaire, alors un seul cas suffirait à nous donner l'idée de nécessité.",
      dictionnaire: { p: "nous percevons la connexion nécessaire", q: "un seul cas suffit à donner l'idée de nécessité" }, attendue: "p → q",
      explication: "La phrase est un conditionnel : « si p alors q », donc p → q." },
    { id: "e15", niveau: 2, notions: ["determinisme"], type: "qcm", question: "Quelle illusion Spinoza attribue-t-il à la pierre qui roule et qui penserait ?",
      options: [o("Elle se croirait libre", "Elle aurait conscience de son effort et ignorerait la cause qui la détermine.", true), o("Elle croirait être immobile", "Elle roule ; elle le sentirait."), o("Elle croirait que Dieu la meut", "Ce n'est pas le point de la lettre 58."), o("Elle croirait que tout est hasard", "L'illusion est celle de la liberté, non du hasard.")] },
    { id: "e16", niveau: 2, notions: ["miracle"], type: "qcm", question: "Que signifie khāriq li-l-ʿāda ?",
      options: [o("Ce qui rompt l'habitude", "C'est la définition du miracle chez les ashʿarites.", true), o("Ce qui suit l'habitude", "C'est le cours ordinaire, la ʿāda elle-même."), o("Ce qui est nécessaire", "La nécessité est le wājib."), o("Ce qui est impossible", "Le miracle est possible : il n'est pas contradictoire.")] },
    { id: "e17", niveau: 3, notions: ["hume"], type: "validite", consigne: "p : « nous percevons la connexion nécessaire » ; q : « un seul cas suffirait à nous donner l'idée de nécessité ». Hume n'accorde pas q. Peut-il conclure que nous ne percevons pas la connexion ?",
      premisses: ["p → q", "¬q"], conclusion: "¬p", explication: "C'est un modus tollens : valide. La discussion porte sur la prémisse p → q, non sur la forme." },
    { id: "e18", niveau: 3, notions: ["ghazali", "causes"], type: "validite", consigne: "p : « le feu est cause nécessaire de la brûlure » ; q : « le coton brûle toujours au contact du feu ». Peut-on, des prémisses « si p alors q » et « q », conclure p ?",
      premisses: ["p → q", "q"], conclusion: "p", explication: "Non : c'est l'affirmation du conséquent. Avec p faux et q vrai (le coton brûle parce que Dieu le crée par habitude), les prémisses sont vraies et la conclusion fausse. La régularité n'établit pas la nécessité." },
    { id: "e19", niveau: 3, notions: ["critiques"], type: "qcm", question: "Quel est l'argument central d'Averroès contre l'occasionnalisme ?",
      options: [o("Nier les causes efficientes revient à nier la connaissance, qui est connaissance par les causes", "Sans natures, il n'y a ni définition ni démonstration.", true), o("Dieu ne peut pas agir directement", "Averroès ne le dit pas : il maintient Dieu cause première."), o("Le Coran interdit de parler de causes", "Au contraire, il fait de l'ordre du monde un signe."), o("Le feu est animé", "Ce serait une thèse étrangère à son propos.")] },
    { id: "e20", niveau: 3, notions: ["occasionnalisme", "ghazali"], type: "qcm", question: "Pourquoi l'occasionnalisme ashʿarite ne rend-il pas la science impossible ?",
      options: [o("Parce que la régularité (ʿāda) est maintenue par Dieu et que la science étudie cette régularité", "La science décrit des régularités stables ; elle n'a pas besoin que la nécessité soit interne aux choses.", true), o("Parce que la science ne sert à rien", "Ghazālī ne dit pas cela."), o("Parce que Dieu change tout chaque jour", "Au contraire, la coutume est constante."), o("Parce que l'observation prouve la causalité", "Ghazālī soutient l'inverse : elle ne prouve que la concomitance.")] },
    { id: "e21", niveau: 3, notions: ["moteur"], type: "validite", consigne: "p : « il y a du mouvement » ; q : « la série des moteurs a un premier terme » ; r : « elle est infinie » ; s : « il n'y a pas de mouvement du tout ». L'argument du premier moteur est-il valide ?",
      premisses: ["p", "p → (q ∨ r)", "r → s", "¬s"], conclusion: "q", explication: "Oui : de p et de p → (q ∨ r) on tire q ∨ r ; de r → s et ¬s, on tire ¬r ; il reste q. La force de l'argument est dans « r → s », valable pour une série par essence." },
    { id: "e22", niveau: 3, notions: ["critiques"], type: "qcm", question: "Quel est l'argument de Thomas d'Aquin contre le refus de l'action des créatures ?",
      options: [o("Les en priver diminue leur perfection, donc la puissance du Créateur qui la leur a communiquée", "Il y a un concours divin, et la cause seconde agit vraiment.", true), o("Dieu n'agit pas dans le monde", "Thomas affirme que Dieu agit en tout."), o("Les créatures sont éternelles", "Ce n'est pas son propos."), o("La cause finale est la seule vraie cause", "Thomas tient aussi l'efficiente.")] },
    { id: "e23", niveau: 3, notions: ["falasifa"], type: "qcm", question: "Chez ʿAbd al-Jabbār, quelle est la relation entre la cause (ʿilla) et son effet ?",
      options: [o("Elle est concomitante : posée, l'effet a lieu nécessairement", "C'est le modèle de la main et de la bague.", true), o("L'effet précède toujours la cause", "Ce serait absurde."), o("La cause n'a aucun lien avec l'effet", "C'est plutôt la position ashʿarite."), o("La cause est toujours divine", "Elle est celle de l'agent créé.")] },
    { id: "e24", niveau: 3, notions: ["falasifa", "ghazali"], type: "vraifaux", affirmation: "Selon Ghazālī, les philosophes disent eux-mêmes que le feu ne donne pas la forme de la brûlure, mais prépare la matière à la recevoir.", juste: true,
      pourquoi: "C'est la théorie du Donneur de formes (wāhib al-ṣuwar) : le feu prépare, l'Intellect agent donne la forme. Ghazālī en tire que l'agent n'est pas le feu, même chez eux." },
    { id: "e25", niveau: 3, notions: ["ghazali"], type: "vraifaux", affirmation: "Pour Ghazālī, puisque Dieu pourrait changer un livre en enfant, nous devons douter de tout ce que nous voyons.", juste: false,
      pourquoi: "Il répond que Dieu crée en nous la connaissance nécessaire qu'il ne l'a pas fait. La régularité fonde une certitude pratique, sans nécessité logique." },
    { id: "e26", niveau: 3, notions: ["malebranche"], type: "vraifaux", affirmation: "Malebranche nie qu'il y ait des lois de la nature.", juste: false,
      pourquoi: "Il soutient que Dieu agit par des volontés générales, selon des lois simples. L'occasionnalisme n'est pas la négation de l'ordre." },
    { id: "e39", niveau: 3, notions: ["razi", "occasionnalisme"], type: "vraifaux", affirmation: "Dans l'argument du Maḥṣūl sur la convenance (munāsaba), Rāzī soutient que la brûlure est la conséquence nécessaire de la nature du feu.", juste: false,
      pourquoi: "Il présente la brûlure comme survenant au contact (ʿinda) du feu, selon une habitude (ʿāda) que Dieu maintient, sans nécessité : la rotation des astres ou la satiété après le repas ne sont pas nécessaires non plus. La répétition fonde pourtant une présomption proche de la certitude." },
    { id: "e27", niveau: 3, notions: ["miracle", "occasionnalisme"], type: "qcm", question: "Dans un monde occasionnaliste, un miracle est…",
      options: [o("Un événement que Dieu crée en rompant l'habitude, aussi directement que les autres", "Il n'y a pas de loi violée : la coutume change.", true), o("Une violation des lois de la nature", "Cela suppose des natures dont l'action serait suspendue."), o("Un événement sans cause", "Il a Dieu pour cause."), o("Un événement naturel mal compris", "C'est l'objection naturaliste, non la thèse ashʿarite.")] },
    { id: "e28", niveau: 4, notions: ["razi"], type: "qcm", question: "Quelle conclusion Rāzī tire-t-il de l'implication entre le pouvoir-motif et l'acte, quand les deux sont créés par Dieu ?",
      options: [o("Les causes créées sont des conditions de l'efficacité divine, plutôt que des causes efficientes", "L'antécédent et le conséquent sont créés par Dieu, comme la substance et l'accident.", true), o("L'homme ne peut rien faire", "Il tient que le serviteur est agent véritable."), o("Il n'y a pas d'implication", "Il l'affirme."), o("Dieu n'est pas le créateur du motif", "Il l'est.")] },
    { id: "e29", niveau: 4, notions: ["razi", "critiques"], type: "vraifaux", affirmation: "Tous les historiens s'accordent à dire que Rāzī a quitté l'occasionnalisme pour une causalité naturelle.", juste: false,
      pourquoi: "C'est l'interprétation de Shihadeh, qui juge le texte des Maṭālib peu clair. D'autres lecteurs soulignent la création directe et l'ʿāda." },
    { id: "e30", niveau: 4, notions: ["hume", "malebranche"], type: "qcm", question: "Quelle objection Hume adresse-t-il aux occasionnalistes dans l'Enquête (VII) ?",
      options: [o("Si nous n'apercevons pas de pouvoir dans les corps, nous n'en apercevons pas non plus dans la volonté de Dieu", "La difficulté ne fait que se déplacer.", true), o("Dieu n'existe pas", "Ce n'est pas son objection ici."), o("Les corps agissent sûrement", "Il ne l'affirme pas."), o("Le miracle est impossible", "Il en traite dans une autre section.")] },
    { id: "e31", niveau: 4, notions: ["contemporain", "causes"], type: "qcm", question: "Qu'est-ce qu'une condition INUS (Mackie) ?",
      options: [o("Une partie insuffisante mais nécessaire d'une condition non nécessaire mais suffisante", "L'allumette est INUS pour l'incendie : il faut aussi l'oxygène, et d'autres complexes auraient suffi.", true), o("Une condition nécessaire et suffisante", "Ce serait le cas où la cause est unique et indispensable."), o("Une cause finale", "INUS ne concerne que les conditions."), o("Une condition sans effet", "Elle en a.")] },
    { id: "e32", niveau: 4, notions: ["critiques"], type: "qcm", question: "Quel reproche Leibniz adresse-t-il à l'occasionnalisme ?",
      options: [o("Il multiplie les miracles : il n'y a plus d'ordre naturel intelligible", "Il lui oppose l'harmonie préétablie, où chaque substance tire ses effets de sa propre nature.", true), o("Il nie la toute-puissance", "Il la tient aussi."), o("Il nie l'existence de Dieu", "Au contraire."), o("Il est trop mathématique", "Ce n'est pas le reproche.")] },
    { id: "e33", niveau: 4, notions: ["determinisme"], type: "qcm", question: "Quelle différence y a-t-il entre indéterminisme et acausalité ?",
      options: [o("L'indéterminisme laisse des conditions sans cause suffisante ; l'acausalité nie toute cause", "Un événement indéterministe a des conditions, mais aucune ne le fixe.", true), o("Aucune", "Ce sont deux notions distinctes."), o("L'acausalité est la liberté", "Elle ne l'est pas."), o("L'indéterminisme est le déterminisme laplacien", "Il en est le contraire.")] },
    { id: "e34", niveau: 4, notions: ["hasard"], type: "qcm", question: "Quelle faiblesse y a-t-il dans l'argument qui passe de « le produit d'une expérience n'est pas dû au hasard » à « rien n'est fortuit dans l'univers » ?",
      options: [o("Il passe d'un cas à l'univers entier, et l'agent humain n'est pas le seul agent concevable", "C'est une faute de composition.", true), o("Il est invalide parce que l'homme est dans l'univers", "L'inclusion de l'homme n'est pas le défaut."), o("Il prouve trop peu", "Le défaut est dans le passage du cas au tout."), o("Il est parfaitement valide", "Il ne l'est pas : l'extension n'est pas justifiée.")] },
    { id: "e35", niveau: 5, notions: ["hume", "ghazali"], type: "qcm", question: "Quelle différence essentielle sépare Ghazālī de Hume, malgré l'accord sur l'absence de lien observable ?",
      options: [o("Ghazālī met un agent divin derrière la régularité ; Hume l'explique par l'habitude psychologique", "Le fondement est théologique chez l'un, psychologique chez l'autre.", true), o("Ghazālī croit à la nécessité, Hume la nie", "Les deux nient la nécessité observable entre créatures."), o("Hume a lu Ghazālī", "Aucune source ne l'établit."), o("Ghazālī est empiriste", "Il argumente en théologien.")] },
    { id: "e36", niveau: 5, notions: ["determinisme"], type: "vraifaux", affirmation: "Le tiers inclus de Lupasco est une logique trivalente à la Łukasiewicz.", juste: false,
      pourquoi: "Le tiers inclus est une thèse sur un état où A et non-A sont actualisés ; sa formalisation n'est pas donnée, et on ne la réduit pas à une logique trivalente." },
    { id: "e37", niveau: 5, notions: ["hasard"], type: "nombre", question: "En quelle année Peirce publie-t-il « The Doctrine of Necessity Examined », où il défend le tychisme ?", reponse: 1892,
      pourquoi: "L'article paraît en 1892." },
    { id: "e38", niveau: 5, notions: ["contemporain"], type: "qcm", question: "La formule « si le premier objet n'avait pas existé, le second n'aurait jamais existé » (Hume) annonce quelle théorie contemporaine ?",
      options: [o("La théorie contrefactuelle de Lewis (1973)", "Elle définit la cause par un conditionnel contrefactuel.", true), o("La théorie des pouvoirs", "Elle part de dispositions, non de contrefactuels."), o("La théorie de la nécessitation d'Armstrong", "Elle porte sur les lois."), o("L'occasionnalisme", "Il porte sur l'agent, non sur le contrefactuel.")] },
  ],
};
