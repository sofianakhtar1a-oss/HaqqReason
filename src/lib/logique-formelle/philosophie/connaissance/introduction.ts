import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const introduction: Chapitre = {
  id: "introduction",
  titre: "Introduction : questions, vocabulaire et histoire de la théorie de la connaissance",
  resume:
    "Ce qu'est la théorie de la connaissance, comment la distinguer de l'épistémologie et de l'herméneutique, comment elle est née et s'est séparée des sciences, puis un lexique critique des notions de base : phénomène, noumène, objectivité, entendement, concept, jugement.",
  notions: [
    { id: "theorie", nom: "La théorie de la connaissance : étymologie, epistèmè, doxa, technè" },
    { id: "trois-etudes", nom: "Gnoséologie, épistémologie, herméneutique et faux amis anglais" },
    { id: "histoire", nom: "Histoire : philosophie du fondement, division du travail, naturalisation" },
    { id: "gellner", nom: "La genèse sociologique de Gellner et les trois démarcations" },
    { id: "tacite", nom: "Désespoir cognitif, savoir tacite et savoir pratique (Oakeshott, Polanyi, Ryle)" },
    { id: "phenomene", nom: "Phénomène, noumène, aphénoménie, métempirique" },
    { id: "objectivite", nom: "Objectivité, subjectivité, perspectivisme, solipsisme" },
    { id: "entendement", nom: "Entendement, concept, catégories, aperception, abstraction" },
    { id: "representation", nom: "Représentation, species, prolepse, idées adventices" },
    { id: "jugement", nom: "Jugement, analyse et synthèse, subsomption" },
    { id: "methodes", nom: "Maïeutique, scolastique, éclectisme, zététique, agnosticisme" },
    { id: "polemique", nom: "Hypostase, sophisme ad hominem, néologismes et notions spéculatives" },
    { id: "validite", nom: "Validité et solidité, contexte de découverte et de justification" },
  ],
  sections: [
    {
      id: "question",
      titre: "Qu'est-ce que la théorie de la connaissance ?",
      blocs: [
        {
          b: "p",
          t: "Tu sais que Paris est en France, que l'eau bout à cent degrés au niveau de la mer, que deux et deux font quatre. Tu crois aussi des choses que tu ne sais pas : que demain sera ensoleillé, que tel candidat l'emportera. Entre les deux, quelque chose change, et c'est là que commence la **théorie de la connaissance**. Elle ne cherche pas à savoir *quoi* penser du monde (c'est l'affaire des sciences et des autres branches de la philosophie), mais *ce que c'est que savoir*, d'où vient ce savoir, ce qui le justifie et jusqu'où il va.",
        },
        {
          b: "def",
          titre: "théorie de la connaissance",
          t: [
            "La **théorie de la connaissance** est la branche de la philosophie qui étudie la connaissance elle-même : sa nature, ses sources, ses conditions de validité, ses limites et ses degrés.",
            "Elle ne produit pas de connaissances particulières sur les astres ou les cellules : elle examine ce que l'on fait quand on prétend connaître quoi que ce soit.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Qu'est-ce que savoir ?", t: "Croyance, vérité, justification, certitude ; la définition de la connaissance et les cas qui la mettent en défaut. Voir le chapitre « Savoir, croyance, vérité : définir la connaissance »." },
            { titre: "D'où vient le savoir ?", t: "Sens, raison, mémoire, témoignage ; l'a priori et l'a posteriori, l'innéité. Voir « Les sources du savoir : perception, raison, a priori et innéité »." },
            { titre: "Qu'est-ce qui le justifie ?", t: "La régression des raisons, le fondationnalisme, le cohérentisme, les procédures de preuve. Voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »." },
            { titre: "Jusqu'où va-t-il ?", t: "Scepticisme, finitude, faillibilisme, relativisme, acceptabilité rationnelle. Voir « Finitude cognitive et faillibilisme » et « Scepticisme, doute et relativisme »." },
          ],
        },
        { b: "h", t: "Le mot : epistèmè et logos" },
        {
          b: "def",
          titre: "épistémologie (étymologie)",
          t: [
            "Le mot **épistémologie** est formé sur deux mots grecs : *epistèmè* (science, savoir établi) et *logos* (discours, étude). Il signifie donc littéralement « discours sur le savoir » ou « étude de la science ».",
            "Cette double lecture (le savoir en général, la science en particulier) explique que le mot ait pris des sens différents selon les langues : voir plus bas « Gnoséologie, épistémologie, herméneutique ».",
          ],
        },
        {
          b: "p",
          t: "Chez Platon et Aristote, *epistèmè* ne veut pas dire n'importe quel savoir. C'est un savoir **établi, fondé sur des raisons, qui porte sur ce qui ne peut pas être autrement**. Il s'oppose à deux autres choses, qu'il faut garder en tête pour tout le domaine.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Epistèmè : le savoir démontré", t: "Le certain et le fondé. Chez Aristote (Seconds Analytiques), c'est le savoir qui connaît la cause et la nécessité de ce qu'il énonce, et qui s'obtient par démonstration." },
            { titre: "Doxa : l'opinion", t: "Le douteux et le non fondé : ce qui paraît vrai sans qu'on puisse l'établir. Dans la République (V, 476-480), Platon la place entre l'ignorance et le savoir ; dans le Ménon (97-98), il distingue l'opinion vraie du savoir, qui est une opinion vraie « liée » par le raisonnement sur la cause." },
            { titre: "Technè : l'art, le savoir-faire", t: "Une compétence réglée, qui sait produire quelque chose (soigner, bâtir). Elle repose sur des règles et une expérience, mais son but est de fabriquer, non de contempler." },
          ],
        },
        {
          b: "rem",
          t: "L'opposition de l'*epistèmè* et de la *doxa* est dite « classique » parce qu'elle structure toute la tradition : le certain et le fondé d'un côté, le douteux et le non fondé de l'autre. Tu la retrouveras, avec ses nuances, dans le chapitre « Savoir, croyance, vérité : définir la connaissance » (l'échelle des degrés du connaître) et, dans la tradition islamique, dans les couples *ʿilm* (savoir) et *ẓann* (opinion probable) du manṭiq : voir, dans la logique « La logique arabe classique (manṭiq) », le chapitre « Concept et jugement ».",
        },
        {
          b: "histoire",
          titre: "Platon et l'amour de l'opinion",
          t: "Dans la République (V, 480a), Platon appelle *philodoxoi* (« amoureux de l'opinion ») ceux qui s'attachent aux apparences multiples, et les oppose aux *philosophes*, amoureux du savoir. Le mot « philodoxe » désigne donc, au sens établi, celui qui aime l'opinion plutôt que le savoir. La source d'où sont tirés certains lexiques modernes donne ailleurs un autre sens (contraction de « philosophie » et d'« orthodoxie ») : cet emploi est propre à son auteur, et seul le sens platonicien est attesté.",
        },
        {
          b: "retenir",
          t: [
            "La théorie de la connaissance étudie ce qu'est savoir, d'où vient le savoir, ce qui le justifie et où il s'arrête.",
            "Epistèmè (savoir établi) s'oppose à doxa (opinion) et se distingue de technè (art, savoir-faire).",
            "Cette opposition classique du certain-fondé au douteux-non fondé est le point de départ de tout le domaine.",
          ],
        },
      ],
    },
    {
      id: "trois-etudes",
      titre: "Gnoséologie, épistémologie, herméneutique",
      blocs: [
        {
          b: "p",
          t: "Trois mots circulent pour parler de réflexion sur le savoir. Ils se recouvrent et se chevauchent, et leur usage varie selon les pays et les auteurs. Voici d'abord la répartition que propose un vocabulaire critique, puis les réserves nécessaires.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Épistémologie : l'étude critique des savoirs scientifiques", t: "Elle examine les méthodes, les principes et les résultats des sciences, après coup : c'est l'étude critique du savoir constitué, donc a posteriori. En français courant, c'est surtout la philosophie des sciences." },
            { titre: "Gnoséologie : la théorie générale de la connaissance", t: "Formé sur *gnôsis* (connaissance), le mot désigne au sens large (tradition allemande, *Erkenntnistheorie*) la théorie générale de la connaissance : nature, propriétés, valeurs et limites du connaître et du connaissant. L'auteur du vocabulaire que nous suivons l'emploie dans un sens plus étroit : l'étude critique des connaissances a priori, étendue à l'évolution des théories de l'interprétation et au perspectivisme. Elle touche indirectement la communication des savoirs (langues, logique, sémiotique)." },
            { titre: "Herméneutique : l'art d'interpréter les textes", t: "Du grec *hermèneuein* (interpréter). Art d'interpréter les textes, sacrés ou profanes ; en islam, il rejoint les deux gestes du *tafsīr* (commentaire qui explique le texte) et du *taʾwīl* (interprétation qui remonte au sens second ou dernier). Intérêt apologétique : l'interprétation des textes révélés." },
          ],
        },
        {
          b: "piege",
          titre: "Les faux amis entre l'anglais et le français",
          t: [
            "En **anglais**, *epistemology* désigne la **théorie de la connaissance** : croyance, justification, scepticisme, sources du savoir. C'est le premier sens du mot, qui apparaît en anglais au XIXe siècle.",
            "En **français**, « épistémologie » désigne plutôt la **réflexion sur la connaissance scientifique** (méthodes des sciences, histoire des concepts, statut des théories) ; pour la connaissance en général, on dit « théorie de la connaissance » (ou, plus rarement, « gnoséologie »). Un livre français d'*épistémologie* n'est donc pas un livre anglais d'*epistemology*.",
            "Le site respecte cette division : le domaine « Théorie de la connaissance » traite l'*epistemology* des anglophones ; le domaine « Philosophie des sciences » traite l'épistémologie au sens français.",
          ],
        },
        {
          b: "rem",
          t: "La répartition ci-dessus reste une convention de lexique, non une frontière que tout le monde respecte. Beaucoup d'auteurs emploient « épistémologie » pour les deux. Quand tu lis, demande-toi d'abord de quelle tradition vient le mot. Le chapitre « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies » reprend la question de la place de l'épistémologie dans la philosophie.",
        },
        { b: "h", t: "Gnose, agnosie : une racine, trois sens" },
        {
          b: "p",
          t: "La racine *gnô-* (connaître) produit des mots qu'il faut ne pas mêler. **Agnosie** a trois sens. En **médecine**, c'est l'incapacité de reconnaître un objet malgré une perception intacte (le mot est forgé par Freud en 1891, à propos des troubles de la parole). En **philosophie ancienne**, *agnoia* ou *agnôsia* désigne l'ignorance. Dans un vocabulaire d'auteur, le mot sert à dire l'absence de « vue intérieure », c'est-à-dire la privation de la gnose. Dans ce chapitre, nous ne gardons que les deux premiers. Pour l'agnosticisme (autre mot, autre histoire), voir plus bas.",
        },
        {
          b: "retenir",
          t: [
            "Épistémologie, gnoséologie et herméneutique sont trois études critiques : des savoirs scientifiques, de la connaissance en général, de l'interprétation des textes.",
            "Faux amis : l'*epistemology* anglaise est la théorie de la connaissance ; l'« épistémologie » française est la philosophie des sciences.",
            "Gnoséologie est rare en français courant et prend selon les auteurs un sens large (théorie générale) ou étroit (connaissance a priori).",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "Histoire : de la philosophie du fondement à la division du travail",
      blocs: [
        {
          b: "p",
          t: "Les questions de la théorie de la connaissance sont aussi anciennes que la philosophie : les Grecs distinguent déjà le savoir de l'opinion, les sceptiques doutent des sens, Platon se demande dans le *Ménon* comment chercher ce qu'on ne connaît pas. Mais la théorie de la connaissance comme **discipline séparée** est plus récente, et son histoire s'éclaire par deux récits qui se complètent : celui de la philosophie des sciences, et celui d'un sociologue.",
        },
        { b: "h", t: "Premier récit : le fondement, puis la division du travail" },
        {
          b: "def",
          titre: "division du travail entre sciences et philosophie",
          t: [
            "Quand les sciences se sont émancipées de la philosophie, elles ont gardé les **savoirs positifs** (ce que sont les atomes, la lumière, les espèces). À une discipline plus générale est revenue la **réflexion sur leurs conditions, leurs possibilités et leurs limites** : c'est la **théorie de la connaissance**, à laquelle s'ajoute l'**épistémologie**, constituées entre le XIXe siècle et le début du XXe.",
            "Pour la répartition des mots (théorie de la connaissance, gnoséologie, épistémologie), voir la section précédente « Gnoséologie, épistémologie, herméneutique ».",
          ],
        },
        {
          b: "histoire",
          titre: "La philosophie comme discipline du fondement",
          t: [
            "Une quatrième attitude, parmi celles que les philosophes ont prises face aux sciences, fait de la philosophie la **discipline du fondement** : aux sciences les savoirs particuliers, à la philosophie les conditions générales du savoir. Kant en est le modèle : la *Critique de la raison pure* (1781, remaniée en 1787) cherche les conditions qui rendent possible toute connaissance de la nature.",
            "On retrouve la même ambition chez Descartes, qui veut fonder le savoir sur des certitudes, et chez Locke, qui, dans son *Essai sur l'entendement humain* (1689), veut mesurer ce que l'esprit peut connaître. Le XIXe siècle donne à cette ambition son nom et ses institutions, avec le néokantisme.",
          ],
        },
        {
          b: "piege",
          titre: "Le paradoxe de la tutelle",
          t: "Une philosophie qui voudrait fonder les sciences sans plus rien dire sur le monde finit par en dépendre. Exemple classique : la nature de l'espace, que Kant tenait pour une forme a priori de notre sensibilité, semble dépendre de la géométrie physique et des résultats de la physique. La philosophie qui regrette sa tutelle sur les sciences risque ainsi de se retrouver sous leur dépendance.",
        },
        {
          b: "p",
          t: "Après la séparation, la théorie de la connaissance elle-même est reprise en charge par d'autres disciplines. Trois exemples marquent le siècle suivant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'épistémologie génétique de Piaget", t: "Jean Piaget (1896-1980) étudie comment les connaissances se construisent chez l'enfant et dans l'histoire des sciences : la psychologie génétique prend à son compte une question de la théorie de la connaissance. Voir « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »." },
            { titre: "Sociologie et histoire des sciences", t: "Karl Mannheim (*Idéologie et utopie*, 1929) et Robert K. Merton ouvrent la sociologie de la connaissance et de la science ; l'histoire des sciences montre que les concepts, les critères et les méthodes changent." },
            { titre: "La naturalisation de Quine", t: "Willard Van Orman Quine (« Épistémologie naturalisée », 1969) soutient que la connaissance doit être étudiée comme un phénomène naturel, par les sciences cognitives, et non par une philosophie première. Les avancées de la physique, de la biologie et de la chimie remettent aussi en cause la théorie de la connaissance et l'ontologie héritées. Voir « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »." },
          ],
        },
        { b: "h", t: "Second récit : la genèse de la théorie du savoir chez Gellner" },
        {
          b: "p",
          t: "Le philosophe et anthropologue Ernest Gellner (1925-1995) propose une hypothèse sociologique sur l'**origine** de la théorie de la connaissance. Elle ne dit pas que la théorie du savoir est née des progrès de la physique ; elle dit qu'elle est née d'un problème de confiance.",
        },
        {
          b: "def",
          titre: "le « service de protection du consommateur » (Gellner)",
          t: "Dans les sociétés où existe l'institution du **sage**, il faut distinguer le vrai savoir de l'imposture, car de cette distinction dépend l'accès à une vie vertueuse ou au salut. Ce souci de séparer le vrai du faux savoir joue le rôle d'un service de protection du consommateur, et il stimule la réflexion sur le savoir. Les prétendants concurrents à la sagesse (par exemple les sophistes) obligent à chercher des critères.",
        },
        {
          b: "p",
          t: "Une fois la Révélation monopolisée et codifiée dans des Écritures, la question centrale devient celle de l'**authenticité** du message, du messager, de l'institution ou de la chaîne de transmission. Le critère est alors historique et institutionnel : on authentifie une source et sa transmission, avant d'évaluer une méthode.",
        },
        {
          b: "rem",
          t: "Cette remarque générale de Gellner ne dit pas que l'authentification d'une transmission soit un geste sans méthode. Les disciplines islamiques de la transmission (*isnād*, chaîne de rapporteurs ; *ʿilm al-rijāl*, science des rapporteurs) en sont au contraire une forme très élaborée : la critique des sources y devient une discipline rigoureuse, avant la science moderne. Voir « Témoignage, miracle et preuves de la prophétie en islam ».",
        },
        { b: "h", t: "Trois démarcations qui ne coïncident pas" },
        {
          b: "p",
          t: "Gellner rappelle que la notion de « scientifique » n'a pas toujours été décisive. Elle n'a pas la même extension que « vrai savoir » (opposé à l'opinion), ni que « vraie foi » (dont dépendait le salut). Trois frontières ont tour à tour fait autorité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Vrai savoir contre opinion", t: "La démarcation de Platon : le savoir fondé d'un côté, l'opinion de l'autre." },
            { titre: "Vraie foi contre hérésie", t: "La démarcation des religions révélées : ce que le fidèle doit croire pour son salut, ce qui l'écarte." },
            { titre: "Science contre non-science", t: "La démarcation moderne : ce qui relève d'une méthode scientifique et de ses critères. Voir le domaine « Philosophie des sciences »." },
          ],
        },
        {
          b: "p",
          t: "Ces trois frontières peuvent se recouper en partie mais ne se superposent pas : un énoncé peut être scientifique sans être religieux, religieux sans être scientifique, ou être un savoir vrai sans entrer dans aucune de ces catégories.",
        },
        {
          b: "retenir",
          t: [
            "La théorie de la connaissance comme discipline séparée naît au XIXe siècle de la division du travail : positifs aux sciences, conditions et limites du savoir à la philosophie.",
            "Elle est ensuite reprise par la psychologie génétique (Piaget), la sociologie et l'histoire des sciences, puis naturalisée (Quine).",
            "Gellner voit son origine dans le besoin de distinguer le vrai sage de l'imposteur ; la critique de la transmission des Écritures prolonge ce souci.",
            "Savoir contre opinion, vraie foi contre hérésie, science contre non-science : trois démarcations distinctes.",
          ],
        },
      ],
    },
    {
      id: "desespoir-tacite",
      titre: "Désespoir cognitif et savoir tacite (Gellner, Polanyi)",
      blocs: [
        {
          b: "p",
          t: "Un thème traverse l'histoire du savoir : la lassitude devant les livres, le sentiment que le vrai savoir est ailleurs, dans la pratique, dans le corps, dans une tradition vivante. Gellner l'appelle le **désespoir cognitif**. Il est utile de le connaître pour comprendre les objections à toute théorie qui voudrait tout formaliser.",
        },
        { b: "h", t: "Faust et Oakeshott" },
        {
          b: "histoire",
          titre: "Du Faust de Goethe à Oakeshott",
          t: [
            "Au début du *Faust* de Goethe, le savant désespère des livres : il a tout étudié, et son savoir de lettré ne lui apprend rien d'essentiel. Michael Oakeshott (*Rationalism in Politics*, 1962) en tire une doctrine : le vrai savoir est **pratique**, il se conserve par l'exercice d'une technique, se transmet par une tradition vivante et n'est jamais complètement écrit. L'illusion que le texte abstrait aurait une autorité autonome est ce qu'il appelle, de façon péjorative, le « **rationalisme** ».",
          ],
        },
        {
          b: "p",
          t: "Gellner objecte à Oakeshott quatre choses, dont chacune vaut la peine d'être pesée.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Incohérence** : Oakeshott loue une tradition particulière (la tradition politique anglaise) comme modèle universel, alors que son principe interdit tout principe universel.",
            "**Portée limitée** : sa théorie décrit bien le rapport entre codification et compétence pratique, mais seulement dans les sociétés agraires lettrées.",
            "**Utilité de la règle** : le culte de la règle codifiée peut servir, car il rend les manipulations opportunistes plus difficiles.",
            "**Époque révolue** : que la théorie soit un parasite de la pratique fut vrai jadis ; selon Gellner, « c'est fini ».",
          ],
        },
        { b: "h", t: "Le savoir tacite de Polanyi" },
        {
          b: "def",
          titre: "savoir tacite",
          t: [
            "Le **savoir tacite** (ou savoir personnel) est un savoir qu'on possède et qu'on ne peut pas dire entièrement. Michael Polanyi (*Personal Knowledge*, 1958) en fait le cœur de la connaissance scientifique, et *La dimension tacite* (1966) le résume ainsi : nous savons plus que nous ne pouvons dire.",
            "La perception et l'évaluation d'un problème scientifique demandent un art, un flair (le mot allemand *Fingerspitzengefühl*, « sens du bout des doigts »), qu'on n'acquiert qu'en apprenant auprès d'un maître.",
          ],
        },
        {
          b: "p",
          t: "L'objection est sérieuse pour tout projet de formalisation : si la science repose elle aussi sur un savoir non formulable, aucune théorie de la connaissance ne pourra tout expliciter. Elle ne dit pourtant pas que la science est irrationnelle : elle dit que la rationalité ne se réduit pas à des règles écrites.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Polanyi : le savoir personnel", t: "Il existe un savoir qu'on ne peut pas formaliser entièrement ; on l'acquiert par l'apprentissage auprès d'un maître." },
            { titre: "Ryle : savoir-que et savoir-faire", t: "Gilbert Ryle (*La notion d'esprit*, 1949) distingue *knowing that* (savoir qu'une chose est le cas) et *knowing how* (savoir comment faire) : faire avec compétence n'est pas appliquer une règle que l'on se récite." },
            { titre: "Oakeshott : le vrai savoir est pratique", t: "Ce qui compte se conserve par l'usage et la tradition, non dans un texte." },
          ],
        },
        { b: "h", t: "Science et savoir ordinaire : continuité ou rupture ?" },
        {
          b: "p",
          t: "Pourquoi la question « Qu'est-ce que la science ? » a-t-elle remplacé « Qu'est-ce que la vérité, la sagesse, la connaissance ? » À cause de la singularité du type de savoir produit. La formule ironique « *Extra scientiam nulla salus* » (« hors de la science, point de salut »), calquée sur le vieil adage religieux, en dit la prétention. Feyerabend a lui-même ridiculisé cette attitude dans *Contre la méthode* (1975, traduction française 1979).",
        },
        {
          b: "def",
          titre: "thèse de la continuité",
          t: "La **thèse de la continuité** soutient que le savoir préscientifique (ordinaire) et la science diffèrent par le degré : la science est le savoir ordinaire en plus puissant. Gellner la juge erronée : pour lui ils diffèrent par la **nature** (formalisation, abstraction, caractère transsocial). L'objection du savoir tacite lui répond que la science, elle aussi, repose sur un flair ineffable.",
        },
        { b: "h", t: "Pourquoi un concept s'impose : emprise et charge morale" },
        {
          b: "p",
          t: "Gellner retourne une explication courante. On dit parfois : nous sommes rigides parce que nous sommes platoniciens (nous croyons à des concepts aux contours fixes). Il propose l'inverse : nous devenons platoniciens quand les concepts nous gênent. On ne choisit pas ses concepts à sa guise, de même qu'on agit à sa guise mais qu'on ne veut pas à sa guise. Certains concepts exercent une **emprise compulsive** et portent une **charge morale** positive ou négative.",
        },
        {
          b: "ex",
          titre: "Quand un concept s'impose",
          t: "Soit un concept T défini par trois traits a, b, c. Il s'impose à une communauté quand sa situation sociale, ou la condition humaine, rend important que tel objet ou telle pratique relève ou non de T : on ne peut alors ôter à T sa charge morale par une décision arbitraire. « Scientifique » est de cette sorte : on ne sait pas définir précisément ce que c'est, mais on sait que cela compte.",
        },
        {
          b: "p",
          t: "Cet usage d'un mot sans pouvoir le définir est celui des dialogues socratiques (*Euthyphron*, *Lachès*, *Ménon*) : on cherche la définition de la piété, du courage ou de la vertu alors qu'on emploie couramment ces mots. Le philosophe Peter Geach a nommé « sophisme socratique » l'exigence selon laquelle il faudrait avoir une définition avant de reconnaître des exemples. Gellner parle, lui, de « paradoxe de Socrate ». Ne confonds pas ce phénomène avec le **paradoxe de Ménon** (comment chercher ce qu'on ne connaît pas ?), traité dans la logique « Paradoxes et vérité », chapitre « Paradoxes de la connaissance ».",
        },
        { b: "h", t: "Deux diagnostics voisins : Kant et Bergson" },
        {
          b: "cartes",
          items: [
            { titre: "Le diagnostic kantien", t: "Kant (*Critique de la raison pure*, 1781) mêle l'interdit de transgression et l'éloge de l'audace, dans des limites convenables : l'esprit impose des formes (espace, temps, catégories), la connaissance valable se limite aux phénomènes, et la raison ne doit pas franchir ces limites (antinomies, métaphysique dogmatique)." },
            { titre: "Le diagnostic bergsonien", t: "Bergson (*Essai sur les données immédiates de la conscience*, 1889) : les états dont l'essence est d'être flux (vie, conscience, liberté, durée) échappent à l'intellect, qui saisit ce qui est arrêté ou accompli ; l'intuition seule les perçoit. Comme les valeurs sont liées à la liberté et à la conscience, elles seraient impénétrables à l'intellect." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'intellect ne saisit que ce qui est figé. (prémisse 1)",
            "La liberté et la conscience sont un flux. (prémisse 2)",
            "Les valeurs sont indissociables de la liberté et de la conscience. (prémisse 3)",
            "Donc les valeurs échappent à l'intellect. (conclusion)",
          ],
        },
        {
          b: "rem",
          t: "La conclusion suit si l'on accorde les trois prémisses. La première, thèse bergsonienne de l'intelligence qui « spatialise », est la plus discutable : un intellect qui construit des concepts de processus (la physique du mouvement, par exemple) ne semble pas condamné au figé.",
        },
        {
          b: "retenir",
          t: [
            "Le désespoir cognitif (Faust, Oakeshott) tient que le vrai savoir est pratique et se transmet par tradition ; Gellner en montre les incohérences et les limites.",
            "Polanyi : nous savons plus que nous ne pouvons dire ; Ryle sépare savoir-que et savoir-faire.",
            "La thèse de la continuité (la science est un savoir ordinaire plus puissant) est contestée par Gellner, qui parle de différence de nature.",
            "Employer un mot sans pouvoir le définir est un fait commun (dialogues socratiques) ; il ne faut pas le confondre avec le paradoxe de Ménon.",
          ],
        },
      ],
    },
    {
      id: "lexique-phenomene",
      titre: "Lexique : phénomène, noumène, objectivité, subjectivité",
      blocs: [
        {
          b: "p",
          t: "Les mots de ce lexique viennent surtout de la tradition kantienne et de la phénoménologie, et de deux vocabulaires d'auteur (un « Vocabulaire de métaphysique moderne » et un lexique de « métascience ») qui en proposent des définitions et des variantes. Pour chaque terme, on donne le sens établi d'abord, la proposition de l'auteur ensuite, et les corrections nécessaires.",
        },
        { b: "h", t: "Phénomène et noumène" },
        {
          b: "def",
          titre: "phénomène",
          t: "Du grec *phainomenon* (ce qui apparaît) : ce qui se montre à un sujet. Chez Kant, la connaissance humaine porte sur les **phénomènes**, c'est-à-dire sur les choses telles qu'elles nous apparaissent sous les formes de la sensibilité (espace, temps) et de l'entendement (catégories).",
        },
        {
          b: "def",
          titre: "noumène",
          t: [
            "Du grec *nooumenon* (la chose pensée) : terme d'origine platonicienne, repris par Kant (*Critique de la raison pure*, 1781) pour désigner la chose telle qu'elle est en soi, intelligible mais inconnaissable pour nous, par opposition au phénomène.",
            "Kant distingue deux sens. Au sens **négatif**, le noumène est une chose en soi, non sensible : nous pouvons seulement la penser comme limite de notre connaissance. Au sens **positif**, ce serait l'objet d'une intuition intellectuelle, c'est-à-dire d'une intuition qui produit son objet, ce qui nous est refusé. Le noumène est donc **pensable, non connaissable**.",
          ],
        },
        {
          b: "ex",
          titre: "Le même matin selon les points de vue",
          t: "Un matin de novembre est un front froid pour le météorologue, un risque de grippe pour le médecin, un mouvement de molécules pour le physicien. L'être-là est diversement perçu selon le point de vue, et l'être en soi paraît insaisissable. Arthur Eddington (*La nature du monde physique*, 1928) a donné une image célèbre de cette difficulté : la table solide de l'expérience courante et la table de la physique (surtout du vide, parcouru de particules) sont-elles une même table ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aphénoménie, aphénoménique", t: "Chez l'auteur du vocabulaire : l'aphénoménie est le fait d'être privé de phénomènes ; l'**aphénoménique** est ce qui existe en soi, sans potentialité de se manifester. Son contraire, l'**inphénoménique**, est ce qui est potentiellement phénoménalisable. La **phénoménie** désigne le fait des phénomènes ; l'**épiphénomène** est une phénoménie connexe qui accompagne l'essentiel." },
            { titre: "Phénoménologie : trois sens à ne pas mêler", t: "Au sens de l'auteur : science des phénomènes. Chez Husserl : méthode de description des vécus (*Recherches logiques*, 1900-1901 ; *Idées directrices*, 1913). Chez Hegel : *Phénoménologie de l'esprit* (1807), parcours des figures de la conscience jusqu'au savoir absolu." },
            { titre: "Métempirique", t: "Ce qui est au-delà de toute expérience possible. L'existence en soi ne peut pas être objet d'expérience. Le positivisme logique du Cercle de Vienne, qu'Ayer fit connaître en anglais sans en être membre (*Langage, vérité et logique*, 1936), tient les énoncés métempiriques pour dépourvus de sens, faute de vérification. Objection classique : le critère de vérification n'est lui-même ni vérifiable ni tautologique. Popper (*La logique de la découverte scientifique*, 1934) refuse de faire de la réfutabilité un critère de signification : elle trace la ligne entre science et non-science, non entre sens et non-sens. Voir le domaine « Philosophie des sciences »." },
          ],
        },
        {
          b: "p",
          t: "Dans le même vocabulaire, trois classes de relations, qu'on ne peut pas ramener l'une à l'autre, sont attribuées au corps (le pouvoir sur les choses : les propriétés), au mental (les qualifications : les significations) et à l'esprit (les vertus d'agir). C'est une thèse de l'auteur, que nous rapportons sans la faire nôtre ; elle prépare la tripartition qu'on retrouve à la dernière section.",
        },
        { b: "h", t: "Objectivité et subjectivité" },
        {
          b: "histoire",
          titre: "Quand « objectif » voulait dire autre chose",
          t: "Chez Descartes (*Méditations*, 1641), la « réalité objective » d'une idée est la réalité qu'elle possède en tant que représentation d'un objet, dans l'esprit. À l'âge classique, « subjectif » renvoie au sujet au sens de sujet d'inhérence (la substance qui porte les propriétés), non au sujet qui connaît. L'inversion moderne des deux mots, qui fait de l'objectif ce qui est indépendant de l'esprit et du subjectif ce qui en dépend, est en place chez Kant.",
        },
        {
          b: "def",
          titre: "objectivité",
          t: [
            "Selon la proposition de l'auteur, l'**objectivité** mesure l'impartialité du sujet dans l'interprétation du paraître. Elle est relative, car le sujet attend toujours des effets. Ceux qui la revendiquent s'appuient souvent sur l'**intersubjectivité** d'un groupe aux mobiles communs.",
            "Il faut donc distinguer trois sens : l'**objectivité ontologique** (ce qui existe indépendamment de l'esprit), l'**objectivité épistémique** (impartialité du jugement) et l'**objectivité scientifique** (reproductibilité des résultats). L'intersubjectivité est un critère de l'objectivité, non une garantie : un groupe peut partager une illusion. Voir Thomas Nagel, *Le point de vue de nulle part* (1986).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Objectal", t: "Terme de l'auteur : représentation subjectivée de l'objet, avec des inférences de valeur (la mère pour l'enfant, Dieu pour le religieux). Une partie du réel n'est peut-être pas « phanicitaire », c'est-à-dire manifestable : la notion de phanicité est définie dans le chapitre « Vocabulaire sémantique et sémiotique » du domaine « Philosophie du langage »." },
            { titre: "Subjectif, subjectivité, subjectivisme", t: "Est **subjectif** ce qui se rapporte au sujet connaissant ; la **subjectivité** est son caractère ; le **subjectivisme** est la doctrine qui fait de l'individu la mesure de la vérité (Protagoras : « l'homme est la mesure de toutes choses », Platon, *Théétète* 152a). Contraire : l'objectivisme." },
            { titre: "Percipient", t: "Celui qui perçoit, le réceptacle de la perception. Berkeley (*Principes de la connaissance humaine*, 1710, § 3) en fait le centre d'une ontologie : pour les choses sensibles, être, c'est être perçu ; les esprits, eux, existent en percevant." },
          ],
        },
        {
          b: "p",
          t: "Cette notion de « monde objectif » sert de point de départ à un argument que l'auteur du lexique tire de l'insuffisance de la preuve par le manifesté. Le voici reconstruit, puis discuté.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce que nous appelons « objectif » se réduit à l'expérience phénoménale. (prémisse 1)",
            "La manifestation d'une chose diffère du prédicat d'existence. (prémisse 2)",
            "Il est illogique de déduire l'existence de la seule manifestation. (de 2)",
            "Donc le monde tel qu'il est « pour nous » dépend des images mentales que nous en formons. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "L'auteur conclut que le monde et ce que nous en formons sont « les deux faces du même ». **Objection** : l'argument confond une dépendance de la *connaissance* (nous ne connaissons le monde que par nos représentations : thèse épistémique) et une dépendance de l'*existence* (le monde n'existerait pas sans elles : thèse ontologique). Le réalisme scientifique soutient que le monde existe indépendamment de nos représentations. L'idéalisme de Berkeley, l'idéalisme transcendantal de Kant et le « réalisme interne » de Putnam (*Raison, vérité et histoire*, 1981) sont des réponses plus nuancées. Pour la vérité comme dépendant du monde, voir la logique « Vérifacteurs : ce qui rend vrai », chapitre « Ce qui rend vrai ».",
        },
        { b: "h", t: "Perspectivisme, relativisme, solipsisme" },
        {
          b: "def",
          titre: "perspectivisme",
          t: [
            "Le **perspectivisme** est la thèse selon laquelle toute connaissance est située à partir d'une perspective. Nietzsche l'expose dans *Le Gai Savoir* (§ 374) et dans la *Généalogie de la morale* (III, § 12) : il n'y a qu'une vision en perspective, et plus nous laissons parler d'yeux différents sur une chose, plus notre concept de cette chose sera complet.",
            "Il se distingue du **relativisme** : le perspectivisme dit que chaque point de vue est partiel mais qu'on peut les multiplier ; le relativisme dit que tous se valent. Leibniz (chaque monade exprime l'univers de son point de vue) et Ortega y Gasset en sont des voisins.",
          ],
        },
        {
          b: "piege",
          titre: "L'autoréfutation",
          t: "Si tout est perspective, le perspectivisme en est une aussi, et sa prétention d'être vrai paraît sapée. Platon (*Théétète*, 170-171) fait déjà ce retournement contre Protagoras. Le perspectiviste répond que sa thèse est elle-même située, mais qu'elle n'en est pas faussée : on ne peut pas passer de « toute vue est partielle » à « toutes les vues se valent ». Voir « Scepticisme, doute et relativisme ».",
        },
        {
          b: "p",
          t: "L'auteur ajoute que moins on participe de l'altérité (de l'autre point de vue), plus le regard est étroit, et que les paradigmes comme les fractures confessionnelles produisent une cécité intellectuelle.",
        },
        {
          b: "def",
          titre: "solipsisme",
          t: [
            "Le **solipsisme** est la thèse que seule existe ma propre conscience, ou que seul existe ce qui appartient au système de mes représentations. Le problème qu'il soulève est celui des **autres esprits** : comment savoir qu'ils existent ? Voir le domaine « Philosophie de l'esprit ».",
            "Wittgenstein (*Tractatus*, 5.62 à 5.64) en donne une version surprenante : ce que le solipsisme veut dire est correct mais ne peut pas se dire, il se montre ; développé strictement, il coïncide avec le réalisme pur, le moi se réduisant à un point sans étendue.",
          ],
        },
        {
          b: "rem",
          t: "L'auteur du vocabulaire forge le mot **solipsité** pour dire tout autre chose : le fait d'être unique dans la multiplicité, l'insécabilité de l'être, qu'il attribue à Dieu, aux divinités, aux êtres personnels et aux choses. Ne confonds pas ce néologisme avec le solipsisme ; et retiens que la preuve de la « nouménalité par autrui » qu'il propose (poser le noumène par la relation symétrique avec d'autres penseurs) suppose déjà qu'on ait écarté le solipsisme.",
        },
        {
          b: "retenir",
          t: [
            "Le phénomène est ce qui apparaît ; le noumène (Kant) est la chose en soi, pensable mais non connaissable. Kant distingue un sens négatif et un sens positif du noumène.",
            "Trois objectivités : ontologique, épistémique, scientifique. L'intersubjectivité n'est qu'un critère de l'objectivité.",
            "Dépendance épistémique n'est pas dépendance ontologique : l'argument du « monde objectif » les confond.",
            "Le perspectivisme (Nietzsche) n'est pas le relativisme ; il fait pourtant face à l'objection d'autoréfutation, déjà opposée à Protagoras.",
            "Le solipsisme bute sur le problème des autres esprits ; la « solipsité » de l'auteur est un néologisme sans rapport.",
          ],
        },
      ],
    },
    {
      id: "lexique-entendement",
      titre: "Lexique : entendement, concept, jugement, synthèse",
      blocs: [
        {
          b: "p",
          t: "Cette deuxième partie du lexique rassemble les mots qui décrivent la machinerie de la pensée : l'entendement et ses concepts, les représentations qui s'y forment, les opérations de jugement. Ici encore, le sens établi vient d'abord ; viennent ensuite les propositions des auteurs de vocabulaire et les corrections nécessaires.",
        },
        { b: "h", t: "Entendement, concept, catégories" },
        {
          b: "def",
          titre: "entendement",
          t: [
            "Chez Kant, l'**entendement** (*Verstand*) est la faculté des concepts et des règles : il pense les objets que la sensibilité donne ; la **raison** (*Vernunft*) est la faculté des principes et des idées, qui cherche l'inconditionné. Une formule de la première *Critique* (A 51 / B 75) résume leur union : sans sensibilité, pas d'objet donné ; sans entendement, pas d'objet pensé ; des pensées sans contenu sont vides, des intuitions sans concepts sont aveugles.",
            "Chez Locke, l'*entendement* désigne plus largement la faculté de connaître (*Essai sur l'entendement humain*, 1689).",
          ],
        },
        {
          b: "p",
          t: "Un lexique d'auteur y ajoute une thèse : l'entendement serait la **transmission de connaissances déjà acquises**, comparable à une énergie cinétique, tandis que raisonner dépenserait de l'énergie psychique. L'exemple donné est celui des aborigènes qui connaissent les plantes médicinales comme par un savoir inné. C'est un contre-exemple faible : un tel savoir est probablement un savoir empirique accumulé sur des générations et transmis par apprentissage, sans besoin d'innéité. La distinction entre acquérir un savoir et le transmettre est pourtant fructueuse pour lire les textes de tradition.",
        },
        {
          b: "def",
          titre: "catégories",
          t: [
            "Pour Kant, les **catégories** sont les douze concepts purs de l'entendement, qui ordonnent les phénomènes. Elles se répartissent en quatre groupes de trois : la **quantité** (unité, pluralité, totalité), la **qualité** (réalité, négation, limitation), la **relation** (substance, causalité, communauté) et la **modalité** (possibilité, existence, nécessité).",
            "Elles sont **a priori**, non « empiriques ». Une source qui parle de « règles empiriques ordonnant l'entendement » commet ici une erreur de description de la doctrine kantienne. Pour Aristote, les « catégories » sont plutôt des genres d'être et de prédication (voir « Les cinq universaux » dans la logique « La logique arabe classique (manṭiq) »).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Abstraire", t: "Du latin *abstrahere*, tirer de : isoler un élément qui n'est pas donné séparément du tout dont il fait partie. L'abstraction est l'opération qui forme le concept en retranchant ce qui varie (la couleur d'un cheval, sa taille) pour garder le commun." },
            { titre: "Concept", t: "Représentation générale d'une classe d'objets. Voir la notion de *taṣawwur* dans la logique « La logique arabe classique (manṭiq) », chapitre « Concept et jugement », et celle d'universel dans « Les cinq universaux »." },
            { titre: "Aperception", t: "Mot à sens multiples. Leibniz : perception qui a conscience d'elle-même. Kant : l'unité du « je pense » qui doit pouvoir accompagner toutes mes représentations (*Critique de la raison pure*, § 16). Herbart (1776-1841) : assimilation d'une représentation par la masse des représentations déjà acquises. Maine de Biran (1766-1824) : le moi se connaît dans l'effort." },
          ],
        },
        { b: "h", t: "Essence, eidos et abstraction" },
        {
          b: "p",
          t: "L'**eidétique** désigne chez Husserl la science des essences (*eidos*, forme). Sa méthode, la réduction eidétique ou variation imaginaire, consiste à faire varier librement, par l'imagination, les propriétés d'un objet pour dégager ce qui ne peut pas varier sans que l'objet cesse d'être ce qu'il est (*Idées directrices pour une phénoménologie*, 1913). Pour chaque essence, la langue offre deux voies : l'abstraction qui isole (« cheval », « chevaux ») et la création de noms d'essences, comme **cabaléité** (qualité d'être cheval, calque de l'*equinitas* des scolastiques), à rapprocher de « humanité » ou de « chevalité ». Voir les universaux : « Identité, individuation, universaux, parties et touts » dans le domaine « Métaphysique ».",
        },
        { b: "h", t: "Représentations : de la scolastique aux néologismes" },
        {
          b: "def",
          titre: "species impresse et species expresse",
          t: [
            "Dans la théorie scolastique de la connaissance (Thomas d'Aquin, *Somme théologique*, Ia, q. 79 et 85), la connaissance intellectuelle passe par une **species** (forme intelligible). La species **impresse** est reçue du sensible, après abstraction par l'intellect agent ; elle actualise l'**intellect possible** (ou patient). La species **expresse** est le concept que l'intellect forme en retour : le « verbe mental » (*verbum mentis*). Les mots « impresse » et « expresse » sont surtout le fait de scolastiques postérieurs à Thomas.",
            "La tradition islamique de la falsafa connaît la même articulation : al-Fārābī et Ibn Sīnā parlent d'**intellect agent** (*al-ʿaql al-faʿʿāl*), un intellect séparé qui fournit les formes intelligibles, là où Thomas fait de l'intellect agent une puissance de l'âme de chacun. Voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » et, dans la logique « La logique arabe classique (manṭiq) », le chapitre « Concept et jugement ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Idées adventices, factices, innées", t: "Descartes (*Méditations*, III) classe nos idées : les **adventices** viennent du dehors par les sens, les **factices** sont fabriquées par l'esprit, les **innées** sont en lui d'origine. L'adjectif « adventice » est ainsi lié à l'expérience, et l'« eidétique » à l'essence." },
            { titre: "Prolepse", t: "Du grec *prolèpsis*, préconception. Chez Épicure, c'est une notion générale formée par l'expérience répétée et conservée en mémoire, qui sert de critère de vérité ; chez les stoïciens, une conception naturelle. L'auteur du vocabulaire en fait une connaissance a priori : ce n'est pas le sens d'Épicure, pour qui elle est empirique. Ne la confonds pas avec une anticipation de l'expérience. Le renvoi de l'auteur à l'abduction est discutable : l'abduction (Peirce) est l'inférence à la meilleure explication (voir « Évaluer un argument » dans la logique « Argumentation formelle »)." },
            { titre: "Représentation : présenté, représenté, re-présenté", t: "Trois temps de la conscientisation chez l'auteur : le **présenté** aux sens (affects physiques) ; le **représenté** (mise en forme neurophysiologique, traduction de l'allemand *Vorstellung*) ; le **re-présenté** (travail de sémiotisation qui ajoute des significations, traduction de *Darstellung*). En allemand, *Vorstellung* est la représentation mentale (Kant, Schopenhauer) et *Darstellung* l'exposition ou la présentation." },
            { titre: "Contuition", t: "Mot rare, que l'auteur définit comme la représentation d'une chose depuis une autre. Son emploi est propre au lexique." },
          ],
        },
        {
          b: "p",
          t: "L'**adstrat**, autre mot de la même source, est un terme de linguistique (langue voisine qui influence une autre) et n'a rien de philosophique : la source le renvoie à « substrat ». Ces renvois de glossaire, comme « azaléité → temps » ou « caractère → attribut », ne portent pas de contenu propre.",
        },
        { b: "h", t: "Jugement, analyse et synthèse, subsomption" },
        {
          b: "def",
          titre: "analyse et synthèse",
          t: [
            "**Analyser** est considérer les éléments composants d'un tout ; **synthétiser** est assembler des informations en un ensemble cohérent. La **synopsie** (du grec *syn*, avec, et *opsis*, vue) est la vue panoramique d'un ensemble.",
            "Kant en tire le couple de jugements **analytique** (le prédicat est déjà contenu dans le sujet) et **synthétique** (il ajoute une information). Ce couple est exposé dans la section « Kant et la révolution critique » du chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » (avec la case du synthétique a priori), puis discuté dans la section « Analytique et synthétique » du chapitre « Les sources du savoir : perception, raison, a priori et innéité » (critères de Frege et de Carnap, critique de Quine).",
          ],
        },
        {
          b: "def",
          titre: "subsomption",
          t: [
            "**Subsumer**, c'est penser le particulier comme tombant sous un universel (l'animal dans l'espèce, l'espèce dans le genre). Pour Kant, le **jugement déterminant** subsume le particulier sous une règle déjà donnée ; le **jugement réfléchissant** cherche une règle pour un particulier donné (*Critique de la faculté de juger*, Introduction, IV).",
            "L'exemple « Socrate est un homme » subsume Socrate sous l'espèce « homme ». Voir « Les cinq universaux » pour le genre et l'espèce.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Sursumer", t: "L'auteur le définit comme penser l'individué comme fondé sur un composé plus ou moins complexe, à l'inverse de subsumer. Ne le confonds pas avec le **sursumer** de traducteurs de Hegel, qui rend l'*aufheben* (supprimer en conservant, dépasser) et que d'autres traduisent « relever »." },
            { titre: "Instanciation", t: "Dans le lexique de l'auteur, rapport à l'instance (et, en psychologie, recul). En logique, **instancier** est tout autre chose : le fait qu'un individu soit un cas d'un universel ou d'un prédicat, et, par extension, la règle qui tire d'une généralisation universelle un cas particulier (de « tout homme est mortel », on tire « Socrate est mortel »). Voir « La déduction naturelle du premier ordre » dans la logique « Logique des prédicats »." },
            { titre: "Asciente, scient, inscient", t: "Termes de l'auteur : le **scient** est la plénitude du savoir ; l'**ascient** est son aspect privatif (l'absence de savoir) ; tout état intermédiaire est un mixte inscient-scient. Du latin *scire*, savoir." },
            { titre: "Théorétie, théorie, théorétique", t: "La théorie porte sur le monde ; la **théorétie** (mot de l'auteur) porte sur la théorisation elle-même, à un niveau multi-ordinal supérieur ; son discours commence avec l'épistémologie et finit avec l'éthique. Du grec *theôria*, contemplation : Aristote fait de la vie théorétique (*bios theôrètikos*) la vie contemplative la plus haute (*Éthique à Nicomaque*, X, 7)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Entendement (faculté des concepts, Kant) et raison (faculté des principes) se distinguent ; les douze catégories sont a priori, non empiriques.",
            "Abstraire, c'est isoler ; la species impresse est reçue, l'expresse est formée ; l'intellect agent d'Ibn Sīnā est séparé, celui de Thomas est dans l'âme.",
            "Un jugement analytique a son prédicat dans son sujet ; un jugement synthétique y ajoute une information ; subsumer, c'est faire tomber un particulier sous un universel.",
            "Instanciation, adstrat, aperception : trois mots dont le sens dépend de la discipline ; la prolepse d'Épicure est empirique, non a priori.",
          ],
        },
      ],
    },
    {
      id: "lexique-etiquettes",
      titre: "Lexique : méthodes et étiquettes à manier avec précision",
      blocs: [
        {
          b: "p",
          t: "Plusieurs termes de la tradition servent d'étiquettes (une méthode, une école, une attitude) et se déforment quand on les emploie trop vite. Cette section en fixe le sens, en corrigeant au passage quatre définitions fautives des sources.",
        },
        { b: "h", t: "Maïeutique, scolastique, éclectisme" },
        {
          b: "def",
          titre: "maïeutique",
          t: [
            "La **maïeutique** (de *maieutikè*, art de l'accoucheur) est la méthode de Socrate, qui se compare à une sage-femme (sa mère Phénarète, d'après le *Théétète*, 148e-151d) : il fait accoucher l'interlocuteur de ses propres idées par des questions, au lieu de lui transmettre un savoir.",
            "Deux temps, selon la source : débarrasser l'interlocuteur de ses opinions figées (c'est la **réfutation**, *elenchos*), puis susciter chez lui une pensée personnelle. Ne la confonds pas avec l'**ironie socratique** (feindre l'ignorance). Pour la technique de questionner, voir « La dialectique d'Aristote : endoxe, problème, instruments » et « Le jeu dialectique : questionneur et répondant » dans la logique « Syllogistique ».",
          ],
        },
        {
          b: "def",
          titre: "scolastique",
          t: [
            "La **scolastique** est la philosophie enseignée dans les écoles médiévales (XIe-XIVe siècle : Anselme, Abélard, Thomas d'Aquin, Duns Scot, Ockham), selon la méthode de la **quaestio** : une question, des objections (*videtur quod*), un argument contraire (*sed contra*), la réponse de l'auteur (*respondeo*), puis la réponse à chaque objection.",
            "Le sens péjoratif (dogmatisme d'école, subtilités creuses) est un usage polémique ; l'auteur du lexique l'étend à toute époque. Voir « Débattre : l'art de la controverse » dans la logique « Argumentation formelle » pour la *disputatio*.",
          ],
        },
        {
          b: "def",
          titre: "éclectisme",
          t: "L'**éclectisme** est la libre composition des meilleurs éléments de plusieurs systèmes. En histoire de la philosophie française, il est lié à Victor Cousin (1792-1867) (*Du vrai, du beau et du bien*, 1853). La source le prend comme une vertu ; l'objection est le risque d'**incohérence** : on conjoint des thèses incompatibles, et si l'on garde les contradictions, tout se démontre. Voir « L'explosion et son refus » dans la logique « Logiques paraconsistantes ».",
        },
        { b: "h", t: "Zététique et agnosticisme : deux définitions corrigées" },
        {
          b: "def",
          titre: "zététique",
          t: [
            "Du grec *zètètikos* (« qui cherche »). Sextus Empiricus (*Esquisses pyrrhoniennes*, I, 7) range la zététique parmi les noms du scepticisme pyrrhonien avec l'éphectique (qui suspend) et l'aporétique (qui doute), parce que le sceptique cherche encore.",
            "Le mot moderne, relancé par Henri Broch à partir des années 1980, désigne l'examen critique des affirmations extraordinaires et paranormales.",
          ],
        },
        {
          b: "piege",
          titre: "Une définition à l'envers",
          t: "Un vocabulaire donne la zététique pour le renoncement à chercher par soi-même. C'est le **contraire** de son sens : la zététique est une recherche active. Voir « Scepticisme, doute et relativisme ».",
        },
        {
          b: "def",
          titre: "agnosticisme",
          t: [
            "Le mot est forgé par Thomas Huxley en 1869 : l'**agnostique** tient qu'on ne peut ni connaître, ni prouver, ni réfuter l'existence de Dieu (ou des réalités métaphysiques). Distingue l'**athéisme** (Dieu n'existe pas), le **théisme** (Dieu existe), l'agnosticisme **fort** (on ne peut pas savoir) et l'agnosticisme **faible** (je ne sais pas, faute de raisons suffisantes).",
            "Une source en fait un déni de toute recherche métaphysique et ajoute que l'aveu d'ignorance n'est pas agnostique : c'est faux, car l'aveu d'ignorance est l'essence du terme. L'agnostique ne nie pas la recherche : il en conteste l'issue.",
          ],
        },
        {
          b: "p",
          t: "Pour la tradition islamique, la question se déplace : l'obligation de connaître Dieu par la réflexion (*naẓar*) et la disposition naturelle à le reconnaître (*fiṭra*) sont traitées dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        { b: "h", t: "Du sens du divin à la théologie" },
        {
          b: "p",
          t: "L'auteur du vocabulaire forme le mot **déiesthésie** pour dire la sensibilité au divin, et critique le préfixe « an- » d'« anesthésie ». Cette critique repose sur une confusion : *an-* privatif plus *aisthèsis* (sensation) donne très correctement « absence de sensation », et *déiesthésie* se forme sur la même *aisthèsis*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le *sensus divinitatis*", t: "Calvin (*Institution de la religion chrétienne*, I, 3) parle d'un sens du divin semé en tout homme ; Alvin Plantinga en tire sa théorie de la croyance religieuse « proprement basique »." },
            { titre: "La fiṭra", t: "La tradition islamique parle d'une disposition innée à reconnaître le Créateur, que le Coran évoque en 30:30 : tourner son visage vers la religion en *ḥanīf*, selon la *fiṭra* d'Allāh, sur laquelle les gens ont été créés. Voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »." },
          ],
        },
        {
          b: "p",
          t: "Dans le même vocabulaire, la **théologie** est donnée pour l'expérience indirecte du divin par des affects spirituels, presque indicible, et sa « véridiction » pour métalogique (distincte de la logique instrumentale). C'est une thèse de l'auteur, que nous rapportons : elle fait de l'expérience, non de la preuve, la source du savoir religieux. Elle s'oppose à la théologie des mutakallimūn, qui argumente. L'auteur critique ensuite les **dogmes** (doctrine présentée d'autorité) et le **fait religieux** qui divise, et propose une voie spirituelle repérée par trois coordonnées : le beau (esthétique), le bien (éthique) et le vrai (aléthique).",
        },
        {
          b: "piege",
          titre: "L'origine d'un énoncé ne décide pas de sa vérité",
          t: "Dire d'un énoncé qu'il est un dogme (reçu avec autorité) ne dit pas qu'il est faux ; l'inférer serait commettre le **sophisme génétique**. On peut accorder à l'auteur que le religieux unit en principe et que les institutions divisent sans en conclure que les doctrines sont fausses. Voir « Les sophismes : les reconnaître, y répondre » dans la logique « Argumentation formelle ».",
        },
        { b: "h", t: "Hypostase et réification" },
        {
          b: "def",
          titre: "hypostasier",
          t: "**Hypostasier**, c'est attribuer une existence autonome à une abstraction : l'art pensé sans artistes, la science pensée comme existant en soi sans scientifiques, « La Nature a décidé de… ». Whitehead nomme « concrétion mal placée » l'erreur de prendre l'abstrait pour le concret ; voir, pour l'analyse et la réponse de ceux qui défendent la démarche, le chapitre « Substance, accident, matière et forme » du domaine « Métaphysique ».",
        },
        {
          b: "retenir",
          t: [
            "La maïeutique fait accoucher l'interlocuteur de ses idées ; elle ne lui transmet pas un savoir.",
            "La scolastique est un enseignement médiéval organisé en *quaestio* ; le sens péjoratif est polémique.",
            "La zététique est une recherche (*zètètikos*) ; l'agnosticisme, forgé par Huxley en 1869, tient que la question de Dieu n'est pas décidable.",
            "Hypostasier, c'est faire d'une abstraction un être ; Whitehead parle de concrétion mal placée (voir le domaine « Métaphysique »).",
          ],
        },
      ],
    },
    {
      id: "lexique-speculatif",
      titre: "Lexique : néologismes et notions spéculatives",
      blocs: [
        {
          b: "p",
          t: "Les deux lexiques que nous avons suivis contiennent aussi des mots forgés par leurs auteurs et des thèses de métaphysique spéculative. On les rapporte ici, **marqués comme tels**, avec ce qu'on peut en dire de vérifiable ; on met en garde contre un risque propre au genre : prendre un mot nouveau pour une découverte.",
        },
        { b: "h", t: "Une tripartition : exocosme, mésocosme, endocosme" },
        {
          b: "cartes",
          items: [
            { titre: "Exocosme : l'objectivation", t: "Le domaine du réel extérieur, atteint par l'*extraception* ; sa connaissance est a posteriori et répond à la question : **quoi** ?" },
            { titre: "Mésocosme : la relation", t: "Le domaine de l'alter ego et des relations entre sujets ; il répond à : **comment** et **pourquoi** ?" },
            { titre: "Endocosme : la suggestivation", t: "Le domaine de l'intérieur du sujet, atteint par l'*introception* ; sa connaissance est a priori et répond à : **qui** ? L'« intérieur » n'est pas spatial." },
          ],
        },
        {
          b: "p",
          t: "La tripartition s'accompagne de dérivés : *endo-exocosmique*, *endogène* (qui naît de l'intérieur), *endophanicité* (manifestation intérieure), *endosémantique* (sens intérieur). Le recours à une « logique multi-ordinale » comme formalisme topologique est invoqué sans être défini ici : à signaler comme tel. Voir « Vocabulaire sémantique et sémiotique » dans « Philosophie du langage ».",
        },
        { b: "h", t: "Trois niveaux de communication" },
        {
          b: "cartes",
          items: [
            { titre: "Mentale : la perspicacité", t: "La communication des concepts, ce qui affecte le mental." },
            { titre: "Psychique : le discernement", t: "Le discernement des conduites, ce qui touche l'âme." },
            { titre: "Spirituelle : la clairvoyance", t: "La clairvoyance des valeurs, ce qui touche l'esprit. L'auteur parle de **suggests** pour ce qui affecte l'esprit, comme les **percepts** affectent le corps et les **concepts** le mental ; les trois interfaces sont la perceptive, la conceptive et la suggestive. Il rapproche cette division de celle des affections en sensations, idées et intuitions spirituelles." },
          ],
        },
        {
          b: "p",
          t: "Les notions de **consonance** et de **dissonance**, de **perséité** (être par soi) et d'**abaléité** (être par un autre : *ab alio*) complètent ce cadre ; sur les deux dernières, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » dans le domaine « Métaphysique ». L'auteur ajoute l'exigence d'un sujet penseur et d'une altérité donnée à penser, et rappelle l'image du tireur, de la cible et de la flèche, empruntée à la tradition du tir à l'arc zen, pour dire qu'en l'Absolu les trois se confondent : thèse spéculative qu'aucun argument de ce chapitre n'établit.",
        },
        { b: "h", t: "Réattribution, prérequis et modalités" },
        {
          b: "def",
          titre: "réattribution",
          t: "Thèse de l'auteur : un observateur qui découvre un objet réalisé lui attribue des propriétés, qualités et vertus **différentes** de celles du réalisateur ; les écarts ne sont nuls que dans un état achevé de leurs relations. Corollaire : notre appréhension de la réalité est d'autant plus déviante que nous sommes éloignés de participer aux buts des agents réalisateurs. On rapproche cette thèse de la théorie de la réception (Jauss), de l'herméneutique (Gadamer, *Vérité et méthode*, 1960) et de la distinction que Russell trace entre connaître par **description** et connaître par **familiarité** (*acquaintance*, 1910-1912).",
        },
        {
          b: "p",
          t: "Selon le même lexique, tout raisonnement s'appuie sur des **réquisits** (expériences, définitions, hypothèses) et des **conditions** (état psychique, circonstances paradigmatiques d'époque), et la validité du travail intellectuel dépend d'effets épistémiques immédiats. Cette thèse mêle deux distinctions qu'il faut séparer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Validité et solidité", t: "Un argument est **valide** quand sa conclusion suit des prémisses par la seule forme ; il est **solide** quand il est de plus valide *et* a des prémisses vraies. Voir « Raisonner, argumenter, valider » dans la logique « Logique propositionnelle »." },
            { titre: "Découverte et justification", t: "Hans Reichenbach (*Experience and Prediction*, 1938) sépare le **contexte de découverte** (comment une idée vient) et le **contexte de justification** (si elle est fondée) ; la distinction est développée dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »." },
          ],
        },
        {
          b: "p",
          t: "Dernière précision de l'auteur : la nécessité, la possibilité, l'impossibilité et la contingence ne devraient désigner que l'application **logique** des modalités aléthiques, non l'opinion, qui est une croyance. Distingue la **modalité aléthique** (« il est nécessaire que p » : p est nécessairement vrai) de la **modalité épistémique** (« je sais que p », ou « il est possible que p » au sens de « rien de ce que je sais n'exclut p »). Voir « Nécessaire, possible, contingent » dans la logique « Logique modale » et « Savoir et croire » dans la logique « Logique épistémique ».",
        },
        { b: "h", t: "Deux traits polémiques à ne pas prendre pour des arguments" },
        {
          b: "p",
          t: "L'auteur forge **athéopsie** (une « maladie de l'âme » qu'il attribue aux matérialistes), **théopsie** son contraire, **cognotopsie** (une déficience à concevoir les trois domaines physique, psychique et spirituel) et **apsychoblepsie**, sur le modèle d'*acyanoblepsie* (la cécité au bleu). Ce sont des traits d'humour ou de polémique.",
        },
        {
          b: "piege",
          titre: "Pathologiser l'adversaire n'est pas l'argumenter",
          t: "Appeler l'athéisme ou le matérialisme une maladie, c'est un **argument ad hominem** : on prétend réfuter une thèse en discréditant celui qui la soutient, au lieu de répondre à ses raisons. Il est sans valeur argumentative, quelle que soit la thèse visée. Voir « Les sophismes : les reconnaître, y répondre » dans la logique « Argumentation formelle ».",
        },
        {
          b: "p",
          t: "L'analogie de l'apsychoblepsie mérite pourtant un examen. L'auteur compare la vision matérialiste à celle d'un monde coloré autrement mais cohérent, comme celui qu'on voit en ne distinguant pas le bleu (dans la réalité, la cécité au bleu s'appelle tritanopie, et la description du violet, du vert et de l'orange qu'on en donne est simplifiée). L'enseignement qu'on peut en tirer est que la **cohérence interne ne prouve pas la vérité** : une vision cohérente peut être incomplète. Mais l'analogie suppose ce qu'elle devrait établir (qu'il y a quelque chose d'invisible au matérialiste) : elle illustre une thèse, elle ne la démontre pas. Voir « Cohérentisme et non-contradiction » dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ».",
        },
        { b: "h", t: "L'avant-propos d'un vocabulaire : idées, aventure, découverte" },
        {
          b: "p",
          t: "L'avant-propos du « Vocabulaire de métaphysique moderne » (Jean Alphonse, 2004) contient quatre remarques qui valent comme repères de lecture. Le penseur est limité par ce qu'il exclut : tout système se définit autant par ce qu'il écarte que par ce qu'il affirme (voir, dans ce domaine, « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies » pour la multiplicité des philosophies). Les idées « suggèrent plus qu'elles ne s'imposent » : ce sont le butin des explorateurs de l'entendement. Le nouveau est difficile à intégrer par l'imaginaire avant qu'il n'émerge.",
        },
        {
          b: "histoire",
          titre: "Whitehead et l'aventure des idées",
          t: "Alfred North Whitehead (1861-1947) cosigne avec Russell les *Principia Mathematica* (1910-1913), puis devient le philosophe du processus (*Procès et réalité*, 1929). Son livre *Aventures d'idées* (1933) donne à l'histoire de la pensée la figure d'une aventure. La citation que l'avant-propos lui prête (foi et dépassement de soi) est une paraphrase approximative.",
        },
        {
          b: "p",
          t: "Dernière thèse : une réponse existe déjà, il suffit de la découvrir. C'est le **réalisme des vérités**, qui s'oppose à l'idée qu'on invente ses réponses. Le débat classique est celui de la **découverte et de l'invention** en mathématiques et en logique : le platonisme dit qu'on découvre, le constructivisme qu'on construit. Voir « Prouver, c'est construire » dans la logique « Logique intuitionniste ».",
        },
        {
          b: "retenir",
          t: [
            "Les néologismes des vocabulaires d'auteur (exocosme, suggests, théorétie…) sont des propositions, non des acquis ; on les rapporte en les marquant.",
            "Athéopsie, cognotopsie : traits polémiques, sophismes ad hominem. La cohérence interne d'une vision ne prouve pas sa vérité.",
            "Validité n'est pas solidité ; contexte de découverte n'est pas contexte de justification ; modalité aléthique n'est pas modalité épistémique.",
            "Découverte ou invention : le platonisme dit « découverte », le constructivisme « construction ».",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["theorie"],
      type: "qcm",
      question: "Que signifie littéralement le mot « épistémologie », formé sur *epistèmè* et *logos* ?",
      options: [
        o("Discours sur la science ou le savoir", "*Epistèmè* signifie savoir établi, science ; *logos*, discours : le mot veut dire « discours sur le savoir ».", true),
        o("Art de bien parler", "Cela décrirait plutôt la rhétorique : *logos* y est pris au sens de parole, mais *epistèmè* n'y figure pas."),
        o("Science du comportement humain", "*Epistèmè* ne désigne pas le comportement ; ce serait la psychologie."),
        o("Histoire des institutions", "Rien dans les deux mots grecs ne renvoie aux institutions."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["theorie"],
      type: "vraifaux",
      affirmation: "Dans l'opposition classique, la doxa est le savoir certain et fondé, tandis que l'epistèmè est le douteux et le non fondé.",
      juste: false,
      pourquoi: "C'est l'inverse : l'epistèmè est le savoir certain et fondé, la doxa l'opinion, le douteux et le non fondé.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["trois-etudes"],
      type: "qcm",
      question: "Un anglophone qui parle d'*epistemology* parle de :",
      options: [
        o("La théorie de la connaissance en général", "Croyance, justification, scepticisme, sources du savoir : c'est le sens anglais de *epistemology*.", true),
        o("La seule méthode des sciences", "C'est plutôt le sens français de « épistémologie », au sens de philosophie des sciences."),
        o("L'histoire des sciences", "L'histoire des sciences est une autre discipline, que l'épistémologie française peut mobiliser, mais qui n'est pas l'*epistemology*."),
        o("L'art d'interpréter les textes", "C'est l'herméneutique."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["gellner"],
      type: "vraifaux",
      affirmation: "Selon Gellner, la théorie du savoir est née d'abord des progrès de la physique.",
      juste: false,
      pourquoi: "Pour Gellner, elle naît du souci de distinguer le vrai sage de l'imposteur, dans les sociétés où existe l'institution du sage : un « service de protection du consommateur », avant toute physique moderne.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["tacite"],
      type: "qcm",
      question: "Qui défend l'idée qu'il existe un savoir personnel impossible à formaliser entièrement ?",
      options: [
        o("Michael Polanyi", "*Personal Knowledge* (1958), puis *La dimension tacite* (1966), soutiennent que nous savons plus que nous ne pouvons dire.", true),
        o("Willard Van Orman Quine", "Quine défend l'épistémologie naturalisée, non le savoir tacite."),
        o("Hans Reichenbach", "Il distingue contexte de découverte et contexte de justification."),
        o("Thomas Huxley", "Il forge le mot « agnosticisme »."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["phenomene"],
      type: "qcm",
      question: "Pour Kant, le noumène est-il connaissable ?",
      options: [
        o("Non, seulement pensable", "La connaissance se limite aux phénomènes ; le noumène est pensé comme limite, non connu.", true),
        o("Oui, par l'expérience", "L'expérience ne donne que des phénomènes."),
        o("Oui, par la raison pure, en métaphysique", "C'est justement ce que Kant conteste : la métaphysique dogmatique franchit les limites de la connaissance."),
        o("Il n'existe pas", "Kant ne le nie pas : il le pose comme concept limite."),
      ],
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["jugement"],
      type: "qcm",
      question: "Lequel de ces jugements est analytique au sens de Kant ?",
      options: [
        o("Tout célibataire est non marié", "Le prédicat est déjà contenu dans le sujet.", true),
        o("Cette table pèse dix kilos", "Il ajoute une information : jugement synthétique."),
        o("Il pleut ce matin", "Il rapporte un fait : synthétique."),
        o("Paris est la capitale de la France", "C'est un fait d'institution : synthétique."),
      ],
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["methodes"],
      type: "qcm",
      question: "Que signifie le mot grec *zètètikos* ?",
      options: [
        o("Qui cherche", "La zététique est un nom du scepticisme pyrrhonien parce que le sceptique cherche encore.", true),
        o("Qui renonce à chercher", "C'est le contraire de son sens."),
        o("Qui affirme sans preuve", "Ce serait le dogmatisme."),
        o("Qui interroge les morts", "Rien dans le mot ne renvoie à cela."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["trois-etudes"],
      type: "vraifaux",
      affirmation: "L'herméneutique est l'art d'interpréter les textes, sacrés ou profanes.",
      juste: true,
      pourquoi: "Le mot vient du grec *hermèneuein*, interpréter ; en islam, elle rejoint le *tafsīr* et le *taʾwīl*.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["histoire"],
      type: "qcm",
      question: "À quelle discipline Jean Piaget confie-t-il l'étude de la manière dont les connaissances se construisent ?",
      options: [
        o("La psychologie génétique (épistémologie génétique)", "Il étudie comment les connaissances se construisent chez l'enfant et dans l'histoire.", true),
        o("L'astronomie", "Piaget ne part pas des astres."),
        o("La grammaire comparée", "Cela relève de la linguistique historique."),
        o("La géométrie physique", "Piaget étudie le développement, non la nature de l'espace physique."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["objectivite"],
      type: "qcm",
      question: "L'intersubjectivité garantit-elle l'objectivité ?",
      options: [
        o("Non : elle n'en est qu'un critère", "Un groupe peut partager une illusion ou des mobiles communs.", true),
        o("Oui : un accord suffit", "Un accord n'établit pas qu'il n'y a pas de biais commun."),
        o("Oui, mais seulement en sciences", "L'argument ne dépend pas du champ."),
        o("Elle s'identifie à l'objectivité ontologique", "L'objectivité ontologique concerne l'indépendance du réel, non l'accord entre sujets."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["entendement"],
      type: "nombre",
      question: "Combien de catégories pures de l'entendement Kant distingue-t-il ?",
      reponse: 12,
      pourquoi: "Quatre groupes de trois : quantité, qualité, relation, modalité.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["representation"],
      type: "qcm",
      question: "Dans la théorie de la connaissance de Thomas d'Aquin, quel est le rôle de l'intellect agent ?",
      options: [
        o("Abstraire l'espèce intelligible des images sensibles", "L'intellect agent dégage la forme intelligible, qui actualise l'intellect possible.", true),
        o("Recevoir passivement les sensations", "C'est le rôle des sens."),
        o("Se souvenir des actes passés", "C'est la mémoire, non l'intellect agent."),
        o("Juger la valeur morale des actes", "Cela relève de la raison pratique."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["methodes"],
      type: "vraifaux",
      affirmation: "La maïeutique consiste à transmettre un savoir à un élève.",
      juste: false,
      pourquoi: "Socrate fait au contraire accoucher l'interlocuteur de ses propres idées par des questions, comme une sage-femme ; il ne lui transmet pas un savoir.",
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["validite"],
      type: "qcm",
      question: "Un argument valide dont une prémisse est fausse est-il solide ?",
      options: [
        o("Non", "La solidité exige la validité et des prémisses vraies.", true),
        o("Oui, car il est valide", "La validité ne suffit pas à la solidité."),
        o("Oui, si la conclusion est vraie", "Une conclusion vraie peut suivre de prémisses fausses sans que l'argument soit solide."),
        o("Cela dépend du contexte de découverte", "Le contexte de découverte n'intervient pas dans la définition."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["polemique"],
      type: "qcm",
      question: "Laquelle de ces phrases est un exemple d'hypostase ?",
      options: [
        o("La Nature a décidé de punir les hommes", "On prête une volonté propre à une abstraction.", true),
        o("Les molécules d'eau se déplacent", "C'est une description de choses concrètes."),
        o("Cet artiste peint des paysages", "On parle d'un artiste réel."),
        o("Je pense donc je suis", "C'est un argument, non une hypostase."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["theorie"],
      type: "qcm",
      question: "Dans le Ménon, comment Platon distingue-t-il l'opinion vraie du savoir ?",
      options: [
        o("Le savoir est une opinion vraie liée par le raisonnement sur la cause", "L'opinion vraie est comparée à une statue de Dédale qui s'enfuit tant qu'elle n'est pas attachée.", true),
        o("Le savoir est une opinion partagée par beaucoup", "Le nombre n'établit rien : l'opinion vraie reste opinion."),
        o("Le savoir est toujours acquis par les sens", "Platon tient plutôt que le savoir dépasse les sens."),
        o("L'opinion vraie ne guide jamais l'action", "Le Ménon dit qu'elle guide aussi bien que le savoir tant qu'elle reste vraie."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["gellner"],
      type: "qcm",
      question: "Quelles trois démarcations Gellner distingue-t-il, qui ne coïncident pas ?",
      options: [
        o("Vrai savoir contre opinion, vraie foi contre hérésie, science contre non-science", "Elles se recoupent en partie sans se superposer.", true),
        o("Vrai contre faux, bien contre mal, beau contre laid", "Ce sont les trois valeurs classiques, non les démarcations de Gellner."),
        o("Sciences exactes, sciences humaines, philosophie", "Ce sont des divisions de disciplines."),
        o("Raison, sentiment, volonté", "Ce sont des facultés."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["tacite"],
      type: "vraifaux",
      affirmation: "Pour Oakeshott, le « rationalisme » est un éloge de la raison.",
      juste: false,
      pourquoi: "Chez Oakeshott, le « rationalisme » est péjoratif : l'illusion de l'autorité autonome du texte abstrait, alors que le vrai savoir est pratique et se transmet par tradition.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["phenomene"],
      type: "vraifaux",
      affirmation: "Au sens positif, le noumène kantien serait l'objet d'une intuition intellectuelle, qui nous est refusée.",
      juste: true,
      pourquoi: "Au sens négatif, c'est la chose en soi non sensible ; au sens positif, ce serait l'objet d'une intuition intellectuelle, dont nous ne disposons pas.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["objectivite"],
      type: "vraifaux",
      affirmation: "Le perspectivisme dit que tous les points de vue se valent.",
      juste: false,
      pourquoi: "C'est le relativisme. Le perspectivisme dit que chaque point de vue est partiel, mais qu'on peut en multiplier le nombre pour approcher un concept plus complet.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["entendement"],
      type: "qcm",
      question: "Quelle distinction Kant fait-il entre l'entendement (Verstand) et la raison (Vernunft) ?",
      options: [
        o("L'entendement est la faculté des concepts et des règles ; la raison, celle des principes et des idées", "L'entendement pense les objets donnés ; la raison cherche l'inconditionné.", true),
        o("L'entendement est la faculté de sentir ; la raison, celle de vouloir", "Sentir relève de la sensibilité, vouloir de la raison pratique."),
        o("Ce sont deux noms de la même faculté", "Kant les distingue nettement."),
        o("L'entendement est inné ; la raison est acquise", "La distinction ne passe pas par l'inné et l'acquis."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["jugement"],
      type: "vraifaux",
      affirmation: "« Socrate est un homme » subsume Socrate sous l'espèce « homme ».",
      juste: true,
      pourquoi: "Subsumer, c'est penser le particulier comme tombant sous un universel : ici l'individu sous l'espèce.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["methodes"],
      type: "qcm",
      question: "Dans une *quaestio* de Thomas d'Aquin, qu'est-ce qui suit le *sed contra* ?",
      options: [
        o("La réponse de l'auteur (*respondeo*)", "Après les objections et le *sed contra* vient la réponse, puis les réponses aux objections.", true),
        o("Les objections", "Elles précèdent le *sed contra*."),
        o("La conclusion de l'adversaire", "La structure ne donne pas la parole à l'adversaire après."),
        o("La question", "Elle ouvre la *quaestio*."),
      ],
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["histoire"],
      type: "vraifaux",
      affirmation: "Dans « Épistémologie naturalisée » (1969), Quine soutient que la connaissance doit être étudiée par la seule philosophie première.",
      juste: false,
      pourquoi: "Quine soutient l'inverse : la connaissance est un phénomène naturel, à étudier par les sciences (notamment cognitives), non par une philosophie première.",
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["gellner"],
      type: "qcm",
      question: "Que soutient la « thèse de la continuité », que Gellner juge erronée ?",
      options: [
        o("Le savoir préscientifique et la science diffèrent par le degré", "La science serait un savoir ordinaire en plus puissant ; Gellner y voit une différence de nature.", true),
        o("Le savoir ne change jamais", "La thèse porte sur le rapport entre savoir ordinaire et science, non sur le changement."),
        o("Les sciences forment une suite sans rupture dans le temps", "Ce serait une thèse sur l'histoire des sciences."),
        o("La philosophie continue la religion", "Ce n'est pas la thèse en cause."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["tacite"],
      type: "qcm",
      question: "Qui distingue *knowing that* et *knowing how* ?",
      options: [
        o("Gilbert Ryle", "*La notion d'esprit* (1949) sépare savoir-que et savoir-faire.", true),
        o("Michael Oakeshott", "Il soutient que le vrai savoir est pratique, sans cette distinction terminologique."),
        o("Michael Polanyi", "Il parle de savoir personnel et tacite."),
        o("Ernest Gellner", "Il commente ces débats."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["representation"],
      type: "qcm",
      question: "Quelle correction apporter à la définition de la prolepse comme connaissance a priori ?",
      options: [
        o("Chez Épicure, elle est formée par l'expérience répétée", "C'est une notion générale conservée en mémoire, critère de vérité : empirique, non a priori.", true),
        o("Elle est innée chez Épicure", "Épicure la tire de la sensation."),
        o("Elle désigne l'abduction de Peirce", "L'abduction est l'inférence à la meilleure explication."),
        o("Elle désigne la mémoire des songes", "Rien dans le terme n'y renvoie."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["methodes"],
      type: "qcm",
      question: "Qu'est-ce que l'agnosticisme, au sens où Thomas Huxley forge le mot en 1869 ?",
      options: [
        o("La thèse qu'on ne peut connaître ni prouver ni réfuter l'existence de Dieu", "C'est un aveu d'ignorance sur la question, non un déni de toute recherche.", true),
        o("Le refus de toute recherche métaphysique", "L'agnostique ne refuse pas la recherche : il en conteste l'issue."),
        o("L'affirmation que Dieu n'existe pas", "C'est l'athéisme."),
        o("La certitude que Dieu existe", "C'est le théisme."),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["polemique"],
      type: "qcm",
      question: "Que commet-on en appelant l'athéisme une « maladie de l'âme » pour le réfuter ?",
      options: [
        o("Un argument ad hominem", "On discrédite celui qui soutient une thèse au lieu de répondre à ses raisons.", true),
        o("Un argument d'autorité", "On ne se réfère à aucune autorité."),
        o("Une pétition de principe", "La pétition de principe suppose la conclusion dans les prémisses."),
        o("Une induction hâtive", "Aucune généralisation d'après des cas n'est en jeu."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["validite"],
      type: "vraifaux",
      affirmation: "Les conditions psychiques dans lesquelles une idée est venue relèvent du contexte de justification.",
      juste: false,
      pourquoi: "Elles relèvent du contexte de découverte (Reichenbach, 1938). Le contexte de justification demande si l'idée est fondée, quelle que soit son origine.",
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["jugement"],
      type: "qcm",
      question: "Quelle différence Kant trace-t-il entre jugement déterminant et jugement réfléchissant ?",
      options: [
        o("Le déterminant subsume le particulier sous une règle donnée ; le réfléchissant cherche une règle pour un particulier donné", "Critique de la faculté de juger, Introduction, IV.", true),
        o("Le déterminant juge les faits, le réfléchissant les valeurs", "La distinction ne passe pas par faits et valeurs."),
        o("Le déterminant est analytique, le réfléchissant synthétique", "Ces deux couples ne se recouvrent pas."),
        o("Le déterminant est inné, le réfléchissant acquis", "L'inné et l'acquis ne sont pas en cause."),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["histoire"],
      type: "qcm",
      question: "En quoi consiste le « paradoxe de la tutelle » de la philosophie du fondement ?",
      options: [
        o("En voulant fonder les sciences sans rien dire du monde, elle finit par dépendre de leurs résultats", "Par exemple la nature de l'espace dépend de la géométrie physique.", true),
        o("Elle s'impose aux sciences sans jamais les connaître", "Le paradoxe porte sur la dépendance, non sur l'ignorance."),
        o("Elle ne peut pas être enseignée", "Le paradoxe ne touche pas l'enseignement."),
        o("Elle fonde les sciences en s'appuyant sur la seule religion", "Rien de tel dans le paradoxe."),
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["objectivite"],
      type: "qcm",
      question: "Quelle est l'objection principale à l'argument « le monde objectif se réduit à l'expérience phénoménale, donc il dépend de nos images mentales » ?",
      options: [
        o("Il confond la dépendance de la connaissance avec la dépendance de l'existence", "Que nous ne connaissions le monde que par nos représentations ne montre pas qu'il n'existerait pas sans elles.", true),
        o("Il utilise un connecteur illicite", "L'objection n'est pas formelle mais conceptuelle."),
        o("Il suppose le solipsisme", "Le problème est ailleurs : le passage de l'épistémique à l'ontologique."),
        o("Il ne parle pas d'expérience", "Il en parle : c'est sa première prémisse."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["representation"],
      type: "qcm",
      question: "Dans les Méditations (III), quelle est l'origine des idées « adventices » selon Descartes ?",
      options: [
        o("Elles viennent du dehors par les sens", "Les factices sont fabriquées par l'esprit, les innées sont en lui d'origine.", true),
        o("Elles sont fabriquées par l'esprit", "Ce sont les idées factices."),
        o("Elles sont innées", "Ce sont les idées innées."),
        o("Elles viennent de Dieu seul", "Descartes n'en fait pas la définition des adventices."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["phenomene"],
      type: "qcm",
      question: "Pourquoi la réfutabilité de Popper ne rend-elle pas non-sens les énoncés métempiriques ?",
      options: [
        o("Parce qu'elle sépare science et non-science, non sens et non-sens", "Popper refuse expressément d'en faire un critère de signification.", true),
        o("Parce qu'elle est elle-même vérifiable", "Le critère de vérification est celui du Cercle de Vienne, non de Popper."),
        o("Parce que les énoncés métempiriques sont réfutables", "Ils ne le sont par définition pas par l'expérience."),
        o("Parce qu'elle n'a pas de rapport avec la science", "Elle porte précisément sur la science."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["objectivite"],
      type: "vraifaux",
      affirmation: "Pour Wittgenstein (Tractatus, 5.62 à 5.64), le solipsisme strictement développé coïncide avec le réalisme pur.",
      juste: true,
      pourquoi: "Ce que le solipsisme veut dire est correct, mais il se montre sans se dire ; développé strictement, il se confond avec le réalisme pur, le moi se réduisant à un point sans étendue.",
    },
  ],
};
