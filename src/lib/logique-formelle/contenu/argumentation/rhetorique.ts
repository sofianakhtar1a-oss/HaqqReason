import type { Chapitre, Exercice } from "../types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const rhetorique: Chapitre = {
  id: "rhetorique",
  titre: "Persuader : rhétorique et nouvelle rhétorique",
  resume: "La Rhétorique d'Aristote (genres, ethos, pathos, logos, enthymème, lieux), les cinq parties de l'art et les parties du discours, la nouvelle rhétorique de Perelman et Olbrechts-Tyteca, l'argumentation dans la langue de Ducrot et Anscombre, persuader sans manipuler, les figures qui argumentent, la khaṭāba arabe et la lecture d'Ibn Rushd de 16:125.",
  notions: [
    { id: "genres", nom: "Les trois genres de discours (délibératif, judiciaire, épidictique)" },
    { id: "preuves", nom: "Les trois preuves techniques : ethos, pathos, logos" },
    { id: "enthymeme", nom: "L'enthymème et l'exemple" },
    { id: "lieux", nom: "Les lieux (topoi) de la Rhétorique" },
    { id: "cinqparties", nom: "Les cinq parties de l'art : invention, disposition, élocution, mémoire, action" },
    { id: "discours", nom: "Les parties du discours : exorde, narration, confirmation, réfutation, péroraison" },
    { id: "auditoire", nom: "L'auditoire particulier et l'auditoire universel (Perelman)" },
    { id: "accord", nom: "L'accord préalable : les points de départ de l'argumentation" },
    { id: "quasi", nom: "Les arguments quasi logiques" },
    { id: "reel", nom: "Les arguments fondés sur la structure du réel" },
    { id: "fondant", nom: "Les arguments qui fondent la structure du réel : exemple, modèle, analogie" },
    { id: "dissociation", nom: "La dissociation des notions" },
    { id: "connecteurs", nom: "Les connecteurs argumentatifs (mais, pourtant, même, d'ailleurs)" },
    { id: "echelles", nom: "L'orientation argumentative et les échelles" },
    { id: "manipulation", nom: "Persuader sans manipuler" },
    { id: "figures", nom: "Les figures qui argumentent" },
    { id: "khitaba", nom: "La khaṭāba dans la tradition arabe" },
    { id: "rushd", nom: "La lecture d'Ibn Rushd de 16:125 : burhān, khaṭāba, jadal" },
  ],
  sections: [
    {
      id: "aristote",
      titre: "La Rhétorique d'Aristote",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents traitent surtout de la **solidité** des arguments. La rhétorique s'occupe de ce qui les rend **efficaces** devant un auditoire réel : qui parle, à qui, dans quel état, avec quels mots. Les deux points de vue se complètent : un argument excellent mal présenté ne persuade pas, et un discours brillant sans solidité trompe. Ce chapitre étudie la rhétorique d'Aristote, celle des Latins, la nouvelle rhétorique du XXᵉ siècle et l'étude de l'argumentation dans la langue, puis la tradition arabe.",
        },
        {
          b: "histoire",
          titre: "d'un art décrié à une discipline",
          t: "Au Vᵉ siècle avant notre ère, les sophistes enseignent l'art de bien parler, que Platon attaque dans le *Gorgias* comme un savoir-faire de flatterie, et dont il esquisse dans le *Phèdre* une version fondée sur la connaissance des âmes. Aristote (384-322) rédige sa *Rhétorique* en trois livres : le livre I traite des genres de discours et des preuves, le livre II des caractères, des passions et des lieux, le livre III du style et de l'ordre du discours. Il ouvre le traité en déclarant la rhétorique **antistrophe** (pendant, contrepartie) de la dialectique : toutes deux portent sur des questions que chacun peut aborder sans science particulière. Il la définit (I, 2) comme la faculté de découvrir, pour chaque sujet, **ce qui est propre à persuader**.",
        },
        {
          b: "h",
          t: "Les trois genres",
        },
        {
          b: "cartes",
          items: [
            { titre: "Délibératif", t: "Devant une **assemblée** : on **conseille** ou on **déconseille** une action. Il regarde le **futur** et se mesure à l'**utile** et au nuisible." },
            { titre: "Judiciaire", t: "Devant des **juges** : on **accuse** ou on **défend**. Il regarde le **passé** et se mesure au **juste** et à l'injuste." },
            { titre: "Épidictique", t: "Devant des **spectateurs** : on **loue** ou on **blâme**. Il regarde surtout le **présent** et se mesure au **beau** (l'honorable) et au honteux." },
          ],
        },
        {
          b: "rem",
          titre: "un cadre pour choisir ses arguments",
          t: "Le genre dit **quelle question** est posée à l'auditoire. Dans un débat, la motion indique le genre : « la ville devrait… » est délibératif, « il est coupable de… » est judiciaire, « il fut un grand… » est épidictique. Le genre commande les valeurs en jeu (utilité, justice, honneur) donc les arguments pertinents. Il rejoint les états de cause du chapitre « Débattre : l'art de la controverse ».",
        },
        {
          b: "h",
          t: "Les trois preuves techniques",
        },
        {
          b: "p",
          t: "Aristote sépare les preuves **extra-techniques** (*atechnoi*), qu'on trouve toutes faites (témoins, contrats, aveux, serments, lois), et les preuves **techniques** (*entechnoi*), que l'orateur **construit** par son discours. Celles-ci sont de **trois sortes**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ethos : le caractère de l'orateur", t: "Il persuade quand il paraît **digne de confiance**. Trois causes (II, 1) : la **sagesse pratique** (*phronēsis*, il sait de quoi il parle), la **vertu** (*aretē*, il est honnête) et la **bienveillance** (*eunoia*, il nous veut du bien). L'ethos se construit **dans** le discours : ce n'est pas la réputation préalable seule." },
            { titre: "Pathos : l'état de l'auditoire", t: "Il persuade en **disposant** l'auditeur : on ne juge pas de la même manière affligé ou joyeux, ami ou ennemi. Aristote analyse les passions (colère, calme, amitié, crainte, honte, pitié, indignation, envie…) par trois questions : **dans quel état** est-on, **envers qui**, **pour quelles raisons** ?" },
            { titre: "Logos : le discours lui-même", t: "Il persuade par le **raisonnement** : en **démontrant** ou en paraissant démontrer. Les deux instruments sont l'**enthymème** (déductif) et l'**exemple** (inductif)." },
          ],
        },
        {
          b: "ex",
          titre: "les trois preuves dans une même phrase",
          t: [
            "« Je suis médecin urgentiste depuis vingt ans » : **ethos** (compétence).",
            "« Imaginez l'angoisse d'une mère qui attend seule, la nuit, devant des urgences fermées » : **pathos** (compassion, crainte).",
            "« Il y avait trois services d'urgence dans ce secteur il y a dix ans, il n'en reste qu'un ; les temps d'attente ont doublé » : **logos** (raison et donnée).",
          ],
        },
        {
          b: "h",
          t: "L'enthymème et l'exemple",
        },
        {
          b: "def",
          titre: "enthymème",
          t: "L'**enthymème** est le **syllogisme de la rhétorique**. Ses prémisses sont des **vraisemblables** (ce qui arrive le plus souvent) ou des **signes**, et on **sous-entend** souvent une prémisse parce que l'auditoire la fournit lui-même. « Elle a de la fièvre : elle est donc malade » omet la prémisse « qui a de la fièvre est malade ». Le chapitre « La structure d'un argument » étudie la même idée sous le nom de **garant implicite**, et le chapitre « Construire un argument » montre comment l'expliciter ; pour la version arabe, voir « La khaṭāba » plus bas.",
        },
        {
          b: "def",
          titre: "exemple (paradeigma)",
          t: "L'**exemple** est l'**induction rhétorique** : on raisonne **d'un cas particulier à un autre**. Aristote donne celui-ci : Denys de Syracuse demande une garde personnelle ; on se rappelle que Pisistrate à Athènes et Théagène à Mégare ont fait pareille demande avant de devenir tyrans ; on en conclut que Denys vise la tyrannie. On y passe du semblable au semblable, sans règle générale énoncée. La même idée de l'exemple et de l'analogie est détaillée dans « Les schémas d'argumentation, un par un ».",
        },
        {
          b: "h",
          t: "Les lieux de la rhétorique",
        },
        {
          b: "p",
          t: "Un **lieu** (*topos*) est un type de raisonnement à partir duquel on peut produire de nombreux arguments (voir le chapitre « L'Organon, la dialectique et les sophismes » de la syllogistique pour les *Topiques*). La *Rhétorique* distingue les **espèces** (*eidē*), propositions propres à un genre ou à un sujet (ce qui est utile, juste, beau), et les **lieux communs**, qui servent à tous. Les trois lieux communs de base (II, 19) sont : le **possible et l'impossible**, le **fait advenu ou à venir**, la **grandeur** (plus ou moins).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le plus et le moins (a fortiori)", t: "Si ce qui est le plus probable n'arrive pas, le moins probable non plus. « Si même les experts se trompent, le public s'y trompera à plus forte raison. »" },
            { titre: "Les contraires", t: "Ce qui est vrai d'un terme se retourne pour son contraire. « Si la guerre est cause des maux, la paix doit les réparer. »" },
            { titre: "Retourner contre l'adversaire", t: "Ce qu'il dit pour lui, montre-le qui vaut pour toi. Parent du retournement (qalb) de la munāẓara." },
            { titre: "La définition et la division", t: "Définir le terme en jeu, ou énumérer les possibilités et les écarter une à une." },
            { titre: "Le jugement antérieur", t: "Citer un précédent, une décision déjà rendue sur un cas semblable." },
            { titre: "Les conséquences", t: "Juger l'acte par ses effets, bons ou mauvais." },
          ],
        },
        {
          b: "p",
          t: "Le livre II, au chapitre 23, dresse une liste de **vingt-huit lieux** d'enthymèmes démonstratifs, et le chapitre 24 des **enthymèmes apparents**, c'est-à-dire des raisonnements qui ont l'air de preuves sans en être (voir « Les sophismes : les reconnaître, y répondre »). Le livre III traite de l'**élocution** (clarté, convenance, métaphore) et de l'**ordre** du discours : la matière de la section suivante.",
        },
      ],
    },
    {
      id: "art",
      titre: "Les cinq parties de l'art et les parties du discours",
      blocs: [
        {
          b: "p",
          t: "Les rhéteurs latins organisent l'art autour de **cinq tâches** de l'orateur. On les trouve dans la *Rhétorique à Hérennius* (vers 85 avant notre ère, d'auteur inconnu), dans le *De l'invention* de Cicéron, puis dans l'*Institution oratoire* de Quintilien (fin du Iᵉʳ siècle de notre ère). Aristote traite explicitement l'invention, le style et l'ordre ; la mémoire est un apport latin.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Invention (inventio)", t: "**Trouver** ce qu'on dira : l'état de cause, les arguments, les lieux, les preuves." },
            { titre: "2. Disposition (dispositio)", t: "**Ordonner** ce qu'on a trouvé : les parties du discours, l'ordre des arguments." },
            { titre: "3. Élocution (elocutio)", t: "**Mettre en mots** : choix des termes, figures, ton (style simple, moyen ou élevé)." },
            { titre: "4. Mémoire (memoria)", t: "**Retenir** le discours : les Latins pratiquent un art de la mémoire fondé sur des lieux et des images." },
            { titre: "5. Action (actio ou pronuntiatio)", t: "**Dire** : la voix, le geste, le regard." },
          ],
        },
        {
          b: "rem",
          titre: "les trois devoirs de l'orateur",
          t: "Cicéron assigne à l'orateur trois devoirs : **instruire** ou prouver (*docere*, *probare*), **plaire** ou gagner la bienveillance (*delectare*, *conciliare*), **émouvoir** (*movere*, *flectere*). On les rapproche, à peu près, du logos, de l'ethos et du pathos d'Aristote.",
        },
        {
          b: "h",
          t: "Les parties du discours",
        },
        {
          b: "cartes",
          items: [
            { titre: "Exorde", t: "Entrée en matière : **capter l'attention**, rendre l'auditeur **bienveillant** et **attentif** (la *captatio benevolentiae*), annoncer le sujet." },
            { titre: "Narration", t: "**Exposé des faits** utiles à la cause : clair, bref, vraisemblable. Il peut manquer dans un discours délibératif, où l'on traite d'un futur." },
            { titre: "Confirmation", t: "Les **preuves** de sa thèse. C'est le cœur du discours." },
            { titre: "Réfutation", t: "Réponse aux **arguments adverses**, avant ou après la confirmation selon le cas." },
            { titre: "Péroraison", t: "Conclusion : **récapituler** et **émouvoir**, rendre l'auditeur favorable. Aristote la voit comme un moment pour rappeler, amplifier et toucher." },
          ],
        },
        {
          b: "p",
          t: "Les manuels diffèrent : Aristote, plus sobre, ne retient que l'exposé de la thèse et la preuve comme parties nécessaires, avec l'exorde et l'épilogue ; Cicéron ajoute la **partition** (annonce du plan). La liste ci-dessus est la plus courante. Quintilien rapporte une règle d'ordre : placer les arguments **les plus forts** au début et à la fin, et les plus faibles au milieu (l'ordre dit « nestorien » ou « homérique », voir « Construire un argument »).",
        },
        {
          b: "ex",
          titre: "un discours bref, annoté",
          t: [
            "Motion : « La ville devrait planter plus d'arbres. »",
            "**Exorde** : « Vous avez tous marché cet été sur un trottoir brûlant. Je vous parle de la ville que nous voulons léguer. »",
            "**Narration** : « En dix ans, la ville a perdu quatre cents arbres ; deux étés sur trois ont dépassé trente-cinq degrés. »",
            "**Confirmation** : « Premier argument, la santé : l'ombre abaisse la température de rue. Deuxième argument, le coût : un arbre planté vaut moins qu'une climatisation d'école. »",
            "**Réfutation** : « On me dira que les racines abîment les trottoirs. Les services techniques savent les contenir depuis longtemps. »",
            "**Péroraison** : « Ces quatre cents arbres, il est encore temps de les remplacer. Je vous demande de voter pour qu'un enfant puisse, un jour d'été, marcher à l'ombre. »",
          ],
        },
      ],
    },
    {
      id: "nouvelle",
      titre: "La nouvelle rhétorique de Perelman",
      blocs: [
        {
          b: "histoire",
          titre: "le Traité de l'argumentation (1958)",
          t: "Chaïm Perelman (1912-1984), philosophe du droit à Bruxelles, et Lucie Olbrechts-Tyteca (1899-1987) publient en 1958 le *Traité de l'argumentation. La nouvelle rhétorique*. Contre l'idée que seules les mathématiques et les sciences empiriques relèvent de la raison, ils montrent que le droit, la morale et la philosophie disposent d'une **logique propre**, qui n'est pas la déduction. Ils reprennent Aristote (dialectique et rhétorique) pour l'étendre aux textes écrits et aux discours philosophiques.",
        },
        {
          b: "def",
          titre: "auditoire",
          t: "Tout discours s'adresse à un **auditoire**, c'est-à-dire, selon la formule du Traité, à l'ensemble de ceux que l'orateur veut influencer par son argumentation. On y distingue l'**auditoire particulier** (un public précis : des juges, des électeurs, un interlocuteur) et l'**auditoire universel**, qui est l'humanité raisonnable, telle que **l'orateur se la représente**. Perelman en fait un critère : une argumentation qui prétend valoir pour tout être de raison **convainc** ; celle qui ne vaut que pour un auditoire particulier **persuade**. La frontière tient à l'intention de l'orateur et reste mouvante.",
        },
        {
          b: "def",
          titre: "accord préalable",
          t: "On n'argumente que **à partir de** ce que l'auditoire **admet déjà**. Les objets d'accord sont de deux sortes : ceux qui touchent le **réel** (les **faits**, les **vérités**, les **présomptions**) et ceux qui touchent le **préférable** (les **valeurs**, les **hiérarchies de valeurs**, les **lieux**, c'est-à-dire des prémisses très générales, par exemple que le durable vaut mieux que l'éphémère). Le choix des données, leur présentation et leur mise en avant créent une **présence** : ce qu'on met sous les yeux de l'auditoire pèse plus que ce qu'on laisse dans l'ombre.",
        },
        {
          b: "p",
          t: "Ce point a des conséquences pratiques. Un argument que ton auditoire **rejette** ne l'atteint pas, quelle que soit sa solidité logique : il faut le reformuler ou le fonder sur un accord déjà acquis. La demande de **prémisses concédées** (musallamāt) dans le jadal arabe repose sur la même idée (voir le chapitre « Les cinq arts »). Et « partir de ce qui est commun » (29:46, cité dans « Débattre : l'art de la controverse ») en est l'application.",
        },
        {
          b: "h",
          t: "Les techniques de liaison",
        },
        {
          b: "p",
          t: "Pour relier des prémisses acceptées à la thèse, les auteurs recensent des **techniques**, rangées en trois familles de **liaison** (associer) auxquelles s'ajoute la **dissociation** (séparer). Le recensement recoupe en partie les schémas de Walton (voir « Les schémas d'argumentation, un par un ») : on ne le répète pas, on en donne la **carte**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Quasi logiques", t: "Ils **ressemblent** à des raisonnements formels, mais leur force dépend de prémisses non formelles. **Incompatibilité** (« tu dis A et tu fais non-A »), **règle de justice** (traiter de la même façon les cas semblables), **réciprocité** (« fais à autrui… »), **transitivité** (« les amis de nos amis… »), **inclusion** (ce qui vaut du tout vaut des parties), **comparaison**, **probabilités**." },
            { titre: "Fondés sur la structure du réel", t: "Ils utilisent les liens qu'on admet entre les choses. **Liaisons de succession** : cause et effet, argument **pragmatique** (juger par les conséquences), **gaspillage** (« on a trop investi pour abandonner »), **dépassement** (toujours plus loin). **Liaisons de coexistence** : la **personne et ses actes** (l'ethos), l'**autorité**, le **groupe et ses membres**, l'**acte et l'essence**, le **symbole**." },
            { titre: "Qui fondent la structure du réel", t: "Ils **créent** la règle ou le lien. Par le cas particulier : l'**exemple** (il fonde une règle), l'**illustration** (elle appuie une règle déjà admise), le **modèle** et l'**anti-modèle**. Par l'**analogie** : « A est à B ce que C est à D », dont on distingue le **thème** (A : B, ce dont on parle) et le **phore** (C : D, ce par quoi on l'éclaire) ; la **métaphore** est une analogie condensée." },
          ],
        },
        {
          b: "ex",
          titre: "règle de justice et analogie",
          t: [
            "**Règle de justice** : « Tu as sanctionné Léa pour ce retard. Maxime est arrivé aussi tard : sanctionne-le de même. » L'argument vaut si les deux cas sont bien de même catégorie : c'est la discussion réelle.",
            "**Analogie** : « Un parti sans programme est à la politique ce qu'un navire sans cap est à la mer. » Le thème est le rapport parti-politique, le phore est le rapport navire-mer.",
            "**Argument du gaspillage** : « Nous avons déjà dépensé tant pour ce chantier que l'abandonner serait tout perdre. » Perelman en note la force et le danger.",
          ],
        },
        {
          b: "def",
          titre: "dissociation des notions",
          t: "Quand une liaison gêne, on la **rompt** en **scindant une notion** en deux : un terme I (l'apparent, le moindre) et un terme II (le réel, le valorisé), le second servant de **règle** pour juger le premier. Le modèle est le couple **apparence / réalité** : « ce n'est pas du courage, c'est de la témérité ». Autres couples : opinion et science, la lettre et l'esprit, le moyen et la fin. Le geste diffère du simple *distinguo* du chapitre « Réfuter et répondre aux objections » : on **hiérarchise** les deux sens.",
        },
        {
          b: "piege",
          titre: "les « quasi logiques » ne sont pas des preuves",
          t: "Leur force de persuasion vient de ce qu'elles **ressemblent** à de la logique. Mais les prémisses (« ces deux cas sont de même catégorie », « ces deux choses sont réciproques ») demandent l'adhésion de l'auditoire, donc la discussion. Une règle de justice dont on conteste l'identité des cas tombe.",
        },
      ],
    },
    {
      id: "langue",
      titre: "L'argumentation dans la langue",
      blocs: [
        {
          b: "p",
          t: "Oswald Ducrot et Jean-Claude Anscombre soutiennent, dans *L'argumentation dans la langue* (1983), que **la langue elle-même** donne des instructions sur le sens à tirer d'un énoncé. Un mot ne se contente pas de décrire : il **oriente** vers une conclusion. À partir des années 1990, Ducrot et Marion Carel prolongent cette idée par la théorie des **blocs sémantiques**.",
        },
        {
          b: "def",
          titre: "orientation argumentative",
          t: "L'**orientation argumentative** d'un énoncé est l'ensemble des **conclusions** vers lesquelles il pousse. « Il est déjà huit heures » oriente vers « dépêchons-nous » ; « Il n'est que huit heures » oriente vers « nous avons le temps » : l'information est la même, l'orientation est inverse. Deux énoncés de **même orientation** appartiennent à la même **classe argumentative**.",
        },
        {
          b: "def",
          titre: "échelle argumentative",
          t: "Dans une classe argumentative, les arguments sont **ordonnés par force** : « Il fait 20 degrés » < « Il fait 25 degrés » < « Il fait 30 degrés » pour la conclusion « on peut se baigner ». Si un énoncé est un argument pour une conclusion, tout énoncé **plus fort** de l'échelle l'est aussi. **La négation retourne l'orientation** : « Il ne fait pas 25 degrés » oriente vers « on ne peut pas se baigner » ; et **l'échelle se renverse** : ne pas atteindre 20 est un argument **plus fort** contre la baignade que ne pas atteindre 25.",
        },
        {
          b: "h",
          t: "Les connecteurs",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mais", t: "« p mais q » : p oriente vers une conclusion r, q vers la conclusion contraire, et **q l'emporte**. « Il fait beau, mais j'ai du travail » conduit à ne pas sortir ; « J'ai du travail, mais il fait beau » conduit à sortir. Les deux phrases disent les mêmes choses, dans un autre ordre : l'orientation diffère. Le connecteur n'est donc pas une simple conjonction." },
            { titre: "Pourtant", t: "« p ; pourtant q » : p laisse attendre une certaine conclusion, et q va **contre** cette attente. « Il a révisé ; pourtant il a échoué »." },
            { titre: "Même", t: "« même X » présente X comme l'argument **le plus fort** de la classe, et suppose que d'autres moins forts sont acquis. « Tout le monde est venu, même le directeur » : sa présence est la plus inattendue, donc la plus probante pour « la fête est réussie »." },
            { titre: "D'ailleurs", t: "Il **ajoute** un argument de **même orientation**, présenté comme un renfort venu en plus. « Je n'y vais pas : il pleut, et d'ailleurs je suis fatigué. » Souvent, l'argument ajouté est précisément la raison qui compte." },
            { titre: "Puisque", t: "Il présente la raison comme **déjà admise** par l'interlocuteur : « Puisque tu l'as promis… ». C'est un appel à l'accord préalable de Perelman." },
            { titre: "Peu et un peu", t: "« Il reste **un peu** de café » invite à en servir ; « il reste **peu** de café » invite à s'en priver. Même quantité, orientations opposées." },
          ],
        },
        {
          b: "rem",
          titre: "à quoi ça sert dans un débat",
          t: "Lis les connecteurs de l'adversaire comme des **indications de route** : après un « mais », c'est le **vrai message** qui arrive ; un « même » désigne l'argument qu'il tient pour le plus fort ; un « d'ailleurs » signale souvent la raison réelle. Et, côté orateur, choisis l'ordre : « Cher, mais utile » ne dit pas la même chose que « Utile, mais cher ». On attaquera de préférence l'énoncé qui porte l'orientation.",
        },
        {
          b: "rem",
          titre: "une thèse discutée",
          t: "La thèse **radicale** de Ducrot (tout sens est argumentatif) est contestée, notamment par Plantin : elle fait de l'argumentation un trait de tout énoncé. On retient ici la partie incontestable : la **valeur argumentative** de certains mots est une partie de leur sens.",
        },
      ],
    },
    {
      id: "manipulation",
      titre: "Persuader sans manipuler",
      blocs: [
        {
          b: "p",
          t: "Savoir persuader donne du pouvoir, donc une responsabilité. Aristote lui-même pose la limite : au début de la *Rhétorique*, il critique les auteurs de manuels qui ne traitent que des passions des juges, car il est **mauvais de fausser le juge** en le poussant à la colère, à l'envie ou à la pitié. Le pathos n'est pas condamné ; c'est son **détournement** qui l'est.",
        },
        {
          b: "def",
          titre: "manipulation",
          t: "Une influence est **manipulatrice** quand elle **contourne le jugement** de l'autre : elle cache son but ou ses moyens, trompe sur les faits, exploite un biais, et **ne résisterait pas** si l'autre la voyait. Elle s'oppose à la persuasion légitime, qui s'adresse à la raison de l'auditeur et le laisse libre de dire non.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Vérité des prémisses** : tes faits sont exacts, tes sources vérifiables (si tu rapportes, l'authenticité).",
            "**Pertinence de l'émotion** : elle correspond à la réalité de ce dont on parle. Évoquer la souffrance d'un malade pour plaider une politique de santé est pertinent ; agiter la peur d'un danger imaginaire ne l'est pas.",
            "**Transparence** : pourrais-tu avouer ta méthode à l'auditoire sans la ruiner ? Si non, c'est le signe d'une manipulation.",
            "**Respect de l'autonomie** : l'autre garde les moyens de vérifier, de demander des preuves, de refuser.",
            "**Réciprocité** : accepterais-tu qu'on te persuade de la même façon ?",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Les leviers de Cialdini", t: "Robert Cialdini (*Influence*, 1984) a décrit six leviers de l'influence : **réciprocité**, **engagement et cohérence**, **preuve sociale**, **sympathie**, **autorité**, **rareté**. Chacun peut être honnête (une autorité réelle, une rareté réelle) ou exploité (une fausse autorité, une rareté inventée). On teste avec la transparence." },
            { titre: "Le cadrage", t: "Une même information peut être présentée de façons différentes. Tversky et Kahneman (1981) ont montré que des choix entre traitements changent selon qu'on annonce des personnes qui seront **sauvées** ou des personnes qui **mourront**, à données égales. Présenter sous un jour, c'est légitime ; cacher qu'on le fait, non." },
            { titre: "La définition persuasive", t: "Charles Stevenson (*Ethics and Language*, 1944) appelle ainsi une définition qui garde la charge émotive d'un mot en changeant sa portée : on rebaptise pour faire approuver ou condamner. Elle rejoint la dissociation de Perelman." },
          ],
        },
        {
          b: "ex",
          titre: "même appel, deux usages",
          t: [
            "**Honnête** : « Voici un chiffre vérifiable : trois urgences ont fermé en dix ans. Je comprends que cela vous inquiète. Voici d'où il vient. »",
            "**Manipulateur** : « Tout le monde sait qu'ils veulent fermer vos urgences. N'attendez pas : signez maintenant. » Le fait est absent, l'urgence inventée, la possibilité de vérifier supprimée.",
          ],
        },
        {
          b: "piege",
          titre: "croire qu'on ne manipule pas parce qu'on est sincère",
          t: "On peut manipuler de bonne foi, par un cadrage trop favorable ou un choix de faits partiel (voir les sophismes de la cueillette de cerises dans « Les sophismes : les reconnaître, y répondre »). Le critère est le **respect de l'autre** et la **transparence de la méthode**, pas ton intention seule.",
        },
      ],
    },
    {
      id: "figures",
      titre: "Les figures qui argumentent",
      blocs: [
        {
          b: "p",
          t: "Les figures ne sont pas seulement des ornements. Perelman et Olbrechts-Tyteca disent qu'une figure est **argumentative** quand elle produit un **changement de perspective** qui oriente le jugement, et qu'elle reste un simple ornement quand l'auditoire la reçoit comme tel. Voici quelques figures qui font un travail d'argument.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La question rhétorique", t: "Une question dont la réponse est posée comme évidente : « Qui peut sérieusement nier que… ? » Elle **extorque** un accord sans l'argumenter. **Parade** : y répondre, calmement, en donnant la réponse qu'elle croit exclue." },
            { titre: "La prétérition", t: "On dit une chose en prétendant ne pas la dire : « Je ne parlerai pas de son échec de l'an dernier. » **Parade** : la nommer comme un coup, sans s'y enfermer." },
            { titre: "La concession", t: "Accorder un point pour mieux reprendre : « Certes, le projet est coûteux ; mais… ». Elle montre l'**équité** de l'orateur (ethos) et désarme une objection. C'est l'emploi de « mais » vu plus haut." },
            { titre: "La prolepse (anticipation)", t: "Nommer l'objection avant l'adversaire et y répondre : « On me dira que… ». Elle prend l'initiative, c'est la forme rhétorique de la réfutation anticipée." },
            { titre: "L'antithèse", t: "Opposer deux termes dans une même phrase : « Ce n'est pas l'argent qui manque, c'est la volonté. » Elle fixe le choix en deux pôles." },
            { titre: "La gradation", t: "Une série d'énoncés de force croissante : « Il a menti, il a triché, il a ruiné des familles. » Elle utilise l'échelle argumentative." },
            { titre: "La litote", t: "Dire moins pour faire entendre plus : « Ce n'est pas un mauvais projet. » Elle suppose que l'auditoire rétablisse la force." },
            { titre: "La métaphore", t: "Une analogie condensée : « Un procès-fleuve. » Elle impose un cadre (le fleuve : un flux irrésistible) et peut fonder un argument sans le dire." },
          ],
        },
        {
          b: "rem",
          titre: "juger une figure",
          t: "Une figure est bonne quand elle **sert** un argument qu'on pourrait énoncer à découvert. Elle est suspecte quand elle remplace l'argument : la question rhétorique qui prend la place d'une preuve, la métaphore qu'on ne peut contester sans passer pour naïf. Demande-toi : « Si je dis la même chose sans figure, est-ce encore convaincant ? »",
        },
      ],
    },
    {
      id: "khitaba",
      titre: "La khaṭāba dans la tradition arabe, et Ibn Rushd",
      blocs: [
        {
          b: "p",
          t: "La rhétorique arabe se présente sous **deux traditions** qu'il faut distinguer. La première prolonge Aristote : la **khaṭāba** (on trouve aussi la graphie khiṭāba ; on écrit khaṭāba, comme dans le chapitre « Les cinq arts ») fait partie de la **logique**. La seconde est littéraire : la **balāgha**, l'art de l'éloquence.",
        },
        {
          b: "histoire",
          titre: "la khaṭāba logique",
          t: "Dans la tradition qui passe par Alexandrie et Bagdad, la *Rhétorique* et la *Poétique* d'Aristote sont **rattachées à l'Organon** : on les compte parmi les arts du raisonnement. Al-Fārābī consacre des écrits à la khaṭāba, Ibn Sīnā en fait une partie de la logique du *Shifāʾ*, Ibn Rushd rédige un commentaire moyen de la *Rhétorique*. Pour les prémisses de cet art (maqbūlāt et maẓnūnāt) et son but, l'iqnāʿ, on renvoie au chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) », sans le répéter. Le **qiyās khaṭābī** est l'enthymème, et le **tamthīl** est rapproché de l'exemple.",
        },
        {
          b: "histoire",
          titre: "la balāgha",
          t: "L'autre tradition naît de l'étude de la langue et de la littérature. Al-Jāḥiẓ (m. 255/868) compose *al-Bayān wa-l-tabyīn*, sur l'éloquence et les orateurs. ʿAbd al-Qāhir al-Jurjānī (XIᵉ siècle) étudie la construction des phrases dans les *Dalāʾil al-iʿjāz*, et al-Sakkākī (m. 626/1229) systématise, dans le *Miftāḥ al-ʿulūm*, les sciences des **maʿānī** et du **bayān**, auxquelles la tradition ultérieure joint le **badīʿ**. Ces disciplines étudient l'adaptation de la parole à la situation et les figures. Elles ressemblent à l'élocution des Latins, sans être la même chose que la rhétorique aristotélicienne.",
        },
        {
          b: "h",
          t: "La lecture d'Ibn Rushd de 16:125",
        },
        {
          b: "p",
          t: "Dans le *Faṣl al-maqāl* (« Discours décisif », vers 1179-1180), Ibn Rushd cite 16:125 : « Appelle au chemin de ton Seigneur par la sagesse (*bi-l-ḥikma*) et la belle exhortation (*al-mawʿiẓa al-ḥasana*), et discute avec eux de la manière la plus belle (*jādilhum bi-llatī hiya aḥsan*) » (le texte arabe est donné dans le chapitre « Débattre : l'art de la controverse »). Il y lit **trois méthodes**, qui répondent à **trois catégories d'âmes** et aux **trois manières d'assentiment**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La sagesse : le burhān", t: "La **démonstration**, pour ceux qui sont capables de preuves certaines : l'élite savante." },
            { titre: "La belle exhortation : la khaṭāba", t: "La **rhétorique**, qui persuade par l'exemple, le propos reçu, l'émotion juste : le plus grand nombre." },
            { titre: "La discussion de la meilleure manière : le jadal", t: "La **dialectique**, qui argumente à partir de ce qui est admis, pour ceux qui n'acceptent pas la rhétorique seule et n'ont pas la démonstration." },
          ],
        },
        {
          b: "p",
          t: "D'après cette lecture, le Coran emploie les trois manières, et on doit adapter la méthode à l'interlocuteur, sous peine de le perdre : donner la démonstration à qui ne la suit pas, ou la rhétorique à qui exige la preuve. On retrouve l'**auditoire** de Perelman (partir de ce que l'interlocuteur admet) et la règle de **29:46** (partir de ce qui est commun).",
        },
        {
          b: "rem",
          titre: "une lecture parmi d'autres",
          t: "C'est une **lecture philosophique**, propre à Ibn Rushd. Les commentaires classiques lisent souvent la sagesse comme la révélation ou la preuve solide, l'exhortation comme le rappel, et le jadal comme la controverse courtoise. On cite parfois Fakhr al-Dīn al-Rāzī parmi ceux qui proposent une répartition voisine entre catégories de personnes. Retiens que la logique de l'argumentation y trouve un point d'ancrage dans le texte révélé, sans que cette lecture soit la seule possible.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : trois **genres** (délibératif, judiciaire, épidictique) ; trois **preuves** (ethos, pathos, logos) ; **enthymème** et **exemple** ; **lieux** communs et propres.",
            "Les Latins : **cinq tâches** (invention, disposition, élocution, mémoire, action) et **parties du discours** (exorde, narration, confirmation, réfutation, péroraison).",
            "Perelman : l'**auditoire** (particulier et universel), l'**accord préalable**, trois familles d'arguments (quasi logiques, fondés sur la structure du réel, qui la fondent) et la **dissociation**.",
            "Ducrot et Anscombre : la langue **oriente** ; mais, pourtant, même, d'ailleurs, puisque, peu et un peu ; les **échelles** se renversent par la négation.",
            "Persuader sans manipuler : vérité, pertinence de l'émotion, transparence, autonomie, réciprocité. Les figures argumentent quand on pourrait dire la même chose à découvert.",
            "La khaṭāba arabe prolonge Aristote dans l'Organon ; Ibn Rushd lit 16:125 comme burhān, khaṭāba et jadal, selon trois catégories de personnes.",
          ],
        },
      ],
    },
  ],
  exercices: ([
    // Niveau 1
    qcm("r1", 1, ["genres"], "Un discours pour accuser ou défendre quelqu'un devant des juges relève de quel genre ?", [
      o("Le délibératif.", "Il conseille ou déconseille une action devant une assemblée, en regardant le futur."),
      o("Le judiciaire.", "Il accuse ou défend, regarde le passé et se mesure au juste et à l'injuste.", true),
      o("L'épidictique.", "Il loue ou blâme devant des spectateurs, en regardant surtout le présent."),
    ]),
    qcm("r2", 1, ["preuves"], "Que désigne l'ethos chez Aristote ?", [
      o("L'émotion de l'auditoire.", "C'est le pathos."),
      o("Le caractère de l'orateur tel qu'il apparaît dans le discours.", "L'orateur est digne de confiance quand il paraît sage, honnête et bienveillant.", true),
      o("Le raisonnement du discours.", "C'est le logos."),
    ]),
    vf("r3", 1, ["preuves"], "Le pathos consiste à disposer l'auditoire dans un certain état affectif, parce que l'on ne juge pas de la même manière affligé ou joyeux.", true, "C'est la définition aristotélicienne du pathos : l'état de l'auditoire."),
    qcm("r4", 1, ["cinqparties"], "Quelle partie de l'art consiste à ordonner ce qu'on a trouvé ?", [
      o("L'invention.", "Elle consiste à trouver ce qu'on dira."),
      o("La disposition.", "Elle organise les parties du discours et l'ordre des arguments.", true),
      o("L'élocution.", "Elle met en mots (termes, figures, ton)."),
      o("La mémoire.", "Elle consiste à retenir le discours."),
    ]),
    qcm("r5", 1, ["discours"], "Quelle partie du discours cherche d'abord à rendre l'auditoire attentif et bienveillant ?", [
      o("L'exorde.", "C'est l'entrée en matière, avec la captatio benevolentiae.", true),
      o("La confirmation.", "Elle présente les preuves."),
      o("La péroraison.", "Elle conclut en récapitulant et en émouvant."),
    ]),
    vf("r6", 1, ["khitaba"], "Dans la tradition arabe issue d'Alexandrie et de Bagdad, la Rhétorique d'Aristote est rattachée à l'Organon, donc à la logique.", true, "La khaṭāba y est comptée parmi les arts du raisonnement, aux côtés de la démonstration, de la dialectique et de la poétique."),
    nb("r7", 1, ["cinqparties"], "Combien de parties (tâches) la tradition latine distingue-t-elle dans l'art de l'orateur ?", 5, "Cinq : invention, disposition, élocution, mémoire, action."),
    // Niveau 2
    qcm("r8", 2, ["genres"], "Un éloge funèbre relève de quel genre ?", [
      o("Le délibératif.", "Il ne conseille pas d'action."),
      o("L'épidictique.", "Il loue devant des spectateurs, en regardant le beau et l'honorable.", true),
      o("Le judiciaire.", "Il ne juge ni n'accuse."),
    ]),
    qcm("r9", 2, ["preuves"], "« Je suis médecin depuis vingt ans » : à quelle preuve appartient cette phrase ?", [
      o("Au logos.", "Elle n'avance pas de raisonnement."),
      o("Au pathos.", "Elle ne vise pas une émotion."),
      o("À l'ethos.", "Elle établit la compétence (sagesse pratique) de l'orateur.", true),
    ]),
    qcm("r10", 2, ["preuves"], "« Imaginez l'angoisse de ces parents devant la porte fermée » : de quelle preuve s'agit-il ?", [
      o("Du pathos.", "On cherche à faire éprouver crainte et compassion.", true),
      o("De l'ethos.", "Il ne s'agit pas de la crédibilité de l'orateur."),
      o("Du logos.", "Aucun raisonnement n'est avancé."),
    ]),
    qcm("r11", 2, ["enthymeme"], "« Elle a de la fièvre : elle est donc malade. » Que caractérise cet énoncé ?", [
      o("Un syllogisme complet à trois propositions.", "Il n'en a que deux explicites."),
      o("Un enthymème : une prémisse (« qui a de la fièvre est malade ») est sous-entendue.", "C'est le syllogisme rhétorique, qui compte sur l'auditoire pour fournir la prémisse manquante.", true),
      o("Un exemple.", "On ne passe pas d'un cas à un autre."),
    ]),
    qcm("r12", 2, ["connecteurs"], "« Il fait beau, mais j'ai du travail. » Vers quelle conclusion cet énoncé oriente-t-il ?", [
      o("Sortons.", "C'est la conclusion à laquelle conduit le premier membre, que « mais » écarte."),
      o("Je ne sors pas.", "Le segment qui suit « mais » l'emporte.", true),
      o("Il n'y a aucune orientation.", "Le « mais » donne bien une orientation, c'est sa fonction."),
    ]),
    vf("r13", 2, ["auditoire"], "Chez Perelman, l'auditoire universel est l'ensemble des personnes présentes dans la salle.", false, "Non : c'est l'humanité raisonnable, telle que l'orateur se la représente. Les personnes présentes forment l'auditoire particulier."),
    qcm("r14", 2, ["figures"], "« Je ne parlerai pas de son échec de l'an dernier. » Quelle figure est-ce ?", [
      o("La litote.", "Elle dit moins pour faire entendre plus."),
      o("La concession.", "Elle accorde un point à l'adversaire."),
      o("La prétérition.", "On dit la chose en prétendant ne pas la dire.", true),
    ]),
    vf("r15", 2, ["rushd"], "Selon la lecture d'Ibn Rushd, 16:125 distingue trois méthodes : la démonstration, la rhétorique et la dialectique.", true, "Il lit la sagesse comme le burhān, la belle exhortation comme la khaṭāba et la discussion de la meilleure manière comme le jadal."),
    // Niveau 3
    qcm("r16", 3, ["enthymeme"], "Aristote raisonne : Pisistrate et Théagène ont demandé une garde avant de devenir tyrans ; Denys en demande une ; donc Denys vise la tyrannie. Quel type de raisonnement est-ce ?", [
      o("Un exemple (paradeigma) : d'un cas particulier à un autre.", "C'est l'induction rhétorique, qui va du semblable au semblable sans règle générale énoncée.", true),
      o("Un syllogisme démonstratif.", "Il n'y a pas de prémisses certaines."),
      o("Un enthymème par signe nécessaire.", "Ce n'est pas un signe."),
    ]),
    qcm("r17", 3, ["lieux"], "« Si même les experts se trompent, le public se trompera à plus forte raison. » Quel lieu est utilisé ?", [
      o("Le plus et le moins (a fortiori).", "On passe du cas le moins probable au plus probable.", true),
      o("Les contraires.", "Aucun contraire n'est invoqué."),
      o("Le jugement antérieur.", "Aucune décision passée n'est citée."),
    ]),
    qcm("r18", 3, ["accord"], "Dans les accords préalables de Perelman, où range-t-on les valeurs ?", [
      o("Parmi les objets d'accord concernant le réel, avec les faits.", "Les faits, vérités et présomptions touchent le réel."),
      o("Parmi les objets d'accord concernant le préférable, avec les hiérarchies et les lieux.", "Valeurs, hiérarchies de valeurs et lieux forment l'accord sur le préférable.", true),
      o("Parmi les techniques de dissociation.", "La dissociation est une technique, non un point de départ."),
    ]),
    qcm("r19", 3, ["quasi"], "« Tu as puni Léa pour son retard ; Maxime est arrivé aussi tard : punis-le de même. » À quelle famille appartient cet argument ?", [
      o("Quasi logique : règle de justice.", "Il demande de traiter de la même façon des cas de même catégorie.", true),
      o("Fondé sur la structure du réel.", "Il ne s'appuie pas sur une liaison de cause ou de coexistence."),
      o("Qui fonde la structure du réel.", "Il ne crée pas de règle nouvelle."),
    ]),
    qcm("r20", 3, ["reel"], "« Interdisons ce produit : voyez les accidents qu'il a causés. » Quel argument est-ce ?", [
      o("Pragmatique, fondé sur la structure du réel (succession).", "On juge la chose à ses conséquences.", true),
      o("Une analogie.", "Aucune relation de proportion n'est posée."),
      o("Une dissociation.", "Aucune notion n'est scindée."),
    ]),
    qcm("r21", 3, ["fondant"], "« Un parti sans programme est à la politique ce qu'un navire sans cap est à la mer. » Que reconnais-tu ?", [
      o("Une illustration.", "Une illustration appuie une règle déjà admise."),
      o("Une analogie, avec un thème et un phore.", "« A est à B ce que C est à D » : le thème est le rapport parti-politique, le phore le rapport navire-mer.", true),
      o("Un argument quasi logique.", "Il n'y a pas d'incompatibilité ni d'identité."),
    ]),
    qcm("r22", 3, ["dissociation"], "« Ce n'est pas du courage, c'est de la témérité. » Quelle technique ?", [
      o("La dissociation apparence/réalité.", "La notion de courage est scindée en un courage apparent (témérité) et un courage réel.", true),
      o("La règle de justice.", "Aucun cas semblable n'est comparé."),
      o("L'argument d'autorité.", "Aucune autorité n'est invoquée."),
    ]),
    qcm("r23", 3, ["connecteurs"], "« Tout le monde est venu, même le directeur. » Que fait « même » ?", [
      o("Il présente la venue du directeur comme l'argument le plus fort de la classe.", "« Même X » désigne l'élément le plus probant, supposant les autres acquis.", true),
      o("Il ajoute un argument secondaire.", "C'est le rôle de « d'ailleurs »."),
      o("Il inverse l'orientation.", "Il garde l'orientation et marque le sommet de l'échelle."),
    ]),
    qcm("r24", 3, ["echelles"], "« Il reste un peu de café » et « il reste peu de café » : que dire ?", [
      o("Les deux phrases ont la même orientation.", "Ce n'est pas le cas."),
      o("« Un peu » oriente vers la possibilité de servir, « peu » vers la restriction.", "Même quantité éventuelle, orientations opposées : c'est l'exemple classique de Ducrot.", true),
      o("« Peu » et « un peu » sont des synonymes.", "Leurs orientations diffèrent."),
    ]),
    qcm("r25", 3, ["discours"], "Quelle partie du discours expose les faits utiles à la cause ?", [
      o("La narration.", "Elle expose les faits en étant claire, brève, vraisemblable.", true),
      o("La réfutation.", "Elle répond aux arguments adverses."),
      o("L'exorde.", "Il ouvre le discours sans exposer les faits."),
    ]),
    vf("r26", 3, ["manipulation"], "Selon Aristote, il est légitime de pousser le juge à la colère ou à la pitié pour fausser son jugement.", false, "Au début de la Rhétorique, il critique les manuels qui ne traitent que des passions : il juge mauvais de fausser le juge."),
    // Niveau 4
    qcm("r27", 4, ["auditoire", "accord"], "Selon Perelman, quelle est la différence entre convaincre et persuader ?", [
      o("Convaincre vise l'auditoire universel, persuader un auditoire particulier.", "L'argumentation qui prétend valoir pour tout être de raison convainc ; celle qui ne vaut que pour un public précis persuade.", true),
      o("Convaincre est plus rapide que persuader.", "Il n'est pas question de vitesse."),
      o("Persuader vise la raison et convaincre l'émotion.", "C'est l'inverse de la distinction habituelle chez Perelman."),
    ]),
    qcm("r28", 4, ["quasi", "reel"], "« Tu dis qu'il faut épargner l'eau, et tu laves ta voiture tous les jours. » Quel type d'argument ?", [
      o("Quasi logique : incompatibilité entre une thèse et un acte.", "On oppose les deux comme contradictoires.", true),
      o("Qui fonde la structure du réel.", "Il ne crée pas de règle."),
      o("Une analogie.", "Aucune proportion n'est énoncée."),
    ]),
    qcm("r29", 4, ["reel"], "Les liaisons de coexistence (personne et ses actes, autorité, groupe et membres) appartiennent à quelle famille ?", [
      o("Aux arguments quasi logiques.", "Les quasi logiques regroupent identité, incompatibilité, transitivité, etc."),
      o("Aux arguments fondés sur la structure du réel.", "Elles se joignent aux liaisons de succession dans cette famille.", true),
      o("À la dissociation.", "La dissociation sépare, elle ne lie pas."),
    ]),
    qcm("r30", 4, ["fondant"], "Quelle est la différence entre exemple et illustration chez Perelman ?", [
      o("L'exemple fonde une règle ; l'illustration appuie une règle déjà admise.", "C'est la distinction du Traité.", true),
      o("L'exemple est vrai ; l'illustration est fausse.", "Le critère n'est pas la vérité."),
      o("Les deux désignent la même chose.", "Elles remplissent des fonctions différentes."),
    ]),
    qcm("r31", 4, ["echelles"], "Pour la conclusion « on peut se baigner » (20 < 25 < 30 degrés), quel énoncé est l'argument le plus fort contre la baignade ?", [
      o("« Il ne fait pas 25 degrés. »", "Ne pas atteindre 25 laisse encore la possibilité de 22 ou 24."),
      o("« Il ne fait pas 20 degrés. »", "Ne pas atteindre 20 entraîne a fortiori qu'on n'atteint pas 25 : l'échelle se renverse.", true),
      o("« Il fait 30 degrés. »", "C'est l'argument le plus fort pour la conclusion contraire."),
    ]),
    qcm("r32", 4, ["connecteurs"], "« Je n'y vais pas : il pleut, et d'ailleurs je suis fatigué. » Que fait « d'ailleurs » ?", [
      o("Il inverse l'orientation.", "L'argument ajouté va dans le même sens."),
      o("Il ajoute un argument de même orientation, présenté comme un renfort.", "C'est son rôle, et l'argument ajouté est souvent la raison principale.", true),
      o("Il introduit une concession.", "Il n'accorde rien à l'adversaire."),
    ]),
    qcm("r33", 4, ["manipulation"], "Un site écrit : « Plus que 2 chambres à ce prix ! » alors qu'il en reste quarante. Quel levier de Cialdini est détourné ?", [
      o("L'autorité.", "Aucune autorité n'est invoquée."),
      o("La rareté, par une fausse rareté.", "Le levier est honnête si le chiffre est vrai ; il devient manipulation si on l'invente.", true),
      o("La réciprocité.", "Rien n'est offert en retour."),
    ]),
    qcm("r34", 4, ["figures"], "Comment répondre à une question rhétorique comme « Qui peut sérieusement nier que ce projet est bon ? » ?", [
      o("Ne rien dire, pour ne pas paraître agressif.", "Se taire peut passer pour un accord."),
      o("Répondre calmement en donnant la réponse qu'elle croit exclue, avec ses raisons.", "On désamorce l'accord extorqué en le soumettant à la discussion.", true),
      o("Répondre par une autre question rhétorique.", "Tu entrerais dans le même procédé sans argumenter."),
    ]),
    qcm("r35", 4, ["khitaba", "rushd"], "Dans la lecture d'Ibn Rushd de 16:125, à quel art correspond la « belle exhortation » (al-mawʿiẓa al-ḥasana) ?", [
      o("Au burhān.", "Le burhān correspond à la sagesse."),
      o("Au jadal.", "Le jadal correspond à la discussion de la meilleure manière."),
      o("À la khaṭāba.", "La rhétorique persuade le plus grand nombre par l'exhortation.", true),
    ]),
    // Niveau 5
    qcm("r36", 5, ["connecteurs", "echelles"], "« Le projet est cher, mais il est utile ; d'ailleurs même ses adversaires le reconnaissent. » Quelles analyses sont justes ?", [
      o("« Mais » donne l'avantage à « il est utile » : l'énoncé oriente vers l'adoption.", "Le segment qui suit « mais » l'emporte.", true),
      o("« D'ailleurs » ajoute un argument de même orientation, orienté vers l'adoption.", "Il renforce « il est utile », ce qu'il vient appuyer.", true),
      o("« Même » présente la reconnaissance par les adversaires comme l'argument le plus fort de la série.", "Celle des adversaires est la plus inattendue, donc la plus probante.", true),
      o("« Cher » l'emporte sur « utile », car il vient en premier.", "C'est l'inverse : avec « mais », le dernier segment l'emporte."),
    ], true),
    qcm("r37", 5, ["accord", "dissociation", "manipulation"], "Un homme politique renomme une taxe « contribution solidaire » pour la faire accepter. Quelles analyses sont justes ?", [
      o("C'est une définition persuasive : on garde la charge émotive d'un mot en changeant sa portée.", "Stevenson décrit exactement ce procédé.", true),
      o("C'est une manipulation possible, si le changement de nom cache la nature de la mesure.", "Le critère est la transparence : l'auditoire pourrait-il voir et discuter le procédé ?", true),
      o("C'est une preuve logique de la valeur de la mesure.", "Un changement de nom ne prouve rien sur la mesure."),
      o("C'est un argument qui fonde la structure du réel par exemple.", "Aucun cas particulier n'est invoqué."),
    ], true),
    qcm("r38", 5, ["rushd", "khitaba"], "Quelle formulation décrit correctement le statut de la lecture d'Ibn Rushd de 16:125 ?", [
      o("C'est la seule interprétation admise par les exégètes.", "Les commentaires classiques lisent souvent le verset autrement."),
      o("C'est une lecture philosophique, qui répartit les trois méthodes sur trois catégories de personnes ; d'autres commentateurs ont proposé des répartitions voisines.", "Le verset reste ouvert à plusieurs lectures ; celle-ci relie le texte à la logique des cinq arts.", true),
      o("C'est une lecture qui nie toute place à la rhétorique dans le Coran.", "C'est le contraire : la rhétorique y est l'art de la belle exhortation."),
    ]),
    qcm("r39", 5, ["lieux", "enthymeme"], "Parmi ces affirmations sur les lieux et les enthymèmes chez Aristote, lesquelles sont justes ?", [
      o("Les trois lieux communs de base sont le possible et l'impossible, le fait advenu ou à venir, et la grandeur.", "Ce sont les lieux communs de II, 19.", true),
      o("L'enthymème a pour prémisses des vraisemblables ou des signes.", "C'est sa définition ; il laisse souvent une prémisse sous-entendue.", true),
      o("Le chapitre II, 24 traite des enthymèmes apparents.", "Il traite des raisonnements qui ont l'air de preuves sans en être.", true),
      o("Les lieux ne servent qu'au genre judiciaire.", "Les lieux communs servent aux trois genres."),
    ], true),
    qcm("r40", 5, ["cinqparties", "discours", "genres"], "Un orateur prépare un discours délibératif sur une dépense publique. Quelle règle s'applique ?", [
      o("Il doit absolument inclure une narration détaillée du passé.", "Dans le délibératif, on traite du futur : la narration peut manquer ou être brève."),
      o("Il peut réduire la narration, car il traite du futur ; en revanche, il soigne l'invention (les conséquences, l'utile) et la disposition.", "Le délibératif se mesure à l'utile et regarde le futur ; la narration y est moins nécessaire.", true),
      o("Il n'a pas besoin d'ordre ni d'exorde.", "Les cinq tâches et les parties du discours s'appliquent à tous les genres."),
    ]),
  ] as Exercice[]),
};
