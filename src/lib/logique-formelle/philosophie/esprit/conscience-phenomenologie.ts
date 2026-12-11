import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const consciencePhenomenologie: Chapitre = {
  id: "conscience-phenomenologie",
  titre: "Conscience, qualia et phénoménologie",
  resume:
    "Le problème de la conscience : sens du mot, qualia et fossé explicatif, chauve-souris de Nagel, Mary de Jackson, spectre inversé et zombies, problème difficile de Chalmers, dépassement des qualia chez Dennett, phénoménologie (Husserl, Merleau-Ponty, Henry), temps vécu, neurophénoménologie et énaction, sensibilité, corps propre et vocabulaire.",
  notions: [
    { id: "sens-conscience", nom: "Les sens du mot conscience et la conscience de soi" },
    { id: "qualia", nom: "Qualia : l'aspect qualitatif de l'expérience" },
    { id: "fosse", nom: "Subjectivité et fossé explicatif (Levine)" },
    { id: "nagel", nom: "Nagel : ce que cela fait d'être une chauve-souris" },
    { id: "mary", nom: "Jackson : l'argument de la connaissance (Mary) et ses réponses" },
    { id: "zombies", nom: "Spectre inversé et zombies philosophiques" },
    { id: "probleme-difficile", nom: "Le problème difficile de Chalmers et les réponses" },
    { id: "dennett", nom: "Dennett : dépassement des qualia, théâtre cartésien, brouillons multiples" },
    { id: "phenomenologie", nom: "Phénoménologie : Husserl, intentionnalité, épochè" },
    { id: "corps-propre", nom: "Corps objet et corps vécu : Merleau-Ponty, Henry" },
    { id: "temps-vecu", nom: "Temps vécu : présent apparent, rétention et protention" },
    { id: "enaction", nom: "Neurophénoménologie et énaction" },
    { id: "sensibilite", nom: "Sensibilité : extéroception, intéroception, proprioception, esthésie" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "quest-ce-que-la-conscience",
      titre: "Qu'est-ce que la conscience ?",
      blocs: [
        {
          b: "p",
          t: "La conscience est à la fois le fait le plus familier et le plus déroutant de la philosophie de l'esprit. Chaque matin tu passes de l'inconscience du sommeil profond à la veille, et tout ce que tu sais du monde, de ton corps et de toi-même te vient *dans* cette conscience. Pourtant, on ne s'accorde ni sur sa définition, ni sur son explication. Ce chapitre suit la question de sa formulation la plus simple (qu'est-ce que cela fait d'être conscient ?) jusqu'aux réponses de la phénoménologie et de l'énaction. L'introduction du domaine a posé le vocabulaire général et la tension entre point de vue de première et de troisième personne ; la critique fonctionnaliste par les qualia absents et inversés a été exposée au chapitre « Identité, fonctionnalisme et causalité mentale ». On les rappelle ici seulement pour avancer.",
        },
        { b: "h", t: "Les mots de la conscience" },
        {
          b: "def",
          titre: "conscience (étymologie et trois sens)",
          t: [
            "Le mot français vient du latin *conscientia*, formé de *cum* (avec) et *scire* (savoir) : un savoir partagé, d'abord avec d'autres, puis avec soi-même, d'où l'idée d'un témoin intérieur de nos actes. On distingue au moins trois sens, qu'il faut garder séparés.",
            "La **conscience psychologique** est le fait de se rendre compte de quelque chose : prise de conscience, attention, savoir de ce qui se passe en soi ou autour de soi. La **conscience morale** est le jugement intérieur sur le bien et le mal de nos actes (elle relève de la philosophie morale). La **conscience phénoménale** est l'« effet que cela fait » d'avoir une expérience : il y a quelque chose que c'est de voir du rouge, d'avoir mal, d'entendre un violon.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Conscience d'accès", t: "Terme de Ned Block (1995). Un contenu est conscient d'accès quand il est disponible pour le raisonnement, le rapport verbal et le contrôle de l'action. Cette notion est fonctionnelle : on peut la caractériser par ce qu'elle permet de faire." },
            { titre: "Conscience phénoménale", t: "Le caractère vécu de l'expérience. Pour Block, elle ne se confond pas avec la conscience d'accès : une expérience pourrait être vécue sans être (ou avant d'être) rapportable. C'est la question que Dennett ne lui accorde pas." },
            { titre: "Conscience de second ordre", t: "La conscience d'avoir une conscience. David Rosenthal en fait la condition de la conscience d'un état : un état mental est conscient quand son sujet a une pensée d'ordre supérieur (*higher-order thought*) sur lui. Armstrong et Lycan défendent plutôt une perception interne d'ordre supérieur." },
            { titre: "Conscience de soi", t: "Se prendre soi-même pour objet de pensée (« je me vois agir ») ou, plus modestement, savoir implicitement que l'expérience est la sienne. Les deux niveaux sont distingués plus bas." },
          ],
        },
        {
          b: "rem",
          titre: "États et créatures",
          t: "On dit une *créature* consciente (elle est éveillée, sensible à son milieu) et un *état* conscient (cette douleur, cette perception). Les deux emplois sont liés mais distincts : un dormeur est non conscient en tant que créature, alors qu'un rêveur n'est pas inconscient en tous ses états. Les traductions de la tradition distinguent parfois la conscience-non-consciente du sommeil sans rêve de la conscience vigile ; ces mots sont de l'auteur d'un vocabulaire métaphysique contemporain (Jean Alphonse) et ne sont pas d'usage courant.",
        },
        { b: "h", t: "La conscience de soi : deux niveaux" },
        {
          b: "p",
          t: "Un argument ancien affirme que la conscience de soi est impossible : l'épée ne se coupe pas elle-même, l'œil ne se voit pas. Connaître supposerait deux termes distincts, un sujet et un objet ; le sujet ne peut donc être son propre objet sans se dédoubler. La conséquence est que la connaissance immédiate de soi serait impossible, et qu'on n'atteindrait soi que par réflexion, c'est-à-dire médiatement.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Connaître, c'est une relation entre un sujet et un objet distincts.",
            "Le sujet ne peut être son propre objet sans se dédoubler.",
            "Donc la connaissance immédiate de soi est impossible.",
            "Elle n'est possible que par réflexion, c'est-à-dire médiatement : on se connaît comme on connaît autre chose, à travers ses effets.",
          ],
        },
        {
          b: "p",
          t: "La réponse la plus importante distingue deux niveaux. La **conscience réflexive** prend l'expérience pour objet (« je pense à ma colère »). La **conscience pré-réflexive** n'est pas un second regard : elle est la manière même dont une expérience est vécue. Sartre (*L'Être et le Néant*, 1943) en fait un trait de toute conscience, qui est toujours « conscience (de) soi » sans poser son propre moi comme objet : quand je lis, je ne pense pas à moi, et pourtant ma lecture n'est pas inconsciente. Kant avait déjà posé que le « je pense » doit pouvoir accompagner toutes mes représentations (*Critique de la raison pure*, deuxième édition, § 16). Dans la tradition islamique, l'argument de l'« homme volant » d'Avicenne soutient au contraire qu'une âme se connaît directement, sans le secours des sens ni du corps (voir le chapitre « Âme et volonté dans la tradition islamique »).",
        },
        {
          b: "piege",
          titre: "L'ambiguïté de « se connaître »",
          t: "L'argument de l'épée joue sur deux sens. Si « se connaître » veut dire *se prendre pour objet d'observation*, il y faut en effet un dédoublement et une médiation. Si cela veut dire *être au clair sur son expérience du moment*, la présence à soi est la condition de toute expérience et n'a pas besoin d'un second sujet. Ne conclus donc pas de l'impossibilité de l'un à celle de l'autre.",
        },
        { b: "h", t: "Les états de conscience et leurs voisins" },
        {
          b: "cartes",
          items: [
            { titre: "Préconscient", t: "Terme de Freud : les contenus qui ne sont pas conscients à l'instant mais qui peuvent l'être sans effort (un numéro de téléphone que tu connais). Distinct de l'inconscient proprement dit, traité au chapitre « Inconscient, soi, affects et identité personnelle »." },
            { titre: "« Subconscient »", t: "Mot de vulgarisation, plus ancien que la psychanalyse, qu'on évite aujourd'hui : on parle d'inconscient (Freud) ou de traitement automatique (psychologie cognitive). Un ordre de grandeur souvent cité (l'ensemble des sens reçoit de l'ordre de dix millions de bits d'information par seconde, la conscience en traite quelques dizaines) est disputé ; retiens seulement que la conscience traite une infime part de l'information reçue." },
            { titre: "Supraconscience", t: "Terme de l'auteur du vocabulaire cité : un état dépassant les états de conscience ordinaires, symétrique de la préconscience. Il n'a pas d'emploi établi en psychologie scientifique." },
            { titre: "Surconscience", t: "Conscience de la conscience, ou conscience qui se saisit comme manifestation de l'esprit. Elle est de même nature que la conscience de second ordre de Rosenthal, mais ne doit pas se confondre avec l'omniconscience, conscience de tout." },
          ],
        },
        {
          b: "rem",
          titre: "Une thèse minoritaire : tout est conscient ?",
          t: "Le physicien Jean Charon (1920-1998) soutenait, avec sa « théorie du complexe », que l'électron lui-même est doté d'une forme de conscience. C'est une thèse marginale, que la communauté scientifique n'a pas retenue ; la version philosophique la plus discutée de l'idée est le panpsychisme (voir plus bas, à propos du problème difficile).",
        },
        {
          b: "retenir",
          t: [
            "Conscientia : savoir avec ; trois sens à ne pas confondre (psychologique, morale, phénoménale).",
            "Block distingue conscience d'accès (fonctionnelle) et conscience phénoménale (le vécu) ; Rosenthal, la conscience d'un état par une pensée d'ordre supérieur.",
            "L'argument de l'impossibilité de se connaître joue sur « connaître » ; la conscience pré-réflexive (Sartre) lui échappe.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "subjectivite-qualia-hard-problem",
      titre: "Subjectivité, qualia et problème difficile",
      blocs: [
        {
          b: "p",
          t: "Le physicalisme explique ce que fait un système. Sait-il dire ce que cela *fait* d'être ce système ? Toute la discussion contemporaine de la conscience commence ici. On y distingue le plus souvent trois familles d'arguments, du plus faible au plus fort : l'argument épistémologique de la subjectivité, les arguments par expériences de pensée (Mary, spectre inversé, zombies) et le problème difficile.",
        },
        {
          b: "def",
          titre: "qualia",
          t: "Les **qualia** (pluriel de *quale*, du latin « de quelle sorte ») sont les propriétés qualitatives subjectives de l'expérience consciente : la rougeur du rouge, l'amertume du café, la brûlure de la douleur. C'est ce que d'autres appellent le caractère phénoménal, ou « effet que cela fait ». Le mot, popularisé par C. I. Lewis (*Mind and the World Order*, 1929), est devenu central dans les années 1970-1980. Qu'il y en ait au sens fort (propriétés intrinsèques, privées, ineffables) est précisément ce que Dennett conteste, plus bas.",
        },
        { b: "h", t: "Le fossé explicatif (Levine)" },
        {
          b: "def",
          titre: "fossé explicatif",
          t: "Le **fossé explicatif** (*explanatory gap*) est le terme par lequel Joseph Levine (« Materialism and Qualia: The Explanatory Gap », *Pacific Philosophical Quarterly*, 1983) désigne ce qui manque aux théories physicalistes : même si la douleur *est* l'activation de certaines fibres, cette identité ne nous fait pas comprendre pourquoi la douleur fait mal *comme cela*. On sait que l'eau est H₂O et on comprend pourquoi H₂O a les propriétés de l'eau (fluidité, ébullition), car on déduit les propriétés macroscopiques de la structure moléculaire. Rien de tel pour la douleur.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "« La douleur est l'activation des fibres C » ne nous fait pas comprendre pourquoi la douleur fait mal comme elle fait.",
            "Comprendre une identité scientifique, c'est pouvoir déduire les propriétés de ce qui est identifié du côté physique.",
            "On ne peut pas déduire le qualitatif du physique.",
          ],
        },
        {
          b: "p",
          t: "Conclusion de Levine : il reste un fossé explicatif. Il importe de voir sa modestie : le fossé est d'abord **épistémologique** (un défaut de compréhension), non **ontologique** (une différence entre deux réalités). Levine ne dit pas que la douleur n'est pas un processus cérébral ; il dit que notre manière de le penser ne nous permet pas de le comprendre. Un physicaliste peut accepter le fossé et le tenir pour provisoire ou pour une particularité de nos concepts (physicalisme a posteriori). C'est à Nagel et à Jackson qu'on attribue des arguments plus ambitieux, qui tirent de l'écart une conclusion métaphysique.",
        },
        {
          b: "rem",
          titre: "Le renversement de Kripke",
          t: "L'argument de Kripke contre l'identité (voir le chapitre « Identité, fonctionnalisme et causalité mentale ») avait déjà exploité l'écart entre le concept de douleur et celui d'un processus cérébral. Le fossé explicatif est sa version épistémique : la douleur *ressemble* à autre chose qu'à un processus cérébral, même si elle l'est peut-être.",
        },
        { b: "h", t: "Mary la scientifique (Jackson)" },
        {
          b: "histoire",
          titre: "Frank Jackson, « Epiphenomenal Qualia » (1982) et « What Mary Didn't Know » (1986)",
          t: "Jackson imagine Mary, une neurophysiologiste brillante qui connaît tout de la vision des couleurs (la physique de la lumière, les cônes, les voies nerveuses, le langage) mais qui a toujours vécu dans une pièce en noir et blanc. Le jour où elle en sort et voit une tomate, apprend-elle quelque chose ? Jackson répond que oui : elle apprend ce que c'est que voir du rouge. Un autre exemple de 1982 : Fred, qui discerne deux sortes de rouge là où les autres n'en voient qu'une.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Avant sa sortie, Mary connaît tous les faits physiques sur la vision des couleurs.",
            "En voyant du rouge, Mary apprend un fait nouveau (ce que cela fait de voir du rouge).",
            "Donc il existe des faits qui ne sont pas des faits physiques.",
            "Donc le physicalisme est faux.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Mary n'apprend aucun fait (Lewis, Nemirow)", t: "David Lewis (« What Experience Teaches », 1988) et Laurence Nemirow : Mary acquiert une *aptitude* (imaginer, reconnaître, se rappeler le rouge), non un savoir-que. C'est l'hypothèse de l'aptitude, qui distingue savoir-comment et savoir-que." },
            { titre: "Familiarité (Conee)", t: "Earl Conee : Mary acquiert une *connaissance directe* (acquaintance) d'un fait qu'elle connaissait déjà de façon descriptive. Le même fait physique est donc connu de deux manières." },
            { titre: "Concepts phénoménaux (Loar, Papineau)", t: "Mary acquiert un nouveau *concept* du fait, non un nouveau fait. Le rouge vu est la même propriété que celle que décrit la science ; ce qui est neuf est la manière de la penser. C'est la réponse la plus discutée aujourd'hui du physicalisme a posteriori." },
            { titre: "Dennett (1991)", t: "On a mal imaginé le cas : si Mary savait *vraiment* tout, elle pourrait déduire ce que cela fait. Dennett donne l'exemple d'un malicieux qui remplace la banane jaune par une bleue : Mary, qui sait tout de la vision, ne s'y laisserait pas prendre." },
          ],
        },
        {
          b: "rem",
          titre: "Le revirement de Jackson",
          t: "Jackson a lui-même abandonné la conclusion de son argument : dès la fin des années 1990, puis dans *Mind and Illusion* (2003), il admet que l'expérience s'explique de façon physicaliste, en soutenant que les faits qu'apprend Mary sont physiques mais représentés autrement. L'argument demeure un classique de la discipline, parce qu'on y voit à quoi tient la position physicaliste.",
        },
        { b: "h", t: "Spectre inversé et zombies" },
        {
          b: "p",
          t: "Deux autres expériences de pensée visent la même cible. Le **spectre inversé** a déjà été présenté (Locke, voir « Identité, fonctionnalisme et causalité mentale ») ; on y ajoute ici Sydney Shoemaker (« The Inverted Spectrum », *Journal of Philosophy*, 1982), qui en fait une objection de principe au fonctionnalisme : si l'inversion est possible, et si le rôle fonctionnel de deux expériences est le même, l'expérience n'est pas son rôle. Une objection est celle de C. L. Hardin (*Color for Philosophers*, 1988) : l'espace des couleurs n'est pas symétrique (le jaune est une couleur plus claire, il y a plusieurs teintes de rouge sans vert, etc.), de sorte qu'une inversion parfaite est peut-être impossible. Les partisans répliquent que l'on peut inverser seulement une paire de teintes proches, ou penser l'inversion plus modeste.",
        },
        {
          b: "def",
          titre: "zombie philosophique",
          t: "Un **zombie philosophique** est un être physiquement identique à toi en tous points (mêmes neurones, même comportement, mêmes paroles, y compris les protestations de conscience) mais dépourvu de toute expérience : « il n'y a personne à l'intérieur ». Ce n'est pas le mort-vivant du cinéma : il est parfaitement ordinaire pour un observateur extérieur. Robert Kirk (1974) l'avait introduit contre les matérialistes ; David Chalmers (*The Conscious Mind*, 1996) en a fait un argument central.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un monde physiquement identique au nôtre mais sans conscience (monde de zombies) est concevable.",
            "Ce qui est concevable est métaphysiquement possible.",
            "Donc un tel monde est possible.",
            "Si le physicalisme était vrai, un tel monde serait impossible : fixer les faits physiques fixerait tous les faits.",
            "Donc le physicalisme est faux.",
          ],
        },
        {
          b: "p",
          t: "Les critiques portent sur la deuxième prémisse. Les physicalistes de type B (Block et Stalnaker, Hill et McLaughlin, Papineau) concèdent la concevabilité mais nient que le concevable soit possible : on peut concevoir, sans contradiction apparente, que l'eau ne soit pas H₂O, et pourtant l'eau *est* H₂O (Kripke). Chalmers répond que le cas de l'eau tient à ce qu'on peut séparer la manière dont l'eau nous apparaît de sa nature, alors que, pour la conscience, apparence et réalité coïncident (la douleur *est* ce qu'elle semble être). Dennett rejette la concevabilité même : le zombie, dit-il, est un « sentiment confus » qui s'évanouit quand on se représente vraiment un être qui parle de ses qualia, y réagit, et n'a rien.",
        },
        {
          b: "piege",
          titre: "Zombie, qualia absents, spectre inversé",
          t: "Trois cas à ne pas confondre. Le *spectre inversé* : l'expérience a un autre contenu, mais il y a expérience. Les *qualia absents* : un système au même rôle fonctionnel sans expérience. Le *zombie* : un système identique au niveau *physique* (donc aussi fonctionnel) sans expérience ; c'est une exigence plus forte, qui vise le physicalisme et non seulement le fonctionnalisme.",
        },
        { b: "h", t: "Le problème difficile" },
        {
          b: "def",
          titre: "problème difficile",
          t: "David Chalmers (« Facing up to the Problem of Consciousness », *Journal of Consciousness Studies*, 1995 ; *The Conscious Mind*, 1996) oppose deux ensembles de questions. Les **problèmes faciles** concernent la discrimination, l'attention, l'intégration d'information, le rapport verbal, la distinction entre veille et sommeil : on peut les attaquer en cherchant un *mécanisme* (« facile » ne veut pas dire simple, mais « de la bonne forme »). Le **problème difficile** (*hard problem*) est celui de savoir *pourquoi* tous ces processus s'accompagnent d'une expérience : pourquoi y a-t-il un effet que cela fait ?",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute explication physique rend compte de structure et de fonction.",
            "L'expérience n'est pas seulement structure et fonction (il reste la question de l'effet que cela fait).",
            "Donc aucune explication physique ne l'épuise.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Illusionnisme", t: "Nier le problème : l'impression d'avoir des qualia est une illusion d'introspection (Dennett ; Keith Frankish, 2016). Le problème devient celui de l'illusion, à expliquer par les mécanismes." },
            { titre: "Physicalisme a posteriori", t: "Le fossé est dans nos concepts, non dans le monde ; l'identité de l'expérience et du cérébral est un fait empirique comme celui de l'eau et de H₂O (Papineau, Loar)." },
            { titre: "Panpsychisme", t: "L'expérience est une propriété fondamentale de la matière, présente sous forme élémentaire partout : le fossé disparaît parce que le physique n'est plus étranger au mental. Les objections portent sur le problème de la combinaison de micro-expériences en une expérience unifiée." },
            { titre: "Dualisme de propriétés", t: "L'expérience est une propriété irréductible, liée aux processus physiques par des lois fondamentales supplémentaires. Chalmers l'adopte, sous une forme naturaliste qu'il distingue du dualisme de substances." },
            { titre: "Mystérianisme (McGinn)", t: "Colin McGinn (« Can We Solve the Mind-Body Problem? », *Mind*, 1989 ; *The Problem of Consciousness*, 1991) soutient que l'explication existe mais que notre esprit est cognitivement clos à son égard." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Trois critiques du réductionnisme physicaliste", t: "(a) Il ignore la première personne et la subjectivité. (b) Il change sans le dire le concept de matière : défini par la physique actuelle, le physicalisme est probablement faux, défini par la physique future, il est vide (dilemme de Hempel). (c) Il généralise le postulat représentationnel, c'est-à-dire l'idée que connaître est se représenter un monde donné d'avance. Les sections suivantes en développent la première et la troisième." },
            { titre: "Corrélats neuronaux", t: "Francis Crick et Christof Koch (« Towards a Neurobiological Theory of Consciousness », 1990) cherchent les corrélats neuronaux de la conscience. Cette approche, traitée au chapitre « Neurosciences cognitives et alternatives au cognitivisme », est compatible avec le problème difficile : trouver ce qui corrèle avec l'expérience n'explique pas pourquoi il y a expérience." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le problème difficile ne démontre pas l'existence d'une âme immatérielle : il montre l'insuffisance des explications physiques actuelles, ce qui est moins. Appuyer une thèse sur ce que la science n'explique pas expose à reculer à chaque progrès (le risque noté à l'introduction, avec l'argument du « Dieu des lacunes »). La tradition islamique n'argumente pas ainsi : Avicenne et Rāzī défendent la réalité de l'âme par des arguments d'analyse (l'homme volant, la réalité désignée par « moi ») et non par une lacune de la science. Le Coran lui-même laisse une part au mystère sur la nature de l'Esprit (*rūḥ*) : le verset qui le dit, et les discussions des exégètes sur ce que ce mot désigne, sont dans « Âme, corps et dualisme » ; ne tire de ce verset aucune thèse sur la conscience.",
        },
        {
          b: "retenir",
          t: [
            "Qualia : caractère qualitatif de l'expérience ; fossé explicatif (Levine, 1983) : épistémologique avant d'être ontologique.",
            "Mary (Jackson) : les faits physiques ne disent pas tout ? Réponses : aptitude (Lewis), familiarité (Conee), concepts phénoménaux (Loar, Papineau), cas mal imaginé (Dennett). Jackson lui-même a changé d'avis.",
            "Zombies (Chalmers) : concevable, donc possible, donc le physicalisme est faux. La faille discutée : de la concevabilité à la possibilité.",
            "Problème difficile : problèmes faciles (mécanismes) contre pourquoi il y a de l'expérience. Réponses : illusionnisme, physicalisme a posteriori, panpsychisme, dualisme de propriétés, mystérianisme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "nagel-chauve-souris",
      titre: "Nagel et la chauve-souris",
      blocs: [
        {
          b: "histoire",
          titre: "Thomas Nagel, « What Is It Like to Be a Bat? » (1974)",
          t: "Paru dans la *Philosophical Review* en 1974, repris dans *Mortal Questions* (1979 ; traduit sous le titre *Questions mortelles*, PUF, 1983), l'article de Thomas Nagel est devenu la formulation de référence du problème de la conscience. Nagel y prend pour exemple la chauve-souris, mammifère dont le sens principal, l'écholocation, nous est radicalement étranger. Nous pouvons savoir beaucoup de choses sur elle, jamais ce que cela fait d'être elle.",
        },
        {
          b: "def",
          titre: "caractère subjectif de l'expérience",
          t: "Pour Nagel, un organisme a des états mentaux conscients si et seulement si *il y a quelque chose que cela fait d'être cet organisme*, quelque chose *pour* lui. Ce caractère est **subjectif** : il n'est accessible pleinement que depuis le point de vue de l'espèce qui a l'expérience.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un organisme est conscient si et seulement s'il y a quelque chose que cela fait d'être cet organisme.",
            "Les faits phénoménaux (ce que cela fait) ne sont pleinement accessibles que depuis le point de vue de l'espèce qui les vit.",
            "Une description physique objective fait abstraction de tout point de vue particulier.",
            "Donc une description physique laisse échapper le caractère subjectif de l'expérience.",
          ],
        },
        {
          b: "p",
          t: "Nagel prend soin de limiter sa conclusion. Il ne dit pas que le physicalisme est faux ; il dit que nous ne possédons pas aujourd'hui le *concept* qui permettrait de le comprendre. Le physicalisme est, selon lui, « une position que nous ne pouvons pas comprendre, parce que nous n'avons aucune idée de la manière dont il pourrait être vrai ». Cette position est proche du fossé explicatif de Levine (même modestie épistémique). Il en tire une exigence de méthode : élaborer une *phénoménologie objective*, un vocabulaire permettant de décrire les expériences sans passer par l'imagination, à l'usage même de ceux qui ne les ont pas. Dans *Le point de vue de nulle part* (*The View from Nowhere*, 1986), il développe l'opposition entre le point de vue objectif et la subjectivité, qui forme la première des quatre tensions présentées dans l'introduction.",
        },
        { b: "h", t: "Objections et réponses" },
        {
          b: "cartes",
          items: [
            { titre: "Confusion de deux savoirs", t: "Lewis et Nemirow : ce qui manque est un savoir-faire (imaginer, reconnaître), non un savoir-que. Il n'y a donc pas de fait que la science omettrait. Réponse de Nagel : même une aptitude à imaginer n'est pas une connaissance de ce que la chauve-souris éprouve." },
            { titre: "L'objectivité s'étend", t: "La science ne cesse de dépasser le point de vue humain (vision infrarouge, structure de l'atome). Rien n'interdit de décrire un jour objectivement l'écholocation vécue de l'intérieur. Nagel : on peut étendre l'objectivité, pas la rendre indépendante de toute perspective si ce qu'on cherche est justement une perspective." },
            { titre: "Le cas de la chauve-souris est trop étrange", t: "Un autre être humain, ou un animal plus proche, rendrait le problème moins grand. Nagel : le fond reste le même, car l'expérience d'autrui nous est toujours seulement indirectement accessible." },
            { titre: "Pensées d'ordre supérieur (Rosenthal)", t: "Si l'on caractérise la conscience par une pensée d'ordre supérieur, la chauve-souris n'est consciente que si elle a de telles pensées ; cela déplace le débat sans y répondre." },
          ],
        },
        {
          b: "rem",
          titre: "Où classer l'argument",
          t: "L'argument de la chauve-souris est un argument **épistémologique** de la subjectivité : il montre une limite de la description scientifique actuelle de l'esprit. Les arguments de Kripke, de Jackson et de Chalmers étendent cette limite à une thèse sur l'être. Le lien avec le dualisme cartésien est traité au chapitre « Âme, corps et dualisme » ; l'argument d'Avicenne sur l'homme volant, qui part de la conscience d'une âme sans corps, est plus proche d'une thèse positive sur la nature de l'âme, ce que Nagel se refuse à faire.",
        },
        {
          b: "retenir",
          t: [
            "Nagel (1974) : être conscient, c'est qu'il y ait quelque chose que cela fait d'être cet organisme.",
            "La description physique objective fait abstraction du point de vue : elle laisse échapper le subjectif.",
            "Nagel conclut à un manque de concepts, non à la fausseté du physicalisme ; il demande une phénoménologie objective.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "dennett-qualia",
      titre: "Dennett et le dépassement des qualia",
      blocs: [
        {
          b: "p",
          t: "Daniel Dennett est l'adversaire le plus déterminé de cette tradition. Il ne nie pas que nous soyons conscients : il nie que la conscience soit ce que les arguments précédents supposent. Son entreprise, qu'il appelle parfois une « théorie de la conscience sans mystère », a trois volets : une critique de la notion de qualia, une critique d'un modèle trompeur de l'esprit (le théâtre cartésien) et un modèle de remplacement (les brouillons multiples).",
        },
        { b: "h", t: "« Quining Qualia » (1988)" },
        {
          b: "p",
          t: "Dans « Quining Qualia » (1988, dans le volume dirigé par Marcel et Bisiach, *Consciousness in Contemporary Science*), Dennett soutient que le concept de quale, tel que les philosophes l'emploient, est incohérent. « Quine » est ici un verbe (*to quine* : nier avec obstination l'existence de quelque chose de prétendument évident, comme Quine l'a fait des significations). Dennett recense quatre propriétés qu'on attribue en général aux qualia.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ineffables", t: "On ne peut les communiquer ni les décrire à quelqu'un qui ne les a pas vécus." },
            { titre: "Intrinsèques", t: "Ce sont des propriétés de l'expérience qui ne relèvent ni de ses relations avec le reste (comportement, réactions, souvenirs) ni de ses effets." },
            { titre: "Privés", t: "Toute comparaison interpersonnelle de qualia est impossible, par principe." },
            { titre: "Directement saisissables", t: "Savoir qu'on a un quale, c'est l'avoir, sans erreur possible : la connaissance de l'expérience est infaillible." },
          ],
        },
        {
          b: "p",
          t: "L'idée est que ces quatre propriétés ne sont pas compatibles entre elles et que, prises ensemble, elles décrivent quelque chose qui n'existe pas. Pour le montrer, Dennett multiplie des pompes à intuition : des scénarios où nos intuitions se brisent.",
        },
        {
          b: "ex",
          titre: "Les deux goûteurs de café",
          t: "Deux goûteurs professionnels, employés par une marque de café (Chase et Sanborn, dans le récit de Dennett), ne trouvent plus le café aussi bon qu'avant. Le premier dit : « le goût a changé : ce que j'éprouve en le buvant n'est plus ce qu'il était. » Le second dit : « le goût est resté le même, mais je ne l'aime plus : c'est mon jugement qui a changé. » Y a-t-il moyen de décider entre les deux diagnostics ? Ni l'introspection ni le comportement n'y suffisent : les deux disent la même chose de leur situation. Si le quale était intrinsèque et directement saisissable, chacun devrait savoir sans erreur ; or les deux hypothèses sont indiscernables.",
        },
        {
          b: "p",
          t: "Dennett en conclut que la notion de qualia intrinsèques est mal fondée : ce qu'on prend pour des propriétés intrinsèques de l'expérience est un ensemble de dispositions à juger, à réagir et à discriminer. D'où la méthode de l'**hétérophénoménologie** (1982, développée en 1991) : on traite les rapports verbaux du sujet comme des données, sans les prendre pour des descriptions infaillibles ; on explique *pourquoi il dit* avoir des qualia, et non l'on postule des qualia. Cette position se prolonge aujourd'hui en **illusionnisme** (Dennett, Frankish).",
        },
        { b: "h", t: "Le théâtre cartésien et les brouillons multiples" },
        {
          b: "def",
          titre: "théâtre cartésien",
          t: "Dans *Consciousness Explained* (1991 ; *La conscience expliquée*, Odile Jacob, 1993), Dennett nomme **théâtre cartésien** l'idée, souvent implicite, qu'il existe un lieu du cerveau où « tout se rassemble » et où un spectateur intérieur voit le spectacle de l'expérience. Descartes cherchait ce lieu dans la glande pinéale ; les matérialistes l'ont souvent gardé sans le dire. Le modèle rival, celui des **brouillons multiples** (*multiple drafts*), est que de nombreux processus parallèles de discrimination produisent des versions de contenu, révisées en continu, dont aucune n'est « la » conscience : c'est la version sollicitée (par une question, par une action) qui devient, rétroactivement, ce qu'on a été conscient.",
        },
        {
          b: "ex",
          titre: "Orwellien ou stalinien ?",
          t: "Dennett et Marcel Kinsbourne (« Time and the Observer », *Behavioral and Brain Sciences*, 1992) examinent un phénomène : si l'on voit deux points lumineux s'allumer successivement, on voit un point se déplacer (le mouvement apparent *phi*). Dans la variante de la *couleur phi*, les deux points sont de couleurs différentes et l'on voit le point changer de couleur à mi-chemin, avant que le second ne s'allume : question posée par Nelson Goodman (*Langages de l'art*, 1968), étudiée expérimentalement par Paul Kolers (1972). Deux explications : le cerveau *invente* le trajet après coup, puis l'efface (révision « stalinienne », comme dans un procès truqué où l'on fabrique les souvenirs avant le tribunal) ; ou bien on a bien eu l'expérience de deux points, mais on la corrige dans le souvenir (révision « orwellienne », comme dans *1984* où l'on réécrit le passé). Si le théâtre cartésien existait, il y aurait une réponse ; or, disent-ils, aucune expérience ne peut départager, et la différence n'existe pas : tel est le modèle des brouillons multiples.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Block (1992, 1995)", t: "Dans « Begging the Question against Phenomenal Consciousness » (1992), Block reproche à Dennett de présupposer ce qui est en question : en expliquant seulement la conscience d'accès, il passe à côté de la conscience phénoménale." },
            { titre: "Machine virtuelle et mèmes", t: "Pour Dennett (dès 1978, dans *Brainstorms*, puis en 1991), la conscience humaine est une machine virtuelle de type sériel installée sur le matériel parallèle du cerveau par la culture. Il emprunte à Richard Dawkins (*Le gène égoïste*, 1976) le **mème**, unité de réplication culturelle, pour expliquer l'installation de cette machine ; Ray Jackendoff (*Consciousness and the Computational Mind*, 1987) défend, d'un autre point de vue, une théorie computationnelle de la conscience." },
            { titre: "Libet et le délai de la conscience", t: "Benjamin Libet (1983) a mesuré qu'un potentiel électrique de préparation du geste précède de plusieurs centaines de millisecondes la prise de conscience de l'intention d'agir. L'interprétation (la conscience n'est-elle qu'un spectateur ?) est vivement discutée ; la question de la liberté relève du chapitre « Contrainte et choix : positions et débats ottomans »." },
            { titre: "Dualistes et quantiques", t: "Karl Popper et John Eccles (*The Self and its Brain*, 1977) défendent un dualisme interactionniste (le soi conscient agit sur le cerveau). Roger Penrose estime au contraire qu'il faut changer la physique, non renoncer au matérialisme (voir les chapitres « Cognitivisme, calcul et langage de la pensée » et « Neurosciences cognitives et alternatives au cognitivisme »)." },
          ],
        },
        {
          b: "piege",
          titre: "Dennett nie-t-il la conscience ?",
          t: "Non. Il refuse une certaine description de la conscience (intrinsèque, privée, infaillible, séparable des fonctions) et soutient qu'on peut expliquer scientifiquement tout ce qu'il y a à expliquer. Ses adversaires répondent que ce qu'il y a à expliquer est justement ce qu'il écarte. Le désaccord porte donc sur ce qu'est le *datum*, non sur l'existence de la conscience.",
        },
        {
          b: "retenir",
          t: [
            "Dennett (1988) : les quatre propriétés prêtées aux qualia (ineffables, intrinsèques, privés, directement saisissables) sont incompatibles ; les goûteurs de café en montrent l'indécidabilité.",
            "Théâtre cartésien : un lieu où tout se rassemble ; Dennett lui oppose les brouillons multiples, sans différence entre révision orwellienne et stalinienne.",
            "Méthode : hétérophénoménologie. Objections : Block (la conscience phénoménale n'est pas la conscience d'accès).",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "phenomenologie-vie",
      titre: "Phénoménologie et vie",
      blocs: [
        {
          b: "p",
          t: "Face à l'écueil du problème difficile, la tradition phénoménologique propose une autre voie : au lieu d'expliquer l'expérience par autre chose, on la **décrit** telle qu'elle apparaît. Cette tradition est née en Europe continentale, loin des débats analytiques, et elle y a produit des analyses du corps, du temps et du monde vécus qui n'ont pas d'équivalent ailleurs. Les neurosciences cognitives les redécouvrent aujourd'hui.",
        },
        { b: "h", t: "Husserl : décrire l'expérience" },
        {
          b: "def",
          titre: "phénoménologie",
          t: "La **phénoménologie** est l'étude des structures de l'expérience vécue telle qu'elle apparaît à celui qui la vit. Edmund Husserl en pose les bases dans les *Recherches logiques* (1900-1901), après avoir réfuté le psychologisme (voir le chapitre « Qu'est-ce que la philosophie de l'esprit ? »), puis dans les *Idées directrices pour une phénoménologie pure* (1913). Son mot d'ordre : « retourner aux choses mêmes », c'est-à-dire décrire sans théorie préalable ce qui se donne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Intentionnalité", t: "Reprise de Brentano (*Psychologie du point de vue empirique*, 1874) : toute conscience est conscience *de* quelque chose. Husserl en fait la structure fondamentale de l'expérience : un acte de conscience vise un objet, selon un certain mode (perception, souvenir, imagination, jugement)." },
            { titre: "Épochè et réduction", t: "Mise entre parenthèses de la thèse naturelle selon laquelle le monde existe en soi. On ne nie pas le monde : on suspend le jugement sur son existence pour décrire comment il se constitue comme sens pour la conscience." },
            { titre: "Constitution", t: "Les objets, le temps, le corps d'autrui ne sont pas simplement donnés : ils se constituent dans des synthèses de la conscience, actives (je compare, je juge) ou **passives** (l'association, la fusion des données sans acte volontaire)." },
          ],
        },
        {
          b: "histoire",
          titre: "Brentano, Husserl et la psychologie",
          t: "La tradition brentanienne (Brentano, puis Husserl, Meinong, Twardowski) garde un intérêt constant pour la psychologie : c'est une psychologie *descriptive*. En revanche, la phénoménologie française (Merleau-Ponty, Sartre à ses débuts) s'est plutôt détournée de la psychologie scientifique, au profit de la métapsychologie freudienne. Husserl, lui, refusait de réduire la phénoménologie à une science naturelle : « naturaliser » la phénoménologie est l'ambition contemporaine (voir plus bas), à l'opposé de son projet initial.",
        },
        { b: "h", t: "Le corps vécu : Körper et Leib" },
        {
          b: "def",
          titre: "Körper et Leib",
          t: "L'allemand a deux mots que le français rend par « corps ». Le **Körper** est le corps-objet : la chose matérielle étendue que décrivent l'anatomie et la physique, vue de l'extérieur. Le **Leib** est le corps vécu, le corps propre : celui que j'habite, qui sent, par lequel j'agis, et qui n'est pas un objet devant moi mais le point de vue même d'où j'ai un monde. Husserl (*Idées* II, rédigées avant 1928, publiées en 1952) montre que le corps propre a un statut double, puisque je le touche comme objet et je l'éprouve comme sujet.",
        },
        {
          b: "p",
          t: "Maurice Merleau-Ponty (*Phénoménologie de la perception*, 1945) en fait le centre de sa philosophie. Le corps propre n'est pas un objet parmi d'autres mais notre manière d'être au monde : il a un *schéma corporel* qui nous permet d'agir sans représentation (je saisis mon verre sans calculer la distance). Le cas du patient Schneider, étudié par les neuropsychologues Gelb et Goldstein, lui sert à montrer que l'acte moteur concret et le geste abstrait (montrer son nez à la demande) ne reposent pas sur la même intentionnalité. La phénoménologie, dit-il, joint le subjectivisme et l'objectivisme dans sa notion de monde : ni le monde n'est un objet que nous représentons, ni nous ne le créons ; nous sommes *au* monde.",
        },
        {
          b: "p",
          t: "Cette idée vient de Heidegger (*Être et Temps*, 1927) : l'être humain (*Dasein*) n'est pas d'abord un sujet face à des objets, mais un être déjà engagé dans un monde de choses utiles, d'usages et de souci ; c'est l'**être-au-monde**. Hubert Dreyfus en a tiré, contre la conception computationnelle de l'esprit, la thèse que la compétence experte n'est pas une application de règles (voir le chapitre « Cognitivisme, calcul et langage de la pensée »).",
        },
        {
          b: "rem",
          titre: "Deux « chairs » à ne pas confondre",
          t: "Merleau-Ponty emploie la *chair* dans *Le visible et l'invisible* (posthume, 1964) pour nommer l'étoffe commune du sentant et du sensible, qui rend possible leur réversibilité. Michel Henry donne au même mot un autre sens, plus radical (voir ci-dessous). Les confondre est une faute courante.",
        },
        { b: "h", t: "Gestalt et perception" },
        {
          b: "def",
          titre: "Gestalt",
          t: "La **psychologie de la forme** (*Gestalt*, Wertheimer, Köhler, Koffka, à partir de 1912) soutient que le tout perçu précède les parties et ne s'y réduit pas. Quand tu entends une mélodie, tu n'entends pas une somme de notes. Lois de la perception : proximité (on groupe ce qui est proche), ressemblance, bonne continuité, fermeture. Merleau-Ponty en fait une pièce maîtresse contre l'empirisme associationniste de la sensation. Voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » pour la phénoménologie comme courant de la connaissance.",
        },
        { b: "h", t: "Michel Henry : la chair et la vie" },
        {
          b: "p",
          t: "Michel Henry (*L'essence de la manifestation*, 1963 ; *Philosophie et phénoménologie du corps*, 1965 ; *Incarnation. Une philosophie de la chair*, 2000) radicalise la phénoménologie. Pour lui, toute apparition dans le monde (ce qui se voit, se représente) présuppose une manifestation plus originaire : celle de la **vie** qui se sent immédiatement elle-même, sans distance ni représentation, par **auto-affection**. Le corps du monde (le Körper, mondain, matériel, vu à la troisième personne) s'oppose à la **chair** (vécue, qui s'éprouve soi-même, souffre et jouit). Henry réinterprète le cogito cartésien : le « je pense, je suis » n'est pas un acte de représentation mais l'auto-révélation de la vie en moi. D'où une philosophie de l'incarnation, qui fonde aussi une éthique de l'être incarné, vulnérable, tourné vers autrui.",
        },
        {
          b: "piege",
          titre: "L'objection de l'auteur",
          t: "On peut se demander si cette position résout le problème de la conscience ou le déplace : l'énigme de la conscience devient l'énigme de la vie qui s'éprouve. Henry ne cherche pas à expliquer cette auto-affection par autre chose, ce qui satisfait ses disciples et décourage ses adversaires.",
        },
        { b: "h", t: "Barreau : épistémologie et phénoménologie de la vie" },
        {
          b: "p",
          t: "L'épistémologue Hervé Barreau, dans la ligne de cette tradition, soutient que la vie est le fondement de nos facultés : je sens, je saisis, je pense, je veux, j'imagine *parce que je suis vivant*. La vie impose non seulement une régulation à nos organes, mais une **régularité** à nos pensées, ce qui rejoint les impressions et idées de Hume.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'esprit ne se connaît que dans ses actes (penser, vouloir).",
            "La vie est connue de façon continue, souvent en arrière-plan (par une conscience vague), parfois vivement (dans la souffrance ou l'effort).",
            "Donc la vie est plus immédiatement connue que l'esprit.",
            "Donc c'est de la vie, non de l'esprit, qu'il faut partir pour connaître.",
          ],
        },
        {
          b: "p",
          t: "C'est un retournement de la *Seconde méditation* de Descartes, dont le titre affirme que l'esprit est plus aisé à connaître que le corps. Objection naturelle : le cogito est indubitable, alors que la vie, dans le doute hyperbolique, peut être mise en doute ; Barreau répond que la vie est présupposée par l'acte même de douter. Autre thèse de Barreau : les **synthèses passives** de Husserl ont leur origine dans la vie elle-même, qui réunit ce qui l'intéresse et laisse de côté le reste. Il en tire une conception de la liberté : l'action libre dépend du consentement de la « chair » (Henry) ; la liberté n'est donc pas opposée à la matière déterminée, mais à la régulation d'un corps vivant. Cela dépasse l'opposition de la liberté de l'esprit et du déterminisme des corps matériels (voir les débats sur le jabr et l'ikhtiyār, chapitre « Contrainte et choix : positions et débats ottomans »).",
        },
        {
          b: "rem",
          titre: "La fatigue, thèse sur le corps propre",
          t: "Dans un article de la *Revue de médecine psychosomatique* (1994), la fatigue est présentée comme constitutive du corps propre : loin d'être un simple accident réactionnel, elle aurait des fonctions organisatrices, adaptatives et civilisatrices. La thèse illustre l'idée que le corps vécu n'est pas un instrument neutre : il a ses rythmes et ses limites, qui structurent l'expérience.",
        },
        {
          b: "retenir",
          t: [
            "Phénoménologie (Husserl) : décrire l'expérience telle qu'elle apparaît ; intentionnalité, épochè, constitution, synthèses passives.",
            "Körper (corps-objet) et Leib (corps vécu) ; Merleau-Ponty : corps propre, schéma corporel ; Heidegger : être-au-monde.",
            "Henry : la chair s'éprouve elle-même (auto-affection), contre le corps du monde ; Barreau : la vie fonde nos facultés.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "temps-vecu",
      titre: "Temps vécu",
      blocs: [
        {
          b: "p",
          t: "Le temps vécu n'est pas le temps de l'horloge. Entre deux instants de la physique il n'y a rien à entendre ; pourtant une mélodie s'entend. Comment la conscience saisit-elle un son qui dure, alors qu'à chaque instant la note précédente a déjà disparu ? Le temps comme objet physique et le temps logique sont traités ailleurs (« Espace et temps de Hegel à Deleuze » ; les chapitres de logique temporelle) ; ici seul compte le temps tel qu'il est éprouvé.",
        },
        {
          b: "def",
          titre: "présent apparent (specious present)",
          t: "Le **présent apparent** (*specious present*) est l'idée que le présent vécu n'est pas un instant sans durée, mais une courte durée, de l'ordre de quelques secondes, dans laquelle des événements successifs sont perçus *ensemble* comme présents. L'expression, due à E. R. Clay (1882), est popularisée par William James (*The Principles of Psychology*, 1890, chapitre sur la perception du temps).",
        },
        {
          b: "histoire",
          titre: "Augustin, James, Bergson",
          t: "Augustin (*Confessions*, XI) en avait posé l'énigme : le passé n'est plus, le futur n'est pas encore, le présent sans épaisseur n'est rien ; comment mesurer un temps qui dure ? Sa réponse : dans l'âme, par la mémoire, l'attention et l'attente. James parle d'un flux de conscience (*stream of thought*). Bergson (*Essai sur les données immédiates de la conscience*, 1889) oppose la **durée** vécue, continue, qualitative, au temps spatialisé des horloges.",
        },
        { b: "h", t: "Husserl : rétention, impression, protention" },
        {
          b: "p",
          t: "Dans ses *Leçons sur la conscience intime du temps* (cours de 1905, publiées en 1928), Husserl analyse, après mise entre parenthèses du monde, le cas d'un son qui dure, une note de cloche ou le tintement d'une horloge. Le présent vécu a une structure à trois moments.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Impression originaire", t: "Le « maintenant » : la phase du son qui est actuellement présente." },
            { titre: "Rétention", t: "Le « il vient d'être » : la phase qui vient de s'écouler reste présente, retenue, tandis qu'elle s'éloigne. Ce n'est pas un souvenir (ressouvenir), qui est un acte distinct de remémoration : la rétention appartient encore au présent." },
            { titre: "Protention", t: "L'attente immédiate de la suite (tu entends la dernière note d'une phrase musicale en l'attendant)." },
          ],
        },
        {
          b: "p",
          t: "La rétention a une **double intentionnalité** : *transversale*, elle vise l'objet retenu (le son qui vient de passer) ; *longitudinale*, elle vise le flux de conscience lui-même, ce qui rend possible la conscience du flux sans second acte. La conscience du temps est donc à la fois conscience de l'objet temporel et conscience de soi pré-réflexive. Difficulté : le flux de conscience n'est pas constitué par les contenus qui y apparaissent ; il faut se demander *d'où vient la durée de la conscience*. Husserl recourt à un « présent vivant » posé comme absolu, qui se renouvelle sans cesse, réponse que Barreau juge trop mystérieuse ; il dépasse ainsi Bergson, pour qui la durée est une donnée immédiate qu'il suffisait de constater.",
        },
        {
          b: "ex",
          titre: "Le soir et le poids de la journée",
          t: "Merleau-Ponty note qu'il y a des soirées sur lesquelles « la journée écoulée » pèse de tout son poids. Cette expérience familière n'est possible que parce que les journées se répètent à intervalles réguliers : l'organisme est réglé sur ce rythme, et le soir est vécu comme conclusion. Elle suggère que le temps vécu dépend de régularités vitales (voir la section précédente).",
        },
        { b: "h", t: "Critiques de Barreau et de Varela" },
        {
          b: "cartes",
          items: [
            { titre: "Barreau : expérience et conscience ne coïncident pas", t: "L'expérience du temps déborde la conscience du temps : elle inclut ce que la conscience ne thématise pas (rythmes vitaux, attentes corporelles). La phénoménologie du temps doit donc faire plus que décrire des impressions conscientes ; la vie, qui prête sa durée aux événements, en est responsable. Le présent de la vie admet plusieurs descriptions sans qu'on puisse limiter a priori leur éventail." },
            { titre: "Varela : un modèle trop statique", t: "Francisco Varela (« The Specious Present: A Neurophenomenology of Time Consciousness », dans Petitot, Varela, Pachoud, Roy, éd., *Naturalizing Phenomenology*, Stanford University Press, 1999) juge le schéma husserlien trop statique et propose une dynamique d'actes d'attention successifs, inspirée de la préoccupation heideggérienne, qu'il relie à des synchronisations de l'activité cérébrale." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Présent apparent : le présent vécu a une épaisseur de quelques secondes (Clay, James).",
            "Husserl (Leçons, 1905) : impression originaire, rétention (≠ souvenir), protention ; rétention à double intentionnalité.",
            "Barreau : l'expérience déborde la conscience du temps ; Varela : le modèle est trop statique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "neurophenomenologie-enaction",
      titre: "Neurophénoménologie et énaction",
      blocs: [
        {
          b: "p",
          t: "La phénoménologie peut-elle entrer dans la science ? Cette question divise : Husserl voulait une phénoménologie autonome, Dreyfus et d'autres veulent l'opposer aux sciences cognitives, d'autres encore (Roy et ses collègues, 2002, 2004) proposent de la **naturaliser** : introduire, dans la description des propriétés cognitives, un niveau de description *en première personne*, décrire avec rigueur les propriétés phénoménologiques qui accompagnent les processus cognitifs et les relier à des données objectives. La tension avec les thèses antinaturalistes de Husserl est assumée.",
        },
        { b: "h", t: "La neurophénoménologie de Varela" },
        {
          b: "def",
          titre: "neurophénoménologie",
          t: "La **neurophénoménologie** est l'approche empirique et théorique proposée par Francisco Varela (« Neurophenomenology: A Methodological Remedy for the Hard Problem », *Journal of Consciousness Studies*, 1996), ancrée dans la phénoménologie. Elle prétend réduire le fossé explicatif, non par une théorie nouvelle de la matière, mais par une **méthode** : relier systématiquement des descriptions de l'expérience à la première personne et des mesures du cerveau.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un sujet entraîné décrit son expérience à la première personne (après une formation qui s'inspire de l'épochè).",
            "On enregistre en parallèle des données cérébrales (par exemple l'électroencéphalogramme).",
            "Chaque description oriente la lecture des données ; chaque donnée oriente la description.",
          ],
        },
        {
          b: "p",
          t: "Le troisième point est la **co-productivité** : Natalie Depraz (2006) insiste sur la différence entre cette contrainte mutuelle et une simple corrélation isomorphique entre deux séries de faits, dont la science serait seule juge. La neurophénoménologie ne rejette pas les sciences cognitives : elle amende leur réductionnisme. Les conséquences sont aussi cliniques et éthiques : tenir compte de l'expérience vécue du patient change le diagnostic, la prise en charge et l'éthique du soin (neurologie, psychiatrie). Un argument a fortiori le soutient : si la subjectivité est requise pour comprendre le malade, il n'y a pas de raison de s'en détourner pour le sujet sain. Faiblesse : il suppose que le sujet sain n'est pas d'une nature différente, ce qui est discutable, car les pathologies peuvent exiger une méthode propre.",
        },
        { b: "h", t: "L'énaction" },
        {
          b: "def",
          titre: "énaction",
          t: "L'**énaction** (*to enact* : faire advenir, susciter, mettre en scène) est la thèse développée par Varela, Evan Thompson et Eleanor Rosch dans *The Embodied Mind* (1991 ; *L'inscription corporelle de l'esprit*, Seuil, 1993) : la cognition n'est pas la représentation d'un monde donné d'avance par un esprit, mais l'avènement conjoint d'un corps et d'un monde, par l'action du vivant dans son milieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Agents autonomes", t: "Les organismes sont des agents autonomes qui engendrent et maintiennent leur propre identité." },
            { titre: "(b) Système nerveux autonome", t: "Le système nerveux est lui-même autonome, loin de l'équilibre, auto-organisé (autopoïèse, au sens de Maturana et Varela), émergent et récursif." },
            { titre: "(c) Couplage sensorimoteur", t: "Les structures cognitives émergent de couplages sensorimoteurs récurrents entre l'organisme et son milieu." },
            { titre: "(d) Point de vue propre", t: "L'organisme construit son propre point de vue : ce sont des êtres incarnés, non des « agents cognitifs parachutés dans un monde pré-donné » (Varela et coll., 1993, p. 234)." },
          ],
        },
        {
          b: "p",
          t: "Ces thèses reposent sur le **couplage structurel** (Maturana et Varela) : l'identité de l'organisme et son monde se co-déterminent. Elles s'opposent au **représentationnalisme**, qui suppose un monde préexistant que l'esprit représente. Le point de vue est holiste, proche des modèles dynamiques et, selon certains, de l'interprétation de Copenhague en physique quantique. Sous l'étiquette « 4E », on regroupe quatre manières de dire la même idée : la cognition est *incarnée* (*embodied*), *intégrée* au milieu (*embedded*), *étendue* hors du crâne (*extended*, Clark et Chalmers, 1998) et *énactive*. Evan Thompson (*Mind in Life*, 2007) en donne la synthèse la plus systématique, en liant esprit et vie.",
        },
        {
          b: "rem",
          titre: "Mécanisation et incarnation",
          t: "La **mécanisation de l'esprit** (Jean-Pierre Dupuy, *Aux origines des sciences cognitives*, 1994) désigne le projet des cybernéticiens de rendre l'esprit mécaniquement explicable : on sait aujourd'hui que ce projet, fécond, a une « sécheresse » (celle d'une conception purement computationnelle). L'énaction et la phénoménologie sont la voie de l'**incarnation**. L'histoire des sciences cognitives est au chapitre « Histoire et disciplines des sciences cognitives ».",
        },
        {
          b: "piege",
          titre: "Ne pas confondre énaction et behaviorisme",
          t: "L'énactivisme insiste sur l'action, mais il ne réduit pas l'esprit au comportement : il maintient la dimension vécue de l'expérience (d'où son lien avec la phénoménologie) et refuse tout autant l'internalisme computationnel. La cognition est l'action *d'un vivant*, qui a un point de vue.",
        },
        {
          b: "retenir",
          t: [
            "Neurophénoménologie (Varela, 1996) : description en première personne et données cérébrales se contraignent mutuellement (co-production, non simple corrélation).",
            "Énaction (Varela, Thompson, Rosch, 1991) : cognition comme avènement conjoint d'un corps et d'un monde ; quatre thèses ; couplage structurel ; opposition au représentationnalisme.",
            "4E : incarnée, intégrée, étendue, énactive.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "sensibilite-vocabulaire",
      titre: "Sensibilité, corps propre et vocabulaire",
      blocs: [
        {
          b: "p",
          t: "La conscience repose sur la sensibilité : le corps sent, le sujet éprouve. Cette dernière section fixe le vocabulaire de la sensibilité, souvent technique, que les chapitres précédents ont supposé. Quand un terme vient d'un auteur de vocabulaire métaphysique contemporain (Jean Alphonse, 2004) et n'est pas d'usage établi, on le dit.",
        },
        { b: "h", t: "Les sensibilités : extéroception, intéroception, proprioception" },
        {
          b: "def",
          titre: "extéroception, intéroception, proprioception",
          t: [
            "Charles Sherrington (*The Integrative Action of the Nervous System*, 1906) distingue trois sensibilités. L'**extéroception** renseigne sur les stimuli du milieu extérieur (vue, ouïe, toucher, odorat, goût). L'**intéroception** renseigne sur l'état des viscères et du milieu interne (faim, soif, rythme cardiaque). La **proprioception** renseigne sur la position et le mouvement du corps (muscles, tendons, articulations, oreille interne).",
          ],
        },
        {
          b: "piege",
          titre: "Une erreur de classement fréquente",
          t: "Il arrive qu'on range les muscles et l'oreille interne (le sens de l'équilibre, qui dépend du vestibule) dans l'intéroception. C'est de la proprioception. Savoir où sont tes membres les yeux fermés, c'est de la proprioception ; sentir que tu as faim, de l'intéroception.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cénesthésie", t: "L'impression générale du corps, le sentiment diffus d'exister dans son corps, fait de multiples sensations internes. Terme forgé à la fin du xviiie siècle, il est repris par la psychiatrie du xixe siècle (troubles cénesthésiques)." },
            { titre: "Esthésie", t: "Du grec *aisthèsis* : la faculté de sentir, l'aptitude des organes à ressentir. On en tire *esthésiologie* (étude de la sensibilité) et, chez l'auteur cité, *esthésistique* et *esthésicratie* (pouvoir de la sensation)." },
            { titre: "Autoesthésie", t: "Sensibilité à soi-même, par laquelle on s'ouvre à sa propre nature d'être, indépendamment de la perception d'autrui (composé de *affect* et *esthésie*) ; terme de l'auteur cité." },
            { titre: "Panesthésie, protesthésie", t: "La *panesthésie* est la totalité du champ sensoriel (grec *pan*, tout) ; la *protesthésie* est, chez l'auteur cité, une sensibilité première ou de premier rang." },
            { titre: "Polyesthésie", t: "Sensibilité à plusieurs niveaux (sentir et éprouver à la fois aux niveaux psychosomatique et psychospirituel). À distinguer de la synesthésie." },
            { titre: "Synesthésie", t: "Fusion de sensations de modalités différentes (un son déclenche une couleur). Ce n'est pas un symptôme pathologique, mais une variante perceptive sans trouble. Le néologisme *synesthésalité* en transpose l'idée au niveau des conceptions (terme de l'auteur cité)." },
          ],
        },
        { b: "h", t: "Afférent et efférent" },
        {
          b: "def",
          titre: "afférent, efférent",
          t: "Une voie **afférente** (centripète) conduit l'influx de la périphérie vers un centre (des récepteurs sensoriels vers le cerveau). Une voie **efférente** (centrifuge) le conduit du centre vers la périphérie (du cerveau vers les muscles). La sensibilité est afférente ; la commande du mouvement est efférente. Une boucle sensorimoteur les réunit, ce qui rejoint l'énaction.",
        },
        { b: "h", t: "Le vocabulaire d'un auteur : introception, mésoception, interfaces" },
        {
          b: "p",
          t: "Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) ajoute à la triade de Sherrington des termes de sa propre construction, qui supposent une nature humaine à plusieurs niveaux (physique, psychique, spirituel). L'**extraception** (ou extéroception) saisit les événements de l'**exocosme**, le monde extérieur, à travers une interface *perceptive* ; l'**introception** saisit les événements de l'**endocosme**, le monde intérieur, à travers une interface *suggestive*, informant l'âme sur des valeurs ; la **mésoception** concerne les affects intermédiaires et associe aux événements de l'environnement des référents sensoriels formés dans l'expérience (comparer le mémorisé au perçu), à travers une interface *conceptive*, dans un **mésocosme**. L'auteur y voit la manière dont un être de nature physique, psychique et spirituelle appréhende le réel. Ces termes ne font pas autorité hors de son œuvre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Affect et effet", t: "Un **affect** est une modification subie de l'âme (*affectus* chez Spinoza, *Éthique*, livre III : passions de joie et de tristesse) ; un affect n'est pas une perturbation, ce que dit l'auteur cité en l'opposant à l'*effet*, ce qu'une cause produit. La psychologie des émotions est reprise au chapitre « Inconscient, soi, affects et identité personnelle »." },
            { titre: "Exertion", t: "Chez l'auteur cité, caractère de ce qui produit un effort pendant un certain temps." },
            { titre: "Extranéité", t: "Condition de ce qui est étranger, ou porté hors de son contexte." },
            { titre: "Extratensif, introtensif", t: "L'opposition tourne un sujet vers l'extérieur ou vers l'intérieur ; on la rapproche de l'extraversion et de l'introversion, distinction de Jung (*Types psychologiques*, 1921)." },
            { titre: "Trois niveaux", t: "Selon l'auteur, la conscience se situe à trois niveaux : ce qui est *présenté* aux sens, ce qui est *représenté* au niveau neurophysiologique, ce qui est *re-présenté* sur le plan sémiotique." },
            { titre: "Proprioqualivalorité", t: "Néologisme : le produit d'une nouvelle réalité qui naît de l'organisation fonctionnelle du matériel (propriétés), du psychique (qualifications) et du spirituel (valeurs) ; mixte qui surdétermine les fonctions de ce qui est séparé. Voir « Âme, corps et dualisme » pour l'émergence et l'irréductibilité de ces trois domaines." },
            { titre: "Réflexion", t: "Chez le même auteur, faculté de transformer l'information en conscience (moyen mental, non son produit). Chez Locke, la réflexion est la perception des opérations de l'esprit ; ne confonds pas ces sens. Le terme *réflectivité*, qui désigne une « mentalisation du cosmos », renvoie à un texte spiritualiste de 1955 sans valeur de source ; il n'est mentionné ici qu'à titre de curiosité." },
          ],
        },
        { b: "h", t: "Cabaléité et conscience animale" },
        {
          b: "p",
          t: "Un auteur contemporain appelle *cabaléité* (de *caballus*, cheval) la conscience du genre cheval, par opposition à la perception de tel cheval particulier. Reconstruction de son argument :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La plupart des humains peuvent se représenter le genre cheval par subsomption (« tout cheval »).",
            "Les animaux les plus évolués ne semblent faire l'expérience que de tel cheval particulier.",
            "Donc la cabaléité est une réalité de conscience qui n'est pas donnée à tous.",
            "Elle prendra à l'avenir une réalité consciente autre.",
          ],
        },
        {
          b: "p",
          t: "Objections : les recherches sur la catégorisation animale (pigeons, primates, corbeaux ; Herrnstein, 1964) montrent des catégories génériques (« arbre », « personne ») chez des animaux ; et la prémisse 4 est une spéculation évolutionniste. Le débat sur les croyances et les concepts animaux est traité au chapitre « Intentionnalité, croyance et contenu mental ».",
        },
        { b: "h", t: "Pour aller plus loin" },
        {
          b: "p",
          t: "Quelques références pour la conscience : Crick et Koch (1990), Owen Flanagan (*Consciousness Reconsidered*, 1992), McGinn (1991), Lockwood (*Mind, Brain and the Quantum*, 1989), et le recueil de textes de Block, Flanagan et Güzeldere sur la nature de la conscience.",
        },
        {
          b: "retenir",
          t: [
            "Sherrington (1906) : extéroception (milieu extérieur), intéroception (milieu interne, viscères), proprioception (position et mouvement, dont l'équilibre).",
            "Afférent = centripète (vers le centre) ; efférent = centrifuge (vers la périphérie).",
            "Esthésie : sensibilité ; cénesthésie : sentiment général du corps ; synesthésie : fusion de modalités, sans pathologie ; les termes d'un auteur (introception, mésoception, proprioqualivalorité…) n'ont pas cours hors de son œuvre.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────────────── niveau 1
    {
      id: "sens-trois",
      niveau: 1,
      notions: ["sens-conscience"],
      type: "qcm",
      question: "Lequel de ces trois sens est celui de la « conscience phénoménale » ?",
      options: [
        o("L'effet que cela fait d'avoir une expérience (voir du rouge, avoir mal).", "C'est la définition de la conscience phénoménale.", true),
        o("Le jugement intérieur sur le bien et le mal de ses actes.", "C'est la conscience morale."),
        o("Le fait de se rendre compte de quelque chose, de prendre conscience.", "C'est la conscience psychologique."),
        o("L'état d'éveil par opposition au sommeil.", "C'est l'état de créature consciente, pas le sens phénoménal."),
      ],
    },
    {
      id: "conscientia",
      niveau: 1,
      notions: ["sens-conscience"],
      type: "vraifaux",
      affirmation: "Le mot conscience vient du latin conscientia, formé de cum (avec) et scire (savoir) : un savoir partagé.",
      juste: true,
      pourquoi: "Il s'agit d'abord d'un savoir partagé avec d'autres, puis avec soi-même, d'où l'idée d'un témoin intérieur.",
    },
    {
      id: "qualia-def",
      niveau: 1,
      notions: ["qualia"],
      type: "qcm",
      question: "Que désigne-t-on par « qualia » ?",
      options: [
        o("Les propriétés qualitatives subjectives de l'expérience (la rougeur du rouge, la brûlure de la douleur).", "C'est le sens du mot : l'effet que cela fait.", true),
        o("Les circuits neuronaux de la perception.", "Ce sont des corrélats neuronaux ; les qualia sont ce qui, dans l'expérience, est qualitatif."),
        o("Les concepts abstraits comme la justice.", "Ce sont des concepts, non des propriétés de l'expérience."),
        o("Les règles de la logique.", "Hors sujet : ce sont des propriétés de l'expérience."),
      ],
    },
    {
      id: "qualia-neuronal",
      niveau: 1,
      notions: ["qualia"],
      type: "vraifaux",
      affirmation: "Les qualia sont par définition les états d'activation du cerveau.",
      juste: false,
      pourquoi: "Les qualia sont les propriétés qualitatives de l'expérience vécue. Savoir si elles s'identifient à des états cérébraux est justement la question débattue.",
    },
    {
      id: "nagel-these",
      niveau: 1,
      notions: ["nagel"],
      type: "qcm",
      question: "Que soutient Nagel avec l'exemple de la chauve-souris ?",
      options: [
        o("Une description physique objective laisse échapper le caractère subjectif de l'expérience.", "C'est le coeur de l'argument.", true),
        o("Les chauves-souris sont plus conscientes que les humains.", "Nagel ne compare pas des degrés de conscience."),
        o("La conscience est une illusion.", "C'est la position illusionniste, opposée à Nagel."),
        o("L'écholocation est physiquement inexplicable.", "L'écholocation est bien connue ; ce qu'on ne sait pas, c'est ce que cela fait."),
      ],
    },
    {
      id: "nagel-annee",
      niveau: 1,
      notions: ["nagel"],
      type: "nombre",
      question: "En quelle année Nagel publie-t-il « What Is It Like to Be a Bat? » ?",
      reponse: 1974,
      pourquoi: "L'article paraît dans la Philosophical Review en 1974 ; il est repris dans Mortal Questions en 1979.",
    },
    {
      id: "korper-leib",
      niveau: 1,
      notions: ["phenomenologie", "corps-propre"],
      type: "qcm",
      question: "Que distinguent les mots allemands Körper et Leib ?",
      options: [
        o("Le corps-objet vu de l'extérieur et le corps vécu, corps propre.", "Körper : le corps matériel ; Leib : le corps que j'habite.", true),
        o("Le corps vivant et le cadavre.", "La distinction n'est pas entre vivant et mort."),
        o("Le corps masculin et le corps féminin.", "Aucun rapport."),
        o("Le corps de l'homme et celui de l'animal.", "Aucun rapport."),
      ],
    },
    // ───────────────── niveau 2
    {
      id: "mary-lecon",
      niveau: 2,
      notions: ["mary"],
      type: "qcm",
      question: "Que veut prouver Jackson (1982) avec l'histoire de Mary ?",
      options: [
        o("Que les faits physiques ne disent pas tout de la vision des couleurs.", "Mary sait tout du physique et apprend pourtant quelque chose en voyant du rouge.", true),
        o("Que les daltoniens ne voient pas les couleurs.", "Hors sujet."),
        o("Que la science est impossible.", "Il ne conteste pas la science, mais sa complétude."),
        o("Que le rouge n'existe pas.", "Il ne le dit pas."),
      ],
    },
    {
      id: "jackson-revirement",
      niveau: 2,
      notions: ["mary"],
      type: "vraifaux",
      affirmation: "Jackson a toujours défendu la conclusion de son argument : l'expérience est irréductible au physique.",
      juste: false,
      pourquoi: "Dès la fin des années 1990, puis dans Mind and Illusion (2003), il a abandonné cette conclusion pour un physicalisme où l'expérience est représentée autrement.",
    },
    {
      id: "fosse-def",
      niveau: 2,
      notions: ["fosse", "qualia"],
      type: "qcm",
      question: "Que désigne le « fossé explicatif » (Levine, 1983) ?",
      options: [
        o("Le fait que l'identité douleur-activation neuronale ne nous fait pas comprendre pourquoi la douleur fait mal comme elle fait.", "C'est une limite de compréhension, épistémique.", true),
        o("La distance entre deux théories de la conscience.", "Il s'agit de la distance entre explication physique et expérience."),
        o("L'impossibilité absolue d'une explication.", "Levine parle d'un manque de compréhension, non d'une impossibilité démontrée."),
        o("La différence entre rêve et veille.", "Aucun rapport."),
      ],
    },
    {
      id: "fosse-ontologique",
      niveau: 2,
      notions: ["fosse"],
      type: "vraifaux",
      affirmation: "Pour Levine, le fossé explicatif prouve que la douleur n'est pas un processus cérébral.",
      juste: false,
      pourquoi: "Le fossé est d'abord épistémologique : il porte sur ce que nous comprenons, non sur ce qu'est la douleur. Un physicaliste peut l'accepter.",
    },
    {
      id: "zombie-def",
      niveau: 2,
      notions: ["zombies"],
      type: "qcm",
      question: "Qu'est-ce qu'un zombie philosophique ?",
      options: [
        o("Un être physiquement identique à toi, sans aucune expérience consciente.", "Mêmes neurones, même comportement, aucun « effet que cela fait ».", true),
        o("Un mort-vivant du cinéma.", "Le zombie philosophique est indiscernable d'un humain ordinaire."),
        o("Un robot qui échoue au test de Turing.", "Le zombie passerait ce test, il ne diffère pas par le comportement."),
        o("Un être dont les couleurs sont inversées.", "C'est le spectre inversé : il y a bien expérience."),
      ],
    },
    {
      id: "pb-difficile-question",
      niveau: 2,
      notions: ["probleme-difficile"],
      type: "qcm",
      question: "Laquelle de ces questions relève du problème difficile ?",
      options: [
        o("Pourquoi voir du rouge est-il vécu comme une expérience ?", "Pourquoi tous ces processus s'accompagnent-ils d'expérience : c'est le problème difficile.", true),
        o("Comment le cerveau discrimine-t-il le rouge du vert ?", "C'est un problème facile : on cherche un mécanisme."),
        o("Où est l'aire visuelle ?", "Question de localisation : problème facile."),
        o("Quel neurotransmetteur intervient dans l'attention ?", "Question de mécanisme : problème facile."),
      ],
    },
    {
      id: "quatre-proprietes",
      niveau: 2,
      notions: ["dennett", "qualia"],
      type: "qcm",
      question: "Laquelle de ces propriétés n'est PAS l'une des quatre que Dennett recense à propos des qualia ?",
      options: [
        o("Mesurables par l'imagerie cérébrale.", "Les qualia sont censés être sans équivalent public : ce n'est pas une de leurs quatre propriétés.", true),
        o("Ineffables.", "C'est l'une des quatre."),
        o("Intrinsèques.", "C'est l'une des quatre."),
        o("Privés.", "C'est l'une des quatre (avec directement saisissables)."),
      ],
    },
    {
      id: "epoche",
      niveau: 2,
      notions: ["phenomenologie"],
      type: "qcm",
      question: "Que fait la mise entre parenthèses (épochè) husserlienne ?",
      options: [
        o("Elle suspend le jugement sur l'existence du monde en soi pour décrire comment il apparaît à la conscience.", "On ne nie pas le monde, on le met entre parenthèses.", true),
        o("Elle nie l'existence du monde.", "Ce n'est pas une négation, mais une suspension."),
        o("Elle supprime la conscience.", "Au contraire, elle la met au centre."),
        o("Elle mesure le cerveau.", "C'est une méthode de description, non de mesure."),
      ],
    },
    {
      id: "husserl-psychologisme",
      niveau: 2,
      notions: ["phenomenologie"],
      type: "vraifaux",
      affirmation: "Husserl pose les bases de la phénoménologie dans les Recherches logiques (1900-1901), après avoir réfuté le psychologisme.",
      juste: true,
      pourquoi: "Les « Prolégomènes » critiquent le psychologisme ; la phénoménologie est ensuite développée, en 1913 notamment dans les Idées directrices.",
    },
    {
      id: "merleau-annee",
      niveau: 2,
      notions: ["corps-propre"],
      type: "nombre",
      question: "En quelle année Merleau-Ponty publie-t-il la Phénoménologie de la perception ?",
      reponse: 1945,
      pourquoi: "L'ouvrage paraît en 1945 ; Le visible et l'invisible est posthume (1964).",
    },
    {
      id: "retention-souvenir",
      niveau: 2,
      notions: ["temps-vecu"],
      type: "qcm",
      question: "Qu'est-ce qui distingue la rétention husserlienne du souvenir ?",
      options: [
        o("La rétention appartient encore au présent vécu ; le souvenir est un acte distinct de remémoration.", "La rétention garde le « il vient d'être » dans le présent.", true),
        o("La rétention est consciente, le souvenir est inconscient.", "Les deux peuvent être conscients."),
        o("Il n'y a aucune différence.", "Husserl les distingue expressément."),
        o("La rétention concerne le futur.", "C'est la protention."),
      ],
    },
    {
      id: "enaction-def",
      niveau: 2,
      notions: ["enaction"],
      type: "qcm",
      question: "Selon l'énactivisme, la cognition est d'abord…",
      options: [
        o("Une action incarnée du vivant dans son milieu, avènement conjoint d'un corps et d'un monde.", "C'est la thèse de Varela, Thompson et Rosch.", true),
        o("La représentation d'un monde donné d'avance.", "C'est le représentationnalisme, que l'énaction critique."),
        o("Un calcul sur des symboles.", "C'est le cognitivisme classique."),
        o("Un simple comportement observable.", "Ce serait le béhaviorisme ; l'énaction garde la dimension vécue."),
      ],
    },
    {
      id: "quatre-e",
      niveau: 2,
      notions: ["enaction"],
      type: "nombre",
      question: "Combien d'adjectifs (en E) regroupe le courant « 4E » : incarnée, intégrée, étendue, énactive ?",
      reponse: 4,
      pourquoi: "Quatre : embodied, embedded, extended, enactive.",
    },
    {
      id: "proprioception",
      niveau: 2,
      notions: ["sensibilite"],
      type: "qcm",
      question: "À quelle sensibilité, selon Sherrington (1906), appartient le sens de l'équilibre (vestibule) ?",
      options: [
        o("À la proprioception (position et mouvement du corps).", "Muscles, tendons, articulations et oreille interne : proprioception.", true),
        o("À l'extéroception.", "L'extéroception renseigne sur le milieu extérieur."),
        o("À l'intéroception.", "L'intéroception concerne les viscères ; c'est une erreur de classement fréquente."),
        o("À la synesthésie.", "La synesthésie est une fusion de modalités, non une sensibilité."),
      ],
    },
    {
      id: "cenesthesie",
      niveau: 2,
      notions: ["sensibilite"],
      type: "qcm",
      question: "Qu'est la cénesthésie ?",
      options: [
        o("L'impression générale du corps, le sentiment diffus d'exister dans son corps.", "C'est la sensibilité globale du corps.", true),
        o("La fusion de deux sens.", "C'est la synesthésie."),
        o("Le sens de la vue.", "C'est de l'extéroception."),
        o("La sensibilité à la douleur seule.", "La cénesthésie est plus vaste."),
      ],
    },
    // ───────────────── niveau 3
    {
      id: "lewis-aptitude",
      niveau: 3,
      notions: ["mary"],
      type: "qcm",
      question: "Que répond Lewis (1988) à l'argument de Mary ?",
      options: [
        o("Mary acquiert une aptitude (imaginer, reconnaître), non un fait nouveau.", "C'est l'hypothèse de l'aptitude.", true),
        o("Mary n'apprend rien.", "Elle apprend, mais pas un savoir-que."),
        o("Mary savait tout, y compris ce que cela fait.", "C'est plutôt la réponse de Dennett."),
        o("L'histoire est contradictoire.", "Lewis l'admet comme possible."),
      ],
    },
    {
      id: "spectre-zombie",
      niveau: 3,
      notions: ["zombies"],
      type: "qcm",
      question: "Quelle est la différence entre spectre inversé et zombie ?",
      options: [
        o("Dans le spectre inversé il y a expérience (de contenu différent) ; le zombie n'a aucune expérience.", "Le zombie est en outre identique au niveau physique.", true),
        o("Le spectre inversé n'a aucune expérience.", "C'est le cas des qualia absents et du zombie."),
        o("Il n'y en a aucune.", "Ce sont deux scénarios distincts."),
        o("Le zombie diffère de nous par le comportement.", "Il est comportementalement identique."),
      ],
    },
    {
      id: "hard-faciles",
      niveau: 3,
      notions: ["probleme-difficile"],
      type: "vraifaux",
      affirmation: "Pour Chalmers, les problèmes « faciles » sont ceux dont la solution est simple.",
      juste: false,
      pourquoi: "« Facile » veut dire que l'on sait quelle forme aura l'explication (un mécanisme), non qu'elle soit simple.",
    },
    {
      id: "dennett-cafe",
      niveau: 3,
      notions: ["dennett", "qualia"],
      type: "qcm",
      question: "Que veut montrer l'exemple des deux goûteurs de café ?",
      options: [
        o("Qu'on ne peut décider si le goût ou le jugement a changé, donc que la notion de quale intrinsèque est mal fondée.", "Les deux hypothèses sont indiscernables pour l'introspection comme pour le comportement.", true),
        o("Que le café change de goût avec le temps.", "Ce n'est pas la question."),
        o("Que les goûts sont innés.", "Aucun rapport."),
        o("Que les qualia sont infaillibles.", "L'exemple vise au contraire à contester cette infaillibilité."),
      ],
    },
    {
      id: "theatre-cartesien",
      niveau: 3,
      notions: ["dennett"],
      type: "qcm",
      question: "Qu'est-ce que le « théâtre cartésien » de Dennett ?",
      options: [
        o("L'idée qu'un lieu du cerveau rassemble tout, où un spectateur intérieur voit le spectacle de l'expérience.", "Dennett critique ce modèle et lui oppose les brouillons multiples.", true),
        o("Une pièce de théâtre de Descartes.", "Aucun rapport."),
        o("Le modèle des brouillons multiples.", "C'est le modèle rival que Dennett propose."),
        o("La glande pinéale comme organe de l'âme.", "C'est la localisation que Descartes proposait, non la définition du théâtre."),
      ],
    },
    {
      id: "chair-henry",
      niveau: 3,
      notions: ["corps-propre"],
      type: "qcm",
      question: "Pour Michel Henry, que distingue-t-on entre corps et chair ?",
      options: [
        o("Le corps est mondain, matériel et vu à la troisième personne ; la chair s'éprouve elle-même, souffre et jouit.", "La chair est la vie qui se sent immédiatement elle-même (auto-affection).", true),
        o("Le corps est vivant, la chair est morte.", "C'est l'inverse de ce que dit Henry."),
        o("La chair est une substance distincte de l'âme.", "Il n'y a pas de dualisme de substances chez Henry."),
        o("Aucune distinction.", "La distinction est centrale chez Henry."),
      ],
    },
    {
      id: "husserl-lecons",
      niveau: 3,
      notions: ["temps-vecu"],
      type: "nombre",
      question: "Quelle année est celle des cours de Husserl qui donneront les Leçons sur la conscience intime du temps (publiées en 1928) ?",
      reponse: 1905,
      pourquoi: "Husserl professe ces leçons à Göttingen en 1905 ; elles sont publiées en 1928.",
    },
    {
      id: "clay-james",
      niveau: 3,
      notions: ["temps-vecu"],
      type: "vraifaux",
      affirmation: "L'expression « présent apparent » (specious present) a été forgée par William James.",
      juste: false,
      pourquoi: "Elle est due à E. R. Clay (1882) ; James la popularise dans ses Principles of Psychology (1890).",
    },
    {
      id: "neuro-pas-rejet",
      niveau: 3,
      notions: ["enaction"],
      type: "vraifaux",
      affirmation: "La neurophénoménologie rejette les sciences cognitives au profit de la seule première personne.",
      juste: false,
      pourquoi: "Elle ne les rejette pas : elle amende leur réductionnisme en établissant une contrainte mutuelle entre description en première personne et données cérébrales.",
    },
    {
      id: "synesthesie-pathologie",
      niveau: 3,
      notions: ["sensibilite"],
      type: "vraifaux",
      affirmation: "La synesthésie est toujours un symptôme pathologique.",
      juste: false,
      pourquoi: "C'est une variante perceptive (un son déclenche une couleur) sans trouble.",
    },
    // ───────────────── niveau 4
    {
      id: "chalmers-faille",
      niveau: 4,
      notions: ["zombies", "probleme-difficile"],
      type: "qcm",
      question: "Quelle prémisse de l'argument des zombies les physicalistes de type B contestent-ils le plus souvent ?",
      options: [
        o("Que ce qui est concevable est possible.", "On peut concevoir que l'eau ne soit pas H₂O et pourtant elle l'est : concevable ne veut pas dire possible.", true),
        o("Que le physicalisme soit une thèse sur le monde.", "Ils l'admettent."),
        o("Qu'on puisse parler de conscience.", "Ils l'admettent."),
        o("Que le zombie ait un cerveau.", "Il en a un par hypothèse."),
      ],
    },
    {
      id: "dennett-nie-t-il",
      niveau: 4,
      notions: ["dennett"],
      type: "vraifaux",
      affirmation: "Dennett soutient que les qualia existent mais qu'ils sont physiques.",
      juste: false,
      pourquoi: "Il conteste plutôt que les qualia, comme propriétés intrinsèques, privées et infaillibles, existent : il propose une explication des dispositions à juger et à réagir.",
    },
    {
      id: "varela-statique",
      niveau: 4,
      notions: ["temps-vecu", "enaction"],
      type: "qcm",
      question: "Que reproche Varela (1999) au modèle husserlien du temps ?",
      options: [
        o("Il est trop statique : il faut une dynamique d'actes d'attention successifs.", "Varela propose de remplacer le schéma par une dynamique.", true),
        o("Il ignore le passé.", "La rétention prend en compte le passé immédiat."),
        o("Il est trop mathématique.", "Ce n'est pas le reproche."),
        o("Il prétend que le temps n'existe pas.", "Ce n'est pas la thèse de Husserl."),
      ],
    },
    {
      id: "co-production",
      niveau: 4,
      notions: ["enaction"],
      type: "qcm",
      question: "Qu'est-ce qui distingue la co-production de la simple corrélation isomorphique ?",
      options: [
        o("Chaque description en première personne oriente la lecture des données, et réciproquement.", "C'est la contrainte mutuelle, selon Depraz.", true),
        o("La corrélation est plus précise.", "Ce n'est pas la distinction."),
        o("La co-production se passe sans mesure.", "Elle suppose des mesures cérébrales."),
        o("Les deux sont identiques.", "Depraz les oppose."),
      ],
    },
    {
      id: "afferent",
      niveau: 4,
      notions: ["sensibilite"],
      type: "qcm",
      question: "Une voie afférente est…",
      options: [
        o("Une voie qui conduit l'influx de la périphérie vers le centre (centripète).", "La voie sensorielle est afférente.", true),
        o("Une voie qui conduit l'influx du centre vers la périphérie.", "C'est la voie efférente (centrifuge)."),
        o("Une voie sans neurones.", "Aucun rapport."),
        o("Une voie qui relie deux muscles.", "Ce n'est pas la définition."),
      ],
    },
    {
      id: "sartre-prereflexif",
      niveau: 4,
      notions: ["sens-conscience"],
      type: "qcm",
      question: "Que répond la conscience pré-réflexive à l'argument de l'épée et de l'œil ?",
      options: [
        o("Qu'on peut être présent à soi sans se prendre pour objet : la présence à soi est la manière même dont l'expérience est vécue.", "Le sujet n'a pas à se dédoubler pour être conscient de son expérience.", true),
        o("Que la connaissance de soi est impossible.", "C'est la thèse que l'on discute."),
        o("Que l'œil se voit lui-même.", "Ce n'est pas la réponse."),
        o("Que seul autrui nous connaît.", "Ce n'est pas la réponse."),
      ],
    },
    // ───────────────── niveau 5
    {
      id: "illusionnisme",
      niveau: 5,
      notions: ["probleme-difficile", "dennett"],
      type: "qcm",
      question: "Quelle est la réponse « illusionniste » au problème difficile ?",
      options: [
        o("Le problème est mal posé : l'impression d'avoir des qualia est une illusion d'introspection qu'il faut expliquer.", "Dennett et Frankish ramènent le problème difficile à celui de l'illusion.", true),
        o("L'expérience est une propriété fondamentale de la matière.", "C'est le panpsychisme."),
        o("Notre esprit est incapable de résoudre le problème.", "C'est le mystérianisme de McGinn."),
        o("L'expérience est une propriété irréductible liée aux processus physiques par des lois supplémentaires.", "C'est le dualisme de propriétés de Chalmers."),
      ],
    },
    {
      id: "nagel-prudence",
      niveau: 5,
      notions: ["fosse", "nagel"],
      type: "qcm",
      question: "Pourquoi Nagel (1974) n'affirme-t-il pas que le physicalisme est faux ?",
      options: [
        o("Parce qu'il ne dit pas que le physicalisme est faux, mais que nous manquons du concept qui permettrait de le comprendre.", "Le physicalisme serait pour lui incompréhensible, non réfuté.", true),
        o("Parce qu'il est physicaliste.", "Il ne l'est pas au sens strict de la thèse."),
        o("Parce qu'il a changé d'avis en 1979.", "Ce n'est pas la raison."),
        o("Parce qu'il juge la question sans objet.", "Il la juge au contraire centrale."),
      ],
    },
  ],
};
