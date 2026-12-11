import type { Chapitre } from "../types";

export const tradition: Chapitre = {
  id: "tradition",
  titre: "Les solutions arabes et médiévales",
  resume: "Les insolubilia latins (Bradwardine, Buridan, Swyneshed) et le Menteur dans la tradition arabe (kalām, al-Abharī, al-Ṭūsī, al-Taftāzānī, al-Dawānī) : arguments, solutions, querelle de Shīrāz.",
  notions: [
    { id: "trois", nom: "Trois traditions indépendantes : grecque, latine, arabe" },
    { id: "insolubilia", nom: "Les insolubilia latins et leurs premières théories" },
    { id: "bradwardine", nom: "Bradwardine : signification et clôture" },
    { id: "buridan", nom: "Buridan : toute proposition implique sa vérité" },
    { id: "swyneshed", nom: "Swyneshed : faux bien que les choses soient comme il le dit" },
    { id: "kalam", nom: "Le Menteur dans le kalām : le khabar et la bivalence" },
    { id: "abhari", nom: "Al-Abharī : un sophisme et sa solution" },
    { id: "tusi", nom: "Al-Ṭūsī : auto-référence et absence de valeur" },
    { id: "taftazani", nom: "Al-Taftāzānī : le premier cycle et la « racine sourde »" },
    { id: "dawani", nom: "Al-Dawānī : le khabar comme rapport d'une relation réelle" },
    { id: "shiraz", nom: "La querelle de Shīrāz : Dawānī contre Dashtakī" },
    { id: "bilan", nom: "Comparer : trou de vérité, hiérarchie, schéma restreint" },
    { id: "apte", nom: "Phrase apte à la vérité et bivalence restreinte" },
    { id: "sept", nom: "La solution de Dawānī en sept points" },
    { id: "trilemme", nom: "Le trilemme du Menteur et les trois familles de solutions" },
  ],
  sections: [
    {
      id: "cadre",
      titre: "Trois traditions, pas une filiation",
      blocs: [
        {
          b: "p",
          t: "Le Menteur a été étudié en profondeur bien avant Tarski, dans trois traditions qui, d'après les historiens, ont connu leur propre développement : la tradition **grecque** antique (Eubulide, Chrysippe), la tradition **latine** médiévale des *insolubilia*, la tradition **arabe et persane** du kalām et du manṭiq. Aucune filiation entre la deuxième et la troisième n'est démontrée : on ne sait pas si les latins ont connu les arabes sur ce point. Le chapitre « Le Menteur et ses variantes » a présenté le paradoxe ; celui-ci présente ce que ces auteurs en ont fait.",
        },
        {
          b: "piege",
          titre: "ne pas projeter Tarski sur eux",
          t: "Ces auteurs n'ont ni langage formel, ni sémantique tarskienne, ni théorie des modèles. Quand une ressemblance de structure apparaît (une hiérarchie, un trou de vérité, une notion de « fondement »), c'est une ressemblance, pas une anticipation. Dire qu'Abharī « a trouvé la solution de Buridan » ou que Dawānī « annonce Kripke » est un raccourci que les articles de référence prennent avec précaution. Ce chapitre s'en tient à ce que les textes établissent, et signale les désaccords entre les interprètes.",
        },
        {
          b: "rem",
          t: "Le chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie » cite déjà ces auteurs en passant. On entre ici dans le détail de leurs arguments.",
        },
        {
          b: "rem",
          titre: "Aristote, Avicenne, Averroès",
          t: "Alwishah et Sanson écartent de leur enquête l'exemple du jureur qui jure de se parjurer, dans les *Réfutations sophistiques* (25) d'Aristote, et ses commentaires par Avicenne et Averroès : les commentateurs arabes l'y lisent d'une façon qui n'est pas celle d'un Menteur (il s'agit de distinguer ce qui est vrai « absolument » de ce qui l'est « sous un rapport »). D'après ces historiens, le Menteur arabe commence ailleurs, dans la théologie dialectique.",
        },
        {
          b: "rem",
          titre: "le passage d'Aristote : trois lectures",
          t: "Paul Spade soutient que le Menteur latin ne vient d'aucune source grecque connue : les premiers auteurs latins l'attribuent aux *Réfutations sophistiques* (25), mais, selon lui, ce passage n'en traite pas ; l'origine serait dans des sources stoïciennes obscures ou dans un commentaire perdu. Paolo Crivelli défend au contraire que ce passage parle bien du Menteur. Alwishah et Sanson en doutent, tout en précisant que leur thèse n'en dépend pas. Côté arabe, l'exemple d'un homme qui « dit à la fois du faux et du vrai » a le plus souvent disparu des traductions (Yaḥyā ibn ʿAdī et Ibn Zurʿa l'omettent) ; Avicenne et Averroès, dans leurs commentaires, parlent de celui qui jure de rompre son serment, mais pour demander s'il est bon ou mauvais de le faire, non pour poser un Menteur.",
        },
        {
          b: "rem",
          titre: "et ailleurs ?",
          t: "Les historiens ne connaissent aucun Menteur sûr dans une tradition orientale (indienne ou chinoise). Le cas le plus proche est celui du grammairien sanskrit Bhartṛhari (VIIᵉ siècle), qui examine la phrase « tout ce que je dis est faux » mais la juge auto-réfutante, sans en faire un Menteur contingent, en insistant sur la façon dont l'auto-référence sémantique crée le problème. On trouve des remarques voisines chez Sextus Empiricus (*Contre les logiciens*, II, 55) et chez al-Fārābī (*Kitāb al-taḥlīl*).",
        },
        {
          b: "rem",
          titre: "trois histoires indépendantes",
          t: "Par « tradition arabe », on entend la tradition intellectuelle du monde islamique médiéval, écrite surtout, non exclusivement, en arabe (certains textes de Shīrāz sont en persan). Les historiens ne trouvent ni preuve solide ni indice circonstanciel d'une influence entre les trois traditions : chacune semble avoir réinventé le paradoxe. Ce qui peut décevoir qui cherche des chaînes d'influence est une aubaine pour qui cherche de nouvelles perspectives : le Menteur est un paradoxe qui a connu trois histoires indépendantes. Le premier grand théoricien latin des *insolubilia* est Bradwardine (Ralph Strode le dit le premier à avoir « trouvé quelque chose de valable sur les insolubles » ; pour Spade, la littérature entre avec lui dans sa phase la plus féconde). La solution d'Abharī lui est antérieure d'un demi-siècle environ, et le nom d'al-Ṭūsī, qui cite Abharī, était connu en Occident pour son astronomie : une voie indirecte est concevable, mais aucune traduction latine d'Abharī n'est connue avant l'édition bilingue de 1625, et aucune d'une œuvre logique d'al-Ṭūsī. Toute influence reste conjecturale.",
        },
        {
          b: "cartes",
          items: [
            { titre: "XIIIᵉ siècle : l'école de Marāgha", t: "Autour de l'observatoire de Marāgha (Iran occidental), plusieurs logiciens cherchent à résoudre le Menteur dans leurs traités de logique : Athīr al-Dīn al-Abharī (1200-1265), Naṣīr al-Dīn al-Ṭūsī (1201-1274), Najm al-Dīn al-Kātibī al-Qazwīnī (mort en 1276), Ibn Kammūna (mort en 1284), Shams al-Dīn al-Samarqandī (1240-1304)." },
            { titre: "Entre les deux : al-Taftāzānī", t: "Il traite le Menteur à l'occasion d'une querelle de théologie (XIVᵉ siècle), non comme un problème de logique pour lui-même." },
            { titre: "XVᵉ siècle : l'école de Shīrāz", t: "Les premiers traités entièrement consacrés au Menteur, par Ṣadr al-Dīn al-Dashtakī et Jalāl al-Dīn al-Dawānī (1426-1502) ; la discussion se poursuit en Iran et en Inde jusqu'au XIXᵉ siècle. Un recueil moderne réunit douze de ces traités (*Dawāzdah risāla dar pārādūks-e durūghgū*, édité par A. F. Qarāmalekī, Téhéran, 2007)." },
          ],
        },
        {
          b: "rem",
          titre: "le « sophisme difficile »",
          t: "Dans la logique arabe tardive, le Menteur est rangé parmi les sophismes (*mughālaṭāt*) ; les logiciens de Marāgha et de Shīrāz l'appellent le **sophisme difficile** (*mughālaṭa ṣaʿba*), parce qu'il oblige à dire ce qu'est la vérité, ce qu'est la fausseté, et comment une phrase se rapporte à son propre sujet. Il est aussi connu sous les noms de *shubhat jadhr al-aṣamm* (« le doute de la racine sourde ») et de *shubhat kull kalāmī kādhib* (« le doute : tout ce que je dis est faux »).",
        },
        {
          b: "rem",
          titre: "où trouver le détail",
          t: "Ce chapitre donne la vue d'ensemble et la comparaison des solutions. Les textes, les arguments, les objections et les réponses de chaque auteur sont dans le chapitre « Le Menteur dans les commentaires arabes ». La définition de la vérité comme conformité (*muṭābaqa*), le réel (*wāqiʿ*) et la chose en soi (*nafs al-amr*) sont traités dans le chapitre « Le vrai et le réel dans la tradition islamique » de la logique « Vérifacteurs : ce qui rend vrai » : on n'y revient pas ici.",
        },
      ],
    },
    {
      id: "latins",
      titre: "Les insolubilia latins",
      blocs: [
        {
          b: "def",
          titre: "insolubilia",
          t: "Les **insolubilia** (« insolubles ») sont, dans la logique latine des XIIᵉ-XIVᵉ siècles, les phrases dont la preuve de la vérité ou de la fausseté conduit à une contradiction : le Menteur et ses cousins. Un traité d'*insolubilia* propose une théorie qui dit ce que ces phrases sont, en général, et pourquoi le raisonnement qui paraît les rendre contradictoires est défectueux.",
        },
        {
          b: "p",
          t: "Les premiers siècles ont produit des familles de solutions. Les **cassantes** (de *cassare*, « annuler ») disent que l'insoluble ne dit rien : la phrase est vide de sens, et ne peut être ni vraie ni fausse. Les **restringentes** disent qu'un terme ne peut pas s'appliquer à la phrase qui le contient : « faux » dans « cette phrase est fausse » ne peut pas désigner la phrase elle-même. Ces deux familles rappellent, par leur structure, les positions « trou de vérité » et « hiérarchie ». Au XIVᵉ siècle, trois auteurs renouvellent le débat.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thomas Bradwardine (vers 1295-1349)", t: "Son traité *Insolubilia* date des années 1320. Deux principes : toute proposition **signifie** tout ce qui suit de ce qu'elle dit (clôture de la signification) ; une proposition **vraie** signifie seulement ce qui est le cas. Le Menteur signifie donc sa propre fausseté et sa propre vérité : il signifie une contradiction, et il est faux." },
            { titre: "Jean Buridan (vers 1300-après 1358)", t: "Dans les *Sophismata* (chapitre 8), il soutient que toute proposition implique **virtuellement** sa propre vérité. Le Menteur implique alors à la fois qu'il est faux (ce qu'il dit) et qu'il est vrai (ce que toute proposition implique) : il est donc faux, puisqu'une proposition qui implique une contradiction ne peut pas être vraie. Il évite ainsi l'argument « faux, donc vrai »." },
            { titre: "Roger Swyneshed (XIVᵉ siècle, Oxford)", t: "Il admet que le Menteur est simplement **faux**, même si les choses sont comme il le dit. Il rompt ainsi avec l'idée qu'une proposition est vraie quand les choses sont comme elle le signifie : c'est le schéma de vérité qui est restreint, dans l'une de ses directions." },
          ],
        },
        {
          b: "p",
          t: "Les trois solutions ont un point commun : le Menteur est **faux**, non pas ni vrai ni faux. Elles diffèrent par ce qu'elles sacrifient. Bradwardine garde le schéma de vérité mais fait du Menteur une phrase qui en dit trop ; Buridan ajoute une implication à toute phrase ; Swyneshed accepte qu'une phrase fausse puisse être « comme elle le dit ». Albert de Saxe (vers 1320-1390) reprendra l'idée de Buridan.",
        },
        {
          b: "rem",
          titre: "phrase ou proposition ?",
          t: "On distingue (a) « toute **phrase** signifie sa propre vérité » et (b) « toute **proposition** signifie sa propre vérité ». Read les attribue toutes deux à Buridan et à Albert de Saxe ; Mills soutient que (a) ne découle pas de (b) et qu'elle est inacceptable. Chez Abharī, c'est (a) qui est le mieux attesté : ses textes parlent d'énoncés et de phrases, non de propositions.",
        },
        {
          b: "histoire",
          titre: "des insolubles aux autocontradictions",
          t: "Les traités d'*insolubilia* (XIIIᵉ-XVᵉ siècle) recensent les propositions qui se réfutent elles-mêmes, mais sans les classer ; Pierre d'Ailly (*Concepts et insolubles*) en est un témoin tardif (voir Spade, *The Mediaeval Liar*, 1975). La distinction moderne entre autocontradictions sémantiques, pragmatiques et conceptuelles est un travail récent, issu des théorèmes de Gödel et du retour du scepticisme ; il est lié à des auteurs comme Hösle et Apel.",
        },
        {
          b: "retenir",
          t: [
            "Les latins ont systématisé le Menteur comme un problème de théorie de la **signification** : ce qu'une proposition dit, ce qu'elle implique.",
            "Bradwardine, Buridan et Swyneshed tiennent le Menteur pour faux, mais par des moyens différents.",
            "Cassantes et restringentes rappellent les stratégies du trou de vérité et de la hiérarchie.",
          ],
        },
      ],
    },
    {
      id: "kalam",
      titre: "Le kalām : le Menteur contre la définition du khabar",
      blocs: [
        {
          b: "p",
          t: "Les plus anciens textes arabes qui traitent du Menteur ne sont pas de la logique pure : ce sont des textes de théologie dialectique (**kalām**), où l'on discute de la **définition du *khabar***, l'énoncé déclaratif. Un *khabar* est défini par les mutakallimūn comme ce qui est vrai ou faux. Cette définition suppose la **bivalence** : tout *khabar* est vrai ou faux, et pas les deux.",
        },
        {
          b: "def",
          titre: "bivalence exclusive et inclusive",
          t: "La bivalence a deux volets. La bivalence **exclusive** dit qu'aucun *khabar* n'est à la fois vrai et faux. La bivalence **inclusive** dit que tout *khabar* est au moins l'un des deux. Le Menteur met en cause l'un ou l'autre, selon la solution qu'on adopte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Baghdādī (mort en 1037)", t: "Accepte une exception à l'exclusivité : le Menteur est à la fois vrai et faux. Sa version est particulière : « je suis menteur » peut s'entendre « certains de mes énoncés sont faux »." },
            { titre: "Al-Āmidī (mort en 1233)", t: "Rapporte un débat mu'tazilite d'une génération antérieure (fin du IXᵉ ou début du Xᵉ siècle). Il présente le Menteur sous une forme universelle, « tout ce que je dis est faux », en supposant que c'est le seul énoncé de la personne, comme contre-exemple à la bivalence. Il rejette la solution d'al-Baghdādī parce que les deux contradictoires ne peuvent pas être réunis." },
          ],
        },
        {
          b: "p",
          t: "Le contexte a un autre contre-exemple, sans lien avec le Menteur : les **sujets pluriels**. « Muḥammad et Musaylima sont véridiques » est partiellement vrai (Muḥammad) et partiellement faux (Musaylima). Les mu'tazilites proposent plusieurs solutions : al-Jubbā'ī (la phrase est vraie si tous les sujets s'accordent), Abū Hāshim (la phrase vaut deux phrases, évaluées séparément), ʿAbd al-Jabbār (l'évaluation porte sur le locuteur). On y retrouve la **solution stoïcienne par division** attribuée à Chrysippe : l'expression indéfinie « ce que je dis » renvoie à plusieurs énoncés, la phrase serait vraie pour l'un et fausse pour l'autre. La parenté reste ténue.",
        },
        {
          b: "piege",
          titre: "universel, particulier, singulier",
          t: "Le Menteur d'al-Āmidī est **universel** (« tous mes énoncés sont faux », avec l'hypothèse qu'il n'y en a pas d'autre) ; celui d'al-Baghdādī, **particulier** (« certains de mes énoncés sont faux »). Aucun des deux n'est **singulier** et auto-référentiel (« cette phrase est fausse ») : c'est une idée qu'on rencontrera chez al-Ṭūsī. Les phrases universelles ont besoin du fait de fond « c'est tout ce que je dis », et l'on retrouve la logique du Menteur contingent. On notera aussi que, dans la logique aristotélicienne et arabe, une universelle fausse a un contre-exemple ou un sujet vide.",
        },
      ],
    },
    {
      id: "abhari",
      titre: "Al-Abharī : le Menteur comme sophisme",
      blocs: [
        {
          b: "histoire",
          titre: "Athīr al-Dīn al-Abharī",
          t: "Athīr al-Dīn al-Abharī (XIIIᵉ siècle) est le logicien du célèbre manuel *Īsāghūjī* (voir le chapitre « Le manṭiq : histoire et place »). Il fait du Menteur un **sophisme** (*mughāliṭa*) autonome, avec un argument et une solution. Ses trois exemples vont du plus contingent au plus pur : un homme dont tous les énoncés passés sont faux et qui dit « chaque phrase que je dis est fausse » ; un homme dans une maison qui dit d'abord une fausseté, puis « tout ce que je dis dans cette maison est faux » ; enfin « tout ce que je dis en ce moment est faux ».",
        },
        {
          b: "p",
          t: "Notons $L$ le Menteur d'Abharī, avec sa clause « c'est la seule phrase dite par moi à ce moment ». Reconstruit par Zarepour (2020), son argument est un raisonnement par cas. Avec $v$ pour « $L$ est vraie » et $f$ pour « $L$ est fausse » :",
        },
        {
          b: "argument",
          premisses: ["v ∨ f", "v → (v ∧ f)", "f → (v ∧ f)"],
          conclusion: "v ∧ f",
          legende: "L'argument d'Abharī : le Menteur est vrai ou faux ; s'il est vrai, il est vrai et faux ; s'il est faux, il est vrai et faux ; donc il est vrai et faux.",
        },
        {
          b: "p",
          t: "Chaque prémisse a sa justification. La première est la bivalence. La deuxième : si $L$ est vraie, alors ce qu'elle dit est le cas, donc elle est fausse. La troisième : si $L$ est fausse, alors ce qu'elle dit n'est pas le cas, donc il y a une phrase vraie parmi celles que dit le locuteur ; la seule est $L$, donc $L$ est vraie. La conclusion est une contradiction.",
        },
        {
          b: "p",
          t: "Abharī refuse de la tirer. Il rejette la troisième prémisse, en proposant une **condition de vérité spéciale** pour le Menteur : sa vérité consiste en la **conjonction** de sa vérité et de sa fausseté. Autrement dit, $v ↔ (v ∧ f)$. Alors, si $L$ est fausse, on a seulement que la conjonction n'a pas lieu, c'est-à-dire $¬(v ∧ f)$, ce qui n'oblige pas à $v$.",
        },
        {
          b: "thm",
          nom: "Lecture de Zarepour (2020)",
          t: [
            "Pour Zarepour, ce qu'Abharī rejette est le **schéma de vérité** dans une de ses directions. Le schéma ordinaire pour une phrase $x$ est $v ↔ x$. Abharī le remplace par $v ↔ (v ∧ x)$ (le schéma noté T*), qui équivaut à $v → x$ : si une phrase est vraie, les choses sont comme elle le dit ; la direction inverse est perdue.",
          ],
          preuve: "De $v ↔ (v ∧ x)$ on tire $v → x$ : si $v$, la conjonction $v ∧ x$ est vraie, donc $x$. Mais on ne tire pas $x → v$ : la valuation $x$ vraie, $v$ fausse satisfait $v ↔ (v ∧ x)$ (les deux membres sont faux). Le Menteur devient « simplement faux » : il signifie une contradiction, comme chez Buridan, et la restriction du schéma est celle de Swyneshed : on garde « vrai ⇒ ainsi », on perd « ainsi ⇒ vrai ».",
        },
        {
          b: "table",
          f: ["v ↔ (v ∧ x)", "v → x", "x → v"],
          colonnes: "finales",
          legende: "Le schéma T* d'Abharī : la première formule est vraie exactement lorsque la deuxième l'est. La troisième, la direction perdue, est fausse sur la ligne $x$ vraie et $v$ fausse, qui satisfait pourtant la première.",
        },
        {
          b: "piege",
          titre: "des lectures qui divergent",
          t: [
            "Alwishah et Sanson (2009) lisent Abharī comme commettant une **faute de portée** : de la négation d'une conjonction $¬(v ∧ f)$ on ne tire pas la négation d'un conjoint. Ils le rapprochent de Bradwardine, en le jugeant « proto-bradwardinien », et notent qu'Abharī rejette peut-être la direction droite-gauche du schéma.",
            "Zarepour (2020) répond que l'enjeu est le schéma de vérité, et que la parenté est avec Buridan et Albert de Saxe, non avec Bradwardine : Abharī n'accepte pas le principe de clôture de la signification. Les historiens ne sont pas d'accord ; ne présente jamais l'une de ces lectures comme un fait.",
            "Un détail de langue : *ʿibāra ʿan* (« consiste en ») dit plus qu'une implication (*lazima*) : il faut lire une équivalence, d'où le biconditionnel.",
          ],
        },
      ],
    },
    {
      id: "tusi",
      titre: "Al-Ṭūsī : l'auto-référence et la correspondance",
      blocs: [
        {
          b: "histoire",
          titre: "Naṣīr al-Dīn al-Ṭūsī (1201-1274)",
          t: "Dans son *Taʿdīl al-miʿyār fī naqd Tanzīl al-afkār*, une critique de l'ouvrage d'Abharī, al-Ṭūsī reprend le sophisme du Menteur et l'analyse autrement. Il est, selon Alwishah et Sanson, le premier auteur de la tradition à proposer le Menteur **singulier auto-référentiel** : « cette phrase est fausse » proprement dit.",
        },
        {
          b: "p",
          t: "Il observe d'abord qu'un énoncé peut, par nature, parler de n'importe quoi, y compris d'un autre énoncé, et pourquoi pas de lui-même. Un énoncé joue alors **deux rôles** : il est énoncé (il est vrai ou faux) et il est sujet d'une prédication (on dit de lui qu'il est faux). Soit $D₁$ qui dit « $D₂$ est faux », et $D₂$ « le chat dort » : la vérité de $D₁$ et la fausseté de $D₂$ vont ensemble, sans problème. Mais si $D₁$ dit « $D₁$ est faux », on a un seul énoncé aux deux rôles.",
        },
        {
          b: "thm",
          nom: "Le verdict d'al-Ṭūsī",
          t: "« Vrai » et « faux » ne s'appliquent pas à un *khabar* identique à ce dont il parle (le *mukhbar ʿanhu*, littéralement « ce dont on rapporte »). Comme Ṭūsī suppose que ce critère vise toute phrase auto-référentielle, il en conclut que toutes les phrases qui parlent d'elles-mêmes sont sans valeur : c'est cette généralisation que Dashtakī et Dawānī attaqueront. Le Menteur n'est donc pas paradoxal : le prédicat « vrai » ou « faux » ne s'applique pas à lui, ce qui n'est pas une troisième valeur.",
          preuve: "La vérité est un accord entre l'énoncé et ce dont il parle, la fausseté un désaccord. Un accord, un désaccord exigent **deux termes distincts**. Une chose n'est pas en accord, ni en désaccord, avec elle-même. Un énoncé qui ne parle que de lui-même n'a donc ni vérité ni fausseté. La faute de l'argument est d'appliquer « vrai » ou « faux » à ce à quoi ils ne s'appliquent pas.",
        },
        {
          b: "p",
          t: "Pour que cette absence de valeur ne soit pas un retour de la contradiction, al-Ṭūsī distingue la **négation** simple (**nafī**) de la **non-existence privative** (**ʿadam**) de la vérité et de la fausseté : la fausseté d'une phrase suppose seulement que sa vérité n'existe pas, et le déni de sa fausseté n'entraîne pas l'affirmation de sa vérité (le détail est dans le chapitre « Le Menteur dans les commentaires arabes »). Comment lire exactement cette distinction est débattu. On peut la rapprocher de celle, moderne, entre une négation privative (qui présuppose que le sujet pouvait avoir la propriété) et une négation simple ; c'est un rapprochement d'interprète, non une thèse du texte.",
        },
        {
          b: "piege",
          titre: "auto-référence n'est pas paradoxe",
          t: "On a objecté à al-Ṭūsī (c'est le point de Dashtakī et Dawānī, plus bas) que des phrases auto-référentielles sont parfaitement vraies ou fausses : « cette phrase comporte cinq mots » est vraie, « cette phrase est un melon » est fausse. Sa solution doit donc dire pourquoi *certaines* phrases auto-référentielles échouent ; on y répond par le contenu du prédicat, non par la forme.",
        },
      ],
    },
    {
      id: "taftazani",
      titre: "Al-Taftāzānī : le cycle et la « racine sourde »",
      blocs: [
        {
          b: "histoire",
          titre: "Sa'd al-Dīn al-Taftāzānī (1322-1390)",
          t: "Dans son commentaire théologique, le *Sharḥ al-maqāṣid*, al-Taftāzānī utilise le Menteur dans une querelle entre ash'arites et mu'tazilites sur la nature du bien et du mal : sont-ils **rationnels** (*ʿaqlī*, intrinsèques) ou fondés sur la **loi révélée** (*sharʿī*) ? Il avance aussi trois nouveautés : le premier **cycle** du Menteur de la tradition arabe, un nom pour le sophisme, *jadhr al-aṣamm*, et une solution qu'il juge lui-même insuffisante.",
        },
        {
          b: "def",
          titre: "le cycle du Menteur différé",
          t: [
            "Deux énoncés, dits à deux moments, chacun étant le seul de son jour : $s₁$ (aujourd'hui) « ce que je dirai demain n'est pas vrai » ; $s₂$ (demain) « ce que j'ai dit hier est vrai ». Aucun des deux ne parle de lui-même ; chacun est innocent seul ; le couple ne l'est pas.",
            "Si $s₁$ est vraie, alors $s₂$ n'est pas vraie, donc ce que $s₂$ dit (que $s₁$ est vraie) est faux, donc $s₁$ n'est pas vraie. Si $s₁$ n'est pas vraie, alors $s₂$ est vraie, donc $s₁$ est vraie.",
          ],
        },
        {
          b: "p",
          t: "Cet exemple a une portée immédiate contre al-Ṭūsī : **interdire l'auto-référence directe ne suffit pas**, puisque $s₁$ et $s₂$ sont deux phrases distinctes. Dawānī s'en servira.",
        },
        {
          b: "p",
          t: "Formellement, avec $a$ = « $s₁$ est vraie » et $b$ = « $s₂$ est vraie », les deux énoncés donnent $a ↔ ¬b$ et $b ↔ a$, d'où $a ↔ ¬a$ : c'est la structure de la carte de Jourdain, vue dans le chapitre « Le Menteur et ses variantes », avec cette différence que les deux phrases sont dites à des moments différents.",
        },
        {
          b: "p",
          t: "Sa solution essaie de distinguer deux rôles de la vérité : être **la condition du jugement** (*ḥālan li-l-ḥukm*, une propriété requise de toute proposition) et être **le jugement** (*ḥukman*, ce qu'on prédique d'un sujet). Une contradiction ne naît que si les deux sont dans le même rôle. L'idée évoque la distinction langage-objet / métalangage, mais sans niveaux indexés. Elle échoue, et les auteurs modernes l'expliquent : dès qu'on abrège $L$ = « $L$ est faux », la distinction syntaxique disparaît. Al-Taftāzānī lui-même conclut qu'on ne peut pas résoudre le sophisme, et avoue l'impuissance.",
        },
        {
          b: "rem",
          titre: "jadhr al-aṣamm",
          t: "Le nom signifie « racine sourde », au sens mathématique de « racine irrationnelle » (les Grecs disaient *alogos*, et al-Khwārizmī parle de grandeur sourde, *aṣamm*). L'analogie : l'irrationnel défait l'idée que toute grandeur est un rapport de deux nombres ; le Menteur défait l'idée que tout énoncé est vrai ou faux. C'est le nom courant du sophisme dans la tradition de Shīrāz. On a aussi prétendu, à tort, que le nom viendrait d'une prétendue surdité du philosophe Ibn Kammūna, auquel on a attribué à tort le paradoxe : cette explication n'est pas fondée.",
        },
        {
          b: "piege",
          titre: "énoncer qu'on mentira n'est pas mentir",
          t: "L'argument éthique d'al-Taftāzānī (la phrase « je mentirai demain » serait à la fois bonne et mauvaise) est défectueux, comme le reconnaissent ses interprètes modernes : énoncer qu'on mentira n'entraîne pas à soi seul qu'on mentira. Seule la vérité de l'énoncé a cette conséquence.",
        },
      ],
    },
    {
      id: "shiraz",
      titre: "La querelle de Shīrāz : Dawānī contre Dashtakī",
      blocs: [
        {
          b: "p",
          t: "À la fin du XVᵉ siècle, à Shīrāz, deux savants rivaux, **Jalāl al-Dīn al-Dawānī** (mort au début du XVIᵉ siècle) et **Ṣadr al-Dīn al-Dashtakī** (mort à la fin du XVᵉ siècle), s'opposent violemment, entre autres, sur le Menteur. Les textes qui en rendent compte sont des gloses et des traités courts, que l'on trouve édités aujourd'hui dans un recueil de douze traités sur le Menteur.",
        },
        {
          b: "h",
          t: "L'objection de Dashtakī",
        },
        {
          b: "p",
          t: "Dashtakī reproche à Dawānī de faire de l'auto-référence l'obstacle. (La thèse « l'auto-référence ôte la valeur de vérité » est celle d'al-Ṭūsī et d'al-Ḥillī, que Dawānī rejette lui-même ailleurs.) Il cite des phrases auto-référentielles inoffensives : « ce que je dis aujourd'hui est composé », « ce que je dis aujourd'hui est une chose », « chaque *khabar* est composé » (de sujet et de prédicat : la phrase est elle-même un *khabar*, donc elle est vraie). Dawānī y ajoute « chaque proposition est possiblement vraie ou fausse », qui exprime elle-même une proposition vraie ou fausse, et le verset 2 de la sourate al-Baqara, cité dans l'encadré qui suit. Certaines de ces phrases sont vraies, d'autres (« est un terme simple ») fausses : l'auto-référence seule ne rend donc pas une phrase dépourvue de valeur de vérité. Dans ces discussions, les porteurs de vérité sont tantôt des phrases, tantôt des propositions.",
        },
        {
          b: "ex",
          titre: "une auto-référence saine : Coran 2:2",
          t: "« ذَٰلِكَ ٱلْكِتَٰبُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ » (Coran 2:2). Traduction : « Voici le Livre au sujet duquel il n'y a aucun doute, un guide pour les pieux. » Selon certains commentateurs, « Voici » (*dhālika*) désigne le Coran entier ou la sourate al-Baqara ; or la phrase du verset fait partie de l'un comme de l'autre. Si le tout est exempt de doute, la phrase l'est aussi : elle affirme donc d'elle-même qu'elle est certaine, et elle dit vrai. C'est une auto-référence parfaitement saine, que Dawānī et Dashtakī retiennent contre la thèse d'al-Ṭūsī.",
        },
        {
          b: "rem",
          titre: "la solution attribuée à Jurjānī, de seconde main",
          t: "Al-Sharīf al-Jurjānī (XVᵉ siècle) aurait refusé l'aptitude à la vérité pour la même raison que Ṭūsī, mais en s'appuyant sur la **référence** (*ishāra*) : dans le Menteur, ce qui désigne et ce qui est désigné sont identiques. Cette solution n'est connue que de seconde main : Dashtakī la rapporte d'après le fils de Jurjānī ; Dawānī, qui n'en trouve pas la source, doute de l'attribution, juge la thèse trop facile à réfuter par le verset ci-dessus, et dit avoir lu des citations différentes sans nommer ses ouvrages. On cite donc cette solution avec réserve.",
        },
        {
          b: "h",
          t: "La solution de Dawānī",
        },
        {
          b: "p",
          t: "Dawānī le reconnaît : l'auto-référence n'est pas la cause. Son critère touche à ce que fait un *khabar*. Un *khabar* **rapporte** (*ḥikāya*) une relation réelle (*nisba wāqiʿiyya*), qui existe indépendamment de l'esprit (*fī nafs al-amr*, ce qui inclut les mathématiques). Pour qu'une phrase ait une valeur de vérité, il faut deux conditions : l'intention de décrire, et que la chose décrite ne soit pas **produite** (*iḥdāth*) par la description. Le dessinateur qui fait une image sans modèle ne peut pas dessiner « faux » ; dessiner une image qui représente cette image même est absurde.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Cette phrase est composée »", t: "La relation sujet-prédicat existe indépendamment de toute énonciation de la phrase : la phrase la rapporte. Elle est vraie ou fausse." },
            { titre: "« Cette phrase est fausse »", t: "Sa valeur de vérité ne dépend que de la considération de cette valeur même : elle prétend décrire une valeur de vérité mais la produit. Elle est un *khabar* par la forme, non par la matière (le contenu). Elle n'est pas apte à la vérité : elle n'est ni vraie ni fausse parce qu'elle sort du champ du vrai et du faux, non parce qu'elle prendrait une troisième valeur." },
          ],
        },
        {
          b: "p",
          t: "Il applique le même traitement au Véridique (« cette phrase est vraie ») et à la phrase en cycle de trois temps : à 1 h, « ce que je dirai à 2 h est vrai » ; à 2 h, « ce que je dirai à 3 h est vrai » ; à 3 h, « ce que j'ai dit à 1 h est faux ». Elle est **sans fondement** (*intihāʾ*) dans une relation réelle. La notion ressemble à ce que Kripke appellera « fondé » (*grounded*) : c'est un rapprochement moderne, que ni Dawānī ni l'article de référence ne font.",
        },
        {
          b: "table",
          f: ["a ↔ b", "b ↔ c", "c ↔ ¬a"],
          colonnes: "finales",
          legende: "Le cycle de trois temps : $a$, $b$, $c$ pour les trois phrases (1 h, 2 h, 3 h) ; chaque phrase dit la valeur de la suivante, la dernière dit celle de la première en la niant. Un nombre impair de négations : aucune valuation ne satisfait les trois formules.",
        },
        {
          b: "h",
          t: "Ni vrai ni faux, ou hors de la catégorie ?",
        },
        {
          b: "p",
          t: "Dawānī se pose lui-même l'objection du Menteur renforcé : « s'il n'est ni vrai ni faux, alors ce qu'il dit, qu'il n'est pas vrai, est le cas ». Sa réponse : la conclusion « il est faux » ne suit de « ni vrai ni faux » que si la phrase est un *khabar*. Il distingue deux sortes d'oppositions : les **contradictoires**, qui épuisent tout (être pair ou non pair), et les oppositions de **privation et possession** (*ʿadam wa-malaka*), valables seulement pour ce qui est apte (« barbu » et « rasé » ne conviennent pas à un jeune garçon, qui n'est ni l'un ni l'autre). Vrai et faux sont du second type : ils ne s'appliquent qu'à ce qui est apte à la vérité.",
        },
        {
          b: "piege",
          titre: "troisième valeur ou absence de catégorie ?",
          t: "« Ni vrai ni faux » comme troisième valeur (on nie l'exhaustivité de la bivalence) n'est **pas** la thèse de Dawānī. Il dit que le Menteur n'est **pas apte** à la vérité, comme le jeune garçon de l'exemple précédent n'est ni barbu ni rasé. Il compare souvent le Menteur aux performatifs (*inshāʾ*), sans pourtant l'affirmer : d'après l'article de référence, le Menteur n'est alors ni un énoncé ni un performatif. Et l'objection de réapplication (« cette phrase n'est pas apte à la vérité ») appelle, selon l'interprète, la défense que « apte à la vérité » n'est pas un prédicat de valeur de vérité.",
        },
        {
          b: "def",
          titre: "apte à la vérité",
          t: "Une phrase est **apte à la vérité** quand elle est capable de porter une valeur de vérité ; cela n'exige pas qu'elle soit vraie. « 2 + 2 = 5 », nécessairement fausse, est apte à la vérité. On peut alors lire la bivalence ainsi : « toute phrase apte à la vérité est vraie ou fausse ». Dans cette lecture, dire du Menteur qu'il est bien formé mais non apte à la vérité ne viole pas la bivalence, alors que lui donner une troisième valeur la viole : c'est la différence que Dawānī a en tête quand il refuse la « troisième valeur ».",
        },
        {
          b: "argument",
          premisses: ["k ↔ r", "t → k", "¬r"],
          conclusion: "¬t",
          legende: "La solution de Dawānī en sept points, ramenée à sa charpente : $r$ = « la phrase rapporte, directement ou par ancrage, une relation réelle », $k$ = « la phrase est un *khabar* », $t$ = « la phrase a une valeur de vérité ». Points (1) et (2) : être un *khabar* revient à rapporter une relation réelle ($k ↔ r$) ; (3) seuls les *khabar* ont une valeur de vérité ($t → k$) ; (4) donc seules les phrases qui rapportent le réel en ont une (conséquence de (2) et (3)) ; (5) aucune forme du Menteur ne rapporte le réel, son seul facteur de valeur étant le produit de sa considération ($¬r$) ; (6) donc aucune forme du Menteur n'a de valeur de vérité ($¬t$, conséquence de (4) et (5)) ; (7) le Menteur renforcé ne s'applique pas : aucun Menteur n'est apte à la vérité, comme aucun performatif.",
        },
        {
          b: "rem",
          titre: "Ṭūsī garde la catégorie, Dawānī la retire",
          t: "Al-Ṭūsī paraît tenir le Menteur pour un *khabar* auquel « vrai » et « faux » ne s'appliquent pas : le trou est dans les valeurs. Dawānī nie qu'il soit un *khabar* : le trou est dans la catégorie. La différence compte face au Menteur renforcé : l'objection (« s'il n'est pas faux, alors ce qu'il dit est le cas ») vise le premier schéma, non le second. Le détail des textes est dans le chapitre « Le Menteur dans les commentaires arabes ».",
        },
        {
          b: "h",
          t: "Dawānī chez les Moghols",
        },
        {
          b: "p",
          t: "En Inde moghole, deux commentateurs du manuel de logique *Sullam al-ʿulūm* d'al-Bihārī, Qāḍī Mubārak (XVIIIᵉ siècle) et Mullā Mubīn (début du XIXᵉ siècle), préfèrent Dawānī à Mīr Dāmād et à al-Bihārī, mais lui attribuent un autre principe : **la non-identité** (*mughāyara dhātiyya*) du rapport et du rapporté. Tout *khabar* exigerait que ce qui le rend vrai ou faux (*miṣdāq*) soit antérieur au jugement ; le Menteur ne se constitue qu'après le jugement qu'il exprime. C'est donc une interdiction de l'auto-référence au sens strict, que Dawānī, dans ses autres œuvres, a justement refusée. Les Moghols lisent surtout son *Sharḥ al-Tahdhīb*, médiatisé par la glose de Mīr Zāhid al-Harawī (XVIIᵉ siècle).",
        },
        {
          b: "retenir",
          t: [
            "Dawānī : le Menteur n'est pas apte à la vérité parce qu'il produit ce qu'il prétend rapporter ; l'auto-référence n'est ni nécessaire ni suffisante à ce défaut.",
            "La version moghole est plus simple, et plus fragile : elle interdit toute auto-référence stricte, ce que « cette phrase est composée » réfute.",
            "Le principe d'identification des énoncés peut sembler *ad hoc* : c'est la limite reconnue par les commentateurs.",
          ],
        },
      ],
    },
    {
      id: "bilan",
      titre: "Comparer les solutions",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Contradiction acceptée", t: "Al-Baghdādī (le Menteur est vrai et faux), et, avec réserve, al-Taftāzānī dans le domaine sémantique. Parenté avec le dialethéisme de Priest." },
            { titre: "Absence de valeur (aptitude)", t: "Al-Ṭūsī, al-Ḥillī, al-Jurjānī (l'auto-référence ôte l'aptitude à la vérité) ; Dawānī, qui change la cause (production du contenu, non référence)." },
            { titre: "Le Menteur est simplement faux", t: "Bradwardine (par la clôture de la signification), Buridan et Swyneshed (par un schéma de vérité restreint) ; Abharī dans la lecture de Zarepour. Le Menteur signifie une contradiction, ou est faux bien que les choses soient comme il le dit." },
            { titre: "Aveu d'impuissance", t: "Al-Taftāzānī, qui conclut qu'on ne peut pas juger sans incohérence." },
          ],
        },
        {
          b: "p",
          t: "La grille correspond à celle des solutions modernes (Tarski, Kripke, Priest) et au tableau du chapitre précédent. Elle n'établit aucune influence. Elle montre surtout que ces auteurs, du XIVᵉ au XVᵉ siècle, ont compris deux leçons durables : que le paradoxe survit à une interdiction grammaticale de l'auto-référence (cycles), et qu'une solution par trou de vérité doit affronter le Menteur renforcé.",
        },
        {
          b: "def",
          titre: "le trilemme du Menteur",
          t: "Le Menteur résulte de la conjonction de trois thèses, anodines prises une à une. (CL) Les principes de la logique classique (bivalence, non-contradiction…) sont valides. (WF) La phrase du Menteur est bien formée et apte à la vérité. (T) Pour toute phrase bien formée et apte à la vérité, elle est vraie si et seulement si les choses sont comme elle le dit. Il faut en rejeter au moins une.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Famille 1 : rejeter (CL)", t: "Accepter que la phrase soit vraie et fausse (dialéthéisme, paraconsistance de Priest) ou lui donner une troisième valeur (Field, 2008). Dans la tradition islamique : al-Baghdādī et, dans la lecture de Zarepour, al-Taftāzānī." },
            { titre: "Famille 2 : rejeter (WF)", t: "La phrase est bien formée mais sans valeur de vérité, ou mal formée : la hiérarchie de Tarski veut expliquer pourquoi elle est mal formée. Dans la tradition islamique : al-Ṭūsī, al-Ḥillī, al-Jurjānī, al-Dashtakī, al-Dawānī." },
            { titre: "Famille 3 : rejeter (T)", t: "On remplace le schéma par un schéma dont une seule direction subsiste : la phrase est simplement fausse, sans contradiction. Tenants modernes : Mills (1998), Read (2008), qui s'inspire de la tradition médiévale. Dans la tradition islamique : Abharī et ceux qu'il a inspirés (al-Kātibī, Quṭb al-Dīn al-Shīrāzī)." },
          ],
        },
        {
          b: "rem",
          titre: "une seule direction du schéma",
          t: "La troisième famille ne garde, de l'équivalence entre la vérité du Menteur et sa fausseté, que la direction qui va de la vérité à la fausseté : s'il était vrai, il serait faux, donc il n'est pas vrai ; mais sa fausseté n'entraîne plus sa vérité, et il peut être simplement faux. Presque toutes les solutions « simplement fausses » de la tradition islamique s'inspirent d'Abharī, au moins par cette idée ; on peut montrer qu'elles ne marchent qu'en rejetant (T). La correspondance entre les trois familles est de structure, non une filiation.",
        },
        {
          b: "def",
          titre: "le schéma général (GT)",
          t: "(GT) Une phrase est vraie si et seulement si tout ce qu'elle signifie est le cas. C'est la conception générale de la vérité dont le schéma de Tarski (T) est une expression ; pour « signifie », on peut aussi lire « exprime », « déclare », « dit ». Pour une phrase simple, ce qu'elle signifie est ce qu'elle dit et (GT) donne (T) ; pour une phrase qui signifie plusieurs choses, (GT) exige qu'elles soient toutes le cas.",
        },
        {
          b: "rem",
          titre: "une même prémisse, deux familles",
          t: "Abharī et Dawānī admettent tous deux que toute phrase signifie sa propre vérité. Abharī en conclut que le Menteur, qui signifie aussi sa fausseté, signifie une contradiction et est simplement faux ; Dawānī en conclut que le Menteur, qui ne signifie que sa fausseté, n'est pas une phrase déclarative apte à la vérité. Ce n'est donc pas la prémisse qui sépare les solutions, mais ce qu'on en tire.",
        },
        {
          b: "rem",
          titre: "al-Taftāzānī : tolérer la contradiction ici, pas là",
          t: "Al-Taftāzānī admet qu'une phrase (le Menteur) puisse avoir la propriété contradictoire d'être vraie et fausse, mais nie qu'un acte puisse être à la fois bon et mauvais, parce que la bonté et la méchanceté sont des contraires exclusifs qui ne se cumulent jamais dans un même acte. Pour lui la contradiction est tolérable dans le domaine des phrases, intolérable dans celui des valeurs morales. Son aveu d'impuissance et son argument éthique sont détaillés dans le chapitre « Le Menteur dans les commentaires arabes ».",
        },
        {
          b: "liste",
          items: [
            "Alwishah et Sanson, « The Early Arabic Liar », *Vivarium* 47 (2009), p. 97-127.",
            "Sanson et Alwishah, « Al-Taftāzānī on the Liar Paradox », *Oxford Studies in Medieval Philosophy* 4 (2016), p. 100-124.",
            "El-Rouayheb, « The Liar Paradox in Fifteenth-Century Shiraz », *British Journal for the History of Philosophy* 28 (2020), p. 251-275 ; et *The Development of Arabic Logic (1200-1800)* (Schwabe, 2019).",
            "Rezakhany, « Jalāl ad-Dīn ad-Dawānī's Solution to the Liar Paradox and Its Reception by Qāḍī Mubārak and Mullā Mubīn », *Journal of South Asian Intellectual History* (2018).",
            "Zarepour, sur la solution d'Abharī (2020) ; Read, « The Liar Paradox from John Buridan back to Thomas Bradwardine », *Vivarium* 40 (2002), p. 189-218 ; Mills (1998) ; Priest (2006) ; Field (2008).",
            "Qarāmalekī (éd.), *Dawāzdah risāla dar pārādūks-e durūghgū* (Téhéran, 2007) ; Pourjavady, *Philosophy in Early Safavid Iran* (Brill, 2008) ; Ahmed, article sur le *Sullam al-ʿulūm* dans l'*Oxford Handbook of Islamic Philosophy* (2017).",
            "Hourani, *Reason and Tradition in Islamic Ethics* (Cambridge, 1985) ; Pourjavady et Schmidtke, *A Jewish Philosopher of Baghdad* (Brill, 2006) ; Street, « Arabic and Islamic Philosophy of Language and Logic », *Stanford Encyclopedia of Philosophy*.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Trois traditions indépendantes ; pas de filiation démontrée entre les latines et les arabes.",
            "Kalām : le Menteur teste la bivalence. Abharī : un sophisme dont la solution touche le schéma de vérité. Ṭūsī : l'auto-référence. Taftāzānī : les cycles. Dawānī : l'aptitude à la vérité.",
            "Toujours citer la source et signaler quand les interprètes divergent (Abharī).",
            "Trois familles de solutions : rejeter la logique classique, rejeter l'aptitude à la vérité du Menteur, rejeter le schéma de vérité. Abharī et Dawānī partagent une prémisse (toute phrase signifie sa propre vérité) et en tirent des conclusions différentes.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "t01", niveau: 1, notions: ["trois"], type: "vraifaux",
      affirmation: "Les historiens ont démontré que les insolubilia latins sont directement inspirés du Menteur arabe.",
      juste: false,
      pourquoi: "Faux. Les trois traditions (grecque, latine, arabe) paraissent indépendantes ; aucune filiation n'est démontrée.",
    },
    {
      id: "t02", niveau: 1, notions: ["insolubilia"], type: "qcm",
      question: "Que sont les insolubilia ?",
      options: [
        { t: "Les phrases (comme le Menteur) dont la preuve de la vérité ou de la fausseté mène à une contradiction.", juste: true, pourquoi: "C'est le sens du mot dans la logique latine médiévale." },
        { t: "Des syllogismes invalides.", pourquoi: "Ce n'est pas le sens du mot." },
        { t: "Des nombres irrationnels.", pourquoi: "Aucun rapport (même si « racine sourde » joue sur une analogie dans la tradition arabe)." },
        { t: "Des questions sans réponse en théologie.", pourquoi: "Trop vague : il s'agit de phrases paradoxales précises." },
      ],
    },
    {
      id: "t03", niveau: 1, notions: ["kalam"], type: "qcm",
      question: "Dans le kalām, le Menteur sert d'abord à discuter...",
      options: [
        { t: "De la définition du khabar (l'énoncé déclaratif : ce qui est vrai ou faux).", juste: true, pourquoi: "C'est le cadre des premiers textes (al-Baghdādī, al-Āmidī)." },
        { t: "Des catégories d'Aristote.", pourquoi: "Ce n'est pas le contexte." },
        { t: "Des modes du syllogisme.", pourquoi: "Ce n'est pas le contexte." },
        { t: "Du calcul des fractions.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "t04", niveau: 1, notions: ["kalam"], type: "vraifaux",
      affirmation: "Al-Baghdādī accepte que le Menteur soit à la fois vrai et faux.",
      juste: true,
      pourquoi: "Vrai : il admet une exception à la bivalence exclusive. Al-Āmidī refuse cette exception.",
    },
    {
      id: "t05", niveau: 1, notions: ["dawani"], type: "qcm",
      question: "Pour Dawānī, un khabar est essentiellement...",
      options: [
        { t: "Le rapport (ḥikāya) d'une relation réelle, qui existe indépendamment de l'esprit.", juste: true, pourquoi: "C'est le principe central de sa solution." },
        { t: "Une phrase qui contient un verbe.", pourquoi: "Critère grammatical, non le sien." },
        { t: "Une phrase qui parle d'elle-même.", pourquoi: "L'auto-référence n'est justement pas son critère." },
        { t: "Une phrase prononcée dans une mosquée.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "t06", niveau: 2, notions: ["bradwardine"], type: "qcm",
      question: "Pour Bradwardine, pourquoi le Menteur est-il faux ?",
      options: [
        { t: "Parce qu'il signifie tout ce qui suit de ce qu'il dit, donc sa propre vérité et sa propre fausseté : une contradiction.", juste: true, pourquoi: "Clôture de la signification, et une proposition vraie ne signifie que ce qui est." },
        { t: "Parce qu'il est ni vrai ni faux.", pourquoi: "Ce n'est pas sa solution : le Menteur est faux." },
        { t: "Parce qu'il appartient à un autre niveau de langage.", pourquoi: "Cette hiérarchie est celle de Tarski." },
        { t: "Parce qu'il est écrit en latin.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "t07", niveau: 2, notions: ["buridan"], type: "qcm",
      question: "Quelle idée est caractéristique de Buridan ?",
      options: [
        { t: "Toute proposition implique virtuellement sa propre vérité.", juste: true, pourquoi: "Le Menteur implique ainsi sa vérité et sa fausseté ; il est faux." },
        { t: "Le Menteur est vrai et faux.", pourquoi: "C'est la position dialethéiste, non la sienne." },
        { t: "Le Menteur ne dit rien.", pourquoi: "C'est la position des cassantes." },
        { t: "Il faut interdire le mot « faux ».", pourquoi: "Ce n'est pas sa solution." },
      ],
    },
    {
      id: "t08", niveau: 2, notions: ["swyneshed"], type: "vraifaux",
      affirmation: "Pour Swyneshed, le Menteur est faux, même si les choses sont comme il le dit.",
      juste: true,
      pourquoi: "Vrai : il rompt avec l'idée qu'une proposition est vraie dès que les choses sont comme elle le signifie.",
    },
    {
      id: "t09", niveau: 2, notions: ["insolubilia"], type: "qcm",
      question: "Que disent les « restringentes » ?",
      options: [
        { t: "Un terme ne peut pas s'appliquer à la phrase qui le contient.", juste: true, pourquoi: "C'est une interdiction d'auto-application, ancêtre de la hiérarchie." },
        { t: "Le Menteur ne dit rien.", pourquoi: "C'est la thèse des cassantes." },
        { t: "Le Menteur est faux.", pourquoi: "C'est la solution de Bradwardine, Buridan, Swyneshed." },
        { t: "Le Menteur est vrai.", pourquoi: "Aucune de ces écoles ne dit cela." },
      ],
    },
    {
      id: "t10", niveau: 2, notions: ["abhari"], type: "validite",
      premisses: ["v ∨ f", "v → (v ∧ f)", "f → (v ∧ f)"], conclusion: "v ∧ f",
      consigne: "L'argument d'Abharī est-il valide en logique classique ?",
      explication: "Valide : raisonnement par cas. Abharī ne conteste pas la validité mais une prémisse (la troisième).",
    },
    {
      id: "t11", niveau: 2, notions: ["abhari"], type: "validite",
      premisses: ["v ∨ f", "v → (v ∧ f)"], conclusion: "v ∧ f",
      consigne: "Sans la troisième prémisse (« si $L$ est fausse, alors elle est vraie et fausse »), la conclusion d'Abharī suit-elle encore ?",
      explication: "Non : $f$ vrai et $v$ faux satisfait les prémisses sans la conclusion. C'est pourquoi Abharī vise la troisième prémisse.",
    },
    {
      id: "t32", niveau: 2, notions: ["apte", "bilan"], type: "vraifaux",
      affirmation: "« 2 + 2 = 5 » n'est pas apte à la vérité, puisqu'elle est nécessairement fausse.",
      juste: false,
      pourquoi: "Faux. Être apte à la vérité, c'est pouvoir porter une valeur de vérité, non être vraie : une phrase nécessairement fausse est apte à la vérité, et elle est fausse.",
    },
    {
      id: "t31", niveau: 3, notions: ["bradwardine", "buridan"], type: "vraifaux",
      affirmation: "Bradwardine et Buridan s'accordent à tenir le Menteur pour faux, parce que, chez l'un comme chez l'autre, il signifie ou implique une contradiction.",
      juste: true,
      pourquoi: "Vrai. Bradwardine : il signifie sa vérité et sa fausseté. Buridan : il implique sa fausseté (ce qu'il dit) et sa vérité (ce que toute proposition implique). Les mécanismes diffèrent, le verdict est le même.",
    },
    {
      id: "t12", niveau: 3, notions: ["abhari"], type: "validite",
      premisses: ["v ↔ (v ∧ x)"], conclusion: "v → x",
      consigne: "Le schéma T* d'Abharī (dans la lecture de Zarepour) donne-t-il « si la phrase est vraie, alors les choses sont comme elle le dit » ?",
      explication: "Valide : si $v$, la conjonction $v ∧ x$ est vraie, donc $x$.",
    },
    {
      id: "t13", niveau: 3, notions: ["abhari"], type: "validite",
      premisses: ["v ↔ (v ∧ x)"], conclusion: "x → v",
      consigne: "Le même schéma donne-t-il la direction inverse : « si les choses sont comme la phrase le dit, alors elle est vraie » ?",
      explication: "Non : $x$ vrai et $v$ faux satisfait le schéma. C'est exactement la direction que le schéma perd, et par laquelle le Menteur échappe à l'argument « faux donc vrai ».",
    },
    {
      id: "t14", niveau: 3, notions: ["abhari"], type: "vraifaux",
      affirmation: "Les historiens s'accordent à dire qu'Abharī commet une faute de portée sur la négation d'une conjonction.",
      juste: false,
      pourquoi: "Faux. C'est la lecture d'Alwishah et Sanson (2009) ; Zarepour (2020) la conteste : l'enjeu serait le schéma de vérité. Il faut présenter les deux.",
    },
    {
      id: "t15", niveau: 3, notions: ["tusi"], type: "qcm",
      question: "Pourquoi, selon al-Ṭūsī, le Menteur n'est-il ni vrai ni faux ?",
      options: [
        { t: "Parce que la vérité est un accord entre deux termes distincts : un énoncé ne peut être en accord ni en désaccord avec lui-même.", juste: true, pourquoi: "C'est son argument par la correspondance." },
        { t: "Parce que la phrase est trop longue.", pourquoi: "Aucun rapport." },
        { t: "Parce que le tiers exclu est faux.", pourquoi: "Il ne rejette pas le tiers exclu en général, mais l'application de « vrai » à cette phrase." },
        { t: "Parce que la phrase est à la fois vraie et fausse.", pourquoi: "Cela contredit son verdict." },
      ],
    },
    {
      id: "t16", niveau: 3, notions: ["tusi"], type: "qcm",
      question: "Que distingue al-Ṭūsī entre ʿadam et nafī ?",
      options: [
        { t: "La négation simple (nafī) et la non-existence privative (ʿadam) de la vérité : le déni de la fausseté n'entraîne pas l'affirmation de la vérité.", juste: true, pourquoi: "Cela lui permet de refuser le passage « faux donc vrai » : sa fausseté suppose seulement que sa vérité n'existe pas." },
        { t: "Le nom et le verbe.", pourquoi: "Distinction grammaticale sans rapport." },
        { t: "Le sujet et le prédicat.", pourquoi: "Ce n'est pas cette distinction." },
        { t: "La logique et la rhétorique.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "t17", niveau: 3, notions: ["taftazani"], type: "qcm",
      question: "Dans le cycle d'al-Taftāzānī ($s₁$ : « ce que je dirai demain n'est pas vrai » ; $s₂$ : « ce que j'ai dit hier est vrai »), supposons $s₁$ vraie. Que s'ensuit-il ?",
      options: [
        { t: "$s₂$ n'est pas vraie, donc ce qu'elle dit (que $s₁$ est vraie) n'est pas le cas : $s₁$ n'est pas vraie, contradiction.", juste: true, pourquoi: "Si $s₁$ est vraie, ce qu'elle dit est le cas : $s₂$ n'est pas vraie. Mais $s₂$ dit que $s₁$ est vraie : n'étant pas vraie, elle se trompe, donc $s₁$ n'est pas vraie." },
        { t: "$s₂$ est vraie, donc $s₁$ est vraie : tout est cohérent.", pourquoi: "Si $s₁$ est vraie, $s₂$ n'est pas vraie : $s₁$ le dit." },
        { t: "$s₂$ n'a aucune valeur, car elle ne parle pas d'elle-même.", pourquoi: "Elle parle de $s₁$, phrase bien distincte : c'est précisément l'intérêt du cycle." },
        { t: "$s₁$ est fausse parce qu'elle contient une négation.", pourquoi: "La négation ne suffit pas à rendre une phrase fausse." },
      ],
    },
    {
      id: "t18", niveau: 3, notions: ["taftazani"], type: "vraifaux",
      affirmation: "Le cycle d'al-Taftāzānī montre qu'interdire les phrases qui parlent d'elles-mêmes ne suffit pas.",
      juste: true,
      pourquoi: "Vrai : $s₁$ et $s₂$ sont deux phrases distinctes dont aucune ne se désigne, et le couple est paradoxal.",
    },
    {
      id: "t19", niveau: 3, notions: ["taftazani"], type: "qcm",
      question: "Que signifie jadhr al-aṣamm ?",
      options: [
        { t: "« La racine sourde », c'est-à-dire irrationnelle : le nom du sophisme du Menteur.", juste: true, pourquoi: "L'analogie est avec l'irrationnel, qui défait l'idée que toute grandeur est un rapport." },
        { t: "« Le grand menteur ».", pourquoi: "Traduction inventée." },
        { t: "« La preuve par l'absurde ».", pourquoi: "Ce n'est pas le sens du terme." },
        { t: "« Le syllogisme caché ».", pourquoi: "Ce n'est pas le sens du terme." },
      ],
    },
    {
      id: "t20", niveau: 3, notions: ["dawani", "shiraz"], type: "qcm",
      question: "Quel est l'argument de Dashtakī contre une solution qui interdit l'auto-référence ?",
      options: [
        { t: "Des phrases auto-référentielles comme « ce que je dis aujourd'hui est composé » sont vraies ou fausses sans difficulté.", juste: true, pourquoi: "Donc l'auto-référence n'est pas, à elle seule, la cause." },
        { t: "Le Menteur est écrit en arabe.", pourquoi: "Sans rapport." },
        { t: "Le Menteur est trop court.", pourquoi: "Sans rapport." },
        { t: "Toutes les phrases auto-référentielles sont fausses.", pourquoi: "C'est le contraire de son objection." },
      ],
    },
    {
      id: "t21", niveau: 3, notions: ["dawani"], type: "statut",
      formule: "(a ↔ b) ∧ (b ↔ c) ∧ (c ↔ ¬a)",
      consigne: "Le cycle de trois temps de Dawānī : à 1 h « la phrase de 2 h est vraie », à 2 h « la phrase de 3 h est vraie », à 3 h « la phrase de 1 h est fausse ». Statut de la conjonction ?",
      explication: "Contradiction : de $a ↔ b$, $b ↔ c$, on tire $a ↔ c$, puis avec $c ↔ ¬a$, $a ↔ ¬a$.",
    },
    {
      id: "t22", niveau: 3, notions: ["dawani", "shiraz"], type: "formaliser",
      phrase: "La phrase de 1 h dit que celle de 2 h est vraie, celle de 2 h dit que celle de 3 h est fausse, et celle de 3 h dit que celle de 1 h est fausse.",
      dictionnaire: { a: "la phrase de 1 h est vraie", b: "la phrase de 2 h est vraie", c: "la phrase de 3 h est vraie" },
      attendue: "(a ↔ b) ∧ (b ↔ ¬c) ∧ (c ↔ ¬a)",
      explication: "Ce cycle contient deux négations (un nombre pair) : il est cohérent, par exemple avec $a$ et $b$ vraies et $c$ fausse. Le cycle de Dawānī, avec une seule négation, ne l'est pas.",
    },
    {
      id: "t30", niveau: 3, notions: ["kalam", "trois"], type: "qcm",
      question: "Que reproche al-Āmidī à la solution d'al-Baghdādī (le Menteur serait vrai et faux) ?",
      options: [
        { t: "Les deux contradictoires ne peuvent pas être réunis.", juste: true, pourquoi: "Il maintient la bivalence exclusive ; il présente donc le Menteur comme contre-exemple à la bivalence." },
        { t: "Qu'elle est trop compliquée.", pourquoi: "Il ne dit pas cela." },
        { t: "Qu'elle vient des Grecs.", pourquoi: "Aucun reproche d'origine." },
        { t: "Qu'elle viole la grammaire arabe.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "t33", niveau: 3, notions: ["apte", "dawani"], type: "qcm",
      question: "Pourquoi dire du Menteur qu'il est bien formé mais non apte à la vérité ne viole-t-il pas la bivalence, alors qu'une troisième valeur la violerait ?",
      options: [
        { t: "Parce que la bivalence se lit « toute phrase apte à la vérité est vraie ou fausse » : le Menteur est hors de son champ.", juste: true, pourquoi: "C'est la lecture restreinte de la bivalence, qui s'accorde avec le refus de Dawānī de parler de troisième valeur." },
        { t: "Parce que le Menteur est à la fois vrai et faux.", pourquoi: "C'est la solution d'al-Baghdādī, qui admet la contradiction." },
        { t: "Parce que le Menteur n'est pas une phrase.", pourquoi: "Il est bien formé : c'est son aptitude à la vérité qui est refusée." },
        { t: "Parce que la bivalence ne vaut que pour les phrases nécessaires.", pourquoi: "Aucun rapport avec la nécessité." },
      ],
    },
    {
      id: "t34", niveau: 3, notions: ["sept", "dawani"], type: "validite",
      premisses: ["k ↔ r", "t → k", "¬r"], conclusion: "¬t",
      consigne: "Avec $k$ = « la phrase est un khabar », $r$ = « elle rapporte une relation réelle », $t$ = « elle a une valeur de vérité » : la charpente de Dawānī est-elle valide ?",
      explication: "Valide : de $k ↔ r$ et $t → k$ on tire $t → r$ ; avec $¬r$, on obtient $¬t$ (modus tollens).",
    },
    {
      id: "t35", niveau: 3, notions: ["sept", "dawani"], type: "validite",
      premisses: ["k ↔ r", "t → k"], conclusion: "¬t",
      consigne: "On retire le point (5), la mineure : « le Menteur ne rapporte aucune relation réelle ». La conclusion « le Menteur n'a pas de valeur de vérité » suit-elle encore ?",
      explication: "Non : sans la mineure $¬r$, rien n'empêche $r$ et $t$ d'être vrais (la phrase serait un khabar). C'est la mineure, et non la majeure, que Dashtakī attaque.",
    },
    {
      id: "t23", niveau: 4, notions: ["dawani"], type: "qcm",
      question: "Pourquoi, pour Dawānī, « ni vrai ni faux » n'entraîne-t-il pas que le Menteur renforcé soit vrai ?",
      options: [
        { t: "Parce que vrai et faux sont opposés par privation : ils ne valent que pour ce qui est apte à la vérité, et le Menteur n'est pas un khabar.", juste: true, pourquoi: "Nier « vrai » d'un non-khabar ne donne pas « faux » ni « vrai »." },
        { t: "Parce que le Menteur est vrai.", pourquoi: "Il le déclare non apte." },
        { t: "Parce que la logique classique est fausse.", pourquoi: "Il ne le dit pas." },
        { t: "Parce que le Menteur renforcé est écrit autrement.", pourquoi: "La difficulté est de fond." },
      ],
    },
    {
      id: "t24", niveau: 4, notions: ["dawani", "bilan"], type: "vraifaux",
      affirmation: "Pour Dawānī, « ni vrai ni faux » désigne une troisième valeur de vérité.",
      juste: false,
      pourquoi: "Faux. Il dit que le Menteur est hors du champ de la vérité (non apte), non qu'il possède une valeur intermédiaire. La confusion entre trou de vérité et non-aptitude est fréquente.",
    },
    {
      id: "t25", niveau: 4, notions: ["shiraz"], type: "qcm",
      question: "Qu'ajoutent les commentateurs moghols (Qāḍī Mubārak, Mullā Mubīn) à Dawānī ?",
      options: [
        { t: "Un principe de non-identité du rapport et du rapporté, qui exclut toute auto-référence stricte.", juste: true, pourquoi: "Ils s'éloignent des autres œuvres de Dawānī, qui admettait des auto-références inoffensives." },
        { t: "Une preuve que le Menteur est vrai.", pourquoi: "Non." },
        { t: "Le premier cycle du Menteur.", pourquoi: "Le cycle est dû à al-Taftāzānī." },
        { t: "Une hiérarchie de langages.", pourquoi: "C'est Tarski, ou les restringentes." },
      ],
    },
    {
      id: "t26", niveau: 4, notions: ["bilan"], type: "qcm",
      question: "Quels auteurs tiennent le Menteur pour simplement faux (ni vrai et faux, ni dépourvu de valeur) ?",
      options: [
        { t: "Bradwardine, Buridan, Swyneshed, et Abharī dans la lecture de Zarepour.", juste: true, pourquoi: "Dans chaque cas le Menteur signifie une contradiction, ou est faux bien que les choses soient comme il le dit." },
        { t: "Al-Baghdādī.", pourquoi: "Il accepte que le Menteur soit vrai et faux." },
        { t: "Al-Ṭūsī.", pourquoi: "Il y voit une absence de valeur." },
        { t: "Dashtakī.", pourquoi: "Il est un contradicteur de Dawānī." },
      ],
    },
    {
      id: "t27", niveau: 4, notions: ["swyneshed", "bilan"], type: "qcm",
      question: "Quelle moitié du schéma de vérité Swyneshed sacrifie-t-il en tenant le Menteur pour faux ?",
      options: [
        { t: "« Si les choses sont comme la phrase le dit, alors elle est vraie. »", juste: true, pourquoi: "Pour le Menteur, les choses sont comme il le dit (il n'est pas vrai), et pourtant il est faux." },
        { t: "« Si la phrase est vraie, alors les choses sont comme elle le dit. »", pourquoi: "C'est la moitié qu'il conserve." },
        { t: "Les deux moitiés.", pourquoi: "Il n'en perd qu'une." },
        { t: "Aucune : il sacrifie la bivalence.", pourquoi: "Le Menteur reste bel et bien faux : la bivalence est maintenue." },
      ],
    },
    {
      id: "t36", niveau: 4, notions: ["trilemme", "bilan"], type: "qcm",
      question: "Dans le trilemme (CL), (WF), (T), quelle thèse Abharī rejette-t-il, dans la lecture de Zarepour ?",
      options: [
        { t: "(T), le schéma de vérité, remplacé par un schéma qui ne garde que « vrai ⇒ ainsi ».", juste: true, pourquoi: "Le Menteur devient simplement faux, sans contradiction : troisième famille." },
        { t: "(CL), la logique classique.", pourquoi: "Il ne veut pas de contradiction : c'est la famille 1, d'al-Baghdādī." },
        { t: "(WF), l'aptitude à la vérité.", pourquoi: "C'est la famille 2 (al-Ṭūsī, Dawānī)." },
        { t: "Aucune : il accepte les trois et conclut à la contradiction.", pourquoi: "Il refuse de tirer la contradiction." },
      ],
    },
    {
      id: "t37", niveau: 4, notions: ["trilemme", "abhari"], type: "statut",
      formule: "(v ↔ x) ∧ (x ↔ ¬v)",
      consigne: "Avec le schéma de vérité ordinaire ($v ↔ x$) et un Menteur ($x$ dit que la phrase n'est pas vraie : $x ↔ ¬v$), quel est le statut de la conjonction ?",
      explication: "Contradiction : de $v ↔ x$ et $x ↔ ¬v$, on tire $v ↔ ¬v$.",
    },
    {
      id: "t38", niveau: 4, notions: ["trilemme", "abhari"], type: "statut",
      formule: "(v ↔ (v ∧ x)) ∧ (x ↔ ¬v)",
      consigne: "On remplace le schéma par $v ↔ (v ∧ x)$ (le schéma d'Abharī dans la lecture de Zarepour). Quel est le statut de la conjonction avec $x ↔ ¬v$ ?",
      explication: "Contingente : elle est vraie quand $v$ est faux et $x$ vrai (le Menteur est simplement faux, bien que les choses soient comme il le dit), et fausse quand $v$ est vrai. La contradiction a disparu : c'est le sens de la troisième famille.",
    },
    {
      id: "t28", niveau: 5, notions: ["trois", "bilan"], type: "vraifaux",
      affirmation: "On peut dire qu'al-Ṭūsī « anticipe la hiérarchie de Tarski ».",
      juste: false,
      pourquoi: "Faux : c'est trop fort. Ṭūsī n'a ni niveaux de langage ni prédicat de vérité défini : il a une solution par absence de valeur, fondée sur la correspondance. Il ne faut pas projeter Tarski sur lui.",
    },
    {
      id: "t29", niveau: 5, notions: ["abhari", "bilan"], type: "qcm",
      question: "Pourquoi la lecture de Zarepour d'Abharī le rapproche-t-elle de Buridan plutôt que de Bradwardine ?",
      options: [
        { t: "Parce qu'Abharī n'accepte pas le principe de clôture de la signification de Bradwardine, mais restreint le schéma de vérité comme Buridan.", juste: true, pourquoi: "T* garde la direction « vrai ⇒ ainsi » et perd l'inverse." },
        { t: "Parce qu'Abharī a lu Buridan.", pourquoi: "Aucune filiation n'est démontrée." },
        { t: "Parce qu'ils sont de la même année.", pourquoi: "Faux : Abharī vit au XIIIᵉ siècle." },
        { t: "Parce que Buridan a écrit en arabe.", pourquoi: "Faux." },
      ],
    },
    {
      id: "t39", niveau: 5, notions: ["trilemme", "bilan"], type: "vraifaux",
      affirmation: "Abharī et Dawānī divergent parce que l'un admet que toute phrase signifie sa propre vérité et l'autre le refuse.",
      juste: false,
      pourquoi: "Faux. Tous deux l'admettent. Abharī en conclut que le Menteur, qui signifie aussi sa fausseté, signifie une contradiction et est simplement faux ; Dawānī, que le Menteur, qui ne signifie que sa fausseté, n'est pas apte à la vérité.",
    },
  ],
};
