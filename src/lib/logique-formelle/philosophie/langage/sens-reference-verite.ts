import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const sensReferenceVerite: Chapitre = {
  id: "sens-reference-verite",
  titre: "Sens, référence, vérité et signification",
  resume:
    "Frege (sens et dénotation), noms propres et descriptions, indexicaux, sémantique vériconditionnelle, signification et vérité (Tarski, usages de « vrai », Putnam, Rorty), principe de non-contradiction chez Panis, positivisme logique et « mots sans sens », noms divins et vérité de la parole divine chez les théologiens.",
  notions: [
    { id: "enigme", nom: "L'énigme de l'identité : sens (mode de présentation) et dénotation chez Frege" },
    { id: "phrase-frege", nom: "Pensée, valeur de vérité, compositionnalité et contextes obliques" },
    { id: "descriptivisme", nom: "Mill et le descriptivisme : noms sans connotation, noms comme descriptions abrégées" },
    { id: "kripke", nom: "Kripke : désignateur rigide, trois objections, chaîne causale" },
    { id: "putnam", nom: "Putnam : la Terre jumelle et l'externalisme sémantique" },
    { id: "descriptions", nom: "Descriptions définies : Russell, Strawson, Donnellan, accointance" },
    { id: "indexicaux", nom: "Indexicaux : caractère et contenu, particuliers égocentriques, « je »" },
    { id: "vericond", nom: "Sémantique vériconditionnelle : atouts, limites, signification naturelle et non naturelle" },
    { id: "usages-vrai", nom: "Les usages de « vrai » : vrai et vérité, intemporalité, acceptabilité, deux usages" },
    { id: "theories-verite", nom: "Théories de la vérité : correspondance, cohérence, pragmatisme, déflationnisme, métalangage" },
    { id: "non-contradiction", nom: "Identité, non-contradiction et preuve rétorsive" },
    { id: "pretentions", nom: "Prétention à la validité, universalité, langage commun et incommensurabilité" },
    { id: "positivisme", nom: "Positivisme logique : principe de vérification et critiques" },
    { id: "noms-divins", nom: "Noms divins : attributs, noms d'actes, tawqīf" },
    { id: "parole-divine", nom: "Véracité de la parole divine : ṣidq muʿtazilite et arguments d'al-Ījī" },
  ],
  sections: [
    {
      id: "frege",
      titre: "Frege : sens et dénotation",
      blocs: [
        {
          b: "p",
          t: "Un nom désigne un objet : voilà l'idée la plus simple du langage. Elle se heurte vite à des faits têtus. « Cicéron » et « Tullius » désignent le même homme, et pourtant tu peux croire sans contradiction que l'un était orateur et douter de l'autre. Une phrase sur un personnage de roman peut avoir un sens parfaitement clair alors que personne ne lui répond dans le monde. Ce chapitre suit les philosophes qui ont pris ces difficultés au sérieux, de Frege à Kripke, puis demande ce que « vrai » veut dire et ce qu'un énoncé dépourvu de vérifiabilité (ou une parole divine) peut signifier. Le signe lui-même (Saussure, la convention) relève du chapitre « Le langage et le signe » du même domaine ; l'usage comme source du sens, du chapitre « Définir, nommer, employer les mots ».",
        },
        {
          b: "histoire",
          titre: "Frege (1848-1925) et « Sur le sens et la dénotation » (1892)",
          t: [
            "Gottlob Frege est d'abord un logicien : il veut fonder l'arithmétique sur la logique (*Les fondements de l'arithmétique*, 1884) et pour cela il invente un langage formel, l'*Idéographie* (1879). Il ne se prétend pas philosophe du langage naturel ; ce sont les besoins de son système qui le conduisent à distinguer ce qu'un signe exprime et ce qu'il désigne.",
            "Son article « Über Sinn und Bedeutung » paraît en 1892 dans la *Zeitschrift für Philosophie und philosophische Kritik*. On le traduit en français par « Sur le sens et la dénotation » : le mot allemand *Bedeutung*, qui signifie d'ordinaire « signification », y désigne l'objet visé, ce qu'on appelle aussi la **référence**. Les deux mots (dénotation, référence) sont ici synonymes. Frege reprend plus tard ces idées dans « La pensée » (*Der Gedanke*, 1918).",
          ],
        },
        { b: "h", t: "L'énigme de l'identité" },
        {
          b: "p",
          t: "Frege part d'un constat qu'il avait déjà rencontré dans l'*Idéographie* (voir, pour ce premier état de sa pensée et pour l'identité en logique, le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats »). Si $a = b$ est vraie, les deux signes désignent le même objet, et pourtant $a = b$ et $a = a$ n'ont pas la même valeur : la première peut apprendre quelque chose, la seconde jamais. Voici l'argument, dans la forme qu'on lui donne d'habitude.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "« L'étoile du soir est l'étoile du soir » est triviale : on la sait sans rien savoir d'astronomie. « L'étoile du soir est l'étoile du matin » est informative : on a mis des siècles à la découvrir.",
            "Pourtant les deux noms désignent le même astre, Vénus. Si un nom n'était que l'étiquette de son objet, les deux phrases diraient la même chose du même objet : qu'il est identique à lui-même.",
            "Donc la différence se trouve ailleurs que dans l'objet désigné : dans la **manière dont l'objet est donné**. C'est ce que Frege appelle le **sens** (*Sinn*) du nom, son **mode de présentation** (*Art des Gegebenseins*).",
            "Le sens est ce que le locuteur saisit en comprenant le nom ; il explique que l'état cognitif de celui qui accepte une phrase puisse différer de celui qui accepte l'autre.",
          ],
        },
        {
          b: "def",
          titre: "sens, dénotation, idée",
          t: [
            "Le **sens** d'une expression est la manière dont elle présente ce qu'elle désigne ; il est objectif, communicable, et c'est lui que l'on comprend. La **dénotation** (ou référence) est l'objet désigné. Un sens détermine au plus une dénotation ; une même dénotation peut être présentée par plusieurs sens.",
            "L'**idée** (*Vorstellung*) est l'image mentale qu'un individu associe au mot : elle est subjective, varie d'une personne à l'autre et d'un jour à l'autre, et n'entre pas dans la signification.",
          ],
        },
        {
          b: "ex",
          titre: "la lunette de Frege",
          t: "Frege compare : la Lune, que l'on regarde, est la dénotation ; l'image réelle qu'elle forme dans l'objectif de la lunette, la même pour tous les observateurs, est le sens ; l'image que chacun forme sur sa rétine est l'idée. L'image de l'objectif dépend du point de vue (donc elle n'est pas la Lune), mais elle est objective (donc elle n'est pas dans la tête de quelqu'un).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hespérus et Phosphorus", t: "Deux sens (l'astre qu'on voit le soir, l'astre qu'on voit le matin), une dénotation (Vénus). La découverte de l'identité est une découverte empirique." },
            { titre: "2 + 3 et 5", t: "Deux sens, une dénotation (le nombre cinq). Le calcul n'est pas vide : passer de l'un à l'autre demande un effort." },
            { titre: "Aristote", t: "Frege note, en passant, que le sens du nom peut varier selon les locuteurs : pour l'un, « l'élève de Platon et le maître d'Alexandre » ; pour un autre, « le Stagirite ». Il y voit une imperfection des langues naturelles, qu'une langue bien faite éviterait." },
          ],
        },
        { b: "h", t: "Une pensée, une valeur de vérité" },
        {
          b: "p",
          t: "Frege applique la distinction aux phrases. Le **sens** d'une phrase assertive est une **pensée** (*Gedanke*) : ce qu'on saisit en la comprenant, et que d'autres peuvent saisir. Sa **dénotation** est sa **valeur de vérité** : le Vrai ou le Faux, deux objets logiques. L'argument est celui de la substitution. Remplace dans une phrase vraie un nom par un autre de même dénotation : la phrase reste vraie, alors que la pensée a changé. Ce qui se conserve, c'est la valeur de vérité ; donc c'est elle, et non la pensée, qui joue pour la phrase le rôle de dénotation.",
        },
        {
          b: "retenir",
          titre: "la compositionnalité à deux étages",
          t: [
            "Le sens d'une phrase se compose des sens de ses parties ; sa dénotation, des dénotations de ses parties.",
            "Deux phrases vraies ont donc même dénotation (le Vrai) tout en exprimant des pensées différentes : c'est ce qui sépare « 2 + 2 = 4 » de « Paris est en France ».",
          ],
        },
        {
          b: "p",
          t: "Cette dénotation de phrase fait un étrange effet, et Frege le sait : toutes les vérités dénotent la même chose. Le raisonnement est ensuite repris, sous le nom d'argument de la fronde, par Church et Gödel contre l'idée que les phrases désignent des faits : on le trouve dans le chapitre « Vérifacteurs et logique » de la logique « Vérifacteurs : ce qui rend vrai », avec sa discussion.",
        },
        { b: "h", t: "Contextes obliques et noms vides" },
        {
          b: "p",
          t: "Si la dénotation d'un tout ne dépend que de la dénotation des parties, on devrait pouvoir toujours remplacer un nom par un nom coréférent. Or « Copernic croyait que les orbites des planètes sont des cercles » ne se prête pas à cette substitution (on dit que le contexte est **opaque** ; voir le piège de la substitution dans le chapitre « L'identité et le dénombrement »). Frege en donne une explication, qui sauve son principe : dans le **discours indirect**, les mots ne désignent pas leur dénotation habituelle mais leur **sens habituel**. La proposition subordonnée a pour dénotation, non une valeur de vérité, mais la pensée qu'elle exprime ; et ce qu'on remplace alors, c'est un sens par un autre sens, ce qui change évidemment la phrase.",
        },
        {
          b: "p",
          t: "Reste le cas des noms qui ne désignent rien. Frege l'admet : « Ulysse fut déposé sur le rivage d'Ithaque pendant son sommeil » a un sens, mais le nom n'a pas de dénotation ; la phrase n'a donc pas de valeur de vérité. Dans une science, c'est un défaut ; dans un poème, on s'en contente. C'est la source de la discussion sur les présuppositions, traitée dans le chapitre « Les descriptions définies » de la logique « Logique libre ».",
        },
        { b: "h", t: "Le sens et l'esprit" },
        {
          b: "p",
          t: "Frege refuse que la logique se ramène à la psychologie (c'est son **antipsychologisme**, défendu dès 1884), et le sens n'est pas une idée. Mais l'énigme de l'identité fait du sens la clé de la **valeur cognitive** d'une phrase : ce qui fait que deux phrases coréférentes ne s'échangent pas dans la tête d'un sujet. Celui qui sait que Vénus est l'étoile du soir sans savoir que c'est l'étoile du matin est dans un état cognitif autre que celui qui sait les deux, alors que les deux phrases ont la même référence. Une théorie de la signification doit donc rendre compte de ce que le locuteur a dans l'esprit quand il comprend : on a parlé, à propos de ce tournant (cité par Récanati, *Direct Reference*, 1993), de **psychologisation de la sémantique**. Elle est le point de départ de la philosophie de l'esprit sur le contenu ; voir le chapitre « Intentionnalité, croyance et contenu mental » du domaine « Philosophie de l'esprit ».",
        },
        {
          b: "rem",
          titre: "mode de présentation et sens : les néo-frégéens",
          t: "Les philosophes de l'esprit qui parlent de « modes de présentation » (Evans, *The Varieties of Reference*, 1982 ; Peacocke, *Sense and Content*, 1983) reprennent explicitement le sens frégéen : le contenu d'une pensée comprend la manière dont l'objet est donné. Certains de ces modes sont *de re* : ils dépendent de l'existence de l'objet (voir « de re » et « de dicto » dans le chapitre « Plusieurs agents » de la logique « Logique épistémique »). Pour un nom, ou pour une pensée sur un objet que l'on voit, il n'y a pas de sens sans objet : Frege admettait, lui, un sens sans dénotation.",
        },
        {
          b: "piege",
          titre: "le sens n'est pas l'intension, ni la définition",
          t: "Frege n'a jamais dit que le sens d'un nom propre est une définition. Il admet que le sens varie d'un locuteur à l'autre. Quand tu rencontres « le sens frégéen est une description », tu lis une interprétation (Russell, puis les descriptivistes), non une thèse de Frege. Un critère existe pourtant : deux phrases ont des sens différents si quelqu'un qui les comprend toutes deux peut, sans irrationalité, accepter l'une et refuser l'autre. C'est le critère « intuitif » de différence de sens (Evans).",
        },
        {
          b: "retenir",
          t: [
            "Sens : mode de présentation, objectif ; dénotation : objet désigné ; idée : image subjective.",
            "L'énigme de l'identité montre que deux noms de même dénotation peuvent différer de sens.",
            "Une phrase exprime une pensée (son sens) et dénote une valeur de vérité.",
            "Dans le discours indirect, les mots dénotent leur sens habituel : c'est pourquoi la substitution y échoue.",
            "Le sens est ce qui fait varier l'état cognitif : la sémantique rejoint la psychologie.",
          ],
        },
      ],
    },
    {
      id: "noms",
      titre: "Le nom propre a-t-il un sens ?",
      blocs: [
        {
          b: "p",
          t: "Si les noms propres avaient un sens au sens de Frege, quel serait-il ? « Aristote » se distingue-t-il de « le précepteur d'Alexandre » ? La question traverse tout le XXᵉ siècle. Les réponses se rangent en trois familles : le nom est une étiquette sans sens (Mill), le nom est une description abrégée (Frege selon la lecture courante, Russell, Searle), le nom est un désignateur rigide relié à son porteur par une chaîne historique (Kripke).",
        },
        { b: "h", t: "Mill : désigner sans connoter" },
        {
          b: "p",
          t: "John Stuart Mill (*Système de logique*, 1843, livre I, chapitre II) distingue les noms **connotatifs**, qui désignent un sujet et impliquent un attribut (« blanc », « homme »), et les noms **non connotatifs**. Les noms propres sont de ces derniers : ils **dénotent** sans **connoter**. Ce sont des marques attachées aux choses, comme la craie dont on marque une porte pour la reconnaître. Son exemple : une ville peut s'appeler « Dartmouth » parce qu'elle est à l'embouchure de la Dart ; si la rivière change de cours, elle gardera son nom. Le nom n'avait donc jamais *voulu dire* « à l'embouchure de la Dart ».",
        },
        {
          b: "p",
          t: "La position de Mill rend bien compte du fait qu'on utilise un nom sans rien savoir de son porteur. Mais elle est démunie devant l'énigme de l'identité (« Hespérus est Phosphorus » serait aussi vide que « Hespérus est Hespérus ») et devant les noms vides (« Pégase » n'est l'étiquette de rien).",
        },
        { b: "h", t: "Le descriptivisme" },
        {
          b: "def",
          titre: "descriptivisme",
          t: "Le **descriptivisme** est la thèse que le sens d'un nom propre est une description (ou un ensemble de descriptions) que le locuteur associe à son porteur ; le nom désigne l'unique individu qui y satisfait. Frege l'esquisse (le sens d'« Aristote » serait « l'élève de Platon et le maître d'Alexandre »). Russell l'adopte : un nom propre ordinaire est une **description définie déguisée** (*Problèmes de philosophie*, 1912, chapitre V, avec l'exemple de « Bismarck »).",
        },
        {
          b: "p",
          t: "Russell réserve le nom propre « logiquement propre » à un mot comme « ceci », qui désigne directement un objet dont on a l'accointance (*La philosophie de l'atomisme logique*, 1918) : les noms de la langue ordinaire n'en sont pas. John Searle (« Proper Names », *Mind*, 1958) assouplit la thèse : le nom est lié à un **faisceau** de descriptions, et il désigne ce qui satisfait un nombre suffisant d'entre elles, sans qu'aucune soit indispensable.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un nom propre doit avoir un sens (sinon l'énigme de l'identité est insoluble). (P1)",
            "Le sens d'un nom propre est la description (ou le faisceau de descriptions) que le locuteur y associe. (P2)",
            "Donc « Aristote » est équivalent à une description telle que « l'élève de Platon et le précepteur d'Alexandre ». (C)",
          ],
        },
        {
          b: "p",
          t: "Cet argument explique l'identité informative, les noms vides (la description n'est satisfaite par rien) et la manière dont un nom se rattache à son porteur sans contact direct. Kripke l'a pourtant contesté point par point.",
        },
        { b: "h", t: "Kripke : désignateurs rigides et chaînes causales" },
        {
          b: "histoire",
          titre: "La logique des noms propres (1970-1980)",
          t: "Saul Kripke donne en janvier 1970, à Princeton, trois conférences intitulées *Naming and Necessity*. Elles paraissent en 1972 dans le recueil *Semantics of Natural Language* (Davidson et Harman), puis en volume en 1980 (traduction française : *La logique des noms propres*, 1982). Elles transforment la philosophie du langage et la métaphysique : elles rendent respectables les questions sur l'essence et sur la nécessité des identités.",
        },
        {
          b: "def",
          titre: "désignateur rigide",
          t: "Une expression est un **désignateur rigide** si elle désigne le même objet dans tous les mondes possibles où cet objet existe ; elle est **non rigide** sinon. « Nixon » est rigide ; « le vainqueur de l'élection présidentielle américaine de 1968 » ne l'est pas, car un autre candidat aurait pu l'emporter. Pour les mondes possibles, voir le chapitre « La sémantique de Kripke » de la logique « Logique modale ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection modale", t: "Aristote aurait pu ne pas être le précepteur d'Alexandre ; il aurait pu, après tout, mourir enfant sans rien faire de ce qu'on lui attribue. Il serait resté Aristote. Si « Aristote » signifiait « le précepteur d'Alexandre », « Aristote aurait pu ne pas être précepteur d'Alexandre » serait contradictoire. Or elle est vraie : le nom est rigide, la description ne l'est pas." },
            { titre: "Objection épistémique", t: "Si la description faisait le sens, « Aristote fut le précepteur d'Alexandre » serait analytique, connue a priori. C'est un fait historique, qu'on a appris et qu'on pourrait réviser." },
            { titre: "Objection sémantique : ignorance et erreur", t: "Beaucoup de locuteurs emploient « Cicéron » ou « Feynman » sans connaître de description qui les distingue (« un physicien célèbre »), et le nom désigne quand même. Et si la description associée est fausse, le nom ne désigne pas ce qui s'y plie : tout le monde attribue à « Gödel » le théorème d'incomplétude ; supposons qu'un certain Schmidt l'ait vraiment démontré. Le descriptivisme dirait que « Gödel » désigne Schmidt. C'est absurde : nous parlons de Gödel, qui n'a rien démontré, tout simplement." },
          ],
        },
        {
          b: "p",
          t: "Kripke propose une autre image : la **chaîne causale-historique**. Un objet est d'abord nommé lors d'un **baptême**, soit en le montrant, soit en fixant la référence par une description. Le nom se transmet ensuite de locuteur en locuteur ; chacun a l'intention d'employer le nom comme celui dont il l'a appris. Le nom désigne l'individu au bout de la chaîne, que les locuteurs en sachent long ou peu.",
        },
        {
          b: "ex",
          titre: "fixer la référence n'est pas donner le sens",
          t: "Supposons qu'on baptise « un mètre » la longueur de la barre S à Paris à un instant t₀. La description « la longueur de S à t₀ » **fixe la référence** du terme ; elle n'en est pas le sens : la barre aurait pu, au même instant, avoir une autre longueur, et un mètre aurait quand même été cette longueur-ci. Celui qui a fait le baptême sait *a priori* que la barre mesure un mètre, et pourtant c'est contingent : un cas de contingent a priori (voir le chapitre « Nécessaire, possible, contingent » de la logique « Logique modale », qui sépare nécessaire, a priori et analytique). Même mécanisme pour « Hespérus est Phosphorus » : vraie nécessairement (si les deux noms désignent Vénus, elle n'aurait pu être autre que Vénus), mais connue seulement par l'expérience.",
        },
        {
          b: "p",
          t: "Cette image a ses propres objections. **Evans** (« The Causal Theory of Names », 1973) montre que la chaîne ne suffit pas : « Madagascar » désignait à l'origine une partie du continent africain ; la confusion de Marco Polo, qui l'a appliqué à l'île, a déplacé la référence. Une chaîne causale intacte n'a donc pas préservé le porteur. Kripke lui-même relève que ses thèses laissent subsister l'énigme de Frege : dans « Un puzzle sur la croyance » (1979), Pierre, Français, croit que « Londres est jolie » ; arrivé à Londres, il apprend l'anglais par immersion et croit que « London is not pretty », sans savoir que c'est la même ville. Il n'y a aucune description à incriminer : le nom est le même, la croyance semble contradictoire sans que Pierre soit irrationnel.",
        },
        {
          b: "rem",
          titre: "après Kripke",
          t: "Les **néo-descriptivistes** (on les rattache à Jackson et à Chalmers) répondent en rendant la description rigide : « le précepteur d'Alexandre *dans le monde actuel* ». Les **millians** (Salmon, Soames) tiennent que le nom n'a que sa référence pour contribution à la proposition, et qu'il faut expliquer l'énigme de Frege autrement, par la pragmatique. La question reste ouverte ; l'important est de retenir les deux points que Kripke a gagnés : la rigidité des noms et la distinction entre fixer une référence et donner un sens.",
        },
        { b: "h", t: "Putnam : les significations ne sont pas dans la tête" },
        {
          b: "p",
          t: "Hilary Putnam (« The Meaning of ‹ Meaning › », 1975) étend l'argument aux noms d'espèces naturelles (« eau », « or », « tigre »). Imagine une Terre jumelle, identique à la nôtre, sauf que ce qu'on y appelle « eau » est un liquide, désigné par la formule XYZ, et non H₂O. Avant la chimie moderne (disons en 1750), Oscar et son double Oscar-jumeau sont dans le même état mental : mêmes croyances, mêmes images, mêmes descriptions (« liquide clair, potable, qui tombe en pluie »). Pourtant le mot d'Oscar désigne H₂O et celui du jumeau XYZ. Donc, conclut Putnam, la signification n'est pas déterminée par ce qui se passe dans la tête : « les significations ne sont pas dans la tête ». C'est l'**externalisme sémantique**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contre le sens qui détermine la référence", t: "Chez Frege, le sens détermine la référence, et le sens est dans l'esprit du locuteur. Putnam montre qu'on ne peut avoir les deux : à état mental identique, la référence diffère." },
            { titre: "La division du travail linguistique", t: "Je ne sais pas distinguer un orme d'un hêtre, et mes mots désignent pourtant ces arbres : je m'appuie sur des experts qui, eux, le savent. La référence d'un mot dépend de la communauté, non de ce que chacun sait." },
            { titre: "Un renfort : Burge", t: "Tyler Burge (« Individualism and the Mental », 1979) généralise : un patient qui croit avoir de l'« arthrite » à la cuisse a une croyance dont le contenu dépend de l'usage médical de sa communauté. Voir les conséquences pour le contenu mental dans le domaine « Philosophie de l'esprit »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Mill : les noms propres dénotent sans connoter. Descriptivisme (Russell, Searle) : un nom abrège une description ou un faisceau.",
            "Kripke : trois objections (modale, épistémique, sémantique) ; les noms sont rigides ; la référence se transmet par une chaîne historique après un baptême ; fixer la référence n'est pas donner le sens.",
            "Evans (Madagascar) et le puzzle de Pierre sont des limites de la théorie causale.",
            "Putnam : à état mental identique, « eau » peut désigner H₂O ou XYZ ; les significations ne sont pas dans la tête.",
          ],
        },
      ],
    },
    {
      id: "descriptions-indexicaux",
      titre: "Descriptions et indexicaux",
      blocs: [
        { b: "h", t: "Les descriptions définies : ce que la philosophie du langage ajoute" },
        {
          b: "p",
          t: "La logique des descriptions est faite ailleurs : l'analyse de Russell et ses portées dans le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats », les variantes négative, neutre et positive, le principe de Lambert et la présupposition de Strawson dans le chapitre « Les descriptions définies » de la logique « Logique libre ». Retiens seulement la formule, que la suite emploie : « le roi de France est chauve » se lit comme l'affirmation qu'il y a un roi de France, qu'il n'y en a qu'un, et qu'il est chauve.",
        },
        {
          b: "formule",
          f: "∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)",
          legende: "L'analyse de Russell : $R$ pour « être roi de France », $C$ pour « être chauve ». Il n'y a plus de sujet « le roi de France » : la phrase tout entière est une quantification.",
        },
        {
          b: "p",
          t: "Ce que la philosophie du langage met au premier plan, c'est la **raison** de cette analyse. Russell (« On Denoting », *Mind*, 1905) se bat contre les « faux référents induits par la grammaire » : parce que « le roi de France est chauve » a la forme d'un sujet suivi d'un prédicat, on croit qu'il y a quelque chose, le roi de France, dont on parle, et l'on est conduit à lui faire une place (Meinong : il subsiste sans exister). La forme grammaticale est trompeuse ; la **forme logique** est autre. Cette idée, que le langage ordinaire déguise la pensée, est aussi celle du *Tractatus* de Wittgenstein (4.002). Lewis Carroll en donne une illustration comique : à Alice qui dit ne voir « personne sur la route », le Roi Blanc répond qu'il voudrait bien avoir de tels yeux, voir Personne, et à cette distance encore. Personne n'est pas un nom, mais un quantificateur.",
        },
        {
          b: "rem",
          titre: "accointance et description : deux sortes de connaissance",
          t: [
            "Russell sépare la connaissance **par accointance**, directe (les données des sens, soi-même, les universaux) et la connaissance **par description** (les autres personnes, les choses éloignées, le passé). Son **principe d'accointance** (*Problèmes de philosophie*, 1912, chapitre V) : toute proposition que nous pouvons comprendre est composée uniquement d'éléments dont nous avons l'accointance. On comprend « Bismarck était rusé » parce que « Bismarck » est une description déguisée, faite d'éléments que nous connaissons.",
            "Cela permet de séparer deux sortes d'énoncés. Une proposition **universelle sans référent**, comme « tous les centaures sont mortels », s'écrit $∀x(Cx → Mx)$ : elle ne s'engage pas sur l'existence des centaures. Une proposition **de base empirique**, comme « ceci est rouge », rapporte une donnée dont on a l'accointance. La théorie des descriptions donne le moyen de les traiter sans objets douteux.",
          ],
        },
        {
          b: "rem",
          titre: "une lecture, non une doctrine : types et descriptions",
          t: "Une lecture d'épistémologie voit chez Russell un seul geste dans deux entreprises : la théorie des types, qui permet de *penser vrai* en évitant la contradiction, et la théorie des descriptions, qui permet de *décrire le monde extérieur* sans les faux référents de la grammaire. Ce n'est pas une thèse de Russell : c'est une interprétation. Elle a pourtant un appui précis : dans les *Principia Mathematica* (1910-1913), les descriptions comme les classes sont des **symboles incomplets**, définis seulement en contexte, ce qui permet de supprimer des entités apparentes. Les deux problèmes (la Contradiction, l'existence du monde extérieur) restent distincts ; c'est la méthode, l'analyse par définition contextuelle, qui est commune.",
        },
        {
          b: "evaluateur-po",
          structure: { domaine: ["1", "2", "3"], predicats: { R: ["1", "2"], C: ["1"] } },
          formules: ["∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)", "¬∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)", "∃x Rx", "∃x(Rx ∧ ∀y(Ry → y = x) ∧ ¬Cx)"],
          legende: "Ici il y a deux rois, 1 et 2, et seul 1 est chauve. La phrase « le roi est chauve » est fausse (il n'y a pas un unique roi), et sa négation à portée large est vraie : l'unicité fait partie de ce que la phrase affirme.",
        },
        { b: "h", t: "Strawson, Donnellan : parler d'une chose, ou dire qu'il y en a une" },
        {
          b: "p",
          t: "P. F. Strawson (« On Referring », 1950) reproche à Russell de confondre la phrase et son emploi : *se servir* d'une description pour parler de quelqu'un, c'est présupposer qu'il y a quelqu'un, et non affirmer son existence ; la question du vrai et du faux ne se pose pas si la présupposition échoue. Le désaccord est exposé dans le chapitre « Les descriptions définies » de la logique « Logique libre ». Keith Donnellan en tire une distinction plus fine (« Reference and Definite Descriptions », *Philosophical Review*, 1966).",
        },
        {
          b: "def",
          titre: "usage attributif, usage référentiel",
          t: [
            "Une description est employée de manière **attributive** quand le locuteur veut parler de *quiconque* satisfait la description : « le meurtrier de Smith est fou », dit devant le cadavre atrocement mutilé, sans savoir qui l'a tué. Elle est employée de manière **référentielle** quand le locuteur s'en sert pour attirer l'attention sur une personne qu'il a en vue : « l'homme qui boit un martini est un ami de la maîtresse de maison », dit en montrant un invité qui, en réalité, boit de l'eau.",
            "Dans le second cas, le locuteur a réussi à parler de l'invité même si la description est fausse de lui. Dans le premier, si personne n'a tué Smith, la phrase échoue.",
          ],
        },
        {
          b: "p",
          t: "L'analyse de Russell convient à l'usage attributif ; l'usage référentiel semble lui échapper, et Strawson y trouve son intuition. Kripke (« Speaker's Reference and Semantic Reference », 1977) répond que la distinction est pragmatique : la **référence du locuteur** (qui visait l'invité) diffère de la **référence sémantique** de la description, et Russell peut très bien fournir celle-ci. Le débat entre sémantique et pragmatique dépasse le cadre de ce chapitre : voir « Actes de langage, implicature et communication ».",
        },
        {
          b: "retenir",
          t: [
            "Russell : la grammaire trompe, la forme logique de « le $F$ est $G$ » est une quantification avec unicité ; les noms ordinaires sont des descriptions déguisées.",
            "Strawson : parler de quelqu'un présuppose son existence ; Donnellan : deux emplois, attributif et référentiel ; Kripke : l'écart est entre référence du locuteur et référence sémantique.",
            "La lecture d'une unité entre types et descriptions est une interprétation, appuyée sur les symboles incomplets des *Principia*.",
          ],
        },
        { b: "h", t: "Les indexicaux" },
        {
          b: "ex",
          titre: "le plan de ville et le Chat",
          t: "Sur un plan de ville s'affiche « vous êtes ici », avec un point rouge. Dans un dessin du *Chat* de Philippe Geluck (cité dans l'introduction à la philosophie du langage d'Alain Lecomte), le Chat s'étonne : « les nouvelles vont vite ! » Il lit le plan comme si son auteur avait su, d'avance, qui passerait par là. Le jeu repose sur un fait : « vous » et « ici » ne désignent personne et aucun lieu précis tant que quelqu'un ne les lit pas quelque part.",
        },
        {
          b: "def",
          titre: "indexical (déictique)",
          t: "Un **indexical**, ou **déictique**, est une expression dont la référence dépend du **contexte d'énonciation** : *je* (le locuteur), *tu* (le destinataire), *ici* (le lieu), *maintenant*, *demain*, *celui-ci* (l'objet qu'on montre). Les indexicaux temporels sont repris dans le chapitre « Le temps dans la langue » de la logique « Logiques temporelles » ; ils engagent la sémantique à tenir compte de qui parle, où et quand.",
        },
        {
          b: "histoire",
          titre: "Reichenbach, Russell, Kaplan",
          t: [
            "Hans Reichenbach (*Elements of Symbolic Logic*, 1947) parle de mots **token-réflexifs** : « je » désigne la personne qui profère *cette* occurrence du mot. Russell (*An Inquiry into Meaning and Truth*, 1940 ; traduction française : *Signification et vérité*) les appelle **particuliers égocentriques** (*je*, *ici*, *maintenant*, *ceci*) et pose qu'ils se définissent à partir de « ceci » : « je » serait « la personne à laquelle ceci appartient », « maintenant » « le temps de ceci ». Un langage de portée universelle pourrait ainsi se passer d'eux.",
            "David Kaplan (« Demonstratives », circulé en 1977 et publié en 1989) montre que ce programme échoue et construit la sémantique de référence : on la résume par la distinction du **caractère** et du **contenu**.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Caractère", t: "La règle linguistique constante associée à l'expression : « je » désigne celui qui parle ; « ici », le lieu de l'énonciation. Elle fait passer d'un contexte à une référence." },
            { titre: "Contenu", t: "Ce que l'expression apporte dans un contexte donné : l'individu, le lieu, l'instant désignés. Le contenu de « je » dit par moi est moi-même." },
            { titre: "Pourquoi pas des descriptions ?", t: "Si « je » valait « le locuteur de ce discours », alors « j'aurais pu ne pas parler » serait fausse (le locuteur de ce discours ne pourrait pas ne pas parler). Or elle est vraie. « Je » est **directement référentiel** : il désigne un individu, rigidement, non pas une description (voir plus haut)." },
          ],
        },
        {
          b: "thm",
          nom: "« Je suis ici » : vrai à chaque fois, jamais nécessaire",
          t: [
            "Dans la logique des démonstratifs de Kaplan, « je suis ici maintenant » est **valide** : elle est vraie dans tout contexte *possible* d'énonciation, parce que quiconque la profère (sincèrement, en personne) est au lieu où il parle. C'est une vérité de **caractère**.",
            "Mais son **contenu** n'est pas nécessaire : proférée par moi à l'angle de la rue X, elle exprime que je suis à l'angle de la rue X, et j'aurais pu être ailleurs. Il faut donc séparer **validité de caractère** (vrai dans tout contexte) et **nécessité du contenu** (vrai dans tout monde).",
          ],
          preuve: [
            "Soit un contexte c, où l'agent est a et le lieu l. Dans c, « je suis ici » dit que a est en l. Or, par définition d'un contexte propre, a est en l dans c : la phrase est vraie dans c.",
            "Le contenu qu'elle exprime en c est que a est en l. Dans un monde où a est ailleurs, ce contenu est faux : il est contingent.",
          ],
        },
        {
          b: "p",
          t: "Cette « vérité automatique » est de plus sans information : on n'apprend rien de « je suis ici » (et l'on agace quelqu'un en la lui répondant quand il demande où l'on est). Comparer avec le **plan de ville** (modèle « à base indexicale ») : le point rouge marque la place où le plan est fixé ; pour qui le lit à cet endroit, il est toujours exact. Un **GPS** (modèle « déclaratif ») *calcule* une position : il peut se tromper. Le Chat fait comme si le plan était un GPS. Un cas voisin, discuté depuis Kaplan, est celui du répondeur téléphonique qui dit « je ne suis pas ici maintenant » : le contexte qui compte n'est plus celui de l'enregistrement.",
        },
        { b: "h", t: "Perry et le « je » : des indexicaux irréductibles" },
        {
          b: "p",
          t: "John Perry (« The Problem of the Essential Indexical », *Noûs*, 1979) raconte qu'il suit une traînée de sucre dans un supermarché pour avertir celui qui perd du sucre, et fait des tours. Il comprend enfin : « c'est *moi* qui perds du sucre ». Avant, il croyait « John Perry perd du sucre », sans se mettre en mouvement. La croyance « je perds du sucre » ne se ramène donc pas à une croyance exprimée avec un nom ou une description, même exacte : elle explique l'action. Frege avait déjà noté dans « La pensée » que le docteur Gustav Lauben, quand il pense « j'ai été blessé », pense à lui d'une manière que personne d'autre ne peut partager.",
        },
        {
          b: "p",
          t: "Gareth Evans (*The Varieties of Reference*, 1982, chapitre VII) examine les **pensées démonstratives** et la pensée de soi ; il défend une « Idée » de soi primitive, qui ne passe pas par une identification de soi parmi les objets. François Récanati a prolongé ces travaux sur l'indexicalité de la pensée (voir aussi le chapitre « Plusieurs agents » de la logique « Logique épistémique » pour le savoir de soi).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un nom propre doit renvoyer à un objet qu'on peut identifier indépendamment. (P1)",
            "« Je » est immunisé contre l'erreur d'identification : quand je ressens ma douleur, je ne peux pas me tromper sur *qui* souffre (Wittgenstein, *Cahier bleu* ; Shoemaker, 1968). (P2)",
            "Donc « je » n'est pas un nom propre qui désigne une personne. (C, selon Anscombe, « The First Person », 1975)",
          ],
        },
        {
          b: "piege",
          titre: "attention à cet argument",
          t: "Sous cette forme réduite, il est discutable. Kaplan répond que la règle de « je » (désigner l'agent du contexte) garantit la référence sans passer par l'identification : l'immunité à l'erreur ne prouve pas l'absence de référence. Anscombe soutient plus fort que « je » n'est pas une expression référentielle du tout, par un raisonnement subtil (le cas d'un sujet privé de toute sensation de son corps). La question du soi est reprise dans le domaine « Philosophie de l'esprit », au chapitre « Inconscient, soi, affects et identité personnelle ».",
        },
        {
          b: "retenir",
          t: [
            "Un indexical dépend du contexte ; Kaplan : caractère (règle) et contenu (référent dans un contexte).",
            "« Je suis ici » : vrai dans tout contexte, mais de contenu contingent.",
            "Russell (« ceci ») et Reichenbach voulaient les réduire ; Kaplan et Perry montrent qu'ils sont irréductibles aux descriptions.",
            "Anscombe : « je » n'est pas un nom ; discuté (immunité à l'erreur ≠ absence de référence).",
          ],
        },
      ],
    },
    {
      id: "vericonditionnel",
      titre: "Signification et conditions de vérité",
      blocs: [
        {
          b: "def",
          titre: "sémantique vériconditionnelle",
          t: "La **sémantique vériconditionnelle** soutient que comprendre une phrase assertive, c'est savoir dans quelles conditions elle est vraie ; le sens d'une phrase est l'ensemble de ses conditions de vérité. Les sources en sont Frege et le *Tractatus* de Wittgenstein (4.024 : comprendre une proposition, c'est savoir ce qui arrive si elle est vraie), puis Davidson (« Truth and Meaning », 1967).",
        },
        {
          b: "p",
          t: "Exemple : « la tour Eiffel est à Paris » est vraie ; « la tour Eiffel est à Lyon » est fausse. Celui qui comprend les deux sait ce qu'il faudrait pour que chacune soit vraie, et c'est ce savoir qui constitue sa compréhension. Remarque historique : Frege (1848-1925) ne se voulait pas sémanticien du langage naturel ; il construisait le langage de l'arithmétique. C'est la postérité qui en a fait une théorie générale de la signification.",
        },
        {
          b: "h",
          t: "Davidson : une théorie de la vérité comme théorie du sens",
        },
        {
          b: "p",
          t: "Davidson propose de prendre au sérieux la définition de la vérité de Tarski (voir le chapitre « Tarski et la hiérarchie des langages » de la logique « Paradoxes et vérité » : la convention T et les phrases-T) : une théorie de la signification pour une langue serait une théorie de la vérité qui en tire, pour chaque phrase, une phrase-T (« ‹ la neige est blanche › est vraie si et seulement si la neige est blanche »). Cette théorie est **compositionnelle** : elle se construit à partir des mots, et rend compte de la compréhension de phrases jamais entendues.",
        },
        {
          b: "p",
          t: "Objection de Foster (« Meaning and Truth Theory », 1976) : une phrase-T vraie ne donne pas forcément le sens. « ‹ La neige est blanche › est vraie si et seulement si l'herbe est verte » est un biconditionnel vrai, mais ne dit pas ce que la phrase signifie. Davidson répond par des contraintes : la théorie doit être **holiste** et empirique, testée par l'interprétation radicale d'un locuteur, guidée par un principe de charité qui attribue au locuteur des croyances en majorité vraies.",
        },
        { b: "h", t: "Les limites" },
        {
          b: "cartes",
          items: [
            { titre: "Phrases sans valeur de vérité", t: "Questions, ordres, promesses, vœux : « ferme la porte ! » n'est ni vraie ni fausse. Réponse de la tradition frégéenne : séparer la **force** de l'énoncé (assertion, question, ordre) de son **contenu**, qui, lui, a des conditions de vérité (le signe d'assertion de Frege). Austin pousse plus loin : beaucoup d'énoncés *font* quelque chose (voir « Actes de langage, implicature et communication »)." },
            { titre: "Conditions inaccessibles", t: "Les conditions de vérité de « il y avait un nombre pair de grains de sable sur cette plage sous César » existent, sans qu'on puisse les constater. Dummett (« What is a Theory of Meaning ? », 1975-1976) en tire que le sens ne saurait être la vérité transcendant la vérification : il serait plutôt ce qui est vérifiable ou démontrable. C'est l'**antiréalisme sémantique**, proche de l'intuitionnisme." },
            { titre: "Un savoir qui engage", t: "« Je sais que $φ$ » : l'interlocuteur évalue $φ$, non mon état d'esprit. Austin (« Other Minds », 1946) y voit l'engagement du locuteur : dire « je sais » revient à donner sa parole. Mais l'énoncé reste vrai ou faux, et « savoir » est **factif** (si je sais que $φ$, alors $φ$) : je me suis trompé si $φ$ est faux. Voir la logique « Logique épistémique »." },
          ],
        },
        {
          b: "p",
          t: "Ces limites ne ruinent pas la sémantique vériconditionnelle ; elles en dessinent le périmètre. Les chapitres voisins du domaine reprennent les énoncés comme actes (« Actes de langage, implicature et communication ») et la phrase comme porteur (« Prédication et prétention à la validité »).",
        },
        { b: "h", t: "Signifier : naturel et non naturel" },
        {
          b: "p",
          t: "Paul Grice (« Meaning », 1957) distingue deux emplois de « signifier ». La **signification naturelle** est un lien de signe à chose : « ces taches signifient la rougeole » ; elle est **factive** : si c'est vrai, le patient a la rougeole, et on ne peut la dire fausse. La **signification non naturelle** est celle des mots et des gestes : « trois coups de sonnette signifient que l'autobus est complet » ; elle peut être fausse (l'autobus a de la place), et elle dépend de l'intention du locuteur de produire une croyance par la reconnaissance de cette intention. La suite de la théorie de Grice est dans le chapitre « Actes de langage, implicature et communication ».",
        },
        {
          b: "rem",
          titre: "les théories informationnelles du contenu",
          t: "Les philosophes de l'esprit (Dretske, *Knowledge and the Flow of Information*, 1981 ; Fodor ; Stalnaker, *Inquiry*, 1984) cherchent à naturaliser le contenu mental à partir de la signification naturelle : une croyance porterait sur ce dont elle est le signe fiable. La difficulté est de comprendre alors comment une croyance peut être fausse, puisque la signification naturelle ne l'est jamais. Voir le chapitre « Intentionnalité, croyance et contenu mental » du domaine « Philosophie de l'esprit ».",
        },
        {
          b: "retenir",
          t: [
            "Sens d'une phrase = conditions de vérité (Frege, Tractatus, Davidson) ; la théorie de Tarski peut servir de théorie du sens, sous contraintes (Foster, charité).",
            "Limites : phrases non assertives (force et contenu), conditions inaccessibles (Dummett), engagement du locuteur (Austin).",
            "Grice : signification naturelle (factive) et non naturelle (peut être fausse).",
          ],
        },
      ],
    },
    {
      id: "verite",
      titre: "Vérité, « vrai » et acceptabilité",
      blocs: [
        {
          b: "p",
          t: "Les sections précédentes ont fait de la vérité l'étalon du sens. Que veut dire « vrai » ? Ce n'est pas la même question que « qu'est-ce qui rend une phrase vraie ? » (vérifacteurs : chapitres de la logique « Vérifacteurs : ce qui rend vrai ») ni que « comment définir la vérité d'un langage formel ? » (Tarski : chapitre « Tarski et la hiérarchie des langages »). Ici, on regarde l'**usage** du mot et les grandes théories qui en rendent compte. Les éléments de Panis qu'on reprend viennent de *La démonstration dialectique* ; ils servent de fil, mais les positions des autres auteurs sont exposées pour elles-mêmes.",
        },
        { b: "h", t: "« Vrai » n'est pas « vérité »" },
        {
          b: "p",
          t: "Panis note une différence d'usage. On dit « c'est la vérité » d'un énoncé descriptif (« il pleut »), alors qu'on dit « c'est vrai » de bien des énoncés, dont des **normatifs** : on tient pour vraie, au besoin, « il ne faut pas mentir ». Les théories qui limitent la vérité aux énoncés descriptifs ne rendent donc pas compte de l'usage ordinaire de « vrai ». C'est une remarque de langue, qui ne tranche pas la question métaéthique : les non-cognitivistes tiennent que « il ne faut pas mentir » n'est pas susceptible de vérité, même si on l'approuve (voir le chapitre « Métaéthique, valeurs et faits » du domaine « Morale et métaéthique »).",
        },
        { b: "h", t: "Le vrai est intemporel, la justification est datée" },
        {
          b: "p",
          t: "Une intuition de base : une position peut être fausse alors qu'on la croit vraie et valide, et inversement. On ne dit pas qu'un énoncé « était vrai hier et est faux aujourd'hui ». Si hier on le croyait vrai et qu'aujourd'hui on le croit faux, c'est qu'il était faux depuis toujours et qu'on se trompait (Popper, *La logique de la découverte scientifique*, 1934). Russell avait dit la même chose en 1912 : une croyance dépend de l'esprit pour *exister*, non pour être *vraie*.",
        },
        {
          b: "p",
          t: "Putnam (*Raison, vérité et histoire*, 1981) en tire que la vérité n'est pas l'**acceptabilité rationnelle** : la vérité est une propriété que l'énoncé garde, tandis que la justification varie avec le temps et les personnes. « La Terre est plate » était rationnellement acceptable il y a trois mille ans ; elle n'était pas vraie, car la Terre n'a pas changé de forme. Il propose alors d'identifier la vérité à une acceptabilité rationnelle **idéalisée** (c'est son « réalisme interne », qu'il a abandonné ensuite). La discussion de l'écart entre vérité et justification relève de la théorie de la connaissance ; elle est reprise dans le chapitre « L'acceptabilité rationnelle : vraisemblance et critère de préférence » de ce domaine voisin.",
        },
        { b: "h", t: "Le problème de la finitude et les deux usages" },
        {
          b: "p",
          t: "Panis pose un problème. Dire « c'est vrai » prétendrait à un point de vue intemporel, donc à l'acceptabilité par tout être rationnel en tout temps ; or notre finitude nous interdit d'y satisfaire. Faut-il juger l'usage courant erroné, ou corriger l'interprétation absolutiste ? Il reconnaît d'ailleurs qu'il emploie lui-même « vrai » et « faux ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rorty : un compliment", t: "Pour Rorty (« Sind Aussagen universelle Geltungsansprüche ? », 1994), « vrai » exprime l'approbation d'une communauté : un prédicat évaluatif sans norme universelle. Il paraît universel parce que, dans certains groupes, les **causes** de l'acceptation sont plus restreintes (le chimiste accepte moins aisément les vertus de l'alcool que le marchand de vin). Rorty distingue causes et raisons (*Contingence, ironie et solidarité*, 1989) et conteste la distinction. Dans sa réponse à Habermas (2000), « vrai » s'applique à ce que nous estimons justifié, à ceci près que quelqu'un, un jour, pourra montrer que c'était faux." },
            { titre: "La critique de Panis", t: "Si « vrai » n'exprimait que l'assentiment, rien ne le distinguerait de « beau », « bien », « émouvant », « attachant » : or la langue courante les distingue. Et la thèse n'explique pas qu'on dise qu'une position peut être vraie alors qu'on la croit fausse." },
            { titre: "Vrai comme vraisemblable", t: "« Vraisemblable » a la grammaire de « vrai » : incompatible avec « faux » tant qu'aucune objection pertinente n'apparaît, et sensible aux connaissances actuelles. On peut donc sauver « vrai » en contexte de finitude : *exempt d'objections pertinentes dans l'état actuel du savoir*, et non « irréfutable », « universellement acceptable » ou « exempt de doute ». C'est l'usage où l'on dit « c'est vrai » de l'assassinat de César (auquel Brutus a pris part) ou du tremblement de terre de Lisbonne (1755), sans pouvoir les vérifier." },
          ],
        },
        {
          b: "p",
          t: "Cette définition réformée est proche de Rorty, avec une réserve (quelqu'un pourra un jour rejeter ce que nous tenons pour justifié). Elle se heurte à l'objection de l'**instabilité** : le vraisemblable change avec les connaissances, donc il n'est pas intemporel, ce qui contredit l'intuition qu'une position peut être vraie alors qu'on la croit fausse. Panis en tire une **thèse de deux usages**, irréductibles : un « vrai » **pratique** (*sans problème connu*, compatible avec la finitude, qui qualifie des positions) et un « vrai » **spéculatif** ou réflexif (*valable pour tout être rationnel en tout temps*), légitime pour souligner la faillibilité de nos positions, non pour les qualifier (le cas de Putnam et de Popper). Panis estime que la définition du vrai « pratique » rend compte aussi de la formule de Wittgenstein dans *De la certitude* (« je ne peux pas me tromper en cela ») et de la réponse à « prouve-le ! » : on exprime qu'on ne connaît pas d'objection pertinente, non qu'on possède une preuve.",
        },
        {
          b: "piege",
          titre: "ne pas confondre la thèse de Panis avec la discussion",
          t: "Ce qui précède est la position d'un auteur, avec ses réserves. D'autres philosophes (Putnam, les réalistes) soutiennent que le vrai « pratique » n'est qu'un indice du vrai : qu'on le dise « vrai » parce qu'on ne connaît pas d'objection ne fait pas que c'est ce que « vrai » *veut dire*. L'accord sur l'usage n'entraîne pas l'accord sur le sens.",
        },
        { b: "h", t: "Les grandes théories de la vérité" },
        {
          b: "p",
          t: "Pour situer les positions précédentes, voici la carte des théories classiques. Les deux premières sont développées ailleurs : la correspondance dans les chapitres sur les vérifacteurs, et la tradition arabe de l'accord (*muṭābaqa*) dans le chapitre « Le vrai et le réel dans la tradition islamique » de la logique « Vérifacteurs : ce qui rend vrai ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Correspondance", t: "Est vrai ce qui dit ce qui est : « dire de ce qui est qu'il est, et de ce qui n'est pas qu'il n'est pas, c'est le vrai » (Aristote, *Métaphysique* Γ 7, 1011 b 26). Reprise par Russell, le premier Wittgenstein et Austin (« Truth », 1950), qui y voit une correspondance fixée par des conventions." },
            { titre: "Cohérence", t: "Est vrai ce qui s'accorde avec l'ensemble de nos énoncés (Bradley, Blanshard, *The Nature of Thought*, 1939 ; Neurath, pour qui aucun énoncé de protocole n'échappe à la révision). La difficulté : plusieurs systèmes cohérents peuvent s'opposer." },
            { titre: "Pragmatiste", t: "Est vrai ce qui est utile à croire (James, *Pragmatisme*, 1907) ou ce que l'enquête atteindrait à la fin (Peirce). Les deux dépendent de la maxime pragmatique : un concept se réduit à ses effets pratiques concevables (voir le chapitre « Définir, nommer, employer les mots »)." },
            { titre: "Consensus et acceptabilité idéale", t: "Habermas (« Wahrheitstheorien », 1973) : est vrai ce sur quoi s'accorderait une discussion idéale ; il a ensuite séparé la vérité de la justification. Putnam, Dummett : acceptabilité idéale ou assertabilité." },
            { titre: "Déflationnisme", t: "« Vrai » n'a pas de nature profonde. Ramsey (1927) : « il est vrai que $φ$ » ne dit rien de plus que $φ$ ; Strawson (« Truth », 1949) : dire « c'est vrai » est un acte d'assentiment ; Quine : « vrai » est un prédicat de **désquotation** ; Horwich (*Truth*, 1990) : le schéma d'équivalence épuise la notion. Le chapitre « Débats et critiques » de la logique « Vérifacteurs » en traite les rapports avec les vérifacteurs." },
          ],
        },
        {
          b: "rem",
          titre: "la maxime pragmatique (Peirce, 1878)",
          t: "Dans « Comment rendre nos idées claires » (*Popular Science Monthly*, 1878), Peirce pose que concevoir un objet, c'est concevoir les effets pratiques qu'on peut en attendre. Pour qui l'adopte, un concept inutile ou inapplicable n'a pas de signification : il n'y a rien à comprendre sous le concept de X en dehors des usages du mot « X » (la formule est de Rorty), et toute différence conceptuelle doit se traduire en une différence dans la pratique. Panis s'en sert pour demander ce que le concept de « validité universelle » ajoute à l'usage. Le chapitre « Définir, nommer, employer les mots » traite la maxime comme méthode.",
        },
        { b: "h", t: "À quoi sert le prédicat « vrai » ?" },
        {
          b: "p",
          t: "Si « il est vrai que la neige est blanche » équivaut à « la neige est blanche », on peut se demander à quoi sert le mot « vrai ». Quine (*La poursuite de la vérité*, 1990) répond, avec les déflationnistes, que c'est un détour, qui sert à parler de phrases : attribuer la vérité à un énoncé, c'est seulement énoncer, par **montée sémantique**, ce que l'énoncé dit. Le prédicat est surtout utile pour **généraliser** (« tout ce que Marie a dit est vrai ») et pour **endosser** des phrases qu'on ne peut pas répéter.",
        },
        {
          b: "p",
          t: "Panis conteste que le prédicat soit toujours superflu : on peut asserter « ‹ la neige est blanche › est vraie » pour marquer qu'on prétend plus que *meilleure que ses concurrentes*. Il impute la thèse de Quine à ceux qui se demandent ce qu'est la vérité avant d'examiner ce que prétendent les énoncés. Il précise que son propos ne conteste pas Tarski : la définition de 1944 (« La conception sémantique de la vérité », *Philosophy and Phenomenological Research*, 4) est une définition formelle du concept de vérité, non une description de ce que prétendent les énoncés, lesquels visent tantôt la vérité, tantôt la seule vraisemblance. Il renvoie aussi à des remarques de Wittgenstein dans *De la certitude*.",
        },
        { b: "h", t: "Le langage et le métalangage" },
        {
          b: "p",
          t: "Panis reproche à la distinction de Tarski entre langage-objet et métalangage de rendre impossible un énoncé comme « toutes les propositions comportent une prétention à la validité » : il ne peut être dit en aucun langage de la hiérarchie sans être d'un niveau supérieur à lui-même. Et si on le met dans un métalangage B, l'énoncé de B comporte lui aussi une prétention, pour laquelle il faudrait un langage C, et ainsi de suite : la régression des métalangages, qui rappelle le trilemme de Münchhausen (voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » du domaine « Théorie de la connaissance »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans une hiérarchie de langages, aucun énoncé ne peut quantifier sur tous les énoncés, y compris sur lui-même. (P1)",
            "Pour dire que l'énoncé de B comporte aussi une prétention, il faut un langage C, et ainsi de suite. (P2)",
            "Donc la déduction (la logique formalisée) ne peut saisir le savoir réflexif du langage. (C)",
          ],
        },
        {
          b: "p",
          t: "La réponse standard : la hiérarchie vaut pour les langages **formalisés** ; Tarski jugeait le langage naturel incohérent, donc impropre à une théorie rigoureuse de la vérité. Les successeurs ont cherché des théories où un langage contient son propre prédicat de vérité : Kripke (« Outline of a Theory of Truth », 1975) au prix de phrases sans valeur de vérité, les contextualistes (Burge) en rendant le niveau relatif au contexte (voir les chapitres « Kripke et la vérité partielle » et « Tarski et la hiérarchie des langages »). Panis range sous le nom de « paradoxes » ces autocontradictions non sémantiques (Hofstadter, Quine, Apel).",
        },
        {
          b: "retenir",
          t: [
            "« Vrai » a un usage plus large que « vérité » (énoncés normatifs).",
            "La vérité est intemporelle ; la justification est datée (Popper, Putnam, Russell) : vrai ≠ acceptable.",
            "Panis : deux usages de « vrai », pratique (sans objection pertinente connue) et spéculatif (valable pour tout être rationnel).",
            "Rorty : « vrai » comme compliment ; critique : on ne distinguerait plus « vrai » de « beau ».",
            "Les théories : correspondance, cohérence, pragmatiste, consensus, déflationnisme.",
            "Le prédicat de vérité sert à généraliser et à endosser ; la hiérarchie de Tarski vaut pour les langages formalisés.",
          ],
        },
      ],
    },
    {
      id: "non-contradiction",
      titre: "Non-contradiction, identité et prétentions à la validité",
      blocs: [
        {
          b: "p",
          t: "Pour Aristote (*Métaphysique*, Γ 3, 1005 b 19-20), le principe de non-contradiction est « le plus ferme de tous » : il est impossible qu'un même attribut appartienne et n'appartienne pas en même temps au même sujet sous le même rapport. Jan Łukasiewicz (1910) y a distingué trois versions : **ontologique** (sur les choses), **logique** (deux énoncés contradictoires ne sont pas vrais ensemble) et **psychologique** (on ne peut croire à la fois les deux). Panis en propose une lecture linguistique, que voici avec ses nuances ; la logique qui accepte des contradictions vraies (dialéthéisme) est dans le chapitre « Le dialethéisme » de la logique « Logiques paraconsistantes ».",
        },
        { b: "h", t: "Toute détermination exclut" },
        {
          b: "p",
          t: "Admettre « la table est verte », c'est admettre implicitement qu'elle n'est ni rouge ni bleue. Toute **détermination** exclut : *omnis determinatio est negatio* (formule de Spinoza, lettre à Jelles de 1674, reprise par Hegel). Renoncer à toute exclusion permettrait de substituer n'importe quel terme à un autre et de dire une chose et son contraire : le langage perdrait son utilité et la réfutation se dissoudrait (elle serait une autocontradiction). Panis en fait la forme : si A, alors non non-A.",
        },
        {
          b: "def",
          titre: "principe d'identité et principe de non-contradiction (selon Panis)",
          t: [
            "Le principe d'**identité** concerne la **signification des termes** : quand on dit A, on ne dit pas non-A. Il garantit la fixité du sens.",
            "Le principe de **non-contradiction** concerne la **valeur des propositions prédicatives** : si l'on dit A de S, on ne peut dire en même temps non-A de S. Si $P$ est une prédication, « si $P$, alors non non-$P$ ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Cause d'exclusion", t: "Identité : la signification d'un terme ; non-contradiction : une relation entre termes (le prédicat et le sujet)." },
            { titre: "Objets", t: "Identité : des termes isolés (même un seul mot, « table ») ; non-contradiction : des relations entre termes." },
            { titre: "Étendue", t: "L'identité écarte davantage : dire « la table est verte », ce n'est dire ni « la chaise est bleue » ni « la table est en bois ». La non-contradiction n'écarte que les prédications de même sujet et de prédicat de même genre (« la table est bleue ») ; « la table est en bois » reste compatible." },
            { titre: "Durée", t: "L'identité n'interdit pas d'employer plus tard les termes écartés ; la non-contradiction interdit, dans un même discours, d'ajouter un prédicat concurrent. Sauf changement de circonstances (la table qui change de couleur) ou locution atténuante (« supposons que », « imaginons que », « par exemple »)." },
          ],
        },
        {
          b: "p",
          t: "L'exemple clé : « la chaise semble rouge » ne viole pas l'identité tant qu'on ne l'identifie pas à la proposition « la chaise est rouge ». Panis s'appuie sur Granger (*La théorie aristotélicienne de la science*, 1976) : la réfutation exige seulement qu'un énoncé soit signifiant, et le principe de non-contradiction dérive de la règle de détermination du sens (*Métaphysique* Γ 4, 1006 a 30 ; 1005 b 19). Cette « identité » n'est pas la loi logique $A → A$ (qui, en logique standard, est une loi distincte de $¬(A ∧ ¬A)$) : c'est la fixité du sens des termes.",
        },
        {
          b: "p",
          t: "Sous la forme de la **validité** : « si $P$ est valide, alors les prédications de même genre ne le sont pas ». Il s'agit d'énoncer les **contraires** de même genre, non les contradictoires. Le principe de la logique standard est, selon Panis (note 149), un **dérivé** du « véritable » principe de non-contradiction. C'est une thèse d'interprète, qu'il faut présenter comme telle.",
        },
        { b: "h", t: "Une preuve rétorsive" },
        {
          b: "liste",
          num: true,
          items: [
            "Toute assertion exclut ses contraires (inhérence du principe à la prédication assertive). (P1)",
            "Toute réfutation du principe est une assertion. (P2)",
            "Donc réfuter le principe de non-contradiction s'invalide soi-même : il est irréfutable. (C)",
          ],
        },
        {
          b: "p",
          t: "C'est la **preuve par rétorsion** de la tradition aristotélicienne (*Métaphysique* Γ 4, 1006 a-b : celui qui nie le principe doit dire quelque chose de signifiant). Panis y ajoute une **double autocontradiction** de « S est à la fois A et non-A » : elle contredit le présupposé de toute assertion et, en niant la non-contradiction, elle rend possible aussi « non-(A et non-A) », son propre contenu. Il ne prétend pas avoir **fondé** le principe, seulement montré qu'il est **présupposé** (voir Hösle, Wandschneider, et la « preuve réflexive » dans le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » du domaine « Théorie de la connaissance »).",
        },
        {
          b: "piege",
          titre: "ce que la rétorsion montre et ne montre pas",
          t: "La preuve établit que celui qui *asserte* une contradiction se prive des moyens de signifier ce qu'il veut dire. Elle n'établit pas que le monde est sans contradiction. Priest et les dialéthéistes répondent que la logique paraconsistante bloque l'explosion : on peut accepter certaines contradictions tout en restant intelligible (voir « L'explosion et son refus »). La rétorsion protège donc un *usage* de la non-contradiction ; elle ne réfute pas la logique qui la restreint, ce que Panis lui-même reconnaît en limitant sa portée à la prédication assertive.",
        },
        {
          b: "p",
          t: "Dernière précision : la non-contradiction n'est **ni la consistance logique ni la déductibilité**. « La table est verte » ne se déduit pas de « le buffet est bleu », et inversement ; l'**implication**, l'**incompatibilité** et l'**indépendance** respectent toutes le principe. Panis n'exige pas qu'on déduise de principes communs, seulement qu'on ne contredise pas les propositions déjà admises.",
        },
        { b: "h", t: "Prétentions à la validité : quelques précisions" },
        {
          b: "p",
          t: "Le chapitre « Prédication et prétention à la validité » développe la thèse de Panis ; on ne retient ici que trois précisions qui touchent le sens et la vérité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sens large de « validité »", t: "Chez Apel et Habermas, qui affirme quelque chose élève des prétentions à la validité : intelligibilité, vérité, justesse, véracité. Panis étend « validité » à toutes les valeurs qui fondent l'acceptation rationnelle, pas seulement la validité formelle." },
            { titre: "Plus variées qu'on ne croit", t: "L'empirisme logique ne retient que la cohérence interne et la non-contradiction avec les faits ; la pragmatique formelle d'Apel et Habermas, trois mondes (objectif, subjectif, social) d'où les énoncés culturels et logiques sont exclus. Panis ajoute d'autres prétentions : vérité, justesse, sincérité (Habermas), cohérence interne et externe, mais aussi culturelles et logiques. Une prétention à la reconnaissance rationnelle suppose la prétention à la plus grande vérisimilitude, donc à satisfaire un critère de préférence." },
            { titre: "Universalité ≠ forme universelle", t: "Il ne faut pas confondre la **quantité** d'une proposition (universelle ou particulière) et la **portée de la validité** (acceptabilité universelle). « Quelques cygnes sont blancs » est particulière et peut être universellement acceptable ; « tout individu est rationnel » peut n'être qu'un postulat (« supposons que… »). L'universalité de Panis n'est ni le quantificateur $∀$ ni une universalité numérique." },
          ],
        },
        { b: "h", t: "Un langage commun est-il nécessaire ?" },
        {
          b: "p",
          t: "Objection contextualiste : la discussion suppose un langage commun, or l'incommensurabilité des langues (Kuhn, Feyerabend) la rend impossible. Panis répond de trois façons : l'incommensurabilité n'affirme pas l'impossibilité de remplacer des termes par des phrases, des exemples ou des illustrations ; une traduction imparfaite n'empêche pas de comprendre, et on peut apprendre une langue sans passer par la sienne (Feyerabend, *Adieu la raison*) ; et réciproquement un langage commun se construit par l'échange, l'absence de langage commun *motive* la discussion. L'incommensurabilité et l'indétermination de la traduction sont étudiées dans le chapitre « Langage, pensée, cognition et traduction ».",
        },
        {
          b: "p",
          t: "Dans le même esprit, la contingence des sensations n'affecte pas nécessairement l'universalité des jugements : des spectateurs placés différemment décrivent la même mise en scène ; les daltoniens apprennent à appeler « rouge » le feu et « vert » la prairie comme tout le monde (Eco). Quine (*La poursuite de la vérité*, 1990) renonce à toute ressemblance de stimulation d'un locuteur à l'autre : l'affinité entre « lapin » et « gavagai » se cherche dans les aspects publics de la communication. L'accord est dans les usages, non dans une identité de sensations.",
        },
        {
          b: "rem",
          titre: "daltonisme : une précision",
          t: "Panis écrit que les daltoniens « ne voient que du gris » : c'est une simplification. Le daltonisme courant est partiel (confusion du rouge et du vert, le plus souvent) ; seul le cas très rare d'achromatopsie est complet. L'argument n'en dépend pas : il suffit que le daltonien emploie, comme tout le monde, « rouge » et « vert » pour des feux et des prairies. C'est le vieux problème du spectre inversé (Locke, *Essai*, II, 32), qu'un langage public rend sans effet pratique.",
        },
        {
          b: "retenir",
          t: [
            "Identité (fixité du sens) et non-contradiction (une prédication exclut ses contraires sur le même sujet) sont distinctes.",
            "La preuve rétorsive montre que le principe est présupposé par toute assertion, non qu'il est vrai du monde.",
            "Non-contradiction ≠ consistance ni déductibilité : implication, incompatibilité, indépendance s'y conforment.",
            "Universalité de la validité ≠ forme universelle d'une proposition.",
            "Le langage commun se construit par l'échange ; l'incommensurabilité ne rend pas la discussion impossible.",
          ],
        },
      ],
    },
    {
      id: "positivisme",
      titre: "Positivisme logique et critique de la métaphysique",
      blocs: [
        {
          b: "p",
          t: "Si le sens d'une phrase est lié à ses conditions de vérité, quelles phrases ont un sens ? Le Cercle de Vienne (Schlick, Carnap, Neurath, Hahn, Waismann et d'autres ; manifeste de 1929) répond de façon radicale : seules les phrases analytiques (logique, mathématiques) ou vérifiables par l'expérience. Les phrases de la métaphysique ne sont pas fausses : elles sont **dépourvues de sens**. L'empirisme logique est ainsi le prolongement le plus tranchant de la sémantique vériconditionnelle.",
        },
        {
          b: "histoire",
          titre: "Carnap, 1932 : le dépassement de la métaphysique",
          t: [
            "Rudolf Carnap publie en 1932, dans la revue *Erkenntnis* (2), « Überwindung der Metaphysik durch logische Analyse der Sprache » ; la traduction française est parue en 1934 sous le titre « La science et la métaphysique devant l'analyse logique du langage ».",
            "Il distingue les pseudo-énoncés qui contiennent un mot sans signification (un mot inventé de toutes pièces, comme « babu », ou un mot de métaphysique dont personne ne donne le critère d'application) et ceux dont la syntaxe est fautive. Son exemple célèbre est « le Néant néantit » (Heidegger, « Qu'est-ce que la métaphysique ? »), qu'il tient pour une suite de mots mal construite.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un énoncé n'a un sens que s'il est analytique (ou contradictoire) ou vérifiable par l'expérience. (P1)",
            "Les énoncés de la métaphysique (« l'Absolu », « le Néant », « Dieu ») ne sont ni l'un ni l'autre. (P2)",
            "Donc ils sont des pseudo-énoncés : ni vrais ni faux, mais sans sens. (C)",
          ],
        },
        {
          b: "p",
          t: "La forme est un *modus tollens* sur « significatif → analytique ou vérifiable ». Le principe de fond est l'**empirisme sémantique** : toute idée dérive d'une impression (Hume, *Enquête sur l'entendement humain*, section II). Les mots comme *idée*, *absolu*, *non-être*, *moi* n'auraient de signification que dérivés de l'expérience sensible. Hume concluait son livre en vouant aux flammes les ouvrages sans raisonnement abstrait sur la quantité ni raisonnement expérimental.",
        },
        { b: "h", t: "Du principe de vérification aux critiques" },
        {
          b: "p",
          t: "Schlick résumait : le sens d'un énoncé est sa méthode de vérification. Ayer (*Language, Truth and Logic*, 1936) distinguait vérifiabilité forte et faible, et jugeait dépourvus de sens l'affirmation comme la négation de l'existence de Dieu. Les critiques ont montré que le critère est trop large ou trop étroit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Auto-application", t: "Le principe n'est ni analytique ni vérifiable par l'expérience. Est-il donc sans sens ? On peut y voir une **proposition** (une décision) plutôt qu'une assertion (Carnap), ou une **explication** d'un concept." },
            { titre: "Les lois scientifiques", t: "« Tous les métaux se dilatent à la chaleur » n'est pas vérifiable (on ne peut tester tous les cas). Si on l'exclut du sens, on ruine la science qu'on voulait défendre. Popper (1934) propose la **falsifiabilité**, non comme critère de sens mais comme critère de **démarcation** de la science." },
            { titre: "Hempel : trop large ou trop étroit", t: "Hempel (« Problems and Changes in the Empiricist Criterion of Meaning », 1950) montre que chaque version du critère exclut ou admet trop : soit les énoncés scientifiques, soit des énoncés métaphysiques." },
            { titre: "Holisme", t: "Quine (« Deux dogmes de l'empirisme », 1951) : les énoncés ne s'affrontent pas isolément à l'expérience, c'est la théorie entière qui est mise à l'épreuve ; la vérifiabilité d'un énoncé isolé n'a pas de sens précis." },
            { titre: "L'évolution de Carnap", t: "Carnap lui-même a assoupli sa position : principe de **tolérance** de la *Syntaxe logique du langage* (1934), confirmabilité plutôt que vérifiabilité (« Testability and Meaning », 1936-1937), distinction des questions internes et externes à un cadre linguistique (« Empiricism, Semantics, and Ontology », 1950)." },
          ],
        },
        {
          b: "rem",
          titre: "conditions de vérité et vérifiabilité : deux choses",
          t: "Dire que le sens d'une phrase est ses conditions de vérité (Frege, Wittgenstein du *Tractatus*, Davidson) n'implique pas que ces conditions soient constatables par l'expérience : on peut savoir ce qu'il faudrait pour que « il y avait un nombre pair de grains de sable sur cette plage sous César » soit vraie sans pouvoir le vérifier. Identifier sens et vérifiabilité est la thèse spécifique du **vérificationnisme**, non de la sémantique vériconditionnelle. Le chapitre « Ce qui rend vrai » de la logique « Vérifacteurs : ce qui rend vrai » traite de ce qui rend une phrase vraie, distinct de ce qui permet de la vérifier ; l'antiréaliste de Dummett est un cas où les deux se rejoignent.",
        },
        { b: "h", t: "L'argument de la formalisation" },
        {
          b: "p",
          t: "Selon un autre argument de Carnap, quand on transpose les concepts de la métaphysique (« Dieu », « l'Absolu ») dans le langage logique formalisé, ils perdent leur sens. Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) juge cet argument tendancieux : la logique est **syntaxique**, elle n'a pas de sens propre et ne peut remplacer la langue naturelle, comme l'algèbre ne remplace pas l'arithmétique.",
        },
        {
          b: "p",
          t: "Une nuance s'impose des deux côtés. D'un côté, la logique formelle a une sémantique (Tarski, 1933-1935), et Carnap lui-même l'a admise (*Introduction à la sémantique*, 1942). De l'autre, elle ne traduit que ce qui a été défini avec précision ; un **échec de formalisation** ne prouve pas l'absence de sens (la métaphore, l'implicite, l'imprécision n'entrent pas dans un langage du premier ordre). Voir, pour les limites de la traduction, le chapitre « Traduire en langage du premier ordre » (section « Ce qui ne se traduit pas ») de la logique « Logique des prédicats ».",
        },
        {
          b: "rem",
          titre: "ce que le débat apporte à la théologie",
          t: "Le défi touche les énoncés théologiques. Flew (« Theology and Falsification », 1950, à partir de la parabole du jardinier de John Wisdom) objecte que « Dieu aime les hommes » meurt « de mille qualifications » : si rien ne pourrait compter contre, que dit-elle ? Hare répond que ce sont des *bliks*, des cadres d'interprétation ; Hick, que l'énoncé est vérifiable *après la mort* (vérification eschatologique). Les théologiens musulmans ont une réponse plus directe : un énoncé sur les attributs de Dieu a des **conséquences** (la puissance illimitée sur le contingent, l'unicité), et ils font dériver le sens de nombreux noms divins d'**effets** observables (voir la section suivante : les noms d'acte, selon al-Juwaynī). L'idée qu'un terme tire sa signification de ce qui s'ensuit est proche de la maxime pragmatique, sans en être la copie.",
        },
        {
          b: "retenir",
          t: [
            "Positivisme logique : un énoncé n'a de sens que s'il est analytique ou vérifiable ; la métaphysique est « sans sens ».",
            "Carnap (1932) : pseudo-énoncés, mots sans signification, syntaxe fautive ; exemple : « le Néant néantit ».",
            "Critiques : auto-application, lois scientifiques, Hempel, holisme de Quine ; Popper : la falsifiabilité démarque la science.",
            "Sens vériconditionnel ≠ vérifiabilité ; l'échec d'une formalisation ne prouve pas l'absence de sens.",
          ],
        },
      ],
    },
    {
      id: "noms-divins",
      titre: "Noms divins et véracité de la parole divine",
      blocs: [
        {
          b: "p",
          t: "Les théologiens musulmans ont posé, avec leurs outils, les questions de ce chapitre : comment un langage fait pour les créatures peut-il nommer Dieu ? Que veut dire « Dieu est véridique » ? Le Coran donne les deux points de départ : Dieu a de « plus beaux noms », et rien n'est comme Lui.",
        },
        {
          b: "ex",
          titre: "les plus beaux noms, et l'absence de comparaison",
          t: [
            "وَلِلَّهِ ٱلْأَسْمَآءُ ٱلْحُسْنَىٰ فَٱدْعُوهُ بِهَا وَذَرُوا۟ ٱلَّذِينَ يُلْحِدُونَ فِىٓ أَسْمَٰٓئِهِۦ سَيُجْزَوْنَ مَا كَانُوا۟ يَعْمَلُونَ (sourate al-Aʿrāf, 7:180)",
            "Traduction : « À Dieu appartiennent les plus beaux noms : invoquez-Le par eux, et laissez ceux qui dévient au sujet de Ses noms. Ils seront rétribués pour ce qu'ils faisaient. »",
            "فَاطِرُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ جَعَلَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا وَمِنَ ٱلْأَنْعَٰمِ أَزْوَٰجًا يَذْرَؤُكُمْ فِيهِ لَيْسَ كَمِثْلِهِۦ شَىْءٌ وَهُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ (sourate al-Shūrā, 42:11)",
            "Traduction : « Créateur des cieux et de la terre, Il a établi pour vous, de vous-mêmes, des épouses, et des couples parmi le bétail, par lesquels Il vous multiplie. Rien n'est comme Lui, et Il est l'Audient, le Voyant. »",
          ],
        },
        {
          b: "p",
          t: "Le premier verset fait des noms un don, avec une obligation d'invoquer par eux ; le second pose que ces noms ne rendent pas Dieu semblable à ce qu'ils désignent chez les créatures (*tanzīh*), tout en Lui attribuant l'ouïe et la vue. Toute la discussion est dans la tension entre les deux.",
        },
        { b: "h", t: "Un problème ontologique et un problème sémantique" },
        {
          b: "histoire",
          titre: "Wolfson (1959)",
          t: "Harry A. Wolfson (« Philosophical Implications of the Problem of Divine Attributes in the Kalam », *Journal of the American Oriental Society*, 79/2, 1959) distingue deux problèmes. Le problème **ontologique** : les attributs de Dieu (science, pouvoir, parole…) sont-ils des réalités distinctes de l'essence ? Le problème **sémantique** : que signifient les noms divins ? Il rapproche le débat islamique des controverses chrétiennes sur la Trinité. C'est une lecture d'historien moderne, à citer comme telle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ashʿarites", t: "Les attributs (science, pouvoir, vie, parole…) sont des réalités distinctes, éternelles, qui subsistent dans l'essence, ni identiques à elle ni autres qu'elle. Les noms divins signifient tantôt l'essence, tantôt un attribut, tantôt un acte." },
            { titre: "Muʿtazilites", t: "Il n'y a pas d'attributs surajoutés à l'essence : Dieu est savant par Son essence, non par une science qui s'y ajouterait. Les noms désignent l'unique essence sous des aspects que le langage distingue (les modalités varient selon les écoles)." },
            { titre: "Falāsifa et tradition négative", t: "Les noms, pour une grande part, nient une imperfection ou expriment une relation au monde sans rien poser dans l'essence. Pour les attributs négatifs d'al-Ījī, voir le chapitre « Dieu, pouvoir et volonté chez al-Ījī » du domaine « Philosophie de la nature »." },
          ],
        },
        {
          b: "rem",
          titre: "univocité, équivocité, analogie",
          t: "Le problème sémantique ressemble à celui de la scolastique latine : « savant » dit de Dieu et de l'homme a-t-il le même sens (univocité), un sens totalement différent (équivocité pure) ou des sens apparentés (analogie, chez Thomas d'Aquin, *Somme théologique* I, q. 13) ? Maïmonide (*Guide des égarés*, I, 50-60) avait choisi la voie des attributs négatifs. Les théologiens musulmans ne se partagent pas de la même manière, mais la matière est la même : quelle contrepartie sémantique du verset « rien n'est comme Lui » ?",
        },
        { b: "h", t: "Des noms qui disent des actes (al-Juwaynī)" },
        {
          b: "p",
          t: "Al-Juwaynī (m. 478/1085, *Kitāb al-Irshād*) fait observer que beaucoup de noms divins **signifient une action** : *al-Khāliq* (le Créateur), *al-Mālik* (le Roi), *al-Qādir* (le Tout-Puissant), *al-Qahhār* (le Contraignant), *al-Rāziq* (le Pourvoyeur), *al-Khāfiḍ* (l'Abaisseur), *al-Rāfiʿ* (l'Élévateur), *al-ʿAdl* (le Juste). Chacun a pour sens un **effet** : le Créateur est celui qui fait exister un contingent ; le Juste, celui qui fait ce qu'il est en son droit de faire. Le verset suivant en offre trois d'un coup.",
        },
        {
          b: "ex",
          titre: "trois noms d'action",
          t: [
            "هُوَ ٱللَّهُ ٱلْخَٰلِقُ ٱلْبَارِئُ ٱلْمُصَوِّرُ لَهُ ٱلْأَسْمَآءُ ٱلْحُسْنَىٰ يُسَبِّحُ لَهُۥ مَا فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَهُوَ ٱلْعَزِيزُ ٱلْحَكِيمُ (sourate al-Ḥashr, 59:24)",
            "Traduction : « Il est Dieu, le Créateur (al-Khāliq), le Producteur (al-Bāriʾ), le Façonneur (al-Muṣawwir). À Lui les plus beaux noms. Ce qui est dans les cieux et sur la terre célèbre Sa gloire. Et Il est le Puissant, le Sage. »",
          ],
        },
        {
          b: "p",
          t: "La conséquence est importante pour la philosophie du langage : « juste » appliqué à Dieu désigne un **acte**, non la conformité à une **norme extérieure** qui s'imposerait à Lui. Le sens du nom est un effet, non une qualité mesurée à un étalon. Cela place le nom divin dans une **sémantique de l'effet** : on le comprend en sachant ce qu'il en résulte. Les muʿtazilites tirent une autre conclusion : « juste » est un attribut mesuré à une valeur objective, la même pour Dieu et pour l'homme. Le débat est celui du chapitre « Ḥusn et qubḥ : définitions et trois sens » du domaine « Morale et métaéthique ».",
        },
        { b: "h", t: "Le principe de tawqīf" },
        {
          b: "def",
          titre: "tawqīf des noms divins (tawqīfiyya)",
          t: "Le **tawqīf** est le principe selon lequel Dieu ne se nomme que par les noms que la **révélation** (Coran et hadiths authentiques) a fournis : on n'en forge pas par analogie. Les noms sont donc donnés, non coutumiers. Certains admettent cependant que la raison puisse ajouter un nom, pourvu que la qualité qu'il énonce soit une **perfection**.",
        },
        {
          b: "ex",
          titre: "le hadith des quatre-vingt-dix-neuf noms",
          t: [
            "إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا، مِائَةً إِلَّا وَاحِدًا، مَنْ أَحْصَاهَا دَخَلَ الْجَنَّةَ ",
            "Traduction : « Dieu a quatre-vingt-dix-neuf noms, cent moins un ; quiconque les ‹ dénombre › entrera au Paradis. » (al-Bukhārī, 7392 ; Muslim, 2677)",
            "Les commentateurs entendent « dénombre » (*aḥṣāhā*) de diverses manières : les retenir, les comprendre, agir selon eux. La plupart des savants jugent que ce nombre n'en limite pas la totalité. La liste détaillée que rapporte al-Tirmidhī n'est pas, selon beaucoup de spécialistes, une parole du Prophète.",
          ],
        },
        {
          b: "rem",
          titre: "tawqīf et fixation de la référence : un rapprochement prudent",
          t: "On peut comparer le tawqīf à la fixation d'un nom par un acte autorisé, par opposition à une description que les locuteurs choisiraient (voir plus haut les noms propres). Mais la comparaison s'arrête vite : chez Kripke, le nom se transmet par une chaîne entre locuteurs qui peuvent en savoir très peu, alors que le tawqīf ajoute une **norme** (on ne dit pas ce que la révélation n'a pas dit) et que les noms divins ont un contenu descriptif qu'on est tenu de comprendre. C'est un parallèle de structure, non une identité de théorie.",
        },
        { b: "h", t: "Dieu est véridique : que veut dire ṣidq ?" },
        {
          b: "p",
          t: "Le Coran dit de Dieu qu'Il est le plus véridique en parole.",
        },
        {
          b: "ex",
          titre: "« Qui est plus véridique que Dieu en parole ? »",
          t: [
            "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ لَيَجْمَعَنَّكُمْ إِلَىٰ يَوْمِ ٱلْقِيَٰمَةِ لَا رَيْبَ فِيهِ وَمَنْ أَصْدَقُ مِنَ ٱللَّهِ حَدِيثًا (sourate al-Nisāʾ, 4:87)",
            "Traduction : « Dieu, il n'y a de divinité que Lui ! Il vous rassemblera au jour de la résurrection, sur lequel il n'y a aucun doute. Et qui est plus véridique que Dieu en parole ? »",
          ],
        },
        {
          b: "p",
          t: "Sur la définition de ṣidq (le vrai, l'accord avec le réel pour la majorité, avec la croyance du locuteur pour al-Naẓẓām, avec les deux pour al-Jāḥiẓ) et sur *kadhib* (le faux), voir le chapitre « Le vrai et le réel dans la tradition islamique ». On y trouve que le même mot dit la vérité de l'énoncé et la sincérité du locuteur, ce qui aide à comprendre comment les théologiens parlent de la véracité de Dieu.",
        },
        {
          b: "p",
          t: "La conception **muʿtazilite** (d'après le Qāḍī ʿAbd al-Jabbār) est directe. Puisque, pour eux, il n'existe pas de parole éternelle (le Coran est une parole créée, faite de sons et de lettres que Dieu produit), « Dieu dit vrai » ne peut pas signifier qu'une qualité de Son essence est conforme au réel. Cela signifie que Dieu **crée une énonciation conforme au réel** : Il est un **agent de la vérité**, non par un attribut de Son essence, mais parce qu'Il est l'auteur de paroles vraies. On retrouve la sémantique de l'effet : être véridique, c'est produire des énoncés vrais.",
        },
        {
          b: "p",
          t: "La conception ashʿarite part d'une autre théorie de la parole : le **kalām nafsī**, parole intérieure et éternelle, que le chapitre « Dieu, pouvoir et volonté chez al-Ījī » (section sur la parole divine) présente. Voici comment al-Ījī argumente pour que le mensonge divin soit impossible.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(1) Argument polémique", t: "Le mensonge est un défaut ; or Dieu est parfait ; donc Il ne ment pas." },
            { titre: "(2) Argument de la parole intérieure", t: "La parole de Dieu est le kalām nafsī, éternel et lié à Sa science. La science de Dieu est conforme à la réalité. Donc la parole divine ne peut pas être contraire au réel." },
            { titre: "(3) Le rapport prophétique", t: "Les prophètes, que Dieu confirme par des miracles, rapportent que Dieu ne ment pas. Cet argument repose sur la véracité de ceux qui rapportent." },
          ],
        },
        {
          b: "p",
          t: "Al-Ījī admet lui-même que les deux premiers souffrent d'objections. Le deuxième se reconstruit ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La parole divine est le kalām nafsī, éternel et conforme à la science divine. (P1)",
            "La science divine est conforme à la réalité. (P2)",
            "Donc la parole divine ne peut être contraire à la réalité : elle ne peut mentir. (C)",
          ],
        },
        {
          b: "p",
          t: "L'argument est valide : la conformité se transmet de la science à la parole. Les objections portent sur les prémisses. On peut demander si la conformité de la science divine à la réalité est *préalable* (elle est analytique : une science qui ne s'accorderait pas au réel ne serait pas une science), ou si on la présuppose en se fondant sur la perfection de Dieu, ce qui ramène à l'argument (1). Et P1 identifie la parole *intérieure* à la science ; une parole *extérieure* (le texte récité) pourrait, en principe, s'en écarter : c'est pourquoi le troisième argument, qui s'appuie sur les prophètes, est requis, avec le cercle qu'il suscite (le miracle prouve la véracité du prophète, et la véracité de Dieu garantit le miracle) discuté dans le chapitre « Témoignage, miracle et preuves de la prophétie en islam » du domaine « Théorie de la connaissance ». Le côté éthique (le mensonge est-il mauvais en soi ? Dieu peut-Il ce qui est mauvais ?) est dans le chapitre « Dieu, obligation et mensonge divin » du domaine « Morale et métaéthique ».",
        },
        {
          b: "retenir",
          t: [
            "Wolfson : un problème ontologique (attributs et essence) et un problème sémantique (que signifient les noms ?).",
            "Al-Juwaynī : de nombreux noms signifient des actes ; « juste » désigne un acte, non une norme extérieure.",
            "Tawqīf : les noms viennent de la révélation ; certains admettent l'ajout par la raison d'une perfection.",
            "Muʿtazilites : « Dieu dit vrai » = Dieu crée une énonciation conforme au réel. Ashʿarites : la parole est le kalām nafsī, éternel, conforme à Sa science.",
            "Al-Ījī : trois arguments contre le mensonge divin (défaut, parole intérieure, rapport prophétique) ; les deux premiers sont discutés.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "s01",
      niveau: 1,
      notions: ["enigme"],
      type: "qcm",
      question: "Pourquoi « l'étoile du matin est l'étoile du soir » est-elle informative, alors que « l'étoile du soir est l'étoile du soir » ne l'est pas ?",
      options: [
        o("Les deux noms ont la même dénotation mais des sens (modes de présentation) différents : la phrase apprend que deux manières de voir l'astre visent le même.", "C'est la solution de Frege à l'énigme de l'identité : la différence tient au sens, non à l'objet désigné.", true),
        o("Parce que le premier nom désigne Vénus et le second une autre planète.", "Les deux noms désignent Vénus : c'est précisément ce que la phrase apprend."),
        o("Parce que ces noms n'ont aucun sens, seulement une dénotation.", "Si les noms n'avaient que leur dénotation, les deux phrases diraient la même chose, et l'énigme serait insoluble."),
        o("Parce que la première phrase est fausse.", "Elle est vraie ; elle est seulement informative."),
      ],
    },
    {
      id: "s02",
      niveau: 1,
      notions: ["phrase-frege"],
      type: "vraifaux",
      affirmation: "Pour Frege, la dénotation d'une phrase assertive est la pensée qu'elle exprime.",
      juste: false,
      pourquoi: "La pensée est le sens de la phrase. Sa dénotation est sa valeur de vérité (le Vrai ou le Faux), la seule chose qui se conserve quand on remplace une partie par une autre de même dénotation.",
    },
    {
      id: "s03",
      niveau: 1,
      notions: ["phrase-frege"],
      type: "nombre",
      question: "Chez Frege, combien d'objets distincts peuvent servir de dénotation à une phrase assertive ?",
      reponse: 2,
      pourquoi: "Deux : le Vrai et le Faux. Toutes les phrases vraies dénotent le Vrai, toutes les fausses, le Faux.",
    },
    {
      id: "s04",
      niveau: 1,
      notions: ["descriptivisme"],
      type: "qcm",
      question: "Que veut dire Mill quand il dit qu'un nom propre « dénote sans connoter » ?",
      options: [
        o("Il désigne un individu sans impliquer d'attribut qui le caractérise : c'est une simple marque.", "C'est la thèse de Mill : l'exemple de « Dartmouth », qui garde son nom si la rivière change de cours.", true),
        o("Il désigne une description abrégée.", "C'est le descriptivisme (Russell), que Mill n'a pas soutenu."),
        o("Il n'a pas de référence.", "Un nom propre dénote : c'est même tout ce qu'il fait, selon Mill."),
        o("Il désigne le même objet dans tous les mondes possibles.", "C'est la rigidité de Kripke, une notion postérieure d'un siècle."),
      ],
    },
    {
      id: "s05",
      niveau: 1,
      notions: ["kripke"],
      type: "vraifaux",
      affirmation: "Un désignateur rigide désigne le même objet dans tous les mondes possibles où cet objet existe.",
      juste: true,
      pourquoi: "C'est la définition de Kripke. « Nixon » est rigide ; « le vainqueur de l'élection de 1968 » ne l'est pas.",
    },
    {
      id: "s06",
      niveau: 1,
      notions: ["indexicaux"],
      type: "qcm",
      question: "Laquelle de ces expressions est un indexical ?",
      options: [
        o("« Maintenant ».", "Sa référence dépend de l'instant de l'énonciation.", true),
        o("« Socrate ».", "C'est un nom propre : sa référence ne varie pas avec le contexte d'énonciation."),
        o("« Le plus grand philosophe grec ».", "C'est une description : sa référence dépend du monde, non de qui parle."),
        o("« Tout nombre pair ».", "C'est un groupe quantifié, sans référence propre."),
      ],
    },
    {
      id: "s07",
      niveau: 1,
      notions: ["vericond"],
      type: "vraifaux",
      affirmation: "Pour Grice, la signification naturelle (« ces taches signifient la rougeole ») ne peut pas être fausse.",
      juste: true,
      pourquoi: "Elle est factive : si les taches signifient la rougeole, le patient a la rougeole. La signification non naturelle (« trois coups de sonnette signifient que l'autobus est complet ») peut être fausse.",
    },
    {
      id: "s08",
      niveau: 1,
      notions: ["putnam"],
      type: "vraifaux",
      affirmation: "Selon Putnam, un habitant de la Terre et son double de la Terre jumelle peuvent être dans le même état mental et employer « eau » pour des substances différentes.",
      juste: true,
      pourquoi: "C'est la leçon de l'expérience de pensée : la référence dépend de l'environnement (H₂O ou XYZ), non seulement de ce qu'il y a dans la tête.",
    },
    {
      id: "s09",
      niveau: 2,
      notions: ["descriptions"],
      type: "formaliser",
      phrase: "Le roi de France est chauve (analyse de Russell).",
      dictionnaire: { R: "x est roi de France", C: "x est chauve" },
      attendue: "∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)",
    },
    {
      id: "s10",
      niveau: 2,
      notions: ["descriptions"],
      type: "qcm",
      question: "Il n'y a pas de roi de France. Que disent Russell et Strawson de « le roi de France est chauve » ?",
      options: [
        o("Russell : elle est fausse ; Strawson : la question de sa vérité ne se pose pas.", "Pour Russell, l'existence fait partie de ce que la phrase affirme ; pour Strawson, elle est présupposée, et sa défaillance laisse la phrase sans valeur.", true),
        o("Russell : elle est sans valeur de vérité ; Strawson : elle est fausse.", "C'est l'inverse."),
        o("Les deux disent qu'elle est vraie.", "Aucun des deux ne dit cela."),
        o("Les deux disent qu'elle est fausse.", "Seul Russell le dit."),
      ],
    },
    {
      id: "s11",
      niveau: 2,
      notions: ["putnam"],
      type: "qcm",
      question: "Quelle conclusion Putnam tire-t-il de la Terre jumelle ?",
      options: [
        o("Les significations ne sont pas dans la tête : la référence dépend aussi de l'environnement et de la communauté.", "C'est l'externalisme sémantique, qui contredit l'idée d'un sens, dans l'esprit, qui détermine la référence.", true),
        o("Le mot « eau » n'a pas de signification.", "Il en a une ; c'est son mode de détermination qui est externe."),
        o("Il n'y a pas de différence entre H₂O et XYZ.", "La différence est chimique et réelle ; ce qui est commun, c'est l'état mental des deux observateurs."),
        o("Les états mentaux déterminent seuls la référence.", "C'est la thèse que l'expérience de pensée réfute."),
      ],
    },
    {
      id: "s12",
      niveau: 2,
      notions: ["indexicaux"],
      type: "qcm",
      question: "Dans la distinction de Kaplan, quel est le caractère de « je » ?",
      options: [
        o("La règle linguistique constante : « je » désigne celui qui parle.", "Le caractère fait passer d'un contexte à une référence.", true),
        o("La personne qui parle dans un contexte donné.", "C'est le contenu de « je » dans ce contexte."),
        o("L'idée mentale qu'on associe au mot.", "C'est l'idée de Frege, subjective, qui n'entre pas dans la signification."),
        o("Le nom propre de celui qui parle.", "« Je » n'est pas un nom propre."),
      ],
    },
    {
      id: "s13",
      niveau: 2,
      notions: ["non-contradiction"],
      type: "vraifaux",
      affirmation: "Selon Panis, le principe d'identité porte sur la signification des termes et le principe de non-contradiction sur les prédications portées sur un même sujet.",
      juste: true,
      pourquoi: "Ce sont deux principes de portée différente : fixité du sens d'un côté, prise de position sur un sujet de l'autre.",
    },
    {
      id: "s14",
      niveau: 2,
      notions: ["positivisme"],
      type: "qcm",
      question: "Selon le principe de vérification du positivisme logique, un énoncé a un sens seulement s'il est…",
      options: [
        o("Analytique (ou contradictoire), ou vérifiable par l'expérience.", "C'est l'énoncé du critère. Les énoncés métaphysiques ne sont ni l'un ni l'autre : ils sont donc sans sens.", true),
        o("Vrai.", "Un énoncé faux a un sens : on sait ce qu'il dit."),
        o("Cohérent avec la tradition.", "Ce n'est pas un critère de sens."),
        o("Prouvé par un raisonnement a priori.", "Le critère admet les énoncés vérifiables a posteriori, et ne demande pas de preuve a priori de tout."),
      ],
    },
    {
      id: "s15",
      niveau: 2,
      notions: ["noms-divins"],
      type: "qcm",
      question: "Que dit le principe de tawqīf des noms divins ?",
      options: [
        o("Dieu ne se nomme que par les noms que la révélation a fournis ; on n'en forge pas par analogie.", "C'est le principe de la tawqīfiyya ; certains admettent seulement l'ajout par la raison d'une qualité qui est une perfection.", true),
        o("Tous les noms divins sont inventés par les croyants.", "C'est le contraire : ils sont donnés."),
        o("Les noms divins sont toujours des noms d'essence.", "Beaucoup désignent des actes, selon al-Juwaynī."),
        o("Le nombre des noms divins est exactement de quatre-vingt-dix-neuf.", "Le hadith n'est pas compris, par la plupart des savants, comme une limite."),
      ],
    },
    {
      id: "s16",
      niveau: 2,
      notions: ["parole-divine"],
      type: "qcm",
      question: "Pourquoi, pour les muʿtazilites, « Dieu dit vrai » ne signifie-t-il pas qu'une qualité éternelle de Sa parole est conforme au réel ?",
      options: [
        o("Parce qu'il n'y a pas de parole éternelle : Dieu crée des énonciations, et « dire vrai » signifie en créer de conformes au réel.", "La parole est créée ; être véridique, c'est être l'agent d'une parole vraie.", true),
        o("Parce que Dieu ne parle pas.", "Ils affirment que Dieu parle, en créant la parole."),
        o("Parce que la vérité n'a aucun rapport avec le réel.", "Au contraire : la parole est dite vraie par sa conformité au réel."),
        o("Parce que les muʿtazilites nient la véracité de Dieu.", "Ils l'affirment ; ils l'analysent autrement."),
      ],
    },
    {
      id: "s17",
      niveau: 2,
      notions: ["usages-vrai"],
      type: "vraifaux",
      affirmation: "Selon Popper et Panis, un énoncé qu'on tenait pour vrai hier et qu'on juge faux aujourd'hui était faux depuis toujours : on se trompait.",
      juste: true,
      pourquoi: "Le vrai est intemporel : la croyance et la justification, elles, sont datées. On ne dit pas qu'un énoncé « était vrai hier et est faux aujourd'hui ».",
    },
    {
      id: "s18",
      niveau: 3,
      notions: ["descriptions"],
      type: "validite",
      premisses: ["∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)"],
      conclusion: "∃x Rx",
      explication: "Dans l'analyse de Russell, l'existence fait partie de ce qu'affirme « le roi est chauve » : elle en découle.",
    },
    {
      id: "s19",
      niveau: 3,
      notions: ["descriptions"],
      type: "validite",
      premisses: ["¬∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)"],
      conclusion: "¬∃x Rx",
      explication: "La négation à portée large ne suppose pas qu'il n'y ait pas de roi : il peut y en avoir deux, ou un seul qui n'est pas chauve. Ce n'est pas l'existence que la négation nie, c'est l'ensemble.",
    },
    {
      id: "s20",
      niveau: 3,
      notions: ["descriptions"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { R: ["1", "2"], C: ["1"] } },
      formule: "∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)",
      explication: "Il y a deux rois (1 et 2) : l'unicité fait défaut, la phrase « le roi est chauve » est fausse chez Russell, quoique le roi 1 soit chauve.",
    },
    {
      id: "s21",
      niveau: 3,
      notions: ["descriptivisme", "kripke"],
      type: "qcm",
      question: "Laquelle de ces phrases illustre l'objection modale de Kripke au descriptivisme ?",
      options: [
        o("« Aristote aurait pu ne pas être le précepteur d'Alexandre. »", "Elle est vraie ; si « Aristote » signifiait « le précepteur d'Alexandre », elle serait contradictoire.", true),
        o("« On a attribué à Gödel un théorème qu'un certain Schmidt aurait démontré. »", "C'est l'objection sémantique (ignorance et erreur), non l'objection modale."),
        o("« Aristote fut le précepteur d'Alexandre » est une vérité a priori.", "C'est ce que dirait le descriptivisme ; l'objection épistémique la rejette."),
        o("« Feynman » est employé sans description exacte.", "C'est l'objection sémantique de l'ignorance."),
      ],
    },
    {
      id: "s22",
      niveau: 3,
      notions: ["descriptions"],
      type: "qcm",
      question: "Tu désignes un invité qui boit de l'eau en disant « l'homme qui boit un martini est le frère de Paul ». Qu'est-ce que Donnellan dit de cet emploi ?",
      options: [
        o("Un emploi référentiel : tu as parlé de cet invité, même si la description est fausse de lui.", "Dans l'emploi référentiel, la description attire l'attention sur quelqu'un qu'on a en vue ; elle peut échouer sans que la référence échoue.", true),
        o("Un emploi attributif : tu parlais de quiconque boit un martini.", "Tu voulais parler de lui, non de n'importe quel buveur de martini."),
        o("Un emploi sans signification.", "La phrase est parfaitement signifiante."),
        o("Un emploi indexical, comme « je ».", "Ce n'est pas un indexical : la référence ne dépend pas d'une règle de contexte."),
      ],
    },
    {
      id: "s23",
      niveau: 3,
      notions: ["phrase-frege"],
      type: "qcm",
      question: "Pourquoi, selon Frege, ne peut-on pas substituer des noms coréférents dans « Copernic croyait que les orbites des planètes sont des cercles » ?",
      options: [
        o("Dans le discours indirect, les mots dénotent leur sens habituel : changer de nom change de sens, donc de contenu de la subordonnée.", "C'est l'explication fregéenne de l'opacité, qui sauve le principe de compositionnalité de la dénotation.", true),
        o("Parce que ces noms n'ont pas de dénotation.", "Ils en ont ; c'est ce qui rend la substitution tentante."),
        o("Parce que la phrase est fausse.", "Ni sa vérité ni sa fausseté ne sont en cause."),
        o("Parce que la compositionnalité n'est pas valide.", "Frege la maintient : c'est ce qui l'oblige à parler de dénotation indirecte."),
      ],
    },
    {
      id: "s24",
      niveau: 3,
      notions: ["indexicaux"],
      type: "qcm",
      question: "Que peut-on dire de « je suis ici » proférée sincèrement et en personne ?",
      options: [
        o("Elle est vraie dans tout contexte (vérité de caractère), mais son contenu est contingent : j'aurais pu être ailleurs.", "Il faut distinguer la validité de caractère et la nécessité du contenu.", true),
        o("Elle est nécessairement vraie, au sens de vraie dans tous les mondes possibles.", "Le contenu (que je suis en tel lieu) est contingent."),
        o("Elle est vraie ou fausse selon le contexte.", "Dans tout contexte propre, l'agent est au lieu du contexte."),
        o("Elle n'a pas de sens, car « ici » n'a pas de référence.", "« Ici » a une référence fixée par le contexte."),
      ],
    },
    {
      id: "s25",
      niveau: 3,
      notions: ["vericond"],
      type: "qcm",
      question: "Comment la tradition frégéenne rend-elle compte de « ferme la porte ! » dans une sémantique vériconditionnelle ?",
      options: [
        o("Elle sépare la force (ici un ordre) du contenu (« la porte est fermée »), qui, lui, a des conditions de vérité.", "C'est la distinction de la force et du contenu, que Frege marque par son signe d'assertion.", true),
        o("Elle déclare l'ordre vrai ou faux.", "Un ordre n'est ni vrai ni faux."),
        o("Elle déclare cette phrase sans sens.", "Elle a un sens : on comprend ce qu'on demande."),
        o("Elle la traite comme une description.", "Ce n'est pas une description."),
      ],
    },
    {
      id: "s26",
      niveau: 3,
      notions: ["usages-vrai", "theories-verite"],
      type: "qcm",
      question: "Quelle objection Panis oppose-t-il à Rorty (« vrai » exprime l'approbation d'une communauté) ?",
      options: [
        o("Alors rien ne distinguerait « vrai » de « beau » ou « bien », que la langue distingue, et on ne pourrait dire qu'une position est vraie alors qu'on la croit fausse.", "L'assentiment ne suffit pas à rendre compte de ces usages.", true),
        o("« Vrai » n'est jamais employé par une communauté.", "Évidemment faux."),
        o("Rorty nie qu'il existe des communautés.", "Ce n'est pas la thèse de Rorty."),
        o("« Vrai » est un terme purement logique.", "Panis ne dit pas cela."),
      ],
    },
    {
      id: "s27",
      niveau: 3,
      notions: ["non-contradiction"],
      type: "qcm",
      question: "« La table est verte » et « le buffet est bleu » : quelle relation y a-t-il entre ces deux propositions, et violent-elles la non-contradiction ?",
      options: [
        o("Elles sont indépendantes : aucune ne se déduit de l'autre, et aucune ne viole le principe.", "Implication, incompatibilité et indépendance respectent toutes la non-contradiction, qui n'est ni la consistance ni la déductibilité.", true),
        o("Elles sont contradictoires.", "Elles portent sur des sujets différents."),
        o("L'une implique l'autre.", "Rien dans « la table est verte » n'implique « le buffet est bleu »."),
        o("Elles sont incompatibles.", "Elles peuvent être vraies ensemble."),
      ],
    },
    {
      id: "s28",
      niveau: 3,
      notions: ["theories-verite"],
      type: "qcm",
      question: "Quelle théorie de la vérité soutient que « il est vrai que $φ$ » ne dit rien de plus que $φ$ ?",
      options: [
        o("La théorie de la redondance (Ramsey), forme de déflationnisme.", "Le prédicat « vrai » abrège ; il ne décrit pas une propriété profonde.", true),
        o("La théorie de la cohérence.", "Elle définit le vrai par l'accord avec un ensemble d'énoncés."),
        o("La théorie de la correspondance.", "Elle définit le vrai par un rapport au réel."),
        o("La théorie pragmatiste de James.", "Elle définit le vrai par l'utilité de croire."),
      ],
    },
    {
      id: "s29",
      niveau: 4,
      notions: ["descriptions"],
      type: "formaliser",
      phrase: "Il est faux que le roi de France soit chauve (la négation porte sur toute la phrase).",
      dictionnaire: { R: "x est roi de France", C: "x est chauve" },
      attendue: "¬∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)",
    },
    {
      id: "s30",
      niveau: 4,
      notions: ["enigme", "phrase-frege"],
      type: "contremodele",
      vraies: ["Fa", "¬Fb"],
      fausses: ["a = b"],
      consigne: "Construis une structure où a possède la propriété F et b ne la possède pas. Que peux-tu en conclure sur les constantes a et b ?",
      explication: "a et b désignent forcément deux éléments distincts : la substitution des identiques préserve toujours la vérité dans le premier ordre (loi de Leibniz). Pour que Fa soit vraie et Fb fausse, il faut a ≠ b ; l'énigme de l'identité apparaît quand on cherche à comprendre pourquoi un sujet peut ignorer que a = b.",
    },
    {
      id: "s31",
      niveau: 4,
      notions: ["descriptions"],
      type: "validite",
      premisses: ["∃x(Rx ∧ ∀y(Ry → y = x) ∧ Cx)", "∃x(Rx ∧ ∀y(Ry → y = x) ∧ Dx)"],
      conclusion: "∃x(Cx ∧ Dx)",
      explication: "Les deux prémisses parlent de l'unique $R$ : celui qui est $C$ est aussi celui qui est $D$. C'est l'effet de l'unicité de la description.",
    },
    {
      id: "s32",
      niveau: 4,
      notions: ["kripke"],
      type: "qcm",
      question: "Que montre le cas de « Madagascar » (Evans, 1973) ?",
      options: [
        o("Qu'une chaîne causale de transmission ne garantit pas que le nom conserve son porteur : la référence a pu se déplacer.", "Le nom, d'abord celui d'une région du continent, a été étendu à l'île par la confusion de Marco Polo.", true),
        o("Que les noms propres sont des descriptions.", "Le cas est dirigé contre la théorie causale, pas pour le descriptivisme."),
        o("Que les noms propres sont rigides.", "Ce n'est pas ce que le cas montre."),
        o("Qu'on ne peut jamais nommer une île.", "Absurde."),
      ],
    },
    {
      id: "s33",
      niveau: 4,
      notions: ["vericond"],
      type: "qcm",
      question: "Que reproche Foster à l'idée de donner le sens par une phrase-T de Tarski ?",
      options: [
        o("Une phrase-T vraie peut ne pas donner le sens (« la neige est blanche » est vraie ssi l'herbe est verte) ; il faut des contraintes supplémentaires.", "Davidson répond par le holisme, l'interprétation radicale et le principe de charité.", true),
        o("Les phrases-T sont toujours fausses.", "Les phrases-T de la convention T sont vraies."),
        o("Les phrases-T ne contiennent pas de mention.", "Elles contiennent une mention à gauche et un usage à droite."),
        o("Tarski n'a jamais parlé de vérité.", "Absurde."),
      ],
    },
    {
      id: "s34",
      niveau: 4,
      notions: ["non-contradiction"],
      type: "vraifaux",
      affirmation: "La preuve rétorsive établit que le principe de non-contradiction est vrai du monde.",
      juste: false,
      pourquoi: "Elle établit seulement qu'il est présupposé par toute assertion (réfuter le principe est une assertion qui s'invalide elle-même). Panis lui-même ne prétend pas l'avoir fondé. Un dialéthéiste peut en accepter l'usage tout en défendant des logiques qui limitent l'explosion.",
    },
    {
      id: "s35",
      niveau: 4,
      notions: ["pretentions"],
      type: "qcm",
      question: "Laquelle de ces réponses N'EST PAS une réponse de Panis à l'objection contextualiste (la discussion supposerait un langage commun, que l'incommensurabilité rendrait impossible) ?",
      options: [
        o("Il faut d'abord traduire parfaitement chaque terme avant de commencer à discuter.", "C'est la condition que Panis rejette : une traduction imparfaite n'empêche pas de comprendre.", true),
        o("On peut remplacer des termes par des phrases, des exemples ou des illustrations.", "C'est l'une de ses réponses."),
        o("On peut apprendre une langue sans passer par la sienne (Feyerabend).", "C'est l'une de ses réponses."),
        o("L'absence de langage commun motive la discussion, et un langage commun se construit par l'échange.", "C'est l'une de ses réponses."),
      ],
    },
    {
      id: "s36",
      niveau: 4,
      notions: ["pretentions"],
      type: "vraifaux",
      affirmation: "Une proposition particulière comme « quelques cygnes sont blancs » ne peut pas être universellement acceptable.",
      juste: false,
      pourquoi: "La quantité d'une proposition (universelle ou particulière) et la portée de la validité (acceptabilité universelle) sont distinctes : « quelques cygnes sont blancs » peut être acceptable par tous, alors que « tout individu est rationnel » peut n'être qu'une supposition.",
    },
    {
      id: "s37",
      niveau: 5,
      notions: ["positivisme"],
      type: "qcm",
      question: "Pourquoi accuse-t-on le principe de vérification de s'autoréfuter ?",
      options: [
        o("Parce que le principe lui-même n'est ni analytique ni vérifiable par l'expérience : selon son propre critère, il serait sans sens.", "C'est l'objection d'auto-application ; on a répondu en y voyant une décision ou une explication de concept.", true),
        o("Parce qu'il est contradictoire avec les mathématiques.", "Les énoncés analytiques sont admis par le critère."),
        o("Parce qu'il accepte les énoncés métaphysiques.", "Il les rejette."),
        o("Parce qu'il est formulé en allemand.", "Sans rapport."),
      ],
    },
    {
      id: "s38",
      niveau: 5,
      notions: ["parole-divine"],
      type: "qcm",
      question: "Dans l'argument (2) d'al-Ījī (la parole divine est le kalām nafsī, lié à la science divine, conforme au réel), quelle est l'objection que pose la reconstruction ?",
      options: [
        o("La conformité de la science divine à la réalité est-elle préalable, ou seulement présupposée au nom de la perfection de Dieu ?", "La première lecture rend P2 analytique (une science non conforme n'en est pas une) ; la seconde ramène à l'argument (1). Et il faut aussi savoir si la parole extérieure suit la parole intérieure.", true),
        o("Si le kalām nafsī est un livre imprimé.", "Le kalām nafsī n'est pas un texte écrit ; c'est précisément la parole intérieure."),
        o("Si les prophètes existent.", "C'est l'objet de l'argument (3), non de l'objection à (2)."),
        o("Si le mensonge est un plaisir.", "Hors sujet."),
      ],
    },
    {
      id: "s39",
      niveau: 5,
      notions: ["noms-divins"],
      type: "qcm",
      question: "Si « al-ʿAdl » (le Juste) signifie, selon al-Juwaynī, « celui qui fait ce qu'il est en son droit de faire », qu'en conclut-on ?",
      options: [
        o("« Juste » appliqué à Dieu désigne un acte, non la conformité à une norme extérieure qui s'imposerait à Lui.", "Le nom divin est alors compris par son effet, selon une sémantique de l'effet ; les muʿtazilites tirent la conclusion inverse d'une valeur objective.", true),
        o("« Juste » est un nom d'essence, sans lien avec un acte.", "C'est le contraire de la thèse d'al-Juwaynī."),
        o("Dieu est soumis à une loi plus haute que Lui.", "C'est précisément ce que cette lecture écarte."),
        o("« Juste » n'a pas de sens appliqué à Dieu.", "Il a le sens d'un acte."),
      ],
    },
    {
      id: "s40",
      niveau: 5,
      notions: ["indexicaux"],
      type: "qcm",
      question: "Que montre l'exemple de Perry (celui qui suit la traînée de sucre dans un supermarché) ?",
      options: [
        o("La croyance « je perds du sucre » ne se ramène pas à une croyance exprimée par un nom ou une description : c'est elle qui explique son changement de conduite.", "Les indexicaux sont irréductibles aux descriptions ; Perry parle d'« indexical essentiel ».", true),
        o("Que le sucre se vend en supermarché.", "Sans rapport."),
        o("Que « je » est un nom propre.", "Ce n'est pas la leçon de l'exemple."),
        o("Que la croyance n'a aucun rôle dans l'action.", "L'exemple montre le contraire."),
      ],
    },
  ],
};
