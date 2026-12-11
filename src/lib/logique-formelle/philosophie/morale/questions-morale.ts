import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const questionsMorale: Chapitre = {
  id: "questions-morale",
  titre: "Qu'est-ce que la philosophie morale ?",
  resume:
    "Questions du domaine, éthique et morale, nécessité et limites de la philosophie morale, histoire, grands courants, objections et critiques (moralisme, immoralisme, Nietzsche), et lexique éthique de l'auteur.",
  notions: [
    { id: "necessite", nom: "Nécessité sociale et éthique de la morale ; écart entre l'être et le devoir-être" },
    { id: "sources", nom: "La connaissance éthique et ses cinq sources ; le fait normatif" },
    { id: "action", nom: "Morale et action : philosophie première, trois questions, se faire en agissant" },
    { id: "ecueils", nom: "Les deux écueils : moralisme et tout-éthique ; le réenchantement" },
    { id: "mots", nom: "Éthique et morale : étymologies et conventions de vocabulaire" },
    { id: "figures", nom: "Éthique contre ou avec morale : Hegel, Spinoza et Deleuze, Ricœur" },
    { id: "limites", nom: "Ce que la philosophie morale peut et ne peut pas faire" },
    { id: "methodes", nom: "L'équilibre réfléchi et la morale par provision" },
    { id: "objections", nom: "Objections à la philosophie morale et à la théorie : concepts épais et minces, anti-théorisme" },
    { id: "champs", nom: "Les trois champs : éthique normative, appliquée, métaéthique ; choix et modalités" },
    { id: "moralisateurs", nom: "Moralistes et moralisateurs : belle âme, parole et action, morale et richesse" },
    { id: "gyges", nom: "L'anneau de Gygès et le cynisme" },
    { id: "immoralisme", nom: "Immoral, amoral, antimoral ; Nietzsche et la moraline" },
    { id: "responsabilite", nom: "Bonhoeffer, la responsabilité et le problème du mal" },
    { id: "lexique", nom: "Le lexique éthique de l'auteur : loyauté, pouvoir, trahison, volonté, valeur" },
    { id: "bilan", nom: "Fonder ou améliorer : Ogien, la bibliographie et le plan du domaine" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Pourquoi une philosophie morale ?",
      blocs: [
        {
          b: "p",
          t: "Tu agis tous les jours sans avoir lu un seul livre de morale, et tu sais assez bien, la plupart du temps, ce qui se fait et ne se fait pas. À quoi sert alors une *philosophie* morale ? Un cours de licence ouvre sa réflexion sur un vers d'Apollinaire, « Il est grand temps de rallumer les étoiles » (*Calligrammes*, 1918) : rendre des repères quand ils vacillent. Ce chapitre inaugure le domaine ; il pose les questions, distingue les mots, mesure ce qu'on peut attendre de la discipline et ce qu'on lui reproche. Les chapitres suivants développent chacun un thème : ici, on les annonce.",
        },
        { b: "h", t: "La question centrale, sous trois formes" },
        {
          b: "cartes",
          items: [
            { titre: "« Comment faut-il vivre ? »", t: "Question de Platon : Socrate la dit « pas ordinaire » dans le *Gorgias* (500c) et dans la *République* (I, 352d). Elle porte sur la vie entière : c'est la question de la vie bonne." },
            { titre: "« Que dois-je faire ? »", t: "Question de Kant, la deuxième des trois que pose la *Critique de la raison pure* (canon de la raison pure). Elle porte sur l'action requise : c'est la question du devoir." },
            { titre: "« Comment voudrais-je mener ma vie ? »", t: "La formule que le cours de Samuel-Gaston Amet met du côté de Ricœur : une question à la première personne, qui engage mon projet de vie." },
          ],
        },
        {
          b: "p",
          t: "Ces trois questions ne se recouvrent pas : la vie bonne, le devoir et le projet personnel ne se laissent pas ramener l'un à l'autre, et chaque grande théorie en choisit une pour point de départ. Pour Cicéron, la morale est la partie de la philosophie qui est « doctrine des mœurs ». Pour Lévinas, elle est même la « philosophie première » : la relation à autrui précède la compréhension de l'être et renverse l'ordre qui place l'ontologie avant l'éthique (*Totalité et infini*, 1961).",
        },
        { b: "h", t: "Une nécessité double" },
        {
          b: "p",
          t: "Peut-on se passer de morale ? Un argument en trois temps répond que non, sans pour autant dire que toute action est morale.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Aucune société ne tient toutes les actions pour indifférentes : toutes encadrent les mœurs par des interdits et des devoirs, et la vie collective suppose des valeurs partagées.",
            "Tout être humain se représente des critères d'évaluation de l'action : une vie bonne et une vie mauvaise, des choses à choisir pour elles-mêmes, des actes requis ou à éviter (ce que Cicéron nomme l'*honestum* et le *turpe*).",
            "Feindre l'indifférence à tout critère est une façon de se mentir à soi-même : personne ne vit réellement « par-delà le bien et le mal ».",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : la morale est incontournable. Elle l'est deux fois : **nécessité sociale** (pas de vie commune sans normes) et **nécessité éthique** (elle est un lieu commun de l'humanité et une manière de s'accomplir comme humain, ce que les Anciens appellent la vertu). Mais elle ne couvre pas toutes les actions : il reste des actes indifférents.",
        },
        {
          b: "piege",
          titre: "Du fait d'évaluer à l'objectivité des évaluations",
          t: "L'argument établit que tous évaluent, non que les évaluations soient vraies ni objectives. Un relativiste l'accepte tout entier. Les apologistes y voient un point de départ de l'argument moral pour l'existence de Dieu ; ce passage demande une autre prémisse, que le chapitre « Métaéthique, valeurs et faits » examinera.",
        },
        { b: "h", t: "L'écart entre l'être et le devoir-être" },
        {
          b: "def",
          titre: "devoir-être",
          t: "Le **devoir-être** est ce qui doit être, par opposition à l'**être**, ce qui est. Les énoncés *descriptifs* disent ce qui est le cas ; les énoncés *normatifs* disent ce qui doit être, est permis ou interdit.",
        },
        {
          b: "p",
          t: "Le monde n'est pas moral : le mal triomphe, le juste peut être condamné (Socrate, en 399 av. J.-C.). Mais c'est cet écart entre ce qui est et ce qui doit être qui rend la morale à la fois possible et nécessaire. Dans un monde où tout ce qui arrive serait ce qui doit arriver, il n'y aurait plus que de la nature, un enchaînement de phénomènes soumis à la nécessité et au hasard, sans éthique. Le versant formel de cette distinction relève de la logique déontique : voir le chapitre « Obligation, permission, interdiction » (logique « Logique déontique ») et, pour les qualifications de la loi islamique, le chapitre « Les cinq qualifications ». Les débats sur le passage de l'un à l'autre (Hume, Moore) sont pour « Métaéthique, valeurs et faits ».",
        },
        { b: "h", t: "Y a-t-il une connaissance éthique ?" },
        {
          b: "def",
          titre: "connaissance éthique",
          t: "La question de la **connaissance éthique** est celle de l'épistémologie morale : s'il existe un savoir du bien et du mal, d'où vient-il ? Si l'on répond qu'il n'y en a aucun, que reste-t-il des jugements moraux ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "La coutume", t: "On apprend le bien en grandissant dans des mœurs. Prolongement : le relativisme culturel." },
            { titre: "La révélation", t: "Le bien est ce que Dieu commande ou enseigne. Prolongement : les morales révélées et le volontarisme divin." },
            { titre: "La raison", t: "Le bien se découvre ou se construit par la raison. Prolongement : le rationalisme, dont le kantisme est le plus célèbre." },
            { titre: "L'imagination", t: "Se mettre à la place d'autrui par le récit, la fiction, l'expérience de pensée." },
            { titre: "Les passions et les sentiments", t: "Le bien est lié à l'approbation et à la sympathie. Prolongement : le sentimentalisme de Hume." },
          ],
        },
        {
          b: "p",
          t: "Cette liste de cinq sources sert de grille pour situer les théories qui suivent. Elle sert aussi à situer la grande querelle de la théologie islamique sur la source du bien et du mal : la raison les connaît-elle, ou seule la révélation ? C'est l'objet des chapitres sur le kalām (voir plus bas, « Bibliographie et synthèse »).",
        },
        {
          b: "def",
          titre: "fait normatif",
          t: "Un **fait normatif** est un fait dont le contenu est une norme. L'expression a un air de paradoxe : un fait qui prescrit. Deux positions s'affrontent. Pour la première, il y a des **faits moraux** (réalisme) ; pour la seconde, il n'y a que des **interprétations morales** de faits qui ne sont pas moraux (anti-réalisme). Le cours de Cournarie retient que, dans les deux cas, la tâche la plus sûre consiste à clarifier les termes dans lesquels nous pensons et agissons.",
        },
        { b: "h", t: "La morale n'est pas qu'une théorie" },
        {
          b: "p",
          t: "Il n'y a pas, d'un côté, la morale, de l'autre, la philosophie. Toute philosophie a une visée morale, et toute conduite morale repose sur des principes philosophiques, même quand on ne les a jamais énoncés. Les intuitions morales s'acquièrent par l'éducation et la socialisation ; elles ont une histoire et des sources qu'il faut analyser pour justifier nos choix et les rendre cohérents. Le problème proprement philosophique tourne autour de la **rationalité éthique** : peut-on fonder nos croyances morales ? s'agit-il de croyances ? existe-t-il des principes absolus, ou seulement des zones grises ?",
        },
        {
          b: "histoire",
          titre: "Eu zēn : la morale, couronnement de la philosophie",
          t: [
            "Chez les Grecs, la philosophie est amour de la sagesse, et la sagesse sert à **bien vivre** (*eu zēn*). L'épicurisme vise le bonheur, le stoïcisme la vertu : l'une et l'autre rendraient la philosophie inutile si l'on pouvait atteindre son but sans elle. Pour bien agir, il faut bien penser.",
            "Les modernes ont souvent promis cette morale sans la livrer. Descartes annonçait une morale « définitive », couronnement de son arbre de la philosophie ; il n'a laissé qu'une morale par provision (voir plus bas) et des textes épars. Sartre en promettait une à la fin de *L'être et le néant* (1943) ; il n'a laissé que des cahiers inachevés, publiés après sa mort. Le cours de Cournarie ajoute que Michel Serres a toujours reculé devant le projet.",
          ],
        },
        {
          b: "p",
          t: "La morale se fait aussi en agissant. Quatre phrases, tirées du cours d'Amet, le disent de quatre manières.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réagir (Kierkegaard)", t: "Aucun homme n'est tombé si bas qu'il ne puisse tomber plus bas : attendre, c'est déjà empirer, donc il faut réagir." },
            { titre: "Être, non discuter (Aristote, Marc Aurèle)", t: "On ne bien-fait pas à qui ne fait rien (Aristote, *Politique*, VII). « Ne discute plus de ce que doit être l'homme de bien : sois-le » (Marc Aurèle, *Pensées*, X, 16)." },
            { titre: "Agir pour avoir une conscience (Hegel)", t: "La conscience morale effective est une conscience agissante : on ne la prouve pas par des intentions seules." },
            { titre: "Se faire (Sartre)", t: "L'homme se fait ; il n'est pas tout fait d'abord (*L'existentialisme est un humanisme*, 1946) : l'existence précède l'essence." },
          ],
        },
        {
          b: "ex",
          titre: "Mieux vaut être Socrate insatisfait",
          t: "Pourquoi ne pas se contenter de plaisirs faciles ? John Stuart Mill répond (*L'utilitarisme*, 1861, chap. 2) qu'il vaut mieux être un Socrate insatisfait qu'un imbécile satisfait : si l'imbécile pense autrement, c'est qu'il ne connaît qu'un côté de la question. La formule justifie chez Mill la distinction entre plaisirs supérieurs et inférieurs, développée dans « Déontologie et conséquentialisme » ; l'idée de vie réussie se retrouve dans « Bonheur, sagesse et vertus ».",
        },
        { b: "h", t: "Deux écueils" },
        {
          b: "cartes",
          items: [
            { titre: "Le moralisme", t: "On se contente de faire la morale : on juge, on exhorte, on classe. Nietzsche en a fait la « moraline » (voir plus bas)." },
            { titre: "Le tout-éthique", t: "Le mot éthique est partout, dans l'entreprise, l'hôpital, l'école, le supermarché. Le management par les valeurs et un capitalisme dit moral lui font perdre son tranchant." },
          ],
        },
        {
          b: "p",
          t: "Le discours contemporain oscille entre ces deux travers. Le besoin de repères stables y reçoit deux types de réponses : des valeurs **religieuses** (obéissance, loi transcendante) ou des valeurs **séculières** (solidarité, sollicitude, éthique du *care*, ou du soin). On dit parfois qu'il faut « réenchanter » la société ; la formule désigne ce besoin de fondements prescriptifs, non une solution.",
        },
        {
          b: "retenir",
          t: [
            "La morale est incontournable (nécessité sociale et éthique), sans que toute action soit morale.",
            "Elle naît de l'écart entre l'être et le devoir-être.",
            "Reste la question : y a-t-il une connaissance éthique, et d'où vient-elle ? Coutume, révélation, raison, imagination, sentiments.",
            "Théorie et pratique sont intriquées : on se fait en agissant, et l'on agit d'après des principes.",
          ],
        },
      ],
    },
    {
      id: "ethique-morale",
      titre: "Éthique et morale : sens, étymologies, conventions",
      blocs: [
        {
          b: "p",
          t: "Deux mots, un débat. En français courant, « éthique » et « morale » se remplacent souvent l'un l'autre ; en philosophie, on a voulu les distinguer de beaucoup de façons, qui se contredisent. Avant d'en choisir une, regardons ce que disent les mots.",
        },
        { b: "h", t: "Les étymologies" },
        {
          b: "def",
          titre: "êthos et éthos",
          t: [
            "Le grec a deux mots voisins. **Êthos** (ἦθος, avec êta long) : séjour habituel, manière d'être, caractère, disposition d'esprit, émotion douce (par opposition à *pathos*). **Éthos** (ἔθος, avec epsilon bref) : habitude, coutume.",
            "Aristote les rapproche : la vertu morale résulte de l'habitude, et son nom est tiré de *êthos* par une légère modification (*Éthique à Nicomaque*, II, 1). Les Latins ont latinisé *ethica*, puis forgé *moralis* sur *mos, moris* (les mœurs) : Cicéron s'en explique dans *Du destin*, en disant qu'il convient de nommer cette partie de la philosophie « morale ».",
          ],
        },
        {
          b: "piege",
          titre: "« Morale » ne vient pas du grec",
          t: "Éthique vient du grec, morale du latin. Le cours de Cournarie parle d'une « erreur de traduction » de *êthos* par *éthos* ; il est plus exact de dire que les deux mots grecs sont proches et que la tradition les rapproche. Au XVIIe siècle encore, les dictionnaires (Furetière) les donnent pour synonymes.",
        },
        {
          b: "rem",
          t: "Aucune distinction stricte ne se fonde sur l'étymologie. On entend parfois : éthique vient de *ethê* (mœurs, normes sociales), morale désigne le choix libre de l'individu. L'argument se retourne : *mos* signifie aussi « mœurs », et d'autres, comme l'auteur du lexique étudié plus bas, vont dans le sens contraire. Quand les deux mots disent la même chose, l'étymologie ne tranche pas ; c'est une convention qu'on choisit et qu'on annonce.",
        },
        { b: "h", t: "Cinq conventions en circulation" },
        {
          b: "cartes",
          items: [
            { titre: "Une différence de ton", t: "« Morale » évoque la sévérité (on « fait la morale », on ne « fait » pas « l'éthique »), « éthique » séduit, sous l'influence de l'usage anglo-saxon. Valéry voyait dans la morale une sorte d'art de l'inexécution des désirs. Alain Étchegoyen (*La valse des éthiques*) soupçonne que l'inflation de l'éthique signale l'effacement de la morale." },
            { titre: "Vie bonne contre devoir", t: "Éthique : réflexion sur la vie bonne (Aristote). Morale : règles du devoir (Kant)." },
            { titre: "Deux manières de normer l'action (Comte-Sponville)", t: "Morale : visée universelle, commandement, impératif catégorique, devoir, loi de la raison. Éthique : validité particulière, recommandation, impératif hypothétique, bonheur, rationalisation du désir (*La philosophie*, PUF, 2005)." },
            { titre: "Intérieur contre social (l'auteur du lexique)", t: "Pour Jean Alphonse, l'éthique est une libre disposition de soi, un examen de conscience ; la morale, un ensemble de règles contraignantes issues d'un consensus. C'est une convention parmi d'autres, et elle inverse celle de Comte-Sponville sur un point (qui est libre, qui est contraint)." },
            { titre: "Synonymes", t: "Monique Canto-Sperber et d'autres emploient les deux mots comme synonymes ; la morale serait l'éthique commune, l'éthique la morale théorique." },
          ],
        },
        {
          b: "rem",
          t: "Dans la suite du domaine, « éthique » et « morale » sont employés comme synonymes, sauf quand l'un des auteurs étudiés les oppose : on le dit alors. Le titre du domaine, « Morale et métaéthique », est une convention de plan, non une thèse.",
        },
        { b: "h", t: "Sittlichkeit et Moralität : un autre partage" },
        {
          b: "p",
          t: "Chez Kant, le mot allemand *Sitten* (*Grundlegung zur Metaphysik der Sitten*, 1785) désigne la moralité, non les coutumes. Hegel (*Principes de la philosophie du droit*, 1821, § 151 et suivants) en tire une opposition : la ***Moralität*** est la moralité subjective, le devoir-être de l'individu séparé de la communauté ; la ***Sittlichkeit*** est la vie éthique objective, faite d'institutions et de coutumes devenues seconde nature, qui articule la liberté subjective et le donné des mœurs. Dans la *Philosophie du droit*, elle vient après la moralité, comme une forme plus élevée.",
        },
        {
          b: "piege",
          titre: "Ne traduis pas Sittlichkeit par « morale »",
          t: "On dit « éthicité » ou « vie éthique ». Traduire par « morale » rendrait incompréhensible que Hegel la place au-dessus de la *Moralität*.",
        },
        {
          b: "p",
          t: "L'habitude joue le rôle de charnière entre la moralité individuelle et les mœurs collectives : elle produit le caractère de l'un comme les mœurs de l'autre. Éric Weil en conclut que l'homme n'est pas naturellement moral : la morale est produite, non donnée (*Philosophie morale*, 1961). Objection : si l'habitude est un processus involontaire, qu'on ne peut porter au crédit de l'individu, peut-elle fonder une valeur morale ? Aristote (la vertu naît de l'habitude) et Thomas d'Aquin répondent dans « Bonheur, sagesse et vertus ».",
        },
        { b: "h", t: "L'éthique contre la morale : Spinoza et Deleuze" },
        {
          b: "p",
          t: "Spinoza (1632-1677) fournit à Deleuze (*Spinoza, philosophie pratique*, 1981) l'emblème d'une éthique opposée à toute morale. L'argument se reconstruit en prémisses.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'être humain est essentiellement désir, effort pour persévérer dans son être (le *conatus*, *Éthique*, III, 6-9).",
            "Nous ne désirons pas une chose parce qu'elle est bonne : nous la jugeons bonne parce que nous la désirons (III, 9, scolie).",
            "Le bon est ce qui convient à notre nature et accroît notre puissance, le mauvais ce qui la diminue (IV, déf. 1 : le bien est ce que nous savons avec certitude nous être utile).",
            "Les notions morales de faute, de mérite, de péché sont l'effet de l'ignorance des causes.",
            "Donc il faut parler d'éthique (connaissance, joie, béatitude) et non de morale (jugement, culpabilité).",
          ],
        },
        {
          b: "p",
          t: "Deleuze en tire deux idées. Premièrement, bon et mauvais (des **modes d'existence**, selon qu'ils augmentent ou diminuent la puissance d'agir : servile ou libre, triste ou joyeux) remplacent bien et mal (des **valeurs transcendantes**). Deuxièmement, éthique et morale ne sont pas deux interprétations des mêmes préceptes mais deux manières d'exister : la morale juge l'existence au nom de valeurs transcendantes, ce que Deleuze appelle, en reprenant Artaud, le « jugement de Dieu » ; la vie qu'elle gouverne est empoisonnée par la faute, le mérite, le péché, le rachat, la culpabilité. Il en déduit trois figures que Spinoza dénonce : l'homme aux passions tristes, celui qui les exploite (le tyran), celui qui s'attriste sur la condition humaine (le prêtre).",
        },
        {
          b: "rem",
          t: "Spinoza en tire aussi la récusation de l'ascétisme (IV, 18 et 45) et de l'obéissance comme fin ; son livre se conclut par la phrase : tout ce qui est beau est aussi difficile que rare (*Éthique*, V, 42, scolie). L'*Éthique* se compose de cinq parties : I Dieu, II l'âme, III les passions, IV la servitude, V la liberté et la béatitude.",
        },
        {
          b: "p",
          t: "**Objection.** Tout repose sur une thèse métaphysique, le *conatus*, qui ferme le réel sur la nature. Or le sens de la morale est d'exiger parfois la suspension du droit à persévérer dans son être (le sacrifice, la renonciation). L'éthique spinoziste annule-t-elle la morale, ou la remplace-t-elle ? Pour une lecture apologétique, la fondation spinoziste est naturaliste et panthéiste : elle se compare à la fondation de la morale sur la loi divine, qu'elle exclut.",
        },
        { b: "h", t: "Ricœur : un accord en trois moments" },
        {
          b: "p",
          t: "Paul Ricœur (*Soi-même comme un autre*, 1990, septième à neuvième études ; « Éthique et morale », dans *Lectures 1*, 1991) pose une convention explicite : rien dans l'étymologie ne l'impose, mais on gagne à distinguer. L'**éthique** est la visée d'une vie accomplie, avec et pour autrui, dans des institutions justes. La **morale** est l'articulation de cette visée en normes à prétention universelle et à effet de contrainte. L'éthique parle à l'optatif (« puissé-je bien vivre »), la science à l'indicatif, la morale à l'impératif.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La visée éthique", t: "En trois temps : estime de soi, sollicitude, justice. L'éthique d'Aristote parle du bien *pour nous*, non du Bien platonicien (l'Idée du Bien, *République*, VI-VII)." },
            { titre: "2. L'épreuve de la norme", t: "Le mal et la violence rendent la morale nécessaire : à chaque figure du mal, elle répond par un non (tu ne mentiras pas, tu ne voleras pas, tu ne tueras pas, tu ne tortureras pas). La forme négative de l'interdit est inexpugnable." },
            { titre: "3. Le retour à l'éthique", t: "Devant les conflits entre normes, la sagesse pratique : l'éthique est première, la morale l'achève." },
          ],
        },
        {
          b: "p",
          t: "Les correspondances sont nettes : le souhait de la vie bonne trouve son pendant dans la loi universelle (impératif catégorique, autonomie) ; la sollicitude, dans le respect inconditionnel de la personne (l'humanité comme fin) ; la justice, dans les principes de justice distributive (Rawls, position originelle). Les trois étapes sont développées dans « Bonheur, sagesse et vertus », « Déontologie et conséquentialisme » et « Justice, droits, responsabilité et éthique appliquée ».",
        },
        {
          b: "retenir",
          t: [
            "Éthique vient du grec (*êthos*), morale du latin (*mos*) ; l'étymologie ne tranche pas.",
            "On ne distingue les deux mots que par convention : ton, vie bonne et devoir, intérieur et social, ou éthique-visée et morale-norme chez Ricœur.",
            "Hegel oppose la *Moralität* subjective à la *Sittlichkeit* objective, plus haute.",
            "Spinoza et Deleuze opposent l'éthique (modes d'existence, bon et mauvais) à la morale (jugement, bien et mal).",
          ],
        },
      ],
    },
    {
      id: "pouvoirs",
      titre: "Ce que la philosophie morale peut et ne peut pas faire",
      blocs: [
        { b: "h", t: "Ce qu'elle ne peut pas faire" },
        {
          b: "p",
          t: "On attend parfois du philosophe qu'il enseigne la bonne conduite. Une thèse de modestie répond que la philosophie est un discours réflexif et critique : elle n'a ni savoir éthique supérieur, ni droit de jugement. Elle ne peut pas enseigner la morale, édifier (Hegel, dans la préface de la *Phénoménologie de l'esprit*, 1807, dit qu'elle doit se garder de vouloir être édifiante), régler tous les problèmes éthiques, posséder la vérité éthique, juger à la place des individus. Durkheim (*Introduction à la morale*, 1917) observe que le but de la morale est peut-être d'édifier un idéal, mais que celui de la philosophie morale moderne reste critique. Et le philosophe n'est pas un sage : ni Socrate ni Épicure ne se sont dits parfaitement sages. La sagesse est un horizon, l'effort d'une vie.",
        },
        {
          b: "histoire",
          titre: "Hadot : la philosophie n'est plus un art de vivre",
          t: "Pierre Hadot (*Qu'est-ce que la philosophie antique ?*, 1995) montre que la philosophie antique était d'abord un mode de vie : des exercices spirituels, une école, une transformation de soi. La philosophie moderne a cessé de l'être, et l'éthique s'est affranchie du champ philosophique. Que peut alors moralement la philosophie morale ? Il lui faut redéfinir ce qu'elle offre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Schopenhauer", t: "« Prêcher la morale est facile, fonder la morale est difficile » (*Le fondement de la morale*, 1840) : chacun sait ce qui est moral ; ce qui manque, c'est le fondement." },
            { titre: "Wittgenstein (attribué)", t: "On lui prête la variante : prêcher la morale est difficile, fonder la morale est impossible (rapportée par Vincent Descombes, *Le raisonnement de l'ours*, 2007). L'office du philosophe n'est alors ni de prêcher ni de fonder." },
            { titre: "Le prédicateur et le philosophe", t: "Le prédicateur rappelle des principes tenus pour divins et exhorte ; le philosophe, par méthode, ne s'appuie pas sur un texte sacré mais sur l'examen rationnel. La raison peut-elle rendre raison de tous les usages du verbe « devoir » ? Une morale universelle est-elle possible ?" },
          ],
        },
        {
          b: "rem",
          t: "La distinction ne dit pas que la révélation est sans valeur : elle dit que le philosophe, en tant que philosophe, ne peut pas la tenir pour prémisse. Ce que la révélation et la raison apportent chacune à la connaissance du bien est précisément un des enjeux des chapitres sur le kalām.",
        },
        { b: "h", t: "Ce qu'elle peut faire" },
        {
          b: "p",
          t: "Trois contributions, modestes mais réelles : élaborer un **savoir éthique** qui n'est pas une science ; fournir des **outils conceptuels** pour dégager les enjeux des situations pratiques ; contribuer à la **culture démocratique** en éclairant les débats sans ôter la responsabilité des acteurs (en démocratie, la vérité ne s'impose pas).",
        },
        { b: "h", t: "L'équilibre réfléchi" },
        {
          b: "def",
          titre: "équilibre réfléchi",
          t: [
            "La méthode de l'**équilibre réfléchi** (John Rawls, *Théorie de la justice*, 1971 ; l'idée vient de Nelson Goodman) consiste à prendre un principe théorique d'évaluation et à le mettre à l'épreuve de cas concrets, pour vérifier qu'on en accepte toutes les implications. Si une implication paraît inacceptable, on révise soit le principe, soit le jugement sur le cas, jusqu'à ce que l'ensemble soit cohérent.",
            "Elle donne une forme de **constructivisme moral**, peut-être la seule forme possible de savoir moral : un savoir qu'on bâtit en ajustant principes et intuitions, non qu'on découvre.",
          ],
        },
        {
          b: "ex",
          titre: "Tester « la vie humaine est sacrée »",
          t: "Pose que la vie humaine est sacrée et que, donc, tu t'opposes à l'avortement. Test : t'y opposes-tu aussi quand la vie de la mère est en danger ? Au suicide assisté en phase terminale ? À toute guerre ? Si tu admets des exceptions, tu dois nuancer le principe.",
        },
        {
          b: "histoire",
          titre: "Peut-on mentir au meurtrier ?",
          t: "Benjamin Constant (1796) avait objecté qu'un devoir absolu de dire la vérité rendrait toute société impossible : à celui qui vient tuer ton ami caché chez toi, tu ne dois pas la vérité. Kant répond (*D'un prétendu droit de mentir par humanité*, 1797) que le devoir de véracité est strict. Passé à l'équilibre réfléchi, le cas oblige à choisir : soit on maintient le principe absolu et on en assume la conséquence, soit on le reformule avec une exception, et le principe est révisé.",
        },
        { b: "h", t: "La morale par provision" },
        {
          b: "def",
          titre: "morale par provision",
          t: "La **morale par provision** est la règle de conduite provisoire que Descartes se donne, dans la troisième partie du *Discours de la méthode* (1637), pour agir en attendant d'avoir trouvé les vérités. L'argument tient en deux temps : l'action ne souffre pas de délai, alors que la recherche des vérités est lente ; donc il faut une règle de conduite en attendant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Obéir", t: "Obéir aux lois et aux coutumes de son pays, garder la religion, suivre les opinions les plus modérées." },
            { titre: "2. Être ferme", t: "Être ferme et résolu dans ses actions, comme le voyageur égaré en forêt qui marche droit dans une direction choisie, même par hasard." },
            { titre: "3. Se vaincre", t: "Tâcher de se vaincre plutôt que la fortune, de changer ses désirs plutôt que l'ordre du monde." },
            { titre: "4. Cultiver sa raison", t: "Conclusion : employer sa vie à cultiver sa raison, pour avancer dans la connaissance de la vérité. (Descartes parle de « trois ou quatre maximes ».)" },
          ],
        },
        { b: "h", t: "Trois objections à la philosophie morale" },
        {
          b: "p",
          t: "Faut-il même des livres de morale ? Trois arguments récurrents disent que non.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'action ne souffre pas de délai", t: "Il faut agir avant de connaître les vrais principes : se contenter de préceptes provisoires à usage personnel (la morale par provision, ci-dessus)." },
            { titre: "2. La morale est action, non discours", t: "« La vraie morale se moque de la morale » (Pascal, *Pensées*). Celui qui parle le plus de morale l'applique parfois le moins : le moralisme est l'hommage que l'hypocrisie rend à la vertu, détournement d'une maxime de La Rochefoucauld (« l'hypocrisie est un hommage que le vice rend à la vertu »). Figure de ce travers : le Tartuffe de Molière." },
            { titre: "3. La morale est simple", t: "Pas besoin d'être savant pour être honnête (Rousseau, *Émile*, IV) ; sinon la vertu serait le privilège de quelques-uns. De plus, la multiplicité des doctrines rend la morale vacillante : fonder la morale serait le plus sûr moyen de ne jamais être moral." },
          ],
        },
        {
          b: "p",
          t: "Kant a répondu à la troisième dans une note de la préface de la *Critique de la raison pratique* : la philosophie ne découvre pas un principe nouveau, elle donne une formule nouvelle de la moralité ; personne ne prétend que tous aient ignoré le devoir avant lui. On peut ajouter, contre la deuxième, que critiquer le moralisme n'est pas congédier la réflexion morale : la critique du discours moralisateur est elle-même un travail philosophique.",
        },
        { b: "h", t: "Contre la théorie : les concepts épais et le primat de la pratique" },
        {
          b: "def",
          titre: "concepts épais et minces",
          t: "Chez Bernard Williams (*L'éthique et les limites de la philosophie*, 1985, traduit en 1990), un **concept épais** est lié à des circonstances d'application précises et exprime en même temps une évaluation (courage, lâcheté, fidélité, cruauté, générosité). Un **concept mince** n'évalue que de façon générale (devoir, obligation, bien, bon, juste, « il faut »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La théorie morale travaille avec des concepts très généraux et abstraits (obligation, devoir, bien).",
            "La vie morale réelle s'exprime surtout par des concepts riches, à la fois descriptifs et évaluatifs (courage, fidélité, lâcheté).",
            "En ne retenant que les premiers, la théorie appauvrit ou déforme ce qu'elle veut décrire.",
            "Donc la philosophie morale risque de nuire à la compréhension de nos évaluations ordinaires.",
          ],
        },
        {
          b: "p",
          t: "Dans le même esprit, Michael Stocker (« The schizophrenia of modern ethical theories », *Journal of Philosophy*, 1976) reproche aux théories modernes de séparer le motif et la justification, d'où une sorte de « schizophrénie ». Celui qui aimerait par devoir, ou n'agirait que par pur devoir, sans générosité, inquiéterait : il faut réhabiliter la générosité, la sollicitude, la douceur, difficiles à traiter en termes normatifs. Les théories normatives réduisent aussi la morale à des choix, soit en dramatisant le choix existentiel (Kierkegaard, Jaspers, Sartre), soit en copiant la théorie des jeux (le dilemme du prisonnier).",
        },
        {
          b: "p",
          t: "Stanley Cavell (*Pursuits of Happiness*, 1981, traduit sous le titre *À la recherche du bonheur*) applique l'idée au cinéma : dans les comédies américaines du remariage des années 1930-1940, des retrouvailles de couple, faites de dialogues qui perfectionnent chacun, ne se laissent analyser ni en termes d'intérêt utilitariste ni en termes de juste déontologique. La morale s'y montre dans la situation, comme le sens dans les formes de vie.",
        },
        {
          b: "def",
          titre: "primat de la pratique",
          t: "Le courant wittgensteinien (Annette Baier, Cora Diamond, John McDowell, Sabina Lovibond, Bernard Williams, Alasdair MacIntyre) conteste le fondationnalisme. Il veut une éthique plus descriptive (anthropologique) que prescriptive (législative), attentive à nos façons habituelles de dire ce qu'une règle requiert. Ce n'est pas la morale qui est relativisée, mais l'idée de théorie morale ; il est hostile à tout constructivisme.",
        },
        {
          b: "piege",
          titre: "Les écueils de l'anti-théorisme",
          t: [
            "L'analyse par la motivation tend à nier la normativité (confondre morale et psychologie). Et si la coutume remplace les principes, la valeur morale de la normativité se dissipe (on sacralise l'usage).",
            "Dilemme de méthode : partir des principes, c'est mépriser le donné ; partir du donné, c'est confondre faits et principes. Et qu'est-ce que le donné : les mœurs, les valeurs, la conscience, le sentiment du devoir ? Trois questions restent distinctes : ce que nous faisons (anti-théorisme), ce que nous devons faire (éthiques normatives), et si l'on clarifie nos usages par nos concepts ou l'inverse.",
          ],
        },
        {
          b: "retenir",
          t: [
            "La philosophie morale ne prêche pas, ne juge pas à ma place, ne possède pas la vérité éthique.",
            "Elle peut clarifier, outiller, éclairer le débat public ; l'équilibre réfléchi en est la méthode type.",
            "La morale par provision répond à l'urgence d'agir ; les trois objections (délai, action, simplicité) ne la condamnent pas.",
            "Williams et Stocker rappellent que la théorie peut appauvrir la vie morale : concepts épais, motivation, situation.",
          ],
        },
      ],
    },
    {
      id: "champs",
      titre: "Les trois champs de la réflexion éthique",
      blocs: [
        {
          b: "def",
          titre: "éthique normative, appliquée, métaéthique",
          t: [
            "L'**éthique normative** dit ce qu'il faut faire en général : qu'est-ce qu'une société juste ? quels droits fondamentaux ? quels biens ? qu'est-ce qu'une vie accomplie ?",
            "L'**éthique appliquée** dit ce qu'il faut faire dans un champ particulier : médecine, affaires, soins.",
            "La **métaéthique** pose des questions de second ordre sur les concepts moraux eux-mêmes : que signifie « bon » ? y a-t-il des faits moraux ?",
          ],
        },
        {
          b: "p",
          t: "Les deux premiers traitent des problèmes de **premier ordre** (que faire ?), le troisième de problèmes de **second ordre** (que veut-on dire en disant qu'il faut ?). Le cours de Cournarie cite comme questions normatives ou appliquées : la justice sociale est-elle compatible avec l'inégalité ? a-t-on l'obligation morale d'accueillir tous les réfugiés ? peut-on justifier moralement des frontières ? y a-t-il des guerres justes ?",
        },
        {
          b: "ex",
          titre: "Classer des questions",
          t: "« Qu'est-ce que signifie bon ? » est métaéthique. « Peut-on prélever automatiquement des organes ? » est appliquée. « Qu'est-ce qu'une société juste ? » est normative.",
        },
        {
          b: "rem",
          t: "On ajoute parfois une éthique **descriptive** (ce que les gens tiennent pour bien : anthropologie, psychologie morale), voisine de la philosophie morale expérimentale évoquée en fin de chapitre. Les trois champs sont développés dans « Déontologie et conséquentialisme » (normative), « Métaéthique, valeurs et faits » et « Justice, droits, responsabilité et éthique appliquée ».",
        },
        { b: "h", t: "Choix et normes : prohairesis et modalités" },
        {
          b: "def",
          titre: "prohairesis",
          t: "La **prohairesis** est le choix réfléchi d'une action parmi des possibles (Aristote, *Éthique à Nicomaque*, III, 2-3), pivot des vertus. Chez Épictète, c'est la faculté de choix, seul bien en notre pouvoir. Georg Henrik von Wright a étudié la logique des préférences (*The Logic of Preference* et *Norm and Action*, 1963).",
        },
        {
          b: "p",
          t: "Quand on parle de ce qui est permis, obligatoire ou interdit, on entre dans une famille de **modalités**. Von Wright en distingue quatre (*An Essay in Modal Logic*, 1951) :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aléthiques", t: "Possible, nécessaire, impossible, contingent. Voir le chapitre « Nécessaire, possible, contingent » (logique « Logique modale »)." },
            { titre: "Épistémiques", t: "Savoir, croire. Voir la logique épistémique." },
            { titre: "Existentielles", t: "Il existe, pour tout, la classe vide : les quantificateurs ∃ et ∀ vus comme modalités." },
            { titre: "Déontiques", t: "Permis, obligatoire, interdit. Voir « Obligation, permission, interdiction », et « Les cinq qualifications » pour la loi islamique." },
          ],
        },
        {
          b: "piege",
          titre: "Les valeurs de Belnap ne sont pas des modalités épistémiques",
          t: "L'auteur du lexique range sous « épistémique » les valeurs vrai, faux, vrai et faux : ce sont les valeurs de Belnap et Dunn, valeurs logiques d'une logique paraconsistante, et non des modalités du savoir ou de la croyance. Voir « Les quatre valeurs de Belnap et Dunn » (logique « Logiques paraconsistantes »).",
        },
      ],
    },
    {
      id: "critiques",
      titre: "Moralistes, moralisateurs, immoralistes",
      blocs: [
        {
          b: "p",
          t: "La critique de la morale prend deux formes : celle qui vise ceux qui font la morale (section 2.1 du cours d'Amet), celle qui vise la morale elle-même (2.2).",
        },
        { b: "h", t: "Moraliste ou moralisateur ?" },
        {
          b: "def",
          titre: "moraliste et moralisateur",
          t: "Le **moraliste** observe et décrit les mœurs (La Rochefoucauld, La Bruyère). Le **moralisateur** donne des leçons de morale. Le premier est un écrivain ; le second, un prêcheur que l'on subit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le manichéisme", t: "Tout classer en bien et mal, vices et vertus, bons et méchants, sans nuance : simplisme." },
            { titre: "La bonne conscience", t: "D'après le cours, la sévérité sur des fautes bénignes peut masquer l'indulgence pour les graves : le bourreau qui s'en veut d'avoir oublié un anniversaire, le raciste qui se reproche un plat brûlé. Le cours y voit une bonne conscience au sens de Freud." },
            { titre: "La belle âme", t: "Figure de Schiller et de Hegel : on refuse de se salir les mains, on cultive la pureté par inaction. Péguy disait de Kant qu'il a les mains pures mais n'a pas de mains. Hugo évoque une « probité candide et de lin blanc »." },
          ],
        },
        {
          b: "rem",
          t: "Le cours cite aussi un trait d'humour attribué à John Updike : les donneurs de conseils ont l'haleine qui sent le whisky. C'est une plaisanterie, non un argument.",
        },
        {
          b: "piege",
          titre: "Refuser de juger n'est pas la solution",
          t: "Contre le moralisateur, on est tenté de relativiser les valeurs « absolutisées » et de refuser de juger les personnes. Cette position, un relativisme modéré, se heurte à une objection : elle se contredit, puisque l'impératif de ne pas juger est lui-même posé comme absolu. On peut en revanche distinguer juger un acte et juger une personne, qu'on ne connaît jamais tout entière.",
        },
        { b: "h", t: "De la parole à l'action" },
        {
          b: "p",
          t: "La vraie morale se mesure à l'action, non au discours (Pascal, déjà cité). Rousseau y ajoute la différence de l'être et du paraître et, dans l'*Émile*, une éducation sans sermon. L'agent moral n'est pas un saint de légende : c'est « monsieur Tout-le-monde », homme d'État, stratège, parent, riche juste, malade patient, savant désintéressé. Le cours l'oppose à deux figures idéales : le **héros**, qui risque et se sacrifie, et le **sage**, qui prescrit et conseille. L'agent ordinaire est entre les deux.",
        },
        { b: "h", t: "La morale, affaire de riches ?" },
        {
          b: "liste",
          num: true,
          items: [
            "La morale suppose un choix (prémisse 1).",
            "La misère supprime le choix : la vie pauvre est serrée par les événements, sans délibération (prémisse 2).",
            "Donc prêcher la morale aux pauvres est cruel ou vain (conclusion).",
          ],
        },
        {
          b: "p",
          t: "C'est l'argument d'Alain dans un de ses *Propos*. Il en tire un conseil pratique : ne pas prêcher, mais pratiquer la justice et la bonté ; à l'école, ne pas faire rougir, laver les sales, parler de ce qui est à tout le monde (le soleil, les étoiles, les nombres, le fleuve). **Objection** : la vertu existe chez les pauvres (solidarité) ; la morale ne dépend pas de la richesse, mais certaines vertus en dépendent (la générosité matérielle). En termes logiques, l'argument reprend « devoir implique pouvoir » : si l'agent ne peut pas choisir, il n'est pas tenu. Voir « Les paradoxes déontiques ».",
        },
        { b: "h", t: "Cynisme et jeu de dupes : l'anneau de Gygès" },
        {
          b: "p",
          t: "Dans la *République* (II, 359a-360d), Glaucon raconte qu'un berger, Gygès, trouve un anneau qui le rend invisible. Il en profite pour séduire la reine, tuer le roi et prendre le pouvoir. Un homme invisible et impuni resterait-il juste ?",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Personne n'est juste volontairement.",
            "Si l'impunité était garantie, tous agiraient de la même façon, c'est-à-dire injustement.",
            "Donc la justice n'est recherchée que par crainte des sanctions et de l'opinion : la vertu est un masque.",
          ],
        },
        {
          b: "p",
          t: "Cette thèse prolonge celle de Thrasymaque (*République*, I) : la justice est l'intérêt du plus fort. Elle est liée à l'idée que la justice est conventionnelle. Les réponses classiques : Socrate dit que l'injuste est malheureux même impuni, parce que la justice est un bien pour l'âme (*République*, IV et suivants) ; Kant, qu'il faut agir par pur devoir et non par crainte. Le croyant répond que l'anneau ne cache rien à Dieu : c'est la vigilance divine (*murāqaba*), qu'exprime le hadith de Jibrīl sur l'*iḥsān* (adorer Dieu comme si tu Le voyais, car, si tu ne Le vois pas, Lui te voit ; Muslim, 8 ; Bukhārī, 50).",
        },
        {
          b: "rem",
          t: "Cette réponse conteste la prémisse d'impunité ; elle ne dit pas à elle seule si la justice est désirable pour elle-même, ce que demandait Glaucon. Pour un croyant, c'est l'objet de la distinction entre crainte et amour, que les chapitres sur le kalām et sur Rāzī reprendront. Fondements immanents, par ailleurs : Kant, Aristote.",
        },
        {
          b: "p",
          t: "Le cours rapproche Gygès de la **mauvaise foi** de Sartre (*L'être et le néant*, 1943) : le garçon de café qui joue à être garçon de café, comme si l'on était une chose ; de Solon et de Sophocle, qui disent qu'on ne juge un homme qu'à sa mort ; de Sartre encore, pour qui l'homme n'est rien d'autre que son projet. Rousseau y ajoute une inquiétude : dans une société où les fripons sont honorés, il faut parfois renoncer à la vertu pour devenir honnête homme.",
        },
        { b: "h", t: "Immoral, amoral, antimoral" },
        {
          b: "cartes",
          items: [
            { titre: "Immoral", t: "Ce qui contredit la morale reconnue." },
            { titre: "Amoral", t: "Ce qui est étranger à toute morale : l'enfant, la nature, l'animal. Un nourrisson qui crie est amoral, non immoral." },
            { titre: "Antimoral, immoraliste", t: "Qui rejette la morale elle-même. Nietzsche est le type de l'immoraliste : la morale cause les tourments de l'homme." },
          ],
        },
        {
          b: "p",
          t: "Le contexte : *homo homini lupus* (Plaute, repris par Hobbes dans *De cive*, 1642, et cité par Freud dans *Malaise dans la civilisation*, 1930). Pascal : « l'homme n'est ni ange ni bête, et le malheur veut que qui veut faire l'ange fait la bête » (*Pensées*, Brunschvicg 358). Rousseau (*Discours sur l'inégalité*) : la société rend les intérêts concurrents et fait trouver son avantage dans le préjudice d'autrui. Spinoza voit dans le bien une affaire de subjectivité (voir plus haut), et le cours y ajoute la diversité ethnoculturelle des mœurs.",
        },
        { b: "h", t: "Nietzsche : détruire la morale pour libérer la vie" },
        {
          b: "p",
          t: "L'argument de Nietzsche se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les valeurs sont créées par les hommes (« les hommes se sont donné leur bien et leur mal », *Ainsi parlait Zarathoustra*).",
            "La morale chrétienne, issue du ressentiment des faibles, présente comme bien ce qui sert leur survie (humilité, pitié).",
            "La faute et le péché sont des moyens de domestication et de coercition.",
            "Donc il faut se placer par-delà le bien et le mal (*Par-delà bien et mal*, 1886) et remplacer la distinction bien et mal par bon et mauvais, noble et vil (*Généalogie de la morale*, 1887).",
          ],
        },
        {
          b: "def",
          titre: "moraline",
          t: "La **moraline** est le nom que Nietzsche donne, dans des textes de 1888, à l'élément toxique de la morale dominante, idéaliste et platonico-chrétienne : une agressivité déguisée contre la vie, dont la vertu serait une volonté de vengeance dissimulée. Le mot est formé sur le modèle des termes de chimie ; il rappelle la « chimie des idées et des sentiments » d'*Humain, trop humain* (I, § 1). Nietzsche loue au contraire la virtù, la vertu à la manière de la Renaissance, « exempte de moraline » (*L'Antéchrist*, § 2). Il écrit que la morale est une idiosyncrasie de décadents avec l'intention cachée de se venger de la vie (*Ecce homo*).",
        },
        {
          b: "piege",
          titre: "Une formule à citer avec prudence",
          t: "Dans le même passage de *L'Antéchrist* (§ 2), Nietzsche écrit que les faibles et les ratés doivent périr : premier principe de notre philanthropie, qu'il faut de plus les y aider. Cette ligne radicalisée est un trait polémique contre la pitié et le christianisme ; ne la présente jamais comme une doctrine isolée.",
        },
        {
          b: "p",
          t: "**Objections.** Poser que les faibles « doivent » périr suppose une norme implicite, donc une contradiction avec la critique de toute norme. Dire que les valeurs sont créées n'exclut pas le jugement de valeur ; et montrer l'origine ressentimentale d'une morale n'est pas réfuter sa vérité (sophisme génétique). La pitié peut enfin être source de coopération. Nietzsche reconnaissait par ailleurs sa dette envers Spinoza (carte postale à Overbeck, 1881).",
        },
        {
          b: "rem",
          t: "Pour un lecteur musulman, le point à retenir est que la cible est la morale « platonico-chrétienne » : Nietzsche parle de l'islam avec estime, par contraste avec le christianisme (*L'Antéchrist*, § 60). Sa généalogie pose cependant une question à toute morale fondée sur une religion : est-elle soutenue par la vérité ou par un besoin ? C'est une des raisons de la discussion des fondements dans les chapitres suivants.",
        },
        { b: "h", t: "Bonhoeffer : agir malgré tout" },
        {
          b: "p",
          t: "Dietrich Bonhoeffer (1906-1945), théologien luthérien pendu par les nazis, laisse une *Éthique* publiée à titre posthume (en 1949 ; traduction française chez Labor et Fides). Il y examine, après les camps de la mort, la faillite de la morale ordinaire.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les gens raisonnables veulent rendre justice à tous et sont neutralisés par le choc des puissances.",
            "Le fanatique éthique s'oppose au mal par la pureté de sa volonté et de son principe ; en s'en tenant au seul devoir, il évite le risque d'une action responsable, la seule qui atteigne le mal en son centre.",
            "Donc il faut assumer le risque de la liberté, préférer l'action nécessaire à la pureté de sa conscience, en sachant que cette liberté peut nous perdre (consentir au mal pour éviter le pire).",
          ],
        },
        {
          b: "p",
          t: "Se retirer dans la vertu privée fait du juste un pharisien hypocrite. Bonhoeffer annonce l'éthique de la responsabilité (préférer un compromis fécond à un principe stérile) contre l'éthique de la conviction : voir « Déontologie et conséquentialisme » (Weber).",
        },
        { b: "h", t: "Que faire du mal ?" },
        {
          b: "p",
          t: "Deux postures s'opposent. L'auteur du lexique soutient que le mal, l'erreur, le péché ont une **fonction cosmique** : la nature est un instrument, la vie un moyen et non une fin ; refuser l'autre face de chaque vertu est un artifice. Cette thèse est une théodicée de la croissance (Irénée de Lyon, puis John Hick, *Evil and the God of Love*, 1966) : le mal éduque les êtres. Objection : cela rend le mal utile, donc justifiable ; la prémisse cachée est que la fin justifie les moyens (Ivan Karamazov refuse ce prix). La tradition islamique parle plutôt d'**épreuve** (*ibtilāʾ* ; par exemple Coran 67, 2) sans nier que le mal soit un mal.",
        },
        {
          b: "p",
          t: "René Le Senne (1882-1954, *Traité de morale générale*) refuse au contraire toute théodicée explicative : voir le mal comme privation de bien (Augustin) ou comme moindre bien (Leibniz) revient à le justifier en partie. Sa tâche est de le combattre, par un optimisme volontaire, de courage : le courage est l'âme de la morale, attitude vaillante qui fait face aux malheurs et résiste aux tentations. Le problème du mal et les théodicées sont repris dans les chapitres sur la justice divine.",
        },
        {
          b: "retenir",
          t: [
            "Moraliste : décrit les mœurs. Moralisateur : fait la morale. Belle âme : refuse de se salir les mains.",
            "Gygès pose la question de la justice sans témoin ; réponses : Socrate, Kant, le regard divin.",
            "Immoral, amoral, antimoral sont trois choses ; Nietzsche attaque la morale, non la valeur.",
            "Bonhoeffer et Le Senne : agir et combattre le mal plutôt que l'expliquer ou s'en tenir pur.",
          ],
        },
      ],
    },
    {
      id: "lexique",
      titre: "Lexique éthique de l'auteur",
      blocs: [
        {
          b: "p",
          t: "Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004, ampliatif de *Pour une métascience*) a laissé un lexique à thèse, avec des néologismes. Voici ses mots éthiques, avec les corrections nécessaires (étymologie, droit, attributions).",
        },
        { b: "h", t: "Loyauté, obédience, délégation" },
        {
          b: "def",
          titre: "loyauté",
          t: "Pour l'auteur, la **loyauté** est la loyauté de soi dans un face-à-face avec son altérité, au sommet des critères de la sophia. Elle est aux relations spirituelles ce que l'authenticité est au rapport aux choses et la véracité à la communication. Elle conserve l'intégrité de la personne : elle est étrangère à l'**obédience** (on abandonne au profit d'un autre le pouvoir de soi) et à la **délégation** (un autre se substitue comme moyen d'effectuation, en conservant les finalités personnelles).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Actio in personam", t: "L'auteur l'emploie pour un acte attaché à la personne et intransmissible, à la différence de la délégation. Correction : en droit romain, c'est l'action en justice fondée sur une obligation contre une personne déterminée (opposée à l'*actio in rem*, contre la chose). Sens moral élargi : l'acte et la responsabilité suivent la personne." },
            { titre: "Libre disposition", t: "Seules des dispositions libres, jugées en son âme et en conscience, sont causes motrices de l'autonomie : la contrainte extérieure ne produit ni droiture ni loyauté. À rapprocher de l'autonomie kantienne." },
            { titre: "Intention (niyya)", t: "En fiqh et en akhlāq, l'intention conditionne la valeur de l'acte." },
          ],
        },
        {
          b: "def",
          titre: "les actes ne valent que par les intentions",
          t: "Le hadith de ʿUmar, « les actes ne valent que par les intentions » (Bukhārī, 1 ; Muslim, 1907), fonde en droit et en éthique musulmans la place de l'intention dans la valeur de l'acte. Son texte arabe, sa traduction et son analyse comme énoncé figurent dans le chapitre « Actes de langage, implicature et communication » (domaine « Philosophie du langage »).",
        },
        { b: "h", t: "Pouvoir et trahison" },
        {
          b: "cartes",
          items: [
            { titre: "Philarchie, philarque", t: "La philarchie est le goût du commandement ou de la première place. Attention : *phylarchos* en grec est le chef d'une tribu (*phylè*), mot de racine différente (*philos*, aimer) ; l'auteur les rapproche, ce qui est une assimilation." },
            { titre: "Prépotence", t: "Du latin *praepotentia*, grande puissance, supériorité. L'auteur dit à la fois « pouvoir suprême » et « en cours d'acquisition », ce qui est contradictoire ; son sens retenu est l'abus de pouvoir par délégation (comme l'espagnol *prepotencia*, l'italien *prepotenza*)." },
            { titre: "Plénipotentialité", t: "Avoir plein pouvoir, de droit ou de fait. Le plénipotentiaire est un envoyé muni de pleins pouvoirs." },
            { titre: "Précellence", t: "Excellence au-dessus de toute comparaison, non relative, accordée à l'aboutissement indépassable (latin *praecellentia*)." },
            { titre: "Prévarication", t: "Trahison de ses devoirs ou de ses engagements, notamment par un agent public ; latin *praevaricari*, marcher de travers : en droit romain, l'avocat qui s'entend en secret avec la partie adverse." },
            { titre: "Prodition et probité", t: "La prodition est la trahison par livraison de secrets à l'ennemi (latin *proditio*) ; est proditoire ce qui trahit. Son contraire est la probité, droiture dans l'action." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Syncratisme", t: "Néologisme : gouvernement agissant par l'interface endocosmique sur l'encours réalisateur (définition technique de l'auteur)." },
            { titre: "Syncrétisme", t: "Fusion de doctrines hétérogènes ; d'après Plutarque (*De l'amour fraternel*, 490b), l'union des Crétois contre l'ennemi commun. Dans les rapports entre religions, l'accusation de syncrétisme est courante." },
            { titre: "Synarchie", t: "Gouvernement collectif de plusieurs détenteurs du pouvoir (Saint-Yves d'Alveydre, fin du XIXe siècle)." },
          ],
        },
        { b: "h", t: "Vouloir, agir, différer" },
        {
          b: "cartes",
          items: [
            { titre: "Nolonté", t: "Acte de volonté par lequel on s'oppose, on refuse son assentiment ; latin *nolo*, « je ne veux pas », contraire de la *voluntas*. Chez les scolastiques, *nolle* et *velle* ; chez Leibniz, volonté antécédente et conséquente. À ne pas confondre avec l'abulie, absence de volonté : la nolonté est un refus actif." },
            { titre: "Procès exécutoire", t: "L'engagement de la personne dans l'exécution d'un projet, avec trois choix : faire (accomplir sans attente), différer (remettre à des circonstances meilleures), transférer (déléguer, par défaillance ou délibérément). Différer sans raison, c'est procrastiner." },
            { titre: "Condition", t: "En droit, la condition **suspensive** fait naître l'obligation à l'événement ; la **résolutoire** l'anéantit. L'auteur applique la notion à la réalisation du monde et soutient, non sans bizarrerie, qu'un événement sous condition a une échéance certaine. En droit, c'est le **terme** qui est certain (*dies certus an, incertus quando*), la condition incertaine. Pour condition nécessaire et suffisante, voir le chapitre « Traduire le français en formules »." },
            { titre: "Intention libérale", t: "*Donationis causa* : acte à titre gratuit, avec *animus donandi*, opposé à l'acte intéressé. L'intention, même sans effet, n'est pas neutre spirituellement. On distingue l'acte non intentionnel, l'acte accompli sans consentement par faillibilité, l'acte accompli de bonne foi. Hadith rapporté par Bukhārī et Muslim : qui a l'intention d'une bonne action sans l'accomplir, une bonne action lui est inscrite." },
            { titre: "Praxiologie", t: "Pour l'auteur, la branche de l'épistémologie qui définit les principes les plus élevés de motivation de l'activité qualificative. Le mot praxéologie désigne par ailleurs la théorie générale de l'action (Espinas, Kotarbiński, *Traité du travail efficace*, 1955 ; Mises, *Human Action*, 1949)." },
            { titre: "Praxisme", t: "L'auteur critique le praxisme du matérialisme dialectique : les valeurs n'existent que pour le sujet et sont précaires ; il réduit l'activité à l'utilité (action pour soi, action sur autrui) ; d'où des politiques utilitaristes de profit. Critique polémique : elle caricature la praxis marxienne, qui est transformation du monde (Marx, *Thèses sur Feuerbach*, 1845 : les philosophes n'ont fait qu'interpréter le monde, il s'agit de le transformer)." },
          ],
        },
        { b: "h", t: "Valeur et neutralité" },
        {
          b: "cartes",
          items: [
            { titre: "Adiaphoron, adiaphorie", t: "L'*adiaphoron* est le neutre axiologique : ce qui diffère en espèce sans être réductible à rien, et n'a aucune incidence de valeur. Chez les stoïciens, les indifférents (santé, richesse) ne sont ni bons ni mauvais. L'*adiaphorie* est l'état d'indifférence ; l'auteur y lit chez Pyrrhon un chemin vers l'ataraxie. Bauman parle d'« adiaphorisation » : rendre des actes moralement neutres." },
            { titre: "Coordonnées", t: "L'auteur dispose le plus beau, le meilleur, le plus vraisemblable (beau, bien, vrai) comme des coordonnées ; Victor Cousin en a fait le titre d'un ouvrage (*Du vrai, du beau et du bien*, 1853). Il y ajoute une synergie entre vertu, qualification et propriété, et le libre arbitre." },
            { titre: "Transactivité", t: "Néologisme : ce qui est sous-jacent à l'activité et conditionne les déterminations contractuelles (équité pour les valeurs, coordination pour les qualifications, équilibre pour les relations propriatives)." },
            { titre: "Choses abaillées", t: "Néologisme : sans bailleur, l'Univers sans propriétaire légitime. Pseudomorale de la conquête : (1) sans donateur, rien n'est possédé ; (2) dans un monde sans finalité, la nature est *res nullius* ; (3) donc le premier occupant se l'approprie. L'auteur conteste (2) : la finalité de la nature réintroduit un tiers. Dans la tradition islamique, l'homme est dépositaire (*amāna*) et vicaire (*khilāfa*) : ajout du rédacteur." },
          ],
        },
        { b: "h", t: "Affects et mœurs" },
        {
          b: "cartes",
          items: [
            { titre: "Pathos et ithos", t: "Pour l'auteur, le *pathos* est ce qu'on endure du vécu d'autrui sans le vouloir ; l'*ithos* (êthos), la réponse de soi aux affectations par l'acte d'autrui. Leur interaction forme les mœurs. Les troubles passionnels (fanatisme) viennent de l'inadéquation du gouvernement spirituel de soi ; l'équanimité est la sereine égalité d'âme (ataraxie épicurienne, apathie stoïcienne). Ne confonds pas avec la triade rhétorique d'Aristote (*Rhétorique*, I, 2) : voir « Persuader : rhétorique et nouvelle rhétorique »." },
            { titre: "Sympathie et empathie", t: "Sympathie : communauté de sentiments, subie de l'intérieur ; empathie : agir et pâtir. Hume (*Traité de la nature humaine*, II) et Adam Smith (*Théorie des sentiments moraux*, 1759) fondent la morale sur la sympathie. L'empathie traduit l'allemand *Einfühlung* (Vischer, 1873 ; Lipps), rendu par *empathy* (Titchener, 1909). Aujourd'hui, l'empathie est un partage de l'état d'autrui, la sympathie un souci envers l'autre." },
            { titre: "Acédie", t: "Du grec *akèdia*, « absence de soin » : atonie de l'âme. Un des huit *logismoi* d'Évagre le Pontique, devenu péché capital de paresse spirituelle (Cassien, Thomas)." },
            { titre: "Déréliction", t: "Heidegger : *Geworfenheit*, être-jeté (*Être et temps*, 1927) ; l'état de qui est délaissé. Latin *derelictio*, abandon. L'auteur forge réliction, rélictance, rélicteur." },
          ],
        },
        { b: "h", t: "L'homme, Dieu et l'histoire" },
        {
          b: "cartes",
          items: [
            { titre: "Imago Dei", t: "Philon d'Alexandrie lit la Genèse (1, 26-27) : l'homme est créé à l'image du Logos. Le hadith « Dieu a créé Adam à Son image », que rapportent Bukhārī et Muslim, est de lecture débattue (à qui renvoie le pronom). Ne le cite pas sans référence précise." },
            { titre: "Divinisation", t: "Trois conceptions selon l'auteur : médium d'émanations (Antiquité), grâce (Moyen Âge), ouvrage collectif (modernes)." },
            { titre: "Divino-humanité", t: "Théandrie : l'homme médiateur. Vladimir Soloviev (1853-1900) y voit l'union du divin et de l'humain, réalisée dans le Christ et à accomplir par l'humanité (« tout-unité »). Le tawḥīd musulman refuse l'incarnation : point de contact et de divergence." },
            { titre: "Sadgourou, Bardo Thödol", t: "*Sadguru* : « véritable maître », guide intérieur dans l'hindouisme. *Bardo Thödol* : livre tibétain attribué à la tradition de Padmasambhava, connu en Occident comme *Livre des morts tibétain* (Evans-Wentz, 1927) ; à citer avec prudence." },
            { titre: "Épigone", t: "Descendants des héros qui vengent leurs pères (*Sept contre Thèbes*) ; par extension, imitateur sans originalité. Dérivés : épigonismes, épigonies." },
            { titre: "Euthénie et eugénisme", t: "Euthénie : amélioration de l'espèce par l'hygiène et le milieu. Eugénisme (Galton, 1883) : amélioration par la sélection héréditaire. Critique éthique : les politiques de stérilisation et d'extermination du XXe siècle, dont celles du régime nazi." },
            { titre: "Deux types d'êtres", t: "Selon l'auteur, les êtres ne se contentent pas d'un ordre établi, sauf comme moyen : les uns plient l'environnement à leur état stationnaire, les autres progressent en eux-mêmes, galvanisés par les difficultés. Rapprochements : le *conatus* de Spinoza, l'élan vital de Bergson, la lutte contre soi-même (*jihād al-nafs*)." },
          ],
        },
      ],
    },
    {
      id: "bilan",
      titre: "Bibliographie et synthèse",
      blocs: [
        { b: "h", t: "Fonder la morale ? Ogien" },
        {
          b: "p",
          t: "Pourquoi chercher à « fonder la morale » ? Ruwen Ogien conclut son livre *L'influence de l'odeur des croissants chauds sur la bonté humaine et autres questions de philosophie morale expérimentale* (Grasset, 2011) qu'il n'est pas nécessaire de la fonder : la philosophie morale améliore nos croyances morales par la critique, en éliminant les plus absurdes et les plus chargées de préjugés. L'ouvrage relève de la philosophie morale **expérimentale** : expériences de pensée comme le dilemme du tramway (Philippa Foot, 1967) et résultats de psychologie sociale. Isen et Levin (1972) ont montré que de petites circonstances heureuses, comme trouver une pièce dans une cabine téléphonique, augmentent le comportement d'aide ; la portée de ce résultat reste discutée. La conclusion est cohérente avec le primat de la pratique : pas de fondation en dernière instance.",
        },
        { b: "h", t: "Les sources du chapitre" },
        {
          b: "p",
          t: "Ce chapitre s'appuie sur deux cours : *La morale / Philosophie et morale, Éléments d'éthique contemporaine* de Laurent Cournarie (revue numérique *Philopsis*), et *Éléments de philosophie morale* de Samuel-Gaston Amet (licence, Université de Franche-Comté, 2017, déposé sur HAL, cel-01633371). Le plan d'Amet fixe l'ordre du domaine : introduction ; bonheur et vertus ; critiques de la morale ; approches normatives ; métaéthique.",
        },
        { b: "h", t: "Œuvres fondatrices" },
        {
          b: "liste",
          items: [
            "Aristote, *Éthique à Nicomaque*.",
            "Kant, *Fondements de la métaphysique des mœurs* et *Critique de la raison pratique*.",
            "Hegel, *Principes de la philosophie du droit*.",
            "Spinoza, *Éthique*.",
            "Moore, *Principia ethica* (1903).",
            "Rawls, *Théorie de la justice* (1971).",
            "Habermas, *Théorie de l'agir communicationnel* (1981), et Apel.",
            "Ricœur, *Soi-même comme un autre* (1990).",
            "Williams, *L'éthique et les limites de la philosophie* (1985).",
            "Larmore, *Modernité et morale* (1993).",
            "Ogien, *L'éthique aujourd'hui* (2007).",
            "Weber, *Le savant et le politique*.",
          ],
        },
        { b: "h", t: "La suite du domaine" },
        {
          b: "cartes",
          items: [
            { titre: "Théories générales", t: "« Bonheur, sagesse et vertus » ; « Déontologie et conséquentialisme » ; « Métaéthique, valeurs et faits » ; « Justice, droits, responsabilité et éthique appliquée »." },
            { titre: "Al-Ījī et les théologiens", t: "« L'éthique du kalām : cadre, sources et auteurs » ; « Ḥusn et qubḥ : définitions et trois sens » ; « Al-Ījī : la raison ne fonde pas la valeur » ; « Les muʿtazilites : aspects et valeur objective » ; « Dieu, obligation et mensonge divin » ; « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » ; « Obligation et pouvoir ; rétribution »." },
            { titre: "Fakhr al-Dīn al-Rāzī", t: "« Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » ; « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa » ; « Rāzī contre le réalisme muʿtazilite et éthique divine » ; « Rāzī conventionnaliste : convention, ordre et pouvoir » ; « Rāzī perfectionniste : vertu, perfection et prophétie » ; « Rāzī : plaisir, douleur et pessimisme »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La philosophie morale pose les questions du bien, du devoir et de la vie bonne, et distingue trois champs.",
            "Éthique et morale : convention de vocabulaire, non distinction naturelle.",
            "Ses limites : elle ne prêche ni ne juge ; ses pouvoirs : clarifier, outiller, éclairer.",
            "La critique du moralisme et de la morale (Nietzsche, Bonhoeffer) enrichit la réflexion plutôt qu'elle ne l'abolit.",
          ],
        },
      ],
    },
  ],
  exercices: [
    vf("e1", 1, ["necessite"], "Pour que la morale soit nécessaire, il faut que toutes les actions soient morales.", false, "L'argument conclut que la morale est incontournable, non que toute action est morale : il reste des actions indifférentes."),
    qcm("e2", 1, ["mots"], "D'où vient le mot « morale » ?", [
      o("Du grec êthos.", "Éthique vient du grec êthos ; « morale » vient du latin."),
      o("Du latin moralis, formé sur mos, moris (les mœurs).", "Cicéron l'a forgé pour traduire le grec, d'après mos.", true),
      o("De l'allemand Sittlichkeit.", "Sittlichkeit est un mot de Hegel, postérieur de beaucoup, et non l'origine du mot français."),
      o("De l'arabe akhlāq.", "L'arabe akhlāq est un autre mot, sans lien d'origine avec le français."),
    ]),
    qcm("e3", 1, ["champs"], "Dans quel champ range-t-on la question « Qu'est-ce que signifie bon ? »", [
      o("Éthique normative.", "L'éthique normative dit ce qu'il faut faire, non le sens de « bon »."),
      o("Éthique appliquée.", "L'éthique appliquée traite d'un domaine particulier (médecine, affaires)."),
      o("Métaéthique.", "C'est une question de second ordre sur le sens d'un concept moral.", true),
      o("Logique déontique.", "La logique déontique est un cadre formel, et non un champ de l'éthique."),
    ]),
    vf("e4", 1, ["ecueils"], "Le « tout-éthique » désigne l'inflation du mot éthique, employé partout au point de perdre son tranchant.", true, "C'est le deuxième écueil du discours contemporain, à côté du moralisme."),
    qcm("e5", 1, ["sources"], "À quelle source du savoir moral rattache-t-on le sentimentalisme de Hume ?", [
      o("La coutume.", "La coutume mène au relativisme culturel."),
      o("La révélation.", "La révélation mène aux morales révélées."),
      o("Les passions et les sentiments.", "Hume lie le bien à l'approbation et à la sympathie.", true),
      o("La raison.", "La raison est la source du rationalisme (kantisme)."),
    ]),
    vf("e6", 1, ["limites"], "Pour Schopenhauer, fonder la morale est facile et la prêcher difficile.", false, "C'est l'inverse : prêcher est facile, fonder est difficile."),
    qcm("e7", 1, ["immoralisme"], "Un nourrisson qui crie est-il immoral, amoral ou antimoral ?", [
      o("Immoral.", "Immoral : ce qui contredit la morale reconnue ; le nourrisson n'est pas dans ce cas."),
      o("Amoral.", "Il est étranger à toute morale, comme la nature ou l'animal.", true),
      o("Antimoral.", "Antimoral : qui rejette la morale ; le nourrisson n'a aucun projet."),
      o("Immoraliste.", "Immoraliste désigne un auteur comme Nietzsche."),
    ]),
    qcm("e8", 1, ["lexique"], "Que désigne la prodition ?", [
      o("L'abus de pouvoir.", "C'est plutôt la prépotence."),
      o("La trahison par livraison de secrets à l'ennemi.", "Latin proditio ; son contraire est la probité.", true),
      o("Le goût du commandement.", "C'est la philarchie."),
      o("L'excellence indépassable.", "C'est la précellence."),
    ]),
    qcm("e9", 2, ["action"], "Quelle question appartient à Kant ?", [
      o("Comment faut-il vivre ?", "Question de Platon."),
      o("Que dois-je faire ?", "Deuxième question de la Critique de la raison pure.", true),
      o("Comment voudrais-je mener ma vie ?", "Formule que le cours met du côté de Ricœur."),
      o("Qu'est-ce que l'être ?", "Question de l'ontologie, que Lévinas dit seconde par rapport à l'éthique."),
    ]),
    vf("e10", 2, ["figures"], "Dans la Philosophie du droit de Hegel, la Sittlichkeit est une forme plus élevée que la Moralität.", true, "Hegel place la vie éthique objective après la moralité subjective, comme une forme supérieure."),
    qcm("e11", 2, ["methodes"], "Quelle maxime de la morale par provision est illustrée par le voyageur égaré en forêt qui marche droit ?", [
      o("Obéir aux lois et coutumes du pays.", "C'est la première maxime."),
      o("Être ferme et résolu dans ses actions.", "Le voyageur marche droit dans une direction choisie, même par hasard.", true),
      o("Se vaincre plutôt que la fortune.", "C'est la troisième."),
      o("Cultiver sa raison.", "C'est la conclusion."),
    ]),
    qcm("e12", 2, ["objections"], "« Il suffit d'avoir bon cœur » relève de quelle objection à la philosophie morale ?", [
      o("L'action ne souffre pas de délai.", "Cette objection invoque l'urgence de l'action."),
      o("La morale est action, non discours.", "Cette objection invoque l'hypocrisie du moraliste."),
      o("La morale est simple.", "Cœur simple, pas besoin de savoir : Rousseau, Émile, IV.", true),
      o("Les concepts sont trop minces.", "C'est la critique de Williams, d'une autre nature."),
    ]),
    qcm("e13", 2, ["moralisateurs"], "La Rochefoucauld est…", [
      o("un moraliste.", "Il observe et décrit les mœurs.", true),
      o("un moralisateur.", "Il ne donne pas de leçons : il décrit."),
      o("une belle âme.", "La belle âme refuse de se salir les mains ; la notion ne le concerne pas."),
      o("un immoraliste au sens de Nietzsche.", "Nietzsche est le type de l'immoraliste ; La Rochefoucauld est antérieur et décrit."),
    ]),
    qcm("e14", 2, ["gyges"], "Que soutient Glaucon avec l'anneau de Gygès ?", [
      o("Que la justice est un bien pour l'âme.", "C'est la réponse de Socrate."),
      o("Que la justice n'est recherchée que par crainte des sanctions et de l'opinion.", "Thèse conventionnaliste, voisine de celle de Thrasymaque.", true),
      o("Que l'on ne juge un homme qu'à sa mort.", "Thème de Solon et de Sophocle."),
      o("Que Dieu voit tout.", "C'est une réponse religieuse à Glaucon, non son argument."),
    ]),
    vf("e15", 2, ["lexique"], "En droit romain, l'actio in personam est l'action dirigée contre une chose.", false, "C'est l'actio in rem ; l'actio in personam est fondée sur une obligation contre une personne déterminée."),
    qcm("e16", 2, ["bilan"], "Selon Ogien, à quoi sert la philosophie morale ?", [
      o("À fonder la morale en dernière instance.", "Il juge cette fondation non nécessaire."),
      o("À améliorer nos croyances morales par la critique.", "Elle élimine les plus absurdes et chargées de préjugés.", true),
      o("À remplacer la religion.", "Aucune thèse de cet ordre."),
      o("À prêcher la vertu.", "Ce n'est pas son office, selon la modestie du philosophe."),
    ]),
    qcm("e37", 2, ["action"], "Qui dit « Ne discute plus de ce que doit être l'homme de bien : sois-le » ?", [
      o("Marc Aurèle.", "Pensées, X, 16.", true),
      o("Kierkegaard.", "Il dit qu'on peut toujours tomber plus bas."),
      o("Sartre.", "Il dit que l'homme se fait."),
      o("Hegel.", "Il dit que la conscience morale effective est agissante."),
    ]),
    vf("e38", 2, ["ecueils"], "Moralisme et tout-éthique sont deux travers opposés : l'un juge trop, l'autre dilue le mot éthique.", true, "Le discours contemporain oscille entre les deux."),
    qcm("e17", 3, ["figures"], "Pour Spinoza, qui définit le bien : le désir ou un bien objectif ?", [
      o("Le désir : nous jugeons bon ce que nous désirons.", "Éthique, III, 9, scolie.", true),
      o("Un bien objectif transcendant.", "C'est précisément ce que Spinoza refuse."),
      o("Le commandement de Dieu.", "Spinoza récuse la morale comme jugement de Dieu (Deleuze)."),
      o("La majorité.", "Aucune thèse de cet ordre."),
    ]),
    nb("e18", 3, ["necessite"], "Combien de prémisses compte l'argument sur la nécessité de la morale étudié dans ce chapitre ?", 3, "Aucune société n'est indifférente ; tout humain évalue ; feindre l'indifférence est se mentir : trois prémisses."),
    qcm("e19", 3, ["mots"], "Que dit Aristote du rapport entre êthos et éthos ?", [
      o("Ils n'ont aucun rapport.", "Aristote les rapproche."),
      o("La vertu morale résulte de l'habitude, et son nom vient d'êthos par une légère modification.", "Éthique à Nicomaque, II, 1.", true),
      o("Éthos vient du latin.", "Les deux mots sont grecs."),
      o("Êthos signifie seulement coutume.", "C'est éthos (epsilon bref) ; êthos signifie séjour, caractère."),
    ]),
    qcm("e20", 3, ["limites"], "Selon Hegel, la philosophie doit se garder de…", [
      o("vouloir être édifiante.", "Préface de la Phénoménologie de l'esprit (1807).", true),
      o("parler de morale.", "Il ne l'interdit pas."),
      o("critiquer la religion.", "Pas ce passage."),
      o("fonder le droit.", "Il écrit lui-même les Principes de la philosophie du droit."),
    ]),
    vf("e21", 3, ["methodes"], "Dans l'équilibre réfléchi, on révise le principe ou le jugement sur le cas jusqu'à cohérence.", true, "C'est la méthode : ajuster principes et intuitions mutuellement."),
    qcm("e22", 3, ["objections"], "Quelle classification est juste selon Williams ?", [
      o("Courage et lâcheté : épais ; devoir et bien : minces.", "Les premiers décrivent une manière d'agir en l'évaluant.", true),
      o("Courage et devoir : épais ; lâcheté et bien : minces.", "Devoir est mince."),
      o("Tous sont minces.", "Courage et lâcheté sont descriptifs et évaluatifs."),
      o("Tous sont épais.", "Devoir et bien n'évaluent que de façon générale."),
    ]),
    qcm("e23", 3, ["moralisateurs"], "Quel principe logique l'argument d'Alain sur la misère met-il en jeu ?", [
      o("Le tiers exclu.", "Aucun rapport."),
      o("Devoir implique pouvoir.", "Si l'agent ne peut pas choisir, il n'est pas tenu.", true),
      o("La loi de Hume sur l'être et le devoir.", "Pas en cause."),
      o("La règle d'or.", "Pas en cause."),
    ]),
    qcm("e24", 3, ["champs"], "Parmi les quatre familles de modalités de von Wright, où range-t-on permis, obligatoire, interdit ?", [
      o("Aléthiques.", "Possible, nécessaire, impossible."),
      o("Épistémiques.", "Savoir, croire."),
      o("Existentielles.", "Il existe, pour tout."),
      o("Déontiques.", "Ce sont les modalités du devoir.", true),
    ]),
    vf("e25", 3, ["immoralisme"], "Nietzsche forge le mot « moraline » pour désigner l'élément toxique de la morale dominante.", true, "Métaphore chimique ; il loue la virtù exempte de moraline."),
    qcm("e26", 4, ["gyges"], "Qu'apporte la réponse « l'anneau ne cache rien à Dieu » au défi de Glaucon ?", [
      o("Elle réfute à elle seule que la justice est désirable pour elle-même.", "Elle ne le fait pas : elle écarte l'impunité."),
      o("Elle conteste la prémisse d'impunité, mais ne dit pas seule si la justice est désirable pour elle-même.", "Le défi de Glaucon demande aussi de montrer la valeur propre de la justice.", true),
      o("Elle est identique à la réponse de Kant.", "Kant invoque le motif du devoir, non la vigilance divine."),
      o("Elle prouve que Dieu existe.", "Elle suppose la croyance, elle ne la prouve pas."),
    ]),
    qcm("e28", 4, ["responsabilite"], "« Préférer un compromis fécond à un principe stérile » relève de…", [
      o("l'éthique de la conviction.", "Elle s'en tient aux principes."),
      o("l'éthique de la responsabilité.", "Chez Bonhoeffer, accepter le risque de l'action.", true),
      o("la belle âme.", "La belle âme préserve sa pureté."),
      o("l'amoralité.", "Ce n'est pas un rejet de la morale."),
    ]),
    qcm("e29", 4, ["lexique"], "Quelle correction fait-on sur « philarque » ?", [
      o("Le mot vient du grec phylarchos, chef de tribu : racine différente de philarchie, formée sur philos.", "L'auteur assimile deux mots de racines distinctes.", true),
      o("Il vient du latin philarcus.", "Le mot latin est inventé."),
      o("Il désigne le trahisseur.", "C'est le proditeur."),
      o("Il désigne un philosophe.", "Non."),
    ]),
    qcm("e30", 4, ["lexique"], "L'empathie traduit quel mot allemand, et par qui en anglais ?", [
      o("Einfühlung ; Titchener (1909).", "Vischer (1873) puis Lipps l'emploient ; Titchener la traduit empathy.", true),
      o("Mitleid ; Hume.", "Hume parle de sympathie."),
      o("Sehnsucht ; Smith.", "Sehnsucht est le désir nostalgique."),
      o("Geworfenheit ; Heidegger.", "Geworfenheit est l'être-jeté."),
    ]),
    qcm("e31", 4, ["responsabilite"], "Quelle thèse Le Senne ne reprend-il pas ?", [
      o("Le mal est à combattre.", "C'est sa thèse."),
      o("Le courage est l'âme de la morale.", "C'est sa thèse."),
      o("Le mal est la privation d'un bien (Augustin).", "Il refuse la théodicée explicative.", true),
      o("L'optimisme doit être volontaire.", "C'est sa thèse."),
    ]),
    nb("e32", 4, ["bilan"], "En quelle année a paru l'article de Stocker sur la « schizophrénie » des théories éthiques modernes (la source en donne une autre) ?", 1976, "Journal of Philosophy, 1976 ; la date 1967 de la source est une erreur."),
    qcm("e36", 4, ["sources"], "Associe la source au courant : la révélation religieuse mène à…", [
      o("la morale révélée et au volontarisme divin.", "Le bien est ce que Dieu commande.", true),
      o("le kantisme.", "C'est la raison."),
      o("le sentimentalisme.", "Ce sont les passions."),
      o("le relativisme culturel.", "C'est la coutume."),
    ]),
    qcm("e39", 4, ["responsabilite"], "Dans l'argument « le mal éduque les êtres, donc il est justifiable », quelle prémisse cachée faut-il ?", [
      o("La fin justifie les moyens.", "Elle fait passer de « utile » à « justifiable ».", true),
      o("Devoir implique pouvoir.", "Sans rapport."),
      o("Dieu n'existe pas.", "Non."),
      o("Le mal est une privation.", "Autre thèse (Augustin)."),
    ]),
    qcm("e27", 5, ["immoralisme"], "Quelle objection vise la cohérence de la phrase « les faibles doivent périr » ?", [
      o("Elle suppose une norme implicite, donc contredit la critique de toute norme.", "Un « doit » est une norme.", true),
      o("Elle est vraie parce que créée par les hommes.", "Créer une valeur ne la rend pas incontestable."),
      o("Elle prouve que la pitié est bonne.", "Non-sens."),
      o("Elle est descriptive.", "Elle est prescriptive."),
    ]),
    qcm("e33", 5, ["figures"], "Quelle triple correspondance établit Ricœur ?", [
      o("Vie bonne : loi universelle ; sollicitude : respect de la personne ; justice : principes de justice distributive.", "Souhait, autonomie ; humanité comme fin ; Rawls.", true),
      o("Vie bonne : justice ; sollicitude : loi ; justice : respect.", "Les couples sont mal appariés."),
      o("Vie bonne : impératif hypothétique ; sollicitude : désir ; justice : coutume.", "Contresens."),
      o("Aucune correspondance.", "Il en établit une."),
    ]),
    qcm("e34", 5, ["methodes"], "Qu'est-ce qui ne relève pas de l'équilibre réfléchi face au meurtrier qui demande où se cache l'ami ?", [
      o("Maintenir le principe absolu et en assumer la conséquence.", "Choix cohérent."),
      o("Reformuler le principe avec une exception.", "Choix cohérent."),
      o("Maintenir le principe en refusant d'examiner le cas.", "Sans épreuve par le cas, il n'y a pas d'équilibre réfléchi.", true),
      o("Réviser le jugement sur le cas.", "Choix cohérent."),
    ]),
    qcm("e35", 5, ["figures"], "Quelle thèse est la cible de l'objection à l'éthique de Spinoza ?", [
      o("Le conatus, qui ferme le réel sur la nature.", "La morale exige parfois la suspension du droit à persévérer.", true),
      o("L'existence de Dieu.", "Ce n'est pas l'objection."),
      o("La notion de joie.", "Non."),
      o("Le plan de l'Éthique.", "Non."),
    ]),
  ],
};
